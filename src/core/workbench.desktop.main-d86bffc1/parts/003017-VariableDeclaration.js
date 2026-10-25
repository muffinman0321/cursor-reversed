var lwk = class dng {
    constructor(t) {
      this.instantiationService = t;
    }
    getDragURI(t) {
      return lSe(t) ? t.sourceUri.toString() : null;
    }
    onDragStart(t, n) {
      const i = dng.getResourcesFromDragAndDropData(t);
      if (n.dataTransfer && i?.length) {
        this.instantiationService.invokeFunction(s => eWe(s, i, n));
        const r = i.filter(s => s.scheme === ft.file).map(s => s.fsPath);
        r.length && n.dataTransfer.setData(T$.FILES, JSON.stringify(r));
      }
    }
    getDragLabel(t, n) {
      if (t.length === 1) {
        const i = t[0];
        if (lSe(i)) return _o(i.sourceUri);
      }
      return String(t.length);
    }
    onDragOver(t, n, i, r, s) {
      return !0;
    }
    drop(t, n, i, r, s) {}
    static getResourcesFromDragAndDropData(t) {
      const n = [];
      for (const i of [...(t.context ?? []), ...t.elements]) lSe(i) && n.push(i.sourceUri);
      return n;
    }
    dispose() {}
  },
  DFe = class {
    constructor(e, t, n, i) {
      this.outerLayout = e, this.overflowWidgetsDomNode = t, this.updateHeight = n, this.instantiationService = i, this.inputWidgets = new Map(), this.contentHeights = new WeakMap(), this.editorSelections = new WeakMap();
    }
    get templateId() {
      return DFe.TEMPLATE_ID;
    }
    renderTemplate(e) {
      e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-no-twistie"), e.parentElement.parentElement.classList.add("force-no-hover");
      const t = new We(),
        n = Ze(e, ze(".scm-input")),
        i = this.instantiationService.createInstance(YZn, n, this.overflowWidgetsDomNode, this.outerLayout);
      return t.add(i), {
        inputWidget: i,
        inputWidgetHeight: DFe.DEFAULT_HEIGHT,
        elementDisposables: new We(),
        templateDisposable: t
      };
    }
    renderElement(e, t, n) {
      const i = e.element;
      if (i.isDisposed()) {
        n.inputWidget.input = void 0;
        return;
      }
      n.inputWidget.input = i, this.inputWidgets.set(i, n.inputWidget), n.elementDisposables.add({
        dispose: () => this.inputWidgets.delete(i)
      });
      const r = this.editorSelections.get(i);
      r && (n.inputWidget.selections = r), n.elementDisposables.add(en(() => {
        const c = n.inputWidget.selections;
        c && this.editorSelections.set(i, c);
      })), n.inputWidgetHeight = DFe.DEFAULT_HEIGHT;
      const s = () => {
        const c = n.inputWidget.getContentHeight();
        this.contentHeights.set(i, c), n.inputWidgetHeight !== c && (this.updateHeight(i, c + 10), n.inputWidgetHeight = c, n.inputWidget.layout());
      };
      nl(() => {
        n.elementDisposables.add(n.inputWidget.onDidChangeContentHeight(s)), s();
      }, 0, n.elementDisposables);
      const a = () => n.inputWidget.layout();
      n.elementDisposables.add(this.outerLayout.onDidChange(a)), a();
    }
    renderCompressedElements() {
      throw new Error("Should never happen since node is incompressible");
    }
    disposeElement(e, t, n) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.templateDisposable.dispose();
    }
    getHeight(e) {
      return (this.contentHeights.get(e) ?? DFe.DEFAULT_HEIGHT) + 10;
    }
    getRenderedInputWidget(e) {
      return this.inputWidgets.get(e);
    }
    getFocusedInput() {
      for (const [e, t] of this.inputWidgets) if (t.hasFocus()) return e;
    }
    clearValidation() {
      for (const [, e] of this.inputWidgets) e.clearValidation();
    }
  };
