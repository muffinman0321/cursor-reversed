var EFh,
  IFh,
  h$e = W({
    "debugLogFileUtils.js"() {
      "use strict";

      I(), Qt(), EFh = /^\.cursor\/debug-[a-zA-Z0-9-]+\.log$/, IFh = 6;
    }
  }),
  hDo,
  pDo,
  rne,
  tTt,
  nTt,
  xFh,
  AFh,
  lae,
  kk,
  upe = W({
    "composerCodeBlockService.js"() {
      "use strict";

      I(), ti(), Nu(), Ov(), t_(), we(), lc(), hi(), Ui(), Ls(), Qt(), eo(), Mbe(), MN(), bA(), BSn(), Due(), TD(), Mn(), nt(), Na(), fv(), di(), Tp(), Tu(), XCt(), uDo(), If(), rl(), EC(), ine(), HNe(), cae(), h$e(), GLe(), wF(), ZMo(), c0(), hDo = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), pDo = e => {
        throw TypeError(e);
      }, rne = (e, t) => (n, i) => t(n, i, e), tTt = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && pDo("Object expected");
          var i, r;
          n && (i = t[hDo("asyncDispose")]), i === void 0 && (i = t[hDo("dispose")], n && (r = i)), typeof i != "function" && pDo("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, nTt = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, xFh = {
        shouldGracefullyFallBackOnTimeout: !0
      }, AFh = 1e3, lae = vn("composerCodeBlockService"), kk = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
          super(), this._reactiveStorageService = e, this.composerTextModelService = t, this._composerEventService = n, this._composerCodeBlockDiffStorageService = i, this._composerCodeBlockPartialInlineDiffFatesStorageService = r, this._editorWorkerService = s, this._metricsService = o, this._composerDataService = a, this._composerFileService = c, this._inlineDiffService = l, this._diffChangeSourceRegistry = u, this._workspaceContextService = h, this._pathService = p, this._composerLogService = g, this._composerDiffCache = new ug(50), this._composerDiffSemaphore = new l7e(5), this._fileWatchers = this._register(new fo()), this._uriToCachedCodeBlocks = new Map(), this._uriToCachedCodeBlocksQueue = new Map(), this._getUserPlansDirAsync(), this._register(this._composerEventService.onDidFilesChange(x => {
            const A = Array.from(new Set([...this._uriToCachedCodeBlocks.keys(), ...this._uriToCachedCodeBlocksQueue.keys()]));
            for (const M of A) {
              const D = Ae.parse(M);
              if (x.contains(D)) {
                const L = this._uriToCachedCodeBlocksQueue.get(D.toString()) ?? [];
                this.markUriAsOutdated(D, L.length > 0), L.length > 0 && (this._uriToCachedCodeBlocks.set(D.toString(), L), this._uriToCachedCodeBlocksQueue.delete(D.toString()));
              }
            }
          })), this._register(this._inlineDiffService.onDidAcceptDiff(x => {
            this._storePartialInlineDiffFates(x);
          })), this._register(this._inlineDiffService.onDidRejectDiff(x => {
            this._storePartialInlineDiffFates(x);
          }));
          const f = (x, A, M) => {
              var D = [];
              try {
                const F = tTt(D, GT("ComposerCodeBlockService.abortAndRemoveApplyGenerationUUID"));
                this.getComposerCodeBlock(x, A, M)?.applyGenerationUUID && this.updateComposerCodeBlock(x, A, M, {
                  applyGenerationUUID: void 0
                });
              } catch (F) {
                var L = F,
                  O = !0;
              } finally {
                nTt(D, L, O);
              }
            },
            v = x => {
              var A = [];
              try {
                const L = tTt(A, GT("ComposerCodeBlockService.handleDiffRemoval"));
                if (!x.composerId) return;
                x.accepted ? y(x.diffInfo, !1, L) : b(x.diffInfo, !1, L);
              } catch (L) {
                var M = L,
                  D = !0;
              } finally {
                nTt(A, M, D);
              }
            },
            b = (x, A = !0, M) => {
              var D = [];
              try {
                const F = tTt(D, M ? bD(M, "ComposerCodeBlockService.handleDiffReject") : GT("ComposerCodeBlockService.handleDiffReject")),
                  {
                    composerId: H,
                    codeblockId: B
                  } = x.composerMetadata ?? {};
                if (!H) return;
                const G = this._composerDataService.getHandleIfLoaded(H);
                if (!G) return;
                const j = this._composerDataService.getComposerData(G);
                if (!j) return;
                let q = x.uri;
                if (j.isNAL === !0 && x.uri.scheme === ft.vscodeNotebookCell) try {
                  q = UFt(x.uri);
                } catch {
                  q = x.uri;
                }
                B !== void 0 && this.getComposerCodeBlock(G, q, B) && (this.isCodeBlockRegisteredAsCached(G, q, B) || (this.setCodeBlockStatusIncludingPreviouslyChained(G, q, B, "rejected"), f(G, q, B)));
                const z = x.inlineDiff !== void 0 && x.inlineDiff.uri.scheme !== ft.vscodeNotebookCell && x.inlineDiff.originalTextLines.length === 0;
                if (!z) {
                  const Y = q.toString();
                  (j.newlyCreatedFiles?.some(X => X.uri.toString() === Y) ?? !1) && this._composerDataService.updateComposerData(G, {
                    newlyCreatedFiles: j.newlyCreatedFiles?.filter(X => X.uri.toString() !== Y) ?? [],
                    newlyCreatedFolders: j.newlyCreatedFolders?.filter(X => !Y.startsWith(X.uri.toString())) ?? []
                  });
                }
                z ? this._composerFileService.deleteNewFileAndMaybeFolder(q, H, j).then(Y => {
                  !Y && A && this._composerFileService.saveFile({
                    uri: q,
                    composerData: j,
                    options: {
                      force: !0
                    }
                  });
                }) : A && this._composerFileService.saveFile({
                  uri: q,
                  composerData: j,
                  options: {
                    force: !0
                  }
                });
              } catch (F) {
                var L = F,
                  O = !0;
              } finally {
                nTt(D, L, O);
              }
            },
            y = (x, A = !0, M) => {
              var D = [];
              try {
                const F = tTt(D, M ? bD(M, "ComposerCodeBlockService.handleDiffAccept") : GT("ComposerCodeBlockService.handleDiffAccept")),
                  {
                    composerId: H,
                    codeblockId: B
                  } = x.composerMetadata ?? {};
                if (!H) return;
                const G = this._composerDataService.getHandleIfLoaded(H);
                if (!G) return;
                const j = G.data;
                if (!j) return;
                let q = x.uri;
                if (j.isNAL === !0 && x.uri.scheme === ft.vscodeNotebookCell) try {
                  q = UFt(x.uri);
                } catch {
                  q = x.uri;
                }
                if (B !== void 0) {
                  if (!this.getComposerCodeBlock(G, q, B)) return;
                  this.setCodeBlockStatusIncludingPreviouslyChained(G, q, B, "accepted"), f(G, q, B);
                }
                A && this._composerFileService.saveFile({
                  uri: q,
                  composerData: j,
                  options: {
                    force: !0
                  }
                }), this._composerDataService.updateComposerData(G, {
                  newlyCreatedFiles: j.newlyCreatedFiles?.filter(z => z.uri.toString() !== q.toString()) ?? [],
                  newlyCreatedFolders: j.newlyCreatedFolders?.filter(z => !q.toString().startsWith(z.uri.toString())) ?? []
                });
              } catch (F) {
                var L = F,
                  O = !0;
              } finally {
                nTt(D, L, O);
              }
            },
            w = (x, A) => {
              var M = [];
              try {
                const O = tTt(M, GT("ComposerCodeBlockService.handlePartialDiff")),
                  {
                    composerId: F
                  } = x.diffInfo.composerMetadata ?? {};
                if (!F) return;
                const H = this._composerDataService.getHandleIfLoaded(F);
                if (!(H ? this._composerDataService.getComposerData(H) : void 0)) return;
                const {
                  diffInfo: G,
                  isDone: j
                } = x;
                j && (A === "accepted" ? y(G, !0, O) : b({
                  ...G,
                  inlineDiff: x.inlineDiff
                }, !0, O));
              } catch (O) {
                var D = O,
                  L = !0;
              } finally {
                nTt(M, D, L);
              }
            },
            E = x => {
              var A = [];
              try {
                const L = tTt(A, GT("ComposerCodeBlockService.handleAddDiffFromUndoRedo")),
                  {
                    composerId: O,
                    codeblockId: F
                  } = x.composerMetadata ?? {};
                if (!O || F === void 0) return;
                const H = this._composerDataService.getHandleIfLoaded(O);
                if (!H || !H.data || !this.getComposerCodeBlock(H, x.uri, F)) return;
                this.updateComposerCodeBlock(H, x.uri, F, {
                  status: "completed"
                }), this._composerLogService.info(`[composer] Restored diff for ${x.uri.toString()} with codeblockId ${F}`);
              } catch (L) {
                var M = L,
                  D = !0;
              } finally {
                nTt(A, M, D);
              }
            };
          this._register(this._inlineDiffService.onDidAcceptDiff(y)), this._register(this._inlineDiffService.onDidRejectDiff(x => b(x))), this._register(this._inlineDiffService.onDidRemoveDiffFromUndoRedo(x => v(x))), this._register(this._inlineDiffService.onDidAddDiffFromUndoRedo(x => E(x))), this._register(this._inlineDiffService.onDidAcceptPartialDiff(x => w(x, "accepted"))), this._register(this._inlineDiffService.onDidRejectPartialDiff(x => w(x, "rejected")));
        }
        get userPlansDir() {
          return this._userPlansDir;
        }
        async _getUserPlansDirAsync() {
          return this._userPlansDir ? this._userPlansDir : (this._userPlansDirPromise || (this._userPlansDirPromise = this._pathService.userHome().then(e => (this._userPlansDir = Loe(e), this._userPlansDir))), this._userPlansDirPromise);
        }
        async _storePartialInlineDiffFates(e) {
          const {
            composerMetadata: t,
            partialInlineDiffFates: n
          } = e;
          if (!t || !n) return;
          const {
              composerId: i,
              codeblockId: r
            } = t,
            s = e.uri,
            o = await this._composerCodeBlockPartialInlineDiffFatesStorageService.storePartialInlineDiffFates(i, n),
            a = this._composerDataService.getHandleIfLoaded(i);
          a && r && this.updateComposerCodeBlock(a, s, r, {
            partialInlineDiffFatesId: o
          });
        }
        getComposerCodeBlock(e, t, n) {
          return e.data.codeBlockData?.[t.toString()]?.[n];
        }
        updateComposerCodeBlock(e, t, n, i) {
          if (!e.data.codeBlockData[t.toString()]?.[n]) {
            this._composerLogService.trace("[composer] updateReactiveCodeBlock called for codeblockId that does not exist", t, n);
            return;
          }
          try {
            this._composerDataService.updateComposerDataSetStore(e, s => s("codeBlockData", t.toString(), n, o => ({
              ...o,
              ...i
            })));
          } catch {}
        }
        updateComposerCodeBlockSetStore(e, t, n, i) {
          if (!e.data.codeBlockData[t.toString()]?.[n]) {
            this._composerLogService.trace("[composer] updateComposerCodeBlockSetStore called for codeblockId that does not exist", t, n);
            return;
          }
          try {
            this._composerDataService.updateComposerDataSetStore(e, o => {
              i((...c) => o("codeBlockData", t.toString(), n, ...c));
            });
          } catch {}
        }
        shouldCache(e, t) {
          const n = e.data;
          if (t !== void 0) {
            const o = this.getComposerCodeBlock(e, t.uri, t.codeblockId);
            if (o && o.isNotApplied) return !0;
          }
          const i = this._composerDataService.selectedComposerIds.includes(n.composerId),
            r = this._composerDataService.getRootComposerId(n.composerId),
            s = this._composerDataService.selectedComposerIds.includes(r);
          return !i && !s;
        }
        unregisterCachedCodeBlock(e, t, n) {
          this.updateComposerCodeBlock(e, t, n, {
            isCached: !1
          });
          const i = e.data.composerId,
            s = (this._uriToCachedCodeBlocks.get(t.toString()) ?? []).filter(c => c.composerId !== i || c.codeblockId !== n),
            a = (this._uriToCachedCodeBlocksQueue.get(t.toString()) ?? []).filter(c => c.composerId !== i || c.codeblockId !== n);
          if (s.length === 0 && a.length === 0) {
            this._fileWatchers.deleteAndDispose(t.toString()), this._uriToCachedCodeBlocks.delete(t.toString()), this._uriToCachedCodeBlocksQueue.delete(t.toString());
            return;
          }
          this._uriToCachedCodeBlocks.set(t.toString(), s), this._uriToCachedCodeBlocksQueue.set(t.toString(), a);
        }
        unregisterAllCachedCodeBlocks(e) {
          const t = this.getAllCachedCodeBlocks(e);
          for (const n of t) this.unregisterCachedCodeBlock(e, n.uri, n.codeblockId);
        }
        registerCachedCodeBlock(e, t, n, i) {
          this.updateComposerCodeBlock(e, t, n, {
            isCached: !0
          });
          const r = e.data,
            s = r.composerId;
          if (!this._fileWatchers.has(t.toString())) {
            const o = this._composerFileService.watch({
              uri: t,
              composerData: r
            });
            this._fileWatchers.set(t.toString(), o);
          }
          if (i) {
            const o = this._uriToCachedCodeBlocksQueue.get(t.toString()) ?? [];
            this._uriToCachedCodeBlocksQueue.set(t.toString(), [...o.filter(l => l.composerId !== s || l.codeblockId !== n), {
              composerId: s,
              codeblockId: n
            }]);
            const c = (this._uriToCachedCodeBlocks.get(t.toString()) ?? []).filter(l => l.composerId !== s || l.codeblockId !== n);
            this._uriToCachedCodeBlocks.set(t.toString(), c);
          } else {
            const o = this._uriToCachedCodeBlocks.get(t.toString()) ?? [];
            this._uriToCachedCodeBlocks.set(t.toString(), [...o.filter(a => a.composerId !== s || a.codeblockId !== n), {
              composerId: s,
              codeblockId: n
            }]);
          }
        }
        markUriAsOutdated(e, t) {
          if (!this._uriToCachedCodeBlocks.has(e.toString()) || !this._fileWatchers.has(e.toString())) return;
          const n = this._uriToCachedCodeBlocks.get(e.toString()) ?? [];
          for (const {
            composerId: i,
            codeblockId: r
          } of n) {
            const s = this._composerDataService.getHandleIfLoaded(i);
            if (!s) continue;
            const o = this.getComposerCodeBlock(s, e, r);
            o && o.isNotApplied ? this._composerDataService.updateComposerDataSetStore(s, a => a("codeBlockData", e.toString(), r, "diffId", void 0)) : (this.setCodeBlockStatus(s, e, r, "outdated"), this.updateComposerCodeBlock(s, e, r, {
              isCached: !1
            }));
          }
          t || this._fileWatchers.deleteAndDispose(e.toString()), this._uriToCachedCodeBlocks.delete(e.toString()), this._uriToCachedCodeBlocksQueue.delete(e.toString());
        }
        isCodeBlockRegisteredAsCached(e, t, n) {
          const i = e.data.composerId,
            r = !!this._uriToCachedCodeBlocks.get(t.toString())?.some(o => o.codeblockId === n && o.composerId === i) || !!this._uriToCachedCodeBlocksQueue.get(t.toString())?.some(o => o.codeblockId === n && o.composerId === i),
            s = this.getComposerCodeBlock(e, t, n)?.isCached;
          return (r && s) ?? !1;
        }
        getCodeBlockStatus(e, t, n) {
          const i = e.data;
          if (!i) return "none";
          const r = i?.codeBlockData[t.toString()];
          if (!r) return "none";
          const s = r[n];
          return s ? s.status : "none";
        }
        setCodeBlockStatus(e, t, n, i) {
          const r = e.data,
            s = this.getComposerCodeBlock(e, t, n);
          if (s && (this.updateComposerCodeBlock(e, t, n, {
            status: i
          }), s.fromSubagentCodeBlockInfo)) {
            const o = this._composerDataService.getHandleIfLoaded(s.fromSubagentCodeBlockInfo.composerId);
            o && this.updateComposerCodeBlock(o, s.uri, s.fromSubagentCodeBlockInfo.codeblockId, {
              status: i
            });
          }
        }
        setCodeBlockStatusIncludingPreviouslyChained(e, t, n, i) {
          const r = this.getComposerCodeBlock(e, t, n);
          if (r && (this.setCodeBlockStatus(e, t, n, i), r.chainedInfo)) {
            const s = new Set([n]);
            let o = r.chainedInfo;
            for (; o;) {
              const a = o.chainedFromCodeblockId,
                c = o.composerId || e.data.composerId,
                l = c ? this._composerDataService.getHandleIfLoaded(c) : e;
              if (!l) break;
              const u = this.getComposerCodeBlock(l, t, a);
              if (!u || s.has(a)) break;
              s.add(a), this.setCodeBlockStatus(l, t, a, i), o = u.chainedInfo || void 0;
            }
          }
        }
        getCodeBlocksOfStatuses(e, t) {
          const n = e.data;
          if (!n) return [];
          const i = n.codeBlockData,
            r = Array.isArray(t) ? t : [t],
            s = [];
          for (const o of Object.keys(i)) {
            const a = i[o];
            for (const c of Object.keys(a)) {
              const l = a[c];
              r.includes(l.status) && s.push(l);
            }
          }
          return s;
        }
        setGeneratingCodeBlocksToAborted(e) {
          const t = this.getCodeBlocksOfStatuses(e, "generating");
          for (const i of t) this.setCodeBlockStatus(e, i.uri, i.codeblockId, "aborted");
          const n = e.data;
          if (n) for (const i of Object.keys(n.conversationMap)) {
            const r = n.conversationMap[i];
            if (!(!r || r.type !== kr.AI)) for (const s of r.codeBlocks ?? []) s.isGenerating === !0 && this._composerDataService.updateComposerDataSetStore(e, o => o("conversationMap", i, "codeBlocks", a => a.codeBlockIdx === s.codeBlockIdx && a.unregistered === !0, "isGenerating", !1));
          }
        }
        getLastCreatedCodeBlockId(e, t) {
          const n = e.data;
          if (!n) return;
          const i = n.codeBlockData[t.toString()];
          if (!i || Object.keys(i).length === 0) return;
          let r = -1,
            s;
          for (const o in i) {
            const a = i[o];
            a.createdAt !== void 0 && a.createdAt > r && (r = a.createdAt, s = o);
          }
          return s;
        }
        getLastAppliedCodeBlockId(e, t) {
          const n = e.data;
          if (!n) return;
          const i = n.codeBlockData[t.toString()];
          if (!i || Object.keys(i).length === 0) return;
          let r = -1,
            s;
          for (const o in i) {
            const a = i[o];
            a.lastAppliedAt !== void 0 && a.lastAppliedAt > r && (r = a.lastAppliedAt, s = o);
          }
          return s;
        }
        getLastAppliedCodeBlock(e, t) {
          const n = this.getLastAppliedCodeBlockId(e, t);
          if (n) return this.getComposerCodeBlock(e, t, n);
        }
        getLastAcceptedCodeBlock(e, t) {
          const n = e.data;
          if (!n) return;
          const i = n.codeBlockData[t.toString()];
          if (!i || Object.keys(i).length === 0) return;
          let r = -1,
            s;
          for (const o in i) {
            const a = i[o];
            a.status === "accepted" && a.lastAppliedAt !== void 0 && a.lastAppliedAt > r && (r = a.lastAppliedAt, s = o);
          }
          if (s) return this.getComposerCodeBlock(e, t, s);
        }
        getLastAppliedCodeBlocks(e) {
          const t = e.data;
          if (!t) return [];
          const n = [];
          return Object.keys(t.codeBlockData ?? {}).forEach(i => {
            const r = Ae.parse(i),
              s = this.getLastAppliedCodeBlock(e, r);
            s && n.push(s);
          }), n;
        }
        getAllCachedCodeBlocks(e) {
          const t = e.data;
          if (!t) throw Error("[composer] composer doesn't exist");
          const {
              codeBlockData: n
            } = t,
            i = [];
          for (const r of Object.keys(n)) {
            const s = n[r];
            for (const o of Object.keys(s)) i.push(s[o]);
          }
          return i.filter(({
            isCached: r
          }) => r === !0);
        }
        updateCodeBlockLastAppliedAt(e, t, n) {
          if (!e.data) return;
          const r = t.toString();
          this._composerDataService.updateComposerDataSetStore(e, s => s("codeBlockData", r, n, "lastAppliedAt", Date.now()));
        }
        _getRelevantComposerIds(e) {
          if (this._composerDataService.getComposerDataVersion(e) === void 0 || this._composerDataService.getHandleIfLoaded(e.composerId)?.data !== e.data) return this._computeRelevantComposerIds(e);
          const t = this._composerDataService.loadedComposers.getSubagentStructureVersion();
          (this._relevantIdsCache === void 0 || this._relevantIdsCache.version !== t) && (this._relevantIdsCache = {
            version: t,
            byRoot: new Map()
          });
          const n = this._relevantIdsCache.byRoot.get(e.composerId);
          if (n !== void 0) return n;
          const i = this._computeRelevantComposerIds(e);
          return this._relevantIdsCache.byRoot.set(e.composerId, i), i;
        }
        _computeRelevantComposerIds(e) {
          const t = new Set(),
            n = [e.data.composerId];
          for (; n.length > 0;) {
            const i = n.pop();
            if (t.has(i)) continue;
            t.add(i);
            const r = i === e.data.composerId ? e : this._composerDataService.getHandleIfLoaded(i);
            if (r) for (const s of r.data.subagentComposerIds ?? []) t.has(s) || n.push(s);
          }
          return t;
        }
        getRelevantComposerIds(e) {
          return this._getRelevantComposerIds(e);
        }
        _isExcludedUri(e) {
          if (x6n(e, this._workspaceContextService)) return !0;
          const t = this.userPlansDir;
          return !!(t && jq(e, t) || Jtt(e.toString()));
        }
        hasPendingDiffs(e) {
          const t = this._getRelevantComposerIds(e);
          return this._diffChangeSourceRegistry.getDescriptors().some(n => {
            const i = n.metadata?.composerId;
            return i !== void 0 && t.has(i) && !this._isExcludedUri(n.uri);
          });
        }
        getInlineDiff(e, t) {
          const n = this._getRelevantComposerIds(e);
          return this._inlineDiffService.inlineDiffs.nonReactive().find(i => {
            if (i.uri.toString() !== t.toString()) return !1;
            const r = i.composerMetadata?.composerId;
            return !(!r || !n.has(r));
          });
        }
        getAllInlineDiffs(e) {
          const t = this._getRelevantComposerIds(e);
          return this._inlineDiffService.inlineDiffs.nonReactive().filter(n => {
            const i = n.composerMetadata?.composerId;
            return i !== void 0 && t.has(i) && !this._isExcludedUri(n.uri);
          });
        }
        getAllPendingDiffDescriptors(e) {
          const t = this._getRelevantComposerIds(e);
          return this._diffChangeSourceRegistry.getDescriptors().filter(n => {
            const i = n.metadata?.composerId;
            return !!i && t.has(i) && !this._isExcludedUri(n.uri);
          });
        }
        getCodeBlockFileUris(e) {
          const t = e.data.codeBlockData;
          return Object.keys(t).filter(n => {
            const i = t[n];
            if (!i || Object.keys(i).length === 0) return !1;
            try {
              return !this._isExcludedUri(Ae.parse(n));
            } catch {
              return !0;
            }
          });
        }
        getInlineDiffForChaining(e) {
          const t = e.toString();
          return this._inlineDiffService.inlineDiffs.nonReactive().find(n => n.uri.toString() === t && n.composerMetadata?.composerId !== void 0);
        }
        doesFileHaveInlineDiff(e, t) {
          return !!this.getInlineDiff(e, t);
        }
        doesFileHaveChanges(e, t) {
          const n = this.getLastAppliedCodeBlock(e, t);
          return n != null && n.diffId !== void 0;
        }
        getUrisOfCodeblocksWithDiffsInLastAiBubbles(e, t) {
          if (!e.data) return [];
          const i = this._composerDataService.getLastAiBubbles(e, {
            humanBubbleId: t
          });
          return i.length ? this.getUrisOfCodeblocksWithDiffsInAiBubbles(e, i).map(r => r.uri) : [];
        }
        getUrisOfCodeblocksWithDiffsInAiBubbles(e, t) {
          if (!t.length) return [];
          const n = new Map();
          for (const i of t) i.codeBlocks?.forEach(r => {
            if (r.uri && !n.has(r.uri.toString())) {
              const s = this.getComposerCodeBlock(e, r.uri, r.codeblockId);
              s?.diffId !== void 0 && s.lastAppliedAt !== void 0 && n.set(r.uri.toString(), i.bubbleId);
            }
          });
          return Array.from(n.entries()).map(([i, r]) => ({
            uri: Ae.parse(i),
            firstBubbleId: r
          }));
        }
        changeCodeBlockUri(e, t, n, i) {
          const r = e.data;
          if (!r) throw new Error("[composer] No composer found for the given ID");
          const s = t.toString(),
            o = n.toString(),
            a = this.getComposerCodeBlock(e, t, i);
          if (!a) return this._composerLogService.error("[composer] No codeblock found for the given URI and codeblockId", t, i), "";
          if (r.codeBlockData[s]?.[i]) {
            const l = {
              ...r.codeBlockData[s][i],
              uri: n
            };
            Object.keys(r.codeBlockData[s]).filter(h => h !== i).length === 0 ? this._composerDataService.updateComposerDataSetStore(e, h => {
              h("codeBlockData", s, void 0);
            }) : this._composerDataService.updateComposerDataSetStore(e, h => {
              h("codeBlockData", s, i, void 0);
            }), this._composerDataService.updateComposerDataSetStore(e, h => h("codeBlockData", o, (p = {}) => ({
              ...p,
              [i]: l
            })));
          }
          return this._composerDataService.updateComposerDataSetStore(e, c => c("conversationMap", a.bubbleId, "codeBlocks", l => !l.unregistered && l.uri?.toString() === s && l.codeblockId === i, l => ({
            ...l,
            uri: n
          }))), i;
        }
        async computeLineDiffs(e, t, n, i, r) {
          return C6n({
            traceParent: r,
            name: "ComposerCodeBlockService.computeLineDiffs.slow",
            thresholdMs: AFh,
            operation: async () => {
              const s = await this.getCodeBlockV0ModelLines(e, t);
              if (!s) return [];
              const o = await this.computeLinesDiffWithSemaphore({
                first: s,
                second: n,
                options: {
                  ignoreTrimWhitespace: i?.forStats === !0,
                  computeMoves: !1,
                  maxComputationTimeMs: 2e3,
                  ...xFh
                }
              });
              let a = o.changes;
              return o.hitTimeout && (this._composerLogService.warn(`[composer] Diff computation timed out for ${t.fsPath}. File has ${s.length} original lines and ${n.length} new lines. Treating entire file as changed.`), a = [new j3(new Zl(1, s.length + 1), new Zl(1, n.length + 1), void 0)]), a.map(l => ({
                original: l.original,
                modified: n.slice(l.modified.startLineNumber - 1, l.modified.endLineNumberExclusive - 1)
              }));
            }
          });
        }
        static _emptySideLinesDiff(e, t) {
          return e.length === 0 && t.length === 0 ? new nG([], [], !1) : e.length === 0 ? new nG([new j3(new Zl(1, 1), new Zl(1, t.length + 1), void 0)], [], !1) : new nG([new j3(new Zl(1, e.length + 1), new Zl(1, 1), void 0)], [], !1);
        }
        async computeLinesDiffWithSemaphore({
          first: e,
          second: t,
          options: n
        }) {
          return this._composerDiffSemaphore.withSemaphore(async () => {
            const i = Array.isArray(e) ? e : ry(e),
              r = Array.isArray(t) ? t : ry(t),
              s = i.join(`
`),
              o = r.join(`
`),
              a = await ggt(s),
              c = await ggt(o),
              l = JSON.stringify({
                firstSha1: a,
                secondSha1: c,
                firstLineCount: i.length,
                secondLineCount: r.length
              }),
              u = this._composerDiffCache.get(l);
            if (u) return u;
            const h = new Promise(f => {
                setTimeout(() => {
                  f(new nG([], [], !0));
                }, n.maxComputationTimeMs);
              }),
              p = i.length === 0 || r.length === 0 ? Promise.resolve(kk._emptySideLinesDiff(i, r)) : this._editorWorkerService.computeLinesDiffAsStrings(s, o, `
`, n),
              g = await Promise.race([p, h]);
            return g.hitTimeout ? this._metricsService.increment({
              stat: "composer.computeLinesDiff.timedOut"
            }) : this._composerDiffCache.set(l, g), g;
          });
        }
        async getCodeBlockLinesByDiff(e, t, n) {
          if (!e.data) return null;
          const r = await this.getCodeBlockV0ModelLines(e, t);
          return yr(() => n.length === 0 ? r ?? [] : this.applyDiffToLines(r ?? [], n));
        }
        async getCodeBlockV0ModelLines(e, t) {
          const n = e.data;
          if (!n) return null;
          const i = t.toString();
          if (!n.originalFileStates[i]) return null;
          const r = await this._composerDataService.getOrLoadOfsContent(n.composerId, i);
          return r !== void 0 ? ry(r) : null;
        }
        async getCodeBlockOriginalModelLines(e, t, n, i) {
          const r = e.data;
          if (!r) return null;
          const s = this.getComposerCodeBlock(e, t, n);
          if (!s || !s.diffId) return null;
          if (i?.shouldChain && s.chainedInfo) {
            const a = s.chainedInfo.composerId || e.data.composerId,
              c = a ? this._composerDataService.getHandleIfLoaded(a) : e;
            if (!c) return null;
            const l = this.getComposerCodeBlock(c, t, s.chainedInfo.chainedFromCodeblockId);
            if (!l || !l.diffId) return null;
            const u = await this._composerCodeBlockDiffStorageService.retrieveDiff(a, l.diffId);
            return u ? await this.getCodeBlockLinesByDiff(c, t, u.originalModelDiffWrtV0) : null;
          }
          const o = await this._composerCodeBlockDiffStorageService.retrieveDiff(r.composerId, s.diffId);
          return o ? await this.getCodeBlockLinesByDiff(e, t, o.originalModelDiffWrtV0) : null;
        }
        async getCodeBlockNewModelLines(e, t, n) {
          const i = e.data;
          if (!i) return null;
          const r = this.getComposerCodeBlock(e, t, n);
          if (!r || !r.diffId) return null;
          const s = await this._composerCodeBlockDiffStorageService.retrieveDiff(i.composerId, r.diffId);
          return s ? await this.getCodeBlockLinesByDiff(e, t, s.newModelDiffWrtV0) : null;
        }
        applyDiffToLines(e, t) {
          const n = [];
          let i = 0;
          for (let r = 0; r < e.length; r++) {
            const s = e[r];
            if (i < t.length) {
              const {
                original: o,
                modified: a
              } = t[i];
              if (r === o.startLineNumber - 1 && (n.push(...a), i++, o.endLineNumberExclusive !== o.startLineNumber)) {
                r += o.endLineNumberExclusive - o.startLineNumber - 1;
                continue;
              }
            }
            n.push(s);
          }
          for (; i < t.length;) {
            const {
              original: r,
              modified: s
            } = t[i];
            n.push(...s), i++;
          }
          return n;
        }
        async registerNewCodeBlock(e, t, n, i, r) {
          const s = e.data;
          if (!s) throw new Error("[composer] No composer found for the given ID");
          const o = this._composerDataService.getLoadedConversation(e),
            a = r?.bubbleId ? o.findIndex(b => b.bubbleId === r.bubbleId) : o.length - 1,
            c = o.at(a),
            l = r?.bubbleId ?? c?.bubbleId;
          if (!l) throw new Error("[composer] No AI message found");
          const u = c && c.codeBlocks?.find(b => b.codeBlockIdx === i)?.unregistered === !0,
            h = t.toString(),
            p = zn(),
            g = {
              _v: Dmo,
              bubbleId: l,
              codeBlockIdx: i,
              uri: t,
              codeblockId: p,
              status: r?.status ?? "none",
              isNotApplied: r?.isNotApplied,
              languageId: r?.languageId,
              chainedInfo: r?.chainedInfo,
              fromSubagentCodeBlockInfo: r?.fromSubagentCodeBlockInfo,
              codeBlockDisplayPreference: r?.isNotApplied ? "expanded" : "collapsed",
              createdAt: Date.now(),
              composerChatGenerationUuid: s.chatGenerationUUID
            };
          this._composerDataService.updateComposerDataSetStore(e, b => b("codeBlockData", h, y => ({
            ...(y || {}),
            [p]: g
          }))), c && (u ? this._composerDataService.updateComposerDataSetStore(e, b => b("conversationMap", l, "codeBlocks", y => y.codeBlockIdx === i, {
            uri: t,
            codeblockId: p,
            codeBlockIdx: i,
            unregistered: !1,
            content: n,
            searchReplace: r?.searchReplace
          })) : this.addNewCodeBlockToBubble(e, l, i, {
            uri: t,
            codeblockId: p,
            codeBlockIdx: i,
            content: n,
            languageId: r?.languageId,
            searchReplace: r?.searchReplace
          }));
          const f = s.codeBlockData[h];
          if ((!f || Object.keys(f).length === 1) && s.originalFileStates[h] === void 0) {
            const b = (await this.getFileContent(t, e)) ?? "",
              y = await this._composerFileService.exists({
                uri: t,
                composerData: s
              }),
              w = [];
            if (!y) {
              let E = t,
                x = fl(E);
              for (; !xc(E, x) && !(await this._composerFileService.exists({
                uri: x,
                composerData: s
              }));) w.push(x), E = x, x = fl(E);
              w.reverse();
            }
            if (this._composerDataService.updateComposerDataSetStore(e, E => E("originalFileStates", h, {
              content: b,
              firstEditBubbleId: l,
              isNewlyCreated: !y,
              newlyCreatedFolders: w
            })), t.scheme === ft.vscodeNotebookCell) try {
              const E = UFt(t);
              if (s.originalFileStates[E.toString()] === void 0) {
                const x = (await this.getFileContent(E, e)) ?? "",
                  A = await this._composerFileService.exists({
                    uri: E,
                    composerData: s
                  });
                this._composerDataService.updateComposerDataSetStore(e, M => M("originalFileStates", E.toString(), {
                  content: x,
                  firstEditBubbleId: l,
                  isNewlyCreated: !A,
                  newlyCreatedFolders: w
                }));
              }
            } catch {
              this._composerLogService.error(`[registerNewCodeBlock] Failed to process notebook cell URI: ${t.toString()}`);
            }
          }
          return this._composerEventService.fireDidRegisterNewCodeBlock({
            composerId: s.composerId,
            uri: t,
            codeblockId: p,
            codeBlockIdx: i,
            messageIndex: a
          }), g;
        }
        async getFileContent(e, t) {
          const n = t.data;
          if (!(await this._composerFileService.exists({
            uri: e,
            composerData: n
          }))) return null;
          let r;
          try {
            const s = t.data;
            return r = await this.composerTextModelService.createModelReference(e, s, !0), r.object.textEditorModel.getValue();
          } catch (s) {
            return this._composerLogService.error("[composer] error getting content of file", e, s), null;
          } finally {
            r?.dispose();
          }
        }
        addNewCodeBlockToBubble(e, t, n, i) {
          this._composerDataService.updateComposerDataSetStore(e, r => r("conversationMap", t, "codeBlocks", s => {
            const o = [...(s || [])],
              a = o.findIndex(l => l.codeBlockIdx > n),
              c = {
                ...i,
                codeBlockIdx: n
              };
            return a === -1 ? o.push(c) : o.splice(a, 0, c), o;
          }));
        }
        getChainedOriginalCodeBlock(e, t, n) {
          if (!e.data) return null;
          const r = this.getComposerCodeBlock(e, t, n);
          if (!r || !r.chainedInfo) return null;
          let s = r.chainedInfo,
            o;
          const a = new Set([n]);
          for (; s;) {
            const c = s.chainedFromCodeblockId,
              l = s.composerId || e.data.composerId,
              u = l ? this._composerDataService.getHandleIfLoaded(l) : e;
            if (!u || (o = this.getComposerCodeBlock(u, t, c), a.has(c))) break;
            a.add(c), s = o?.chainedInfo || void 0;
          }
          return o ?? null;
        }
        async getCodeBlockDiffStats(e, t) {
          const n = e.data;
          if (!n) return {
            added: 0,
            removed: 0
          };
          let i = t.toString();
          n.gitWorktree && (i = d$e(t, n, this._workspaceContextService).toString());
          const r = n.codeBlockData[i];
          if (!r || Object.keys(r).length === 0) return this._composerLogService.warn(`[composer] No code blocks found for URI: ${i} in composer ${e.composerId}`), {
            added: 0,
            removed: 0
          };
          const s = this.getLastAppliedCodeBlock(e, t);
          if (!s) return {
            added: 0,
            removed: 0
          };
          const o = await this.getCodeBlockV0ModelLines(e, t),
            a = await this.getCodeBlockNewModelLines(e, t, s.codeblockId);
          if (!o || !a) return {
            added: 0,
            removed: 0
          };
          if (o.length === a.length) {
            let g = !1;
            for (let f = 0; f < o.length; f++) if (o[f] !== a[f]) {
              g = !0;
              break;
            }
            if (!g) return {
              added: 0,
              removed: 0
            };
          }
          const c = await this.computeLineDiffs(e, t, a, {
              forStats: !0
            }),
            l = c.reduce((g, f) => g + f.modified.length + (f.original.endLineNumberExclusive - f.original.startLineNumber), 0),
            u = o.length + a.length;
          l > u * .8 && this._composerLogService.warn(`[composer] Large diff detected for ${t.fsPath} (${l}/${u} lines). This may be due to diff timeout or whitespace issues.`);
          let h = 0,
            p = 0;
          for (const g of c) h += g.modified.length, p += g.original.endLineNumberExclusive - g.original.startLineNumber;
          return {
            added: h,
            removed: p
          };
        }
        async getPartialInlineDiffFates(e, t, n) {
          const i = e.data;
          if (!i) return;
          const r = this.getComposerCodeBlock(e, t, n);
          return !r || !r.partialInlineDiffFatesId ? void 0 : (await this._composerCodeBlockPartialInlineDiffFatesStorageService.retrievePartialInlineDiffFates(i.composerId, r.partialInlineDiffFatesId))?.fates;
        }
        getRecentDiffDescriptors(e) {
          return this.getAllPendingDiffDescriptors(e);
        }
      }, re([Zs("ComposerCodeBlockService.getComposerCodeBlock")], kk.prototype, "getComposerCodeBlock", null), re([Zs("ComposerCodeBlockService.updateComposerCodeBlock")], kk.prototype, "updateComposerCodeBlock", null), re([Zs("ComposerCodeBlockService.updateComposerCodeBlockSetStore")], kk.prototype, "updateComposerCodeBlockSetStore", null), re([Zs("ComposerCodeBlockService.unregisterCachedCodeBlock")], kk.prototype, "unregisterCachedCodeBlock", null), re([Zs("ComposerCodeBlockService.unregisterAllCachedCodeBlocks")], kk.prototype, "unregisterAllCachedCodeBlocks", null), re([Zs("ComposerCodeBlockService.registerCachedCodeBlock")], kk.prototype, "registerCachedCodeBlock", null), re([Zs("ComposerCodeBlockService.markUriAsOutdated")], kk.prototype, "markUriAsOutdated", null), re([Zs("ComposerCodeBlockService.isCodeBlockRegisteredAsCached")], kk.prototype, "isCodeBlockRegisteredAsCached", null), re([Zs("ComposerCodeBlockService.getCodeBlockStatus")], kk.prototype, "getCodeBlockStatus", null), re([Zs("ComposerCodeBlockService.setCodeBlockStatus")], kk.prototype, "setCodeBlockStatus", null), re([Zs("ComposerCodeBlockService.setCodeBlockStatusIncludingPreviouslyChained")], kk.prototype, "setCodeBlockStatusIncludingPreviouslyChained", null), re([Zs("ComposerCodeBlockService.getCodeBlocksOfStatuses")], kk.prototype, "getCodeBlocksOfStatuses", null), re([Zs("ComposerCodeBlockService.setGeneratingCodeBlocksToAborted")], kk.prototype, "setGeneratingCodeBlocksToAborted", null), re([Zs("ComposerCodeBlockService.getLastCreatedCodeBlockId")], kk.prototype, "getLastCreatedCodeBlockId", null), re([Zs("ComposerCodeBlockService.getLastAppliedCodeBlockId")], kk.prototype, "getLastAppliedCodeBlockId", null), re([Zs("ComposerCodeBlockService.getLastAppliedCodeBlock")], kk.prototype, "getLastAppliedCodeBlock", null), re([Zs("ComposerCodeBlockService.getLastAcceptedCodeBlock")], kk.prototype, "getLastAcceptedCodeBlock", null), re([Zs("ComposerCodeBlockService.getLastAppliedCodeBlocks")], kk.prototype, "getLastAppliedCodeBlocks", null), re([Zs("ComposerCodeBlockService.getAllCachedCodeBlocks")], kk.prototype, "getAllCachedCodeBlocks", null), re([Zs("ComposerCodeBlockService.updateCodeBlockLastAppliedAt")], kk.prototype, "updateCodeBlockLastAppliedAt", null), re([Zs("ComposerCodeBlockService.getInlineDiff")], kk.prototype, "getInlineDiff", null), re([Zs("ComposerCodeBlockService.getAllInlineDiffs")], kk.prototype, "getAllInlineDiffs", null), re([Zs("ComposerCodeBlockService.getAllPendingDiffDescriptors")], kk.prototype, "getAllPendingDiffDescriptors", null), re([Zs("ComposerCodeBlockService.getCodeBlockFileUris")], kk.prototype, "getCodeBlockFileUris", null), re([Zs("ComposerCodeBlockService.getInlineDiffForChaining")], kk.prototype, "getInlineDiffForChaining", null), re([Zs("ComposerCodeBlockService.doesFileHaveInlineDiff")], kk.prototype, "doesFileHaveInlineDiff", null), re([Zs("ComposerCodeBlockService.doesFileHaveChanges")], kk.prototype, "doesFileHaveChanges", null), re([Zs("ComposerCodeBlockService.getUrisOfCodeblocksWithDiffsInLastAiBubbles")], kk.prototype, "getUrisOfCodeblocksWithDiffsInLastAiBubbles", null), re([Zs("ComposerCodeBlockService.getUrisOfCodeblocksWithDiffsInAiBubbles")], kk.prototype, "getUrisOfCodeblocksWithDiffsInAiBubbles", null), re([Zs("ComposerCodeBlockService.changeCodeBlockUri")], kk.prototype, "changeCodeBlockUri", null), re([Zs("ComposerCodeBlockService.getCodeBlockLinesByDiff")], kk.prototype, "getCodeBlockLinesByDiff", null), re([Zs("ComposerCodeBlockService.getCodeBlockV0ModelLines")], kk.prototype, "getCodeBlockV0ModelLines", null), re([Zs("ComposerCodeBlockService.getCodeBlockOriginalModelLines")], kk.prototype, "getCodeBlockOriginalModelLines", null), re([Zs("ComposerCodeBlockService.getCodeBlockNewModelLines")], kk.prototype, "getCodeBlockNewModelLines", null), re([Zs("ComposerCodeBlockService.registerNewCodeBlock")], kk.prototype, "registerNewCodeBlock", null), re([Zs("ComposerCodeBlockService.getChainedOriginalCodeBlock")], kk.prototype, "getChainedOriginalCodeBlock", null), re([Zs("ComposerCodeBlockService.getCodeBlockDiffStats")], kk.prototype, "getCodeBlockDiffStats", null), re([Zs("ComposerCodeBlockService.getPartialInlineDiffFates")], kk.prototype, "getPartialInlineDiffFates", null), re([Zs("ComposerCodeBlockService.getRecentDiffDescriptors")], kk.prototype, "getRecentDiffDescriptors", null), kk = re([rne(0, Co), rne(1, lye), rne(2, Qy), rne(3, ont), rne(4, Cir), rne(5, ZC), rne(6, yp), rne(7, Qs), rne(8, pz), rne(9, QD), rne(10, sH), rne(11, ei), rne(12, ql), rne(13, gb)], kk), un(lae, kk, 1);
    }
  }),
  uye,
  p$e = W({
    "reviewChangesService.js"() {
      "use strict";

      I(), nt(), uye = vn("reviewChangesService");
    }
  }),
  mDo,
  RFh = W({
    "planStorageServiceTypes.js"() {
      "use strict";

      I(), nt(), mDo = vn("planStorageService");
    }
  });