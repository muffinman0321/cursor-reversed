addDiff(e, t, n) {
          const i = this.instantiationService.createInstance(Lbe, t, e, n);
          this.diffHandlers.set(i.id, i), this._onDidChangeDiffInfos.fire();
          const r = i.id;
          e.composerMetadata !== void 0 && this._dirtyDiffIds.add(r);
          const s = {
            uri: e.uri,
            diffId: r,
            composerMetadata: e.composerMetadata
          };
          this._onDidAddDiff.fire(s);
          let o,
            a = !1,
            c = n ? this._getPromptBar(n) : void 0;
          const l = Qhh(r),
            u = new bZ("Undo Create Diff", "undo-create-diff", r, t.object.textEditorModel.uri, async () => {
              try {
                const h = this.diffHandlers.get(r);
                if (!h) return;
                await this.setStoredInlineDiff(l, h.inlineDiff).catch(p => console.error("[inlineDiff] Error storing undo data:", p)), this.cancelInUndo(r), c = n ? this._getPromptBar(n) : void 0, c?.diffId === h.id && (a = !0), this._remove(h), this._onDidRemoveDiffFromUndoRedo.fire({
                  diffInfo: {
                    uri: e.uri,
                    diffId: r,
                    composerMetadata: h.composerMetadata
                  },
                  accepted: !1
                });
              } catch (h) {
                console.error("[inlineDiff] Error retrieving undo data:", h);
              }
            }, async () => {
              let h;
              try {
                const p = await this.getStoredInlineDiff(l);
                p ? (h = await this.textModelService.createModelReference(e.uri), o = this.instantiationService.createInstance(Lbe, h, {
                  ...p,
                  id: r
                }, n), h = void 0, this.diffHandlers.set(r, o), this._onDidChangeDiffInfos.fire(), this._onDidAddDiffFromUndoRedo.fire({
                  uri: e.uri,
                  diffId: r,
                  composerMetadata: o.composerMetadata
                }), a && c && this.cmdKStateService.replacePromptBar(c)) : console.error("[inlineDiff] No stored data found for create diff redo");
              } catch (p) {
                console.error("[inlineDiff] Error in redo operation:", p);
              } finally {
                h?.dispose(), this.setStoredInlineDiff(l, void 0).catch(p => console.error("[inlineDiff] Error cleaning up redo data:", p));
              }
            });
          return this.pushUndoElement(u, {}), i;
        }
        cancelDiff(e) {
          const t = this.diffHandlers.get(e);
          if (!t) {
            this.removeInlineDiff(e);
            return;
          }
          t.cancel(), t.finishFailure();
        }
        setDiff(e, t) {
          const n = this.diffHandlers.get(e);
          n && n.setDiff(t);
        }
        cancelInUndo(e) {
          const t = this.diffHandlers.get(e);
          t && t.cancelInUndo();
        }
        findClosestChange(e, t) {
          const n = this.diffHandlers.get(e);
          if (n && n instanceof Lbe) return n.findClosestChange(t);
        }
        acceptPartialDiff(e, t) {
          const n = this.diffHandlers.get(e);
          if (!n) return !1;
          this.telemetryService.publicLogCapture("inlineDiffAcceptPartial", {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new bZ("Undo Accept Partial Diff", "undo-accept-partial-diff", e, i, () => {}, () => {}), {
            breakConsolidation: !0
          });
          let r = [],
            s = [];
          if (n instanceof Lbe) {
            const a = n.findClosestChange(t);
            r = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1), s = [...a.removedTextLines];
          }
          const o = n.acceptPartialDiff(t);
          return this._onDidAcceptPartialDiff.fire({
            inlineDiff: n.inlineDiff,
            requestId: n.inlineDiff.generationUUID,
            file: n.inlineDiff.uri.toString(),
            previousContent: s.join(`
`),
            updatedContent: r.join(`
`),
            source: a4.COMPOSER,
            range: {
              startLineNumber: n.inlineDiff.currentRange.startLineNumber,
              endLineNumber: n.inlineDiff.currentRange.endLineNumberExclusive,
              startColumn: 0,
              endColumn: -1
            },
            diffInfo: {
              diffId: e,
              uri: n.inlineDiff.uri,
              composerMetadata: n.composerMetadata
            },
            isDone: o,
            change: {
              accepted: r,
              rejected: s
            }
          }), o && this.remove(e, {
            closePromptBar: !0,
            accepted: !0,
            shouldStorePrevState: !1
          }), o;
        }
        rejectPartialDiff(e, t) {
          const n = this.diffHandlers.get(e);
          if (!n) return !1;
          this.telemetryService.publicLogCapture("inlineDiffRejectPartial", {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new bZ("Undo Reject Partial Diff", "undo-reject-partial-diff", e, i, () => {}, () => {}), {
            breakConsolidation: !0
          });
          let r = [],
            s = [];
          if (n instanceof Lbe) {
            const a = n.findClosestChange(t);
            s = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1), r = [...a.removedTextLines];
          }
          const o = n.rejectPartialDiff(t);
          return o && this.remove(e, {
            accepted: !1,
            shouldStorePrevState: !1
          }), this._onDidRejectPartialDiff.fire({
            diffInfo: {
              diffId: e,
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
        acceptDiff(e, t) {
          const n = this.diffHandlers.get(e);
          if (!n) return;
          this.telemetryService.publicLogCapture(Qtl, {
            generationUUID: n.inlineDiff.generationUUID
          });
          const i = this.getUndoResourceForInlineDiff(n.inlineDiff);
          this.pushUndoElement(new bZ("Undo Accept Diff", "undo-accept-diff", e, i, () => {}, () => {}), {
            breakConsolidation: t?.dontBreakConsolidation !== void 0 ? !t.dontBreakConsolidation : !0
          });
          let r = [],
            s = [];
          const o = [];
          n instanceof Lbe && (n.changes.forEach(a => {
            const c = n.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1),
              l = n.inlineDiff.originalTextLines.slice(a.removedLinesOriginalRange.startLineNumber - 1, a.removedLinesOriginalRange.endLineNumberExclusive - 1);
            r.push(...c), s.push(...l), o.push({
              removedLines: l,
              removedRange: {
                startLineNumber: a.removedLinesOriginalRange.startLineNumber,
                endLineNumberExclusive: a.removedLinesOriginalRange.endLineNumberExclusive
              },
              addedLines: c,
              addedRange: {
                startLineNumber: a.addedRange.startLineNumber,
                endLineNumberExclusive: a.addedRange.endLineNumberExclusive
              },
              fate: "accepted"
            });
          }), this.trackAcceptRejectDiffDetails("accept", n.changes ?? [], t?.sourceContext ?? "editor")), n.accept(), this._onDidAcceptDiff.fire({
            requestId: n.inlineDiff.generationUUID,
            diffId: e,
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
            source: a4.COMPOSER,
            file: n.inlineDiff.uri.toString(),
            range: {
              startLineNumber: n.inlineDiff.currentRange.startLineNumber,
              endLineNumber: n.inlineDiff.currentRange.endLineNumberExclusive,
              startColumn: 0,
              endColumn: -1
            },
            sourceContext: t?.sourceContext || "editor",
            partialInlineDiffFates: o
          }), this.remove(e, {
            closePromptBar: !0,
            accepted: !0
          });
        }
        rejectDiff(e, t, n) {
          const i = this.diffHandlers.get(e);
          if (!i) {
            this.removeInlineDiff(e);
            return;
          }
          t?.rejectSilently !== !0 && this.telemetryService.publicLogCapture(Jtl, {
            generationUUID: i.inlineDiff.generationUUID
          });
          const r = this.getUndoResourceForInlineDiff(i.inlineDiff);
          this.pushUndoElement(new bZ("Undo Reject Diff", "undo-reject-diff", e, r, () => {}, () => {}), {
            breakConsolidation: t?.dontBreakConsolidation !== void 0 ? !t.dontBreakConsolidation : !0
          });
          const s = [];
          i instanceof Lbe && (i.changes.forEach(a => {
            const c = i.inlineDiff.newTextLines.slice(a.addedRange.startLineNumber - 1, a.addedRange.endLineNumberExclusive - 1),
              l = i.inlineDiff.originalTextLines.slice(a.removedLinesOriginalRange.startLineNumber - 1, a.removedLinesOriginalRange.endLineNumberExclusive - 1);
            s.push({
              removedLines: l,
              removedRange: {
                startLineNumber: a.removedLinesOriginalRange.startLineNumber,
                endLineNumberExclusive: a.removedLinesOriginalRange.endLineNumberExclusive
              },
              addedLines: c,
              addedRange: {
                startLineNumber: a.addedRange.startLineNumber,
                endLineNumberExclusive: a.addedRange.endLineNumberExclusive
              },
              fate: "rejected"
            });
          }), this.trackAcceptRejectDiffDetails("reject", i.changes ?? [], t?.sourceContext ?? "editor")), i.reject({
            rejectSilently: t?.rejectSilently
          }, n), i.callRejectCallback(), t?.rejectSilently || this._onDidRejectDiff.fire({
            diffId: e,
            uri: i.inlineDiff.uri,
            composerMetadata: i.composerMetadata,
            inlineDiff: i.inlineDiff,
            sourceContext: t?.sourceContext || "editor",
            partialInlineDiffFates: s
          });
          const o = i.inlineDiff.isNewlyCreatedCell === !0 ? this.tryCaptureNotebookCellDeletionInfo(i.inlineDiff) : void 0;
          if (this.remove(e, {
            closePromptBar: t?.close && t?.rejectSilently !== !0,
            accepted: !1,
            shouldStorePrevState: !1
          }), o) {
            const a = this.notebookService.getNotebookTextModel(o.notebookUri);
            a && (a.applyEdits([{
              editType: 1,
              index: o.cellIndex,
              count: 1,
              cells: []
            }], !0, void 0, () => {}, void 0, !1), this.pushUndoElement(new bZ("Undo Delete Notebook Cell", "undo-delete-notebook-cell", e, r, () => {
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
        trackAcceptRejectDiffDetails(e, t, n) {
          const i = new Map(),
            r = (o, a) => `${o}:${a}`,
            s = (o, a) => {
              const c = r(o, a);
              return i.has(c) || i.set(c, {
                linesAdded: 0,
                linesRemoved: 0
              }), i.get(c);
            };
          for (const o of t) {
            for (const a of o.addedLinesMetaData ?? []) if (a.composerGenerationID && a.toolCallID) {
              const c = s(a.composerGenerationID, a.toolCallID);
              c.linesAdded += 1;
            }
            for (const a of o.removedLinesMetaData ?? []) if (a.composerGenerationID && a.toolCallID) {
              const c = s(a.composerGenerationID, a.toolCallID);
              c.linesRemoved += 1;
            }
          }
          for (const [o, a] of i.entries()) {
            const [c, l] = o.split(":");
            this.analyticsService.trackEvent("composer.accept_reject_diff_details", {
              chatGenerationUUID: c,
              toolCallId: l,
              acceptOrReject: e,
              linesAdded: a.linesAdded,
              linesRemoved: a.linesRemoved,
              sourceContext: n
            });
          }
        }
        finishDiffSuccess(e) {
          const t = this.diffHandlers.get(e);
          t && t.finishSuccess();
        }
        addLineToDiff(e, t) {
          this.addLinesToDiff(e, [t]);
        }
        addLinesToDiff(e, t) {
          const n = this.diffHandlers.get(e);
          n && n.addLinesToDiff(t);
        }
        async streamDiff({
          uri: e,
          originalLineRange: t,
          hideDeletionViewZones: n,
          generationUUID: i,
          streamingLines: r,
          originalTextLines: s,
          originalLineTokens: o,
          extraContextLinesAbove: a,
          extraContextLinesBelow: c,
          prompt: l,
          diffIdCallback: u,
          doneCallback: h,
          cancelGenerationWithNoChangesCallback: p,
          rejectCallback: g,
          promptBarId: f,
          composerId: v
        }) {
          var b = [];
          try {
            const E = {
                uri: e,
                generationUUID: i,
                currentRange: t,
                originalTextLines: s,
                originalLineTokens: o,
                prompt: l,
                hideDeletionViewZones: n,
                attachedToPromptBar: u !== void 0,
                extraContextLinesAbove: a,
                extraContextLinesBelow: c,
                composerId: v
              },
              x = Jhh(b, new kFt(await this.textModelService.createModelReference(e, !0))),
              A = this.addDiff(E, x.value, f);
            x.transferOut(), A.activate(h, p, g), u !== void 0 && u(A.id);
            let M = !1,
              D = [];
            try {
              for await (const L of r) A.addLinesToDiff([L]), D.push(L);
            } catch {
              M = !0;
            }
            if (!M && f && u) {
              const L = e.path.split("/").pop() ?? "",
                O = L.includes(".") ? L.split(".").pop() ?? "" : "";
              let F = 0,
                H = 0;
              const B = A.changes ?? [];
              for (const q of B) F += q.addedRange.endLineNumberExclusive - q.addedRange.startLineNumber, H += q.removedTextLines.length;
              const j = (v ? this.composerDataService?.getComposerDataIfLoaded(v) : void 0)?.modelConfig?.modelName ?? "default";
              this.analyticsService.trackEvent("cmdk.diff_displayed", {
                composerRequestID: i,
                composerId: v,
                fileExtension: O,
                promptBarID: f,
                linesAdded: F,
                linesRemoved: H,
                model: j
              });
            }
            M ? A.finishFailure() : A.finishSuccess();
          } catch (E) {
            var y = E,
              w = !0;
          } finally {
            eph(b, y, w);
          }
        }
        pushUndoElement(e, t) {
          if (t.breakConsolidation === !0) {
            this.undoRedoService.pushElement(e);
            return;
          }
          const n = this.undoRedoService.getLastElement(e.resource);
          n instanceof bZ ? n.push(e) : this.undoRedoService.pushElement(e);
        }
        dispose() {
          super.dispose();
          for (const e of this.diffHandlers.values()) e.dispose();
          this.diffHandlers.clear(), this._onDidChangeDiffInfos.fire();
        }
        updateComposerMetadata(e, t) {
          this.updateInlineDiffProperty(e, "composerMetadata", t);
          const n = this.diffHandlers.get(e);
          n && (n.composerMetadata = t);
        }
        firePartialDiffCompletionEvent(e) {
          this._onDidAcceptDiff.fire(e);
        }
        async addDecorationsOnlyDiff(e, t, n) {
          const i = await this.textModelService.createModelReference(e.uri, t),
            r = this.inlineDiffs.value.find(a => a.uri.toString() === e.uri.toString());
          if (r) {
            if (n) {
              i.dispose();
              return;
            }
            this.remove(r.id);
          }
          const s = this.instantiationService.createInstance(Lbe, i, e, void 0);
          if (this.diffHandlers.set(s.id, s), e.composerMetadata !== void 0 && this._dirtyDiffIds.add(s.id), !s.tryDeferDiffState()) {
            const a = s.getDiffState(!0, "agent_write", e.composerMetadata?.composerGenerationID, e.toolCallId);
            s.inlineDiff.changes = a.changes, s.inlineDiff.activeLine = a.activeLine, s.inlineDiff.pendingRange = a.pendingRange, gSo(s.inlineDiff.originalTextLines, s.inlineDiff.newTextLines, a.changes);
          }
          this.updateInlineDiff(Dte(s.inlineDiff)), s.computeDecorations(), this._onDidChangeDiffInfos.fire(), e.composerMetadata && this.updateComposerMetadata(s.id, e.composerMetadata);
          const o = {
            uri: e.uri,
            diffId: s.id,
            composerMetadata: e.composerMetadata
          };
          return this._onDidAddDiff.fire(o), s;
        }
        getPromptBarCurrentRange(e, t) {
          if (e === void 0) return;
          const n = this.inlineDiffs.value.find(r => r.id === e.diffId);
          if (n !== void 0) if (t) {
            const r = t.getLineCount();
            if (!(n.currentRange.startLineNumber === 1 && n.currentRange.endLineNumberExclusive === r + 1)) return n.currentRange;
          } else return n.currentRange;
          const i = t?.getDecorationRange(e.currentRangeDecorationId);
          if (i) return {
            startLineNumber: i.startLineNumber,
            endLineNumberExclusive: i.endLineNumber + 1
          };
        }