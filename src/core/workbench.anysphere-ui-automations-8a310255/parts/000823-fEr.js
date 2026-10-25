function fEr(r, e, a, s) {
  const l = r.split(`
`).map(pe => pe.trim()).filter(pe => pe.length > 0 && !pe.startsWith("%%")),
    u = vUt(l);
  if (u.actors.length === 0) return "";
  const p = e.useAscii,
    m = p ? "-" : "\u2500",
    b = p ? "|" : "\u2502",
    g = p ? "+" : "\u250C",
    _ = p ? "+" : "\u2510",
    k = p ? "+" : "\u2514",
    x = p ? "+" : "\u2518",
    C = p ? "+" : "\u252C",
    E = p ? "+" : "\u2534",
    A = p ? "+" : "\u251C",
    $ = p ? "+" : "\u2524",
    I = new Map();
  u.actors.forEach((pe, ye) => I.set(pe.id, ye));
  const R = 1,
    P = u.actors.map(pe => Vje(pe.label) + 2 * R + 2).map(pe => Math.ceil(pe / 2)),
    j = u.actors.map(pe => hUt(pe.label) + 2),
    L = Math.max(...j, 3),
    z = new Array(Math.max(u.actors.length - 1, 0)).fill(0);
  for (const pe of u.messages) {
    const ye = I.get(pe.from),
      ue = I.get(pe.to);
    if (ye === ue) continue;
    const ge = Math.min(ye, ue),
      we = Math.max(ye, ue),
      Ce = Vje(pe.label) + 4,
      Ae = we - ge,
      Se = Math.ceil(Ce / Ae);
    for (let je = ge; je < we; je++) z[je] = Math.max(z[je], Se);
  }
  const B = [P[0]];
  for (let pe = 1; pe < u.actors.length; pe++) {
    const ye = Math.max(P[pe - 1] + P[pe] + 2, z[pe - 1] + 2, 10);
    B[pe] = B[pe - 1] + ye;
  }
  const F = [],
    q = [],
    H = new Map(),
    Z = new Map(),
    V = new Map(),
    K = [];
  let X = L;
  for (let pe = 0; pe < u.messages.length; pe++) {
    for (let we = 0; we < u.blocks.length; we++) u.blocks[we].startIndex === pe && (X += 2, H.set(we, X - 1));
    for (let we = 0; we < u.blocks.length; we++) for (let Ce = 0; Ce < u.blocks[we].dividers.length; Ce++) u.blocks[we].dividers[Ce].index === pe && (X += 1, V.set(`${we}:${Ce}`, X), X += 1);
    X += 1;
    const ye = u.messages[pe],
      ue = ye.from === ye.to,
      ge = hUt(ye.label);
    ue ? (q[pe] = X + 1, F[pe] = X, X += 2 + ge) : (q[pe] = X, F[pe] = X + ge, X += ge + 1);
    for (let we = 0; we < u.notes.length; we++) if (u.notes[we].afterIndex === pe) {
      X += 1;
      const Ce = u.notes[we],
        Ae = Nf(Ce.text),
        Se = Math.max(...Ae.map(et => et.length)) + 4,
        je = Ae.length + 2,
        He = I.get(Ce.actorIds[0]) ?? 0;
      let Ue;
      if (Ce.position === "left") Ue = B[He] - Se - 1;else if (Ce.position === "right") Ue = B[He] + 2;else if (Ce.actorIds.length >= 2) {
        const et = I.get(Ce.actorIds[1]) ?? He;
        Ue = Math.floor((B[He] + B[et]) / 2) - Math.floor(Se / 2);
      } else Ue = B[He] - Math.floor(Se / 2);
      Ue = Math.max(0, Ue), K.push({
        x: Ue,
        y: X,
        width: Se,
        height: je,
        lines: Ae
      }), X += je;
    }
    for (let we = 0; we < u.blocks.length; we++) u.blocks[we].endIndex === pe && (X += 1, Z.set(we, X), X += 1);
  }
  X += 1;
  const J = X,
    te = J + L,
    ne = B[B.length - 1] ?? 0,
    ie = P[P.length - 1] ?? 0;
  let W = ne + ie + 2;
  for (let pe = 0; pe < u.messages.length; pe++) {
    const ye = u.messages[pe];
    if (ye.from === ye.to) {
      const ue = I.get(ye.from),
        ge = B[ue] + 6 + 2 + ye.label.length;
      W = Math.max(W, ge + 1);
    }
  }
  for (const pe of K) W = Math.max(W, pe.x + pe.width + 1);
  const oe = Og(W, te - 1),
    le = vQ(W, te - 1);
  function Q(pe, ye, ue, ge) {
    pe >= 0 && pe < oe.length && ye >= 0 && ye < (oe[0]?.length ?? 0) && (oe[pe][ye] = ue, kQ(le, pe, ye, ge));
  }
  i(Q, "setC");
  function ce(pe, ye, ue) {
    const ge = Nf(ue),
      we = Vje(ue),
      Ce = we + 2 * R + 2,
      Ae = ge.length + 2,
      Se = pe - Math.floor(Ce / 2);
    Q(Se, ye, g, "border");
    for (let He = 1; He < Ce - 1; He++) Q(Se + He, ye, m, "border");
    Q(Se + Ce - 1, ye, _, "border");
    for (let He = 0; He < ge.length; He++) {
      const Ue = ye + 1 + He;
      Q(Se, Ue, b, "border"), Q(Se + Ce - 1, Ue, b, "border");
      const et = ge[He],
        ut = Se + 1 + R + Math.floor((we - et.length) / 2);
      for (let nt = 0; nt < et.length; nt++) Q(ut + nt, Ue, et[nt], "text");
    }
    const je = ye + Ae - 1;
    Q(Se, je, k, "border");
    for (let He = 1; He < Ce - 1; He++) Q(Se + He, je, m, "border");
    Q(Se + Ce - 1, je, x, "border");
  }
  i(ce, "drawActorBox");
  for (let pe = 0; pe < u.actors.length; pe++) {
    const ye = B[pe];
    for (let ue = L; ue <= J; ue++) Q(ye, ue, b, "line");
  }
  for (let pe = 0; pe < u.actors.length; pe++) {
    const ye = u.actors[pe];
    ce(B[pe], 0, ye.label), ce(B[pe], J, ye.label), p || (Q(B[pe], L - 1, C, "junction"), Q(B[pe], J, E, "junction"));
  }
  for (let pe = 0; pe < u.messages.length; pe++) {
    const ye = u.messages[pe],
      ue = I.get(ye.from),
      ge = I.get(ye.to),
      we = B[ue],
      Ce = B[ge],
      Ae = ue === ge,
      Se = ye.lineStyle === "dashed",
      je = ye.arrowHead === "filled",
      He = Se ? p ? "." : "\u254C" : m;
    if (Ae) {
      const Ue = F[pe],
        et = Math.max(4, 4);
      Q(we, Ue, A, "junction");
      for (let Ve = we + 1; Ve < we + et; Ve++) Q(Ve, Ue, He, "line");
      Q(we + et, Ue, p ? "+" : "\u2510", "corner"), Q(we + et, Ue + 1, b, "line");
      const ut = we + et + 2;
      for (let Ve = 0; Ve < ye.label.length; Ve++) ut + Ve < W && Q(ut + Ve, Ue + 1, ye.label[Ve], "text");
      const nt = je ? p ? "<" : "\u25C0" : p ? "<" : "\u25C1";
      Q(we, Ue + 2, nt, "arrow");
      for (let Ve = we + 1; Ve < we + et; Ve++) Q(Ve, Ue + 2, He, "line");
      Q(we + et, Ue + 2, p ? "+" : "\u2518", "corner");
    } else {
      const Ue = q[pe],
        et = F[pe],
        ut = we < Ce,
        nt = Math.floor((we + Ce) / 2),
        Ve = Nf(ye.label);
      for (let Ie = 0; Ie < Ve.length; Ie++) {
        const De = Ve[Ie],
          Ze = nt - Math.floor(De.length / 2),
          Ge = Ue + Ie;
        for (let at = 0; at < De.length; at++) {
          const Me = Ze + at;
          Me >= 0 && Me < W && Q(Me, Ge, De[at], "text");
        }
      }
      if (ut) {
        for (let De = we + 1; De < Ce; De++) Q(De, et, He, "line");
        Q(Ce, et, je ? p ? ">" : "\u25B6" : p ? ">" : "\u25B7", "arrow");
      } else {
        for (let De = Ce + 1; De < we; De++) Q(De, et, He, "line");
        Q(Ce, et, je ? p ? "<" : "\u25C0" : p ? "<" : "\u25C1", "arrow");
      }
    }
  }
  for (let pe = 0; pe < u.blocks.length; pe++) {
    const ye = u.blocks[pe],
      ue = H.get(pe),
      ge = Z.get(pe);
    if (ue === void 0 || ge === void 0) continue;
    let we = W,
      Ce = 0;
    for (let Ue = ye.startIndex; Ue <= ye.endIndex && !(Ue >= u.messages.length); Ue++) {
      const et = u.messages[Ue],
        ut = I.get(et.from) ?? 0,
        nt = I.get(et.to) ?? 0;
      we = Math.min(we, B[Math.min(ut, nt)]), Ce = Math.max(Ce, B[Math.max(ut, nt)]);
    }
    const Ae = Math.max(0, we - 4),
      Se = Math.min(W - 1, Ce + 4);
    Q(Ae, ue, g, "border");
    for (let Ue = Ae + 1; Ue < Se; Ue++) Q(Ue, ue, m, "border");
    Q(Se, ue, _, "border");
    const je = ye.label ? `${ye.type} [${ye.label}]` : ye.type,
      He = Nf(je);
    for (let Ue = 0; Ue < He.length && ue + Ue < ge; Ue++) {
      const et = He[Ue];
      for (let ut = 0; ut < et.length && Ae + 1 + ut < Se; ut++) Q(Ae + 1 + ut, ue + Ue, et[ut], "text");
    }
    Q(Ae, ge, k, "border");
    for (let Ue = Ae + 1; Ue < Se; Ue++) Q(Ue, ge, m, "border");
    Q(Se, ge, x, "border");
    for (let Ue = ue + 1; Ue < ge; Ue++) Q(Ae, Ue, b, "border"), Q(Se, Ue, b, "border");
    for (let Ue = 0; Ue < ye.dividers.length; Ue++) {
      const et = V.get(`${pe}:${Ue}`);
      if (et === void 0) continue;
      const ut = de();
      Q(Ae, et, A, "junction");
      for (let Ve = Ae + 1; Ve < Se; Ve++) Q(Ve, et, ut, "line");
      Q(Se, et, $, "junction");
      const nt = ye.dividers[Ue].label;
      if (nt) {
        const Ve = `[${nt}]`;
        for (let Ie = 0; Ie < Ve.length && Ae + 1 + Ie < Se; Ie++) Q(Ae + 1 + Ie, et, Ve[Ie], "text");
      }
    }
  }
  for (const pe of K) {
    k$(oe, pe.x + pe.width, pe.y + pe.height), OP(le, pe.x + pe.width, pe.y + pe.height), Q(pe.x, pe.y, g, "border");
    for (let ue = 1; ue < pe.width - 1; ue++) Q(pe.x + ue, pe.y, m, "border");
    Q(pe.x + pe.width - 1, pe.y, _, "border");
    for (let ue = 0; ue < pe.lines.length; ue++) {
      const ge = pe.y + 1 + ue;
      Q(pe.x, ge, b, "border"), Q(pe.x + pe.width - 1, ge, b, "border");
      for (let we = 0; we < pe.lines[ue].length; we++) Q(pe.x + 2 + we, ge, pe.lines[ue][we], "text");
    }
    const ye = pe.y + pe.height - 1;
    Q(pe.x, ye, k, "border");
    for (let ue = 1; ue < pe.width - 1; ue++) Q(pe.x + ue, ye, m, "border");
    Q(pe.x + pe.width - 1, ye, x, "border");
  }
  return qge(oe, {
    roleCanvas: le,
    colorMode: a,
    theme: s
  });
  function de() {
    return p ? "-" : "\u254C";
  }
}
function kUt(r) {
  const e = {
      classes: [],
      relationships: [],
      namespaces: []
    },
    a = new Map();
  let s = null,
    l = null,
    u = 0;
  for (let p = 1; p < r.length; p++) {
    const m = r[p];
    if (l && u > 0) {
      if (m === "}") {
        u--, u === 0 && (l = null);
        continue;
      }
      const E = m.match(/^<<(\w+)>>$/);
      if (E) {
        l.annotation = E[1];
        continue;
      }
      const A = xUt(m);
      A && (A.isMethod ? l.methods.push(A.member) : l.attributes.push(A.member));
      continue;
    }
    const b = m.match(/^namespace\s+(\S+)\s*\{$/);
    if (b) {
      s = {
        name: b[1],
        classIds: []
      };
      continue;
    }
    if (m === "}" && s) {
      e.namespaces.push(s), s = null;
      continue;
    }
    const g = m.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/);
    if (g) {
      const E = g[1],
        A = g[2],
        $ = yq(a, E);
      A && ($.label = `${E}<${A}>`), l = $, u = 1, s && s.classIds.push(E);
      continue;
    }
    const _ = m.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/);
    if (_) {
      const E = _[1],
        A = _[2],
        $ = yq(a, E);
      A && ($.label = `${E}<${A}>`), s && s.classIds.push(E);
      continue;
    }
    const k = m.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/);
    if (k) {
      const E = yq(a, k[1]);
      E.annotation = k[2];
      continue;
    }
    const x = m.match(/^(\S+?)\s*:\s*(.+)$/);
    if (x) {
      const E = x[2];
      if (!E.match(/<\|--|--|\*--|o--|-->|\.\.>|\.\.\|>/)) {
        const A = yq(a, x[1]),
          $ = xUt(E);
        $ && ($.isMethod ? A.methods.push($.member) : A.attributes.push($.member));
        continue;
      }
    }
    const C = hEr(m);
    if (C) {
      yq(a, C.from), yq(a, C.to), e.relationships.push(C);
      continue;
    }
  }
  return e.classes = [...a.values()], e;
}
function yq(r, e) {
  let a = r.get(e);
  return a || (a = {
    id: e,
    label: e,
    attributes: [],
    methods: []
  }, r.set(e, a)), a;
}
function xUt(r) {
  const e = r.trim().replace(/;$/, "");
  if (!e) return null;
  let a = "",
    s = e;
  /^[+\-#~]/.test(s) && (a = s[0], s = s.slice(1).trim());
  const l = s.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (l) {
    const _ = l[1].trim(),
      k = l[2]?.trim() || void 0,
      x = l[3]?.trim(),
      C = _.endsWith("$") || s.includes("$"),
      E = _.endsWith("*") || s.includes("*");
    return {
      member: {
        visibility: a,
        name: _.replace(/[$*]$/, ""),
        type: x || void 0,
        isStatic: C,
        isAbstract: E,
        isMethod: !0,
        params: k
      },
      isMethod: !0
    };
  }
  const u = s.split(/\s+/);
  let p, m;
  u.length >= 2 ? (m = u[0], p = u.slice(1).join(" ")) : p = u[0] ?? s;
  const b = p.endsWith("$"),
    g = p.endsWith("*");
  return {
    member: {
      visibility: a,
      name: p.replace(/[$*]$/, ""),
      type: m || void 0,
      isStatic: b,
      isAbstract: g,
      isMethod: !1
    },
    isMethod: !1
  };
}
function hEr(r) {
  const e = r.match(/^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\|--|<\|\.\.|\*--|o--|-->|--\*|--o|--\|>|\.\.>|\.\.\|>|<--|<\.\.?|--)\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/);
  if (!e) return null;
  const a = e[1],
    s = e[2],
    l = s ? Fg(s) : void 0,
    u = e[3].trim(),
    p = e[4],
    m = p ? Fg(p) : void 0,
    b = e[5],
    g = e[6]?.trim(),
    _ = g ? Fg(g) : void 0,
    k = gEr(u);
  return k ? {
    from: a,
    to: b,
    type: k.type,
    markerAt: k.markerAt,
    label: _,
    fromCardinality: l,
    toCardinality: m
  } : null;
}
function gEr(r) {
  switch (r.trim()) {
    case "<|--":
      return {
        type: "inheritance",
        markerAt: "from"
      };
    case "--|>":
      return {
        type: "inheritance",
        markerAt: "to"
      };
    case "<|..":
      return {
        type: "realization",
        markerAt: "from"
      };
    case "..|>":
      return {
        type: "realization",
        markerAt: "to"
      };
    case "*--":
      return {
        type: "composition",
        markerAt: "from"
      };
    case "--*":
      return {
        type: "composition",
        markerAt: "to"
      };
    case "o--":
      return {
        type: "aggregation",
        markerAt: "from"
      };
    case "--o":
      return {
        type: "aggregation",
        markerAt: "to"
      };
    case "-->":
      return {
        type: "association",
        markerAt: "to"
      };
    case "<--":
      return {
        type: "association",
        markerAt: "from"
      };
    case "..>":
      return {
        type: "dependency",
        markerAt: "to"
      };
    case "<..":
      return {
        type: "dependency",
        markerAt: "from"
      };
    case "--":
      return {
        type: "association",
        markerAt: "to"
      };
    default:
      return null;
  }
}
function bEr(r) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(r) ? "border" : "text";
}
function CUt(r) {
  const e = r.visibility || "",
    a = r.type ? `: ${r.type}` : "";
  return `${e}${r.name}${a}`;
}
function yEr(r) {
  const e = [];
  r.annotation && e.push(`<<${r.annotation}>>`);
  const a = Nf(r.label);
  e.push(...a);
  const s = r.attributes.map(CUt),
    l = r.methods.map(CUt);
  return s.length === 0 && l.length === 0 ? [e] : l.length === 0 ? [e, s] : [e, s, l];
}
function wEr(r, e) {
  return {
    type: r,
    markerAt: e,
    dashed: r === "dependency" || r === "realization"
  };
}
function C$(r, e, a) {
  switch (r) {
    case "inheritance":
    case "realization":
      return a === "down" ? e ? "^" : "\u25B3" : a === "up" ? e ? "v" : "\u25BD" : a === "left" ? e ? ">" : "\u25C1" : e ? "<" : "\u25B7";
    case "composition":
      return e ? "*" : "\u25C6";
    case "aggregation":
      return e ? "o" : "\u25C7";
    case "association":
    case "dependency":
      return a === "down" ? e ? "v" : "\u25BC" : a === "up" ? e ? "^" : "\u25B2" : a === "left" ? e ? "<" : "\u25C0" : e ? ">" : "\u25B6";
  }
}
function _Er(r, e, a, s) {
  const l = r.split(`
`).map(W => W.trim()).filter(W => W.length > 0 && !W.startsWith("%%")),
    u = kUt(l);
  if (u.classes.length === 0) return "";
  const p = e.useAscii,
    m = 4,
    b = 3,
    g = new Map(),
    _ = new Map(),
    k = new Map();
  for (const W of u.classes) {
    const oe = yEr(W);
    g.set(W.id, oe);
    let le = 0;
    for (const pe of oe) for (const ye of pe) le = Math.max(le, ye.length);
    const Q = le + 4;
    let ce = 0;
    for (const pe of oe) ce += Math.max(pe.length, 1);
    const de = ce + (oe.length - 1) + 2;
    _.set(W.id, Q), k.set(W.id, de);
  }
  const x = new Map();
  for (const W of u.classes) x.set(W.id, W);
  const C = new Map(),
    E = new Map();
  for (const W of u.relationships) {
    const oe = W.type === "inheritance" || W.type === "realization",
      le = oe && W.markerAt === "to" ? W.to : W.from,
      Q = oe && W.markerAt === "to" ? W.from : W.to;
    C.has(Q) || C.set(Q, new Set()), C.get(Q).add(le), E.has(le) || E.set(le, new Set()), E.get(le).add(Q);
  }
  const A = new Map(),
    I = u.classes.filter(W => !C.has(W.id) || C.get(W.id).size === 0).map(W => W.id);
  for (const W of I) A.set(W, 0);
  const R = u.classes.length - 1;
  let M = 0;
  for (; M < I.length;) {
    const W = I[M++],
      oe = E.get(W);
    if (oe) for (const le of oe) {
      const Q = (A.get(W) ?? 0) + 1;
      Q > R || (!A.has(le) || A.get(le) < Q) && (A.set(le, Q), I.push(le));
    }
  }
  for (const W of u.classes) A.has(W.id) || A.set(W.id, 0);
  const P = Math.max(...A.values(), 0),
    j = Array.from({
      length: P + 1
    }, () => []);
  for (const W of u.classes) j[A.get(W.id)].push(W.id);
  const L = new Map();
  let z = 0;
  for (let W = 0; W <= P; W++) {
    const oe = j[W];
    if (oe.length === 0) continue;
    let le = 0,
      Q = 0;
    for (const ce of oe) {
      const de = x.get(ce),
        pe = _.get(ce),
        ye = k.get(ce);
      L.set(ce, {
        cls: de,
        sections: g.get(ce),
        x: le,
        y: z,
        width: pe,
        height: ye
      }), le += pe + m, Q = Math.max(Q, ye);
    }
    z += Q + b;
  }
  let B = 0,
    F = 0;
  for (const W of L.values()) B = Math.max(B, W.x + W.width), F = Math.max(F, W.y + W.height);
  B += 4, F += 2;
  const q = Og(B - 1, F - 1),
    H = vQ(B - 1, F - 1);
  function Z(W, oe, le, Q) {
    W >= 0 && W < q.length && oe >= 0 && oe < (q[0]?.length ?? 0) && (q[W][oe] = le, kQ(H, W, oe, Q));
  }
  i(Z, "setC");
  for (const W of L.values()) {
    const oe = bUt(W.sections, p);
    for (let le = 0; le < oe.length; le++) for (let Q = 0; Q < oe[0].length; Q++) {
      const ce = oe[le][Q];
      if (ce !== " ") {
        const de = W.x + le,
          pe = W.y + Q;
        de < B && pe < F && Z(de, pe, ce, bEr(ce));
      }
    }
  }
  const V = [];
  for (const W of L.values()) V.push({
    x1: W.x,
    x2: W.x + W.width - 1,
    y1: W.y,
    y2: W.y + W.height - 1
  });
  function K(W, oe, le) {
    for (const [Q, ce] of L.entries()) if (!le?.has(Q) && W >= ce.x && W <= ce.x + ce.width - 1 && oe >= ce.y && oe <= ce.y + ce.height - 1) return !0;
    return !1;
  }
  i(K, "isInsideBox");
  function X(W, oe, le, Q) {
    let ce = !0;
    for (let de = Math.min(oe, le); de <= Math.max(oe, le); de++) if (K(W, de, Q)) {
      ce = !1;
      break;
    }
    if (ce) return W;
    for (let de = 1; de < B + 10; de++) {
      const pe = W + de;
      ce = !0;
      for (let ue = Math.min(oe, le); ue <= Math.max(oe, le); ue++) if (K(pe, ue, Q)) {
        ce = !1;
        break;
      }
      if (ce) return pe;
      const ye = W - de;
      if (ye >= 0) {
        ce = !0;
        for (let ue = Math.min(oe, le); ue <= Math.max(oe, le); ue++) if (K(ye, ue, Q)) {
          ce = !1;
          break;
        }
        if (ce) return ye;
      }
    }
    return B + 2;
  }
  i(X, "findClearColumn");
  const J = p ? "-" : "\u2500",
    te = p ? "|" : "\u2502",
    ne = p ? "." : "\u254C",
    ie = p ? ":" : "\u250A";
  for (const W of u.relationships) {
    const oe = L.get(W.from),
      le = L.get(W.to);
    if (!oe || !le) continue;
    const Q = wEr(W.type, W.markerAt),
      ce = Q.dashed ? ne : J,
      de = Q.dashed ? ie : te,
      pe = new Set([W.from, W.to]),
      ye = oe.x + Math.floor(oe.width / 2),
      ue = oe.y + oe.height - 1,
      ge = le.x + Math.floor(le.width / 2),
      we = le.y;
    if (ue < we) {
      const Ce = X(ye, ue + 1, we - 1, pe),
        Ae = Ce !== ye;
      if (Ce >= B && k$(q, Ce + 2, F), Ae) {
        const Se = ue + 1,
          je = we - 1,
          He = Math.min(ye, Ce),
          Ue = Math.max(ye, Ce);
        for (let et = He; et <= Ue; et++) Z(et, Se, ce, "line");
        !p && Se < (q[0]?.length ?? 0) && (ye < Ce ? (Z(ye, Se, "\u2514", "corner"), Z(Ce, Se, "\u2510", "corner")) : (Z(ye, Se, "\u2518", "corner"), Z(Ce, Se, "\u250C", "corner")));
        for (let et = Se + 1; et <= je; et++) Z(Ce, et, de, "line");
        if (Ce !== ge) {
          const et = Math.min(Ce, ge),
            ut = Math.max(Ce, ge);
          for (let nt = et; nt <= ut; nt++) Z(nt, je, ce, "line");
          !p && je < (q[0]?.length ?? 0) && (Ce < ge ? (Z(Ce, je, "\u2514", "corner"), Z(ge, je, "\u2510", "corner")) : (Z(Ce, je, "\u2518", "corner"), Z(ge, je, "\u250C", "corner")));
        }
        if (Q.markerAt === "to") {
          const et = C$(Q.type, p, "down");
          Z(ge, je, et, "arrow");
        }
        if (Q.markerAt === "from") {
          const et = C$(Q.type, p, "down");
          Z(ye, ue + 1, et, "arrow");
        }
      } else {
        const Se = ue + Math.floor((we - ue) / 2);
        for (let je = ue + 1; je <= Se; je++) Z(ye, je, de, "line");
        if (ye !== ge && Se < (q[0]?.length ?? 0)) {
          const je = Math.min(ye, ge),
            He = Math.max(ye, ge);
          for (let Ue = je; Ue <= He; Ue++) Z(Ue, Se, ce, "line");
          p || (Z(ye, Se, ye < ge ? "\u2514" : "\u2518", "corner"), Z(ge, Se, ye < ge ? "\u2510" : "\u250C", "corner"));
        }
        for (let je = Se + 1; je < we; je++) Z(ge, je, de, "line");
        Q.markerAt === "to" && Z(ge, we - 1, C$(Q.type, p, "down"), "arrow"), Q.markerAt === "from" && Z(ye, ue + 1, C$(Q.type, p, "down"), "arrow");
      }
    } else if (le.y + le.height - 1 < oe.y) {
      const Ce = oe.y,
        Ae = le.y + le.height - 1,
        Se = Ae + Math.floor((Ce - Ae) / 2);
      for (let je = Ce - 1; je >= Se; je--) Z(ye, je, de, "line");
      if (ye !== ge) {
        const je = Math.min(ye, ge),
          He = Math.max(ye, ge);
        for (let Ue = je; Ue <= He; Ue++) Z(Ue, Se, ce, "line");
        !p && Se >= 0 && Se < F && (Z(ye, Se, ye < ge ? "\u250C" : "\u2510", "corner"), Z(ge, Se, ye < ge ? "\u2518" : "\u2514", "corner"));
      }
      for (let je = Se - 1; je > Ae; je--) Z(ge, je, de, "line");
      if (Q.markerAt === "from") {
        const je = C$(Q.type, p, "up"),
          He = Ce - 1;
        for (let Ue = 0; Ue < je.length; Ue++) Z(ye - Math.floor(je.length / 2) + Ue, He, je[Ue], "arrow");
      }
      if (Q.markerAt === "to") {
        const He = Q.type === "inheritance" || Q.type === "realization" ? "down" : "up",
          Ue = C$(Q.type, p, He),
          et = Ae + 1;
        for (let ut = 0; ut < Ue.length; ut++) Z(ge - Math.floor(Ue.length / 2) + ut, et, Ue[ut], "arrow");
      }
    } else {
      const Ce = Math.max(ue, le.y + le.height - 1) + 2;
      k$(q, B, Ce + 1), OP(H, B, Ce + 1);
      for (let je = ue + 1; je <= Ce; je++) Z(ye, je, de, "line");
      const Ae = Math.min(ye, ge),
        Se = Math.max(ye, ge);
      for (let je = Ae; je <= Se; je++) Z(je, Ce, ce, "line");
      for (let je = Ce - 1; je >= le.y + le.height; je--) Z(ge, je, de, "line");
      if (Q.markerAt === "from") {
        const je = C$(Q.type, p, "down"),
          He = ue + 1;
        for (let Ue = 0; Ue < je.length; Ue++) Z(ye - Math.floor(je.length / 2) + Ue, He, je[Ue], "arrow");
      }
      if (Q.markerAt === "to") {
        const je = C$(Q.type, p, "up"),
          He = le.y + le.height;
        for (let Ue = 0; Ue < je.length; Ue++) Z(ge - Math.floor(je.length / 2) + Ue, He, je[Ue], "arrow");
      }
    }
    if (W.label) {
      const Ce = Nf(W.label),
        Ae = Math.max(...Ce.map(nt => nt.length)) + 2;
      let Se, je;
      if (ue < we) Se = Math.floor((ue + 1 + we - 1) / 2), je = Math.floor((ye + ge) / 2);else if (le.y + le.height - 1 < oe.y) {
        const nt = le.y + le.height - 1;
        Se = Math.floor((nt + 1 + oe.y - 1) / 2), je = Math.floor((ye + ge) / 2);
      } else Se = Math.max(ue, le.y + le.height - 1) + 2, je = Math.floor((ye + ge) / 2);
      let He = Se;
      const Ue = Math.floor(Ce.length / 2);
      let et = !1;
      for (let nt = 0; nt < Ce.length; nt++) {
        const Ve = He - Ue + nt,
          Ie = je - Math.floor(Ae / 2),
          De = Math.max(0, Ie);
        for (let Ze = De; Ze < De + Ae; Ze++) if (K(Ze, Ve, pe)) {
          et = !0;
          break;
        }
        if (et) break;
      }
      if (et) {
        const nt = ue + 1,
          Ve = we - 1;
        for (let Ie = nt; Ie <= Ve; Ie++) {
          let De = !0;
          const Ze = je - Math.floor(Ae / 2),
            Ge = Math.max(0, Ze);
          for (let at = Ge; at < Ge + Ae; at++) if (K(at, Ie, pe)) {
            De = !1;
            break;
          }
          if (De) {
            He = Ie;
            break;
          }
        }
      }
      const ut = He - Ue;
      for (let nt = 0; nt < Ce.length; nt++) {
        const Ve = ` ${Ce[nt]} `,
          Ie = je - Math.floor(Ve.length / 2),
          De = Math.max(0, Ie),
          Ze = ut + nt,
          Ge = De + Ve.length;
        Ge > 0 && Ze >= 0 && (k$(q, Math.max(Ge, 1), Math.max(Ze + 1, 1)), OP(H, Math.max(Ge, 1), Math.max(Ze + 1, 1)));
        for (let at = 0; at < Ve.length; at++) {
          const Me = De + at;
          Me >= 0 && Ze >= 0 && Z(Me, Ze, Ve[at], "text");
        }
      }
    }
  }
  return qge(q, {
    roleCanvas: H,
    colorMode: a,
    theme: s
  });
}
function SUt(r) {
  const e = {
      entities: [],
      relationships: []
    },
    a = new Map();
  let s = null;
  for (let l = 1; l < r.length; l++) {
    const u = r[l];
    if (s) {
      if (u === "}") {
        s = null;
        continue;
      }
      const b = vEr(u);
      b && s.attributes.push(b);
      continue;
    }
    const p = u.match(/^(\S+)\s*\{$/);
    if (p) {
      const b = p[1];
      s = Jje(a, b);
      continue;
    }
    const m = kEr(u);
    if (m) {
      Jje(a, m.entity1), Jje(a, m.entity2), e.relationships.push(m);
      continue;
    }
  }
  return e.entities = [...a.values()], e;
}
function Jje(r, e) {
  let a = r.get(e);
  return a || (a = {
    id: e,
    label: e,
    attributes: []
  }, r.set(e, a)), a;
}
function vEr(r) {
  const e = r.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
  if (!e) return null;
  const a = e[1],
    s = e[2],
    l = e[3]?.trim() ?? "",
    u = [];
  let p;
  const m = l.match(/"([^"]*)"/);
  m && (p = Fg(m[1]));
  const b = l.replace(/"[^"]*"/, "").trim();
  for (const g of b.split(/\s+/)) {
    const _ = g.toUpperCase();
    (_ === "PK" || _ === "FK" || _ === "UK") && u.push(_);
  }
  return {
    type: a,
    name: s,
    keys: u,
    comment: p
  };
}
function kEr(r) {
  const e = r.match(/^(\S+)\s+([|o}{]+(?:--|\.\.)[|o}{]+)\s+(\S+)\s*:\s*(.+)$/);
  if (!e) return null;
  const a = e[1],
    s = e[2],
    l = e[3],
    u = e[4].trim().replace(/^["']|["']$/g, ""),
    p = Fg(u),
    m = s.match(/^([|o}{]+)(--|\.\.?)([|o}{]+)$/);
  if (!m) return null;
  const b = m[1],
    g = m[2],
    _ = m[3],
    k = EUt(b),
    x = EUt(_),
    C = g === "--";
  return !k || !x ? null : {
    entity1: a,
    entity2: l,
    cardinality1: k,
    cardinality2: x,
    label: p,
    identifying: C
  };
}
function EUt(r) {
  const e = r.split("").sort().join("");
  return e === "||" ? "one" : e === "o|" ? "zero-one" : e === "|}" || e === "{|" ? "many" : e === "{o" || e === "o{" ? "zero-many" : null;
}
function xEr(r) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(r) ? "border" : "text";
}
function CEr(r) {
  return `${r.keys.length > 0 ? r.keys.join(",") + " " : "   "}${r.type} ${r.name}`;
}
function SEr(r) {
  const e = Nf(r.label),
    a = r.attributes.map(CEr);
  return a.length === 0 ? [e] : [e, a];
}
function Gge(r, e, a = !1) {
  if (e) switch (r) {
    case "one":
      return "|";
    case "zero-one":
      return "o|";
    case "many":
      return a ? "<" : ">";
    case "zero-many":
      return a ? "o<" : ">o";
  } else switch (r) {
    case "one":
      return "\u2502";
    case "zero-one":
      return "\u25CB\u2502";
    case "many":
      return a ? "\u255F" : "\u2562";
    case "zero-many":
      return a ? "\u25CB\u255F" : "\u2562\u25CB";
  }
}
function EEr(r) {
  const e = new Set(),
    a = [],
    s = new Map();
  for (const u of r.entities) s.set(u.id, new Set());
  for (const u of r.relationships) s.get(u.entity1)?.add(u.entity2), s.get(u.entity2)?.add(u.entity1);
  function l(u, p) {
    const m = [u];
    for (; m.length > 0;) {
      const b = m.pop();
      if (!e.has(b)) {
        e.add(b), p.add(b);
        for (const g of s.get(b) ?? []) e.has(g) || m.push(g);
      }
    }
  }
  i(l, "dfs");
  for (const u of r.entities) if (!e.has(u.id)) {
    const p = new Set();
    l(u.id, p), p.size > 0 && a.push(p);
  }
  return a;
}
function AEr(r, e, a, s) {
  const l = r.split(`
`).map(q => q.trim()).filter(q => q.length > 0 && !q.startsWith("%%")),
    u = SUt(l);
  if (u.entities.length === 0) return "";
  const p = e.useAscii,
    m = 6,
    b = 4,
    g = 6,
    _ = new Map(),
    k = new Map(),
    x = new Map(),
    C = new Map();
  for (const q of u.entities) {
    C.set(q.id, q);
    const H = SEr(q);
    _.set(q.id, H);
    let Z = 0;
    for (const J of H) for (const te of J) Z = Math.max(Z, te.length);
    const V = Z + 4;
    let K = 0;
    for (const J of H) K += Math.max(J.length, 1);
    const X = K + (H.length - 1) + 2;
    k.set(q.id, V), x.set(q.id, X);
  }
  const E = EEr(u),
    A = new Map();
  let $ = 0;
  for (const q of E) {
    const H = u.entities.filter(te => q.has(te.id)),
      Z = Math.max(2, Math.ceil(Math.sqrt(H.length)));
    let V = 0,
      K = 0,
      X = 0;
    const J = $;
    for (const te of H) {
      const ne = k.get(te.id),
        ie = x.get(te.id);
      X >= Z && ($ += K + b, V = 0, K = 0, X = 0), A.set(te.id, {
        entity: te,
        sections: _.get(te.id),
        x: V,
        y: $,
        width: ne,
        height: ie
      }), V += ne + m, K = Math.max(K, ie), X++;
    }
    $ += K + g;
  }
  let I = 0,
    R = 0;
  for (const q of A.values()) I = Math.max(I, q.x + q.width), R = Math.max(R, q.y + q.height);
  I += 4, R += 2;
  const M = Og(I - 1, R - 1),
    P = vQ(I - 1, R - 1);
  function j(q, H, Z, V) {
    q >= 0 && q < M.length && H >= 0 && H < (M[0]?.length ?? 0) && (M[q][H] = Z, kQ(P, q, H, V));
  }
  i(j, "setC");
  for (const q of A.values()) {
    const H = bUt(q.sections, p);
    for (let Z = 0; Z < H.length; Z++) for (let V = 0; V < H[0].length; V++) {
      const K = H[Z][V];
      if (K !== " ") {
        const X = q.x + Z,
          J = q.y + V;
        X < I && J < R && j(X, J, K, xEr(K));
      }
    }
  }
  const L = p ? "-" : "\u2500",
    z = p ? "|" : "\u2502",
    B = p ? "." : "\u254C",
    F = p ? ":" : "\u250A";
  for (const q of u.relationships) {
    const H = A.get(q.entity1),
      Z = A.get(q.entity2);
    if (!H || !Z) continue;
    const V = q.identifying ? L : B,
      K = q.identifying ? z : F,
      X = H.x + Math.floor(H.width / 2),
      J = H.y + Math.floor(H.height / 2),
      te = Z.x + Math.floor(Z.width / 2),
      ne = Z.y + Math.floor(Z.height / 2);
    if (Math.abs(J - ne) < Math.max(H.height, Z.height)) {
      const [W, oe] = X < te ? [H, Z] : [Z, H],
        [le, Q] = X < te ? [q.cardinality1, q.cardinality2] : [q.cardinality2, q.cardinality1],
        ce = W.x + W.width,
        de = oe.x - 1,
        pe = W.y + Math.floor(W.height / 2);
      for (let ge = ce; ge <= de; ge++) j(ge, pe, V, "line");
      const ye = Gge(le, p, !1);
      for (let ge = 0; ge < ye.length; ge++) j(ce + ge, pe, ye[ge], "arrow");
      const ue = Gge(Q, p, !0);
      for (let ge = 0; ge < ue.length; ge++) j(de - ue.length + 1 + ge, pe, ue[ge], "arrow");
      if (q.label) {
        const ge = Nf(q.label),
          we = Math.floor((ce + de) / 2);
        for (let Ce = 0; Ce < ge.length; Ce++) {
          const Ae = ge[Ce],
            Se = Math.max(ce, we - Math.floor(Ae.length / 2)),
            je = pe + 1 + Ce;
          k$(M, Math.max(Se + Ae.length, 1), Math.max(je + 1, 1)), OP(P, Math.max(Se + Ae.length, 1), Math.max(je + 1, 1));
          for (let He = 0; He < Ae.length; He++) {
            const Ue = Se + He;
            Ue >= ce && Ue <= de && j(Ue, je, Ae[He], "text");
          }
        }
      }
    } else {
      const [W, oe] = J < ne ? [H, Z] : [Z, H],
        [le, Q] = J < ne ? [q.cardinality1, q.cardinality2] : [q.cardinality2, q.cardinality1],
        ce = W.y + W.height,
        de = oe.y - 1,
        pe = W.x + Math.floor(W.width / 2);
      for (let Ce = ce; Ce <= de; Ce++) j(pe, Ce, K, "line");
      const ye = oe.x + Math.floor(oe.width / 2);
      if (pe !== ye) {
        const Ce = Math.floor((ce + de) / 2),
          Ae = Math.min(pe, ye),
          Se = Math.max(pe, ye);
        for (let je = Ae; je <= Se; je++) j(je, Ce, V, "line");
        for (let je = Ce + 1; je <= de; je++) j(ye, je, K, "line");
      }
      const ue = Gge(le, p, !1);
      for (let Ce = 0; Ce < ue.length; Ce++) j(pe - Math.floor(ue.length / 2) + Ce, ce, ue[Ce], "arrow");
      const ge = pe !== ye ? ye : pe,
        we = Gge(Q, p, !0);
      for (let Ce = 0; Ce < we.length; Ce++) j(ge - Math.floor(we.length / 2) + Ce, de, we[Ce], "arrow");
      if (q.label) {
        const Ce = Nf(q.label),
          Se = Math.floor((ce + de) / 2) - Math.floor((Ce.length - 1) / 2);
        for (let je = 0; je < Ce.length; je++) {
          const He = Ce[je],
            Ue = pe + 2,
            et = Se + je;
          if (et >= 0) for (let ut = 0; ut < He.length; ut++) {
            const nt = Ue + ut;
            nt >= 0 && (k$(M, nt + 1, et + 1), OP(P, nt + 1, et + 1), j(nt, et, He[ut], "text"));
          }
        }
      }
    }
  }
  return qge(M, {
    roleCanvas: P,
    colorMode: a,
    theme: s
  });
}
function AUt(r) {
  const e = {},
    a = {},
    s = [];
  let l,
    u = !1;
  for (const p of r) {
    if (/^xychart(-beta)?\b/i.test(p)) {
      /\bhorizontal\b/i.test(p) && (u = !0);
      continue;
    }
    const m = p.match(/^title\s+"([^"]+)"/);
    if (m) {
      l = m[1];
      continue;
    }
    const b = p.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/);
    if (b) {
      b[1] && (e.title = b[1]), e.categories = b[2].split(",").map(E => E.trim());
      continue;
    }
    const g = p.match(/^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (g) {
      g[1] && (e.title = g[1]), e.range = {
        min: parseFloat(g[2]),
        max: parseFloat(g[3])
      };
      continue;
    }
    const _ = p.match(/^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (_) {
      _[1] && (a.title = _[1]), a.range = {
        min: parseFloat(_[2]),
        max: parseFloat(_[3])
      };
      continue;
    }
    const k = p.match(/^y-axis\s+"([^"]+)"\s*$/);
    if (k) {
      a.title = k[1];
      continue;
    }
    const x = p.match(/^bar\s+\[([^\]]+)\]/);
    if (x) {
      s.push({
        type: "bar",
        data: TUt(x[1])
      });
      continue;
    }
    const C = p.match(/^line\s+\[([^\]]+)\]/);
    if (C) {
      s.push({
        type: "line",
        data: TUt(C[1])
      });
      continue;
    }
  }
  if (!a.range && s.length > 0) {
    const p = s.flatMap(_ => _.data);
    let m = Math.min(...p),
      b = Math.max(...p);
    const g = b - m || 1;
    m = m - g * .1, b = b + g * .1, m > 0 && m < g * .5 && (m = 0), a.range = {
      min: m,
      max: b
    };
  }
  return a.range || (a.range = {
    min: 0,
    max: 100
  }), {
    title: l,
    horizontal: u,
    xAxis: e,
    yAxis: a,
    series: s
  };
}
function TUt(r) {
  return r.split(",").map(e => parseFloat(e.trim()));
}
function $Ut(r) {
  const e = r.replace("#", ""),
    a = parseInt(e.substring(0, 2), 16) / 255,
    s = parseInt(e.substring(2, 4), 16) / 255,
    l = parseInt(e.substring(4, 6), 16) / 255,
    u = Math.max(a, s, l),
    p = Math.min(a, s, l),
    m = (u + p) / 2;
  if (u === p) return [0, 0, m * 100];
  const b = u - p,
    g = m > .5 ? b / (2 - u - p) : b / (u + p);
  let _;
  return u === a ? _ = ((s - l) / b + (s < l ? 6 : 0)) / 6 : u === s ? _ = ((l - a) / b + 2) / 6 : _ = ((a - s) / b + 4) / 6, [_ * 360, g * 100, m * 100];
}
function TEr(r, e, a) {
  const s = e / 100,
    l = a / 100,
    u = (1 - Math.abs(2 * l - 1)) * s,
    p = u * (1 - Math.abs(r / 60 % 2 - 1)),
    m = l - u / 2;
  let b, g, _;
  r < 60 ? (b = u, g = p, _ = 0) : r < 120 ? (b = p, g = u, _ = 0) : r < 180 ? (b = 0, g = u, _ = p) : r < 240 ? (b = 0, g = p, _ = u) : r < 300 ? (b = p, g = 0, _ = u) : (b = u, g = 0, _ = p);
  const k = i(x => Math.round((x + m) * 255).toString(16).padStart(2, "0"), "toHex");
  return `#${k(b)}${k(g)}${k(_)}`;
}
function IUt(r) {
  return /^#[0-9a-fA-F]{6}$/.test(r);
}
function $Er(r) {
  return $Ut(r)[2] < 50;
}