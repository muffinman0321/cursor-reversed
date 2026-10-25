function sPm(e, t) {
  if (typeof document.caretRangeFromPoint < "u") {
    const n = document.caretRangeFromPoint(e, t);
    return n === null ? null : {
      node: n.startContainer,
      offset: n.startOffset
    };
  } else if (document.caretPositionFromPoint !== "undefined") {
    const n = document.caretPositionFromPoint(e, t);
    return n === null ? null : {
      node: n.offsetNode,
      offset: n.offset
    };
  } else return null;
}
YXs();
var oPm = ku("DRAG_DROP_PASTE_FILE"),
  dTa = class ztg extends dbe {
    static getType() {
      return "heading";
    }
    static clone(t) {
      return new ztg(t.__tag, t.__key);
    }
    constructor(t, n) {
      super(n), this.__tag = t;
    }
    getTag() {
      return this.__tag;
    }
    createDOM(t) {
      const n = this.__tag,
        i = document.createElement(n),
        s = t.theme.heading;
      if (s !== void 0) {
        const o = s[n];
        MKo(i, o);
      }
      return i;
    }
    updateDOM(t, n) {
      return !1;
    }
    static importDOM() {
      return {
        h1: t => ({
          conversion: lrn,
          priority: 0
        }),
        h2: t => ({
          conversion: lrn,
          priority: 0
        }),
        h3: t => ({
          conversion: lrn,
          priority: 0
        }),
        h4: t => ({
          conversion: lrn,
          priority: 0
        }),
        h5: t => ({
          conversion: lrn,
          priority: 0
        }),
        h6: t => ({
          conversion: lrn,
          priority: 0
        }),
        p: t => {
          const i = t.firstChild;
          return i !== null && aPm(i) ? {
            conversion: () => ({
              node: null
            }),
            priority: 3
          } : null;
        },
        span: t => aPm(t) ? {
          conversion: n => ({
            node: urn("h1")
          }),
          priority: 3
        } : null
      };
    }
    exportDOM(t) {
      const {
        element: n
      } = super.exportDOM(t);
      if (n && HIt(n)) {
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
    static importJSON(t) {
      const n = urn(t.tag);
      return n.setFormat(t.format), n.setIndent(t.indent), n.setDirection(t.direction), n;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        tag: this.getTag(),
        type: "heading",
        version: 1
      };
    }
    insertNewAfter(t, n = !0) {
      const i = t ? t.anchor.offset : 0,
        r = i === this.getTextContentSize() || !t ? Lx() : urn(this.getTag()),
        s = this.getDirection();
      if (r.setDirection(s), this.insertAfter(r, n), i === 0 && !this.isEmpty() && t) {
        const o = Lx();
        o.select(), this.replace(o, !0);
      }
      return r;
    }
    collapseAtStart() {
      const t = this.isEmpty() ? Lx() : urn(this.getTag());
      return this.getChildren().forEach(i => t.append(i)), this.replace(t), !0;
    }
    extractWithChild() {
      return !0;
    }
  };
function aPm(e) {
  return e.nodeName.toLowerCase() === "span" ? e.style.fontSize === "26pt" : !1;
}
function lrn(e) {
  const t = e.nodeName.toLowerCase();
  let n = null;
  return (t === "h1" || t === "h2" || t === "h3" || t === "h4" || t === "h5" || t === "h6") && (n = urn(t), e.style !== null && n.setFormat(e.style.textAlign)), {
    node: n
  };
}
function urn(e) {
  return cbe(new dTa(e));
}
function Efk(e, t) {
  e.preventDefault(), t.update(() => {
    const n = dl(),
      i = FHn(e, InputEvent) || FHn(e, KeyboardEvent) ? null : e.clipboardData;
    i != null && n !== null && i2p(i, n, t);
  }, {
    tag: "paste"
  });
}
async function Ifk(e, t) {
  await XLb(t, FHn(e, ClipboardEvent) ? e : null), t.update(() => {
    const n = dl();
    kc(n) ? n.removeText() : mte(n) && n.getNodes().forEach(i => i.remove());
  });
}
function UIr(e) {
  let t = null;
  if (FHn(e, DragEvent) ? t = e.dataTransfer : FHn(e, ClipboardEvent) && (t = e.clipboardData), t === null) return [!1, [], !1];
  const n = t.types,
    i = n.includes("Files"),
    r = n.includes("text/html") || n.includes("text/plain");
  return [i, Array.from(t.files), r];
}
function cPm(e) {
  const t = dl();
  if (!kc(t)) return !1;
  const n = new Set(),
    i = t.getNodes();
  for (let r = 0; r < i.length; r++) {
    const s = i[r],
      o = s.getKey();
    if (n.has(o)) continue;
    const a = DKo(s),
      c = a.getKey();
    a.canIndent() && !n.has(c) && (n.add(c), e(a));
  }
  return n.size > 0;
}
function $Ir(e) {
  const t = lLe(e);
  return Px(t);
}
function xfk(e) {
  const t = e.focus;
  return t.key === "root" && t.offset === Qp().getChildrenSize();
}
function Afk(e) {
  return tSe(e.registerCommand(gWi, n => {
    const i = dl();
    return mte(i) ? (i.clear(), !0) : !1;
  }, 0), e.registerCommand(ube, n => {
    const i = dl();
    return kc(i) ? (i.deleteCharacter(n), !0) : !1;
  }, Bf), e.registerCommand(p8e, n => {
    const i = dl();
    return kc(i) ? (i.deleteWord(n), !0) : !1;
  }, Bf), e.registerCommand(zet, n => {
    const i = dl();
    return kc(i) ? (i.deleteLine(n), !0) : !1;
  }, Bf), e.registerCommand(Vet, n => {
    const i = dl();
    if (typeof n == "string") i !== null && i.insertText(n);else {
      if (i === null) return !1;
      const r = n.dataTransfer;
      if (r != null) i2p(r, i, e);else if (kc(i)) {
        const s = n.data;
        return s && i.insertText(s), !0;
      }
    }
    return !0;
  }, Bf), e.registerCommand(XLn, () => {
    const n = dl();
    return kc(n) ? (n.removeText(), !0) : !1;
  }, Bf), e.registerCommand(m8e, n => {
    const i = dl();
    return kc(i) ? (i.formatText(n), !0) : !1;
  }, Bf), e.registerCommand(X4u, n => {
    const i = dl();
    if (!kc(i) && !mte(i)) return !1;
    const r = i.getNodes();
    for (const s of r) {
      const o = JHe(s, a => Yc(a) && !a.isInline());
      o !== null && o.setFormat(n);
    }
    return !0;
  }, Bf), e.registerCommand(h8e, n => {
    const i = dl();
    return kc(i) ? (i.insertLineBreak(n), !0) : !1;
  }, Bf), e.registerCommand(mwt, () => {
    const n = dl();
    return kc(n) ? (n.insertParagraph(), !0) : !1;
  }, Bf), e.registerCommand(eNn, () => (ZWt([vte()]), !0), Bf), e.registerCommand(y8e, () => cPm(n => {
    const i = n.getIndent();
    n.setIndent(i + 1);
  }), Bf), e.registerCommand(Xet, () => cPm(n => {
    const i = n.getIndent();
    i > 0 && n.setIndent(i - 1);
  }), Bf), e.registerCommand(f8e, n => {
    const i = dl();
    if (mte(i) && !$Ir(n.target)) {
      const r = i.getNodes();
      if (r.length > 0) return r[0].selectPrevious(), !0;
    } else if (kc(i)) {
      const r = HLn(i.focus, !0);
      if (!n.shiftKey && Px(r) && !r.isIsolated() && !r.isInline()) return r.selectPrevious(), n.preventDefault(), !0;
    }
    return !1;
  }, Bf), e.registerCommand(v8e, n => {
    const i = dl();
    if (mte(i)) {
      const r = i.getNodes();
      if (r.length > 0) return r[0].selectNext(0, 0), !0;
    } else if (kc(i)) {
      if (xfk(i)) return n.preventDefault(), !0;
      const r = HLn(i.focus, !1);
      if (!n.shiftKey && Px(r) && !r.isIsolated() && !r.isInline()) return r.selectNext(), n.preventDefault(), !0;
    }
    return !1;
  }, Bf), e.registerCommand(QLn, n => {
    const i = dl();
    if (mte(i)) {
      const r = i.getNodes();
      if (r.length > 0) return n.preventDefault(), r[0].selectPrevious(), !0;
    }
    if (!kc(i)) return !1;
    if (yfr(i, !0)) {
      const r = n.shiftKey;
      return n.preventDefault(), Sfr(i, r, !0), !0;
    }
    return !1;
  }, Bf), e.registerCommand(ZLn, n => {
    const i = dl();
    if (mte(i) && !$Ir(n.target)) {
      const s = i.getNodes();
      if (s.length > 0) return n.preventDefault(), s[0].selectNext(0, 0), !0;
    }
    if (!kc(i)) return !1;
    const r = n.shiftKey;
    return yfr(i, !1) ? (n.preventDefault(), Sfr(i, r, !1), !0) : !1;
  }, Bf), e.registerCommand(sGt, n => {
    if ($Ir(n.target)) return !1;
    const i = dl();
    if (!kc(i)) return !1;
    n.preventDefault();
    const {
        anchor: r
      } = i,
      s = r.getNode();
    return i.isCollapsed() && r.offset === 0 && !sZ(s) && DKo(s).getIndent() > 0 ? e.dispatchCommand(Xet, void 0) : e.dispatchCommand(ube, !0);
  }, Bf), e.registerCommand(JLn, n => {
    if ($Ir(n.target)) return !1;
    const i = dl();
    return kc(i) ? (n.preventDefault(), e.dispatchCommand(ube, !1)) : !1;
  }, Bf), e.registerCommand(pLe, n => {
    const i = dl();
    if (!kc(i)) return !1;
    if (n !== null) {
      if ((YWt || KWt || XWt) && swt) return !1;
      if (n.preventDefault(), n.shiftKey) return e.dispatchCommand(h8e, !1);
    }
    return e.dispatchCommand(mwt, void 0);
  }, Bf), e.registerCommand(Q1e, () => {
    const n = dl();
    return kc(n) ? (e.blur(), !0) : !1;
  }, Bf), e.registerCommand(oGt, n => {
    const [, i] = UIr(n);
    if (i.length > 0) {
      const s = n.clientX,
        o = n.clientY,
        a = sPm(s, o);
      if (a !== null) {
        const {
            offset: c,
            node: l
          } = a,
          u = lLe(l);
        if (u !== null) {
          const h = aZs();
          if (_l(u)) h.anchor.set(u.getKey(), c, "text"), h.focus.set(u.getKey(), c, "text");else {
            const g = u.getParentOrThrow().getKey(),
              f = u.getIndexWithinParent() + 1;
            h.anchor.set(g, f, "element"), h.focus.set(g, f, "element");
          }
          const p = eZs(h);
          yoe(p);
        }
        e.dispatchCommand(oPm, i);
      }
      return n.preventDefault(), !0;
    }
    const r = dl();
    return !!kc(r);
  }, Bf), e.registerCommand(vWi, n => {
    const [i] = UIr(n),
      r = dl();
    return !(i && !kc(r));
  }, Bf), e.registerCommand(_Wi, n => {
    const [i] = UIr(n),
      r = dl();
    if (i && !kc(r)) return !1;
    const s = n.clientX,
      o = n.clientY,
      a = sPm(s, o);
    if (a !== null) {
      const c = lLe(a.node);
      Px(c) && n.preventDefault();
    }
    return !0;
  }, Bf), e.registerCommand(gwt, n => !1, Bf), e.registerCommand(fwt, n => (Ifk(n, e), !0), Bf), e.registerCommand(qet, n => {
    const [, i, r] = UIr(n);
    return i.length > 0 && !r ? (e.dispatchCommand(oPm, i), !0) : dZs(n.target) ? !1 : dl() !== null ? (Efk(n, e), !0) : !1;
  }, Bf));
}
I(), ti();
var Rfk = {
    dependencies: [Nfr],
    export: e => T2p(e) ? "***" : null,
    regExp: /^(---|\*\*\*|___)\s?$/,
    replace: (e, t, n, i) => {
      const r = Ofr();
      i || e.getNextSibling() != null ? e.replace(r) : e.insertBefore(r), r.selectNext();
    },
    type: "element"
  },
  lPm = [Rfk, ...uTa];
function Mfk(e) {
  e = Fk({
    transformers: lPm
  }, e);
  const [t] = Fb();
  return sn(() => {
    const n = yfk(t, e.transformers ?? lPm);
    Rn(n);
  }), null;
}
I(), Ve(), Ve(), ti(), I(), ti(), Ve();
function Dfk(e) {
  zXi || Rn(tSe(Afk(e)));
}
function Pfk(e) {
  const [t] = Fb(),
    n = ZNp(t, e.errorBoundary);
  return Dfk(t), [Wr(() => e.contentEditable), _e(Lfk, {
    get content() {
      return e.placeholder;
    }
  }), n];
}
function Lfk(e) {
  const [t] = Fb(),
    n = XNp(t),
    i = KNp(),
    r = He(() => e.content);
  return _e(Dt, {
    get when() {
      return n();
    },
    get children() {
      return _e(Dt, {
        get when() {
          return typeof r() == "function";
        },
        get fallback() {
          return r();
        },
        get children() {
          return yr(() => r()(i()));
        }
      });
    }
  });
}
xy(), I();
function Pct(e, t) {
  let n = e,
    i = t.clickable,
    r = t.autoApplyType;
  const s = e.indexOf("!");
  if (s !== -1) {
    n = e.slice(0, s);
    const o = e.slice(s + 1);
    o === "citation" ? i = !0 : o.length > 0 && (r = o);
  }
  return {
    value: n,
    clickable: i,
    autoApplyType: r
  };
}
function EMt(e) {
  const t = (e ?? "").trim();
  if (t.length === 0) return;
  const n = parseInt(t, 10);
  if (!Number.isNaN(n) && n.toString() === t && Number.isSafeInteger(n)) return n;
}
function uPm(e) {
  const t = (e ?? "").trim();
  if (t.length === 0 || !t.includes("-")) return;
  const n = t.split("-");
  if (n.length !== 2) return;
  const i = EMt(n[0]),
    r = EMt(n[1]);
  if (i !== void 0 && r !== void 0) return {
    start: i,
    end: r
  };
}
function dPm(e) {
  const t = e ?? "",
    n = 3,
    i = 0;
  let r = "",
    s,
    o,
    a,
    c,
    l = !1;
  if (t.includes(":")) {
    const h = t.split(":");
    if (h.length === 4) {
      const p = h[0].trim(),
        g = h[1].trim(),
        f = h[2].trim(),
        v = h[3].trim(),
        b = EMt(g),
        y = EMt(f);
      if (b !== void 0 && y !== void 0) {
        if (r = p, o = b, a = y, s = v, l = !0, s) {
          const w = Pct(s, {
            clickable: l,
            autoApplyType: c
          });
          s = w.value, l = w.clickable, c = w.autoApplyType;
        }
      } else r = t.trim();
    } else if (h.length === 3) {
      const p = h[0].trim(),
        g = h[1].trim(),
        f = h[2].trim(),
        v = EMt(p),
        b = EMt(g);
      if (v !== void 0 && b !== void 0) {
        if (o = v, a = b, s = f, l = !0, s) {
          const y = Pct(s, {
            clickable: l,
            autoApplyType: c
          });
          s = y.value, l = y.clickable, c = y.autoApplyType;
        }
        s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
      } else {
        const y = uPm(g);
        if (y !== void 0) {
          if (r = p, o = y.start, a = y.end, s = f, l = !0, s) {
            const w = Pct(s, {
              clickable: l,
              autoApplyType: c
            });
            s = w.value, l = w.clickable, c = w.autoApplyType;
          }
        } else r = t.trim();
      }
    } else if (h.length === 2) {
      const p = h[0].trim(),
        g = h[1].trim(),
        f = uPm(p);
      if (f !== void 0) {
        if (o = f.start, a = f.end, s = g, l = !0, s) {
          const v = Pct(s, {
            clickable: l,
            autoApplyType: c
          });
          s = v.value, l = v.clickable, c = v.autoApplyType;
        }
        s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
      } else {
        const v = EMt(p);
        if (v !== void 0) {
          if (o = v, a = v, s = g, l = !0, s) {
            const b = Pct(s, {
              clickable: l,
              autoApplyType: c
            });
            s = b.value, l = b.clickable, c = b.autoApplyType;
          }
          s && s.includes(".") && (r = (s.split(".").pop() ?? "").trim());
        } else if (r = p, s = g, s) {
          const b = Pct(s, {
            clickable: l,
            autoApplyType: c
          });
          s = b.value, l = b.clickable, c = b.autoApplyType;
        }
      }
    } else r = t.trim();
  } else if (t.includes(".")) {
    s = t;
    const h = Pct(s, {
      clickable: l,
      autoApplyType: c
    });
    s = h.value, l = h.clickable, c = h.autoApplyType, r = (s.split(".").pop() ?? "").trim();
  } else if (r = t.trim(), r.includes("!")) {
    const h = Pct(r, {
      clickable: l,
      autoApplyType: c
    });
    r = h.value, l = h.clickable, c = h.autoApplyType;
  }
  return {
    rawHeader: t,
    backtickCount: n,
    indentation: i,
    info: {
      language: r,
      filePath: s ?? void 0,
      startLine: o,
      endLine: a,
      autoApplyType: c,
      clickable: l
    }
  };
}
function hPm(e, t) {
  const n = "`".repeat(Math.max(t ?? 3, 3));
  let i = "```";
  const r = e.language ?? "",
    s = e.filePath,
    o = e.autoApplyType,
    a = e.clickable === !0,
    c = e.startLine,
    l = e.endLine;
  return s ? c !== void 0 && l !== void 0 ? c === l ? i += `${c}:${s}` : i += `${c}:${l}:${s}` : (r && s.includes(".") && r !== s.split(".").pop() ? i += `${r}:${s}` : i += `${s}`, o ? i += `!${o}` : a && (i += "!citation")) : o || a ? (i += r, o ? i += `!${o}` : a && (i += "!citation")) : i += r, t !== void 0 && t > 3 ? `${n}${i.substring(3)}` : i;
}
function Nfk(e) {
  const t = [];
  if (!e || e.length === 0) return t;
  const n = /(\n|^)([\t ]*)(`{3,})([^`\n]*)(?:\r?\n|$)/g;
  let i;
  for (; (i = n.exec(e)) !== null;) {
    const r = i[0],
      s = i.index + (i[1] ? i[1].length : 0),
      o = i[2] ?? "",
      a = i[3] ?? "```",
      c = (i[4] ?? "").trim(),
      l = a.length,
      u = o.length,
      h = "`".repeat(l),
      p = new RegExp(`
([	 ]*)` + h + `[	 ]*(?:\r?
|$)`, "g");
    p.lastIndex = n.lastIndex;
    let g = null,
      f = -1,
      v = 0;
    for (; (g = p.exec(e)) !== null;) {
      const L = (g[1] ?? "").length;
      if (L <= u) {
        f = p.lastIndex, v = L;
        break;
      }
    }
    if (f === -1) continue;
    const b = n.lastIndex,
      y = g.index;
    let w = e.slice(b, y);
    if (u > 0) {
      const D = u,
        L = w.split(`
`);
      for (let O = 0; O < L.length; O++) {
        const F = L[O];
        if (F.length === 0) continue;
        let H = 0,
          B = 0;
        for (; H < D && B < F.length;) {
          const G = F.charAt(B);
          if (G === " " || G === "	") B++, H++;else break;
        }
        L[O] = F.slice(B);
      }
      w = L.join(`
`);
    }
    const E = dPm(c);
    E.backtickCount = l, E.indentation = u, t.push({
      header: E,
      content: w,
      startIndex: s,
      endIndex: f
    });
    const A = g[0],
      M = A.endsWith(`
`) || A.endsWith(`\r
`);
    n.lastIndex = M ? f - 1 : f;
  }
  return t;
}
function pPm(e, t) {
  const n = e.indentation > 0 ? " ".repeat(e.indentation) : "";
  let i = 0;
  const r = t.match(/`+/g);
  if (r) for (const u of r) u.length > i && (i = u.length);
  const s = e.backtickCount ?? 3,
    o = Math.max(3, s, i + 1),
    a = hPm(e.info, o),
    c = "`".repeat(o),
    l = e.indentation > 0 ? t.split(`
`).map(u => n + u).join(`
`) : t;
  return `${n}${a}
${l}
${n}${c}`;
}
ho(), SH(), I(), ti(), xy(), Qt(), Tg(), ho(), I(), xy(), I(), xy();
var lZn = class Ktg extends fLe {
  constructor(t, n, i) {
    super(t, i), this.__highlightType = n;
  }
  static getType() {
    return "code-highlight";
  }
  static clone(t) {
    return new Ktg(t.__text, t.__highlightType || void 0, t.__key);
  }
  getHighlightType() {
    return this.getLatest().__highlightType;
  }
  canHaveFormat() {
    return !1;
  }
  createDOM(t) {
    const n = super.createDOM(t),
      i = hTa(t.theme, this.__highlightType);
    return i && (n.className = i), n;
  }
  updateDOM(t, n, i) {
    const r = super.updateDOM(t, n, i),
      s = hTa(i.theme, t.__highlightType),
      o = hTa(i.theme, this.__highlightType);
    return s !== o && (s && n.classList.remove(s), o && n.classList.add(o)), r;
  }
  static importJSON(t) {
    const n = HIr(t.text, t.highlightType);
    return n.setFormat(t.format), n.setDetail(t.detail), n.setMode(t.mode), n.setStyle(t.style), n;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      highlightType: this.getHighlightType(),
      type: "code-highlight",
      version: 1
    };
  }
  setFormat(t) {
    return this;
  }
  isParentRequired() {
    return !0;
  }
  createParentElementNode() {
    return IMt();
  }
};
function HIr(e, t) {
  return cbe(new lZn(e, t));
}
function CFe(e) {
  return e instanceof lZn;
}
function WIr(e) {
  let t = e,
    n = e;
  for (; CFe(n) || d8e(n);) t = n, n = n.getPreviousSibling();
  return t;
}
function Ofk(e) {
  let t = e,
    n = e;
  for (; CFe(n) || d8e(n);) t = n, n = n.getNextSibling();
  return t;
}
function hTa(e, t) {
  return t && e && e.codeHighlight && e.codeHighlight[t];
}
var uZn = "data-highlight-language",
  TFe = class Ytg extends dbe {
    static getType() {
      return "code";
    }
    static clone(t) {
      const n = new Ytg(t.__language, t.__key);
      return n.__filePath = t.__filePath, n.__autoApplyType = t.__autoApplyType, n.__isClickable = t.__isClickable, n.__backtickCount = t.__backtickCount, n.__indentation = t.__indentation, n.__startLine = t.__startLine, n.__endLine = t.__endLine, n;
    }
    constructor(t, n) {
      super(n), this.__language = t, this.__filePath = void 0, this.__autoApplyType = void 0, this.__isClickable = !1, this.__backtickCount = void 0, this.__indentation = void 0, this.__startLine = void 0, this.__endLine = void 0;
    }
    getLanguage() {
      return this.getLatest().__language;
    }
    setLanguage(t) {
      const n = this.getWritable();
      n.__language = t;
    }
    getFilePath() {
      return this.getLatest().__filePath;
    }
    setFilePath(t) {
      const n = this.getWritable();
      n.__filePath = t;
    }
    getAutoApplyType() {
      return this.getLatest().__autoApplyType;
    }
    setAutoApplyType(t) {
      const n = this.getWritable();
      n.__autoApplyType = t;
    }
    getIsClickable() {
      return this.getLatest().__isClickable;
    }
    setIsClickable(t) {
      const n = this.getWritable();
      n.__isClickable = t;
    }
    getBacktickCount() {
      return this.getLatest().__backtickCount;
    }
    setBacktickCount(t) {
      const n = this.getWritable();
      n.__backtickCount = t;
    }
    getIndentation() {
      return this.getLatest().__indentation;
    }
    setIndentation(t) {
      const n = this.getWritable();
      n.__indentation = t;
    }
    getStartLine() {
      return this.getLatest().__startLine;
    }
    setStartLine(t) {
      const n = this.getWritable();
      n.__startLine = t;
    }
    getEndLine() {
      return this.getLatest().__endLine;
    }
    setEndLine(t) {
      const n = this.getWritable();
      n.__endLine = t;
    }
    getCodeText() {
      return this.getChildren().map(n => _l(n) ? n.getTextContent() : oB(n) ? `
` : d8e(n) ? "	" : Yc(n) ? n.getTextContent() : "").join("");
    }
    setCodeText(t) {
      const n = this.getWritable();
      n.clear();
      const i = t.split(/(\r\n|\n|\t)/),
        r = [];
      for (const s of i) s === `
` || s === `\r
` ? r.push(hhe()) : s === "	" ? r.push(vte()) : s.length > 0 && r.push(q_(s));
      n.append(...r);
    }
    createDOM(t) {
      const n = document.createElement("code");
      n.setAttribute("spellcheck", "false"), n.className = "markdown-lexical-editor-code-block";
      const i = this.getLanguage();
      return i && n.setAttribute(uZn, i), n;
    }
    updateDOM(t, n, i) {
      const r = this.__language,
        s = t.__language;
      return r ? r !== s && n.setAttribute(uZn, r) : s && n.removeAttribute(uZn), !1;
    }
    exportDOM() {
      const t = document.createElement("pre");
      t.setAttribute("spellcheck", "false");
      const n = this.getLanguage();
      return n && t.setAttribute(uZn, n), {
        element: t
      };
    }
    static importJSON(t) {
      const {
          language: n,
          filePath: i,
          autoApplyType: r,
          isClickable: s,
          backtickCount: o,
          indentation: a,
          startLine: c,
          endLine: l
        } = t,
        u = IMt(n);
      return i !== void 0 && u.setFilePath(i), r !== void 0 && u.setAutoApplyType(r), s !== void 0 && u.setIsClickable(s), o !== void 0 && u.setBacktickCount(o), a !== void 0 && u.setIndentation(a), c !== void 0 && u.setStartLine(c), l !== void 0 && u.setEndLine(l), u;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        type: "code",
        version: 1,
        language: this.__language,
        filePath: this.__filePath,
        autoApplyType: this.__autoApplyType,
        isClickable: this.__isClickable,
        backtickCount: this.__backtickCount,
        indentation: this.__indentation,
        startLine: this.__startLine,
        endLine: this.__endLine
      };
    }
    static importDOM() {
      return {
        code: t => t.textContent != null && (/\r?\n/.test(t.textContent) || mPm(t, "BR")) ? {
          conversion: gPm,
          priority: 1
        } : null,
        div: t => ({
          conversion: Ffk,
          priority: 1
        }),
        pre: t => ({
          conversion: gPm,
          priority: 0
        }),
        table: t => pTa(t) ? {
          conversion: Bfk,
          priority: 3
        } : null,
        td: t => {
          const n = t,
            i = n.closest("table");
          return Hfk(n) ? {
            conversion: Ufk,
            priority: 3
          } : i && pTa(i) ? {
            conversion: fPm,
            priority: 3
          } : null;
        },
        tr: t => {
          const i = t.closest("table");
          return i && pTa(i) ? {
            conversion: fPm,
            priority: 3
          } : null;
        }
      };
    }
    insertNewAfter(t, n = !0) {
      const i = this.getChildren(),
        r = i.length;
      if (r >= 2 && i[r - 1].getTextContent() === `
` && i[r - 2].getTextContent() === `
` && t.isCollapsed() && t.anchor.key === this.__key && t.anchor.offset === r) {
        i[r - 1].remove(), i[r - 2].remove();
        const l = Lx();
        return this.insertAfter(l, n), l;
      }
      const {
          anchor: s,
          focus: o
        } = t,
        c = (s.isBefore(o) ? s : o).getNode();
      if (_l(c)) {
        let l = WIr(c);
        const u = [];
        for (;;) if (d8e(l)) u.push(vte()), l = l.getNextSibling();else if (CFe(l)) {
          let x = 0;
          const A = l.getTextContent(),
            M = l.getTextContentSize();
          for (; x < M && A[x] === " "; x++);
          if (x !== 0 && u.push(HIr(" ".repeat(x))), x !== M) break;
          l = l.getNextSibling();
        } else break;
        const h = c.splitText(s.offset),
          p = h[0],
          g = h[1],
          f = s.offset === 0 ? 0 : 1,
          v = p.getIndexWithinParent() + f,
          b = c.getParentOrThrow(),
          y = hhe(),
          w = [y, ...u];
        b.splice(v, 0, w);
        const E = u[u.length - 1];
        E ? E.select() : g && g.getTextContent().length > 0 ? g.select(0, 0) : s.offset === 0 ? p.selectPrevious() : y.selectNext();
      }
      if (GH(c)) {
        const {
          offset: l
        } = t.anchor;
        c.splice(l, 0, [hhe()]), c.select(l + 1, l + 1);
      }
      return null;
    }
    canIndent() {
      return !1;
    }
    collapseAtStart() {
      const t = Lx();
      return this.getChildren().forEach(i => t.append(i)), this.replace(t), !0;
    }
  };
