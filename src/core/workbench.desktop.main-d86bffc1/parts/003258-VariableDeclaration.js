var A9a = class extends dr {
  constructor(e, t, n, i, r, s, o, a, c) {
    super("report.slow", k(6905, null)), this.extension = e, this.repoInfo = t, this.profile = n, this._dialogService = i, this._openerService = r, this._productService = s, this._nativeHostService = o, this._environmentService = a, this._fileService = c;
  }
  async run() {
    if (this.profile.kind !== "cpu") return;
    const e = ean.rewriteAbsolutePaths(this.profile.data, "pii_removed"),
      t = Zr(this._environmentService.tmpDir, `${this.extension.identifier.value}-unresponsive.cpuprofile.txt`);
    await this._fileService.writeFile(t, Ai.fromString(JSON.stringify(e, void 0, 4)));
    const n = await this._nativeHostService.getOSProperties(),
      i = encodeURIComponent("Extension causes high cpu load"),
      r = `${n.type} ${n.arch} ${n.release}`,
      s = `:warning: Make sure to **attach** this file from your *home*-directory:
:warning:\`${t}\`

Find more details here: https://github.com/microsoft/vscode/wiki/Explain-extension-causes-high-cpu-load`,
      o = encodeURIComponent(`- Issue Type: \`Performance\`
- Extension Name: \`${this.extension.name}\`
- Extension Version: \`${this.extension.version}\`
- OS Version: \`${r}\`
- Cursor version: \`${this._productService.version}\`
- VS Code version: \`${this._productService.vscodeVersion}\`

${s}`),
      a = `${this.repoInfo.base}/${this.repoInfo.owner}/${this.repoInfo.repo}/issues/new/?body=${o}&title=${i}`;
    this._openerService.open(Ae.parse(a)), this._dialogService.info(k(6906, null), k(6907, null, t.fsPath));
  }
};
A9a = re([C(3, Mc), C(4, zs), C(5, Ko), C(6, yd), C(7, yv), C(8, Mi)], A9a);
var R9a = class extends dr {
  constructor(e, t, n, i, r, s, o) {
    super("show.slow", k(6908, null)), this.extension = e, this.repoInfo = t, this.profile = n, this._dialogService = i, this._openerService = r, this._environmentService = s, this._fileService = o;
  }
  async run() {
    if (this.profile.kind !== "cpu") return;
    const e = ean.rewriteAbsolutePaths(this.profile.data, "pii_removed"),
      t = Zr(this._environmentService.tmpDir, `${this.extension.identifier.value}-unresponsive.cpuprofile.txt`);
    await this._fileService.writeFile(t, Ai.fromString(JSON.stringify(e, void 0, 4)));
    const n = `${this.repoInfo.base}/${this.repoInfo.owner}/${this.repoInfo.repo}/issues?utf8=\u2713&q=is%3Aissue+state%3Aopen+%22Extension+causes+high+cpu+load%22`;
    this._openerService.open(Ae.parse(n)), this._dialogService.info(k(6909, null), k(6910, null, t.fsPath));
  }
};
R9a = re([C(3, Mc), C(4, zs), C(5, yv), C(6, Mi)], R9a);
var d3e = vn("extensionHostProfileService"),
  UDt = new Mt("profileSessionState", "none"),
  Jti = new Mt("extensionHostProfileRecorded", !1),
  s3 = (e => (e[e.None = 0] = "None", e[e.Starting = 1] = "Starting", e[e.Running = 2] = "Running", e[e.Stopping = 3] = "Stopping", e))(s3 || {}),
  h3e = class extends Qti {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f, v) {
      super(e, t, n, i, r, s, o, a, c, l, u, h, g, f, v), this._extensionHostProfileService = p, this._profileInfo = this._extensionHostProfileService.lastProfile, this._extensionsHostRecorded = Jti.bindTo(n), this._profileSessionState = UDt.bindTo(n), this._register(this._extensionHostProfileService.onDidChangeLastProfile(() => {
        this._profileInfo = this._extensionHostProfileService.lastProfile, this._extensionsHostRecorded.set(!!this._profileInfo), this._updateExtensions();
      })), this._register(this._extensionHostProfileService.onDidChangeState(() => {
        const b = this._extensionHostProfileService.state;
        this._profileSessionState.set(s3[b].toLowerCase());
      }));
    }
    _getProfileInfo() {
      return this._profileInfo;
    }
    _getUnresponsiveProfile(e) {
      return this._extensionHostProfileService.getUnresponsiveProfile(e);
    }
    _createSlowExtensionAction(e) {
      return e.unresponsiveProfile ? this._instantiationService.createInstance(x9a, e.description, e.unresponsiveProfile) : null;
    }
    _createReportExtensionIssueAction(e) {
      return e.marketplaceInfo ? this._instantiationService.createInstance(BDt, e.description) : null;
    }
  };
