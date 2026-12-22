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
    const alt = Math.round(Math.asin(sun(hour)[1]) * 180 / Math.PI);
    document.dispatchEvent(new CustomEvent("room:hour", { detail: { time, alt, hour } }));
  }

  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `
precision highp float;
uniform vec2 R, M; uniform vec4 V; uniform float T, A, H, O, F, G; uniform sampler2D I, K, N;
vec3 k(float r,float g,float b){return vec3(r,g,b)/255.;}
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
/* ruido leído de una textura: mucho más liviano que calcularlo */
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture2D(N,(i+f+.5)/256.).r;}
mat2 m2=mat2(.8,.6,-.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*noise(p);p=m2*p*2.03+3.7;a*=.5;}return s;}
/* zonas: a = agua, cielo, plantas; b = cascada, cortinas, niebla del lago */
vec3 za(vec2 u){return texture2D(K,vec2(clamp(u.x,.002,.998)*.5,u.y)).rgb;}
vec3 zb(vec2 u){return texture2D(K,vec2(.5+clamp(u.x,.002,.998)*.5,u.y)).rgb;}
vec2 wave(vec2 q){return vec2(noise(q*vec2(1.,2.2)+vec2(T*.35,-T*.9))+.5*noise(q*vec2(2.3,5.)+vec2(-T*.5,-T*1.4)),
                              noise(q*vec2(1.3,2.6)+vec2(-T*.3,-T*.8)+9.)+.5*noise(q*vec2(2.9,5.6)+vec2(T*.45,-T*1.3)+4.))-.75;}
void main(){
  vec2 px=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  /* A = altura del sol, H = hora. Fases: día, hora dorada y noche */
  float day=smoothstep(.10,.70,A), low=1.-day, night=smoothstep(-.015,-.10,A);
  float gold=exp(-pow((A-.05)/.15,2.)), eve=smoothstep(11.,13.,H);
  float dusk=exp(-pow((A+.06)/.09,2.));

  vec2 u=(px-V.xy)/V.zw, s=px/R.y;
  /* La escena se ve a través de un arco de borde nítido. O lo trae desde
     lejos; G = 1 es arco y G = 0 es la pantalla llena. */
  float op=min(V.w/R.y,1.);
  float lf=max(V.x,-.03*R.y), rt=min(V.x+V.z,R.x+.03*R.y);
  vec2 half_=vec2((rt-lf)*.5,V.w*.5), ce=vec2((rt+lf)*.5,V.y+V.w-half_.y);
  float rad=min(half_.x,half_.y)*G; vec2 pc=px-ce;
  float ra=pc.y<0.?rad:rad*.0;
  vec2 qd=abs(pc)-half_+ra;
  float sd_=(min(max(qd.x,qd.y),0.)+length(max(qd,0.))-ra)/R.y;
  float aa=1.2/R.y, born=smoothstep(0.,.05,O), al=O<=.001?0.:smoothstep(aa,-aa,sd_)*born;
  /* Cielo y nubes detrás del texto */
  float y=px.y/R.y;
  vec3 hi=mix(k(190.,180.,222.),k(171.,212.,222.),day), mi=mix(k(240.,214.,214.),k(225.,240.,243.),day), lo=mix(k(247.,224.,200.),k(254.,249.,245.),day);
  hi=mix(hi,mix(k(196.,172.,222.),k(172.,140.,200.),eve),gold*.8); mi=mix(mi,mix(k(247.,212.,208.),k(243.,186.,176.),eve),gold*.8); lo=mix(lo,k(249.,220.,186.),gold*.8);
  hi=mix(hi,k(38.,33.,78.),night); mi=mix(mi,k(70.,58.,116.),night); lo=mix(lo,k(100.,84.,142.),night);
  vec3 bg=mix(mix(hi,mi,smoothstep(0.,.42,y)),lo,smoothstep(.35,.9,y));
  if(al<1.||F>0.){ vec2 w=s*vec2(1.5,2.6)+vec2(T*.012,0.);
  float n=fbm(w+fbm(w*1.4+T*.01)*.9), l=fbm(w+vec2(.10,-.16)+fbm(w*1.4+T*.01)*.9);
  vec3 cloud=mix(k(214.,204.,232.),k(255.,251.,247.),smoothstep(-.10,.13,n-l+.03));
  cloud=mix(cloud,mix(k(58.,49.,100.),k(112.,98.,158.),smoothstep(-.10,.13,n-l+.03)),night);
  bg=mix(bg,cloud,smoothstep(.40,.72,n)*.75);}
  if(night>0.&&(al<1.||F>0.)){ vec2 g=s*30., id=floor(g); float h=hash(id); vec2 o=fract(g)-.5-.6*(vec2(hash(id+3.),hash(id+8.))-.5);
    bg+=night*step(.80,h)*smoothstep(.55,.05,y)*(.45+.55*sin(T*(.8+h)+h*50.))*smoothstep(.075,0.,length(o))*.8; }

  if(O>.001&&al<1.){
    float wall=smoothstep(aa,-aa,sd_-.016*op);
    vec3 plaster=mix(mix(k(255.,251.,246.),k(232.,222.,226.),smoothstep(-.5,.5,pc.x/half_.x)),k(150.,136.,186.),night);
    bg=mix(bg*(1.-.18*exp(-max(sd_-.016*op,0.)*26./op)*born*(1.-night*.5)),plaster,wall*born);
  }
  vec3 col=bg;
  if(al>0.){
  /* Imagen con un poco de profundidad al mover el cursor */
  float near=clamp(length((u-vec2(.62,.50))*vec2(1.,.9))*1.5,0.,1.);
  u-=M*(near-.35)*.011;
  vec3 a=za(u), b=zb(u);
  float br=.5+.5*sin(T*.5);

  vec2 d=vec2(0.);
  /* agua: ondas en perspectiva, más grandes cerca */
  float z=max(u.y-.492,.004), persp=min(z*2.1,1.);
  vec2 q=vec2((u.x-.6)/(z+.05)*2.6,1.15/(z+.055)), wv=vec2(0.);
  bool wet=a.r>.01; if(wet) wv=wave(q);
  vec2 dw=wv*vec2(.0135,.0085)*(.12+persp);
  if(wet) d+=dw*a.r*smoothstep(.15,.9,za(u+dw).r);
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

  vec2 uu=clamp(u+d,.001,.999); col=texture2D(I,uu).rgb;
  /* un poco más de nitidez en muros, plantas y telas */
  vec2 tx=vec2(1.2/1728.,1.2/2304.);
  col=clamp(col+(col-.25*(texture2D(I,uu+vec2(tx.x,0.)).rgb+texture2D(I,uu-vec2(tx.x,0.)).rgb+texture2D(I,uu+vec2(0.,tx.y)).rgb+texture2D(I,uu-vec2(0.,tx.y)).rgb))*.55*(1.-a.r*.6),0.,1.);
  float lum=dot(col,vec3(.3,.59,.11));
  col+=(smoothstep(.50,.95,fl)*.30+(f2-.5)*.13)*b.r*vec3(.95,.98,1.);

  /* destellos en el agua y luz de fondo que ondula */
  if(wet){
  float gl=smoothstep(.10,.45,wv.x*.6+wv.y*.9)*smoothstep(.62,.86,noise(q*vec2(3.2,13.)+vec2(T*.5,-T*1.6))*.65+noise(q*vec2(7.,27.)+vec2(-T*.7,-T*2.))*.45);
  col+=gl*a.r*(.04+.17*smoothstep(.35,.75,lum)*smoothstep(.0,.16,z)+.05*smoothstep(.35,.75,lum))*mix(k(255.,214.,170.),vec3(1.),day);
  float ca=1.-abs(2.*fbm(q*vec2(.9,1.)+T*.16)-1.); col+=pow(ca,9.)*.13*a.r*smoothstep(.70,.95,u.y)*k(190.,235.,235.);
  }

  /* nubes del cielo y niebla */
  if(a.g>.01){ float nc=fbm(vec2(u.x*4.2-T*.022,u.y*11.+T*.004));
  col=mix(col,mix(k(250.,214.,204.),vec3(1.,.99,.98),day),smoothstep(.46,.76,nc)*.34*a.g); }
  if(b.b>.01){ float mi2=fbm(vec2(u.x*6.-T*.045,u.y*17.));
  col=mix(col,k(245.,240.,246.),smoothstep(.36,.72,mi2)*.58*b.b); }
  float sp=exp(-dot((u-vec2(.452,.588))*vec2(8.,15.),(u-vec2(.452,.588))*vec2(8.,15.)));
  if(sp>.01) col=mix(col,vec3(1.),sp*.62*smoothstep(.25,.75,fbm(u*vec2(15.,20.)+vec2(0.,T*.55))));

  /* hora del día */
  vec3 dayc=pow(col,vec3(.90))*vec3(1.01,1.015,1.02);
  vec3 lowc=col*vec3(.96,.89,.94)+vec3(.022,.010,.022);
  vec3 raw=col; col=mix(lowc,dayc,day);
  col=mix(col,mix(raw*vec3(1.03,.93,.95)+vec3(.03,.012,.022),raw*vec3(1.12,.88,.78)+vec3(.035,.010,.012),eve),gold*.7);
  col=mix(col,raw*vec3(.62,.58,.82)+vec3(.02,.01,.04),dusk*.65*(1.-night));

  /* el sol cruza la ventana y se refleja en el lago */
  vec2 so=vec2(mix(.50,.76,smoothstep(5.5,18.5,H)),.435-A*.62), sd=(u-so)*vec2(.75,1.);
  vec3 sc=mix(k(255.,206.,176.),k(255.,164.,104.),eve);
  float up=smoothstep(-.09,.03,A)*smoothstep(.62,.20,A);
  vec3 sl=(sc*exp(-dot(sd,sd)*30.)*.60+k(255.,238.,214.)*exp(-dot(sd,sd)*420.)*.85)*up; col=1.-(1.-col)*(1.-min(sl*(a.g*.95+.16),1.));
  col+=sc*up*gold*a.r*exp(-pow((u.x-so.x)*13.,2.))*smoothstep(.62,.50,u.y)*(.22+.55*smoothstep(.50,.85,noise(vec2(u.x*120.+T*.4,u.y*560.-T*1.2))*.6+noise(vec2(u.x*260.,u.y*900.-T*2.))*.45));

  /* noche */
  if(night>0.){
    float gm=dot(raw,vec3(.3,.59,.11));
    vec3 nx=mix(vec3(gm),raw,.62)*vec3(.20,.21,.40)*(.55+.75*gm)+vec3(.010,.008,.030);
    float yy=clamp((u.y-.28)/.16,0.,1.);
    vec3 ns=mix(k(24.,24.,66.),mix(k(92.,74.,140.),k(170.,112.,150.),dusk),yy*yy);
    ns=mix(ns,ns*1.5+.03,smoothstep(.46,.76,fbm(vec2(u.x*4.2-T*.022,u.y*11.)))*.6);
    vec2 g=u*vec2(75.,100.), id=floor(g); float h=hash(id); vec2 o=fract(g)-.5-.6*(vec2(hash(id+3.),hash(id+8.))-.5);
    ns+=step(.72,h)*(.5+.5*sin(T*(1.+h*2.)+h*60.))*smoothstep(.16,0.,length(o))*(1.-yy*.8);
    /* óculo pequeño: su borde claro también se apaga */
    float oc=smoothstep(1.,.8,length((u-vec2(.417,.196))/vec2(.060,.020)))+smoothstep(1.,.9,length((u-vec2(.325,.0))/vec2(.176,.104)))+smoothstep(1.,.92,length((u-vec2(.640,.188))/vec2(.146,.052)));
    nx*=1.-.45*clamp(oc,0.,1.)*smoothstep(.45,.8,gm);
    nx=mix(nx,ns,a.g);
    /* lámparas: la luna del techo, el escritorio y el aplique */
    vec2 ml=(u-vec2(.6567,.2556))*vec2(.75,1.), dl=(u-vec2(.056,.540))*vec2(.75,1.), al2=(u-vec2(.047,.486))*vec2(.75,1.);
    float room=1.-a.g*.9;
    nx+=raw*k(255.,190.,116.)*(.98*exp(-length(ml)*5.8)+1.5*exp(-length(dl)*13.)+.9*exp(-length(al2)*17.))*room*(.92+.08*br);
    float disc=smoothstep(.0525,.049,length(ml)); nx=mix(nx,raw*vec3(1.0,.93,.86),disc);
    nx+=k(255.,186.,110.)*(.55*exp(-dot(dl,dl)*2600.)+.5*exp(-dot(al2,al2)*5200.));
    /* piscina iluminada desde abajo */
    float deep=smoothstep(.57,.72,u.y)*a.r;
    nx+=deep*k(70.,190.,200.)*(.13+.42*pow(1.-abs(2.*fbm(q*vec2(.9,1.)+T*.16)-1.),5.))*(.5+gm);
    nx+=k(255.,190.,120.)*a.r*exp(-pow((u.x-.665+wv.x*.02)*9.,2.))*smoothstep(.55,.95,u.y)*(.16+.9*max(wv.y,0.));
    col=mix(col,nx,night);
  }
  /* luna encendida, con su reflejo */
  vec2 mo=(u-vec2(.6567,.2556))*vec2(.75,1.); float md=length(mo);
  float lamp=(.35+.85*low)*(.88+.12*br)*(1.-night*.72);
  vec3 li=k(255.,205.,140.)*lamp*(.10*exp(-md*md*150.)+.26*exp(-md*7.)); col=1.-(1.-col)*(1.-li*smoothstep(1.05,.55,lum)-li*.25);
  col+=k(255.,190.,120.)*lamp*.20*a.r*exp(-pow((u.x-.67)*6.5,2.))*smoothstep(.62,.95,u.y)*(.55+1.2*max(wv.y,0.));
  /* rayos desde los óculos */
  float ang=(u.x-.33)-u.y*(.30-(H-12.)*.055); float ray=smoothstep(.17,0.,abs(ang))*smoothstep(.72,.05,u.y)*(.45+.75*fbm(vec2(ang*16.,T*.08)));
  col+=mix(k(255.,190.,150.),k(255.,248.,235.),day)*ray*.13*(1.-col)*(1.-night)+k(150.,160.,230.)*ray*.07*night;
  /* vitrales */
  float vi=smoothstep(.20,.17,length((u-vec2(.10,.225))*vec2(1.,.95)))*smoothstep(.10,.32,max(col.r,col.b)-col.g);
  col+=col*vi*(.25+.22*br+night*1.5);
  /* polen */
  for(int i=0;i<12;i++){float fi=float(i),h=hash(vec2(fi,7.)),g=hash(vec2(fi,3.));
    vec2 p=vec2(fract(h+T*.006*(g-.4)+.02*sin(T*.3+fi)),.95-fract(g+T*.011*(.5+h))*.75);
    float r=length((u-p)*vec2(.75,1.)), tw=max(.4+.6*sin(T*1.4+fi*2.),0.);
    col+=mix(k(255.,236.,200.)*.55*smoothstep(.0032,0.,r),k(255.,226.,130.)*(smoothstep(.0028,0.,r)+.35*exp(-r*r*9000.)),night)*tw;}

  /* espesor del muro: sombra suave junto al borde */
  col*=1.-.42*exp(sd_*42./op)*smoothstep(0.,.25,G);
  col=mix(bg,col,al);
  }
  /* bruma detrás de los textos de cada sección */
  if(F>0.) col=mix(col,mix(bg,k(254.,249.,245.),.42*(1.-night)),F);
  col+=(hash(gl_FragCoord.xy+fract(T))-.5)*.014;
  gl_FragColor=vec4(col,1.);
}`;

  const gl = canvas.getContext("webgl", { antialias: false, alpha: true, preserveDrawingBuffer: true });
  let draw = () => {}, quality = 1, ready = false;
  let shown = +slider.value;   // hora dibujada: sigue al control poco a poco
  const view = { size: 1, x: 0.5, y: 0.5, open: 0, fog: 0, arch: 1, hour: null };

  /* Recorrido de cámara según el scroll. Cada parada dice dónde ocurre (en px de
     scroll), qué se ve de la imagen (x, y, tamaño), cuánto se abre el arco,
     cuánta bruma hay detrás del texto y qué hora es (null = la del control). */
  let stops = [];
  function route() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    const top = (id) => document.getElementById(id).getBoundingClientRect().top + scrollY;
    const end = (id) => top(id) + document.getElementById(id).offsetHeight;
    const whole = Math.min(w * 0.88, (h - 130) * 0.75);        // imagen completa, sobre el control
    const full = Math.max(w * 1.03, h * 0.75 * 1.04);           // llena la pantalla
    const lake = still.matches ? whole : full * 1.12;
    const near = still.matches ? whole : full;
    // No deja ver los bordes cuando la imagen llena la pantalla
    const hold = (v, half) => half > 0.5 ? 0.5 : Math.min(1 - half, Math.max(half, v));
    const stop = (y, size, x, v, open, fog, hour = null) => size <= whole
      ? { y, size, x: 0.5, v: 0.5 + 48 / (size * 4 / 3), open, fog, arch: 1, hour }
      : { y, size, x: hold(x, (w / 2 + h * 0.012) / size), v: hold(v, (h / 2 + h * 0.012) / (size * 4 / 3)), open, fog, arch: 0, hour };
    const p = top("proyectos"), pe = end("proyectos"), e = top("estudio"), ee = end("estudio"), c = top("contacto");
    stops = [
      stop(0, whole, 0.5, 0.5, 0, 0),
      stop(h * 0.55, whole, 0.5, 0.5, 0, 0),
      stop(h * 1.3, whole, 0.5, 0.5, 1, 0),
      stop(h * 1.85, whole, 0.5, 0.5, 1, 0),
      stop(h * 2.65, near, 0.32, 0.22, 1, 0),
      stop(h * 3.55, near, 0.68, 0.84, 1, 0),
      stop(p - h * 0.55, near, 0.68, 0.84, 1, 0.88),
      stop(pe - h * 0.12, near, 0.5, 0.40, 1, 0.88, 15.5),
      stop(pe + h * 0.14, lake, 0.60, 0.44, 1, 0, 17.2),
      stop(pe + h * 0.45, lake, 0.60, 0.46, 1, 0, 17.5),
      stop(e - h * 0.55, lake, 0.60, 0.46, 1, 0.86, 17.5),
      stop(ee - h * 0.12, lake, 0.55, 0.50, 1, 0.86, 17.6),
      stop(ee + h * 0.14, near, 0.55, 0.45, 1, 0, 17.8),
      stop(ee + h * 0.72, near, 0.55, 0.50, 1, 0, 20.3),
      stop(c - h * 0.5, near, 0.45, 0.72, 1, 0.55, 20.5),
      stop(1e7, near, 0.45, 0.72, 1, 0.55, 20.5)
    ];
  }
  function follow() {
    let i = 1;
    while (i < stops.length - 1 && scrollY > stops[i].y) i++;
    const a = stops[i - 1], b = stops[i];
    let t = Math.min(1, Math.max(0, (scrollY - a.y) / Math.max(1, b.y - a.y)));
    t = t * t * (3 - 2 * t);
    const mix = (m, n) => m + (n - m) * t;
    const base = +slider.value;
    return { size: a.size * Math.pow(b.size / a.size, t), x: mix(a.x, b.x), y: mix(a.v, b.v), open: mix(a.open, b.open), fog: mix(a.fog, b.fog), arch: mix(a.arch, b.arch), hour: mix(a.hour ?? base, b.hour ?? base) };
  }
  const still = matchMedia("(prefers-reduced-motion: reduce)");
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
    const U = Object.fromEntries(["R", "M", "V", "T", "A", "H", "O", "F", "G", "I", "K", "N"].map((n) => [n, gl.getUniformLocation(program, n)]));
    images.forEach((image, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    });
    const grain = new Uint8Array(256 * 256).map(() => Math.random() * 256);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 256, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, grain);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(U.N, 2);
    gl.uniform1i(U.I, 0);
    gl.uniform1i(U.K, 1);

    draw = (time) => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      const k = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(1.8e6 / (w * h))) * quality * (view.fog > 0.7 ? 0.7 : 1);
      const cw = Math.round(w * k), ch = Math.round(h * k);
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
      const far = 0.05 + 0.95 * view.open;                    // el arco llega desde lejos, apoyado en su base
      const iw = view.size * far, ih = iw * 4 / 3;
      const x = w / 2 - view.x * iw, y = h / 2 + (1 - view.y) * view.size * 4 / 3 - ih;
      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(U.R, cw, ch);
      gl.uniform2f(U.M, pointer.x, pointer.y);
      gl.uniform4f(U.V, x * k, y * k, iw * k, ih * k);
      gl.uniform1f(U.T, time);
      gl.uniform1f(U.A, sun(shown)[1]);
      gl.uniform1f(U.H, shown);
      gl.uniform1f(U.O, view.open);
      gl.uniform1f(U.F, view.fog);
      gl.uniform1f(U.G, view.arch);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      document.documentElement.classList.add("live");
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
  if (gl) Promise.all([load("assets/portada.webp?v=2"), load("assets/portada-zonas.png?v=2")]).then(start)
    .catch(() => console.info("Fondo fijo: la animación necesita abrir el sitio desde internet."));

  /* El movimiento se detiene si la persona prefiere menos movimiento o si el equipo no alcanza a dibujarlas bien. */
  const pill = document.getElementById("pill");
  let frozen = false, clock = 40, last = 0, slow = 0, count = 0, stalls = 0, dirty = true;

  // Pausa que se retoma sola; si vuelve a trabarse, descansa el doble
  let pause = 1500, wake = 0;
  function rest(now) { frozen = true; quality = 1; wake = now + pause; pause = Math.min(pause * 2, 12000); }
  const resume = () => { pause = 1500; wake = 0; quality = 1; stalls = slow = count = 0; };
  window.addEventListener("focus", resume);
  document.addEventListener("visibilitychange", resume);

  function frame(now) {
    requestAnimationFrame(frame);
    const gap = now - last;
    if (!ready || document.hidden) { last = now; return; }
    const calm = still.matches;
    if (frozen && now > wake) { frozen = false; stalls = slow = count = 0; last = now; }
    if (playing) {
      slider.value = Math.min(+slider.max, playing.from + (now - playing.start) / 1000 * 0.95);
      if (+slider.value >= +slider.max) stop();
      report(+slider.value);
    }
    const goal = follow(), ease = Math.min(1, gap / 140);
    for (const key of ["size", "x", "y", "open", "fog", "arch"]) {
      const step = goal[key] - view[key];
      if (Math.abs(step) > (key === "size" ? 0.3 : 0.0004)) { view[key] += step * ease; dirty = true; }
      else view[key] = goal[key];
    }
    const diff = goal.hour - shown;
    if (Math.abs(diff) > 0.004) { shown = calm ? goal.hour : shown + diff * Math.min(1, gap / 260); dirty = true; }
    else shown = goal.hour;
    pill.classList.toggle("away", scrollY > stops[6].y);
    document.body.classList.toggle("night", sun(shown)[1] < -0.05);
    const moving = !calm && !frozen;
    if (gap < (view.fog > 0.7 ? 45 : 28) || (!dirty && !moving)) return;
    if (moving && gap < 400) {
      clock += gap / 1000;
      slow += gap; count++;
      if (count === 40) {
        // Menos resolución si va lento; si aun así no alcanza, queda quieta
        if (slow / count > (view.fog > 0.7 ? 66 : 46)) { if (quality > 0.7) quality *= 0.85; else rest(now); }
        slow = count = 0;
      }
    } else if (moving && last) {
      quality = Math.max(0.6, quality * 0.8);
      if (++stalls > 4) rest(now);
    }
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    last = now; dirty = false;
    draw(clock);
  }
  /* Botón que recorre el día completo */
  const play = document.getElementById("play");
  let playing = null;
  const stop = () => { playing = null; play.setAttribute("aria-pressed", "false"); };
  play.addEventListener("click", () => {
    if (playing) return stop();
    slider.step = "0.01";
    playing = { from: +slider.min, start: performance.now() };
    play.setAttribute("aria-pressed", "true");
  });
  slider.addEventListener("pointerdown", () => { stop(); slider.step = "0.25"; });
  slider.addEventListener("keydown", () => { stop(); slider.step = "0.25"; });
  const update = () => { dirty = true; report(+slider.value); };
  slider.addEventListener("input", update);
  const measure = new ResizeObserver(() => { route(); update(); });
  measure.observe(canvas);
  measure.observe(document.body);
  route();
  Object.assign(view, follow());
  if (matchMedia("(hover: hover)").matches) window.addEventListener("pointermove", (e) => {
    pointer.tx = e.clientX / innerWidth * 2 - 1;
    pointer.ty = e.clientY / innerHeight * 2 - 1;
  }, { passive: true });
  report(+slider.value);
  requestAnimationFrame(frame);
})();
