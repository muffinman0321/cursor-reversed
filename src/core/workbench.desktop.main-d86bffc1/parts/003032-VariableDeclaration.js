var $Ck = class extends Ee {
    constructor(e, t) {
      super(), this.contextKeyService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._excludedFiles = qA.ShowExcludedFilesFilterContextKey.bindTo(this.contextKeyService), this._activeFile = qA.ShowActiveFileFilterContextKey.bindTo(this.contextKeyService), this._showWarnings = qA.ShowWarningsFilterContextKey.bindTo(this.contextKeyService), this._showErrors = qA.ShowErrorsFilterContextKey.bindTo(this.contextKeyService), this._showInfos = qA.ShowInfoFilterContextKey.bindTo(this.contextKeyService), this._showErrors.set(e.showErrors), this._showWarnings.set(e.showWarnings), this._showInfos.set(e.showInfos), this._excludedFiles.set(e.excludedFiles), this._activeFile.set(e.activeFile), this.filterHistory = e.filterHistory;
    }
    get excludedFiles() {
      return !!this._excludedFiles.get();
    }
    set excludedFiles(e) {
      this._excludedFiles.get() !== e && (this._excludedFiles.set(e), this._onDidChange.fire({
        excludedFiles: !0
      }));
    }
    get activeFile() {
      return !!this._activeFile.get();
    }
    set activeFile(e) {
      this._activeFile.get() !== e && (this._activeFile.set(e), this._onDidChange.fire({
        activeFile: !0
      }));
    }
    get showWarnings() {
      return !!this._showWarnings.get();
    }
    set showWarnings(e) {
      this._showWarnings.get() !== e && (this._showWarnings.set(e), this._onDidChange.fire({
        showWarnings: !0
      }));
    }
    get showErrors() {
      return !!this._showErrors.get();
    }
    set showErrors(e) {
      this._showErrors.get() !== e && (this._showErrors.set(e), this._onDidChange.fire({
        showErrors: !0
      }));
    }
    get showInfos() {
      return !!this._showInfos.get();
    }
    set showInfos(e) {
      this._showInfos.get() !== e && (this._showInfos.set(e), this._onDidChange.fire({
        showInfos: !0
      }));
    }
  },
  oQn = class $ri extends dr {
    constructor(t) {
      super($ri.ID, lf.MARKERS_PANEL_ACTION_TOOLTIP_QUICKFIX, $ri.CLASS, !1), this.marker = t, this._onShowQuickFixes = this._register(new be()), this.onShowQuickFixes = this._onShowQuickFixes.event, this._quickFixes = [];
    }
    get quickFixes() {
      return this._quickFixes;
    }
    set quickFixes(t) {
      this._quickFixes = t, this.enabled = this._quickFixes.length > 0;
    }
    autoFixable(t) {
      this.class = t ? $ri.AUTO_FIX_CLASS : $ri.CLASS;
    }
    run() {
      return this._onShowQuickFixes.fire(), Promise.resolve();
    }
  };
oQn.ID = "workbench.actions.problems.quickfix", oQn.CLASS = "markers-panel-action-quickfix " + Ft.asClassName(Oe.lightBulb), oQn.AUTO_FIX_CLASS = oQn.CLASS + " autofixable";
var sAa = oQn,
  Rxr = class extends TM {
    constructor(e, t, n) {
      super(null, e, {
        ...t,
        icon: !0,
        label: !1
      }), this.contextMenuService = n;
    }
    onClick(e) {
      Xc.stop(e, !0), this.showQuickFixes();
    }
    showQuickFixes() {
      if (!this.element || !this.isEnabled()) return;
      const e = Nk(this.element),
        t = this.action.quickFixes;
      t.length && this.contextMenuService.showContextMenu({
        getAnchor: () => ({
          x: e.left + 10,
          y: e.top + e.height + 4
        }),
        getActions: () => t
      });
    }
  };
