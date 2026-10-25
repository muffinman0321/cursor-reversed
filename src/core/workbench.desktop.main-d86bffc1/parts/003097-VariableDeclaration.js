var TPa = class extends Ee {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g) {
    super(), this.storageService = e, this.instantiationService = t, this.notificationService = n, this.dialogService = i, this.updateService = r, this.activityService = s, this.contextKeyService = o, this.productService = a, this.openerService = c, this.configurationService = l, this.hostService = u, this.tracingService = h, this.structuredLogService = p, this.analyticsService = g, this.badgeDisposable = this._register(new on()), this.reportEventsWaiter = this._register(new on()), this.state = r.state, this.updateStateContextKey = kce.bindTo(this.contextKeyService), this.majorMinorUpdateAvailableContextKey = C5m.bindTo(this.contextKeyService), this._register(r.onStateChange(this.onUpdateStateChange, this)), this.onUpdateStateChange(this.updateService.state);
    const f = this.productService.commit,
      v = this.storageService.get("update/lastKnownVersion", -1);
    f !== v && (this.storageService.remove("update/lastKnownVersion", -1), this.storageService.remove("update/updateNotificationTime", -1)), this.registerGlobalActivityActions(), this.reportEvents(), this.maybeShowLastInstallFailedNotification(), this._register(this.storageService.onDidChangeValue(-1, FZi, this._store)(() => {
      this.maybeShowLastInstallFailedNotification();
    }));
  }
  maybeShowLastInstallFailedNotification() {
    const e = this.storageService.get(FZi, -1);
    if (!e) return;
    this.storageService.remove(FZi, -1);
    let t;
    try {
      t = JSON.parse(e);
    } catch {
      return;
    }
    if (!t?.targetVersion || this.productService.version === t.targetVersion) return;
    u2(new Error("Cursor update install did not complete after restart"), {
      captureContext: {
        tags: {
          client_error_type: "update_install_did_not_complete"
        },
        extra: {
          targetVersion: t.targetVersion,
          currentVersion: this.productService.version,
          quitTime: t.quitTime
        }
      }
    });
    const n = this.productService.nameShort || "Cursor";
    if (t.retrying) {
      this.notificationService.notify({
        severity: _i.Info,
        message: k(11425, null, n, t.targetVersion)
      });
      return;
    }
    this.notificationService.prompt(_i.Warning, k(11426, null, n, t.targetVersion), [{
      label: k(11427, null),
      run: () => this.updateService.checkForUpdates(!0)
    }]);
  }
  async onUpdateStateChange(e) {
    switch (this.updateStateContextKey.set(e.type), e.type) {
      case "disabled":
        e.reason === 5 && this.notificationService.notify({
          severity: _i.Info,
          message: k(11428, null, this.productService.nameLong),
          actions: {
            primary: [uh({
              id: "",
              label: k(11429, null),
              run: () => this.openerService.open("https://www.cursor.com/downloads")
            })]
          },
          neverShowAgain: {
            id: "no-updates-running-as-admin"
          }
        });
        break;
      case "idle":
        e.error ? this.onError(e.error) : this.state.type === "checking for updates" && this.state.explicit && !oMk() && (await this.hostService.hadLastFocus()) && this.onUpdateNotAvailable();
        break;
      case "available for download":
        this.onUpdateAvailable(e);
        break;
      case "downloaded":
        this.onUpdateDownloaded(e.update);
        break;
      case "ready":
        {
          const n = e.update.productVersion;
          if (n) {
            const i = PAr(this.productService.version),
              r = PAr(n);
            this.majorMinorUpdateAvailableContextKey.set(!!(i && r && I5m(i, r))), this.onUpdateReady(e.update);
          }
          break;
        }
    }
    let t;
    e.type === "available for download" || e.type === "downloaded" || e.type === "ready" ? t = new SQ(1, () => k(11430, null, this.productService.nameShort)) : e.type === "checking for updates" ? t = new nen(() => k(11431, null, this.productService.nameShort)) : e.type === "downloading" ? t = new nen(() => k(11432, null, this.productService.nameShort)) : e.type === "updating" && (t = new nen(() => k(11433, null, this.productService.nameShort))), this.badgeDisposable.clear(), t && (this.badgeDisposable.value = this.activityService.showGlobalActivity({
      badge: t
    })), this.state = e;
  }
  onError(e) {
    /The request timed out|The network connection was lost/i.test(e) || (e = e.replace(/See https:\/\/github\.com\/Squirrel\/Squirrel\.Mac\/issues\/182 for more information\.?/, "To fix this, fully quit Cursor, move it to your Applications folder, then relaunch."), this.notificationService.notify({
      severity: _i.Error,
      message: e,
      source: k(11434, null)
    }));
  }
  onUpdateNotAvailable() {
    this.dialogService.info(k(11435, null));
  }
  onUpdateAvailable(e) {
    const t = e.update;
    if (!this.shouldShowNotification()) return;
    const n = t.productVersion;
    if (n) {
      if (e.packageManager) {
        this.onPackageUpdateAvailable(t, e.packageManager, n);
        return;
      }
      this.notificationService.prompt(Ws.Info, k(11436, null), [{
        label: k(11437, null),
        run: () => this.updateService.downloadUpdate()
      }, {
        label: k(11438, null),
        run: () => {}
      }, {
        label: k(11439, null),
        run: () => {
          this.instantiationService.invokeFunction(DAr);
        }
      }]);
    }
  }
  onPackageUpdateAvailable(e, t, n) {
    if (!(this.state.type === "checking for updates" && this.state.explicit) && this.storageService.get(E5m, -1) === e.version) return;
    const r = t === "deb" ? "apt" : "dnf";
    this.notificationService.prompt(Ws.Info, k(11440, null, this.productService.nameShort, n, r), [{
      label: k(11441, null),
      run: () => this.updateService.downloadUpdate()
    }, {
      label: k(11442, null),
      run: () => this.storageService.store(E5m, e.version, -1, 1)
    }, {
      label: k(11443, null),
      run: () => {
        this.instantiationService.invokeFunction(DAr);
      }
    }]);
  }
  onUpdateDownloaded(e) {
    Di || this.configurationService.getValue("update.enableWindowsBackgroundUpdates") && this.productService.target === "user" || !this.shouldShowNotification() || !e.productVersion || this.configurationService.getValue("update.enableWindowsBackgroundUpdates");
  }
  onUpdateReady(e) {
    !(Ho && this.productService.target !== "user") && this.shouldShowNotification();
  }
  shouldShowNotification() {
    const e = this.productService.commit,
      t = new Date().getTime(),
      n = this.storageService.get("update/lastKnownVersion", -1);
    return e !== n && (this.storageService.store("update/lastKnownVersion", e, -1, 1), this.storageService.store("update/updateNotificationTime", t, -1, 1)), !0;
  }
  registerGlobalActivityActions() {
    xi.registerCommand("update.check", () => this.updateService.checkForUpdates(!0)), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.check",
        title: kPa.value
      },
      when: kce.isEqualTo("idle")
    }), xi.registerCommand("update.checking", () => {}), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.checking",
        title: _5m.value,
        precondition: he.false()
      },
      when: kce.isEqualTo("checking for updates")
    }), xi.registerCommand("update.downloadNow", () => this.updateService.downloadUpdate()), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.downloadNow",
        title: k(11444, null)
      },
      when: kce.isEqualTo("available for download")
    }), xi.registerCommand("update.downloading", () => {}), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.downloading",
        title: y5m.value,
        precondition: he.false()
      },
      when: kce.isEqualTo("downloading")
    }), xi.registerCommand("update.install", () => this.updateService.applyUpdate()), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.install",
        title: k(11445, null)
      },
      when: kce.isEqualTo("downloaded")
    }), xi.registerCommand("update.updating", () => {}), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      command: {
        id: "update.updating",
        title: k5m.value,
        precondition: he.false()
      },
      when: kce.isEqualTo("updating")
    }), this.productService.quality === "stable" && (xi.registerCommand("update.showUpdateReleaseNotes", () => {
      this.updateService.state.type === "ready" && this.instantiationService.invokeFunction(DAr);
    }), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      order: 1,
      command: {
        id: "update.showUpdateReleaseNotes",
        title: k(11446, null)
      },
      when: he.and(kce.isEqualTo("ready"), C5m)
    })), xi.registerCommand("update.restart", () => (v5m(this.analyticsService, this.updateService, this.productService, "global_activity"), this.updateService.quitAndInstall())), Fn.appendMenuItem(Le.GlobalActivity, {
      group: "7_update",
      order: 2,
      command: {
        id: "update.restart",
        title: k(11447, null)
      },
      when: kce.isEqualTo("ready")
    }), xi.registerCommand("_update.state", () => this.state);
  }
  reportEvents() {
    if (this.updateService.state.type === "uninitialized") {
      this.reportEventsWaiter.value = It.once(this.updateService.onStateChange)(() => this.reportEvents());
      return;
    }
    if (WT().enabled) try {
      const e = this.storageService.get(DSo, -1, "[]");
      this.storageService.remove(DSo, -1);
      const t = JSON.parse(e);
      for (const n of t) {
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
        }), xE(n.type, Object.fromEntries(Object.entries(r).map(([s, o]) => ["cursor.update." + s, o]))), mMk(n) && this.analyticsService.trackEvent(n.type, {
          ...n.data,
          ...i
        });
      }
    } catch {} else {
      const e = this._register(this.tracingService.onProcessConfigUpdate(t => {
        t.enabled && (setTimeout(() => this.reportEvents(), 0), e.dispose());
      }));
    }
  }
};
TPa = re([C(0, _n), C(1, wt), C(2, pi), C(3, Mc), C(4, GM), C(5, MB), C(6, Tn), C(7, Ko), C(8, zs), C(9, qt), C(10, ec), C(11, Vae), C(12, Yh), C(13, Yo)], TPa), OW(), l4(), qn(), jc(), aT(), sf(), lo(), Xa(), Qt(), dn(), ea(), Ux(), hm(), Ks(), Vn(), Xn(), I(), Lr(), PW();
var gMk = "cursor-local",
  fMk = "0.0.0",
  vMk = "manual-check",
  _Mk = "stable",
  bMk = "downloads.cursor.com";
