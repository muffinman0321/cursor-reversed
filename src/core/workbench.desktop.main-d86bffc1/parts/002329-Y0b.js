function Y0b() {
  if (nqo !== void 0) return nqo;
  const e = new kUc();
  return nqo = e, HUg(e), $h.on(yUc, (t, n) => {
    n === void 0 || typeof n.suspendTime != "number" || typeof n.resumeTime != "number" || e.recordRange(n.suspendTime, n.resumeTime, "powerMonitor");
  }), e;
}
var ZRp = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  QRp = e => {
    throw TypeError(e);
  },
  X0b = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && QRp("Object expected");
      var i, r;
      n && (i = t[ZRp("asyncDispose")]), i === void 0 && (i = t[ZRp("dispose")], n && (r = i)), typeof i != "function" && QRp("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  Z0b = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  };
function Q0b() {
  try {
    const t = WT().enabled ? WT().replaysSessionSampleRate : 0;
    XRp({
      ...PUg(),
      replaysSessionSampleRate: t,
      integrations: [qOt(), jRp(), Rmt(), KVo(), Mmt()],
      beforeSend(n) {
        return K0b(n) ? n : null;
      }
    }), zfn("client.version", sw.version), WT().sentry = jAp, J0b().catch(n => {
      console.error("Error with running profiler until exit", n);
    });
  } catch (e) {
    console.error("Failed to initialize tracing in renderer process", e);
  }
}
async function J0b() {
  let e = !0;
  X2.on("beforeExit", () => {
    e = !1;
  });
  const t = Gu()?.getOptions();
  if (t !== void 0) for (; e;) {
    var n = [];
    try {
      const s = WT().profilesSampleRate;
      if (s === void 0 || s <= 0 || Math.random() >= s) {
        await new Promise(a => {
          setTimeout(a, 1e4);
        });
        continue;
      }
      t.profilesSampleRate = 1;
      const o = X0b(n, GT("continuousBackgroundSpanForProfiling", 1));
      t.profilesSampleRate = 0, await new Promise(a => {
        setTimeout(a, 1e4);
      });
    } catch (s) {
      var i = s,
        r = !0;
    } finally {
      Z0b(n, i, r);
    }
  }
}
Q0b();
try {
  Y0b();
} catch (e) {
  Jm(e);
}
var e1b = new CI(),
  t1b = () => {
    let e;
    const t = () => {
      try {
        const n = {
            ...X2.getHeapStatistics()
          },
          i = performance.memory;
        let r = 0;
        if (i !== void 0) {
          const {
            totalJSHeapSize: s,
            usedJSHeapSize: o,
            jsHeapSizeLimit: a
          } = i;
          s !== void 0 && (n.totalJSHeapSize = s), o !== void 0 && (n.usedJSHeapSize = o), a !== void 0 && (n.jsHeapSizeLimit = a), o !== void 0 && a !== void 0 && a > 0 && (r = 100 * (o / a));
        }
        if (e !== void 0 && r < 50 && Date.now() - e < 15e4) return;
        nue({
          category: "memoryUsage",
          level: "info",
          message: `memory usage: ${r.toFixed(2)}%`,
          data: n
        }), e = Date.now();
      } catch (n) {
        console.error("Failed to add memory breadcrumb", n);
      }
    };
    e1b.cancelAndSet(t, 3e4, rn);
  };
t1b(), I(), I(), _Ye(), KP(), I(), Si(), I(), Jt(), Si(), Hr(), Cc(), kd(), Sse(), wd(), ut(), ni(), Sn(), dn(), OSn();
var n1b = class extends vt {
    constructor() {
      super({
        id: "diffEditor.toggleCollapseUnchangedRegions",
        title: De(204, "Toggle Collapse Unchanged Regions"),
        icon: Oe.map,
        toggled: he.has("config.diffEditor.hideUnchangedRegions.enabled"),
        precondition: he.has("isInDiffEditor"),
        menu: {
          when: he.has("isInDiffEditor"),
          id: Le.EditorTitle,
          order: 22,
          group: "navigation"
        }
      });
    }
    run(e, ...t) {
      const n = e.get(qt),
        i = !n.getValue("diffEditor.hideUnchangedRegions.enabled");
      n.updateValue("diffEditor.hideUnchangedRegions.enabled", i);
    }
  },
  JRp = class extends vt {
    constructor() {
      super({
        id: "diffEditor.toggleShowMovedCodeBlocks",
        title: De(205, "Toggle Show Moved Code Blocks"),
        precondition: he.has("isInDiffEditor")
      });
    }
    run(e, ...t) {
      const n = e.get(qt),
        i = !n.getValue("diffEditor.experimental.showMoves");
      n.updateValue("diffEditor.experimental.showMoves", i);
    }
  },
  eMp = class extends vt {
    constructor() {
      super({
        id: "diffEditor.toggleUseInlineViewWhenSpaceIsLimited",
        title: De(206, "Toggle Use Inline View When Space Is Limited"),
        precondition: he.has("isInDiffEditor")
      });
    }
    run(e, ...t) {
      const n = e.get(qt),
        i = !n.getValue("diffEditor.useInlineViewWhenSpaceIsLimited");
      n.updateValue("diffEditor.useInlineViewWhenSpaceIsLimited", i);
    }
  },
  X$n = De(207, "Diff Editor"),
  i1b = class extends bx {
    constructor() {
      super({
        id: "diffEditor.switchSide",
        title: De(208, "Switch Side"),
        icon: Oe.arrowSwap,
        precondition: he.has("isInDiffEditor"),
        f1: !0,
        category: X$n
      });
    }
    runEditorCommand(e, t, n) {
      const i = _Qt(e);
      if (i instanceof hN) {
        if (n && n.dryRun) return {
          destinationSelection: i.mapToOtherSide().destinationSelection
        };
        i.switchSide();
      }
    }
  },
  r1b = class extends bx {
    constructor() {
      super({
        id: "diffEditor.exitCompareMove",
        title: De(209, "Exit Compare Move"),
        icon: Oe.close,
        precondition: mn.comparingMovedCode,
        f1: !1,
        category: X$n,
        keybinding: {
          weight: 1e4,
          primary: ve.Escape
        }
      });
    }
    runEditorCommand(e, t, ...n) {
      const i = _Qt(e);
      i instanceof hN && i.exitCompareMove();
    }
  },
  s1b = class extends bx {
    constructor() {
      super({
        id: "diffEditor.collapseAllUnchangedRegions",
        title: De(210, "Collapse All Unchanged Regions"),
        icon: Oe.fold,
        precondition: he.has("isInDiffEditor"),
        f1: !0,
        category: X$n
      });
    }
    runEditorCommand(e, t, ...n) {
      const i = _Qt(e);
      i instanceof hN && i.collapseAllUnchangedRegions();
    }
  },
  o1b = class extends bx {
    constructor() {
      super({
        id: "diffEditor.showAllUnchangedRegions",
        title: De(211, "Show All Unchanged Regions"),
        icon: Oe.unfold,
        precondition: he.has("isInDiffEditor"),
        f1: !0,
        category: X$n
      });
    }
    runEditorCommand(e, t, ...n) {
      const i = _Qt(e);
      i instanceof hN && i.showAllUnchangedRegions();
    }
  },
  iqo = class extends vt {
    constructor() {
      super({
        id: "diffEditor.revert",
        title: De(212, "Revert"),
        f1: !1,
        category: X$n
      });
    }
    run(e, t) {
      const n = a1b(e, t.originalUri, t.modifiedUri);
      n instanceof hN && n.revertRangeMappings(t.mapping.innerChanges ?? []);
    }
  },
  tMp = De(213, "Accessible Diff Viewer"),
  nMp = class RZm extends vt {
    constructor() {
      super({
        id: RZm.id,
        title: De(214, "Go to Next Difference"),
        category: tMp,
        precondition: he.has("isInDiffEditor"),
        keybinding: {
          primary: ve.F7,
          weight: 100
        },
        f1: !0
      });
    }
    run(t) {
      _Qt(t)?.accessibleDiffViewerNext();
    }
  };
nMp.id = "editor.action.accessibleDiffViewer.next";
var pgr = nMp,
  iMp = class MZm extends vt {
    constructor() {
      super({
        id: MZm.id,
        title: De(215, "Go to Previous Difference"),
        category: tMp,
        precondition: he.has("isInDiffEditor"),
        keybinding: {
          primary: Me.Shift | ve.F7,
          weight: 100
        },
        f1: !0
      });
    }
    run(t) {
      _Qt(t)?.accessibleDiffViewerPrev();
    }
  };
iMp.id = "editor.action.accessibleDiffViewer.prev";
var rqo = iMp;
function a1b(e, t, n) {
  return e.get(ic).listDiffEditors().find(s => {
    const o = s.getModifiedEditor(),
      a = s.getOriginalEditor();
    return o && o.getModel()?.uri.toString() === n.toString() && a && a.getModel()?.uri.toString() === t.toString();
  }) || null;
}
function _Qt(e) {
  const n = e.get(ic).listDiffEditors(),
    i = mS();
  if (i) {
    for (const r of n) if (r.getContainerDomNode().contains(i)) return r;
  }
  return null;
}
function c1b(e, t) {
  if (!t.getOption(63)) return null;
  const n = e.get(ic);
  for (const i of n.listDiffEditors()) {
    const r = i.getOriginalEditor(),
      s = i.getModifiedEditor();
    if (r === t || s === t) return i;
  }
  return null;
}
wd(), ut(), ni(), wi(), dn(), OSn(), Ye(n1b), Ye(JRp), Ye(eMp), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: new eMp().desc.id,
    title: k(238, null),
    toggled: he.has("config.diffEditor.useInlineViewWhenSpaceIsLimited"),
    precondition: he.has("isInDiffEditor")
  },
  order: 11,
  group: "1_diff",
  when: he.and(mn.diffEditorRenderSideBySideInlineBreakpointReached, he.has("isInDiffEditor"))
}), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: new JRp().desc.id,
    title: k(239, null),
    icon: Oe.move,
    toggled: Bgt.create("config.diffEditor.experimental.showMoves", !0),
    precondition: he.has("isInDiffEditor")
  },
  order: 10,
  group: "1_diff",
  when: he.has("isInDiffEditor")
}), Ye(iqo);
for (const e of [{
  icon: Oe.arrowRight,
  key: mn.diffEditorInlineMode.toNegated()
}, {
  icon: Oe.discard,
  key: mn.diffEditorInlineMode
}]) Fn.appendMenuItem(Le.DiffEditorHunkToolbar, {
  command: {
    id: new iqo().desc.id,
    title: k(240, null),
    icon: e.icon
  },
  when: he.and(mn.diffEditorModifiedWritable, e.key),
  order: 5,
  group: "primary"
}), Fn.appendMenuItem(Le.DiffEditorSelectionToolbar, {
  command: {
    id: new iqo().desc.id,
    title: k(241, null),
    icon: e.icon
  },
  when: he.and(mn.diffEditorModifiedWritable, e.key),
  order: 5,
  group: "primary"
});
Ye(i1b), Ye(r1b), Ye(s1b), Ye(o1b), Fn.appendMenuItem(Le.EditorTitle, {
  command: {
    id: pgr.id,
    title: k(242, null),
    precondition: he.has("isInDiffEditor")
  },
  order: 10,
  group: "2_diff",
  when: he.and(mn.accessibleDiffViewerVisible.negate(), he.has("isInDiffEditor"))
}), xi.registerCommandAlias("editor.action.diffReview.next", pgr.id), Ye(pgr), xi.registerCommandAlias("editor.action.diffReview.prev", rqo.id), Ye(rqo), I(), gS(), kg(), Hr(), Cc(), vf(), wd(), ut(), dn();
var mgr = new Mt("selectionAnchorSet", !1),
  q2e = class {
    constructor(e, t) {
      this.editor = e, this.selectionAnchorSetContextKey = mgr.bindTo(t), this.modelChangeListener = e.onDidChangeModel(() => this.selectionAnchorSetContextKey.reset());
    }
    static get(e) {
      return e.getContribution(q2e.ID);
    }
    setSelectionAnchor() {
      if (this.editor.hasModel()) {
        const e = this.editor.getPosition();
        this.editor.changeDecorations(t => {
          this.decorationId && t.removeDecoration(this.decorationId), this.decorationId = t.addDecoration(Ja.fromPositions(e, e), {
            description: "selection-anchor",
            stickiness: 1,
            hoverMessage: new Lc().appendText(k(933, null)),
            className: "selection-anchor"
          });
        }), this.selectionAnchorSetContextKey.set(!!this.decorationId), Gy(k(934, null, e.lineNumber, e.column));
      }
    }
    goToSelectionAnchor() {
      if (this.editor.hasModel() && this.decorationId) {
        const e = this.editor.getModel().getDecorationRange(this.decorationId);
        e && this.editor.setPosition(e.getStartPosition());
      }
    }
    selectFromAnchorToCursor() {
      if (this.editor.hasModel() && this.decorationId) {
        const e = this.editor.getModel().getDecorationRange(this.decorationId);
        if (e) {
          const t = this.editor.getPosition();
          this.editor.setSelection(Ja.fromPositions(e.getStartPosition(), t)), this.cancelSelectionAnchor();
        }
      }
    }
    cancelSelectionAnchor() {
      if (this.decorationId) {
        const e = this.decorationId;
        this.editor.changeDecorations(t => {
          t.removeDecoration(e), this.decorationId = void 0;
        }), this.selectionAnchorSetContextKey.set(!1);
      }
    }
    dispose() {
      this.cancelSelectionAnchor(), this.modelChangeListener.dispose();
    }
  };
