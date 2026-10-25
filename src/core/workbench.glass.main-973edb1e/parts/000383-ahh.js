async function ahh(t, e, n, i = "auto") {
  return _ta(new uhh(), t, e, n, i);
}
function lhh(t, e, n, i) {
  return Promise.resolve(n.provideColorPresentations(t, e, i));
}
async function _ta(t, e, n, i, r) {
  let s = !1,
    o;
  const a = [],
    l = e.ordered(n);
  for (let c = l.length - 1; c >= 0; c--) {
    const u = l[c];
    if (r !== "always" && u instanceof $bn) o = u;else try {
      (await t.compute(u, n, i, a)) && (s = !0);
    } catch (d) {
      aP(d);
    }
  }
  return s ? a : o && r !== "never" ? (await t.compute(o, n, i, a), a) : [];
}
function chh(t, e) {
  const {
      colorProvider: n
    } = t.get(Dd),
    i = t.get(ld).getModel(e);
  if (!i) throw _S();
  const r = t.get(fi).getValue("editor.defaultColorDecorators", {
    resource: e
  });
  return {
    model: i,
    colorProviderRegistry: n,
    defaultColorDecoratorsEnablement: r
  };
}
var uhh,
  dhh,
  hhh,
  _Pr = L({
    "color.js"() {
      "use strict";

      E(), fo(), bi(), Ep(), Bf(), vta(), ur(), uhh = class {
        constructor() {}
        async compute(t, e, n, i) {
          const r = await t.provideDocumentColors(e, n);
          if (Array.isArray(r)) for (const s of r) i.push({
            colorInfo: s,
            provider: t
          });
          return Array.isArray(r);
        }
      }, dhh = class {
        constructor() {}
        async compute(t, e, n, i) {
          const r = await t.provideDocumentColors(e, n);
          if (Array.isArray(r)) for (const s of r) i.push({
            range: s.range,
            color: [s.color.red, s.color.green, s.color.blue, s.color.alpha]
          });
          return Array.isArray(r);
        }
      }, hhh = class {
        constructor(t) {
          this.colorInfo = t;
        }
        async compute(t, e, n, i) {
          const r = await t.provideColorPresentations(e, this.colorInfo, Qs.None);
          return Array.isArray(r) && i.push(...r), Array.isArray(r);
        }
      };
    }
  }),
  bta,
  D6e,
  phh,
  iui = L({
    "colorDetector.js"() {
      "use strict";

      E(), Xn(), pb(), bi(), qt(), Ve(), GN(), Da(), q_n(), Js(), AC(), MHe(), Bf(), _Pr(), ur(), bta = Object.create({}), D6e = class extends at {
        constructor(t, e, n, i) {
          super(), this._editor = t, this._configurationService = e, this._languageFeaturesService = n, this._localToDispose = this._register(new Pt()), this._decorationsIds = [], this._colorDatas = new Map(), this._decoratorLimitReporter = this._register(new phh()), this._colorDecorationClassRefs = this._register(new Pt()), this._colorDecoratorIds = this._editor.createDecorationsCollection(), this._ruleFactory = new EQo(this._editor), this._debounceInformation = i.for(n.colorProvider, "Document Colors", {
            min: D6e.RECOMPUTE_TIME
          }), this._register(t.onDidChangeModel(() => {
            this._isColorDecoratorsEnabled = this.isEnabled(), this.updateColors();
          })), this._register(t.onDidChangeModelLanguage(() => this.updateColors())), this._register(n.colorProvider.onDidChange(() => this.updateColors())), this._register(t.onDidChangeConfiguration(r => {
            const s = this._isColorDecoratorsEnabled;
            this._isColorDecoratorsEnabled = this.isEnabled(), this._defaultColorDecoratorsEnablement = this._editor.getOption(153);
            const o = s !== this._isColorDecoratorsEnabled || r.hasChanged(21),
              a = r.hasChanged(153);
            (o || a) && (this._isColorDecoratorsEnabled ? this.updateColors() : this.removeAllDecorations());
          })), this._timeoutTimer = null, this._computePromise = null, this._isColorDecoratorsEnabled = this.isEnabled(), this._defaultColorDecoratorsEnablement = this._editor.getOption(153), this.updateColors();
        }
        isEnabled() {
          const t = this._editor.getModel();
          if (!t) return !1;
          const e = t.getLanguageId(),
            n = this._configurationService.getValue(e);
          if (n && typeof n == "object") {
            const i = n.colorDecorators;
            if (i && i.enable !== void 0 && !i.enable) return i.enable;
          }
          return this._editor.getOption(20);
        }
        get limitReporter() {
          return this._decoratorLimitReporter;
        }
        static get(t) {
          return t.getContribution(this.ID);
        }
        dispose() {
          this.stop(), this.removeAllDecorations(), super.dispose();
        }
        updateColors() {
          if (this.stop(), !this._isColorDecoratorsEnabled) return;
          const t = this._editor.getModel();
          !t || !this._languageFeaturesService.colorProvider.has(t) || (this._localToDispose.add(this._editor.onDidChangeModelContent(() => {
            this._timeoutTimer || (this._timeoutTimer = new ZE(), this._timeoutTimer.cancelAndSet(() => {
              this._timeoutTimer = null, this.beginCompute();
            }, this._debounceInformation.get(t)));
          })), this.beginCompute());
        }
        async beginCompute() {
          this._computePromise = XE(async t => {
            const e = this._editor.getModel();
            if (!e) return [];
            const n = new eT(!1),
              i = await ahh(this._languageFeaturesService.colorProvider, e, t, this._defaultColorDecoratorsEnablement);
            return this._debounceInformation.update(e, n.elapsed()), i;
          });
          try {
            const t = await this._computePromise;
            this.updateDecorations(t), this.updateColorDecorators(t), this._computePromise = null;
          } catch (t) {
            Sr(t);
          }
        }
        stop() {
          this._timeoutTimer && (this._timeoutTimer.cancel(), this._timeoutTimer = null), this._computePromise && (this._computePromise.cancel(), this._computePromise = null), this._localToDispose.clear();
        }
        updateDecorations(t) {
          const e = t.map(n => ({
            range: {
              startLineNumber: n.colorInfo.range.startLineNumber,
              startColumn: n.colorInfo.range.startColumn,
              endLineNumber: n.colorInfo.range.endLineNumber,
              endColumn: n.colorInfo.range.endColumn
            },
            options: eg.EMPTY
          }));
          this._editor.changeDecorations(n => {
            this._decorationsIds = n.deltaDecorations(this._decorationsIds, e), this._colorDatas = new Map(), this._decorationsIds.forEach((i, r) => this._colorDatas.set(i, t[r]));
          });
        }
        updateColorDecorators(t) {
          this._colorDecorationClassRefs.clear();
          const e = [],
            n = this._editor.getOption(21);
          for (let r = 0; r < t.length && e.length < n; r++) {
            const {
                red: s,
                green: o,
                blue: a,
                alpha: l
              } = t[r].colorInfo.color,
              c = new ca(Math.round(s * 255), Math.round(o * 255), Math.round(a * 255), l),
              u = `rgba(${c.r}, ${c.g}, ${c.b}, ${c.a})`,
              d = this._colorDecorationClassRefs.add(this._ruleFactory.createClassNameRef({
                backgroundColor: u
              }));
            e.push({
              range: {
                startLineNumber: t[r].colorInfo.range.startLineNumber,
                startColumn: t[r].colorInfo.range.startColumn,
                endLineNumber: t[r].colorInfo.range.endLineNumber,
                endColumn: t[r].colorInfo.range.endColumn
              },
              options: {
                description: "colorDetector",
                before: {
                  content: lyr,
                  inlineClassName: `${d.className} colorpicker-color-decoration`,
                  inlineClassNameAffectsLetterSpacing: !0,
                  attachedData: bta
                }
              }
            });
          }
          const i = n < t.length ? n : !1;
          this._decoratorLimitReporter.update(t.length, i), this._colorDecoratorIds.set(e);
        }
        removeAllDecorations() {
          this._editor.removeDecorations(this._decorationsIds), this._decorationsIds = [], this._colorDecoratorIds.clear(), this._colorDecorationClassRefs.clear();
        }
        getColorData(t) {
          const e = this._editor.getModel();
          if (!e) return null;
          const n = e.getDecorationsInRange(zt.fromPositions(t, t)).filter(i => this._colorDatas.has(i.id));
          return n.length === 0 ? null : this._colorDatas.get(n[0].id);
        }
        isColorDecoration(t) {
          return this._colorDecoratorIds.has(t);
        }
      }, D6e.ID = "editor.contrib.colorDetector", D6e.RECOMPUTE_TIME = 1e3, D6e = Ae([F(1, fi), F(2, Dd), F(3, E0e)], D6e), phh = class extends at {
        constructor() {
          super(...arguments), this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._computed = 0, this._limited = !1;
        }
        get computed() {
          return this._computed;
        }
        get limited() {
          return this._limited;
        }
        update(t, e) {
          (t !== this._computed || e !== this._limited) && (this._computed = t, this._limited = e, this._onDidChange.fire());
        }
      };
    }
  }),
  yta,
  mhh,
  fhh,
  ghh,
  vhh,
  _hh,
  bhh,
  yhh,
  Shh,
  khh,
  whh,
  D8t,
  Chh,
  Thh,
  N8t,
  Ehh,
  Ihh,
  bPr = L({
    "hoverActionIds.js"() {
      "use strict";

      E(), Lt(), yta = "editor.action.showHover", mhh = "editor.action.showDefinitionPreviewHover", fhh = "editor.action.hideHover", ghh = "editor.action.scrollUpHover", vhh = "editor.action.scrollDownHover", _hh = "editor.action.scrollLeftHover", bhh = "editor.action.scrollRightHover", yhh = "editor.action.pageUpHover", Shh = "editor.action.pageDownHover", khh = "editor.action.goToTopHover", whh = "editor.action.goToBottomHover", D8t = "editor.action.increaseHoverVerbosityLevel", Chh = "editor.action.increaseHoverVerbosityLevelFromAccessibleView", Thh = D(1246, null), N8t = "editor.action.decreaseHoverVerbosityLevel", Ehh = "editor.action.decreaseHoverVerbosityLevelFromAccessibleView", Ihh = D(1247, null);
    }
  }),
  Hbn,
  Sta,
  kta,
  wta,
  Cta,
  yPr,
  SPr = L({
    "commandIds.js"() {
      "use strict";

      E(), Hbn = "editor.action.inlineSuggest.commit", Sta = "editor.action.inlineSuggest.showPrevious", kta = "editor.action.inlineSuggest.showNext", wta = "editor.action.inlineSuggest.jump", Cta = "editor.action.inlineSuggest.hide", yPr = "editor.action.inlineSuggest.toggleShowCollapsed";
    }
  }),
  f_1 = L({
    "inlineCompletionsHintsWidget.css"() {}
  }),
  kPr,
  xhh,
  Ahh,
  I0e,
  Rhh,
  Phh,
  wPr,
  CPr = L({
    "inlineCompletionsHintsWidget.js"() {
      "use strict";

      E(), qn(), g8t(), xz(), P8t(), gu(), ho(), Xn(), vs(), Fnt(), Ve(), Qc(), Ri(), na(), Lt(), RC(), C0e(), ss(), ds(), Vi(), wg(), kt(), nu(), zv(), v_(), qc(), Ey(), SPr(), f_1(), kPr = class extends at {
        constructor(t, e, n) {
          super(), this.editor = t, this.model = e, this.instantiationService = n, this.alwaysShowToolbar = qv(this, this.editor.onDidChangeConfiguration, () => this.editor.getOption(64).showToolbar === "always"), this.sessionPosition = void 0, this.position = ea(this, i => {
            const r = this.model.read(i)?.primaryGhostText.read(i);
            if (!this.alwaysShowToolbar.read(i) || !r || r.parts.length === 0) return this.sessionPosition = void 0, null;
            const s = r.parts[0].column;
            this.sessionPosition && this.sessionPosition.lineNumber !== r.lineNumber && (this.sessionPosition = void 0);
            const o = new rr(r.lineNumber, Math.min(s, this.sessionPosition?.column ?? Number.MAX_SAFE_INTEGER));
            return this.sessionPosition = o, o;
          }), this._register(BI((i, r) => {
            const s = this.model.read(i);
            if (!s || !this.alwaysShowToolbar.read(i)) return;
            const o = Jde((l, c) => {
                const u = c.add(this.instantiationService.createInstance(I0e.hot.read(l), this.editor, !0, this.position, s.selectedInlineCompletionIndex, s.inlineCompletionsCount, s.activeCommands, s.warning, () => {}));
                return t.addContentWidget(u), c.add(On(() => t.removeContentWidget(u))), c.add(eh(d => {
                  this.position.read(d) && s.lastTriggerKind.read(d) !== iRe.Explicit && s.triggerExplicitly();
                })), u;
              }),
              a = int(this, (l, c) => !!this.position.read(l) || !!c);
            r.add(eh(l => {
              a.read(l) && o.read(l);
            }));
          }));
        }
      }, kPr = Ae([F(2, _n)], kPr), xhh = Xa("inline-suggestion-hints-next", yt.chevronRight, D(1348, null)), Ahh = Xa("inline-suggestion-hints-previous", yt.chevronLeft, D(1349, null)), I0e = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
          super(), this.editor = t, this.withBorder = e, this._position = n, this._currentSuggestionIdx = i, this._suggestionCount = r, this._extraCommands = s, this._warning = o, this._relayout = a, this._commandService = l, this.keybindingService = u, this._contextKeyService = d, this._menuService = h, this.id = `InlineSuggestionHintsContentWidget${I0e.id++}`, this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._warningMessageContentNode = Jde((p, f) => {
            const g = this._warning.read(p);
            return g ? typeof g.message == "string" ? g.message : f.add(pci(g.message)).element : void 0;
          }), this._warningMessageNode = P_.div({
            class: "warningMessage",
            style: {
              maxWidth: 400,
              margin: 4,
              marginBottom: 4,
              display: ea(p => this._warning.read(p) ? "block" : "none")
            }
          }, [this._warningMessageContentNode]).keepUpdated(this._store), this.nodes = wv("div.inlineSuggestionsHints", {
            className: this.withBorder ? "monaco-hover monaco-hover-content" : ""
          }, [this._warningMessageNode.element, wv("div@toolBar")]), this.previousAction = this._register(this.createCommandAction(Sta, D(1351, null), ni.asClassName(Ahh))), this.availableSuggestionCountAction = this._register(new rl("inlineSuggestionHints.availableSuggestionCount", "", void 0, !1)), this.nextAction = this._register(this.createCommandAction(kta, D(1352, null), ni.asClassName(xhh))), this.inlineCompletionsActionsMenus = this._register(this._menuService.createMenu(Nt.InlineCompletionsActions, this._contextKeyService)), this.clearAvailableSuggestionCountLabelDebounced = this._register(new Wu(() => {
            this.availableSuggestionCountAction.label = "";
          }, 100)), this.disableButtonsDebounced = this._register(new Wu(() => {
            this.previousAction.enabled = this.nextAction.enabled = !1;
          }, 100)), this._register(eh(p => {
            this._warningMessageContentNode.read(p), this._warningMessageNode.readEffect(p), this._relayout();
          })), this.toolBar = this._register(c.createInstance(wPr, this.nodes.toolBar, Nt.InlineSuggestionToolbar, {
            menuOptions: {
              renderShortTitle: !0
            },
            toolbarOptions: {
              primaryGroup: p => p.startsWith("primary")
            },
            actionViewItemProvider: (p, f) => {
              if (p instanceof cF) return c.createInstance(Phh, p, void 0);
              if (p === this.availableSuggestionCountAction) {
                const g = new Rhh(void 0, p, {
                  label: !0,
                  icon: !1
                });
                return g.setClass("availableSuggestionCount"), g;
              }
            },
            telemetrySource: "InlineSuggestionToolbar"
          })), this.toolBar.setPrependedPrimaryActions([this.previousAction, this.availableSuggestionCountAction, this.nextAction]), this._register(this.toolBar.onDidChangeDropdownVisibility(p => {
            I0e._dropDownVisible = p;
          })), this._register(eh(p => {
            this._position.read(p), this.editor.layoutContentWidget(this);
          })), this._register(eh(p => {
            const f = this._suggestionCount.read(p),
              g = this._currentSuggestionIdx.read(p);
            f !== void 0 ? (this.clearAvailableSuggestionCountLabelDebounced.cancel(), this.availableSuggestionCountAction.label = `${g + 1}/${f}`) : this.clearAvailableSuggestionCountLabelDebounced.schedule(), f !== void 0 && f > 1 ? (this.disableButtonsDebounced.cancel(), this.previousAction.enabled = this.nextAction.enabled = !0) : this.disableButtonsDebounced.schedule();
          })), this._register(eh(p => {
            const g = this._extraCommands.read(p).map(_ => ({
              class: void 0,
              id: _.id,
              enabled: !0,
              tooltip: _.tooltip || "",
              label: _.title,
              run: b => this._commandService.executeCommand(_.id)
            }));
            for (const [_, b] of this.inlineCompletionsActionsMenus.getActions()) for (const y of b) y instanceof cF && g.push(y);
            g.length > 0 && g.unshift(new Qh()), this.toolBar.setAdditionalSecondaryActions(g);
          }));
        }
        static get dropDownVisible() {
          return this._dropDownVisible;
        }
        createCommandAction(t, e, n) {
          const i = new rl(t, e, n, !0, () => this._commandService.executeCommand(t)),
            r = this.keybindingService.lookupKeybinding(t, this._contextKeyService);
          let s = e;
          return r && (s = D(1350, null, e, r.getLabel())), i.tooltip = s, i;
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
      }, I0e.hot = nci(I0e), I0e._dropDownVisible = !1, I0e.id = 0, I0e = Ae([F(8, sr), F(9, _n), F(10, Nl), F(11, Dr), F(12, Db)], I0e), Rhh = class extends Gve {
        constructor() {
          super(...arguments), this._className = void 0;
        }
        setClass(t) {
          this._className = t;
        }
        render(t) {
          super.render(t), this._className && t.classList.add(this._className);
        }
        updateTooltip() {}
      }, Phh = class extends EHe {
        updateLabel() {
          const t = this._keybindingService.lookupKeybinding(this._action.id, this._contextKeyService, !0);
          if (!t) return super.updateLabel();
          if (this.label) {
            const e = wv("div.keybinding").root;
            this._register(new eSt(e, Hf, {
              disableTitle: !0,
              ...lta
            })).set(t), this.label.textContent = this._action.label, this.label.appendChild(e), this.label.classList.add("inlineSuggestionStatusBarItemLabel");
          }
        }
        updateTooltip() {}
      }, wPr = class extends Soe {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(t, {
            resetMenu: e,
            ...n
          }, i, r, s, o, a, l), this.menuId = e, this.options2 = n, this.menuService = i, this.contextKeyService = r, this.menu = this._store.add(this.menuService.createMenu(this.menuId, this.contextKeyService, {
            emitEventsForSubmenuChanges: !0
          })), this.additionalActions = [], this.prependedPrimaryActions = [], this.additionalPrimaryActions = [], this._store.add(this.menu.onDidChange(() => this.updateToolbar())), this.updateToolbar();
        }
        updateToolbar() {
          const {
            primary: t,
            secondary: e
          } = znt(this.menu.getActions(this.options2?.menuOptions), this.options2?.toolbarOptions?.primaryGroup, this.options2?.toolbarOptions?.shouldInlineSubmenu, this.options2?.toolbarOptions?.useSeparatorsInPrimaryActions);
          e.push(...this.additionalActions), t.unshift(...this.prependedPrimaryActions), t.push(...this.additionalPrimaryActions), this.setActions(t, e);
        }
        setPrependedPrimaryActions(t) {
          dm(this.prependedPrimaryActions, t, (e, n) => e === n) || (this.prependedPrimaryActions = t, this.updateToolbar());
        }
        setAdditionalPrimaryActions(t) {
          dm(this.additionalPrimaryActions, t, (e, n) => e === n) || (this.additionalPrimaryActions = t, this.updateToolbar());
        }
        setAdditionalSecondaryActions(t) {
          dm(this.additionalActions, t, (e, n) => e === n) || (this.additionalActions = t, this.updateToolbar());
        }
      }, wPr = Ae([F(3, Db), F(4, Dr), F(5, Og), F(6, Nl), F(7, sr), F(8, Ov)], wPr);
    }
  });
