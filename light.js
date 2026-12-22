/* Portada viva: la imagen assets/portada.webp con agua, cascada, cortinas,
   plantas, nubes y niebla en movimiento, y luz según la hora en Bogotá.
   assets/portada-zonas.png dice qué parte de la imagen es cada cosa, así que
   si cambias la imagen hay que rehacer también ese archivo.
   Sin WebGL, o al abrir index.html con doble clic, se ve la imagen fija. */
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
uniform vec2 R, M; uniform vec4 V; uniform float T, A, E; uniform sampler2D I, K;
vec3 k(float r,float g,float b){return vec3(r,g,b)/255.;}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
mat2 m2=mat2(.8,.6,-.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=m2*p*2.03+3.7;a*=.5;}return s;}
/* zonas: a = agua, cielo, plantas; b = cascada, cortinas, niebla del lago */
vec3 za(vec2 u){return texture2D(K,vec2(clamp(u.x,.002,.998)*.5,u.y)).rgb;}
vec3 zb(vec2 u){return texture2D(K,vec2(.5+clamp(u.x,.002,.998)*.5,u.y)).rgb;}
vec2 wave(vec2 q){return vec2(noise(q*vec2(1.,2.2)+vec2(T*.35,-T*.9))+.5*noise(q*vec2(2.3,5.)+vec2(-T*.5,-T*1.4)),
                              noise(q*vec2(1.3,2.6)+vec2(-T*.3,-T*.8)+9.)+.5*noise(q*vec2(2.9,5.6)+vec2(T*.45,-T*1.3)+4.))-.75;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float day=smoothstep(.10,.70,A), low=1.-day;

  /* Cielo y nubes detrás del texto */
  float y=px.y/R.y; vec2 s=px/R.y;
  vec3 hi=mix(k(190.,180.,222.),k(171.,212.,222.),day), mi=mix(k(240.,214.,214.),k(225.,240.,243.),day), lo=mix(k(247.,224.,200.),k(254.,249.,245.),day);
  vec3 bg=mix(mix(hi,mi,smoothstep(0.,.42,y)),lo,smoothstep(.35,.9,y));
  vec2 w=s*vec2(1.5,2.6)+vec2(T*.012,0.);
  float n=fbm(w+fbm(w*1.4+T*.01)*.9), l=fbm(w+vec2(.10,-.16)+fbm(w*1.4+T*.01)*.9);
  vec3 cloud=mix(k(214.,204.,232.),k(255.,251.,247.),smoothstep(-.10,.13,n-l+.03));
  bg=mix(bg,cloud,smoothstep(.40,.72,n)*.75);

  /* Imagen con un poco de profundidad al mover el cursor */
  vec2 u=(px-V.xy)/V.zw;
  float near=clamp(length((u-vec2(.62,.50))*vec2(1.,.9))*1.5,0.,1.);
  u-=M*(near-.35)*.011;
  vec3 a=za(u), b=zb(u);
  float br=.5+.5*sin(T*.5);

  vec2 d=vec2(0.);
  /* agua: ondas en perspectiva, más grandes cerca */
  float z=max(u.y-.492,.004), persp=min(z*2.1,1.);
  vec2 q=vec2((u.x-.6)/(z+.05)*2.6,1.15/(z+.055)), wv=wave(q);
  vec2 dw=wv*vec2(.0135,.0085)*(.12+persp);
  d+=dw*a.r*smoothstep(.15,.9,za(u+dw).r);
  /* anillos donde cae la cascada */
  vec2 c=(u-vec2(.452,.598))*vec2(1.,3.1); float rr=length(c);
  d.y+=sin(rr*170.-T*6.)*.0016*exp(-rr*9.)*a.r;
  /* plantas y enredaderas */
  float gust=.6+.8*noise(vec2(u.x*2.-T*.28,T*.12));
  float hang=smoothstep(.40,.34,u.y)*smoothstep(.15,.36,u.y)*1.6;
  float ph=u.x*26.+u.y*17.;
  vec2 dp=vec2(sin(T*1.25+ph)+.5*sin(T*2.3+ph*1.9),.35*cos(T*1.05+ph*1.3))*.00135*gust*(.8+hang+smoothstep(.7,1.,u.y));
  d+=dp*a.b*(1.-a.r);
  /* cortinas: sujetas arriba, sueltas abajo */
  float cy=smoothstep(.25,.57,u.y);
  float side=step(.6,u.x);
  d.x+=(sin(T*.8-u.y*13.+u.x*22.)*.62+.38*sin(T*1.7-u.y*22.+u.x*48.))*mix(.0022,.0072,side)*cy*b.g*gust;
  /* cascada */
  float fl=noise(vec2(u.x*210.,u.y*16.-T*4.6)), f2=noise(vec2(u.x*90.+5.,u.y*7.-T*3.1));
  d+=vec2((f2-.5)*.0030,(fl-.5)*.011)*b.r;

  vec3 col=texture2D(I,clamp(u+d,.001,.999)).rgb;
  float lum=dot(col,vec3(.3,.59,.11));
  col+=(smoothstep(.50,.95,fl)*.30+(f2-.5)*.13)*b.r*vec3(.95,.98,1.);

  /* destellos en el agua y luz de fondo que ondula */
  float gl=smoothstep(.10,.45,wv.x*.6+wv.y*.9)*smoothstep(.62,.86,noise(q*vec2(3.2,13.)+vec2(T*.5,-T*1.6))*.65+noise(q*vec2(7.,27.)+vec2(-T*.7,-T*2.))*.45);
  col+=gl*a.r*(.04+.17*smoothstep(.35,.75,lum)*smoothstep(.0,.16,z)+.05*smoothstep(.35,.75,lum))*mix(k(255.,214.,170.),vec3(1.),day);
  float ca=1.-abs(2.*fbm(q*vec2(.9,1.)+T*.16)-1.); col+=pow(ca,9.)*.13*a.r*smoothstep(.70,.95,u.y)*k(190.,235.,235.);

  /* nubes del cielo y niebla */
  float nc=fbm(vec2(u.x*4.2-T*.022,u.y*11.+T*.004));
  col=mix(col,mix(k(250.,214.,204.),vec3(1.,.99,.98),day),smoothstep(.46,.76,nc)*.34*a.g);
  float mi2=fbm(vec2(u.x*6.-T*.045,u.y*17.));
  col=mix(col,k(245.,240.,246.),smoothstep(.36,.72,mi2)*.58*b.b);
  float sp=exp(-dot((u-vec2(.452,.588))*vec2(8.,15.),(u-vec2(.452,.588))*vec2(8.,15.)));
  col=mix(col,vec3(1.),sp*.62*smoothstep(.25,.75,fbm(u*vec2(15.,20.)+vec2(0.,T*.55))));

  /* hora del día */
  col=mix(col*vec3(.92,.80,.90)+vec3(.035,.012,.035),pow(col,vec3(.90))*vec3(1.01,1.015,1.02),day);
  /* luna encendida, con su reflejo */
  vec2 mo=(u-vec2(.6567,.2556))*vec2(.75,1.); float md=length(mo);
  float lamp=(.35+.85*low)*(.88+.12*br);
  vec3 li=k(255.,205.,140.)*lamp*(.10*exp(-md*md*150.)+.26*exp(-md*7.)); col=1.-(1.-col)*(1.-li*smoothstep(1.05,.55,lum)-li*.25);
  col+=k(255.,190.,120.)*lamp*.20*a.r*exp(-pow((u.x-.67)*6.5,2.))*smoothstep(.62,.95,u.y)*(.55+1.2*max(wv.y,0.));
  /* rayos desde los óculos */
  float ang=(u.x-.33)-(u.y)*.30; float ray=smoothstep(.17,0.,abs(ang))*smoothstep(.72,.05,u.y)*(.45+.75*fbm(vec2(ang*16.,T*.08)));
  col+=mix(k(255.,190.,150.),k(255.,248.,235.),day)*ray*.13*(1.-col);
  /* vitrales */
  float vi=smoothstep(.20,.17,length((u-vec2(.10,.225))*vec2(1.,.95)))*smoothstep(.10,.32,max(col.r,col.b)-col.g);
  col+=col*vi*(.25+.22*br);
  /* polen */
  for(int i=0;i<16;i++){float fi=float(i),h=hash(vec2(fi,7.)),g=hash(vec2(fi,3.));
    vec2 p=vec2(fract(h+T*.006*(g-.4)+.02*sin(T*.3+fi)),.95-fract(g+T*.011*(.5+h))*.75);
    float r=length((u-p)*vec2(.75,1.)); col+=k(255.,236.,200.)*.55*smoothstep(.0032,0.,r)*(.4+.6*sin(T*1.4+fi*2.));}

  /* La imagen nace entre nubes: por la izquierda en ancho, por arriba en vertical */
  float e=E>.5?u.x:u.y, across=E>.5?s.y*2.1:s.x*2.6;
  float m=fbm(vec2(across,e*4.5-T*.018)+fbm(vec2(across*2.,e*7.)+T*.02)*.8);
  float al=smoothstep(.0,mix(.17,.17,E),e+(m-.5)*mix(.34,.40,E)-mix(.045,.05,E));
  float rim=smoothstep(0.,.5,al)*smoothstep(1.,.45,al);
  float sh=fbm(vec2(across+.10,e*4.5-T*.018-.12)+fbm(vec2(across*2.,e*7.)+T*.02)*.8);
  col=mix(col,mix(k(216.,205.,232.),k(255.,250.,246.),smoothstep(-.09,.12,m-sh+.02)),rim*.88);
  if(e<0.) al=0.;
  col=mix(bg,col,al);
  col+=(hash(gl_FragCoord.xy+fract(T))-.5)*.014;
  gl_FragColor=vec4(col,1.);
}`;

  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, preserveDrawingBuffer: true });
  let draw = () => {}, quality = 1, ready = false;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  function start(images) {
    const program = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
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
    const U = Object.fromEntries(["R", "M", "V", "T", "A", "E", "I", "K"].map((n) => [n, gl.getUniformLocation(program, n)]));
    images.forEach((image, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    });
    gl.uniform1i(U.I, 0);
    gl.uniform1i(U.K, 1);

    draw = (time) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / (w * h))) * quality;
      const cw = Math.round(w * k), ch = Math.round(h * k);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      const wide = w / h > 1.05;
      // Encuadre de la imagen (3:4): a la derecha en ancho, abajo en vertical
      const iw = wide ? Math.max(w * 0.655, h * 0.80) : Math.max(w * 1.25, h * 0.44);
      const ih = iw * 4 / 3;
      const x = wide ? w - iw * 0.968 : (w - iw) * 0.62;
      const y = wide ? (h - ih) * 0.28 : h - ih * 0.985;
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(U.R, cw, ch);
      gl.uniform2f(U.M, pointer.x, pointer.y);
      gl.uniform4f(U.V, x * k, y * k, iw * k, ih * k);
      gl.uniform1f(U.T, time);
      gl.uniform1f(U.A, sun(+slider.value)[1]);
      gl.uniform1f(U.E, wide ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("is-ready");
    };
    ready = true;
    dirty = true;
  }

  const load = (src) => new Promise((ok, no) => {
    const image = new Image();
    image.onload = () => ok(image);
    image.onerror = no;
    image.src = src;
  });
  if (gl) Promise.all([load("assets/portada.webp"), load("assets/portada-zonas.png")]).then(start)
    .catch(() => console.info("Portada fija: la animación necesita abrir el sitio desde internet."));

  /* El movimiento se detiene fuera de pantalla, si la persona
     prefiere menos movimiento, o si el equipo no alcanza a dibujarlas bien. */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, frozen = false, clock = 40, last = 0, slow = 0, count = 0, stalls = 0, dirty = true;

  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (!ready || !visible || document.hidden) { last = now; return; }
    const moving = !still.matches && !frozen;
    if (!dirty && (!moving || gap < 15)) return;
    if (moving && gap < 400) {
      clock += gap / 1000;
      slow += gap; count++;
      if (count === 40) {
        // Menos resolución si va lento; si aun así no alcanza, queda quieta
        if (slow / count > 36) { if (quality > 0.5) quality *= 0.78; else { frozen = true; quality = 1; } }
        slow = count = 0;
      }
    } else if (moving && last) {
      quality = Math.max(0.45, quality * 0.7);
      if (++stalls > 4) { frozen = true; quality = 1; }
    }
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    last = now; dirty = false;
    draw(clock);
  }
  const update = () => { dirty = true; report(+slider.value); };
  slider.addEventListener("input", update);
  new ResizeObserver(update).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  if (matchMedia("(hover: hover)").matches) window.addEventListener("pointermove", (e) => {
    pointer.tx = e.clientX / innerWidth * 2 - 1;
    pointer.ty = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
  report(+slider.value);
  requestAnimationFrame(frame);
})();
