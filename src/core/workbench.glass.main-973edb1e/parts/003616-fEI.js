function fEI(t) {
  const e = new Date(t);
  return Number.isNaN(e.getTime()) ? t : `${new Intl.DateTimeFormat(void 0, {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(e)} (${IY(e, !0)})`;
}
var XJc = "monaco-workbench",
  gEI = ["vs", "vs-dark", "hc-light", "hc-black"];
function t5b(t, e) {
  if (Ut.document.body.dataset.cursorGlassMode === "true") return;
  const n = Ut.document.querySelector(`.${XJc}`);
  if (!n) return;
  const i = t.container,
    r = () => {
      i.classList.add(XJc);
      for (const o of gEI) i.classList.toggle(o, n.classList.contains(o));
    };
  r();
  const s = new MutationObserver(r);
  s.observe(n, {
    attributes: !0,
    attributeFilter: ["class"]
  }), e.add(On(() => s.disconnect()));
}
function n5b(t) {
  const e = Ut.document.querySelector(`.${XJc}`);
  if (!e) return;
  const n = Ut.getComputedStyle(e),
    i = t.container,
    r = n.fontFamily.trim();
  r && i.style.setProperty("--cursor-font-family-sans", r);
  const s = n.getPropertyValue("--cursor-font-family-mono").trim();
  s && i.style.setProperty("--cursor-font-family-mono", s);
}
er(), g$(), Gs(), _d(), Ri(), ur(), Vi(), ss(), ds(), bd(), au(), gu(), Sgs(), g_(), lve(), jm(), Ss(), E();
function i5b(t, e, n, i) {
  const r = e.state,
    s = r.type === "ready" ? r.update.version : void 0,
    o = r.type === "ready" ? r.update.productVersion ?? r.update.version : void 0;
  t.trackEvent("update.restart_to_update.clicked", {
    source: i,
    updateState: r.type,
    updateVersion: s,
    targetVersion: o,
    currentVersion: n.version
  });
}
E(), Lt();
var QJc = xt(2624, "Check for Updates..."),
  r5b = xt(2625, "Checking for Updates..."),
  s5b = xt(2626, "Download Update"),
  o5b = xt(2627, "Downloading Update..."),
  a5b = xt(2628, "Install Update"),
  l5b = xt(2629, "Installing Update..."),
  c5b = xt(2630, "Restart to Update");
function u5b(t) {
  switch (t) {
    case "idle":
      return QJc.value;
    case "checking for updates":
      return r5b.value;
    case "available for download":
      return s5b.value;
    case "downloading":
      return o5b.value;
    case "downloaded":
      return a5b.value;
    case "updating":
      return l5b.value;
    case "ready":
      return c5b.value;
    default:
      return;
  }
}
var kq = new pn("updateState", "uninitialized"),
  d5b = new pn("majorMinorUpdateAvailable", !1),
  ZJc = new pn("releaseNotesUrl", ""),
  JJc = new pn("downloadUrl", ""),
  vEI = "cursor.startupMetrics.updateSnapshot",
  h5b = "cursor.startupMetrics.lastVersion",
  p5b = "update/linuxPackageSnoozedVersion";
