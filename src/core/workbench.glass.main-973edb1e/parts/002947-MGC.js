MGC = L({
    "glass-file-tree-model-service.js"() {
      "use strict";

      E(), Xn(), WB(), Ve(), Rr(), vv(), Un(), kt(), Odt(), Sd(), KO(), NSc(), PGC(), OSc = Qn("glassFileTreeModelService"), fMt = class extends at {
        constructor(t, e, n, i, r, s) {
          super(), this._fileService = t, this._workspaceContextService = e, this._configurationService = n, this._uriIdentityService = i, this._glassIgnoreTreeService = r, this._fileDecorationService = s, this.resolvesSingleChildDescendants = !0, this._pathToUri = new Map(), this._pendingFileChangeEvents = [], this._directoryCache = new Map(), this._cacheKeyToTreePath = new Map(), this._cacheKeyToDirectoryUri = new Map(), this._cacheKeyToEntryPaths = new Map(), this._removedTreePaths = new Set(), this._invalidationListeners = new Set(), this._mutationListeners = new Set(), this._ignoredChangeListeners = new Set(), this._pendingInvalidations = new Set(), this._pendingMutatedTreePaths = new Set(), this._pendingAddMutationsByDirectory = new Map(), this._updateFilesExcludeExpression();
          const o = this._register(new Wu(() => this._processPendingFileChanges(), fMt._FILE_CHANGES_BATCH_DEBOUNCE_MS));
          this._fileChangeBatchScheduler = o, this._register(this._fileService.onDidFilesChange(a => {
            this._pendingFileChangeEvents.push(a), this._fileChangeBatchScheduler.isScheduled() || this._fileChangeBatchScheduler.schedule();
          })), this._register(this._fileService.onDidRunOperation(a => {
            if (a.isOperation(E9t.CREATE) || a.isOperation(E9t.COPY)) {
              const l = this._canonicalizeResource(a.target.resource);
              if (!this._shouldProcessCachedFileChange(l)) return;
              this._enqueueCachedAddMutation({
                resource: a.target.resource,
                stat: a.target,
                onSettled: () => this._scheduleInvalidationFlush()
              }), this._scheduleInvalidationFlush();
              return;
            } else if (a.isOperation(E9t.DELETE)) {
              const l = this._canonicalizeResource(a.resource);
              if (!this._shouldProcessCachedFileChange(l)) return;
              this._handleCachedResourceRemoved(l);
            } else if (a.isOperation(E9t.MOVE)) {
              const l = this._canonicalizeResource(a.resource),
                c = this._canonicalizeResource(a.target.resource),
                u = a.target.resource;
              this._shouldProcessCachedFileChange(l) && this._handleCachedResourceRemoved(l), this._shouldProcessCachedFileChange(c) && this._enqueueCachedAddMutation({
                resource: u,
                stat: a.target,
                onSettled: () => this._scheduleInvalidationFlush()
              });
            } else return;
            this._scheduleInvalidationFlush();
          })), this._register(this._configurationService.onDidChangeConfiguration(a => {
            const l = a.affectsConfiguration("files.exclude"),
              c = a.affectsConfiguration("explorer.excludeGitIgnore");
            !l && !c || this._handleFileTreeConfigChange({
              affectsFilesExclude: l,
              affectsGitIgnoreBehavior: c
            });
          })), this._register(this._workspaceContextService.onDidChangeWorkspaceFolders(() => {
            this._handleWorkspaceFoldersChanged();
          }));
        }
        onDirectoryInvalidated(t) {
          return this._invalidationListeners.add(t), () => {
            this._invalidationListeners.delete(t);
          };
        }
        onDirectoryMutated(t) {
          return this._mutationListeners.add(t), () => {
            this._mutationListeners.delete(t);
          };
        }
        onIgnoredChanged(t) {
          return this._ignoredChangeListeners.add(t), () => {
            this._ignoredChangeListeners.delete(t);
          };
        }
        invalidateAllDirectories() {
          this._directoryCache.clear(), this._pathToUri.clear(), this._cacheKeyToTreePath.clear(), this._cacheKeyToDirectoryUri.clear(), this._cacheKeyToEntryPaths.clear(), this._removedTreePaths.clear(), this._pendingInvalidations.clear(), this._pendingMutatedTreePaths.clear(), this._pendingAddMutationsByDirectory.clear(), this._pendingFileChangeEvents = [], this._fileChangeBatchScheduler.cancel();
        }
        refreshCachedDecorations(t) {
          let e = !1;
          for (const n of this._directoryCache.values()) for (const i of n) {
            const r = this._pathToUri.get(i.path);
            if (!r || !t(r)) continue;
            const o = this._fileDecorationService.getDecoration(r, i.isDirectory)?.status;
            i.status !== o && (o !== void 0 ? i.status = o : delete i.status, e = !0);
          }
          return e;
        }
        resolveUriFromPath(t) {
          const e = this._pathToUri.get(t);
          if (e) return e;
          if (!this._removedTreePaths.has(t)) return this._resolveFolderUriFromTreePath(t);
        }
        async getChildren(t) {
          const e = this._workspaceContextService.getWorkspace().folders;
          if (e.length === 0) return [];
          const n = e.length > 1;
          if (t === null) {
            if (n) return e.map(a => ({
              name: a.name,
              path: `${a.name}/`,
              isDirectory: !0
            }));
            const o = e[0];
            return this._resolveDirectoryChildren({
              directoryUri: o.uri,
              rootUri: o.uri,
              rootPrefix: "",
              treePath: t
            });
          }
          let i, r, s;
          if (n) {
            const o = t.split("/")[0],
              a = e.find(c => c.name === o);
            if (!a) return [];
            r = a.uri, s = `${a.name}/`;
            const l = t.slice(s.length);
            i = l ? r.with({
              path: `${r.path}/${l.replace(/\/$/, "")}`
            }) : r;
          } else r = e[0].uri, s = "", i = r.with({
            path: `${r.path}/${t.replace(/\/$/, "")}`
          });
          return this._resolveDirectoryChildren({
            directoryUri: i,
            rootUri: r,
            rootPrefix: s,
            treePath: t
          });
        }
        peekCachedChildren(t) {
          if (t === null) {
            const n = this._workspaceContextService.getWorkspace().folders;
            return n.length !== 1 ? void 0 : this._directoryCache.get(this._toCacheKey(n[0].uri));
          }
          const e = this.resolveUriFromPath(t);
          if (e) return this._directoryCache.get(this._toCacheKey(e));
        }
        _processPendingFileChanges() {
          const t = this._pendingFileChangeEvents;
          if (this._pendingFileChangeEvents = [], t.length === 0) return;
          const e = this._collectGitIgnoreChanges(t);
          if (e.length === 0 && !t.some(s => s.gotAdded() || s.gotDeleted())) return;
          const n = this._pendingInvalidations.size + this._pendingMutatedTreePaths.size;
          e.length > 0 && this._applyGitIgnoreChanges(e);
          let i = 0;
          const r = [];
          for (const s of t) {
            const o = [];
            for (const l of s.rawAdded) this._mightAffectCachedTree(l) && o.push(l);
            const a = [];
            for (const l of s.rawDeleted) this._mightAffectCachedTree(l) && a.push(l);
            (o.length > 0 || a.length > 0) && (r.push({
              event: s,
              added: o,
              deleted: a
            }), i += o.length + a.length);
          }
          if (i > fMt._COARSE_FILE_CHANGES_THRESHOLD) this._applyCoarseFileChanges(r);else for (const {
            event: s,
            added: o,
            deleted: a
          } of r) {
            for (const l of o) {
              const c = this._canonicalizeResource(l);
              if (!this._shouldProcessCachedFileChange(c)) continue;
              const u = Dc(c);
              s.affects(u, hz.ADDED) && this._enqueueCachedAddMutation({
                resource: l,
                onSettled: () => this._scheduleInvalidationFlush()
              });
            }
            for (const l of a) {
              const c = this._canonicalizeResource(l);
              this._shouldProcessCachedFileChange(c) && this._handleCachedResourceRemoved(c);
            }
          }
          this._pendingInvalidations.size + this._pendingMutatedTreePaths.size > n && this._scheduleInvalidationFlush();
        }
        _applyCoarseFileChanges(t) {
          const e = new Set();
          for (const {
            added: n,
            deleted: i
          } of t) {
            for (const r of n) this._isGitMetadataUri(r) || this._queueDirectoryInvalidation(Dc(r));
            for (const r of i) if (!this._isGitMetadataUri(r) && (this._queueDirectoryInvalidation(Dc(r)), this._isCachedDirectory(r))) {
              const s = this._toCacheKey(r);
              e.has(s) || (e.add(s), this._queueDescendantInvalidations(r));
            }
          }
        }
        _scheduleInvalidationFlush() {
          this._flushPendingInvalidations();
        }
        _pendingAddBlocksStructuralUpdate(t) {
          if (this._pendingAddMutationsByDirectory.has(t)) return !0;
          const e = this._cacheKeyToDirectoryUri.get(t);
          if (!e) return !1;
          for (const n of this._pendingAddMutationsByDirectory.keys()) {
            const i = this._cacheKeyToDirectoryUri.get(n);
            if (i && this._uriIdentityService.extUri.isEqualOrParent(e, i)) return !0;
          }
          return !1;
        }
        _pendingAddBlocksMutation(t) {
          if (t === null) return this._pendingAddMutationsByDirectory.size > 0;
          const e = this.resolveUriFromPath(t);
          return e ? this._pendingAddBlocksStructuralUpdate(this._toCacheKey(e)) : !1;
        }
        _takeReadyInvalidations() {
          if (this._pendingAddMutationsByDirectory.size === 0) {
            const e = [...this._pendingInvalidations];
            return this._pendingInvalidations.clear(), e;
          }
          const t = [];
          for (const e of this._pendingInvalidations) this._pendingAddBlocksStructuralUpdate(e) || t.push(e);
          for (const e of t) this._pendingInvalidations.delete(e);
          return t;
        }
        _takeReadyMutations() {
          if (this._pendingAddMutationsByDirectory.size === 0) {
            const e = [...this._pendingMutatedTreePaths];
            return this._pendingMutatedTreePaths.clear(), e;
          }
          const t = [];
          for (const e of this._pendingMutatedTreePaths) this._pendingAddBlocksMutation(e) || t.push(e);
          for (const e of t) this._pendingMutatedTreePaths.delete(e);
          return t;
        }
        _collectGitIgnoreChanges(t) {
          const e = [...this._glassIgnoreTreeService.getKnownIgnoreFileUris()];
          for (const s of this._workspaceContextService.getWorkspace().folders) e.push(js(s.uri, ".gitignore"));
          for (const s of this._cacheKeyToDirectoryUri.values()) e.push(js(s, ".gitignore"));
          const n = [],
            i = new Set(),
            r = s => {
              const o = s.toString();
              i.has(o) || (i.add(o), n.push(s));
            };
          for (const s of t) {
            for (const o of e) i.has(o.toString()) || s.contains(o, hz.ADDED, hz.UPDATED, hz.DELETED) && r(o);
            for (const o of [s.rawAdded, s.rawUpdated, s.rawDeleted]) for (const a of o) Ta(a) === ".gitignore" && r(a);
          }
          return n;
        }
        _applyGitIgnoreChanges(t) {
          const e = new Set(),
            n = new Set(),
            i = this._workspaceContextService.getWorkspace().folders;
          for (const r of t) {
            const s = Dc(r);
            let o = !1;
            for (const a of i) if (this._uriIdentityService.extUri.isEqualOrParent(s, a.uri)) {
              o = !0, this._glassIgnoreTreeService.invalidateSubtree({
                rootUri: a.uri,
                directoryUri: s
              });
              for (const [l, c] of this._cacheKeyToDirectoryUri) {
                if (!this._uriIdentityService.extUri.isEqualOrParent(c, s) || n.has(l)) continue;
                const u = this._cacheKeyToTreePath.get(l);
                if (u === void 0) continue;
                e.add(u), this._refreshCachedIgnoredState({
                  cacheKey: l,
                  rootUri: a.uri,
                  directoryUri: c
                }) && n.add(l);
              }
            }
            o || (this._glassIgnoreTreeService.clearAll(), e.clear(), e.add(null));
          }
          for (const r of e) this._notifyIgnoredChanged(r);
        }
        _refreshCachedIgnoredState({
          cacheKey: t,
          rootUri: e,
          directoryUri: n
        }) {
          const i = this._directoryCache.get(t);
          if (!i) return !1;
          const r = [];
          for (const s of i) {
            const o = this._pathToUri.get(s.path);
            if (!o) return !1;
            r.push({
              resource: o,
              isDirectory: s.isDirectory
            });
          }
          return this._resolveIgnoredAsync({
            cacheKey: t,
            entries: i,
            children: r,
            rootUri: e,
            directoryUri: n
          }), !0;
        }
        _queueDirectoryInvalidation(t) {
          const e = this._toCacheKey(t);
          this._directoryCache.has(e) && (this._pendingInvalidations.add(e), this._queueAncestorInvalidations(t));
        }
        _queueAncestorInvalidations(t) {
          const e = this._toCacheKey(t);
          let n = t,
            i = Dc(t);
          for (;;) {
            const r = this._toCacheKey(i);
            if (r === e) return;
            const s = this._directoryCache.get(r);
            s && (s[this._findCachedEntryIndex(s, n)]?.children !== void 0 || s.length === 1) && this._pendingInvalidations.add(r);
            const o = Dc(i);
            if (this._toCacheKey(o) === r) return;
            n = i, i = o;
          }
        }
        _handleCachedResourceRemoved(t) {
          this._markTreePathsRemovedForResource(t);
          const e = this._applyCachedDeleteMutation(t);
          e || (this._queueDirectoryInvalidation(Dc(t)), this._isCachedDirectory(t) && this._queueDirectoryInvalidation(t)), (e?.isDirectory || this._isCachedDirectory(t)) && this._queueDescendantInvalidations(t);
        }
        _isGitMetadataUri(t) {
          const e = this._getWorkspaceRootUri(t);
          if (!e) return !1;
          const n = e.path,
            i = `${n}/.git/`;
          return t.path === `${n}/.git` || t.path.startsWith(i);
        }
        _isCachedDirectory(t) {
          return this._directoryCache.has(this._toCacheKey(t));
        }
        _hasCachedParentDirectory(t) {
          return this._directoryCache.has(this._toCacheKey(Dc(t)));
        }
        _shouldProcessCachedFileChange(t) {
          return this._isGitMetadataUri(t) ? !1 : this._hasCachedParentDirectory(t) || this._isCachedDirectory(t);
        }
        _mightAffectCachedTree(t) {
          return this._hasCachedParentDirectory(t) || this._isCachedDirectory(t);
        }
        _enqueueCachedAddMutation({
          resource: t,
          stat: e,
          onSettled: n
        }) {
          const i = this._toCacheKey(Dc(t)),
            r = this._pendingAddMutationsByDirectory.get(i);
          let s;
          s = (r ?? Promise.resolve()).catch(() => {}).then(async () => {
            try {
              (await this._applyCachedAddMutation(t, e)) || this._queueDirectoryInvalidation(Dc(t));
            } catch {
              this._queueDirectoryInvalidation(Dc(t));
            }
          }).finally(() => {
            this._pendingAddMutationsByDirectory.get(i) === s && this._pendingAddMutationsByDirectory.delete(i), n();
          }), this._pendingAddMutationsByDirectory.set(i, s);
        }
        _queueDescendantInvalidations(t) {
          for (const [e, n] of this._cacheKeyToDirectoryUri) this._uriIdentityService.extUri.isEqualOrParent(n, t) && this._pendingInvalidations.add(e);
        }
        _markTreePathsRemovedForResource(t) {
          for (const [e, n] of this._pathToUri) (this._uriIdentityService.extUri.isEqual(n, t) || this._uriIdentityService.extUri.isEqualOrParent(n, t)) && this._removedTreePaths.add(e);
        }
        _flushPendingInvalidations() {
          const t = this._takeReadyInvalidations(),
            e = this._takeReadyMutations();
          if (t.length === 0 && e.length === 0) return;
          const n = new Set();
          for (const i of t) {
            if (!this._directoryCache.has(i)) continue;
            const r = this._cacheKeyToTreePath.get(i);
            this._dropCachedDirectory(i), r !== void 0 && n.add(r);
          }
          for (const i of n) this._notifyDirectoryInvalidated(i);
          for (const i of e) this._notifyDirectoryMutated(i);
        }
        _notifyDirectoryInvalidated(t) {
          for (const e of this._invalidationListeners) e(t);
        }
        _notifyDirectoryMutated(t) {
          for (const e of this._mutationListeners) e(t);
        }
        _notifyIgnoredChanged(t) {
          for (const e of this._ignoredChangeListeners) e(t);
        }
        _handleWorkspaceFoldersChanged() {
          this.invalidateAllDirectories(), this._notifyDirectoryInvalidated(null);
        }
        _handleFileTreeConfigChange({
          affectsFilesExclude: t,
          affectsGitIgnoreBehavior: e
        }) {
          const n = new Set();
          for (const i of this._cacheKeyToTreePath.values()) i !== void 0 && n.add(i);
          t && this._updateFilesExcludeExpression(), e && this._glassIgnoreTreeService.clearAll(), this.invalidateAllDirectories(), this._notifyDirectoryInvalidated(null);
          for (const i of n) i !== null && this._notifyDirectoryInvalidated(i);
        }
        _updateFilesExcludeExpression() {
          const e = this._configurationService.getValue()?.files?.exclude;
          this._filesExclude = e && Object.keys(e).length > 0 ? ACe(e) : void 0;
        }
        _resolveFolderUriFromTreePath(t) {
          const e = this._workspaceContextService.getWorkspace().folders;
          if (e.length === 0) return;
          const n = t.replace(/\/+$/, "");
          if (n === "") return e.length === 1 ? e[0].uri : void 0;
          if (e.length > 1) {
            const i = n.indexOf("/"),
              r = i === -1 ? n : n.slice(0, i),
              s = e.find(a => a.name === r);
            if (!s) return;
            const o = i === -1 ? "" : n.slice(i + 1);
            return o === "" ? s.uri : js(s.uri, o);
          }
          return js(e[0].uri, n);
        }
        async _resolveDirectoryChildren({
          directoryUri: t,
          rootUri: e,
          rootPrefix: n,
          treePath: i
        }) {
          const r = this._toCacheKey(t),
            s = this._directoryCache.get(r);
          if (s) return s;
          const o = await this._fileService.resolve(t, {
            resolveMetadata: !1,
            resolveSingleChildDescendants: !0
          });
          return this._ingestResolvedStat({
            stat: o,
            rootUri: e,
            rootPrefix: n,
            treePath: i,
            directoryUri: t
          });
        }
        _ingestResolvedStat({
          stat: t,
          rootUri: e,
          rootPrefix: n,
          treePath: i,
          directoryUri: r
        }) {
          const s = this._toCacheKey(r),
            o = t.children ?? [],
            a = new Set(o.map(h => h.name)),
            l = o.filter(h => {
              if (!this._filesExclude) return !0;
              const p = hD(e, h.resource);
              return p ? !this._filesExclude(p, h.name, f => a.has(f)) : !0;
            }).sort((h, p) => h.isDirectory !== p.isDirectory ? h.isDirectory ? -1 : 1 : h.name.localeCompare(p.name)),
            c = [],
            u = [],
            d = [];
          for (const h of l) {
            const p = hD(e, h.resource);
            if (!p) continue;
            const f = p.replace(/\\/g, "/"),
              g = n ? `${n}${f}` : f;
            if (h.isDirectory) {
              const _ = `${g}/`,
                b = h.children !== void 0 ? this._ingestResolvedStat({
                  stat: h,
                  rootUri: e,
                  rootPrefix: n,
                  treePath: _,
                  directoryUri: h.resource
                }) : void 0;
              c.push({
                name: h.name,
                path: _,
                isDirectory: !0,
                ignored: !1,
                ...(b !== void 0 ? {
                  children: b
                } : {})
              }), this._pathToUri.set(_, this._canonicalizeResource(h.resource)), this._removedTreePaths.delete(_), d.push(_);
            } else c.push({
              name: h.name,
              path: g,
              isDirectory: !1,
              ignored: !1
            }), this._pathToUri.set(g, this._canonicalizeResource(h.resource)), this._removedTreePaths.delete(g), d.push(g);
            u.push({
              resource: h.resource,
              isDirectory: h.isDirectory
            });
          }
          return c.forEach((h, p) => {
            const f = u[p];
            if (!f) return;
            const g = this._fileDecorationService.getDecoration(f.resource, h.isDirectory);
            g && (h.status = g.status);
          }), this._directoryCache.set(s, c), this._cacheKeyToTreePath.set(s, i), this._cacheKeyToDirectoryUri.set(s, r), this._cacheKeyToEntryPaths.set(s, d), this._resolveIgnoredAsync({
            cacheKey: s,
            entries: c,
            children: u,
            rootUri: e,
            directoryUri: r
          }), c;
        }
        _resolveIgnoredAsync({
          cacheKey: t,
          entries: e,
          children: n,
          rootUri: i,
          directoryUri: r
        }) {
          this._glassIgnoreTreeService.getIgnoredStates({
            rootUri: i,
            directoryUri: r,
            children: n
          }).then(s => {
            let o = !1;
            if (e.forEach((a, l) => {
              const c = s[l] ?? !1;
              a.ignored !== c && (a.ignored = c, o = !0);
            }), o && this._directoryCache.get(t) === e) {
              const a = this._cacheKeyToTreePath.get(t);
              a !== void 0 && this._notifyIgnoredChanged(a);
            }
          }).catch(() => {});
        }
        _canonicalizeResource(t) {
          return this._uriIdentityService.asCanonicalUri(t);
        }
        _findCachedEntryIndex(t, e) {
          const n = this._canonicalizeResource(e);
          return t.findIndex(i => {
            const r = this._pathToUri.get(i.path);
            return r !== void 0 && this._uriIdentityService.extUri.isEqual(r, n);
          });
        }
        _toCacheKey(t) {
          return this._uriIdentityService.extUri.getComparisonKey(t);
        }
        _getWorkspaceRootUri(t) {
          return this._workspaceContextService.getWorkspace().folders.find(e => this._uriIdentityService.extUri.isEqualOrParent(t, e.uri))?.uri;
        }
        _compareEntries(t, e) {
          return t.isDirectory !== e.isDirectory ? t.isDirectory ? -1 : 1 : t.name.localeCompare(e.name);
        }
        async _applyCachedAddMutation(t, e) {
          const n = Dc(t),
            i = this._toCacheKey(n),
            r = this._getWorkspaceRootUri(t);
          if (!r) return !1;
          let s;
          try {
            s = e ?? (await this._fileService.resolve(t, {
              resolveMetadata: !1
            }));
          } catch {
            return !1;
          }
          if (typeof s.isDirectory != "boolean") return !1;
          const o = s.isDirectory,
            a = this._directoryCache.get(i),
            l = this._cacheKeyToTreePath.get(i);
          if (!a || l === void 0) return !1;
          const c = this._canonicalizeResource(t),
            u = s.name ?? Ta(t),
            d = l === null ? u : `${l}${u}`,
            h = o ? `${d}/` : d,
            p = this._findCachedEntryIndex(a, c);
          if (p >= 0) return this._pathToUri.set(a[p].path, c), this._removedTreePaths.delete(a[p].path), !0;
          if (this._filesExclude) {
            const S = hD(r, t);
            if (!S || S.startsWith("..")) return !1;
            const k = new Set(a.map(T => T.name));
            if (k.add(u), this._filesExclude(S.replace(/\\/g, "/"), u, T => k.has(T))) return !0;
          }
          let f = !1;
          try {
            const [S] = await this._glassIgnoreTreeService.getIgnoredStates({
              rootUri: r,
              directoryUri: n,
              children: [{
                resource: t,
                isDirectory: o
              }]
            });
            f = S ?? !1;
          } catch {
            return !1;
          }
          const g = {
              name: u,
              path: h,
              isDirectory: o,
              ignored: f
            },
            _ = this._fileDecorationService.getDecoration(t, o);
          _ && (g.status = _.status);
          const b = [...a],
            y = b.findIndex(S => this._compareEntries(g, S) < 0);
          return y < 0 ? b.push(g) : b.splice(y, 0, g), this._directoryCache.set(i, b), this._pathToUri.set(h, c), this._removedTreePaths.delete(h), this._cacheKeyToEntryPaths.set(i, b.map(S => S.path)), this._queueAncestorInvalidations(n), this._pendingMutatedTreePaths.add(l), !0;
        }
        _applyCachedDeleteMutation(t) {
          const e = Dc(t),
            n = this._toCacheKey(e),
            i = this._directoryCache.get(n),
            r = this._cacheKeyToTreePath.get(n);
          if (!i || r === void 0) return;
          const s = this._findCachedEntryIndex(i, t);
          if (s < 0) return;
          const o = i[s],
            a = [...i];
          a.splice(s, 1), this._directoryCache.set(n, a), this._pathToUri.delete(o.path);
          const l = this._cacheKeyToEntryPaths.get(n);
          return l && this._cacheKeyToEntryPaths.set(n, l.filter(c => c !== o.path)), this._queueAncestorInvalidations(e), this._pendingMutatedTreePaths.add(r), {
            isDirectory: o.isDirectory
          };
        }
        _dropCachedDirectory(t) {
          this._directoryCache.delete(t), this._cacheKeyToTreePath.delete(t), this._cacheKeyToDirectoryUri.delete(t);
          const e = this._cacheKeyToEntryPaths.get(t);
          if (e) {
            for (const n of e) this._pathToUri.delete(n);
            this._cacheKeyToEntryPaths.delete(t);
          }
        }
      }, fMt._FILE_CHANGES_BATCH_DEBOUNCE_MS = 500, fMt._COARSE_FILE_CHANGES_THRESHOLD = 100, fMt = Ae([F(0, a_), F(1, J_), F(2, bL), F(3, YBe), F(4, LSc), F(5, oji)], fMt), Cn(OSc, fMt, 1);
    }
  }),
  oXe,
  d9n,
  unn = L({
    "glass-file-tree-service.js"() {
      "use strict";

      E(), Rt(), Xn(), qt(), Ve(), Yi(), Rr(), Sn(), Un(), kt(), Sd(), KO(), NSc(), MGC(), oXe = Qn("glassFileTreeService"), d9n = class extends at {
        constructor(t, e, n, i) {
          super(), this._controllers = new Map(), this._onDidRequestReveal = this._register(new Ze()), this._revealRequestId = 0, this.onDidRequestReveal = this._onDidRequestReveal.event, this._workspaceContextService = t, this._configurationService = e, this._modelService = n;
          const r = this._modelService.onDirectoryInvalidated(p => {
            for (const f of this._controllers.values()) p === null ? f.refreshRoots() : f.invalidateLoadedDirectory(p);
          });
          this._register({
            dispose: r
          });
          const s = this._modelService.onDirectoryMutated(p => {
            for (const f of this._controllers.values()) f.applyDirectoryMutationRefresh(p);
          });
          this._register({
            dispose: s
          });
          const o = new Set(),
            a = this._register(new Wu(() => {
              const p = [...o];
              o.clear();
              for (const f of p) for (const g of this._controllers.values()) g.applyIgnoredRefresh(f);
            }, d9n._IGNORED_REFRESH_DEBOUNCE_MS)),
            l = this._modelService.onIgnoredChanged(p => {
              o.add(p), a.isScheduled() || a.schedule();
            });
          this._register({
            dispose: l
          }), this._register(this._configurationService.onDidChangeConfiguration(p => {
            p.affectsConfiguration("explorer.compactFolders") && this._updateControllerCompactFolders();
          }));
          let c,
            u = [];
          const d = () => {
              c = void 0;
              const p = u;
              u = [];
              const f = g => p.some(_ => _(g));
              if (this._modelService.refreshCachedDecorations(f)) for (const g of this._controllers.values()) g.applyDecorationRefresh();
            },
            h = i.onDidChange(p => {
              u.push(f => p.affectsResource(f)), c === void 0 && (c = setTimeout(d, 100));
            });
          this._register(h), this._register({
            dispose: () => {
              c !== void 0 && clearTimeout(c);
            }
          });
        }
        getController(t) {
          let e = this._controllers.get(t);
          return e || (e = new c$r({
            resolver: this._modelService,
            sortMode: "alphabetical",
            compactFolders: this._isCompactFoldersEnabled()
          }), this._controllers.set(t, e), e.loadRoots()), e;
        }
        releaseController(t) {
          this._controllers.delete(t);
        }
        async refreshAll() {
          this._modelService.invalidateAllDirectories();
          for (const t of this._controllers.values()) await t.refreshAll();
        }
        requestReveal(t, e) {
          this._revealRequestId += 1;
          const n = {
            uri: t,
            requestId: this._revealRequestId,
            ownerAgentId: e
          };
          return this._revealRequest = n, this._onDidRequestReveal.fire(n), n;
        }
        getRevealRequest() {
          return this._revealRequest;
        }
        clearRevealRequest(t) {
          t !== void 0 && this._revealRequest?.requestId !== t || (this._revealRequest = void 0);
        }
        _isCompactFoldersEnabled() {
          return this._configurationService.getValue("explorer.compactFolders") ?? !1;
        }
        _updateControllerCompactFolders() {
          const t = this._isCompactFoldersEnabled();
          for (const e of this._controllers.values()) e.setCompactFolders(t);
        }
        resolveUriFromPath(t) {
          return this._modelService.resolveUriFromPath(t);
        }
        computeDisplayPath(t) {
          if (t) try {
            const e = st.parse(t);
            if (e.scheme === Mt.untitled) return Ta(e);
            const n = this._workspaceContextService.getWorkspace().folders;
            for (const i of n) {
              const r = hD(i.uri, e);
              if (r && !r.startsWith("..")) return n.length > 1 ? `${i.name}/${r}` : r;
            }
            return e.fsPath || t;
          } catch {
            return t;
          }
        }
        computeWorkspaceTreePath(t) {
          const e = this._workspaceContextService.getWorkspace().folders;
          for (const n of e) {
            const i = hD(n.uri, t);
            if (!i || i.startsWith("..")) continue;
            const r = i.replaceAll("\\", "/").replace(/\/+$/u, "");
            if (r) return e.length > 1 ? `${n.name}/${r}` : r;
          }
        }
      }, d9n._IGNORED_REFRESH_DEBOUNCE_MS = 300, d9n = Ae([F(0, J_), F(1, bL), F(2, OSc), F(3, oji)], d9n), Cn(oXe, d9n, 2);
    }
  })