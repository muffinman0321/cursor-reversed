function KEr(r, e, a = "Inter", s = !1) {
  const l = [];
  l.push(yQ(r.width, r.height, e, s)), l.push(bQ(a, !1)), l.push("<defs>"), l.push(XEr());
  const u = new Set();
  for (const p of r.edges) p.inlineStyle?.stroke && u.add(p.inlineStyle.stroke);
  for (const p of u) l.push(YEr(p));
  l.push("</defs>");
  for (const p of r.groups) l.push(nGt(p, a));
  for (const p of r.edges) l.push(JEr(p));
  for (const p of r.edges) p.label && l.push(eAr(p, a));
  for (const p of r.nodes) l.push(nAr(p, a));
  return l.push("</svg>"), l.join(`
`);
}
function XEr() {
  const r = qP.width,
    e = qP.height,
    a = 'fill="var(--_arrow)" stroke="var(--_arrow)" stroke-width="0.75" stroke-linejoin="round"',
    s = r - 1;
  return `  <marker id="arrowhead" markerWidth="${r}" markerHeight="${e}" refX="${s}" refY="${e / 2}" orient="auto">
    <polygon points="0 0, ${r} ${e / 2}, 0 ${e}" ${a} />
  </marker>
  <marker id="arrowhead-start" markerWidth="${r}" markerHeight="${e}" refX="1" refY="${e / 2}" orient="auto-start-reverse">
    <polygon points="${r} 0, 0 ${e / 2}, ${r} ${e}" ${a} />
  </marker>`;
}
function YEr(r) {
  const e = qP.width,
    a = qP.height,
    s = S1(r),
    l = `fill="${s}" stroke="${s}" stroke-width="0.75" stroke-linejoin="round"`,
    u = e - 1,
    p = tGt(r);
  return `  <marker id="arrowhead-${p}" markerWidth="${e}" markerHeight="${a}" refX="${u}" refY="${a / 2}" orient="auto">
    <polygon points="0 0, ${e} ${a / 2}, 0 ${a}" ${l} />
  </marker>
  <marker id="arrowhead-start-${p}" markerWidth="${e}" markerHeight="${a}" refX="1" refY="${a / 2}" orient="auto-start-reverse">
    <polygon points="${e} 0, 0 ${a / 2}, ${e} ${a}" ${l} />
  </marker>`;
}
function tGt(r) {
  return r.replace(/[^a-zA-Z0-9]/g, e => e.charCodeAt(0).toString(16));
}
function nGt(r, e) {
  const a = ks.groupHeader + 16,
    s = [];
  s.push(`<g class="subgraph" data-id="${S1(r.id)}" data-label="${S1(r.label)}">`), s.push(`  <rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="0" ry="0" fill="var(--_group-fill)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), s.push(`  <rect x="${r.x}" y="${r.y}" width="${r.width}" height="${a}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), s.push("  " + I0(r.label, r.x + 12, r.y + a / 2, ks.groupHeader, `font-size="${ks.groupHeader}" font-weight="${id.groupHeader}" fill="var(--_text-sec)"`));
  for (const l of r.children) s.push(nGt(l, e));
  return s.push("</g>"), s.join(`
`);
}
function JEr(r) {
  if (r.points.length < 2) return "";
  const e = QEr(r.points),
    a = r.style === "dotted" ? ' stroke-dasharray="4 4"' : "",
    s = r.style === "thick" ? Vp.connector * 2 : Vp.connector,
    l = S1(r.inlineStyle?.stroke ?? "var(--_line)"),
    u = S1(r.inlineStyle?.["stroke-width"] ?? String(s)),
    p = r.inlineStyle?.stroke ? `-${tGt(r.inlineStyle.stroke)}` : "";
  let m = "";
  r.hasArrowEnd && (m += ` marker-end="url(#arrowhead${p})"`), r.hasArrowStart && (m += ` marker-start="url(#arrowhead-start${p})"`);
  const b = ['class="edge"', `data-from="${S1(r.source)}"`, `data-to="${S1(r.target)}"`, `data-style="${r.style}"`, `data-arrow-start="${r.hasArrowStart}"`, `data-arrow-end="${r.hasArrowEnd}"`];
  return r.label && b.push(`data-label="${S1(r.label)}"`), `<polyline ${b.join(" ")} points="${e}" fill="none" stroke="${l}" stroke-width="${u}"${a}${m} />`;
}
function QEr(r) {
  return r.map(e => `${e.x},${e.y}`).join(" ");
}
function eAr(r, e) {
  const a = r.labelPosition ?? tAr(r.points),
    s = r.label,
    l = 8,
    u = _$(s, ks.edgeLabel, id.edgeLabel),
    p = a8r(s, a.x, a.y, u.width, u.height, ks.edgeLabel, l, `text-anchor="middle" font-size="${ks.edgeLabel}" font-weight="${id.edgeLabel}" fill="var(--_text-sec)"`, 'rx="2" ry="2" fill="var(--bg)" stroke="var(--_inner-stroke)" stroke-width="1"');
  return `<g class="edge-label" data-from="${S1(r.source)}" data-to="${S1(r.target)}" data-label="${S1(s)}">
  ${p.replace(/\n/g, `
  `)}
</g>`;
}
function tAr(r) {
  if (r.length === 0) return {
    x: 0,
    y: 0
  };
  if (r.length === 1) return r[0];
  let e = 0;
  for (let s = 1; s < r.length; s++) e += rGt(r[s - 1], r[s]);
  let a = e / 2;
  for (let s = 1; s < r.length; s++) {
    const l = rGt(r[s - 1], r[s]);
    if (a <= l) {
      const u = a / l;
      return {
        x: r[s - 1].x + u * (r[s].x - r[s - 1].x),
        y: r[s - 1].y + u * (r[s].y - r[s - 1].y)
      };
    }
    a -= l;
  }
  return r[r.length - 1];
}
function rGt(r, e) {
  return Math.sqrt((e.x - r.x) ** 2 + (e.y - r.y) ** 2);
}
function nAr(r, e) {
  const a = rAr(r),
    s = yAr(r, e),
    l = [];
  return l.push(`<g class="node" data-id="${S1(r.id)}" data-label="${S1(r.label)}" data-shape="${r.shape}">`), l.push(`  ${a.replace(/\n/g, `
  `)}`), s && l.push(`  ${s.replace(/\n/g, `
  `)}`), l.push("</g>"), l.join(`
`);
}
function rAr(r) {
  const {
      x: e,
      y: a,
      width: s,
      height: l,
      shape: u,
      inlineStyle: p
    } = r,
    m = S1(p?.fill ?? "var(--_node-fill)"),
    b = S1(p?.stroke ?? "var(--_node-stroke)"),
    g = S1(p?.["stroke-width"] ?? String(Vp.innerBox));
  switch (u) {
    case "diamond":
      return cAr(e, a, s, l, m, b, g);
    case "rounded":
      return aAr(e, a, s, l, m, b, g);
    case "stadium":
      return oAr(e, a, s, l, m, b, g);
    case "circle":
      return sAr(e, a, s, l, m, b, g);
    case "subroutine":
      return lAr(e, a, s, l, m, b, g);
    case "doublecircle":
      return uAr(e, a, s, l, m, b, g);
    case "hexagon":
      return dAr(e, a, s, l, m, b, g);
    case "cylinder":
      return pAr(e, a, s, l, m, b, g);
    case "asymmetric":
      return mAr(e, a, s, l, m, b, g);
    case "trapezoid":
      return fAr(e, a, s, l, m, b, g);
    case "trapezoid-alt":
      return hAr(e, a, s, l, m, b, g);
    case "state-start":
      return gAr(e, a, s, l);
    case "state-end":
      return bAr(e, a, s, l);
    case "rectangle":
    default:
      return iAr(e, a, s, l, m, b, g);
  }
}
function iAr(r, e, a, s, l, u, p) {
  return `<rect x="${r}" y="${e}" width="${a}" height="${s}" rx="0" ry="0" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function aAr(r, e, a, s, l, u, p) {
  return `<rect x="${r}" y="${e}" width="${a}" height="${s}" rx="6" ry="6" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function oAr(r, e, a, s, l, u, p) {
  const m = s / 2;
  return `<rect x="${r}" y="${e}" width="${a}" height="${s}" rx="${m}" ry="${m}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function sAr(r, e, a, s, l, u, p) {
  const m = r + a / 2,
    b = e + s / 2,
    g = Math.min(a, s) / 2;
  return `<circle cx="${m}" cy="${b}" r="${g}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function cAr(r, e, a, s, l, u, p) {
  const m = r + a / 2,
    b = e + s / 2,
    g = a / 2,
    _ = s / 2;
  return `<polygon points="${[`${m},${b - _}`, `${m + g},${b}`, `${m},${b + _}`, `${m - g},${b}`].join(" ")}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function lAr(r, e, a, s, l, u, p) {
  return `<rect x="${r}" y="${e}" width="${a}" height="${s}" rx="0" ry="0" fill="${l}" stroke="${u}" stroke-width="${p}" />
<line x1="${r + 8}" y1="${e}" x2="${r + 8}" y2="${e + s}" stroke="${u}" stroke-width="${p}" />
<line x1="${r + a - 8}" y1="${e}" x2="${r + a - 8}" y2="${e + s}" stroke="${u}" stroke-width="${p}" />`;
}
function uAr(r, e, a, s, l, u, p) {
  const m = r + a / 2,
    b = e + s / 2,
    g = Math.min(a, s) / 2,
    _ = g - 5;
  return `<circle cx="${m}" cy="${b}" r="${g}" fill="${l}" stroke="${u}" stroke-width="${p}" />
<circle cx="${m}" cy="${b}" r="${_}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function dAr(r, e, a, s, l, u, p) {
  const m = s / 4;
  return `<polygon points="${[`${r + m},${e}`, `${r + a - m},${e}`, `${r + a},${e + s / 2}`, `${r + a - m},${e + s}`, `${r + m},${e + s}`, `${r},${e + s / 2}`].join(" ")}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function pAr(r, e, a, s, l, u, p) {
  const b = r + a / 2,
    g = e + 7,
    _ = s - 14;
  return `<rect x="${r}" y="${g}" width="${a}" height="${_}" fill="${l}" stroke="none" />
<line x1="${r}" y1="${g}" x2="${r}" y2="${g + _}" stroke="${u}" stroke-width="${p}" />
<line x1="${r + a}" y1="${g}" x2="${r + a}" y2="${g + _}" stroke="${u}" stroke-width="${p}" />
<ellipse cx="${b}" cy="${e + s - 7}" rx="${a / 2}" ry="7" fill="${l}" stroke="${u}" stroke-width="${p}" />
<ellipse cx="${b}" cy="${g}" rx="${a / 2}" ry="7" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function mAr(r, e, a, s, l, u, p) {
  return `<polygon points="${[`${r + 12},${e}`, `${r + a},${e}`, `${r + a},${e + s}`, `${r + 12},${e + s}`, `${r},${e + s / 2}`].join(" ")}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function fAr(r, e, a, s, l, u, p) {
  const m = a * .15;
  return `<polygon points="${[`${r + m},${e}`, `${r + a - m},${e}`, `${r + a},${e + s}`, `${r},${e + s}`].join(" ")}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function hAr(r, e, a, s, l, u, p) {
  const m = a * .15;
  return `<polygon points="${[`${r},${e}`, `${r + a},${e}`, `${r + a - m},${e + s}`, `${r + m},${e + s}`].join(" ")}" fill="${l}" stroke="${u}" stroke-width="${p}" />`;
}
function gAr(r, e, a, s) {
  const l = r + a / 2,
    u = e + s / 2,
    p = Math.min(a, s) / 2 - 2;
  return `<circle cx="${l}" cy="${u}" r="${p}" fill="var(--_text)" stroke="none" />`;
}
function bAr(r, e, a, s) {
  const l = r + a / 2,
    u = e + s / 2,
    p = Math.min(a, s) / 2 - 2,
    m = p - 4;
  return `<circle cx="${l}" cy="${u}" r="${p}" fill="none" stroke="var(--_text)" stroke-width="${Vp.innerBox * 2}" />
<circle cx="${l}" cy="${u}" r="${m}" fill="var(--_text)" stroke="none" />`;
}
function yAr(r, e) {
  if ((r.shape === "state-start" || r.shape === "state-end") && !r.label) return "";
  const a = r.x + r.width / 2,
    s = r.y + r.height / 2,
    l = S1(r.inlineStyle?.color ?? "var(--_text)");
  return I0(r.label, a, s, ks.nodeLabel, `text-anchor="middle" font-size="${ks.nodeLabel}" font-weight="${id.nodeLabel}" fill="${l}"`);
}
function S1(r) {
  return r.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function wAr(r, e = {}) {
  if (r.actors.length === 0) return {
    width: 0,
    height: 0,
    actors: [],
    lifelines: [],
    messages: [],
    activations: [],
    blocks: [],
    notes: []
  };
  const a = r.actors.map(F => {
      const q = R0(F.label, ks.nodeLabel, id.nodeLabel);
      return Math.max(q + zl.actorPadX * 2, 80);
    }),
    s = [];
  let l = zl.padding + a[0] / 2;
  for (let F = 0; F < r.actors.length; F++) {
    if (F > 0) {
      const q = Math.max(zl.actorGap, (a[F - 1] + a[F]) / 2 + 40);
      l += q;
    }
    s.push(l);
  }
  const u = new Map();
  for (let F = 0; F < r.actors.length; F++) u.set(r.actors[F].id, F);
  const p = zl.padding,
    m = r.actors.map((F, q) => ({
      id: F.id,
      label: F.label,
      type: F.type,
      x: s[q],
      y: p,
      width: a[q],
      height: zl.actorHeight
    }));
  let b = p + zl.actorHeight + zl.headerGap;
  const g = [],
    _ = new Map();
  for (const F of r.blocks) {
    const q = _.get(F.startIndex) ?? 0;
    _.set(F.startIndex, Math.max(q, zl.blockHeaderExtra));
    for (const H of F.dividers) {
      const Z = _.get(H.index) ?? 0;
      _.set(H.index, Math.max(Z, zl.dividerExtra));
    }
  }
  const k = new Map();
  for (const F of r.notes) {
    const q = k.get(F.afterIndex) ?? [];
    q.push(F), k.set(F.afterIndex, q);
  }
  const x = [],
    C = new Map(),
    E = [],
    A = 4;
  for (let F = 0; F < r.messages.length; F++) {
    const q = r.messages[F],
      H = u.get(q.from) ?? 0,
      Z = u.get(q.to) ?? 0,
      V = q.from === q.to,
      K = _.get(F) ?? 0;
    K > 0 && (b += K);
    const X = s[H],
      J = s[Z];
    if (g.push({
      from: q.from,
      to: q.to,
      label: q.label,
      lineStyle: q.lineStyle,
      arrowHead: q.arrowHead,
      x1: X,
      x2: J,
      y: b,
      isSelf: V
    }), q.activate) {
      C.has(q.to) || C.set(q.to, []);
      const ne = C.get(q.to),
        ie = ne.length;
      ne.push({
        startY: b,
        depth: ie
      });
    }
    if (q.deactivate) {
      const ne = C.get(q.from);
      if (ne && ne.length > 0) {
        const {
            startY: ie,
            depth: W
          } = ne.pop(),
          oe = u.get(q.from) ?? 0,
          le = W * A;
        E.push({
          actorId: q.from,
          x: s[oe] - zl.activationWidth / 2 + le,
          topY: ie,
          bottomY: b,
          width: zl.activationWidth
        });
      }
    }
    b += V ? zl.selfMessageHeight + zl.messageRowHeight : zl.messageRowHeight;
    const te = k.get(F);
    if (te && te.length > 0) {
      const ne = V ? zl.selfMessageHeight : 0;
      let ie = g[F].y + ne + 8;
      for (const W of te) {
        const oe = Math.max(zl.noteWidth, R0(W.text, ks.edgeLabel, id.edgeLabel) + zl.notePadX * 2),
          le = ks.edgeLabel + zl.notePadY * 2,
          Q = u.get(W.actorIds[0] ?? "") ?? 0;
        let ce;
        if (W.position === "left") ce = s[Q] - a[Q] / 2 - oe - zl.noteGap;else if (W.position === "right") ce = s[Q] + a[Q] / 2 + zl.noteGap;else if (W.actorIds.length > 1) {
          const de = u.get(W.actorIds[W.actorIds.length - 1] ?? "") ?? Q;
          ce = (s[Q] + s[de]) / 2 - oe / 2;
        } else ce = s[Q] - oe / 2;
        x.push({
          text: W.text,
          x: ce,
          y: ie,
          width: oe,
          height: le,
          position: W.position,
          actors: W.actorIds
        }), ie += le + 4;
      }
      b = Math.max(b, ie + zl.messageRowHeight / 2);
    }
  }
  for (const [F, q] of C) for (const {
    startY: H,
    depth: Z
  } of q) {
    const V = u.get(F) ?? 0,
      K = Z * A;
    E.push({
      actorId: F,
      x: s[V] - zl.activationWidth / 2 + K,
      topY: H,
      bottomY: b - zl.messageRowHeight / 2,
      width: zl.activationWidth
    });
  }
  const $ = r.blocks.map(F => {
      const q = g[F.startIndex],
        H = g[F.endIndex],
        Z = (q?.y ?? b) - zl.blockPadTop,
        V = (H?.y ?? b) + zl.blockPadBottom + 12,
        K = new Set();
      for (let W = F.startIndex; W <= F.endIndex; W++) {
        const oe = r.messages[W];
        oe && (K.add(u.get(oe.from) ?? 0), K.add(u.get(oe.to) ?? 0));
      }
      if (K.size === 0) for (let W = 0; W < r.actors.length; W++) K.add(W);
      const X = Math.min(...K),
        J = Math.max(...K),
        te = s[X] - a[X] / 2 - zl.blockPadX,
        ne = s[J] + a[J] / 2 + zl.blockPadX,
        ie = F.dividers.map(W => {
          const oe = g[W.index],
            le = oe?.y ?? b;
          let Q = 28;
          if (W.label && oe?.label) {
            const ce = `[${W.label}]`,
              de = R0(ce, ks.edgeLabel, id.edgeLabel),
              pe = te + 8,
              ye = pe + de,
              ue = R0(oe.label, ks.edgeLabel, id.edgeLabel),
              ge = oe.isSelf ? oe.x1 + 36 : (oe.x1 + oe.x2) / 2 - ue / 2,
              we = ge + ue;
            ye > ge && pe < we && (Q = 36);
          }
          return {
            y: le - Q,
            label: W.label
          };
        });
      return {
        type: F.type,
        label: F.label,
        x: te,
        y: Z,
        width: ne - te,
        height: V - Z,
        dividers: ie
      };
    }),
    I = x,
    R = b + zl.padding;
  let M = zl.padding,
    P = 0;
  for (const F of m) M = Math.min(M, F.x - F.width / 2), P = Math.max(P, F.x + F.width / 2);
  for (const F of $) M = Math.min(M, F.x), P = Math.max(P, F.x + F.width);
  for (const F of I) M = Math.min(M, F.x), P = Math.max(P, F.x + F.width);
  for (const F of g) if (F.isSelf && F.label) {
    const Z = F.x1 + 30 + 8,
      V = R0(F.label, ks.edgeLabel, id.edgeLabel);
    P = Math.max(P, Z + V + 8);
  }
  const j = M < zl.padding ? zl.padding - M : 0;
  if (j > 0) {
    for (const F of m) F.x += j;
    for (const F of g) F.x1 += j, F.x2 += j;
    for (const F of E) F.x += j;
    for (const F of $) F.x += j;
    for (const F of I) F.x += j;
    for (let F = 0; F < s.length; F++) s[F] += j;
  }
  const L = r.actors.map((F, q) => ({
      actorId: F.id,
      x: s[q],
      topY: p + zl.actorHeight,
      bottomY: R - zl.padding
    })),
    z = P + j + zl.padding,
    B = R;
  return {
    width: Math.max(z, 200),
    height: Math.max(B, 100),
    actors: m,
    lifelines: L,
    messages: g,
    activations: E,
    blocks: $,
    notes: I
  };
}
function _Ar(r, e, a = "Inter", s = !1) {
  const l = [];
  l.push(yQ(r.width, r.height, e, s)), l.push(bQ(a, !1)), l.push("<defs>"), l.push(vAr()), l.push("</defs>");
  for (const u of r.blocks) l.push(EAr(u));
  for (const u of r.lifelines) l.push(xAr(u));
  for (const u of r.activations) l.push(CAr(u));
  for (const u of r.messages) l.push(SAr(u));
  for (const u of r.notes) l.push(AAr(u));
  for (const u of r.actors) l.push(kAr(u));
  return l.push("</svg>"), l.join(`
`);
}
function vAr() {
  const r = qP.width,
    e = qP.height;
  return `  <marker id="seq-arrow" markerWidth="${r}" markerHeight="${e}" refX="${r}" refY="${e / 2}" orient="auto-start-reverse">
    <polygon points="0 0, ${r} ${e / 2}, 0 ${e}" fill="var(--_arrow)" />
  </marker>
  <marker id="seq-arrow-open" markerWidth="${r}" markerHeight="${e}" refX="${r}" refY="${e / 2}" orient="auto-start-reverse">
    <polyline points="0 0, ${r} ${e / 2}, 0 ${e}" fill="none" stroke="var(--_arrow)" stroke-width="1" />
  </marker>`;
}
function kAr(r) {
  const {
      id: e,
      x: a,
      y: s,
      width: l,
      height: u,
      label: p,
      type: m
    } = r,
    b = [];
  if (b.push(`<g class="actor" data-id="${Q4(e)}" data-label="${Q4(p)}" data-type="${m}">`), m === "actor") {
    const g = u / 24 * .9,
      _ = a - 12 * g,
      k = s + (u - 24 * g) / 2,
      x = Vp.outerBox / g,
      C = "var(--_line)";
    b.push(`  <g transform="translate(${_},${k}) scale(${g})">
    <path d="M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" fill="none" stroke="${C}" stroke-width="${x}" />
    <path d="M15 10C15 11.6569 13.6569 13 12 13C10.3431 13 9 11.6569 9 10C9 8.34315 10.3431 7 12 7C13.6569 7 15 8.34315 15 10Z" fill="none" stroke="${C}" stroke-width="${x}" />
    <path d="M5.62842 18.3563C7.08963 17.0398 9.39997 16 12 16C14.6 16 16.9104 17.0398 18.3716 18.3563" fill="none" stroke="${C}" stroke-width="${x}" />
  </g>`), b.push("  " + I0(p, a, s + u + 14, ks.nodeLabel, `font-size="${ks.nodeLabel}" text-anchor="middle" font-weight="${id.nodeLabel}" fill="var(--_text)"`));
  } else {
    const g = a - l / 2;
    b.push(`  <rect x="${g}" y="${s}" width="${l}" height="${u}" rx="4" ry="4" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), b.push("  " + I0(p, a, s + u / 2, ks.nodeLabel, `font-size="${ks.nodeLabel}" text-anchor="middle" font-weight="${id.nodeLabel}" fill="var(--_text)"`));
  }
  return b.push("</g>"), b.join(`
`);
}
function xAr(r) {
  return `<line class="lifeline" data-actor="${Q4(r.actorId)}" x1="${r.x}" y1="${r.topY}" x2="${r.x}" y2="${r.bottomY}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`;
}
function CAr(r) {
  return `<rect class="activation" data-actor="${Q4(r.actorId)}" x="${r.x}" y="${r.topY}" width="${r.width}" height="${r.bottomY - r.topY}" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />`;
}
function SAr(r) {
  const e = [],
    a = r.lineStyle === "dashed" ? ' stroke-dasharray="6 4"' : "",
    s = r.arrowHead === "filled" ? "seq-arrow" : "seq-arrow-open";
  if (e.push(`<g class="message" data-from="${Q4(r.from)}" data-to="${Q4(r.to)}" data-label="${Q4(r.label)}" data-line-style="${r.lineStyle}" data-arrow-head="${r.arrowHead}" data-self="${r.isSelf}">`), r.isSelf) e.push(`  <polyline points="${r.x1},${r.y} ${r.x1 + 30},${r.y} ${r.x1 + 30},${r.y + 20} ${r.x2},${r.y + 20}" fill="none" stroke="var(--_line)" stroke-width="${Vp.connector}"${a} marker-end="url(#${s})" />`), e.push("  " + I0(r.label, r.x1 + 30 + 8, r.y + 20 / 2, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="start" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));else {
    e.push(`  <line x1="${r.x1}" y1="${r.y}" x2="${r.x2}" y2="${r.y}" stroke="var(--_line)" stroke-width="${Vp.connector}"${a} marker-end="url(#${s})" />`);
    const l = (r.x1 + r.x2) / 2;
    e.push("  " + I0(r.label, l, r.y - 10, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="middle" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return e.push("</g>"), e.join(`
`);
}
function EAr(r) {
  const e = [],
    a = r.label ? ` data-label="${Q4(r.label)}"` : "";
  e.push(`<g class="block" data-type="${Q4(r.type)}"${a}>`), e.push(`  <rect x="${r.x}" y="${r.y}" width="${r.width}" height="${r.height}" rx="0" ry="0" fill="none" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`);
  const s = `${r.type}${r.label ? ` [${r.label}]` : ""}`,
    l = s.split(`
`)[0],
    u = R0(l, ks.edgeLabel, id.groupHeader) + 16,
    p = 18;
  e.push(`  <rect x="${r.x}" y="${r.y}" width="${u}" height="${p}" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), e.push("  " + I0(s, r.x + 6, r.y + p / 2, ks.edgeLabel, `font-size="${ks.edgeLabel}" font-weight="${id.groupHeader}" fill="var(--_text-sec)"`));
  for (const m of r.dividers) e.push(`  <line x1="${r.x}" y1="${m.y}" x2="${r.x + r.width}" y2="${m.y}" stroke="var(--_line)" stroke-width="0.75" stroke-dasharray="6 4" />`), m.label && e.push("  " + I0(`[${m.label}]`, r.x + 8, m.y + 14, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="start" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));
  return e.push("</g>"), e.join(`
`);
}
function AAr(r) {
  const {
      x: a,
      y: s,
      width: l,
      height: u
    } = r,
    p = r.actors && r.actors.length > 0 ? ` data-actors="${r.actors.map(Q4).join(",")}"` : "",
    m = r.position ? ` data-position="${Q4(r.position)}"` : "",
    b = [`${a},${s}`, `${a + l - 6},${s}`, `${a + l},${s + 6}`, `${a + l},${s + u}`, `${a},${s + u}`].join(" ");
  return `<g class="note"${m}${p}>
  <polygon points="${b}" fill="var(--bg)" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />
  <polygon points="${a + l - 6},${s} ${a + l},${s + 6} ${a + l - 6},${s + 6}" fill="var(--_inner-stroke)" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />
  ${I0(r.text, a + l / 2, s + u / 2, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="middle" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`)}
</g>`;
}
function Q4(r) {
  return r.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function TAr(r, e) {
  const a = new Map();
  for (const l of r.classes) {
    const u = l.annotation ? Rf.headerBaseHeight + Rf.annotationHeight : Rf.headerBaseHeight,
      p = l.attributes.length > 0 ? l.attributes.length * Rf.memberRowHeight + Rf.sectionPadY : Rf.emptySectionHeight,
      m = l.methods.length > 0 ? l.methods.length * Rf.memberRowHeight + Rf.sectionPadY : Rf.emptySectionHeight,
      b = R0(l.label, ks.nodeLabel, id.nodeLabel),
      g = iGt(l.attributes),
      _ = iGt(l.methods),
      k = Math.max(Rf.minWidth, b + Rf.boxPadX * 2, g + Rf.boxPadX * 2, _ + Rf.boxPadX * 2),
      x = u + p + m;
    a.set(l.id, {
      width: k,
      height: x,
      headerHeight: u,
      attrHeight: p,
      methodHeight: m
    });
  }
  const s = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.spacing.nodeNode": String(Rf.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(Rf.layerSpacing),
      "elk.padding": `[top=${Rf.padding},left=${Rf.padding},bottom=${Rf.padding},right=${Rf.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const l of r.classes) {
    const u = a.get(l.id);
    s.children.push({
      id: l.id,
      width: u.width,
      height: u.height
    });
  }
  for (let l = 0; l < r.relationships.length; l++) {
    const u = r.relationships[l],
      p = {
        id: `e${l}`,
        sources: [u.from],
        targets: [u.to]
      };
    if (u.label) {
      const m = _$(u.label, ks.edgeLabel, id.edgeLabel);
      p.labels = [{
        text: u.label,
        width: m.width + 8,
        height: m.height + 6
      }];
    }
    s.edges.push(p);
  }
  return {
    elkGraph: s,
    classSizes: a
  };
}
function $Ar(r, e, a) {
  const s = new Map();
  for (const p of e.classes) s.set(p.id, p);
  const l = [];
  for (const p of r.children ?? []) {
    const m = s.get(p.id);
    if (m) {
      const b = a.get(m.id);
      l.push({
        id: m.id,
        label: m.label,
        annotation: m.annotation,
        attributes: m.attributes,
        methods: m.methods,
        x: p.x ?? 0,
        y: p.y ?? 0,
        width: p.width ?? b.width,
        height: p.height ?? b.height,
        headerHeight: b.headerHeight,
        attrHeight: b.attrHeight,
        methodHeight: b.methodHeight
      });
    }
  }
  const u = [];
  for (let p = 0; p < (r.edges?.length ?? 0); p++) {
    const m = r.edges[p],
      b = e.relationships[p],
      g = [];
    if (m.sections && m.sections.length > 0) {
      const k = m.sections[0];
      if (g.push({
        x: k.startPoint.x,
        y: k.startPoint.y
      }), k.bendPoints) for (const x of k.bendPoints) g.push({
        x: x.x,
        y: x.y
      });
      g.push({
        x: k.endPoint.x,
        y: k.endPoint.y
      });
    }
    let _;
    if (m.labels && m.labels.length > 0) {
      const k = m.labels[0];
      k.x != null && k.y != null && (_ = {
        x: k.x + (k.width ?? 0) / 2,
        y: k.y + (k.height ?? 0) / 2
      });
    }
    u.push({
      from: b.from,
      to: b.to,
      type: b.type,
      markerAt: b.markerAt,
      label: b.label,
      fromCardinality: b.fromCardinality,
      toCardinality: b.toCardinality,
      points: g,
      labelPosition: _
    });
  }
  return {
    width: r.width ?? 600,
    height: r.height ?? 400,
    classes: l,
    relationships: u
  };
}
function IAr(r, e = {}) {
  if (r.classes.length === 0) return {
    width: 0,
    height: 0,
    classes: [],
    relationships: []
  };
  const {
      elkGraph: a,
      classSizes: s
    } = TAr(r, e),
    l = Qje(a);
  return $Ar(l, r, s);
}
function iGt(r) {
  if (r.length === 0) return 0;
  let e = 0;
  for (const a of r) {
    const s = NAr(a),
      l = UUt(s, Rf.memberFontSize);
    l > e && (e = l);
  }
  return e;
}
function NAr(r) {
  const e = r.visibility ? `${r.visibility} ` : "",
    a = r.isMethod ? `${r.name}(${r.params || ""})` : r.name,
    s = r.type ? `: ${r.type}` : "";
  return `${e}${a}${s}`;
}
function RAr(r, e, a = "Inter", s = !1) {
  const l = [];
  l.push(yQ(r.width, r.height, e, s)), l.push(bQ(a, !0)), l.push("<defs>"), l.push(MAr()), l.push("</defs>");
  for (const u of r.relationships) l.push(jAr(u));
  for (const u of r.classes) l.push(PAr(u));
  for (const u of r.relationships) l.push(FAr(u));
  return l.push("</svg>"), l.join(`
`);
}
function MAr() {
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
function PAr(r) {
  const {
      x: e,
      y: a,
      width: s,
      height: l,
      headerHeight: u,
      attrHeight: p,
      methodHeight: m
    } = r,
    b = [],
    g = r.annotation ? ` data-annotation="${S$(r.annotation)}"` : "";
  b.push(`<g class="class-node" data-id="${S$(r.id)}" data-label="${S$(r.label)}"${g}>`), b.push(`  <rect x="${e}" y="${a}" width="${s}" height="${l}" rx="0" ry="0" fill="var(--_node-fill)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`), b.push(`  <rect x="${e}" y="${a}" width="${s}" height="${u}" rx="0" ry="0" fill="var(--_group-hdr)" stroke="var(--_node-stroke)" stroke-width="${Vp.outerBox}" />`);
  let _ = a + u / 2;
  if (r.annotation) {
    const E = a + 12;
    b.push(`  <text x="${e + s / 2}" y="${E}" text-anchor="middle" dy="${M0}" font-size="${Qge.annotationSize}" font-weight="${Qge.annotationWeight}" font-style="italic" fill="var(--_text-muted)">&lt;&lt;${ebe(r.annotation)}&gt;&gt;</text>`), _ = a + u / 2 + 6;
  }
  b.push("  " + I0(r.label, e + s / 2, _, ks.nodeLabel, `text-anchor="middle" font-size="${ks.nodeLabel}" font-weight="700" fill="var(--_text)"`));
  const k = a + u;
  b.push(`  <line x1="${e}" y1="${k}" x2="${e + s}" y2="${k}" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />`);
  const x = 20;
  for (let E = 0; E < r.attributes.length; E++) {
    const A = r.attributes[E],
      $ = k + 4 + E * x + x / 2;
    b.push("  " + aGt(A, e + Rf.boxPadX, $));
  }
  const C = k + p;
  b.push(`  <line x1="${e}" y1="${C}" x2="${e + s}" y2="${C}" stroke="var(--_node-stroke)" stroke-width="${Vp.innerBox}" />`);
  for (let E = 0; E < r.methods.length; E++) {
    const A = r.methods[E],
      $ = C + 4 + E * x + x / 2;
    b.push("  " + aGt(A, e + Rf.boxPadX, $));
  }
  return b.push("</g>"), b.join(`
`);
}
function aGt(r, e, a) {
  const s = r.isAbstract ? ' font-style="italic"' : "",
    l = r.isStatic ? ' text-decoration="underline"' : "",
    u = [];
  r.visibility && u.push(`<tspan fill="var(--_text-faint)">${ebe(r.visibility)} </tspan>`);
  const p = r.isMethod ? `${r.name}(${r.params || ""})` : r.name;
  return u.push(`<tspan fill="var(--_text-sec)">${ebe(p)}</tspan>`), r.type && (u.push('<tspan fill="var(--_text-faint)">: </tspan>'), u.push(`<tspan fill="var(--_text-muted)">${ebe(r.type)}</tspan>`)), `<text x="${e}" y="${a}" class="mono" dy="${M0}" font-size="${Qge.memberSize}" font-weight="${Qge.memberWeight}"${s}${l}>${u.join("")}</text>`;
}
function jAr(r) {
  if (r.points.length < 2) return "";
  const e = r.points.map(p => `${p.x},${p.y}`).join(" "),
    s = r.type === "dependency" || r.type === "realization" ? ' stroke-dasharray="6 4"' : "",
    l = LAr(r.type, r.markerAt),
    u = ['class="class-relationship"', `data-from="${S$(r.from)}"`, `data-to="${S$(r.to)}"`, `data-type="${r.type}"`, `data-marker-at="${r.markerAt}"`];
  return r.label && u.push(`data-label="${S$(r.label)}"`), r.fromCardinality && u.push(`data-from-cardinality="${S$(r.fromCardinality)}"`), r.toCardinality && u.push(`data-to-cardinality="${S$(r.toCardinality)}"`), `<polyline ${u.join(" ")} points="${e}" fill="none" stroke="var(--_line)" stroke-width="${Vp.connector}"${s}${l} />`;
}
function LAr(r, e) {
  const a = DAr(r);
  return a ? e === "from" ? ` marker-start="url(#${a})"` : ` marker-end="url(#${a})"` : "";
}
function DAr(r) {
  switch (r) {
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
function FAr(r) {
  if (!r.label && !r.fromCardinality && !r.toCardinality || r.points.length < 2) return "";
  const e = [];
  if (r.label) {
    const a = r.labelPosition ?? OAr(r.points);
    e.push(I0(r.label, a.x, a.y - 8, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="middle" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (r.fromCardinality) {
    const a = r.points[0],
      s = r.points[1],
      l = oGt(a, s);
    e.push(I0(r.fromCardinality, a.x + l.x, a.y + l.y, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="middle" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));
  }
  if (r.toCardinality) {
    const a = r.points[r.points.length - 1],
      s = r.points[r.points.length - 2],
      l = oGt(a, s);
    e.push(I0(r.toCardinality, a.x + l.x, a.y + l.y, ks.edgeLabel, `font-size="${ks.edgeLabel}" text-anchor="middle" font-weight="${id.edgeLabel}" fill="var(--_text-muted)"`));
  }
  return e.join(`
`);
}
function OAr(r) {
  if (r.length === 0) return {
    x: 0,
    y: 0
  };
  const e = Math.floor(r.length / 2);
  return r[e];
}
function oGt(r, e) {
  const a = e.x - r.x,
    s = e.y - r.y;
  return Math.abs(a) > Math.abs(s) ? {
    x: a > 0 ? 14 : -14,
    y: -10
  } : {
    x: -14,
    y: s > 0 ? 14 : -14
  };
}
function S$(r) {
  return r.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function zAr(r, e) {
  const a = new Map();
  for (const l of r.entities) {
    const u = R0(l.label, ks.nodeLabel, id.nodeLabel);
    let p = 0;
    for (const g of l.attributes) {
      const _ = `${g.type}  ${g.name}${g.keys.length > 0 ? "  " + g.keys.join(",") : ""}`,
        k = UUt(_, kw.attrFontSize);
      k > p && (p = k);
    }
    const m = Math.max(kw.minWidth, u + kw.boxPadX * 2, p + kw.boxPadX * 2),
      b = kw.headerHeight + Math.max(l.attributes.length, 1) * kw.rowHeight;
    a.set(l.id, {
      width: m,
      height: b
    });
  }
  const s = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "RIGHT",
      "elk.spacing.nodeNode": String(kw.nodeSpacing),
      "elk.layered.spacing.nodeNodeBetweenLayers": String(kw.layerSpacing),
      "elk.padding": `[top=${kw.padding},left=${kw.padding},bottom=${kw.padding},right=${kw.padding}]`,
      "elk.edgeRouting": "ORTHOGONAL",
      "elk.edgeLabels.placement": "CENTER"
    },
    children: [],
    edges: []
  };
  for (const l of r.entities) {
    const u = a.get(l.id);
    s.children.push({
      id: l.id,
      width: u.width,
      height: u.height
    });
  }
  for (let l = 0; l < r.relationships.length; l++) {
    const u = r.relationships[l],
      p = _$(u.label, ks.edgeLabel, id.edgeLabel),
      m = {
        id: `e${l}`,
        sources: [u.entity1],
        targets: [u.entity2]
      };
    u.label && (m.labels = [{
      text: u.label,
      width: p.width + 8,
      height: p.height + 6
    }]), s.edges.push(m);
  }
  return {
    elkGraph: s,
    entitySizes: a
  };
}
function BAr(r, e, a) {
  const s = new Map();
  for (const p of e.entities) s.set(p.id, p);
  const l = [];
  for (const p of r.children ?? []) {
    const m = s.get(p.id);
    m && l.push({
      id: m.id,
      label: m.label,
      attributes: m.attributes,
      x: p.x ?? 0,
      y: p.y ?? 0,
      width: p.width ?? a.get(m.id).width,
      height: p.height ?? a.get(m.id).height,
      headerHeight: kw.headerHeight,
      rowHeight: kw.rowHeight
    });
  }
  const u = [];
  for (let p = 0; p < (r.edges?.length ?? 0); p++) {
    const m = r.edges[p],
      b = e.relationships[p],
      g = [];
    if (m.sections && m.sections.length > 0) {
      const _ = m.sections[0];
      if (g.push({
        x: _.startPoint.x,
        y: _.startPoint.y
      }), _.bendPoints) for (const k of _.bendPoints) g.push({
        x: k.x,
        y: k.y
      });
      g.push({
        x: _.endPoint.x,
        y: _.endPoint.y
      });
    }
    u.push({
      entity1: b.entity1,
      entity2: b.entity2,
      cardinality1: b.cardinality1,
      cardinality2: b.cardinality2,
      label: b.label,
      identifying: b.identifying,
      points: g
    });
  }
  return {
    width: r.width ?? 600,
    height: r.height ?? 400,
    entities: l,
    relationships: u
  };
}
function qAr(r, e = {}) {
  if (r.entities.length === 0) return {
    width: 0,
    height: 0,
    entities: [],
    relationships: []
  };
  const {
      elkGraph: a,
      entitySizes: s
    } = zAr(r, e),
    l = Qje(a);
  return BAr(l, r, s);
}
function UAr(r, e, a = "Inter", s = !1) {
  const l = [];
  l.push(yQ(r.width, r.height, e, s)), l.push(bQ(a, !0)), l.push("<defs>"), l.push("</defs>");
  for (const u of r.relationships) l.push(HAr(u));
  for (const u of r.entities) l.push(GAr(u));
  for (const u of r.relationships) l.push(ZAr(u));
  for (const u of r.relationships) l.push(VAr(u));
  return l.push("</svg>"), l.join(`
`);
}