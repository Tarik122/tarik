// The records. Each one is a small piece of music played live by the browser,
// so there are no sound files and nothing to license.
(() => {
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  // The instruments, plus the dust and wobble of a turntable.
  function band(ac, out) {
    const bus = ac.createGain(), tone = ac.createBiquadFilter(), squeeze = ac.createDynamicsCompressor();
    tone.type = "lowpass"; tone.frequency.value = 4600; squeeze.threshold.value = -18; squeeze.ratio.value = 3;
    bus.connect(tone); tone.connect(squeeze); squeeze.connect(out);

    const rate = ac.sampleRate;
    const buffer = (sec, fn) => { const b = ac.createBuffer(1, rate * sec, rate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = fn(i, d.length); return b; };
    const noise = buffer(2, () => Math.random() * 2 - 1);

    const room = ac.createConvolver(), wet = ac.createGain();
    room.buffer = buffer(2, (i, n) => (Math.random() * 2 - 1) * (1 - i / n) ** 3.2);
    wet.gain.value = 0.32; bus.connect(room); room.connect(wet); wet.connect(tone);

    // pitch, in cents, shared by every note: speed changes plus wow and flutter
    const pitch = ac.createConstantSource(), bend = ac.createGain(), live = [pitch];
    pitch.offset.value = 0; pitch.connect(bend); pitch.start();
    for (const [f, depth] of [[0.55, 6], [5.8, 1.6]]) {
      const o = ac.createOscillator(), a = ac.createGain();
      o.frequency.value = f; a.gain.value = depth; o.connect(a); a.connect(bend); o.start(); live.push(o);
    }

    const loop = (buf, chain, level, wave) => {
      const s = ac.createBufferSource(), a = ac.createGain(); s.buffer = buf; s.loop = true; a.gain.value = level;
      let node = s;
      for (const [type, f] of chain) { const q = ac.createBiquadFilter(); q.type = type; q.frequency.value = f; node.connect(q); node = q; }
      node.connect(a); a.connect(out); s.start(); live.push(s);
      if (wave) { const o = ac.createOscillator(), d = ac.createGain(); o.frequency.value = wave; d.gain.value = level * 0.7; o.connect(d); d.connect(a.gain); o.start(); live.push(o); }
    };
    let pop = 0;
    const dust = buffer(5, () => { if (Math.random() < 0.00016) pop = (Math.random() < 0.5 ? -1 : 1) * Math.random() ** 3; pop *= 0.72; return pop + (Math.random() * 2 - 1) * 0.004; });
    loop(dust, [["highpass", 500]], 0.42);

    const voice = (type, f, t, len, shape, detune = 0, to = bus) => {
      const o = ac.createOscillator(), a = ac.createGain();
      o.type = type; o.frequency.value = f; o.detune.value = detune; bend.connect(o.detune);
      a.gain.setValueAtTime(0, t); for (const [dt, v, exp] of shape) exp ? a.gain.exponentialRampToValueAtTime(v, t + dt) : a.gain.linearRampToValueAtTime(v, t + dt);
      o.connect(a); a.connect(to); o.start(t); o.stop(t + len); return o;
    };
    const hit = (type, f, t, len, level) => {
      const s = ac.createBufferSource(), q = ac.createBiquadFilter(), a = ac.createGain();
      s.buffer = noise; q.type = type; q.frequency.value = f; a.gain.setValueAtTime(level, t); a.gain.exponentialRampToValueAtTime(0.0001, t + len);
      s.connect(q); q.connect(a); a.connect(bus); s.start(t, Math.random()); s.stop(t + len);
    };

    return {
      pitch, bus,
      stop(t) { for (const n of live) n.stop(t); },
      keys(t, m, len, v = 0.1) {
        const f = hz(m), end = len + 0.5, mod = ac.createOscillator(), depth = ac.createGain();
        const o = voice("sine", f, t, end, [[0.012, v], [0.25, v * 0.6, 1], [len, v * 0.32, 1], [end, 0.0001, 1]]);
        mod.frequency.value = f * 2; bend.connect(mod.detune); depth.gain.setValueAtTime(f * 1.1, t); depth.gain.exponentialRampToValueAtTime(f * 0.12, t + 0.5);
        mod.connect(depth); depth.connect(o.frequency); mod.start(t); mod.stop(t + end);
      },
      bell(t, m, v = 0.08) {
        voice("sine", hz(m), t, 1.9, [[0.004, v], [1.8, 0.0001, 1]]);
        voice("sine", hz(m) * 4.02, t, 0.5, [[0.003, v * 0.22], [0.45, 0.0001, 1]]);
      },
      pad(t, m, len, v = 0.03) { for (const d of [-7, 6]) voice("triangle", hz(m), t, len + 1.6, [[len * 0.35, v], [len, v * 0.8], [len + 1.5, 0]], d); },
      bass(t, m, len, v = 0.2) { voice("sine", hz(m), t, len + 0.15, [[0.02, v], [len, v * 0.6], [len + 0.12, 0]]); voice("triangle", hz(m), t, len + 0.1, [[0.02, v * 0.2], [len, 0]]); },
      kick(t, v = 0.36) { const o = voice("sine", 105, t, 0.3, [[0.004, v], [0.26, 0.0001, 1]]); o.frequency.setValueAtTime(105, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.1); },
      snare(t, v = 0.1) { hit("bandpass", 1700, t, 0.16, v); },
      hat(t, v = 0.03) { hit("highpass", 6500, t, 0.05, v); },
      touchtone(t, a, b) { for (const f of [a, b]) voice("sine", f, t, 0.11, [[0.01, 0.018], [0.09, 0.018], [0.1, 0]]); },
      rain() { loop(noise, [["highpass", 900], ["lowpass", 5200]], 0.022); },
      waves() { loop(noise, [["lowpass", 520]], 0.055, 0.11); },
    };
  }

  // bar(b, t, beat, n): play bar number n, starting at time t.
  const RECORDS = [
    {
      id: "soup", title: "Soup Weather", note: "Slow and warm, with rain on it", bpm: 74, beats: 4, vinyl: "#262024", label: "#e9654b", ink: "#fff3df",
      begin: (b) => b.rain(),
      bar(b, t, beat, n) {
        const [root, ...ch] = [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 53, 57, 60, 64], [36, 55, 59, 62, 64]][n % 4], at = (x) => t + x * beat;
        ch.forEach((m, i) => { b.keys(at(0) + i * 0.018, m, beat * 1.3, 0.062); b.keys(at(1.66) + i * 0.012, m, beat * 1.7, 0.046); });
        b.bass(at(0), root, beat * 1.4); b.bass(at(1.66), root, beat * 0.5, 0.13); b.bass(at(2.66), root + (n % 2 ? 7 : 12), beat, 0.14);
        if (n > 1) {
          b.kick(at(0)); b.kick(at(2.33), 0.26); b.snare(at(1)); b.snare(at(3), 0.11);
          for (let i = 0; i < 4; i++) { b.hat(at(i), 0.03); b.hat(at(i + 0.66), 0.018); }
        }
        const A = [[[0.66, 76], [1, 72], [1.66, 69], [3, 67]], [[0, 71], [1.66, 67], [2.66, 64]], [[0.66, 72], [1, 69], [1.66, 65], [3, 64]], [[0, 67], [2, 64]]];
        const B = [[[0, 79], [0.66, 76], [2, 72]], [[0, 74], [1, 71], [2, 67]], [[0, 77], [0.66, 76], [1.66, 72], [3, 69]], [[0, 71], [1, 67], [3, 64]]];
        const part = [null, A, B, A][Math.floor(n / 4) % 4];
        if (part) for (const [x, m] of part[n % 4]) b.keys(at(x), m, beat * 0.8, 0.085);
      },
    },
    {
      id: "waltz", title: "Defrag Waltz", note: "A music box in three four", bpm: 108, beats: 3, vinyl: "#1f6f74", label: "#f4e9cf", ink: "#1f5e66",
      bar(b, t, beat, n) {
        const at = (x) => t + x * beat, i = n % 8;
        const [root, ...ch] = [[36, 60, 64, 67], [45, 60, 64, 69], [38, 57, 62, 65], [43, 59, 62, 65], [36, 60, 64, 67], [40, 56, 62, 64], [45, 57, 60, 64], [43, 59, 65, 67]][i];
        b.bass(at(0), root, beat * 0.9, 0.18);
        for (const x of [1, 2]) ch.forEach((m) => b.keys(at(x), m, beat * 0.4, 0.034));
        const tune = [[[0, 79], [2, 76]], [[0, 84], [1, 83], [2, 81]], [[0, 77], [2, 74]], [[0, 83], [1, 81], [2, 79]], [[0, 76], [1, 79], [2, 84]], [[0, 83], [2, 80]], [[0, 81], [1, 76], [2, 72]], [[0, 74], [1, 71], [2, 74]]];
        const high = [[[0, 88], [1, 86], [2, 84]], [[0, 81]], [[0, 86], [1, 84], [2, 81]], [[0, 79]], [[0, 84], [1, 88]], [[0, 86], [1, 83], [2, 80]], [[0, 81], [2, 84]], [[0, 83], [1, 79]]];
        const v = Math.floor(n / 8) % 3;
        for (const [x, m] of (v === 2 ? high : tune)[i]) b.bell(at(x), m, 0.095);
        if (v === 1) for (const x of [0.5, 1.5, 2.5]) b.bell(at(x), ch[Math.floor(x)] + 12, 0.028);
      },
    },
    {
      id: "dialup", title: "Dial-Up Lullaby", note: "For falling asleep while it connects", bpm: 60, beats: 4, vinyl: "#2f3f86", label: "#ffd667", ink: "#2b3873",
      bar(b, t, beat, n) {
        const at = (x) => t + x * beat;
        if (n === 0) return [[697, 1209], [852, 1336], [770, 1209], [697, 1477], [941, 1336], [770, 1336], [852, 1477]].forEach(([p, q], i) => b.touchtone(at(0.4 + i * 0.28), p, q));
        const ch = [[38, 57, 61, 66, 69], [35, 57, 62, 66, 69], [31, 55, 59, 62, 66], [33, 57, 62, 64, 69]][(n - 1) % 4];
        ch.slice(1).forEach((m) => b.pad(at(0), m, beat * 4, 0.017)); b.bass(at(0), ch[0], beat * 3.4, 0.13);
        [1, 2, 3, 4, 3, 2, 3, 1].forEach((k, i) => b.bell(at(i / 2), ch[k] + (i % 4 === 3 ? 12 : 0), i % 2 ? 0.045 : 0.062));
        if (Math.floor((n - 1) / 4) % 2) { const m = [[78, 76], [74], [71, 74], [76]][(n - 1) % 4]; m.forEach((q, i) => b.keys(at(i * 2), q, beat * 1.8, 0.055)); }
      },
    },
    {
      id: "boat", title: "Slow Boat Home", note: "Mostly water", bpm: 52, beats: 4, vinyl: "#2c2522", label: "#8fc0b0", ink: "#1d4644",
      begin: (b) => b.waves(),
      bar(b, t, beat, n) {
        const at = (x) => t + x * beat, ch = [[39, 58, 62, 67, 70], [36, 58, 63, 67, 70], [32, 56, 60, 63, 67], [34, 56, 60, 65, 70]][n % 4];
        ch.slice(1).forEach((m) => b.pad(at(0), m, beat * 4, 0.026)); b.bass(at(0), ch[0] + 12, beat * 3, 0.12);
        const tune = [[[1, 75], [2.5, 74]], [[0, 70], [2, 67]], [[1, 72], [2, 70], [3, 67]], [[0.5, 65]], [[0, 79], [1.5, 77], [3, 74]], [[1, 75]], [[0, 72], [2, 75]], [[1, 74], [2, 70]]];
        if (n > 0) for (const [x, m] of tune[(n - 1) % 8]) b.keys(at(x), m, beat * 1.4, 0.088);
        if (n % 2) b.bell(at(3.5), ch[4] + 12, 0.03);
      },
    },
  ];

  const SIDE = 180; // seconds until the arm lifts itself
  let ac, master, now = null, level = 0.7, fast = false;

  const Player = {
    RECORDS, SIDE, band,
    get playing() { return !!now; },
    get elapsed() { return now ? Math.max(0, ac.currentTime - now.t0) : 0; },
    start(rec, delay = 0) {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); master = ac.createGain(); master.connect(ac.destination); }
      ac.resume(); Player.volume(level); Player.stop();
      const out = ac.createGain(), t0 = ac.currentTime + delay; out.connect(master);
      out.gain.setValueAtTime(0, ac.currentTime); out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(1, t0 + 0.25);
      const b = band(ac, out), me = (now = { rec, b, out, t0, next: t0 + 0.7, n: 0 });
      b.pitch.offset.value = fast ? 520 : 0; rec.begin?.(b);
      const fill = () => { while (me.next < ac.currentTime + 1.6) { const beat = 60 / rec.bpm / (fast ? 1.35 : 1); rec.bar(b, me.next, beat, me.n++); me.next += beat * rec.beats; } };
      fill(); me.timer = setInterval(fill, 200);
    },
    // let the platter wind down
    stop() {
      if (!now) return;
      const { b, out, timer } = now, t = ac.currentTime; now = null; clearInterval(timer);
      b.pitch.offset.cancelScheduledValues(t); b.pitch.offset.setValueAtTime(b.pitch.offset.value, t); b.pitch.offset.linearRampToValueAtTime(-2600, t + 1);
      out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(out.gain.value, t); out.gain.linearRampToValueAtTime(0, t + 0.9);
      b.stop(t + 1.1); setTimeout(() => out.disconnect(), 1300);
    },
    speed(is45) { fast = is45; now?.b.pitch.offset.setTargetAtTime(fast ? 520 : 0, ac.currentTime, 0.12); },
    volume(v) { level = v; master?.gain.setTargetAtTime(v * v * 1.5, ac.currentTime, 0.02); },
  };
  window.Player = Player;
})();