Rxr = re([C(2, Jo)], Rxr), f$(), Ir(), rr(), Zp(), yu();
var Kct = ze,
  tsn = class {
    constructor(e, t) {
      this.markersViewModel = e, this.instantiationService = t, this.templateId = tsn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = Ze(e, Kct(".severity")),
        n = Ze(t, Kct("")),
        i = Ze(e, Kct(".actions"));
      return {
        actionBar: new pm(i, {
          actionViewItemProvider: (s, o) => s.id === sAa.ID ? this.instantiationService.createInstance(Rxr, s, o) : void 0
        }),
        icon: n,
        elementDisposables: new We()
      };
    }
    renderElement(e, t, n, i) {
      n.elementDisposables.clear();
      const r = o => {
        wf(o) || uue(n.icon, "monaco-table-td").classList.toggle("quickFix", o);
      };
      n.icon.title = ac.toString(e.marker.severity), n.icon.className = `marker-icon ${Ws.toString(ac.toSeverity(e.marker.severity))} codicon ${KHe.className(ac.toSeverity(e.marker.severity))}`, n.actionBar.clear();
      const s = this.markersViewModel.getViewModel(e);
      if (s) {
        const o = s.quickFixAction;
        n.actionBar.push([o], {
          icon: !0,
          label: !1
        }), r(s.quickFixAction.enabled), n.elementDisposables.add(o.onDidChange(({
          enabled: a
        }) => r(a))), n.elementDisposables.add(o.onShowQuickFixes(() => {
          const a = n.actionBar.viewItems[0];
          a && a.showQuickFixes();
        }));
      }
    }
    disposeTemplate(e) {
      e.elementDisposables.dispose(), e.actionBar.dispose();
    }
  };
tsn.TEMPLATE_ID = "severity", tsn = re([C(1, wt)], tsn);
var nsn = class {
  constructor(e, t) {
    this.hoverService = e, this.openerService = t, this.templateId = nsn.TEMPLATE_ID;
  }
  renderTemplate(e) {
    const t = new We(),
      n = Ze(e, Kct(".code")),
      i = t.add(new nT(n));
    i.element.classList.add("source-label");
    const r = t.add(new nT(n));
    r.element.classList.add("code-label");
    const s = t.add(new Bae(n, {
      href: "",
      label: ""
    }, {}, this.hoverService, this.openerService));
    return {
      codeColumn: n,
      sourceLabel: i,
      codeLabel: r,
      codeLink: s,
      elementDisposable: new We(),
      templateDisposable: t
    };
  }
  renderElement(e, t, n, i) {
    if (n.elementDisposable.clear(), n.codeColumn.classList.remove("code-label"), n.codeColumn.classList.remove("code-link"), e.marker.source && e.marker.code) {
      if (typeof e.marker.code == "string") n.codeColumn.classList.add("code-label"), n.codeColumn.title = `${e.marker.source} (${e.marker.code})`, n.sourceLabel.set(e.marker.source, e.sourceMatches), n.codeLabel.set(e.marker.code, e.codeMatches);else {
        n.codeColumn.classList.add("code-link"), n.codeColumn.title = `${e.marker.source} (${e.marker.code.value})`, n.sourceLabel.set(e.marker.source, e.sourceMatches);
        const r = n.elementDisposable.add(new nT(Kct(".code-link-label")));
        r.set(e.marker.code.value, e.codeMatches), n.codeLink.link = {
          href: e.marker.code.target.toString(!0),
          title: e.marker.code.target.toString(!0),
          label: r.element
        };
      }
    } else n.codeColumn.title = "", n.sourceLabel.set("-");
  }
  disposeTemplate(e) {
    e.elementDisposable.dispose(), e.templateDisposable.dispose();
  }
};
nsn.TEMPLATE_ID = "code", nsn = re([C(0, _a), C(1, zs)], nsn);
var TOm = class bng {
  constructor() {
    this.templateId = bng.TEMPLATE_ID;
  }
  renderTemplate(t) {
    const n = Ze(t, Kct(".message")),
      i = new nT(n);
    return {
      columnElement: n,
      highlightedLabel: i
    };
  }
  renderElement(t, n, i, r) {
    i.columnElement.title = t.marker.message, i.highlightedLabel.set(t.marker.message, t.messageMatches);
  }
  disposeTemplate(t) {
    t.highlightedLabel.dispose();
  }
};
TOm.TEMPLATE_ID = "message";
var EOm = TOm,
  isn = class {
    constructor(e) {
      this.labelService = e, this.templateId = isn.TEMPLATE_ID;
    }
    renderTemplate(e) {
      const t = Ze(e, Kct(".file")),
        n = new nT(t);
      n.element.classList.add("file-label");
      const i = new nT(t);
      return i.element.classList.add("file-position"), {
        columnElement: t,
        fileLabel: n,
        positionLabel: i
      };
    }
    renderElement(e, t, n, i) {
      const r = lf.MARKERS_PANEL_AT_LINE_COL_NUMBER(e.marker.startLineNumber, e.marker.startColumn);
      n.columnElement.title = `${this.labelService.getUriLabel(e.marker.resource, {
        relative: !1
      })} ${r}`, n.fileLabel.set(this.labelService.getUriLabel(e.marker.resource, {
        relative: !0
      }), e.fileMatches), n.positionLabel.set(r, void 0);
    }
    disposeTemplate(e) {
      e.fileLabel.dispose(), e.positionLabel.dispose();
    }
  };
