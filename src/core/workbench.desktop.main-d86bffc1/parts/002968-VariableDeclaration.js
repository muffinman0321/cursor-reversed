var S0a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.editor = e, this.configurationService = t, this.contextMenuService = n, this.testService = i, this.keybindingService = r, this.commandService = s, this.coverage = o, this.registered = !1, this.isRunning = !1, this.showStore = this._register(new We()), this._domNode = _u("div.coverage-summary-widget", [_u("div", [_u("span.bars@bars"), _u("span.toolbar@toolbar")])]), this.bars = this._register(a.createInstance(Lin, {
      compact: !1,
      overall: !1,
      container: this._domNode.bars
    })), this.actionBar = this._register(a.createInstance(pm, this._domNode.toolbar, {
      orientation: p1.HORIZONTAL,
      actionViewItemProvider: (c, l) => {
        const u = new pck(void 0, c, l);
        return c instanceof NXn && (u.themeIcon = c.icon), u;
      }
    })), this._register(Kc(c => {
      o.showInline.read(c), this.setActions();
    })), this._register(Xp(this._domNode.root, On.CONTEXT_MENU, c => {
      this.contextMenuService.showContextMenu({
        menuId: Le.StickyScrollContext,
        getAnchor: () => c
      });
    }));
  }
  getId() {
    return "coverage-summary-widget";
  }
  getDomNode() {
    return this._domNode.root;
  }
  getPosition() {
    return {
      preference: 2,
      stackOridinal: 9
    };
  }
  clearCoverage() {
    this.current = void 0, this.bars.setCoverageInfo(void 0), this.hide();
  }
  setCoverage(e, t) {
    this.current = {
      coverage: e,
      testId: t
    }, this.bars.setCoverageInfo(e), e ? (this.setActions(), this.show()) : this.hide();
  }
  setActions() {
    this.actionBar.clear();
    const e = this.current;
    if (!e) return;
    const t = new NXn("toggleInline", this.coverage.showInline.get() ? k(10925, null) : k(10926, null), b0a, void 0, () => this.coverage.showInline.set(!this.coverage.showInline.get(), void 0)),
      n = this.keybindingService.lookupKeybinding(iRm);
    if (n && (t.tooltip = `${uck} (${n.getLabel()})`), this.actionBar.push(t), e.testId) {
      const i = e.coverage.fromResult.getTestById(e.testId.toString());
      Uvn(!!i, "got coverage for an unreported test"), this.actionBar.push(new NXn("perTestFilter", uMt.showingFilterFor(i.label), g0a, void 0, () => this.commandService.executeCommand("testing.coverageFilterToTestInEditor", this.current, this.editor)));
    } else e.coverage.perTestData?.size && this.actionBar.push(new NXn("perTestFilter", k(10927, null, e.coverage.perTestData.size), g0a, void 0, () => this.commandService.executeCommand("testing.coverageFilterToTestInEditor", this.current, this.editor)));
    this.actionBar.push(new NXn("rerun", k(10928, null), m0a, !this.isRunning, () => this.rerunTest()));
  }
  show() {
    if (this.registered) return;
    this.registered = !0;
    let e;
    const t = this.showStore;
    this.editor.addOverlayWidget(this), this.editor.changeViewZones(n => {
      e = n.addZone({
        afterLineNumber: 0,
        afterColumn: 0,
        domNode: document.createElement("div"),
        heightInPx: 30,
        ordinal: -1
      });
    }), t.add(en(() => {
      this.registered = !1, this.editor.removeOverlayWidget(this), this.editor.changeViewZones(n => {
        n.removeZone(e);
      });
    })), t.add(this.configurationService.onDidChangeConfiguration(n => {
      this.current && (n.affectsConfiguration("testing.coverageBarThresholds") || n.affectsConfiguration("testing.displayedCoveragePercent")) && this.setCoverage(this.current.coverage, this.current.testId);
    }));
  }
  rerunTest() {
    const e = this.current;
    e && (this.isRunning = !0, this.setActions(), this.testService.runResolvedTests(e.coverage.fromResult.request).finally(() => {
      this.isRunning = !1, this.setActions();
    }));
  }
  hide() {
    this.showStore.clear();
  }
};
S0a = re([C(1, qt), C(2, Jo), C(3, LS), C(4, Yr), C(5, Wn), C(6, eke), C(7, wt)], S0a), Ye(class extends vt {
  constructor() {
    super({
      id: iRm,
      title: De(10930, "Toggle Inline Coverage"),
      category: Kn.Test,
      keybinding: {
        weight: 200,
        primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | Me.Shift | ve.KeyI)
      },
      toggled: {
        condition: yl.inlineCoverageEnabled,
        title: k(10929, null)
      },
      icon: b0a,
      menu: [{
        id: Le.CommandPalette,
        when: yl.isTestCoverageOpen
      }, {
        id: Le.EditorTitle,
        when: he.and(yl.isTestCoverageOpen, yl.coverageToolbarEnabled.notEqualsTo(!0)),
        group: "navigation"
      }]
    });
  }
  run(t) {
    const n = t.get(eke);
    n.showInline.set(!n.showInline.get(), void 0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "testing.coverageToggleToolbar",
      title: De(10931, "Test Coverage Toolbar"),
      metadata: {
        description: De(10932, "Toggle the sticky coverage bar in the editor.")
      },
      category: Kn.Test,
      toggled: {
        condition: yl.coverageToolbarEnabled
      },
      menu: [{
        id: Le.CommandPalette,
        when: yl.isTestCoverageOpen
      }, {
        id: Le.StickyScrollContext,
        when: yl.isTestCoverageOpen
      }, {
        id: Le.EditorTitle,
        when: yl.isTestCoverageOpen,
        group: "coverage@1"
      }]
    });
  }
  run(t) {
    const n = t.get(qt),
      i = b7(n, "testing.coverageToolbarEnabled");
    n.updateValue("testing.coverageToolbarEnabled", !i);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "testing.coverageFilterToTestInEditor",
      title: De(10933, "Filter Coverage to Test"),
      category: Kn.Test,
      icon: Oe.filter,
      toggled: {
        icon: Oe.filterFilled,
        condition: yl.isCoverageFilteredToTest
      },
      menu: [{
        id: Le.EditorTitle,
        when: he.and(yl.isTestCoverageOpen, yl.coverageToolbarEnabled.notEqualsTo(!0), yl.hasPerTestCoverage, Uv.isEqualTo(MEt)),
        group: "navigation"
      }]
    });
  }
  run(t, n, i) {
    const r = t.get(eke),
      s = t.get(Vs),
      o = Wp(i) ? i : t.get(ic).getActiveCodeEditor();
    let a;
    if (n instanceof HGn) a = n;else if (xyi(n)) a = r.selected.get()?.getUri(Ae.from(n));else {
      const v = o?.getModel()?.uri;
      a = v && r.selected.get()?.getUri(v);
    }
    if (!a || !a.perTestData?.size) return;
    const c = [...a.perTestData].map(RS.fromString),
      l = RS.getLengthOfCommonPrefix(c.length, v => c[v]),
      u = a.fromResult,
      h = r.filterToTest.get(),
      p = [{
        label: uMt.allTests,
        testId: void 0
      }, {
        type: "separator"
      }, ...c.map(v => ({
        label: HAm(u, v, l),
        testId: v
      }))],
      g = o?.getScrollTop() || 0,
      f = new on();
    s.pick(p, {
      activeItem: p.find(v => "item" in v && v.item === a),
      placeHolder: uMt.pickShowCoverage,
      onDidFocus: v => {
        if (!v.testId) f.clear(), o?.setScrollTop(g), r.filterToTest.set(void 0, void 0);else {
          const b = f.value = new So();
          a.detailsForTest(v.testId, b.token).then(y => {
            const w = y.find(E => E.type === 1);
            !b.token.isCancellationRequested && w && o?.revealLineNearTop(w.location instanceof Yn ? w.location.lineNumber : w.location.startLineNumber);
          }, () => {}), r.filterToTest.set(v.testId, void 0);
        }
      }
    }).then(v => {
      v || o?.setScrollTop(g), f.dispose(), r.filterToTest.set(v ? v.testId : h, void 0);
    });
  }
});
var NXn = class extends dr {
    constructor(e, t, n, i, r) {
      super(e, t, void 0, i, r), this.icon = n;
    }
  },
  pck = class extends TM {
    updateLabel() {
      this.options.label && this.label && this.themeIcon && Cp(this.label, D5(this.themeIcon), this.action.label);
    }
  };
