// The media player.
window.Video = (box, clips, rich, onplay) => {
  const $ = (s) => box.querySelector(s), video = $("video"), seek = $(".seek"), volume = $(".volume"), state = $(".state"), time = $(".time");
  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`, length = () => (Number.isFinite(video.duration) ? video.duration : clips[now].length);
  let held = false, now = -1;
  const tell = (t) => (state.textContent = t);
  const tick = () => { const t = `${clock(video.currentTime)} / ${clock(length())}`; time.textContent = t; if (!held) seek.value = (video.currentTime / length()) * 1000; seek.setAttribute("aria-valuetext", t); };
  const play = () => video.play().catch((e) => e.name === "NotAllowedError" && tell("Click Play to start")), toggle = () => (video.paused ? play() : video.pause());
  const stop = () => { video.pause(); if (video.readyState) video.currentTime = 0; tell("Stopped"); tick(); };
  const by = (d) => { if (video.readyState) video.currentTime = Math.max(0, Math.min(length() - 0.2, video.currentTime + d)); };

  // Changing clips also changes the shape of the window, which then has to stay on the screen.
  const rows = clips.map((c, i) => {
    const b = document.createElement("button"), li = document.createElement("li"), part = (tag, text, lang) => { const n = document.createElement(tag); n.textContent = text; if (lang) n.lang = lang; return n; };
    b.type = "button"; b.append(part("b", c.title, c.lang), part("small", c.artist), part("time", clock(c.length))); b.onclick = () => { set(i); play(); }; li.append(b); $(".clips").append(li); return b;
  });
  const set = (i) => {
    if (i === now) return; const c = clips[(now = i)], from = box.offsetWidth;
    video.pause(); video.poster = `video/${c.id}.jpg`; video.src = `video/${c.id}.mp4`; box.classList.toggle("tall", c.size[1] > c.size[0]); video.style.aspectRatio = c.size.join(" / ");
    rows.forEach((b, j) => b.setAttribute("aria-pressed", j === i)); $(".credit").replaceChildren(rich(c.credit)); tell("Stopped"); seek.value = 0; tick();
    if (from && box.style.left) { const desk = box.offsetParent, keep = (v, most) => Math.max(8, Math.min(v, most - 8)) + "px"; box.style.left = keep(box.offsetLeft + (from - box.offsetWidth) / 2, desk.clientWidth - box.offsetWidth); box.style.top = keep(box.offsetTop, desk.clientHeight - box.offsetHeight); }
  };

  $(".play").onclick = toggle; video.onclick = toggle; $(".stop").onclick = stop; $(".back").onclick = () => by(-10); $(".on").onclick = () => by(10);
  $(".mute").onclick = () => (video.muted = !video.muted); volume.oninput = () => { video.volume = volume.value / 100; video.muted = false; };
  $(".full").onclick = () => (video.requestFullscreen ? video.requestFullscreen() : video.webkitEnterFullscreen?.());
  seek.oninput = () => { held = true; if (video.readyState) video.currentTime = (seek.value / 1000) * length(); }; seek.onchange = () => (held = false);
  box.addEventListener("keydown", (e) => { if (e.key === " " && !e.target.closest("button, input, a")) { e.preventDefault(); toggle(); } });

  video.onplay = () => { onplay(); $(".play").setAttribute("aria-label", "Pause"); $(".play").classList.add("going"); };
  video.onpause = () => { $(".play").setAttribute("aria-label", "Play"); $(".play").classList.remove("going"); tell(video.currentTime < 0.05 ? "Stopped" : "Paused"); };
  video.onwaiting = () => tell("Loading"); video.onplaying = () => tell("Playing"); video.ontimeupdate = video.onloadedmetadata = tick; video.onended = stop;
  video.onvolumechange = () => $(".mute").setAttribute("aria-pressed", video.muted);
  video.onerror = () => tell("The video couldn't load");
  volume.value = 80; video.volume = 0.8; set(0);
  return { stop, pause: () => video.pause(), pick: (id) => { const i = clips.findIndex((c) => c.id === id); if (i >= 0) set(i); return i >= 0; } };
};