isn.TEMPLATE_ID = "file", isn = re([C(0, pc)], isn);
var IOm = class yng {
  constructor() {
    this.templateId = yng.TEMPLATE_ID;
  }
  renderTemplate(t) {
    const n = Ze(t, Kct(".source")),
      i = new nT(n);
    return {
      columnElement: n,
      highlightedLabel: i
    };
  }
  renderElement(t, n, i, r) {
    i.columnElement.title = t.marker.source ?? "", i.highlightedLabel.set(t.marker.source ?? "", t.sourceMatches);
  }
  disposeTemplate(t) {
    t.highlightedLabel.dispose();
  }
};
IOm.TEMPLATE_ID = "source";
var xOm = IOm,
  oAa = class h7a {
    constructor() {
      this.headerRowHeight = h7a.HEADER_ROW_HEIGHT;
    }
    getHeight(t) {
      return h7a.ROW_HEIGHT;
    }
  };
oAa.HEADER_ROW_HEIGHT = 24, oAa.ROW_HEIGHT = 24;
var HCk = oAa,
  aAa = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.container = e, this.markersViewModel = t, this.resourceMarkers = n, this.filterOptions = i, this.instantiationService = s, this.labelService = o, this._itemCount = 0, this.table = this._register(this.instantiationService.createInstance(C6e, "Markers", this.container, new HCk(), [{
        label: "",
        tooltip: "",
        weight: 0,
        minimumWidth: 36,
        maximumWidth: 36,
        templateId: tsn.TEMPLATE_ID,
        project(p) {
          return p;
        }
      }, {
        label: k(7610, null),
        tooltip: "",
        weight: 1,
        minimumWidth: 100,
        maximumWidth: 300,
        templateId: nsn.TEMPLATE_ID,
        project(p) {
          return p;
        }
      }, {
        label: k(7611, null),
        tooltip: "",
        weight: 4,
        templateId: EOm.TEMPLATE_ID,
        project(p) {
          return p;
        }
      }, {
        label: k(7612, null),
        tooltip: "",
        weight: 2,
        templateId: isn.TEMPLATE_ID,
        project(p) {
          return p;
        }
      }, {
        label: k(7613, null),
        tooltip: "",
        weight: 1,
        minimumWidth: 100,
        maximumWidth: 300,
        templateId: xOm.TEMPLATE_ID,
        project(p) {
          return p;
        }
      }], [this.instantiationService.createInstance(tsn, this.markersViewModel), this.instantiationService.createInstance(nsn), this.instantiationService.createInstance(EOm), this.instantiationService.createInstance(isn), this.instantiationService.createInstance(xOm)], r));
      const a = this.table.domNode.querySelector(".monaco-list-rows"),
        c = It.chain(this._register(new _p(a, "mouseover")).event, p => p.map(g => uue(g.target, "monaco-list-row", "monaco-list-rows")).filter(g => !!g).map(g => parseInt(g.getAttribute("data-index")))),
        l = It.map(this._register(new _p(a, "mouseleave")).event, () => -1),
        u = It.latch(It.any(c, l)),
        h = It.debounce(u, (p, g) => g, 500);
      this._register(h(p => {
        p !== -1 && this.table.row(p) && this.markersViewModel.onMarkerMouseHover(this.table.row(p));
      }));
    }
    get contextKeyService() {
      return this.table.contextKeyService;
    }
    get onContextMenu() {
      return this.table.onContextMenu;
    }
    get onDidOpen() {
      return this.table.onDidOpen;
    }
    get onDidChangeFocus() {
      return this.table.onDidChangeFocus;
    }
    get onDidChangeSelection() {
      return this.table.onDidChangeSelection;
    }
    get onKeyDown() {
      return this.table.onKeyDown;
    }
    collapseMarkers() {}
    domFocus() {
      this.table.domFocus();
    }
    filterMarkers(e, t) {
      this.filterOptions = t, this.reset(e);
    }
    getFocus() {
      const e = this.table.getFocus();
      return e.length > 0 ? [...e.map(t => this.table.row(t))] : [];
    }
    getHTMLElement() {
      return this.table.getHTMLElement();
    }
    getRelativeTop(e) {
      return e ? this.table.getRelativeTop(this.table.indexOf(e)) : null;
    }
    getSelection() {
      const e = this.table.getSelection();
      return e.length > 0 ? [...e.map(t => this.table.row(t))] : [];
    }
    getVisibleItemCount() {
      return this._itemCount;
    }
    isVisible() {
      return !this.container.classList.contains("hidden");
    }
    layout(e, t) {
      this.container.style.height = `${e}px`, this.table.layout(e, t);
    }
    reset(e) {
      this.resourceMarkers = e;
      const t = [];
      for (const n of this.resourceMarkers) for (const i of n.markers) {
        if (k1r.has(i.resource.scheme) || this.filterOptions.excludesMatcher.matches(i.resource)) continue;
        if (this.filterOptions.includesMatcher.matches(i.resource)) {
          t.push(new zct(i));
          continue;
        }
        if (this.filterOptions.showErrors && ac.Error === i.marker.severity || this.filterOptions.showWarnings && ac.Warning === i.marker.severity || this.filterOptions.showInfos && ac.Info === i.marker.severity) {
          if (this.filterOptions.textFilter.text) {
            const s = i.marker.source ? rke._filter(this.filterOptions.textFilter.text, i.marker.source) ?? void 0 : void 0,
              o = i.marker.code ? rke._filter(this.filterOptions.textFilter.text, typeof i.marker.code == "string" ? i.marker.code : i.marker.code.value) ?? void 0 : void 0,
              a = rke._messageFilter(this.filterOptions.textFilter.text, i.marker.message) ?? void 0,
              c = rke._messageFilter(this.filterOptions.textFilter.text, this.labelService.getUriLabel(i.resource, {
                relative: !0
              })) ?? void 0,
              l = s || o || a || c;
            (l && !this.filterOptions.textFilter.negate || !l && this.filterOptions.textFilter.negate) && t.push(new zct(i, s, o, a, c));
            continue;
          }
          t.push(new zct(i));
        }
      }
      this._itemCount = t.length, this.table.splice(0, Number.POSITIVE_INFINITY, t.sort((n, i) => {
        let r = ac.compare(n.marker.severity, i.marker.severity);
        return r === 0 && (r = wOm(n.marker, i.marker)), r === 0 && (r = _t.compareRangesUsingStarts(n.marker, i.marker)), r;
      }));
    }
    revealMarkers(e, t, n) {
      if (e) {
        const i = this.resourceMarkers.indexOf(e);
        if (i !== -1) if (this.hasSelectedMarkerFor(e)) {
          const r = this.table.getSelection();
          this.table.reveal(r[0], n), t && this.table.setFocus(r);
        } else this.table.reveal(i, 0), t && (this.table.setFocus([i]), this.table.setSelection([i]));
      } else t && (this.table.setSelection([]), this.table.focusFirst());
    }
    setAriaLabel(e) {
      this.table.domNode.ariaLabel = e;
    }
    setMarkerSelection(e, t) {
      this.isVisible() && (e && e.length > 0 ? (this.table.setSelection(e.map(n => this.findMarkerIndex(n))), t && t.length > 0 ? this.table.setFocus(t.map(n => this.findMarkerIndex(n))) : this.table.setFocus([this.findMarkerIndex(e[0])]), this.table.reveal(this.findMarkerIndex(e[0]))) : this.getSelection().length === 0 && this.getVisibleItemCount() > 0 && (this.table.setSelection([0]), this.table.setFocus([0]), this.table.reveal(0)));
    }
    toggleVisibility(e) {
      this.container.classList.toggle("hidden", e);
    }
    update(e) {
      for (const t of e) {
        const n = this.resourceMarkers.indexOf(t);
        this.resourceMarkers.splice(n, 1, t);
      }
      this.reset(this.resourceMarkers);
    }
    updateMarker(e) {
      this.table.rerender();
    }
    findMarkerIndex(e) {
      for (let t = 0; t < this.table.length; t++) if (this.table.row(t).marker === e.marker) return t;
      return -1;
    }
    hasSelectedMarkerFor(e) {
      const t = this.getSelection();
      return !!(t && t.length > 0 && t[0] instanceof KN && e.has(t[0].marker.resource));
    }
  };