DFe.DEFAULT_HEIGHT = 26, DFe.TEMPLATE_ID = "input", DFe = re([C(3, wt)], DFe);
var Frn = class {
  constructor(e, t, n, i, r, s, o, a, c) {
    this.actionViewItemProvider = e, this.actionRunner = t, this.commandService = n, this.contextKeyService = i, this.contextMenuService = r, this.keybindingService = s, this.menuService = o, this.scmViewService = a, this.telemetryService = c;
  }
  get templateId() {
    return Frn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-twistie");
    const t = Ze(e, ze(".resource-group")),
      n = Ze(t, ze(".name")),
      i = Ze(t, ze(".actions")),
      r = new MI(i, {
        actionViewItemProvider: this.actionViewItemProvider,
        actionRunner: this.actionRunner
      }, this.menuService, this.contextKeyService, this.contextMenuService, this.keybindingService, this.commandService, this.telemetryService),
      s = Ze(t, ze(".count")),
      o = new $ue(s, {}, kve),
      a = T_(r, o);
    return {
      name: n,
      count: o,
      actionBar: r,
      elementDisposables: new We(),
      disposables: a
    };
  }
  renderElement(e, t, n) {
    const i = e.element;
    n.name.textContent = i.label, n.count.setCount(i.resources.length);
    const r = this.scmViewService.menus.getRepositoryMenus(i.provider);
    n.elementDisposables.add(kQo(r.getResourceGroupMenu(i), s => {
      n.actionBar.setActions(s);
    }, "inline")), n.actionBar.context = i;
  }
  renderCompressedElements(e, t, n, i) {
    throw new Error("Should never happen since node is incompressible");
  }
  disposeElement(e, t, n) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.elementDisposables.dispose(), e.disposables.dispose();
  }
};
Frn.TEMPLATE_ID = "resource group", Frn = re([C(2, Wn), C(3, Tn), C(4, Jo), C(5, Yr), C(6, hu), C(7, O8), C(8, jh)], Frn);
var T2m = class extends fA {
    constructor(e) {
      super(), this.getSelectedResources = e;
    }
    async runAction(e, t) {
      if (!(e instanceof iv)) return super.runAction(e, t);
      const n = DH(t),
        i = this.getSelectedResources().filter(a => DH(a) === n),
        o = (i.some(a => a === t) ? i : [t]).map(a => $z.isResourceNode(a) ? $z.collect(a) : [a]).flat();
      await e.run(...o);
    }
  },
  Brn = class {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      this.viewMode = e, this.labels = t, this.actionViewItemProvider = n, this.actionRunner = i, this.commandService = r, this.contextKeyService = s, this.contextMenuService = o, this.keybindingService = a, this.labelService = c, this.menuService = l, this.scmViewService = u, this.telemetryService = h, this.themeService = p, this.disposables = new We(), this.renderedResources = new Map(), p.onDidColorThemeChange(this.onDidColorThemeChange, this, this.disposables);
    }
    get templateId() {
      return Brn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = Ze(e, ze(".resource")),
        n = Ze(t, ze(".name")),
        i = this.labels.create(n, {
          supportDescriptionHighlights: !0,
          supportHighlights: !0
        }),
        r = Ze(i.element, ze(".actions")),
        s = new MI(r, {
          actionViewItemProvider: this.actionViewItemProvider,
          actionRunner: this.actionRunner
        }, this.menuService, this.contextKeyService, this.contextMenuService, this.keybindingService, this.commandService, this.telemetryService),
        o = Ze(t, ze(".decoration-icon")),
        a = new on(),
        c = T_(s, i, a);
      return {
        element: t,
        name: n,
        fileLabel: i,
        decorationIcon: o,
        actionBar: s,
        actionBarMenu: void 0,
        actionBarMenuListener: a,
        elementDisposables: new We(),
        disposables: c
      };
    }
    renderElement(e, t, n) {
      const i = e.element,
        r = $z.isResourceNode(i) ? i.element : i,
        s = $z.isResourceNode(i) ? i.uri : i.sourceUri,
        o = $z.isResourceNode(i) ? Mg.FOLDER : Mg.FILE,
        a = !$z.isResourceNode(i) && i.decorations.tooltip || "",
        c = this.viewMode() === k7.Tree;
      let l, u, h;
      if ($z.isResourceNode(i)) {
        if (i.element) {
          const g = this.scmViewService.menus.getRepositoryMenus(i.element.resourceGroup.provider);
          this._renderActionBar(n, i, g.getResourceMenu(i.element)), n.element.classList.toggle("faded", i.element.decorations.faded), h = i.element.decorations.strikeThrough;
        } else {
          const g = this.scmViewService.menus.getRepositoryMenus(i.context.provider);
          this._renderActionBar(n, i, g.getResourceFolderMenu(i.context)), l = LE(e.filterData), n.element.classList.remove("faded");
        }
      } else {
        const g = this.scmViewService.menus.getRepositoryMenus(i.resourceGroup.provider);
        this._renderActionBar(n, i, g.getResourceMenu(i)), [l, u] = cwk(s, e.filterData), n.element.classList.toggle("faded", i.decorations.faded), h = i.decorations.strikeThrough;
      }
      const p = {
        tooltip: a,
        uri: s,
        fileLabelOptions: {
          hidePath: c,
          fileKind: o,
          matches: l,
          descriptionMatches: u,
          strikethrough: h
        },
        iconResource: r
      };
      this.renderIcon(n, p), this.renderedResources.set(n, p), n.elementDisposables.add(en(() => this.renderedResources.delete(n))), n.element.setAttribute("data-tooltip", a);
    }
    disposeElement(e, t, n) {
      n.elementDisposables.clear();
    }
    renderCompressedElements(e, t, n, i) {
      const r = e.element,
        s = r.elements[r.elements.length - 1],
        o = r.elements.map(u => u.name),
        a = Mg.FOLDER,
        c = LE(e.filterData);
      n.fileLabel.setResource({
        resource: s.uri,
        name: o
      }, {
        fileDecorations: {
          colors: !1,
          badges: !0
        },
        fileKind: a,
        matches: c,
        separator: this.labelService.getSeparator(s.uri.scheme)
      });
      const l = this.scmViewService.menus.getRepositoryMenus(s.context.provider);
      this._renderActionBar(n, s, l.getResourceFolderMenu(s.context)), n.name.classList.remove("strike-through"), n.element.classList.remove("faded"), n.decorationIcon.style.display = "none", n.decorationIcon.style.backgroundImage = "", n.element.setAttribute("data-tooltip", "");
    }
    disposeCompressedElements(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.elementDisposables.dispose(), e.disposables.dispose();
    }
    _renderActionBar(e, t, n) {
      (!e.actionBarMenu || e.actionBarMenu !== n) && (e.actionBarMenu = n, e.actionBarMenuListener.value = kQo(n, i => {
        e.actionBar.setActions(i);
      }, "inline")), e.actionBar.context = t;
    }
    onDidColorThemeChange() {
      for (const [e, t] of this.renderedResources) this.renderIcon(e, t);
    }
    renderIcon(e, t) {
      const n = this.themeService.getColorTheme(),
        i = n.type === ef.LIGHT ? t.iconResource?.decorations.icon : t.iconResource?.decorations.iconDark;
      e.fileLabel.setFile(t.uri, {
        ...t.fileLabelOptions,
        fileDecorations: {
          colors: !1,
          badges: !i
        }
      }), i ? (Ft.isThemeIcon(i) ? (e.decorationIcon.className = `decoration-icon ${Ft.asClassName(i)}`, i.color && (e.decorationIcon.style.color = n.getColor(i.color.id)?.toString() ?? ""), e.decorationIcon.style.display = "", e.decorationIcon.style.backgroundImage = "") : (e.decorationIcon.className = "decoration-icon", e.decorationIcon.style.color = "", e.decorationIcon.style.display = "", e.decorationIcon.style.backgroundImage = PE(i)), e.decorationIcon.title = t.tooltip) : (e.decorationIcon.className = "decoration-icon", e.decorationIcon.style.color = "", e.decorationIcon.style.display = "none", e.decorationIcon.style.backgroundImage = "", e.decorationIcon.title = "");
    }
    dispose() {
      this.disposables.dispose();
    }
  };
