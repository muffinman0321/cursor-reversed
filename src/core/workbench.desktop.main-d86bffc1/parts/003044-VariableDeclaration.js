var Zct = new Mt("defaultExtensionViews", !0),
  aFm = new Mt("extensionsSortByValue", ""),
  cFm = new Mt("searchMarketplaceExtensions", !1),
  lFm = new Mt("extensionSearchHasText", !1),
  hTk = new Mt("installedExtensions", !1),
  pTk = new Mt("searchInstalledExtensions", !1),
  mTk = new Mt("searchRecentlyUpdatedExtensions", !1),
  hRa = new Mt("searchExtensionUpdates", !1),
  gTk = new Mt("searchOutdatedExtensions", !1),
  fTk = new Mt("searchEnabledExtensions", !1),
  vTk = new Mt("searchDisabledExtensions", !1),
  _Tk = new Mt("hasInstalledExtensions", !0),
  dsn = new Mt("builtInExtensions", !1),
  bTk = new Mt("searchBuiltInExtensions", !1),
  SQn = new Mt("searchUnsupportedWorkspaceExtensions", !1),
  uFm = new Mt("searchDeprecatedExtensions", !1),
  dFm = new Mt("recommendedExtensions", !1),
  hFm = new Mt("sortByUpdateDate", !1),
  pFm = new Mt("extensionsSearchValue", ""),
  mFm = De(6685, "Remote"),
  pRa = class extends Ee {
    constructor(e, t, n, i) {
      super(), this.extensionManagementServerService = e, this.labelService = t, this.contextKeyService = i, this.container = n.getViewContainerById(xB), this.registerViews();
    }
    registerViews() {
      const e = [];
      e.push(...this.createDefaultExtensionsViewDescriptors()), e.push(...this.createSearchExtensionsViewDescriptors()), e.push(...this.createRecommendedExtensionsViewDescriptors()), e.push(...this.createBuiltinExtensionsViewDescriptors()), e.push(...this.createUnsupportedWorkspaceExtensionsViewDescriptors()), e.push(...this.createOtherLocalFilteredExtensionsViewDescriptors());
      const t = yn.as(Am.ViewsRegistry),
        n = e.filter(i => t.getView(i.id) === null);
      n.length !== 0 && t.registerViews(n, this.container);
    }
    createDefaultExtensionsViewDescriptors() {
      const e = [],
        t = [];
      this.extensionManagementServerService.localExtensionManagementServer && t.push(this.extensionManagementServerService.localExtensionManagementServer), this.extensionManagementServerService.remoteExtensionManagementServer && t.push(this.extensionManagementServerService.remoteExtensionManagementServer), this.extensionManagementServerService.webExtensionManagementServer && t.push(this.extensionManagementServerService.webExtensionManagementServer);
      const n = (s, o) => t.length > 1 ? `${o.label} - ${s}` : s;
      let i = It.None;
      if (this.extensionManagementServerService.webExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer) {
        const s = new Set();
        s.add("hasInstalledWebExtensions"), i = It.filter(this.contextKeyService.onDidChangeContext, o => o.affectsSome(s));
      }
      const r = It.any(this.labelService.onDidChangeFormatters, i);
      for (const s of t) {
        const o = () => n(k(6666, null), s),
          a = It.map(r, () => o()),
          c = t.length > 1 ? `workbench.views.extensions.${s.id}.installed` : "workbench.views.extensions.installed";
        e.push({
          id: c,
          get name() {
            return {
              value: o(),
              original: n("Installed", s)
            };
          },
          weight: 100,
          order: 1,
          when: he.and(Zct),
          ctorDescriptor: new uc(N1k, [{
            server: s,
            flexibleHeight: !0,
            onDidChangeTitle: a
          }]),
          canToggleVisibility: t.length === 1
        }), s === this.extensionManagementServerService.remoteExtensionManagementServer && this.extensionManagementServerService.localExtensionManagementServer && this._register(Ye(class extends vt {
          constructor() {
            super({
              id: "workbench.extensions.installLocalExtensions",
              get title() {
                return De(6686, "Install Local Extensions in '{0}'...", s.label);
              },
              category: mFm,
              icon: Lek,
              f1: !0,
              menu: {
                id: Le.ViewTitle,
                when: he.equals("view", c),
                group: "navigation"
              }
            });
          }
          run(u) {
            return u.get(wt).createInstance(Qka).run();
          }
        }));
      }
      return this.extensionManagementServerService.localExtensionManagementServer && this.extensionManagementServerService.remoteExtensionManagementServer && this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.extensions.actions.installLocalExtensionsInRemote",
            title: De(6687, "Install Remote Extensions Locally..."),
            category: mFm,
            f1: !0
          });
        }
        run(o) {
          return o.get(wt).createInstance(Jka, "workbench.extensions.actions.installLocalExtensionsInRemote").run();
        }
      })), e.push({
        id: "workbench.views.extensions.popular",
        name: De(6688, "Popular"),
        ctorDescriptor: new uc(L1k, [{
          hideBadge: !0
        }]),
        when: he.and(Zct, he.not("hasInstalledExtensions"), jN),
        weight: 60,
        order: 2,
        canToggleVisibility: !1
      }), e.push({
        id: "extensions.recommendedList",
        name: De(6689, "Recommended"),
        ctorDescriptor: new uc(q1k, [{
          flexibleHeight: !0
        }]),
        when: he.and(Zct, hFm.negate(), he.not("config.extensions.showRecommendationsOnlyOnDemand"), jN),
        weight: 40,
        order: 3,
        canToggleVisibility: !0
      }), t.length === 1 && (e.push({
        id: "workbench.views.extensions.enabled",
        name: De(6690, "Enabled"),
        ctorDescriptor: new uc(O1k, [{}]),
        when: he.and(Zct, he.has("hasInstalledExtensions")),
        hideByDefault: !0,
        weight: 40,
        order: 4,
        canToggleVisibility: !0
      }), e.push({
        id: "workbench.views.extensions.disabled",
        name: De(6691, "Disabled"),
        ctorDescriptor: new uc(F1k, [{}]),
        when: he.and(Zct, he.has("hasInstalledExtensions")),
        hideByDefault: !0,
        weight: 10,
        order: 5,
        canToggleVisibility: !0
      })), e;
    }
    createSearchExtensionsViewDescriptors() {
      const e = [];
      return e.push({
        id: "workbench.views.extensions.marketplace",
        name: De(6692, "Marketplace"),
        ctorDescriptor: new uc(V1k, [{}]),
        when: he.and(he.has("searchMarketplaceExtensions"))
      }), e.push({
        id: "workbench.views.extensions.searchInstalled",
        name: De(6693, "Installed"),
        ctorDescriptor: new uc(ag, [{}]),
        when: he.or(he.has("searchInstalledExtensions"), he.has("installedExtensions"))
      }), e.push({
        id: "workbench.views.extensions.searchRecentlyUpdated",
        name: De(6694, "Recently Updated"),
        ctorDescriptor: new uc(U1k, [{}]),
        when: he.or(hRa, he.has("searchRecentlyUpdatedExtensions")),
        order: 2
      }), e.push({
        id: "workbench.views.extensions.searchEnabled",
        name: De(6695, "Enabled"),
        ctorDescriptor: new uc(ag, [{}]),
        when: he.and(he.has("searchEnabledExtensions"))
      }), e.push({
        id: "workbench.views.extensions.searchDisabled",
        name: De(6696, "Disabled"),
        ctorDescriptor: new uc(ag, [{}]),
        when: he.and(he.has("searchDisabledExtensions"))
      }), e.push({
        id: O3p,
        name: De(6697, "Available Updates"),
        ctorDescriptor: new uc(B1k, [{}]),
        when: he.or(hRa, he.has("searchOutdatedExtensions")),
        order: 1
      }), e.push({
        id: "workbench.views.extensions.searchBuiltin",
        name: De(6698, "Builtin"),
        ctorDescriptor: new uc(ag, [{}]),
        when: he.and(he.has("searchBuiltInExtensions"))
      }), e.push({
        id: "workbench.views.extensions.searchWorkspaceUnsupported",
        name: De(6699, "Workspace Unsupported"),
        ctorDescriptor: new uc(ag, [{}]),
        when: he.and(he.has("searchWorkspaceUnsupportedExtensions"))
      }), e;
    }
    createRecommendedExtensionsViewDescriptors() {
      const e = [];
      return e.push({
        id: Wvr,
        name: De(6700, "Workspace Recommendations"),
        ctorDescriptor: new uc(K1k, [{}]),
        when: he.and(he.has("recommendedExtensions"), Ry.notEqualsTo("empty")),
        order: 1
      }), e.push({
        id: "workbench.views.extensions.otherRecommendations",
        name: De(6701, "Other Recommendations"),
        ctorDescriptor: new uc(z1k, [{}]),
        when: he.has("recommendedExtensions"),
        order: 2
      }), e;
    }
    createBuiltinExtensionsViewDescriptors() {
      const e = [],
        t = ["themes", "programming languages"],
        n = WWt.filter(r => !t.includes(r.toLowerCase()));
      n.push(JOm);
      const i = `${n.map(r => `category:"${r}"`).join(" ")} ${t.map(r => `category:"-${r}"`).join(" ")}`;
      return e.push({
        id: "workbench.views.extensions.builtinFeatureExtensions",
        name: De(6702, "Features"),
        ctorDescriptor: new uc(yQn, [{
          query: `@builtin ${i}`
        }]),
        when: he.has("builtInExtensions")
      }), e.push({
        id: "workbench.views.extensions.builtinThemeExtensions",
        name: De(6703, "Themes"),
        ctorDescriptor: new uc(yQn, [{
          query: "@builtin category:themes"
        }]),
        when: he.has("builtInExtensions")
      }), e.push({
        id: "workbench.views.extensions.builtinProgrammingLanguageExtensions",
        name: De(6704, "Programming Languages"),
        ctorDescriptor: new uc(yQn, [{
          query: '@builtin category:"programming languages"'
        }]),
        when: he.has("builtInExtensions")
      }), e;
    }
    createUnsupportedWorkspaceExtensionsViewDescriptors() {
      const e = [];
      return e.push({
        id: "workbench.views.extensions.untrustedUnsupportedExtensions",
        name: De(6705, "Disabled in Restricted Mode"),
        ctorDescriptor: new uc($1k, [{}]),
        when: he.and(SQn)
      }), e.push({
        id: "workbench.views.extensions.untrustedPartiallySupportedExtensions",
        name: De(6706, "Limited in Restricted Mode"),
        ctorDescriptor: new uc(H1k, [{}]),
        when: he.and(SQn)
      }), e.push({
        id: "workbench.views.extensions.virtualUnsupportedExtensions",
        name: De(6707, "Disabled in Virtual Workspaces"),
        ctorDescriptor: new uc(W1k, [{}]),
        when: he.and(yrt, SQn)
      }), e.push({
        id: "workbench.views.extensions.virtualPartiallySupportedExtensions",
        name: De(6708, "Limited in Virtual Workspaces"),
        ctorDescriptor: new uc(G1k, [{}]),
        when: he.and(yrt, SQn)
      }), e;
    }
    createOtherLocalFilteredExtensionsViewDescriptors() {
      const e = [];
      return e.push({
        id: "workbench.views.extensions.deprecatedExtensions",
        name: De(6709, "Deprecated"),
        ctorDescriptor: new uc(j1k, [{}]),
        when: he.and(uFm)
      }), e;
    }
  };
