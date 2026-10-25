function Zfk() {
  const [e] = Fb(),
    t = gk(WEe);
  return sn(() => {
    if (!t) return;
    let n, i;
    const r = s => {
      if (i?.(), !s) {
        i = void 0;
        return;
      }
      const o = async a => {
        const l = a.target?.closest("a.markdown-lexical-editor-link");
        if (!l) return;
        const u = l.getAttribute("href"),
          h = dde(u ?? void 0);
        if (!h) {
          a.preventDefault(), a.stopPropagation();
          return;
        }
        if (Yfk(h)) return;
        if (zfk(h)) {
          a.preventDefault(), a.stopPropagation();
          return;
        }
        const p = window.getSelection();
        if (!(p && !p.isCollapsed)) {
          a.preventDefault(), a.stopPropagation();
          try {
            const g = t.workspaceContextService.resolveRelativePath(h);
            if (!g) return;
            const f = Xfk(l.textContent ?? "");
            await t.editorService.openEditor({
              resource: g,
              options: {
                selection: f ? {
                  startLineNumber: f.startLineNumber,
                  endLineNumber: f.endLineNumber,
                  startColumn: 1,
                  endColumn: 1
                } : void 0,
                preserveFocus: !1,
                revealIfOpened: !0
              }
            });
          } catch (g) {
            console.error("[richTextEditor] Failed to open markdown link", g);
          }
        }
      };
      s.addEventListener("click", o), i = () => {
        s.removeEventListener("click", o);
      };
    };
    n = e.registerRootListener(s => {
      r(s);
    }), Rn(() => {
      i?.(), n?.();
    });
  }), null;
}
I(), xy();
var bPm = /^[a-zA-Z][a-zA-Z0-9+.-]*:/,
  jIr = class Ztg extends dbe {
    static getType() {
      return "markdown-link";
    }
    static clone(t) {
      return new Ztg(t.__url, t.__title, t.__key);
    }
    constructor(t, n, i) {
      super(i), this.__url = t, this.__title = n;
    }
    createDOM(t) {
      const n = document.createElement("a");
      return n.className = "markdown-lexical-editor-link", n.href = this.__url, this.__title && (n.title = this.__title), bPm.test(this.__url) ? (n.target = "_blank", n.rel = "noreferrer noopener") : n.rel = "noopener", n;
    }
    updateDOM(t, n) {
      const i = n;
      return t.__url !== this.__url && (i.href = this.__url, bPm.test(this.__url) ? (i.target = "_blank", i.rel = "noreferrer noopener") : (i.removeAttribute("target"), i.rel = "noopener")), t.__title !== this.__title && (this.__title ? i.title = this.__title : i.removeAttribute("title")), !1;
    }
    exportJSON() {
      return {
        ...super.exportJSON(),
        type: "markdown-link",
        version: 1,
        url: this.__url,
        title: this.__title
      };
    }
    static importJSON(t) {
      const n = yPm(t.url, t.title);
      return n.setFormat(t.format), n.setIndent(t.indent), n.setDirection(t.direction), n;
    }
    getURL() {
      return this.getLatest().__url;
    }
    setURL(t) {
      const n = this.getWritable();
      n.__url = t;
    }
    getTitle() {
      return this.getLatest().__title;
    }
    setTitle(t) {
      const n = this.getWritable();
      n.__title = t;
    }
    isInline() {
      return !0;
    }
    isKeyboardSelectable() {
      return !0;
    }
  };
