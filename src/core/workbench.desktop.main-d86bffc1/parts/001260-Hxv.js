function Hxv(e) {
  let t = !1;
  return SS.create({
    name: "promptInputKeymap",
    addProseMirrorPlugins() {
      return [new Db({
        props: {
          handleDOMEvents: {
            keydown: (n, i) => !e.releaseUnusedEscape?.() || !$xv(i) || n.composing ? !1 : (t = !1, (n.someProp("handleKeyDown", s => s(n, i)) === !0 || !t) && i.preventDefault(), !0)
          }
        }
      })];
    },
    addKeyboardShortcuts() {
      const n = () => !e.isMenuOpen() && e.canSubmit(),
        i = (u, h) => u() && Gwu(this.editor.state) ? (h(), !0) : !1,
        r = () => i(e.canBackspaceAtStart, e.onBackspaceAtStart),
        s = () => i(e.canModBackspaceAtStart ?? e.canBackspaceAtStart, e.onModBackspaceAtStart ?? e.onBackspaceAtStart),
        o = () => {
          const {
              selection: u
            } = this.editor.state,
            {
              $from: h
            } = u;
          if (!u.empty || h.depth < 2) return !1;
          const p = h.node(-1);
          return p.type.name === "listItem" && p.childCount === 1 && h.parent.content.size === 0;
        },
        a = uX() ? {
          "Ctrl-Alt-ArrowUp": () => e.isMenuOpen() ? !1 : e.onCtrlAltArrowUp?.() ?? !1,
          "Ctrl-Alt-ArrowDown": () => e.isMenuOpen() ? !1 : e.onCtrlAltArrowDown?.() ?? !1
        } : {},
        c = (u, h) => !e.isMenuOpen() && Bxv(this.editor.view, u, h),
        l = uX() ? {
          Home: () => c("move", "backward"),
          End: () => c("move", "forward"),
          "Shift-Home": () => c("extend", "backward"),
          "Shift-End": () => c("extend", "forward")
        } : {};
      return {
        "Mod-a": () => this.editor.commands.command(({
          state: u,
          dispatch: h
        }) => m_s(u, h)),
        "Mod-z": () => (this.editor.commands.undo(), !0),
        "Shift-Mod-z": () => (this.editor.commands.redo(), !0),
        ...(uX() ? {} : {
          "Mod-y": () => (this.editor.commands.redo(), !0)
        }),
        "Mod-b": () => e.plainTextRef.current,
        "Mod-i": () => e.plainTextRef.current,
        "Mod-u": () => e.plainTextRef.current,
        Escape: () => e.isMenuOpen() ? !1 : e.onEscape?.() ? !0 : e.releaseUnusedEscape?.() ? (t = !0, !1) : e.onEscape !== void 0,
        "Shift-Enter": () => {
          this.editor.view.dispatch(QSt(this.editor.state.tr));
          const u = o() ? this.editor.commands.liftListItem("listItem") : this.editor.isActive("listItem") ? this.editor.commands.splitListItem("listItem") : rIv(this.editor);
          return u && (this.editor.view.dispatch(QSt(this.editor.state.tr)), requestAnimationFrame(() => {
            this.editor.view.dispatch(this.editor.state.tr.scrollIntoView());
          })), u;
        },
        Enter: () => e.isMenuOpen() || e.shouldSubmitOnModEnter?.() || !e.canSubmit() ? !1 : (e.submitFromDoc(this.editor.state.doc), !0),
        "Mod-Enter": () => {
          if (!n()) return !1;
          const u = e.shouldSubmitOnModEnter?.() === !0;
          return e.submitFromDoc(this.editor.state.doc, u ? void 0 : {
            forceSubmit: !0
          }), !0;
        },
        "Mod-Alt-Enter": () => !n() || e.shouldSubmitOnModEnter?.() !== !0 ? !1 : (e.submitFromDoc(this.editor.state.doc, {
          forceSubmit: !0
        }), !0),
        ...a,
        ...l,
        ArrowUp: () => e.isMenuOpen() ? !1 : e.onFurtherArrowUp?.(this.editor) ?? !1,
        ArrowDown: () => e.isMenuOpen() ? !1 : e.onFurtherArrowDown?.(this.editor) ?? !1,
        Tab: () => e.isMenuOpen() ? !1 : this.editor.isActive("listItem") ? (this.editor.commands.sinkListItem("listItem"), !0) : !1,
        Backspace: () => o() ? this.editor.commands.undoInputRule() || this.editor.commands.liftListItem("listItem") : r(),
        "Mod-Backspace": s
      };
    }
  });
}
var Wxv = W({
  "PromptInputKeymapExtension.js"() {
    "use strict";

    I(), D_(), b_s(), HJe(), v1(), ODe(), Uxv(), N6i(), C$t(), __s(), fk();
  }
});
function jwu(e, t) {
  let n = null,
    i = null,
    r = "";
  return {
    pluginKey: e.pluginKey,
    char: e.char,
    allowedPrefixes: null,
    items: () => [],
    allow: ({
      range: s
    }) => e.canOpen() && e.allowAt(s.from),
    findSuggestionMatch: e.findSuggestionMatch,
    render: () => ({
      onStart: s => {
        n = t()?.state.doc ?? null, i = s.range.from, r = s.query, e.onStart(s);
      },
      onUpdate: s => {
        const o = t()?.state.doc ?? null;
        if (o !== null && n === o && i === s.range.from) return;
        const a = r !== s.query;
        n = o, i = s.range.from, r = s.query, e.onUpdate(s, {
          queryChanged: a
        });
      },
      onExit: () => {
        n = null, i = null, r = "", e.onExit();
      },
      onKeyDown: s => e.onKeyDown(s, t())
    })
  };
}
function Gxv(e) {
  return SS.create({
    name: e.name,
    addProseMirrorPlugins() {
      const t = this.editor;
      return [WSu({
        editor: t,
        ...jwu(e, () => t)
      })];
    }
  });
}
var Vwu = W({
  "create-prompt-input-char-suggestion-extension.js"() {
    "use strict";

    I(), D_(), jSu();
  }
});
function jxv(e, t, n) {
  let i = t.exec(e);
  if (i === null && (i = n.exec(e)), i === null) return null;
  const r = i[1],
    s = i[3],
    o = s.indexOf(" "),
    a = o === -1 ? s : s.slice(0, o);
  return qwu.test(a) ? null : {
    leadOffset: i.index + r.length,
    matchingString: s,
    replaceableString: i[2]
  };
}
function Vxv(e) {
  return jxv(e, Kwu, Ywu);
}
var gUs,
  h4i,
  qwu,
  fUs,
  zwu,
  vUs,
  _Us,
  Kwu,
  Ywu,
  qxv = W({
    "recognizeSlash.js"() {
      "use strict";

      I(), gUs = `,\\+\\*\\?\\$\\@\\|#{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, h4i = "/", qwu = /(?![._-])[\p{P}\p{S}]|\.\./u, fUs = `[^${h4i}${gUs}\\s]`, zwu = `(?:\\.[ |$]| |[${gUs}/]|)`, vUs = 50, _Us = 120, Kwu = new RegExp(`(^|\\s|\\()([${h4i}]((?:${fUs}${zwu}){0,${_Us}}))$`), Ywu = new RegExp(`(^|\\s|\\()([${h4i}]((?:${fUs}){0,${vUs}}))$`);
    }
  });
function Xwu(e) {
  for (let t = e.depth; t > 0; t--) if (e.node(t).type.name === $_e) return !0;
  return !1;
}
function zxv(e) {
  const t = e.$position;
  if (Xwu(t)) return null;
  const n = t.pos,
    i = t.nodeBefore?.isText ? t.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > bUs ? i.slice(-bUs) : i,
    s = n - r.length,
    o = t.nodeAfter?.isText ? t.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    c = a === -1 ? o : o.slice(0, a),
    l = Vxv(r + c);
  if (!l) return null;
  const u = l.matchingString.includes(" ") ? _Us : vUs;
  if (l.matchingString.length > u) return null;
  const h = s + l.leadOffset,
    p = h + l.replaceableString.length;
  return h < n && p >= n ? {
    range: {
      from: h,
      to: p
    },
    query: l.matchingString,
    text: l.replaceableString
  } : null;
}
var bUs,
  Zwu = W({
    "findPromptInputSlashSuggestionMatch.js"() {
      "use strict";

      I(), qxv(), _Je(), bUs = 200;
    }
  });
function Kxv(e) {
  let t = eCu.exec(e);
  if (t === null && (t = tCu.exec(e)), t === null) return null;
  const n = t[1],
    i = t[2].replace(nCu, ""),
    r = i.slice(vMn.length);
  return {
    leadOffset: t.index + n.length,
    matchingString: r,
    replaceableString: i
  };
}
var yUs,
  vMn,
  SUs,
  Qwu,
  Jwu,
  kUs,
  eCu,
  tCu,
  nCu,
  Yxv = W({
    "recognizeHash.js"() {
      "use strict";

      I(), yUs = `,\\+\\*\\?\\$\\@\\|{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, vMn = "#", SUs = `[^${vMn}${yUs}/\\s]`, Qwu = `(?:\\.[ |$]| |[${yUs}/]|)`, Jwu = 120, kUs = 50, eCu = new RegExp(`(^|\\s|\\()([${vMn}]((?:${SUs}${Qwu}){0,${Jwu}}))$`), tCu = new RegExp(`(^|\\s|\\()([${vMn}]((?:${SUs}){0,${kUs}}))$`), nCu = /[,!?)\]}'":;<>]+$/;
    }
  });
function Xxv(e) {
  const t = e.$position;
  if (Xwu(t)) return null;
  const n = t.pos,
    i = t.nodeBefore?.isText ? t.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > wUs ? i.slice(-wUs) : i,
    s = n - r.length,
    o = t.nodeAfter?.isText ? t.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    c = a === -1 ? o : o.slice(0, a),
    l = Kxv(r + c);
  if (!l || l.matchingString.length > kUs) return null;
  const u = s + l.leadOffset,
    h = u + l.replaceableString.length;
  return u < n && h >= n ? {
    range: {
      from: u,
      to: h
    },
    query: l.matchingString,
    text: l.replaceableString
  } : null;
}
var wUs,
  Zxv = W({
    "findPromptInputHashSuggestionMatch.js"() {
      "use strict";

      I(), Zwu(), Yxv(), wUs = 200;
    }
  });
function iCu(e, t, n, i, r) {
  return Gxv({
    name: e,
    pluginKey: t,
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
function Qxv(e) {
  return iCu("promptInputSlashSession", rCu, "/", zxv, e);
}
function Jxv(e) {
  return iCu("promptInputHashSession", sCu, "#", Xxv, e);
}
var rCu,
  sCu,
  eAv = W({
    "prompt-input-session-extensions.js"() {
      "use strict";

      I(), v1(), Zxv(), Zwu(), Vwu(), fk(), rCu = new Xy("promptInputSlashSession"), sCu = new Xy("promptInputHashSession");
    }
  }),
  oCu,
  aCu,
  cCu,
  lCu,
  uCu,
  tAv = W({
    "prompt-input-code-mark.js"() {
      "use strict";

      I(), Ac(), D_(), BEn(), oCu = {
        baselineSafePadding: {
          kLKAdn: "ui-exx8yu",
          kGO01o: "ui-18d9i69",
          kGVxlE: "ui-1bjufpx",
          $$css: !0
        }
      }, aCu = Pn(F7l(!1), oCu.baselineSafePadding).className ?? "", cCu = /(?<=^[^`]*(?:`[^`]*`[^`]*)*)(?<!`)`([^`]+)`(?!`)$/, lCu = /(?<!`)`([^`]+)`(?!`)/g, uCu = z6e.create({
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
            class: aCu
          }, 0];
        },
        addInputRules() {
          return [d_t({
            find: cCu,
            type: this.type
          })];
        },
        addPasteRules() {
          return [gZe({
            find: lCu,
            type: this.type
          })];
        }
      });
    }
  });
function nAv(e) {
  return /^https?:\/\//iu.test(e.trim());
}
function iAv() {
  return Q4s.extend({
    inclusive: !1
  }).configure({
    openOnClick: !1,
    enableClickSelection: !1,
    linkOnPaste: !1,
    autolink: !0,
    defaultProtocol: "https",
    isAllowedUri: (e, t) => nAv(e) && t.defaultValidate(e),
    HTMLAttributes: {
      class: "ui-prompt-input-link"
    }
  });
}
var rAv = W({
  "promptInputLinkExtension.js"() {
    "use strict";

    I(), J4s();
  }
});
function sAv({
  convertMarkers: e
}) {
  const t = (n, i) => (e ? n : n.extend({
    addInputRules() {
      return [];
    }
  })).configure({
    HTMLAttributes: {
      class: i
    }
  });
  return [t(c4i, dCu), t(O$t, hCu), fMn.configure({
    HTMLAttributes: {
      class: pCu
    }
  })];
}
var dCu,
  hCu,
  pCu,
  oAv = W({
    "promptInputListExtensions.js"() {
      "use strict";

      I(), Ac(), F$t(), FFs(), dCu = Pn(hSt.bulletList).className ?? "", hCu = Pn(hSt.orderedList).className ?? "", pCu = Pn(hSt.listItem).className ?? "";
    }
  });
import { c as aAv } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as CUs } from "./react-runtime/react/esm-index-production.js";
function TUs(e) {
  const t = aAv(8),
    n = CUs(null),
    i = CUs(null),
    r = CUs(!1);
  let s;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (s = b => {
    const y = n.current;
    return y === null ? !0 : y !== b ? (n.current = null, !0) : !1;
  }, t[0] = s) : s = t[0];
  const o = s;
  let a;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (a = b => {
    i.current = b;
  }, t[1] = a) : a = t[1];
  const c = a;
  let l;
  t[2] === Symbol.for("react.memo_cache_sentinel") ? (l = () => {
    const b = i.current;
    r.current ? (b !== null && (n.current = b), r.current = !1) : b !== null && n.current === b && (n.current = null), i.current = null;
  }, t[2] = l) : l = t[2];
  const u = l;
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = () => {
    r.current = !0;
  }, t[3] = h) : h = t[3];
  const p = h;
  let g;
  t[4] !== e ? (g = b => {
    const y = n.current;
    y !== null && (y >= b.content.size || b.textBetween(y, y + 1) !== e) && (n.current = null);
  }, t[4] = e, t[5] = g) : g = t[5];
  const f = g;
  let v;
  return t[6] !== f ? (v = {
    allowAt: o,
    onRange: c,
    onExit: u,
    markDismissedByEscape: p,
    clearIfTriggerRemoved: f
  }, t[6] = f, t[7] = v) : v = t[7], v;
}
var cAv = W({
  "use-prompt-input-suggestion-dismiss-latch.js"() {
    "use strict";

    I();
  }
});
function lAv(e) {
  let t = fCu.exec(e);
  if (t === null && (t = vCu.exec(e)), t === null) return null;
  const n = t[1],
    i = t[3];
  return {
    leadOffset: t.index + n.length,
    matchingString: i,
    replaceableString: t[2]
  };
}
var EUs,
  p4i,
  IUs,
  mCu,
  gCu,
  xUs,
  fCu,
  vCu,
  uAv = W({
    "recognizeMention.js"() {
      "use strict";

      I(), EUs = `,\\+\\*\\?\\$\\@\\|#{}\\(\\)\\^\\-\\[\\]\\\\!%'"~=<>:;`, p4i = "@", IUs = `[^${p4i}${EUs}\\s]`, mCu = `(?:\\.[ |$]| |[${EUs}/]|)`, gCu = 120, xUs = 50, fCu = new RegExp(`(^|\\s|\\()([${p4i}]((?:${IUs}${mCu}){0,${gCu}}))$`), vCu = new RegExp(`(^|\\s|\\()([${p4i}]((?:${IUs}){0,${xUs}}))$`);
    }
  });
function dAv(e) {
  const t = e.$position,
    n = t.pos,
    i = t.nodeBefore?.isText ? t.nodeBefore.text : void 0;
  if (!i) return null;
  const r = i.length > AUs ? i.slice(-AUs) : i,
    s = n - r.length,
    o = t.nodeAfter?.isText ? t.nodeAfter.text ?? "" : "",
    a = o.search(/\s/),
    c = a === -1 ? o : o.slice(0, a),
    l = lAv(r + c);
  if (!l || l.matchingString.length > xUs) return null;
  const u = s + l.leadOffset,
    h = u + l.replaceableString.length;
  return u < n && h >= n ? {
    range: {
      from: u,
      to: h
    },
    query: l.matchingString,
    text: l.replaceableString
  } : null;
}
var AUs,
  hAv = W({
    "findPromptInputMentionSuggestionMatch.js"() {
      "use strict";

      I(), uAv(), AUs = 200;
    }
  });
function pAv(e, t) {
  let n = null;
  return e.descendants((i, r) => {
    if (n !== null && t === "up") return !1;
    if (i.isTextblock) {
      if (t === "up") return n = r, !1;
      n = r + i.nodeSize;
    }
    return !0;
  }), n;
}
function _Cu(e, t) {
  const {
      view: n
    } = e,
    {
      doc: i,
      selection: r
    } = n.state;
  if (r.$head.depth === 0 || !n.endOfTextblock(t)) return !1;
  const s = pAv(i, t);
  return s === null ? !1 : t === "up" ? r.$head.before(r.$head.depth) === s : r.$head.after(r.$head.depth) === s;
}
var mAv = W({
  "isSelectionAtTextblockBoundary.js"() {
    "use strict";

    I();
  }
});
function gAv(e) {
  return NRn(e.attrs);
}
function fAv(e) {
  const t = new Map();
  let n = [];
  return R4s(e, M4s, i => {
    if (i.block === null) {
      n.push({
        pos: i.pos,
        prefix: i.prefix
      });
      return;
    }
    i.prefix === "" && n.length === 0 || (t.set(i.pos, {
      prefix: i.prefix,
      continuationIndent: i.continuationIndent,
      markerOnlyLinesBefore: n
    }), n = []);
  }), t;
}
function bCu(e, t, n) {
  const i = fAv(e);
  let r = "",
    s = !0,
    o = "";
  return e.nodesBetween(t, n, (a, c) => {
    if (a.isTextblock) {
      s ? s = !1 : r += `
`, o = "";
      const l = i.get(c);
      if (l) {
        for (const u of l.markerOnlyLinesBefore) u.pos >= t && (r += `${u.prefix}
`);
        c >= t && (r += l.prefix, o = l.continuationIndent);
      }
    }
    if (a.type.name === $_e) return t <= c && n >= c + a.nodeSize && (r += w7t(String(a.attrs.name ?? ""))), !1;
    if (a.type.name === Tq) {
      r += gAv(a);
      return;
    }
    if (a.type.name === "hardBreak") {
      r += `
${o}`;
      return;
    }
    if (a.isText) {
      const l = a.text ?? "",
        u = Math.max(t, c),
        h = Math.min(n, c + l.length);
      if (u < h) {
        const p = mku(a);
        r += p + l.slice(u - c, h - c) + p;
      }
      return;
    }
  }), r;
}
var yCu = W({
  "promptInputClipboardSerialize.js"() {
    "use strict";

    I(), jJe(), F6i(), D4s(), _Je();
  }
});
function SCu(e) {
  return e.type === $_e || e.type === Tq ? !0 : (e.content ?? []).some(SCu);
}
function kCu(e, t) {
  if (!SCu(t)) {
    m4i = "", nkt = null;
    return;
  }
  m4i = e, nkt = t;
}
function vAv(e) {
  const t = e.trim();
  if (t.length === 0) return null;
  try {
    const n = JSON.parse(t);
    if (typeof n == "object" && n !== null && n.type === "doc" && Array.isArray(n.content)) return n;
  } catch {
    return null;
  }
  return null;
}
function _Av(e, t, n) {
  const i = e.slice(t, n).content.toJSON() ?? [],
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
function bAv(e) {
  const {
    selection: t
  } = e.state;
  if (!t.empty) return {
    from: t.from,
    to: t.to
  };
  const n = e.view,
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
function yAv(e) {
  const t = e.view.dom,
    n = i => {
      const r = bAv(e);
      if (!r) return;
      const s = i.clipboardData;
      if (!s) return;
      const o = e.state.doc,
        {
          from: a,
          to: c
        } = r,
        l = bCu(o, a, c);
      i.preventDefault(), i.stopImmediatePropagation(), s.setData("text/plain", l), kCu(l, _Av(o, a, c)), i.type === "cut" && e.view.dispatch(QSt(e.state.tr).delete(a, c).setMeta("uiEvent", "cut"));
    };
  return t.addEventListener("copy", n, !0), t.addEventListener("cut", n, !0), () => {
    t.removeEventListener("copy", n, !0), t.removeEventListener("cut", n, !0);
  };
}
function SAv(e) {
  return e.replace(TCu, "data-type-sanitized$1");
}
function wCu(e) {
  const t = [];
  return e.forEach(n => {
    if (!CCu.has(n.type.name)) {
      if (n.content.childCount > 0) {
        t.push(n.copy(wCu(n.content)));
        return;
      }
      t.push(n);
    }
  }), jd.fromArray(t);
}
function kAv(e, t) {
  return t.dragging ? e : new gm(wCu(e.content), e.openStart, e.openEnd);
}
function wAv(e, t) {
  if (!nkt || t !== m4i) return !1;
  e.view.dispatch(QSt(e.state.tr));
  const n = nkt.content?.length === 1 ? nkt.content[0] : null,
    i = n?.type === "paragraph" ? n.content ?? [] : nkt;
  return e.chain().focus().insertContent(i).setMeta("uiEvent", "paste").run();
}
var m4i,
  nkt,
  CCu,
  TCu,
  ECu = W({
    "promptInputClipboardRich.js"() {
      "use strict";

      I(), HJe(), KCn(), jJe(), yCu(), _Je(), C$t(), Kve(), m4i = "", nkt = null, CCu = new Set([$_e, Tq]), TCu = new RegExp(`data-type(\\s*=\\s*(?:"(?:command|${Tq})"|'(?:command|${Tq})'|(?:command|${Tq})(?=[\\s/>]|$)))`, "gi");
    }
  });
function CAv(e, t) {
  return e === t ? !0 : e === null || t === null ? !1 : e.from === t.from && e.to === t.to;
}
function TAv(e, t) {
  const n = t.mapping.map(e.from),
    i = t.mapping.map(e.to);
  return i <= n ? null : {
    from: n,
    to: i
  };
}
function EAv() {
  return SS.create({
    name: "voicePending",
    addStorage() {
      return {
        range: null
      };
    },
    addCommands() {
      return {
        setVoicePendingRange: e => ({
          editor: t,
          tr: n
        }) => {
          const i = YJe.getState(t.state) ?? t.storage.voicePending.range;
          return CAv(i, e) || n.setMeta(YJe, e), !0;
        },
        clearVoicePendingRange: () => ({
          editor: e,
          tr: t
        }) => (YJe.getState(e.state) ?? e.storage.voicePending.range) === null ? !1 : (t.setMeta(YJe, null), !0)
      };
    },
    addProseMirrorPlugins() {
      const e = this.editor;
      return [new Db({
        key: YJe,
        state: {
          init: () => null,
          apply(t, n) {
            const i = t.getMeta(YJe);
            if (i !== void 0) return e.storage.voicePending.range = i, i;
            if (n === null || !t.docChanged) return n;
            const r = TAv(n, t);
            return e.storage.voicePending.range = r, r;
          }
        },
        props: {
          decorations(t) {
            const n = YJe.getState(t);
            return n == null || n.to <= n.from ? null : wx.create(t.doc, [rT.inline(n.from, n.to, {
              class: ICu,
              [xCu]: ""
            })]);
          }
        }
      })];
    }
  });
}
var ICu,
  xCu,
  YJe,
  IAv = W({
    "VoicePendingDecorationExtension.js"() {
      "use strict";

      I(), D_(), v1(), Pee(), fk(), JV(), ICu = "ui-prompt-input-voice-pending", xCu = "data-voice-pending", YJe = new Xy("voicePending");
    }
  });
function xAv({
  from: e,
  to: t,
  text: n
}) {
  return e !== t ? !1 : /\s/u.test(n);
}
function AAv() {
  return SS.create({
    name: "promptInputUndoBoundary",
    addProseMirrorPlugins() {
      let e;
      return [new Db({
        appendTransaction: t => (t.some(i => {
          const r = i.getMeta("uiEvent");
          return r === "paste" || r === "cut";
        }) && queueMicrotask(() => {
          const i = e;
          i && !i.isDestroyed && i.dispatch(QSt(i.state.tr));
        }), null),
        view: t => (e = t, {
          destroy: () => {
            e = void 0;
          }
        }),
        props: {
          handleTextInput: (t, n, i, r) => (xAv({
            from: n,
            to: i,
            text: r
          }) && queueMicrotask(() => {
            t.dispatch(QSt(t.state.tr));
          }), !1)
        }
      })];
    }
  });
}
var RAv = W({
  "PromptInputUndoBoundaryExtension.js"() {
    "use strict";

    I(), D_(), HJe(), v1(), fk(), C$t();
  }
});
function MAv(e) {
  if (e.type.spec.tableRole != "table") throw new RangeError("Not a table node: " + e.type.name);
  const t = DAv(e),
    n = e.childCount,
    i = [];
  let r = 0,
    s = null;
  const o = [];
  for (let l = 0, u = t * n; l < u; l++) i[l] = 0;
  for (let l = 0, u = 0; l < n; l++) {
    const h = e.child(l);
    u++;
    for (let f = 0;; f++) {
      for (; r < i.length && i[r] != 0;) r++;
      if (f == h.childCount) break;
      const v = h.child(f),
        {
          colspan: b,
          rowspan: y,
          colwidth: w
        } = v.attrs;
      for (let E = 0; E < y; E++) {
        if (E + l >= n) {
          (s || (s = [])).push({
            type: "overlong_rowspan",
            pos: u,
            n: y - E
          });
          break;
        }
        const x = r + E * t;
        for (let A = 0; A < b; A++) {
          i[x + A] == 0 ? i[x + A] = u : (s || (s = [])).push({
            type: "collision",
            row: l,
            pos: u,
            n: b - A
          });
          const M = w && w[A];
          if (M) {
            const D = (x + A) % t * 2,
              L = o[D];
            L == null || L != M && o[D + 1] == 1 ? (o[D] = M, o[D + 1] = 1) : L == M && o[D + 1]++;
          }
        }
      }
      r += b, u += v.nodeSize;
    }
    const p = (l + 1) * t;
    let g = 0;
    for (; r < p;) i[r++] == 0 && g++;
    g && (s || (s = [])).push({
      type: "missing",
      row: l,
      n: g
    }), u++;
  }
  (t === 0 || n === 0) && (s || (s = [])).push({
    type: "zero_sized"
  });
  const a = new vF(t, n, i, s);
  let c = !1;
  for (let l = 0; !c && l < o.length; l += 2) o[l] != null && o[l + 1] < n && (c = !0);
  return c && PAv(a, o, e), a;
}
function DAv(e) {
  let t = -1,
    n = !1;
  for (let i = 0; i < e.childCount; i++) {
    const r = e.child(i);
    let s = 0;
    if (n) for (let o = 0; o < i; o++) {
      const a = e.child(o);
      for (let c = 0; c < a.childCount; c++) {
        const l = a.child(c);
        o + l.attrs.rowspan > i && (s += l.attrs.colspan);
      }
    }
    for (let o = 0; o < r.childCount; o++) {
      const a = r.child(o);
      s += a.attrs.colspan, a.attrs.rowspan > 1 && (n = !0);
    }
    t == -1 ? t = s : t != s && (t = Math.max(t, s));
  }
  return t;
}
function PAv(e, t, n) {
  e.problems || (e.problems = []);
  const i = {};
  for (let r = 0; r < e.map.length; r++) {
    const s = e.map[r];
    if (i[s]) continue;
    i[s] = !0;
    const o = n.nodeAt(s);
    if (!o) throw new RangeError(`No cell with offset ${s} found`);
    let a = null;
    const c = o.attrs;
    for (let l = 0; l < c.colspan; l++) {
      const u = t[(r + l) % e.width * 2];
      u != null && (!c.colwidth || c.colwidth[l] != u) && ((a || (a = LAv(c)))[l] = u);
    }
    a && e.problems.unshift({
      type: "colwidth mismatch",
      pos: s,
      colwidth: a
    });
  }
}
function LAv(e) {
  if (e.colwidth) return e.colwidth.slice();
  const t = [];
  for (let n = 0; n < e.colspan; n++) t.push(0);
  return t;
}
function zX(e) {
  let t = e.cached.tableNodeTypes;
  if (!t) {
    t = e.cached.tableNodeTypes = {};
    for (const n in e.nodes) {
      const i = e.nodes[n],
        r = i.spec.tableRole;
      r && (t[r] = i);
    }
  }
  return t;
}
function B$t(e) {
  for (let t = e.depth - 1; t > 0; t--) if (e.node(t).type.spec.tableRole == "row") return e.node(0).resolve(e.before(t + 1));
  return null;
}
function NAv(e) {
  for (let t = e.depth; t > 0; t--) {
    const n = e.node(t).type.spec.tableRole;
    if (n === "cell" || n === "header_cell") return e.node(t);
  }
  return null;
}
function F1e(e) {
  const t = e.selection.$head;
  for (let n = t.depth; n > 0; n--) if (t.node(n).type.spec.tableRole == "row") return !0;
  return !1;
}
function g4i(e) {
  const t = e.selection;
  if ("$anchorCell" in t && t.$anchorCell) return t.$anchorCell.pos > t.$headCell.pos ? t.$anchorCell : t.$headCell;
  if ("node" in t && t.node && t.node.type.spec.tableRole == "cell") return t.$anchor;
  const n = B$t(t.$head) || OAv(t.$head);
  if (n) return n;
  throw new RangeError(`No cell found around position ${t.head}`);
}
function OAv(e) {
  for (let t = e.nodeAfter, n = e.pos; t; t = t.firstChild, n++) {
    const i = t.type.spec.tableRole;
    if (i == "cell" || i == "header_cell") return e.doc.resolve(n);
  }
  for (let t = e.nodeBefore, n = e.pos; t; t = t.lastChild, n--) {
    const i = t.type.spec.tableRole;
    if (i == "cell" || i == "header_cell") return e.doc.resolve(n - t.nodeSize);
  }
}
function RUs(e) {
  return e.parent.type.spec.tableRole == "row" && !!e.nodeAfter;
}
function FAv(e) {
  return e.node(0).resolve(e.pos + e.nodeAfter.nodeSize);
}
function MUs(e, t) {
  return e.depth == t.depth && e.pos >= t.start(-1) && e.pos <= t.end(-1);
}
function ACu(e, t, n) {
  const i = e.node(-1),
    r = vF.get(i),
    s = e.start(-1),
    o = r.nextCell(e.pos - s, t, n);
  return o == null ? null : e.node(0).resolve(s + o);
}
function ikt(e, t, n = 1) {
  const i = {
    ...e,
    colspan: e.colspan - n
  };
  return i.colwidth && (i.colwidth = i.colwidth.slice(), i.colwidth.splice(t, n), i.colwidth.some(r => r > 0) || (i.colwidth = null)), i;
}
function RCu(e, t, n = 1) {
  const i = {
    ...e,
    colspan: e.colspan + n
  };
  if (i.colwidth) {
    i.colwidth = i.colwidth.slice();
    for (let r = 0; r < n; r++) i.colwidth.splice(t, 0, 0);
  }
  return i;
}
function BAv(e, t, n) {
  const i = zX(t.type.schema).header_cell;
  for (let r = 0; r < e.height; r++) if (t.nodeAt(e.map[n + r * e.width]).type != i) return !1;
  return !0;
}
function UAv(e) {
  if (!(e.selection instanceof $D)) return null;
  const t = [];
  return e.selection.forEachCell((n, i) => {
    t.push(rT.node(i, i + n.nodeSize, {
      class: "selectedCell"
    }));
  }), wx.create(e.doc, t);
}
function $Av({
  $from: e,
  $to: t
}) {
  if (e.pos == t.pos || e.pos < t.pos - 6) return !1;
  let n = e.pos,
    i = t.pos,
    r = e.depth;
  for (; r >= 0 && !(e.after(r + 1) < e.end(r)); r--, n++);
  for (let s = t.depth; s >= 0 && !(t.before(s + 1) > t.start(s)); s--, i--);
  return n == i && /row|table/.test(e.node(r).type.spec.tableRole);
}
function HAv({
  $from: e,
  $to: t
}) {
  let n, i;
  for (let r = e.depth; r > 0; r--) {
    const s = e.node(r);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      n = s;
      break;
    }
  }
  for (let r = t.depth; r > 0; r--) {
    const s = t.node(r);
    if (s.type.spec.tableRole === "cell" || s.type.spec.tableRole === "header_cell") {
      i = s;
      break;
    }
  }
  return n !== i && t.parentOffset === 0;
}
function WAv(e, t, n) {
  const i = (t || e).selection,
    r = (t || e).doc;
  let s, o;
  if (i instanceof M_ && (o = i.node.type.spec.tableRole)) {
    if (o == "cell" || o == "header_cell") s = $D.create(r, i.from);else if (o == "row") {
      const a = r.resolve(i.from + 1);
      s = $D.rowSelection(a, a);
    } else if (!n) {
      const a = vF.get(i.node),
        c = i.from + 1,
        l = c + a.map[a.width * a.height - 1];
      s = $D.create(r, c + 1, l);
    }
  } else i instanceof Vg && $Av(i) ? s = Vg.create(r, i.from) : i instanceof Vg && HAv(i) && (s = Vg.create(r, i.$from.start(), i.$from.end()));
  return s && (t || (t = e.tr)).setSelection(s), t;
}
function MCu(e, t, n, i) {
  const r = e.childCount,
    s = t.childCount;
  e: for (let o = 0, a = 0; o < s; o++) {
    const c = t.child(o);
    for (let l = a, u = Math.min(r, o + 3); l < u; l++) if (e.child(l) == c) {
      a = l + 1, n += c.nodeSize;
      continue e;
    }
    i(c, n), a < r && e.child(a).sameMarkup(c) ? MCu(e.child(a), c, n + 1, i) : c.nodesBetween(0, c.content.size, i, n + 1), n += c.nodeSize;
  }
}
function DCu(e, t) {
  let n;
  const i = (r, s) => {
    r.type.spec.tableRole == "table" && (n = GAv(e, r, s, n));
  };
  return t ? t.doc != e.doc && MCu(t.doc, e.doc, 0, i) : e.doc.descendants(i), n;
}
function GAv(e, t, n, i) {
  const r = vF.get(t);
  if (!r.problems) return i;
  i || (i = e.tr);
  const s = [];
  for (let c = 0; c < r.height; c++) s.push(0);
  for (let c = 0; c < r.problems.length; c++) {
    const l = r.problems[c];
    if (l.type == "collision") {
      const u = t.nodeAt(l.pos);
      if (!u) continue;
      const h = u.attrs;
      for (let p = 0; p < h.rowspan; p++) s[l.row + p] += l.n;
      i.setNodeMarkup(i.mapping.map(n + 1 + l.pos), null, ikt(h, h.colspan - l.n, l.n));
    } else if (l.type == "missing") s[l.row] += l.n;else if (l.type == "overlong_rowspan") {
      const u = t.nodeAt(l.pos);
      if (!u) continue;
      i.setNodeMarkup(i.mapping.map(n + 1 + l.pos), null, {
        ...u.attrs,
        rowspan: u.attrs.rowspan - l.n
      });
    } else if (l.type == "colwidth mismatch") {
      const u = t.nodeAt(l.pos);
      if (!u) continue;
      i.setNodeMarkup(i.mapping.map(n + 1 + l.pos), null, {
        ...u.attrs,
        colwidth: l.colwidth
      });
    } else if (l.type == "zero_sized") {
      const u = i.mapping.map(n);
      i.delete(u, u + t.nodeSize);
    }
  }
  let o, a;
  for (let c = 0; c < s.length; c++) s[c] && (o == null && (o = c), a = c);
  for (let c = 0, l = n + 1; c < r.height; c++) {
    const u = t.child(c),
      h = l + u.nodeSize,
      p = s[c];
    if (p > 0) {
      let g = "cell";
      u.firstChild && (g = u.firstChild.type.spec.tableRole);
      const f = [];
      for (let b = 0; b < p; b++) {
        const y = zX(e.schema)[g].createAndFill();
        y && f.push(y);
      }
      const v = (c == 0 || o == c - 1) && a == c ? l + 1 : h - 1;
      i.insert(i.mapping.map(v), f);
    }
    l = h;
  }
  return i.setMeta(XCu, {
    fixTables: !0
  });
}
function jPe(e) {
  const t = e.selection,
    n = g4i(e),
    i = n.node(-1),
    r = n.start(-1),
    s = vF.get(i);
  return {
    ...(t instanceof $D ? s.rectBetween(t.$anchorCell.pos - r, t.$headCell.pos - r) : s.findCell(n.pos - r)),
    tableStart: r,
    map: s,
    table: i
  };
}
function PCu(e, {
  map: t,
  tableStart: n,
  table: i
}, r) {
  let s = r > 0 ? -1 : 0;
  BAv(t, i, r + s) && (s = r == 0 || r == t.width ? null : 0);
  for (let o = 0; o < t.height; o++) {
    const a = o * t.width + r;
    if (r > 0 && r < t.width && t.map[a - 1] == t.map[a]) {
      const c = t.map[a],
        l = i.nodeAt(c);
      e.setNodeMarkup(e.mapping.map(n + c), null, RCu(l.attrs, r - t.colCount(c))), o += l.attrs.rowspan - 1;
    } else {
      const c = s == null ? zX(i.type.schema).cell : i.nodeAt(t.map[a + s]).type,
        l = t.positionAt(o, r, i);
      e.insert(e.mapping.map(n + l), c.createAndFill());
    }
  }
  return e;
}
function jAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e);
    t(PCu(e.tr, n, n.left));
  }
  return !0;
}
function VAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e);
    t(PCu(e.tr, n, n.right));
  }
  return !0;
}
function qAv(e, {
  map: t,
  table: n,
  tableStart: i
}, r) {
  const s = e.mapping.maps.length;
  for (let o = 0; o < t.height;) {
    const a = o * t.width + r,
      c = t.map[a],
      l = n.nodeAt(c),
      u = l.attrs;
    if (r > 0 && t.map[a - 1] == c || r < t.width - 1 && t.map[a + 1] == c) e.setNodeMarkup(e.mapping.slice(s).map(i + c), null, ikt(u, r - t.colCount(c)));else {
      const h = e.mapping.slice(s).map(i + c);
      e.delete(h, h + l.nodeSize);
    }
    o += u.rowspan;
  }
}
function zAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e),
      i = e.tr;
    if (n.left == 0 && n.right == n.map.width) return !1;
    for (let r = n.right - 1; qAv(i, n, r), r != n.left; r--) {
      const s = n.tableStart ? i.doc.nodeAt(n.tableStart - 1) : i.doc;
      if (!s) throw new RangeError("No table found");
      n.table = s, n.map = vF.get(s);
    }
    t(i);
  }
  return !0;
}
function KAv(e, t, n) {
  var i;
  const r = zX(t.type.schema).header_cell;
  for (let s = 0; s < e.width; s++) if (((i = t.nodeAt(e.map[s + n * e.width])) === null || i === void 0 ? void 0 : i.type) != r) return !1;
  return !0;
}
function LCu(e, {
  map: t,
  tableStart: n,
  table: i
}, r) {
  let s = n;
  for (let l = 0; l < r; l++) s += i.child(l).nodeSize;
  const o = [];
  let a = r > 0 ? -1 : 0;
  KAv(t, i, r + a) && (a = r == 0 || r == t.height ? null : 0);
  for (let l = 0, u = t.width * r; l < t.width; l++, u++) if (r > 0 && r < t.height && t.map[u] == t.map[u - t.width]) {
    const h = t.map[u],
      p = i.nodeAt(h).attrs;
    e.setNodeMarkup(n + h, null, {
      ...p,
      rowspan: p.rowspan + 1
    }), l += p.colspan - 1;
  } else {
    var c;
    const h = a == null ? zX(i.type.schema).cell : (c = i.nodeAt(t.map[u + a * t.width])) === null || c === void 0 ? void 0 : c.type,
      p = h?.createAndFill();
    p && o.push(p);
  }
  return e.insert(s, zX(i.type.schema).row.create(null, o)), e;
}
function YAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e);
    t(LCu(e.tr, n, n.top));
  }
  return !0;
}
function XAv(e, t) {
  if (!F1e(e)) return !1;
  if (t) {
    const n = jPe(e);
    t(LCu(e.tr, n, n.bottom));
  }
  return !0;
}
function ZAv(e, {
  map: t,
  table: n,
  tableStart: i
}, r) {
  let s = 0;
  for (let l = 0; l < r; l++) s += n.child(l).nodeSize;
  const o = s + n.child(r).nodeSize,
    a = e.mapping.maps.length;
  e.delete(s + i, o + i);
  const c = new Set();
  for (let l = 0, u = r * t.width; l < t.width; l++, u++) {
    const h = t.map[u];
    if (!c.has(h)) {
      if (c.add(h), r > 0 && h == t.map[u - t.width]) {
        const p = n.nodeAt(h).attrs;
        e.setNodeMarkup(e.mapping.slice(a).map(h + i), null, {
          ...p,
          rowspan: p.rowspan - 1
        }), l += p.colspan - 1;
      } else if (r < t.height && h == t.map[u + t.width]) {
        const p = n.nodeAt(h),
          g = p.attrs,
          f = p.type.create({
            ...g,
            rowspan: p.attrs.rowspan - 1
          }, p.content),
          v = t.positionAt(r + 1, l, n);
        e.insert(e.mapping.slice(a).map(i + v), f), l += g.colspan - 1;
      }
    }
  }
}