aAa = re([C(5, wt), C(6, pc)], aAa), I(), Jt(), ga(), QMe(), Pve(), W_(), nt(), Ar(), ii(), we(), tg(), xu(), Ui(), GU(), Ct(), Ir(), zo(), ut(), gn(), Gl(), rr(), $i(), lo(), OE(), Si(), hh(), Ih(), dn(), rf(), Zp(), ao(), Ff(), yu();
var cAa = class {
  constructor(e) {
    this.labelService = e;
  }
  getWidgetAriaLabel() {
    return k(7614, null);
  }
  getAriaLabel(e) {
    if (e instanceof _je) {
      const t = this.labelService.getUriLabel(e.resource, {
        relative: !0
      }) || e.resource.fsPath;
      return lf.MARKERS_TREE_ARIA_LABEL_RESOURCE(e.markers.length, e.name, WO(t));
    }
    return e instanceof KN || e instanceof zct ? lf.MARKERS_TREE_ARIA_LABEL_MARKER(e) : e instanceof UMt ? lf.MARKERS_TREE_ARIA_LABEL_RELATED_INFORMATION(e.raw) : null;
  }
};
cAa = re([C(0, pc)], cAa);
var AOm = class p7a {
  constructor(t) {
    this.markersViewState = t;
  }
  getHeight(t) {
    if (t instanceof KN) {
      const n = this.markersViewState.getViewModel(t);
      return (!n || n.multiline ? t.lines.length : 1) * p7a.LINE_HEIGHT;
    }
    return p7a.LINE_HEIGHT;
  }
  getTemplateId(t) {
    return t instanceof _je ? "rm" : t instanceof KN ? "m" : "ri";
  }
};
AOm.LINE_HEIGHT = 22;
var ROm = AOm,
  WCk = class {
    constructor(e, t) {
      this.labels = e, this.renderedNodes = new Map(), this.disposables = new We(), this.templateId = "rm", t(this.onDidChangeRenderNodeCount, this, this.disposables);
    }
    renderTemplate(e) {
      const t = Ze(e, ze(".resource-label-container")),
        n = this.labels.create(t, {
          supportHighlights: !0
        }),
        i = Ze(e, ze(".count-badge-wrapper"));
      return {
        count: new $ue(i, {}, kve),
        resourceLabel: n
      };
    }
    renderElement(e, t, n) {
      const i = e.element,
        r = e.filterData && e.filterData.uriMatches || [];
      n.resourceLabel.setFile(i.resource, {
        matches: r
      }), this.updateCount(e, n);
      const s = this.renderedNodes.get(i) ?? [];
      this.renderedNodes.set(i, [...s, n]);
    }
    disposeElement(e, t, n) {
      const i = this.renderedNodes.get(e.element) ?? [],
        r = i.findIndex(s => n === s);
      if (r < 0) throw new Error("Disposing unknown resource marker");
      i.length === 1 ? this.renderedNodes.delete(e.element) : i.splice(r, 1);
    }
    disposeTemplate(e) {
      e.resourceLabel.dispose(), e.count.dispose();
    }
    onDidChangeRenderNodeCount(e) {
      const t = this.renderedNodes.get(e.element);
      t && t.forEach(n => this.updateCount(e, n));
    }
    updateCount(e, t) {
      t.count.setCount(e.children.reduce((n, i) => n + (i.visible ? 1 : 0), 0));
    }
    dispose() {
      this.disposables.dispose();
    }
  },
  lAa = class {
    constructor(e, t, n, i) {
      this.markersViewState = e, this.hoverService = t, this.instantiationService = n, this.openerService = i, this.templateId = "m";
    }
    renderTemplate(e) {
      const t = Object.create(null);
      return t.markerWidget = new VCk(e, this.markersViewState, this.hoverService, this.openerService, this.instantiationService), t;
    }
    renderElement(e, t, n) {
      n.markerWidget.render(e.element, e.filterData);
    }
    disposeTemplate(e) {
      e.markerWidget.dispose();
    }
  };