q2e.ID = "editor.contrib.selectionAnchorController", q2e = re([C(1, Tn)], q2e);
var l1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.setSelectionAnchor",
        label: De(935, "Set Selection Anchor"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyB),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyB)
          },
          weight: 100
        }
      });
    }
    async run(e, t) {
      q2e.get(t)?.setSelectionAnchor();
    }
  },
  u1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.goToSelectionAnchor",
        label: De(936, "Go to Selection Anchor"),
        precondition: mgr
      });
    }
    async run(e, t) {
      q2e.get(t)?.goToSelectionAnchor();
    }
  },
  d1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.selectFromAnchorToCursor",
        label: De(937, "Select from Anchor to Cursor"),
        precondition: mgr,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Js(Pd, Me.CtrlCmd | ve.KeyK),
          mac: {
            primary: Js(Th, Me.CtrlCmd | ve.KeyK)
          },
          weight: 100
        }
      });
    }
    async run(e, t) {
      q2e.get(t)?.selectFromAnchorToCursor();
    }
  },
  h1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.cancelSelectionAnchor",
        label: De(938, "Cancel Selection Anchor"),
        precondition: mgr,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: ve.Escape,
          weight: 100
        }
      });
    }
    async run(e, t) {
      q2e.get(t)?.cancelSelectionAnchor();
    }
  };
