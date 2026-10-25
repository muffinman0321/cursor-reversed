CPe = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
          super(), this.inlineDiffService = i, this.undoRedoService = r, this.configurationService = s, this.notebookService = o, this.cppService = a, this.aiService = l, this.cmdKStateService = c, this.experimentService = u, this.composerDataService = d, this.diffDecorationVisibilityService = h, this.editorHostPolicy = p, this.cachedDecorationIDs = [], this.hasShownThresholdNotification = !1, this.numAcceptedPartialDiffs = 0, this.numRejectedPartialDiffs = 0, this.isApplyingPartialRejectEdit = !1, this.changeFates = new Map(), this.active = !1, this.lastEdits = [], this.agentEditedTextLines = void 0, this.isDiffStateDeferred = !1, this.modelRef = t, this._register(this.diffDecorationVisibilityService.onDidChangeGlobal(() => {
            this.computeDecorations();
          })), this.promptBarId = n, this.composerMetadata = e.composerMetadata, this.toolCallId = e.toolCallId;
          let f = e.cellId;
          if (!f && e.uri.scheme === Mt.vscodeNotebookCell) {
            const _ = RM.parse(e.uri);
            if (_) {
              const b = this.notebookService.getNotebookTextModel(_.notebook);
              if (b) {
                const y = b.cells.find(S => S.handle === _.handle);
                y && y.metadata && "id" in y.metadata && typeof y.metadata.id == "string" && (f = y.metadata.id);
              }
            }
          }
          this.inlineDiff = {
            id: xi(),
            changes: [],
            activeLine: void 0,
            pendingRange: {
              startLineNumber: 1,
              endLineNumberExclusive: e.currentRange.endLineNumberExclusive - e.currentRange.startLineNumber + 1
            },
            newTextLines: e.newTextLines ?? [],
            onAccept: void 0,
            onReject: void 0,
            canUndoUpdates: !0,
            showNativeAcceptReject: !1,
            cellId: f,
            ...e
          };
          const g = s.onDidChangeConfiguration(_ => {
            _.affectsConfiguration(JOe) && this.computeDecorations();
          });
          if (this._register(g), e.attachedToPromptBar) {
            const _ = e.lastPromptBarCurrentRange ?? {
                startLineNumber: e.currentRange.startLineNumber,
                endLineNumberExclusive: e.currentRange.endLineNumberExclusive
              },
              b = this.modelRef.object.textEditorModel.deltaDecorations([], [{
                range: {
                  startLineNumber: _.startLineNumber,
                  endLineNumber: _.endLineNumberExclusive - 1,
                  startColumn: 1,
                  endColumn: this.modelRef.object.textEditorModel.getLineMaxColumn(_.endLineNumberExclusive - 1)
                },
                options: {
                  description: "promptBar-tracking-range",
                  isWholeLine: !0
                }
              }])[0];
            n && (this.cmdKStateService.updatePromptBar(n, "diffId", this.inlineDiff.id), this.cmdKStateService.updatePromptBar(n, "currentRangeDecorationId", b));
          }
          this._register(t.object.textEditorModel.onDidChangeContent(_ => {
            for (const b of _.changes) switch (pNk(this.inlineDiff.currentRange, b.range)) {
              case IEi.After:
                {
                  if (!this.isDiffStateDeferred && this.changes.length > 0) {
                    const S = this.changes[this.changes.length - 1];
                    if (this.inlineDiff.currentRange.startLineNumber + S.addedRange.endLineNumberExclusive - 1 === b.range.startLineNumber && (S.removedTextLines.join(_.eol) === b.text || S.removedTextLines.join(_.eol) + _.eol === b.text) && b.range.startColumn === 1 && b.range.startLineNumber === this.inlineDiff.currentRange.endLineNumberExclusive) {
                      this.inlineDiff.newTextLines = this.inlineDiff.newTextLines.concat(S.removedTextLines), this.inlineDiff.currentRange = new md(this.inlineDiff.currentRange.startLineNumber, this.inlineDiff.currentRange.endLineNumberExclusive + S.removedTextLines.length), this.changes.pop(), this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
                      return;
                    }
                  }
                  break;
                }
              case IEi.Before:
                {
                  const S = b.text.split(`
`).length - (b.range.endLineNumber - b.range.startLineNumber + 1);
                  this.inlineDiff.currentRange = new md(this.inlineDiff.currentRange.startLineNumber + S, this.inlineDiff.currentRange.endLineNumberExclusive + S), this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
                  break;
                }
              case IEi.Overlap:
                {
                  if (this.active) continue;
                  this.processOverlapEdit(b, _.eol, _.changes.length === 1);
                  break;
                }
            }
          })), this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
        }
        getChangeHash(t) {
          return `${t.removedLinesOriginalRange.startLineNumber}-${t.removedLinesOriginalRange.endLineNumberExclusive}-${t.addedRange.startLineNumber}-${t.addedRange.endLineNumberExclusive}`;
        }
        getUndoResourceForUri(t) {
          return t.scheme !== Mt.vscodeNotebookCell ? t : RM.parse(t)?.notebook ?? t;
        }
        get id() {
          return this.inlineDiff.id;
        }
        processOverlapEdit(t, e, n) {
          const i = this.lastEdits.find(S => S.range.startLineNumber === t.range.startLineNumber && S.range.startColumn === t.range.startColumn && S.range.endLineNumber === t.range.endLineNumber && S.range.endColumn === t.range.endColumn && (S.text ?? "") === t.text);
          if (i) {
            this.lastEdits = this.lastEdits.filter(S => S !== i);
            return;
          }
          let r = t.text,
            s = t.range.startColumn,
            o = t.range.endColumn,
            a = this.inlineDiff.currentRange.startLineNumber,
            l = t.range.startLineNumber - this.inlineDiff.currentRange.startLineNumber + 1;
          const c = l >= 1 && t.range.endLineNumber - this.inlineDiff.currentRange.startLineNumber + 1 <= this.inlineDiff.newTextLines.length;
          l < 1 && (l = 1, s = 1, r.includes(e) ? (r = r.split(e).slice(1).join(e), a = t.range.startLineNumber + 1) : (console.warn("We technically have a bug here if the line is not at the start... To fix it we'd need some magic tho like remembering the entire state of the document... so we'll ignore it for now"), a = t.range.startLineNumber));
          let u = t.range.endLineNumber - this.inlineDiff.currentRange.startLineNumber + 1,
            d = !1;
          u > this.inlineDiff.newTextLines.length && (u = this.inlineDiff.newTextLines.length, o = this.inlineDiff.newTextLines[u - 1].length + 1, r.includes(e) ? r = r.split(e).slice(0, -1).join(e) : (console.warn("We technically have a bug here if the line is not at the start... To fix it we'd need some magic tho like remembering the entire state of the document... so we'll ignore it for now"), d = !0));
          const h = this.applyEditToLines(this.inlineDiff.newTextLines, {
            startLineIndex: l,
            endLineIndexInclusive: u,
            startColumn: s,
            endColumn: o,
            text: r,
            eol: e
          });
          d && h.length > 0 && h[h.length - 1] === "" && h.pop();
          const p = new md(a, a + h.length);
          if (dNk(this.isDiffStateDeferred, this.agentEditedTextLines, h)) {
            this.agentEditedTextLines = void 0, this.inlineDiff.currentRange = p, this.inlineDiff.newTextLines = h, this.inlineDiff.changes = [], this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
            return;
          }
          const f = (S, k, w) => {
              let T = [],
                I = [],
                A = 0;
              for (const P of k) {
                let M = 0,
                  N = !1;
                for (const O of S) {
                  const U = fil(O.removedLinesOriginalRange, P.removedLinesOriginalRange);
                  for (let W = U.startLineNumber; W < U.endLineNumberExclusive; W++) {
                    N = !0;
                    let z = O.removedLinesMetaData ? O.removedLinesMetaData[W - O.removedLinesOriginalRange.startLineNumber] : void 0;
                    z && (P.removedLinesMetaData[W - P.removedLinesOriginalRange.startLineNumber] = z);
                  }
                  const j = {
                      startLineNumber: O.addedRange.startLineNumber - M,
                      endLineNumberExclusive: O.addedRange.endLineNumberExclusive - M
                    },
                    $ = {
                      startLineNumber: P.addedRange.startLineNumber - A,
                      endLineNumberExclusive: P.addedRange.endLineNumberExclusive - A
                    },
                    H = fil(j, $);
                  for (let W = H.startLineNumber; W < H.endLineNumberExclusive; W++) {
                    const z = this.inlineDiff.newTextLines[W + M - 1],
                      K = h[W + A - 1];
                    if (!w && z !== K) continue;
                    N = !0;
                    let G = O.addedLinesMetaData ? O.addedLinesMetaData[W + M - O.addedRange.startLineNumber] : void 0;
                    G && (P.addedLinesMetaData[W + A - P.addedRange.startLineNumber] = G);
                  }
                  M += O.addedRange.endLineNumberExclusive - O.addedRange.startLineNumber, M -= O.removedLinesOriginalRange.endLineNumberExclusive - O.removedLinesOriginalRange.startLineNumber;
                }
                A += P.addedRange.endLineNumberExclusive - P.addedRange.startLineNumber, A -= P.removedLinesOriginalRange.endLineNumberExclusive - P.removedLinesOriginalRange.startLineNumber, T.push(P), I.push(!N);
              }
              return {
                finalChanges: T,
                userChanges: I
              };
            },
            g = (S, k) => {
              if (!S || S.length === 0) return;
              let w,
                T = -1;
              for (let I = 0; I < S.length; I++) if (S[I].composerGenerationID) {
                w = S[I], T = I;
                break;
              }
              if (!w && k && (w = k, T = 0, S[0] = k), !!w) {
                for (let I = T - 1; I >= 0 && !S[I].composerGenerationID; I--) S[I] = w;
                for (let I = T + 1; I < S.length; I++) S[I].composerGenerationID ? w = S[I] : S[I] = w;
                return w;
              }
            },
            _ = this.composerMetadata?.composerId;
          let b = _ ? this.composerDataService.getComposerDataIfLoaded(_) : void 0,
            y = [];
          if (dm(this.agentEditedTextLines, h)) {
            this.agentEditedTextLines = void 0;
            const S = this._timedDiffState(this.inlineDiff.originalTextLines, h, !0, "agent_write", this.composerMetadata?.composerGenerationID, this.toolCallId);
            y = f(this.changes, S.changes, !1).finalChanges;
          } else if (b?.isNAL) {
            const S = b.status !== "generating";
            let k;
            if (S && !this.isApplyingPartialRejectEdit) {
              let w = !1,
                T = 0;
              for (const I of this.changes) {
                const A = I.addedRange.startLineNumber,
                  P = I.addedRange.endLineNumberExclusive,
                  M = P - A,
                  N = I.removedLinesOriginalRange.endLineNumberExclusive - I.removedLinesOriginalRange.startLineNumber;
                if (l < P && u >= A) {
                  w = !0;
                  break;
                }
                P <= l && (T += M - N);
              }
              if (!w) {
                const I = l - T,
                  A = u - T;
                I >= 1 && A <= this.inlineDiff.originalTextLines.length && (this.inlineDiff.originalTextLines = this.applyEditToLines(this.inlineDiff.originalTextLines, {
                  startLineIndex: I,
                  endLineIndexInclusive: A,
                  startColumn: s,
                  endColumn: o,
                  text: r,
                  eol: e
                }), n && c && (k = hNk(this.changes, l, u, h.length - this.inlineDiff.newTextLines.length)));
              }
            }
            if (k) y = k;else {
              const w = this._timedDiffState(this.inlineDiff.originalTextLines, h, !0, "user_edit", this.composerMetadata?.composerGenerationID, this.toolCallId);
              y = f(this.changes, w.changes, !0).finalChanges;
              for (const T of y) {
                let I;
                T.removedLinesOriginalRange.startLineNumber !== T.removedLinesOriginalRange.endLineNumberExclusive && (I = g(T.removedLinesMetaData, void 0)), T.addedRange.startLineNumber !== T.addedRange.endLineNumberExclusive && (I = g(T.addedLinesMetaData, I));
              }
            }
          } else y = this._timedDiffState(this.inlineDiff.originalTextLines, h, !0, "user_edit").changes;
          if (this.inlineDiff.currentRange = p, this.inlineDiff.newTextLines = h, this.inlineDiff.changes = y, this.changes.length === 0) {
            this.remove();
            return;
          }
          this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
        }
        applyEditToLines(t, e) {
          const i = (t[e.startLineIndex - 1].slice(0, e.startColumn - 1) + e.text + t[e.endLineIndexInclusive - 1].slice(e.endColumn - 1)).split(e.eol);
          return [...t.slice(0, e.startLineIndex - 1), ...i, ...t.slice(e.endLineIndexInclusive)];
        }
        finishFailure() {
          if (!this.active) return;
          let t = !0;
          for (let n = 0; n < this.inlineDiff.newTextLines.length; n++) if (this.inlineDiff.newTextLines[n] !== this.inlineDiff.originalTextLines[n]) {
            t = !1;
            break;
          }
          if (t) {
            this.inlineDiffService.remove(this.inlineDiff.id), this._cancelGenerationWithNoChanges();
            return;
          }
          const e = this.getDiffState(!1, "agent_write");
          this.inlineDiff.newTextLines = e.newFullRangeTextLines, this.handleDiffState(e), this.computeDecorations(), this._finish();
        }
        finishSuccess() {
          if (!this.active) return;
          const t = this.getDiffState(!0, "agent_write");
          this.handleDiffState(t), cil(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, this.changes), this.computeDecorations(), this._finish();
        }
        reject(t, e) {
          const n = this.getUndoResourceForUri(this.inlineDiff.uri),
            i = [];
          this.cppService.shouldNotTriggerFromInlineDiffReject = !0, setTimeout(() => {
            this.cppService.shouldNotTriggerFromInlineDiffReject = !1;
          }, 1e3);
          for (const a of this.changes) {
            let l = a.removedTextLines.join(this.modelRef.object.textEditorModel.getEOL());
            const c = this.getGreenRange(a);
            a.addedRange.startLineNumber === a.addedRange.endLineNumberExclusive && (l += this.modelRef.object.textEditorModel.getEOL());
            const u = {
              range: c,
              text: l,
              forceMoveMarkers: !0
            };
            i.push(u);
          }
          this.inlineDiffService.recordRejectEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId,
            actorRequestId: e,
            silent: t?.rejectSilently
          }), t?.rejectSilently !== !0 && this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "reject", {
            numPartiallyAccepted: this.numAcceptedPartialDiffs,
            numPartiallyRejected: this.numRejectedPartialDiffs,
            numUnresolved: this.changes.length
          });
          const r = [];
          try {
            r.push(...this.modelRef.object.textEditorModel.applyEdits(i, !0));
          } catch (a) {
            console.warn("Weird undo edit bug that I don't like... But if it for the cursor state only then it is probably fine?", a);
          }
          this.inlineDiffService.recordAfterRejectEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId
          }), this.removeDecorations(), this.inlineDiffService.removeInlineDiff(this.inlineDiff.id);
          const s = this.cmdKStateService.getPromptBarByDiffId(this.inlineDiff.id);
          s && (this.inlineDiff.lastPromptBarCurrentRange = this.inlineDiffService.getPromptBarCurrentRange(s, this.modelRef.object.textEditorModel));
          const o = new Vae("Undo Reject Suggestion", "undo-reject-suggestion", this.inlineDiff.id, n, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(r);
            } catch (a) {
              console.error("[inlineDiff] Error retrieving undo data:", a);
            }
          }, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(i);
            } catch (a) {
              console.error("[inlineDiff] Error retrieving undo data:", a);
            }
          });
          this.inlineDiffService.pushUndoElement(o, {});
        }
        cancel() {
          this.inlineDiffService.recordCancelEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId
          }), this.aiService.getGenerationMetadata(this.inlineDiff.generationUUID)?.type !== "composer" && this.aiService.removeInprogressAIGeneration(this.inlineDiff.generationUUID);
        }
        compileAndFirePartialHistory() {
          if (this.changeFates.size === 0 || !this.composerMetadata) return;
          const t = [],
            e = Array.from(this.changeFates.entries()).sort(([n, i], [r, s]) => i.removedRange.startLineNumber - s.removedRange.startLineNumber);
          for (const [n, i] of e) t.push(i);
          if (this.numAcceptedPartialDiffs > 0 || this.numRejectedPartialDiffs > 0) {
            const n = this.numAcceptedPartialDiffs > 0 && this.numRejectedPartialDiffs > 0 ? "partially_accepted" : this.numAcceptedPartialDiffs > 0 ? "fully_accepted" : "fully_rejected";
            this.inlineDiffService.firePartialDiffCompletionEvent({
              requestId: this.inlineDiff.generationUUID,
              diffId: this.inlineDiff.id,
              uri: this.inlineDiff.uri,
              inlineDiff: this.inlineDiff,
              composerMetadata: this.composerMetadata,
              change: {
                accepted: [],
                rejected: []
              },
              previousContent: "",
              updatedContent: "",
              source: dG.COMPOSER,
              file: this.inlineDiff.uri.toString(),
              range: {
                startLineNumber: this.inlineDiff.currentRange.startLineNumber,
                endLineNumber: this.inlineDiff.currentRange.endLineNumberExclusive,
                startColumn: 0,
                endColumn: -1
              },
              sourceContext: "composer",
              partialInlineDiffFates: t
            });
          }
        }
        remove() {
          this.compileAndFirePartialHistory(), this.removeDecorations(), this.inlineDiffService.removeInlineDiff(this.inlineDiff.id), this.dispose();
        }
        add() {
          this.computeDecorations(), this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff));
        }
        getGreenRange(t) {
          const e = this.modelRef.object.textEditorModel,
            n = e.getLineCount();
          if (t.removedTextLines.length === 0) {
            let i = this.inlineDiff.currentRange.startLineNumber + t.addedRange.startLineNumber - 1,
              r = this.inlineDiff.currentRange.startLineNumber + t.addedRange.endLineNumberExclusive - 1;
            if (r <= n) return new zt(i, 1, r, 1);
            {
              r = n;
              let s = 1;
              return i > 1 && (i--, s = e.getLineMaxColumn(i)), new zt(i, s, r, e.getLineMaxColumn(r));
            }
          } else {
            const i = this.inlineDiff.currentRange.startLineNumber + t.addedRange.endLineNumberExclusive - 1 - 1,
              r = Math.min(i, n);
            return t.addedRange.endLineNumberExclusive === t.addedRange.startLineNumber ? new zt(this.inlineDiff.currentRange.startLineNumber + t.addedRange.startLineNumber - 1, 1, this.inlineDiff.currentRange.startLineNumber + t.addedRange.startLineNumber - 1, 1) : new zt(this.inlineDiff.currentRange.startLineNumber + t.addedRange.startLineNumber - 1, 1, r, this.modelRef.object.textEditorModel.getLineMaxColumn(r));
          }
        }
        rejectPartialDiff(t) {
          const e = this.getUndoResourceForUri(this.inlineDiff.uri),
            n = this.findClosestChangeIndex(t),
            i = this.changes[n];
          this.inlineDiffService.trackAcceptRejectDiffDetails("reject", [i], "editor");
          const r = this.getChangeHash(i),
            s = this.changes.length === 1,
            o = this.getGreenRange(i),
            a = i.addedRange.endLineNumberExclusive === i.addedRange.startLineNumber ? this.modelRef.object.textEditorModel.getEOL() : "",
            l = o.endLineNumber > this.modelRef.object.textEditorModel.getLineCount(),
            c = this.modelRef.object.textEditorModel.getEOL(),
            u = (l ? c : "") + i.removedTextLines.join(c) + a,
            d = {
              range: o,
              text: u,
              forceMoveMarkers: !0
            };
          this.inlineDiffService.recordPartialRejectEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            redLines: u.split(`
`),
            greenLines: this.modelRef.object.textEditorModel.getValueInRange(o).split(`
`),
            greenRange: o,
            promptBarId: this.promptBarId
          }), this.changeFates.set(r, {
            fate: "rejected",
            removedLines: i.removedTextLines,
            removedRange: i.removedLinesOriginalRange,
            addedLines: this.inlineDiff.newTextLines.slice(i.addedRange.startLineNumber - 1, i.addedRange.endLineNumberExclusive - 1),
            addedRange: i.addedRange
          });
          const h = [];
          try {
            this.isApplyingPartialRejectEdit = !0, h.push(...this.modelRef.object.textEditorModel.applyEdits([d], !0));
          } catch (f) {
            console.warn("Weird undo edit bug that I don't like... But if it for the cursor state only then it is probably fine?", f);
          } finally {
            this.isApplyingPartialRejectEdit = !1;
          }
          if (this.inlineDiffService.recordAfterRejectEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId
          }), s) {
            this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "partial", {
              numPartiallyAccepted: this.numAcceptedPartialDiffs,
              numPartiallyRejected: this.numRejectedPartialDiffs,
              numUnresolved: 0
            });
            const f = this.cmdKStateService.getPromptBarByDiffId(this.inlineDiff.id);
            f && (this.inlineDiff.lastPromptBarCurrentRange = this.inlineDiffService.getPromptBarCurrentRange(f, this.modelRef.object.textEditorModel));
          }
          this.numRejectedPartialDiffs++;
          const p = new Vae("Undo Accept Suggestion", "undo-accept-suggestion", this.inlineDiff.id, e, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(h);
            } catch (f) {
              console.error("[inlineDiff] Error undoing reject partial diff:", f);
            }
          }, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits([d]);
            } catch (f) {
              console.error("[inlineDiff] Error undoing reject partial diff:", f);
            }
          });
          return this.inlineDiffService.pushUndoElement(p, {}), s && this.remove(), s;
        }
        findClosestChange(t) {
          return this.changes[this.findClosestChangeIndex(t)];
        }
        findClosestChangeIndex(t) {
          let e = t.lineNumber;
          e = t.lineNumber - this.inlineDiff.currentRange.startLineNumber + 1;
          let n = 0;
          const i = r => Math.min(Math.abs(r.addedRange.endLineNumberExclusive - 1 - e), Math.abs(r.addedRange.startLineNumber - e));
          for (let r = 1; r < this.changes.length; r++) {
            const s = this.changes[r],
              o = i(s),
              a = i(this.changes[n]);
            o < a && (n = r);
          }
          return n;
        }
        acceptPartialDiff(t) {
          const e = this.getUndoResourceForUri(this.inlineDiff.uri),
            n = this.findClosestChangeIndex(t),
            i = this.changes[n];
          this.inlineDiffService.trackAcceptRejectDiffDetails("accept", [i], "editor");
          const r = this.getChangeHash(i),
            s = this.inlineDiff.id,
            o = this.inlineDiffService;
          this.inlineDiffService.recordPartialAcceptEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            redLines: (i.removedTextLines.join(this.modelRef.object.textEditorModel.getEOL()) + (i.addedRange.endLineNumberExclusive === i.addedRange.startLineNumber ? this.modelRef.object.textEditorModel.getEOL() : "")).split(`
`),
            greenLines: this.modelRef.object.textEditorModel.getValueInRange(this.getGreenRange(i)).split(`
`),
            greenRange: this.getGreenRange(i),
            promptBarId: this.promptBarId
          }), this.changeFates.set(r, {
            fate: "accepted",
            removedLines: i.removedTextLines,
            removedRange: i.removedLinesOriginalRange,
            addedLines: this.inlineDiff.newTextLines.slice(i.addedRange.startLineNumber - 1, i.addedRange.endLineNumberExclusive - 1),
            addedRange: i.addedRange
          });
          const a = i.removedLinesOriginalRange.startLineNumber - 1,
            l = i.removedLinesOriginalRange.endLineNumberExclusive - i.removedLinesOriginalRange.startLineNumber,
            c = this.inlineDiff.originalTextLines.slice(a, a + l),
            u = this.inlineDiff.newTextLines.slice(i.addedRange.startLineNumber - 1, i.addedRange.endLineNumberExclusive - 1),
            d = {
              index: a,
              removedLines: c,
              addedLines: u
            },
            h = [...this.inlineDiff.originalTextLines.slice(0, d.index), ...d.addedLines, ...this.inlineDiff.originalTextLines.slice(d.index + l)];
          let p = structuredClone(this.changes),
            f = i.addedRange.endLineNumberExclusive - i.addedRange.startLineNumber;
          f -= i.removedLinesOriginalRange.endLineNumberExclusive - i.removedLinesOriginalRange.startLineNumber;
          for (let b = n + 1; b < this.changes.length; b++) {
            const y = this.changes[b];
            y.removedLinesOriginalRange.startLineNumber += f, y.removedLinesOriginalRange.endLineNumberExclusive += f;
          }
          this.inlineDiff.changes = this.changes.filter(b => b !== i);
          let g = structuredClone(this.changes);
          this.inlineDiff.originalTextLines = h, this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations(), this.numAcceptedPartialDiffs++;
          const _ = new Vae("Undo Accept Suggestion", "undo-accept-suggestion", this.inlineDiff.id, e, () => {
            const b = o.getHandlerByDiffId(s);
            if (!b) throw new Error("[inlineDiffService] Handler not found");
            const y = b.getUndoResourceForUri(b.inlineDiff.uri);
            this.undoRedoService.blockPushElements(y);
            try {
              b.inlineDiff.originalTextLines = [...b.inlineDiff.originalTextLines.slice(0, d.index), ...d.removedLines, ...b.inlineDiff.originalTextLines.slice(d.index + d.addedLines.length)], b.inlineDiff.changes = structuredClone(p), o.updateInlineDiff(Epe(b.inlineDiff)), b.computeDecorations(), b.numAcceptedPartialDiffs--;
            } finally {
              this.undoRedoService.unblockPushElements(y);
            }
          }, () => {
            const b = o.getHandlerByDiffId(s);
            if (!b) throw new Error("[inlineDiffService] Handler not found");
            const y = b.getUndoResourceForUri(b.inlineDiff.uri);
            this.undoRedoService.blockPushElements(y);
            try {
              b.inlineDiff.originalTextLines = [...b.inlineDiff.originalTextLines.slice(0, d.index), ...d.addedLines, ...b.inlineDiff.originalTextLines.slice(d.index + d.removedLines.length)], b.inlineDiff.changes = structuredClone(g), b.inlineDiffService.updateInlineDiff(Epe(b.inlineDiff)), b.computeDecorations(), b.numAcceptedPartialDiffs++;
            } finally {
              this.undoRedoService.unblockPushElements(y);
            }
          });
          return this.inlineDiffService.pushUndoElement(_, {}), this.changes.length === 0 ? (this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "partial", {
            numPartiallyAccepted: this.numAcceptedPartialDiffs,
            numPartiallyRejected: this.numRejectedPartialDiffs,
            numUnresolved: 0
          }), this.remove(), !0) : !1;
        }
        accept() {
          this.inlineDiffService.recordAcceptEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId
          }), this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "accept", {
            numPartiallyAccepted: this.numAcceptedPartialDiffs,
            numPartiallyRejected: this.numRejectedPartialDiffs,
            numUnresolved: this.changes.length
          }), this.remove();
        }
        removeDecorations() {
          const t = this.cachedDecorationIDs;
          this.cachedDecorationIDs = [], this.deltaDecorations(t, []);
        }
        get changes() {
          return this.ensureDiffStateComputed(), this.inlineDiff.changes;
        }
        tryDeferDiffState() {
          return !this.editorHostPolicy.alwaysHidesInlineDiffDecorations || !this._shouldHideDecorations() || !this.experimentService.checkFeatureGate("inline_diff_defer_hidden_diff_state", {
            disableExposureLog: !1
          }) ? !1 : (this.isDiffStateDeferred = !0, this.inlineDiff.changes = [], !0);
        }
        ensureDiffStateComputed() {
          if (!this.isDiffStateDeferred) return;
          this.isDiffStateDeferred = !1;
          const t = this.getDiffState(!0, "first_read", this.composerMetadata?.composerGenerationID, this.toolCallId);
          this.inlineDiff.changes = t.changes, this.inlineDiff.activeLine = t.activeLine, this.inlineDiff.pendingRange = t.pendingRange, cil(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, t.changes), this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff));
        }
        getDiffState(t, e, n, i) {
          return this._timedDiffState(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, t, e, n, i);
        }
        _timedDiffState(t, e, n, i, r, s) {
          const o = performance.now(),
            a = $sf(t, e, n, r, s);
          return this.inlineDiffService.recordDiffComputation(performance.now() - o, Math.max(t.length, e.length), n, i), a;
        }
        addLinesToDiff(t) {
          if (!this.active) return;
          const e = [];
          for (const i of t) {
            (i.includes(`
`) || i.includes("\r")) && console.warn("InlineDiffService#addLine: line contains newline characters, which is not supported");
            let r = i.replace(/\r/g, "");
            r = r.replace(/\n/g, ""), e.push(r);
          }
          this.inlineDiff.newTextLines = this.inlineDiff.newTextLines.concat(e);
          const n = this.getDiffState(!1, "agent_write");
          this.handleDiffState(n), this.computeDecorations();
        }
        _toDescriptor() {
          const t = this._shouldHideDecorations();
          return {
            id: this.inlineDiff.id,
            sourceId: "inline-diff",
            uri: this.inlineDiff.uri,
            currentRange: {
              startLineNumber: this.inlineDiff.currentRange.startLineNumber,
              endLineNumberExclusive: this.inlineDiff.currentRange.endLineNumberExclusive
            },
            changes: this.changes,
            originalLineTokens: this.inlineDiff.originalLineTokens,
            streamingState: {
              activeLine: this.inlineDiff.activeLine,
              pendingRange: this.inlineDiff.pendingRange
            },
            metadata: {
              generationId: this.inlineDiff.generationUUID,
              composerId: this.inlineDiff.composerMetadata?.composerId,
              toolCallId: this.inlineDiff.toolCallId,
              hideDeletionViewZones: t,
              source: this.inlineDiff.source
            }
          };
        }
        _getModelAccess() {
          return {
            getLineMaxColumn: t => this.modelRef.object.textEditorModel.getLineMaxColumn(t),
            getValueInRange: t => this.modelRef.object.textEditorModel.getValueInRange(t)
          };
        }
        _isActivelyGenerating() {
          return this.aiService.inprogressAIGenerations.value.some(t => t.generationUUID === this.inlineDiff.generationUUID);
        }
        _shouldHideDecorations() {
          return this.diffDecorationVisibilityService.shouldHideInlineDiffs();
        }
        computeDecorations() {
          if (this._shouldHideDecorations()) {
            this.cachedDecorationIDs = this.deltaDecorations(this.cachedDecorationIDs, []);
            return;
          }
          const e = this.configurationService.getValue(JOe),
            n = this._toDescriptor(),
            i = {
              isThemed: e ?? xni,
              showRemovedChanges: !0,
              showInsertedLineBackgrounds: !0
            },
            r = _Nk(n, this._isActivelyGenerating(), i, this._getModelAccess()),
            s = this.configurationService.getValue(Tfn) ?? Ani,
            o = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
              disableExposureLog: !1
            })?.maxDecorations ?? 100;
          s && this.changes.length > o && r.splice(0), this.cachedDecorationIDs = this.deltaDecorations(this.cachedDecorationIDs, r);
        }
        markSuppressionNotificationReported() {
          return this.hasShownThresholdNotification ? !1 : (this.hasShownThresholdNotification = !0, !0);
        }
        deltaDecorations(t, e, n = 0) {
          const i = this.modelRef.object.textEditorModel;
          return !i || i.isDisposed() ? [] : i.deltaDecorations(t, e, n);
        }
        fireApplyDiffEditsAsync(t, e, n, i, r) {
          queueMicrotask(() => {
            const s = n.map(o => {
              const a = i.getOffsetAt({
                lineNumber: o.range.startLineNumber,
                column: o.range.startColumn
              });
              let l = 0;
              return (o.range.startLineNumber !== o.range.endLineNumber || o.range.startColumn !== o.range.endColumn) && (l = i.getOffsetAt({
                lineNumber: o.range.endLineNumber,
                column: o.range.endColumn
              }) - a), {
                ...o,
                rangeOffset: a,
                rangeLength: l
              };
            });
            this.inlineDiffService.fireApplyDiffEdits({
              uri: t,
              requestId: e,
              edits: s,
              source: dG.COMPOSER,
              composerMetadata: r
            });
          });
        }
        handleDiffState(t) {
          const e = this.modelRef.object.textEditorModel,
            n = vNk(t, this.inlineDiff, this.modelRef);
          this.lastEdits = n;
          let i = [];
          i = e.applyEdits(n, !0), this.fireApplyDiffEditsAsync(this.inlineDiff.uri, this.inlineDiff.generationUUID, n, e, this.composerMetadata), this.inlineDiff.currentRange = new md(this.inlineDiff.currentRange.startLineNumber, this.inlineDiff.currentRange.startLineNumber + t.newFullRangeTextLines.length), this.isDiffStateDeferred = !1, this.inlineDiff.changes = t.changes, this.inlineDiff.activeLine = t.activeLine, this.inlineDiff.pendingRange = t.pendingRange, this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff));
          const r = new Vae("Undo Update Diff", "undo-update-diff", this.inlineDiff.id, e.uri, async () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(i);
            } catch (s) {
              console.error("[inlineDiff] Error undoing update diff:", s);
            }
          }, async () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(n);
            } catch (s) {
              console.error("[inlineDiff] Error undoing update diff:", s);
            }
          });
          this.inlineDiffService.pushUndoElement(r, {});
        }
        cancelInUndo() {
          this.aiService.removeInprogressAIGeneration(this.inlineDiff.generationUUID), this.active = !1;
        }
        setDiff(t) {
          this.inlineDiff = t, this.inlineDiffService.updateInlineDiff(Epe(this.inlineDiff)), this.computeDecorations();
        }
        activate(t, e, n) {
          this.active = !0, this.doneCallback = t, this.cancelGenerationWithNoChangesCallback = e, this.rejectCallback = n;
        }
        _finish() {
          this.active = !1, this.doneCallback && this.doneCallback({
            generationUUID: this.inlineDiff.generationUUID,
            diffRange: this.inlineDiff.currentRange,
            model: this.modelRef.object.textEditorModel
          });
        }
        _cancelGenerationWithNoChanges() {
          this.cancelGenerationWithNoChangesCallback && this.cancelGenerationWithNoChangesCallback();
        }
        callRejectCallback() {
          this.rejectCallback && this.rejectCallback();
        }
        dispose() {
          super.dispose(), this.modelRef?.dispose();
        }
      }