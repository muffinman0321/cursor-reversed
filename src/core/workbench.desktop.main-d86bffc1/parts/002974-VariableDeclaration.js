var suk = 200,
  d1a = class extends Ee {
    constructor(e, t, n, i, r, s, o) {
      super(), this.container = e, this.resultService = t, this.activityService = n, this.crService = i, this.elementsWereAttached = !1, this.badgeDisposable = this._register(new on()), this.renderLoop = this._register(new sc(() => this.render(), suk)), this.elements = _u("div.result-summary", [_u("div@status"), _u("div@count"), _u("div@count"), _u("span"), _u("duration@duration"), _u("a@rerun")]), this.badgeType = r.getValue("testing.countBadge"), this._register(t.onResultsChanged(this.render, this)), this._register(r.onDidChangeConfiguration(c => {
        c.affectsConfiguration("testing.countBadge") && (this.badgeType = r.getValue("testing.countBadge"), this.render());
      })), this.countHover = this._register(o.setupManagedHover(dh("mouse"), this.elements.count, "")), this._register(new pm(this.elements.rerun, {
        actionViewItemProvider: (c, l) => ED(s, c, l)
      })).push(s.createInstance(iv, {
        ...new ZRm().desc,
        icon: m0a
      }, {
        ...new QRm().desc,
        icon: gxe
      }, {}, void 0, void 0), {
        icon: !0,
        label: !1
      }), this.render();
    }
    render() {
      const {
          results: e
        } = this.resultService,
        {
          count: t,
          root: n,
          status: i,
          duration: r,
          rerun: s
        } = this.elements;
      if (!e.length) {
        this.elementsWereAttached && (n.remove(), this.elementsWereAttached = !1), this.container.innerText = k(11097, null), this.badgeDisposable.clear();
        return;
      }
      const o = e.filter(c => !c.completedAt);
      let a;
      if (o.length) {
        i.className = Ft.asClassName(B5t), a = rMm(!0, o), this.renderLoop.schedule();
        const c = o[o.length - 1];
        r.textContent = GXn(Date.now() - c.startedAt), s.style.display = "none";
      } else {
        const c = e[0],
          l = Gbi(gna, u => c.counts[u] > 0 ? u : void 0);
        i.className = Ft.asClassName(tje.get(l ?? 0)), a = rMm(!1, [c]), r.textContent = c instanceof H4 ? GXn(c.completedAt - c.startedAt) : "", s.style.display = "block";
      }
      t.textContent = `${a.passed}/${a.totalWillBeRun}`, this.countHover.update(ruk(a)), this.renderActivityBadge(a), this.elementsWereAttached || (Hd(this.container), this.container.appendChild(n), this.elementsWereAttached = !0);
    }
    renderActivityBadge(e) {
      if (e && this.badgeType !== "off" && e[this.badgeType] !== 0) {
        if (this.lastBadge instanceof SQ && this.lastBadge.number === e[this.badgeType]) return;
        this.lastBadge = new SQ(e[this.badgeType], t => this.getLocalizedBadgeString(this.badgeType, t));
      } else if (this.crService.isEnabled()) {
        if (this.lastBadge instanceof Gyr && this.lastBadge.icon === _0a) return;
        this.lastBadge = new Gyr(_0a, () => k(11098, null));
      } else {
        if (!this.lastBadge) return;
        this.lastBadge = void 0;
      }
      this.badgeDisposable.value = this.lastBadge && this.activityService.showViewActivity("workbench.view.testing", {
        badge: this.lastBadge
      });
    }
    getLocalizedBadgeString(e, t) {
      switch (e) {
        case "passed":
          return k(11099, null, t);
        case "skipped":
          return k(11100, null, t);
        default:
          return k(11101, null, t);
      }
    }
  };
