function EvI(t) {
  const e = JKc(t),
    n = PvI(e.textFormat);
  return (i, r) => {
    const s = i.split(`
`),
      o = s.length,
      a = r || fg();
    a.clear();
    for (let c = 0; c < o; c++) {
      const u = s[c],
        [d, h] = AvI(s, c, a);
      if (d != null) {
        c = h;
        continue;
      }
      xvI(u, a, e.element, n, e.textMatch);
    }
    const l = a.getChildren();
    for (const c of l) IvI(c) && a.getChildrenSize() > 1 && c.remove();
    ku() !== null && a.selectEnd();
  };
}
function IvI(t) {
  if (!SCt(t)) return !1;
  const e = t.getFirstChild();
  return e == null || t.getChildrenSize() === 1 && Au(e) && TvI.test(e.getTextContent());
}
function xvI(t, e, n, i, r) {
  const s = t.trim(),
    o = tS(s),
    a = TM();
  a.append(o), e.append(a);
  for (const {
    regExp: l,
    replace: c
  } of n) {
    const u = t.match(l);
    if (u) {
      o.setTextContent(t.slice(u[0].length)), c(a, [o], u, !0);
      break;
    }
  }
  if (Bjn(o, i, r), a.isAttached() && s.length > 0) {
    const l = a.getPreviousSibling();
    if (SCt(l) || ZS(l)) {
      let c = l;
      if (ZS(l)) {
        const u = l.getLastDescendant();
        if (u == null) c = null;else {
          const d = rct(u, jA);
          jA(d) ? c = d : c = null;
        }
      }
      c != null && c.getTextContentSize() > 0 && (c.splice(c.getChildrenSize(), 0, [iCe(), ...a.getChildren()]), a.remove());
    }
  }
}
function AvI(t, e, n) {
  if (t[e].match(e3b)) {
    let r = e;
    const s = t.length;
    for (; ++r < s;) {
      const o = t[r].match(e3b);
    }
  }
  return [null, e];
}
function Bjn(t, e, n) {
  const i = t.getTextContent();
  for (const c of n) {
    const u = i.match(c.importRegExp);
    if (u) {
      const d = u.index || 0,
        h = d + u[0].length,
        p = i.slice(0, d),
        f = i.slice(h),
        g = p.endsWith("`"),
        _ = f.startsWith("`");
      let b = d,
        y = h,
        S = !1;
      g && _ && (b = d - 1, y = h + 1, S = !0);
      let k, w, T;
      if (b === 0 ? [k, w] = t.splitText(y) : [T, k, w] = t.splitText(b, y), T && Bjn(T, e, n), w && Bjn(w, e, n), S) {
        const A = k.getTextContent().slice(1, -1);
        k.setTextContent(A);
        const P = A.match(c.importRegExp);
        if (P) {
          const M = k.getParent(),
            N = M ? k.getIndexWithinParent() : -1;
          if (c.replace(k, P), M && N >= 0) {
            const U = M.getChildren()[N];
            if (U && typeof U.getChildren == "function") {
              const j = U.getChildren();
              for (const $ of j) Au($) && $.toggleFormat("code");
            } else U && Au(U) && U.toggleFormat("code");
          }
        }
      } else c.replace(k, u);
      return;
    }
  }
  const r = RvI(i, e);
  if (!r) {
    t3b(t, n);
    return;
  }
  let s, o, a;
  if (r[0] === i) s = t;else {
    const c = r.index || 0,
      u = c + r[0].length;
    c === 0 ? [s, o] = t.splitText(u) : [a, s, o] = t.splitText(c, u);
  }
  s.setTextContent(r[2]);
  const l = e.transformersByTag[r[1]];
  if (l) for (const c of l.format) s.hasFormat(c) || s.toggleFormat(c);
  s.hasFormat("code") || Bjn(s, e, n), a && Bjn(a, e, n), o && Bjn(o, e, n);
}
function t3b(t, e) {
  let n = t;
  e: for (; n;) {
    for (const i of e) {
      const r = n.getTextContent().match(i.importRegExp);
      if (!r) continue;
      const s = r.index || 0,
        o = s + r[0].length;
      let a, l;
      s === 0 ? [a, n] = n.splitText(o) : [, a, l] = n.splitText(s, o), l && t3b(l, e), i.replace(a, r);
      continue e;
    }
    break;
  }
}
function RvI(t, e) {
  const n = t.match(e.openTagsRegExp);
  if (n == null) return null;
  for (const i of n) {
    const r = i.replace(/^\s/, ""),
      s = e.fullMatchRegExpByTag[r];
    if (s == null) continue;
    const o = t.match(s),
      a = e.transformersByTag[r];
    if (o != null && a != null) {
      if (a.intraword !== !1) return o;
      const {
          index: l = 0
        } = o,
        c = t[l - 1],
        u = t[l + o[0].length];
      if ((!c || rQs.test(c)) && (!u || rQs.test(u))) return o;
    }
  }
  return null;
}
function PvI(t) {
  const e = {},
    n = {},
    i = [],
    r = "(?<![\\\\])";
  for (const s of t) {
    const {
      tag: o
    } = s;
    e[o] = s;
    const a = o.replace(/(\*|\^|\+)/g, "\\$1");
    i.push(a), JDb || ZDb || QDb ? n[o] = new RegExp(`(${a})(?![${a}\\s])(.*?[^${a}\\s])${a}(?!${a})`) : n[o] = new RegExp(`(?<![\\\\${a}])(${a})((\\\\${a})?.*?[^${a}\\s](\\\\${a})?)((?<!\\\\)|(?<=\\\\\\\\))(${a})(?![\\\\${a}])`);
  }
  return {
    fullMatchRegExpByTag: n,
    openTagsRegExp: new RegExp((JDb || ZDb || QDb ? "" : `${r}`) + "(" + i.join("|") + ")", "g"),
    transformersByTag: e
  };
}
E(), UA();
function MvI(t, e, n, i) {
  const r = t.getParent();
  if (!hpe(r) || t.getFirstChild() !== e) return !1;
  const s = e.getTextContent();
  if (s[n - 1] !== " ") return !1;
  for (const {
    regExp: o,
    replace: a
  } of i) {
    const l = s.match(o);
    if (l && l[0].length === n) {
      const c = e.getNextSiblings(),
        [u, d] = e.splitText(n);
      u.remove();
      const h = d ? [d, ...c] : c;
      return a(t, h, l, !1), !0;
    }
  }
  return !1;
}
function DvI(t, e, n) {
  let i = t.getTextContent();
  const r = i[e - 1],
    s = n[r];
  if (s == null) return !1;
  e < i.length && (i = i.slice(0, e));
  for (const o of s) {
    const a = i.match(o.regExp);
    if (a === null) continue;
    const l = a.index || 0,
      c = l + a[0].length;
    let u;
    return l === 0 ? [u] = t.splitText(c) : [, u] = t.splitText(l, c), u.selectNext(0, 0), o.replace(u, a), !0;
  }
  return !1;
}
function NvI(t, e, n) {
  const i = t.getTextContent(),
    r = e - 1,
    s = i[r],
    o = n[s];
  if (!o) return !1;
  for (const a of o) {
    const {
        tag: l
      } = a,
      c = l.length,
      u = r - c + 1;
    if (c > 1 && !i3b(i, u, l, 0, c) || i[u - 1] === " ") continue;
    const d = i[r + 1];
    if (a.intraword === !1 && d && !rQs.test(d)) continue;
    const h = t;
    let p = h,
      f = n3b(i, u, l),
      g = p;
    for (; f < 0 && (g = g.getPreviousSibling()) && !iU(g);) if (Au(g)) {
      const A = g.getTextContent();
      p = g, f = n3b(A, A.length, l);
    }
    if (f < 0 || p === h && f + c === u) continue;
    const _ = p.getTextContent();
    if (f > 0 && _[f - 1] === s) continue;
    const b = _[f - 1];
    if (a.intraword === !1 && b && !rQs.test(b)) continue;
    const y = h.getTextContent(),
      S = y.slice(0, u) + y.slice(r + 1);
    h.setTextContent(S);
    const k = p === h ? S : _;
    p.setTextContent(k.slice(0, f) + k.slice(f + c));
    const w = ku(),
      T = cja();
    rbe(T);
    const I = r - c * (p === h ? 2 : 1) + 1;
    T.anchor.set(p.__key, f, "text"), T.focus.set(h.__key, I, "text");
    for (const A of a.format) T.hasFormat(A) || T.formatText(A);
    T.anchor.set(T.focus.key, T.focus.offset, T.focus.type);
    for (const A of a.format) T.hasFormat(A) && T.toggleFormat(A);
    return Pc(w) && (T.format = w.format), !0;
  }
  return !1;
}
function n3b(t, e, n) {
  const i = n.length;
  for (let r = e; r >= i; r--) {
    const s = r - i;
    if (i3b(t, s, n, 0, i) && t[s + i] !== " ") return s;
  }
  return -1;
}
function i3b(t, e, n, i, r) {
  for (let s = 0; s < r; s++) if (t[e + s] !== n[i + s]) return !1;
  return !0;
}
function LvI(t, e) {
  const n = JKc(e),
    i = ZKc(n.textFormat, ({
      tag: o
    }) => o[o.length - 1]),
    r = ZKc(n.textMatch, ({
      trigger: o
    }) => o),
    s = (o, a, l) => {
      MvI(o, a, l, n.element) || DvI(a, l, r) || NvI(a, l, i);
    };
  return t.registerUpdateListener(({
    tags: o,
    dirtyLeaves: a,
    editorState: l,
    prevEditorState: c
  }) => {
    if (o.has("collaboration") || o.has("historic") || t.isComposing()) return;
    const u = l.read(ku),
      d = c.read(ku);
    if (!Pc(d) || !Pc(u) || !u.isCollapsed()) return;
    const h = u.anchor.key,
      p = u.anchor.offset,
      f = l._nodeMap.get(h);
    !Au(f) || !a.has(h) || p !== 1 && p > d.anchor.offset + 1 || t.update(() => {
      if (f.hasFormat("code")) return;
      const g = f.getParent();
      g !== null && s(g, f, u.anchor.offset);
    });
  });
}
E(), rxt();
var r3b = 4,
  tYc = t => (e, n, i) => {
    const r = e.getPreviousSibling(),
      s = e.getNextSibling(),
      o = MMe(t === "check" ? i[3] === "x" : void 0);
    if (ZS(s) && s.getListType() === t) {
      const l = s.getFirstChild();
      l !== null ? l.insertBefore(o) : s.append(o), e.remove();
    } else if (ZS(r) && r.getListType() === t) r.append(o), e.remove();else {
      const l = dme(t, t === "number" ? Number(i[2]) : void 0);
      l.append(o), e.replace(l);
    }
    o.append(...n), o.select(0, 0);
    const a = Math.floor(i[1].length / r3b);
    a && o.setIndent(a);
  },
  oQs = (t, e, n) => {
    const i = [],
      r = t.getChildren();
    let s = 0;
    for (const o of r) if (jA(o)) {
      if (o.getChildrenSize() === 1) {
        const u = o.getFirstChild();
        if (ZS(u)) {
          i.push(oQs(u, e, n + 1));
          continue;
        }
      }
      const a = " ".repeat(n * r3b),
        l = t.getListType(),
        c = l === "number" ? `${t.getStart() + s}. ` : l === "check" ? `- [${o.getChecked() ? "x" : " "}] ` : "- ";
      i.push(a + c + e(o)), s++;
    }
    return i.join(`
`);
  },
  nYc = {
    dependencies: [ixt, act],
    export: (t, e) => ZS(t) ? oQs(t, e, 0) : null,
    regExp: /^(\s*)[-*+]\s/,
    replace: tYc("bullet"),
    type: "element"
  },
  s3b = {
    dependencies: [ixt, act],
    export: (t, e) => ZS(t) ? oQs(t, e, 0) : null,
    regExp: /^(\s*)(?:-\s)?\s?(\[(\s|x)?\])\s/i,
    replace: tYc("check"),
    type: "element"
  },
  iYc = {
    dependencies: [ixt, act],
    export: (t, e) => ZS(t) ? oQs(t, e, 0) : null,
    regExp: /^(\s*)(\d{1,})\.\s/,
    replace: tYc("number"),
    type: "element"
  },
  rYc = {
    format: ["code"],
    tag: "`",
    type: "text-format"
  },
  OvI = {
    format: ["highlight"],
    tag: "==",
    type: "text-format"
  },
  sYc = {
    format: ["bold", "italic"],
    tag: "***",
    type: "text-format"
  },
  oYc = {
    format: ["bold", "italic"],
    intraword: !1,
    tag: "___",
    type: "text-format"
  },
  aYc = {
    format: ["bold"],
    tag: "**",
    type: "text-format"
  },
  lYc = {
    format: ["bold"],
    intraword: !1,
    tag: "__",
    type: "text-format"
  },
  cYc = {
    format: ["strikethrough"],
    tag: "~~",
    type: "text-format"
  },
  uYc = {
    format: ["italic"],
    tag: "*",
    type: "text-format"
  },
  dYc = {
    format: ["italic"],
    intraword: !1,
    tag: "_",
    type: "text-format"
  },
  FvI = [nYc, iYc],
  BvI = [rYc, sYc, oYc, aYc, lYc, OvI, uYc, dYc, cYc],
  UvI = [],
  hYc = [...FvI, ...BvI, ...UvI];
