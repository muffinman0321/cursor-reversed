var Rwk = class {
    getHeight() {
      return 22;
    }
    getTemplateId(e) {
      if (fJt(e)) return Urn.TEMPLATE_ID;
      if (p_r(e)) return $rn.TEMPLATE_ID;
      throw new Error("Unknown element");
    }
  },
  Urn = class {
    constructor(e, t, n, i, r, s, o, a) {
      this.hoverDelegate = e, this._clipboardService = t, this._configurationService = n, this._contextKeyService = i, this._hoverService = r, this._menuService = s, this._themeService = o, this._workspaceContextService = a, this._badgesConfig = JW("scm.graph.badges", "filter", this._configurationService);
    }
    get templateId() {
      return Urn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-no-twistie");
      const t = Ze(e, ze(".history-item")),
        n = Ze(t, ze(".graph-container")),
        i = new oG(t, {
          supportIcons: !0,
          supportHighlights: !0,
          supportDescriptionHighlights: !0
        }),
        r = Ze(t, ze(".label-container"));
      return t.appendChild(r), {
        element: t,
        graphContainer: n,
        label: i,
        labelContainer: r,
        elementDisposables: new We(),
        disposables: i
      };
    }
    renderElement(e, t, n, i) {
      const r = e.element.repository.provider,
        s = e.element.historyItemViewModel,
        o = s.historyItem,
        a = this._hoverService.setupManagedHover(this.hoverDelegate, n.element, this._getHoverContent(e.element), {
          actions: this._getHoverActions(r, o)
        });
      n.elementDisposables.add(a), n.graphContainer.textContent = "", n.graphContainer.classList.toggle("current", s.isCurrent), n.graphContainer.appendChild(f6b(s));
      const l = r.historyProvider.get()?.historyItemRef?.get()?.revision === o.id ? ["history-item-current"] : [],
        [u, h] = this._processMatches(s, e.filterData);
      n.label.setLabel(o.subject, o.author, {
        matches: u,
        descriptionMatches: h,
        extraClasses: l
      }), this._renderBadges(o, n);
    }
    _renderBadges(e, t) {
      t.elementDisposables.add(Kc(n => {
        const i = this._badgesConfig.read(n);
        t.labelContainer.textContent = "";
        const r = e.references ? e.references.slice(0) : [];
        r.length > 0 && r[0].color && (this._renderBadge([r[0]], !0, t), r.splice(0, 1));
        const s = dFt(r, o => o.color ? o.color : "");
        for (const [o, a] of Object.entries(s)) {
          if (o === "" && i !== "all") continue;
          const c = dFt(a, l => Ft.isThemeIcon(l.icon) ? l.icon.id : "");
          for (const [l, u] of Object.entries(c)) l !== "" && this._renderBadge(u, !1, t);
        }
      }));
    }
    _renderBadge(e, t, n) {
      if (e.length === 0 || !Ft.isThemeIcon(e[0].icon)) return;
      const i = _u("div.label", {
        style: {
          color: e[0].color ? Ps(f5p) : Ps(pd),
          backgroundColor: e[0].color ? Ps(e[0].color) : Ps(g5p)
        }
      }, [_u("div.count@count", {
        style: {
          display: e.length > 1 ? "" : "none"
        }
      }), _u("div.icon@icon"), _u("div.description@description", {
        style: {
          display: t ? "" : "none"
        }
      })]);
      i.count.textContent = e.length > 1 ? e.length.toString() : "", i.icon.classList.add(...Ft.asClassNameArray(e[0].icon)), i.description.textContent = t ? e[0].name : "", Ze(n.labelContainer, i.root);
    }
    _getHoverActions(e, t) {
      const n = this._menuService.getMenuActions(Le.SCMHistoryItemHover, this._contextKeyService, {
        arg: e,
        shouldForwardArgs: !0
      }).flatMap(i => i[1]);
      return [{
        commandId: "workbench.scm.action.graph.copyHistoryItemId",
        iconClass: "codicon.codicon-copy",
        label: t.displayId ?? t.id,
        run: () => this._clipboardService.writeText(t.id)
      }, ...n.map(i => {
        const r = Ft.isThemeIcon(i.item.icon) ? Ft.asClassNameArray(i.item.icon).join(".") : void 0;
        return {
          commandId: i.id,
          label: i.label,
          iconClass: r,
          run: () => i.run(t)
        };
      })];
    }
    _getHoverContent(e) {
      const t = this._themeService.getColorTheme(),
        n = e.historyItemViewModel.historyItem,
        i = e.repository.provider;
      return {
        markdown: (() => {
          const s = new Lc("", {
            isTrusted: !0,
            supportThemeIcons: !0
          });
          if (n.author) {
            const a = Ae.isUri(n.authorIcon) ? `![${n.author}](${n.authorIcon.toString()}|width=20,height=20)` : Ft.isThemeIcon(n.authorIcon) ? `$(${n.authorIcon.id})` : "$(account)";
            if (n.authorEmail) {
              const c = k(9289, null);
              s.appendMarkdown(`${a} [**${n.author}**](mailto:${n.authorEmail} "${c} ${n.author}")`);
            } else s.appendMarkdown(`${a} **${n.author}**`);
            if (n.timestamp) {
              const c = gYe.DateTimeFormat(nw, {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "numeric",
                minute: "numeric"
              });
              s.appendMarkdown(`, $(history) ${E5(n.timestamp, !0, !0)} (${c.format(n.timestamp)})`);
            }
            s.appendMarkdown(`

`);
          }
          const o = Gyp(n.message);
          if (s.appendMarkdown(`${o}

`), n.statistics) {
            if (s.appendMarkdown(`---

`), s.appendMarkdown(`<span>${n.statistics.files === 1 ? k(9290, null, n.statistics.files) : k(9291, null, n.statistics.files)}</span>`), n.statistics.insertions) {
              const a = t.getColor(p6b),
                c = a ? a.toString() : void 0;
              s.appendMarkdown(`,&nbsp;<span${c ? ` style="color:${c};"` : ""}>${n.statistics.insertions === 1 ? k(9292, null, n.statistics.insertions, "(+)") : k(9293, null, n.statistics.insertions, "(+)")}</span>`);
            }
            if (n.statistics.deletions) {
              const a = t.getColor(m6b),
                c = a ? a.toString() : void 0;
              s.appendMarkdown(`,&nbsp;<span${c ? ` style="color:${c};"` : ""}>${n.statistics.deletions === 1 ? k(9294, null, n.statistics.deletions, "(-)") : k(9295, null, n.statistics.deletions, "(-)")}</span>`);
            }
          }
          return (n.references ?? []).length > 0 && (s.appendMarkdown(`

---

`), s.appendMarkdown((n.references ?? []).map(a => {
            const c = Ft.isThemeIcon(a.icon) ? a.icon.id : "",
              l = a.color ? Ps(a.color) : Ps(g5p);
            return `<span style="color:${a.color ? Ps(f5p) : Ps(h6b)};background-color:${l};border-radius:10px;">&nbsp;$(${c})&nbsp;${a.name}&nbsp;&nbsp;</span>`;
          }).join("&nbsp;&nbsp;"))), s;
        })(),
        markdownNotSupportedFallback: n.message
      };
    }
    _processMatches(e, t) {
      return t ? [e.historyItem.message === t.label ? LE(t.score) : void 0, e.historyItem.author === t.label ? LE(t.score) : void 0] : [void 0, void 0];
    }
    disposeElement(e, t, n, i) {
      n.elementDisposables.clear();
    }
    disposeTemplate(e) {
      e.disposables.dispose();
    }
  };
