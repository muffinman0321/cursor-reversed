var dTt = W({
    "conversationBodyAccess.js"() {
      "use strict";

      I();
    }
  }),
  Git,
  grr,
  hTt,
  WZ,
  pTt = W({
    "composerCheckpointService.js"() {
      "use strict";

      I(), nt(), rl(), gn(), Ov(), Lr(), ii(), we(), Ls(), Mn(), WI(), fv(), If(), WR(), Qt(), jl(), Na(), MN(), ea(), di(), Tg(), wi(), ine(), sVt(), hi(), upe(), dTt(), qm(), uu(), HNe(), Fo(), bA(), eo(), Dg(), S2(), QXe(), Wi(), Jqt(), em(), c0(), Git = vn("composerCheckpointService"), grr = 8, hTt = class extends Error {
        constructor(e) {
          super("Unable to create a restore point because the workspace files are unavailable.", {
            cause: e.cause
          }), this.name = "ComposerCheckpointCaptureError", this.fileOperationResult = e.fileOperationResult, this.phase = e.phase;
        }
      }, WZ = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
          super(), this._composerDataService = e, this._instantiationService = t, this._composerFileService = n, this._prettyDialogService = i, this._inlineDiffService = r, this._reactiveStorageService = s, this.composerTextModelService = o, this._analyticsService = a, this._workspaceContextService = c, this._commandService = l, this._composerCheckpointStorageService = u, this._composerCodeBlockService = h, this._textFileService = p, this._textModelService = g, this._workspaceConnectionService = f, this._structuredLogService = v, this._composerLogService = b, this._checkpointCaptureGuard = new RTe(), this._checkpointCommitSequencer = new rMe();
        }
        get _composerViewsService() {
          return this._instantiationService.invokeFunction(e => e.get(v_));
        }
        async getCurrentFilesContent(e, t) {
          const n = new Map(),
            i = this._composerDataService.getHandleIfLoaded(e),
            r = i ? this._composerDataService.getComposerData(i) : void 0,
            s = new pA(grr);
          try {
            await Promise.all(t.map(o => s.queue(async () => {
              if (!(await this._composerFileService.exists({
                uri: Ae.parse(o),
                composerData: r
              }))) return;
              const a = Ae.parse(o);
              let c;
              try {
                c = await this.composerTextModelService.createModelReference(a, r, !0);
                const u = c.object.textEditorModel.getLinesContent();
                n.set(o, u);
              } finally {
                c?.dispose();
              }
            })));
          } finally {
            s.dispose();
          }
          return n;
        }
        async createCheckoutCallback(e, t, n, i) {
          if (!e) {
            this._composerLogService.error("[composer] No composer handle provided");
            return;
          }
          const r = this._composerDataService.getComposerData(e);
          if (!r) {
            this._composerLogService.error("[composer] No composer found for the given handle");
            return;
          }
          const s = r.composerId,
            o = typeof t == "string";
          if (o && r.currentBubbleId === t) {
            this._composerLogService.info("[composer] Already at the target message");
            return;
          }
          let a;
          if (o && (a = r.fullConversationHeadersOnly.findIndex(g => g.bubbleId === t), a === -1)) {
            this._composerLogService.error("[composer] No message found with the given bubble ID or message has no checkpoint");
            return;
          }
          const c = n?.checkpointValidation ?? (await this.validateCheckpointContent(e, t)),
            l = async () => {
              if (r.currentBubbleId === void 0 && o) {
                const g = r.latestCheckpointId ? await this._composerCheckpointStorageService.retrieveCheckpoint(s, r.latestCheckpointId) : void 0,
                  f = await this.createCurrentCheckpoint(s, g);
                if (r.latestCheckpointId && g) await this._composerCheckpointStorageService.updateCheckpoint(s, r.latestCheckpointId, v => {
                  Object.assign(v, f);
                });else {
                  const v = await this._composerCheckpointStorageService.storeCheckpoint(s, f);
                  this._composerDataService.updateComposerData(e, {
                    latestCheckpointId: v
                  });
                }
              }
            };
          if (c.isSame) {
            this._composerLogService.info("[composer] Checkout to message is the same as current"), n?.fromSubmitChat || (await l(), this._commandService.executeCommand(lLn, s), this._composerDataService.updateComposerData(e, {
              currentBubbleId: o ? t : void 0,
              editingBubbleId: o ? t : void 0
            }), setTimeout(() => {
              this._composerViewsService.getPrevEditingBubbleInputDelegate(s).focus();
            }, 0));
            return;
          }
          if (!n?.fromSubmitChat) {
            let g;
            if (c.hasNotebookFiles ? g = `You can always undo this later.
Note: Notebook cells are not supported for reverting.` : g = "You can always undo this later.", (await this._prettyDialogService.openDialog({
              title: "Discard all changes up to this checkpoint?",
              message: g,
              cancelButton: {
                id: "cancel",
                label: "Cancel"
              },
              primaryButton: {
                id: "continue",
                label: "Continue"
              },
              shouldShowDontAskAgain: !0,
              dialogKey: "composer-checkout-to-message"
            })) !== "continue") return;
            this._commandService.executeCommand(lLn, s);
          }
          const u = r.currentBubbleId ? r.fullConversationHeadersOnly.findIndex(g => g.bubbleId === r.currentBubbleId) : r.fullConversationHeadersOnly.length - 1;
          let h = !o;
          a && (h = a > u), this._analyticsService.trackEvent("composer.checkout_to_message", {
            messageIndex: a,
            isMovingForward: h
          }), n?.fromSubmitChat || (await l());
          const p = await this.createCheckoutCallbackWithInlineDiffs(e, t, r, s, n);
          if (p) return async () => {
            await p(), await Bul({
              activeCanvas: jue(this._composerDataService.getComposerData(e)?.activeCanvas),
              fileExists: g => this._composerFileService.exists({
                uri: LEi(g),
                composerData: r,
                traceParent: i
              }),
              clearActiveCanvas: () => this._composerDataService.updateComposerDataSetStore(e, g => g("activeCanvas", void 0))
            });
          };
        }
        async createCheckoutCallbackWithInlineDiffs(e, t, n, i, r) {
          const s = typeof t == "string";
          let o = new Set(),
            a = new Map(),
            c = new Set(),
            l;
          if (s) {
            await this._composerDataService.loadConversationFromBubble(e, t);
            const g = n.conversationMap[t].checkpointId;
            l = await this._composerCheckpointStorageService.retrieveCheckpoint(i, g);
          } else l = t;
          if (!l) throw new Error("[composer] No checkpoint found for the given bubble ID");
          if (s) {
            const g = await this.getFilesToRevertForCheckpoint(e, t, n.currentBubbleId, l);
            o = g.filesToRevert, a = g.intermediateFiles, c = g.foldersToDelete;
          } else {
            const g = new Set(l.activeInlineDiffs?.map(v => v.uri.toString()) ?? []),
              f = this.getUrisForCheckpoints(n);
            o = new Set(l.files.map(v => v.uri.toString()).filter(v => !g.has(v) && f.has(v)));
          }
          const u = new Set(o);
          for (const g of l.activeInlineDiffs ?? []) u.add(g.uri.toString());
          const h = new Map();
          return await Promise.all([...u].map(async g => {
            const f = await this._composerDataService.getOrLoadOfsContent(n.composerId, g);
            f !== void 0 && h.set(g, f);
          })), async () => {
            const g = new pA(grr);
            await Promise.all([...o].map(f => g.queue(async () => {
              try {
                const v = Ae.parse(f);
                let b;
                if (v.path.endsWith(".ipynb")) return;
                if (l.files.some(y => y.uri.toString() === f)) b = l.files.find(y => y.uri.toString() === f);else {
                  const y = a.get(f);
                  y && (b = y.checkpoint.files.find(w => w.uri.toString() === f));
                }
                if (b) {
                  const y = h.get(v.toString()),
                    w = y !== void 0 ? ry(y) : void 0;
                  if (b.isNewlyCreated) await this._composerFileService.deleteFile({
                    uri: v,
                    composerData: n
                  }), this._composerLogService.info(`[composer] Deleted newly created file ${f}`);else {
                    await this._composerFileService.createNewFileAndMaybeFolder(b.uri, n, !0);
                    let x;
                    try {
                      x = await this.composerTextModelService.createModelReference(v, n, !0);
                      const A = x.object.textEditorModel,
                        M = A.getLinesContent();
                      if (w === void 0 || b.originalModelDiffWrtV0 === void 0) {
                        this._composerLogService.error(`[composer] No original file state found for ${v.toString()}`);
                        return;
                      }
                      const D = this._composerCodeBlockService.applyDiffToLines(w, b.originalModelDiffWrtV0);
                      (M.length !== D.length || M.join(`
`) !== D.join(`
`)) && (A.setValue(D.join(`
`)), await this._composerFileService.saveFile({
                        uri: v,
                        composerData: n,
                        options: {
                          ignoreModifiedSince: !0
                        }
                      }));
                    } finally {
                      x?.dispose();
                    }
                  }
                  const E = this._inlineDiffService.inlineDiffs.nonReactive().find(x => x.uri.toString() === f);
                  E && this._inlineDiffService.remove(E.id), this._composerLogService.info(`[composer] Processed file ${f} for revert operation`);
                }
              } catch (v) {
                this._composerLogService.error(`[composer] Error processing file ${f}:`, v);
              }
            }))), g.dispose();
            for (const f of c) try {
              await this._composerFileService.deleteFolder({
                uri: Ae.parse(f),
                composerData: n
              }), this._composerLogService.info(`[composer] Deleted newly created folder ${f}`);
            } catch (v) {
              this._composerLogService.error(`[composer] Error deleting folder ${f}:`, v);
            }
            if (oKi(l)) for (const f of l.nonExistentFiles) await this._composerFileService.deleteFile({
              uri: f.uri,
              composerData: n
            }), this._composerLogService.info(`[composer] Deleted non existent file ${f.uri.toString()}`);else l.nonExistentFiles.length > 0 && this._structuredLogService.warn("composer", "Skipped untrusted legacy checkpoint deletion markers", {
              composerId: i,
              markerCount: l.nonExistentFiles.length
            });
            for (const f of l.activeInlineDiffs) {
              const {
                  uri: v,
                  originalTextDiffWrtV0: b,
                  newTextDiffWrtV0: y,
                  generationUUID: w
                } = f,
                E = h.get(v.toString()),
                x = E !== void 0 ? ry(E) : void 0;
              if (b !== void 0 && y !== void 0 && x !== void 0) {
                const A = this._composerCodeBlockService.applyDiffToLines(x, b),
                  M = this._composerCodeBlockService.applyDiffToLines(x, y);
                if (A && M) {
                  const D = M.join(`
`);
                  await this._composerFileService.writeFile({
                    uri: v,
                    bufferOrReadableOrStream: Ai.fromString(D),
                    composerData: n
                  }), await this._composerFileService.revertFile({
                    uri: v,
                    composerData: n,
                    options: {
                      soft: !1
                    }
                  });
                  const L = await this._textModelService.createModelReference(v);
                  try {
                    await this._textFileService.files.resolve(v, {
                      reload: {
                        async: !1
                      },
                      forceReadFromFile: !0
                    });
                    const O = this._inlineDiffService.inlineDiffs.nonReactive().find(B => B.uri.toString() === v.toString());
                    O && this._inlineDiffService.remove(O.id);
                    const F = M.length,
                      H = new Zl(1, F + 1);
                    await this._inlineDiffService.addDecorationsOnlyDiff({
                      uri: v,
                      generationUUID: w ?? zn(),
                      currentRange: H,
                      originalTextLines: A,
                      newTextLines: M,
                      prompt: "<checkpoint-revert>",
                      attachedToPromptBar: !1,
                      source: Lte,
                      createdAt: Date.now(),
                      composerMetadata: {
                        composerId: n.composerId,
                        composerGenerationID: n.chatGenerationUUID ?? ""
                      },
                      hideDeletionViewZones: !1
                    });
                  } finally {
                    L?.dispose();
                  }
                }
              }
            }
            r?.fromSubmitChat || (this._composerDataService.updateComposerData(e, {
              currentBubbleId: s ? t : void 0,
              editingBubbleId: s ? t : void 0,
              newlyCreatedFiles: [...l.inlineDiffNewlyCreatedResources.files],
              newlyCreatedFolders: [...l.inlineDiffNewlyCreatedResources.folders]
            }), setTimeout(() => {
              this._composerViewsService.getPrevEditingBubbleInputDelegate(i).focus();
            }, 0)), this._composerLogService.info(`[composer] Completed reverting to ${s ? "message " + t : "checkpoint"}`);
          };
        }
        async checkoutToCheckpoint(e, t) {
          const n = await this.createCheckoutCallback(e, t);
          n && (await n());
        }
        async checkoutToLatest(e) {
          if (!e) {
            this._composerLogService.error("[composer] No composer handle provided");
            return;
          }
          const t = this._composerDataService.getComposerData(e);
          if (!t) {
            this._composerLogService.error("[composer] No composer found for the given handle");
            return;
          }
          if (!t.latestCheckpointId) {
            this._composerLogService.error("[composer] No latest checkpoint found for the composer");
            return;
          }
          const n = await this._composerCheckpointStorageService.retrieveCheckpoint(t.composerId, t.latestCheckpointId);
          if (!n) {
            this._composerLogService.error("[composer] No latest checkpoint found for the composer");
            return;
          }
          return this.checkoutToCheckpoint(e, n);
        }
        async createCurrentCheckpoint(e, t, n, i, r = ur.None) {
          for (let s = 0;; s++) try {
            return await this.captureCurrentCheckpoint(e, t, n, i, r);
          } catch (o) {
            if (!(o instanceof hTt) || s > 0) throw o;
            if (this._structuredLogService.debug("composer", "Checkpoint capture failed; waiting for workspace recovery before retry", {
              composerId: e,
              bubbleId: n,
              fileOperationResult: o.fileOperationResult,
              phase: o.phase
            }), (await this._workspaceConnectionService.ensureTransportReady(r)) !== "connected") throw this._structuredLogService.warn("composer", "Checkpoint capture retry blocked by unavailable workspace", {
              composerId: e,
              bubbleId: n
            }), o;
          }
        }
        async captureCurrentCheckpoint(e, t, n, i, r = ur.None) {
          const s = this._composerDataService.getHandleIfLoaded(e),
            o = s ? this._composerDataService.getComposerData(s) : void 0;
          if (!o || !s) throw new Error("[composer] No composer found for the given ID");
          const a = cKi(),
            c = this.getUrisForCheckpoints(o);
          for (const l of c) {
            this.throwIfCheckpointCaptureCancelled(r);
            const u = Ae.parse(l),
              h = o.originalFileStates[l];
            if (h === void 0) continue;
            if (n !== void 0 && h.firstEditBubbleId === n && h.isNewlyCreated) {
              a.files.push({
                uri: u,
                originalModelDiffWrtV0: [],
                isNewlyCreated: !0
              }), a.newlyCreatedFolders.push(...h.newlyCreatedFolders.map(f => ({
                uri: f
              })));
              continue;
            }
            const p = this._composerDataService.getComposerData(s),
              g = await this._composerFileService.getFileExistence({
                uri: u,
                composerData: p,
                traceParent: i
              });
            if (g.state === "unknown") throw new hTt({
              fileOperationResult: g.result,
              phase: "existence",
              cause: g.error
            });
            if (g.state === "missing") {
              a.nonExistentFiles.push({
                uri: u
              });
              continue;
            }
            try {
              const f = this._composerDataService.getHandleIfLoaded(e);
              if (!f) throw new Error("[composer] Composer unloaded while capturing checkpoint");
              const v = this._composerCodeBlockService.getInlineDiff(f, u);
              if (v) {
                if ("newTextLines" in v && "originalTextLines" in v) {
                  const b = v.composerMetadata?.codeblockId ?? "",
                    [y, w] = await Promise.all([this._composerCodeBlockService.computeLineDiffs(f, u, v.originalTextLines, void 0, i), this._composerCodeBlockService.computeLineDiffs(f, u, v.newTextLines, void 0, i)]);
                  a.activeInlineDiffs.push({
                    uri: u,
                    codeBlockId: b,
                    originalTextDiffWrtV0: y,
                    newTextDiffWrtV0: w,
                    generationUUID: v.generationUUID
                  });
                }
              } else {
                let b;
                try {
                  b = await this.composerTextModelService.createModelReference(u, o, !0);
                  const y = b.object.textEditorModel,
                    w = await this._composerCodeBlockService.computeLineDiffs(f, u, y.getLinesContent(), void 0, i);
                  a.files.push({
                    uri: u,
                    originalModelDiffWrtV0: w
                  });
                } finally {
                  b?.dispose();
                }
              }
            } catch (f) {
              throw f instanceof hTt ? f : (this.throwIfCheckpointCaptureCancelled(r), new hTt({
                fileOperationResult: ZO(f),
                phase: "content",
                cause: f
              }));
            }
          }
          if (t) {
            const l = t.files.filter(u => u.isNewlyCreated && !a.files.find(h => h.uri.toString() === u.uri.toString()));
            a.files.push(...l), a.newlyCreatedFolders = [...t.newlyCreatedFolders];
          }
          return a.inlineDiffNewlyCreatedResources = {
            files: [...o.newlyCreatedFiles],
            folders: [...o.newlyCreatedFolders]
          }, a;
        }
        throwIfCheckpointCaptureCancelled(e) {
          if (e.isCancellationRequested) throw new Ml();
        }
        async validateCheckpointContent(e, t) {
          if (!e) return {
            isSame: !1,
            hasNotebookFiles: !1
          };
          const n = this._composerDataService.getComposerData(e);
          if (!n) return {
            isSame: !1,
            hasNotebookFiles: !1
          };
          const i = typeof t == "string";
          let r,
            s = new Set(),
            o = new Map(),
            a = new Set();
          if (typeof t == "string") {
            await this._composerDataService.loadConversationFromBubble(e, t);
            const u = n.conversationMap[t].checkpointId;
            if (!u) return {
              isSame: !0,
              hasNotebookFiles: !1
            };
            if (r = await this._composerCheckpointStorageService.retrieveCheckpoint(n.composerId, u), !r) return {
              isSame: !0,
              hasNotebookFiles: !1
            };
            const h = await this.getFilesToRevertForCheckpoint(e, t, n.currentBubbleId, r);
            s = h.filesToRevert, o = h.intermediateFiles, a = h.foldersToDelete;
          } else {
            r = t;
            const u = new Set(r.activeInlineDiffs?.map(p => p.uri.toString()) ?? []),
              h = this.getUrisForCheckpoints(n);
            s = new Set(r.files.map(p => p.uri.toString()).filter(p => !u.has(p) && h.has(p)));
          }
          const c = Array.from(s).some(u => u.endsWith(".ipynb")),
            l = await this.getCurrentFilesContent(n.composerId, Array.from(s));
          for (const u of s) {
            let h;
            if (r.files.some(g => g.uri.toString() === u)) h = r.files.find(g => g.uri.toString() === u);else {
              const g = o.get(u);
              g && (h = g.checkpoint.files.find(f => f.uri.toString() === u));
            }
            const p = l.get(u) || [];
            if (h) {
              if (h.isNewlyCreated) {
                if (await this._composerFileService.exists({
                  uri: h.uri,
                  composerData: n
                })) return {
                  isSame: !1,
                  hasNotebookFiles: c
                };
              } else {
                if (!(await this._composerFileService.exists({
                  uri: h.uri,
                  composerData: n
                }))) return {
                  isSame: !1,
                  hasNotebookFiles: c
                };
                const g = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(e, h.uri, h.originalModelDiffWrtV0 ?? [])) ?? [];
                if (!this.areContentsEqual(p, g ?? [])) return {
                  isSame: !1,
                  hasNotebookFiles: c
                };
              }
            } else if (p.length > 0) return {
              isSame: !1,
              hasNotebookFiles: c
            };
          }
          if (i) {
            const u = this._composerDataService.getLoadedConversation(e),
              h = u.findIndex(p => p.bubbleId === t);
            if (h >= 0) {
              const p = n.currentBubbleId ? u.findIndex(f => f.bubbleId === n.currentBubbleId) : u.length,
                g = this._composerDataService.getComposerCapability(e, fs.TOOL_FORMER);
              for (const f of u.slice(h + 1, p >= 0 ? p : void 0)) {
                if (f.capabilityType !== fs.TOOL_FORMER) continue;
                const v = g?.getBubbleData(f.bubbleId);
                if (!v || v.tool !== ct.TASK_V2 && v.tool !== ct.TASK) continue;
                const b = v.additionalData?.subagentComposerId;
                if (!b) continue;
                const y = this._composerDataService.getHandleIfLoaded(b) ?? (await this._composerDataService.getComposerHandleById(b).catch(() => {})),
                  w = y ? this._composerDataService.getComposerData(y) : void 0;
                if (!w?.originalFileStates || Object.keys(w.originalFileStates).length === 0) continue;
                const E = Object.keys(w.originalFileStates).filter(A => {
                  if (s.has(A)) return !1;
                  const M = Ae.parse(A);
                  return M.scheme !== ft.vscodeNotebookCell && !M.path.endsWith(".ipynb");
                });
                if (E.length === 0) continue;
                for (const A of E) if (w.originalFileStates[A].isNewlyCreated && (await this._composerFileService.exists({
                  uri: Ae.parse(A),
                  composerData: n
                }))) return {
                  isSame: !1,
                  hasNotebookFiles: c
                };
                const x = E.filter(A => !w.originalFileStates[A].isNewlyCreated);
                if (x.length > 0) {
                  await Promise.all(x.map(M => this._composerDataService.getOrLoadOfsContent(w.composerId, M)));
                  const A = await this.getCurrentFilesContent(n.composerId, x);
                  for (const M of x) {
                    const D = A.get(M) || [],
                      L = await this._composerDataService.getOrLoadOfsContent(w.composerId, M);
                    if (L === void 0) continue;
                    const O = ry(L);
                    if (!this.areContentsEqual(D, O)) return {
                      isSame: !1,
                      hasNotebookFiles: c
                    };
                  }
                }
              }
            }
          }
          if (a.size > 0 || oKi(r) && r.nonExistentFiles.length > 0) return {
            isSame: !1,
            hasNotebookFiles: c
          };
          for (const u of r.activeInlineDiffs ?? []) {
            const {
                uri: h,
                codeBlockId: p,
                originalTextDiffWrtV0: g,
                newTextDiffWrtV0: f
              } = u,
              v = this._inlineDiffService.inlineDiffs.nonReactive().find(w => w.uri.toString() === h.toString());
            if (!v) return {
              isSame: !1,
              hasNotebookFiles: c
            };
            const b = p || void 0,
              y = v.composerMetadata?.codeblockId || void 0;
            if (b !== y || n.composerId !== v.composerMetadata?.composerId) return {
              isSame: !1,
              hasNotebookFiles: c
            };
            if ("originalTextLines" in v && "newTextLines" in v) {
              const w = await this._composerCodeBlockService.getCodeBlockLinesByDiff(e, h, g ?? []),
                E = await this._composerCodeBlockService.getCodeBlockLinesByDiff(e, h, f ?? []);
              if (!w || !E || !this.areContentsEqual(w, v.originalTextLines) || !this.areContentsEqual(E, v.newTextLines)) return {
                isSame: !1,
                hasNotebookFiles: c
              };
            }
          }
          return {
            isSame: !0,
            hasNotebookFiles: c
          };
        }
        async getFilesToRevertForCheckpoint(e, t, n, i) {
          const r = this._composerDataService.getComposerData(e);
          if (!r) throw new Error("[composer] No composer found for the given handle");
          await this._composerDataService.loadConversationFromBubble(e, t);
          const s = new Set(i.activeInlineDiffs?.map(b => b.uri.toString()) ?? []),
            o = new Set(),
            a = new Map();
          i.newlyCreatedFolders.forEach(b => {
            o.add(b.uri.toString());
          });
          const c = this._composerDataService.getLoadedConversation(e),
            l = c.findIndex(b => b.bubbleId === t) + 1,
            u = n ? c.findIndex(b => b.bubbleId === n) : c.length,
            h = c.slice(l, u).flatMap(b => b.checkpointId ? [b.checkpointId] : []),
            p = new pA(grr);
          let g;
          try {
            g = await Promise.all(h.map(b => p.queue(() => this._composerCheckpointStorageService.retrieveCheckpoint(r.composerId, b))));
          } finally {
            p.dispose();
          }
          for (const b of g) b && (b.files.forEach(y => {
            const w = y.uri.toString();
            !i.files.some(E => E.uri.toString() === w) && !a.has(w) && !s.has(w) && a.set(w, {
              checkpoint: b
            });
          }), b.newlyCreatedFolders.forEach(y => {
            o.add(y.uri.toString());
          }));
          const f = this.getUrisForCheckpoints(r);
          return {
            filesToRevert: new Set([...i.files.filter(b => !s.has(b.uri.toString())).map(b => b.uri.toString()), ...a.keys()].filter(b => f.has(b))),
            intermediateFiles: a,
            foldersToDelete: o
          };
        }
        getUrisForCheckpoints(e) {
          if (e.isNAL) return new Set(Array.from(Object.keys(e.originalFileStates)).filter(r => {
            const s = Ae.parse(r);
            return s.scheme !== ft.vscodeNotebookCell && !s.path.endsWith(".ipynb");
          }));
          const t = new Set();
          for (const r of Object.keys(e.codeBlockData)) t.add(r);
          const n = this._composerDataService.getHandleIfLoaded(e.composerId),
            i = n ? this._composerDataService.getLoadedConversation(n) : [];
          for (const r of i) if (r.capabilityType === fs.TOOL_FORMER) {
            const s = n ? this._composerDataService.getComposerCapability(n, fs.TOOL_FORMER)?.getBubbleData(r.bubbleId) : void 0;
            if (s?.tool === ct.DELETE_FILE && s.params?.relativeWorkspacePath) {
              const o = this._workspaceContextService.resolveRelativePath(s.params.relativeWorkspacePath);
              t.add(o.toString());
            }
          }
          return new Set(Array.from(t).filter(r => {
            const s = Ae.parse(r);
            return s.scheme !== ft.vscodeNotebookCell && !s.path.endsWith(".ipynb");
          }));
        }
        areContentsEqual(e, t) {
          if (e.length !== t.length) return !1;
          for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
          return !0;
        }
        async getFileContentsGivenCheckpoint(e, t, n) {
          const i = n.toString(),
            r = t.activeInlineDiffs.find(a => a.uri.toString() === i),
            s = t.files.find(a => a.uri.toString() === i);
          let o = null;
          if (r && r.newTextDiffWrtV0) o = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(e, n, r.newTextDiffWrtV0))?.join(`
`) ?? null;else if (s && s.originalModelDiffWrtV0) {
            if (s.isNewlyCreated && s.originalModelDiffWrtV0.length === 0) return null;
            o = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(e, n, s.originalModelDiffWrtV0))?.join(`
`) ?? null;
          }
          return o;
        }
        async getFileContentsGivenBubbleId(e, t, n, i) {
          if (!e) return {
            case: "notFound"
          };
          const r = this._composerDataService.getComposerData(e);
          if (!r) return {
            case: "notFound"
          };
          const s = await wP_(this._composerDataService, e, t);
          if (!s) return {
            case: "notFound"
          };
          let o = s.checkpointId;
          i?.isAfterCheckpoint && (o = s.afterCheckpointId);
          const a = o ? await this._composerCheckpointStorageService.retrieveCheckpoint(r.composerId, o) : void 0;
          if (!a) return {
            case: "notFound"
          };
          const c = await this.getFileContentsGivenCheckpoint(e, a, n);
          if (c === null) {
            const l = n.toString();
            return r.originalFileStates[l]?.isNewlyCreated ? {
              case: "isNewlyCreated"
            } : {
              case: "notFound"
            };
          }
          return {
            case: "contents",
            contents: c
          };
        }
        async updateComposerBubbleCheckpoint(e, t, n, i, r = ur.None) {
          const s = Date.now(),
            o = `${e}:${t}:${n?.isAfterCheckpoint === !0 ? "after" : "before"}`,
            a = this._checkpointCaptureGuard.bump(o),
            c = () => a.isCurrent() && !r.isCancellationRequested && n?.shouldContinue?.() !== !1;
          try {
            if (!c()) throw new Ml();
            const l = await this.createCurrentCheckpoint(e, void 0, t, i, r);
            await this._checkpointCommitSequencer.queue(o, async () => {
              if (!c()) throw new Ml();
              const u = this._composerDataService.getHandleIfLoaded(e);
              if (!u) throw new Ml();
              await this._composerDataService.updateComposerBubbleCheckpoint(u, t, l, {
                isAfterCheckpoint: n?.isAfterCheckpoint ?? !1,
                shouldCommit: c
              }, i);
            });
          } finally {
            a.isCurrent() && this._checkpointCaptureGuard.delete(o);
            const l = Date.now();
            this._composerLogService.debug(`[composer.checkpoint] Updated composer bubble checkpoint for composer ${e} in ${l - s}ms`);
          }
        }
        async updateLastCheckpointWithFileIfNotTracked(e, t, n) {
          if (!e) return;
          const i = e.data.composerId,
            r = this._composerDataService.getLastBubbleWhere(e, o => !!o.checkpointId),
            s = r?.checkpointId ? await this._composerCheckpointStorageService.retrieveCheckpoint(i, r.checkpointId) : void 0;
          if (!t.path.endsWith(".ipynb") && r) {
            const o = s?.files.some(c => c.uri.toString() === t.toString()) || s?.activeInlineDiffs.some(c => c.uri.toString() === t.toString());
            let a = [" "];
            if (!o) {
              if (n?.forceModelContent) a = n.forceModelContent;else {
                let u;
                try {
                  const h = e.data;
                  u = await this.composerTextModelService.createModelReference(t, h, !0), a = u.object.textEditorModel.getLinesContent();
                } finally {
                  u?.dispose();
                }
              }
              const c = await this._composerCodeBlockService.computeLineDiffs(e, t, a),
                l = ["conversationMap", r.bubbleId, "checkpointId"];
              if (s === void 0) {
                const u = cKi(),
                  h = await this._composerCheckpointStorageService.storeCheckpoint(i, u);
                this._composerDataService.updateComposerDataSetStore(e, p => p(...l, h));
              }
              if (r?.checkpointId) {
                const u = r.checkpointId;
                await this._composerCheckpointStorageService.updateCheckpoint(i, u, h => {
                  h.files.push({
                    uri: t,
                    originalModelDiffWrtV0: c,
                    isNewlyCreated: n?.isNewlyCreated ?? !1
                  }), h.newlyCreatedFolders.push(...(n?.newlyCreatedFolders ?? []));
                });
              }
            }
          }
        }
      }, re([Zs("ComposerCheckpointService.getCurrentFilesContent")], WZ.prototype, "getCurrentFilesContent", null), re([Zs("ComposerCheckpointService.createCheckoutCallback")], WZ.prototype, "createCheckoutCallback", null), re([Zs("ComposerCheckpointService.createCheckoutCallbackWithInlineDiffs")], WZ.prototype, "createCheckoutCallbackWithInlineDiffs", null), re([Zs("ComposerCheckpointService.checkoutToCheckpoint")], WZ.prototype, "checkoutToCheckpoint", null), re([Zs("ComposerCheckpointService.checkoutToLatest")], WZ.prototype, "checkoutToLatest", null), re([Zs("ComposerCheckpointService.createCurrentCheckpoint")], WZ.prototype, "createCurrentCheckpoint", null), re([Zs("ComposerCheckpointService.validateCheckpointContent")], WZ.prototype, "validateCheckpointContent", null), re([Zs("ComposerCheckpointService.getFilesToRevertForCheckpoint")], WZ.prototype, "getFilesToRevertForCheckpoint", null), re([Zs("ComposerCheckpointService.getUrisForCheckpoints")], WZ.prototype, "getUrisForCheckpoints", null), re([Zs("ComposerCheckpointService.areContentsEqual")], WZ.prototype, "areContentsEqual", null), re([Zs("ComposerCheckpointService.getFileContentsGivenCheckpoint")], WZ.prototype, "getFileContentsGivenCheckpoint", null), re([Zs("ComposerCheckpointService.getFileContentsGivenBubbleId")], WZ.prototype, "getFileContentsGivenBubbleId", null), WZ = re([C(0, Qs), C(1, wt), C(2, pz), C(3, m0), C(4, QD), C(5, Co), C(6, lye), C(7, Yo), C(8, ei), C(9, Wn), C(10, WCt), C(11, lae), C(12, tm), C(13, wc), C(14, Y7e), C(15, Yh), C(16, gb)], WZ), un(Git, WZ, 1);
    }
  });