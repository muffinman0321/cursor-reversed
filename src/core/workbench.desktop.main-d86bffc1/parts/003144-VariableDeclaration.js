var sOa = new Mt("timelineHasProvider", !1),
  oOa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.logService = e, this.viewsService = t, this.configurationService = n, this.contextKeyService = i, this._onDidChangeProviders = this._register(new be()), this.onDidChangeProviders = this._onDidChangeProviders.event, this._onDidChangeTimeline = this._register(new be()), this.onDidChangeTimeline = this._onDidChangeTimeline.event, this._onDidChangeUri = this._register(new be()), this.onDidChangeUri = this._onDidChangeUri.event, this.providers = new Map(), this.providerSubscriptions = this._register(new fo()), this.hasProviderContext = sOa.bindTo(this.contextKeyService), this.updateHasProviderContext();
    }
    getSources() {
      return [...this.providers.values()].map(e => ({
        id: e.id,
        label: e.label
      }));
    }
    getTimeline(e, t, n, i) {
      this.logService.trace(`TimelineService#getTimeline(${e}): uri=${t.toString()}`);
      const r = this.providers.get(e);
      if (r !== void 0) {
        if (typeof r.scheme == "string") {
          if (r.scheme !== "*" && r.scheme !== t.scheme) return;
        } else if (!r.scheme.includes(t.scheme)) return;
        return {
          result: r.provideTimeline(t, n, i.token).then(s => {
            if (s !== void 0) return s.items = s.items.map(o => ({
              ...o,
              source: r.id
            })), s.items.sort((o, a) => a.timestamp - o.timestamp || a.source.localeCompare(o.source, void 0, {
              numeric: !0,
              sensitivity: "base"
            })), s;
          }),
          options: n,
          source: r.id,
          tokenSource: i,
          uri: t
        };
      }
    }
    registerTimelineProvider(e) {
      this.logService.trace(`TimelineService#registerTimelineProvider: id=${e.id}`);
      const t = e.id,
        n = this.providers.get(t);
      if (n) try {
        n?.dispose();
      } catch {}
      return this.providers.set(t, e), this.updateHasProviderContext(), e.onDidChange && this.providerSubscriptions.set(t, e.onDidChange(i => this._onDidChangeTimeline.fire(i))), this._onDidChangeProviders.fire({
        added: [t]
      }), en(() => {
        this.providers.get(t) === e && this.unregisterTimelineProvider(t);
      });
    }
    unregisterTimelineProvider(e) {
      this.logService.trace(`TimelineService#unregisterTimelineProvider: id=${e}`), this.providers.has(e) && (this.providers.delete(e), this.providerSubscriptions.deleteAndDispose(e), this.updateHasProviderContext(), this._onDidChangeProviders.fire({
        removed: [e]
      }));
    }
    setUri(e) {
      this.viewsService.openView(Xea, !0), this._onDidChangeUri.fire(e);
    }
    updateHasProviderContext() {
      this.hasProviderContext.set(this.providers.size !== 0);
    }
  };
oOa = re([C(0, Gn), C(1, Oc), C(2, qt), C(3, Tn)], oOa), _h(), dn(), ni(), wi(), UA(), Id(), Si(), hh();
var Njk = Fi("timeline-open", Oe.history, k(11308, null)),
  Ojk = yn.as(gu.Configuration);
