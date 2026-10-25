Sj = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L) {
      super(), this.composerUtilsService = e, this.composerCodeBlockService = t, this.composerCodeBlockDiffStorageService = n, this.composerTextModelService = i, this.instantiationService = r, this.composerDataService = s, this.workspaceContextService = o, this.gitContextService = a, this.editorService = c, this.editorGroupsService = l, this.bugbotResultsService = u, this.storageService = h, this.notificationService = p, this.openerService = g, this.everythingProviderService = f, this.experimentService = v, this.backgroundComposerEventService = b, this.telemService = y, this.pathService = w, this.fileService = E, this.githubPRService = x, this.diffChangeSourceRegistry = A, this.environmentService = M, this.structuredLogService = D, this.logService = L, this._preferredInitialModeByComposer = new Map(), this._onDidRequestUpdate = this._register(new be()), this.onDidRequestUpdate = this._onDidRequestUpdate.event, this.prWritePromises = new Map(), this.repoWorkspaceFolderCache = new Map(), this._openEditorCallCounter = 0, this._latestOpenEditorCallId = 0, this._openEditorLock = new pYi(), this._selectedPrObservable = Qo("reviewChanges.selectedPr", void 0), this.selectedPr = this._selectedPrObservable, this.diffViewModePreference = this._register(Rh(this.storageService, "agentLayoutDiffViewMode")), this.effectiveDiffViewMode = Os(this, O => {
        const F = this.diffViewModePreference.read(O);
        return F === vY.Default ? vY.Split : F;
      }), this.effectiveDiffViewMode.recomputeInitiallyAndOnChange(this._store, () => {});
    }
    get composerViewsService() {
      return this.instantiationService.invokeFunction(e => e.get(v_));
    }
    getResourceKey(e, t) {
      return `${e.originalUri?.toString() || "null"}_${e.modifiedUri?.toString() || "null"}_${t}`;
    }
    setDiffViewMode(e) {
      this.diffViewModePreference.set(e, void 0);
    }
    setSelectedPr(e) {
      this._selectedPrCurrent = e, this._selectedPrObservable.set(e, void 0);
    }
    getSelectedPr() {
      return this._selectedPrCurrent;
    }
    async getResources(e) {
      const t = () => {
        if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      };
      t();
      let n;
      switch (e.mode) {
        case Fg.All:
          n = await this.getResources_AllAgentChanges(e);
          break;
        case Fg.Pending:
          n = await this.getResources_PendingAgentChanges(e);
          break;
        case Fg.DiffWithMain:
          n = await this.getResources_DiffWithMain(e);
          break;
        case Fg.PR:
          n = await this.getResources_PR(e);
          break;
        default:
          return {
            resources: []
          };
      }
      return t(), n;
    }
    normalizeBackgroundComposerRelativePath(e) {
      if (e === "/dev/null") return e;
      let t = e.replace(/\\/g, "/");
      return t.startsWith("file:///workspace/") ? t = t.slice(18) : t.startsWith("/workspace/") ? t = t.slice(11) : t.startsWith("workspace/") && (t = t.slice(10)), t.replace(/^\.\/+/, "").replace(/^\/+/, "");
    }
    buildBackgroundComposerDiffPath(e, t) {
      if (t === "/dev/null") return t;
      const n = this.normalizeBackgroundComposerRelativePath(t);
      return e ? su.join(e, n) : n;
    }
    normalizePathForFilter(e) {
      return e.replace(/\\/g, "/").replace(/^\.\/+/, "").replace(/^\/+/, "");
    }
    createPathFilterSet(e) {
      if (!(!e || e.length === 0)) return new Set(e.map(t => this.normalizePathForFilter(t)));
    }
    buildSnapshotDiffResource(e) {
      const {
        fromRaw: t,
        toRaw: n,
        fromPath: i,
        toPath: r,
        originalContents: s,
        modifiedContents: o,
        resolveFileUri: a,
        filterSet: c,
        linesAdded: l,
        linesRemoved: u,
        skipLineCounts: h
      } = e;
      let p = "modified";
      t === "/dev/null" && n !== "/dev/null" ? p = "added" : n === "/dev/null" && t !== "/dev/null" ? p = "deleted" : i !== r && (p = "renamed");
      const g = p === "deleted" ? i : r;
      if (c && g !== "/dev/null") {
        if (p === "renamed") {
          const w = this.normalizePathForFilter(i),
            E = this.normalizePathForFilter(r);
          if (!c.has(w) && !c.has(E)) return;
        } else if (!c.has(this.normalizePathForFilter(g))) return;
      }
      const f = p === "deleted" ? i : r;
      if (!f || f === "/dev/null") return;
      const v = a(f);
      let b, y;
      if (p === "added" ? o !== void 0 && (y = v.with({
        scheme: dP.generateScheme(o)
      })) : p === "deleted" ? s !== void 0 && (b = v.with({
        scheme: dP.generateScheme(s)
      })) : (s !== void 0 && i !== "/dev/null" && (b = a(i).with({
        scheme: dP.generateScheme(s)
      })), o !== void 0 && (y = v.with({
        scheme: dP.generateScheme(o)
      }))), !(!b && !y)) return new fne({
        instantiationService: this.instantiationService,
        composerTextModelService: this.composerTextModelService,
        originalUri: b,
        modifiedUri: y,
        goToFileUri: v,
        contextKeys: void 0,
        status: p,
        originalContents: s,
        modifiedContents: o,
        ...(l !== void 0 ? {
          linesAdded: l
        } : {}),
        ...(u !== void 0 ? {
          linesRemoved: u
        } : {}),
        ...(h !== void 0 ? {
          skipLineCounts: h
        } : {}),
        skipInlineDiffSync: !0,
        renamedFromPath: p === "renamed" ? i : void 0
      });
    }
    async requestBackgroundComposerOptimizedDiffDetails(e) {
      const t = zn(),
        n = e.timeoutMs ?? 15e3;
      return new Promise(i => {
        let r = !1,
          s;
        const o = this.backgroundComposerEventService.onDidResolveOptimizedDiffDetails(a => {
          if (!(a.requestId !== t || a.bcId !== e.bcId) && !r) {
            if (r = !0, o.dispose(), s !== void 0 && clearTimeout(s), a.error) {
              console.warn("[ReviewChangesService] Background composer optimized diff event bridge returned an error.", {
                bcId: e.bcId,
                requestId: t,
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
            bcId: e.bcId,
            requestId: t,
            timeoutMs: n
          }), i(void 0));
        }, n), this.backgroundComposerEventService.fireDidRequestOptimizedDiffDetails({
          requestId: t,
          bcId: e.bcId,
          forceRefresh: e.forceRefresh
        });
      });
    }
    async getBackgroundComposerOptimizedDiff(e) {
      const t = await this.requestBackgroundComposerOptimizedDiffDetails({
        bcId: e,
        forceRefresh: !1
      });
      return t?.detailedDiff ? t.detailedDiff : (await this.requestBackgroundComposerOptimizedDiffDetails({
        bcId: e,
        forceRefresh: !0
      }))?.detailedDiff;
    }
    async getResources_AllAgentChangesFromBackgroundComposerDiff(e) {
      if (!e.bcId) return {
        resources: []
      };
      const t = await this.getBackgroundComposerOptimizedDiff(e.bcId);
      if (!t) return {
        resources: []
      };
      if (num(t)) return {
        resources: [],
        contentsOmitted: !0
      };
      const n = this.createPathFilterSet(e.paths),
        i = [],
        r = (s, o) => {
          for (const a of o) {
            const c = a.from ?? "",
              l = a.to ?? "",
              u = this.buildBackgroundComposerDiffPath(s, c),
              h = this.buildBackgroundComposerDiffPath(s, l),
              p = a.beforeFileContents ?? void 0,
              g = a.afterFileContents ?? void 0,
              f = this.buildSnapshotDiffResource({
                fromRaw: c,
                toRaw: l,
                fromPath: u,
                toPath: h,
                originalContents: p,
                modifiedContents: g,
                resolveFileUri: v => this.workspaceContextService.resolveRelativePath(v),
                filterSet: n,
                linesAdded: a.added,
                linesRemoved: a.removed,
                skipLineCounts: !0
              });
            f && i.push(f);
          }
        };
      r(void 0, t.diff?.diffs ?? []);
      for (const s of t.submoduleDiffs ?? []) {
        const o = this.normalizeBackgroundComposerRelativePath(s.relativePath);
        r(o, s.diff?.diffs ?? []);
      }
      return {
        resources: i
      };
    }
    async getResources_AllAgentChangesFromConversationState(e) {
      const t = new AN(this.storageService, e.composerId),
        n = Vh(),
        i = this.composerDataService.getHandleIfLoaded(e.composerId),
        r = i ? this.composerDataService.getComposerData(i) : void 0;
      if (!r) return {
        resources: []
      };
      const s = r.conversationState.fileStatesV2,
        o = Loe(this.pathService.userHome({
          preferLocal: !0
        })),
        a = new TextDecoder(),
        c = async (f, v) => {
          if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
          const b = rN(await this.pathService.fileURI(f), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme);
          if (jq(b, o) || x6n(b, this.workspaceContextService) || Jtt(b.toString())) return null;
          const y = v.content,
            w = v.initialContent,
            [E, x] = await Promise.all([y !== void 0 ? t.getBlob(n, y) : Promise.resolve(void 0), w !== void 0 ? t.getBlob(n, w) : Promise.resolve(void 0)]),
            A = E !== void 0 ? a.decode(E) : void 0,
            M = x !== void 0 ? a.decode(x) : void 0;
          let D = A;
          const [L, O] = await Promise.all([this.composerUtilsService.getFileContents({
            uri: b,
            composerId: e.composerId
          }).catch(() => null), this.fileService.exists(b).catch(() => !1)]);
          L === null ? D = O ? A : void 0 : D = L;
          const F = D !== void 0 ? MFt(D, `
`) : void 0,
            H = M !== void 0 ? MFt(M, `
`) : void 0;
          if (F === H) return null;
          let B = "modified";
          return M === void 0 && D !== void 0 ? B = "added" : M !== void 0 && D === void 0 && (B = "deleted"), {
            fileUri: b,
            status: B,
            originalContents: M,
            modifiedContents: D
          };
        },
        l = new pA(wUS),
        u = await Promise.all(Object.entries(s).map(([f, v]) => l.queue(() => c(f, v)))),
        h = 1e3;
      let p = Dk.create(!1);
      const g = [];
      for (const f of u) {
        if (!f) continue;
        if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        const {
            fileUri: v,
            status: b,
            originalContents: y,
            modifiedContents: w
          } = f,
          E = y !== void 0 ? v.with({
            scheme: dP.generateScheme(y)
          }) : void 0,
          x = w !== void 0 ? v.with({
            scheme: dP.generateScheme(w)
          }) : void 0;
        g.push(new fne({
          instantiationService: this.instantiationService,
          composerTextModelService: this.composerTextModelService,
          originalUri: E,
          modifiedUri: x,
          goToFileUri: v,
          contextKeys: void 0,
          status: b,
          originalContents: y,
          modifiedContents: w
        })), p.elapsed() > h && (await new Promise(A => Gre(A)), p = Dk.create(!1));
      }
      if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      return {
        resources: g
      };
    }
    async getResources_AllAgentChangesFromWorktreeGitDiff(e, t) {
      try {
        const n = rN(await this.pathService.fileURI(t), this.environmentService.remoteAuthority, this.pathService.defaultUriScheme),
          i = new rDe({
            cwd: t,
            baseRef: "HEAD",
            ref: "",
            mergeBase: !1,
            maxUntrackedFiles: 20,
            submoduleRecurseDepth: 0,
            outputFormat: Pwn.DIFFS_WITH_BEFORE_AND_AFTER
          }),
          r = await this.gitContextService.getDiff(i);
        if (!r || !r.diff) return {
          resources: []
        };
        const s = [];
        for (const o of r.diff.diffs) {
          const a = o.from ?? "",
            c = o.to ?? "",
            l = o.beforeFileContents ?? void 0,
            u = o.afterFileContents ?? void 0,
            h = this.buildSnapshotDiffResource({
              fromRaw: a,
              toRaw: c,
              fromPath: a,
              toPath: c,
              originalContents: l,
              modifiedContents: u,
              resolveFileUri: p => Ae.joinPath(n, p)
            });
          h && s.push(h);
        }
        return {
          resources: s
        };
      } catch (n) {
        return console.warn("[ReviewChangesService] Error computing worktree git diff, returning empty resources. worktreePath:", t, n), {
          resources: []
        };
      }
    }
    async getResources_AllAgentChanges(e) {
      const t = this.composerDataService.getHandleIfLoaded(e.composerId),
        n = t ? this.composerDataService.getComposerData(t) : void 0;
      if (!n) return {
        resources: []
      };
      const i = n.applied === !0 && !n.gitWorktree,
        r = e.bcId ?? n.createdFromBackgroundAgent?.bcId;
      if (r) return this.getResources_AllAgentChangesFromBackgroundComposerDiff({
        ...e,
        bcId: r
      });
      if (i) {
        const p = n.appliedDiffs;
        if (p && p.length > 0) {
          const f = [];
          for (const v of p) {
            const b = v.originalContent ?? "",
              y = v.newContent ?? "";
            let w = "modified";
            b.length === 0 && y.length > 0 ? w = "added" : b.length > 0 && y.length === 0 && (w = "deleted");
            const E = w === "added" ? void 0 : v.workspaceUri.with({
                scheme: dP.generateScheme(b)
              }),
              x = w === "deleted" ? void 0 : v.workspaceUri.with({
                scheme: dP.generateScheme(y)
              });
            !E && !x || f.push(new fne({
              instantiationService: this.instantiationService,
              composerTextModelService: this.composerTextModelService,
              originalUri: E,
              modifiedUri: x,
              goToFileUri: w === "deleted" ? void 0 : v.workspaceUri,
              contextKeys: void 0,
              status: w,
              originalContents: b,
              modifiedContents: y,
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
            signal: e.signal
          })).items
        };
      }
      if (n.isNAL === !0) return this.getResources_AllAgentChangesFromConversationState(e);
      if (n.gitWorktree?.worktreePath) return this.getResources_AllAgentChangesFromWorktreeGitDiff(e, n.gitWorktree.worktreePath);
      const s = Loe(this.pathService.userHome({
          preferLocal: !0
        })),
        o = Object.keys(n.codeBlockData).filter(p => {
          const g = n.codeBlockData[p];
          if (!g || Object.keys(g).length === 0) return !1;
          try {
            const f = Ae.parse(p);
            return !(x6n(f, this.workspaceContextService) || jq(f, s) || Jtt(p));
          } catch {
            return !0;
          }
        }),
        a = [];
      if (t) for (const p of o) try {
        const g = Ae.parse(p),
          f = this.composerCodeBlockService.getLastAppliedCodeBlock(t, g);
        f?.diffId && a.push(f.diffId);
      } catch {}
      const c = a.length > 0 ? await this.composerCodeBlockDiffStorageService.retrieveDiffBatch(e.composerId, a) : new Map(),
        l = o.map(async p => {
          let g;
          try {
            g = Ae.parse(p);
          } catch {
            return null;
          }
          if (e.paths) {
            const O = this.workspaceContextService.asRelativePath(g, !1)?.replace(/\\/g, "/").replace(/^\//, "");
            if (!O || !e.paths.includes(O)) return null;
          }
          const f = this.composerDataService.getHandleIfLoaded(e.composerId);
          if (!f) return null;
          let [v, b] = await Promise.all([this.composerCodeBlockService.getCodeBlockV0ModelLines(f, g), this.composerUtilsService.getFileLinesContent({
            uri: g,
            composerId: e.composerId
          }).catch(O => (console.warn(`[ReviewChanges] Failed to read file ${g.fsPath}:`, O), null))]);
          const y = this.composerCodeBlockService.getLastAppliedCodeBlock(f, g);
          if (y) {
            const F = (await this.composerCodeBlockService.getPartialInlineDiffFates(f, g, y.codeblockId))?.filter(j => j.fate === "rejected") ?? [];
            let H = null;
            if (y.diffId) {
              const j = c.get(y.diffId);
              j && (H = await this.composerCodeBlockService.getCodeBlockLinesByDiff(f, g, j.newModelDiffWrtV0));
            }
            H || (H = await this.composerCodeBlockService.getCodeBlockNewModelLines(f, g, y.codeblockId));
            const B = JSON.stringify(v) === JSON.stringify(b),
              G = H && JSON.stringify(v) !== JSON.stringify(H);
            if (B && !G) return null;
            if (b = H, F.length > 0) {
              F.reverse();
              for (const j of F) {
                if (j.addedLines.length > 0) {
                  const {
                    startLineNumber: Y,
                    endLineNumberExclusive: Z
                  } = j.addedRange;
                  b?.splice(Y - 1, Z - Y);
                }
                const z = j.removedLines;
                if (z.length > 0) {
                  const {
                    startLineNumber: Y
                  } = j.removedRange;
                  b?.splice(Y - 1, 0, ...z);
                }
              }
            }
          }
          if (!b) return null;
          const w = v?.join(`
`),
            E = b.join(`
`);
          if (w === void 0 || w === E) return null;
          const x = dP.generateScheme(w),
            A = dP.generateScheme(E),
            M = w.length > 0;
          let D = "modified";
          return !M && E.length > 0 ? D = "added" : E.length === 0 && M && (D = "deleted"), new fne({
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: M ? g.with({
              scheme: x
            }) : void 0,
            modifiedUri: g.with({
              scheme: A
            }),
            goToFileUri: g,
            contextKeys: void 0,
            status: D,
            originalContents: M ? w : void 0,
            modifiedContents: E
          });
        }),
        u = await Promise.all(l),
        h = [];
      for (const p of u) p && h.push(p);
      if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      return {
        resources: h
      };
    }
    async getResources_PendingAgentChanges(e) {
      const t = this.composerDataService.getHandleIfLoaded(e.composerId);
      if (!t) return {
        resources: []
      };
      if (e.bcId || t.data.createdFromBackgroundAgent?.bcId) return {
        resources: []
      };
      const n = [],
        i = this.composerCodeBlockService.getRecentDiffDescriptors(t).filter(c => c.changes && c.changes.length > 0),
        r = new Map();
      for (const c of i) {
        const l = c.uri.toString(),
          u = r.get(l);
        (!u || (c.metadata?.createdAt ?? 1 / 0) < (u.metadata?.createdAt ?? 1 / 0)) && r.set(l, c);
      }
      const o = [...r.values()].map(async c => {
          const l = c.uri,
            h = this.diffChangeSourceRegistry.getBaselineTextLines(c.id)?.join(`
`) ?? "",
            p = this.composerDataService.getHandleIfLoaded(e.composerId),
            v = (p ? this.composerDataService.getComposerData(p) : void 0)?.originalFileStates[l.toString()]?.isNewlyCreated ?? !1,
            b = await this.composerUtilsService.getFileLinesContent({
              uri: l,
              composerId: e.composerId
            });
          if (!b) return null;
          const y = b.join(`
`);
          if (h === y) return null;
          const w = dP.generateScheme(h);
          let E = "modified";
          return v && h.length === 0 && (E = "added"), new fne({
            instantiationService: this.instantiationService,
            composerTextModelService: this.composerTextModelService,
            originalUri: E === "added" ? void 0 : l.with({
              scheme: w
            }),
            modifiedUri: l,
            goToFileUri: void 0,
            contextKeys: void 0,
            status: E,
            originalContents: E === "added" ? void 0 : h,
            modifiedContents: y
          });
        }),
        a = await Promise.all(o);
      if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
      for (const c of a) c && n.push(c);
      return {
        resources: n
      };
    }
    async getResources_DiffWithMain(e) {
      {
        var t = [];
        try {
          const r = cnn(t, GT("DiffWithMain")),
            s = this.bugbotResultsService?.getSnapshot(),
            o = s?.sourceKind,
            a = s?.composerId,
            c = s?.sourceKind === "workingTree" && typeof s.baseRef == "string" && s.baseRef.length > 0 ? s.baseRef : void 0,
            l = e.baseRef ?? c;
          if (o === "pendingDiffs" || o === "allAgentChanges") try {
            if (!this.workspaceContextService.getWorkspace().folders[0]?.uri) return {
              resources: []
            };
            const v = a && a.length > 0 ? a : e.composerId,
              {
                resources: b,
                contentsOmitted: y
              } = await this.getResources_AllAgentChanges({
                composerId: v,
                mode: Fg.All,
                paths: e.paths,
                signal: e.signal
              });
            if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
            return {
              resources: e.paths ? this.sortItemsByBugOrder(b) : b,
              contentsOmitted: y
            };
          } catch {
            return {
              resources: []
            };
          }
          const h = this.workspaceContextService.getWorkspace().folders,
            p = this.experimentService.checkFeatureGate("review_changes_fast_multi_diff", {
              disableExposureLog: !1
            });
          return {
            resources: await this.collectWorkspaceMultiDiffItems(h, (f, v) => {
              const b = {
                workspaceFolderIdx: f,
                workspaceUri: v,
                filterRelativePaths: e.paths,
                signal: e.signal,
                baseRef: l
              };
              return p ? this.getMultiDiffItemsForWorkspaceFast(b) : this.getMultiDiffItemsForWorkspace(b);
            })
          };
        } catch (r) {
          var n = r,
            i = !0;
        } finally {
          lnn(t, n, i);
        }
      }
    }
    async findWorkspaceFolderForRepo(e, t) {
      const n = `${e}/${t}`.toLowerCase();
      if (this.repoWorkspaceFolderCache.has(n)) return this.repoWorkspaceFolderCache.get(n);
      const i = this.workspaceContextService.getWorkspace().folders;
      for (const r of i) try {
        const s = r.uri.scheme === "vscode-remote" ? r.uri.path : r.uri.fsPath,
          a = (await this.gitContextService.executeGitCommand(s, ["config", "--get", "remote.origin.url"]).catch(() => "")).toLowerCase().trim().replace(/\.git$/, "").replace(/^[^@]+@github\.com:/, "github.com/").replace(/^https?:\/\//, "").replace(/^www\./, ""),
          c = `github.com/${e}/${t}`.toLowerCase();
        if (a.includes(c)) {
          const l = {
            gitRoot: s,
            workspaceFolderUri: r.uri
          };
          return this.repoWorkspaceFolderCache.set(n, l), l;
        }
      } catch {
        continue;
      }
      this.repoWorkspaceFolderCache.set(n, void 0);
    }
    async getResources_PR(e) {
      const t = performance.now();
      console.debug("[PR Diff API] ========== Starting GitHub API-based PR diff fetch ==========");
      const n = performance.now(),
        {
          files: i,
          baseSha: r,
          headSha: s
        } = await this.githubPRService.getPullRequestFiles(e.prUrl),
        o = performance.now() - n;
      if (i.length === 0) return console.debug("[PR Diff API] No files found in PR"), {
        resources: []
      };
      console.debug(`[PR Diff API] GitHub API fetch complete: ${o.toFixed(0)}ms (base: ${r.slice(0, 7)}, head: ${s.slice(0, 7)})`);
      const a = $fa(e.prUrl),
        l = (a ? await this.findWorkspaceFolderForRepo(a.owner, a.repo) : void 0)?.workspaceFolderUri,
        u = performance.now(),
        h = [],
        p = new Bfa();
      for (const v of i) {
        const b = v.originalContents,
          y = v.modifiedContents,
          w = v.filename.replace(/\\/g, "/"),
          E = w.replace(/^\.\/+/, "").replace(/^\/+/, ""),
          x = E.length > 0 ? E : w.replace(/^\/+/, ""),
          A = `/${x}`,
          M = dP.generateScheme(b ?? ""),
          D = dP.generateScheme(y ?? ""),
          L = b !== void 0 ? Ae.from({
            scheme: M,
            path: A
          }) : void 0,
          O = y !== void 0 ? Ae.from({
            scheme: D,
            path: A
          }) : void 0;
        if (L === void 0 && O === void 0) continue;
        let F;
        v.status !== "deleted" && l && (F = Ae.joinPath(l, x));
        const H = v.additions !== void 0 && v.deletions !== void 0 ? xym({
          added: v.additions,
          removed: v.deletions,
          beforeFileContents: b,
          afterFileContents: y
        }) : void 0;
        h.push(new fne({
          instantiationService: this.instantiationService,
          composerTextModelService: this.composerTextModelService,
          originalUri: L,
          modifiedUri: O,
          goToFileUri: F,
          contextKeys: void 0,
          status: v.status,
          originalContents: b,
          modifiedContents: y,
          ...(H?.skipLineCounts ? {
            linesAdded: H.linesAdded,
            linesRemoved: H.linesRemoved,
            skipLineCounts: !0
          } : {})
        })), await p.afterItem(e.signal);
      }
      const g = performance.now() - u,
        f = performance.now() - t;
      return console.debug(`[PR Diff API] Processing: ${g.toFixed(0)}ms`), console.debug(`[PR Diff API] ========== TOTAL: ${f.toFixed(0)}ms for ${h.length} file${h.length === 1 ? "" : "s"} ==========`), {
        resources: h
      };
    }
    getPendingCount(e) {
      const t = this.composerDataService.getHandleIfLoaded(e);
      return !t || t.data.createdFromBackgroundAgent?.bcId ? 0 : this.composerCodeBlockService.getRecentDiffDescriptors(t).filter(i => i.changes && i.changes.length > 0).length;
    }
    getBugFileOrder() {
      const e = this.bugbotResultsService?.getSnapshot(),
        t = [],
        n = new Set();
      for (const i of e?.bugs ?? []) {
        const r = Rbe(this.workspaceContextService, typeof i.locations?.[0]?.file == "string" ? i.locations?.[0]?.file : void 0);
        r && !n.has(r) && (n.add(r), t.push(r));
      }
      return t;
    }
    sortItemsByBugOrder(e) {
      const t = this.getBugFileOrder();
      if (t.length === 0) return e;
      const n = new Map();
      for (let i = 0; i < t.length; i++) n.set(t[i], i);
      return e.sort((i, r) => {
        const s = wnt(this.workspaceContextService, i.goToFileUri || i.modifiedUri || i.originalUri),
          o = wnt(this.workspaceContextService, r.goToFileUri || r.modifiedUri || r.originalUri),
          a = s !== void 0 && n.has(s) ? n.get(s) : Number.MAX_SAFE_INTEGER,
          c = o !== void 0 && n.has(o) ? n.get(o) : Number.MAX_SAFE_INTEGER;
        return a - c;
      }), e;
    }
    async getInitialMode(e) {
      const t = this._preferredInitialModeByComposer.get(e);
      if (t !== void 0) return t;
      const n = this.composerDataService.getHandleIfLoaded(e);
      return !n || n.data.createdFromBackgroundAgent?.bcId ? Fg.All : this.composerCodeBlockService.getAllPendingDiffDescriptors(n).filter(s => s.changes && s.changes.length > 0).length > 0 ? Fg.Pending : Fg.All;
    }
    setPreferredInitialMode(e, t) {
      if (t === void 0) {
        this._preferredInitialModeByComposer.delete(e);
        return;
      }
      this._preferredInitialModeByComposer.set(e, t);
    }
    async getMultiDiffItemsForWorkspace(e) {
      const t = [];
      try {
        const n = e.workspaceUri.scheme === "vscode-remote" ? e.workspaceUri.path : e.workspaceUri.fsPath,
          i = await this.gitContextService.getGitRoot(n),
          r = i ? Rym(i, e.workspaceUri) : e.workspaceUri,
          s = (() => {
            const g = e.filterRelativePaths;
            if (!g || g.length === 0) return;
            const f = g.map(v => v.replace(/\\/g, "/").replace(/^\//, ""));
            return new Set(f);
          })(),
          o = new rDe({
            cwd: n,
            baseRef: e.baseRef ?? "",
            ref: "",
            mergeBase: e.baseRef !== "HEAD" && !!e.baseRef,
            maxUntrackedFiles: 20,
            submoduleRecurseDepth: 1,
            outputFormat: Pwn.DIFFS_WITH_BEFORE_AND_AFTER
          }),
          a = GT("GetDiffRequest");
        let c;
        try {
          c = await this.gitContextService.getDiff(o);
        } catch (g) {
          throw a.setError(g instanceof Error ? g : String(g)), g;
        } finally {
          a.end();
        }
        if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        if (!c) return {
          items: [],
          disposables: t
        };
        const l = [],
          u = async (g, f) => {
            var v = [];
            try {
              const w = cnn(v, GT("ReviewChangesService.getMultiDiffItemsForWorkspace.toItems")),
                E = new Bfa();
              for (const x of f) {
                const A = x.from ?? "",
                  M = x.to ?? "",
                  D = x.beforeFileContents ?? void 0,
                  L = x.afterFileContents ?? void 0;
                let O = "modified";
                A === "/dev/null" && M !== "/dev/null" ? O = "added" : M === "/dev/null" && A !== "/dev/null" ? O = "deleted" : A !== M && (O = "renamed");
                const F = z => {
                  const Y = g ? `${g}/${z}` : z;
                  return Ae.joinPath(r, Y);
                };
                if (s) {
                  const Y = (O === "deleted" ? g ? `${g}/${A}` : A : g ? `${g}/${M}` : M).replace(/\\/g, "/").replace(/^\//, "");
                  if (!s.has(Y)) continue;
                }
                let H, B, G;
                if (O === "added") B = F(M), G = B;else if (O === "deleted") {
                  if (D !== void 0) {
                    const z = dP.generateScheme(D);
                    H = F(A).with({
                      scheme: z
                    }), G = F(A);
                  }
                } else {
                  if (D !== void 0) {
                    const z = dP.generateScheme(D);
                    H = F(A).with({
                      scheme: z
                    });
                  }
                  B = F(M), G = B;
                }
                if (!H && !B) continue;
                const j = xym(x),
                  q = new fne({
                    instantiationService: this.instantiationService,
                    composerTextModelService: this.composerTextModelService,
                    originalUri: H,
                    modifiedUri: B,
                    goToFileUri: G,
                    contextKeys: void 0,
                    status: O,
                    originalContents: D,
                    modifiedContents: L,
                    ...(j.skipLineCounts ? {
                      linesAdded: j.linesAdded,
                      linesRemoved: j.linesRemoved,
                      skipLineCounts: !0
                    } : {}),
                    skipInlineDiffSync: !0
                  });
                l.push(q), await E.afterItem(e.signal);
              }
            } catch (w) {
              var b = w,
                y = !0;
            } finally {
              lnn(v, b, y);
            }
          },
          h = c.diff?.diffs ?? [];
        await u(void 0, h);
        for (const g of c.submoduleDiffs ?? []) {
          const f = g.diff?.diffs ?? [];
          await u(g.relativePath, f);
        }
        return {
          items: s ? this.sortItemsByBugOrder(l) : l,
          disposables: t
        };
      } catch (n) {
        if (Ufa(n)) throw n;
        return {
          items: [],
          disposables: t
        };
      }
    }
    async getMultiDiffItemsForWorkspaceFast(e) {
      const t = [];
      try {
        const n = e.workspaceUri.scheme === "vscode-remote" ? e.workspaceUri.path : e.workspaceUri.fsPath,
          i = await this.gitContextService.getGitRoot(n),
          r = i ? Rym(i, e.workspaceUri) : e.workspaceUri,
          o = await (await this.everythingProviderService.waitForCommandEverythingProvider(1500, aVt.ComputeChangedFiles)).runCommand(aVt.ComputeChangedFiles, {
            workspaceFolderIdx: e.workspaceFolderIdx,
            source: e.baseRef && e.baseRef.length > 0 ? {
              kind: "workingTree",
              baseRef: e.baseRef
            } : {
              kind: "workingTree"
            },
            includes: {
              submodules: !1,
              untracked: !0,
              filterPaths: e.filterRelativePaths
            },
            repoRoot: n
          });
        if (e.signal?.aborted) throw new DOMException("Operation was aborted", "AbortError");
        if (!o) return {
          items: [],
          disposables: t
        };
        const a = [],
          c = async u => {
            var h = [];
            try {
              const f = cnn(h, GT("ReviewChangesService.getMultiDiffItemsForWorkspaceFast.toItems")),
                v = new Bfa();
              for (const b of u) {
                const y = b.from,
                  w = b.to,
                  E = b.beforeFileContents,
                  x = b.afterFileContents;
                let A = "modified";
                y === "/dev/null" && w !== "/dev/null" ? A = "added" : w === "/dev/null" && y !== "/dev/null" ? A = "deleted" : y !== w && (A = "renamed");
                const M = H => Ae.joinPath(r, H);
                let D, L, O;
                if (A === "added") L = M(w), O = L;else if (A === "deleted") {
                  if (E !== void 0) {
                    const H = dP.generateScheme(E);
                    D = M(y).with({
                      scheme: H
                    }), O = M(y);
                  }
                } else {
                  if (E !== void 0) {
                    const H = dP.generateScheme(E);
                    D = M(y).with({
                      scheme: H
                    });
                  }
                  L = M(w), O = L;
                }
                if (!D && !L) continue;
                const F = new fne({
                  instantiationService: this.instantiationService,
                  composerTextModelService: this.composerTextModelService,
                  originalUri: D,
                  modifiedUri: L,
                  goToFileUri: O,
                  contextKeys: void 0,
                  status: A,
                  originalContents: E,
                  modifiedContents: x,
                  skipInlineDiffSync: !0
                });
                a.push(F), await v.afterItem(e.signal);
              }
            } catch (f) {
              var p = f,
                g = !0;
            } finally {
              lnn(h, p, g);
            }
          };
        return "error" in o ? {
          items: [],
          disposables: t
        } : (await c(o.changedFiles), {
          items: e.filterRelativePaths ? this.sortItemsByBugOrder(a) : a,
          disposables: t
        });
      } catch (n) {
        if (Ufa(n)) throw n;
        return {
          items: [],
          disposables: t
        };
      }
    }
    async getMultiDiffItemsForGit(e) {
      const t = this.workspaceContextService.getWorkspace().folders;
      if (t.length === 0) return {
        items: []
      };
      const n = this.experimentService.checkFeatureGate("review_changes_fast_multi_diff", {
        disableExposureLog: !1
      });
      return {
        items: await this.collectWorkspaceMultiDiffItems(t, (r, s) => {
          const o = {
            workspaceFolderIdx: r,
            workspaceUri: s,
            signal: e.signal,
            baseRef: e.mode === "diffWithMain" ? e.baseRef : "HEAD"
          };
          return n ? this.getMultiDiffItemsForWorkspaceFast(o) : this.getMultiDiffItemsForWorkspace(o);
        })
      };
    }
    async collectWorkspaceMultiDiffItems(e, t) {
      let n = !1;
      const i = await Promise.all(e.map(async (r, s) => {
        try {
          return await t(s, r.uri);
        } catch (o) {
          if (Ufa(o)) return n = !0, {
            items: []
          };
          throw o;
        }
      }));
      if (n) throw new DOMException("Operation was aborted", "AbortError");
      return i.flatMap(r => r.items);
    }
    async writePullRequestToDisk(e) {
      const t = performance.now(),
        {
          prNumber: n,
          prUrl: i,
          title: r,
          description: s,
          headRef: o,
          baseRef: a,
          requestId: c
        } = e;
      await this.gitContextService.waitForGitContextProvider();
      const l = this.workspaceContextService.getWorkspace();
      if (!(!l.folders || l.folders.length === 0)) try {
        const [u, h] = await Promise.all([this.getResources_PR({
            mode: Fg.PR,
            prUrl: i,
            headRef: o,
            baseRef: a
          }), this.githubPRService.getAllPRComments(i)]),
          {
            resources: p
          } = u;
        if (p.length === 0) {
          this.structuredLogService.info("code_review", "writePullRequestToDisk: no resources found", {
            prNumber: n,
            requestId: c
          });
          return;
        }
        const g = h.threads.map(M => ({
            id: M.id,
            path: M.path,
            line: M.line,
            startLine: M.startLine,
            diffSide: M.diffSide,
            isResolved: M.isResolved,
            isOutdated: M.isOutdated,
            comments: M.comments.map(D => ({
              id: D.id,
              body: bUS(D.body),
              authorLogin: D.authorLogin,
              createdAt: D.createdAt,
              updatedAt: D.updatedAt
            }))
          })),
          f = await mH(l, this.pathService),
          v = _Ro(f),
          b = Ae.joinPath(v, `pr-${n}`),
          y = $fa(i);
        if (!y) {
          this.structuredLogService.error("code_review", "writePullRequestToDisk: could not parse PR URL", void 0, {
            prNumber: n,
            requestId: c
          });
          return;
        }
        const {
            owner: w,
            repo: E
          } = y,
          x = await yUS(this.fileService, this.composerUtilsService, {
            prNumber: n,
            prUrl: i,
            owner: w,
            repo: E,
            title: r,
            description: s,
            headRef: o,
            baseRef: a,
            resources: p,
            prDir: b,
            commentThreads: g
          }),
          A = (performance.now() - t).toFixed(0);
        return this.structuredLogService.info("code_review", "writePullRequestToDisk: success", {
          prNumber: n,
          requestId: c,
          durationMs: A,
          fileCount: p.length,
          commentThreadCount: g.length
        }), x;
      } catch {
        return;
      }
    }
    async ensurePullRequestWritten(e) {
      const t = performance.now(),
        n = e.prUrl,
        i = e.requestId,
        r = $fa(n),
        s = e.prNumber ?? r?.number;
      if (s === void 0 || Number.isNaN(s)) {
        this.structuredLogService.error("code_review", "ensurePullRequestWritten: could not parse PR number from URL", void 0, {
          requestId: i
        });
        return;
      }
      let o;
      if (!e.force) try {
        const h = this.workspaceContextService.getWorkspace(),
          p = await UPh(h, this.pathService),
          g = Ae.joinPath(p, `pr-${s}`);
        o = g.fsPath;
        const f = Ae.joinPath(g, "summary.json");
        if (await this.fileService.exists(f)) {
          const b = (performance.now() - t).toFixed(0);
          return this.structuredLogService.info("code_review", "ensurePullRequestWritten (found summary)", {
            prNumber: s,
            durationMs: b,
            requestId: i
          }), o;
        }
      } catch (h) {
        this.structuredLogService.error("code_review", "ensurePullRequestWritten: summary existence check failed", h instanceof Error ? h : void 0, {
          prNumber: s,
          requestId: i
        });
      }
      const a = this.prWritePromises.get(n);
      if (a) {
        const h = await a,
          p = (performance.now() - t).toFixed(0);
        return this.structuredLogService.info("code_review", "ensurePullRequestWritten (await existing)", {
          prNumber: s,
          durationMs: p,
          requestId: i
        }), h;
      }
      const c = (async () => {
        try {
          return await this.writePullRequestToDisk({
            prNumber: s,
            prUrl: n,
            title: e.title,
            description: e.description ?? e.descriptionRaw,
            headRef: e.headRef,
            baseRef: e.baseRef,
            requestId: i
          });
        } catch (h) {
          this.structuredLogService.error("code_review", "Failed to write PR to disk", h instanceof Error ? h : void 0, {
            prNumber: s,
            requestId: i
          });
          return;
        } finally {
          this.prWritePromises.delete(n);
        }
      })();
      this.prWritePromises.set(n, c);
      const l = await c,
        u = (performance.now() - t).toFixed(0);
      return this.structuredLogService.info("code_review", "ensurePullRequestWritten (fresh)", {
        prNumber: s,
        durationMs: u,
        requestId: i
      }), l;
    }
    disposeModels(e) {}
    async acquireOpenEditorLock() {
      await this._openEditorLock.acquire();
      const e = en(() => this._openEditorLock.release());
      return {
        [Symbol.dispose]() {
          e.dispose();
        }
      };
    }
    getParentComposerId(e) {
      const t = this.composerDataService.getHandleIfLoaded(e),
        n = t ? this.composerDataService.getComposerData(t) : void 0;
      return n?.isBestOfNSubcomposer && n?.subagentInfo?.parentComposerId ? n.subagentInfo.parentComposerId : e;
    }
    async openOrUpdateReviewChangesEditor(e, t) {
      var n = [];
      try {
        if (t && "fromPr" in t && t.fromPr?.url) {
          await this.openerService.open(t.fromPr.url);
          return;
        }
        const h = t,
          p = this.editorGroupsService.mainPart.getGroups(1),
          g = oDe(p),
          f = this.composerDataService.resolveComposerIdToSelected(e ?? this.composerDataService.selectedComposerId);
        if (!f) return;
        const v = this.getParentComposerId(f),
          b = this._openEditorCallCounter++,
          y = h?.fromBackgroundAgent?.bcId;
        let w = [],
          E = [],
          x = !1;
        if (!h?.fromBugbot) {
          const [O, F] = await Promise.all([this.getResources({
            composerId: f,
            mode: Fg.All,
            bcId: y
          }), this.getResources({
            composerId: f,
            mode: Fg.Pending,
            bcId: y
          })]);
          w = O.resources, E = F.resources, x = O.contentsOmitted === !0;
        }
        this._latestOpenEditorCallId = Math.max(b, this._latestOpenEditorCallId);
        const A = cnn(n, await this.acquireOpenEditorLock());
        if (this._latestOpenEditorCallId !== b) return;
        if (!h?.fromBugbot) {
          const O = E.length > 0 ? Fg.Pending : Fg.All;
          this.setPreferredInitialMode(f, O);
        }
        if (!h?.fromBugbot && w.length === 0 && E.length === 0) {
          if (x) {
            this.notificationService.notify({
              message: oda,
              severity: _i.Warning
            });
            return;
          }
          this.notificationService.notify({
            message: "No changes to review",
            severity: _i.Info
          });
          return;
        }
        const M = this.composerUtilsService.getBestOfNGroupId(f);
        this.telemService.recordCppSessionEvent({
          case: "reviewChangesOpenedEvent",
          event: new Fio({
            composerId: f,
            bestOfNGroupId: M
          })
        }), e && e !== f && this.composerDataService.setLastFocusedComposerId(f);
        let D, L;
        for (const O of this.editorGroupsService.groups) {
          for (const F of O.editors) if (F instanceof z4) {
            if (!fCr(F.options, h)) {
              vj(this.logService, "openOrUpdateReviewChangesEditor.skipMismatchedTab", {
                existingFromBugbot: F.options?.fromBugbot === !0,
                nextFromBugbot: h?.fromBugbot === !0,
                existingGitMode: F.options?.gitMode,
                existingComposerId: F.composerId,
                nextComposerId: f,
                existingName: F.getName()
              });
              continue;
            }
            D = F, L = O;
            break;
          }
          if (D) break;
        }
        if (D && L) {
          var i = [];
          try {
            const O = cnn(i, GT("OpenExistingEditor")),
              F = g ?? L;
            this._onDidRequestUpdate.fire({
              composerId: f,
              parentComposerId: v,
              options: t
            }), await F.openEditor(D, {
              pinned: !0,
              revealIfOpened: !0
            }), F.id !== L.id && (await L.closeEditor(D, {
              preserveFocus: !0
            }));
          } catch (O) {
            var r = O,
              s = !0;
          } finally {
            lnn(i, r, s);
          }
        } else {
          var o = [];
          try {
            const O = cnn(o, GT("CreateNewEditor")),
              F = this.instantiationService.createInstance(z4, f, v, t);
            await this.editorService.openEditor(F, {
              pinned: !0,
              forceReload: !0
            }, g ?? f1);
          } catch (O) {
            var a = O,
              c = !0;
          } finally {
            lnn(o, a, c);
          }
        }
        this.composerViewsService.markReviewChangesOpenedForSelectedComposer();
      } catch (h) {
        var l = h,
          u = !0;
      } finally {
        lnn(n, l, u);
      }
    }
    dispose() {
      super.dispose();
    }
  }