d1a = re([C(1, XF), C(2, MB), C(3, vxe), C(4, qt), C(5, wt), C(6, _a)], d1a);
var h1a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v, b) {
    super(), this.menuService = s, this.contextMenuService = o, this.testService = a, this.filterState = c, this.instantiationService = l, this.storageService = u, this.contextKeyService = h, this.testResults = p, this.peekOpener = g, this.testProfileService = f, this.crService = v, this.projection = this._register(new on()), this.revealTimeout = new on(), this.welcomeVisibilityEmitter = this._register(new be()), this.actionRunner = this._register(new cuk(() => this.tree.getSelection().filter(Pl))), this.hasPendingReveal = !1, this.onChangeWelcomeVisibility = this.welcomeVisibilityEmitter.event, this.welcomeExperience = 0, this._viewMode = yl.viewMode.bindTo(this.contextKeyService), this._viewSorting = yl.viewSorting.bindTo(this.contextKeyService), this.lastViewState = this._register(new RIe({
      key: "testing.treeState",
      scope: 1,
      target: 1
    }, this.storageService)), this.hasPendingReveal = !!c.reveal.get(), this.noTestForDocumentWidget = this._register(l.createInstance(m1a, e)), this._viewMode.set(this.storageService.get("testing.viewMode", 1, "true")), this._viewSorting.set(this.storageService.get("testing.viewSorting", 1, "location")), this.reevaluateWelcomeState(), this.filter = this.instantiationService.createInstance(p1a, a.collection), this.tree = l.createInstance(tlk, "Test Explorer List", e, new duk(), [l.createInstance(zin, this.actionRunner), l.createInstance(qin)], {
      identityProvider: l.createInstance(huk),
      hideTwistiesOfChildlessElements: !1,
      sorter: l.createInstance(auk, this),
      keyboardNavigationLabelProvider: l.createInstance(uuk),
      accessibilityProvider: l.createInstance(luk),
      filter: this.filter,
      findWidgetEnabled: !1
    });
    const y = this._register(new sc(() => {
      const D = this.tree.getOptimizedViewState(this.lastViewState.get({})),
        L = this.projection.value;
      L && (L.lastState = D);
    }, 3e3));
    this._register(this.tree.onDidChangeCollapseState(D => {
      D.node.element instanceof M9 && (D.node.collapsed || this.projection.value?.expandElement(D.node.element, D.deep ? 1 / 0 : 0), y.schedule());
    })), this._register(this.crService.onDidChange(D => {
      if (D) {
        const L = this.projection.value?.getElementByTestId(D);
        this.tree.resort(L?.parent && this.tree.hasElement(L.parent) ? L.parent : null, !1);
      }
    })), this._register(t(D => {
      D && this.ensureProjection();
    })), this._register(this.tree.onContextMenu(D => this.onContextMenu(D))), this._register(It.any(c.text.onDidChange, c.fuzzy.onDidChange, a.excluded.onTestExclusionsChanged)(() => {
      if (!c.text.value) return this.tree.refilter();
      const D = this.filter.lastIncludedTests = new Set();
      this.tree.refilter(), this.filter.lastIncludedTests = void 0;
      for (const L of D) this.tree.expandTo(L);
    })), this._register(this.tree.onDidOpen(D => {
      D.element instanceof M9 && (c.didSelectTestInExplorer(D.element.test.item.extId), !D.element.children.size && D.element.test.item.uri && (this.tryPeekError(D.element) || b.executeCommand("vscode.revealTest", D.element.test.item.extId, {
        openToSide: D.sideBySide,
        preserveFocus: !0
      })));
    })), this._register(this.tree), this._register(this.onChangeWelcomeVisibility(D => {
      this.noTestForDocumentWidget.setVisible(D === 2);
    })), this._register(Xp(this.tree.getHTMLElement(), "keydown", D => {
      D.equals(ve.Enter) ? this.handleExecuteKeypress(D) : lds.mightProducePrintableCharacter(D) && (c.text.value = D.browserEvent.key, c.focusInput());
    })), this._register(Kc(D => {
      this.revealById(c.reveal.read(D), void 0, !1);
    })), this._register(t(D => {
      D && c.focusInput();
    }));
    let w = b7(n, "testing.followRunningTest");
    this._register(n.onDidChangeConfiguration(D => {
      D.affectsConfiguration("testing.followRunningTest") && (w = b7(n, "testing.followRunningTest"));
    }));
    let E = b7(n, "testing.alwaysRevealTestOnStateChange");
    this._register(n.onDidChangeConfiguration(D => {
      D.affectsConfiguration("testing.alwaysRevealTestOnStateChange") && (E = b7(n, "testing.alwaysRevealTestOnStateChange"));
    })), this._register(p.onTestChanged(D => {
      w && D.reason === 1 && (this.tree.selectionSize > 1 || D.item.ownComputedState !== 2 && !(D.previousState === 1 && HAy(D.item.ownComputedState)) || this.revealById(D.item.item.extId, E, !1));
    })), this._register(p.onResultsChanged(() => {
      this.tree.resort(null);
    })), this._register(this.testProfileService.onDidChange(() => {
      this.tree.rerender();
    }));
    const x = Yp(this, i.onDidEditorsChange, () => new Set(r.groups.flatMap(D => D.editors).map(D => D.resource).filter(Pl))),
      A = Yp(this, i.onDidActiveEditorChange, () => i.activeEditor instanceof rI ? i.activeEditor.primary.resource : i.activeEditor?.resource),
      M = Yp(this.filterState.text.onDidChange, () => this.filterState.text);
    this._register(Kc(D => {
      M.read(D), this.filterState.isFilteringFor("@openedFiles") ? this.filter.filterToDocumentUri([...x.read(D)]) : this.filter.filterToDocumentUri([A.read(D)].filter(Pl)), (this.filterState.isFilteringFor("@doc") || this.filterState.isFilteringFor("@openedFiles")) && this.tree.refilter();
    })), this._register(this.storageService.onWillSaveState(({
      reason: D
    }) => {
      D === TY.SHUTDOWN && this.lastViewState.store(this.tree.getOptimizedViewState());
    }));
  }
  get viewMode() {
    return this._viewMode.get() ?? "true";
  }
  set viewMode(e) {
    e !== this._viewMode.get() && (this._viewMode.set(e), this.updatePreferredProjection(), this.storageService.store("testing.viewMode", e, 1, 1));
  }
  get viewSorting() {
    return this._viewSorting.get() ?? "status";
  }
  set viewSorting(e) {
    e !== this._viewSorting.get() && (this._viewSorting.set(e), this.tree.resort(null), this.storageService.store("testing.viewSorting", e, 1, 1));
  }
  layout(e, t) {
    this.tree.layout(e, t);
  }
  revealById(e, t = !0, n = !0) {
    if (!e) {
      this.hasPendingReveal = !1;
      return;
    }
    const i = this.ensureProjection();
    let r = 0;
    const s = [...RS.fromString(e).idsFromRoot()];
    for (let o = s.length - 1; o >= r; o--) {
      const a = i.getElementByTestId(s[o].toString());
      if (!a || !this.tree.hasElement(a)) continue;
      if (o < s.length - 1 && t) {
        this.tree.expand(a), r = o + 1, o = s.length - 1;
        continue;
      }
      let c = a;
      for (let l = a; l instanceof M9; l = l.parent) {
        if (l.test && this.testService.excluded.contains(l.test)) {
          this.filterState.toggleFilteringFor("@hidden", !0);
          break;
        }
        !t && this.tree.hasElement(l) && this.tree.isCollapsed(l) && (c = l);
      }
      this.filterState.reveal.set(void 0, void 0), this.hasPendingReveal = !1, n && this.tree.domFocus(), this.tree.getRelativeTop(c) === null && this.tree.reveal(c, .5), this.revealTimeout.value = nl(() => {
        this.tree.setFocus([c]), this.tree.setSelection([c]);
      }, 1);
      return;
    }
    this.hasPendingReveal = !0;
  }
  async collapseAll() {
    this.tree.collapseAll();
  }
  tryPeekError(e) {
    const t = e.test && this.testResults.getStateById(e.test.item.extId);
    return t && t[1].tasks.some(n => GJt(n.state)) ? this.peekOpener.tryPeekFirstError(t[0], t[1], {
      preserveFocus: !0
    }) : !1;
  }
  onContextMenu(e) {
    const t = e.element;
    if (!(t instanceof M9)) return;
    const {
      actions: n
    } = oMm(this.contextKeyService, this.menuService, this.testService, this.crService, this.testProfileService, t);
    this.contextMenuService.showContextMenu({
      getAnchor: () => e.anchor,
      getActions: () => n.secondary,
      getActionsContext: () => t,
      actionRunner: this.actionRunner
    });
  }
  handleExecuteKeypress(e) {
    const t = this.tree.getFocus(),
      n = this.tree.getSelection();
    let i;
    t.length === 1 && n.includes(t[0]) ? (e.browserEvent?.preventDefault(), i = n) : i = t;
    const r = i.filter(s => s instanceof M9);
    r.length && this.testService.runTests({
      group: 2,
      tests: r.map(s => s.test)
    });
  }
  reevaluateWelcomeState() {
    const t = this.testService.collection.busyProviders === 0 && eRy(this.testService.collection) ? this.filterState.isFilteringFor("@doc") ? 2 : 1 : 0;
    t !== this.welcomeExperience && (this.welcomeExperience = t, this.welcomeVisibilityEmitter.fire(t));
  }
  ensureProjection() {
    return this.projection.value ?? this.updatePreferredProjection();
  }
  updatePreferredProjection() {
    this.projection.clear();
    const e = this.lastViewState.get({});
    this._viewMode.get() === "list" ? this.projection.value = this.instantiationService.createInstance(X0a, e) : this.projection.value = this.instantiationService.createInstance(Z0a, e);
    const t = this._register(new sc(() => this.applyProjectionChanges(), 200));
    return this.projection.value.onUpdate(() => {
      t.isScheduled() || t.schedule();
    }), this.applyProjectionChanges(), this.projection.value;
  }
  applyProjectionChanges() {
    this.reevaluateWelcomeState(), this.projection.value?.applyTo(this.tree), this.tree.refilter(), this.hasPendingReveal && this.revealById(this.filterState.reveal.get());
  }
  getSelectedTests() {
    return this.tree.getSelection();
  }
};
h1a = re([C(2, qt), C(3, hn), C(4, ys), C(5, hu), C(6, Jo), C(7, LS), C(8, Tct), C(9, wt), C(10, _n), C(11, Tn), C(12, XF), C(13, yFe), C(14, J2), C(15, vxe), C(16, Wn)], h1a);
var ouk = (e, t, n, i) => {
    const r = [i ? [i] : e.rootIds];
    for (; r.length;) for (const s of r.pop()) {
      const o = e.getNodeById(s);
      if (o && !(!o.item.uri || !t.extUri.isEqualOrParent(n, o.item.uri))) {
        if (o.item.range || o.expand === 1) return !0;
        r.push(o.children);
      }
    }
    return !1;
  },
  p1a = class {
    constructor(e, t, n, i) {
      this.collection = e, this.state = t, this.testService = n, this.uriIdentityService = i, this.documentUris = [];
    }
    filter(e) {
      if (e instanceof Ame) return bR.Visible;
      if (e.test && !this.state.isFilteringFor("@hidden") && this.testService.excluded.contains(e.test)) return bR.Hidden;
      switch (Math.min(this.testFilterText(e), this.testLocation(e), this.testState(e), this.testTags(e))) {
        case 0:
          return bR.Hidden;
        case 2:
          return this.lastIncludedTests?.add(e), bR.Visible;
        default:
          return bR.Recurse;
      }
    }
    filterToDocumentUri(e) {
      this.documentUris = [...e];
    }
    testTags(e) {
      return !this.state.includeTags.size && !this.state.excludeTags.size || (!this.state.includeTags.size || e.test.item.tags.some(t => this.state.includeTags.has(t))) && e.test.item.tags.every(t => !this.state.excludeTags.has(t)) ? 2 : 1;
    }
    testState(e) {
      return this.state.isFilteringFor("@failed") ? GJt(e.state) ? 2 : 1 : this.state.isFilteringFor("@executed") ? e.state !== 0 ? 2 : 1 : 2;
    }
    testLocation(e) {
      return this.documentUris.length === 0 || !this.state.isFilteringFor("@doc") && !this.state.isFilteringFor("@openedFiles") || !(e instanceof M9) || this.documentUris.some(t => ouk(this.collection, this.uriIdentityService, t, e.test.item.extId)) ? 2 : 1;
    }
    testFilterText(e) {
      if (this.state.globList.length === 0) return 2;
      const t = this.state.fuzzy.value;
      for (let n = e; n; n = n.parent) {
        let i = this.state.globList[0].include === !1 ? 2 : 1;
        const r = n.test.item.label.toLowerCase();
        for (const {
          include: s,
          text: o
        } of this.state.globList) (t ? Xvn(r, o) : r.includes(o)) && (i = s ? 2 : 0);
        if (i !== 1) return i;
      }
      return 1;
    }
  };
