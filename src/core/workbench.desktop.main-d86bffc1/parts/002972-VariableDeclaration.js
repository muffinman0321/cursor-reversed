var Jck = 0,
  $Rm = () => String(Jck++),
  M9 = class {
    constructor(e, t = null) {
      this.test = e, this.parent = t, this.changeEmitter = new be(), this.onChange = this.changeEmitter.event, this.children = new Set(), this.treeId = $Rm(), this.retired = !1, this.state = 0, this.depth = this.parent ? this.parent.depth + 1 : 0;
    }
    toJSON() {
      if (this.depth === 0) return {
        controllerId: this.test.controllerId
      };
      const e = {
        $mid: G0.TestItemContext,
        tests: [cSe.serialize(this.test)]
      };
      for (let t = this.parent; t && t.depth > 0; t = t.parent) e.tests.unshift(cSe.serialize(t.test));
      return e;
    }
  },
  Ame = class {
    constructor(e, t) {
      this.message = e, this.parent = t, this.treeId = $Rm(), this.children = new Set();
    }
    get description() {
      return typeof this.message == "string" ? this.message : this.message.value;
    }
  },
  HRm = {
    getId(e) {
      const t = e instanceof Ame ? "error" : e.test.expand === 0 ? !!e.children.size : e.test.expand;
      return e.treeId + "\0" + t;
    }
  },
  rIr = (e, t, n) => {
    let i;
    if (n === null) {
      const r = [...t];
      if (r.length === 1) return rIr(e, r, r[0]);
      i = r;
    } else i = n.children;
    return ba.map(i, r => r instanceof Ame ? {
      element: r
    } : {
      element: r,
      collapsible: r.test.expand !== 0,
      collapsed: r.test.item.error ? HU.PreserveOrExpanded : Y0a(e, r.test.item.extId) ?? r.depth > 0 ? HU.PreserveOrCollapsed : HU.PreserveOrExpanded,
      children: rIr(e, t, r)
    });
  };