Ojk.registerConfiguration({
  id: "timeline",
  order: 1001,
  title: k(11309, null),
  type: "object",
  properties: {
    "timeline.pageSize": {
      type: ["number", "null"],
      default: 50,
      markdownDescription: k(11310, null)
    },
    "timeline.pageOnScroll": {
      type: "boolean",
      default: !0,
      description: k(11311, null)
    }
  }
});
var xon;
(e => {
  e.ID = "files.openTimeline", e.LABEL = k(11312, null);
  function t() {
    return (n, i) => n.get(AJt).setUri(i);
  }
  e.handler = t;
})(xon || (xon = {})), xi.registerCommand(xon.ID, xon.handler()), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "4_timeline",
  order: 1,
  command: {
    id: xon.ID,
    title: xon.LABEL,
    icon: Njk
  },
  when: he.and(lP.toNegated(), Ru.HasResource, sOa)
});
var Fjk = Fi("timeline-filter", Oe.filter, k(11313, null));
Fn.appendMenuItem(Le.TimelineTitle, {
  submenu: Le.TimelineFilterSubMenu,
  title: k(11314, null),
  group: "navigation",
  order: 100,
  icon: Fjk
}), un(AJt, oOa, 1), I(), Si(), ut(), wm(), pr(), hh(), bd(), I(), ut(), Jt(), eF(), zo(), Lr(), C6(), dw(), Ct(), Ky(), Ag(), we(), hi(), xu(), Ls(), Qt(), Cse(), Em(), ao(), ka(), dn(), Sn(), nt(), $i(), Nc(), wi(), us(), Ar(), bd(), bp(), lo(), tg(), mm(), ni(), OE(), yC(), Si(), hh(), x4(), UF(), Ir(), S$(), ul(), mc(), Vn(), yu(), Rb();
var N8m = 22;
function YRr(e) {
  return e instanceof aOa;
}
function cei(e) {
  return !!e && !e.handle.startsWith("vscode-command:");
}
function O8m(e, t) {
  return e.relativeTime = cei(e) ? E5(e.timestamp) : void 0, e.relativeTimeFullWord = cei(e) ? E5(e.timestamp, !1, !0) : void 0, t === void 0 || e.relativeTime !== t ? (t = e.relativeTime, e.hideRelativeTime = !1) : e.hideRelativeTime = !0, t;
}
var Bjk = class {
    constructor(e) {
      this._stale = !1, this._requiresReset = !1, this.source = e.source, this.items = e.items, this._cursor = e.paging?.cursor, this.lastRenderedIndex = -1;
    }
    get cursor() {
      return this._cursor;
    }
    get more() {
      return this._cursor !== void 0;
    }
    get newest() {
      return this.items[0];
    }
    get oldest() {
      return this.items[this.items.length - 1];
    }
    add(e, t) {
      let n = !1;
      if (e.items.length !== 0 && this.items.length !== 0) {
        n = !0;
        const i = new Set(),
          r = new Set();
        for (const a of e.items) a.id === void 0 ? r.add(a.timestamp) : i.add(a.id);
        let s = this.items.length,
          o;
        for (; s--;) o = this.items[s], (o.id !== void 0 && i.has(o.id) || r.has(o.timestamp)) && this.items.splice(s, 1);
        (e.items[e.items.length - 1]?.timestamp ?? 0) >= (this.newest?.timestamp ?? 0) ? this.items.splice(0, 0, ...e.items) : this.items.push(...e.items);
      } else e.items.length !== 0 && (n = !0, this.items.push(...e.items));
      return (t.cursor !== void 0 || typeof t.limit != "object") && (this._cursor = e.paging?.cursor), n && this.items.sort((i, r) => r.timestamp - i.timestamp || (i.source === void 0 ? r.source === void 0 ? 0 : 1 : r.source === void 0 ? -1 : r.source.localeCompare(i.source, void 0, {
        numeric: !0,
        sensitivity: "base"
      }))), n;
    }
    get stale() {
      return this._stale;
    }
    get requiresReset() {
      return this._requiresReset;
    }
    invalidate(e) {
      this._stale = !0, this._requiresReset = e;
    }
  },
  aOa = class {
    constructor(e) {
      this.handle = "vscode-command:loadMore", this.timestamp = 0, this.description = void 0, this.tooltip = void 0, this.contextValue = void 0, this.id = void 0, this.icon = void 0, this.iconDark = void 0, this.source = void 0, this.relativeTime = void 0, this.relativeTimeFullWord = void 0, this.hideRelativeTime = void 0, this._loading = !1, this._loading = e;
    }
    get loading() {
      return this._loading;
    }
    set loading(e) {
      this._loading = e;
    }
    get ariaLabel() {
      return this.label;
    }
    get label() {
      return this.loading ? k(11316, null) : k(11317, null);
    }
    get themeIcon() {}
  },
  cOa = new Mt("timelineFollowActiveEditor", !0, !0),
  Ujk = new Mt("timelineExcludeSources", "[]", !0),
  $jk = new Mt("timelineFocused", !0),
  Aon = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
      super({
        ...e,
        titleMenuId: Le.TimelineTitle
      }, t, n, r, i, o, a, p, g, f), this.storageService = s, this.editorService = c, this.commandService = l, this.progressService = u, this.timelineService = h, this.labelService = v, this.uriIdentityService = b, this.extensionService = y, this.visibilityDisposables = this._register(new on()), this.treeDisposables = this._register(new We()), this.pendingRequests = new Map(), this.timelinesBySource = new Map(), this._followActiveEditor = !0, this._isEmpty = !0, this._maxItemCount = 0, this._visibleItemCount = 0, this._pendingRefresh = !1, this.commands = this._register(this.instantiationService.createInstance(uOa, this)), this.followActiveEditorContext = cOa.bindTo(this.contextKeyService), this.timelineExcludeSourcesContext = Ujk.bindTo(this.contextKeyService);
      const w = s.get("timeline.excludeSources", 0, "[]");
      this.timelineExcludeSourcesContext.set(w), this.excludedSources = new Set(JSON.parse(w)), this._register(s.onDidChangeValue(0, "timeline.excludeSources", this._store)(this.onStorageServiceChanged, this)), this._register(r.onDidChangeConfiguration(this.onConfigurationChanged, this)), this._register(h.onDidChangeProviders(this.onProvidersChanged, this)), this._register(h.onDidChangeTimeline(this.onTimelineChanged, this)), this._register(h.onDidChangeUri(E => this.setUri(E), this));
    }
    get followActiveEditor() {
      return this._followActiveEditor;
    }
    set followActiveEditor(e) {
      this._followActiveEditor !== e && (this._followActiveEditor = e, this.followActiveEditorContext.set(e), this.updateFilename(this._filename), e && this.onActiveEditorChanged());
    }
    get pageOnScroll() {
      return this._pageOnScroll === void 0 && (this._pageOnScroll = this.configurationService.getValue("timeline.pageOnScroll") ?? !1), this._pageOnScroll;
    }
    get pageSize() {
      let e = this.configurationService.getValue("timeline.pageSize");
      return e == null && (e = Math.max(20, Math.floor((this.tree?.renderHeight ?? 0) / N8m + (this.pageOnScroll ? 1 : -1)))), e;
    }
    reset() {
      this.loadTimeline(!0);
    }
    setUri(e) {
      this.setUriCore(e, !0);
    }
    setUriCore(e, t) {
      t && (this.followActiveEditor = !1), this.uri = e, this.updateFilename(e ? this.labelService.getUriBasenameLabel(e) : void 0), this.treeRenderer?.setUri(e), this.loadTimeline(!0);
    }
    onStorageServiceChanged() {
      const e = this.storageService.get("timeline.excludeSources", 0, "[]");
      this.timelineExcludeSourcesContext.set(e), this.excludedSources = new Set(JSON.parse(e));
      const t = this.timelineService.getSources().filter(({
        id: n
      }) => !this.excludedSources.has(n) && !this.timelinesBySource.has(n));
      t.length !== 0 ? this.loadTimeline(!0, t.map(({
        id: n
      }) => n)) : this.refresh();
    }
    onConfigurationChanged(e) {
      e.affectsConfiguration("timeline.pageOnScroll") && (this._pageOnScroll = void 0);
    }
    onActiveEditorChanged() {
      if (!this.followActiveEditor || !this.isExpanded()) return;
      const e = Cd.getOriginalUri(this.editorService.activeEditor, {
        supportSideBySide: Qd.PRIMARY
      });
      if (this.uriIdentityService.extUri.isEqual(e, this.uri) && e !== void 0 || e?.fsPath === this.uri?.fsPath && (e?.scheme === ft.file || e?.scheme === "git") && (this.uri?.scheme === ft.file || this.uri?.scheme === "git")) {
        for (const t of this.timelineService.getSources()) {
          if (this.excludedSources.has(t.id)) continue;
          const n = this.timelinesBySource.get(t.id);
          n !== void 0 && !n.stale || (n !== void 0 ? this.updateTimeline(n, n.requiresReset) : this.loadTimelineForSource(t.id, e, !0));
        }
        return;
      }
      this.setUriCore(e, !1);
    }
    onProvidersChanged(e) {
      if (e.removed) {
        for (const t of e.removed) this.timelinesBySource.delete(t);
        this.refresh();
      }
      e.added && this.loadTimeline(!0, e.added);
    }
    onTimelineChanged(e) {
      if (e?.uri === void 0 || this.uriIdentityService.extUri.isEqual(Ae.revive(e.uri), this.uri)) {
        const t = this.timelinesBySource.get(e.id);
        if (t === void 0) return;
        this.isBodyVisible() ? this.updateTimeline(t, e.reset) : t.invalidate(e.reset);
      }
    }
    updateFilename(e) {
      this._filename = e, this.followActiveEditor || !e ? this.updateTitleDescription(e) : this.updateTitleDescription(`${e} (pinned)`);
    }
    get message() {
      return this._message;
    }
    set message(e) {
      this._message = e, this.updateMessage();
    }
    updateMessage() {
      this._message !== void 0 ? this.showMessage(this._message) : this.hideMessage();
    }
    showMessage(e) {
      this.$message && (this.$message.classList.remove("hide"), this.resetMessageElement(), this.$message.textContent = e);
    }
    hideMessage() {
      this.resetMessageElement(), this.$message.classList.add("hide");
    }
    resetMessageElement() {
      Hd(this.$message);
    }
    get hasVisibleItems() {
      return this._visibleItemCount > 0;
    }
    clear(e) {
      if (this._visibleItemCount = 0, this._maxItemCount = this.pageSize, this.timelinesBySource.clear(), e) {
        for (const t of this.pendingRequests.values()) t.request.tokenSource.cancel(), t.dispose();
        this.pendingRequests.clear(), !this.isBodyVisible() && this.tree && (this.tree.setChildren(null, void 0), this._isEmpty = !0);
      }
    }
    async loadTimeline(e, t) {
      if (t === void 0) {
        if (e && this.clear(!0), this.uri?.scheme === ft.vscodeSettings || this.uri?.scheme === ft.webviewPanel || this.uri?.scheme === ft.walkThrough || this.uri?.scheme === ft.aiSettings) {
          this.uri = void 0, this.clear(!1), this.refresh();
          return;
        }
        this._isEmpty && this.uri !== void 0 && this.setLoadingUriMessage();
      }
      if (this.uri === void 0) {
        this.clear(!1), this.refresh();
        return;
      }
      if (!this.isBodyVisible()) return;
      let n = !1;
      for (const i of t ?? this.timelineService.getSources().map(r => r.id)) this.loadTimelineForSource(i, this.uri, e) && (n = !0);
      n ? this._isEmpty && this.setLoadingUriMessage() : this.refresh();
    }
    loadTimelineForSource(e, t, n, i) {
      if (this.excludedSources.has(e)) return !1;
      const r = this.timelinesBySource.get(e);
      if (!n && i?.cursor !== void 0 && r !== void 0 && (!r?.more || r.items.length > r.lastRenderedIndex + this.pageSize)) return !1;
      if (i === void 0) {
        if (!n && r !== void 0 && r.items.length > 0 && !r.more) return !1;
        i = {
          cursor: n ? void 0 : r?.cursor,
          limit: this.pageSize
        };
      }
      const s = this.pendingRequests.get(e);
      s !== void 0 && (i.cursor = s.request.options.cursor, typeof i.limit == "number" && (typeof s.request.options.limit == "number" ? i.limit += s.request.options.limit : i.limit = s.request.options.limit)), s?.request?.tokenSource.cancel(), s?.dispose(), i.cacheResults = !0, i.resetCache = n;
      const o = new So(),
        a = this.timelineService.getTimeline(e, t, i, o);
      if (a === void 0) return o.dispose(), !1;
      const c = new We();
      return this.pendingRequests.set(e, {
        request: a,
        dispose: () => c.dispose()
      }), c.add(o), c.add(o.token.onCancellationRequested(() => this.pendingRequests.delete(e))), this.handleRequest(a), !0;
    }
    updateTimeline(e, t) {
      if (t) {
        this.timelinesBySource.delete(e.source);
        const {
          oldest: n
        } = e;
        this.loadTimelineForSource(e.source, this.uri, !0, n !== void 0 ? {
          limit: {
            timestamp: n.timestamp,
            id: n.id
          }
        } : void 0);
      } else {
        const {
          newest: n
        } = e;
        this.loadTimelineForSource(e.source, this.uri, !1, n !== void 0 ? {
          limit: {
            timestamp: n.timestamp,
            id: n.id
          }
        } : {
          limit: this.pageSize
        });
      }
    }
    async handleRequest(e) {
      let t;
      try {
        t = await this.progressService.withProgress({
          location: this.id
        }, () => e.result);
      } finally {
        this.pendingRequests.get(e.source)?.dispose(), this.pendingRequests.delete(e.source);
      }
      if (t === void 0 || e.tokenSource.token.isCancellationRequested || e.uri !== this.uri) {
        this.pendingRequests.size === 0 && this._pendingRefresh && this.refresh();
        return;
      }
      const n = e.source;
      let i = !1;
      const r = this.timelinesBySource.get(n);
      r === void 0 ? (this.timelinesBySource.set(n, new Bjk(t)), i = !0) : i = r.add(t, e.options), i ? (this._pendingRefresh = !0, this.hasVisibleItems && this.pendingRequests.size !== 0 ? this.refreshDebounced() : this.refresh()) : this.pendingRequests.size === 0 && (this._pendingRefresh ? this.refresh() : this.tree.rerender());
    }
    *getItems() {
      let e = !1;
      if (this.uri === void 0 || this.timelinesBySource.size === 0) {
        this._visibleItemCount = 0;
        return;
      }
      const t = this._maxItemCount;
      let n = 0;
      if (this.timelinesBySource.size === 1) {
        const [r, s] = ba.first(this.timelinesBySource);
        if (s.lastRenderedIndex = -1, this.excludedSources.has(r)) {
          this._visibleItemCount = 0;
          return;
        }
        s.items.length !== 0 && (this._visibleItemCount = 1), e = s.more;
        let o;
        for (const a of s.items) {
          if (a.relativeTime = void 0, a.hideRelativeTime = void 0, n++, n > t) {
            e = !0;
            break;
          }
          o = O8m(a, o), yield {
            element: a
          };
        }
        s.lastRenderedIndex = n - 1;
      } else {
        let r = function () {
          return s.filter(u => !u.nextItem.done).reduce((u, h) => u === void 0 || h.nextItem.value.timestamp >= u.nextItem.value.timestamp ? h : u, void 0);
        };
        var i = r;
        const s = [];
        let o = !1,
          a = 0;
        for (const [u, h] of this.timelinesBySource) {
          if (h.lastRenderedIndex = -1, this.excludedSources.has(u) || h.stale) continue;
          if (h.items.length !== 0 && (o = !0), h.more) {
            e = !0;
            const g = h.items[Math.min(t, h.items.length - 1)];
            g.timestamp > a && (a = g.timestamp);
          }
          const p = h.items[Symbol.iterator]();
          s.push({
            timeline: h,
            iterator: p,
            nextItem: p.next()
          });
        }
        this._visibleItemCount = o ? 1 : 0;
        let c, l;
        for (; l = r();) {
          l.timeline.lastRenderedIndex++;
          const u = l.nextItem.value;
          if (u.relativeTime = void 0, u.hideRelativeTime = void 0, u.timestamp >= a) {
            if (n++, n > t) {
              e = !0;
              break;
            }
            c = O8m(u, c), yield {
              element: u
            };
          }
          l.nextItem = l.iterator.next();
        }
      }
      this._visibleItemCount = n, n > 0 && (e ? yield {
        element: new aOa(this.pendingRequests.size !== 0)
      } : this.pendingRequests.size !== 0 && (yield {
        element: new aOa(!0)
      }));
    }
    refresh() {
      if (this.isBodyVisible()) {
        if (this.tree.setChildren(null, this.getItems()), this._isEmpty = !this.hasVisibleItems, this.uri === void 0) this.updateFilename(void 0), this.message = k(11318, null);else if (this._isEmpty) {
          if (this.pendingRequests.size !== 0) this.setLoadingUriMessage();else {
            this.updateFilename(this.labelService.getUriBasenameLabel(this.uri));
            const e = this.contextKeyService.getContextKeyValue("scm.providerCount");
            this.timelineService.getSources().filter(({
              id: t
            }) => !this.excludedSources.has(t)).length === 0 ? this.message = k(11319, null) : this.configurationService.getValue("workbench.localHistory.enabled") && !this.excludedSources.has("timeline.localHistory") ? this.message = k(11320, null) : this.excludedSources.size > 0 ? this.message = k(11321, null) : this.message = k(11322, null), (!e || e === 0) && (this.message += " " + k(11323, null));
          }
        } else this.updateFilename(this.labelService.getUriBasenameLabel(this.uri)), this.message = void 0;
        this._pendingRefresh = !1;
      }
    }
    refreshDebounced() {
      this.refresh();
    }
    focus() {
      super.focus(), this.tree.domFocus();
    }
    setExpanded(e) {
      const t = super.setExpanded(e);
      return t && this.isBodyVisible() && (this.followActiveEditor ? this.onActiveEditorChanged() : this.setUriCore(this.uri, !0)), t;
    }
    setVisible(e) {
      e ? (this.extensionService.activateByEvent("onView:timeline"), this.visibilityDisposables.value = new We(), this.editorService.onDidActiveEditorChange(this.onActiveEditorChanged, this, this.visibilityDisposables.value), this.onDidFocus(() => this.refreshDebounced(), this, this.visibilityDisposables.value), super.setVisible(e), this.onActiveEditorChanged()) : (this.visibilityDisposables.clear(), super.setVisible(e));
    }
    layoutBody(e, t) {
      super.layoutBody(e, t), this.tree.layout(e, t);
    }
    renderHeaderTitle(e) {
      super.renderHeaderTitle(e, this.title), e.classList.add("timeline-view");
    }
    renderBody(e) {
      super.renderBody(e), this.$container = e, e.classList.add("tree-explorer-viewlet-tree-view", "timeline-tree-view"), this.$message = Ze(this.$container, ze(".message")), this.$message.classList.add("timeline-subtle"), this.message = k(11324, null), this.$tree = document.createElement("div"), this.$tree.classList.add("customview-tree", "file-icon-themable-tree", "hide-arrows"), e.appendChild(this.$tree), this.treeRenderer = this.instantiationService.createInstance(lOa, this.commands), this.treeDisposables.clear(), this.treeDisposables.add(this.treeRenderer.onDidScrollToEnd(t => {
        this.pageOnScroll && this.loadMore(t);
      })), this.tree = this.instantiationService.createInstance(XMe, "TimelinePane", this.$tree, new Gjk(), [this.treeRenderer], {
        identityProvider: new Hjk(),
        accessibilityProvider: {
          getAriaLabel(t) {
            return YRr(t) ? t.ariaLabel : t.accessibilityInformation ? t.accessibilityInformation.label : k(11325, null, t.relativeTimeFullWord ?? "", t.label);
          },
          getRole(t) {
            return YRr(t) ? "treeitem" : t.accessibilityInformation && t.accessibilityInformation.role ? t.accessibilityInformation.role : "treeitem";
          },
          getWidgetAriaLabel() {
            return k(11326, null);
          }
        },
        keyboardNavigationLabelProvider: new Wjk(),
        multipleSelectionSupport: !1,
        overrideStyles: this.getLocationBasedColors().listOverrideStyles
      }), $jk.bindTo(this.tree.contextKeyService), this.treeDisposables.add(this.tree.onContextMenu(t => this.onContextMenu(this.commands, t))), this.treeDisposables.add(this.tree.onDidChangeSelection(t => this.ensureValidItems())), this.treeDisposables.add(this.tree.onDidOpen(t => {
        if (!t.browserEvent || !this.ensureValidItems()) return;
        const n = this.tree.getSelection();
        let i;
        if (n.length === 1 && (i = n[0]), i !== null) if (cei(i)) {
          if (i.command) {
            let r = i.command.arguments ?? [];
            (i.command.id === Bye || i.command.id === QEe) && (r = [...r, t]), this.commandService.executeCommand(i.command.id, ...r);
          }
        } else YRr(i) && this.loadMore(i);
      }));
    }
    loadMore(e) {
      e.loading || (e.loading = !0, this.tree.rerender(e), this.pendingRequests.size === 0 && (this._maxItemCount = this._visibleItemCount + this.pageSize, this.loadTimeline(!1)));
    }
    ensureValidItems() {
      return !this.hasVisibleItems || !this.timelineService.getSources().some(({
        id: e
      }) => !this.excludedSources.has(e) && this.timelinesBySource.has(e)) ? (this.tree.setChildren(null, void 0), this._isEmpty = !0, this.setLoadingUriMessage(), !1) : !0;
    }
    setLoadingUriMessage() {
      const e = this.uri && this.labelService.getUriBasenameLabel(this.uri);
      this.updateFilename(e), this.message = e ? k(11327, null, e) : "";
    }
    onContextMenu(e, t) {
      const n = t.element;
      if (n === null) return;
      const i = t.browserEvent;
      if (i.preventDefault(), i.stopPropagation(), !this.ensureValidItems()) return;
      this.tree.setFocus([n]);
      const r = e.getItemContextActions(n);
      r.length && this.contextMenuService.showContextMenu({
        getAnchor: () => t.anchor,
        getActions: () => r,
        getActionViewItem: s => {
          const o = this.keybindingService.lookupKeybinding(s.id);
          if (o) return new TM(s, s, {
            label: !0,
            keybinding: o.getLabel()
          });
        },
        onHide: s => {
          s && this.tree.domFocus();
        },
        getActionsContext: () => ({
          uri: this.uri,
          item: n
        }),
        actionRunner: new F8m()
      });
    }
  };