function _EI() {
  return `${vEI}/${Dse(Ut)}`;
}
function bEI(t) {
  switch (t.type) {
    case "cursor.update.ready":
    case "cursor.update.installationStarted":
    case "cursor.update.restartCompleted":
    case "cursor.update.win32.postRestartSnapshot":
    case "cursor.update.win32.shutdownDuringPendingUpdate":
    case "cursor.update.win32.promotionTriggered":
      return !0;
    default:
      return !1;
  }
}
async function wZs(t) {
  const e = t.get(oc),
    n = t.get(_c);
  if (n.releaseNotesUrl) await e.open(st.parse(n.releaseNotesUrl));else throw new Error(D(11424, null, n.nameLong));
}
function CZs(t) {
  const e = /([0-9]+)\.([0-9]+)\.([0-9]+)/.exec(t);
  if (e) return {
    major: parseInt(e[1]),
    minor: parseInt(e[2]),
    patch: parseInt(e[3])
  };
}
function m5b(t, e) {
  return t.major < e.major || t.minor < e.minor;
}
var _on = class extends at {
  constructor(t, e, n, i, r) {
    if (super(), this.updateNotificationService = r, n.releaseNotesUrl && ZJc.bindTo(i).set(n.releaseNotesUrl), n.downloadUrl && JJc.bindTo(i).set(n.downloadUrl), ih) return;
    const s = t.get(_on.KEY, -1, ""),
      o = t.get(h5b, -1, s);
    t.store(_EI(), JSON.stringify({
      currentVersion: n.version,
      isFirstLaunchAfterUpdate: o !== "" && o !== n.version,
      previousVersion: o || void 0
    }), -1, 1), e.hadLastFocus().then(async a => {
      if (!a) return;
      const l = CZs(s),
        c = CZs(n.version);
      l && c && m5b(l, c) && this.updateNotificationService.setShouldShowReleaseNotes(!0), t.store(_on.KEY, n.version, -1, 1), t.store(h5b, n.version, -1, 1);
    });
  }
};
_on.KEY = "releaseNotes/lastVersion", _on = Ae([F(0, yi), F(1, Ec), F(2, _c), F(3, Dr), F(4, $Pi)], _on);
var TZs = class extends at {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(), this.storageService = t, this.instantiationService = e, this.notificationService = n, this.dialogService = i, this.updateService = r, this.activityService = s, this.contextKeyService = o, this.productService = a, this.openerService = l, this.configurationService = c, this.hostService = u, this.tracingService = d, this.structuredLogService = h, this.analyticsService = p, this.badgeDisposable = this._register(new ei()), this.reportEventsWaiter = this._register(new ei()), this.state = r.state, this.updateStateContextKey = kq.bindTo(this.contextKeyService), this.majorMinorUpdateAvailableContextKey = d5b.bindTo(this.contextKeyService), this._register(r.onStateChange(this.onUpdateStateChange, this)), this.onUpdateStateChange(this.updateService.state);
    const f = this.productService.commit,
      g = this.storageService.get("update/lastKnownVersion", -1);
    f !== g && (this.storageService.remove("update/lastKnownVersion", -1), this.storageService.remove("update/updateNotificationTime", -1)), this.registerGlobalActivityActions(), this.reportEvents(), this.maybeShowLastInstallFailedNotification(), this._register(this.storageService.onDidChangeValue(-1, Yrs, this._store)(() => {
      this.maybeShowLastInstallFailedNotification();
    }));
  }
  maybeShowLastInstallFailedNotification() {
    const t = this.storageService.get(Yrs, -1);
    if (!t) return;
    this.storageService.remove(Yrs, -1);
    let e;
    try {
      e = JSON.parse(t);
    } catch {
      return;
    }
    if (!e?.targetVersion || this.productService.version === e.targetVersion) return;
    M3(new Error("Cursor update install did not complete after restart"), {
      captureContext: {
        tags: {
          client_error_type: "update_install_did_not_complete"
        },
        extra: {
          targetVersion: e.targetVersion,
          currentVersion: this.productService.version,
          quitTime: e.quitTime
        }
      }
    });
    const n = this.productService.nameShort || "Cursor";
    if (e.retrying) {
      this.notificationService.notify({
        severity: ii.Info,
        message: D(11425, null, n, e.targetVersion)
      });
      return;
    }
    this.notificationService.prompt(ii.Warning, D(11426, null, n, e.targetVersion), [{
      label: D(11427, null),
      run: () => this.updateService.checkForUpdates(!0)
    }]);
  }
  async onUpdateStateChange(t) {
    switch (this.updateStateContextKey.set(t.type), t.type) {
      case "disabled":
        t.reason === 5 && this.notificationService.notify({
          severity: ii.Info,
          message: D(11428, null, this.productService.nameLong),
          actions: {
            primary: [Cf({
              id: "",
              label: D(11429, null),
              run: () => this.openerService.open("https://www.cursor.com/downloads")
            })]
          },
          neverShowAgain: {
            id: "no-updates-running-as-admin"
          }
        });
        break;
      case "idle":
        t.error ? this.onError(t.error) : this.state.type === "checking for updates" && this.state.explicit && !mEI() && (await this.hostService.hadLastFocus()) && this.onUpdateNotAvailable();
        break;
      case "available for download":
        this.onUpdateAvailable(t);
        break;
      case "downloaded":
        this.onUpdateDownloaded(t.update);
        break;
      case "ready":
        {
          const n = t.update.productVersion;
          if (n) {
            const i = CZs(this.productService.version),
              r = CZs(n);
            this.majorMinorUpdateAvailableContextKey.set(!!(i && r && m5b(i, r))), this.onUpdateReady(t.update);
          }
          break;
        }
    }
    let e;
    t.type === "available for download" || t.type === "downloaded" || t.type === "ready" ? e = new g8e(1, () => D(11430, null, this.productService.nameShort)) : t.type === "checking for updates" ? e = new Bqi(() => D(11431, null, this.productService.nameShort)) : t.type === "downloading" ? e = new Bqi(() => D(11432, null, this.productService.nameShort)) : t.type === "updating" && (e = new Bqi(() => D(11433, null, this.productService.nameShort))), this.badgeDisposable.clear(), e && (this.badgeDisposable.value = this.activityService.showGlobalActivity({
      badge: e
    })), this.state = t;
  }
  onError(t) {
    /The request timed out|The network connection was lost/i.test(t) || (t = t.replace(/See https:\/\/github\.com\/Squirrel\/Squirrel\.Mac\/issues\/182 for more information\.?/, "To fix this, fully quit Cursor, move it to your Applications folder, then relaunch."), this.notificationService.notify({
      severity: ii.Error,
      message: t,
      source: D(11434, null)
    }));
  }
  onUpdateNotAvailable() {
    this.dialogService.info(D(11435, null));
  }
  onUpdateAvailable(t) {
    const e = t.update;
    if (!this.shouldShowNotification()) return;
    const n = e.productVersion;
    if (n) {
      if (t.packageManager) {
        this.onPackageUpdateAvailable(e, t.packageManager, n);
        return;
      }
      this.notificationService.prompt(Wa.Info, D(11436, null), [{
        label: D(11437, null),
        run: () => this.updateService.downloadUpdate()
      }, {
        label: D(11438, null),
        run: () => {}
      }, {
        label: D(11439, null),
        run: () => {
          this.instantiationService.invokeFunction(wZs);
        }
      }]);
    }
  }
  onPackageUpdateAvailable(t, e, n) {
    if (!(this.state.type === "checking for updates" && this.state.explicit) && this.storageService.get(p5b, -1) === t.version) return;
    const r = e === "deb" ? "apt" : "dnf";
    this.notificationService.prompt(Wa.Info, D(11440, null, this.productService.nameShort, n, r), [{
      label: D(11441, null),
      run: () => this.updateService.downloadUpdate()
    }, {
      label: D(11442, null),
      run: () => this.storageService.store(p5b, t.version, -1, 1)
    }, {
      label: D(11443, null),
      run: () => {
        this.instantiationService.invokeFunction(wZs);
      }
    }]);
  }
  onUpdateDownloaded(t) {
    vr || this.configurationService.getValue("update.enableWindowsBackgroundUpdates") && this.productService.target === "user" || !this.shouldShowNotification() || !t.productVersion || this.configurationService.getValue("update.enableWindowsBackgroundUpdates");
  }
  onUpdateReady(t) {
    !(La && this.productService.target !== "user") && this.shouldShowNotification();
  }
  shouldShowNotification() {
    const t = this.productService.commit,
      e = new Date().getTime(),
      n = this.storageService.get("update/lastKnownVersion", -1);
    return t !== n && (this.storageService.store("update/lastKnownVersion", t, -1, 1), this.storageService.store("update/updateNotificationTime", e, -1, 1)), !0;
  }
  registerGlobalActivityActions() {
    us.registerCommand("update.check", () => this.updateService.checkForUpdates(!0)), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.check",
        title: QJc.value
      },
      when: kq.isEqualTo("idle")
    }), us.registerCommand("update.checking", () => {}), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.checking",
        title: r5b.value,
        precondition: ft.false()
      },
      when: kq.isEqualTo("checking for updates")
    }), us.registerCommand("update.downloadNow", () => this.updateService.downloadUpdate()), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.downloadNow",
        title: D(11444, null)
      },
      when: kq.isEqualTo("available for download")
    }), us.registerCommand("update.downloading", () => {}), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.downloading",
        title: o5b.value,
        precondition: ft.false()
      },
      when: kq.isEqualTo("downloading")
    }), us.registerCommand("update.install", () => this.updateService.applyUpdate()), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.install",
        title: D(11445, null)
      },
      when: kq.isEqualTo("downloaded")
    }), us.registerCommand("update.updating", () => {}), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.updating",
        title: l5b.value,
        precondition: ft.false()
      },
      when: kq.isEqualTo("updating")
    }), this.productService.quality === "stable" && (us.registerCommand("update.showUpdateReleaseNotes", () => {
      this.updateService.state.type === "ready" && this.instantiationService.invokeFunction(wZs);
    }), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      order: 1,
      command: {
        id: "update.showUpdateReleaseNotes",
        title: D(11446, null)
      },
      when: ft.and(kq.isEqualTo("ready"), d5b)
    })), us.registerCommand("update.restart", () => (i5b(this.analyticsService, this.updateService, this.productService, "global_activity"), this.updateService.quitAndInstall())), Gi.appendMenuItem(Nt.GlobalActivity, {
      group: "7_update",
      order: 2,
      command: {
        id: "update.restart",
        title: D(11447, null)
      },
      when: kq.isEqualTo("ready")
    }), us.registerCommand("_update.state", () => this.state);
  }
  reportEvents() {
    if (this.updateService.state.type === "uninitialized") {
      this.reportEventsWaiter.value = sn.once(this.updateService.onStateChange)(() => this.reportEvents());
      return;
    }
    if (rR().enabled) try {
      const t = this.storageService.get(Eil, -1, "[]");
      this.storageService.remove(Eil, -1);
      const e = JSON.parse(t);
      for (const n of e) {
        const i = n.recordedAtUnixMs !== void 0 ? {
            eventRecordedAtUnixMs: n.recordedAtUnixMs,
            recordedTimestamp: new Date(n.recordedAtUnixMs).toISOString()
          } : {},
          r = {
            ...n.data,
            ...i
          };
        this.structuredLogService.info("update", "Cursor update lifecycle event", {
          cursor: {
            update: {
              event: n.type,
              ...r
            }
          }
        }, {
          disableConsoleFallback: !0
        }), i2(n.type, Object.fromEntries(Object.entries(r).map(([s, o]) => ["cursor.update." + s, o]))), bEI(n) && this.analyticsService.trackEvent(n.type, {
          ...n.data,
          ...i
        });
      }
    } catch {} else {
      const t = this._register(this.tracingService.onProcessConfigUpdate(e => {
        e.enabled && (setTimeout(() => this.reportEvents(), 0), t.dispose());
      }));
    }
  }
};
TZs = Ae([F(0, yi), F(1, _n), F(2, $r), F(3, ud), F(4, pL), F(5, Ere), F(6, Dr), F(7, _c), F(8, oc), F(9, fi), F(10, Ec), F(11, O1e), F(12, qh), F(13, Zr)], TZs), cz(), g$(), Ri(), _d(), jx(), A_(), kc(), au(), Sn(), Vi(), Ss(), r5(), KVe(), ym(), bs(), er(), Xi(), E(), fo(), mY();
var yEI = "cursor-local",
  SEI = "0.0.0",
  kEI = "manual-check",
  wEI = "stable",
  CEI = "downloads.cursor.com";