I(), Ct(), Ag(), we(), I();
var elk = " \u203A ",
  WRm = class extends M9 {
    constructor(e, t, n) {
      super({
        ...e,
        item: {
          ...e.item
        }
      }, t), this.chain = n, this.descriptionParts = [], this.updateErrorVisibility();
    }
    get description() {
      return this.chain.map(e => e.item.label).join(elk);
    }
    update(e) {
      XZo(this.test, e), this.updateErrorVisibility(e), this.fireChange();
    }
    fireChange() {
      this.changeEmitter.fire();
    }
    updateErrorVisibility(e) {
      this.errorChild && (!this.test.item.error || e?.item?.error) && (this.children.delete(this.errorChild), this.errorChild = void 0), this.test.item.error && !this.errorChild && (this.errorChild = new Ame(this.test.item.error, this), this.children.add(this.errorChild));
    }
  },
  X0a = class extends Ee {
    constructor(e, t, n) {
      super(), this.lastState = e, this.testService = t, this.results = n, this.updateEmitter = this._register(new be()), this.items = new Map(), this.onUpdate = this.updateEmitter.event, this._register(t.onDidProcessDiff(i => this.applyDiff(i))), this._register(n.onResultsChanged(i => {
        if ("removed" in i) for (const r of this.items.values()) {
          const s = this.results.getStateById(r.test.item.extId)?.[1];
          r.duration = s?.ownDuration, r.state = s?.ownComputedState || 0, r.fireChange();
        }
      })), this._register(n.onTestChanged(i => {
        if (i.reason === 2) return;
        let r = i.item;
        if (r.ownComputedState === 0 || i.result !== n.results[0]) {
          const o = n.getStateById(r.item.extId);
          o && (r = o[1]);
        }
        const s = this.items.get(r.item.extId);
        s && (s.retired = !!r.retired, s.state = r.computedState, s.duration = r.ownDuration, s.fireChange());
      }));
      for (const i of t.collection.all) this.storeItem(i);
    }
    get rootsWithChildren() {
      const e = ba.map(this.testService.collection.rootItems, t => this.items.get(t.item.extId));
      return ba.filter(e, t => !!t?.children.size);
    }
    getElementByTestId(e) {
      return this.items.get(e);
    }
    applyDiff(e) {
      for (const t of e) switch (t.op) {
        case 0:
          {
            this.storeItem(t.item);
            break;
          }
        case 1:
          {
            this.items.get(t.item.extId)?.update(t.item);
            break;
          }
        case 3:
          {
            for (const [n, i] of this.items) (n === t.itemId || RS.isChild(t.itemId, n)) && this.unstoreItem(i);
            break;
          }
      }
      e.length !== 0 && this.updateEmitter.fire();
    }
    applyTo(e) {
      e.setChildren(null, rIr(this.lastState, this.rootsWithChildren, null), {
        diffIdentityProvider: HRm,
        diffDepth: 1 / 0
      });
    }
    expandElement(e, t) {
      e instanceof WRm && e.test.expand !== 0 && this.testService.collection.expand(e.test.item.extId, t);
    }
    unstoreItem(e) {
      this.items.delete(e.test.item.extId), e.parent?.children.delete(e);
      const t = RS.fromString(e.test.item.extId).parentId;
      if (t) for (const n of t.idsToRoot()) {
        const i = this.testService.collection.getNodeById(n.toString());
        if (i) {
          i.children.size === 0 && !this.items.has(n.toString()) && this._storeItem(t, i);
          break;
        }
      }
    }
    _storeItem(e, t) {
      const n = e.isRoot ? null : this.items.get(t.controllerId),
        i = [...e.idsFromRoot()].slice(1, -1).map(o => this.testService.collection.getNodeById(o.toString())),
        r = new WRm(t, n, i);
      n?.children.add(r), this.items.set(r.test.item.extId, r), (r.depth === 0 || Y0a(this.lastState, r.test.item.extId) === !1) && this.expandElement(r, 1 / 0);
      const s = this.results.getStateById(r.test.item.extId)?.[1];
      s && (r.retired = !!s.retired, r.state = s.computedState, r.duration = s.ownDuration);
    }
    storeItem(e) {
      const t = RS.fromString(e.item.extId);
      for (const n of t.idsToRoot()) if (!n.isRoot) {
        const i = this.items.get(n.toString());
        if (i) {
          this.unstoreItem(i);
          break;
        }
      }
      this._storeItem(t, e);
    }
  };
