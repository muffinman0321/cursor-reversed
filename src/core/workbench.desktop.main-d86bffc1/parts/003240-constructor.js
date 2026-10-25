constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j, q, z, Y, Z, X, K, Q, te, ee) {
      super(), this._codeEditorService = e, this._reactiveStorageService = t, this._textModelService = n, this._commandService = i, this._aiAssertService = r, this._workspaceContextService = s, this._cppDiffingProviderBridgeService = o, this._cursorAuthenticationService = a, this._privateInferenceEnablementService = c, this._telemetryService = l, this.cppEventLogger = u, this._markerService = h, this._instantiationService = p, this._metricsService = g, this._statusbarService = f, this._diffingService = v, this._cppTypeService = b, this._languageFeaturesService = y, this._notebookEditorService = w, this._editorService = E, this._configurationService = x, this._cursorPredictionService = A, this._languageConfigurationService = M, this._everythingProviderService = D, this._viewsService = L, this._cppBadHeuristics = O, this.suggestionsService = F, this._cursorCredsService = H, this._importPredictionService = B, this._environmentService = G, this._cursorIgnoreService = j, this._contextKeyService = q, this._keybindingService = z, this._aiService = Y, this._inlineDiffService = Z, this._storageService = X, this.analyticsService = K, this.experimentService = Q, this._cursorHooksService = te, this._cursorRulesService = ee, this.lastReloadConfigTimestamp = 0, this.recentlyViewedFilesInfo = new ug(20), this.modelListeners = new Map(), this.modelDisposalTokens = new Map(), this.editorListeners = new Map(), this.lastLine = void 0, this.lastAcceptedSuggestionDetails = void 0, this.lastNonAbortedRequestId = void 0, this.lastStartedRequestId = void 0, this.lastShownRequestId = void 0, this.cachedDiffHistories = new ug(10), this.monotonicallyIncreasingDiffHistoryId = 0, this.cachedPreviousModelValues = new ug(3), this.latestGenerationUUID = void 0, this.extraGreensToRemove = [], this.recentDiagnostics = [], this.editsCacheForWordAccepts = new wsw(2), this.followupSuggestions = new Asw(5), this.suggestionsCache = new Rsw(5, 6), this.truncationCache = new ug(3), this.suggestionTypeMap = new ug(10), this.editorThatWeHidGhostTextOn = void 0, this.streams = [], this.holdDownAbortController = void 0, this.numberOfClearedSuggestionsSinceLastAccept = 0, this.lastEditTime = void 0, this.mostRecentDiffFlushedModelVersionAndId = void 0, this.statusbarElement = this._register(new on()), this.redDecorationIds = {}, this.lastCursorMovementWasCursorPrediction = !1, this.cursorPredictionsAcceptedSinceLastEdit = [], this.activeNextActionId = void 0, this.previousNextActions = new ug(5), this.multidiffRestStreams = new ug(5), this.displayFusedCursorPredictionOnceReady = void 0, this.isDev = !1, this.boundToTab = !1, this.isHandlingTabAccept = !1, this.suggestion = this._register(new vv(void 0)), this.additionalSuggestion = this._register(new vv([])), this.peekViewSuggestion = this._register(new vv(void 0)), this.shouldNotTriggerFromInlineDiffReject = !1, this.showingCppUpsell = this._register(new vv(!1)), this._statusBarRenderDisposables = this._register(new We()), this.statusBarHoverElement = document.createElement("div"), this.handleKeyDownForCppKeys = de => {
        const pe = performance.now(),
          fe = this.experimentService.checkFeatureGate("cpp_perf_instrumentation", {
            disableExposureLog: !1
          });
        if (this.persistentStorage().cppEnabled === !0 && !(de.key === "Tab" && de.shiftKey)) {
          if (this.updateShouldAcceptTabContextKey(), de.key === "Escape" && de.ctrlKey === !1 && de.altKey === !1 && de.metaKey === !1 && this.suggestion.value !== void 0) {
            const me = this.getFocusedCodeEditor();
            me !== null && this.markEditAsRejected(me, !1), this.clearDecorationsSlowEnumeratesAllDecorations(), this.rejectAndResetAllCppSuggestions(), this._cursorPredictionService.maybeShowHintLineWidget(), this._cursorPredictionService.updateHintLineWidgetMarginLeft(void 0), me !== null && this._importPredictionService.showCorrectUI(me);
          } else if (de.key === "Escape" && de.ctrlKey === !1 && de.altKey === !1 && de.metaKey === !1) if (this.persistentStorage().cppAutoImportEnabled) {
            const me = this.getFocusedCodeEditor();
            me !== null && this._importPredictionService.maybeRejectShownImport(me) ? (de.preventDefault(), de.stopImmediatePropagation(), de.stopPropagation()) : this._cursorPredictionService.cursorPrediction.value !== void 0 && this._cursorPredictionService.clearCursorPrediction();
          } else this._cursorPredictionService.cursorPrediction.value !== void 0 && this._cursorPredictionService.clearCursorPrediction();
          fe && queueMicrotask(() => {
            const me = performance.now() - pe;
            me > 50 && Jm(new Error("Slow handleKeyDownForCppKeys (>50ms)"), {
              captureContext: {
                tags: {
                  client_error_type: "slow_cpp_keydown"
                },
                extra: {
                  duration_ms: Math.round(me),
                  key: de.key
                },
                fingerprint: ["handleKeyDownForCppKeys_slow"],
                level: "warning"
              }
            });
          });
        }
      }, this.triggerCppOnLintErrorAbortControllers = new Map(), this.maxConcurrentCppRequests = 6, this.overriddenDiffHistory = void 0, this.truncateCurrentFile = (de, pe, fe, me) => {
        if (de.length < Qsw) return de;
        const Ce = de.split(fe);
        let ye = Math.max(0, pe - cDr),
          ke = Math.min(Ce.length, pe + cDr);
        const Re = cDr - pe,
          Ne = pe - (Ce.length - cDr);
        Re > 0 ? ke = Math.min(Ce.length, ke + Re) : Ne > 0 && (ye = Math.max(0, ye - Ne));
        const Ke = this.truncationCache.get(me.uri),
          qe = 20;
        if (Ke && Ke.length > 0) {
          let je = !1;
          for (const {
            decorationId: it,
            originalWidth: Ge
          } of Ke) {
            const Xe = me.getDecorationRange(it);
            if (!Xe) continue;
            const Be = Math.abs(Xe.startLineNumber - ye) < qe && (ye !== 0 || Xe.startLineNumber === 1),
              dt = Math.abs(Xe.endLineNumber - ke) < qe && (ke !== Ce.length || Xe.endLineNumber === Ce.length);
            if (Xe && Be && dt && Math.abs(ke - ye - Ge) < qe) {
              ye = Xe.startLineNumber, ke = Xe.endLineNumber, je = !0;
              break;
            }
          }
          if (!je) {
            const it = me.deltaDecorations([], [{
              range: new _t(ye, 1, ke, 1),
              options: {
                description: "cpp-truncation-cache"
              }
            }])[0];
            Ke.push({
              decorationId: it,
              originalWidth: ke - ye
            });
            for (const Ge of Ke.slice(0, -KGm)) me.deltaDecorations([Ge.decorationId], []);
            this.truncationCache.set(me.uri, Ke.slice(-KGm));
          }
        } else {
          const je = me.deltaDecorations([], [{
            range: new _t(ye, 1, ke, 1),
            options: {
              description: "cpp-truncation-cache"
            }
          }])[0];
          this.truncationCache.set(me.uri, [{
            decorationId: je,
            originalWidth: ke - ye
          }]);
        }
        for (let je = 0; je < ye; je++) Ce[je] = "";
        for (let je = ke; je < Ce.length; je++) Ce[je] = "";
        return Ce.join(fe);
      }, this.decIdsThatAreNotInReactiveStorage = {
        green: []
      }, this.didShowGreenHighlights = !1, this.removedCppNoopGenerationUUIDS = [], this.generationStartTimes = {}, this._editorScopedTabKeys = new Map(), this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this)), this.goToFileVisibleKey = Hti.bindTo(this._contextKeyService), this.codePreviewVisibleKey = Wti.bindTo(this._contextKeyService), this.statusbarElement.value = this._statusbarService.addEntry(this.statusBarElementProps(), "Cursor Tab", 1, 1e3), this.updateStatusBarElement(), this.aiServerBackendClient = this._instantiationService.createInstance(fb, {
        service: tEe
      }), this.cppServerBackendClient = this._instantiationService.createInstance(fb, {
        service: iZi
      }), this.loadCopilotPlusPlusConfigFromGithubCopilot(), this._register(TU(() => {
        this.mainRegisterCppListenersToEditorIfCppEnabled();
      })), this.reactiveStorageRoot.onChangeEffect({
        deps: [() => this.persistentStorage().cppEnabled],
        onChange: async () => {
          const de = this.persistentStorage().cppEnabled;
          this.cppEnabledContextKey.set(de), de ? this.unsnoozeCpp() : this.snoozeCppTimeout || this.maybeReenableCppIfSnoozed(), this.sendCppEnabledUpdateRequest(), this.abortAllCppRequests();
          const pe = performance.now();
          this.mainRegisterCppListenersToEditorIfCppEnabled(), this.rejectAndResetAllCppSuggestions(), this.loadCppConfigIncludingHandlingProAccess(), this.updateStatusBarElement();
          const fe = performance.now();
          this._metricsService.distribution({
            stat: "cppclient.reload",
            value: fe - pe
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
      const ne = () => {
        this.updateStatusBarElement();
      };
      this._cursorAuthenticationService.addLoginChangedListener(ne), this._register(en(() => this._cursorAuthenticationService.removeLoginChangedListener(ne)));
      const oe = () => {
        this.updateStatusBarElement(), this.loadCppConfigIncludingHandlingProAccess();
      };
      this._cursorAuthenticationService.addSubscriptionChangedListener(oe), this._register(en(() => this._cursorAuthenticationService.removeSubscriptionChangedListener(oe))), this._register(this._configurationService.onDidChangeConfiguration(de => {
        de.affectsConfiguration(a7e) && this.updateStatusBarElement();
      })), this.loadCppConfigIncludingHandlingProAccess(), this.mainRegisterCppListenersToEditorIfCppEnabled(), this.suggestionsCache.addListener((de, pe, fe) => {
        if (this.getCurrentSuggestion() === void 0 && !(this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.isShowingImportSuggestion())) {
          this.logCppTime(de), this.displayCppSuggestion(fe, pe, de), this.suggestionsCache.removeSuggestion(de);
          return;
        }
      });
      const {
        clientDebounceDuration: ce,
        totalDebounceDuration: le
      } = this.getNewDebounceDurations();
      this.debouncer = new Rdh(ce, le, 1e3), this.isDev = !this._environmentService.isBuilt || this._environmentService.isExtensionDevelopment, this._importPredictionService.registerCppMethods({
        getPartialCppRequest: this.getPartialCppRequest.bind(this),
        getModelName: this.getModelName.bind(this),
        getCurrentSuggestion: this.getCurrentSuggestion.bind(this),
        getRecentAndNearLocationLinterErrors: this.getRecentAndNearLocationLinterErrors.bind(this),
        truncateCurrentFile: this.truncateCurrentFile.bind(this),
        getFocusedCodeEditor: this.getFocusedCodeEditor.bind(this),
        isTextFocusedOrSimilarlyFocused: this.isTextFocusedOrSimilarlyFocused.bind(this),
        updateShouldAcceptTabContextKey: this.updateShouldAcceptTabContextKey.bind(this)
      }), this.shouldAcceptTabContextKey = this._contextKeyService.createKey(H5a, !1);
      const ue = () => {
        const pe = this._keybindingService.lookupKeybinding(dMe)?.getDispatchChords();
        this.boundToTab = pe?.[0] === "Tab" || pe?.[0] === "[Tab]", this.updateShouldAcceptTabContextKey();
      };
      this._register(this._keybindingService.onDidUpdateKeybindings(() => {
        ue();
      })), ue(), this._register(this.suggestion.event(() => {
        this.updateShouldAcceptTabContextKey();
      })), this.cppEnabledContextKey = HGm.bindTo(this._contextKeyService), this.cppEnabledContextKey.set(this.persistentStorage().cppEnabled), this._register(this._cursorPredictionService.cursorPrediction.event(() => {
        this.updateShouldAcceptTabContextKey();
      })), this._register(this._importPredictionService.onDidChangeImportPrediction(() => {
        this.updateShouldAcceptTabContextKey();
      })), this.cppSnoozedContextKey = U5a.bindTo(this._contextKeyService), this.cppSnoozedContextKey.set(!!this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed), this.reactiveStorageRoot.onChangeEffect({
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
      return aDr.current;
    }
    set dontTriggerCppBecauseChangeIsFromCpp(e) {
      aDr.current = e;
    }
    diffHistoryKey(e) {
      return `${e.id}-${e.getVersionId()}-${e.uri.fsPath}`;
    }
    cachedModelValuesKey(e) {
      return `${e.id}-${e.uri.fsPath}`;
    }
    aiClient() {
      return this.aiServerBackendClient.get();
    }
    setPeekViewSuggestion(e) {
      this.peekViewSuggestion.change(e);
    }
    setShowingCppUpsell(e) {
      this.showingCppUpsell.value !== e && this.showingCppUpsell.change(e);
    }
    getSnoozeDuration() {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozeDuration;
      return e === void 0 ? 300 * 1e3 : e;
    }
    snoozeCpp(e, t) {
      this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozed", Date.now()), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozeDuration", e);
      const n = this._reactiveStorageService.applicationUserPersistentStorage.cppEnabled;
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabledBeforeSnooze", n), this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !1);
      const i = t ?? e;
      this.snoozeCppTimeout = setTimeout(() => {
        this.unsnoozeCpp();
      }, i);
    }
    unsnoozeCpp() {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed === void 0) return;
      this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this._reactiveStorageService.applicationUserPersistentStorage.cppEnabledBeforeSnooze && this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozed", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppSnoozeDuration", void 0), this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabledBeforeSnooze", void 0);
    }
    maybeReenableCppIfSnoozed() {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed,
        t = this.getSnoozeDuration();
      if (e !== void 0 && t !== void 0) {
        const n = Date.now(),
          i = e + t;
        if (i < n) this.unsnoozeCpp();else {
          const r = i - n;
          this.snoozeCppTimeout && (clearTimeout(this.snoozeCppTimeout), this.snoozeCppTimeout = void 0), this.snoozeCppTimeout = setTimeout(() => {
            this.unsnoozeCpp();
          }, r);
        }
      }
    }
    uponFusedCursorPredictionReady(e, t) {
      if (!(t === null || !this.usingFusedCursorPredictionModel()) && (this.previousNextActions.set(e, {
        action: "fusedCursorPrediction",
        fusedCursorPrediction: t
      }), this.displayFusedCursorPredictionOnceReady !== void 0 && this.displayFusedCursorPredictionOnceReady.fusedCursorPredictionId === e)) {
        const n = this.getFocusedCodeEditor();
        if (n === null) return;
        const i = n.getModel();
        if (i === null || i.uri.toString() !== this.displayFusedCursorPredictionOnceReady.uri.toString()) return;
        this.displayFusedCursorPrediction({
          editor: n,
          model: i,
          fusedCursorPrediction: t,
          oldText: this.displayFusedCursorPredictionOnceReady.oldText,
          newText: this.displayFusedCursorPredictionOnceReady.newText
        });
      }
    }
    getLastAcceptedSuggestionDetails() {
      return this.lastAcceptedSuggestionDetails;
    }
    getNewDebounceDurations() {
      const e = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig;
      if (e === void 0) return {
        clientDebounceDuration: Vsw,
        totalDebounceDuration: qsw
      };
      const t = e.clientDebounceDurationMillis,
        n = e.globalDebounceDurationMillis;
      return {
        clientDebounceDuration: t,
        totalDebounceDuration: n
      };
    }
    setSuggestionType(e, t) {
      this.suggestionTypeMap.set(e, t);
    }
    async dispose() {
      this.clearEditorListeners(), super.dispose();
      const e = new We();
      try {
        for (const [t, n] of this.truncationCache.entries()) (await vV(this._textModelService.createModelReference(t), e)).object.textEditorModel.deltaDecorations(n.map(r => r.decorationId), []);
      } finally {
        e.dispose();
      }
    }
    sendCppEnabledUpdateRequest() {
      this.persistentStorage().cppEnabled ? this._telemetryService.publicLogCapture("cpp.cppUpdate.cppEnabled") : this._telemetryService.publicLogCapture("cpp.cppUpdate.cppDisabled");
    }
    async keepCppModelStateUpdated() {
      if (!this._cursorAuthenticationService.isAuthenticated()) return;
      const e = await (await this.cppServerBackendClient.get()).availableModels({});
      this._reactiveStorageService.setApplicationUserPersistentStorage("cppModelsState", t => ({
        cppModels: e.models
      }));
    }
    isAllowedCpp() {
      const e = !XD(this._privateInferenceEnablementService, "tab");
      return Dc.localMode || e ? !1 : uXv(this.persistentStorage().cppConfig, this._cursorAuthenticationService.isAuthenticated(), Ygo(this._cursorAuthenticationService.membershipType()));
    }
    isCppEnabledForEditor(e) {
      let t;
      if (e !== null) {
        const i = e.getModel();
        if (i == null || this.shouldSkipCppBecauseFileIsTooLarge(i) || this._cursorIgnoreService.shouldBlockUriFromReading(i.uri)) return !1;
        t = {
          languageId: GGm(i),
          fsPath: this._workspaceContextService.asRelativePath(i.uri)
        };
      }
      if (t) {
        const i = this.persistentStorage().cppIgnorePatterns ?? [];
        for (const r of i) if (EF(r, t.fsPath)) return !1;
      }
      let n;
      try {
        n = this._configurationService.getValue(a7e);
      } catch {
        n = [];
      }
      return dXv(this.persistentStorage().cppEnabled, t, n);
    }
    setCppDisabledForLanguage(e, t) {
      const n = this._configurationService.getValue(a7e);
      Array.isArray(n) ? this._configurationService.updateValue(a7e, t === "enabled" ? n.filter(i => i !== e) : [...n, e], 2) : this._configurationService.updateValue(a7e, t === "enabled" ? [] : [e], 2);
    }
    isCppDisabledForLanguage(e) {
      try {
        const t = this._configurationService.getValue(a7e);
        return QJd(e, t);
      } catch {
        return !1;
      }
    }
    getRedDecorationIds(e) {
      return this.redDecorationIds[e];
    }
    setRedDecorationIds(e, t) {
      this.redDecorationIds[e] = t(this.redDecorationIds[e] || []);
    }
    filterLinterErrors(e, t = ac.Error) {
      return e.filter(n => n.severity >= t).filter(n => n.startLineNumber < qGm && n.endLineNumber < qGm && n.startColumn < zGm && n.endColumn < zGm);
    }
    loadCopilotPlusPlusConfigFromGithubCopilot() {
      if (this.persistentStorage().cppHasLoadedConfigFromCopilot !== !0) try {
        const e = this._configurationService.getValue("github.copilot.enable");
        if (e !== null && typeof e == "object") {
          const t = Object.keys(e).filter(n => e[n] === !1).filter(n => n !== "*");
          t.length > 0 && this._configurationService.updateValue(a7e, t, 2);
        }
      } catch {} finally {
        this._reactiveStorageService.setApplicationUserPersistentStorage("cppHasLoadedConfigFromCopilot", !0);
      }
    }
    _createTooltip(e, t) {
      const n = ua(),
        i = HG.get(n) ?? n.document.body,
        r = n.document.getElementById("cpp-cursor-prediction-tooltip-hover-over-element-1234"),
        s = r ?? document.createElement("div");
      r || (s.id = "cpp-cursor-prediction-tooltip-hover-over-element-1234", s.style.position = "absolute", s.style.backgroundColor = "var(--vscode-sideBar-background)", s.style.color = "var(--vscode-sideBar-foreground)", s.style.padding = "5px", s.style.borderRadius = "5px", s.style.zIndex = "1000", s.style.width = "200px", s.style.marginLeft = "4px", s.style.fontSize = "10px"), s.textContent !== t && (s.textContent = t), s.style.display = "none", s.parentElement !== i && i.appendChild(s), e.addEventListener("mouseenter", () => {
        n.requestAnimationFrame(() => {
          s.style.display = "block", s.style.transform = "translate(-9999px, -9999px)", n.requestAnimationFrame(() => {
            const o = s.getBoundingClientRect(),
              a = e.getBoundingClientRect();
            s.style.transform = `translate(${a.left - o.width / 2}px, ${a.top - o.height - 5}px)`;
            const c = n.setInterval(() => {
              e.matches(":hover") || (s.style.display = "none", n.clearInterval(c));
            }, 1e3);
            setTimeout(() => n.clearInterval(c), 6e4);
          });
        });
      }), e.addEventListener("mouseleave", () => {
        s.style.display = "none";
      });
    }
    _createTooltipIcon(e) {
      const t = document.createElement("i");
      return t.className = "codicon codicon-info", t.style.color = "var(--vscode-descriptionForeground)", t.style.display = "flex", t.style.alignItems = "center", t.style.justifyContent = "center", t.style.marginLeft = "2px", t.style.marginRight = "10px", t.style.marginBottom = "-0.1rem", t.style.cursor = "pointer", this._createTooltip(t, e), t;
    }
    _renderCppModelSelect(e) {
      const t = document.createElement("div");
      t.classList.add("cpp-status-bar-hover-element");
      const n = document.createElement("span");
      n.textContent = "Model", n.style.marginRight = "10px", t.appendChild(n);
      const i = document.createElement("div"),
        r = document.createElement("select"),
        s = this._reactiveStorageService.applicationUserPersistentStorage.cppModel || _Si;
      [_Si, ...this._reactiveStorageService.applicationUserPersistentStorage.cppModelsState.cppModels].forEach(c => {
        const l = document.createElement("option");
        l.value = c, l.textContent = c, l.selected = c === s, r.appendChild(l);
      }), r.addEventListener("change", c => {
        const l = c.target.value;
        l === _Si ? this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", void 0) : this._reactiveStorageService.setApplicationUserPersistentStorage("cppModel", l), this.loadCppConfigIncludingHandlingProAccess();
      }), r.style.background = "none", r.style.outline = "none", r.style.border = "none", r.style.color = "inherit", r.style.fontSize = "inherit", i.appendChild(r);
      const a = document.createElement("span");
      return a.textContent = "\u25BC", a.style.marginLeft = "4px", i.appendChild(a), i.style.border = "1px solid var(--vscode-settings-checkboxBorder)", i.style.borderRadius = "4px", i.style.padding = "1px 4px", i.style.marginLeft = "4px", t.appendChild(i), t;
    }
    _renderStatusCheckBox(e, t) {
      const n = document.createElement("div");
      n.classList.add("cpp-status-bar-hover-element");
      const i = t ? this.isCppDisabledForLanguage(t) : !this.persistentStorage().cppEnabled,
        r = t ? `Disable for ${t}` : "Disable globally",
        s = new z3({
          isChecked: i,
          title: r,
          icon: i ? Oe.check : void 0,
          ...d9t,
          hoverDelegate: {
            showHover: () => {},
            delay: 0
          }
        });
      s.domNode.classList.add("cpp-status-bar-toggle-checkbox"), e.add(s), e.add(s.onChange(() => {
        const a = s.checked;
        t ? this.setCppDisabledForLanguage(t, a ? "disabled" : "enabled") : (this._reactiveStorageService.setApplicationUserPersistentStorage("cppEnabled", !a), a || this.unsnoozeCpp());
      }));
      const o = document.createElement("span");
      return o.textContent = r, o.style.marginRight = "6px", n.appendChild(o), n.appendChild(s.domNode), n;
    }
    statusBarElementProps() {
      for (this._cursorAuthenticationService.refreshAuthService(), this._statusBarRenderDisposables.clear(); this.statusBarHoverElement.firstChild;) this.statusBarHoverElement.removeChild(this.statusBarHoverElement.firstChild);
      const e = iF(this._editorService.activeTextEditorControl),
        t = this.updateStatusBarElement.bind(this);
      e?.onDidChangeModelLanguage(t, this, this._statusBarRenderDisposables);
      const n = e?.getModel();
      this.maybeReenableCppIfSnoozed();
      const i = this._cursorAuthenticationService.isAuthenticated(),
        r = this.isAllowedCpp(),
        s = this.isCppEnabledForEditor(e),
        o = this._reactiveStorageService.applicationUserPersistentStorage.cppSnoozed,
        a = !XD(this._privateInferenceEnablementService, "tab");
      if (Dc.localMode || a) {
        const h = document.createElement("div");
        h.classList.add("cpp-status-bar-hover-element"), h.appendChild(document.createTextNode(Dc.localMode ? "Cursor Tab is unavailable in Cursor Private Inference" : `Cursor Tab: ${xvt}`)), this.statusBarHoverElement.appendChild(h);
      } else if (r) {
        if (this.statusBarHoverElement.appendChild(this._renderStatusCheckBox(this._statusBarRenderDisposables)), n != null) {
          const h = GGm(n);
          this.statusBarHoverElement.appendChild(this._renderStatusCheckBox(this._statusBarRenderDisposables, h));
        }
        this.statusBarHoverElement.appendChild(this._renderCppModelSelect(this._statusBarRenderDisposables)), this.statusBarHoverElement.appendChild(this._renderSnoozeButtons(this._statusBarRenderDisposables));
      } else if (i) {
        const h = document.createElement("div");
        h.classList.add("cpp-status-bar-hover-element"), h.appendChild(document.createTextNode("Requires pro (custom model). "));
        const p = document.createElement("a");
        p.href = "#", p.textContent = "Upgrade here.", p.style.marginLeft = "4px", p.onclick = g => {
          g.preventDefault(), this._cursorAuthenticationService.pay("pro", !1);
        }, h.appendChild(p), this.statusBarHoverElement.appendChild(h);
      } else {
        const h = document.createElement("div");
        h.classList.add("cpp-status-bar-hover-element"), h.appendChild(document.createTextNode("Please log in")), this.statusBarHoverElement.appendChild(h);
      }
      let c = "Cursor Tab",
        l = r && s ? "copilot-plus-plus-status-on" : "copilot-plus-plus-status-off";
      const u = n ? this._cursorIgnoreService.shouldIgnoreUriSync(n.uri)?.type : void 0;
      return o !== void 0 ? (c = "Cursor Tab (Snoozed)", l = "copilot-plus-plus-status-snoozed") : u === "cursorIgnore" && (c = "Cursor Tab (Ignored)", l = "copilot-plus-plus-status-off"), {
        name: "Cursor Tab",
        text: c,
        ariaLabel: c,
        cssClass: l,
        tooltip: this.statusBarHoverElement,
        dontHideHoverOnClick: !0,
        command: i ? tzt : jGm.ID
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
    eventShouldKillPrevCpp(e) {
      return e.altKey === !0;
    }
    persistentStorage() {
      return this._reactiveStorageService.applicationUserPersistentStorage;
    }
    reallowCopilotIfWePreviousHidCopilotSuggestions() {
      this.editorThatWeHidGhostTextOn !== void 0 && (this.unhideCopilotSuggestion(this.editorThatWeHidGhostTextOn), F1.get(this.editorThatWeHidGhostTextOn)?.model.get()?.triggerExplicitly(), this.editorThatWeHidGhostTextOn = void 0);
    }
    isInVimNonInsertMode() {
      const e = this._statusbarService.getViewModel();
      for (const t of [...e.getEntries(0), ...e.getEntries(1)]) if (t.id === "vscodevim.vim.primary" && !["INSERT"].some(n => (t.container.textContent ?? "").includes(n))) return !0;
      return !1;
    }
    hasMultipleLinesSelection() {
      const e = this._codeEditorService.getActiveCodeEditor(),
        t = e?.getSelection();
      return e !== null && t !== null && t !== void 0 && t.startLineNumber !== t.endLineNumber;
    }
    cursorPredictorWouldTabInsteadOfAccepting() {
      const e = this._codeEditorService.getActiveCodeEditor();
      if (!e) return !1;
      const t = e.getModel();
      return t ? this._cursorPredictionService.shouldTabInsteadOfAccepting(e, t) : !1;
    }
    shouldTabInsteadOfAccepting() {
      if (this.isInVimNonInsertMode()) return !1;
      const e = this._codeEditorService.getActiveCodeEditor();
      if (!e) return !1;
      const t = e.getPosition(),
        n = e.getModel();
      if (!t || !n) return !1;
      const i = n.getEOL(),
        r = this.suggestion.value;
      if (r === void 0 || Nsw(n, t.lineNumber) !== !0 || this._cursorPredictionService.getAcceptedJumpsCount(r.requestId) >= 1) return !1;
      const o = r.decorationId,
        a = e.getModel()?.getDecorationRange(o);
      if (a == null) return !1;
      const c = n.getValueInRange({
        startLineNumber: a.startLineNumber,
        startColumn: a.startColumn,
        endLineNumber: t.lineNumber,
        endColumn: t.column
      });
      if (c === void 0) return !1;
      let l = r.replaceText;
      t.lineNumber === a.endLineNumber && a.endColumn === 1 && (l = l + (n.getLineContent(t.lineNumber) ?? "") + i);
      const u = c.split(i).length - 1,
        h = c.split(i).at(-1)?.length;
      if (h === void 0) return !1;
      let p = l.split(i)[u];
      return p === void 0 || p.slice(0, h).trim() !== "" || (p = p.slice(h), p === void 0) ? !1 : p.trimStart() !== p;
    }
    async acceptNextWord() {
      if (this._configurationService.getValue(E_n) !== !0) return !1;
      const t = this.suggestion.value;
      if (t !== void 0) {
        this.dontTriggerCppBecauseChangeIsFromCpp = !0;
        const n = await this.acceptNextWordSuggestion(this.holdDownAbortController);
        if (n.type === CF.AcceptedWord) {
          const i = this._codeEditorService.getActiveCodeEditor();
          return i !== null && this.cleanupAfterNextWordSuggestion(i, n.edit), !0;
        } else if (n.type === CF.AcceptedAll) {
          const i = this._codeEditorService.getActiveCodeEditor();
          return i !== null && this.cleanupAfterAcceptSuggestion(i, t), !0;
        }
      }
      return !1;
    }
    markEditAsRejected(e, t) {
      const n = this.persistentStorage().cppConfig;
      if (n === void 0 || n.heuristics.includes(qwt.SUGGESTING_RECENTLY_REJECTED_EDIT) === !1 || n.recentlyRejectedEditThresholds === void 0) return;
      const i = e.getModel();
      if (i === null) return;
      const r = this.suggestion.value;
      if (r === void 0) return;
      const s = r.uri,
        o = this._workspaceContextService.asRelativePath(s);
      let {
        isNoOp: a
      } = P5a(i, r.startingSuggestionRange, r.replaceText, i.getEOL());
      if (a) return;
      const c = L5a(i, r.startingSuggestionRange, r.replaceText, i.getEOL(), null);
      for (const l of c) this._everythingProviderService.onlyLocalProvider?.runCommand(kbe.RecordRejectedEdit, {
        relativePath: o,
        modelValue: l,
        onlySoftRejected: t
      });
    }
    mainRegisterCppListenersToEditorIfCppEnabled() {
      this.clearEditorListeners(), this.persistentStorage().cppEnabled === !0 ? this.registerAllCppListeners() : this.reallowCopilotIfWePreviousHidCopilotSuggestions();
    }
    clearEditorListeners() {
      this.editorListeners.forEach(e => e.forEach(t => t.dispose())), this.editorListeners.clear(), this.modelListeners.forEach(e => e.forEach(t => t.forEach(n => n.dispose()))), this.modelListeners.clear(), this.modelDisposalTokens.forEach(({
        cts: e,
        listener: t
      }) => {
        t.dispose(), e.dispose(!0);
      }), this.modelDisposalTokens.clear(), this._editorScopedTabKeys.clear();
    }
    clearModelListenersForEditor(e) {
      for (const [t, n] of this.modelListeners) {
        const i = n.get(e);
        i !== void 0 && (i.forEach(r => r.dispose()), n.delete(e), n.size === 0 && this.modelListeners.delete(t));
      }
    }
    async registerAllCppListeners() {
      if (this._everythingProviderService.onlyLocalProvider) {
        let t = 0;
        for (; !this._store.isDisposed && (await this._everythingProviderService.onlyLocalProvider.runCommand(kbe.Ack, null)) !== !0 && t < 1e3;) t++, await new Promise(n => setTimeout(n, 100));
      }
      if (this._store.isDisposed) return;
      for (let t of this._codeEditorService.listCodeEditors()) this.registerEditorListenersToEditor(t);
      this.editorListeners.set("global", [this._register(this._codeEditorService.onCodeEditorAdd(t => {
        this.registerEditorListenersToEditor(t);
      }))]), this._register(this._editorService.onDidActiveEditorChange(() => {
        const t = this._codeEditorService.getActiveCodeEditor();
        t === null || t.getModel() === null || this.hasRejectedTooManySuggestions() || this.isUserReadingCode() || this.fireCppSuggestionDebounced(t, TC.EditorChange);
      })), this.editorListeners.get("window")?.forEach(t => t.dispose());
      const e = new We();
      for (const {
        window: t
      } of TV()) e.add(Yt(t.document, "keydown", this.handleKeyDownForCppKeys));
      this.editorListeners.set("window", [e]);
    }