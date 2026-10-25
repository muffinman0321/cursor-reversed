var mIe = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this._instantiationService = n, this._reactiveStorageService = i, this.cppService = r, this._additionalWidgetStore = this._register(new We()), this.deactivated = !1, this._isMouseDown = !1, this.currentlyDisplayingSuggestion = !1, this.changesSinceLastUpdate = !1, this._editor = e, this._register(this._editor.onDidChangeModel(() => {
      this.update();
    })), this._register(this._editor.onDidChangeModelLanguage(() => this.update())), this._register(this._editor.onDidChangeCursorPosition(() => this.update())), this._register(this._editor.onMouseDown(() => {
      this._isMouseDown = !0, this.update();
    })), this._register(this._editor.onMouseUp(() => {
      this._isMouseDown = !1, this.update();
    })), this._widget = new zf(() => this._register(n.createInstance(_fr, this._editor))), this._additionalWidgets = [], this._register(t.onDidChangeContext(s => {
      s.affectsSome(new Set([mn.hasActivelyGeneratingDiff.key])) && mn.hasActivelyGeneratingDiff.getValue(t);
    })), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.reactiveStorageRoot.onChangeEffect({
      deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.hideChatEditTooltip],
      onChange: () => {
        this.update();
      }
    }), this._register(this.cppService.suggestion.event(() => {
      this.refreshAdditionalWidgets(), this.update();
    })), this._register(this.cppService.additionalSuggestion.event(() => {
      this.refreshAdditionalWidgets(), this.update();
    })), this.refreshAdditionalWidgets(), this.update();
  }
  static get(e) {
    return e.getContribution(mIe.ID);
  }
  get cppPeekView() {
    return this._cppPeekView;
  }
  set cppPeekView(e) {
    (this._cppPeekView || !e) && this.disposeCppPeekView(), this._cppPeekView = e;
  }
  disposeCppPeekView() {
    this._cppPeekView && (this._cppPeekView.dispose(), this._cppPeekView = void 0);
  }
  shouldShowHoverAt(e) {
    const t = this._editor.getModel();
    return t ? this._widget.value.ghostTextDecorations.some(n => {
      const i = t.getDecorationRange(n);
      return i && i.intersectRanges(e);
    }) : !1;
  }
  refreshAdditionalWidgets() {
    this._additionalWidgetStore.clear(), this._additionalWidgets = [];
    for (const e of this.cppService.additionalSuggestion.value ?? []) {
      const t = new zf(() => {
        const n = this._additionalWidgetStore.add(this._instantiationService.createInstance(_fr, this._editor));
        return this._additionalWidgetStore.add(n.onClick(i => {})), n;
      });
      this._additionalWidgets.push(t), t.value.update(e, {
        avoidEditorWideRemovals: e !== void 0,
        forceDiffBox: !0
      });
    }
  }
  update() {
    const e = this.cppService.suggestion.value;
    if (this.currentlyDisplayingSuggestion) return;
    const t = this._editor.getPosition();
    if (t !== null && e !== void 0 && e.source !== TC.CursorPrediction) {
      const n = this._editor.getModel()?.getDecorationRange(e.decorationId);
      if (n == null) return;
      (t.lineNumber < e.startingSuggestionRange.startLineNumber || t.lineNumber > n.endLineNumber) && console.log("[Cpp] Bad Case: Cursor is not in the range of the suggestion (not skipping)");
    }
    this.currentlyDisplayingSuggestion = !0;
    try {
      this._widget.value.update(e, {
        changesSinceLastUpdate: this.changesSinceLastUpdate,
        ignoreFocusCheck: e?.ignoreFocusCheck
      });
    } catch (n) {
      console.error("[Cpp] Error updating ghost text", n);
    } finally {
      this.currentlyDisplayingSuggestion = !1, e !== void 0 && (this.changesSinceLastUpdate = !1);
    }
    if (this._additionalWidgets.length > 0) {
      let n;
      if (e !== void 0) {
        const i = this._editor.getModel()?.getDecorationRange(e.decorationId) ?? void 0;
        i && (n = new _t(Math.max(i.startLineNumber - 2, 1), i.startColumn, Math.min(i.endLineNumber + 2, this._editor.getModel()?.getLineCount() ?? 1), i.endColumn));
      }
      for (let i = this._additionalWidgets.length - 1; i >= 0; i--) {
        const r = this.cppService.additionalSuggestion.value?.[i];
        (() => {
          if (n !== void 0 && r !== void 0) {
            const o = this._editor.getModel()?.getDecorationRange(r.decorationId);
            return !o || !n || !n.intersectRanges(o);
          }
          return !0;
        })() ? this._additionalWidgets[i].value.updatePosition(r) : (this._additionalWidgets[i].value.dispose(), this._additionalWidgets.splice(i, 1));
      }
    }
  }
  updatePositions() {
    for (let e = 0; e < this._additionalWidgets.length; e++) this._additionalWidgets[e].value.updatePosition(this.cppService.additionalSuggestion.value?.[e]);
  }
  setChangesSinceLastUpdate(e) {
    this.changesSinceLastUpdate = e;
  }
};
mIe.ID = "editor.contrib.ghosttextController", mIe = re([C(1, Tn), C(2, wt), C(3, Co), C(4, D2)], mIe), vp(mIe.ID, mIe, 3), I(), Cc(), I(), we(), I(), Jt(), we(), gn(), kd(), xo(), wi();
var LDb = 1e4,
  NDb = 600 * 1e3,
  ODb = 1e3;
