/* Portada: un podio de gradas, un arco y una escalera que sube a la nube.
   La arquitectura es un render con luz física (assets/escena-*.jpg): una imagen de
   luz ambiente, doce posiciones del sol de Bogotá y una de luz nocturna. Aquí se
   mezclan según la hora y se dibujan el cielo, las nubes y el agua.
   Sin WebGL queda la imagen fija assets/portada-fija.jpg. */
(() => {
  const canvas = document.getElementById("room"), slider = document.getElementById("hour");
  if (!canvas || !slider) return;
  const hero = canvas.closest(".hero"), roomBox = canvas.parentElement;

  /* ---------- Sol de Bogotá ---------- */
  const LAT = 4.711 * Math.PI / 180;
  function altitude(hour, date = new Date()) {
    const day = Math.floor((date - new Date(date.getFullYear(), 0, 0)) / 864e5);
    const dec = -23.44 * Math.PI / 180 * Math.cos(2 * Math.PI / 365 * (day + 10));
    return Math.asin(Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos((hour - 12) * Math.PI / 12)) * 180 / Math.PI;
  }
  function report(hour) {
    const total = Math.round(hour * 60);
    document.dispatchEvent(new CustomEvent("room:hour", { detail: { hour, time: `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`, alt: Math.max(0, Math.round(altitude(hour))) } }));
  }

  /* ---------- Encuadre: lo comparten el dibujo y los rótulos de las gradas ---------- */
  const EYE = 2.3, NEAR = 3.6, SHIFT = 0.045;
  const STEP = { rise: 0.36, tread: 0.72, first: 3.3, half: [2.45, 2.2, 1.95, 1.7] };
  const LAKE = 84;   // alto del corte del lago, en px
  function framing() { /*F*/
    const w = canvas.clientWidth, h = canvas.clientHeight, wide = w / h > 1.05 && w > 680;
    if (wide) { const z = Math.max(0.90, 0.60 * h / w * 1.9); return { w, h, cx: Math.min(0.70, 1 - (0.40 * h / z + 14) / w), cy: 0.50 + LAKE * 0.45 / h, z }; }
    const z = 0.80 * h / w;                       // el podio llena el ancho
    return { w, h, cx: 0.5 - 0.022 / z * h / w, cy: Math.max(0.36, (0.36 * h / z + LAKE + 62) / h), z };
  }
  function place() {
    const f = framing(), k = f.h / f.z;
    const X = (u) => f.cx * f.w + u * k, Y = (v) => f.h - f.cy * f.h - v * k;
    hero.querySelectorAll(".treads li").forEach((li, i) => {
      const d = STEP.first + i * STEP.tread + NEAR, half = STEP.half[i];
      const x0 = X((-half + 0.5) / d - SHIFT), x1 = X((half + 0.5) / d - SHIFT);
      const y1 = Y((i * STEP.rise - EYE) / d), y0 = Y(((i + 1) * STEP.rise - 0.055 - EYE) / d);
      li.style.cssText = `left:${x0.toFixed(1)}px;width:${(x1 - x0).toFixed(1)}px;top:${y0.toFixed(1)}px;height:${(y1 - y0).toFixed(1)}px;--u:${(k / d).toFixed(2)}px`;
    });
    // La imagen fija usa el mismo encuadre
    roomBox.style.backgroundSize = `${(2.4 * k).toFixed(0)}px auto`;
    roomBox.style.backgroundPosition = `${X(-1.2).toFixed(0)}px ${Y(0.6).toFixed(0)}px`;
  }

  /* ---------- Color de cada hora ---------- */
  // cielo bajo, medio, alto | luz ambiente | luz del sol | nube al sol | nube en sombra | agua | noche | sol
  const KEYS = [
    [5.0,  "4a4680", "35336b", "1f2150", "4a4a86", "000000", "7b74b4", "3c3a72", "2c3166", 1, 0],
    [5.9,  "f0b9a8", "b99cc8", "7f83bd", "a99bc6", "ffb48a", "f7c4ba", "9a8cc4", "8a86ba", .35, .15],
    [6.8,  "fbd9bd", "edc4cb", "b0b2dc", "d6c6da", "ffc79c", "ffe3d0", "b9a9d4", "b0b4d4", 0, .95],
    [8.5,  "fbebdc", "dfe0ec", "a9c4e2", "dcdbe8", "fff0dc", "fffaf4", "bdb6dc", "a3bfd6", 0, 1],
    [12.0, "f3f3f0", "c9e1ea", "86b8d8", "dfe6ee", "fffaf0", "ffffff", "b8c0de", "86b4ca", 0, 1],
    [15.5, "fbeedd", "d9dfec", "9dbbe0", "dedae6", "ffe9c8", "fff6ea", "bdb3d8", "9ab6d0", 0, 1],
    [17.2, "fbdcbd", "e6cdd2", "b9c0dc", "cfc8d6", "ffcf9c", "ffe9d2", "a9a3c6", "a3a9c4", 0, 1],
    [17.7, "f7c4a4", "d9b0bf", "a9a9d2", "b9aec8", "ffb07c", "f7ccb4", "9489b6", "9b94b8", .1, .55],
    [18.2, "a9748c", "705f94", "474a88", "7a70a0", "ff9a68", "c3939f", "585590", "565484", .55, .1],
    [19.0, "8a6cae", "564b97", "2e2c6a", "5a5296", "000000", "8f7dbd", "46407f", "3a3778", .92, 0],
    [20.5, "4b4488", "2c2b66", "171a45", "3f3f7a", "000000", "6a64a6", "2f2e65", "22275a", 1, 0],
    [22.0, "3d3a7a", "242559", "12153a", "383a72", "000000", "5b589a", "282959", "1b204e", 1, 0]
  ].map((k) => k.map((v) => typeof v === "string" ? [0, 2, 4].map((i) => Math.pow(parseInt(v.slice(i, i + 2), 16) / 255, 2.2)) : v));
  function mood(hour) {
    let i = 1;
    while (i < KEYS.length - 1 && hour > KEYS[i][0]) i++;
    const a = KEYS[i - 1], b = KEYS[i], t = Math.min(1, Math.max(0, (hour - a[0]) / (b[0] - a[0])));
    return a.map((v, n) => Array.isArray(v) ? v.map((x, c) => x + (b[n][c] - x) * t) : v + (b[n] - v) * t);
  }
  const SUNS = [6.1, 6.7, 7.5, 8.6, 10, 11.5, 13, 14.5, 15.6, 16.6, 17.35, 17.9];

  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `
precision highp float;
uniform vec2 R,C; uniform float Z,T,H,N,E; uniform vec3 K[8]; uniform vec4 W[4]; uniform vec4 F;
uniform sampler2D A,S0,S1,S2,S3,L,Q,G;
#define P(c) pow(c,vec3(2.2))
float gr(vec2 p){return texture2D(G,p).r;}
float flow(vec2 p){return gr(p)*.6+gr(p*2.1+.3)*.4;}
float arco(vec2 p,float r){return p.y>3.69?length(vec2(p.x,p.y-3.69))-r:abs(p.x)-r;}

/* Nube: tres luces ya calculadas (derecha, izquierda, arriba) que se mezclan con la hora */
void nube(inout vec3 c,vec2 u,vec2 at,float w,float s,float o,float seed){
  vec2 q=(u-at)/vec2(w,w*.5)+.5;
  if(q.x<=.01||q.x>=.99||q.y<=.01||q.y>=.99) return;
  vec2 f=vec2(flow(q*.05+vec2(T*.0011+seed,seed)),flow(q*.05+vec2(seed*2.,T*.0013)))-.5;
  q=clamp(q+f*vec2(.05,.08)*smoothstep(0.,.15,min(q.y,1.-q.y)),.006,.994);
  vec2 t=vec2((q.x+s)*.5,q.y*.5);
  float a=texture2D(Q,t).g*o; vec3 l=texture2D(Q,t+vec2(0.,.5)).rgb;
  float e=clamp((H-6.)/12.,0.,1.);                       /* 0 oriente, 1 poniente */
  float k=e<.5?mix(l.r,l.b,e*1.5):mix(l.b,l.g,e*1.5-.5);
  k=mix(k,l.b*.8,N); k=smoothstep(.04,.92,k);
  c=mix(c,mix(K[6],K[5],k),a);
}
vec3 cielo(vec2 u){
  float h=max(u.y,0.);
  vec3 c=mix(K[0],K[1],smoothstep(0.,.20,h)); c=mix(c,K[2],smoothstep(.10,.62,h));
  float v=flow(vec2(u.x*.05+T*.0004,u.y*.16+.2)); c=mix(c,K[5],smoothstep(.48,.80,v)*.42*smoothstep(.55,.10,h)*(1.-N*.7));
  if(N>.01){ vec2 g=u*34.,i=floor(g); float r=fract(sin(dot(i,vec2(12.99,78.2)))*43758.5);
    vec2 o=fract(g)-.5-.35*vec2(sin(r*90.),cos(r*70.));
    c+=N*step(.80,r)*smoothstep(.055,0.,length(o))*(.5+.5*sin(T*(.6+r)+r*50.))*vec3(1.,.95,.9)*smoothstep(.02,.2,h)*(r-.6)*2.6; }
  float x=mod(T*.0016,3.);
  nube(c,u,vec2(mod(1.9+x,3.)-1.5,.055),.42,1.,.55,.7);
  nube(c,u,vec2(mod(.7+x,3.)-1.5,.080),.55,0.,.60,.2);
  nube(c,u,vec2(-.62+.02*sin(T*.021),.36),.62,1.,.55,.5);
  nube(c,u,vec2(.265+.012*sin(T*.03),.105),.66,0.,1.,.1);
  nube(c,u,vec2(-.30+.014*sin(T*.026+1.),.020),.50,1.,.96,.35);
  return c;
}
/* Dentro del arco es otra hora: de día anochece, de noche amanece */
vec3 otra(vec2 u){
  float y=clamp((u.y+.09)/.34,0.,1.);
  vec3 d=mix(P(vec3(.97,.74,.60)),P(vec3(.86,.55,.68)),smoothstep(.0,.42,y)); d=mix(d,P(vec3(.42,.36,.70)),smoothstep(.35,1.,y));
  vec3 n=mix(P(vec3(.99,.80,.62)),P(vec3(.96,.72,.72)),smoothstep(.1,.6,y)); n=mix(n,P(vec3(.66,.66,.88)),smoothstep(.5,1.,y));
  vec2 g=u*60.,i=floor(g); float r=fract(sin(dot(i,vec2(12.99,78.2)))*43758.5); vec2 o=fract(g)-.5;
  d+=step(.80,r)*smoothstep(.10,0.,length(o))*smoothstep(.55,.9,y)*(.6+.4*sin(T*.9+r*40.));
  return mix(d,n,N);
}
vec3 piedra(vec2 t,out float a){
  vec4 l=texture2D(L,t); a=l.g;
  vec3 amb=P(texture2D(A,t).rgb), alb=amb/max(max(amb.r,amb.g),max(amb.b,.004));
  vec3 s0=texture2D(S0,t).rgb,s1=texture2D(S1,t).rgb,s2=texture2D(S2,t).rgb,s3=texture2D(S3,t).rgb;
  float s=dot(s0,W[0].xyz)+dot(s1,W[1].xyz)+dot(s2,W[2].xyz)+dot(s3,W[3].xyz); s=s*s;
  vec3 c=amb*K[3]*mix(.84,1.25,N)+alb*s*K[4]*E*1.22;
  float w=l.r*l.r; c+=alb*mix(vec3(1.,.50,.24),vec3(1.,.72,.48),w)*w*N*2.5;
  return c;
}
vec3 escena(vec2 u,float ref){
  vec3 c=cielo(u); vec2 d=vec2(u.x+.045,u.y);
  vec2 q=vec2(-.5,2.3)+d*10.15, b=vec2(-.5,2.3)+d*11.10;
  float hueco=ref>.5?0.:smoothstep(.006,-.006,max(arco(q,1.),1.40-q.y));
  if(hueco>0.) c=mix(c,otra(u),hueco);
  float a; vec2 t; bool in_;
  if(ref<.5){ t=(u-vec2(-.36,-.36))/vec2(.78,.68); in_=t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.; t.y=mix(${"REFH"},1.,t.y); }
  if(ref<.5&&in_){ vec3 p=piedra(t,a); c=mix(c,p,a); }
  if(hueco>0.){ float m=hueco*smoothstep(.006,-.006,arco(b,1.));
    if(m>0.){ vec3 k=c; nube(k,u,vec2(-.010+.006*sin(T*.05),.150),.36,0.,1.,.8); nube(k,u,vec2(.05+.005*sin(T*.04+2.),.118),.24,1.,.9,.45); c=mix(c,k,m); } }
  return c;
}
void main(){
  vec2 u=(gl_FragCoord.xy-C*R)/R.y*Z; vec3 c;
  if(u.y>=0.) c=escena(u,0.);
  else {
    float dist=2.3/(-u.y); vec2 p=vec2((u.x+.045)*dist,dist);
    vec2 w1=p*vec2(.030,.055)+vec2(T*.0035,T*.0060), w2=p*vec2(.074,.121)-vec2(T*.0050,-T*.0085);
    vec2 n=vec2(gr(w1)+gr(w2+.37),gr(w1+.61)+gr(w2+.13))-1.;
    float amp=.30/(1.+dist*.10);
    vec2 v=vec2(u.x+n.x*.10*amp,-u.y+n.y*.34*amp); v.y=abs(v.y)+.0005;
    vec3 r=cielo(v);
    vec2 t=vec2((v.x+.36)/.78,(v.y-.30)/.50);
    if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){ float a; vec3 s=piedra(vec2(t.x*.5,t.y*${"REFH"}*.985),a); r=mix(r,s*.94,a); }
    float F=.50+.50*pow(1.-clamp(-u.y*1.35,0.,1.),3.);
    c=mix(K[7]*.92,r,F);
    float br=gr(p*vec2(.22,.62)+vec2(T*.012,-T*.016))*gr(p*vec2(.31,.80)-vec2(T*.010,T*.013)); c+=K[5]*smoothstep(.50,.80,br)*.30*(1.-N*.6)*smoothstep(.02,.10,-u.y);
    c=mix(c,K[0],smoothstep(.035,0.,-u.y)*.55);
    vec2 h=vec2(-.5,2.3)+vec2(u.x+.045,u.y)*10.15; c=mix(c,otra(u),smoothstep(.006,-.006,max(arco(h,1.),1.40-h.y)));
    vec2 g=(u-vec2(-.36,-.36))/vec2(.78,.68);
    if(g.x>0.&&g.x<1.&&g.y>0.){ float a; vec3 s=piedra(vec2(g.x,mix(${"REFH"},1.,g.y)),a); c=mix(c,s,a); }
  }
  /* halo de la esfera encendida y una nube que cruza por delante */
  c+=vec3(1.,.55,.38)*N*.20*exp(-length(u-vec2(.247,.197))*13.);
  nube(c,u,vec2(-.205+.02*sin(T*.022+4.),-.018),.27,0.,.95,.62);
  /* el lago en corte: lámina de agua, fondo y la caída hacia el edificio */
  float py=gl_FragCoord.y/R.y, px=gl_FragCoord.x/R.x;
  if(py<F.x){
    float v=py/F.x, ray=gr(vec2(px*1.3+v*.10+T*.004,.3))*gr(vec2(px*3.1-v*.16-T*.006,.7));
    vec3 a=mix(P(vec3(.106,.114,.161)),mix(K[7],K[6],.25)*.80,smoothstep(.0,.95,v)); a+=K[5]*ray*.55*v*v*(1.-N*.5);
    float x=(px-F.y)/F.z, e=smoothstep(1.15,.55,abs(x)+(gr(vec2(x*.3,v*.2+T*.09))-.5)*.5);
    float q=gr(vec2(x*.34+.6,-v*.05-T*.11))*.55+gr(vec2(x*.95,-v*.09-T*.19))*.45;
    a=mix(a,mix(K[7],P(vec3(.92,.95,1.)),smoothstep(.45,.75,q)),e*smoothstep(1.,.45,v)*.72);
    a+=K[5]*.65*smoothstep(.035,0.,1.-v);
    c=mix(c,a,smoothstep(F.x,F.x-1.5/R.y,py));
  }
  c=c/(1.+max(c-.85,0.)*.7);
  c=pow(max(c,0.),vec3(1./2.2));
  c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)*.010;
  gl_FragColor=vec4(c,1.);
}`.replaceAll("REFH", "REF_H");

  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: true });
  let draw = null, quality = 1, shown = +slider.value;

  function start(images) {
    const program = gl.createProgram();
    const refh = (1 - images[0].plate / images[0].height).toFixed(6);
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG.replaceAll("REF_H", refh)]]) {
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
    const U = (n) => gl.getUniformLocation(program, n);
    const u = Object.fromEntries(["R", "C", "Z", "T", "H", "N", "E", "F", "K", "W"].map((n) => [n, U(n)]));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    ["A", "S0", "S1", "S2", "S3", "L", "Q"].forEach((name, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, images[i].image);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      gl.uniform1i(U(name), i);
    });
    // Ruido suave y repetible para el agua, la bruma y el borde de las nubes
    const S = 256, grain = new Uint8Array(S * S), sum = new Float32Array(S * S);
    for (let cells = 8, amp = 0.55; cells <= 128; cells *= 2, amp *= 0.5) {
      const g = Float32Array.from({ length: cells * cells }, Math.random), sm = (t) => t * t * (3 - 2 * t);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const X = x / S * cells, Y = y / S * cells, i = X | 0, j = Y | 0, a = sm(X - i), b = sm(Y - j), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
        sum[y * S + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b);
      }
    }
    sum.forEach((v, i) => { grain[i] = Math.max(0, Math.min(255, (v / 1.066 - 0.5) * 1.9 * 255 + 128)); });
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, S, S, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.uniform1i(U("G"), 7);

    draw = (time) => {
      const f = framing();
      if (!f.w || !f.h) return;
      const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(2.2e6 / (f.w * f.h))) * quality;
      const cw = Math.round(f.w * k), ch = Math.round(f.h * k);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      const m = mood(shown), w = new Float32Array(16);
      let i = 0;
      while (i < SUNS.length - 2 && shown > SUNS[i + 1]) i++;
      const t = Math.min(1, Math.max(0, (shown - SUNS[i]) / (SUNS[i + 1] - SUNS[i])));
      const put = (n, v) => { w[(n / 3 | 0) * 4 + n % 3] = v; };
      put(i, 1 - t); put(i + 1, t);
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(u.R, cw, ch);
      gl.uniform2f(u.C, f.cx, f.cy);
      gl.uniform1f(u.Z, f.z);
      const wide = matchMedia("(min-width:1000px), (min-width:860px) and (min-aspect-ratio:6/5)").matches;
      gl.uniform4f(u.F, LAKE / f.h, wide ? 0.3592 : 0.9015, wide ? 0.0509 : 0.0503, 0);
      gl.uniform1f(u.T, time);
      gl.uniform1f(u.H, shown);
      gl.uniform1f(u.N, m[9]);
      gl.uniform1f(u.E, m[10]);
      gl.uniform3fv(u.K, m.slice(1, 9).flat());
      gl.uniform4fv(u.W, w);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.classList.add("is-ready");
    };
    dirty = true;
  }
  const load = (src) => new Promise((ok, no) => {
    const image = new Image();
    image.onload = () => ok({ image, height: image.naturalHeight, plate: Math.round(image.naturalWidth * 0.68 / 0.78) });
    image.onerror = no;
    image.src = src;
  });
  const size = Math.min(innerWidth, innerHeight) < 600 ? "-s" : "";
  if (gl) Promise.all([...["ambiente", "sol1", "sol2", "sol3", "sol4", "noche"].map((n) => `assets/escena-${n}${size}.jpg`), "assets/nubes.jpg"].map(load)).then(start)
    .catch(() => console.info("Portada fija: la animación necesita abrir el sitio desde internet."));

  /* ---------- Movimiento: se detiene fuera de pantalla o si el equipo no alcanza ---------- */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = true, frozen = false, clock = 40, last = 0, slow = 0, count = 0, stalls = 0, dirty = true, pause = 1500, wake = 0;
  function rest(now) { frozen = true; quality = 1; wake = now + pause; pause = Math.min(pause * 2, 12000); }
  const resume = () => { pause = 1500; wake = 0; quality = 1; stalls = slow = count = 0; };
  window.addEventListener("focus", resume);
  document.addEventListener("visibilitychange", resume);

  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (!draw || !visible || document.hidden) { last = now; return; }
    if (frozen && now > wake) { frozen = false; stalls = slow = count = 0; last = now; }
    if (playing) {
      slider.value = Math.min(+slider.max, playing.from + (now - playing.start) / 1000 * 0.95);
      if (+slider.value >= +slider.max) stop();
      report(+slider.value);
    }
    const diff = +slider.value - shown;
    if (Math.abs(diff) > 0.004) { shown = still.matches ? +slider.value : shown + diff * Math.min(1, gap / 260); dirty = true; }
    else shown = +slider.value;
    hero.classList.toggle("night", shown > 17.95 || shown < 5.6);
    const moving = !still.matches && !frozen;
    if (gap < 28 || (!dirty && !moving)) return;
    if (moving && gap < 400) {
      clock += gap / 1000; slow += gap; count++;
      if (count === 40) {
        if (slow / count > 46) { if (quality > 0.7) quality *= 0.85; else rest(now); }
        slow = count = 0;
      }
    } else if (moving && last) {
      quality = Math.max(0.6, quality * 0.8);
      if (++stalls > 4) rest(now);
    }
    last = now; dirty = false;
    draw(clock);
  }

  /* ---------- Controles ---------- */
  const play = document.getElementById("play");
  let playing = null;
  const stop = () => { playing = null; play.setAttribute("aria-pressed", "false"); };
  play.addEventListener("click", () => {
    if (playing) return stop();
    slider.step = "0.01";
    playing = { from: +slider.min, start: performance.now() };
    play.setAttribute("aria-pressed", "true");
  });
  for (const type of ["pointerdown", "keydown"]) slider.addEventListener(type, () => { stop(); slider.step = "0.25"; });
  slider.addEventListener("input", () => { dirty = true; report(+slider.value); });
  new ResizeObserver(() => { place(); dirty = true; }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  document.addEventListener("projects:shown", place);
  place();
  report(+slider.value);
  requestAnimationFrame(frame);
})();
