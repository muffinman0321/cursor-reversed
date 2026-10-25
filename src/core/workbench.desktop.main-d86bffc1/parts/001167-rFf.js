function rFf(e, t, n, i) {
  const r = e.split(`
`).map(ce => ce.trim()).filter(ce => ce.length > 0 && !ce.startsWith("%%")),
    s = Ljl(r);
  if (s.actors.length === 0) return "";
  const o = t.useAscii,
    a = o ? "-" : "\u2500",
    c = o ? "|" : "\u2502",
    l = o ? "+" : "\u250C",
    u = o ? "+" : "\u2510",
    h = o ? "+" : "\u2514",
    p = o ? "+" : "\u2518",
    g = o ? "+" : "\u252C",
    f = o ? "+" : "\u2534",
    v = o ? "+" : "\u251C",
    b = o ? "+" : "\u2524",
    y = new Map();
  s.actors.forEach((ce, le) => y.set(ce.id, le));
  const w = 1,
    x = s.actors.map(ce => $Ms(ce.label) + 2 * w + 2).map(ce => Math.ceil(ce / 2)),
    A = s.actors.map(ce => xjl(ce.label) + 2),
    M = Math.max(...A, 3),
    D = new Array(Math.max(s.actors.length - 1, 0)).fill(0);
  for (const ce of s.messages) {
    const le = y.get(ce.from),
      ue = y.get(ce.to);
    if (le === ue) continue;
    const de = Math.min(le, ue),
      pe = Math.max(le, ue),
      fe = $Ms(ce.label) + 4,
      me = pe - de,
      Ce = Math.ceil(fe / me);
    for (let ye = de; ye < pe; ye++) D[ye] = Math.max(D[ye], Ce);
  }
  const L = [x[0]];
  for (let ce = 1; ce < s.actors.length; ce++) {
    const le = Math.max(x[ce - 1] + x[ce] + 2, D[ce - 1] + 2, 10);
    L[ce] = L[ce - 1] + le;
  }
  const O = [],
    F = [],
    H = new Map(),
    B = new Map(),
    G = new Map(),
    j = [];
  let q = M;
  for (let ce = 0; ce < s.messages.length; ce++) {
    for (let pe = 0; pe < s.blocks.length; pe++) s.blocks[pe].startIndex === ce && (q += 2, H.set(pe, q - 1));
    for (let pe = 0; pe < s.blocks.length; pe++) for (let fe = 0; fe < s.blocks[pe].dividers.length; fe++) s.blocks[pe].dividers[fe].index === ce && (q += 1, G.set(`${pe}:${fe}`, q), q += 1);
    q += 1;
    const le = s.messages[ce],
      ue = le.from === le.to,
      de = xjl(le.label);
    ue ? (F[ce] = q + 1, O[ce] = q, q += 2 + de) : (F[ce] = q, O[ce] = q + de, q += de + 1);
    for (let pe = 0; pe < s.notes.length; pe++) if (s.notes[pe].afterIndex === ce) {
      q += 1;
      const fe = s.notes[pe],
        me = q5(fe.text),
        Ce = Math.max(...me.map(Ne => Ne.length)) + 4,
        ye = me.length + 2,
        ke = y.get(fe.actorIds[0]) ?? 0;
      let Re;
      if (fe.position === "left") Re = L[ke] - Ce - 1;else if (fe.position === "right") Re = L[ke] + 2;else if (fe.actorIds.length >= 2) {
        const Ne = y.get(fe.actorIds[1]) ?? ke;
        Re = Math.floor((L[ke] + L[Ne]) / 2) - Math.floor(Ce / 2);
      } else Re = L[ke] - Math.floor(Ce / 2);
      Re = Math.max(0, Re), j.push({
        x: Re,
        y: q,
        width: Ce,
        height: ye,
        lines: me
      }), q += ye;
    }
    for (let pe = 0; pe < s.blocks.length; pe++) s.blocks[pe].endIndex === ce && (q += 1, B.set(pe, q), q += 1);
  }
  q += 1;
  const z = q,
    Y = z + M,
    Z = L[L.length - 1] ?? 0,
    X = x[x.length - 1] ?? 0;
  let K = Z + X + 2;
  for (let ce = 0; ce < s.messages.length; ce++) {
    const le = s.messages[ce];
    if (le.from === le.to) {
      const ue = y.get(le.from),
        de = L[ue] + 6 + 2 + le.label.length;
      K = Math.max(K, de + 1);
    }
  }
  for (const ce of j) K = Math.max(K, ce.x + ce.width + 1);
  const Q = U$(K, Y - 1),
    te = SIn(K, Y - 1);
  function ee(ce, le, ue, de) {
    ce >= 0 && ce < Q.length && le >= 0 && le < (Q[0]?.length ?? 0) && (Q[ce][le] = ue, kIn(te, ce, le, de));
  }
  function ne(ce, le, ue) {
    const de = q5(ue),
      pe = $Ms(ue),
      fe = pe + 2 * w + 2,
      me = de.length + 2,
      Ce = ce - Math.floor(fe / 2);
    ee(Ce, le, l, "border");
    for (let ke = 1; ke < fe - 1; ke++) ee(Ce + ke, le, a, "border");
    ee(Ce + fe - 1, le, u, "border");
    for (let ke = 0; ke < de.length; ke++) {
      const Re = le + 1 + ke;
      ee(Ce, Re, c, "border"), ee(Ce + fe - 1, Re, c, "border");
      const Ne = de[ke],
        Ke = Ce + 1 + w + Math.floor((pe - Ne.length) / 2);
      for (let qe = 0; qe < Ne.length; qe++) ee(Ke + qe, Re, Ne[qe], "text");
    }
    const ye = le + me - 1;
    ee(Ce, ye, h, "border");
    for (let ke = 1; ke < fe - 1; ke++) ee(Ce + ke, ye, a, "border");
    ee(Ce + fe - 1, ye, p, "border");
  }
  for (let ce = 0; ce < s.actors.length; ce++) {
    const le = L[ce];
    for (let ue = M; ue <= z; ue++) ee(le, ue, c, "line");
  }
  for (let ce = 0; ce < s.actors.length; ce++) {
    const le = s.actors[ce];
    ne(L[ce], 0, le.label), ne(L[ce], z, le.label), o || (ee(L[ce], M - 1, g, "junction"), ee(L[ce], z, f, "junction"));
  }
  for (let ce = 0; ce < s.messages.length; ce++) {
    const le = s.messages[ce],
      ue = y.get(le.from),
      de = y.get(le.to),
      pe = L[ue],
      fe = L[de],
      me = ue === de,
      Ce = le.lineStyle === "dashed",
      ye = le.arrowHead === "filled",
      ke = Ce ? o ? "." : "\u254C" : a;
    if (me) {
      const Re = O[ce],
        Ne = Math.max(4, 4);
      ee(pe, Re, v, "junction");
      for (let je = pe + 1; je < pe + Ne; je++) ee(je, Re, ke, "line");
      ee(pe + Ne, Re, o ? "+" : "\u2510", "corner"), ee(pe + Ne, Re + 1, c, "line");
      const Ke = pe + Ne + 2;
      for (let je = 0; je < le.label.length; je++) Ke + je < K && ee(Ke + je, Re + 1, le.label[je], "text");
      const qe = ye ? o ? "<" : "\u25C0" : o ? "<" : "\u25C1";
      ee(pe, Re + 2, qe, "arrow");
      for (let je = pe + 1; je < pe + Ne; je++) ee(je, Re + 2, ke, "line");
      ee(pe + Ne, Re + 2, o ? "+" : "\u2518", "corner");
    } else {
      const Re = F[ce],
        Ne = O[ce],
        Ke = pe < fe,
        qe = Math.floor((pe + fe) / 2),
        je = q5(le.label);
      for (let it = 0; it < je.length; it++) {
        const Ge = je[it],
          Xe = qe - Math.floor(Ge.length / 2),
          Be = Re + it;
        for (let dt = 0; dt < Ge.length; dt++) {
          const et = Xe + dt;
          et >= 0 && et < K && ee(et, Be, Ge[dt], "text");
        }
      }
      if (Ke) {
        for (let Ge = pe + 1; Ge < fe; Ge++) ee(Ge, Ne, ke, "line");
        ee(fe, Ne, ye ? o ? ">" : "\u25B6" : o ? ">" : "\u25B7", "arrow");
      } else {
        for (let Ge = fe + 1; Ge < pe; Ge++) ee(Ge, Ne, ke, "line");
        ee(fe, Ne, ye ? o ? "<" : "\u25C0" : o ? "<" : "\u25C1", "arrow");
      }
    }
  }
  for (let ce = 0; ce < s.blocks.length; ce++) {
    const le = s.blocks[ce],
      ue = H.get(ce),
      de = B.get(ce);
    if (ue === void 0 || de === void 0) continue;
    let pe = K,
      fe = 0;
    for (let Re = le.startIndex; Re <= le.endIndex && !(Re >= s.messages.length); Re++) {
      const Ne = s.messages[Re],
        Ke = y.get(Ne.from) ?? 0,
        qe = y.get(Ne.to) ?? 0;
      pe = Math.min(pe, L[Math.min(Ke, qe)]), fe = Math.max(fe, L[Math.max(Ke, qe)]);
    }
    const me = Math.max(0, pe - 4),
      Ce = Math.min(K - 1, fe + 4);
    ee(me, ue, l, "border");
    for (let Re = me + 1; Re < Ce; Re++) ee(Re, ue, a, "border");
    ee(Ce, ue, u, "border");
    const ye = le.label ? `${le.type} [${le.label}]` : le.type,
      ke = q5(ye);
    for (let Re = 0; Re < ke.length && ue + Re < de; Re++) {
      const Ne = ke[Re];
      for (let Ke = 0; Ke < Ne.length && me + 1 + Ke < Ce; Ke++) ee(me + 1 + Ke, ue + Re, Ne[Ke], "text");
    }
    ee(me, de, h, "border");
    for (let Re = me + 1; Re < Ce; Re++) ee(Re, de, a, "border");
    ee(Ce, de, p, "border");
    for (let Re = ue + 1; Re < de; Re++) ee(me, Re, c, "border"), ee(Ce, Re, c, "border");
    for (let Re = 0; Re < le.dividers.length; Re++) {
      const Ne = G.get(`${ce}:${Re}`);
      if (Ne === void 0) continue;
      const Ke = oe();
      ee(me, Ne, v, "junction");
      for (let je = me + 1; je < Ce; je++) ee(je, Ne, Ke, "line");
      ee(Ce, Ne, b, "junction");
      const qe = le.dividers[Re].label;
      if (qe) {
        const je = `[${qe}]`;
        for (let it = 0; it < je.length && me + 1 + it < Ce; it++) ee(me + 1 + it, Ne, je[it], "text");
      }
    }
  }
  for (const ce of j) {
    wQe(Q, ce.x + ce.width, ce.y + ce.height), eyt(te, ce.x + ce.width, ce.y + ce.height), ee(ce.x, ce.y, l, "border");
    for (let ue = 1; ue < ce.width - 1; ue++) ee(ce.x + ue, ce.y, a, "border");
    ee(ce.x + ce.width - 1, ce.y, u, "border");
    for (let ue = 0; ue < ce.lines.length; ue++) {
      const de = ce.y + 1 + ue;
      ee(ce.x, de, c, "border"), ee(ce.x + ce.width - 1, de, c, "border");
      for (let pe = 0; pe < ce.lines[ue].length; pe++) ee(ce.x + 2 + pe, de, ce.lines[ue][pe], "text");
    }
    const le = ce.y + ce.height - 1;
    ee(ce.x, le, h, "border");
    for (let ue = 1; ue < ce.width - 1; ue++) ee(ce.x + ue, le, a, "border");
    ee(ce.x + ce.width - 1, le, p, "border");
  }
  return P2i(Q, {
    roleCanvas: te,
    colorMode: n,
    theme: i
  });
  function oe() {
    return o ? "-" : "\u254C";
  }
}
function Njl(e) {
  const t = {
      classes: [],
      relationships: [],
      namespaces: []
    },
    n = new Map();
  let i = null,
    r = null,
    s = 0;
  for (let o = 1; o < e.length; o++) {
    const a = e[o];
    if (r && s > 0) {
      if (a === "}") {
        s--, s === 0 && (r = null);
        continue;
      }
      const f = a.match(/^<<(\w+)>>$/);
      if (f) {
        r.annotation = f[1];
        continue;
      }
      const v = Ojl(a);
      v && (v.isMethod ? r.methods.push(v.member) : r.attributes.push(v.member));
      continue;
    }
    const c = a.match(/^namespace\s+(\S+)\s*\{$/);
    if (c) {
      i = {
        name: c[1],
        classIds: []
      };
      continue;
    }
    if (a === "}" && i) {
      t.namespaces.push(i), i = null;
      continue;
    }
    const l = a.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*\{$/);
    if (l) {
      const f = l[1],
        v = l[2],
        b = p8t(n, f);
      v && (b.label = `${f}<${v}>`), r = b, s = 1, i && i.classIds.push(f);
      continue;
    }
    const u = a.match(/^class\s+(\S+?)(?:\s*~(\w+)~)?\s*$/);
    if (u) {
      const f = u[1],
        v = u[2],
        b = p8t(n, f);
      v && (b.label = `${f}<${v}>`), i && i.classIds.push(f);
      continue;
    }
    const h = a.match(/^class\s+(\S+?)\s*\{\s*<<(\w+)>>\s*\}$/);
    if (h) {
      const f = p8t(n, h[1]);
      f.annotation = h[2];
      continue;
    }
    const p = a.match(/^(\S+?)\s*:\s*(.+)$/);
    if (p) {
      const f = p[2];
      if (!f.match(/<\|--|--|\*--|o--|-->|\.\.>|\.\.\|>/)) {
        const v = p8t(n, p[1]),
          b = Ojl(f);
        b && (b.isMethod ? v.methods.push(b.member) : v.attributes.push(b.member));
        continue;
      }
    }
    const g = sFf(a);
    if (g) {
      p8t(n, g.from), p8t(n, g.to), t.relationships.push(g);
      continue;
    }
  }
  return t.classes = [...n.values()], t;
}
function p8t(e, t) {
  let n = e.get(t);
  return n || (n = {
    id: t,
    label: t,
    attributes: [],
    methods: []
  }, e.set(t, n)), n;
}
function Ojl(e) {
  const t = e.trim().replace(/;$/, "");
  if (!t) return null;
  let n = "",
    i = t;
  /^[+\-#~]/.test(i) && (n = i[0], i = i.slice(1).trim());
  const r = i.match(/^(.+?)\(([^)]*)\)(?:\s*(.+))?$/);
  if (r) {
    const u = r[1].trim(),
      h = r[2]?.trim() || void 0,
      p = r[3]?.trim(),
      g = u.endsWith("$") || i.includes("$"),
      f = u.endsWith("*") || i.includes("*");
    return {
      member: {
        visibility: n,
        name: u.replace(/[$*]$/, ""),
        type: p || void 0,
        isStatic: g,
        isAbstract: f,
        isMethod: !0,
        params: h
      },
      isMethod: !0
    };
  }
  const s = i.split(/\s+/);
  let o, a;
  s.length >= 2 ? (a = s[0], o = s.slice(1).join(" ")) : o = s[0] ?? i;
  const c = o.endsWith("$"),
    l = o.endsWith("*");
  return {
    member: {
      visibility: n,
      name: o.replace(/[$*]$/, ""),
      type: a || void 0,
      isStatic: c,
      isAbstract: l,
      isMethod: !1
    },
    isMethod: !1
  };
}
function sFf(e) {
  const t = e.match(/^(\S+?)\s+(?:"([^"]*?)"\s+)?(<\|--|<\|\.\.|\*--|o--|-->|--\*|--o|--\|>|\.\.>|\.\.\|>|<--|<\.\.?|--)\s+(?:"([^"]*?)"\s+)?(\S+?)(?:\s*:\s*(.+))?$/);
  if (!t) return null;
  const n = t[1],
    i = t[2],
    r = i ? B$(i) : void 0,
    s = t[3].trim(),
    o = t[4],
    a = o ? B$(o) : void 0,
    c = t[5],
    l = t[6]?.trim(),
    u = l ? B$(l) : void 0,
    h = oFf(s);
  return h ? {
    from: n,
    to: c,
    type: h.type,
    markerAt: h.markerAt,
    label: u,
    fromCardinality: r,
    toCardinality: a
  } : null;
}
function oFf(e) {
  switch (e.trim()) {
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
function aFf(e) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(e) ? "border" : "text";
}
function Fjl(e) {
  const t = e.visibility || "",
    n = e.type ? `: ${e.type}` : "";
  return `${t}${e.name}${n}`;
}
function cFf(e) {
  const t = [];
  e.annotation && t.push(`<<${e.annotation}>>`);
  const n = q5(e.label);
  t.push(...n);
  const i = e.attributes.map(Fjl),
    r = e.methods.map(Fjl);
  return i.length === 0 && r.length === 0 ? [t] : r.length === 0 ? [t, i] : [t, i, r];
}
function lFf(e, t) {
  return {
    type: e,
    markerAt: t,
    dashed: e === "dependency" || e === "realization"
  };
}
function TQe(e, t, n) {
  switch (e) {
    case "inheritance":
    case "realization":
      return n === "down" ? t ? "^" : "\u25B3" : n === "up" ? t ? "v" : "\u25BD" : n === "left" ? t ? ">" : "\u25C1" : t ? "<" : "\u25B7";
    case "composition":
      return t ? "*" : "\u25C6";
    case "aggregation":
      return t ? "o" : "\u25C7";
    case "association":
    case "dependency":
      return n === "down" ? t ? "v" : "\u25BC" : n === "up" ? t ? "^" : "\u25B2" : n === "left" ? t ? "<" : "\u25C0" : t ? ">" : "\u25B6";
  }
}
function uFf(e, t, n, i) {
  const r = e.split(`
`).map(K => K.trim()).filter(K => K.length > 0 && !K.startsWith("%%")),
    s = Njl(r);
  if (s.classes.length === 0) return "";
  const o = t.useAscii,
    a = 4,
    c = 3,
    l = new Map(),
    u = new Map(),
    h = new Map();
  for (const K of s.classes) {
    const Q = cFf(K);
    l.set(K.id, Q);
    let te = 0;
    for (const ce of Q) for (const le of ce) te = Math.max(te, le.length);
    const ee = te + 4;
    let ne = 0;
    for (const ce of Q) ne += Math.max(ce.length, 1);
    const oe = ne + (Q.length - 1) + 2;
    u.set(K.id, ee), h.set(K.id, oe);
  }
  const p = new Map();
  for (const K of s.classes) p.set(K.id, K);
  const g = new Map(),
    f = new Map();
  for (const K of s.relationships) {
    const Q = K.type === "inheritance" || K.type === "realization",
      te = Q && K.markerAt === "to" ? K.to : K.from,
      ee = Q && K.markerAt === "to" ? K.from : K.to;
    g.has(ee) || g.set(ee, new Set()), g.get(ee).add(te), f.has(te) || f.set(te, new Set()), f.get(te).add(ee);
  }
  const v = new Map(),
    y = s.classes.filter(K => !g.has(K.id) || g.get(K.id).size === 0).map(K => K.id);
  for (const K of y) v.set(K, 0);
  const w = s.classes.length - 1;
  let E = 0;
  for (; E < y.length;) {
    const K = y[E++],
      Q = f.get(K);
    if (Q) for (const te of Q) {
      const ee = (v.get(K) ?? 0) + 1;
      ee > w || (!v.has(te) || v.get(te) < ee) && (v.set(te, ee), y.push(te));
    }
  }
  for (const K of s.classes) v.has(K.id) || v.set(K.id, 0);
  const x = Math.max(...v.values(), 0),
    A = Array.from({
      length: x + 1
    }, () => []);
  for (const K of s.classes) A[v.get(K.id)].push(K.id);
  const M = new Map();
  let D = 0;
  for (let K = 0; K <= x; K++) {
    const Q = A[K];
    if (Q.length === 0) continue;
    let te = 0,
      ee = 0;
    for (const ne of Q) {
      const oe = p.get(ne),
        ce = u.get(ne),
        le = h.get(ne);
      M.set(ne, {
        cls: oe,
        sections: l.get(ne),
        x: te,
        y: D,
        width: ce,
        height: le
      }), te += ce + a, ee = Math.max(ee, le);
    }
    D += ee + c;
  }
  let L = 0,
    O = 0;
  for (const K of M.values()) L = Math.max(L, K.x + K.width), O = Math.max(O, K.y + K.height);
  L += 4, O += 2;
  const F = U$(L - 1, O - 1),
    H = SIn(L - 1, O - 1);
  function B(K, Q, te, ee) {
    K >= 0 && K < F.length && Q >= 0 && Q < (F[0]?.length ?? 0) && (F[K][Q] = te, kIn(H, K, Q, ee));
  }
  for (const K of M.values()) {
    const Q = Rjl(K.sections, o);
    for (let te = 0; te < Q.length; te++) for (let ee = 0; ee < Q[0].length; ee++) {
      const ne = Q[te][ee];
      if (ne !== " ") {
        const oe = K.x + te,
          ce = K.y + ee;
        oe < L && ce < O && B(oe, ce, ne, aFf(ne));
      }
    }
  }
  const G = [];
  for (const K of M.values()) G.push({
    x1: K.x,
    x2: K.x + K.width - 1,
    y1: K.y,
    y2: K.y + K.height - 1
  });
  function j(K, Q, te) {
    for (const [ee, ne] of M.entries()) if (!te?.has(ee) && K >= ne.x && K <= ne.x + ne.width - 1 && Q >= ne.y && Q <= ne.y + ne.height - 1) return !0;
    return !1;
  }
  function q(K, Q, te, ee) {
    let ne = !0;
    for (let oe = Math.min(Q, te); oe <= Math.max(Q, te); oe++) if (j(K, oe, ee)) {
      ne = !1;
      break;
    }
    if (ne) return K;
    for (let oe = 1; oe < L + 10; oe++) {
      const ce = K + oe;
      ne = !0;
      for (let ue = Math.min(Q, te); ue <= Math.max(Q, te); ue++) if (j(ce, ue, ee)) {
        ne = !1;
        break;
      }
      if (ne) return ce;
      const le = K - oe;
      if (le >= 0) {
        ne = !0;
        for (let ue = Math.min(Q, te); ue <= Math.max(Q, te); ue++) if (j(le, ue, ee)) {
          ne = !1;
          break;
        }
        if (ne) return le;
      }
    }
    return L + 2;
  }
  const z = o ? "-" : "\u2500",
    Y = o ? "|" : "\u2502",
    Z = o ? "." : "\u254C",
    X = o ? ":" : "\u250A";
  for (const K of s.relationships) {
    const Q = M.get(K.from),
      te = M.get(K.to);
    if (!Q || !te) continue;
    const ee = lFf(K.type, K.markerAt),
      ne = ee.dashed ? Z : z,
      oe = ee.dashed ? X : Y,
      ce = new Set([K.from, K.to]),
      le = Q.x + Math.floor(Q.width / 2),
      ue = Q.y + Q.height - 1,
      de = te.x + Math.floor(te.width / 2),
      pe = te.y;
    if (ue < pe) {
      const fe = q(le, ue + 1, pe - 1, ce),
        me = fe !== le;
      if (fe >= L && wQe(F, fe + 2, O), me) {
        const Ce = ue + 1,
          ye = pe - 1,
          ke = Math.min(le, fe),
          Re = Math.max(le, fe);
        for (let Ne = ke; Ne <= Re; Ne++) B(Ne, Ce, ne, "line");
        !o && Ce < (F[0]?.length ?? 0) && (le < fe ? (B(le, Ce, "\u2514", "corner"), B(fe, Ce, "\u2510", "corner")) : (B(le, Ce, "\u2518", "corner"), B(fe, Ce, "\u250C", "corner")));
        for (let Ne = Ce + 1; Ne <= ye; Ne++) B(fe, Ne, oe, "line");
        if (fe !== de) {
          const Ne = Math.min(fe, de),
            Ke = Math.max(fe, de);
          for (let qe = Ne; qe <= Ke; qe++) B(qe, ye, ne, "line");
          !o && ye < (F[0]?.length ?? 0) && (fe < de ? (B(fe, ye, "\u2514", "corner"), B(de, ye, "\u2510", "corner")) : (B(fe, ye, "\u2518", "corner"), B(de, ye, "\u250C", "corner")));
        }
        if (ee.markerAt === "to") {
          const Ne = TQe(ee.type, o, "down");
          B(de, ye, Ne, "arrow");
        }
        if (ee.markerAt === "from") {
          const Ne = TQe(ee.type, o, "down");
          B(le, ue + 1, Ne, "arrow");
        }
      } else {
        const Ce = ue + Math.floor((pe - ue) / 2);
        for (let ye = ue + 1; ye <= Ce; ye++) B(le, ye, oe, "line");
        if (le !== de && Ce < (F[0]?.length ?? 0)) {
          const ye = Math.min(le, de),
            ke = Math.max(le, de);
          for (let Re = ye; Re <= ke; Re++) B(Re, Ce, ne, "line");
          o || (B(le, Ce, le < de ? "\u2514" : "\u2518", "corner"), B(de, Ce, le < de ? "\u2510" : "\u250C", "corner"));
        }
        for (let ye = Ce + 1; ye < pe; ye++) B(de, ye, oe, "line");
        ee.markerAt === "to" && B(de, pe - 1, TQe(ee.type, o, "down"), "arrow"), ee.markerAt === "from" && B(le, ue + 1, TQe(ee.type, o, "down"), "arrow");
      }
    } else if (te.y + te.height - 1 < Q.y) {
      const fe = Q.y,
        me = te.y + te.height - 1,
        Ce = me + Math.floor((fe - me) / 2);
      for (let ye = fe - 1; ye >= Ce; ye--) B(le, ye, oe, "line");
      if (le !== de) {
        const ye = Math.min(le, de),
          ke = Math.max(le, de);
        for (let Re = ye; Re <= ke; Re++) B(Re, Ce, ne, "line");
        !o && Ce >= 0 && Ce < O && (B(le, Ce, le < de ? "\u250C" : "\u2510", "corner"), B(de, Ce, le < de ? "\u2518" : "\u2514", "corner"));
      }
      for (let ye = Ce - 1; ye > me; ye--) B(de, ye, oe, "line");
      if (ee.markerAt === "from") {
        const ye = TQe(ee.type, o, "up"),
          ke = fe - 1;
        for (let Re = 0; Re < ye.length; Re++) B(le - Math.floor(ye.length / 2) + Re, ke, ye[Re], "arrow");
      }
      if (ee.markerAt === "to") {
        const ke = ee.type === "inheritance" || ee.type === "realization" ? "down" : "up",
          Re = TQe(ee.type, o, ke),
          Ne = me + 1;
        for (let Ke = 0; Ke < Re.length; Ke++) B(de - Math.floor(Re.length / 2) + Ke, Ne, Re[Ke], "arrow");
      }
    } else {
      const fe = Math.max(ue, te.y + te.height - 1) + 2;
      wQe(F, L, fe + 1), eyt(H, L, fe + 1);
      for (let ye = ue + 1; ye <= fe; ye++) B(le, ye, oe, "line");
      const me = Math.min(le, de),
        Ce = Math.max(le, de);
      for (let ye = me; ye <= Ce; ye++) B(ye, fe, ne, "line");
      for (let ye = fe - 1; ye >= te.y + te.height; ye--) B(de, ye, oe, "line");
      if (ee.markerAt === "from") {
        const ye = TQe(ee.type, o, "down"),
          ke = ue + 1;
        for (let Re = 0; Re < ye.length; Re++) B(le - Math.floor(ye.length / 2) + Re, ke, ye[Re], "arrow");
      }
      if (ee.markerAt === "to") {
        const ye = TQe(ee.type, o, "up"),
          ke = te.y + te.height;
        for (let Re = 0; Re < ye.length; Re++) B(de - Math.floor(ye.length / 2) + Re, ke, ye[Re], "arrow");
      }
    }
    if (K.label) {
      const fe = q5(K.label),
        me = Math.max(...fe.map(qe => qe.length)) + 2;
      let Ce, ye;
      if (ue < pe) Ce = Math.floor((ue + 1 + pe - 1) / 2), ye = Math.floor((le + de) / 2);else if (te.y + te.height - 1 < Q.y) {
        const qe = te.y + te.height - 1;
        Ce = Math.floor((qe + 1 + Q.y - 1) / 2), ye = Math.floor((le + de) / 2);
      } else Ce = Math.max(ue, te.y + te.height - 1) + 2, ye = Math.floor((le + de) / 2);
      let ke = Ce;
      const Re = Math.floor(fe.length / 2);
      let Ne = !1;
      for (let qe = 0; qe < fe.length; qe++) {
        const je = ke - Re + qe,
          it = ye - Math.floor(me / 2),
          Ge = Math.max(0, it);
        for (let Xe = Ge; Xe < Ge + me; Xe++) if (j(Xe, je, ce)) {
          Ne = !0;
          break;
        }
        if (Ne) break;
      }
      if (Ne) {
        const qe = ue + 1,
          je = pe - 1;
        for (let it = qe; it <= je; it++) {
          let Ge = !0;
          const Xe = ye - Math.floor(me / 2),
            Be = Math.max(0, Xe);
          for (let dt = Be; dt < Be + me; dt++) if (j(dt, it, ce)) {
            Ge = !1;
            break;
          }
          if (Ge) {
            ke = it;
            break;
          }
        }
      }
      const Ke = ke - Re;
      for (let qe = 0; qe < fe.length; qe++) {
        const je = ` ${fe[qe]} `,
          it = ye - Math.floor(je.length / 2),
          Ge = Math.max(0, it),
          Xe = Ke + qe,
          Be = Ge + je.length;
        Be > 0 && Xe >= 0 && (wQe(F, Math.max(Be, 1), Math.max(Xe + 1, 1)), eyt(H, Math.max(Be, 1), Math.max(Xe + 1, 1)));
        for (let dt = 0; dt < je.length; dt++) {
          const et = Ge + dt;
          et >= 0 && Xe >= 0 && B(et, Xe, je[dt], "text");
        }
      }
    }
  }
  return P2i(F, {
    roleCanvas: H,
    colorMode: n,
    theme: i
  });
}
function Bjl(e) {
  const t = {
      entities: [],
      relationships: []
    },
    n = new Map();
  let i = null;
  for (let r = 1; r < e.length; r++) {
    const s = e[r];
    if (i) {
      if (s === "}") {
        i = null;
        continue;
      }
      const c = dFf(s);
      c && i.attributes.push(c);
      continue;
    }
    const o = s.match(/^(\S+)\s*\{$/);
    if (o) {
      const c = o[1];
      i = VMs(n, c);
      continue;
    }
    const a = hFf(s);
    if (a) {
      VMs(n, a.entity1), VMs(n, a.entity2), t.relationships.push(a);
      continue;
    }
  }
  return t.entities = [...n.values()], t;
}
function VMs(e, t) {
  let n = e.get(t);
  return n || (n = {
    id: t,
    label: t,
    attributes: []
  }, e.set(t, n)), n;
}
function dFf(e) {
  const t = e.match(/^(\S+)\s+(\S+)(?:\s+(.+))?$/);
  if (!t) return null;
  const n = t[1],
    i = t[2],
    r = t[3]?.trim() ?? "",
    s = [];
  let o;
  const a = r.match(/"([^"]*)"/);
  a && (o = B$(a[1]));
  const c = r.replace(/"[^"]*"/, "").trim();
  for (const l of c.split(/\s+/)) {
    const u = l.toUpperCase();
    (u === "PK" || u === "FK" || u === "UK") && s.push(u);
  }
  return {
    type: n,
    name: i,
    keys: s,
    comment: o
  };
}
function hFf(e) {
  const t = e.match(/^(\S+)\s+([|o}{]+(?:--|\.\.)[|o}{]+)\s+(\S+)\s*:\s*(.+)$/);
  if (!t) return null;
  const n = t[1],
    i = t[2],
    r = t[3],
    s = t[4].trim().replace(/^["']|["']$/g, ""),
    o = B$(s),
    a = i.match(/^([|o}{]+)(--|\.\.?)([|o}{]+)$/);
  if (!a) return null;
  const c = a[1],
    l = a[2],
    u = a[3],
    h = Ujl(c),
    p = Ujl(u),
    g = l === "--";
  return !h || !p ? null : {
    entity1: n,
    entity2: r,
    cardinality1: h,
    cardinality2: p,
    label: o,
    identifying: g
  };
}
function Ujl(e) {
  const t = e.split("").sort().join("");
  return t === "||" ? "one" : t === "o|" ? "zero-one" : t === "|}" || t === "{|" ? "many" : t === "{o" || t === "o{" ? "zero-many" : null;
}
function pFf(e) {
  return /^[\u250C\u2510\u2514\u2518\u251C\u2524\u252C\u2534\u253C\u2502\u2500\u256D\u256E\u2570\u256F+\-|]$/.test(e) ? "border" : "text";
}
function mFf(e) {
  return `${e.keys.length > 0 ? e.keys.join(",") + " " : "   "}${e.type} ${e.name}`;
}
function gFf(e) {
  const t = q5(e.label),
    n = e.attributes.map(mFf);
  return n.length === 0 ? [t] : [t, n];
}
function N2i(e, t, n = !1) {
  if (t) switch (e) {
    case "one":
      return "|";
    case "zero-one":
      return "o|";
    case "many":
      return n ? "<" : ">";
    case "zero-many":
      return n ? "o<" : ">o";
  } else switch (e) {
    case "one":
      return "\u2502";
    case "zero-one":
      return "\u25CB\u2502";
    case "many":
      return n ? "\u255F" : "\u2562";
    case "zero-many":
      return n ? "\u25CB\u255F" : "\u2562\u25CB";
  }
}
function fFf(e) {
  const t = new Set(),
    n = [],
    i = new Map();
  for (const s of e.entities) i.set(s.id, new Set());
  for (const s of e.relationships) i.get(s.entity1)?.add(s.entity2), i.get(s.entity2)?.add(s.entity1);
  function r(s, o) {
    const a = [s];
    for (; a.length > 0;) {
      const c = a.pop();
      if (!t.has(c)) {
        t.add(c), o.add(c);
        for (const l of i.get(c) ?? []) t.has(l) || a.push(l);
      }
    }
  }
  for (const s of e.entities) if (!t.has(s.id)) {
    const o = new Set();
    r(s.id, o), o.size > 0 && n.push(o);
  }
  return n;
}
function vFf(e, t, n, i) {
  const r = e.split(`
`).map(F => F.trim()).filter(F => F.length > 0 && !F.startsWith("%%")),
    s = Bjl(r);
  if (s.entities.length === 0) return "";
  const o = t.useAscii,
    a = 6,
    c = 4,
    l = 6,
    u = new Map(),
    h = new Map(),
    p = new Map(),
    g = new Map();
  for (const F of s.entities) {
    g.set(F.id, F);
    const H = gFf(F);
    u.set(F.id, H);
    let B = 0;
    for (const z of H) for (const Y of z) B = Math.max(B, Y.length);
    const G = B + 4;
    let j = 0;
    for (const z of H) j += Math.max(z.length, 1);
    const q = j + (H.length - 1) + 2;
    h.set(F.id, G), p.set(F.id, q);
  }
  const f = fFf(s),
    v = new Map();
  let b = 0;
  for (const F of f) {
    const H = s.entities.filter(Y => F.has(Y.id)),
      B = Math.max(2, Math.ceil(Math.sqrt(H.length)));
    let G = 0,
      j = 0,
      q = 0;
    const z = b;
    for (const Y of H) {
      const Z = h.get(Y.id),
        X = p.get(Y.id);
      q >= B && (b += j + c, G = 0, j = 0, q = 0), v.set(Y.id, {
        entity: Y,
        sections: u.get(Y.id),
        x: G,
        y: b,
        width: Z,
        height: X
      }), G += Z + a, j = Math.max(j, X), q++;
    }
    b += j + l;
  }
  let y = 0,
    w = 0;
  for (const F of v.values()) y = Math.max(y, F.x + F.width), w = Math.max(w, F.y + F.height);
  y += 4, w += 2;
  const E = U$(y - 1, w - 1),
    x = SIn(y - 1, w - 1);
  function A(F, H, B, G) {
    F >= 0 && F < E.length && H >= 0 && H < (E[0]?.length ?? 0) && (E[F][H] = B, kIn(x, F, H, G));
  }
  for (const F of v.values()) {
    const H = Rjl(F.sections, o);
    for (let B = 0; B < H.length; B++) for (let G = 0; G < H[0].length; G++) {
      const j = H[B][G];
      if (j !== " ") {
        const q = F.x + B,
          z = F.y + G;
        q < y && z < w && A(q, z, j, pFf(j));
      }
    }
  }
  const M = o ? "-" : "\u2500",
    D = o ? "|" : "\u2502",
    L = o ? "." : "\u254C",
    O = o ? ":" : "\u250A";
  for (const F of s.relationships) {
    const H = v.get(F.entity1),
      B = v.get(F.entity2);
    if (!H || !B) continue;
    const G = F.identifying ? M : L,
      j = F.identifying ? D : O,
      q = H.x + Math.floor(H.width / 2),
      z = H.y + Math.floor(H.height / 2),
      Y = B.x + Math.floor(B.width / 2),
      Z = B.y + Math.floor(B.height / 2);
    if (Math.abs(z - Z) < Math.max(H.height, B.height)) {
      const [K, Q] = q < Y ? [H, B] : [B, H],
        [te, ee] = q < Y ? [F.cardinality1, F.cardinality2] : [F.cardinality2, F.cardinality1],
        ne = K.x + K.width,
        oe = Q.x - 1,
        ce = K.y + Math.floor(K.height / 2);
      for (let de = ne; de <= oe; de++) A(de, ce, G, "line");
      const le = N2i(te, o, !1);
      for (let de = 0; de < le.length; de++) A(ne + de, ce, le[de], "arrow");
      const ue = N2i(ee, o, !0);
      for (let de = 0; de < ue.length; de++) A(oe - ue.length + 1 + de, ce, ue[de], "arrow");
      if (F.label) {
        const de = q5(F.label),
          pe = Math.floor((ne + oe) / 2);
        for (let fe = 0; fe < de.length; fe++) {
          const me = de[fe],
            Ce = Math.max(ne, pe - Math.floor(me.length / 2)),
            ye = ce + 1 + fe;
          wQe(E, Math.max(Ce + me.length, 1), Math.max(ye + 1, 1)), eyt(x, Math.max(Ce + me.length, 1), Math.max(ye + 1, 1));
          for (let ke = 0; ke < me.length; ke++) {
            const Re = Ce + ke;
            Re >= ne && Re <= oe && A(Re, ye, me[ke], "text");
          }
        }
      }
    } else {
      const [K, Q] = z < Z ? [H, B] : [B, H],
        [te, ee] = z < Z ? [F.cardinality1, F.cardinality2] : [F.cardinality2, F.cardinality1],
        ne = K.y + K.height,
        oe = Q.y - 1,
        ce = K.x + Math.floor(K.width / 2);
      for (let fe = ne; fe <= oe; fe++) A(ce, fe, j, "line");
      const le = Q.x + Math.floor(Q.width / 2);
      if (ce !== le) {
        const fe = Math.floor((ne + oe) / 2),
          me = Math.min(ce, le),
          Ce = Math.max(ce, le);
        for (let ye = me; ye <= Ce; ye++) A(ye, fe, G, "line");
        for (let ye = fe + 1; ye <= oe; ye++) A(le, ye, j, "line");
      }
      const ue = N2i(te, o, !1);
      for (let fe = 0; fe < ue.length; fe++) A(ce - Math.floor(ue.length / 2) + fe, ne, ue[fe], "arrow");
      const de = ce !== le ? le : ce,
        pe = N2i(ee, o, !0);
      for (let fe = 0; fe < pe.length; fe++) A(de - Math.floor(pe.length / 2) + fe, oe, pe[fe], "arrow");
      if (F.label) {
        const fe = q5(F.label),
          Ce = Math.floor((ne + oe) / 2) - Math.floor((fe.length - 1) / 2);
        for (let ye = 0; ye < fe.length; ye++) {
          const ke = fe[ye],
            Re = ce + 2,
            Ne = Ce + ye;
          if (Ne >= 0) for (let Ke = 0; Ke < ke.length; Ke++) {
            const qe = Re + Ke;
            qe >= 0 && (wQe(E, qe + 1, Ne + 1), eyt(x, qe + 1, Ne + 1), A(qe, Ne, ke[Ke], "text"));
          }
        }
      }
    }
  }
  return P2i(E, {
    roleCanvas: x,
    colorMode: n,
    theme: i
  });
}
function $jl(e) {
  const t = {},
    n = {},
    i = [];
  let r,
    s = !1;
  for (const o of e) {
    if (/^xychart(-beta)?\b/i.test(o)) {
      /\bhorizontal\b/i.test(o) && (s = !0);
      continue;
    }
    const a = o.match(/^title\s+"([^"]+)"/);
    if (a) {
      r = a[1];
      continue;
    }
    const c = o.match(/^x-axis\s+(?:"([^"]*)"\s*)?\[([^\]]+)\]/);
    if (c) {
      c[1] && (t.title = c[1]), t.categories = c[2].split(",").map(f => f.trim());
      continue;
    }
    const l = o.match(/^x-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (l) {
      l[1] && (t.title = l[1]), t.range = {
        min: parseFloat(l[2]),
        max: parseFloat(l[3])
      };
      continue;
    }
    const u = o.match(/^y-axis\s+(?:"([^"]*)"\s+)?(-?\d+(?:\.\d+)?)\s*-->\s*(-?\d+(?:\.\d+)?)/);
    if (u) {
      u[1] && (n.title = u[1]), n.range = {
        min: parseFloat(u[2]),
        max: parseFloat(u[3])
      };
      continue;
    }
    const h = o.match(/^y-axis\s+"([^"]+)"\s*$/);
    if (h) {
      n.title = h[1];
      continue;
    }
    const p = o.match(/^bar\s+\[([^\]]+)\]/);
    if (p) {
      i.push({
        type: "bar",
        data: Hjl(p[1])
      });
      continue;
    }
    const g = o.match(/^line\s+\[([^\]]+)\]/);
    if (g) {
      i.push({
        type: "line",
        data: Hjl(g[1])
      });
      continue;
    }
  }
  if (!n.range && i.length > 0) {
    const o = i.flatMap(u => u.data);
    let a = Math.min(...o),
      c = Math.max(...o);
    const l = c - a || 1;
    a = a - l * .1, c = c + l * .1, a > 0 && a < l * .5 && (a = 0), n.range = {
      min: a,
      max: c
    };
  }
  return n.range || (n.range = {
    min: 0,
    max: 100
  }), {
    title: r,
    horizontal: s,
    xAxis: t,
    yAxis: n,
    series: i
  };
}
function Hjl(e) {
  return e.split(",").map(t => parseFloat(t.trim()));
}
function Wjl(e) {
  const t = e.replace("#", ""),
    n = parseInt(t.substring(0, 2), 16) / 255,
    i = parseInt(t.substring(2, 4), 16) / 255,
    r = parseInt(t.substring(4, 6), 16) / 255,
    s = Math.max(n, i, r),
    o = Math.min(n, i, r),
    a = (s + o) / 2;
  if (s === o) return [0, 0, a * 100];
  const c = s - o,
    l = a > .5 ? c / (2 - s - o) : c / (s + o);
  let u;
  return s === n ? u = ((i - r) / c + (i < r ? 6 : 0)) / 6 : s === i ? u = ((r - n) / c + 2) / 6 : u = ((n - i) / c + 4) / 6, [u * 360, l * 100, a * 100];
}
function _Ff(e, t, n) {
  const i = t / 100,
    r = n / 100,
    s = (1 - Math.abs(2 * r - 1)) * i,
    o = s * (1 - Math.abs(e / 60 % 2 - 1)),
    a = r - s / 2;
  let c, l, u;
  e < 60 ? (c = s, l = o, u = 0) : e < 120 ? (c = o, l = s, u = 0) : e < 180 ? (c = 0, l = s, u = o) : e < 240 ? (c = 0, l = o, u = s) : e < 300 ? (c = o, l = 0, u = s) : (c = s, l = 0, u = o);
  const h = p => Math.round((p + a) * 255).toString(16).padStart(2, "0");
  return `#${h(c)}${h(l)}${h(u)}`;
}
function Gjl(e) {
  return /^#[0-9a-fA-F]{6}$/.test(e);
}
function bFf(e) {
  return Wjl(e)[2] < 50;
}
function jjl(e, t, n) {
  if (e === 0) return t;
  const i = Gjl(t) ? t : AIn,
    r = n && Gjl(n) ? n : void 0,
    [s, o] = Wjl(i),
    a = Math.max(55, Math.min(85, o)),
    c = Math.ceil(e / 2),
    l = e % 2 === 1,
    u = r && bFf(r) ? !l : l,
    h = u ? Math.max(25, 48 - c * 13) : Math.min(78, 55 + c * 11),
    p = (u ? -8 : 12) * c,
    g = ((s + p) % 360 + 360) % 360;
  return _Ff(g, a, h);
}