lAa = re([C(1, _a), C(2, wt), C(3, zs)], lAa);
var MOm = Fi("markers-view-multi-line-expanded", Oe.chevronUp, k(7615, null)),
  GCk = Fi("markers-view-multi-line-collapsed", Oe.chevronDown, k(7616, null)),
  DOm = "problems.action.toggleMultiline",
  jCk = class extends TM {
    render(e) {
      super.render(e), this.updateExpandedAttribute();
    }
    updateClass() {
      super.updateClass(), this.updateExpandedAttribute();
    }
    updateExpandedAttribute() {
      this.element?.setAttribute("aria-expanded", `${this._action.class === Ft.asClassName(MOm)}`);
    }
  },
  VCk = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.parent = e, this.markersViewModel = t, this._hoverService = n, this._openerService = i, this.disposables = this._register(new We()), this.actionBar = this._register(new pm(Ze(e, ze(".actions")), {
        actionViewItemProvider: (s, o) => s.id === sAa.ID ? r.createInstance(Rxr, s, o) : void 0
      })), this.iconContainer = Ze(e, ze("")), this.icon = Ze(this.iconContainer, ze("")), this.messageAndDetailsContainer = Ze(e, ze(".marker-message-details-container")), this.messageAndDetailsContainerHover = this._register(this._hoverService.setupManagedHover(dh("mouse"), this.messageAndDetailsContainer, ""));
    }
    render(e, t) {
      this.actionBar.clear(), this.disposables.clear(), Hd(this.messageAndDetailsContainer), this.iconContainer.className = `marker-icon ${Ws.toString(ac.toSeverity(e.marker.severity))}`, this.icon.className = `codicon ${KHe.className(ac.toSeverity(e.marker.severity))}`, this.renderQuickfixActionbar(e), this.renderMessageAndDetails(e, t), this.disposables.add(Yt(this.parent, On.MOUSE_OVER, () => this.markersViewModel.onMarkerMouseHover(e))), this.disposables.add(Yt(this.parent, On.MOUSE_LEAVE, () => this.markersViewModel.onMarkerMouseLeave(e)));
    }
    renderQuickfixActionbar(e) {
      const t = this.markersViewModel.getViewModel(e);
      if (t) {
        const n = t.quickFixAction;
        this.actionBar.push([n], {
          icon: !0,
          label: !1
        }), this.iconContainer.classList.toggle("quickFix", n.enabled), n.onDidChange(({
          enabled: i
        }) => {
          wf(i) || this.iconContainer.classList.toggle("quickFix", i);
        }, this, this.disposables), n.onShowQuickFixes(() => {
          const i = this.actionBar.viewItems[0];
          i && i.showQuickFixes();
        }, this, this.disposables);
      }
    }
    renderMultilineActionbar(e, t) {
      const n = this.disposables.add(new pm(Ze(t, ze(".multiline-actions")), {
        actionViewItemProvider: (o, a) => {
          if (o.id === DOm) return new jCk(void 0, o, {
            ...a,
            icon: !0
          });
        }
      }));
      this.disposables.add(n);
      const i = this.markersViewModel.getViewModel(e),
        r = i && i.multiline,
        s = this.disposables.add(new dr(DOm));
      s.enabled = !!i && e.lines.length > 1, s.tooltip = k(r ? 7617 : 7618, null), s.class = Ft.asClassName(r ? MOm : GCk), s.run = () => (i && (i.multiline = !i.multiline), Promise.resolve()), n.push([s], {
        icon: !0,
        label: !1
      });
    }
    renderMessageAndDetails(e, t) {
      const {
          marker: n,
          lines: i
        } = e,
        r = this.markersViewModel.getViewModel(e),
        s = !r || r.multiline,
        o = t && t.lineMatches || [];
      this.messageAndDetailsContainerHover.update(e.marker.message);
      const a = [];
      for (let c = 0; c < (s ? i.length : 1); c++) {
        const l = Ze(this.messageAndDetailsContainer, ze(".marker-message-line")),
          u = Ze(l, ze(".marker-message"));
        this.disposables.add(new nT(u)).set(i[c].length > 1e3 ? `${i[c].substring(0, 1e3)}...` : i[c], o[c]), i[c] === "" && (l.style.height = `${ROm.LINE_HEIGHT}px`), a.push(l);
      }
      this.renderDetails(n, t, a[0]), this.renderMultilineActionbar(e, a[0]);
    }
    renderDetails(e, t, n) {
      if (n.classList.add("details-container"), e.source || e.code) {
        const r = this.disposables.add(new nT(Ze(n, ze(".marker-source")))),
          s = t && t.sourceMatches || [];
        if (r.set(e.source, s), e.code) if (typeof e.code == "string") {
          const o = this.disposables.add(new nT(Ze(n, ze(".marker-code")))),
            a = t && t.codeMatches || [];
          o.set(e.code, a);
        } else {
          const o = ze(".marker-code"),
            a = this.disposables.add(new nT(o)),
            c = e.code.target.toString(!0);
          this.disposables.add(new Bae(n, {
            href: c,
            label: o,
            title: c
          }, void 0, this._hoverService, this._openerService));
          const l = t && t.codeMatches || [];
          a.set(e.code.value, l);
        }
      }
      const i = Ze(n, ze("span.marker-line"));
      i.textContent = lf.MARKERS_PANEL_AT_LINE_COL_NUMBER(e.startLineNumber, e.startColumn);
    }
  },
  uAa = class {
    constructor(e) {
      this.labelService = e, this.templateId = "ri";
    }
    renderTemplate(e) {
      const t = Object.create(null);
      Ze(e, ze(".actions")), Ze(e, ze(".icon")), t.resourceLabel = new nT(Ze(e, ze(".related-info-resource"))), t.lnCol = Ze(e, ze("span.marker-line"));
      const n = Ze(e, ze("span.related-info-resource-separator"));
      return n.textContent = ":", n.style.paddingRight = "4px", t.description = new nT(Ze(e, ze(".marker-description"))), t;
    }
    renderElement(e, t, n) {
      const i = e.element.raw,
        r = e.filterData && e.filterData.uriMatches || [],
        s = e.filterData && e.filterData.messageMatches || [],
        o = this.labelService.getUriLabel(i.resource, {
          relative: !0
        });
      n.resourceLabel.set(_o(i.resource), r, o), n.lnCol.textContent = lf.MARKERS_PANEL_AT_LINE_COL_NUMBER(i.startLineNumber, i.startColumn), n.description.set(i.message, s, i.message);
    }
    disposeTemplate(e) {
      e.resourceLabel.dispose(), e.description.dispose();
    }
  };
