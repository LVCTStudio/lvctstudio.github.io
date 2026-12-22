/* Paisaje de la portada: un arco en el agua, una escalera que entra en una nube
   y el cielo de Bogotá según la hora. No necesita librerías. Si el navegador no
   tiene WebGL, queda la imagen fija assets/portada.jpg. */
(() => {
  const canvas = document.getElementById("room");
  const slider = document.getElementById("hour");
  if (!canvas || !slider) return;

  const LAT = 4.711 * Math.PI / 180; // Bogotá

  /* Posición del sol: x = este, y = arriba, z = norte. Hora solar. */
  function sun(hour, date = new Date()) {
    const day = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 864e5);
    const dec = -23.44 * Math.PI / 180 * Math.cos(2 * Math.PI / 365 * (day + 10));
    const h = (hour - 12) * Math.PI / 12;
    return [
      -Math.cos(dec) * Math.sin(h),
      Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(h),
      Math.sin(dec) * Math.cos(LAT) - Math.cos(dec) * Math.sin(LAT) * Math.cos(h)
    ];
  }

  function report(hour) {
    const total = Math.round(hour * 60);
    const time = `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    const alt = Math.max(0, Math.round(Math.asin(sun(hour)[1]) * 180 / Math.PI));
    document.dispatchEvent(new CustomEvent("room:hour", { detail: { time, alt } }));
  }

  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `
precision highp float;
uniform vec2 R; uniform vec3 S; uniform float T; uniform vec2 C; uniform float Z;

/* Paleta de marca */
vec3 k(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
#define LILA k(186.,176.,218.)
#define LILA_CLARO k(221.,214.,236.)
#define VIOLETA k(142.,124.,195.)
#define AGUA k(143.,199.,213.)
#define AGUA_CLARA k(212.,234.,238.)
#define DURAZNO k(245.,212.,178.)
#define CREMA k(254.,249.,245.)
#define ROSA k(222.,170.,190.)
#define BORGONA k(140.,0.,52.)

float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.03+7.1;a*=.5;}return s;}

const float ZA=7.4;                       /* plano del arco */
float arco(vec2 p,float r,float h){return p.y>h?length(vec2(p.x,p.y-h))-r:abs(p.x)-r;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.02;}

/* Escalera que sale del agua, cruza el arco y se pierde en la nube */
float steps(vec3 p){
  float i=clamp(floor((p.z-3.6)/.62+.5),0.,9.),d=1e5;
  for(int j=-1;j<=1;j++){float n=clamp(i+float(j),0.,9.);
    d=min(d,box(p-vec3(0.,.10+n*.27,3.6+n*.62),vec3(.92,.055,.29)));}
  return d;
}
vec2 map(vec3 p){
  float slab=max(arco(p.xy,1.95,3.35),abs(p.z-ZA)-.34);
  slab=max(slab,-arco(p.xy,1.32,3.35));
  vec2 r=vec2(slab,1.);
  float s=steps(p); if(s<r.x) r=vec2(s,1.);
  float b=length(p-vec3(-1.62,.33+.02*sin(T*.7),4.9))-.40; if(b<r.x) r=vec2(b,2.);
  b=length(p-vec3(3.35,4.55+.06*sin(T*.4),8.6))-.50; if(b<r.x) r=vec2(b,3.);
  return r;
}
vec3 nor(vec3 p){vec2 e=vec2(.002,0);return normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));}

float dia(){return smoothstep(.12,.72,S.y);}
vec3 sunCol(){return mix(vec3(1.,.70,.48),vec3(1.,.95,.88),dia());}
vec3 sky(vec3 d){
  float h=clamp(d.y,0.,1.),m=dia();
  vec3 lo=mix(DURAZNO,CREMA,m), mi=mix(mix(ROSA,CREMA,.35),AGUA_CLARA,m), hi=mix(LILA,mix(AGUA,LILA,.18),m);
  vec3 c=mix(lo,mi,smoothstep(0.,.20,h)); c=mix(c,hi,smoothstep(.12,.72,h));
  c+=sunCol()*.35*pow(max(dot(d,S),0.),5.);
  /* bruma de nubes lejanas */
  vec3 q=vec3(d.x/(h+.32)*1.6+T*.006,h*7.,2.);
  float n=smoothstep(.46,.78,fbm(q)+.10*smoothstep(.35,.05,h));
  return mix(c,mix(CREMA,LILA_CLARO,.25),n*.72*smoothstep(.75,.12,h));
}
/* Dentro del arco es otra hora: anochecer con estrellas */
vec3 noche(vec3 d,vec2 p){
  float y=clamp((p.y-.2)/4.5,0.,1.);
  vec3 c=mix(DURAZNO,ROSA,smoothstep(0.,.35,y)); c=mix(c,VIOLETA*.92,smoothstep(.25,1.,y));
  vec2 g=p*5.,i=floor(g); float h=hash(vec3(i,3.));
  vec2 o=fract(g)-.5-.3*(vec2(hash(vec3(i,5.)),hash(vec3(i,9.)))-.5);
  float tw=.6+.4*sin(T*1.3+h*40.);
  return c+CREMA*tw*step(.72,h)*smoothstep(.45,.8,y)*(smoothstep(.09,.0,length(o))+.5*smoothstep(.03,0.,min(abs(o.x),abs(o.y)))*smoothstep(.28,0.,length(o)));
}

