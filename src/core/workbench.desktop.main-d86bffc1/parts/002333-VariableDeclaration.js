var Zye = class extends Ee {
  constructor(e, t) {
    super(), this._editor = e, this._keybindingService = t, this._onClick = this._register(new be()), this.onClick = this._onClick.event, this._state = uIe.Hidden, this._gutterState = uIe.Hidden, this._iconClasses = [], this.lightbulbClasses = ["codicon-" + PMp.id, "codicon-" + OMp.id, "codicon-" + LMp.id, "codicon-" + NMp.id, "codicon-" + FMp.id], this.gutterDecoration = Zye.GUTTER_DECORATION, this._domNode = ze("div.lightBulbWidget"), this._domNode.role = "listbox", this._register(ZT.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModelContent(n => {
      const i = this._editor.getModel();
      (this.state.type !== 1 || !i || this.state.editorPosition.lineNumber >= i.getLineCount()) && this.hide(), (this.gutterState.type !== 1 || !i || this.gutterState.editorPosition.lineNumber >= i.getLineCount()) && this.gutterHide();
    })), this._register(S9e(this._domNode, n => {
      if (this.state.type !== 1) return;
      this._editor.focus(), n.preventDefault();
      const {
          top: i,
          height: r
        } = Nk(this._domNode),
        s = this._editor.getOption(68);
      let o = Math.floor(s / 3);
      this.state.widgetPosition.position !== null && this.state.widgetPosition.position.lineNumber < this.state.editorPosition.lineNumber && (o += s), this._onClick.fire({
        x: n.posx,
        y: i + r + o,
        actions: this.state.actions,
        trigger: this.state.trigger
      });
    })), this._register(Yt(this._domNode, "mouseenter", n => {
      (n.buttons & 1) === 1 && this.hide();
    })), this._register(It.runAndSubscribe(this._keybindingService.onDidUpdateKeybindings, () => {
      this._preferredKbLabel = this._keybindingService.lookupKeybinding(IMp)?.getLabel() ?? void 0, this._quickFixKbLabel = this._keybindingService.lookupKeybinding(gqo)?.getLabel() ?? void 0, this._updateLightBulbTitleAndIcon();
    })), this._register(this._editor.onMouseDown(async n => {
      if (!n.target.element || !this.lightbulbClasses.some(a => n.target.element && n.target.element.classList.contains(a)) || this.gutterState.type !== 1) return;
      this._editor.focus();
      const {
          top: i,
          height: r
        } = Nk(n.target.element),
        s = this._editor.getOption(68);
      let o = Math.floor(s / 3);
      this.gutterState.widgetPosition.position !== null && this.gutterState.widgetPosition.position.lineNumber < this.gutterState.editorPosition.lineNumber && (o += s), this._onClick.fire({
        x: n.event.posx,
        y: i + r + o,
        actions: this.gutterState.actions,
        trigger: this.gutterState.trigger
      });
    }));
  }
  dispose() {
    super.dispose(), this._editor.removeContentWidget(this), this._gutterDecorationID && this._removeGutterDecoration(this._gutterDecorationID);
  }
  getId() {
    return "LightBulbWidget";
  }
  getDomNode() {
    return this._domNode;
  }
  getPosition() {
    return this._state.type === 1 ? this._state.widgetPosition : null;
  }
  update(e, t, n) {
    if (e.validActions.length <= 0) return this.gutterHide(), this.hide();
    if (!this._editor.hasTextFocus()) return this.gutterHide(), this.hide();
    if (!this._editor.getOptions().get(66).enabled) return this.gutterHide(), this.hide();
    const s = this._editor.getModel();
    if (!s) return this.gutterHide(), this.hide();
    const {
        lineNumber: o,
        column: a
      } = s.validatePosition(n),
      c = s.getOptions().tabSize,
      l = this._editor.getOptions().get(52),
      u = s.getLineContent(o),
      h = Uwi(u, c),
      p = l.spaceWidth * h > 22,
      g = x => x > 2 && this._editor.getTopForLineNumber(x) === this._editor.getTopForLineNumber(x - 1),
      f = this._editor.getLineDecorations(o);
    let v = !1;
    if (f) for (const x of f) {
      const A = x.options.glyphMarginClassName;
      if (A && !this.lightbulbClasses.some(M => A.includes(M))) {
        v = !0;
        break;
      }
    }
    let b = o,
      y = 1;
    if (!p) {
      const x = A => {
        const M = s.getLineContent(A);
        return /^\s*$|^\s+/.test(M) || M.length <= y;
      };
      if (o > 1 && !g(o - 1)) {
        const A = s.getLineCount(),
          M = o === A,
          D = o > 1 && x(o - 1),
          L = !M && x(o + 1),
          O = x(o),
          F = !L && !D;
        if (!L && !D && !v) return this.gutterState = new uIe.Showing(e, t, n, {
          position: {
            lineNumber: b,
            column: y
          },
          preference: Zye._posPref
        }), this.renderGutterLightbub(), this.hide();
        D || M || D && !O ? b -= 1 : (L || F && O) && (b += 1);
      } else if (o === 1 && (o === s.getLineCount() || !x(o + 1) && !x(o))) {
        if (this.gutterState = new uIe.Showing(e, t, n, {
          position: {
            lineNumber: b,
            column: y
          },
          preference: Zye._posPref
        }), v) this.gutterHide();else return this.renderGutterLightbub(), this.hide();
      } else if (o < s.getLineCount() && !g(o + 1)) b += 1;else if (a * l.spaceWidth < 22) return this.hide();
      y = /^\S\s*$/.test(s.getLineContent(b)) ? 2 : 1;
    }
    this.state = new uIe.Showing(e, t, n, {
      position: {
        lineNumber: b,
        column: y
      },
      preference: Zye._posPref
    }), this._gutterDecorationID && (this._removeGutterDecoration(this._gutterDecorationID), this.gutterHide());
    const w = e.validActions,
      E = e.validActions[0].action.kind;
    if (w.length !== 1 || !E) {
      this._editor.layoutContentWidget(this);
      return;
    }
    this._editor.layoutContentWidget(this);
  }
  hide() {
    this.state !== uIe.Hidden && (this.state = uIe.Hidden, this._editor.layoutContentWidget(this));
  }
  gutterHide() {
    this.gutterState !== uIe.Hidden && (this._gutterDecorationID && this._removeGutterDecoration(this._gutterDecorationID), this.gutterState = uIe.Hidden);
  }
  get state() {
    return this._state;
  }
  set state(e) {
    this._state = e, this._updateLightBulbTitleAndIcon();
  }
  get gutterState() {
    return this._gutterState;
  }
  set gutterState(e) {
    this._gutterState = e, this._updateGutterLightBulbTitleAndIcon();
  }
  _updateLightBulbTitleAndIcon() {
    if (this._domNode.classList.remove(...this._iconClasses), this._iconClasses = [], this.state.type !== 1) return;
    let e,
      t = !1;
    this.state.actions.allAIFixes ? (e = Oe.sparkleFilled, this.state.actions.validActions.length === 1 && (t = !0)) : this.state.actions.hasAutoFix ? this.state.actions.hasAIFix ? e = Oe.lightbulbSparkleAutofix : e = Oe.lightbulbAutofix : this.state.actions.hasAIFix ? e = Oe.lightbulbSparkle : e = Oe.lightBulb, this._updateLightbulbTitle(this.state.actions.hasAutoFix, t), this._iconClasses = Ft.asClassNameArray(e), this._domNode.classList.add(...this._iconClasses);
  }
  _updateGutterLightBulbTitleAndIcon() {
    if (this.gutterState.type !== 1) return;
    let e,
      t = !1;
    this.gutterState.actions.allAIFixes ? (e = FMp, this.gutterState.actions.validActions.length === 1 && (t = !0)) : this.gutterState.actions.hasAutoFix ? this.gutterState.actions.hasAIFix ? e = OMp : e = LMp : this.gutterState.actions.hasAIFix ? e = NMp : e = PMp, this._updateLightbulbTitle(this.gutterState.actions.hasAutoFix, t);
    const n = Zd.register({
      description: "codicon-gutter-lightbulb-decoration",
      glyphMarginClassName: Ft.asClassName(e),
      glyphMargin: {
        position: MU.Left
      },
      stickiness: 1
    });
    this.gutterDecoration = n;
  }
  renderGutterLightbub() {
    const e = this._editor.getSelection();
    e && (this._gutterDecorationID === void 0 ? this._addGutterDecoration(e.startLineNumber) : this._updateGutterDecoration(this._gutterDecorationID, e.startLineNumber));
  }
  _addGutterDecoration(e) {
    this._editor.changeDecorations(t => {
      this._gutterDecorationID = t.addDecoration(new _t(e, 0, e, 0), this.gutterDecoration);
    });
  }
  _removeGutterDecoration(e) {
    this._editor.changeDecorations(t => {
      t.removeDecoration(e), this._gutterDecorationID = void 0;
    });
  }
  _updateGutterDecoration(e, t) {
    this._editor.changeDecorations(n => {
      n.changeDecoration(e, new _t(t, 0, t, 0)), n.changeDecorationOptions(e, this.gutterDecoration);
    });
  }
  _updateLightbulbTitle(e, t) {
    this.state.type === 1 && (t ? this.title = k(1015, null, this.state.actions.validActions[0].action.title) : e && this._preferredKbLabel ? this.title = k(1016, null, this._preferredKbLabel) : !e && this._quickFixKbLabel ? this.title = k(1017, null, this._quickFixKbLabel) : e || (this.title = k(1018, null)));
  }
  set title(e) {
    this._domNode.title = e;
  }
};
Zye.GUTTER_DECORATION = Zd.register({
  description: "codicon-gutter-lightbulb-decoration",
  glyphMarginClassName: Ft.asClassName(Oe.lightBulb),
  glyphMargin: {
    position: MU.Left
  },
  stickiness: 1
}), Zye.ID = "editor.contrib.lightbulbWidget", Zye._posPref = [0], Zye = re([C(1, Yr)], Zye);
var iTb = "quickfix-edit-highlight",
  J8 = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u) {
      super(), this._commandService = o, this._configurationService = a, this._actionWidgetService = c, this._instantiationService = l, this._progressService = u, this._activeCodeActions = this._register(new on()), this._showDisabled = !1, this._onDidChangeCodeActions = this._register(new be()), this.onDidChangeCodeActions = this._onDidChangeCodeActions.event, this._onDidApplyCodeAction = this._register(new be()), this.onDidApplyCodeAction = this._onDidApplyCodeAction.event, this._disposed = !1, this._editor = e, this._model = this._register(new nTb(this._editor, r.codeActionProvider, t, n, s, a)), this._register(this._model.onDidChangeState(h => this.update(h))), this._lightBulbWidget = new zf(() => {
        const h = this._editor.getContribution(Zye.ID);
        return h && this._register(h.onClick(p => this.showCodeActionsFromLightbulb(p.actions, p))), h;
      }), this._resolver = i.createInstance(rHn), this._register(this._editor.onDidLayoutChange(() => this._actionWidgetService.hide()));
    }
    static get(e) {
      return e.getContribution(J8.ID);
    }
    dispose() {
      this._disposed = !0, super.dispose();
    }
    async showCodeActionsFromLightbulb(e, t) {
      if (e.allAIFixes && e.validActions.length === 1) {
        const n = e.validActions[0];
        await this.applyCodeAction(n, !1, !1, Xye.FromAILightbulb);
        return;
      }
      await this.showCodeActionList(e, t, {
        includeDisabledActions: !1,
        fromLightbulb: !0
      });
    }
    showCodeActions(e, t, n) {
      return this.showCodeActionList(t, n, {
        includeDisabledActions: !1,
        fromLightbulb: !1
      });
    }
    hideCodeActions() {
      this._actionWidgetService.hide();
    }
    manualTriggerAtCurrentPosition(e, t, n, i) {
      if (!this._editor.hasModel()) return;
      y2.get(this._editor)?.closeMessage();
      const r = this._editor.getPosition();
      this._trigger({
        type: 1,
        triggerAction: t,
        filter: n,
        autoApply: i,
        context: {
          notAvailableMessage: e,
          position: r
        }
      });
    }
    _trigger(e) {
      return this._model.trigger(e);
    }
    async applyCodeAction(e, t, n, i) {
      const r = this._progressService.show(!0, 500);
      try {
        await this._instantiationService.invokeFunction(RIt, e, i, {
          preview: n,
          editor: this._editor
        });
      } finally {
        t && this._trigger({
          type: 2,
          triggerAction: D4.QuickFix,
          filter: {}
        }), r.done();
      }
    }
    hideLightBulbWidget() {
      this._lightBulbWidget.rawValue?.hide(), this._lightBulbWidget.rawValue?.gutterHide();
    }
    async update(e) {
      if (e.type !== qst.Type.Triggered) {
        this.hideLightBulbWidget();
        return;
      }
      let t;
      try {
        t = await e.actions;
      } catch (i) {
        Vr(i);
        return;
      }
      if (this._disposed) return;
      if (this._editor.getSelection()?.startLineNumber !== e.position.lineNumber) {
        e.trigger.type === 1 && t.dispose();
        return;
      }
      if (this._editor.getOption(66).enabled !== yBt.Off && this._lightBulbWidget.value?.update(t, e.trigger, e.position), e.trigger.type === 1) {
        if (e.trigger.filter?.include) {
          const r = this.tryGetValidActionToApply(e.trigger, t);
          if (r) {
            try {
              this.hideLightBulbWidget(), await this.applyCodeAction(r, !1, !1, Xye.FromCodeActions);
            } finally {
              t.dispose();
            }
            return;
          }
          if (e.trigger.context) {
            const s = this.getInvalidActionThatWouldHaveBeenApplied(e.trigger, t);
            if (s && s.action.disabled) {
              y2.get(this._editor)?.showMessage(s.action.disabled, e.trigger.context.position), t.dispose();
              return;
            }
          }
        }
        const i = !!e.trigger.filter?.include;
        if (e.trigger.context && (!t.allActions.length || !i && !t.validActions.length)) {
          y2.get(this._editor)?.showMessage(e.trigger.context.notAvailableMessage, e.trigger.context.position), this._activeCodeActions.value = t, this._onDidChangeCodeActions.fire(t), t.dispose();
          return;
        }
        this._activeCodeActions.value = t, this._onDidChangeCodeActions.fire(t), this.showCodeActionList(t, this.toCoords(e.position), {
          includeDisabledActions: i,
          fromLightbulb: !1
        });
      } else this._actionWidgetService.isVisible ? t.dispose() : (this._activeCodeActions.value = t, this._onDidChangeCodeActions.fire(t));
    }
    getInvalidActionThatWouldHaveBeenApplied(e, t) {
      if (t.allActions.length && (e.autoApply === "first" && t.validActions.length === 0 || e.autoApply === "ifSingle" && t.allActions.length === 1)) return t.allActions.find(({
        action: n
      }) => n.disabled);
    }
    tryGetValidActionToApply(e, t) {
      if (t.validActions.length && (e.autoApply === "first" && t.validActions.length > 0 || e.autoApply === "ifSingle" && t.validActions.length === 1)) return t.validActions[0];
    }
    async showCodeActionList(e, t, n) {
      const i = this._editor.createDecorationsCollection(),
        r = this._editor.getDomNode();
      if (!r) return;
      const s = n.includeDisabledActions && (this._showDisabled || e.validActions.length === 0) ? e.allActions : e.validActions;
      if (!s.length) return;
      const o = Yn.isIPosition(t) ? this.toCoords(t) : t,
        a = {
          onSelect: async (c, l) => {
            this.applyCodeAction(c, !0, !!l, n.fromLightbulb ? Xye.FromAILightbulb : Xye.FromCodeActions), this._actionWidgetService.hide(!1), i.clear();
          },
          onHide: c => {
            this._editor?.focus(), i.clear();
          },
          onHover: async (c, l) => {
            if (l.isCancellationRequested) return;
            let u = !1;
            const h = c.action.kind;
            if (h) {
              const p = new Ck(h);
              u = [lv.RefactorExtract, lv.RefactorInline, lv.RefactorRewrite, lv.RefactorMove, lv.Source].some(f => f.contains(p));
            }
            return {
              canPreview: u || !!c.action.edit?.edits.length
            };
          },
          onFocus: c => {
            if (c && c.action) {
              const l = c.action.ranges,
                u = c.action.diagnostics;
              if (i.clear(), l && l.length > 0) {
                const h = u && u?.length > 1 ? u.map(p => ({
                  range: p,
                  options: J8.DECORATION
                })) : l.map(p => ({
                  range: p,
                  options: J8.DECORATION
                }));
                i.set(h);
              } else if (u && u.length > 0) {
                const h = u.map(g => ({
                  range: g,
                  options: J8.DECORATION
                }));
                i.set(h);
                const p = u[0];
                if (p.startLineNumber && p.startColumn) {
                  const g = this._editor.getModel()?.getWordAtPosition({
                    lineNumber: p.startLineNumber,
                    column: p.startColumn
                  })?.word;
                  _x(k(999, null, g, p.startLineNumber, p.startColumn));
                }
              }
            } else i.clear();
          }
        };
      this._actionWidgetService.show("codeActionWidget", !0, eTb(s, this._shouldShowHeaders(), this._resolver.getResolver()), a, o, r, this._getActionBarActions(e, t, n));
    }
    toCoords(e) {
      if (!this._editor.hasModel()) return {
        x: 0,
        y: 0
      };
      this._editor.revealPosition(e, 1), this._editor.render();
      const t = this._editor.getScrolledVisiblePosition(e),
        n = this._editor.getDomNode();
      if (!t || !n) return {
        x: 0,
        y: 0
      };
      const i = Nk(n),
        r = i.left + t.left,
        s = i.top + t.top + t.height;
      return {
        x: r,
        y: s
      };
    }
    _shouldShowHeaders() {
      const e = this._editor?.getModel();
      return this._configurationService.getValue("editor.codeActionWidget.showHeaders", {
        resource: e?.uri
      });
    }
    _getActionBarActions(e, t, n) {
      if (n.fromLightbulb) return [];
      const i = e.documentation.map(r => ({
        id: r.id,
        label: r.title,
        tooltip: r.tooltip ?? "",
        class: void 0,
        enabled: !0,
        run: () => this._commandService.executeCommand(r.id, ...(r.arguments ?? []))
      }));
      return n.includeDisabledActions && e.validActions.length > 0 && e.allActions.length !== e.validActions.length && i.push(this._showDisabled ? {
        id: "hideMoreActions",
        label: k(1e3, null),
        enabled: !0,
        tooltip: "",
        class: void 0,
        run: () => (this._showDisabled = !1, this.showCodeActionList(e, t, n))
      } : {
        id: "showMoreActions",
        label: k(1001, null),
        enabled: !0,
        tooltip: "",
        class: void 0,
        run: () => (this._showDisabled = !0, this.showCodeActionList(e, t, n))
      }), i;
    }
  };