uAa = re([C(0, pc)], uAa);
var qCk = class {
    constructor(e) {
      this.options = e;
    }
    filter(e, t) {
      return e instanceof _je ? this.filterResourceMarkers(e) : e instanceof KN ? this.filterMarker(e, t) : this.filterRelatedInformation(e, t);
    }
    filterResourceMarkers(e) {
      if (k1r.has(e.resource.scheme) || this.options.excludesMatcher.matches(e.resource)) return !1;
      if (this.options.includesMatcher.matches(e.resource)) return !0;
      if (this.options.textFilter.text && !this.options.textFilter.negate) {
        const t = rke._filter(this.options.textFilter.text, _o(e.resource));
        if (t) return {
          visibility: !0,
          data: {
            type: 0,
            uriMatches: t || []
          }
        };
      }
      return bR.Recurse;
    }
    filterMarker(e, t) {
      if (!(this.options.showErrors && ac.Error === e.marker.severity || this.options.showWarnings && ac.Warning === e.marker.severity || this.options.showInfos && ac.Info === e.marker.severity)) return !1;
      if (!this.options.textFilter.text) return !0;
      const i = [];
      for (const a of e.lines) {
        const c = rke._messageFilter(this.options.textFilter.text, a);
        i.push(c || []);
      }
      const r = e.marker.source ? rke._filter(this.options.textFilter.text, e.marker.source) : void 0,
        s = e.marker.code ? rke._filter(this.options.textFilter.text, typeof e.marker.code == "string" ? e.marker.code : e.marker.code.value) : void 0,
        o = r || s || i.some(a => a.length > 0);
      return o && !this.options.textFilter.negate ? {
        visibility: !0,
        data: {
          type: 1,
          lineMatches: i,
          sourceMatches: r || [],
          codeMatches: s || []
        }
      } : o && this.options.textFilter.negate && t === bR.Recurse ? !1 : !o && this.options.textFilter.negate && t === bR.Recurse ? !0 : t;
    }
    filterRelatedInformation(e, t) {
      if (!this.options.textFilter.text) return !0;
      const n = rke._filter(this.options.textFilter.text, _o(e.raw.resource)),
        i = rke._messageFilter(this.options.textFilter.text, du(e.raw.message)),
        r = n || i;
      return r && !this.options.textFilter.negate ? {
        visibility: !0,
        data: {
          type: 2,
          uriMatches: n || [],
          messageMatches: i || []
        }
      } : r && this.options.textFilter.negate && t === bR.Recurse ? !1 : !r && this.options.textFilter.negate && t === bR.Recurse ? !0 : t;
    }
  },
  aQn = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.marker = e, this.modelService = t, this.instantiationService = n, this.editorService = i, this.languageFeaturesService = r, this.keybindingService = s, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this.modelPromise = null, this.codeActionsPromise = null, this._multiline = !0, this._quickFixAction = null, this._register(en(() => {
        this.modelPromise && this.modelPromise.cancel(), this.codeActionsPromise && this.codeActionsPromise.cancel();
      }));
    }
    get multiline() {
      return this._multiline;
    }
    set multiline(e) {
      this._multiline !== e && (this._multiline = e, this._onDidChange.fire());
    }
    get quickFixAction() {
      return this._quickFixAction || (this._quickFixAction = this._register(this.instantiationService.createInstance(sAa, this.marker))), this._quickFixAction;
    }
    showLightBulb() {
      this.setQuickFixes(!0);
    }
    async setQuickFixes(e) {
      let t;
      try {
        t = await this.getCodeActions(e);
      } catch (i) {
        if (Ia(i)) return;
        throw i;
      }
      if (this._store.isDisposed) return;
      const n = t ? this.toActions(t) : [];
      this.quickFixAction.quickFixes = n.filter(i => i.label !== aQn.FIX_IN_AGENT_TITLE), this.quickFixAction.autoFixable(!!t && t.hasAutoFix);
    }
    getCodeActions(e) {
      return this.codeActionsPromise !== null ? this.codeActionsPromise : this.getModel(e).then(t => t ? (this.codeActionsPromise || (this.codeActionsPromise = Vb(n => vV(Yye(this.languageFeaturesService.codeActionProvider, t, new _t(this.marker.range.startLineNumber, this.marker.range.startColumn, this.marker.range.endLineNumber, this.marker.range.endColumn), {
        type: 1,
        triggerAction: D4.ProblemsView,
        filter: {
          include: lv.QuickFix
        }
      }, n), this._store))), this.codeActionsPromise) : null);
    }
    toActions(e) {
      return e.validActions.map(t => uh({
        id: t.action.command ? t.action.command.id : t.action.title,
        label: t.action.title,
        run: async () => (await this.openFileAtMarker(this.marker), await this.instantiationService.invokeFunction(RIt, t, Xye.FromProblemsView))
      }));
    }
    openFileAtMarker(e) {
      const {
        resource: t,
        selection: n
      } = {
        resource: e.resource,
        selection: e.range
      };
      return this.editorService.openEditor({
        resource: t,
        options: {
          selection: n,
          preserveFocus: !0,
          pinned: !1,
          revealIfVisible: !0
        }
      }, f1).then(() => {});
    }
    getModel(e) {
      const t = this.modelService.getModel(this.marker.resource);
      return t ? Promise.resolve(t) : e ? (this.modelPromise || (this.modelPromise = Vb(n => new Promise(i => {
        this._register(this.modelService.onModelAdded(r => {
          xc(r.uri, this.marker.resource) && i(r);
        }));
      }))), this.modelPromise) : Promise.resolve(null);
    }
  };
