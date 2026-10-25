var wpb = class extends xu {
    constructor(t, e) {
      super(e), this._isNext = t;
    }
    run(t, e) {
      const n = QXe.get(e);
      n && (this._isNext ? n.moveNext() : n.moveBack());
    }
  },
  E_E = class extends wpb {
    constructor() {
      super(!0, {
        id: "editor.action.wordHighlight.next",
        label: xt(1705, "Go to Next Symbol Highlight"),
        precondition: v9c,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: Xe.F7,
          weight: 100
        }
      });
    }
  },
  I_E = class extends wpb {
    constructor() {
      super(!1, {
        id: "editor.action.wordHighlight.prev",
        label: xt(1706, "Go to Previous Symbol Highlight"),
        precondition: v9c,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: dt.Shift | Xe.F7,
          weight: 100
        }
      });
    }
  },
  x_E = class extends xu {
    constructor() {
      super({
        id: "editor.action.wordHighlight.trigger",
        label: xt(1707, "Trigger Symbol Highlight"),
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.editorTextFocus,
          primary: 0,
          weight: 100
        }
      });
    }
    run(t, e, n) {
      const i = QXe.get(e);
      i && i.restoreViewState(!0);
    }
  };
nv(QXe.ID, QXe, 0), Il(E_E), Il(I_E), Il(x_E), mqi(g9c), E(), Oa(), Fd(), Gvn(), u2(), o0e(), QIr(), cai(), qc(), Js(), wy(), hf(), vD(), Lt(), Cy(), Vi(), A_();
var izs = class extends Uj {
    constructor(t) {
      super(t), this._inSelectionMode = t.inSelectionMode, this._wordNavigationType = t.wordNavigationType;
    }
    runEditorCommand(t, e, n) {
      if (!e.hasModel()) return;
      const i = a0e(e.getOption(136), e.getOption(135)),
        r = e.getModel(),
        s = e.getSelections(),
        o = s.length > 1,
        a = s.map(l => {
          const c = new rr(l.positionLineNumber, l.positionColumn),
            u = this._move(i, r, c, this._wordNavigationType, o);
          return this._moveTo(l, u, this._inSelectionMode);
        });
      if (r.pushStackElement(), e._getViewModel().setCursorStates("moveWordCommand", 3, a.map(l => jS.fromModelSelection(l))), a.length === 1) {
        const l = new rr(a[0].positionLineNumber, a[0].positionColumn);
        e.revealPosition(l, 0);
      }
    }
    _moveTo(t, e, n) {
      return n ? new _u(t.selectionStartLineNumber, t.selectionStartColumn, e.lineNumber, e.column) : new _u(e.lineNumber, e.column, e.lineNumber, e.column);
    }
  },
  t3t = class extends izs {
    _move(t, e, n, i, r) {
      return TW.moveWordLeft(t, e, n, i, r);
    }
  },
  n3t = class extends izs {
    _move(t, e, n, i, r) {
      return TW.moveWordRight(t, e, n, i);
    }
  },
  A_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordStartLeft",
        precondition: void 0
      });
    }
  },
  R_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordEndLeft",
        precondition: void 0
      });
    }
  },
  P_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 1,
        id: "cursorWordLeft",
        precondition: void 0,
        kbOpts: {
          kbExpr: ft.and(ui.textInputFocus, ft.and(y4, _$e)?.negate()),
          primary: dt.CtrlCmd | Xe.LeftArrow,
          mac: {
            primary: dt.Alt | Xe.LeftArrow
          },
          weight: 100
        }
      });
    }
  },
  M_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 0,
        id: "cursorWordStartLeftSelect",
        precondition: void 0
      });
    }
  },
  D_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordEndLeftSelect",
        precondition: void 0
      });
    }
  },
  N_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 1,
        id: "cursorWordLeftSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: ft.and(ui.textInputFocus, ft.and(y4, _$e)?.negate()),
          primary: dt.CtrlCmd | dt.Shift | Xe.LeftArrow,
          mac: {
            primary: dt.Alt | dt.Shift | Xe.LeftArrow
          },
          weight: 100
        }
      });
    }
  },
  L_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityLeft",
        precondition: void 0
      });
    }
    _move(t, e, n, i, r) {
      return super._move(a0e(Nve.wordSeparators.defaultValue, t.intlSegmenterLocales), e, n, i, r);
    }
  },
  O_E = class extends t3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityLeftSelect",
        precondition: void 0
      });
    }
    _move(t, e, n, i, r) {
      return super._move(a0e(Nve.wordSeparators.defaultValue, t.intlSegmenterLocales), e, n, i, r);
    }
  },
  F_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordStartRight",
        precondition: void 0
      });
    }
  },
  B_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordEndRight",
        precondition: void 0,
        kbOpts: {
          kbExpr: ft.and(ui.textInputFocus, ft.and(y4, _$e)?.negate()),
          primary: dt.CtrlCmd | Xe.RightArrow,
          mac: {
            primary: dt.Alt | Xe.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  U_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordRight",
        precondition: void 0
      });
    }
  },
  j_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 0,
        id: "cursorWordStartRightSelect",
        precondition: void 0
      });
    }
  },
  $_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordEndRightSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: ft.and(ui.textInputFocus, ft.and(y4, _$e)?.negate()),
          primary: dt.CtrlCmd | dt.Shift | Xe.RightArrow,
          mac: {
            primary: dt.Alt | dt.Shift | Xe.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  H_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordRightSelect",
        precondition: void 0
      });
    }
  },
  W_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityRight",
        precondition: void 0
      });
    }
    _move(t, e, n, i, r) {
      return super._move(a0e(Nve.wordSeparators.defaultValue, t.intlSegmenterLocales), e, n, i, r);
    }
  },
  G_E = class extends n3t {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 3,
        id: "cursorWordAccessibilityRightSelect",
        precondition: void 0
      });
    }
    _move(t, e, n, i, r) {
      return super._move(a0e(Nve.wordSeparators.defaultValue, t.intlSegmenterLocales), e, n, i, r);
    }
  },
  rzs = class extends Uj {
    constructor(t) {
      super(t), this._whitespaceHeuristics = t.whitespaceHeuristics, this._wordNavigationType = t.wordNavigationType;
    }
    runEditorCommand(t, e, n) {
      const i = t.get(yA);
      if (!e.hasModel()) return;
      const r = a0e(e.getOption(136), e.getOption(135)),
        s = e.getModel(),
        o = e.getSelections(),
        a = e.getOption(6),
        l = e.getOption(11),
        c = i.getLanguageConfiguration(s.getLanguageId()).getAutoClosingPairs(),
        u = e._getViewModel(),
        d = o.map(h => {
          const p = this._delete({
            wordSeparators: r,
            model: s,
            selection: h,
            whitespaceHeuristics: this._whitespaceHeuristics,
            autoClosingDelete: e.getOption(9),
            autoClosingBrackets: a,
            autoClosingQuotes: l,
            autoClosingPairs: c,
            autoClosedCharacters: u.getCursorAutoClosedCharacters()
          }, this._wordNavigationType);
          return new CW(p, "");
        });
      e.pushUndoStop(), e.executeCommands(this.id, d), e.pushUndoStop();
    }
  },
  _9c = class extends rzs {
    _delete(t, e) {
      const n = TW.deleteWordLeft(t, e);
      return n || new zt(1, 1, 1, 1);
    }
  },
  b9c = class extends rzs {
    _delete(t, e) {
      const n = TW.deleteWordRight(t, e);
      if (n) return n;
      const i = t.model.getLineCount(),
        r = t.model.getLineMaxColumn(i);
      return new zt(i, r, i, r);
    }
  },
  q_E = class extends _9c {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 0,
        id: "deleteWordStartLeft",
        precondition: ui.writable
      });
    }
  },
  z_E = class extends _9c {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 2,
        id: "deleteWordEndLeft",
        precondition: ui.writable
      });
    }
  },
  V_E = class extends _9c {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 0,
        id: "deleteWordLeft",
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | Xe.Backspace,
          mac: {
            primary: dt.Alt | Xe.Backspace
          },
          weight: 100
        }
      });
    }
  },
  K_E = class extends b9c {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 0,
        id: "deleteWordStartRight",
        precondition: ui.writable
      });
    }
  },
  Y_E = class extends b9c {
    constructor() {
      super({
        whitespaceHeuristics: !1,
        wordNavigationType: 2,
        id: "deleteWordEndRight",
        precondition: ui.writable
      });
    }
  },
  X_E = class extends b9c {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 2,
        id: "deleteWordRight",
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: dt.CtrlCmd | Xe.Delete,
          mac: {
            primary: dt.Alt | Xe.Delete
          },
          weight: 100
        }
      });
    }
  },
  Q_E = class extends xu {
    constructor() {
      super({
        id: "deleteInsideWord",
        precondition: ui.writable,
        label: xt(1708, "Delete Word")
      });
    }
    run(t, e, n) {
      if (!e.hasModel()) return;
      const i = a0e(e.getOption(136), e.getOption(135)),
        r = e.getModel(),
        o = e.getSelections().map(a => {
          const l = TW.deleteInsideWord(i, r, a);
          return new CW(l, "");
        });
      e.pushUndoStop(), e.executeCommands(this.id, o), e.pushUndoStop();
    }
  };
