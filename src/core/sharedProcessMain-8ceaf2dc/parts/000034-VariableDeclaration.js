var wm = class extends U9 {
    constructor(e) {
      if (super(), typeof e == "number") this.splitter = e, this.spitterLen = 1;else {
        const t = Buffer.isBuffer(e) ? e : Buffer.from(e);
        this.splitter = t.length === 1 ? t[0] : t, this.spitterLen = t.length;
      }
    }
    _transform(e, t, i) {
      this.buffer ? this.buffer = Buffer.concat([this.buffer, e]) : this.buffer = e;
      let r = 0;
      for (; r < this.buffer.length;) {
        const s = typeof this.splitter == "number" ? this.buffer.indexOf(this.splitter, r) : _f(this.buffer, this.splitter, r);
        if (s === -1) break;
        this.push(this.buffer.slice(r, s + this.spitterLen)), r = s + this.spitterLen;
      }
      this.buffer = r === this.buffer.length ? void 0 : this.buffer.slice(r), i();
    }
    _flush(e) {
      this.buffer && this.push(this.buffer), e();
    }
  },
  $9 = [pm, gm],
  Hu = "remoteTunnelSession",
  zu = "remoteTunnelIsService",
  Ku = class extends $ {
    constructor(e, t, i, r, s, n) {
      super(), this.productService = e, this.environmentService = t, this.configurationService = s, this.storageService = n, this._onDidTokenFailedEmitter = this._register(new D()), this.onDidTokenFailed = this._onDidTokenFailedEmitter.event, this._onDidChangeTunnelStatusEmitter = this._register(new D()), this.onDidChangeTunnelStatus = this._onDidChangeTunnelStatusEmitter.event, this._onDidChangeModeEmitter = this._register(new D()), this.onDidChangeMode = this._onDidChangeModeEmitter.event, this._mode = ha, this._initialized = !1, this.defaultOnOutput = (o, a) => {
        a ? this._logger.error(o) : this._logger.info(o);
      }, this._logger = this._register(i.createLogger(z(t.logsHome, `${mm}.log`), {
        id: mm,
        name: O9
      })), this._startTunnelProcessDelayer = new yc(100), this._register(this._logger.onDidChangeLogLevel(o => this._logger.info("Log level changed to " + _o(o)))), this._register(r.onWillShutdown(() => {
        this._tunnelProcess?.cancel(), this._tunnelProcess = void 0, this.dispose();
      })), this._register(s.onDidChangeConfiguration(o => {
        $9.some(a => o.affectsConfiguration(a)) && this._startTunnelProcessDelayer.trigger(() => this.updateTunnelProcess());
      })), this._mode = this._restoreMode(), this._tunnelStatus = ht.uninitialized;
    }
    async getTunnelStatus() {
      return this._tunnelStatus;
    }
    setTunnelStatus(e) {
      this._tunnelStatus = e, this._onDidChangeTunnelStatusEmitter.fire(e);
    }
    setMode(e) {
      Sm(this._mode, e) || (this._mode = e, this._storeMode(e), this._onDidChangeModeEmitter.fire(this._mode), e.active ? (this._logger.info(`Session updated: ${e.session.accountLabel} (${e.session.providerId}) (service=${e.asService})`), e.session.token && this._logger.info(`Session token updated: ${e.session.accountLabel} (${e.session.providerId})`)) : this._logger.info("Session reset"));
    }
    getMode() {
      return Promise.resolve(this._mode);
    }
    async initialize(e) {
      if (this._initialized) return this._tunnelStatus;
      this._initialized = !0, this.setMode(e);
      try {
        await this._startTunnelProcessDelayer.trigger(() => this.updateTunnelProcess());
      } catch (t) {
        this._logger.error(t);
      }
      return this._tunnelStatus;
    }
    getTunnelCommandLocation() {
      if (!this._tunnelCommand) {
        let e;
        Si ? e = this.environmentService.appRoot : Ae ? e = this.environmentService.appRoot : e = Kt(Kt(this.environmentService.appRoot)), this._tunnelCommand = q(e, "bin", `${this.productService.tunnelApplicationName}${Ae ? ".exe" : ""}`);
      }
      return this._tunnelCommand;
    }
    async startTunnel(e) {
      if (Sm(this._mode, e) && this._tunnelStatus.type !== "disconnected") return this._tunnelStatus;
      this.setMode(e);
      try {
        await this._startTunnelProcessDelayer.trigger(() => this.updateTunnelProcess());
      } catch (t) {
        this._logger.error(t);
      }
      return this._tunnelStatus;
    }
    async stopTunnel() {
      if (this._tunnelProcess && (this._tunnelProcess.cancel(), this._tunnelProcess = void 0), this._mode.active) {
        const e = this._mode.asService;
        this.setMode(ha);
        try {
          e && this.runCodeTunnelCommand("uninstallService", ["service", "uninstall"]);
        } catch (t) {
          this._logger.error(t);
        }
      }
      try {
        await this.runCodeTunnelCommand("stop", ["kill"]);
      } catch (e) {
        this._logger.error(e);
      }
      this.setTunnelStatus(ht.disconnected());
    }
    async updateTunnelProcess() {
      this._tunnelProcess && (this._tunnelProcess.cancel(), this._tunnelProcess = void 0);
      let e = "",
        t = !1;
      const i = (c, l) => {
          l ? this._logger.error(c) : e += c, !this.environmentService.isBuilt && c.startsWith("   Compiling") && this.setTunnelStatus(ht.connecting(y(2216, null)));
        },
        r = this.runCodeTunnelCommand("status", ["status"], i);
      this._tunnelProcess = r;
      try {
        if (await r, this._tunnelProcess !== r) return;
        let c;
        try {
          c = JSON.parse(e.trim().split(`
`).find(l => l.startsWith("{")));
        } catch {
          this._logger.error(`Could not parse status output: ${JSON.stringify(e.trim())}`), this.setTunnelStatus(ht.disconnected());
          return;
        }
        if (t = c.service_installed, this._logger.info(c.tunnel ? "Other tunnel running, attaching..." : "No other tunnel running"), !c.tunnel && !this._mode.active) {
          this.setTunnelStatus(ht.disconnected());
          return;
        }
      } catch (c) {
        this._logger.error(c), this.setTunnelStatus(ht.disconnected());
        return;
      } finally {
        this._tunnelProcess === r && (this._tunnelProcess = void 0);
      }
      const s = this._mode.active ? this._mode.session : void 0;
      if (s && s.token) {
        const c = s.token;
        this.setTunnelStatus(ht.connecting(y(2217, null, s.accountLabel, s.providerId)));
        const l = (d, f) => {
            d = d.replaceAll(c, "*".repeat(4)), i(d, f);
          },
          h = this.runCodeTunnelCommand("login", ["user", "login", "--provider", s.providerId, "--log", _o(this._logger.getLevel())], l, {
            VSCODE_CLI_ACCESS_TOKEN: c
          });
        this._tunnelProcess = h;
        try {
          if (await h, this._tunnelProcess !== h) return;
        } catch (d) {
          this._logger.error(d), this._tunnelProcess = void 0, this._onDidTokenFailedEmitter.fire(s), this.setTunnelStatus(ht.disconnected(s));
          return;
        }
      }
      const n = this._getTunnelName();
      n ? this.setTunnelStatus(ht.connecting(y(2218, null, n))) : this.setTunnelStatus(ht.connecting(y(2219, null)));
      const o = ["--accept-server-license-terms", "--log", _o(this._logger.getLevel())];
      n ? o.push("--name", n) : o.push("--random-name");
      let a = !1;
      return this._mode.active && this._mode.asService && !t && (a = (await this.installTunnelService(o)) === !1), this.serverOrAttachTunnel(s, o, a);
    }
    async installTunnelService(e) {
      let t;
      try {
        t = await this.runCodeTunnelCommand("serviceInstall", ["service", "install", ...e]);
      } catch (i) {
        this._logger.error(i), t = 1;
      }
      if (t !== 0) {
        const i = y(2220, null);
        return this._logger.warn(i), this.setTunnelStatus(ht.connecting(i)), !1;
      }
      return !0;
    }
    async serverOrAttachTunnel(e, t, i) {
      t.push("--parent-process-id", String(process.pid)), this._preventSleep() && t.push("--no-sleep");
      let r = !1;
      const s = this.runCodeTunnelCommand("tunnel", t, (n, o) => {
        o ? this._logger.error(n) : this._logger.info(n), n.includes("Connected to an existing tunnel process") && (r = !0);
        const a = n.match(/Open this link in your browser (https:\/\/([^\/\s]+)\/([^\/\s]+)\/([^\/\s]+))/);
        if (a) {
          const c = {
            link: a[1],
            domain: a[2],
            tunnelName: a[4],
            isAttached: r
          };
          this.setTunnelStatus(ht.connected(c, i));
        } else n.match(/error refreshing token/) && (s.cancel(), this._onDidTokenFailedEmitter.fire(e), this.setTunnelStatus(ht.disconnected(e)));
      });
      this._tunnelProcess = s, s.finally(() => {
        s === this._tunnelProcess && (this._logger.info("tunnel process terminated"), this._tunnelProcess = void 0, this._mode = ha, this.setTunnelStatus(ht.disconnected()));
      });
    }
    runCodeTunnelCommand(e, t, i = this.defaultOnOutput, r) {
      return Ut(s => new Promise((n, o) => {
        s.isCancellationRequested && n(-1);
        let a;
        const c = ["ignore", "pipe", "pipe"];
        if (s.onCancellationRequested(() => {
          a && (this._logger.info(`${e} terminating(${a.pid})`), a.kill());
        }), !this.environmentService.isBuilt) i(`Building tunnel CLI from sources and run
`, !1), i(`${e} Spawning: cargo run -- tunnel ${t.join(" ")}
`, !1), a = ym("cargo", ["run", "--", "tunnel", ...t], {
          cwd: q(this.environmentService.appRoot, "cli"),
          stdio: c,
          env: {
            ...process.env,
            RUST_BACKTRACE: "1",
            ...r
          }
        });else {
          i(`Running tunnel CLI
`, !1);
          const l = this.getTunnelCommandLocation();
          i(`${e} Spawning: ${l} tunnel ${t.join(" ")}
`, !1), a = ym(l, ["tunnel", ...t], {
            cwd: M9(),
            stdio: c,
            env: {
              ...process.env,
              ...r
            }
          });
        }
        a.stdout.pipe(new wm(`
`)).on("data", l => {
          if (a) {
            const h = l.toString();
            i(h, !1);
          }
        }), a.stderr.pipe(new wm(`
`)).on("data", l => {
          if (a) {
            const h = l.toString();
            i(h, !0);
          }
        }), a.on("exit", l => {
          a && (i(`${e} exit(${a.pid}): + ${l} `, !1), a = void 0, n(l || 0));
        }), a.on("error", l => {
          a && (i(`${e} error(${a.pid}): + ${l} `, !0), a = void 0, o());
        });
      }));
    }
    async getTunnelName() {
      return this._getTunnelName();
    }
    _preventSleep() {
      return !!this.configurationService.getValue(gm);
    }
    _getTunnelName() {
      let e = this.configurationService.getValue(pm) || F9();
      return e = e.replace(/^-+/g, "").replace(/[^\w-]/g, "").substring(0, 20), e || void 0;
    }
    _restoreMode() {
      try {
        const e = this.storageService.get(Hu, -1),
          t = this.storageService.getBoolean(zu, -1, !1);
        if (e) {
          const i = JSON.parse(e);
          if (i && Ce(i.accountLabel) && Ce(i.sessionId) && Ce(i.providerId)) return {
            active: !0,
            session: i,
            asService: t
          };
          this._logger.error("Problems restoring session from storage, invalid format", i);
        }
      } catch (e) {
        this._logger.error("Problems restoring session from storage", e);
      }
      return ha;
    }
    _storeMode(e) {
      if (e.active) {
        const t = {
          providerId: e.session.providerId,
          sessionId: e.session.sessionId,
          accountLabel: e.session.accountLabel
        };
        this.storageService.store(Hu, JSON.stringify(t), -1, 1), this.storageService.store(zu, e.asService, -1, 1);
      } else this.storageService.remove(Hu, -1), this.storageService.remove(zu, -1);
    }
  };
