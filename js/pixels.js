// Everything made of pixels: the wallpapers, the desktop icons and the cat.
(() => {
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
  const dith = (x, y, t) => t > BAYER[(x & 3) + (y & 3) * 4];

  // A tiny drawing kit with hard edges.
  function pen(ctx) {
    const g = {
      r(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
      // ellipse; with a second colour it is shaded from top to bottom
      e(cx, cy, rx, ry, c, c2) {
        for (let y = Math.floor(cy - ry); y <= cy + ry; y++)
          for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
            if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1)
              g.r(x, y, 1, 1, c2 && dith(x, y, (y - cy + ry) / (2 * ry)) ? c2 : c);
      },
      l(x0, y0, x1, y1, c) {
        const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
        for (let i = 0; i <= n; i++) g.r(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 1, 1, c);
      },
      // polygon
      p(pts, c) {
        const ys = pts.map((q) => q[1]);
        for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
          const hit = [];
          pts.forEach(([x1, y1], i) => {
            const [x2, y2] = pts[(i + 1) % pts.length], Y = y + 0.5;
            if (y1 <= Y !== y2 <= Y) hit.push(x1 + ((Y - y1) / (y2 - y1)) * (x2 - x1));
          });
          hit.sort((a, b) => a - b);
          for (let i = 0; i + 1 < hit.length; i += 2) g.r(hit[i], y, Math.max(1, Math.round(hit[i + 1]) - Math.round(hit[i])), 1, c);
        }
      },
    };
    return g;
  }

  // ---------- wallpapers ----------

  const SCENES = {
    dusk: {
      name: "Dusk",
      sky: ["#5366ae", "#7f7fc4", "#c08fc2", "#ee9fae", "#ffc49a", "#ffe6a6"],
      sun: ["#fff6cf", "#ffe08a"], cloud: ["#ffd3bd", "#e8a0b8"],
      far: ["#a07fb4", "#c28fb2"], mid: ["#3f7f86", "#5f9d94"], near: ["#23575a", "#38786c"], front: ["#173f45", "#255a55"],
      tree: ["#123238", "#1f4d4c"], wire: "#1b2f3d", wall: ["#a34a45", "#7c3440"], roof: ["#4b2a3c", "#6a3a4a"],
      lit: "#ffe07a", smoke: "#ffe3d6", bloom: ["#ffb3a0", "#ffe07a", "#f7f0dc"],
    },
    night: {
      name: "Night", stars: true,
      sky: ["#161c42", "#1e2856", "#2c3a75", "#475194", "#6f68ab"],
      sun: ["#fffbe3", "#e9e3bd"], cloud: ["#4b5596", "#36427d"],
      far: ["#36407c", "#434e8b"], mid: ["#20446a", "#2b5577"], near: ["#14334f", "#1d4460"], front: ["#0c2439", "#143249"],
      tree: ["#081b2d", "#10293f"], wire: "#0a1628", wall: ["#6b3345", "#4a2538"], roof: ["#241a33", "#3a2948"],
      lit: "#ffd667", smoke: "#8d94c4", bloom: ["#5a6aa8", "#8d94c4", "#c9c6df"],
    },
    snow: {
      name: "Snow day", flakes: true,
      sky: ["#8fb0cf", "#a9c4da", "#c5d6e2", "#e2e3e6", "#f6e3d6"],
      sun: ["#fffdf2", "#fdeed9"], cloud: ["#dfe8ee", "#c3d3e0"],
      far: ["#b5c5d8", "#cbd8e4"], mid: ["#d3dfe8", "#eef3f5"], near: ["#e2eaf0", "#fbfcfb"], front: ["#eef3f6", "#ffffff"],
      tree: ["#2d5a5c", "#e9f1f3"], wire: "#4a5a6e", wall: ["#b5524a", "#8b3b41"], roof: ["#e6eef2", "#ffffff"],
      lit: "#ffd667", smoke: "#ffffff", bloom: ["#ffffff", "#ffffff", "#d7e2ea"],
    },
    gingham: { name: "Gingham", flat: ["#f3b7b0", "#f9dad2", "#e88f8c", "#fff3e6"] },
  };

  function paint(canvas, W, H, key) {
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext("2d"), g = pen(ctx), s = SCENES[key];
    if (s.flat) { gingham(g, W, H, s.flat); return null; }

    const seed = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
    const pick = (a) => (x, y, t) => (dith(x, y, t) ? a[1] : a[0]);

    // sky
    const horizon = H * 0.7;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const t = Math.min(0.999, y / horizon) * (s.sky.length - 1), i = Math.floor(t);
        g.r(x, y, 1, 1, dith(x, y, t - i) ? s.sky[Math.min(i + 1, s.sky.length - 1)] : s.sky[i]);
      }
    if (s.stars) for (let i = 0; i < W / 3; i++) {
      const x = seed(i) * W, y = seed(i + 0.5) * H * 0.55;
      g.r(x, y, 1, 1, i % 4 ? "#c9cbe8" : "#fffbe3");
      if (i % 17 === 0) { g.r(x - 1, y, 3, 1, "#fffbe3"); g.r(x, y - 1, 1, 3, "#fffbe3"); }
    }

    // sun or moon, with a dithered halo
    const cx = W * 0.905, R = Math.max(13, H * 0.062), sy = s.stars ? H * 0.2 : H * 0.5;
    for (let y = Math.floor(sy - R * 3); y < sy + R * 3; y++)
      for (let x = Math.floor(cx - R * 3); x < cx + R * 3; x++) {
        const d = Math.hypot(x - cx, y - sy) / R;
        if (d > 1 && dith(x, y, (0.5 * (3 - d)) / 2)) g.r(x, y, 1, 1, s.stars ? s.sky[4] : s.sun[1]);
      }
    g.e(cx, sy, R, R, s.sun[0], s.sun[1]);
    if (s.stars) { g.e(cx - R * 0.3, sy - R * 0.2, R * 0.2, R * 0.17, s.sun[1]); g.e(cx + R * 0.35, sy + R * 0.3, R * 0.26, R * 0.2, s.sun[1]); g.e(cx + R * 0.2, sy - R * 0.5, R * 0.12, R * 0.1, s.sun[1]); }

    // clouds with flat bottoms
    for (const [px, py, k] of [[0.8, 0.13, 1.1], [0.97, 0.27, 0.9], [0.45, 0.06, 1.2], [0.16, 0.2, 1], [0.6, 0.4, 0.8], [0.03, 0.44, 0.8]]) {
      const x0 = px * W, y0 = py * H, u = k * H * 0.032;
      for (let y = Math.floor(y0 - u * 2.4); y <= y0; y++)
        for (let x = Math.floor(x0 - u * 6); x < x0 + u * 6; x++) {
          const inB = (a, b, r) => (x - x0 - a * u) ** 2 + ((y - y0 - b * u) * 1.15) ** 2 < (r * u) ** 2;
          if (inB(-3.6, 0, 1) || inB(-2, -0.4, 1.5) || inB(0, -0.5, 1.95) || inB(1.9, -0.2, 1.45) || inB(3.5, 0, 1.1) || inB(4.9, 0, 0.6))
            g.r(x, y, 1, 1, dith(x, y, (y - y0 + u * 2) / (u * 2.4)) ? s.cloud[1] : s.cloud[0]);
        }
    }

    // hills
    const ridge = {
      far: (x) => H * 0.62 + Math.sin(x * 0.019 + 1) * H * 0.045 + Math.sin(x * 0.051) * H * 0.016,
      mid: (x) => H * 0.7 + Math.sin(x * 0.012 + 2.4) * H * 0.05 + Math.sin(x * 0.037) * H * 0.012,
      near: (x) => H * 0.8 + Math.sin((x - W) * 0.0105 + 1.1) * H * 0.042,
      front: (x) => H * 0.905 + Math.sin(x * 0.017 + 0.6) * H * 0.02,
    };
    const hill = (k) => {
      const c = pick(s[k]);
      for (let x = 0; x < W; x++) {
        const top = Math.round(ridge[k](x));
        for (let y = top; y < H; y++) g.r(x, y, 1, 1, c(x, y, 0.95 - (y - top) / (H * 0.11)));
      }
    };
    const pine = (x, h, k = "near") => {
      const y = Math.round(ridge[k](x)) + 2;
      g.r(x, y - 2, 1, 4, s.wire);
      for (let i = 0; i < h; i++) {
        const w = Math.max(0, Math.round((i / h) * h * 0.3 + (i % 4) * 0.7 - 1));
        g.r(x - w, y - h + i, w * 2 + 1, 1, s.tree[0]);
        if (w > 1) g.r(x - w, y - h + i, Math.ceil(w * (i % 4 === 3 ? 1.2 : 0.4)), 1, s.tree[1]);
      }
    };

    hill("far"); hill("mid");
    for (let i = 0; i < W / 9; i++) { const x = Math.round(seed(i + 40) * W); if (Math.sin(x * 0.03) > 0.1) pine(x, 5 + seed(i) * 5, "mid"); }
    hill("near");

    // the phone line, running to the cabin
    const u = H / 300, hx = Math.round(W * 0.9), hy = Math.round(ridge.near(hx)) + 4;
    const cw = Math.round(38 * u), ch = Math.round(19 * u), step = Math.max(58, W * 0.155);
    let last = [hx - cw * 0.5, hy - ch - 7 * u];
    for (let x = hx - cw * 1.5; x > -step; x -= step) {
      const px = Math.round(x), base = ridge.near(px) + 3, top = Math.round(base - 44 * u);
      g.r(px, top, 2, base - top, s.wire); g.r(px - 5, top + 3, 12, 1, s.wire); g.r(px - 4, top + 8, 10, 1, s.wire);
      g.r(px - 5, top + 2, 1, 1, s.lit); g.r(px + 6, top + 2, 1, 1, s.lit);
      const n = Math.abs(last[0] - px);
      for (let i = 0; i <= n; i++) { const t = i / n; g.r(px + i, top + 3 + (last[1] - top - 3) * t + Math.sin(t * Math.PI) * 9 * u, 1, 1, s.wire); }
      last = [px, top + 3];
    }

    for (const [d, h] of [[-0.052, 40], [-0.036, 28], [0.046, 46], [0.064, 34], [0.083, 52], [-0.31, 30], [-0.33, 22], [-0.62, 34], [-0.645, 26], [-0.66, 38]]) pine(Math.round(hx + d * Math.max(W, 330)), Math.round(h * u));

    // the cabin
    const x0 = hx - Math.round(cw / 2), y0 = hy - ch, rh = Math.round(13 * u);
    const chim = [x0 + cw - Math.round(10 * u), y0 - rh - Math.round(3 * u)];
    g.r(chim[0], chim[1], 5 * u, rh, s.wall[1]); g.r(chim[0] - 1, chim[1], 5 * u + 2, 2, s.roof[1]);
    g.r(x0, y0, cw, ch, s.wall[0]);
    for (let y = y0 + 3; y < hy; y += 3) g.r(x0, y, cw, 1, s.wall[1]);
    g.p([[x0 - 4, y0 + 1], [x0 + 5 * u, y0 - rh], [x0 + cw - 5 * u, y0 - rh], [x0 + cw + 4, y0 + 1]], s.roof[0]);
    for (let y = y0 - rh + 2; y < y0; y += 3) g.r(x0 + 3 * u, y, cw - 6 * u, 1, s.roof[1]);
    const pane = (x, w, h) => { g.r(x - 1, y0 + 4 * u - 1, w + 2, h + 2, s.roof[0]); g.r(x, y0 + 4 * u, w, h, s.lit); g.r(x + w / 2, y0 + 4 * u, 1, h, s.roof[0]); g.r(x, y0 + 4 * u + h / 2, w, 1, s.roof[0]); };
    pane(x0 + 4 * u, 8 * u, 8 * u); pane(x0 + cw - 12 * u, 8 * u, 8 * u);
    g.r(x0 + cw / 2 - 3 * u, y0 + 4 * u, 6 * u, ch - 4 * u, s.roof[0]); g.r(x0 + cw / 2 + 1 * u, y0 + 11 * u, 1, 1, s.lit);
    // light on the grass
    for (let y = hy; y < hy + 9 * u; y++) for (let x = x0 - 4; x < x0 + cw + 4; x++) if (dith(x, y, 0.5 - (y - hy) / (16 * u))) g.r(x, y, 1, 1, s.lit);

    hill("front");
    for (let i = 0; i < W / 4; i++) {
      const x = seed(i + 9) * W, y = ridge.front(x) + 2 + seed(i + 3) * H * 0.07;
      g.r(x, y, 1, 1, s.bloom[i % 3]); if (i % 3 === 0) g.r(x + 1, y + 1, 1, 1, s.bloom[i % 3]);
    }
    if (s.flakes) for (let i = 0; i < (W * H) / 260; i++) { const n = i % 5 === 0 ? 2 : 1; g.r(seed(i + 2) * W, seed(i + 77) * H, n, n, "#ffffff"); }

    return { x: chim[0] + 2, y: chim[1], smoke: s.smoke };
  }

  function gingham(g, W, H, [a, b, c, d]) {
    const n = 16;
    for (let y = 0; y < H; y += 1)
      for (let x = 0; x < W; x += 1) {
        const v = Math.floor(x / n) & 1, h = Math.floor(y / n) & 1;
        g.r(x, y, 1, 1, v && h ? c : v || h ? ((x + y) & 1 ? a : b) : d);
      }
    const heart = ["01100110", "11111111", "11111111", "01111110", "00111100", "00011000"];
    for (let y = 0; y < H; y += n * 4) for (let x = 0; x < W; x += n * 4)
      heart.forEach((row, j) => [...row].forEach((q, i) => q === "1" && g.r(x + 4 + i, y + 5 + j, 1, 1, c)));
  }

  // ---------- icons, 32 by 32 ----------

  const K = "#2a2225";
  const ICONS = {
    note(g) {
      g.r(5, 1, 21, 30, K); g.r(6, 2, 19, 28, "#fffdf4");
      g.r(6, 6, 19, 1, "#d8cfe0"); for (let y = 10; y < 28; y += 4) g.r(6, y, 19, 1, "#9fc0dc"); g.r(10, 2, 1, 28, "#ef9a92");
      g.r(12, 5, 8, 2, K); g.r(12, 9, 10, 1, K); g.r(12, 13, 9, 1, K); g.r(12, 17, 6, 1, K);
      g.p([[27, 9], [31, 13], [20, 25], [16, 21]], K); g.p([[27, 11], [30, 13], [20, 23], [18, 21]], "#f2b63c"); g.l(27, 12, 19, 21, "#ffe08a");
      g.p([[16, 20], [21, 25], [14, 27]], K); g.r(16, 23, 3, 2, "#ffe3c4"); g.r(27, 9, 3, 3, "#ef9a92");
    },
    records(g) {
      g.e(20, 16, 11.5, 11.5, K); g.e(20, 16, 10, 10, "#443a40"); g.e(20, 16, 8, 8, K); g.e(20, 16, 7, 7, "#443a40"); g.e(20, 16, 4, 4, "#ffd667");
      g.r(1, 4, 19, 24, K); g.r(2, 5, 17, 22, "#e9654b"); g.r(2, 5, 17, 1, "#ffa58d"); g.r(2, 5, 1, 22, "#ffa58d"); g.r(18, 6, 1, 21, "#a83c2c");
      g.e(10, 17, 6, 6, "#ffe3c4"); g.e(10, 17, 4, 4, "#2f7f86"); g.e(10, 17, 2, 2, "#ffe3c4"); g.r(5, 8, 9, 1, "#ffe3c4");
    },
    film(g) {
      g.r(16, 10, 15, 16, K); g.r(17, 11, 13, 14, "#7a4a34");
      for (let x = 18; x < 30; x += 3) { g.r(x, 12, 2, 2, "#fff3dc"); g.r(x, 22, 2, 2, "#fff3dc"); }
      g.r(18, 15, 11, 6, "#e6a164"); g.r(18, 18, 11, 3, "#b86f43"); g.r(24, 15, 1, 6, "#7a4a34");
      g.r(6, 2, 6, 4, K); g.r(7, 3, 4, 3, "#8b8088"); g.r(1, 5, 17, 24, K);
      g.r(2, 6, 15, 3, "#6d626a"); g.r(2, 25, 15, 3, "#6d626a"); g.r(2, 9, 15, 16, "#f2b63c"); g.r(2, 9, 2, 16, "#ffdf86"); g.r(14, 9, 3, 16, "#c98a25");
      g.r(2, 13, 15, 7, "#2f7f86"); g.r(2, 13, 2, 7, "#63b3ae"); g.r(5, 15, 2, 3, "#fff"); g.r(8, 15, 2, 3, "#fff"); g.r(11, 15, 2, 3, "#fff");
    },
    folder(g) {
      g.p([[2, 6], [4, 4], [13, 4], [15, 7], [29, 7], [29, 27], [2, 27]], K); g.p([[3, 7], [5, 5], [12, 5], [14, 8], [28, 8], [28, 26], [3, 26]], "#d79b36");
      g.r(6, 7, 19, 14, K); g.r(7, 8, 17, 14, "#fffdf4"); g.r(9, 10, 12, 1, "#9fc0dc"); g.r(9, 13, 10, 1, "#9fc0dc");
      g.p([[1, 13], [31, 13], [29, 29], [3, 29]], K); g.p([[2, 14], [30, 14], [28, 28], [4, 28]], "#f5cb63"); g.r(3, 14, 26, 1, "#ffeeb0"); g.r(5, 27, 23, 1, "#c98a25");
      g.r(11, 19, 10, 4, "#fffdf4"); g.r(13, 21, 6, 1, K);
    },
    post(g) {
      g.r(1, 6, 30, 21, K); g.r(2, 7, 28, 19, "#fffdf4");
      for (let x = 2; x < 30; x += 6) { g.r(x, 7, 3, 2, "#e9654b"); g.r(x + 3, 7, 2, 2, "#4a63b0"); g.r(x, 24, 3, 2, "#4a63b0"); g.r(x + 3, 24, 2, 2, "#e9654b"); }
      g.r(22, 10, 7, 8, K); g.r(23, 11, 5, 6, "#8fb8a6"); g.r(24, 13, 3, 3, "#ffd667");
      g.r(5, 14, 11, 1, K); g.r(5, 17, 13, 1, K); g.r(5, 20, 8, 1, K); g.e(19, 12, 4, 3, "#a8b2d6"); g.e(19, 12, 3, 2, "#fffdf4");
    },
    bin(g) {
      g.e(11, 9, 5, 5, K); g.e(11, 9, 4, 4, "#fffdf4"); g.l(9, 8, 13, 10, "#b7aec0"); g.e(20, 8, 6, 6, K); g.e(20, 8, 5, 5, "#fffdf4"); g.l(17, 7, 20, 10, "#b7aec0"); g.l(20, 10, 23, 6, "#b7aec0");
      g.p([[3, 11], [29, 11], [25, 31], [7, 31]], K); g.p([[5, 13], [27, 13], [24, 30], [8, 30]], "#9cc4bd");
      for (let i = 0; i < 5; i++) { g.l(7 + i * 4.5, 13, 9 + i * 3.4, 29, "#4c8580"); }
      for (let y = 17; y < 30; y += 4) g.r(6 + (y - 13) / 6, y, 21 - (y - 13) / 3, 1, "#4c8580");
      g.r(2, 10, 28, 3, K); g.r(3, 11, 26, 1, "#d5ebe5");
    },
    screen(g) {
      g.r(2, 2, 28, 22, K); g.r(3, 3, 26, 20, "#ddd4c0"); g.r(3, 3, 26, 1, "#fffdf2"); g.r(3, 3, 1, 20, "#fffdf2"); g.r(28, 4, 1, 19, "#978c78");
      g.r(6, 6, 20, 13, K); g.r(7, 7, 18, 11, "#c08fc2"); g.r(7, 10, 18, 3, "#ffc49a"); g.e(20, 13, 3, 3, "#fff6cf"); g.r(7, 14, 18, 4, "#3f7f86"); g.r(11, 13, 6, 1, "#3f7f86");
      g.r(23, 20, 3, 1, "#e9654b"); g.r(12, 24, 8, 3, K); g.r(13, 24, 6, 2, "#b9ae98"); g.r(6, 27, 20, 4, K); g.r(7, 28, 18, 2, "#ddd4c0");
    },
    door(g) {
      g.e(14, 19, 9, 9, K); g.r(5, 12, 18, 8, K); g.r(6, 13, 16, 8, "#e9654b"); g.e(14, 19, 8, 8, "#e9654b"); g.r(7, 13, 2, 9, "#ffa58d");
      g.e(24, 17, 5, 5, K); g.e(24, 17, 3, 3, "#ddd4c0"); g.r(5, 12, 18, 3, K); g.r(7, 13, 14, 1, "#7a4a34"); g.r(3, 28, 23, 2, K);
      g.l(11, 9, 12, 6, "#fff"); g.l(12, 6, 11, 3, "#fff"); g.l(17, 9, 18, 6, "#fff"); g.l(18, 6, 17, 3, "#fff");
    },
    music(g) {
      g.r(11, 4, 15, 5, K); g.r(11, 4, 3, 20, K); g.r(23, 4, 3, 17, K); g.e(9.5, 24, 5, 4, K); g.e(21.5, 21, 5, 4, K);
    },
  };
  const cache = {};
  function icon(name) {
    if (!cache[name]) { const c = document.createElement("canvas"); c.width = c.height = 32; ICONS[name](pen(c.getContext("2d"))); cache[name] = c.toDataURL(); }
    return cache[name];
  }

  // ---------- the cat ----------

  const FUR = { k: "#4a2a2c", o: "#f2a550", d: "#d27a38", w: "#fff4e0", p: "#ef8d88" };
  const STAND = [
    "..k..k..................",
    ".kokkok..............kk.",
    ".koooook............kdok",
    ".kokookk............kook",
    ".koopook...........kdok.",
    ".kwwwookkkkkkkkkkkkkook.",
    "..kwwooodoodoodoodoodok.",
    "...koooodoodoodoodooook.",
    "...kwooodoodoodoodoook..",
    "...kwwoooooooooooooook..",
    "....kwwwwwwooooooookk...",
  ];
  const CAT = {
    sleep: [
      "...k...k................",
      "..kok.kok...kkkkkk......",
      "..kookook.kkoodoodokk...",
      ".koooooookoodoodoodook..",
      ".kokkokkoodoodoodoodook.",
      ".kooopooooodoodoodooook.",
      ".kwwwwwooooooooooooodok.",
      "..kwwwkkoooooooookkkkkk.",
      "...kkkwwkkoooookkodoodok",
      "....kwwwwkkkkkkkoodoodok",
      ".....kkkkkkkkkkkkkkkkkk.",
    ],
    breathe: [
      "...k...k................",
      "..kok.kok...............",
      "..kookook..kkkkkkkk.....",
      ".koooooookkoodoodookk...",
      ".kokkokkoodoodoodoodook.",
      ".kooopooooodoodoodooook.",
      ".kwwwwwooooooooooooodok.",
      "..kwwwkkoooooooookkkkkk.",
      "...kkkwwkkoooookkodoodok",
      "....kwwwwkkkkkkkoodoodok",
      ".....kkkkkkkkkkkkkkkkkk.",
    ],
    walk1: [...STAND, "....kookkkkkkkkkkook....", "....kok.kok...kok.kok...", "....kwk.kwk...kwk.kwk...", "....kkk.kkk...kkk.kkk..."],
    walk2: [...STAND, "....kookkkkkkkkkkook....", "...kok...kok.kok...kok..", "...kwk...kwk.kwk...kwk..", "...kkk...kkk.kkk...kkk.."],
  };
  function cat(canvas, pose) {
    const ctx = canvas.getContext("2d"), rows = CAT[pose];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    rows.forEach((row, y) => [...row].forEach((q, x) => { if (FUR[q]) { ctx.fillStyle = FUR[q]; ctx.fillRect(x, y + canvas.height - rows.length, 1, 1); } }));
  }

  function stamp(canvas) {
    const ctx = canvas.getContext("2d"), g = pen(ctx), { width: W, height: H } = canvas;
    g.r(0, 0, W, H, "#fffdf4");
    ctx.globalCompositeOperation = "destination-out";
    for (let i = 0; i <= W; i += 6) { g.e(i, 0, 2, 2, "#000"); g.e(i, H, 2, 2, "#000"); }
    for (let i = 0; i <= H; i += 6) { g.e(0, i, 2, 2, "#000"); g.e(W, i, 2, 2, "#000"); }
    ctx.globalCompositeOperation = "source-over";
    g.r(6, 6, W - 12, H - 12, "#4a63b0"); g.r(6, 44, W - 12, H - 50, "#2f7f86"); g.e(41, 18, 8, 8, "#ffd667");
    const c = document.createElement("canvas"); c.width = 24; c.height = 16; cat(c, "sleep");
    ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 6, 25, 48, 32);
  }

  window.Pixels = { SCENES, paint, icon, cat, stamp };
})();