Brn.TEMPLATE_ID = "resource", Brn = re([C(4, Wn), C(5, Tn), C(6, Jo), C(7, Yr), C(8, pc), C(9, hu), C(10, O8), C(11, jh), C(12, Gr)], Brn);
var uwk = class {
    constructor(e) {
      this.inputRenderer = e;
    }
    getHeight(e) {
      return wIe(e) ? this.inputRenderer.getHeight(e) : uOe(e) ? jct.DEFAULT_HEIGHT + 8 : 22;
    }
    getTemplateId(e) {
      if (n7(e)) return Gct.TEMPLATE_ID;
      if (wIe(e)) return DFe.TEMPLATE_ID;
      if (uOe(e)) return jct.TEMPLATE_ID;
      if (DH(e)) return Frn.TEMPLATE_ID;
      if (lSe(e) || vot(e)) return Brn.TEMPLATE_ID;
      throw new Error("Unknown element");
    }
  },
  dwk = class {
    isIncompressible(e) {
      return $z.isResourceNode(e) ? e.childrenCount === 0 || !e.parent || !e.parent.parent : !0;
    }
  },
  hwk = class {
    filter(e) {
      return DH(e) ? e.resources.length > 0 || !e.hideWhenEmpty : !0;
    }
  },
  jIa = class {
    constructor(e, t) {
      this.viewMode = e, this.labelService = t;
    }
    getKeyboardNavigationLabel(e) {
      if ($z.isResourceNode(e)) return e.name;
      if (n7(e) || wIe(e) || uOe(e)) return;
      if (DH(e)) return e.label;
      if (this.viewMode() === k7.List) {
        const t = _o(e.sourceUri),
          n = this.labelService.getUriLabel(e.sourceUri, {
            relative: !0
          });
        return [t, n];
      } else return _o(e.sourceUri);
    }
    getCompressedNodeKeyboardNavigationLabel(e) {
      return e.map(n => n.name).join("/");
    }
  };