Urn.TEMPLATE_ID = "history-item", Urn = re([C(1, Fu), C(2, qt), C(3, Tn), C(4, _a), C(5, hu), C(6, Gr), C(7, ei)], Urn);
var $rn = class {
  constructor(e, t, n) {
    this._isLoadingMore = e, this._loadMoreCallback = t, this._configurationService = n;
  }
  get templateId() {
    return $rn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    e.parentElement.parentElement.querySelector(".monaco-tl-twistie").classList.add("force-no-twistie");
    const t = Ze(e, ze(".history-item-load-more")),
      n = Ze(t, ze(".graph-placeholder")),
      i = Ze(t, ze(".history-item-placeholder")),
      r = new oG(i, {
        supportIcons: !0
      });
    return {
      element: t,
      graphPlaceholder: n,
      historyItemPlaceholderContainer: i,
      historyItemPlaceholderLabel: r,
      elementDisposables: new We(),
      disposables: r
    };
  }
  renderElement(e, t, n, i) {
    n.graphPlaceholder.textContent = "", n.graphPlaceholder.style.width = `${qF * (e.element.graphColumns.length + 1)}px`, n.graphPlaceholder.appendChild(v6b(e.element.graphColumns));
    const r = this._configurationService.getValue("scm.graph.pageOnScroll") === !0;
    n.historyItemPlaceholderContainer.classList.toggle("shimmer", r), r ? (n.historyItemPlaceholderLabel.setLabel(""), this._loadMoreCallback()) : n.elementDisposables.add(Kc(s => {
      const a = `$(${this._isLoadingMore.read(s) ? "loading~spin" : "fold-down"})`;
      n.historyItemPlaceholderLabel.setLabel(k(9296, null, a));
    }));
  }
  disposeElement(e, t, n, i) {
    n.elementDisposables.clear();
  }
  disposeTemplate(e) {
    e.disposables.dispose();
  }
};
$rn.TEMPLATE_ID = "historyItemLoadMore", $rn = re([C(2, qt)], $rn);
var QIa = class extends Lue {
  constructor(e, t, n, i) {
    super("element", {
      instantHover: !0
    }, () => this.getHoverOptions(), n, i), this._viewContainerLocation = e, this.layoutService = t;
  }
  getHoverOptions() {
    const e = this.layoutService.getSideBarPosition();
    let t;
    return this._viewContainerLocation === 0 ? t = e === 0 ? Al.RIGHT : Al.LEFT : this._viewContainerLocation === 2 ? t = e === 0 ? Al.LEFT : Al.RIGHT : t = Al.RIGHT, {
      additionalClasses: ["history-item-hover"],
      position: {
        hoverPosition: t,
        forcePosition: !0
      }
    };
  }
};
QIa = re([C(1, Vc), C(2, qt), C(3, _a)], QIa);
var JIa = class extends fA {
  constructor(e) {
    super(), this._progressService = e;
  }
  runAction(e, t) {
    return this._progressService.withProgress({
      location: c$e
    }, async () => await super.runAction(e, t));
  }
};
JIa = re([C(0, Om)], JIa);
var Mwk = class {
    getWidgetAriaLabel() {
      return k(9297, null);
    }
    getAriaLabel(e) {
      if (n7(e)) return `${e.provider.name} ${e.provider.label}`;
      if (fJt(e)) {
        const t = e.historyItemViewModel.historyItem;
        return `${vse(t.message).trim()}${t.author ? `, ${t.author}` : ""}`;
      } else return "";
    }
  },
  Dwk = class {
    getId(e) {
      if (n7(e)) return `repo:${e.provider.id}`;
      if (fJt(e)) {
        const t = e.repository.provider,
          n = e.historyItemViewModel.historyItem;
        return `historyItem:${t.id}/${n.id}/${n.parentIds.join(",")}`;
      } else {
        if (p_r(e)) return `historyItemLoadMore:${e.repository.provider.id}}`;
        throw new Error("Invalid tree element");
      }
    }
  },
  Pwk = class {
    getKeyboardNavigationLabel(e) {
      if (!n7(e)) {
        if (fJt(e)) return [e.historyItemViewModel.historyItem.message, e.historyItemViewModel.historyItem.author];
        if (p_r(e)) return "";
        throw new Error("Invalid tree element");
      }
    }
  },
  Lwk = class extends Ee {
    async getChildren(e) {
      if (!(e instanceof XZn)) return [];
      const t = [],
        n = await e.getHistoryItems();
      t.push(...n);
      const i = e.repository.get(),
        r = n.at(-1);
      return i && r && r.historyItemViewModel.outputSwimlanes.length > 0 && t.push({
        repository: i,
        graphColumns: r.historyItemViewModel.outputSwimlanes,
        type: "historyItemLoadMore"
      }), t;
    }
    hasChildren(e) {
      return e instanceof XZn;
    }
  },
  XZn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this._configurationService = e, this._contextKeyService = t, this._extensionService = n, this._scmService = i, this._scmViewService = r, this._storageService = s, this._selectedRepository = Qo(this, "auto"), this.onDidChangeHistoryItemsFilter = bY(this), this.isViewModelEmpty = Qo(this, !1), this._repositoryState = new Map(), this._repositoryFilterState = new Map(), this._repositoryFilterState = this._loadHistoryItemsFilterState(), this._extensionService.onWillStop(this._saveHistoryItemsFilterState, this, this._store), this._storageService.onWillSaveState(this._saveHistoryItemsFilterState, this, this._store), this._scmHistoryItemCountCtx = V0.SCMHistoryItemCount.bindTo(this._contextKeyService);
      const o = this._scmService.repositoryCount > 0 ? Nw(ba.first(this._scmService.repositories)) : Yp(this, It.once(this._scmService.onDidAddRepository), l => l),
        a = Os(l => {
          const u = this._selectedRepository.read(l);
          return u !== "auto" ? u : this._scmViewService.activeRepository.read(l);
        });
      this.repository = k7c(this, [o, a]);
      const c = Yp(this, this._scmService.onDidRemoveRepository, l => l);
      this._register(Kc(l => {
        const u = c.read(l);
        u && (this.repository.read(void 0) === u && this._selectedRepository.set(ba.first(this._scmService.repositories) ?? "auto", void 0), this._repositoryState.delete(u));
      }));
    }
    clearRepositoryState() {
      const e = this.repository.get();
      e && this._repositoryState.delete(e);
    }
    getHistoryItemsFilter() {
      const e = this.repository.get();
      if (!e) return;
      const t = this._repositoryFilterState.get(oxt(e.provider)) ?? "auto";
      return t === "all" || t === "auto" ? t : this._repositoryState.get(e)?.historyItemsFilter;
    }
    getCurrentHistoryItemTreeElement() {
      const e = this.repository.get();
      if (!e) return;
      const t = this._repositoryState.get(e);
      if (!t) return;
      const i = e?.provider.historyProvider.get()?.historyItemRef.get();
      return t.viewModels.find(r => r.historyItemViewModel.historyItem.id === i?.revision);
    }
    loadMore(e) {
      const t = this.repository.get();
      if (!t) return;
      const n = this._repositoryState.get(t);
      n && this._repositoryState.set(t, {
        ...n,
        loadMore: e ?? !0
      });
    }
    async getHistoryItems() {
      const e = this.repository.get(),
        t = e?.provider.historyProvider.get();
      if (!e || !t) return this._scmHistoryItemCountCtx.set(0), this.isViewModelEmpty.set(!0, void 0), [];
      let n = this._repositoryState.get(e);
      if (!n || n.loadMore !== !1) {
        const i = n?.viewModels.map(l => l.historyItemViewModel.historyItem) ?? [],
          r = n?.historyItemsFilter ?? (await this._resolveHistoryItemFilter(e, t)),
          s = H_(this._configurationService.getValue("scm.graph.pageSize"), 1, 1e3),
          o = r.map(l => l.revision ?? l.id);
        do i.push(...((await t.provideHistoryItems({
          historyItemRefs: o,
          limit: s,
          skip: i.length
        })) ?? [])); while (typeof n?.loadMore == "string" && !i.find(l => l.id === n?.loadMore));
        const a = this._getGraphColorMap(r),
          c = _6b(i, a, t.historyItemRef.get()).map(l => ({
            repository: e,
            historyItemViewModel: l,
            type: "historyItemViewModel"
          }));
        n = {
          historyItemsFilter: r,
          viewModels: c,
          loadMore: !1
        }, this._repositoryState.set(e, n), this._scmHistoryItemCountCtx.set(c.length), this.isViewModelEmpty.set(c.length === 0, void 0);
      }
      return n.viewModels;
    }
    setRepository(e) {
      this._selectedRepository.set(e, void 0);
    }
    setHistoryItemsFilter(e) {
      const t = this.repository.get();
      t && (e !== "auto" ? this._repositoryFilterState.set(oxt(t.provider), e) : this._repositoryFilterState.delete(oxt(t.provider)), this._saveHistoryItemsFilterState(), this.onDidChangeHistoryItemsFilter.trigger(void 0));
    }
    _getGraphColorMap(e) {
      const n = this.repository.get()?.provider.historyProvider.get(),
        i = n?.historyItemRef.get(),
        r = n?.historyItemRemoteRef.get(),
        s = n?.historyItemBaseRef.get(),
        o = new Map();
      i && (o.set(i.id, i.color), r && o.set(r.id, r.color), s && o.set(s.id, s.color));
      for (const a of e) o.has(a.id) || o.set(a.id, void 0);
      return o;
    }
    async _resolveHistoryItemFilter(e, t) {
      const n = [],
        i = this._repositoryFilterState.get(oxt(e.provider)) ?? "auto";
      switch (i) {
        case "all":
          n.push(...((await t.provideHistoryItemRefs()) ?? []));
          break;
        case "auto":
          n.push(...[t.historyItemRef.get(), t.historyItemRemoteRef.get(), t.historyItemBaseRef.get()].filter(r => !!r));
          break;
        default:
          {
            const r = ((await t.provideHistoryItemRefs(i)) ?? []).filter(s => i.some(o => o === s.id));
            r.length === 0 ? (n.push(...[t.historyItemRef.get(), t.historyItemRemoteRef.get(), t.historyItemBaseRef.get()].filter(s => !!s)), this._repositoryFilterState.delete(oxt(e.provider))) : (n.push(...r), this._repositoryFilterState.set(oxt(e.provider), r.map(s => s.id))), this._saveHistoryItemsFilterState();
            break;
          }
      }
      return n;
    }
    _loadHistoryItemsFilterState() {
      try {
        const e = this._storageService.get("scm.graphView.referencesFilter", 1);
        if (e) return new Map(JSON.parse(e));
      } catch {}
      return new Map();
    }
    _saveHistoryItemsFilterState() {
      const e = Array.from(this._repositoryFilterState.entries());
      this._storageService.store("scm.graphView.referencesFilter", JSON.stringify(e), 1, 0);
    }
    dispose() {
      this._repositoryState.clear(), super.dispose();
    }
  };
