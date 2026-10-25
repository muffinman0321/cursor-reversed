var vtr = class extends xX {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f) {
    super(vtr.ID, t, e, l), this.contextKeyService = n, this._extensionsWorkbenchService = i, this._extensionService = r, this._notificationService = s, this._contextMenuService = o, this._instantiationService = a, this._labelService = c, this._environmentService = u, this._clipboardService = d, this._extensionFeaturesManagementService = h, this._hoverService = p, this._menuService = f, this._list = null, this._elements = null, this._updateSoon = this._register(new Wu(() => this._updateExtensions(), 200)), this._register(this._extensionService.onDidChangeExtensionsStatus(() => this._updateSoon.schedule())), this._register(this._extensionFeaturesManagementService.onDidChangeAccessData(() => this._updateSoon.schedule())), this._updateExtensions();
  }
  async _updateExtensions() {
    this._elements = await this._resolveExtensions(), this._list?.splice(0, this._list.length, this._elements);
  }
  async _resolveExtensions() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const t = this._extensionService.extensions.filter(u => !!u.main || !!u.browser),
      e = new D4(),
      n = await this._extensionsWorkbenchService.queryLocal();
    for (const u of n) e.set(u.identifier.id, u);
    const i = this._extensionService.getExtensionsStatus(),
      r = new D4(),
      s = this._getProfileInfo();
    if (s) {
      let u = s.startTime;
      for (let d = 0, h = s.deltas.length; d < h; d++) {
        const p = s.ids[d],
          f = s.deltas[d];
        let g = r.get(p);
        g || (g = [], r.set(p, g)), g.push(u), u = u + f, g.push(u);
      }
    }
    let o = [];
    for (let u = 0, d = t.length; u < d; u++) {
      const h = t[u];
      let p = null;
      if (s) {
        const f = r.get(h.identifier) || [];
        let g = 0;
        for (let _ = 0, b = f.length / 2; _ < b; _++) {
          const y = f[2 * _],
            S = f[2 * _ + 1];
          g += S - y;
        }
        p = {
          segments: f,
          totalTime: g
        };
      }
      o[u] = {
        originalIndex: u,
        description: h,
        marketplaceInfo: e.get(h.identifier),
        status: i[h.identifier.value],
        profileInfo: p || void 0,
        unresponsiveProfile: this._getUnresponsiveProfile(h.identifier)
      };
    }
    o = o.filter(u => u.status.activationStarted);
    const a = u => u.unresponsiveProfile === s,
      l = u => u.profileInfo?.totalTime ?? 0,
      c = u => (u.status.activationTimes?.codeLoadingTime ?? 0) + (u.status.activationTimes?.activateCallTime ?? 0);
    return o = o.sort((u, d) => a(u) || a(d) ? +a(d) - +a(u) : l(u) || l(d) ? l(d) - l(u) : c(u) || c(d) ? c(d) - c(u) : u.originalIndex - d.originalIndex), o;
  }
  createEditor(t) {
    t.classList.add("runtime-extensions-editor");
    const e = "runtimeExtensionElementTemplate",
      n = new class {
        getHeight(r) {
          return 70;
        }
        getTemplateId(r) {
          return e;
        }
      }(),
      i = {
        templateId: e,
        renderTemplate: r => {
          const s = gr(r, wi(".extension")),
            o = gr(s, wi(".icon-container")),
            a = gr(o, wi("img.icon")),
            l = gr(s, wi("div.desc")),
            c = gr(l, wi(".header-container")),
            u = gr(c, wi(".header")),
            d = gr(u, wi("div.name")),
            h = gr(u, wi("span.version")),
            p = gr(l, wi("div.msg")),
            f = new cR(l);
          f.onDidRun(({
            error: S
          }) => S && this._notificationService.error(S));
          const g = gr(s, wi(".time")),
            _ = gr(g, wi("div.activation-time")),
            b = gr(g, wi("div.profile-time"));
          return {
            root: r,
            element: s,
            icon: a,
            name: d,
            version: h,
            actionbar: f,
            activationTime: _,
            profileTime: b,
            msgContainer: p,
            disposables: [f],
            elementDisposables: []
          };
        },
        renderElement: (r, s, o) => {
          o.elementDisposables = Bc(o.elementDisposables), o.root.classList.toggle("odd", s % 2 === 1), o.elementDisposables.push(si(o.icon, "error", () => o.icon.src = r.marketplaceInfo?.iconUrlFallback || UPi, {
            once: !0
          })), o.icon.src = r.marketplaceInfo?.iconUrl || UPi, o.icon.complete ? o.icon.style.visibility = "inherit" : (o.icon.style.visibility = "hidden", o.icon.onload = () => o.icon.style.visibility = "inherit"), o.name.textContent = (r.marketplaceInfo?.displayName || r.description.identifier.value).substr(0, 50), o.version.textContent = r.description.version;
          const a = r.status.activationTimes;
          if (a) {
            const h = a.codeLoadingTime + a.activateCallTime;
            o.activationTime.textContent = a.activationReason.startup ? `Startup Activation: ${h}ms` : `Activation: ${h}ms`;
          } else o.activationTime.textContent = "Activating...";
          o.actionbar.clear();
          const l = this._createSlowExtensionAction(r);
          if (l && o.actionbar.push(l, {
            icon: !1,
            label: !0
          }), TC(r.status.runtimeErrors)) {
            const h = this._createReportExtensionIssueAction(r);
            h && o.actionbar.push(h, {
              icon: !1,
              label: !0
            });
          }
          let c;
          if (a) {
            const h = a.activationReason.extensionId.value,
              p = a.activationReason.activationEvent;
            if (p === "*") c = D(6190, null, h);else if (/^workspaceContains:/.test(p)) {
              const f = p.substr(18);
              f.indexOf("*") >= 0 || f.indexOf("?") >= 0 ? c = D(6191, null, f, h) : c = D(6192, null, f, h);
            } else if (/^workspaceContainsTimeout:/.test(p)) {
              const f = p.substr(25);
              c = D(6193, null, f, h);
            } else if (p === "onStartupFinished") c = D(6194, null, h);else if (/^onLanguage:/.test(p)) {
              const f = p.substr(11);
              c = D(6195, null, f, h);
            } else c = D(6196, null, p, h);
          } else c = D(6197, null);
          if (o.elementDisposables.push(this._hoverService.setupManagedHover(m2("mouse"), o.activationTime, c)), ay(o.msgContainer), this._getUnresponsiveProfile(r.description.identifier)) {
            const h = wi("span", void 0, ...O6(" $(alert) Unresponsive")),
              p = D(6198, null);
            o.elementDisposables.push(this._hoverService.setupManagedHover(m2("mouse"), h, p)), o.msgContainer.appendChild(h);
          }
          if (TC(r.status.runtimeErrors)) {
            const h = r.status.runtimeErrorsTotalCount,
              p = h > r.status.runtimeErrors.length,
              f = D(p ? 6199 : 6200, null, h),
              g = wi("span", void 0, ...O6(`$(bug) ${f}`));
            o.msgContainer.appendChild(g);
          }
          if (r.status.messages && r.status.messages.length > 0) {
            const h = wi("span", void 0, ...O6(`$(alert) ${r.status.messages[0].message}`));
            o.msgContainer.appendChild(h);
          }
          let u = null;
          if (r.status.runningLocation && r.status.runningLocation.equals(new t2t(0))) u = "$(globe) web worker";else if (r.description.extensionLocation.scheme === Mt.vscodeRemote) {
            const h = this._labelService.getHostLabel(Mt.vscodeRemote, this._environmentService.remoteAuthority);
            h ? u = `$(remote) ${h}` : u = `$(remote) ${r.description.extensionLocation.authority}`;
          } else r.status.runningLocation && r.status.runningLocation.affinity > 0 && (u = r.status.runningLocation instanceof t2t ? `$(globe) web worker ${r.status.runningLocation.affinity + 1}` : `$(server-process) local process ${r.status.runningLocation.affinity + 1}`);
          if (u) {
            const h = wi("span", void 0, ...O6(u));
            o.msgContainer.appendChild(h);
          }
          const d = Ui.as(wK.ExtensionFeaturesRegistry).getExtensionFeatures();
          for (const h of d) {
            const p = this._extensionFeaturesManagementService.getAccessData(r.description.identifier, h.id);
            if (p) {
              const f = p?.current?.status;
              if (f && (o.msgContainer.appendChild(wi("span", void 0, `${h.label}: `)), o.msgContainer.appendChild(wi("span", void 0, ...O6(`$(${f.severity === ii.Error ? aTI.id : lTI.id}) ${f.message}`)))), p?.accessTimes.length > 0) {
                const g = wi("span", void 0, `${D(6201, null, h.label, p.accessTimes.length)}${p.current ? D(6202, null, p.current.accessTimes.length) : ""}`);
                if (p.current) {
                  const _ = D(6203, null, IY(p.current.lastAccessed, !0, !0));
                  o.elementDisposables.push(this._hoverService.setupManagedHover(m2("mouse"), g, _));
                }
                o.msgContainer.appendChild(g);
              }
            }
          }
          r.profileInfo ? o.profileTime.textContent = `Profile: ${(r.profileInfo.totalTime / 1e3).toFixed(2)}ms` : o.profileTime.textContent = "";
        },
        disposeTemplate: r => {
          r.disposables = Bc(r.disposables), r.elementDisposables = Bc(r.elementDisposables);
        }
      };
    this._list = this._register(this._instantiationService.createInstance(nit, "RuntimeExtensions", t, n, [i], {
      multipleSelectionSupport: !1,
      setRowLineHeight: !1,
      horizontalScrolling: !1,
      overrideStyles: {
        listBackground: Jk
      },
      accessibilityProvider: new class {
        getWidgetAriaLabel() {
          return D(6204, null);
        }
        getAriaLabel(r) {
          return r.description.name;
        }
      }()
    })), this._list.splice(0, this._list.length, this._elements || void 0), this._list.onContextMenu(r => {
      if (!r.element) return;
      const s = [];
      s.push(new rl("runtimeExtensionsEditor.action.copyId", D(6205, null, r.element.description.identifier.value), void 0, !0, () => {
        this._clipboardService.writeText(r.element.description.identifier.value);
      }));
      const o = this._createReportExtensionIssueAction(r.element);
      o && s.push(o), s.push(new Qh()), r.element.marketplaceInfo && (s.push(new rl("runtimeExtensionsEditor.action.disableWorkspace", D(6206, null), void 0, !0, () => this._extensionsWorkbenchService.setEnablement(r.element.marketplaceInfo, 10))), s.push(new rl("runtimeExtensionsEditor.action.disable", D(6207, null), void 0, !0, () => this._extensionsWorkbenchService.setEnablement(r.element.marketplaceInfo, 9)))), s.push(new Qh());
      const a = this._menuService.getMenuActions(Nt.ExtensionEditorContextMenu, this.contextKeyService);
      s.push(...$2r(a).secondary), this._contextMenuService.showContextMenu({
        getAnchor: () => r.anchor,
        getActions: () => s
      });
    });
  }
  layout(t) {
    this._list?.layout(t.height);
  }
};
vtr.ID = "workbench.editor.runtimeExtensions", vtr = Ae([F(1, Ul), F(2, Dr), F(3, O$), F(4, nd), F(5, $r), F(6, Og), F(7, _n), F(8, yi), F(9, Kp), F(10, cs), F(11, Wf), F(12, HBc), F(13, iv), F(14, Db)], vtr), E(), Rr(), Sn();
var Ksy = "workbench.extensions.profileSavePath";
function Sqx(t, e, n) {
  const i = e.get(Ksy, -1);
  return i ? js(st.file(i), t) : js(n, "Downloads", t);
}
function kqx(t, e) {
  e.store(Ksy, Dc(t).fsPath, -1, 1);
}
F$(), E(), Lt(), gu(), Sn(), ba(), ds(), kc();
var Gan = class extends rl {
  constructor(t, e, n) {
    super(Gan._id, Gan._label, "extension-action report-issue"), this.extension = t, this.commandService = e, this.openerService = n, this.enabled = t.isBuiltin || !!t.repository && !!t.repository.url;
  }
  async run() {
    const t = this.extension.bugs?.url,
      e = this.extension.repository?.url;
    if (!this.extension.isBuiltin && (t || e)) {
      await this.openerService.open(st.parse(t || e));
      return;
    }
    await this.commandService.executeCommand(Dni);
  }
};
Gan._id = "workbench.extensions.action.reportExtensionIssue", Gan._label = D(6845, null), Gan = Ae([F(1, sr), F(2, oc)], Gan), E(), au(), gu(), Sn(), kt(), Lt(), fo(), Rr(), _d(), kc(), fs(), za();
var Ysy = class {
    static fromExtension(t) {
      let e;
      if (t.bugs && typeof t.bugs.url == "string") {
        const n = st.parse(t.bugs.url),
          i = /\/([^/]+)\/([^/]+)\/issues\/?$/.exec(t.bugs.url);
        i && (e = {
          base: n.with({
            path: null,
            fragment: null,
            query: null
          }).toString(!0),
          owner: i[1],
          repo: i[2]
        });
      }
      if (!e && t.repository && typeof t.repository.url == "string") {
        const n = st.parse(t.repository.url),
          i = /\/([^/]+)\/([^/]+)(\.git)?$/.exec(t.repository.url);
        i && (e = {
          base: n.with({
            path: null,
            fragment: null,
            query: null
          }).toString(!0),
          owner: i[1],
          repo: i[2]
        });
      }
      return e && e.base.indexOf("github") === -1 && (e = void 0), e;
    }
  },
  _mu = class extends rl {
    constructor(t, e, n) {
      super("report.slow", D(6904, null), "extension-action report-issue"), this.extension = t, this.profile = e, this._instantiationService = n, this.enabled = !!Ysy.fromExtension(t);
    }
    async run() {
      const t = await this._instantiationService.invokeFunction(wqx, this.extension, this.profile);
      t && (await t.run());
    }
  };