function yPm(e, t) {
  return cbe(new jIr(e, t));
}
function Qfk(e) {
  return e instanceof jIr;
}
I(), ti(), I(), Ls();
function Jfk(e, t, n) {
  if (!t || !e) return [];
  let i;
  n.isRegex ? i = t : i = KC(t), n.isWholeWord && (i = `\\b${i}\\b`);
  const r = n.isCaseSensitive ? "g" : "gi";
  let s;
  try {
    s = new RegExp(i, r);
  } catch {
    return [];
  }
  const o = [];
  let a;
  for (; (a = s.exec(e)) !== null;) o.push({
    start: a.index,
    end: a.index + a[0].length
  }), a[0].length === 0 && s.lastIndex++;
  return o;
}
function SPm(e) {
  return e !== void 0 && "highlights" in e && e.highlights !== void 0;
}
function kPm() {
  return typeof window < "u" && "CSS" in window ? window.CSS : void 0;
}
function evk(e) {
  return "Highlight" in e && e.Highlight !== void 0;
}
var gTa = null,
  tvk = class {
    constructor(e) {
      this.searchState = null, this.highlightElements = [], this.unregisterUpdateListener = null, this.isApplyingHighlights = !1, this.pauseUpdateListener = !1, this.scrollable = void 0, this.editor = e;
    }
    setScrollable(e) {
      this.scrollable = e;
    }
    setUpdateListenerPause(e) {
      this.pauseUpdateListener = e;
    }
    applyHighlights(e, t, n) {
      if (this.isApplyingHighlights = !0, this.pauseUpdateListener = !0, this.clearHighlights(), !this.editor.getRootElement()) {
        this.isApplyingHighlights = !1, this.pauseUpdateListener = !1;
        return;
      }
      const r = [];
      let s = null;
      for (let o = e.length - 1; o >= 0; o--) {
        const a = e[o],
          c = o === t,
          l = n.find(h => a.start >= h.startOffset && a.start < h.endOffset),
          u = n.find(h => a.end > h.startOffset && a.end <= h.endOffset);
        if (!(!l || !u)) try {
          const h = document.createRange();
          if (l.textNode === u.textNode) {
            const p = a.start - l.startOffset,
              g = a.end - l.startOffset;
            h.setStart(l.textNode, p), h.setEnd(l.textNode, g);
          } else {
            const p = a.start - l.startOffset,
              g = a.end - u.startOffset;
            h.setStart(l.textNode, p), h.setEnd(u.textNode, g);
          }
          r.push(h), c && (s = h);
        } catch (h) {
          console.warn("Failed to create highlight range:", h);
        }
      }
      try {
        const o = kPm();
        if (o && SPm(o) && evk(window)) {
          const a = o,
            c = window.Highlight;
          a.highlights.set("markdown-find-all", new c(...r)), a.highlights.set("markdown-find-current", s ? new c(s) : new c());
        }
      } catch {}
      s && this.scrollToRange(s), this.isApplyingHighlights = !1, this.pauseUpdateListener = !1;
    }
    clearHighlights() {
      try {
        const e = kPm();
        if (e && SPm(e)) {
          const t = e;
          t.highlights.delete("markdown-find-all"), t.highlights.delete("markdown-find-current");
        }
      } catch {}
      for (const e of this.highlightElements) {
        const t = e.parentElement;
        if (t) {
          for (; e.firstChild;) t.insertBefore(e.firstChild, e);
          t.removeChild(e);
        }
      }
      this.highlightElements = [];
    }
    scrollToRange(e) {
      const t = this.editor.getRootElement();
      if (!t || !e) return;
      if (!this.scrollable) {
        try {
          (e.startContainer.nodeType === Node.TEXT_NODE ? e.startContainer.parentElement : e.startContainer)?.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });
        } catch {}
        return;
      }
      let n = t.parentElement;
      for (; n && !n.classList.contains("monaco-scrollable-element");) n = n.parentElement;
      if (!n) return;
      const i = n.getBoundingClientRect(),
        r = e.getBoundingClientRect();
      if (!r || Number.isNaN(r.top)) return;
      const s = this.scrollable.getCurrentScrollPosition().scrollTop,
        o = r.top - i.top,
        a = s + o - i.height / 2;
      this.scrollable.setScrollPositionNow({
        scrollTop: Math.max(0, a)
      });
    }
    setSearchState(e) {
      if (this.searchState = e, !e || !e.query) return this.clearHighlights(), {
        resultCount: 0,
        resultIndex: -1
      };
      const {
          mergedText: t,
          offsetMap: n
        } = this.buildDomTextIndex(),
        i = Jfk(t, e.query, e.options);
      if (i.length === 0) return this.clearHighlights(), {
        resultCount: 0,
        resultIndex: -1
      };
      let r = e.currentMatchIndex;
      return r >= i.length && (r = Math.max(i.length - 1, -1)), this.applyHighlights(i, r, n), this.searchState = {
        ...e,
        matches: i,
        currentMatchIndex: r
      }, {
        resultCount: i.length,
        resultIndex: r
      };
    }
    buildDomTextIndex() {
      const e = this.editor.getRootElement(),
        t = {
          mergedText: "",
          offsetMap: []
        };
      if (!e) return t;
      const n = [],
        i = document.createTreeWalker(e, NodeFilter.SHOW_TEXT, {
          acceptNode: o => {
            let a = o.parentElement;
            for (; a && a !== e;) {
              if (a.classList.contains("markdown-lexical-editor-footer")) return NodeFilter.FILTER_REJECT;
              a = a.parentElement;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        });
      let r;
      for (; r = i.nextNode();) n.push(r);
      let s = 0;
      for (const o of n) {
        const a = o.textContent || "",
          c = s,
          l = c + a.length;
        t.offsetMap.push({
          textNode: o,
          startOffset: c,
          endOffset: l
        }), t.mergedText += a, s = l;
      }
      return t;
    }
    navigateToMatch(e) {
      if (!this.searchState || this.searchState.matches.length === 0) return;
      let t;
      this.searchState.currentMatchIndex < 0 ? t = e === "next" ? 0 : this.searchState.matches.length - 1 : e === "next" ? t = (this.searchState.currentMatchIndex + 1) % this.searchState.matches.length : t = (this.searchState.currentMatchIndex - 1 + this.searchState.matches.length) % this.searchState.matches.length, this.setSearchState({
        ...this.searchState,
        currentMatchIndex: t
      });
    }
    getResultCount() {
      return this.searchState ? {
        resultCount: this.searchState.matches.length,
        resultIndex: this.searchState.currentMatchIndex
      } : {
        resultCount: 0,
        resultIndex: -1
      };
    }
    canReapplySearchState() {
      return this.searchState !== null && !this.isApplyingHighlights && !this.pauseUpdateListener;
    }
    getSearchState() {
      return this.searchState;
    }
    dispose() {
      this.clearHighlights(), this.unregisterUpdateListener && this.unregisterUpdateListener();
    }
  };
function nvk(e) {
  const [t] = Fb(),
    [n] = $t(new tvk(t));
  sn(() => {
    const r = n();
    gTa = r, e.setSearchInstance && e.setSearchInstance(r);
  }), sn(() => {
    n().setScrollable(e.scrollable);
  });
  const i = t.registerUpdateListener(() => {
    const r = n();
    if (r && r.canReapplySearchState()) {
      const s = r.getSearchState();
      s && r.setSearchState(s);
    }
  });
  return Rn(() => {
    const r = n();
    r && r.dispose(), i(), gTa === r && (gTa = null);
  }), null;
}
I(), xy(), Vp(), jT(), u$();
var VIr = new Map(),
  xMt = new Set(),
  dZn = new Set();
function ivk(e) {
  if (!e) return null;
  const t = e.match(/mtk(\d+)/);
  return t && {
    1: "default",
    2: "default",
    3: "comment",
    4: "variable",
    5: "default",
    6: "string",
    7: "number",
    8: "boolean",
    9: "keyword",
    10: "variable",
    11: "default",
    12: "property",
    13: "class",
    14: "function",
    15: "default",
    16: "keyword"
  }[parseInt(t[1], 10)] || null;
}
var rvk = {
  defaultLanguage: "javascript",
  tokenize(e, t) {
    const n = [],
      i = e.split(`
`);
    for (let r = 0; r < i.length; r++) {
      const s = i[r];
      s.length > 0 && n.push({
        text: s,
        className: void 0
      }), r < i.length - 1 && n.push(`
`);
    }
    return n;
  }
};
async function svk(e, t, n) {
  const i = fTa(t, n);
  let r = qy.get(i);
  if (r || (r = await qy.getOrCreate(i)), !r) throw new Error(`No tokenization support available for language: ${i}`);
  try {
    return await ovk(e, r, n);
  } catch (s) {
    throw console.warn("[TokenHighlighting] tokenization failed:", s), s;
  }
}
async function ovk(e, t, n) {
  const i = e.split(`
`),
    r = [];
  let s = t.getInitialState();
  for (let o = 0; o < i.length; o++) {
    const a = i[o],
      c = t.tokenizeEncoded(a, !0, s);
    vA.convertToEndOffset(c.tokens, a.length);
    const u = new vA(c.tokens, a, n.languageIdCodec).inflate();
    let h = 0;
    for (let p = 0; p < u.getCount(); p++) {
      const g = u.getClassName(p),
        f = u.getEndOffset(p),
        v = a.substring(h, f);
      v.length > 0 && r.push({
        text: v,
        className: g || void 0
      }), h = f;
    }
    o < i.length - 1 && r.push({
      text: `
`
    }), s = c.endState;
  }
  return r;
}
function fTa(e, t) {
  if (!e) return ky;
  let n = t?.getLanguageIdByLanguageName(e);
  return n || (n = e.toLowerCase(), {
    typescript: "typescript",
    javascript: "javascript",
    ts: "typescript",
    js: "javascript",
    python: "python",
    java: "java",
    cpp: "cpp",
    "c++": "cpp",
    csharp: "csharp",
    cs: "csharp",
    go: "go",
    rust: "rust",
    ruby: "ruby",
    php: "php"
  }[n] || n);
}
function vTa(e) {
  const t = [];
  for (const n of e) if (typeof n == "string") {
    const i = n.split(/(\n|\t)/),
      r = i.length;
    for (let s = 0; s < r; s++) {
      const o = i[s];
      o === `
` || o === `\r
` ? t.push(hhe()) : o === "	" ? t.push(vte()) : o.length > 0 && t.push(HIr(o));
    }
  } else {
    const {
        text: i,
        className: r
      } = n,
      s = i.split(/(\n|\t)/),
      o = s.length;
    for (let a = 0; a < o; a++) {
      const c = s[a];
      if (c === `
` || c === `\r
`) t.push(hhe());else if (c === "	") t.push(vte());else if (c.length > 0) {
        const l = ivk(r);
        t.push(HIr(c, l));
      }
    }
  }
  return t;
}
function _Ta(e, t) {
  let n = 0;
  for (; n < e.length && wPm(e[n], t[n]);) n++;
  const i = e.length,
    r = t.length,
    s = Math.min(i, r) - n;
  let o = 0;
  for (; o < s;) if (o++, !wPm(e[i - o], t[r - o])) {
    o--;
    break;
  }
  const a = n,
    c = i - o,
    l = t.slice(n, r - o);
  return {
    from: a,
    to: c,
    nodesForReplacement: l
  };
}
function wPm(e, t) {
  return CFe(e) && CFe(t) ? e.getTextContent() === t.getTextContent() && e.__highlightType === t.__highlightType : !!(oB(e) && oB(t));
}
function bTa(e, t) {
  const n = dl();
  if (!n || !kc(n)) {
    t();
    return;
  }
  const i = n.anchor,
    r = i.offset,
    s = i.type === "element" && oB(e.getChildAtIndex(i.offset - 1));
  let o = 0;
  if (!s) {
    const c = i.getNode();
    o = r + c.getPreviousSiblings().reduce((l, u) => l + (oB(u) ? 0 : u.getTextContentSize()), 0);
  }
  if (t()) {
    if (s) {
      i.getNode().select(r, r);
      return;
    }
    e.getChildren().some(c => {
      if (_l(c) || CFe(c)) {
        const l = c.getTextContentSize();
        if (l >= o) return c.select(o, o), !0;
        o -= l;
      }
      return !1;
    });
  }
}
function avk(e, t) {
  const n = e.getKey(),
    i = VIr.get(n);
  return i ? i !== t : !0;
}
function hrn(e, t, n) {
  const i = e.getKey(),
    r = e.getTextContent(),
    s = dZn.has(i);
  if (s && dZn.delete(i), e.getLanguage() === void 0 && e.setLanguage(n.defaultLanguage), !s && !avk(e, r)) return;
  const o = globalThis.__richTextEditorVsContext;
  try {
    if (o && o.languageService) {
      const l = fTa(e.getLanguage() || n.defaultLanguage, o.languageService);
      if (!qy.get(l)) {
        qy.getOrCreate(l).then(() => {
          try {
            dZn.add(i);
            const u = BI(i);
            GH(u) && u.isAttached() && hrn(u, t, n);
          } catch {}
        });
        return;
      }
    }
  } catch {}
  if (xMt.has(i)) return;
  xMt.add(i);
  const a = r,
    c = e.getLanguage() || n.defaultLanguage;
  o && o.languageService ? svk(a, c, o.languageService).then(l => {
    t.update(() => {
      const u = BI(i);
      if (!GH(u) || !u.isAttached()) {
        xMt.delete(i);
        return;
      }
      bTa(u, () => {
        const h = vTa(l),
          p = _Ta(u.getChildren(), h),
          {
            from: g,
            to: f,
            nodesForReplacement: v
          } = p;
        return g !== f || v.length ? (u.splice(g, f - g, v), !0) : !1;
      });
    }, {
      skipTransforms: !0,
      onUpdate: () => {
        xMt.delete(i), VIr.set(i, a);
      }
    });
  }, l => {
    console.warn("[TokenHighlighting] VSCode tokenization failed, using fallback:", l), t.update(() => {
      const u = BI(i);
      if (!GH(u) || !u.isAttached()) {
        xMt.delete(i);
        return;
      }
      bTa(u, () => {
        const h = n.tokenize(u.getTextContent(), u.getLanguage() || n.defaultLanguage),
          p = vTa(h),
          g = _Ta(u.getChildren(), p),
          {
            from: f,
            to: v,
            nodesForReplacement: b
          } = g;
        return f !== v || b.length ? (u.splice(f, v - f, b), !0) : !1;
      });
    }, {
      skipTransforms: !0,
      onUpdate: () => {
        xMt.delete(i), VIr.set(i, a);
      }
    });
  }) : t.update(() => {
    bTa(e, () => {
      const l = BI(i);
      if (!GH(l) || !l.isAttached()) return !1;
      const u = n.tokenize(l.getTextContent(), l.getLanguage() || n.defaultLanguage),
        h = vTa(u),
        p = _Ta(l.getChildren(), h),
        {
          from: g,
          to: f,
          nodesForReplacement: v
        } = p;
      return g !== f || v.length ? (e.splice(g, f - g, v), !0) : !1;
    });
  }, {
    onUpdate: () => {
      xMt.delete(i), VIr.set(i, a);
    },
    skipTransforms: !0
  });
}
function yTa(e) {
  const t = Qp();
  if (!t) return;
  const n = i => {
    if (GH(i)) e(i);else if (Yc(i)) {
      const r = i.getChildren();
      for (let s = 0; s < r.length; s++) n(r[s]);
    }
  };
  n(t);
}
function CPm(e, t, n) {
  const i = e.getParent();
  GH(i) ? hrn(i, t, n) : CFe(e) && e.replace(q_(e.getTextContent()));
}
function STa(e) {
  if (!kc(e)) return !1;
  const t = e.anchor.getNode(),
    n = e.focus.getNode();
  if (t.is(n) && GH(t)) return !0;
  const i = t.getParent();
  return GH(i) && i.is(n.getParent());
}
function TPm(e) {
  const t = e.getNodes(),
    n = [[]];
  if (t.length === 1 && GH(t[0])) return n;
  let i = n[0];
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    !CFe(s) && !d8e(s) && !oB(s) || (oB(s) ? r !== 0 && i.length > 0 && (i = [], n.push(i)) : i.push(s));
  }
  return n;
}
function cvk(e) {
  const t = dl();
  if (!kc(t) || !STa(t)) return null;
  const n = e ? Xet : y8e,
    i = e ? Xet : eNn;
  if (TPm(t).length > 1) return n;
  const o = t.getNodes()[0];
  if (!GH(o) && !CFe(o) && !d8e(o) && !oB(o)) return null;
  if (GH(o)) return n;
  const a = WIr(o),
    c = Ofk(o),
    l = t.anchor,
    u = t.focus;
  let h, p;
  return u.isBefore(l) ? (h = u, p = l) : (h = l, p = u), a !== null && c !== null && h.key === a.getKey() && h.offset === 0 && p.key === c.getKey() && p.offset === c.getTextContentSize() ? n : i;
}
function EPm(e) {
  const t = dl();
  if (!kc(t) || !STa(t)) return !1;
  const n = TPm(t),
    i = n.length;
  if (n.length > 1) {
    for (let a = 0; a < i; a++) {
      const c = n[a];
      if (c.length > 0) {
        let l = c[0];
        a === 0 && (l = WIr(l)), l !== null && (e === y8e ? l.insertBefore(vte()) : d8e(l) && l.remove());
      }
    }
    return !0;
  }
  const s = t.getNodes()[0];
  if (!GH(s) && !CFe(s) && !d8e(s) && !oB(s)) return !1;
  if (GH(s)) return e === y8e && t.insertNodes([vte()]), !0;
  const o = WIr(s);
  return o === null ? !1 : (e === y8e ? oB(o) ? o.insertAfter(vte()) : o.insertBefore(vte()) : d8e(o) && o.remove(), !0);
}
function lvk(e, t) {
  if (!e.hasNodes([TFe, lZn])) throw new Error("CodeHighlightPlugin: CodeBlockElementNode or CodeHighlightNode not registered on editor");
  t == null && (t = rvk);
  try {
    e.getEditorState().read(() => {
      yTa(h => {
        hrn(h, e, t);
      });
    });
  } catch (h) {
    console.error("[TokenHighlighting] Error during initial highlight:", h);
  }
  const n = e.registerUpdateListener(({
      editorState: h
    }) => {
      let p = !1;
      h.read(() => {
        yTa(g => {
          dZn.add(g.getKey()), hrn(g, e, t), p = !0;
        });
      }), p && n();
    }),
    i = e.registerNodeTransform(fLe, h => {
      e.isComposing() || CPm(h, e, t);
    }),
    r = e.registerNodeTransform(TFe, h => {
      e.isComposing() || hrn(h, e, t);
    }),
    s = e.registerNodeTransform(lZn, h => {
      e.isComposing() || CPm(h, e, t);
    }),
    o = e.registerCommand(b8e, h => {
      const p = cvk(h.shiftKey);
      return p === null ? !1 : (h.preventDefault(), e.dispatchCommand(p, void 0), !0);
    }, nE),
    a = e.registerCommand(eNn, () => {
      const h = dl();
      return STa(h) ? (ZWt([vte()]), !0) : !1;
    }, nE),
    c = e.registerCommand(y8e, h => EPm(y8e), nE),
    l = e.registerCommand(Xet, h => EPm(Xet), nE),
    u = qy.onDidChange(h => {
      try {
        const p = globalThis.__richTextEditorVsContext;
        e.getEditorState().read(() => {
          yTa(g => {
            const f = fTa(g.getLanguage(), p?.languageService);
            h.changedLanguages.includes(f) && (dZn.add(g.getKey()), hrn(g, e, t));
          });
        });
      } catch {}
    });
  return () => {
    i(), r(), s(), o(), a(), c(), l(), u.dispose?.();
  };
}
I(), ti(), xy(), qn();
function uvk() {
  const [e] = Fb(),
    t = n => {
      if (!Di) return !1;
      const {
        key: i,
        altKey: r,
        metaKey: s,
        ctrlKey: o,
        shiftKey: a
      } = n;
      return i === "Backspace" && r && !s && !o && !a ? (n.preventDefault(), n.stopPropagation(), e.dispatchCommand(p8e, !0), !0) : i === "Delete" && r && !s && !o && !a ? (n.preventDefault(), n.stopPropagation(), e.dispatchCommand(p8e, !1), !0) : !1;
    };
  return sn(() => {
    const n = e.registerCommand(g8e, t, uLe);
    return () => n();
  }), sn(() => {
    const n = e.getRootElement();
    if (!n) return;
    const i = r => {
      t(r) && r.stopImmediatePropagation?.();
    };
    return n.addEventListener("keydown", i, {
      capture: !0
    }), () => n.removeEventListener("keydown", i, {
      capture: !0
    });
  }), null;
}
var dvk = Et("<div>"),
  hvk = Et("<div class=markdown-lexical-editor-placeholder>"),
  qIr = new WeakMap();
