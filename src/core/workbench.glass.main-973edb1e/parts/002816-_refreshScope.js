async _refreshScope(t, e = !1, n) {
          const i = t === "committed" ? ++this._committedScopeRefreshEpoch : void 0,
            r = () => (t === "unstaged" || t === "staged") && n !== void 0 && n !== this._trackedScopesRefreshEpoch,
            s = () => i !== void 0 && i !== this._committedScopeRefreshEpoch;
          if (await this._ensureWorkspacePathLib(), this._isDisposed || r() || s()) return;
          if (!this._gitCwd) {
            this._scheduleRefresh();
            return;
          }
          let o = !1,
            a;
          switch (!e && (t === "unstaged" || t === "staged") && this._wireScmRepositoryListeners(), t) {
            case "unstaged":
              {
                a = await this._fetchScopeFiles({
                  cwd: this._gitCwd,
                  scope: "unstaged"
                });
                break;
              }
            case "staged":
              {
                a = await this._fetchScopeFiles({
                  cwd: this._gitCwd,
                  scope: "staged"
                });
                break;
              }
            case "committed":
              {
                const y = this._committedBranchModelState.model;
                if (!(this._appliedCommittedBaseRefOverride() || this._getDefaultCommittedBaseRefName())) {
                  const I = this._cache.snapshots.committed;
                  (I.isLoading || I.filePaths.length > 0) && (this._cache.snapshots.committed = Object.freeze({
                    filePaths: otn,
                    isLoading: !1,
                    error: "No default branch configured"
                  }), this._emit({
                    scope: "committed",
                    event: {
                      type: "scopeSnapshotUpdated",
                      payload: this._cache.snapshots.committed
                    }
                  })), this._setCommittedBranchModelState(QBe({
                    previousState: this._committedBranchModelState,
                    configuredTargetRefName: y.configuredTargetRefName
                  })), this._emitCommittedBranchModelIfChanged();
                  return;
                }
                const k = this._committedScopeRefsKey,
                  w = await this._resolveCommittedScopeDiffRefs();
                if (s()) return;
                if (!w) {
                  const I = this._cache.snapshots.committed;
                  (I.isLoading || I.filePaths.length > 0) && (this._cache.snapshots.committed = Object.freeze({
                    filePaths: otn,
                    isLoading: !1,
                    error: void 0
                  }), this._emit({
                    scope: "committed",
                    event: {
                      type: "scopeSnapshotUpdated",
                      payload: this._cache.snapshots.committed
                    }
                  })), this._emitCommittedBranchModelIfChanged();
                  return;
                }
                const T = `${w.mergeBaseRefName}\0${w.targetRefName}`;
                if (o = k !== T, this._emitCommittedBranchModelIfChanged(), a = await this._fetchScopeFiles({
                  cwd: this._gitCwd,
                  scope: "committed",
                  mergeBaseRef: w.mergeBaseRefName,
                  targetRef: w.targetRefName
                }), s()) return;
                this._committedScopeRefsKey = T;
                break;
              }
            default:
              {
                const y = t;
                throw new Error(`Unknown diff scope: ${y}`);
              }
          }
          if (this._isDisposed || r() || s()) return;
          const l = new Set(a.map(y => y.path)),
            c = this._cache.snapshots[t].filePaths,
            u = new Set(c),
            d = new Map(),
            h = new Set();
          for (const y of c) {
            const S = this._cache.fileEntries.get(XBe({
              scope: t,
              filePath: y
            }));
            S && d.set(y, S), l.has(y) || (this._diffMaterialStore.evictPath(y), this._evictImageBlobUrl(XBe({
              scope: t,
              filePath: y
            })));
          }
          const p = y => this._mediaBlobUrls.has(XBe({
              scope: t,
              filePath: y
            })),
            f = `${t}:${EOs}:`;
          for (const [y, S] of this._mediaBlobUrls) y.startsWith(f) && S.stale && !l.has(y.slice(f.length)) && (URL.revokeObjectURL(S.value), this._mediaBlobUrls.delete(y));
          for (const y of this._cache.fileEntries.keys()) y.startsWith(f) && this._cache.fileEntries.delete(y);
          for (const y of a) {
            const S = this._submodulePaths.has(this._repoRelativePathForGitObjectRead(y.path)) ? {
              ...y,
              isSubmodule: !0
            } : y;
            this._cache.fileEntries.set(XBe({
              scope: t,
              filePath: y.path
            }), S);
            const k = d.get(y.path),
              w = k !== void 0 && (k.status !== S.status || k.additions !== S.additions || k.deletions !== S.deletions || k.isBinary !== S.isBinary || k.indexObjectName !== S.indexObjectName),
              T = this._diffMaterialStore.hasMaterial(y.path),
              I = p(y.path);
            (w || k === void 0 && (T || I) || o && (T || I || u.has(y.path))) && (this._markFileContentStale(y.path), h.add(y.path));
          }
          this._emitFileEntryStatusUpdatedEvents({
            scope: t,
            oldEntriesByPath: d,
            newFiles: a
          }), this._onDidRefreshScopeEntries.fire(t);
          const g = Object.freeze(a.map(y => y.path)),
            _ = this._cache.snapshots[t];
          let b = !1;
          dm(g, _.filePaths) ? (_.isLoading || _.error !== void 0 || o) && (this._cache.snapshots[t] = Object.freeze({
            filePaths: _.filePaths,
            isLoading: !1,
            error: void 0
          }), b = !0) : (this._cache.snapshots[t] = Object.freeze({
            filePaths: g,
            isLoading: !1,
            error: void 0
          }), b = !0), b && this._emit({
            scope: t,
            event: {
              type: "scopeSnapshotUpdated",
              payload: this._cache.snapshots[t]
            }
          });
          for (const y of h) this._emit({
            scope: t,
            event: {
              type: "fileContentUpdated",
              payload: {
                path: y
              }
            }
          });
        }
        _emitFileEntryStatusUpdatedEvents(t) {
          const {
              scope: e,
              oldEntriesByPath: n,
              newFiles: i
            } = t,
            r = new Map();
          for (const o of i) r.set(o.path, o);
          const s = new Set([...n.keys(), ...r.keys()]);
          for (const o of s) {
            const a = n.get(o)?.status,
              l = r.get(o)?.status;
            a && l && a !== l && this._emit({
              scope: e,
              event: {
                type: "fileGitStatusUpdated",
                payload: {
                  path: o,
                  previousStatus: a,
                  status: l
                }
              }
            });
          }
        }
        _markImageBlobUrlStale(t) {
          const e = this._mediaBlobUrls.get(t);
          e && (e.stale = !0);
        }
        _evictImageBlobUrl(t) {
          const e = this._mediaBlobUrls.get(t);
          e && (URL.revokeObjectURL(e.value), this._mediaBlobUrls.delete(t));
        }
        _emit(t) {
          const e = this._listeners.get(t.scope);
          if (e) for (const n of e) n(t.event);
        }