function uNp(e, t, n, i) {
  const r = new We(),
    s = () => {
      r.dispose(), i();
    };
  let o = !1;
  const a = Ze(t, ze("div.tooltipTopOuter"));
  a.style.display = "flex", a.style.alignItems = "center", a.style.padding = "8px 12px", a.style.backgroundColor = "var(--vscode-sideBar-background)", a.style.borderRadius = "6px", a.style.width = "280px", a.style.justifyContent = "space-between", a.style.boxShadow = "rgba(0, 0, 0, 0.22) 0px 0px 8px 2px", a.style.transition = "transform 0.1s ease, opacity 0.5s ease-out", a.style.gap = "8px", a.style.fontSize = "0.9em", a.style.marginTop = "12px", a.style.paddingRight = "4px", a.style.opacity = "0", nl(() => {
    a.style.opacity = "1";
  }, 10, r);
  let c = !0;
  a.onmouseover = () => {
    c = !1;
  }, a.onmouseleave = () => {
    c = !0;
  }, r.add(pMe(Ii(t), () => {
    c && a.animate([{
      transform: "scale(1)"
    }, {
      transform: "scale(1.03)"
    }, {
      transform: "scale(1)"
    }], {
      duration: 800,
      iterations: 1,
      easing: "ease-in-out"
    });
  }, LDb));
  const l = Ze(a, ze("div.tooltipOuter"));
  l.style.display = "flex", l.style.opacity = "100%", l.style.justifyContent = "center", l.style.flexDirection = "column", l.style.gap = "2px";
  const u = Ze(l, ze("div.tooltipInner")),
    h = Ze(u, ze("div.codicon.codicon-lightbulb"));
  u.textContent = e.header, u.style.fontWeight = "500", u.style.fontSize = "1.1em";
  const p = Ze(l, ze("div.tooltipInner"));
  p.textContent = e.subheader, p.style.opacity = "60%";
  const g = Ze(l, ze("div"));
  g.style.display = "flex", g.style.justifyContent = "flex-end";
  const f = Ze(a, ze("div.tooltipInner"));
  return f.style.color = "var(--vscode-editor-foreground)", f.style.padding = "4px", f.style.cursor = "pointer", f.style.transition = "color 0.3s ease", f.className = "codicon codicon-chevron-right", f.style.transition = "transform 0.1s ease", f.onmouseover = () => {
    f.style.transform = "translateX(4px)";
  }, f.onmouseleave = () => {
    f.style.transform = "translateX(0)";
  }, a.onclick = () => {
    o || (o = !0, n.executeCommand(Yns, {
      tooltipName: e.name
    }), t.style.transition = "transform 0.75s", t.style.transform = "translateX(400%)", r.add(Yt(t, "transitionend", v => {
      v.target === t && v.propertyName === "transform" && nl(() => s(), ODb, r);
    })));
  }, nl(() => s(), NDb, r), r;
}
var RKo = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._editor = e, this.tooltipInfo = t, this._codeEditorService = n, this._commandService = i, this.disposed = !1, this.allowEditorOverflow = !0, this.editor = e, this._domNode = ze("div.tooltipEditorUiWidget"), this._register(uNp(t, this._domNode, this._commandService, () => this.dispose())), this.editor.addOverlayWidget(this), this._editor.layoutOverlayWidget(this);
  }
  getPosition() {
    return {
      preference: 0
    };
  }
  dispose() {
    this.disposed || (super.dispose(), this.editor.removeOverlayWidget(this), this._domNode.remove(), this.disposed = !0);
  }
  getId() {
    return "tooltip.editorUiWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  updateEditor(e) {
    this.editor = e;
    const t = this.editor.getOptions();
    t.get(63) || t.get(96) ? this._domNode.style.display = "none" : this._domNode.style.display = "block";
  }
};
RKo = re([C(2, ic), C(3, Wn)], RKo), wi(), nt();
var FDb = !1,
  BDb = !1,
  $It = class extends Ee {
    constructor(e, t, n) {
      super(), this._instantiationService = t, this._commandService = n, this._editor = e, FDb && this.show("editor", "editor.cmdk", "Inline edits (\u2318 + K)", "Select code and use \u2318 + K to edit it in-place instead of using chat"), BDb && this.show("terminal", "terminal.cmdk", "Inline edits (\u2318 + K)", "Select code and use \u2318 + K to edit it in-place instead of using chat");
    }
    static get(e) {
      return e.getContribution($It.ID);
    }
    show(e, t, n, i) {
      e === "terminal" ? this._commandService.executeCommand("workbench.action.terminal.addTooltip", {
        tooltipInfo: {
          header: n,
          subheader: i,
          name: t
        }
      }) : e === "editor" && this._register(this._instantiationService.createInstance(RKo, this._editor, {
        header: n,
        subheader: i,
        name: t
      }));
    }
  };