I(), Jt(), tg(), HT(), qC(), Si(), dw(), Ky(), Ag(), we(), Ya(), Ui(), Ar(), ya(), rr(), ut(), Uu(), mm(), ni(), wi(), Sn(), dn(), ka(), xD(), Wi(), yu(), nt(), ao(), xu(), Em(), lo(), tc(), us(), TH(), bd(), $i(), I();
function mck(e, t) {
  const n = {
    beginUpdate() {},
    endUpdate() {},
    handlePossibleChange(i) {
      i.reportChanges();
    },
    handleChange(i, r) {
      t(r);
    }
  };
  return e.addObserver(n), {
    dispose() {
      e.removeObserver(n);
    }
  };
}
var k0a = class extends KI {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(e, t, n, i, r, s, o, a, c, l), this.coverageService = u, this.tree = new on(), this.sortOrder = Qo("sortOrder", 1);
  }
  renderBody(e) {
    super.renderBody(e);
    const t = this._register(this.instantiationService.createInstance(CH, {
      onDidChangeVisibility: this.onDidChangeBodyVisibility
    }));
    this._register(Kc(n => {
      const i = this.coverageService.selected.read(n);
      i ? (this.tree.value ??= this.instantiationService.createInstance(T0a, e, t, this.sortOrder)).setInput(i, this.coverageService.filterToTest.read(n)) : this.tree.clear();
    }));
  }
  layoutBody(e, t) {
    super.layoutBody(e, t), this.tree.value?.layout(e, t);
  }
};
k0a = re([C(1, Yr), C(2, Jo), C(3, qt), C(4, Tn), C(5, ah), C(6, wt), C(7, zs), C(8, Gr), C(9, _a), C(10, eke)], k0a);
var zEr = 0,
  w0a = class {
    constructor(e, t, n) {
      if (this.uri = e, this.data = t, this.id = String(zEr++), this.containedDetails = new Set(), this.children = [], t.location instanceof _t) for (const i of n) this.contains(i.location) && this.containedDetails.add(i);
    }
    get hits() {
      return this.data.count;
    }
    get label() {
      return this.data.name;
    }
    get location() {
      return this.data.location;
    }
    get tpc() {
      const e = this.attributableCoverage();
      return e && lna(e.statement, e.branch, void 0);
    }
    contains(e) {
      const t = this.data.location;
      return t instanceof _t && (e instanceof _t ? t.containsRange(e) : t.containsPosition(e));
    }
    attributableCoverage() {
      const {
        location: e,
        count: t
      } = this.data;
      if (!(e instanceof _t) || !t) return;
      const n = {
          covered: 0,
          total: 0
        },
        i = {
          covered: 0,
          total: 0
        };
      for (const r of this.containedDetails) if (r.type === 1 && (n.covered += r.count ? 1 : 0, n.total++, r.branches)) for (const {
        count: s
      } of r.branches) i.covered += s ? 1 : 0, i.total++;
      return {
        statement: n,
        branch: i
      };
    }
  };
