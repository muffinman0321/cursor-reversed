var _1a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.languageService = t, this.modelService = n, this.resultService = i, this._register(e.registerTextModelContentProvider(pRm, this));
  }
  async provideTextContent(e) {
    const t = this.modelService.getModel(e);
    if (t && !t.isDisposed()) return t;
    const n = YEr(e);
    if (!n) return null;
    const i = this.resultService.getResult(n.resultId);
    if (!i) return null;
    if (n.type === 0) {
      const a = i.tasks[n.taskIndex],
        c = this.modelService.createModel("", null, e, !1),
        l = g => c.applyEdits([{
          range: {
            startColumn: 1,
            endColumn: 1,
            startLineNumber: 1 / 0,
            endLineNumber: 1 / 0
          },
          text: g
        }]),
        u = Ai.concat(a.output.buffers, a.output.length).toString();
      l(tue(u));
      let h = u.length > 0;
      const p = new We();
      return p.add(a.output.onDidWriteData(g => {
        h ||= g.byteLength > 0, l(tue(g.toString()));
      })), a.output.endPromise.then(() => {
        p.isDisposed || h || (l(k(11227, null)), p.dispose());
      }), c.onWillDispose(() => p.dispose()), c;
    }
    const r = i?.getStateById(n.testExtId);
    if (!r) return null;
    let s,
      o = null;
    switch (n.type) {
      case 3:
        {
          const a = r.tasks[n.taskIndex].messages[n.messageIndex];
          a?.type === 0 && (s = a.actual);
          break;
        }
      case 1:
        {
          s = "";
          const a = i.tasks[n.taskIndex].output;
          for (const c of r.tasks[n.taskIndex].messages) c.type === 1 && (s += tue(a.getRange(c.offset, c.length).toString()));
          break;
        }
      case 4:
        {
          const a = r.tasks[n.taskIndex].messages[n.messageIndex];
          a?.type === 0 && (s = a.expected);
          break;
        }
      case 2:
        {
          const a = r.tasks[n.taskIndex].messages[n.messageIndex];
          if (!a) break;
          if (a.type === 1) {
            const c = i.tasks[n.taskIndex].output.getRange(a.offset, a.length);
            s = tue(c.toString());
          } else typeof a.message == "string" ? s = tue(a.message) : (s = a.message.value, o = this.languageService.createById("markdown"));
        }
    }
    return s === void 0 ? null : this.modelService.createModel(s, o, e, !1);
  }
};
_1a = re([C(0, wc), C(1, gc), C(2, yc), C(3, XF)], _1a), Op(), I(), br(), Ir(), ut(), wi(), tc(), Ar(), we();
function aMm(e, {
  onlyGroup: t,
  showConfigureButtons: n = !0,
  onlyForTest: i,
  onlyConfigurable: r,
  placeholder: s = k(11062, null)
}) {
  const o = e.get(J2),
    a = [],
    c = (u, h) => {
      for (const p of $re(u, (g, f) => g.group - f.group)) {
        let g = !1;
        if (t) {
          if (p[0].group !== t) continue;
          g = !0;
        }
        for (const f of p) r && !f.hasConfigurationHandler || (g || (a.push({
          type: "separator",
          label: hRm[p[0].group]
        }), g = !0), a.push({
          type: "item",
          profile: f,
          label: f.label,
          description: h,
          alwaysShow: !0,
          buttons: f.hasConfigurationHandler && n ? [{
            iconClass: Ft.asClassName(f0a),
            tooltip: k(11063, null)
          }] : []
        }));
      }
    };
  if (i !== void 0) c(o.getControllerProfiles(i.controllerId).filter(u => SWe(u, i)));else for (const {
    profiles: u,
    controller: h
  } of o.all()) c(u, h.label.get());
  const l = e.get(Vs).createQuickPick({
    useSeparators: !0
  });
  return l.items = a, l.placeholder = s, l;
}
var cMm = (e, t) => n => {
  const i = n.item.profile;
  i && (e.configure(i.controllerId, i.profileId), t(void 0));
};
xi.registerCommand({
  id: "vscode.pickMultipleTestProfiles",
  handler: async (e, t) => {
    const n = e.get(J2),
      i = aMm(e, t);
    if (!i) return;
    const r = new We();
    r.add(i), i.canSelectMany = !0, t.selected && (i.selectedItems = i.items.filter(o => o.type === "item").filter(o => t.selected.some(a => a.controllerId === o.profile.controllerId && a.profileId === o.profile.profileId)));
    const s = await new Promise(o => {
      r.add(i.onDidAccept(() => {
        const a = i.selectedItems;
        o(a.map(c => c.profile).filter(Pl));
      })), r.add(i.onDidHide(() => o(void 0))), r.add(i.onDidTriggerItemButton(cMm(n, o))), i.show();
    });
    return r.dispose(), s;
  }
}), xi.registerCommand({
  id: "vscode.pickTestProfile",
  handler: async (e, t) => {
    const n = e.get(J2),
      i = aMm(e, t);
    if (!i) return;
    const r = new We();
    r.add(i);
    const s = await new Promise(o => {
      r.add(i.onDidAccept(() => o(i.selectedItems[0]?.profile))), r.add(i.onDidHide(() => o(void 0))), r.add(i.onDidTriggerItemButton(cMm(n, o))), i.show();
    });
    return r.dispose(), s;
  }
}), un(LS, v1a, 1), un(RGp, bna, 1), un(J2, dna, 1), un(eke, d0a, 1), un(vxe, K0a, 1), un(XF, yna, 1), un(E0a, j0a, 1);
var muk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: "workbench.view.extension.test",
    title: De(11057, "Testing"),
    ctorDescriptor: new uc(g1a),
    icon: GEr,
    alwaysUseContainerInfo: !0,
    order: 6,
    openCommandActionDescriptor: {
      id: "workbench.view.extension.test",
      mnemonicTitle: k(11054, null),
      order: 4
    },
    hideIfEmpty: !0
  }, 0),
  guk = yn.as(Am.ViewContainersRegistry).registerViewContainer({
    id: "workbench.panel.testResults",
    title: De(11058, "Test Results"),
    icon: KAm,
    ctorDescriptor: new uc(s7, ["workbench.panel.testResults", {
      mergeViewWithContainerWhenSingleView: !0
    }]),
    hideIfEmpty: !0,
    order: 3
  }, 1, {
    doNotRegisterOpenCommand: !0
  }),
  aIr = yn.as(Am.ViewsRegistry);