_mu = Ae([F(2, _n)], _mu);
async function wqx(t, e, n) {
  const i = Ysy.fromExtension(e);
  if (!i) return;
  const r = t.get(D1e),
    s = t.get(_n),
    o = `https://api.github.com/search/issues?q=is:issue+state:open+in:title+repo:${i.owner}/${i.repo}+%22Extension+causes+high+cpu+load%22`;
  let a;
  try {
    a = await r.request({
      url: o
    }, Qs.None);
  } catch {
    return;
  }
  const l = await $Vs(a);
  if (!l) return;
  const c = JSON.parse(l);
  if (!(!c || typeof c.total_count != "number")) return c.total_count === 0 ? s.createInstance(bmu, e, i, n) : s.createInstance(ymu, e, i, n);
}
var bmu = class extends rl {
  constructor(t, e, n, i, r, s, o, a, l) {
    super("report.slow", D(6905, null)), this.extension = t, this.repoInfo = e, this.profile = n, this._dialogService = i, this._openerService = r, this._productService = s, this._nativeHostService = o, this._environmentService = a, this._fileService = l;
  }
  async run() {
    if (this.profile.kind !== "cpu") return;
    const t = uWn.rewriteAbsolutePaths(this.profile.data, "pii_removed"),
      e = js(this._environmentService.tmpDir, `${this.extension.identifier.value}-unresponsive.cpuprofile.txt`);
    await this._fileService.writeFile(e, Ar.fromString(JSON.stringify(t, void 0, 4)));
    const n = await this._nativeHostService.getOSProperties(),
      i = encodeURIComponent("Extension causes high cpu load"),
      r = `${n.type} ${n.arch} ${n.release}`,
      s = `:warning: Make sure to **attach** this file from your *home*-directory:
:warning:\`${e}\`

Find more details here: https://github.com/microsoft/vscode/wiki/Explain-extension-causes-high-cpu-load`,
      o = encodeURIComponent(`- Issue Type: \`Performance\`
- Extension Name: \`${this.extension.name}\`
- Extension Version: \`${this.extension.version}\`
- OS Version: \`${r}\`
- Cursor version: \`${this._productService.version}\`
- VS Code version: \`${this._productService.vscodeVersion}\`

${s}`),
      a = `${this.repoInfo.base}/${this.repoInfo.owner}/${this.repoInfo.repo}/issues/new/?body=${o}&title=${i}`;
    this._openerService.open(st.parse(a)), this._dialogService.info(D(6906, null), D(6907, null, e.fsPath));
  }
};
bmu = Ae([F(3, ud), F(4, oc), F(5, _c), F(6, Ah), F(7, wb), F(8, Vr)], bmu);
var ymu = class extends rl {
  constructor(t, e, n, i, r, s, o) {
    super("show.slow", D(6908, null)), this.extension = t, this.repoInfo = e, this.profile = n, this._dialogService = i, this._openerService = r, this._environmentService = s, this._fileService = o;
  }
  async run() {
    if (this.profile.kind !== "cpu") return;
    const t = uWn.rewriteAbsolutePaths(this.profile.data, "pii_removed"),
      e = js(this._environmentService.tmpDir, `${this.extension.identifier.value}-unresponsive.cpuprofile.txt`);
    await this._fileService.writeFile(e, Ar.fromString(JSON.stringify(t, void 0, 4)));
    const n = `${this.repoInfo.base}/${this.repoInfo.owner}/${this.repoInfo.repo}/issues?utf8=\u2713&q=is%3Aissue+state%3Aopen+%22Extension+causes+high+cpu+load%22`;
    this._openerService.open(st.parse(n)), this._dialogService.info(D(6909, null), D(6910, null, e.fsPath));
  }
};
ymu = Ae([F(3, ud), F(4, oc), F(5, wb), F(6, Vr)], ymu);
var hZe = Qn("extensionHostProfileService"),
  qan = new pn("profileSessionState", "none"),
  _tr = new pn("extensionHostProfileRecorded", !1),
  $7 = (t => (t[t.None = 0] = "None", t[t.Starting = 1] = "Starting", t[t.Running = 2] = "Running", t[t.Stopping = 3] = "Stopping", t))($7 || {}),
  pZe = class extends vtr {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p, f, g) {
      super(t, e, n, i, r, s, o, a, l, c, u, d, p, f, g), this._extensionHostProfileService = h, this._profileInfo = this._extensionHostProfileService.lastProfile, this._extensionsHostRecorded = _tr.bindTo(n), this._profileSessionState = qan.bindTo(n), this._register(this._extensionHostProfileService.onDidChangeLastProfile(() => {
        this._profileInfo = this._extensionHostProfileService.lastProfile, this._extensionsHostRecorded.set(!!this._profileInfo), this._updateExtensions();
      })), this._register(this._extensionHostProfileService.onDidChangeState(() => {
        const _ = this._extensionHostProfileService.state;
        this._profileSessionState.set($7[_].toLowerCase());
      }));
    }
    _getProfileInfo() {
      return this._profileInfo;
    }
    _getUnresponsiveProfile(t) {
      return this._extensionHostProfileService.getUnresponsiveProfile(t);
    }
    _createSlowExtensionAction(t) {
      return t.unresponsiveProfile ? this._instantiationService.createInstance(_mu, t.description, t.unresponsiveProfile) : null;
    }
    _createReportExtensionIssueAction(t) {
      return t.marketplaceInfo ? this._instantiationService.createInstance(Gan, t.description) : null;
    }
  };
