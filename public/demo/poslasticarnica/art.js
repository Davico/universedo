/* Ilustracije torti: crtaju se iz podataka, pa svaka torta iz CONFIG-a dobija svoju sliku.
   Kada klijent ima prave fotografije, u CONFIG se doda polje photo i ono zamenjuje crtež. */
(function () {
  let uid = 0;
  const esc = s => String(s).replace(/[&<>"']/g, ch => "&#" + ch.charCodeAt(0) + ";");
  const rnd = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const m = v => Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f)));
    return "#" + [m(r), m(g), m(b)].map(v => v.toString(16).padStart(2, "0")).join("");
  };
  const DIM = { 1: { w: [196], h: [96] }, 2: { w: [204, 142], h: [76, 64] }, 3: { w: [212, 158, 106], h: [64, 56, 48] } };

  function tier(p, x, yTop, w, h, ry, c, fl, style) {
    const yBot = yTop + h, x2 = x + w, cx = x + w / 2;
    const body = `M${x} ${yTop}V${yBot}A${w / 2} ${ry} 0 0 0 ${x2} ${yBot}V${yTop}Z`;
    let s = `<clipPath id="${p}c"><path d="${body}"/></clipPath>`;
    if (style === "gola") {
      s += `<path d="${body}" fill="${fl.sponge}"/>`;
      const bands = 3, bh = h / (bands * 2 + 1);
      for (let i = 0; i < bands; i++) {
        const y = yTop + bh * (i * 2 + 1.2);
        s += `<path d="M${x} ${y}h${w}v${bh * .9}h${-w}z" fill="${fl.cream}" clip-path="url(#${p}c)"/>`;
        for (let k = 0; k < 7; k++) s += `<circle cx="${x + 14 + k * (w - 28) / 6}" cy="${y + bh * .45}" r="${bh * .32}" fill="${fl.fruit}" opacity=".75" clip-path="url(#${p}c)"/>`;
      }
      s += `<path d="${body}" fill="${c.frost}" opacity=".38"/>`;
    } else {
      s += `<path d="${body}" fill="${c.frost}" stroke="${shade(c.frost, -.1)}" stroke-width=".8"/>`;
    }
    s += `<rect x="${x + w * .62}" y="${yTop}" width="${w * .38}" height="${h + ry}" fill="#2a120c" opacity=".08" clip-path="url(#${p}c)"/>`;
    s += `<rect x="${x + w * .07}" y="${yTop}" width="${w * .07}" height="${h + ry}" fill="#fff" opacity=".28" clip-path="url(#${p}c)"/>`;
    if (style === "glaz") {
      const r = rnd(hash(p)); let d = `M${x} ${yTop}`;
      const n = Math.max(7, Math.round(w / 22));
      for (let i = 0; i < n; i++) {
        const a = x + i * w / n, b = a + w / n, len = 10 + r() * h * .42, mid = (a + b) / 2;
        d += `L${a} ${yTop}C${a + 2} ${yTop + len} ${mid - 6} ${yTop + len + 6} ${mid} ${yTop + len + 6}C${mid + 6} ${yTop + len + 6} ${b - 2} ${yTop + len} ${b} ${yTop}`;
      }
      d += `L${x2} ${yTop}Z`;
      s += `<path d="${d}" fill="${c.top}" clip-path="url(#${p}c)"/>`;
      s += `<path d="${d}" fill="#fff" opacity=".12" transform="translate(-2 -2)" clip-path="url(#${p}c)"/>`;
      s += `<ellipse cx="${cx}" cy="${yTop}" rx="${w / 2}" ry="${ry}" fill="${c.top}"/>`;
      s += `<ellipse cx="${cx - w * .16}" cy="${yTop - ry * .25}" rx="${w * .18}" ry="${ry * .3}" fill="#fff" opacity=".22"/>`;
    } else {
      s += `<ellipse cx="${cx}" cy="${yTop}" rx="${w / 2}" ry="${ry}" fill="${style === "gola" ? shade(fl.cream, .1) : shade(c.frost, .12)}"/>`;
    }
    if (style === "krem") {
      const n = Math.round(w / 11);
      for (let i = 0; i <= n; i++) {
        const t = Math.PI * i / n, px = cx - Math.cos(t) * w / 2 * .985, py = yBot + Math.sin(t) * ry;
        s += `<circle cx="${px}" cy="${py - 2}" r="5.2" fill="${shade(c.frost, -.06)}"/><circle cx="${px - 1.4}" cy="${py - 3.6}" r="1.8" fill="#fff" opacity=".55"/>`;
      }
    }
    return s;
  }

  function topping(p, c, fl, deco, cx, cy, w, ry) {
    const r = rnd(hash(p + deco)); let s = "";
    const onTop = (k, n, spread = .78) => { const a = Math.PI * (.08 + .84 * k / Math.max(1, n - 1)); return [cx - Math.cos(a) * w / 2 * spread, cy + Math.sin(a) * ry * spread * .6 - 4]; };
    if (deco === "vo") {
      for (let i = 0; i < 13; i++) {
        const [x, y] = onTop(i, 13, .3 + r() * .55), rr = 5 + r() * 3.5;
        s += `<circle cx="${x}" cy="${y - 3}" r="${rr}" fill="${i % 3 ? fl.fruit : "#5a2a6e"}"/><circle cx="${x - rr * .35}" cy="${y - 3 - rr * .35}" r="${rr * .3}" fill="#fff" opacity=".55"/>`;
      }
      s += `<path d="M${cx - 4} ${cy - 10}q-12 -10 -20 -2q10 8 20 2zm2 0q8 -14 20 -10q-6 12 -20 10z" fill="#6f9a3a"/>`;
    }
    if (deco === "cv") {
      const cols = ["#f19ab3", "#e2557c", "#fbd2dd", c.top];
      [[-.24, 2, 1], [0, -5, 1.2], [.22, 1, 1], [.1, 8, .8], [-.08, 9, .75]].forEach(([dx, dy, sc], k) => {
        const fx = cx + dx * w, fy = cy + dy - 6, col = cols[k % 4];
        for (let q = 0; q < 5; q++) { const a = q / 5 * Math.PI * 2; s += `<ellipse cx="${fx + Math.cos(a) * 6 * sc}" cy="${fy + Math.sin(a) * 4.4 * sc}" rx="${6.4 * sc}" ry="${5 * sc}" fill="${col}"/>`; }
        s += `<circle cx="${fx}" cy="${fy}" r="${3.4 * sc}" fill="#f6d46b"/>`;
      });
      s += `<path d="M${cx - w * .36} ${cy + 2}q14 -16 28 -4M${cx + w * .32} ${cy + 4}q-12 -14 -26 -4" stroke="#6f9a3a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    }
    if (deco === "ma") {
      const cols = [c.top, "#f4b6c6", "#b8cf86", "#f2d49b"];
      for (let i = 0; i < 5; i++) {
        const [x, y] = onTop(i, 5, .62), col = cols[i % 4];
        s += `<g transform="translate(${x} ${y - 10}) rotate(${(i - 2) * 9})"><ellipse cy="-6" rx="11" ry="5" fill="${col}"/><rect x="-10" y="-4" width="20" height="4" rx="2" fill="#fff8ee"/><ellipse cy="3" rx="11" ry="5" fill="${shade(col, -.08)}"/><ellipse cx="-4" cy="-8" rx="4" ry="1.4" fill="#fff" opacity=".5"/></g>`;
      }
    }
    if (deco === "de") {
      const cs = ["#f2b93b", "#4ab0d9", "#e0527a", "#8bc34a", "#9b6bd6"];
      for (let i = 0; i < 26; i++) { const [x, y] = onTop(i, 26, r()); s += `<rect x="${x}" y="${y - 2}" width="8" height="3" rx="1.5" fill="${cs[i % 5]}" transform="rotate(${r() * 180} ${x} ${y})"/>`; }
      s += `<line x1="${cx}" y1="${cy - 4}" x2="${cx}" y2="${cy - 36}" stroke="#c98a12" stroke-width="3"/><path d="M${cx} ${cy - 66}l8 17 18 2.5 -13 12.5 3.5 18 -16.5 -9 -16.5 9 3.5 -18 -13 -12.5 18 -2.5z" fill="#f2b93b" stroke="#c98a12" stroke-width="1.5"/>`;
    }
    if (deco === "zl") {
      for (let i = 0; i < 9; i++) { const [x, y] = onTop(i, 9, .2 + r() * .7); s += `<path d="M${x} ${y - 4}l${4 + r() * 4} ${-3 - r() * 3} ${3 + r() * 3} ${4} ${-5} ${3}z" fill="#d9a93a"/>`; }
    }
    if (deco === "kl") {
      for (let i = 0; i < 9; i++) { const [x, y] = onTop(i, 9, .86); s += `<circle cx="${x}" cy="${y - 2}" r="7" fill="${shade(c.frost, .25)}" stroke="${shade(c.frost, -.12)}"/><path d="M${x - 3} ${y - 2}a3 3 0 1 1 3 3" stroke="${shade(c.frost, -.18)}" fill="none"/>`; }
      s += `<circle cx="${cx}" cy="${cy - 4}" r="7" fill="${c.top}"/>`;
    }
    return s;
  }

  function goldSides(p, x, yTop, w, h) {
    const r = rnd(hash(p + "g")); let s = "";
    for (let i = 0; i < 6; i++) { const px = x + w * (.12 + r() * .7), py = yTop + h * (.2 + r() * .6); s += `<path d="M${px} ${py}l${5 + r() * 5} ${-2 - r() * 3} ${2 + r() * 3} ${5} ${-6} ${2}z" fill="#d9a93a"/>`; }
    return s;
  }

  function slice(fl, frost, x0, y0, sc = 1) {
    const L = 74 * sc, H = 56 * sc, dx = 30 * sc, dy = 18 * sc;
    const tip = [x0, y0], back = [x0 + L, y0 - 10 * sc], backL = [x0 + L - dx, y0 - 10 * sc - dy];
    let s = `<path d="M${tip[0]} ${tip[1]}L${back[0]} ${back[1]}V${back[1] + H}L${tip[0]} ${tip[1] + H}Z" fill="${fl.sponge}"/>`;
    const n = 5;
    for (let i = 0; i < n; i++) {
      if (i % 2 === 0) continue;
      const t = (i / n) * H, t2 = ((i + 1) / n) * H;
      s += `<path d="M${tip[0]} ${tip[1] + t}L${back[0]} ${back[1] + t}V${back[1] + t2}L${tip[0]} ${tip[1] + t2}Z" fill="${fl.cream}"/>`;
      for (let k = 1; k < 5; k++) { const f = k / 5; s += `<circle cx="${tip[0] + (back[0] - tip[0]) * f}" cy="${tip[1] + (back[1] - tip[1]) * f + (t + t2) / 2}" r="${2.6 * sc}" fill="${fl.fruit}"/>`; }
    }
    s += `<path d="M${tip[0]} ${tip[1]}L${back[0]} ${back[1]}L${backL[0]} ${backL[1]}Z" fill="${frost}"/>`;
    s += `<path d="M${tip[0]} ${tip[1]}L${back[0]} ${back[1]}" stroke="#fff" stroke-opacity=".5" stroke-width="${1.2 * sc}"/>`;
    s += `<path d="M${tip[0]} ${tip[1] + H}L${back[0]} ${back[1] + H}" stroke="#2a120c" stroke-opacity=".12"/>`;
    return s;
  }

  /* Cela torta na postolju. c = {flavor, style, deco, tiers, frost, top}, o = {slice, text, stand} */
  window.cakeSVG = function (c, o = {}) {
    const fl = CONFIG.flavors.find(f => f.id === c.flavor) || CONFIG.flavors[0];
    const p = "k" + (++uid), d = DIM[c.tiers] || DIM[1];
    const base = 262; let s = "", y = base, tops = [];
    s += `<ellipse cx="160" cy="292" rx="${o.stand === false ? 120 : 70}" ry="7" fill="#2a120c" opacity=".12"/>`;
    if (o.stand !== false) s += `<path d="M138 292h44l-8 -22h-28z" fill="#f2ece9"/><path d="M160 292h22l-8 -22h-14z" fill="#2a120c" opacity=".08"/><ellipse cx="160" cy="270" rx="16" ry="3" fill="#e3dad6"/>`;
    s += `<ellipse cx="160" cy="${base + 4}" rx="${d.w[0] / 2 + 30}" ry="${(d.w[0] / 2 + 30) * .12}" fill="#e9e1dd"/><ellipse cx="160" cy="${base}" rx="${d.w[0] / 2 + 30}" ry="${(d.w[0] / 2 + 30) * .12}" fill="#fbf8f7"/>`;
    d.w.forEach((w, i) => {
      const h = d.h[i], ry = w * .085, yTop = y - h;
      s += tier(p + i, 160 - w / 2, yTop, w, h, ry, c, fl, c.style);
      if (c.deco === "zl") s += goldSides(p + i, 160 - w / 2, yTop, w, h);
      tops.push([yTop, w, ry]); y = yTop + ry * .2;
    });
    const [ty, tw, tr] = tops.at(-1);
    s += topping(p, c, fl, c.deco, 160, ty, tw, tr);
    if (o.text) {
      const t = String(o.text).slice(0, 30).replace(/[&<>"']/g, ch => "&#" + ch.charCodeAt(0) + ";");
      const fy = base - d.h[0] * .45, pw = Math.min(d.w[0] - 26, Math.max(110, o.text.length * 8.6 + 28));
      s += `<rect x="${160 - pw / 2}" y="${fy - 14}" width="${pw}" height="28" rx="14" fill="#fff" opacity=".94"/><text x="160" y="${fy + 5}" text-anchor="middle" font-family="Instrument Serif, Georgia, serif" font-style="italic" font-size="${o.text.length > 20 ? 14 : 17}" fill="#2b1612">${t}</text>`;
    }
    if (o.slice && c.tiers === 1) s += slice(fl, c.style === "glaz" ? c.top : c.frost, 238, 234, .62);
    const sumH = d.h.reduce((a, b) => a + b, 0), y0 = Math.max(0, Math.min(150, base - sumH - (c.deco === "de" ? 84 : 48)));
    const vb = o.vb || `0 ${y0} 320 ${300 - y0}`;
    return `<svg viewBox="${vb}" role="img" aria-label="Ilustracija torte ${esc(c.name || "")}" class="cake-svg">${s}</svg>`;
  };

  /* Parče torte za kartice ukusa */
  window.sliceSVG = function (fid, frost) {
    const fl = CONFIG.flavors.find(f => f.id === fid) || CONFIG.flavors[0];
    return `<svg viewBox="0 0 120 92" role="img" aria-label="Presek: ${fl.name}"><ellipse cx="62" cy="86" rx="50" ry="5" fill="#2a120c" opacity=".1"/>${slice(fl, frost || shade(fl.cream, .15), 16, 34, 1.05)}</svg>`;
  };
  window.shadeHex = shade;
})();