function o3b(t, e = hYc, n) {
  return EvI(e)(t, n);
}
function jvI(t = hYc, e) {
  return wvI(t)(e);
}
E(), kZf(), OMi(), AX(), UA(), E();
function a3b(t, e) {
  if (typeof document.caretRangeFromPoint < "u") {
    const n = document.caretRangeFromPoint(t, e);
    return n === null ? null : {
      node: n.startContainer,
      offset: n.startOffset
    };
  } else if (document.caretPositionFromPoint !== "undefined") {
    const n = document.caretPositionFromPoint(t, e);
    return n === null ? null : {
      node: n.offsetNode,
      offset: n.offset
    };
  } else return null;
}
QUa();
var l3b = Ud("DRAG_DROP_PASTE_FILE"),
  pYc = class Ufy extends sPe {
    static getType() {
      return "heading";
    }
    static clone(e) {
      return new Ufy(e.__tag, e.__key);
    }
    constructor(e, n) {
      super(n), this.__tag = e;
    }
    getTag() {
      return this.__tag;
    }
    createDOM(e) {
      const n = this.__tag,
        i = document.createElement(n),
        s = e.theme.heading;
      if (s !== void 0) {
        const o = s[n];
        HEl(i, o);
      }
      return i;
    }
    updateDOM(e, n) {
      return !1;
    }
    static importDOM() {
      return {
        h1: e => ({
          conversion: Ujn,
          priority: 0
        }),
        h2: e => ({
          conversion: Ujn,
          priority: 0
        }),
        h3: e => ({
          conversion: Ujn,
          priority: 0
        }),
        h4: e => ({
          conversion: Ujn,
          priority: 0
        }),
        h5: e => ({
          conversion: Ujn,
          priority: 0
        }),
        h6: e => ({
          conversion: Ujn,
          priority: 0
        }),
        p: e => {
          const i = e.firstChild;
          return i !== null && c3b(i) ? {
            conversion: () => ({
              node: null
            }),
            priority: 3
          } : null;
        },
        span: e => c3b(e) ? {
          conversion: n => ({
            node: jjn("h1")
          }),
          priority: 3
        } : null
      };
    }
    exportDOM(e) {
      const {
        element: n
      } = super.exportDOM(e);
      if (n && gXt(n)) {
        this.isEmpty() && n.append(document.createElement("br"));
        const i = this.getFormatType();
        n.style.textAlign = i;
        const r = this.getDirection();
        r && (n.dir = r);
      }
      return {
        element: n
      };
    }
    static importJSON(e) {
      const n = jjn(e.tag);
      return n.setFormat(e.format), n.setIndent(e.indent), n.setDirection(e.direction), n;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        tag: this.getTag(),
        type: "heading",
        version: 1
      };
    }
    insertNewAfter(e, n = !0) {
      const i = e ? e.anchor.offset : 0,
        r = i === this.getTextContentSize() || !e ? TM() : jjn(this.getTag()),
        s = this.getDirection();
      if (r.setDirection(s), this.insertAfter(r, n), i === 0 && !this.isEmpty() && e) {
        const o = TM();
        o.select(), this.replace(o, !0);
      }
      return r;
    }
    collapseAtStart() {
      const e = this.isEmpty() ? TM() : jjn(this.getTag());
      return this.getChildren().forEach(i => e.append(i)), this.replace(e), !0;
    }
    extractWithChild() {
      return !0;
    }
  };
