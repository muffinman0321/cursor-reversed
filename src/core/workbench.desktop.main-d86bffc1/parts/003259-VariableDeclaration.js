var _Dr = vn("ITroubleshootIssueService"),
  bDr = class hig {
    constructor(t, n) {
      this.stage = t, this.profile = n;
    }
    static fromJSON(t) {
      if (t) try {
        const n = JSON.parse(t);
        if ((n.stage === 1 || n.stage === 2) && typeof n.profile == "string") return new hig(n.stage, n.profile);
      } catch {}
    }
  },
  Plt = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
      super(), this.userDataProfileService = e, this.userDataProfilesService = t, this.userDataProfileManagementService = n, this.userDataProfileImportExportService = i, this.dialogService = r, this.extensionBisectService = s, this.notificationService = o, this.extensionManagementService = a, this.extensionEnablementService = c, this.commandService = l, this.productService = u, this.hostService = h, this.storageService = p, this.openerService = g;
    }
    isActive() {
      return this.state !== void 0;
    }
    async start() {
      if (this.isActive()) throw new Error("invalid state");
      if (!(await this.dialogService.confirm({
        message: k(7407, null),
        detail: k(7408, null, this.productService.nameLong),
        primaryButton: k(7409, null),
        custom: !0
      })).confirmed) return;
      const t = this.userDataProfileService.currentProfile;
      await this.userDataProfileImportExportService.createTroubleshootProfile(), this.state = new bDr(1, t.id), await this.resume();
    }
    async resume() {
      this.isActive() && (this.state?.stage === 1 && !this.extensionBisectService.isActive && (await this.reproduceIssueWithExtensionsDisabled()), this.state?.stage === 2 && (await this.reproduceIssueWithEmptyProfile()), await this.stop());
    }
    async stop() {
      if (!this.isActive()) return;
      this.notificationHandle && (this.notificationHandle.close(), this.notificationHandle = void 0), this.extensionBisectService.isActive && (await this.extensionBisectService.reset());
      const e = this.userDataProfilesService.profiles.find(t => t.id === this.state?.profile) ?? this.userDataProfilesService.defaultProfile;
      this.state = void 0, await this.userDataProfileManagementService.switchProfile(e);
    }
    async reproduceIssueWithExtensionsDisabled() {
      if (!(await this.extensionManagementService.getInstalled(1)).length) {
        this.state = new bDr(2, this.state.profile);
        return;
      }
      const e = await this.askToReproduceIssue(k(7410, null));
      if (e === "good") {
        const t = this.userDataProfilesService.profiles.find(n => n.id === this.state.profile) ?? this.userDataProfilesService.defaultProfile;
        await this.reproduceIssueWithExtensionsBisect(t);
      }
      e === "bad" && (this.state = new bDr(2, this.state.profile)), e === "stop" && (await this.stop());
    }
    async reproduceIssueWithEmptyProfile() {
      await this.userDataProfileManagementService.createAndEnterTransientProfile(), this.updateState(this.state);
      const e = await this.askToReproduceIssue(k(7411, null));
      e === "stop" && (await this.stop()), e === "good" && (await this.askToReportIssue(k(7412, null))), e === "bad" && (await this.askToReportIssue(k(7413, null, this.productService.nameLong)));
    }
    async reproduceIssueWithExtensionsBisect(e) {
      await this.userDataProfileManagementService.switchProfile(e);
      const t = (await this.extensionManagementService.getInstalled(1)).filter(n => this.extensionEnablementService.isEnabled(n));
      await this.extensionBisectService.start(t), await this.hostService.reload();
    }
    askToReproduceIssue(e) {
      return new Promise((t, n) => {
        const i = {
            label: k(7414, null),
            run: () => t("good")
          },
          r = {
            label: k(7415, null),
            run: () => t("bad")
          },
          s = {
            label: k(7416, null),
            run: () => t("stop")
          };
        this.notificationHandle = this.notificationService.prompt(_i.Info, e, [i, r, s], {
          sticky: !0,
          priority: Cy.URGENT
        });
      });
    }
    async askToReportIssue(e) {
      if (this.productService.quality === "stable") {
        const t = await this.askToReproduceIssueWithInsiders();
        if (t === "good") {
          await this.dialogService.prompt({
            type: _i.Info,
            message: k(7417, null),
            detail: k(7418, null, this.productService.nameLong),
            custom: !0
          });
          return;
        }
        if (t === "stop") {
          await this.stop();
          return;
        }
      }
      await this.dialogService.prompt({
        type: _i.Info,
        message: k(7419, null),
        detail: e,
        custom: !0
      }), await this.commandService.executeCommand(A_n);
    }
    async askToReproduceIssueWithInsiders() {
      return !(await this.dialogService.confirm({
        type: "info",
        message: k(7420, null),
        primaryButton: k(7421, null, this.productService.nameLong),
        cancelButton: k(7422, null),
        detail: k(7423, null, this.productService.nameLong),
        custom: {
          disableCloseAction: !0
        }
      })).confirmed || !(await this.openerService.open(Ae.parse("https://aka.ms/vscode-insiders"))) ? void 0 : (await this.dialogService.prompt({
        type: "info",
        message: k(7424, null),
        buttons: [{
          label: k(7425, null),
          run: () => "good"
        }, {
          label: k(7426, null),
          run: () => "bad"
        }],
        cancelButton: {
          label: k(7427, null),
          run: () => "stop"
        },
        detail: k(7428, null, this.productService.nameLong),
        custom: {
          disableCloseAction: !0
        }
      })).result;
    }
    get state() {
      if (this._state === void 0) {
        const e = this.storageService.get(Plt.storageKey, 0);
        this._state = bDr.fromJSON(e);
      }
      return this._state || void 0;
    }
    set state(e) {
      this._state = e ?? null, this.updateState(e);
    }
    updateState(e) {
      e ? this.storageService.store(Plt.storageKey, JSON.stringify(e), 0, 1) : this.storageService.remove(Plt.storageKey, 0);
    }
  };