function TEI(t) {
  return t === "x64" || t === "arm64";
}
function EEI(t) {
  if (TEI(t.arch)) switch (t.platform) {
    case "darwin":
      return t.arch === "x64" ? "darwin" : "darwin-arm64";
    case "win32":
      return `win32-${t.arch}${t.target === "user" ? "-user" : ""}`;
    case "linux":
      return `linux-${t.arch}`;
    default:
      return;
  }
}
function IEI(t) {
  switch (t) {
    case "darwin":
    case "win32":
    case "linux":
      return t;
    default:
      return;
  }
}
function xEI(t) {
  if (!(typeof t != "object" || t === null || !("url" in t))) return typeof t.url == "string" ? t.url : void 0;
}
function AEI(t, e) {
  const n = xEI(t),
    i = IEI(e);
  if (n === void 0 || i === void 0) return;
  let r;
  try {
    r = new URL(n);
  } catch {
    return;
  }
  const s = r.pathname.split("/").filter(Boolean);
  if (!(r.protocol !== "https:" || r.hostname !== CEI || s[0] !== "local-mode" || s.length < 5)) {
    switch (i) {
      case "darwin":
        if (!r.pathname.endsWith(".zip")) return;
        r.pathname = `${r.pathname.slice(0, -4)}.dmg`;
        break;
      case "win32":
        if (!r.pathname.endsWith(".exe")) return;
        break;
      case "linux":
        if (!r.pathname.endsWith(".AppImage.zsync")) return;
        r.pathname = r.pathname.slice(0, -6);
        break;
    }
    return r.toString();
  }
}
async function REI(t, e) {
  if (!e.updateUrl) return;
  const n = EEI({
    platform: V_t,
    arch: tyr,
    target: e.target
  });
  if (n === void 0) return;
  const i = new URL(e.updateUrl);
  i.pathname = [i.pathname.replace(/\/$/, ""), "api", "update", n, yEI, SEI, kEI, wEI].join("/");
  const r = await t.request({
    type: "GET",
    url: i.toString(),
    disableCache: !0
  }, Qs.None);
  if (r.res.statusCode === 200) return AEI(await m3t(r), V_t);
}
Yy();
var f5b = Ui.as(gf.Workbench);
f5b.registerWorkbenchContribution(_on, 3, {
  disableInGlass: !0
}), f5b.registerWorkbenchContribution(TZs, 3, {
  disableInGlass: !0
});
var PEI = class extends ln {
  constructor() {
    super({
      id: zNb,
      title: {
        ...xt(11421, "Show Release Notes"),
        mnemonicTitle: D(11418, null)
      },
      category: {
        value: Qw.nameShort,
        original: Qw.nameShort
      },
      f1: !0,
      precondition: ZJc,
      menu: [{
        id: Nt.MenubarHelpMenu,
        group: "1_welcome",
        order: 5,
        when: ZJc
      }]
    });
  }
  async run(t) {
    await wZs(t);
  }
};
Ht(PEI);
var MEI = class extends ln {
    constructor() {
      super({
        id: "update.checkForUpdate",
        title: QJc,
        category: {
          value: Qw.nameShort,
          original: Qw.nameShort
        },
        f1: !0,
        precondition: kq.isEqualTo("idle")
      });
    }
    async run(t) {
      return t.get(pL).checkForUpdates(!0);
    }
  },
  DEI = class extends ln {
    constructor() {
      super({
        id: "update.downloadUpdate",
        title: s5b,
        category: {
          value: Qw.nameShort,
          original: Qw.nameShort
        },
        f1: !0,
        precondition: kq.isEqualTo("available for download")
      });
    }
    async run(t) {
      await t.get(pL).downloadUpdate();
    }
  },
  NEI = class extends ln {
    constructor() {
      super({
        id: "update.installUpdate",
        title: a5b,
        category: {
          value: Qw.nameShort,
          original: Qw.nameShort
        },
        f1: !0,
        precondition: kq.isEqualTo("downloaded")
      });
    }
    async run(t) {
      await t.get(pL).applyUpdate();
    }
  },
  g5b = "update/privateInferencePromptedUpdateVersion",
  LEI = new Set(["agent_sidebar", "glass_sidebar", "notification", "titlebar"]),
  OEI = class extends ln {
    constructor() {
      super({
        id: LQs,
        title: c5b,
        category: {
          value: Qw.nameShort,
          original: Qw.nameShort
        },
        f1: !0,
        precondition: kq.isEqualTo("ready")
      });
    }
    async run(t, e = "command_palette") {
      const n = t.get(pL),
        i = t.get(Zr),
        r = t.get(_c),
        s = t.get(Y_),
        o = t.get(Pr),
        a = t.get(yi),
        l = t.get(D1e),
        c = t.get(Ni),
        u = t.get(oc);
      i5b(i, n, r, e);
      const d = Qxn(n.state);
      if (Rl.localMode || d === void 0 || !LEI.has(e)) return await n.quitAndInstall(), "restartStarted";
      if (!o.checkFeatureGate("cursor_private_inference_download_prompt", {
        disableExposureLog: !1
      })) return await n.quitAndInstall(), "restartStarted";
      if (a.get(g5b, -1) === d) return await n.quitAndInstall(), "restartStarted";
      let h;
      try {
        h = await REI(l, r);
      } catch (f) {
        c.warn("Failed to resolve Cursor Private Inference download URL", f);
      }
      return h === void 0 ? (await n.quitAndInstall(), "restartStarted") : (a.store(g5b, d, -1, 1), (await s.showPrivateInferenceDownloadPrompt()) === "download" ? (await u.open(st.parse(h), {
        openExternal: !0,
        fromUserGesture: !0
      }), "restartSkipped") : (await n.quitAndInstall(), "restartStarted"));
    }
  },
  v5b = class agy extends ln {
    constructor() {
      super({
        id: agy.ID,
        title: xt(11422, "Download {0}", Qw.nameLong),
        precondition: ft.and(vve, JJc),
        f1: !0,
        menu: [{
          id: Nt.StatusBarWindowIndicatorMenu,
          when: ft.and(vve, JJc)
        }]
      });
    }
    run(e) {
      const n = e.get(_c),
        i = e.get(oc);
      n.downloadUrl && i.open(st.parse(n.downloadUrl));
    }
  };
