async getAdditionalFilesInfo(e, t) {
      try {
        const n = this.getWorktreeRootFromUri(t),
          i = this._editorService.visibleEditorPanes,
          r = [],
          s = (u, h) => h.map(p => ({
            startLineNumber: p.startLineNumber,
            startColumn: p.startColumn,
            endLineNumber: p.endLineNumber,
            endColumn: p.endColumn,
            content: u !== null ? u.getValueInRange(p).split(u.getEOL()).map(g => g.length > 512 ? g.substring(0, 512) + "..." : g).join(`
`) : ""
          }));
        for (const u of i) {
          const h = u.getControl();
          if (h !== void 0 && Wp(h)) {
            if (h.getId() === e.getId()) continue;
            const p = h.getModel();
            if (p === null || !this.shouldIncludeFileInPrompt(p.uri, n)) continue;
            const g = s(p, h.getVisibleRanges());
            r.push({
              relativeWorkspacePath: this.getOtherFilesRelativePath(p.uri),
              visibleRangeContent: g.map(f => f.content),
              startLineNumberOneIndexed: g.map(f => f.startLineNumber),
              visibleRanges: g.map(f => ({
                startLineNumber: f.startLineNumber,
                endLineNumberInclusive: f.endLineNumber
              })),
              isOpen: !0,
              lastViewedAt: void 0,
              uri: p.uri
            });
          }
        }
        const o = [],
          a = new We(),
          c = this.persistentStorage().cppConfig?.shouldFetchRvfText === !0;
        try {
          for (const [u, h] of this.recentlyViewedFilesInfo.entries()) if (t.toString() !== u.toString()) try {
            if (!this.shouldIncludeFileInPrompt(u, n)) continue;
            const p = this.getOtherFilesRelativePath(u);
            if (p === void 0 || r.find(g => g.relativeWorkspacePath === p) || t.toString() === u.toString()) continue;
            if (h.lastViewedAt < Date.now() - Zsw) o.push(u);else if (this._textModelService.canHandleResource(u)) {
              let g = null;
              if (c) {
                if (g = (await vV(this._textModelService.createModelReference(u), a)).object.textEditorModel, g === void 0) continue;
                if (g.getValueLength() > $5a) {
                  o.push(u);
                  continue;
                }
              }
              const f = s(g, h.visibleRanges);
              r.push({
                relativeWorkspacePath: p,
                isOpen: !1,
                visibleRangeContent: f.map(v => v.content),
                startLineNumberOneIndexed: f.map(v => v.startLineNumber),
                visibleRanges: f.map(v => ({
                  startLineNumber: v.startLineNumber,
                  endLineNumberInclusive: v.endLineNumber
                })),
                lastViewedAt: h.lastViewedAt,
                uri: u
              });
            }
          } catch (p) {
            Gti(`[Cpp] Additional file info: error in recentlyViewedFileURI error: ${p} ${p.stack}`), o.push(u);
            continue;
          }
        } finally {
          a.dispose();
        }
        for (const u of o) this.recentlyViewedFilesInfo.delete(u);
        return r.sort((u, h) => u.isOpen !== h.isOpen ? u.isOpen ? 1 : -1 : u.lastViewedAt === void 0 || h.lastViewedAt === void 0 ? 0 : u.lastViewedAt - h.lastViewedAt);
      } catch (n) {
        return Gti(`[Cpp] Bad Case: Error in getAdditionalFilesInfo: ${n} stack: ${n.stack}`), [];
      }
    }
    getWorkspaceId() {
      return `${onn.getOrCreateUniqueWorkspaceId(this._storageService)}-${zsw}`;
    }
    isReferenceFocused(e, t) {
      if (t === null && (t = this._codeEditorService.getActiveCodeEditor()), t === null) return !1;
      const n = uhe.get(t)?.getWidget();
      return n !== void 0 && n.hasFocus() && n.getPreviewEditor() === e;
    }
    isFindActive(e) {
      if (this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF !== !0 || e === void 0) return !1;
      const t = sB.get(e);
      return t instanceof UWt && t.isActive();
    }
    isFindFocused(e) {
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF || e === void 0) return !1;
      const t = sB.get(e);
      if (t === null) return !1;
      try {
        if (!t.isFindInputFocused()) return !1;
      } catch {
        return !1;
      }
      const n = e.getSelection();
      return n !== null && !n.isEmpty();
    }
    maybeRefocusFind() {
      if (!this._reactiveStorageService.applicationUserPersistentStorage.cppInCmdF) return;
      const e = this._codeEditorService.getActiveCodeEditor();
      if (e !== null && this.isFindActive(e)) {
        const t = sB.get(e);
        t instanceof UWt && t.focusFindInputWithoutSelecting();
      }
    }
    isProblemFocused(e, t) {
      if (!e || (t === null && (t = this._codeEditorService.getActiveCodeEditor()), e !== t)) return !1;
      const n = this._viewsService.getActiveViewWithId(bm.MARKERS_VIEW_ID);
      return n?.getWidget() === void 0 ? !1 : n?.isFocused() ?? !1;
    }
    isTextFocusedOrSimilarlyFocused(e, t) {
      return e ? e.hasTextFocus() || this.isReferenceFocused(e, t) || this.isProblemFocused(e, t) || this.isFindFocused(e) || this.isSearchViewFocused(e, t) : !1;
    }
    getFocusedCodeEditor() {
      const e = this._codeEditorService.getActiveCodeEditor();
      return e?.hasTextFocus() === !0 ? e : this._codeEditorService.listCodeEditors().find(t => this.isTextFocusedOrSimilarlyFocused(t, e)) ?? e;
    }
    isSearchViewFocused(e, t) {
      return e === void 0 || (t === null && (t = this._codeEditorService.getActiveCodeEditor()), t !== e) || !(vc.SearchViewFocusedKey.getValue(this._contextKeyService) ?? !1) ? !1 : vc.FileMatchOrMatchFocusKey.getValue(this._contextKeyService) ?? !1;
    }
    getNotebookCellInfo(e, t, n) {
      if (!e.uri.scheme.startsWith("vscode-notebook-cell")) return null;
      const i = vm.parse(e.uri),
        r = this._notebookEditorService.getNotebookEditorByCellEditorId(t.getId());
      if (!i || !r) return $B("[Cpp] Bad Case: cellUri or notebookEditor is undefined"), null;
      const s = r.getCellByHandle(i.handle);
      if (!s) return $B("[Cpp] Bad Case: cell is undefined"), null;
      const a = r?.textModel?.cells?.map(g => g.getValue()),
        c = r.getCellsBefore(s),
        u = r.getCellsAfter(s)?.map(g => g.model.getValue()),
        h = c?.map(g => g.model.getValue());
      return h === void 0 ? ($B("[Cpp] Bad Case: prevCellValues is undefined"), null) : !a || !h ? ($B("[Cpp] Bad Case: cellValues or prevCellValues is undefined"), null) : {
        numLinesAddedBefore: h.length === 0 ? 0 : h.join(n).split(n).length,
        cellValues: a,
        prevCellValues: h,
        cell: s,
        afterCellValues: u
      };
    }
    getModelName() {
      return this.persistentStorage().cppModel !== "" ? this.persistentStorage().cppModel : void 0;
    }
    async executeBeforeTabFileReadHook(e, t, n) {
      if (this._cursorHooksService.hasHookForStep(Au.beforeTabFileRead)) try {
        const i = await this._cursorHooksService.executeHookForStep(Au.beforeTabFileRead, {
          conversation_id: n,
          generation_id: n,
          model: "tab",
          file_path: e,
          content: t
        });
        if (i?.permission === "deny") throw new uTt(e, i.user_message);
      } catch (i) {
        if (i instanceof uTt) throw i;
        console.error("[cpp] error executing beforeTabFileRead hook", i);
      }
    }
    async executeAfterTabFileEditHook(e, t, n) {
      if (this._cursorHooksService.hasHookForStep(Au.afterTabFileEdit)) try {
        const i = t.uri.fsPath;
        await this._cursorHooksService.executeHookForStep(Au.afterTabFileEdit, {
          conversation_id: e,
          generation_id: e,
          model: "tab",
          file_path: i,
          edits: n
        });
      } catch (i) {
        console.error("[cpp] Error executing afterTabFileEdit hook:", i);
      }
    }
    async getStream({
      uri: e,
      editor: t,
      position: n,
      model: i,
      abortController: r,
      generationUUID: s,
      modelValue: o,
      modelVersion: a,
      context: c,
      source: l
    }) {
      const u = this.multidiffRestStreams.get(s);
      if (u !== void 0) {
        const E = await u;
        if (E !== null) return E;
      }
      const h = this._cppDiffingProviderBridgeService.getDiffingProvider();
      if (h === void 0) return null;
      const p = (await this._everythingProviderService.onlyLocalProvider?.runCommand(oVt.ShouldRelyOnFileSyncForFile, {
          relativeWorkspacePath: this._workspaceContextService.asRelativePath(e),
          modelVersion: a
        })) ?? !1,
        g = this.persistentStorage().cppConfig;
      if ((!p || !g?.enableFilesyncDebounceSkipping) && (await this.debouncer.shouldDebounce(s))) return null;
      let f;
      try {
        f = await this.getPartialCppRequest({
          editor: t,
          uri: e,
          modelValue: o,
          modelVersion: a,
          position: n,
          source: l,
          shouldRelyOnFileSyncForFile: p
        });
      } catch (E) {
        return $B(`[Cpp] Bad Case: Error in getPartialCppRequest: ${E}`), null;
      }
      const v = onn.getOrCreateUniqueWorkspaceId(this._storageService);
      r.signal.addEventListener("abort", () => {
        h.cancelCpp(s);
      }, {
        once: !0
      }), this.lastStart !== void 0 && this._metricsService.distribution({
        stat: "cppclient.beforeStreamCpp",
        value: performance.now() - this.lastStart
      }), this.lastStartedRequestId = s;
      const b = this._cppTypeService.getRelevantSuggestions(i, this._workspaceContextService.asRelativePath(i.uri));
      b.suggestions.length > 0 && ($B("Recording event...."), this.cppEventLogger.recordLspSuggestionEvent(i, t.getId(), b.suggestions.map(E => E.label), s)), await h.streamCpp(Ai.wrap(new xji({
        ...f,
        modelName: this.getModelName(),
        diffHistoryKeys: [],
        contextItems: [],
        parameterHints: this._cppTypeService.getRelevantParameterHints(t),
        lspSuggestedItems: b,
        lspContexts: [],
        filesyncUpdates: [],
        workspaceId: v,
        timeSinceRequestStart: performance.now() + performance.timeOrigin - c.startOfCpp,
        timeAtRequestSend: Date.now(),
        codeResults: []
      }).toBinary()), {
        generateUuid: s,
        startOfCpp: c.startOfCpp
      });
      const y = this.streamCpp(r, h, s);
      return y == null ? ($B("[Cpp] Bad Case: cppStream is null or undefined"), null) : y[Symbol.asyncIterator]();
    }
    async runCpp({
      uri: e,
      editor: t,
      position: n,
      abortController: i,
      generationUUID: r,
      modelValue: s,
      modelVersion: o,
      context: a,
      source: c
    }) {
      this.fastPeriodicallyReloadCppConfig();
      const l = t.getModel();
      if (l === null) return $B("[Cpp] Bad Case: model is null"), {
        success: !1
      };
      const u = await this.getStream({
        uri: e,
        editor: t,
        position: n,
        model: l,
        abortController: i,
        generationUUID: r,
        modelValue: s,
        modelVersion: o,
        context: a,
        source: c
      });
      if (u === null) return {
        success: !1
      };
      const h = await this.extractModelInfoFromStream(u, i);
      return h === void 0 ? {
        success: !1
      } : this.handleStreamOutput({
        cppStream: u,
        modelInfo: h,
        model: l,
        editor: t,
        position: n,
        source: c,
        context: a,
        streamAbortController: i,
        generationUUID: r
      });
    }
    async extractModelInfoFromStream(e, t) {
      let n;
      for (;;) {
        const i = await e.next();
        if (i.done) {
          if (t.signal.aborted) return;
          Gti("[Cpp] Bad Case: stream ended before finding model info");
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
      modelInfo: e,
      cppStream: t,
      model: n,
      editor: i,
      position: r,
      source: s,
      context: o,
      streamAbortController: a,
      generationUUID: c
    }) {
      const l = e ? e.isMultidiffModel ?? !1 : !1,
        u = e ? e.isFusedCursorPredictionModel : this.usingFusedCursorPredictionModel(),
        h = n.getVersionId(),
        p = SDb(n);
      let g, f;
      if (!l) for (;;) {
        const H = await t.next();
        if (H.done) {
          if (a.signal.aborted) return {
            success: !1
          };
          f === void 0 && console.error("[Cpp] Bad Case: stream ended before finding range");
          break;
        }
        const B = H.value;
        if (B.case === "rangeToReplaceOneIndexed") {
          if (B.range.endLineNumberInclusive < B.range.startLineNumber) throw new Error("endLineNumberInclusive is less than startLineNumber");
          const G = new N6(B.range);
          f = new K3({
            startLineNumber: G.startLineNumber,
            startColumn: 1,
            endLineNumberInclusive: G.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(G.endLineNumberInclusive)
          }), g = n.getValueInRange({
            startLineNumber: G.startLineNumber,
            startColumn: 1,
            endLineNumber: G.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(G.endLineNumberInclusive)
          });
          break;
        }
      }
      const v = zn();
      this.activeNextActionId = v;
      let b,
        y,
        w = null,
        E = null,
        x;
      if (u && !l) {
        if (g === void 0 || f === void 0) return Gti("[Cpp] Bad Case 1: did not find rewriteRange from stream"), {
          success: !1
        };
        const H = Hsw(t, g, (r.lineNumber ?? 1) - f.startLineNumber),
          {
            firstChunk: B,
            fullText: G
          } = await H.text;
        b = B, x = G, w = H.fusedCursorPrediction;
      } else if (l) {
        const H = Wsw(t),
          B = await H.text;
        if (B === void 0) b = void 0;else if (y = B.bindingId, B.rewriteRange.endLineNumberInclusive < B.rewriteRange.startLineNumber) {
          if (B.rewriteRange.startLineNumber - B.rewriteRange.endLineNumberInclusive > 1) throw new Error("startLineNumber is greater than endLineNumberInclusive by more than 1");
          const G = B.rewriteRange.endLineNumberInclusive;
          f = new K3({
            startLineNumber: G,
            startColumn: 1,
            endLineNumberInclusive: G,
            endColumn: n.getLineMaxColumn(G)
          });
          const j = n.getValueInRange({
              startLineNumber: G,
              startColumn: 1,
              endLineNumber: G,
              endColumn: n.getLineMaxColumn(G)
            }),
            q = n.getEOL();
          b = j + q + B.text?.slice(1);
        } else if (B.rewriteRange.shouldRemoveLeadingEol === !0) {
          if (B.rewriteRange.startLineNumber === 1) b = B.text, b !== void 0 && b.startsWith(`
`) && (b = b.slice(1)), f = new K3({
            startLineNumber: B.rewriteRange.startLineNumber,
            startColumn: 1,
            endLineNumberInclusive: B.rewriteRange.endLineNumberInclusive,
            endColumn: n.getLineMaxColumn(B.rewriteRange.endLineNumberInclusive)
          });else {
            const G = B.rewriteRange.startLineNumber - 1,
              j = n.getValueInRange({
                startLineNumber: G,
                startColumn: 1,
                endLineNumber: G,
                endColumn: n.getLineMaxColumn(G)
              }),
              q = n.getEOL();
            B.text !== "" ? b = j + q + B.text?.slice(1) : b = j, f = new K3({
              startLineNumber: G,
              startColumn: 1,
              endLineNumberInclusive: B.rewriteRange.endLineNumberInclusive,
              endColumn: n.getLineMaxColumn(B.rewriteRange.endLineNumberInclusive)
            });
          }
        } else throw new Error("Multidiff edits always should have set shouldRemoveLeadingEol.");
        x = void 0, E = H.nextAction, this.collectRestStream(c, H.nextStream, e);
      } else {
        if (g === void 0 || f === void 0) return Gti("[Cpp] Bad Case 2: did not find rewriteRange from stream"), {
          success: !1
        };
        [b, x] = await Usw(t, g, (r.lineNumber ?? 1) - f.startLineNumber);
      }
      if (a.signal.aborted) return {
        success: !1
      };
      this.lastNonAbortedRequestId = c, this.cppEventLogger.recordCppTriggerEvent(n, c, new JGt({
        lineNumberOneIndexed: r.lineNumber,
        columnOneIndexed: r.column
      }), s);
      const A = n.getEOL();
      if (b === void 0 || f === void 0) return E !== null && (w = E.then(H => H?.action === "fusedCursorPrediction" ? H.fusedCursorPrediction : null)), w !== null ? await this.immediatelyShowNextCursorPrediction(w, v, i, n, r, s) : {
        success: !0
      };
      const M = await this._cppBadHeuristics.isValidCppCase({
        model: n,
        modelOutputText: b,
        startingRange: new K3(f),
        notebookInfo: this.getNotebookCellInfo(n, i, A),
        eol: A
      });
      if (!M.valid) return M.isInvalidBecauseNoOp ? (E !== null && (w = E.then(H => H?.action === "fusedCursorPrediction" ? H.fusedCursorPrediction : null)), w !== null ? await this.immediatelyShowNextCursorPrediction(w, v, i, n, r, s) : {
        success: !0
      }) : {
        success: !1
      };
      const D = H => {
        a.signal.aborted || this.cppEventLogger.recordFinishedCppGeneration(n, this.createRecoverableData({
          requestId: c,
          diffText: H,
          startingRange: f,
          selection: f
        }));
      };
      b = M.modelOutputText, w?.then(H => {
        this.uponFusedCursorPredictionReady(v, H);
      }), E?.then(H => {
        if (H != null) if (H.action === "fusedCursorPrediction") this.uponFusedCursorPredictionReady(v, H.fusedCursorPrediction);else if (H.action === "nextEdit") this.uponNextEditReady(v, n.uri, i, TC.Unknown, c);else {
          let B = H;
        }
      }), f.startLineNumber === 1 && f.startColumn === 1 && b.startsWith(A) && (b = b.slice(A.length)), A.includes("\r") && b.endsWith("\r") && (b = b.slice(0, -1));
      const L = this.suggestionsService.createUnseenSuggestion({
        model: p,
        diffText: b,
        startingRange: f,
        requestId: c,
        eol: A,
        modelVersionWhenInvoked: h,
        selection: f,
        source: s,
        suggestionTriggerTime: o.startOfCpp,
        nextActionId: x === void 0 ? v : void 0,
        bindingId: y
      });
      if (L === void 0) return {
        success: !1
      };
      this.streams.find(H => H.generationUUID === c)?.permitSelection && (L.ignoreFocusCheck = !0), this._metricsService.distribution({
        stat: "cppclient.immediatelyFire",
        value: performance.now() - o.startOfCpp
      });
      let F;
      return this.lastStartedRequestId !== c || this.getCurrentSuggestion() !== void 0 || n.getVersionId() !== h || this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.isShowingImportSuggestion() ? (F = !0, this.suggestionsCache.addSuggestion({
        ...L,
        abortController: a
      }, n, i)) : (this.logCppTime(L), F = this.displayCppSuggestion(i, n, L)), x !== void 0 && F && !a.signal.aborted ? x.then(H => {
        a.signal.aborted || (D(H), this.generateChunkedStreamingFollowupSuggestion(i, H, n, L, r, A, v), this.streams = this.streams.filter(B => B.generationUUID !== c));
      }) : x === void 0 && (D(b), l || (this.streams = this.streams.filter(H => H.generationUUID !== c))), {
        success: F
      };
    }
    async wrapStream(e, t) {
      const n = await e;
      if (n === null) return null;
      const i = [];
      let r = !1;
      (async () => {
        try {
          for (i.push({
            case: "modelInfo",
            modelInfo: t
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
    async uponNextEditReady(e, t, n, i, r) {
      this.previousNextActions.set(e, {
        action: "nextEdit"
      }), this.fireCppSuggestionFromTrigger(t, n, i, void 0, r);
    }
    async collectRestStream(e, t, n) {
      this.multidiffRestStreams.set(e, this.wrapStream(t, n));
    }
    async immediatelyShowNextCursorPrediction(e, t, n, i, r, s) {
      const o = await e;
      if (t !== this.activeNextActionId) return {
        success: !1
      };
      if (o !== null) {
        $B("immediatelyShowNextCursorPrediction", t, this.activeNextActionId, "not null");
        const a = !0;
        a && this.lastCursorMovementWasCursorPrediction ? $B("[CPP] Suppressing cursor prediction because the last cursor movement was a cursor prediction") : a && this.isFusedCursorPredictionTooCloseToPreviouslyAcceptedSuggestion(o) ? $B(`[CPP] Suppressing cursor prediction because it is too close to a previously accepted suggestion (previous: ${JSON.stringify(this.cursorPredictionsAcceptedSinceLastEdit)})`) : a && this.cursorPredictorWouldTabInsteadOfAccepting() ? $B("[CPP] Suppressing cursor prediction because pressing Tab would not accept it") : ($B("[CPP] Showing cursor prediction immediately because the edit suggestion was suppressed"), s !== TC.CursorPrediction ? await this.displayFusedCursorPrediction({
          editor: n,
          model: i,
          oldText: "",
          newText: "",
          fusedCursorPrediction: o
        }) : $B("[CPP] Not displaying fused NCP because the source was cursor prediction"));
      }
      return {
        success: !0
      };
    }
    isFusedCursorPredictionTooCloseToCursor(e, t) {
      return Math.abs(e.lineNumberOneIndexed - t.lineNumber) < 5;
    }
    isFusedCursorPredictionTooCloseToPreviouslyAcceptedSuggestion(e) {
      return this.cursorPredictionsAcceptedSinceLastEdit.some(t => Math.abs(t.position.lineNumber - e.lineNumberOneIndexed) < 5 && t.uri.path.includes(e.relativePath));
    }
    generateChunkedStreamingFollowupSuggestion(e, t, n, i, r, s, o) {
      const a = wDb(n, {
        range: Lsw(i.range),
        text: i.replaceText
      });
      let c = i.startingSuggestionRange;
      const l = () => {
          if (c.endLineNumberInclusive >= a.getLineCount() && r.lineNumber === c.endLineNumberInclusive) {
            const h = a.getLineCount(),
              p = a.getValueInRange({
                startLineNumber: h,
                startColumn: 1,
                endLineNumber: h + 1,
                endColumn: 1
              });
            return new K3({
              ...c,
              endLineNumberInclusive: h,
              endColumn: p.length
            });
          }
          return c;
        },
        u = this.getCurrentSuggestion();
      if (u === void 0 && this.lastAcceptedSuggestionDetails?.requestId === i.requestId && this.lastAcceptedSuggestionDetails?.modelVersion === n.getVersionId() && this.lastAcceptedSuggestionDetails?.modelId === n.id) {
        c = l();
        const h = this.suggestionsService.createUnseenSuggestion({
          model: a,
          diffText: t,
          startingRange: c,
          eol: s,
          requestId: i.requestId,
          selection: i.selection,
          source: i.source,
          modelVersionWhenInvoked: i.modelVersionWhenInvoked,
          suggestionTriggerTime: i.suggestionTriggerTime,
          nextActionId: o,
          bindingId: i.bindingId
        });
        if (h === void 0) return;
        i.ignoreFocusCheck && (h.ignoreFocusCheck = !0), this.displayCppSuggestion(e, n, h);
      } else if (u?.uniqueId !== i.uniqueId) {
        if (this.suggestionsCache.getMatchingSuggestion(i.uniqueId) !== void 0) {
          const p = this.suggestionsService.createUnseenSuggestion({
            model: n,
            diffText: t,
            source: i.source,
            eol: s,
            requestId: i.requestId,
            selection: i.selection,
            startingRange: c,
            modelVersionWhenInvoked: i.modelVersionWhenInvoked,
            suggestionTriggerTime: i.suggestionTriggerTime,
            nextActionId: o,
            bindingId: i.bindingId
          });
          if (p === void 0) {
            o !== void 0 && this.previousNextActions.has(o) && this.displayNextActionIfAvailable(e, n, {
              nextActionId: o,
              originalText: i.replaceText ?? "",
              replaceText: t ?? "",
              requestId: i.requestId
            });
            return;
          }
          i.ignoreFocusCheck && (p.ignoreFocusCheck = !0), this.suggestionsCache.replaceSuggestionOnChunkedFollowup(i.uniqueId, p);
        } else return;
      } else {
        c = l();
        const h = this.suggestionsService.createUnseenSuggestion({
          model: a,
          diffText: t,
          startingRange: c,
          eol: s,
          requestId: i.requestId,
          selection: i.selection,
          source: i.source,
          modelVersionWhenInvoked: i.modelVersionWhenInvoked,
          suggestionTriggerTime: i.suggestionTriggerTime,
          nextActionId: o,
          bindingId: i.bindingId
        });
        if (h === void 0) {
          this.createOrUpdateSuggestionState({
            nextActionId: o
          });
          return;
        }
        i.ignoreFocusCheck && (h.ignoreFocusCheck = !0), this.followupSuggestions.addSuggestion(h), this.createOrUpdateSuggestionState({
          onAcceptDisplayId: h.uniqueId
        });
      }
    }
    getCurrentReplaceText(e) {
      const t = this.getCurrentSuggestion();
      if (t === void 0) return;
      const n = Cnt(e, t);
      return n === null ? void 0 : e.getValueInRange({
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumber,
        endColumn: n.endColumn
      });
    }
    fireApplyCppEditsAsync(e, t, n, i, r) {
      const s = n.map(o => {
        const a = i.getValueInRange(o.range),
          c = i.getLineContent(o.range.startLineNumber);
        let l;
        if (o.range.startLineNumber === o.range.endLineNumber) {
          const u = c.substring(0, o.range.startColumn - 1),
            h = c.substring(o.range.endColumn - 1),
            p = o.text;
          l = (u + p + h).split(`
`)[0];
        } else {
          const u = c.substring(0, o.range.startColumn - 1),
            p = o.text.split(`
`)[0];
          l = u + p;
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
          old_line: c,
          new_line: l
        };
      });
      queueMicrotask(() => {
        this.executeAfterTabFileEditHook(t, i, s);
      }), queueMicrotask(() => {
        const o = n.map(a => {
          const c = i.getOffsetAt({
            lineNumber: a.range.startLineNumber,
            column: a.range.startColumn
          });
          let l = 0;
          return (a.range.startLineNumber !== a.range.endLineNumber || a.range.startColumn !== a.range.endColumn) && (l = i.getOffsetAt({
            lineNumber: a.range.endLineNumber,
            column: a.range.endColumn
          }) - c), {
            ...a,
            rangeOffset: c,
            rangeLength: l
          };
        });
        this.cppEventLogger.fireApplyCppEdits({
          uri: e,
          requestId: t,
          edits: o,
          source: a4.TAB,
          cppSource: r
        });
      });
    }
    updateVisibleSuggestionText(e, t, n, i, r, s, o) {
      let a = n.startLineNumber,
        c = 1,
        l = [];
      for (const h of t) {
        const p = h.value.split(s),
          g = a + p.length - 1,
          f = p.length > 1 ? p[p.length - 1].length + 1 : c + h.value.length;
        h.added === !0 ? l.push({
          range: new _t(a, c, a, c),
          text: h.value
        }) : h.removed === !0 && l.push({
          range: new _t(a, c, g, f),
          text: ""
        }), h.added !== !0 && (c = f, a = g);
      }
      const u = x5a(l, i);
      if (this.fireApplyCppEditsAsync(i.uri, o.requestId, l, i, o.source), i.pushEditOperations([], l, () => null, r), i.pushStackElement(), l.every(h => h.range.endLineNumber === h.range.startLineNumber && h.range.endColumn === h.range.startColumn)) {
        if (u.range.startLineNumber === u.range.endLineNumber && !u.text.includes(`
`)) e.setPosition(new Yn(u.range.startLineNumber, u.range.startColumn + u.text.length));else if (l.length === 1) {
          const h = e.getPosition();
          if (h === null) return;
          const p = _t.fromPositions(h, new Yn(u.range.startLineNumber, u.range.startColumn));
          if (i.getValueInRange(p).trim().length === 0) {
            const g = usw(u);
            e.setPosition(g);
          }
        }
      }
    }
    getStreamingSuggestionRange(e, t, n) {
      const i = e.split(n);
      return {
        startLineNumber: t.startLineNumber,
        startColumn: t.startColumn,
        endLineNumber: t.startLineNumber + i.length + 1,
        endColumn: i[i.length - 1].length
      };
    }
    createOrUpdateStreamingBackgroundDecoration(e, t, n) {
      const i = e.getEOL(),
        r = this.getStreamingSuggestionRange(n.replaceText, t, i);
      return e.deltaDecorations([], [{
        range: r,
        options: {
          description: "cpp suggestion streaming indicator",
          className: G5a,
          stickiness: 1
        }
      }])[0];
    }
    clearAllGreenHighlights(e) {
      this.decIdsThatAreNotInReactiveStorage.green.length > 0 && (this.decIdsThatAreNotInReactiveStorage.green = e.deltaDecorations(this.decIdsThatAreNotInReactiveStorage.green, []));
    }
    getSuggestionDecorationOptions(e, t) {
      let n;
      return n = {
        description: "cpp suggestion",
        className: t && this.persistentStorage().cppConfig?.isGhostText !== !0 ? VGm : "<NO_CLASS_DEFINED_CPP>",
        stickiness: 0
      }, {
        range: {
          startLineNumber: e.startLineNumber,
          startColumn: e.startColumn,
          endLineNumber: e.endLineNumberInclusive,
          endColumn: e.endColumn
        },
        options: n
      };
    }
    hideCursorHighlight() {
      D0r("", "cppCursorHighlightClassName");
    }
    createSuggestionDecoration(e, t, n) {
      return e.deltaDecorations([], [this.getSuggestionDecorationOptions(t, n)])[0];
    }
    removeStreamingBackgroundDecoration(e, t) {
      e.deltaDecorations([t], []);
    }
    updateSuggestionStateHalfSilently(e) {
      if (this.suggestion.value !== void 0) return this.createOrUpdateSuggestionStateHalfSilently(e);
    }
    createOrUpdateSuggestionStateHalfSilently(e) {
      this.suggestion.change({
        ...(this.suggestion.value ?? {}),
        ...e
      });
    }
    updateSuggestionState(e) {
      if (this.suggestion.value !== void 0) return this.createOrUpdateSuggestionState(e);
    }
    createOrUpdateSuggestionState(e) {
      this.suggestion.change({
        ...(this.suggestion.value ?? {}),
        ...e
      });
    }
    textEqualsCurrentRange(e, t, n) {
      return e.getValueInRange({
        startLineNumber: n.startLineNumber,
        startColumn: n.startColumn,
        endLineNumber: n.endLineNumberInclusive,
        endColumn: n.endColumn
      }) === t;
    }
    createRecoverableData({
      requestId: e,
      diffText: t,
      startingRange: n,
      selection: i
    }) {
      return {
        requestId: e,
        suggestionText: t,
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
    displayCppSuggestion(e, t, n) {
      if (this.textEqualsCurrentRange(t, n.replaceText, n.range)) return $B("[Cpp] Bad Case: Suggestion text matches current text"), !1;
      const i = this.getCurrentSuggestion();
      if (i !== void 0 && i.source !== TC.CursorPrediction && n.source === TC.CursorPrediction) return !1;
      i !== void 0 && this.clearSuggestions(), n.source !== TC.CursorPrediction && this._cursorPredictionService.clearCursorPrediction({
        registerReject: !1
      });
      const r = t.getLineMaxColumn(n.startingSuggestionRange.endLineNumberInclusive),
        s = {
          ...n.startingSuggestionRange,
          endColumn: r
        },
        o = this.createSuggestionDecoration(t, s, !0),
        a = {
          ...n,
          decorationId: o
        };
      this.createOrUpdateSuggestionState(a);
      const c = this.getCurrentSuggestion(),
        l = n.startingSuggestionRange,
        u = this.createRecoverableData({
          requestId: n.requestId,
          diffText: n.diffText,
          startingRange: l,
          selection: n.selection
        });
      return c ? this.cppEventLogger.recordCppSuggestionEvent(t, c, u) : this.cppEventLogger.recordCppSuggestionEvent(t, a, u), this.lastShownRequestId = u.requestId, this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.showCorrectUI(e), this.abortAllCppRequests(n.requestId), !0;
    }
    getCurrentSuggestion() {
      return this.suggestion.value;
    }
    updateSuggestionGreenHighlights(e, t, n, i = !0) {
      const r = Cnt(e, t);
      if (r === null || n.every(c => c.added === !0 || !c.added && !c.removed)) return;
      const {
        greenRanges: o
      } = rNp(n, r, "post-change");
      this.getCurrentSuggestion() && (this.updateSuggestionStateHalfSilently({
        greens: o
      }), this.persistentStorage().cppAutoImportEnabled && this._importPredictionService.handleNewGreens(e, o), i && (this.didShowGreenHighlights = !0, this.decIdsThatAreNotInReactiveStorage.green = e.deltaDecorations(this.decIdsThatAreNotInReactiveStorage.green, o.map(c => ({
        range: {
          startLineNumber: c.startLineNumber,
          startColumn: c.startColumn,
          endLineNumber: c.endLineNumber,
          endColumn: c.endColumn
        },
        options: {
          description: "green",
          className: MGm,
          stickiness: 1
        }
      }))), this._aiAssertService.assert(this.decIdsThatAreNotInReactiveStorage.green.length < 50, "Too many green decorations from cpp")));
    }
    makeEditsForNextWordAccept({
      model: e,
      suggestion: t,
      editor: n,
      changes: i
    }) {
      const r = n.getPosition();
      if (r === null) return {
        type: CF.NotAccepted
      };
      const s = t.decorationId,
        o = e.getDecorationRange(s);
      if (o === null) return {
        type: CF.NotAccepted
      };
      const a = this._languageConfigurationService.getLanguageConfiguration(e.getLanguageId()),
        c = ksw(i, r, o.getStartPosition(), a);
      if (c.type === CF.NotAccepted) return {
        type: CF.NotAccepted
      };
      {
        if (c.edit.text === e.getValueInRange(c.edit.range)) return {
          type: CF.NotAccepted
        };
        const l = e.getValueInRange(_t.fromPositions(o.getStartPosition(), c.edit.range.getStartPosition())),
          u = e.getValueInRange(_t.fromPositions(c.edit.range.getEndPosition(), o.getEndPosition()));
        if (l + c.edit.text + u === t.replaceText) return {
          type: CF.AcceptedAll
        };
        {
          const p = e.pushEditOperations([Ja.fromPositions(r, r)], [c.edit], g => {
            const f = g[0].range.getEndPosition();
            return [Ja.fromPositions(f, f)];
          });
          return this.editsCacheForWordAccepts.addEdit(c.edit), p && n.setPosition(p[0].getSelectionStart()), c;
        }
      }
    }