Plt.storageKey = "issueTroubleshootState", Plt = re([C(0, Z_), C(1, zb), C(2, Tye), C(3, FYt), C(4, Mc), C(5, Vat), C(6, pi), C(7, KE), C(8, qk), C(9, Wn), C(10, Ko), C(11, ec), C(12, _n), C(13, zs)], Plt);
var $Dt = class extends Ee {
  constructor(e, t, n) {
    super(), this.contextKeyService = e, this.troubleshootIssueService = t, this.updateContext(), t.isActive() && t.resume(), this._register(n.onDidChangeValue(0, Plt.storageKey, this._store)(() => {
      this.updateContext();
    }));
  }
  updateContext() {
    $Dt.ctxIsTroubleshootActive.bindTo(this.contextKeyService).set(this.troubleshootIssueService.isActive());
  }
};
$Dt.ctxIsTroubleshootActive = new Mt("isIssueTroubleshootActive", !1), $Dt = re([C(0, Tn), C(1, _Dr), C(2, _n)], $Dt), yn.as(Mu.Workbench).registerWorkbenchContribution($Dt, 3), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.troubleshootIssue.start",
      title: De(7429, "Troubleshoot Issue..."),
      category: Kn.Help,
      f1: !0,
      precondition: he.and($Dt.ctxIsTroubleshootActive.negate(), d2e.isEqualTo(""), HV.negate())
    });
  }
  run(t) {
    return t.get(_Dr).start();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "workbench.action.troubleshootIssue.stop",
      title: De(7430, "Stop Troubleshoot Issue"),
      category: Kn.Help,
      f1: !0,
      precondition: $Dt.ctxIsTroubleshootActive
    });
  }
  async run(e) {
    return e.get(_Dr).stop();
  }
}), un(_Dr, Plt, 1), I(), xo(), we(), wi();
var Ouw = "workbench.action.openIssueReporter",
  Fuw = "vscode.openIssueReporter",
  MVm = {
    description: "Open Cursor feedback. Prefill arguments from the legacy VS Code issue reporter are ignored.",
    args: [{
      name: "options",
      description: "Legacy issue-reporter options (ignored).",
      isOptional: !0,
      schema: {
        oneOf: [{
          type: "string",
          description: "The extension id (ignored)."
        }, {
          type: "object",
          properties: {
            extensionId: {
              type: "string"
            },
            issueTitle: {
              type: "string"
            },
            issueBody: {
              type: "string"
            }
          }
        }]
      }
    }]
  };
async function G9a(e) {
  await e.executeCommand(A_n);
}
var Buw = class extends Ee {
    constructor() {
      super(), this._register(xi.registerCommand({
        id: Ouw,
        handler: e => G9a(e.get(Wn)),
        metadata: MVm
      })), this._register(xi.registerCommand({
        id: Fuw,
        handler: e => G9a(e.get(Wn)),
        metadata: MVm
      })), this._register(xi.registerCommand({
        id: "workbench.action.reportPerformanceIssueUsingReporter",
        handler: e => G9a(e.get(Wn))
      }));
    }
  },
  Uuw = class extends Buw {
    constructor() {
      super();
    }
  };