$It.ID = "editor.contrib.tooltipUiController", $It = re([C(1, wt), C(2, Wn)], $It), xo(), ni(), kd(), Ye(class extends vt {
  constructor() {
    super({
      id: Kns,
      title: {
        value: "Show Tooltip",
        original: "Show Tooltip"
      },
      f1: !1
    });
  }
  async run(t, n) {
    const {
        location: i,
        name: r,
        header: s,
        subheader: o
      } = n,
      c = t.get(ic).getActiveCodeEditor();
    c && $It.get(c)?.show(i, r, s, o);
  }
}), vp($It.ID, $It, 3), I(), h8n(), I(), I(), I(), I(), I(), yT(), I();
var UDb = new Map();
I(), Nrt(), yT();
function $Db(e) {
  const t = {},
    n = e.split(";");
  for (const i of n) if (i !== "") {
    const [r, s] = i.split(/:([^]+)/);
    t[r.trim()] = s.trim();
  }
  return t;
}
function dNp(e, t) {
  const n = e.getFirstChild();
  if (n && Wet(n)) {
    const i = n.getChildren(),
      r = t.getNodes();
    return r.length && Prt(r[0]) && i.length && i[0] === r[0];
  }
  return !1;
}
function HDb(e, t) {
  return e.__first = t.__first, e.__last = t.__last, e.__size = t.__size, e.__format = t.__format, e.__indent = t.__indent, e.__dir = t.__dir, e;
}
function WDb(e, t) {
  return e.__format = t.__format, e.__style = t.__style, e.__mode = t.__mode, e.__detail = t.__detail, e;
}
function hNp(e) {
  const t = e.getLatest(),
    i = t.constructor.clone(t);
  return i.__parent = t.__parent, i.__next = t.__next, i.__prev = t.__prev, Yc(t) && Yc(i) ? HDb(i, t) : _l(t) && _l(i) ? WDb(i, t) : i;
}
function pNp(e, t, n = t.isSelected()) {
  if (n && !t.isSegmented() && !t.isToken() && (kc(e) || awt(e))) {
    const i = e.anchor.getNode(),
      r = e.focus.getNode(),
      s = t.is(i),
      o = t.is(r);
    if (s || o) {
      const a = e.isBackward(),
        [c, l] = e.getCharacterOffsets(),
        u = i.is(r),
        h = t.is(a ? r : i),
        p = t.is(a ? i : r);
      let g = 0,
        f;
      if (u) g = c > l ? l : c, f = c > l ? c : l;else if (h) g = a ? l : c, f = void 0;else if (p) {
        const v = a ? c : l;
        g = 0, f = v;
      }
      return t.__text = t.__text.slice(g, f), t;
    }
  }
  return t;
}
function bfr(e) {
  const t = new Set();
  for (const i of e.getNodes()) t.add(i.__key);
  const n = kc(e) && e.anchor.type === "element" && e.focus.type === "element" && e.anchor.key === e.focus.key && e.anchor.offset === e.focus.offset;
  return i => n && !_l(i) ? !1 : t.has(i.__key);
}
function GDb(e) {
  const t = e.getStyle(),
    n = $Db(t);
  UDb.set(t, n);
}
I(), yT();
function yfr(e, t) {
  const n = HLn(e.focus, t);
  return Px(n) && !n.isIsolated() || Yc(n) && !n.isInline() && !n.canBeEmpty();
}
function jDb(e, t, n, i) {
  e.modify(t ? "extend" : "move", n, i);
}
function VDb(e) {
  const t = e.anchor.getNode();
  return (sZ(t) ? t : t.getParentOrThrow()).getDirection() === "rtl";
}
function Sfr(e, t, n) {
  const i = VDb(e);
  jDb(e, t, n ? !i : i, "character");
}
function mNp(e) {
  const t = e.anchor,
    n = e.focus,
    s = t.getNode().getTopLevelElementOrThrow().getParentOrThrow();
  let o = s.getFirstDescendant(),
    a = s.getLastDescendant(),
    c = "element",
    l = "element",
    u = 0;
  _l(o) ? c = "text" : !Yc(o) && o !== null && (o = o.getParentOrThrow()), _l(a) ? (l = "text", u = a.getTextContentSize()) : Yc(a) ? u = a.getChildrenSize() : a !== null && (a = a.getParentOrThrow(), u = a.getChildrenSize()), o && a && (t.set(o.getKey(), 0, c), n.set(a.getKey(), u, l));
}
yT();
function qDb(e, t, ...n) {
  if (!e) throw new Error(t);
}
function FHn(e, t) {
  return e !== null ? Object.getPrototypeOf(e).constructor.name === t.name : !1;
}
function MKo(e, ...t) {
  t.forEach(n => {
    if (typeof n == "string") {
      const i = n.split(" ").filter(r => r !== "");
      e.classList.add(...i);
    }
  });
}
function gNp(e, ...t) {
  t.forEach(n => {
    typeof n == "string" && e.classList.remove(...n.split(" "));
  });
}
function zDb(e, t) {
  let n = e;
  for (; n != null;) {
    if (n instanceof t) return n;
    n = n.getParent();
  }
  return null;
}
function DKo(e) {
  const t = JHe(e, n => Yc(n) && !n.isInline());
  return Yc(t) || qDb(!1, "Expected node %s to have closest block element node.", e.__key), t;
}
function JHe(e, t) {
  let n = e;
  for (; n !== Qp() && n != null;) {
    if (t(n)) return n;
    n = n.getParent();
  }
  return null;
}
function tSe(...e) {
  return () => {
    e.forEach(t => t());
  };
}
function KDb(e) {
  const t = dl();
  if (kc(t)) {
    const {
        focus: n
      } = t,
      i = n.getNode(),
      r = n.offset;
    if (fte(i)) {
      const s = i.getChildAtIndex(r);
      s == null ? i.append(e) : s.insertBefore(e), e.selectNext();
    } else {
      let s, o;
      _l(i) ? (s = i.getParentOrThrow(), o = i.getIndexWithinParent(), r > 0 && (o += 1, i.splitText(r))) : (s = i, o = r);
      const [, a] = $6u(s, o);
      a.insertBefore(e), a.selectStart();
    }
  } else {
    if (mte(t) || awt(t)) {
      const i = t.getNodes();
      i[i.length - 1].getTopLevelElementOrThrow().insertAfter(e);
    } else Qp().append(e);
    const n = Lx();
    e.insertAfter(n), n.select();
  }
  return e.getLatest();
}
function HIt(e) {
  return e.nodeType === 1;
}
yT();
var kfr = 0,
  wfr = 1,
  Cfr = 2,
  gIe = 0,
  YDb = 1,
  fNp = 2,
  XDb = 3,
  ZDb = 4;
