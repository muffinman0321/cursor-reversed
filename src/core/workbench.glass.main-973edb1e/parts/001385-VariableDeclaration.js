var B_p,
  U_p,
  wO,
  j_p,
  $_p,
  l$r,
  c$r,
  wRa = L({
    "file-tree-controller.js"() {
      "use strict";

      E(), N_p(), B_p = Object.defineProperty, U_p = (t, e, n) => e in t ? B_p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, wO = (t, e, n) => U_p(t, typeof e != "symbol" ? e + "" : e, n), j_p = 7, $_p = .4, l$r = class Lir {
        constructor({
          resolver: e,
          sortMode: n,
          compactFolders: i = !1
        }) {
          wO(this, "_resolver"), wO(this, "_sortMode"), wO(this, "_compactFolders"), wO(this, "_roots"), wO(this, "_knownFileCount", 0), wO(this, "_rootsLoading", !1), wO(this, "_pathPreloadingCount", 0), wO(this, "_rememberedScrollTop"), wO(this, "_activeFilePath"), wO(this, "_loaded", new Set()), wO(this, "_loading", new Set()), wO(this, "_loadingTimers", new Map()), wO(this, "_expanded", new Set()), wO(this, "_nodeByPath", new Map()), wO(this, "_compactParentByPath", new Map()), wO(this, "_elements", new Map()), wO(this, "_refocusPath", null), wO(this, "selection", new kRa()), wO(this, "_listeners", new Set()), wO(this, "_version", 0), wO(this, "_batchDepth", 0), wO(this, "_batchDirty", !1), wO(this, "_cachedVisibleRows"), wO(this, "_cachedStructureVersion", -1), wO(this, "_structureVersion", 0), this._resolver = e, this._sortMode = n, this._compactFolders = i;
        }
        subscribe(e) {
          return this._listeners.add(e), () => {
            this._listeners.delete(e);
          };
        }
        _notify() {
          if (this._batchDepth > 0) {
            this._batchDirty = !0;
            return;
          }
          if (this._version++, this.selection.selectedPaths.size > 0) {
            const e = new Set(this.getVisibleRows().map(n => n.node.path));
            this.selection.pruneToValid(e);
          }
          this._listeners.forEach(e => {
            e();
          });
        }
        _beginBatch() {
          this._batchDepth++;
        }
        _endBatch() {
          this._batchDepth--, this._batchDepth === 0 && this._batchDirty && (this._batchDirty = !1, this._notify());
        }
        _invalidateVisibleRowsCache() {
          this._structureVersion++;
        }
        get version() {
          return this._version;
        }
        setResolver(e) {
          this._resolver = e;
        }
        setSortMode(e) {
          this._sortMode = e;
        }
        async setCompactFolders(e) {
          this._compactFolders !== e && (this._compactFolders = e, this._roots && (await this._recomputeLoadedTree()));
        }
        async _recomputeLoadedTree() {
          if (this._roots) try {
            await this.refreshRoots(), this._compactFolders || this._compactParentByPath.clear();
            const e = [...this._loaded];
            for (const n of e) this._expanded.has(n) && (await this.applyDirectoryMutationRefresh(n));
          } catch {}
        }
        setActiveFilePath(e) {
          return this._activeFilePath === e ? !1 : (this._activeFilePath = e, this._rememberedScrollTop = void 0, this._notify(), !0);
        }
        rememberScrollTop(e) {
          this._rememberedScrollTop = e;
        }
        getRememberedScrollTop() {
          return this._rememberedScrollTop;
        }
        getPreferredScrollTop({
          activeFilePath: e,
          preferActiveFile: n,
          currentScrollTop: i,
          rowPitch: r,
          viewportHeight: s,
          scrollHeight: o,
          revealOffsetRows: a
        }) {
          const l = s > 0 && r > 0 && o > 0,
            c = Math.max(0, o - s);
          if (this._rememberedScrollTop !== void 0 && !n) return Math.min(c, Math.max(0, this._rememberedScrollTop));
          if (!e || !l) return;
          const d = this.getVisibleRows().findIndex(b => b.node.path === e);
          if (d < 0) return;
          const h = d * r;
          if (a !== void 0) return Math.min(c, Math.max(0, h - a * r));
          const p = h + r,
            f = Math.max(0, i),
            g = f + s;
          return n && h >= f && p <= g ? void 0 : h + r <= s ? 0 : Math.min(c, Math.max(0, h - (s - r) / 2));
        }
        get roots() {
          return this._roots;
        }
        get knownFileCount() {
          return this._knownFileCount;
        }
        get isRootsLoading() {
          return this._rootsLoading;
        }
        get isPathPreloading() {
          return this._pathPreloadingCount > 0;
        }
        async _waitForRootsLoadingToFinish() {
          this._rootsLoading && (await new Promise(e => {
            const n = this.subscribe(() => {
              this._rootsLoading || (n(), e());
            });
            this._rootsLoading || (n(), e());
          }));
        }
        async loadRoots() {
          if (!this._roots) {
            if (this._rootsLoading) {
              await this._waitForRootsLoadingToFinish();
              return;
            }
            this._rootsLoading = !0, this._notify();
            try {
              const e = await this._resolver.getChildren(null),
                n = await this._createRootNodes(e);
              lwn(n), this._roots = n, this._rebuildNodeIndex(), this._invalidateVisibleRowsCache();
            } catch {
              this._roots = [], this._rebuildNodeIndex(), this._invalidateVisibleRowsCache();
            } finally {
              this._rootsLoading = !1, this._notify();
            }
          }
        }
        async refreshRoots() {
          if (this._rootsLoading && (await this._waitForRootsLoadingToFinish()), !!this._roots) try {
            const e = await this._resolver.getChildren(null),
              n = await this._createRootNodes(e);
            lwn(n);
            const i = new Map();
            for (const r of this._roots) this._expanded.has(r.path) && r.children !== void 0 && i.set(r.path, r);
            for (const r of n) {
              const s = i.get(r.path);
              s?.children !== void 0 && (r.children = s.children, r.ignored && s.children.length > 0 && this._markChildrenIgnored(s.children));
            }
            this._roots = n, this._pruneStaleDirectoryState(n), this._pruneStaleCompactMappings(n), this._rebuildNodeIndex(), this._invalidateVisibleRowsCache(), this._evictCollapsedLoadedDirectories(), this._notify();
          } catch {}
        }
        _pruneStaleDirectoryState(e) {
          const n = Lir._collectDirectoryPaths(e);
          for (const i of this._compactParentByPath.keys()) n.add(i);
          for (const i of this._loaded) n.has(i) || this._loaded.delete(i);
          for (const i of this._expanded) n.has(i) || this._expanded.delete(i);
        }
        _pruneStaleCompactMappings(e) {
          const n = Lir._collectDirectoryPaths(e);
          for (const [i, r] of this._compactParentByPath) r !== null && !n.has(r) && this._compactParentByPath.delete(i);
        }
        static _collectDirectoryPaths(e) {
          const n = new Set(),
            i = r => {
              for (const s of r) s.children && (n.add(s.path), i(s.children));
            };
          return i(e), n;
        }
        _markChildrenIgnored(e) {
          let n = !1;
          for (const i of e) i.ignored || (i.ignored = !0, n = !0), i.children && this._markChildrenIgnored(i.children) && (n = !0);
          return n;
        }
        _usesNestedResolution() {
          return this._resolver.resolvesSingleChildDescendants === !0;
        }
        _mapEntriesToNodes(e, n) {
          return e.map(i => {
            const r = {
              segments: [i.name],
              path: i.path,
              ignored: !!i.ignored,
              status: i.status
            };
            return i.isDirectory && (n && i.children !== void 0 ? (r.children = this._mapEntriesToNodes(i.children, n), this._loaded.add(i.path)) : r.children = []), r;
          });
        }
        _createRootNodes(e) {
          const n = this._compactFolders && this._usesNestedResolution(),
            i = a$r(this._mapEntriesToNodes(e, n), this._sortMode);
          return this._compactFolders ? (this._clearCompactMappingsUnder(null), this._compactDirectoryChildren(i, null)) : Promise.resolve(i);
        }
        _clearCompactMappingsUnder(e) {
          if (e === null) {
            this._compactParentByPath.clear();
            return;
          }
          for (const n of this._compactParentByPath.keys()) n.startsWith(e) && this._compactParentByPath.delete(n);
        }
        _getCompactRefreshPath(e) {
          return this._compactParentByPath.has(e) ? this._compactParentByPath.get(e) : e;
        }
        async _createDirectoryChildNodes({
          entries: e,
          parentPath: n
        }) {
          const i = this._compactFolders && this._usesNestedResolution();
          let r = a$r(this._mapEntriesToNodes(e, i), this._sortMode);
          return this._compactFolders && (r = await this._compactDirectoryChildren(r, n)), lwn(r), r;
        }
        async _compactDirectoryChildren(e, n) {
          const i = [];
          for (const r of e) {
            if (!J_i(r)) {
              i.push(r);
              continue;
            }
            i.push(await this._compactDirectoryNode(r, n));
          }
          return i;
        }
        async _compactDirectoryNode(e, n) {
          if (this._usesNestedResolution()) return this._compactDirectoryNodeFromNested(e, n);
          let i = e,
            r;
          const s = [...i.segments],
            o = [];
          for (;;) {
            let a;
            if (r !== void 0) a = r;else try {
              const u = await this._resolver.getChildren(i.path);
              this._loaded.add(i.path), a = a$r(L_p(u), this._sortMode);
            } catch {
              a = [];
            }
            r = void 0;
            const l = a.length === 1 ? a[0] : void 0;
            if (!l || !J_i(l)) {
              i.children = [], this._loaded.delete(i.path);
              break;
            }
            let c;
            try {
              const u = await this._resolver.getChildren(l.path);
              this._loaded.add(l.path), c = a$r(L_p(u), this._sortMode);
            } catch {
              c = [];
            }
            o.push(i.path), s.push(...l.segments), l.children = c, i = l, r = c;
          }
          for (const a of o) this._compactParentByPath.set(a, n);
          return {
            ...i,
            segments: s
          };
        }
        _compactDirectoryNodeFromNested(e, n) {
          let i = e;
          const r = [...i.segments],
            s = [];
          for (;;) {
            const o = i.children,
              a = o.length === 1 ? o[0] : void 0;
            if (!a || !J_i(a)) break;
            s.push(i.path), r.push(...a.segments), i = a;
          }
          for (const o of s) this._compactParentByPath.set(o, n);
          return {
            ...i,
            segments: r
          };
        }
        async preloadPath(e) {
          if (e) {
            this._pathPreloadingCount++, this._notify();
            try {
              this._roots || (await this.loadRoots()), await this.expandPath(e);
            } finally {
              this._pathPreloadingCount = Math.max(0, this._pathPreloadingCount - 1), this._notify();
            }
          }
        }
        isExpanded(e) {
          return this._expanded.has(e);
        }
        isLoading(e) {
          return this._loading.has(e);
        }
        invalidateLoadedDirectory(e) {
          const n = this._getCompactRefreshPath(e);
          if (n === null) {
            this.refreshRoots();
            return;
          }
          this._loaded.has(n) && (this._loaded.delete(n), this._expanded.has(n) && this._loadChildren(n));
        }
        async applyDirectoryMutationRefresh(e) {
          if (!this._roots) return;
          if (e === null) {
            await this.refreshRoots();
            return;
          }
          if (e = this._getCompactRefreshPath(e), e === null) {
            await this.refreshRoots();
            return;
          }
          if (!this._loaded.has(e) || !this._expanded.has(e)) return;
          const n = this._findNode(e);
          if (n) try {
            const r = this._resolver.peekCachedChildren?.(e) ?? (await this._resolver.getChildren(e));
            await this._replaceDirectoryChildren(n, r), this._loaded.add(e), this._rebuildNodeIndex(), this._invalidateVisibleRowsCache(), this._evictCollapsedLoadedDirectories(), this._notify();
          } catch {}
        }
        reconcileOnFocus() {
          this.refreshRoots();
          for (const e of this._loaded) this._expanded.has(e) && this.applyDirectoryMutationRefresh(e);
        }
        async refreshAll() {
          await this.refreshRoots();
          for (const e of [...this._expanded]) {
            const n = this._findNode(e);
            if (n) try {
              const i = await this._resolver.getChildren(e);
              await this._replaceDirectoryChildren(n, i), this._loaded.add(e), this._rebuildNodeIndex(), this._invalidateVisibleRowsCache(), this._notify();
            } catch {}
          }
          this._evictCollapsedLoadedDirectories();
        }
        _evictCollapsedLoadedDirectories() {
          for (const e of [...this._loaded]) this._expanded.has(e) || this._loaded.delete(e);
        }
        async applyIgnoredRefresh(e) {
          if (!this._roots) return;
          if (this._compactFolders && e !== null) {
            await this.applyDirectoryMutationRefresh(this._getCompactRefreshPath(e));
            return;
          }
          const n = async s => {
            const o = this._resolver.peekCachedChildren?.(s);
            return o || this._resolver.getChildren(s);
          };
          let i = !1;
          const r = (s, o) => {
            const a = !!o.ignored;
            s.ignored !== a && (s.ignored = a, i = !0);
          };
          if (e === null) {
            const s = await n(null),
              o = new Map(s.map(a => [a.path, a]));
            for (const a of this._roots) {
              const l = o.get(a.path);
              l && r(a, l), !(!a.children || a.children.length === 0) && (a.ignored ? this._markChildrenIgnored(a.children) && (i = !0) : lwn(a.children) && (i = !0));
            }
          } else if (this._loaded.has(e)) {
            const s = this._findNode(e);
            if (s?.children && s.children.length > 0) {
              const o = this._parentDirectoryPath(e),
                l = (await n(o)).find(d => d.path === e);
              l && r(s, l);
              const c = await n(e),
                u = new Map(c.map(d => [d.path, d]));
              for (const d of s.children) {
                const h = u.get(d.path);
                h && r(d, h);
              }
              s.ignored ? this._markChildrenIgnored(s.children) && (i = !0) : lwn(s.children) && (i = !0);
            }
          }
          i && this._notify();
        }
        _parentDirectoryPath(e) {
          const n = e.endsWith("/") ? e.slice(0, -1) : e,
            i = n.lastIndexOf("/");
          if (i < 0) return null;
          const r = n.slice(0, i + 1);
          return r.length > 0 ? r : null;
        }
        async applyDecorationRefresh() {
          if (!this._roots) return;
          if (this._compactFolders) {
            await this._recomputeLoadedTree();
            return;
          }
          let e = !1;
          const n = (s, o) => {
              const a = o.status;
              s.status !== a && (e = !0, a !== void 0 ? s.status = a : delete s.status);
            },
            i = await this._resolver.getChildren(null),
            r = new Map(i.map(s => [s.path, s]));
          for (const s of this._roots) {
            const o = r.get(s.path);
            o && n(s, o);
          }
          for (const s of this._loaded) {
            const o = this._findNode(s);
            if (!o?.children || o.children.length === 0) continue;
            const a = await this._resolver.getChildren(s),
              l = new Map(a.map(c => [c.path, c]));
            for (const c of o.children) {
              const u = l.get(c.path);
              u && n(c, u);
            }
          }
          e && this._notify();
        }
        async toggle(e) {
          if (this._expanded.has(e)) {
            this._expanded.delete(e), this._invalidateVisibleRowsCache(), this._notify();
            return;
          }
          this._expanded.add(e), this._invalidateVisibleRowsCache(), this._loaded.has(e) ? this._notify() : await this._loadChildren(e);
        }
        async toggleDirectorySiblings(e) {
          const n = this._findSiblingNodes(e);
          if (!n) return;
          const i = n.find(a => a.path === e);
          if (!i || !J_i(i)) return;
          const r = !this._expanded.has(e),
            s = n.filter(J_i),
            o = [];
          for (const a of s) r ? this._expanded.has(a.path) || (this._expanded.add(a.path), o.push(a)) : this._expanded.delete(a.path);
          this._invalidateVisibleRowsCache(), this._notify();
          for (const a of o) this._loaded.has(a.path) || (await this._loadChildren(a.path, a));
        }
        async _loadChildren(e, n) {
          const i = setTimeout(() => {
            this._loadingTimers.get(e) === i && (this._loadingTimers.delete(e), this._loading.add(e), this._notify());
          }, Lir._LOADING_INDICATOR_DELAY_MS);
          this._loadingTimers.set(e, i);
          try {
            const r = await this._resolver.getChildren(e),
              s = this._findNode(e),
              o = n ?? s;
            o && (await this._replaceDirectoryChildren(o, r)), this._loaded.add(e), this._rebuildNodeIndex(), this._invalidateVisibleRowsCache(), this._prefetchChildDirectories(o?.children ?? []);
          } catch {
            const r = n ?? this._findNode(e);
            r && (r.children = []), this._loaded.add(e), this._rebuildNodeIndex(), this._invalidateVisibleRowsCache();
          } finally {
            const r = this._loadingTimers.get(e);
            r !== void 0 && (clearTimeout(r), this._loadingTimers.delete(e)), this._loading.delete(e), this._notify();
          }
        }
        _prefetchChildDirectories(e) {
          let n = 0;
          for (const i of e) {
            if (n >= Lir._PREFETCH_BATCH_LIMIT) break;
            i.children && !this._loaded.has(i.path) && (this._resolver.getChildren(i.path).catch(() => {}), n++);
          }
        }
        async _replaceDirectoryChildren(e, n) {
          this._clearCompactMappingsUnder(e.path);
          const i = await this._createDirectoryChildNodes({
            entries: n,
            parentPath: e.path
          });
          if (e.children && e.children.length > 0) {
            const r = new Map();
            for (const s of e.children) s.children && s.children.length > 0 && this._expanded.has(s.path) && r.set(s.path, s);
            if (r.size > 0) for (const s of i) {
              const a = r.get(s.path)?.children;
              a && (s.children = a, s.ignored && a.length > 0 && this._markChildrenIgnored(a));
            }
          }
          if (e.children = i.length > 0 ? i : [], e.ignored) for (const r of e.children) r.ignored = !0;else e.children.length > 0 && (e.ignored = e.children.every(r => r.ignored));
        }
        _findNode(e) {
          const n = this._nodeByPath.get(e);
          if (n) return n;
          if (!this._roots) return;
          const i = r => {
            for (const s of r) {
              if (s.path === e) return s;
              if (s.children) {
                const o = i(s.children);
                if (o) return o;
              }
            }
          };
          return i(this._roots);
        }
        _findSiblingNodes(e) {
          if (!this._roots) return;
          const n = i => {
            for (const r of i) {
              if (r.path === e) return i;
              if (r.children) {
                const s = n(r.children);
                if (s) return s;
              }
            }
          };
          return n(this._roots);
        }
        _rebuildNodeIndex() {
          if (this._nodeByPath.clear(), this._knownFileCount = 0, !this._roots) {
            this._elements.clear();
            return;
          }
          const e = n => {
            for (const i of n) this._nodeByPath.set(i.path, i), i.children && i.children.length > 0 ? e(i.children) : i.children === void 0 && this._knownFileCount++;
          };
          e(this._roots);
          for (const n of this._elements.keys()) this._nodeByPath.has(n) || this._elements.delete(n);
        }
        getVisibleRows() {
          if (!this._roots) return [];
          if (this._cachedVisibleRows !== void 0 && this._cachedStructureVersion === this._structureVersion) return this._cachedVisibleRows;
          const e = [],
            n = (i, r) => {
              for (let s = 0; s < i.length; s++) {
                const o = i[s];
                e.push({
                  node: o,
                  depth: r,
                  posInSet: s + 1,
                  setSize: i.length
                }), o.children && this._expanded.has(o.path) && o.children.length > 0 && n(o.children, r + 1);
              }
            };
          return n(this._roots, 0), this._cachedVisibleRows = e, this._cachedStructureVersion = this._structureVersion, e;
        }
        getVirtualWindow({
          rowCount: e,
          scrollTop: n,
          viewportHeight: i,
          rowHeight: r,
          overscan: s
        }) {
          const o = Math.max(0, Math.floor(n / r) - s),
            a = Math.min(e, Math.ceil((n + i) / r) + s);
          return {
            startIndex: o,
            endIndex: a,
            totalHeight: e * r
          };
        }
        register(e, n) {
          this._elements.set(e, n), this._refocusPath === e && (this._refocusPath = null, n.focus({
            preventScroll: !0
          }));
        }
        unregister(e) {
          const n = this._elements.get(e);
          this._elements.delete(e), n && n.ownerDocument.activeElement === n && (this._refocusPath = e, queueMicrotask(() => {
            this._refocusPath === e && (this._refocusPath = null);
          }));
        }
        async expandPath(e) {
          if (!this._roots) return;
          const n = this._getAncestorDirPaths(e);
          if (n.length !== 0) {
            this._beginBatch();
            try {
              let i = this._roots;
              for (const r of n) {
                let s = i.find(l => l.children && (l.path === r || l.path.startsWith(r)));
                if (!s || !s.children) break;
                this._expanded.has(s.path) || (this._expanded.add(s.path), this._invalidateVisibleRowsCache()), this._loaded.has(s.path) || (await this._loadChildren(s.path, s));
                const o = this._findNode(s.path);
                o && o !== s && s.children.length > 0 && (!o.children || o.children.length === 0) && (o.children = s.children, this._rebuildNodeIndex(), this._invalidateVisibleRowsCache()), o && (s = o);
                const a = s.children;
                if (!a) break;
                if (s.path !== r && s.path.startsWith(r)) {
                  i = a;
                  continue;
                }
                i = a;
              }
            } finally {
              this._endBatch();
            }
          }
        }
        _getAncestorDirPaths(e) {
          const n = e.split("/").filter(Boolean),
            i = e.endsWith("/") ? n.length : n.length - 1,
            r = [];
          let s = "";
          for (let o = 0; o < i; o++) s += `${n[o]}/`, r.push(s);
          return r;
        }
        focusNext(e) {
          const n = this.getVisibleRows(),
            i = n.findIndex(s => s.node.path === e);
          if (i === -1 || i + 1 >= n.length) return;
          const r = n[i + 1];
          r && this.focusPath(r.node.path);
        }
        focusPrev(e) {
          const n = this.getVisibleRows(),
            i = n.findIndex(s => s.node.path === e);
          if (i <= 0) return;
          const r = n[i - 1];
          r && this.focusPath(r.node.path);
        }
        focusPath(e, n) {
          const i = this._elements.get(e);
          return i ? (i.focus(n), !0) : !1;
        }
        focusFirstVisible() {
          const e = this.getVisibleRows()[0];
          return e ? this.focusPath(e.node.path) : !1;
        }
      }, wO(l$r, "_LOADING_INDICATOR_DELAY_MS", 500), wO(l$r, "_PREFETCH_BATCH_LIMIT", 5), c$r = l$r;
    }
  });