aIr.registerViews([{
  id: "workbench.panel.testResults.view",
  name: De(11059, "Test Results"),
  containerIcon: KAm,
  canToggleVisibility: !1,
  canMoveView: !0,
  when: yl.hasAnyResults.isEqualTo(!0),
  ctorDescriptor: new uc(W0a)
}], guk), aIr.registerViewWelcomeContent("workbench.view.testing", {
  content: k(11055, null)
}), aIr.registerViewWelcomeContent("workbench.view.testing", {
  content: "[" + k(11056, null) + "](command:testing.searchForTestExtension)",
  order: 10
}), aIr.registerViews([{
  id: "workbench.view.testing",
  name: De(11060, "Test Explorer"),
  ctorDescriptor: new uc(u1a),
  canToggleVisibility: !0,
  canMoveView: !0,
  weight: 80,
  order: -999,
  containerIcon: GEr,
  when: he.greater(yl.providerCount.key, 0)
}, {
  id: "workbench.view.testCoverage",
  name: De(11061, "Test Coverage"),
  ctorDescriptor: new uc(k0a),
  canToggleVisibility: !0,
  canMoveView: !0,
  weight: 80,
  order: -998,
  containerIcon: GEr,
  when: yl.isTestCoverageOpen
}], muk), iuk.forEach(Ye), Ye(qck), Ye(jck), Ye(Gck), Ye(Hck), Ye(zck), Ye(Vck), yn.as(Mu.Workbench).registerWorkbenchContribution(_1a, 3), yn.as(Mu.Workbench).registerWorkbenchContribution(nIr, 4), yn.as(Mu.Workbench).registerWorkbenchContribution(l1a, 4), vp("editor.contrib.testingOutputPeek", Mj, 1), vp("editor.contrib.testingDecorations", SFe, 1), vp("editor.contrib.coverageDecorations", y0a, 3), xi.registerCommand({
  id: "_revealTestInExplorer",
  handler: async (e, t, n) => {
    e.get(Tct).reveal.set(typeof t == "string" ? t : t.extId, void 0), e.get(Oc).openView("workbench.view.testing", n);
  }
}), xi.registerCommand({
  id: "testing.startContinuousRunFromExtension",
  handler: async (e, t, n) => {
    const i = e.get(J2),
      r = e.get(LS).collection,
      s = i.getControllerProfiles(t.controllerId).find(a => a.profileId === t.profileId);
    if (!s?.supportsContinuousRun) return;
    const o = e.get(vxe);
    for (const a of n) {
      const c = r.getNodeById(a.extId);
      c && SWe(s, c) && o.start([s], c.item.extId);
    }
  }
}), xi.registerCommand({
  id: "testing.stopContinuousRunFromExtension",
  handler: async (e, t) => {
    const n = e.get(vxe);
    for (const i of t) n.stop(i.extId);
  }
}), xi.registerCommand({
  id: "vscode.peekTestError",
  handler: async (e, t) => {
    const n = e.get(XF).getStateById(t);
    if (!n) return !1;
    const [i, r] = n,
      s = e.get(yFe);
    if (s.tryPeekFirstError(i, r)) return !0;
    for (const o of i.tests) if (RS.compare(r.item.extId, o.item.extId) === 2 && s.tryPeekFirstError(i, o)) return !0;
    return !1;
  }
}), xi.registerCommand({
  id: "vscode.revealTest",
  handler: async (e, t, n) => {
    const i = e.get(LS).collection.getNodeById(t);
    if (!i) return;
    const r = e.get(Wn),
      s = e.get(Mi),
      o = e.get(zs),
      {
        range: a,
        uri: c
      } = i.item;
    if (!c) return;
    const l = e.get(E0a).getDecoratedTestPosition(c, t) || a?.getStartPosition();
    e.get(Tct).reveal.set(t, void 0), e.get(yFe).closeAllPeeks();
    let u = !0;
    try {
      (await s.stat(c)).isFile || (u = !1);
    } catch {}
    if (!u) {
      await r.executeCommand(Vkr, c);
      return;
    }
    await o.open(l ? c.with({
      fragment: `L${l.lineNumber}:${l.column}`
    }) : c, {
      openToSide: n?.openToSide,
      editorOptions: {
        preserveFocus: n?.preserveFocus
      }
    });
  }
}), xi.registerCommand({
  id: "vscode.runTestsById",
  handler: async (e, t, ...n) => {
    const i = e.get(LS);
    await s1a(e.get(LS).collection, e.get(Om), n, r => i.runTests({
      group: t,
      tests: r
    }));
  }
}), xi.registerCommand({
  id: "vscode.testing.getControllersWithTests",
  handler: async e => [...e.get(LS).collection.rootItems].filter(n => n.children.size > 0).map(n => n.controllerId)
}), xi.registerCommand({
  id: "vscode.testing.getTestsInFile",
  handler: async (e, t) => [...e.get(LS).collection.getNodeByUrl(t)].map(i => RS.split(i.item.extId))
}), yn.as(gu.Configuration).registerConfiguration(Oak), I(), Mn(), un(Tct, L0a, 1), un(yFe, nIr, 1), I(), ut(), pr(), Uu(), ni(), I(), ut(), zo(), Xn(), tc(), OA(), I(), Xn(), nt(), jr(), Wi(), mpe(), Ir(), UDo(), Mn(), YE(), we(), Ct();
var jXn = vn("IDefaultLogLevelsService"),
  b1a = class extends Ee {
    constructor(e, t, n, i, r) {
      super(), this.environmentService = e, this.fileService = t, this.jsonEditingService = n, this.logService = i, this.loggerService = r, this._onDidChangeDefaultLogLevels = this._register(new be()), this.onDidChangeDefaultLogLevels = this._onDidChangeDefaultLogLevels.event;
    }
    async getDefaultLogLevels() {
      const e = await this._parseLogLevelsFromArgv();
      return {
        default: e?.default ?? this._getDefaultLogLevelFromEnv(),
        extensions: e?.extensions ?? this._getExtensionsDefaultLogLevelsFromEnv()
      };
    }
    async getDefaultLogLevel(e) {
      const t = (await this._parseLogLevelsFromArgv()) ?? {};
      return e ? (e = e.toLowerCase(), this._getDefaultLogLevel(t, e)) : this._getDefaultLogLevel(t);
    }
    async setDefaultLogLevel(e, t) {
      const n = (await this._parseLogLevelsFromArgv()) ?? {};
      if (t) {
        t = t.toLowerCase();
        const i = this._getDefaultLogLevel(n, t);
        n.extensions = n.extensions ?? [];
        const r = n.extensions.find(([o]) => o === t);
        r ? r[1] = e : n.extensions.push([t, e]), await this._writeLogLevelsToArgv(n);
        const s = [...this.loggerService.getRegisteredLoggers()].filter(o => o.extensionId && o.extensionId.toLowerCase() === t);
        for (const {
          resource: o
        } of s) this.loggerService.getLogLevel(o) === i && this.loggerService.setLogLevel(o, e);
      } else {
        const i = this._getDefaultLogLevel(n);
        n.default = e, await this._writeLogLevelsToArgv(n), this.loggerService.getLogLevel() === i && this.loggerService.setLogLevel(e);
      }
      this._onDidChangeDefaultLogLevels.fire();
    }
    _getDefaultLogLevel(e, t) {
      if (t) {
        const n = e.extensions?.find(([i]) => i === t);
        if (n) return n[1];
      }
      return e.default ?? V$c(this.environmentService);
    }
    async _writeLogLevelsToArgv(e) {
      const t = [];
      dm(e.default) || t.push(Qfe(e.default));
      for (const [n, i] of e.extensions ?? []) t.push(`${n}=${Qfe(i)}`);
      await this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["log-level"],
        value: t.length ? t : void 0
      }], !0);
    }
    async _parseLogLevelsFromArgv() {
      const e = {
          extensions: []
        },
        t = await this._readLogLevelsFromArgv();
      for (const n of t) {
        const i = mKt.exec(n);
        if (i && i[1] && i[2]) {
          const r = Z_n(i[2]);
          dm(r) || e.extensions?.push([i[1].toLowerCase(), r]);
        } else {
          const r = Z_n(n);
          dm(r) || (e.default = r);
        }
      }
      return !dm(e.default) || e.extensions?.length ? e : void 0;
    }
    async _readLogLevelsFromArgv() {
      try {
        const e = await this.fileService.readFile(this.environmentService.argvResource),
          t = jk(e.value.toString());
        return ns(t["log-level"]) ? [t["log-level"]] : Array.isArray(t["log-level"]) ? t["log-level"] : [];
      } catch (e) {
        ZO(e) !== 1 && this.logService.error(e);
      }
      return [];
    }
    _getDefaultLogLevelFromEnv() {
      return V$c(this.environmentService);
    }
    _getExtensionsDefaultLogLevelsFromEnv() {
      const e = [];
      for (const [t, n] of this.environmentService.extensionLogLevel ?? []) {
        const i = Z_n(n);
        dm(i) || e.push([t, i]);
      }
      return e;
    }
  };