Aon.TITLE = De(11331, "Timeline"), re([FU(500)], Aon.prototype, "refreshDebounced", null), Aon = re([C(1, Yr), C(2, Jo), C(3, Tn), C(4, qt), C(5, _n), C(6, ah), C(7, wt), C(8, hn), C(9, Wn), C(10, Om), C(11, AJt), C(12, zs), C(13, Gr), C(14, _a), C(15, pc), C(16, xa), C(17, Ua)], Aon);
var XRr = class {
  constructor(e, t, n) {
    e.classList.add("custom-view-tree-node-item"), this.icon = Ze(e, ze(".custom-view-tree-node-item-icon")), this.iconLabel = new oG(e, {
      supportHighlights: !0,
      supportIcons: !0,
      hoverDelegate: n
    });
    const i = Ze(this.iconLabel.element, ze(".timeline-timestamp-container"));
    this.timestamp = Ze(i, ze("span.timeline-timestamp"));
    const r = Ze(this.iconLabel.element, ze(".actions"));
    this.actionBar = new pm(r, {
      actionViewItemProvider: t
    });
  }
  dispose() {
    this.iconLabel.dispose(), this.actionBar.dispose();
  }
  reset() {
    this.icon.className = "", this.icon.style.backgroundImage = "", this.actionBar.clear();
  }
};
XRr.id = "TimelineElementTemplate";
var Hjk = class {
    getId(e) {
      return e.handle;
    }
  },
  F8m = class extends fA {
    async runAction(e, {
      uri: t,
      item: n
    }) {
      if (!cei(n)) {
        await e.run();
        return;
      }
      await e.run({
        $mid: G0.TimelineActionContext,
        handle: n.handle,
        source: n.source,
        uri: t
      }, t, n.source);
    }
  },
  Wjk = class {
    getKeyboardNavigationLabel(e) {
      return e.label;
    }
  },
  Gjk = class {
    getHeight(e) {
      return N8m;
    }
    getTemplateId(e) {
      return XRr.id;
    }
  },
  lOa = class {
    constructor(e, t, n) {
      this.commands = e, this.instantiationService = t, this.themeService = n, this._onDidScrollToEnd = new be(), this.onDidScrollToEnd = this._onDidScrollToEnd.event, this.templateId = XRr.id, this.actionViewItemProvider = ED.bind(void 0, this.instantiationService), this._hoverDelegate = this.instantiationService.createInstance(Lue, "element", {
        instantHover: !0
      }, {
        position: {
          hoverPosition: Al.RIGHT
        }
      });
    }
    setUri(e) {
      this.uri = e;
    }
    renderTemplate(e) {
      return new XRr(e, this.actionViewItemProvider, this._hoverDelegate);
    }
    renderElement(e, t, n, i) {
      n.reset();
      const {
          element: r
        } = e,
        s = this.themeService.getColorTheme(),
        o = s.type === ef.LIGHT ? r.icon : r.iconDark,
        a = o ? Ae.revive(o) : null;
      a ? (n.icon.className = "custom-view-tree-node-item-icon", n.icon.style.backgroundImage = PE(a), n.icon.style.color = "") : r.themeIcon ? (n.icon.className = `custom-view-tree-node-item-icon ${Ft.asClassName(r.themeIcon)}`, r.themeIcon.color ? n.icon.style.color = s.getColor(r.themeIcon.color.id)?.toString() ?? "" : n.icon.style.color = "", n.icon.style.backgroundImage = "") : (n.icon.className = "custom-view-tree-node-item-icon", n.icon.style.backgroundImage = "", n.icon.style.color = "");
      const c = r.tooltip ? ns(r.tooltip) ? r.tooltip : {
        markdown: r.tooltip,
        markdownNotSupportedFallback: p6e(r.tooltip)
      } : void 0;
      n.iconLabel.setLabel(r.label, r.description, {
        title: c,
        matches: LE(e.filterData)
      }), n.timestamp.textContent = r.relativeTime ?? "", n.timestamp.ariaLabel = r.relativeTimeFullWord ?? "", n.timestamp.parentElement.classList.toggle("timeline-timestamp--duplicate", cei(r) && r.hideRelativeTime), n.actionBar.context = {
        uri: this.uri,
        item: r
      }, n.actionBar.actionRunner = new F8m(), n.actionBar.push(this.commands.getItemActions(r), {
        icon: !0,
        label: !1
      }), YRr(r) && setTimeout(() => this._onDidScrollToEnd.fire(r), 0);
    }
    disposeElement(e, t, n, i) {
      n.actionBar.actionRunner.dispose();
    }
    disposeTemplate(e) {
      e.dispose();
    }
  };