import { useState as vCS, useRef as cwn, useCallback as CRa, useLayoutEffect as _CS } from "./react-runtime/react/esm-index-production.js";
function H_p() {
  return z_p.run;
}
function u$r(t, e) {
  const n = t[e].depth;
  let i = e + 1;
  for (; i < t.length && t[i].depth > n;) i++;
  return i - e - 1;
}
function bCS(t, e, n) {
  if (t.length !== e.length) return !1;
  const i = e.findIndex(s => s.node.path === n),
    r = t.findIndex(s => s.node.path === n);
  return i < 0 || r < 0 ? !1 : u$r(t, r) === 0 && u$r(e, i) === 0;
}
function yCS({
  previousRows: t,
  nextRows: e,
  togglePath: n
}) {
  const i = e.findIndex(a => a.node.path === n),
    r = t.findIndex(a => a.node.path === n);
  if (i < 0 || r < 0) return;
  const s = u$r(e, i),
    o = u$r(t, r);
  if (e.length - t.length === s - o) {
    if (o === 0 && s > 0) return {
      kind: "expand",
      runStartIndex: i + 1,
      runLength: s
    };
    if (o > 0 && s === 0) return {
      kind: "collapse",
      runStartIndex: i + 1,
      exitRows: t.slice(r + 1, r + 1 + o)
    };
  }
}
function W_p({
  enabled: t,
  rowPitch: e,
  visibleRows: n
}) {
  const [i, r] = vCS(null),
    s = cwn(null),
    o = cwn(!1),
    a = cwn(null),
    l = cwn(null),
    c = cwn([]),
    u = CRa(f => {
      t && (s.current = f, o.current = !1);
    }, [t]),
    d = cwn(n);
  if (d.current !== n) {
    const f = d.current;
    d.current = n;
    const g = s.current,
      _ = l.current?.ownerDocument.defaultView,
      b = typeof _?.matchMedia != "function" || _.matchMedia("(prefers-reduced-motion: reduce)").matches,
      y = g !== null && !b ? yCS({
        previousRows: f,
        nextRows: n,
        togglePath: g
      }) : void 0;
    y && g !== null ? (s.current = null, o.current = !1, r({
      ...y,
      path: g
    })) : (g !== null && (!b && !o.current && bCS(f, n, g) ? o.current = !0 : (s.current = null, o.current = !1)), i !== null && r(null));
  }
  _CS(() => {
    const f = a.current,
      _ = c.current.some(O => O.playState === "running") && f ? f.getBoundingClientRect().height : void 0;
    for (const O of c.current) O.cancel();
    c.current = [];
    const b = l.current;
    if (!i) return;
    if (!f || !b) {
      r(null);
      return;
    }
    const y = f.scrollHeight,
      S = i.kind === "expand",
      k = _ ?? (S ? 0 : y),
      w = S ? y : 0,
      T = {
        ...TRa,
        fill: S ? "none" : "forwards"
      },
      I = f.animate([{
        height: `${k}px`,
        opacity: S ? 0 : 1,
        transform: S ? "translateY(-1px)" : "translateY(0)"
      }, {
        height: `${w}px`,
        opacity: S ? 1 : 0,
        transform: S ? "translateY(0)" : "translateY(-1px)"
      }], T);
    c.current = [I];
    const A = (i.kind === "expand" ? i.runLength : i.exitRows.length) * e,
      P = b.getBoundingClientRect().height,
      M = S ? Math.max(0, P - A) : P + A;
    Math.abs(M - P) >= 1 && c.current.push(b.animate([{
      height: `${M}px`
    }, {
      height: `${P}px`
    }], TRa));
    let N = !1;
    return I.finished.then(() => {
      N || r(null);
    }).catch(() => {}), () => {
      N = !0;
    };
  }, [i, e]);
  const h = CRa(f => {
      a.current = f;
    }, []),
    p = CRa(f => {
      l.current = f;
    }, []);
  return {
    animation: i,
    attachRun: h,
    attachSpacer: p,
    onWillToggle: u
  };
}
var G_p,
  q_p,
  TRa,
  z_p,
  V_p = L({
    "use-file-tree-toggle-animation.js"() {
      "use strict";

      E(), G_p = 200, q_p = "cubic-bezier(0.165, 0.84, 0.44, 1)", TRa = {
        duration: G_p,
        easing: q_p
      }, z_p = {
        run: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kOIVth: "ui-gt1mqo",
          kAzted: "ui-2lwn1j",
          kVQacm: "ui-b3r6kr",
          $$css: !0
        }
      };
    }
  });