v5b.ID = "workbench.action.download";
var FEI = v5b;
if (Ht(FEI), Ht(MEI), Ht(DEI), Ht(NEI), Ht(OEI), La) {
  class t extends ln {
    constructor() {
      super({
        id: "_update.applyupdate",
        title: xt(11423, "Apply Update..."),
        category: Zi.Developer,
        f1: !0,
        precondition: kq.isEqualTo("idle")
      });
    }
    async run(n) {
      const i = n.get(pL),
        s = await n.get(Zy).showOpenDialog({
          title: D(11419, null),
          filters: [{
            name: "Setup",
            extensions: ["exe"]
          }],
          canSelectFiles: !0,
          openLabel: $Xr(D(11420, null))
        });
      !s || !s[0] || (await i._applySpecificUpdate(s[0].fsPath));
    }
  }
  Ht(t);
}
Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: Bct,
  migrateFn: t => t === "prerelease" ? [[Bct, {
    value: "stable"
  }]] : []
}]), E(), Lt(), fo(), kt(), E(), Yve(), kt(), g2(), E(), fo(), hF(), rit(), Ey(), Da(), Js(), Lt(), na();
var EZs = class {
    constructor(t, e, n, i) {
      this.item = t, this.locations = e, this.model = n, this.parent = i;
    }
    static compare(t, e) {
      let n = cZ(t.item.uri.toString(), e.item.uri.toString());
      return n === 0 && (n = zt.compareRangesUsingStarts(t.item.range, e.item.range)), n;
    }
  },
  BEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    hasChildren() {
      return !0;
    }
    async getChildren(t) {
      if (t instanceof U7c) return t.roots.map(i => new EZs(i, void 0, t, void 0));
      const {
        model: e,
        item: n
      } = t;
      return this.getDirection() === "outgoingCalls" ? (await e.resolveOutgoingCalls(n, Qs.None)).map(i => new EZs(i.to, i.fromRanges.map(r => ({
        range: r,
        uri: n.uri
      })), e, t)) : (await e.resolveIncomingCalls(n, Qs.None)).map(i => new EZs(i.from, i.fromRanges.map(r => ({
        range: r,
        uri: i.from.uri
      })), e, t));
    }
  },
  UEI = class {
    compare(t, e) {
      return EZs.compare(t, e);
    }
  },
  jEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    getId(t) {
      let e = this.getDirection() + JSON.stringify(t.item.uri) + JSON.stringify(t.item.range);
      return t.parent && (e += this.getId(t.parent)), e;
    }
  },
  $EI = class {
    constructor(t, e) {
      this.icon = t, this.label = e;
    }
  },
  _5b = class lgy {
    constructor() {
      this.templateId = lgy.id;
    }
    renderTemplate(e) {
      e.classList.add("callhierarchy-element");
      const n = document.createElement("div");
      e.appendChild(n);
      const i = new ERe(e, {
        supportHighlights: !0
      });
      return new $EI(n, i);
    }
    renderElement(e, n, i) {
      const {
          element: r,
          filterData: s
        } = e,
        o = r.item.tags?.includes(1);
      i.icon.className = "", i.icon.classList.add("inline", ...ni.asClassNameArray(hHe.toIcon(r.item.kind))), i.label.setLabel(r.item.name, r.item.detail, {
        labelEscapeNewLines: !0,
        matches: _0e(s),
        strikethrough: o
      });
    }
    disposeTemplate(e) {
      e.label.dispose();
    }
  };