vp(q2e.ID, q2e, 4), vo(l1b), vo(u1b), vo(d1b), vo(h1b), I(), gn(), Hr(), we(), Cc(), ya(), rr(), vf(), wd(), Ab(), Av(), ut(), ni(), oc(), us();
var p1b = Nt("editorOverviewRuler.bracketMatchForeground", "#A0A0A0", k(939, null)),
  m1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.jumpToBracket",
        label: De(941, "Go to Bracket"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.Backslash,
          weight: 100
        }
      });
    }
    run(e, t) {
      Z$n.get(t)?.jumpToBracket();
    }
  },
  g1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.selectToBracket",
        label: De(942, "Select to Bracket"),
        precondition: void 0,
        metadata: {
          description: De(943, "Select the text inside and including the brackets or curly braces"),
          args: [{
            name: "args",
            schema: {
              type: "object",
              properties: {
                selectBrackets: {
                  type: "boolean",
                  default: !0
                }
              }
            }
          }]
        }
      });
    }
    run(e, t, n) {
      let i = !0;
      n && n.selectBrackets === !1 && (i = !1), Z$n.get(t)?.selectToBracket(i);
    }
  },
  f1b = class extends Ka {
    constructor() {
      super({
        id: "editor.action.removeBrackets",
        label: De(944, "Remove Brackets"),
        precondition: void 0,
        kbOpts: {
          kbExpr: mn.editorTextFocus,
          primary: Me.CtrlCmd | Me.Alt | ve.Backspace,
          weight: 100
        }
      });
    }
    run(e, t) {
      Z$n.get(t)?.removeBrackets(this.id);
    }
  },
  v1b = class {
    constructor(e, t, n) {
      this.position = e, this.brackets = t, this.options = n;
    }
  },
  ggr = class PPr extends Ee {
    static get(t) {
      return t.getContribution(PPr.ID);
    }
    constructor(t) {
      super(), this._editor = t, this._lastBracketsData = [], this._lastVersionId = 0, this._decorations = this._editor.createDecorationsCollection(), this._updateBracketsSoon = this._register(new sc(() => this._updateBrackets(), 50)), this._matchBrackets = this._editor.getOption(73), this._updateBracketsSoon.schedule(), this._register(t.onDidChangeCursorPosition(n => {
        this._matchBrackets !== "never" && this._updateBracketsSoon.schedule();
      })), this._register(t.onDidChangeModelContent(n => {
        this._updateBracketsSoon.schedule();
      })), this._register(t.onDidChangeModel(n => {
        this._lastBracketsData = [], this._updateBracketsSoon.schedule();
      })), this._register(t.onDidChangeModelLanguageConfiguration(n => {
        this._lastBracketsData = [], this._updateBracketsSoon.schedule();
      })), this._register(t.onDidChangeConfiguration(n => {
        n.hasChanged(73) && (this._matchBrackets = this._editor.getOption(73), this._decorations.clear(), this._lastBracketsData = [], this._lastVersionId = 0, this._updateBracketsSoon.schedule());
      })), this._register(t.onDidBlurEditorWidget(() => {
        this._updateBracketsSoon.schedule();
      })), this._register(t.onDidFocusEditorWidget(() => {
        this._updateBracketsSoon.schedule();
      }));
    }
    jumpToBracket() {
      if (!this._editor.hasModel()) return;
      const t = this._editor.getModel(),
        n = this._editor.getSelections().map(i => {
          const r = i.getStartPosition(),
            s = t.bracketPairs.matchBracket(r);
          let o = null;
          if (s) s[0].containsPosition(r) && !s[1].containsPosition(r) ? o = s[1].getStartPosition() : s[1].containsPosition(r) && (o = s[0].getStartPosition());else {
            const a = t.bracketPairs.findEnclosingBrackets(r);
            if (a) o = a[1].getStartPosition();else {
              const c = t.bracketPairs.findNextBracket(r);
              c && c.range && (o = c.range.getStartPosition());
            }
          }
          return o ? new Ja(o.lineNumber, o.column, o.lineNumber, o.column) : new Ja(r.lineNumber, r.column, r.lineNumber, r.column);
        });
      this._editor.setSelections(n), this._editor.revealRange(n[0]);
    }
    selectToBracket(t) {
      if (!this._editor.hasModel()) return;
      const n = this._editor.getModel(),
        i = [];
      this._editor.getSelections().forEach(r => {
        const s = r.getStartPosition();
        let o = n.bracketPairs.matchBracket(s);
        if (!o && (o = n.bracketPairs.findEnclosingBrackets(s), !o)) {
          const l = n.bracketPairs.findNextBracket(s);
          l && l.range && (o = n.bracketPairs.matchBracket(l.range.getStartPosition()));
        }
        let a = null,
          c = null;
        if (o) {
          o.sort(_t.compareRangesUsingStarts);
          const [l, u] = o;
          if (a = t ? l.getStartPosition() : l.getEndPosition(), c = t ? u.getEndPosition() : u.getStartPosition(), u.containsPosition(s)) {
            const h = a;
            a = c, c = h;
          }
        }
        a && c && i.push(new Ja(a.lineNumber, a.column, c.lineNumber, c.column));
      }), i.length > 0 && (this._editor.setSelections(i), this._editor.revealRange(i[0]));
    }
    removeBrackets(t) {
      if (!this._editor.hasModel()) return;
      const n = this._editor.getModel();
      this._editor.getSelections().forEach(i => {
        const r = i.getPosition();
        let s = n.bracketPairs.matchBracket(r);
        s || (s = n.bracketPairs.findEnclosingBrackets(r)), s && (this._editor.pushUndoStop(), this._editor.executeEdits(t, [{
          range: s[0],
          text: ""
        }, {
          range: s[1],
          text: ""
        }]), this._editor.pushUndoStop());
      });
    }
    _updateBrackets() {
      if (this._matchBrackets === "never") return;
      this._recomputeBrackets();
      const t = [];
      let n = 0;
      for (const i of this._lastBracketsData) {
        const r = i.brackets;
        r && (t[n++] = {
          range: r[0],
          options: i.options
        }, t[n++] = {
          range: r[1],
          options: i.options
        });
      }
      this._decorations.set(t);
    }
    _recomputeBrackets() {
      if (!this._editor.hasModel() || !this._editor.hasWidgetFocus()) {
        this._lastBracketsData = [], this._lastVersionId = 0;
        return;
      }
      const t = this._editor.getSelections();
      if (t.length > 100) {
        this._lastBracketsData = [], this._lastVersionId = 0;
        return;
      }
      const n = this._editor.getModel(),
        i = n.getVersionId();
      let r = [];
      this._lastVersionId === i && (r = this._lastBracketsData);
      const s = [];
      let o = 0;
      for (let h = 0, p = t.length; h < p; h++) {
        const g = t[h];
        g.isEmpty() && (s[o++] = g.getStartPosition());
      }
      s.length > 1 && s.sort(Yn.compare);
      const a = [];
      let c = 0,
        l = 0;
      const u = r.length;
      for (let h = 0, p = s.length; h < p; h++) {
        const g = s[h];
        for (; l < u && r[l].position.isBefore(g);) l++;
        if (l < u && r[l].position.equals(g)) a[c++] = r[l];else {
          let f = n.bracketPairs.matchBracket(g, 20),
            v = PPr._DECORATION_OPTIONS_WITH_OVERVIEW_RULER;
          !f && this._matchBrackets === "always" && (f = n.bracketPairs.findEnclosingBrackets(g, 20), v = PPr._DECORATION_OPTIONS_WITHOUT_OVERVIEW_RULER), a[c++] = new v1b(g, f, v);
        }
      }
      this._lastBracketsData = a, this._lastVersionId = i;
    }
  };