function K_p(t) {
  if (!t.children) return t;
  t.children = t.children.map(K_p);
  const e = t.children.length === 1 ? t.children[0] : void 0;
  return t.segments.length > 0 && e?.children && e.children.length > 0 ? {
    ...e,
    segments: [...t.segments, ...e.segments]
  } : t;
}
function Y_p(t) {
  return t.children && (t.children = [...t.children].sort((e, n) => !!e.children != !!n.children ? e.children ? -1 : 1 : (e.segments[0] ?? "").localeCompare(n.segments[0] ?? "")).map(Y_p)), t;
}
function X_p(t) {
  if (t.children) {
    for (const e of t.children) X_p(e);
    t.ignored = t.children.length > 0 && t.children.every(e => e.ignored);
  }
}
function ERa(t, e = {}) {
  const n = e.collapseSingleChildDirectories ?? !0,
    i = {
      segments: [],
      path: "",
      children: [],
      ignored: !1
    },
    r = new Map([["", i]]);
  for (const o of t) {
    const a = o.path.endsWith("/"),
      c = (a ? o.path.slice(0, -1) : o.path).split("/").filter(h => h.length > 0);
    if (c.length === 0) continue;
    let u = i,
      d = "";
    for (const [h, p] of c.entries()) {
      if (d = `${d}${p}/`, h === c.length - 1 && !a) {
        const _ = o.label,
          b = Array.isArray(_) ? _ : [typeof _ == "string" ? _ : p];
        u.children.push({
          segments: b,
          path: o.path,
          ignored: !!o.ignored,
          diff: o.diff,
          status: o.status
        });
        continue;
      }
      let g = r.get(d);
      g || (g = {
        segments: [p],
        path: d,
        children: [],
        ignored: !1
      }, r.set(d, g), u.children.push(g)), u = g;
    }
  }
  const s = Y_p(n ? K_p(i) : i);
  return X_p(s), s.children ?? [];
}
function IRa(t, e) {
  const n = [],
    i = r => {
      for (const s of r) s.children ? i(s.children) : n.push(s.path);
    };
  return i(ERa(t, e)), n;
}
var Q_p,
  Z_p,
  uwn,
  J_p,
  ebp = L({
    "compact-file-tree-controller.js"() {
      "use strict";

      E(), Q_p = Object.defineProperty, Z_p = (t, e, n) => e in t ? Q_p(t, e, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: n
      }) : t[e] = n, uwn = (t, e, n) => Z_p(t, typeof e != "symbol" ? e + "" : e, n), J_p = class {
        constructor() {
          uwn(this, "_roots", []), uwn(this, "_visibleRows", []), uwn(this, "_elements", new Map()), uwn(this, "_openState", new Map()), uwn(this, "_listeners", new Set());
        }
        subscribe(t) {
          return this._listeners.add(t), () => {
            this._listeners.delete(t);
          };
        }
        _notify() {
          for (const t of this._listeners) t();
        }
        get roots() {
          return this._roots;
        }
        setFiles(t, e) {
          this._roots = ERa(t, e), this._pruneOpenState(), this._visibleRows = this._computeVisibleRows(), this._notify();
        }
        register(t, e) {
          this._elements.set(t, e);
        }
        unregister(t) {
          this._elements.delete(t);
        }
        reportOpen(t, e) {
          this._openState.get(t) !== e && (this._openState.set(t, e), this._visibleRows = this._computeVisibleRows(), this._notify());
        }
        toggleOpen(t) {
          this.reportOpen(t, !this.isOpen(t));
        }
        isOpen(t) {
          return this._openState.get(t) ?? !0;
        }
        _pruneOpenState() {
          const t = new Set(),
            e = n => {
              for (const i of n) i.children && (t.add(i.path), e(i.children));
            };
          e(this._roots);
          for (const n of this._openState.keys()) t.has(n) || this._openState.delete(n);
        }
        getVisibleRows() {
          return this._visibleRows;
        }
        _computeVisibleRows() {
          const t = [],
            e = (n, i) => {
              for (const r of n) t.push({
                node: r,
                depth: i
              }), r.children && this.isOpen(r.path) && e(r.children, i + 1);
            };
          return e(this._roots, 0), Object.freeze(t);
        }
        getAdjacentVisiblePath(t, e) {
          const n = this.getVisibleRows(),
            i = n.findIndex(o => o.node.path === t);
          if (i === -1) return;
          const r = i + e,
            s = n[r];
          if (s) return {
            path: s.node.path,
            index: r
          };
        }
        focusNext(t) {
          const e = this.getAdjacentVisiblePath(t, 1);
          e && this.focusPath(e.path);
        }
        focusPrev(t) {
          const e = this.getAdjacentVisiblePath(t, -1);
          e && this.focusPath(e.path);
        }
        focusPath(t) {
          const e = this._elements.get(t);
          return e ? (e.focus(), !0) : !1;
        }
        focusFirstVisible() {
          const t = this._visibleRows[0];
          return t ? this.focusPath(t.node.path) : !1;
        }
      };
    }
  }),
  dwn,
  ZHt,
  xRa,
  ebi,
  d$r = L({
    "file-tree-entry-view.types.js"() {
      "use strict";

      E(), dwn = 24, ZHt = 1, xRa = 8, ebi = 8;
    }
  });
