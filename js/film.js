// The contact sheets: strips of film, a loupe, and a switch that shows the negatives.
window.Film = (SITE, show) => {
  const sheet = document.querySelector(".sheet"), loupe = document.querySelector(".loupe"), name = document.querySelector("#film-name"), toggle = document.querySelector("#negatives"), rolls = document.querySelector("#rolls");
  const fine = matchMedia("(hover: hover) and (pointer: fine)"), by = (n) => SITE.photos.find((p) => p.n === n), ZOOM = 2.4, HINT = "Click a frame to see it large";

  // Frames are numbered from 1 on every sheet, whatever their files are called.
  const order = (s) => s.strips.flatMap((t) => t[2]).sort((a, b) => a - b);
  const frames = (n) => order(SITE.sheets.find((s) => order(s).includes(n))), label = (n) => `${frames(n).indexOf(n) + 1}. ${by(n).title}`;

  // Upright photos sit on upright strips, so nothing has to be turned sideways.
  const frame = (n, i) => `<button type="button" data-n="${n}" aria-label="${label(n)}" style="--i:${i}"><img src="photos/${n}-small.jpg" alt=""></button><u style="--i:${i}">${frames(n).indexOf(n) + 1}</u>`;
  const strip = ([place, way, ns, edge], colour) => `<div class="strip ${place} ${way}${colour ? " colour" : ""}" style="--n:${ns.length}"><i class="holes"></i><i class="holes"></i>${edge ? `<b>${edge}</b>` : ""}${ns.map(frame).join("")}</div>`;
  let copy;
  const lay = (s) => {
    sheet.dataset.sheet = s.id; copy?.remove(); copy = null; loupe.classList.remove("on"); name.textContent = HINT; sheet.parentNode.scrollTop = 0;
    sheet.innerHTML = s.strips.map((t) => strip(t, s.colour)).join("") + (s.label ? `<div class="sticker">${[s.title, ...s.label].map((l) => `<p>${l}</p>`).join("")}</div>` : "");
    rolls.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === s.title));
  };
  for (const s of SITE.sheets) { const b = document.createElement("button"); b.type = "button"; b.className = "btn"; b.textContent = s.title; b.onclick = () => lay(s); rolls.append(b); }
  lay(SITE.sheets[0]);

  sheet.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.n, b); });
  const say = (e) => { const b = e.target.closest?.("button"); name.textContent = b ? label(+b.dataset.n) : HINT; };
  sheet.addEventListener("pointerover", say); sheet.addEventListener("focusin", say);

  // The loupe holds a bigger copy of the whole sheet and slides it around.
  sheet.addEventListener("pointermove", (e) => {
    if (!fine.matches || e.pointerType === "touch") return;
    if (!copy) { copy = sheet.cloneNode(true); copy.inert = true; loupe.append(copy); copy.querySelectorAll("img").forEach((i) => (i.src = i.src.replace("-small", ""))); }
    const box = sheet.parentNode, r = sheet.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, R = loupe.offsetWidth / 2;
    copy.style.width = r.width + "px"; copy.style.transform = `translate(${R - x * ZOOM}px, ${R - y * ZOOM}px) scale(${ZOOM})`;
    loupe.style.transform = `translate(${e.clientX - box.getBoundingClientRect().left - R}px, ${e.clientY - box.getBoundingClientRect().top - R}px)`; loupe.classList.add("on");
  });
  sheet.addEventListener("pointerleave", () => loupe.classList.remove("on"));

  toggle.onclick = () => { const on = sheet.parentNode.classList.toggle("lit"); toggle.setAttribute("aria-pressed", on); };
  return { frames, label };
};