ggr.ID = "editor.contrib.bracketMatchingController", ggr._DECORATION_OPTIONS_WITH_OVERVIEW_RULER = Zd.register({
  description: "bracket-match-overview",
  stickiness: 1,
  className: "bracket-match",
  overviewRuler: {
    color: jS(p1b),
    position: ME.Center
  }
}), ggr._DECORATION_OPTIONS_WITHOUT_OVERVIEW_RULER = Zd.register({
  description: "bracket-match-no-overview",
  stickiness: 1,
  className: "bracket-match"
});
var Z$n = ggr;
vp(Z$n.ID, Z$n, 1), vo(g1b), vo(m1b), vo(f1b), Fn.appendMenuItem(Le.MenubarGoMenu, {
  group: "5_infile_nav",
  command: {
    id: "editor.action.jumpToBracket",
    title: k(940, null)
  },
  order: 2
}), I(), Cc(), wd(), I(), rr(), vf();
var _1b = class {
  constructor(e, t) {
    this._selection = e, this._isMovingLeft = t;
  }
  getEditOperations(e, t) {
    if (this._selection.startLineNumber !== this._selection.endLineNumber || this._selection.isEmpty()) return;
    const n = this._selection.startLineNumber,
      i = this._selection.startColumn,
      r = this._selection.endColumn;
    if (!(this._isMovingLeft && i === 1) && !(!this._isMovingLeft && r === e.getLineMaxColumn(n))) if (this._isMovingLeft) {
      const s = new _t(n, i - 1, n, i),
        o = e.getValueInRange(s);
      t.addEditOperation(s, null), t.addEditOperation(new _t(n, r, n, r), o);
    } else {
      const s = new _t(n, r, n, r + 1),
        o = e.getValueInRange(s);
      t.addEditOperation(s, null), t.addEditOperation(new _t(n, i, n, i), o);
    }
  }
  computeCursorState(e, t) {
    return this._isMovingLeft ? new Ja(this._selection.startLineNumber, this._selection.startColumn - 1, this._selection.endLineNumber, this._selection.endColumn - 1) : new Ja(this._selection.startLineNumber, this._selection.startColumn + 1, this._selection.endLineNumber, this._selection.endColumn + 1);
  }
};
ut();
var rMp = class extends Ka {
    constructor(e, t) {
      super(t), this.left = e;
    }
    run(e, t) {
      if (!t.hasModel()) return;
      const n = [],
        i = t.getSelections();
      for (const r of i) n.push(new _1b(r, this.left));
      t.pushUndoStop(), t.executeCommands(this.id, n), t.pushUndoStop();
    }
  },
  b1b = class extends rMp {
    constructor() {
      super(!0, {
        id: "editor.action.moveCarretLeftAction",
        label: De(945, "Move Selected Text Left"),
        precondition: mn.writable
      });
    }
  },
  y1b = class extends rMp {
    constructor() {
      super(!1, {
        id: "editor.action.moveCarretRightAction",
        label: De(946, "Move Selected Text Right"),
        precondition: mn.writable
      });
    }
  };