function SCS(t, e) {
  return {
    [p$r]: "",
    [ARa]: t,
    [RRa]: e ? !0 : void 0
  };
}
function kCS(t) {
  return {
    [m$r]: t
  };
}
function tbp(t) {
  return t instanceof HTMLElement && t.hasAttribute(p$r);
}
function h$r(t) {
  if (!(t instanceof Element)) return null;
  const e = t.closest(`[${p$r}]`);
  return e instanceof HTMLElement ? e : null;
}
function nbp(t) {
  return {
    depth: Number(t.getAttribute(ARa)),
    isDirectory: t.getAttribute(RRa) === "true"
  };
}
function ibp(t) {
  return t instanceof Element ? t.closest(`[${m$r}]`)?.getAttribute(m$r) ?? null : null;
}
var p$r,
  ARa,
  RRa,
  m$r,
  tbi = L({
    "file-tree-dom.js"() {
      "use strict";

      E(), p$r = "data-file-tree-row", ARa = "data-tree-depth", RRa = "data-tree-directory", m$r = "data-drop-dir";
    }
  }),
  Cwe,
  nbi,
  f$r = L({
    "file-tree-drag-data.js"() {
      "use strict";

      E(), okt(), Cwe = kWe("file-tree-item", () => $pi({
        filePath: "string",
        isDirectory: "boolean"
      })), nbi = ["Files", "CodeFiles"];
    }
  });
import { c as wCS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as CCS } from "./react-runtime/react/esm-index-production.js";
function ibi(t) {
  return VY() ? t.altKey : t.ctrlKey;
}
function g$r(t, e, n) {
  return e ? n ? ibi(t) ? "copy" : "move" : "copy" : "none";
}
function rbp(t) {
  return t.endsWith("/") ? t : `${t}/`;
}
function sbp(t) {
  const e = t.endsWith("/") ? t.slice(0, -1) : t,
    n = e.lastIndexOf("/");
  return n < 0 ? "" : e.slice(0, n + 1);
}
function PRa(t, e) {
  if (e.length <= 1) return;
  const i = (t.endsWith("/") ? t.slice(0, -1) : t).split("/"),
    r = i.length - e.length;
  return e.map((s, o) => `${i.slice(0, r + o + 1).join("/")}/`);
}
function v$r(t, e, n = t.endsWith("/")) {
  if (!t) return !1;
  const i = e === "" ? "" : rbp(e);
  if (sbp(t) === i) return !1;
  if (n) {
    const r = rbp(t);
    if (r === i || i.startsWith(r)) return !1;
  }
  return !0;
}