constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A, P, M, N, O, U, j, $, H, W, z, K, G, Y, Q, X) {
      super(), this._codeEditorService = t, this._reactiveStorageService = e, this._textModelService = n, this._commandService = i, this._aiAssertService = r, this._workspaceContextService = s, this._cppDiffingProviderBridgeService = o, this._cursorAuthenticationService = a, this._privateInferenceEnablementService = l, this._telemetryService = c, this.cppEventLogger = u, this._markerService = d, this._instantiationService = h, this._metricsService = p, this._statusbarService = f, this._diffingService = g, this._cppTypeService = _, this._languageFeaturesService = b, this._notebookEditorService = y, this._editorService = S, this._configurationService = k, this._cursorPredictionService = w, this._languageConfigurationService = T, this._everythingProviderService = I, this._viewsService = A, this._cppBadHeuristics = P, this.suggestionsService = M, this._cursorCredsService = N, this._importPredictionService = O, this._environmentService = U, this._cursorIgnoreService = j, this._contextKeyService = $, this._keybindingService = H, this._aiService = W, this._inlineDiffService = z, this._storageService = K, this.analyticsService = G, this.experimentService = Y, this._cursorHooksService = Q, this._cursorRulesService = X, this.lastReloadConfigTimestamp = 0, this.recentlyViewedFilesInfo = new Mv(20), this.modelListeners = new Map(), this.modelDisposalTokens = new Map(), this.editorListeners = new Map(), this.lastLine = void 0, this.lastAcceptedSuggestionDetails = void 0, this.lastNonAbortedRequestId = void 0, this.lastStartedRequestId = void 0, this.lastShownRequestId = void 0, this.cachedDiffHistories = new Mv(10), this.monotonicallyIncreasingDiffHistoryId = 0, this.cachedPreviousModelValues = new Mv(3), this.latestGenerationUUID = void 0, this.extraGreensToRemove = [], this.recentDiagnostics = [], this.editsCacheForWordAccepts = new n6x(2), this.followupSuggestions = new l6x(5), this.suggestionsCache = new c6x(5, 6), this.truncationCache = new Mv(3), this.suggestionTypeMap = new Mv(10), this.editorThatWeHidGhostTextOn = void 0, this.streams = [], this.holdDownAbortController = void 0, this.numberOfClearedSuggestionsSinceLastAccept = 0, this.lastEditTime = void 0, this.mostRecentDiffFlushedModelVersionAndId = void 0, this.statusbarElement = this._register(new ei()), this.redDecorationIds = {}, this.lastCursorMovementWasCursorPrediction = !1, this.cursorPredictionsAcceptedSinceLastEdit = [], this.activeNextActionId = void 0, this.previousNextActions = new Mv(5), this.multidiffRestStreams = new Mv(5), this.displayFusedCursorPredictionOnceReady = void 0, this.isDev = !1, this.boundToTab = !1, this.isHandlingTabAccept = !1, this.suggestion = this._register(new Pb(void 0)), this.additionalSuggestion = this._register(new Pb([])), this.peekViewSuggestion = this._register(new Pb(void 0)), this.shouldNotTriggerFromInlineDiffReject = !1, this.showingCppUpsell = this._register(new Pb(!1)), this._statusBarRenderDisposables = this._register(new Pt()), this.statusBarHoverElement = document.createElement("div"), this.handleKeyDownForCppKeys = oe => {
        const le = performance.now(),
          ce = this.experimentService.checkFeatureGate("cpp_perf_instrumentation", {
            disableExposureLog: !1
          });
        if (this.persistentStorage().cppEnabled === !0 && !(oe.key === "Tab" && oe.shiftKey)) {
          if (this.updateShouldAcceptTabContextKey(), oe.key === "Escape" && oe.ctrlKey === !1 && oe.altKey === !1 && oe.metaKey === !1 && this.suggestion.value !== void 0) {
            const ae = this.getFocusedCodeEditor();
            ae !== null && this.markEditAsRejected(ae, !1), this.clearDecorationsSlowEnumeratesAllDecorations(), this.rejectAndResetAllCppSuggestions(), this._cursorPredictionService.maybeShowHintLineWidget(), this._cursorPredictionService.updateHintLineWidgetMarginLeft(void 0), ae !== null && this._importPredictionService.showCorrectUI(ae);
          } else if (oe.key === "Escape" && oe.ctrlKey === !1 && oe.altKey === !1 && oe.metaKey === !1) if (this.persistentStorage().cppAutoImportEnabled) {
            const ae = this.getFocusedCodeEditor();
            ae !== null && this._importPredictionService.maybeRejectShownImport(ae) ? (oe.preventDefault(), oe.stopImmediatePropagation(), oe.stopPropagation()) : this._cursorPredictionService.cursorPrediction.value !== void 0 && this._cursorPredictionService.clearCursorPrediction();
          } else this._cursorPredictionService.cursorPrediction.value !== void 0 && this._cursorPredictionService.clearCursorPrediction();
          ce && queueMicrotask(() => {
            const ae = performance.now() - le;
            ae > 50 && mv(new Error("Slow handleKeyDownForCppKeys (>50ms)"), {
              captureContext: {
                tags: {
                  client_error_type: "slow_cpp_keydown"
                },
                extra: {
                  duration_ms: Math.round(ae),
                  key: oe.key
                },
                fingerprint: ["handleKeyDownForCppKeys_slow"],
                level: "warning"
              }
            });
          });
        }
      }, this.triggerCppOnLintErrorAbortControllers = new Map(), this.maxConcurrentCppRequests = 6, this.overriddenDiffHistory = void 0, this.truncateCurrentFile = (oe, le, ce, ae) => {
        if (oe.length < P6x) return oe;
        const de = oe.split(ce);
        let ue = Math.max(0, le - yio),
          pe = Math.min(de.length, le + yio);
        const me = yio - le,
          fe = le - (de.length - yio);
        me > 0 ? pe = Math.min(de.length, pe + me) : fe > 0 && (ue = Math.max(0, ue - fe));
        const be = this.truncationCache.get(ae.uri),
          ge = 20;
        if (be && be.length > 0) {
          let _e = !1;
          for (const {
            decorationId: Ee,
            originalWidth: ye
          } of be) {
            const Te = ae.getDecorationRange(Ee);
            if (!Te) continue;
            const Ce = Math.abs(Te.startLineNumber - ue) < ge && (ue !== 0 || Te.startLineNumber === 1),
              De = Math.abs(Te.endLineNumber - pe) < ge && (pe !== de.length || Te.endLineNumber === de.length);
            if (Te && Ce && De && Math.abs(pe - ue - ye) < ge) {
              ue = Te.startLineNumber, pe = Te.endLineNumber, _e = !0;
              break;
            }
          }
          if (!_e) {
            const Ee = ae.deltaDecorations([], [{
              range: new zt(ue, 1, pe, 1),
              options: {
                description: "cpp-truncation-cache"
              }
            }])[0];
            be.push({
              decorationId: Ee,
              originalWidth: pe - ue
            });
            for (const ye of be.slice(0, -Dty)) ae.deltaDecorations([ye.decorationId], []);
            this.truncationCache.set(ae.uri, be.slice(-Dty));
          }
        } else {
          const _e = ae.deltaDecorations([], [{
            range: new zt(ue, 1, pe, 1),
            options: {
              description: "cpp-truncation-cache"
            }
          }])[0];
          this.truncationCache.set(ae.uri, [{
            decorationId: _e,
            originalWidth: pe - ue
          }]);
        }
        for (let _e = 0; _e < ue; _e++) de[_e] = "";
        for (let _e = pe; _e < de.length; _e++) de[_e] = "";
        return de.join(ce);
      }, this.decIdsThatAreNotInReactiveStorage = {
        green: []
      }, this.didShowGreenHighlights = !1, this.removedCppNoopGenerationUUIDS = [], this.generationStartTimes = {}, this._editorScopedTabKeys = new Map(), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.goToFileVisibleKey = $9n.bindTo(this._contextKeyService), this.codePreviewVisibleKey = H9n.bindTo(this._contextKeyService), this.statusbarElement.value = this._statusbarService.addEntry(this.statusBarElementProps(), "Cursor Tab", 1, 1e3), this.updateStatusBarElement(), this.aiServerBackendClient = this._instantiationService.createInstance(gb, {
        service: C4e
      }), this.cppServerBackendClient = this._instantiationService.createInstance(gb, {
        service: frs
      }), this.loadCopilotPlusPlusConfigFromGithubCopilot(), this._register(kW(() => {
        this.mainRegisterCppListenersToEditorIfCppEnabled();
      })), this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this.persistentStorage().cppEnabled],
        onChange: async () => {
          const oe = this.persistentStorage().cppEnabled;
          this.cppEnabledContextKey.set(oe), oe ? this.unsnoozeCpp() : this.snoozeCppTimeout || this.maybeReenableCppIfSnoozed(), this.sendCppEnabledUpdateRequest(), this.abortAllCppRequests();
          const le = performance.now();
          this.mainRegisterCppListenersToEditorIfCppEnabled(), this.rejectAndResetAllCppSuggestions(), this.loadCppConfigIncludingHandlingProAccess(), this.updateStatusBarElement();
          const ce = performance.now();
          this._metricsService.distribution({
            stat: "cppclient.reload",
            value: ce - le
          });
        }
      }), this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this.persistentStorage().cppConfig],
        onChange: async () => {
          this.updateStatusBarElement();
        }
      }), this._register(this._cursorAuthenticationService.onDidChangeSubscription(() => {
        this.updateStatusBarElement(), this.loadCppConfigIncludingHandlingProAccess();
      })), this._register(this._editorService.onDidActiveEditorChange(() => {
        this.updateStatusBarElement();
      }));
      const ee = () => {
        this.updateStatusBarElement();
      };
      this._cursorAuthenticationService.addLoginChangedListener(ee), this._register(On(() => this._cursorAuthenticationService.removeLoginChangedListener(ee)));
      const te = () => {
        this.updateStatusBarElement(), this.loadCppConfigIncludingHandlingProAccess();
      };
      this._cursorAuthenticationService.addSubscriptionChangedListener(te), this._register(On(() => this._cursorAuthenticationService.removeSubscriptionChangedListener(te))), this._register(this._configurationService.onDidChangeConfiguration(oe => {
        oe.affectsConfiguration(sat) && this.updateStatusBarElement();
      })), this.loadCppConfigIncludingHandlingProAccess(), this.mainRegisterCppListenersToEditorIfCppEnabled(), this.suggestionsCache.addListener((oe, le, ce) => {
        if (this.getCurrentSuggestion() === void 0 && !(this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.isShowingImportSuggestion())) {
          this.logCppTime(oe), this.displayCppSuggestion(ce, le, oe), this.suggestionsCache.removeSuggestion(oe);
          return;
        }
      });
      const {
        clientDebounceDuration: ie,
        totalDebounceDuration: re
      } = this.getNewDebounceDurations();
      this.debouncer = new wrf(ie, re, 1e3), this.isDev = !this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment, this._importPredictionService.registerCppMethods({
        getPartialCppRequest: this.getPartialCppRequest.bind(this),
        getModelName: this.getModelName.bind(this),
        getCurrentSuggestion: this.getCurrentSuggestion.bind(this),
        getRecentAndNearLocationLinterErrors: this.getRecentAndNearLocationLinterErrors.bind(this),
        truncateCurrentFile: this.truncateCurrentFile.bind(this),
        getFocusedCodeEditor: this.getFocusedCodeEditor.bind(this),
        isTextFocusedOrSimilarlyFocused: this.isTextFocusedOrSimilarlyFocused.bind(this),
        updateShouldAcceptTabContextKey: this.updateShouldAcceptTabContextKey.bind(this)
      }), this.shouldAcceptTabContextKey = this._contextKeyService.createKey(zuu, !1);
      const se = () => {
        const le = this._keybindingService.lookupKeybinding(T$e)?.getDispatchChords();
        this.boundToTab = le?.[0] === "Tab" || le?.[0] === "[Tab]", this.updateShouldAcceptTabContextKey();
      };
      this._register(this._keybindingService.onDidUpdateKeybindings(() => {
        se();
      })), se(), this._register(this.suggestion.event(() => {
        this.updateShouldAcceptTabContextKey();
      })), this.cppEnabledContextKey = Ety.bindTo(this._contextKeyService), this.cppEnabledContextKey.set(this.persistentStorage().cppEnabled), this._register(this._cursorPredictionService.cursorPrediction.event(() => {
        this.updateShouldAcceptTabContextKey();
      })), this._register(this._importPredictionService.onDidChangeImportPrediction(() => {
        this.updateShouldAcceptTabContextKey();
      })), this.cppSnoozedContextKey = Guu.bindTo(this._contextKeyService), this.cppSnoozedContextKey.set(!!this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed), this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed],
        onChange: () => {
          this.cppSnoozedContextKey.set(this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed !== void 0);
        }
      }), this.persistentStorage().cppEnabled || this.maybeReenableCppIfSnoozed();
    }
    cppServerClient() {
      return this.cppServerBackendClient.get();
    }
    get dontTriggerCppBecauseChangeIsFromCpp() {
      return _io.current;
    }
    set dontTriggerCppBecauseChangeIsFromCpp(t) {
      _io.current = t;
    }
    diffHistoryKey(t) {
      return `${t.id}-${t.getVersionId()}-${t.uri.fsPath}`;
    }
    cachedModelValuesKey(t) {
      return `${t.id}-${t.uri.fsPath}`;
    }
    aiClient() {
      return this.aiServerBackendClient.get();
    }
    setPeekViewSuggestion(t) {
      this.peekViewSuggestion.change(t);
    }
    setShowingCppUpsell(t) {
      this.showingCppUpsell.value !== t && this.showingCppUpsell.change(t);
    }
    getSnoozeDuration() {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozeDuration;
      return t === void 0 ? 300 * 1e3 : t;
    }
    snoozeCpp(t, e) {
      this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozed", Date.now()), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozeDuration", t);
      const n = this._reactiveStorageService.applicationUserPersistentStorage.cppEnabled;
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabledBeforeSnooze", n), this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !1);
      const i = e ?? t;
      this.snoozeCppTimeout = setTimeout(() => {
        this.unsnoozeCpp();
      }, i);
    }
    unsnoozeCpp() {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed === void 0) return;
      this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this._reactiveStorageService.applicationUserPersistentStorage.cppEnabledBeforeSnooze && this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozed", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozeDuration", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabledBeforeSnooze", void 0);
    }
    maybeReenableCppIfSnoozed() {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed,
        e = this.getSnoozeDuration();
      if (t !== void 0 && e !== void 0) {
        const n = Date.now(),
          i = t + e;
        if (i < n) this.unsnoozeCpp();else {
          const r = i - n;
          this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this.snoozeCppTimeout = setTimeout(() => {
            this.unsnoozeCpp();
          }, r);
        }
      }
    }
    uponFusedCursorPredictionReady(t, e) {
      if (!(e === null || !this.usingFusedCursorPredictionModel()) && (this.previousNextActions.set(t, {
        action: "fusedCursorPrediction",
        fusedCursorPrediction: e
      }), this.displayFusedCursorPredictionOnceReady !== void 0 && this.displayFusedCursorPredictionOnceReady.fusedCursorPredictionId === t)) {
        const n = this.getFocusedCodeEditor();
        if (n === null) return;
        const i = n.getModel();
        if (i === null || i.uri.toString() !== this.displayFusedCursorPredictionOnceReady.uri.toString()) return;
        this.displayFusedCursorPrediction({
          editor: n,
          model: i,
          fusedCursorPrediction: e,
          oldText: this.displayFusedCursorPredictionOnceReady.oldText,
          newText: this.displayFusedCursorPredictionOnceReady.newText
        });
      }
    }
    getLastAcceptedSuggestionDetails() {
      return this.lastAcceptedSuggestionDetails;
    }
    getNewDebounceDurations() {
      const t = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig;
      if (t === void 0) return {
        clientDebounceDuration: C6x,
        totalDebounceDuration: T6x
      };
      const e = t.clientDebounceDurationMillis,
        n = t.globalDebounceDurationMillis;
      return {
        clientDebounceDuration: e,
        totalDebounceDuration: n
      };
    }
    setSuggestionType(t, e) {
      this.suggestionTypeMap.set(t, e);
    }
    async dispose() {
      this.clearEditorListeners(), super.dispose();
      const t = new Pt();
      try {
        for (const [e, n] of this.truncationCache.entries()) (await sve(this._textModelService.createModelReference(e), t)).object.textEditorModel.deltaDecorations(n.map(r => r.decorationId), []);
      } finally {
        t.dispose();
      }
    }
    sendCppEnabledUpdateRequest() {
      this.persistentStorage().cppEnabled ? this._telemetryService.publicLogCapture("cpp.cppUpdate.cppEnabled") : this._telemetryService.publicLogCapture("cpp.cppUpdate.cppDisabled");
    }
    async keepCppModelStateUpdated() {
      if (!this._cursorAuthenticationService.isAuthenticated()) return;
      const t = await (await this.cppServerBackendClient.get()).availableModels({});
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppModelsState", e => ({
        cppModels: t.models
      }));
    }
    isAllowedCpp() {
      const t = !dL(this._privateInferenceEnablementService, "tab");
      return Rl.localMode || t ? !1 : fIk(this.persistentStorage().cppConfig, this._cursorAuthenticationService.isAuthenticated(), xns(this._cursorAuthenticationService.membershipType()));
    }
    isCppEnabledForEditor(t) {
      let e;
      if (t !== null) {
        const i = t.getModel();
        if (i == null || this.shouldSkipCppBecauseFileIsTooLarge(i) || this._cursorIgnoreService.shouldBlockUriFromReading(i.uri)) return !1;
        e = {
          languageId: xty(i),
          fsPath: this._workspaceContextService.asRelativePath(i.uri)
        };
      }
      if (e) {
        const i = this.persistentStorage().cppIgnorePatterns ?? [];
        for (const r of i) if (f$(r, e.fsPath)) return !1;
      }
      let n;
      try {
        n = this._configurationService.getValue(sat);
      } catch {
        n = [];
      }
      return gIk(this.persistentStorage().cppEnabled, e, n);
    }
    setCppDisabledForLanguage(t, e) {
      const n = this._configurationService.getValue(sat);
      Array.isArray(n) ? this._configurationService.updateValue(sat, e === "enabled" ? n.filter(i => i !== t) : [...n, t], 2) : this._configurationService.updateValue(sat, e === "enabled" ? [] : [t], 2);
    }
    isCppDisabledForLanguage(t) {
      try {
        const e = this._configurationService.getValue(sat);
        return NXm(t, e);
      } catch {
        return !1;
      }
    }
    getRedDecorationIds(t) {
      return this.redDecorationIds[t];
    }
    setRedDecorationIds(t, e) {
      this.redDecorationIds[t] = e(this.redDecorationIds[t] || []);
    }
    filterLinterErrors(t, e = Qu.Error) {
      return t.filter(n => n.severity >= e).filter(n => n.startLineNumber < Pty && n.endLineNumber < Pty && n.startColumn < Mty && n.endColumn < Mty);
    }
    loadCopilotPlusPlusConfigFromGithubCopilot() {
      if (this.persistentStorage().cppHasLoadedConfigFromCopilot !== !0) try {
        const t = this._configurationService.getValue("github.copilot.enable");
        if (t !== null && typeof t == "object") {
          const e = Object.keys(t).filter(n => t[n] === !1).filter(n => n !== "*");
          e.length > 0 && this._configurationService.updateValue(sat, e, 2);
        }
      } catch {} finally {
        this._reactiveStorageService.setApplicationUserPersistentStorage("cppHasLoadedConfigFromCopilot", !0);
      }
    }
    _createTooltip(t, e) {
      const n = al(),
        i = pV.get(n) ?? n.document.body,
        r = n.document.getElementById("cpp-cursor-prediction-tooltip-hover-over-element-1234"),
        s = r ?? document.createElement("div");
      r || (s.id = "cpp-cursor-prediction-tooltip-hover-over-element-1234", s.style.position = "absolute", s.style.backgroundColor = "var(--vscode-sideBar-background)", s.style.color = "var(--vscode-sideBar-foreground)", s.style.padding = "5px", s.style.borderRadius = "5px", s.style.zIndex = "1000", s.style.width = "200px", s.style.marginLeft = "4px", s.style.fontSize = "10px"), s.textContent !== e && (s.textContent = e), s.style.display = "none", s.parentElement !== i && i.appendChild(s), t.addEventListener("mouseenter", () => {
        n.requestAnimationFrame(() => {
          s.style.display = "block", s.style.transform = "translate(-9999px, -9999px)", n.requestAnimationFrame(() => {
            const o = s.getBoundingClientRect(),
              a = t.getBoundingClientRect();
            s.style.transform = `translate(${a.left - o.width / 2}px, ${a.top - o.height - 5}px)`;
            const l = n.setInterval(() => {
              t.matches(":hover") || (s.style.display = "none", n.clearInterval(l));
            }, 1e3);
            setTimeout(() => n.clearInterval(l), 6e4);
          });
        });
      }), t.addEventListener("mouseleave", () => {
        s.style.display = "none";
      });
    }
    _createTooltipIcon(t) {
      const e = document.createElement("i");
      return e.className = "codicon codicon-info", e.style.color = "var(--vscode-descriptionForeground)", e.style.display = "flex", e.style.alignItems = "center", e.style.justifyContent = "center", e.style.marginLeft = "2px", e.style.marginRight = "10px", e.style.marginBottom = "-0.1rem", e.style.cursor = "pointer", this._createTooltip(e, t), e;
    }
    _renderCppModelSelect(t) {
      const e = document.createElement("div");
      e.classList.add("cpp-status-bar-hover-element");
      const n = document.createElement("span");
      n.textContent = "Model", n.style.marginRight = "10px", e.appendChild(n);
      const i = document.createElement("div"),
        r = document.createElement("select"),
        s = this._reactiveStorageService.applicationUserPersistentStorage.cppModel || x0r;
      [x0r, ...this._reactiveStorageService.applicationUserPersistentStorage.cppModelsState.cppModels].forEach(l => {
        const c = document.createElement("option");
        c.value = l, c.textContent = l, c.selected = l === s, r.appendChild(c);
      }), r.addEventListener("change", l => {
        const c = l.target.value;
        c === x0r ? this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", void 0) : this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", c), this.loadCppConfigIncludingHandlingProAccess();
      }), r.style.background = "none", r.style.outline = "none", r.style.border = "none", r.style.color = "inherit", r.style.fontSize = "inherit", i.appendChild(r);
      const a = document.createElement("span");
      return a.textContent = "\u25BC", a.style.marginLeft = "4px", i.appendChild(a), i.style.border = "1px solid var(--vscode-settings-checkboxBorder)", i.style.borderRadius = "4px", i.style.padding = "1px 4px", i.style.marginLeft = "4px", e.appendChild(i), e;
    }
    _renderStatusCheckBox(t, e) {
      const n = document.createElement("div");
      n.classList.add("cpp-status-bar-hover-element");
      const i = e ? this.isCppDisabledForLanguage(e) : !this.persistentStorage().cppEnabled,
        r = e ? `Disable for ${e}` : "Disable globally",
        s = new fhe({
          isChecked: i,
          title: r,
          icon: i ? yt.check : void 0,
          ...MPr,
          hoverDelegate: {
            showHover: () => {},
            delay: 0
          }
        });
      s.domNode.classList.add("cpp-status-bar-toggle-checkbox"), t.add(s), t.add(s.onChange(() => {
        const a = s.checked;
        e ? this.setCppDisabledForLanguage(e, a ? "disabled" : "enabled") : (this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !a), a || this.unsnoozeCpp());
      }));
      const o = document.createElement("span");
      return o.textContent = r, o.style.marginRight = "6px", n.appendChild(o), n.appendChild(s.domNode), n;
    }
    statusBarElementProps() {
      for (this._cursorAuthenticationService.refreshAuthService(), this._statusBarRenderDisposables.clear(); this.statusBarHoverElement.firstChild;) this.statusBarHoverElement.removeChild(this.statusBarHoverElement.firstChild);
      const t = hO(this._editorService.activeTextEditorControl),
        e = this.updateStatusBarElement.bind(this);
      t?.onDidChangeModelLanguage(e, this, this._statusBarRenderDisposables);
      const n = t?.getModel();
      this.maybeReenableCppIfSnoozed();
      const i = this._cursorAuthenticationService.isAuthenticated(),
        r = this.isAllowedCpp(),
        s = this.isCppEnabledForEditor(t),
        o = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed,
        a = !dL(this._privateInferenceEnablementService, "tab");
      if (Rl.localMode || a) {
        const d = document.createElement("div");
        d.classList.add("cpp-status-bar-hover-element"), d.appendChild(document.createTextNode(Rl.localMode ? "Cursor Tab is unavailable in Cursor Private Inference" : `Cursor Tab: ${Nmn}`)), this.statusBarHoverElement.appendChild(d);
      } else if (r) {
        if (this.statusBarHoverElement.appendChild(this._renderStatusCheckBox(this._statusBarRenderDisposables)), n != null) {
          const d = xty(n);
          this.statusBarHoverElement.appendChild(this._renderStatusCheckBox(this._statusBarRenderDisposables, d));
        }
        this.statusBarHoverElement.appendChild(this._renderCppModelSelect(this._statusBarRenderDisposables)), this.statusBarHoverElement.appendChild(this._renderSnoozeButtons(this._statusBarRenderDisposables));
      } else if (i) {
        const d = document.createElement("div");
        d.classList.add("cpp-status-bar-hover-element"), d.appendChild(document.createTextNode("Requires pro (custom model). "));
        const h = document.createElement("a");
        h.href = "#", h.textContent = "Upgrade here.", h.style.marginLeft = "4px", h.onclick = p => {
          p.preventDefault(), this._cursorAuthenticationService.pay("pro", !1);
        }, d.appendChild(h), this.statusBarHoverElement.appendChild(d);
      } else {
        const d = document.createElement("div");
        d.classList.add("cpp-status-bar-hover-element"), d.appendChild(document.createTextNode("Please log in")), this.statusBarHoverElement.appendChild(d);
      }
      let l = "Cursor Tab",
        c = r && s ? "copilot-plus-plus-status-on" : "copilot-plus-plus-status-off";
      const u = n ? this._cursorIgnoreService.shouldIgnoreUriSync(n.uri)?.type : void 0;
      return o !== void 0 ? (l = "Cursor Tab (Snoozed)", c = "copilot-plus-plus-status-snoozed") : u === "cursorIgnore" && (l = "Cursor Tab (Ignored)", c = "copilot-plus-plus-status-off"), {
        name: "Cursor Tab",
        text: l,
        ariaLabel: l,
        cssClass: c,
        tooltip: this.statusBarHoverElement,
        dontHideHoverOnClick: !0,
        command: i ? Gul : Aty.ID
      };
    }
    updateStatusBarElement() {
      this.statusbarElement.value?.update(this.statusBarElementProps());
    }
    getMostRecentShownRequestId() {
      return this.lastShownRequestId;
    }
    getMostRecentNonAbortedRequestId() {
      return this.lastNonAbortedRequestId;
    }
    eventShouldKillPrevCpp(t) {
      return t.altKey === !0;
    }
    persistentStorage() {
      return this._reactiveStorageService.applicationUserPersistentStorage;
    }
    reallowCopilotIfWePreviousHidCopilotSuggestions() {
      this.editorThatWeHidGhostTextOn !== void 0 && (this.unhideCopilotSuggestion(this.editorThatWeHidGhostTextOn), $R.get(this.editorThatWeHidGhostTextOn)?.model.get()?.triggerExplicitly(), this.editorThatWeHidGhostTextOn = void 0);
    }
    isInVimNonInsertMode() {
      const t = this._statusbarService.getViewModel();
      for (const e of [...t.getEntries(0), ...t.getEntries(1)]) if (e.id === "vscodevim.vim.primary" && !["INSERT"].some(n => (e.container.textContent ?? "").includes(n))) return !0;
      return !1;
    }
    hasMultipleLinesSelection() {
      const t = this._codeEditorService.getActiveCodeEditor(),
        e = t?.getSelection();
      return t !== null && e !== null && e !== void 0 && e.startLineNumber !== e.endLineNumber;
    }
    cursorPredictorWouldTabInsteadOfAccepting() {
      const t = this._codeEditorService.getActiveCodeEditor();
      if (!t) return !1;
      const e = t.getModel();
      return e ? this._cursorPredictionService.shouldTabInsteadOfAccepting(t, e) : !1;
    }
    shouldTabInsteadOfAccepting() {
      if (this.isInVimNonInsertMode()) return !1;
      const t = this._codeEditorService.getActiveCodeEditor();
      if (!t) return !1;
      const e = t.getPosition(),
        n = t.getModel();
      if (!e || !n) return !1;
      const i = n.getEOL(),
        r = this.suggestion.value;
      if (r === void 0 || m6x(n, e.lineNumber) !== !0 || this._cursorPredictionService.getAcceptedJumpsCount(r.requestId) >= 1) return !1;
      const o = r.decorationId,
        a = t.getModel()?.getDecorationRange(o);
      if (a == null) return !1;
      const l = n.getValueInRange({
        startLineNumber: a.startLineNumber,
        startColumn: a.startColumn,
        endLineNumber: e.lineNumber,
        endColumn: e.column
      });
      if (l === void 0) return !1;
      let c = r.replaceText;
      e.lineNumber === a.endLineNumber && a.endColumn === 1 && (c = c + (n.getLineContent(e.lineNumber) ?? "") + i);
      const u = l.split(i).length - 1,
        d = l.split(i).at(-1)?.length;
      if (d === void 0) return !1;
      let h = c.split(i)[u];
      return h === void 0 || h.slice(0, d).trim() !== "" || (h = h.slice(d), h === void 0) ? !1 : h.trimStart() !== h;
    }
    async acceptNextWord() {
      if (this._configurationService.getValue(Rni) !== !0) return !1;
      const e = this.suggestion.value;
      if (e !== void 0) {
        this.dontTriggerCppBecauseChangeIsFromCpp = !0;
        const n = await this.acceptNextWordSuggestion(this.holdDownAbortController);
        if (n.type === HB.AcceptedWord) {
          const i = this._codeEditorService.getActiveCodeEditor();
          return i !== null && this.cleanupAfterNextWordSuggestion(i, n.edit), !0;
        } else if (n.type === HB.AcceptedAll) {
          const i = this._codeEditorService.getActiveCodeEditor();
          return i !== null && this.cleanupAfterAcceptSuggestion(i, e), !0;
        }
      }
      return !1;
    }
    markEditAsRejected(t, e) {
      const n = this.persistentStorage().cppConfig;
      if (n === void 0 || n.heuristics.includes(n7t.SUGGESTING_RECENTLY_REJECTED_EDIT) === !1 || n.recentlyRejectedEditThresholds === void 0) return;
      const i = t.getModel();
      if (i === null) return;
      const r = this.suggestion.value;
      if (r === void 0) return;
      const s = r.uri,
        o = this._workspaceContextService.asRelativePath(s);
      let {
        isNoOp: a
      } = Buu(i, r.startingSuggestionRange, r.replaceText, i.getEOL());
      if (a) return;
      const l = Uuu(i, r.startingSuggestionRange, r.replaceText, i.getEOL(), null);
      for (const c of l) this._everythingProviderService.onlyLocalProvider?.runCommand(pPe.RecordRejectedEdit, {
        relativePath: o,
        modelValue: c,
        onlySoftRejected: e
      });
    }
    mainRegisterCppListenersToEditorIfCppEnabled() {
      this.clearEditorListeners(), this.persistentStorage().cppEnabled === !0 ? this.registerAllCppListeners() : this.reallowCopilotIfWePreviousHidCopilotSuggestions();
    }
    clearEditorListeners() {
      this.editorListeners.forEach(t => t.forEach(e => e.dispose())), this.editorListeners.clear(), this.modelListeners.forEach(t => t.forEach(e => e.forEach(n => n.dispose()))), this.modelListeners.clear(), this.modelDisposalTokens.forEach(({
        cts: t,
        listener: e
      }) => {
        e.dispose(), t.dispose(!0);
      }), this.modelDisposalTokens.clear(), this._editorScopedTabKeys.clear();
    }
    clearModelListenersForEditor(t) {
      for (const [e, n] of this.modelListeners) {
        const i = n.get(t);
        i !== void 0 && (i.forEach(r => r.dispose()), n.delete(t), n.size === 0 && this.modelListeners.delete(e));
      }
    }
    async registerAllCppListeners() {
      if (this._everythingProviderService.onlyLocalProvider) {
        let e = 0;
        for (; !this._store.isDisposed && (await this._everythingProviderService.onlyLocalProvider.runCommand(pPe.Ack, null)) !== !0 && e < 1e3;) e++, await new Promise(n => setTimeout(n, 100));
      }
      if (this._store.isDisposed) return;
      for (let e of this._codeEditorService.listCodeEditors()) this.registerEditorListenersToEditor(e);
      this.editorListeners.set("global", [this._register(this._codeEditorService.onCodeEditorAdd(e => {
        this.registerEditorListenersToEditor(e);
      }))]), this._register(this._editorService.onDidActiveEditorChange(() => {
        const e = this._codeEditorService.getActiveCodeEditor();
        e === null || e.getModel() === null || this.hasRejectedTooManySuggestions() || this.isUserReadingCode() || this.fireCppSuggestionDebounced(e, YI.EditorChange);
      })), this.editorListeners.get("window")?.forEach(e => e.dispose());
      const t = new Pt();
      for (const {
        window: e
      } of qte()) t.add(si(e.document, "keydown", this.handleKeyDownForCppKeys));
      this.editorListeners.set("window", [t]);
    }