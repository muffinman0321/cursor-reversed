var ZEt = L({
    "conversationBodyAccess.js"() {
      "use strict";

      E();
    }
  }),
  Slt,
  uhs,
  aYt,
  yle,
  JEt = L({
    "composerCheckpointService.js"() {
      "use strict";

      E(), kt(), Hl(), Xn(), Kg(), fo(), bi(), Ve(), Da(), Un(), C2(), g_(), Vg(), OE(), Sn(), Pm(), Ja(), U4(), Ss(), wr(), Bg(), ds(), Tie(), axn(), Yi(), eTe(), ZEt(), og(), Lu(), Fze(), za(), yD(), ta(), y_(), ID(), FHe(), fs(), Wpe(), jm(), cI(), Slt = Qn("composerCheckpointService"), uhs = 8, aYt = class extends Error {
        constructor(t) {
          super("Unable to create a restore point because the workspace files are unavailable.", {
            cause: t.cause
          }), this.name = "ComposerCheckpointCaptureError", this.fileOperationResult = t.fileOperationResult, this.phase = t.phase;
        }
      }, yle = class extends at {
        constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _) {
          super(), this._composerDataService = t, this._instantiationService = e, this._composerFileService = n, this._prettyDialogService = i, this._inlineDiffService = r, this._reactiveStorageService = s, this.composerTextModelService = o, this._analyticsService = a, this._workspaceContextService = l, this._commandService = c, this._composerCheckpointStorageService = u, this._composerCodeBlockService = d, this._textFileService = h, this._textModelService = p, this._workspaceConnectionService = f, this._structuredLogService = g, this._composerLogService = _, this._checkpointCaptureGuard = new fPe(), this._checkpointCommitSequencer = new HOe();
        }
        get _composerViewsService() {
          return this._instantiationService.invokeFunction(t => t.get(Uy));
        }
        async getCurrentFilesContent(t, e) {
          const n = new Map(),
            i = this._composerDataService.getHandleIfLoaded(t),
            r = i ? this._composerDataService.getComposerData(i) : void 0,
            s = new Rx(uhs);
          try {
            await Promise.all(e.map(o => s.queue(async () => {
              if (!(await this._composerFileService.exists({
                uri: st.parse(o),
                composerData: r
              }))) return;
              const a = st.parse(o);
              let l;
              try {
                l = await this.composerTextModelService.createModelReference(a, r, !0);
                const u = l.object.textEditorModel.getLinesContent();
                n.set(o, u);
              } finally {
                l?.dispose();
              }
            })));
          } finally {
            s.dispose();
          }
          return n;
        }
        async createCheckoutCallback(t, e, n, i) {
          if (!t) {
            this._composerLogService.error("[composer] No composer handle provided");
            return;
          }
          const r = this._composerDataService.getComposerData(t);
          if (!r) {
            this._composerLogService.error("[composer] No composer found for the given handle");
            return;
          }
          const s = r.composerId,
            o = typeof e == "string";
          if (o && r.currentBubbleId === e) {
            this._composerLogService.info("[composer] Already at the target message");
            return;
          }
          let a;
          if (o && (a = r.fullConversationHeadersOnly.findIndex(p => p.bubbleId === e), a === -1)) {
            this._composerLogService.error("[composer] No message found with the given bubble ID or message has no checkpoint");
            return;
          }
          const l = n?.checkpointValidation ?? (await this.validateCheckpointContent(t, e)),
            c = async () => {
              if (r.currentBubbleId === void 0 && o) {
                const p = r.latestCheckpointId ? await this._composerCheckpointStorageService.retrieveCheckpoint(s, r.latestCheckpointId) : void 0,
                  f = await this.createCurrentCheckpoint(s, p);
                if (r.latestCheckpointId && p) await this._composerCheckpointStorageService.updateCheckpoint(s, r.latestCheckpointId, g => {
                  Object.assign(g, f);
                });else {
                  const g = await this._composerCheckpointStorageService.storeCheckpoint(s, f);
                  this._composerDataService.updateComposerData(t, {
                    latestCheckpointId: g
                  });
                }
              }
            };
          if (l.isSame) {
            this._composerLogService.info("[composer] Checkout to message is the same as current"), n?.fromSubmitChat || (await c(), this._commandService.executeCommand(Vki, s), this._composerDataService.updateComposerData(t, {
              currentBubbleId: o ? e : void 0,
              editingBubbleId: o ? e : void 0
            }), setTimeout(() => {
              this._composerViewsService.getPrevEditingBubbleInputDelegate(s).focus();
            }, 0));
            return;
          }
          if (!n?.fromSubmitChat) {
            let p;
            if (l.hasNotebookFiles ? p = `You can always undo this later.
Note: Notebook cells are not supported for reverting.` : p = "You can always undo this later.", (await this._prettyDialogService.openDialog({
              title: "Discard all changes up to this checkpoint?",
              message: p,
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
            this._commandService.executeCommand(Vki, s);
          }
          const u = r.currentBubbleId ? r.fullConversationHeadersOnly.findIndex(p => p.bubbleId === r.currentBubbleId) : r.fullConversationHeadersOnly.length - 1;
          let d = !o;
          a && (d = a > u), this._analyticsService.trackEvent("composer.checkout_to_message", {
            messageIndex: a,
            isMovingForward: d
          }), n?.fromSubmitChat || (await c());
          const h = await this.createCheckoutCallbackWithInlineDiffs(t, e, r, s, n);
          if (h) return async () => {
            await h(), await tfh({
              activeCanvas: vhe(this._composerDataService.getComposerData(t)?.activeCanvas),
              fileExists: p => this._composerFileService.exists({
                uri: xui(p),
                composerData: r,
                traceParent: i
              }),
              clearActiveCanvas: () => this._composerDataService.updateComposerDataSetStore(t, p => p("activeCanvas", void 0))
            });
          };
        }
        async createCheckoutCallbackWithInlineDiffs(t, e, n, i, r) {
          const s = typeof e == "string";
          let o = new Set(),
            a = new Map(),
            l = new Set(),
            c;
          if (s) {
            await this._composerDataService.loadConversationFromBubble(t, e);
            const p = n.conversationMap[e].checkpointId;
            c = await this._composerCheckpointStorageService.retrieveCheckpoint(i, p);
          } else c = e;
          if (!c) throw new Error("[composer] No checkpoint found for the given bubble ID");
          if (s) {
            const p = await this.getFilesToRevertForCheckpoint(t, e, n.currentBubbleId, c);
            o = p.filesToRevert, a = p.intermediateFiles, l = p.foldersToDelete;
          } else {
            const p = new Set(c.activeInlineDiffs?.map(g => g.uri.toString()) ?? []),
              f = this.getUrisForCheckpoints(n);
            o = new Set(c.files.map(g => g.uri.toString()).filter(g => !p.has(g) && f.has(g)));
          }
          const u = new Set(o);
          for (const p of c.activeInlineDiffs ?? []) u.add(p.uri.toString());
          const d = new Map();
          return await Promise.all([...u].map(async p => {
            const f = await this._composerDataService.getOrLoadOfsContent(n.composerId, p);
            f !== void 0 && d.set(p, f);
          })), async () => {
            const p = new Rx(uhs);
            await Promise.all([...o].map(f => p.queue(async () => {
              try {
                const g = st.parse(f);
                let _;
                if (g.path.endsWith(".ipynb")) return;
                if (c.files.some(b => b.uri.toString() === f)) _ = c.files.find(b => b.uri.toString() === f);else {
                  const b = a.get(f);
                  b && (_ = b.checkpoint.files.find(y => y.uri.toString() === f));
                }
                if (_) {
                  const b = d.get(g.toString()),
                    y = b !== void 0 ? C0(b) : void 0;
                  if (_.isNewlyCreated) await this._composerFileService.deleteFile({
                    uri: g,
                    composerData: n
                  }), this._composerLogService.info(`[composer] Deleted newly created file ${f}`);else {
                    await this._composerFileService.createNewFileAndMaybeFolder(_.uri, n, !0);
                    let k;
                    try {
                      k = await this.composerTextModelService.createModelReference(g, n, !0);
                      const w = k.object.textEditorModel,
                        T = w.getLinesContent();
                      if (y === void 0 || _.originalModelDiffWrtV0 === void 0) {
                        this._composerLogService.error(`[composer] No original file state found for ${g.toString()}`);
                        return;
                      }
                      const I = this._composerCodeBlockService.applyDiffToLines(y, _.originalModelDiffWrtV0);
                      (T.length !== I.length || T.join(`
`) !== I.join(`
`)) && (w.setValue(I.join(`
`)), await this._composerFileService.saveFile({
                        uri: g,
                        composerData: n,
                        options: {
                          ignoreModifiedSince: !0
                        }
                      }));
                    } finally {
                      k?.dispose();
                    }
                  }
                  const S = this._inlineDiffService.inlineDiffs.nonReactive().find(k => k.uri.toString() === f);
                  S && this._inlineDiffService.remove(S.id), this._composerLogService.info(`[composer] Processed file ${f} for revert operation`);
                }
              } catch (g) {
                this._composerLogService.error(`[composer] Error processing file ${f}:`, g);
              }
            }))), p.dispose();
            for (const f of l) try {
              await this._composerFileService.deleteFolder({
                uri: st.parse(f),
                composerData: n
              }), this._composerLogService.info(`[composer] Deleted newly created folder ${f}`);
            } catch (g) {
              this._composerLogService.error(`[composer] Error deleting folder ${f}:`, g);
            }
            if (Hts(c)) for (const f of c.nonExistentFiles) await this._composerFileService.deleteFile({
              uri: f.uri,
              composerData: n
            }), this._composerLogService.info(`[composer] Deleted non existent file ${f.uri.toString()}`);else c.nonExistentFiles.length > 0 && this._structuredLogService.warn("composer", "Skipped untrusted legacy checkpoint deletion markers", {
              composerId: i,
              markerCount: c.nonExistentFiles.length
            });
            for (const f of c.activeInlineDiffs) {
              const {
                  uri: g,
                  originalTextDiffWrtV0: _,
                  newTextDiffWrtV0: b,
                  generationUUID: y
                } = f,
                S = d.get(g.toString()),
                k = S !== void 0 ? C0(S) : void 0;
              if (_ !== void 0 && b !== void 0 && k !== void 0) {
                const w = this._composerCodeBlockService.applyDiffToLines(k, _),
                  T = this._composerCodeBlockService.applyDiffToLines(k, b);
                if (w && T) {
                  const I = T.join(`
`);
                  await this._composerFileService.writeFile({
                    uri: g,
                    bufferOrReadableOrStream: Ar.fromString(I),
                    composerData: n
                  }), await this._composerFileService.revertFile({
                    uri: g,
                    composerData: n,
                    options: {
                      soft: !1
                    }
                  });
                  const A = await this._textModelService.createModelReference(g);
                  try {
                    await this._textFileService.files.resolve(g, {
                      reload: {
                        async: !1
                      },
                      forceReadFromFile: !0
                    });
                    const P = this._inlineDiffService.inlineDiffs.nonReactive().find(O => O.uri.toString() === g.toString());
                    P && this._inlineDiffService.remove(P.id);
                    const M = T.length,
                      N = new md(1, M + 1);
                    await this._inlineDiffService.addDecorationsOnlyDiff({
                      uri: g,
                      generationUUID: y ?? xi(),
                      currentRange: N,
                      originalTextLines: w,
                      newTextLines: T,
                      prompt: "<checkpoint-revert>",
                      attachedToPromptBar: !1,
                      source: wbe,
                      createdAt: Date.now(),
                      composerMetadata: {
                        composerId: n.composerId,
                        composerGenerationID: n.chatGenerationUUID ?? ""
                      },
                      hideDeletionViewZones: !1
                    });
                  } finally {
                    A?.dispose();
                  }
                }
              }
            }
            r?.fromSubmitChat || (this._composerDataService.updateComposerData(t, {
              currentBubbleId: s ? e : void 0,
              editingBubbleId: s ? e : void 0,
              newlyCreatedFiles: [...c.inlineDiffNewlyCreatedResources.files],
              newlyCreatedFolders: [...c.inlineDiffNewlyCreatedResources.folders]
            }), setTimeout(() => {
              this._composerViewsService.getPrevEditingBubbleInputDelegate(i).focus();
            }, 0)), this._composerLogService.info(`[composer] Completed reverting to ${s ? "message " + e : "checkpoint"}`);
          };
        }
        async checkoutToCheckpoint(t, e) {
          const n = await this.createCheckoutCallback(t, e);
          n && (await n());
        }
        async checkoutToLatest(t) {
          if (!t) {
            this._composerLogService.error("[composer] No composer handle provided");
            return;
          }
          const e = this._composerDataService.getComposerData(t);
          if (!e) {
            this._composerLogService.error("[composer] No composer found for the given handle");
            return;
          }
          if (!e.latestCheckpointId) {
            this._composerLogService.error("[composer] No latest checkpoint found for the composer");
            return;
          }
          const n = await this._composerCheckpointStorageService.retrieveCheckpoint(e.composerId, e.latestCheckpointId);
          if (!n) {
            this._composerLogService.error("[composer] No latest checkpoint found for the composer");
            return;
          }
          return this.checkoutToCheckpoint(t, n);
        }
        async createCurrentCheckpoint(t, e, n, i, r = Qs.None) {
          for (let s = 0;; s++) try {
            return await this.captureCurrentCheckpoint(t, e, n, i, r);
          } catch (o) {
            if (!(o instanceof aYt) || s > 0) throw o;
            if (this._structuredLogService.debug("composer", "Checkpoint capture failed; waiting for workspace recovery before retry", {
              composerId: t,
              bubbleId: n,
              fileOperationResult: o.fileOperationResult,
              phase: o.phase
            }), (await this._workspaceConnectionService.ensureTransportReady(r)) !== "connected") throw this._structuredLogService.warn("composer", "Checkpoint capture retry blocked by unavailable workspace", {
              composerId: t,
              bubbleId: n
            }), o;
          }
        }
        async captureCurrentCheckpoint(t, e, n, i, r = Qs.None) {
          const s = this._composerDataService.getHandleIfLoaded(t),
            o = s ? this._composerDataService.getComposerData(s) : void 0;
          if (!o || !s) throw new Error("[composer] No composer found for the given ID");
          const a = Gts(),
            l = this.getUrisForCheckpoints(o);
          for (const c of l) {
            this.throwIfCheckpointCaptureCancelled(r);
            const u = st.parse(c),
              d = o.originalFileStates[c];
            if (d === void 0) continue;
            if (n !== void 0 && d.firstEditBubbleId === n && d.isNewlyCreated) {
              a.files.push({
                uri: u,
                originalModelDiffWrtV0: [],
                isNewlyCreated: !0
              }), a.newlyCreatedFolders.push(...d.newlyCreatedFolders.map(f => ({
                uri: f
              })));
              continue;
            }
            const h = this._composerDataService.getComposerData(s),
              p = await this._composerFileService.getFileExistence({
                uri: u,
                composerData: h,
                traceParent: i
              });
            if (p.state === "unknown") throw new aYt({
              fileOperationResult: p.result,
              phase: "existence",
              cause: p.error
            });
            if (p.state === "missing") {
              a.nonExistentFiles.push({
                uri: u
              });
              continue;
            }
            try {
              const f = this._composerDataService.getHandleIfLoaded(t);
              if (!f) throw new Error("[composer] Composer unloaded while capturing checkpoint");
              const g = this._composerCodeBlockService.getInlineDiff(f, u);
              if (g) {
                if ("newTextLines" in g && "originalTextLines" in g) {
                  const _ = g.composerMetadata?.codeblockId ?? "",
                    [b, y] = await Promise.all([this._composerCodeBlockService.computeLineDiffs(f, u, g.originalTextLines, void 0, i), this._composerCodeBlockService.computeLineDiffs(f, u, g.newTextLines, void 0, i)]);
                  a.activeInlineDiffs.push({
                    uri: u,
                    codeBlockId: _,
                    originalTextDiffWrtV0: b,
                    newTextDiffWrtV0: y,
                    generationUUID: g.generationUUID
                  });
                }
              } else {
                let _;
                try {
                  _ = await this.composerTextModelService.createModelReference(u, o, !0);
                  const b = _.object.textEditorModel,
                    y = await this._composerCodeBlockService.computeLineDiffs(f, u, b.getLinesContent(), void 0, i);
                  a.files.push({
                    uri: u,
                    originalModelDiffWrtV0: y
                  });
                } finally {
                  _?.dispose();
                }
              }
            } catch (f) {
              throw f instanceof aYt ? f : (this.throwIfCheckpointCaptureCancelled(r), new aYt({
                fileOperationResult: aM(f),
                phase: "content",
                cause: f
              }));
            }
          }
          if (e) {
            const c = e.files.filter(u => u.isNewlyCreated && !a.files.find(d => d.uri.toString() === u.uri.toString()));
            a.files.push(...c), a.newlyCreatedFolders = [...e.newlyCreatedFolders];
          }
          return a.inlineDiffNewlyCreatedResources = {
            files: [...o.newlyCreatedFiles],
            folders: [...o.newlyCreatedFolders]
          }, a;
        }
        throwIfCheckpointCaptureCancelled(t) {
          if (t.isCancellationRequested) throw new Mc();
        }
        async validateCheckpointContent(t, e) {
          if (!t) return {
            isSame: !1,
            hasNotebookFiles: !1
          };
          const n = this._composerDataService.getComposerData(t);
          if (!n) return {
            isSame: !1,
            hasNotebookFiles: !1
          };
          const i = typeof e == "string";
          let r,
            s = new Set(),
            o = new Map(),
            a = new Set();
          if (typeof e == "string") {
            await this._composerDataService.loadConversationFromBubble(t, e);
            const u = n.conversationMap[e].checkpointId;
            if (!u) return {
              isSame: !0,
              hasNotebookFiles: !1
            };
            if (r = await this._composerCheckpointStorageService.retrieveCheckpoint(n.composerId, u), !r) return {
              isSame: !0,
              hasNotebookFiles: !1
            };
            const d = await this.getFilesToRevertForCheckpoint(t, e, n.currentBubbleId, r);
            s = d.filesToRevert, o = d.intermediateFiles, a = d.foldersToDelete;
          } else {
            r = e;
            const u = new Set(r.activeInlineDiffs?.map(h => h.uri.toString()) ?? []),
              d = this.getUrisForCheckpoints(n);
            s = new Set(r.files.map(h => h.uri.toString()).filter(h => !u.has(h) && d.has(h)));
          }
          const l = Array.from(s).some(u => u.endsWith(".ipynb")),
            c = await this.getCurrentFilesContent(n.composerId, Array.from(s));
          for (const u of s) {
            let d;
            if (r.files.some(p => p.uri.toString() === u)) d = r.files.find(p => p.uri.toString() === u);else {
              const p = o.get(u);
              p && (d = p.checkpoint.files.find(f => f.uri.toString() === u));
            }
            const h = c.get(u) || [];
            if (d) {
              if (d.isNewlyCreated) {
                if (await this._composerFileService.exists({
                  uri: d.uri,
                  composerData: n
                })) return {
                  isSame: !1,
                  hasNotebookFiles: l
                };
              } else {
                if (!(await this._composerFileService.exists({
                  uri: d.uri,
                  composerData: n
                }))) return {
                  isSame: !1,
                  hasNotebookFiles: l
                };
                const p = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(t, d.uri, d.originalModelDiffWrtV0 ?? [])) ?? [];
                if (!this.areContentsEqual(h, p ?? [])) return {
                  isSame: !1,
                  hasNotebookFiles: l
                };
              }
            } else if (h.length > 0) return {
              isSame: !1,
              hasNotebookFiles: l
            };
          }
          if (i) {
            const u = this._composerDataService.getLoadedConversation(t),
              d = u.findIndex(h => h.bubbleId === e);
            if (d >= 0) {
              const h = n.currentBubbleId ? u.findIndex(f => f.bubbleId === n.currentBubbleId) : u.length,
                p = this._composerDataService.getComposerCapability(t, lo.TOOL_FORMER);
              for (const f of u.slice(d + 1, h >= 0 ? h : void 0)) {
                if (f.capabilityType !== lo.TOOL_FORMER) continue;
                const g = p?.getBubbleData(f.bubbleId);
                if (!g || g.tool !== St.TASK_V2 && g.tool !== St.TASK) continue;
                const _ = g.additionalData?.subagentComposerId;
                if (!_) continue;
                const b = this._composerDataService.getHandleIfLoaded(_) ?? (await this._composerDataService.getComposerHandleById(_).catch(() => {})),
                  y = b ? this._composerDataService.getComposerData(b) : void 0;
                if (!y?.originalFileStates || Object.keys(y.originalFileStates).length === 0) continue;
                const S = Object.keys(y.originalFileStates).filter(w => {
                  if (s.has(w)) return !1;
                  const T = st.parse(w);
                  return T.scheme !== Mt.vscodeNotebookCell && !T.path.endsWith(".ipynb");
                });
                if (S.length === 0) continue;
                for (const w of S) if (y.originalFileStates[w].isNewlyCreated && (await this._composerFileService.exists({
                  uri: st.parse(w),
                  composerData: n
                }))) return {
                  isSame: !1,
                  hasNotebookFiles: l
                };
                const k = S.filter(w => !y.originalFileStates[w].isNewlyCreated);
                if (k.length > 0) {
                  await Promise.all(k.map(T => this._composerDataService.getOrLoadOfsContent(y.composerId, T)));
                  const w = await this.getCurrentFilesContent(n.composerId, k);
                  for (const T of k) {
                    const I = w.get(T) || [],
                      A = await this._composerDataService.getOrLoadOfsContent(y.composerId, T);
                    if (A === void 0) continue;
                    const P = C0(A);
                    if (!this.areContentsEqual(I, P)) return {
                      isSame: !1,
                      hasNotebookFiles: l
                    };
                  }
                }
              }
            }
          }
          if (a.size > 0 || Hts(r) && r.nonExistentFiles.length > 0) return {
            isSame: !1,
            hasNotebookFiles: l
          };
          for (const u of r.activeInlineDiffs ?? []) {
            const {
                uri: d,
                codeBlockId: h,
                originalTextDiffWrtV0: p,
                newTextDiffWrtV0: f
              } = u,
              g = this._inlineDiffService.inlineDiffs.nonReactive().find(y => y.uri.toString() === d.toString());
            if (!g) return {
              isSame: !1,
              hasNotebookFiles: l
            };
            const _ = h || void 0,
              b = g.composerMetadata?.codeblockId || void 0;
            if (_ !== b || n.composerId !== g.composerMetadata?.composerId) return {
              isSame: !1,
              hasNotebookFiles: l
            };
            if ("originalTextLines" in g && "newTextLines" in g) {
              const y = await this._composerCodeBlockService.getCodeBlockLinesByDiff(t, d, p ?? []),
                S = await this._composerCodeBlockService.getCodeBlockLinesByDiff(t, d, f ?? []);
              if (!y || !S || !this.areContentsEqual(y, g.originalTextLines) || !this.areContentsEqual(S, g.newTextLines)) return {
                isSame: !1,
                hasNotebookFiles: l
              };
            }
          }
          return {
            isSame: !0,
            hasNotebookFiles: l
          };
        }
        async getFilesToRevertForCheckpoint(t, e, n, i) {
          const r = this._composerDataService.getComposerData(t);
          if (!r) throw new Error("[composer] No composer found for the given handle");
          await this._composerDataService.loadConversationFromBubble(t, e);
          const s = new Set(i.activeInlineDiffs?.map(_ => _.uri.toString()) ?? []),
            o = new Set(),
            a = new Map();
          i.newlyCreatedFolders.forEach(_ => {
            o.add(_.uri.toString());
          });
          const l = this._composerDataService.getLoadedConversation(t),
            c = l.findIndex(_ => _.bubbleId === e) + 1,
            u = n ? l.findIndex(_ => _.bubbleId === n) : l.length,
            d = l.slice(c, u).flatMap(_ => _.checkpointId ? [_.checkpointId] : []),
            h = new Rx(uhs);
          let p;
          try {
            p = await Promise.all(d.map(_ => h.queue(() => this._composerCheckpointStorageService.retrieveCheckpoint(r.composerId, _))));
          } finally {
            h.dispose();
          }
          for (const _ of p) _ && (_.files.forEach(b => {
            const y = b.uri.toString();
            !i.files.some(S => S.uri.toString() === y) && !a.has(y) && !s.has(y) && a.set(y, {
              checkpoint: _
            });
          }), _.newlyCreatedFolders.forEach(b => {
            o.add(b.uri.toString());
          }));
          const f = this.getUrisForCheckpoints(r);
          return {
            filesToRevert: new Set([...i.files.filter(_ => !s.has(_.uri.toString())).map(_ => _.uri.toString()), ...a.keys()].filter(_ => f.has(_))),
            intermediateFiles: a,
            foldersToDelete: o
          };
        }
        getUrisForCheckpoints(t) {
          if (t.isNAL) return new Set(Array.from(Object.keys(t.originalFileStates)).filter(r => {
            const s = st.parse(r);
            return s.scheme !== Mt.vscodeNotebookCell && !s.path.endsWith(".ipynb");
          }));
          const e = new Set();
          for (const r of Object.keys(t.codeBlockData)) e.add(r);
          const n = this._composerDataService.getHandleIfLoaded(t.composerId),
            i = n ? this._composerDataService.getLoadedConversation(n) : [];
          for (const r of i) if (r.capabilityType === lo.TOOL_FORMER) {
            const s = n ? this._composerDataService.getComposerCapability(n, lo.TOOL_FORMER)?.getBubbleData(r.bubbleId) : void 0;
            if (s?.tool === St.DELETE_FILE && s.params?.relativeWorkspacePath) {
              const o = this._workspaceContextService.resolveRelativePath(s.params.relativeWorkspacePath);
              e.add(o.toString());
            }
          }
          return new Set(Array.from(e).filter(r => {
            const s = st.parse(r);
            return s.scheme !== Mt.vscodeNotebookCell && !s.path.endsWith(".ipynb");
          }));
        }
        areContentsEqual(t, e) {
          if (t.length !== e.length) return !1;
          for (let n = 0; n < t.length; n++) if (t[n] !== e[n]) return !1;
          return !0;
        }
        async getFileContentsGivenCheckpoint(t, e, n) {
          const i = n.toString(),
            r = e.activeInlineDiffs.find(a => a.uri.toString() === i),
            s = e.files.find(a => a.uri.toString() === i);
          let o = null;
          if (r && r.newTextDiffWrtV0) o = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(t, n, r.newTextDiffWrtV0))?.join(`
`) ?? null;else if (s && s.originalModelDiffWrtV0) {
            if (s.isNewlyCreated && s.originalModelDiffWrtV0.length === 0) return null;
            o = (await this._composerCodeBlockService.getCodeBlockLinesByDiff(t, n, s.originalModelDiffWrtV0))?.join(`
`) ?? null;
          }
          return o;
        }
        async getFileContentsGivenBubbleId(t, e, n, i) {
          if (!t) return {
            case: "notFound"
          };
          const r = this._composerDataService.getComposerData(t);
          if (!r) return {
            case: "notFound"
          };
          const s = await Wr0(this._composerDataService, t, e);
          if (!s) return {
            case: "notFound"
          };
          let o = s.checkpointId;
          i?.isAfterCheckpoint && (o = s.afterCheckpointId);
          const a = o ? await this._composerCheckpointStorageService.retrieveCheckpoint(r.composerId, o) : void 0;
          if (!a) return {
            case: "notFound"
          };
          const l = await this.getFileContentsGivenCheckpoint(t, a, n);
          if (l === null) {
            const c = n.toString();
            return r.originalFileStates[c]?.isNewlyCreated ? {
              case: "isNewlyCreated"
            } : {
              case: "notFound"
            };
          }
          return {
            case: "contents",
            contents: l
          };
        }
        async updateComposerBubbleCheckpoint(t, e, n, i, r = Qs.None) {
          const s = Date.now(),
            o = `${t}:${e}:${n?.isAfterCheckpoint === !0 ? "after" : "before"}`,
            a = this._checkpointCaptureGuard.bump(o),
            l = () => a.isCurrent() && !r.isCancellationRequested && n?.shouldContinue?.() !== !1;
          try {
            if (!l()) throw new Mc();
            const c = await this.createCurrentCheckpoint(t, void 0, e, i, r);
            await this._checkpointCommitSequencer.queue(o, async () => {
              if (!l()) throw new Mc();
              const u = this._composerDataService.getHandleIfLoaded(t);
              if (!u) throw new Mc();
              await this._composerDataService.updateComposerBubbleCheckpoint(u, e, c, {
                isAfterCheckpoint: n?.isAfterCheckpoint ?? !1,
                shouldCommit: l
              }, i);
            });
          } finally {
            a.isCurrent() && this._checkpointCaptureGuard.delete(o);
            const c = Date.now();
            this._composerLogService.debug(`[composer.checkpoint] Updated composer bubble checkpoint for composer ${t} in ${c - s}ms`);
          }
        }
        async updateLastCheckpointWithFileIfNotTracked(t, e, n) {
          if (!t) return;
          const i = t.data.composerId,
            r = this._composerDataService.getLastBubbleWhere(t, o => !!o.checkpointId),
            s = r?.checkpointId ? await this._composerCheckpointStorageService.retrieveCheckpoint(i, r.checkpointId) : void 0;
          if (!e.path.endsWith(".ipynb") && r) {
            const o = s?.files.some(l => l.uri.toString() === e.toString()) || s?.activeInlineDiffs.some(l => l.uri.toString() === e.toString());
            let a = [" "];
            if (!o) {
              if (n?.forceModelContent) a = n.forceModelContent;else {
                let u;
                try {
                  const d = t.data;
                  u = await this.composerTextModelService.createModelReference(e, d, !0), a = u.object.textEditorModel.getLinesContent();
                } finally {
                  u?.dispose();
                }
              }
              const l = await this._composerCodeBlockService.computeLineDiffs(t, e, a),
                c = ["conversationMap", r.bubbleId, "checkpointId"];
              if (s === void 0) {
                const u = Gts(),
                  d = await this._composerCheckpointStorageService.storeCheckpoint(i, u);
                this._composerDataService.updateComposerDataSetStore(t, h => h(...c, d));
              }
              if (r?.checkpointId) {
                const u = r.checkpointId;
                await this._composerCheckpointStorageService.updateCheckpoint(i, u, d => {
                  d.files.push({
                    uri: e,
                    originalModelDiffWrtV0: l,
                    isNewlyCreated: n?.isNewlyCreated ?? !1
                  }), d.newlyCreatedFolders.push(...(n?.newlyCreatedFolders ?? []));
                });
              }
            }
          }
        }
      }, Ae([la("ComposerCheckpointService.getCurrentFilesContent")], yle.prototype, "getCurrentFilesContent", null), Ae([la("ComposerCheckpointService.createCheckoutCallback")], yle.prototype, "createCheckoutCallback", null), Ae([la("ComposerCheckpointService.createCheckoutCallbackWithInlineDiffs")], yle.prototype, "createCheckoutCallbackWithInlineDiffs", null), Ae([la("ComposerCheckpointService.checkoutToCheckpoint")], yle.prototype, "checkoutToCheckpoint", null), Ae([la("ComposerCheckpointService.checkoutToLatest")], yle.prototype, "checkoutToLatest", null), Ae([la("ComposerCheckpointService.createCurrentCheckpoint")], yle.prototype, "createCurrentCheckpoint", null), Ae([la("ComposerCheckpointService.validateCheckpointContent")], yle.prototype, "validateCheckpointContent", null), Ae([la("ComposerCheckpointService.getFilesToRevertForCheckpoint")], yle.prototype, "getFilesToRevertForCheckpoint", null), Ae([la("ComposerCheckpointService.getUrisForCheckpoints")], yle.prototype, "getUrisForCheckpoints", null), Ae([la("ComposerCheckpointService.areContentsEqual")], yle.prototype, "areContentsEqual", null), Ae([la("ComposerCheckpointService.getFileContentsGivenCheckpoint")], yle.prototype, "getFileContentsGivenCheckpoint", null), Ae([la("ComposerCheckpointService.getFileContentsGivenBubbleId")], yle.prototype, "getFileContentsGivenBubbleId", null), yle = Ae([F(0, no), F(1, _n), F(2, xG), F(3, r0), F(4, RO), F(5, ia), F(6, iMe), F(7, Zr), F(8, kr), F(9, sr), F(10, Ezt), F(11, Gbe), F(12, lv), F(13, zh), F(14, _ie), F(15, qh), F(16, ES)], yle), Cn(Slt, yle, 1);
    }
  });