re([Po], w0a.prototype, "attributableCoverage", null);
var gck = class {
    constructor(e) {
      this.n = e, this.id = String(zEr++);
    }
    get label() {
      return k(10971, null, this.n);
    }
  },
  C0a = class {
    constructor(e) {
      this.testItem = e, this.id = String(zEr++);
    }
    get label() {
      return k(10972, null, this.testItem.label);
    }
  },
  cRm = class {
    constructor() {
      this.id = String(zEr++), this.label = k(10973, null);
    }
  },
  Cct = e => typeof e == "object" && "value" in e,
  KEr = e => e instanceof w0a,
  fck = e => Cct(e) && e.value instanceof HGn && !!e.value.declaration?.total,
  T0a = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.inputDisposables = this._register(new We()), e.classList.add("testing-stdtree"), this.tree = i.createInstance(S9t, "TestCoverageView", e, new vck(), [i.createInstance(Fin, t), i.createInstance(Bin), i.createInstance(uRm), i.createInstance(Oin)], {
        expandOnlyOnTwistieClick: !0,
        sorter: new _ck(n),
        keyboardNavigationLabelProvider: {
          getCompressedNodeKeyboardNavigationLabel(o) {
            return o.map(a => this.getKeyboardNavigationLabel(a)).join("/");
          },
          getKeyboardNavigationLabel(o) {
            return Cct(o) ? _D(o.value.uri) : o.label;
          }
        },
        accessibilityProvider: {
          getAriaLabel(o) {
            if (Cct(o)) {
              const a = _D(o.value.uri);
              return k(10974, null, a, (o.value.tpc * 100).toFixed(2));
            } else return o.label;
          },
          getWidgetAriaLabel() {
            return k(10975, null);
          }
        },
        identityProvider: new bck()
      }), this._register(Kc(o => {
        n.read(o), this.tree.resort(null, !0);
      })), this._register(this.tree), this._register(this.tree.onDidChangeCollapseState(o => {
        const a = o.node.element;
        !o.node.collapsed && !o.node.children.length && a && fck(a) && (a.value.hasSynchronousDetails && this.tree.setChildren(a, [{
          element: new cRm(),
          incompressible: !0
        }]), a.value.details().then(c => this.updateWithDetails(a, c)));
      })), this._register(this.tree.onDidOpen(o => {
        let a, c;
        if (o.element) {
          if (Cct(o.element) && !o.element.children?.size) a = o.element.value.uri;else if (KEr(o.element)) a = o.element.uri, c = o.element.location;else if (o.element instanceof C0a) {
            s.executeCommand("testing.coverageFilterToTest");
            return;
          }
        }
        a && r.openEditor({
          resource: a,
          options: {
            selection: c instanceof Yn ? _t.fromPositions(c, c) : c,
            revealIfOpened: !0,
            selectionRevealType: 3,
            preserveFocus: o.editorOptions.preserveFocus,
            pinned: o.editorOptions.pinned,
            source: SR.USER
          }
        }, o.sideBySide ? cb : f1);
      }));
    }
    setInput(e, t) {
      this.inputDisposables.clear();
      let n = e.tree;
      t && (n = e.filterTreeForTest(t));
      const i = [];
      for (let a of n.nodes) {
        for (; !(a.value instanceof HGn) && a.children?.size === 1;) a = ba.first(a.children.values());
        i.push(a);
      }
      const r = a => {
        const c = !a.children?.size;
        return {
          element: a,
          incompressible: c,
          collapsed: c,
          collapsible: !c || !!a.value?.declaration?.total,
          children: a.children && ba.map(a.children?.values(), r)
        };
      };
      this.inputDisposables.add(mck(e.didAddCoverage, a => {
        const c = Ure(a, l => this.tree.hasElement(l));
        c && this.tree.setChildren(c, ba.map(c.children?.values() || [], r), {
          diffIdentityProvider: {
            getId: l => l.value.id
          }
        });
      }));
      let s = ba.map(i, r);
      const o = t && e.result.getTestById(t.toString());
      o && (s = ba.concat(ba.single({
        element: new C0a(o),
        incompressible: !0
      }), s)), this.tree.setChildren(null, s);
    }
    layout(e, t) {
      this.tree.layout(e, t);
    }
    updateWithDetails(e, t) {
      if (!this.tree.hasElement(e)) return;
      const n = [];
      for (const r of t) {
        if (r.type !== 0) continue;
        let s = n;
        for (;;) {
          const o = s.find(a => a.containedDetails.has(r));
          if (o) s = o.children;else break;
        }
        s.push(new w0a(e.value.uri, r, t));
      }
      const i = r => ({
        element: r,
        incompressible: !0,
        collapsed: !0,
        collapsible: r.children.length > 0,
        children: r.children.map(i)
      });
      this.tree.setChildren(e, n.map(i));
    }
  };