vo(b1b), vo(y1b), I(), Hr(), Cc(), M3t(), Zrs(), rr(), wd(), ut();
var S1b = class extends Ka {
  constructor() {
    super({
      id: "editor.action.transposeLetters",
      label: De(947, "Transpose Letters"),
      precondition: mn.writable,
      kbOpts: {
        kbExpr: mn.textInputFocus,
        primary: 0,
        mac: {
          primary: Me.WinCtrl | ve.KeyT
        },
        weight: 100
      }
    });
  }
  run(e, t) {
    if (!t.hasModel()) return;
    const n = t.getModel(),
      i = [],
      r = t.getSelections();
    for (const s of r) {
      if (!s.isEmpty()) continue;
      const o = s.startLineNumber,
        a = s.startColumn,
        c = n.getLineMaxColumn(o);
      if (o === 1 && (a === 1 || a === 2 && c === 2)) continue;
      const l = a === c ? s.getPosition() : SD.rightPosition(n, s.getPosition().lineNumber, s.getPosition().column),
        u = SD.leftPosition(n, l),
        h = SD.leftPosition(n, u),
        p = n.getValueInRange(_t.fromPositions(h, u)),
        g = n.getValueInRange(_t.fromPositions(u, l)),
        f = _t.fromPositions(h, l);
      i.push(new w6(f, g + p));
    }
    i.length > 0 && (t.pushUndoStop(), t.executeCommands(this.id, i), t.pushUndoStop());
  }
};
vo(S1b), I(), e_(), Jt(), Hr(), qn(), ut(), ni(), Lp(), dn(), oSn(), yQc(), Cc(), kd(), wd(), I(), Jt(), br(), gn(), Lr(), I(), br(), Ag(), eo();
function Q$n(e, t) {
  return {
    id: t,
    asString: async () => e,
    asFile: () => {},
    value: typeof e == "string" ? e : void 0
  };
}
function k1b(e, t, n, i) {
  const r = {
    id: zn(),
    name: e,
    uri: t,
    data: n
  };
  return {
    id: i,
    asString: async () => "",
    asFile: () => r,
    value: void 0
  };
}
var J$n = class {
  constructor() {
    this._entries = new Map();
  }
  get size() {
    let e = 0;
    for (const t of this._entries) e++;
    return e;
  }
  has(e) {
    return this._entries.has(this.toKey(e));
  }
  matches(e) {
    const t = [...this._entries.keys()];
    return ba.some(this, ([n, i]) => i.asFile()) && t.push("files"), oMp(fgr(e), t);
  }
  get(e) {
    return this._entries.get(this.toKey(e))?.[0];
  }
  append(e, t) {
    const n = this._entries.get(e);
    n ? n.push(t) : this._entries.set(this.toKey(e), [t]);
  }
  replace(e, t) {
    this._entries.set(this.toKey(e), [t]);
  }
  delete(e) {
    this._entries.delete(this.toKey(e));
  }
  *[Symbol.iterator]() {
    for (const [e, t] of this._entries) for (const n of t) yield [e, n];
  }
  toKey(e) {
    return fgr(e);
  }
};
function fgr(e) {
  return e.toLowerCase();
}
function sMp(e, t) {
  return oMp(fgr(e), t.map(fgr));
}
function oMp(e, t) {
  if (e === "*/*") return t.length > 0;
  if (t.includes(e)) return !0;
  const n = e.match(/^([a-z]+)\/([a-z]+|\*)$/i);
  if (!n) return !1;
  const [i, r, s] = n;
  return s === "*" ? t.some(o => o.startsWith(r + "/")) : !1;
}
var HHe = Object.freeze({
  create: e => eg(e.map(t => t.toString())).join(`\r
`),
  split: e => e.split(`\r
`),
  parse: e => HHe.split(e).filter(t => !t.startsWith("#"))
});
ii(), I();
var bQt = class LPr {
  constructor(t) {
    this.value = t;
  }
  equals(t) {
    return this.value === t.value;
  }
  contains(t) {
    return this.equals(t) || this.value === "" || t.value.startsWith(this.value + LPr.sep);
  }
  intersects(t) {
    return this.contains(t) || t.contains(this);
  }
  append(...t) {
    return new LPr((this.value ? [this.value, ...t] : t).join(LPr.sep));
  }
};
bQt.sep = ".", bQt.None = new bQt("@@none@@"), bQt.Empty = new bQt("");
var Ck = bQt;
we(), E6(), qn(), eo(), Ir(), ut(), Lp(), vR(), wi(), Sn(), dn(), nt(), bp(), tc(), oSn(), I(), BY(), E6(), Qt(), pN();
function aMp(e) {
  const t = new J$n();
  for (const n of e.items) {
    const i = n.type;
    if (n.kind === "string") {
      const r = new Promise(s => n.getAsString(s));
      t.append(i, Q$n(r));
    } else if (n.kind === "file") {
      const r = n.getAsFile();
      r && t.append(i, w1b(r));
    }
  }
  return t;
}
function w1b(e) {
  const t = Nue(e),
    n = t ? Ae.parse(t) : void 0;
  return k1b(e.name, n, async () => new Uint8Array(await e.arrayBuffer()));
}
var C1b = Object.freeze([T$.EDITORS, T$.FILES, CM.RESOURCES, CM.INTERNAL_URI_LIST]);
function vgr(e, t = !1) {
  const n = aMp(e),
    i = n.get(CM.INTERNAL_URI_LIST);
  if (i) n.replace(ab.uriList, i);else if (t || !n.has(ab.uriList)) {
    const r = [];
    for (const s of e.items) {
      const o = s.getAsFile();
      if (o) {
        const a = Nue(o);
        try {
          a ? r.push(Ae.file(a).toString()) : r.push(Ae.parse(o.name, !0).toString());
        } catch {}
      }
    }
    r.length && n.replace(ab.uriList, Q$n(HHe.create(r)));
  }
  for (const r of C1b) n.delete(r);
  return n;
}
I(), nt(), Qt(), Ir();
var wL = vn("IWorkspaceEditService"),
  _gr = class {
    constructor(e) {
      this.metadata = e;
    }
    static convert(e) {
      return e.edits.map(t => {
        if (zM.is(t)) return zM.lift(t);
        if (KM.is(t)) return KM.lift(t);
        throw new Error("Unsupported edit");
      });
    }
  },
  zM = class NPr extends _gr {
    constructor(t, n, i = void 0, r) {
      super(r), this.resource = t, this.textEdit = n, this.versionId = i;
    }
    static is(t) {
      return t instanceof NPr ? !0 : up(t) && Ae.isUri(t.resource) && up(t.textEdit);
    }
    static lift(t) {
      return t instanceof NPr ? t : new NPr(t.resource, t.textEdit, t.versionId, t.metadata);
    }
  },
  KM = class OPr extends _gr {
    constructor(t, n, i = {}, r) {
      super(r), this.oldResource = t, this.newResource = n, this.options = i;
    }
    static is(t) {
      return t instanceof OPr ? !0 : up(t) && (!!t.newResource || !!t.oldResource);
    }
    static lift(t) {
      return t instanceof OPr ? t : new OPr(t.oldResource, t.newResource, t.options, t.metadata);
    }
  };