function IPm(e, t) {
  let n = Math.abs(e),
    i = Math.abs(t);
  for (; i !== 0;) {
    const r = i;
    i = n % i, n = r;
  }
  return n;
}
function pvk(e) {
  const t = e.split(/\r?\n/);
  let n = 0;
  const i = [];
  for (const o of t) {
    const a = o.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!a) continue;
    const c = a[1];
    c.includes("	") && n++;
    const l = (c.match(/ /g) || []).length;
    l > 0 && i.push(l);
  }
  if (n > 0) return "	";
  if (i.length === 0) return "    ";
  let r = i[0];
  for (let o = 1; o < i.length; o++) r = IPm(r, i[o]);
  (!r || r > 8) && (r = Math.min(...i));
  const s = Math.max(1, Math.min(8, r));
  return " ".repeat(s);
}
function mvk(e, t) {
  if (!t) return e;
  const n = e.split(/\r?\n/);
  let i = 0;
  const r = [];
  for (const c of n) {
    const l = c.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!l) continue;
    const u = l[1];
    u.includes("	") && i++;
    const h = (u.match(/ /g) || []).length;
    h > 0 && r.push(h);
  }
  const s = i > 0 && r.length === 0;
  let o = 4;
  if (!s && r.length > 0) {
    let c = r[0];
    for (let l = 1; l < r.length; l++) c = IPm(c, r[l]);
    (!c || c > 8) && (c = Math.min(...r)), o = Math.max(1, Math.min(8, c));
  }
  return n.map(c => {
    const l = c.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!l) return c;
    const u = l[1],
      h = (v, b, y, w) => {
        const E = w ? "	" : b;
        let x = 0,
          A = 0;
        for (; E.length > 0 && A + E.length <= v.length && v.slice(A, A + E.length) === E;) x++, A += E.length;
        if (x > 0) return x;
        if (w) {
          const D = (v.match(/\t/g) || []).length;
          if (D > 0) return D;
          const L = (v.match(/ /g) || []).length;
          return Math.floor(L / Math.max(1, y));
        }
        const M = (v.match(/ /g) || []).length;
        return Math.floor(M / Math.max(1, y));
      },
      p = s ? "	" : " ".repeat(o),
      g = h(u, p, s ? 1 : o, s),
      f = t.repeat(g);
    return c.replace(/^([ \t]+)/, f);
  }).join(`
`);
}
function gvk(e, t, n) {
  if (!t || !n) return e;
  const i = e.split(/\r?\n/),
    r = t === "	",
    s = r ? 1 : t.length;
  return i.map(a => {
    const c = a.match(/^([ \t]+)([*+-]|\d+\.)\s+/);
    if (!c) return a;
    const l = c[1];
    let u = 0;
    if (r) {
      let g = 0;
      for (; g + 1 <= l.length && l.slice(g, g + 1) === "	";) g += 1, u++;
      if (u === 0) {
        const f = (l.match(/\t/g) || []).length;
        if (f > 0) u = f;else {
          const v = (l.match(/ /g) || []).length;
          u = Math.floor(v / Math.max(1, s));
        }
      }
    } else {
      let p = 0;
      for (; p + s <= l.length && l.slice(p, p + s) === t;) p += s, u++;
      if (u === 0) {
        const g = (l.match(/ /g) || []).length;
        u = Math.floor(g / Math.max(1, s));
      }
    }
    const h = n.repeat(u);
    return a.replace(/^([ \t]+)/, h);
  }).join(`
`);
}
var xPm = {
    dependencies: [dTa],
    export: (e, t) => {
      if (!e || e.getType() !== "heading") return null;
      const n = e,
        i = n.getTag(),
        r = parseInt(i.charAt(1), 10);
      return "#".repeat(r) + " " + t(n);
    },
    regExp: /^(#{1,6})\s/,
    replace: (e, t, n) => {
      const r = `h${n[1].length}`,
        s = urn(r);
      s.append(...t), e.replace(s), s.select(0, 0);
    },
    type: "element"
  },
  fvk = {
    dependencies: [TFe],
    export: e => {
      if (!GH(e)) return null;
      const t = e.getLanguage() || "",
        n = e.getCodeText(),
        i = e.getFilePath(),
        r = e.getAutoApplyType(),
        s = e.getIsClickable();
      return `${hPm({
        language: t,
        filePath: i,
        autoApplyType: r,
        clickable: s
      })}
${n}
\`\`\``;
    },
    regExp: /^```([^\r\n]*?)(?:\r?\n|$)/,
    replace: (e, t, n) => {
      const i = n[1] || "",
        r = t.map(g => g.getTextContent()).join(""),
        s = dPm(i),
        o = s.info.language ?? "",
        a = s.info.filePath ?? null,
        c = s.info.autoApplyType,
        l = s.info.clickable === !0,
        u = s.info.startLine,
        h = s.info.endLine,
        p = IMt(o);
      p.setCodeText(r), a && p.setFilePath(a), c && p.setAutoApplyType(c), l && p.setIsClickable(l), u !== void 0 && p.setStartLine(u), h !== void 0 && p.setEndLine(h), e.replace(p), p.select(0, 0);
    },
    type: "element"
  },
  vvk = /:(\d+)(?:-(\d+))?$/,
  APm = {
    dependencies: [jIr],
    export: (e, t) => {
      if (!Qfk(e)) return null;
      const n = e.getURL();
      let i = !1;
      const r = e.getChildren();
      for (const u of r) if (_l(u) && u.hasFormat("code")) {
        i = !0;
        break;
      }
      const s = t(e);
      if (!n) return s;
      let o = bvk(s);
      i && !s.startsWith("`") && !s.endsWith("`") && (o = `\`${o}\``);
      const a = yvk(n),
        c = e.getTitle(),
        l = c ? ` "${c}"` : "";
      return `[${o}](${a}${l})`;
    },
    importRegExp: /\[([^\]]+)\](?:\(([^)\s]+)(?:\s+"([^"]+)")?\))?/,
    regExp: /\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)$/,
    replace: (e, t) => {
      if (!t) return;
      const [, n, i, r] = t;
      if (!n) return;
      let s = i,
        o = n,
        a = !1;
      const c = n.trim();
      if (c.startsWith("`") && c.endsWith("`") && c.length >= 3 && (o = c.slice(1, -1), a = !0), !s) {
        const h = _vk(n);
        if (!h) return;
        s = h.targetPath, o = h.displayText, a = !0;
      }
      if (!s) return;
      const l = yPm(s, r),
        u = q_(o);
      a && u.toggleFormat("code"), l.append(u), e.replace(l);
    },
    trigger: ")",
    type: "text-match"
  };
