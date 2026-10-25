async getAdditionalFilesInfo(t, e) {
      try {
        const n = this.getWorktreeRootFromUri(e),
          i = this._editorService.visibleEditorPanes,
          r = [],
          s = (u, d) => d.map(h => ({
            startLineNumber: h.startLineNumber,
            startColumn: h.startColumn,
            endLineNumber: h.endLineNumber,
            endColumn: h.endColumn,
            content: u !== null ? u.getValueInRange(h).split(u.getEOL()).map(p => p.length > 512 ? p.substring(0, 512) + "..." : p).join(`
`) : ""
          }));
        for (const u of i) {
          const d = u.getControl();
          if (d !== void 0 && Z1(d)) {
            if (d.getId() === t.getId()) continue;
            const h = d.getModel();
            if (h === null || !this.shouldIncludeFileInPrompt(h.uri, n)) continue;
            const p = s(h, d.getVisibleRanges());
            r.push({
              relativeWorkspacePath: this.getOtherFilesRelativePath(h.uri),
              visibleRangeContent: p.map(f => f.content),
              startLineNumberOneIndexed: p.map(f => f.startLineNumber),
              visibleRanges: p.map(f => ({
                startLineNumber: f.startLineNumber,
                endLineNumberInclusive: f.endLineNumber
              })),
              isOpen: !0,
              lastViewedAt: void 0,
              uri: h.uri
            });
          }
        }
        const o = [],
          a = new Pt(),
          l = this.persistentStorage().cppConfig?.shouldFetchRvfText === !0;
        try {
          for (const [u, d] of this.recentlyViewedFilesInfo.entries()) if (e.toString() !== u.toString()) try {
            if (!this.shouldIncludeFileInPrompt(u, n)) continue;
            const h = this.getOtherFilesRelativePath(u);
            if (h === void 0 || r.find(p => p.relativeWorkspacePath === h) || e.toString() === u.toString()) continue;
            if (d.lastViewedAt < Date.now() - R6x) o.push(u);else if (this._textModelService.canHandleResource(u)) {
              let p = null;
              if (l) {
                if (p = (await sve(this._textModelService.createModelReference(u), a)).object.textEditorModel, p === void 0) continue;
                if (p.getValueLength() > quu) {
                  o.push(u);
                  continue;
                }
              }
              const f = s(p, d.visibleRanges);
              r.push({
                relativeWorkspacePath: h,
                isOpen: !1,
                visibleRangeContent: f.map(g => g.content),
                startLineNumberOneIndexed: f.map(g => g.startLineNumber),
                visibleRanges: f.map(g => ({
                  startLineNumber: g.startLineNumber,
                  endLineNumberInclusive: g.endLineNumber
                })),
                lastViewedAt: d.lastViewedAt,
                uri: u
              });
            }
          } catch (h) {
            _er(`[Cpp] Additional file info: error in recentlyViewedFileURI error: ${h} ${h.stack}`), o.push(u);
            continue;
          }
        } finally {
          a.dispose();
        }
        for (const u of o) this.recentlyViewedFilesInfo.delete(u);
        return r.sort((u, d) => u.isOpen !== d.isOpen ? u.isOpen ? 1 : -1 : u.lastViewedAt === void 0 || d.lastViewedAt === void 0 ? 0 : u.lastViewedAt - d.lastViewedAt);
      } catch (n) {
        return _er(`[Cpp] Bad Case: Error in getAdditionalFilesInfo: ${n} stack: ${n.stack}`), [];
      }
    }
    getWorkspaceId() {
      return `${rjn.getOrCreateUniqueWorkspaceId(this._storageService)}-${E6x}`;
    }
    isReferenceFocused(t, e) {
      if (e === null && (e = this._codeEditorService.getActiveCodeEditor()), e === null) return !1;
      const n = Z2e.get(e)?.getWidget();
      return n !== void 0 && n.hasFocus() && n.getPreviewEditor() === t;
    }
    isFindActive(t) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF !== !0 || t === void 0) return !1;
      const e = DB.get(t);
      return e instanceof xEn && e.isActive();
    }
    isFindFocused(t) {
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF || t === void 0) return !1;
      const e = DB.get(t);
      if (e === null) return !1;
      try {
        if (!e.isFindInputFocused()) return !1;
      } catch {
        return !1;
      }
      const n = t.getSelection();
      return n !== null && !n.isEmpty();
    }
    maybeRefocusFind() {
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF) return;
      const t = this._codeEditorService.getActiveCodeEditor();
      if (t !== null && this.isFindActive(t)) {
        const e = DB.get(t);
        e instanceof xEn && e.focusFindInputWithoutSelecting();
      }
    }
    isProblemFocused(t, e) {
      if (!t || (e === null && (e = this._codeEditorService.getActiveCodeEditor()), t !== e)) return !1;
      const n = this._viewsService.getActiveViewWithId(rNe.MARKERS_VIEW_ID);
      return n?.getWidget() === void 0 ? !1 : n?.isFocused() ?? !1;
    }
    isTextFocusedOrSimilarlyFocused(t, e) {
      return t ? t.hasTextFocus() || this.isReferenceFocused(t, e) || this.isProblemFocused(t, e) || this.isFindFocused(t) || this.isSearchViewFocused(t, e) : !1;
    }
    getFocusedCodeEditor() {
      const t = this._codeEditorService.getActiveCodeEditor();
      return t?.hasTextFocus() === !0 ? t : this._codeEditorService.listCodeEditors().find(e => this.isTextFocusedOrSimilarlyFocused(e, t)) ?? t;
    }
    isSearchViewFocused(t, e) {
      return t === void 0 || (e === null && (e = this._codeEditorService.getActiveCodeEditor()), e !== t) || !(yI.SearchViewFocusedKey.getValue(this._contextKeyService) ?? !1) ? !1 : yI.FileMatchOrMatchFocusKey.getValue(this._contextKeyService) ?? !1;
    }
    getNotebookCellInfo(t, e, n) {
      if (!t.uri.scheme.startsWith("vscode-notebook-cell")) return null;
      const i = RM.parse(t.uri),
        r = this._notebookEditorService.getNotebookEditorByCellEditorId(e.getId());
      if (!i || !r) return QU("[Cpp] Bad Case: cellUri or notebookEditor is undefined"), null;
      const s = r.getCellByHandle(i.handle);
      if (!s) return QU("[Cpp] Bad Case: cell is undefined"), null;
      const a = r?.textModel?.cells?.map(p => p.getValue()),
        l = r.getCellsBefore(s),
        u = r.getCellsAfter(s)?.map(p => p.model.getValue()),
        d = l?.map(p => p.model.getValue());
      return d === void 0 ? (QU("[Cpp] Bad Case: prevCellValues is undefined"), null) : !a || !d ? (QU("[Cpp] Bad Case: cellValues or prevCellValues is undefined"), null) : {
        numLinesAddedBefore: d.length === 0 ? 0 : d.join(n).split(n).length,
        cellValues: a,
        prevCellValues: d,
        cell: s,
        afterCellValues: u
      };
    }
    getModelName() {
      return this.persistentStorage().cppModel !== "" ? this.persistentStorage().cppModel : void 0;
    }
    async executeBeforeTabFileReadHook(t, e, n) {
      if (this._cursorHooksService.hasHookForStep(qd.beforeTabFileRead)) try {
        const i = await this._cursorHooksService.executeHookForStep(qd.beforeTabFileRead, {
          conversation_id: n,
          generation_id: n,
          model: "tab",
          file_path: t,
          content: e
        });
        if (i?.permission === "deny") throw new sYt(t, i.user_message);
      } catch (i) {
        if (i instanceof sYt) throw i;
        console.error("[cpp] error executing beforeTabFileRead hook", i);
      }
    }
    async executeAfterTabFileEditHook(t, e, n) {
      if (this._cursorHooksService.hasHookForStep(qd.afterTabFileEdit)) try {
        const i = e.uri.fsPath;
        await this._cursorHooksService.executeHookForStep(qd.afterTabFileEdit, {
          conversation_id: t,
          generation_id: t,
          model: "tab",
          file_path: i,
          edits: n
        });
      } catch (i) {
        console.error("[cpp] Error executing afterTabFileEdit hook:", i);
      }
    }
    async getStream({
      uri: t,
      editor: e,
      position: n,
      model: i,
      abortController: r,
      generationUUID: s,
      modelValue: o,
      modelVersion: a,
      context: l,
      source: c
    }) {
      const u = this.multidiffRestStreams.get(s);
      if (u !== void 0) {
        const S = await u;
        if (S !== null) return S;
      }
      const d = this._cppDiffingProviderBridgeService.getDiffingProvider();
      if (d === void 0) return null;
      const h = (await this._everythingProviderService.onlyLocalProvider?.runCommand(lxn.ShouldRelyOnFileSyncForFile, {
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(t),
          modelVersion: a
        })) ?? !1,
        p = this.persistentStorage().cppConfig;
      if ((!h || !p?.enableFilesyncDebounceSkipping) && (await this.debouncer.shouldDebounce(s))) return null;
      let f;
      try {
        f = await this.getPartialCppRequest({
          editor: e,
          uri: t,
          modelValue: o,
          modelVersion: a,
          position: n,
          source: c,
          shouldRelyOnFileSyncForFile: h
        });
      } catch (S) {
        return QU(`[Cpp] Bad Case: Error in getPartialCppRequest: ${S}`), null;
      }
      const g = rjn.getOrCreateUniqueWorkspaceId(this._storageService);
      r.signal.addEventListener("abort", () => {
        d.cancelCpp(s);
      }, {
        once: !0
      }), this.lastStart !== void 0 && this._metricsService.distribution({
        stat: "cppclient.beforeStreamCpp",
        value: performance.now() - this.lastStart
      }), this.lastStartedRequestId = s;
      const _ = this._cppTypeService.getRelevantSuggestions(i, this._workspaceContextService.asRelativePath(i.uri));
      _.suggestions.length > 0 && (QU("Recording event...."), this.cppEventLogger.recordLspSuggestionEvent(i, e.getId(), _.suggestions.map(S => S.label), s)), await d.streamCpp(Ar.wrap(new TEr({
        ...f,
        modelName: this.getModelName(),
        diffHistoryKeys: [],
        contextItems: [],
        parameterHints: this._cppTypeService.getRelevantParameterHints(e),
        lspSuggestedItems: _,
        lspContexts: [],
        filesyncUpdates: [],
        workspaceId: g,
        timeSinceRequestStart: performance.now() + performance.timeOrigin - l.startOfCpp,
        timeAtRequestSend: Date.now(),
        codeResults: []
      }).toBinary()), {
        generateUuid: s,
        startOfCpp: l.startOfCpp
      });
      const b = this.streamCpp(r, d, s);
      return b == null ? (QU("[Cpp] Bad Case: cppStream is null or undefined"), null) : b[Symbol.asyncIterator]();
    }
    async runCpp({
      uri: t,
      editor: e,
      position: n,
      abortController: i,
      generationUUID: r,
      modelValue: s,
      modelVersion: o,
      context: a,
      source: l
    }) {
      this.fastPeriodicallyReloadCppConfig();
      const c = e.getModel();
      if (c === null) return QU("[Cpp] Bad Case: model is null"), {
        success: !1
      };
      const u = await this.getStream({
        uri: t,
        editor: e,
        position: n,
        model: c,
        abortController: i,
        generationUUID: r,
        modelValue: s,
        modelVersion: o,
        context: a,
        source: l
      });
      if (u === null) return {
        success: !1
      };
      const d = await this.extractModelInfoFromStream(u, i);
      return d === void 0 ? {
        success: !1
      } : this.handleStreamOutput({
        cppStream: u,
        modelInfo: d,
        model: c,
        editor: e,
        position: n,
        source: l,
        context: a,
        streamAbortController: i,
        generationUUID: r
      });
    }
    async extractModelInfoFromStream(t, e) {
      let n;
      for (;;) {
        const i = await t.next();
        if (i.done) {
          if (e.signal.aborted) return;
          _er("[Cpp] Bad Case: stream ended before finding model info");
          break;
        }
        const r = i.value;
        if (r.case === "modelInfo") {
          n = r.modelInfo;
          break;
        } else console.error(`unexpected case: ${r.case}`);
      }
      return n;
    }
    async handleStreamOutput({
      modelInfo: t,
      cppStream: e,
      model: n,
      editor: i,
      position: r,
      source: s,
      context: o,
      streamAbortController: a,
      generationUUID: l
    }) {
      const c = t ? t.isMultidiffModel ?? !1 : !1,
        u = t ? t.isFusedCursorPredictionModel : this.usingFusedCursorPredictionModel(),
        d = n.getVersionId(),
        h = AbE(n);
      let p, f;
      if (!c) for (;;) {
        const N = await e.next();
        if (N.done) {
          if (a.signal.aborted) return {
            success: !1
          };
          f === void 0 && console.error("[Cpp] Bad Case: stream ended before finding range");
          break;
        }
        const O = N.value;
        if (O.case === "rangeToReplaceOneIndexed") {
          if (O.range.endLineNumberInclusive < O.range.startLineNumber) throw new Error("endLineNumberInclusive is less than startLineNumber");
          const U = new mW(O.range);
          f = new C8({
            startLineNumber: U.startLineNumber,
            startColumn: 1,
            endLineNumberInclusive: U.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(U.endLineNumberInclusive)
          }), p = n.getValueInRange({
            startLineNumber: U.startLineNumber,
            startColumn: 1,
            endLineNumber: U.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(U.endLineNumberInclusive)
          });
          break;
        }
      }
      const g = xi();
      this.activeNextActionId = g;
      let _,
        b,
        y = null,
        S = null,
        k;
      if (u && !c) {
        if (p === void 0 || f === void 0) return _er("[Cpp] Bad Case 1: did not find rewriteRange from stream"), {
          success: !1
        };
        const N = y6x(e, p, (r.lineNumber ?? 1) - f.startLineNumber),
          {
            firstChunk: O,
            fullText: U
          } = await N.text;
        _ = O, k = U, y = N.fusedCursorPrediction;
      } else if (c) {
        const N = S6x(e),
          O = await N.text;
        if (O === void 0) _ = void 0;else if (b = O.bindingId, O.rewriteRange.endLineNumberInclusive < O.rewriteRange.startLineNumber) {
          if (O.rewriteRange.startLineNumber - O.rewriteRange.endLineNumberInclusive > 1) throw new Error("startLineNumber is greater than endLineNumberInclusive by more than 1");
          const U = O.rewriteRange.endLineNumberInclusive;
          f = new C8({
            startLineNumber: U,
            startColumn: 1,
            endLineNumberInclusive: U,
            endColumn: n.getLineMaxColumn(U)
          });
          const j = n.getValueInRange({
              startLineNumber: U,
              startColumn: 1,
              endLineNumber: U,
              endColumn: n.getLineMaxColumn(U)
            }),
            $ = n.getEOL();
          _ = j + $ + O.text?.slice(1);
        } else if (O.rewriteRange.shouldRemoveLeadingEol === !0) {
          if (O.rewriteRange.startLineNumber === 1) _ = O.text, _ !== void 0 && _.startsWith(`
`) && (_ = _.slice(1)), f = new C8({
            startLineNumber: O.rewriteRange.startLineNumber,
            startColumn: 1,
            endLineNumberInclusive: O.rewriteRange.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(O.rewriteRange.endLineNumberInclusive)
          });else {
            const U = O.rewriteRange.startLineNumber - 1,
              j = n.getValueInRange({
                startLineNumber: U,
                startColumn: 1,
                endLineNumber: U,
                endColumn: n.getLineMaxColumn(U)
              }),
              $ = n.getEOL();
            O.text !== "" ? _ = j + $ + O.text?.slice(1) : _ = j, f = new C8({
              startLineNumber: U,
              startColumn: 1,
              endLineNumberInclusive: O.rewriteRange.endLineNumberInclusive,
              endColumn: n.getLineMaxColumn(O.rewriteRange.endLineNumberInclusive)
            });
          }
        } else throw new Error("Multidiff edits always should have set shouldRemoveLeadingEol.");
        k = void 0, S = N.nextAction, this.collectRestStream(l, N.nextStream, t);
      } else {
        if (p === void 0 || f === void 0) return _er("[Cpp] Bad Case 2: did not find rewriteRange from stream"), {
          success: !1
        };
        [_, k] = await _6x(e, p, (r.lineNumber ?? 1) - f.startLineNumber);
      }
      if (a.signal.aborted) return {
        success: !1
      };
      this.lastNonAbortedRequestId = l, this.cppEventLogger.recordCppTriggerEvent(n, l, new mvn({
        lineNumberOneIndexed: r.lineNumber,
        columnOneIndexed: r.column
      }), s);
      const w = n.getEOL();
      if (_ === void 0 || f === void 0) return S !== null && (y = S.then(N => N?.action === "fusedCursorPrediction" ? N.fusedCursorPrediction : null)), y !== null ? await this.immediatelyShowNextCursorPrediction(y, g, i, n, r, s) : {
        success: !0
      };
      const T = await this._cppBadHeuristics.isValidCppCase({
        model: n,
        modelOutputText: _,
        startingRange: new C8(f),
        notebookInfo: this.getNotebookCellInfo(n, i, w),
        eol: w
      });
      if (!T.valid) return T.isInvalidBecauseNoOp ? (S !== null && (y = S.then(N => N?.action === "fusedCursorPrediction" ? N.fusedCursorPrediction : null)), y !== null ? await this.immediatelyShowNextCursorPrediction(y, g, i, n, r, s) : {
        success: !0
      }) : {
        success: !1
      };
      const I = N => {
        a.signal.aborted || this.cppEventLogger.recordFinishedCppGeneration(n, this.createRecoverableData({
          requestId: l,
          diffText: N,
          startingRange: f,
          selection: f
        }));
      };
      _ = T.modelOutputText, y?.then(N => {
        this.uponFusedCursorPredictionReady(g, N);
      }), S?.then(N => {
        if (N != null) if (N.action === "fusedCursorPrediction") this.uponFusedCursorPredictionReady(g, N.fusedCursorPrediction);else if (N.action === "nextEdit") this.uponNextEditReady(g, n.uri, i, YI.Unknown, l);else {
          let O = N;
        }
      }), f.startLineNumber === 1 && f.startColumn === 1 && _.startsWith(w) && (_ = _.slice(w.length)), w.includes("\r") && _.endsWith("\r") && (_ = _.slice(0, -1));
      const A = this.suggestionsService.createUnseenSuggestion({
        model: h,
        diffText: _,
        startingRange: f,
        requestId: l,
        eol: w,
        modelVersionWhenInvoked: d,
        selection: f,
        source: s,
        suggestionTriggerTime: o.startOfCpp,
        nextActionId: k === void 0 ? g : void 0,
        bindingId: b
      });
      if (A === void 0) return {
        success: !1
      };
      this.streams.find(N => N.generationUUID === l)?.permitSelection && (A.ignoreFocusCheck = !0), this._metricsService.distribution({
        stat: "cppclient.immediatelyFire",
        value: performance.now() - o.startOfCpp
      });
      let M;
      return this.lastStartedRequestId !== l || this.getCurrentSuggestion() !== void 0 || n.getVersionId() !== d || this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.isShowingImportSuggestion() ? (M = !0, this.suggestionsCache.addSuggestion({
        ...A,
        abortController: a
      }, n, i)) : (this.logCppTime(A), M = this.displayCppSuggestion(i, n, A)), k !== void 0 && M && !a.signal.aborted ? k.then(N => {
        a.signal.aborted || (I(N), this.generateChunkedStreamingFollowupSuggestion(i, N, n, A, r, w, g), this.streams = this.streams.filter(O => O.generationUUID !== l));
      }) : k === void 0 && (I(_), c || (this.streams = this.streams.filter(N => N.generationUUID !== l))), {
        success: M
      };
    }
    async wrapStream(t, e) {
      const n = await t;
      if (n === null) return null;
      const i = [];
      let r = !1;
      (async () => {
        try {
          for (i.push({
            case: "modelInfo",
            modelInfo: e
          });;) {
            const a = await n.next();
            if (a.done) break;
            i.push(a.value);
          }
        } finally {
          r = !0;
        }
      })();
      let s = 0;
      const o = {
        [Symbol.asyncIterator]() {
          return this;
        },
        next: async () => s < i.length ? {
          value: i[s++],
          done: !1
        } : r ? {
          value: void 0,
          done: !0
        } : (await new Promise(a => setTimeout(a, 50)), o.next())
      };
      return o;
    }
    async uponNextEditReady(t, e, n, i, r) {
      this.previousNextActions.set(t, {
        action: "nextEdit"
      }), this.fireCppSuggestionFromTrigger(e, n, i, void 0, r);
    }
    async collectRestStream(t, e, n) {
      this.multidiffRestStreams.set(t, this.wrapStream(e, n));
    }
    async immediatelyShowNextCursorPrediction(t, e, n, i, r, s) {
      const o = await t;
      if (e !== this.activeNextActionId) return {
        success: !1
      };
      if (o !== null) {
        QU("immediatelyShowNextCursorPrediction", e, this.activeNextActionId, "not null");
        const a = !0;
        a && this.lastCursorMovementWasCursorPrediction ? QU("[CPP] Suppressing cursor prediction because the last cursor movement was a cursor prediction") : a && this.isFusedCursorPredictionTooCloseToPreviouslyAcceptedSuggestion(o) ? QU(`[CPP] Suppressing cursor prediction because it is too close to a previously accepted suggestion (previous: ${JSON.stringify(this.cursorPredictionsAcceptedSinceLastEdit)})`) : a && this.cursorPredictorWouldTabInsteadOfAccepting() ? QU("[CPP] Suppressing cursor prediction because pressing Tab would not accept it") : (QU("[CPP] Showing cursor prediction immediately because the edit suggestion was suppressed"), s !== YI.CursorPrediction ? await this.displayFusedCursorPrediction({
          editor: n,
          model: i,
          oldText: "",
          newText: "",
          fusedCursorPrediction: o
        }) : QU("[CPP] Not displaying fused NCP because the source was cursor prediction"));
      }
      return {
        success: !0
      };
    }
    isFusedCursorPredictionTooCloseToCursor(t, e) {
      return Math.abs(t.lineNumberOneIndexed - e.lineNumber) < 5;
    }
    isFusedCursorPredictionTooCloseToPreviouslyAcceptedSuggestion(t) {
      return this.cursorPredictionsAcceptedSinceLastEdit.some(e => Math.abs(e.position.lineNumber - t.lineNumberOneIndexed) < 5 && e.uri.path.includes(t.relativePath));
    }
    generateChunkedStreamingFollowupSuggestion(t, e, n, i, r, s, o) {
      const a = PbE(n, {
        range: p6x(i.range),
        text: i.replaceText
      });
      let l = i.startingSuggestionRange;
      const c = () => {
          if (l.endLineNumberInclusive >= a.getLineCount() && r.lineNumber === l.endLineNumberInclusive) {
            const d = a.getLineCount(),
              h = a.getValueInRange({
                startLineNumber: d,
                startColumn: 1,
                endLineNumber: d + 1,
                endColumn: 1
              });
            return new C8({
              ...l,
              endLineNumberInclusive: d,
              endColumn: h.length
            });
          }
          return l;
        },
        u = this.getCurrentSuggestion();
      if (u === void 0 && this.lastAcceptedSuggestionDetails?.requestId === i.requestId && this.lastAcceptedSuggestionDetails?.modelVersion === n.getVersionId() && this.lastAcceptedSuggestionDetails?.modelId === n.id) {
        l = c();
        const d = this.suggestionsService.createUnseenSuggestion({
          model: a,
          diffText: e,
          startingRange: l,
          eol: s,
          requestId: i.requestId,
          selection: i.selection,
          source: i.source,
          modelVersionWhenInvoked: i.modelVersionWhenInvoked,
          suggestionTriggerTime: i.suggestionTriggerTime,
          nextActionId: o,
          bindingId: i.bindingId
        });
        if (d === void 0) return;
        i.ignoreFocusCheck && (d.ignoreFocusCheck = !0), this.displayCppSuggestion(t, n, d);
      } else if (u?.uniqueId !== i.uniqueId) {
        if (this.suggestionsCache.getMatchingSuggestion(i.uniqueId) !== void 0) {
          const h = this.suggestionsService.createUnseenSuggestion({
            model: n,
            diffText: e,
            source: i.source,
            eol: s,
            requestId: i.requestId,
            selection: i.selection,
            startingRange: l,
            modelVersionWhenInvoked: i.modelVersionWhenInvoked,
            suggestionTriggerTime: i.suggestionTriggerTime,
            nextActionId: o,
            bindingId: i.bindingId
          });
          if (h === void 0) {
            o !== void 0 && this.previousNextActions.has(o) && this.displayNextActionIfAvailable(t, n, {
              nextActionId: o,
              originalText: i.replaceText ?? "",
              replaceText: e ?? "",
              requestId: i.requestId
            });
            return;
          }
          i.ignoreFocusCheck && (h.ignoreFocusCheck = !0), this.suggestionsCache.replaceSuggestionOnChunkedFollowup(i.uniqueId, h);
        } else return;
      } else {
        l = c();
        const d = this.suggestionsService.createUnseenSuggestion({
          model: a,
          diffText: e,
          startingRange: l,
          eol: s,
          requestId: i.requestId,
          selection: i.selection,
          source: i.source,
          modelVersionWhenInvoked: i.modelVersionWhenInvoked,
          suggestionTriggerTime: i.suggestionTriggerTime,
          nextActionId: o,
          bindingId: i.bindingId
        });
        if (d === void 0) {
          this.createOrUpdateSuggestionState({
            nextActionId: o
          });
          return;
        }
        i.ignoreFocusCheck && (d.ignoreFocusCheck = !0), this.followupSuggestions.addSuggestion(d), this.createOrUpdateSuggestionState({
          onAcceptDisplayId: d.uniqueId
        });
      }
    }
    getCurrentReplaceText(t) {
      const e = this.getCurrentSuggestion();
      if (e === void 0) return;
      const n = LTt(t, e);
      return n === null ? void 0 : t.getValueInRange({
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumber,
        endColumn: n.endColumn
      });
    }
    fireApplyCppEditsAsync(t, e, n, i, r) {
      const s = n.map(o => {
        const a = i.getValueInRange(o.range),
          l = i.getLineContent(o.range.startLineNumber);
        let c;
        if (o.range.startLineNumber === o.range.endLineNumber) {
          const u = l.substring(0, o.range.startColumn - 1),
            d = l.substring(o.range.endColumn - 1),
            h = o.text;
          c = (u + h + d).split(`
`)[0];
        } else {
          const u = l.substring(0, o.range.startColumn - 1),
            h = o.text.split(`
`)[0];
          c = u + h;
        }
        return {
          old_string: a,
          new_string: o.text,
          range: {
            start_line_number: o.range.startLineNumber,
            start_column: o.range.startColumn,
            end_line_number: o.range.endLineNumber,
            end_column: o.range.endColumn
          },
          old_line: l,
          new_line: c
        };
      });
      queueMicrotask(() => {
        this.executeAfterTabFileEditHook(e, i, s);
      }), queueMicrotask(() => {
        const o = n.map(a => {
          const l = i.getOffsetAt({
            lineNumber: a.range.startLineNumber,
            column: a.range.startColumn
          });
          let c = 0;
          return (a.range.startLineNumber !== a.range.endLineNumber || a.range.startColumn !== a.range.endColumn) && (c = i.getOffsetAt({
            lineNumber: a.range.endLineNumber,
            column: a.range.endColumn
          }) - l), {
            ...a,
            rangeOffset: l,
            rangeLength: c
          };
        });
        this.cppEventLogger.fireApplyCppEdits({
          uri: t,
          requestId: e,
          edits: o,
          source: dG.TAB,
          cppSource: r
        });
      });
    }
    updateVisibleSuggestionText(t, e, n, i, r, s, o) {
      let a = n.startLineNumber,
        l = 1,
        c = [];
      for (const d of e) {
        const h = d.value.split(s),
          p = a + h.length - 1,
          f = h.length > 1 ? h[h.length - 1].length + 1 : l + d.value.length;
        d.added === !0 ? c.push({
          range: new zt(a, l, a, l),
          text: d.value
        }) : d.removed === !0 && c.push({
          range: new zt(a, l, p, f),
          text: ""
        }), d.added !== !0 && (l = f, a = p);
      }
      const u = Duu(c, i);
      if (this.fireApplyCppEditsAsync(i.uri, o.requestId, c, i, o.source), i.pushEditOperations([], c, () => null, r), i.pushStackElement(), c.every(d => d.range.endLineNumber === d.range.startLineNumber && d.range.endColumn === d.range.startColumn)) {
        if (u.range.startLineNumber === u.range.endLineNumber && !u.text.includes(`
`)) t.setPosition(new rr(u.range.startLineNumber, u.range.startColumn + u.text.length));else if (c.length === 1) {
          const d = t.getPosition();
          if (d === null) return;
          const h = zt.fromPositions(d, new rr(u.range.startLineNumber, u.range.startColumn));
          if (i.getValueInRange(h).trim().length === 0) {
            const p = WOx(u);
            t.setPosition(p);
          }
        }
      }
    }
    getStreamingSuggestionRange(t, e, n) {
      const i = t.split(n);
      return {
        startLineNumber: e.startLineNumber,
        startColumn: e.startColumn,
        endLineNumber: e.startLineNumber + i.length + 1,
        endColumn: i[i.length - 1].length
      };
    }
    createOrUpdateStreamingBackgroundDecoration(t, e, n) {
      const i = t.getEOL(),
        r = this.getStreamingSuggestionRange(n.replaceText, e, i);
      return t.deltaDecorations([], [{
        range: r,
        options: {
          description: "cpp suggestion streaming indicator",
          className: Kuu,
          stickiness: 1
        }
      }])[0];
    }
    clearAllGreenHighlights(t) {
      this.decIdsThatAreNotInReactiveStorage.green.length > 0 && (this.decIdsThatAreNotInReactiveStorage.green = t.deltaDecorations(this.decIdsThatAreNotInReactiveStorage.green, []));
    }
    getSuggestionDecorationOptions(t, e) {
      let n;
      return n = {
        description: "cpp suggestion",
        className: e && this.persistentStorage().cppConfig?.isGhostText !== !0 ? Rty : "<NO_CLASS_DEFINED_CPP>",
        stickiness: 0
      }, {
        range: {
          startLineNumber: t.startLineNumber,
          startColumn: t.startColumn,
          endLineNumber: t.endLineNumberInclusive,
          endColumn: t.endColumn
        },
        options: n
      };
    }
    hideCursorHighlight() {
      RYs("", "cppCursorHighlightClassName");
    }
    createSuggestionDecoration(t, e, n) {
      return t.deltaDecorations([], [this.getSuggestionDecorationOptions(e, n)])[0];
    }
    removeStreamingBackgroundDecoration(t, e) {
      t.deltaDecorations([e], []);
    }
    updateSuggestionStateHalfSilently(t) {
      if (this.suggestion.value !== void 0) return this.createOrUpdateSuggestionStateHalfSilently(t);
    }
    createOrUpdateSuggestionStateHalfSilently(t) {
      this.suggestion.change({
        ...(this.suggestion.value ?? {}),
        ...t
      });
    }
    updateSuggestionState(t) {
      if (this.suggestion.value !== void 0) return this.createOrUpdateSuggestionState(t);
    }
    createOrUpdateSuggestionState(t) {
      this.suggestion.change({
        ...(this.suggestion.value ?? {}),
        ...t
      });
    }
    textEqualsCurrentRange(t, e, n) {
      return t.getValueInRange({
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumberInclusive,
        endColumn: n.endColumn
      }) === e;
    }
    createRecoverableData({
      requestId: t,
      diffText: e,
      startingRange: n,
      selection: i
    }) {
      return {
        requestId: t,
        suggestionText: e,
        suggestionRange: {
          startLineNumber: n.startLineNumber,
          startColumn: n.startColumn,
          endLineNumber: n.endLineNumberInclusive,
          endColumn: n.endColumn
        },
        position: {
          lineNumberOneIndexed: i.startLineNumber,
          columnOneIndexed: i.startColumn
        }
      };
    }
    displayCppSuggestion(t, e, n) {
      if (this.textEqualsCurrentRange(e, n.replaceText, n.range)) return QU("[Cpp] Bad Case: Suggestion text matches current text"), !1;
      const i = this.getCurrentSuggestion();
      if (i !== void 0 && i.source !== YI.CursorPrediction && n.source === YI.CursorPrediction) return !1;
      i !== void 0 && this.clearSuggestions(), n.source !== YI.CursorPrediction && this._cursorPredictionService.clearCursorPrediction({
        registerReject: !1
      });
      const r = e.getLineMaxColumn(n.startingSuggestionRange.endLineNumberInclusive),
        s = {
          ...n.startingSuggestionRange,
          endColumn: r
        },
        o = this.createSuggestionDecoration(e, s, !0),
        a = {
          ...n,
          decorationId: o
        };
      this.createOrUpdateSuggestionState(a);
      const l = this.getCurrentSuggestion(),
        c = n.startingSuggestionRange,
        u = this.createRecoverableData({
          requestId: n.requestId,
          diffText: n.diffText,
          startingRange: c,
          selection: n.selection
        });
      return l ? this.cppEventLogger.recordCppSuggestionEvent(e, l, u) : this.cppEventLogger.recordCppSuggestionEvent(e, a, u), this.lastShownRequestId = u.requestId, this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.showCorrectUI(t), this.abortAllCppRequests(n.requestId), !0;
    }
    getCurrentSuggestion() {
      return this.suggestion.value;
    }
    updateSuggestionGreenHighlights(t, e, n, i = !0) {
      const r = LTt(t, e);
      if (r === null || n.every(l => l.added === !0 || !l.added && !l.removed)) return;
      const {
        greenRanges: o
      } = Ppb(n, r, "post-change");
      this.getCurrentSuggestion() && (this.updateSuggestionStateHalfSilently({
        greens: o
      }), this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.handleNewGreens(t, o), i && (this.didShowGreenHighlights = !0, this.decIdsThatAreNotInReactiveStorage.green = t.deltaDecorations(this.decIdsThatAreNotInReactiveStorage.green, o.map(l => ({
        range: {
          startLineNumber: l.startLineNumber,
          startColumn: l.startColumn,
          endLineNumber: l.endLineNumber,
          endColumn: l.endColumn
        },
        options: {
          description: "green",
          className: fty,
          stickiness: 1
        }
      }))), this._aiAssertService.assert(this.decIdsThatAreNotInReactiveStorage.green.length < 50, "Too many green decorations from cpp")));
    }
    makeEditsForNextWordAccept({
      model: t,
      suggestion: e,
      editor: n,
      changes: i
    }) {
      const r = n.getPosition();
      if (r === null) return {
        type: HB.NotAccepted
      };
      const s = e.decorationId,
        o = t.getDecorationRange(s);
      if (o === null) return {
        type: HB.NotAccepted
      };
      const a = this._languageConfigurationService.getLanguageConfiguration(t.getLanguageId()),
        l = t6x(i, r, o.getStartPosition(), a);
      if (l.type === HB.NotAccepted) return {
        type: HB.NotAccepted
      };
      {
        if (l.edit.text === t.getValueInRange(l.edit.range)) return {
          type: HB.NotAccepted
        };
        const c = t.getValueInRange(zt.fromPositions(o.getStartPosition(), l.edit.range.getStartPosition())),
          u = t.getValueInRange(zt.fromPositions(l.edit.range.getEndPosition(), o.getEndPosition()));
        if (c + l.edit.text + u === e.replaceText) return {
          type: HB.AcceptedAll
        };
        {
          const h = t.pushEditOperations([_u.fromPositions(r, r)], [l.edit], p => {
            const f = p[0].range.getEndPosition();
            return [_u.fromPositions(f, f)];
          });
          return this.editsCacheForWordAccepts.addEdit(l.edit), h && n.setPosition(h[0].getSelectionStart()), l;
        }
      }
    }