float dens(vec3 p){
  float t=T*.035;
  vec3 a=(p-vec3(.95+.25*sin(t*2.),2.75,8.7))/vec3(2.3,.80,1.25);
  vec3 b=(p-vec3(-2.6+.3*sin(t*1.6+1.),1.15,9.6))/vec3(2.5,.62,1.);
  vec3 c=(p-vec3(-.75+.15*sin(t*2.2+3.),2.15,6.35))/vec3(1.05,.34,.5);
  float f=max(max(1.-dot(a,a),1.-dot(b,b)),1.-dot(c,c));
  if(f<-.7) return 0.;
  return clamp((f*.95+(fbm(p*1.55+vec3(-t*2.,0,t))-.52)*2.7)*1.5,0.,1.);
}
/* Nubes con volumen: rgb y opacidad */
vec4 nubes(vec3 o,vec3 d,float tm,float j,float hq){
  float t=max((5.6-o.z)/max(d.z,.05),0.),e=min((11.2-o.z)/max(d.z,.05),tm);
  if(e<=t) return vec4(0.);
  vec4 s=vec4(0.); float n=hq>.5?30.:12.,dt=(e-t)/n; t+=dt*j;
  for(int i=0;i<30;i++){
    if(float(i)>=n||s.a>.97) break;
    vec3 p=o+d*t; float q=dens(p);
    if(q>.01){
      float l=clamp(.55+(q-dens(p+S*.42))*.85+.16*(p.y-2.),0.,1.);
      vec3 c=mix(mix(LILA,LILA_CLARO,.45),mix(CREMA*1.06,sunCol()*1.05,.30),l);
      float a=1.-exp(-q*dt*4.6); s.rgb+=c*a*(1.-s.a); s.a+=a*(1.-s.a);
    }
    t+=dt;
  }
  return s;
}
float shadow(vec3 p){float t=.04,r=1.;for(int i=0;i<22;i++){float h=map(p+S*t).x;r=min(r,9.*h/t);t+=clamp(h,.04,.5);if(r<.01||t>8.)break;}return clamp(r,0.,1.);}