X0a = re([C(1, LS), C(2, XF)], X0a), I(), Em();
var tlk = class extends XMe {
  getOptimizedViewState(e) {
    const t = e || {},
      n = (i, r) => {
        if (!(i.element instanceof M9)) return !1;
        const s = RS.localId(i.element.test.item.extId),
          o = r.children?.[s] || {};
        o.collapsed = i.depth === 0 || !i.collapsed ? i.collapsed : void 0;
        let a = o.collapsed !== void 0;
        if (i.children.length) for (const c of i.children) a = n(c, o) || a;
        return a ? (r.children ??= {}, r.children[s] = o) : r.children?.hasOwnProperty(s) && delete r.children[s], a;
      };
    t.children ??= {};
    for (const i of this.getNode().children) if (i.element instanceof M9) if (i.element.test.controllerId === i.element.test.item.extId) n(i, t);else {
      const r = t.children[i.element.test.controllerId] ??= {
        children: {}
      };
      n(i, r);
    }
    return t;
  }
};
I(), Ct(), Ag(), we();
var sIr = {
    getOwnState: e => e instanceof M9 ? e.ownState : 0,
    getCurrentComputedState: e => e.state,
    setComputedState: (e, t) => e.state = t,
    getCurrentComputedDuration: e => e.duration,
    getOwnDuration: e => e instanceof M9 ? e.ownDuration : void 0,
    setComputedDuration: (e, t) => e.duration = t,
    getChildren: e => ba.filter(e.children.values(), t => t instanceof WXn),
    *getParents(e) {
      for (let t = e.parent; t; t = t.parent) yield t;
    }
  },
  WXn = class extends M9 {
    constructor(e, t, n) {
      super({
        ...e,
        item: {
          ...e.item
        }
      }, t), this.addedOrRemoved = n, this.ownState = 0, this.updateErrorVisibility();
    }
    get description() {
      return this.test.item.description;
    }
    update(e) {
      XZo(this.test, e), this.updateErrorVisibility(e), this.fireChange();
    }
    fireChange() {
      this.changeEmitter.fire();
    }
    updateErrorVisibility(e) {
      this.errorChild && (!this.test.item.error || e?.item?.error) && (this.addedOrRemoved(this), this.children.delete(this.errorChild), this.errorChild = void 0), this.test.item.error && !this.errorChild && (this.errorChild = new Ame(this.test.item.error, this), this.children.add(this.errorChild), this.addedOrRemoved(this));
    }
  },
  Z0a = class extends Ee {
    constructor(e, t, n) {
      super(), this.lastState = e, this.testService = t, this.results = n, this.updateEmitter = this._register(new be()), this.changedParents = new Set(), this.resortedParents = new Set(), this.items = new Map(), this.onUpdate = this.updateEmitter.event, this._register(t.onDidProcessDiff(i => this.applyDiff(i))), this._register(n.onResultsChanged(i => {
        if ("removed" in i) for (const r of [...this.items.values()].sort((s, o) => o.depth - s.depth)) {
          const s = this.results.getStateById(r.test.item.extId)?.[1];
          r.ownDuration = s?.ownDuration, WGn(sIr, r, s?.ownComputedState ?? 0).forEach(o => o.fireChange());
        }
      })), this._register(n.onTestChanged(i => {
        if (i.reason === 2) return;
        let r = i.item;
        if (r.ownComputedState === 0 || i.result !== n.results[0]) {
          const c = n.getStateById(r.item.extId);
          c && (r = c[1]);
        }
        const s = this.items.get(r.item.extId);
        if (!s) return;
        const o = i.reason === 1 && i.previousOwnDuration !== r.ownDuration,
          a = s.children.size ? void 0 : r.computedState;
        s.retired = !!r.retired, s.ownState = r.ownComputedState, s.ownDuration = r.ownDuration, s.fireChange(), WGn(sIr, s, a, o).forEach(c => c.fireChange());
      }));
      for (const i of t.collection.all) this.storeItem(this.createItem(i));
    }
    get rootsWithChildren() {
      const e = ba.map(this.testService.collection.rootItems, t => this.items.get(t.item.extId));
      return ba.filter(e, t => !!t?.children.size);
    }
    getElementByTestId(e) {
      return this.items.get(e);
    }
    applyDiff(e) {
      for (const t of e) switch (t.op) {
        case 0:
          {
            const n = this.createItem(t.item);
            this.storeItem(n);
            break;
          }
        case 1:
          {
            const n = t.item,
              i = this.items.get(n.extId);
            if (!i) break;
            const r = i.test.expand === 0 && n.expand;
            i.update(n), r ? this.changedParents.add(i.parent) : this.resortedParents.add(i.parent);
            break;
          }
        case 3:
          {
            const n = this.items.get(t.itemId);
            if (!n) break;
            const i = n.parent,
              r = n.depth === 1 && (i?.children.size === 1 || !ba.some(this.rootsWithChildren, (o, a) => a === 1));
            this.changedParents.add(r ? null : i);
            const s = [[n]];
            for (; s.length;) for (const o of s.pop()) o instanceof WXn && s.push(this.unstoreItem(o));
            i instanceof WXn && WGn(sIr, i, void 0, !!i.duration).forEach(o => o.fireChange());
          }
      }
      e.length !== 0 && this.updateEmitter.fire();
    }
    applyTo(e) {
      for (const t of this.changedParents) (!t || e.hasElement(t)) && e.setChildren(t, rIr(this.lastState, this.rootsWithChildren, t), {
        diffIdentityProvider: HRm
      });
      for (const t of this.resortedParents) (!t || e.hasElement(t)) && e.resort(t, !1);
      this.changedParents.clear(), this.resortedParents.clear();
    }
    expandElement(e, t) {
      e instanceof WXn && e.test.expand !== 0 && this.testService.collection.expand(e.test.item.extId, t);
    }
    createItem(e) {
      const t = RS.parentId(e.item.extId),
        n = t ? this.items.get(t) : null;
      return new WXn(e, n, i => this.changedParents.add(i));
    }
    unstoreItem(e) {
      return e.parent?.children.delete(e), this.items.delete(e.test.item.extId), e.children;
    }
    storeItem(e) {
      e.parent?.children.add(e), this.items.set(e.test.item.extId, e);
      const n = e.parent?.children.size === 1 ? e.parent.parent : e.parent;
      this.changedParents.add(n), n?.depth === 0 && this.changedParents.add(null), (e.depth === 0 || Y0a(this.lastState, e.test.item.extId) === !1) && this.expandElement(e, 0);
      const i = this.results.getStateById(e.test.item.extId)?.[1];
      i && (e.retired = !!i.retired, e.ownState = i.computedState, e.ownDuration = i.ownDuration, WGn(sIr, e, void 0, !!e.ownDuration).forEach(r => r.fireChange()));
    }
  };