pZe = Ae([F(1, Ul), F(2, Dr), F(3, O$), F(4, nd), F(5, $r), F(6, Og), F(7, _n), F(8, yi), F(9, Kp), F(10, cs), F(11, Wf), F(12, hZe), F(13, HBc), F(14, iv), F(15, Db)], pZe);
var Smu = class Tbu extends ln {
  constructor() {
    super({
      id: Tbu.ID,
      title: {
        value: Tbu.LABEL,
        original: "Start Extension Host CPU Profiler"
      },
      category: Zi.Developer,
      f1: !0,
      icon: yt.circleFilled,
      menu: [{
        id: Nt.EditorTitle,
        when: ft.and(X4.isEqualTo(pZe.ID), qan.notEqualsTo("running")),
        group: "navigation"
      }, {
        id: Nt.ExtensionEditorContextMenu,
        when: qan.notEqualsTo("running"),
        group: "profiling"
      }]
    });
  }
  async run(e) {
    await e.get(hZe).startProfiling();
  }
};
Smu.ID = "workbench.extensions.action.extensionHostProfile", Smu.LABEL = D(6911, null);
var Cqx = Smu,
  kmu = class Ebu extends ln {
    constructor() {
      super({
        id: Ebu.ID,
        title: {
          value: Ebu.LABEL,
          original: "Start Extension Host Heap Allocation Profiler"
        },
        category: Zi.Developer,
        f1: !0,
        icon: yt.circleFilled,
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(X4.isEqualTo(pZe.ID), qan.notEqualsTo("running")),
          group: "navigation"
        }, {
          id: Nt.ExtensionEditorContextMenu,
          when: qan.notEqualsTo("running"),
          group: "profiling"
        }]
      });
    }
    async run(e) {
      await e.get(hZe).startProfiling("heap");
    }
  };