vec3 scene(vec3 o,vec3 d,float hq,float j,out float tw){
  float t=.05,m=0.; tw=-1.;
  float water=d.y<-.001?-o.y/d.y:1e4;
  for(int i=0;i<80;i++){vec2 h=map(o+d*t);if(h.x<.0015*t){m=h.y;break;}t+=h.x*.92;if(t>16.||t>water)break;}
  vec3 c;
  if(m>.5&&t<water){
    vec3 p=o+d*t,n=nor(p);
    vec3 al=m<1.5?mix(CREMA,DURAZNO,.20)*(.93+.07*fbm(p*3.)):m<2.5?k(150.,0.,66.)*1.1:mix(ROSA,CREMA,.15);
    float df=max(dot(n,S),0.); if(df>0.) df*=shadow(p+n*.01);
    vec3 amb=mix(mix(LILA,ROSA,.25),sky(vec3(0.,.55,.8)),.5+.5*n.y);
    c=al*(amb*.74+sunCol()*df*.62+DURAZNO*.10*max(-n.y,0.));
    if(m>1.5){float f=pow(1.-max(dot(-d,n),0.),3.);c+=sky(reflect(d,n))*vec3(.9,.8,1.)*(.03+.32*f);c+=CREMA*.45*pow(max(dot(reflect(d,n),S),0.),60.);}
    c=mix(c,sky(vec3(d.x,.05,d.z)),smoothstep(7.,16.,t)*.35);
  } else {
    float za=(ZA-o.z)/max(d.z,.001); vec2 q=(o+d*za).xy;
    bool portal=d.z>0.&&arco(q,1.32,3.35)<0.&&q.y>0.;
    if(water<1e3&&!(portal&&water>za)){tw=water;c=vec3(0.);t=water;}
    else {c=portal?noche(d,q):sky(d);t=30.;}
  }
  if(tw<0.||hq>.5){vec4 n=nubes(o,d,t,j,hq);c=c*(1.-n.a)+n.rgb;if(tw>=0.)tw=water+n.a*0.;}
  return c;
}
void main(){
  vec2 u=(gl_FragCoord.xy-C*R)/R.y*Z;
  vec3 o=vec3(-.5,1.72,-3.6), d=normalize(vec3(u.x+.045,u.y,1.));
  float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),tw,x;
  vec3 c=scene(o,d,1.,j,tw);
  if(tw>0.){
    vec3 p=o+d*tw; float far=smoothstep(4.,40.,tw);
    vec2 e=vec2(.05,0.); vec3 w=vec3(p.x*1.1,T*.22,p.z*2.6);
    float a=fbm(w); vec3 n=normalize(vec3((a-fbm(w+e.xyy))*.55,1.,(a-fbm(w+e.yyx))*.75)*vec3(1.-far*.8,1.,1.-far*.8));
    vec3 r=reflect(d,n); r.y=abs(r.y)+.002;
    vec3 rc=scene(p+vec3(0.,.01,0.),r,0.,j,x);
    float F=.42+.58*pow(1.-max(-d.y,0.),5.);
    vec3 deep=mix(mix(LILA,ROSA,.35),AGUA,dia());
    vec3 q=mix(deep*.86,rc,F);
    q=mix(q,sky(vec3(d.x,.03,d.z)),smoothstep(10.,60.,tw)*.8);
    vec4 cl=nubes(o,d,tw,j,1.); c=q*(1.-cl.a)+cl.rgb;
  }
  c=pow(clamp(c,0.,1.),vec3(1./2.2));
  c+=(j-.5)*.022;                          /* grano fino */
  gl_FragColor=vec4(c,1.);
}`;

  const gl = canvas.getContext("webgl", { antialias: false, preserveDrawingBuffer: true });
  let draw = () => {}, quality = 1;

  if (gl) {
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const U = Object.fromEntries(["R", "S", "T", "C", "Z"].map((n) => [n, gl.getUniformLocation(program, n)]));
      draw = (time = 40) => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        const k = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(1.4e6 / (w * h))) * quality;
        const cw = Math.round(w * k), ch = Math.round(h * k);
        if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
        const wide = w / h > 1.05;
        gl.viewport(0, 0, cw, ch);
        gl.uniform2f(U.R, cw, ch);
        gl.uniform3fv(U.S, sun(+slider.value));
        gl.uniform1f(U.T, time);
        // Centro del arco en pantalla y encuadre: a la derecha en ancho, abajo en vertical
        gl.uniform2f(U.C, wide ? 0.685 : 0.5, wide ? 0.425 : 0.27);
        gl.uniform1f(U.Z, wide ? 0.76 : Math.max(0.95, 0.60 * h / w));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        canvas.classList.add("is-ready");
      };
    }
  }

  /* Las nubes se mueven despacio. Se detienen fuera de pantalla, si la persona
     prefiere menos movimiento, o si el equipo no alcanza a dibujarlas bien. */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, frozen = false, clock = 40, last = 0, slow = 0, count = 0, stalls = 0, dirty = true;

  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (!visible || document.hidden) { last = now; return; }
    const moving = !still.matches && !frozen;
    if (!dirty && (!moving || gap < 32)) return;
    if (moving && gap < 400) {
      clock += gap / 1000;
      slow += gap; count++;
      if (count === 24) {
        // Menos resolución si va lento; si aun así no alcanza, queda quieta
        if (slow / count > 48) { if (quality > 0.5) quality *= 0.78; else { frozen = true; quality = 1; } }
        slow = count = 0;
      }
    } else if (moving && last) {
      quality = Math.max(0.45, quality * 0.7);
      if (++stalls > 4) { frozen = true; quality = 1; }
    }
    last = now; dirty = false;
    draw(clock);
  }
  const update = () => { dirty = true; report(+slider.value); };
  slider.addEventListener("input", update);
  new ResizeObserver(update).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  report(+slider.value);
  requestAnimationFrame(frame);
})();