function QDb(e, t, n) {
  const i = e._nodeMap,
    r = [];
  for (const s of t) {
    const o = i.get(s);
    o !== void 0 && r.push(o);
  }
  for (const [s, o] of n) {
    if (!o) continue;
    const a = i.get(s);
    a !== void 0 && !sZ(a) && r.push(a);
  }
  return r;
}
function JDb(e, t, n, i, r) {
  if (e === null || n.size === 0 && i.size === 0 && !r) return gIe;
  const s = t._selection,
    o = e._selection;
  if (r) return YDb;
  if (!kc(s) || !kc(o) || !o.isCollapsed() || !s.isCollapsed()) return gIe;
  const a = QDb(t, n, i);
  if (a.length === 0) return gIe;
  if (a.length > 1) {
    const y = t._nodeMap,
      w = y.get(s.anchor.key),
      E = y.get(o.anchor.key);
    return w && E && !e._nodeMap.has(w.__key) && _l(w) && w.__text.length === 1 && s.anchor.offset === 1 ? fNp : gIe;
  }
  const c = a[0],
    l = e._nodeMap.get(c.__key);
  if (!_l(l) || !_l(c) || l.__mode !== c.__mode) return gIe;
  const u = l.__text,
    h = c.__text;
  if (u === h) return gIe;
  const p = s.anchor,
    g = o.anchor;
  if (p.key !== g.key || p.type !== "text") return gIe;
  const f = p.offset,
    v = g.offset,
    b = h.length - u.length;
  return b === 1 && v === f - 1 ? fNp : b === -1 && v === f + 1 ? XDb : b === -1 && v === f ? ZDb : gIe;
}
function ePb(e, t, n) {
  const i = t._nodeMap.get(e),
    r = n._nodeMap.get(e),
    s = t._selection,
    o = n._selection;
  let a = !1;
  return kc(s) && kc(o) && (a = s.anchor.type === "element" && s.focus.type === "element" && o.anchor.type === "text" && o.focus.type === "text"), !a && _l(i) && _l(r) ? i.__type === r.__type && i.__text === r.__text && i.__mode === r.__mode && i.__detail === r.__detail && i.__style === r.__style && i.__format === r.__format && i.__parent === r.__parent : !1;
}
function vNp(e, t) {
  let n = Date.now(),
    i = gIe;
  return (r, s, o, a, c, l) => {
    const u = Date.now();
    if (l.has("historic")) return i = gIe, n = u, Cfr;
    const h = JDb(r, s, a, c, e.isComposing()),
      p = (() => {
        const g = o === null || o.editor === e,
          f = l.has("history-push");
        if (!f && g && l.has("history-merge")) return kfr;
        if (r === null) return wfr;
        const b = s._selection;
        if (!(a.size > 0 || c.size > 0)) return b !== null ? kfr : Cfr;
        if (f === !1 && h !== gIe && h === i && u < n + t && g) return kfr;
        if (a.size === 1) {
          const w = Array.from(a)[0];
          if (ePb(w, r, s)) return kfr;
        }
        return wfr;
      })();
    return n = u, i = h, p;
  };
}
function Tfr(e, t) {
  const n = t.redoStack,
    i = t.undoStack;
  if (n.length !== 0) {
    const r = t.current;
    r !== null && (i.push(r), e.dispatchCommand(_wt, !0));
    const s = n.pop();
    n.length === 0 && e.dispatchCommand(vwt, !1), t.current = s || null, s && e.setEditorState(s.editorState, {
      tag: "historic"
    });
  }
}
function Efr(e, t) {
  const n = t.redoStack,
    i = t.undoStack;
  if (i.length !== 0) {
    const s = t.current,
      o = i.pop();
    s !== null && (n.push(s), e.dispatchCommand(vwt, !0)), i.length === 0 && e.dispatchCommand(_wt, !1), t.current = o || null, o && e.setEditorState(o.editorState, {
      tag: "historic"
    });
  }
}
function Ifr(e) {
  e.undoStack = [], e.redoStack = [], e.current = null;
}
function tPb(e, t, n) {
  const i = vNp(e, n),
    r = ({
      editorState: a,
      prevEditorState: c,
      dirtyLeaves: l,
      dirtyElements: u,
      tags: h
    }) => {
      if (h.has("composer-autocomplete-ghost")) return;
      const p = t.current,
        g = t.redoStack,
        f = t.undoStack,
        v = p === null ? null : p.editorState;
      if (p !== null && a === v) return;
      const b = i(c, a, p, l, u, h);
      if (b === wfr) g.length !== 0 && (t.redoStack = [], e.dispatchCommand(vwt, !1)), p !== null && (f.push({
        ...p
      }), e.dispatchCommand(_wt, !0));else if (b === Cfr) return;
      t.current = {
        editor: e,
        editorState: a
      };
    },
    s = tSe(e.registerCommand(Ket, () => (Efr(e, t), !0), Bf), e.registerCommand(Yet, () => (Tfr(e, t), !0), Bf), e.registerCommand(XZs, () => (Ifr(t), !1), Bf), e.registerCommand(bWi, () => (Ifr(t), e.dispatchCommand(vwt, !1), e.dispatchCommand(_wt, !1), !0), Bf), e.registerUpdateListener(r)),
    o = e.registerUpdateListener(r);
  return () => {
    s(), o();
  };
}
function nPb(e, t, n, i, r, s) {
  const o = vNp(e, n),
    a = ({
      editorState: u,
      prevEditorState: h,
      dirtyLeaves: p,
      dirtyElements: g,
      tags: f
    }) => {
      if (f.has("composer-autocomplete-ghost")) return;
      const v = t.current,
        b = t.redoStack,
        y = t.undoStack,
        w = v === null ? null : v.editorState;
      if (v !== null && u === w) return;
      const E = o(h, u, v, p, g, f);
      if (E === wfr) b.length !== 0 && (t.redoStack = [], e.dispatchCommand(vwt, !1)), v !== null && (y.push({
        ...v
      }), e.dispatchCommand(_wt, !0), s({
        historyState: t,
        undo: x => Efr(x, t),
        redo: x => Tfr(x, t)
      }));else if (E === Cfr) return;
      t.current = {
        editor: e,
        editorState: u
      };
    },
    c = tSe(e.registerCommand(Ket, () => (i(), !0), Bf), e.registerCommand(Yet, () => (r(), !0), Bf), e.registerCommand(XZs, () => (Ifr(t), !1), Bf), e.registerCommand(bWi, () => (Ifr(t), e.dispatchCommand(vwt, !1), e.dispatchCommand(_wt, !1), !0), Bf), e.registerUpdateListener(a)),
    l = e.registerUpdateListener(a);
  return () => {
    c(), l();
  };
}
function _Np() {
  return {
    current: null,
    redoStack: [],
    undoStack: []
  };
}
xo(), we(), Cc(), kd(), Mbe(), MN(), wd(), I(), Jt(), we(), zlr(), kd(), wd(), wi(), dn(), nt(), ao(), aZ(), ryn(), $i(), I(), Ve(), _0(), X$e(), I(), Ve(), Ve(), Ve(), qn(), Ui(), Qt(), xD(), ho(), Kg(), qEe();
var iPb = Et("<div>");
function bNp(e) {
  const t = !Di;
  return [{
    id: "edit_selection",
    label: "Edit Selection",
    shortcut: "\u23CE"
  }, {
    id: "quick_question",
    label: "Quick Question",
    shortcut: `${t ? "Alt+" : "\u2325"}\u23CE`
  }, {
    id: "send_to_chat",
    label: "Send to Chat",
    shortcut: e ?? `${t ? "Ctrl+" : "\u2318"}L`
  }];
}
var rPb = (e, t, n, i, r) => {
    const s = n.workspaceContextService;
    let o = "";
    if (s) {
      const l = Ae.revive(e.uri),
        u = s.getWorkspaceFolder(l);
      u && (o = VO(u.uri, l) ?? "");
    }
    const a = n.workspaceContextService.resolveRelativePath(o),
      c = () => {
        n.openerService.open(a, {
          openToSide: !1,
          editorOptions: {
            revealIfVisible: !0,
            revealIfOpened: !0,
            source: SR.USER
          },
          fromUserGesture: !0
        });
      };
    return {
      title: _o(a),
      subTitle: o,
      icon: (() => {
        var l = iPb();
        return l.style.setProperty("padding-left", "2px"), Fe(l, _e(Epe, {
          get fileName() {
            return a.fsPath;
          },
          get workspaceContextService() {
            return n.workspaceContextService;
          },
          get modelService() {
            return n.modelService;
          },
          get languageService() {
            return n.languageService;
          }
        })), l;
      })(),
      onRemove: i !== void 0 ? () => {
        i(t());
      } : void 0,
      onTitleClick() {
        c();
      },
      ...(r || {})
    };
  },
  yNp = e => {
    let t;
    return e ? t = e.activeEditorPane : t = xr().editorService.activeEditorPane, t === void 0 ? !1 : !!zv(t);
  },
  SNp = e => {
    const t = e.activeEditorPane;
    if (t === void 0) return;
    const n = zv(t);
    if (n === void 0) return;
    const i = n.getActiveCell();
    i !== void 0 && n.executeNotebookCells([i]);
  },
  sPb = {
    edit_selection: "Edit selected code",
    quick_question: "Ask quick question",
    send_to_chat: "Send to chat"
  };
