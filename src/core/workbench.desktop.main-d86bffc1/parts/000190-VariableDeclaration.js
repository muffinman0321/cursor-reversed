var Lnl,
  Nnl,
  Onl,
  P1i = W({
    "color.js"() {
      "use strict";

      I(), Lr(), ii(), Gl(), Ih(), whs(), Sn(), Lnl = class {
        constructor() {}
        async compute(e, t, n, i) {
          const r = await e.provideDocumentColors(t, n);
          if (Array.isArray(r)) for (const s of r) i.push({
            colorInfo: s,
            provider: e
          });
          return Array.isArray(r);
        }
      }, Nnl = class {
        constructor() {}
        async compute(e, t, n, i) {
          const r = await e.provideDocumentColors(t, n);
          if (Array.isArray(r)) for (const s of r) i.push({
            range: s.range,
            color: [s.color.red, s.color.green, s.color.blue, s.color.alpha]
          });
          return Array.isArray(r);
        }
      }, Onl = class {
        constructor(e) {
          this.colorInfo = e;
        }
        async compute(e, t, n, i) {
          const r = await e.provideColorPresentations(t, this.colorInfo, ur.None);
          return Array.isArray(r) && i.push(...r), Array.isArray(r);
        }
      };
    }
  }),
  Ths,
  Ive,
  Fnl,
  e9t = W({
    "colorDetector.js"() {
      "use strict";

      I(), gn(), Tm(), ii(), Ct(), we(), sR(), Ls(), i5t(), rr(), Av(), Tve(), Ih(), P1i(), Sn(), Ths = Object.create({}), Ive = class extends Ee {
        constructor(e, t, n, i) {
          super(), this._editor = e, this._configurationService = t, this._languageFeaturesService = n, this._localToDispose = this._register(new We()), this._decorationsIds = [], this._colorDatas = new Map(), this._decoratorLimitReporter = this._register(new Fnl()), this._colorDecorationClassRefs = this._register(new We()), this._colorDecoratorIds = this._editor.createDecorationsCollection(), this._ruleFactory = new nls(this._editor), this._debounceInformation = i.for(n.colorProvider, "Document Colors", {
            min: Ive.RECOMPUTE_TIME
          }), this._register(e.onDidChangeModel(() => {
            this._isColorDecoratorsEnabled = this.isEnabled(), this.updateColors();
          })), this._register(e.onDidChangeModelLanguage(() => this.updateColors())), this._register(n.colorProvider.onDidChange(() => this.updateColors())), this._register(e.onDidChangeConfiguration(r => {
            const s = this._isColorDecoratorsEnabled;
            this._isColorDecoratorsEnabled = this.isEnabled(), this._defaultColorDecoratorsEnablement = this._editor.getOption(153);
            const o = s !== this._isColorDecoratorsEnabled || r.hasChanged(21),
              a = r.hasChanged(153);
            (o || a) && (this._isColorDecoratorsEnabled ? this.updateColors() : this.removeAllDecorations());
          })), this._timeoutTimer = null, this._computePromise = null, this._isColorDecoratorsEnabled = this.isEnabled(), this._defaultColorDecoratorsEnablement = this._editor.getOption(153), this.updateColors();
        }
        isEnabled() {
          const e = this._editor.getModel();
          if (!e) return !1;
          const t = e.getLanguageId(),
            n = this._configurationService.getValue(t);
          if (n && typeof n == "object") {
            const i = n.colorDecorators;
            if (i && i.enable !== void 0 && !i.enable) return i.enable;
          }
          return this._editor.getOption(20);
        }
        get limitReporter() {
          return this._decoratorLimitReporter;
        }
        static get(e) {
          return e.getContribution(this.ID);
        }
        dispose() {
          this.stop(), this.removeAllDecorations(), super.dispose();
        }
        updateColors() {
          if (this.stop(), !this._isColorDecoratorsEnabled) return;
          const e = this._editor.getModel();
          !e || !this._languageFeaturesService.colorProvider.has(e) || (this._localToDispose.add(this._editor.onDidChangeModelContent(() => {
            this._timeoutTimer || (this._timeoutTimer = new IE(), this._timeoutTimer.cancelAndSet(() => {
              this._timeoutTimer = null, this.beginCompute();
            }, this._debounceInformation.get(e)));
          })), this.beginCompute());
        }
        async beginCompute() {
          this._computePromise = Vb(async e => {
            const t = this._editor.getModel();
            if (!t) return [];
            const n = new Dk(!1),
              i = await Mnl(this._languageFeaturesService.colorProvider, t, e, this._defaultColorDecoratorsEnablement);
            return this._debounceInformation.update(t, n.elapsed()), i;
          });
          try {
            const e = await this._computePromise;
            this.updateDecorations(e), this.updateColorDecorators(e), this._computePromise = null;
          } catch (e) {
            Vr(e);
          }
        }
        stop() {
          this._timeoutTimer && (this._timeoutTimer.cancel(), this._timeoutTimer = null), this._computePromise && (this._computePromise.cancel(), this._computePromise = null), this._localToDispose.clear();
        }
        updateDecorations(e) {
          const t = e.map(n => ({
            range: {
              startLineNumber: n.colorInfo.range.startLineNumber,
              startColumn: n.colorInfo.range.startColumn,
              endLineNumber: n.colorInfo.range.endLineNumber,
              endColumn: n.colorInfo.range.endColumn
            },
            options: Zd.EMPTY
          }));
          this._editor.changeDecorations(n => {
            this._decorationsIds = n.deltaDecorations(this._decorationsIds, t), this._colorDatas = new Map(), this._decorationsIds.forEach((i, r) => this._colorDatas.set(i, e[r]));
          });
        }
        updateColorDecorators(e) {
          this._colorDecorationClassRefs.clear();
          const t = [],
            n = this._editor.getOption(21);
          for (let r = 0; r < e.length && t.length < n; r++) {
            const {
                red: s,
                green: o,
                blue: a,
                alpha: c
              } = e[r].colorInfo.color,
              l = new Gs(Math.round(s * 255), Math.round(o * 255), Math.round(a * 255), c),
              u = `rgba(${l.r}, ${l.g}, ${l.b}, ${l.a})`,
              h = this._colorDecorationClassRefs.add(this._ruleFactory.createClassNameRef({
                backgroundColor: u
              }));
            t.push({
              range: {
                startLineNumber: e[r].colorInfo.range.startLineNumber,
                startColumn: e[r].colorInfo.range.startColumn,
                endLineNumber: e[r].colorInfo.range.endLineNumber,
                endColumn: e[r].colorInfo.range.endColumn
              },
              options: {
                description: "colorDetector",
                before: {
                  content: qKe,
                  inlineClassName: `${h.className} colorpicker-color-decoration`,
                  inlineClassNameAffectsLetterSpacing: !0,
                  attachedData: Ths
                }
              }
            });
          }
          const i = n < e.length ? n : !1;
          this._decoratorLimitReporter.update(e.length, i), this._colorDecoratorIds.set(t);
        }
        removeAllDecorations() {
          this._editor.removeDecorations(this._decorationsIds), this._decorationsIds = [], this._colorDecoratorIds.clear(), this._colorDecorationClassRefs.clear();
        }
        getColorData(e) {
          const t = this._editor.getModel();
          if (!t) return null;
          const n = t.getDecorationsInRange(_t.fromPositions(e, e)).filter(i => this._colorDatas.has(i.id));
          return n.length === 0 ? null : this._colorDatas.get(n[0].id);
        }
        isColorDecoration(e) {
          return this._colorDecoratorIds.has(e);
        }
      }, Ive.ID = "editor.contrib.colorDetector", Ive.RECOMPUTE_TIME = 1e3, Ive = re([C(1, qt), C(2, sl), C(3, Cee)], Ive), Fnl = class extends Ee {
        constructor() {
          super(...arguments), this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._computed = 0, this._limited = !1;
        }
        get computed() {
          return this._computed;
        }
        get limited() {
          return this._limited;
        }
        update(e, t) {
          (e !== this._computed || t !== this._limited) && (this._computed = e, this._limited = t, this._onDidChange.fire());
        }
      };
    }
  }),
  Ehs,
  Bnl,
  Unl,
  $nl,
  Hnl,
  Wnl,
  Gnl,
  jnl,
  Vnl,
  qnl,
  znl,
  cvt,
  Knl,
  Ynl,
  lvt,
  Xnl,
  Znl,
  L1i = W({
    "hoverActionIds.js"() {
      "use strict";

      I(), ut(), Ehs = "editor.action.showHover", Bnl = "editor.action.showDefinitionPreviewHover", Unl = "editor.action.hideHover", $nl = "editor.action.scrollUpHover", Hnl = "editor.action.scrollDownHover", Wnl = "editor.action.scrollLeftHover", Gnl = "editor.action.scrollRightHover", jnl = "editor.action.pageUpHover", Vnl = "editor.action.pageDownHover", qnl = "editor.action.goToTopHover", znl = "editor.action.goToBottomHover", cvt = "editor.action.increaseHoverVerbosityLevel", Knl = "editor.action.increaseHoverVerbosityLevelFromAccessibleView", Ynl = k(1246, null), lvt = "editor.action.decreaseHoverVerbosityLevel", Xnl = "editor.action.decreaseHoverVerbosityLevelFromAccessibleView", Znl = k(1247, null);
    }
  }),
  t9t,
  Ihs,
  xhs,
  Ahs,
  Rhs,
  N1i,
  O1i = W({
    "commandIds.js"() {
      "use strict";

      I(), t9t = "editor.action.inlineSuggest.commit", Ihs = "editor.action.inlineSuggest.showPrevious", xhs = "editor.action.inlineSuggest.showNext", Ahs = "editor.action.inlineSuggest.jump", Rhs = "editor.action.inlineSuggest.hide", N1i = "editor.action.inlineSuggest.toggleShowCollapsed";
    }
  }),
  yKg = W({
    "inlineCompletionsHintsWidget.css"() {}
  }),
  F1i,
  Qnl,
  Jnl,
  Oue,
  eil,
  til,
  B1i,
  U1i = W({
    "inlineCompletionsHintsWidget.js"() {
      "use strict";

      I(), Jt(), S$(), OE(), g0e(), zo(), br(), gn(), Si(), a6e(), we(), Ya(), qn(), Ar(), ut(), mm(), ID(), ni(), wi(), dn(), ka(), nt(), ao(), ap(), hh(), ya(), Vp(), O1i(), yKg(), F1i = class extends Ee {
        constructor(e, t, n) {
          super(), this.editor = e, this.model = t, this.instantiationService = n, this.alwaysShowToolbar = Yp(this, this.editor.onDidChangeConfiguration, () => this.editor.getOption(64).showToolbar === "always"), this.sessionPosition = void 0, this.position = Os(this, i => {
            const r = this.model.read(i)?.primaryGhostText.read(i);
            if (!this.alwaysShowToolbar.read(i) || !r || r.parts.length === 0) return this.sessionPosition = void 0, null;
            const s = r.parts[0].column;
            this.sessionPosition && this.sessionPosition.lineNumber !== r.lineNumber && (this.sessionPosition = void 0);
            const o = new Yn(r.lineNumber, Math.min(s, this.sessionPosition?.column ?? Number.MAX_SAFE_INTEGER));
            return this.sessionPosition = o, o;
          }), this._register(aw((i, r) => {
            const s = this.model.read(i);
            if (!s || !this.alwaysShowToolbar.read(i)) return;
            const o = lee((c, l) => {
                const u = l.add(this.instantiationService.createInstance(Oue.hot.read(c), this.editor, !0, this.position, s.selectedInlineCompletionIndex, s.inlineCompletionsCount, s.activeCommands, s.warning, () => {}));
                return e.addContentWidget(u), l.add(en(() => e.removeContentWidget(u))), l.add(Kc(h => {
                  this.position.read(h) && s.lastTriggerKind.read(h) !== uve.Explicit && s.triggerExplicitly();
                })), u;
              }),
              a = v9e(this, (c, l) => !!this.position.read(c) || !!l);
            r.add(Kc(c => {
              a.read(c) && o.read(c);
            }));
          }));
        }
      }, F1i = re([C(2, wt)], F1i), Qnl = Fi("inline-suggestion-hints-next", Oe.chevronRight, k(1348, null)), Jnl = Fi("inline-suggestion-hints-previous", Oe.chevronLeft, k(1349, null)), Oue = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
          super(), this.editor = e, this.withBorder = t, this._position = n, this._currentSuggestionIdx = i, this._suggestionCount = r, this._extraCommands = s, this._warning = o, this._relayout = a, this._commandService = c, this.keybindingService = u, this._contextKeyService = h, this._menuService = p, this.id = `InlineSuggestionHintsContentWidget${Oue.id++}`, this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._warningMessageContentNode = lee((g, f) => {
            const v = this._warning.read(g);
            return v ? typeof v.message == "string" ? v.message : f.add(a0e(v.message)).element : void 0;
          }), this._warningMessageNode = Qg.div({
            class: "warningMessage",
            style: {
              maxWidth: 400,
              margin: 4,
              marginBottom: 4,
              display: Os(g => this._warning.read(g) ? "block" : "none")
            }
          }, [this._warningMessageContentNode]).keepUpdated(this._store), this.nodes = _u("div.inlineSuggestionsHints", {
            className: this.withBorder ? "monaco-hover monaco-hover-content" : ""
          }, [this._warningMessageNode.element, _u("div@toolBar")]), this.previousAction = this._register(this.createCommandAction(Ihs, k(1351, null), Ft.asClassName(Jnl))), this.availableSuggestionCountAction = this._register(new dr("inlineSuggestionHints.availableSuggestionCount", "", void 0, !1)), this.nextAction = this._register(this.createCommandAction(xhs, k(1352, null), Ft.asClassName(Qnl))), this.inlineCompletionsActionsMenus = this._register(this._menuService.createMenu(Le.InlineCompletionsActions, this._contextKeyService)), this.clearAvailableSuggestionCountLabelDebounced = this._register(new sc(() => {
            this.availableSuggestionCountAction.label = "";
          }, 100)), this.disableButtonsDebounced = this._register(new sc(() => {
            this.previousAction.enabled = this.nextAction.enabled = !1;
          }, 100)), this._register(Kc(g => {
            this._warningMessageContentNode.read(g), this._warningMessageNode.readEffect(g), this._relayout();
          })), this.toolBar = this._register(l.createInstance(B1i, this.nodes.toolBar, Le.InlineSuggestionToolbar, {
            menuOptions: {
              renderShortTitle: !0
            },
            toolbarOptions: {
              primaryGroup: g => g.startsWith("primary")
            },
            actionViewItemProvider: (g, f) => {
              if (g instanceof iv) return l.createInstance(til, g, void 0);
              if (g === this.availableSuggestionCountAction) {
                const v = new eil(void 0, g, {
                  label: !0,
                  icon: !1
                });
                return v.setClass("availableSuggestionCount"), v;
              }
            },
            telemetrySource: "InlineSuggestionToolbar"
          })), this.toolBar.setPrependedPrimaryActions([this.previousAction, this.availableSuggestionCountAction, this.nextAction]), this._register(this.toolBar.onDidChangeDropdownVisibility(g => {
            Oue._dropDownVisible = g;
          })), this._register(Kc(g => {
            this._position.read(g), this.editor.layoutContentWidget(this);
          })), this._register(Kc(g => {
            const f = this._suggestionCount.read(g),
              v = this._currentSuggestionIdx.read(g);
            f !== void 0 ? (this.clearAvailableSuggestionCountLabelDebounced.cancel(), this.availableSuggestionCountAction.label = `${v + 1}/${f}`) : this.clearAvailableSuggestionCountLabelDebounced.schedule(), f !== void 0 && f > 1 ? (this.disableButtonsDebounced.cancel(), this.previousAction.enabled = this.nextAction.enabled = !0) : this.disableButtonsDebounced.schedule();
          })), this._register(Kc(g => {
            const v = this._extraCommands.read(g).map(b => ({
              class: void 0,
              id: b.id,
              enabled: !0,
              tooltip: b.tooltip || "",
              label: b.title,
              run: y => this._commandService.executeCommand(b.id)
            }));
            for (const [b, y] of this.inlineCompletionsActionsMenus.getActions()) for (const w of y) w instanceof iv && v.push(w);
            v.length > 0 && v.unshift(new Jc()), this.toolBar.setAdditionalSecondaryActions(v);
          }));
        }
        static get dropDownVisible() {
          return this._dropDownVisible;
        }
        createCommandAction(e, t, n) {
          const i = new dr(e, t, n, !0, () => this._commandService.executeCommand(e)),
            r = this.keybindingService.lookupKeybinding(e, this._contextKeyService);
          let s = t;
          return r && (s = k(1350, null, t, r.getLabel())), i.tooltip = s, i;
        }
        getId() {
          return this.id;
        }
        getDomNode() {
          return this.nodes.root;
        }
        getPosition() {
          return {
            position: this._position.get(),
            preference: [1, 2],
            positionAffinity: 3
          };
        }
      }, Oue.hot = pSn(Oue), Oue._dropDownVisible = !1, Oue.id = 0, Oue = re([C(8, Wn), C(9, wt), C(10, Yr), C(11, Tn), C(12, hu)], Oue), eil = class extends TM {
        constructor() {
          super(...arguments), this._className = void 0;
        }
        setClass(e) {
          this._className = e;
        }
        render(e) {
          super.render(e), this._className && e.classList.add(this._className);
        }
        updateTooltip() {}
      }, til = class extends V3 {
        updateLabel() {
          const e = this._keybindingService.lookupKeybinding(this._action.id, this._contextKeyService, !0);
          if (!e) return super.updateLabel();
          if (this.label) {
            const t = _u("div.keybinding").root;
            this._register(new Cve(t, dp, {
              disableTitle: !0,
              ...khs
            })).set(e), this.label.textContent = this._action.label, this.label.appendChild(t), this.label.classList.add("inlineSuggestionStatusBarItemLabel");
          }
        }
        updateTooltip() {}
      }, B1i = class extends MI {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(e, {
            resetMenu: t,
            ...n
          }, i, r, s, o, a, c), this.menuId = t, this.options2 = n, this.menuService = i, this.contextKeyService = r, this.menu = this._store.add(this.menuService.createMenu(this.menuId, this.contextKeyService, {
            emitEventsForSubmenuChanges: !0
          })), this.additionalActions = [], this.prependedPrimaryActions = [], this.additionalPrimaryActions = [], this._store.add(this.menu.onDidChange(() => this.updateToolbar())), this.updateToolbar();
        }
        updateToolbar() {
          const {
            primary: e,
            secondary: t
          } = dN(this.menu.getActions(this.options2?.menuOptions), this.options2?.toolbarOptions?.primaryGroup, this.options2?.toolbarOptions?.shouldInlineSubmenu, this.options2?.toolbarOptions?.useSeparatorsInPrimaryActions);
          t.push(...this.additionalActions), e.unshift(...this.prependedPrimaryActions), e.push(...this.additionalPrimaryActions), this.setActions(e, t);
        }
        setPrependedPrimaryActions(e) {
          nh(this.prependedPrimaryActions, e, (t, n) => t === n) || (this.prependedPrimaryActions = e, this.updateToolbar());
        }
        setAdditionalPrimaryActions(e) {
          nh(this.additionalPrimaryActions, e, (t, n) => t === n) || (this.additionalPrimaryActions = e, this.updateToolbar());
        }
        setAdditionalSecondaryActions(e) {
          nh(this.additionalActions, e, (t, n) => t === n) || (this.additionalActions = e, this.updateToolbar());
        }
      }, B1i = re([C(3, hu), C(4, Tn), C(5, Jo), C(6, Yr), C(7, Wn), C(8, jh)], B1i);
    }
  });
