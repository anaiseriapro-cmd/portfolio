/* Section Chaumeil : encrier et bande de papier entre les cylindres */
(function () {
  "use strict";
  var section = document.getElementById("chaumeil");
  if (!section || !section.querySelector(".cyl-steps")) return;
  var ductR = 36;
var drawBand = function () {
  drawReservoir();
  const ol = document.querySelector('.cyl-steps');
  const svg = ol.querySelector('.cyl-band-svg');
  const ob = ol.getBoundingClientRect();
  const steps = [...ol.querySelectorAll('.cyl-step')];
  const cyls = steps.map(li => {
    const r = li.querySelector('.cyl').getBoundingClientRect();
    return { x: r.left - ob.left + r.width / 2, y: r.top - ob.top + r.height / 2, r: r.width / 2, c: getComputedStyle(li).getPropertyValue('--c').trim() };
  });
  svg.setAttribute('viewBox', `0 0 ${ob.width} ${ob.height}`);
  const mobile = window.matchMedia("(max-width: 980px)").matches;
  const TAU = Math.PI * 2;
  const norm = a => { a %= TAU; if (a < 0) a += TAU; return a; };
  const pt = (c, a, rr) => [c.x + rr * Math.cos(a), c.y + rr * Math.sin(a)];
  const f = n => n.toFixed(1);
  const colors = ['#00AEEF', '#E6007E', '#FFD400', '#FAF8F4', '#00AEEF', '#E6007E', '#FFD400'];
  const mix = (hex, t) => {
    const p = [250, 248, 244];
    const b = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    return '#' + p.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const ticks = (x, y, vertical) => {
    const cols = ['#00AEEF', '#E6007E', '#FFD400', '#FAF8F4'];
    let s = '';
    cols.forEach((col, i) => {
      const d = (i - 1.5) * 7;
      if (vertical) s += `<line x1="${f(x - 5)}" y1="${f(y + d)}" x2="${f(x + 5)}" y2="${f(y + d)}" stroke="${col}" stroke-width="1"/>`;
      else s += `<line x1="${f(x + d)}" y1="${f(y - 5)}" x2="${f(x + d)}" y2="${f(y + 5)}" stroke="${col}" stroke-width="1"/>`;
    });
    return s;
  };

  if (mobile) {
    const x = cyls[0].x + cyls[0].r + 13;
    const w = 5;
    let html = '';
    let top = cyls[0].y - cyls[0].r + 1;
    html += `<line x1="${f(x)}" y1="${f(top)}" x2="${f(x)}" y2="${f(cyls[0].y)}" stroke="#FAF8F4" stroke-width="${w}"/>`;
    for (let i = 0; i < cyls.length; i++) {
      const y0 = cyls[i].y;
      const y1 = i < cyls.length - 1 ? cyls[i + 1].y : cyls[i].y + cyls[i].r + 36;
      const col = mix(colors[i], i === 3 ? 0 : 0.55);
      html += `<line x1="${f(x)}" y1="${f(y0)}" x2="${f(x)}" y2="${f(y1)}" stroke="${col}" stroke-width="${w}"/>`;
    }
    const bot = cyls[cyls.length - 1].y + cyls[cyls.length - 1].r + 36;
        html += ticks(x, bot + 10, true);
    svg.innerHTML = html;
    return;
  }

  const off = 11;
  const n = cyls.length;
  const contact = [];
  for (let i = 0; i < n - 1; i++) contact.push(Math.atan2(cyls[i + 1].y - cyls[i].y, cyls[i + 1].x - cyls[i].x));
  const pieces = [];
  for (let i = 0; i < n; i++) {
    const c = cyls[i];
    const outer = i % 2 === 0 ? Math.PI : 0;
    let a0 = i === 0 ? -Math.PI / 2 : contact[i - 1] + Math.PI;
    let a1 = i === n - 1 ? Math.PI / 2 : contact[i];
    const ccw = norm(a1 - a0);
    const outerFrom0 = norm(outer - a0);
    pieces.push({ c, a0, a1, ccw: outerFrom0 <= ccw, rr: c.r + off });
  }
  let html = '';
  const start = pt(cyls[0], -Math.PI / 2, cyls[0].r + off);
  pieces.forEach((p, i) => {
    const rr = p.rr;
    let a0 = p.a0, a1 = p.a1;
    const ext = 0.040;
    if (i === 0) {
      const c = cyls[0];
      const rd = ductR || 36;
      // Start the paper just past the contact between the ducteur and cylinder 01.
      const dy = c.r * (78 / 80) + rd;
      const clear = rd + 4.5 + 1;
      let a = -Math.PI / 2;
      while (a > -Math.PI) {
        const q = pt(c, a, rr);
        if (Math.hypot(q[0] - c.x, q[1] - (c.y - dy)) >= clear) break;
        a -= 0.005;
      }
      a0 = a;
    }
    if (i === n - 1) {
      if (p.ccw) a1 += ext; else a1 -= ext;
    }
    const s0 = pt(p.c, a0, rr), s1 = pt(p.c, a1, rr);
    let sweep, delta;
    if (p.ccw) { sweep = 1; delta = norm(a1 - a0); } else { sweep = 0; delta = norm(a0 - a1); }
    const large = delta > Math.PI ? 1 : 0;
    const col = i === 0 ? '#FAF8F4' : mix(colors[i - 1], 0.55);
    html += `<path d="M${f(s0[0])} ${f(s0[1])} A${f(rr)} ${f(rr)} 0 ${large} ${sweep} ${f(s1[0])} ${f(s1[1])}" stroke="${col}" stroke-width="9" fill="none" stroke-linecap="butt"/>`;
    if (i < n - 1) {
      const nx = cyls[i + 1];
      const aNextStart = contact[i] + Math.PI;
      const e0 = pt(p.c, contact[i], rr);
      const e1 = pt(nx, aNextStart, rr);
      const col2 = mix(colors[i], 0.55);
      html += `<path d="M${f(e0[0])} ${f(e0[1])} L${f(e1[0])} ${f(e1[1])}" stroke="${col2}" stroke-width="9" fill="none"/>`;
    }
  });
  const end = pt(cyls[n - 1], Math.PI / 2, cyls[n - 1].r + off);
  html += `<path d="M${f(end[0])} ${f(end[1] - 2.5)} L${f(end[0])} ${f(end[1] + 70)}" stroke="${mix('#FFD400', 0.7)}" stroke-width="9" fill="none"/>`;
    html += ticks(end[0] + 28, end[1] + 48, true);
  svg.innerHTML = html;
};

var drawReservoir = function () {
  const box = document.querySelector('.ink-reservoir');
  const svg = box.querySelector('.ink-reservoir-svg');
  const lead = box.querySelector('.section-lead');
  const cyl = document.querySelector('.cyl-step .cyl');
  const bb = box.getBoundingClientRect();
  const lb = lead.getBoundingClientRect();
  const cb = cyl.getBoundingClientRect();
  const mobile = window.matchMedia("(max-width: 980px)").matches;
  const f = n => n.toFixed(1);
  const left = mobile ? lb.left - bb.left - 10 : Math.max(lb.left - bb.left - 20, 8 - bb.left);
  const top = lb.top - bb.top - (mobile ? 18 : 24);
  const textRight = lb.right - bb.left;
  const rightTop = mobile ? Math.min(textRight + 8, bb.width + 8) : textRight + 78;
  const rightBot = mobile ? rightTop - 16 : rightTop - 54;
  const bottom = lb.bottom - bb.top + (mobile ? 16 : 22);
  const stroke = '#E6007E';

  const cr = mobile ? 23 : 36;
  ductR = cr;
  const cx = cb.left - bb.left + cb.width / 2;
  const cylTop = cb.top - bb.top + cb.height / 2 - (cb.width / 2) * (78 / 80);
  const cy = cylTop - cr;

  // The trough lips meet the upper sides of the ducteur, which closes the opening.
  const join = -5 * Math.PI / 180;
  const jy = cy - cr * Math.sin(join);
  const jl = cx - cr * Math.cos(join);
  const jr = cx + cr * Math.cos(join);
  const leftSlope = Math.max(left, cx - (mobile ? 46 : 190));
  const rightSlope = Math.min(rightBot, cx + (mobile ? 125 : 140));

  const P = (x, y) => `${f(x)} ${f(y)}`;
  const outline =
    `M${P(jr, jy)} L${P(rightSlope, bottom)} L${P(rightBot, bottom)} L${P(rightTop, top)} ` +
    `L${P(left, top)} L${P(left, bottom)} L${P(leftSlope, bottom)} L${P(jl, jy)}`;
  const fillPath = outline + ` L${P(cx, cy)} Z`;

  // Counterclockwise arrow, opposite to cylinder 01.
  const ar = cr * .52;
  const a0 = -35 * Math.PI / 180;
  const a1 = -150 * Math.PI / 180;
  const pt = (a, r = ar) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const s = pt(a0), e = pt(a1);
  // At the left side, decreasing angle moves downward and slightly left.
  const tx = Math.sin(a1), ty = -Math.cos(a1);
  const len = mobile ? 5 : 7.5, half = mobile ? 2.8 : 3.8;
  const tip = [e[0] + tx * len * .65, e[1] + ty * len * .65];
  const base = [e[0] - tx * len * .35, e[1] - ty * len * .35];
  const nx = Math.cos(a1), ny = Math.sin(a1);
  const h1 = [base[0] + nx * half, base[1] + ny * half];
  const h2 = [base[0] - nx * half, base[1] - ny * half];

  svg.setAttribute('viewBox', `0 0 ${bb.width} ${bb.height}`);
  svg.innerHTML = `
    <defs>
      <linearGradient id="ink-trough-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${f(lb.bottom - bb.top)}" x2="0" y2="${f(cy)}">
        <stop offset="0" stop-color="#E6007E" stop-opacity=".07"/>
        <stop offset="1" stop-color="#E6007E" stop-opacity=".25"/>
      </linearGradient>
    </defs>
    <path d="${fillPath}" fill="url(#ink-trough-fill)" stroke="none"/>
    <path d="${outline}" fill="none" stroke="${stroke}" stroke-width="1" stroke-linejoin="round" opacity=".95"/>
    <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(cr)}" fill="#3c1730" stroke="#E6007E" stroke-width="1.3"/>
    <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(cr * 70 / 78)}" fill="none" stroke="#E6007E" stroke-width=".8" opacity=".45"/>
    <circle cx="${f(cx)}" cy="${f(cy)}" r="${f(cr * 62 / 78)}" fill="none" stroke="rgba(250,248,244,.16)" stroke-width=".8"/>
    <path d="M${P(...s)} A${f(ar)} ${f(ar)} 0 0 0 ${P(...e)}" fill="none" stroke="#F064AE" stroke-width="${mobile ? 1.5 : 1.5}"/>
    <path d="M${P(...tip)} L${P(...h1)} L${P(...h2)} Z" fill="#F064AE"/>
  `;
};

  var pending = false;
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; drawBand(); });
  }
  drawBand();
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  window.addEventListener("pageshow", schedule);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  if ("ResizeObserver" in window) {
    var observer = new ResizeObserver(schedule);
    observer.observe(section);
    observer.observe(section.querySelector(".cyl-steps"));
    observer.observe(section.querySelector(".ink-reservoir"));
  }
})();
