// The front page of Druga perspektiva. It shows the stored stories (js/stories.js), then swaps in the newest ones from the paper's own site.
window.Front = (paper, stored) => {
  const API = "https://drugaperspektiva.org/wp-json/wp/v2/posts", HOME = "https://drugaperspektiva.org/", COUNT = 7;
  const DAYS = ["nedjelja", "ponedjeljak", "utorak", "srijeda", "četvrtak", "petak", "subota"], MONTHS = ["januar", "februar", "mart", "april", "maj", "juni", "juli", "august", "septembar", "oktobar", "novembar", "decembar"];
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids.filter(Boolean)); return n; };

  // Everything from outside is read as plain text, never as HTML.
  const page = (html) => new DOMParser().parseFromString(html || "", "text/html");
  const words = (html) => page(html).body.textContent.replace(/\s+/g, " ").trim();
  const safe = (url) => (String(url).startsWith(HOME) ? url : "");
  const story = (p) => {
    const e = p._embedded || {}, m = e["wp:featuredmedia"]?.[0] || {}, sizes = m.media_details?.sizes || {}, section = e["wp:term"]?.[0]?.[0]?.name || "";
    return { id: p.id, date: p.date.slice(0, 10), title: words(p.title.rendered), by: e.author?.[0]?.name || "", section: section === "Uncategorized" ? "" : words(section), lede: words(p.excerpt.rendered).replace(/\s*\[…\]$/, "…"), url: safe(p.link) || HOME, image: safe((sizes.medium_large || sizes.large || sizes.full || {}).source_url || ""), credit: words(m.caption?.rendered) };
  };
  const paragraphs = (html) => [...page(html).querySelectorAll("p")].map((p) => p.textContent.replace(/\s+/g, " ").trim()).filter((t) => t.length > 60).slice(0, 6);
  async function latest() {
    const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); };
    const list = (await get(`${API}?per_page=${COUNT}&_embed=author,wp:featuredmedia,wp:term&_fields=id,date,link,title,excerpt,_links,_embedded`)).map(story);
    if (list.length < COUNT) throw new Error("too few stories");
    list[0].text = paragraphs((await get(`${API}/${list[0].id}?_fields=content`)).content.rendered);
    return list;
  }

  const photo = (s) => { if (!s.image) return null; const i = el("img", { src: s.image, alt: "", loading: "lazy" }), f = el("figure", {}, el("div", { className: "dots" }, i), s.credit && el("figcaption", { textContent: s.credit })); i.onerror = () => f.remove(); return f; };
  const head = (s, tag) => el(tag, {}, el("a", { href: s.url, textContent: s.title }));
  const by = (s) => el("p", { className: "by" }, [s.by, s.section].filter(Boolean).join(", "));
  function set([lead, ...rest]) {
    const d = new Date(), today = `${DAYS[d.getDay()]}, ${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}.`;
    const small = (s, pic) => el("article", {}, pic && photo(s), head(s, "h4"), by(s), el("p", { textContent: s.lede }));
    paper.replaceChildren(
      el("header", {}, el("img", { src: "front/logo.png", alt: "" }), el("h3", { textContent: "Druga perspektiva" })),
      el("div", { className: "folio" }, el("span", { textContent: "Sarajevo" }), el("span", { textContent: today }), el("a", { href: HOME, textContent: "drugaperspektiva.org" })),
      el("article", { className: "lead" }, head(lead, "h4"), el("p", { className: "standfirst", textContent: lead.lede }), by(lead), photo(lead),
        el("div", { className: "text" }, ...(lead.text || []).map((t) => el("p", { textContent: t }))), el("p", { className: "more" }, el("a", { href: lead.url, textContent: "Nastavak na drugaperspektiva.org" }))),
      el("div", { className: "side" }, ...rest.slice(0, 3).map((s, i) => small(s, i !== 1))),
      el("div", { className: "foot" }, ...rest.slice(3, 6).map((s) => small(s, true))));
  }
  set(stored);

  let asked = false;
  return { latest, load: () => { if (asked) return; asked = true; latest().then(set, () => {}); } };
};
