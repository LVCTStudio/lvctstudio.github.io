/* El corte: cada nivel del edificio es un render (assets/nivel-*.jpg). Aquí se dibujan
   el agua que baja de un nivel al siguiente, el reflejo del piso y la luz que se
   enciende al llegar. Sin WebGL quedan los renders fijos. */
(() => {
  const levels = [...document.querySelectorAll(".level")], strips = [...document.querySelectorAll("canvas.fall")];
  const wide = matchMedia("(min-width:1000px), (min-width:860px) and (min-aspect-ratio:6/5)"), still = matchMedia("(prefers-reduced-motion: reduce)");
  // Encuadre de los renders: entrada y salida del agua, medio ancho, piso y horizonte
  const VIEW = {
    d: { x: 0.1408, half: 0.0509, land: 0.072, lip: 0.054, back: 0.0922, far: 0.24, horizon: 0.46 },
    m: { x: 0.4015, half: 0.0503, land: 0.049, lip: 0.031, back: 0.0695, far: 0.088, horizon: 0.45 }
  };
  const side = (i, v) => (i % 2 ? 1 : -1) * (v === "d" ? 1 : -1);
  const mode = () => wide.matches ? "d" : "m";
  const plate = (n, v, part = "") => `assets/nivel-${v}${n}${part}.jpg?v=1`;
  function dress() {
    const v = mode();
    levels.forEach((el) => { const img = el.querySelector(".plate"), src = plate(el.dataset.level, v); if (img.getAttribute("src") !== src) img.src = src; });
  }
  dress();
  wide.addEventListener("change", dress);

  const lens = document.createElement("canvas");
  const gl = lens.getContext("webgl", { antialias: false, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return;
  const FRAG = `
precision highp float;
uniform vec2 R; uniform float BACK,T,L,Y0,ASP,IN,OUT,HW,LAND,LIP,FAR,STRIP,SEA,HAS; uniform sampler2D C,P,G;
float gr(vec2 p){return texture2D(G,p).r;}
/* velo de agua: x de -1 a 1, y hacia abajo en anchos de página */
vec2 velo(float x,float y){
  float s=gr(vec2(x*.16+.2,y*.13-T*.080))*.34+gr(vec2(x*.52+.6,y*.17-T*.130))*.36+gr(vec2(x*1.6+.1,y*.24-T*.20))*.30;
  float e=1.-smoothstep(.62,1.,abs(x)+(gr(vec2(x*.3,y*.5-T*.12))-.5)*.5);
  return vec2(e*(.12+.88*smoothstep(.40,.70,s)),smoothstep(.54,.80,s)*e);
}
vec3 agua(vec2 v,vec3 b){vec3 c=mix(vec3(.46,.56,.66),vec3(.93,.96,1.),v.y); return mix(b,c,clamp(v.x*.66,0.,1.));}
void main(){
  vec2 u=gl_FragCoord.xy/R; float down=Y0+(1.-u.y)*ASP;
  if(STRIP>.5){ vec2 v=velo(u.x*2.-1.,down); vec3 c=mix(vec3(.46,.56,.66),vec3(.93,.96,1.),v.y); float a=clamp(v.x*.66,0.,1.); gl_FragColor=vec4(c*a,a); return; }
  float t=clamp((FAR-u.y)/(FAR-LIP),0.,1.)*step(LIP,u.y);
  vec2 w=vec2(gr(vec2(u.x*2.4,u.y*9.+T*.030))-.5,gr(vec2(u.x*3.1+.4,u.y*12.-T*.036))-.5);
  /* anillos donde cae el agua */
  vec2 d=vec2(u.x-IN,(u.y-LAND)*3.4/ASP*ASP); float q=length(d); float an=sin(q*190.-T*5.)*exp(-q*13.);
  vec2 k=u+vec2(w.x*.0045+an*.0014,w.y*.0065+an*.002)*t*(SEA>.5?.55:1.);
  k.y=max(k.y,LIP+.001*step(LIP,u.y)); if(u.y<LIP) k=u;
  vec3 c=texture2D(C,k).rgb; vec3 p=HAS>.5?texture2D(P,k).rgb:c*.16;
  c=mix(p,c,L);
  float e=.35+.65*L;
  if(IN>0.&&u.y>LAND){ float x=(u.x-IN)/HW; if(abs(x)<1.1) c=agua(velo(x,down)*vec2(e,1.),c); }
  /* el agua resbala por el borde del vacío y cae al nivel de abajo */
  if(OUT>0.&&u.y<BACK){ float s=clamp((u.y-LIP)/(BACK-LIP),0.,1.), z=mix(1.,.951,s); vec2 o=vec2(.5+(OUT-.5)*z,HW*z); float x=(u.x-o.x)/o.y;
    if(abs(x)<1.12){ vec2 v=velo(x,down+s*s*.05); float in_=smoothstep(1.12,1.04,abs(x)); c=mix(c,mix(vec3(.085,.10,.145),vec3(.30,.37,.45),s*s*.8),in_*.94); v.x*=mix(1.,1.35,s)*smoothstep(1.,.86,s); c=agua(v,c); c+=vec3(.80,.87,.95)*smoothstep(.10,.0,abs(s-.97))*.35*in_*e; } }
  /* bruma al caer */
  if(IN>0.){ vec2 m=vec2((u.x-IN)/(HW*1.9),(u.y-LAND)/(.055)); float f=exp(-dot(m,m)*1.3)*(.45+.55*gr(vec2(u.x*3.+T*.02,u.y*5.-T*.04))); c=mix(c,vec3(.80,.86,.92),f*.42*e*step(LIP,u.y)); }
  c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))-.5)*.010;
  gl_FragColor=vec4(c,1.);
}`;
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
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p"); gl.linkProgram(program); gl.useProgram(program);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["BACK", "R", "T", "L", "Y0", "ASP", "IN", "OUT", "HW", "LAND", "LIP", "FAR", "STRIP", "SEA", "HAS", "C", "P", "G"].map((n) => [n, gl.getUniformLocation(program, n)]));
  gl.uniform1i(u.C, 0); gl.uniform1i(u.P, 1); gl.uniform1i(u.G, 2);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  function texture(image) {
    const t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t;
  }
  { // ruido repetible
    const S = 256, grain = new Uint8Array(S * S), sum = new Float32Array(S * S);
    for (let cells = 8, amp = 0.55; cells <= 128; cells *= 2, amp *= 0.5) {
      const g = Float32Array.from({ length: cells * cells }, Math.random), sm = (t) => t * t * (3 - 2 * t);
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
        const X = x / S * cells, Y = y / S * cells, i = X | 0, j = Y | 0, a = sm(X - i), b = sm(Y - j), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
        sum[y * S + x] += amp * ((g[j * cells + i] * (1 - a) + g[j * cells + i1] * a) * (1 - b) + (g[j1 * cells + i] * (1 - a) + g[j1 * cells + i1] * a) * b);
      }
    }
    sum.forEach((v, i) => { grain[i] = Math.max(0, Math.min(255, (v / 1.066 - 0.5) * 1.9 * 255 + 128)); });
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, S, S, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  }
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

  const items = [
    ...levels.map((el) => ({ el, canvas: el.querySelector("canvas"), n: +el.dataset.level, light: 0, near: false, tex: {} })),
    ...strips.map((canvas) => ({ el: canvas, canvas, strip: true, near: false }))
  ];
  items.forEach((it) => { it.pen = it.canvas.getContext("2d"); });
  const watch = new IntersectionObserver((list) => list.forEach((e) => {
    const it = items.find((x) => x.el === e.target);
    it.near = e.isIntersecting;
    if (it.near && !it.strip) fetchPlates(it);
  }), { rootMargin: "70% 0px" });
  items.forEach((it) => watch.observe(it.el));
  wide.addEventListener("change", () => items.forEach((it) => { if (it.near && !it.strip) fetchPlates(it); }));
  function fetchPlates(it) {
    const v = mode();
    if (it.tex[v]) return;
    it.tex[v] = {};
    Promise.all([load(plate(it.n, v)), it.n < 4 ? load(plate(it.n, v, "-p")) : null]).then(([c, p]) => {
      it.tex[v] = { c: texture(c), p: p && texture(p) };
    }).catch(() => {});
  }

  let quality = 1, last = 0, slow = 0, count = 0, clock = 20;
  function paint(it, v, gap) {
    const box = it.canvas.getBoundingClientRect(), vh = innerHeight;
    if (box.bottom < 0 || box.top > vh || !box.width) return false;
    const t = it.strip ? null : it.tex[v];
    if (!it.strip && !t?.c) return false;
    const k = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1.7e6 / (box.width * Math.min(box.height, vh)))) * quality * (it.strip ? 0.8 : 1);
    const w = Math.round(box.width * k), h = Math.round(box.height * k);
    if (it.canvas.width !== w || it.canvas.height !== h) { it.canvas.width = w; it.canvas.height = h; }
    if (lens.width < w || lens.height < h) { lens.width = Math.max(lens.width, w); lens.height = Math.max(lens.height, h); }
    // solo las filas visibles
    const top = Math.max(0, Math.floor(-box.top * k) - 2), bottom = Math.min(h, Math.ceil((vh - box.top) * k) + 2);
    gl.viewport(0, 0, w, h);
    gl.enable(gl.SCISSOR_TEST); gl.scissor(0, h - bottom, w, bottom - top);
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    const f = VIEW[v], page = document.documentElement.clientWidth;
    gl.uniform2f(u.R, w, h); gl.uniform1f(u.T, clock);
    gl.uniform1f(u.Y0, (box.top + scrollY) / page); gl.uniform1f(u.ASP, box.height / page);
    gl.uniform1f(u.STRIP, it.strip ? 1 : 0);
    if (!it.strip) {
      const goal = still.matches ? 1 : Math.min(1, Math.max(0, (vh * 0.92 - box.top) / (Math.min(vh, box.height) * 0.62)));
      it.light += (goal - it.light) * Math.min(1, gap / 420);
      gl.uniform1f(u.L, 0.10 + 0.90 * it.light * it.light * (3 - 2 * it.light));
      gl.uniform1f(u.IN, 0.5 + side(it.n, v) * f.x);
      gl.uniform1f(u.OUT, it.n === 5 ? -1 : 0.5 + side(it.n + 1, v) * f.x);
      gl.uniform1f(u.HW, f.half); gl.uniform1f(u.BACK, f.back); gl.uniform1f(u.LAND, f.land); gl.uniform1f(u.LIP, f.lip);
      gl.uniform1f(u.FAR, it.n === 5 ? f.horizon : f.far); gl.uniform1f(u.SEA, it.n === 5 ? 1 : 0); gl.uniform1f(u.HAS, t.p ? 1 : 0);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.c);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t.p || t.c);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    it.pen.clearRect(0, top, w, bottom - top);
    it.pen.drawImage(lens, 0, lens.height - h + top, w, bottom - top, 0, top, w, bottom - top);
    it.canvas.classList.add("is-ready");
    return true;
  }
  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (document.hidden) { last = now; return; }
    if (gap < 28) return;
    last = now;
    if (!still.matches) clock += Math.min(gap, 100) / 1000;
    const v = mode();
    let busy = false;
    for (const it of items) if (it.near) busy = paint(it, v, Math.min(gap, 200)) || busy;
    if (busy && gap < 400) {
      slow += gap;
      if (++count === 40) { if (slow / count > 45 && quality > 0.55) quality *= 0.85; slow = count = 0; }
    }
  }
  window.addEventListener("focus", () => { quality = 1; slow = count = 0; });
  requestAnimationFrame(frame);
})();