jIa = re([C(1, pc)], jIa);
var pwk = class {
    getId(e) {
      return k2m(e);
    }
  },
  VIa = class {
    constructor(e, t, n, i) {
      this.accessibilityService = e, this.configurationService = t, this.keybindingService = n, this.labelService = i;
    }
    getWidgetAriaLabel() {
      return k(9308, null);
    }
    getAriaLabel(e) {
      if ($z.isResourceNode(e)) return this.labelService.getUriLabel(e.uri, {
        relative: !0,
        noPrefix: !0
      }) || e.name;
      if (n7(e)) return `${e.provider.name} ${e.provider.label}`;
      if (wIe(e)) {
        if (!(this.configurationService.getValue("accessibility.verbosity.sourceControl") === !0) || !this.accessibilityService.isScreenReaderOptimized()) return k(9309, null);
        const n = this.keybindingService.lookupKeybinding("editor.action.accessibilityHelp")?.getLabel();
        return n ? k(9310, null, n) : k(9311, null);
      } else {
        if (uOe(e)) return e.button?.command.title ?? "";
        if (DH(e)) return e.label;
        {
          const t = [];
          t.push(_o(e.sourceUri)), e.decorations.tooltip && t.push(e.decorations.tooltip);
          const n = this.labelService.getUriLabel(fl(e.sourceUri), {
            relative: !0,
            noPrefix: !0
          });
          return n && t.push(n), t.join(", ");
        }
      }
    }
  };
VIa = re([C(0, Cm), C(1, qt), C(2, Yr), C(3, pc)], VIa);
var vje = {
    ViewSort: new Le("SCMViewSort"),
    Repositories: new Le("SCMRepositories"),
    ChangesSettings: new Le("SCMChangesSettings")
  },
  V0 = {
    SCMViewMode: new Mt("scmViewMode", k7.List),
    SCMViewSortKey: new Mt("scmViewSortKey", gje.Path),
    SCMViewAreAllRepositoriesCollapsed: new Mt("scmViewAreAllRepositoriesCollapsed", !1),
    SCMViewIsAnyRepositoryCollapsible: new Mt("scmViewIsAnyRepositoryCollapsible", !1),
    SCMProvider: new Mt("scmProvider", void 0),
    SCMProviderRootUri: new Mt("scmProviderRootUri", void 0),
    SCMProviderHasRootUri: new Mt("scmProviderHasRootUri", void 0),
    SCMHistoryItemCount: new Mt("scmHistoryItemCount", 0),
    SCMCurrentHistoryItemRefHasRemote: new Mt("scmCurrentHistoryItemRefHasRemote", !1),
    SCMCurrentHistoryItemRefInFilter: new Mt("scmCurrentHistoryItemRefInFilter", !1),
    RepositoryCount: new Mt("scmRepositoryCount", 0),
    RepositoryVisibilityCount: new Mt("scmRepositoryVisibleCount", 0),
    RepositoryVisibility(e) {
      return new Mt(`scmRepositoryVisible:${e.provider.id}`, !1);
    }
  };
