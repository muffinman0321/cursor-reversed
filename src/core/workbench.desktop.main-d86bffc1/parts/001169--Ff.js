function $Ff() {
  const e = xQe.width,
    t = xQe.height,
    n = 'fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round"',
    i = e - 1;
  return `  <marker id="arrowhead" markerWidth="${e}" markerHeight="${t}" refX="${i}" refY="${t / 2}" orient="auto">
    <polygon points="0 0, ${e} ${t / 2}, 0 ${t}" ${n} />
  </marker>
  <marker id="arrowhead-start" markerWidth="${e}" markerHeight="${t}" refX="1" refY="${t / 2}" orient="auto-start-reverse">
    <polygon points="${e} 0, 0 ${t / 2}, ${e} ${t}" ${n} />
  </marker>`;
}
function HFf(e) {
  const t = xQe.width,
    n = xQe.height,
    i = hq(e),
    r = `fill="${i}" stroke="${i}" stroke-width="0.75" stroke-linejoin="round"`,
    s = t - 1,
    o = mVl(e);
  return `  <marker id="arrowhead-${o}" markerWidth="${t}" markerHeight="${n}" refX="${s}" refY="${n / 2}" orient="auto">
    <polygon points="0 0, ${t} ${n / 2}, 0 ${n}" ${r} />
  </marker>
  <marker id="arrowhead-start-${o}" markerWidth="${t}" markerHeight="${n}" refX="1" refY="${n / 2}" orient="auto-start-reverse">
    <polygon points="${t} 0, 0 ${n / 2}, ${t} ${n}" ${r} />
  </marker>`;
}
function mVl(e) {
  return e.replace(/[^a-zA-Z0-9]/g, t => t.charCodeAt(0).toString(16));
}
function gVl(e, t) {
  const n = Pb.groupHeader + 16,
    i = [];
  i.push(`<g class="subgraph" data-id="${hq(e.id)}" data-label="${hq(e.label)}">`), i.push(`  <rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), i.push(`  <rect x="${e.x}" y="${e.y}" width="${e.width}" height="${n}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), i.push("  " + wX(e.label, e.x + 12, e.y + n / 2, Pb.groupHeader, `font-size="${Pb.groupHeader}" font-weight="${wA.groupHeader}" fill="var(--_text-sec)"`));
  for (const r of e.children) i.push(gVl(r, t));
  return i.push("</g>"), i.join(`
`);
}
function WFf(e) {
  if (e.points.length < 2) return "";
  const t = GFf(e.points),
    n = e.style === "dotted" ? ' stroke-dasharray="4 4"' : "",
    i = e.style === "thick" ? bN.connector * 2 : bN.connector,
    r = hq(e.inlineStyle?.stroke ?? "var(--_line)"),
    s = hq(e.inlineStyle?.["stroke-width"] ?? String(i)),
    o = e.inlineStyle?.stroke ? `-${mVl(e.inlineStyle.stroke)}` : "";
  let a = "";
  e.hasArrowEnd && (a += ` marker-end="url(#arrowhead${o})"`), e.hasArrowStart && (a += ` marker-start="url(#arrowhead-start${o})"`);
  const c = ['class="edge"', `data-from="${hq(e.source)}"`, `data-to="${hq(e.target)}"`, `data-style="${e.style}"`, `data-arrow-start="${e.hasArrowStart}"`, `data-arrow-end="${e.hasArrowEnd}"`];
  return e.label && c.push(`data-label="${hq(e.label)}"`), `<polyline ${c.join(" ")} points="${t}" fill="none" stroke="${r}" stroke-width="${s}"${n}${a} />`;
}
function GFf(e) {
  return e.map(t => `${t.x},${t.y}`).join(" ");
}
function jFf(e, t) {
  const n = e.labelPosition ?? VFf(e.points),
    i = e.label,
    r = 8,
    s = SQe(i, Pb.edgeLabel, wA.edgeLabel),
    o = Y2f(i, n.x, n.y, s.width, s.height, Pb.edgeLabel, r, `text-anchor="middle" font-size="${Pb.edgeLabel}" font-weight="${wA.edgeLabel}" fill="var(--_text-sec)"`, 'rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1"');
  return `<g class="edge-label" data-from="${hq(e.source)}" data-to="${hq(e.target)}" data-label="${hq(i)}">
  ${o.replace(/\n/g, `
  `)}
</g>`;
}
function VFf(e) {
  if (e.length === 0) return {
    x: 0,
    y: 0
  };
  if (e.length === 1) return e[0];
  let t = 0;
  for (let i = 1; i < e.length; i++) t += fVl(e[i - 1], e[i]);
  let n = t / 2;
  for (let i = 1; i < e.length; i++) {
    const r = fVl(e[i - 1], e[i]);
    if (n <= r) {
      const s = n / r;
      return {
        x: e[i - 1].x + s * (e[i].x - e[i - 1].x),
        y: e[i - 1].y + s * (e[i].y - e[i - 1].y)
      };
    }
    n -= r;
  }
  return e[e.length - 1];
}
function fVl(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function qFf(e, t) {
  const n = zFf(e),
    i = c3f(e, t),
    r = [];
  return r.push(`<g class="node" data-id="${hq(e.id)}" data-label="${hq(e.label)}" data-shape="${e.shape}">`), r.push(`  ${n.replace(/\n/g, `
  `)}`), i && r.push(`  ${i.replace(/\n/g, `
  `)}`), r.push("</g>"), r.join(`
`);
}
function zFf(e) {
  const {
      x: t,
      y: n,
      width: i,
      height: r,
      shape: s,
      inlineStyle: o
    } = e,
    a = hq(o?.fill ?? "var(--_node-fill)"),
    c = hq(o?.stroke ?? "var(--_node-stroke)"),
    l = hq(o?.["stroke-width"] ?? String(bN.innerBox));
  switch (s) {
    case "diamond":
      return QFf(t, n, i, r, a, c, l);
    case "rounded":
      return YFf(t, n, i, r, a, c, l);
    case "stadium":
      return XFf(t, n, i, r, a, c, l);
    case "circle":
      return ZFf(t, n, i, r, a, c, l);
    case "subroutine":
      return JFf(t, n, i, r, a, c, l);
    case "doublecircle":
      return e3f(t, n, i, r, a, c, l);
    case "hexagon":
      return t3f(t, n, i, r, a, c, l);
    case "cylinder":
      return n3f(t, n, i, r, a, c, l);
    case "asymmetric":
      return i3f(t, n, i, r, a, c, l);
    case "trapezoid":
      return r3f(t, n, i, r, a, c, l);
    case "trapezoid-alt":
      return s3f(t, n, i, r, a, c, l);
    case "state-start":
      return o3f(t, n, i, r);
    case "state-end":
      return a3f(t, n, i, r);
    case "rectangle":
    default:
      return KFf(t, n, i, r, a, c, l);
  }
}
function KFf(e, t, n, i, r, s, o) {
  return `<rect x="${e}" y="${t}" width="${n}" height="${i}" rx="0" ry="0" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function YFf(e, t, n, i, r, s, o) {
  return `<rect x="${e}" y="${t}" width="${n}" height="${i}" rx="6" ry="6" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function XFf(e, t, n, i, r, s, o) {
  const a = i / 2;
  return `<rect x="${e}" y="${t}" width="${n}" height="${i}" rx="${a}" ry="${a}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function ZFf(e, t, n, i, r, s, o) {
  const a = e + n / 2,
    c = t + i / 2,
    l = Math.min(n, i) / 2;
  return `<circle cx="${a}" cy="${c}" r="${l}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function QFf(e, t, n, i, r, s, o) {
  const a = e + n / 2,
    c = t + i / 2,
    l = n / 2,
    u = i / 2;
  return `<polygon points="${[`${a},${c - u}`, `${a + l},${c}`, `${a},${c + u}`, `${a - l},${c}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function JFf(e, t, n, i, r, s, o) {
  return `<rect x="${e}" y="${t}" width="${n}" height="${i}" rx="0" ry="0" fill="${r}" stroke="${s}" stroke-width="${o}" />
<line x1="${e + 8}" y1="${t}" x2="${e + 8}" y2="${t + i}" stroke="${s}" stroke-width="${o}" />
<line x1="${e + n - 8}" y1="${t}" x2="${e + n - 8}" y2="${t + i}" stroke="${s}" stroke-width="${o}" />`;
}
function e3f(e, t, n, i, r, s, o) {
  const a = e + n / 2,
    c = t + i / 2,
    l = Math.min(n, i) / 2,
    u = l - 5;
  return `<circle cx="${a}" cy="${c}" r="${l}" fill="${r}" stroke="${s}" stroke-width="${o}" />
<circle cx="${a}" cy="${c}" r="${u}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function t3f(e, t, n, i, r, s, o) {
  const a = i / 4;
  return `<polygon points="${[`${e + a},${t}`, `${e + n - a},${t}`, `${e + n},${t + i / 2}`, `${e + n - a},${t + i}`, `${e + a},${t + i}`, `${e},${t + i / 2}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function n3f(e, t, n, i, r, s, o) {
  const c = e + n / 2,
    l = t + 7,
    u = i - 14;
  return `<rect x="${e}" y="${l}" width="${n}" height="${u}" fill="${r}" stroke="none" />
<line x1="${e}" y1="${l}" x2="${e}" y2="${l + u}" stroke="${s}" stroke-width="${o}" />
<line x1="${e + n}" y1="${l}" x2="${e + n}" y2="${l + u}" stroke="${s}" stroke-width="${o}" />
<ellipse cx="${c}" cy="${t + i - 7}" rx="${n / 2}" ry="7" fill="${r}" stroke="${s}" stroke-width="${o}" />
<ellipse cx="${c}" cy="${l}" rx="${n / 2}" ry="7" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function i3f(e, t, n, i, r, s, o) {
  return `<polygon points="${[`${e + 12},${t}`, `${e + n},${t}`, `${e + n},${t + i}`, `${e + 12},${t + i}`, `${e},${t + i / 2}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function r3f(e, t, n, i, r, s, o) {
  const a = n * .15;
  return `<polygon points="${[`${e + a},${t}`, `${e + n - a},${t}`, `${e + n},${t + i}`, `${e},${t + i}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function s3f(e, t, n, i, r, s, o) {
  const a = n * .15;
  return `<polygon points="${[`${e},${t}`, `${e + n},${t}`, `${e + n - a},${t + i}`, `${e + a},${t + i}`].join(" ")}" fill="${r}" stroke="${s}" stroke-width="${o}" />`;
}
function o3f(e, t, n, i) {
  const r = e + n / 2,
    s = t + i / 2,
    o = Math.min(n, i) / 2 - 2;
  return `<circle cx="${r}" cy="${s}" r="${o}" fill="var(--_text)" stroke="none" />`;
}
function a3f(e, t, n, i) {
  const r = e + n / 2,
    s = t + i / 2,
    o = Math.min(n, i) / 2 - 2,
    a = o - 4;
  return `<circle cx="${r}" cy="${s}" r="${o}" fill="none" stroke="var(--_text)" stroke-width="${bN.innerBox * 2}" />
<circle cx="${r}" cy="${s}" r="${a}" fill="var(--_text)" stroke="none" />`;
}
function c3f(e, t) {
  if ((e.shape === "state-start" || e.shape === "state-end") && !e.label) return "";
  const n = e.x + e.width / 2,
    i = e.y + e.height / 2,
    r = hq(e.inlineStyle?.color ?? "var(--_text)");
  return wX(e.label, n, i, Pb.nodeLabel, `text-anchor="middle" font-size="${Pb.nodeLabel}" font-weight="${wA.nodeLabel}" fill="${r}"`);
}
function hq(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function l3f(e, t = {}) {
  if (e.actors.length === 0) return {
    width: 0,
    height: 0,
    actors: [],
    lifelines: [],
    messages: [],
    activations: [],
    blocks: [],
    notes: []
  };
  const n = e.actors.map(O => {
      const F = TX(O.label, Pb.nodeLabel, wA.nodeLabel);
      return Math.max(F + sT.actorPadX * 2, 80);
    }),
    i = [];
  let r = sT.padding + n[0] / 2;
  for (let O = 0; O < e.actors.length; O++) {
    if (O > 0) {
      const F = Math.max(sT.actorGap, (n[O - 1] + n[O]) / 2 + 40);
      r += F;
    }
    i.push(r);
  }
  const s = new Map();
  for (let O = 0; O < e.actors.length; O++) s.set(e.actors[O].id, O);
  const o = sT.padding,
    a = e.actors.map((O, F) => ({
      id: O.id,
      label: O.label,
      type: O.type,
      x: i[F],
      y: o,
      width: n[F],
      height: sT.actorHeight
    }));
  let c = o + sT.actorHeight + sT.headerGap;
  const l = [],
    u = new Map();
  for (const O of e.blocks) {
    const F = u.get(O.startIndex) ?? 0;
    u.set(O.startIndex, Math.max(F, sT.blockHeaderExtra));
    for (const H of O.dividers) {
      const B = u.get(H.index) ?? 0;
      u.set(H.index, Math.max(B, sT.dividerExtra));
    }
  }
  const h = new Map();
  for (const O of e.notes) {
    const F = h.get(O.afterIndex) ?? [];
    F.push(O), h.set(O.afterIndex, F);
  }
  const p = [],
    g = new Map(),
    f = [],
    v = 4;
  for (let O = 0; O < e.messages.length; O++) {
    const F = e.messages[O],
      H = s.get(F.from) ?? 0,
      B = s.get(F.to) ?? 0,
      G = F.from === F.to,
      j = u.get(O) ?? 0;
    j > 0 && (c += j);
    const q = i[H],
      z = i[B];
    if (l.push({
      from: F.from,
      to: F.to,
      label: F.label,
      lineStyle: F.lineStyle,
      arrowHead: F.arrowHead,
      x1: q,
      x2: z,
      y: c,
      isSelf: G
    }), F.activate) {
      g.has(F.to) || g.set(F.to, []);
      const Z = g.get(F.to),
        X = Z.length;
      Z.push({
        startY: c,
        depth: X
      });
    }
    if (F.deactivate) {
      const Z = g.get(F.from);
      if (Z && Z.length > 0) {
        const {
            startY: X,
            depth: K
          } = Z.pop(),
          Q = s.get(F.from) ?? 0,
          te = K * v;
        f.push({
          actorId: F.from,
          x: i[Q] - sT.activationWidth / 2 + te,
          topY: X,
          bottomY: c,
          width: sT.activationWidth
        });
      }
    }
    c += G ? sT.selfMessageHeight + sT.messageRowHeight : sT.messageRowHeight;
    const Y = h.get(O);
    if (Y && Y.length > 0) {
      const Z = G ? sT.selfMessageHeight : 0;
      let X = l[O].y + Z + 8;
      for (const K of Y) {
        const Q = Math.max(sT.noteWidth, TX(K.text, Pb.edgeLabel, wA.edgeLabel) + sT.notePadX * 2),
          te = Pb.edgeLabel + sT.notePadY * 2,
          ee = s.get(K.actorIds[0] ?? "") ?? 0;
        let ne;
        if (K.position === "left") ne = i[ee] - n[ee] / 2 - Q - sT.noteGap;else if (K.position === "right") ne = i[ee] + n[ee] / 2 + sT.noteGap;else if (K.actorIds.length > 1) {
          const oe = s.get(K.actorIds[K.actorIds.length - 1] ?? "") ?? ee;
          ne = (i[ee] + i[oe]) / 2 - Q / 2;
        } else ne = i[ee] - Q / 2;
        p.push({
          text: K.text,
          x: ne,
          y: X,
          width: Q,
          height: te,
          position: K.position,
          actors: K.actorIds
        }), X += te + 4;
      }
      c = Math.max(c, X + sT.messageRowHeight / 2);
    }
  }
  for (const [O, F] of g) for (const {
    startY: H,
    depth: B
  } of F) {
    const G = s.get(O) ?? 0,
      j = B * v;
    f.push({
      actorId: O,
      x: i[G] - sT.activationWidth / 2 + j,
      topY: H,
      bottomY: c - sT.messageRowHeight / 2,
      width: sT.activationWidth
    });
  }
  const b = e.blocks.map(O => {
      const F = l[O.startIndex],
        H = l[O.endIndex],
        B = (F?.y ?? c) - sT.blockPadTop,
        G = (H?.y ?? c) + sT.blockPadBottom + 12,
        j = new Set();
      for (let K = O.startIndex; K <= O.endIndex; K++) {
        const Q = e.messages[K];
        Q && (j.add(s.get(Q.from) ?? 0), j.add(s.get(Q.to) ?? 0));
      }
      if (j.size === 0) for (let K = 0; K < e.actors.length; K++) j.add(K);
      const q = Math.min(...j),
        z = Math.max(...j),
        Y = i[q] - n[q] / 2 - sT.blockPadX,
        Z = i[z] + n[z] / 2 + sT.blockPadX,
        X = O.dividers.map(K => {
          const Q = l[K.index],
            te = Q?.y ?? c;
          let ee = 28;
          if (K.label && Q?.label) {
            const ne = `[${K.label}]`,
              oe = TX(ne, Pb.edgeLabel, wA.edgeLabel),
              ce = Y + 8,
              le = ce + oe,
              ue = TX(Q.label, Pb.edgeLabel, wA.edgeLabel),
              de = Q.isSelf ? Q.x1 + 36 : (Q.x1 + Q.x2) / 2 - ue / 2,
              pe = de + ue;
            le > de && ce < pe && (ee = 36);
          }
          return {
            y: te - ee,
            label: K.label
          };
        });
      return {
        type: O.type,
        label: O.label,
        x: Y,
        y: B,
        width: Z - Y,
        height: G - B,
        dividers: X
      };
    }),
    y = p,
    w = c + sT.padding;
  let E = sT.padding,
    x = 0;
  for (const O of a) E = Math.min(E, O.x - O.width / 2), x = Math.max(x, O.x + O.width / 2);
  for (const O of b) E = Math.min(E, O.x), x = Math.max(x, O.x + O.width);
  for (const O of y) E = Math.min(E, O.x), x = Math.max(x, O.x + O.width);
  for (const O of l) if (O.isSelf && O.label) {
    const B = O.x1 + 30 + 8,
      G = TX(O.label, Pb.edgeLabel, wA.edgeLabel);
    x = Math.max(x, B + G + 8);
  }
  const A = E < sT.padding ? sT.padding - E : 0;
  if (A > 0) {
    for (const O of a) O.x += A;
    for (const O of l) O.x1 += A, O.x2 += A;
    for (const O of f) O.x += A;
    for (const O of b) O.x += A;
    for (const O of y) O.x += A;
    for (let O = 0; O < i.length; O++) i[O] += A;
  }
  const M = e.actors.map((O, F) => ({
      actorId: O.id,
      x: i[F],
      topY: o + sT.actorHeight,
      bottomY: w - sT.padding
    })),
    D = x + A + sT.padding,
    L = w;
  return {
    width: Math.max(D, 200),
    height: Math.max(L, 100),
    actors: a,
    lifelines: M,
    messages: l,
    activations: f,
    blocks: b,
    notes: y
  };
}
function u3f(e, t, n = "Inter", i = !1) {
  const r = [];
  r.push(_In(e.width, e.height, t, i)), r.push(vIn(n, !1)), r.push("<defs>"), r.push(d3f()), r.push("</defs>");
  for (const s of e.blocks) r.push(f3f(s));
  for (const s of e.lifelines) r.push(p3f(s));
  for (const s of e.activations) r.push(m3f(s));
  for (const s of e.messages) r.push(g3f(s));
  for (const s of e.notes) r.push(v3f(s));
  for (const s of e.actors) r.push(h3f(s));
  return r.push("</svg>"), r.join(`
`);
}
function d3f() {
  const e = xQe.width,
    t = xQe.height;
  return `  <marker id="seq-arrow" markerWidth="${e}" markerHeight="${t}" refX="${e}" refY="${t / 2}" orient="auto-start-reverse">
    <polygon points="0 0, ${e} ${t / 2}, 0 ${t}" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="${e}" markerHeight="${t}" refX="${e}" refY="${t / 2}" orient="auto-start-reverse">
    <polyline points="0 0, ${e} ${t / 2}, 0 ${t}" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>`;
}
function h3f(e) {
  const {
      id: t,
      x: n,
      y: i,
      width: r,
      height: s,
      label: o,
      type: a
    } = e,
    c = [];
  if (c.push(`<g class="actor" data-id="${a1e(t)}" data-label="${a1e(o)}" data-type="${a}">`), a === "actor") {
    const l = s / 24 * .9,
      u = n - 12 * l,
      h = i + (s - 24 * l) / 2,
      p = bN.outerBox / l,
      g = "var(--_line)";
    c.push(`  <g transform="translate(${u},${h}) scale(${l})">
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="${g}" stroke-width="${p}" />
    <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="none" stroke="${g}" stroke-width="${p}" />
    <path d="M5.62842 18.3563C7.08963 17.0398 9.39997 16 12 16C14.6 16 16.9104 17.0398 18.3716 18.3563" fill="none" stroke="${g}" stroke-width="${p}" />
  </g>`), c.push("  " + wX(o, n, i + s + 14, Pb.nodeLabel, `font-size="${Pb.nodeLabel}" text-anchor="middle" font-weight="${wA.nodeLabel}" fill="var(--_text)"`));
  } else {
    const l = n - r / 2;
    c.push(`  <rect x="${l}" y="${i}" width="${r}" height="${s}" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), c.push("  " + wX(o, n, i + s / 2, Pb.nodeLabel, `font-size="${Pb.nodeLabel}" text-anchor="middle" font-weight="${wA.nodeLabel}" fill="var(--_text)"`));
  }
  return c.push("</g>"), c.join(`
`);
}
function p3f(e) {
  return `<line class="lifeline" data-actor="${a1e(e.actorId)}" x1="${e.x}" y1="${e.topY}" x2="${e.x}" y2="${e.bottomY}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`;
}
function m3f(e) {
  return `<rect class="activation" data-actor="${a1e(e.actorId)}" x="${e.x}" y="${e.topY}" width="${e.width}" height="${e.bottomY - e.topY}" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />`;
}
function g3f(e) {
  const t = [],
    n = e.lineStyle === "dashed" ? ' stroke-dasharray="6 4"' : "",
    i = e.arrowHead === "filled" ? "seq-arrow" : "seq-arrow-open";
  if (t.push(`<g class="message" data-from="${a1e(e.from)}" data-to="${a1e(e.to)}" data-label="${a1e(e.label)}" data-line-style="${e.lineStyle}" data-arrow-head="${e.arrowHead}" data-self="${e.isSelf}">`), e.isSelf) t.push(`  <polyline points="${e.x1},${e.y} ${e.x1 + 30},${e.y} ${e.x1 + 30},${e.y + 20} ${e.x2},${e.y + 20}" fill="none" stroke="var(--_line)" stroke-width="${bN.connector}"${n} marker-end="url(#${i})" />`), t.push("  " + wX(e.label, e.x1 + 30 + 8, e.y + 20 / 2, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="start" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));else {
    t.push(`  <line x1="${e.x1}" y1="${e.y}" x2="${e.x2}" y2="${e.y}" stroke="var(--_line)" stroke-width="${bN.connector}"${n} marker-end="url(#${i})" />`);
    const r = (e.x1 + e.x2) / 2;
    t.push("  " + wX(e.label, r, e.y - 10, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="middle" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return t.push("</g>"), t.join(`
`);
}
function f3f(e) {
  const t = [],
    n = e.label ? ` data-label="${a1e(e.label)}"` : "";
  t.push(`<g class="block" data-type="${a1e(e.type)}"${n}>`), t.push(`  <rect x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`);
  const i = `${e.type}${e.label ? ` [${e.label}]` : ""}`,
    r = i.split(`
`)[0],
    s = TX(r, Pb.edgeLabel, wA.groupHeader) + 16,
    o = 18;
  t.push(`  <rect x="${e.x}" y="${e.y}" width="${s}" height="${o}" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), t.push("  " + wX(i, e.x + 6, e.y + o / 2, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" font-weight="${wA.groupHeader}" fill="var(--_text-sec)"`));
  for (const a of e.dividers) t.push(`  <line x1="${e.x}" y1="${a.y}" x2="${e.x + e.width}" y2="${a.y}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`), a.label && t.push("  " + wX(`[${a.label}]`, e.x + 8, a.y + 14, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="start" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));
  return t.push("</g>"), t.join(`
`);
}
function v3f(e) {
  const {
      x: n,
      y: i,
      width: r,
      height: s
    } = e,
    o = e.actors && e.actors.length > 0 ? ` data-actors="${e.actors.map(a1e).join(",")}"` : "",
    a = e.position ? ` data-position="${a1e(e.position)}"` : "",
    c = [`${n},${i}`, `${n + r - 6},${i}`, `${n + r},${i + 6}`, `${n + r},${i + s}`, `${n},${i + s}`].join(" ");
  return `<g class="note"${a}${o}>
  <polygon points="${c}" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />
  <polygon points="${n + r - 6},${i} ${n + r},${i + 6} ${n + r - 6},${i + 6}" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />
  ${wX(e.text, n + r / 2, i + s / 2, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="middle" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`)}
</g>`;
}
function a1e(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function _3f(e, t) {
  const n = new Map();
  for (const r of e.classes) {
    const s = r.annotation ? eB.headerBaseHeight + eB.annotationHeight : eB.headerBaseHeight,
      o = r.attributes.length > 0 ? r.attributes.length * eB.memberRowHeight + eB.sectionPadY : eB.emptySectionHeight,
      a = r.methods.length > 0 ? r.methods.length * eB.memberRowHeight + eB.sectionPadY : eB.emptySectionHeight,
      c = TX(r.label, Pb.nodeLabel, wA.nodeLabel),
      l = vVl(r.attributes),
      u = vVl(r.methods),
      h = Math.max(eB.minWidth, c + eB.boxPadX * 2, l + eB.boxPadX * 2, u + eB.boxPadX * 2),
      p = s + o + a;
    n.set(r.id, {
      width: h,
      height: p,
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
      "elk.spacing.nodeNode": String(eB.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(eB.layerSpacing),
      "elk.padding": `[top=${eB.padding},left=${eB.padding},bottom=${eB.padding},right=${eB.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const r of e.classes) {
    const s = n.get(r.id);
    i.children.push({
      id: r.id,
      width: s.width,
      height: s.height
    });
  }
  for (let r = 0; r < e.relationships.length; r++) {
    const s = e.relationships[r],
      o = {
        id: `e${r}`,
        sources: [s.from],
        targets: [s.to]
      };
    if (s.label) {
      const a = SQe(s.label, Pb.edgeLabel, wA.edgeLabel);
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
function b3f(e, t, n) {
  const i = new Map();
  for (const o of t.classes) i.set(o.id, o);
  const r = [];
  for (const o of e.children ?? []) {
    const a = i.get(o.id);
    if (a) {
      const c = n.get(a.id);
      r.push({
        id: a.id,
        label: a.label,
        annotation: a.annotation,
        attributes: a.attributes,
        methods: a.methods,
        x: o.x ?? 0,
        y: o.y ?? 0,
        width: o.width ?? c.width,
        height: o.height ?? c.height,
        headerHeight: c.headerHeight,
        attrHeight: c.attrHeight,
        methodHeight: c.methodHeight
      });
    }
  }
  const s = [];
  for (let o = 0; o < (e.edges?.length ?? 0); o++) {
    const a = e.edges[o],
      c = t.relationships[o],
      l = [];
    if (a.sections && a.sections.length > 0) {
      const h = a.sections[0];
      if (l.push({
        x: h.startPoint.x,
        y: h.startPoint.y
      }), h.bendPoints) for (const p of h.bendPoints) l.push({
        x: p.x,
        y: p.y
      });
      l.push({
        x: h.endPoint.x,
        y: h.endPoint.y
      });
    }
    let u;
    if (a.labels && a.labels.length > 0) {
      const h = a.labels[0];
      h.x != null && h.y != null && (u = {
        x: h.x + (h.width ?? 0) / 2,
        y: h.y + (h.height ?? 0) / 2
      });
    }
    s.push({
      from: c.from,
      to: c.to,
      type: c.type,
      markerAt: c.markerAt,
      label: c.label,
      fromCardinality: c.fromCardinality,
      toCardinality: c.toCardinality,
      points: l,
      labelPosition: u
    });
  }
  return {
    width: e.width ?? 600,
    height: e.height ?? 400,
    classes: r,
    relationships: s
  };
}
function y3f(e, t = {}) {
  if (e.classes.length === 0) return {
    width: 0,
    height: 0,
    classes: [],
    relationships: []
  };
  const {
      elkGraph: n,
      classSizes: i
    } = _3f(e, t),
    r = qMs(n);
  return b3f(r, e, i);
}
function vVl(e) {
  if (e.length === 0) return 0;
  let t = 0;
  for (const n of e) {
    const i = S3f(n),
      r = nVl(i, eB.memberFontSize);
    r > t && (t = r);
  }
  return t;
}
function S3f(e) {
  const t = e.visibility ? `${e.visibility} ` : "",
    n = e.isMethod ? `${e.name}(${e.params || ""})` : e.name,
    i = e.type ? `: ${e.type}` : "";
  return `${t}${n}${i}`;
}
function k3f(e, t, n = "Inter", i = !1) {
  const r = [];
  r.push(_In(e.width, e.height, t, i)), r.push(vIn(n, !0)), r.push("<defs>"), r.push(w3f()), r.push("</defs>");
  for (const s of e.relationships) r.push(T3f(s));
  for (const s of e.classes) r.push(C3f(s));
  for (const s of e.relationships) r.push(x3f(s));
  return r.push("</svg>"), r.join(`
`);
}
function w3f() {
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
function C3f(e) {
  const {
      x: t,
      y: n,
      width: i,
      height: r,
      headerHeight: s,
      attrHeight: o,
      methodHeight: a
    } = e,
    c = [],
    l = e.annotation ? ` data-annotation="${EQe(e.annotation)}"` : "";
  c.push(`<g class="class-node" data-id="${EQe(e.id)}" data-label="${EQe(e.label)}"${l}>`), c.push(`  <rect x="${t}" y="${n}" width="${i}" height="${r}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`), c.push(`  <rect x="${t}" y="${n}" width="${i}" height="${s}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${bN.outerBox}" />`);
  let u = n + s / 2;
  if (e.annotation) {
    const f = n + 12;
    c.push(`  <text x="${t + i / 2}" y="${f}" text-anchor="middle" dy="${mq}" font-size="${RIn.annotationSize}" font-weight="${RIn.annotationWeight}" font-style="italic" fill="var(--_text-muted)">&lt;&lt;${MIn(e.annotation)}&gt;&gt;</text>`), u = n + s / 2 + 6;
  }
  c.push("  " + wX(e.label, t + i / 2, u, Pb.nodeLabel, `text-anchor="middle" font-size="${Pb.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const h = n + s;
  c.push(`  <line x1="${t}" y1="${h}" x2="${t + i}" y2="${h}" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />`);
  const p = 20;
  for (let f = 0; f < e.attributes.length; f++) {
    const v = e.attributes[f],
      b = h + 4 + f * p + p / 2;
    c.push("  " + _Vl(v, t + eB.boxPadX, b));
  }
  const g = h + o;
  c.push(`  <line x1="${t}" y1="${g}" x2="${t + i}" y2="${g}" stroke="var(--_node-stroke)" stroke-width="${bN.innerBox}" />`);
  for (let f = 0; f < e.methods.length; f++) {
    const v = e.methods[f],
      b = g + 4 + f * p + p / 2;
    c.push("  " + _Vl(v, t + eB.boxPadX, b));
  }
  return c.push("</g>"), c.join(`
`);
}
function _Vl(e, t, n) {
  const i = e.isAbstract ? ' font-style="italic"' : "",
    r = e.isStatic ? ' text-decoration="underline"' : "",
    s = [];
  e.visibility && s.push(`<tspan fill="var(--_text-faint)">${MIn(e.visibility)} </tspan>`);
  const o = e.isMethod ? `${e.name}(${e.params || ""})` : e.name;
  return s.push(`<tspan fill="var(--_text-sec)">${MIn(o)}</tspan>`), e.type && (s.push('<tspan fill="var(--_text-faint)">: </tspan>'), s.push(`<tspan fill="var(--_text-muted)">${MIn(e.type)}</tspan>`)), `<text x="${t}" y="${n}" class="mono" dy="${mq}" font-size="${RIn.memberSize}" font-weight="${RIn.memberWeight}"${i}${r}>${s.join("")}</text>`;
}
function T3f(e) {
  if (e.points.length < 2) return "";
  const t = e.points.map(o => `${o.x},${o.y}`).join(" "),
    i = e.type === "dependency" || e.type === "realization" ? ' stroke-dasharray="6 4"' : "",
    r = E3f(e.type, e.markerAt),
    s = ['class="class-relationship"', `data-from="${EQe(e.from)}"`, `data-to="${EQe(e.to)}"`, `data-type="${e.type}"`, `data-marker-at="${e.markerAt}"`];
  return e.label && s.push(`data-label="${EQe(e.label)}"`), e.fromCardinality && s.push(`data-from-cardinality="${EQe(e.fromCardinality)}"`), e.toCardinality && s.push(`data-to-cardinality="${EQe(e.toCardinality)}"`), `<polyline ${s.join(" ")} points="${t}" fill="none" stroke="var(--_line)" stroke-width="${bN.connector}"${i}${r} />`;
}
function E3f(e, t) {
  const n = I3f(e);
  return n ? t === "from" ? ` marker-start="url(#${n})"` : ` marker-end="url(#${n})"` : "";
}
function I3f(e) {
  switch (e) {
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
function x3f(e) {
  if (!e.label && !e.fromCardinality && !e.toCardinality || e.points.length < 2) return "";
  const t = [];
  if (e.label) {
    const n = e.labelPosition ?? A3f(e.points);
    t.push(wX(e.label, n.x, n.y - 8, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="middle" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (e.fromCardinality) {
    const n = e.points[0],
      i = e.points[1],
      r = bVl(n, i);
    t.push(wX(e.fromCardinality, n.x + r.x, n.y + r.y, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="middle" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (e.toCardinality) {
    const n = e.points[e.points.length - 1],
      i = e.points[e.points.length - 2],
      r = bVl(n, i);
    t.push(wX(e.toCardinality, n.x + r.x, n.y + r.y, Pb.edgeLabel, `font-size="${Pb.edgeLabel}" text-anchor="middle" font-weight="${wA.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return t.join(`
`);
}
function A3f(e) {
  if (e.length === 0) return {
    x: 0,
    y: 0
  };
  const t = Math.floor(e.length / 2);
  return e[t];
}
function bVl(e, t) {
  const n = t.x - e.x,
    i = t.y - e.y;
  return Math.abs(n) > Math.abs(i) ? {
    x: n > 0 ? 14 : -14,
    y: -10
  } : {
    x: -14,
    y: i > 0 ? 14 : -14
  };
}
function EQe(e) {
  return e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function R3f(e, t) {
  const n = new Map();
  for (const r of e.entities) {
    const s = TX(r.label, Pb.nodeLabel, wA.nodeLabel);
    let o = 0;
    for (const l of r.attributes) {
      const u = `${l.type}  ${l.name}${l.keys.length > 0 ? "  " + l.keys.join(",") : ""}`,
        h = nVl(u, Xee.attrFontSize);
      h > o && (o = h);
    }
    const a = Math.max(Xee.minWidth, s + Xee.boxPadX * 2, o + Xee.boxPadX * 2),
      c = Xee.headerHeight + Math.max(r.attributes.length, 1) * Xee.rowHeight;
    n.set(r.id, {
      width: a,
      height: c
    });
  }
  const i = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": String(Xee.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(Xee.layerSpacing),
      "elk.padding": `[top=${Xee.padding},left=${Xee.padding},bottom=${Xee.padding},right=${Xee.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const r of e.entities) {
    const s = n.get(r.id);
    i.children.push({
      id: r.id,
      width: s.width,
      height: s.height
    });
  }
  for (let r = 0; r < e.relationships.length; r++) {
    const s = e.relationships[r],
      o = SQe(s.label, Pb.edgeLabel, wA.edgeLabel),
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
function M3f(e, t, n) {
  const i = new Map();
  for (const o of t.entities) i.set(o.id, o);
  const r = [];
  for (const o of e.children ?? []) {
    const a = i.get(o.id);
    a && r.push({
      id: a.id,
      label: a.label,
      attributes: a.attributes,
      x: o.x ?? 0,
      y: o.y ?? 0,
      width: o.width ?? n.get(a.id).width,
      height: o.height ?? n.get(a.id).height,
      headerHeight: Xee.headerHeight,
      rowHeight: Xee.rowHeight
    });
  }
  const s = [];
  for (let o = 0; o < (e.edges?.length ?? 0); o++) {
    const a = e.edges[o],
      c = t.relationships[o],
      l = [];
    if (a.sections && a.sections.length > 0) {
      const u = a.sections[0];
      if (l.push({
        x: u.startPoint.x,
        y: u.startPoint.y
      }), u.bendPoints) for (const h of u.bendPoints) l.push({
        x: h.x,
        y: h.y
      });
      l.push({
        x: u.endPoint.x,
        y: u.endPoint.y
      });
    }
    s.push({
      entity1: c.entity1,
      entity2: c.entity2,
      cardinality1: c.cardinality1,
      cardinality2: c.cardinality2,
      label: c.label,
      identifying: c.identifying,
      points: l
    });
  }
  return {
    width: e.width ?? 600,
    height: e.height ?? 400,
    entities: r,
    relationships: s
  };
}
function D3f(e, t = {}) {
  if (e.entities.length === 0) return {
    width: 0,
    height: 0,
    entities: [],
    relationships: []
  };
  const {
      elkGraph: n,
      entitySizes: i
    } = R3f(e, t),
    r = qMs(n);
  return M3f(r, e, i);
}
function P3f(e, t, n = "Inter", i = !1) {
  const r = [];
  r.push(_In(e.width, e.height, t, i)), r.push(vIn(n, !0)), r.push("<defs>"), r.push("</defs>");
  for (const s of e.relationships) r.push(O3f(s));
  for (const s of e.entities) r.push(L3f(s));
  for (const s of e.relationships) r.push(B3f(s));
  for (const s of e.relationships) r.push(F3f(s));
  return r.push("</svg>"), r.join(`
`);
}