Z0a = re([C(1, LS), C(2, XF)], Z0a), I(), br(), Si(), Ag(), Hr(), we(), Ir(), kd(), E$(), ya(), rr(), wd(), wHi(), $Xe(), IXe(), UU(), ut(), Uu(), ni(), wi(), Sn(), dn(), tr(), bp(), tc(), hh(), ul(), Id(), $i(), Op();
var Qx = Kn.Test,
  Q0a = E3t.create(yl.providerCount.key, 0),
  GRm = De(11001, "Run Tests"),
  jRm = De(11002, "Debug Tests"),
  VRm = De(11003, "Run Tests with Coverage"),
  nlk = class extends vt {
    constructor() {
      super({
        id: "testing.hideTest",
        title: De(11004, "Hide Test"),
        menu: {
          id: Le.TestItem,
          group: "builtin@2",
          when: yl.testItemIsHidden.isEqualTo(!1)
        }
      });
    }
    run(e, ...t) {
      const n = e.get(LS);
      for (const i of t) n.excluded.toggle(i.test, !0);
      return Promise.resolve();
    }
  },
  ilk = class extends vt {
    constructor() {
      super({
        id: "testing.unhideTest",
        title: De(11005, "Unhide Test"),
        menu: {
          id: Le.TestItem,
          order: 21,
          when: yl.testItemIsHidden.isEqualTo(!0)
        }
      });
    }
    run(e, ...t) {
      const n = e.get(LS);
      for (const i of t) i instanceof M9 && n.excluded.toggle(i.test, !1);
      return Promise.resolve();
    }
  },
  rlk = class extends vt {
    constructor() {
      super({
        id: "testing.unhideAllTests",
        title: De(11006, "Unhide All Tests")
      });
    }
    run(e) {
      return e.get(LS).excluded.clear(), Promise.resolve();
    }
  },
  oIr = (e, t) => [{
    id: Le.TestItem,
    group: "inline",
    order: e,
    when: t
  }, {
    id: Le.TestItem,
    group: "builtin@1",
    order: e,
    when: t
  }],
  J0a = class extends Rm {
    constructor(e, t) {
      super({
        ...t,
        viewId: "workbench.view.testing"
      }), this.bitset = e;
    }
    runInView(e, t, ...n) {
      const {
        include: i,
        exclude: r
      } = t.getTreeIncludeExclude(this.bitset, n.map(s => s.test));
      return e.get(LS).runTests({
        tests: i,
        exclude: r,
        group: this.bitset
      });
    }
  },
  slk = class extends J0a {
    constructor() {
      super(4, {
        id: "testing.debug",
        title: De(11007, "Debug Test"),
        icon: gxe,
        menu: oIr(12, yl.hasDebuggableTests.isEqualTo(!0))
      });
    }
  },
  olk = class extends J0a {
    constructor() {
      super(8, {
        id: "testing.coverage",
        title: De(11008, "Run Test with Coverage"),
        icon: YAm,
        menu: oIr(13, yl.hasCoverableTests.isEqualTo(!0))
      });
    }
  },
  alk = class extends vt {
    constructor() {
      super({
        id: "testing.runUsing",
        title: De(11009, "Execute Using Profile..."),
        icon: gxe,
        menu: {
          id: Le.TestItem,
          order: 15,
          group: "builtin@2",
          when: yl.hasNonDefaultProfile.isEqualTo(!0)
        }
      });
    }
    async run(e, ...t) {
      const n = e.get(Wn),
        i = e.get(LS),
        r = await n.executeCommand("vscode.pickTestProfile", {
          onlyForTest: t[0].test
        });
      r && i.runResolvedTests({
        group: r.group,
        targets: [{
          profileId: r.profileId,
          controllerId: r.controllerId,
          testIds: t.filter(s => SWe(r, s.test)).map(s => s.test.item.extId)
        }]
      });
    }
  },
  clk = class extends J0a {
    constructor() {
      super(2, {
        id: "testing.run",
        title: De(11010, "Run Test"),
        icon: dMt,
        menu: oIr(11, yl.hasRunnableTests.isEqualTo(!0))
      });
    }
  },
  llk = class extends vt {
    constructor() {
      super({
        id: "testing.selectDefaultTestProfiles",
        title: De(11011, "Select Default Profile"),
        icon: f0a,
        category: Qx
      });
    }
    async run(e, t) {
      const n = e.get(Wn),
        i = e.get(J2),
        r = await n.executeCommand("vscode.pickMultipleTestProfiles", {
          showConfigureButtons: !1,
          selected: i.getGroupDefaultProfiles(t),
          onlyGroup: t
        });
      r?.length && i.setGroupDefaultProfiles(t, r);
    }
  },
  ulk = class extends vt {
    constructor() {
      super({
        id: "testing.toggleContinuousRunForTest",
        title: De(11012, "Turn on Continuous Run"),
        icon: v0a,
        precondition: he.or(yl.isContinuousModeOn.isEqualTo(!0), yl.isParentRunningContinuously.isEqualTo(!1)),
        toggled: {
          condition: yl.isContinuousModeOn.isEqualTo(!0),
          icon: _0a,
          title: k(10985, null)
        },
        menu: oIr(2147483647, yl.supportsContinuousRun.isEqualTo(!0))
      });
    }
    async run(e, ...t) {
      const n = e.get(vxe);
      for (const i of t) {
        const r = i.test.item.extId;
        if (n.isSpecificallyEnabledFor(r)) {
          n.stop(r);
          continue;
        }
        n.start(2, r);
      }
    }
  },
  dlk = class extends vt {
    constructor() {
      super({
        id: "testing.continuousRunUsingForTest",
        title: De(11013, "Start Continous Run Using..."),
        icon: gxe,
        menu: [{
          id: Le.TestItem,
          order: 14,
          group: "builtin@2",
          when: he.and(yl.supportsContinuousRun.isEqualTo(!0), yl.isContinuousModeOn.isEqualTo(!1))
        }]
      });
    }
    async run(e, ...t) {
      const n = e.get(vxe),
        i = e.get(J2),
        r = e.get(pi),
        s = e.get(Vs);
      for (const o of t) {
        const a = await zRm(n, r, s, [{
          profiles: i.getControllerProfiles(o.test.controllerId)
        }]);
        a.length && n.start(a, o.test.item.extId);
      }
    }
  },
  hlk = class extends vt {
    constructor() {
      super({
        id: "testing.configureProfile",
        title: De(11014, "Configure Test Profiles"),
        icon: f0a,
        f1: !0,
        category: Qx,
        menu: {
          id: Le.CommandPalette,
          when: yl.hasConfigurableProfile.isEqualTo(!0)
        }
      });
    }
    async run(e, t) {
      const n = e.get(Wn),
        i = e.get(J2),
        r = await n.executeCommand("vscode.pickTestProfile", {
          placeholder: k(10986, null),
          showConfigureButtons: !1,
          onlyConfigurable: !0,
          onlyGroup: t
        });
      r && i.configure(r.controllerId, r.profileId);
    }
  },
  qRm = e => [{
    id: Le.ViewTitle,
    group: "navigation",
    order: 15,
    when: he.and(he.equals("view", "workbench.view.testing"), yl.supportsContinuousRun.isEqualTo(!0), yl.isContinuousModeOn.isEqualTo(e))
  }, {
    id: Le.CommandPalette,
    when: yl.supportsContinuousRun.isEqualTo(!0)
  }],
  plk = class extends vt {
    constructor() {
      super({
        id: "testing.stopContinuousRun",
        title: De(11015, "Stop Continuous Run"),
        category: Qx,
        icon: ZAm,
        menu: qRm(!0)
      });
    }
    run(e) {
      e.get(vxe).stop();
    }
  };