function IMt(e) {
  return cbe(new TFe(e));
}
function GH(e) {
  return e instanceof TFe;
}
function mPm(e, t) {
  for (const n of e.childNodes) if (HIt(n) && n.tagName === t || mPm(n, t)) return !0;
  return !1;
}
function gPm(e) {
  let t;
  return HIt(e) && (t = e.getAttribute(uZn)), {
    node: IMt(t)
  };
}
function Ffk(e) {
  const t = e,
    n = vPm(t);
  return !n && !$fk(t) ? {
    node: null
  } : {
    after: i => {
      const r = e.parentNode;
      return r != null && e !== r.lastChild && i.push(hhe()), i;
    },
    node: n ? IMt() : null
  };
}
function Bfk() {
  return {
    node: IMt()
  };
}
function fPm() {
  return {
    node: null
  };
}
function Ufk(e) {
  const t = e;
  return {
    after: n => (t.parentNode && t.parentNode.nextSibling && n.push(hhe()), n),
    node: null
  };
}
function vPm(e) {
  return e.style.fontFamily.match("monospace") !== null;
}
function $fk(e) {
  let t = e.parentElement;
  for (; t !== null;) {
    if (vPm(t)) return !0;
    t = t.parentElement;
  }
  return !1;
}
function Hfk(e) {
  return e.classList.contains("js-file-line");
}
function pTa(e) {
  return e.classList.contains("js-file-line-container");
}
function Wfk(e) {
  const [t] = Fb(),
    n = gk(WEe),
    i = () => {
      let s = null;
      return t.getEditorState().read(() => {
        const o = dl();
        if (!o || !kc(o)) return;
        let a = o.anchor.getNode(),
          c = null;
        for (; a;) {
          if (GH(a)) {
            c = a;
            break;
          }
          const D = a.getParent?.();
          if (!D) break;
          a = D;
        }
        if (!c) return;
        const l = c.getCodeText(),
          u = c.getLanguage() || "",
          h = c.getFilePath?.() ?? null,
          p = o.isCollapsed() ? l : o.getTextContent(),
          g = p && l.indexOf(p) >= 0 ? l.indexOf(p) : 0,
          f = l.slice(0, g),
          v = (f.match(/\n/g)?.length ?? 0) + 1,
          b = f.lastIndexOf(`
`),
          y = g - (b >= 0 ? b + 1 : 0) + 1,
          w = p ? p.split(`
`) : l.split(`
`),
          E = v + w.length - 1,
          x = w.length === 1 ? y + (p?.length || 0) : (w.at(-1)?.length ?? 0) + 1;
        let A, M;
        if (h) try {
          A = n?.workspaceContextService?.resolveRelativePath?.(h) ?? Ae.file(h);
        } catch {
          A = Ae.file(h);
        }
        M = A ?? e.resource ?? Ae.parse(`untitled:rich-${Date.now()}`), s = {
          node: c,
          code: l,
          language: u,
          filePath: h,
          selectedText: p || l,
          range: {
            selectionStartLineNumber: v,
            selectionStartColumn: y,
            positionLineNumber: E,
            positionColumn: x
          },
          uri: M,
          filePathUri: A
        };
      }), s;
    },
    r = s => {
      if (!(s.metaKey || s.ctrlKey) || s.key?.toLowerCase() !== "l") return !1;
      const c = i();
      if (c) {
        s.preventDefault(), s.stopPropagation();
        const f = `\`\`\`${c.language}
${c.selectedText}
\`\`\``;
        return n.commandService.executeCommand(Ret, {
          codeSelections: [{
            uri: c.uri,
            range: c.range,
            text: f,
            rawText: c.selectedText
          }]
        }).catch(() => {
          n.commandService.executeCommand(Kkt);
        }), !0;
      }
      let l = "";
      if (t.getEditorState().read(() => {
        const f = dl();
        f && kc(f) && !f.isCollapsed() && (l = f.getTextContent());
      }), !l) return s.preventDefault(), s.stopPropagation(), n.commandService.executeCommand(Kkt), !0;
      const u = l.split(`
`),
        h = {
          selectionStartLineNumber: 1,
          selectionStartColumn: 1,
          positionLineNumber: u.length,
          positionColumn: (u.at(-1)?.length ?? 0) + 1
        },
        p = e.resource ?? Ae.parse(`untitled:rich-${Date.now()}`),
        g = `\`\`\`markdown
${l}
\`\`\``;
      return s.preventDefault(), s.stopPropagation(), n.commandService.executeCommand(Ret, {
        codeSelections: [{
          uri: p,
          range: h,
          text: g,
          rawText: l
        }]
      }).catch(() => {
        n.commandService.executeCommand(Kkt);
      }), !0;
    };
  return sn(() => {
    const s = t.registerCommand(g8e, r, Bf);
    return () => s();
  }), sn(() => {
    const s = t.getRootElement();
    if (!s) return;
    const o = a => {
      r(a) && a.stopImmediatePropagation?.();
    };
    return s.addEventListener("keydown", o, {
      capture: !0
    }), () => s.removeEventListener("keydown", o, {
      capture: !0
    });
  }), null;
}
I(), ti(), xy(), ho();
function Gfk() {
  const [e] = Fb(),
    t = gk(WEe),
    n = new WeakMap();
  return sn(() => {
    const i = e.registerMutationListener(TFe, r => {
      for (const [s, o] of r) o === "created" || o === "updated" ? e.update(() => {
        const a = BI(s);
        if (a && a.getIsClickable()) {
          const c = e.getElementByKey(a.getKey());
          if (c) {
            const l = a.getFilePath(),
              u = a.getStartLine(),
              h = a.getEndLine();
            if (l && u !== void 0 && h !== void 0) {
              c.style.cursor = "pointer", c.setAttribute("data-clickable", "true"), c.title = `Click to open ${l} at line ${u}`;
              const p = n.get(c);
              p && (c.removeEventListener("click", p.clickHandler), c.removeEventListener("keydown", p.keydownHandler), c.removeEventListener("beforeinput", p.beforeInputHandler), n.delete(c));
              const g = b => {
                  const y = b,
                    w = y && y.inputType ? y.inputType : "";
                  return new Set(["insertText", "insertParagraph", "insertLineBreak", "insertFromPaste", "insertFromDrop", "deleteContentBackward", "deleteContentForward", "deleteByCut"]).has(w) ? (b.preventDefault(), b.stopPropagation(), !0) : !1;
                },
                f = async b => {
                  if (b.target.closest(".code-block-copy-btn")) return;
                  const w = window.getSelection();
                  if (!(w && !w.isCollapsed)) {
                    b.preventDefault(), b.stopPropagation();
                    try {
                      const E = t.workspaceContextService.resolveRelativePath(l);
                      E && (await t.editorService.openEditor({
                        resource: E,
                        options: {
                          selection: {
                            startLineNumber: u,
                            endLineNumber: h,
                            startColumn: 1,
                            endColumn: 1
                          },
                          preserveFocus: !1,
                          revealIfOpened: !0
                        }
                      }));
                    } catch (E) {
                      console.error("[richTextEditor] Error opening clickable code block:", E);
                    }
                  }
                },
                v = {
                  clickHandler: f,
                  keydownHandler: () => !1,
                  beforeInputHandler: g
                };
              n.set(c, v), c.addEventListener("click", f), c.addEventListener("beforeinput", g);
            }
          }
        }
      }) : o === "destroyed" && e.update(() => {
        const a = BI(s);
        if (a) {
          const c = e.getElementByKey(a.getKey());
          if (c) {
            const l = n.get(c);
            l && (c.removeEventListener("click", l.clickHandler), c.removeEventListener("beforeinput", l.beforeInputHandler), n.delete(c));
          }
        }
      });
    });
    Rn(() => i());
  }), null;
}
I(), ti(), xy(), Si(), Ar(), ho();
function jfk() {
  const [e] = Fb(),
    t = gk(WEe);
  return sn(() => {
    const n = e.registerMutationListener(TFe, i => {
      for (const [r, s] of i) s === "created" && e.update(() => {
        const o = BI(r);
        if (o) {
          const a = e.getElementByKey(o.getKey());
          if (a) {
            const c = document.createElement("button");
            c.className = "code-block-copy-btn", c.setAttribute("contentEditable", "false"), c.title = "Copy code", c.innerHTML = `<span class="${Ft.asClassName(Oe.copy)}"></span>`, c.onclick = () => {
              const l = e.getEditorState().read(() => o.getCodeText());
              t.clipboardService.writeText(l);
            }, a.appendChild(c);
          }
        }
      });
    });
    Rn(() => n());
  }), null;
}
I(), ti();
var _Pm = pR(void 0);
I(), Ve(), ti(), xy();
var GIr = class Xtg extends OWi {
  static getType() {
    return "footer";
  }
  static clone(t) {
    return new Xtg(t.__key);
  }
  constructor(t) {
    super(t);
  }
  createDOM(t) {
    const n = document.createElement("div");
    return n.className = "markdown-lexical-editor-footer", n;
  }
  updateDOM(t, n) {
    return !1;
  }
  decorate(t, n) {
    return () => _e(Vfk, {});
  }
  isInline() {
    return !1;
  }
  isKeyboardSelectable() {
    return !1;
  }
  exportJSON() {
    return {
      ...super.exportJSON(),
      type: "footer",
      version: 1
    };
  }
  static importJSON(t) {
    return mTa();
  }
};
function mTa() {
  return cbe(new GIr());
}
function drn(e) {
  return e instanceof GIr;
}
function Vfk() {
  const e = gk(_Pm);
  return typeof e == "function" ? e() ?? null : e ?? null;
}
I(), mi(), ti(), ho();
var qfk = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;
function zfk(e) {
  return qfk.test(e);
}
var Kfk = new Set(["http:", "https:"]);
function Yfk(e) {
  const t = e.toLowerCase().trim();
  for (const n of Kfk) if (t.startsWith(n)) return !0;
  return !1;
}
function Xfk(e) {
  const n = e.trim().match(/:(\d+)(?:-(\d+))?$/);
  if (!n) return;
  const i = Number(n[1]),
    r = n[2] ? Number(n[2]) : i;
  if (!(Number.isNaN(i) || Number.isNaN(r))) return {
    startLineNumber: i,
    endLineNumber: r
  };
}