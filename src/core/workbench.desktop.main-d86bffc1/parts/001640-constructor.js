constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A) {
          super(), this.textModelService = e, this.instantiationService = t, this.reactiveStorageService = n, this.undoRedoService = i, this.editorService = r, this.uriIdentityService = s, this.telemetryService = o, this.cppEventLogger = a, this.codeEditorService = c, this.textFileService = l, this.storageService = u, this.workspaceContextService = h, this.composerEventService = p, this.aiService = g, this.cmdKStateService = f, this.analyticsService = v, this.composerDataService = b, this.experimentService = y, this.pathService = w, this.notebookService = E, this.modelService = x, this.environmentService = A, this.inlineDiffs = this._register(new vv([])), this.diffHandlers = new Map(), this._inlineDiffCache = new ug(5), this._persistedDiffIds = new Set(), this._parkedStoredDiffs = new Map(), this._parkedRestoresInFlight = new Map(), this._parkInlineDiffs = !1, this._usePendingDiffSingleShotRestore = !1, this._onDidChangeParkedDiffs = this._register(new be()), this.onDidChangeParkedDiffs = this._onDidChangeParkedDiffs.event, this._dirtyDiffIds = new Set(), this._onDidChangeDiffInfos = this._register(new be()), this.onDidChangeDiffInfos = this._onDidChangeDiffInfos.event, this._onDidAcceptDiff = this._register(new be()), this.onDidAcceptDiff = this._onDidAcceptDiff.event, this._onDidRejectDiff = this._register(new be()), this.onDidRejectDiff = this._onDidRejectDiff.event, this._onDidAddDiff = this._register(new be()), this.onDidAddDiff = this._onDidAddDiff.event, this._onDidRemoveDiff = this._register(new be()), this.onDidRemoveDiff = this._onDidRemoveDiff.event, this._onDidAddDiffFromUndoRedo = this._register(new be()), this.onDidAddDiffFromUndoRedo = this._onDidAddDiffFromUndoRedo.event, this._onDidRemoveDiffFromUndoRedo = this._register(new be()), this.onDidRemoveDiffFromUndoRedo = this._onDidRemoveDiffFromUndoRedo.event, this._onDidAcceptPartialDiff = this._register(new be()), this.onDidAcceptPartialDiff = this._onDidAcceptPartialDiff.event, this._onDidRejectPartialDiff = this._register(new be()), this.onDidRejectPartialDiff = this._onDidRejectPartialDiff.event, this._onDidApplyDiffEdits = this._register(new be()), this.onDidApplyDiffEdits = this._onDidApplyDiffEdits.event, this._onDidComputeDiff = this._register(new be()), this.onDidComputeDiff = this._onDidComputeDiff.event, this._onDidSuppressVisibleInlineDiff = this._register(new be()), this.onDidSuppressVisibleInlineDiff = this._onDidSuppressVisibleInlineDiff.event, this._userPlansDir = Loe(this.pathService.userHome({
            preferLocal: !0
          }));
          for (const M of tqt.registeredActions) M(this.reactiveStorageService);
          this.storageService.cursorDiskKVClearPrefix(ySo).catch(M => console.error("[inlineDiff] Error clearing undo/redo data:", M)), this._register(this.storageService.cursorDiskKVOnShouldSave(async M => {
            await this.persistInlineDiffs();
          })), this.loadInlineDiffs().catch(M => {
            console.error("[inlineDiff] Error loading inline diffs:", M);
          }), this._register(this.composerEventService.onToRemoveDiffs(async M => {
            const D = this.diffInfos.filter(L => L.uri.toString() === M.uri.toString());
            for (const L of D) this.remove(L.diffId);
            for (const L of this._parkedStoredDiffs.values()) if (Sl.isEqual(Ae.revive(L.uri), M.uri)) {
              this.discardParkedDiff(L.diffId);
              break;
            }
          }));
        }
        get diffInfos() {
          return Array.from(this.diffHandlers.values()).map(e => ({
            uri: e.inlineDiff.uri,
            diffId: e.id,
            composerMetadata: e.composerMetadata
          }));
        }
        static registerAction(e) {
          this.registeredActions.push(e);
        }
        recordCancelEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            requestId: e.requestId,
            promptBarId: e.promptBarId,
            eventType: {
              case: "interruptGeneration",
              value: {}
            }
          });
        }
        recordDiffComputation(e, t, n, i) {
          !Number.isFinite(e) || e < 0 || this._onDidComputeDiff.fire({
            durationMs: e,
            lineCount: t,
            isFinal: n,
            trigger: i
          });
        }
        recordAcceptEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            requestId: e.requestId,
            promptBarId: e.promptBarId,
            eventType: {
              case: "acceptAll",
              value: {}
            }
          });
        }
        recordRejectEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            requestId: e.requestId,
            promptBarId: e.promptBarId,
            eventType: {
              case: "rejectAll",
              value: {
                ...(e.actorRequestId !== void 0 ? {
                  actorRequestId: e.actorRequestId
                } : {}),
                ...(e.silent !== void 0 ? {
                  silent: e.silent
                } : {})
              }
            }
          });
        }
        recordAfterRejectEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            requestId: e.requestId,
            promptBarId: e.promptBarId,
            eventType: {
              case: "afterReject",
              value: {}
            }
          });
        }
        recordPartialAcceptEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            requestId: e.requestId,
            promptBarId: e.promptBarId,
            eventType: {
              case: "acceptPartialDiff",
              value: {
                greenRange: e.greenRange,
                redLines: e.redLines,
                greenLines: e.greenLines
              }
            }
          });
        }
        recordPartialRejectEvent(e) {
          this.cppEventLogger.recordCmdKEvent(e.model, {
            promptBarId: e.promptBarId,
            requestId: e.requestId,
            eventType: {
              case: "rejectPartialDiff",
              value: {
                greenRange: e.greenRange,
                redLines: e.redLines,
                greenLines: e.greenLines
              }
            }
          });
        }
        async reportEditFate(e, t, n) {}
        fireApplyDiffEdits(e) {
          this._onDidApplyDiffEdits.fire(e);
        }
        getInlineDiffDiskWorkspaceStorageKey() {
          return `inlineDiffs-${this.workspaceContextService.getWorkspace()?.id || "default"}`;
        }
        getInlineDiffStorageKeyPrefix() {
          return `inlineDiff:${this.workspaceContextService.getWorkspace()?.id || "default"}:`;
        }
        getInlineDiffStorageKey(e) {
          return `${this.getInlineDiffStorageKeyPrefix()}${e}`;
        }
        updateInlineDiff(e) {
          this.inlineDiffs.change([...this.inlineDiffs.value.filter(t => t.id !== e.id), e]), e.composerMetadata !== void 0 && this._dirtyDiffIds.add(e.id);
        }
        removeInlineDiff(e) {
          const t = this.inlineDiffs.value.filter(n => n.id !== e);
          t.length !== this.inlineDiffs.value.length && this.inlineDiffs.change(t);
        }
        updateInlineDiffProperty(e, t, n) {
          const i = this.inlineDiffs.value,
            r = i.findIndex(s => s.id === e);
          if (r >= 0) {
            const s = [...i];
            s[r] = {
              ...s[r],
              [t]: n
            }, this.inlineDiffs.change(s), s[r].composerMetadata !== void 0 && this._dirtyDiffIds.add(e);
          }
        }
        async persistInlineDiffs() {
          try {
            const e = this.inlineDiffs.value.filter(t => t.composerMetadata !== void 0 && this._dirtyDiffIds.has(t.id));
            if (e.length === 0) return;
            await Promise.allSettled(e.map(async t => {
              if (this._parkInlineDiffs && !this._dirtyDiffIds.has(t.id)) return;
              const n = {
                diffId: t.id,
                uri: t.uri,
                originalTextLines: t.originalTextLines,
                generationUUID: t.generationUUID,
                composerMetadata: t.composerMetadata,
                cellId: t.cellId,
                hideDecorations: t.hideDecorations,
                ...(this._parkInlineDiffs ? {
                  persistedAt: Date.now()
                } : {})
              };
              await this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(t.id), JSON.stringify(n)), this._dirtyDiffIds.delete(t.id), this._persistedDiffIds.add(t.id);
            }));
          } catch (e) {
            console.error("[inlineDiff] Error persisting inline diffs:", e);
          }
        }
        async loadInlineDiffs() {
          try {
            let e = [];
            const t = await this.storageService.cursorDiskKVGetPrefix(this.getInlineDiffStorageKeyPrefix());
            if (t.length > 0) {
              for (const [, s] of t) try {
                const o = JSON.parse(s);
                e.push(o);
              } catch (o) {
                console.error("[inlineDiff] Error parsing stored diff:", o);
              }
              console.log(`[inlineDiff] Loaded ${e.length} diffs from per-key storage`);
            } else {
              const s = await this.storageService.cursorDiskKVGet(this.getInlineDiffDiskWorkspaceStorageKey());
              if (s) {
                const o = JSON.parse(s);
                Array.isArray(o) && (e = o, console.log(`[inlineDiff] Migrating ${e.length} diffs from legacy single-blob format`), await Promise.allSettled(e.map(async a => {
                  await this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(a.diffId), JSON.stringify(a));
                })), await this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffDiskWorkspaceStorageKey()), console.log("[inlineDiff] Migration complete, deleted legacy storage key"));
              }
            }
            if (e.length === 0) return;
            const n = this.environmentService.remoteAuthority,
              i = n?.startsWith("ssh-remote+") === !0 || n?.includes("@ssh-remote+") === !0;
            if (this._usePendingDiffSingleShotRestore = i, this._parkInlineDiffs = this.experimentService.checkFeatureGate("park_inline_diffs", {
              disableExposureLog: !1
            }), !this._parkInlineDiffs) {
              await this.restoreAllStoredDiffsEagerly(e), this.autoAcceptStalePlanFileDiffs();
              return;
            }
            if (e = await this.pruneStoredDiffs(e), e.length === 0) return;
            for (const s of e) this._persistedDiffIds.add(s.diffId);
            const r = new Set();
            for (const s of e) {
              const o = Ae.revive(s.uri);
              r.has(o.toString()) || (r.add(o.toString()), this.modelService.getModel(o) !== null || jq(o, this._userPlansDir) ? !(await this.restoreStoredDiff(s)) && !jq(o, this._userPlansDir) && this._persistedDiffIds.has(s.diffId) && this.getHandlerByDiffId(s.diffId) === void 0 && this._parkedStoredDiffs.set(o.toString(), s) : this._parkedStoredDiffs.set(o.toString(), s));
            }
            this._parkedStoredDiffs.size > 0 && this._onDidChangeParkedDiffs.fire(), this.autoAcceptStalePlanFileDiffs();
          } catch (e) {
            console.error("[inlineDiff] Error loading inline diffs from storage:", e);
          }
        }
        async restoreAllStoredDiffsEagerly(e) {
          const t = this._usePendingDiffSingleShotRestore;
          this._persistedDiffIds = new Set(e.map(s => s.diffId));
          const n = new Set(),
            i = [],
            r = [];
          await Promise.allSettled(e.map(async s => {
            const o = Ae.revive(s.uri);
            n.has(o.toString()) || (n.add(o.toString()), !t && !this.textFileService.isDirty(o) && r.push(o), i.push([s, await this.textModelService.createModelReference(o, !0)]));
          }));
          for (const [s, o] of i) {
            let a;
            try {
              if (this.getHandlerByDiffId(s.diffId)) {
                o.dispose();
                continue;
              }
              const {
                  uri: c,
                  originalTextLines: l,
                  generationUUID: u,
                  composerMetadata: h,
                  cellId: p,
                  hideDecorations: g
                } = s,
                f = Ae.revive(c);
              let v,
                b = [];
              try {
                const x = o.object.textEditorModel;
                if (b = x.getLinesContent(), nh(b, l)) {
                  this._persistedDiffIds.delete(s.diffId), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(s.diffId)).catch(M => {
                    console.error("[inlineDiff] Error deleting storage key for stale diff:", M);
                  }), o.dispose();
                  continue;
                }
                !t && !g && x.setValue(l.join(x.getEOL())), v = {
                  startLineNumber: 1,
                  endLineNumberExclusive: (t || g ? b.length : x.getLineCount()) + 1
                };
              } catch {
                console.log("[inlineDiff] File no longer exists, skipping diff restoration:", f.toString()), o.dispose();
                continue;
              }
              const y = h.codeblockId !== void 0 || h.toolCallId !== void 0,
                w = h.composerId !== void 0 && y && h.composerGenerationID !== void 0,
                E = {
                  id: s.diffId,
                  uri: f,
                  generationUUID: u,
                  currentRange: v,
                  originalTextLines: l,
                  prompt: "",
                  attachedToPromptBar: !1,
                  source: Lte,
                  createdAt: Date.now(),
                  hideDeletionViewZones: g ?? !1,
                  hideDecorations: g,
                  composerMetadata: w ? {
                    composerId: h.composerId,
                    codeblockId: h.codeblockId,
                    toolCallId: h.toolCallId,
                    composerGenerationID: h.composerGenerationID
                  } : void 0,
                  cellId: p
                };
              t || g ? (o.dispose(), a = await this.addDecorationsOnlyDiff({
                ...E,
                newTextLines: b
              }, !0)) : (a = this.addActiveDiff(E, o), this.addLinesToDiff(a.id, b), this.finishDiffSuccess(a.id)), this._dirtyDiffIds.delete(a.id), console.log(`[inlineDiff] Restored diff ${a.id} for ${f.toString()}`);
            } catch (c) {
              console.error("[inlineDiff] Error loading individual diff:", c), !a && !this.diffHandlers.has(s.diffId) && o.dispose();
            }
          }
          t || (await Promise.allSettled(r.map(async s => {
            this.textFileService.isDirty(s) && (await this.textFileService.save(s, {
              reason: 1,
              skipSaveParticipants: !0,
              force: !0,
              ignoreModifiedSince: !0
            }));
          })));
        }
        async pruneStoredDiffs(e) {
          const t = [];
          for (const o of e) o.persistedAt === void 0 && (o.persistedAt = 0, t.push(o));
          const n = [...e].sort((o, a) => a.persistedAt - o.persistedAt),
            i = n.slice(0, bSo),
            r = n.slice(bSo),
            s = new Set(i);
          return await Promise.allSettled([...t.filter(o => s.has(o)).map(o => this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(o.diffId), JSON.stringify(o))), ...r.map(o => this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(o.diffId)))]), i;
        }
        async restoreStoredDiff(e) {
          if (this.getHandlerByDiffId(e.diffId)) return !1;
          const {
              uri: t,
              originalTextLines: n,
              generationUUID: i,
              composerMetadata: r,
              cellId: s,
              hideDecorations: o
            } = e,
            a = Ae.revive(t);
          let c;
          try {
            c = await this.textModelService.createModelReference(a, !0);
          } catch {
            return !1;
          }
          const l = this._usePendingDiffSingleShotRestore,
            u = !l && !this.textFileService.isDirty(a);
          let h;
          const p = () => {
            h !== void 0 && !h.isDisposed() && this.getHandlerByDiffId(e.diffId) === void 0 && h.setValue(g.join(h.getEOL()));
          };
          let g = [];
          try {
            let f;
            try {
              const E = c.object.textEditorModel;
              if (g = E.getLinesContent(), nh(g, n)) return this._persistedDiffIds.delete(e.diffId), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(e.diffId)).catch(Vr), c.dispose(), !1;
              if (this.diffInfos.some(A => A.uri.toString() === E.uri.toString())) return c.dispose(), !1;
              !l && !o && (h = E, E.setValue(n.join(E.getEOL()))), f = {
                startLineNumber: 1,
                endLineNumberExclusive: (l || o ? g.length : E.getLineCount()) + 1
              };
            } catch {
              return p(), c.dispose(), !1;
            }
            const v = r.codeblockId !== void 0 || r.toolCallId !== void 0,
              b = r.composerId !== void 0 && v && r.composerGenerationID !== void 0,
              y = {
                id: e.diffId,
                uri: a,
                generationUUID: i,
                currentRange: f,
                originalTextLines: n,
                prompt: "",
                attachedToPromptBar: !1,
                source: Lte,
                createdAt: Date.now(),
                hideDeletionViewZones: o ?? !1,
                hideDecorations: o,
                composerMetadata: b ? {
                  composerId: r.composerId,
                  codeblockId: r.codeblockId,
                  toolCallId: r.toolCallId,
                  composerGenerationID: r.composerGenerationID
                } : void 0,
                cellId: s
              };
            let w;
            if (l || o) {
              c.dispose();
              const E = await this.addDecorationsOnlyDiff({
                ...y,
                newTextLines: g
              }, !0, !0);
              if (E === void 0) return !1;
              w = E;
            } else w = this.addActiveDiff(y, c), this.addLinesToDiff(w.id, g), this.finishDiffSuccess(w.id);
            return this._dirtyDiffIds.delete(w.id), !l && u && this.textFileService.isDirty(a) && (await this.textFileService.save(a, {
              reason: 1,
              skipSaveParticipants: !0,
              force: !0,
              ignoreModifiedSince: !0
            })), !0;
          } catch (f) {
            return p(), this.diffHandlers.has(e.diffId) || c.dispose(), Vr(f), !1;
          }
        }
        autoAcceptStalePlanFileDiffs() {
          const e = this.inlineDiffs.value.filter(t => jq(t.uri, this._userPlansDir));
          for (const t of e) console.log(`[inlineDiff] Auto-accepting stale plan file diff: ${t.uri.toString()}`), this.acceptDiff(t.id);
        }
        getHandlerByDiffId(e) {
          return this.diffHandlers.get(e);
        }
        notifySuppressedDiffVisible(e) {
          const t = this.diffHandlers.get(e);
          !t || !t.markSuppressionNotificationReported() || this._onDidSuppressVisibleInlineDiff.fire({
            diffId: e,
            uri: t.inlineDiff.uri
          });
        }
        getParkedDiffs() {
          return [...this._parkedStoredDiffs.values()].map(e => ({
            diffId: e.diffId,
            uri: Ae.revive(e.uri),
            composerId: e.composerMetadata.composerId,
            toolCallId: e.composerMetadata.toolCallId,
            generationUUID: e.generationUUID,
            originalTextLines: e.originalTextLines
          }));
        }
        async restoreParkedDiff(e) {
          const t = this._parkedRestoresInFlight.get(e);
          if (t !== void 0) return t;
          let n;
          for (const [o, a] of this._parkedStoredDiffs) if (a.diffId === e) {
            n = [o, a];
            break;
          }
          if (n === void 0) return this.getHandlerByDiffId(e) !== void 0;
          const [i, r] = n;
          if (this.diffInfos.some(o => o.uri.toString() === i)) return !1;
          const s = this.restoreStoredDiff(r).then(o => {
            if (this._parkedStoredDiffs.get(i) !== r) return this.getHandlerByDiffId(e) !== void 0 && this.remove(e), this._dirtyDiffIds.delete(e), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(e)).catch(Vr), !1;
            const a = o || this.getHandlerByDiffId(e) !== void 0;
            return (a || !this._persistedDiffIds.has(e)) && (this._parkedStoredDiffs.delete(i), this._onDidChangeParkedDiffs.fire()), a;
          }).finally(() => {
            this._parkedRestoresInFlight.delete(e);
          });
          return this._parkedRestoresInFlight.set(e, s), s;
        }
        discardParkedDiff(e) {
          for (const [t, n] of this._parkedStoredDiffs) if (n.diffId === e) {
            this._parkedStoredDiffs.delete(t), this._persistedDiffIds.delete(e), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(e)).catch(Vr), this._onDidChangeParkedDiffs.fire();
            return;
          }
        }
        revealDiff(e) {
          const t = this.diffHandlers.get(e);
          if (!t) return;
          const n = this.editorService.activeEditorPane;
          if (n === void 0) return;
          const i = n.getControl();
          i !== void 0 && Wp(i) && this.uriIdentityService.extUri.isEqual(i.getModel()?.uri, t.inlineDiff.uri) && i.revealRangeInCenter({
            startLineNumber: t.inlineDiff.currentRange.startLineNumber,
            startColumn: 1,
            endLineNumber: t.inlineDiff.currentRange.endLineNumberExclusive,
            endColumn: 1
          });
        }
        _remove(e) {
          const t = this.cmdKStateService.getPromptBarByDiffId(e.id);
          t && this.cmdKStateService.updatePromptBar(t.id, "diffId", void 0);
          const n = e.id,
            i = e.inlineDiff.uri,
            r = e.composerMetadata;
          this.diffHandlers.delete(n), e.remove(), this.removeInlineDiff(n), this._dirtyDiffIds.delete(n), this._persistedDiffIds.has(n) && (this._persistedDiffIds.delete(n), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(n)).catch(s => {
            console.error("[inlineDiff] Error deleting storage key for diff:", s);
          })), this._onDidRemoveDiff.fire({
            diffInfo: {
              uri: i,
              diffId: n,
              composerMetadata: r
            }
          }), this._onDidChangeDiffInfos.fire();
        }
        getStoredInlineDiff(e) {
          if (this._inlineDiffCache.has(e)) {
            const t = this._inlineDiffCache.get(e);
            if (t) return Promise.resolve(Dte(t));
          }
          return this.storageService.cursorDiskKVGet(e).then(t => {
            if (t) {
              const n = yo_(JSON.parse(t));
              return this._inlineDiffCache.set(e, n), n;
            }
          });
        }
        setStoredInlineDiff(e, t) {
          return t ? (this._inlineDiffCache.set(e, Dte(t)), this.storageService.cursorDiskKVSet(e, JSON.stringify(t))) : (this._inlineDiffCache.delete(e), this.storageService.cursorDiskKVClearPrefix(e));
        }
        getUndoResourceForInlineDiff(e) {
          return e.uri.scheme !== ft.vscodeNotebookCell ? e.uri : vm.parse(e.uri)?.notebook ?? e.uri;
        }
        tryResolveNotebookCellUriByCellId(e) {
          if (e.uri.scheme !== ft.vscodeNotebookCell || !e.cellId) return;
          const t = vm.parse(e.uri);
          if (!t) return;
          const n = this.notebookService.getNotebookTextModel(t.notebook);
          return n ? n.cells.find(r => r.metadata?.id === e.cellId)?.uri : void 0;
        }
        getModelReferenceUri(e) {
          return this.tryResolveNotebookCellUriByCellId(e) ?? e.uri;
        }
        tryCaptureNotebookCellDeletionInfo(e) {
          if (e.uri.scheme !== ft.vscodeNotebookCell) return;
          const t = vm.parse(e.uri);
          if (!t) return;
          const n = this.notebookService.getNotebookTextModel(t.notebook);
          if (!n) return;
          const i = n.cells.findIndex(o => o.handle === t.handle);
          if (i === -1) return;
          const r = n.cells[i],
            s = {
              source: r.getValue(),
              language: r.language,
              mime: r.mime,
              cellKind: r.cellKind,
              outputs: r.outputs ?? [],
              metadata: r.metadata,
              internalMetadata: r.internalMetadata,
              collapseState: r.collapseState
            };
          return {
            notebookUri: t.notebook,
            cellIndex: i,
            cellData: s
          };
        }
        remove(e, t) {
          const n = this.diffHandlers.get(e);
          if (!n) return;
          let i;
          const r = t?.shouldStorePrevState !== !1 && !n.inlineDiff.hideDecorations;
          let s;
          r && (s = Qhh(e), this.setStoredInlineDiff(s, n.inlineDiff).catch(p => {
            console.error("[inlineDiff] Error storing undo data:", p);
          }));
          const o = n.inlineDiff.uri,
            a = this.getUndoResourceForInlineDiff(n.inlineDiff),
            c = n.promptBarId,
            l = n.composerMetadata ? {
              ...n.composerMetadata
            } : void 0,
            u = Ns_(n.inlineDiff),
            h = new bZ("Undo Remove Diff", "undo-remove-diff", e, a, async () => {
              let p;
              try {
                let g;
                const f = this.getModelReferenceUri(u);
                if (p = await this.textModelService.createModelReference(f), r && s) {
                  const v = await this.getStoredInlineDiff(s);
                  if (v) g = {
                    ...v,
                    id: e,
                    uri: p.object.textEditorModel.uri
                  };else throw new Error("[inlineDiff] No stored data found for create diff undo");
                } else g = {
                  ...u,
                  id: e,
                  uri: p.object.textEditorModel.uri,
                  originalTextLines: p.object.textEditorModel.getLinesContent().slice(u.currentRange.startLineNumber - 1, u.currentRange.endLineNumberExclusive - 1),
                  newTextLines: p.object.textEditorModel.getLinesContent().slice(u.currentRange.startLineNumber - 1, u.currentRange.endLineNumberExclusive - 1),
                  changes: [],
                  onAccept: void 0,
                  onReject: void 0
                };
                if (!g) throw new Error("[inlineDiff] No revived diff found for create diff undo");
                i = this.instantiationService.createInstance(Lbe, p, g, c), p = void 0, this.diffHandlers.set(e, i), this._onDidChangeDiffInfos.fire(), this._onDidAddDiffFromUndoRedo.fire({
                  uri: g.uri,
                  diffId: e,
                  composerMetadata: l
                });
              } catch (g) {
                console.error("[inlineDiff] Error retrieving undo data:", g);
              } finally {
                p?.dispose(), r && s && this.setStoredInlineDiff(s, void 0).catch(g => console.error("[inlineDiff] Error cleaning up undo data:", g));
              }
            }, async () => {
              try {
                const p = this.diffHandlers.get(e);
                if (!p) return;
                r && s && this.setStoredInlineDiff(s, p.inlineDiff), this.cancelInUndo(e), this._remove(p), this._onDidRemoveDiffFromUndoRedo.fire({
                  diffInfo: {
                    uri: p.inlineDiff.uri,
                    diffId: e,
                    composerMetadata: p.composerMetadata
                  },
                  accepted: t?.accepted ?? !1
                });
              } catch (p) {
                console.error("[inlineDiff] Error in redo operation:", p);
              }
            });
          this.pushUndoElement(h, {}), (t?.closePromptBar ?? !1) && n.promptBarId && this._getPromptBar(n.promptBarId)?.diffId === e && this._hidePromptBar(n.promptBarId), this._remove(n);
        }
        _getPromptBar(e) {
          return Ryo(this.cmdKStateService.getPromptBar(e));
        }
        _hidePromptBar(e) {
          const t = this._getPromptBar(e);
          if (t?.uri === void 0) return;
          this.cmdKStateService.removePromptBar(e);
          const n = {
            current: void 0
          };
          let i;
          if (this.textModelService.createModelReference(t.uri).then(r => {
            i = r, n.current = this.getPromptBarCurrentRange(t, r.object.textEditorModel);
            const s = t.currentRangeDecorationId;
            s && r.object.textEditorModel.deltaDecorations([s], []);
          }).finally(() => {
            i?.dispose();
          }), t?.diffId === void 0) {
            let r;
            this.textModelService.createModelReference(t.uri).then(s => {
              if (r = s, t.modifyTextModelPrePromptBarBackwardEdit.length > 0) {
                const o = this.getPromptBarCurrentRange(t, s.object.textEditorModel);
                t.prePromptBarCursorPosition && o && fSo(this.codeEditorService, {
                  startLineNumber: o.startLineNumber,
                  endLineNumber: o.endLineNumberExclusive - 1,
                  startColumn: 1,
                  endColumn: 1
                }, s.object.textEditorModel.uri, t.prePromptBarCursorPosition), lBn(s.object.textEditorModel, t.modifyTextModelPrePromptBarBackwardEdit);
              }
            }).finally(() => {
              r?.dispose();
            }), this.undoRedoService.pushElement(new w7e("Undo Close Prompt Bar", "undo-close-prompt-bar", t?.uri, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(t.uri), t.modifyTextModelPrePromptBarForwardEdit.length > 0 && lBn(s.object.textEditorModel, t.modifyTextModelPrePromptBarForwardEdit);
                const o = s.object.textEditorModel.deltaDecorations([], [{
                  range: {
                    startLineNumber: n.current?.startLineNumber ?? 1,
                    endLineNumber: (n.current?.endLineNumberExclusive ?? 2) - 1,
                    startColumn: 1,
                    endColumn: s.object.textEditorModel.getLineMaxColumn((n.current?.endLineNumberExclusive ?? 2) - 1)
                  },
                  options: {
                    description: "promptBar-tracking-range",
                    isWholeLine: !0
                  }
                }])[0];
                bh(() => {
                  this.cmdKStateService.updatePromptBar(t.id, "currentRangeDecorationId", o);
                });
              } finally {
                s?.dispose();
              }
            }, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(t.uri), n.current = this.getPromptBarCurrentRange(t, s.object.textEditorModel);
                const o = t.currentRangeDecorationId;
                if (o && s.object.textEditorModel.deltaDecorations([o], []), this.cmdKStateService.removePromptBar(t.id), t.modifyTextModelPrePromptBarBackwardEdit.length > 0) {
                  const a = this.getPromptBarCurrentRange(t, s.object.textEditorModel);
                  t.prePromptBarCursorPosition && a && fSo(this.codeEditorService, {
                    startLineNumber: a.startLineNumber,
                    endLineNumber: a.endLineNumberExclusive - 1,
                    startColumn: 1,
                    endColumn: 1
                  }, s.object.textEditorModel.uri, t.prePromptBarCursorPosition), lBn(s.object.textEditorModel, t.modifyTextModelPrePromptBarBackwardEdit);
                }
              } finally {
                s?.dispose();
              }
            }));
          } else {
            const r = new bZ("Undo Close Prompt Bar", "undo-close-prompt-bar", t.diffId, t.uri, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(t.uri);
                const o = s.object.textEditorModel.deltaDecorations([], [{
                  range: {
                    startLineNumber: n.current?.startLineNumber ?? 1,
                    endLineNumber: (n.current?.endLineNumberExclusive ?? 2) - 1,
                    startColumn: 1,
                    endColumn: s.object.textEditorModel.getLineMaxColumn((n.current?.endLineNumberExclusive ?? 2) - 1)
                  },
                  options: {
                    description: "promptBar-tracking-range",
                    isWholeLine: !0
                  }
                }])[0];
                bh(() => {
                  this.cmdKStateService.updatePromptBar(t.id, "currentRangeDecorationId", o);
                });
              } finally {
                s?.dispose();
              }
            }, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(t.uri), n.current = this.getPromptBarCurrentRange(t, s.object.textEditorModel);
                const o = t.currentRangeDecorationId;
                o && s.object.textEditorModel.deltaDecorations([o], []), this.cmdKStateService.removePromptBar(t.id);
              } finally {
                s?.dispose();
              }
            });
            this.pushUndoElement(r, {});
          }
        }
        hidePromptBar(e) {
          this._hidePromptBar(e);
        }
        addActiveDiff(e, t, n) {
          const i = (a, c, l, u) => `${a.toString()}|${c}|${l}|${u}`,
            r = i(e.uri, e.currentRange.startLineNumber, e.currentRange.endLineNumberExclusive, e.composerMetadata?.composerId ?? "non-composer"),
            s = [...this.inlineDiffs.value];
          for (const a of s) if (i(a.uri, a.currentRange.startLineNumber, a.currentRange.endLineNumberExclusive, a.composerMetadata?.composerId ?? "non-composer") === r) {
            const l = this.getHandlerByDiffId(a.id);
            l ? this._remove(l) : this.removeInlineDiff(a.id);
          }
          const o = this.addDiff(e, t, n);
          return o.activate(), o;
        }