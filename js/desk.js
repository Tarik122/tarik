// The desk: windows, taskbar, and what's inside each window.
{
  const SITE = window.SITE, { Pixels, Player, Film } = window;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), small = matchMedia("(max-width: 640px)");
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };
  const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Turns "[words](window)" into links.
  function rich(text) {
    const out = document.createDocumentFragment(); let last = 0;
    for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
      out.append(text.slice(last, m.index)); last = m.index + m[0].length;
      if (/^(https?:|mailto:)/.test(m[2])) out.append(el("a", { href: m[2], textContent: m[1] }));
      else { const a = el("a", { href: `#${m[2]}`, textContent: m[1] }); a.onclick = (e) => { e.preventDefault(); open(m[2], a); }; out.append(a); }
    }
    out.append(text.slice(last)); return out;
  }

  // ---------- windows ----------

  const desk = $("#desktop"), wins = {}; let top = 10, active = null;
  const APPS = [["hello", "note", "hello.txt"], ["records", "records", "Records"], ["film", "film", "Negatives"], ["folders", "folder", "Folders"], ["post", "post", "Postcard"], ["bin", "bin", "Recycle Bin"]];
  const WIDTH = { hello: 430, records: 660, film: 700, folders: 580, post: 640, bin: 480, display: 380 };

  for (const node of $$(".win")) {
    const id = node.id, title = node.dataset.title, w = (wins[id] = { id, node, title, icon: node.dataset.icon, state: "closed", placed: false });
    const body = el("div", { className: "body" }, ...node.childNodes);
    const min = el("button", { type: "button", className: "cap min", ariaLabel: `Minimise ${title}` }), max = el("button", { type: "button", className: "cap max", disabled: true, ariaLabel: "Maximise" }), x = el("button", { type: "button", className: "cap x", ariaLabel: `Close ${title}` });
    const bar = el("header", { className: "bar" }, el("img", { src: Pixels.icon(w.icon), alt: "" }), el("h2", { textContent: title, id: `${id}-bar` }), min, max, x);
    w.status = el("footer", { className: "status" }, el("p", { textContent: node.dataset.status || "" }));
    node.append(bar, body, w.status); node.tabIndex = -1; node.setAttribute("role", "dialog"); node.setAttribute("aria-labelledby", `${id}-bar`); node.style.setProperty("--w", WIDTH[id] + "px");
    if (id === "display") w.status.remove();
    min.onclick = () => minimise(id); x.onclick = () => close(id);
    node.addEventListener("pointerdown", () => front(id), true); node.addEventListener("focusin", () => active !== id && front(id));
    draggable(node, bar);
  }
  const say = (id, text) => { wins[id].status.firstChild.textContent = text; };

  function draggable(node, handle) {
    handle.addEventListener("pointerdown", (e) => {
      if (e.button || e.target.closest("button") !== (handle.matches("button") ? handle : null) || (small.matches && node.matches(".win"))) return;
      const x0 = e.clientX - node.offsetLeft, y0 = e.clientY - node.offsetTop; handle.setPointerCapture(e.pointerId);
      const move = (m) => { node.style.left = clamp(m.clientX - x0, 60 - node.offsetWidth, desk.clientWidth - 60) + "px"; node.style.top = clamp(m.clientY - y0, 0, desk.clientHeight - 30) + "px"; };
      const done = () => { handle.removeEventListener("pointermove", move); handle.removeEventListener("pointerup", done); handle.removeEventListener("pointercancel", done); };
      handle.addEventListener("pointermove", move); handle.addEventListener("pointerup", done); handle.addEventListener("pointercancel", done);
    });
  }

  function place(w) {
    if (w.placed) return; w.placed = true;
    const W = desk.clientWidth, H = desk.clientHeight, n = w.node, ww = n.offsetWidth, hh = n.offsetHeight, k = Math.max(0, W - 1440);
    let x = (W - ww) / 2 + 40, y = (H - hh) / 2 - 20;
    if (w.id === "hello") { x = W > 1200 ? 124 + k * 0.2 : 112; y = W > 1200 ? clamp((H - hh) * 0.3, 14, 90) : 14; }
    if (w.id === "records") { x = W > 1200 ? 578 + k * 0.32 : W - ww - 14; y = W > 1200 ? clamp((H - hh) * 0.42, 40, 190) : H - hh - 14; }
    if (w.id === "film") { x += 30; y += 20; } if (w.id === "post") { x -= 60; y += 30; } if (w.id === "bin") { x -= 120; y += 60; }
    n.style.left = clamp(x, 8, Math.max(8, W - ww - 8)) + "px"; n.style.top = clamp(y, 8, Math.max(8, H - hh - 8)) + "px";
  }

  // The little title bar that flies between an icon and its window.
  function fly(from, to) {
    if (calm.matches || !from || !to) return Promise.resolve();
    const g = el("div", { className: "ghost" }); document.body.append(g);
    const f = (r) => ({ left: r.left + "px", top: r.top + "px", width: Math.max(40, r.width) + "px" });
    return g.animate([f(from), f(to)], { duration: 190, easing: "steps(7)" }).finished.then(() => g.remove());
  }
  const rect = (n) => { const r = n?.getBoundingClientRect(); return r?.width ? r : null; };

  function open(id, from, quiet) {
    const w = wins[id]; if (!w) return; startMenu(false);
    if (w.state === "open") { front(id); return w.node.focus({ preventScroll: true }); }
    const back = w.state === "min" ? $(`#tasks [data-id=${id}]`) : from;
    w.state = "open"; w.node.classList.add("open"); place(w); front(id);
    if (quiet) return;
    w.node.style.visibility = "hidden";
    fly(rect(back), rect(w.node)).then(() => { w.node.style.visibility = ""; w.node.focus({ preventScroll: true }); });
  }
  function hide(id, state) {
    const w = wins[id], r = rect(w.node); w.state = state; w.node.classList.remove("open"); if (active === id) active = null;
    const next = Object.values(wins).filter((v) => v.state === "open").sort((a, b) => b.node.style.zIndex - a.node.style.zIndex)[0];
    next ? front(next.id) : tasks(); return r;
  }
  function minimise(id) { const r = hide(id, "min"); fly(r, rect($(`#tasks [data-id=${id}]`))); }
  function close(id) { hide(id, "closed"); $(`#icons [data-id=${id}]`)?.focus({ preventScroll: true }); }
  function front(id) {
    active = id; wins[id].node.style.zIndex = ++top;
    for (const w of Object.values(wins)) w.node.classList.toggle("active", w.id === id); tasks();
  }
  function tasks() {
    const list = Object.values(wins).filter((w) => w.state !== "closed"), box = $("#tasks");
    for (const b of [...box.children]) if (!list.some((w) => w.id === b.dataset.id)) b.remove();
    for (const w of list) {
      let b = $(`[data-id=${w.id}]`, box);
      if (!b) { b = el("button", { type: "button", title: w.title }, el("img", { src: Pixels.icon(w.icon), alt: "" }), el("span", { textContent: w.title })); b.dataset.id = w.id; b.onclick = () => (w.state === "open" && active === w.id ? minimise(w.id) : open(w.id)); box.append(b); }
      b.setAttribute("aria-pressed", w.state === "open" && active === w.id);
    }
  }

  for (const [id, icon, label] of APPS) { const b = el("button", { type: "button" }, el("img", { src: Pixels.icon(icon), alt: "" }), el("span", { textContent: label })); b.dataset.id = id; b.onclick = () => open(id, b.firstChild); $("#icons").append(b); }

  // ---------- start menu, clock, shutting down ----------

  const menu = $("#start-menu"), start = $("#start");
  function startMenu(show) { menu.hidden = !show; start.setAttribute("aria-expanded", show); if (show) $("button", menu).focus(); }
  start.onclick = () => startMenu(menu.hidden);
  for (const [id, icon, label] of [...APPS, null, ["display", "screen", "Display Properties"], ["off", "door", "Shut Down..."]].map((a) => a || [])) {
    if (!id) { $("ul", menu).append(el("li", { className: "rule" })); continue; }
    const b = el("button", { type: "button" }, el("img", { src: Pixels.icon(icon), alt: "" }), label);
    b.onclick = () => { startMenu(false); if (id !== "off") return open(id, start); Player.playing && lift(); $("#off").hidden = false; $("#off").focus(); };
    $("ul", menu).append(el("li", {}, b));
  }
  $("#off").onclick = () => { $("#off").hidden = true; start.focus(); };
  addEventListener("pointerdown", (e) => { if (!menu.hidden && !e.target.closest("#start-menu, #start")) startMenu(false); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!$("#off").hidden) $("#off").click(); else if (!menu.hidden) { startMenu(false); start.focus(); } else if (active && wins[active].node.contains(document.activeElement)) close(active); }
    if (!menu.hidden && /Arrow(Up|Down)/.test(e.key)) { const b = $$("button", menu), i = b.indexOf(document.activeElement); b[(i + (e.key === "ArrowDown" ? 1 : -1) + b.length) % b.length].focus(); e.preventDefault(); }
  });
  const tick = () => { const d = new Date(); $("#clock").textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }); $("#clock").title = d.toLocaleDateString([], { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  tick(); setInterval(tick, 5000);

  // ---------- wallpaper ----------

  let paper = store.get("wallpaper"); if (!Pixels.SCENES[paper]) paper = "dusk";
  const PX = 3;
  function hang() {
    const c = $("#wallpaper"), W = Math.ceil(desk.clientWidth / PX), H = Math.ceil(desk.clientHeight / PX), chimney = Pixels.paint(c, W, H, paper), smoke = $("#smoke");
    c.style.width = W * PX + "px"; c.style.height = H * PX + "px"; smoke.hidden = !chimney;
    if (chimney) { smoke.style.left = chimney.x * PX + "px"; smoke.style.top = chimney.y * PX + "px"; smoke.style.color = chimney.smoke; }
    Pixels.paint($("#preview"), 152, 104, paper);
  }
  for (const [key, s] of Object.entries(Pixels.SCENES)) {
    const i = el("input", { type: "radio", name: "paper", id: `paper-${key}`, value: key, checked: key === paper });
    i.onchange = () => { paper = key; store.set("wallpaper", key); hang(); }; $("#papers").append(el("label", {}, i, s.name));
  }
  $("#display-ok").onclick = () => close("display");
  let later, was = [0, 0];
  addEventListener("resize", () => {
    clearTimeout(later); later = setTimeout(() => {
      if (was[0] === desk.clientWidth && Math.abs(was[1] - desk.clientHeight) < 80) return; was = [desk.clientWidth, desk.clientHeight]; hang();
      for (const n of $$(".win.open, .print")) { n.style.left = clamp(n.offsetLeft, 60 - n.offsetWidth, desk.clientWidth - 90) + "px"; n.style.top = clamp(n.offsetTop, 0, desk.clientHeight - 60) + "px"; }
    }, 120);
  });

  // ---------- hello ----------

  $("#hello-title").textContent = SITE.hello.title;
  for (const p of SITE.hello.paragraphs) $("#hello-text").append(el("p", {}, rich(p)));

  // ---------- record player ----------

  const SLEEVES = {
    soup: `<rect width="100" height="100" fill="#f3b3a4"/><circle cx="72" cy="30" r="13" fill="#ffe6a6"/><path d="M36 48c-8-8 7-12 0-22M50 46c-8-9 7-13 0-26M64 48c-7-8 7-12 1-20" fill="none" stroke="#fff6e6" stroke-width="4" stroke-linecap="round"/><path d="M14 54h72c0 20-14 32-36 32S14 74 14 54z" fill="#2f7f86"/><path d="M14 54h14c0 17 7 27 18 31-20-2-32-13-32-31z" fill="#63aaa6"/><ellipse cx="50" cy="54" rx="36" ry="6" fill="#e9654b"/><circle cx="42" cy="54" r="3" fill="#ffd667"/><circle cx="58" cy="55" r="3" fill="#8fb86a"/><path d="M36 86h28v4H36z" fill="#1f5e66"/>`,
    waltz: `<rect width="100" height="100" fill="#f4e9cf"/>` + Array.from({ length: 77 }, (_, i) => { const v = (i * 37 + ((i * i) % 11) * 5) % 13; return `<rect x="${8 + (i % 11) * 7.8}" y="${39 + Math.floor(i / 11) * 7.8}" width="6.4" height="6.4" fill="${i > 54 ? (i % 9 === 4 ? "#e2cfa8" : "#fff9ea") : ["#1f6f74", "#1f6f74", "#7cc0ac", "#4a63b0", "#e9654b"][v % 5]}"/>`; }).join(""),
    dialup: `<rect width="100" height="100" fill="#2f3f86"/><circle cx="76" cy="20" r="13" fill="#ffd667"/><circle cx="70" cy="16" r="12" fill="#2f3f86"/><path d="M0 58c8 0 4-14 10-14s4 16 10 16 4-16 10-16 4 16 10 16 4-16 10-16 4 16 10 16 4-16 10-16 4 16 10 16 4-14 20-14" fill="none" stroke="#ef8f7f" stroke-width="4"/><path d="M14 32c14-10 32-10 44 0l-6 8-8-3v-5c-6-2-10-2-16 0v5l-8 3z" fill="#fff3df"/><g fill="#fff3df"><circle cx="16" cy="18" r="1.4"/><circle cx="40" cy="12" r="1"/><circle cx="90" cy="50" r="1.4"/><circle cx="12" cy="50" r="1"/></g>`,
    boat: `<rect width="100" height="100" fill="#f5c65c"/><circle cx="66" cy="50" r="21" fill="#fff0c4"/><path d="M52 37v27h-19z" fill="#e9654b"/><path d="M55 42v22h15z" fill="#f49a82"/><path d="M26 66h50c-4 9-9 11-14 11H40c-7 0-11-4-14-11z" fill="#6b3a34"/><path d="M0 70c8-6 16-6 25 0s17 6 25 0 17-6 25 0 17 6 25 0v30H0z" fill="#2f7f86"/><path d="M0 82c8-6 16-6 25 0s17 6 25 0 17-6 25 0 17 6 25 0v18H0z" fill="#1d5a62"/>`,
  };
  const arm = $("#arm"), shade = $("#arm-shadow"), vinyl = $(".vinyl"), label = $(".label");
  let rec = Player.RECORDS[0], want = false, spin = 0, turn = 0, prev = 0, busy = 0;

  function wood() {
    const c = $(".wood"), x = c.getContext("2d"); c.width = 560; c.height = 400;
    x.fillStyle = "#8a5433"; x.fillRect(0, 0, 560, 400); let v = 0;
    for (let y = 0; y < 400; y++) {
      v = v * 0.86 + (Math.random() - 0.5) * 0.55; x.fillStyle = v > 0 ? `rgba(226,160,104,${v * 0.42})` : `rgba(58,24,12,${-v * 0.5})`;
      x.beginPath(); x.moveTo(0, y); for (let i = 0; i <= 560; i += 40) x.lineTo(i, y + Math.sin(i * 0.008 + y * 0.004) * 7 + Math.sin(i * 0.021 + 2) * 2); for (let i = 560; i >= 0; i -= 40) x.lineTo(i, y + 1.3 + Math.sin(i * 0.008 + y * 0.004) * 7 + Math.sin(i * 0.021 + 2) * 2); x.fill();
    }
    const g = x.createLinearGradient(0, 0, 560, 400); g.addColorStop(0, "#ffe0b030"); g.addColorStop(1, "#2a100840"); x.fillStyle = g; x.fillRect(0, 0, 560, 400);
  }
  function load(r) {
    rec = r; vinyl.style.setProperty("--vinyl", r.vinyl); label.style.background = r.label; label.style.color = r.ink;
    label.replaceChildren(el("b", { textContent: r.title }), el("small", { textContent: "Side A" }));
    $$(".crate button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.id === r.id));
  }
  for (const r of Player.RECORDS) {
    const b = el("button", { type: "button", title: r.note }); b.dataset.id = r.id;
    b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${SLEEVES[r.id]}</svg>`; b.append(el("span", { textContent: r.title }));
    b.onclick = () => {
      if (r === rec && want) return lift();
      lift(); const id = ++busy;
      if (r === rec) return drop();
      vinyl.classList.add("out"); setTimeout(() => { load(r); vinyl.classList.remove("out"); }, calm.matches ? 0 : 300); setTimeout(() => id === busy && drop(), calm.matches ? 0 : 640);
    };
    $(".crate").append(b);
  }
  function drop() { want = true; Player.start(rec, 1.1); show(); }
  function lift() { busy++; want = false; Player.stop(); show(); }
  const toggle = () => (want ? lift() : drop());
  $("#platter").onclick = $("#start-stop").onclick = $("#tray-music").onclick = toggle;
  $$("[data-rpm]").forEach((b) => (b.onclick = () => { $$("[data-rpm]").forEach((o) => o.setAttribute("aria-pressed", o === b)); fast = b.dataset.rpm === "45"; Player.speed(fast); }));
  let fast = false; $("#volume").value = store.get("volume") ?? 70;
  const vol = () => { Player.volume($("#volume").value / 100); $("#volume").style.setProperty("--v", $("#volume").value + "%"); }; vol(); $("#volume").oninput = () => { vol(); store.set("volume", $("#volume").value); };
  function show() {
    $("#start-stop").textContent = want ? "Stop" : "Start"; $("#start-stop").setAttribute("aria-pressed", want);
    $("#tray-music").setAttribute("aria-label", want ? "Stop the record" : "Play the record"); $("#tray-music").title = want ? `Playing ${rec.title}` : "Play the record"; $("#tray-music").classList.toggle("on", want);
    if (!want) say("records", "Pick a sleeve, or press Start"); prev = performance.now(); requestAnimationFrame(play);
  }
  let angle = 3, looping = false;
  function play(t) {
    if (looping && t === prev) return; looping = true;
    const dt = Math.min(0.05, Math.max(0, (t - prev) / 1000)); prev = t;
    const target = want ? 31.5 + 21.5 * Math.min(1, Player.elapsed / Player.SIDE) : 3;
    angle += (target - angle) * Math.min(1, dt * (calm.matches ? 60 : 4.2)); spin += ((want ? (fast ? 270 : 200) : 0) - spin) * Math.min(1, dt * 2.4); turn = (turn + spin * dt) % 360;
    arm.setAttribute("transform", `rotate(${angle.toFixed(2)} 448 92)`); shade.setAttribute("transform", `translate(5 7) rotate(${angle.toFixed(2)} 448 92)`);
    if (!calm.matches) label.style.transform = `rotate(${turn}deg)`;
    if (want) { const s = Math.floor(Player.elapsed), line = s ? `Playing ${rec.title}, ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : "Lowering the needle"; if (wins.records.status.textContent !== line) say("records", line); if (Player.elapsed > Player.SIDE) lift(); }
    if (want || spin > 0.5 || Math.abs(angle - target) > 0.05) requestAnimationFrame(play); else looping = false;
  }
  wood(); load(rec); show();

  // ---------- prints ----------

  const prints = new Map();
  function print(i, pos) {
    if (prints.has(i)) { prints.get(i).remove(); prints.delete(i); return printLabel(); }
    const f = Film.frame(i), c = el("canvas", { width: 360, height: 240 }), n = prints.size, tilt = [5, -6, 3, -4, 7, -3, 4, -7][i % 8];
    c.getContext("2d").drawImage(f.pos, 0, 0, 360, 240);
    const p = el("figure", { className: "print", tabIndex: 0, title: "Drag me around" }, el("div", {}, c), el("figcaption", { textContent: f.caption })); p.dataset.i = i;
    p.style.setProperty("--tilt", tilt + "deg"); desk.append(p); prints.set(i, p);
    const W = desk.clientWidth, H = desk.clientHeight, [x, y] = pos || (small.matches ? [W / 2 - 95 + ((n * 23) % 60) - 30, H * 0.12 + ((n * 31) % 90)] : [W - 230 - ((n * 47) % 150), 40 + ((n * 83) % Math.max(60, H - 300))]);
    p.style.left = clamp(x, 0, W - 120) + "px"; p.style.top = clamp(y, 0, H - 120) + "px"; p.style.zIndex = pos ? 5 : ++top; if (!pos) p.classList.add("wet");
    p.addEventListener("pointerdown", () => (p.style.zIndex = ++top)); p.addEventListener("dblclick", () => print(i)); p.addEventListener("keydown", (e) => { if (e.key === "Delete" || e.key === "Backspace") print(i); }); draggable(p, p); printLabel();
  }
  const printLabel = () => { const on = prints.has(Film.current); $("#film-print").textContent = on ? "Put away" : "Print it"; say("film", on ? "It's on the desktop. Drag it anywhere, double-click to put it away" : small.matches ? "Tap a negative to look, then print it" : "Look through the loupe, click a frame to print it"); };
  addEventListener("frame", printLabel); addEventListener("developed", (e) => { const c = $("canvas", prints.get(e.detail)); c?.getContext("2d").drawImage(Film.frame(e.detail).pos, 0, 0, 360, 240); });
  Film.setup(SITE, print);

  // ---------- folders ----------

  const drawer = $(".drawer"), count = SITE.folders.length;
  const card = (c) => el("article", { className: "card" }, el("h3", {}, c.title), el("p", {}, rich(c.text)), c.url ? el("a", { href: c.url, textContent: "Have a look" }) : null);
  const inside = {
    cards: (f) => el("div", { className: "cards" }, ...f.cards.map(card), ...Array.from({ length: f.blank || 0 }, (_, i) => el("article", { className: "card blank" }, el("p", {}, i ? "" : "Saving this one for the next project")))),
    page: (f) => el("article", { className: "typed" }, el("h3", {}, f.page.title), el("dl", {}, ...f.page.items.flatMap(([a, b]) => [el("dt", {}, a), el("dd", {}, rich(b))]))),
    list: (f) => el("article", { className: "todo" }, el("h3", {}, f.list.title), el("ul", {}, ...f.list.items.map(([done, t]) => el("li", { className: done ? "done" : "" }, el("i"), el("span", { textContent: t }), done ? el("small", { textContent: " (done)" }) : null)))),
  };
  SITE.folders.forEach((f, i) => {
    const kind = f.cards ? "cards" : f.page ? "page" : "list", tab = el("button", { type: "button", className: "tab", id: `folder-${i}`, textContent: f.tab }), box = el("div", { className: "folder" }, tab, el("div", { className: "inside" }, inside[kind](f)));
    box.style.setProperty("--c", f.colour); box.style.setProperty("--x", i); drawer.append(box); tab.onclick = () => pull(i);
  });
  drawer.style.setProperty("--n", count);
  function pull(i) {
    $$(".folder", drawer).forEach((f, j) => { const d = (j - i + count) % count; f.classList.toggle("front", !d); f.style.setProperty("--d", d); f.style.zIndex = count - d; $(".tab", f).setAttribute("aria-expanded", !d); $(".inside", f).inert = !!d; });
    say("folders", `${SITE.folders[i].tab} is on top`);
  }
  pull(0);

  // ---------- postcard ----------

  const { email, links } = SITE.contact, address = $("address");
  Pixels.stamp($(".stamp")); $(".postcard label").textContent = `Dear ${SITE.name},`;
  for (const line of [SITE.name, ...(email ? [email] : ["This Website", "The Internet"])]) address.append(el("p", { textContent: line }));
  for (const l of links) $(".tapes").append(el("a", { href: l.url, className: "tape", textContent: l.label }));
  say("post", email ? "Send opens your own mail program" : "No mailbox yet, it's on the to-do list"); $("#copy-email").hidden = !email;
  $(".postcard").onsubmit = (e) => { e.preventDefault(); if (!email) return say("post", "I can't take mail just yet. Hold on to that thought."); location.href = `mailto:${email}?subject=${encodeURIComponent("A postcard from your website")}&body=${encodeURIComponent($("#message").value)}`; };
  $("#copy-email").onclick = () => navigator.clipboard.writeText(email).then(() => say("post", "Address copied"), () => say("post", email));

  // ---------- recycle bin ----------

  SITE.bin.forEach((text, n) => {
    let s = n + 3; const r = () => { s = Math.sin(s * 12.9898) * 43758.5453; return (s -= Math.floor(s)); };
    const ring = (c, rad, j) => Array.from({ length: c }, (_, i) => { const a = (i / c) * 6.283 + r() * 0.35, q = rad * (1 - j + r() * j); return [50 + Math.cos(a) * q, 50 + Math.sin(a) * q]; });
    const o = ring(14, 46, 0.2), m = ring(7, 27, 0.4), z = [50 + r() * 8 - 4, 50 + r() * 8 - 4], tri = [];
    for (let i = 0; i < 14; i++) { tri.push([o[i], o[(i + 1) % 14], m[Math.floor(i / 2)]]); if (i % 2) tri.push([o[i], m[(i - 1) / 2], m[((i + 1) / 2) % 7]], [o[(i + 1) % 14], o[i], m[((i + 1) / 2) % 7]], [m[(i - 1) / 2], m[((i + 1) / 2) % 7], z]); }
    const b = el("button", { type: "button", className: "ball", ariaLabel: "Smooth out a crumpled page" });
    b.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${tri.map((t) => { const cy = (t[0][1] + t[1][1] + t[2][1]) / 3, cx = (t[0][0] + t[1][0] + t[2][0]) / 3, l = Math.round(clamp(97 - (cy + cx - 60) * 0.16 - r() * 13, 66, 99)); return `<path d="M${t.map((p) => p.map((q) => q.toFixed(1))).join("L")}Z" fill="hsl(44 38% ${l}%)" stroke="hsl(40 22% ${l - 7}%)" stroke-width=".6"/>`; }).join("")}</svg>`;
    const note = el("button", { type: "button", className: "smooth", hidden: true }, el("span", { textContent: text }));
    b.onclick = () => { b.hidden = true; note.hidden = false; note.focus(); say("bin", "Click it again to crumple it back up"); }; note.onclick = () => { note.hidden = true; b.hidden = false; b.focus(); say("bin", "Back in the bin"); };
    $(".scraps").append(el("div", {}, b, note));
  });

  // ---------- cat ----------

  const cat = $("#cat"), fur = $("canvas", cat), bubble = $("span", cat); let awake = false, breath = 0, spot = 0.8;
  const sit = () => (cat.style.left = clamp(spot * desk.clientWidth, 4, desk.clientWidth - 78) + "px");
  Pixels.cat(fur, "sleep"); sit(); addEventListener("resize", sit);
  setInterval(() => { if (!awake && !calm.matches) Pixels.cat(fur, (breath ^= 1) ? "breathe" : "sleep"); }, 1100);
  cat.onclick = () => {
    if (awake) return; awake = true; Pixels.cat(fur, "walk1"); bubble.textContent = ["mrrp?", "prrrr", "...five more minutes"][Math.floor(Math.random() * 3)]; cat.classList.add("talk");
    const from = cat.offsetLeft, W = desk.clientWidth; spot = from > W / 2 ? 0.06 + Math.random() * 0.3 : 0.62 + Math.random() * 0.28; const to = clamp(spot * W, 4, W - 78), right = to > from;
    const rest = () => { awake = false; cat.classList.remove("talk"); fur.style.transform = ""; Pixels.cat(fur, "sleep"); };
    if (calm.matches) return setTimeout(() => { sit(); rest(); }, 900);
    setTimeout(() => { cat.classList.remove("talk"); fur.style.transform = right ? "scaleX(-1)" : ""; let x = from, n = 0; const step = setInterval(() => { x += right ? 6 : -6; Pixels.cat(fur, ++n % 2 ? "walk2" : "walk1"); if (right ? x >= to : x <= to) { x = to; clearInterval(step); rest(); } cat.style.left = x + "px"; }, 110); }, 1300);
  };

  // ---------- good morning ----------

  was = [desk.clientWidth, desk.clientHeight]; hang();
  open("hello", null, true);
  if (!small.matches) open("records", null, true);
  if (desk.clientWidth > 1200) { front("hello"); print(5, [desk.clientWidth - 236, desk.clientHeight * 0.1]); }
  const visit = () => { const id = location.hash.slice(1); if (wins[id]) open(id, null, true); };
  visit(); addEventListener("hashchange", visit);
  document.fonts?.ready.then(() => { for (const id of ["records", "hello"]) if (wins[id].state === "open" && !small.matches) { wins[id].placed = false; place(wins[id]); } });
}