Fn.appendMenuItem(Le.SCMTitle, {
  title: k(9312, null),
  submenu: vje.ViewSort,
  when: he.and(he.equals("view", LF), V0.RepositoryCount.notEqualsTo(0)),
  group: "0_view&sort",
  order: 1
}), Fn.appendMenuItem(vje.ViewSort, {
  title: k(9313, null),
  submenu: vje.Repositories,
  when: he.greater(V0.RepositoryCount.key, 1),
  group: "0_repositories"
});
var mwk = class extends vt {
    constructor(e) {
      super({
        id: `workbench.scm.action.toggleRepositoryVisibility.${e.provider.id}`,
        title: e.provider.name,
        f1: !1,
        precondition: he.or(V0.RepositoryVisibilityCount.notEqualsTo(1), V0.RepositoryVisibility(e).isEqualTo(!1)),
        toggled: V0.RepositoryVisibility(e).isEqualTo(!0),
        menu: {
          id: vje.Repositories,
          group: "0_repositories"
        }
      }), this.repository = e;
    }
    run(e) {
      e.get(O8).toggleVisibility(this.repository);
    }
  },
  qIa = class {
    constructor(e, t, n) {
      this.contextKeyService = e, this.scmViewService = t, this.items = new Map(), this.disposables = new We(), this.repositoryCountContextKey = V0.RepositoryCount.bindTo(e), this.repositoryVisibilityCountContextKey = V0.RepositoryVisibilityCount.bindTo(e), t.onDidChangeVisibleRepositories(this.onDidChangeVisibleRepositories, this, this.disposables), n.onDidAddRepository(this.onDidAddRepository, this, this.disposables), n.onDidRemoveRepository(this.onDidRemoveRepository, this, this.disposables);
      for (const i of n.repositories) this.onDidAddRepository(i);
    }
    onDidAddRepository(e) {
      const t = Ye(class extends mwk {
          constructor() {
            super(e);
          }
        }),
        n = V0.RepositoryVisibility(e).bindTo(this.contextKeyService);
      n.set(this.scmViewService.isVisible(e)), this.items.set(e, {
        contextKey: n,
        dispose() {
          n.reset(), t.dispose();
        }
      }), this.updateRepositoryContextKeys();
    }
    onDidRemoveRepository(e) {
      this.items.get(e)?.dispose(), this.items.delete(e), this.updateRepositoryContextKeys();
    }
    onDidChangeVisibleRepositories() {
      let e = 0;
      for (const [t, n] of this.items) {
        const i = this.scmViewService.isVisible(t);
        n.contextKey.set(i), i && e++;
      }
      this.repositoryCountContextKey.set(this.items.size), this.repositoryVisibilityCountContextKey.set(e);
    }
    updateRepositoryContextKeys() {
      this.repositoryCountContextKey.set(this.items.size), this.repositoryVisibilityCountContextKey.set(ba.reduce(this.items.keys(), (e, t) => e + (this.scmViewService.isVisible(t) ? 1 : 0), 0));
    }
    dispose() {
      this.disposables.dispose(), Oo(this.items.values()), this.items.clear();
    }
  };
