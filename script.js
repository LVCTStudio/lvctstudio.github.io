/* Comportamiento del sitio. Los textos y proyectos están en content.js. */
{
  const $ = (id) => document.getElementById(id);
  const sheet = $("sheet"), policy = $("policy"), form = $("form");
  let lang = startLanguage();
  let current = null;      // proyecto abierto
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
    if (sheet.contains(figure)) return figure.remove();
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
  // Los planos, cortes y axonometrías se muestran completos; los renders llenan su marco
  const DRAWING = /planta|seccion|axonometria|detalle/;
  const say = (p) => `<div class="say"><h3><button type="button" data-open="${p.id}">${p.title[lang]}</button></h3>
      <p class="meta">${p.type[lang]}. ${[p.place[lang], p.year].filter(Boolean).join(", ")}<br>${p.context[lang].split(",")[0]}</p>
      <p>${p.summary[lang]}</p><span class="more" aria-hidden="true">${t().open}</span></div>`;
  function row(p, i) {
    const [main, ...extra] = (p.show || [0]).map((n) => p.images[n]);
    return `<article class="card row ${i ? "" : "lead"}"><figure class="main">${img(main, i > 0)}</figure>${say(p)}
      <div class="extra">${extra.map((x) => `<figure class="${DRAWING.test(x[0]) ? "draw" : ""}">${img(x)}</figure>`).join("")}</div></article>`;
  }
  const small = (p) => `<li class="card"><figure class="main">${img(p.images[0])}</figure>${say(p)}</li>`;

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
    $("projects").innerHTML = shown.map(row).join("");
    $("treads").innerHTML = shown.slice(0, 4).map((p) => `<li><button type="button" data-open="${p.id}"><b>${(p.short || p.title)[lang]}</b><small>${p.type[lang]}</small></button></li>`).join("");
    document.dispatchEvent(new Event("projects:shown"));
    const ongoing = listed().filter((p) => p.progress);
    $("ongoing").hidden = $("ongoing-title").hidden = !ongoing.length;
    $("ongoing").innerHTML = ongoing.map(small).join("");

    $("bio").innerHTML = t().bio.map((x) => `<p>${x}</p>`).join("");
    $("services").innerHTML = SERVICES.map((s) => `<div><dt>${s[lang][0]}</dt><dd>${s[lang][1]}</dd></div>`).join("");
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
    const facts = [[s.type, p.type[lang]], [s.context, p.context[lang]], [s.place, p.place[lang]], [s.year, p.year], [s.role, p.role[lang]], [s.tools, p.tools.join(", ")]].filter(([, v]) => v);
    const [cover, ...rest] = p.images;
    const caption = (x) => `<figcaption>${lang === "es" ? x[3] : x[4]}</figcaption>`;
    sheet.innerHTML = `
      <div class="sheet-top"><button class="close" type="button" data-close>${s.close}</button></div>
      <div class="sheet-body">
        <h2 id="sheet-title">${p.title[lang]}</h2>
        <p class="sum">${p.summary[lang]}</p>
        ${cover ? `<figure>${img(cover, false)}${caption(cover)}</figure>` : ""}
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <div class="prose">${p.text[lang].map((x) => `<p>${x}</p>`).join("")}</div>
        <div class="gallery">${rest.map((x) => `<figure style="--r:${(x[1] / x[2]).toFixed(3)}">${img(x)}${caption(x)}</figure>`).join("")}</div>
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
    history.replaceState(null, "", "#proyectos");
    document.querySelector(`main [data-open="${id}"]`)?.focus({ preventScroll: true });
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
    if (open) openProject(open.dataset.open);
    else if (e.target.closest("[data-privacy]")) openPolicy();
    else if (e.target.closest("[data-close]") || e.target === sheet || e.target === policy) e.target.closest("dialog").close();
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