T0a = re([C(3, wt), C(4, hn), C(5, Wn)], T0a);
var vck = class {
    getHeight(e) {
      return 22;
    }
    getTemplateId(e) {
      if (Cct(e)) return Fin.ID;
      if (KEr(e)) return Bin.ID;
      if (e instanceof cRm || e instanceof gck) return uRm.ID;
      if (e instanceof C0a) return Oin.ID;
      eN(e);
    }
  },
  _ck = class {
    constructor(e) {
      this.order = e;
    }
    compare(e, t) {
      const n = this.order.get();
      if (Cct(e) && Cct(t)) switch (n) {
        case 1:
        case 2:
          return e.value.uri.toString().localeCompare(t.value.uri.toString());
        case 0:
          return t.value.tpc - e.value.tpc;
      } else if (KEr(e) && KEr(t)) switch (n) {
        case 1:
          return Yn.compare(e.location instanceof _t ? e.location.getStartPosition() : e.location, t.location instanceof _t ? t.location.getStartPosition() : t.location);
        case 2:
          return e.label.localeCompare(t.label);
        case 0:
          {
            const i = e.tpc,
              r = t.tpc;
            return i !== void 0 && r !== void 0 && r - i || +t.hits - +e.hits || e.label.localeCompare(t.label);
          }
      } else return 0;
    }
  },
  Oin = class {
    constructor(e, t) {
      this.menuService = e, this.contextKeyService = t, this.templateId = Oin.ID;
    }
    renderCompressedElements(e, t, n, i) {
      this.renderInner(e.element.elements[e.element.elements.length - 1], n);
    }
    renderTemplate(e) {
      e.classList.add("testing-stdtree-container");
      const t = Ze(e, ze(".label")),
        n = this.menuService.getMenuActions(Le.TestCoverageFilterItem, this.contextKeyService, {
          shouldForwardArgs: !0
        }),
        i = new pm(e);
      return i.push(dN(n, "inline").primary, {
        icon: !0,
        label: !1
      }), i.domNode.style.display = "block", {
        label: t,
        actions: i
      };
    }
    renderElement(e, t, n, i) {
      this.renderInner(e.element, n);
    }
    disposeTemplate(e) {
      e.actions.dispose();
    }
    renderInner(e, t) {
      t.label.innerText = e.label;
    }
  };
