async _resolveCommittedTargetRefName(t) {
          const e = LVv({
            targetRefName: t,
            remoteBaseBranch: this._cache.remoteBaseBranch,
            knownRemoteNames: await this._getKnownRemoteNames()
          });
          for (const n of e) if ((await this._gitContextService.resolveGitRevision({
            cwd: this._gitCwd,
            revision: n,
            verify: !0
          }).catch(() => "")).trim()) return n;
          return t.trim() || "HEAD";
        }
        _getDefaultCommittedBaseRefName() {
          return this._cache.remoteBaseBranch || this._cache.baseBranch || void 0;
        }
        async _resolveCommittedBaseRefName() {
          const t = this._appliedCommittedBaseRefOverride();
          if (!t) return this._getDefaultCommittedBaseRefName();
          const e = LVv({
            targetRefName: t,
            remoteBaseBranch: this._cache.remoteBaseBranch,
            knownRemoteNames: await this._getKnownRemoteNames()
          });
          for (const n of e) if ((await this._gitContextService.resolveGitRevision({
            cwd: this._cwd,
            revision: n,
            verify: !0
          }).catch(() => "")).trim()) return n;
          return this._getDefaultCommittedBaseRefName();
        }
        _emitCommittedBranchModelIfChanged() {
          const t = this._committedBranchModelState.model;
          t !== this._lastCommittedBranchModel && (this._lastCommittedBranchModel = t, this._onDidChangeCommittedBranchModel.fire(t));
        }
        _setCommittedBranchModelState(t) {
          this._committedBranchModelState = t, this._reconcileCommittedRangeAnchor();
        }
        _reconcileCommittedRangeAnchor() {
          const {
            commits: t,
            selection: e
          } = this._committedBranchModelState.model;
          if (this._committedRangeAnchorSha !== void 0 && bVv({
            commits: t,
            selection: e,
            commitSha: this._committedRangeAnchorSha
          })) return;
          const n = rtn({
            commits: t,
            selection: e
          });
          this._committedRangeAnchorSha = n === void 0 ? void 0 : t[n.startIndex]?.sha;
        }
        _refreshCommittedScopeIfDrifted() {
          if (this._isDisposed) return;
          const t = this._committedBranchModelState.effectiveDiffRefs;
          if (!(!t || `${t.mergeBaseRefName}\0${t.targetRefName}` === this._committedScopeRefsKey)) {
            if (this._refreshRunning) {
              this._scheduleScopeRefresh("committed");
              return;
            }
            this._refreshScope("committed").catch(n => {
              this._logService.warn("[GlassDiffService] Failed to refresh committed scope after merge-base drift:", n);
            });
          }
        }
        async _committedMergeBaseSha(t, e) {
          return (await this._gitContextService.getMergeBase({
            cwd: this._gitCwd,
            refA: t,
            refB: e
          }).catch(() => "")).trim();
        }
        async _preferNewerMergeBaseSha(t, e) {
          const n = t.trim(),
            i = e.trim();
          return n ? !i || n === i ? n : (await this._committedMergeBaseSha(n, i)) === n ? i : n : i;
        }
        async _collectMergedInTips(t, e) {
          const n = this._gitCwd;
          if (!n || !t) return [];
          const i = await this._gitContextService.getMergedInTips({
            cwd: n,
            ref: e,
            sinceRef: t
          }).catch(r => (this._logService.warn("[GlassDiffService] getMergedInTips failed; committed merge base falls back to the default-branch ref:", r), []));
          return [...new Set(i.filter(Boolean))];
        }
        async _resolveRefSha(t) {
          const e = this._gitCwd;
          return !e || !t ? "" : (await this._gitContextService.resolveGitRevision({
            cwd: e,
            revision: t,
            verify: !0
          }).catch(() => "")).trim();
        }
        async _resolveCommittedBranchMergeBase(t) {
          if (eXa(t.preferredBaseRefName)) return this._committedMergeBaseSha(t.preferredBaseRefName, t.targetRefName);
          const e = this._gitCwd,
            [n, i] = await Promise.all([this._resolveRefSha(t.preferredBaseRefName), this._resolveRefSha(t.targetRefName)]),
            r = !!(e && n && i),
            s = this._advancedCommittedMergeBaseMemo;
          if (r && s !== void 0 && s.cwd === e && s.baseRefName === t.preferredBaseRefName && s.targetRefName === t.targetRefName && s.baseTipSha === n && s.targetTipSha === i) return s.advancedBase;
          const o = await this._committedMergeBaseSha(t.preferredBaseRefName, t.targetRefName);
          if (!o) return o;
          const a = await this._advanceMergeBasePastMergedInBaseTips({
            forkPointSha: o,
            baseBranchName: t.preferredBaseRefName,
            targetRefName: t.targetRefName
          });
          return r && !this._isDisposed && this._gitCwd === e && (this._advancedCommittedMergeBaseMemo = {
            cwd: e,
            baseRefName: t.preferredBaseRefName,
            targetRefName: t.targetRefName,
            baseTipSha: n,
            targetTipSha: i,
            advancedBase: a
          }), a;
        }
        async _advanceMergeBasePastMergedInBaseTips(t) {
          const e = t.forkPointSha,
            n = await this._collectMergedInTips(e, t.targetRefName);
          if (n.length === 0) return e;
          const i = await this._committedMergeBaseSha(t.baseBranchName, t.baseBranchName);
          if (!i) return e;
          for (const r of n) {
            if (!((await this._committedMergeBaseSha(t.baseBranchName, r)) === i)) continue;
            const o = await this._preferNewerMergeBaseSha(e, r);
            if (o !== e) return o;
          }
          return e;
        }
        async _refreshCommittedBranchModel(t) {
          const e = this._committedBranchModelState,
            n = this._committedBaseRefOverride,
            i = this._committedBaseRefPending;
          if (this._isCommittedBaseRefPending()) return e;
          const r = this._appliedCommittedBaseRefOverride(),
            s = this._getDefaultCommittedBaseRefName(),
            o = r === void 0 ? s : await this._resolveCommittedBaseRefName(),
            a = await SuC({
              previousState: e,
              baseRefName: o,
              skipCommitRefreshWhenAllCommits: t?.skipCommitRefreshWhenAllCommits,
              resolveTargetRefName: c => this._resolveCommittedTargetRefName(c),
              getBranchMergeBase: async ({
                baseRefName: c,
                targetRefName: u
              }) => this._resolveCommittedBranchMergeBase({
                preferredBaseRefName: c,
                targetRefName: u
              }),
              getBranchCommits: async ({
                branchMergeBaseRefName: c,
                targetRefName: u
              }) => this._fetchCommittedBranchCommits({
                cwd: this._gitCwd,
                fromExclusiveRefName: c,
                toInclusiveRefName: u
              }),
              getCommitParentRefOrEmptyTree: async ({
                commitSha: c,
                knownParentSha: u
              }) => this._resolveCommitParentRefOrEmptyTree({
                cwd: this._gitCwd,
                commitSha: c,
                knownParentSha: u
              })
            });
          if (this._isDisposed || this._committedBaseRefOverride !== n || this._committedBaseRefPending !== i || this._getDefaultCommittedBaseRefName() !== s) return this._committedBranchModelState;
          const l = t?.skipCommitRefreshWhenAllCommits === !0;
          if (l && this._committedBranchAutoRefreshInFlight) return a;
          if (this._committedBranchModelState !== e) {
            const c = this._committedBranchModelState;
            if (!(!l && c.model.configuredTargetRefName === e.model.configuredTargetRefName && c.model.commits === e.model.commits && _Vv(c.model.selection, e.model.selection))) return c;
          }
          return this._setCommittedBranchModelState(a), l || (this._committedBranchAutoRefreshSkippedWhileUnfocused = !1), this._committedBranchModelState;
        }
        setCommittedTargetRefName(t) {
          const e = buC({
            previousState: this._committedBranchModelState,
            targetRefName: t
          });
          if (e !== this._committedBranchModelState && (this._setCommittedBranchModelState(e), this._clearCommittedScopeCaches(), this._emitCommittedBranchModelIfChanged(), !this._isDisposed)) {
            if (this._refreshRunning) {
              this._scheduleScopeRefresh("committed");
              return;
            }
            this._refreshScope("committed").catch(n => {
              this._logService.warn("[GlassDiffService] Failed to refresh committed scope after target ref update:", n);
            });
          }
        }
        getCommittedBaseRefName() {
          return ROs(this._committedBaseRefOverride);
        }
        getManualCommittedBaseSelections() {
          return new Map(this._manualCommittedBaseByRepo);
        }
        setManualCommittedBaseBranch(t, e) {
          const n = e?.trim() || void 0;
          n ? this._manualCommittedBaseByRepo.set(t, n) : this._manualCommittedBaseByRepo.delete(t);
        }
        setCommittedBaseRefName(t, e) {
          const n = NuC(t),
            i = !!e?.pending && n === void 0;
          if (!(n?.kind === this._committedBaseRefOverride?.kind && ROs(n) === ROs(this._committedBaseRefOverride) && i === this._committedBaseRefPending) && (this._committedBaseRefOverride = n, this._committedBaseRefPending = i, this._clearCommittedScopeCaches(), !this._isDisposed)) {
            if (i) {
              this._setCommittedBranchModelState(QBe({
                previousState: this._committedBranchModelState,
                configuredTargetRefName: this._committedBranchModelState.model.configuredTargetRefName,
                commits: iFn,
                selection: {
                  kind: "allCommits"
                },
                hasEnumeratedCommits: !1
              })), this._emitCommittedBranchModelIfChanged();
              return;
            }
            if (this._refreshRunning) {
              this._scheduleScopeRefresh("committed");
              return;
            }
            this._refreshScope("committed").catch(r => {
              this._logService.warn("[GlassDiffService] Failed to refresh committed scope after base ref update:", r);
            });
          }
        }
        async getCommittedBaseBranchOptions() {
          if (this._isDisposed) return POs;
          const t = this._cwd,
            e = this._cache.remoteBaseBranch,
            n = await this._gitContextService.getAllBranchNames({
              cwd: t,
              sortBy: "committerdate",
              count: qVv,
              includeRemotes: !0
            }).catch(() => {});
          if (this._isDisposed || this._cwd !== t || !n || n.length === 0) return POs;
          const i = await this._getKnownRemoteNames();
          return this._isDisposed || this._cwd !== t ? POs : CuC(n, e, i);
        }
        async getCommittedBranchCommits(t) {
          return this._isDisposed ? iFn : !t?.forceRefresh && this._committedBranchModelState.model.commits.length > 0 ? this._committedBranchModelState.model.commits : (await this._refreshCommittedBranchModel(), this._emitCommittedBranchModelIfChanged(), this._refreshCommittedScopeIfDrifted(), this._committedBranchModelState.model.commits);
        }
        setCommittedDiffSelection(t) {
          this._applyCommittedDiffSelection(t), this._committedBranchModelState.model.selection.kind === "allCommits" && (this._committedRangeAnchorSha = void 0);
        }
        toggleCommittedCommitChecked(t) {
          const e = muC({
            commits: this._committedBranchModelState.model.commits,
            selection: this._committedBranchModelState.model.selection,
            lastSelectedCommitSha: this._committedRangeAnchorSha,
            commitSha: t.commitSha,
            checked: t.checked
          });
          this._committedRangeAnchorSha = e.lastSelectedCommitSha, this._applyCommittedDiffSelection(e.selection);
        }
        _applyCommittedDiffSelection(t) {
          const e = yuC({
            previousState: this._committedBranchModelState,
            selection: t
          });
          if (e !== this._committedBranchModelState && (this._setCommittedBranchModelState(e), this._clearCommittedScopeCaches(), this._emitCommittedBranchModelIfChanged(), !this._isDisposed)) {
            if (this._refreshRunning) {
              this._scheduleScopeRefresh("committed");
              return;
            }
            this._refreshScope("committed").catch(n => {
              this._logService.warn("[GlassDiffService] Failed to refresh committed scope after selection update:", n);
            });
          }
        }
        setCommittedBranchAutoRefreshEnabled(t) {
          if (!(this._isDisposed || this._committedBranchAutoRefreshEnabled === t)) {
            if (this._committedBranchAutoRefreshEnabled = t, t) {
              this._ensureCommittedBranchAutoRefreshTimer();
              return;
            }
            this._stopCommittedBranchAutoRefreshTimer();
          }
        }
        async refreshAll() {
          this._isDisposed || this._refreshRunning || (this._pendingRefreshTimer !== void 0 && (clearTimeout(this._pendingRefreshTimer), this._pendingRefreshTimer = void 0), await this._refresh(IYe.manual));
        }
        async refreshAllQuiet() {
          this._isDisposed || this._refreshRunning || (this._pendingRefreshTimer !== void 0 && (clearTimeout(this._pendingRefreshTimer), this._pendingRefreshTimer = void 0), await this._refresh(IYe.immediate));
        }
        async settleExternalGitState() {
          this._forceFreshStatusScopeReads = !0;
          try {
            for (let t = 0; t < 5 && !this._isDisposed; t++) {
              if (this._refreshRunning) {
                await sn.toPromise(sn.filter(this.onDidChangeLoadingState, e => !e.isLoading));
                continue;
              }
              await this.refreshAllQuiet();
              break;
            }
          } finally {
            this._forceFreshStatusScopeReads = !1;
          }
          this._isDisposed || (await this.refreshHasUnpushedCommits());
        }
        async getFilePatch({
          scope: t,
          filePath: e,
          subPath: n,
          comparisonMode: i = "scoped"
        }) {
          if (this._isDisposed) return "";
          const r = this._resolveCwd(n);
          switch (i) {
            case "allChangesAgainstHead":
            case "allChangesAgainstMergeBase":
              return this._getAllChangesPatch({
                scope: t,
                cwd: r,
                filePath: e,
                subPath: n,
                comparisonMode: i,
                baseRefName: await this._resolveUnifiedComparisonBaseRef({
                  comparisonMode: i,
                  cwd: r
                })
              });
            case "scoped":
              break;
            default:
              {
                const o = i;
                throw new Error(`Unknown diff comparison mode: ${o}`);
              }
          }
          const s = this.getFileEntry({
            scope: t,
            filePath: e,
            subPath: n
          });
          if (t === "unstaged" && s?.status === "untracked") return this._gitContextService.getUntrackedFilePatch({
            cwd: r,
            filePath: e
          });
          switch (t) {
            case "unstaged":
              return this._fetchScopedPatch(r, {
                scope: "unstaged"
              }, e, s);
            case "staged":
              return this._fetchScopedPatch(r, {
                scope: "staged"
              }, e, s);
            case "committed":
              {
                if (n) {
                  const a = await this._resolveSubmoduleCommittedRefs(n);
                  if (!a) return "";
                  const {
                    mergeBaseRefName: l,
                    targetRefName: c
                  } = this._toCommittedDiffRange(a);
                  return this._fetchScopedPatch(r, {
                    scope: "committed",
                    mergeBaseRef: l,
                    targetRef: c
                  }, e, s);
                }
                const o = this.getMergeBaseRefName();
                return o ? this._fetchScopedPatch(r, {
                  scope: "committed",
                  mergeBaseRef: o,
                  targetRef: this._getEffectiveCommittedTargetRefName()
                }, e, s) : "";
              }
            default:
              {
                const o = t;
                throw new Error(`Unknown diff scope: ${o}`);
              }
          }
        }
        async _fetchScopedPatch(t, e, n, i) {
          return this._isBatchableEntry(i) ? this._patchFetcher.fetch(t, e, n) : this._gitContextService.getDiffFilesPatch({
            cwd: t,
            ...e,
            filePaths: [n]
          });
        }
        _isBatchableEntry(t) {
          return duC({
            additions: t?.additions ?? 0,
            deletions: t?.deletions ?? 0,
            byteSize: t?.byteSize,
            isBinary: t?.isBinary ?? !1
          });
        }
        _resolveAllChangesEntry(t) {
          const e = this.getFileEntry({
              scope: "unstaged",
              filePath: t.filePath,
              subPath: t.subPath
            }),
            n = this.getFileEntry({
              scope: "staged",
              filePath: t.filePath,
              subPath: t.subPath
            });
          return e?.status === "untracked" && n?.status === "deleted" ? {
            ...e,
            status: "modified"
          } : e && n?.status === "renamed" && n.renamedFromPath ? {
            ...e,
            status: "renamed",
            renamedFromPath: n.renamedFromPath
          } : e ?? n ?? (t.comparisonMode === "allChangesAgainstMergeBase" ? this.getFileEntry({
            scope: "committed",
            filePath: t.filePath,
            subPath: t.subPath
          }) : void 0) ?? this.getFileEntry({
            scope: t.scope,
            filePath: t.filePath,
            subPath: t.subPath
          });
        }
        _resolveUnifiedPatchBaseRef(t) {
          const e = this._unifiedBaseRefInFlight.get(t);
          if (e) return e;
          const n = (async () => {
            try {
              return await this._gitContextService.resolveGitRevision({
                cwd: t,
                revision: "HEAD",
                verify: !0
              }), "HEAD";
            } catch (i) {
              if (this._isHeadUnresolvableError(i)) return atn;
              throw i;
            }
          })().finally(() => {
            this._unifiedBaseRefInFlight.delete(t);
          });
          return this._unifiedBaseRefInFlight.set(t, n), n;
        }
        async _resolveUnifiedComparisonBaseRef(t) {
          if (t.comparisonMode === "allChangesAgainstMergeBase") {
            const e = this._committedBranchModelState.branchMergeBaseRefName;
            if (e) return e;
          }
          return this._resolveUnifiedPatchBaseRef(t.cwd);
        }
        async _getAllChangesPatch(t) {
          const e = this._resolveAllChangesEntry(t);
          if (e?.status === "untracked") return this._gitContextService.getUntrackedFilePatch({
            cwd: t.cwd,
            filePath: t.filePath
          });
          const n = await this._fetchScopedPatch(t.cwd, {
            scope: "ref",
            ref: t.baseRefName
          }, t.filePath, e);
          return n.trim().length > 0 ? n : e === void 0 || e.status === "added" ? this._gitContextService.getUntrackedFilePatch({
            cwd: t.cwd,
            filePath: t.filePath
          }) : n;
        }
        async getAllChangesAgainstHeadFilePaths(t) {
          if (this._isDisposed) return otn;
          const e = this._resolveCwd(t?.subPath);
          try {
            const n = await this._resolveUnifiedPatchBaseRef(e);
            return this._getAllChangesFilePathsAgainstBase({
              cwd: e,
              baseRefName: n,
              includeCommittedFallback: !1,
              subPath: t?.subPath
            });
          } catch {
            return this._getAllChangesFallbackFilePaths(!1);
          }
        }
        async getAllChangesAgainstMergeBaseFilePaths(t) {
          if (this._isDisposed) return otn;
          const e = this._resolveCwd(t?.subPath);
          try {
            const n = await this._resolveUnifiedComparisonBaseRef({
              comparisonMode: "allChangesAgainstMergeBase",
              cwd: e
            });
            return this._getAllChangesFilePathsAgainstBase({
              cwd: e,
              baseRefName: n,
              includeCommittedFallback: !0,
              subPath: t?.subPath
            });
          } catch {
            return this._getAllChangesFallbackFilePaths(!0);
          }
        }
        async _getAllChangesFilePathsAgainstBase(t) {
          try {
            const e = this._configurationService.getValue("git.untrackedChanges", this._untrackedChangesConfigOverrides(t.subPath)) === "hidden",
              [n, i] = await Promise.all([this._fetchScopeFiles({
                cwd: t.cwd,
                scope: "ref",
                ref: t.baseRefName
              }), e ? Promise.resolve(void 0) : this._gitContextService.getUntrackedFiles(t.cwd).catch(() => {})]),
              r = new Set(n.map(s => s.path));
            for (const s of i ?? []) r.add(s);
            return Object.freeze([...r]);
          } catch {
            return this._getAllChangesFallbackFilePaths(t.includeCommittedFallback);
          }
        }
        _getAllChangesFallbackFilePaths(t) {
          const e = new Set();
          for (const n of this._cache.snapshots.unstaged.filePaths) e.add(n);
          for (const n of this._cache.snapshots.staged.filePaths) e.add(n);
          if (t) for (const n of this._cache.snapshots.committed.filePaths) e.add(n);
          return Object.freeze([...e]);
        }
        async getAllChangesAgainstHeadStats(t) {
          if (this._isDisposed || t.filePaths.length === 0) return new Map();
          const e = this._resolveCwd(t.subPath);
          try {
            const n = await this._resolveUnifiedPatchBaseRef(e);
            return this._getAllChangesStatsAgainstBase({
              ...t,
              cwd: e,
              baseRefName: n,
              comparisonMode: "allChangesAgainstHead"
            });
          } catch {
            return this._getAllChangesStatsFromCachedEntries({
              ...t,
              comparisonMode: "allChangesAgainstHead"
            });
          }
        }
        async getAllChangesAgainstMergeBaseStats(t) {
          if (this._isDisposed || t.filePaths.length === 0) return new Map();
          const e = this._resolveCwd(t.subPath);
          try {
            const n = await this._resolveUnifiedComparisonBaseRef({
              comparisonMode: "allChangesAgainstMergeBase",
              cwd: e
            });
            return this._getAllChangesStatsAgainstBase({
              ...t,
              cwd: e,
              baseRefName: n,
              comparisonMode: "allChangesAgainstMergeBase"
            });
          } catch {
            return this._getAllChangesStatsFromCachedEntries({
              ...t,
              comparisonMode: "allChangesAgainstMergeBase"
            });
          }
        }
        async _getAllChangesStatsAgainstBase(t) {
          const e = [...new Set(t.filePaths)],
            n = new Map();
          if (this._isDisposed || e.length === 0) return n;
          if (!(e.length > AVv)) try {
            const r = this._getAllChangesStatsCacheKey({
                cwd: t.cwd,
                baseRefName: t.baseRefName,
                filePaths: e
              }),
              s = (await this._getAllChangesStatsMemoized({
                cacheKey: r,
                cwd: t.cwd,
                baseRefName: t.baseRefName,
                filePaths: e
              })).values();
            for (const o of s) n.set(o.path, {
              additions: o.additions,
              deletions: o.deletions
            });
          } catch {}
          return this._getAllChangesStatsFromCachedEntries({
            filePaths: e,
            subPath: t.subPath,
            comparisonMode: t.comparisonMode,
            result: n
          });
        }
        async _getAllChangesStatsFromCachedEntries(t) {
          const e = t.result ?? new Map();
          for (const n of new Set(t.filePaths)) {
            if (await VVv.yieldIfExhausted(), e.has(n)) continue;
            const i = this.getFileEntry({
                scope: "unstaged",
                filePath: n,
                subPath: t.subPath
              }),
              r = this.getFileEntry({
                scope: "staged",
                filePath: n,
                subPath: t.subPath
              });
            if (i?.status === "untracked" && r?.status === "deleted") {
              e.set(n, {
                additions: (i?.additions ?? 0) + (r?.additions ?? 0),
                deletions: (i?.deletions ?? 0) + (r?.deletions ?? 0)
              });
              continue;
            }
            if (t.comparisonMode === "allChangesAgainstMergeBase") {
              const a = this.getFileEntry({
                scope: "committed",
                filePath: n,
                subPath: t.subPath
              });
              e.set(n, {
                additions: (a?.additions ?? 0) + (r?.additions ?? 0) + (i?.additions ?? 0),
                deletions: (a?.deletions ?? 0) + (r?.deletions ?? 0) + (i?.deletions ?? 0)
              });
              continue;
            }
            const o = this._resolveAllChangesEntry({
              scope: "unstaged",
              filePath: n,
              subPath: t.subPath,
              comparisonMode: t.comparisonMode
            });
            e.set(n, {
              additions: o?.additions ?? 0,
              deletions: o?.deletions ?? 0
            });
          }
          return e;
        }
        _getAllChangesStatsCacheKey(t) {
          const e = [...t.filePaths].sort((n, i) => n.localeCompare(i));
          return `${t.cwd}
${t.baseRefName}
${e.join(`
`)}`;
        }
        async _getAllChangesStatsMemoized(t) {
          const e = this._allChangesStatsInFlight.get(t.cacheKey);
          if (e) return e;
          const n = (async () => {
            const i = await RZm("GlassDiffService.allChangesStats", () => this._gitContextService.getDiffFileEntries({
                cwd: t.cwd,
                scope: "ref",
                ref: t.baseRefName,
                targets: t.filePaths
              })),
              r = this._normalizeDiffEntriesFromGit(t.cwd, i),
              s = new Map();
            for (const o of r) s.set(o.path, o);
            return s;
          })().finally(() => {
            this._allChangesStatsInFlight.delete(t.cacheKey);
          });
          return this._allChangesStatsInFlight.set(t.cacheKey, n), n;
        }
        _fetchScopedFileContent({
          cwd: t,
          subPath: e,
          contentScope: n,
          ref: i,
          readFilePath: r
        }) {
          if (n === void 0) return Promise.resolve("");
          const s = e === void 0 && n !== "working" ? this._repoRelativePathForGitObjectRead(r) : r;
          return this._contentFetchLimiter.queue(() => this._gitContextService.getFileContentForDiffScope({
            cwd: t,
            filePath: s,
            scope: n,
            ref: i
          }));
        }
        async getModifiedFileContents({
          scope: t,
          filePath: e,
          subPath: n,
          comparisonMode: i = "scoped"
        }) {
          if (this._isDisposed) return "";
          const r = this._resolveCwd(n);
          let s;
          if (n && t === "committed" && !qme(i) && (s = await this._resolveSubmoduleCommittedRefs(n), !s)) return "";
          const {
            modifiedScope: o,
            modifiedRefName: a
          } = this._resolveContentScopes({
            scope: t,
            filePath: e,
            subPath: n,
            committedRefs: s,
            comparisonMode: i
          });
          return this._fetchScopedFileContent({
            cwd: r,
            subPath: n,
            contentScope: o,
            ref: a,
            readFilePath: e
          });
        }
        async getMediaDataUrl({
          scope: t,
          filePath: e,
          subPath: n
        }) {
          if (this._isDisposed || !this._rootUri) throw new Error("Cannot read media: service disposed or no workspace root");
          const i = XBe({
              scope: t,
              filePath: e,
              subPath: n
            }),
            r = this._mediaBlobUrls.get(i);
          if (r !== void 0 && !r.stale) return r.value;
          const s = await this._resolveMediaFileUri({
            scope: t,
            filePath: e,
            subPath: n
          });
          if (!s) throw new Error("Cannot read media: scoped URI unavailable");
          try {
            const p = await this._fileService.stat(s);
            if (p.size !== void 0 && p.size > Z2t) throw new $dc(e, p.size);
          } catch (p) {
            if (p instanceof $dc) throw p;
          }
          const a = (await this._fileService.readFile(s)).value,
            l = a.buffer.buffer.slice(a.buffer.byteOffset, a.buffer.byteOffset + a.buffer.byteLength),
            c = _6e(e) ?? "application/octet-stream",
            u = new Blob([l], {
              type: c
            }),
            d = URL.createObjectURL(u),
            h = this._mediaBlobUrls.get(i);
          return h && URL.revokeObjectURL(h.value), this._mediaBlobUrls.set(i, {
            value: d,
            stale: !1
          }), d;
        }
        getScopedFileUri({
          scope: t,
          filePath: e,
          subPath: n
        }) {
          const i = this._resolveWorkspaceFileUri({
            filePath: e,
            subPath: n
          });
          if (!i) return;
          if (t === "unstaged") return i;
          if (t === "committed" && n) return;
          const r = t === "staged" ? "" : this._getEffectiveCommittedTargetRefName();
          return this._toGitFileUri(i, r);
        }
        _resolveWorkspaceFileUri({
          filePath: t,
          subPath: e
        }) {
          if (this._rootUri) return st.joinPath(this._rootUri, wVv({
            filePath: t,
            subPath: e
          }));
        }
        _toGitFileUri(t, e) {
          return t.with({
            scheme: "git",
            query: JSON.stringify({
              path: this._uriToWorkspacePath(t),
              ref: e
            })
          });
        }
        async _resolveMediaFileUri(t) {
          const e = this._resolveWorkspaceFileUri(t);
          if (!e) return;
          if (t.scope === "unstaged") return e;
          if (t.scope === "staged") return this._toGitFileUri(e, "");
          if (!t.subPath) return this._toGitFileUri(e, this._getEffectiveCommittedTargetRefName());
          const n = await this._resolveSubmoduleCommittedRefs(t.subPath);
          if (n?.modifiedRefName) return this._toGitFileUri(e, n.modifiedRefName);
        }
        _resolveContentScopes({
          scope: t,
          filePath: e,
          subPath: n,
          committedRefs: i,
          comparisonMode: r = "scoped"
        }) {
          const s = qme(r) ? this._resolveAllChangesEntry({
            scope: t,
            filePath: e,
            subPath: n,
            comparisonMode: r
          }) : this.getFileEntry({
            scope: t,
            filePath: e,
            subPath: n
          });
          let o, a;
          switch (r) {
            case "allChangesAgainstHead":
            case "allChangesAgainstMergeBase":
              o = "working";
              break;
            case "scoped":
              switch (t) {
                case "unstaged":
                  o = "working";
                  break;
                case "staged":
                  o = "staged";
                  break;
                case "committed":
                  if (i) {
                    o = i.modifiedRefName ? "head" : void 0, a = i.modifiedRefName;
                    break;
                  }
                  this.getMergeBaseRefName() && (o = "head", a = this._getEffectiveCommittedTargetRefName());
                  break;
                default:
                  {
                    const l = t;
                    throw new Error(`Unknown diff scope: ${l}`);
                  }
              }
              break;
            default:
              {
                const l = r;
                throw new Error(`Unknown diff comparison mode: ${l}`);
              }
          }
          return s?.status === "deleted" && (o = void 0, a = void 0), {
            modifiedScope: o,
            modifiedRefName: a
          };
        }
        async getDiffMaterial(t) {
          if (!this._isDisposed) return this._diffMaterialStore.getOrCompute(t, () => this._computeDiffMaterial(t));
        }
        async _computeDiffMaterial(t) {
          const [e, n] = await Promise.all([this.getModifiedFileContents(t), this.getFilePatch(t)]),
            i = M7a.build({
              patch: n,
              modified: e
            }) ?? rEn.build({
              patch: n
            });
          if (this._reportStatRenderMismatchIfNeeded({
            args: t,
            material: i,
            patch: n,
            modified: e
          }), i !== void 0) return this._isPrecomputeDiffTokenizationEnabled() ? this._materialTokenizer.tokenize(i, t.filePath) : i;
        }
        _reportStatRenderMismatchIfNeeded(t) {
          const {
            args: e,
            material: n,
            patch: i,
            modified: r
          } = t;
          if (n === void 0 || n.diff.hasChanges || r === "") return;
          const s = e.comparisonMode ?? "scoped",
            o = qme(s) ? this._resolveAllChangesEntry({
              scope: e.scope,
              filePath: e.filePath,
              subPath: e.subPath,
              comparisonMode: s
            }) : this.getFileEntry({
              scope: e.scope,
              filePath: e.filePath,
              subPath: e.subPath
            });
          if (o?.isBinary || o?.isSubmodule) return;
          const a = o?.additions ?? 0,
            l = o?.deletions ?? 0,
            c = o?.status === "added" || o?.status === "untracked";
          (i.trim().length > 0 || a + l > 0 || c) && this._analyticsService.trackEvent("glass.diff.stat_render_mismatch", {
            scope: e.scope,
            comparisonMode: s,
            status: o?.status ?? "unknown",
            statAdditions: a,
            statDeletions: l,
            patchEmpty: i.trim().length === 0
          });
        }
        getCachedDiffMaterial(t) {
          return this._diffMaterialStore.getCached(t);
        }
        warmDiffMaterials(t) {
          if (!this._isDisposed) for (const e of t) this.classifyDiffRenderability(e).kind === "renderable" && this.getDiffMaterial(e).catch(() => {});
        }
        getStaleMediaDataUrl({
          scope: t,
          filePath: e,
          subPath: n
        }) {
          return this._mediaBlobUrls.get(XBe({
            scope: t,
            filePath: e,
            subPath: n
          }))?.value;
        }
        classifyDiffRenderability(t) {
          const e = t.comparisonMode ?? "scoped",
            n = qme(e) ? this._resolveAllChangesEntry({
              ...t,
              comparisonMode: e
            }) : this.getFileEntry(t),
            i = t.allChangesStats ?? n;
          if (!n && !i) return Udc;
          const r = n?.byteSize;
          if (mVv(r)) return HVv;
          const s = Tdc(r) || COs(i?.additions ?? 0, i?.deletions ?? 0),
            o = this._statsBudgetLoadOptIns.has(this._statsBudgetLoadOptInKey(t));
          return s && !o ? WVv : Udc;
        }
        reportLargeDiffLoaded(t) {
          this.classifyDiffRenderability(t).kind === "deferred" && (this._statsBudgetLoadOptIns.add(this._statsBudgetLoadOptInKey(t)), this._onDidChangeLargeDiffLoadOptIns.fire());
        }
        _statsBudgetLoadOptInKey(t) {
          return `${t.scope}|${t.comparisonMode ?? ""}|${t.subPath ?? ""}|${t.filePath}`;
        }