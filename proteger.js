{
  const raiz = document.documentElement, estilo = document.createElement("style");
  estilo.textContent = `img,video{-webkit-touch-callout:none}img[data-n]{object-position:-99999px 0!important;background-repeat:no-repeat!important;background-position:center!important;background-size:100% 100%!important;-webkit-user-select:none;user-select:none}
.card img[data-n],.compare img[data-n]{background-size:cover!important}.card .plan img[data-n]{background-size:contain!important;background-position:left top!important}
img[data-n].sin,.con-marca img[data-n]{object-position:center!important;background-image:none!important}
@media print{img[data-n]{object-position:center!important;background-image:none!important}}`;
  document.head.append(estilo);
  // Archivo que corresponde según el tamaño en que se ve
  const cual = (n, im) => {
    const px = im.clientWidth * Math.min(devicePixelRatio || 1, 2), sin = n.replace(/^[cp]\//, "").replace(/\.\w+$/, "");
    if (n.startsWith("c/")) return `cover/${sin}-${px * 1.15 <= 800 ? 800 : Math.min(+im.getAttribute("width"), 1600)}.webp`;
    if (n.startsWith("p/")) return `cover/${sin}-plano.webp`;
    if (n === "portada-corte-2400.webp" && px <= 1000) return "portada-corte-1200.webp";
    if (n === "portada-render-1479.webp" && px <= 800) return "portada-render-900.webp";
    return n;
  };
  const version = document.currentScript.src.split("?")[1] || "";
  const listas = new Map();
  const trae = async (f) => {
    let a = 2166136261, b = 2538058380;
    for (const c of new TextEncoder().encode(f)) { a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b ^ c, 2654435761) >>> 0; }
    const r = await fetch(`nitidas/${[a, b].map((x) => x.toString(16).padStart(8, "0")).join("")}.bin?${version}`);
    if (!r.ok) throw new Error(r.status);
    const d = new Uint8Array(await r.arrayBuffer()), t = new Uint8Array(4096);
    for (let i = 0, x = (a ^ b) >>> 0 || 1; i < 4096; i++) { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; t[i] = x & 255; }
    for (let i = 0; i < d.length; i++) d[i] ^= t[i & 4095];
    return URL.createObjectURL(new Blob([d], { type: f.endsWith("webp") ? "image/webp" : "image/jpeg" }));
  };
  const limpia = (n, im) => {
    const f = cual(n, im);
    if (!listas.has(f)) { const p = trae(f); listas.set(f, p); p.catch(() => listas.delete(f)); }
    return listas.get(f);
  };
  const pone = async (im) => {
    try { const u = await limpia(im.dataset.n, im); if (!u) throw 0; im.style.backgroundImage = `url("${u}")`; } catch (_) { im.classList.add("sin"); }
  };
  const cerca = new IntersectionObserver((l) => l.forEach((x) => { if (x.isIntersecting) { cerca.unobserve(x.target); pone(x.target); } }), { rootMargin: "900px" });
  const busca = (n) => { if (n.matches?.("img[data-n]")) cerca.observe(n); n.querySelectorAll?.("img[data-n]").forEach((x) => cerca.observe(x)); };
  new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(busca))).observe(document.body, { childList: true, subtree: true });
  busca(document);
  // Atajos de captura en computador: Windows + Mayús + S, Cmd + Mayús + 3, 4 o 5, e Impr Pant
  let reloj; const marca = () => { raiz.classList.add("con-marca"); clearTimeout(reloj); reloj = setTimeout(() => raiz.classList.remove("con-marca"), 6000); };
  addEventListener("keydown", (e) => { if (e.key === "PrintScreen" || (e.metaKey && e.shiftKey)) marca(); }, true);
  addEventListener("keyup", (e) => { if (e.key === "PrintScreen") { marca(); navigator.clipboard?.writeText?.("LVCT Studio, lvctstudio.github.io").catch(() => {}); } }, true);
  // Sin menú de clic derecho ni arrastre sobre las imágenes
  document.addEventListener("contextmenu", (e) => { if (e.target.closest("img, video, .compare, .cmp, .g, .page")) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (e.target.closest?.("img, .compare, .cmp, .g") || e.target.querySelector?.("img")) e.preventDefault(); });
}