_5b.id = "CallRenderer";
var b5b = _5b,
  HEI = class {
    getHeight(t) {
      return 22;
    }
    getTemplateId(t) {
      return b5b.id;
    }
  },
  WEI = class {
    constructor(t) {
      this.getDirection = t;
    }
    getWidgetAriaLabel() {
      return D(4910, null);
    }
    getAriaLabel(t) {
      return this.getDirection() === "outgoingCalls" ? D(4911, null, t.item.name) : D(4912, null, t.item.name);
    }
  };
Lt(), Js(), wRe(), qn(), qt(), $o(), A0e(), Pm(), Ve(), Jw(), jl(), er(), fo(), pb(), DHe(), ss(), Vi(), RC();
var y5b = class {
    constructor(t, e) {
      this.ratio = t, this.height = e;
    }
    static store(t, e) {
      e.store("callHierarchyPeekLayout", JSON.stringify(t), 0, 1);
    }
    static retrieve(t) {
      const e = t.get("callHierarchyPeekLayout", 0, "{}"),
        n = {
          ratio: .7,
          height: 17
        };
      try {
        return {
          ...n,
          ...JSON.parse(e)
        };
      } catch {
        return n;
      }
    }
  },
  GEI = class extends LHe {},
  hNt = class extends Znt {
    constructor(t, e, n, i, r, s, o, a, l, c, u) {
      super(t, {
        showFrame: !0,
        showArrow: !0,
        isResizeable: !0,
        isAccessible: !0
      }, u), this._where = e, this._direction = n, this._peekViewService = r, this._editorService = s, this._textModelService = o, this._storageService = a, this._menuService = l, this._contextKeyService = c, this._instantiationService = u, this._treeViewStates = new Map(), this._previewDisposable = new Pt(), this.create(), this._peekViewService.addExclusiveWidget(t, this), this._applyTheme(i.getColorTheme()), this._disposables.add(i.onDidColorThemeChange(this._applyTheme, this)), this._disposables.add(this._previewDisposable);
    }
    dispose() {
      y5b.store(this._layoutInfo, this._storageService), this._splitView.dispose(), this._tree.dispose(), this._editor.dispose(), super.dispose();
    }
    get direction() {
      return this._direction;
    }
    _applyTheme(t) {
      const e = t.getColor(Ybn) || hs.transparent;
      this.style({
        arrowColor: e,
        frameColor: e,
        headerBackgroundColor: t.getColor(L8t) || hs.transparent,
        primaryHeadingColor: t.getColor(O8t),
        secondaryHeadingColor: t.getColor(F8t)
      });
    }
    _fillHead(t) {
      super._fillHead(t, !0);
      const e = this._menuService.createMenu(hNt.TitleMenu, this._contextKeyService),
        n = () => {
          const i = Vnt(e.getActions());
          this._actionbarWidget.clear(), this._actionbarWidget.push(i, {
            label: !1,
            icon: !0
          });
        };
      this._disposables.add(e), this._disposables.add(e.onDidChange(n)), n();
    }
    _fillBody(t) {
      this._layoutInfo = y5b.retrieve(this._storageService), this._dim = new ed(0, 0), this._parent = t, t.classList.add("call-hierarchy");
      const e = document.createElement("div");
      e.classList.add("message"), t.appendChild(e), this._message = e, this._message.tabIndex = 0;
      const n = document.createElement("div");
      n.classList.add("results"), t.appendChild(n), this._splitView = new kRe(n, {
        orientation: D_.HORIZONTAL
      });
      const i = document.createElement("div");
      i.classList.add("editor"), n.appendChild(i);
      const r = {
        scrollBeyondLastLine: !1,
        scrollbar: {
          verticalScrollbarSize: 14,
          horizontal: "auto",
          useShadows: !0,
          verticalHasArrows: !1,
          horizontalHasArrows: !1,
          alwaysConsumeMouseWheel: !1
        },
        overviewRulerLanes: 2,
        fixedOverflowWidgets: !0,
        minimap: {
          enabled: !1
        }
      };
      this._editor = this._instantiationService.createInstance(Kve, i, r, {}, this.editor);
      const s = document.createElement("div");
      s.classList.add("tree"), n.appendChild(s);
      const o = {
        sorter: new UEI(),
        accessibilityProvider: new WEI(() => this._direction),
        identityProvider: new jEI(() => this._direction),
        expandOnlyOnTwistieClick: !0,
        overrideStyles: {
          listBackground: RPr
        }
      };
      this._tree = this._instantiationService.createInstance(GEI, "CallHierarchyPeek", s, new HEI(), [this._instantiationService.createInstance(b5b)], this._instantiationService.createInstance(BEI, () => this._direction), o), this._splitView.addView({
        onDidChange: sn.None,
        element: i,
        minimumSize: 200,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._editor.layout({
            height: this._dim.height,
            width: a
          });
        }
      }, B8.Distribute), this._splitView.addView({
        onDidChange: sn.None,
        element: s,
        minimumSize: 100,
        maximumSize: Number.MAX_VALUE,
        layout: a => {
          this._dim.height && this._tree.layout(this._dim.height, a);
        }
      }, B8.Distribute), this._disposables.add(this._splitView.onDidSashChange(() => {
        this._dim.width && (this._layoutInfo.ratio = this._splitView.getViewSize(0) / this._dim.width);
      })), this._disposables.add(this._tree.onDidChangeFocus(this._updatePreview, this)), this._disposables.add(this._editor.onMouseDown(a => {
        const {
          event: l,
          target: c
        } = a;
        if (l.detail !== 2) return;
        const [u] = this._tree.getFocus();
        u && (this.dispose(), this._editorService.openEditor({
          resource: u.item.uri,
          options: {
            selection: c.range
          }
        }));
      })), this._disposables.add(this._tree.onMouseDblClick(a => {
        a.target !== eit.Twistie && a.element && (this.dispose(), this._editorService.openEditor({
          resource: a.element.item.uri,
          options: {
            selection: a.element.item.selectionRange,
            pinned: !0
          }
        }));
      })), this._disposables.add(this._tree.onDidChangeSelection(a => {
        const [l] = a.elements;
        l && r0e(a.browserEvent) && (this.dispose(), this._editorService.openEditor({
          resource: l.item.uri,
          options: {
            selection: l.item.selectionRange,
            pinned: !0
          }
        }));
      }));
    }
    async _updatePreview() {
      const [t] = this._tree.getFocus();
      if (!t) return;
      this._previewDisposable.clear();
      const e = z4t(this._previewDisposable),
        n = {
          description: "call-hierarchy-decoration",
          stickiness: 1,
          className: "call-decoration",
          overviewRuler: {
            color: jI(Vta),
            position: aO.Center
          }
        };
      let i;
      this._direction === "outgoingCalls" ? i = t.parent ? t.parent.item.uri : t.model.root.uri : i = t.item.uri;
      const r = await this._textModelService.createModelReference(i);
      if (e.isCancellationRequested) {
        r.dispose();
        return;
      }
      this._editor.setModel(r.object.textEditorModel);
      const s = [];
      let o,
        a = t.locations;
      a || (a = [{
        uri: t.item.uri,
        range: t.item.selectionRange
      }]);
      for (const c of a) c.uri.toString() === i.toString() && (s.push({
        range: c.range,
        options: n
      }), o = o ? zt.plusRange(c.range, o) : c.range);
      if (o) {
        this._editor.revealRangeInCenter(o, 1);
        const c = this._editor.createDecorationsCollection(s);
        this._previewDisposable.add(On(() => c.clear()));
      }
      this._previewDisposable.add(r);
      const l = this._direction === "outgoingCalls" ? D(4905, null, t.model.root.name) : D(4906, null, t.model.root.name);
      this.setTitle(l);
    }
    showLoading() {
      this._parent.dataset.state = "loading", this.setTitle(D(4907, null)), this._show();
    }
    showMessage(t) {
      this._parent.dataset.state = "message", this.setTitle(""), this.setMetaTitle(""), this._message.innerText = t, this._show(), this._message.focus();
    }
    async showModel(t) {
      this._show();
      const e = this._treeViewStates.get(this._direction);
      await this._tree.setInput(t, e);
      const n = this._tree.getNode(t).children[0];
      await this._tree.expand(n.element), n.children.length === 0 ? this.showMessage(this._direction === "outgoingCalls" ? D(4908, null, t.root.name) : D(4909, null, t.root.name)) : (this._parent.dataset.state = "data", (!e || this._tree.getFocus().length === 0) && this._tree.setFocus([n.children[0].element]), this._tree.domFocus(), this._updatePreview());
    }
    getModel() {
      return this._tree.getInput();
    }
    getFocused() {
      return this._tree.getFocus()[0];
    }
    async updateDirection(t) {
      const e = this._tree.getInput();
      e && t !== this._direction && (this._treeViewStates.set(this._direction, this._tree.getViewState()), this._direction = t, await this.showModel(e));
    }
    _show() {
      this._isShowing || (this.editor.revealLineInCenterIfOutsideViewport(this._where.lineNumber, 0), super.show(zt.fromPositions(this._where), this._layoutInfo.height));
    }
    _onWidth(t) {
      this._dim && this._doLayoutBody(this._dim.height, t);
    }
    _doLayoutBody(t, e) {
      (this._dim.height !== t || this._dim.width !== e) && (super._doLayoutBody(t, e), this._dim = new ed(e, t), this._layoutInfo.height = this._viewZone ? this._viewZone.heightInLines : this._layoutInfo.height, this._splitView.layout(e), this._splitView.resizeView(0, e * this._layoutInfo.ratio));
    }
  };
hNt.TitleMenu = new Nt("callhierarchy/title"), hNt = Ae([F(3, Ul), F(4, hui), F(5, mr), F(6, zh), F(7, yi), F(8, Db), F(9, Dr), F(10, _n)], hNt), qt(), Fd(), Vi(), Ve(), Oa(), hf(), Yve(), er(), lf(), Js(), ss(), vs(), v_(), bi();
var eeu = new pn("editorHasCallHierarchyProvider", !1, D(4893, null)),
  sQi = new pn("callHierarchyVisible", !1, D(4894, null)),
  oQi = new pn("callHierarchyDirection", void 0, {
    type: "string",
    description: D(4895, null)
  });
function qEI(t) {
  return t === "outgoingCalls" || t === "incomingCalls" ? t : "incomingCalls";
}