qIa = re([C(0, Tn), C(1, O8), C(2, H0)], qIa);
var E2m = class extends Rm {
    constructor(e = "workbench.scm.action.setListViewMode", t = {}) {
      super({
        id: e,
        title: k(9314, null),
        viewId: LF,
        f1: !1,
        icon: Oe.listTree,
        toggled: V0.SCMViewMode.isEqualTo(k7.List),
        menu: {
          id: vje.ViewSort,
          group: "1_viewmode",
          ...t
        }
      });
    }
    async runInView(e, t) {
      t.viewMode = k7.List;
    }
  },
  gwk = class extends E2m {
    constructor() {
      super("workbench.scm.action.setListViewModeNavigation", {
        id: Le.SCMTitle,
        when: he.and(he.equals("view", LF), V0.RepositoryCount.notEqualsTo(0), V0.SCMViewMode.isEqualTo(k7.Tree)),
        group: "navigation",
        order: -1e3
      });
    }
  },
  I2m = class extends Rm {
    constructor(e = "workbench.scm.action.setTreeViewMode", t = {}) {
      super({
        id: e,
        title: k(9315, null),
        viewId: LF,
        f1: !1,
        icon: Oe.listFlat,
        toggled: V0.SCMViewMode.isEqualTo(k7.Tree),
        menu: {
          id: vje.ViewSort,
          group: "1_viewmode",
          ...t
        }
      });
    }
    async runInView(e, t) {
      t.viewMode = k7.Tree;
    }
  },
  fwk = class extends I2m {
    constructor() {
      super("workbench.scm.action.setTreeViewModeNavigation", {
        id: Le.SCMTitle,
        when: he.and(he.equals("view", LF), V0.RepositoryCount.notEqualsTo(0), V0.SCMViewMode.isEqualTo(k7.List)),
        group: "navigation",
        order: -1e3
      });
    }
  },
  vwk = class extends Rm {
    constructor() {
      super({
        id: "workbench.scm.action.openReviewChangesPane",
        title: k(9316, null),
        viewId: LF,
        f1: !1,
        icon: Oe.diff,
        menu: {
          id: Le.SCMTitle,
          when: he.and(he.equals("view", LF), V0.RepositoryCount.notEqualsTo(0)),
          group: "navigation",
          order: -900
        }
      });
    }
    async runInView(e, t) {
      const n = e.get(wt),
        i = e.get(hn),
        r = e.get(Gk);
      let s = k(9317, null);
      try {
        const a = await r.getDefaultBranch({
          withoutOrigin: !0
        });
        a && (s = k(9318, null, a));
      } catch {}
      const o = n.createInstance(z4, void 0, void 0, {
        gitMode: "diffWithMain",
        gitModeLabel: s
      });
      await i.openEditor(o, {
        pinned: !0,
        revealIfOpened: !0
      });
    }
  };
Ye(E2m), Ye(I2m), Ye(gwk), Ye(fwk), Ye(vwk);
var zIa = class extends Rm {
    constructor(e, t) {
      super({
        id: `workbench.scm.action.repositories.setSortKey.${e}`,
        title: t,
        viewId: LF,
        f1: !1,
        toggled: p2m.RepositorySortKey.isEqualTo(e),
        menu: [{
          id: vje.Repositories,
          group: "1_sort"
        }, {
          id: Le.SCMSourceControlTitle,
          group: "1_sort"
        }]
      }), this.sortKey = e;
    }
    runInView(e) {
      e.get(O8).toggleSortKey(this.sortKey);
    }
  },
  _wk = class extends zIa {
    constructor() {
      super("discoveryTime", k(9319, null));
    }
  },
  bwk = class extends zIa {
    constructor() {
      super("name", k(9320, null));
    }
  },
  ywk = class extends zIa {
    constructor() {
      super("path", k(9321, null));
    }
  };
Ye(_wk), Ye(bwk), Ye(ywk);
var KIa = class extends Rm {
    constructor(e, t) {
      super({
        id: `workbench.scm.action.setSortKey.${e}`,
        title: t,
        viewId: LF,
        f1: !1,
        toggled: V0.SCMViewSortKey.isEqualTo(e),
        precondition: V0.SCMViewMode.isEqualTo(k7.List),
        menu: {
          id: vje.ViewSort,
          group: "2_sort"
        }
      }), this.sortKey = e;
    }
    async runInView(e, t) {
      t.viewSortKey = this.sortKey;
    }
  },
  Swk = class extends KIa {
    constructor() {
      super(gje.Name, k(9322, null));
    }
  },
  kwk = class extends KIa {
    constructor() {
      super(gje.Path, k(9323, null));
    }
  },
  wwk = class extends KIa {
    constructor() {
      super(gje.Status, k(9324, null));
    }
  };
Ye(Swk), Ye(kwk), Ye(wwk);
var Cwk = class extends Rm {
    constructor() {
      super({
        id: "workbench.scm.action.collapseAllRepositories",
        title: k(9325, null),
        viewId: LF,
        f1: !1,
        icon: Oe.collapseAll,
        menu: {
          id: Le.SCMTitle,
          group: "navigation",
          when: he.and(he.equals("view", LF), V0.SCMViewIsAnyRepositoryCollapsible.isEqualTo(!0), V0.SCMViewAreAllRepositoriesCollapsed.isEqualTo(!1))
        }
      });
    }
    async runInView(e, t) {
      t.collapseAllRepositories();
    }
  },
  Twk = class extends Rm {
    constructor() {
      super({
        id: "workbench.scm.action.expandAllRepositories",
        title: k(9326, null),
        viewId: LF,
        f1: !1,
        icon: Oe.expandAll,
        menu: {
          id: Le.SCMTitle,
          group: "navigation",
          when: he.and(he.equals("view", LF), V0.SCMViewIsAnyRepositoryCollapsible.isEqualTo(!0), V0.SCMViewAreAllRepositoriesCollapsed.isEqualTo(!0))
        }
      });
    }
    async runInView(e, t) {
      t.expandAllRepositories();
    }
  };