function wvC(e) {
  return e;
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), zlr(), I(), Ve(), Ve(), Ve(), Ve(), ti(), Lr(), Ui(), ho(), SH();
var oPb = Et("<div>Context shown to model"),
  kNp = Et("<div>"),
  aPb = Et("<div><span></span><br><br>"),
  cPb = Et("<div>NONE<br>");
function lPb(e) {
  const t = xr(),
    n = He(() => e.contextSessionUuid ? t.aiContextSessionService.getReactiveReadonlyContextSession(e.contextSessionUuid) : null),
    [i, r] = $t({});
  return sn(() => {
    (async () => {
      const o = n();
      if (!o) return;
      const a = {};
      for (const c of o.intents) {
        if (c.intent.intent.case !== "codeSelection" && c.intent.intent.case !== "file") continue;
        const l = c.intent.intent,
          u = t.workspaceContextService.resolveRelativePath(l.value.relativeWorkspacePath),
          h = await t.textModelService.createModelReference(u);
        let p;
        if (l.case === "file") p = h.object.textEditorModel;else {
          const w = h.object.textEditorModel.getLanguageId(),
            E = t.languageService.createById(w);
          p = t.modelService.createModel(l.value.text.split(`
`).slice(1, -1).join(`
`), E, void 0, !1, !0, !0);
        }
        const f = new So().token,
          b = (await t.outlineService.getOrCreate(p, f)).getTopLevelSymbols();
        let y;
        l.case === "file" ? y = `@${_o(u)}` : y = `@${b[0].name}`, a[y] = [];
        for (const w of c.items.filter(E => E.status?.shownToTheModel === !0)) {
          const E = w.item.item.value;
          b.forEach(x => {
            E.chunkContents.includes(x.name) && !a[y].includes(x.name) && a[y].push(x.name);
          });
        }
        l.case !== "file" && p.dispose(), h.dispose();
      }
      r(a);
    })().catch(o => console.error(o));
  }), _e(V8, {
    get style() {
      return {
        width: "400px",
        "background-color": "var(--vscode-editor-background)",
        border: "1px solid var(--vscode-commandCenter-activeBorder)",
        position: "absolute",
        left: `${e.leftOffset + 15}px`,
        bottom: `${e.contentHeight + 40}px`,
        "z-index": 1000002,
        height: `${Object.entries(i()).length * 40 + Object.entries(i()).flatMap(s => s[1]).length * 25 + 40}px`,
        "max-height": `${e.containerHeight - 100}px`,
        "min-height": "300px"
      };
    },
    get children() {
      return [(() => {
        var s = oPb();
        return s.style.setProperty("width", "392px"), s.style.setProperty("padding", "2px 4px 2px 4px"), s.style.setProperty("border-bottom", "1px solid var(--vscode-commandCenter-activeBorder)"), s.style.setProperty("font-size", "0.8em"), s;
      })(), (() => {
        var s = kNp();
        return s.style.setProperty("padding", "8px"), Fe(s, _e(Nm, {
          get each() {
            return Object.entries(i());
          },
          children: ([o, a]) => (() => {
            var c = aPb(),
              l = c.firstChild,
              u = l.nextSibling,
              h = u.nextSibling;
            return l.style.setProperty("padding", "2px"), l.style.setProperty("padding-left", "4px"), l.style.setProperty("padding-right", "4px"), l.style.setProperty("border-radius", "4px"), l.style.setProperty("background-color", "rgba(24, 119, 232, 0.2)"), Fe(l, o), Fe(c, _e(Nm, {
              each: a,
              children: p => (() => {
                var g = kNp();
                return Fe(g, p), g;
              })()
            }), h), Fe(c, (() => {
              var p = Wr(() => a.length === 0);
              return () => p() && cPb();
            })(), h), c;
          })()
        })), s;
      })()];
    }
  });
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Ar(), Tg(), ho(), Jw(), bL(), I(), Ve(), Hf(), ti(), Si(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), ho(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Jt(), BU(), Ff(), NE();
var uPb = Et("<span>");
function wNp(e) {
  let t, n;
  const i = (s, o = []) => {
      let a = 0,
        c = 0;
      return s.replace(/\r\n|\r|\n/g, (l, u) => {
        c = l === `\r
` ? -1 : 0, u += a;
        for (const h of o) h.end <= u || (h.start >= u && (h.start += c), h.end >= u && (h.end += c));
        return a += c, "\u23CE";
      });
    },
    r = () => {
      if (!t) return;
      const s = e.escapeNewLines ? i(e.text, e.highlights) : e.text,
        o = e.highlights || [],
        a = [];
      let c = 0;
      for (const l of o) {
        if (l.end === l.start) continue;
        if (c < l.start) {
          const p = s.substring(c, l.start);
          e.supportIcons ? a.push(...bS(p)) : a.push(p), c = l.start;
        }
        const u = s.substring(c, l.end),
          h = ze("span.highlight", void 0, ...(e.supportIcons ? bS(u) : [u]));
        a.push(h), c = l.end;
      }
      if (c < s.length) {
        const l = s.substring(c);
        e.supportIcons ? a.push(...bS(l)) : a.push(l);
      }
      Cp(t, ...a);
    };
  return sn(() => {
    if (r(), e.hoverDelegate?.showNativeHover) t && (t.title = e.title || "");else if (e.title) {
      const s = e.hoverDelegate || dh("mouse");
      n?.dispose(), n = tF().setupManagedHover(s, t, e.title);
    }
  }), Rn(() => {
    n?.dispose();
  }), (() => {
    var s = uPb(),
      o = t;
    return typeof o == "function" ? ou(o, s) : t = s, Dn(a => {
      var c = ["monaco-highlighted-label", e.class].join(" "),
        l = {
          ...e.style
        };
      return c !== a.e && Ki(s, a.e = c), a.t = Oa(s, l, a.t), a;
    }, {
      e: void 0,
      t: void 0
    }), s;
  })();
}
SH(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), JZ(), we(), SH();
var dPb = Et("<div>"),
  xfr = To(null),
  CNp = To(-1),
  sot = e => {
    const t = Ug(),
      [n, i] = $t(t.get(xfr));
    Rn(t.sub(xfr, () => i(t.get(xfr))));
    const [r, s] = $t(null),
      o = () => {
        const c = r()?.getBoundingClientRect()?.height ?? 0;
        c !== t.get(CNp) && (t.set(CNp, c), t.set(xfr, c));
      };
    return sn(() => {
      if (e.useResizeObserver) {
        const a = r();
        if (a) {
          let c = !1;
          const l = new on(),
            u = () => {
              c || (l.value = BF(() => {
                c || o();
              }));
            },
            h = new ResizeObserver(() => {
              u();
            });
          h.observe(a), yr(() => o()), u(), Rn(() => {
            c = !0, h.disconnect(), l.dispose();
          });
        }
      } else {
        const a = e.remeasureTrigger,
          c = setTimeout(o);
        Rn(() => {
          clearTimeout(c);
        });
      }
    }), (() => {
      var a = dPb();
      return Fe(a, _e(V8, Fk(e, {
        get style() {
          return {
            height: "100%",
            ...e.style,
            ...e.containerStyle
          };
        },
        get setScrollableRef() {
          return e.setScrollableRef;
        },
        get children() {
          return e.children(s);
        }
      }))), Dn(c => Oa(a, {
        height: e.maxHeight !== void 0 ? n() === null ? void 0 : Math.min(e.maxHeight, n()) + "px" : "100%",
        "max-height": e.maxHeight !== void 0 ? e.maxHeight + "px" : void 0,
        overflow: "hidden",
        ...e.style
      }, c)), a;
    })();
  };
I(), ti(), ho();
function TNp(e, t, n, i, r = {}) {
  const s = xr(),
    o = () => {
      const a = t();
      if (!a) return;
      const c = n();
      if (/\s/.test(c)) {
        s.composerLogService.error("useAutoVerticalScroll: id contains a space", c);
        return;
      }
      if (c === "") return;
      const l = a.querySelector(`#${c}`);
      if (!l) return;
      const u = a.getBoundingClientRect(),
        p = l.getBoundingClientRect().top - u.top + e.getCurrentScrollPosition().scrollTop,
        {
          paddingToEdge: g = 0,
          paddingToTopEdge: f = g,
          paddingToBottomEdge: v = g
        } = r,
        {
          scrollTop: b
        } = e.getCurrentScrollPosition(),
        {
          height: y,
          scrollHeight: w
        } = e.getScrollDimensions();
      if (y === 0) return;
      const E = p + l.offsetHeight;
      let x = b;
      p < b ? x = Math.max(0, p - f) : E > b + y && (x = Math.min(w - y, E - y + v)), x !== b && (e.setScrollPositionNow({
        scrollTop: x
      }), r.onScroll?.());
    };
  return sn(xv(i, () => {
    const a = () => o();
    let c;
    r.shouldRunInNextTick ? c = setTimeout(a, 0) : a(), Rn(() => {
      c && clearTimeout(c);
    });
  })), o;
}
I(), Ve(), Ve(), s8n();
function hPb(e) {
  const {
    class: t,
    style: n,
    children: i,
    ...r
  } = e;
  return _e(r8n, Fk(r, {
    get position() {
      return e.position;
    },
    get close() {
      return e.close;
    },
    get width() {
      return e.width ?? 240;
    },
    animationType: "fade",
    shouldAutoFocus: !0,
    class: `typeahead-popover mentions-menu${t ? ` ${t}` : ""}`,
    get style() {
      return {
        background: "transparent",
        border: "none",
        padding: "0px",
        "box-shadow": "0 0 8px 2px color-mix(in srgb, var(--vscode-widget-shadow) 30%, transparent)",
        "border-radius": "6px",
        ...(typeof n == "object" ? n : {})
      };
    },
    children: i
  }));
}
I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ar(), qEe();
var pPb = Et("<span>"),
  mPb = Et('<div class="w-3 h-3 border border-border rounded-xs flex items-center justify-center box-border relative">'),
  gPb = e => (() => {
    var t = mPb();
    return t.addEventListener("click", n => {
      e.onClick && !e.disabled && e.onClick(n);
    }), t.style.setProperty("border-width", "1px"), t.style.setProperty("flex-shrink", "0"), Fe(t, _e(Dt, {
      get when() {
        return e.checked;
      },
      get children() {
        var n = pPb();
        return Dn(i => {
          var r = `${Ft.asClassName(e.codicon ?? Oe.checkTwo)} before:!text-[8px] !flex items-center justify-center ${e.codicon ? "!mr-0" : "!mr-0.5"}`,
            s = e.checked ? "var(--vscode-button-foreground)" : "var(--vscode-editor-inactiveSelectionBackground)";
          return r !== i.e && Ki(n, i.e = r), s !== i.t && ((i.t = s) != null ? n.style.setProperty("color", s) : n.style.removeProperty("color")), i;
        }, {
          e: void 0,
          t: void 0
        }), n;
      }
    }), null), Fe(t, _e(Dt, {
      get when() {
        return e.showWarningBadge;
      },
      get children() {
        return _e(r6o, {
          get color() {
            return e.warningBadgeColor || "var(--vscode-activityWarningBadge-background)";
          },
          style: {
            transform: "translateX(3px)"
          }
        });
      }
    }), null), Dn(n => {
      var i = !!e.disabled,
        r = !e.disabled,
        s = e.checked ? e.customBgColor ?? "var(--vscode-button-background)" : "transparent",
        o = e.checked ? void 0 : "solid",
        a = e.checked ? e.customBorderColor ?? "var(--vscode-button-background)" : "color-mix(in srgb, var(--vscode-checkbox-selectBorder) 30%, transparent)",
        c = e.disabled ? .3 : 1;
      return i !== n.e && t.classList.toggle("cursor-not-allowed", n.e = i), r !== n.t && t.classList.toggle("cursor-pointer", n.t = r), s !== n.a && ((n.a = s) != null ? t.style.setProperty("background-color", s) : t.style.removeProperty("background-color")), o !== n.o && ((n.o = o) != null ? t.style.setProperty("border-style", o) : t.style.removeProperty("border-style")), a !== n.i && ((n.i = a) != null ? t.style.setProperty("border-color", a) : t.style.removeProperty("border-color")), c !== n.n && ((n.n = c) != null ? t.style.setProperty("opacity", c) : t.style.removeProperty("opacity")), n;
    }, {
      e: void 0,
      t: void 0,
      a: void 0,
      o: void 0,
      i: void 0,
      n: void 0
    }), t;
  })(),
  fPb = Et('<div class="composer-unified-context-menu-divider h-px w-full bg-[var(--vscode-commandCenter-inactiveBorder)] opacity-80">'),
  vPb = Et('<div class="flex items-center justify-center px-1.5"><span class="text-dropdown-foreground opacity-40 text-[12px]">'),
  BHn = Et("<div>"),
  nSe = Et("<span>"),
  _Pb = Et('<span class="max-w-[80px] min-w-0 overflow-hidden text-ellipsis whitespace-nowrap h-[18px] flex items-center">'),
  bPb = Et('<div class="flex gap-1 shrink-0">'),
  yPb = Et('<div><div class="flex justify-between min-w-0 w-full gap-1.5 items-start"><div class="flex flex-col min-w-0 w-full"><div><div></div></div></div><div>'),
  SPb = Et('<span class="flex-1 max-w-full">'),
  kPb = Et('<div class="text-dropdown-foreground text-[11px] opacity-40 px-1.5 py-0.5 leading-[15px]">'),
  wPb = Et('<div class="flex flex-col gap-0.5"><div class="flex flex-col gap-0.5">'),
  CPb = Et("<div><input>"),
  TPb = Et("<div tabindex=0>"),
  EPb = Et('<div class="flex flex-col gap-1 p-0.5">');
function PKo(e) {
  if (typeof e == "function" || !e || typeof e != "object" || !("id" in e) || Object.prototype.hasOwnProperty.call(e, "id") === !1 || typeof e.id != "string") return !1;
  for (const t in e) if (t !== "id") return !1;
  return Ft.isThemeIcon(e);
}
function LKo(e) {
  let t = e;
  return !/^[A-Za-z]/.test(t) && t.length > 0 && (t = "id_" + t), t = t.replace(/[^A-Za-z0-9\-_:]/g, "_"), t;
}