kmu.ID = "workbench.extensions.action.extensionHostHeapProfile", kmu.LABEL = D(6912, null);
var Tqx = kmu,
  Xsy = class Fgy extends ln {
    constructor() {
      super({
        id: Fgy.ID,
        title: {
          value: D(6913, null),
          original: "Start Current Workspace Extension Host CPU Profiler"
        },
        category: Zi.Developer,
        f1: !1
      });
    }
    async run(e) {
      await e.get(hZe).startCurrentWorkspaceProfiling();
    }
  };
Xsy.ID = "workbench.extensions.action.startCurrentWorkspaceExtensionHostProfile";
var Eqx = Xsy,
  Qsy = class Bgy extends ln {
    constructor() {
      super({
        id: Bgy.ID,
        title: {
          value: D(6914, null),
          original: "Start Current Workspace Extension Host Heap Allocation Profiler"
        },
        category: Zi.Developer,
        f1: !1
      });
    }
    async run(e) {
      await e.get(hZe).startCurrentWorkspaceProfiling("heap");
    }
  };
Qsy.ID = "workbench.extensions.action.startCurrentWorkspaceExtensionHostHeapProfile";
var Iqx = Qsy,
  Zsy = class Ugy extends ln {
    constructor() {
      super({
        id: Ugy.ID,
        title: {
          value: D(6915, null),
          original: "Start Remote Server CPU Profiler"
        },
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(e) {
      await e.get(hZe).startRemoteAgentProfiling();
    }
  };
Zsy.ID = "workbench.extensions.action.startRemoteAgentProfile";
var xqx = Zsy,
  wmu = class Ibu extends ln {
    constructor() {
      super({
        id: Ibu.ID,
        title: {
          value: Ibu.LABEL,
          original: "Stop Extension Host Profile"
        },
        icon: yt.debugStop,
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(X4.isEqualTo(pZe.ID), qan.isEqualTo("running")),
          group: "navigation"
        }, {
          id: Nt.ExtensionEditorContextMenu,
          when: qan.isEqualTo("running"),
          group: "profiling"
        }]
      });
    }
    run(e) {
      return e.get(hZe).stopProfiling(), Promise.resolve();
    }
  };
wmu.ID = "workbench.extensions.action.stopExtensionHostProfile", wmu.LABEL = D(6916, null);
var Aqx = wmu,
  Cmu = class xbu extends ln {
    constructor() {
      super({
        id: xbu.ID,
        title: {
          value: xbu.LABEL,
          original: "Open Extension Host Profile"
        },
        precondition: _tr,
        icon: yt.graph,
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(X4.isEqualTo(pZe.ID)),
          group: "navigation"
        }, {
          id: Nt.ExtensionEditorContextMenu,
          when: _tr,
          group: "profiling"
        }]
      });
    }
    async run(e) {
      const n = e.get(hZe),
        i = e.get(sr),
        r = e.get(mr);
      !n.lastProfileSavedTo && !n.lastHeapProfileSavedTo && (await i.executeCommand(Emu.ID));
      const s = n.lastProfileSavedTo ?? n.lastHeapProfileSavedTo;
      s && (await r.openEditor({
        resource: s,
        options: {
          revealIfOpened: !0,
          override: n.lastProfileSavedTo ? "jsProfileVisualizer.cpuprofile.table" : void 0
        }
      }, _2));
    }
  };