rr(), Vp(), Ih(), I(), br(), we(), E6(), hi(), Ui(), Qt(), Vp(), Ih(), ut(), di();
var sqo = class {
    constructor(e) {
      this.copyMimeTypes = [], this.kind = e, this.providedDropEditKinds = [this.kind], this.providedPasteEditKinds = [this.kind];
    }
    async provideDocumentPasteEdits(e, t, n, i, r) {
      const s = await this.getEdit(n, r);
      if (s) return {
        edits: [{
          insertText: s.insertText,
          title: s.title,
          kind: s.kind,
          handledMimeType: s.handledMimeType,
          yieldTo: s.yieldTo
        }],
        dispose() {}
      };
    }
    async provideDocumentDropEdits(e, t, n, i) {
      const r = await this.getEdit(n, i);
      if (r) return {
        edits: [{
          insertText: r.insertText,
          title: r.title,
          kind: r.kind,
          handledMimeType: r.handledMimeType,
          yieldTo: r.yieldTo
        }],
        dispose() {}
      };
    }
  },
  cMp = class DZm extends sqo {
    constructor() {
      super(Ck.Empty.append("text", "plain")), this.id = DZm.id, this.dropMimeTypes = [ab.text], this.pasteMimeTypes = [ab.text];
    }
    async getEdit(t, n) {
      const i = t.get(ab.text);
      if (!i || t.has(ab.uriList)) return;
      const r = await i.asString();
      return {
        handledMimeType: ab.text,
        title: k(1062, null),
        insertText: r,
        kind: this.kind
      };
    }
  };