Zc(new A_E()), Zc(new R_E()), Zc(new P_E()), Zc(new M_E()), Zc(new D_E()), Zc(new N_E()), Zc(new F_E()), Zc(new B_E()), Zc(new U_E()), Zc(new j_E()), Zc(new $_E()), Zc(new H_E()), Zc(new L_E()), Zc(new O_E()), Zc(new W_E()), Zc(new G_E()), Zc(new q_E()), Zc(new z_E()), Zc(new V_E()), Zc(new K_E()), Zc(new Y_E()), Zc(new X_E()), Il(Q_E), E(), Oa(), Fd(), QIr(), Js(), hf(), ds();
var Z_E = class extends rzs {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 0,
        id: "deleteWordPartLeft",
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | dt.Alt | Xe.Backspace
          },
          weight: 100
        }
      });
    }
    _delete(t, e) {
      const n = uai.deleteWordPartLeft(t);
      return n || new zt(1, 1, 1, 1);
    }
  },
  J_E = class extends rzs {
    constructor() {
      super({
        whitespaceHeuristics: !0,
        wordNavigationType: 2,
        id: "deleteWordPartRight",
        precondition: ui.writable,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | dt.Alt | Xe.Delete
          },
          weight: 100
        }
      });
    }
    _delete(t, e) {
      const n = uai.deleteWordPartRight(t);
      if (n) return n;
      const i = t.model.getLineCount(),
        r = t.model.getLineMaxColumn(i);
      return new zt(i, r, i, r);
    }
  },
  Cpb = class extends izs {
    _move(t, e, n, i, r) {
      return uai.moveWordPartLeft(t, e, n, r);
    }
  },
  ebE = class extends Cpb {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 0,
        id: "cursorWordPartLeft",
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | dt.Alt | Xe.LeftArrow
          },
          weight: 100
        }
      });
    }
  };