Ku = C([E(0, be), E(1, vt), E(2, mo), E(3, _m), E(4, ut), E(5, di)], Ku);
function W9(e, t) {
  return e && t ? e.sessionId === t.sessionId && e.providerId === t.providerId && e.token === t.token : e === t;
}
var Sm = (e, t) => e.active !== t.active ? !1 : e.active && t.active ? e.asService === t.asService && W9(e.session, t.session) : !0;
g();
var ju = class extends eu {
  constructor(e, t, i, r, s) {
    super(P.file(e.extensionsPath), t, i, r, s);
  }
};
ju = C([E(0, vt), E(1, ze), E(2, Bt), E(3, Tt), E(4, se)], ju), g();
var V9 = class {
  constructor(e) {
    this.channel = e;
  }
  get ignoredRecommendations() {
    throw new Error("not supported");
  }
  promptImportantExtensionsInstallNotification(e) {
    return this.channel.call("promptImportantExtensionsInstallNotification", [e]);
  }
  promptWorkspaceRecommendations(e) {
    throw new Error("not supported");
  }
  hasToIgnoreRecommendationNotifications() {
    throw new Error("not supported");
  }
};
g();
var Xu = class {
  constructor(e, t) {
    return this.windowId = e, Dt.toService(t.getChannel("nativeHost"), {
      context: e,
      properties: (() => {
        const i = new Map();
        return i.set("windowId", e), i;
      })()
    });
  }
};
Xu = C([E(1, Eo)], Xu), g(), g();
var Yu = class extends $ {
  constructor(e, t) {
    super(), this.fileService = e, this.productService = t, this.allConfigBasedTips = new Map(), this.productService.configBasedExtensionTips && Object.entries(this.productService.configBasedExtensionTips).forEach(([, i]) => this.allConfigBasedTips.set(i.configPath, i));
  }
  getConfigBasedTips(e) {
    return this.getValidConfigBasedTips(e);
  }
  async getImportantExecutableBasedTips() {
    return [];
  }
  async getOtherExecutableBasedTips() {
    return [];
  }
  async getValidConfigBasedTips(e) {
    const t = [];
    for (const [i, r] of this.allConfigBasedTips) if (!(r.configScheme && r.configScheme !== e.scheme)) try {
      const s = (await this.fileService.readFile(z(e, i))).value.toString();
      for (const [n, o] of Object.entries(r.recommendations)) (!o.contentPattern || new RegExp(o.contentPattern, "mig").test(s)) && t.push({
        extensionId: n,
        extensionName: o.name,
        configName: r.configName,
        important: !!o.important,
        isExtensionPack: !!o.isExtensionPack,
        whenNotInstalled: o.whenNotInstalled
      });
    } catch {}
    return t;
  }
};
Yu = C([E(0, ze), E(1, be)], Yu);
var Em = "extensionTips/promptedExecutableTips",
  bm = "extensionTips/lastPromptedMediumImpExeTime",
  Ju = class extends Yu {
    constructor(e, t, i, r, s, n, o, a) {
      super(o, a), this.userHome = e, this.windowEvents = t, this.extensionManagementService = r, this.storageService = s, this.extensionRecommendationNotificationService = n, this.highImportanceExecutableTips = new Map(), this.mediumImportanceExecutableTips = new Map(), this.allOtherExecutableTips = new Map(), this.highImportanceTipsByExe = new Map(), this.mediumImportanceTipsByExe = new Map(), this.highImportancePromptDelay = this._register(new Ft()), this.mediumImportancePromptDelay = this._register(new Ft()), a.exeBasedExtensionTips && Object.entries(a.exeBasedExtensionTips).forEach(([c, l]) => {
        const h = [],
          d = [],
          f = [];
        Object.entries(l.recommendations).forEach(([p, m]) => {
          m.important ? l.important ? h.push({
            extensionId: p,
            extensionName: m.name,
            isExtensionPack: !!m.isExtensionPack
          }) : d.push({
            extensionId: p,
            extensionName: m.name,
            isExtensionPack: !!m.isExtensionPack
          }) : f.push({
            extensionId: p,
            extensionName: m.name,
            isExtensionPack: !!m.isExtensionPack
          });
        }), h.length && this.highImportanceExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: h
        }), d.length && this.mediumImportanceExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: d
        }), f.length && this.allOtherExecutableTips.set(c, {
          exeFriendlyName: l.friendlyName,
          windowsPath: l.windowsPath,
          recommendations: f
        });
      }), Lr(async () => {
        await this.collectTips(), this.promptHighImportanceExeBasedTip(), this.promptMediumImportanceExeBasedTip();
      }, 3e3, this._store);
    }
    async getImportantExecutableBasedTips() {
      const e = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        t = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips);
      return [...e, ...t];
    }
    getOtherExecutableBasedTips() {
      return this.getValidExecutableBasedExtensionTips(this.allOtherExecutableTips);
    }
    async collectTips() {
      const e = await this.getValidExecutableBasedExtensionTips(this.highImportanceExecutableTips),
        t = await this.getValidExecutableBasedExtensionTips(this.mediumImportanceExecutableTips),
        i = await this.extensionManagementService.getInstalled();
      this.highImportanceTipsByExe = this.groupImportantTipsByExe(e, i), this.mediumImportanceTipsByExe = this.groupImportantTipsByExe(t, i);
    }
    groupImportantTipsByExe(e, t) {
      const i = new Map();
      e.forEach(o => i.set(o.extensionId.toLowerCase(), o));
      const {
          uninstalled: r
        } = this.groupByInstalled([...i.keys()], t),
        s = this.getPromptedExecutableTips(),
        n = new Map();
      for (const o of r) {
        const a = i.get(o);
        if (a && (!s[a.exeName] || !s[a.exeName].includes(a.extensionId))) {
          let c = n.get(a.exeName);
          c || (c = [], n.set(a.exeName, c)), c.push(a);
        }
      }
      return n;
    }
    promptHighImportanceExeBasedTip() {
      if (this.highImportanceTipsByExe.size === 0) return;
      const [e, t] = [...this.highImportanceTipsByExe.entries()][0];
      this.promptExeRecommendations(t).then(i => {
        switch (i) {
          case "reacted":
            this.addToRecommendedExecutables(t[0].exeName, t);
            break;
          case "ignored":
            this.highImportanceTipsByExe.delete(e);
            break;
          case "incompatibleWindow":
            {
              const r = B.once(B.latch(B.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
              this._register(r(() => this.promptHighImportanceExeBasedTip()));
              break;
            }
          case "toomany":
            {
              this.scheduleHighImportancePrompt(3600 * 1e3);
              break;
            }
        }
      });
    }
    promptMediumImportanceExeBasedTip() {
      if (this.mediumImportanceTipsByExe.size === 0) return;
      const e = this.getLastPromptedMediumExeTime(),
        t = Date.now() - e,
        i = 10080 * 60 * 1e3;
      if (t < i) {
        this.scheduleMediumImportancePrompt(i - t);
        return;
      }
      const [r, s] = [...this.mediumImportanceTipsByExe.entries()][0];
      this.promptExeRecommendations(s).then(n => {
        switch (n) {
          case "reacted":
            {
              this.updateLastPromptedMediumExeTime(Date.now()), this.mediumImportanceTipsByExe.delete(r), this.addToRecommendedExecutables(s[0].exeName, s), this.scheduleMediumImportancePrompt(i);
              break;
            }
          case "ignored":
            this.mediumImportanceTipsByExe.delete(r), this.promptMediumImportanceExeBasedTip();
            break;
          case "incompatibleWindow":
            {
              const o = B.once(B.latch(B.any(this.windowEvents.onDidOpenMainWindow, this.windowEvents.onDidFocusMainWindow)));
              this._register(o(() => this.promptMediumImportanceExeBasedTip()));
              break;
            }
          case "toomany":
            {
              this.scheduleMediumImportancePrompt(3600 * 1e3);
              break;
            }
        }
      });
    }
    scheduleHighImportancePrompt(e) {
      this.highImportancePromptDelay.value = Lr(() => {
        this.highImportancePromptDelay.clear(), this.promptHighImportanceExeBasedTip();
      }, e);
    }
    scheduleMediumImportancePrompt(e) {
      this.mediumImportancePromptDelay.value = Lr(() => {
        this.mediumImportancePromptDelay.clear(), this.promptMediumImportanceExeBasedTip();
      }, e);
    }
    async promptExeRecommendations(e) {
      const t = await this.extensionManagementService.getInstalled(1),
        i = e.filter(r => !r.whenNotInstalled || r.whenNotInstalled.every(s => t.every(n => !j(n.identifier, {
          id: s
        })))).map(({
          extensionId: r
        }) => r.toLowerCase());
      return this.extensionRecommendationNotificationService.promptImportantExtensionsInstallNotification({
        extensions: i,
        source: 3,
        name: e[0].exeFriendlyName,
        searchValue: `@exe:"${e[0].exeName}"`
      });
    }
    getLastPromptedMediumExeTime() {
      let e = this.storageService.getNumber(bm, -1);
      return e || (e = Date.now(), this.updateLastPromptedMediumExeTime(e)), e;
    }
    updateLastPromptedMediumExeTime(e) {
      this.storageService.store(bm, e, -1, 1);
    }
    getPromptedExecutableTips() {
      return JSON.parse(this.storageService.get(Em, -1, "{}"));
    }
    addToRecommendedExecutables(e, t) {
      const i = this.getPromptedExecutableTips();
      i[e] = t.map(({
        extensionId: r
      }) => r.toLowerCase()), this.storageService.store(Em, JSON.stringify(i), -1, 0);
    }
    groupByInstalled(e, t) {
      const i = [],
        r = [],
        s = t.reduce((n, o) => (n.add(o.identifier.id.toLowerCase()), n), new Set());
      return e.forEach(n => {
        s.has(n.toLowerCase()) ? i.push(n) : r.push(n);
      }), {
        installed: i,
        uninstalled: r
      };
    }
    async getValidExecutableBasedExtensionTips(e) {
      const t = [],
        i = new Map();
      for (const r of e.keys()) {
        const s = e.get(r);
        if (!s || !Ba(s.recommendations)) continue;
        const n = [];
        Ae ? s.windowsPath && n.push(s.windowsPath.replace("%USERPROFILE%", () => pt.USERPROFILE).replace("%ProgramFiles(x86)%", () => pt["ProgramFiles(x86)"]).replace("%ProgramFiles%", () => pt.ProgramFiles).replace("%APPDATA%", () => pt.APPDATA).replace("%WINDIR%", () => pt.WINDIR)) : (n.push(q("/usr/local/bin", r)), n.push(q("/usr/bin", r)), n.push(q(this.userHome.fsPath, r)));
        for (const o of n) {
          let a = i.get(o);
          if (a === void 0 && (a = await this.fileService.exists(P.file(o)), i.set(o, a)), a) for (const {
            extensionId: c,
            extensionName: l,
            isExtensionPack: h,
            whenNotInstalled: d
          } of s.recommendations) t.push({
            extensionId: c,
            extensionName: l,
            isExtensionPack: h,
            exeName: r,
            exeFriendlyName: s.exeFriendlyName,
            windowsPath: s.windowsPath,
            whenNotInstalled: d
          });
        }
      }
      return t;
    }
  };
Ju = C([E(2, Vt)], Ju);
var Qu = class extends Ju {
  constructor(e, t, i, r, s, n, o, a) {
    super(e.userHome, s, t, i, r, n, o, a);
  }
};
Qu = C([E(0, vt), E(1, Vt), E(2, Bs), E(3, di), E(4, Jc), E(5, A1), E(6, ze), E(7, be)], Qu), g();
var B9 = class extends Kg {
  constructor(e, t, i, r, s) {
    super(), this.remoteService = i, this.environmentService = r, this.profileStorageDisposables = this._register(new ge()), this.workspaceStorageDisposables = this._register(new ge()), this.applicationStorageProfile = t.defaultProfile, this.ownsApplicationStorage = !s, this.applicationStorage = s ?? this.createApplicationStorage(), this.applicationStorageListener = this._register(this.applicationStorage.onDidChangeStorage(n => this.emitDidChangeValue(-1, n))), this.profileStorageProfile = t.currentProfile, this.profileStorage = this.createProfileStorage(this.profileStorageProfile), this.workspaceStorageId = e?.id, this.workspaceStorage = this.createWorkspaceStorage(e);
  }
  createApplicationStorage() {
    const e = this._register(new kp(this.remoteService.getChannel("storage")));
    return this._register(new en(e));
  }
  shouldKeepOwnedApplicationStorageOpen() {
    return !1;
  }
  createProfileStorage(e) {
    this.profileStorageDisposables.clear(), this.profileStorageProfile = e;
    let t;
    if (zo(e)) t = this.applicationStorage;else {
      const i = this.profileStorageDisposables.add(new Tp(this.remoteService.getChannel("storage"), e));
      t = this.profileStorageDisposables.add(new en(i));
    }
    return this.profileStorageDisposables.add(t.onDidChangeStorage(i => this.emitDidChangeValue(0, i))), t;
  }
  createWorkspaceStorage(e) {
    this.workspaceStorageDisposables.clear(), this.workspaceStorageId = e?.id;
    let t;
    if (e) {
      const i = this.workspaceStorageDisposables.add(new gS(this.remoteService.getChannel("storage"), e));
      t = this.workspaceStorageDisposables.add(new en(i)), this.workspaceStorageDisposables.add(t.onDidChangeStorage(r => this.emitDidChangeValue(1, r)));
    }
    return t;
  }
  async doInitialize() {
    await tt.settled([this.applicationStorage.init(), this.profileStorage.init(), this.workspaceStorage?.init() ?? Promise.resolve()]);
  }
  getStorage(e) {
    const t = this.detachedApplicationStorage;
    if (t) switch (e) {
      case -1:
        return t;
      case 0:
        return this.profileStorage === t ? t : void 0;
      default:
        return;
    }
    switch (e) {
      case -1:
        return this.applicationStorage;
      case 0:
        return this.profileStorage;
      default:
        return this.workspaceStorage;
    }
  }
  async createDetachedApplicationStorageSnapshot(e) {
    const t = new i5();
    await t.updateItems({
      insert: new Map(e)
    });
    const i = this._register(new en(t, {
      hint: Gg.STORAGE_IN_MEMORY
    }));
    return await i.init(), i;
  }
  getLogDetails(e) {
    switch (e) {
      case -1:
        return this.applicationStorageProfile.globalStorageHome.with({
          scheme: ne.file
        }).fsPath;
      case 0:
        return this.profileStorageProfile?.globalStorageHome.with({
          scheme: ne.file
        }).fsPath;
      default:
        return this.workspaceStorageId ? `${z(this.environmentService.workspaceStorageHome, this.workspaceStorageId, "state.vscdb").with({
          scheme: ne.file
        }).fsPath}` : void 0;
    }
  }
  async close() {
    this.stopFlushWhenIdle(), this.emitWillSaveState(Ll.SHUTDOWN);
    for (const i of this.onDiskShouldSaveCallbacks) try {
      await i(Ll.SHUTDOWN);
    } catch (r) {
      console.error(r);
    }
    const e = !this.ownsApplicationStorage || this.shouldKeepOwnedApplicationStorageOpen(),
      t = this.profileStorage === this.applicationStorage;
    if (e) {
      const i = await this.createDetachedApplicationStorageSnapshot(this.applicationStorage.items);
      this.detachedApplicationStorage = i, t && (this.profileStorage = i);
    }
    await tt.settled([e ? this.applicationStorage.flush(0) : this.applicationStorage.close(), t && e ? Promise.resolve() : this.profileStorage.close(), this.workspaceStorage?.close() ?? Promise.resolve()]), this.workspaceStorageDisposables.clear(), e && (this.applicationStorageListener.dispose(), this.profileStorageDisposables.clear());
  }
  async switch(e, t) {
    if (!this.detachedApplicationStorage) return super.switch(e, t);
  }
  async switchToProfile(e) {
    if (!this.canSwitchProfile(this.profileStorageProfile, e)) return;
    const t = this.profileStorage,
      i = t.items;
    t !== this.applicationStorage && (await t.close()), this.profileStorage = this.createProfileStorage(e), await this.profileStorage.init(), this.switchData(i, this.profileStorage, 0);
  }
  async switchToWorkspace(e, t) {
    const i = this.workspaceStorage,
      r = i?.items ?? new Map();
    await i?.close(), this.workspaceStorage = this.createWorkspaceStorage(e), await this.workspaceStorage.init(), this.switchData(r, this.workspaceStorage, 1);
  }
  hasScope(e) {
    return Hg(e) ? this.profileStorageProfile.id === e.id : this.workspaceStorageId === e.id;
  }
};
g();
import * as G9 from "net";
g();
var q9 = (e, t, i, r) => {
    const s = new Uint8Array(16);
    for (let a = 0; a < 16; a++) s[a] = Math.round(Math.random() * 256);
    const n = rw(F.wrap(s));
    return [`GET ${r?.doNotIncludeWsLocalhostPrefix === !0 ? "" : "ws://localhost"}${r?.path ?? e}?${t}&skipWebSocketFrames=true HTTP/1.1`, ...(r?.headers ?? []), "Connection: Upgrade", "Upgrade: websocket", `Sec-WebSocket-Key: ${n}`].join(`\r
`) + `\r
\r
`;
  },
  Vk = F.fromString(`\r
\r
`),
  H9 = new class {
    supports(e) {
      return !0;
    }
    connect({
      host: e,
      port: t
    }, i, r, s) {
      return new Promise((n, o) => {
        const a = G9.createConnection({
          host: e,
          port: t
        }, () => {
          a.removeListener("error", o), a.write(q9(i, r, s));
          const c = l => {
            l.toString().indexOf(`\r
\r
`) >= 0 && (a.off("data", c), n(new Tu(a, s)));
          };
          a.on("data", c);
        });
        a.setNoDelay(!0), a.once("error", o);
      });
    }
  }();
g();
import { homedir as z9, tmpdir as K9 } from "os";
g(), g();
var j9 = 60,
  X9 = j9 * 60,
  Zu = X9 * 24,
  Gk = Zu * 7,
  qk = Zu * 30,
  Hk = Zu * 365;
function Y9(e) {
  return e.getFullYear() + "-" + String(e.getMonth() + 1).padStart(2, "0") + "-" + String(e.getDate()).padStart(2, "0") + "T" + String(e.getHours()).padStart(2, "0") + ":" + String(e.getMinutes()).padStart(2, "0") + ":" + String(e.getSeconds()).padStart(2, "0") + "." + (e.getMilliseconds() / 1e3).toFixed(3).slice(2, 5) + "Z";
}
var Im = /^([^.]+\..+)[:=](.+)$/,
  _e = class {
    constructor(e, t, i) {
      this._args = e, this.paths = t, this.productService = i;
    }
    get appRoot() {
      return Kt(Bi.asFileUri("").fsPath);
    }
    get userHome() {
      return P.file(this.paths.homeDir);
    }
    get userDataPath() {
      return this.paths.userDataDir;
    }
    get appSettingsHome() {
      return P.file(q(this.userDataPath, "User"));
    }
    get tmpDir() {
      return P.file(this.paths.tmpDir);
    }
    get cacheHome() {
      return P.file(this.userDataPath);
    }
    get stateResource() {
      return z(this.appSettingsHome, "globalStorage", "storage.json");
    }
    get userRoamingDataHome() {
      return this.appSettingsHome.with({
        scheme: ne.vscodeUserData
      });
    }
    get userDataSyncHome() {
      return z(this.appSettingsHome, "sync");
    }
    get logsHome() {
      if (!this.args.logsPath) {
        const e = Y9(new Date()).replace(/-|:|\.\d+Z$/g, "");
        this.args.logsPath = q(this.userDataPath, "logs", e);
      }
      return P.file(this.args.logsPath);
    }
    get sync() {
      return this.args.sync;
    }
    get machineSettingsResource() {
      return z(P.file(q(this.userDataPath, "Machine")), "settings.json");
    }
    get workspaceStorageHome() {
      return z(this.appSettingsHome, "workspaceStorage");
    }
    get localHistoryHome() {
      return z(this.appSettingsHome, "History");
    }
    get keyboardLayoutResource() {
      return z(this.userRoamingDataHome, "keyboardLayout.json");
    }
    get argvResource() {
      const e = pt.VSCODE_PORTABLE;
      return e ? P.file(q(e, "argv.json")) : z(this.userHome, this.productService.dataFolderName, "argv.json");
    }
    get isExtensionDevelopment() {
      return !!this.args.extensionDevelopmentPath;
    }
    get untitledWorkspacesHome() {
      return P.file(q(this.userDataPath, "Workspaces"));
    }
    get builtinExtensionsPath() {
      const e = this.args["builtin-extensions-dir"];
      return e ? nr(e) : Vi(q(Bi.asFileUri("").fsPath, "..", "extensions"));
    }
    get extensionsDownloadLocation() {
      const e = this.args["extensions-download-dir"];
      return e ? P.file(nr(e)) : P.file(q(this.userDataPath, "CachedExtensionVSIXs"));
    }
    get extensionsPath() {
      const e = this.args["extensions-dir"];
      if (e) return nr(e);
      const t = pt.VSCODE_EXTENSIONS;
      if (t) return t;
      const i = pt.VSCODE_PORTABLE;
      return i ? q(i, "extensions") : z(this.userHome, this.productService.dataFolderName, "extensions").fsPath;
    }
    get extensionDevelopmentLocationURI() {
      const e = this.args.extensionDevelopmentPath;
      if (Array.isArray(e)) return e.map(t => /^[^:/?#]+?:\/\//.test(t) ? P.parse(t) : P.file(Vi(t)));
    }
    get extensionDevelopmentKind() {
      return this.args.extensionDevelopmentKind?.map(e => e === "ui" || e === "workspace" || e === "web" ? e : "workspace");
    }
    get extensionTestsLocationURI() {
      const e = this.args.extensionTestsPath;
      if (e) return /^[^:/?#]+?:\/\//.test(e) ? P.parse(e) : P.file(Vi(e));
    }
    get disableExtensions() {
      if (this.args["disable-extensions"]) return !0;
      const e = this.args["disable-extension"];
      if (e) {
        if (typeof e == "string") return [e];
        if (Array.isArray(e) && e.length > 0) return e;
      }
      return !1;
    }
    get debugExtensionHost() {
      return J9(this.args, this.isBuilt);
    }
    get debugRenderer() {
      return !!this.args.debugRenderer;
    }
    get isBuilt() {
      return !pt.VSCODE_DEV;
    }
    get verbose() {
      return !!this.args.verbose;
    }
    get logLevel() {
      return this.args.log?.find(e => !Im.test(e));
    }
    get extensionLogLevel() {
      const e = [];
      for (const t of this.args.log || []) {
        const i = Im.exec(t);
        i && i[1] && i[2] && e.push([i[1], i[2]]);
      }
      return e.length ? e : void 0;
    }
    get serviceMachineIdResource() {
      return z(P.file(this.userDataPath), "machineid");
    }
    get crashReporterId() {
      return this.args["crash-reporter-id"];
    }
    get crashReporterDirectory() {
      return this.args["crash-reporter-directory"];
    }
    get disableTelemetry() {
      return !!this.args["disable-telemetry"];
    }
    get disableWorkspaceTrust() {
      return !!this.args["disable-workspace-trust"];
    }
    get useInMemorySecretStorage() {
      return !!this.args["use-inmemory-secretstorage"];
    }
    get policyFile() {
      if (this.args["__enable-file-policy"] || Ze) {
        const e = pt.VSCODE_PORTABLE;
        return e ? P.file(q(e, "policy.json")) : z(this.userHome, this.productService.dataFolderName, "policy.json");
      }
    }
    get continueOn() {
      return this.args.continueOn;
    }
    set continueOn(e) {
      this.args.continueOn = e;
    }
    get args() {
      return this._args;
    }
  };
C([ve], _e.prototype, "appRoot", null), C([ve], _e.prototype, "userHome", null), C([ve], _e.prototype, "userDataPath", null), C([ve], _e.prototype, "appSettingsHome", null), C([ve], _e.prototype, "tmpDir", null), C([ve], _e.prototype, "cacheHome", null), C([ve], _e.prototype, "stateResource", null), C([ve], _e.prototype, "userRoamingDataHome", null), C([ve], _e.prototype, "userDataSyncHome", null), C([ve], _e.prototype, "sync", null), C([ve], _e.prototype, "machineSettingsResource", null), C([ve], _e.prototype, "workspaceStorageHome", null), C([ve], _e.prototype, "localHistoryHome", null), C([ve], _e.prototype, "keyboardLayoutResource", null), C([ve], _e.prototype, "argvResource", null), C([ve], _e.prototype, "isExtensionDevelopment", null), C([ve], _e.prototype, "untitledWorkspacesHome", null), C([ve], _e.prototype, "builtinExtensionsPath", null), C([ve], _e.prototype, "extensionsPath", null), C([ve], _e.prototype, "extensionDevelopmentLocationURI", null), C([ve], _e.prototype, "extensionDevelopmentKind", null), C([ve], _e.prototype, "extensionTestsLocationURI", null), C([ve], _e.prototype, "debugExtensionHost", null), C([ve], _e.prototype, "logLevel", null), C([ve], _e.prototype, "extensionLogLevel", null), C([ve], _e.prototype, "serviceMachineIdResource", null), C([ve], _e.prototype, "disableTelemetry", null), C([ve], _e.prototype, "disableWorkspaceTrust", null), C([ve], _e.prototype, "useInMemorySecretStorage", null), C([ve], _e.prototype, "policyFile", null);
function J9(e, t) {
  return Q9(e["inspect-extensions"], e["inspect-brk-extensions"], 5870, t, e.debugId, e.extensionEnvironment);
}
function Q9(e, t, i, r, s, n) {
  const o = t || e,
    a = o !== void 0 && o !== "" ? Number(o) : NaN,
    c = Number.isNaN(a) ? r ? null : i : a,
    l = c !== null ? !!t : !1;
  let h;
  if (n) try {
    h = JSON.parse(n);
  } catch {}
  return {
    port: c,
    break: l,
    debugId: s,
    env: h
  };
}
g();
import * as xm from "os";
import * as Zi from "path";
var Z9 = process.env.VSCODE_CWD || process.cwd();
function e7(e, t) {
  const i = t7(e, t),
    r = [i];
  return Zi.isAbsolute(i) || r.unshift(Z9), Zi.resolve(...r);
}