cMp.id = "text";
var eHn = cMp,
  lMp = class extends sqo {
    constructor() {
      super(Ck.Empty.append("uri", "path", "absolute")), this.dropMimeTypes = [ab.uriList], this.pasteMimeTypes = [ab.uriList];
    }
    async getEdit(e, t) {
      const n = await uMp(e);
      if (!n.length || t.isCancellationRequested) return;
      let i = 0;
      const r = n.map(({
        uri: o,
        originalText: a
      }) => o.scheme === ft.file ? o.fsPath : (i++, a)).join(" ");
      let s;
      return i > 0 ? s = n.length > 1 ? k(1063, null) : k(1064, null) : s = n.length > 1 ? k(1065, null) : k(1066, null), {
        handledMimeType: ab.uriList,
        insertText: r,
        title: s,
        kind: this.kind
      };
    }
  },
  bgr = class extends sqo {
    constructor(e) {
      super(Ck.Empty.append("uri", "path", "relative")), this._workspaceContextService = e, this.dropMimeTypes = [ab.uriList], this.pasteMimeTypes = [ab.uriList];
    }
    async getEdit(e, t) {
      const n = await uMp(e);
      if (!n.length || t.isCancellationRequested) return;
      const i = id(n.map(({
        uri: r
      }) => {
        const s = this._workspaceContextService.getWorkspaceFolder(r);
        return s ? VO(s.uri, r) : void 0;
      }));
      if (i.length) return {
        handledMimeType: ab.uriList,
        insertText: i.join(" "),
        title: n.length > 1 ? k(1067, null) : k(1068, null),
        kind: this.kind
      };
    }
  };