Cmu.LABEL = D(6917, null), Cmu.ID = "workbench.extensions.action.openExtensionHostProfile";
var Rqx = Cmu,
  Tmu = class Abu extends ln {
    constructor() {
      super({
        id: Abu.ID,
        title: {
          value: Abu.LABEL,
          original: "Save Extension Host Profile"
        },
        precondition: _tr,
        icon: yt.saveAll,
        menu: [{
          id: Nt.EditorTitle,
          when: ft.and(X4.isEqualTo(pZe.ID)),
          group: "navigation"
        }, {
          id: Nt.ExtensionEditorContextMenu,
          when: _tr,
          group: "profiling"
        }]
      });
    }
    async run(e) {
      const n = e.get(cs),
        i = e.get(hZe),
        r = e.get(Vr),
        s = e.get(Zy),
        o = e.get(yi),
        a = e.get(yd),
        l = i.lastProfile;
      if (!l) return;
      const c = l.kind === "cpu",
        u = new Date().toISOString().replace(/[\-:]/g, ""),
        d = c ? `CPU-${u}.cpuprofile` : `HEAP-${u}.heapprofile`,
        h = Sqx(d, o, await a.userHome({
          preferLocal: !0
        })),
        p = await s.showSaveDialog({
          title: D(6919, null),
          availableFileSystems: [Mt.file],
          defaultUri: h,
          filters: [{
            name: c ? "CPU Profiles (DevTools trace saved alongside)" : "Heap Allocation Profiles",
            extensions: c ? ["cpuprofile", "txt"] : ["heapprofile", "txt"]
          }]
        });
      if (!p) return;
      kqx(p, o);
      let f = p.fsPath;
      n.isBuilt && (f = f + ".txt"), c ? await this._saveCpuProfile(l.data, l.memoryTimeline, f, n.isBuilt, i, r) : await this._saveHeapProfile(l.heapProfile, f, n.isBuilt, i, r);
    }
    async _saveCpuProfile(e, n, i, r, s, o) {
      const a = r ? uWn.rewriteAbsolutePaths(e, "piiRemoved") : e,
        l = st.file(i);
      if (s.lastProfileSavedTo = l, await o.writeFile(l, Ar.fromString(JSON.stringify(a, null, "	"))), !n) return;
      const c = st.file(this._sidecarPath(i, ".memory-timeline.json"));
      s.lastMemoryTimelineSavedTo = c, await o.writeFile(c, Ar.fromString(JSON.stringify(n, null, "	")));
      const u = yqx(a, n),
        d = st.file(this._sidecarPath(i, ".trace.json"));
      s.lastMemoryTraceSavedTo = d, await o.writeFile(d, Ar.fromString(JSON.stringify(u, null, "	")));
    }
    async _saveHeapProfile(e, n, i, r, s) {
      if (!e) return;
      const o = i ? uWn.rewriteAbsolutePathsInHeapProfile(e, "piiRemoved") : e,
        a = st.file(n);
      r.lastHeapProfileSavedTo = a, await s.writeFile(a, Ar.fromString(JSON.stringify(o, null, "	")));
    }
    _sidecarPath(e, n) {
      const i = e.endsWith(".txt"),
        r = i ? e.slice(0, -4) : e,
        s = [".cpuprofile", ".heapprofile"];
      let o = r;
      for (const a of s) if (r.endsWith(a)) {
        o = r.slice(0, -a.length);
        break;
      }
      return i ? `${o}${n}.txt` : `${o}${n}`;
    }
  };
