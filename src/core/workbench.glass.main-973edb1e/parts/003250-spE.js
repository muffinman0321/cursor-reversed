function spE(t, e, n) {
  if (!e) return t.map(o => ({
    kind: "action",
    item: o,
    group: $ub,
    disabled: !!o.action.disabled,
    label: o.action.disabled || o.action.title,
    canPreview: !!o.action.edit?.edits.length
  }));
  const i = rpE.map(o => ({
    group: o,
    actions: []
  }));
  for (const o of t) {
    const a = o.action.kind ? new PC(o.action.kind) : PC.None;
    for (const l of i) if (l.group.kind.contains(a)) {
      l.actions.push(o);
      break;
    }
  }
  const r = i.find(o => o.group.kind === dS.QuickFix);
  if (r !== void 0) {
    r.actions.sort((a, l) => {
      const c = [Rqs],
        u = c.findIndex(h => a.action.title.includes(h)),
        d = c.findIndex(h => l.action.title.includes(h));
      return u === -1 && d === -1 ? 0 : u !== -1 && d === -1 ? 1 : u === -1 && d !== -1 ? -1 : u - d;
    });
    const o = r.actions.findIndex(a => a.action.title.trim() === Rqs);
    r.actions = r.actions.filter((a, l, c) => a.action.title.trim() !== Rqs || l === o).filter(a => !a.action.title.includes("using Copilot"));
  }
  const s = [];
  for (const o of i) if (o.actions.length) {
    s.push({
      kind: "header",
      group: o.group
    });
    for (const a of o.actions) {
      const l = o.group;
      s.push({
        kind: "action",
        item: a,
        group: a.action.title.trim() === Rqs ? {
          ...o.group,
          icon: yt.sparkle
        } : o.group,
        label: a.action.title,
        disabled: !!a.action.disabled,
        keybinding: n(a.action)
      });
    }
  }
  return s;
}
E(), Xn(), bi(), qt(), zve(), Ve(), Rr(), Vi(), u2(), qc(), wy();
var Hub = new pn("supportedCodeAction", ""),
  Wub = "_typescript.applyFixAllCodeAction",
  opE = class extends at {
    constructor(t, e, n, i = 250) {
      super(), this._editor = t, this._markerService = e, this._signalChange = n, this._delay = i, this._autoTriggerTimer = this._register(new ZE()), this._register(this._markerService.onMarkerChanged(r => this._onMarkerChanges(r))), this._register(this._editor.onDidChangeCursorPosition(() => this._tryAutoTrigger()));
    }
    trigger(t) {
      const e = this._getRangeOfSelectionUnlessWhitespaceEnclosed(t);
      this._signalChange(e ? {
        trigger: t,
        selection: e
      } : void 0);
    }
    _onMarkerChanges(t) {
      const e = this._editor.getModel();
      e && t.some(n => Xc(n, e.uri)) && this._tryAutoTrigger();
    }
    _tryAutoTrigger() {
      this._autoTriggerTimer.cancelAndSet(() => {
        this.trigger({
          type: 2,
          triggerAction: Bee.Default
        });
      }, this._delay);
    }
    _getRangeOfSelectionUnlessWhitespaceEnclosed(t) {
      if (!this._editor.hasModel()) return;
      const e = this._editor.getSelection();
      if (t.type === 1) return e;
      const n = this._editor.getOption(66).enabled;
      if (n !== v_n.Off) {
        {
          if (n === v_n.On) return e;
          if (n === v_n.OnCode) {
            if (!e.isEmpty()) return e;
            const r = this._editor.getModel(),
              {
                lineNumber: s,
                column: o
              } = e.getPosition(),
              a = r.getLineContent(s);
            if (a.length === 0) return;
            if (o === 1) {
              if (/\s/.test(a[0])) return;
            } else if (o === r.getLineMaxColumn(s)) {
              if (/\s/.test(a[a.length - 1])) return;
            } else if (/\s/.test(a[o - 2]) && /\s/.test(a[o - 1])) return;
          }
        }
        return e;
      }
    }
  },
  zDt;
