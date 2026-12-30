// The media player.
window.Video = (box, onplay) => {
  const $ = (s) => box.querySelector(s), video = $("video"), seek = $(".seek"), volume = $(".volume"), state = $(".state"), time = $(".time");
  const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(Math.floor(s % 60)).padStart(2, "0")}`, LENGTH = +video.dataset.length, length = () => (Number.isFinite(video.duration) ? video.duration : LENGTH);
  let held = false;
  const tell = (t) => (state.textContent = t);
  const tick = () => { const t = `${clock(video.currentTime)} / ${clock(length())}`; time.textContent = t; if (!held) seek.value = (video.currentTime / length()) * 1000; seek.setAttribute("aria-valuetext", t); };
  const play = () => video.play().catch((e) => e.name === "NotAllowedError" && tell("Click Play to start")), toggle = () => (video.paused ? play() : video.pause());
  const stop = () => { video.pause(); if (video.readyState) video.currentTime = 0; tell("Stopped"); tick(); };
  const by = (d) => { if (video.readyState) video.currentTime = Math.max(0, Math.min(length() - 0.2, video.currentTime + d)); };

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
  volume.value = 80; video.volume = 0.8; tick();
  return { stop, pause: () => video.pause() };
};