J8.ID = "editor.contrib.codeActionController", J8.DECORATION = Zd.register({
  description: "quickfix-highlight",
  className: iTb
}), J8 = re([C(1, tT), C(2, Tn), C(3, wt), C(4, sl), C(5, _2), C(6, Wn), C(7, qt), C(8, GHe), C(9, wt), C(10, _2)], J8), yx((e, t) => {
  ((r, s) => {
    s && t.addRule(`.monaco-editor ${r} { background-color: ${s}; }`);
  })(".quickfix-edit-highlight", e.getColor(ose));
  const i = e.getColor(M9e);
  i && t.addRule(`.monaco-editor .quickfix-edit-highlight { border: 1px ${ase(e.type) ? "dotted" : "solid"} ${i}; box-sizing: border-box; }`);
});
function oHn(e) {
  return he.regex(MMp.keys()[0], new RegExp("(\\s|^)" + KC(e.value) + "\\b"));
}
var Sqo = {
  type: "object",
  defaultSnippets: [{
    body: {
      kind: ""
    }
  }],
  properties: {
    kind: {
      type: "string",
      description: k(967, null)
    },
    apply: {
      type: "string",
      description: k(968, null),
      default: "ifSingle",
      enum: ["first", "ifSingle", "never"],
      enumDescriptions: [k(969, null), k(970, null), k(971, null)]
    },
    preferred: {
      type: "boolean",
      default: !1,
      description: k(972, null)
    }
  }
};
function MIt(e, t, n, i, r = D4.Default) {
  e.hasModel() && J8.get(e)?.manualTriggerAtCurrentPosition(t, r, n, i);
}
var rTb = class extends Ka {
    constructor() {
      super({
        id: gqo,
        label: De(989, "Quick Fix..."),
        precondition: he.and(mn.writable, mn.hasCodeActionsProvider),
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | ve.Period,
          weight: 100
        }
      });
    }
    run(e, t) {
      return MIt(t, k(973, null), void 0, void 0, D4.QuickFix);
    }
  },
  sTb = class extends h2 {
    constructor() {
      super({
        id: mqo,
        precondition: he.and(mn.writable, mn.hasCodeActionsProvider),
        metadata: {
          description: "Trigger a code action",
          args: [{
            name: "args",
            schema: Sqo
          }]
        }
      });
    }
    runEditorCommand(e, t, n) {
      const i = Cgr.fromUser(n, {
        kind: Ck.Empty,
        apply: "ifSingle"
      });
      return MIt(t, typeof n?.kind == "string" ? i.preferred ? k(974, null, n.kind) : k(975, null, n.kind) : i.preferred ? k(976, null) : k(977, null), {
        include: i.kind,
        includeSourceActions: !0,
        onlyIncludePreferredActions: i.preferred
      }, i.apply);
    }
  },
  oTb = class extends Ka {
    constructor() {
      super({
        id: fqo,
        label: De(990, "Refactor..."),
        precondition: he.and(mn.writable, mn.hasCodeActionsProvider),
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.CtrlCmd | Me.Shift | ve.KeyR,
          mac: {
            primary: Me.WinCtrl | Me.Shift | ve.KeyR
          },
          weight: 100
        },
        contextMenuOpts: {
          group: "1_modification",
          order: 2,
          when: he.and(mn.writable, oHn(lv.Refactor))
        },
        metadata: {
          description: "Refactor...",
          args: [{
            name: "args",
            schema: Sqo
          }]
        }
      });
    }
    run(e, t, n) {
      const i = Cgr.fromUser(n, {
        kind: lv.Refactor,
        apply: "never"
      });
      return MIt(t, typeof n?.kind == "string" ? i.preferred ? k(978, null, n.kind) : k(979, null, n.kind) : i.preferred ? k(980, null) : k(981, null), {
        include: lv.Refactor.contains(i.kind) ? i.kind : Ck.None,
        onlyIncludePreferredActions: i.preferred
      }, i.apply, D4.Refactor);
    }
  },
  aTb = class extends Ka {
    constructor() {
      super({
        id: vqo,
        label: De(991, "Source Action..."),
        precondition: he.and(mn.writable, mn.hasCodeActionsProvider),
        contextMenuOpts: {
          group: "1_modification",
          order: 2.1,
          when: he.and(mn.writable, oHn(lv.Source))
        },
        metadata: {
          description: "Source Action...",
          args: [{
            name: "args",
            schema: Sqo
          }]
        }
      });
    }
    run(e, t, n) {
      const i = Cgr.fromUser(n, {
        kind: lv.Source,
        apply: "never"
      });
      return MIt(t, typeof n?.kind == "string" ? i.preferred ? k(982, null, n.kind) : k(983, null, n.kind) : i.preferred ? k(984, null) : k(985, null), {
        include: lv.Source.contains(i.kind) ? i.kind : Ck.None,
        includeSourceActions: !0,
        onlyIncludePreferredActions: i.preferred
      }, i.apply, D4.SourceAction);
    }
  },
  cTb = class extends Ka {
    constructor() {
      super({
        id: _qo,
        label: De(992, "Organize Imports"),
        precondition: he.and(mn.writable, oHn(lv.SourceOrganizeImports)),
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.Shift | Me.Alt | ve.KeyO,
          weight: 100
        },
        metadata: {
          description: De(993, "Organize imports in the current file. Also called 'Optimize Imports' by some tools")
        }
      });
    }
    run(e, t) {
      return MIt(t, k(986, null), {
        include: lv.SourceOrganizeImports,
        includeSourceActions: !0
      }, "ifSingle", D4.OrganizeImports);
    }
  },
  lTb = class extends Ka {
    constructor() {
      super({
        id: bqo,
        label: De(994, "Fix All"),
        precondition: he.and(mn.writable, oHn(lv.SourceFixAll))
      });
    }
    run(e, t) {
      return MIt(t, k(987, null), {
        include: lv.SourceFixAll,
        includeSourceActions: !0
      }, "ifSingle", D4.FixAll);
    }
  },
  uTb = class extends Ka {
    constructor() {
      super({
        id: IMp,
        label: De(995, "Auto Fix..."),
        precondition: he.and(mn.writable, oHn(lv.QuickFix)),
        kbOpts: {
          kbExpr: mn.textInputFocus,
          primary: Me.Alt | Me.Shift | ve.Period,
          mac: {
            primary: Me.CtrlCmd | Me.Alt | ve.Period
          },
          weight: 100
        }
      });
    }
    run(e, t) {
      return MIt(t, k(988, null), {
        include: lv.QuickFix,
        onlyIncludePreferredActions: !0
      }, "ifSingle", D4.AutoFix);
    }
  };
