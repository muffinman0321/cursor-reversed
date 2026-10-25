var tdu = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(), this._reactiveStorageService = t, this._storageService = e, this._workspaceContextService = n, this._instantiationService = i, this._cppTypeService = r, this._everythingProviderService = s, this._codeEditorService = o, this._textModelService = a, this._statusbarService = l, this._languageFeaturesService = c, this._commandService = u, this._aiAssertService = d, this._aiService = h, this._inlineDiffService = p, this._onDidChangeImportPrediction = this._register(new Ze()), this.onDidChangeImportPrediction = this._onDidChangeImportPrediction.event, this.editorListeners = this._register(new ua()), this.cppMethods = void 0, this.lastMarkersPerEditor = new Map(), this.seenLintErrors = new Mv(100), this.pendingImports = [], this.recentGreenRanges = [], this.numInFlightCodeActionsRequests = 0, this.maxConcurrentCodeActionsRequests = 5, this.columnDistancesPerRow = 10, this.tooFarAwayThreshold = 35, this.howManyLatenciesToStore = 50, this.tooLongLatencyThreshold = 1.5, this.lastLatencies = [], this.lastLongEventTimes = [], this.howManyLongEventTimesToStore = 50, this.shouldLogEventTimesThreshold = 10, this.hasReportedBug = !1, this.modelUpdateTimes = [], this.maxNumModelUpdateTimeEntries = 10, this.thresholdForNoopToCountAsRecent = 6e4, this.actionApplyTimeout = 1e4, this.applyActionSemaphore = new cat(1), this.aiServerBackendClient = this._instantiationService.createInstance(gb, {
      service: C4e
    }), this._register(this._codeEditorService.onCodeEditorRemove(f => {
      this.editorListeners.deleteAndDispose(f.getId()), this.shownImportInfo && this.maybeRejectShownImport(f);
    }));
  }
  aiClient() {
    return this.aiServerBackendClient.get();
  }
  registerCppMethods(t) {
    this.cppMethods = t;
  }
  handleNewImportPredictionConfig() {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.importPredictionConfig;
    t !== void 0 && (this._reactiveStorageService.setApplicationUserPersistentStorage("backendHasDisabledCppAutoImport", t.isDisabledByBackend), this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled === void 0 && t.shouldTurnOnAutomatically && this._reactiveStorageService.setApplicationUserPersistentStorage("cppAutoImportEnabled", !0));
  }
  pythonEnabled() {
    return this._reactiveStorageService.applicationUserPersistentStorage.cppConfig?.importPredictionConfig?.pythonEnabled === !0 || this._reactiveStorageService.applicationUserPersistentStorage.userHasEnabledImportPredictionForPython === !0;
  }
  doesSupportFile(t) {
    return [".js", ".ts", ".jsx", ".tsx", ...(this.pythonEnabled() ? [".py"] : [])].some(n => t.toString().endsWith(n));
  }
  async handleUpdatedLintErrors({
    openEditor: t,
    uri: e,
    position: n,
    allMarkers: i,
    source: r
  }) {
    p3("[import prediction] handleUpdatedLintErrors", {
      allMarkers: i,
      source: r
    });
    const s = this._codeEditorService.getActiveCodeEditor();
    if (!this.isEnabled() || !this.doesSupportFile(e) || !this.cppMethods?.isTextFocusedOrSimilarlyFocused(t, s)) {
      p3("[import prediction] not enabled or does not support file or not focused");
      return;
    }
    if (!t.getModel()) return;
    p3("[import prediction] allMarkers", i);
    const a = i.filter(u => [Qu.Error, Qu.Warning].includes(u.severity) && Iu.isEqual(u.resource, e));
    this.removeOldNoActionLintErrors(t);
    const l = u => {
      p3("[import prediction] shouldProcessMarker", u);
      const d = edu(u),
        h = this.getMarkerContents(t, u);
      if (d === void 0 || h !== d) return p3("[import prediction] shouldProcessMarker false because symbolName is undefined or contents does not match", {
        symbolName: d,
        contents: h
      }), !1;
      p3("[import prediction] shouldProcessMarker found symbolname and contents", {
        symbolName: d,
        contents: h
      });
      const p = this.getLintError(t, u);
      return p !== void 0 && p.seenAt.getTime() > Date.now() - H6x ? (p.currentMarkers.push(u), p.status === "debouncing" ? (p.status = "computing", !0) : (p3("[import prediction] shouldProcessMarker false because existing lintError is not debouncing", p.status), !1)) : Math.abs(u.startLineNumber - n.lineNumber) >= Yuu ? !1 : this._reactiveStorageService.applicationUserPersistentStorage.shouldOnlyImportOnAccept && !this.markerTouchesGreenOrGeneratedInlineDiff(u) ? (p3("[import prediction] shouldProcessMarker false because shouldOnlyImportOnAccept is true and marker does not touch green or generated inline diff"), !1) : (p3("[import prediction] shouldProcessMarker true"), this.seenLintErrors.set(this.getKey(t, u), {
        uri: e,
        symbolName: d,
        currentMarkers: [u],
        status: "computing",
        seenAt: new Date(),
        versionComputedAt: t.getModel()?.getVersionId() ?? 0
      }), !0);
    };
    p3("[import prediction] errors", a);
    const c = a.sort((u, d) => Math.abs(u.startLineNumber - n.lineNumber) - Math.abs(d.startLineNumber - n.lineNumber)).filter(l);
    p3("[import prediction] errorsToProcess after filtering", c), this.updateCachedMarkers(t, i), this.showCorrectUI(t, {
      hideIfSameState: r === "onDidChangeCursorPosition"
    });
    try {
      p3("[import prediction] errorsToProcess before maybeAutoImport", c), c.length > 0 && (await this.maybeAutoImport(t, c));
    } catch {}
  }
  async maybeAutoImport(t, e) {
    if (p3("[import prediction] maybeAutoImport", {
      markers: e
    }), !this.isEnabled()) {
      p3("[import prediction:maybeAutoImport] not enabled");
      return;
    }
    const n = t.getModel();
    if (n === null) {
      p3("[import prediction:maybeAutoImport] model is null");
      return;
    }
    const i = n.uri,
      r = performance.now(),
      s = new Zci(n, Qs.None),
      o = 250;
    await new Promise(l => setTimeout(l, o));
    const a = n.getVersionId();
    await Promise.all(e.map(async l => {
      let c;
      try {
        if (s.token.isCancellationRequested) throw p3("[import prediction:maybeAutoImport] cts.token.isCancellationRequested"), new Error("cts.token.isCancellationRequested");
        if (this.numInFlightCodeActionsRequests >= this.maxConcurrentCodeActionsRequests) throw p3("[import prediction:maybeAutoImport] too many code actions requests in flight"), new Error("too many code actions requests in flight");
        this.numInFlightCodeActionsRequests++, c = await KXe(this._languageFeaturesService.codeActionProvider, n, zt.lift(l), {
          type: 2,
          triggerAction: Bee.QuickFix
        }, Qs.None), p3("[import prediction:maybeAutoImport] codeActions for marker", l, c);
      } catch (b) {
        const y = this.getLintError(t, l);
        throw y && (y.status = "debouncing"), b;
      } finally {
        this.numInFlightCodeActionsRequests--;
      }
      if (c === void 0) throw p3("[import prediction:maybeAutoImport] no code actions found - this should be unreachable"), new Error("no code actions found - this should be unreachable");
      const u = b => t.getModel()?.getLanguageId() !== "python" ? !1 : b.command !== void 0 ? !!(Array.isArray(b.command.arguments) && b.command.arguments.length === 1 && typeof b.command.arguments[0] == "string" && b.command.arguments[0].startsWith("python.addImport")) : !!(b.edit !== void 0 && b.title.includes("import") && b.edit.edits.length > 0 && b.kind === "quickfix");
      p3("[import prediction:maybeAutoImport] codeActions.allActions", c.allActions);
      const d = c.allActions.filter(b => !b.action.disabled && (b.action.title.includes("Add import from") || b.action.title.includes("Update import from") || u(b.action)));
      p3("[import prediction:maybeAutoImport] allImportActions", d);
      const h = new Map(),
        p = d.filter(b => b.action.edit?.edits.at(0) !== void 0 && "textEdit" in b.action.edit.edits[0]);
      p3("[import prediction:maybeAutoImport] importActionsWithEdits", p), p.forEach(b => {
        b.action.edit !== void 0 && h.set(b, b.action.edit);
      }), p3("[import prediction:maybeAutoImport] editsForAllImportActions", h);
      const f = d.flatMap(b => u(b.action) && b.action.command !== void 0 ? [{
          action: b,
          command: b.action.command
        }] : []),
        g = this.getLintError(t, l);
      this.pythonEnabled() && f.length <= j6x && (await Promise.allSettled(f.map(async ({
        action: b,
        command: y
      }) => {
        if (g === void 0 || y === void 0) return;
        const S = await this.getEditsFromCommand(b, y, g.symbolName);
        S !== void 0 && h.set(b, S);
      })));
      const _ = [...h.entries()].flatMap(([b, y]) => {
        if (y === void 0) return [];
        const S = y.edits.flatMap(k => "textEdit" in k ? Iu.isEqual(k.resource, t.getModel()?.uri) ? t.getModel()?.getValueInRange(k.textEdit.range) === k.textEdit.text ? [] : [{
          edit: k,
          action: b
        }] : [] : []);
        return S.length === 1 ? {
          edit: S[0].edit,
          action: b
        } : S.every(k => k.edit.textEdit.range.startLineNumber === S[0].edit.textEdit.range.startLineNumber && k.edit.textEdit.range.endLineNumber === S[0].edit.textEdit.range.endLineNumber && k.edit.textEdit.range.startColumn === S[0].edit.textEdit.range.startColumn && k.edit.textEdit.range.endColumn === S[0].edit.textEdit.range.endColumn) ? {
          edit: {
            ...S[0].edit,
            textEdit: {
              ...S[0].edit.textEdit,
              text: S.map(k => k.edit.textEdit.text).reverse().join("")
            }
          },
          action: b
        } : [];
      });
      if (_.length > 0 && g !== void 0) {
        if (_.length > U6x) if (g) {
          g.status = "error", g.errorReason = new Error("too many code actions, not doing anything");
          return;
        } else throw new Error("lintError is undefined, this should not happen");
        p3("[import prediction:maybeAutoImport] maybeDecideOnImports", {
          uri: i,
          editor: t,
          editsWithActions: _,
          marker: l,
          lintError: g
        });
        const b = await this.maybeDecideOnImports(i, t, _, l, g);
        if (g) g.versionComputedAt = a, g.status = b.status, b.status === "error" && (g.errorReason = b.reason);else throw new Error("lintError is undefined, this should not happen");
      } else if (p3("[import prediction:maybeAutoImport] no edits with actions, setting lintError.sstatus to no-actions"), g) g.status = "no-actions";else throw new Error("lintError is undefined, this should not happen");
    }));
  }
  async maybeDecideOnImports(t, e, n, i, r) {
    if (p3("[import prediction] maybeDecideOnImports", {
      uri: t,
      openEditor: e,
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
      if (this.pendingImports.find(W => this.getKey(e, W.marker) === this.getKey(e, i))) return {
        status: "pending"
      };
      const o = e.getModel();
      if (o === null) throw new Error("model is null");
      const a = o.getValue(),
        l = o.getVersionId();
      if (o.uri !== t) throw new Error("model uri is different from uri, not doing anything");
      const c = rjn.getOrCreateUniqueWorkspaceId(this._storageService);
      if (!n.every(W => W.edit.textEdit.range.startColumn === 1 && W.edit.textEdit.range.endColumn === 1 && W.edit.textEdit.text.includes(`
`)) && i.source === "ts") return await this.markImportAsPending(e, t, n[0].action, n[0].edit.textEdit, i), {
        status: "pending"
      };
      const d = n.map(W => W.edit.textEdit.range.startLineNumber).reduce((W, z) => (W[z] = (W[z] || 0) + 1, W), {}),
        h = Object.entries(d).reduce((W, [z, K]) => K > W[1] ? [parseInt(z + ""), K] : W, [0, 0])[0],
        p = await this.moveLineToEndOfImportsSectionExclusive(e, h),
        f = new rr(p, 1);
      if (this.cppMethods?.getPartialCppRequest === void 0) throw new Error("getPartialCppRequest is undefined, this should not happen");
      const g = (await this._everythingProviderService.onlyLocalProvider?.runCommand(lxn.ShouldRelyOnFileSyncForFile, {
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
          modelVersion: o.getVersionId()
        })) ?? !1,
        _ = await this.cppMethods.getPartialCppRequest({
          editor: e,
          uri: t,
          modelValue: a,
          modelVersion: l,
          position: f,
          source: YI.Typing,
          shouldRelyOnFileSyncForFile: g
        }).catch(W => {
          throw W;
        });
      if (e.getModel()?.uri !== t) throw new Error("model uri is different from uri, not doing anything");
      const b = n.map(W => new IEr({
          text: W.edit.textEdit.text,
          editRange: {
            startLineNumber: f.lineNumber,
            startColumn: 1,
            endLineNumberInclusive: f.lineNumber,
            endColumn: 1
          }
        })),
        {
          getModelName: y
        } = this.cppMethods;
      if (y === void 0) throw new Error("getModelName is undefined, this should not happen");
      const S = this.cppMethods?.getRecentAndNearLocationLinterErrors?.(t, i),
        k = S && {
          ...S,
          errors: S.errors.slice(0, B6x)
        },
        w = this.markerTouchesGreenOrGeneratedInlineDiff(i),
        T = new NGo({
          cppRequest: {
            ..._,
            controlToken: Xke.LOUD,
            modelName: y(),
            diffHistoryKeys: [],
            contextItems: [],
            parameterHints: this._cppTypeService.getRelevantParameterHints(e),
            lspContexts: [],
            filesyncUpdates: [],
            workspaceId: c,
            timeAtRequestSend: Date.now(),
            linterErrors: k
          },
          suggestedEdits: b,
          markerTouchesGreen: w,
          currentFileContentsForLinterErrors: this.cppMethods?.truncateCurrentFile(a, i.startLineNumber, o.getEOL(), o)
        }),
        I = performance.now(),
        A = await this.getFileSyncEncryptionHeader();
      p3("[import prediction] sending request", T);
      const P = await (await this.aiClient()).getCppEditClassification(T, {
          headers: {
            ...A
          }
        }),
        {
          scoredEdits: M,
          shouldNoop: N,
          generationEdit: O
        } = P,
        U = Fty(M.at(0)),
        j = n.find(({
          edit: W
        }) => W.textEdit.text === U.edit?.text);
      if (j === void 0) throw new Error("bestImport is undefined");
      const $ = Fty(U?.logProbs);
      return N ?? this.shouldNoop({
        bestEditLogprobs: $,
        generationEditLogprobs: O?.logProbs,
        opEditString: j.edit.textEdit.text,
        symbolName: r.symbolName,
        markerTouchesGreen: w
      }) ? {
        status: "noop"
      } : (p3("[import prediction] marking import as pending", {
        bestImport: j,
        marker: i
      }), await this.markImportAsPending(e, t, j.action, j.edit.textEdit, i), {
        status: "pending"
      });
    } catch (s) {
      return p3("[import prediction] error in decideOnImports", s), {
        status: "error",
        reason: s
      };
    } finally {}
  }
  shouldNoop({
    bestEditLogprobs: t,
    generationEditLogprobs: e,
    opEditString: n,
    symbolName: i,
    markerTouchesGreen: r
  }) {
    const o = ((p, f) => {
        for (let g = p.length - 1; g >= 0; g--) if (f(p[g], g)) return g;
        return -1;
      })(t.tokens, (p, f) => t.tokens.slice(f).join("").trim().startsWith(n.trim())),
      a = t.tokens.findIndex((p, f) => f >= o && !!t.tokens.slice(o, f).join("").trim().match(new RegExp(`\\b${i}\\b`))),
      l = t.tokenLogprobs[o],
      c = Math.min(0, ...t.tokenLogprobs.slice(o + 1, a)),
      u = e?.tokens.join("").match(/(\w+)/g),
      d = r ? 2 : 1;
    return u && u.includes(i) && Math.exp(l) * d > .1 ? !1 : Math.exp(l + c) * d < .02;
  }
  async markImportAsPending(t, e, n, i, r) {
    if (!this.isEnabled()) return;
    const o = [...this.pendingImports].sort((l, c) => (this.getLintError(t, c.marker)?.seenAt.getTime() ?? 0) - (this.getLintError(t, l.marker)?.seenAt.getTime() ?? 0)).slice(0, 20),
      a = this._textModelService.createModelReference(e);
    try {
      const l = (await a).object.textEditorModel;
      this.pendingImports = [...o, {
        uri: e,
        action: n,
        edit: i,
        lineContentsAtStartOfEdit: l.getValueInRange(new zt(i.range.startLineNumber, 1, i.range.startLineNumber, 1 / 0)),
        marker: r
      }];
      const c = this.cppMethods?.getFocusedCodeEditor();
      c && this.showCorrectUI(c);
    } finally {
      (await a).dispose();
    }
  }
  getKey(t, e) {
    return JSON.stringify({
      owner: e.owner,
      uri: e.resource.toString(),
      symbolName: edu(e),
      startLineNumber: e.startLineNumber
    });
  }
  getLintError(t, e) {
    return this.seenLintErrors.get(this.getKey(t, e));
  }
  importIsInOpenEditor(t, e) {
    return Iu.isEqual(t.uri, e.getModel()?.uri);
  }
  maybeAcceptShownImport(t) {
    if (!this.isEnabled()) return !1;
    const {
      shownImportInfo: e
    } = this;
    if (e === void 0) return !1;
    if (!this.importIsInOpenEditor(e.shownImport, t)) return this.hideShownImport(t), !1;
    const n = t.getVisibleRanges(),
      i = t.getModel()?.getDecorationRange(e.decorationId);
    if (!i || !n.some(o => this.rangesOverlap(o, i))) return this.hideShownImport(t), !1;
    const r = this.getLintError(t, e.shownImport.marker);
    r !== void 0 && (r.status = "accepted", r.seenAt = new Date(), (async () => {
      try {
        if (this.shouldRefreshPendingImportBeforeAccepting(t, e.shownImport)) {
          const o = (await Promise.race([this.getMatchingCodeAction(t, e.shownImport), (async () => {
            await new Promise(a => setTimeout(a, 75));
          })()])) ?? e.shownImport.action;
          await this._instantiationService.invokeFunction(Aqs, o, gpt.FromAILightbulb, void 0, Qs.None);
        } else await this._instantiationService.invokeFunction(Aqs, e.shownImport.action, gpt.FromAILightbulb, void 0, Qs.None);
        this._reactiveStorageService.setApplicationUserPersistentStorage("howManyTimesHasUserAcceptedImportPrediction", o => (o ?? 0) + 1);
      } catch {}
    })()), this.clearImport(t, e.shownImport), this.updateGreenRangeLineNumbers(t, e.shownImport.edit);
    const s = t.getModel()?.uri;
    return s !== void 0 && this.removeRecentNoopLintErrorsThatCompetedWithMe(s), this.showCorrectUI(t), !0;
  }
  maybeRejectShownImport(t) {
    if (!this.isEnabled()) return !1;
    const e = t.getSelection();
    if (e !== null && (e.startLineNumber !== e.endLineNumber || e.startColumn !== e.endColumn)) return !1;
    const n = this.shownImport;
    return n === void 0 || !this.importIsInOpenEditor(n, t) || this.isInVimInsertMode() ? !1 : (this.rejectImport(t, n), this.showCorrectUI(t), !0);
  }
  async getMatchingCodeAction(t, e) {
    const n = t.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the matching code action");
    const i = performance.now();
    return (await KXe(this._languageFeaturesService.codeActionProvider, n, zt.lift(e.marker), {
      type: 2,
      triggerAction: Bee.QuickFix
    }, Qs.None)).allActions.find(s => s.action.title === e.action.action.title);
  }
  async rejectImport(t, e) {
    if (!this.isEnabled()) return;
    const n = this.getLintError(t, e.marker);
    n && (n.status = "rejected", n.seenAt = new Date()), this.clearImport(t, e);
  }
  clearImport(t, e) {
    this.isEnabled() && (this.shownImport === e && this.hideShownImport(t), this.pendingImports = this.pendingImports.filter(n => n !== e));
  }
  hideShownImport(t) {
    if (!this.isEnabled()) return;
    const e = this.shownImportInfo;
    if (e) {
      const {
        shownImport: n,
        decorationId: i,
        importWidget: r
      } = e;
      if (r.hide(), r.dispose(), this.shownImportInfo = void 0, t !== void 0 && this.importIsInOpenEditor(n, t)) {
        const s = t.getModel();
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
  rangeMatchesDecoration(t, e) {
    const n = t.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the import range");
    const i = n.getDecorationRange(e.decorationId);
    if (i === null) throw new Error("decorationRange is null, this should not happen");
    const {
      startLineNumber: r,
      startColumn: s,
      endLineNumber: o,
      endColumn: a
    } = e.shownImport.marker;
    return i.startLineNumber === r && i.startColumn === s && i.endLineNumber === o && i.endColumn === a;
  }
  showImport(t, e) {
    if (!this.isEnabled()) return;
    if (this.editorListeners.has(t.getId()) || this.editorListeners.set(t.getId(), t.onDidBlurEditorText(() => {
      this.maybeRejectShownImport(t);
    })), !this.importIsInOpenEditor(e, t)) throw new Error("renderImportAtLocation called with wrong editor - this should never happen");
    const n = this.shownImportInfo;
    if (n?.shownImport === e && this.rangeMatchesDecoration(t, n)) {
      const i = t.getModel();
      if (!i) throw new Error("model is undefined, so we couldn't remove decoration - this should never happen");
      const r = i.getDecorationRange(n.decorationId);
      if (r === null) throw new Error("decorationRange is null, this should not happen");
      const s = {
        startLineNumber: e.marker.startLineNumber,
        startColumn: e.marker.startColumn,
        endLineNumber: e.marker.endLineNumber,
        endColumn: e.marker.endColumn
      };
      if (s.endLineNumber - s.startLineNumber !== r.endLineNumber - r.startLineNumber || s.endColumn - s.startColumn !== r.endColumn - r.startColumn) {
        this.hideShownImport(t);
        return;
      } else n.importWidget.show();
    } else {
      this.hideShownImport(t);
      const i = t.getModel();
      if (!i) throw new Error("model is undefined, so we couldn't remove decoration - this should never happen");
      const r = this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportDecorationStyle,
        s = [{
          range: new zt(e.marker.startLineNumber, e.marker.startColumn, e.marker.endLineNumber, e.marker.endColumn),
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
        shownImport: e,
        decorationId: o,
        importWidget: this._instantiationService.createInstance(ber, t, o, e.action.action.title, edu(e.marker))
      }, this.shownImportInfo.importWidget.show();
    }
    this._onDidChangeImportPrediction.fire(), this.cppMethods?.updateShouldAcceptTabContextKey?.();
  }
  updateCachedMarkers(t, e) {
    if (!this.isEnabled()) return;
    for (const [i, r] of this.seenLintErrors.entries()) r.currentMarkers = [];
    if (!t.getModel()) throw new Error("model is undefined, so we can't update cached markers");
    for (const i of e) {
      const r = this.getLintError(t, i);
      r !== void 0 && r.currentMarkers.push(i);
    }
    this.lastMarkersPerEditor.set(t.getModel()?.uri?.toString() ?? "", e);
  }
  scoreMarker(t, e) {
    if (!e) throw new Error("position is undefined, so we can't score the import");
    const {
      startLineNumber: n,
      startColumn: i
    } = t;
    return Math.abs(e.lineNumber - n) + Math.abs(Math.floor(e.column - i) / this.columnDistancesPerRow);
  }
  scoreImport(t, e, n) {
    const i = this.getLintError(t, e.marker)?.currentMarkers;
    return i === void 0 ? 1 / 0 : Math.min(1 / 0, ...i.map(r => this.scoreMarker(r, n)));
  }
  showCorrectUI(t, e) {
    p3("[import prediction] showCorrectUI");
    const n = performance.now(),
      i = [];
    if (i.push({
      name: "start",
      time: n
    }), !this.isEnabled()) return;
    const r = t.getPosition();
    if (r === null) return;
    if (e?.hideIfSameState && r !== null) {
      const S = t.getModel(),
        k = S?.uri;
      if (S !== null && k !== void 0) {
        const w = S.getVersionId();
        if (w === this.lastCursorStateProcessed?.modelVersion && Iu.isEqual(this.lastCursorStateProcessed?.uri, k) && r?.lineNumber === this.lastCursorStateProcessed?.cursorPosition?.lineNumber && r?.column === this.lastCursorStateProcessed?.cursorPosition?.column) return;
        this.lastCursorStateProcessed = {
          uri: k,
          modelVersion: w,
          cursorPosition: r
        };
      }
    }
    i.push({
      name: "preProcessingTime",
      time: performance.now()
    });
    const s = t.getVisibleRanges(),
      o = s.some(S => r !== null && this.rangesOverlap(S, new zt(r.lineNumber, 1, r.lineNumber, 1)));
    i.push({
      name: "visibleRangesTime",
      time: performance.now()
    });
    const a = S => {
        if (this.importIsInOpenEditor(S, t) && this.scoreImport(t, S, r) < this.tooFarAwayThreshold) {
          const k = this.getLintError(t, S.marker);
          if (k !== void 0 && k.currentMarkers.length > 0) return k.currentMarkers.some(w => this.getMarkerContents(t, w) === k.symbolName && (!o || s.some(T => this.rangesOverlap(T, w))));
        }
        return !1;
      },
      l = this.pendingImports.filter(a);
    i.push({
      name: "validImportsTime",
      time: performance.now()
    });
    const c = this.shownImport,
      u = l.filter(S => S !== c),
      d = r === null ? [] : u.sort((S, k) => this.scoreImport(t, S, r) - this.scoreImport(t, k, r)),
      p = c === void 0 || d.length > 0 && this.scoreImport(t, d[0], r) + $6x < this.scoreImport(t, c, r) ? d.at(0) : c;
    i.push({
      name: "nextPossiblyShownImportTime",
      time: performance.now()
    });
    const f = t.getModel()?.uri;
    if (f === void 0) throw new Error("uri is undefined, so we can't check if cpp is showing");
    const g = p && this.overlapsGeneratingInlineDiffOrCppSuggestionShowing(f, p.marker.startLineNumber);
    i.push({
      name: "cppIsShowingOrIsInlineDiffTime",
      time: performance.now()
    });
    const _ = p && this.getLintError(t, p.marker),
      b = _?.currentMarkers.sort((S, k) => this.scoreMarker(S, r) - this.scoreMarker(k, r)).find(S => this.getMarkerContents(t, S) === _.symbolName);
    i.push({
      name: "matchingMarkerTime",
      time: performance.now()
    });
    const y = g ? void 0 : b && p;
    y === void 0 ? (this.hideShownImport(t), i.push({
      name: "hideShownImportTime",
      time: performance.now()
    })) : a(y) && (y.marker = b ?? y.marker, this.showImport(t, y), i.push({
      name: "showImportTime",
      time: performance.now()
    })), this.handleLatency(performance.now() - n, i);
  }
  handleLatency(t, e) {
    if (this.lastLatencies.push(t), t > this.shouldLogEventTimesThreshold) {
      const n = e.slice(1).map((i, r) => ({
        name: i.name,
        duration: Math.round(i.time - e[r].time)
      }));
      console.warn(`[Cpp] showCorrectUI took ${t}ms. Timing breakdown:`, n.map(i => `
  ${i.name}: ${i.duration}ms`).join("")), this.lastLongEventTimes.push(e), this.lastLongEventTimes.length > this.howManyLongEventTimesToStore && this.lastLongEventTimes.shift();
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
          bugType: Z$e.MISC_AUTOMATIC_ERROR
        });
      } catch {}
    })()));
  }
  overlapsGeneratingInlineDiffOrCppSuggestionShowing(t, e) {
    const n = this._inlineDiffService.inlineDiffs.nonReactive();
    if (n !== void 0) {
      const o = this._aiService.inprogressAIGenerations.value.map(l => l.generationUUID);
      if (n.some(l => {
        const c = o.includes(l.generationUUID),
          u = e >= l.currentRange.startLineNumber && e <= l.currentRange.endLineNumberExclusive,
          d = Iu.isEqual(l.uri, t) || t.fsPath === l.uri.fsPath;
        return c && u && d;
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
  overlapsGeneratedInlineDiff(t, e) {
    const n = this._inlineDiffService.inlineDiffs.nonReactive();
    if (n === void 0) return !1;
    const i = this._aiService.inprogressAIGenerations.value.map(r => r.generationUUID);
    return n.some(r => {
      const s = i.includes(r.generationUUID),
        o = e >= r.currentRange.startLineNumber && e < r.currentRange.endLineNumberExclusive,
        a = Iu.isEqual(r.uri, t) || t.fsPath === r.uri.fsPath;
      return !s && o && a;
    });
  }
  get shownImport() {
    return this.shownImportInfo?.shownImport;
  }
  isInVimInsertMode() {
    const t = this._statusbarService.getViewModel();
    for (const e of [...t.getEntries(0), ...t.getEntries(1)]) if (e.id === "vscodevim.vim.primary" && ["INSERT"].some(n => (e.container.textContent ?? "").includes(n))) return !0;
    return !1;
  }
  getMarkerContents(t, e) {
    const n = t.getModel();
    if (!n) throw new Error("model is undefined, so we can't get the marker contents");
    return n.getValueInRange({
      startLineNumber: e.startLineNumber,
      startColumn: e.startColumn,
      endLineNumber: e.endLineNumber,
      endColumn: e.endColumn
    });
  }
  handleNewGreens(t, e) {
    const n = Date.now();
    this.recentGreenRanges = this.recentGreenRanges.filter(i => n - i.timestamp <= 3e4).concat(e.map(i => ({
      uri: t.uri,
      range: i,
      timestamp: n
    })));
  }
  updateGreenRangeLineNumbers(t, e) {
    const {
        startLineNumber: n,
        endLineNumber: i
      } = e.range,
      r = i - n + 1,
      o = e.text.split(`
`).length - r;
    this.recentGreenRanges = this.recentGreenRanges.map(a => a.range.startLineNumber > n && Iu.isEqual(a.uri, t.getModel()?.uri) ? {
      ...a,
      range: {
        ...a.range,
        startLineNumber: a.range.startLineNumber + o,
        endLineNumber: a.range.endLineNumber + o
      }
    } : a);
  }
  shouldRefreshPendingImportBeforeAccepting(t, e) {
    const n = t.getModel();
    if (!n) throw new Error("model is undefined, so we can't check if the version is the same");
    const i = n.getVersionId(),
      r = this.seenLintErrors.get(this.getKey(t, e.marker));
    if (!r) throw new Error("seenLintError is undefined, so we can't check if the version is the same");
    if (r.versionComputedAt === i) return !1;
    const s = e.action.action.command !== void 0,
      o = e.edit.text.split(`
`).length === 2 && e.edit.text.trim().split(`
`).length === 1;
    return s || !o;
  }
  isShowingImportSuggestion() {
    return this.shownImportInfo !== void 0;
  }
  hideWidgetsIfConflictsWithCppSuggestion(t, e) {
    const n = this.shownImportInfo;
    if (n) {
      const {
        shownImport: i,
        decorationId: r
      } = n;
      if (this.importIsInOpenEditor(i, t)) {
        const s = t.getModel();
        if (s === null) return;
        const o = s.getDecorationRange(r);
        o !== null && e.startLineNumber <= o.startLineNumber && e.endLineNumberExclusive > o.startLineNumber && this.hideShownImport(t);
      }
    }
  }
  markerTouchesGreens(t) {
    const e = Date.now(),
      n = 3e4;
    return this.recentGreenRanges = this.recentGreenRanges.filter(i => e - i.timestamp <= n), this.recentGreenRanges.some(i => Iu.isEqual(i.uri, t.resource) && this.rangesOverlap(i.range, {
      startLineNumber: t.startLineNumber,
      startColumn: t.startColumn,
      endLineNumber: t.endLineNumber,
      endColumn: t.endColumn
    }));
  }
  markerTouchesGreenOrGeneratedInlineDiff(t) {
    return this.markerTouchesGreens(t) || this.overlapsGeneratedInlineDiff(t.resource, t.startLineNumber);
  }
  rangesOverlap(t, e) {
    return !(t.endLineNumber < e.startLineNumber || t.startLineNumber > e.endLineNumber || t.endLineNumber === e.startLineNumber && t.endColumn < e.startColumn || t.startLineNumber === e.endLineNumber && t.startColumn > e.endColumn);
  }
  isEnabled() {
    return !!(this._reactiveStorageService.applicationUserPersistentStorage.cppAutoImportEnabled && !this._reactiveStorageService.applicationUserPersistentStorage.backendHasDisabledCppAutoImport && this._reactiveStorageService.applicationUserPersistentStorage.cppEnabled);
  }
  removeOldNoActionLintErrors(t) {
    for (const [e, n] of [...this.seenLintErrors.entries()]) {
      const {
        status: i,
        seenAt: r,
        uri: s
      } = n;
      Iu.isEqual(s, t.getModel()?.uri) && i === "no-actions" && this.modelUpdateTimes.filter(a => a.time > +r && a.uri !== t.getModel()?.uri + "").length > 0 && this.seenLintErrors.delete(e);
    }
  }
  markFileAsUpdated(t) {
    this.modelUpdateTimes.push({
      uri: t.toString(),
      time: Date.now()
    }), this.modelUpdateTimes.length > this.maxNumModelUpdateTimeEntries && this.modelUpdateTimes.shift();
  }
  removeRecentNoopLintErrorsThatCompetedWithMe(t) {
    for (const [e, n] of [...this.seenLintErrors.entries()]) Iu.isEqual(n.uri, t) && n.status === "noop" && +n.seenAt > Date.now() - this.thresholdForNoopToCountAsRecent && this.seenLintErrors.delete(e);
  }
  async getEditsFromCommand(t, e, n) {
    p3("[import prediction] getEditsFromCommand", t, e, n);
    let i;
    const r = await this.applyActionSemaphore.withSemaphore(() => new Promise((o, a) => {
      i = Date.now();
      const l = {
        action: t,
        cancellationToken: Qs.None,
        resolveEdits: o,
        rejectEdits: a,
        appliedAt: Date.now(),
        symbolName: n
      };
      this.speculativeInFlightAction = l, setTimeout(() => {
        this.speculativeInFlightAction === l && (this.speculativeInFlightAction = void 0, a("action was not applied in time"));
      }, this.actionApplyTimeout), (async () => {
        try {
          const u = (await this._commandService.executeCommand(e.id, ...(e.arguments || []))).changes;
          if (u === void 0) throw new Error("command returned no changes");
          if (l === this.speculativeInFlightAction) {
            this.speculativeInFlightAction = void 0;
            const d = {
              edits: Object.entries(u).flatMap(([h, p]) => p.map(f => ({
                resource: st.parse(h),
                textEdit: {
                  range: new zt(f.range.start.line, f.range.start.character, f.range.end.line, f.range.end.character),
                  text: f.newText
                },
                versionId: -1
              })))
            };
            o(d);
          }
        } catch (c) {
          this.speculativeInFlightAction === l && (this.speculativeInFlightAction = void 0, a(c)), this._aiAssertService.assert(!1, `command execution for import prediction threw an error: ${c}`);
          return;
        }
      })();
    }));
    if (i === void 0) throw new Error("startTime is undefined");
    const s = Date.now() - i;
    return r;
  }
  getSpeculativeInFlightAction() {
    const t = this.speculativeInFlightAction;
    if (t !== void 0) {
      if (t.appliedAt < Date.now() - this.actionApplyTimeout) {
        this.speculativeInFlightAction = void 0, t.rejectEdits("action was not applied in time");
        return;
      }
      return t;
    }
  }
  maybeInterceptBulkEdit(t) {
    const e = this.getSpeculativeInFlightAction(),
      n = 250;
    return e !== void 0 && t.edits.some(i => "textEdit" in i && i.textEdit.text.match(new RegExp("(?<!\\w)" + e.symbolName))) ? (t.edits.length > 0 && (e.resolveEdits(t), this.speculativeInFlightAction = void 0), !0) : e !== void 0 && Date.now() - e.appliedAt < n;
  }
  async moveLineToEndOfImportsSectionExclusive(t, e) {
    const n = vH.get(t);
    if (!n) return e;
    const i = await n.getFoldingModel();
    if (!i) return e;
    const r = i.getAllRegionsAtLine(e);
    if (r.length === 0) return this.nonFoldingRangeLineIsAnImport(t, e) ? e + 1 : e;
    const s = r[r.length - 1];
    return this.nonFoldingRangeLineIsAnImport(t, s.startLineNumber) ? s.endLineNumber + 1 : e;
  }
  nonFoldingRangeLineIsAnImport(t, e) {
    const n = t.getModel()?.getLineContent(e);
    return n === void 0 ? !1 : n.startsWith("from ") || n.startsWith("import ") || n.includes("= require(") || n.startsWith("use ");
  }
  async getFileSyncEncryptionHeader() {
    const t = await this._everythingProviderService.onlyLocalProvider?.runCommand(lxn.GetFileSyncEncryptionHeader, null);
    if (t === void 0) throw new Error("Could not retrieve file sync encryption header");
    return t;
  }
};