lOa = re([C(1, wt), C(2, Gr)], lOa);
var jjk = Fi("timeline-refresh", Oe.refresh, k(11328, null)),
  Vjk = Fi("timeline-pin", Oe.pin, k(11329, null)),
  qjk = Fi("timeline-unpin", Oe.pinned, k(11330, null));
Ye(class extends Rm {
  constructor() {
    super({
      id: "timeline.refresh",
      title: De(11332, "Refresh"),
      icon: jjk,
      category: De(11333, "Timeline"),
      viewId: Xea,
      menu: {
        id: Le.TimelineTitle,
        group: "navigation",
        order: 99
      }
    });
  }
  runInView(e, t) {
    t.reset();
  }
});
var uOa = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.pane = e, this.timelineService = t, this.storageService = n, this.contextKeyService = i, this.menuService = r, this._register(this.sourceDisposables = new We()), this._register(xi.registerCommand("timeline.toggleFollowActiveEditor", (s, ...o) => e.followActiveEditor = !e.followActiveEditor)), this._register(Fn.appendMenuItem(Le.TimelineTitle, {
      command: {
        id: "timeline.toggleFollowActiveEditor",
        title: De(11334, "Pin the Current Timeline"),
        icon: Vjk,
        category: De(11335, "Timeline")
      },
      group: "navigation",
      order: 98,
      when: cOa
    })), this._register(Fn.appendMenuItem(Le.TimelineTitle, {
      command: {
        id: "timeline.toggleFollowActiveEditor",
        title: De(11336, "Unpin the Current Timeline"),
        icon: qjk,
        category: De(11337, "Timeline")
      },
      group: "navigation",
      order: 98,
      when: cOa.toNegated()
    })), this._register(t.onDidChangeProviders(() => this.updateTimelineSourceFilters())), this.updateTimelineSourceFilters();
  }
  getItemActions(e) {
    return this.getActions(Le.TimelineItemContext, {
      key: "timelineItem",
      value: e.contextValue
    }).primary;
  }
  getItemContextActions(e) {
    return this.getActions(Le.TimelineItemContext, {
      key: "timelineItem",
      value: e.contextValue
    }).secondary;
  }
  getActions(e, t) {
    const n = this.contextKeyService.createOverlay([["view", this.pane.id], [t.key, t.value]]),
      i = this.menuService.getMenuActions(e, n, {
        shouldForwardArgs: !0
      });
    return Pue(i, "inline");
  }
  updateTimelineSourceFilters() {
    this.sourceDisposables.clear();
    const e = new Set(JSON.parse(this.storageService.get("timeline.excludeSources", 0, "[]")));
    for (const t of this.timelineService.getSources()) {
      const n = `timeline.toggleExcludeSource:${t.id}`;
      xi.getCommand(n) || this.sourceDisposables.add(Ye(class extends vt {
        constructor() {
          super({
            id: n,
            title: t.label,
            menu: {
              id: Le.TimelineFilterSubMenu,
              group: "navigation"
            },
            toggled: he.regex("timelineExcludeSources", new RegExp(`\\b${KC(t.id)}\\b`)).negate()
          });
        }
        run(i, ...r) {
          e.has(t.id) ? e.delete(t.id) : e.add(t.id), i.get(_n).store("timeline.excludeSources", JSON.stringify([...e.keys()]), 0, 0);
        }
      }));
    }
  }
};
uOa = re([C(1, AJt), C(2, _n), C(3, Tn), C(4, hu)], uOa);
var zjk = Fi("timeline-view-icon", Oe.history, k(11315, null)),
  Kjk = class {
    constructor() {
      this.id = Xea, this.name = Aon.TITLE, this.containerIcon = zjk, this.ctorDescriptor = new uc(Aon), this.order = 2, this.weight = 30, this.collapsed = !0, this.canToggleVisibility = !0, this.hideByDefault = !1, this.canMoveView = !0, this.when = sOa, this.focusCommand = {
        id: "timeline.focus"
      };
    }
  };