Oin.ID = "C", Oin = re([C(0, hu), C(1, Tn)], Oin);
var Fin = class {
  constructor(e, t, n) {
    this.labels = e, this.labelService = t, this.instantiationService = n, this.templateId = Fin.ID;
  }
  renderTemplate(e) {
    const t = new We();
    return e.classList.add("testing-stdtree-container", "test-coverage-list-item"), {
      container: e,
      bars: t.add(this.instantiationService.createInstance(Lin, {
        compact: !1,
        container: e
      })),
      label: t.add(this.labels.create(e, {
        supportHighlights: !0
      })),
      elementsDisposables: t.add(new We()),
      templateDisposables: t
    };
  }
  renderElement(e, t, n) {
    this.doRender(e.element, n, e.filterData);
  }
  renderCompressedElements(e, t, n) {
    this.doRender(e.element.elements, n, e.filterData);
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
  doRender(e, t, n) {
    t.elementsDisposables.clear();
    const i = e instanceof Array ? e[e.length - 1] : e,
      r = i.value,
      s = e instanceof Array ? e.map(o => _D(o.value.uri)) : _D(r.uri);
    r instanceof wGp ? t.bars.setCoverageInfo(void 0) : (t.elementsDisposables.add(Kc(o => {
      i.value?.didChange.read(o), t.bars.setCoverageInfo(r);
    })), t.bars.setCoverageInfo(r)), t.label.setResource({
      resource: r.uri,
      name: s
    }, {
      fileKind: i.children?.size ? Mg.FOLDER : Mg.FILE,
      matches: LE(n),
      separator: this.labelService.getSeparator(r.uri.scheme, r.uri.authority),
      extraClasses: ["label"]
    });
  }
};
Fin.ID = "F", Fin = re([C(1, pc), C(2, wt)], Fin);
var Bin = class {
  constructor(e) {
    this.instantiationService = e, this.templateId = Bin.ID;
  }
  renderTemplate(e) {
    const t = new We();
    e.classList.add("test-coverage-list-item", "testing-stdtree-container");
    const n = Ze(e, ze(".state")),
      i = Ze(e, ze(".label"));
    return {
      container: e,
      bars: t.add(this.instantiationService.createInstance(Lin, {
        compact: !1,
        container: e
      })),
      templateDisposables: t,
      icon: n,
      label: i
    };
  }
  renderElement(e, t, n) {
    this.doRender(e.element, n, e.filterData);
  }
  renderCompressedElements(e, t, n) {
    this.doRender(e.element.elements[e.element.elements.length - 1], n, e.filterData);
  }
  disposeTemplate(e) {
    e.templateDisposables.dispose();
  }
  doRender(e, t, n) {
    const i = !!e.hits,
      r = i ? ock : tje.get(0);
    t.container.classList.toggle("not-covered", !i), t.icon.className = `computed-state ${Ft.asClassName(r)}`, t.label.innerText = e.label, t.bars.setCoverageInfo(e.attributableCoverage());
  }
};
Bin.ID = "N", Bin = re([C(0, wt)], Bin);
var lRm = class Utg {
  constructor() {
    this.templateId = Utg.ID;
  }
  renderCompressedElements(t, n, i) {
    this.renderInner(t.element.elements[t.element.elements.length - 1], i);
  }
  renderTemplate(t) {
    return t;
  }
  renderElement(t, n, i) {
    this.renderInner(t.element, i);
  }
  disposeTemplate() {}
  renderInner(t, n) {
    n.innerText = t.label;
  }
};
lRm.ID = "B";
var uRm = lRm,
  bck = class {
    getId(e) {
      return Cct(e) ? e.value.uri.toString() : e.id;
    }
  };
Ye(class extends vt {
  constructor() {
    super({
      id: "testing.coverageFilterToTest",
      category: Kn.Test,
      title: De(10983, "Filter Coverage by Test"),
      icon: Oe.filter,
      toggled: {
        icon: Oe.filterFilled,
        condition: yl.isCoverageFilteredToTest
      },
      menu: [{
        id: Le.CommandPalette,
        when: yl.hasPerTestCoverage
      }, {
        id: Le.TestCoverageFilterItem,
        group: "inline"
      }, {
        id: Le.ViewTitle,
        when: he.and(yl.hasPerTestCoverage, he.equals("view", "workbench.view.testCoverage")),
        group: "navigation"
      }]
    });
  }
  run(t) {
    const n = t.get(eke),
      i = t.get(Vs),
      r = n.selected.get();
    if (!r) return;
    const s = [...r.allPerTestIDs()].map(RS.fromString),
      o = RS.getLengthOfCommonPrefix(s.length, h => s[h]),
      a = r.result,
      c = n.filterToTest.get(),
      l = c?.toString(),
      u = [{
        label: uMt.allTests,
        id: void 0
      }, {
        type: "separator"
      }, ...s.map(h => ({
        label: HAm(a, h, o),
        testId: h
      }))];
    i.pick(u, {
      activeItem: u.find(h => "testId" in h && h.testId?.toString() === l),
      placeHolder: uMt.pickShowCoverage,
      onDidFocus: h => {
        n.filterToTest.set(h.testId, void 0);
      }
    }).then(h => {
      n.filterToTest.set(h ? h.testId : c, void 0);
    });
  }
}), Ye(class extends Rm {
  constructor() {
    super({
      id: "testing.coverageViewChangeSorting",
      viewId: "workbench.view.testCoverage",
      title: De(10984, "Change Sort Order"),
      icon: Oe.sortPrecedence,
      menu: {
        id: Le.ViewTitle,
        when: he.equals("view", "workbench.view.testCoverage"),
        group: "navigation"
      }
    });
  }
  runInView(t, n) {
    const i = new We(),
      r = i.add(t.get(Vs).createQuickPick()),
      s = [{
        label: k(10976, null),
        value: 1,
        description: k(10977, null)
      }, {
        label: k(10978, null),
        value: 0,
        description: k(10979, null)
      }, {
        label: k(10980, null),
        value: 2,
        description: k(10981, null)
      }];
    r.placeholder = k(10982, null), r.items = s, r.show(), i.add(r.onDidHide(() => i.dispose())), i.add(r.onDidAccept(() => {
      const o = r.selectedItems[0]?.value;
      o !== void 0 && (n.sortOrder.set(o, void 0), r.dispose());
    }));
  }
}), I(), Jt(), jg(), S$(), zo(), br(), HT(), gn(), Ct(), kg(), eG(), Ag(), Hr(), we(), lc(), mA(), Ya(), qn(), Ls(), Ar(), aN(), eo(), kd(), RV(), ya(), Ab(), Gl(), ut(), mm(), ni(), wi(), Sn(), dn(), ka(), nt(), tc(), us(), ul(), I(), eG(), ut();
var yck = {
    6: k(11216, null),
    4: k(11217, null),
    3: k(11218, null),
    1: k(11219, null),
    2: k(11220, null),
    5: k(11221, null),
    0: k(11222, null)
  },
  dRm = (e, t) => k(11223, null, vse(e), yck[t]),
  hRm = {
    4: k(11224, null),
    2: k(11225, null),
    8: k(11226, null)
  };
I(), br(), nt();
var Sck = class {
    constructor() {
      this.value = [];
    }
    push(e) {
      const t = V5e(this.value, e, (n, i) => n.line - i.line);
      this.value.splice(t < 0 ? ~t : t, 0, e);
    }
    *lines() {
      if (!this.value.length) return;
      let e = 0,
        t = this.value[0].line;
      for (let n = 1; n < this.value.length; n++) {
        const i = this.value[n];
        i.line !== t && (yield [t, this.value.slice(e, n)], t = i.line, e = n);
      }
      yield [t, this.value.slice(e)];
    }
  },
  E0a = vn("testingDecorationService");
I(), nt();
var yFe = vn("testingPeekOpener");
I(), qC(), Qt();
var pRm = "vscode-test-data",
  YEr = e => {
    const t = e.authority,
      [n, ...i] = e.path.slice(1).split("/");
    if (i[0] === "message") {
      const r = Number(i[1]),
        s = e.query,
        o = Number(i[2]),
        a = i[3];
      if (t === "results") switch (a) {
        case "TestFailureMessage":
          return {
            resultId: n,
            taskIndex: r,
            testExtId: s,
            messageIndex: o,
            type: 2
          };
        case "ActualOutput":
          return {
            resultId: n,
            taskIndex: r,
            testExtId: s,
            messageIndex: o,
            type: 3
          };
        case "ExpectedOutput":
          return {
            resultId: n,
            taskIndex: r,
            testExtId: s,
            messageIndex: o,
            type: 4
          };
        case "message":
      }
    }
    if (i[0] === "output") {
      const r = e.query,
        s = Number(i[1]);
      return r ? {
        resultId: n,
        taskIndex: s,
        testExtId: r,
        type: 1
      } : {
        resultId: n,
        taskIndex: s,
        type: 0
      };
    }
  },
  fxe = e => {
    const t = {
      scheme: pRm,
      authority: "results"
    };
    if (e.type === 0) return Ae.from({
      ...t,
      path: ["", e.resultId, "output", e.taskIndex].join("/")
    });
    const n = (i, ...r) => Ae.from({
      ...t,
      query: e.testExtId,
      path: ["", i, "message", ...r].join("/")
    });
    switch (e.type) {
      case 3:
        return n(e.resultId, e.taskIndex, e.messageIndex, "ActualOutput");
      case 4:
        return n(e.resultId, e.taskIndex, e.messageIndex, "ExpectedOutput");
      case 2:
        return n(e.resultId, e.taskIndex, e.messageIndex, "TestFailureMessage");
      case 1:
        return Ae.from({
          ...t,
          query: e.testExtId,
          path: ["", e.resultId, "output", e.taskIndex].join("/")
        });
      default:
        eN(e, "Invalid test uri");
    }
  };
I();
var I0a = (e, t) => {
  if (!e) return [];
  const n = RS.fromString(e.item.extId);
  return [[yl.testItemExtId.key, n.localId], [yl.controllerId.key, e.controllerId], [yl.testItemHasUri.key, !!e.item.uri], ...CGp(t)];
};
I(), S$(), we(), Ls(), ya(), rr();
var kck = /^\x1b\[([0-9]+)m$/,
  XEr = e => typeof e == "string" ? tue(e) : L0i(e),
  wck = (e, t) => {
    const n = [];
    return t.changeDecorations(i => {
      let r = new Yn(1, 1),
        s = [];
      for (const o of z4g(e)) if (o.isCode) {
        const a = kck.exec(o.str)?.[1];
        if (!a) continue;
        const c = Number(a);
        c === 0 ? s.length = 0 : c === 22 ? s = s.filter(l => l !== "tstm-ansidec-1" && l !== "tstm-ansidec-3") : c === 23 ? s = s.filter(l => l !== "tstm-ansidec-3") : c === 24 ? s = s.filter(l => l !== "tstm-ansidec-4") : c >= 30 && c <= 39 || c >= 90 && c <= 99 ? (s = s.filter(l => !l.startsWith("tstm-ansidec-fg")), s.push("tstm-ansidec-fg" + a)) : c >= 40 && c <= 49 || c >= 100 && c <= 109 ? (s = s.filter(l => !l.startsWith("tstm-ansidec-bg")), s.push("tstm-ansidec-bg" + a)) : s.push("tstm-ansidec-" + a);
      } else {
        let a = r.lineNumber,
          c = r.column;
        const l = new PFt(o.str);
        for (let h = 0; !l.eol(); h += l.nextGraphemeLength()) o.str[h] === `
` ? (a++, c = 1) : c++;
        const u = new Yn(a, c);
        s.length && n.push(i.addDecoration(_t.fromPositions(r, u), {
          inlineClassName: s.join(" "),
          description: "test-message-colorized"
        })), r = u;
      }
    }), en(() => t.removeDecorations(n));
  };
I(), UF(), rr();
var mRm = (e, t) => ({
    $mid: G0.TestMessageMenuArgs,
    test: cSe.serialize(e),
    message: aOe.serialize(t)
  }),
  Cck = e => e instanceof t3 && !!e.stack?.length,
  t3 = class {
    constructor(e, t, n, i) {
      this.result = e, this.taskIndex = n, this.messageIndex = i, this.test = t.item;
      const r = t.tasks[n].messages;
      this.messageIndex = i;
      const s = {
        messageIndex: i,
        resultId: e.id,
        taskIndex: n,
        testExtId: t.item.extId
      };
      this.expectedUri = fxe({
        ...s,
        type: 4
      }), this.actualUri = fxe({
        ...s,
        type: 3
      }), this.messageUri = fxe({
        ...s,
        type: 2
      });
      const o = this.message = r[this.messageIndex];
      this.context = mRm(t, o), this.revealLocation = o.location ?? (t.item.uri && t.item.range ? {
        uri: t.item.uri,
        range: _t.lift(t.item.range)
      } : void 0);
    }
    get controllerId() {
      return RS.root(this.test.extId);
    }
    get isDiffable() {
      return this.message.type === 0 && aOe.isDiffable(this.message);
    }
    get contextValue() {
      return this.message.type === 0 ? this.message.contextValue : void 0;
    }
    get stack() {
      return this.message.type === 0 && this.message.stackTrace?.length ? this.message.stackTrace : void 0;
    }
  },
  GQ = class {
    constructor(e, t) {
      this.result = e, this.taskIndex = t, this.outputUri = fxe({
        resultId: e.id,
        taskIndex: t,
        type: 0
      });
    }
    get controllerId() {
      return this.result.tasks[this.taskIndex].ctrlId;
    }
  },
  jQ = class {
    constructor(e, t, n) {
      this.result = e, this.taskIndex = t, this.test = n, this.outputUri = fxe({
        resultId: this.result.id,
        taskIndex: this.taskIndex,
        testExtId: this.test.item.extId,
        type: 1
      }), this.task = e.tasks[this.taskIndex];
    }
    get controllerId() {
      return RS.root(this.test.item.extId);
    }
  },
  Tck = (e, t) => e instanceof t3 && t instanceof t3 && e.message === t.message || e instanceof GQ && t instanceof GQ && e.result === t.result && e.taskIndex === t.taskIndex || e instanceof jQ && t instanceof jQ && e.test === t.test && e.taskIndex === t.taskIndex,
  ZEr = (e, t) => {
    for (let n = 0; n < e.tasks.length; n++) {
      const i = e.tasks[n];
      for (let r = 0; r < i.messages.length; r++) {
        const s = t(i, i.messages[r], r, n);
        if (s !== void 0) return s;
      }
    }
  },
  Eck = e => {
    if (e instanceof t3) return e.test;
    if (!(e instanceof GQ)) return e.test.item;
  };
I(), Jt(), gS(), gn(), Si(), Tm(), Ct(), eG(), Ag(), Hr(), zC(), we(), Ya(), Dv(), Cc(), kd(), E$(), I(), bu(), kd(), Sse(), QT(), dn(), nt(), bp();
var hMt = class extends hN {
  constructor(e, t, n, i, r, s, o, a, c) {
    super(e, i.getRawOptions(), n, r, s, o, a, c), this._parentEditor = i, this._overwriteOptions = t, super.updateOptions(this._overwriteOptions), this._register(i.onDidChangeConfiguration(l => this._onParentConfigurationChanged(l)));
  }
  getParentEditor() {
    return this._parentEditor;
  }
  _onParentConfigurationChanged(e) {
    super.updateOptions(this._parentEditor.getRawOptions()), super.updateOptions(this._overwriteOptions);
  }
  updateOptions(e) {
    $3(this._overwriteOptions, e, !0), super.updateOptions(this._overwriteOptions);
  }
};
hMt = re([C(4, Tn), C(5, wt), C(6, ic), C(7, P0), C(8, _2)], hMt), rr(), wd(), jl(), UU(), ut(), Uu(), mm(), ni(), wi(), Sn(), dn(), ka(), yu(), nt(), XC(), ao(), tr(), b$(), lo(), Vn(), oc(), us(), ul(), bd(), $i(), Op(), I(), Ct(), we();
var Ick = e => ({
    onDidChange: It.None,
    value: e
  }),
  pMt = class $tg extends Ee {
    constructor(t) {
      super(), this._value = t, this.changeEmitter = this._register(new be()), this.onDidChange = this.changeEmitter.event;
    }
    get value() {
      return this._value;
    }
    set value(t) {
      t !== this._value && (this._value = t, this.changeEmitter.fire(t));
    }
    static stored(t, n) {
      const i = new $tg(t.get(n));
      return i._register(t), i._register(i.onDidChange(r => t.store(r))), i;
    }
  };
I(), Jt(), jg(), NE(), I$(), br(), gn(), Lr(), Ct(), Hr(), we(), Ya(), jl(), ut(), mm(), ID(), ni(), wi(), dn(), nt(), XC(), tc(), ul(), I(), Jt(), qC(), Lr(), Si(), Ct(), we(), Ya(), aN(), eo(), KP(), E$(), ya(), rr(), jl(), pkn(), ut(), mm(), ID(), ni(), nt(), xu(), Em(), tr(), rf(), TH(), $i();
var OXn = class {
    constructor(e, t, n = 1, i = 1) {
      this.name = e, this.source = t, this.line = n, this.column = i;
    }
  },
  QEr = class {
    constructor(e, t) {
      this.label = e, this.load = t;
    }
  },
  gRm = class {
    constructor() {
      this.showHeader = Qo("CustomStackFrame.showHeader", !0);
    }
  },
  fRm = class extends OXn {
    constructor(e) {
      super(e.name, e.source, e.line, e.column), this.editorHeight = Qo("WrappedCallStackFrame.height", this.source ? 100 : 0), this.collapsed = Qo("WrappedCallStackFrame.collapsed", !1), this.height = Os(t => this.collapsed.read(t) ? BXn : BXn + this.editorHeight.read(t));
    }
  },
  FXn = class {
    constructor(e) {
      this.original = e, this.collapsed = Qo("WrappedCallStackFrame.collapsed", !1), this.height = Os(t => {
        const n = this.original.showHeader.read(t) ? BXn : 0;
        return this.collapsed.read(t) ? n : n + this.original.height.read(t);
      });
    }
  },
  xck = e => e instanceof fRm || e instanceof FXn,
  vRm = "multiCallStackWidget",
  x0a = class extends Ee {
    constructor(e, t, n) {
      super(), this.layoutEmitter = this._register(new be()), this.currentFramesDs = this._register(new We()), e.classList.add(vRm), this._register(en(() => e.classList.remove(vRm))), this.list = this._register(n.createInstance(WV, "TestResultStackWidget", e, new Ack(), [n.createInstance(Uin, t, this.layoutEmitter.event), n.createInstance($in), n.createInstance(kRm), n.createInstance(Hin, i => this.loadFrame(i))], {
        multipleSelectionSupport: !1,
        mouseSupport: !1,
        keyboardSupport: !1,
        setRowLineHeight: !1,
        alwaysConsumeMouseWheel: !1,
        accessibilityProvider: n.createInstance(A0a)
      }));
    }
    get onDidChangeContentHeight() {
      return this.list.onDidChangeContentHeight;
    }
    get onDidScroll() {
      return this.list.onDidScroll;
    }
    get contentHeight() {
      return this.list.contentHeight;
    }
    setFrames(e) {
      this.currentFramesDs.clear();
      const t = new So();
      this.currentFramesDs.add(en(() => t.dispose(!0))), this.cts = t, this.list.splice(0, this.list.length, this.mapFrames(e));
    }
    layout(e, t) {
      this.list.layout(e, t), this.layoutEmitter.fire();
    }
    collapseAll() {
      Gh(e => {
        for (let t = 0; t < this.list.length; t++) {
          const n = this.list.element(t);
          xck(n) && n.collapsed.set(!0, e);
        }
      });
    }
    async loadFrame(e) {
      if (!this.cts) return;
      const t = await e.load(this.cts.token);
      if (this.cts.token.isCancellationRequested) return;
      const n = this.list.indexOf(e);
      this.list.splice(n, 1, this.mapFrames(t));
    }
    mapFrames(e) {
      const t = [];
      for (const n of e) {
        if (n instanceof QEr) {
          t.push(n);
          continue;
        }
        const i = n instanceof gRm ? new FXn(n) : new fRm(n);
        t.push(i), this.currentFramesDs.add(Kc(r => {
          const s = i.height.read(r),
            o = this.list.indexOf(i);
          o !== -1 && this.list.updateElementHeight(o, s);
        }));
      }
      return t;
    }
  };
x0a = re([C(2, wt)], x0a);
var A0a = class {
  constructor(e) {
    this.labelService = e;
  }
  getAriaLabel(e) {
    if (e instanceof QEr) return e.label;
    if (e instanceof FXn) return e.original.label;
    if (e instanceof OXn) return e.source && e.line ? k(5546, null, e.name, e.line, this.labelService.getUriLabel(e.source, {
      relative: !0
    })) : e.name;
    eN(e);
  }
  getWidgetAriaLabel() {
    return k(5547, null);
  }
};
A0a = re([C(0, pc)], A0a);