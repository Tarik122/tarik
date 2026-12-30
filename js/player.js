// The turntable. Deck(box, songs, onChange) builds one inside `box` and plays 30-second previews from Apple Music.
{
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  // Angle of the tonearm that puts the needle r units from the spindle (the spindle and the pivot are 270 units apart, the arm is 252 long).
  const at = (r) => 66.66 - (Math.acos((136457 - r * r) / 136080) * 180) / Math.PI;
  const REST = 2, START = at(99), END = at(64);
  let n = 0;

  window.Deck = (box, songs, onChange = () => {}) => {
    const id = `tube${++n}`;
    box.classList.add("deck");
    box.innerHTML = `
      <button type="button" class="platter" aria-label="Start or stop the record"><span class="single"><span class="disc"><span></span><span></span></span></span><span class="pin"></span></button>
      <svg class="tonearm" viewBox="0 0 560 400" aria-hidden="true">
        <defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="444" x2="452"><stop offset="0" stop-color="#777b7e"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#6b6f72"/></linearGradient></defs>
        <circle cx="452" cy="97" r="44" opacity=".25"/><circle cx="448" cy="92" r="44" fill="#d4d6d8" stroke="#5d6164"/><circle cx="448" cy="92" r="31" fill="#b4b8ba" stroke="#7d8184"/>
        <path d="M466 300h13v24h-13z" fill="#222"/>
        <g transform="translate(5 7)" opacity=".28"><path class="swing" d="M448 40V306l-3 34" fill="none" stroke="#000" stroke-width="8"/></g>
        <g class="swing">
          <path d="M437 20h22v36h-22z" fill="#2b2b2b"/><path d="M439 22h4v32h-4z" fill="#6d6d6d"/>
          <path d="M448 50V306" stroke="url(#${id})" stroke-width="7"/><path d="M448 303l-2 14" stroke="#c9ccce" stroke-width="8"/>
          <path d="M437 313l17 3-5 31-13-2z" fill="#161616"/><path d="M454 325l12-4" stroke="#161616" stroke-width="3"/><path d="M440 320l9 1.6" stroke="#8a8a8a" stroke-width="2"/>
        </g>
        <circle cx="448" cy="92" r="15" fill="#3a3a3a"/><circle cx="448" cy="92" r="6" fill="#8b8f92"/>
      </svg>
      <button type="button" class="key go">Start</button>
      <button type="button" class="key rpm r33" aria-pressed="false" aria-label="33 rpm">33</button>
      <button type="button" class="key rpm r45" aria-pressed="true" aria-label="45 rpm">45</button>
      <label class="pitch"><input type="range" min="-8" max="8" step="0.5" value="0" aria-label="Pitch">Pitch</label>`;

    const $ = (s) => box.querySelector(s), single = $(".single"), disc = $(".disc"), pitch = $(".pitch input"), audio = new Audio();
    const turn = disc.animate([{ transform: "rotate(0)" }, { transform: "rotate(360deg)" }], { duration: 1333, iterations: Infinity }); turn.pause();
    let i = 0, state = "stopped", rpm = 1, fading = 0;
    audio.preload = "none"; audio.volume = 0.8; audio.preservesPitch = audio.webkitPreservesPitch = false;

    const speed = () => rpm * (1 + pitch.value / 100);
    const arm = (a) => box.style.setProperty("--a", a.toFixed(2) + "deg");
    const label = () => { const s = songs[i]; disc.style.setProperty("--c", s.colour); disc.style.setProperty("--k", s.ink); disc.children[0].textContent = s.title; disc.children[1].textContent = s.artist; };
    const tell = (s) => { state = s; const on = s === "playing" || s === "loading"; $(".go").textContent = on ? "Stop" : "Start"; $(".go").setAttribute("aria-pressed", on); onChange({ state, song: songs[i], i }); };

    function drop() {
      clearInterval(fading); const s = songs[i];
      arm(START); if (!calm.matches) { turn.playbackRate = speed(); turn.play(); }
      if (!s.preview) { tell("missing"); return setTimeout(() => state === "missing" && rest(), 1500); }
      if (audio.src !== s.preview) audio.src = s.preview; audio.currentTime = 0; audio.playbackRate = audio.defaultPlaybackRate = speed();
      tell("loading");
      audio.play().then(() => state === "loading" && tell("playing")).catch((e) => { if (e.name !== "AbortError") { rest(); tell("blocked"); } });
    }
    function rest() { arm(REST); turn.pause(); audio.pause(); }
    // Stopping lets the platter wind down, so the song sinks with it.
    function lift(now) {
      clearInterval(fading); tell("stopped"); arm(REST);
      if (now || calm.matches || audio.paused) return rest();
      let v = speed(); fading = setInterval(() => { v *= 0.82; if (v < 0.2) { clearInterval(fading); return rest(); } audio.playbackRate = v; turn.playbackRate = v; }, 45);
    }
    const busy = () => state === "playing" || state === "loading";
    function play(k) {
      if (k === i && busy()) return lift();
      if (k === i) return drop();
      clearInterval(fading); audio.pause(); i = k;
      // Load the new song inside the click, or the browser may refuse to play it.
      single.classList.add("out"); drop(); setTimeout(() => { label(); single.classList.remove("out"); }, calm.matches ? 0 : 260);
    }
    const toggle = () => (busy() ? lift() : drop());

    $(".platter").onclick = $(".go").onclick = toggle;
    const set = (v) => { rpm = v; $(".r33").setAttribute("aria-pressed", v !== 1); $(".r45").setAttribute("aria-pressed", v === 1); pace(); };
    const pace = () => { if (busy()) { audio.playbackRate = speed(); turn.playbackRate = speed(); } };
    $(".r33").onclick = () => set(33.33 / 45); $(".r45").onclick = () => set(1); pitch.oninput = pace; pitch.ondblclick = () => { pitch.value = 0; pace(); };
    audio.ontimeupdate = () => state === "playing" && audio.duration && arm(START + (END - START) * Math.min(1, audio.currentTime / audio.duration));
    audio.onended = () => lift(true);

    label(); arm(REST);
    return { play, toggle, stop: () => busy() && lift(), get playing() { return busy(); } };
  };
}