p1a = re([C(1, Tct), C(2, LS), C(3, xa)], p1a);
var auk = class {
    constructor(e) {
      this.viewModel = e;
    }
    compare(e, t) {
      if (e instanceof Ame || t instanceof Ame) return (e instanceof Ame ? -1 : 0) + (t instanceof Ame ? 1 : 0);
      const n = (t.duration || 0) - (e.duration || 0);
      if (this.viewModel.viewSorting === "duration" && n !== 0) return n;
      const i = pna(e.state, t.state);
      if (this.viewModel.viewSorting === "status" && i !== 0) return i;
      let r = !1;
      if (e instanceof M9 && t instanceof M9 && e.test.item.uri && t.test.item.uri && e.test.item.uri.toString() === t.test.item.uri.toString() && e.test.item.range && t.test.item.range) {
        r = !0;
        const a = e.test.item.range.startLineNumber - t.test.item.range.startLineNumber;
        if (a !== 0) return a;
      }
      const s = e.test.item.sortText,
        o = t.test.item.sortText;
      return r && !s && !o ? 0 : (s || e.test.item.label).localeCompare(o || t.test.item.label);
    }
  },
  m1a = class extends Ee {
    constructor(e, t) {
      super();
      const n = this.el = Ze(e, ze(".testing-no-test-placeholder")),
        i = Ze(n, ze("p"));
      i.innerText = k(11102, null);
      const r = k(11103, null),
        s = this._register(new Kx(n, {
          title: r,
          ...RI
        }));
      s.label = r, this._register(s.onDidClick(() => t.toggleFilteringFor("@doc", !1)));
    }
    setVisible(e) {
      this.el.classList.toggle("visible", e);
    }
  };
