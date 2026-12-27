const VER = (document.currentScript?.src.match(/\?v=\d+/) || [""])[0];   // cada publicación cambia los enlaces y evita copias viejas
/* Comportamiento del sitio. Los textos y proyectos están en content.js. */
{
  const $ = (id) => document.getElementById(id);
  const sheet = $("sheet"), policy = $("policy"), form = $("form");
  let lang = startLanguage();
  let current = null;      // proyecto abierto
  let group = null;        // grupo de proyectos a la vista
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
  const listed = () => PROJECTS.filter((p) => !p.hidden && (!p.progress || STUDIO.showPending || ready.has(p.id)));
  // Del más reciente al más antiguo; dentro del mismo año vale el orden de content.js
  const endYear = (p) => +String(p.year).slice(-4);
  const inGroup = (key) => {
    const ids = GROUPS.find((g) => g.key === key).projects;
    const list = ids ? ids.map((id) => listed().find((p) => p.id === id)).filter(Boolean) : listed().filter((p) => p.group === key);
    return list.sort((a, b) => endYear(b) - endYear(a));
  };
  const groups = () => GROUPS.filter((g) => inGroup(g.key).length);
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

  // Festivos de un año, como "2027-01-11"
  function holidays(y) {
    const { fixed, monday, easter } = STUDIO.holidays, day = 864e5, iso = (ms) => new Date(ms).toISOString().slice(0, 10);
    const at = (md) => { const [m, d] = md.split("-"); return Date.UTC(y, m - 1, d); };
    // Domingo de Pascua, calendario gregoriano
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
    const sunday = Date.UTC(y, Math.floor(n / 31) - 1, (n % 31) + 1);
    return new Set([...fixed.map(at), ...monday.map((x) => at(x) + ((8 - new Date(at(x)).getUTCDay()) % 7) * day), ...easter.map((x) => sunday + x * day)].map(iso));
  }
  // ¿Está abierto en este momento? Bogotá usa UTC−5 todo el año.
  const inBogota = (now) => new Date(now - 5 * 36e5);
  const isHoliday = (now = Date.now()) => { const d = inBogota(now); return holidays(d.getUTCFullYear()).has(d.toISOString().slice(0, 10)); };
  // Otros días sin atención
  const isOff = (now = Date.now()) => { const d = inBogota(now), { off, extra } = STUDIO.holidays; return off.includes(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`) || extra.includes(d.toISOString().slice(0, 10)); };
  function isOpen(now = Date.now()) {
    const d = inBogota(now), h = d.getUTCHours() + d.getUTCMinutes() / 60;
    return !isHoliday(now) && !isOff(now) && STUDIO.hours.some((x) => x.days.includes(d.getUTCDay()) && x.open.some(([a, b]) => h >= a && h < b));
  }

  /* ---------- Página ---------- */
  // Una imagen grande y lo justo de texto; el resto está en la ficha
  const cover = ([file, w, h, es, en]) => {
    // Copias livianas en assets/cover: de 800 y hasta 1600 píxeles de ancho
    const base = `assets/cover/${file.replace(/\.\w+$/, "")}`;
    const set = [800, Math.min(w, 1600)].map((x) => `${base}-${x}.webp ${x}w`).join(", ");
    return `<img src="assets/${file}" srcset="${set}" sizes="(max-width:680px) 58vw, 50vw" width="${w}" height="${h}" alt="${lang === "es" ? es : en}" loading="lazy">`;
  };
  // El plano va al lado del render; si el proyecto no tiene, la imagen ocupa todo
  const plan = (p) => {
    const d = p.images.find((x) => x[0] === p.drawing);
    return d ? `<figure class="plan"><img src="assets/cover/${d[0].replace(/\.\w+$/, "")}-plano.webp" width="${d[1]}" height="${d[2]}" alt="${lang === "es" ? d[3] : d[4]}" loading="lazy"></figure>` : "";
  };
  const card = (p, tag = "article") => `<${tag} class="card"><div><h3><button type="button" data-open="${p.id}">${p.title[lang]}</button></h3>
      <p>${p.type[lang]}. ${[p.place?.[lang], p.year].filter(Boolean).join(", ")}</p><p>${p.context[lang].split(",")[0]}</p></div>
      ${plan(p)}<figure>${cover(p.images[0])}</figure></${tag}>`;

  // Un grupo a la vez: así nadie recorre toda la carrera para llegar a lo demás
  function renderGroups() {
    const all = groups();
    if (!all.some((g) => g.key === group)) group = all[0].key;
    const now = all.find((g) => g.key === group);
    $("groups").setAttribute("aria-label", t().groupsLabel);
    $("groups").innerHTML = all.map((g) => `<button type="button" data-group="${g.key}" aria-pressed="${g.key === group}">${g[lang][0]} <small>${inGroup(g.key).length}</small></button>`).join("");
    $("group-note").textContent = now[lang][1];
    $("group-note").hidden = !now[lang][1];
    $("projects").innerHTML = inGroup(group).map((p) => card(p)).join("");
    const rest = all.filter((g) => g.key !== group);
    $("group-more").innerHTML = `<h3>${t().more.title}</h3><p>${t().more.lead}</p>` + rest.map((g) => `<button class="go" type="button" data-group="${g.key}" data-jump>${g[lang][0]}</button>`).join("") + `<div class="ask"><a class="btn" href="#contacto" data-ask>${t().more.ask}</a></div>`;
  }
  function openGroup(key, jump) {
    group = key;
    renderGroups();
    history.replaceState(null, "", `#${GROUPS.find((g) => g.key === key).id}`);
    if (jump) $("proyectos").scrollIntoView();
    document.querySelector(`#groups [data-group="${key}"]`).focus({ preventScroll: true });
  }

  function render() {
    document.documentElement.lang = lang;
    document.title = t().title;
    document.querySelectorAll("[data-t]").forEach((el) => { el.textContent = pick(el.dataset.t); });
    $("title").innerHTML = t().heroTitle;
    $("lang").textContent = t().langButton;
    $("lang").lang = lang === "es" ? "en" : "es";
    $("lang").setAttribute("aria-label", t().langLabel);
    $("hero-drawing").alt = t().drawingAlt;
    $("portrait").alt = t().portraitAlt;
    $("hero-render").alt = t().renderAlt;
    $("compare").setAttribute("aria-label", t().compareLabel);

    renderGroups();
    $("hero-cv").href = $("cv").href = `assets/Laura-Camargo-CV-${lang}.pdf${VER}`;
    $("bio").innerHTML = t().bio.map((x) => `<p>${x}</p>`).join("");
    $("stages").innerHTML = STAGES.map((x) => `<li><h3>${x[lang][0]}</h3><div><p class="time">${x[lang][3]}</p><p>${x[lang][1]}</p><p class="decide"><b>${t().decide}</b> ${x[lang][2]}</p></div></li>`).join("");
    $("price").innerHTML = PRICE.map((x) => `<div><dt>${x[lang][0]}</dt><dd>${x[lang][1]}</dd></div>`).join("");
    $("services").innerHTML = SERVICES.map((s) => `<div><dt>${s[lang][0]}</dt><dd>${s[lang][1]}</dd></div>`).join("");
    const chosen = Math.max(0, $("f-type").selectedIndex);
    $("f-type").innerHTML = t().form.types.map((x) => `<option>${x}</option>`).join("");
    $("f-type").selectedIndex = chosen;

    const links = Object.entries(STUDIO.links).filter(([, url]) => url);
    $("wa").hidden = !STUDIO.whatsapp;
    $("wa").href = `https://wa.me/${STUDIO.whatsapp}`;
    $("hours").innerHTML = STUDIO.hours.map((h) => `<div><dt>${h[lang][0]}</dt><dd>${h[lang][1]}</dd></div>`).join("");
    $("open").textContent = `${isHoliday() ? t().holidayNow : isOff() ? t().offNow : isOpen() ? t().openNow : t().closedNow} ${t().hoursNote}`;
    $("links").innerHTML = links.map(([name, url]) => `<a href="${url}" rel="noopener">${name}</a>`).join("");
    if (form.dataset.checked) validate();
    if (lastStatus) showStatus(lastStatus);
  }

  /* ---------- Ficha de proyecto ---------- */
  function fillSheet(id) {
    const list = inGroup(group), i = list.findIndex((p) => p.id === id);
    const p = list[i], s = t().sheet;
    const prev = list[(i - 1 + list.length) % list.length];
    const next = list[(i + 1) % list.length];
    const facts = [[s.type, p.type[lang]], [s.context, p.context[lang]], [s.place, p.place?.[lang]], [s.year, p.year], [s.role, p.role[lang]], [s.author, p.author?.[lang]], [s.team, p.team?.[lang]], [s.tools, p.tools.join(", ")]].filter(([, v]) => v);
    const [cover, ...rest] = p.images;
    // Análisis, planimetría y renders: cada texto suelto en images abre una parte
    const groups = [];
    rest.forEach((x) => {
      if (typeof x === "string") groups.push({ name: x, items: [] });
      else { if (!groups.length) groups.push({ items: [] }); groups.at(-1).items.push(x); }
    });
    const caption = (x) => {
      const own = CAPTIONS[x[0]], text = own === 0 ? "" : (own || [x[3], x[4]])[lang === "es" ? 0 : 1];
      return text ? `<figcaption>${text}</figcaption>` : "";
    };
    // Una parte admite imágenes, un texto { note }, convenciones de color { key }
    // una tabla { table }, una matriz FODA { swot } o un video { video: [archivo, ancho, alto, es, en, portada] }
    const piece = (x) => {
      if (x.note) return `<div class="note${x.full ? " full" : ""}">${x.note[lang].map((n) => `<p>${n}</p>`).join("")}</div>`;
      if (x.key) return `<ul class="key">${x.key.map(([color, es, en]) => `<li><i style="background:${color}"></i>${lang === "es" ? es : en}</li>`).join("")}</ul>`;
      if (x.table) {
        const [title, head, rows] = x.table[lang];
        return `<div class="data${x.compact ? " compact" : ""}"><h4>${title}</h4><div class="scroll" tabindex="0" role="region" aria-label="${title}"><table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...cells]) => `<tr><th scope="row">${first}</th>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
      }
      if (x.swot) return `<div class="swot"><h4>${s.swot}</h4>${x.swot[lang].map(([name, ...cells]) => `<section><h5>${name}</h5><dl>${cells.map((c, k) => `<div><dt>${s.swotCols[k]}</dt><dd>${c}</dd></div>`).join("")}</dl></section>`).join("")}</div>`;
      if (x.file) {
        const [file, es, en, infoEs, infoEn, goEs, goEn, getEs, getEn] = x.file;
        return `<div class="doc"><h4>${lang === "es" ? es : en}</h4><p>${lang === "es" ? infoEs : infoEn}</p><div class="actions"><button class="btn" type="button" data-doc>${lang === "es" ? goEs : goEn}</button> <a class="btn line" href="assets/${file}${VER}" download>${lang === "es" ? getEs : getEn}</a></div></div>`;
      }
      if (x.video) {
        const [file, w, h, es, en, poster] = x.video;
        return `<figure class="wide-shot" style="--w:${Math.round(w * 1.5)}px"><video src="assets/${file}" width="${w}" height="${h}" poster="assets/${poster}" controls muted playsinline preload="none" aria-label="${lang === "es" ? es : en}"></video><figcaption>${lang === "es" ? es : en}</figcaption></figure>`;
      }
      const size = x[5] === "small" ? "small" : x[5] === "pair" ? "" : x[1] >= 1500 || x[5] ? "wide-shot" : "";
      return `<figure class="${size}" style="--r:${(x[1] / x[2]).toFixed(3)};--w:${Math.round(x[1] * 1.5)}px">${img(x)}${caption(x)}</figure>`;
    };
    // Las imágenes "small" seguidas comparten una fila; "end" después de "small" la cierra
    const pieces = (items) => {
      let html = "";
      for (let k = 0; k < items.length; k++) {
        let end = k;
        while (items[end]?.[5] === "small") if (items[end++][6] === "end") break;
        if (end === k) { html += piece(items[k]); continue; }
        html += `<div class="row" style="--n:${end - k}">${items.slice(k, end).map(piece).join("")}</div>`;
        k = end - 1;
      }
      return html;
    };
    sheet.innerHTML = `
      <div class="sheet-top">${groups.filter((g) => g.name).length > 1 ? `<nav class="parts" aria-label="${s.parts}">${groups.filter((g) => g.name).map((g) => `<button type="button" data-part="${g.name}">${s.short[g.name]}</button>`).join("")}</nav>` : ""}<button class="close" type="button" data-close>${s.close}</button></div>
      <div class="sheet-body">
        <h2 id="sheet-title">${p.title[lang]}</h2>
        <p class="sum">${p.summary[lang]}</p>
        ${window.likeButton?.(p.id, s) || ""}
        ${cover ? `<figure>${img(cover, false)}${caption(cover)}</figure>` : ""}
        <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
        <div class="prose">${p.text[lang].map((x) => `<p>${x}</p>`).join("")}</div>
        ${groups.map((g) => `<section${g.name ? ` id="parte-${g.name}"` : ""}>${g.name ? `<h3>${s[g.name]}</h3>` : ""}<div class="gallery">${pieces(g.items)}</div></section>`).join("")}
        ${list.length > 1 ? `<div class="steps">
          <button class="step" type="button" data-open="${prev.id}"><small>${s.prev}</small>${prev.title[lang]}</button>
          <button class="step" type="button" data-open="${next.id}"><small>${s.next}</small>${next.title[lang]}</button>
        </div>` : ""}
      </div>`;
  }
  function openProject(id) {
    const p = listed().find((x) => x.id === id);
    if (!p) return;
    current = id;
    if (!inGroup(group).includes(p)) { group = p.group; renderGroups(); }
    fillSheet(id);
    window.countProject?.(id);
    if (!sheet.open) sheet.showModal();
    sheet.scrollTop = 0;
    sheet.querySelector(".close").focus({ preventScroll: true });
    if (location.hash !== `#${id}`) history.replaceState(null, "", `#${id}`);
  }
  sheet.addEventListener("close", () => {
    sheet.querySelectorAll("video").forEach((v) => v.pause());
    const id = current;
    current = null;
    history.replaceState(null, "", `#${GROUPS.find((g) => g.key === group).id}`);
    document.querySelector(`main [data-open="${id}"]`)?.focus({ preventScroll: true });
  });
  sheet.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: 0, ArrowRight: 1 }[e.key];
    if (step !== undefined) sheet.querySelectorAll(".step")[step]?.click();
  });

  // Ventana de textos cortos: política de privacidad y aclaración sobre los renders
  function openText(title, body, note) {
    policy.classList.toggle("note", note);
    policy.classList.remove("doc-view");
    policy.setAttribute("aria-label", title);
    policy.innerHTML = `<div class="sheet-top"><button class="close" type="button" data-close>${t().sheet.close}</button></div><div class="sheet-body">${body}</div>`;
    policy.showModal();
    policy.scrollTop = 0;
  }
  const openPolicy = () => openText(t().privacy, PRIVACY[lang](STUDIO), false);
  // Ventana con dos opciones: ver o descargar
  const openFile = (title, page, file) => {
    const [view, save, tab] = t().cvOptions;
    openText(title, `<h2>${title}</h2><p class="actions"><a class="btn" href="${page}" target="_blank" rel="noopener" aria-label="${view} (${tab})">${view}</a> <a class="btn line" href="${file}" download>${save}</a></p>`, true);
  };
  const openCv = () => openFile(t().heroCv, $("cv").getAttribute("href"), $("cv").getAttribute("href"));
  const openFolio = () => openFile(t().folio, `portafolio/${VER}`, `assets/Laura-Camargo-Portafolio.pdf${VER}`);
  // Vista previa de un documento: láminas nítidas en pantalla; un clic las amplía
  const openDoc = () => {
    const x = PROJECTS.find((p) => p.id === current)?.images.find((i) => i.file);
    if (!x) return;
    const k = lang === "es" ? 0 : 1, title = x.file[1 + k];
    openText(title, `<h2>${title}</h2>${x.pages.map((p) => `<figure class="page"><button type="button" data-zoom aria-pressed="false" aria-label="${k ? "Enlarge" : "Ampliar"}: ${p[3 + k]}">${img(p)}</button><figcaption>${p[3 + k]}</figcaption></figure>`).join("")}`, false);
    policy.classList.add("doc-view");
  };
  const openCredit = () => openText(t().creditTitle, `<h2>${t().creditTitle}</h2><p>${t().credit}</p>`, true);

  document.addEventListener("click", (e) => {
    const open = e.target.closest("[data-open]");
    const tab = e.target.closest("[data-group]");
    if (e.target.closest("#cv, #hero-cv") && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); openCv(); }
    else if (e.target.closest("[data-folio]") && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); openFolio(); }
    else if (open) openProject(open.dataset.open);
    else if (tab) openGroup(tab.dataset.group, "jump" in tab.dataset);
    else if (e.target.closest("[data-part]")) $(`parte-${e.target.closest("[data-part]").dataset.part}`).scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    else if (e.target.closest("[data-ask]")) {
      $("f-type").selectedIndex = t().form.types.length - 2;   // "Ver más proyectos"
      if (!$("f-message").value.trim()) $("f-message").value = t().more.message;
    }
    else if (e.target.closest("[data-doc]")) openDoc();
    else if (e.target.closest("[data-zoom]")) { const z = e.target.closest("[data-zoom]"); z.setAttribute("aria-pressed", z.closest(".page").classList.toggle("big")); }
    else if (e.target.closest("[data-privacy]")) openPolicy();
    else if (e.target.closest("[data-credit]")) openCredit();
    else if (e.target.closest("[data-close]") || e.target === sheet || e.target === policy) e.target.closest("dialog").close();
  });

  // Cada proyecto y cada grupo tienen enlace propio: tudominio.com/#maratu, tudominio.com/#carrera
  const fromHash = () => {
    const id = location.hash.slice(1), g = groups().find((x) => x.id === id);
    if (g) { openGroup(g.key, true); } else openProject(id);
  };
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

  /* ---------- Portada: del corte al render ---------- */
  const slide = () => $("compare").parentElement.style.setProperty("--at", $("compare").value / 100);
  $("compare").addEventListener("input", slide);
  slide();

  $("year").textContent = new Date().getFullYear();
  render();
  fromHash();
  if (!STUDIO.showPending) PROJECTS.filter((p) => p.progress).forEach((p) => {
    const probe = new Image();
    probe.onload = () => { ready.add(p.id); render(); if (!current) fromHash(); };
    probe.src = `assets/${p.images[0][0]}`;
  });
}