b1a = re([C(0, nr), C(1, Mi), C(2, KZ), C(3, Gn), C(4, c1)], b1a), un(jXn, b1a, 1), Si(), Ar(), we();
var nje = class extends dr {
  constructor(e, t, n, i, r, s) {
    super(e, t), this.quickInputService = n, this.loggerService = i, this.outputService = r, this.defaultLogLevelsService = s;
  }
  async run() {
    const e = await this.selectLogLevelOrChannel();
    e !== null && (lki(e) ? this.loggerService.setLogLevel(e) : await this.setLogLevelForChannel(e));
  }
  async selectLogLevelOrChannel() {
    const e = await this.defaultLogLevelsService.getDefaultLogLevels(),
      t = [],
      n = [],
      i = this.loggerService.getLogLevel();
    for (const s of this.outputService.getChannelDescriptors()) {
      if (!this.outputService.canSetLogLevel(s)) continue;
      const o = INe(s) ? [s.source] : xNe(s) ? s.source : [];
      if (!o.length) continue;
      const a = o.reduce((l, u) => Math.min(l, this.loggerService.getLogLevel(u.resource) ?? i), i),
        c = {
          id: s.id,
          label: s.label,
          description: a !== i ? this.getLabel(a) : void 0,
          channel: s
        };
      s.extensionId ? t.push(c) : n.push(c);
    }
    const r = [];
    return r.push({
      type: "separator",
      label: k(7545, null)
    }), r.push(...this.getLogLevelEntries(e.default, this.loggerService.getLogLevel(), !0)), t.length && (r.push({
      type: "separator",
      label: k(7546, null)
    }), r.push(...t.sort((s, o) => s.label.localeCompare(o.label)))), r.push({
      type: "separator",
      label: k(7547, null)
    }), r.push(...n.sort((s, o) => s.label.localeCompare(o.label))), new Promise((s, o) => {
      const a = new We(),
        c = a.add(this.quickInputService.createQuickPick({
          useSeparators: !0
        }));
      c.placeholder = k(7548, null), c.items = r;
      let l;
      a.add(c.onDidTriggerItemButton(u => {
        c.hide(), this.defaultLogLevelsService.setDefaultLogLevel(u.item.level);
      })), a.add(c.onDidAccept(u => {
        l = c.selectedItems[0], c.hide();
      })), a.add(c.onDidHide(() => {
        const u = l ? l.level ?? l : null;
        a.dispose(), s(u);
      })), c.show();
    });
  }
  async setLogLevelForChannel(e) {
    const t = await this.defaultLogLevelsService.getDefaultLogLevels(),
      n = t.extensions.find(r => r[0] === e.channel.extensionId?.toLowerCase())?.[1] ?? t.default,
      i = this.getLogLevelEntries(n, this.outputService.getLogLevel(e.channel) ?? n, !!e.channel.extensionId);
    return new Promise((r, s) => {
      const o = new We(),
        a = o.add(this.quickInputService.createQuickPick());
      a.placeholder = e ? k(7549, null, e?.label) : k(7550, null), a.items = i, a.activeItems = i.filter(l => l.level === this.loggerService.getLogLevel());
      let c;
      o.add(a.onDidTriggerItemButton(l => {
        a.hide(), this.defaultLogLevelsService.setDefaultLogLevel(l.item.level, e.channel.extensionId);
      })), o.add(a.onDidAccept(l => {
        c = a.selectedItems[0], a.hide();
      })), o.add(a.onDidHide(() => {
        c && this.outputService.setLogLevel(e.channel, c.level), o.dispose(), r();
      })), a.show();
    });
  }
  getLogLevelEntries(e, t, n) {
    const i = n ? {
      iconClass: Ft.asClassName(Oe.checkAll),
      tooltip: k(7551, null)
    } : void 0;
    return [{
      label: this.getLabel(Nh.Trace, t),
      level: Nh.Trace,
      description: this.getDescription(Nh.Trace, e),
      buttons: i && e !== Nh.Trace ? [i] : void 0
    }, {
      label: this.getLabel(Nh.Debug, t),
      level: Nh.Debug,
      description: this.getDescription(Nh.Debug, e),
      buttons: i && e !== Nh.Debug ? [i] : void 0
    }, {
      label: this.getLabel(Nh.Info, t),
      level: Nh.Info,
      description: this.getDescription(Nh.Info, e),
      buttons: i && e !== Nh.Info ? [i] : void 0
    }, {
      label: this.getLabel(Nh.Warning, t),
      level: Nh.Warning,
      description: this.getDescription(Nh.Warning, e),
      buttons: i && e !== Nh.Warning ? [i] : void 0
    }, {
      label: this.getLabel(Nh.Error, t),
      level: Nh.Error,
      description: this.getDescription(Nh.Error, e),
      buttons: i && e !== Nh.Error ? [i] : void 0
    }, {
      label: this.getLabel(Nh.Off, t),
      level: Nh.Off,
      description: this.getDescription(Nh.Off, e),
      buttons: i && e !== Nh.Off ? [i] : void 0
    }];
  }
  getLabel(e, t) {
    const n = Grs(e).value;
    return e === t ? `$(check) ${n}` : n;
  }
  getDescription(e, t) {
    return t === e ? k(7552, null) : void 0;
  }
};
nje.ID = "workbench.action.setLogLevel", nje.TITLE = De(7553, "Set Log Level..."), nje = re([C(2, Vs), C(3, c1), C(4, Vk), C(5, jXn)], nje), ms(), OA(), we(), Xn(), nt(), Ct(), dn(), lc(), ul(), hi(), di(), jr(), Ye(class extends vt {
  constructor() {
    super({
      id: nje.ID,
      title: nje.TITLE,
      category: Kn.Developer,
      f1: !0
    });
  }
  run(e) {
    return e.get(wt).createInstance(nje, nje.ID, nje.TITLE.value).run();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.setDefaultLogLevel",
      title: De(7543, "Set Default Log Level"),
      category: Kn.Developer
    });
  }
  run(e, t, n) {
    return e.get(jXn).setDefaultLogLevel(t, n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: pyr,
      title: De(7544, "Show Window Log"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    t.get(Vk).showChannel(hyr);
  }
});
var y1a = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.loggerService = e, this.contextKeyService = t, this.uriIdentityService = n, this.environmentService = i, this.workspaceContextService = r, this.contextKeys = new Xes(), this.outputChannelRegistry = yn.as(o9.OutputChannels);
    const s = Z$c.bindTo(t);
    s.set(Qfe(e.getLogLevel())), this._register(e.onDidChangeLogLevel(o => {
      lki(o) && s.set(Qfe(e.getLogLevel()));
    })), this.onDidAddLoggers(e.getRegisteredLoggers()), this._register(e.onDidChangeLoggers(({
      added: o,
      removed: a
    }) => {
      this.onDidAddLoggers(o), this.onDidRemoveLoggers(a);
    })), this._register(e.onDidChangeVisibility(([o, a]) => {
      const c = e.getRegisteredLogger(o);
      c && (a ? this.registerLogChannel(c) : this.deregisterLogChannel(c));
    })), this._register(It.filter(t.onDidChangeContext, o => o.affectsSome(this.contextKeys))(() => this.onDidChangeContext()));
  }
  get shouldUseWorkspaceScopedChannelIds() {
    return this.environmentService.isGlass === !0;
  }
  getWorkspaceScopedChannelWorkspaceId() {
    return this.shouldUseWorkspaceScopedChannelIds ? this.workspaceContextService.getWorkspace().id : void 0;
  }
  getChannelWorkspaceId(e) {
    return e.workspaceId ?? this.getWorkspaceScopedChannelWorkspaceId();
  }
  getWorkspaceScopedChannelId(e, t) {
    return Jbe(e, t);
  }
  onDidAddLoggers(e) {
    for (const t of e) {
      if (t.when) {
        const n = he.deserialize(t.when);
        if (n) {
          for (const i of n.keys()) this.contextKeys.add(i);
          if (!this.contextKeyService.contextMatchesRules(n)) continue;
        }
      }
      t.hidden || this.registerLogChannel(t);
    }
  }
  onDidChangeContext() {
    for (const e of this.loggerService.getRegisteredLoggers()) e.when && (this.contextKeyService.contextMatchesRules(he.deserialize(e.when)) ? this.registerLogChannel(e) : this.deregisterLogChannel(e));
  }
  onDidRemoveLoggers(e) {
    for (const t of e) {
      if (t.when) {
        const n = he.deserialize(t.when);
        if (n) for (const i of n.keys()) this.contextKeys.delete(i);
      }
      this.deregisterLogChannel(t);
    }
  }
  registerLogChannel(e) {
    if (e.group) {
      this.registerCompoundLogChannel(e.group.id, e.group.name, e);
      return;
    }
    const t = this.getChannelWorkspaceId(e),
      n = this.getWorkspaceScopedChannelId(e.id, t),
      i = this.outputChannelRegistry.getChannel(n);
    if (i && INe(i) && this.uriIdentityService.extUri.isEqual(i.source.resource, e.resource)) return;
    const r = this.outputChannelRegistry.getChannel(n),
      s = r && INe(r) && r.source.resource.scheme === ft.vscodeRemote ? this.loggerService.getRegisteredLogger(r.source.resource) : void 0;
    s && this.deregisterLogChannel(s);
    const o = r && e.resource.scheme === ft.vscodeRemote,
      a = o ? this.getWorkspaceScopedChannelId(`${e.id}.remote`, t) : n,
      c = o ? k(7542, null, e.name ?? e.id) : e.name ?? e.id,
      l = {
        id: a,
        label: c,
        source: {
          resource: e.resource
        },
        log: !0,
        extensionId: e.extensionId,
        workspaceId: t
      };
    a === n ? this.outputChannelRegistry.replaceOrRegisterChannel(l) : this.outputChannelRegistry.registerChannel(l);
  }
  registerCompoundLogChannel(e, t, n) {
    const i = this.getChannelWorkspaceId(n),
      r = this.getWorkspaceScopedChannelId(e, i),
      s = this.outputChannelRegistry.getChannel(r),
      o = {
        resource: n.resource,
        name: n.name ?? n.id
      };
    if (s) {
      if (xNe(s) && !s.source.some(({
        resource: a
      }) => this.uriIdentityService.extUri.isEqual(a, n.resource))) this.outputChannelRegistry.updateChannelSources(r, [...s.source, o]);else if (!xNe(s)) {
        const a = INe(s) && !this.uriIdentityService.extUri.isEqual(s.source.resource, n.resource) ? [s.source, o] : [o];
        this.outputChannelRegistry.replaceOrRegisterChannel({
          id: r,
          label: t,
          log: !0,
          source: a,
          workspaceId: i
        });
      }
    } else this.outputChannelRegistry.registerChannel({
      id: r,
      label: t,
      log: !0,
      source: [o],
      workspaceId: i
    });
  }
  deregisterLogChannel(e) {
    const t = this.getChannelWorkspaceId(e);
    if (e.group) {
      const n = this.getWorkspaceScopedChannelId(e.group.id, t),
        i = this.outputChannelRegistry.getChannel(n);
      i && xNe(i) && this.outputChannelRegistry.updateChannelSources(n, i.source.filter(({
        resource: r
      }) => !this.uriIdentityService.extUri.isEqual(r, e.resource)));
    } else this.outputChannelRegistry.removeChannel(this.getWorkspaceScopedChannelId(e.id, t)), this.outputChannelRegistry.removeChannel(this.getWorkspaceScopedChannelId(`${e.id}.remote`, t));
  }
};
y1a = re([C(0, c1), C(1, Tn), C(2, xa), C(3, nr), C(4, ei)], y1a), yn.as(Mu.Workbench).registerWorkbenchContribution(y1a, 3), I(), ni(), Qt(), Wi(), di(), ut(), Uu(), Fo(), tc(), dn(), ea(), FUn(), wi(), $i(), jr(), Tu();
async function fuk(e) {
  const t = e.get(Tn),
    n = e.get(Yo),
    i = t.getContextKeyValue("inQuickInput");
  n.trackEvent("rules.create", {
    source: i ? "command_palette" : "settings"
  }), await e.get(YYt).openCreateRuleComposer("command_palette");
}
var vuk = class extends vt {
  constructor() {
    super({
      id: "workbench.action.newCursorRule",
      title: {
        value: k(7698, null),
        original: "New Cursor Rule"
      },
      category: Kn.File,
      f1: !0
    });
  }
  async run(e) {
    await fuk(e);
  }
};
Ye(vuk);
async function lMm(e, t) {
  const n = t.get(Mi),
    i = t.get(ei),
    r = t.get(Vs),
    s = t.get(hn),
    o = t.get(ql),
    a = t.get(nr),
    c = t.get(Wn);
  let l;
  if (e) {
    const g = await o.userHome({
      preferLocal: !0
    });
    l = Ae.joinPath(g, ".cursor", "commands");
  } else {
    const g = i.getWorkspace();
    if (!g.folders.length) return;
    l = Ae.joinPath(g.folders[0].uri, ".cursor", "commands");
  }
  const u = await r.input({
    title: k(7699, null),
    placeHolder: k(7700, null),
    prompt: k(7701, null),
    validateInput: async g => {
      if (!g) return k(7702, null);
      if (!/^[a-z0-9-]+$/.test(g)) return k(7703, null);
      const f = Ae.joinPath(l, `${g}.md`);
      return (await n.exists(f)) ? k(7704, null) : null;
    }
  });
  if (!u) return;
  (await n.exists(l)) || (await n.createFolder(l));
  const h = Ae.joinPath(l, `${u}.md`),
    p = `# ${u}

Write your command content here.

This command will be available in chat with /${u}
`;
  if (await n.writeFile(h, Ai.fromString(p)), a.isGlass) {
    await c.executeCommand("glass.openFileInStableTab", {
      uri: h.toJSON()
    });
    return;
  }
  await s.openEditor({
    resource: h
  });
}
var _uk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.newProjectCursorCommand",
        title: {
          value: k(7705, null),
          original: "New Project Cursor Command"
        },
        category: Kn.File,
        f1: !0
      });
    }
    async run(e) {
      await lMm(!1, e);
    }
  },
  buk = class extends vt {
    constructor() {
      super({
        id: "workbench.action.newUserCursorCommand",
        title: {
          value: k(7706, null),
          original: "New User Cursor Command"
        },
        category: Kn.File,
        f1: !0
      });
    }
    async run(e) {
      await lMm(!0, e);
    }
  };
