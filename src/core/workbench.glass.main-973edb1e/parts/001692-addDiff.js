addDiff(t, e, n) {
          const i = this.instantiationService.createInstance(CPe, e, t, n);
          this.diffHandlers.set(i.id, i), this._onDidChangeDiffInfos.fire();
          const r = i.id;
          t.composerMetadata !== void 0 && this._dirtyDiffIds.add(r);
          const s = {
            uri: t.uri,
            diffId: r,
            composerMetadata: t.composerMetadata
          };
          this._onDidAddDiff.fire(s);
          let o,
            a = !1,
            l = n ? this._getPromptBar(n) : void 0;
          const c = Gsf(r),
            u = new Vae("Undo Create Diff", "undo-create-diff", r, e.object.textEditorModel.uri, async () => {
              try {
                const d = this.diffHandlers.get(r);
                if (!d) return;
                await this.setStoredInlineDiff(c, d.inlineDiff).catch(h => console.error("[inlineDiff] Error storing undo data:", h)), this.cancelInUndo(r), l = n ? this._getPromptBar(n) : void 0, l?.diffId === d.id && (a = !0), this._remove(d), this._onDidRemoveDiffFromUndoRedo.fire({
                  diffInfo: {
                    uri: t.uri,
                    diffId: r,
                    composerMetadata: d.composerMetadata
                  },
                  accepted: !1
                });
              } catch (d) {
                console.error("[inlineDiff] Error retrieving undo data:", d);
              }
            }, async () => {
              let d;
              try {
                const h = await this.getStoredInlineDiff(c);
                h ? (d = await this.textModelService.createModelReference(t.uri), o = this.instantiationService.createInstance(CPe, d, {
                  ...h,
                  id: r
                }, n), d = void 0, this.diffHandlers.set(r, o), this._onDidChangeDiffInfos.fire(), this._onDidAddDiffFromUndoRedo.fire({
                  uri: t.uri,
                  diffId: r,
                  composerMetadata: o.composerMetadata
                }), a && l && this.cmdKStateService.replacePromptBar(l)) : console.error("[inlineDiff] No stored data found for create diff redo");
              } catch (h) {
                console.error("[inlineDiff] Error in redo operation:", h);
              } finally {
                d?.dispose(), this.setStoredInlineDiff(c, void 0).catch(h => console.error("[inlineDiff] Error cleaning up redo data:", h));
              }
            });
          return this.pushUndoElement(u, {}), i;
        }
        cancelDiff(t) {
          const e = this.diffHandlers.get(t);
          if (!e) {
            this.removeInlineDiff(t);
            return;
          }
          e.cancel(), e.finishFailure();
        }
        setDiff(t, e) {
          const n = this.diffHandlers.get(t);
          n && n.setDiff(e);
        }
        cancelInUndo(t) {
          const e = this.diffHandlers.get(t);
          e && e.cancelInUndo();
        }
        findClosestChange(t, e) {
          const n = this.diffHandlers.get(t);
          if (n && n instanceof CPe) return n.findClosestChange(e);
        }
        acceptPartialDiff(t, e) {
          const n = this.diffHandlers.get(t);
          if (!n) return !1;
          this.telemetryService.publicLogCapture("inlineDiffAcceptPartial", {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new Vae("Undo Accept Partial Diff", "undo-accept-partial-diff", t, i, () => {}, () => {}), {
            breakConsolidation: !0
          });
          let r = [],
            s = [];
          if (n instanceof CPe) {
            const a = n.findClosestChange(e);
            r = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1), s = [...a.removedTextLines];
          }
          const o = n.acceptPartialDiff(e);
          return this._onDidAcceptPartialDiff.fire({
            inlineDiff: n.inlineDiff,
            requestId: n.inlineDiff.generationUUID,
            file: n.inlineDiff.uri.toString(),
            previousContent: s.join(`
`),
            updatedContent: r.join(`
`),
            source: dG.COMPOSER,
            range: {
              startLineNumber: n.inlineDiff.currentRange.startLineNumber,
              endLineNumber: n.inlineDiff.currentRange.endLineNumberExclusive,
              startColumn: 0,
              endColumn: -1
            },
            diffInfo: {
              diffId: t,
              uri: n.inlineDiff.uri,
              composerMetadata: n.composerMetadata
            },
            isDone: o,
            change: {
              accepted: r,
              rejected: s
            }
          }), o && this.remove(t, {
            closePromptBar: !0,
            accepted: !0,
            shouldStorePrevState: !1
          }), o;
        }
        rejectPartialDiff(t, e) {
          const n = this.diffHandlers.get(t);
          if (!n) return !1;
          this.telemetryService.publicLogCapture("inlineDiffRejectPartial", {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new Vae("Undo Reject Partial Diff", "undo-reject-partial-diff", t, i, () => {}, () => {}), {
            breakConsolidation: !0
          });
          let r = [],
            s = [];
          if (n instanceof CPe) {
            const a = n.findClosestChange(e);
            s = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1), r = [...a.removedTextLines];
          }
          const o = n.rejectPartialDiff(e);
          return o && this.remove(t, {
            accepted: !1,
            shouldStorePrevState: !1
          }), this._onDidRejectPartialDiff.fire({
            diffInfo: {
              diffId: t,
              uri: n.inlineDiff.uri,
              composerMetadata: n.composerMetadata
            },
            isDone: o,
            change: {
              accepted: r,
              rejected: s
            },
            inlineDiff: n.inlineDiff
          }), o;
        }
        acceptDiff(t, e) {
          const n = this.diffHandlers.get(t);
          if (!n) return;
          this.telemetryService.publicLogCapture(udh, {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new Vae("Undo Accept Diff", "undo-accept-diff", t, i, () => {}, () => {}), {
            breakConsolidation: e?.dontBreakConsolidation !== void 0 ? !e.dontBreakConsolidation : !0
          });
          let r = [],
            s = [];
          const o = [];
          n instanceof CPe && (n.changes.forEach(a => {
            const l = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1),
              c = n.inlineDiff.originalTextLines.slice(a.removedLinesOriginalRange.startLineNumber - 1, a.removedLinesOriginalRange.endLineNumberExclusive - 1);
            r.push(...l), s.push(...c), o.push({
              removedLines: c,
              removedRange: {
                startLineNumber: a.removedLinesOriginalRange.startLineNumber,
                endLineNumberExclusive: a.removedLinesOriginalRange.endLineNumberExclusive
              },
              addedLines: l,
              addedRange: {
                startLineNumber: a.addedRange.startLineNumber,
                endLineNumberExclusive: a.addedRange.endLineNumberExclusive
              },
              fate: "accepted"
            });
          }), this.trackAcceptRejectDiffDetails("accept", n.changes ?? [], e?.sourceContext ?? "editor")), n.accept(), this._onDidAcceptDiff.fire({
            requestId: n.inlineDiff.generationUUID,
            diffId: t,
            uri: n.inlineDiff.uri,
            inlineDiff: n.inlineDiff,
            composerMetadata: n.composerMetadata,
            change: {
              accepted: r,
              rejected: s
            },
            previousContent: s.join(`
`),
            updatedContent: r.join(`
`),
            source: dG.COMPOSER,
            file: n.inlineDiff.uri.toString(),
            range: {
              startLineNumber: n.inlineDiff.currentRange.startLineNumber,
              endLineNumber: n.inlineDiff.currentRange.endLineNumberExclusive,
              startColumn: 0,
              endColumn: -1
            },
            sourceContext: e?.sourceContext || "editor",
            partialInlineDiffFates: o
          }), this.remove(t, {
            closePromptBar: !0,
            accepted: !0
          });
        }
        rejectDiff(t, e, n) {
          const i = this.diffHandlers.get(t);
          if (!i) {
            this.removeInlineDiff(t);
            return;
          }
          e?.rejectSilently !== !0 && this.telemetryService.publicLogCapture(ddh, {
            generationUUID: i.inlineDiff.generationUUID
          });
          const r = this.getUndoResourceForInlineDiff(i.inlineDiff);
          this.pushUndoElement(new Vae("Undo Reject Diff", "undo-reject-diff", t, r, () => {}, () => {}), {
            breakConsolidation: e?.dontBreakConsolidation !== void 0 ? !e.dontBreakConsolidation : !0
          });
          const s = [];
          i instanceof CPe && (i.changes.forEach(a => {
            const l = i.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1),
              c = i.inlineDiff.originalTextLines.slice(a.removedLinesOriginalRange.startLineNumber - 1, a.removedLinesOriginalRange.endLineNumberExclusive - 1);
            s.push({
              removedLines: c,
              removedRange: {
                startLineNumber: a.removedLinesOriginalRange.startLineNumber,
                endLineNumberExclusive: a.removedLinesOriginalRange.endLineNumberExclusive
              },
              addedLines: l,
              addedRange: {
                startLineNumber: a.addedRange.startLineNumber,
                endLineNumberExclusive: a.addedRange.endLineNumberExclusive
              },
              fate: "rejected"
            });
          }), this.trackAcceptRejectDiffDetails("reject", i.changes ?? [], e?.sourceContext ?? "editor")), i.reject({
            rejectSilently: e?.rejectSilently
          }, n), i.callRejectCallback(), e?.rejectSilently || this._onDidRejectDiff.fire({
            diffId: t,
            uri: i.inlineDiff.uri,
            composerMetadata: i.composerMetadata,
            inlineDiff: i.inlineDiff,
            sourceContext: e?.sourceContext || "editor",
            partialInlineDiffFates: s
          });
          const o = i.inlineDiff.isNewlyCreatedCell === !0 ? this.tryCaptureNotebookCellDeletionInfo(i.inlineDiff) : void 0;
          if (this.remove(t, {
            closePromptBar: e?.close && e?.rejectSilently !== !0,
            accepted: !1,
            shouldStorePrevState: !1
          }), o) {
            const a = this.notebookService.getNotebookTextModel(o.notebookUri);
            a && (a.applyEdits([{
              editType: 1,
              index: o.cellIndex,
              count: 1,
              cells: []
            }], !0, void 0, () => {}, void 0, !1), this.pushUndoElement(new Vae("Undo Delete Notebook Cell", "undo-delete-notebook-cell", t, r, () => {
              this.notebookService.getNotebookTextModel(o.notebookUri)?.applyEdits([{
                editType: 1,
                index: o.cellIndex,
                count: 0,
                cells: [o.cellData]
              }], !0, void 0, () => {}, void 0, !1);
            }, () => {
              this.notebookService.getNotebookTextModel(o.notebookUri)?.applyEdits([{
                editType: 1,
                index: o.cellIndex,
                count: 1,
                cells: []
              }], !0, void 0, () => {}, void 0, !1);
            }), {}));
          }
        }
        trackAcceptRejectDiffDetails(t, e, n) {
          const i = new Map(),
            r = (o, a) => `${o}:${a}`,
            s = (o, a) => {
              const l = r(o, a);
              return i.has(l) || i.set(l, {
                linesAdded: 0,
                linesRemoved: 0
              }), i.get(l);
            };
          for (const o of e) {
            for (const a of o.addedLinesMetaData ?? []) if (a.composerGenerationID && a.toolCallID) {
              const l = s(a.composerGenerationID, a.toolCallID);
              l.linesAdded += 1;
            }
            for (const a of o.removedLinesMetaData ?? []) if (a.composerGenerationID && a.toolCallID) {
              const l = s(a.composerGenerationID, a.toolCallID);
              l.linesRemoved += 1;
            }
          }
          for (const [o, a] of i.entries()) {
            const [l, c] = o.split(":");
            this.analyticsService.trackEvent("composer.accept_reject_diff_details", {
              chatGenerationUUID: l,
              toolCallId: c,
              acceptOrReject: t,
              linesAdded: a.linesAdded,
              linesRemoved: a.linesRemoved,
              sourceContext: n
            });
          }
        }
        finishDiffSuccess(t) {
          const e = this.diffHandlers.get(t);
          e && e.finishSuccess();
        }
        addLineToDiff(t, e) {
          this.addLinesToDiff(t, [e]);
        }
        addLinesToDiff(t, e) {
          const n = this.diffHandlers.get(t);
          n && n.addLinesToDiff(e);
        }
        async streamDiff({
          uri: t,
          originalLineRange: e,
          hideDeletionViewZones: n,
          generationUUID: i,
          streamingLines: r,
          originalTextLines: s,
          originalLineTokens: o,
          extraContextLinesAbove: a,
          extraContextLinesBelow: l,
          prompt: c,
          diffIdCallback: u,
          doneCallback: d,
          cancelGenerationWithNoChangesCallback: h,
          rejectCallback: p,
          promptBarId: f,
          composerId: g
        }) {
          var _ = [];
          try {
            const S = {
                uri: t,
                generationUUID: i,
                currentRange: e,
                originalTextLines: s,
                originalLineTokens: o,
                prompt: c,
                hideDeletionViewZones: n,
                attachedToPromptBar: u !== void 0,
                extraContextLinesAbove: a,
                extraContextLinesBelow: l,
                composerId: g
              },
              k = qsf(_, new jbr(await this.textModelService.createModelReference(t, !0))),
              w = this.addDiff(S, k.value, f);
            k.transferOut(), w.activate(d, h, p), u !== void 0 && u(w.id);
            let T = !1,
              I = [];
            try {
              for await (const A of r) w.addLinesToDiff([A]), I.push(A);
            } catch {
              T = !0;
            }
            if (!T && f && u) {
              const A = t.path.split("/").pop() ?? "",
                P = A.includes(".") ? A.split(".").pop() ?? "" : "";
              let M = 0,
                N = 0;
              const O = w.changes ?? [];
              for (const $ of O) M += $.addedRange.endLineNumberExclusive - $.addedRange.startLineNumber, N += $.removedTextLines.length;
              const j = (g ? this.composerDataService?.getComposerDataIfLoaded(g) : void 0)?.modelConfig?.modelName ?? "default";
              this.analyticsService.trackEvent("cmdk.diff_displayed", {
                composerRequestID: i,
                composerId: g,
                fileExtension: P,
                promptBarID: f,
                linesAdded: M,
                linesRemoved: N,
                model: j
              });
            }
            T ? w.finishFailure() : w.finishSuccess();
          } catch (S) {
            var b = S,
              y = !0;
          } finally {
            zsf(_, b, y);
          }
        }
        pushUndoElement(t, e) {
          if (e.breakConsolidation === !0) {
            this.undoRedoService.pushElement(t);
            return;
          }
          const n = this.undoRedoService.getLastElement(t.resource);
          n instanceof Vae ? n.push(t) : this.undoRedoService.pushElement(t);
        }
        dispose() {
          super.dispose();
          for (const t of this.diffHandlers.values()) t.dispose();
          this.diffHandlers.clear(), this._onDidChangeDiffInfos.fire();
        }
        updateComposerMetadata(t, e) {
          this.updateInlineDiffProperty(t, "composerMetadata", e);
          const n = this.diffHandlers.get(t);
          n && (n.composerMetadata = e);
        }
        firePartialDiffCompletionEvent(t) {
          this._onDidAcceptDiff.fire(t);
        }
        async addDecorationsOnlyDiff(t, e, n) {
          const i = await this.textModelService.createModelReference(t.uri, e),
            r = this.inlineDiffs.value.find(a => a.uri.toString() === t.uri.toString());
          if (r) {
            if (n) {
              i.dispose();
              return;
            }
            this.remove(r.id);
          }
          const s = this.instantiationService.createInstance(CPe, i, t, void 0);
          if (this.diffHandlers.set(s.id, s), t.composerMetadata !== void 0 && this._dirtyDiffIds.add(s.id), !s.tryDeferDiffState()) {
            const a = s.getDiffState(!0, "agent_write", t.composerMetadata?.composerGenerationID, t.toolCallId);
            s.inlineDiff.changes = a.changes, s.inlineDiff.activeLine = a.activeLine, s.inlineDiff.pendingRange = a.pendingRange, cil(s.inlineDiff.originalTextLines, s.inlineDiff.newTextLines, a.changes);
          }
          this.updateInlineDiff(Epe(s.inlineDiff)), s.computeDecorations(), this._onDidChangeDiffInfos.fire(), t.composerMetadata && this.updateComposerMetadata(s.id, t.composerMetadata);
          const o = {
            uri: t.uri,
            diffId: s.id,
            composerMetadata: t.composerMetadata
          };
          return this._onDidAddDiff.fire(o), s;
        }
        getPromptBarCurrentRange(t, e) {
          if (t === void 0) return;
          const n = this.inlineDiffs.value.find(r => r.id === t.diffId);
          if (n !== void 0) if (e) {
            const r = e.getLineCount();
            if (!(n.currentRange.startLineNumber === 1 && n.currentRange.endLineNumberExclusive === r + 1)) return n.currentRange;
          } else return n.currentRange;
          const i = e?.getDecorationRange(t.currentRangeDecorationId);
          if (i) return {
            startLineNumber: i.startLineNumber,
            endLineNumberExclusive: i.endLineNumber + 1
          };
        }