us.registerCommandAlias("cursorWordPartStartLeft", "cursorWordPartLeft");
var tbE = class extends Cpb {
  constructor() {
    super({
      inSelectionMode: !0,
      wordNavigationType: 0,
      id: "cursorWordPartLeftSelect",
      precondition: void 0,
      kbOpts: {
        kbExpr: ui.textInputFocus,
        primary: 0,
        mac: {
          primary: dt.WinCtrl | dt.Alt | dt.Shift | Xe.LeftArrow
        },
        weight: 100
      }
    });
  }
};
us.registerCommandAlias("cursorWordPartStartLeftSelect", "cursorWordPartLeftSelect");
var Tpb = class extends izs {
    _move(t, e, n, i, r) {
      return uai.moveWordPartRight(t, e, n);
    }
  },
  nbE = class extends Tpb {
    constructor() {
      super({
        inSelectionMode: !1,
        wordNavigationType: 2,
        id: "cursorWordPartRight",
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | dt.Alt | Xe.RightArrow
          },
          weight: 100
        }
      });
    }
  },
  ibE = class extends Tpb {
    constructor() {
      super({
        inSelectionMode: !0,
        wordNavigationType: 2,
        id: "cursorWordPartRightSelect",
        precondition: void 0,
        kbOpts: {
          kbExpr: ui.textInputFocus,
          primary: 0,
          mac: {
            primary: dt.WinCtrl | dt.Alt | dt.Shift | Xe.RightArrow
          },
          weight: 100
        }
      });
    }
  };