(t => {
  let e;
  (i => {
    i[i.Empty = 0] = "Empty", i[i.Triggered = 1] = "Triggered";
  })(e = t.Type || (t.Type = {})), t.Empty = {
    type: 0
  };
  class n {
    constructor(r, s, o) {
      this.trigger = r, this.position = s, this._cancellablePromise = o, this.type = 1, this.actions = o.then(a => (this._resolvedActions = a, a)).catch(a => {
        if (Ra(a)) return hqi;
        throw a;
      });
    }
    cancel() {
      this._cancellablePromise.cancel();
    }
    disposeResolvedActions() {
      this._resolvedActions?.dispose(), this._resolvedActions = void 0;
    }
  }
  t.Triggered = n;
})(zDt || (zDt = {}));
var hqi = Object.freeze({
    allActions: [],
    validActions: [],
    dispose: () => {},
    documentation: [],
    hasAutoFix: !1,
    hasAIFix: !1,
    allAIFixes: !1
  }),
  apE = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this._editor = t, this._registry = e, this._markerService = n, this._progressService = r, this._configurationService = s, this._codeActionOracle = this._register(new ei()), this._state = zDt.Empty, this._onDidChangeState = this._register(new Ze()), this.onDidChangeState = this._onDidChangeState.event, this._automaticCodeActionsDisposable = this._register(new ei()), this._deferredStateTransition = this._register(new ZE()), this._disposed = !1, this._supportedCodeActions = Hub.bindTo(i), this._register(this._editor.onDidChangeModel(() => this._update())), this._register(this._editor.onDidChangeModelLanguage(() => this._update())), this._register(this._registry.onDidChange(() => this._update())), this._register(this._editor.onDidChangeConfiguration(o => {
        o.hasChanged(66) && this._update();
      })), this._update();
    }
    dispose() {
      this._disposed || (this._disposed = !0, super.dispose(), this.setState(zDt.Empty, !0));
    }
    _settingEnabledNearbyQuickfixes() {
      const t = this._editor?.getModel();
      return this._configurationService ? this._configurationService.getValue("editor.codeActionWidget.includeNearbyQuickFixes", {
        resource: t?.uri
      }) : !1;
    }
    _retainCodeActionsIfCurrent(t, e, n) {
      return this._disposed || n.isCancellationRequested ? (e.dispose(), !1) : (t.type === 2 && (this._automaticCodeActionsDisposable.value = e), !0);
    }
    _update() {
      if (this._disposed) return;
      this._codeActionOracle.value = void 0, this._deferredStateTransition.cancel(), this.setState(zDt.Empty), this._automaticCodeActionsDisposable.clear();
      const t = this._editor.getModel();
      if (t && this._registry.has(t) && !this._editor.getOption(96)) {
        const e = this._registry.all(t).flatMap(n => n.providedCodeActionKinds ?? []);
        this._supportedCodeActions.set(e.join(" ")), this._codeActionOracle.value = new opE(this._editor, this._markerService, n => {
          if (this._deferredStateTransition.cancel(), !n) {
            this._state.type === 1 && this._state.trigger.type === 1 || this.setState(zDt.Empty);
            return;
          }
          const i = n.selection.getStartPosition(),
            r = XE(async a => {
              if (this._settingEnabledNearbyQuickfixes() && n.trigger.type === 1 && (n.trigger.triggerAction === Bee.QuickFix || n.trigger.filter?.include?.contains(dS.QuickFix))) {
                const c = await KXe(this._registry, t, n.selection, n.trigger, a);
                if (!this._retainCodeActionsIfCurrent(n.trigger, c, a)) return hqi;
                const u = [...c.allActions],
                  d = c.validActions?.some(p => p.action.kind ? dS.QuickFix.contains(new PC(p.action.kind)) : !1),
                  h = this._markerService.read({
                    resource: t.uri
                  });
                if (d) {
                  for (const p of c.validActions) p.action.command?.arguments?.some(f => typeof f == "string" && f.includes(Wub)) && (p.action.diagnostics = [...h.filter(f => f.relatedInformation)]);
                  return {
                    validActions: c.validActions,
                    allActions: u,
                    documentation: c.documentation,
                    hasAutoFix: c.hasAutoFix,
                    hasAIFix: c.hasAIFix,
                    allAIFixes: c.allAIFixes,
                    dispose: () => {
                      c.dispose();
                    }
                  };
                } else if (!d && h.length > 0) {
                  const p = n.selection.getPosition();
                  let f = p,
                    g = Number.MAX_VALUE;
                  const _ = [...c.validActions];
                  for (const y of h) {
                    const S = y.endColumn,
                      k = y.endLineNumber,
                      w = y.startLineNumber;
                    if (k === p.lineNumber || w === p.lineNumber) {
                      f = new rr(k, S);
                      const T = {
                          type: n.trigger.type,
                          triggerAction: n.trigger.triggerAction,
                          filter: {
                            include: n.trigger.filter?.include ? n.trigger.filter?.include : dS.QuickFix
                          },
                          autoApply: n.trigger.autoApply,
                          context: {
                            notAvailableMessage: n.trigger.context?.notAvailableMessage || "",
                            position: f
                          }
                        },
                        I = new _u(f.lineNumber, f.column, f.lineNumber, f.column),
                        A = await KXe(this._registry, t, I, T, a);
                      if (a.isCancellationRequested) return A.dispose(), hqi;
                      if (A.validActions.length !== 0) {
                        for (const P of A.validActions) P.action.command?.arguments?.some(M => typeof M == "string" && M.includes(Wub)) && (P.action.diagnostics = [...h.filter(M => M.relatedInformation)]);
                        c.allActions.length === 0 && u.push(...A.allActions), Math.abs(p.column - S) < g ? _.unshift(...A.validActions) : _.push(...A.validActions);
                      }
                      g = Math.abs(p.column - S);
                    }
                  }
                  const b = _.filter((y, S, k) => k.findIndex(w => w.action.title === y.action.title) === S);
                  return b.sort((y, S) => y.action.isPreferred && !S.action.isPreferred ? -1 : !y.action.isPreferred && S.action.isPreferred || y.action.isAI && !S.action.isAI ? 1 : !y.action.isAI && S.action.isAI ? -1 : 0), {
                    validActions: b,
                    allActions: u,
                    documentation: c.documentation,
                    hasAutoFix: c.hasAutoFix,
                    hasAIFix: c.hasAIFix,
                    allAIFixes: c.allAIFixes,
                    dispose: () => {
                      c.dispose();
                    }
                  };
                }
                c.dispose();
              }
              if (n.trigger.type === 1) {
                const c = await KXe(this._registry, t, n.selection, n.trigger, a);
                return this._retainCodeActionsIfCurrent(n.trigger, c, a) ? c : hqi;
              }
              const l = await KXe(this._registry, t, n.selection, n.trigger, a);
              return this._retainCodeActionsIfCurrent(n.trigger, l, a) ? l : hqi;
            });
          n.trigger.type === 1 && this._progressService?.showWhile(r, 250);
          const s = new zDt.Triggered(n.trigger, i, r);
          let o = !1;
          this._state.type === 1 && (o = this._state.trigger.type === 1 && s.type === 1 && s.trigger.type === 2 && this._state.position !== s.position), o ? this._deferredStateTransition.cancelAndSet(() => {
            this.setState(s);
          }, 500) : this.setState(s);
        }, void 0), this._codeActionOracle.value.trigger({
          type: 2,
          triggerAction: Bee.Default
        });
      } else this._supportedCodeActions.reset();
    }
    trigger(t) {
      this._codeActionOracle.value?.trigger(t);
    }
    setState(t, e) {
      t !== this._state && (this._state.type === 1 && (t.type === 1 && this._state.trigger.type === 1 && t.trigger.type === 2 || this._state.cancel(), t.type === 0 && this._state.trigger.type === 1 && this._state.disposeResolvedActions()), this._state = t, !e && !this._disposed && this._onDidChangeState.fire(t));
    }
  };