m1a = re([C(1, Tct)], m1a);
var cuk = class extends fA {
    constructor(e) {
      super(), this.getSelectedTests = e;
    }
    async runAction(e, t) {
      if (!(e instanceof iv)) return super.runAction(e, t);
      const n = this.getSelectedTests(),
        s = (n.some(o => o === t) ? n : [t]).filter(o => o instanceof M9);
      await e.run(...s);
    }
  },
  sMm = e => {
    let t = dRm(e.description || e.test.item.label, e.state);
    return e instanceof M9 && (e.duration !== void 0 && (t = k(11104, null, t, GXn(e.duration))), e.retired && (t = k(11105, null, t))), t;
  },
  luk = class {
    getWidgetAriaLabel() {
      return k(11106, null);
    }
    getAriaLabel(e) {
      return e instanceof Ame ? e.description : sMm(e);
    }
  },
  uuk = class {
    getKeyboardNavigationLabel(e) {
      return e instanceof Ame ? e.message : e.test.item.label;
    }
  },
  duk = class {
    getHeight(e) {
      return e instanceof Ame ? 27 : 22;
    }
    getTemplateId(e) {
      return e instanceof Ame ? qin.ID : zin.ID;
    }
  },
  huk = class {
    getId(e) {
      return e.treeId;
    }
  },
  qin = class {
    constructor(e, t) {
      this.hoverService = e, this.renderer = t.createInstance(b2, {});
    }
    get templateId() {
      return qin.ID;
    }
    renderTemplate(e) {
      return {
        label: Ze(e, ze(".error")),
        disposable: new We()
      };
    }
    renderElement({
      element: e
    }, t, n) {
      if (Hd(n.label), typeof e.message == "string") n.label.innerText = e.message;else {
        const i = this.renderer.render(e.message, {
          inline: !0
        });
        n.label.appendChild(i.element);
      }
      n.disposable.add(this.hoverService.setupManagedHover(dh("mouse"), n.label, e.description));
    }
    disposeTemplate(e) {
      e.disposable.dispose();
    }
  };