aQn.FIX_IN_AGENT_TITLE = "Fix in Agent", aQn = re([C(1, yc), C(2, wt), C(3, hn), C(4, sl), C(5, Yr)], aQn);
var dAa = class extends Ee {
  constructor(e = !0, t = "tree", n, i) {
    super(), this.contextKeyService = n, this.instantiationService = i, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._onDidChangeViewMode = this._register(new be()), this.onDidChangeViewMode = this._onDidChangeViewMode.event, this.markersViewStates = new Map(), this.markersPerResource = new Map(), this.bulkUpdate = !1, this.hoveredMarker = null, this.hoverDelayer = new bg(300), this._multiline = !0, this._viewMode = "tree", this._multiline = e, this._viewMode = t, this.viewModeContextKey = qA.MarkersViewModeContextKey.bindTo(this.contextKeyService), this.viewModeContextKey.set(t);
  }
  add(e) {
    if (!this.markersViewStates.has(e.id)) {
      const t = this.instantiationService.createInstance(aQn, e),
        n = [t];
      t.multiline = this.multiline, t.onDidChange(() => {
        this.bulkUpdate || this._onDidChange.fire(e);
      }, this, n), this.markersViewStates.set(e.id, {
        viewModel: t,
        disposables: n
      });
      const i = this.markersPerResource.get(e.resource.toString()) || [];
      i.push(e), this.markersPerResource.set(e.resource.toString(), i);
    }
  }
  remove(e) {
    const t = this.markersPerResource.get(e.toString()) || [];
    for (const n of t) {
      const i = this.markersViewStates.get(n.id);
      i && Oo(i.disposables), this.markersViewStates.delete(n.id), this.hoveredMarker === n && (this.hoveredMarker = null);
    }
    this.markersPerResource.delete(e.toString());
  }
  getViewModel(e) {
    const t = this.markersViewStates.get(e.id);
    return t ? t.viewModel : null;
  }
  onMarkerMouseHover(e) {
    this.hoveredMarker = e, this.hoverDelayer.trigger(() => {
      if (this.hoveredMarker) {
        const t = this.getViewModel(this.hoveredMarker);
        t && t.showLightBulb();
      }
    });
  }
  onMarkerMouseLeave(e) {
    this.hoveredMarker === e && (this.hoveredMarker = null);
  }
  get multiline() {
    return this._multiline;
  }
  set multiline(e) {
    let t = !1;
    this._multiline !== e && (this._multiline = e, t = !0), this.bulkUpdate = !0, this.markersViewStates.forEach(({
      viewModel: n
    }) => {
      n.multiline !== e && (n.multiline = e, t = !0);
    }), this.bulkUpdate = !1, t && this._onDidChange.fire(void 0);
  }
  get viewMode() {
    return this._viewMode;
  }
  set viewMode(e) {
    this._viewMode !== e && (this._viewMode = e, this._onDidChangeViewMode.fire(e), this.viewModeContextKey.set(e));
  }
  dispose() {
    this.markersViewStates.forEach(({
      disposables: e
    }) => Oo(e)), this.markersViewStates.clear(), this.markersPerResource.clear(), super.dispose();
  }
};
dAa = re([C(2, Tn), C(3, wt)], dAa), ea(), qp();
function POm(e) {
  return ba.map(e.markers, t => {
    const n = ba.from(t.relatedInformation),
      i = ba.map(n, r => ({
        element: r
      }));
    return {
      element: t,
      children: i
    };
  });
}