XZn = re([C(0, qt), C(1, Tn), C(2, Ua), C(3, H0), C(4, O8), C(5, _n)], XZn);
var exa = class {
  constructor(e, t) {
    this._quickInputService = e, this._scmViewService = t, this._autoQuickPickItem = {
      label: k(9298, null),
      description: k(9299, null),
      repository: "auto"
    };
  }
  async pickRepository() {
    const e = [this._autoQuickPickItem, {
      type: "separator"
    }];
    return e.push(...this._scmViewService.repositories.map(t => ({
      label: t.provider.name,
      description: t.provider.rootUri?.fsPath,
      iconClass: Ft.asClassName(Oe.repo),
      repository: t
    }))), this._quickInputService.pick(e, {
      placeHolder: k(9300, null)
    });
  }
};
exa = re([C(0, Vs), C(1, O8)], exa);
var txa = class extends Ee {
  constructor(e, t, n) {
    super(), this._historyProvider = e, this._historyItemsFilter = t, this._quickInputService = n, this._allQuickPickItem = {
      id: "all",
      label: k(9301, null),
      description: k(9302, null),
      historyItemRef: "all"
    }, this._autoQuickPickItem = {
      id: "auto",
      label: k(9303, null),
      description: k(9304, null),
      historyItemRef: "auto"
    };
  }
  async pickHistoryItemRef() {
    const e = this._quickInputService.createQuickPick({
      useSeparators: !0
    });
    this._store.add(e), e.placeholder = k(9305, null), e.canSelectMany = !0, e.hideCheckAll = !0, e.busy = !0, e.show();
    const t = await this._createQuickPickItems();
    let n = [];
    if (this._historyItemsFilter === "all") n.push(this._allQuickPickItem);else if (this._historyItemsFilter === "auto") n.push(this._autoQuickPickItem);else {
      let i = 0;
      for (; i < t.length;) {
        if (t[i].type === "separator") {
          i++;
          continue;
        }
        if (this._historyItemsFilter.some(r => r.id === t[i].id)) {
          const r = t.splice(i, 1);
          n.push(...r);
        } else i++;
      }
      t.splice(2, 0, {
        type: "separator"
      }, ...n);
    }
    return e.items = t, e.selectedItems = n, e.busy = !1, new Promise(i => {
      this._store.add(e.onDidChangeSelection(r => {
        const {
          added: s
        } = NKe(n, r, (o, a) => k5(o.id ?? "", a.id ?? ""));
        s.length > 0 && (s[0].historyItemRef === "all" || s[0].historyItemRef === "auto" ? e.selectedItems = [s[0]] : e.selectedItems = [...e.selectedItems.filter(o => o.historyItemRef !== "all" && o.historyItemRef !== "auto")]), n = [...e.selectedItems];
      })), this._store.add(e.onDidAccept(() => {
        n.length === 0 ? i(void 0) : n.length === 1 && n[0].historyItemRef === "all" ? i("all") : n.length === 1 && n[0].historyItemRef === "auto" ? i("auto") : i(n.map(r => r.historyItemRef.id)), e.hide();
      })), this._store.add(e.onDidHide(() => {
        i(void 0), this.dispose();
      }));
    });
  }
  async _createQuickPickItems() {
    const e = [this._allQuickPickItem, this._autoQuickPickItem],
      t = (await this._historyProvider.provideHistoryItemRefs()) ?? [],
      n = $re(t, (i, r) => k5(i.category ?? "", r.category ?? ""));
    for (const i of n) i.length !== 0 && (e.push({
      type: "separator",
      label: i[0].category
    }), e.push(...i.map(r => ({
      id: r.id,
      label: r.name,
      description: r.description,
      iconClass: Ft.isThemeIcon(r.icon) ? Ft.asClassName(r.icon) : void 0,
      historyItemRef: r
    }))));
    return e;
  }
};
txa = re([C(2, Vs)], txa);
var nxa = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b, y) {
    super({
      ...e,
      titleMenuId: Le.SCMHistoryTitle,
      showActions: ijn.WhenExpanded
    }, a, o, s, u, l, c, h, p, g), this._commandService = t, this._instantiationService = n, this._menuService = i, this._progressService = r, this._experimentService = f, this._editorService = v, this._cursorAuthService = b, this._adminSettingsService = y, this._repositoryIsLoadingMore = Qo(this, !1), this._repositoryOutdated = Qo(this, !1), this._visibilityDisposables = new We(), this._treeOperationSequencer = new see(), this._treeLoadMoreSequencer = new see(), this._updateChildrenThrottler = new LW(), this._contextMenuDisposables = new on(), this._scmProviderCtx = V0.SCMProvider.bindTo(this.scopedContextKeyService), this._scmCurrentHistoryItemRefHasRemote = V0.SCMCurrentHistoryItemRefHasRemote.bindTo(this.scopedContextKeyService), this._scmCurrentHistoryItemRefInFilter = V0.SCMCurrentHistoryItemRefInFilter.bindTo(this.scopedContextKeyService), this._actionRunner = this.instantiationService.createInstance(JIa), this._register(this._actionRunner), this._register(this._updateChildrenThrottler);
  }
  renderHeaderTitle(e) {
    super.renderHeaderTitle(e, this.title);
    const t = _u("div.scm-graph-view-badge-container", [_u("div.scm-graph-view-badge.monaco-count-badge.long@badge")]);
    t.badge.textContent = "Outdated", e.appendChild(t.root), this._register(this.hoverService.setupManagedHover(dh("mouse"), t.root, {
      markdown: {
        value: k(9306, null),
        supportThemeIcons: !0
      },
      markdownNotSupportedFallback: void 0
    })), this._register(Kc(n => {
      const i = this._repositoryOutdated.read(n);
      t.root.style.display = i ? "" : "none";
    }));
  }
  renderBody(e) {
    super.renderBody(e), this._treeContainer = Ze(e, ze(".scm-view.scm-history-view")), this._treeContainer.classList.add("file-icon-themable-tree"), this._createTree(this._treeContainer), this.onDidChangeBodyVisibility(async t => {
      if (!t) {
        this._visibilityDisposables.clear();
        return;
      }
      this._treeViewModel = this.instantiationService.createInstance(XZn), this._visibilityDisposables.add(this._treeViewModel);
      const n = Os(this, r => this._treeViewModel.repository.read(r)?.provider.historyProvider.read(r)?.historyItemRef.read(r) !== void 0 ? !0 : void 0);
      await g9e(n), await this._progressService.withProgress({
        location: this.id
      }, async () => {
        await this._treeOperationSequencer.queue(async () => {
          await this._tree.setInput(this._treeViewModel), this._tree.scrollTop = 0;
        });
      }), this._visibilityDisposables.add(Kc(r => {
        this._treeViewModel.isViewModelEmpty.read(r), this._onDidChangeViewWelcomeState.fire();
      }));
      let i = !0;
      this._visibilityDisposables.add(aw((r, s) => {
        const o = this._treeViewModel.repository.read(r),
          a = o?.provider.historyProvider.read(r);
        if (!o || !a) return;
        const c = Os(l => a.historyItemRef.read(l)?.id);
        s.add(KO(c, async l => {
          await this.refresh(), this._scmCurrentHistoryItemRefInFilter.set(this._isCurrentHistoryItemInFilter(l));
        })), s.add(KO(a.historyItemRefChanges, l => {
          if (l.silent) {
            if (this._tree.scrollTop === 0) {
              this.refresh();
              return;
            }
            this._repositoryOutdated.set(!0, void 0);
            return;
          }
          this.refresh();
        })), s.add(KO(this._treeViewModel.onDidChangeHistoryItemsFilter, async () => {
          await this.refresh(), this._scmCurrentHistoryItemRefInFilter.set(this._isCurrentHistoryItemInFilter(c.read(void 0)));
        })), s.add(Kc(l => {
          this._scmCurrentHistoryItemRefHasRemote.set(!!a.historyItemRemoteRef.read(l));
        })), this._scmProviderCtx.set(o.provider.contextValue), this._scmCurrentHistoryItemRefInFilter.set(this._isCurrentHistoryItemInFilter(c.read(void 0))), i || this.refresh(), i = !1;
      }));
    }, this, this._store);
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this._tree.layout(e, t);
  }
  getActionRunner() {
    return this._actionRunner;
  }
  getActionsContext() {
    return this._treeViewModel?.repository.get()?.provider;
  }
  createActionViewItem(e, t) {
    if (e.id === x2m) {
      const n = this._treeViewModel?.repository.get();
      if (n) return new xwk(n, e, t);
    } else if (e.id === A2m) {
      const n = this._treeViewModel?.repository.get(),
        i = this._treeViewModel?.getHistoryItemsFilter();
      if (n && i) return new Awk(n, i, e, t);
    }
    return super.createActionViewItem(e, t);
  }
  focus() {
    super.focus();
    const e = new KeyboardEvent("keydown");
    this._tree.focusFirst(e), this._tree.domFocus();
  }
  shouldShowWelcome() {
    return this._treeViewModel?.isViewModelEmpty.get() === !0;
  }
  async refresh() {
    this._treeViewModel.clearRepositoryState(), await this._updateChildren(), !this._store.isDisposed && (this.updateActions(), this._repositoryOutdated.set(!1, void 0), this._tree.scrollTop = 0);
  }
  async pickRepository() {
    const t = await this._instantiationService.createInstance(exa).pickRepository();
    t && this._treeViewModel.setRepository(t.repository);
  }
  async pickHistoryItemRef() {
    const t = this._treeViewModel.repository.get()?.provider.historyProvider.get(),
      n = this._treeViewModel.getHistoryItemsFilter();
    if (!t || !n) return;
    const r = await this._instantiationService.createInstance(txa, t, n).pickHistoryItemRef();
    r && this._treeViewModel.setHistoryItemsFilter(r);
  }
  async revealCurrentHistoryItem() {
    const e = this._treeViewModel.repository.get(),
      n = e?.provider.historyProvider.get()?.historyItemRef.get();
    if (!e || !n?.id || !n?.revision || !this._isCurrentHistoryItemInFilter(n.id)) return;
    const i = () => {
      const r = this._treeViewModel.getCurrentHistoryItemTreeElement();
      return r && this._tree.hasNode(r) ? (this._tree.reveal(r, .5), this._tree.setSelection([r]), this._tree.setFocus([r]), !0) : !1;
    };
    i() || (await this._loadMore(n.revision), i());
  }
  _createTree(e) {
    this._treeIdentityProvider = new Dwk();
    const t = this.instantiationService.createInstance(QIa, this.viewDescriptorService.getViewLocationById(this.id));
    this._register(t), this._treeDataSource = this.instantiationService.createInstance(Lwk), this._register(this._treeDataSource), this._tree = this.instantiationService.createInstance(qU, "SCM History Tree", e, new Rwk(), [this.instantiationService.createInstance(Urn, t), this.instantiationService.createInstance($rn, this._repositoryIsLoadingMore, () => this._loadMore())], this._treeDataSource, {
      accessibilityProvider: new Mwk(),
      identityProvider: this._treeIdentityProvider,
      collapseByDefault: n => !1,
      keyboardNavigationLabelProvider: new Pwk(),
      horizontalScrolling: !1,
      multipleSelectionSupport: !1
    }), this._register(this._tree), this._tree.onDidOpen(this._onDidOpen, this, this._store), this._tree.onContextMenu(this._onContextMenu, this, this._store);
  }
  _isCurrentHistoryItemInFilter(e) {
    if (!e) return !1;
    const t = this._treeViewModel.getHistoryItemsFilter();
    return t === "all" || t === "auto" ? !0 : Array.isArray(t) && !!t.find(n => n.id === e);
  }
  async _onDidOpen(e) {
    if (e.element) {
      if (fJt(e.element)) {
        const t = e.element.historyItemViewModel.historyItem,
          n = t.parentIds.length > 0 ? t.parentIds[0] : void 0;
        if (this._experimentService.checkFeatureGate("cursor_blame", {
          disableExposureLog: !1
        }) && this._adminSettingsService.isCursorBlameEnabledForTeam()) {
          const {
              CursorBlameEditorInput: i
            } = await Promise.resolve().then(() => (Mpr(), ZHo)),
            r = this._instantiationService.createInstance(i, R2m(t, xpr(e.element.repository.provider.rootUri)));
          await this._editorService.openEditor(r, {
            pinned: !0
          });
        } else {
          const r = await e.element.repository.provider.historyProvider.get()?.provideHistoryItemChanges(t.id, n);
          if (r) {
            const s = m5p(t),
              o = e.element.repository.provider.rootUri,
              a = o ? o.path : e.element.repository.provider.label,
              c = Ae.from({
                scheme: "scm-history-item",
                path: `${a}/${n}..${t.id}`
              }, !0);
            await this._commandService.executeCommand("_workbench.openMultiDiffEditor", {
              title: s,
              multiDiffSourceUri: c,
              resources: r
            });
          }
        }
      } else p_r(e.element) && (this.configurationService.getValue("scm.graph.pageOnScroll") === !0 || (this._loadMore(), this._tree.setSelection([])));
    } else return;
  }
  _onContextMenu(e) {
    const t = e.element;
    if (!t || !fJt(t)) return;
    this._contextMenuDisposables.value = new We();
    const n = Fn.getMenuItems(Le.SCMHistoryItemRefContext).filter(r => $Ce(r));
    if (n.length > 0 && t.historyItemViewModel.historyItem.references?.length) {
      const r = new Map();
      for (const s of t.historyItemViewModel.historyItem.references) {
        const o = this.scopedContextKeyService.createOverlay([["scmHistoryItemRef", s.id]]),
          a = this._menuService.getMenuActions(Le.SCMHistoryItemRefContext, o);
        for (const c of a.flatMap(l => l[1])) r.has(c.id) || r.set(c.id, []), r.get(c.id).push(s);
      }
      for (const s of n) {
        const o = s.command.id;
        if (r.has(o)) {
          this._contextMenuDisposables.value.add(Fn.appendMenuItem(Le.SCMHistoryItemContext, {
            title: s.command.title,
            submenu: Le.for(o),
            group: s?.group,
            order: s?.order
          }));
          for (const a of r.get(o) ?? []) this._contextMenuDisposables.value.add(Ye(class extends vt {
            constructor() {
              super({
                id: `${o}.${a.id}`,
                title: a.name,
                menu: {
                  id: Le.for(o),
                  group: a.category
                }
              });
            }
            run(c, ...l) {
              c.get(Wn).executeCommand(o, ...l, a.id);
            }
          }));
        }
      }
    }
    const i = this._menuService.getMenuActions(Le.SCMHistoryItemContext, this.scopedContextKeyService, {
      arg: t.repository.provider,
      shouldForwardArgs: !0
    });
    this.contextMenuService.showContextMenu({
      contextKeyService: this.scopedContextKeyService,
      getAnchor: () => e.anchor,
      getActions: () => yse(i),
      getActionsContext: () => t.historyItemViewModel.historyItem
    });
  }
  async _loadMore(e) {
    return this._treeLoadMoreSequencer.queue(async () => {
      this._repositoryIsLoadingMore.get() || (this._repositoryIsLoadingMore.set(!0, void 0), this._treeViewModel.loadMore(e), await this._updateChildren(), this._repositoryIsLoadingMore.set(!1, void 0));
    });
  }
  _updateChildren() {
    return this._updateChildrenThrottler.queue(() => this._treeOperationSequencer.queue(async () => {
      await this._progressService.withProgress({
        location: this.id
      }, async () => {
        await this._tree.updateChildren(void 0, void 0, void 0, {});
      });
    }));
  }
  dispose() {
    this._contextMenuDisposables.dispose(), this._visibilityDisposables.dispose(), super.dispose();
  }
};
nxa = re([C(1, Wn), C(2, wt), C(3, hu), C(4, Om), C(5, qt), C(6, Jo), C(7, Yr), C(8, wt), C(9, ah), C(10, Tn), C(11, zs), C(12, Gr), C(13, _a), C(14, zr), C(15, hn), C(16, Xs), C(17, kw)], nxa), I(), ut(), Ct(), Jt(), cE(), nt(), ka(), dn(), ao(), us(), Em(), Sn(), bd(), lo(), UY(), Ag(), we(), ni(), yu();