var X5a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this._reactiveStorageService = e, this._storageService = t, this._workspaceContextService = n, this._instantiationService = i, this._cppTypeService = r, this._everythingProviderService = s, this._codeEditorService = o, this._textModelService = a, this._statusbarService = c, this._languageFeaturesService = l, this._commandService = u, this._aiAssertService = h, this._aiService = p, this._inlineDiffService = g, this._onDidChangeImportPrediction = this._register(new be()), this.onDidChangeImportPrediction = this._onDidChangeImportPrediction.event, this.editorListeners = this._register(new fo()), this.cppMethods = void 0, this.lastMarkersPerEditor = new Map(), this.seenLintErrors = new ug(100), this.pendingImports = [], this.recentGreenRanges = [], this.numInFlightCodeActionsRequests = 0, this.maxConcurrentCodeActionsRequests = 5, this.columnDistancesPerRow = 10, this.tooFarAwayThreshold = 35, this.howManyLatenciesToStore = 50, this.tooLongLatencyThreshold = 1.5, this.lastLatencies = [], this.lastLongEventTimes = [], this.howManyLongEventTimesToStore = 50, this.shouldLogEventTimesThreshold = 10, this.hasReportedBug = !1, this.modelUpdateTimes = [], this.maxNumModelUpdateTimeEntries = 10, this.thresholdForNoopToCountAsRecent = 6e4, this.actionApplyTimeout = 1e4, this.applyActionSemaphore = new l7e(1), this.aiServerBackendClient = this._instantiationService.createInstance(fb, {
      service: tEe
    }), this._register(this._codeEditorService.onCodeEditorRemove(f => {
      this.editorListeners.deleteAndDispose(f.getId()), this.shownImportInfo && this.maybeRejectShownImport(f);
    }));
  }
  aiClient() {
    return this.aiServerBackendClient.get();
  }
  registerCppMethods(e) {
    this.cppMethods = e;
  }
  handleNewImportPredictionConfig() {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.importPredictionConfig;
    e !== void 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("backendHasDisabledCppAutoImport", e.isDisabledByBackend), this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled === void 0 && e.shouldTurnOnAutomatically && this._reactiveStorageService.setApplicationUserPersistentStorage("cppAutoImportEnabled", !0));
  }
  pythonEnabled() {
    return this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.importPredictionConfig?.pythonEnabled === !0 || this._reactiveStorageService.applicationUserPersistentStorage.userHasEnabledImportPredictionForPython === !0;
  }
  doesSupportFile(e) {
    return [".js", ".ts", ".jsx", ".tsx", ...(this.pythonEnabled() ? [".py"] : [])].some(n => e.toString().endsWith(n));
  }
  async handleUpdatedLintErrors({
    openEditor: e,
    uri: t,
    position: n,
    allMarkers: i,
    source: r
  }) {
    KA("[import prediction] handleUpdatedLintErrors", {
      allMarkers: i,
      source: r
    });
    const s = this._codeEditorService.getActiveCodeEditor();
    if (!this.isEnabled() || !this.doesSupportFile(t) || !this.cppMethods?.isTextFocusedOrSimilarlyFocused(e, s)) {
      KA("[import prediction] not enabled or does not support file or not focused");
      return;
    }
    if (!e.getModel()) return;
    KA("[import prediction] allMarkers", i);
    const a = i.filter(u => [ac.Error, ac.Warning].includes(u.severity) && Sl.isEqual(u.resource, t));
    this.removeOldNoActionLintErrors(e);
    const c = u => {
      KA("[import prediction] shouldProcessMarker", u);
      const h = Y5a(u),
        p = this.getMarkerContents(e, u);
      if (h === void 0 || p !== h) return KA("[import prediction] shouldProcessMarker false because symbolName is undefined or contents does not match", {
        symbolName: h,
        contents: p
      }), !1;
      KA("[import prediction] shouldProcessMarker found symbolname and contents", {
        symbolName: h,
        contents: p
      });
      const g = this.getLintError(e, u);
      return g !== void 0 && g.seenAt.getTime() > Date.now() - _ow ? (g.currentMarkers.push(u), g.status === "debouncing" ? (g.status = "computing", !0) : (KA("[import prediction] shouldProcessMarker false because existing lintError is not debouncing", g.status), !1)) : Math.abs(u.startLineNumber - n.lineNumber) >= j5a ? !1 : this._reactiveStorageService.applicationUserPersistentStorage.shouldOnlyImportOnAccept && !this.markerTouchesGreenOrGeneratedInlineDiff(u) ? (KA("[import prediction] shouldProcessMarker false because shouldOnlyImportOnAccept is true and marker does not touch green or generated inline diff"), !1) : (KA("[import prediction] shouldProcessMarker true"), this.seenLintErrors.set(this.getKey(e, u), {
        uri: t,
        symbolName: h,
        currentMarkers: [u],
        status: "computing",
        seenAt: new Date(),
        versionComputedAt: e.getModel()?.getVersionId() ?? 0
      }), !0);
    };
    KA("[import prediction] errors", a);
    const l = a.sort((u, h) => Math.abs(u.startLineNumber - n.lineNumber) - Math.abs(h.startLineNumber - n.lineNumber)).filter(c);
    KA("[import prediction] errorsToProcess after filtering", l), this.updateCachedMarkers(e, i), this.showCorrectUI(e, {
      hideIfSameState: r === "onDidChangeCursorPosition"
    });
    try {
      KA("[import prediction] errorsToProcess before maybeAutoImport", l), l.length > 0 && (await this.maybeAutoImport(e, l));
    } catch {}
  }
  async maybeAutoImport(e, t) {
    if (KA("[import prediction] maybeAutoImport", {
      markers: t
    }), !this.isEnabled()) {
      KA("[import prediction:maybeAutoImport] not enabled");
      return;
    }
    const n = e.getModel();
    if (n === null) {
      KA("[import prediction:maybeAutoImport] model is null");
      return;
    }
    const i = n.uri,
      r = performance.now(),
      s = new rkn(n, ur.None),
      o = 250;
    await new Promise(c => setTimeout(c, o));
    const a = n.getVersionId();
    await Promise.all(t.map(async c => {
      let l;
      try {
        if (s.token.isCancellationRequested) throw KA("[import prediction:maybeAutoImport] cts.token.isCancellationRequested"), new Error("cts.token.isCancellationRequested");
        if (this.numInFlightCodeActionsRequests >= this.maxConcurrentCodeActionsRequests) throw KA("[import prediction:maybeAutoImport] too many code actions requests in flight"), new Error("too many code actions requests in flight");
        this.numInFlightCodeActionsRequests++, l = await Yye(this._languageFeaturesService.codeActionProvider, n, _t.lift(c), {
          type: 2,
          triggerAction: D4.QuickFix
        }, ur.None), KA("[import prediction:maybeAutoImport] codeActions for marker", c, l);
      } catch (y) {
        const w = this.getLintError(e, c);
        throw w && (w.status = "debouncing"), y;
      } finally {
        this.numInFlightCodeActionsRequests--;
      }
      if (l === void 0) throw KA("[import prediction:maybeAutoImport] no code actions found - this should be unreachable"), new Error("no code actions found - this should be unreachable");
      const u = y => e.getModel()?.getLanguageId() !== "python" ? !1 : y.command !== void 0 ? !!(Array.isArray(y.command.arguments) && y.command.arguments.length === 1 && typeof y.command.arguments[0] == "string" && y.command.arguments[0].startsWith("python.addImport")) : !!(y.edit !== void 0 && y.title.includes("import") && y.edit.edits.length > 0 && y.kind === "quickfix");
      KA("[import prediction:maybeAutoImport] codeActions.allActions", l.allActions);
      const h = l.allActions.filter(y => !y.action.disabled && (y.action.title.includes("Add import from") || y.action.title.includes("Update import from") || u(y.action)));
      KA("[import prediction:maybeAutoImport] allImportActions", h);
      const p = new Map(),
        g = h.filter(y => y.action.edit?.edits.at(0) !== void 0 && "textEdit" in y.action.edit.edits[0]);
      KA("[import prediction:maybeAutoImport] importActionsWithEdits", g), g.forEach(y => {
        y.action.edit !== void 0 && p.set(y, y.action.edit);
      }), KA("[import prediction:maybeAutoImport] editsForAllImportActions", p);
      const f = h.flatMap(y => u(y.action) && y.action.command !== void 0 ? [{
          action: y,
          command: y.action.command
        }] : []),
        v = this.getLintError(e, c);
      this.pythonEnabled() && f.length <= fow && (await Promise.allSettled(f.map(async ({
        action: y,
        command: w
      }) => {
        if (v === void 0 || w === void 0) return;
        const E = await this.getEditsFromCommand(y, w, v.symbolName);
        E !== void 0 && p.set(y, E);
      })));
      const b = [...p.entries()].flatMap(([y, w]) => {
        if (w === void 0) return [];
        const E = w.edits.flatMap(x => "textEdit" in x ? Sl.isEqual(x.resource, e.getModel()?.uri) ? e.getModel()?.getValueInRange(x.textEdit.range) === x.textEdit.text ? [] : [{
          edit: x,
          action: y
        }] : [] : []);
        return E.length === 1 ? {
          edit: E[0].edit,
          action: y
        } : E.every(x => x.edit.textEdit.range.startLineNumber === E[0].edit.textEdit.range.startLineNumber && x.edit.textEdit.range.endLineNumber === E[0].edit.textEdit.range.endLineNumber && x.edit.textEdit.range.startColumn === E[0].edit.textEdit.range.startColumn && x.edit.textEdit.range.endColumn === E[0].edit.textEdit.range.endColumn) ? {
          edit: {
            ...E[0].edit,
            textEdit: {
              ...E[0].edit.textEdit,
              text: E.map(x => x.edit.textEdit.text).reverse().join("")
            }
          },
          action: y
        } : [];
      });
      if (b.length > 0 && v !== void 0) {
        if (b.length > gow) if (v) {
          v.status = "error", v.errorReason = new Error("too many code actions, not doing anything");
          return;
        } else throw new Error("lintError is undefined, this should not happen");
        KA("[import prediction:maybeAutoImport] maybeDecideOnImports", {
          uri: i,
          editor: e,
          editsWithActions: b,
          marker: c,
          lintError: v
        });
        const y = await this.maybeDecideOnImports(i, e, b, c, v);
        if (v) v.versionComputedAt = a, v.status = y.status, y.status === "error" && (v.errorReason = y.reason);else throw new Error("lintError is undefined, this should not happen");
      } else if (KA("[import prediction:maybeAutoImport] no edits with actions, setting lintError.sstatus to no-actions"), v) v.status = "no-actions";else throw new Error("lintError is undefined, this should not happen");
    }));
  }
  async maybeDecideOnImports(e, t, n, i, r) {
    if (KA("[import prediction] maybeDecideOnImports", {
      uri: e,
      openEditor: t,
      editsWithActions: n,
      marker: i,
      lintError: r
    }), !this.isEnabled()) return {
      status: "error",
      reason: new Error("importPredictionEnabled is false")
    };
    if (n.length === 0) return {
      status: "error",
      reason: new Error("no edits with actions, this should not happen")
    };
    try {
      if (this.pendingImports.find(Y => this.getKey(t, Y.marker) === this.getKey(t, i))) return {
        status: "pending"
      };
      const o = t.getModel();
      if (o === null) throw new Error("model is null");
      const a = o.getValue(),
        c = o.getVersionId();
      if (o.uri !== e) throw new Error("model uri is different from uri, not doing anything");
      const l = onn.getOrCreateUniqueWorkspaceId(this._storageService);
      if (!n.every(Y => Y.edit.textEdit.range.startColumn === 1 && Y.edit.textEdit.range.endColumn === 1 && Y.edit.textEdit.text.includes(`
`)) && i.source === "ts") return await this.markImportAsPending(t, e, n[0].action, n[0].edit.textEdit, i), {
        status: "pending"
      };
      const h = n.map(Y => Y.edit.textEdit.range.startLineNumber).reduce((Y, Z) => (Y[Z] = (Y[Z] || 0) + 1, Y), {}),
        p = Object.entries(h).reduce((Y, [Z, X]) => X > Y[1] ? [parseInt(Z + ""), X] : Y, [0, 0])[0],
        g = await this.moveLineToEndOfImportsSectionExclusive(t, p),
        f = new Yn(g, 1);
      if (this.cppMethods?.getPartialCppRequest === void 0) throw new Error("getPartialCppRequest is undefined, this should not happen");
      const v = (await this._everythingProviderService.onlyLocalProvider?.runCommand(oVt.ShouldRelyOnFileSyncForFile, {
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
          modelVersion: o.getVersionId()
        })) ?? !1,
        b = await this.cppMethods.getPartialCppRequest({
          editor: t,
          uri: e,
          modelValue: a,
          modelVersion: c,
          position: f,
          source: TC.Typing,
          shouldRelyOnFileSyncForFile: v
        }).catch(Y => {
          throw Y;
        });
      if (t.getModel()?.uri !== e) throw new Error("model uri is different from uri, not doing anything");
      const y = n.map(Y => new Rji({
          text: Y.edit.textEdit.text,
          editRange: {
            startLineNumber: f.lineNumber,
            startColumn: 1,
            endLineNumberInclusive: f.lineNumber,
            endColumn: 1
          }
        })),
        {
          getModelName: w
        } = this.cppMethods;
      if (w === void 0) throw new Error("getModelName is undefined, this should not happen");
      const E = this.cppMethods?.getRecentAndNearLocationLinterErrors?.(e, i),
        x = E && {
          ...E,
          errors: E.errors.slice(0, mow)
        },
        A = this.markerTouchesGreenOrGeneratedInlineDiff(i),
        M = new kio({
          cppRequest: {
            ...b,
            controlToken: yhe.LOUD,
            modelName: w(),
            diffHistoryKeys: [],
            contextItems: [],
            parameterHints: this._cppTypeService.getRelevantParameterHints(t),
            lspContexts: [],
            filesyncUpdates: [],
            workspaceId: l,
            timeAtRequestSend: Date.now(),
            linterErrors: x
          },
          suggestedEdits: y,
          markerTouchesGreen: A,
          currentFileContentsForLinterErrors: this.cppMethods?.truncateCurrentFile(a, i.startLineNumber, o.getEOL(), o)
        }),
        D = performance.now(),
        L = await this.getFileSyncEncryptionHeader();
      KA("[import prediction] sending request", M);
      const O = await (await this.aiClient()).getCppEditClassification(M, {
          headers: {
            ...L
          }
        }),
        {
          scoredEdits: F,
          shouldNoop: H,
          generationEdit: B
        } = O,
        G = ejm(F.at(0)),
        j = n.find(({
          edit: Y
        }) => Y.textEdit.text === G.edit?.text);
      if (j === void 0) throw new Error("bestImport is undefined");
      const q = ejm(G?.logProbs);
      return H ?? this.shouldNoop({
        bestEditLogprobs: q,
        generationEditLogprobs: B?.logProbs,
        opEditString: j.edit.textEdit.text,
        symbolName: r.symbolName,
        markerTouchesGreen: A
      }) ? {
        status: "noop"
      } : (KA("[import prediction] marking import as pending", {
        bestImport: j,
        marker: i
      }), await this.markImportAsPending(t, e, j.action, j.edit.textEdit, i), {
        status: "pending"
      });
    } catch (s) {
      return KA("[import prediction] error in decideOnImports", s), {
        status: "error",
        reason: s
      };
    } finally {}
  }
  shouldNoop({
    bestEditLogprobs: e,
    generationEditLogprobs: t,
    opEditString: n,
    symbolName: i,
    markerTouchesGreen: r
  }) {
    const o = ((g, f) => {
        for (let v = g.length - 1; v >= 0; v--) if (f(g[v], v)) return v;
        return -1;
      })(e.tokens, (g, f) => e.tokens.slice(f).join("").trim().startsWith(n.trim())),
      a = e.tokens.findIndex((g, f) => f >= o && !!e.tokens.slice(o, f).join("").trim().match(new RegExp(`\\b${i}\\b`))),
      c = e.tokenLogprobs[o],
      l = Math.min(0, ...e.tokenLogprobs.slice(o + 1, a)),
      u = t?.tokens.join("").match(/(\w+)/g),
      h = r ? 2 : 1;
    return u && u.includes(i) && Math.exp(c) * h > .1 ? !1 : Math.exp(c + l) * h < .02;
  }
  async markImportAsPending(e, t, n, i, r) {
    if (!this.isEnabled()) return;
    const o = [...this.pendingImports].sort((c, l) => (this.getLintError(e, l.marker)?.seenAt.getTime() ?? 0) - (this.getLintError(e, c.marker)?.seenAt.getTime() ?? 0)).slice(0, 20),
      a = this._textModelService.createModelReference(t);
    try {
      const c = (await a).object.textEditorModel;
      this.pendingImports = [...o, {
        uri: t,
        action: n,
        edit: i,
        lineContentsAtStartOfEdit: c.getValueInRange(new _t(i.range.startLineNumber, 1, i.range.startLineNumber, 1 / 0)),
        marker: r
      }];
      const l = this.cppMethods?.getFocusedCodeEditor();
      l && this.showCorrectUI(l);
    } finally {
      (await a).dispose();
    }
  }
  getKey(e, t) {
    return JSON.stringify({
      owner: t.owner,
      uri: t.resource.toString(),
      symbolName: Y5a(t),
      startLineNumber: t.startLineNumber
    });
  }
  getLintError(e, t) {
    return this.seenLintErrors.get(this.getKey(e, t));
  }
  importIsInOpenEditor(e, t) {
    return Sl.isEqual(e.uri, t.getModel()?.uri);
  }
  maybeAcceptShownImport(e) {
    if (!this.isEnabled()) return !1;
    const {
      shownImportInfo: t
    } = this;
    if (t === void 0) return !1;
    if (!this.importIsInOpenEditor(t.shownImport, e)) return this.hideShownImport(e), !1;
    const n = e.getVisibleRanges(),
      i = e.getModel()?.getDecorationRange(t.decorationId);
    if (!i || !n.some(o => this.rangesOverlap(o, i))) return this.hideShownImport(e), !1;
    const r = this.getLintError(e, t.shownImport.marker);
    r !== void 0 && (r.status = "accepted", r.seenAt = new Date(), (async () => {
      try {
        if (this.shouldRefreshPendingImportBeforeAccepting(e, t.shownImport)) {
          const o = (await Promise.race([this.getMatchingCodeAction(e, t.shownImport), (async () => {
            await new Promise(a => setTimeout(a, 75));
          })()])) ?? t.shownImport.action;
          await this._instantiationService.invokeFunction(RIt, o, Xye.FromAILightbulb, void 0, ur.None);
        } else await this._instantiationService.invokeFunction(RIt, t.shownImport.action, Xye.FromAILightbulb, void 0, ur.None);
        this._reactiveStorageService.setApplicationUserPersistentStorage("howManyTimesHasUserAcceptedImportPrediction", o => (o ?? 0) + 1);
      } catch {}
    })()), this.clearImport(e, t.shownImport), this.updateGreenRangeLineNumbers(e, t.shownImport.edit);
    const s = e.getModel()?.uri;
    return s !== void 0 && this.removeRecentNoopLintErrorsThatCompetedWithMe(s), this.showCorrectUI(e), !0;
  }
  maybeRejectShownImport(e) {
    if (!this.isEnabled()) return !1;
    const t = e.getSelection();
    if (t !== null && (t.startLineNumber !== t.endLineNumber || t.startColumn !== t.endColumn)) return !1;
    const n = this.shownImport;
    return n === void 0 || !this.importIsInOpenEditor(n, e) || this.isInVimInsertMode() ? !1 : (this.rejectImport(e, n), this.showCorrectUI(e), !0);
  }
  async getMatchingCodeAction(e, t) {
    const n = e.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the matching code action");
    const i = performance.now();
    return (await Yye(this._languageFeaturesService.codeActionProvider, n, _t.lift(t.marker), {
      type: 2,
      triggerAction: D4.QuickFix
    }, ur.None)).allActions.find(s => s.action.title === t.action.action.title);
  }
  async rejectImport(e, t) {
    if (!this.isEnabled()) return;
    const n = this.getLintError(e, t.marker);
    n && (n.status = "rejected", n.seenAt = new Date()), this.clearImport(e, t);
  }
  clearImport(e, t) {
    this.isEnabled() && (this.shownImport === t && this.hideShownImport(e), this.pendingImports = this.pendingImports.filter(n => n !== t));
  }
  hideShownImport(e) {
    if (!this.isEnabled()) return;
    const t = this.shownImportInfo;
    if (t) {
      const {
        shownImport: n,
        decorationId: i,
        importWidget: r
      } = t;
      if (r.hide(), r.dispose(), this.shownImportInfo = void 0, e !== void 0 && this.importIsInOpenEditor(n, e)) {
        const s = e.getModel();
        s && s.deltaDecorations([i], []);
      } else {
        const s = this._textModelService.createModelReference(n.uri);
        (async () => {
          try {
            (await s).object.textEditorModel.deltaDecorations([i], []);
          } finally {
            (await s).dispose();
          }
        })();
      }
    }
    this._onDidChangeImportPrediction.fire(), this.cppMethods?.updateShouldAcceptTabContextKey?.();
  }
  rangeMatchesDecoration(e, t) {
    const n = e.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the import range");
    const i = n.getDecorationRange(t.decorationId);
    if (i === null) throw new Error("decorationRange is null, this should not happen");
    const {
      startLineNumber: r,
      startColumn: s,
      endLineNumber: o,
      endColumn: a
    } = t.shownImport.marker;
    return i.startLineNumber === r && i.startColumn === s && i.endLineNumber === o && i.endColumn === a;
  }
  showImport(e, t) {
    if (!this.isEnabled()) return;
    if (this.editorListeners.has(e.getId()) || this.editorListeners.set(e.getId(), e.onDidBlurEditorText(() => {
      this.maybeRejectShownImport(e);
    })), !this.importIsInOpenEditor(t, e)) throw new Error("renderImportAtLocation called with wrong editor - this should never happen");
    const n = this.shownImportInfo;
    if (n?.shownImport === t && this.rangeMatchesDecoration(e, n)) {
      const i = e.getModel();
      if (!i) throw new Error("model is undefined, so we couldn't remove decoration - this should never happen");
      const r = i.getDecorationRange(n.decorationId);
      if (r === null) throw new Error("decorationRange is null, this should not happen");
      const s = {
        startLineNumber: t.marker.startLineNumber,
        startColumn: t.marker.startColumn,
        endLineNumber: t.marker.endLineNumber,
        endColumn: t.marker.endColumn
      };
      if (s.endLineNumber - s.startLineNumber !== r.endLineNumber - r.startLineNumber || s.endColumn - s.startColumn !== r.endColumn - r.startColumn) {
        this.hideShownImport(e);
        return;
      } else n.importWidget.show();
    } else {
      this.hideShownImport(e);
      const i = e.getModel();
      if (!i) throw new Error("model is undefined, so we couldn't remove decoration - this should never happen");
      const r = this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportDecorationStyle,
        s = [{
          range: new _t(t.marker.startLineNumber, t.marker.startColumn, t.marker.endLineNumber, t.marker.endColumn),
          options: {
            className: r === "squiggle" ? "squiggly-ai cpp-pending-import-decoration" : "auto-import-suggestion-blue-background",
            stickiness: 1,
            zIndex: 5,
            description: "Pending import decoration",
            isWholeLine: !1,
            collapseOnReplaceEdit: !0
          }
        }],
        [o] = i.deltaDecorations([], s);
      this.shownImportInfo = {
        shownImport: t,
        decorationId: o,
        importWidget: this._instantiationService.createInstance(jti, e, o, t.action.action.title, Y5a(t.marker))
      }, this.shownImportInfo.importWidget.show();
    }
    this._onDidChangeImportPrediction.fire(), this.cppMethods?.updateShouldAcceptTabContextKey?.();
  }
  updateCachedMarkers(e, t) {
    if (!this.isEnabled()) return;
    for (const [i, r] of this.seenLintErrors.entries()) r.currentMarkers = [];
    if (!e.getModel()) throw new Error("model is undefined, so we can't update cached markers");
    for (const i of t) {
      const r = this.getLintError(e, i);
      r !== void 0 && r.currentMarkers.push(i);
    }
    this.lastMarkersPerEditor.set(e.getModel()?.uri?.toString() ?? "", t);
  }
  scoreMarker(e, t) {
    if (!t) throw new Error("position is undefined, so we can't score the import");
    const {
      startLineNumber: n,
      startColumn: i
    } = e;
    return Math.abs(t.lineNumber - n) + Math.abs(Math.floor(t.column - i) / this.columnDistancesPerRow);
  }
  scoreImport(e, t, n) {
    const i = this.getLintError(e, t.marker)?.currentMarkers;
    return i === void 0 ? 1 / 0 : Math.min(1 / 0, ...i.map(r => this.scoreMarker(r, n)));
  }
  showCorrectUI(e, t) {
    KA("[import prediction] showCorrectUI");
    const n = performance.now(),
      i = [];
    if (i.push({
      name: "start",
      time: n
    }), !this.isEnabled()) return;
    const r = e.getPosition();
    if (r === null) return;
    if (t?.hideIfSameState && r !== null) {
      const E = e.getModel(),
        x = E?.uri;
      if (E !== null && x !== void 0) {
        const A = E.getVersionId();
        if (A === this.lastCursorStateProcessed?.modelVersion && Sl.isEqual(this.lastCursorStateProcessed?.uri, x) && r?.lineNumber === this.lastCursorStateProcessed?.cursorPosition?.lineNumber && r?.column === this.lastCursorStateProcessed?.cursorPosition?.column) return;
        this.lastCursorStateProcessed = {
          uri: x,
          modelVersion: A,
          cursorPosition: r
        };
      }
    }
    i.push({
      name: "preProcessingTime",
      time: performance.now()
    });
    const s = e.getVisibleRanges(),
      o = s.some(E => r !== null && this.rangesOverlap(E, new _t(r.lineNumber, 1, r.lineNumber, 1)));
    i.push({
      name: "visibleRangesTime",
      time: performance.now()
    });
    const a = E => {
        if (this.importIsInOpenEditor(E, e) && this.scoreImport(e, E, r) < this.tooFarAwayThreshold) {
          const x = this.getLintError(e, E.marker);
          if (x !== void 0 && x.currentMarkers.length > 0) return x.currentMarkers.some(A => this.getMarkerContents(e, A) === x.symbolName && (!o || s.some(M => this.rangesOverlap(M, A))));
        }
        return !1;
      },
      c = this.pendingImports.filter(a);
    i.push({
      name: "validImportsTime",
      time: performance.now()
    });
    const l = this.shownImport,
      u = c.filter(E => E !== l),
      h = r === null ? [] : u.sort((E, x) => this.scoreImport(e, E, r) - this.scoreImport(e, x, r)),
      g = l === void 0 || h.length > 0 && this.scoreImport(e, h[0], r) + vow < this.scoreImport(e, l, r) ? h.at(0) : l;
    i.push({
      name: "nextPossiblyShownImportTime",
      time: performance.now()
    });
    const f = e.getModel()?.uri;
    if (f === void 0) throw new Error("uri is undefined, so we can't check if cpp is showing");
    const v = g && this.overlapsGeneratingInlineDiffOrCppSuggestionShowing(f, g.marker.startLineNumber);
    i.push({
      name: "cppIsShowingOrIsInlineDiffTime",
      time: performance.now()
    });
    const b = g && this.getLintError(e, g.marker),
      y = b?.currentMarkers.sort((E, x) => this.scoreMarker(E, r) - this.scoreMarker(x, r)).find(E => this.getMarkerContents(e, E) === b.symbolName);
    i.push({
      name: "matchingMarkerTime",
      time: performance.now()
    });
    const w = v ? void 0 : y && g;
    w === void 0 ? (this.hideShownImport(e), i.push({
      name: "hideShownImportTime",
      time: performance.now()
    })) : a(w) && (w.marker = y ?? w.marker, this.showImport(e, w), i.push({
      name: "showImportTime",
      time: performance.now()
    })), this.handleLatency(performance.now() - n, i);
  }
  handleLatency(e, t) {
    if (this.lastLatencies.push(e), e > this.shouldLogEventTimesThreshold) {
      const n = t.slice(1).map((i, r) => ({
        name: i.name,
        duration: Math.round(i.time - t[r].time)
      }));
      console.warn(`[Cpp] showCorrectUI took ${e}ms. Timing breakdown:`, n.map(i => `
  ${i.name}: ${i.duration}ms`).join("")), this.lastLongEventTimes.push(t), this.lastLongEventTimes.length > this.howManyLongEventTimesToStore && this.lastLongEventTimes.shift();
    }
    this.lastLatencies.length > this.howManyLatenciesToStore && (this.lastLatencies.shift(), this.lastLatencies.reduce((i, r) => i + r, 0) / this.lastLatencies.length > this.tooLongLatencyThreshold && !this.hasReportedBug && (this.hasReportedBug = !0, (async () => {
      try {
        (await this.aiClient()).reportBug({
          bug: `average onChangeCursorPrediction latency is too high for import prediction: ${JSON.stringify({
            lastLatencies: this.lastLatencies.map(i => Math.round(i)),
            lastLongEventLatencies: this.lastLongEventTimes.map(i => i.slice(1).map((r, s) => ({
              name: r.name,
              latency: Math.round(r.time - i[s].time)
            })))
          })}`,
          bugType: ALe.MISC_AUTOMATIC_ERROR
        });
      } catch {}
    })()));
  }
  overlapsGeneratingInlineDiffOrCppSuggestionShowing(e, t) {
    const n = this._inlineDiffService.inlineDiffs.nonReactive();
    if (n !== void 0) {
      const o = this._aiService.inprogressAIGenerations.value.map(c => c.generationUUID);
      if (n.some(c => {
        const l = o.includes(c.generationUUID),
          u = t >= c.currentRange.startLineNumber && t <= c.currentRange.endLineNumberExclusive,
          h = Sl.isEqual(c.uri, e) || e.fsPath === c.uri.fsPath;
        return l && u && h;
      })) return !0;
    }
    const i = this.cppMethods?.getCurrentSuggestion?.();
    if (i === void 0) return !1;
    const {
      originalText: r,
      replaceText: s
    } = i;
    return r.trim() !== s.trim();
  }
  overlapsGeneratedInlineDiff(e, t) {
    const n = this._inlineDiffService.inlineDiffs.nonReactive();
    if (n === void 0) return !1;
    const i = this._aiService.inprogressAIGenerations.value.map(r => r.generationUUID);
    return n.some(r => {
      const s = i.includes(r.generationUUID),
        o = t >= r.currentRange.startLineNumber && t < r.currentRange.endLineNumberExclusive,
        a = Sl.isEqual(r.uri, e) || e.fsPath === r.uri.fsPath;
      return !s && o && a;
    });
  }
  get shownImport() {
    return this.shownImportInfo?.shownImport;
  }
  isInVimInsertMode() {
    const e = this._statusbarService.getViewModel();
    for (const t of [...e.getEntries(0), ...e.getEntries(1)]) if (t.id === "vscodevim.vim.primary" && ["INSERT"].some(n => (t.container.textContent ?? "").includes(n))) return !0;
    return !1;
  }
  getMarkerContents(e, t) {
    const n = e.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the marker contents");
    return n.getValueInRange({
      startLineNumber: t.startLineNumber,
      startColumn: t.startColumn,
      endLineNumber: t.endLineNumber,
      endColumn: t.endColumn
    });
  }
  handleNewGreens(e, t) {
    const n = Date.now();
    this.recentGreenRanges = this.recentGreenRanges.filter(i => n - i.timestamp <= 3e4).concat(t.map(i => ({
      uri: e.uri,
      range: i,
      timestamp: n
    })));
  }
  updateGreenRangeLineNumbers(e, t) {
    const {
        startLineNumber: n,
        endLineNumber: i
      } = t.range,
      r = i - n + 1,
      o = t.text.split(`
`).length - r;
    this.recentGreenRanges = this.recentGreenRanges.map(a => a.range.startLineNumber > n && Sl.isEqual(a.uri, e.getModel()?.uri) ? {
      ...a,
      range: {
        ...a.range,
        startLineNumber: a.range.startLineNumber + o,
        endLineNumber: a.range.endLineNumber + o
      }
    } : a);
  }
  shouldRefreshPendingImportBeforeAccepting(e, t) {
    const n = e.getModel();
    if (!n) throw new Error("model is undefined, so we can't check if the version is the same");
    const i = n.getVersionId(),
      r = this.seenLintErrors.get(this.getKey(e, t.marker));
    if (!r) throw new Error("seenLintError is undefined, so we can't check if the version is the same");
    if (r.versionComputedAt === i) return !1;
    const s = t.action.action.command !== void 0,
      o = t.edit.text.split(`
`).length === 2 && t.edit.text.trim().split(`
`).length === 1;
    return s || !o;
  }
  isShowingImportSuggestion() {
    return this.shownImportInfo !== void 0;
  }
  hideWidgetsIfConflictsWithCppSuggestion(e, t) {
    const n = this.shownImportInfo;
    if (n) {
      const {
        shownImport: i,
        decorationId: r
      } = n;
      if (this.importIsInOpenEditor(i, e)) {
        const s = e.getModel();
        if (s === null) return;
        const o = s.getDecorationRange(r);
        o !== null && t.startLineNumber <= o.startLineNumber && t.endLineNumberExclusive > o.startLineNumber && this.hideShownImport(e);
      }
    }
  }
  markerTouchesGreens(e) {
    const t = Date.now(),
      n = 3e4;
    return this.recentGreenRanges = this.recentGreenRanges.filter(i => t - i.timestamp <= n), this.recentGreenRanges.some(i => Sl.isEqual(i.uri, e.resource) && this.rangesOverlap(i.range, {
      startLineNumber: e.startLineNumber,
      startColumn: e.startColumn,
      endLineNumber: e.endLineNumber,
      endColumn: e.endColumn
    }));
  }
  markerTouchesGreenOrGeneratedInlineDiff(e) {
    return this.markerTouchesGreens(e) || this.overlapsGeneratedInlineDiff(e.resource, e.startLineNumber);
  }
  rangesOverlap(e, t) {
    return !(e.endLineNumber < t.startLineNumber || e.startLineNumber > t.endLineNumber || e.endLineNumber === t.startLineNumber && e.endColumn < t.startColumn || e.startLineNumber === t.endLineNumber && e.startColumn > t.endColumn);
  }
  isEnabled() {
    return !!(this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled && !this._reactiveStorageService.applicationUserPersistentStorage.backendHasDisabledCppAutoImport && this._reactiveStorageService.applicationUserPersistentStorage.cppEnabled);
  }
  removeOldNoActionLintErrors(e) {
    for (const [t, n] of [...this.seenLintErrors.entries()]) {
      const {
        status: i,
        seenAt: r,
        uri: s
      } = n;
      Sl.isEqual(s, e.getModel()?.uri) && i === "no-actions" && this.modelUpdateTimes.filter(a => a.time > +r && a.uri !== e.getModel()?.uri + "").length > 0 && this.seenLintErrors.delete(t);
    }
  }
  markFileAsUpdated(e) {
    this.modelUpdateTimes.push({
      uri: e.toString(),
      time: Date.now()
    }), this.modelUpdateTimes.length > this.maxNumModelUpdateTimeEntries && this.modelUpdateTimes.shift();
  }
  removeRecentNoopLintErrorsThatCompetedWithMe(e) {
    for (const [t, n] of [...this.seenLintErrors.entries()]) Sl.isEqual(n.uri, e) && n.status === "noop" && +n.seenAt > Date.now() - this.thresholdForNoopToCountAsRecent && this.seenLintErrors.delete(t);
  }
  async getEditsFromCommand(e, t, n) {
    KA("[import prediction] getEditsFromCommand", e, t, n);
    let i;
    const r = await this.applyActionSemaphore.withSemaphore(() => new Promise((o, a) => {
      i = Date.now();
      const c = {
        action: e,
        cancellationToken: ur.None,
        resolveEdits: o,
        rejectEdits: a,
        appliedAt: Date.now(),
        symbolName: n
      };
      this.speculativeInFlightAction = c, setTimeout(() => {
        this.speculativeInFlightAction === c && (this.speculativeInFlightAction = void 0, a("action was not applied in time"));
      }, this.actionApplyTimeout), (async () => {
        try {
          const u = (await this._commandService.executeCommand(t.id, ...(t.arguments || []))).changes;
          if (u === void 0) throw new Error("command returned no changes");
          if (c === this.speculativeInFlightAction) {
            this.speculativeInFlightAction = void 0;
            const h = {
              edits: Object.entries(u).flatMap(([p, g]) => g.map(f => ({
                resource: Ae.parse(p),
                textEdit: {
                  range: new _t(f.range.start.line, f.range.start.character, f.range.end.line, f.range.end.character),
                  text: f.newText
                },
                versionId: -1
              })))
            };
            o(h);
          }
        } catch (l) {
          this.speculativeInFlightAction === c && (this.speculativeInFlightAction = void 0, a(l)), this._aiAssertService.assert(!1, `command execution for import prediction threw an error: ${l}`);
          return;
        }
      })();
    }));
    if (i === void 0) throw new Error("startTime is undefined");
    const s = Date.now() - i;
    return r;
  }
  getSpeculativeInFlightAction() {
    const e = this.speculativeInFlightAction;
    if (e !== void 0) {
      if (e.appliedAt < Date.now() - this.actionApplyTimeout) {
        this.speculativeInFlightAction = void 0, e.rejectEdits("action was not applied in time");
        return;
      }
      return e;
    }
  }
  maybeInterceptBulkEdit(e) {
    const t = this.getSpeculativeInFlightAction(),
      n = 250;
    return t !== void 0 && e.edits.some(i => "textEdit" in i && i.textEdit.text.match(new RegExp("(?<!\\w)" + t.symbolName))) ? (e.edits.length > 0 && (t.resolveEdits(e), this.speculativeInFlightAction = void 0), !0) : t !== void 0 && Date.now() - t.appliedAt < n;
  }
  async moveLineToEndOfImportsSectionExclusive(e, t) {
    const n = T9.get(e);
    if (!n) return t;
    const i = await n.getFoldingModel();
    if (!i) return t;
    const r = i.getAllRegionsAtLine(t);
    if (r.length === 0) return this.nonFoldingRangeLineIsAnImport(e, t) ? t + 1 : t;
    const s = r[r.length - 1];
    return this.nonFoldingRangeLineIsAnImport(e, s.startLineNumber) ? s.endLineNumber + 1 : t;
  }
  nonFoldingRangeLineIsAnImport(e, t) {
    const n = e.getModel()?.getLineContent(t);
    return n === void 0 ? !1 : n.startsWith("from ") || n.startsWith("import ") || n.includes("= require(") || n.startsWith("use ");
  }
  async getFileSyncEncryptionHeader() {
    const e = await this._everythingProviderService.onlyLocalProvider?.runCommand(oVt.GetFileSyncEncryptionHeader, null);
    if (e === void 0) throw new Error("Could not retrieve file sync encryption header");
    return e;
  }
};