h3e = re([C(1, Gr), C(2, Tn), C(3, mh), C(4, Ua), C(5, pi), C(6, Jo), C(7, wt), C(8, _n), C(9, pc), C(10, nr), C(11, Fu), C(12, d3e), C(13, _Ie), C(14, _a), C(15, hu)], h3e);
var M9a = class Q7a extends vt {
  constructor() {
    super({
      id: Q7a.ID,
      title: {
        value: Q7a.LABEL,
        original: "Start Extension Host CPU Profiler"
      },
      category: Kn.Developer,
      f1: !0,
      icon: Oe.circleFilled,
      menu: [{
        id: Le.EditorTitle,
        when: he.and(Uv.isEqualTo(h3e.ID), UDt.notEqualsTo("running")),
        group: "navigation"
      }, {
        id: Le.ExtensionEditorContextMenu,
        when: UDt.notEqualsTo("running"),
        group: "profiling"
      }]
    });
  }
  async run(t) {
    await t.get(d3e).startProfiling();
  }
};
M9a.ID = "workbench.extensions.action.extensionHostProfile", M9a.LABEL = k(6911, null);
var Suw = M9a,
  D9a = class J7a extends vt {
    constructor() {
      super({
        id: J7a.ID,
        title: {
          value: J7a.LABEL,
          original: "Start Extension Host Heap Allocation Profiler"
        },
        category: Kn.Developer,
        f1: !0,
        icon: Oe.circleFilled,
        menu: [{
          id: Le.EditorTitle,
          when: he.and(Uv.isEqualTo(h3e.ID), UDt.notEqualsTo("running")),
          group: "navigation"
        }, {
          id: Le.ExtensionEditorContextMenu,
          when: UDt.notEqualsTo("running"),
          group: "profiling"
        }]
      });
    }
    async run(t) {
      await t.get(d3e).startProfiling("heap");
    }
  };
D9a.ID = "workbench.extensions.action.extensionHostHeapProfile", D9a.LABEL = k(6912, null);
var kuw = D9a,
  xVm = class lig extends vt {
    constructor() {
      super({
        id: lig.ID,
        title: {
          value: k(6913, null),
          original: "Start Current Workspace Extension Host CPU Profiler"
        },
        category: Kn.Developer,
        f1: !1
      });
    }
    async run(t) {
      await t.get(d3e).startCurrentWorkspaceProfiling();
    }
  };
xVm.ID = "workbench.extensions.action.startCurrentWorkspaceExtensionHostProfile";
var wuw = xVm,
  AVm = class uig extends vt {
    constructor() {
      super({
        id: uig.ID,
        title: {
          value: k(6914, null),
          original: "Start Current Workspace Extension Host Heap Allocation Profiler"
        },
        category: Kn.Developer,
        f1: !1
      });
    }
    async run(t) {
      await t.get(d3e).startCurrentWorkspaceProfiling("heap");
    }
  };