yn.as(Am.ViewsRegistry).registerViews([new Kjk()], TZn), I(), I(), ut(), Qt(), Ct(), hi(), GS(), Lr(), I(), nt();
var fie = vn("workingCopyHistoryService"),
  ZRr = 20;
x4(), I(), Ct(), we(), Qt(), Wi(), Ui(), Fo();
var vDt = class acn {
  constructor(t) {
    this.fileService = t, this.mapSchemeToProvider = new Map(), this.onDidChangeCapabilities = It.None, this.onDidChangeFile = It.None;
  }
  static toLocalHistoryFileSystem(t) {
    const n = {
      location: t.location.toString(!0),
      associatedResource: t.associatedResource.toString(!0)
    };
    return t.associatedResource.with({
      scheme: acn.SCHEMA,
      query: JSON.stringify(n)
    });
  }
  static fromLocalHistoryFileSystem(t) {
    const n = JSON.parse(t.query);
    return {
      location: Ae.parse(n.location),
      associatedResource: Ae.parse(n.associatedResource)
    };
  }
  get capabilities() {
    return 2050;
  }
  async withProvider(t) {
    const n = t.scheme;
    let i = this.mapSchemeToProvider.get(n);
    if (!i) {
      const r = this.fileService.getProvider(n);
      r ? i = Promise.resolve(r) : i = new Promise(s => {
        const o = this.fileService.onDidChangeFileSystemProviderRegistrations(a => {
          a.added && a.provider && a.scheme === n && (o.dispose(), s(a.provider));
        });
      }), this.mapSchemeToProvider.set(n, i);
    }
    return i;
  }
  async stat(t) {
    const n = acn.fromLocalHistoryFileSystem(t).location;
    return xc(acn.EMPTY_RESOURCE, n) ? {
      type: GP.File,
      ctime: 0,
      mtime: 0,
      size: 0
    } : (await this.withProvider(n)).stat(n);
  }
  async readFile(t) {
    const n = acn.fromLocalHistoryFileSystem(t).location;
    if (xc(acn.EMPTY_RESOURCE, n)) return Ai.fromString("").buffer;
    const i = await this.withProvider(n);
    if (_ue(i)) return i.readFile(n);
    throw new Error("Unsupported");
  }
  async writeFile(t, n, i) {}
  async mkdir(t) {}
  async readdir(t) {
    return [];
  }
  async rename(t, n, i) {}
  async delete(t, n) {}
  watch(t, n) {
    return Ee.None;
  }
};
vDt.SCHEMA = "vscode-local-history", vDt.EMPTY_RESOURCE = Ae.from({
  scheme: vDt.SCHEMA,
  path: "/empty"
}), vDt.EMPTY = {
  location: vDt.EMPTY_RESOURCE,
  associatedResource: vDt.EMPTY_RESOURCE
};
var i3e = vDt;
dn(), ni(), Ui(), wi(), Nc(), Wi(), gL(), jc(), $i(), Id(), tc(), VD(), Gl(), El(), xu(), br(), I(), ut(), Si(), qn(), dn(), hh(), C6();
var dOa = void 0;
function B8m() {
  if (!dOa) {
    const e = {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "numeric",
        minute: "numeric"
      },
      t = gYe.DateTimeFormat(nw, e);
    dOa = {
      format: n => t.format(n)
    };
  }
  return dOa;
}
var U8m = "localHistory:item",
  Wje = he.equals("timelineItem", U8m),
  Yjk = Fi("localHistory-icon", Oe.circleOutline, k(7477, null)),
  Xjk = Fi("localHistory-restore", Oe.check, k(7478, null));
Tu(), lc(), L8(), we();
var hOa = De(7499, "Local History"),
  QRr = he.has("config.workbench.localHistory.enabled"),
  $8m = De(7500, "Compare with File");
Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithFile",
      title: $8m,
      menu: {
        id: Le.TimelineItemContext,
        group: "1_compare",
        order: 1,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(Wn),
      i = e.get(fie),
      {
        entry: r
      } = await r3e(i, t);
    if (r) return n.executeCommand(QEe, ...lei(r, r.workingCopy.resource));
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.localHistory.compareWithPrevious",
      title: De(7501, "Compare with Previous"),
      menu: {
        id: Le.TimelineItemContext,
        group: "1_compare",
        order: 2,
        when: Wje
      }
    });
  }
  async run(e, t) {
    const n = e.get(Wn),
      i = e.get(fie),
      r = e.get(hn),
      {
        entry: s,
        previous: o
      } = await r3e(i, t);
    if (s) return o ? n.executeCommand(QEe, ...lei(o, s)) : mOa(s, r);
  }
});
var pOa = void 0,
  H8m = new Mt("localHistoryItemSelectedForCompare", !1, !0);