/* Pregunta para visitantes, me gusta y conteo de visitas con GoatCounter (sin cookies).
   El código de la cuenta va en content.js, en STUDIO.goatcounter. Si está vacío,
   no se cuenta nada y la pregunta no aparece. Para verla sin contar: ?encuesta */
{
  const preview = new URLSearchParams(location.search).has("encuesta");
  const queue = [];
  const send = (x) => window.goatcounter?.count ? window.goatcounter.count(x) : queue.push(x);

  // Lo que se cuenta: visitas, proyectos abiertos y respuestas
  window.countProject = (id) => { if (STUDIO.goatcounter) send({ path: `proyecto-${id}`, title: `Proyecto: ${PROJECTS.find((p) => p.id === id).title.es}`, event: true }); };
  const countAnswer = (key) => { if (STUDIO.goatcounter && !preview) send({ path: `visitante-${key}`, title: `Visitante: ${WELCOME.names[key]}`, event: true }); };

  if (STUDIO.goatcounter) {
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.dataset.goatcounter = `https://${STUDIO.goatcounter}.goatcounter.com/count`;
    s.onload = () => queue.splice(0).forEach(send);
    document.head.append(s);
  }

  // Quien llega con el enlace directo de un proyecto ya lo tiene abierto
  const first = PROJECTS.find((p) => `#${p.id}` === location.hash);

  // Botón "Me gusta" de cada proyecto. Queda guardado en el navegador de quien lo marca
  let liked = [];
  try { liked = JSON.parse(localStorage.getItem("portfolio_likes")) || []; } catch (_) {}
  const likeText = (on, s) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 20.4C5.6 15.8 3 12.5 3 8.9A4.7 4.7 0 0 1 7.7 4c1.8 0 3.4 1 4.3 2.6C12.9 5 14.5 4 16.3 4A4.7 4.7 0 0 1 21 8.9c0 3.6-2.6 6.9-9 11.5Z"/></svg>${on ? s.liked : s.like}`;
  window.likeButton = (id, s) => !(STUDIO.goatcounter || preview) ? "" :
    `<button class="like" type="button" data-like="${id}" aria-pressed="${liked.includes(id)}">${likeText(liked.includes(id), s)}</button>`;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-like]");
    if (!b) return;
    const id = b.dataset.like, on = !liked.includes(id);
    liked = on ? [...liked, id] : liked.filter((x) => x !== id);
    if (!preview) try { localStorage.setItem("portfolio_likes", JSON.stringify(liked)); } catch (_) {}
    b.setAttribute("aria-pressed", on);
    b.innerHTML = likeText(on, TEXT[document.documentElement.lang === "en" ? "en" : "es"].sheet);
    // Quitarlo y volverlo a poner no cuenta dos veces
    if (on && !preview && !counted.has(id)) { counted.add(id); send({ path: `megusta-${id}`, title: `Me gusta: ${PROJECTS.find((p) => p.id === id).title.es}`, event: true }); }
  });
  const counted = new Set(liked);
  if (first && document.getElementById("sheet").open) {
    window.countProject(first.id);
    const lang = document.documentElement.lang === "en" ? "en" : "es";
    document.querySelector("#sheet .sum")?.insertAdjacentHTML("afterend", window.likeButton(first.id, TEXT[lang].sheet));
  }

  let answered = false;
  try { const who = localStorage.getItem("portfolio_visitor"); answered = !!(who && who !== "omitida") || !!sessionStorage.getItem("portfolio_skip"); } catch (_) {}

  // Sale en la esquina cuando la persona ya vio algo: al cerrar el primer proyecto o al llegar a Estudio
  if (preview || (STUDIO.goatcounter && !answered)) {
    const box = document.getElementById("welcome"), sheet = document.getElementById("sheet");
    let shown = false;
    const draw = () => {
      const w = WELCOME[document.documentElement.lang === "en" ? "en" : "es"];
      box.innerHTML = `<h2 id="welcome-title">${w.title}</h2>
        <button type="button" class="x" data-who="omitida">${w.close}</button>
        <p>${w.lead}</p>
        <div class="who">${w.options.map(([key, name]) => `<button type="button" data-who="${key}">${name}</button>`).join("")}</div>`;
    };
    const show = () => {
      if (shown || sheet.open) return;
      shown = true;
      seen.disconnect();
      draw();
      const at = document.activeElement;
      box.show();
      at?.focus?.({ preventScroll: true });   // no le quita el foco a quien está leyendo
    };
    const finish = (key) => {
      countAnswer(key);
      // Si la omite, vuelve a salir la próxima vez que abra la página; si responde, no
      if (!preview) try { key === "omitida" ? sessionStorage.setItem("portfolio_skip", "1") : localStorage.setItem("portfolio_visitor", key); } catch (_) {}
      box.close();
    };
    const seen = new IntersectionObserver((x) => x.some((y) => y.isIntersecting) && show(), { threshold: 0.15 });
    seen.observe(document.getElementById("estudio"));
    sheet.addEventListener("close", () => setTimeout(show, 900));
    box.addEventListener("click", (e) => { const who = e.target.closest("[data-who]"); if (who) finish(who.dataset.who); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && box.open && !document.querySelector("dialog:modal")) finish("omitida"); });
    document.getElementById("lang").addEventListener("click", () => box.open && draw());
  }
}