function c3b(t) {
  return t.nodeName.toLowerCase() === "span" ? t.style.fontSize === "26pt" : !1;
}
function Ujn(t) {
  const e = t.nodeName.toLowerCase();
  let n = null;
  return (e === "h1" || e === "h2" || e === "h3" || e === "h4" || e === "h5" || e === "h6") && (n = jjn(e), t.style !== null && n.setFormat(t.style.textAlign)), {
    node: n
  };
}
function jjn(t) {
  return nPe(new pYc(t));
}
function $vI(t, e) {
  t.preventDefault(), e.update(() => {
    const n = ku(),
      i = FMi(t, InputEvent) || FMi(t, KeyboardEvent) ? null : t.clipboardData;
    i != null && n !== null && gZf(i, n, e);
  }, {
    tag: "paste"
  });
}
async function HvI(t, e) {
  await r00(e, FMi(t, ClipboardEvent) ? t : null), e.update(() => {
    const n = ku();
    Pc(n) ? n.removeText() : upe(n) && n.getNodes().forEach(i => i.remove());
  });
}
function aQs(t) {
  let e = null;
  if (FMi(t, DragEvent) ? e = t.dataTransfer : FMi(t, ClipboardEvent) && (e = t.clipboardData), e === null) return [!1, [], !1];
  const n = e.types,
    i = n.includes("Files"),
    r = n.includes("text/html") || n.includes("text/plain");
  return [i, Array.from(e.files), r];
}
function u3b(t) {
  const e = ku();
  if (!Pc(e)) return !1;
  const n = new Set(),
    i = e.getNodes();
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = s.getKey();
    if (n.has(o)) continue;
    const a = WEl(s),
      l = a.getKey();
    a.canIndent() && !n.has(l) && (n.add(l), t(a));
  }
  return n.size > 0;
}
function lQs(t) {
  const e = uqe(t);
  return CM(e);
}
function WvI(t) {
  const e = t.focus;
  return e.key === "root" && e.offset === fg().getChildrenSize();
}
function GvI(t) {
  return IMe(t.registerCommand(TQr, n => {
    const i = ku();
    return upe(i) ? (i.clear(), !0) : !1;
  }, 0), t.registerCommand(rPe, n => {
    const i = ku();
    return Pc(i) ? (i.deleteCharacter(n), !0) : !1;
  }, mb), t.registerCommand(Tot, n => {
    const i = ku();
    return Pc(i) ? (i.deleteWord(n), !0) : !1;
  }, mb), t.registerCommand(ECt, n => {
    const i = ku();
    return Pc(i) ? (i.deleteLine(n), !0) : !1;
  }, mb), t.registerCommand(CCt, n => {
    const i = ku();
    if (typeof n == "string") i !== null && i.insertText(n);else {
      if (i === null) return !1;
      const r = n.dataTransfer;
      if (r != null) gZf(r, i, t);else if (Pc(i)) {
        const s = n.data;
        return s && i.insertText(s), !0;
      }
    }
    return !0;
  }, mb), t.registerCommand(z0i, () => {
    const n = ku();
    return Pc(n) ? (n.removeText(), !0) : !1;
  }, mb), t.registerCommand(Eot, n => {
    const i = ku();
    return Pc(i) ? (i.formatText(n), !0) : !1;
  }, mb), t.registerCommand(unm, n => {
    const i = ku();
    if (!Pc(i) && !upe(i)) return !1;
    const r = i.getNodes();
    for (const s of r) {
      const o = rct(s, a => Kc(a) && !a.isInline());
      o !== null && o.setFormat(n);
    }
    return !0;
  }, mb), t.registerCommand(Cot, n => {
    const i = ku();
    return Pc(i) ? (i.insertLineBreak(n), !0) : !1;
  }, mb), t.registerCommand(bqt, () => {
    const n = ku();
    return Pc(n) ? (n.insertParagraph(), !0) : !1;
  }, mb), t.registerCommand(X0i, () => ($En([ppe()]), !0), mb), t.registerCommand(Rot, () => u3b(n => {
    const i = n.getIndent();
    n.setIndent(i + 1);
  }), mb), t.registerCommand(PCt, () => u3b(n => {
    const i = n.getIndent();
    i > 0 && n.setIndent(i - 1);
  }), mb), t.registerCommand(Iot, n => {
    const i = ku();
    if (upe(i) && !lQs(n.target)) {
      const r = i.getNodes();
      if (r.length > 0) return r[0].selectPrevious(), !0;
    } else if (Pc(i)) {
      const r = F0i(i.focus, !0);
      if (!n.shiftKey && CM(r) && !r.isIsolated() && !r.isInline()) return r.selectPrevious(), n.preventDefault(), !0;
    }
    return !1;
  }, mb), t.registerCommand(xot, n => {
    const i = ku();
    if (upe(i)) {
      const r = i.getNodes();
      if (r.length > 0) return r[0].selectNext(0, 0), !0;
    } else if (Pc(i)) {
      if (WvI(i)) return n.preventDefault(), !0;
      const r = F0i(i.focus, !1);
      if (!n.shiftKey && CM(r) && !r.isIsolated() && !r.isInline()) return r.selectNext(), n.preventDefault(), !0;
    }
    return !1;
  }, mb), t.registerCommand(K0i, n => {
    const i = ku();
    if (upe(i)) {
      const r = i.getNodes();
      if (r.length > 0) return n.preventDefault(), r[0].selectPrevious(), !0;
    }
    if (!Pc(i)) return !1;
    if (w_s(i, !0)) {
      const r = n.shiftKey;
      return n.preventDefault(), C_s(i, r, !0), !0;
    }
    return !1;
  }, mb), t.registerCommand(V0i, n => {
    const i = ku();
    if (upe(i) && !lQs(n.target)) {
      const s = i.getNodes();
      if (s.length > 0) return n.preventDefault(), s[0].selectNext(0, 0), !0;
    }
    if (!Pc(i)) return !1;
    const r = n.shiftKey;
    return w_s(i, !1) ? (n.preventDefault(), C_s(i, r, !1), !0) : !1;
  }, mb), t.registerCommand(YEn, n => {
    if (lQs(n.target)) return !1;
    const i = ku();
    if (!Pc(i)) return !1;
    n.preventDefault();
    const {
        anchor: r
      } = i,
      s = r.getNode();
    return i.isCollapsed() && r.offset === 0 && !Lae(s) && WEl(s).getIndent() > 0 ? t.dispatchCommand(PCt, void 0) : t.dispatchCommand(rPe, !0);
  }, mb), t.registerCommand(Y0i, n => {
    if (lQs(n.target)) return !1;
    const i = ku();
    return Pc(i) ? (n.preventDefault(), t.dispatchCommand(rPe, !1)) : !1;
  }, mb), t.registerCommand(mqe, n => {
    const i = ku();
    if (!Pc(i)) return !1;
    if (n !== null) {
      if ((UEn || BEn || jEn) && uqt) return !1;
      if (n.preventDefault(), n.shiftKey) return t.dispatchCommand(Cot, !1);
    }
    return t.dispatchCommand(bqt, void 0);
  }, mb), t.registerCommand(fqe, () => {
    const n = ku();
    return Pc(n) ? (t.blur(), !0) : !1;
  }, mb), t.registerCommand(XEn, n => {
    const [, i] = aQs(n);
    if (i.length > 0) {
      const s = n.clientX,
        o = n.clientY,
        a = a3b(s, o);
      if (a !== null) {
        const {
            offset: l,
            node: c
          } = a,
          u = uqe(c);
        if (u !== null) {
          const d = cja();
          if (Au(u)) d.anchor.set(u.getKey(), l, "text"), d.focus.set(u.getKey(), l, "text");else {
            const p = u.getParentOrThrow().getKey(),
              f = u.getIndexWithinParent() + 1;
            d.anchor.set(p, f, "element"), d.focus.set(p, f, "element");
          }
          const h = nja(d);
          rbe(h);
        }
        t.dispatchCommand(l3b, i);
      }
      return n.preventDefault(), !0;
    }
    const r = ku();
    return !!Pc(r);
  }, mb), t.registerCommand(EQr, n => {
    const [i] = aQs(n),
      r = ku();
    return !(i && !Pc(r));
  }, mb), t.registerCommand(IQr, n => {
    const [i] = aQs(n),
      r = ku();
    if (i && !Pc(r)) return !1;
    const s = n.clientX,
      o = n.clientY,
      a = a3b(s, o);
    if (a !== null) {
      const l = uqe(a.node);
      CM(l) && n.preventDefault();
    }
    return !0;
  }, mb), t.registerCommand(yqt, n => !1, mb), t.registerCommand(Sqt, n => (HvI(n, t), !0), mb), t.registerCommand(TCt, n => {
    const [, i, r] = aQs(n);
    return i.length > 0 && !r ? (t.dispatchCommand(l3b, i), !0) : pja(n.target) ? !1 : ku() !== null ? ($vI(n, t), !0) : !1;
  }, mb));
}
zZf(), D_s(), ix(), eIl(), rIl(), tJf(), B_s(), YZf(), XZf(), E(), ix(), B_s(), _i();
var qvI = {
    dependencies: [GMi],
    export: t => VZf(t) ? "***" : null,
    regExp: /^(---|\*\*\*|___)\s?$/,
    replace: (t, e, n, i) => {
      const r = F_s();
      i || t.getNextSibling() != null ? t.replace(r) : t.insertBefore(r), r.selectNext();
    },
    type: "element"
  },
  d3b = [qvI, ...hYc];
