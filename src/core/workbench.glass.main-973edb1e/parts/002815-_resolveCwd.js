_resolveCwd(t) {
          return t && this._rootUri ? this._uriToWorkspacePath(st.joinPath(this._rootUri, t)) : this._gitCwd;
        }
        _resolveCwdUri(t) {
          if (this._rootUri) return t ? st.joinPath(this._rootUri, t) : this._rootUri;
          const e = this._matchLiveUriForGitCwd(this._gitCwd);
          if (e) return t ? st.joinPath(e, t) : e;
        }
        _matchLiveUriForGitCwd(t) {
          if (!t) return;
          let e,
            n = -1;
          const i = r => {
            if (!r) return;
            const s = this._uriToWorkspacePath(r);
            let o = !1;
            if (this._isWindowsHost) o = dVv(s, t);else {
              const a = this._workspacePathLib.normalize(s),
                l = this._workspacePathLib.normalize(t);
              o = l === a || l.startsWith(a.endsWith(this._workspacePathLib.sep) ? a : a + this._workspacePathLib.sep);
            }
            o && s.length > n && (e = r, n = s.length);
          };
          for (const r of this._workspaceContextService.getWorkspace().folders) i(r.uri);
          for (const r of this._scmService.repositories) i(r.provider.rootUri);
          return e;
        }
        _untrackedChangesConfigOverrides(t) {
          const e = this._resolveCwdUri(t);
          return e ? {
            resource: e
          } : {};
        }
        _normalizeDiffEntriesFromGit(t, e) {
          const n = this._workspacePathLib;
          return !this._gitRepoRootFsPath || !this._cwd || n.normalize(this._gitRepoRootFsPath) === n.normalize(this._cwd) || n.normalize(t) !== n.normalize(this._cwd) ? e : e.map(i => ({
            ...i,
            path: this._gitRepoPathToWorkspacePath(i.path),
            renamedFromPath: i.renamedFromPath ? this._gitRepoPathToWorkspacePath(i.renamedFromPath) : void 0
          }));
        }
        _gitRepoPathToWorkspacePath(t) {
          const e = this._workspacePathLib;
          return e.relative(this._cwd, e.join(this._gitRepoRootFsPath, t)).replace(/\\/g, "/");
        }
        _repoRelativePathForGitObjectRead(t) {
          const e = this._workspacePathLib;
          return !this._gitRepoRootFsPath || !this._cwd || e.normalize(this._gitRepoRootFsPath) === e.normalize(this._cwd) ? t.replace(/\\/g, "/") : e.relative(this._gitRepoRootFsPath, e.join(this._cwd, t)).replace(/\\/g, "/");
        }
        _afterWrite(t, e = !0) {
          t && (this._invalidateSubmoduleCacheForPath(t), this._onDidInvalidateSubmodule.fire(t)), this._scheduleTrackedScopesRefresh(e ? 0 : void 0);
        }
        async stagePath({
          filePath: t,
          subPath: e
        }) {
          await this.stagePaths({
            filePaths: [t],
            subPath: e
          });
        }
        async stagePaths({
          filePaths: t,
          subPath: e
        }) {
          if (this._isDisposed || t.length === 0) return;
          const n = this._resolveCwd(e);
          e || this._applyOptimisticScopeTransfer({
            fromScope: "unstaged",
            toScope: "staged",
            pathQueries: t
          });
          try {
            await this._runOwnWrite(() => this._gitContextService.stageFiles({
              cwd: n,
              filePaths: t
            }));
          } catch (i) {
            throw e || this._scheduleTrackedScopesRefresh(0), i;
          }
          this._afterWrite(e, e !== void 0);
        }
        async unstagePath({
          filePath: t,
          subPath: e
        }) {
          await this.unstagePaths({
            filePaths: [t],
            subPath: e
          });
        }
        async unstagePaths({
          filePaths: t,
          subPath: e
        }) {
          if (this._isDisposed || t.length === 0) return;
          const n = this._resolveCwd(e);
          e || this._applyOptimisticScopeTransfer({
            fromScope: "staged",
            toScope: "unstaged",
            pathQueries: t
          });
          try {
            await this._runOwnWrite(() => this._gitContextService.unstageFiles({
              cwd: n,
              filePaths: t
            }));
          } catch (i) {
            throw e || this._scheduleTrackedScopesRefresh(0), i;
          }
          this._afterWrite(e, e !== void 0);
        }
        async stageAll(t) {
          if (this._isDisposed) return;
          const e = this._resolveCwd(t);
          let i = (await this._fetchScopeFiles({
            cwd: e,
            scope: "unstaged"
          })).map(r => r.path);
          if (t && i.length === 0 && (i = this._submoduleDiffCache.get(`unstaged:${t}`)?.snapshot.filePaths ?? []), !t) {
            const r = new Set(this._cache.snapshots.unstaged.filePaths),
              s = i.filter(o => r.has(o));
            s.length > 0 && this._applyOptimisticScopeTransfer({
              fromScope: "unstaged",
              toScope: "staged",
              pathQueries: s
            });
          }
          try {
            i.length > 0 ? await this._runOwnWrite(() => this._gitContextService.stageFiles({
              cwd: e,
              filePaths: i
            })) : await this._runOwnWrite(() => this._gitContextService.stageAllChanges(e));
          } catch (r) {
            throw t || this._scheduleTrackedScopesRefresh(0), r;
          }
          this._afterWrite(t, t !== void 0);
        }
        async unstageAll(t) {
          if (this._isDisposed) return;
          const e = this._resolveCwd(t);
          t || this._applyOptimisticScopeTransfer({
            fromScope: "staged",
            toScope: "unstaged",
            pathQueries: this._cache.snapshots.staged.filePaths
          });
          try {
            await this._runOwnWrite(() => this._gitContextService.unstageAllChanges(e));
          } catch (n) {
            throw t || this._scheduleTrackedScopesRefresh(0), n;
          }
          this._afterWrite(t, t !== void 0);
        }
        async revertFiles({
          filePaths: t,
          subPath: e
        }) {
          this._isDisposed || t.length === 0 || (await this._runOwnWrite(() => this._gitContextService.restoreFiles({
            cwd: this._resolveCwd(e),
            filePaths: t
          })), this._afterWrite(e, !1));
        }
        async deleteUntrackedFiles({
          filePaths: t,
          subPath: e
        }) {
          this._isDisposed || t.length === 0 || (await this._runOwnWrite(() => this._deleteUntrackedFiles({
            filePaths: t,
            subPath: e
          })), this._afterWrite(e, !1));
        }
        precomputeRevert(t) {
          const e = this._computeMatchedPaths(t),
            {
              trackedFilePaths: n,
              untrackedFilePaths: i
            } = this._splitTrackedAndUntracked({
              scope: t.scope,
              candidatePaths: e
            });
          let r = i;
          if (t.scope === "staged") {
            const s = this._computeMatchedPaths({
              scope: "unstaged",
              target: t.target
            });
            r = this._splitTrackedAndUntracked({
              scope: "unstaged",
              candidatePaths: s
            }).untrackedFilePaths;
          }
          return Object.freeze({
            scope: t.scope,
            target: t.target,
            trackedFilePaths: Object.freeze([...n]),
            untrackedFilePaths: Object.freeze([...r])
          });
        }
        async revert({
          operation: t,
          deleteUntracked: e
        }) {
          if (this._isDisposed) return;
          const n = e && t.untrackedFilePaths.length > 0;
          !(t.trackedFilePaths.length > 0) && !n || (await this._runOwnWrite(async () => {
            await this._revertTrackedPaths({
              operation: t
            }), n && (await this._deleteUntrackedFiles({
              filePaths: t.untrackedFilePaths
            }));
          }), this._scheduleTrackedScopesRefresh());
        }
        _computeMatchedPaths(t) {
          const e = this._cache.snapshots[t.scope].filePaths;
          switch (t.target.kind) {
            case "all":
              return [...e];
            case "path":
              return Ddc({
                pathQuery: t.target.filePath,
                existingFilePaths: e
              });
            case "paths":
              {
                const n = new Set();
                for (const i of t.target.filePaths) {
                  const r = Ddc({
                    pathQuery: i,
                    existingFilePaths: e
                  });
                  for (const s of r) n.add(s);
                }
                return [...n];
              }
            default:
              return DuC(t.target);
          }
        }
        _splitTrackedAndUntracked(t) {
          if (t.scope !== "unstaged") return {
            trackedFilePaths: [...t.candidatePaths],
            untrackedFilePaths: []
          };
          const e = [],
            n = [];
          for (const i of t.candidatePaths) this._cache.fileEntries.get(XBe({
            scope: "unstaged",
            filePath: i
          }))?.status === "untracked" ? n.push(i) : e.push(i);
          return {
            trackedFilePaths: e,
            untrackedFilePaths: n
          };
        }
        _isHeadUnresolvableError(t) {
          const e = ["unknown revision or path not in the working tree", "ambiguous argument 'head'", "could not resolve head", "does not have any commits yet", "needed a single revision"],
            n = t instanceof Error ? t.message : String(t),
            i = t?.stderr ?? "",
            r = `${n}
${i}`.toLowerCase();
          return e.some(s => r.includes(s));
        }
        async _revertTrackedPaths(t) {
          const {
            operation: e
          } = t;
          if (e.trackedFilePaths.length !== 0) {
            if (e.scope === "staged") {
              if (e.target.kind === "all") {
                try {
                  await this._gitContextService.hardReset({
                    cwd: this._gitCwd,
                    ref: "HEAD"
                  });
                } catch (n) {
                  if (!this._isHeadUnresolvableError(n)) throw n;
                  try {
                    await this._gitContextService.unstageAllChanges(this._gitCwd);
                  } catch (i) {
                    if (!this._isHeadUnresolvableError(i)) throw i;
                  }
                }
                return;
              }
              try {
                await this._gitContextService.restoreStagedAndWorkingFiles({
                  cwd: this._gitCwd,
                  filePaths: e.trackedFilePaths
                });
              } catch (n) {
                if (!this._isHeadUnresolvableError(n)) throw n;
                try {
                  await this._gitContextService.unstageFiles({
                    cwd: this._gitCwd,
                    filePaths: e.trackedFilePaths
                  });
                } catch (i) {
                  if (!this._isHeadUnresolvableError(i)) throw i;
                }
              }
              return;
            }
            await this._gitContextService.restoreFiles({
              cwd: this._gitCwd,
              filePaths: e.trackedFilePaths
            });
          }
        }
        async _deleteUntrackedFiles(t) {
          if (!this._rootUri || t.filePaths.length === 0) return [];
          const e = [];
          for (let n = 0; n < t.filePaths.length; n += Ldc) {
            const i = t.filePaths.slice(n, n + Ldc),
              r = await Promise.all(i.map(async s => {
                const o = this._resolveWorkspaceFileUri({
                  filePath: s,
                  subPath: t.subPath
                });
                if (o) try {
                  return await this._fileService.del(o), s;
                } catch (a) {
                  console.error(`[GlassDiffService] _deleteUntrackedFiles: failed to delete "${s}"`, a);
                  return;
                }
              }));
            for (const s of r) s !== void 0 && e.push(s);
          }
          return e;
        }
        async commit({
          message: t
        }) {
          this._isDisposed || (await this._runOwnWrite(() => this._gitContextService.commitChanges(this._gitCwd, t)), this._scheduleTrackedScopesRefresh(), this._scheduleScopeRefresh("committed"));
        }
        getSubmodulePaths() {
          return this._submodulePaths;
        }
        async getSubmoduleDiffSnapshot(t) {
          const e = `${t.scope}:${t.subPath}`,
            n = this._submoduleDiffCache.get(e);
          if (n) return n.snapshot;
          const i = this._resolveCwd(t.subPath);
          try {
            let r;
            switch (t.scope) {
              case "unstaged":
              case "staged":
                r = await this._fetchScopeFiles({
                  cwd: i,
                  scope: t.scope
                });
                break;
              case "committed":
                {
                  const l = await this._resolveSubmoduleCommittedRefs(t.subPath);
                  if (!l) return {
                    subPath: t.subPath,
                    filePaths: [],
                    isLoading: !1,
                    error: "Could not resolve submodule commits"
                  };
                  const {
                    mergeBaseRefName: c,
                    targetRefName: u
                  } = this._toCommittedDiffRange(l);
                  r = await this._fetchScopeFiles({
                    cwd: i,
                    scope: "committed",
                    mergeBaseRef: c,
                    targetRef: u
                  });
                  break;
                }
              default:
                {
                  const l = t.scope;
                  throw new Error(`Unknown diff scope: ${l}`);
                }
            }
            const s = new Map(),
              o = [];
            for (const l of r) s.set(l.path, l), o.push(l.path);
            const a = {
              subPath: t.subPath,
              filePaths: Object.freeze(o),
              isLoading: !1,
              error: void 0
            };
            return this._submoduleDiffCache.set(e, {
              snapshot: a,
              entries: s
            }), a;
          } catch (r) {
            return {
              subPath: t.subPath,
              filePaths: [],
              isLoading: !1,
              error: r instanceof Error ? r.message : "Failed to load submodule diff"
            };
          }
        }
        async getSubmoduleCommitRange(t) {
          const {
            oldSha: e,
            newSha: n
          } = await this._resolveSubmoduleCommitShas({
            scope: t.scope,
            submodulePath: t.subPath
          });
          let i = 0;
          return e && n && e !== n && (i = await this._gitContextService.getRevListCount({
            cwd: this._resolveCwd(t.subPath),
            fromRef: e,
            toRef: n
          })), {
            oldSha: e,
            newSha: n,
            commitCount: i
          };
        }
        _invalidateSubmoduleCacheForPath(t) {
          for (const e of S7i) this._submoduleDiffCache.delete(`${e}:${t}`);
          this._diffMaterialStore.evictView(b7i(t));
          for (const e of S7i) {
            const n = `${e}:${b7i(t)}:`;
            for (const [i, r] of this._mediaBlobUrls) i.startsWith(n) && (r.stale = !0);
          }
        }
        async _fetchCommittedBranchCommits(t) {
          const e = await this._gitContextService.executeGitCommand(t.cwd, ["--no-optional-locks", "log", "--format=%H%x00%s%x00%P", "--numstat", `${t.fromExclusiveRefName}..${t.toInclusiveRefName}`], {
            caller: "GlassDiffService._fetchCommittedBranchCommits"
          }).catch(() => "");
          return TuC(e);
        }
        async _resolveCommitParentRefOrEmptyTree(t) {
          const e = t.commitSha.trim();
          return e ? t.knownParentSha !== void 0 ? t.knownParentSha.trim() || atn : (await this._gitContextService.resolveGitRevision({
            cwd: t.cwd,
            revision: `${e}^`,
            verify: !0
          }).catch(() => "")).trim() || atn : atn;
        }
        async _resolveCommittedScopeDiffRefs() {
          return (await this._refreshCommittedBranchModel({
            skipCommitRefreshWhenAllCommits: !0
          })).effectiveDiffRefs;
        }
        _clearCommittedScopeCaches() {
          for (const t of [...this._submoduleDiffCache.keys()]) t.startsWith("committed:") && this._submoduleDiffCache.delete(t);
          for (const [t, e] of [...this._mediaBlobUrls]) t.startsWith("committed:") && (URL.revokeObjectURL(e.value), this._mediaBlobUrls.delete(t));
          for (const t of [...this._cache.fileEntries.keys()]) t.startsWith("committed:") && this._cache.fileEntries.delete(t);
          this._diffMaterialStore.evictScope("committed"), this._advancedCommittedMergeBaseMemo = void 0, this._committedScopeRefsKey = void 0;
        }
        _runCommittedBranchAutoRefreshTick() {
          if (!this._hostHasFocus) {
            this._committedBranchAutoRefreshSkippedWhileUnfocused = !0;
            return;
          }
          if (this._committedBranchAutoRefreshInFlight || this._consumeAutomaticRefreshDuringGitOperation()) return;
          this._committedBranchAutoRefreshInFlight = !0;
          const t = ++this._committedBranchAutoRefreshEpoch;
          this._refreshCommittedBranchModel().then(() => {
            this._emitCommittedBranchModelIfChanged(), this._refreshCommittedScopeIfDrifted();
          }).catch(e => {
            this._logService.warn("[GlassDiffService] Failed to periodically refresh committed branch commits:", e);
          }).finally(() => {
            this._committedBranchAutoRefreshEpoch === t && (this._committedBranchAutoRefreshInFlight = !1);
          });
        }
        _runCommittedBranchAutoRefreshCatchUpIfSkipped() {
          !this._committedBranchAutoRefreshSkippedWhileUnfocused || this._committedBranchAutoRefreshTimer === void 0 || this._runCommittedBranchAutoRefreshTick();
        }
        _ensureCommittedBranchAutoRefreshTimer() {
          this._isDisposed || !this._committedBranchAutoRefreshEnabled || this._committedBranchAutoRefreshTimer !== void 0 || (this._committedBranchAutoRefreshTimer = setInterval(() => {
            this._runCommittedBranchAutoRefreshTick();
          }, xVv), this._runCommittedBranchAutoRefreshTick());
        }
        _stopCommittedBranchAutoRefreshTimer() {
          this._committedBranchAutoRefreshTimer !== void 0 && (clearInterval(this._committedBranchAutoRefreshTimer), this._committedBranchAutoRefreshTimer = void 0), this._committedBranchAutoRefreshEpoch += 1, this._committedBranchAutoRefreshInFlight = !1, this._committedBranchAutoRefreshSkippedWhileUnfocused = !1;
        }
        async _resolveSubmoduleCommittedRefs(t) {
          const {
            oldSha: e,
            newSha: n
          } = await this._resolveSubmoduleCommitShas({
            scope: "committed",
            submodulePath: t
          });
          if (!(!e && !n)) return {
            originalRefName: e,
            modifiedRefName: n
          };
        }
        _toCommittedDiffRange(t) {
          return {
            mergeBaseRefName: t.originalRefName ?? atn,
            targetRefName: t.modifiedRefName ?? atn
          };
        }
        async _resolveSubmoduleCommitShas(t) {
          return this._gitContextService.resolveSubmoduleCommitShas({
            cwd: this._gitCwd,
            submodulePath: t.submodulePath,
            scope: t.scope,
            mergeBaseRef: t.scope === "committed" ? this.getMergeBaseRefName() : void 0,
            targetRef: t.scope === "committed" ? this._getEffectiveCommittedTargetRefName() : void 0
          });
        }
        _fetchBranchInfo() {
          const t = this._gitCwd;
          return Promise.all([this._gitContextService.getOrFetchCurrentBranch({
            cwd: t
          }).catch(() => {}), this._gitContextService.getDefaultBranch({
            withoutOrigin: !0,
            cwd: t
          }).catch(() => {}), this._gitContextService.getDefaultBranch({
            cwd: t
          }).catch(() => {})]);
        }
        async _fetchSubmodulePaths() {
          try {
            const t = await this._gitContextService.getSubmodules(this._gitCwd);
            return !t || t.length === 0 ? new Set() : new Set(t.map(e => e.relativePath));
          } catch {
            return new Set();
          }
        }
        async _fetchScopeFiles(t) {
          const e = this._forceFreshStatusScopeReads ? {
              ...t,
              freshStatus: !0
            } : t,
            n = await RZm("GlassDiffService.fetchScopeFiles", () => this._gitContextService.getDiffFileEntries(e));
          return this._normalizeDiffEntriesFromGit(t.cwd, n);
        }
        _isDynamicBaseBranchEnabled() {
          return this._experimentService.checkFeatureGate(Bdc, {
            disableExposureLog: !0
          });
        }
        _appliedCommittedBaseRefOverride() {
          const t = this._committedBaseRefOverride;
          if (t !== void 0) return t.kind === "pinnedCommit" ? t.sha : this._isDynamicBaseBranchEnabled() ? t.branchName : void 0;
        }
        _isCommittedBaseRefPending() {
          return this._committedBaseRefPending;
        }
        _isPrecomputeDiffTokenizationEnabled() {
          return this._experimentService.checkFeatureGate($Vv, {
            disableExposureLog: !1
          });
        }
        async _initialize() {
          try {
            if (!this._isWorkspaceConnected()) return;
            if (!this._gitContextService.hasGitContextProvider()) {
              this._publishProviderUnavailableForEmptyLoadingSnapshots();
              return;
            }
            if (await this._ensureWorkspacePathLib(), this._isDisposed) return;
            await this._seedBranchContext(), this._scheduleHasUnpushedCommitsRefresh(), await this._refresh(IYe.initialLoad);
          } catch (t) {
            this._isDisposed || (this._logService.warn("[GlassDiffService] Failed to initialize diff service:", t), this._publishProviderUnavailableForEmptyLoadingSnapshots());
          }
        }
        async _seedBranchContext() {
          if (this._cache.currentBranch) return;
          const t = await this._gitContextService.getOrFetchCurrentBranch({
            cwd: this._gitCwd
          }).catch(() => {});
          this._isDisposed || !t || t === "HEAD" || this._cache.currentBranch || (this._cache.currentBranch = t, this._onDidChangeBranchContext.fire({
            currentBranch: this._cache.currentBranch,
            baseBranch: this._cache.baseBranch
          }));
        }
        _scheduleRefresh() {
          if (this._isDisposed) return;
          const t = this._getStatusDrivenCooldownMs(),
            e = i => {
              const {
                delayMs: r,
                coalesceStartedAtMs: s
              } = Pdc({
                cooldownRemainingMs: i,
                coalesceStartedAtMs: this._fullRefreshCoalesceStartedAt,
                nowMs: Date.now()
              });
              this._fullRefreshCoalesceStartedAt = s, this._pendingRefreshTimer !== void 0 && clearTimeout(this._pendingRefreshTimer), this._pendingRefreshTimer = setTimeout(() => {
                if (this._pendingRefreshTimer = void 0, this._fullRefreshCoalesceStartedAt = void 0, this._refreshRunning) {
                  e(t);
                  return;
                }
                this._refresh(IYe.cooldownDeferred);
              }, r);
            };
          if (this._refreshRunning) {
            e(t);
            return;
          }
          const n = Date.now() - this._lastRefreshCompletedTime;
          n >= t ? (this._fullRefreshCoalesceStartedAt = void 0, this._refresh(IYe.immediate)) : e(t - n);
        }
        _scheduleScopeRefresh(t, e = xOs, n) {
          if (this._isDisposed) return;
          const {
            delayMs: i,
            coalesceStartedAtMs: r
          } = Pdc({
            cooldownRemainingMs: e,
            coalesceStartedAtMs: this._scopeRefreshCoalesceStartedAt.get(t),
            nowMs: Date.now()
          });
          this._scopeRefreshCoalesceStartedAt.set(t, r), this._pendingScopeRefreshTimers.deleteAndDispose(t), this._pendingScopeRefreshTimers.set(t, $l(() => {
            if (this._pendingScopeRefreshTimers.deleteAndDispose(t), this._scopeRefreshCoalesceStartedAt.delete(t), this._refreshRunning) {
              const a = t === "unstaged" || t === "staged" ? this._getStatusDrivenCooldownMs() : xOs;
              this._scheduleScopeRefresh(t, a, n);
              return;
            }
            const s = t === "unstaged" || t === "staged";
            s && n !== void 0 && (this._trackedScopeRefreshesInFlight += 1), this._refreshScope(t, !1, n).catch(o => {
              this._logService.warn(`[GlassDiffService] Failed to refresh scope (scope=${t}, cwd=${this._gitCwd || "<empty>"}):`, o);
            }).finally(() => {
              s && n !== void 0 && (this._trackedScopeRefreshesInFlight = Math.max(0, this._trackedScopeRefreshesInFlight - 1));
              const o = this._pendingScopeRefreshTimers.has("unstaged") || this._pendingScopeRefreshTimers.has("staged");
              s && n !== void 0 && n === this._trackedScopesRefreshEpoch && !o && this._trackedScopeRefreshesInFlight === 0 && (this._trackedScopesRefreshScheduled = !1);
            });
          }, i));
        }
        async _refresh(t) {
          if (!this._isDisposed && this._isWorkspaceConnected()) {
            if (!this._gitContextService.hasGitContextProvider()) {
              this._publishProviderUnavailableForEmptyLoadingSnapshots();
              return;
            }
            if (await this._ensureWorkspacePathLib(), !this._isDisposed) {
              if (!this._gitContextService.hasGitContextProvider()) {
                this._publishProviderUnavailableForEmptyLoadingSnapshots();
                return;
              }
              this._setRefreshRunning(!0, t), this._pendingScopeRefreshTimers.clearAndDisposeAll(), this._invalidateInFlightTrackedScopeRefreshes();
              try {
                const e = this._gitRepoRootFsPath,
                  n = await this._getGitRootStatus();
                if (this._isDisposed || !this._isWorkspaceConnected()) return;
                if (n.kind === "missing") {
                  this._logService.warn(`[GlassDiffService] Refresh reports missing git repository (reason=${t}, cwd=${this._cwd || "<empty>"}, previousGitRepoRoot=${e || "<none>"}, hasGitContextProvider=${this._gitContextService.hasGitContextProvider()})`), this._gitRepoRootFsPath = "", this._consecutiveGitUnavailableRefreshes = 0, this._publishAllScopesError("Workspace is not a git repository");
                  return;
                }
                if (n.kind === "unavailable") {
                  this._handleTransientGitUnavailable(t, n.message);
                  return;
                }
                if (n.kind === "error") {
                  this._logService.warn(`[GlassDiffService] Refresh git-root lookup errored (reason=${t}, cwd=${this._cwd || "<empty>"}, previousGitRepoRoot=${e || "<none>"}, hasGitContextProvider=${this._gitContextService.hasGitContextProvider()}, message=${n.message})`), this._gitRepoRootFsPath = "", this._consecutiveGitUnavailableRefreshes = 0, this._publishAllScopesError(n.message);
                  return;
                }
                this._consecutiveGitUnavailableRefreshes = 0, this._gitRepoRootFsPath = n.root;
                const [i, r] = await Promise.all([this._fetchBranchInfo(), this._fetchSubmodulePaths()]);
                if (this._isDisposed) return;
                const [s, o, a] = i;
                this._submodulePaths = r, this._submoduleDiffCache.clear();
                const l = this._cache.currentBranch,
                  c = this._cache.baseBranch;
                if (this._cache.currentBranch = s ?? "", this._cache.baseBranch = o ?? this._cache.baseBranch, this._cache.remoteBaseBranch = a ?? this._cache.remoteBaseBranch, (this._cache.currentBranch !== l || this._cache.baseBranch !== c) && this._onDidChangeBranchContext.fire({
                  currentBranch: this._cache.currentBranch,
                  baseBranch: this._cache.baseBranch
                }), this._wireScmRepositoryListeners(), await Promise.all([this._refreshScope("unstaged", !0), this._refreshScope("staged", !0), this._refreshScope("committed")]), this._isDisposed) return;
              } catch (e) {
                if (this._isDisposed || !this._isWorkspaceConnected() || Ra(e)) return;
                const n = e instanceof Error ? e.message : "Failed to load diff";
                if (dJf(n)) {
                  this._handleTransientGitUnavailable(t, n);
                  return;
                }
                this._consecutiveGitUnavailableRefreshes = 0, this._logService.warn(`[GlassDiffService] Refresh failed (reason=${t}, cwd=${this._gitCwd || "<empty>"}, gitRepoRoot=${this._gitRepoRootFsPath || "<unknown>"}):`, e), this._publishAllScopesError(n);
              } finally {
                this._lastRefreshCompletedTime = Date.now(), this._setRefreshRunning(!1, t);
              }
            }
          }
        }
        _isWorkspaceConnected() {
          return this._workspaceConnectionService.connectionState.value === "connected";
        }
        _handleTransientGitUnavailable(t, e) {
          this._logService.warn(`[GlassDiffService] Refresh hit a transient git-subprocess failure (reason=${t}, cwd=${this._gitCwd || "<empty>"}, gitRepoRoot=${this._gitRepoRootFsPath || "<unknown>"}, retry=${this._consecutiveGitUnavailableRefreshes + 1}/${jdc}, message=${e})`), this._publishProviderUnavailableForEmptyLoadingSnapshots(), this._consecutiveGitUnavailableRefreshes < jdc && (this._consecutiveGitUnavailableRefreshes += 1, this._scheduleRefresh());
        }
        async _getGitRootStatus() {
          const t = this._resolveActiveWorkspaceRootRepository()?.rootUri ?? this._resolveWorkspaceRootRepositories()[0]?.rootUri;
          if (t) return {
            kind: "present",
            root: this._uriToWorkspacePath(t)
          };
          const e = this._gitCwd || this._firstWorkspaceFolderCwd();
          if (!e) return {
            kind: "missing"
          };
          try {
            const n = await this._gitContextService.getGitRoot(e);
            return (!n || !n.trim()) && this._logService.warn(`[GlassDiffService] getGitRoot returned empty for known cwd (cwd=${e}, returnedValue=${JSON.stringify(n)})`), lVv({
              gitRoot: n
            });
          } catch (n) {
            if (Ra(n)) throw n;
            return this._logService.warn(`[GlassDiffService] getGitRoot failed (cwd=${e}, hasGitContextProvider=${this._gitContextService.hasGitContextProvider()}):`, n), lVv({
              error: n
            });
          }
        }
        _publishAllScopesError(t) {
          for (const e of S7i) {
            const n = this._cache.snapshots[e];
            (n.error !== t || n.filePaths.length > 0 || n.isLoading) && (this._cache.snapshots[e] = Object.freeze({
              filePaths: otn,
              isLoading: !1,
              error: t
            }), this._emit({
              scope: e,
              event: {
                type: "scopeSnapshotUpdated",
                payload: this._cache.snapshots[e]
              }
            }));
          }
        }
        _publishProviderUnavailableForEmptyLoadingSnapshots() {
          for (const t of S7i) {
            const e = this._cache.snapshots[t];
            !e.isLoading || e.filePaths.length > 0 || (this._cache.snapshots[t] = Object.freeze({
              filePaths: e.filePaths,
              isLoading: !1,
              error: zVv
            }), this._emit({
              scope: t,
              event: {
                type: "scopeSnapshotUpdated",
                payload: this._cache.snapshots[t]
              }
            }));
          }
        }