function zRm(e, t, n, i) {
  const r = [];
  for (const {
    controller: u,
    profiles: h
  } of i) for (const p of h) p.supportsContinuousRun && r.push({
    label: p.label || u?.label.get() || "",
    description: u?.label.get(),
    profile: p
  });
  if (r.length === 0) return t.info(k(10987, null)), Promise.resolve([]);
  if (r.length === 1) return Promise.resolve([r[0].profile]);
  const s = [],
    o = [],
    a = e.lastRunProfileIds;
  r.sort((u, h) => u.profile.group - h.profile.group || u.profile.controllerId.localeCompare(h.profile.controllerId) || u.label.localeCompare(h.label));
  for (let u = 0; u < r.length; u++) {
    const h = r[u];
    (u === 0 || r[u - 1].profile.group !== h.profile.group) && s.push({
      type: "separator",
      label: hRm[h.profile.group]
    }), s.push(h), a.has(h.profile.profileId) && o.push(h);
  }
  const c = new We(),
    l = c.add(n.createQuickPick({
      useSeparators: !0
    }));
  return l.title = k(10988, null), l.canSelectMany = !0, l.items = s, l.selectedItems = o, l.show(), new Promise(u => {
    c.add(l.onDidAccept(() => {
      u(l.selectedItems.map(h => h.profile)), c.dispose();
    })), c.add(l.onDidHide(() => {
      u([]), c.dispose();
    }));
  });
}
var mlk = class extends vt {
    constructor() {
      super({
        id: "testing.startContinuousRun",
        title: De(11016, "Start Continuous Run"),
        category: Qx,
        icon: v0a,
        menu: qRm(!1)
      });
    }
    async run(e) {
      const t = e.get(vxe),
        i = [...e.get(J2).all()].flatMap(s => s.profiles.filter(o => t.lastRunProfileIds.has(o.profileId)));
      if (i.length) return t.start(i);
      const r = await zRm(t, e.get(pi), e.get(Vs), e.get(J2).all());
      r.length && t.start(r);
    }
  },
  e1a = class extends Rm {
    constructor(e, t) {
      super({
        ...e,
        menu: [{
          id: Le.ViewTitle,
          order: t === 2 ? 11 : t === 4 ? 12 : 13,
          group: "navigation",
          when: he.and(he.equals("view", "workbench.view.testing"), yl.isRunning.isEqualTo(!1), yl.capabilityToContextKey[t].isEqualTo(!0))
        }],
        category: Qx,
        viewId: "workbench.view.testing"
      }), this.group = t;
    }
    runInView(e, t) {
      const {
        include: n,
        exclude: i
      } = t.getTreeIncludeExclude(this.group);
      return e.get(LS).runTests({
        tests: n,
        exclude: i,
        group: this.group
      });
    }
  },
  glk = class extends vt {
    constructor() {
      super({
        id: "testing.getSelectedProfiles",
        title: De(11017, "Get Selected Profiles")
      });
    }
    run(e) {
      const t = e.get(J2);
      return [...t.getGroupDefaultProfiles(2), ...t.getGroupDefaultProfiles(4), ...t.getGroupDefaultProfiles(8)].map(n => ({
        controllerId: n.controllerId,
        label: n.label,
        kind: n.group & 8 ? 3 : n.group & 4 ? 2 : 1
      }));
    }
  },
  flk = class extends Rm {
    constructor() {
      super({
        id: "_testing.getExplorerSelection",
        title: De(11018, "Get Explorer Selection"),
        viewId: "workbench.view.testing"
      });
    }
    runInView(e, t) {
      const {
          include: n,
          exclude: i
        } = t.getTreeIncludeExclude(2, void 0, "selected"),
        r = s => s.item.extId;
      return {
        include: n.map(r),
        exclude: i.map(r)
      };
    }
  },
  vlk = class extends e1a {
    constructor() {
      super({
        id: "testing.runSelected",
        title: GRm,
        icon: Pin
      }, 2);
    }
  },
  _lk = class extends e1a {
    constructor() {
      super({
        id: "testing.debugSelected",
        title: jRm,
        icon: jEr
      }, 4);
    }
  },
  blk = class extends e1a {
    constructor() {
      super({
        id: "testing.coverageSelected",
        title: VRm,
        icon: nck
      }, 8);
    }
  },
  KRm = (e, t) => e.withProgress({
    location: 10,
    title: k(10989, null)
  }, () => t),
  t1a = class extends vt {
    constructor(e, t, n) {
      super({
        ...e,
        category: Qx,
        menu: [{
          id: Le.CommandPalette,
          when: yl.capabilityToContextKey[t].isEqualTo(!0)
        }]
      }), this.group = t, this.noTestsFoundError = n;
    }
    async run(e) {
      const t = e.get(LS),
        n = e.get(pi),
        i = [...t.collection.rootItems].filter(r => r.children.size || r.expand === 1 || r.expand === 2);
      if (!i.length) {
        n.info(this.noTestsFoundError);
        return;
      }
      await t.runTests({
        tests: i,
        group: this.group
      });
    }
  },
  ylk = class extends t1a {
    constructor() {
      super({
        id: "testing.runAll",
        title: De(11019, "Run All Tests"),
        icon: Pin,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, ve.KeyA)
        }
      }, 2, k(10990, null));
    }
  },
  Slk = class extends t1a {
    constructor() {
      super({
        id: "testing.debugAll",
        title: De(11020, "Debug All Tests"),
        icon: gxe,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyA)
        }
      }, 4, k(10991, null));
    }
  },
  klk = class extends t1a {
    constructor() {
      super({
        id: "testing.coverageAll",
        title: De(11021, "Run All Tests with Coverage"),
        icon: YAm,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | Me.Shift | ve.KeyA)
        }
      }, 8, k(10992, null));
    }
  },
  wlk = class extends vt {
    constructor() {
      super({
        id: "testing.cancelRun",
        title: De(11022, "Cancel Test Run"),
        icon: XAm,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyX)
        },
        menu: [{
          id: Le.ViewTitle,
          order: 11,
          group: "navigation",
          when: he.and(he.equals("view", "workbench.view.testing"), he.equals(yl.isRunning.serialize(), !0))
        }]
      });
    }
    async run(e, t, n) {
      const i = e.get(XF),
        r = e.get(LS);
      if (t) r.cancelTestRun(t, n);else for (const s of i.results) s.completedAt || r.cancelTestRun(s.id);
    }
  },
  Clk = class extends Rm {
    constructor() {
      super({
        id: "testing.viewAsList",
        viewId: "workbench.view.testing",
        title: De(11023, "View as List"),
        toggled: yl.viewMode.isEqualTo("list"),
        menu: {
          id: Le.ViewTitle,
          order: 18,
          group: "viewAs",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.viewMode = "list";
    }
  },
  Tlk = class extends Rm {
    constructor() {
      super({
        id: "testing.viewAsTree",
        viewId: "workbench.view.testing",
        title: De(11024, "View as Tree"),
        toggled: yl.viewMode.isEqualTo("true"),
        menu: {
          id: Le.ViewTitle,
          order: 18,
          group: "viewAs",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.viewMode = "true";
    }
  },
  Elk = class extends Rm {
    constructor() {
      super({
        id: "testing.sortByStatus",
        viewId: "workbench.view.testing",
        title: De(11025, "Sort by Status"),
        toggled: yl.viewSorting.isEqualTo("status"),
        menu: {
          id: Le.ViewTitle,
          order: 19,
          group: "sortBy",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.viewSorting = "status";
    }
  },
  Ilk = class extends Rm {
    constructor() {
      super({
        id: "testing.sortByLocation",
        viewId: "workbench.view.testing",
        title: De(11026, "Sort by Location"),
        toggled: yl.viewSorting.isEqualTo("location"),
        menu: {
          id: Le.ViewTitle,
          order: 19,
          group: "sortBy",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.viewSorting = "location";
    }
  },
  xlk = class extends Rm {
    constructor() {
      super({
        id: "testing.sortByDuration",
        viewId: "workbench.view.testing",
        title: De(11027, "Sort by Duration"),
        toggled: yl.viewSorting.isEqualTo("duration"),
        menu: {
          id: Le.ViewTitle,
          order: 19,
          group: "sortBy",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.viewSorting = "duration";
    }
  },
  Alk = class extends vt {
    constructor() {
      super({
        id: "testing.showMostRecentOutput",
        title: De(11028, "Show Output"),
        category: Qx,
        icon: Oe.terminal,
        keybinding: {
          weight: 200,
          primary: Js(Me.CtrlCmd | ve.Semicolon, Me.CtrlCmd | ve.KeyO)
        },
        precondition: yl.hasAnyResults.isEqualTo(!0),
        menu: [{
          id: Le.ViewTitle,
          order: 16,
          group: "navigation",
          when: he.equals("view", "workbench.view.testing")
        }, {
          id: Le.CommandPalette,
          when: yl.hasAnyResults.isEqualTo(!0)
        }]
      });
    }
    async run(e) {
      (await e.get(Oc).openView("workbench.panel.testResults.view", !0))?.showLatestRun();
    }
  },
  Rlk = class extends Rm {
    constructor() {
      super({
        id: "testing.collapseAll",
        viewId: "workbench.view.testing",
        title: De(11029, "Collapse All Tests"),
        icon: Oe.collapseAll,
        menu: {
          id: Le.ViewTitle,
          order: 16,
          group: "displayAction",
          when: he.equals("view", "workbench.view.testing")
        }
      });
    }
    runInView(e, t) {
      t.viewModel.collapseAll();
    }
  },
  Mlk = class extends vt {
    constructor() {
      super({
        id: "testing.clearTestResults",
        title: De(11030, "Clear All Results"),
        category: Qx,
        icon: Oe.clearAll,
        menu: [{
          id: Le.TestPeekTitle
        }, {
          id: Le.CommandPalette,
          when: yl.hasAnyResults.isEqualTo(!0)
        }, {
          id: Le.ViewTitle,
          order: 17,
          group: "displayAction",
          when: he.equals("view", "workbench.view.testing")
        }, {
          id: Le.ViewTitle,
          order: 17,
          group: "navigation",
          when: he.equals("view", "workbench.panel.testResults.view")
        }]
      });
    }
    run(e) {
      e.get(XF).clear();
    }
  },
  Dlk = class extends vt {
    constructor() {
      super({
        id: "testing.editFocusedTest",
        title: De(11031, "Go to Test"),
        icon: Oe.goToFile,
        menu: {
          id: Le.TestItem,
          group: "builtin@1",
          order: 20,
          when: yl.testItemHasUri.isEqualTo(!0)
        },
        keybinding: {
          weight: 90,
          when: bT.isEqualTo("workbench.view.testing"),
          primary: ve.Enter | Me.Alt
        }
      });
    }
    async run(e, t, n) {
      t || (t = e.get(Oc).getActiveViewWithId("workbench.view.testing")?.focusedTreeElements[0]), t && t instanceof M9 && e.get(Wn).executeCommand("vscode.revealTest", t.test.item.extId, n);
    }
  };
async function YRm(e, t, n, i, r) {
  let s = [],
    o,
    a = [],
    c;
  for await (const l of MGp(e, t, n)) for (const u of l) {
    if (!u.item.range || r?.(u) === !1) continue;
    const h = _t.lift(u.item.range);
    h.containsPosition(i) ? o && _t.equalsRange(u.item.range, o) ? s.some(p => RS.isChild(p.item.extId, u.item.extId)) || s.push(u) : (o = h, s = [u]) : Yn.isBefore(h.getStartPosition(), i) && (!c || c.getStartPosition().isBefore(h.getStartPosition()) ? (c = h, a = [u]) : h.equalsRange(c) && !a.some(p => RS.isChild(p.item.extId, u.item.extId)) && a.push(u));
  }
  return s.length ? s : a;
}