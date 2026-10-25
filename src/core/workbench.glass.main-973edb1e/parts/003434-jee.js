jee = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g, _, b, y, S, k, w, T, I, A) {
      super(), this.composerUtilsService = t, this.composerCodeBlockService = e, this.composerCodeBlockDiffStorageService = n, this.composerTextModelService = i, this.instantiationService = r, this.composerDataService = s, this.workspaceContextService = o, this.gitContextService = a, this.editorService = l, this.editorGroupsService = c, this.bugbotResultsService = u, this.storageService = d, this.notificationService = h, this.openerService = p, this.everythingProviderService = f, this.experimentService = g, this.backgroundComposerEventService = _, this.telemService = b, this.pathService = y, this.fileService = S, this.githubPRService = k, this.diffChangeSourceRegistry = w, this.environmentService = T, this.structuredLogService = I, this.logService = A, this._preferredInitialModeByComposer = new Map(), this._onDidRequestUpdate = this._register(new Ze()), this.onDidRequestUpdate = this._onDidRequestUpdate.event, this.prWritePromises = new Map(), this.repoWorkspaceFolderCache = new Map(), this._openEditorCallCounter = 0, this._latestOpenEditorCallId = 0, this._openEditorLock = new eis(), this._selectedPrObservable = Sc("reviewChanges.selectedPr", void 0), this.selectedPr = this._selectedPrObservable, this.diffViewModePreference = this._register(tp(this.storageService, "agentLayoutDiffViewMode")), this.effectiveDiffViewMode = ea(this, P => {
        const M = this.diffViewModePreference.read(P);
        return M === qse.Default ? qse.Split : M;
      }), this.effectiveDiffViewMode.recomputeInitiallyAndOnChange(this._store, () => {});
    }
    get composerViewsService() {
      return this.instantiationService.invokeFunction(t => t.get(Uy));
    }
    getResourceKey(t, e) {
      return `${t.originalUri?.toString() || "null"}_${t.modifiedUri?.toString() || "null"}_${e}`;
    }
    setDiffViewMode(t) {
      this.diffViewModePreference.set(t, void 0);
    }
    setSelectedPr(t) {
      this._selectedPrCurrent = t, this._selectedPrObservable.set(t, void 0);
    }
    getSelectedPr() {
      return this._selectedPrCurrent;
    }
    async getResources(t) {
      const e = () => {
        if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      };
      e();
      let n;
      switch (t.mode) {
        case i_.All:
          n = await this.getResources_AllAgentChanges(t);
          break;
        case i_.Pending:
          n = await this.getResources_PendingAgentChanges(t);
          break;
        case i_.DiffWithMain:
          n = await this.getResources_DiffWithMain(t);
          break;
        case i_.PR:
          n = await this.getResources_PR(t);
          break;
        default:
          return {
            resources: []
          };
      }
      return e(), n;
    }
    normalizeBackgroundComposerRelativePath(t) {
      if (t === "/dev/null") return t;
      let e = t.replace(/\\/g, "/");
      return e.startsWith("file:///workspace/") ? e = e.slice(18) : e.startsWith("/workspace/") ? e = e.slice(11) : e.startsWith("workspace/") && (e = e.slice(10)), e.replace(/^\.\/+/, "").replace(/^\/+/, "");
    }
    buildBackgroundComposerDiffPath(t, e) {
      if (e === "/dev/null") return e;
      const n = this.normalizeBackgroundComposerRelativePath(e);
      return t ? Cd.join(t, n) : n;
    }
    normalizePathForFilter(t) {
      return t.replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/^\/+/, "");
    }
    createPathFilterSet(t) {
      if (!(!t || t.length === 0)) return new Set(t.map(e => this.normalizePathForFilter(e)));
    }
    buildSnapshotDiffResource(t) {
      const {
        fromRaw: e,
        toRaw: n,
        fromPath: i,
        toPath: r,
        originalContents: s,
        modifiedContents: o,
        resolveFileUri: a,
        filterSet: l,
        linesAdded: c,
        linesRemoved: u,
        skipLineCounts: d
      } = t;
      let h = "modified";
      e === "/dev/null" && n !== "/dev/null" ? h = "added" : n === "/dev/null" && e !== "/dev/null" ? h = "deleted" : i !== r && (h = "renamed");
      const p = h === "deleted" ? i : r;
      if (l && p !== "/dev/null") {
        if (h === "renamed") {
          const y = this.normalizePathForFilter(i),
            S = this.normalizePathForFilter(r);
          if (!l.has(y) && !l.has(S)) return;
        } else if (!l.has(this.normalizePathForFilter(p))) return;
      }
      const f = h === "deleted" ? i : r;
      if (!f || f === "/dev/null") return;
      const g = a(f);
      let _, b;
      if (h === "added" ? o !== void 0 && (b = g.with({
        scheme: XO.generateScheme(o)
      })) : h === "deleted" ? s !== void 0 && (_ = g.with({
        scheme: XO.generateScheme(s)
      })) : (s !== void 0 && i !== "/dev/null" && (_ = a(i).with({
        scheme: XO.generateScheme(s)
      })), o !== void 0 && (b = g.with({
        scheme: XO.generateScheme(o)
      }))), !(!_ && !b)) return new Mme({
        instantiationService: this.instantiationService,
        composerTextModelService: this.composerTextModelService,
        originalUri: _,
        modifiedUri: b,
        goToFileUri: g,
        contextKeys: void 0,
        status: h,
        originalContents: s,
        modifiedContents: o,
        ...(c !== void 0 ? {
          linesAdded: c
        } : {}),
        ...(u !== void 0 ? {
          linesRemoved: u
        } : {}),
        ...(d !== void 0 ? {
          skipLineCounts: d
        } : {}),
        skipInlineDiffSync: !0,
        renamedFromPath: h === "renamed" ? i : void 0
      });
    }
    async requestBackgroundComposerOptimizedDiffDetails(t) {
      const e = xi(),
        n = t.timeoutMs ?? 15e3;
      return new Promise(i => {
        let r = !1,
          s;
        const o = this.backgroundComposerEventService.onDidResolveOptimizedDiffDetails(a => {
          if (!(a.requestId !== e || a.bcId !== t.bcId) && !r) {
            if (r = !0, o.dispose(), s !== void 0 && clearTimeout(s), a.error) {
              console.warn("[ReviewChangesService] Background composer optimized diff event bridge returned an error.", {
                bcId: t.bcId,
                requestId: e,
                error: a.error
              }), i(void 0);
              return;
            }
            i({
              detailedDiff: a.detailedDiff,
              diffChangesHash: a.diffChangesHash
            });
          }
        });
        s = setTimeout(() => {
          r || (r = !0, o.dispose(), console.warn("[ReviewChangesService] Timed out waiting for background composer optimized diff event bridge response.", {
            bcId: t.bcId,
            requestId: e,
            timeoutMs: n
          }), i(void 0));
        }, n), this.backgroundComposerEventService.fireDidRequestOptimizedDiffDetails({
          requestId: e,
          bcId: t.bcId,
          forceRefresh: t.forceRefresh
        });
      });
    }
    async getBackgroundComposerOptimizedDiff(t) {
      const e = await this.requestBackgroundComposerOptimizedDiffDetails({
        bcId: t,
        forceRefresh: !1
      });
      return e?.detailedDiff ? e.detailedDiff : (await this.requestBackgroundComposerOptimizedDiffDetails({
        bcId: t,
        forceRefresh: !0
      }))?.detailedDiff;
    }
    async getResources_AllAgentChangesFromBackgroundComposerDiff(t) {
      if (!t.bcId) return {
        resources: []
      };
      const e = await this.getBackgroundComposerOptimizedDiff(t.bcId);
      if (!e) return {
        resources: []
      };
      if (lhv(e)) return {
        resources: [],
        contentsOmitted: !0
      };
      const n = this.createPathFilterSet(t.paths),
        i = [],
        r = (s, o) => {
          for (const a of o) {
            const l = a.from ?? "",
              c = a.to ?? "",
              u = this.buildBackgroundComposerDiffPath(s, l),
              d = this.buildBackgroundComposerDiffPath(s, c),
              h = a.beforeFileContents ?? void 0,
              p = a.afterFileContents ?? void 0,
              f = this.buildSnapshotDiffResource({
                fromRaw: l,
                toRaw: c,
                fromPath: u,
                toPath: d,
                originalContents: h,
                modifiedContents: p,
                resolveFileUri: g => this.workspaceContextService.resolveRelativePath(g),
                filterSet: n,
                linesAdded: a.added,
                linesRemoved: a.removed,
                skipLineCounts: !0
              });
            f && i.push(f);
          }
        };
      r(void 0, e.diff?.diffs ?? []);
      for (const s of e.submoduleDiffs ?? []) {
        const o = this.normalizeBackgroundComposerRelativePath(s.relativePath);
        r(o, s.diff?.diffs ?? []);
      }
      return {
        resources: i
      };
    }
    async getResources_AllAgentChangesFromConversationState(t) {
      const e = new UD(this.storageService, t.composerId),
        n = Yp(),
        i = this.composerDataService.getHandleIfLoaded(t.composerId),
        r = i ? this.composerDataService.getComposerData(i) : void 0;
      if (!r) return {
        resources: []
      };
      const s = r.conversationState.fileStatesV2,
        o = fbe(this.pathService.userHome({
          preferLocal: !0
        })),
        a = new TextDecoder(),
        l = async (f, g) => {
          if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
          const _ = A6(await this.pathService.fileURI(f), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
          if (hX(_, o) || gRi(_, this.workspaceContextService) || nat(_.toString())) return null;
          const b = g.content,
            y = g.initialContent,
            [S, k] = await Promise.all([b !== void 0 ? e.getBlob(n, b) : Promise.resolve(void 0), y !== void 0 ? e.getBlob(n, y) : Promise.resolve(void 0)]),
            w = S !== void 0 ? a.decode(S) : void 0,
            T = k !== void 0 ? a.decode(k) : void 0;
          let I = w;
          const [A, P] = await Promise.all([this.composerUtilsService.getFileContents({
            uri: _,
            composerId: t.composerId
          }).catch(() => null), this.fileService.exists(_).catch(() => !1)]);
          A === null ? I = P ? w : void 0 : I = A;
          const M = I !== void 0 ? Fpn(I, `
`) : void 0,
            N = T !== void 0 ? Fpn(T, `
`) : void 0;
          if (M === N) return null;
          let O = "modified";
          return T === void 0 && I !== void 0 ? O = "added" : T !== void 0 && I === void 0 && (O = "deleted"), {
            fileUri: _,
            status: O,
            originalContents: T,
            modifiedContents: I
          };
        },
        c = new Rx(HeI),
        u = await Promise.all(Object.entries(s).map(([f, g]) => c.queue(() => l(f, g)))),
        d = 1e3;
      let h = eT.create(!1);
      const p = [];
      for (const f of u) {
        if (!f) continue;
        if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        const {
            fileUri: g,
            status: _,
            originalContents: b,
            modifiedContents: y
          } = f,
          S = b !== void 0 ? g.with({
            scheme: XO.generateScheme(b)
          }) : void 0,
          k = y !== void 0 ? g.with({
            scheme: XO.generateScheme(y)
          }) : void 0;
        p.push(new Mme({
          instantiationService: this.instantiationService,
          composerTextModelService: this.composerTextModelService,
          originalUri: S,
          modifiedUri: k,
          goToFileUri: g,
          contextKeys: void 0,
          status: _,
          originalContents: b,
          modifiedContents: y
        })), h.elapsed() > d && (await new Promise(w => Mde(w)), h = eT.create(!1));
      }
      if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      return {
        resources: p
      };
    }
    async getResources_AllAgentChangesFromWorktreeGitDiff(t, e) {
      try {
        const n = A6(await this.pathService.fileURI(e), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme),
          i = new N$e({
            cwd: e,
            baseRef: "HEAD",
            ref: "",
            mergeBase: !1,
            maxUntrackedFiles: 20,
            submoduleRecurseDepth: 0,
            outputFormat: Xii.DIFFS_WITH_BEFORE_AND_AFTER
          }),
          r = await this.gitContextService.getDiff(i);
        if (!r || !r.diff) return {
          resources: []
        };
        const s = [];
        for (const o of r.diff.diffs) {
          const a = o.from ?? "",
            l = o.to ?? "",
            c = o.beforeFileContents ?? void 0,
            u = o.afterFileContents ?? void 0,
            d = this.buildSnapshotDiffResource({
              fromRaw: a,
              toRaw: l,
              fromPath: a,
              toPath: l,
              originalContents: c,
              modifiedContents: u,
              resolveFileUri: h => st.joinPath(n, h)
            });
          d && s.push(d);
        }
        return {
          resources: s
        };
      } catch (n) {
        return console.warn("[ReviewChangesService] Error computing worktree git diff, returning empty resources. worktreePath:", e, n), {
          resources: []
        };
      }
    }
    async getResources_AllAgentChanges(t) {
      const e = this.composerDataService.getHandleIfLoaded(t.composerId),
        n = e ? this.composerDataService.getComposerData(e) : void 0;
      if (!n) return {
        resources: []
      };
      const i = n.applied === !0 && !n.gitWorktree,
        r = t.bcId ?? n.createdFromBackgroundAgent?.bcId;
      if (r) return this.getResources_AllAgentChangesFromBackgroundComposerDiff({
        ...t,
        bcId: r
      });
      if (i) {
        const h = n.appliedDiffs;
        if (h && h.length > 0) {
          const f = [];
          for (const g of h) {
            const _ = g.originalContent ?? "",
              b = g.newContent ?? "";
            let y = "modified";
            _.length === 0 && b.length > 0 ? y = "added" : _.length > 0 && b.length === 0 && (y = "deleted");
            const S = y === "added" ? void 0 : g.workspaceUri.with({
                scheme: XO.generateScheme(_)
              }),
              k = y === "deleted" ? void 0 : g.workspaceUri.with({
                scheme: XO.generateScheme(b)
              });
            !S && !k || f.push(new Mme({
              instantiationService: this.instantiationService,
              composerTextModelService: this.composerTextModelService,
              originalUri: S,
              modifiedUri: k,
              goToFileUri: y === "deleted" ? void 0 : g.workspaceUri,
              contextKeys: void 0,
              status: y,
              originalContents: _,
              modifiedContents: b,
              skipInlineDiffSync: !0,
              renamedFromPath: void 0
            }));
          }
          return {
            resources: f
          };
        }
        return {
          resources: (await this.getMultiDiffItemsForGit({
            mode: "unstaged",
            signal: t.signal
          })).items
        };
      }
      if (n.isNAL === !0) return this.getResources_AllAgentChangesFromConversationState(t);
      if (n.gitWorktree?.worktreePath) return this.getResources_AllAgentChangesFromWorktreeGitDiff(t, n.gitWorktree.worktreePath);
      const s = fbe(this.pathService.userHome({
          preferLocal: !0
        })),
        o = Object.keys(n.codeBlockData).filter(h => {
          const p = n.codeBlockData[h];
          if (!p || Object.keys(p).length === 0) return !1;
          try {
            const f = st.parse(h);
            return !(gRi(f, this.workspaceContextService) || hX(f, s) || nat(h));
          } catch {
            return !0;
          }
        }),
        a = [];
      if (e) for (const h of o) try {
        const p = st.parse(h),
          f = this.composerCodeBlockService.getLastAppliedCodeBlock(e, p);
        f?.diffId && a.push(f.diffId);
      } catch {}
      const l = a.length > 0 ? await this.composerCodeBlockDiffStorageService.retrieveDiffBatch(t.composerId, a) : new Map(),
        c = o.map(async h => {
          let p;
          try {
            p = st.parse(h);
          } catch {
            return null;
          }
          if (t.paths) {
            const P = this.workspaceContextService.asRelativePath(p, !1)?.replace(/\\/g, "/").replace(/^\//, "");
            if (!P || !t.paths.includes(P)) return null;
          }
          const f = this.composerDataService.getHandleIfLoaded(t.composerId);
          if (!f) return null;
          let [g, _] = await Promise.all([this.composerCodeBlockService.getCodeBlockV0ModelLines(f, p), this.composerUtilsService.getFileLinesContent({
            uri: p,
            composerId: t.composerId
          }).catch(P => (console.warn(`[ReviewChanges] Failed to read file ${p.fsPath}:`, P), null))]);
          const b = this.composerCodeBlockService.getLastAppliedCodeBlock(f, p);
          if (b) {
            const M = (await this.composerCodeBlockService.getPartialInlineDiffFates(f, p, b.codeblockId))?.filter(j => j.fate === "rejected") ?? [];
            let N = null;
            if (b.diffId) {
              const j = l.get(b.diffId);
              j && (N = await this.composerCodeBlockService.getCodeBlockLinesByDiff(f, p, j.newModelDiffWrtV0));
            }
            N || (N = await this.composerCodeBlockService.getCodeBlockNewModelLines(f, p, b.codeblockId));
            const O = JSON.stringify(g) === JSON.stringify(_),
              U = N && JSON.stringify(g) !== JSON.stringify(N);
            if (O && !U) return null;
            if (_ = N, M.length > 0) {
              M.reverse();
              for (const j of M) {
                if (j.addedLines.length > 0) {
                  const {
                    startLineNumber: W,
                    endLineNumberExclusive: z
                  } = j.addedRange;
                  _?.splice(W - 1, z - W);
                }
                const H = j.removedLines;
                if (H.length > 0) {
                  const {
                    startLineNumber: W
                  } = j.removedRange;
                  _?.splice(W - 1, 0, ...H);
                }
              }
            }
          }
          if (!_) return null;
          const y = g?.join(`
`),
            S = _.join(`
`);
          if (y === void 0 || y === S) return null;
          const k = XO.generateScheme(y),
            w = XO.generateScheme(S),
            T = y.length > 0;
          let I = "modified";
          return !T && S.length > 0 ? I = "added" : S.length === 0 && T && (I = "deleted"), new Mme({
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: T ? p.with({
              scheme: k
            }) : void 0,
            modifiedUri: p.with({
              scheme: w
            }),
            goToFileUri: p,
            contextKeys: void 0,
            status: I,
            originalContents: T ? y : void 0,
            modifiedContents: S
          });
        }),
        u = await Promise.all(c),
        d = [];
      for (const h of u) h && d.push(h);
      if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      return {
        resources: d
      };
    }
    async getResources_PendingAgentChanges(t) {
      const e = this.composerDataService.getHandleIfLoaded(t.composerId);
      if (!e) return {
        resources: []
      };
      if (t.bcId || e.data.createdFromBackgroundAgent?.bcId) return {
        resources: []
      };
      const n = [],
        i = this.composerCodeBlockService.getRecentDiffDescriptors(e).filter(l => l.changes && l.changes.length > 0),
        r = new Map();
      for (const l of i) {
        const c = l.uri.toString(),
          u = r.get(c);
        (!u || (l.metadata?.createdAt ?? 1 / 0) < (u.metadata?.createdAt ?? 1 / 0)) && r.set(c, l);
      }
      const o = [...r.values()].map(async l => {
          const c = l.uri,
            d = this.diffChangeSourceRegistry.getBaselineTextLines(l.id)?.join(`
`) ?? "",
            h = this.composerDataService.getHandleIfLoaded(t.composerId),
            g = (h ? this.composerDataService.getComposerData(h) : void 0)?.originalFileStates[c.toString()]?.isNewlyCreated ?? !1,
            _ = await this.composerUtilsService.getFileLinesContent({
              uri: c,
              composerId: t.composerId
            });
          if (!_) return null;
          const b = _.join(`
`);
          if (d === b) return null;
          const y = XO.generateScheme(d);
          let S = "modified";
          return g && d.length === 0 && (S = "added"), new Mme({
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: S === "added" ? void 0 : c.with({
              scheme: y
            }),
            modifiedUri: c,
            goToFileUri: void 0,
            contextKeys: void 0,
            status: S,
            originalContents: S === "added" ? void 0 : d,
            modifiedContents: b
          });
        }),
        a = await Promise.all(o);
      if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      for (const l of a) l && n.push(l);
      return {
        resources: n
      };
    }
    async getResources_DiffWithMain(t) {
      {
        var e = [];
        try {
          const r = ojn(e, fA("DiffWithMain")),
            s = this.bugbotResultsService?.getSnapshot(),
            o = s?.sourceKind,
            a = s?.composerId,
            l = s?.sourceKind === "workingTree" && typeof s.baseRef == "string" && s.baseRef.length > 0 ? s.baseRef : void 0,
            c = t.baseRef ?? l;
          if (o === "pendingDiffs" || o === "allAgentChanges") try {
            if (!this.workspaceContextService.getWorkspace().folders[0]?.uri) return {
              resources: []
            };
            const g = a && a.length > 0 ? a : t.composerId,
              {
                resources: _,
                contentsOmitted: b
              } = await this.getResources_AllAgentChanges({
                composerId: g,
                mode: i_.All,
                paths: t.paths,
                signal: t.signal
              });
            if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
            return {
              resources: t.paths ? this.sortItemsByBugOrder(_) : _,
              contentsOmitted: b
            };
          } catch {
            return {
              resources: []
            };
          }
          const d = this.workspaceContextService.getWorkspace().folders,
            h = this.experimentService.checkFeatureGate("review_changes_fast_multi_diff", {
              disableExposureLog: !1
            });
          return {
            resources: await this.collectWorkspaceMultiDiffItems(d, (f, g) => {
              const _ = {
                workspaceFolderIdx: f,
                workspaceUri: g,
                filterRelativePaths: t.paths,
                signal: t.signal,
                baseRef: c
              };
              return h ? this.getMultiDiffItemsForWorkspaceFast(_) : this.getMultiDiffItemsForWorkspace(_);
            })
          };
        } catch (r) {
          var n = r,
            i = !0;
        } finally {
          ajn(e, n, i);
        }
      }
    }
    async findWorkspaceFolderForRepo(t, e) {
      const n = `${t}/${e}`.toLowerCase();
      if (this.repoWorkspaceFolderCache.has(n)) return this.repoWorkspaceFolderCache.get(n);
      const i = this.workspaceContextService.getWorkspace().folders;
      for (const r of i) try {
        const s = r.uri.scheme === "vscode-remote" ? r.uri.path : r.uri.fsPath,
          a = (await this.gitContextService.executeGitCommand(s, ["config", "--get", "remote.origin.url"]).catch(() => "")).toLowerCase().trim().replace(/\.git$/, "").replace(/^[^@]+@github\.com:/, "github.com/").replace(/^https?:\/\//, "").replace(/^www\./, ""),
          l = `github.com/${t}/${e}`.toLowerCase();
        if (a.includes(l)) {
          const c = {
            gitRoot: s,
            workspaceFolderUri: r.uri
          };
          return this.repoWorkspaceFolderCache.set(n, c), c;
        }
      } catch {
        continue;
      }
      this.repoWorkspaceFolderCache.set(n, void 0);
    }
    async getResources_PR(t) {
      const e = performance.now();
      console.debug("[PR Diff API] ========== Starting GitHub API-based PR diff fetch ==========");
      const n = performance.now(),
        {
          files: i,
          baseSha: r,
          headSha: s
        } = await this.githubPRService.getPullRequestFiles(t.prUrl),
        o = performance.now() - n;
      if (i.length === 0) return console.debug("[PR Diff API] No files found in PR"), {
        resources: []
      };
      console.debug(`[PR Diff API] GitHub API fetch complete: ${o.toFixed(0)}ms (base: ${r.slice(0, 7)}, head: ${s.slice(0, 7)})`);
      const a = QWc(t.prUrl),
        c = (a ? await this.findWorkspaceFolderForRepo(a.owner, a.repo) : void 0)?.workspaceFolderUri,
        u = performance.now(),
        d = [],
        h = new YWc();
      for (const g of i) {
        const _ = g.originalContents,
          b = g.modifiedContents,
          y = g.filename.replace(/\\/g, "/"),
          S = y.replace(/^\.\/+/, "").replace(/^\/+/, ""),
          k = S.length > 0 ? S : y.replace(/^\/+/, ""),
          w = `/${k}`,
          T = XO.generateScheme(_ ?? ""),
          I = XO.generateScheme(b ?? ""),
          A = _ !== void 0 ? st.from({
            scheme: T,
            path: w
          }) : void 0,
          P = b !== void 0 ? st.from({
            scheme: I,
            path: w
          }) : void 0;
        if (A === void 0 && P === void 0) continue;
        let M;
        g.status !== "deleted" && c && (M = st.joinPath(c, k));
        const N = g.additions !== void 0 && g.deletions !== void 0 ? kIb({
          added: g.additions,
          removed: g.deletions,
          beforeFileContents: _,
          afterFileContents: b
        }) : void 0;
        d.push(new Mme({
          instantiationService: this.instantiationService,
          composerTextModelService: this.composerTextModelService,
          originalUri: A,
          modifiedUri: P,
          goToFileUri: M,
          contextKeys: void 0,
          status: g.status,
          originalContents: _,
          modifiedContents: b,
          ...(N?.skipLineCounts ? {
            linesAdded: N.linesAdded,
            linesRemoved: N.linesRemoved,
            skipLineCounts: !0
          } : {})
        })), await h.afterItem(t.signal);
      }
      const p = performance.now() - u,
        f = performance.now() - e;
      return console.debug(`[PR Diff API] Processing: ${p.toFixed(0)}ms`), console.debug(`[PR Diff API] ========== TOTAL: ${f.toFixed(0)}ms for ${d.length} file${d.length === 1 ? "" : "s"} ==========`), {
        resources: d
      };
    }
    getPendingCount(t) {
      const e = this.composerDataService.getHandleIfLoaded(t);
      return !e || e.data.createdFromBackgroundAgent?.bcId ? 0 : this.composerCodeBlockService.getRecentDiffDescriptors(e).filter(i => i.changes && i.changes.length > 0).length;
    }
    getBugFileOrder() {
      const t = this.bugbotResultsService?.getSnapshot(),
        e = [],
        n = new Set();
      for (const i of t?.bugs ?? []) {
        const r = ZFe(this.workspaceContextService, typeof i.locations?.[0]?.file == "string" ? i.locations?.[0]?.file : void 0);
        r && !n.has(r) && (n.add(r), e.push(r));
      }
      return e;
    }
    sortItemsByBugOrder(t) {
      const e = this.getBugFileOrder();
      if (e.length === 0) return t;
      const n = new Map();
      for (let i = 0; i < e.length; i++) n.set(e[i], i);
      return t.sort((i, r) => {
        const s = NTt(this.workspaceContextService, i.goToFileUri || i.modifiedUri || i.originalUri),
          o = NTt(this.workspaceContextService, r.goToFileUri || r.modifiedUri || r.originalUri),
          a = s !== void 0 && n.has(s) ? n.get(s) : Number.MAX_SAFE_INTEGER,
          l = o !== void 0 && n.has(o) ? n.get(o) : Number.MAX_SAFE_INTEGER;
        return a - l;
      }), t;
    }
    async getInitialMode(t) {
      const e = this._preferredInitialModeByComposer.get(t);
      if (e !== void 0) return e;
      const n = this.composerDataService.getHandleIfLoaded(t);
      return !n || n.data.createdFromBackgroundAgent?.bcId ? i_.All : this.composerCodeBlockService.getAllPendingDiffDescriptors(n).filter(s => s.changes && s.changes.length > 0).length > 0 ? i_.Pending : i_.All;
    }
    setPreferredInitialMode(t, e) {
      if (e === void 0) {
        this._preferredInitialModeByComposer.delete(t);
        return;
      }
      this._preferredInitialModeByComposer.set(t, e);
    }
    async getMultiDiffItemsForWorkspace(t) {
      const e = [];
      try {
        const n = t.workspaceUri.scheme === "vscode-remote" ? t.workspaceUri.path : t.workspaceUri.fsPath,
          i = await this.gitContextService.getGitRoot(n),
          r = i ? CIb(i, t.workspaceUri) : t.workspaceUri,
          s = (() => {
            const p = t.filterRelativePaths;
            if (!p || p.length === 0) return;
            const f = p.map(g => g.replace(/\\/g, "/").replace(/^\//, ""));
            return new Set(f);
          })(),
          o = new N$e({
            cwd: n,
            baseRef: t.baseRef ?? "",
            ref: "",
            mergeBase: t.baseRef !== "HEAD" && !!t.baseRef,
            maxUntrackedFiles: 20,
            submoduleRecurseDepth: 1,
            outputFormat: Xii.DIFFS_WITH_BEFORE_AND_AFTER
          }),
          a = fA("GetDiffRequest");
        let l;
        try {
          l = await this.gitContextService.getDiff(o);
        } catch (p) {
          throw a.setError(p instanceof Error ? p : String(p)), p;
        } finally {
          a.end();
        }
        if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        if (!l) return {
          items: [],
          disposables: e
        };
        const c = [],
          u = async (p, f) => {
            var g = [];
            try {
              const y = ojn(g, fA("ReviewChangesService.getMultiDiffItemsForWorkspace.toItems")),
                S = new YWc();
              for (const k of f) {
                const w = k.from ?? "",
                  T = k.to ?? "",
                  I = k.beforeFileContents ?? void 0,
                  A = k.afterFileContents ?? void 0;
                let P = "modified";
                w === "/dev/null" && T !== "/dev/null" ? P = "added" : T === "/dev/null" && w !== "/dev/null" ? P = "deleted" : w !== T && (P = "renamed");
                const M = H => {
                  const W = p ? `${p}/${H}` : H;
                  return st.joinPath(r, W);
                };
                if (s) {
                  const W = (P === "deleted" ? p ? `${p}/${w}` : w : p ? `${p}/${T}` : T).replace(/\\/g, "/").replace(/^\//, "");
                  if (!s.has(W)) continue;
                }
                let N, O, U;
                if (P === "added") O = M(T), U = O;else if (P === "deleted") {
                  if (I !== void 0) {
                    const H = XO.generateScheme(I);
                    N = M(w).with({
                      scheme: H
                    }), U = M(w);
                  }
                } else {
                  if (I !== void 0) {
                    const H = XO.generateScheme(I);
                    N = M(w).with({
                      scheme: H
                    });
                  }
                  O = M(T), U = O;
                }
                if (!N && !O) continue;
                const j = kIb(k),
                  $ = new Mme({
                    instantiationService: this.instantiationService,
                    composerTextModelService: this.composerTextModelService,
                    originalUri: N,
                    modifiedUri: O,
                    goToFileUri: U,
                    contextKeys: void 0,
                    status: P,
                    originalContents: I,
                    modifiedContents: A,
                    ...(j.skipLineCounts ? {
                      linesAdded: j.linesAdded,
                      linesRemoved: j.linesRemoved,
                      skipLineCounts: !0
                    } : {}),
                    skipInlineDiffSync: !0
                  });
                c.push($), await S.afterItem(t.signal);
              }
            } catch (y) {
              var _ = y,
                b = !0;
            } finally {
              ajn(g, _, b);
            }
          },
          d = l.diff?.diffs ?? [];
        await u(void 0, d);
        for (const p of l.submoduleDiffs ?? []) {
          const f = p.diff?.diffs ?? [];
          await u(p.relativePath, f);
        }
        return {
          items: s ? this.sortItemsByBugOrder(c) : c,
          disposables: e
        };
      } catch (n) {
        if (XWc(n)) throw n;
        return {
          items: [],
          disposables: e
        };
      }
    }
    async getMultiDiffItemsForWorkspaceFast(t) {
      const e = [];
      try {
        const n = t.workspaceUri.scheme === "vscode-remote" ? t.workspaceUri.path : t.workspaceUri.fsPath,
          i = await this.gitContextService.getGitRoot(n),
          r = i ? CIb(i, t.workspaceUri) : t.workspaceUri,
          o = await (await this.everythingProviderService.waitForCommandEverythingProvider(1500, cxn.ComputeChangedFiles)).runCommand(cxn.ComputeChangedFiles, {
            workspaceFolderIdx: t.workspaceFolderIdx,
            source: t.baseRef && t.baseRef.length > 0 ? {
              kind: "workingTree",
              baseRef: t.baseRef
            } : {
              kind: "workingTree"
            },
            includes: {
              submodules: !1,
              untracked: !0,
              filterPaths: t.filterRelativePaths
            },
            repoRoot: n
          });
        if (t.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        if (!o) return {
          items: [],
          disposables: e
        };
        const a = [],
          l = async u => {
            var d = [];
            try {
              const f = ojn(d, fA("ReviewChangesService.getMultiDiffItemsForWorkspaceFast.toItems")),
                g = new YWc();
              for (const _ of u) {
                const b = _.from,
                  y = _.to,
                  S = _.beforeFileContents,
                  k = _.afterFileContents;
                let w = "modified";
                b === "/dev/null" && y !== "/dev/null" ? w = "added" : y === "/dev/null" && b !== "/dev/null" ? w = "deleted" : b !== y && (w = "renamed");
                const T = N => st.joinPath(r, N);
                let I, A, P;
                if (w === "added") A = T(y), P = A;else if (w === "deleted") {
                  if (S !== void 0) {
                    const N = XO.generateScheme(S);
                    I = T(b).with({
                      scheme: N
                    }), P = T(b);
                  }
                } else {
                  if (S !== void 0) {
                    const N = XO.generateScheme(S);
                    I = T(b).with({
                      scheme: N
                    });
                  }
                  A = T(y), P = A;
                }
                if (!I && !A) continue;
                const M = new Mme({
                  instantiationService: this.instantiationService,
                  composerTextModelService: this.composerTextModelService,
                  originalUri: I,
                  modifiedUri: A,
                  goToFileUri: P,
                  contextKeys: void 0,
                  status: w,
                  originalContents: S,
                  modifiedContents: k,
                  skipInlineDiffSync: !0
                });
                a.push(M), await g.afterItem(t.signal);
              }
            } catch (f) {
              var h = f,
                p = !0;
            } finally {
              ajn(d, h, p);
            }
          };
        return "error" in o ? {
          items: [],
          disposables: e
        } : (await l(o.changedFiles), {
          items: t.filterRelativePaths ? this.sortItemsByBugOrder(a) : a,
          disposables: e
        });
      } catch (n) {
        if (XWc(n)) throw n;
        return {
          items: [],
          disposables: e
        };
      }
    }
    async getMultiDiffItemsForGit(t) {
      const e = this.workspaceContextService.getWorkspace().folders;
      if (e.length === 0) return {
        items: []
      };
      const n = this.experimentService.checkFeatureGate("review_changes_fast_multi_diff", {
        disableExposureLog: !1
      });
      return {
        items: await this.collectWorkspaceMultiDiffItems(e, (r, s) => {
          const o = {
            workspaceFolderIdx: r,
            workspaceUri: s,
            signal: t.signal,
            baseRef: t.mode === "diffWithMain" ? t.baseRef : "HEAD"
          };
          return n ? this.getMultiDiffItemsForWorkspaceFast(o) : this.getMultiDiffItemsForWorkspace(o);
        })
      };
    }
    async collectWorkspaceMultiDiffItems(t, e) {
      let n = !1;
      const i = await Promise.all(t.map(async (r, s) => {
        try {
          return await e(s, r.uri);
        } catch (o) {
          if (XWc(o)) return n = !0, {
            items: []
          };
          throw o;
        }
      }));
      if (n) throw new DOMException("Operation was aborted", "AbortError");
      return i.flatMap(r => r.items);
    }
    async writePullRequestToDisk(t) {
      const e = performance.now(),
        {
          prNumber: n,
          prUrl: i,
          title: r,
          description: s,
          headRef: o,
          baseRef: a,
          requestId: l
        } = t;
      await this.gitContextService.waitForGitContextProvider();
      const c = this.workspaceContextService.getWorkspace();
      if (!(!c.folders || c.folders.length === 0)) try {
        const [u, d] = await Promise.all([this.getResources_PR({
            mode: i_.PR,
            prUrl: i,
            headRef: o,
            baseRef: a
          }), this.githubPRService.getAllPRComments(i)]),
          {
            resources: h
          } = u;
        if (h.length === 0) {
          this.structuredLogService.info("code_review", "writePullRequestToDisk: no resources found", {
            prNumber: n,
            requestId: l
          });
          return;
        }
        const p = d.threads.map(T => ({
            id: T.id,
            path: T.path,
            line: T.line,
            startLine: T.startLine,
            diffSide: T.diffSide,
            isResolved: T.isResolved,
            isOutdated: T.isOutdated,
            comments: T.comments.map(I => ({
              id: I.id,
              body: BeI(I.body),
              authorLogin: I.authorLogin,
              createdAt: I.createdAt,
              updatedAt: I.updatedAt
            }))
          })),
          f = await SX(c, this.pathService),
          g = Kml(f),
          _ = st.joinPath(g, `pr-${n}`),
          b = QWc(i);
        if (!b) {
          this.structuredLogService.error("code_review", "writePullRequestToDisk: could not parse PR URL", void 0, {
            prNumber: n,
            requestId: l
          });
          return;
        }
        const {
            owner: y,
            repo: S
          } = b,
          k = await UeI(this.fileService, this.composerUtilsService, {
            prNumber: n,
            prUrl: i,
            owner: y,
            repo: S,
            title: r,
            description: s,
            headRef: o,
            baseRef: a,
            resources: h,
            prDir: _,
            commentThreads: p
          }),
          w = (performance.now() - e).toFixed(0);
        return this.structuredLogService.info("code_review", "writePullRequestToDisk: success", {
          prNumber: n,
          requestId: l,
          durationMs: w,
          fileCount: h.length,
          commentThreadCount: p.length
        }), k;
      } catch {
        return;
      }
    }
    async ensurePullRequestWritten(t) {
      const e = performance.now(),
        n = t.prUrl,
        i = t.requestId,
        r = QWc(n),
        s = t.prNumber ?? r?.number;
      if (s === void 0 || Number.isNaN(s)) {
        this.structuredLogService.error("code_review", "ensurePullRequestWritten: could not parse PR number from URL", void 0, {
          requestId: i
        });
        return;
      }
      let o;
      if (!t.force) try {
        const d = this.workspaceContextService.getWorkspace(),
          h = await LIf(d, this.pathService),
          p = st.joinPath(h, `pr-${s}`);
        o = p.fsPath;
        const f = st.joinPath(p, "summary.json");
        if (await this.fileService.exists(f)) {
          const _ = (performance.now() - e).toFixed(0);
          return this.structuredLogService.info("code_review", "ensurePullRequestWritten (found summary)", {
            prNumber: s,
            durationMs: _,
            requestId: i
          }), o;
        }
      } catch (d) {
        this.structuredLogService.error("code_review", "ensurePullRequestWritten: summary existence check failed", d instanceof Error ? d : void 0, {
          prNumber: s,
          requestId: i
        });
      }
      const a = this.prWritePromises.get(n);
      if (a) {
        const d = await a,
          h = (performance.now() - e).toFixed(0);
        return this.structuredLogService.info("code_review", "ensurePullRequestWritten (await existing)", {
          prNumber: s,
          durationMs: h,
          requestId: i
        }), d;
      }
      const l = (async () => {
        try {
          return await this.writePullRequestToDisk({
            prNumber: s,
            prUrl: n,
            title: t.title,
            description: t.description ?? t.descriptionRaw,
            headRef: t.headRef,
            baseRef: t.baseRef,
            requestId: i
          });
        } catch (d) {
          this.structuredLogService.error("code_review", "Failed to write PR to disk", d instanceof Error ? d : void 0, {
            prNumber: s,
            requestId: i
          });
          return;
        } finally {
          this.prWritePromises.delete(n);
        }
      })();
      this.prWritePromises.set(n, l);
      const c = await l,
        u = (performance.now() - e).toFixed(0);
      return this.structuredLogService.info("code_review", "ensurePullRequestWritten (fresh)", {
        prNumber: s,
        durationMs: u,
        requestId: i
      }), c;
    }
    disposeModels(t) {}
    async acquireOpenEditorLock() {
      await this._openEditorLock.acquire();
      const t = On(() => this._openEditorLock.release());
      return {
        [Symbol.dispose]() {
          t.dispose();
        }
      };
    }
    getParentComposerId(t) {
      const e = this.composerDataService.getHandleIfLoaded(t),
        n = e ? this.composerDataService.getComposerData(e) : void 0;
      return n?.isBestOfNSubcomposer && n?.subagentInfo?.parentComposerId ? n.subagentInfo.parentComposerId : t;
    }
    async openOrUpdateReviewChangesEditor(t, e) {
      var n = [];
      try {
        if (e && "fromPr" in e && e.fromPr?.url) {
          await this.openerService.open(e.fromPr.url);
          return;
        }
        const d = e,
          h = this.editorGroupsService.mainPart.getGroups(1),
          p = hSt(h),
          f = this.composerDataService.resolveComposerIdToSelected(t ?? this.composerDataService.selectedComposerId);
        if (!f) return;
        const g = this.getParentComposerId(f),
          _ = this._openEditorCallCounter++,
          b = d?.fromBackgroundAgent?.bcId;
        let y = [],
          S = [],
          k = !1;
        if (!d?.fromBugbot) {
          const [P, M] = await Promise.all([this.getResources({
            composerId: f,
            mode: i_.All,
            bcId: b
          }), this.getResources({
            composerId: f,
            mode: i_.Pending,
            bcId: b
          })]);
          y = P.resources, S = M.resources, k = P.contentsOmitted === !0;
        }
        this._latestOpenEditorCallId = Math.max(_, this._latestOpenEditorCallId);
        const w = ojn(n, await this.acquireOpenEditorLock());
        if (this._latestOpenEditorCallId !== _) return;
        if (!d?.fromBugbot) {
          const P = S.length > 0 ? i_.Pending : i_.All;
          this.setPreferredInitialMode(f, P);
        }
        if (!d?.fromBugbot && y.length === 0 && S.length === 0) {
          if (k) {
            this.notificationService.notify({
              message: lAs,
              severity: ii.Warning
            });
            return;
          }
          this.notificationService.notify({
            message: "No changes to review",
            severity: ii.Info
          });
          return;
        }
        const T = this.composerUtilsService.getBestOfNGroupId(f);
        this.telemService.recordCppSessionEvent({
          case: "reviewChangesOpenedEvent",
          event: new YGo({
            composerId: f,
            bestOfNGroupId: T
          })
        }), t && t !== f && this.composerDataService.setLastFocusedComposerId(f);
        let I, A;
        for (const P of this.editorGroupsService.groups) {
          for (const M of P.editors) if (M instanceof ZV) {
            if (!mAs(M.options, d)) {
              zJ(this.logService, "openOrUpdateReviewChangesEditor.skipMismatchedTab", {
                existingFromBugbot: M.options?.fromBugbot === !0,
                nextFromBugbot: d?.fromBugbot === !0,
                existingGitMode: M.options?.gitMode,
                existingComposerId: M.composerId,
                nextComposerId: f,
                existingName: M.getName()
              });
              continue;
            }
            I = M, A = P;
            break;
          }
          if (I) break;
        }
        if (I && A) {
          var i = [];
          try {
            const P = ojn(i, fA("OpenExistingEditor")),
              M = p ?? A;
            this._onDidRequestUpdate.fire({
              composerId: f,
              parentComposerId: g,
              options: e
            }), await M.openEditor(I, {
              pinned: !0,
              revealIfOpened: !0
            }), M.id !== A.id && (await A.closeEditor(I, {
              preserveFocus: !0
            }));
          } catch (P) {
            var r = P,
              s = !0;
          } finally {
            ajn(i, r, s);
          }
        } else {
          var o = [];
          try {
            const P = ojn(o, fA("CreateNewEditor")),
              M = this.instantiationService.createInstance(ZV, f, g, e);
            await this.editorService.openEditor(M, {
              pinned: !0,
              forceReload: !0
            }, p ?? hB);
          } catch (P) {
            var a = P,
              l = !0;
          } finally {
            ajn(o, a, l);
          }
        }
        this.composerViewsService.markReviewChangesOpenedForSelectedComposer();
      } catch (d) {
        var c = d,
          u = !0;
      } finally {
        ajn(n, c, u);
      }
    }
    dispose() {
      super.dispose();
    }
  }