AVm.ID = "workbench.extensions.action.startCurrentWorkspaceExtensionHostHeapProfile";
var Cuw = AVm,
  RVm = class dig extends vt {
    constructor() {
      super({
        id: dig.ID,
        title: {
          value: k(6915, null),
          original: "Start Remote Server CPU Profiler"
        },
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(t) {
      await t.get(d3e).startRemoteAgentProfiling();
    }
  };
RVm.ID = "workbench.extensions.action.startRemoteAgentProfile";
var Tuw = RVm,
  P9a = class e$a extends vt {
    constructor() {
      super({
        id: e$a.ID,
        title: {
          value: e$a.LABEL,
          original: "Stop Extension Host Profile"
        },
        icon: Oe.debugStop,
        menu: [{
          id: Le.EditorTitle,
          when: he.and(Uv.isEqualTo(h3e.ID), UDt.isEqualTo("running")),
          group: "navigation"
        }, {
          id: Le.ExtensionEditorContextMenu,
          when: UDt.isEqualTo("running"),
          group: "profiling"
        }]
      });
    }
    run(t) {
      return t.get(d3e).stopProfiling(), Promise.resolve();
    }
  };
P9a.ID = "workbench.extensions.action.stopExtensionHostProfile", P9a.LABEL = k(6916, null);
var Euw = P9a,
  L9a = class t$a extends vt {
    constructor() {
      super({
        id: t$a.ID,
        title: {
          value: t$a.LABEL,
          original: "Open Extension Host Profile"
        },
        precondition: Jti,
        icon: Oe.graph,
        menu: [{
          id: Le.EditorTitle,
          when: he.and(Uv.isEqualTo(h3e.ID)),
          group: "navigation"
        }, {
          id: Le.ExtensionEditorContextMenu,
          when: Jti,
          group: "profiling"
        }]
      });
    }
    async run(t) {
      const n = t.get(d3e),
        i = t.get(Wn),
        r = t.get(hn);
      !n.lastProfileSavedTo && !n.lastHeapProfileSavedTo && (await i.executeCommand(O9a.ID));
      const s = n.lastProfileSavedTo ?? n.lastHeapProfileSavedTo;
      s && (await r.openEditor({
        resource: s,
        options: {
          revealIfOpened: !0,
          override: n.lastProfileSavedTo ? "jsProfileVisualizer.cpuprofile.table" : void 0
        }
      }, cb));
    }
  };
L9a.LABEL = k(6917, null), L9a.ID = "workbench.extensions.action.openExtensionHostProfile";
var Iuw = L9a,
  N9a = class n$a extends vt {
    constructor() {
      super({
        id: n$a.ID,
        title: {
          value: n$a.LABEL,
          original: "Save Extension Host Profile"
        },
        precondition: Jti,
        icon: Oe.saveAll,
        menu: [{
          id: Le.EditorTitle,
          when: he.and(Uv.isEqualTo(h3e.ID)),
          group: "navigation"
        }, {
          id: Le.ExtensionEditorContextMenu,
          when: Jti,
          group: "profiling"
        }]
      });
    }
    async run(t) {
      const n = t.get(nr),
        i = t.get(d3e),
        r = t.get(Mi),
        s = t.get(Uf),
        o = t.get(_n),
        a = t.get(ql),
        c = i.lastProfile;
      if (!c) return;
      const l = c.kind === "cpu",
        u = new Date().toISOString().replace(/[\-:]/g, ""),
        h = l ? `CPU-${u}.cpuprofile` : `HEAP-${u}.heapprofile`,
        p = _uw(h, o, await a.userHome({
          preferLocal: !0
        })),
        g = await s.showSaveDialog({
          title: k(6919, null),
          availableFileSystems: [ft.file],
          defaultUri: p,
          filters: [{
            name: l ? "CPU Profiles (DevTools trace saved alongside)" : "Heap Allocation Profiles",
            extensions: l ? ["cpuprofile", "txt"] : ["heapprofile", "txt"]
          }]
        });
      if (!g) return;
      buw(g, o);
      let f = g.fsPath;
      n.isBuilt && (f = f + ".txt"), l ? await this._saveCpuProfile(c.data, c.memoryTimeline, f, n.isBuilt, i, r) : await this._saveHeapProfile(c.heapProfile, f, n.isBuilt, i, r);
    }
    async _saveCpuProfile(t, n, i, r, s, o) {
      const a = r ? ean.rewriteAbsolutePaths(t, "piiRemoved") : t,
        c = Ae.file(i);
      if (s.lastProfileSavedTo = c, await o.writeFile(c, Ai.fromString(JSON.stringify(a, null, "	"))), !n) return;
      const l = Ae.file(this._sidecarPath(i, ".memory-timeline.json"));
      s.lastMemoryTimelineSavedTo = l, await o.writeFile(l, Ai.fromString(JSON.stringify(n, null, "	")));
      const u = vuw(a, n),
        h = Ae.file(this._sidecarPath(i, ".trace.json"));
      s.lastMemoryTraceSavedTo = h, await o.writeFile(h, Ai.fromString(JSON.stringify(u, null, "	")));
    }
    async _saveHeapProfile(t, n, i, r, s) {
      if (!t) return;
      const o = i ? ean.rewriteAbsolutePathsInHeapProfile(t, "piiRemoved") : t,
        a = Ae.file(n);
      r.lastHeapProfileSavedTo = a, await s.writeFile(a, Ai.fromString(JSON.stringify(o, null, "	")));
    }
    _sidecarPath(t, n) {
      const i = t.endsWith(".txt"),
        r = i ? t.slice(0, -4) : t,
        s = [".cpuprofile", ".heapprofile"];
      let o = r;
      for (const a of s) if (r.endsWith(a)) {
        o = r.slice(0, -a.length);
        break;
      }
      return i ? `${o}${n}.txt` : `${o}${n}`;
    }
  };
N9a.LABEL = k(6918, null), N9a.ID = "workbench.extensions.action.saveExtensionHostProfile";
var O9a = N9a;
tc();
var xuw = class extends vt {
    constructor() {
      super({
        id: "workbench.extensions.action.devtoolsExtensionHost",
        title: De(6859, "Open Developer Tools for Extension Host"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(Ua),
        n = e.get(yd),
        i = e.get(Vs),
        r = await t.getInspectPorts(1, !0);
      if (r.length === 0) {
        console.log("[devtoolsExtensionHost] No extension host inspect ports found.");
        return;
      }
      const s = r.filter(a => a.devtoolsUrl).map(a => ({
          label: a.devtoolsLabel ?? `${a.host}:${a.port}`,
          detail: `${a.host}:${a.port}`,
          portInfo: a
        })),
        o = await i.pick(s, {
          placeHolder: k(6848, null),
          matchOnDetail: !0
        });
      if (o) {
        const a = o.portInfo;
        n.openDevToolsWindow(a.devtoolsUrl);
      }
    }
  },
  Auw = class extends vt {
    constructor() {
      super({
        id: "workbench.extensions.action.devtoolsCursorAlwaysLocalExtensionHost",
        title: De(6860, "Open Developer Tools for Cursor Always Local Extension Host"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(Ua),
        n = e.get(yd),
        r = (await t.getInspectPorts(1, !0)).find(s => s.devtoolsUrl && s.devtoolsLabel?.includes("cursor-always-local"));
      if (!r) {
        console.log("[devtoolsCursorAlwaysLocalExtensionHost] cursor-always-local extension host not found.");
        return;
      }
      n.openDevToolsWindow(r.devtoolsUrl);
    }
  },
  Ruw = class extends vt {
    constructor() {
      super({
        id: "workbench.extensions.action.debugExtensionHost",
        title: {
          value: k(6849, null),
          original: "Start Debugging Extension Host In New Window"
        },
        category: Kn.Developer,
        f1: !0,
        icon: Oe.debugStart,
        menu: {
          id: Le.EditorTitle,
          when: Uv.isEqualTo(h3e.ID),
          group: "navigation"
        }
      });
    }
    run(e) {
      const t = e.get(yd),
        n = e.get(Mc),
        i = e.get(Ua),
        r = e.get(Ko),
        s = e.get(wt),
        o = e.get(ec);
      i.getInspectPorts(1, !1).then(async a => {
        if (a.length === 0) {
          (await n.confirm({
            message: k(6850, null),
            detail: k(6851, null, r.nameLong),
            primaryButton: k(6852, null)
          })).confirmed && (await t.relaunch({
            addArgs: [`--inspect-extensions=${san()}`]
          }));
          return;
        }
        a.length > 1 && console.warn("There are multiple extension hosts available for debugging. Picking the first one..."), s.createInstance(eni).storeDebugOnNewWindow(a[0].port), o.openWindow();
      });
    }
  },
  Muw = class extends vt {
    constructor() {
      super({
        id: "workbench.extensions.action.debugCursorAlwaysLocalExtensionHost",
        title: {
          value: k(6853, null),
          original: "Start Debugging Cursor Always Local Extension Host In New Window"
        },
        category: Kn.Developer,
        f1: !0
      });
    }
    run(e) {
      const t = e.get(yd),
        n = e.get(Mc),
        i = e.get(Ua),
        r = e.get(Ko),
        s = e.get(wt),
        o = e.get(ec);
      i.getInspectPorts(1, !1).then(async a => {
        const c = a.find(u => u.devtoolsLabel?.includes("cursor-always-local"));
        if (!c) {
          (await n.confirm({
            message: k(6854, null),
            detail: k(6855, null, r.nameLong),
            primaryButton: k(6856, null)
          })).confirmed && (await t.relaunch({
            addArgs: [`--inspect-extensions=${san()}`]
          }));
          return;
        }
        s.createInstance(eni).storeDebugOnNewWindow(c.port), o.openWindow();
      });
    }
  },
  eni = class {
    constructor(e) {
      this._storageService = e;
    }
    storeDebugOnNewWindow(e) {
      this._storageService.store("debugExtensionHost.debugPort", e, -1, 1);
    }
    getAndDeleteDebugPortIfSet() {
      const e = this._storageService.getNumber("debugExtensionHost.debugPort", -1);
      return e !== void 0 && this._storageService.remove("debugExtensionHost.debugPort", -1), e;
    }
  };
eni = re([C(0, _n)], eni);
var F9a = class extends Ee {
  constructor(e, t, n) {
    super(), this._debugService = e, this._instantiationService = t;
    const r = this._instantiationService.createInstance(eni).getAndDeleteDebugPortIfSet();
    r !== void 0 && n.withProgress({
      location: 15,
      title: k(6857, null)
    }, async s => {
      await this._debugService.startDebugging(void 0, {
        type: "node",
        name: k(6858, null),
        request: "attach",
        port: r,
        trace: !0,
        resolveSourceMapLocations: null,
        eagerSources: !0,
        timeouts: {
          sourceMapMinPause: 3e4,
          sourceMapCumulativePause: 3e5
        }
      });
    });
  }
};
F9a = re([C(0, nu), C(1, wt), C(2, Om)], F9a), I(), Jt(), ro(), ii(), Ct(), we(), ut(), wi(), jc(), V_(), nt(), tr(), Xa(), tc(), $i(), mc(), I(), gee(), mc(), hi(), Qt(), r$();
var B9a = class {
  constructor(e, t, n, i, r) {
    this._host = e, this._port = t, this._kind = n, this._extensionService = i, this._profilingService = r;
  }
  async start() {
    const e = Date.now() * 1e3,
      t = await this._profilingService.startProfiling({
        host: this._host,
        port: this._port,
        cpu: this._kind === "cpu" ? {
          interval: 100
        } : !1,
        heap: this._kind === "heap" ? {
          samplingInterval: 16384,
          includeObjectsCollectedByMajorGC: !0,
          includeObjectsCollectedByMinorGC: !0
        } : void 0,
        memoryTimeline: this._kind === "cpu" ? {
          interval: 250
        } : void 0
      });
    return {
      stop: f6(async () => {
        const {
          cpuProfile: n,
          heapProfile: i,
          memoryTimeline: r
        } = await this._profilingService.stopProfilingWithHeap(t);
        if (!n) return this._createHeapProfile(i, e, Date.now() * 1e3);
        await this._extensionService.whenInstalledExtensionsRegistered();
        const s = this._extensionService.extensions;
        return this._distill(n, s, r);
      })
    };
  }
  _createHeapProfile(e, t, n) {
    return {
      kind: "heap",
      startTime: t,
      endTime: n,
      deltas: [],
      ids: [],
      heapProfile: e,
      getAggregatedTimes: () => new Map()
    };
  }
  _distill(e, t, n) {
    const i = I6.forUris();
    for (const f of t) f.extensionLocation.scheme === ft.file && i.set(Ae.file(f.extensionLocation.fsPath), f);
    const r = e.nodes,
      s = new Map(),
      o = new Map();
    for (const f of r) s.set(f.id, f);
    function a(f, v) {
      if (v) {
        if (v === "self" && f.callFrame.url) {
          let b;
          try {
            b = i.findSubstr(Ae.parse(f.callFrame.url));
          } catch {}
          b && (v = b.identifier.value);
        }
      } else switch (f.callFrame.functionName) {
        case "(root)":
          break;
        case "(program)":
          v = "program";
          break;
        case "(garbage collector)":
          v = "gc";
          break;
        default:
          v = "self";
          break;
      }
      if (o.set(f.id, v), f.children) for (const b of f.children) {
        const y = s.get(b);
        y && a(y, v);
      }
    }
    a(r[0], null);
    const c = e.samples || [],
      l = e.timeDeltas || [],
      u = [],
      h = [];
    let p = 0,
      g;
    for (let f = 0; f < c.length; f++) {
      const v = c[f],
        b = o.get(v);
      b !== g && (g && (h.push(g), u.push(p)), g = b ?? void 0, p = 0), p += l[f];
    }
    return g && (h.push(g), u.push(p)), {
      kind: "cpu",
      startTime: e.startTime,
      endTime: e.endTime,
      deltas: u,
      ids: h,
      data: e,
      memoryTimeline: n,
      getAggregatedTimes: () => {
        const f = new Map();
        for (let v = 0; v < h.length; v++) {
          const b = h[v];
          f.set(b, (f.get(b) || 0) + u[v]);
        }
        return f;
      }
    };
  }
};
B9a = re([C(3, Ua), C(4, zMr)], B9a), M1(), jr(), Mp();
var U9a = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
    super(), this._extensionService = e, this._editorService = t, this._instantiationService = n, this._nativeHostService = i, this._dialogService = r, this._commandService = s, this._quickInputService = o, this._statusbarService = a, this._productService = c, this._notificationService = l, this._environmentService = u, this._remoteAgentService = h, this._onDidChangeState = this._register(new be()), this.onDidChangeState = this._onDidChangeState.event, this._onDidChangeLastProfile = this._register(new be()), this.onDidChangeLastProfile = this._onDidChangeLastProfile.event, this._unresponsiveProfiles = new CN(), this._state = s3.None, this.profilingStatusBarIndicatorLabelUpdater = this._register(new on()), this.profilingMaxDurationTimeout = this._register(new on()), this._profileStatusTarget = k(6864, null), this._profile = null, this._profileSession = null, this._setState(s3.None), xi.registerCommand("workbench.action.extensionHostProfiler.stop", () => {
      this.stopProfiling(), this._editorService.openEditor(CQn.instance, {
        pinned: !0
      });
    }), xi.registerCommand("workbench.action.extensionHostProfiler.stopAndSave", async () => {
      await this.stopProfilingAndSave();
    });
  }
  get state() {
    return this._state;
  }
  get lastProfile() {
    return this._profile;
  }
  _setState(e) {
    this._state !== e && (this._state = e, this._state === s3.Running ? this.updateProfilingStatusBarIndicator(!0) : (this.profilingMaxDurationTimeout.clear(), this.updateProfilingStatusBarIndicator(!1)), this._onDidChangeState.fire(void 0));
  }
  updateProfilingStatusBarIndicator(e) {
    if (this.profilingStatusBarIndicatorLabelUpdater.clear(), e) {
      const t = this._profileStatusTarget,
        n = {
          name: k(6865, null),
          text: k(6866, null, t),
          showProgress: !0,
          ariaLabel: k(6867, null, t),
          tooltip: k(6868, null),
          command: "workbench.action.extensionHostProfiler.stop"
        },
        i = Date.now(),
        r = pMe(rn, () => {
          this.profilingStatusBarIndicator?.update({
            ...n,
            text: k(6869, null, t, Math.round((new Date().getTime() - i) / 1e3))
          });
        }, 1e3);
      this.profilingStatusBarIndicatorLabelUpdater.value = r, this.profilingStatusBarIndicator ? this.profilingStatusBarIndicator.update(n) : this.profilingStatusBarIndicator = this._statusbarService.addEntry(n, "status.profiler", 1);
    } else this.profilingStatusBarIndicator && (this.profilingStatusBarIndicator.dispose(), this.profilingStatusBarIndicator = void 0);
  }
  async startProfiling(e = "cpu") {
    if (this._state !== s3.None) return !1;
    const [t, n] = await Promise.all([this._extensionService.getExtensionHostsInfo(1, !0), this._extensionService.getExtensionHostsInfo(3, !0)]),
      i = [...t.map(s => this._toQuickPickItem(s)), ...n.map(s => this._toQuickPickItem(s))];
    if (i.length === 0) return (await this._dialogService.confirm({
      type: "info",
      message: k(6870, null),
      detail: k(6871, null, this._productService.nameLong),
      primaryButton: k(6872, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${san()}`]
    }), !1;
    const r = await this._quickInputService.pick(i, {
      placeHolder: k(6873, null),
      matchOnDetail: !0
    });
    return r ? await this._startProfilingHostInfo(r.hostInfo, e) : !1;
  }
  async startCurrentWorkspaceProfiling(e = "cpu") {
    if (this._state !== s3.None) return !1;
    const t = this._environmentService.remoteAuthority ? 3 : 1,
      n = await this._extensionService.getExtensionHostsInfo(t, !0);
    if (n.length === 0) return await this._confirmRestartForCurrentWorkspaceProfiling(t);
    const i = this._pickCurrentWorkspaceHostInfo(n);
    return i || console.warn("[ExtensionHostProfileService] Could not uniquely identify current workspace extension host. Falling back to the first available host."), await this._startProfilingHostInfo(i ?? n[0], e);
  }
  async startRemoteProfiling() {
    if (this._state !== s3.None) return !1;
    const e = (await this._extensionService.getExtensionHostsInfo(3, !0)).map(n => n.inspectInfo);
    return e.length === 0 ? ((await this._dialogService.confirm({
      type: "info",
      message: k(6874, null),
      detail: k(6875, null, this._productService.nameLong),
      primaryButton: k(6876, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${san()}`]
    }), !1) : (e.length > 1 && console.warn("There are multiple remote extension hosts available for profiling. Picking the first one..."), (await this._startProfilingOnInspectInfo(e[0], "cpu")) ? (await this._showRunningNotificationWithStop(k(6877, null)), !0) : !1);
  }
  async startRemoteAgentProfiling() {
    if (this._state !== s3.None) return !1;
    if (!this._environmentService.remoteAuthority) return this._notificationService.info(k(6878, null)), !1;
    this._profileStatusTarget = k(6879, null), this._setState(s3.Starting);
    let e;
    try {
      const t = await this._remoteAgentService.startRemoteAgentCpuProfile();
      if (!t) return this._notificationService.info(k(6880, null)), this._setState(s3.None), !1;
      e = t.sessionId, this._profileSession = {
        stop: async () => {
          const i = await this._remoteAgentService.stopRemoteAgentCpuProfile({
            sessionId: t.sessionId
          });
          if (!i) throw new Error("Remote server CPU profile session ended without a profile.");
          return Duw(i);
        }
      };
      const n = setTimeout(() => {
        this._notificationService.info(k(6881, null)), this.stopProfiling();
      }, t.maxDurationMs);
      return this.profilingMaxDurationTimeout.value = en(() => clearTimeout(n)), this._setState(s3.Running), await this._showRunningNotificationWithStop(k(6882, null)), !0;
    } catch (t) {
      return e && (await this._remoteAgentService.stopRemoteAgentCpuProfile({
        sessionId: e
      }).catch(() => {})), this._profileSession = null, Vr(t), this._setState(s3.None), !1;
    }
  }
  stopProfiling() {
    this._state !== s3.Running || !this._profileSession || (this._setState(s3.Stopping), this._profileSession.stop().then(e => {
      this._setLastProfile(e), this._setState(s3.None);
    }, e => {
      Vr(e), this._setState(s3.None);
    }), this._profileSession = null);
  }
  async stopProfilingAndSave() {
    if (this._state !== s3.Running || !this._profileSession) return;
    const e = this._profileSession;
    this._profileSession = null, this._setState(s3.Stopping);
    try {
      const t = await e.stop();
      this._setLastProfile(t), this._setState(s3.None), await this._commandService.executeCommand(O9a.ID);
    } catch (t) {
      Vr(t), this._setState(s3.None);
    }
  }
  _setLastProfile(e) {
    this._profile = e, this.lastProfileSavedTo = void 0, this.lastHeapProfileSavedTo = void 0, this.lastMemoryTimelineSavedTo = void 0, this.lastMemoryTraceSavedTo = void 0, this._onDidChangeLastProfile.fire(void 0);
  }
  getUnresponsiveProfile(e) {
    return this._unresponsiveProfiles.get(e);
  }
  setUnresponsiveProfile(e, t) {
    this._unresponsiveProfiles.set(e, t), this._setLastProfile(t);
  }
  _toQuickPickItem(e) {
    const t = e.inspectInfo,
      n = e.isRemote ? k(6883, null) : k(6884, null),
      i = e.extHostPid ?? k(6885, null),
      r = this._getHostDescription(e),
      s = this._getLocalHostRole(e);
    return {
      label: e.isRemote ? n : s ? `${n}: ${s}` : n,
      description: r,
      detail: `${n} (PID: ${i}) - ${t.host}:${t.port}`,
      hostInfo: e
    };
  }
  _getLocalHostRole(e) {
    return e.role;
  }
  _getHostDescription(e) {
    const t = e.extensions.filter(n => !n.isBuiltin);
    if (t.length > 0) {
      const n = t.map(r => r.name || r.id).slice(0, 3),
        i = t.length - n.length;
      return i > 0 ? k(6886, null, n.join(", "), i) : k(6887, null, n.join(", "));
    }
    if (e.extensions.length > 0) {
      const n = e.extensions.map(r => r.name || r.id).slice(0, 3),
        i = e.extensions.length - n.length;
      return i > 0 ? k(6888, null, n.join(", "), i) : k(6889, null, n.join(", "));
    }
    return k(6890, null);
  }
  _pickCurrentWorkspaceHostInfo(e) {
    const t = e.find(i => i.role === "user");
    if (t) return t;
    const n = e.find(i => i.role === void 0);
    if (n) return n;
    if (e.length === 1) return e[0];
  }
  async _confirmRestartForCurrentWorkspaceProfiling(e) {
    const t = k(e === 3 ? 6891 : 6892, null);
    return (await this._dialogService.confirm({
      type: "info",
      message: k(6893, null),
      detail: k(6894, null, t, this._productService.nameLong),
      primaryButton: k(6895, null)
    })).confirmed && this._nativeHostService.relaunch({
      addArgs: [`--inspect-extensions=${san()}`]
    }), !1;
  }
  async _startProfilingHostInfo(e, t) {
    if (!(await this._startProfilingOnInspectInfo(e.inspectInfo, t))) return !1;
    const i = this._getRunningMessage(e.isRemote, t);
    return await this._showRunningNotificationWithStop(i), !0;
  }
  async _startProfilingOnInspectInfo(e, t) {
    this._profileStatusTarget = k(6896, null), this._setState(s3.Starting);
    try {
      return this._profileSession = await this._instantiationService.createInstance(B9a, e.host, e.port, t).start(), this._setState(s3.Running), !0;
    } catch (n) {
      return Vr(n), this._setState(s3.None), !1;
    }
  }
  _getRunningMessage(e, t) {
    return k(t === "heap" ? e ? 6897 : 6898 : e ? 6899 : 6900, null);
  }
  async _showRunningNotificationWithStop(e) {
    const t = {
        id: "stopExtensionHostProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          t.enabled = !1, await this.stopProfilingAndSave(), n.close();
        }
      },
      n = await this._notificationService.notify({
        severity: _i.Info,
        message: e,
        progress: {
          infinite: !0
        },
        actions: {
          primary: [t]
        }
      });
  }
};
U9a = re([C(0, Ua), C(1, hn), C(2, wt), C(3, yd), C(4, Mc), C(5, Wn), C(6, Vs), C(7, CS), C(8, Ko), C(9, pi), C(10, nr), C(11, Jd)], U9a);
function Duw(e) {
  const t = e.timeDeltas?.reduce((r, s) => r + s, 0) ?? Math.max(0, e.endTime - e.startTime),
    n = t > 0 ? ["remoteServer"] : [],
    i = t > 0 ? [t] : [];
  return {
    kind: "cpu",
    startTime: e.startTime,
    endTime: e.endTime,
    deltas: i,
    ids: n,
    data: e,
    getAggregatedTimes: () => {
      const r = new Map();
      for (let s = 0; s < n.length; s++) r.set(n[s], i[s]);
      return r;
    }
  };
}
I(), ut(), Wi(), Qt(), hi(), ni(), Bg(), Uu();
var Puw = class extends vt {
    constructor() {
      super({
        id: "workbench.extensions.action.openExtensionsFolder",
        title: De(6902, "Open Extensions Folder"),
        category: WM,
        f1: !0
      });
    }
    async run(e) {
      const t = e.get(yd),
        n = e.get(Mi),
        i = e.get(yv),
        r = Ae.file(i.extensionsPath),
        s = await n.resolve(r);
      let o;
      if (s.children && s.children.length > 0 ? o = s.children[0].resource : o = r, o.scheme === ft.file) return t.showItemInFolder(o.fsPath);
    }
  },
  Luw = class extends vt {
    constructor() {
      super({
        id: "_workbench.extensions.action.cleanUpExtensionsFolder",
        title: De(6903, "Cleanup Extensions Folder"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(e) {
      return e.get(KE).cleanUp();
    }
  };
I(), Lr(), Sn(), Bg(), Xw(), Xn(), ES(), Mp();
var $9a = class {
  constructor(e, t, n, i, r, s, o) {
    this.remoteAgentService = e, this.remoteExtensionsScannerService = t, this.extensionGalleryService = n, this.extensionManagementServerService = i, this.extensionsWorkbenchService = r, this.logService = s, this.configurationService = o, this.installExtensionsIfInstalledLocallyInRemote(), this.installFailedRemoteExtensions();
  }
  async installExtensionsIfInstalledLocallyInRemote() {
    if (!this.remoteAgentService.getConnection()) return;
    if (!this.extensionManagementServerService.remoteExtensionManagementServer) {
      this.logService.error("No remote extension management server available");
      return;
    }
    if (!this.extensionManagementServerService.localExtensionManagementServer) {
      this.logService.error("No local extension management server available");
      return;
    }
    const e = this.configurationService.getValue(NBm);
    if (!e?.length) return;
    const t = await this.extensionsWorkbenchService.queryLocal(this.extensionManagementServerService.localExtensionManagementServer),
      n = await this.extensionsWorkbenchService.queryLocal(this.extensionManagementServerService.remoteExtensionManagementServer),
      i = t.filter(r => e.some(s => Ao(r.identifier, {
        id: s
      }))).filter(r => !n.some(s => Ao(s.identifier, r.identifier)));
    i.length && (await Promise.allSettled(i.map(r => {
      this.extensionsWorkbenchService.installInServer(r, this.extensionManagementServerService.remoteExtensionManagementServer, {
        donotIncludePackAndDependencies: !0
      });
    })));
  }
  async installFailedRemoteExtensions() {
    if (!this.remoteAgentService.getConnection()) return;
    const {
      failed: e
    } = await this.remoteExtensionsScannerService.whenExtensionsReady();
    if (e.length === 0) {
      this.logService.trace("No extensions relayed from server");
      return;
    }
    if (!this.extensionManagementServerService.remoteExtensionManagementServer) {
      this.logService.error("No remote extension management server available");
      return;
    }
    this.logService.info(`Installing '${e.length}' extensions relayed from server`);
    const t = await this.extensionGalleryService.getExtensions(e.map(({
        id: i
      }) => ({
        id: i
      })), ur.None),
      n = [];
    for (const {
      id: i,
      installOptions: r
    } of e) {
      const s = t.find(o => Ao(o.identifier, {
        id: i
      }));
      s ? n.push({
        extension: s,
        options: {
          ...r,
          downloadExtensionsLocally: !0
        }
      }) : this.logService.warn(`Relayed failed extension '${i}' from server is not found in the gallery`);
    }
    n.length && (await Promise.allSettled(n.map(i => this.extensionManagementServerService.remoteExtensionManagementServer.extensionManagementService.installFromGallery(i.extension, i.options))));
  }
};
$9a = re([C(0, Jd), C(1, pzn), C(2, l0), C(3, qM), C(4, mh), C(5, Gn), C(6, qt)], $9a), un(d3e, U9a, 1), yn.as(Bh.EditorPane).registerEditorPane(ZS.create(h3e, h3e.ID, k(6901, null)), [new uc(CQn)]);
var Nuw = class {
  canSerialize(e) {
    return !0;
  }
  serialize(e) {
    return "";
  }
  deserialize(e) {
    return CQn.instance;
  }
};
yn.as(Bh.EditorFactory).registerEditorSerializer(CQn.ID, Nuw);
var H9a = class extends Ee {
  constructor(e, t) {
    super(), t.registerChannel("extensionRecommendationNotification", new fuw(e)), this._register(Ye(Puw)), this._register(Ye(Luw));
  }
};
H9a = re([C(0, qxr), C(1, zje)], H9a);
var W9a = yn.as(Mu.Workbench);
W9a.registerWorkbenchContribution(H9a, 3, {
  disableInGlass: !0
}), W9a.registerWorkbenchContribution($9a, 3), W9a.registerWorkbenchContribution(F9a, 3), Ye(Ruw), Ye(Muw), Ye(Suw), Ye(kuw), Ye(wuw), Ye(Cuw), Ye(Tuw), Ye(Euw), Ye(O9a), Ye(Iuw), Ye(xuw), Ye(Auw), I(), pr(), ms(), I(), ut(), Bg(), Xa(), we(), ni(), py(), jc(), tr(), ES(), Ul(), SC(), nt(), Uu(), Mn(), dn(), pr(), ms(), Vn(), lo(), Qt(), Id(), sf(), wi(), xo();