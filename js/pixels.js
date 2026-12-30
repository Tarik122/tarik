// The 32 x 32 desktop icons, drawn pixel by pixel in the 16 VGA colours.
(() => {
  const K = "#000", W = "#fff", G = "#c0c0c0", D = "#808080", Y = "#ffff00", O = "#808000", T = "#008080", N = "#000080", B = "#0000ff", R = "#ff0000", M = "#800000", L = "#008000";

  // A tiny drawing kit with hard edges: rectangle, ellipse, line, polygon.
  const pen = (ctx) => {
    const g = {
      r(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); },
      e(cx, cy, r, c) { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if ((x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r) g.r(x, y, 1, 1, c); },
      l(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) g.r(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 1, 1, c); },
      p(pts, c) {
        for (let y = 0; y < 32; y++) {
          const hit = [], Y0 = y + 0.5;
          pts.forEach(([x1, y1], i) => { const [x2, y2] = pts[(i + 1) % pts.length]; if (y1 <= Y0 !== y2 <= Y0) hit.push(x1 + ((Y0 - y1) / (y2 - y1)) * (x2 - x1)); });
          hit.sort((a, b) => a - b);
          for (let i = 0; i + 1 < hit.length; i += 2) g.r(hit[i], y, Math.max(1, Math.round(hit[i + 1]) - Math.round(hit[i])), 1, c);
        }
      },
    };
    return g;
  };

  const ICONS = {
    doc(g) {
      g.p([[5, 1], [21, 1], [27, 7], [27, 31], [5, 31]], K); g.p([[6, 2], [20, 2], [26, 8], [26, 30], [6, 30]], W);
      g.p([[20, 1], [27, 8], [20, 8]], K); g.p([[21, 3], [25, 7], [21, 7]], G);
      g.r(9, 6, 8, 2, N); for (let y = 11; y < 28; y += 3) g.r(9, y, y % 2 ? 14 : 11, 1, y === 11 || y === 20 ? K : D);
      g.r(27, 9, 1, 23, D); g.r(7, 31, 21, 1, D);
    },
    film(g) {
      g.r(15, 9, 17, 18, K); g.r(16, 10, 15, 16, D);
      for (let x = 17; x < 31; x += 4) { g.r(x, 11, 2, 2, W); g.r(x, 23, 2, 2, W); }
      g.r(18, 14, 12, 8, W); g.r(18, 18, 12, 4, K); g.r(22, 16, 4, 4, K); g.r(23, 14, 2, 3, K);
      g.r(6, 1, 6, 4, K); g.r(7, 2, 4, 3, G); g.r(1, 4, 16, 26, K);
      g.r(2, 5, 14, 3, D); g.r(2, 26, 14, 3, D); g.r(2, 8, 14, 18, W); g.r(12, 8, 4, 18, G); g.r(2, 13, 14, 8, L); g.r(12, 13, 4, 8, "#005000"); g.r(4, 15, 7, 1, W); g.r(4, 18, 5, 1, W);
    },
    folder(g) {
      g.p([[2, 7], [4, 5], [13, 5], [15, 8], [29, 8], [29, 27], [2, 27]], K); g.p([[3, 8], [5, 6], [12, 6], [14, 9], [28, 9], [28, 26], [3, 26]], O);
      g.p([[3, 8], [5, 6], [12, 6], [14, 9], [28, 9], [28, 11], [3, 11]], Y);
      g.r(3, 11, 26, 16, K); g.r(3, 12, 25, 14, "#ffff80"); g.r(3, 12, 25, 1, W); g.r(3, 12, 1, 14, W); g.r(27, 13, 1, 13, O); g.r(4, 25, 24, 1, O); g.r(4, 28, 26, 1, D); g.r(30, 10, 1, 18, D);
    },
    records(g) {
      g.e(20, 16, 11.6, K); g.e(20, 16, 10, D); g.e(20, 16, 9, K); g.e(20, 16, 4.6, R); g.e(20, 16, 1, W);
      g.r(1, 4, 18, 24, K); g.r(2, 5, 16, 22, W); g.r(17, 5, 1, 22, G); g.r(2, 26, 16, 1, G); g.r(4, 8, 9, 1, K); g.r(4, 10, 6, 1, D); g.r(4, 19, 11, 5, T);
    },
    star(g) {
      const star = (r, q, cx, cy) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, s = i % 2 ? q : r; return [cx + Math.cos(a) * s, cy + Math.sin(a) * s]; });
      g.p(star(15.6, 7.4, 16.5, 17.5), D); g.p(star(15.6, 7.4, 16, 16.5), K); g.p(star(13, 5.8, 16, 16.6), Y); g.p([[16, 16.6], [18, 12], [28, 13], [21, 18], [24, 27], [16, 22]], "#ffff80"); g.p([[16, 22], [24, 27], [21, 18], [16, 17]], O);
    },
    post(g) {
      g.r(1, 7, 30, 20, K); g.r(2, 8, 28, 18, W); g.r(3, 27, 29, 1, D); g.r(31, 9, 1, 18, D);
      g.l(2, 25, 12, 16, G); g.l(29, 25, 19, 16, G); g.l(2, 8, 15, 19, K); g.l(16, 19, 29, 8, K); g.l(2, 9, 15, 20, D); g.l(16, 20, 29, 9, D);
    },
    bin(g) {
      g.p([[4, 9], [28, 9], [25, 31], [7, 31]], K); g.p([[6, 11], [26, 11], [24, 30], [8, 30]], G);
      for (let i = 0; i < 6; i++) g.l(7 + i * 3.6, 11, 9 + i * 2.8, 29, i > 3 ? D : W);
      for (let y = 14; y < 30; y += 4) g.r(7 + (y - 11) / 8, y, 19 - (y - 11) / 4, 1, D);
      g.r(3, 7, 26, 3, K); g.r(4, 8, 24, 1, W); g.r(9, 2, 12, 5, K); g.r(10, 3, 10, 5, W); g.r(12, 4, 6, 1, D); g.r(3, 7, 26, 1, K);
    },
    photo(g) {
      g.r(3, 4, 26, 24, K); g.r(4, 5, 24, 22, W); g.r(6, 7, 20, 15, K); g.r(9, 10, 4, 6, W); g.r(19, 10, 4, 6, W); g.r(8, 17, 6, 4, D); g.r(18, 17, 6, 4, D); g.r(4, 28, 26, 1, D); g.r(29, 5, 1, 24, D);
    },
    screen(g) {
      g.r(2, 2, 28, 22, K); g.r(3, 3, 26, 20, G); g.r(3, 3, 26, 1, W); g.r(3, 3, 1, 20, W); g.r(28, 4, 1, 19, D); g.r(3, 22, 26, 1, D);
      g.r(5, 5, 22, 15, K); g.r(6, 6, 20, 13, T); g.r(8, 8, 9, 7, W); g.r(8, 8, 9, 2, N); g.r(24, 21, 2, 1, L); g.r(12, 24, 8, 3, K); g.r(13, 24, 6, 2, D); g.r(6, 27, 20, 4, K); g.r(7, 28, 18, 2, G);
    },
    off(g) {
      g.r(2, 2, 28, 22, K); g.r(3, 3, 26, 20, G); g.r(3, 3, 26, 1, W); g.r(3, 3, 1, 20, W); g.r(28, 4, 1, 19, D);
      g.r(5, 5, 22, 15, K); g.r(12, 24, 8, 3, K); g.r(13, 24, 6, 2, D); g.r(6, 27, 20, 4, K); g.r(7, 28, 18, 2, G); g.e(16, 12.5, 5, R); g.e(16, 12.5, 3, K); g.r(14, 6, 4, 6, K); g.r(15, 7, 2, 6, R);
    },
    home(g) { ICONS.screen(g); },
  };

  const cache = {};
  window.icon = (name) => {
    if (!cache[name]) { const c = document.createElement("canvas"); c.width = c.height = 32; ICONS[name](pen(c.getContext("2d"))); cache[name] = c.toDataURL(); }
    return cache[name];
  };
})();