function $1i(e, t, n) {
  const i = Nk(e);
  return !(t < i.left || t > i.left + i.width || n < i.top || n > i.top + i.height);
}
var H1i = W({
    "hoverUtils.js"() {
      "use strict";

      I(), Jt();
    }
  }),
  nil,
  Mhs,
  W1i,
  iil = W({
    "hoverOperation.js"() {
      "use strict";

      I(), gn(), ii(), Ct(), we(), nil = class {
        constructor(e, t, n, i) {
          this.value = e, this.isComplete = t, this.hasLoadingMessage = n, this.options = i;
        }
      }, Mhs = class extends Ee {
        constructor(e, t) {
          super(), this._editor = e, this._computer = t, this._onResult = this._register(new be()), this.onResult = this._onResult.event, this._asyncComputationScheduler = this._register(new W1i(n => this._triggerAsyncComputation(n), 0)), this._syncComputationScheduler = this._register(new W1i(n => this._triggerSyncComputation(n), 0)), this._loadingMessageScheduler = this._register(new W1i(n => this._triggerLoadingMessage(n), 0)), this._state = 0, this._asyncIterable = null, this._asyncIterableDone = !1, this._result = [];
        }
        dispose() {
          this._asyncIterable && (this._asyncIterable.cancel(), this._asyncIterable = null), this._options = void 0, super.dispose();
        }
        get _hoverTime() {
          return this._editor.getOption(62).delay;
        }
        get _firstWaitTime() {
          return this._hoverTime / 2;
        }
        get _secondWaitTime() {
          return this._hoverTime - this._firstWaitTime;
        }
        get _loadingMessageTime() {
          return 3 * this._hoverTime;
        }
        _setState(e, t) {
          this._options = t, this._state = e, this._fireResult(t);
        }
        _triggerAsyncComputation(e) {
          this._setState(2, e), this._syncComputationScheduler.schedule(e, this._secondWaitTime), this._computer.computeAsync ? (this._asyncIterableDone = !1, this._asyncIterable = RUg(t => this._computer.computeAsync(e, t)), (async () => {
            try {
              for await (const t of this._asyncIterable) t && (this._result.push(t), this._fireResult(e));
              this._asyncIterableDone = !0, (this._state === 3 || this._state === 4) && this._setState(0, e);
            } catch (t) {
              Vr(t);
            }
          })()) : this._asyncIterableDone = !0;
        }
        _triggerSyncComputation(e) {
          this._computer.computeSync && (this._result = this._result.concat(this._computer.computeSync(e))), this._setState(this._asyncIterableDone ? 0 : 3, e);
        }
        _triggerLoadingMessage(e) {
          this._state === 3 && this._setState(4, e);
        }
        _fireResult(e) {
          if (this._state === 1 || this._state === 2) return;
          const t = this._state === 0,
            n = this._state === 4;
          this._onResult.fire(new nil(this._result.slice(0), t, n, e));
        }
        start(e, t) {
          if (e === 0) this._state === 0 && (this._setState(1, t), this._asyncComputationScheduler.schedule(t, this._firstWaitTime), this._loadingMessageScheduler.schedule(t, this._loadingMessageTime));else switch (this._state) {
            case 0:
              this._triggerAsyncComputation(t), this._syncComputationScheduler.cancel(), this._triggerSyncComputation(t);
              break;
            case 2:
              this._syncComputationScheduler.cancel(), this._triggerSyncComputation(t);
              break;
          }
        }
        cancel() {
          this._asyncComputationScheduler.cancel(), this._syncComputationScheduler.cancel(), this._loadingMessageScheduler.cancel(), this._asyncIterable && (this._asyncIterable.cancel(), this._asyncIterable = null), this._result = [], this._options = void 0, this._state = 0;
        }
        get options() {
          return this._options;
        }
      }, W1i = class extends Ee {
        constructor(e, t) {
          super(), this._scheduler = this._register(new sc(() => e(this._options), t));
        }
        schedule(e, t) {
          this._options = e, this._scheduler.schedule(t);
        }
        cancel() {
          this._scheduler.cancel();
        }
      };
    }
  }),
  n9t,
  okn = W({
    "resizable.js"() {
      "use strict";

      I(), Jt(), UY(), Ct(), we(), n9t = class {
        constructor() {
          this._onDidWillResize = new be(), this.onDidWillResize = this._onDidWillResize.event, this._onDidResize = new be(), this.onDidResize = this._onDidResize.event, this._sashListener = new We(), this._size = new Pc(0, 0), this._minSize = new Pc(0, 0), this._maxSize = new Pc(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), this.domNode = document.createElement("div"), this._eastSash = new bve(this.domNode, {
            getVerticalSashLeft: () => this._size.width
          }, {
            orientation: 0
          }), this._westSash = new bve(this.domNode, {
            getVerticalSashLeft: () => 0
          }, {
            orientation: 0
          }), this._northSash = new bve(this.domNode, {
            getHorizontalSashTop: () => 0
          }, {
            orientation: 1,
            orthogonalEdge: h1i.North
          }), this._southSash = new bve(this.domNode, {
            getHorizontalSashTop: () => this._size.height
          }, {
            orientation: 1,
            orthogonalEdge: h1i.South
          }), this._northSash.orthogonalStartSash = this._westSash, this._northSash.orthogonalEndSash = this._eastSash, this._southSash.orthogonalStartSash = this._westSash, this._southSash.orthogonalEndSash = this._eastSash;
          let e,
            t = 0,
            n = 0;
          this._sashListener.add(It.any(this._northSash.onDidStart, this._eastSash.onDidStart, this._southSash.onDidStart, this._westSash.onDidStart)(() => {
            e === void 0 && (this._onDidWillResize.fire(), e = this._size, t = 0, n = 0);
          })), this._sashListener.add(It.any(this._northSash.onDidEnd, this._eastSash.onDidEnd, this._southSash.onDidEnd, this._westSash.onDidEnd)(() => {
            e !== void 0 && (e = void 0, t = 0, n = 0, this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          })), this._sashListener.add(this._eastSash.onDidChange(i => {
            e && (n = i.currentX - i.startX, this.layout(e.height + t, e.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              east: !0
            }));
          })), this._sashListener.add(this._westSash.onDidChange(i => {
            e && (n = -(i.currentX - i.startX), this.layout(e.height + t, e.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              west: !0
            }));
          })), this._sashListener.add(this._northSash.onDidChange(i => {
            e && (t = -(i.currentY - i.startY), this.layout(e.height + t, e.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              north: !0
            }));
          })), this._sashListener.add(this._southSash.onDidChange(i => {
            e && (t = i.currentY - i.startY, this.layout(e.height + t, e.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              south: !0
            }));
          })), this._sashListener.add(It.any(this._eastSash.onDidReset, this._westSash.onDidReset)(i => {
            this._preferredSize && (this.layout(this._size.height, this._preferredSize.width), this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          })), this._sashListener.add(It.any(this._northSash.onDidReset, this._southSash.onDidReset)(i => {
            this._preferredSize && (this.layout(this._preferredSize.height, this._size.width), this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          }));
        }
        dispose() {
          this._northSash.dispose(), this._southSash.dispose(), this._eastSash.dispose(), this._westSash.dispose(), this._sashListener.dispose(), this._onDidResize.dispose(), this._onDidWillResize.dispose(), this.domNode.remove();
        }
        enableSashes(e, t, n, i) {
          this._northSash.state = e ? 3 : 0, this._eastSash.state = t ? 3 : 0, this._southSash.state = n ? 3 : 0, this._westSash.state = i ? 3 : 0;
        }
        layout(e = this.size.height, t = this.size.width) {
          const {
              height: n,
              width: i
            } = this._minSize,
            {
              height: r,
              width: s
            } = this._maxSize;
          e = Math.max(n, Math.min(r, e)), t = Math.max(i, Math.min(s, t));
          const o = new Pc(t, e);
          Pc.equals(o, this._size) || (this.domNode.style.height = e + "px", this.domNode.style.width = t + "px", this._size = o, this._northSash.layout(), this._eastSash.layout(), this._southSash.layout(), this._westSash.layout());
        }
        clearSashHoverState() {
          this._eastSash.clearSashHoverState(), this._westSash.clearSashHoverState(), this._northSash.clearSashHoverState(), this._southSash.clearSashHoverState();
        }
        get size() {
          return this._size;
        }
        set maxSize(e) {
          this._maxSize = e;
        }
        get maxSize() {
          return this._maxSize;
        }
        set minSize(e) {
          this._minSize = e;
        }
        get minSize() {
          return this._minSize;
        }
        set preferredSize(e) {
          this._preferredSize = e;
        }
        get preferredSize() {
          return this._preferredSize;
        }
      };
    }
  }),
  ril,
  sil,
  oil,
  SKg = W({
    "resizableContentWidget.js"() {
      "use strict";

      I(), okn(), we(), ya(), Jt(), ril = 30, sil = 24, oil = class extends Ee {
        constructor(e, t = new Pc(10, 10)) {
          super(), this._editor = e, this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._resizableNode = this._register(new n9t()), this._contentPosition = null, this._isResizing = !1, this._resizableNode.domNode.style.position = "absolute", this._resizableNode.minSize = Pc.lift(t), this._resizableNode.layout(t.height, t.width), this._resizableNode.enableSashes(!0, !0, !0, !0), this._register(this._resizableNode.onDidResize(n => {
            this._resize(new Pc(n.dimension.width, n.dimension.height)), n.done && (this._isResizing = !1);
          })), this._register(this._resizableNode.onDidWillResize(() => {
            this._isResizing = !0;
          }));
        }
        get isResizing() {
          return this._isResizing;
        }
        getDomNode() {
          return this._resizableNode.domNode;
        }
        getPosition() {
          return this._contentPosition;
        }
        get position() {
          return this._contentPosition?.position ? Yn.lift(this._contentPosition.position) : void 0;
        }
        _availableVerticalSpaceAbove(e) {
          const t = this._editor.getDomNode(),
            n = this._editor.getScrolledVisiblePosition(e);
          return !t || !n ? void 0 : Nk(t).top + n.top - ril;
        }
        _availableVerticalSpaceBelow(e) {
          const t = this._editor.getDomNode(),
            n = this._editor.getScrolledVisiblePosition(e);
          if (!t || !n) return;
          const i = Nk(t),
            r = wV(t.ownerDocument.body),
            s = i.top + n.top + n.height;
          return r.height - s - sil;
        }
        _findPositionPreference(e, t) {
          const n = Math.min(this._availableVerticalSpaceBelow(t) ?? 1 / 0, e),
            i = Math.min(this._availableVerticalSpaceAbove(t) ?? 1 / 0, e),
            r = Math.min(Math.max(i, n), e),
            s = Math.min(e, r);
          let o;
          return this._editor.getOption(62).above ? o = s <= i ? 1 : 2 : o = s <= n ? 2 : 1, o === 1 ? this._resizableNode.enableSashes(!0, !0, !1, !1) : this._resizableNode.enableSashes(!1, !0, !0, !1), o;
        }
        _resize(e) {
          this._resizableNode.layout(e.height, e.width);
        }
      };
    }
  });
function ail(e, t, n, i, r, s) {
  const o = n + r / 2,
    a = i + s / 2,
    c = Math.max(Math.abs(e - o) - r / 2, 0),
    l = Math.max(Math.abs(t - a) - s / 2, 0);
  return Math.sqrt(c * c + l * l);
}