yn.as(Mu.Workbench).registerWorkbenchContribution(Uuw, 3), I(), ut(), ni(), I(), nt();
var j9a = vn("workbenchProcessService");
wi(), Uu(), tf(), jc(), bp(), I(), nt();
var Bxe = vn("processService");
tr(), I(), e_(), PW(), Mn(), Xa(), oc(), us(), Yw(), ro();
var V9a = class {
  constructor(e, t, n, i, r) {
    this.processMainService = e, this.themeService = t, this.environmentService = n, this.productService = i, this.workspaceCollectionService = r;
  }
  openProcessExplorer(e) {
    const t = this.themeService.getColorTheme(),
      n = e?.mode === "workspaceGroups" ? "workspaceGroups" : "default",
      i = {
        pid: this.environmentService.mainPid,
        zoomLevel: Yre(rn),
        styles: {
          backgroundColor: xce(t, Fh),
          color: xce(t, l1),
          listHoverBackground: xce(t, TMe),
          listHoverForeground: xce(t, oBt),
          listFocusBackground: xce(t, sft),
          listFocusForeground: xce(t, rBt),
          listFocusOutline: xce(t, sBt),
          listActiveSelectionBackground: xce(t, wY),
          listActiveSelectionForeground: xce(t, CMe),
          listHoverOutline: xce(t, qb),
          scrollbarShadowColor: xce(t, R9e),
          scrollbarSliderActiveBackgroundColor: xce(t, Zgt),
          scrollbarSliderBackgroundColor: xce(t, Ygt),
          scrollbarSliderHoverBackgroundColor: xce(t, Xgt)
        },
        platform: BKe,
        applicationName: this.productService.applicationName,
        mode: n,
        workspaceContext: n === "workspaceGroups" ? {
          workspaceEntries: this.workspaceCollectionService.getDiagnostics().workspaces.map(r => ({
            workspaceId: r.workspaceId,
            displayName: r.displayName,
            remoteAuthority: r.remoteAuthority
          }))
        } : void 0
      };
    return this.processMainService.openProcessExplorer(i);
  }
};
V9a = re([C(0, Bxe), C(1, Gr), C(2, yv), C(3, Ko), C(4, oz)], V9a);
function xce(e, t) {
  const n = e.getColor(t);
  return n ? n.toString() : void 0;
}
un(j9a, V9a, 1), I(), aO(Bxe, "process");
var DVm = class pig extends vt {
  constructor() {
    super({
      id: pig.ID,
      title: De(7442, "Open Process Explorer"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    return t.get(j9a).openProcessExplorer();
  }
};
DVm.ID = "workbench.action.openProcessExplorer";
var PVm = DVm;
Ye(PVm);
var LVm = class mig extends vt {
  constructor() {
    super({
      id: mig.ID,
      title: De(7443, "Open Workspace Process Explorer"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    return t.get(j9a).openProcessExplorer({
      mode: "workspaceGroups"
    });
  }
};
LVm.ID = "workbench.action.openGlassProcessExplorer";
var $uw = LVm;
Ye($uw), Fn.appendMenuItem(Le.MenubarHelpMenu, {
  group: "5_tools",
  command: {
    id: PVm.ID,
    title: k(7431, null)
  },
  order: 2
});
var NVm = class gig extends vt {
  constructor() {
    super({
      id: gig.ID,
      title: De(7444, "Start Electron Trace"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(pi),
      i = t.get(Bxe),
      r = t.get(Om),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: k(7432, null),
          cancellable: !1,
          detail: k(7433, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerCPU();
    const o = {
        id: "stopCPUProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: _i.Info,
        message: "Electron Trace is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
NVm.ID = "workbench.action.toggleCPUProfiler";
var Huw = NVm;
Ye(Huw);
var OVm = class fig extends vt {
  constructor() {
    super({
      id: fig.ID,
      title: De(7445, "Start Memory Profiler"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(pi),
      i = t.get(Bxe),
      r = t.get(Om),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: k(7434, null),
          cancellable: !1,
          detail: k(7435, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerMemory();
    const o = {
        id: "stopMemoryProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: _i.Info,
        message: "Memory Profiler is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
OVm.ID = "workbench.action.toggleMemoryProfiler";
var Wuw = OVm;
Ye(Wuw);
var FVm = class vig extends vt {
  constructor() {
    super({
      id: vig.ID,
      title: De(7446, "Start GC Profiler"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(pi),
      i = t.get(Bxe),
      r = t.get(Om),
      s = async () => {
        await r.withProgress({
          location: 20,
          title: k(7436, null),
          cancellable: !1,
          detail: k(7437, null)
        }, () => i.cursorStopProfiler());
      };
    if (await i.cursorIsProfilerRunning()) {
      await s();
      return;
    }
    await i.cursorStartProfilerGC();
    const o = {
        id: "stopGCProfiler",
        label: "Stop",
        tooltip: "Stop",
        enabled: !0,
        class: "codicon codicon-stop",
        run: async () => {
          o.enabled = !1, await s(), a.close();
        }
      },
      a = await n.notify({
        severity: _i.Info,
        message: "GC Profiler is running",
        progress: {
          infinite: !0
        },
        actions: {
          primary: [o]
        }
      });
  }
};
FVm.ID = "workbench.action.toggleGCProfiler";
var Guw = FVm;
Ye(Guw);
var BVm = class _ig extends vt {
  constructor() {
    super({
      id: _ig.ID,
      title: De(7447, "Stop Tracing"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Bxe),
      i = t.get(cse),
      r = t.get(Mc),
      s = t.get(yd),
      o = t.get(Om);
    if (!i.args.trace) {
      const {
        confirmed: a
      } = await r.confirm({
        message: k(7438, null),
        primaryButton: k(7439, null)
      });
      if (a) return s.relaunch({
        addArgs: ["--trace"]
      });
    }
    await o.withProgress({
      location: 20,
      title: k(7440, null),
      cancellable: !1,
      detail: k(7441, null)
    }, () => n.stopTracing());
  }
};
BVm.ID = "workbench.action.stopTracing";
var juw = BVm;
Ye(juw), xi.registerCommand("_issues.getSystemStatus", e => e.get(Bxe).getSystemStatus()), I(), we(), Xn(), mc(), ms(), pr(), ni(), ut(), Uu(), I(), e_(), PW(), Mn(), I(), nt();
var UVm = vn("extensionMonitorMainService");
Xa(), oc(), us(), ro();
var q9a = class {
  constructor(e, t, n, i) {
    this.extensionMonitorMainService = e, this.themeService = t, this.environmentService = n, this.productService = i;
  }
  openExtensionMonitor() {
    const e = this.themeService.getColorTheme(),
      t = {
        pid: this.environmentService.mainPid,
        zoomLevel: Yre(rn),
        styles: {
          backgroundColor: Ace(e, Fh),
          color: Ace(e, l1),
          listHoverBackground: Ace(e, TMe),
          listHoverForeground: Ace(e, oBt),
          listFocusBackground: Ace(e, sft),
          listFocusForeground: Ace(e, rBt),
          listFocusOutline: Ace(e, sBt),
          listActiveSelectionBackground: Ace(e, wY),
          listActiveSelectionForeground: Ace(e, CMe),
          listHoverOutline: Ace(e, qb),
          scrollbarShadowColor: Ace(e, R9e),
          scrollbarSliderActiveBackgroundColor: Ace(e, Zgt),
          scrollbarSliderBackgroundColor: Ace(e, Ygt),
          scrollbarSliderHoverBackgroundColor: Ace(e, Xgt)
        },
        platform: BKe,
        applicationName: this.productService.applicationName
      };
    return this.extensionMonitorMainService.openExtensionMonitor(t);
  }
};
q9a = re([C(0, UVm), C(1, Gr), C(2, yv), C(3, Ko)], q9a);
function Ace(e, t) {
  const n = e.getColor(t);
  return n ? n.toString() : void 0;
}
un(N3p, q9a, 1), I(), aO(UVm, "extensionMonitor"), tr(), qn(), Ux(), _h(), Sn();
var z9a = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.logService = e, this.extensionService = t, this.notificationService = n, this.configurationService = i, this.configurationService.getValue("application.experimental.extensionMonitor.enabled") && (this._registerIpcListeners(), this._registerCommand());
  }
  _registerIpcListeners() {
    const e = (t, {
      id: n,
      from: i,
      args: r
    }) => {
      switch (n) {
        case "extensionMonitor.refresh":
          break;
        case "extensionMonitor.openExtensionDetails":
          break;
        default:
          this.logService.warn(`[ExtensionMonitor] Unknown action: ${n}`);
      }
    };
    $h.on("vscode:extensionWarning", (t, {
      message: n
    }) => {
      this.notificationService.warn(n);
    }), this._register({
      dispose: () => {
        $h.removeListener("vscode:runAction", e);
      }
    });
  }
  _registerCommand() {
    Ye(HVm), Fn.appendMenuItem(Le.MenubarHelpMenu, {
      group: "5_tools",
      command: {
        id: HVm.ID,
        title: k(6861, null)
      },
      order: 2
    });
  }
};
z9a = re([C(0, Gn), C(1, Ua), C(2, pi), C(3, qt)], z9a);
var Vuw = yn.as(Mu.Workbench);
Vuw.registerWorkbenchContribution(z9a, 3);
var $Vm = class big extends vt {
  constructor() {
    super({
      id: big.ID,
      title: De(6863, "Open Extension Monitor"),
      category: Kn.Developer,
      f1: !0
    });
  }
  async run(t) {
    return t.get(N3p).openExtensionMonitor();
  }
};
$Vm.ID = "workbench.action.openExtensionMonitor";
var HVm = $Vm,
  quw = yn.as(gu.Configuration);
quw.registerConfiguration({
  ...x9n,
  properties: {
    "application.experimental.extensionMonitor.enabled": {
      type: "boolean",
      default: !1,
      scope: 1,
      description: k(6862, null),
      included: rb,
      tags: ["experimental"]
    }
  }
}), I(), ut(), pr(), Mp(), we(), qn(), Hr(), ob(), ms(), Nd(), xu(), wi(), hi(), mc(), Sn(), _h(), OR(), di(), ap(), _4(), dn(), Vn(), A_();
var K9a = class {
  constructor(e, t) {
    $h.on("vscode:getDiagnosticInfo", (n, i) => {
      const r = e.getConnection();
      if (r) {
        let s = t.getHostLabel(ft.vscodeRemote, r.remoteAuthority);
        s || (s = r.remoteAuthority);
        const o = yR(r.remoteAuthority);
        o && (s = `cloud-agent (${o})`), e.getDiagnosticInfo(i.args).then(a => {
          a && (a.hostName = s, S7e.latency?.high && (a.latency = {
            average: S7e.latency.average,
            current: S7e.latency.current
          })), $h.send(i.replyChannel, a);
        }).catch(a => {
          const c = a && a.message ? `Connection to '${s}' could not be established  ${a.message}` : `Connection to '${s}' could not be established `;
          $h.send(i.replyChannel, {
            hostName: s,
            errorMessage: c
          });
        });
      } else $h.send(i.replyChannel);
    });
  }
};
K9a = re([C(0, Jd), C(1, pc)], K9a);
var Y9a = class extends Ee {
  constructor(e, t, n) {
    super();
    const i = e.getConnection();
    i && this._register(i.onDidStateChange(async r => {
      if (r.type === 4) {
        const s = await t.resolveAuthority(i.remoteAuthority);
        s.options && s.options.extensionHostEnv && (await n.setRemoteEnvironment(s.options.extensionHostEnv));
      }
    }));
  }
};
Y9a = re([C(0, Jd), C(1, F2), C(2, Ua)], Y9a);
var tni = class extends Ee {
  constructor(e, t) {
    super(), this.remoteAgentService = e, this.configurationService = t, this.updateRemoteTelemetryEnablement(), this._register(t.onDidChangeConfiguration(n => {
      n.affectsConfiguration(kXe) && this.updateRemoteTelemetryEnablement();
    }));
  }
  updateRemoteTelemetryEnablement() {
    return this.remoteAgentService.updateTelemetryLevel(S9n(this.configurationService));
  }
};
tni.ID = "workbench.contrib.remoteTelemetryEnablementUpdater", tni = re([C(0, Jd), C(1, qt)], tni);
var nni = class extends Ee {
  constructor(e, t, n, i, r) {
    super();
    function s() {
      const p = n.getValue("workbench.startupEditor");
      return p !== "welcomePage" && p !== "welcomePageInEmptyWorkbench";
    }
    function o() {
      return s();
    }
    const {
      remoteAuthority: a,
      filesToDiff: c,
      filesToMerge: l,
      filesToOpenOrCreate: u,
      filesToWait: h
    } = e;
    a && r.getWorkbenchState() === 1 && !c?.length && !l?.length && !u?.length && !h && t.resolveAuthority(a).then(() => {
      s() && i.executeCommand("workbench.view.explorer"), o() && i.executeCommand("workbench.action.terminal.toggleTerminal");
    });
  }
};
nni.ID = "workbench.contrib.remoteEmptyWorkbenchPresentation", nni = re([C(0, yv), C(1, F2), C(2, qt), C(3, Wn), C(4, ei)], nni);
var ini = class extends Ee {
  constructor(e, t, n, i) {
    super();
    const r = "wslFeatureInstalled",
      s = "remote.wslFeatureInstalled",
      o = n.getBoolean(s, -1, void 0),
      c = new Mt(r, !!o, k(9056, null)).bindTo(e);
    o === void 0 && i.when(4).then(async () => {
      t.hasWSLFeatureInstalled().then(l => {
        l && (c.set(!0), n.store(s, !0, -1, 1));
      });
    });
  }
};
ini.ID = "workbench.contrib.wslContextKeyInitializer", ini = re([C(0, Tn), C(1, yd), C(2, _n), C(3, Ed)], ini);
var WVm = yn.as(Mu.Workbench);
WVm.registerWorkbenchContribution(K9a, 4), WVm.registerWorkbenchContribution(Y9a, 4), ls(tni.ID, tni, ds.BlockRestore), ls(nni.ID, nni, ds.BlockRestore), Ho && ls(ini.ID, ini, ds.BlockRestore), yn.as(gu.Configuration).registerConfiguration({
  id: "remote",
  title: k(9057, null),
  type: "object",
  properties: {
    "remote.downloadExtensionsLocally": {
      type: "boolean",
      markdownDescription: k(9058, null),
      default: !1
    }
  }
}), Di ? rs.registerCommandAndKeybindingRule({
  id: Xon.ID,
  weight: 200,
  primary: Me.CtrlCmd | ve.KeyO,
  when: tti,
  metadata: {
    description: Xon.LABEL,
    args: []
  },
  handler: Xon.handler()
}) : (rs.registerCommandAndKeybindingRule({
  id: zon.ID,
  weight: 200,
  primary: Me.CtrlCmd | ve.KeyO,
  when: tti,
  metadata: {
    description: zon.LABEL,
    args: []
  },
  handler: zon.handler()
}), rs.registerCommandAndKeybindingRule({
  id: Yon.ID,
  weight: 200,
  primary: Js(Pd, Me.CtrlCmd | ve.KeyO),
  mac: {
    primary: Js(Th, Me.CtrlCmd | ve.KeyO)
  },
  when: tti,
  metadata: {
    description: Yon.LABEL,
    args: []
  },
  handler: Yon.handler()
})), rs.registerCommandAndKeybindingRule({
  id: Kon.ID,
  weight: 200,
  primary: Me.CtrlCmd | Me.Shift | ve.KeyS,
  when: tti,
  metadata: {
    description: Kon.LABEL,
    args: []
  },
  handler: Kon.handler()
}), I(), ut(), Lr(), gn(), qn(), hi(), we(), ii(), I();
var X9a = "agentHostUpdaterRelay";
Mp(), ms(), Nd(), di(), Vn(), Wi(), jc(), Zp(), Bg(), Xw(), wi(), Xn(), ES();
var zuw = "anysphere.remote-ssh",
  Kuw = "glass.remoteSshExtensionInstalledByDefault",
  Yuw = "anysphere.remote-wsl",
  Xuw = "glass.remoteWslExtensionInstalledByDefault",
  Zuw = "anysphere.remote-containers",
  Quw = "glass.remoteContainersExtensionInstalledByDefault",
  Llt = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.environmentService = e, this.workspaceContextService = t, this.fileService = n, this.dialogService = i, this.storageService = r, this.didWarnThisSession = !1, this.checkScheduler = this._register(new sc(() => void this.checkAndWarn(), 500)), s.when(3).then(() => this.checkScheduler.schedule()), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.checkScheduler.schedule())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.checkScheduler.schedule()));
    }
    isWslRemote(e) {
      return !!e && (e.startsWith("wsl+") || e.includes("@wsl+"));
    }
    isMntPath(e) {
      return e === "/mnt" || e.startsWith("/mnt/");
    }
    async checkAndWarn() {
      if (this.didWarnThisSession || this.storageService.getBoolean(Llt.DISABLE_STORAGE_KEY, -1, !1)) return;
      const e = this.environmentService.remoteAuthority;
      if (!this.isWslRemote(e)) return;
      const t = this.workspaceContextService.getWorkspace().folders;
      if (t.length) for (const n of t) {
        const i = n.uri;
        if (i.scheme !== ft.vscodeRemote || e && i.authority !== e) continue;
        let r = i;
        try {
          r = await this.fileService.realpath(i);
        } catch {}
        if (this.isMntPath(r.path)) {
          this.didWarnThisSession = !0, await this.showWarning(r.path);
          return;
        }
      }
    }
    async showWarning(e) {
      try {
        const {
          checkboxChecked: t
        } = await this.dialogService.prompt({
          type: Ws.Warning,
          message: k(9059, null),
          detail: k(9060, null, e),
          checkbox: {
            label: k(9061, null)
          },
          buttons: [{
            label: k(9062, null),
            run: () => {}
          }]
        });
        t && this.storageService.store(Llt.DISABLE_STORAGE_KEY, !0, -1, 1);
      } catch {}
    }
  };
Llt.ID = "workbench.contrib.wslMntWorkspaceWarning", Llt.DISABLE_STORAGE_KEY = "remote.wslMntWorkspaceWarning.disable", Llt = re([C(0, yv), C(1, ei), C(2, Mi), C(3, Mc), C(4, _n), C(5, Ed)], Llt);
var dke = class extends Ee {
  constructor(e, t, n, i, r, s, o) {
    super(), this.environmentService = e, this.workspaceContextService = t, this.dialogService = n, this.storageService = i, this.extensionManagementService = r, this.commandService = s, this.didWarnThisSession = !1, this.checkScheduler = this._register(new sc(() => void this.checkAndWarn(), 500)), o.when(3).then(() => this.checkScheduler.schedule()), this._register(this.workspaceContextService.onDidChangeWorkspaceFolders(() => this.checkScheduler.schedule())), this._register(this.workspaceContextService.onDidChangeWorkbenchState(() => this.checkScheduler.schedule()));
  }
  isWslNetworkPath(e) {
    const t = e.toLowerCase().replace(/\//g, "\\");
    return t.startsWith("\\\\wsl$\\") || t.startsWith("\\\\wsl.localhost\\");
  }
  async isWslExtensionInstalled() {
    return (await this.extensionManagementService.getInstalled()).some(t => t.identifier.id.toLowerCase() === dke.WSL_EXTENSION_ID.toLowerCase());
  }
  async checkAndWarn() {
    if (this.didWarnThisSession || this.storageService.getBoolean(dke.DISABLE_STORAGE_KEY, -1, !1) || this.environmentService.remoteAuthority) return;
    const t = this.workspaceContextService.getWorkspace().folders;
    if (t.length) for (const n of t) {
      const i = n.uri;
      if (i.scheme === ft.file && this.isWslNetworkPath(i.fsPath)) if (await this.isWslExtensionInstalled()) {
        this.didWarnThisSession = !0, await this.showWarningWithExtensionInstalled(i.fsPath);
        return;
      } else {
        this.didWarnThisSession = !0, await this.showWarning(i.fsPath);
        return;
      }
    }
  }
  async showWarning(e) {
    try {
      const {
        checkboxChecked: t,
        result: n
      } = await this.dialogService.prompt({
        type: Ws.Warning,
        message: k(9063, null),
        detail: k(9064, null, e),
        checkbox: {
          label: k(9065, null)
        },
        buttons: [{
          label: k(9066, null),
          run: () => "install"
        }, {
          label: k(9067, null),
          run: () => "ok"
        }]
      });
      n === "install" && this.commandService.executeCommand(CWn, dke.WSL_EXTENSION_ID), t && this.storageService.store(dke.DISABLE_STORAGE_KEY, !0, -1, 1);
    } catch {}
  }
  async showWarningWithExtensionInstalled(e) {
    try {
      const {
        checkboxChecked: t
      } = await this.dialogService.prompt({
        type: Ws.Warning,
        message: k(9068, null),
        detail: k(9069, null, e),
        checkbox: {
          label: k(9070, null)
        },
        buttons: [{
          label: k(9071, null),
          run: () => {}
        }]
      });
      t && this.storageService.store(dke.DISABLE_STORAGE_KEY, !0, -1, 1);
    } catch {}
  }
};
dke.ID = "workbench.contrib.windowsWslPathWarning", dke.DISABLE_STORAGE_KEY = "remote.windowsWslPathWarning.disable", dke.WSL_EXTENSION_ID = "anysphere.remote-wsl", dke = re([C(0, yv), C(1, ei), C(2, Mc), C(3, _n), C(4, aP), C(5, Wn), C(6, Ed)], dke);
var rni = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.environmentService = e, this.storageService = t, this.extensionManagementService = n, this.extensionGalleryService = i, this.logService = r, this.shouldUpdateInstalledExtension = !1, queueMicrotask(() => void this.installIfNeeded());
  }
  async installIfNeeded() {
    !this.environmentService.isGlass || this.environmentService.glassWorkspaceRole !== "rootWorkspace" || this.environmentService.remoteAuthority || (await this.shouldInstall()) && (await this.installExtensionIfNeeded());
  }
  async installExtensionIfNeeded() {
    if (!(this.storageService.getBoolean(this.storageKey, -1, !1) && !this.shouldUpdateInstalledExtension)) try {
      const t = (await this.extensionManagementService.getInstalled()).find(s => Ao(s.identifier, {
        id: this.extensionId
      }));
      if (t && !this.shouldUpdateInstalledExtension) {
        this.storeInstallComplete();
        return;
      }
      const n = await this.extensionManagementService.getTargetPlatform(),
        [i] = await this.extensionGalleryService.getExtensions([{
          id: this.extensionId
        }], {
          compatible: !0,
          targetPlatform: n
        }, ur.None);
      if (!i) {
        this.logService.warn(`Skipping Glass remote resolver auto-install because '${this.extensionId}' was not found in the gallery`);
        return;
      }
      const r = mWn(i.version);
      if (!r) {
        this.logService.warn(`Skipping Glass remote resolver auto-install because '${this.extensionId}' has a non-semver gallery version '${i.version}'`);
        return;
      }
      if (t) {
        const s = mWn(t.manifest.version);
        if (s && !JQt(r, s)) {
          this.storeInstallComplete();
          return;
        }
        s || this.logService.warn(`Updating '${this.extensionId}' for Glass because the installed version '${t.manifest.version}' is not semver-compatible`), this.logService.info(`Updating '${this.extensionId}' for Glass from ${t.manifest.version} to ${r}`), await this.extensionManagementService.updateFromGallery(i, t, {
          donotIncludePackAndDependencies: !0,
          operation: 3,
          pinned: !1,
          context: {
            [$Te]: !0
          }
        }), this.storeInstallComplete(), this.logService.info(`Updated '${this.extensionId}' for Glass to ${r}`);
        return;
      }
      this.logService.info(`Installing '${this.extensionId}' by default for Glass`), await this.extensionManagementService.installFromGallery(i, {
        isApplicationScoped: !0,
        donotIncludePackAndDependencies: !0,
        context: {
          [$Te]: !0
        }
      }), this.storeInstallComplete(), this.logService.info(`Installed '${this.extensionId}' by default for Glass`);
    } catch (e) {
      this.logService.error(`Failed to auto-install '${this.extensionId}' for Glass`, e);
    }
  }
  storeInstallComplete() {
    this.storageService.store(this.storageKey, !0, -1, 1);
  }
};
rni = re([C(0, yv), C(1, _n), C(2, aP), C(3, l0), C(4, Gn)], rni);
var Z9a = class extends rni {
  constructor() {
    super(...arguments), this.extensionId = zuw, this.storageKey = Kuw, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    return !0;
  }
};
Z9a.ID = "workbench.contrib.glassRemoteSshAutoInstaller";
var sni = class extends rni {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r), this.nativeHostService = s, this.extensionId = Yuw, this.storageKey = Xuw, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    if (!Ho) return !1;
    try {
      return await this.nativeHostService.hasWSLFeatureInstalled();
    } catch (e) {
      return this.logService.warn("Failed to detect WSL feature state before Glass WSL auto-install", e), !1;
    }
  }
};
sni.ID = "workbench.contrib.glassRemoteWslAutoInstaller", sni = re([C(0, yv), C(1, _n), C(2, aP), C(3, l0), C(4, Gn), C(5, yd)], sni);
var oni = class extends rni {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r), this.nativeHostService = s, this.extensionId = Zuw, this.storageKey = Quw, this.shouldUpdateInstalledExtension = !0;
  }
  async shouldInstall() {
    try {
      return await this.nativeHostService.hasDockerInstalled();
    } catch (e) {
      return this.logService.warn("Failed to detect Docker before Glass Dev Containers auto-install", e), !1;
    }
  }
};
oni.ID = "workbench.contrib.glassRemoteDevContainersAutoInstaller", oni = re([C(0, yv), C(1, _n), C(2, aP), C(3, l0), C(4, Gn), C(5, yd)], oni);