function yMk(e) {
  return e === "x64" || e === "arm64";
}
function SMk(e) {
  if (yMk(e.arch)) switch (e.platform) {
    case "darwin":
      return e.arch === "x64" ? "darwin" : "darwin-arm64";
    case "win32":
      return `win32-${e.arch}${e.target === "user" ? "-user" : ""}`;
    case "linux":
      return `linux-${e.arch}`;
    default:
      return;
  }
}
function kMk(e) {
  switch (e) {
    case "darwin":
    case "win32":
    case "linux":
      return e;
    default:
      return;
  }
}
function wMk(e) {
  if (!(typeof e != "object" || e === null || !("url" in e))) return typeof e.url == "string" ? e.url : void 0;
}
function CMk(e, t) {
  const n = wMk(e),
    i = kMk(t);
  if (n === void 0 || i === void 0) return;
  let r;
  try {
    r = new URL(n);
  } catch {
    return;
  }
  const s = r.pathname.split("/").filter(Boolean);
  if (!(r.protocol !== "https:" || r.hostname !== bMk || s[0] !== "local-mode" || s.length < 5)) {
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
async function TMk(e, t) {
  if (!t.updateUrl) return;
  const n = SMk({
    platform: BKe,
    arch: myi,
    target: t.target
  });
  if (n === void 0) return;
  const i = new URL(t.updateUrl);
  i.pathname = [i.pathname.replace(/\/$/, ""), "api", "update", n, gMk, fMk, vMk, _Mk].join("/");
  const r = await e.request({
    type: "GET",
    url: i.toString(),
    disableCache: !0
  }, ur.None);
  if (r.res.statusCode === 200) return CMk(await bot(r), BKe);
}
vR();
var x5m = yn.as(Mu.Workbench);
x5m.registerWorkbenchContribution(jsn, 3, {
  disableInGlass: !0
}), x5m.registerWorkbenchContribution(TPa, 3, {
  disableInGlass: !0
});
var EMk = class extends vt {
  constructor() {
    super({
      id: wFm,
      title: {
        ...De(11421, "Show Release Notes"),
        mnemonicTitle: k(11418, null)
      },
      category: {
        value: sw.nameShort,
        original: sw.nameShort
      },
      f1: !0,
      precondition: wPa,
      menu: [{
        id: Le.MenubarHelpMenu,
        group: "1_welcome",
        order: 5,
        when: wPa
      }]
    });
  }
  async run(e) {
    await DAr(e);
  }
};
Ye(EMk);
var IMk = class extends vt {
    constructor() {
      super({
        id: "update.checkForUpdate",
        title: kPa,
        category: {
          value: sw.nameShort,
          original: sw.nameShort
        },
        f1: !0,
        precondition: kce.isEqualTo("idle")
      });
    }
    async run(e) {
      return e.get(GM).checkForUpdates(!0);
    }
  },
  xMk = class extends vt {
    constructor() {
      super({
        id: "update.downloadUpdate",
        title: b5m,
        category: {
          value: sw.nameShort,
          original: sw.nameShort
        },
        f1: !0,
        precondition: kce.isEqualTo("available for download")
      });
    }
    async run(e) {
      await e.get(GM).downloadUpdate();
    }
  },
  AMk = class extends vt {
    constructor() {
      super({
        id: "update.installUpdate",
        title: S5m,
        category: {
          value: sw.nameShort,
          original: sw.nameShort
        },
        f1: !0,
        precondition: kce.isEqualTo("downloaded")
      });
    }
    async run(e) {
      await e.get(GM).applyUpdate();
    }
  },
  A5m = "update/privateInferencePromptedUpdateVersion",
  RMk = new Set(["agent_sidebar", "glass_sidebar", "notification", "titlebar"]),
  MMk = class extends vt {
    constructor() {
      super({
        id: MRa,
        title: w5m,
        category: {
          value: sw.nameShort,
          original: sw.nameShort
        },
        f1: !0,
        precondition: kce.isEqualTo("ready")
      });
    }
    async run(e, t = "command_palette") {
      const n = e.get(GM),
        i = e.get(Yo),
        r = e.get(Ko),
        s = e.get(m1),
        o = e.get(zr),
        a = e.get(_n),
        c = e.get(Gae),
        l = e.get(Gn),
        u = e.get(zs);
      v5m(i, n, r, t);
      const h = mBn(n.state);
      if (Dc.localMode || h === void 0 || !RMk.has(t)) return await n.quitAndInstall(), "restartStarted";
      if (!o.checkFeatureGate("cursor_private_inference_download_prompt", {
        disableExposureLog: !1
      })) return await n.quitAndInstall(), "restartStarted";
      if (a.get(A5m, -1) === h) return await n.quitAndInstall(), "restartStarted";
      let p;
      try {
        p = await TMk(c, r);
      } catch (f) {
        l.warn("Failed to resolve Cursor Private Inference download URL", f);
      }
      return p === void 0 ? (await n.quitAndInstall(), "restartStarted") : (a.store(A5m, h, -1, 1), (await s.showPrivateInferenceDownloadPrompt()) === "download" ? (await u.open(Ae.parse(p), {
        openExternal: !0,
        fromUserGesture: !0
      }), "restartSkipped") : (await n.quitAndInstall(), "restartStarted"));
    }
  },
  R5m = class Lng extends vt {
    constructor() {
      super({
        id: Lng.ID,
        title: De(11422, "Download {0}", sw.nameLong),
        precondition: he.and(HV, CPa),
        f1: !0,
        menu: [{
          id: Le.StatusBarWindowIndicatorMenu,
          when: he.and(HV, CPa)
        }]
      });
    }
    run(t) {
      const n = t.get(Ko),
        i = t.get(zs);
      n.downloadUrl && i.open(Ae.parse(n.downloadUrl));
    }
  };
R5m.ID = "workbench.action.download";
var DMk = R5m;
if (Ye(DMk), Ye(IMk), Ye(xMk), Ye(AMk), Ye(MMk), Ho) {
  class e extends vt {
    constructor() {
      super({
        id: "_update.applyupdate",
        title: De(11423, "Apply Update..."),
        category: Kn.Developer,
        f1: !0,
        precondition: kce.isEqualTo("idle")
      });
    }
    async run(n) {
      const i = n.get(GM),
        s = await n.get(Uf).showOpenDialog({
          title: k(11419, null),
          filters: [{
            name: "Setup",
            extensions: ["exe"]
          }],
          canSelectFiles: !0,
          openLabel: ALn(k(11420, null))
        });
      !s || !s[0] || (await i._applySpecificUpdate(s[0].fsPath));
    }
  }
  Ye(e);
}
yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: gxt,
  migrateFn: e => e === "prerelease" ? [[gxt, {
    value: "stable"
  }]] : []
}]), I(), Mn(), un(ZMt, zDa, 2), I(), ut(), I(), Jt(), CSn(), jg(), NE(), kx(), $U(), br(), gn(), Si(), ii(), Hr(), aT(), we(), f2(), hi(), qn(), Ar(), Ir(), Qt(), eo(), El(), P5(), ut(), Hp(), wi(), Sn(), dn(), Wi(), nt(), ao(), xu(), tr(), lo(), Xa(), tc(), Vn(), ap(), _4(), rf(), di(), FR(), BA(), Id(), I(), oc(), ut();
var GDC = Nt("welcomePage.background", null, k(11669, null)),
  jDC = Nt("welcomePage.tileBackground", {
    dark: B3,
    light: B3,
    hcDark: "#000",
    hcLight: B3
  }, k(11670, null)),
  VDC = Nt("welcomePage.tileHoverBackground", {
    dark: gue(B3, .2),
    light: g2(B3, .1),
    hcDark: null,
    hcLight: null
  }, k(11671, null)),
  qDC = Nt("welcomePage.tileBorder", {
    dark: "#ffffff1a",
    light: "#0000001a",
    hcDark: hc,
    hcLight: hc
  }, k(11672, null)),
  zDC = Nt("welcomePage.progress.background", L9e, k(11673, null)),
  KDC = Nt("welcomePage.progress.foreground", ise, k(11674, null)),
  YDC = Nt("walkthrough.stepTitle.foreground", {
    light: "#000000",
    dark: "#ffffff",
    hcDark: null,
    hcLight: null
  }, k(11675, null));
