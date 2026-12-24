/* Portada: la casa de Pedrosillo sale del agua dentro de un arco y una nube la cruza.
   Capas: casa.jpg (foto y recorte), nubes.jpg (luz y recorte), esferas.jpg.
   Sin WebGL queda la imagen fija assets/portada-fija.jpg. */
(() => {
  const canvas = document.getElementById("room");
  const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });
  if (!gl) return;

  /* Encuadre, en altos de portada: x desde la izquierda, y desde abajo */
  function framing(w, h) {
    const a = w / h, wide = a > 1.05 && w > 680;
    if (wide) {
      const s = Math.min(1, (a - 0.02) / 1.5);            // en ventanas más cuadradas todo se reduce
      const hz = 0.285, r = 0.288 * s, cx = a - 0.565 * s;
      return { a, hz, arch: [cx, r, hz + 0.61 * s - r * 0.02], house: [cx - r, hz - 0.050 * s, 0.478 * s], cloud: 1 * s, wide };
    }
    const r = 0.36 * a, hz = 0.15 + 0.07 * Math.min(1, a / 0.5), cx = 0.455 * a, house = 0.565 * a;
    return { a, hz, arch: [cx, r, hz + r * 2.02], house: [cx - r, hz - 0.05 * a, house], cloud: 1.06 * a, wide };
  }

  const FRAG = `
precision highp float;
uniform vec2 R; uniform float T,HZ,CL,WD; uniform vec3 AR,HS; uniform vec2 M; uniform sampler2D H,Q,S,G;
#define P(r,g,b) pow(vec3(r,g,b)/255.,vec3(2.2))
float gr(vec2 p){return texture2D(G,p).r;}
float hs(vec2 p){p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
float fl(vec2 p){return gr(p)*.6+gr(p*2.1+.3)*.4;}
void nube(inout vec3 c,vec2 p,vec2 at,float w,float s,float o,float seed){
  vec2 q=(p-at)/vec2(w,w*.5)+.5; if(q.x<.01||q.x>.99||q.y<.01||q.y>.99) return;
  vec2 f=vec2(fl(q*.06+vec2(T*.0010+seed,seed)),fl(q*.06+vec2(seed*2.,T*.0012)))-.5;
  q=clamp(q+f*vec2(.035,.055)*smoothstep(0.,.15,min(q.y,1.-q.y)),.005,.995);
  vec2 t=vec2((q.x+s)*.5,q.y*.5); float a=texture2D(Q,t).g*o; vec3 l=texture2D(Q,t+vec2(0.,.5)).rgb;
  float k=smoothstep(.02,.90,l.g*.62+l.b*.38);
  vec3 d=mix(P(148.,146.,166.),P(214.,196.,192.),smoothstep(0.,.5,k)); c=mix(c,mix(d,P(255.,248.,238.),smoothstep(.25,1.,k)),a);
}
vec3 cielo(vec2 p){
  float h=max(p.y-HZ,0.), x=clamp(p.x/(R.x/R.y),0.,1.);
  vec3 lo=mix(P(247.,232.,218.),P(214.,205.,214.),smoothstep(0.,1.,x)), hi=mix(P(226.,216.,220.),P(150.,170.,202.),smoothstep(.05,1.,x));
  vec3 c=mix(lo,hi,smoothstep(0.,.62,h)); c+=P(255.,226.,190.)*.16*exp(-x*3.2-h*2.4);
  return c+(fl(vec2(p.x*.07+T*.0004,p.y*.20))-.5)*.05;
}
float arco(vec2 p){vec2 q=p-AR.xy*vec2(1.,0.); float sp=AR.z-AR.y; return p.y>sp?length(vec2(p.x-AR.x,p.y-sp))-AR.y:abs(p.x-AR.x)-AR.y;}
vec4 casa(vec2 p){
  float w=HS.z*1396./904.; vec2 q=(p-HS.xy)/vec2(w,HS.z); if(q.x<=.001||q.x>=.999||q.y<=.001||q.y>=.999) return vec4(0.);
  return vec4(pow(texture2D(H,vec2(q.x,.5+q.y*.5)).rgb,vec3(2.2)),smoothstep(.04,.96,texture2D(H,vec2(q.x,q.y*.5)).g));
}
void bola(inout vec3 c,vec2 p,vec2 at,float r,float s){
  vec2 q=(p-at)/(r*2.04)+.5; if(q.x<.01||q.x>.99||q.y<.01||q.y>.99) return; vec2 t=vec2((q.x+s)*.5,q.y*.5);
  c=mix(c,pow(texture2D(S,t+vec2(0.,.5)).rgb,vec3(2.2)),texture2D(S,t).g);
}
/* todo lo que está sobre el agua; wl es la línea donde se refleja cada cosa */
vec3 escena(vec2 p,float m){
  vec2 a=p-M*.004, b=p-M*.010, d=p-M*.018;
  vec3 c=cielo(p); float x=AR.x, u=CL;
  nube(c,a,vec2(x+.52*u+.01*sin(T*.017),HZ+.12*u),.80*u,0.,.92,.1);
  float px=1.4/R.y, e=smoothstep(px,-px,arco(p));
  if(e>0.){ float h=clamp((p.y-HZ)/(AR.z-HZ),0.,1.); vec3 k=mix(P(196.,208.,220.),P(78.,116.,160.),smoothstep(0.,.95,h)); k=mix(k,P(238.,222.,212.),smoothstep(.22,0.,h)*.8);
    nube(k,a,vec2(x-.17*u+.014*sin(T*.021),HZ+.105*u),.62*u,1.,.95,.3); c=mix(c,k,e); }
  bola(c,a,vec2(x+.215*u,HZ+.480*u),.098*u,0.);
  vec4 h=vec4(0.);
  if(m<.5) h=casa(p);
  else { float d2=.0012+.020*(p.y-HZ); for(int i=0;i<5;i++){ float k=float(i)-2.; vec4 q=casa(p+vec2(k*d2*.35,k*d2)); h+=vec4(q.rgb*q.a,q.a)*.2; } h.rgb/=max(h.a,.001); }
  c=mix(c,h.rgb,h.a*smoothstep(-px,px,p.x-(AR.x-AR.y)));
  nube(c,d,vec2(x-.070*u+.018*sin(T*.024+1.),HZ+.405*u),.58*u,0.,.97,.62);
  return c;
}
void main(){
  vec2 p=gl_FragCoord.xy/R.y; vec3 c;
  float wl=HS.y;                                   /* la casa entra al agua un poco antes del horizonte */
  if(p.y>=HZ) c=escena(p,0.);
  else {
    float z=.10/(HZ-p.y+.004), k=clamp((HZ-p.y)/HZ,0.,1.); vec2 g=vec2((p.x-AR.x)*z,z);
    vec2 n=vec2(vn(g*vec2(5.,13.)+vec2(T*.10,T*.22))+vn(g*vec2(13.,34.)-vec2(T*.16,-T*.36))*.55+vn(g*vec2(31.,80.)+vec2(T*.3,T*.6))*.22*smoothstep(.0,.45,z),
                vn(g*vec2(4.5,14.)+vec2(9.-T*.09,T*.2))+vn(g*vec2(15.,38.)+vec2(T*.18,T*.33))*.55+vn(g*vec2(33.,84.)+vec2(-T*.3,T*.55))*.22*smoothstep(.0,.45,z))-.86;
    float am=mix(.004,.026,k)*mix(1.,.75,1.-WD);
    /* reflejo del cielo y del arco desde el horizonte; el de la casa, desde su línea de agua */
    vec2 r=vec2(p.x+n.x*am,2.*HZ-p.y+n.y*am*1.6+.002); r.y=max(r.y,HZ+.0005);
    c=escena(vec2(r.x,r.y),1.);
    float F=.60+.40*pow(1.-k,3.); c=mix(mix(P(150.,152.,170.),P(196.,184.,186.),1.-p.x/(R.x/R.y))*.80,c,F);
    c*=1.-.10*smoothstep(-.1,.6,n.y); c+=P(255.,240.,224.)*smoothstep(.42,.80,n.x+n.y*.6)*.16*smoothstep(.02,.2,k);
    /* la casa que asoma entre el horizonte y el agua */
    vec4 h=casa(p); float a=h.a*smoothstep(0.,.0016,p.x-(AR.x-AR.y)); float orilla=(gr(vec2(p.x*2.4,T*.012))-.5)*.006;
    a*=smoothstep(wl-.0005+orilla,wl+.0025+orilla,p.y); c=mix(c,h.rgb,a);
    c*=1.-.30*exp(-abs(p.y-wl-orilla)*260.)*step(AR.x-AR.y,p.x)*step(p.x,HS.x+HS.z*1.515);
    float bx=AR.x-AR.y-.13*CL, by=HZ-.085, s=.034*CL, bob=.0016*sin(T*.7); vec3 k2=c;
    if(p.y<by){ vec2 q=vec2(p.x+n.x*am*.8,2.*by-p.y+n.y*am*.6); vec3 k3=c; bola(k3,q,vec2(bx,by+s*.72),s,1.); c=mix(c,k3,.62); }
    vec3 k4=c; bola(k4,p,vec2(bx,by+s*.72+bob),s,1.); c=mix(c,k4,smoothstep(by-.001,by+.001,p.y));
  }
  float bx=AR.x-AR.y-.13*CL, by=HZ-.085, s=.034*CL; if(p.y>=HZ) bola(c,p,vec2(bx,by+s*.72),s,1.);
  c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)*.016;
  gl_FragColor=vec4(c,1.);
}`;

  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  let draw = null;
  Promise.all(["casa", "nubes", "esferas"].map((n) => load(`assets/${n}.webp?v=6`))).then((images) => {
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s));
      gl.attachShader(program, s);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(["R", "T", "HZ", "CL", "WD", "AR", "HS", "M", "H", "Q", "S", "G"].map((n) => [n, gl.getUniformLocation(program, n)]));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    images.forEach((image, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    });
    const S = 256, grain = new Uint8Array(S * S), sum = new Float32Array(S * S);
    for (let cells = 8, amp = 0.55; cells <= 128; cells *= 2, amp *= 0.5) {
      const g = Float32Array.from({ length: cells * cells }, Math.random), sm = (t) => t * t * (3 - 2 * t);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const X = x / S * cells, Y = y / S * cells, i = X | 0, j = Y | 0, a = sm(X - i), b = sm(Y - j), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
        sum[y * S + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b);
      }
    }
    sum.forEach((v, i) => { grain[i] = Math.max(0, Math.min(255, (v / 1.066 - 0.5) * 1.9 * 255 + 128)); });
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, S, S, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    ["H", "Q", "S", "G"].forEach((n, i) => gl.uniform1i(u[n], i));
    draw = (time) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.6e6 / (w * h))) * quality, cw = Math.round(w * k), ch = Math.round(h * k);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      const f = framing(w, h);
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(u.R, cw, ch); gl.uniform1f(u.T, time); gl.uniform1f(u.HZ, f.hz); gl.uniform1f(u.CL, f.cloud); gl.uniform1f(u.WD, f.wide ? 1 : 0);
      gl.uniform3fv(u.AR, f.arch); gl.uniform3fv(u.HS, f.house); gl.uniform2f(u.M, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("is-ready");
    };
    dirty = true;
  }).catch(() => {});

  /* Se detiene fuera de pantalla o si la persona prefiere menos movimiento */
  const still = matchMedia("(prefers-reduced-motion: reduce)"), mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let quality = 1, visible = true, dirty = true, clock = 30, last = 0, slow = 0, count = 0;
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => { mouse.tx = e.clientX / innerWidth * 2 - 1; mouse.ty = 1 - e.clientY / innerHeight * 2; }, { passive: true });
  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (!draw || !visible || document.hidden) { last = now; return; }
    if (gap < 28 || (still.matches && !dirty)) return;
    last = now; dirty = false;
    if (!still.matches) {
      clock += Math.min(gap, 100) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
      if (gap < 400) { slow += gap; if (++count === 40) { if (slow / count > 45 && quality > 0.6) quality *= 0.85; slow = count = 0; } }
    }
    draw(clock);
  }
  addEventListener("focus", () => { quality = 1; slow = count = 0; });
  new ResizeObserver(() => { dirty = true; }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  requestAnimationFrame(frame);
})();
