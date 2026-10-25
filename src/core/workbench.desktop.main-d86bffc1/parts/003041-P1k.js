function P1k(e) {
  switch (e) {
    case "UpdateDate":
      return !0;
  }
}
var ag = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D, L, O, F, H, B, G, j) {
    super({
      ...t,
      showActions: ijn.Always,
      maximumBodySize: e.flexibleHeight ? D.getNumber(`${t.id}.size`, 0, 0) ? void 0 : 0 : void 0
    }, i, r, p, E, x, s, A, o, h), this.options = e, this.notificationService = n, this.extensionService = a, this.extensionsWorkbenchService = c, this.extensionRecommendationsService = l, this.telemetryService = u, this.contextService = g, this.extensionManagementServerService = f, this.extensionManifestPropertiesService = v, this.extensionManagementService = b, this.workspaceService = y, this.productService = w, this.preferencesService = M, this.storageService = D, this.workspaceTrustManagementService = L, this.extensionEnablementService = O, this.layoutService = F, this.cursorAuthenticationService = H, this.extensionFeaturesManagementService = B, this.uriIdentityService = G, this.logService = j, this.list = null, this.queryRequest = null, this.contextMenuActionRunner = this._register(new fA()), this.listFocusListeners = this._register(new We()), this.extensionHelperMessage = void 0, this.options.onDidChangeTitle && this._register(this.options.onDidChangeTitle(q => this.updateTitle(q))), this._register(this.contextMenuActionRunner.onDidRun(({
      error: q
    }) => q && this.notificationService.error(q))), this.registerActions();
  }
  registerActions() {}
  renderHeader(e) {
    e.classList.add("extension-view-header"), super.renderHeader(e), this.options.hideBadge || (this.badge = this._register(new $ue(Ze(e, ze(".count-badge-wrapper")), {}, kve)));
  }
  isSearchView() {
    return !1;
  }
  renderBody(e) {
    super.renderBody(e), e.style.display = "flex", e.style.flexDirection = "column";
    const t = Ze(e, ze(".message-container")),
      n = Ze(t, ze("")),
      i = Ze(t, ze(".message")),
      r = Ze(e, ze(".extensions-list"));
    if (this.isSearchView()) {
      const a = Ze(e, ze(".cursor-extension-viewlet-note-2"));
      this.extensionHelperMessage = a, this._register(R1k(a, this.instantiationService));
    }
    const s = new YOm();
    this.extensionsViewState = new D1k();
    const o = this.instantiationService.createInstance(Gxr, this.extensionsViewState, {
      hoverOptions: {
        position: () => {
          const a = this.viewDescriptorService.getViewLocationById(this.id);
          return a === 0 ? this.layoutService.getSideBarPosition() === 0 ? Al.RIGHT : Al.LEFT : a === 2 && this.layoutService.getSideBarPosition() === 0 ? Al.LEFT : Al.RIGHT;
        }
      }
    });
    this.list = this.instantiationService.createInstance(dTi, "Extensions", r, s, [o], {
      multipleSelectionSupport: !1,
      setRowLineHeight: !1,
      horizontalScrolling: !1,
      accessibilityProvider: {
        getAriaLabel(a) {
          return eFm(a);
        },
        getWidgetAriaLabel() {
          return k(6710, null);
        }
      },
      overrideStyles: this.getLocationBasedColors().listOverrideStyles,
      openOnSingleClick: !0
    }), E9b.bindTo(this.list.contextKeyService), this._register(this.list.onContextMenu(a => this.onContextMenu(a), this)), this.listFocusListeners.clear(), this.listFocusListeners.add(this.list.onDidChangeFocus(a => this.extensionsViewState?.onFocusChange(id(a.elements)), this)), this._register(this.list), this._register(this.extensionsViewState), this._register(It.debounce(It.filter(this.list.onDidOpen, a => a.element !== null), (a, c) => c, 75, !0)(a => {
      this.openExtension(a.element, {
        sideByside: a.sideBySide,
        ...a.editorOptions
      });
    })), this.bodyTemplate = {
      extensionsList: r,
      messageBox: i,
      messageContainer: t,
      messageSeverityIcon: n
    }, this.queryResult && this.setModel(this.queryResult.model);
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.bodyTemplate && (this.extensionHelperMessage && this.cursorAuthenticationService.isAuthenticated() && (e -= this.extensionHelperMessage.clientHeight), this.bodyTemplate.extensionsList.style.height = e + "px"), this.list?.layout(e, t);
  }
  async show(e, t) {
    if (this.queryRequest) {
      if (!t && this.queryRequest.query === e) return this.queryRequest.request;
      this.queryRequest.request.cancel(), this.queryRequest = null;
    }
    this.queryResult && (this.queryResult.disposables.dispose(), this.queryResult = void 0, this.extensionsViewState && (this.extensionsViewState.filters = {}));
    const n = Xct.parse(e),
      i = {
        sortOrder: 0
      };
    switch (n.sortBy) {
      case "installs":
        i.sortBy = "InstallCount";
        break;
      case "rating":
        i.sortBy = "WeightedRating";
        break;
      case "name":
        i.sortBy = "Title";
        break;
      case "publishedDate":
        i.sortBy = "PublishedDate";
        break;
      case "updateDate":
        i.sortBy = "UpdateDate";
        break;
    }
    const r = Vb(async s => {
      try {
        this.queryResult = await this.query(n, i, s);
        const o = this.queryResult.model;
        return this.setModel(o, this.queryResult.description ? {
          text: this.queryResult.description,
          severity: _i.Info
        } : void 0), this.queryResult.onDidChangeModel && this.queryResult.disposables.add(this.queryResult.onDidChangeModel(a => {
          this.queryResult && (this.queryResult.model = a, this.updateModel(a));
        })), o;
      } catch (o) {
        const a = new jH([]);
        return Ia(o) || (this.logService.error(o), this.setModel(a, this.getMessage(o))), this.list ? this.list.model : a;
      }
    });
    return r.finally(() => this.queryRequest = null), this.queryRequest = {
      query: e,
      request: r
    }, r;
  }
  count() {
    return this.queryResult?.model.length ?? 0;
  }
  showEmptyModel() {
    const e = new jH([]);
    return this.setModel(e), Promise.resolve(e);
  }
  async onContextMenu(e) {
    if (e.element) {
      const t = new We(),
        n = t.add(this.instantiationService.createInstance(ZSe)),
        i = e.element && this.extensionsWorkbenchService.local.find(o => Ao(o.identifier, e.element.identifier) && (!e.element.server || e.element.server === o.server)) || e.element;
      n.extension = i;
      let r = [];
      n.enabled ? r = await n.getActionGroups() : i && (r = await BEm(i, this.contextKeyService, this.instantiationService), r.forEach(o => o.forEach(a => {
        a instanceof F_ && (a.extension = i);
      })));
      const s = [];
      for (const o of r) {
        for (const a of o) s.push(a), o$(a) && t.add(a);
        s.push(new Jc());
      }
      s.pop(), this.contextMenuService.showContextMenu({
        getAnchor: () => e.anchor,
        getActions: () => s,
        actionRunner: this.contextMenuActionRunner,
        onHide: () => t.dispose()
      });
    }
  }
  async query(e, t, n) {
    const i = /@id:(([a-z0-9A-Z][a-z0-9\-A-Z]*)\.([a-z0-9A-Z][a-z0-9\-A-Z]*))/g,
      r = [];
    let s;
    for (; (s = i.exec(e.value)) !== null;) {
      const a = s[1];
      r.push(a);
    }
    if (r.length) return {
      model: await this.queryByIds(r, t, n),
      disposables: new We()
    };
    if (ag.isLocalExtensionsQuery(e.value, e.sortBy)) return this.queryLocal(e, t);
    ag.isSearchPopularQuery(e.value) ? (e.value = e.value.replace("@popular", ""), t.sortBy = t.sortBy ? t.sortBy : "InstallCount") : ag.isSearchRecentlyPublishedQuery(e.value) && (e.value = e.value.replace("@recentlyPublished", ""), t.sortBy = t.sortBy ? t.sortBy : "PublishedDate");
    const o = {
      ...t,
      sortBy: P1k(t.sortBy) ? void 0 : t.sortBy
    };
    if (e.value.length < 2) return {
      model: await this.queryGallery(e, o, n),
      disposables: new We()
    };
    {
      const {
        extensions: a,
        disposables: c
      } = await this.justQueryLocalExtensions(new Xct("@non-marketplace" + e.value, e.sortBy), t);
      return {
        model: await this.queryGallery(e, o, n, a),
        disposables: c
      };
    }
  }
  async queryByIds(e, t, n) {
    const i = e.reduce((o, a) => (o.add(a.toLowerCase()), o), new Set()),
      r = (await this.extensionsWorkbenchService.queryLocal(this.options.server)).filter(o => i.has(o.identifier.id.toLowerCase())),
      s = r.length ? e.filter(o => r.every(a => !Ao(a.identifier, {
        id: o
      }))) : e;
    if (s.length) {
      const o = await this.extensionsWorkbenchService.getExtensions(s.map(a => ({
        id: a
      })), {
        source: "queryById"
      }, n);
      r.push(...o);
    }
    return new jH(r);
  }
  async justQueryLocalExtensions(e, t) {
    const n = await this.extensionsWorkbenchService.queryLocal(this.options.server);
    let {
      extensions: i,
      canIncludeInstalledExtensions: r,
      description: s
    } = await this.filterLocal(n, this.extensionService.extensions, e, t);
    const o = new We(),
      a = o.add(new be());
    if (r) {
      let c = !1;
      o.add(en(() => c = !0)), o.add(It.debounce(It.any(It.filter(this.extensionsWorkbenchService.onChange, l => l?.state === 1), this.extensionService.onDidChangeExtensions), () => {})(async () => {
        const l = this.options.server ? this.extensionsWorkbenchService.installed.filter(h => h.server === this.options.server) : this.extensionsWorkbenchService.local,
          {
            extensions: u
          } = await this.filterLocal(l, this.extensionService.extensions, e, t);
        if (!c) {
          const h = this.mergeAddedExtensions(i, u);
          h && (i = h, a.fire(new jH(i)));
        }
      }));
    }
    return {
      extensions: i,
      description: s,
      onDidChangeModel: a.event,
      disposables: o
    };
  }
  async queryLocal(e, t) {
    const {
      extensions: n,
      onDidChangeModel: i,
      disposables: r,
      description: s
    } = await this.justQueryLocalExtensions(e, t);
    return {
      model: new jH(n),
      onDidChangeModel: i,
      disposables: r,
      description: s
    };
  }
  async filterLocal(e, t, n, i) {
    const r = n.value;
    let s = [],
      o = !0,
      a;
    if (/@builtin/i.test(r)) s = this.filterBuiltinExtensions(e, n, i), o = !1;else if (/@installed/i.test(r)) s = this.filterInstalledExtensions(e, t, n, i);else if (/@non-marketplace/i.test(r)) s = this.filterNonMarketplaceExtensions(e, t, n, i);else if (/@outdated/i.test(r)) s = this.filterOutdatedExtensions(e, n, i);else if (/@disabled/i.test(r)) s = this.filterDisabledExtensions(e, t, n, i);else if (/@enabled/i.test(r)) s = this.filterEnabledExtensions(e, t, n, i);else if (/@workspaceUnsupported/i.test(r)) s = this.filterWorkspaceUnsupportedExtensions(e, n, i);else if (/@deprecated/i.test(n.value)) s = await this.filterDeprecatedExtensions(e, n, i);else if (/@recentlyUpdated/i.test(n.value)) s = this.filterRecentlyUpdatedExtensions(e, n, i);else if (/@feature:/i.test(n.value)) {
      const c = this.filterExtensionsByFeature(e, n);
      c && (s = c.extensions, a = c.description);
    }
    return {
      extensions: s,
      canIncludeInstalledExtensions: o,
      description: a
    };
  }
  filterBuiltinExtensions(e, t, n) {
    let {
      value: i,
      includedCategories: r,
      excludedCategories: s
    } = this.parseCategories(t.value);
    i = i.replace(/@builtin/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase();
    const o = e.filter(a => a.isBuiltin && (a.name.toLowerCase().indexOf(i) > -1 || a.displayName.toLowerCase().indexOf(i) > -1) && this.filterExtensionByCategory(a, r, s));
    return this.sortExtensions(o, n);
  }
  filterExtensionByCategory(e, t, n) {
    return !t.length && !n.length ? !0 : e.categories.length ? n.length && e.categories.some(i => n.includes(i.toLowerCase())) ? !1 : e.categories.some(i => t.includes(i.toLowerCase())) : t.includes(JOm);
  }
  parseCategories(e) {
    const t = [],
      n = [];
    return e = e.replace(/\bcategory:("([^"]*)"|([^"]\S*))(\s+|\b|$)/g, (i, r, s) => {
      const o = (s || r || "").toLowerCase();
      return o.startsWith("-") ? n.indexOf(o) === -1 && n.push(o) : t.indexOf(o) === -1 && t.push(o), "";
    }), {
      value: e,
      includedCategories: t,
      excludedCategories: n
    };
  }
  filterNonMarketplaceExtensions(e, t, n, i) {
    let r = new Xct(n.value.replace(/@non-marketplace/g, "@installed"), n.sortBy);
    const s = this.filterInstalledExtensions(e, t, r, i);
    r = new Xct(n.value.replace(/@non-marketplace/g, "@builtin"), n.sortBy);
    const o = this.filterBuiltinExtensions([], r, i),
      a = [...s, ...o];
    return this.sortExtensions(a, i);
  }
  filterInstalledExtensions(e, t, n, i) {
    let {
      value: r,
      includedCategories: s,
      excludedCategories: o
    } = this.parseCategories(n.value);
    r = r.replace(/@installed/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase();
    const a = l => (l.name.toLowerCase().indexOf(r) > -1 || l.displayName.toLowerCase().indexOf(r) > -1 || l.description.toLowerCase().indexOf(r) > -1) && this.filterExtensionByCategory(l, s, o);
    let c;
    if (i.sortBy !== void 0) c = e.filter(l => !l.isBuiltin && a(l)), c = this.sortExtensions(c, i);else {
      c = e.filter(b => (!b.isBuiltin || b.outdated || b.runtimeState !== void 0) && a(b));
      const l = t.reduce((b, y) => (b.set(y.identifier.value, y), b), new CN()),
        u = (b, y) => {
          const w = l.get(b.identifier.id),
            E = !!w && this.extensionManagementServerService.getExtensionManagementServer(DNe(w)) === b.server,
            x = l.get(y.identifier.id),
            A = x && this.extensionManagementServerService.getExtensionManagementServer(DNe(x)) === y.server;
          if (E && A) return b.displayName.localeCompare(y.displayName);
          const M = b.local && oLe(b.local.manifest),
            D = y.local && oLe(y.local.manifest);
          return !E && !A ? M ? -1 : D ? 1 : b.displayName.localeCompare(y.displayName) : E && D || A && M ? b.displayName.localeCompare(y.displayName) : E ? -1 : 1;
        },
        h = [],
        p = [],
        g = [],
        f = [],
        v = [];
      for (const b of c) b.enablementState === 6 ? h.push(b) : b.deprecationInfo ? p.push(b) : b.outdated && this.extensionEnablementService.isEnabledEnablementState(b.enablementState) ? g.push(b) : b.runtimeState ? f.push(b) : v.push(b);
      c = [...h.sort(u), ...p.sort(u), ...g.sort(u), ...f.sort(u), ...v.sort(u)];
    }
    return c;
  }
  filterOutdatedExtensions(e, t, n) {
    let {
      value: i,
      includedCategories: r,
      excludedCategories: s
    } = this.parseCategories(t.value);
    i = i.replace(/@outdated/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase();
    const o = e.sort((a, c) => a.displayName.localeCompare(c.displayName)).filter(a => a.outdated && (a.name.toLowerCase().indexOf(i) > -1 || a.displayName.toLowerCase().indexOf(i) > -1) && this.filterExtensionByCategory(a, r, s));
    return this.sortExtensions(o, n);
  }
  filterDisabledExtensions(e, t, n, i) {
    let {
      value: r,
      includedCategories: s,
      excludedCategories: o
    } = this.parseCategories(n.value);
    r = r.replace(/@disabled/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase();
    const a = e.sort((c, l) => c.displayName.localeCompare(l.displayName)).filter(c => t.every(l => !Ao({
      id: l.identifier.value,
      uuid: l.uuid
    }, c.identifier)) && (c.name.toLowerCase().indexOf(r) > -1 || c.displayName.toLowerCase().indexOf(r) > -1) && this.filterExtensionByCategory(c, s, o));
    return this.sortExtensions(a, i);
  }
  filterEnabledExtensions(e, t, n, i) {
    let {
      value: r,
      includedCategories: s,
      excludedCategories: o
    } = this.parseCategories(n.value);
    r = r ? r.replace(/@enabled/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase() : "", e = e.filter(c => !c.isBuiltin);
    const a = e.sort((c, l) => c.displayName.localeCompare(l.displayName)).filter(c => t.some(l => Ao({
      id: l.identifier.value,
      uuid: l.uuid
    }, c.identifier)) && (c.name.toLowerCase().indexOf(r) > -1 || c.displayName.toLowerCase().indexOf(r) > -1) && this.filterExtensionByCategory(c, s, o));
    return this.sortExtensions(a, i);
  }
  filterWorkspaceUnsupportedExtensions(e, t, n) {
    const r = t.value.match(/^\s*@workspaceUnsupported(?::(untrusted|virtual)(Partial)?)?(?:\s+([^\s]*))?/i);
    if (!r) return [];
    const s = r[1]?.toLowerCase(),
      o = !!r[2],
      a = r[3]?.toLowerCase();
    a && (e = e.filter(p => p.name.toLowerCase().indexOf(a) > -1 || p.displayName.toLowerCase().indexOf(a) > -1));
    const c = (p, g) => p.local && this.extensionManifestPropertiesService.getExtensionVirtualWorkspaceSupportType(p.local.manifest) === g,
      l = (p, g) => {
        if (!p.local) return !1;
        const f = this.extensionEnablementService.getEnablementState(p.local);
        return f !== 11 && f !== 12 && f !== 0 && f !== 8 ? !1 : this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(p.local.manifest) === g ? !0 : g === !1 ? Vtr(e.map(b => b.local), p.local).some(b => this.extensionManifestPropertiesService.getExtensionUntrustedWorkspaceSupportType(b.manifest) === g) : !1;
      },
      u = GVt(this.workspaceService.getWorkspace()),
      h = !this.workspaceTrustManagementService.isWorkspaceTrusted();
    return s === "virtual" ? e = e.filter(p => u && c(p, o ? "limited" : !1) && !(h && l(p, !1))) : s === "untrusted" ? e = e.filter(p => l(p, o ? "limited" : !1) && !(u && c(p, !1))) : e = e.filter(p => u && !c(p, !0) || h && !l(p, !0)), this.sortExtensions(e, n);
  }
  async filterDeprecatedExtensions(e, t, n) {
    const i = t.value.replace(/@deprecated/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase(),
      r = await this.extensionManagementService.getExtensionsControlManifest(),
      s = Object.keys(r.deprecated);
    return e = e.filter(o => s.includes(o.identifier.id) && (!i || o.name.toLowerCase().indexOf(i) > -1 || o.displayName.toLowerCase().indexOf(i) > -1)), this.sortExtensions(e, n);
  }
  filterRecentlyUpdatedExtensions(e, t, n) {
    let {
      value: i,
      includedCategories: r,
      excludedCategories: s
    } = this.parseCategories(t.value);
    const o = Date.now();
    e = e.filter(c => !c.isBuiltin && !c.outdated && c.local?.updated && c.local?.installedTimestamp !== void 0 && o - c.local.installedTimestamp < ag.RECENT_UPDATE_DURATION), i = i.replace(/@recentlyUpdated/g, "").replace(/@sort:(\w+)(-\w*)?/g, "").trim().toLowerCase();
    const a = e.filter(c => (c.name.toLowerCase().indexOf(i) > -1 || c.displayName.toLowerCase().indexOf(i) > -1) && this.filterExtensionByCategory(c, r, s));
    return n.sortBy = n.sortBy ?? "UpdateDate", this.sortExtensions(a, n);
  }
  filterExtensionsByFeature(e, t) {
    const i = t.value.replace(/@feature:/g, "").trim().split(" ")[0],
      r = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeature(i);
    if (!r) return;
    this.extensionsViewState && (this.extensionsViewState.filters.featureId = i);
    const s = r.renderer ? this.instantiationService.createInstance(r.renderer) : void 0;
    try {
      const o = [];
      for (const a of e) {
        if (!a.local) continue;
        const c = this.extensionFeaturesManagementService.getAccessData(new Bu(a.identifier.id), i),
          l = s?.shouldRender(a.local.manifest);
        (c || l) && o.push([a, c?.accessTimes.length ?? 0]);
      }
      return {
        extensions: o.sort(([, a], [, c]) => c - a).map(([a]) => a),
        description: k(6711, null, r.label)
      };
    } finally {
      s?.dispose();
    }
  }
  mergeAddedExtensions(e, t) {
    const n = [...e],
      i = s => {
        let o = -1;
        const a = t[s];
        return a && (o = n.findIndex(c => Ao(c.identifier, a.identifier)), o === -1) ? i(s - 1) : o;
      };
    let r = !1;
    for (let s = 0; s < t.length; s++) {
      const o = t[s];
      e.every(a => !Ao(a.identifier, o.identifier)) && (r = !0, e.splice(i(s - 1) + 1, 0, o));
    }
    return r ? e : void 0;
  }
  async queryGallery(e, t, n, i) {
    const r = t.sortBy !== void 0;
    if (!r && !e.value.trim() && (t.sortBy = "InstallCount"), this.isRecommendationsQuery(e)) return this.queryRecommendations(e, t, n);
    const s = e.value;
    if (!s) {
      t.source = "viewlet";
      const c = await this.extensionsWorkbenchService.queryGallery(t, n);
      return new jH(c);
    }
    if (/\bext:([^\s]+)\b/g.test(s)) {
      t.text = s, t.source = "file-extension-tags";
      const c = await this.extensionsWorkbenchService.queryGallery(t, n);
      return new jH(c);
    }
    if (t.text = s.substring(0, 350), t.source = "searchText", r || /\b(category|tag):([^\s]+)\b/gi.test(s) || /\bfeatured(\s+|\b|$)/gi.test(s)) {
      const c = await this.extensionsWorkbenchService.queryGallery(t, n);
      return new jH(c);
    }
    const [o, a] = await Promise.all([this.extensionsWorkbenchService.queryGallery(t, n), this.getPreferredExtensions(t.text.toLowerCase(), n).catch(() => [])]);
    return a.length ? new Y1k(a, o) : new jH(o);
  }
  async getPreferredExtensions(e, t) {
    const n = this.extensionsWorkbenchService.local.filter(s => !s.isBuiltin && (s.name.toLowerCase().indexOf(e) > -1 || s.displayName.toLowerCase().indexOf(e) > -1 || s.description.toLowerCase().indexOf(e) > -1)),
      i = new Set();
    if (n.length) {
      const s = [];
      for (const o of n) o.identifier.uuid && i.add(o.identifier.uuid), !o.gallery && o.identifier.uuid && s.push(o.identifier);
      s.length && this.extensionsWorkbenchService.getExtensions(s, ur.None).catch(o => null);
    }
    const r = [];
    try {
      const s = await this.extensionManagementService.getExtensionsControlManifest();
      if (Array.isArray(s.search)) {
        for (const o of s.search) if (o.query && o.query.toLowerCase() === e && Array.isArray(o.preferredResults)) {
          r.push(...o.preferredResults);
          break;
        }
      }
      if (r.length) {
        const o = await this.extensionsWorkbenchService.getExtensions(r.map(a => ({
          id: a
        })), t);
        for (const a of o) a.identifier.uuid && !i.has(a.identifier.uuid) && n.push(a);
      }
    } catch (s) {
      this.logService.warn("Failed to get preferred results from the extensions control manifest.", s);
    }
    return n;
  }
  sortExtensions(e, t) {
    switch (t.sortBy) {
      case "InstallCount":
        e = e.sort((n, i) => typeof i.installCount == "number" && typeof n.installCount == "number" ? i.installCount - n.installCount : NaN);
        break;
      case "UpdateDate":
        e = e.sort((n, i) => typeof i.local?.installedTimestamp == "number" && typeof n.local?.installedTimestamp == "number" ? i.local.installedTimestamp - n.local.installedTimestamp : typeof i.local?.installedTimestamp == "number" ? 1 : typeof n.local?.installedTimestamp == "number" ? -1 : NaN);
        break;
      case "AverageRating":
      case "WeightedRating":
        e = e.sort((n, i) => typeof i.rating == "number" && typeof n.rating == "number" ? i.rating - n.rating : NaN);
        break;
      default:
        e = e.sort((n, i) => n.displayName.localeCompare(i.displayName));
        break;
    }
    return t.sortOrder === 2 && (e = e.reverse()), e;
  }
  isRecommendationsQuery(e) {
    return ag.isWorkspaceRecommendedExtensionsQuery(e.value) || ag.isKeymapsRecommendedExtensionsQuery(e.value) || ag.isLanguageRecommendedExtensionsQuery(e.value) || ag.isExeRecommendedExtensionsQuery(e.value) || ag.isRemoteRecommendedExtensionsQuery(e.value) || /@recommended:all/i.test(e.value) || ag.isSearchRecommendedExtensionsQuery(e.value) || ag.isRecommendedExtensionsQuery(e.value);
  }
  async queryRecommendations(e, t, n) {
    return ag.isWorkspaceRecommendedExtensionsQuery(e.value) ? this.getWorkspaceRecommendationsModel(e, t, n) : ag.isKeymapsRecommendedExtensionsQuery(e.value) ? this.getKeymapRecommendationsModel(e, t, n) : ag.isLanguageRecommendedExtensionsQuery(e.value) ? this.getLanguageRecommendationsModel(e, t, n) : ag.isExeRecommendedExtensionsQuery(e.value) ? this.getExeRecommendationsModel(e, t, n) : ag.isRemoteRecommendedExtensionsQuery(e.value) ? this.getRemoteRecommendationsModel(e, t, n) : /@recommended:all/i.test(e.value) ? this.getAllRecommendationsModel(t, n) : ag.isSearchRecommendedExtensionsQuery(e.value) || ag.isRecommendedExtensionsQuery(e.value) && t.sortBy !== void 0 ? this.searchRecommendations(e, t, n) : ag.isRecommendedExtensionsQuery(e.value) ? this.getOtherRecommendationsModel(e, t, n) : new jH([]);
  }
  async getInstallableRecommendations(e, t, n) {
    const i = [];
    if (e.length) {
      const r = [],
        s = [];
      for (const o of e) typeof o == "string" ? r.push(o) : s.push(o);
      if (r.length) try {
        const o = await this.extensionsWorkbenchService.getExtensions(r.map(a => ({
          id: a
        })), {
          source: t.source
        }, n);
        for (const a of o) a.gallery && !a.deprecationInfo && (await this.extensionManagementService.canInstall(a.gallery)) === !0 && i.push(a);
      } catch (o) {
        if (!s.length || !this.isOfflineError(o)) throw o;
      }
      if (s.length) {
        const o = await this.extensionsWorkbenchService.getResourceExtensions(s, !0);
        for (const a of o) (await this.extensionsWorkbenchService.canInstall(a)) === !0 && i.push(a);
      }
    }
    return i;
  }
  async getWorkspaceRecommendations() {
    const e = await this.extensionRecommendationsService.getWorkspaceRecommendations(),
      {
        important: t
      } = await this.extensionRecommendationsService.getConfigBasedRecommendations();
    for (const n of t) e.find(i => i === n) || e.push(n);
    return e;
  }
  async getWorkspaceRecommendationsModel(e, t, n) {
    const i = await this.getWorkspaceRecommendations(),
      r = await this.getInstallableRecommendations(i, {
        ...t,
        source: "recommendations-workspace"
      }, n);
    return new jH(r);
  }
  async getKeymapRecommendationsModel(e, t, n) {
    const i = e.value.replace(/@recommended:keymaps/g, "").trim().toLowerCase(),
      r = this.extensionRecommendationsService.getKeymapRecommendations(),
      s = (await this.getInstallableRecommendations(r, {
        ...t,
        source: "recommendations-keymaps"
      }, n)).filter(o => o.identifier.id.toLowerCase().indexOf(i) > -1);
    return new jH(s);
  }
  async getLanguageRecommendationsModel(e, t, n) {
    const i = e.value.replace(/@recommended:languages/g, "").trim().toLowerCase(),
      r = this.extensionRecommendationsService.getLanguageRecommendations(),
      s = (await this.getInstallableRecommendations(r, {
        ...t,
        source: "recommendations-languages"
      }, n)).filter(o => o.identifier.id.toLowerCase().indexOf(i) > -1);
    return new jH(s);
  }
  async getRemoteRecommendationsModel(e, t, n) {
    const i = e.value.replace(/@recommended:remotes/g, "").trim().toLowerCase(),
      r = this.extensionRecommendationsService.getRemoteRecommendations(),
      s = (await this.getInstallableRecommendations(r, {
        ...t,
        source: "recommendations-remotes"
      }, n)).filter(o => o.identifier.id.toLowerCase().indexOf(i) > -1);
    return new jH(s);
  }
  async getExeRecommendationsModel(e, t, n) {
    const i = e.value.replace(/@exe:/g, "").trim().toLowerCase(),
      {
        important: r,
        others: s
      } = await this.extensionRecommendationsService.getExeBasedRecommendations(i.startsWith('"') ? i.substring(1, i.length - 1) : i),
      o = await this.getInstallableRecommendations([...r, ...s], {
        ...t,
        source: "recommendations-exe"
      }, n);
    return new jH(o);
  }
  async getOtherRecommendationsModel(e, t, n) {
    const i = await this.getOtherRecommendations(),
      r = await this.getInstallableRecommendations(i, {
        ...t,
        source: "recommendations-other",
        sortBy: void 0
      }, n),
      s = id(i.map(o => r.find(a => Ao(a.identifier, {
        id: o
      }))));
    return new jH(s);
  }
  async getOtherRecommendations() {
    const e = (await this.extensionsWorkbenchService.queryLocal(this.options.server)).map(n => n.identifier.id.toLowerCase()),
      t = (await this.getWorkspaceRecommendations()).map(n => ns(n) ? n.toLowerCase() : n);
    return eg((await Promise.all([this.extensionRecommendationsService.getImportantRecommendations(), this.extensionRecommendationsService.getFileBasedRecommendations(), this.extensionRecommendationsService.getOtherRecommendations()])).flat().filter(n => !e.includes(n.toLowerCase()) && !t.includes(n.toLowerCase())), n => n.toLowerCase());
  }
  async getAllRecommendationsModel(e, t) {
    const n = await this.extensionsWorkbenchService.queryLocal(this.options.server),
      i = n.map(a => a.identifier.id.toLowerCase()),
      r = eg((await Promise.all([this.getWorkspaceRecommendations(), this.extensionRecommendationsService.getImportantRecommendations(), this.extensionRecommendationsService.getFileBasedRecommendations(), this.extensionRecommendationsService.getOtherRecommendations()])).flat().filter(a => ns(a) ? !i.includes(a.toLowerCase()) : !n.some(c => c.local && this.uriIdentityService.extUri.isEqual(c.local.location, a)))),
      s = await this.getInstallableRecommendations(r, {
        ...e,
        source: "recommendations-all",
        sortBy: void 0
      }, t),
      o = [];
    for (let a = 0; a < s.length && o.length < 8; a++) {
      const c = r[a];
      if (ns(c)) {
        const l = s.find(u => Ao(u.identifier, {
          id: c
        }));
        l && o.push(l);
      } else {
        const l = s.find(u => u.resourceExtension && this.uriIdentityService.extUri.isEqual(u.resourceExtension.location, c));
        l && o.push(l);
      }
    }
    return new jH(o);
  }
  async searchRecommendations(e, t, n) {
    const i = e.value.replace(/@recommended/g, "").trim().toLowerCase(),
      r = eg([...(await this.getWorkspaceRecommendations()), ...(await this.getOtherRecommendations())]),
      s = (await this.getInstallableRecommendations(r, {
        ...t,
        source: "recommendations",
        sortBy: void 0
      }, n)).filter(o => o.identifier.id.toLowerCase().indexOf(i) > -1);
    return new jH(this.sortExtensions(s, t));
  }
  setModel(e, t, n) {
    this.list && (this.list.model = new QOm(e), this.updateBody(t), n || (this.list.scrollTop = 0)), this.badge && this.badge.setCount(this.count());
  }
  updateModel(e) {
    this.list && (this.list.model = new QOm(e), this.updateBody()), this.badge && this.badge.setCount(this.count());
  }
  updateBody(e) {
    if (this.bodyTemplate) {
      const t = this.count();
      this.bodyTemplate.extensionsList.classList.toggle("hidden", t === 0), this.bodyTemplate.messageContainer.classList.toggle("hidden", !e && t > 0), this.isBodyVisible() && (e ? (this.bodyTemplate.messageSeverityIcon.className = KHe.className(e.severity), this.bodyTemplate.messageBox.textContent = e.text) : this.count() === 0 && (this.bodyTemplate.messageSeverityIcon.className = "", this.bodyTemplate.messageBox.textContent = k(6712, null)), this.bodyTemplate.messageBox.textContent && Gy(this.bodyTemplate.messageBox.textContent));
    }
    this.updateSize();
  }
  getMessage(e) {
    return this.isOfflineError(e) ? {
      text: k(6713, null),
      severity: _i.Warning
    } : {
      text: k(6714, null, Wm(e)),
      severity: _i.Error
    };
  }
  isOfflineError(e) {
    return e instanceof iqt ? e.code === "Offline" : Ovm(e);
  }
  updateSize() {
    this.options.flexibleHeight && (this.maximumBodySize = this.list?.model.length ? Number.POSITIVE_INFINITY : 0, this.storageService.store(`${this.id}.size`, this.list?.model.length || 0, 0, 1));
  }
  openExtension(e, t) {
    e = this.extensionsWorkbenchService.local.filter(n => Ao(n.identifier, e.identifier))[0] || e, this.extensionsWorkbenchService.open(e, t).then(void 0, n => this.onError(n));
  }
  onError(e) {
    if (Ia(e)) return;
    const t = e && e.message || "";
    if (/ECONNREFUSED/.test(t)) {
      const n = I3t(k(6715, null), [new dr("open user settings", k(6716, null), void 0, !0, () => this.preferencesService.openUserSettings())]);
      this.notificationService.error(n);
      return;
    }
    this.notificationService.error(e);
  }
  dispose() {
    super.dispose(), this.queryRequest && (this.queryRequest.request.cancel(), this.queryRequest = null), this.queryResult && (this.queryResult.disposables.dispose(), this.queryResult = void 0), this.list = null;
  }
  static isLocalExtensionsQuery(e, t) {
    return this.isInstalledExtensionsQuery(e) || this.isSearchInstalledExtensionsQuery(e) || this.isOutdatedExtensionsQuery(e) || this.isEnabledExtensionsQuery(e) || this.isDisabledExtensionsQuery(e) || this.isBuiltInExtensionsQuery(e) || this.isSearchBuiltInExtensionsQuery(e) || this.isBuiltInGroupExtensionsQuery(e) || this.isSearchDeprecatedExtensionsQuery(e) || this.isSearchWorkspaceUnsupportedExtensionsQuery(e) || this.isSearchRecentlyUpdatedQuery(e) || this.isSearchExtensionUpdatesQuery(e) || this.isSortInstalledExtensionsQuery(e, t) || this.isFeatureExtensionsQuery(e);
  }
  static isSearchBuiltInExtensionsQuery(e) {
    return /@builtin\s.+/i.test(e);
  }
  static isBuiltInExtensionsQuery(e) {
    return /^\s*@builtin$/i.test(e.trim());
  }
  static isBuiltInGroupExtensionsQuery(e) {
    return /^\s*@builtin:.+$/i.test(e.trim());
  }
  static isSearchWorkspaceUnsupportedExtensionsQuery(e) {
    return /^\s*@workspaceUnsupported(:(untrusted|virtual)(Partial)?)?(\s|$)/i.test(e);
  }
  static isInstalledExtensionsQuery(e) {
    return /@installed$/i.test(e);
  }
  static isSearchInstalledExtensionsQuery(e) {
    return /@installed\s./i.test(e) || this.isFeatureExtensionsQuery(e);
  }
  static isOutdatedExtensionsQuery(e) {
    return /@outdated/i.test(e);
  }
  static isEnabledExtensionsQuery(e) {
    return /@enabled/i.test(e);
  }
  static isDisabledExtensionsQuery(e) {
    return /@disabled/i.test(e);
  }
  static isSearchDeprecatedExtensionsQuery(e) {
    return /@deprecated\s?.*/i.test(e);
  }
  static isRecommendedExtensionsQuery(e) {
    return /^@recommended$/i.test(e.trim());
  }
  static isSearchRecommendedExtensionsQuery(e) {
    return /@recommended\s.+/i.test(e);
  }
  static isWorkspaceRecommendedExtensionsQuery(e) {
    return /@recommended:workspace/i.test(e);
  }
  static isExeRecommendedExtensionsQuery(e) {
    return /@exe:.+/i.test(e);
  }
  static isRemoteRecommendedExtensionsQuery(e) {
    return /@recommended:remotes/i.test(e);
  }
  static isKeymapsRecommendedExtensionsQuery(e) {
    return /@recommended:keymaps/i.test(e);
  }
  static isLanguageRecommendedExtensionsQuery(e) {
    return /@recommended:languages/i.test(e);
  }
  static isSortInstalledExtensionsQuery(e, t) {
    return t !== void 0 && t !== "" && e === "" || !t && /^@sort:\S*$/i.test(e);
  }
  static isSearchPopularQuery(e) {
    return /@popular/i.test(e);
  }
  static isSearchRecentlyPublishedQuery(e) {
    return /@recentlyPublished/i.test(e);
  }
  static isSearchRecentlyUpdatedQuery(e) {
    return /@recentlyUpdated/i.test(e);
  }
  static isSearchExtensionUpdatesQuery(e) {
    return /@updates/i.test(e);
  }
  static isSortUpdateDateQuery(e) {
    return /@sort:updateDate/i.test(e);
  }
  static isFeatureExtensionsQuery(e) {
    return /@feature:/i.test(e);
  }
  focus() {
    super.focus(), this.list && (this.list.getFocus().length || this.list.getSelection().length || this.list.focusNext(), this.list.domFocus());
  }
};
ag.RECENT_UPDATE_DURATION = 10080 * 60 * 1e3, ag = re([C(2, pi), C(3, Yr), C(4, Jo), C(5, wt), C(6, Gr), C(7, Ua), C(8, mh), C(9, bGe), C(10, jh), C(11, _a), C(12, qt), C(13, ei), C(14, qM), C(15, N4), C(16, aP), C(17, ei), C(18, Ko), C(19, Tn), C(20, ah), C(21, zs), C(22, sg), C(23, _n), C(24, oE), C(25, qk), C(26, Vc), C(27, Xs), C(28, _Ie), C(29, xa), C(30, Gn)], ag);