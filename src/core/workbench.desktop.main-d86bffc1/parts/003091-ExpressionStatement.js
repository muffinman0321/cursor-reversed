OB.RecentlyUsedTasks_Key = "workbench.tasks.recentlyUsedTasks", OB.RecentlyUsedTasks_KeyV2 = "workbench.tasks.recentlyUsedTasks2", OB.PersistentTasks_Key = "workbench.tasks.persistentTasks", OB.IgnoreTask010DonotShowAgain_key = "workbench.tasks.ignoreTask010Shown", OB.OutputChannelId = "tasks", OB.OutputChannelLabel = k(9757, null), OB._nextHandle = 0, OB = re([C(0, qt), C(1, tT), C(2, Vk), C(3, UC), C(4, Oc), C(5, Wn), C(6, hn), C(7, Mi), C(8, ei), C(9, jh), C(10, tm), C(11, yc), C(12, Ua), C(13, Vs), C(14, _z), C(15, Af), C(16, rP), C(17, _n), C(18, Om), C(19, zs), C(20, Mc), C(21, pi), C(22, Tn), C(23, nr), C(24, lne), C(25, ql), C(26, wc), C(27, sg), C(28, ah), C(29, cz), C(30, oE), C(31, Gn), C(32, Gr), C(33, Ed), C(34, Jd), C(35, wt)], OB), _h(), Id(), SZ(), I(), ut(), tc(), Vhe(), Ky(), mc(), Sn(), Ir(), tr(), jc(), us(), Vn();
var Wsn = class extends Ote {
  constructor(e, t, n, i, r, s, o, a) {
    super(Wsn.PREFIX, {
      noResultsPick: {
        label: k(9929, null)
      }
    }), this._taskService = t, this._configurationService = n, this._quickInputService = i, this._notificationService = r, this._dialogService = s, this._themeService = o, this._storageService = a;
  }
  async _getPicks(e, t, n) {
    if (n.isCancellationRequested) return [];
    const i = new qH(this._taskService, this._configurationService, this._quickInputService, this._notificationService, this._themeService, this._dialogService, this._storageService),
      r = await i.getTopLevelEntries(),
      s = [];
    for (const o of r.entries) {
      const a = kee(e, o.label);
      if (!a) continue;
      o.type === "separator" && s.push(o);
      const c = o.task,
        l = o;
      l.highlights = {
        label: a
      }, l.trigger = u => {
        if (u === 1 && l.buttons?.length === 2) {
          const h = c && !ns(c) ? c.getKey() : void 0;
          return h && this._taskService.removeRecentlyUsedTask(h), cH.REFRESH_PICKER;
        } else return F4.is(c) ? this._taskService.customize(c, void 0, !0) : VR.is(c) && this._taskService.openConfig(c), cH.CLOSE_PICKER;
      }, l.accept = async () => {
        if (ns(c)) {
          const u = await i.show(k(9930, null), void 0, c);
          u && this._taskService.run(u, {
            attachProblemMatcher: !0
          });
        } else this._taskService.run(await this._toTask(c), {
          attachProblemMatcher: !0
        });
      }, s.push(l);
    }
    return s;
  }
  async _toTask(e) {
    return gj.is(e) ? this._taskService.tryResolveTask(e) : e;
  }
};
Wsn.PREFIX = "task ", Wsn = re([C(0, Ua), C(1, dOe), C(2, qt), C(3, Vs), C(4, pi), C(5, Mc), C(6, Gr), C(7, _n)], Wsn), dn(), Ir(), gn(), jI(), rg();
var UDa = yn.as(Mu.Workbench);
UDa.registerWorkbenchContribution(mDa, 4, {
  disableInGlass: !0
}), Ye(fDa), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: fDa.ID,
    title: fDa.LABEL,
    category: Mne
  },
  when: Q2
});
var $Da = class extends Ee {
  constructor(e, t, n) {
    super(), this._taskService = e, this._statusbarService = t, this._progressService = n, this._activeTasksCount = 0, this._registerListeners();
  }
  _registerListeners() {
    let e, t;
    this._register(this._taskService.onDidStateChange(n => {
      if (n.kind === xw.Changed && this._updateRunningTasksStatus(), !this._ignoreEventForUpdateRunningTasksCount(n)) switch (n.kind) {
        case xw.Active:
          this._activeTasksCount++, this._activeTasksCount === 1 && (e || ({
            promise: e,
            resolve: t
          } = Gfe()));
          break;
        case xw.Inactive:
          this._activeTasksCount > 0 && (this._activeTasksCount--, this._activeTasksCount === 0 && e && t && t());
          break;
        case xw.Terminated:
          this._activeTasksCount !== 0 && (this._activeTasksCount = 0, e && t && t());
          break;
      }
      e && n.kind === xw.Active && this._activeTasksCount === 1 && this._progressService.withProgress({
        location: 10,
        command: "workbench.action.tasks.showTasks"
      }, i => (i.report({
        message: k(9864, null)
      }), e)).then(() => {
        e = void 0;
      });
    }));
  }
  async _updateRunningTasksStatus() {
    const e = await this._taskService.getActiveTasks();
    if (e.length === 0) this._runningTasksStatusItem && (this._runningTasksStatusItem.dispose(), this._runningTasksStatusItem = void 0);else {
      const t = {
        name: k(9865, null),
        text: `$(tools) ${e.length}`,
        ariaLabel: k(9866, null, e.length),
        tooltip: k(9867, null),
        command: "workbench.action.tasks.showTasks"
      };
      this._runningTasksStatusItem ? this._runningTasksStatusItem.update(t) : this._runningTasksStatusItem = this._statusbarService.addEntry(t, "status.runningTasks", 0, {
        location: {
          id: "status.problems",
          priority: 50
        },
        alignment: 1
      });
    }
  }
  _ignoreEventForUpdateRunningTasksCount(e) {
    return !this._taskService.inTerminal() || e.kind === xw.Changed ? !1 : (ns(e.group) ? e.group : e.group?._id) !== gP.Build._id ? !0 : e.__task.configurationProperties.problemMatchers === void 0 || e.__task.configurationProperties.problemMatchers.length === 0;
  }
};
$Da = re([C(0, dOe), C(1, CS), C(2, Om)], $Da), UDa.registerWorkbenchContribution($Da, 3, {
  disableInGlass: !0
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "3_run",
  command: {
    id: "workbench.action.tasks.runTask",
    title: k(9868, null)
  },
  order: 1,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "3_run",
  command: {
    id: "workbench.action.tasks.build",
    title: k(9869, null)
  },
  order: 2,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x_r,
    id: "workbench.action.tasks.showTasks",
    title: k(9870, null)
  },
  order: 1,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x_r,
    id: "workbench.action.tasks.restartTask",
    title: k(9871, null)
  },
  order: 2,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "5_manage",
  command: {
    precondition: x_r,
    id: "workbench.action.tasks.terminate",
    title: k(9872, null)
  },
  order: 3,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "7_configure",
  command: {
    id: "workbench.action.tasks.configureTaskRunner",
    title: k(9873, null)
  },
  order: 1,
  when: Q2
}), Fn.appendMenuItem(Le.MenubarTerminalMenu, {
  group: "7_configure",
  command: {
    id: "workbench.action.tasks.configureDefaultBuildTask",
    title: k(9874, null)
  },
  order: 2,
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.openWorkspaceFileTasks",
    title: De(9899, "Open Workspace Tasks"),
    category: Mne
  },
  when: he.and(Ry.isEqualTo("workspace"), Q2)
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: YMt.ID,
    title: YMt.TEXT,
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.showLog",
    title: De(9900, "Show Task Log"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.runTask",
    title: De(9901, "Run Task"),
    category: Mne
  }
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.reRunTask",
    title: De(9902, "Rerun Last Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.restartTask",
    title: De(9903, "Restart Running Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.showTasks",
    title: De(9904, "Show Running Tasks"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.terminate",
    title: De(9905, "Terminate Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.build",
    title: De(9906, "Run Build Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.test",
    title: De(9907, "Run Test Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.configureDefaultBuildTask",
    title: De(9908, "Configure Default Build Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.configureDefaultTestTask",
    title: De(9909, "Configure Default Test Task"),
    category: Mne
  },
  when: Q2
}), Fn.appendMenuItem(Le.CommandPalette, {
  command: {
    id: "workbench.action.tasks.openUserTasks",
    title: De(9910, "Open User Tasks"),
    category: Mne
  },
  when: Q2
});
var GAk = class extends Ee {
  constructor() {
    super(), this.registerActions();
  }
  registerActions() {
    const e = "workbench.action.tasks.openUserTasks",
      t = k(9875, null);
    this._register(Fn.appendMenuItem(Le.GlobalActivity, {
      command: {
        id: e,
        title: t
      },
      when: Q2,
      group: "2_configuration",
      order: 6
    })), this._register(Fn.appendMenuItem(Le.MenubarPreferencesMenu, {
      command: {
        id: e,
        title: t
      },
      when: Q2,
      group: "2_configuration",
      order: 6
    }));
  }
};
UDa.registerWorkbenchContribution(GAk, 3), rs.registerKeybindingRule({
  id: "workbench.action.tasks.build",
  weight: 200,
  when: l9p,
  primary: Me.CtrlCmd | Me.Shift | ve.KeyB
});
var jAk = yn.as(aH.Quickaccess),
  VAk = "inTasksPicker";
jAk.registerQuickAccessProvider({
  ctor: Wsn,
  prefix: Wsn.PREFIX,
  contextKey: VAk,
  placeholder: k(9876, null),
  helpEntries: [{
    description: k(9877, null),
    commandCenterOrder: 60
  }]
});
var HDa = {
  id: tjn,
  description: "Task definition file",
  type: "object",
  allowTrailingCommas: !0,
  allowComments: !0,
  default: {
    version: "2.0.0",
    tasks: [{
      label: "My Task",
      command: "echo hello",
      type: "shell",
      args: [],
      problemMatcher: ["$tsc"],
      presentation: {
        reveal: "always"
      },
      group: "build"
    }]
  }
};
HDa.definitions = {
  ...tBm.definitions,
  ...yBm.definitions
}, HDa.oneOf = [...(yBm.oneOf || []), ...(tBm.oneOf || [])];
var WDa = yn.as(p2.JSONContribution);
WDa.registerSchema(tjn, HDa);
var GDa = class extends Ee {
  constructor() {
    super(), this._register(dK.onMatcherChanged(() => {
      bBm(), WDa.notifySchemaChanged(tjn);
    })), this._register(CIe.onDefinitionsChanged(() => {
      vBm(), WDa.notifySchemaChanged(tjn);
    }));
  }
};
GDa.ID = "taskRegistryContribution", ls(GDa.ID, GDa, ds.AfterRestored);
var qAk = yn.as(gu.Configuration);
qAk.registerConfiguration({
  id: "task",
  order: 100,
  title: k(9878, null),
  type: "object",
  properties: {
    "task.problemMatchers.neverPrompt": {
      markdownDescription: k(9879, null),
      oneOf: [{
        type: "boolean",
        markdownDescription: k(9880, null)
      }, {
        type: "object",
        patternProperties: {
          ".*": {
            type: "boolean"
          }
        },
        markdownDescription: k(9881, null),
        default: {
          shell: !0
        }
      }],
      default: !1
    },
    "task.autoDetect": {
      markdownDescription: k(9882, null),
      type: "string",
      enum: ["on", "off"],
      default: "on"
    },
    "task.slowProviderWarning": {
      markdownDescription: k(9883, null),
      oneOf: [{
        type: "boolean",
        markdownDescription: k(9884, null)
      }, {
        type: "array",
        items: {
          type: "string",
          markdownDescription: k(9885, null)
        }
      }],
      default: !0
    },
    "task.quickOpen.history": {
      markdownDescription: k(9886, null),
      type: "number",
      default: 30,
      minimum: 0,
      maximum: 30
    },
    "task.quickOpen.detail": {
      markdownDescription: k(9887, null),
      type: "boolean",
      default: !0
    },
    "task.quickOpen.skip": {
      type: "boolean",
      description: k(9888, null),
      default: !1
    },
    "task.quickOpen.showAll": {
      type: "boolean",
      description: k(9889, null),
      default: !1
    },
    "task.allowAutomaticTasks": {
      type: "string",
      enum: ["on", "off"],
      enumDescriptions: [k(9890, null), k(9891, null)],
      description: k(9892, null),
      default: "on",
      restricted: !0
    },
    "task.reconnection": {
      type: "boolean",
      description: k(9893, null),
      default: !0
    },
    "task.saveBeforeRun": {
      markdownDescription: k(9894, null),
      type: "string",
      enum: ["always", "never", "prompt"],
      enumDescriptions: [k(9895, null), k(9896, null), k(9897, null)],
      default: "always"
    },
    "task.verboseLogging": {
      type: "boolean",
      description: k(9898, null),
      default: !1
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: a9p,
      icon: o9p,
      title: De(9911, "Rerun Task"),
      precondition: QQo,
      menu: [{
        id: Le.TerminalInstanceContext,
        when: QQo
      }],
      keybinding: {
        when: Or.focus,
        primary: Me.CtrlCmd | Me.Shift | ve.KeyR,
        mac: {
          primary: Me.WinCtrl | Me.Shift | ve.KeyR
        },
        weight: 200
      }
    });
  }
  async run(e, t) {
    const n = e.get(Af),
      i = e.get(dOe),
      r = t ?? n.activeInstance;
    r && (await i.rerun(r.instanceId));
  }
}), I(), ms(), pr(), xu(), qn(), hi(), Mp(), Xn(), ut(), we(), _h(), Wi(), jc(), jr(), di(), ni(), Uu(), x0t(), I(), Qt();
var zAk = class {
  constructor(e) {
    this.service = e;
  }
  listen(e, t, n) {
    throw new Error("Invalid listen");
  }
  call(e, t, n) {
    switch (t) {
      case "download":
        return this.service.download(Ae.revive(n[0]), Ae.revive(n[1]));
    }
    throw new Error("Invalid call");
  }
};
I(), Qt(), Ct(), Xn(), we();
var KAk = class extends Y$c {
    constructor(e, t, n, i, r) {
      super(t, n, i), this.windowId = e, this.channel = r, this._register(r.listen("onDidChangeLogLevel", e)(s => {
        lki(s) ? super.setLogLevel(s) : super.setLogLevel(Ae.revive(s[0]), s[1]);
      })), this._register(r.listen("onDidChangeVisibility", e)(([s, o]) => super.setVisibility(Ae.revive(s), o))), this._register(r.listen("onDidChangeLoggers", e)(({
        added: s,
        removed: o
      }) => {
        for (const a of s) super.registerLogger({
          ...a,
          resource: Ae.revive(a.resource)
        });
        for (const a of o) super.deregisterLogger(a.resource);
      }));
    }
    createConsoleMainLogger() {
      return new z$c({
        log: (e, t) => {
          this.channel.call("consoleLog", [e, t]);
        }
      });
    }
    registerLogger(e) {
      super.registerLogger(e), this.channel.call("registerLogger", [e, this.windowId]);
    }
    deregisterLogger(e) {
      const t = this.toResource(e);
      super.deregisterLogger(t), this.channel.call("deregisterLogger", [t, this.windowId]);
    }
    setLogLevel(e, t) {
      super.setLogLevel(e, t), this.channel.call("setLogLevel", [e, t]);
    }
    setVisibility(e, t) {
      super.setVisibility(e, t), this.channel.call("setVisibility", [this.toResource(e), t]);
    }
    doCreateLogger(e, t, n) {
      return new YAk(this.channel, e, t, n, this.windowId);
    }
    static setLogLevel(e, t, n) {
      return e.call("setLogLevel", [t, n]);
    }
  },
  LBm = class Hri extends jrs {
    constructor(t, n, i, r, s) {
      super(r?.logLevel === "always"), this.channel = t, this.file = n, this.isLoggerCreated = !1, this.buffer = [], this.flushScheduled = !1, this.setLevel(i), this.channel.call("createLogger", [n, r, s]).then(() => {
        this.isLoggerCreated = !0, this.flush();
      });
    }
    log(t, n) {
      this.buffer.push([t, n]), this.isLoggerCreated && (this.buffer.length >= Hri.maxBatchSize ? this.flush() : this.flushScheduled || (this.flushScheduled = !0, queueMicrotask(() => {
        this.flushScheduled = !1, this.flush();
      })));
    }
    flush() {
      if (!this.isLoggerCreated || !this.buffer.length) return;
      const t = this.buffer;
      if (this.buffer = [], t.length <= Hri.maxBatchSize) this.doLog(t);else for (let n = 0; n < t.length; n += Hri.maxBatchSize) this.doLog(t.slice(n, n + Hri.maxBatchSize));
    }
    dispose() {
      this.flush(), super.dispose();
    }
    doLog(t) {
      this.channel.call("log", [this.file, t]);
    }
  };
LBm.maxBatchSize = 256;
var YAk = LBm,
  XAk = class extends Ee {
    constructor(e, t) {
      super(), t.call("setLogLevel", [e.getLogLevel()]), this._register(e.onDidChangeLogLevel(n => t.call("setLogLevel", [n]))), t.call("getRegisteredLoggers").then(n => {
        for (const i of n) e.registerLogger({
          ...i,
          resource: Ae.revive(i.resource)
        });
      }), this._register(t.listen("onDidChangeVisibility")(([n, i]) => e.setVisibility(Ae.revive(n), i))), this._register(t.listen("onDidChangeLoggers")(({
        added: n,
        removed: i
      }) => {
        for (const r of n) e.registerLogger({
          ...r,
          resource: Ae.revive(r.resource)
        });
        for (const r of i) e.deregisterLogger(r.resource);
      }));
    }
  };
I();
var NBm = "remote.defaultExtensionsIfInstalledLocally";
OW();
var OBm = "([a-z0-9A-Z][a-z0-9-A-Z]*)\\.([a-z0-9A-Z][a-z0-9-A-Z]*)$",
  XQn = class {
    constructor(e, t) {
      this.labelService = e, this.remoteAgentService = t, this.registerFormatters();
    }
    registerFormatters() {
      this.remoteAgentService.getEnvironment().then(e => {
        const t = e?.os || dp,
          n = {
            label: "${path}",
            separator: t === Wl.Windows ? "\\" : "/",
            tildify: t !== Wl.Windows,
            normalizeDriveLetter: t === Wl.Windows,
            workspaceSuffix: Fl ? void 0 : ft.vscodeRemote
          };
        this.labelService.registerFormatter({
          scheme: ft.vscodeRemote,
          formatting: n
        }), e && this.labelService.registerFormatter({
          scheme: ft.vscodeUserData,
          formatting: n
        });
      });
    }
  };
XQn.ID = "workbench.contrib.remoteLabel", XQn = re([C(0, pc), C(1, Jd)], XQn);
var jDa = class extends Ee {
  constructor(e, t, n) {
    super();
    const i = e.getConnection();
    i && (i.registerChannel("download", new zAk(t)), i.withChannel("logger", async r => this._register(new XAk(n, r))));
  }
};
jDa = re([C(0, Jd), C(1, bJt), C(2, c1)], jDa);
var ZQn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.fileService = e, this.dialogService = t, this.environmentService = n, this.contextService = i, this.fileDialogService = r, this.environmentService.remoteAuthority && s.getEnvironment().then(o => {
      o && this.validateRemoteWorkspace();
    });
  }
  async validateRemoteWorkspace() {
    const e = this.contextService.getWorkspace(),
      t = e.configuration ?? e.folders.at(0)?.uri;
    if (!t || (await this.fileService.exists(t))) return;
    if ((await this.dialogService.confirm({
      type: "warning",
      message: k(9008, null),
      detail: k(9009, null),
      primaryButton: k(9010, null)
    })).confirmed) return e.configuration ? this.fileDialogService.pickWorkspaceAndOpen({}) : this.fileDialogService.pickFolderAndOpen({});
  }
};
ZQn.ID = "workbench.contrib.remoteInvalidWorkspaceDetector", ZQn = re([C(0, Mi), C(1, Mc), C(2, nr), C(3, ei), C(4, Uf), C(5, Jd)], ZQn);
var ZAk = yn.as(Mu.Workbench);
ls(XQn.ID, XQn, ds.BlockStartup), ZAk.registerWorkbenchContribution(jDa, 3), ls(ZQn.ID, ZQn, ds.BlockStartup);
var QAk = !0;
if (QAk) {
  class e extends vt {
    constructor() {
      super({
        id: "workbench.action.triggerReconnect",
        title: De(9054, "Connection: Trigger Reconnect"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(i) {
      $G.debugTriggerReconnection();
    }
  }
  class t extends vt {
    constructor() {
      super({
        id: "workbench.action.pauseSocketWriting",
        title: De(9055, "Connection: Pause socket writing"),
        category: Kn.Developer,
        f1: !0
      });
    }
    async run(i) {
      $G.debugPauseSocketWriting();
    }
  }
  Ye(e), Ye(t);
}
var FBm = {
  type: "string",
  enum: ["ui", "workspace"],
  enumDescriptions: [k(9011, null), k(9012, null)]
};
yn.as(gu.Configuration).registerConfiguration({
  id: "remote",
  title: k(9013, null),
  type: "object",
  properties: {
    "remote.extensionKind": {
      type: "object",
      markdownDescription: k(9014, null),
      patternProperties: {
        [OBm]: {
          oneOf: [{
            type: "array",
            items: FBm
          }, FBm],
          default: ["ui"]
        }
      },
      default: {
        "pub.name": ["ui"]
      }
    },
    "remote.restoreForwardedPorts": {
      type: "boolean",
      markdownDescription: k(9015, null),
      default: !0
    },
    "remote.autoForwardPorts": {
      type: "boolean",
      markdownDescription: k(9016, null, "`#remote.autoForwardPortsSource#`"),
      default: !0
    },
    "remote.autoForwardPortsSource": {
      type: "string",
      markdownDescription: k(9017, null, "`#remote.autoForwardPorts#`", "`#remote.autoForwardPortsSource#`"),
      enum: ["process", "output", "hybrid"],
      enumDescriptions: [k(9018, null), k(9019, null), k(9020, null)],
      default: "process"
    },
    "remote.autoForwardPortsFallback": {
      type: "number",
      default: 20,
      markdownDescription: k(9021, null)
    },
    "remote.forwardOnOpen": {
      type: "boolean",
      description: k(9022, null),
      default: !0
    },
    "remote.portsAttributes": {
      type: "object",
      patternProperties: {
        "(^\\d+(-\\d+)?$)|(.+)": {
          type: "object",
          description: k(9023, null),
          properties: {
            onAutoForward: {
              type: "string",
              enum: ["notify", "openBrowser", "openBrowserOnce", "openPreview", "silent", "ignore"],
              enumDescriptions: [k(9024, null), k(9025, null), k(9026, null), k(9027, null), k(9028, null), k(9029, null)],
              description: k(9030, null),
              default: "notify"
            },
            elevateIfNeeded: {
              type: "boolean",
              description: k(9031, null),
              default: !1
            },
            label: {
              type: "string",
              description: k(9032, null),
              default: k(9033, null)
            },
            requireLocalPort: {
              type: "boolean",
              markdownDescription: k(9034, null),
              default: !1
            },
            protocol: {
              type: "string",
              enum: ["http", "https"],
              description: k(9035, null)
            }
          },
          default: {
            label: k(9036, null),
            onAutoForward: "notify"
          }
        }
      },
      markdownDescription: k(9037, null),
      defaultSnippets: [{
        body: {
          "${1:3000}": {
            label: "${2:Application}",
            onAutoForward: "openPreview"
          }
        }
      }],
      errorMessage: k(9038, null),
      additionalProperties: !1,
      default: {
        443: {
          protocol: "https"
        },
        8443: {
          protocol: "https"
        }
      }
    },
    "remote.otherPortsAttributes": {
      type: "object",
      properties: {
        onAutoForward: {
          type: "string",
          enum: ["notify", "openBrowser", "openPreview", "silent", "ignore"],
          enumDescriptions: [k(9039, null), k(9040, null), k(9041, null), k(9042, null), k(9043, null)],
          description: k(9044, null),
          default: "notify"
        },
        elevateIfNeeded: {
          type: "boolean",
          description: k(9045, null),
          default: !1
        },
        label: {
          type: "string",
          description: k(9046, null),
          default: k(9047, null)
        },
        requireLocalPort: {
          type: "boolean",
          markdownDescription: k(9048, null),
          default: !1
        },
        protocol: {
          type: "string",
          enum: ["http", "https"],
          description: k(9049, null)
        }
      },
      defaultSnippets: [{
        body: {
          onAutoForward: "ignore"
        }
      }],
      markdownDescription: k(9050, null, "`#remote.portsAttributes#`"),
      additionalProperties: !1
    },
    "remote.localPortHost": {
      type: "string",
      enum: ["localhost", "allInterfaces"],
      default: "localhost",
      description: k(9051, null)
    },
    [NBm]: {
      type: "array",
      markdownDescription: k(9052, null),
      default: sw?.remoteDefaultExtensionsIfInstalledLocally || [],
      items: {
        type: "string",
        pattern: OBm,
        patternErrorMessage: k(9053, null)
      }
    }
  }
}), I(), ms(), pr(), I(), we(), $Z();
var QQn = class extends Ee {
  constructor(e, t) {
    super();
    const n = t.options?.tunnelProvider?.showPortCandidate;
    n && this._register(e.setCandidateFilter(async i => {
      const r = await Promise.all(i.map(o => n(o.host, o.port, o.detail ?? ""))),
        s = [];
      if (r.length !== i.length) return i;
      for (let o = 0; o < i.length; o++) r[o] && s.push(i[o]);
      return s;
    }));
  }
};
QQn.ID = "workbench.contrib.showPortCandidate", QQn = re([C(0, IL), C(1, fH)], QQn), I(), ut(), B2(), we(), $Z(), lo(), Qt(), Xn(), dn();
var JQn = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.openerService = n;
    const o = t.options?.tunnelProvider?.tunnelFactory;
    if (o) {
      s.createKey(ZWn.key, !0);
      let a = t.options?.tunnelProvider?.features?.privacyOptions ?? [];
      t.options?.tunnelProvider?.features?.public && a.length === 0 && (a = [{
        id: "private",
        label: k(8946, null),
        themeIcon: "lock"
      }, {
        id: "public",
        label: k(8947, null),
        themeIcon: "eye"
      }]), this._register(e.setTunnelProvider({
        forwardPort: async (l, u) => {
          let h;
          try {
            h = o(l, u);
          } catch {
            r.trace("tunnelFactory: tunnel provider error");
          }
          if (!h) return;
          let p;
          try {
            p = await h;
          } catch (v) {
            return r.trace("tunnelFactory: tunnel provider promise error"), v instanceof Error ? v.message : void 0;
          }
          const g = p.localAddress.startsWith("http") ? p.localAddress : `http://${p.localAddress}`;
          return {
            tunnelRemotePort: p.remoteAddress.port,
            tunnelRemoteHost: p.remoteAddress.host,
            localAddress: await this.resolveExternalUri(g),
            privacy: p.privacy ?? (p.public ? Nte.Public : Nte.Private),
            protocol: p.protocol ?? pB.Http,
            dispose: async () => {
              await p.dispose();
            }
          };
        }
      }));
      const c = t.options?.tunnelProvider?.features ? {
        features: {
          elevation: !!t.options?.tunnelProvider?.features?.elevation,
          public: !!t.options?.tunnelProvider?.features?.public,
          privacyOptions: a,
          protocol: t.options?.tunnelProvider?.features?.protocol === void 0 ? !0 : !!t.options?.tunnelProvider?.features?.protocol
        }
      } : void 0;
      i.setTunnelInformation(c);
    }
  }
  async resolveExternalUri(e) {
    try {
      return (await this.openerService.resolveExternalUri(Ae.parse(e))).resolved.toString();
    } catch {
      return e;
    }
  }
};
JQn.ID = "workbench.contrib.tunnelFactory", JQn = re([C(0, hL), C(1, fH), C(2, zs), C(3, IL), C(4, Gn), C(5, Tn)], JQn), I(), ut(), Jt(), Qt(), ep(), di(), Vn(), Sn(), nt(), us(), Ar(), ka(), mc(), dn(), bd(), pr(), lo(), tc(), wi(), bp(), Mp(), Zp(), we(), Ir(), jr(), Em(), ao(), Ct(), wm(), Xn(), tr(), iHe(), Hhe(), I(), nt(), Ct(), Vn(), Iz(), ni(), wi(), dn(), we(), Qt(), Ui(), hi(), Bg(), I(), ut(), Si();
var JAk = class {
    constructor() {
      this.providers = new Map();
    }
    registerProvider(e, t) {
      this.providers.set(e, t);
    }
    getProvider(e) {
      return this.providers.get(e);
    }
  },
  eRk = new JAk(),
  BBm = [{
    id: "welcome.showNewFileEntries",
    title: k(11722, null),
    description: k(11723, null),
    icon: Oe.newFile,
    content: {
      type: "startEntry",
      command: "command:welcome.showNewFileEntries"
    }
  }, {
    id: "topLevelOpenMac",
    title: k(11724, null),
    description: k(11725, null),
    icon: Oe.folderOpened,
    when: "!isWeb && isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFileFolder"
    }
  }, {
    id: "topLevelOpenFile",
    title: k(11726, null),
    description: k(11727, null),
    icon: Oe.goToFile,
    when: "isWeb || !isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFile"
    }
  }, {
    id: "topLevelOpenFolder",
    title: k(11728, null),
    description: k(11729, null),
    icon: Oe.folderOpened,
    when: "!isWeb && !isMac",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFolder"
    }
  }, {
    id: "topLevelOpenFolderWeb",
    title: k(11730, null),
    description: k(11731, null),
    icon: Oe.folderOpened,
    when: "!openFolderWorkspaceSupport && workbenchState == 'workspace'",
    content: {
      type: "startEntry",
      command: "command:workbench.action.files.openFolderViaWorkspace"
    }
  }, {
    id: "topLevelGitClone",
    title: k(11732, null),
    description: k(11733, null),
    when: "config.git.enabled && !git.missing",
    icon: Oe.sourceControl,
    content: {
      type: "startEntry",
      command: "command:git.clone"
    }
  }, {
    id: "topLevelGitOpen",
    title: k(11734, null),
    description: k(11735, null),
    when: "workspacePlatform == 'webworker'",
    icon: Oe.sourceControl,
    content: {
      type: "startEntry",
      command: "command:remoteHub.openRepository"
    }
  }, {
    id: "topLevelShowWalkthroughs",
    title: k(11736, null),
    description: k(11737, null),
    icon: Oe.checklist,
    when: "allWalkthroughsHidden",
    content: {
      type: "startEntry",
      command: "command:welcome.showAllWalkthroughs"
    }
  }, {
    id: "topLevelRemoteOpen",
    title: k(11738, null),
    description: k(11739, null),
    when: "!isWeb",
    icon: Oe.remote,
    content: {
      type: "startEntry",
      command: "command:workbench.action.remote.showMenu"
    }
  }, {
    id: "topLevelOpenTunnel",
    title: k(11740, null),
    description: k(11741, null),
    when: "isWeb && showRemoteStartEntryInWeb",
    icon: Oe.remote,
    content: {
      type: "startEntry",
      command: "command:workbench.action.remote.showWebStartEntryActions"
    }
  }],
  UBm = [];
Ul(), Sn(), I(), ut();