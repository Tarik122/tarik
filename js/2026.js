// Fills 2026.html from js/favourites.js.
{
  const K = window.KEEPERS, $ = (s) => document.querySelector(s);
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter((k) => k != null)); return n; };

  $("#icon").src = window.icon("star"); $("h1").textContent = K.title; $("#intro").textContent = K.intro;

  // The ten singles, each in a paper sleeve with a hole in the middle.
  const LINES = { loading: "Loading", playing: "Playing", stopped: "Last played", missing: "No preview for", blocked: "The preview couldn't load:" };
  const box = $("#singles"), hint = "Pick a record to hear 30 seconds of it.";
  const deck = window.Deck($("#deck"), K.records, ({ state, song, i }) => {
    [...box.querySelectorAll("button")].forEach((b, j) => b.setAttribute("aria-pressed", j === i && (state === "playing" || state === "loading")));
    $("#song").replaceChildren(`${LINES[state]} `, el("a", { href: song.url, textContent: song.title }), `, ${song.artist}`);
  });
  $("#song").textContent = hint;
  K.records.forEach((s, i) => {
    const b = el("button", { type: "button", className: "sleeve" }, el("span", { className: "hole" }, el("b", { textContent: s.title }), el("span", { textContent: s.artist })));
    b.style.setProperty("--c", s.colour); b.style.setProperty("--k", s.ink); b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", `Play ${s.title}, ${s.artist}`); b.onclick = () => deck.play(i);
    box.append(el("li", {}, b, el("h3", {}, el("a", { href: s.url, textContent: s.title })), el("p", { textContent: s.artist })));
  });

  // Albums show their cover; if it can't load, a plain sleeve with a typed sticker stays.
  for (const a of K.albums) {
    const sleeve = el("a", { className: "lp", href: a.url, ariaLabel: `${a.title}, ${a.artist}` }, el("span", { className: "sticker" }, el("b", { textContent: a.artist }), el("span", { textContent: a.title }), el("span", { textContent: "LP, 33 rpm" })));
    if (a.cover) { const img = el("img", { alt: "", loading: "lazy" }); img.onerror = () => img.remove(); img.src = a.cover; sleeve.append(img); }
    $(".lps").append(el("li", {}, sleeve, el("h3", {}, el("a", { href: a.url, textContent: a.title })), el("p", { textContent: a.artist })));
  }

  for (const a of K.articles) $(".cuttings").append(el("li", {}, el("p", { className: "from", textContent: `${a.from}, ${a.date}` }), el("h3", {}, el("a", { href: a.url, textContent: a.title })), el("p", { className: "by", textContent: `By ${a.by}` }), a.about ? el("p", { textContent: a.about }) : null));

  for (const a of K.artists) $(".wall").append(el("li", {}, el("h3", { textContent: a.name }), el("p", { className: "work", textContent: a.work }), ...a.details.map((d) => el("p", { textContent: d })), el("p", { className: "more" }, el("a", { href: a.url, textContent: a.link }))));
}
