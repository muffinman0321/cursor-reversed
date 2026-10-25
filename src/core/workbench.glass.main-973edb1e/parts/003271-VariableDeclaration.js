var V8n = class extends Znt {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
    super(t, {
      showFrame: !0,
      showArrow: !1,
      isResizeable: !0,
      isAccessible: !0
    }, s), this._where = e, this.values = n, this.suggestion = i, this.reactiveStorageService = o, this.editorGroupsService = a, this.modelService = l, this.languageService = c, this.menuService = u, this.contextKeyService = d, this.cppService = h, this._editor = t, this._themeService = r, this.create(), this._applyTheme(this._themeService.getColorTheme()), this._disposables.add(this._themeService.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this.editorGroupsService.onDidChangeActiveGroup(() => this.dispose())), this._disposables.add(this._editor.onDidDispose(() => this.dispose())), this._disposables.add(this._editor.onDidChangeModel(() => this.dispose())), this._disposables.add(this.cppService.peekViewSuggestion.event(p => {
      !p && !this._previousPeekViewSuggestion && this.dispose(), this._previousPeekViewSuggestion = p;
    })), this._previousPeekViewSuggestion = this.cppService.peekViewSuggestion.value, this._disposables.add(this.cppService.suggestion.event(p => {
      p && this.dispose();
    })), this._show();
  }
  dispose() {
    this._disposables.dispose(), super.dispose();
  }
  _applyTheme(t) {
    const e = t.getColor(Ybn) || hs.transparent;
    this.style({
      arrowColor: e,
      frameColor: e,
      headerBackgroundColor: t.getColor(L8t) || hs.transparent,
      primaryHeadingColor: t.getColor(O8t),
      secondaryHeadingColor: t.getColor(F8t)
    });
  }
  _show() {
    this._isShowing || super.show(zt.fromPositions(this._where), kbE), this._isShowing = !0;
  }
  _fillHead(t) {
    const e = wi(".cpp-peek-view-title", {});
    t.appendChild(e), t.style.zIndex = "1000", t.style.position = "relative", t.style.padding = "0 8px";
    const n = gr(e, wi("div.cpp-peek-view-title-text"));
    n.textContent = "Cursor Tab Preview", super._fillHead(t), this._disposables.add(this._actionbarWidget.actionRunner.onWillRun(() => this.editor.focus()));
    const i = this.menuService.createMenu(V8n.TitleMenu, this.contextKeyService),
      r = () => {
        const s = Vnt(i.getActions()),
          o = this._actionbarWidget.getAction(this._actionbarWidget.viewItems.length - 1);
        this._actionbarWidget.clear(), this._actionbarWidget.push(s, {
          label: !1,
          icon: !0
        }), o && this._actionbarWidget.push([o], {
          label: !1,
          icon: !0
        });
      };
    this._disposables.add(i), this._disposables.add(i.onDidChange(r)), r();
  }
  _fillBody(t) {
    const e = this._editor.getModel();
    if (!e) return;
    const n = this.languageService.createById(e.getLanguageId()),
      i = this.modelService.createModel(this.values.original, n, st.parse(`cpp-diff-peek-view-widget-anysphere://${Mpb()}`), !1, !0, !0),
      r = this.languageService.createById(i.getLanguageId()),
      s = this.modelService.createModel(this.values.new, r, st.parse(`cpp-diff-peek-view-widget-anysphere://${Mpb()}`), !1, !0, !0),
      o = this.editor.getLayoutInfo(),
      a = this.instantiationService.createInstance(RZ, t, {
        stickyScroll: {
          enabled: !1
        },
        readOnly: !0,
        renderSideBySide: !1,
        dimension: {
          width: this._getWidth(o),
          height: t.clientHeight
        }
      }, {
        originalEditor: {
          isSimpleWidget: !0,
          contributions: []
        },
        modifiedEditor: {
          isSimpleWidget: !0,
          contributions: []
        }
      });
    a.setModel({
      original: i,
      modified: s
    }), a.waitForDiff().then(() => {
      a.revealFirstDiff();
    });
    const l = new ResizeObserver(() => {
      const c = this.editor.getLayoutInfo();
      a.layout({
        width: this._getWidth(c),
        height: t.clientHeight
      });
    });
    l.observe(t), this._disposables.add({
      dispose: () => {
        l.disconnect();
      }
    }), this.diffEditor = a;
  }
};
V8n.TitleMenu = new Nt("cpp-diff-peek-view/title"), V8n = Ae([F(4, Ul), F(5, _n), F(6, ia), F(7, wa), F(8, ld), F(9, Dh), F(10, Db), F(11, Dr), F(12, p$)], V8n);
function wbE(t, e, n, i, r) {
  return r.createInstance(V8n, t, e, n, i);
}
ds(), Hm(), E(), Js(), E(), qc();
var azs = class {
  constructor(t, e, n) {
    this.contents = t, this.uri = e, this.versionId = n;
  }
  getValueInRange(t, e) {
    return xbE(this.contents, t);
  }
  getLineMaxColumn(t) {
    return EbE(this.contents, t);
  }
  getPositionAt(t) {
    return CbE(this.contents, t);
  }
  getOffsetAt(t) {
    return TbE(this.contents, t);
  }
  getValue(t, e) {
    return this.contents;
  }
  getValueLength(t, e) {
    return this.contents.length;
  }
  getLineCount() {
    return this.contents.split(`
`).length;
  }
  getVersionId() {
    return this.versionId ?? 0;
  }
};
function CbE(t, e) {
  const n = t.split(`
`);
  let i = 0,
    r = 1;
  for (const s of n) {
    if (i + s.length + 1 > e) return new rr(r, e - i + 1);
    i += s.length + 1, r++;
  }
  return new rr(n.length, n[n.length - 1].length + 1);
}
function TbE(t, e) {
  const n = t.split(`
`);
  let i = 0;
  if (e.lineNumber > n.length || e.lineNumber < 1) return -1;
  for (let r = 0; r < e.lineNumber - 1; r++) i += n[r].length + 1;
  return i += Math.min(e.column - 1, n[e.lineNumber - 1].length), i;
}
function EbE(t, e) {
  if (e < 1) return 0;
  const n = t.split(`
`);
  return e > n.length ? n[n.length - 1].length + 1 : n[e - 1].length + 1;
}
function IbE(t, e) {
  const n = t.split(`
`),
    i = e.startLineNumber - 1,
    r = e.endLineNumberInclusive - 1,
    s = e.startColumn - 1;
  let o = e.endColumn - 1;
  const a = n.slice(i, r + 1);
  return a.length === 0 ? "" : (r >= n.length && (o = void 0), a.length === 1 ? a[0] = a[0].slice(s, o) : (a[0] = a[0].slice(s), a[a.length - 1] = a[a.length - 1].slice(0, o)), a.join(`
`));
}
function xbE(t, e) {
  return IbE(t, {
    startColumn: e.startColumn,
    startLineNumber: e.startLineNumber,
    endColumn: e.endColumn,
    endLineNumberInclusive: e.endLineNumber
  });
}
function C9c(t, e) {
  return new azs(t, e);
}
function AbE(t) {
  const e = t.uri,
    n = t.getValue(),
    i = t.getVersionId();
  return new azs(n, e, i);
}
function RbE(t, e) {
  const n = e.reduce((i, r) => xpb(i, r), t.getValue());
  return new azs(n, t.uri, t.getVersionId() + 1);
}
function PbE(t, e) {
  const n = xpb(t.getValue(), e);
  return new azs(n, t.uri, t.getVersionId() + 1);
}
qc(), Sn(), E();
var MbE = !1,
  DbE = !1,
  CN = MbE ? console.log : () => {},
  Dpb = (t, e) => {
    const n = t.split(e),
      r = n.length.toString().length;
    return n.map((s, o) => `${(o + 1).toString().padStart(r, " ")}: ${s}`).join(e);
  },
  Spt = (t, e, n, i = !1) => {
    const r = t.split(n);
    if (i) {
      const s = r[0];
      s !== void 0 && s === "" && t !== `
` && r.shift();
      const o = r[r.length - 1];
      if (o !== void 0 && o === "" && t !== `
` && r.pop(), r.length === 0) return {
        lineNumber: e,
        column: 1
      };
    }
    return {
      lineNumber: e + r.length - 1,
      column: r[r.length - 1].length + 1
    };
  };