Ye(_uk), Ye(buk), I(), pr(), W0(), GUn(), wm(), Nc(), qx(), nt(), we(), ms(), I(), we(), Sn(), us(), Nd(), cw(), Si(), hh(), eF();
var S1a = class extends Ee {
  constructor(e, t, n) {
    super(), this._lifecycleService = e, this._configService = t, this._themeService = n, this._register(this._configService.onDidChangeConfiguration(i => {
      i.affectsConfiguration("workbench.iconTheme") && this.updateStyleSheet();
    })), this._register(this._themeService.onDidColorThemeChange(() => {
      this.updateStyleSheet();
    })), this.updateStyleSheet();
  }
  dispose() {
    super.dispose(), this._styleElement = void 0;
  }
  get styleElement() {
    return this._styleElement || (this._styleElement = pS(), this._styleElement.className = "plan-file-icons", this._register(en(() => this._styleElement?.remove()))), this._styleElement;
  }
  async updateStyleSheet() {
    await this._lifecycleService.when(1);
    const e = [];
    if (this._configService.getValue("workbench.iconTheme") !== null) {
      const n = u0e().getIcon(Oe.library.id);
      if (n) {
        const r = this._themeService.getProductIconTheme().getIcon(n);
        r && e.push(`.monaco-workbench .show-file-icons .plan-file-icon.file-icon::before {
							content: ${y$(r.fontCharacter)} !important;
							font-family: ${y$(r.font?.id ?? "codicon")} !important;
							font-size: 14px !important;
							color: var(--cursor-bg-yellow-primary) !important;
							background-image: none !important;
							padding-left: 2px;
							padding-right: 4px;
						}`);
      }
    }
    this.styleElement.textContent = e.join(`
`);
  }
};
S1a = re([C(0, Ed), C(1, qt), C(2, Gr)], S1a), wF(), Tu(), I(), we(), nt(), Gc(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Si(), Ui(), I(), Ve(), mi(), ti(), xo(), hm(), Yy(), $N(), v0(), ho(), nIe();
function yuk(e) {
  const t = xr(),
    [n, i] = $t(!1),
    {
      presentation: r
    } = QXp({}),
    s = Bk(t.experimentService.getFeatureGateProperty("model_picker_max_badge")),
    o = p8n("model_picker_hover_options", n),
    [a, c] = jF(t.storageService, "planExecUseChatModel"),
    {
      seenNewParameterValueKeys: l,
      onMarkNewParameterValueSeen: u,
      selectedDismissibleModelBadgeKeys: h,
      onMarkDismissibleModelBadgeSelected: p
    } = ksa(t.storageService);
  let g = [],
    f = [];
  const v = He(() => {
      const X = e.composerDataHandle?.()?.data.modelConfig,
        K = te => t.modelConfigService.fixupModelConfigForCurrentFlag(te);
      if (X?.modelName || X?.selectedModels?.length) return K(X);
      const Q = t.reactiveStorageService.applicationUserPersistentStorage.aiSettings.modelConfig.composer ?? {
        modelName: "default"
      };
      return K(Q);
    }),
    b = He(() => {
      const Z = v(),
        X = t.modelConfigService.getAvailableDefaultModels();
      let K,
        Q = [];
      if (Z?.selectedModels && Z.selectedModels.length > 0) {
        const ee = Z.selectedModels[0];
        K = ee.modelId, Q = ee.parameters ?? [];
      } else K = Z?.modelName ?? "default";
      if (K === "default" || K.toLowerCase() === "default") return {
        displayName: "Auto",
        triggerDisplayName: "Auto"
      };
      const te = X.find(ee => ee.name === K);
      if (te && te.variants && te.variants.length > 0 && Q.length > 0) {
        const ee = F3i(te, Q);
        return {
          displayName: ee?.displayName ?? te.clientDisplayName ?? K,
          triggerDisplayName: ee?.displayNameOutsidePicker ?? ee?.displayName ?? te.inputboxShortModelName ?? te.clientDisplayName ?? K
        };
      }
      return {
        displayName: te?.clientDisplayName ?? K,
        triggerDisplayName: te?.inputboxShortModelName ?? te?.clientDisplayName ?? K
      };
    }),
    y = He(() => {
      const Z = t.modelConfigService.getAvailableDefaultModels(),
        X = t.reactiveStorageService.applicationUserPersistentStorage.aiSettings,
        K = X.modelOverrideEnabled ?? [],
        Q = X.modelOverrideDisabled ?? [];
      let te = Tsa(Z, K, Q, !1);
      const {
          displayName: ee,
          triggerDisplayName: ne
        } = b(),
        oe = `<span style="display: flex; align-items: baseline; width: 100%; min-width: 0; gap: 8px;"><span style="flex: 1; overflow: hidden; white-space: nowrap; min-width: 0; mask-image: linear-gradient(to right, #000 0, #000 calc(100% - 15px), transparent 100%);">${ee}</span><span class="ui-model-picker__display-name-hidden" style="flex-shrink: 0; color: var(--cursor-text-primary)">Inherit</span></span>`,
        le = [{
          name: WWe,
          defaultOn: !0,
          clientDisplayName: oe,
          inputboxShortModelName: "Inherit",
          parameterDefinitions: [],
          tooltipData: {
            markdownContent: `**Inherit Agent Model**

Use the existing agent model to build the plan.`
          },
          variants: [{
            displayName: oe,
            suppressNameOverflowFade: !0,
            displayNameOutsidePicker: ne,
            parameterValues: [],
            isMaxMode: !1,
            isDefaultNonMaxConfig: !0
          }]
        }, ...te];
      return nZp(le, g, !0) ? g : (g = le, le);
    }),
    w = He(() => a() ?? !0 ? v()?.maxMode ?? !1 : t.modelConfigService.getModelConfig("plan-execution")?.maxMode ?? !1),
    E = (Z, X) => iZp(Z, X, K => t.modelConfigService.getModelParameterPreferences(K)?.parameters, new Set([WWe]), w()),
    x = He(() => {
      const Z = Q => tZp(Q, f) ? f : (f = Q, Q);
      if (a() ?? !0) return Z([{
        modelId: WWe,
        count: 1,
        parameters: []
      }]);
      const K = t.modelConfigService.getModelConfig("plan-execution");
      if (K.selectedModels && K.selectedModels.length > 0) {
        const Q = jSr(K.selectedModels),
          te = w(),
          ee = y(),
          ne = Q.map(oe => {
            if (oe.parameters.length === 0) return {
              ...oe,
              parameters: []
            };
            const ce = ee.find(le => le.name === oe.modelId);
            return ce ? {
              ...oe,
              parameters: k1e(ce, oe.parameters, te)
            } : oe;
          });
        return Z(ne);
      }
      if (K.modelName && K.modelName !== "default") {
        const Q = y();
        return Z([{
          modelId: K.modelName,
          count: 1,
          parameters: E(K.modelName, Q)
        }]);
      }
      return Z([{
        modelId: WWe,
        count: 1,
        parameters: []
      }]);
    }),
    A = He(() => {
      if (a() ?? !0) return !1;
      const X = t.modelConfigService.getModelConfig("plan-execution");
      return y().find(Q => Q.name === "default") ? X?.modelName === "default" : !1;
    }),
    M = He(() => s() && w()),
    D = (Z, X) => {
      bh(() => {
        const K = Z[0];
        if (!K || K.modelId === WWe) c(!0);else {
          c(!1);
          const Q = {
            maxMode: X,
            selectedModels: VSr(Z)
          };
          t.modelConfigService.setModelConfig("plan-execution", Q);
        }
      }), e.onSelectionChange?.();
    },
    L = Z => {
      bh(() => {
        if (!Z) {
          const X = t.modelConfigService.getModelConfig("plan-execution");
          if (X.modelName === "default" || X.selectedModels?.[0]?.modelId === "default") {
            const Q = y(),
              te = Q.find(ee => ee.name !== "default" && ee.name !== WWe);
            if (te) {
              c(!1);
              const ee = E(te.name, Q),
                ne = w();
              t.modelConfigService.setModelConfig("plan-execution", {
                maxMode: ne,
                selectedModels: [{
                  modelId: te.name,
                  parameters: ee
                }]
              });
            } else c(!0);
          }
        }
      }), e.onSelectionChange?.();
    },
    O = Z => {
      bh(() => {
        (a() ?? !0) || t.modelConfigService.setModelConfig("plan-execution", {
          maxMode: Z
        });
      }), e.onSelectionChange?.();
    },
    F = Z => {
      e.onHandleReady?.(Z);
    },
    H = (Z, X) => {
      Z !== WWe && t.modelConfigService.setModelParameterPreferences(Z, X);
    },
    B = He(() => {
      const Z = t.modelConfigService.getAllModelParameterPreferences(),
        X = {};
      for (const [K, Q] of Object.entries(Z)) K !== WWe && (X[K] = Q?.parameters);
      return X;
    }),
    G = Z => {
      Z !== WWe && t.modelConfigService.clearModelParameterPreferences(Z);
    },
    j = () => {
      t.commandService.executeCommand(cR, "models");
    },
    q = He(() => e.displayConfiguration ?? t.modelConfigService.getModelPickerDisplayConfiguration()),
    z = Z => {
      Csa(t.analyticsService, "plan_execution", Z);
    },
    Y = He(() => {
      const Z = y(),
        X = x(),
        K = A(),
        Q = w();
      return {
        models: Z,
        initialSelections: X,
        initialAutoMode: K,
        initialMaxMode: Q,
        onSelectionChange: D,
        onAutoModeChange: L,
        onMaxModeChange: O,
        onParameterPreferencesChange: H,
        savedModelParameters: B(),
        seenNewParameterValueKeys: l(),
        onMarkNewParameterValueSeen: u,
        selectedDismissibleModelBadgeKeys: h(),
        onMarkDismissibleModelBadgeSelected: p,
        onClearParameterPreferences: G,
        placement: e.placement ?? "top-end",
        onHandleReady: F,
        onOpenChange: i,
        onClose: e.onClose,
        onAddModels: j,
        showMaxBadgeInTrigger: M(),
        showModelOptionsOnHover: o(),
        enableMultiModel: e.enableMultiModel ?? !1,
        initialMultiModelMode: e.enableMultiModel ?? !1,
        maxModelCount: e.maxModelCount ?? (e.enableMultiModel ? 3 : 1),
        maxModeControlPolicy: g7n({
          hideMaxToggle: !1,
          isLocalMode: Dc.localMode,
          isMaxModeRequired: !1,
          shouldConfirmMaxMode: !1
        }),
        displayConfiguration: q(),
        onInteraction: z,
        presentation: r()
      };
    });
  return _e(aj, {
    reactComponent: KSr,
    get reactProps() {
      return Y();
    },
    get portalRoot() {
      return t.portalElement;
    }
  });
}
I(), ti(), ho(), ZG();
function uMm(e) {
  return e.path.match(/\/([^/]+)\.plan\.md$/)?.[1];
}