pRa = re([C(0, qM), C(1, pc), C(2, ah), C(3, Tn)], pRa);
var mRa = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y, w, E, x, A, M, D) {
    super(xB, {
      mergeViewWithContainerWhenSingleView: !0
    }, n, u, e, f, v, l, h, p, b, E), this.progressService = t, this.editorGroupService = i, this.extensionsWorkbenchService = s, this.extensionManagementServerService = o, this.notificationService = a, this.paneCompositeService = c, this.contextKeyService = g, this.preferencesService = y, this.commandService = w, this.openerService = x, this.reactiveStorageService = A, this.prettyDialogService = M, this.productService = D, this.extensionGalleryManifest = null, this.notificationDisposables = this._register(new on()), this.searchDelayer = new bg(500), this.extensionsSearchValueContextKey = pFm.bindTo(g), this.defaultViewsContextKey = Zct.bindTo(g), this.sortByContextKey = aFm.bindTo(g), this.searchMarketplaceExtensionsContextKey = cFm.bindTo(g), this.searchHasTextContextKey = lFm.bindTo(g), this.sortByUpdateDateContextKey = hFm.bindTo(g), this.installedExtensionsContextKey = hTk.bindTo(g), this.searchInstalledExtensionsContextKey = pTk.bindTo(g), this.searchRecentlyUpdatedExtensionsContextKey = mTk.bindTo(g), this.searchExtensionUpdatesContextKey = hRa.bindTo(g), this.searchWorkspaceUnsupportedExtensionsContextKey = SQn.bindTo(g), this.searchDeprecatedExtensionsContextKey = uFm.bindTo(g), this.searchOutdatedExtensionsContextKey = gTk.bindTo(g), this.searchEnabledExtensionsContextKey = fTk.bindTo(g), this.searchDisabledExtensionsContextKey = vTk.bindTo(g), this.hasInstalledExtensionsContextKey = _Tk.bindTo(g), this.builtInExtensionsContextKey = dsn.bindTo(g), this.searchBuiltInExtensionsContextKey = bTk.bindTo(g), this.recommendedExtensionsContextKey = dFm.bindTo(g), this._register(this.paneCompositeService.onDidPaneCompositeOpen(L => {
      L.viewContainerLocation === 0 && this.onViewletOpen(L.composite);
    }, this)), this._register(s.onReset(() => this.refresh())), this.searchViewletState = this.getMemento(1, 1), r.getExtensionGalleryManifest().then(L => {
      this.extensionGalleryManifest = L, this._register(r.onDidChangeExtensionGalleryManifest(O => {
        this.extensionGalleryManifest = O, this.refresh();
      }));
    });
  }
  get searchValue() {
    return this.searchBox?.getValue();
  }
  create(e) {
    e.classList.add("extensions-viewlet"), this.root = e;
    const t = Ze(this.root, ze(".overlay")),
      n = this.getColor(IEt) ?? "";
    t.style.backgroundColor = n, xp(t), this.header = Ze(this.root, ze(".header"));
    const i = k(6667, null),
      r = this.searchViewletState["query.value"] ? this.searchViewletState["query.value"] : "",
      s = Ze(this.header, ze(".extensions-search-container"));
    this.searchBox = this._register(this.instantiationService.createInstance(bnn, `${xB}.searchbox`, s, {
      triggerCharacters: ["@"],
      sortKey: p => p.indexOf(":") === -1 ? "a" : /ext:/.test(p) || /id:/.test(p) || /tag:/.test(p) ? "b" : /sort:/.test(p) ? "c" : "d",
      provideResults: p => Xct.suggestions(p, this.extensionGalleryManifest)
    }, i, "extensions:searchinput", {
      placeholderText: i,
      value: r
    })), this.header.style.height = "fit-content";
    const o = Ze(this.header, ze("div.cursor-extension-viewlet-note"));
    o.style.flex = "1", o.style.display = "flex", o.style.flexDirection = "column", o.style.justifyContent = "center", o.style.alignItems = "flex-start", o.style.paddingTop = "6px";
    const a = Ze(o, ze("div.cursor-extension-viewlet-note-1")),
      c = Ae.parse("https://www.cursor.com/how-to-install-extension");
    if (this.reactiveStorageService.applicationUserPersistentStorage.haveNotImportedFromVSC === !0) {
      const p = Ze(a, ze("a", {
          href: c,
          style: "font-weight: normal; text-decoration: none; text-align: left; font-size: 0.75rem;"
        }, k(6668, null, this.productService.nameShort))),
        g = Ze(a, ze("a", {
          style: "color: var(--vscode-foreground); font-weight: normal; opacity: 0.5; margin-left: 5px; cursor: pointer; text-align: right; font-size: 0.75rem;"
        }, "(don't show again)"));
      Yt(p, "mouseover", () => {
        p.style.textDecoration = "underline";
      }), Yt(p, "mouseout", () => {
        p.style.textDecoration = "none";
      }), Yt(p, "click", async f => {
        if (f.stopPropagation(), f.preventDefault(), (await this.prettyDialogService.openDialog({
          title: "Import VS Code Configuration",
          message: `This will import your VS Code setup, including:
\u2022 Extensions
\u2022 Settings
\u2022 Keybindings
\u2022 Workspace history

Do you want to continue?`,
          primaryButton: {
            id: "import",
            label: "Import"
          },
          cancelButton: {
            id: "cancel",
            label: "Cancel"
          }
        })) === "import") {
          a.removeChild(p), a.removeChild(g);
          const b = Ze(a, ze("span", void 0, k(6669, null)));
          await this.commandService?.executeCommand(I_n), a.removeChild(b);
          const y = Ze(a, ze("span", void 0, k(6670, null)));
        }
      }), Yt(g, "click", async f => {
        f.stopPropagation(), f.preventDefault(), a.removeChild(p), a.removeChild(g), this.reactiveStorageService.setApplicationUserPersistentStorage("haveNotImportedFromVSC", !1);
      });
    }
    this.notificationContainer = Ze(this.header, ze(".notification-container.hidden", {
      tabindex: "0"
    })), this.renderNotificaiton(), this._register(this.extensionsWorkbenchService.onDidChangeExtensionsNotification(() => this.renderNotificaiton())), this.updateInstalledExtensionsContexts(), this.searchBox.getValue() && this.triggerSearch(), this._register(this.searchBox.onInputDidChange(() => {
      this.sortByContextKey.set(Xct.parse(this.searchBox?.getValue() ?? "").sortBy), this.triggerSearch();
    }, this)), this._register(this.searchBox.onShouldFocusResults(() => this.focusListView(), this));
    const l = Ze(s, ze(".extensions-search-actions-container"));
    this._register(this.instantiationService.createInstance(UV, l, jZo, {
      toolbarOptions: {
        primaryGroup: () => !0
      },
      actionViewItemProvider: (p, g) => ED(this.instantiationService, p, g)
    })), this._register(new BW(this.root, {
      onDragEnter: p => {
        this.isSupportedDragElement(p) && Jg(t);
      },
      onDragLeave: p => {
        this.isSupportedDragElement(p) && xp(t);
      },
      onDragOver: p => {
        this.isSupportedDragElement(p) && (p.dataTransfer.dropEffect = "copy");
      },
      onDrop: async p => {
        if (this.isSupportedDragElement(p)) {
          xp(t);
          const g = id((await this.instantiationService.invokeFunction(f => E1i(f, p))).map(f => f.resource && o1(f.resource) === ".vsix" ? f.resource : void 0));
          if (g.length > 0) try {
            await this.commandService.executeCommand(WZo, g);
          } catch (f) {
            this.notificationService.error(f);
          }
        }
      }
    })), super.create(Ze(this.root, ze(".extensions")));
    const u = this._register(uw(this.root)),
      h = () => this.searchBox?.inputWidget.hasWidgetFocus();
    this._register(Hot({
      name: "extensionsView",
      focusNotifiers: [u],
      focusNextWidget: () => {
        h() && this.focusListView();
      },
      focusPreviousWidget: () => {
        h() || this.searchBox?.focus();
      }
    }));
  }
  focus() {
    super.focus(), this.searchBox?.focus();
  }
  layout(e) {
    this._dimension = e, this.root && (this.root.classList.toggle("narrow", e.width <= 250), this.root.classList.toggle("mini", e.width <= 200)), this.searchBox?.layout(new Pc(e.width - 34 - 8 - 48, 20));
    const t = 41,
      n = this.header?.querySelector(".cursor-extension-viewlet-note")?.clientHeight ?? 0,
      i = this.header && this.notificationContainer?.childNodes.length ? this.notificationContainer.clientHeight + t + n + 10 : t + n;
    this.header.style.height = `${i}px`, super.layout(new Pc(e.width, e.height - i));
  }
  getOptimalWidth() {
    return 400;
  }
  search(e) {
    this.searchBox && this.searchBox.getValue() !== e && this.searchBox.setValue(e);
  }
  async refresh() {
    await this.updateInstalledExtensionsContexts(), this.doSearch(!0), this.configurationService.getValue(HZo) && this.extensionsWorkbenchService.checkForUpdates();
  }
  renderNotificaiton() {
    if (!this.notificationContainer) return;
    Hd(this.notificationContainer), this.notificationDisposables.value = new We();
    const e = this.extensionsWorkbenchService.getExtensionsNotification(),
      t = e?.extensions.map(n => `@id:${n.identifier.id}`).join(" ");
    if (e && (t === this.searchBox?.getValue() || !this.searchMarketplaceExtensionsContextKey.get())) {
      this.notificationContainer.setAttribute("aria-label", e.message), this.notificationContainer.classList.remove("hidden");
      const n = Ze(this.notificationContainer, ze(".message-container"));
      Ze(n, ze("span")).className = KHe.className(e.severity), Ze(n, ze("span.message", void 0, e.message));
      const i = Ze(n, ze("span.message-text-action", {
        tabindex: "0",
        role: "button",
        "aria-label": `${e.message}. ${k(6671, null)}`
      }, k(6672, null)));
      this.notificationDisposables.value.add(Yt(i, On.CLICK, () => this.search(t ?? ""))), this.notificationDisposables.value.add(Yt(i, On.KEY_DOWN, s => {
        const o = new Cu(s);
        (o.keyCode === ve.Enter || o.keyCode === ve.Space) && this.search(t ?? ""), o.stopPropagation();
      }));
      const r = Ze(this.notificationContainer, ze(`span.message-action${Ft.asCSSSelector(Oe.close)}`, {
        tabindex: "0",
        role: "button",
        "aria-label": k(6673, null),
        title: k(6674, null)
      }));
      this.notificationDisposables.value.add(Yt(r, On.CLICK, () => e.dismiss())), this.notificationDisposables.value.add(Yt(r, On.KEY_DOWN, s => {
        const o = new Cu(s);
        (o.keyCode === ve.Enter || o.keyCode === ve.Space) && e.dismiss(), o.stopPropagation();
      }));
    } else this.notificationContainer.removeAttribute("aria-label"), this.notificationContainer.classList.add("hidden");
    this._dimension && this.layout(this._dimension);
  }
  async updateInstalledExtensionsContexts() {
    const e = await this.extensionsWorkbenchService.queryLocal();
    this.hasInstalledExtensionsContextKey.set(e.some(t => !t.isBuiltin));
  }
  triggerSearch() {
    this.searchDelayer.trigger(() => this.doSearch(), this.searchBox && this.searchBox.getValue() ? 500 : 0).then(void 0, e => this.onError(e));
  }
  normalizedQuery() {
    return this.searchBox ? this.searchBox.getValue().trim().replace(/@category/g, "category").replace(/@tag:/g, "tag:").replace(/@ext:/g, "ext:").replace(/@featured/g, "featured").replace(/@popular/g, this.extensionManagementServerService.webExtensionManagementServer && !this.extensionManagementServerService.localExtensionManagementServer && !this.extensionManagementServerService.remoteExtensionManagementServer ? "@web" : "@popular") : "";
  }
  saveState() {
    const e = this.searchBox ? this.searchBox.getValue() : "";
    ag.isLocalExtensionsQuery(e) ? this.searchViewletState["query.value"] = e : this.searchViewletState["query.value"] = "", super.saveState();
  }
  doSearch(e) {
    const t = this.normalizedQuery();
    return this.contextKeyService.bufferChangeEvents(() => {
      const n = ag.isRecommendedExtensionsQuery(t);
      this.searchHasTextContextKey.set(t.trim() !== ""), this.extensionsSearchValueContextKey.set(t), this.installedExtensionsContextKey.set(ag.isInstalledExtensionsQuery(t)), this.searchInstalledExtensionsContextKey.set(ag.isSearchInstalledExtensionsQuery(t)), this.searchRecentlyUpdatedExtensionsContextKey.set(ag.isSearchRecentlyUpdatedQuery(t) && !ag.isSearchExtensionUpdatesQuery(t)), this.searchOutdatedExtensionsContextKey.set(ag.isOutdatedExtensionsQuery(t) && !ag.isSearchExtensionUpdatesQuery(t)), this.searchExtensionUpdatesContextKey.set(ag.isSearchExtensionUpdatesQuery(t)), this.searchEnabledExtensionsContextKey.set(ag.isEnabledExtensionsQuery(t)), this.searchDisabledExtensionsContextKey.set(ag.isDisabledExtensionsQuery(t)), this.searchBuiltInExtensionsContextKey.set(ag.isSearchBuiltInExtensionsQuery(t)), this.searchWorkspaceUnsupportedExtensionsContextKey.set(ag.isSearchWorkspaceUnsupportedExtensionsQuery(t)), this.searchDeprecatedExtensionsContextKey.set(ag.isSearchDeprecatedExtensionsQuery(t)), this.builtInExtensionsContextKey.set(ag.isBuiltInExtensionsQuery(t)), this.recommendedExtensionsContextKey.set(n), this.searchMarketplaceExtensionsContextKey.set(!!t && !ag.isLocalExtensionsQuery(t) && !n), this.sortByUpdateDateContextKey.set(ag.isSortUpdateDateQuery(t)), this.defaultViewsContextKey.set(!t || ag.isSortInstalledExtensionsQuery(t));
    }), this.renderNotificaiton(), this.progress(Promise.all(this.panes.map(n => n.show(this.normalizedQuery(), e).then(i => this.alertSearchResult(i.length, n.id))))).then(() => {});
  }
  onDidAddViewDescriptors(e) {
    const t = super.onDidAddViewDescriptors(e);
    return this.progress(Promise.all(t.map(n => n.show(this.normalizedQuery()).then(i => this.alertSearchResult(i.length, n.id))))), t;
  }
  alertSearchResult(e, t) {
    const n = this.viewContainerModel.visibleViewDescriptors.find(i => i.id === t);
    switch (e) {
      case 0:
        break;
      case 1:
        Gy(n ? k(6675, null, n.name.value) : k(6676, null));
        break;
      default:
        Gy(n ? k(6677, null, e, n.name.value) : k(6678, null, e));
        break;
    }
  }
  getFirstExpandedPane() {
    for (const e of this.panes) if (e.isExpanded() && e instanceof ag) return e;
  }
  focusListView() {
    const e = this.getFirstExpandedPane();
    e && e.count() > 0 && e.focus();
  }
  onViewletOpen(e) {
    if (!(!e || e.getId() === xB) && this.configurationService.getValue(C9b)) {
      const t = this.editorGroupService.groups.map(n => {
        const i = n.editors.filter(r => r instanceof csn);
        return n.closeEditors(i);
      });
      Promise.all(t);
    }
  }
  progress(e) {
    return this.progressService.withProgress({
      location: 5
    }, () => e);
  }
  onError(e) {
    if (Ia(e)) return;
    const t = e && e.message || "";
    if (/ECONNREFUSED/.test(t)) {
      const n = I3t(k(6679, null), [new dr("open user settings", k(6680, null), void 0, !0, () => this.preferencesService.openUserSettings())]);
      this.notificationService.error(n);
      return;
    }
    this.notificationService.error(e);
  }
  isSupportedDragElement(e) {
    return e.dataTransfer ? e.dataTransfer.types.map(n => n.toLocaleLowerCase()).indexOf("files") !== -1 : !1;
  }
};
mRa = re([C(0, Vc), C(1, Om), C(2, wt), C(3, ys), C(4, aSe), C(5, mh), C(6, qM), C(7, pi), C(8, UC), C(9, Gr), C(10, qt), C(11, _n), C(12, ei), C(13, Tn), C(14, Jo), C(15, Ua), C(16, ah), C(17, sg), C(18, Wn), C(19, Gn), C(20, zs), C(21, Co), C(22, m0), C(23, Ko)], mRa);
var gRa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.activityService = e, this.extensionsWorkbenchService = t, this.extensionEnablementService = n, this.configurationService = i, this.badgeHandle = this._register(new on()), this.onServiceChange(), this._register(It.any(It.debounce(t.onChange, () => {}, 100, void 0, void 0, void 0, this._store), t.onDidChangeExtensionsNotification)(this.onServiceChange, this));
  }
  onServiceChange() {
    this.badgeHandle.clear();
    let e;
    const t = this.extensionsWorkbenchService.getExtensionsNotification();
    if (t) t.severity === Ws.Warning && (e = new iPy(() => t.message));else {
      const n = this.configurationService.getValue(wWn) === !0 ? [] : this.extensionsWorkbenchService.installed.filter(s => s.runtimeState !== void 0),
        i = this.extensionsWorkbenchService.outdated.reduce((s, o) => s + (this.extensionEnablementService.isEnabled(o.local) && !n.includes(o) ? 1 : 0), 0),
        r = i + n.length;
      if (r > 0) {
        let s = "";
        i && (s += k(i === 1 ? 6681 : 6682, null, i)), i > 0 && n.length > 0 && (s += ", "), n.length && (s += n.length === 1 ? k(6683, null, n.length) : k(6684, null, n.length)), e = new SQ(r, () => s);
      }
    }
    e && (this.badgeHandle.value = this.activityService.showViewContainerActivity(xB, {
      badge: e
    }));
  }
};
gRa = re([C(0, MB), C(1, mh), C(2, qk), C(3, qt)], gRa), wi(), nt(), Xw(), W0(), Qt(), Lr(), bd(), Op(), Lp(), QS(), dn(), SZ(), I(), Vhe(), ut(), Bg(), tr(), Xn();
var hsn = class extends Ote {
  constructor(e, t, n, i, r) {
    super(hsn.PREFIX), this.extensionsWorkbenchService = e, this.galleryService = t, this.extensionsService = n, this.notificationService = i, this.logService = r;
  }
  _getPicks(e, t, n) {
    if (!e) return [{
      label: k(6659, null)
    }];
    const i = {
      label: k(6660, null, e),
      accept: () => this.extensionsWorkbenchService.openSearch(e)
    };
    return /\./.test(e) ? this.getPicksForExtensionId(e, i, n) : [i];
  }
  async getPicksForExtensionId(e, t, n) {
    try {
      const [i] = await this.galleryService.getExtensions([{
        id: e
      }], n);
      return n.isCancellationRequested ? [] : i ? [{
        label: k(6661, null, e),
        accept: () => this.installExtension(i, e)
      }] : [t];
    } catch (i) {
      return n.isCancellationRequested ? [] : (this.logService.error(i), [t]);
    }
  }
  async installExtension(e, t) {
    try {
      await this.extensionsWorkbenchService.openSearch(`@id:${t}`), await this.extensionsService.installFromGallery(e);
    } catch (n) {
      this.notificationService.error(n);
    }
  }
};
hsn.PREFIX = "ext install ", hsn = re([C(0, mh), C(1, l0), C(2, KE), C(3, pi), C(4, Gn)], hsn);
var psn = class extends Ote {
  constructor(e) {
    super(psn.PREFIX), this.extensionsWorkbenchService = e;
  }
  _getPicks() {
    return [{
      label: k(6662, null),
      accept: () => this.extensionsWorkbenchService.openSearch("")
    }];
  }
};
psn.PREFIX = "ext ", psn = re([C(0, mh)], psn), I(), we(), Bg(), nt(), br(), Ct(), tf(), Nd(), I(), Bg(), I(), we();
var Qct = class extends Ee {
  constructor() {
    super(...arguments), this._activationPromise = null;
  }
  get activated() {
    return this._activationPromise !== null;
  }
  activate() {
    return this._activationPromise || (this._activationPromise = this.doActivate()), this._activationPromise;
  }
};
ut();
var fRa = class extends Qct {
  constructor(e) {
    super(), this.extensionTipsService = e, this._otherTips = [], this._importantTips = [];
  }
  get otherRecommendations() {
    return this._otherTips.map(e => this.toExtensionRecommendation(e));
  }
  get importantRecommendations() {
    return this._importantTips.map(e => this.toExtensionRecommendation(e));
  }
  get recommendations() {
    return [...this.importantRecommendations, ...this.otherRecommendations];
  }
  getRecommendations(e) {
    const t = this._importantTips.filter(i => i.exeName.toLowerCase() === e.toLowerCase()).map(i => this.toExtensionRecommendation(i)),
      n = this._otherTips.filter(i => i.exeName.toLowerCase() === e.toLowerCase()).map(i => this.toExtensionRecommendation(i));
    return {
      important: t,
      others: n
    };
  }
  async doActivate() {
    this._otherTips = await this.extensionTipsService.getOtherExecutableBasedTips(), await this.fetchImportantExeBasedRecommendations();
  }
  async fetchImportantExeBasedRecommendations() {
    return this._importantExeBasedRecommendations || (this._importantExeBasedRecommendations = this.doFetchImportantExeBasedRecommendations()), this._importantExeBasedRecommendations;
  }
  async doFetchImportantExeBasedRecommendations() {
    const e = new Map();
    return this._importantTips = await this.extensionTipsService.getImportantExecutableBasedTips(), this._importantTips.forEach(t => e.set(t.extensionId.toLowerCase(), t)), e;
  }
  toExtensionRecommendation(e) {
    return {
      extension: e.extensionId.toLowerCase(),
      reason: {
        reasonId: 2,
        reasonText: k(6209, null, e.exeFriendlyName)
      }
    };
  }
};
fRa = re([C(0, DZi)], fRa), I(), Bg(), br(), tr(), ut(), Ct(), di(), ul(), Wi(), gn(), ES();
var vRa = ".vscode/extensions",
  _Ra = class extends Qct {
    constructor(e, t, n, i, r, s) {
      super(), this.workspaceExtensionsConfigService = e, this.contextService = t, this.uriIdentityService = n, this.fileService = i, this.workbenchExtensionManagementService = r, this.notificationService = s, this._recommendations = [], this._onDidChangeRecommendations = this._register(new be()), this.onDidChangeRecommendations = this._onDidChangeRecommendations.event, this._ignoredRecommendations = [], this.workspaceExtensions = [], this.onDidChangeWorkspaceExtensionsScheduler = this._register(new sc(() => this.onDidChangeWorkspaceExtensionsFolders(), 1e3));
    }
    get recommendations() {
      return this._recommendations;
    }
    get ignoredRecommendations() {
      return this._ignoredRecommendations;
    }
    async doActivate() {
      this.workspaceExtensions = await this.fetchWorkspaceExtensions(), await this.fetch(), this._register(this.workspaceExtensionsConfigService.onDidChangeExtensionsConfigs(() => this.onDidChangeExtensionsConfigs()));
      for (const e of this.contextService.getWorkspace().folders) this._register(this.fileService.watch(this.uriIdentityService.extUri.joinPath(e.uri, vRa)));
      this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.onDidChangeWorkspaceExtensionsScheduler.schedule())), this._register(this.fileService.onDidFilesChange(e => {
        this.contextService.getWorkspace().folders.some(t => e.affects(this.uriIdentityService.extUri.joinPath(t.uri, vRa), 1, 2)) && this.onDidChangeWorkspaceExtensionsScheduler.schedule();
      }));
    }
    async onDidChangeWorkspaceExtensionsFolders() {
      const e = this.workspaceExtensions;
      this.workspaceExtensions = await this.fetchWorkspaceExtensions(), nh(e, this.workspaceExtensions, (t, n) => this.uriIdentityService.extUri.isEqual(t, n)) || this.onDidChangeExtensionsConfigs();
    }
    async fetchWorkspaceExtensions() {
      const e = [];
      for (const t of this.contextService.getWorkspace().folders) {
        const n = this.uriIdentityService.extUri.joinPath(t.uri, vRa);
        try {
          const i = await this.fileService.resolve(n);
          for (const r of i.children ?? []) r.isDirectory && e.push(r.resource);
        } catch {}
      }
      return e.length ? (await this.workbenchExtensionManagementService.getExtensions(e)).map(n => n.location) : [];
    }
    async fetch() {
      const e = await this.workspaceExtensionsConfigService.getExtensionsConfigs(),
        {
          invalidRecommendations: t,
          message: n
        } = await this.validateExtensions(e);
      t.length && this.notificationService.warn(`The ${t.length} extension(s) below, in workspace recommendations have issues:
${n}`), this._recommendations = [], this._ignoredRecommendations = [];
      for (const i of e) {
        if (i.unwantedRecommendations) for (const r of i.unwantedRecommendations) t.indexOf(r) === -1 && this._ignoredRecommendations.push(r);
        if (i.recommendations) for (const r of i.recommendations) t.indexOf(r) === -1 && this._recommendations.push({
          extension: r,
          reason: {
            reasonId: 0,
            reasonText: k(6832, null)
          }
        });
      }
      for (const i of this.workspaceExtensions) this._recommendations.push({
        extension: i,
        reason: {
          reasonId: 0,
          reasonText: k(6833, null)
        }
      });
    }
    async validateExtensions(e) {
      const t = [],
        n = [];
      let i = "";
      const r = eg(e.flatMap(({
          recommendations: o
        }) => o || [])),
        s = new RegExp(Dnt);
      for (const o of r) s.test(o) ? t.push(o) : (n.push(o), i += `${o} (bad format) Expected: <provider>.<name>
`);
      return {
        validRecommendations: t,
        invalidRecommendations: n,
        message: i
      };
    }
    async onDidChangeExtensionsConfigs() {
      await this.fetch(), this._onDidChangeRecommendations.fire();
    }
  };
_Ra = re([C(0, uRt), C(1, ei), C(2, xa), C(3, Mi), C(4, aP), C(5, pi)], _Ra), I(), ut(), Vn(), Xa(), hi(), Ui(), ZD(), Gl(), El(), I(), nt();
var qxr = vn("IExtensionRecommendationNotificationService");
br(), we(), dd(), gn(), di(), Xw(), Ir(), jT(), sz();