Tmu.LABEL = D(6918, null), Tmu.ID = "workbench.extensions.action.saveExtensionHostProfile";
var Emu = Tmu;
Gu();
var Pqx = class extends ln {
    constructor() {
      super({
        id: "workbench.extensions.action.devtoolsExtensionHost",
        title: xt(6859, "Open Developer Tools for Extension Host"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(nd),
        n = t.get(Ah),
        i = t.get(Pl),
        r = await e.getInspectPorts(1, !0);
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
          placeHolder: D(6848, null),
          matchOnDetail: !0
        });
      if (o) {
        const a = o.portInfo;
        n.openDevToolsWindow(a.devtoolsUrl);
      }
    }
  },
  Mqx = class extends ln {
    constructor() {
      super({
        id: "workbench.extensions.action.devtoolsCursorAlwaysLocalExtensionHost",
        title: xt(6860, "Open Developer Tools for Cursor Always Local Extension Host"),
        category: Zi.Developer,
        f1: !0
      });
    }
    async run(t) {
      const e = t.get(nd),
        n = t.get(Ah),
        r = (await e.getInspectPorts(1, !0)).find(s => s.devtoolsUrl && s.devtoolsLabel?.includes("cursor-always-local"));
      if (!r) {
        console.log("[devtoolsCursorAlwaysLocalExtensionHost] cursor-always-local extension host not found.");
        return;
      }
      n.openDevToolsWindow(r.devtoolsUrl);
    }
  },
  Dqx = class extends ln {
    constructor() {
      super({
        id: "workbench.extensions.action.debugExtensionHost",
        title: {
          value: D(6849, null),
          original: "Start Debugging Extension Host In New Window"
        },
        category: Zi.Developer,
        f1: !0,
        icon: yt.debugStart,
        menu: {
          id: Nt.EditorTitle,
          when: X4.isEqualTo(pZe.ID),
          group: "navigation"
        }
      });
    }
    run(t) {
      const e = t.get(Ah),
        n = t.get(ud),
        i = t.get(nd),
        r = t.get(_c),
        s = t.get(_n),
        o = t.get(Ec);
      i.getInspectPorts(1, !1).then(async a => {
        if (a.length === 0) {
          (await n.confirm({
            message: D(6850, null),
            detail: D(6851, null, r.nameLong),
            primaryButton: D(6852, null)
          })).confirmed && (await e.relaunch({
            addArgs: [`--inspect-extensions=${pWn()}`]
          }));
          return;
        }
        a.length > 1 && console.warn("There are multiple extension hosts available for debugging. Picking the first one..."), s.createInstance(btr).storeDebugOnNewWindow(a[0].port), o.openWindow();
      });
    }
  },
  Nqx = class extends ln {
    constructor() {
      super({
        id: "workbench.extensions.action.debugCursorAlwaysLocalExtensionHost",
        title: {
          value: D(6853, null),
          original: "Start Debugging Cursor Always Local Extension Host In New Window"
        },
        category: Zi.Developer,
        f1: !0
      });
    }
    run(t) {
      const e = t.get(Ah),
        n = t.get(ud),
        i = t.get(nd),
        r = t.get(_c),
        s = t.get(_n),
        o = t.get(Ec);
      i.getInspectPorts(1, !1).then(async a => {
        const l = a.find(u => u.devtoolsLabel?.includes("cursor-always-local"));
        if (!l) {
          (await n.confirm({
            message: D(6854, null),
            detail: D(6855, null, r.nameLong),
            primaryButton: D(6856, null)
          })).confirmed && (await e.relaunch({
            addArgs: [`--inspect-extensions=${pWn()}`]
          }));
          return;
        }
        s.createInstance(btr).storeDebugOnNewWindow(l.port), o.openWindow();
      });
    }
  },
  btr = class {
    constructor(t) {
      this._storageService = t;
    }
    storeDebugOnNewWindow(t) {
      this._storageService.store("debugExtensionHost.debugPort", t, -1, 1);
    }
    getAndDeleteDebugPortIfSet() {
      const t = this._storageService.getNumber("debugExtensionHost.debugPort", -1);
      return t !== void 0 && this._storageService.remove("debugExtensionHost.debugPort", -1), t;
    }
  };
btr = Ae([F(0, yi)], btr);
var Imu = class extends at {
  constructor(t, e, n) {
    super(), this._debugService = t, this._instantiationService = e;
    const r = this._instantiationService.createInstance(btr).getAndDeleteDebugPortIfSet();
    r !== void 0 && n.withProgress({
      location: 15,
      title: D(6857, null)
    }, async s => {
      await this._debugService.startDebugging(void 0, {
        type: "node",
        name: D(6858, null),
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
Imu = Ae([F(0, zzi), F(1, _n), F(2, HS)], Imu), E(), qn(), Ns(), bi(), qt(), Ve(), Lt(), ds(), _d(), M0(), kt(), Gs(), au(), Gu(), $o(), id(), E(), cve(), id(), Yi(), Sn(), Nse();
var xmu = class {
  constructor(t, e, n, i, r) {
    this._host = t, this._port = e, this._kind = n, this._extensionService = i, this._profilingService = r;
  }
  async start() {
    const t = Date.now() * 1e3,
      e = await this._profilingService.startProfiling({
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
      stop: aZ(async () => {
        const {
          cpuProfile: n,
          heapProfile: i,
          memoryTimeline: r
        } = await this._profilingService.stopProfilingWithHeap(e);
        if (!n) return this._createHeapProfile(i, t, Date.now() * 1e3);
        await this._extensionService.whenInstalledExtensionsRegistered();
        const s = this._extensionService.extensions;
        return this._distill(n, s, r);
      })
    };
  }
  _createHeapProfile(t, e, n) {
    return {
      kind: "heap",
      startTime: e,
      endTime: n,
      deltas: [],
      ids: [],
      heapProfile: t,
      getAggregatedTimes: () => new Map()
    };
  }
  _distill(t, e, n) {
    const i = dz.forUris();
    for (const f of e) f.extensionLocation.scheme === Mt.file && i.set(st.file(f.extensionLocation.fsPath), f);
    const r = t.nodes,
      s = new Map(),
      o = new Map();
    for (const f of r) s.set(f.id, f);
    function a(f, g) {
      if (g) {
        if (g === "self" && f.callFrame.url) {
          let _;
          try {
            _ = i.findSubstr(st.parse(f.callFrame.url));
          } catch {}
          _ && (g = _.identifier.value);
        }
      } else switch (f.callFrame.functionName) {
        case "(root)":
          break;
        case "(program)":
          g = "program";
          break;
        case "(garbage collector)":
          g = "gc";
          break;
        default:
          g = "self";
          break;
      }
      if (o.set(f.id, g), f.children) for (const _ of f.children) {
        const b = s.get(_);
        b && a(b, g);
      }
    }
    a(r[0], null);
    const l = t.samples || [],
      c = t.timeDeltas || [],
      u = [],
      d = [];
    let h = 0,
      p;
    for (let f = 0; f < l.length; f++) {
      const g = l[f],
        _ = o.get(g);
      _ !== p && (p && (d.push(p), u.push(h)), p = _ ?? void 0, h = 0), h += c[f];
    }
    return p && (d.push(p), u.push(h)), {
      kind: "cpu",
      startTime: t.startTime,
      endTime: t.endTime,
      deltas: u,
      ids: d,
      data: t,
      memoryTimeline: n,
      getAggregatedTimes: () => {
        const f = new Map();
        for (let g = 0; g < d.length; g++) {
          const _ = d[g];
          f.set(_, (f.get(_) || 0) + u[g]);
        }
        return f;
      }
    };
  }
};
xmu = Ae([F(3, nd), F(4, Bno)], xmu), fL(), ao(), If();