function _vk(e) {
  const t = e.trim();
  if (!t.startsWith("`") || !t.endsWith("`") || t.length < 3) return;
  const n = t.slice(1, -1).trim();
  if (!n) return;
  const i = n.match(vvk);
  let r = n;
  if (i && typeof i.index == "number" && (r = n.slice(0, i.index).trim() || n), !!r) return {
    displayText: n,
    targetPath: r
  };
}
function bvk(e) {
  return e.replace(/\[/g, "\\[").replace(/]/g, "\\]");
}
function yvk(e) {
  return e.replace(/\)/g, "\\)").replace(/\(/g, "\\(");
}
function kTa() {
  const e = [xPm, eTa, tTa, iPm],
    t = [nTa, iTa, rTa, sTa, oTa, cTa, lTa, aTa],
    n = [APm];
  return [...e, ...t, ...n];
}
function Svk() {
  const e = [xPm, fvk, eTa, tTa, iPm],
    t = [nTa, iTa, rTa, sTa, oTa, cTa, lTa, aTa],
    n = [APm];
  return [...e, ...t, ...n];
}
function kvk(e) {
  const t = e.vsContext;
  sn(() => {
    typeof window < "u" && (window.__richTextEditorVsContext = e.vsContext);
  });
  let n;
  sn(() => {
    n = e.onMarkdownChange;
  });
  const [i, r] = $t(void 0),
    s = He(() => (l, u, h) => {
      if (n) {
        const p = "__markdownConversionTimeout",
          g = window;
        clearTimeout(g[p]), g[p] = setTimeout(() => {
          l.clone().read(() => {
            const v = Avk(h);
            n(v);
          });
        }, 300);
      }
    }),
    o = He(() => Svk()),
    a = He(() => ({
      namespace: "markdown-lexical-editor",
      onError: l => {
        console.error("Markdown Lexical Editor error:", l);
      },
      editable: e.editable ?? !0,
      nodes: [dTa, TFe, lZn, jIr, oNn, aNn, jIt, oot, Nfr, GIr],
      theme: {
        root: "markdown-lexical-editor-root",
        paragraph: "markdown-lexical-editor-paragraph",
        heading: {
          h1: "markdown-lexical-editor-h1",
          h2: "markdown-lexical-editor-h2",
          h3: "markdown-lexical-editor-h3",
          h4: "markdown-lexical-editor-h4",
          h5: "markdown-lexical-editor-h5",
          h6: "markdown-lexical-editor-h6"
        },
        list: {
          nested: {
            listitem: "markdown-lexical-editor-nested-listitem"
          },
          ol: "markdown-lexical-editor-list-ol",
          ul: "markdown-lexical-editor-list-ul",
          listitem: "markdown-lexical-editor-listitem",
          listitemChecked: "markdown-lexical-editor-listitem-checked",
          listitemUnchecked: "markdown-lexical-editor-listitem-unchecked"
        },
        text: {
          bold: "markdown-lexical-editor-text-bold",
          italic: "markdown-lexical-editor-text-italic",
          strikethrough: "markdown-lexical-editor-text-strikethrough",
          underline: "markdown-lexical-editor-text-underline",
          code: "markdown-lexical-editor-text-code"
        },
        code: "markdown-lexical-editor-code-block",
        codeHighlight: {
          default: "code-highlight-default",
          comment: "code-highlight-comment",
          keyword: "code-highlight-keyword",
          string: "code-highlight-string",
          number: "code-highlight-number",
          boolean: "code-highlight-boolean",
          function: "code-highlight-function",
          variable: "code-highlight-variable",
          property: "code-highlight-property",
          class: "code-highlight-class"
        }
      }
    })),
    c = He(() => {
      let l = 14,
        u = 12;
      try {
        const h = t?.configurationService,
          p = h?.getValue?.("editor.scrollbar.verticalScrollbarSize"),
          g = h?.getValue?.("editor.scrollbar.horizontalScrollbarSize");
        typeof p == "number" && isFinite(p) && (l = p), typeof g == "number" && isFinite(g) && (u = g);
      } catch {}
      return {
        vertical: l,
        horizontal: u
      };
    });
  return _e(WEe.Provider, {
    get value() {
      return e.vsContext;
    },
    get children() {
      return _e(WKo, {
        get initialConfig() {
          return a();
        },
        get children() {
          return _e(_Pm.Provider, {
            get value() {
              return e.footerComponent ?? void 0;
            },
            get children() {
              var l = dvk();
              return Fe(l, _e(Pfk, {
                get contentEditable() {
                  return _e(V8, {
                    onlyShowScrollbarOnHover: !0,
                    scrollingDirection: "vertical",
                    style: {
                      height: "100%",
                      width: "100%"
                    },
                    innerContainerStyle: {
                      width: "100%"
                    },
                    contentStyle: {
                      width: "100%"
                    },
                    get nonReactiveElementOptions() {
                      return {
                        verticalScrollbarSize: c().vertical,
                        horizontalScrollbarSize: c().horizontal
                      };
                    },
                    get reactiveElementOptions() {
                      return {
                        verticalScrollbarSize: c().vertical,
                        horizontalScrollbarSize: c().horizontal
                      };
                    },
                    setScrollableRef: u => {
                      r(u), e.setScrollableRef?.(u);
                    },
                    get children() {
                      return _e(GKo, {
                        get class() {
                          return `markdown-lexical-editor-content-editable ${e.contentClass ?? ""}`;
                        },
                        get style() {
                          return e.contentStyle;
                        }
                      });
                    }
                  });
                },
                get placeholder() {
                  return Wr(() => !!e.placeholder)() ? (() => {
                    var u = hvk();
                    return Fe(u, () => e.placeholder), u;
                  })() : null;
                },
                errorBoundary: jKo
              }), null), Fe(l, _e(E2p, {}), null), Fe(l, _e(Mfk, {
                get transformers() {
                  return o();
                }
              }), null), Fe(l, _e(TNb, {}), null), Fe(l, _e(fNb, {}), null), Fe(l, _e(wNb, {}), null), Fe(l, _e(wvk, {}), null), Fe(l, _e(NLb, {
                get onChange() {
                  return s();
                }
              }), null), Fe(l, _e(Mvk, {}), null), Fe(l, _e(Dvk, {}), null), Fe(l, _e(ANb, {}), null), Fe(l, _e(jfk, {}), null), Fe(l, _e(Gfk, {}), null), Fe(l, _e(Zfk, {}), null), Fe(l, _e(Wfk, {
                get resource() {
                  return e.resource;
                }
              }), null), Fe(l, _e(uvk, {}), null), Fe(l, _e(nvk, {
                get scrollable() {
                  return i();
                }
              }), null), Fe(l, _e(Rvk, {
                get initialMarkdown() {
                  return e.initialMarkdown;
                },
                get markdown() {
                  return e.markdown;
                },
                get setEditor() {
                  return e.setEditor;
                }
              }), null), Fe(l, _e(Cvk, {
                get footer() {
                  return e.footerComponent;
                }
              }), null), Dn(u => {
                var h = `markdown-lexical-editor-container ${e.class ?? ""}`,
                  p = {
                    ...(e.style || {}),
                    "--markdown-lexical-editor-scrollbar-width": `${c().vertical}px`,
                    "--markdown-lexical-editor-scrollbar-height": `${c().horizontal}px`
                  };
                return h !== u.e && Ki(l, u.e = h), u.t = Oa(l, p, u.t), u;
              }, {
                e: void 0,
                t: void 0
              }), l;
            }
          });
        }
      });
    }
  });
}
function wvk() {
  const [e] = Fb(),
    t = gk(WEe),
    n = He(() => t?.languageService);
  return sn(() => {
    if (!n()) return;
    const r = lvk(e);
    Rn(() => r());
  }), null;
}