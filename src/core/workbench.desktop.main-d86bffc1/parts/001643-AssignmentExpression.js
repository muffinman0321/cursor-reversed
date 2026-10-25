Lbe = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(), this.inlineDiffService = i, this.undoRedoService = r, this.configurationService = s, this.notebookService = o, this.cppService = a, this.aiService = c, this.cmdKStateService = l, this.experimentService = u, this.composerDataService = h, this.diffDecorationVisibilityService = p, this.editorHostPolicy = g, this.cachedDecorationIDs = [], this.hasShownThresholdNotification = !1, this.numAcceptedPartialDiffs = 0, this.numRejectedPartialDiffs = 0, this.isApplyingPartialRejectEdit = !1, this.changeFates = new Map(), this.active = !1, this.lastEdits = [], this.agentEditedTextLines = void 0, this.isDiffStateDeferred = !1, this.modelRef = e, this._register(this.diffDecorationVisibilityService.onDidChangeGlobal(() => {
            this.computeDecorations();
          })), this.promptBarId = n, this.composerMetadata = t.composerMetadata, this.toolCallId = t.toolCallId;
          let f = t.cellId;
          if (!f && t.uri.scheme === ft.vscodeNotebookCell) {
            const b = vm.parse(t.uri);
            if (b) {
              const y = this.notebookService.getNotebookTextModel(b.notebook);
              if (y) {
                const w = y.cells.find(E => E.handle === b.handle);
                w && w.metadata && "id" in w.metadata && typeof w.metadata.id == "string" && (f = w.metadata.id);
              }
            }
          }
          this.inlineDiff = {
            id: zn(),
            changes: [],
            activeLine: void 0,
            pendingRange: {
              startLineNumber: 1,
              endLineNumberExclusive: t.currentRange.endLineNumberExclusive - t.currentRange.startLineNumber + 1
            },
            newTextLines: t.newTextLines ?? [],
            onAccept: void 0,
            onReject: void 0,
            canUndoUpdates: !0,
            showNativeAcceptReject: !1,
            cellId: f,
            ...t
          };
          const v = s.onDidChangeConfiguration(b => {
            b.affectsConfiguration(lMe) && this.computeDecorations();
          });
          if (this._register(v), t.attachedToPromptBar) {
            const b = t.lastPromptBarCurrentRange ?? {
                startLineNumber: t.currentRange.startLineNumber,
                endLineNumberExclusive: t.currentRange.endLineNumberExclusive
              },
              y = this.modelRef.object.textEditorModel.deltaDecorations([], [{
                range: {
                  startLineNumber: b.startLineNumber,
                  endLineNumber: b.endLineNumberExclusive - 1,
                  startColumn: 1,
                  endColumn: this.modelRef.object.textEditorModel.getLineMaxColumn(b.endLineNumberExclusive - 1)
                },
                options: {
                  description: "promptBar-tracking-range",
                  isWholeLine: !0
                }
              }])[0];
            n && (this.cmdKStateService.updatePromptBar(n, "diffId", this.inlineDiff.id), this.cmdKStateService.updatePromptBar(n, "currentRangeDecorationId", y));
          }
          this._register(e.object.textEditorModel.onDidChangeContent(b => {
            for (const y of b.changes) switch (Co_(this.inlineDiff.currentRange, y.range)) {
              case cBn.After:
                {
                  if (!this.isDiffStateDeferred && this.changes.length > 0) {
                    const E = this.changes[this.changes.length - 1];
                    if (this.inlineDiff.currentRange.startLineNumber + E.addedRange.endLineNumberExclusive - 1 === y.range.startLineNumber && (E.removedTextLines.join(b.eol) === y.text || E.removedTextLines.join(b.eol) + b.eol === y.text) && y.range.startColumn === 1 && y.range.startLineNumber === this.inlineDiff.currentRange.endLineNumberExclusive) {
                      this.inlineDiff.newTextLines = this.inlineDiff.newTextLines.concat(E.removedTextLines), this.inlineDiff.currentRange = new Zl(this.inlineDiff.currentRange.startLineNumber, this.inlineDiff.currentRange.endLineNumberExclusive + E.removedTextLines.length), this.changes.pop(), this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
                      return;
                    }
                  }
                  break;
                }
              case cBn.Before:
                {
                  const E = y.text.split(`
`).length - (y.range.endLineNumber - y.range.startLineNumber + 1);
                  this.inlineDiff.currentRange = new Zl(this.inlineDiff.currentRange.startLineNumber + E, this.inlineDiff.currentRange.endLineNumberExclusive + E), this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
                  break;
                }
              case cBn.Overlap:
                {
                  if (this.active) continue;
                  this.processOverlapEdit(y, b.eol, b.changes.length === 1);
                  break;
                }
            }
          })), this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
        }
        getChangeHash(e) {
          return `${e.removedLinesOriginalRange.startLineNumber}-${e.removedLinesOriginalRange.endLineNumberExclusive}-${e.addedRange.startLineNumber}-${e.addedRange.endLineNumberExclusive}`;
        }
        getUndoResourceForUri(e) {
          return e.scheme !== ft.vscodeNotebookCell ? e : vm.parse(e)?.notebook ?? e;
        }
        get id() {
          return this.inlineDiff.id;
        }
        processOverlapEdit(e, t, n) {
          const i = this.lastEdits.find(E => E.range.startLineNumber === e.range.startLineNumber && E.range.startColumn === e.range.startColumn && E.range.endLineNumber === e.range.endLineNumber && E.range.endColumn === e.range.endColumn && (E.text ?? "") === e.text);
          if (i) {
            this.lastEdits = this.lastEdits.filter(E => E !== i);
            return;
          }
          let r = e.text,
            s = e.range.startColumn,
            o = e.range.endColumn,
            a = this.inlineDiff.currentRange.startLineNumber,
            c = e.range.startLineNumber - this.inlineDiff.currentRange.startLineNumber + 1;
          const l = c >= 1 && e.range.endLineNumber - this.inlineDiff.currentRange.startLineNumber + 1 <= this.inlineDiff.newTextLines.length;
          c < 1 && (c = 1, s = 1, r.includes(t) ? (r = r.split(t).slice(1).join(t), a = e.range.startLineNumber + 1) : (console.warn("We technically have a bug here if the line is not at the start... To fix it we'd need some magic tho like remembering the entire state of the document... so we'll ignore it for now"), a = e.range.startLineNumber));
          let u = e.range.endLineNumber - this.inlineDiff.currentRange.startLineNumber + 1,
            h = !1;
          u > this.inlineDiff.newTextLines.length && (u = this.inlineDiff.newTextLines.length, o = this.inlineDiff.newTextLines[u - 1].length + 1, r.includes(t) ? r = r.split(t).slice(0, -1).join(t) : (console.warn("We technically have a bug here if the line is not at the start... To fix it we'd need some magic tho like remembering the entire state of the document... so we'll ignore it for now"), h = !0));
          const p = this.applyEditToLines(this.inlineDiff.newTextLines, {
            startLineIndex: c,
            endLineIndexInclusive: u,
            startColumn: s,
            endColumn: o,
            text: r,
            eol: t
          });
          h && p.length > 0 && p[p.length - 1] === "" && p.pop();
          const g = new Zl(a, a + p.length);
          if (ko_(this.isDiffStateDeferred, this.agentEditedTextLines, p)) {
            this.agentEditedTextLines = void 0, this.inlineDiff.currentRange = g, this.inlineDiff.newTextLines = p, this.inlineDiff.changes = [], this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
            return;
          }
          const f = (E, x, A) => {
              let M = [],
                D = [],
                L = 0;
              for (const O of x) {
                let F = 0,
                  H = !1;
                for (const B of E) {
                  const G = SSo(B.removedLinesOriginalRange, O.removedLinesOriginalRange);
                  for (let Y = G.startLineNumber; Y < G.endLineNumberExclusive; Y++) {
                    H = !0;
                    let Z = B.removedLinesMetaData ? B.removedLinesMetaData[Y - B.removedLinesOriginalRange.startLineNumber] : void 0;
                    Z && (O.removedLinesMetaData[Y - O.removedLinesOriginalRange.startLineNumber] = Z);
                  }
                  const j = {
                      startLineNumber: B.addedRange.startLineNumber - F,
                      endLineNumberExclusive: B.addedRange.endLineNumberExclusive - F
                    },
                    q = {
                      startLineNumber: O.addedRange.startLineNumber - L,
                      endLineNumberExclusive: O.addedRange.endLineNumberExclusive - L
                    },
                    z = SSo(j, q);
                  for (let Y = z.startLineNumber; Y < z.endLineNumberExclusive; Y++) {
                    const Z = this.inlineDiff.newTextLines[Y + F - 1],
                      X = p[Y + L - 1];
                    if (!A && Z !== X) continue;
                    H = !0;
                    let K = B.addedLinesMetaData ? B.addedLinesMetaData[Y + F - B.addedRange.startLineNumber] : void 0;
                    K && (O.addedLinesMetaData[Y + L - O.addedRange.startLineNumber] = K);
                  }
                  F += B.addedRange.endLineNumberExclusive - B.addedRange.startLineNumber, F -= B.removedLinesOriginalRange.endLineNumberExclusive - B.removedLinesOriginalRange.startLineNumber;
                }
                L += O.addedRange.endLineNumberExclusive - O.addedRange.startLineNumber, L -= O.removedLinesOriginalRange.endLineNumberExclusive - O.removedLinesOriginalRange.startLineNumber, M.push(O), D.push(!H);
              }
              return {
                finalChanges: M,
                userChanges: D
              };
            },
            v = (E, x) => {
              if (!E || E.length === 0) return;
              let A,
                M = -1;
              for (let D = 0; D < E.length; D++) if (E[D].composerGenerationID) {
                A = E[D], M = D;
                break;
              }
              if (!A && x && (A = x, M = 0, E[0] = x), !!A) {
                for (let D = M - 1; D >= 0 && !E[D].composerGenerationID; D--) E[D] = A;
                for (let D = M + 1; D < E.length; D++) E[D].composerGenerationID ? A = E[D] : E[D] = A;
                return A;
              }
            },
            b = this.composerMetadata?.composerId;
          let y = b ? this.composerDataService.getComposerDataIfLoaded(b) : void 0,
            w = [];
          if (nh(this.agentEditedTextLines, p)) {
            this.agentEditedTextLines = void 0;
            const E = this._timedDiffState(this.inlineDiff.originalTextLines, p, !0, "agent_write", this.composerMetadata?.composerGenerationID, this.toolCallId);
            w = f(this.changes, E.changes, !1).finalChanges;
          } else if (y?.isNAL) {
            const E = y.status !== "generating";
            let x;
            if (E && !this.isApplyingPartialRejectEdit) {
              let A = !1,
                M = 0;
              for (const D of this.changes) {
                const L = D.addedRange.startLineNumber,
                  O = D.addedRange.endLineNumberExclusive,
                  F = O - L,
                  H = D.removedLinesOriginalRange.endLineNumberExclusive - D.removedLinesOriginalRange.startLineNumber;
                if (c < O && u >= L) {
                  A = !0;
                  break;
                }
                O <= c && (M += F - H);
              }
              if (!A) {
                const D = c - M,
                  L = u - M;
                D >= 1 && L <= this.inlineDiff.originalTextLines.length && (this.inlineDiff.originalTextLines = this.applyEditToLines(this.inlineDiff.originalTextLines, {
                  startLineIndex: D,
                  endLineIndexInclusive: L,
                  startColumn: s,
                  endColumn: o,
                  text: r,
                  eol: t
                }), n && l && (x = wo_(this.changes, c, u, p.length - this.inlineDiff.newTextLines.length)));
              }
            }
            if (x) w = x;else {
              const A = this._timedDiffState(this.inlineDiff.originalTextLines, p, !0, "user_edit", this.composerMetadata?.composerGenerationID, this.toolCallId);
              w = f(this.changes, A.changes, !0).finalChanges;
              for (const M of w) {
                let D;
                M.removedLinesOriginalRange.startLineNumber !== M.removedLinesOriginalRange.endLineNumberExclusive && (D = v(M.removedLinesMetaData, void 0)), M.addedRange.startLineNumber !== M.addedRange.endLineNumberExclusive && (D = v(M.addedLinesMetaData, D));
              }
            }
          } else w = this._timedDiffState(this.inlineDiff.originalTextLines, p, !0, "user_edit").changes;
          if (this.inlineDiff.currentRange = g, this.inlineDiff.newTextLines = p, this.inlineDiff.changes = w, this.changes.length === 0) {
            this.remove();
            return;
          }
          this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
        }
        applyEditToLines(e, t) {
          const i = (e[t.startLineIndex - 1].slice(0, t.startColumn - 1) + t.text + e[t.endLineIndexInclusive - 1].slice(t.endColumn - 1)).split(t.eol);
          return [...e.slice(0, t.startLineIndex - 1), ...i, ...e.slice(t.endLineIndexInclusive)];
        }
        finishFailure() {
          if (!this.active) return;
          let e = !0;
          for (let n = 0; n < this.inlineDiff.newTextLines.length; n++) if (this.inlineDiff.newTextLines[n] !== this.inlineDiff.originalTextLines[n]) {
            e = !1;
            break;
          }
          if (e) {
            this.inlineDiffService.remove(this.inlineDiff.id), this._cancelGenerationWithNoChanges();
            return;
          }
          const t = this.getDiffState(!1, "agent_write");
          this.inlineDiff.newTextLines = t.newFullRangeTextLines, this.handleDiffState(t), this.computeDecorations(), this._finish();
        }
        finishSuccess() {
          if (!this.active) return;
          const e = this.getDiffState(!0, "agent_write");
          this.handleDiffState(e), gSo(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, this.changes), this.computeDecorations(), this._finish();
        }
        reject(e, t) {
          const n = this.getUndoResourceForUri(this.inlineDiff.uri),
            i = [];
          this.cppService.shouldNotTriggerFromInlineDiffReject = !0, setTimeout(() => {
            this.cppService.shouldNotTriggerFromInlineDiffReject = !1;
          }, 1e3);
          for (const a of this.changes) {
            let c = a.removedTextLines.join(this.modelRef.object.textEditorModel.getEOL());
            const l = this.getGreenRange(a);
            a.addedRange.startLineNumber === a.addedRange.endLineNumberExclusive && (c += this.modelRef.object.textEditorModel.getEOL());
            const u = {
              range: l,
              text: c,
              forceMoveMarkers: !0
            };
            i.push(u);
          }
          this.inlineDiffService.recordRejectEvent({
            model: this.modelRef.object.textEditorModel,
            requestId: this.inlineDiff.generationUUID,
            promptBarId: this.promptBarId,
            actorRequestId: t,
            silent: e?.rejectSilently
          }), e?.rejectSilently !== !0 && this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "reject", {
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
          const o = new bZ("Undo Reject Suggestion", "undo-reject-suggestion", this.inlineDiff.id, n, () => {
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
          const e = [],
            t = Array.from(this.changeFates.entries()).sort(([n, i], [r, s]) => i.removedRange.startLineNumber - s.removedRange.startLineNumber);
          for (const [n, i] of t) e.push(i);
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
              source: a4.COMPOSER,
              file: this.inlineDiff.uri.toString(),
              range: {
                startLineNumber: this.inlineDiff.currentRange.startLineNumber,
                endLineNumber: this.inlineDiff.currentRange.endLineNumberExclusive,
                startColumn: 0,
                endColumn: -1
              },
              sourceContext: "composer",
              partialInlineDiffFates: e
            });
          }
        }
        remove() {
          this.compileAndFirePartialHistory(), this.removeDecorations(), this.inlineDiffService.removeInlineDiff(this.inlineDiff.id), this.dispose();
        }
        add() {
          this.computeDecorations(), this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff));
        }
        getGreenRange(e) {
          const t = this.modelRef.object.textEditorModel,
            n = t.getLineCount();
          if (e.removedTextLines.length === 0) {
            let i = this.inlineDiff.currentRange.startLineNumber + e.addedRange.startLineNumber - 1,
              r = this.inlineDiff.currentRange.startLineNumber + e.addedRange.endLineNumberExclusive - 1;
            if (r <= n) return new _t(i, 1, r, 1);
            {
              r = n;
              let s = 1;
              return i > 1 && (i--, s = t.getLineMaxColumn(i)), new _t(i, s, r, t.getLineMaxColumn(r));
            }
          } else {
            const i = this.inlineDiff.currentRange.startLineNumber + e.addedRange.endLineNumberExclusive - 1 - 1,
              r = Math.min(i, n);
            return e.addedRange.endLineNumberExclusive === e.addedRange.startLineNumber ? new _t(this.inlineDiff.currentRange.startLineNumber + e.addedRange.startLineNumber - 1, 1, this.inlineDiff.currentRange.startLineNumber + e.addedRange.startLineNumber - 1, 1) : new _t(this.inlineDiff.currentRange.startLineNumber + e.addedRange.startLineNumber - 1, 1, r, this.modelRef.object.textEditorModel.getLineMaxColumn(r));
          }
        }
        rejectPartialDiff(e) {
          const t = this.getUndoResourceForUri(this.inlineDiff.uri),
            n = this.findClosestChangeIndex(e),
            i = this.changes[n];
          this.inlineDiffService.trackAcceptRejectDiffDetails("reject", [i], "editor");
          const r = this.getChangeHash(i),
            s = this.changes.length === 1,
            o = this.getGreenRange(i),
            a = i.addedRange.endLineNumberExclusive === i.addedRange.startLineNumber ? this.modelRef.object.textEditorModel.getEOL() : "",
            c = o.endLineNumber > this.modelRef.object.textEditorModel.getLineCount(),
            l = this.modelRef.object.textEditorModel.getEOL(),
            u = (c ? l : "") + i.removedTextLines.join(l) + a,
            h = {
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
          const p = [];
          try {
            this.isApplyingPartialRejectEdit = !0, p.push(...this.modelRef.object.textEditorModel.applyEdits([h], !0));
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
          const g = new bZ("Undo Accept Suggestion", "undo-accept-suggestion", this.inlineDiff.id, t, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits(p);
            } catch (f) {
              console.error("[inlineDiff] Error undoing reject partial diff:", f);
            }
          }, () => {
            try {
              this.modelRef.object.textEditorModel.applyEdits([h]);
            } catch (f) {
              console.error("[inlineDiff] Error undoing reject partial diff:", f);
            }
          });
          return this.inlineDiffService.pushUndoElement(g, {}), s && this.remove(), s;
        }
        findClosestChange(e) {
          return this.changes[this.findClosestChangeIndex(e)];
        }
        findClosestChangeIndex(e) {
          let t = e.lineNumber;
          t = e.lineNumber - this.inlineDiff.currentRange.startLineNumber + 1;
          let n = 0;
          const i = r => Math.min(Math.abs(r.addedRange.endLineNumberExclusive - 1 - t), Math.abs(r.addedRange.startLineNumber - t));
          for (let r = 1; r < this.changes.length; r++) {
            const s = this.changes[r],
              o = i(s),
              a = i(this.changes[n]);
            o < a && (n = r);
          }
          return n;
        }
        acceptPartialDiff(e) {
          const t = this.getUndoResourceForUri(this.inlineDiff.uri),
            n = this.findClosestChangeIndex(e),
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
            c = i.removedLinesOriginalRange.endLineNumberExclusive - i.removedLinesOriginalRange.startLineNumber,
            l = this.inlineDiff.originalTextLines.slice(a, a + c),
            u = this.inlineDiff.newTextLines.slice(i.addedRange.startLineNumber - 1, i.addedRange.endLineNumberExclusive - 1),
            h = {
              index: a,
              removedLines: l,
              addedLines: u
            },
            p = [...this.inlineDiff.originalTextLines.slice(0, h.index), ...h.addedLines, ...this.inlineDiff.originalTextLines.slice(h.index + c)];
          let g = structuredClone(this.changes),
            f = i.addedRange.endLineNumberExclusive - i.addedRange.startLineNumber;
          f -= i.removedLinesOriginalRange.endLineNumberExclusive - i.removedLinesOriginalRange.startLineNumber;
          for (let y = n + 1; y < this.changes.length; y++) {
            const w = this.changes[y];
            w.removedLinesOriginalRange.startLineNumber += f, w.removedLinesOriginalRange.endLineNumberExclusive += f;
          }
          this.inlineDiff.changes = this.changes.filter(y => y !== i);
          let v = structuredClone(this.changes);
          this.inlineDiff.originalTextLines = p, this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations(), this.numAcceptedPartialDiffs++;
          const b = new bZ("Undo Accept Suggestion", "undo-accept-suggestion", this.inlineDiff.id, t, () => {
            const y = o.getHandlerByDiffId(s);
            if (!y) throw new Error("[inlineDiffService] Handler not found");
            const w = y.getUndoResourceForUri(y.inlineDiff.uri);
            this.undoRedoService.blockPushElements(w);
            try {
              y.inlineDiff.originalTextLines = [...y.inlineDiff.originalTextLines.slice(0, h.index), ...h.removedLines, ...y.inlineDiff.originalTextLines.slice(h.index + h.addedLines.length)], y.inlineDiff.changes = structuredClone(g), o.updateInlineDiff(Dte(y.inlineDiff)), y.computeDecorations(), y.numAcceptedPartialDiffs--;
            } finally {
              this.undoRedoService.unblockPushElements(w);
            }
          }, () => {
            const y = o.getHandlerByDiffId(s);
            if (!y) throw new Error("[inlineDiffService] Handler not found");
            const w = y.getUndoResourceForUri(y.inlineDiff.uri);
            this.undoRedoService.blockPushElements(w);
            try {
              y.inlineDiff.originalTextLines = [...y.inlineDiff.originalTextLines.slice(0, h.index), ...h.addedLines, ...y.inlineDiff.originalTextLines.slice(h.index + h.removedLines.length)], y.inlineDiff.changes = structuredClone(v), y.inlineDiffService.updateInlineDiff(Dte(y.inlineDiff)), y.computeDecorations(), y.numAcceptedPartialDiffs++;
            } finally {
              this.undoRedoService.unblockPushElements(w);
            }
          });
          return this.inlineDiffService.pushUndoElement(b, {}), this.changes.length === 0 ? (this.inlineDiffService.reportEditFate(this.inlineDiff.generationUUID, "partial", {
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
          const e = this.cachedDecorationIDs;
          this.cachedDecorationIDs = [], this.deltaDecorations(e, []);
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
          const e = this.getDiffState(!0, "first_read", this.composerMetadata?.composerGenerationID, this.toolCallId);
          this.inlineDiff.changes = e.changes, this.inlineDiff.activeLine = e.activeLine, this.inlineDiff.pendingRange = e.pendingRange, gSo(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, e.changes), this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff));
        }
        getDiffState(e, t, n, i) {
          return this._timedDiffState(this.inlineDiff.originalTextLines, this.inlineDiff.newTextLines, e, t, n, i);
        }
        _timedDiffState(e, t, n, i, r, s) {
          const o = performance.now(),
            a = Yhh(e, t, n, r, s);
          return this.inlineDiffService.recordDiffComputation(performance.now() - o, Math.max(e.length, t.length), n, i), a;
        }
        addLinesToDiff(e) {
          if (!this.active) return;
          const t = [];
          for (const i of e) {
            (i.includes(`
`) || i.includes("\r")) && console.warn("InlineDiffService#addLine: line contains newline characters, which is not supported");
            let r = i.replace(/\r/g, "");
            r = r.replace(/\n/g, ""), t.push(r);
          }
          this.inlineDiff.newTextLines = this.inlineDiff.newTextLines.concat(t);
          const n = this.getDiffState(!1, "agent_write");
          this.handleDiffState(n), this.computeDecorations();
        }
        _toDescriptor() {
          const e = this._shouldHideDecorations();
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
              hideDeletionViewZones: e,
              source: this.inlineDiff.source
            }
          };
        }
        _getModelAccess() {
          return {
            getLineMaxColumn: e => this.modelRef.object.textEditorModel.getLineMaxColumn(e),
            getValueInRange: e => this.modelRef.object.textEditorModel.getValueInRange(e)
          };
        }
        _isActivelyGenerating() {
          return this.aiService.inprogressAIGenerations.value.some(e => e.generationUUID === this.inlineDiff.generationUUID);
        }
        _shouldHideDecorations() {
          return this.diffDecorationVisibilityService.shouldHideInlineDiffs();
        }
        computeDecorations() {
          if (this._shouldHideDecorations()) {
            this.cachedDecorationIDs = this.deltaDecorations(this.cachedDecorationIDs, []);
            return;
          }
          const t = this.configurationService.getValue(lMe),
            n = this._toDescriptor(),
            i = {
              isThemed: t ?? w_n,
              showRemovedChanges: !0,
              showInsertedLineBackgrounds: !0
            },
            r = Ao_(n, this._isActivelyGenerating(), i, this._getModelAccess()),
            s = this.configurationService.getValue(o3t) ?? C_n,
            o = this.experimentService.getDynamicConfig("inline_diff_performance_config", {
              disableExposureLog: !1
            })?.maxDecorations ?? 100;
          s && this.changes.length > o && r.splice(0), this.cachedDecorationIDs = this.deltaDecorations(this.cachedDecorationIDs, r);
        }
        markSuppressionNotificationReported() {
          return this.hasShownThresholdNotification ? !1 : (this.hasShownThresholdNotification = !0, !0);
        }
        deltaDecorations(e, t, n = 0) {
          const i = this.modelRef.object.textEditorModel;
          return !i || i.isDisposed() ? [] : i.deltaDecorations(e, t, n);
        }
        fireApplyDiffEditsAsync(e, t, n, i, r) {
          queueMicrotask(() => {
            const s = n.map(o => {
              const a = i.getOffsetAt({
                lineNumber: o.range.startLineNumber,
                column: o.range.startColumn
              });
              let c = 0;
              return (o.range.startLineNumber !== o.range.endLineNumber || o.range.startColumn !== o.range.endColumn) && (c = i.getOffsetAt({
                lineNumber: o.range.endLineNumber,
                column: o.range.endColumn
              }) - a), {
                ...o,
                rangeOffset: a,
                rangeLength: c
              };
            });
            this.inlineDiffService.fireApplyDiffEdits({
              uri: e,
              requestId: t,
              edits: s,
              source: a4.COMPOSER,
              composerMetadata: r
            });
          });
        }
        handleDiffState(e) {
          const t = this.modelRef.object.textEditorModel,
            n = xo_(e, this.inlineDiff, this.modelRef);
          this.lastEdits = n;
          let i = [];
          i = t.applyEdits(n, !0), this.fireApplyDiffEditsAsync(this.inlineDiff.uri, this.inlineDiff.generationUUID, n, t, this.composerMetadata), this.inlineDiff.currentRange = new Zl(this.inlineDiff.currentRange.startLineNumber, this.inlineDiff.currentRange.startLineNumber + e.newFullRangeTextLines.length), this.isDiffStateDeferred = !1, this.inlineDiff.changes = e.changes, this.inlineDiff.activeLine = e.activeLine, this.inlineDiff.pendingRange = e.pendingRange, this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff));
          const r = new bZ("Undo Update Diff", "undo-update-diff", this.inlineDiff.id, t.uri, async () => {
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
        setDiff(e) {
          this.inlineDiff = e, this.inlineDiffService.updateInlineDiff(Dte(this.inlineDiff)), this.computeDecorations();
        }
        activate(e, t, n) {
          this.active = !0, this.doneCallback = e, this.cancelGenerationWithNoChangesCallback = t, this.rejectCallback = n;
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