qin.ID = "error", qin = re([C(0, _a), C(1, wt)], qin);
var zin = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.actionRunner = e, this.menuService = t, this.testService = n, this.profiles = i, this.contextKeyService = r, this.instantiationService = s, this.crService = o, this.hoverService = a, this.templateId = zin.ID;
  }
  renderTemplate(e) {
    e.classList.add("testing-stdtree-container");
    const t = Ze(e, ze(".computed-state")),
      n = Ze(e, ze(".label")),
      i = new We();
    Ze(e, ze(Ft.asCSSSelector(ick)));
    const r = i.add(new pm(e, {
      actionRunner: this.actionRunner,
      actionViewItemProvider: (o, a) => o instanceof iv ? this.instantiationService.createInstance(V3, o, {
        hoverDelegate: a.hoverDelegate
      }) : void 0
    }));
    i.add(this.profiles.onDidChange(() => {
      s.current && this.fillActionBar(s.current, s);
    })), i.add(this.crService.onDidChange(o => {
      const a = s.current?.test.item.extId;
      a && (!o || o === a || RS.isChild(a, o)) && this.fillActionBar(s.current, s);
    }));
    const s = {
      wrapper: e,
      label: n,
      actionBar: r,
      icon: t,
      elementDisposable: new We(),
      templateDisposable: i
    };
    return s;
  }
  disposeTemplate(e) {
    e.templateDisposable.clear();
  }
  disposeElement(e, t, n) {
    n.elementDisposable.clear();
  }
  fillActionBar(e, t) {
    const {
        actions: n,
        contextOverlay: i
      } = oMm(this.contextKeyService, this.menuService, this.testService, this.crService, this.profiles, e),
      r = !!i.getContextKeyValue(yl.isContinuousModeOn.key),
      s = !r && this.crService.isEnabledForAChildOf(e.test.item.extId);
    t.actionBar.domNode.classList.toggle("testing-is-continuous-run", r || s), t.actionBar.clear(), t.actionBar.context = e, t.actionBar.push(n.primary, {
      icon: !0,
      label: !1
    });
  }
  renderElement(e, t, n) {
    n.elementDisposable.clear(), n.current = e.element, n.elementDisposable.add(e.element.onChange(() => this._renderElement(e, n))), this._renderElement(e, n);
  }
  _renderElement(e, t) {
    this.fillActionBar(e.element, t);
    const n = this.testService.excluded.contains(e.element.test);
    t.wrapper.classList.toggle("test-is-hidden", n);
    const i = tje.get(e.element.test.expand === 2 || e.element.test.item.busy ? 2 : e.element.state);
    t.icon.className = "computed-state " + (i ? Ft.asClassName(i) : ""), e.element.retired && (t.icon.className += " retired"), t.elementDisposable.add(this.hoverService.setupManagedHover(dh("mouse"), t.label, sMm(e.element))), e.element.test.item.label.trim() ? Cp(t.label, ...bS(e.element.test.item.label)) : t.label.textContent = "\xA0";
    let r = e.element.description;
    e.element.duration !== void 0 && (r = r ? `${r}: ${GXn(e.element.duration)}` : GXn(e.element.duration)), r && Ze(t.label, ze("span.test-label-description", {}, r));
  }
};
zin.ID = "testItem", zin = re([C(1, hu), C(2, LS), C(3, J2), C(4, Tn), C(5, wt), C(6, vxe), C(7, _a)], zin);
var GXn = e => e < 10 ? `${e.toFixed(1)}ms` : e < 1e3 ? `${e.toFixed(0)}ms` : `${(e / 1e3).toFixed(1)}s`,
  oMm = (e, t, n, i, r, s) => {
    const o = s instanceof M9 ? s.test : void 0,
      a = I0a(o, o ? r.capabilitiesForTest(o.item) : 0);
    if (a.push(["view", "workbench.view.testing"]), o) {
      const h = n.getTestController(o.controllerId),
        p = !!h && r.getControllerProfiles(h.id).some(g => g.supportsContinuousRun && SWe(g, o));
      a.push([yl.canRefreshTests.key, h && !!(h.capabilities.get() & 2) && RS.isRoot(o.item.extId)], [yl.testItemIsHidden.key, n.excluded.contains(o)], [yl.isContinuousModeOn.key, p && i.isSpecificallyEnabledFor(o.item.extId)], [yl.isParentRunningContinuously.key, p && i.isEnabledForAParentOf(o.item.extId)], [yl.supportsContinuousRun.key, p], [yl.testResultOutdated.key, s.retired], [yl.testResultState.key, j3p[s.state]]);
    }
    const c = e.createOverlay(a),
      l = t.getMenuActions(Le.TestItem, c, {
        shouldForwardArgs: !0
      });
    return {
      actions: dN(l, "inline"),
      contextOverlay: c
    };
  };
