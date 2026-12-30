// The desktop: windows, taskbar, start menu, and what is inside each window.
{
  const SITE = window.SITE, icon = window.icon;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), small = matchMedia("(max-width: 640px)");
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Turns "[words](https://...)" and "[words](window)" into links.
  function rich(text) {
    const out = document.createDocumentFragment(); let last = 0;
    for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) { out.append(text.slice(last, m.index)); last = m.index + m[0].length; out.append(el("a", { href: /^https?:/.test(m[2]) ? m[2] : `#${m[2]}`, textContent: m[1] })); }
    out.append(text.slice(last)); return out;
  }

  // ---------- windows ----------

  const desk = $("#desktop"), wins = {}; let top = 10, active = null;
  const APPS = [["cv", "doc", "CV.doc"], ["film", "film", "Contact sheet"], ["folders", "folder", "Filing cabinet"], ["front", "paper", "Front page"], ["player", "player", "Media Player"], ["2026.html", "star", "Keepers 2026"], ["records", "records", "Record player"], ["post", "post", "Postcard"], ["bin", "bin", "Recycle Bin"]];

  for (const node of $$(".win")) {
    const id = node.id, title = node.dataset.title, w = (wins[id] = { id, node, title, icon: node.dataset.icon, state: "closed" });
    const min = el("button", { type: "button", className: "cap min", ariaLabel: `Minimise ${title}` }), max = el("button", { type: "button", className: "cap max", ariaLabel: `Maximise ${title}` }), x = el("button", { type: "button", className: "cap x", ariaLabel: `Close ${title}` });
    const bar = el("header", { className: "bar" }, el("img", { src: icon(w.icon), alt: "" }), el("h2", { textContent: title, id: `${id}-bar` }), min, max, x);
    node.prepend(bar); node.tabIndex = -1; node.setAttribute("role", "dialog"); node.setAttribute("aria-labelledby", `${id}-bar`); node.style.setProperty("--w", node.dataset.width + "px");
    const grow = () => { node.classList.toggle("big"); max.ariaLabel = `${node.classList.contains("big") ? "Restore" : "Maximise"} ${title}`; };
    min.onclick = () => minimise(id); max.onclick = grow; x.onclick = () => close(id); if (!small.matches) bar.ondblclick = (e) => e.target.closest("button") || grow();
    node.addEventListener("pointerdown", () => front(id), true); node.addEventListener("focusin", () => active !== id && front(id));
    draggable(node, bar);
  }

  function draggable(node, handle) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.button || (handle !== node && e.target.closest("button")) || node.classList.contains("big") || (small.matches && node.matches(".win"))) return;
      const x0 = e.clientX - node.offsetLeft, y0 = e.clientY - node.offsetTop; handle.setPointerCapture(e.pointerId);
      const move = (m) => { node.style.left = clamp(m.clientX - x0, 60 - node.offsetWidth, desk.clientWidth - 60) + "px"; node.style.top = clamp(m.clientY - y0, 0, desk.clientHeight - 30) + "px"; };
      const done = () => ["pointermove", "pointerup", "pointercancel"].forEach((t, i) => handle.removeEventListener(t, i ? done : move));
      handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", done); handle.addEventListener("pointercancel", done);
    });
  }

  // Where a window lands the first time: the CV on the left, everything else cascading from the right.
  let cascade = 0;
  function place(w) {
    const n = w.node, W = desk.clientWidth, H = desk.clientHeight, ww = n.offsetWidth, hh = n.offsetHeight, wide = W > 1200, step = w.id === "film" ? 0 : (cascade = (cascade + 1) % 5) * 26;
    const x = w.id === "cv" ? (wide ? Math.max(116, (W - 1480) / 2) : 112) : wide ? W - ww - 18 - Math.max(0, (W - 1560) / 2) - step : Math.max(112, (W - ww) / 2) + step / 2;
    n.style.left = clamp(x, 8, Math.max(8, W - ww - 8)) + "px"; n.style.top = clamp(w.id === "cv" ? 14 : 34 + step, 8, Math.max(8, H - hh - 8)) + "px";
  }

  // The outline that jumps between an icon and its window.
  function fly(from, to) {
    if (calm.matches || !from || !to) return Promise.resolve();
    const g = el("div", { className: "ghost" }); document.body.append(g);
    const f = (r) => ({ left: r.left + "px", top: r.top + "px", width: Math.max(40, r.width) + "px" });
    return g.animate([f(from), f(to)], { duration: 170, easing: "steps(6)" }).finished.then(() => g.remove());
  }
  const rect = (n) => { const r = n?.getBoundingClientRect(); return r?.width ? r : null; };

  function open(id, from, quiet) {
    const w = wins[id]; if (!w) return; menuOpen(false); if (id === "front") news.load();
    if (w.state === "open") { front(id); return w.node.focus({ preventScroll: true }); }
    const back = w.state === "min" ? $(`#tasks [data-id=${id}]`) : from, first = !w.node.style.left;
    w.state = "open"; w.node.classList.add("open"); if (first) place(w); front(id);
    if (quiet) return;
    w.node.style.visibility = "hidden";
    fly(rect(back), rect(w.node)).then(() => { w.node.style.visibility = ""; w.node.focus({ preventScroll: true }); });
  }
  function hide(id, state) {
    const w = wins[id], r = rect(w.node); w.state = state; w.node.classList.remove("open"); if (active === id) active = null;
    if (id === "records" && state === "closed") deck.stop(); if (id === "player" && state === "closed") video.stop();
    const next = Object.values(wins).filter((v) => v.state === "open").sort((a, b) => b.node.style.zIndex - a.node.style.zIndex)[0];
    next ? front(next.id) : tasks(); return r;
  }
  function minimise(id) { fly(hide(id, "min"), rect($(`#tasks [data-id=${id}]`))); }
  function close(id) { hide(id, "closed"); $(`#icons [data-id="${id}"]`)?.focus({ preventScroll: true }); }
  function front(id) { active = id; wins[id].node.style.zIndex = ++top; for (const w of Object.values(wins)) w.node.classList.toggle("active", w.id === id); tasks(); }
  function tasks() {
    const list = Object.values(wins).filter((w) => w.state !== "closed"), box = $("#tasks");
    for (const b of [...box.children]) if (!list.some((w) => w.id === b.dataset.id)) b.remove();
    for (const w of list) {
      let b = $(`[data-id=${w.id}]`, box);
      if (!b) { b = el("button", { type: "button", title: w.title }, el("img", { src: icon(w.icon), alt: "" }), el("span", { textContent: w.title })); b.dataset.id = w.id; b.onclick = () => (w.state === "open" && active === w.id ? minimise(w.id) : open(w.id)); box.append(b); }
      b.setAttribute("aria-pressed", w.state === "open" && active === w.id);
    }
  }

  // Icons and the start menu share one list. An entry that ends in .html is a page.
  const entry = ([id, pic, label], extra) => { const page = id.endsWith(".html"), b = el(page ? "a" : "button", page ? { href: id } : { type: "button" }, el("img", { src: icon(pic), alt: "" }), el("span", { textContent: label })); b.dataset.id = id; if (!page) b.onclick = () => extra(id, b); return b; };
  for (const a of APPS) $("#icons").append(entry(a, (id, b) => open(id, b.firstChild)));

  const menu = $("#start-menu"), start = $("#start"), off = $("#off"); $("img", start).src = icon("records");
  function menuOpen(show) { menu.hidden = !show; start.setAttribute("aria-expanded", show); if (show) $("a, button", menu).focus(); }
  start.onclick = () => menuOpen(menu.hidden);
  for (const a of [...APPS, 0, ["display", "screen", "Display Properties"], ["off", "off", "Shut Down..."]])
    $("ul", menu).append(a ? el("li", {}, entry(a, (id) => { menuOpen(false); if (id !== "off") return open(id, start); deck.stop(); off.hidden = false; off.focus(); })) : el("li", { className: "rule" }));
  off.onclick = () => { off.hidden = true; start.focus(); };
  addEventListener("pointerdown", (e) => { if (!menu.hidden && !e.target.closest("#start-menu, #start")) menuOpen(false); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!off.hidden) off.click(); else if (!menu.hidden) { menuOpen(false); start.focus(); } else if (active && wins[active].node.contains(document.activeElement)) close(active); }
    if (!menu.hidden && /Arrow(Up|Down)/.test(e.key)) { const b = $$("a, button", menu), i = b.indexOf(document.activeElement); b[(i + (e.key === "ArrowDown" ? 1 : -1) + b.length) % b.length].focus(); e.preventDefault(); }
  });
  const tick = () => { const d = new Date(); $("#clock").textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); $("#clock").title = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  tick(); setInterval(tick, 5000);

  // ---------- CV ----------

  $("#print").onclick = () => print();
  $$("[data-open]").forEach((b) => (b.onclick = () => open(b.dataset.open, b)));

  // ---------- photos ----------

  const photo = $("#photo"); let at = 1; const pinned = new Map();
  function show(n, from) {
    at = n; const p = SITE.photos.find((q) => q.n === n), img = $(".mount img", photo);
    img.src = `photos/${n}.jpg`; img.alt = p.title; $(".mount", photo).classList.toggle("tall", !!p.tall);
    $("h3", photo).textContent = p.title; $(".caption p", photo).textContent = p.text || ""; $("#stock").textContent = p.film || ""; $("#photo-bar").textContent = film.label(n);
    $(".viewer", photo).classList.toggle("bare", !p.text);
    $("#pin").textContent = pinned.has(n) ? "Take off desktop" : "Put on desktop"; open("photo", from);
  }
  const go = (d) => { const f = film.frames(at); show(f[(f.indexOf(at) + d + f.length) % f.length]); };
  $("#prev").onclick = () => go(-1); $("#next").onclick = () => go(1);
  photo.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  function pin(n) {
    if (pinned.has(n)) { pinned.get(n).remove(); pinned.delete(n); return; }
    const p = SITE.photos.find((q) => q.n === n), f = el("figure", { className: `print ${p.tall ? "tall" : ""}`, tabIndex: 0, title: "Double-click to take it off the desktop" }, el("img", { src: `photos/${n}-small.jpg`, alt: p.title, draggable: false }));
    desk.append(f); pinned.set(n, f); const k = pinned.size; f.style.left = clamp(110 + k * 34, 8, Math.max(8, desk.clientWidth - 230)) + "px"; f.style.top = Math.max(8, desk.clientHeight - 300 + (k % 5) * 14) + "px"; f.style.zIndex = ++top;
    f.addEventListener("pointerdown", () => (f.style.zIndex = ++top)); f.ondblclick = () => pin(n); f.onkeydown = (e) => { if (e.key === "Delete" || e.key === "Backspace") pin(n); }; draggable(f, f);
  }
  $("#pin").onclick = () => { pin(at); $("#pin").textContent = pinned.has(at) ? "Take off desktop" : "Put on desktop"; };
  const film = window.Film(SITE, show);

  // ---------- filing cabinet ----------

  const KINDS = {
    note: (s) => el("article", { className: "sheet-note" }, el("h3", { textContent: s.title }), ...s.text.map((t) => el("p", {}, rich(t)))),
    cutting: (s) => el("article", { className: "cutting" }, el("p", { className: "from", textContent: s.from }), el("h3", { textContent: s.title }), el("p", { className: "by", textContent: s.by }), ...s.text.map((t) => el("p", {}, rich(t))), el("p", { className: "more" }, el("a", { href: s.url, textContent: s.more }))),
    printout: (s) => el("figure", { className: "printout" }, el("a", { href: s.url }, el("img", { src: s.image, alt: s.alt, loading: "lazy" })), el("figcaption", {}, el("a", { href: s.url, textContent: s.caption }))),
    list: (s) => el("article", { className: "sheet-note list" }, el("h3", { textContent: s.title }), el("ul", {}, ...s.items.map(([date, title, about, url]) => el("li", {}, el("time", { textContent: date }), el("div", {}, el("a", { href: url, textContent: title, lang: "bs" }), el("p", { textContent: about })))))),
  };
  const tabs = $(".tabs"), folder = $("#folder");
  SITE.folders.forEach((f, i) => { const b = el("button", { type: "button", id: `tab-${i}` }, el("span", { textContent: f.tab })); b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "folder"); b.onclick = () => pull(i); tabs.append(b); });
  function pull(i) {
    $$("button", tabs).forEach((b, j) => { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    folder.replaceChildren(...SITE.folders[i].sheets.map((s) => KINDS[s.kind](s))); folder.setAttribute("aria-labelledby", `tab-${i}`); $(".drawer").scrollTop = 0;
  }
  tabs.addEventListener("keydown", (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; const all = $$("button", tabs), i = (all.indexOf(document.activeElement) + d + all.length) % all.length; pull(i); all[i].focus(); });
  pull(0);

  // ---------- newspaper and video ----------

  const news = window.Front($(".paper"), window.STORIES), video = window.Video($("#player"), SITE.clips, rich, () => deck.stop());

  // ---------- record player ----------

  const songs = window.KEEPERS.records, list = $("#songs");
  const LINES = { loading: "Loading", playing: "Playing", stopped: "Pick a record", missing: "No preview for", blocked: "The preview couldn't load:" };
  const deck = window.Deck($("#deck"), songs, ({ state, song, i }) => {
    if (state === "loading" || state === "playing") video.pause();
    $$("button", list).forEach((b, j) => b.setAttribute("aria-pressed", j === i && state !== "stopped"));
    $("#song").replaceChildren(state === "stopped" ? LINES.stopped : el("span", {}, `${LINES[state]} `, el("a", { href: song.url, textContent: song.title }), `, ${song.artist}`));
  });
  songs.forEach((s, i) => { const b = el("button", { type: "button" }, el("img", { alt: "", src: s.cover }), el("span", {}, el("b", { textContent: s.title }), el("small", { textContent: s.artist }))); b.onclick = () => deck.play(i); b.setAttribute("aria-pressed", "false"); list.append(el("li", {}, b)); });

  // ---------- postcard ----------

  const today = new Date(); $(".day").textContent = `${today.getDate()}. ${today.getMonth() + 1}.`; $(".year").textContent = today.getFullYear();
  $("address").append(el("p", {}, el("b", { textContent: SITE.name })), el("p", {}, el("a", { href: `mailto:${SITE.email}`, textContent: SITE.email })), ...SITE.links.map((l) => el("p", {}, `${l.label} `, el("a", { href: l.url, textContent: l.text }))));
  const note = (t) => ($("#post-note").textContent = t);
  $("#send").onclick = () => { location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Postcard from your website")}&body=${encodeURIComponent($("#message").value)}`; note(`If nothing opened, write to ${SITE.email}`); };
  $("#copy").onclick = () => navigator.clipboard.writeText(SITE.email).then(() => note("Address copied"), () => note(SITE.email));
  $(".postcard").onsubmit = (e) => e.preventDefault();

  // ---------- recycle bin ----------

  $(".files").append(el("table", {}, el("thead", {}, el("tr", {}, el("th", { textContent: "Name" }), el("th", { textContent: "Original location" }))), el("tbody", {}, ...SITE.bin.map((f) => {
    const b = el("button", { type: "button" }, el("img", { src: icon("photo"), alt: "" }), f.name), more = el("tr", { className: "about", hidden: true }, el("td", { colSpan: 2 }, el("p", {}, `${f.text} `, el("a", { href: f.url, textContent: "Photo 10" }))));
    b.setAttribute("aria-expanded", "false"); b.onclick = () => { more.hidden = !more.hidden; b.setAttribute("aria-expanded", !more.hidden); };
    return [el("tr", {}, el("td", {}, b), el("td", { textContent: f.from })), more];
  }).flat())));

  // ---------- wallpaper ----------

  const PAPERS = [["attempts", "Attempts", "#026"], ["overwhelmed", "Overwhelmed"], ["screen-glow", "The Screen Glow"], ["plan-b", "Plan B"], ["none", "(None)"]];
  let paper = store.get("wallpaper"); if (!PAPERS.some((p) => p[0] === paper)) paper = "attempts";
  const hang = () => { for (const n of [desk, $("#preview")]) n.style.backgroundImage = paper === "none" ? "none" : `url(photos/wall/${paper}.png)`; };
  for (const [key, label] of PAPERS) { const i = el("input", { type: "radio", name: "paper", id: `paper-${key}`, value: key, checked: key === paper }); i.onchange = () => { paper = key; store.set("wallpaper", key); hang(); }; $("#papers").append(el("label", {}, i, label)); }
  $("#display-ok").onclick = () => close("display"); $("#display .max").remove(); hang();

  let later; addEventListener("resize", () => { clearTimeout(later); later = setTimeout(() => { for (const n of $$(".win.open, .print")) { n.style.left = clamp(n.offsetLeft, 60 - n.offsetWidth, desk.clientWidth - 90) + "px"; n.style.top = clamp(n.offsetTop, 0, desk.clientHeight - 60) + "px"; } }, 120); });

  // ---------- start ----------

  // Links such as #film open that window, also from another page. The name of a clip opens the player with that clip.
  const clip = (id) => (video.pick(id) ? "player" : id);
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'), id = clip(a?.hash.slice(1)); if (wins[id]) { e.preventDefault(); open(id, a); } });
  const visit = () => { const id = clip(location.hash.slice(1)); if (wins[id] && id !== "photo") open(id, null, true); };
  if (desk.clientWidth > 1200) open("film", null, true);
  open("cv", null, true); visit(); addEventListener("hashchange", visit);
}