I(), eo(), Vp(), qn(), Ui(), Ir(), lc(), Wi(), tr(), El(), mc();
var EPa = class {
  constructor(e, t, n, i) {
    this.fileService = e, this.notificationService = t, this.extensionService = n, this.languageService = i, this.mdCache = new $c(), this.svgCache = new $c();
  }
  async renderMarkdown(e, t) {
    const n = await this.readAndCacheStepMarkdown(e, t),
      i = zn(),
      r = qy.getColorMap(),
      s = r ? Yqn(r) : "";
    return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; ${document.location.protocol === "http:" ? "img-src https: data: http:" : "img-src https: data:"}; media-src https:; script-src 'nonce-${i}'; style-src 'nonce-${i}';">
				<style nonce="${i}">
					${oRa}
					${s}
					body > img {
						align-self: flex-start;
					}
					body > img[centered] {
						align-self: center;
					}
					body {
						display: flex;
						flex-direction: column;
						padding: 0;
						height: inherit;
					}
					.theme-picker-row {
						display: flex;
						justify-content: center;
						gap: 32px;
					}
					checklist {
						display: flex;
						gap: 32px;
						flex-direction: column;
					}
					checkbox {
						display: flex;
						flex-direction: column;
						align-items: center;
						margin: 5px;
						cursor: pointer;
					}
					checkbox > img {
						margin-bottom: 8px !important;
					}
					checkbox.checked > img {
						box-sizing: border-box;
					}
					checkbox.checked > img {
						outline: 2px solid var(--vscode-focusBorder);
						outline-offset: 4px;
						border-radius: 4px;
					}
					.theme-picker-link {
						margin-top: 16px;
						color: var(--vscode-textLink-foreground);
					}
					blockquote > p:first-child {
						margin-top: 0;
					}
					body > * {
						margin-block-end: 0.25em;
						margin-block-start: 0.25em;
					}
					vertically-centered {
						padding-top: 5px;
						padding-bottom: 5px;
						display: flex;
						justify-content: center;
						flex-direction: column;
					}
					html {
						height: 100%;
						padding-right: 32px;
					}
					h1 {
						font-size: 19.5px;
					}
					h2 {
						font-size: 18.5px;
					}
				</style>
			</head>
			<body>
				<vertically-centered>
					${n}
				</vertically-centered>
			</body>
			<script nonce="${i}">
				const vscode = acquireVsCodeApi();

				document.querySelectorAll('[when-checked]').forEach(el => {
					el.addEventListener('click', () => {
						vscode.postMessage(el.getAttribute('when-checked'));
					});
				});

				let ongoingLayout = undefined;
				const doLayout = () => {
					document.querySelectorAll('vertically-centered').forEach(element => {
						element.style.marginTop = Math.max((document.body.clientHeight - element.scrollHeight) * 3/10, 0) + 'px';
					});
					ongoingLayout = undefined;
				};

				const layout = () => {
					if (ongoingLayout) {
						clearTimeout(ongoingLayout);
					}
					ongoingLayout = setTimeout(doLayout, 0);
				};

				layout();

				document.querySelectorAll('img').forEach(element => {
					element.onload = layout;
				})

				window.addEventListener('message', event => {
					if (event.data.layoutMeNow) {
						layout();
					}
					if (event.data.enabledContextKeys) {
						document.querySelectorAll('.checked').forEach(element => element.classList.remove('checked'))
						for (const key of event.data.enabledContextKeys) {
							document.querySelectorAll('[checked-on="' + key + '"]').forEach(element => element.classList.add('checked'))
						}
					}
				});
		</script>
		</html>`;
  }
  async renderSVG(e) {
    const t = await this.readAndCacheSVGFile(e),
      n = zn(),
      i = qy.getColorMap(),
      r = i ? Yqn(i) : "";
    return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'nonce-${n}';">
				<style nonce="${n}">
					${oRa}
					${r}
					svg {
						position: fixed;
						height: 100%;
						width: 80%;
						left: 50%;
						top: 50%;
						max-width: 530px;
						min-width: 350px;
						transform: translate(-50%,-50%);
					}
				</style>
			</head>
			<body>
				${t}
			</body>
		</html>`;
  }
  async renderVideo(e, t, n) {
    const i = zn();
    return `<!DOCTYPE html>
		<html>
			<head>
				<meta http-equiv="Content-type" content="text/html;charset=UTF-8">
				<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src https:; media-src https:; script-src 'nonce-${i}'; style-src 'nonce-${i}';">
				<style nonce="${i}">
					video {
						max-width: 100%;
						max-height: 100%;
						object-fit: cover;
					}
				</style>
			</head>
			<body>
				<video controls autoplay ${t ? `poster="${t.toString(!0)}"` : ""} muted ${n ? `aria-label="${n}"` : ""}>
					<source src="${e.toString(!0)}" type="video/mp4">
				</video>
			</body>
		</html>`;
  }
  async readAndCacheSVGFile(e) {
    if (!this.svgCache.has(e)) {
      const t = await this.readContentsOfPath(e, !1);
      this.svgCache.set(e, t);
    }
    return al(this.svgCache.get(e));
  }
  async readAndCacheStepMarkdown(e, t) {
    if (!this.mdCache.has(e)) {
      const n = await this.readContentsOfPath(e),
        i = await rFm(PMk(n, t), this.extensionService, this.languageService, {
          allowUnknownProtocols: !0
        });
      this.mdCache.set(e, i);
    }
    return al(this.mdCache.get(e));
  }
  async readContentsOfPath(e, t = !0) {
    try {
      const n = JSON.parse(e.query).moduleId;
      if (t && n) return await new Promise((r, s) => {
        const o = eRk.getProvider(n);
        o ? r(o()) : s(`Getting started: no provider registered for ${n}`);
      });
    } catch {}
    try {
      const n = e.with({
          path: e.path.replace(/\.md$/, `.nls.${nw}.md`)
        }),
        i = nw?.replace(/-.*$/, ""),
        r = e.with({
          path: e.path.replace(/\.md$/, `.nls.${i}.md`)
        }),
        s = l => this.fileService.stat(l).then(u => !!u.size).catch(() => !1),
        [o, a] = await Promise.all([s(n), s(r)]);
      return (await this.fileService.readFile(o ? n : a ? r : e)).value.toString();
    } catch (n) {
      return this.notificationService.error("Error reading markdown document at `" + e + "`: " + n), "";
    }
  }
};
EPa = re([C(0, Mi), C(1, pi), C(2, Ua), C(3, gc)], EPa);
var M5m = (e, t) => {
    const n = Zr(t, e);
    return ZSa(n).toString(!0);
  },
  PMk = (e, t) => e.replace(/src="([^"]*)"/g, (n, i) => i.startsWith("https://") ? `src="${i}"` : `src="${M5m(i, t)}"`).replace(/!\[([^\]]*)\]\(([^)]*)\)/g, (n, i, r) => r.startsWith("https://") ? `![${i}](${r})` : `![${i}](${M5m(r, t)})`);