ut(), _h(), pr(), vp(J8.ID, J8, 3), vp(Zye.ID, Zye, 4), vo(rTb), vo(oTb), vo(aTb), vo(cTb), vo(uTb), vo(lTb), Hc(new sTb()), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    "editor.codeActionWidget.showHeaders": {
      type: "boolean",
      scope: 6,
      description: k(996, null),
      default: !0
    }
  }
}), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    "editor.codeActionWidget.includeNearbyQuickFixes": {
      type: "boolean",
      scope: 6,
      description: k(997, null),
      default: !0
    }
  }
}), yn.as(gu.Configuration).registerConfiguration({
  ...lIe,
  properties: {
    "editor.codeActions.triggerOnFocusChange": {
      type: "boolean",
      scope: 6,
      markdownDescription: k(998, null, "`#editor.codeActionsOnSave#`", "`#files.autoSave#`", "`afterDelay`", "`always`"),
      default: !1
    }
  }
}), I(), gn(), ii(), we(), jft(), Cc(), d1(), wd(), I(), Lr(), ii(), we(), Ir(), Qt(), Gl(), wi(), Ih();
var kqo = class WZm extends Ee {
  constructor() {
    super(...arguments), this.lenses = [], this._lists = this._register(new on());
  }
  dispose() {
    this !== WZm.Empty && super.dispose();
  }
  get isDisposed() {
    return this._store.isDisposed;
  }
  add(t, n) {
    o$(t) && (this._lists.value ??= new We(), this._lists.value.add(t));
    for (const i of t.lenses) this.lenses.push({
      symbol: i,
      provider: n
    });
  }
};
kqo.Empty = $O(new kqo());
var Egr = kqo;
async function BMp(e, t, n) {
  const i = e.ordered(t),
    r = new Map(),
    s = new Egr(),
    o = i.map(async (a, c) => {
      r.set(a, c);
      try {
        const l = await Promise.resolve(a.provideCodeLenses(t, n));
        l && s.add(l, a);
      } catch (l) {
        s1(l);
      }
    });
  return await Promise.all(o), n.isCancellationRequested ? (s.dispose(), Egr.Empty) : (s.lenses = s.lenses.sort((a, c) => a.symbol.range.startLineNumber < c.symbol.range.startLineNumber ? -1 : a.symbol.range.startLineNumber > c.symbol.range.startLineNumber ? 1 : r.get(a.provider) < r.get(c.provider) ? -1 : r.get(a.provider) > r.get(c.provider) ? 1 : a.symbol.range.startColumn < c.symbol.range.startColumn ? -1 : a.symbol.range.startColumn > c.symbol.range.startColumn ? 1 : 0), s);
}
xi.registerCommand("_executeCodeLensProvider", function (e, ...t) {
  let [n, i] = t;
  Pm(Ae.isUri(n)), Pm(typeof i == "number" || !i);
  const {
      codeLensProvider: r
    } = e.get(sl),
    s = e.get(yc).getModel(n);
  if (!s) throw C_();
  const o = [],
    a = new We();
  return vV(BMp(r, s, ur.None), a).then(c => {
    const l = [];
    for (const u of c.lenses) i == null || u.symbol.command ? o.push(u.symbol) : i-- > 0 && u.provider.resolveCodeLens && l.push(Promise.resolve(u.provider.resolveCodeLens(s, u.symbol, ur.None)).then(h => o.push(h || u.symbol)));
    return Promise.all(l);
  }).then(() => o).finally(() => {
    setTimeout(() => a.dispose(), 100);
  });
}), I(), Ct(), lc(), rr(), Mn(), nt(), Vn(), ro(), Jt();
var UMp = vn("ICodeLensCache"),
  $Mp = class {
    constructor(e, t) {
      this.lineCount = e, this.data = t;
    }
  },
  wqo = class {
    constructor(e) {
      this._fakeProvider = new class {
        provideCodeLenses() {
          throw new Error("not supported");
        }
      }(), this._cache = new ug(20, .75);
      const t = "codelens/cache";
      YO(rn, () => e.remove(t, 1));
      const n = "codelens/cache2",
        i = e.get(n, 1, "{}");
      this._deserialize(i);
      const r = It.filter(e.onWillSaveState, s => s.reason === TY.SHUTDOWN);
      It.once(r)(s => {
        e.store(n, this._serialize(), 1, 1);
      });
    }
    put(e, t) {
      const n = t.lenses.map(s => ({
          range: s.symbol.range,
          command: s.symbol.command && {
            id: "",
            title: s.symbol.command?.title
          }
        })),
        i = new Egr();
      i.add({
        lenses: n
      }, this._fakeProvider);
      const r = new $Mp(e.getLineCount(), i);
      this._cache.set(e.uri.toString(), r);
    }
    get(e) {
      const t = this._cache.get(e.uri.toString());
      return t && t.lineCount === e.getLineCount() ? t.data : void 0;
    }
    delete(e) {
      this._cache.delete(e.uri.toString());
    }
    _serialize() {
      const e = Object.create(null);
      for (const [t, n] of this._cache) {
        const i = new Set();
        for (const r of n.data.lenses) i.add(r.symbol.range.startLineNumber);
        e[t] = {
          lineCount: n.lineCount,
          lines: [...i.values()]
        };
      }
      return JSON.stringify(e);
    }
    _deserialize(e) {
      try {
        const t = JSON.parse(e);
        for (const n in t) {
          const i = t[n],
            r = [];
          for (const o of i.lines) r.push({
            range: new _t(o, 1, o, 11)
          });
          const s = new Egr();
          s.add({
            lenses: r
          }, this._fakeProvider), this._cache.set(n, new $Mp(i.lineCount, s));
        }
      } catch {}
    }
  };
