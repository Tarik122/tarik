// The light table: draws the frames, turns them into negatives, moves the loupe.
(() => {
  const W = 360, H = 240, T = Math.PI * 2;

  function kit(x) {
    const k = {
      x,
      grad(stops, x0 = 0, y0 = 0, x1 = 0, y1 = H) { const g = x.createLinearGradient(x0, y0, x1, y1); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; },
      glow(cx, cy, r, c, a = 1) { const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, c); g.addColorStop(1, c + "00"); x.globalAlpha = a; x.fillStyle = g; x.fillRect(cx - r, cy - r, r * 2, r * 2); x.globalAlpha = 1; },
      box(a, b, w, h, c, r = 0) { x.fillStyle = c; x.beginPath(); x.roundRect(a, b, w, h, r); x.fill(); },
      dot(a, b, r, c, ry = r) { x.fillStyle = c; x.beginPath(); x.ellipse(a, b, r, ry, 0, 0, T); x.fill(); },
      poly(pts, c) { x.fillStyle = c; x.beginPath(); pts.forEach((p, i) => (i ? x.lineTo(...p) : x.moveTo(...p))); x.fill(); },
      path(d, c, w) { const p = new Path2D(d); if (w) { x.strokeStyle = c; x.lineWidth = w; x.lineCap = x.lineJoin = "round"; x.stroke(p); } else { x.fillStyle = c; x.fill(p); } },
      hill(y, amp, f, p, c) { x.fillStyle = c; x.beginPath(); x.moveTo(0, H); for (let i = 0; i <= W; i += 4) x.lineTo(i, y + Math.sin(i * f + p) * amp); x.lineTo(W, H); x.fill(); },
      rnd(n) { const v = Math.sin(n * 91.7 + 3.1) * 43758.5453; return v - Math.floor(v); },
    };
    return k;
  }

  const SCENES = {
    window({ x, grad, box, dot, glow, path, rnd }) {
      box(0, 0, W, H, "#5b4238"); box(46, 14, 268, 176, "#e9dcc4", 3); box(58, 26, 244, 154, grad(["#4f6d86", "#8ea6ad", "#c3beaa"], 0, 26, 0, 180));
      x.save(); x.beginPath(); x.rect(58, 26, 244, 154); x.clip();
      for (let i = 0; i < 9; i++) dot(70 + i * 30, 170 - rnd(i) * 22, 26, ["#3f5f62", "#4c6f69", "#365458"][i % 3], 40);
      for (const [a, b, r, c] of [[110, 120, 13, "#ffd58a"], [146, 132, 9, "#ffb27a"], [226, 116, 15, "#ffe2a4"], [262, 134, 10, "#ff9e7c"]]) dot(a, b, r, c + "aa");
      for (let i = 0; i < 90; i++) { const a = 58 + rnd(i) * 244, b = 26 + rnd(i + 300) * 154, r = 1 + rnd(i + 7) * 2.6; dot(a, b, r, "#ffffff55", r * 1.2); if (i % 6 === 0) path(`M${a} ${b}v-${10 + rnd(i + 5) * 34}`, "#ffffff3a", 1.6); }
      x.restore();
      box(176, 26, 8, 154, "#e9dcc4"); box(58, 96, 244, 7, "#e9dcc4"); box(30, 188, 300, 14, "#f6ecd8", 2); box(30, 202, 300, 6, "#a78f74");
      glow(250, 180, 90, "#ffcf87", 0.35);
      path("M206 140h50v36c0 10-6 14-14 14h-22c-8 0-14-4-14-14z", "#d9573f"); path("M206 140h13v50c-8-1-13-5-13-14z", "#ef7a5e"); path("M256 149c18-3 20 25 0 25", "#d9573f", 6); dot(231, 140, 25, "#5a2d22", 5);
      path("M222 128c-8-10 7-14 0-27M238 130c-8-11 7-15 1-30", "#ffffff88", 4);
      box(82, 150, 44, 40, "#c98b5e", 4); box(78, 146, 52, 9, "#dba377", 2);
      for (const [a, b, c] of [["M104 146c-6-30-28-34-34-28 6 18 20 26 34 28", 0, "#5f8f5a"], ["M104 146c0-36 20-48 30-44 2 22-12 38-30 44", 0, "#77a869"], ["M104 146c-10-34-4-56 4-62 12 18 8 44-4 62", 0, "#8dbb77"]]) path(a, c);
    },
    cabin({ x, grad, box, dot, glow, poly, hill, path }) {
      box(0, 0, W, H, grad(["#3f4f8f", "#a5689a", "#f39a7e", "#ffd08c"], 0, 0, 0, 170));
      dot(96, 120, 24, "#fff0c8"); glow(96, 120, 120, "#ffe2a0", 0.8);
      hill(130, 14, 0.018, 1, "#8d5f86"); hill(152, 10, 0.024, 3, "#56466f"); hill(172, 8, 0.02, 0.5, "#37405c");
      poly([[196, 176], [196, 134], [286, 134], [286, 176]], "#4b2c35"); poly([[186, 138], [208, 108], [274, 108], [296, 138]], "#2b2033"); box(256, 94, 12, 26, "#4b2c35");
      path("M262 90c-12-14 10-20 0-36s14-20 4-40", "#ffd9c0aa", 9);
      glow(240, 156, 80, "#ffc65a", 0.6); box(208, 144, 20, 18, "#ffe08a"); box(254, 144, 20, 18, "#ffe08a"); box(217, 144, 2, 18, "#4b2c35"); box(263, 144, 2, 18, "#4b2c35"); box(234, 146, 14, 30, "#2b2033");
      for (const [a, h] of [[24, 96], [52, 70], [312, 110], [340, 82], [166, 52]]) for (let i = 0; i < 5; i++) poly([[a, 184 - h + i * h * 0.14], [a - 7 - i * 4, 184 - h + h * 0.3 + i * h * 0.16], [a + 7 + i * 4, 184 - h + h * 0.3 + i * h * 0.16]], "#1f2b45");
      hill(188, 5, 0.03, 0, "#1b2338");
    },
    cat({ grad, box, dot, glow, poly, path }) {
      box(0, 0, W, H, "#7fa09a"); box(0, 0, W, 150, grad(["#94b3a8", "#7fa09a"])); poly([[70, 0], [230, 0], [330, 150], [170, 150]], "#f8e7b0aa"); poly([[146, 0], [156, 0], [256, 150], [246, 150]], "#8dada2");
      box(0, 196, W, 44, "#a5704f"); box(0, 196, W, 5, "#cf9a72");
      for (let i = 0; i < 9; i++) { box(46 + i * 30, 120, 25, 82, grad(["#fffaf0", "#cfc5b2"], 46 + i * 30, 0, 71 + i * 30, 0), 9); } box(40, 114, 280, 10, "#f3ebdb", 4);
      dot(196, 96, 72, "#e2924a", 27); dot(196, 90, 66, "#f2ab62", 21); for (let i = 0; i < 5; i++) path(`M${176 + i * 18} 71c5 7 5 14 2 22`, "#c4712f", 6);
      dot(122, 88, 27, "#f2ab62", 23); poly([[100, 76], [101, 52], [118, 66]], "#f2ab62"); poly([[128, 66], [144, 52], [146, 78]], "#f2ab62"); poly([[105, 70], [106, 60], [114, 67]], "#e88d7f"); poly([[132, 67], [140, 60], [141, 71]], "#e88d7f");
      path("M107 88c4 4 9 4 12 0M127 88c4 4 9 4 12 0", "#4a2a2c", 2.4); dot(123, 95, 3, "#d86f68", 2.2); path("M123 97c-1 5-7 5-9 2M123 97c1 5 7 5 9 2", "#4a2a2c", 1.6); path("M100 94l-18-3M100 99l-17 4M146 94l18-3M146 99l17 4", "#ffffffaa", 1.2);
      path("M262 98c24 6 26 40 14 62", "#e2924a", 13); path("M274 146c1 6 1 10 0 14", "#fff1da", 12); dot(142, 116, 15, "#fff1da", 7); glow(210, 40, 160, "#ffe9a8", 0.45);
    },
    train({ grad, box, dot, hill, path, rnd, glow }) {
      box(0, 0, W, H, grad(["#7fb2c9", "#c5dcd2", "#f7e8bf"], 0, 0, 0, 130)); for (const [a, b, s] of [[70, 42, 1], [250, 30, 1.3], [320, 66, 0.8]]) { dot(a, b, 34 * s, "#ffffffcc", 9 * s); dot(a - 12 * s, b - 7 * s, 15 * s, "#ffffffcc", 11 * s); dot(a + 12 * s, b - 5 * s, 13 * s, "#ffffffcc", 9 * s); }
      hill(104, 13, 0.02, 0.2, "#93b7a4"); hill(122, 9, 0.026, 2, "#719f7c"); hill(142, 5, 0.03, 4, "#d8b04f");
      for (let i = 0; i < 120; i++) box(rnd(i) * W, 148 + rnd(i + 200) * 90, 2, 7, ["#e8c566", "#c29436", "#f1d78a"][i % 3]);
      box(0, 172, W, 7, "#6a5648"); for (let i = 0; i < 30; i++) box(i * 13, 177, 8, 5, "#4b3b33");
      box(20, 128, 96, 40, "#c9473a", 5); box(122, 128, 96, 40, "#c9473a", 5); path("M224 168v-40h62c22 0 34 18 38 40z", "#c9473a"); for (const a of [20, 122]) box(a, 150, 96, 6, "#fff0d2"); path("M224 150h94l3 6h-97z", "#fff0d2");
      for (let i = 0; i < 4; i++) for (const a of [27, 129]) box(a + i * 22, 134, 16, 13, "#ffe9a6", 2); for (let i = 0; i < 2; i++) box(231 + i * 22, 134, 16, 13, "#ffe9a6", 2); path("M280 134h10c10 0 16 7 19 13h-29z", "#bfe0e4");
      for (const a of [36, 58, 84, 104, 138, 160, 186, 206, 240, 262, 292]) dot(a, 170, 6, "#2d2624"); glow(320, 164, 50, "#fff2b8", 0.8);
      for (let i = 0; i < 24; i++) { const a = rnd(i + 60) * W, b = 200 + rnd(i + 90) * 34; path(`M${a} ${b + 10}V${b}`, "#6c8a4a", 2); dot(a, b, 4.5, i % 3 ? "#d8503c" : "#fff3dc"); }
    },
    lighthouse({ grad, box, dot, poly, path, glow }) {
      box(0, 0, W, H, grad(["#26365f", "#5c6fa0", "#d99aa0", "#f6c79a"], 0, 0, 0, 156)); poly([[250, 62], [0, 10], [0, 74]], "#fff0b444"); poly([[250, 62], [360, 34], [360, 92]], "#fff0b444");
      box(0, 152, W, 88, grad(["#c98a94", "#43618c", "#1f3355"], 0, 152, 0, 240)); for (let i = 0; i < 26; i++) box((i * 67) % W, 158 + i * 3, 26 + (i % 5) * 12, 1.6, i % 3 ? "#ffe0c266" : "#1f335588");
      poly([[236, 152], [240, 78], [262, 78], [266, 152]], "#f7efe0"); poly([[238, 128], [239, 108], [263, 108], [264, 128]], "#d14b3d"); poly([[253, 78], [262, 78], [266, 152], [256, 152]], "#00000022");
      box(235, 74, 32, 6, "#33293a"); box(241, 56, 20, 18, "#fff3b8"); poly([[237, 57], [251, 42], [265, 57]], "#d14b3d"); glow(251, 64, 60, "#fff0b0", 0.9); box(249, 56, 2, 18, "#33293a");
      poly([[186, 160], [206, 148], [300, 148], [334, 160], [344, 168], [180, 168]], "#3b3346"); box(0, 176, 206, 8, "#3a2c33"); for (let i = 0; i < 9; i++) box(6 + i * 24, 180, 5, 44, "#3a2c33");
      path("M150 176v-19M150 160c-9 1-9 12-8 16M150 160c8 1 8 9 14 9", "#2a2028", 5); dot(150, 151, 5.5, "#2a2028"); path("M162 168l34-20 6 46", "#2a2028", 1.4);
    },
    oranges({ x, grad, box, dot, path, poly }) {
      box(0, 0, W, 150, grad(["#e9c9ae", "#d6a88d"], 0, 0, W, 0)); poly([[0, 0], [130, 0], [230, 150], [60, 150]], "#fff0d688"); box(0, 146, W, 94, grad(["#6f9aa2", "#4f7a86"], 0, 146, 0, 240));
      for (let i = -4; i < 14; i++) poly([[i * 34, 146], [i * 34 + 12, 146], [i * 46 - 60, 240], [i * 46 - 78, 240]], "#ffffff24"); for (let i = 0; i < 4; i++) box(0, 154 + i * i * 7 + i * 6, W, 4 + i * 2, "#ffffff24");
      for (const [a, b, r] of [[140, 150, 40], [214, 158, 37], [176, 186, 35]]) {
        dot(a + 26, b + r * 0.86, r * 1.15, "#1f3a4466", 9); dot(a, b, r, "#d96a1c"); x.save(); x.beginPath(); x.arc(a, b, r, 0, T); x.clip(); dot(a - 7, b - 6, r, "#f08a2c"); dot(a - 13, b - 13, r * 0.7, "#fba849"); dot(a - 16, b - 18, r * 0.28, "#ffd18a"); x.restore();
        dot(a + 2, b - r * 0.72, 3, "#6d5a1f"); }
      path("M142 121c4-20 24-34 46-30-4 20-24 32-46 30", "#5f8f4a"); path("M142 121c14-8 28-18 46-30", "#3f6b35", 2);
      path("M256 206l74-18 4 8-70 22z", "#e4e0d6"); path("M256 206l-34 9 3 8 39-5z", "#6a3f2c");
    },
    rooftops({ grad, box, dot, poly, path, glow, rnd }) {
      box(0, 0, W, H, grad(["#101a3c", "#27356b", "#6b5590"])); for (let i = 0; i < 70; i++) dot(rnd(i) * W, rnd(i + 90) * 130, 0.6 + rnd(i + 4) * 0.9, "#fff6d8");
      glow(84, 54, 70, "#fff2c0", 0.5); dot(84, 54, 24, "#fff6d8"); dot(76, 48, 5, "#e6d9b4"); dot(93, 61, 7, "#e6d9b4"); dot(90, 44, 3, "#e6d9b4");
      const row = (list, wall, roof, lit) => list.forEach(([a, w, h], n) => { box(a, H - h, w, h, wall); poly([[a - 5, H - h], [a + w * 0.2, H - h - 17], [a + w * 0.8, H - h - 17], [a + w + 5, H - h]], roof); for (let i = 0; i < Math.floor(w / 20); i++) for (let j = 0; j < Math.floor(h / 28); j++) box(a + 8 + i * 20, H - h + 10 + j * 28, 10, 14, rnd(n * 9 + i * 3 + j * 5 + 2) > 0.45 ? lit : "#1c2348", 1); });
      row([[-6, 70, 104], [70, 60, 124], [138, 84, 98], [230, 62, 134], [300, 70, 108]], "#33396b", "#232a55", "#e9a860");
      row([[-14, 92, 60], [84, 80, 78], [172, 96, 52], [276, 92, 74]], "#1d2145", "#141833", "#ffd36e");
      path("M118 145v-36M104 113h28M108 120h20M112 127h12M322 149v-30M308 122h28M312 129h20", "#0d1128", 2); box(244, 88, 12, 22, "#232a55"); path("M250 82c-9-10 8-14 0-28", "#c8c2e088", 6);
      dot(212, 164, 13, "#0d1128", 9); dot(200, 157, 7, "#0d1128"); poly([[194, 154], [195, 145], [200, 151]], "#0d1128"); poly([[201, 151], [206, 145], [206, 155]], "#0d1128"); path("M224 166c12 0 8-14 15-15", "#0d1128", 3);
    },
    bicycle({ x, grad, box, dot, path, rnd }) {
      box(0, 0, W, H, grad(["#e58f7a", "#d4705f"], 0, 0, W, 60)); for (let j = 0; j < 12; j++) for (let i = 0; i < 10; i++) if (rnd(i * 13 + j * 7) > 0.62) box(i * 40 - (j % 2) * 20, j * 16, 37, 13, "#ffffff16", 1);
      box(226, 0, 104, 128, "#fff1da", 2); box(234, 0, 88, 120, "#5f8f97"); box(275, 0, 6, 120, "#fff1da"); box(234, 58, 88, 5, "#fff1da"); box(222, 126, 112, 9, "#fff1da"); box(232, 108, 92, 20, "#8a4a3a", 2); for (let i = 0; i < 15; i++) dot(236 + i * 6, 104 - rnd(i) * 12, 7, ["#5f8f4a", "#77a85c", "#f7d56a", "#fff3dc"][i % 4]);
      box(0, 196, W, 44, "#b9a894"); box(0, 196, W, 4, "#8c7a68"); for (let i = 0; i < 6; i++) path(`M${i * 70} 240l22-44`, "#9a8975", 2); dot(150, 214, 118, "#5a483c55", 6);
      const wheel = (a) => { x.strokeStyle = "#2b2624"; x.lineWidth = 5; x.beginPath(); x.arc(a, 172, 41, 0, T); x.stroke(); x.lineWidth = 0.8; x.strokeStyle = "#f6ece0"; for (let i = 0; i < 16; i++) { x.beginPath(); x.moveTo(a, 172); x.lineTo(a + Math.cos((i * T) / 16) * 39, 172 + Math.sin((i * T) / 16) * 39); x.stroke(); } dot(a, 172, 4, "#2b2624"); };
      wheel(82); wheel(212); path("M82 172l34-62h70l-40 62zM116 110l30 62M186 110l26 62M186 110l-6-20", "#23727a", 6); path("M180 90h-14M180 90c14-4 22 2 18 12", "#2b2624", 5); path("M116 110l-5-13", "#2b2624", 4); path("M98 96h28", "#7a4632", 8); dot(146, 172, 9, "#2b2624"); path("M146 172l12 17M152 190h13", "#2b2624", 4);
      box(186, 112, 38, 26, "#d9ab6a", 4); for (let i = 0; i < 6; i++) path(`M${190 + i * 6} 114v22`, "#a87a3f", 1.6); dot(196, 110, 9, "#f7d56a"); dot(208, 107, 10, "#fff3dc"); dot(217, 111, 7, "#e9654b");
    },
  };

  let noise;
  function grain() {
    if (noise) return noise;
    noise = document.createElement("canvas"); noise.width = W; noise.height = H;
    const x = noise.getContext("2d"), d = x.createImageData(W, H);
    for (let i = 0; i < d.data.length; i += 4) { d.data[i] = d.data[i + 1] = d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); return noise;
  }

  // Fade the blacks, warm the light, add grain.
  function expose(x, i, own) {
    x.globalCompositeOperation = "overlay"; x.globalAlpha = own ? 0.12 : 0.3; x.drawImage(grain(), 0, 0);
    if (own) { x.globalCompositeOperation = "source-over"; x.globalAlpha = 1; return; }
    x.globalCompositeOperation = "soft-light"; x.globalAlpha = 0.45; x.fillStyle = "#ffcf94"; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = "lighten"; x.globalAlpha = 1; x.fillStyle = "#2a2433"; x.fillRect(0, 0, W, H);
    const v = x.createRadialGradient(W / 2, H / 2, 90, W / 2, H / 2, 235); v.addColorStop(0, "#1a102000"); v.addColorStop(1, "#1a1020b0");
    x.globalCompositeOperation = "multiply"; x.fillStyle = v; x.fillRect(0, 0, W, H);
    if (i % 4 === 0 || i === 7) { const l = x.createLinearGradient(i ? W : 0, 0, i ? W - 110 : 110, 20); l.addColorStop(0, "#ff7a3cd0"); l.addColorStop(1, "#ff7a3c00"); x.globalCompositeOperation = "screen"; x.fillStyle = l; x.fillRect(0, 0, W, H); }
    x.globalCompositeOperation = "source-over";
  }

  function develop(photo, i) {
    const pos = document.createElement("canvas"), neg = document.createElement("canvas");
    pos.width = neg.width = W * 2; pos.height = neg.height = H * 2;
    const x = pos.getContext("2d"), n = neg.getContext("2d"); x.scale(2, 2);
    const invert = () => {
      n.globalCompositeOperation = "source-over"; n.drawImage(pos, 0, 0);
      n.globalCompositeOperation = "difference"; n.fillStyle = "#fff"; n.fillRect(0, 0, W * 2, H * 2);
      n.globalCompositeOperation = "multiply"; n.fillStyle = "#e9a273"; n.fillRect(0, 0, W * 2, H * 2);
      n.globalCompositeOperation = "source-over"; n.globalAlpha = 0.12; n.fillStyle = "#ffd9b0"; n.fillRect(0, 0, W * 2, H * 2); n.globalAlpha = 1;
    };
    if (photo.src) {
      x.fillStyle = "#777"; x.fillRect(0, 0, W, H); invert();
      const img = new Image();
      img.onload = () => { const s = Math.max(W / img.width, H / img.height); x.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s); expose(x, i, true); invert(); redraw(); window.dispatchEvent(new CustomEvent("developed", { detail: i })); };
      img.src = photo.src;
    } else { (SCENES[photo.scene] || SCENES.cabin)(kit(x)); expose(x, i); invert(); }
    return { pos, neg, caption: photo.caption };
  }

  let frames = [], sheet, view, lens, overlay, loupe, caption, geo = null, current = 0, at = null, name = "";
  const ZOOM = 1.75;

  // Lay the strips out for the current width and draw them on ctx.
  function layout(w) {
    const cols = w > 520 ? 4 : 2, fw = w / (cols * 1.06 + 0.16), fh = (fw * 2) / 3, m = fw * 0.2, gap = fw * 0.13, sh = fh + m * 2;
    const rows = Math.ceil(frames.length / cols), cells = frames.map((_, i) => ({ x: fw * 0.11 + (i % cols) * fw * 1.06, y: gap * 0.6 + Math.floor(i / cols) * (sh + gap) + m, w: fw, h: fh }));
    return { w, cols, rows, fw, fh, m, sh, gap, cells, h: rows * (sh + gap) + gap * 0.2 };
  }
  function draw(ctx, g, positive) {
    const { w, rows, cols, fw, m, sh, gap } = g;
    for (let r = 0; r < rows; r++) {
      const y = gap * 0.6 + r * (sh + gap), x0 = 2, x1 = w - 2;
      if (!positive) { ctx.fillStyle = "#3a251a30"; ctx.beginPath(); ctx.roundRect(x0 + 3, y + 4, x1 - x0, sh, 2); ctx.fill(); }
      ctx.fillStyle = positive ? "#191315" : "#dc9358"; ctx.beginPath(); ctx.roundRect(x0, y, x1 - x0, sh, 2);
      const p = (fw * 1.06) / 8, hw = p * 0.5, hh = m * 0.42;
      for (let x = x0 + p * 0.4; x < x1 - hw; x += p) for (const yy of [y + m * 0.34, y + sh - m * 0.34 - hh]) ctx.roundRect(x, yy, hw, hh, hw * 0.25);
      ctx.fill("evenodd");
      ctx.fillStyle = positive ? "#f7c46a" : "#7b3d1d"; ctx.font = `700 ${m * 0.24}px "Courier Prime", monospace`; ctx.textBaseline = "middle";
      for (let c = 0; c < cols; c++) { const i = r * cols + c, x = fw * 0.11 + c * fw * 1.06; if (!frames[i]) break; ctx.fillText(`${name} 400`, x + fw * 0.08, y + m * 0.17); ctx.fillText(`${i + 1}`, x + fw * 0.7, y + m * 0.17); ctx.fillText(`${i + 1}A`, x + fw * 0.45, y + sh - m * 0.15); }
    }
    ctx.imageSmoothingQuality = "high";
    g.cells.forEach((c, i) => { ctx.save(); ctx.beginPath(); ctx.roundRect(c.x, c.y, c.w, c.h, c.w * 0.02); ctx.clip(); ctx.drawImage(positive ? frames[i].pos : frames[i].neg, c.x, c.y, c.w, c.h); ctx.restore(); });
  }

  function redraw() {
    const w = sheet?.clientWidth; if (!w) return;
    const dpr = Math.min(2, devicePixelRatio || 1); geo = layout(w); sheet.style.height = geo.h + "px";
    view.width = w * dpr; view.height = geo.h * dpr; const x = view.getContext("2d"); x.scale(dpr, dpr); draw(x, geo, false);
    const d = lens.clientWidth; lens.width = lens.height = d * dpr;
    [...overlay.children].forEach((b, i) => { const c = geo.cells[i]; b.style.cssText = `left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px`; });
    look(current);
  }
  // Move the loupe to a point on the sheet.
  function peer(px, py) {
    if (!geo) return; at = [px, py];
    const d = loupe.offsetWidth, dpr = Math.min(2, devicePixelRatio || 1), x = lens.getContext("2d");
    loupe.style.transform = `translate(${px - d / 2}px,${py - d / 2}px)`;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.fillStyle = "#fbfdf6"; x.fillRect(0, 0, d, d);
    const D = lens.clientWidth; x.translate(D / 2, D / 2); x.scale(ZOOM, ZOOM); x.translate(-px, -py); draw(x, geo, true);
    let best = 0, dist = 1e9; geo.cells.forEach((c, i) => { const q = Math.hypot(c.x + c.w / 2 - px, c.y + c.h / 2 - py); if (q < dist) { dist = q; best = i; } });
    if (best !== current || !caption.textContent) { current = best; tell(); }
  }
  function tell() { caption.textContent = `${current + 1}. ${frames[current].caption}`; window.dispatchEvent(new CustomEvent("frame", { detail: current })); }
  function look(i) { const n = frames.length; i = (i + n) % n; const c = geo.cells[i]; current = i; tell(); peer(c.x + c.w / 2, c.y + c.h / 2); }

  window.Film = {
    get current() { return current; },
    frame: (i) => frames[i],
    look, redraw,
    setup(site, onPrint) {
      name = site.name.toUpperCase(); frames = site.photos.map(develop); current = Math.min(1, frames.length - 1);
      sheet = document.querySelector(".sheet"); view = sheet.querySelector("canvas"); overlay = sheet.querySelector(".frames"); loupe = sheet.querySelector(".loupe"); lens = loupe.querySelector("canvas"); caption = document.getElementById("film-caption");
      frames.forEach((f, i) => {
        const b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", `Frame ${i + 1}: ${f.caption}. Print it.`);
        let kind = "mouse"; b.onpointerdown = (e) => (kind = e.pointerType);
        b.onclick = (e) => { if (e.detail && kind !== "mouse" && current !== i) return look(i); if (!e.detail) look(i); onPrint(i); };
        b.onfocus = () => { if (b.matches(":focus-visible")) look(i); }; overlay.append(b);
      });
      sheet.addEventListener("pointermove", (e) => { if (e.pointerType !== "mouse" && !held) return; const r = sheet.getBoundingClientRect(); peer(e.clientX - r.left, e.clientY - r.top); });
      let held = false; loupe.addEventListener("pointerdown", (e) => { held = true; loupe.setPointerCapture(e.pointerId); e.preventDefault(); });
      loupe.addEventListener("pointerup", () => (held = false)); loupe.addEventListener("pointercancel", () => (held = false));
      document.getElementById("film-prev").onclick = () => look(current - 1); document.getElementById("film-next").onclick = () => look(current + 1); document.getElementById("film-print").onclick = () => onPrint(current);
      new ResizeObserver(() => { if (sheet.clientWidth && sheet.clientWidth !== geo?.w) redraw(); }).observe(sheet);
      document.fonts?.load('700 12px "Courier Prime"').then(redraw);
    },
  };
})();