I(), ut(), Si(), hh();
var IPa = Fi("getting-started-step-unchecked", Oe.circleLargeOutline, k(11713, null)),
  xPa = Fi("getting-started-step-checked", Oe.passFilled, k(11714, null));
I(), ut(), Bx(), Qt(), hi();
var LMk = "workbench.editors.gettingStartedInput",
  APa = class ocn extends p0 {
    get typeId() {
      return ocn.ID;
    }
    get editorId() {
      return this.typeId;
    }
    toUntyped() {
      return {
        resource: ocn.RESOURCE,
        options: {
          override: ocn.ID,
          pinned: !1
        }
      };
    }
    get resource() {
      return ocn.RESOURCE;
    }
    matches(t) {
      return super.matches(t) ? !0 : t instanceof ocn ? t.selectedCategory === this.selectedCategory : !1;
    }
    constructor(t) {
      super(), this._selectedCategory = t.selectedCategory, this._selectedStep = t.selectedStep, this._showTelemetryNotice = !!t.showTelemetryNotice, this._showWelcome = t.showWelcome ?? !0, this._walkthroughPageTitle = t.walkthroughPageTitle;
    }
    getName() {
      return this.walkthroughPageTitle ? k(11715, null, this.walkthroughPageTitle) : k(11716, null);
    }
    get selectedCategory() {
      return this._selectedCategory;
    }
    set selectedCategory(t) {
      this._selectedCategory = t, this._onDidChangeLabel.fire();
    }
    get selectedStep() {
      return this._selectedStep;
    }
    set selectedStep(t) {
      this._selectedStep = t;
    }
    get showTelemetryNotice() {
      return this._showTelemetryNotice;
    }
    set showTelemetryNotice(t) {
      this._showTelemetryNotice = t;
    }
    get showWelcome() {
      return this._showWelcome;
    }
    set showWelcome(t) {
      this._showWelcome = t;
    }
    get walkthroughPageTitle() {
      return this._walkthroughPageTitle;
    }
    set walkthroughPageTitle(t) {
      this._walkthroughPageTitle = t;
    }
  };