u2(), E(), qn(), lO(), vs(), qt(), Ve(), na(), Jw(), AC(), iXo(), Lt(), nu(), v_(), Js();
var Gub = Xa("gutter-lightbulb", yt.lightBulb, D(1010, null)),
  qub = Xa("gutter-lightbulb-auto-fix", yt.lightbulbAutofix, D(1011, null)),
  zub = Xa("gutter-lightbulb-sparkle", yt.lightbulbSparkle, D(1012, null)),
  Vub = Xa("gutter-lightbulb-aifix-auto-fix", yt.lightbulbSparkleAutofix, D(1013, null)),
  Kub = Xa("gutter-lightbulb-sparkle-filled", yt.sparkleFilled, D(1014, null)),
  u8e;
(t => {
  let e;
  (i => {
    i[i.Hidden = 0] = "Hidden", i[i.Showing = 1] = "Showing";
  })(e = t.Type || (t.Type = {})), t.Hidden = {
    type: 0
  };
  class n {
    constructor(r, s, o, a) {
      this.actions = r, this.trigger = s, this.editorPosition = o, this.widgetPosition = a, this.type = 1;
    }
  }
  t.Showing = n;
})(u8e || (u8e = {}));
var O3e = class extends at {
  constructor(t, e) {
    super(), this._editor = t, this._keybindingService = e, this._onClick = this._register(new Ze()), this.onClick = this._onClick.event, this._state = u8e.Hidden, this._gutterState = u8e.Hidden, this._iconClasses = [], this.lightbulbClasses = ["codicon-" + Gub.id, "codicon-" + Vub.id, "codicon-" + qub.id, "codicon-" + zub.id, "codicon-" + Kub.id], this.gutterDecoration = O3e.GUTTER_DECORATION, this._domNode = wi("div.lightBulbWidget"), this._domNode.role = "listbox", this._register(dM.ignoreTarget(this._domNode)), this._editor.addContentWidget(this), this._register(this._editor.onDidChangeModelContent(n => {
      const i = this._editor.getModel();
      (this.state.type !== 1 || !i || this.state.editorPosition.lineNumber >= i.getLineCount()) && this.hide(), (this.gutterState.type !== 1 || !i || this.gutterState.editorPosition.lineNumber >= i.getLineCount()) && this.gutterHide();
    })), this._register(Uvn(this._domNode, n => {
      if (this.state.type !== 1) return;
      this._editor.focus(), n.preventDefault();
      const {
          top: i,
          height: r
        } = Ox(this._domNode),
        s = this._editor.getOption(68);
      let o = Math.floor(s / 3);
      this.state.widgetPosition.position !== null && this.state.widgetPosition.position.lineNumber < this.state.editorPosition.lineNumber && (o += s), this._onClick.fire({
        x: n.posx,
        y: i + r + o,
        actions: this.state.actions,
        trigger: this.state.trigger
      });
    })), this._register(si(this._domNode, "mouseenter", n => {
      (n.buttons & 1) === 1 && this.hide();
    })), this._register(sn.runAndSubscribe(this._keybindingService.onDidUpdateKeybindings, () => {
      this._preferredKbLabel = this._keybindingService.lookupKeybinding(jub)?.getLabel() ?? void 0, this._quickFixKbLabel = this._keybindingService.lookupKeybinding(RFc)?.getLabel() ?? void 0, this._updateLightBulbTitleAndIcon();
    })), this._register(this._editor.onMouseDown(async n => {
      if (!n.target.element || !this.lightbulbClasses.some(a => n.target.element && n.target.element.classList.contains(a)) || this.gutterState.type !== 1) return;
      this._editor.focus();
      const {
          top: i,
          height: r
        } = Ox(n.target.element),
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
  update(t, e, n) {
    if (t.validActions.length <= 0) return this.gutterHide(), this.hide();
    if (!this._editor.hasTextFocus()) return this.gutterHide(), this.hide();
    if (!this._editor.getOptions().get(66).enabled) return this.gutterHide(), this.hide();
    const s = this._editor.getModel();
    if (!s) return this.gutterHide(), this.hide();
    const {
        lineNumber: o,
        column: a
      } = s.validatePosition(n),
      l = s.getOptions().tabSize,
      c = this._editor.getOptions().get(52),
      u = s.getLineContent(o),
      d = mAr(u, l),
      h = c.spaceWidth * d > 22,
      p = k => k > 2 && this._editor.getTopForLineNumber(k) === this._editor.getTopForLineNumber(k - 1),
      f = this._editor.getLineDecorations(o);
    let g = !1;
    if (f) for (const k of f) {
      const w = k.options.glyphMarginClassName;
      if (w && !this.lightbulbClasses.some(T => w.includes(T))) {
        g = !0;
        break;
      }
    }
    let _ = o,
      b = 1;
    if (!h) {
      const k = w => {
        const T = s.getLineContent(w);
        return /^\s*$|^\s+/.test(T) || T.length <= b;
      };
      if (o > 1 && !p(o - 1)) {
        const w = s.getLineCount(),
          T = o === w,
          I = o > 1 && k(o - 1),
          A = !T && k(o + 1),
          P = k(o),
          M = !A && !I;
        if (!A && !I && !g) return this.gutterState = new u8e.Showing(t, e, n, {
          position: {
            lineNumber: _,
            column: b
          },
          preference: O3e._posPref
        }), this.renderGutterLightbub(), this.hide();
        I || T || I && !P ? _ -= 1 : (A || M && P) && (_ += 1);
      } else if (o === 1 && (o === s.getLineCount() || !k(o + 1) && !k(o))) {
        if (this.gutterState = new u8e.Showing(t, e, n, {
          position: {
            lineNumber: _,
            column: b
          },
          preference: O3e._posPref
        }), g) this.gutterHide();else return this.renderGutterLightbub(), this.hide();
      } else if (o < s.getLineCount() && !p(o + 1)) _ += 1;else if (a * c.spaceWidth < 22) return this.hide();
      b = /^\S\s*$/.test(s.getLineContent(_)) ? 2 : 1;
    }
    this.state = new u8e.Showing(t, e, n, {
      position: {
        lineNumber: _,
        column: b
      },
      preference: O3e._posPref
    }), this._gutterDecorationID && (this._removeGutterDecoration(this._gutterDecorationID), this.gutterHide());
    const y = t.validActions,
      S = t.validActions[0].action.kind;
    if (y.length !== 1 || !S) {
      this._editor.layoutContentWidget(this);
      return;
    }
    this._editor.layoutContentWidget(this);
  }
  hide() {
    this.state !== u8e.Hidden && (this.state = u8e.Hidden, this._editor.layoutContentWidget(this));
  }
  gutterHide() {
    this.gutterState !== u8e.Hidden && (this._gutterDecorationID && this._removeGutterDecoration(this._gutterDecorationID), this.gutterState = u8e.Hidden);
  }
  get state() {
    return this._state;
  }
  set state(t) {
    this._state = t, this._updateLightBulbTitleAndIcon();
  }
  get gutterState() {
    return this._gutterState;
  }
  set gutterState(t) {
    this._gutterState = t, this._updateGutterLightBulbTitleAndIcon();
  }
  _updateLightBulbTitleAndIcon() {
    if (this._domNode.classList.remove(...this._iconClasses), this._iconClasses = [], this.state.type !== 1) return;
    let t,
      e = !1;
    this.state.actions.allAIFixes ? (t = yt.sparkleFilled, this.state.actions.validActions.length === 1 && (e = !0)) : this.state.actions.hasAutoFix ? this.state.actions.hasAIFix ? t = yt.lightbulbSparkleAutofix : t = yt.lightbulbAutofix : this.state.actions.hasAIFix ? t = yt.lightbulbSparkle : t = yt.lightBulb, this._updateLightbulbTitle(this.state.actions.hasAutoFix, e), this._iconClasses = ni.asClassNameArray(t), this._domNode.classList.add(...this._iconClasses);
  }
  _updateGutterLightBulbTitleAndIcon() {
    if (this.gutterState.type !== 1) return;
    let t,
      e = !1;
    this.gutterState.actions.allAIFixes ? (t = Kub, this.gutterState.actions.validActions.length === 1 && (e = !0)) : this.gutterState.actions.hasAutoFix ? this.gutterState.actions.hasAIFix ? t = Vub : t = qub : this.gutterState.actions.hasAIFix ? t = zub : t = Gub, this._updateLightbulbTitle(this.gutterState.actions.hasAutoFix, e);
    const n = eg.register({
      description: "codicon-gutter-lightbulb-decoration",
      glyphMarginClassName: ni.asClassName(t),
      glyphMargin: {
        position: che.Left
      },
      stickiness: 1
    });
    this.gutterDecoration = n;
  }
  renderGutterLightbub() {
    const t = this._editor.getSelection();
    t && (this._gutterDecorationID === void 0 ? this._addGutterDecoration(t.startLineNumber) : this._updateGutterDecoration(this._gutterDecorationID, t.startLineNumber));
  }
  _addGutterDecoration(t) {
    this._editor.changeDecorations(e => {
      this._gutterDecorationID = e.addDecoration(new zt(t, 0, t, 0), this.gutterDecoration);
    });
  }
  _removeGutterDecoration(t) {
    this._editor.changeDecorations(e => {
      e.removeDecoration(t), this._gutterDecorationID = void 0;
    });
  }
  _updateGutterDecoration(t, e) {
    this._editor.changeDecorations(n => {
      n.changeDecoration(t, new zt(e, 0, e, 0)), n.changeDecorationOptions(t, this.gutterDecoration);
    });
  }
  _updateLightbulbTitle(t, e) {
    this.state.type === 1 && (e ? this.title = D(1015, null, this.state.actions.validActions[0].action.title) : t && this._preferredKbLabel ? this.title = D(1016, null, this._preferredKbLabel) : !t && this._quickFixKbLabel ? this.title = D(1017, null, this._quickFixKbLabel) : t || (this.title = D(1018, null)));
  }
  set title(t) {
    this._domNode.title = t;
  }
};
O3e.GUTTER_DECORATION = eg.register({
  description: "codicon-gutter-lightbulb-decoration",
  glyphMarginClassName: ni.asClassName(yt.lightBulb),
  glyphMargin: {
    position: che.Left
  },
  stickiness: 1
}), O3e.ID = "editor.contrib.lightbulbWidget", O3e._posPref = [0], O3e = Ae([F(1, Nl)], O3e);
var lpE = "quickfix-edit-highlight",
  dfe = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(), this._commandService = o, this._configurationService = a, this._actionWidgetService = l, this._instantiationService = c, this._progressService = u, this._activeCodeActions = this._register(new ei()), this._showDisabled = !1, this._onDidChangeCodeActions = this._register(new Ze()), this.onDidChangeCodeActions = this._onDidChangeCodeActions.event, this._onDidApplyCodeAction = this._register(new Ze()), this.onDidApplyCodeAction = this._onDidApplyCodeAction.event, this._disposed = !1, this._editor = t, this._model = this._register(new apE(this._editor, r.codeActionProvider, e, n, s, a)), this._register(this._model.onDidChangeState(d => this.update(d))), this._lightBulbWidget = new A1(() => {
        const d = this._editor.getContribution(O3e.ID);
        return d && this._register(d.onClick(h => this.showCodeActionsFromLightbulb(h.actions, h))), d;
      }), this._resolver = i.createInstance(dqi), this._register(this._editor.onDidLayoutChange(() => this._actionWidgetService.hide()));
    }
    static get(t) {
      return t.getContribution(dfe.ID);
    }
    dispose() {
      this._disposed = !0, super.dispose();
    }
    async showCodeActionsFromLightbulb(t, e) {
      if (t.allAIFixes && t.validActions.length === 1) {
        const n = t.validActions[0];
        await this.applyCodeAction(n, !1, !1, gpt.FromAILightbulb);
        return;
      }
      await this.showCodeActionList(t, e, {
        includeDisabledActions: !1,
        fromLightbulb: !0
      });
    }
    showCodeActions(t, e, n) {
      return this.showCodeActionList(e, n, {
        includeDisabledActions: !1,
        fromLightbulb: !1
      });
    }
    hideCodeActions() {
      this._actionWidgetService.hide();
    }
    manualTriggerAtCurrentPosition(t, e, n, i) {
      if (!this._editor.hasModel()) return;
      Rz.get(this._editor)?.closeMessage();
      const r = this._editor.getPosition();
      this._trigger({
        type: 1,
        triggerAction: e,
        filter: n,
        autoApply: i,
        context: {
          notAvailableMessage: t,
          position: r
        }
      });
    }
    _trigger(t) {
      return this._model.trigger(t);
    }
    async applyCodeAction(t, e, n, i) {
      const r = this._progressService.show(!0, 500);
      try {
        await this._instantiationService.invokeFunction(Aqs, t, i, {
          preview: n,
          editor: this._editor
        });
      } finally {
        e && this._trigger({
          type: 2,
          triggerAction: Bee.QuickFix,
          filter: {}
        }), r.done();
      }
    }
    hideLightBulbWidget() {
      this._lightBulbWidget.rawValue?.hide(), this._lightBulbWidget.rawValue?.gutterHide();
    }
    async update(t) {
      if (t.type !== zDt.Type.Triggered) {
        this.hideLightBulbWidget();
        return;
      }
      let e;
      try {
        e = await t.actions;
      } catch (i) {
        Sr(i);
        return;
      }
      if (this._disposed) return;
      if (this._editor.getSelection()?.startLineNumber !== t.position.lineNumber) {
        t.trigger.type === 1 && e.dispose();
        return;
      }
      if (this._editor.getOption(66).enabled !== v_n.Off && this._lightBulbWidget.value?.update(e, t.trigger, t.position), t.trigger.type === 1) {
        if (t.trigger.filter?.include) {
          const r = this.tryGetValidActionToApply(t.trigger, e);
          if (r) {
            try {
              this.hideLightBulbWidget(), await this.applyCodeAction(r, !1, !1, gpt.FromCodeActions);
            } finally {
              e.dispose();
            }
            return;
          }
          if (t.trigger.context) {
            const s = this.getInvalidActionThatWouldHaveBeenApplied(t.trigger, e);
            if (s && s.action.disabled) {
              Rz.get(this._editor)?.showMessage(s.action.disabled, t.trigger.context.position), e.dispose();
              return;
            }
          }
        }
        const i = !!t.trigger.filter?.include;
        if (t.trigger.context && (!e.allActions.length || !i && !e.validActions.length)) {
          Rz.get(this._editor)?.showMessage(t.trigger.context.notAvailableMessage, t.trigger.context.position), this._activeCodeActions.value = e, this._onDidChangeCodeActions.fire(e), e.dispose();
          return;
        }
        this._activeCodeActions.value = e, this._onDidChangeCodeActions.fire(e), this.showCodeActionList(e, this.toCoords(t.position), {
          includeDisabledActions: i,
          fromLightbulb: !1
        });
      } else this._actionWidgetService.isVisible ? e.dispose() : (this._activeCodeActions.value = e, this._onDidChangeCodeActions.fire(e));
    }
    getInvalidActionThatWouldHaveBeenApplied(t, e) {
      if (e.allActions.length && (t.autoApply === "first" && e.validActions.length === 0 || t.autoApply === "ifSingle" && e.allActions.length === 1)) return e.allActions.find(({
        action: n
      }) => n.disabled);
    }
    tryGetValidActionToApply(t, e) {
      if (e.validActions.length && (t.autoApply === "first" && e.validActions.length > 0 || t.autoApply === "ifSingle" && e.validActions.length === 1)) return e.validActions[0];
    }
    async showCodeActionList(t, e, n) {
      const i = this._editor.createDecorationsCollection(),
        r = this._editor.getDomNode();
      if (!r) return;
      const s = n.includeDisabledActions && (this._showDisabled || t.validActions.length === 0) ? t.allActions : t.validActions;
      if (!s.length) return;
      const o = rr.isIPosition(e) ? this.toCoords(e) : e,
        a = {
          onSelect: async (l, c) => {
            this.applyCodeAction(l, !0, !!c, n.fromLightbulb ? gpt.FromAILightbulb : gpt.FromCodeActions), this._actionWidgetService.hide(!1), i.clear();
          },
          onHide: l => {
            this._editor?.focus(), i.clear();
          },
          onHover: async (l, c) => {
            if (c.isCancellationRequested) return;
            let u = !1;
            const d = l.action.kind;
            if (d) {
              const h = new PC(d);
              u = [dS.RefactorExtract, dS.RefactorInline, dS.RefactorRewrite, dS.RefactorMove, dS.Source].some(f => f.contains(h));
            }
            return {
              canPreview: u || !!l.action.edit?.edits.length
            };
          },
          onFocus: l => {
            if (l && l.action) {
              const c = l.action.ranges,
                u = l.action.diagnostics;
              if (i.clear(), c && c.length > 0) {
                const d = u && u?.length > 1 ? u.map(h => ({
                  range: h,
                  options: dfe.DECORATION
                })) : c.map(h => ({
                  range: h,
                  options: dfe.DECORATION
                }));
                i.set(d);
              } else if (u && u.length > 0) {
                const d = u.map(p => ({
                  range: p,
                  options: dfe.DECORATION
                }));
                i.set(d);
                const h = u[0];
                if (h.startLineNumber && h.startColumn) {
                  const p = this._editor.getModel()?.getWordAtPosition({
                    lineNumber: h.startLineNumber,
                    column: h.startColumn
                  })?.word;
                  nhe(D(999, null, p, h.startLineNumber, h.startColumn));
                }
              }
            } else i.clear();
          }
        };
      this._actionWidgetService.show("codeActionWidget", !0, spE(s, this._shouldShowHeaders(), this._resolver.getResolver()), a, o, r, this._getActionBarActions(t, e, n));
    }
    toCoords(t) {
      if (!this._editor.hasModel()) return {
        x: 0,
        y: 0
      };
      this._editor.revealPosition(t, 1), this._editor.render();
      const e = this._editor.getScrolledVisiblePosition(t),
        n = this._editor.getDomNode();
      if (!e || !n) return {
        x: 0,
        y: 0
      };
      const i = Ox(n),
        r = i.left + e.left,
        s = i.top + e.top + e.height;
      return {
        x: r,
        y: s
      };
    }
    _shouldShowHeaders() {
      const t = this._editor?.getModel();
      return this._configurationService.getValue("editor.codeActionWidget.showHeaders", {
        resource: t?.uri
      });
    }
    _getActionBarActions(t, e, n) {
      if (n.fromLightbulb) return [];
      const i = t.documentation.map(r => ({
        id: r.id,
        label: r.title,
        tooltip: r.tooltip ?? "",
        class: void 0,
        enabled: !0,
        run: () => this._commandService.executeCommand(r.id, ...(r.arguments ?? []))
      }));
      return n.includeDisabledActions && t.validActions.length > 0 && t.allActions.length !== t.validActions.length && i.push(this._showDisabled ? {
        id: "hideMoreActions",
        label: D(1e3, null),
        enabled: !0,
        tooltip: "",
        class: void 0,
        run: () => (this._showDisabled = !1, this.showCodeActionList(t, e, n))
      } : {
        id: "showMoreActions",
        label: D(1001, null),
        enabled: !0,
        tooltip: "",
        class: void 0,
        run: () => (this._showDisabled = !0, this.showCodeActionList(t, e, n))
      }), i;
    }
  };
dfe.ID = "editor.contrib.codeActionController", dfe.DECORATION = eg.register({
  description: "quickfix-highlight",
  className: lpE
}), dfe = Ae([F(1, q3), F(2, Dr), F(3, _n), F(4, Dd), F(5, Jte), F(6, sr), F(7, fi), F(8, PHe), F(9, _n), F(10, Jte)], dfe), Yte((t, e) => {
  ((r, s) => {
    s && e.addRule(`.monaco-editor ${r} { background-color: ${s}; }`);
  })(".quickfix-edit-highlight", t.getColor(u0e));
  const i = t.getColor(pnt);
  i && e.addRule(`.monaco-editor .quickfix-edit-highlight { border: 1px ${JAe(t.type) ? "dotted" : "solid"} ${i}; box-sizing: border-box; }`);
});
function pqi(t) {
  return ft.regex(Hub.keys()[0], new RegExp("(\\s|^)" + NI(t.value) + "\\b"));
}
var OFc = {
  type: "object",
  defaultSnippets: [{
    body: {
      kind: ""
    }
  }],
  properties: {
    kind: {
      type: "string",
      description: D(967, null)
    },
    apply: {
      type: "string",
      description: D(968, null),
      default: "ifSingle",
      enum: ["first", "ifSingle", "never"],
      enumDescriptions: [D(969, null), D(970, null), D(971, null)]
    },
    preferred: {
      type: "boolean",
      default: !1,
      description: D(972, null)
    }
  }
};
function Prn(t, e, n, i, r = Bee.Default) {
  t.hasModel() && dfe.get(t)?.manualTriggerAtCurrentPosition(e, r, n, i);
}