wqo = re([C(0, _n)], wqo), un(UMp, wqo, 1), I(), Jt(), NE(), aN(), rr(), Av();
var dTb = class {
    constructor(e, t, n) {
      this.afterColumn = Sy.MAX_SAFE_SMALL_INTEGER, this.afterLineNumber = e, this.heightInPx = t, this._onHeight = n, this.suppressMouseDown = !0, this.domNode = document.createElement("div");
    }
    onComputedHeight(e) {
      this._lastHeight === void 0 ? this._lastHeight = e : this._lastHeight !== e && (this._lastHeight = e, this._onHeight());
    }
    isVisible() {
      return this._lastHeight !== 0 && this.domNode.hasAttribute("monaco-visible-view-zone");
    }
  },
  HMp = class GUa {
    constructor(t, n) {
      this.allowEditorOverflow = !1, this.suppressMouseDown = !0, this._commands = new Map(), this._isEmpty = !0, this._editor = t, this._id = `codelens.widget-${GUa._idPool++}`, this.updatePosition(n), this._domNode = document.createElement("span"), this._domNode.className = "codelens-decoration";
    }
    withCommands(t, n) {
      this._commands.clear();
      const i = [];
      let r = !1;
      for (let s = 0; s < t.length; s++) {
        const o = t[s];
        if (o && (r = !0, o.command)) {
          const a = bS(o.command.title.trim());
          if (o.command.id) {
            const c = `c${GUa._idPool++}`;
            i.push(ze("a", {
              id: c,
              title: o.command.tooltip,
              role: "button"
            }, ...a)), this._commands.set(c, o.command);
          } else i.push(ze("span", {
            title: o.command.tooltip
          }, ...a));
          s + 1 < t.length && i.push(ze("span", void 0, "\xA0|\xA0"));
        }
      }
      r ? (Cp(this._domNode, ...i), this._isEmpty && n && this._domNode.classList.add("fadein"), this._isEmpty = !1) : Cp(this._domNode, ze("span", void 0, "no commands"));
    }
    getCommand(t) {
      return t.parentElement === this._domNode ? this._commands.get(t.id) : void 0;
    }
    getId() {
      return this._id;
    }
    getDomNode() {
      return this._domNode;
    }
    updatePosition(t) {
      const n = this._editor.getModel().getLineFirstNonWhitespaceColumn(t);
      this._widgetPosition = {
        position: {
          lineNumber: t,
          column: n
        },
        preference: [1]
      };
    }
    getPosition() {
      return this._widgetPosition || null;
    }
  };