Zc(new Z_E()), Zc(new J_E()), Zc(new ebE()), Zc(new tbE()), Zc(new nbE()), Zc(new ibE()), E(), Ve(), Fd(), qn(), kt(), FO(), Gl();
var rbE = class extends at {
    constructor(t) {
      super(), this.allowEditorOverflow = !0, this.editor = t;
      const e = wi("div.worktreeEditingHintWidget");
      e.style.width = "100%", e.style.boxSizing = "border-box", e.style.pointerEvents = "none", e.style.display = "none", e.style.justifyContent = "center", e.style.zIndex = "2540";
      const n = wi("div.worktreeEditingHintWidget__bubble");
      n.textContent = "Editing in worktree", e.appendChild(n), this.domNode = e, this.bubbleNode = n, this.editor.addOverlayWidget(this);
    }
    getId() {
      return "worktreeEditingHintWidget";
    }
    getDomNode() {
      return this.domNode;
    }
    getPosition() {
      return {
        preference: 2
      };
    }
    _getTargetWindow() {
      return Qr(this.domNode);
    }
    showFor(t) {
      const e = this._getTargetWindow();
      this.hideTimer !== void 0 && (e.clearTimeout(this.hideTimer), this.hideTimer = void 0), this.fadeTimer !== void 0 && (e.clearTimeout(this.fadeTimer), this.fadeTimer = void 0), this.domNode.style.display = "flex", this.domNode.classList.remove("is-hiding"), this.bubbleNode.offsetHeight, this.domNode.classList.add("is-visible"), this.editor.layoutOverlayWidget(this);
      const n = Math.min(200, t);
      this.hideTimer = e.setTimeout(() => {
        this.domNode.classList.add("is-hiding"), this.fadeTimer = e.setTimeout(() => {
          this.domNode.classList.remove("is-visible"), this.domNode.classList.remove("is-hiding"), this.domNode.style.display = "none", this.editor.layoutOverlayWidget(this);
        }, n);
      }, Math.max(0, t - n));
    }
    dispose() {
      const t = this._getTargetWindow();
      this.hideTimer !== void 0 && (t.clearTimeout(this.hideTimer), this.hideTimer = void 0), this.fadeTimer !== void 0 && (t.clearTimeout(this.fadeTimer), this.fadeTimer = void 0), this.editor.removeOverlayWidget(this), super.dispose();
    }
  },
  Oqi = class extends at {
    constructor(t, e, n) {
      super(), this.hasShownForCurrentModel = !1, this.editor = t, this.instantiationService = e, this.worktreeManagerService = n, this.widget = this._register(new rbE(this.editor)), this._register(this.editor.onDidChangeModel(() => {
        this.hasShownForCurrentModel = !1, this.modelPathCache = this._getCurrentFsPath();
      })), this._register(this.editor.onDidChangeModelContent(() => {
        if (this.hasShownForCurrentModel) return;
        const i = this.modelPathCache ?? this._getCurrentFsPath();
        i && this._isInCursorWorktrees(i) && (this.hasShownForCurrentModel = !0, this.widget?.showFor(2500));
      })), this.modelPathCache = this._getCurrentFsPath();
    }
    _getCurrentFsPath() {
      const t = this.editor.getModel()?.uri;
      if (!(!t || t.scheme !== "file")) return t.fsPath;
    }
    _isInCursorWorktrees(t) {
      const e = this.worktreeManagerService.getWorktreesRoot(),
        n = this._withTrailingSep(qN(e)),
        i = qN(t);
      return yS === "\\" ? i.toLowerCase().startsWith(n.toLowerCase()) : i.startsWith(n);
    }
    _withTrailingSep(t) {
      return t.endsWith(yS) ? t : t + yS;
    }
  };