Ye(Cwk), Ye(Twk);
var YIa = class extends fA {
  constructor(e, t) {
    super(), this.input = e, this.storageService = t, this._runningActions = new Set();
  }
  get runningActions() {
    return this._runningActions;
  }
  async runAction(e) {
    try {
      if (this.runningActions.size !== 0 && (this._cts?.cancel(), e.id === "scm.input.cancelAction")) return;
      const t = [];
      for (const n of this.input.repository.provider.groups) t.push({
        resourceGroupId: n.id,
        resources: [...n.resources.map(i => i.sourceUri)]
      });
      this._runningActions.add(e), this._cts = new So(), await e.run(this.input.repository.provider.rootUri, t, this._cts.token);
    } finally {
      this._runningActions.delete(e), this._runningActions.size === 0 && this.storageService.store("scm.input.lastActionId", e.id, 0, 0);
    }
  }
};
YIa = re([C(1, _n)], YIa);
var XIa = class extends MI {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, {
      resetMenu: Le.SCMInputBox,
      ...t
    }, n, i, r, o, s, c), this.menuService = n, this.contextKeyService = i, this.storageService = a, this._dropdownActions = [], this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._disposables = this._register(new on()), this._dropdownAction = new dr("scmInputMoreActions", k(9327, null), "codicon-chevron-down"), this._cancelAction = new iv({
      id: "scm.input.cancelAction",
      title: k(9328, null),
      icon: Oe.stopCircle
    }, void 0, void 0, void 0, void 0, i, s);
  }
  get dropdownActions() {
    return this._dropdownActions;
  }
  get dropdownAction() {
    return this._dropdownAction;
  }
  setInput(e) {
    if (e.isDisposed() || this._store.isDisposed) return;
    this._disposables.value = new We();
    const t = this.contextKeyService.createOverlay([["scmProvider", e.repository.provider.contextValue], ["scmProviderRootUri", e.repository.provider.rootUri?.toString()], ["scmProviderHasRootUri", !!e.repository.provider.rootUri]]),
      n = this._disposables.value.add(this.menuService.createMenu(Le.SCMInputBox, t, {
        emitEventsForSubmenuChanges: !0
      })),
      i = () => e.repository.provider.groups.some(s => s.resources.length > 0),
      r = () => {
        const s = HY(n.getActions({
          shouldForwardArgs: !0
        }));
        for (const a of s) a.enabled = i();
        this._dropdownAction.enabled = i();
        let o;
        if (s.length === 1) o = s[0];else if (s.length > 1) {
          const a = this.storageService.get("scm.input.lastActionId", 0, "");
          o = s.find(c => c.id === a) ?? s[0];
        }
        this._dropdownActions = s.length === 1 ? [] : s, super.setActions(o ? [o] : [], []), this._onDidChange.fire();
      };
    this._disposables.value.add(n.onDidChange(() => r())), this._disposables.value.add(e.repository.provider.onDidChangeResources(() => r())), this._disposables.value.add(this.storageService.onDidChangeValue(0, "scm.input.lastActionId", this._disposables.value)(() => r())), this.actionRunner = this._disposables.value.add(new YIa(e, this.storageService)), this._disposables.value.add(this.actionRunner.onWillRun(s => {
      this.actionRunner.runningActions.size === 0 && (super.setActions([this._cancelAction], []), this._onDidChange.fire());
    })), this._disposables.value.add(this.actionRunner.onDidRun(s => {
      this.actionRunner.runningActions.size === 0 && r();
    })), r();
  }
};
XIa = re([C(2, hu), C(3, Tn), C(4, Jo), C(5, Wn), C(6, Yr), C(7, _n), C(8, jh)], XIa);