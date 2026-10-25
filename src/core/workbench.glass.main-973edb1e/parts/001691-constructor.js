constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w) {
          super(), this.textModelService = t, this.instantiationService = e, this.reactiveStorageService = n, this.undoRedoService = i, this.editorService = r, this.uriIdentityService = s, this.telemetryService = o, this.cppEventLogger = a, this.codeEditorService = l, this.textFileService = c, this.storageService = u, this.workspaceContextService = d, this.composerEventService = h, this.aiService = p, this.cmdKStateService = f, this.analyticsService = g, this.composerDataService = _, this.experimentService = b, this.pathService = y, this.notebookService = S, this.modelService = k, this.environmentService = w, this.inlineDiffs = this._register(new Pb([])), this.diffHandlers = new Map(), this._inlineDiffCache = new Mv(5), this._persistedDiffIds = new Set(), this._parkedStoredDiffs = new Map(), this._parkedRestoresInFlight = new Map(), this._parkInlineDiffs = !1, this._usePendingDiffSingleShotRestore = !1, this._onDidChangeParkedDiffs = this._register(new Ze()), this.onDidChangeParkedDiffs = this._onDidChangeParkedDiffs.event, this._dirtyDiffIds = new Set(), this._onDidChangeDiffInfos = this._register(new Ze()), this.onDidChangeDiffInfos = this._onDidChangeDiffInfos.event, this._onDidAcceptDiff = this._register(new Ze()), this.onDidAcceptDiff = this._onDidAcceptDiff.event, this._onDidRejectDiff = this._register(new Ze()), this.onDidRejectDiff = this._onDidRejectDiff.event, this._onDidAddDiff = this._register(new Ze()), this.onDidAddDiff = this._onDidAddDiff.event, this._onDidRemoveDiff = this._register(new Ze()), this.onDidRemoveDiff = this._onDidRemoveDiff.event, this._onDidAddDiffFromUndoRedo = this._register(new Ze()), this.onDidAddDiffFromUndoRedo = this._onDidAddDiffFromUndoRedo.event, this._onDidRemoveDiffFromUndoRedo = this._register(new Ze()), this.onDidRemoveDiffFromUndoRedo = this._onDidRemoveDiffFromUndoRedo.event, this._onDidAcceptPartialDiff = this._register(new Ze()), this.onDidAcceptPartialDiff = this._onDidAcceptPartialDiff.event, this._onDidRejectPartialDiff = this._register(new Ze()), this.onDidRejectPartialDiff = this._onDidRejectPartialDiff.event, this._onDidApplyDiffEdits = this._register(new Ze()), this.onDidApplyDiffEdits = this._onDidApplyDiffEdits.event, this._onDidComputeDiff = this._register(new Ze()), this.onDidComputeDiff = this._onDidComputeDiff.event, this._onDidSuppressVisibleInlineDiff = this._register(new Ze()), this.onDidSuppressVisibleInlineDiff = this._onDidSuppressVisibleInlineDiff.event, this._userPlansDir = fbe(this.pathService.userHome({
            preferLocal: !0
          }));
          for (const T of qxn.registeredActions) T(this.reactiveStorageService);
          this.storageService.cursorDiskKVClearPrefix(mil).catch(T => console.error("[inlineDiff] Error clearing undo/redo data:", T)), this._register(this.storageService.cursorDiskKVOnShouldSave(async T => {
            await this.persistInlineDiffs();
          })), this.loadInlineDiffs().catch(T => {
            console.error("[inlineDiff] Error loading inline diffs:", T);
          }), this._register(this.composerEventService.onToRemoveDiffs(async T => {
            const I = this.diffInfos.filter(A => A.uri.toString() === T.uri.toString());
            for (const A of I) this.remove(A.diffId);
            for (const A of this._parkedStoredDiffs.values()) if (Iu.isEqual(st.revive(A.uri), T.uri)) {
              this.discardParkedDiff(A.diffId);
              break;
            }
          }));
        }
        get diffInfos() {
          return Array.from(this.diffHandlers.values()).map(t => ({
            uri: t.inlineDiff.uri,
            diffId: t.id,
            composerMetadata: t.composerMetadata
          }));
        }
        static registerAction(t) {
          this.registeredActions.push(t);
        }
        recordCancelEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            requestId: t.requestId,
            promptBarId: t.promptBarId,
            eventType: {
              case: "interruptGeneration",
              value: {}
            }
          });
        }
        recordDiffComputation(t, e, n, i) {
          !Number.isFinite(t) || t < 0 || this._onDidComputeDiff.fire({
            durationMs: t,
            lineCount: e,
            isFinal: n,
            trigger: i
          });
        }
        recordAcceptEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            requestId: t.requestId,
            promptBarId: t.promptBarId,
            eventType: {
              case: "acceptAll",
              value: {}
            }
          });
        }
        recordRejectEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            requestId: t.requestId,
            promptBarId: t.promptBarId,
            eventType: {
              case: "rejectAll",
              value: {
                ...(t.actorRequestId !== void 0 ? {
                  actorRequestId: t.actorRequestId
                } : {}),
                ...(t.silent !== void 0 ? {
                  silent: t.silent
                } : {})
              }
            }
          });
        }
        recordAfterRejectEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            requestId: t.requestId,
            promptBarId: t.promptBarId,
            eventType: {
              case: "afterReject",
              value: {}
            }
          });
        }
        recordPartialAcceptEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            requestId: t.requestId,
            promptBarId: t.promptBarId,
            eventType: {
              case: "acceptPartialDiff",
              value: {
                greenRange: t.greenRange,
                redLines: t.redLines,
                greenLines: t.greenLines
              }
            }
          });
        }
        recordPartialRejectEvent(t) {
          this.cppEventLogger.recordCmdKEvent(t.model, {
            promptBarId: t.promptBarId,
            requestId: t.requestId,
            eventType: {
              case: "rejectPartialDiff",
              value: {
                greenRange: t.greenRange,
                redLines: t.redLines,
                greenLines: t.greenLines
              }
            }
          });
        }
        async reportEditFate(t, e, n) {}
        fireApplyDiffEdits(t) {
          this._onDidApplyDiffEdits.fire(t);
        }
        getInlineDiffDiskWorkspaceStorageKey() {
          return `inlineDiffs-${this.workspaceContextService.getWorkspace()?.id || "default"}`;
        }
        getInlineDiffStorageKeyPrefix() {
          return `inlineDiff:${this.workspaceContextService.getWorkspace()?.id || "default"}:`;
        }
        getInlineDiffStorageKey(t) {
          return `${this.getInlineDiffStorageKeyPrefix()}${t}`;
        }
        updateInlineDiff(t) {
          this.inlineDiffs.change([...this.inlineDiffs.value.filter(e => e.id !== t.id), t]), t.composerMetadata !== void 0 && this._dirtyDiffIds.add(t.id);
        }
        removeInlineDiff(t) {
          const e = this.inlineDiffs.value.filter(n => n.id !== t);
          e.length !== this.inlineDiffs.value.length && this.inlineDiffs.change(e);
        }
        updateInlineDiffProperty(t, e, n) {
          const i = this.inlineDiffs.value,
            r = i.findIndex(s => s.id === t);
          if (r >= 0) {
            const s = [...i];
            s[r] = {
              ...s[r],
              [e]: n
            }, this.inlineDiffs.change(s), s[r].composerMetadata !== void 0 && this._dirtyDiffIds.add(t);
          }
        }
        async persistInlineDiffs() {
          try {
            const t = this.inlineDiffs.value.filter(e => e.composerMetadata !== void 0 && this._dirtyDiffIds.has(e.id));
            if (t.length === 0) return;
            await Promise.allSettled(t.map(async e => {
              if (this._parkInlineDiffs && !this._dirtyDiffIds.has(e.id)) return;
              const n = {
                diffId: e.id,
                uri: e.uri,
                originalTextLines: e.originalTextLines,
                generationUUID: e.generationUUID,
                composerMetadata: e.composerMetadata,
                cellId: e.cellId,
                hideDecorations: e.hideDecorations,
                ...(this._parkInlineDiffs ? {
                  persistedAt: Date.now()
                } : {})
              };
              await this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(e.id), JSON.stringify(n)), this._dirtyDiffIds.delete(e.id), this._persistedDiffIds.add(e.id);
            }));
          } catch (t) {
            console.error("[inlineDiff] Error persisting inline diffs:", t);
          }
        }
        async loadInlineDiffs() {
          try {
            let t = [];
            const e = await this.storageService.cursorDiskKVGetPrefix(this.getInlineDiffStorageKeyPrefix());
            if (e.length > 0) {
              for (const [, s] of e) try {
                const o = JSON.parse(s);
                t.push(o);
              } catch (o) {
                console.error("[inlineDiff] Error parsing stored diff:", o);
              }
              console.log(`[inlineDiff] Loaded ${t.length} diffs from per-key storage`);
            } else {
              const s = await this.storageService.cursorDiskKVGet(this.getInlineDiffDiskWorkspaceStorageKey());
              if (s) {
                const o = JSON.parse(s);
                Array.isArray(o) && (t = o, console.log(`[inlineDiff] Migrating ${t.length} diffs from legacy single-blob format`), await Promise.allSettled(t.map(async a => {
                  await this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(a.diffId), JSON.stringify(a));
                })), await this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffDiskWorkspaceStorageKey()), console.log("[inlineDiff] Migration complete, deleted legacy storage key"));
              }
            }
            if (t.length === 0) return;
            const n = this.environmentService.remoteAuthority,
              i = n?.startsWith("ssh-remote+") === !0 || n?.includes("@ssh-remote+") === !0;
            if (this._usePendingDiffSingleShotRestore = i, this._parkInlineDiffs = this.experimentService.checkFeatureGate("park_inline_diffs", {
              disableExposureLog: !1
            }), !this._parkInlineDiffs) {
              await this.restoreAllStoredDiffsEagerly(t), this.autoAcceptStalePlanFileDiffs();
              return;
            }
            if (t = await this.pruneStoredDiffs(t), t.length === 0) return;
            for (const s of t) this._persistedDiffIds.add(s.diffId);
            const r = new Set();
            for (const s of t) {
              const o = st.revive(s.uri);
              r.has(o.toString()) || (r.add(o.toString()), this.modelService.getModel(o) !== null || hX(o, this._userPlansDir) ? !(await this.restoreStoredDiff(s)) && !hX(o, this._userPlansDir) && this._persistedDiffIds.has(s.diffId) && this.getHandlerByDiffId(s.diffId) === void 0 && this._parkedStoredDiffs.set(o.toString(), s) : this._parkedStoredDiffs.set(o.toString(), s));
            }
            this._parkedStoredDiffs.size > 0 && this._onDidChangeParkedDiffs.fire(), this.autoAcceptStalePlanFileDiffs();
          } catch (t) {
            console.error("[inlineDiff] Error loading inline diffs from storage:", t);
          }
        }
        async restoreAllStoredDiffsEagerly(t) {
          const e = this._usePendingDiffSingleShotRestore;
          this._persistedDiffIds = new Set(t.map(s => s.diffId));
          const n = new Set(),
            i = [],
            r = [];
          await Promise.allSettled(t.map(async s => {
            const o = st.revive(s.uri);
            n.has(o.toString()) || (n.add(o.toString()), !e && !this.textFileService.isDirty(o) && r.push(o), i.push([s, await this.textModelService.createModelReference(o, !0)]));
          }));
          for (const [s, o] of i) {
            let a;
            try {
              if (this.getHandlerByDiffId(s.diffId)) {
                o.dispose();
                continue;
              }
              const {
                  uri: l,
                  originalTextLines: c,
                  generationUUID: u,
                  composerMetadata: d,
                  cellId: h,
                  hideDecorations: p
                } = s,
                f = st.revive(l);
              let g,
                _ = [];
              try {
                const k = o.object.textEditorModel;
                if (_ = k.getLinesContent(), dm(_, c)) {
                  this._persistedDiffIds.delete(s.diffId), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(s.diffId)).catch(T => {
                    console.error("[inlineDiff] Error deleting storage key for stale diff:", T);
                  }), o.dispose();
                  continue;
                }
                !e && !p && k.setValue(c.join(k.getEOL())), g = {
                  startLineNumber: 1,
                  endLineNumberExclusive: (e || p ? _.length : k.getLineCount()) + 1
                };
              } catch {
                console.log("[inlineDiff] File no longer exists, skipping diff restoration:", f.toString()), o.dispose();
                continue;
              }
              const b = d.codeblockId !== void 0 || d.toolCallId !== void 0,
                y = d.composerId !== void 0 && b && d.composerGenerationID !== void 0,
                S = {
                  id: s.diffId,
                  uri: f,
                  generationUUID: u,
                  currentRange: g,
                  originalTextLines: c,
                  prompt: "",
                  attachedToPromptBar: !1,
                  source: wbe,
                  createdAt: Date.now(),
                  hideDeletionViewZones: p ?? !1,
                  hideDecorations: p,
                  composerMetadata: y ? {
                    composerId: d.composerId,
                    codeblockId: d.codeblockId,
                    toolCallId: d.toolCallId,
                    composerGenerationID: d.composerGenerationID
                  } : void 0,
                  cellId: h
                };
              e || p ? (o.dispose(), a = await this.addDecorationsOnlyDiff({
                ...S,
                newTextLines: _
              }, !0)) : (a = this.addActiveDiff(S, o), this.addLinesToDiff(a.id, _), this.finishDiffSuccess(a.id)), this._dirtyDiffIds.delete(a.id), console.log(`[inlineDiff] Restored diff ${a.id} for ${f.toString()}`);
            } catch (l) {
              console.error("[inlineDiff] Error loading individual diff:", l), !a && !this.diffHandlers.has(s.diffId) && o.dispose();
            }
          }
          e || (await Promise.allSettled(r.map(async s => {
            this.textFileService.isDirty(s) && (await this.textFileService.save(s, {
              reason: 1,
              skipSaveParticipants: !0,
              force: !0,
              ignoreModifiedSince: !0
            }));
          })));
        }
        async pruneStoredDiffs(t) {
          const e = [];
          for (const o of t) o.persistedAt === void 0 && (o.persistedAt = 0, e.push(o));
          const n = [...t].sort((o, a) => a.persistedAt - o.persistedAt),
            i = n.slice(0, pil),
            r = n.slice(pil),
            s = new Set(i);
          return await Promise.allSettled([...e.filter(o => s.has(o)).map(o => this.storageService.cursorDiskKVSet(this.getInlineDiffStorageKey(o.diffId), JSON.stringify(o))), ...r.map(o => this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(o.diffId)))]), i;
        }
        async restoreStoredDiff(t) {
          if (this.getHandlerByDiffId(t.diffId)) return !1;
          const {
              uri: e,
              originalTextLines: n,
              generationUUID: i,
              composerMetadata: r,
              cellId: s,
              hideDecorations: o
            } = t,
            a = st.revive(e);
          let l;
          try {
            l = await this.textModelService.createModelReference(a, !0);
          } catch {
            return !1;
          }
          const c = this._usePendingDiffSingleShotRestore,
            u = !c && !this.textFileService.isDirty(a);
          let d;
          const h = () => {
            d !== void 0 && !d.isDisposed() && this.getHandlerByDiffId(t.diffId) === void 0 && d.setValue(p.join(d.getEOL()));
          };
          let p = [];
          try {
            let f;
            try {
              const S = l.object.textEditorModel;
              if (p = S.getLinesContent(), dm(p, n)) return this._persistedDiffIds.delete(t.diffId), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(t.diffId)).catch(Sr), l.dispose(), !1;
              if (this.diffInfos.some(w => w.uri.toString() === S.uri.toString())) return l.dispose(), !1;
              !c && !o && (d = S, S.setValue(n.join(S.getEOL()))), f = {
                startLineNumber: 1,
                endLineNumberExclusive: (c || o ? p.length : S.getLineCount()) + 1
              };
            } catch {
              return h(), l.dispose(), !1;
            }
            const g = r.codeblockId !== void 0 || r.toolCallId !== void 0,
              _ = r.composerId !== void 0 && g && r.composerGenerationID !== void 0,
              b = {
                id: t.diffId,
                uri: a,
                generationUUID: i,
                currentRange: f,
                originalTextLines: n,
                prompt: "",
                attachedToPromptBar: !1,
                source: wbe,
                createdAt: Date.now(),
                hideDeletionViewZones: o ?? !1,
                hideDecorations: o,
                composerMetadata: _ ? {
                  composerId: r.composerId,
                  codeblockId: r.codeblockId,
                  toolCallId: r.toolCallId,
                  composerGenerationID: r.composerGenerationID
                } : void 0,
                cellId: s
              };
            let y;
            if (c || o) {
              l.dispose();
              const S = await this.addDecorationsOnlyDiff({
                ...b,
                newTextLines: p
              }, !0, !0);
              if (S === void 0) return !1;
              y = S;
            } else y = this.addActiveDiff(b, l), this.addLinesToDiff(y.id, p), this.finishDiffSuccess(y.id);
            return this._dirtyDiffIds.delete(y.id), !c && u && this.textFileService.isDirty(a) && (await this.textFileService.save(a, {
              reason: 1,
              skipSaveParticipants: !0,
              force: !0,
              ignoreModifiedSince: !0
            })), !0;
          } catch (f) {
            return h(), this.diffHandlers.has(t.diffId) || l.dispose(), Sr(f), !1;
          }
        }
        autoAcceptStalePlanFileDiffs() {
          const t = this.inlineDiffs.value.filter(e => hX(e.uri, this._userPlansDir));
          for (const e of t) console.log(`[inlineDiff] Auto-accepting stale plan file diff: ${e.uri.toString()}`), this.acceptDiff(e.id);
        }
        getHandlerByDiffId(t) {
          return this.diffHandlers.get(t);
        }
        notifySuppressedDiffVisible(t) {
          const e = this.diffHandlers.get(t);
          !e || !e.markSuppressionNotificationReported() || this._onDidSuppressVisibleInlineDiff.fire({
            diffId: t,
            uri: e.inlineDiff.uri
          });
        }
        getParkedDiffs() {
          return [...this._parkedStoredDiffs.values()].map(t => ({
            diffId: t.diffId,
            uri: st.revive(t.uri),
            composerId: t.composerMetadata.composerId,
            toolCallId: t.composerMetadata.toolCallId,
            generationUUID: t.generationUUID,
            originalTextLines: t.originalTextLines
          }));
        }
        async restoreParkedDiff(t) {
          const e = this._parkedRestoresInFlight.get(t);
          if (e !== void 0) return e;
          let n;
          for (const [o, a] of this._parkedStoredDiffs) if (a.diffId === t) {
            n = [o, a];
            break;
          }
          if (n === void 0) return this.getHandlerByDiffId(t) !== void 0;
          const [i, r] = n;
          if (this.diffInfos.some(o => o.uri.toString() === i)) return !1;
          const s = this.restoreStoredDiff(r).then(o => {
            if (this._parkedStoredDiffs.get(i) !== r) return this.getHandlerByDiffId(t) !== void 0 && this.remove(t), this._dirtyDiffIds.delete(t), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(t)).catch(Sr), !1;
            const a = o || this.getHandlerByDiffId(t) !== void 0;
            return (a || !this._persistedDiffIds.has(t)) && (this._parkedStoredDiffs.delete(i), this._onDidChangeParkedDiffs.fire()), a;
          }).finally(() => {
            this._parkedRestoresInFlight.delete(t);
          });
          return this._parkedRestoresInFlight.set(t, s), s;
        }
        discardParkedDiff(t) {
          for (const [e, n] of this._parkedStoredDiffs) if (n.diffId === t) {
            this._parkedStoredDiffs.delete(e), this._persistedDiffIds.delete(t), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(t)).catch(Sr), this._onDidChangeParkedDiffs.fire();
            return;
          }
        }
        revealDiff(t) {
          const e = this.diffHandlers.get(t);
          if (!e) return;
          const n = this.editorService.activeEditorPane;
          if (n === void 0) return;
          const i = n.getControl();
          i !== void 0 && Z1(i) && this.uriIdentityService.extUri.isEqual(i.getModel()?.uri, e.inlineDiff.uri) && i.revealRangeInCenter({
            startLineNumber: e.inlineDiff.currentRange.startLineNumber,
            startColumn: 1,
            endLineNumber: e.inlineDiff.currentRange.endLineNumberExclusive,
            endColumn: 1
          });
        }
        _remove(t) {
          const e = this.cmdKStateService.getPromptBarByDiffId(t.id);
          e && this.cmdKStateService.updatePromptBar(e.id, "diffId", void 0);
          const n = t.id,
            i = t.inlineDiff.uri,
            r = t.composerMetadata;
          this.diffHandlers.delete(n), t.remove(), this.removeInlineDiff(n), this._dirtyDiffIds.delete(n), this._persistedDiffIds.has(n) && (this._persistedDiffIds.delete(n), this.storageService.cursorDiskKVClearPrefix(this.getInlineDiffStorageKey(n)).catch(s => {
            console.error("[inlineDiff] Error deleting storage key for diff:", s);
          })), this._onDidRemoveDiff.fire({
            diffInfo: {
              uri: i,
              diffId: n,
              composerMetadata: r
            }
          }), this._onDidChangeDiffInfos.fire();
        }
        getStoredInlineDiff(t) {
          if (this._inlineDiffCache.has(t)) {
            const e = this._inlineDiffCache.get(t);
            if (e) return Promise.resolve(Epe(e));
          }
          return this.storageService.cursorDiskKVGet(t).then(e => {
            if (e) {
              const n = cNk(JSON.parse(e));
              return this._inlineDiffCache.set(t, n), n;
            }
          });
        }
        setStoredInlineDiff(t, e) {
          return e ? (this._inlineDiffCache.set(t, Epe(e)), this.storageService.cursorDiskKVSet(t, JSON.stringify(e))) : (this._inlineDiffCache.delete(t), this.storageService.cursorDiskKVClearPrefix(t));
        }
        getUndoResourceForInlineDiff(t) {
          return t.uri.scheme !== Mt.vscodeNotebookCell ? t.uri : RM.parse(t.uri)?.notebook ?? t.uri;
        }
        tryResolveNotebookCellUriByCellId(t) {
          if (t.uri.scheme !== Mt.vscodeNotebookCell || !t.cellId) return;
          const e = RM.parse(t.uri);
          if (!e) return;
          const n = this.notebookService.getNotebookTextModel(e.notebook);
          return n ? n.cells.find(r => r.metadata?.id === t.cellId)?.uri : void 0;
        }
        getModelReferenceUri(t) {
          return this.tryResolveNotebookCellUriByCellId(t) ?? t.uri;
        }
        tryCaptureNotebookCellDeletionInfo(t) {
          if (t.uri.scheme !== Mt.vscodeNotebookCell) return;
          const e = RM.parse(t.uri);
          if (!e) return;
          const n = this.notebookService.getNotebookTextModel(e.notebook);
          if (!n) return;
          const i = n.cells.findIndex(o => o.handle === e.handle);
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
            notebookUri: e.notebook,
            cellIndex: i,
            cellData: s
          };
        }
        remove(t, e) {
          const n = this.diffHandlers.get(t);
          if (!n) return;
          let i;
          const r = e?.shouldStorePrevState !== !1 && !n.inlineDiff.hideDecorations;
          let s;
          r && (s = Gsf(t), this.setStoredInlineDiff(s, n.inlineDiff).catch(h => {
            console.error("[inlineDiff] Error storing undo data:", h);
          }));
          const o = n.inlineDiff.uri,
            a = this.getUndoResourceForInlineDiff(n.inlineDiff),
            l = n.promptBarId,
            c = n.composerMetadata ? {
              ...n.composerMetadata
            } : void 0,
            u = y3k(n.inlineDiff),
            d = new Vae("Undo Remove Diff", "undo-remove-diff", t, a, async () => {
              let h;
              try {
                let p;
                const f = this.getModelReferenceUri(u);
                if (h = await this.textModelService.createModelReference(f), r && s) {
                  const g = await this.getStoredInlineDiff(s);
                  if (g) p = {
                    ...g,
                    id: t,
                    uri: h.object.textEditorModel.uri
                  };else throw new Error("[inlineDiff] No stored data found for create diff undo");
                } else p = {
                  ...u,
                  id: t,
                  uri: h.object.textEditorModel.uri,
                  originalTextLines: h.object.textEditorModel.getLinesContent().slice(u.currentRange.startLineNumber - 1, u.currentRange.endLineNumberExclusive - 1),
                  newTextLines: h.object.textEditorModel.getLinesContent().slice(u.currentRange.startLineNumber - 1, u.currentRange.endLineNumberExclusive - 1),
                  changes: [],
                  onAccept: void 0,
                  onReject: void 0
                };
                if (!p) throw new Error("[inlineDiff] No revived diff found for create diff undo");
                i = this.instantiationService.createInstance(CPe, h, p, l), h = void 0, this.diffHandlers.set(t, i), this._onDidChangeDiffInfos.fire(), this._onDidAddDiffFromUndoRedo.fire({
                  uri: p.uri,
                  diffId: t,
                  composerMetadata: c
                });
              } catch (p) {
                console.error("[inlineDiff] Error retrieving undo data:", p);
              } finally {
                h?.dispose(), r && s && this.setStoredInlineDiff(s, void 0).catch(p => console.error("[inlineDiff] Error cleaning up undo data:", p));
              }
            }, async () => {
              try {
                const h = this.diffHandlers.get(t);
                if (!h) return;
                r && s && this.setStoredInlineDiff(s, h.inlineDiff), this.cancelInUndo(t), this._remove(h), this._onDidRemoveDiffFromUndoRedo.fire({
                  diffInfo: {
                    uri: h.inlineDiff.uri,
                    diffId: t,
                    composerMetadata: h.composerMetadata
                  },
                  accepted: e?.accepted ?? !1
                });
              } catch (h) {
                console.error("[inlineDiff] Error in redo operation:", h);
              }
            });
          this.pushUndoElement(d, {}), (e?.closePromptBar ?? !1) && n.promptBarId && this._getPromptBar(n.promptBarId)?.diffId === t && this._hidePromptBar(n.promptBarId), this._remove(n);
        }
        _getPromptBar(t) {
          return bnl(this.cmdKStateService.getPromptBar(t));
        }
        _hidePromptBar(t) {
          const e = this._getPromptBar(t);
          if (e?.uri === void 0) return;
          this.cmdKStateService.removePromptBar(t);
          const n = {
            current: void 0
          };
          let i;
          if (this.textModelService.createModelReference(e.uri).then(r => {
            i = r, n.current = this.getPromptBarCurrentRange(e, r.object.textEditorModel);
            const s = e.currentRangeDecorationId;
            s && r.object.textEditorModel.deltaDecorations([s], []);
          }).finally(() => {
            i?.dispose();
          }), e?.diffId === void 0) {
            let r;
            this.textModelService.createModelReference(e.uri).then(s => {
              if (r = s, e.modifyTextModelPrePromptBarBackwardEdit.length > 0) {
                const o = this.getPromptBarCurrentRange(e, s.object.textEditorModel);
                e.prePromptBarCursorPosition && o && uil(this.codeEditorService, {
                  startLineNumber: o.startLineNumber,
                  endLineNumber: o.endLineNumberExclusive - 1,
                  startColumn: 1,
                  endColumn: 1
                }, s.object.textEditorModel.uri, e.prePromptBarCursorPosition), xEi(s.object.textEditorModel, e.modifyTextModelPrePromptBarBackwardEdit);
              }
            }).finally(() => {
              r?.dispose();
            }), this.undoRedoService.pushElement(new bat("Undo Close Prompt Bar", "undo-close-prompt-bar", e?.uri, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(e.uri), e.modifyTextModelPrePromptBarForwardEdit.length > 0 && xEi(s.object.textEditorModel, e.modifyTextModelPrePromptBarForwardEdit);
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
                Am(() => {
                  this.cmdKStateService.updatePromptBar(e.id, "currentRangeDecorationId", o);
                });
              } finally {
                s?.dispose();
              }
            }, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(e.uri), n.current = this.getPromptBarCurrentRange(e, s.object.textEditorModel);
                const o = e.currentRangeDecorationId;
                if (o && s.object.textEditorModel.deltaDecorations([o], []), this.cmdKStateService.removePromptBar(e.id), e.modifyTextModelPrePromptBarBackwardEdit.length > 0) {
                  const a = this.getPromptBarCurrentRange(e, s.object.textEditorModel);
                  e.prePromptBarCursorPosition && a && uil(this.codeEditorService, {
                    startLineNumber: a.startLineNumber,
                    endLineNumber: a.endLineNumberExclusive - 1,
                    startColumn: 1,
                    endColumn: 1
                  }, s.object.textEditorModel.uri, e.prePromptBarCursorPosition), xEi(s.object.textEditorModel, e.modifyTextModelPrePromptBarBackwardEdit);
                }
              } finally {
                s?.dispose();
              }
            }));
          } else {
            const r = new Vae("Undo Close Prompt Bar", "undo-close-prompt-bar", e.diffId, e.uri, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(e.uri);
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
                Am(() => {
                  this.cmdKStateService.updatePromptBar(e.id, "currentRangeDecorationId", o);
                });
              } finally {
                s?.dispose();
              }
            }, async () => {
              let s;
              try {
                s = await this.textModelService.createModelReference(e.uri), n.current = this.getPromptBarCurrentRange(e, s.object.textEditorModel);
                const o = e.currentRangeDecorationId;
                o && s.object.textEditorModel.deltaDecorations([o], []), this.cmdKStateService.removePromptBar(e.id);
              } finally {
                s?.dispose();
              }
            });
            this.pushUndoElement(r, {});
          }
        }
        hidePromptBar(t) {
          this._hidePromptBar(t);
        }
        addActiveDiff(t, e, n) {
          const i = (a, l, c, u) => `${a.toString()}|${l}|${c}|${u}`,
            r = i(t.uri, t.currentRange.startLineNumber, t.currentRange.endLineNumberExclusive, t.composerMetadata?.composerId ?? "non-composer"),
            s = [...this.inlineDiffs.value];
          for (const a of s) if (i(a.uri, a.currentRange.startLineNumber, a.currentRange.endLineNumberExclusive, a.composerMetadata?.composerId ?? "non-composer") === r) {
            const c = this.getHandlerByDiffId(a.id);
            c ? this._remove(c) : this.removeInlineDiff(a.id);
          }
          const o = this.addDiff(t, e, n);
          return o.activate(), o;
        }