Oqi.ID = "worktreeEditingHint", Oqi = Ae([F(1, _n), F(2, JB)], Oqi), nv(Oqi.ID, Oqi, 3), E(), Ve(), Fd(), qn(), Ult(), qt();
var y9c = class extends at {
  constructor(t) {
    super(), this._editor = t, this._hasShownNotification = !1, this._contentChangeListener = this._register(new ei()), this._widget = this._register(new sbE(this._editor)), this._register(this._editor.onDidChangeModel(() => {
      this._hasShownNotification = !1, this._setupContentChangeListener();
    })), this._setupContentChangeListener();
  }
  _setupContentChangeListener() {
    this._contentChangeListener.clear();
    const t = this._editor.getModel();
    if (!t) return;
    const e = t.uri;
    t9e(e) && (this._contentChangeListener.value = this._editor.onDidChangeModelContent(n => {
      !this._hasShownNotification && n.changes.length > 0 && (this._hasShownNotification = !0, this._widget.show(), this._contentChangeListener.clear());
    }));
  }
};
y9c.ID = "editor.contrib.worktreeNotification";
var sbE = class extends at {
  constructor(t) {
    super(), this._editor = t, this.allowEditorOverflow = !0, this._isVisible = !1, this._onDidChangeVisibility = this._register(new Ze()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, this._domNode = wi("div.worktree-notification-widget"), this._domNode.style.cssText = `
			display: none;
			position: absolute;
			top: 16px;
			right: 16px;
			background-color: var(--vscode-notifications-background);
			color: var(--vscode-notifications-foreground);
			border: 1px solid var(--vscode-notifications-border);
			border-radius: 4px;
			padding: 8px 16px;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
			z-index: 100;
			pointer-events: none;
			font-size: 13px;
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
			opacity: 0;
			transition: opacity 0.3s ease-in-out;
		`, this._contentNode = wi("div"), this._contentNode.textContent = "Editing in worktree", this._contentNode.style.cssText = `
			white-space: nowrap;
			user-select: none;
		`, this._domNode.appendChild(this._contentNode), this._editor.addOverlayWidget(this), this._register({
      dispose: () => {
        const e = this._getTargetWindow();
        this._hideTimeout !== void 0 && (e.clearTimeout(this._hideTimeout), this._hideTimeout = void 0);
      }
    });
  }
  _getTargetWindow() {
    return Qr(this._domNode);
  }
  getId() {
    return "editor.worktreeNotificationWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return {
      preference: 2
    };
  }
  show() {
    if (this._isVisible) return;
    this._isVisible = !0, this._hideTimeout !== void 0 && (this._getTargetWindow().clearTimeout(this._hideTimeout), this._hideTimeout = void 0), this._domNode.style.display = "block", this._domNode.offsetHeight, this._domNode.style.opacity = "1";
    const t = this._getTargetWindow();
    this._hideTimeout = t.setTimeout(() => {
      this._fadeOut();
    }, 3e3), this._onDidChangeVisibility.fire(!0);
  }
  _fadeOut() {
    this._domNode.style.opacity = "0";
    const t = this._getTargetWindow();
    this._hideTimeout = t.setTimeout(() => {
      this._hide();
    }, 300);
  }
  _hide() {
    this._isVisible && (this._isVisible = !1, this._domNode.style.display = "none", this._onDidChangeVisibility.fire(!1));
  }
  dispose() {
    this._editor.removeOverlayWidget(this), super.dispose();
  }
};
nv(y9c.ID, y9c, 2), E(), ho(), Qc(), Idh(), y0e(), Bf(), Jve(), Ve(), qt();
var S9c = class extends at {
  constructor(t, e, n) {
    super(), this._textModel = t, this._languageFeaturesService = e, this._outlineModelService = n, this._currentModel = Sc(this, void 0);
    const i = SW("documentSymbolProvider.onDidChange", this._languageFeaturesService.documentSymbolProvider.onDidChange),
      r = SW("_textModel.onDidChangeContent", sn.debounce(s => this._textModel.onDidChangeContent(s), () => {}, 100));
    this._register(BI(async (s, o) => {
      i.read(s), r.read(s);
      const a = o.add(new tuh()),
        l = await this._outlineModelService.getOrCreate(this._textModel, a.token);
      o.isDisposed || this._currentModel.set(l, void 0);
    }));
  }
  getBreadcrumbItems(t, e) {
    const n = this._currentModel.read(e);
    if (!n) return [];
    const i = n.asListOfDocumentSymbols().filter(r => t.contains(r.range.startLineNumber) && !t.contains(r.range.endLineNumber));
    return i.sort(ipd(x6(r => r.range.endLineNumber - r.range.startLineNumber, Ij))), i.map(r => ({
      name: r.name,
      kind: r.kind,
      startLineNumber: r.range.startLineNumber
    }));
  }
};
S9c = Ae([F(1, Dd), F(2, P0e)], S9c), Z1t.setBreadcrumbsSourceFactory((t, e) => e.createInstance(S9c, t)), aQf(), E(), Fd(), E(), cP(), Ve(), Fd(), Js(), hf(), E(), qn(), lO(), qt(), Ve(), u2(), qc(), iHe(), Jw(), Ja(), Da(), AY(), s8t(), dhe(), Vp(), Nnt(), Js(), E(), E(), E();
function szs() {}
szs.prototype = {
  diff(t, e, n = {}) {
    let i = n.callback;
    typeof n == "function" && (i = n, n = {}), this.options = n;
    let r = this;
    function s(b) {
      return i ? (setTimeout(function () {
        i(void 0, b);
      }, 0), !0) : b;
    }
    t = this.castInput(t), e = this.castInput(e), t = this.removeEmpty(this.tokenize(t)), e = this.removeEmpty(this.tokenize(e));
    let o = e.length,
      a = t.length,
      l = 1,
      c = o + a;
    n.maxEditLength && (c = Math.min(c, n.maxEditLength));
    const u = n.timeout ?? 1 / 0,
      d = Date.now() + u;
    let h = [{
        oldPos: -1,
        lastComponent: void 0
      }],
      p = this.extractCommon(h[0], e, t, 0);
    if (h[0].oldPos + 1 >= a && p + 1 >= o) return s([{
      value: this.join(e),
      count: e.length
    }]);
    let f = -1 / 0,
      g = 1 / 0;
    function _() {
      for (let b = Math.max(f, -l); b <= Math.min(g, l); b += 2) {
        let y,
          S = h[b - 1],
          k = h[b + 1];
        S && (h[b - 1] = void 0);
        let w = !1;
        if (k) {
          const I = k.oldPos - b;
          w = k && 0 <= I && I < o;
        }
        let T = S && S.oldPos + 1 < a;
        if (!w && !T) {
          h[b] = void 0;
          continue;
        }
        if (!T || w && S.oldPos + 1 < k.oldPos ? y = r.addToPath(k, !0, void 0, 0) : y = r.addToPath(S, void 0, !0, 1), p = r.extractCommon(y, e, t, b), y.oldPos + 1 >= a && p + 1 >= o) return s(obE(r, y.lastComponent, e, t, r.useLongestToken));
        h[b] = y, y.oldPos + 1 >= a && (g = Math.min(g, b - 1)), p + 1 >= o && (f = Math.max(f, b + 1));
      }
      l++;
    }
    if (i) (function b() {
      setTimeout(function () {
        if (l > c || Date.now() > d) return i();
        _() || b();
      }, 0);
    })();else for (; l <= c && Date.now() <= d;) {
      let b = _();
      if (b) return b;
    }
  },
  addToPath(t, e, n, i) {
    let r = t.lastComponent;
    return r && r.added === e && r.removed === n ? {
      oldPos: t.oldPos + i,
      lastComponent: {
        count: r.count + 1,
        added: e,
        removed: n,
        previousComponent: r.previousComponent
      }
    } : {
      oldPos: t.oldPos + i,
      lastComponent: {
        count: 1,
        added: e,
        removed: n,
        previousComponent: r
      }
    };
  },
  extractCommon(t, e, n, i) {
    let r = e.length,
      s = n.length,
      o = t.oldPos,
      a = o - i,
      l = 0;
    for (; a + 1 < r && o + 1 < s && this.equals(e[a + 1], n[o + 1]);) a++, o++, l++;
    return l && (t.lastComponent = {
      count: l,
      previousComponent: t.lastComponent
    }), t.oldPos = o, a;
  },
  equals(t, e) {
    return this.options.comparator ? this.options.comparator(t, e) : t === e || this.options.ignoreCase && t.toLowerCase() === e.toLowerCase();
  },
  removeEmpty(t) {
    let e = [];
    for (let n = 0; n < t.length; n++) t[n] && e.push(t[n]);
    return e;
  },
  castInput(t) {
    return t;
  },
  tokenize(t) {
    return t.split("");
  },
  join(t) {
    return t.join("");
  }
};
function obE(t, e, n, i, r) {
  const s = [];
  let o;
  for (; e;) s.push(e), o = e.previousComponent, delete e.previousComponent, e = o;
  s.reverse();
  let a = 0,
    l = s.length,
    c = 0,
    u = 0;
  for (; a < l; a++) {
    let h = s[a];
    if (h.removed) {
      if (h.value = t.join(i.slice(u, u + h.count)), u += h.count, a && s[a - 1].added) {
        let p = s[a - 1];
        s[a - 1] = s[a], s[a] = p;
      }
    } else {
      if (!h.added && r) {
        let p = n.slice(c, c + h.count);
        p = p.map(function (f, g) {
          let _ = i[u + g];
          return _.length > f.length ? _ : f;
        }), h.value = t.join(p);
      } else h.value = t.join(n.slice(c, c + h.count));
      c += h.count, h.added || (u += h.count);
    }
  }
  let d = s[l - 1];
  return l > 1 && typeof d.value == "string" && (d.added || d.removed) && t.equals("", d.value) && (s[l - 2].value += d.value, s.pop()), s;
}
E();
function abE(t, e) {
  if (typeof t == "function") e.callback = t;else if (t) for (let n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
  return e;
}
var lbE = new szs();
lbE.tokenize = function (t) {
  this.options.stripTrailingCr && (t = t.replace(/\r\n/g, `
`));
  let e = [],
    n = t.split(/(\n|\r\n)/);
  n[n.length - 1] || n.pop();
  for (let i = 0; i < n.length; i++) {
    let r = n[i];
    i % 2 && !this.options.newlineIsToken ? e[e.length - 1] += r : (this.options.ignoreWhitespace && (r = r.trim()), e.push(r));
  }
  return e;
}, E();
var Epb = /^[a-zA-Z\u{C0}-\u{FF}\u{D8}-\u{F6}\u{F8}-\u{2C6}\u{2C8}-\u{2D7}\u{2DE}-\u{2FF}\u{1E00}-\u{1EFF}]+$/u,
  Ipb = /\S/,
  Fqi = new szs();
Fqi.equals = function (t, e) {
  return this.options.ignoreCase && (t = t.toLowerCase(), e = e.toLowerCase()), t === e || this.options.ignoreWhitespace && !Ipb.test(t) && !Ipb.test(e);
}, Fqi.tokenize = function (t) {
  let e = t.split(/([^\S\r\n]+|[()[\]{}'"\r\n]|\b)/);
  for (let n = 0; n < e.length - 1; n++) !e[n + 1] && e[n + 2] && Epb.test(e[n]) && Epb.test(e[n + 2]) && (e[n] += e[n + 2], e.splice(n + 1, 2), n--);
  return e;
};
function cbE(t, e, n = {}, i = !0) {
  return t.length > 2e4 || e.length > 2e4 || Fqi.tokenize(t).length > 2e3 || Fqi.tokenize(e).length > 2e3 ? (console.error("BAD BAD BAD BAD BAD. THIS SHOULD NOT HAPPEN. PLEASE FIX THE CPP BUG. diffWords received strings that were too long. Returning the trivial diff.", t.length, e.length), [{
    value: t,
    removed: !0
  }, {
    value: e,
    added: !0
  }]) : (n = abE(n, {
    ignoreWhitespace: i
  }), Fqi.diff(t, e, n));
}
function ubE(t, e, n) {
  try {
    const {
      range: i,
      text: r
    } = e;
    if (i.startLineNumber > t.length + 1 || i.startLineNumber === t.length + 1 && i.startColumn !== 1) throw new Error("Start of the range is outside the file.");
    const {
        startLineNumber: s,
        startColumn: o,
        endLineNumber: a,
        endColumn: l
      } = i,
      u = (t[s - 1] ?? "").substring(0, o - 1),
      d = t[a - 1] ?? "",
      h = l === 1 ? d : d.substring(l - 1);
    n?.noNeedToMakeSureLinesAreLines === !0 ? t.splice(s - 1, a - s + 1, u + r + h) : t.splice(s - 1, a - s + 1, ...(u + r + h).split(`
`));
  } catch (i) {
    throw i;
  }
}
function xpb(t, e) {
  const n = t.split(`
`);
  return ubE(n, e, {
    noNeedToMakeSureLinesAreLines: !0
  }), n.join(`
`);
}
var dbE = "cursorhashversionC7wtBsDmlFaPg4ToTvIlm";
function k9c(t, e) {
  if (e === void 0 || e === 0) return `${Apb(t, 0)}`;
  if (e === 1) {
    const n = `${dbE}:1:`;
    return t.length > 1e4 ? `${n}${Apb(t, 0)}` : `${n}${t}`;
  } else throw new Error("Unsupported hash version");
}
function Apb(t, e) {
  e = Rpb(149417, e);
  for (let n = 0, i = t.length; n < i; n++) e = Rpb(t.charCodeAt(n), e);
  return e;
}
function Rpb(t, e) {
  return (e << 5) - e + t | 0;
}
function Ppb(t, e, n) {
  const i = [];
  let r = "",
    s = !1;
  for (const c of t) if (c.added) s = !0, r += c.value;else if (!c.removed) break;
  const o = s ? r.split(`
`).length : 0;
  let a = 1,
    l = 1;
  for (const c of t) {
    const u = c.value.split(`
`),
      d = a + u.length - 1,
      h = u.length > 1 ? u[u.length - 1].length + 1 : l + c.value.length;
    if (c.added === !0) {
      const p = {
        startLineNumber: a,
        startColumn: l,
        endLineNumber: d,
        endColumn: h
      };
      i.push({
        startLineNumber: p.startLineNumber + e.startLineNumber - 1 - (n === "pre-change" ? o : 0),
        startColumn: p.startColumn,
        endLineNumber: p.endLineNumber + e.startLineNumber - 1 - (n === "pre-change" ? o : 0),
        endColumn: p.endColumn
      }), l = h, a = d;
    }
    c.removed !== !0 && (l = h, a = d);
  }
  return {
    greenRanges: i,
    redRanges: []
  };
}
E(), E();
var hbE = new szs();
function w9c(t, e, n) {
  return t.length > 2e3 || e.length > 2e3 ? (console.error("BAD BAD BAD BAD BAD. THIS SHOULD NOT HAPPEN. PLEASE FIX THE CPP BUG. diffChars received strings that were too long. Returning the trivial diff.", t.length, e.length), [{
    value: t,
    removed: !0
  }, {
    value: e,
    added: !0
  }]) : hbE.diff(t, e, n);
}
E1t(), Da();
function pbE(t) {
  let e = "",
    n = "",
    i = "",
    r = 0;
  const s = [],
    o = [],
    a = l => {
      let c = i.split(`
`),
        u = e.split(`
`).length - 1;
      if (l !== "" && !l.startsWith(`
`) && c.length > 0) {
        const d = c.pop();
        let h;
        c.length > 0 ? h = 1 : h = (e.split(`
`).at(-1)?.length ?? 0) + 1, d !== void 0 && d !== "" && s.push({
          lineNumber: u,
          column: h,
          value: d
        }), u -= 1;
      } else {
        const d = c.shift();
        if (d !== void 0 && d !== "") {
          const p = e.split(`
`).at(-1)?.length ?? 0;
          s.push({
            lineNumber: u,
            column: p + 1,
            value: d
          });
        }
      }
      if (c.length > 0) for (const d of c) o.push({
        beforeLineNumber: u,
        indexInMultilineAddition: r++,
        value: d
      });
    };
  for (const l of t) l.added ? i += l.value : (i !== "" && (a(l.value), n += i, i = ""), e += l.value, n += l.value);
  return i !== "" && a(""), {
    inlineModifications: s,
    fullLineModifications: o
  };
}
function mbE(t, e) {
  return !!(t.fullLineModifications.some(i => i.beforeLineNumber < e.lineNumber && i.content.trim() !== "") || t.inlineModifications.filter(i => i.lineNumber === e.lineNumber).some(i => i.startColumn < e.column));
}
function fbE(t, e, n, i, r) {
  const s = r === `\r
` ? t.map(u => u.value.includes(`\r
`) ? {
      ...u,
      value: u.value.replace(/\r\n/g, `
`)
    } : u) : t,
    {
      inlineModifications: o,
      fullLineModifications: a
    } = pbE(s),
    l = [];
  for (const u of a) l.push({
    beforeLineNumber: u.beforeLineNumber + e,
    indexInMultilineAddition: u.indexInMultilineAddition,
    content: u.value,
    decorations: [new kZ(1, u.value.length + 1, "ghost-text syntax-highlighted cursor-ghost-text", 0)]
  });
  const c = o.map(u => ({
    lineNumber: u.lineNumber + e,
    startColumn: u.column,
    newValue: u.value,
    oldValue: ""
  }));
  return mbE({
    inlineModifications: c,
    fullLineModifications: l
  }, n) ? {
    success: !1,
    inlineModifications: c,
    fullLineModifications: l
  } : {
    success: !0,
    inlineModifications: c,
    fullLineModifications: l
  };
}
function ozs(t, e, n) {
  const r = Fpn(t, `
`),
    s = Fpn(e, `
`),
    o = vbE(r, s, `
`),
    a = [],
    l = [];
  let c = [];
  const u = () => {
    if (c.length > 0) {
      const d = c.filter(g => g.removed).map(g => g.value).join(""),
        h = c.filter(g => g.added).map(g => g.value).join(""),
        p = cbE(d, h, {}, !1),
        f = w9c(d, h, {});
      a.push(...p), l.push(...f), c = [];
    }
  };
  for (const d of o) d.added || d.removed ? c.push(d) : (u(), a.push(d), l.push(d));
  if (u(), n === `\r
`) for (const d of [...a, ...l]) d.value.includes(`
`) && (d.value = d.value.replace(/\n/g, `\r
`));
  return {
    wordDiffs: a,
    charDiffs: l
  };
}
function gbE(t, e, n) {
  const i = t.split(n),
    r = e.split(n);
  let s = 0;
  for (; s < i.length && s < r.length && i[s] === r[s];) s++;
  const o = i.slice(s),
    a = r.slice(s);
  return {
    trimmedOldLines: o,
    trimmedNewLines: a,
    startIndex: s,
    removedStartLines: i.slice(0, s)
  };
}
function vbE(t, e, n) {
  const {
      trimmedOldLines: i,
      trimmedNewLines: r,
      startIndex: s,
      removedStartLines: o
    } = gbE(t, e, n),
    a = [],
    l = i,
    c = r;
  s > 0 && (a.push({
    value: o.join(n)
  }), i.length > 0 && r.length > 0 ? a[0].value += n : i.length > 0 ? l.unshift("") : r.length > 0 && c.unshift(""));
  const u = _bE(l, c),
    d = bbE(u, l, c),
    h = ybE(d);
  return a.push(...SbE(h)), a;
}
function _bE(t, e) {
  const n = t.length + 1,
    i = e.length + 1,
    r = Array.from({
      length: n
    }, () => Array(i).fill(0));
  for (let s = 1; s < n; s++) for (let o = 1; o < i; o++) t[s - 1] === e[o - 1] ? r[s][o] = r[s - 1][o - 1] + 1 : r[s][o] = Math.max(r[s - 1][o], r[s][o - 1]);
  return r;
}
function bbE(t, e, n) {
  const i = [];
  let r = e.length,
    s = n.length;
  for (; r > 0 || s > 0;) r > 0 && s > 0 && e[r - 1] === n[s - 1] ? (i.unshift({
    value: e[r - 1]
  }), r--, s--) : s > 0 && (r === 0 || t[r][s - 1] >= t[r - 1][s]) ? (i.unshift({
    added: !0,
    value: n[s - 1]
  }), s--) : r > 0 && (s === 0 || t[r][s - 1] < t[r - 1][s]) && (i.unshift({
    removed: !0,
    value: e[r - 1]
  }), r--);
  return i;
}
function ybE(t) {
  const e = [];
  let n = null;
  for (const i of t) n && n.added === i.added && n.removed === i.removed ? n.value += `
` + i.value : (n && e.push(n), n = {
    ...i
  });
  return n && e.push(n), e;
}
function SbE(t) {
  const e = [...t];
  for (let n = 0; n < t.length - 1; n++) {
    const i = t[n],
      r = t.find((o, a) => a > n && !o.added),
      s = t.find((o, a) => a > n && !o.removed);
    i.removed ? r && (e[n].value += `
`) : i.added ? s && (e[n].value += `
`) : r && s ? e[n].value += `
` : r ? r.value = `
` + r.value : s && (s.value = `
` + s.value);
  }
  return e.filter(n => n.value !== "");
}
kt(), Sn(), Ep(), Ss(), ta(), E(), Yve(), kt(), Js(), qn(), jl(), pb(), Nd(), Ja(), _Re(), Ep(), Vp(), Sn(), ss(), RC(), Vi(), Ss();
var kbE = 10;
function Mpb() {
  let t = "abcdefghijklmnopqrstuvwxyz",
    e = "";
  for (let n = 0; n < 10; n++) e += t.charAt(Math.floor(Math.random() * t.length));
  return e;
}