HMp._idPool = 0;
var hTb = HMp,
  Cqo = class {
    constructor() {
      this._removeDecorations = [], this._addDecorations = [], this._addDecorationsCallbacks = [];
    }
    addDecoration(e, t) {
      this._addDecorations.push(e), this._addDecorationsCallbacks.push(t);
    }
    removeDecoration(e) {
      this._removeDecorations.push(e);
    }
    commit(e) {
      const t = e.deltaDecorations(this._removeDecorations, this._addDecorations);
      for (let n = 0, i = t.length; n < i; n++) this._addDecorationsCallbacks[n](t[n]);
    }
  },
  WMp = Zd.register({
    collapseOnReplaceEdit: !0,
    description: "codelens"
  }),
  GMp = class {
    constructor(e, t, n, i, r, s) {
      this._isDisposed = !1, this._editor = t, this._data = e, this._decorationIds = [];
      let o;
      const a = [];
      this._data.forEach((c, l) => {
        c.symbol.command && a.push(c.symbol), n.addDecoration({
          range: c.symbol.range,
          options: WMp
        }, u => this._decorationIds[l] = u), o ? o = _t.plusRange(o, c.symbol.range) : o = _t.lift(c.symbol.range);
      }), this._viewZone = new dTb(o.startLineNumber - 1, r, s), this._viewZoneId = i.addZone(this._viewZone), a.length > 0 && (this._createContentWidgetIfNecessary(), this._contentWidget.withCommands(a, !1));
    }
    _createContentWidgetIfNecessary() {
      this._contentWidget ? this._editor.layoutContentWidget(this._contentWidget) : (this._contentWidget = new hTb(this._editor, this._viewZone.afterLineNumber + 1), this._editor.addContentWidget(this._contentWidget));
    }
    dispose(e, t) {
      this._decorationIds.forEach(e.removeDecoration, e), this._decorationIds = [], t?.removeZone(this._viewZoneId), this._contentWidget && (this._editor.removeContentWidget(this._contentWidget), this._contentWidget = void 0), this._isDisposed = !0;
    }
    isDisposed() {
      return this._isDisposed;
    }
    isValid() {
      return this._decorationIds.some((e, t) => {
        const n = this._editor.getModel().getDecorationRange(e),
          i = this._data[t].symbol;
        return !!(n && _t.isEmpty(i.range) === n.isEmpty());
      });
    }
    updateCodeLensSymbols(e, t) {
      this._decorationIds.forEach(t.removeDecoration, t), this._decorationIds = [], this._data = e, this._data.forEach((n, i) => {
        t.addDecoration({
          range: n.symbol.range,
          options: WMp
        }, r => this._decorationIds[i] = r);
      });
    }
    updateHeight(e, t) {
      this._viewZone.heightInPx = e, t.layoutZone(this._viewZoneId), this._contentWidget && this._editor.layoutContentWidget(this._contentWidget);
    }
    computeIfNecessary(e) {
      if (!this._viewZone.isVisible()) return null;
      for (let t = 0; t < this._decorationIds.length; t++) {
        const n = e.getDecorationRange(this._decorationIds[t]);
        n && (this._data[t].symbol.range = n);
      }
      return this._data;
    }
    updateCommands(e) {
      this._createContentWidgetIfNecessary(), this._contentWidget.withCommands(e, !0);
      for (let t = 0; t < this._data.length; t++) {
        const n = e[t];
        if (n) {
          const {
            symbol: i
          } = this._data[t];
          i.command = n.command || i.command;
        }
      }
    }
    getCommand(e) {
      return this._contentWidget?.getCommand(e);
    }
    getLineNumber() {
      const e = this._editor.getModel().getDecorationRange(this._decorationIds[0]);
      return e ? e.startLineNumber : -1;
    }
    update(e) {
      if (this.isValid()) {
        const t = this._editor.getModel().getDecorationRange(this._decorationIds[0]);
        t && (this._viewZone.afterLineNumber = t.startLineNumber - 1, e.layoutZone(this._viewZoneId), this._contentWidget && (this._contentWidget.updatePosition(t.startLineNumber), this._editor.layoutContentWidget(this._contentWidget)));
      }
    }
    getItems() {
      return this._data;
    }
  };
ut(), wi(), tr(), tc(), Tve(), Ih();