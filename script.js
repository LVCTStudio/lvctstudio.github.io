/* Comportamiento del sitio. Los textos y proyectos están en content.js. */
{
  const $ = (id) => document.getElementById(id);
  const sheet = $("sheet"), policy = $("policy"), form = $("form");
  let lang = startLanguage();
  let current = null;      // proyecto abierto
  let leaving = false;     // la ficha se cierra para ir al formulario
  let opener = null;       // botón que abrió la ficha
  let room = null;         // último dato de la sala de luz
  let lastStatus = null;   // último aviso del formulario

  function startLanguage() {
    try {
      const saved = localStorage.getItem("portfolio_lang");
      if (saved === "es" || saved === "en") return saved;
    } catch (_) {}
    return (navigator.language || "es").toLowerCase().startsWith("es") ? "es" : "en";
  }
  const t = () => TEXT[lang];

  // Proyectos que se muestran. Con showPending en false, los que están en
  // desarrollo entran solo cuando su portada ya existe en assets/.
  const ready = new Set();
  const listed = () => PROJECTS.filter((p) => !p.progress || STUDIO.showPending || ready.has(p.id));
  const pick = (path) => path.split(".").reduce((o, k) => o?.[k], t());
  const img = ([file, w, h, es, en], lazy = true) =>
    `<img src="assets/${file}" width="${w}" height="${h}" alt="${lang === "es" ? es : en}"${lazy ? ' loading="lazy"' : ""}>`;

  // Espacios reservados: si el render aún no existe en assets/, la tarjeta
  // muestra el marco vacío y la ficha omite la imagen.
  document.addEventListener("error", (e) => {
    const figure = e.target.closest?.("figure");
    if (!figure) return;
    if (sheet.contains(figure) || figure.matches(".draw")) return figure.remove();
    figure.classList.add("pending");
    figure.innerHTML = `<span>${t().pending}</span>`;
  }, true);
  document.addEventListener("load", (e) => {
    const figure = e.target.closest?.(".gallery figure");
    if (figure) figure.style.setProperty("--r", (e.target.naturalWidth / e.target.naturalHeight).toFixed(3));
  }, true);

  // ¿Está abierto en este momento? Bogotá usa UTC−5 todo el año.
  function isOpen(now = Date.now()) {
    const d = new Date(now - 5 * 36e5), h = d.getUTCHours() + d.getUTCMinutes() / 60;
    return STUDIO.hours.some((x) => x.days.includes(d.getUTCDay()) && x.open.some(([a, b]) => h >= a && h < b));
  }

  /* ---------- Página ---------- */
  const DRAWING = /planta|seccion|axonometria|detalle/;
  const status = (p) => p.context[lang].split(",")[0];
  const where = (p) => [p.place[lang], p.year].filter(Boolean).join(", ");

  // Índice: lectura rápida, con filtros
  let filter = "todos";
  function renderIndex() {
    const list = listed(), s = t().sheet;
    const cats = Object.keys(t().filters).filter((c) => c === "todos" || list.some((p) => p.cat.includes(c)));
    if (!cats.includes(filter)) filter = "todos";
    $("filters").setAttribute("aria-label", t().filterLabel);
    $("filters").innerHTML = cats.map((c) => `<button type="button" data-filter="${c}" aria-pressed="${c === filter}">${t().filters[c]}</button>`).join("");
    $("rows").innerHTML = list.filter((p) => filter === "todos" || p.cat.includes(filter)).map((p) => `<li>
      <figure>${img(p.images[0], false)}</figure>
      <div><button type="button" data-open="${p.id}">${p.title[lang]}</button><p>${p.type[lang]}. ${where(p)}</p></div>
      <dl><div><dt>${s.role}</dt><dd>${p.role[lang]}</dd></div>${p.tools.length ? `<div><dt>${s.tools}</dt><dd>${p.tools.join(", ")}</dd></div>` : ""}<div><dt>${s.state}</dt><dd>${status(p)}</dd></div></dl></li>`).join("");
  }
  // Una sala por proyecto: el render es la pantalla y el dibujo, luz sobre el concreto
  function renderLevels(shown) {
    document.querySelectorAll(".level[data-level]").forEach((el) => {
      const n = +el.dataset.level, p = shown[n];
      if (n > 3 || !p) return;
      el.querySelectorAll(".shot,.say").forEach((x) => x.remove());
      const d = p.images[p.drawing];
      el.insertAdjacentHTML("beforeend", `<figure class="shot">${img(p.images[0])}<button type="button" data-open="${p.id}" tabindex="-1" aria-hidden="true"></button></figure>
      <div class="say"><h3><button type="button" data-open="${p.id}">${p.title[lang]}</button></h3>
        <p class="meta">${p.type[lang]}. ${where(p)}<br>${status(p)}</p>
        <p>${p.summary[lang]}</p>
        <p class="acts"><button type="button" data-open="${p.id}">${t().open}</button> <button type="button" data-like="${p.id}">${t().askLike}</button></p>
        ${d ? `<figure class="draw">${img(d)}</figure>` : ""}</div>`);
    });
  }
  // Fauna colombiana: colibrí, mariposa morpho y cóndor de los Andes
  const FAUNA = {
    0: `<svg class="fauna colibri" viewBox="0 0 120 84" aria-hidden="true"><defs><linearGradient id="co" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#9fd8b4"/><stop offset=".5" stop-color="#2f8d74"/><stop offset="1" stop-color="#1c4c5e"/></linearGradient></defs><path d="M2 30 L31 33 Q34 24 43 25 Q52 27 55 36 Q66 44 76 56 L104 80 L88 74 L92 83 L70 66 Q50 62 42 48 Q36 41 31 36Z" fill="url(#co)"/><path d="M36 36 Q44 42 45 50 Q38 46 35 38Z" fill="#c8375a"/><circle cx="40" cy="31" r="1.7" fill="#0c1116"/><path class="w" d="M54 40 Q62 12 92 2 Q88 28 66 48Z" fill="#cfe6e2" fill-opacity=".62"/></svg>`,
    4: `<svg class="fauna morpho" viewBox="0 0 100 80" aria-hidden="true"><defs><linearGradient id="mo" x1="0" x2="1"><stop stop-color="#2c63c8"/><stop offset="1" stop-color="#8fd0f5"/></linearGradient></defs><g class="l"><path d="M49 38 Q34 6 8 5 Q-2 18 14 36 Q22 42 48 42Z M48 43 Q22 42 18 58 Q22 76 34 74 Q44 66 49 46Z" fill="url(#mo)" stroke="#141a2c" stroke-width="3.5"/></g><g class="r"><path d="M51 38 Q66 6 92 5 Q102 18 86 36 Q78 42 52 42Z M52 43 Q78 42 82 58 Q78 76 66 74 Q56 66 51 46Z" fill="url(#mo)" stroke="#141a2c" stroke-width="3.5"/></g><path d="M50 28 V60" stroke="#141a2c" stroke-width="4" stroke-linecap="round"/></svg>`,
    5: `<svg class="fauna condor" viewBox="0 0 220 62" aria-hidden="true"><path d="M110 26 Q92 15 64 18 Q36 20 20 12 L2 6 L16 15 L0 14 L15 21 L1 23 L18 27 L6 32 L24 33 L16 39 L34 37 Q62 40 92 37 L98 40 L94 55 L110 50 L126 55 L122 40 L128 37 Q158 40 186 37 L204 39 L196 33 L214 32 L202 27 L219 23 L205 21 L220 14 L204 15 L218 6 L200 12 Q184 20 156 18 Q128 15 110 26Z" fill="#231f33"/><path d="M103 23 Q110 17 117 23 L115 28 L105 28Z" fill="#efe6e4"/><circle cx="110" cy="19" r="4.2" fill="#4a2f3c"/><path d="M58 24 Q74 22 94 29 L92 32 Q74 28 58 29Z M162 24 Q146 22 126 29 L128 32 Q146 28 162 29Z" fill="#d9d2d8" fill-opacity=".85"/></svg>`
  };
  document.querySelectorAll(".level").forEach((el) => el.insertAdjacentHTML("beforeend", FAUNA[el.dataset.level] || ""));
  const small = (p) => `<li class="card"><figure>${img(p.images[0])}</figure><h3><button type="button" data-open="${p.id}">${p.title[lang]}</button></h3>
      <p class="meta">${p.type[lang]}. ${where(p)}<br>${status(p)}</p><p>${p.summary[lang]}</p></li>`;

  function render() {
    document.documentElement.lang = lang;
    document.title = t().title;
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = pick(el.dataset.t); });
    $("title").innerHTML = t().heroTitle;
    $("lang").textContent = t().langButton;
    $("lang").lang = lang === "es" ? "en" : "es";
    $("lang").setAttribute("aria-label", t().langLabel);
    $("room").setAttribute("aria-label", t().roomAlt);

    const shown = listed().filter((p) => !p.progress);
    renderIndex();
    renderLevels(shown);
    $("treads").innerHTML = shown.slice(0, 4).map((p, i) => `<li><a href="#nivel-${i + 1}"><b>${(p.short || p.title)[lang]}</b><small>${p.type[lang]}</small></a></li>`).join("");
    document.dispatchEvent(new Event("projects:shown"));
    const ongoing = listed().filter((p) => p.progress);
    $("more").hidden = !ongoing.length;
    $("ongoing").innerHTML = ongoing.map(small).join("");
    $("cv").href = `assets/Laura-Camargo-CV-${lang}.pdf`;

    $("bio").innerHTML = t().bio.map((x) => `<p>${x}</p>`).join("");
    $("services").innerHTML = SERVICES.map((s) => `<div><dt>${s[lang][0]}</dt><dd>${s[lang][1]}</dd><dd class="get">${s[lang][2]}</dd></div>`).join("");
    const rows = (list) => list.map((r) => `<li><span>${r[lang][0]}</span><div><strong>${r[lang][1]}</strong><span>${r[lang][2]}</span></div></li>`).join("");
    $("experience").innerHTML = rows(EXPERIENCE);
    $("education").innerHTML = rows(EDUCATION);
    $("tools").innerHTML = TOOLS.map((g) => `<div><dt>${g[lang]}</dt><dd>${g.list}</dd></div>`).join("");

    const chosen = Math.max(0, $("f-type").selectedIndex);
    $("f-type").innerHTML = t().form.types.map((x) => `<option>${x}</option>`).join("");
    $("f-type").selectedIndex = chosen;

    const links = Object.entries(STUDIO.links).filter(([, url]) => url);
    $("wa").hidden = !STUDIO.whatsapp;
    $("wa").href = `https://wa.me/${STUDIO.whatsapp}`;
    $("hours").innerHTML = STUDIO.hours.map((h) => `<div><dt>${h[lang][0]}</dt><dd>${h[lang][1]}</dd></div>`).join("");
    $("open").textContent = `${isOpen() ? t().openNow : t().closedNow} ${t().hoursNote}`;
    $("links").innerHTML = links.map(([name, url]) => `<a href="${url}" rel="noopener">${name}</a>`).join("");
    showRoom();
    if (form.dataset.checked) validate();
    if (lastStatus) showStatus(lastStatus);
  }

  function showRoom() {
    if (!room) return;
    const text = t().roomState(room.time, room.alt, room.hour);
    $("hourState").textContent = text;
    $("hour").setAttribute("aria-valuetext", text);
  }
  document.addEventListener("room:hour", (e) => { room = e.detail; showRoom(); });

  /* ---------- Ficha de proyecto ---------- */
  function fillSheet(id) {
    const list = listed(), i = list.findIndex((p) => p.id === id);
    const p = list[i], s = t().sheet;
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    const facts = [[s.type, p.type[lang]], [s.state, p.context[lang]], [s.place, p.place[lang]], [s.year, p.year], [s.role, p.role[lang]], [s.tools, p.tools.join(", ")]].filter(([, v]) => v);
    const cap = (x) => (lang === "es" ? x[3] : x[4]);
    const fig = (x, lazy = true) => `<figure style="--r:${(x[1] / x[2]).toFixed(3)}">${img(x, lazy)}<figcaption>${cap(x)}</figcaption></figure>`;
    const pairs = (p.compare || []).map(([a, b]) => [p.images[a], p.images[b]]);
    const free = p.images.slice(1).filter((x) => !pairs.flat().includes(x));
    const isPlan = (x) => /planta/.test(x[0]), isDetail = (x) => DRAWING.test(x[0]) && !isPlan(x);
    const pair = ([a, b]) => `<figure class="pair" style="--r:${(a[1] / a[2]).toFixed(3)}"><div>${img(b)}${img(a)}<input type="range" min="0" max="100" value="50" aria-label="${s.drag}"><i>${s.before}</i><i>${s.after}</i></div><figcaption>${cap(a)}. ${cap(b)}</figcaption></figure>`;
    const part = (id, title, body) => body && `<section id="part-${id}"><h3>${title}</h3>${body}</section>`;
    const gallery = (list, more = "") => (list.length || more) && `<div class="gallery">${more}${list.map((x) => fig(x)).join("")}</div>`;
    const parts = [
      ["concept", s.concept, `<div class="prose">${p.text[lang].map((x) => `<p>${x}</p>`).join("")}</div>${gallery(free.filter((x) => !DRAWING.test(x[0]))) || ""}`],
      ["drawings", s.drawings, gallery(free.filter(isPlan), pairs.map(pair).join(""))],
      ["detail", s.detail, gallery(free.filter(isDetail))],
      ["data", s.data, `<dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`]
    ].filter(([, , body]) => body);
    sheet.innerHTML = `
      <div class="sheet-top"><nav>${parts.map(([id, title]) => `<button type="button" class="text" data-part="${id}">${title}</button>`).join("")}</nav><button class="close" type="button" data-close>${s.close}</button></div>
      <div class="sheet-body">
        <h2 id="sheet-title">${p.title[lang]}</h2>
        <p class="sum">${p.summary[lang]}</p>
        ${p.images[0] ? fig(p.images[0], false) : ""}
        ${parts.map((x) => part(...x)).join("")}
        <p class="actions"><button class="btn" type="button" data-like="${p.id}">${t().askLike}</button></p>
        <div class="steps">
          <button class="step" type="button" data-open="${prev.id}"><small>${s.prev}</small>${prev.title[lang]}</button>
          <button class="step" type="button" data-open="${next.id}"><small>${s.next}</small>${next.title[lang]}</button>
        </div>
      </div>`;
  }
  function openProject(id) {
    if (!listed().some((p) => p.id === id)) return;
    current = id;
    fillSheet(id);
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    sheet.querySelector(".close").focus({ preventScroll: true });
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
  }
  sheet.addEventListener("close", () => {
    const id = current;
    current = null;
    history.replaceState(null, "", location.pathname + location.search);
    if (leaving) { leaving = false; return; }
    (opener?.isConnected ? opener : document.querySelector(`main [data-open="${id}"]`))?.focus({ preventScroll: true });
  });
  sheet.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: 0, ArrowRight: 1 }[e.key];
    if (step !== undefined) sheet.querySelectorAll(".step")[step].click();
  });

  function openPolicy() {
    policy.setAttribute("aria-label", t().privacy);
    policy.innerHTML = `<div class="sheet-top"><button class="close" type="button" data-close>${t().sheet.close}</button></div><div class="sheet-body">${PRIVACY[lang](STUDIO)}</div>`;
    policy.showModal();
    policy.scrollTop = 0;
  }

  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    if (open) {
      if (!sheet.contains(open)) opener = open;
      openProject(open.dataset.open);
    }
    else if (e.target.closest("[data-privacy]")) openPolicy();
    else if (e.target.closest("[data-filter]")) {
      filter = e.target.closest("[data-filter]").dataset.filter;
      renderIndex();
      document.querySelector(`[data-filter="${filter}"]`).focus({ preventScroll: true });
    } else if (e.target.closest("[data-part]")) $(`part-${e.target.closest("[data-part]").dataset.part}`).scrollIntoView({ behavior: "smooth" });
    else if (e.target.closest("[data-like]")) {
      const p = PROJECTS.find((x) => x.id === e.target.closest("[data-like]").dataset.like);
      if (sheet.open) { leaving = true; sheet.close(); }
      ask(p.cat.includes("mobiliario") ? 2 : p.cat.includes("interiorismo") ? 1 : 0, t().askLikeText(p.title[lang]));
    } else if (e.target.closest("[data-ask]")) ask(+e.target.closest("[data-ask]").dataset.ask);
    else if (e.target.closest("[data-close]") || e.target === sheet || e.target === policy) e.target.closest("dialog").close();
  });

  // Lleva al formulario con el motivo ya elegido
  function ask(type, text) {
    $("f-type").selectedIndex = type;
    if (text && !$("f-message").value.trim()) $("f-message").value = text;
    form.scrollIntoView({ block: "center" });
    $("f-name").focus({ preventScroll: true });
  }
  sheet.addEventListener("input", (e) => {
    if (e.target.matches(".pair input")) e.target.parentElement.style.setProperty("--cut", `${e.target.value}%`);
  });

  // Cada proyecto tiene enlace propio, por ejemplo tudominio.com/#maratu
  const fromHash = () => openProject(location.hash.slice(1));
  window.addEventListener("hashchange", fromHash);

  /* ---------- Idioma ---------- */
  $("lang").addEventListener("click", () => {
    lang = lang === "es" ? "en" : "es";
    try { localStorage.setItem("portfolio_lang", lang); } catch (_) {}
    render();
  });

  /* ---------- Contacto ---------- */
  $("mail").textContent = STUDIO.email;
  $("mail").href = `mailto:${STUDIO.email}`;
  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(STUDIO.email);
      $("copy").textContent = t().copied;
      setTimeout(() => { $("copy").textContent = t().copy; }, 2500);
    } catch (_) {
      // Sin permiso para copiar: se deja el correo seleccionado
      getSelection().selectAllChildren($("mail"));
    }
  });

  function validate() {
    const f = t().form;
    const checks = [
      ["name", $("f-name").value.trim(), f.errName],
      ["email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test($("f-email").value.trim()), f.errEmail],
      ["message", $("f-message").value.trim(), f.errMessage],
      ["consent", $("f-consent").checked, f.errConsent]
    ];
    let first = null;
    for (const [key, ok, message] of checks) {
      const field = $(`f-${key}`);
      $(`e-${key}`).textContent = ok ? "" : message;
      field.setAttribute("aria-invalid", String(!ok));
      field.setAttribute("aria-describedby", key === "message" ? "h-message e-message" : `e-${key}`);
      if (!ok && !first) first = field;
    }
    return first;
  }
  function showStatus(kind) {
    lastStatus = kind;
    $("status").textContent = !kind ? "" : kind === "sent" ? t().form.sent : `${t().form[kind]} ${STUDIO.email}.`;
  }

  form.addEventListener("input", () => { if (form.dataset.checked) validate(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showStatus(null);
    form.dataset.checked = "1";
    const wrong = validate();
    if (wrong) return wrong.focus();

    const f = t().form, data = new FormData(form);
    if (!STUDIO.formEndpoint) {
      const body = [
        `${f.name}: ${data.get("name")}`,
        `${f.email}: ${data.get("email")}`,
        `${f.type} ${data.get("type")}`,
        ...(data.get("city") ? [`${f.place}: ${data.get("city")}`] : []),
        "",
        data.get("message")
      ].join("\n");
      showStatus("mail");
      location.href = `mailto:${STUDIO.email}?subject=${encodeURIComponent(`${f.subject}: ${data.get("type")}`)}&body=${encodeURIComponent(body)}`;
      return;
    }
    data.set("_subject", `${f.subject}: ${data.get("type")}`);
    data.set("consent", new Date().toISOString());   // constancia de la autorización
    $("send").disabled = true;
    $("send").textContent = f.sending;
    try {
      const reply = await fetch(STUDIO.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!reply.ok) throw new Error(reply.status);
      form.reset();
      delete form.dataset.checked;
      showStatus("sent");
    } catch (_) {
      showStatus("failed");
    } finally {
      $("send").disabled = false;
      $("send").textContent = t().form.send;
    }
  });

  $("year").textContent = new Date().getFullYear();
  render();
  fromHash();
  if (!STUDIO.showPending) PROJECTS.filter((p) => p.progress).forEach((p) => {
    const probe = new Image();
    probe.onload = () => { ready.add(p.id); render(); if (!current) fromHash(); };
    probe.src = `assets/${p.images[0][0]}`;
  });
}