APa.ID = LMk, APa.RESOURCE = Ae.from({
  scheme: ft.walkThrough,
  authority: "vscode_getting_started_page"
});
var FB = APa;
I(), nt(), we(), ut(), qx();
var RPa = "workbench.welcomePage.restorableWalkthroughs",
  dJn = class extends Ee {
    constructor(e, t) {
      super(), this.instantiationService = e, this._register(t.registerEditor(`${FB.RESOURCE.scheme}:/**`, {
        id: FB.ID,
        label: k(11721, null),
        priority: _b.builtin
      }, {
        singlePerResource: !1,
        canSupportResource: n => n.scheme === FB.RESOURCE.scheme
      }, {
        createEditorInput: ({
          resource: n,
          options: i
        }) => ({
          editor: this.instantiationService.createInstance(FB, i ?? {}),
          options: {
            ...i,
            pinned: !1
          }
        })
      }));
    }
  };
dJn.ID = "workbench.contrib.startupPageEditorResolver", dJn = re([C(0, wt), C(1, Vx)], dJn), Gc(), mc(), Ul(), w4(), I(), we(), Jt(), kx(), Ct(), br();
var MPa = class extends Ee {
  constructor(e) {
    super(), this.options = e, this._onDidChangeEntries = this._register(new be()), this.onDidChangeEntries = this._onDidChangeEntries.event, this.isDisposed = !1, this.contextKeysToWatch = new Set(), this.contextService = e.contextService, this.entries = void 0, this.itemCount = 0, this.list = ze("ul"), this.scrollbar = this._register(new JO(this.list, {})), this._register(this.onDidChangeEntries(() => this.scrollbar.scanDomNode())), this.domElement = ze(".index-list." + e.klass, {}, ze("h2", {}, e.title), this.scrollbar.getDomNode()), this._register(this.contextService.onDidChangeContext(t => {
      t.affectsSome(this.contextKeysToWatch) && this.rerender();
    }));
  }
  getDomElement() {
    return this.domElement;
  }
  layout(e) {
    this.scrollbar.scanDomNode();
  }
  onDidChange(e) {
    this._register(this.onDidChangeEntries(e));
  }
  register(e) {
    this.isDisposed ? e.dispose() : this._register(e);
  }
  dispose() {
    this.isDisposed = !0, super.dispose();
  }
  setLimit(e) {
    this.options.limit = e, this.setEntries(this.entries);
  }
  rerender() {
    this.setEntries(this.entries);
  }
  setEntries(e) {
    let t = e ?? [];
    this.itemCount = 0;
    const n = this.options.rankElement;
    n && (t = t.filter(o => n(o) !== null), t.sort((o, a) => n(a) - n(o)));
    const i = t.filter(o => !o.when || this.contextService.contextMatchesRules(o.when)),
      r = i.slice(0, this.options.limit),
      s = r.map(o => o.id);
    if (!(this.entries === e && nh(s, this.lastRendered))) {
      for (this.entries = e, this.contextKeysToWatch.clear(), t.forEach(o => {
        o.when?.keys()?.forEach(c => this.contextKeysToWatch.add(c));
      }), this.lastRendered = s, this.itemCount = r.length; this.list.firstChild;) this.list.firstChild.remove();
      this.itemCount = r.length;
      for (const o of r) {
        const a = this.options.renderElement(o);
        this.list.appendChild(a);
      }
      i.length > r.length && this.options.more ? this.list.appendChild(this.options.more) : e !== void 0 && this.itemCount === 0 && this.options.empty ? this.list.appendChild(this.options.empty) : this.options.footer && this.list.appendChild(this.options.footer), this._onDidChangeEntries.fire();
    }
  }
};
g0e(), A5();