function TPr(t, e, n) {
  const i = Ox(t);
  return !(e < i.left || e > i.left + i.width || n < i.top || n > i.top + i.height);
}
var EPr = L({
    "hoverUtils.js"() {
      "use strict";

      E(), qn();
    }
  }),
  Mhh,
  Tta,
  IPr,
  Dhh = L({
    "hoverOperation.js"() {
      "use strict";

      E(), Xn(), bi(), qt(), Ve(), Mhh = class {
        constructor(t, e, n, i) {
          this.value = t, this.isComplete = e, this.hasLoadingMessage = n, this.options = i;
        }
      }, Tta = class extends at {
        constructor(t, e) {
          super(), this._editor = t, this._computer = e, this._onResult = this._register(new Ze()), this.onResult = this._onResult.event, this._asyncComputationScheduler = this._register(new IPr(n => this._triggerAsyncComputation(n), 0)), this._syncComputationScheduler = this._register(new IPr(n => this._triggerSyncComputation(n), 0)), this._loadingMessageScheduler = this._register(new IPr(n => this._triggerLoadingMessage(n), 0)), this._state = 0, this._asyncIterable = null, this._asyncIterableDone = !1, this._result = [];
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
        _setState(t, e) {
          this._options = e, this._state = t, this._fireResult(e);
        }
        _triggerAsyncComputation(t) {
          this._setState(2, t), this._syncComputationScheduler.schedule(t, this._secondWaitTime), this._computer.computeAsync ? (this._asyncIterableDone = !1, this._asyncIterable = nQy(e => this._computer.computeAsync(t, e)), (async () => {
            try {
              for await (const e of this._asyncIterable) e && (this._result.push(e), this._fireResult(t));
              this._asyncIterableDone = !0, (this._state === 3 || this._state === 4) && this._setState(0, t);
            } catch (e) {
              Sr(e);
            }
          })()) : this._asyncIterableDone = !0;
        }
        _triggerSyncComputation(t) {
          this._computer.computeSync && (this._result = this._result.concat(this._computer.computeSync(t))), this._setState(this._asyncIterableDone ? 0 : 3, t);
        }
        _triggerLoadingMessage(t) {
          this._state === 3 && this._setState(4, t);
        }
        _fireResult(t) {
          if (this._state === 1 || this._state === 2) return;
          const e = this._state === 0,
            n = this._state === 4;
          this._onResult.fire(new Mhh(this._result.slice(0), e, n, t));
        }
        start(t, e) {
          if (t === 0) this._state === 0 && (this._setState(1, e), this._asyncComputationScheduler.schedule(e, this._firstWaitTime), this._loadingMessageScheduler.schedule(e, this._loadingMessageTime));else switch (this._state) {
            case 0:
              this._triggerAsyncComputation(e), this._syncComputationScheduler.cancel(), this._triggerSyncComputation(e);
              break;
            case 2:
              this._syncComputationScheduler.cancel(), this._triggerSyncComputation(e);
              break;
          }
        }
        cancel() {
          this._asyncComputationScheduler.cancel(), this._syncComputationScheduler.cancel(), this._loadingMessageScheduler.cancel(), this._asyncIterable && (this._asyncIterable.cancel(), this._asyncIterable = null), this._result = [], this._options = void 0, this._state = 0;
        }
        get options() {
          return this._options;
        }
      }, IPr = class extends at {
        constructor(t, e) {
          super(), this._scheduler = this._register(new Wu(() => t(this._options), e));
        }
        schedule(t, e) {
          this._options = t, this._scheduler.schedule(e);
        }
        cancel() {
          this._scheduler.cancel();
        }
      };
    }
  }),
  Wbn,
  rui = L({
    "resizable.js"() {
      "use strict";

      E(), qn(), w0e(), qt(), Ve(), Wbn = class {
        constructor() {
          this._onDidWillResize = new Ze(), this.onDidWillResize = this._onDidWillResize.event, this._onDidResize = new Ze(), this.onDidResize = this._onDidResize.event, this._sashListener = new Pt(), this._size = new ed(0, 0), this._minSize = new ed(0, 0), this._maxSize = new ed(Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER), this.domNode = document.createElement("div"), this._eastSash = new A6e(this.domNode, {
            getVerticalSashLeft: () => this._size.width
          }, {
            orientation: 0
          }), this._westSash = new A6e(this.domNode, {
            getVerticalSashLeft: () => 0
          }, {
            orientation: 0
          }), this._northSash = new A6e(this.domNode, {
            getHorizontalSashTop: () => 0
          }, {
            orientation: 1,
            orthogonalEdge: D2r.North
          }), this._southSash = new A6e(this.domNode, {
            getHorizontalSashTop: () => this._size.height
          }, {
            orientation: 1,
            orthogonalEdge: D2r.South
          }), this._northSash.orthogonalStartSash = this._westSash, this._northSash.orthogonalEndSash = this._eastSash, this._southSash.orthogonalStartSash = this._westSash, this._southSash.orthogonalEndSash = this._eastSash;
          let t,
            e = 0,
            n = 0;
          this._sashListener.add(sn.any(this._northSash.onDidStart, this._eastSash.onDidStart, this._southSash.onDidStart, this._westSash.onDidStart)(() => {
            t === void 0 && (this._onDidWillResize.fire(), t = this._size, e = 0, n = 0);
          })), this._sashListener.add(sn.any(this._northSash.onDidEnd, this._eastSash.onDidEnd, this._southSash.onDidEnd, this._westSash.onDidEnd)(() => {
            t !== void 0 && (t = void 0, e = 0, n = 0, this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          })), this._sashListener.add(this._eastSash.onDidChange(i => {
            t && (n = i.currentX - i.startX, this.layout(t.height + e, t.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              east: !0
            }));
          })), this._sashListener.add(this._westSash.onDidChange(i => {
            t && (n = -(i.currentX - i.startX), this.layout(t.height + e, t.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              west: !0
            }));
          })), this._sashListener.add(this._northSash.onDidChange(i => {
            t && (e = -(i.currentY - i.startY), this.layout(t.height + e, t.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              north: !0
            }));
          })), this._sashListener.add(this._southSash.onDidChange(i => {
            t && (e = i.currentY - i.startY, this.layout(t.height + e, t.width + n), this._onDidResize.fire({
              dimension: this._size,
              done: !1,
              south: !0
            }));
          })), this._sashListener.add(sn.any(this._eastSash.onDidReset, this._westSash.onDidReset)(i => {
            this._preferredSize && (this.layout(this._size.height, this._preferredSize.width), this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          })), this._sashListener.add(sn.any(this._northSash.onDidReset, this._southSash.onDidReset)(i => {
            this._preferredSize && (this.layout(this._preferredSize.height, this._size.width), this._onDidResize.fire({
              dimension: this._size,
              done: !0
            }));
          }));
        }
        dispose() {
          this._northSash.dispose(), this._southSash.dispose(), this._eastSash.dispose(), this._westSash.dispose(), this._sashListener.dispose(), this._onDidResize.dispose(), this._onDidWillResize.dispose(), this.domNode.remove();
        }
        enableSashes(t, e, n, i) {
          this._northSash.state = t ? 3 : 0, this._eastSash.state = e ? 3 : 0, this._southSash.state = n ? 3 : 0, this._westSash.state = i ? 3 : 0;
        }
        layout(t = this.size.height, e = this.size.width) {
          const {
              height: n,
              width: i
            } = this._minSize,
            {
              height: r,
              width: s
            } = this._maxSize;
          t = Math.max(n, Math.min(r, t)), e = Math.max(i, Math.min(s, e));
          const o = new ed(e, t);
          ed.equals(o, this._size) || (this.domNode.style.height = t + "px", this.domNode.style.width = e + "px", this._size = o, this._northSash.layout(), this._eastSash.layout(), this._southSash.layout(), this._westSash.layout());
        }
        clearSashHoverState() {
          this._eastSash.clearSashHoverState(), this._westSash.clearSashHoverState(), this._northSash.clearSashHoverState(), this._southSash.clearSashHoverState();
        }
        get size() {
          return this._size;
        }
        set maxSize(t) {
          this._maxSize = t;
        }
        get maxSize() {
          return this._maxSize;
        }
        set minSize(t) {
          this._minSize = t;
        }
        get minSize() {
          return this._minSize;
        }
        set preferredSize(t) {
          this._preferredSize = t;
        }
        get preferredSize() {
          return this._preferredSize;
        }
      };
    }
  }),
  Nhh,
  Lhh,
  Ohh,
  g_1 = L({
    "resizableContentWidget.js"() {
      "use strict";

      E(), rui(), Ve(), qc(), qn(), Nhh = 30, Lhh = 24, Ohh = class extends at {
        constructor(t, e = new ed(10, 10)) {
          super(), this._editor = t, this.allowEditorOverflow = !0, this.suppressMouseDown = !1, this._resizableNode = this._register(new Wbn()), this._contentPosition = null, this._isResizing = !1, this._resizableNode.domNode.style.position = "absolute", this._resizableNode.minSize = ed.lift(e), this._resizableNode.layout(e.height, e.width), this._resizableNode.enableSashes(!0, !0, !0, !0), this._register(this._resizableNode.onDidResize(n => {
            this._resize(new ed(n.dimension.width, n.dimension.height)), n.done && (this._isResizing = !1);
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
          return this._contentPosition?.position ? rr.lift(this._contentPosition.position) : void 0;
        }
        _availableVerticalSpaceAbove(t) {
          const e = this._editor.getDomNode(),
            n = this._editor.getScrolledVisiblePosition(t);
          return !e || !n ? void 0 : Ox(e).top + n.top - Nhh;
        }
        _availableVerticalSpaceBelow(t) {
          const e = this._editor.getDomNode(),
            n = this._editor.getScrolledVisiblePosition(t);
          if (!e || !n) return;
          const i = Ox(e),
            r = ehe(e.ownerDocument.body),
            s = i.top + n.top + n.height;
          return r.height - s - Lhh;
        }
        _findPositionPreference(t, e) {
          const n = Math.min(this._availableVerticalSpaceBelow(e) ?? 1 / 0, t),
            i = Math.min(this._availableVerticalSpaceAbove(e) ?? 1 / 0, t),
            r = Math.min(Math.max(i, n), t),
            s = Math.min(t, r);
          let o;
          return this._editor.getOption(62).above ? o = s <= i ? 1 : 2 : o = s <= n ? 2 : 1, o === 1 ? this._resizableNode.enableSashes(!0, !0, !1, !1) : this._resizableNode.enableSashes(!1, !0, !0, !1), o;
        }
        _resize(t) {
          this._resizableNode.layout(t.height, t.width);
        }
      };
    }
  });
function Fhh(t, e, n, i, r, s) {
  const o = n + r / 2,
    a = i + s / 2,
    l = Math.max(Math.abs(t - o) - r / 2, 0),
    c = Math.max(Math.abs(e - a) - s / 2, 0);
  return Math.sqrt(l * l + c * c);
}