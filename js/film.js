// The contact sheet: four strips of film, a loupe, and a switch that shows the negatives.
window.Film = (SITE, show) => {
  const sheet = document.querySelector(".sheet"), loupe = document.querySelector(".loupe"), name = document.querySelector("#film-name"), toggle = document.querySelector("#negatives");
  const fine = matchMedia("(hover: hover) and (pointer: fine)"), by = (n) => SITE.photos.find((p) => p.n === n), ZOOM = 2.4;

  // Upright photos sit on upright strips, so nothing has to be turned sideways. 0 is an unexposed frame.
  const STRIPS = [["a", "KENTMERE 100", [1, 2, 7]], ["b", "ILFORD HP5 PLUS", [3, 5]], ["c", "KENTMERE 100", [4, 6]], ["d", "ILFORD HP5 PLUS", [8, 9]]];
  const strip = ([id, stock, frames]) => `<div class="strip ${id} ${id < "c" ? "up" : "along"}" style="--n:${frames.length}"><i class="holes"></i><i class="holes"></i><b>${stock}</b>${frames.map((n) => { const p = by(n); return `<button type="button" data-n="${n}" aria-label="${p.title}"><img src="photos/${n}-small.jpg" alt=""></button><u>${n}</u>`; }).join("")}</div>`;
  sheet.innerHTML = STRIPS.map(strip).join("") + `<div class="sticker"><p>Chasing Deadlines</p><p>Olympus OM-2, Zuiko 50mm f/1.4</p><p>Druga gimnazija Sarajevo, 2025</p></div>`;
  sheet.querySelectorAll(".strip").forEach((s) => s.querySelectorAll("button").forEach((b, i) => { b.style.setProperty("--i", i); b.nextElementSibling.style.setProperty("--i", i); }));

  sheet.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.n, b); });
  const say = (e) => { const b = e.target.closest?.("button"); name.textContent = b ? `${b.dataset.n}. ${by(+b.dataset.n).title}` : "Click a frame to see it large"; };
  sheet.addEventListener("pointerover", say); sheet.addEventListener("focusin", say);

  // The loupe holds a bigger copy of the whole sheet and slides it around.
  let copy;
  sheet.addEventListener("pointermove", (e) => {
    if (!fine.matches || e.pointerType === "touch") return;
    if (!copy) { copy = sheet.cloneNode(true); copy.inert = true; loupe.append(copy); copy.querySelectorAll("img").forEach((i) => (i.src = i.src.replace("-small", ""))); }
    const box = sheet.parentNode, r = sheet.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, R = loupe.offsetWidth / 2;
    copy.style.width = r.width + "px"; copy.style.transform = `translate(${R - x * ZOOM}px, ${R - y * ZOOM}px) scale(${ZOOM})`;
    loupe.style.transform = `translate(${e.clientX - box.getBoundingClientRect().left - R}px, ${e.clientY - box.getBoundingClientRect().top - R}px)`; loupe.classList.add("on");
  });
  sheet.addEventListener("pointerleave", () => loupe.classList.remove("on"));

  toggle.onclick = () => { const on = sheet.parentNode.classList.toggle("lit"); toggle.setAttribute("aria-pressed", on); };
};