bgr = re([C(0, ei)], bgr);
var T1b = class {
  constructor() {
    this.kind = new Ck("html"), this.providedPasteEditKinds = [this.kind], this.copyMimeTypes = [], this.pasteMimeTypes = ["text/html"], this._yieldTo = [{
      mimeType: ab.text
    }];
  }
  async provideDocumentPasteEdits(e, t, n, i, r) {
    if (i.triggerKind !== Cyn.PasteAs && !i.only?.contains(this.kind)) return;
    const o = await n.get("text/html")?.asString();
    if (!(!o || r.isCancellationRequested)) return {
      dispose() {},
      edits: [{
        insertText: o,
        yieldTo: this._yieldTo,
        title: k(1069, null),
        kind: this.kind
      }]
    };
  }
};
async function uMp(e) {
  const t = e.get(ab.uriList);
  if (!t) return [];
  const n = await t.asString(),
    i = [];
  for (const r of HHe.parse(n)) try {
    i.push({
      uri: Ae.parse(r),
      originalText: r
    });
  } catch {}
  return i;
}
var TIt = {
    scheme: "*",
    hasAccessToAllModels: !0
  },
  oqo = class extends Ee {
    constructor(e, t) {
      super(), this._register(e.documentDropEditProvider.register(TIt, new eHn())), this._register(e.documentDropEditProvider.register(TIt, new lMp())), this._register(e.documentDropEditProvider.register(TIt, new bgr(t)));
    }
  };
oqo = re([C(0, sl), C(1, ei)], oqo);
var dMp = class extends Ee {
  constructor(e, t) {
    super(), this._register(e.documentPasteEditProvider.register(TIt, new eHn())), this._register(e.documentPasteEditProvider.register(TIt, new lMp())), this._register(e.documentPasteEditProvider.register(TIt, new bgr(t))), this._register(e.documentPasteEditProvider.register(TIt, new T1b()));
  }
};
dMp = re([C(0, sl), C(1, ei)], dMp), I(), I(), jy();
var hMp = class b3e {
  constructor() {
    this.value = "", this.pos = 0;
  }
  static isDigitCharacter(t) {
    return t >= Cn.Digit0 && t <= Cn.Digit9;
  }
  static isVariableCharacter(t) {
    return t === Cn.Underline || t >= Cn.a && t <= Cn.z || t >= Cn.A && t <= Cn.Z;
  }
  text(t) {
    this.value = t, this.pos = 0;
  }
  tokenText(t) {
    return this.value.substr(t.pos, t.len);
  }
  next() {
    if (this.pos >= this.value.length) return {
      type: 14,
      pos: this.pos,
      len: 0
    };
    const t = this.pos;
    let n = 0,
      i = this.value.charCodeAt(t),
      r;
    if (r = b3e._table[i], typeof r == "number") return this.pos += 1, {
      type: r,
      pos: t,
      len: 1
    };
    if (b3e.isDigitCharacter(i)) {
      r = 8;
      do n += 1, i = this.value.charCodeAt(t + n); while (b3e.isDigitCharacter(i));
      return this.pos += n, {
        type: r,
        pos: t,
        len: n
      };
    }
    if (b3e.isVariableCharacter(i)) {
      r = 9;
      do i = this.value.charCodeAt(t + ++n); while (b3e.isVariableCharacter(i) || b3e.isDigitCharacter(i));
      return this.pos += n, {
        type: r,
        pos: t,
        len: n
      };
    }
    r = 10;
    do n += 1, i = this.value.charCodeAt(t + n); while (!isNaN(i) && typeof b3e._table[i] > "u" && !b3e.isDigitCharacter(i) && !b3e.isVariableCharacter(i));
    return this.pos += n, {
      type: r,
      pos: t,
      len: n
    };
  }
};