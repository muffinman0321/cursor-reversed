function kGS(t) {
  let e = !1;
  return P0.create({
    name: "promptInputKeymap",
    addProseMirrorPlugins() {
      return [new J1({
        props: {
          handleDOMEvents: {
            keydown: (n, i) => !t.releaseUnusedEscape?.() || !SGS(i) || n.composing ? !1 : (e = !1, (n.someProp("handleKeyDown", s => s(n, i)) === !0 || !e) && i.preventDefault(), !0)
          }
        }
      })];
    },
    addKeyboardShortcuts() {
      const n = () => !t.isMenuOpen() && t.canSubmit(),
        i = (u, d) => u() && vLp(this.editor.state) ? (d(), !0) : !1,
        r = () => i(t.canBackspaceAtStart, t.onBackspaceAtStart),
        s = () => i(t.canModBackspaceAtStart ?? t.canBackspaceAtStart, t.onModBackspaceAtStart ?? t.onBackspaceAtStart),
        o = () => {
          const {
              selection: u
            } = this.editor.state,
            {
              $from: d
            } = u;
          if (!u.empty || d.depth < 2) return !1;
          const h = d.node(-1);
          return h.type.name === "listItem" && h.childCount === 1 && d.parent.content.size === 0;
        },
        a = VY() ? {
          "Ctrl-Alt-ArrowUp": () => t.isMenuOpen() ? !1 : t.onCtrlAltArrowUp?.() ?? !1,
          "Ctrl-Alt-ArrowDown": () => t.isMenuOpen() ? !1 : t.onCtrlAltArrowDown?.() ?? !1
        } : {},
        l = (u, d) => !t.isMenuOpen() && bGS(this.editor.view, u, d),
        c = VY() ? {
          Home: () => l("move", "backward"),
          End: () => l("move", "forward"),
          "Shift-Home": () => l("extend", "backward"),
          "Shift-End": () => l("extend", "forward")
        } : {};
      return {
        "Mod-a": () => this.editor.commands.command(({
          state: u,
          dispatch: d
        }) => Csa(u, d)),
        "Mod-z": () => (this.editor.commands.undo(), !0),
        "Shift-Mod-z": () => (this.editor.commands.redo(), !0),
        ...(VY() ? {} : {
          "Mod-y": () => (this.editor.commands.redo(), !0)
        }),
        "Mod-b": () => t.plainTextRef.current,
        "Mod-i": () => t.plainTextRef.current,
        "Mod-u": () => t.plainTextRef.current,
        Escape: () => t.isMenuOpen() ? !1 : t.onEscape?.() ? !0 : t.releaseUnusedEscape?.() ? (e = !0, !1) : t.onEscape !== void 0,
        "Shift-Enter": () => {
          this.editor.view.dispatch(NGe(this.editor.state.tr));
          const u = o() ? this.editor.commands.liftListItem("listItem") : this.editor.isActive("listItem") ? this.editor.commands.splitListItem("listItem") : qHS(this.editor);
          return u && (this.editor.view.dispatch(NGe(this.editor.state.tr)), requestAnimationFrame(() => {
            this.editor.view.dispatch(this.editor.state.tr.scrollIntoView());
          })), u;
        },
        Enter: () => t.isMenuOpen() || t.shouldSubmitOnModEnter?.() || !t.canSubmit() ? !1 : (t.submitFromDoc(this.editor.state.doc), !0),
        "Mod-Enter": () => {
          if (!n()) return !1;
          const u = t.shouldSubmitOnModEnter?.() === !0;
          return t.submitFromDoc(this.editor.state.doc, u ? void 0 : {
            forceSubmit: !0
          }), !0;
        },
        "Mod-Alt-Enter": () => !n() || t.shouldSubmitOnModEnter?.() !== !0 ? !1 : (t.submitFromDoc(this.editor.state.doc, {
          forceSubmit: !0
        }), !0),
        ...a,
        ...c,
        ArrowUp: () => t.isMenuOpen() ? !1 : t.onFurtherArrowUp?.(this.editor) ?? !1,
        ArrowDown: () => t.isMenuOpen() ? !1 : t.onFurtherArrowDown?.(this.editor) ?? !1,
        Tab: () => t.isMenuOpen() ? !1 : this.editor.isActive("listItem") ? (this.editor.commands.sinkListItem("listItem"), !0) : !1,
        Backspace: () => o() ? this.editor.commands.undoInputRule() || this.editor.commands.liftListItem("listItem") : r(),
        "Mod-Backspace": s
      };
    }
  });
}
var wGS = L({
  "PromptInputKeymapExtension.js"() {
    "use strict";

    E(), Dy(), Asa(), Twt(), wE(), JRe(), yGS(), Vyi(), Cwt(), xsa(), R0();
  }
});
function _Lp(t, e) {
  let n = null,
    i = null,
    r = "";
  return {
    pluginKey: t.pluginKey,
    char: t.char,
    allowedPrefixes: null,
    items: () => [],
    allow: ({
      range: s
    }) => t.canOpen() && t.allowAt(s.from),
    findSuggestionMatch: t.findSuggestionMatch,
    render: () => ({
      onStart: s => {
        n = e()?.state.doc ?? null, i = s.range.from, r = s.query, t.onStart(s);
      },
      onUpdate: s => {
        const o = e()?.state.doc ?? null;
        if (o !== null && n === o && i === s.range.from) return;
        const a = r !== s.query;
        n = o, i = s.range.from, r = s.query, t.onUpdate(s, {
          queryChanged: a
        });
      },
      onExit: () => {
        n = null, i = null, r = "", t.onExit();
      },
      onKeyDown: s => t.onKeyDown(s, e())
    })
  };
}
function CGS(t) {
  return P0.create({
    name: t.name,
    addProseMirrorPlugins() {
      const e = this.editor;
      return [u3p({
        editor: e,
        ..._Lp(t, () => e)
      })];
    }
  });
}
var bLp = L({
  "create-prompt-input-char-suggestion-extension.js"() {
    "use strict";

    E(), Dy(), h3p();
  }
});
function TGS(t, e, n) {
  let i = e.exec(t);
  if (i === null && (i = n.exec(t)), i === null) return null;
  const r = i[1],
    s = i[3],
    o = s.indexOf(" "),
    a = o === -1 ? s : s.slice(0, o);
  return yLp.test(a) ? null : {
    leadOffset: i.index + r.length,
    matchingString: s,
    replaceableString: i[2]
  };
}
function EGS(t) {
  return TGS(t, kLp, wLp);
}
var KOa,
  fzr,
  yLp,
  YOa,
  SLp,
  XOa,
  QOa,
  kLp,
  wLp,
  IGS = L({
    "recognizeSlash.js"() {
      "use strict";

      E(), KOa = `,\\+\\*\\?\\$\\@\\|#{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, fzr = "/", yLp = /(?![._-])[\p{P}\p{S}]|\.\./u, YOa = `[^${fzr}${KOa}\\s]`, SLp = `(?:\\.[ |$]| |[${KOa}/]|)`, XOa = 50, QOa = 120, kLp = new RegExp(`(^|\\s|\\()([${fzr}]((?:${YOa}${SLp}){0,${QOa}}))$`), wLp = new RegExp(`(^|\\s|\\()([${fzr}]((?:${YOa}){0,${XOa}}))$`);
    }
  });
function CLp(t) {
  for (let e = t.depth; e > 0; e--) if (t.node(e).type.name === Ghe) return !0;
  return !1;
}
function xGS(t) {
  const e = t.$position;
  if (CLp(e)) return null;
  const n = e.pos,
    i = e.nodeBefore?.isText ? e.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > ZOa ? i.slice(-ZOa) : i,
    s = n - r.length,
    o = e.nodeAfter?.isText ? e.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    l = a === -1 ? o : o.slice(0, a),
    c = EGS(r + l);
  if (!c) return null;
  const u = c.matchingString.includes(" ") ? QOa : XOa;
  if (c.matchingString.length > u) return null;
  const d = s + c.leadOffset,
    h = d + c.replaceableString.length;
  return d < n && h >= n ? {
    range: {
      from: d,
      to: h
    },
    query: c.matchingString,
    text: c.replaceableString
  } : null;
}
var ZOa,
  TLp = L({
    "findPromptInputSlashSuggestionMatch.js"() {
      "use strict";

      E(), IGS(), ist(), ZOa = 200;
    }
  });
function AGS(t) {
  let e = xLp.exec(t);
  if (e === null && (e = ALp.exec(t)), e === null) return null;
  const n = e[1],
    i = e[2].replace(RLp, ""),
    r = i.slice(P1i.length);
  return {
    leadOffset: e.index + n.length,
    matchingString: r,
    replaceableString: i
  };
}
var JOa,
  P1i,
  e6a,
  ELp,
  ILp,
  t6a,
  xLp,
  ALp,
  RLp,
  RGS = L({
    "recognizeHash.js"() {
      "use strict";

      E(), JOa = `,\\+\\*\\?\\$\\@\\|{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, P1i = "#", e6a = `[^${P1i}${JOa}/\\s]`, ELp = `(?:\\.[ |$]| |[${JOa}/]|)`, ILp = 120, t6a = 50, xLp = new RegExp(`(^|\\s|\\()([${P1i}]((?:${e6a}${ELp}){0,${ILp}}))$`), ALp = new RegExp(`(^|\\s|\\()([${P1i}]((?:${e6a}){0,${t6a}}))$`), RLp = /[,!?)\]}'":;<>]+$/;
    }
  });
function PGS(t) {
  const e = t.$position;
  if (CLp(e)) return null;
  const n = e.pos,
    i = e.nodeBefore?.isText ? e.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > n6a ? i.slice(-n6a) : i,
    s = n - r.length,
    o = e.nodeAfter?.isText ? e.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    l = a === -1 ? o : o.slice(0, a),
    c = AGS(r + l);
  if (!c || c.matchingString.length > t6a) return null;
  const u = s + c.leadOffset,
    d = u + c.replaceableString.length;
  return u < n && d >= n ? {
    range: {
      from: u,
      to: d
    },
    query: c.matchingString,
    text: c.replaceableString
  } : null;
}
var n6a,
  MGS = L({
    "findPromptInputHashSuggestionMatch.js"() {
      "use strict";

      E(), TLp(), RGS(), n6a = 200;
    }
  });
function PLp(t, e, n, i, r) {
  return CGS({
    name: t,
    pluginKey: e,
    char: n,
    findSuggestionMatch: i,
    canOpen: () => r()?.canOpen() === !0,
    allowAt: s => r()?.allowAt(s) === !0,
    onStart: s => {
      r()?.onStart(s.query, s.range.from);
    },
    onUpdate: (s, o) => {
      r()?.onUpdate(s.query, s.range.from, o.queryChanged);
    },
    onExit: () => {
      r()?.onExit();
    },
    onKeyDown: ({
      event: s
    }) => {
      const o = r();
      return o === void 0 ? !1 : s.key === "Escape" ? o.onKeyDown(s) ? !0 : (o.markDismissedByEscape(), !1) : o.onKeyDown(s);
    }
  });
}
function DGS(t) {
  return PLp("promptInputSlashSession", MLp, "/", xGS, t);
}
function NGS(t) {
  return PLp("promptInputHashSession", DLp, "#", PGS, t);
}
var MLp,
  DLp,
  LGS = L({
    "prompt-input-session-extensions.js"() {
      "use strict";

      E(), wE(), MGS(), TLp(), bLp(), R0(), MLp = new lk("promptInputSlashSession"), DLp = new lk("promptInputHashSession");
    }
  }),
  NLp,
  LLp,
  OLp,
  FLp,
  BLp,
  OGS = L({
    "prompt-input-code-mark.js"() {
      "use strict";

      E(), Za(), Dy(), skn(), NLp = {
        baselineSafePadding: {
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          kGVxlE: "ui-1bjufpx",
          $$css: !0
        }
      }, LLp = yn(nba(!1), NLp.baselineSafePadding).className ?? "", OLp = /(?<=^[^`]*(?:`[^`]*`[^`]*)*)(?<!`)`([^`]+)`(?!`)$/, FLp = /(?<!`)`([^`]+)`(?!`)/g, BLp = Cit.create({
        name: "code",
        excludes: "_",
        code: !0,
        inclusive: !1,
        parseHTML() {
          return [{
            tag: "code"
          }];
        },
        renderHTML() {
          return ["code", {
            class: LLp
          }, 0];
        },
        addInputRules() {
          return [AUt({
            find: OLp,
            type: this.type
          })];
        },
        addPasteRules() {
          return [DSt({
            find: FLp,
            type: this.type
          })];
        }
      });
    }
  });
function FGS(t) {
  return /^https?:\/\//iu.test(t.trim());
}
function BGS() {
  return lzr.extend({
    inclusive: !1
  }).configure({
    openOnClick: !1,
    enableClickSelection: !1,
    linkOnPaste: !1,
    autolink: !0,
    defaultProtocol: "https",
    isAllowedUri: (t, e) => FGS(t) && e.defaultValidate(t),
    HTMLAttributes: {
      class: "ui-prompt-input-link"
    }
  });
}
var UGS = L({
  "promptInputLinkExtension.js"() {
    "use strict";

    E(), czr();
  }
});
function ULp({
  convertMarkers: t
}) {
  const e = (n, i) => (t ? n : n.extend({
    addInputRules() {
      return [];
    }
  })).configure({
    HTMLAttributes: {
      class: i
    }
  });
  return [e(uzr, jLp), e(KCn, $Lp), R1i.configure({
    HTMLAttributes: {
      class: HLp
    }
  })];
}
var jLp,
  $Lp,
  HLp,
  WLp = L({
    "promptInputListExtensions.js"() {
      "use strict";

      E(), Za(), YCn(), kxa(), jLp = yn(GHt.bulletList).className ?? "", $Lp = yn(GHt.orderedList).className ?? "", HLp = yn(GHt.listItem).className ?? "";
    }
  });
import { c as jGS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as i6a } from "./react-runtime/react/esm-index-production.js";
function r6a(t) {
  const e = jGS(8),
    n = i6a(null),
    i = i6a(null),
    r = i6a(!1);
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = _ => {
    const b = n.current;
    return b === null ? !0 : b !== _ ? (n.current = null, !0) : !1;
  }, e[0] = s) : s = e[0];
  const o = s;
  let a;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (a = _ => {
    i.current = _;
  }, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (c = () => {
    const _ = i.current;
    r.current ? (_ !== null && (n.current = _), r.current = !1) : _ !== null && n.current === _ && (n.current = null), i.current = null;
  }, e[2] = c) : c = e[2];
  const u = c;
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = () => {
    r.current = !0;
  }, e[3] = d) : d = e[3];
  const h = d;
  let p;
  e[4] !== t ? (p = _ => {
    const b = n.current;
    b !== null && (b >= _.content.size || _.textBetween(b, b + 1) !== t) && (n.current = null);
  }, e[4] = t, e[5] = p) : p = e[5];
  const f = p;
  let g;
  return e[6] !== f ? (g = {
    allowAt: o,
    onRange: l,
    onExit: u,
    markDismissedByEscape: h,
    clearIfTriggerRemoved: f
  }, e[6] = f, e[7] = g) : g = e[7], g;
}
var $GS = L({
  "use-prompt-input-suggestion-dismiss-latch.js"() {
    "use strict";

    E();
  }
});
function HGS(t) {
  let e = zLp.exec(t);
  if (e === null && (e = VLp.exec(t)), e === null) return null;
  const n = e[1],
    i = e[3];
  return {
    leadOffset: e.index + n.length,
    matchingString: i,
    replaceableString: e[2]
  };
}
var s6a,
  gzr,
  o6a,
  GLp,
  qLp,
  a6a,
  zLp,
  VLp,
  WGS = L({
    "recognizeMention.js"() {
      "use strict";

      E(), s6a = `,\\+\\*\\?\\$\\@\\|#{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, gzr = "@", o6a = `[^${gzr}${s6a}\\s]`, GLp = `(?:\\.[ |$]| |[${s6a}/]|)`, qLp = 120, a6a = 50, zLp = new RegExp(`(^|\\s|\\()([${gzr}]((?:${o6a}${GLp}){0,${qLp}}))$`), VLp = new RegExp(`(^|\\s|\\()([${gzr}]((?:${o6a}){0,${a6a}}))$`);
    }
  });
function GGS(t) {
  const e = t.$position,
    n = e.pos,
    i = e.nodeBefore?.isText ? e.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > l6a ? i.slice(-l6a) : i,
    s = n - r.length,
    o = e.nodeAfter?.isText ? e.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    l = a === -1 ? o : o.slice(0, a),
    c = HGS(r + l);
  if (!c || c.matchingString.length > a6a) return null;
  const u = s + c.leadOffset,
    d = u + c.replaceableString.length;
  return u < n && d >= n ? {
    range: {
      from: u,
      to: d
    },
    query: c.matchingString,
    text: c.replaceableString
  } : null;
}
var l6a,
  qGS = L({
    "findPromptInputMentionSuggestionMatch.js"() {
      "use strict";

      E(), WGS(), l6a = 200;
    }
  });
function zGS(t, e) {
  let n = null;
  return t.descendants((i, r) => {
    if (n !== null && e === "up") return !1;
    if (i.isTextblock) {
      if (e === "up") return n = r, !1;
      n = r + i.nodeSize;
    }
    return !0;
  }), n;
}
function KLp(t, e) {
  const {
      view: n
    } = t,
    {
      doc: i,
      selection: r
    } = n.state;
  if (r.$head.depth === 0 || !n.endOfTextblock(e)) return !1;
  const s = zGS(i, e);
  return s === null ? !1 : e === "up" ? r.$head.before(r.$head.depth) === s : r.$head.after(r.$head.depth) === s;
}
var VGS = L({
  "isSelectionAtTextblockBoundary.js"() {
    "use strict";

    E();
  }
});
function KGS(t) {
  return Gyi(t.attrs);
}
function YGS(t) {
  const e = new Map();
  let n = [];
  return Oqr(t, hOa, i => {
    if (i.block === null) {
      n.push({
        pos: i.pos,
        prefix: i.prefix
      });
      return;
    }
    i.prefix === "" && n.length === 0 || (e.set(i.pos, {
      prefix: i.prefix,
      continuationIndent: i.continuationIndent,
      markerOnlyLinesBefore: n
    }), n = []);
  }), e;
}
function YLp(t, e, n) {
  const i = YGS(t);
  let r = "",
    s = !0,
    o = "";
  return t.nodesBetween(e, n, (a, l) => {
    if (a.isTextblock) {
      s ? s = !1 : r += `
`, o = "";
      const c = i.get(l);
      if (c) {
        for (const u of c.markerOnlyLinesBefore) u.pos >= e && (r += `${u.prefix}
`);
        l >= e && (r += c.prefix, o = c.continuationIndent);
      }
    }
    if (a.type.name === Ghe) return e <= l && n >= l + a.nodeSize && (r += Z0n(String(a.attrs.name ?? ""))), !1;
    if (a.type.name === Kne) {
      r += KGS(a);
      return;
    }
    if (a.type.name === "hardBreak") {
      r += `
${o}`;
      return;
    }
    if (a.isText) {
      const c = a.text ?? "",
        u = Math.max(e, l),
        d = Math.min(n, l + c.length);
      if (u < d) {
        const h = j3p(a);
        r += h + c.slice(u - l, d - l) + h;
      }
      return;
    }
  }), r;
}
var XLp = L({
  "promptInputClipboardSerialize.js"() {
    "use strict";

    E(), Dst(), Fqr(), mOa(), ist();
  }
});
function QLp(t) {
  return t.type === Ghe || t.type === Kne ? !0 : (t.content ?? []).some(QLp);
}
function c6a(t, e) {
  if (!QLp(e)) {
    vzr = "", dGt = null;
    return;
  }
  vzr = t, dGt = e;
}
function ZLp(t) {
  const e = t.trim();
  if (e.length === 0) return null;
  try {
    const n = JSON.parse(e);
    if (typeof n == "object" && n !== null && n.type === "doc" && Array.isArray(n.content)) return n;
  } catch {
    return null;
  }
  return null;
}
function XGS(t, e, n) {
  const i = t.slice(e, n).content.toJSON() ?? [],
    r = [];
  let s = [];
  const o = () => {
    s.length > 0 && (r.push({
      type: "paragraph",
      content: s
    }), s = []);
  };
  for (const a of i) a.type === "paragraph" ? (o(), r.push(a)) : s.push(a);
  return o(), {
    type: "doc",
    content: r
  };
}
function QGS(t) {
  const {
    selection: e
  } = t.state;
  if (!e.empty) return {
    from: e.from,
    to: e.to
  };
  const n = t.view,
    i = n.dom.ownerDocument.getSelection(),
    r = i?.anchorNode,
    s = i?.focusNode;
  if (!i || i.isCollapsed || !r || !s || !n.dom.contains(r) || !n.dom.contains(s)) return null;
  const o = n.posAtDOM(r, i.anchorOffset),
    a = n.posAtDOM(s, i.focusOffset);
  return o === a ? null : {
    from: Math.min(o, a),
    to: Math.max(o, a)
  };
}
function ZGS(t) {
  const e = t.view.dom,
    n = i => {
      const r = QGS(t);
      if (!r) return;
      const s = i.clipboardData;
      if (!s) return;
      const o = t.state.doc,
        {
          from: a,
          to: l
        } = r,
        c = YLp(o, a, l);
      i.preventDefault(), i.stopImmediatePropagation(), s.setData("text/plain", c), c6a(c, XGS(o, a, l)), i.type === "cut" && t.view.dispatch(NGe(t.state.tr).delete(a, l).setMeta("uiEvent", "cut"));
    };
  return e.addEventListener("copy", n, !0), e.addEventListener("cut", n, !0), () => {
    e.removeEventListener("copy", n, !0), e.removeEventListener("cut", n, !0);
  };
}
function JGS(t) {
  return t.replace(tOp, "data-type-sanitized$1");
}
function JLp(t) {
  const e = [];
  return t.forEach(n => {
    if (!eOp.has(n.type.name)) {
      if (n.content.childCount > 0) {
        e.push(n.copy(JLp(n.content)));
        return;
      }
      e.push(n);
    }
  }), xp.fromArray(e);
}
function eqS(t, e) {
  return e.dragging ? t : new Eg(JLp(t.content), t.openStart, t.openEnd);
}
function u6a(t, e) {
  if (!dGt || e !== vzr) return !1;
  t.view.dispatch(NGe(t.state.tr));
  const n = dGt.content?.length === 1 ? dGt.content[0] : null,
    i = n?.type === "paragraph" ? n.content ?? [] : dGt;
  return t.chain().focus().insertContent(i).setMeta("uiEvent", "paste").run();
}
var vzr,
  dGt,
  eOp,
  tOp,
  nOp = L({
    "promptInputClipboardRich.js"() {
      "use strict";

      E(), Twt(), kdi(), Dst(), XLp(), ist(), Cwt(), ORe(), vzr = "", dGt = null, eOp = new Set([Ghe, Kne]), tOp = new RegExp(`data-type(\\s*=\\s*(?:"(?:command|${Kne})"|'(?:command|${Kne})'|(?:command|${Kne})(?=[\\s/>]|$)))`, "gi");
    }
  });
function tqS(t, e) {
  return t === e ? !0 : t === null || e === null ? !1 : t.from === e.from && t.to === e.to;
}
function nqS(t, e) {
  const n = e.mapping.map(t.from),
    i = e.mapping.map(t.to);
  return i <= n ? null : {
    from: n,
    to: i
  };
}
function iqS() {
  return P0.create({
    name: "voicePending",
    addStorage() {
      return {
        range: null
      };
    },
    addCommands() {
      return {
        setVoicePendingRange: t => ({
          editor: e,
          tr: n
        }) => {
          const i = Pwt.getState(e.state) ?? e.storage.voicePending.range;
          return tqS(i, t) || n.setMeta(Pwt, t), !0;
        },
        clearVoicePendingRange: () => ({
          editor: t,
          tr: e
        }) => (Pwt.getState(t.state) ?? t.storage.voicePending.range) === null ? !1 : (e.setMeta(Pwt, null), !0)
      };
    },
    addProseMirrorPlugins() {
      const t = this.editor;
      return [new J1({
        key: Pwt,
        state: {
          init: () => null,
          apply(e, n) {
            const i = e.getMeta(Pwt);
            if (i !== void 0) return t.storage.voicePending.range = i, i;
            if (n === null || !e.docChanged) return n;
            const r = nqS(n, e);
            return t.storage.voicePending.range = r, r;
          }
        },
        props: {
          decorations(e) {
            const n = Pwt.getState(e);
            return n == null || n.to <= n.from ? null : mM.create(e.doc, [kA.inline(n.from, n.to, {
              class: iOp,
              [rOp]: ""
            })]);
          }
        }
      })];
    }
  });
}
var iOp,
  rOp,
  Pwt,
  rqS = L({
    "VoicePendingDecorationExtension.js"() {
      "use strict";

      E(), Dy(), wE(), She(), R0(), pne(), iOp = "ui-prompt-input-voice-pending", rOp = "data-voice-pending", Pwt = new lk("voicePending");
    }
  });
function sqS({
  from: t,
  to: e,
  text: n
}) {
  return t !== e ? !1 : /\s/u.test(n);
}
function oqS() {
  return P0.create({
    name: "promptInputUndoBoundary",
    addProseMirrorPlugins() {
      let t;
      return [new J1({
        appendTransaction: e => (e.some(i => {
          const r = i.getMeta("uiEvent");
          return r === "paste" || r === "cut";
        }) && queueMicrotask(() => {
          const i = t;
          i && !i.isDestroyed && i.dispatch(NGe(i.state.tr));
        }), null),
        view: e => (t = e, {
          destroy: () => {
            t = void 0;
          }
        }),
        props: {
          handleTextInput: (e, n, i, r) => (sqS({
            from: n,
            to: i,
            text: r
          }) && queueMicrotask(() => {
            e.dispatch(NGe(e.state.tr));
          }), !1)
        }
      })];
    }
  });
}
var aqS = L({
  "PromptInputUndoBoundaryExtension.js"() {
    "use strict";

    E(), Dy(), Twt(), wE(), R0(), Cwt();
  }
});
function lqS(t) {
  if (t.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + t.type.name);
  const e = cqS(t),
    n = t.childCount,
    i = [];
  let r = 0,
    s = null;
  const o = [];
  for (let c = 0, u = e * n; c < u; c++) i[c] = 0;
  for (let c = 0, u = 0; c < n; c++) {
    const d = t.child(c);
    u++;
    for (let f = 0;; f++) {
      for (; r < i.length && i[r] != 0;) r++;
      if (f == d.childCount) break;
      const g = d.child(f),
        {
          colspan: _,
          rowspan: b,
          colwidth: y
        } = g.attrs;
      for (let S = 0; S < b; S++) {
        if (S + c >= n) {
          (s || (s = [])).push({
            type: "overlong_rowspan",
            pos: u,
            n: b - S
          });
          break;
        }
        const k = r + S * e;
        for (let w = 0; w < _; w++) {
          i[k + w] == 0 ? i[k + w] = u : (s || (s = [])).push({
            type: "collision",
            row: c,
            pos: u,
            n: _ - w
          });
          const T = y && y[w];
          if (T) {
            const I = (k + w) % e * 2,
              A = o[I];
            A == null || A != T && o[I + 1] == 1 ? (o[I] = T, o[I + 1] = 1) : A == T && o[I + 1]++;
          }
        }
      }
      r += _, u += g.nodeSize;
    }
    const h = (c + 1) * e;
    let p = 0;
    for (; r < h;) i[r++] == 0 && p++;
    p && (s || (s = [])).push({
      type: "missing",
      row: c,
      n: p
    }), u++;
  }
  (e === 0 || n === 0) && (s || (s = [])).push({
    type: "zero_sized"
  });
  const a = new AB(e, n, i, s);
  let l = !1;
  for (let c = 0; !l && c < o.length; c += 2) o[c] != null && o[c + 1] < n && (l = !0);
  return l && uqS(a, o, t), a;
}
function cqS(t) {
  let e = -1,
    n = !1;
  for (let i = 0; i < t.childCount; i++) {
    const r = t.child(i);
    let s = 0;
    if (n) for (let o = 0; o < i; o++) {
      const a = t.child(o);
      for (let l = 0; l < a.childCount; l++) {
        const c = a.child(l);
        o + c.attrs.rowspan > i && (s += c.attrs.colspan);
      }
    }
    for (let o = 0; o < r.childCount; o++) {
      const a = r.child(o);
      s += a.attrs.colspan, a.attrs.rowspan > 1 && (n = !0);
    }
    e == -1 ? e = s : e != s && (e = Math.max(e, s));
  }
  return e;
}
function uqS(t, e, n) {
  t.problems || (t.problems = []);
  const i = {};
  for (let r = 0; r < t.map.length; r++) {
    const s = t.map[r];
    if (i[s]) continue;
    i[s] = !0;
    const o = n.nodeAt(s);
    if (!o) throw new RangeError(`No cell with offset ${s} found`);
    let a = null;
    const l = o.attrs;
    for (let c = 0; c < l.colspan; c++) {
      const u = e[(r + c) % t.width * 2];
      u != null && (!l.colwidth || l.colwidth[c] != u) && ((a || (a = dqS(l)))[c] = u);
    }
    a && t.problems.unshift({
      type: "colwidth mismatch",
      pos: s,
      colwidth: a
    });
  }
}
function dqS(t) {
  if (t.colwidth) return t.colwidth.slice();
  const e = [];
  for (let n = 0; n < t.colspan; n++) e.push(0);
  return e;
}
function Iae(t) {
  let e = t.cached.tableNodeTypes;
  if (!e) {
    e = t.cached.tableNodeTypes = {};
    for (const n in t.nodes) {
      const i = t.nodes[n],
        r = i.spec.tableRole;
      r && (e[r] = i);
    }
  }
  return e;
}
function XCn(t) {
  for (let e = t.depth - 1; e > 0; e--) if (t.node(e).type.spec.tableRole == "row") return t.node(0).resolve(t.before(e + 1));
  return null;
}
function hqS(t) {
  for (let e = t.depth; e > 0; e--) {
    const n = t.node(e).type.spec.tableRole;
    if (n === "cell" || n === "header_cell") return t.node(e);
  }
  return null;
}
function pFe(t) {
  const e = t.selection.$head;
  for (let n = e.depth; n > 0; n--) if (e.node(n).type.spec.tableRole == "row") return !0;
  return !1;
}
function _zr(t) {
  const e = t.selection;
  if ("$anchorCell" in e && e.$anchorCell) return e.$anchorCell.pos > e.$headCell.pos ? e.$anchorCell : e.$headCell;
  if ("node" in e && e.node && e.node.type.spec.tableRole == "cell") return e.$anchor;
  const n = XCn(e.$head) || pqS(e.$head);
  if (n) return n;
  throw new RangeError(`No cell found around position ${e.head}`);
}
function pqS(t) {
  for (let e = t.nodeAfter, n = t.pos; e; e = e.firstChild, n++) {
    const i = e.type.spec.tableRole;
    if (i == "cell" || i == "header_cell") return t.doc.resolve(n);
  }
  for (let e = t.nodeBefore, n = t.pos; e; e = e.lastChild, n--) {
    const i = e.type.spec.tableRole;
    if (i == "cell" || i == "header_cell") return t.doc.resolve(n - e.nodeSize);
  }
}
function d6a(t) {
  return t.parent.type.spec.tableRole == "row" && !!t.nodeAfter;
}
function mqS(t) {
  return t.node(0).resolve(t.pos + t.nodeAfter.nodeSize);
}
function h6a(t, e) {
  return t.depth == e.depth && t.pos >= e.start(-1) && t.pos <= e.end(-1);
}
function sOp(t, e, n) {
  const i = t.node(-1),
    r = AB.get(i),
    s = t.start(-1),
    o = r.nextCell(t.pos - s, e, n);
  return o == null ? null : t.node(0).resolve(s + o);
}
function hGt(t, e, n = 1) {
  const i = {
    ...t,
    colspan: t.colspan - n
  };
  return i.colwidth && (i.colwidth = i.colwidth.slice(), i.colwidth.splice(e, n), i.colwidth.some(r => r > 0) || (i.colwidth = null)), i;
}
function oOp(t, e, n = 1) {
  const i = {
    ...t,
    colspan: t.colspan + n
  };
  if (i.colwidth) {
    i.colwidth = i.colwidth.slice();
    for (let r = 0; r < n; r++) i.colwidth.splice(e, 0, 0);
  }
  return i;
}
function fqS(t, e, n) {
  const i = Iae(e.type.schema).header_cell;
  for (let r = 0; r < t.height; r++) if (e.nodeAt(t.map[n + r * t.width]).type != i) return !1;
  return !0;
}
function gqS(t) {
  if (!(t.selection instanceof CO)) return null;
  const e = [];
  return t.selection.forEachCell((n, i) => {
    e.push(kA.node(i, i + n.nodeSize, {
      class: "selectedCell"
    }));
  }), mM.create(t.doc, e);
}
function vqS({
  $from: t,
  $to: e
}) {
  if (t.pos == e.pos || t.pos < e.pos - 6) return !1;
  let n = t.pos,
    i = e.pos,
    r = t.depth;
  for (; r >= 0 && !(t.after(r + 1) < t.end(r)); r--, n++);
  for (let s = e.depth; s >= 0 && !(e.before(s + 1) > e.start(s)); s--, i--);
  return n == i && /row|table/.test(t.node(r).type.spec.tableRole);
}
function _qS({
  $from: t,
  $to: e
}) {
  let n, i;
  for (let r = t.depth; r > 0; r--) {
    const s = t.node(r);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      n = s;
      break;
    }
  }
  for (let r = e.depth; r > 0; r--) {
    const s = e.node(r);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      i = s;
      break;
    }
  }
  return n !== i && e.parentOffset === 0;
}
function bqS(t, e, n) {
  const i = (e || t).selection,
    r = (e || t).doc;
  let s, o;
  if (i instanceof O1 && (o = i.node.type.spec.tableRole)) {
    if (o == "cell" || o == "header_cell") s = CO.create(r, i.from);else if (o == "row") {
      const a = r.resolve(i.from + 1);
      s = CO.rowSelection(a, a);
    } else if (!n) {
      const a = AB.get(i.node),
        l = i.from + 1,
        c = l + a.map[a.width * a.height - 1];
      s = CO.create(r, l + 1, c);
    }
  } else i instanceof r_ && vqS(i) ? s = r_.create(r, i.from) : i instanceof r_ && _qS(i) && (s = r_.create(r, i.$from.start(), i.$from.end()));
  return s && (e || (e = t.tr)).setSelection(s), e;
}
function aOp(t, e, n, i) {
  const r = t.childCount,
    s = e.childCount;
  e: for (let o = 0, a = 0; o < s; o++) {
    const l = e.child(o);
    for (let c = a, u = Math.min(r, o + 3); c < u; c++) if (t.child(c) == l) {
      a = c + 1, n += l.nodeSize;
      continue e;
    }
    i(l, n), a < r && t.child(a).sameMarkup(l) ? aOp(t.child(a), l, n + 1, i) : l.nodesBetween(0, l.content.size, i, n + 1), n += l.nodeSize;
  }
}
function lOp(t, e) {
  let n;
  const i = (r, s) => {
    r.type.spec.tableRole == "table" && (n = yqS(t, r, s, n));
  };
  return e ? e.doc != t.doc && aOp(e.doc, t.doc, 0, i) : t.doc.descendants(i), n;
}
function yqS(t, e, n, i) {
  const r = AB.get(e);
  if (!r.problems) return i;
  i || (i = t.tr);
  const s = [];
  for (let l = 0; l < r.height; l++) s.push(0);
  for (let l = 0; l < r.problems.length; l++) {
    const c = r.problems[l];
    if (c.type == "collision") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      const d = u.attrs;
      for (let h = 0; h < d.rowspan; h++) s[c.row + h] += c.n;
      i.setNodeMarkup(i.mapping.map(n + 1 + c.pos), null, hGt(d, d.colspan - c.n, c.n));
    } else if (c.type == "missing") s[c.row] += c.n;else if (c.type == "overlong_rowspan") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      i.setNodeMarkup(i.mapping.map(n + 1 + c.pos), null, {
        ...u.attrs,
        rowspan: u.attrs.rowspan - c.n
      });
    } else if (c.type == "colwidth mismatch") {
      const u = e.nodeAt(c.pos);
      if (!u) continue;
      i.setNodeMarkup(i.mapping.map(n + 1 + c.pos), null, {
        ...u.attrs,
        colwidth: c.colwidth
      });
    } else if (c.type == "zero_sized") {
      const u = i.mapping.map(n);
      i.delete(u, u + e.nodeSize);
    }
  }
  let o, a;
  for (let l = 0; l < s.length; l++) s[l] && (o == null && (o = l), a = l);
  for (let l = 0, c = n + 1; l < r.height; l++) {
    const u = e.child(l),
      d = c + u.nodeSize,
      h = s[l];
    if (h > 0) {
      let p = "cell";
      u.firstChild && (p = u.firstChild.type.spec.tableRole);
      const f = [];
      for (let _ = 0; _ < h; _++) {
        const b = Iae(t.schema)[p].createAndFill();
        b && f.push(b);
      }
      const g = (l == 0 || o == l - 1) && a == l ? c + 1 : d - 1;
      i.insert(i.mapping.map(g), f);
    }
    c = d;
  }
  return i.setMeta(EOp, {
    fixTables: !0
  });
}
function jGe(t) {
  const e = t.selection,
    n = _zr(t),
    i = n.node(-1),
    r = n.start(-1),
    s = AB.get(i);
  return {
    ...(e instanceof CO ? s.rectBetween(e.$anchorCell.pos - r, e.$headCell.pos - r) : s.findCell(n.pos - r)),
    tableStart: r,
    map: s,
    table: i
  };
}
function cOp(t, {
  map: e,
  tableStart: n,
  table: i
}, r) {
  let s = r > 0 ? -1 : 0;
  fqS(e, i, r + s) && (s = r == 0 || r == e.width ? null : 0);
  for (let o = 0; o < e.height; o++) {
    const a = o * e.width + r;
    if (r > 0 && r < e.width && e.map[a - 1] == e.map[a]) {
      const l = e.map[a],
        c = i.nodeAt(l);
      t.setNodeMarkup(t.mapping.map(n + l), null, oOp(c.attrs, r - e.colCount(l))), o += c.attrs.rowspan - 1;
    } else {
      const l = s == null ? Iae(i.type.schema).cell : i.nodeAt(e.map[a + s]).type,
        c = e.positionAt(o, r, i);
      t.insert(t.mapping.map(n + c), l.createAndFill());
    }
  }
  return t;
}
function SqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t);
    e(cOp(t.tr, n, n.left));
  }
  return !0;
}
function kqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t);
    e(cOp(t.tr, n, n.right));
  }
  return !0;
}
function wqS(t, {
  map: e,
  table: n,
  tableStart: i
}, r) {
  const s = t.mapping.maps.length;
  for (let o = 0; o < e.height;) {
    const a = o * e.width + r,
      l = e.map[a],
      c = n.nodeAt(l),
      u = c.attrs;
    if (r > 0 && e.map[a - 1] == l || r < e.width - 1 && e.map[a + 1] == l) t.setNodeMarkup(t.mapping.slice(s).map(i + l), null, hGt(u, r - e.colCount(l)));else {
      const d = t.mapping.slice(s).map(i + l);
      t.delete(d, d + c.nodeSize);
    }
    o += u.rowspan;
  }
}
function CqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t),
      i = t.tr;
    if (n.left == 0 && n.right == n.map.width) return !1;
    for (let r = n.right - 1; wqS(i, n, r), r != n.left; r--) {
      const s = n.tableStart ? i.doc.nodeAt(n.tableStart - 1) : i.doc;
      if (!s) throw new RangeError("No table found");
      n.table = s, n.map = AB.get(s);
    }
    e(i);
  }
  return !0;
}
function TqS(t, e, n) {
  var i;
  const r = Iae(e.type.schema).header_cell;
  for (let s = 0; s < t.width; s++) if (((i = e.nodeAt(t.map[s + n * t.width])) === null || i === void 0 ? void 0 : i.type) != r) return !1;
  return !0;
}
function uOp(t, {
  map: e,
  tableStart: n,
  table: i
}, r) {
  let s = n;
  for (let c = 0; c < r; c++) s += i.child(c).nodeSize;
  const o = [];
  let a = r > 0 ? -1 : 0;
  TqS(e, i, r + a) && (a = r == 0 || r == e.height ? null : 0);
  for (let c = 0, u = e.width * r; c < e.width; c++, u++) if (r > 0 && r < e.height && e.map[u] == e.map[u - e.width]) {
    const d = e.map[u],
      h = i.nodeAt(d).attrs;
    t.setNodeMarkup(n + d, null, {
      ...h,
      rowspan: h.rowspan + 1
    }), c += h.colspan - 1;
  } else {
    var l;
    const d = a == null ? Iae(i.type.schema).cell : (l = i.nodeAt(e.map[u + a * e.width])) === null || l === void 0 ? void 0 : l.type,
      h = d?.createAndFill();
    h && o.push(h);
  }
  return t.insert(s, Iae(i.type.schema).row.create(null, o)), t;
}
function EqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t);
    e(uOp(t.tr, n, n.top));
  }
  return !0;
}
function IqS(t, e) {
  if (!pFe(t)) return !1;
  if (e) {
    const n = jGe(t);
    e(uOp(t.tr, n, n.bottom));
  }
  return !0;
}
function xqS(t, {
  map: e,
  table: n,
  tableStart: i
}, r) {
  let s = 0;
  for (let c = 0; c < r; c++) s += n.child(c).nodeSize;
  const o = s + n.child(r).nodeSize,
    a = t.mapping.maps.length;
  t.delete(s + i, o + i);
  const l = new Set();
  for (let c = 0, u = r * e.width; c < e.width; c++, u++) {
    const d = e.map[u];
    if (!l.has(d)) {
      if (l.add(d), r > 0 && d == e.map[u - e.width]) {
        const h = n.nodeAt(d).attrs;
        t.setNodeMarkup(t.mapping.slice(a).map(d + i), null, {
          ...h,
          rowspan: h.rowspan - 1
        }), c += h.colspan - 1;
      } else if (r < e.height && d == e.map[u + e.width]) {
        const h = n.nodeAt(d),
          p = h.attrs,
          f = h.type.create({
            ...p,
            rowspan: h.attrs.rowspan - 1
          }, h.content),
          g = e.positionAt(r + 1, c, n);
        t.insert(t.mapping.slice(a).map(i + g), f), c += p.colspan - 1;
      }
    }
  }
}