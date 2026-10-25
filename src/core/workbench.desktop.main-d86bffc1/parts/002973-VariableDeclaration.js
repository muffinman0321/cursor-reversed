var n1a = class extends vt {
    constructor(e, t) {
      super({
        ...e,
        menu: [{
          id: Le.CommandPalette,
          when: Q0a
        }, {
          id: Le.EditorContext,
          group: "testing",
          order: t === 2 ? 0 : 1,
          when: he.and(yl.activeEditorHasTests, yl.capabilityToContextKey[t])
        }]
      }), this.group = t;
    }
    async run(e) {
      const t = e.get(ic),
        n = e.get(hn),
        i = n.activeEditorPane;
      let r = t.getActiveCodeEditor();
      if (!i || !r) return;
      r instanceof M6 && (r = r.getParentEditor());
      const s = r?.getPosition(),
        o = r?.getModel();
      if (!s || !o || !("uri" in o)) return;
      const a = e.get(LS),
        c = e.get(J2),
        l = e.get(xa),
        u = e.get(Om),
        h = e.get(qt);
      b7(h, "testing.saveBeforeTest") && (await n.save({
        editor: i.input,
        groupId: i.group.id
      }), await a.syncTests());
      const g = await KRm(u, YRm(a, l, o.uri, s, v => !!(c.capabilitiesForTest(v.item) & this.group)));
      if (g.length) {
        await a.runTests({
          group: this.group,
          tests: g
        });
        return;
      }
      const f = await a.getTestsRelatedToCode(o.uri, s);
      if (f.length) {
        await a.runTests({
          group: this.group,
          tests: f
        });
        return;
      }
      r && y2.get(r)?.showMessage(k(10993, null), s);
    }
  },
  Plk = class extends n1a {
    constructor() {
      super({
        id: "testing.runAtCursor",
        title: De(11032, "Run Test at Cursor"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, ve.KeyC)
        }
      }, 2);
    }
  },
  Llk = class extends n1a {
    constructor() {
      super({
        id: "testing.debugAtCursor",
        title: De(11033, "Debug Test at Cursor"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyC)
        }
      }, 4);
    }
  },
  Nlk = class extends n1a {
    constructor() {
      super({
        id: "testing.coverageAtCursor",
        title: De(11034, "Run Test at Cursor with Coverage"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | Me.Shift | ve.KeyC)
        }
      }, 8);
    }
  },
  i1a = class extends vt {
    constructor(e, t) {
      super({
        ...e,
        menu: [{
          id: Le.ExplorerContext,
          when: yl.capabilityToContextKey[t].isEqualTo(!0),
          group: "6.5_testing",
          order: (t === 2 ? 11 : 12) + .1
        }]
      }), this.group = t;
    }
    async run(e, t) {
      const n = e.get(LS),
        i = e.get(pi),
        r = await ba.asyncToArray(iRy(n, e.get(xa), t));
      if (!r.length) {
        i.notify({
          message: k(10994, null),
          severity: _i.Info
        });
        return;
      }
      return n.runTests({
        tests: r,
        group: this.group
      });
    }
  },
  Olk = class extends i1a {
    constructor() {
      super({
        id: "testing.run.uri",
        title: GRm,
        category: Qx
      }, 2);
    }
  },
  Flk = class extends i1a {
    constructor() {
      super({
        id: "testing.debug.uri",
        title: jRm,
        category: Qx
      }, 4);
    }
  },
  Blk = class extends i1a {
    constructor() {
      super({
        id: "testing.coverage.uri",
        title: VRm,
        category: Qx
      }, 8);
    }
  },
  r1a = class extends vt {
    constructor(e, t) {
      super({
        ...e,
        menu: [{
          id: Le.CommandPalette,
          when: yl.capabilityToContextKey[t].isEqualTo(!0)
        }, {
          id: Le.EditorContext,
          group: "testing",
          order: t === 2 ? 2 : 3,
          when: he.and(yl.activeEditorHasTests, yl.capabilityToContextKey[t])
        }]
      }), this.group = t;
    }
    run(e) {
      let t = e.get(ic).getActiveCodeEditor();
      if (!t) return;
      t instanceof M6 && (t = t.getParentEditor());
      const n = t?.getPosition(),
        i = t?.getModel();
      if (!n || !i || !("uri" in i)) return;
      const r = e.get(LS),
        s = i.uri.toString(),
        o = [r.collection.rootIds],
        a = [];
      for (; o.length;) for (const c of o.pop()) {
        const l = r.collection.getNodeById(c);
        l.item.uri?.toString() === s ? a.push(l) : o.push(l.children);
      }
      if (a.length) return r.runTests({
        tests: a,
        group: this.group
      });
      t && y2.get(t)?.showMessage(k(10995, null), n);
    }
  },
  Ulk = class extends r1a {
    constructor() {
      super({
        id: "testing.runCurrentFile",
        title: De(11035, "Run Tests in Current File"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, ve.KeyF)
        }
      }, 2);
    }
  },
  $lk = class extends r1a {
    constructor() {
      super({
        id: "testing.debugCurrentFile",
        title: De(11036, "Debug Tests in Current File"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyF)
        }
      }, 4);
    }
  },
  Hlk = class extends r1a {
    constructor() {
      super({
        id: "testing.coverageCurrentFile",
        title: De(11037, "Run Tests with Coverage in Current File"),
        category: Qx,
        keybinding: {
          weight: 200,
          when: mn.editorTextFocus,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | Me.Shift | ve.KeyF)
        }
      }, 8);
    }
  },
  s1a = async (e, t, n, i) => {
    const r = Promise.all(n.map(o => nRy(e, o))),
      s = (await KRm(t, r)).filter(Pl);
    return s.length ? await i(s) : void 0;
  },
  Wlk = class extends vt {
    async run(e, ...t) {
      const n = e.get(LS);
      await s1a(e.get(LS).collection, e.get(Om), [...this.getTestExtIdsToRun(e, ...t)], i => this.runTest(n, i));
    }
  },
  XRm = class extends Wlk {
    constructor(e) {
      super({
        ...e,
        menu: {
          id: Le.CommandPalette,
          when: Q0a
        }
      });
    }
    getTestExtIdsToRun(e) {
      const {
          results: t
        } = e.get(XF),
        n = new Set();
      for (let i = t.length - 1; i >= 0; i--) {
        const r = t[i];
        for (const s of r.tests) GJt(s.ownComputedState) ? n.add(s.item.extId) : n.delete(s.item.extId);
      }
      return n;
    }
  },
  o1a = class extends vt {
    constructor(e) {
      super({
        ...e,
        menu: {
          id: Le.CommandPalette,
          when: he.and(Q0a, yl.hasAnyResults.isEqualTo(!0))
        }
      });
    }
    getLastTestRunRequest(e, t) {
      const n = e.get(XF);
      return (t ? n.results.find(r => r.id === t) : n.results[0])?.request;
    }
    async run(e, t) {
      const n = e.get(XF),
        i = t ? n.results.find(c => c.id === t) : n.results[0];
      if (!i) return;
      const r = i.request,
        s = e.get(LS),
        o = e.get(J2),
        a = c => o.getControllerProfiles(c.controllerId).some(l => l.profileId === c.profileId);
      await s1a(s.collection, e.get(Om), r.targets.flatMap(c => c.testIds), c => this.getGroup() & r.group && r.targets.every(a) ? s.runResolvedTests({
        targets: r.targets,
        group: r.group,
        exclude: r.exclude
      }) : s.runTests({
        tests: c,
        group: this.getGroup()
      }));
    }
  },
  Glk = class extends XRm {
    constructor() {
      super({
        id: "testing.reRunFailTests",
        title: De(11038, "Rerun Failed Tests"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, ve.KeyE)
        }
      });
    }
    runTest(e, t) {
      return e.runTests({
        group: 2,
        tests: t
      });
    }
  },
  jlk = class extends XRm {
    constructor() {
      super({
        id: "testing.debugFailTests",
        title: De(11039, "Debug Failed Tests"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyE)
        }
      });
    }
    runTest(e, t) {
      return e.runTests({
        group: 4,
        tests: t
      });
    }
  },
  ZRm = class extends o1a {
    constructor() {
      super({
        id: "testing.reRunLastRun",
        title: De(11040, "Rerun Last Run"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, ve.KeyL)
        }
      });
    }
    getGroup() {
      return 2;
    }
  },
  QRm = class extends o1a {
    constructor() {
      super({
        id: "testing.debugLastRun",
        title: De(11041, "Debug Last Run"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyL)
        }
      });
    }
    getGroup() {
      return 4;
    }
  },
  Vlk = class extends o1a {
    constructor() {
      super({
        id: "testing.coverageLastRun",
        title: De(11042, "Rerun Last Run with Coverage"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | Me.Shift | ve.KeyL)
        }
      });
    }
    getGroup() {
      return 8;
    }
  },
  qlk = class extends vt {
    constructor() {
      super({
        id: "testing.searchForTestExtension",
        title: De(11043, "Search for Test Extension")
      });
    }
    async run(e) {
      e.get(mh).openSearch('@category:"testing"');
    }
  },
  zlk = class extends vt {
    constructor() {
      super({
        id: "testing.openOutputPeek",
        title: De(11044, "Peek Output"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyM)
        },
        menu: {
          id: Le.CommandPalette,
          when: yl.hasAnyResults.isEqualTo(!0)
        }
      });
    }
    async run(e) {
      e.get(yFe).open();
    }
  },
  Klk = class extends vt {
    constructor() {
      super({
        id: "testing.toggleInlineTestOutput",
        title: De(11045, "Toggle Inline Test Output"),
        category: Qx,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyI)
        },
        menu: {
          id: Le.CommandPalette,
          when: yl.hasAnyResults.isEqualTo(!0)
        }
      });
    }
    async run(e) {
      const t = e.get(LS);
      t.showInlineOutput.value = !t.showInlineOutput.value;
    }
  },
  JRm = e => [{
    id: Le.TestItem,
    group: "inline",
    order: 10,
    when: he.and(yl.canRefreshTests.isEqualTo(!0), yl.isRefreshingTests.isEqualTo(e))
  }, {
    id: Le.ViewTitle,
    group: "navigation",
    order: 10,
    when: he.and(he.equals("view", "workbench.view.testing"), yl.canRefreshTests.isEqualTo(!0), yl.isRefreshingTests.isEqualTo(e))
  }, {
    id: Le.CommandPalette,
    when: yl.canRefreshTests.isEqualTo(!0)
  }],
  Ylk = class extends vt {
    constructor() {
      super({
        id: "testing.refreshTests",
        title: De(11046, "Refresh Tests"),
        category: Qx,
        icon: rck,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyR),
          when: yl.canRefreshTests.isEqualTo(!0)
        },
        menu: JRm(!1)
      });
    }
    async run(e, ...t) {
      const n = e.get(LS),
        i = e.get(Om),
        r = eg(t.filter(Pl).map(s => s.test.controllerId));
      return i.withProgress({
        location: "workbench.view.extension.test"
      }, async () => {
        r.length ? await Promise.all(r.map(s => n.refreshTests(s))) : await n.refreshTests();
      });
    }
  },
  Xlk = class extends vt {
    constructor() {
      super({
        id: "testing.cancelTestRefresh",
        title: De(11047, "Cancel Test Refresh"),
        category: Qx,
        icon: sck,
        menu: JRm(!0)
      });
    }
    async run(e) {
      e.get(LS).cancelRefreshTests();
    }
  },
  Zlk = class extends vt {
    constructor() {
      super({
        id: "testing.coverage.close",
        title: De(11048, "Clear Coverage"),
        icon: f6e,
        category: Qx,
        menu: [{
          id: Le.ViewTitle,
          group: "navigation",
          order: 10,
          when: he.equals("view", "workbench.view.testCoverage")
        }, {
          id: Le.CommandPalette,
          when: yl.isTestCoverageOpen.isEqualTo(!0)
        }]
      });
    }
    run(e) {
      e.get(eke).closeCoverage();
    }
  },
  Qlk = class extends vt {
    constructor() {
      super({
        id: "testing.openCoverage",
        title: De(11049, "Open Coverage"),
        category: Qx,
        menu: [{
          id: Le.CommandPalette,
          when: yl.hasAnyResults.isEqualTo(!0)
        }]
      });
    }
    run(e) {
      const t = e.get(XF).results,
        n = t.length && t[0].tasks.find(i => i.coverage);
      if (!n) {
        e.get(pi).info(k(10996, null));
        return;
      }
      e.get(eke).openCoverage(n, !0);
    }
  },
  eMm = class extends o8e {
    runEditorCommand(e, t, ...n) {
      return this.testService = e.get(LS), this.uriIdentityService = e.get(xa), super.runEditorCommand(e, t, ...n);
    }
    _getAlternativeCommand(e) {
      return e.getOption(60).alternativeTestsCommand;
    }
    _getGoToPreference(e) {
      return e.getOption(60).multipleTests || "peek";
    }
  },
  tMm = class extends eMm {
    async _getLocationModel(e, t, n, i) {
      const r = await this.testService.getTestsRelatedToCode(t.uri, n, i);
      return new GY(r.map(s => s.item.uri && {
        uri: s.item.uri,
        range: s.item.range || new _t(1, 1, 1, 1)
      }).filter(Pl), k(10997, null));
    }
    _getNoResultFoundMessage() {
      return k(10998, null);
    }
  },
  Jlk = class extends tMm {
    constructor() {
      super({
        openToSide: !1,
        openInPeek: !1,
        muteMessage: !1
      }, {
        id: "testing.goToRelatedTest",
        title: De(11050, "Go to Related Test"),
        category: Qx,
        precondition: he.and(he.not(yl.activeEditorHasTests.key), yl.canGoToRelatedTest),
        menu: [{
          id: Le.EditorContext,
          group: "testing",
          order: 4
        }]
      });
    }
  },
  euk = class extends tMm {
    constructor() {
      super({
        openToSide: !1,
        openInPeek: !0,
        muteMessage: !1
      }, {
        id: "testing.peekRelatedTest",
        title: De(11051, "Peek Related Test"),
        category: Qx,
        precondition: he.and(yl.canGoToRelatedTest, he.not(yl.activeEditorHasTests.key), rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
        menu: [{
          id: Le.EditorContext,
          group: "testing",
          order: 5
        }]
      });
    }
  },
  nMm = class extends eMm {
    async _getLocationModel(e, t, n, i) {
      const r = await YRm(this.testService, this.uriIdentityService, t.uri, n),
        s = await Promise.all(r.map(o => this.testService.getCodeRelatedToTest(o)));
      return new GY(s.flat(), k(10999, null));
    }
    _getNoResultFoundMessage() {
      return k(11e3, null);
    }
  },
  tuk = class extends nMm {
    constructor() {
      super({
        openToSide: !1,
        openInPeek: !1,
        muteMessage: !1
      }, {
        id: "testing.goToRelatedCode",
        title: De(11052, "Go to Related Code"),
        category: Qx,
        precondition: he.and(yl.activeEditorHasTests, yl.canGoToRelatedCode),
        menu: [{
          id: Le.EditorContext,
          group: "testing",
          order: 4
        }]
      });
    }
  },
  nuk = class extends nMm {
    constructor() {
      super({
        openToSide: !1,
        openInPeek: !0,
        muteMessage: !1
      }, {
        id: "testing.peekRelatedCode",
        title: De(11053, "Peek Related Code"),
        category: Qx,
        precondition: he.and(yl.activeEditorHasTests, yl.canGoToRelatedCode, rF.notInPeekEditor, mn.isInEmbeddedEditor.toNegated()),
        menu: [{
          id: Le.EditorContext,
          group: "testing",
          order: 5
        }]
      });
    }
  },
  iuk = [Xlk, wlk, Zlk, Mlk, Rlk, hlk, ulk, dlk, olk, klk, Nlk, Hlk, Vlk, blk, Blk, slk, Slk, Llk, $lk, jlk, QRm, _lk, Flk, flk, glk, tuk, Jlk, Dlk, nlk, Qlk, zlk, nuk, euk, Ylk, Glk, ZRm, clk, ylk, Plk, Ulk, vlk, Olk, alk, qlk, llk, Alk, mlk, plk, xlk, Ilk, Elk, Clk, Tlk, Klk, rlk, ilk];
I(), Jt(), tg(), OE(), d0e(), zo(), gn(), Ct(), Ag(), we(), ut(), ka(), nt(), Ar();
var iMm = {
    "@failed": k(11082, null),
    "@executed": k(11083, null),
    "@doc": k(11084, null),
    "@openedFiles": k(11085, null),
    "@hidden": k(11086, null)
  },
  a1a = class extends YP {
    constructor(e, t, n, i, r) {
      super(null, e, t), this.state = n, this.instantiationService = i, this.testService = r, this.focusEmitter = this._register(new be()), this.onDidFocus = this.focusEmitter.event, this.inputListeners = this._register(new We()), this.filtersAction = new dr("markersFiltersAction", k(11087, null), "testing-filter-button " + Ft.asClassName(g0a)), this.history = this._register(this.instantiationService.createInstance(RIe, {
        key: "testing.filterHistory2",
        scope: 1,
        target: 1
      })), this.updateFilterActiveState(), this._register(r.excluded.onTestExclusionsChanged(this.updateFilterActiveState, this));
    }
    render(e) {
      e.classList.add("testing-filter-action-item");
      const t = this._register(new bg(400)),
        n = this.wrapper = ze(".testing-filter-wrapper");
      e.appendChild(n);
      let i = this.history.get({
        lastValue: "",
        values: []
      });
      i instanceof Array && (i = {
        lastValue: "",
        values: i
      }), i.lastValue && this.state.setText(i.lastValue);
      const r = this.input = this._register(this.instantiationService.createInstance(_ya, {
        id: "testing.explorer.filter",
        ariaLabel: k(11088, null),
        parent: n,
        suggestionProvider: {
          triggerCharacters: ["@"],
          provideResults: () => [...Object.entries(iMm).map(([o, a]) => ({
            label: o,
            detail: a
          })), ...ba.map(this.testService.collection.tags.values(), o => {
            const {
                ctrlId: a,
                tagId: c
              } = z3p(o.id),
              l = `@${a}:${c}`;
            return {
              label: `@${a}:${c}`,
              detail: this.testService.collection.getNodeById(a)?.item.label,
              insertText: c.includes(" ") ? `@${a}:"${c.replace(/(["\\])/g, "\\$1")}"` : l
            };
          })].filter(o => !this.state.text.value.includes(o.label))
        },
        resourceHandle: "testing:filter",
        suggestOptions: {
          value: this.state.text.value,
          placeholderText: k(11089, null)
        },
        history: i.values
      }));
      this.inputListeners.clear(), this.inputListeners.add(this.state.text.onDidChange(o => {
        r.getValue() !== o && r.setValue(o);
      })), this.inputListeners.add(this.state.onDidRequestInputFocus(() => {
        r.focus();
      })), this.inputListeners.add(r.onDidFocus(() => {
        this.focusEmitter.fire();
      })), this.inputListeners.add(r.onInputDidChange(() => t.trigger(() => {
        r.addToHistory(), this.state.setText(r.getValue());
      }))), this._register(new pm(e, {
        actionViewItemProvider: (o, a) => {
          if (o.id === this.filtersAction.id) return this.instantiationService.createInstance(c1a, o, a, this.state, this.actionRunner);
        }
      })).push(this.filtersAction, {
        icon: !0,
        label: !1
      }), this.layout(this.wrapper.clientWidth);
    }
    layout(e) {
      this.input.layout(new Pc(e - 24 - 8 - 22, 20));
    }
    focus() {
      this.input.focus();
    }
    saveState() {
      this.history.store({
        lastValue: this.input.getValue(),
        values: this.input.getHistory()
      });
    }
    dispose() {
      this.saveState(), super.dispose();
    }
    updateFilterActiveState() {
      this.filtersAction.checked = this.testService.excluded.hasAny;
    }
  };
a1a = re([C(2, Tct), C(3, wt), C(4, LS)], a1a);
var c1a = class extends BV {
  constructor(e, t, n, i, r, s) {
    super(e, {
      getActions: () => this.getActions()
    }, r, {
      actionRunner: i,
      classNames: e.class,
      anchorAlignmentProvider: () => i7.RIGHT,
      menuAsChild: !0
    }), this.filters = n, this.testService = s;
  }
  render(e) {
    super.render(e), this.updateChecked();
  }
  getActions() {
    return [...["@failed", "@executed", "@doc", "@openedFiles"].map(e => ({
      checked: this.filters.isFilteringFor(e),
      class: void 0,
      enabled: !0,
      id: e,
      label: iMm[e],
      run: () => this.filters.toggleFilteringFor(e),
      tooltip: "",
      dispose: () => null
    })), new Jc(), {
      checked: this.filters.fuzzy.value,
      class: void 0,
      enabled: !0,
      id: "fuzzy",
      label: k(11090, null),
      run: () => this.filters.fuzzy.value = !this.filters.fuzzy.value,
      tooltip: ""
    }, new Jc(), {
      checked: this.filters.isFilteringFor("@hidden"),
      class: void 0,
      enabled: this.testService.excluded.hasAny,
      id: "showExcluded",
      label: k(11091, null),
      run: () => this.filters.toggleFilteringFor("@hidden"),
      tooltip: ""
    }, {
      class: void 0,
      enabled: this.testService.excluded.hasAny,
      id: "removeExcluded",
      label: k(11092, null),
      run: async () => this.testService.excluded.clear(),
      tooltip: ""
    }];
  }
  updateChecked() {
    this.element.classList.toggle("checked", this._action.checked);
  }
};
c1a = re([C(4, Jo), C(5, LS)], c1a), I(), we(), Ya(), ut(), Sn(), Op();
var l1a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.configurationService = n, this.viewsService = i, this._register(e.onResultsChanged(s => {
      "started" in s && this.attachAutoOpenForNewResults(s.started);
    }));
    const r = Kc(s => {
      t.selected.read(s) && (r.dispose(), LXn.register());
    });
    this._register(r);
  }
  attachAutoOpenForNewResults(e) {
    if (e.request.preserveFocus === !0) return;
    const t = b7(this.configurationService, "testing.automaticallyOpenTestResults");
    if (t === "neverOpen") return;
    if (t === "openExplorerOnTestStart") return this.openExplorerView();
    if (t === "openOnTestStart") return this.openResultsView();
    const n = new We();
    n.add(e.onComplete(() => n.dispose())), n.add(e.onChange(i => {
      i.reason === 1 && GJt(i.item.ownComputedState) && (this.openResultsView(), n.dispose());
    }));
  }
  openExplorerView() {
    this.viewsService.openView("workbench.view.testing", !1);
  }
  openResultsView() {
    this.viewsService.openView("workbench.panel.testResults.view", !1);
  }
};
l1a = re([C(0, XF), C(1, eke), C(2, qt), C(3, Oc)], l1a);
var rMm = (e, t) => {
    let n = 0,
      i = 0,
      r = 0,
      s = 0,
      o = 0;
    for (const a of t) {
      const c = a.counts;
      i += c[6] + c[4], n += c[3], r += c[5], s += c[2], o += c[1];
    }
    return {
      isRunning: e,
      passed: n,
      failed: i,
      runSoFar: n + i,
      totalWillBeRun: n + i + o + s,
      skipped: r
    };
  },
  ruk = ({
    isRunning: e,
    passed: t,
    runSoFar: n,
    totalWillBeRun: i,
    skipped: r,
    failed: s
  }) => {
    let o = t / n * 100;
    return s > 0 ? o = Math.min(o, 99.9) : n === 0 && (o = 0), e ? n === 0 ? k(11118, null) : r === 0 ? k(11119, null, t, i, o.toPrecision(3)) : k(11120, null, t, i, o.toPrecision(3), r) : r === 0 ? k(11121, null, t, n, o.toPrecision(3)) : k(11122, null, t, n, o.toPrecision(3), r);
  },
  u1a = class extends KI {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
      super(e, n, t, i, o, s, r, a, c, u), this.testService = l, this.testProfileService = h, this.commandService = p, this.menuService = g, this.crService = f, this.filterActionBar = this._register(new on()), this.discoveryProgress = this._register(new on()), this.filter = this._register(new on()), this.filterFocusListener = this._register(new on()), this.treeFocusListener = this._register(new on()), this.dimensions = {
        width: 0,
        height: 0
      }, this.lastFocusState = 0;
      const v = this._register(new sc(() => this.layoutBody(), 1));
      this._register(this.onDidChangeViewWelcomeState(() => {
        this.shouldShowWelcome() || v.schedule();
      })), this._register(It.any(f.onDidChange, h.onDidChange)(() => {
        this.updateActions();
      })), this._register(l.collection.onBusyProvidersChange(b => {
        this.updateDiscoveryProgress(b);
      })), this._register(h.onDidChange(() => this.updateActions()));
    }
    get focusedTreeElements() {
      return this.viewModel.tree.getFocus().filter(Pl);
    }
    shouldShowWelcome() {
      return this.viewModel?.welcomeExperience === 1;
    }
    focus() {
      super.focus(), this.lastFocusState === 1 ? this.viewModel.tree.domFocus() : this.filter.value?.focus();
    }
    getTreeIncludeExclude(e, t, n = "visible") {
      const i = this.viewModel.projection.value;
      if (!i) return {
        include: [],
        exclude: []
      };
      const r = new Set(),
        s = [],
        o = new Map(),
        a = l => {
          let u = o.get(l);
          return u === void 0 && (u = typeof e == "number" ? !!this.testProfileService.getDefaultProfileForTest(e, l) : SWe(e, l), o.set(l, u)), u;
        },
        c = (l, u) => {
          if (!(l instanceof M9) || !this.viewModel.tree.hasElement(l)) return;
          const h = this.viewModel.tree.getNode(l);
          if (!h.visible) {
            u && s.push(l.test);
            return;
          }
          const p = h.children.filter(g => g.visible && g.element instanceof M9 && a(g.element.test)).length;
          !u && a(l.test) && (p === 0 || p * 2 >= h.children.length) && p !== 1 && (r.add(l.test), u = !0);
          for (const g of l.children) c(g, u);
        };
      if (n === "selected") {
        const l = this.viewModel.tree.getSelection().filter(Pl);
        if (l.length) {
          e: for (const u of l) if (u instanceof M9) {
            for (let h = u; h; h = h.parent) if (r.has(h.test)) continue e;
            r.add(u.test), u.children.forEach(h => c(h, !0));
          }
          return {
            include: [...r],
            exclude: s
          };
        }
      }
      for (const l of t || this.testService.collection.rootItems) {
        const u = i.getElementByTestId(l.item.extId);
        if (u && !(typeof e == "object" && !SWe(e, l))) if (this.viewModel.tree.hasElement(u)) c(u, !1);else {
          const h = [...u.children].reduce((p, g) => this.viewModel.tree.hasElement(g) && this.viewModel.tree.getNode(g).visible ? p + 1 : p, 0);
          u.children.size > 0 && h * 2 >= u.children.size ? (r.add(u.test), u.children.forEach(p => c(p, !0))) : u.children.forEach(p => c(p, !1));
        }
      }
      return {
        include: [...r],
        exclude: s
      };
    }
    render() {
      super.render(), this._register(Hot({
        name: "testingExplorerView",
        focusNotifiers: [this],
        focusNextWidget: () => {
          this.viewModel.tree.isDOMFocused() || this.viewModel.tree.domFocus();
        },
        focusPreviousWidget: () => {
          this.viewModel.tree.isDOMFocused() && this.filter.value?.focus();
        }
      }));
    }
    renderBody(e) {
      super.renderBody(e), this.container = Ze(e, ze(".test-explorer")), this.treeHeader = Ze(this.container, ze(".test-explorer-header")), this.filterActionBar.value = this.createFilterActionBar();
      const t = Ze(this.treeHeader, ze(".result-summary-container"));
      this._register(this.instantiationService.createInstance(d1a, t));
      const n = Ze(this.container, ze(".test-explorer-tree"));
      this.viewModel = this.instantiationService.createInstance(h1a, n, this.onDidChangeBodyVisibility), this.treeFocusListener.value = this.viewModel.tree.onDidFocus(() => this.lastFocusState = 1), this._register(this.viewModel.onChangeWelcomeVisibility(() => this._onDidChangeViewWelcomeState.fire())), this._register(this.viewModel), this._onDidChangeViewWelcomeState.fire();
    }
    createActionViewItem(e, t) {
      switch (e.id) {
        case "workbench.actions.treeView.testExplorer.filter":
          return this.filter.value = this.instantiationService.createInstance(a1a, e, t), this.filterFocusListener.value = this.filter.value.onDidFocus(() => this.lastFocusState = 0), this.filter.value;
        case "testing.runSelected":
          return this.getRunGroupDropdown(2, e, t);
        case "testing.debugSelected":
          return this.getRunGroupDropdown(4, e, t);
        case "testing.startContinuousRun":
        case "testing.stopContinuousRun":
          return this.getContinuousRunDropdown(e, t);
        default:
          return super.createActionViewItem(e, t);
      }
    }
    getTestConfigGroupActions(e) {
      const t = [];
      let n = 0,
        i = 0,
        r = !1;
      const s = this.testProfileService.getGroupDefaultProfiles(e);
      for (const {
        profiles: h,
        controller: p
      } of this.testProfileService.all()) {
        let g = !1;
        for (const f of h) f.group === e && (g || (g = !0, n++, t.push(new dr(`${p.id}.$root`, p.label.get(), void 0, !1))), r = r || f.hasConfigurationHandler, i++, t.push(new dr(`${p.id}.${f.profileId}`, s.includes(f) ? k(11093, null, f.label) : f.label, void 0, void 0, () => {
          const {
            include: v,
            exclude: b
          } = this.getTreeIncludeExclude(f);
          this.testService.runResolvedTests({
            exclude: b.map(y => y.item.extId),
            group: f.group,
            targets: [{
              profileId: f.profileId,
              controllerId: f.controllerId,
              testIds: v.map(y => y.item.extId)
            }]
          });
        })));
      }
      const o = [];
      e === 2 && o.push(["testing.profile.context.group", "run"]), e === 4 && o.push(["testing.profile.context.group", "debug"]), e === 8 && o.push(["testing.profile.context.group", "coverage"]);
      const a = this.contextKeyService.createOverlay(o),
        c = this.menuService.getMenuActions(Le.TestProfilesContext, a),
        l = yse(c),
        u = [];
      return i > 1 && u.push(new dr("selectDefaultTestConfigurations", k(11094, null), void 0, void 0, () => this.commandService.executeCommand("testing.selectDefaultTestProfiles", e))), r && u.push(new dr("configureTestProfiles", k(11095, null), void 0, void 0, () => this.commandService.executeCommand("testing.configureProfile", e))), {
        numberOfProfiles: i,
        actions: l.length > 0 ? Jc.join(t, l, u) : Jc.join(t, u)
      };
    }
    saveState() {
      this.filter.value?.saveState(), super.saveState();
    }
    getRunGroupDropdown(e, t, n) {
      const i = this.getTestConfigGroupActions(e);
      if (i.numberOfProfiles < 2) return super.createActionViewItem(t, n);
      const r = this.instantiationService.createInstance(iv, {
        id: t.id,
        title: t.label,
        icon: e === 2 ? Pin : jEr
      }, void 0, void 0, void 0, void 0);
      return this.instantiationService.createInstance(GGe, r, this.getDropdownAction(), i.actions, "", n);
    }
    getDropdownAction() {
      return new dr("selectRunConfig", k(11096, null), "codicon-chevron-down", !0);
    }
    getContinuousRunDropdown(e, t) {
      const n = [...ba.flatMap(this.testProfileService.all(), a => this.testService.collection.getNodeById(a.controller.id)?.children.size ? ba.filter(a.profiles, c => c.supportsContinuousRun) : ba.empty())];
      if (n.length <= 1) return super.createActionViewItem(e, t);
      const i = this.instantiationService.createInstance(iv, {
          id: e.id,
          title: e.label,
          icon: e.id === "testing.startContinuousRun" ? v0a : ZAm
        }, void 0, void 0, void 0, void 0),
        r = [],
        s = dFt(n, a => a.group),
        o = this.crService;
      for (const a of [2, 4, 8]) {
        const c = s[a];
        if (c) {
          Object.keys(s).length > 1 && r.push({
            id: `${a}.label`,
            label: V3p[a],
            enabled: !1,
            class: void 0,
            tooltip: V3p[a],
            run: () => {}
          });
          for (const l of c) r.push({
            id: `${a}.${l.profileId}`,
            label: l.label,
            enabled: !0,
            class: void 0,
            tooltip: l.label,
            checked: o.isEnabledForProfile(l),
            run: () => o.isEnabledForProfile(l) ? o.stopProfile(l) : o.start([l])
          });
        }
      }
      return this.instantiationService.createInstance(GGe, i, this.getDropdownAction(), r, "", t);
    }
    createFilterActionBar() {
      const e = new pm(this.treeHeader, {
        actionViewItemProvider: (t, n) => this.createActionViewItem(t, n),
        triggerKeys: {
          keyDown: !1,
          keys: []
        }
      });
      return e.push(new dr("workbench.actions.treeView.testExplorer.filter")), e.getContainer().classList.add("testing-filter-action-bar"), e;
    }
    updateDiscoveryProgress(e) {
      !e && this.discoveryProgress ? this.discoveryProgress.clear() : e && !this.discoveryProgress.value && (this.discoveryProgress.value = this.instantiationService.createInstance(c0i, {
        location: this.getProgressLocation()
      }));
    }
    layoutBody(e = this.dimensions.height, t = this.dimensions.width) {
      super.layoutBody(e, t), this.dimensions.height = e, this.dimensions.width = t, this.container.style.height = `${e}px`, this.viewModel?.layout(e - this.treeHeader.clientHeight, t), this.filter.value?.layout(t);
    }
  };
u1a = re([C(1, Jo), C(2, Yr), C(3, qt), C(4, wt), C(5, ah), C(6, Tn), C(7, zs), C(8, Gr), C(9, LS), C(10, _a), C(11, J2), C(12, Wn), C(13, hu), C(14, vxe)], u1a);