function zvI(t) {
  t = p1({
    transformers: d3b
  }, t);
  const [e] = RS();
  return jn(() => {
    const n = LvI(e, t.transformers ?? d3b);
    Zn(n);
  }), null;
}
iZf(), E(), ut(), ut(), ix(), oZf(), cZf(), dZf(), _i(), E(), _i(), ut(), AX();
function VvI(t) {
  srs || Zn(IMe(GvI(t)));
}
function KvI(t) {
  const [e] = RS(),
    n = uZf(e, t.errorBoundary);
  return VvI(e), [Kr(() => t.contentEditable), Ie(YvI, {
    get content() {
      return t.placeholder;
    }
  }), n];
}
function YvI(t) {
  const [e] = RS(),
    n = lZf(e),
    i = sZf(),
    r = vt(() => t.content);
  return Ie(Bt, {
    get when() {
      return n();
    },
    get children() {
      return Ie(Bt, {
        get when() {
          return typeof r() == "function";
        },
        get fallback() {
          return r();
        },
        get children() {
          return ws(() => r()(i()));
        }
      });
    }
  });
}
QZf(), D0(), E();
function tNt(t, e) {
  let n = t,
    i = e.clickable,
    r = e.autoApplyType;
  const s = t.indexOf("!");
  if (s !== -1) {
    n = t.slice(0, s);
    const o = t.slice(s + 1);
    o === "citation" ? i = !0 : o.length > 0 && (r = o);
  }
  return {
    value: n,
    clickable: i,
    autoApplyType: r
  };
}
function ton(t) {
  const e = (t ?? "").trim();
  if (e.length === 0) return;
  const n = parseInt(e, 10);
  if (!Number.isNaN(n) && n.toString() === e && Number.isSafeInteger(n)) return n;
}
function h3b(t) {
  const e = (t ?? "").trim();
  if (e.length === 0 || !e.includes("-")) return;
  const n = e.split("-");
  if (n.length !== 2) return;
  const i = ton(n[0]),
    r = ton(n[1]);
  if (i !== void 0 && r !== void 0) return {
    start: i,
    end: r
  };
}
function p3b(t) {
  const e = t ?? "",
    n = 3,
    i = 0;
  let r = "",
    s,
    o,
    a,
    l,
    c = !1;
  if (e.includes(":")) {
    const d = e.split(":");
    if (d.length === 4) {
      const h = d[0].trim(),
        p = d[1].trim(),
        f = d[2].trim(),
        g = d[3].trim(),
        _ = ton(p),
        b = ton(f);
      if (_ !== void 0 && b !== void 0) {
        if (r = h, o = _, a = b, s = g, c = !0, s) {
          const y = tNt(s, {
            clickable: c,
            autoApplyType: l
          });
          s = y.value, c = y.clickable, l = y.autoApplyType;
        }
      } else r = e.trim();
    } else if (d.length === 3) {
      const h = d[0].trim(),
        p = d[1].trim(),
        f = d[2].trim(),
        g = ton(h),
        _ = ton(p);
      if (g !== void 0 && _ !== void 0) {
        if (o = g, a = _, s = f, c = !0, s) {
          const b = tNt(s, {
            clickable: c,
            autoApplyType: l
          });
          s = b.value, c = b.clickable, l = b.autoApplyType;
        }
        s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
      } else {
        const b = h3b(p);
        if (b !== void 0) {
          if (r = h, o = b.start, a = b.end, s = f, c = !0, s) {
            const y = tNt(s, {
              clickable: c,
              autoApplyType: l
            });
            s = y.value, c = y.clickable, l = y.autoApplyType;
          }
        } else r = e.trim();
      }
    } else if (d.length === 2) {
      const h = d[0].trim(),
        p = d[1].trim(),
        f = h3b(h);
      if (f !== void 0) {
        if (o = f.start, a = f.end, s = p, c = !0, s) {
          const g = tNt(s, {
            clickable: c,
            autoApplyType: l
          });
          s = g.value, c = g.clickable, l = g.autoApplyType;
        }
        s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
      } else {
        const g = ton(h);
        if (g !== void 0) {
          if (o = g, a = g, s = p, c = !0, s) {
            const _ = tNt(s, {
              clickable: c,
              autoApplyType: l
            });
            s = _.value, c = _.clickable, l = _.autoApplyType;
          }
          s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
        } else if (r = h, s = p, s) {
          const _ = tNt(s, {
            clickable: c,
            autoApplyType: l
          });
          s = _.value, c = _.clickable, l = _.autoApplyType;
        }
      }
    } else r = e.trim();
  } else if (e.includes(".")) {
    s = e;
    const d = tNt(s, {
      clickable: c,
      autoApplyType: l
    });
    s = d.value, c = d.clickable, l = d.autoApplyType, r = (s.split(".").pop() ?? "").trim();
  } else if (r = e.trim(), r.includes("!")) {
    const d = tNt(r, {
      clickable: c,
      autoApplyType: l
    });
    r = d.value, c = d.clickable, l = d.autoApplyType;
  }
  return {
    rawHeader: e,
    backtickCount: n,
    indentation: i,
    info: {
      language: r,
      filePath: s ?? void 0,
      startLine: o,
      endLine: a,
      autoApplyType: l,
      clickable: c
    }
  };
}
function m3b(t, e) {
  const n = "`".repeat(Math.max(e ?? 3, 3));
  let i = "```";
  const r = t.language ?? "",
    s = t.filePath,
    o = t.autoApplyType,
    a = t.clickable === !0,
    l = t.startLine,
    c = t.endLine;
  return s ? l !== void 0 && c !== void 0 ? l === c ? i += `${l}:${s}` : i += `${l}:${c}:${s}` : (r && s.includes(".") && r !== s.split(".").pop() ? i += `${r}:${s}` : i += `${s}`, o ? i += `!${o}` : a && (i += "!citation")) : o || a ? (i += r, o ? i += `!${o}` : a && (i += "!citation")) : i += r, e !== void 0 && e > 3 ? `${n}${i.substring(3)}` : i;
}
function XvI(t) {
  const e = [];
  if (!t || t.length === 0) return e;
  const n = /(\n|^)([\t ]*)(`{3,})([^`\n]*)(?:\r?\n|$)/g;
  let i;
  for (; (i = n.exec(t)) !== null;) {
    const r = i[0],
      s = i.index + (i[1] ? i[1].length : 0),
      o = i[2] ?? "",
      a = i[3] ?? "```",
      l = (i[4] ?? "").trim(),
      c = a.length,
      u = o.length,
      d = "`".repeat(c),
      h = new RegExp(`
([	 ]*)` + d + `[	 ]*(?:\r?
|$)`, "g");
    h.lastIndex = n.lastIndex;
    let p = null,
      f = -1,
      g = 0;
    for (; (p = h.exec(t)) !== null;) {
      const A = (p[1] ?? "").length;
      if (A <= u) {
        f = h.lastIndex, g = A;
        break;
      }
    }
    if (f === -1) continue;
    const _ = n.lastIndex,
      b = p.index;
    let y = t.slice(_, b);
    if (u > 0) {
      const I = u,
        A = y.split(`
`);
      for (let P = 0; P < A.length; P++) {
        const M = A[P];
        if (M.length === 0) continue;
        let N = 0,
          O = 0;
        for (; N < I && O < M.length;) {
          const U = M.charAt(O);
          if (U === " " || U === "	") O++, N++;else break;
        }
        A[P] = M.slice(O);
      }
      y = A.join(`
`);
    }
    const S = p3b(l);
    S.backtickCount = c, S.indentation = u, e.push({
      header: S,
      content: y,
      startIndex: s,
      endIndex: f
    });
    const w = p[0],
      T = w.endsWith(`
`) || w.endsWith(`\r
`);
    n.lastIndex = T ? f - 1 : f;
  }
  return e;
}
function f3b(t, e) {
  const n = t.indentation > 0 ? " ".repeat(t.indentation) : "";
  let i = 0;
  const r = e.match(/`+/g);
  if (r) for (const u of r) u.length > i && (i = u.length);
  const s = t.backtickCount ?? 3,
    o = Math.max(3, s, i + 1),
    a = m3b(t.info, o),
    l = "`".repeat(o),
    c = t.indentation > 0 ? e.split(`
`).map(u => n + u).join(`
`) : e;
  return `${n}${a}
${c}
${n}${l}`;
}
Vo(), XD(), E(), _i(), ix(), D0(), Sn(), Bg(), Vo(), E(), D0(), AX(), E(), D0();
var GYi = class jfy extends _qe {
  constructor(e, n, i) {
    super(e, i), this.__highlightType = n;
  }
  static getType() {
    return "code-highlight";
  }
  static clone(e) {
    return new jfy(e.__text, e.__highlightType || void 0, e.__key);
  }
  getHighlightType() {
    return this.getLatest().__highlightType;
  }
  canHaveFormat() {
    return !1;
  }
  createDOM(e) {
    const n = super.createDOM(e),
      i = mYc(e.theme, this.__highlightType);
    return i && (n.className = i), n;
  }
  updateDOM(e, n, i) {
    const r = super.updateDOM(e, n, i),
      s = mYc(i.theme, e.__highlightType),
      o = mYc(i.theme, this.__highlightType);
    return s !== o && (s && n.classList.remove(s), o && n.classList.add(o)), r;
  }
  static importJSON(e) {
    const n = cQs(e.text, e.highlightType);
    return n.setFormat(e.format), n.setDetail(e.detail), n.setMode(e.mode), n.setStyle(e.style), n;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      highlightType: this.getHighlightType(),
      type: "code-highlight",
      version: 1
    };
  }
  setFormat(e) {
    return this;
  }
  isParentRequired() {
    return !0;
  }
  createParentElementNode() {
    return non();
  }
};
function cQs(t, e) {
  return nPe(new GYi(t, e));
}
function IQe(t) {
  return t instanceof GYi;
}
function uQs(t) {
  let e = t,
    n = t;
  for (; IQe(n) || wot(n);) e = n, n = n.getPreviousSibling();
  return e;
}
function QvI(t) {
  let e = t,
    n = t;
  for (; IQe(n) || wot(n);) e = n, n = n.getNextSibling();
  return e;
}
function mYc(t, e) {
  return e && t && t.codeHighlight && t.codeHighlight[e];
}