function NbE(t, e, n, i, r = !1) {
  let s = "",
    o = "",
    a,
    l,
    c;
  const u = [],
    d = p => {
      if (c !== void 0) {
        const f = Spt(p, i.startLineNumber, n, r);
        u.push({
          startLineNumber: c.lineNumber,
          startColumn: c.column,
          endLineNumber: f.lineNumber,
          endColumn: f.column
        });
      }
      c = void 0;
    };
  for (const p of e) p.removed ? (c = Spt(s, i.startLineNumber, n, r), a === void 0 && (a = c), l = Spt(s + p.value, i.startLineNumber, n, r)) : d(s), p.added || (s += p.value), p.removed || (o += p.value);
  if (d(s), a === void 0 || l === void 0) throw new Error("firstRemovedPositionInFullBeforeModel or lastRemovedPositionInFullBeforeModel is undefined");
  let h;
  return h = T9c(t, a, l, !0, !0), {
    changesRangeInBeforeFullModel: h,
    selectiveNewText: "",
    addedRangesInNewFullModel: [],
    lineCount: 0,
    deletion: !0,
    deletedRanges: u
  };
}
function Npb(t, e, n, i, r = !1) {
  const s = [];
  if (t.some(T => T.removed) && !t.some(T => T.added)) return NbE(e, t, n, i, r);
  CN("[ian] changes", t);
  let o = "",
    a = "",
    l,
    c,
    u,
    d,
    h,
    p,
    f;
  const g = T => {
    if (l !== void 0) {
      const I = Spt(T, i.startLineNumber, n);
      s.push({
        startLineNumber: l.lineNumber,
        startColumn: l.column,
        endLineNumber: I.lineNumber,
        endColumn: I.column
      });
    }
    l = void 0;
  };
  for (const T of t) {
    if (T.added) {
      l = Spt(a, i.startLineNumber, n, r);
      const I = Spt(o, i.startLineNumber, n, r);
      if (c === void 0) {
        let A = o;
        f !== void 0 && o.endsWith(f) && (A = o.slice(0, -f.length)), c = Spt(A, i.startLineNumber, n, r), p = T.value;
      }
      u = I, d === void 0 && (d = Spt(a, 1, n, r)), h = Spt(a + T.value, 1, n, r);
    } else g(a), T.removed && (f = T.value);
    T.added || (o += T.value), T.removed || (a += T.value);
  }
  g(a);
  const _ = p !== void 0 && p.startsWith(`
`);
  CN("[ian] firstAddedPositionInFullBeforeModel", c), CN("[ian] lastAddedPositionInFullBeforeModel", u), CN("[ian] firstAddedPositionInSubsetAfterModel", d), CN("[ian] lastAddedPositionInSubsetAfterModel", h), CN("[ian] trimStart", _);
  let b = i;
  u !== void 0 && c !== void 0 && (b = T9c(e, c, u, _, !1));
  const y = C9c(a, st.parse(""));
  let S;
  h !== void 0 && d !== void 0 && (S = T9c(y, d, h, _, !0)), CN(`[ian] afterModel value:
` + Dpb(y.getValue(), n)), CN("[ian] afterRange", S);
  const k = S ? y.getValueInRange(S) : "";
  return {
    changesRangeInBeforeFullModel: b,
    selectiveNewText: k,
    addedRangesInNewFullModel: s.map(T => zt.lift(T)),
    lineCount: k.split(n).length,
    deletion: !1
  };
}
function LbE(t, e) {
  return e.column > t.getLineMaxColumn(e.lineNumber) ? e.lineNumber < t.getLineCount() ? new rr(e.lineNumber + 1, 1) : e : new rr(e.lineNumber, 1);
}
function ObE(t, e) {
  return e.column === 1 && e.lineNumber > 1 ? new rr(e.lineNumber - 1, t.getLineMaxColumn(e.lineNumber - 1)) : e;
}
function T9c(t, e, n, i, r) {
  if (e.lineNumber === n.lineNumber && e.column === n.column) return new zt(e.lineNumber, e.column, n.lineNumber, n.column);
  if (e.lineNumber === n.lineNumber) return new zt(e.lineNumber, 1, n.lineNumber, t.getLineMaxColumn(n.lineNumber));
  let s = e;
  if (i && (s = LbE(t, e)), s.lineNumber === n.lineNumber) return new zt(s.lineNumber, 1, n.lineNumber, t.getLineMaxColumn(n.lineNumber));
  let o = n;
  return r && (o = ObE(t, n)), new zt(s.lineNumber, 1, o.lineNumber, t.getLineMaxColumn(o.lineNumber));
}
boe(), LMi(), Fd(), ba(), nu(), rp(), oqt(), lf(), A7t();
var FbE = "cpp-suggestion-red-background",
  E9c = {
    readOnly: !0,
    wordWrap: "off",
    wordWrapOverride1: "off",
    wordWrapOverride2: "off",
    glyphMargin: !1,
    lineDecorationsWidth: 0,
    lineNumbersMinChars: 0,
    lineNumbers: "off",
    folding: !1,
    scrollBeyondLastLine: !1,
    renderLineHighlight: "none",
    renderWhitespace: "none",
    minimap: {
      enabled: !1
    },
    quickSuggestions: !1,
    automaticLayout: !1,
    automaticLayoutIgnoreHeight: !0,
    guides: {
      indentation: !1
    },
    scrollbar: {
      horizontal: void 0,
      vertical: void 0,
      horizontalScrollbarSize: 0,
      verticalScrollbarSize: 0,
      arrowSize: 0,
      verticalSliderSize: 0,
      horizontalSliderSize: 0,
      ignoreVerticalScrolling: !0,
      useShadows: !1,
      alwaysConsumeMouseWheel: !1
    },
    hover: {
      enabled: !1
    }
  };
function I9c() {
  let t = "abcdefghijklmnopqrstuvwxyz",
    e = "";
  for (let n = 0; n < 10; n++) e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}
var Lpb = Dnt("editorCppGhostText", {
    createHTML: t => t
  }),
  K8n;
(t => {
  let e;
  (i => {
    i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
  })(e = t.Type || (t.Type = {})), t.Hidden = {
    type: 0
  };
  class n {
    constructor(r, s) {
      this.editorPosition = r, this.widgetPosition = s, this.type = 1;
    }
  }
  t.Showing = n;
})(K8n || (K8n = {}));