constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I) {
          super(), this._composerDataService = t, this._composerFileService = e, this._workspaceContextService = n, this._editorWorkerService = i, this._reactiveStorageService = r, this.composerTextModelService = s, this._instantiationService = o, this._commandService = a, this._uiOverlayService = l, this._composerEventService = c, this._aiFileInfoService = u, this._composerCodeBlockDiffStorageService = d, this._metricsService = h, this._composerCheckpointStorageService = p, this._composerMessageStorageService = f, this._composerCodeBlockService = g, this._aiService = _, this._composerModesService = b, this._experimentService = y, this._cursorAuthenticationService = S, this._blobUploadService = k, this._pluginsProviderService = w, this._asyncOperationRegistry = T, this._composerLogService = I, this._composerDiffCache = new Mv(50), this._composerDiffSemaphore = new cat(5), this._composerIdToDisposables = this._register(new ua()), this._register(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => $Fe(this._composerDataService.loadedComposers.ids), () => $Fe(this._composerDataService.allComposersData.selectedComposerIds)],
            onChange: ({
              deps: [A, P]
            }) => {
              const M = A.filter(N => P.includes(N));
              for (const N of M) if (!this._composerIdToDisposables.has(N)) {
                const O = this._composerDataService.loadedComposers.byId[N];
                this._composerIdToDisposables.set(N, this.setupComposerListeners(O));
              }
              for (const N of this._composerIdToDisposables.keys()) M.includes(N) || this._composerIdToDisposables.deleteAndDispose(N);
            },
            runNowToo: !0
          }));
        }
        get _composerViewsService() {
          return this._instantiationService.invokeFunction(t => t.get(Uy));
        }
        setupComposerListeners(t) {
          const e = $Fe(t),
            n = new Pt();
          return n.add(this._reactiveStorageService.onChangeEffectManuallyDisposed({
            deps: [() => t.editingBubbleId],
            onChange: ({
              deps: [i],
              prevDeps: [r] = [void 0]
            }) => {
              if (r === void 0 || i === r) return;
              const s = e.fullConversationHeadersOnly.findIndex(h => h.bubbleId === r);
              if (s === -1 || s >= e.fullConversationHeadersOnly.length - 1) return;
              const o = e.fullConversationHeadersOnly[s + 1]?.bubbleId,
                a = e.fullConversationHeadersOnly[s - 1]?.bubbleId,
                l = o ? e.conversationMap[o] : void 0,
                c = a ? e.conversationMap[a] : void 0;
              if ((l?.type !== qr.AI || l?.capabilityType !== lo.TOOL_FORMER) && (c?.type !== qr.AI || c?.capabilityType !== lo.TOOL_FORMER) || e.conversationMap[r]?.text?.trim() !== "") return;
              const d = this._composerDataService.getHandleIfLoaded(e.composerId);
              d && this._composerDataService.deleteComposerBubbles(d, [r]);
            }
          })), n;
        }
        async decideRunningComposerTabAction(t, e) {
          var n = [];
          try {
            const s = JVe(n, fA("ComposerUtilsService.decideRunningComposerTabAction")),
              o = this._composerDataService.selectedComposerId,
              a = this._composerDataService.getHandleIfLoaded(o),
              l = a ? this._composerDataService.isComposerRunning(a) : !1;
            return e && this._composerDataService.selectedComposerIds.includes(e) ? "skip" : t === "switch" ? "new-tab" : !l || !a ? "skip" : this._composerDataService.getPendingUserDecisionGroup(a).length > 0 ? "replace" : "new-tab";
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            eKe(n, i, r);
          }
        }
        async getFileLinesContent(t) {
          const {
              uri: e,
              composerId: n
            } = t,
            i = this._composerDataService.getHandleIfLoaded(n),
            r = i ? this._composerDataService.getComposerData(i) : void 0;
          if (!(await this._composerFileService.exists({
            uri: e,
            composerData: r
          }))) return null;
          let o;
          try {
            return o = await this.composerTextModelService.createModelReference(e, r, !0), o.object.textEditorModel.getLinesContent();
          } catch (a) {
            return this._composerLogService.error("[composer] error getting content of file", e, a), null;
          } finally {
            o?.dispose();
          }
        }
        async getFileContents(t) {
          const {
              uri: e,
              composerId: n
            } = t,
            i = this._composerDataService.getHandleIfLoaded(n),
            r = i ? this._composerDataService.getComposerData(i) : void 0;
          if (!(await this._composerFileService.exists({
            uri: e,
            composerData: r
          }))) return null;
          let o;
          try {
            return o = await this.composerTextModelService.createModelReference(e, r, !0), o.object.textEditorModel.getValue();
          } catch (a) {
            return this._composerLogService.error("[composer] error getting full content of file", e, a), null;
          } finally {
            o?.dispose();
          }
        }
        async ensureCapabilitiesAreLoaded(t, e) {
          var n = [];
          try {
            const s = JVe(n, e ? D3(e, "ComposerUtilsService.ensureCapabilitiesAreLoaded") : fA("ComposerUtilsService.ensureCapabilitiesAreLoaded")),
              o = this._composerDataService.getComposerData(t);
            if (!o || o.capabilities.length > 0) return;
            const a = mbe(this._instantiationService, t.composerId);
            if (a.length === 0) throw new Error(`[composer] No capabilities found for composer ${t.composerId}`);
            this._composerDataService.updateComposerData(t, {
              capabilities: a
            });
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            eKe(n, i, r);
          }
        }
        async getShouldWebSearchBeEnabled(t = !1, e) {
          var n = [];
          try {
            const s = JVe(n, fA("ComposerUtilsService.getShouldWebSearchBeEnabled")),
              o = this._reactiveStorageService.applicationUserPersistentStorage.composerState.isWebSearchToolEnabled3;
            return o ?? !0;
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            eKe(n, i, r);
          }
        }
        getShouldAutoSaveAgenticEdits() {
          var t = [];
          try {
            const i = JVe(t, fA("ComposerUtilsService.getShouldAutoSaveAgenticEdits"));
            return !0;
          } catch (i) {
            var e = i,
              n = !0;
          } finally {
            eKe(t, e, n);
          }
        }
        replacedBubbleForEdit(t, e, n) {
          if (t.additionalData === void 0) return n;
          const i = t.params?.instructions;
          if (i === void 0) return n;
          let r = "";
          i !== void 0 && (r += `${i}

`);
          let s;
          try {
            s = this._workspaceContextService.asRelativePath(e.uri);
          } catch {
            s = e.uri.fsPath;
          }
          return r += `\`\`\`${s}
${e.content}
\`\`\``, new ky({
            ...n,
            text: r
          });
        }
        replacedBubbleForFastEdit(t, e, n) {
          var i = [];
          try {
            const o = JVe(i, fA("ComposerUtilsService.replacedBubbleForFastEdit")),
              a = this._composerDataService.getComposerCapability(t, lo.TOOL_FORMER);
            if (a === void 0) return new ky(e);
            const l = a.getBubbleData(e.bubbleId),
              c = e.codeBlocks?.find(u => !u.unregistered && u.uri ? u.codeblockId === n.codeblockId && VMo(u.uri, n.uri) : !1);
            return !l || !c ? new ky(e) : l.tool === St.EDIT_FILE ? this.replacedBubbleForEdit(l, c, new ky(e)) : new ky(e);
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            eKe(i, r, s);
          }
        }
        processConversationForFastEdit(t, e, n) {
          var i = [];
          try {
            const o = JVe(i, fA("ComposerUtilsService.processConversationForFastEdit")),
              a = e.findIndex(d => d.type === qr.AI && d.codeBlocks?.some(h => !h.unregistered && h.uri ? h.codeblockId === n.codeblockId && VMo(h.uri, n.uri) : !1)),
              c = e.slice(0, a + 1).map((d, h) => {
                if (d.type === qr.AI && h !== a) {
                  const p = d.text.replace(/```[\s\S]*?```/g, "[old_code]");
                  return new ky({
                    ...d,
                    text: p
                  });
                }
                return new ky(d);
              }),
              u = e.at(a);
            if (u.capabilityType === lo.TOOL_FORMER) {
              const d = this.replacedBubbleForFastEdit(t, u, n);
              c[c.length - 1] = d;
            }
            return c;
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            eKe(i, r, s);
          }
        }
        async readFileContents(t, e) {
          var n = [];
          try {
            const s = JVe(n, fA("ComposerUtilsService.readFileContents")),
              o = this._composerDataService.getHandleIfLoaded(e),
              a = o ? this._composerDataService.getComposerData(o) : void 0;
            return (await this._composerFileService.readFile({
              uri: t,
              composerData: a
            })).value.toString();
          } catch (s) {
            var i = s,
              r = !0;
          } finally {
            eKe(n, i, r);
          }
        }
        async getCodeBlockDataAfterRemovingBubbles(t, e) {
          const n = this._composerDataService.getComposerData(t);
          if (!n) throw new Error("[composer] Cannot get bubble for unloaded composer");
          const i = await oYt(this._composerDataService, t, e),
            r = {};
          for (const o of i.bodies.values()) o.codeBlocks?.filter(a => !a.unregistered && a.uri !== void 0).forEach(a => {
            const l = a.uri.toString();
            r[l] || (r[l] = new Set()), r[l].add(a.codeblockId);
          });
          const s = {
            ...n.codeBlockData
          };
          for (const [o, a] of Object.entries(r)) if (s[o]) {
            const l = {};
            for (const [c, u] of Object.entries(s[o])) a.has(c) || (l[c] = u);
            Object.keys(l).length === 0 ? delete s[o] : s[o] = l;
          }
          return s;
        }
        async removeMessagesAfterBubble(t, e) {
          const n = this._composerDataService.getComposerData(t);
          if (!n || e === void 0) return;
          const i = n.fullConversationHeadersOnly,
            r = i.findIndex(f => f.bubbleId === e);
          if (r === -1) return;
          const s = vi0(i, e),
            o = Bss(i, e),
            a = await this.getCodeBlockDataAfterRemovingBubbles(t, s),
            l = Evl(i.slice(r), St.CREATE_PLAN),
            c = await oYt(this._composerDataService, t, l),
            d = (f => {
              const g = new Map();
              for (const _ of f) {
                const b = _.toolFormerData;
                if (b?.tool !== St.CREATE_PLAN) continue;
                const y = b.additionalData?.planUri;
                if (!y) continue;
                const S = Gae(y);
                g.set(S.fsPath, S);
              }
              return Array.from(g.values());
            })([...c.bodies.values()]);
          await this._composerDataService.deleteComposerBubbles(t, s), Uss(gIt(this._instantiationService, t.composerId)?.hints, o), d.length > 0 && this._instantiationService.invokeFunction(g => g.get(fRg)).dereferencePlansCreatedByDeletedBubbles(t.composerId, d).catch(g => {
            this._composerLogService.warn("[composer] Failed to dereference deleted plan entries:", g);
          });
          let h = n.plan;
          if (n.plan?.bubbleId && s.includes(n.plan.bubbleId)) {
            const f = this._composerDataService.getToolFormer(t);
            if (f) {
              for (let g = r - 1; g >= 0; g--) {
                const _ = i[g],
                  b = f.getBubbleData(_.bubbleId);
                if (b?.tool === St.CREATE_PLAN && b.params) {
                  const y = b.params.steps && b.params.steps.length > 0;
                  h = {
                    content: b.params.plan || "",
                    bubbleId: _.bubbleId,
                    steps: b.params.steps,
                    overview: b.params.overview,
                    todos: b.params.todos?.map(S => ({
                      id: S.id,
                      content: S.content,
                      status: "pending",
                      dependencies: S.dependencies || []
                    })),
                    isSpec: y
                  };
                  break;
                }
              }
              h === n.plan && (h = void 0);
            }
          }
          const p = Object.keys(n.codeBlockData).filter(f => !(f in a));
          this._composerDataService.updateComposerDataSetStore(t, f => {
            f("editingBubbleId", void 0), f("currentBubbleId", void 0), f("latestCheckpointId", void 0), h !== n.plan && (f("plan", h), f("isSpec", h?.isSpec ?? !1));
            for (const [g, _] of Object.entries(n.originalFileStates)) s.includes(_.firstEditBubbleId) && f("originalFileStates", g, void 0);
            for (const g of p) f("codeBlockData", g, void 0);
            for (const g of Object.keys(a)) f("codeBlockData", g, a[g]);
          });
          for (const f of p) try {
            const g = st.parse(f);
            this._composerEventService.fireToRemoveDiffs({
              uri: g
            });
          } catch (g) {
            this._composerLogService.warn(`[composer] Failed to remove diffs for URI ${f}:`, g);
          }
        }
        applyDiffToLines(t, e) {
          const n = [];
          let i = 0;
          for (let r = 0; r < t.length; r++) {
            const s = t[r];
            if (i < e.length) {
              const {
                original: o,
                modified: a
              } = e[i];
              if (r === o.startLineNumber - 1 && (n.push(...a), i++, o.endLineNumberExclusive !== o.startLineNumber)) {
                r += o.endLineNumberExclusive - o.startLineNumber - 1;
                continue;
              }
            }
            n.push(s);
          }
          for (; i < e.length;) {
            const {
              modified: r
            } = e[i];
            n.push(...r), i++;
          }
          return n;
        }
        async runCapabilitiesForProcess(t, e, n) {
          var i = [];
          try {
            const o = JVe(i, D3(n.parentSpanCtx, `runCapabilitiesForProcess.${e}`)),
              a = this._composerDataService.getComposerData(t);
            if (!a) return;
            const l = sEk(a.capabilities, e, n);
            if (e === "start-submit-chat") {
              const c = l.filter(u => !!u.onStartSubmitChatReturnShouldStop).sort((u, d) => u.priority - d.priority);
              for (const u of c) if (u.onStartSubmitChatReturnShouldStop) {
                this._asyncOperationRegistry.updateMetadata(n.composerId, "capability_start_submit_chat", {
                  capabilityName: u.name
                });
                try {
                  const d = await this.measureCapabilityExecution({
                    process: "start-submit-chat",
                    capabilityName: u.name,
                    parentSpanCtx: o,
                    capabilityFn: () => u.onStartSubmitChatReturnShouldStop.bind(u)(n)
                  });
                  if (typeof d == "object" && d.shouldStop) return d;
                } catch (d) {
                  this._composerLogService.error(`[composer] Error running capability '${u.name}' during start-submit-chat`, d);
                }
              }
            }
            if (e === "before-submit-chat") {
              const c = l.filter(u => !!u.onBeforeSubmitChat).sort((u, d) => u.priority - d.priority);
              for (const u of c) if (u.onBeforeSubmitChat) {
                this._asyncOperationRegistry.updateMetadata(n.composerId, "capability_before_submit_chat", {
                  capabilityName: u.name
                });
                try {
                  if ((await this.measureCapabilityExecution({
                    process: "before-submit-chat",
                    capabilityName: u.name,
                    parentSpanCtx: o,
                    capabilityFn: () => u.onBeforeSubmitChat.bind(u)(n)
                  })) === !0) return !0;
                } catch (d) {
                  if (this._composerLogService.error(`[composer] Error running capability '${u.name}' during before-submit-chat`, d), d instanceof Ts) throw d;
                }
              }
              return !1;
            }
            await Promise.all(l.map(async c => {
              try {
                switch (e) {
                  case "chat-stream-finished":
                    {
                      c.onChatStreamFinished && (await this.measureCapabilityExecution({
                        process: "chat-stream-finished",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onChatStreamFinished.bind(c)(n)
                      }));
                      return;
                    }
                  case "after-apply":
                    {
                      c.onAfterApply && (await this.measureCapabilityExecution({
                        process: "after-apply",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onAfterApply.bind(c)(n)
                      }));
                      return;
                    }
                  case "before-apply":
                    {
                      c.onBeforeApply && (await this.measureCapabilityExecution({
                        process: "before-apply",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onBeforeApply.bind(c)(n)
                      }));
                      return;
                    }
                  case "accept-all-edits":
                    {
                      c.onAcceptAllEdits && (await this.measureCapabilityExecution({
                        process: "accept-all-edits",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onAcceptAllEdits.bind(c)(n)
                      }));
                      return;
                    }
                  case "add-pending-action":
                    {
                      c.onAddPendingAction && (await this.measureCapabilityExecution({
                        process: "add-pending-action",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onAddPendingAction.bind(c)(n)
                      }));
                      return;
                    }
                  case "composer-done":
                    {
                      c.onComposerDone && (await this.measureCapabilityExecution({
                        process: "composer-done",
                        capabilityName: c.name,
                        parentSpanCtx: o,
                        capabilityFn: () => c.onComposerDone.bind(c)(n)
                      }));
                      return;
                    }
                  default:
                    return;
                }
              } catch (u) {
                this._composerLogService.error(`[composer] Error running capability '${c.name}' during ${e}`, u);
                return;
              }
            }));
          } catch (o) {
            var r = o,
              s = !0;
          } finally {
            eKe(i, r, s);
          }
        }
        async selectNextComposer(t) {
          var e = [];
          try {
            const r = JVe(e, fA("ComposerUtilsService.selectNextComposer")),
              s = this._composerDataService.selectedComposerId;
            if (this._composerDataService.selectedComposerIds.length > 1) {
              const a = this._composerViewsService.getOrderedSelectedComposerIds(),
                l = a.findIndex(h => h === s);
              if (l === -1 || a.length <= 1) return;
              const c = a.length,
                u = (l + (t ? -1 : 1) + c) % c,
                d = a[u];
              d && (await this._commandService.executeCommand(hEn, d));
            } else {
              const a = uXm([...this._composerDataService.allComposersData.allComposers]),
                l = a.findIndex(h => h.composerId === s);
              if (l === -1 || a.length <= 1) return;
              const c = a.length,
                u = (l + (t ? -1 : 1) + c) % c,
                d = a[u].composerId;
              if (d) {
                const h = this._composerDataService.getHandleIfLoaded(s);
                if (h ? this._composerDataService.isComposerRunning(h) : !1) {
                  const f = await this.decideRunningComposerTabAction("switch", d);
                  if (f === "cancel") return;
                  if (f === "new-tab") {
                    await this._commandService.executeCommand(hEn, d, {
                      openInNewTab: !0
                    });
                    return;
                  }
                }
                await this._commandService.executeCommand(hEn, d);
              }
            }
          } catch (r) {
            var n = r,
              i = !0;
          } finally {
            eKe(e, n, i);
          }
        }
        async selectPrevComposer() {
          await this.selectNextComposer(!0);
        }
        async computeDiff(t, e, n) {
          if (t === e) return [];
          const i = await this.computeLinesDiffWithSemaphore({
            first: t,
            second: e,
            options: {
              ignoreTrimWhitespace: !1,
              computeMoves: !1,
              maxComputationTimeMs: 1e3,
              ...(n ?? {})
            }
          });
          return i.hitTimeout ? [] : i.changes.map(r => ({
            original: r.original,
            modified: C0(e).slice(r.modified.startLineNumber - 1, r.modified.endLineNumberExclusive - 1)
          }));
        }
        async computeDiffAndFormat(t, e, n) {
          if (t === e) return new e7t({
            chunks: [],
            hitTimeout: !1
          });
          const i = await this.computeLinesDiffWithSemaphore({
            first: t,
            second: e,
            options: {
              ignoreTrimWhitespace: !1,
              computeMoves: !1,
              maxComputationTimeMs: this._experimentService.getDynamicConfigParam("tool_limits_config", "composerDiffMaxComputationTimeMs", {
                disableExposureLog: !1
              }),
              ...(n ?? {})
            }
          });
          if (i.hitTimeout) return new e7t({
            chunks: [],
            hitTimeout: !0
          });
          const a = i.changes.map(l => {
            const c = C0(t).slice(l.original.startLineNumber - 1, l.original.endLineNumberExclusive - 1).map(d => "- " + d),
              u = C0(e).slice(l.modified.startLineNumber - 1, l.modified.endLineNumberExclusive - 1).map(d => "+ " + d);
            return new cvn({
              diffString: [...c, ...u].join(`
`),
              oldStart: l.original.startLineNumber,
              newStart: l.modified.startLineNumber,
              oldLines: l.original.endLineNumberExclusive - l.original.startLineNumber,
              newLines: l.modified.endLineNumberExclusive - l.modified.startLineNumber,
              linesAdded: l.modified.endLineNumberExclusive - l.modified.startLineNumber,
              linesRemoved: l.original.endLineNumberExclusive - l.original.startLineNumber
            });
          }).reduce((l, c) => {
            if (l.length === 0) return [c];
            const u = l[l.length - 1];
            return this.shouldMergeChunks(u, c) ? l[l.length - 1] = this.mergeChunks(u, c, t, e) : l.push(c), l;
          }, []).map(l => this.growChunk(l, t, e));
          return new e7t({
            chunks: a,
            hitTimeout: !1
          });
        }
        async computeLinesDiffWithSemaphore({
          first: t,
          second: e,
          options: n
        }) {
          const i = new Promise(o => {
              setTimeout(() => {
                o(new xZ([], [], !0));
              }, n.maxComputationTimeMs);
            }),
            r = this._composerDiffSemaphore.withSemaphore(async () => {
              const o = await u9t(Array.isArray(t) ? t.join(`
`) : t),
                a = await u9t(Array.isArray(e) ? e.join(`
`) : e),
                l = JSON.stringify({
                  firstSha1: o,
                  secondSha1: a
                }),
                c = this._composerDiffCache.get(l);
              if (c) return c;
              const u = await this._editorWorkerService.computeLinesDiff(Array.isArray(t) ? t : C0(t), Array.isArray(e) ? e : C0(e), n);
              return this._composerDiffCache.set(l, u), u;
            }),
            s = await Promise.race([r, i]);
          return s.hitTimeout && this._metricsService.increment({
            stat: "composer.computeLinesDiff.timedOut"
          }), s;
        }
        shouldMergeChunks(t, e) {
          return e.newStart - (t.newStart + t.newLines) <= pRg;
        }
        mergeChunks(t, e, n, i) {
          const r = C0(i).slice(t.newStart + t.newLines - 1, e.newStart - 1).map(s => "  " + s);
          return new cvn({
            diffString: t.diffString + (r.length > 0 ? `
` + r.join(`
`) + `
` : `
`) + e.diffString,
            oldStart: t.oldStart,
            newStart: t.newStart,
            oldLines: e.oldStart + e.oldLines - t.oldStart,
            newLines: e.newStart + e.newLines - t.newStart,
            linesRemoved: t.linesRemoved + e.linesRemoved,
            linesAdded: t.linesAdded + e.linesAdded
          });
        }
        growChunk(t, e, n) {
          const i = C0(e),
            r = C0(n),
            s = Math.max(1, t.newStart - aNi),
            o = Math.min(r.length + 1, t.newStart + t.newLines + aNi),
            a = Math.max(1, t.oldStart - aNi),
            l = Math.min(i.length + 1, t.oldStart + t.oldLines + aNi),
            c = r.slice(s - 1, t.newStart - 1).map(h => "  " + h),
            u = r.slice(t.newStart + t.newLines - 1, o - 1).map(h => "  " + h),
            d = t.diffString.split(`
`);
          return new cvn({
            diffString: [...c, ...d, ...u].join(`
`),
            oldStart: a,
            newStart: s,
            oldLines: l - a,
            newLines: o - s,
            linesAdded: t.linesAdded,
            linesRemoved: t.linesRemoved
          });
        }
        codeChunkHasFullFileIntent(t) {
          return t.intent !== void 0 && [vz.COMPOSER_FILE, vz.MENTIONED_FILE].includes(t.intent);
        }
        shouldShowCancel(t) {
          try {
            const e = this._composerDataService.getComposerData(t);
            return e ? this._composerDataService.getPendingUserDecisionGroup(t).length > 0 || e.status === "generating" || this._composerCodeBlockService.getCodeBlocksOfStatuses(t, "applying").filter(r => !r.isNotApplied).length > 0 : !1;
          } catch (e) {
            return this._composerLogService.error("[composer] Error in shouldShowCancel", e), !1;
          }
        }
        getHasPendingQuestionnaireAwaitingInput(t) {
          const e = this._composerDataService.getComposerData(t);
          if (!e) return !1;
          const n = e.fullConversationHeadersOnly,
            i = n.length,
            r = $Fe(n);
          let s = !1,
            o;
          for (let a = i - 1; a >= 0; a--) {
            const l = r[a];
            if (!l) continue;
            if (l.type === qr.HUMAN) break;
            const c = ws(() => this._composerDataService.getComposerBubble(t, l.bubbleId));
            if (!c) continue;
            const u = $Fe(c);
            if (!(u.capabilityType === lo.TOOL_FORMER && u.toolFormerData?.tool === St.ASK_QUESTION)) continue;
            o === void 0 && (o = l.bubbleId);
            const h = u.toolFormerData?.additionalData,
              p = h && "status" in h ? h.status : "pending";
            if (p === "pending" || p === "loading") {
              s = !0, o = l.bubbleId;
              break;
            }
          }
          if (o !== void 0) {
            const l = this._composerDataService.getComposerBubble(t, o)?.toolFormerData?.additionalData;
            l && l.status;
          }
          return s;
        }
        clearErrorDetailsAndServiceStatusUpdatesFromLatestAIMessages(t) {
          if (!this._composerDataService.getComposerData(t)) return;
          const n = this._composerDataService.getLoadedConversation(t);
          for (let i = n.length - 1; i >= 0; i--) {
            const r = n[i];
            if (r.type === qr.AI) {
              if (r.errorDetails || r.serviceStatusUpdate) {
                this._composerDataService.updateComposerBubbleSetStore(t, r.bubbleId, s => {
                  s("errorDetails", void 0), s("serviceStatusUpdate", void 0);
                });
                break;
              }
            } else break;
          }
        }
        resumeFromToolFormerBubble(t, e, n) {
          const i = this._composerDataService.getComposerData(t);
          if (!i) throw new Error("[composer] Cannot get bubble for unloaded composer");
          const r = this._composerDataService.getLoadedConversation(t),
            s = r.findIndex(c => c.bubbleId === e);
          if (s === -1) throw new Error(`[composer] No message found with bubble ID ${e}`);
          const o = this._composerDataService.getComposerBubble(t, e);
          if (!o || o.type !== qr.AI) throw new Error(`[composer] Message with bubble ID ${e} is not an AI message`);
          const a = {
            ...Q_(),
            text: "",
            context: i.context,
            skipRendering: !0
          };
          if (n) o.afterCheckpointId && (a.checkpointId = o.afterCheckpointId);else if (!n) o.checkpointId && (a.checkpointId = o.checkpointId);else for (let c = s - 1; c >= 0; c--) if (r[c].checkpointId) {
            r[c].checkpointId && (a.checkpointId = r[c].checkpointId);
            break;
          }
          const l = s + (n ? 1 : 0);
          return this._composerDataService.insertComposerBubblesAtIndex(t, [a], l), a.bubbleId;
        }
        clearText(t) {
          const e = this._composerDataService.getComposerData(t);
          e && (this._composerDataService.updateComposerData(t, {
            text: "",
            richText: ""
          }), this._composerEventService.fireShouldForceText({
            composerId: e.composerId
          }));
        }
        getCurrentFile() {
          const t = this._aiFileInfoService.getLastActiveFileEditor();
          if (!t) return;
          let e = $m.getOriginalUri(t.input);
          if (!(!e && (zna(t.input) && (e = t.input.modified.resource), !e))) {
            if (e.scheme === Mt.git) try {
              const n = JSON.parse(e.query);
              if (n && n.path) return {
                uri: st.file(n.path),
                isCurrentFile: !0
              };
            } catch (n) {
              this._composerLogService.error("Failed to parse git URI", n);
            }
            if (this.isCompatibleScheme(e.scheme)) return {
              uri: e,
              isCurrentFile: !0
            };
          }
        }
        isCompatibleScheme(t) {
          return this._composerDataService.isCompatibleScheme(t);
        }
        isComposerEmpty(t) {
          let e;
          try {
            e = this._composerDataService.getComposerData(t);
          } catch (i) {
            return this._composerLogService.warn("tried to check if composer is empty but missing composer", i), !1;
          }
          if (!e || e.isSpec || e.isProject || e.createdFromBackgroundAgent?.bcId) return !1;
          const n = vhe(e.activeCanvas) !== void 0;
          return e.fullConversationHeadersOnly.length === 0 && e.text.trim() === "" && !n;
        }
        async abortGenerationUUID(t) {
          const e = this._aiService.streamingAbortControllers.get(t);
          e && (e.abort(), this._aiService.streamingAbortControllers.delete(t));
        }
        getBestOfNGroupId(t) {
          const e = this._composerDataService.getHandleIfLoaded(t),
            n = e ? this._composerDataService.getComposerData(e) : void 0;
          return n && n.isBestOfNSubcomposer && n.subagentInfo?.parentComposerId ? n.subagentInfo.parentComposerId : t;
        }
        unformatComposerDiff(t) {
          if (!t.chunks || t.chunks.length === 0 || t.hitTimeout) return [];
          const e = [];
          for (const n of t.chunks) {
            const i = n.diffString.split(`
`);
            let r = n.oldStart,
              s = [],
              o = [],
              a = null;
            const l = () => {
              if (a !== null) {
                const c = new md(a - 1, r - 1);
                e.push({
                  original: c,
                  modified: [...o]
                }), s = [], o = [], a = null;
              }
            };
            for (const c of i) c.startsWith("- ") ? (a === null && (a = r), s.push(c.substring(2)), r += 1) : c.startsWith("+ ") ? (a === null && (a = r), o.push(c.substring(2))) : c.startsWith("  ") ? (l(), r += 1) : l();
            l();
          }
          return e;
        }
        async measureCapabilityExecution(t) {
          const e = performance.now();
          let n;
          const i = D3(t.parentSpanCtx, `composerCapability.${t.process}.${t.capabilityName}`);
          try {
            return n = await t.capabilityFn(), n;
          } catch (r) {
            throw i?.setError(r instanceof Error ? r : String(r)), r;
          } finally {
            const s = performance.now() - e;
            i?.end(), this._metricsService.distribution({
              stat: "composer.runCapabilities",
              value: s,
              tags: {
                capability: t.capabilityName,
                process: t.process
              }
            });
          }
        }
        async getDiffsFromSubagent(t, e) {
          const n = [],
            i = this._composerDataService.getHandleIfLoaded(e),
            r = i ? this._composerDataService.getComposerData(i) : void 0;
          if (!r) return n;
          const s = this._composerDataService.getHandleIfLoaded(t);
          if (!(s ? this._composerDataService.getComposerData(s) : void 0) || !s) return n;
          for (const [a] of Object.entries(r.codeBlockData)) try {
            const l = st.parse(a),
              c = this._composerDataService.getComposerData(s);
            if (!(await this._composerFileService.exists({
              uri: l,
              composerData: c
            })) || l.path.endsWith(".ipynb")) continue;
            const d = this._composerDataService.getHandleIfLoaded(e);
            if (!d) continue;
            const h = this._composerCodeBlockService.getLastAppliedCodeBlock(d, l);
            if (!h) continue;
            const p = await this._composerCodeBlockService.getCodeBlockV0ModelLines(d, l),
              f = await this._composerCodeBlockService.getCodeBlockNewModelLines(d, l, h.codeblockId);
            if (!p || !f) continue;
            const g = p.join(`
`),
              _ = f.join(`
`);
            if (g === _) continue;
            const b = await this.computeDiffAndFormat(g, _),
              y = this._workspaceContextService.asRelativePath(l);
            n.push({
              filePath: y,
              diff: b,
              uri: l
            });
          } catch (l) {
            this._composerLogService.error("[ComposerUtilsService] Failed computing diff for", a, l);
            continue;
          }
          return n;
        }