yx((e, t) => {
  if (e.type === "dark") {
    const n = e.getColor(pd);
    if (n) {
      const i = new Ri(new Gs(n.rgba.r, n.rgba.g, n.rgba.b, .65));
      t.addRule(`.test-explorer .test-explorer-messages { color: ${i}; }`);
    }
  }
}), I(), ut(), Sn(), ka(), nt(), Vn(), us(), di(), bd(), mc(), ep(), Xn();
var g1a = class extends s7 {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super("workbench.view.extension.test", {
      mergeViewWithContainerWhenSingleView: !0
    }, t, s, e, n, o, i, r, a, c, l);
  }
  create(e) {
    super.create(e), e.classList.add("testing-view-pane");
  }
  getOptimalWidth() {
    return 400;
  }
  getTitle() {
    return k(11123, null);
  }
};
g1a = re([C(0, Vc), C(1, wt), C(2, Jo), C(3, Gr), C(4, _n), C(5, qt), C(6, Ua), C(7, ei), C(8, ah), C(9, Gn)], g1a), I(), br(), Lr(), Ct(), Ag(), we(), Ya(), Ir(), ut(), Sn(), dn(), nt(), tr(), b$(), Vn(), ul(), OC(), I(), Ct(), Ag(), l2(), lc();
var puk = class extends z9b {
  constructor(e, t) {
    super(e), this.expandActual = t, this.testsByUrl = new $c(), this.busyProvidersChangeEmitter = new be(), this.expandPromises = new WeakMap(), this.onBusyProvidersChange = this.busyProvidersChangeEmitter.event, this.changeCollector = {
      add: n => {
        if (!n.item.uri) return;
        const i = this.testsByUrl.get(n.item.uri);
        i ? i.add(n) : this.testsByUrl.set(n.item.uri, new Set([n]));
      },
      remove: n => {
        if (!n.item.uri) return;
        const i = this.testsByUrl.get(n.item.uri);
        i && (i.delete(n), i.size === 0 && this.testsByUrl.delete(n.item.uri));
      }
    };
  }
  get busyProviders() {
    return this.busyControllerCount;
  }
  get rootItems() {
    return this.roots;
  }
  get all() {
    return this.getIterator();
  }
  get rootIds() {
    return ba.map(this.roots.values(), e => e.item.extId);
  }
  expand(e, t) {
    const n = this.items.get(e);
    if (!n) return Promise.resolve();
    const i = this.expandPromises.get(n);
    if (i && i.pendingLvl >= t) return i.prom;
    const r = this.expandActual(n.item.extId, t),
      s = {
        doneLvl: i ? i.doneLvl : -1,
        pendingLvl: t,
        prom: r
      };
    return this.expandPromises.set(n, s), r.then(() => {
      s.doneLvl = t;
    });
  }
  getNodeById(e) {
    return this.items.get(e);
  }
  getNodeByUrl(e) {
    return this.testsByUrl.get(e) || ba.empty();
  }
  getReviverDiff() {
    const e = [{
        op: 4,
        amount: this.pendingRootCount
      }],
      t = [this.rootIds];
    for (; t.length;) for (const n of t.pop()) {
      const i = this.items.get(n);
      e.push({
        op: 0,
        item: {
          controllerId: i.controllerId,
          expand: i.expand,
          item: i.item
        }
      }), t.push(i.children);
    }
    return e;
  }
  apply(e) {
    const t = this.busyControllerCount;
    super.apply(e), t !== this.busyControllerCount && this.busyProvidersChangeEmitter.fire(this.busyControllerCount);
  }
  clear() {
    const e = [];
    for (const t of this.roots) e.push({
      op: 3,
      itemId: t.item.extId
    });
    return this.roots.clear(), this.items.clear(), e;
  }
  createItem(e) {
    return {
      ...e,
      children: new Set()
    };
  }
  createChangeCollector() {
    return this.changeCollector;
  }
  *getIterator() {
    const e = new hA();
    for (e.push(this.rootIds); e.size > 0;) for (const t of e.pop()) {
      const n = this.getNodeById(t);
      yield n, e.push(n.children);
    }
  }
};
I(), Ag(), we(), Vn();
var f1a = class extends Ee {
  constructor(e) {
    super(), this.storageService = e, this.excluded = this._register(pMt.stored(new RIe({
      key: "excludedTestItems",
      scope: 1,
      target: 1,
      serialization: {
        deserialize: t => new Set(JSON.parse(t)),
        serialize: t => JSON.stringify([...t])
      }
    }, this.storageService), new Set())), this.onTestExclusionsChanged = this.excluded.onDidChange;
  }
  get hasAny() {
    return this.excluded.value.size > 0;
  }
  get all() {
    return this.excluded.value;
  }
  toggle(e, t) {
    t !== !0 && this.excluded.value.has(e.item.extId) ? this.excluded.value = new Set(ba.filter(this.excluded.value, n => n !== e.item.extId)) : t !== !1 && !this.excluded.value.has(e.item.extId) && (this.excluded.value = new Set([...this.excluded.value, e.item.extId]));
  }
  contains(e) {
    return this.excluded.value.has(e.item.extId);
  }
  clear() {
    this.excluded.value = new Set();
  }
};
f1a = re([C(0, _n)], f1a), $i();
var v1a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l) {
    super(), this.uriIdentityService = n, this.storage = i, this.editorService = r, this.testProfiles = s, this.notificationService = o, this.configurationService = a, this.testResults = c, this.workspaceTrustRequestService = l, this.testControllers = Qo("testControllers", new Map()), this.testExtHosts = new Set(), this.cancelExtensionTestRunEmitter = this._register(new be()), this.willProcessDiffEmitter = this._register(new be()), this.didProcessDiffEmitter = this._register(new be()), this.testRefreshCancellations = new Set(), this.uiRunningTests = new Map(), this.onWillProcessDiff = this.willProcessDiffEmitter.event, this.onDidProcessDiff = this.didProcessDiffEmitter.event, this.onDidCancelTestRun = this.cancelExtensionTestRunEmitter.event, this.collection = new puk(this.uriIdentityService, this.expandTest.bind(this)), this.showInlineOutput = this._register(pMt.stored(new RIe({
      key: "inlineTestOutputVisible",
      scope: 1,
      target: 0
    }, this.storage), !0)), this.excluded = t.createInstance(f1a), this.isRefreshingTests = yl.isRefreshingTests.bindTo(e), this.activeEditorHasTests = yl.activeEditorHasTests.bindTo(e), this._register(_$(yl.providerCount, e, h => this.testControllers.read(h).size));
    const u = (h, p) => this._register(_$(h, e, g => ba.some(this.testControllers.read(g).values(), f => !!(f.capabilities.read(g) & p))));
    u(yl.canRefreshTests, 2), u(yl.canGoToRelatedCode, 4), u(yl.canGoToRelatedTest, 8), this._register(r.onDidActiveEditorChange(() => this.updateEditorContextKeys()));
  }
  async expandTest(e, t) {
    await this.testControllers.get().get(RS.fromString(e).controllerId)?.expandTest(e, t);
  }
  cancelTestRun(e, t) {
    if (this.cancelExtensionTestRunEmitter.fire({
      runId: e,
      taskId: t
    }), e === void 0) for (const n of this.uiRunningTests.values()) n.cancel();else t || this.uiRunningTests.get(e)?.cancel();
  }
  async runTests(e, t = ur.None) {
    const n = [];
    for (const r of e.tests) {
      const s = n.find(a => SWe(a.profile, r));
      if (s) {
        s.tests.push(r);
        continue;
      }
      const o = this.testProfiles.getDefaultProfileForTest(e.group, r);
      o && n.push({
        profile: o,
        tests: [r]
      });
    }
    const i = {
      targets: n.map(({
        profile: r,
        tests: s
      }) => ({
        profileId: r.profileId,
        controllerId: s[0].controllerId,
        testIds: s.map(o => o.item.extId)
      })),
      group: e.group,
      exclude: e.exclude?.map(r => r.item.extId),
      continuous: e.continuous
    };
    if (i.targets.length === 0) for (const r of $re(e.tests, (s, o) => s.controllerId === o.controllerId ? 0 : 1)) {
      const s = this.testProfiles.getControllerProfiles(r[0].controllerId),
        o = r.map(a => ({
          profile: s.find(c => c.group === e.group && SWe(c, a)),
          test: a
        }));
      for (const a of $re(o, (c, l) => c.profile === l.profile ? 0 : 1)) {
        const c = a[0].profile;
        c && i.targets.push({
          testIds: a.map(l => l.test.item.extId),
          profileId: c.profileId,
          controllerId: c.controllerId
        });
      }
    }
    return this.runResolvedTests(i, t);
  }
  async startContinuousRun(e, t) {
    if (e.exclude || (e.exclude = [...this.excluded.all]), !(await this.workspaceTrustRequestService.requestWorkspaceTrust({
      message: k(11259, null)
    }))) return;
    const r = $re(e.targets, (s, o) => s.controllerId.localeCompare(o.controllerId)).map(s => this.getTestController(s[0].controllerId)?.startContinuousRun(s.map(o => ({
      excludeExtIds: e.exclude.filter(a => !o.testIds.includes(a)),
      profileId: o.profileId,
      controllerId: o.controllerId,
      testIds: o.testIds
    })), t).then(o => {
      const a = o.map(c => c.error).filter(Pl);
      a.length && this.notificationService.error(k(11260, null, a.join(" ")));
    }));
    await Promise.all(r);
  }
  async runResolvedTests(e, t = ur.None) {
    e.exclude || (e.exclude = [...this.excluded.all]);
    const n = this.testResults.createLiveResult(e);
    if (!(await this.workspaceTrustRequestService.requestWorkspaceTrust({
      message: k(11261, null)
    }))) return n.markComplete(), n;
    try {
      const r = new So(t);
      this.uiRunningTests.set(n.id, r);
      const o = $re(e.targets, (a, c) => a.controllerId.localeCompare(c.controllerId)).map(a => this.getTestController(a[0].controllerId)?.runTests(a.map(c => ({
        runId: n.id,
        excludeExtIds: e.exclude.filter(l => !c.testIds.includes(l)),
        profileId: c.profileId,
        controllerId: c.controllerId,
        testIds: c.testIds
      })), r.token).then(c => {
        const l = c.map(u => u.error).filter(Pl);
        l.length && this.notificationService.error(k(11262, null, l.join(" ")));
      }));
      return await this.saveAllBeforeTest(e), await Promise.all(o), n;
    } finally {
      this.uiRunningTests.delete(n.id), n.markComplete();
    }
  }
  async provideTestFollowups(e, t) {
    const n = await Promise.all([...this.testExtHosts].map(async r => ({
        ctrl: r,
        followups: await r.provideTestFollowups(e, t)
      }))),
      i = {
        followups: n.flatMap(({
          ctrl: r,
          followups: s
        }) => s.map(o => ({
          message: o.title,
          execute: () => r.executeTestFollowup(o.id)
        }))),
        dispose: () => {
          for (const {
            ctrl: r,
            followups: s
          } of n) r.disposeTestFollowups(s.map(o => o.id));
        }
      };
    return t.isCancellationRequested && i.dispose(), i;
  }
  publishDiff(e, t) {
    this.willProcessDiffEmitter.fire(t), this.collection.apply(t), this.updateEditorContextKeys(), this.didProcessDiffEmitter.fire(t);
  }
  getTestController(e) {
    return this.testControllers.get().get(e);
  }
  async syncTests() {
    const e = new So();
    try {
      await Promise.all([...this.testControllers.get().values()].map(t => t.syncTests(e.token)));
    } finally {
      e.dispose(!0);
    }
  }
  async refreshTests(e) {
    const t = new So();
    this.testRefreshCancellations.add(t), this.isRefreshingTests.set(!0);
    try {
      e ? await this.getTestController(e)?.refreshTests(t.token) : await Promise.all([...this.testControllers.get().values()].map(n => n.refreshTests(t.token)));
    } finally {
      this.testRefreshCancellations.delete(t), this.isRefreshingTests.set(this.testRefreshCancellations.size > 0), t.dispose(!0);
    }
  }
  cancelRefreshTests() {
    for (const e of this.testRefreshCancellations) e.cancel();
    this.testRefreshCancellations.clear(), this.isRefreshingTests.set(!1);
  }
  registerExtHost(e) {
    return this.testExtHosts.add(e), en(() => this.testExtHosts.delete(e));
  }
  async getTestsRelatedToCode(e, t, n = ur.None) {
    return (await Promise.all([...this.testExtHosts.values()].map(r => r.getTestsRelatedToCode(e, t, n)))).flatMap(r => r.map(s => this.collection.getNodeById(s))).filter(Pl);
  }
  registerTestController(e, t) {
    return this.testControllers.set(new Map(this.testControllers.get()).set(e, t), void 0), en(() => {
      const n = [];
      for (const r of this.collection.rootItems) r.controllerId === e && n.push({
        op: 3,
        itemId: r.item.extId
      });
      this.publishDiff(e, n);
      const i = new Map(this.testControllers.get());
      i.delete(e), this.testControllers.set(i, void 0);
    });
  }
  async getCodeRelatedToTest(e, t = ur.None) {
    return (await this.testControllers.get().get(e.controllerId)?.getRelatedCode(e.item.extId, t)) || [];
  }
  updateEditorContextKeys() {
    const e = this.editorService.activeEditor?.resource;
    e ? this.activeEditorHasTests.set(!ba.isEmpty(this.collection.getNodeByUrl(e))) : this.activeEditorHasTests.set(!1);
  }
  async saveAllBeforeTest(e, t = this.configurationService, n = this.editorService) {
    if (e.preserveFocus === !0) return;
    b7(this.configurationService, "testing.saveBeforeTest") && (await n.saveAll());
  }
};
v1a = re([C(0, Tn), C(1, wt), C(2, xa), C(3, _n), C(4, hn), C(5, J2), C(6, pi), C(7, qt), C(8, XF), C(9, cz)], v1a), I(), Fo(), we(), Ls(), El(), Gl(), jl(), ut();