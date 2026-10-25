function nY1() {
  const t = zkt.width,
    e = zkt.height,
    n = 'fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round"',
    i = t - 1;
  return `  <marker id="arrowhead" markerWidth="${t}" markerHeight="${e}" refX="${i}" refY="${e / 2}" orient="auto">
    <polygon points="0 0, ${t} ${e / 2}, 0 ${e}" ${n} />
  </marker>
  <marker id="arrowhead-start" markerWidth="${t}" markerHeight="${e}" refX="1" refY="${e / 2}" orient="auto-start-reverse">
    <polygon points="${t} 0, 0 ${e / 2}, ${t} ${e}" ${n} />
  </marker>`;
}
function iY1(t) {
  const e = zkt.width,
    n = zkt.height,
    i = Ene(t),
    r = `fill="${i}" stroke="${i}" stroke-width="0.75" stroke-linejoin="round"`,
    s = e - 1,
    o = YYh(t);
  return `  <marker id="arrowhead-${o}" markerWidth="${e}" markerHeight="${n}" refX="${s}" refY="${n / 2}" orient="auto">
    <polygon points="0 0, ${e} ${n / 2}, 0 ${n}" ${r} />
  </marker>
  <marker id="arrowhead-start-${o}" markerWidth="${e}" markerHeight="${n}" refX="1" refY="${n / 2}" orient="auto-start-reverse">
    <polygon points="${e} 0, 0 ${n / 2}, ${e} ${n}" ${r} />
  </marker>`;
}
function YYh(t) {
  return t.replace(/[^a-zA-Z0-9]/g, e => e.charCodeAt(0).toString(16));
}
function XYh(t, e) {
  const n = GS.groupHeader + 16,
    i = [];
  i.push(`<g class="subgraph" data-id="${Ene(t.id)}" data-label="${Ene(t.label)}">`), i.push(`  <rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), i.push(`  <rect x="${t.x}" y="${t.y}" width="${t.width}" height="${n}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), i.push("  " + nae(t.label, t.x + 12, t.y + n / 2, GS.groupHeader, `font-size="${GS.groupHeader}" font-weight="${AD.groupHeader}" fill="var(--_text-sec)"`));
  for (const r of t.children) i.push(XYh(r, e));
  return i.push("</g>"), i.join(`
`);
}
function rY1(t) {
  if (t.points.length < 2) return "";
  const e = sY1(t.points),
    n = t.style === "dotted" ? ' stroke-dasharray="4 4"' : "",
    i = t.style === "thick" ? gF.connector * 2 : gF.connector,
    r = Ene(t.inlineStyle?.stroke ?? "var(--_line)"),
    s = Ene(t.inlineStyle?.["stroke-width"] ?? String(i)),
    o = t.inlineStyle?.stroke ? `-${YYh(t.inlineStyle.stroke)}` : "";
  let a = "";
  t.hasArrowEnd && (a += ` marker-end="url(#arrowhead${o})"`), t.hasArrowStart && (a += ` marker-start="url(#arrowhead-start${o})"`);
  const l = ['class="edge"', `data-from="${Ene(t.source)}"`, `data-to="${Ene(t.target)}"`, `data-style="${t.style}"`, `data-arrow-start="${t.hasArrowStart}"`, `data-arrow-end="${t.hasArrowEnd}"`];
  return t.label && l.push(`data-label="${Ene(t.label)}"`), `<polyline ${l.join(" ")} points="${e}" fill="none" stroke="${r}" stroke-width="${s}"${n}${a} />`;
}
function sY1(t) {
  return t.map(e => `${e.x},${e.y}`).join(" ");
}
function oY1(t, e) {
  const n = t.labelPosition ?? aY1(t.points),
    i = t.label,
    r = 8,
    s = Ukt(i, GS.edgeLabel, AD.edgeLabel),
    o = dV1(i, n.x, n.y, s.width, s.height, GS.edgeLabel, r, `text-anchor="middle" font-size="${GS.edgeLabel}" font-weight="${AD.edgeLabel}" fill="var(--_text-sec)"`, 'rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1"');
  return `<g class="edge-label" data-from="${Ene(t.source)}" data-to="${Ene(t.target)}" data-label="${Ene(i)}">
  ${o.replace(/\n/g, `
  `)}
</g>`;
}
function aY1(t) {
  if (t.length === 0) return {
    x: 0,
    y: 0
  };
  if (t.length === 1) return t[0];
  let e = 0;
  for (let i = 1; i < t.length; i++) e += QYh(t[i - 1], t[i]);
  let n = e / 2;
  for (let i = 1; i < t.length; i++) {
    const r = QYh(t[i - 1], t[i]);
    if (n <= r) {
      const s = n / r;
      return {
        x: t[i - 1].x + s * (t[i].x - t[i - 1].x),
        y: t[i - 1].y + s * (t[i].y - t[i - 1].y)
      };
    }
    n -= r;
  }
  return t[t.length - 1];
}
function QYh(t, e) {
  return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function lY1(t, e) {
  const n = cY1(t),
    i = CY1(t, e),
    r = [];
  return r.push(`<g class="node" data-id="${Ene(t.id)}" data-label="${Ene(t.label)}" data-shape="${t.shape}">`), r.push(`  ${n.replace(/\n/g, `
  `)}`), i && r.push(`  ${i.replace(/\n/g, `
  `)}`), r.push("</g>"), r.join(`
`);
}
function cY1(t) {
  const {
      x: e,
      y: n,
      width: i,
      height: r,
      shape: s,
      inlineStyle: o
    } = t,
    a = Ene(o?.fill ?? "var(--_node-fill)"),
    l = Ene(o?.stroke ?? "var(--_node-stroke)"),
    c = Ene(o?.["stroke-width"] ?? String(gF.innerBox));
  switch (s) {
    case "diamond":
      return mY1(e, n, i, r, a, l, c);
    case "rounded":
      return dY1(e, n, i, r, a, l, c);
    case "stadium":
      return hY1(e, n, i, r, a, l, c);
    case "circle":
      return pY1(e, n, i, r, a, l, c);
    case "subroutine":
      return fY1(e, n, i, r, a, l, c);
    case "doublecircle":
      return gY1(e, n, i, r, a, l, c);
    case "hexagon":
      return vY1(e, n, i, r, a, l, c);
    case "cylinder":
      return _Y1(e, n, i, r, a, l, c);
    case "asymmetric":
      return bY1(e, n, i, r, a, l, c);
    case "trapezoid":
      return yY1(e, n, i, r, a, l, c);
    case "trapezoid-alt":
      return SY1(e, n, i, r, a, l, c);
    case "state-start":
      return kY1(e, n, i, r);
    case "state-end":
      return wY1(e, n, i, r);
    case "rectangle":
    default:
      return uY1(e, n, i, r, a, l, c);
  }
}
function uY1(t, e, n, i, r, s, o) {
  return `<rect x="${t}" y="${e}" width="${n}" height="${i}" rx="0" ry="0" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function dY1(t, e, n, i, r, s, o) {
  return `<rect x="${t}" y="${e}" width="${n}" height="${i}" rx="6" ry="6" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function hY1(t, e, n, i, r, s, o) {
  const a = i / 2;
  return `<rect x="${t}" y="${e}" width="${n}" height="${i}" rx="${a}" ry="${a}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function pY1(t, e, n, i, r, s, o) {
  const a = t + n / 2,
    l = e + i / 2,
    c = Math.min(n, i) / 2;
  return `<circle cx="${a}" cy="${l}" r="${c}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function mY1(t, e, n, i, r, s, o) {
  const a = t + n / 2,
    l = e + i / 2,
    c = n / 2,
    u = i / 2;
  return `<polygon points="${[`${a},${l - u}`, `${a + c},${l}`, `${a},${l + u}`, `${a - c},${l}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function fY1(t, e, n, i, r, s, o) {
  return `<rect x="${t}" y="${e}" width="${n}" height="${i}" rx="0" ry="0" fill="${r}" stroke="${s}" stroke-width="${o}" />
<line x1="${t + 8}" y1="${e}" x2="${t + 8}" y2="${e + i}" stroke="${s}" stroke-width="${o}" />
<line x1="${t + n - 8}" y1="${e}" x2="${t + n - 8}" y2="${e + i}" stroke="${s}" stroke-width="${o}" />`;
}
function gY1(t, e, n, i, r, s, o) {
  const a = t + n / 2,
    l = e + i / 2,
    c = Math.min(n, i) / 2,
    u = c - 5;
  return `<circle cx="${a}" cy="${l}" r="${c}" fill="${r}" stroke="${s}" stroke-width="${o}" />
<circle cx="${a}" cy="${l}" r="${u}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function vY1(t, e, n, i, r, s, o) {
  const a = i / 4;
  return `<polygon points="${[`${t + a},${e}`, `${t + n - a},${e}`, `${t + n},${e + i / 2}`, `${t + n - a},${e + i}`, `${t + a},${e + i}`, `${t},${e + i / 2}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function _Y1(t, e, n, i, r, s, o) {
  const l = t + n / 2,
    c = e + 7,
    u = i - 14;
  return `<rect x="${t}" y="${c}" width="${n}" height="${u}" fill="${r}" stroke="none" />
<line x1="${t}" y1="${c}" x2="${t}" y2="${c + u}" stroke="${s}" stroke-width="${o}" />
<line x1="${t + n}" y1="${c}" x2="${t + n}" y2="${c + u}" stroke="${s}" stroke-width="${o}" />
<ellipse cx="${l}" cy="${e + i - 7}" rx="${n / 2}" ry="7" fill="${r}" stroke="${s}" stroke-width="${o}" />
<ellipse cx="${l}" cy="${c}" rx="${n / 2}" ry="7" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function bY1(t, e, n, i, r, s, o) {
  return `<polygon points="${[`${t + 12},${e}`, `${t + n},${e}`, `${t + n},${e + i}`, `${t + 12},${e + i}`, `${t},${e + i / 2}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function yY1(t, e, n, i, r, s, o) {
  const a = n * .15;
  return `<polygon points="${[`${t + a},${e}`, `${t + n - a},${e}`, `${t + n},${e + i}`, `${t},${e + i}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function SY1(t, e, n, i, r, s, o) {
  const a = n * .15;
  return `<polygon points="${[`${t},${e}`, `${t + n},${e}`, `${t + n - a},${e + i}`, `${t + a},${e + i}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function kY1(t, e, n, i) {
  const r = t + n / 2,
    s = e + i / 2,
    o = Math.min(n, i) / 2 - 2;
  return `<circle cx="${r}" cy="${s}" r="${o}" fill="var(--_text)" stroke="none" />`;
}
function wY1(t, e, n, i) {
  const r = t + n / 2,
    s = e + i / 2,
    o = Math.min(n, i) / 2 - 2,
    a = o - 4;
  return `<circle cx="${r}" cy="${s}" r="${o}" fill="none" stroke="var(--_text)" stroke-width="${gF.innerBox * 2}" />
<circle cx="${r}" cy="${s}" r="${a}" fill="var(--_text)" stroke="none" />`;
}
function CY1(t, e) {
  if ((t.shape === "state-start" || t.shape === "state-end") && !t.label) return "";
  const n = t.x + t.width / 2,
    i = t.y + t.height / 2,
    r = Ene(t.inlineStyle?.color ?? "var(--_text)");
  return nae(t.label, n, i, GS.nodeLabel, `text-anchor="middle" font-size="${GS.nodeLabel}" font-weight="${AD.nodeLabel}" fill="${r}"`);
}
function Ene(t) {
  return t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function TY1(t, e = {}) {
  if (t.actors.length === 0) return {
    width: 0,
    height: 0,
    actors: [],
    lifelines: [],
    messages: [],
    activations: [],
    blocks: [],
    notes: []
  };
  const n = t.actors.map(P => {
      const M = rae(P.label, GS.nodeLabel, AD.nodeLabel);
      return Math.max(M + wA.actorPadX * 2, 80);
    }),
    i = [];
  let r = wA.padding + n[0] / 2;
  for (let P = 0; P < t.actors.length; P++) {
    if (P > 0) {
      const M = Math.max(wA.actorGap, (n[P - 1] + n[P]) / 2 + 40);
      r += M;
    }
    i.push(r);
  }
  const s = new Map();
  for (let P = 0; P < t.actors.length; P++) s.set(t.actors[P].id, P);
  const o = wA.padding,
    a = t.actors.map((P, M) => ({
      id: P.id,
      label: P.label,
      type: P.type,
      x: i[M],
      y: o,
      width: n[M],
      height: wA.actorHeight
    }));
  let l = o + wA.actorHeight + wA.headerGap;
  const c = [],
    u = new Map();
  for (const P of t.blocks) {
    const M = u.get(P.startIndex) ?? 0;
    u.set(P.startIndex, Math.max(M, wA.blockHeaderExtra));
    for (const N of P.dividers) {
      const O = u.get(N.index) ?? 0;
      u.set(N.index, Math.max(O, wA.dividerExtra));
    }
  }
  const d = new Map();
  for (const P of t.notes) {
    const M = d.get(P.afterIndex) ?? [];
    M.push(P), d.set(P.afterIndex, M);
  }
  const h = [],
    p = new Map(),
    f = [],
    g = 4;
  for (let P = 0; P < t.messages.length; P++) {
    const M = t.messages[P],
      N = s.get(M.from) ?? 0,
      O = s.get(M.to) ?? 0,
      U = M.from === M.to,
      j = u.get(P) ?? 0;
    j > 0 && (l += j);
    const $ = i[N],
      H = i[O];
    if (c.push({
      from: M.from,
      to: M.to,
      label: M.label,
      lineStyle: M.lineStyle,
      arrowHead: M.arrowHead,
      x1: $,
      x2: H,
      y: l,
      isSelf: U
    }), M.activate) {
      p.has(M.to) || p.set(M.to, []);
      const z = p.get(M.to),
        K = z.length;
      z.push({
        startY: l,
        depth: K
      });
    }
    if (M.deactivate) {
      const z = p.get(M.from);
      if (z && z.length > 0) {
        const {
            startY: K,
            depth: G
          } = z.pop(),
          Y = s.get(M.from) ?? 0,
          Q = G * g;
        f.push({
          actorId: M.from,
          x: i[Y] - wA.activationWidth / 2 + Q,
          topY: K,
          bottomY: l,
          width: wA.activationWidth
        });
      }
    }
    l += U ? wA.selfMessageHeight + wA.messageRowHeight : wA.messageRowHeight;
    const W = d.get(P);
    if (W && W.length > 0) {
      const z = U ? wA.selfMessageHeight : 0;
      let K = c[P].y + z + 8;
      for (const G of W) {
        const Y = Math.max(wA.noteWidth, rae(G.text, GS.edgeLabel, AD.edgeLabel) + wA.notePadX * 2),
          Q = GS.edgeLabel + wA.notePadY * 2,
          X = s.get(G.actorIds[0] ?? "") ?? 0;
        let ee;
        if (G.position === "left") ee = i[X] - n[X] / 2 - Y - wA.noteGap;else if (G.position === "right") ee = i[X] + n[X] / 2 + wA.noteGap;else if (G.actorIds.length > 1) {
          const te = s.get(G.actorIds[G.actorIds.length - 1] ?? "") ?? X;
          ee = (i[X] + i[te]) / 2 - Y / 2;
        } else ee = i[X] - Y / 2;
        h.push({
          text: G.text,
          x: ee,
          y: K,
          width: Y,
          height: Q,
          position: G.position,
          actors: G.actorIds
        }), K += Q + 4;
      }
      l = Math.max(l, K + wA.messageRowHeight / 2);
    }
  }
  for (const [P, M] of p) for (const {
    startY: N,
    depth: O
  } of M) {
    const U = s.get(P) ?? 0,
      j = O * g;
    f.push({
      actorId: P,
      x: i[U] - wA.activationWidth / 2 + j,
      topY: N,
      bottomY: l - wA.messageRowHeight / 2,
      width: wA.activationWidth
    });
  }
  const _ = t.blocks.map(P => {
      const M = c[P.startIndex],
        N = c[P.endIndex],
        O = (M?.y ?? l) - wA.blockPadTop,
        U = (N?.y ?? l) + wA.blockPadBottom + 12,
        j = new Set();
      for (let G = P.startIndex; G <= P.endIndex; G++) {
        const Y = t.messages[G];
        Y && (j.add(s.get(Y.from) ?? 0), j.add(s.get(Y.to) ?? 0));
      }
      if (j.size === 0) for (let G = 0; G < t.actors.length; G++) j.add(G);
      const $ = Math.min(...j),
        H = Math.max(...j),
        W = i[$] - n[$] / 2 - wA.blockPadX,
        z = i[H] + n[H] / 2 + wA.blockPadX,
        K = P.dividers.map(G => {
          const Y = c[G.index],
            Q = Y?.y ?? l;
          let X = 28;
          if (G.label && Y?.label) {
            const ee = `[${G.label}]`,
              te = rae(ee, GS.edgeLabel, AD.edgeLabel),
              ie = W + 8,
              re = ie + te,
              se = rae(Y.label, GS.edgeLabel, AD.edgeLabel),
              oe = Y.isSelf ? Y.x1 + 36 : (Y.x1 + Y.x2) / 2 - se / 2,
              le = oe + se;
            re > oe && ie < le && (X = 36);
          }
          return {
            y: Q - X,
            label: G.label
          };
        });
      return {
        type: P.type,
        label: P.label,
        x: W,
        y: O,
        width: z - W,
        height: U - O,
        dividers: K
      };
    }),
    b = h,
    y = l + wA.padding;
  let S = wA.padding,
    k = 0;
  for (const P of a) S = Math.min(S, P.x - P.width / 2), k = Math.max(k, P.x + P.width / 2);
  for (const P of _) S = Math.min(S, P.x), k = Math.max(k, P.x + P.width);
  for (const P of b) S = Math.min(S, P.x), k = Math.max(k, P.x + P.width);
  for (const P of c) if (P.isSelf && P.label) {
    const O = P.x1 + 30 + 8,
      U = rae(P.label, GS.edgeLabel, AD.edgeLabel);
    k = Math.max(k, O + U + 8);
  }
  const w = S < wA.padding ? wA.padding - S : 0;
  if (w > 0) {
    for (const P of a) P.x += w;
    for (const P of c) P.x1 += w, P.x2 += w;
    for (const P of f) P.x += w;
    for (const P of _) P.x += w;
    for (const P of b) P.x += w;
    for (let P = 0; P < i.length; P++) i[P] += w;
  }
  const T = t.actors.map((P, M) => ({
      actorId: P.id,
      x: i[M],
      topY: o + wA.actorHeight,
      bottomY: y - wA.padding
    })),
    I = k + w + wA.padding,
    A = y;
  return {
    width: Math.max(I, 200),
    height: Math.max(A, 100),
    actors: a,
    lifelines: T,
    messages: c,
    activations: f,
    blocks: _,
    notes: b
  };
}
function EY1(t, e, n = "Inter", i = !1) {
  const r = [];
  r.push(igi(t.width, t.height, e, i)), r.push(ngi(n, !1)), r.push("<defs>"), r.push(IY1()), r.push("</defs>");
  for (const s of t.blocks) r.push(MY1(s));
  for (const s of t.lifelines) r.push(AY1(s));
  for (const s of t.activations) r.push(RY1(s));
  for (const s of t.messages) r.push(PY1(s));
  for (const s of t.notes) r.push(DY1(s));
  for (const s of t.actors) r.push(xY1(s));
  return r.push("</svg>"), r.join(`
`);
}
function IY1() {
  const t = zkt.width,
    e = zkt.height;
  return `  <marker id="seq-arrow" markerWidth="${t}" markerHeight="${e}" refX="${t}" refY="${e / 2}" orient="auto-start-reverse">
    <polygon points="0 0, ${t} ${e / 2}, 0 ${e}" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="${t}" markerHeight="${e}" refX="${t}" refY="${e / 2}" orient="auto-start-reverse">
    <polyline points="0 0, ${t} ${e / 2}, 0 ${e}" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>`;
}
function xY1(t) {
  const {
      id: e,
      x: n,
      y: i,
      width: r,
      height: s,
      label: o,
      type: a
    } = t,
    l = [];
  if (l.push(`<g class="actor" data-id="${A5e(e)}" data-label="${A5e(o)}" data-type="${a}">`), a === "actor") {
    const c = s / 24 * .9,
      u = n - 12 * c,
      d = i + (s - 24 * c) / 2,
      h = gF.outerBox / c,
      p = "var(--_line)";
    l.push(`  <g transform="translate(${u},${d}) scale(${c})">
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="${p}" stroke-width="${h}" />
    <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="none" stroke="${p}" stroke-width="${h}" />
    <path d="M5.62842 18.3563C7.08963 17.0398 9.39997 16 12 16C14.6 16 16.9104 17.0398 18.3716 18.3563" fill="none" stroke="${p}" stroke-width="${h}" />
  </g>`), l.push("  " + nae(o, n, i + s + 14, GS.nodeLabel, `font-size="${GS.nodeLabel}" text-anchor="middle" font-weight="${AD.nodeLabel}" fill="var(--_text)"`));
  } else {
    const c = n - r / 2;
    l.push(`  <rect x="${c}" y="${i}" width="${r}" height="${s}" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), l.push("  " + nae(o, n, i + s / 2, GS.nodeLabel, `font-size="${GS.nodeLabel}" text-anchor="middle" font-weight="${AD.nodeLabel}" fill="var(--_text)"`));
  }
  return l.push("</g>"), l.join(`
`);
}
function AY1(t) {
  return `<line class="lifeline" data-actor="${A5e(t.actorId)}" x1="${t.x}" y1="${t.topY}" x2="${t.x}" y2="${t.bottomY}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`;
}
function RY1(t) {
  return `<rect class="activation" data-actor="${A5e(t.actorId)}" x="${t.x}" y="${t.topY}" width="${t.width}" height="${t.bottomY - t.topY}" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />`;
}
function PY1(t) {
  const e = [],
    n = t.lineStyle === "dashed" ? ' stroke-dasharray="6 4"' : "",
    i = t.arrowHead === "filled" ? "seq-arrow" : "seq-arrow-open";
  if (e.push(`<g class="message" data-from="${A5e(t.from)}" data-to="${A5e(t.to)}" data-label="${A5e(t.label)}" data-line-style="${t.lineStyle}" data-arrow-head="${t.arrowHead}" data-self="${t.isSelf}">`), t.isSelf) e.push(`  <polyline points="${t.x1},${t.y} ${t.x1 + 30},${t.y} ${t.x1 + 30},${t.y + 20} ${t.x2},${t.y + 20}" fill="none" stroke="var(--_line)" stroke-width="${gF.connector}"${n} marker-end="url(#${i})" />`), e.push("  " + nae(t.label, t.x1 + 30 + 8, t.y + 20 / 2, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="start" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));else {
    e.push(`  <line x1="${t.x1}" y1="${t.y}" x2="${t.x2}" y2="${t.y}" stroke="var(--_line)" stroke-width="${gF.connector}"${n} marker-end="url(#${i})" />`);
    const r = (t.x1 + t.x2) / 2;
    e.push("  " + nae(t.label, r, t.y - 10, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="middle" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return e.push("</g>"), e.join(`
`);
}
function MY1(t) {
  const e = [],
    n = t.label ? ` data-label="${A5e(t.label)}"` : "";
  e.push(`<g class="block" data-type="${A5e(t.type)}"${n}>`), e.push(`  <rect x="${t.x}" y="${t.y}" width="${t.width}" height="${t.height}" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`);
  const i = `${t.type}${t.label ? ` [${t.label}]` : ""}`,
    r = i.split(`
`)[0],
    s = rae(r, GS.edgeLabel, AD.groupHeader) + 16,
    o = 18;
  e.push(`  <rect x="${t.x}" y="${t.y}" width="${s}" height="${o}" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), e.push("  " + nae(i, t.x + 6, t.y + o / 2, GS.edgeLabel, `font-size="${GS.edgeLabel}" font-weight="${AD.groupHeader}" fill="var(--_text-sec)"`));
  for (const a of t.dividers) e.push(`  <line x1="${t.x}" y1="${a.y}" x2="${t.x + t.width}" y2="${a.y}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`), a.label && e.push("  " + nae(`[${a.label}]`, t.x + 8, a.y + 14, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="start" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));
  return e.push("</g>"), e.join(`
`);
}
function DY1(t) {
  const {
      x: n,
      y: i,
      width: r,
      height: s
    } = t,
    o = t.actors && t.actors.length > 0 ? ` data-actors="${t.actors.map(A5e).join(",")}"` : "",
    a = t.position ? ` data-position="${A5e(t.position)}"` : "",
    l = [`${n},${i}`, `${n + r - 6},${i}`, `${n + r},${i + 6}`, `${n + r},${i + s}`, `${n},${i + s}`].join(" ");
  return `<g class="note"${a}${o}>
  <polygon points="${l}" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />
  <polygon points="${n + r - 6},${i} ${n + r},${i + 6} ${n + r - 6},${i + 6}" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />
  ${nae(t.text, n + r / 2, i + s / 2, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="middle" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`)}
</g>`;
}
function A5e(t) {
  return t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function NY1(t, e) {
  const n = new Map();
  for (const r of t.classes) {
    const s = r.annotation ? Y8.headerBaseHeight + Y8.annotationHeight : Y8.headerBaseHeight,
      o = r.attributes.length > 0 ? r.attributes.length * Y8.memberRowHeight + Y8.sectionPadY : Y8.emptySectionHeight,
      a = r.methods.length > 0 ? r.methods.length * Y8.memberRowHeight + Y8.sectionPadY : Y8.emptySectionHeight,
      l = rae(r.label, GS.nodeLabel, AD.nodeLabel),
      c = ZYh(r.attributes),
      u = ZYh(r.methods),
      d = Math.max(Y8.minWidth, l + Y8.boxPadX * 2, c + Y8.boxPadX * 2, u + Y8.boxPadX * 2),
      h = s + o + a;
    n.set(r.id, {
      width: d,
      height: h,
      headerHeight: s,
      attrHeight: o,
      methodHeight: a
    });
  }
  const i = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.spacing.nodeNode": String(Y8.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(Y8.layerSpacing),
      "elk.padding": `[top=${Y8.padding},left=${Y8.padding},bottom=${Y8.padding},right=${Y8.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const r of t.classes) {
    const s = n.get(r.id);
    i.children.push({
      id: r.id,
      width: s.width,
      height: s.height
    });
  }
  for (let r = 0; r < t.relationships.length; r++) {
    const s = t.relationships[r],
      o = {
        id: `e${r}`,
        sources: [s.from],
        targets: [s.to]
      };
    if (s.label) {
      const a = Ukt(s.label, GS.edgeLabel, AD.edgeLabel);
      o.labels = [{
        text: s.label,
        width: a.width + 8,
        height: a.height + 6
      }];
    }
    i.edges.push(o);
  }
  return {
    elkGraph: i,
    classSizes: n
  };
}
function LY1(t, e, n) {
  const i = new Map();
  for (const o of e.classes) i.set(o.id, o);
  const r = [];
  for (const o of t.children ?? []) {
    const a = i.get(o.id);
    if (a) {
      const l = n.get(a.id);
      r.push({
        id: a.id,
        label: a.label,
        annotation: a.annotation,
        attributes: a.attributes,
        methods: a.methods,
        x: o.x ?? 0,
        y: o.y ?? 0,
        width: o.width ?? l.width,
        height: o.height ?? l.height,
        headerHeight: l.headerHeight,
        attrHeight: l.attrHeight,
        methodHeight: l.methodHeight
      });
    }
  }
  const s = [];
  for (let o = 0; o < (t.edges?.length ?? 0); o++) {
    const a = t.edges[o],
      l = e.relationships[o],
      c = [];
    if (a.sections && a.sections.length > 0) {
      const d = a.sections[0];
      if (c.push({
        x: d.startPoint.x,
        y: d.startPoint.y
      }), d.bendPoints) for (const h of d.bendPoints) c.push({
        x: h.x,
        y: h.y
      });
      c.push({
        x: d.endPoint.x,
        y: d.endPoint.y
      });
    }
    let u;
    if (a.labels && a.labels.length > 0) {
      const d = a.labels[0];
      d.x != null && d.y != null && (u = {
        x: d.x + (d.width ?? 0) / 2,
        y: d.y + (d.height ?? 0) / 2
      });
    }
    s.push({
      from: l.from,
      to: l.to,
      type: l.type,
      markerAt: l.markerAt,
      label: l.label,
      fromCardinality: l.fromCardinality,
      toCardinality: l.toCardinality,
      points: c,
      labelPosition: u
    });
  }
  return {
    width: t.width ?? 600,
    height: t.height ?? 400,
    classes: r,
    relationships: s
  };
}
function OY1(t, e = {}) {
  if (t.classes.length === 0) return {
    width: 0,
    height: 0,
    classes: [],
    relationships: []
  };
  const {
      elkGraph: n,
      classSizes: i
    } = NY1(t, e),
    r = V1a(n);
  return LY1(r, t, i);
}
function ZYh(t) {
  if (t.length === 0) return 0;
  let e = 0;
  for (const n of t) {
    const i = FY1(n),
      r = FYh(i, Y8.memberFontSize);
    r > e && (e = r);
  }
  return e;
}
function FY1(t) {
  const e = t.visibility ? `${t.visibility} ` : "",
    n = t.isMethod ? `${t.name}(${t.params || ""})` : t.name,
    i = t.type ? `: ${t.type}` : "";
  return `${e}${n}${i}`;
}
function BY1(t, e, n = "Inter", i = !1) {
  const r = [];
  r.push(igi(t.width, t.height, e, i)), r.push(ngi(n, !0)), r.push("<defs>"), r.push(UY1()), r.push("</defs>");
  for (const s of t.relationships) r.push($Y1(s));
  for (const s of t.classes) r.push(jY1(s));
  for (const s of t.relationships) r.push(GY1(s));
  return r.push("</svg>"), r.join(`
`);
}
function UY1() {
  return `  <marker id="cls-inherit" markerWidth="12" markerHeight="10" refX="12" refY="5" orient="auto-start-reverse">
    <polygon points="0 0, 12 5, 0 10" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>
  <marker id="cls-composition" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">
    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="1" />
  </marker>
  <marker id="cls-aggregation" markerWidth="12" markerHeight="10" refX="0" refY="5" orient="auto-start-reverse">
    <polygon points="6 0, 12 5, 6 10, 0 5" fill="var(--bg)" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>
  <marker id="cls-arrow" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto-start-reverse">
    <polyline points="0 0, 8 3, 0 6" fill="none" stroke="var(--_arrow)" stroke-width="1.5" />
  </marker>`;
}
function jY1(t) {
  const {
      x: e,
      y: n,
      width: i,
      height: r,
      headerHeight: s,
      attrHeight: o,
      methodHeight: a
    } = t,
    l = [],
    c = t.annotation ? ` data-annotation="${Gkt(t.annotation)}"` : "";
  l.push(`<g class="class-node" data-id="${Gkt(t.id)}" data-label="${Gkt(t.label)}"${c}>`), l.push(`  <rect x="${e}" y="${n}" width="${i}" height="${r}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`), l.push(`  <rect x="${e}" y="${n}" width="${i}" height="${s}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${gF.outerBox}" />`);
  let u = n + s / 2;
  if (t.annotation) {
    const f = n + 12;
    l.push(`  <text x="${e + i / 2}" y="${f}" text-anchor="middle" dy="${xne}" font-size="${fgi.annotationSize}" font-weight="${fgi.annotationWeight}" font-style="italic" fill="var(--_text-muted)">&lt;&lt;${ggi(t.annotation)}&gt;&gt;</text>`), u = n + s / 2 + 6;
  }
  l.push("  " + nae(t.label, e + i / 2, u, GS.nodeLabel, `text-anchor="middle" font-size="${GS.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const d = n + s;
  l.push(`  <line x1="${e}" y1="${d}" x2="${e + i}" y2="${d}" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />`);
  const h = 20;
  for (let f = 0; f < t.attributes.length; f++) {
    const g = t.attributes[f],
      _ = d + 4 + f * h + h / 2;
    l.push("  " + JYh(g, e + Y8.boxPadX, _));
  }
  const p = d + o;
  l.push(`  <line x1="${e}" y1="${p}" x2="${e + i}" y2="${p}" stroke="var(--_node-stroke)" stroke-width="${gF.innerBox}" />`);
  for (let f = 0; f < t.methods.length; f++) {
    const g = t.methods[f],
      _ = p + 4 + f * h + h / 2;
    l.push("  " + JYh(g, e + Y8.boxPadX, _));
  }
  return l.push("</g>"), l.join(`
`);
}
function JYh(t, e, n) {
  const i = t.isAbstract ? ' font-style="italic"' : "",
    r = t.isStatic ? ' text-decoration="underline"' : "",
    s = [];
  t.visibility && s.push(`<tspan fill="var(--_text-faint)">${ggi(t.visibility)} </tspan>`);
  const o = t.isMethod ? `${t.name}(${t.params || ""})` : t.name;
  return s.push(`<tspan fill="var(--_text-sec)">${ggi(o)}</tspan>`), t.type && (s.push('<tspan fill="var(--_text-faint)">: </tspan>'), s.push(`<tspan fill="var(--_text-muted)">${ggi(t.type)}</tspan>`)), `<text x="${e}" y="${n}" class="mono" dy="${xne}" font-size="${fgi.memberSize}" font-weight="${fgi.memberWeight}"${i}${r}>${s.join("")}</text>`;
}
function $Y1(t) {
  if (t.points.length < 2) return "";
  const e = t.points.map(o => `${o.x},${o.y}`).join(" "),
    i = t.type === "dependency" || t.type === "realization" ? ' stroke-dasharray="6 4"' : "",
    r = HY1(t.type, t.markerAt),
    s = ['class="class-relationship"', `data-from="${Gkt(t.from)}"`, `data-to="${Gkt(t.to)}"`, `data-type="${t.type}"`, `data-marker-at="${t.markerAt}"`];
  return t.label && s.push(`data-label="${Gkt(t.label)}"`), t.fromCardinality && s.push(`data-from-cardinality="${Gkt(t.fromCardinality)}"`), t.toCardinality && s.push(`data-to-cardinality="${Gkt(t.toCardinality)}"`), `<polyline ${s.join(" ")} points="${e}" fill="none" stroke="var(--_line)" stroke-width="${gF.connector}"${i}${r} />`;
}
function HY1(t, e) {
  const n = WY1(t);
  return n ? e === "from" ? ` marker-start="url(#${n})"` : ` marker-end="url(#${n})"` : "";
}
function WY1(t) {
  switch (t) {
    case "inheritance":
    case "realization":
      return "cls-inherit";
    case "composition":
      return "cls-composition";
    case "aggregation":
      return "cls-aggregation";
    case "association":
    case "dependency":
      return "cls-arrow";
    default:
      return null;
  }
}
function GY1(t) {
  if (!t.label && !t.fromCardinality && !t.toCardinality || t.points.length < 2) return "";
  const e = [];
  if (t.label) {
    const n = t.labelPosition ?? qY1(t.points);
    e.push(nae(t.label, n.x, n.y - 8, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="middle" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (t.fromCardinality) {
    const n = t.points[0],
      i = t.points[1],
      r = eXh(n, i);
    e.push(nae(t.fromCardinality, n.x + r.x, n.y + r.y, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="middle" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (t.toCardinality) {
    const n = t.points[t.points.length - 1],
      i = t.points[t.points.length - 2],
      r = eXh(n, i);
    e.push(nae(t.toCardinality, n.x + r.x, n.y + r.y, GS.edgeLabel, `font-size="${GS.edgeLabel}" text-anchor="middle" font-weight="${AD.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return e.join(`
`);
}
function qY1(t) {
  if (t.length === 0) return {
    x: 0,
    y: 0
  };
  const e = Math.floor(t.length / 2);
  return t[e];
}
function eXh(t, e) {
  const n = e.x - t.x,
    i = e.y - t.y;
  return Math.abs(n) > Math.abs(i) ? {
    x: n > 0 ? 14 : -14,
    y: -10
  } : {
    x: -14,
    y: i > 0 ? 14 : -14
  };
}
function Gkt(t) {
  return t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function zY1(t, e) {
  const n = new Map();
  for (const r of t.entities) {
    const s = rae(r.label, GS.nodeLabel, AD.nodeLabel);
    let o = 0;
    for (const c of r.attributes) {
      const u = `${c.type}  ${c.name}${c.keys.length > 0 ? "  " + c.keys.join(",") : ""}`,
        d = FYh(u, Bhe.attrFontSize);
      d > o && (o = d);
    }
    const a = Math.max(Bhe.minWidth, s + Bhe.boxPadX * 2, o + Bhe.boxPadX * 2),
      l = Bhe.headerHeight + Math.max(r.attributes.length, 1) * Bhe.rowHeight;
    n.set(r.id, {
      width: a,
      height: l
    });
  }
  const i = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": String(Bhe.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(Bhe.layerSpacing),
      "elk.padding": `[top=${Bhe.padding},left=${Bhe.padding},bottom=${Bhe.padding},right=${Bhe.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const r of t.entities) {
    const s = n.get(r.id);
    i.children.push({
      id: r.id,
      width: s.width,
      height: s.height
    });
  }
  for (let r = 0; r < t.relationships.length; r++) {
    const s = t.relationships[r],
      o = Ukt(s.label, GS.edgeLabel, AD.edgeLabel),
      a = {
        id: `e${r}`,
        sources: [s.entity1],
        targets: [s.entity2]
      };
    s.label && (a.labels = [{
      text: s.label,
      width: o.width + 8,
      height: o.height + 6
    }]), i.edges.push(a);
  }
  return {
    elkGraph: i,
    entitySizes: n
  };
}
function VY1(t, e, n) {
  const i = new Map();
  for (const o of e.entities) i.set(o.id, o);
  const r = [];
  for (const o of t.children ?? []) {
    const a = i.get(o.id);
    a && r.push({
      id: a.id,
      label: a.label,
      attributes: a.attributes,
      x: o.x ?? 0,
      y: o.y ?? 0,
      width: o.width ?? n.get(a.id).width,
      height: o.height ?? n.get(a.id).height,
      headerHeight: Bhe.headerHeight,
      rowHeight: Bhe.rowHeight
    });
  }
  const s = [];
  for (let o = 0; o < (t.edges?.length ?? 0); o++) {
    const a = t.edges[o],
      l = e.relationships[o],
      c = [];
    if (a.sections && a.sections.length > 0) {
      const u = a.sections[0];
      if (c.push({
        x: u.startPoint.x,
        y: u.startPoint.y
      }), u.bendPoints) for (const d of u.bendPoints) c.push({
        x: d.x,
        y: d.y
      });
      c.push({
        x: u.endPoint.x,
        y: u.endPoint.y
      });
    }
    s.push({
      entity1: l.entity1,
      entity2: l.entity2,
      cardinality1: l.cardinality1,
      cardinality2: l.cardinality2,
      label: l.label,
      identifying: l.identifying,
      points: c
    });
  }
  return {
    width: t.width ?? 600,
    height: t.height ?? 400,
    entities: r,
    relationships: s
  };
}
function KY1(t, e = {}) {
  if (t.entities.length === 0) return {
    width: 0,
    height: 0,
    entities: [],
    relationships: []
  };
  const {
      elkGraph: n,
      entitySizes: i
    } = zY1(t, e),
    r = V1a(n);
  return VY1(r, t, i);
}
function YY1(t, e, n = "Inter", i = !1) {
  const r = [];
  r.push(igi(t.width, t.height, e, i)), r.push(ngi(n, !0)), r.push("<defs>"), r.push("</defs>");
  for (const s of t.relationships) r.push(ZY1(s));
  for (const s of t.entities) r.push(XY1(s));
  for (const s of t.relationships) r.push(eX1(s));
  for (const s of t.relationships) r.push(JY1(s));
  return r.push("</svg>"), r.join(`
`);
}