var Umw = fzm,
  vzm = class Oig extends vt {
    constructor() {
      super({
        id: Oig.ID,
        title: {
          value: "Restore Agents window",
          original: "Restore Agents window"
        }
      });
    }
    async run(t, n) {
      await t.get(yd).unmaximizeWindow({
        targetWindowId: BDr(n)
      });
    }
  };
vzm.ID = vBh;
var $mw = vzm,
  _zm = class Fig extends vt {
    constructor() {
      super({
        id: Fig.ID,
        title: {
          value: "Close Agents window",
          original: "Close Agents window"
        }
      });
    }
    async run(t, n) {
      await t.get(yd).closeWindow({
        targetWindowId: BDr(n)
      });
    }
  };
_zm.ID = _Bh;
var Hmw = _zm;
Ye(Bmw), Ye(Umw), Ye($mw), Ye(Hmw), I(), we(), ms(), ea(), Vw();
var s4a = class extends Ee {
  constructor(e, t, n) {
    super(), this.analyticsService = e, this.modelConfigService = t, this.cronService = n, this.MODEL_PICKER_TRACKING_INTERVAL_MIN = 20, this.taskDisposable = this._register(new on()), this._trackModelPickerSlug();
  }
  _trackModelPickerSlug() {
    this.taskDisposable.value === void 0 && (this.taskDisposable.value = this.cronService.registerTask({
      id: "model-picker-slug-tracking",
      intervalMs: this.MODEL_PICKER_TRACKING_INTERVAL_MIN * 60 * 1e3,
      execute: () => this._recordModelPickerSlug()
    }));
  }
  _recordModelPickerSlug() {
    const e = this.modelConfigService.getModelConfig("composer"),
      t = e.modelName,
      n = e.maxMode;
    this.analyticsService.trackEvent("composer.model_picker_slug_periodic", {
      modelName: t,
      maxMode: n
    });
  }
  dispose() {
    this.taskDisposable.clear(), super.dispose();
  }
};
s4a = re([C(0, Yo), C(1, Jy), C(2, aKn)], s4a), ls("modelPickerTelemetry", s4a, ds.Eventually), I(), ro(), we(), Ir(), Vn(), ms(), ea(), Ul();
var xni = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.hostService = e, this.analyticsService = t, this.storageService = n, this.environmentService = i, this._totalFocusedTimeSec = 0, this.hostService.hasFocus && (this._foregroundStartTime = Date.now()), this._register(this.hostService.onDidChangeFocus(r => {
      r && !Pl(this._foregroundStartTime) ? this._foregroundStartTime = Date.now() : !r && Pl(this._foregroundStartTime) && (this._totalFocusedTimeSec += (Date.now() - this._foregroundStartTime) / 1e3, this._foregroundStartTime = void 0);
    })), this._intervalHandle = rn.setInterval(() => {
      this._recordSummary();
    }, xni.CAPTURE_INTERVAL_SEC * 1e3);
  }
  _recordSummary() {
    if (Pl(this._foregroundStartTime)) {
      const t = Date.now();
      this._totalFocusedTimeSec += (t - this._foregroundStartTime) / 1e3, this._foregroundStartTime = t;
    }
    const e = pOe({
      isGlass: this.environmentService.isGlass,
      storageService: this.storageService
    });
    this.analyticsService.trackEvent("client.window_focus_summary", {
      nativeWindowId: this.environmentService.window.id,
      layoutContext: e,
      focusedTimeSec: this._totalFocusedTimeSec
    }), this._totalFocusedTimeSec = 0;
  }
  dispose() {
    this._intervalHandle !== void 0 && (rn.clearInterval(this._intervalHandle), this._intervalHandle = void 0), super.dispose();
  }
};
xni.CAPTURE_INTERVAL_SEC = 1200, xni = re([C(0, ec), C(1, Yo), C(2, _n), C(3, yv)], xni), ls("windowFocusSummaryTelemetry", xni, ds.Eventually), I(), we(), I(), nt();
var mFC = vn("openWindowCountsMainService"),
  bzm = "vscode:openWindowCountsAnalytics";
ms(), ea();
var o4a = class extends Ee {
  constructor(e) {
    super(), this.analyticsService = e, this.onOpenWindowCountsAnalytics = (t, n) => {
      try {
        this.analyticsService.trackEvent("client.open_window_counts", {
          nativeWindowId: n.nativeWindowId,
          mainWindowCount: n.mainWindowCount,
          editorWindowCount: n.editorWindowCount,
          glassWindowCount: n.glassWindowCount
        });
      } catch {}
    }, this._register({
      dispose: () => {
        $h.removeListener(bzm, this.onOpenWindowCountsAnalytics);
      }
    }), $h.on(bzm, this.onOpenWindowCountsAnalytics);
  }
};
o4a = re([C(0, Yo)], o4a), ls("openWindowCountsTelemetry", o4a, ds.Eventually), I(), we(), ms(), ea(), di(), hi(), Na(), Ks(), qn(), tf();
var iVe = class extends Ee {
  constructor(e, t, n, i, r, s) {
    super(), this.analyticsService = e, this.pathInspectionService = t, this.workspaceContextService = n, this.reactiveStorageService = i, this.experimentService = r, this.nativeEnvironmentService = s, this.checkPathForExecutables().catch(() => {}), this.checkForApplications().catch(() => {});
  }
  getAdditionalSearchPaths() {
    if (Ho) return [];
    const e = [],
      t = this.nativeEnvironmentService.userHome;
    return t && e.push(`${t.fsPath}/.local/bin`), e;
  }
  async checkPathForExecutables() {
    const e = {
        claudeStatus: "unknown",
        codexStatus: "unknown",
        agentStatus: "unknown"
      },
      t = this.getWorkspacePath(),
      n = this.getAdditionalSearchPaths();
    for (const {
      name: o,
      event: a
    } of iVe.EXECUTABLES_TO_CHECK) try {
      const c = await this.pathInspectionService.checkExecutableInPath(o, t, n),
        l = c ? "installed" : "not_found";
      c && this.analyticsService.trackEvent(a, {}), o === "claude" ? e.claudeStatus = l : o === "codex" ? e.codexStatus = l : o === "agent" && (e.agentStatus = l);
    } catch {}
    const i = e.claudeStatus === "installed" || e.codexStatus === "installed",
      r = e.agentStatus === "installed";
    !Ho && i && !r && this.experimentService.getExperimentParam("cli_install_ad", "enabled", {
      disableExposureLog: !1
    }), this.reactiveStorageService.setApplicationUserPersistentStorage("cliDetectionStatus", {
      claudeStatus: e.claudeStatus,
      codexStatus: e.codexStatus,
      agentStatus: e.agentStatus,
      checkedAt: Date.now()
    });
  }
  async checkForApplications() {
    for (const {
      name: e,
      event: t
    } of iVe.APPLICATIONS_TO_CHECK) try {
      (await this.pathInspectionService.checkApplicationExists(e)) && this.analyticsService.trackEvent(t, {});
    } catch {}
  }
  getWorkspacePath() {
    for (const e of this.workspaceContextService.getWorkspace().folders) if (e.uri.scheme === ft.file) return e.uri.fsPath;
  }
};
iVe.ID = "workbench.contrib.pathInspection", iVe.EXECUTABLES_TO_CHECK = [{
  name: "codex",
  event: "env_cx"
}, {
  name: "claude",
  event: "env_ac"
}, {
  name: "amp",
  event: "env_az"
}, {
  name: "gemini",
  event: "env_gl"
}, {
  name: "agent",
  event: "env_agent"
}], iVe.APPLICATIONS_TO_CHECK = [{
  name: "Antigravity",
  event: "env_ag"
}], iVe = re([C(0, Yo), C(1, IBa), C(2, ei), C(3, Co), C(4, zr), C(5, cse)], iVe), ls(iVe.ID, iVe, ds.Eventually), I(), I(), we(), Ct(), nt(), dn(), T8(), I(), we(), gn(), Jre(), Ct(), Ya(), nt(), Xn(), eo(), wi(), Xa(), jr(), hi(), I();
function Wmw(e, t) {
  const n = Math.max(t.width / e.width, t.height / e.height);
  if (!(!Number.isFinite(n) || n <= 1)) return {
    scale: n,
    originX: (t.width / 2 - e.left - n * e.width / 2) / (1 - n),
    originY: e.top / (n - 1)
  };
}
I();
var UDr = {
  maxEntries: 1e3,
  maxArgChars: 8 * 1024
};
function Gmw(e, t) {
  if (typeof e != "string" || e.length <= t) return e;
  const n = e.length - t;
  return `${e.slice(0, t)}\u2026 [${n} chars elided]`;
}
function jmw(e, t) {
  let n = !1;
  return {
    args: e.map(r => {
      const s = Gmw(r, t);
      return s !== r && (n = !0), s;
    }),
    truncated: n
  };
}
function Vmw(e, t) {
  return e.method !== t.method || e.url !== t.url || e.source?.file !== t.source?.file || e.source?.line !== t.source?.line || e.args.length !== 1 || t.args.length !== 1 ? !1 : e.args[0] === t.args[0];
}
function qmw(e, t, n = UDr) {
  const i = e.slice();
  let r = !1;
  for (const s of t) {
    const {
      args: o,
      truncated: a
    } = jmw(s.args, n.maxArgChars);
    a && (r = !0);
    const c = a ? {
        ...s,
        args: o
      } : s,
      l = i[i.length - 1];
    if (l && Vmw(l, c)) {
      i[i.length - 1] = {
        ...l,
        timestamp: c.timestamp,
        repeatCount: (l.repeatCount ?? 1) + 1
      }, r = !0;
      continue;
    }
    i.push(c);
  }
  return i.length > n.maxEntries && (i.splice(0, i.length - n.maxEntries), r = !0), {
    logs: i,
    capEngaged: r
  };
}
I();
function Ian(e) {
  const t = (e ?? "").trim();
  return t.length === 0 || t === "about:blank";
}
function $Dr(e, t) {
  return Ian(e) && !Ian(t);
}
function zmw(e) {
  const t = {};
  return e.queuedPendingNavigationUrl !== void 0 ? (t.pendingUrl = e.queuedPendingNavigationUrl, t) : ($Dr(e.cachedUrl, e.liveWebviewUrl) && (t.url = e.liveWebviewUrl), Ian(e.liveWebviewUrl) || (t.pendingUrl = void 0), t);
}
I();
function yzm(e) {
  return !e.throttlingEnabled || e.renderLeaseActive ? !0 : e.containerShown && !e.isOffscreenHost;
}
function Kmw(e) {
  return yzm(e) ? "" : "hidden";
}
function Ymw(e) {
  return e.leaseActive ? e.now + e.leaseMs > e.leaseUntil : !0;
}
function Xmw(e) {
  return Math.max(e.postLoadLeaseMs, e.toolLeaseUntil - e.now);
}
Jt(), ro(), e_(), DI(), Vn(), FKt(), I(), Jt(), br(), gn(), Ov(), we(), mA(), Ya(), v2e(), I(), Jt(), we();
var Zmw = ["border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius", "corner-shape", "-electron-corner-smoothing"],
  Qmw = "20",
  Szm = 120,
  Jmw = class extends Ee {
    constructor(e) {
      super(), this.captureFrame = e, this.refreshSeq = 0;
    }
    get isShown() {
      return this.shown !== void 0;
    }
    async refresh(e, t) {
      const n = ++this.refreshSeq,
        {
          host: i,
          overlay: r
        } = e,
        s = r.getBoundingClientRect(),
        o = i.getBoundingClientRect();
      if (s.width === 0 || s.height === 0) return !1;
      const a = e.layers.map(f => ({
          layer: f,
          rect: f.element.getBoundingClientRect()
        })),
        c = e.fills.map(f => ({
          rect: f.getBoundingClientRect(),
          color: Ii(f).getComputedStyle(f).backgroundColor
        })),
        [l, ...u] = await Promise.all([e.backdrop, ...a.map(({
          layer: f
        }) => this.captureFrame(f.webContentsId).catch(() => {}))]);
      if (n !== this.refreshSeq || l === void 0 || !t() || !tgw(s, r.getBoundingClientRect())) return !1;
      const h = r.ownerDocument,
        p = h.createElement("div");
      p.style.cssText = "position: absolute; overflow: hidden; pointer-events: none; box-sizing: border-box;", p.style.backgroundColor = l;
      const g = Ii(r).getComputedStyle(r);
      for (const f of Zmw) p.style.setProperty(f, g.getPropertyValue(f));
      for (const f of c) {
        const v = h.createElement("div");
        v.style.cssText = "position: absolute;", kzm(v, {
          rect: f.rect,
          origin: s
        }), v.style.backgroundColor = f.color, p.appendChild(v);
      }
      for (let f = 0; f < a.length; f++) {
        const v = u[f],
          {
            rect: b
          } = a[f];
        if (!v || b.width === 0 || b.height === 0) return !1;
        const y = h.createElement("canvas");
        if (y.width = v.width, y.height = v.height, y.style.cssText = "position: absolute;", kzm(y, {
          rect: b,
          origin: s
        }), !egw(y, v)) return !1;
        p.appendChild(y);
      }
      return this.snapshot = {
        element: p,
        box: {
          ...(e.insets ?? {
            left: s.left - o.left,
            top: s.top - o.top,
            right: o.right - s.right,
            bottom: o.bottom - s.bottom
          }),
          width: s.width,
          height: s.height
        }
      }, !0;
    }
    coverHost(e) {
      this.cancelFade();
      const t = this.snapshot;
      if (!t) return this.remove(), !1;
      const {
        element: n,
        box: i
      } = t;
      return this.shown !== n && this.shown?.remove(), Object.assign(n.style, {
        left: `${i.left}px`,
        top: `${i.top}px`,
        right: `${i.right}px`,
        bottom: `${i.bottom}px`,
        minWidth: `${i.width}px`,
        minHeight: `${i.height}px`,
        zIndex: "",
        opacity: ""
      }), (n.parentElement !== e || e.firstChild !== n) && e.prepend(n), this.shown = n, !0;
    }
    liftOnto(e) {
      const t = this.shown;
      t && (Object.assign(t.style, {
        left: "0px",
        top: "0px",
        right: "0px",
        bottom: "0px",
        zIndex: Qmw
      }), e.appendChild(t));
    }
    fadeOut() {
      const e = this.shown;
      if (!e) return;
      this.cancelFade();
      const t = e.animate([{
        opacity: 1
      }, {
        opacity: 0
      }], {
        duration: Szm,
        easing: "ease-out",
        fill: "forwards"
      });
      this.fade = t, t.finished.then(() => {
        this.fade === t && this.remove();
      }, () => {});
    }
    remove() {
      this.cancelFade(), this.shown?.remove(), this.shown = void 0;
    }
    discard(e) {
      this.remove(), this.refreshSeq++;
      const t = this.snapshot?.element;
      t?.replaceChildren(), t && e !== void 0 && (t.style.backgroundColor = e);
    }
    dispose() {
      this.remove(), this.refreshSeq++, this.snapshot = void 0, super.dispose();
    }
    cancelFade() {
      const e = this.fade;
      this.fade = void 0, e?.cancel();
    }
  };
function kzm(e, {
  rect: t,
  origin: n
}) {
  e.style.left = `${t.left - n.left}px`, e.style.top = `${t.top - n.top}px`, e.style.width = `${t.width}px`, e.style.height = `${t.height}px`;
}
function egw(e, t) {
  const n = e.getContext("2d"),
    i = Ii(e).VideoFrame;
  if (!n || !i) return !1;
  const r = new i(t.data.buffer, {
    format: "BGRA",
    codedWidth: t.width,
    codedHeight: t.height,
    timestamp: 0
  });
  try {
    n.drawImage(r, 0, 0);
  } finally {
    r.close();
  }
  return !0;
}
function tgw(e, t) {
  return e.left === t.left && e.top === t.top && e.width === t.width && e.height === t.height;
}
var wzm = `(() => {
	let backdrop = 'white';
	for (const el of [document.body, document.documentElement]) {
		const color = el ? getComputedStyle(el).backgroundColor : '';
		if (color && color !== 'transparent' && color !== 'rgba(0, 0, 0, 0)') {
			backdrop = color;
			break;
		}
	}
	return { backdrop, width: innerWidth, height: innerHeight };
})()`,
  Czm = "(prefers-color-scheme: dark)",
  ngw = `(() => ({ dark: matchMedia('${Czm}').matches, backdrop: ${wzm}.backdrop }))()`,
  Tzm = 50,
  Ezm = "copy",
  Izm = 1e3,
  HDr = 1,
  igw = {
    layers: [],
    fills: []
  };
function xzm(e, t) {
  return e.width === t?.width && e.height === t.height;
}
var rgw = e => `new Promise(resolve => {
	const present = () => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)));
	if (${e ? `innerWidth === ${e.width} && innerHeight === ${e.height}` : "false"}) {
		addEventListener('resize', present, { once: true });
	} else {
		present();
	}
})`,
  sgw = "data-webview-covered";
function Azm(e) {
  return new Promise(t => {
    e.requestAnimationFrame(() => {
      e.requestAnimationFrame(() => t());
    });
  });
}
var ogw = {
  left: 0,
  top: 0,
  right: 0,
  bottom: 0
};
function a4a(e) {
  return {
    width: e.style.width,
    height: e.style.height
  };
}
function agw(e, t) {
  const [n, i, r, s] = [e.style.left, e.style.top, e.style.width, e.style.height].map(parseFloat);
  if ([n, i, r, s].some(Number.isNaN)) return;
  const o = H_(n, HDr - r, t.innerWidth - HDr),
    a = H_(i, HDr - s, t.innerHeight - HDr);
  (o !== n || a !== i) && (e.style.left = `${o}px`, e.style.top = `${a}px`);
}
var cgw = 200,
  lgw = 1e3,
  Rzm = 200,
  ugw = 500,
  dgw = class extends Ee {
    constructor(e) {
      super(), this.owner = e, this.covered = Qo("browser-page-covered", !1), this.coverAncestors = [], this.coverObserver = this._register(new on()), this.isClipShaped = !1, this.pageSnapshot = this._register(new Jmw(t => this.owner.captureFrame(t))), this.prepaintedSnapshot = this._register(new on()), this.copyWrites = new RTe(), this.revealSeq = 0, this.isRevealPending = !1, this._register(en(() => {
        this.copyWrites.clear(), this.pageWake = void 0;
      }));
    }
    get pageCovered() {
      return this.covered;
    }
    get mode() {
      return this.coverMode;
    }
    get hidesPage() {
      return this.coverMode !== void 0 || this.isRevealPending;
    }
    get followsHost() {
      return this.coverMode === void 0 && this.pendingCoverCapture === void 0;
    }
    track(e) {
      e.add(en(() => {
        this.coverAncestors = [], this.coverObserver.clear();
      })), this.sync(), this.coverMode !== void 0 && this.wakeUnderCover();
    }
    reset() {
      this.pageWake = void 0, this.pendingCoverCapture = void 0, this.prepaintedSnapshot.clear(), this.coverMode = void 0, this.covered.set(!1, void 0), this.isRevealPending = !1, this.syncPageCovered(), this.pageSnapshot.discard();
    }
    onPaneHidden() {
      this.pageSnapshot.remove();
    }
    onContainerShown() {
      this.syncPageCovered(), this.coverMode && this.showKeptCopy();
    }
    showKeptCopy() {
      const e = this.owner.container();
      e && !this.pageSnapshot.isShown && this.pageSnapshot.coverHost(e);
    }
    syncClipShape({
      overlay: e,
      host: t,
      hostRect: n
    }) {
      const i = t.closest(`[${gQh}]`);
      if (!i) {
        this.isClipShaped && (this.isClipShaped = !1, e.style.borderRadius = "", e.style.removeProperty("corner-shape"), e.style.removeProperty("-electron-corner-smoothing"));
        return;
      }
      this.isClipShaped = !0;
      const r = Ii(i).getComputedStyle(i),
        s = i.getBoundingClientRect(),
        o = (h, p) => Math.abs(h - p) < 1,
        a = o(n.top, s.top),
        c = o(n.right, s.right),
        l = o(n.bottom, s.bottom),
        u = o(n.left, s.left);
      e.style.borderTopLeftRadius = a && u ? r.borderTopLeftRadius : "", e.style.borderTopRightRadius = a && c ? r.borderTopRightRadius : "", e.style.borderBottomLeftRadius = l && u ? r.borderBottomLeftRadius : "", e.style.borderBottomRightRadius = l && c ? r.borderBottomRightRadius : "", e.style.setProperty("corner-shape", r.getPropertyValue("corner-shape")), e.style.setProperty("-electron-corner-smoothing", r.getPropertyValue("-electron-corner-smoothing"));
    }
    sync() {
      const e = this.owner.isThumbnail() ? void 0 : this.owner.container(),
        t = [];
      for (let i = e?.closest(`[${OUn}]`); i; i = i.parentElement?.closest(`[${OUn}]`)) t.push(i);
      this.watchCoverAncestors(t);
      const n = t.map(i => i.getAttribute(OUn));
      return this.setCoverMode(n.includes("hidden") ? "hidden" : n.includes("moving") ? "moving" : void 0);
    }
    onPageChanged() {
      (!this.pageSnapshot.isShown || this.prepaintedSnapshot.value) && (this.prepaintedSnapshot.clear(), this.pageSnapshot.discard());
    }
    async onColorSchemeChanged(e) {
      const t = this.owner.webview();
      if (!this.pageStateAtSnapshot || !t || !this.owner.isWebviewReady()) return;
      const n = this.copyWrites.bump(Ezm),
        i = await this.readBackdropInScheme(t, e, n),
        r = !n.isCurrent() || this.pendingCoverCapture !== void 0 || this.pageSnapshot.isShown || t !== this.owner.webview();
      i === void 0 || r || this.pageSnapshot.discard(i);
    }
    async readBackdropInScheme(e, t, n) {
      const i = Date.now() + Rzm;
      for (; n.isCurrent();) {
        const r = await this.evaluateInPage(e, ngw);
        if (r && typeof r == "object") {
          const {
            dark: s,
            backdrop: o
          } = r;
          if (s === t && typeof o == "string") return o;
        }
        if (Date.now() + Tzm > i) return;
        await $l(Tzm);
      }
    }
    watchCoverAncestors(e) {
      if (!nh(e, this.coverAncestors) && (this.coverAncestors = e, this.coverObserver.clear(), e.length > 0)) {
        const t = new We(),
          n = i => {
            const r = this.captureForCover();
            r && i.detail.captures.push(r);
          };
        for (const i of e) t.add(EU.observe(i, t, {
          attributes: !0,
          attributeFilter: [OUn]
        })(() => this.sync())), t.add(Yt(i, mQh, n));
        this.coverObserver.value = t;
      }
    }
    syncPageCovered() {
      this.owner.overlay()?.toggleAttribute(sgw, this.hidesPage);
    }
    setCoverMode(e) {
      const t = this.coverMode;
      if (e === t) return !1;
      this.coverMode = e, this.prepaintedSnapshot.clear(), this.covered.set(e !== void 0, void 0), t === void 0 && (this.pageWake = void 0);
      const n = this.owner.container();
      return t === void 0 && n && (this.revealSeq++, this.isRevealPending = !1, this.owner.isContainerShown() && this.pageSnapshot.coverHost(n)), this.syncPageCovered(), t === void 0 && e === "moving" ? this.owner.isContainerShown() && this.owner.showContainer() : this.owner.updateVisibility(), e === void 0 && this.revealPage(), !0;
    }
    revealPage() {
      const e = this.owner.overlay();
      if (!e) return;
      if (!this.owner.isVisible()) {
        this.isRevealPending = !1, this.pageSnapshot.remove();
        return;
      }
      const t = a4a(e),
        n = this.pageWake && xzm(t, this.pageWake.size) && Date.now() < this.pageWake.rendersUntil ? this.pageWake : void 0;
      if (n?.isPresented) {
        this.revealSeq++, this.isRevealPending = !1, this.pageSnapshot.remove(), this.syncPageCovered(), this.owner.isContainerShown() && this.owner.showContainer();
        return;
      }
      this.owner.isContainerShown() && this.showKeptCopy();
      const i = this.pageSnapshot.isShown;
      i ? this.pageSnapshot.liftOnto(e) : (this.isRevealPending = !0, this.owner.isContainerShown() && this.owner.showContainer());
      const r = xzm(t, this.overlaySizeAtSnapshot) ? void 0 : this.pageStateAtSnapshot,
        s = ++this.revealSeq;
      (n ? n.presented.then(a => a || this.guestPresented(r)) : this.guestPresented(r)).then(() => Azm(Ii(e))).then(() => {
        s !== this.revealSeq || this.coverMode !== void 0 || (i ? this.pageSnapshot.fadeOut() : (this.isRevealPending = !1, this.owner.isContainerShown() && (this.owner.showContainer(), e.animate([{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Szm,
          easing: "ease-out"
        }))));
      });
    }
    async guestPresented(e) {
      const t = this.owner.webview();
      if (!t || !this.owner.isWebviewReady()) return !1;
      const n = t.executeJavaScript(rgw(e)).catch(() => {});
      return (await op(n, cgw)) === !0;
    }
    async wakeUnderCover() {
      const e = this.owner.overlay(),
        t = this.owner.window();
      if (!e || !t || !this.owner.isWebviewReady()) return;
      agw(e, t), this.owner.keepRenderingAlive(Izm);
      const n = {
        size: a4a(e),
        presented: this.guestPresented(void 0),
        isPresented: !1,
        rendersUntil: Date.now() + Izm
      };
      if (this.pageWake = n, this.captureUnderCover(n, igw), !(await n.presented) || this.pageWake !== n) return;
      n.isPresented = !0;
      const i = this.coverMode === "moving" ? this.owner.snapshotLayers() : void 0;
      i && (await this.captureUnderCover(n, i));
    }
    async captureUnderCover(e, t) {
      const n = this.owner.container(),
        i = this.owner.overlay(),
        r = this.owner.webview();
      if (!n || !i || !r || this.owner.isThumbnail()) return;
      const s = () => this.pageWake === e && this.coverMode !== void 0 && r === this.owner.webview();
      (await this.refreshSnapshot({
        host: n,
        overlay: i,
        webview: r,
        ...t,
        insets: ogw
      }, s)) && s() && this.coverMode === "moving" && this.owner.isContainerShown() && this.pageSnapshot.coverHost(n);
    }
    captureForCover() {
      if (this.pendingCoverCapture) return this.pendingCoverCapture;
      const e = this.capturePageSnapshot();
      if (!e) return;
      const t = op(e.then(n => n ? this.prepaintSnapshot() : void 0), ugw).then(() => {});
      return this.pendingCoverCapture = t, t.finally(() => {
        this.pendingCoverCapture === t && (this.pendingCoverCapture = void 0, this.owner.syncPosition());
      });
    }
    async prepaintSnapshot() {
      const e = this.owner.container(),
        t = this.owner.window();
      !e || !t || this.coverMode !== void 0 || !this.pageSnapshot.coverHost(e) || (this.prepaintedSnapshot.value = nl(() => {
        this.prepaintedSnapshot.clear(), this.coverMode === void 0 && this.pageSnapshot.remove();
      }, lgw), await Azm(t));
    }
    capturePageSnapshot() {
      const e = this.owner.container(),
        t = this.owner.overlay(),
        n = this.owner.webview();
      if (!e || !t || !n || !this.owner.isWebviewReady() || this.coverMode !== void 0 || !this.owner.isVisible() || !this.owner.isContainerShown() || this.owner.isOffscreenHost() || this.owner.isThumbnail() || this.pageSnapshot.isShown || Ii(e).document.visibilityState === "hidden") return;
      const i = this.owner.snapshotLayers();
      if (!i) return;
      const r = () => n === this.owner.webview() && this.coverMode === void 0 && this.owner.isVisible() && !this.pageSnapshot.isShown;
      return this.refreshSnapshot({
        host: e,
        overlay: t,
        webview: n,
        ...i
      }, r);
    }
    refreshSnapshot({
      webview: e,
      ...t
    }, n) {
      const i = this.readPageState(e),
        r = a4a(t.overlay),
        s = i.then(o => o?.backdrop);
      return this.pageSnapshot.refresh({
        ...t,
        backdrop: s
      }, n).then(async o => {
        const a = await i;
        return !o || !a ? !1 : (this.pageStateAtSnapshot = a, this.overlaySizeAtSnapshot = r, this.copyWrites.bump(Ezm), !0);
      });
    }
    async readPageState(e) {
      const t = await this.evaluateInPage(e, wzm);
      if (!t || typeof t != "object") return;
      const {
        backdrop: n,
        width: i,
        height: r
      } = t;
      if (!(typeof n != "string" || typeof i != "number" || typeof r != "number")) return {
        backdrop: n,
        width: i,
        height: r
      };
    }
    async evaluateInPage(e, t) {
      try {
        return await op(e.executeJavaScript(t), Rzm);
      } catch {
        return;
      }
    }
  };
ao(), I(), hi(), OW();
var hgw = new Set([ft.http, ft.https, ft.data, "blob", "about"]);
function pgw(e) {
  try {
    return new URL(e).protocol.replace(":", "").toLowerCase();
  } catch {
    return;
  }
}
function mgw(e) {
  return hgw.has(e.toLowerCase());
}
function ggw(e) {
  const t = e.toLowerCase();
  return t === ft.http || t === ft.https;
}
var fgw = ["vscode", "cursor"];
function vgw(e) {
  return fgw.some(t => e === t || e.startsWith(t + "-") || e.startsWith(t + "."));
}
var Mzm = new Set([ft.file, ft.command, ft.vsls, ft.webviewPanel, ft.internal, ft.extension, ft.commentsInput, ft.codeSetting, ft.walkThrough, ft.walkThroughSnippet, ft.untitled, ft.terminal, ft.tmp, "javascript", "chrome", "devtools"].map(e => e.toLowerCase())),
  Dzm = typeof sw.urlProtocol == "string" ? sw.urlProtocol.toLowerCase() : void 0;
Dzm && Mzm.add(Dzm);
function _gw(e) {
  const t = e.toLowerCase();
  return Mzm.has(t) || vgw(t);
}
function c4a(e, t = "browser-tab") {
  const n = pgw(e);
  return n === void 0 || _gw(n) ? "drop" : (t === "external-open" ? ggw(n) : mgw(n)) ? "navigate" : "confirm-external";
}
var bgw = 1,
  ygw = -1;
I(), ut();
var Sgw = class {
  constructor(e, t, n) {
    this.nativeHostService = e, this.logService = t, this.logLabel = n, this.confirmationPending = !1;
  }
  async confirmAndOpen(e) {
    const {
      rawUrl: t,
      source: n,
      targetWindowId: i
    } = e;
    if (c4a(t) !== "confirm-external") {
      this.logService.warn(`${this.logLabel} Dropping page-originated URL with unparseable or denied scheme (${n}): ${t}`);
      return;
    }
    if (this.confirmationPending) {
      this.logService.warn(`${this.logLabel} Skipping concurrent external-scheme prompt (${n}): ${t}`);
      return;
    }
    if (i === void 0) {
      this.logService.warn(`${this.logLabel} Skipping external-scheme prompt with no owner window (${n}): ${t}`);
      return;
    }
    this.confirmationPending = !0;
    try {
      this.logService.info(`${this.logLabel} Requesting user confirmation to open external URL (${n})`);
      const r = k(1802, null),
        s = k(1803, null),
        {
          response: o
        } = await this.nativeHostService.showMessageBox({
          type: "question",
          buttons: [s, r],
          cancelId: ygw,
          title: k(1804, null),
          message: k(1805, null),
          detail: k(1806, null, t),
          noLink: !0,
          targetWindowId: i,
          showOverHiddenWindowInWindow: !0
        });
      o === bgw ? await this.nativeHostService.openExternal(t) : this.logService.info(`${this.logLabel} User declined opening external URL (${n})`);
    } catch (r) {
      this.logService.error(`${this.logLabel} Failed to open external URL:`, r);
    } finally {
      this.confirmationPending = !1;
    }
  }
};
xo(), YG(), jg(), zo(), ka(), Lp(), tr(), Gc(), ut(), lo(), S2(), I(), I();
var kgw = "persist:",
  wgw = "-browser";
function Cgw(e, t, n) {
  const i = t ? e : `${e}-dev`,
    r = n === void 0 ? i : `${i}-${n}`;
  return `${kgw}${r}${wgw}`.toLowerCase();
}
function Tgw(e) {
  return Cgw(e.productService.applicationName, e.environmentService.isBuilt, e.workspaceContextService.getWorkbenchState() === 1 ? void 0 : e.workspaceContextService.getWorkspace().id);
}
async function Egw(e) {
  e.browserAutomationService.clearHistory(), e.browserAutomationService.clearLastUrls();
  let t;
  for (const n of e.browserViewStore.getAllViewIds()) {
    const i = e.browserViewStore.getView(n);
    if (i) try {
      await i.clearDataOnSignOut();
    } catch (r) {
      t ??= r;
    }
  }
  if (t) throw t;
}
async function Igw(e) {
  const t = [{
      label: "live browser data",
      run: () => Egw(e)
    }, {
      label: "session data",
      run: () => e.browserSessionDataMainService.clearAllPartitionsData()
    }],
    n = await Promise.allSettled(t.map(i => i.run()));
  for (const [i, r] of n.entries()) r.status === "rejected" && e.logService.warn(`[BrowserDataClearing] Failed to clear browser ${t[i].label} on sign-out`, r.reason);
}
di(), Ks(), I(), Jre();
var WDr = "unknown",
  xgw = new Set(["Emulation.setDeviceMetricsOverride", "Emulation.clearDeviceMetricsOverride", "Emulation.setTouchEmulationEnabled", "Emulation.setUserAgentOverride", "Network.setUserAgentOverride"]);
function Agw({
  pushed: e,
  wanted: t,
  reloadOnChange: n = !0
}) {
  if (e === WDr) return {
    commands: Pzm(t),
    reload: !0
  };
  if (h9e(e, t)) return;
  const i = n && ((e?.userAgent ?? "") !== (t?.userAgent ?? "") || (e?.mobile ?? !1) !== (t?.mobile ?? !1));
  return {
    commands: Pzm(t),
    reload: i
  };
}
function Rgw(e) {
  return typeof e == "object" && e !== null;
}
function l4a(e) {
  return typeof e == "number" && Number.isFinite(e) ? e : 0;
}
function Mgw(e, t, n) {
  const i = e ?? {
      metrics: void 0,
      touch: !1,
      userAgent: !1
    },
    r = Rgw(n) ? n : {};
  let s;
  switch (t) {
    case "Emulation.setDeviceMetricsOverride":
      s = {
        ...i,
        metrics: {
          width: l4a(r.width),
          height: l4a(r.height),
          deviceScaleFactor: l4a(r.deviceScaleFactor),
          mobile: r.mobile === !0
        }
      };
      break;
    case "Emulation.clearDeviceMetricsOverride":
      s = {
        ...i,
        metrics: void 0
      };
      break;
    case "Emulation.setTouchEmulationEnabled":
      s = {
        ...i,
        touch: r.enabled === !0
      };
      break;
    case "Emulation.setUserAgentOverride":
    case "Network.setUserAgentOverride":
      s = {
        ...i,
        userAgent: typeof r.userAgent == "string" && r.userAgent !== ""
      };
      break;
    default:
      return e;
  }
  return s.metrics === void 0 && !s.touch && !s.userAgent ? void 0 : s;
}
function Dgw(e) {
  const t = [];
  return e.metrics !== void 0 && t.push({
    method: "Emulation.clearDeviceMetricsOverride",
    params: {}
  }), e.touch && t.push({
    method: "Emulation.setTouchEmulationEnabled",
    params: {
      enabled: !1
    }
  }), e.userAgent && t.push({
    method: "Emulation.setUserAgentOverride",
    params: {
      userAgent: ""
    }
  }), t;
}
function Pzm(e) {
  return e ? [{
    method: "Emulation.setDeviceMetricsOverride",
    params: {
      width: e.width,
      height: e.height,
      deviceScaleFactor: e.deviceScaleFactor,
      mobile: e.mobile,
      scale: e.scale,
      screenWidth: e.width,
      screenHeight: e.height
    }
  }, {
    method: "Emulation.setTouchEmulationEnabled",
    params: {
      enabled: e.mobile,
      maxTouchPoints: 5
    }
  }, {
    method: "Emulation.setUserAgentOverride",
    params: {
      userAgent: e.userAgent ?? ""
    }
  }] : [{
    method: "Emulation.clearDeviceMetricsOverride",
    params: {}
  }, {
    method: "Emulation.setTouchEmulationEnabled",
    params: {
      enabled: !1
    }
  }, {
    method: "Emulation.setUserAgentOverride",
    params: {
      userAgent: ""
    }
  }];
}
c0(), Hp();
var Lzm = "webviewBrowser.devtoolsWidth",
  GDr = "webviewBrowser.acceptedCertificates",
  Pgw = 500,
  Nzm = 1,
  Ozm = 200,
  Lgw = 200,
  Fzm = "about:blank#blocked",
  Ngw = 8,
  Ogw = 1e4,
  Fgw = "data-device-framed",
  xan = "data-device-frame-zoom",
  u4a = 220,
  Bgw = 150,
  Ugw = 100,
  $gw = "application/x-cursor-draggable",
  d4a = 3e4,
  Bzm = 3e3,
  Uzm = 1e4,
  Hgw = 300,
  $zm = "glass_webview_guest_render_throttle_killswitch",
  jDr = {
    query: "",
    visible: !1,
    matches: 0,
    activeMatchOrdinal: 0,
    isSearching: !1
  },
  Hzm = new be(),
  Wgw = Hzm.event,
  Ggw = 600 * 1e3,
  jgw = new Set(["focus-composer"]),
  Vgw = 12e3;
function Wzm(e) {
  try {
    return new URL(e).protocol === "file:";
  } catch {
    return /^file:/i.test(e.trim());
  }
}
var h4a = new Set(),
  Gzm = !1;
function qgw() {
  if (!$h || Gzm) return;
  const e = async i => {
      for (const r of h4a) if ((await r.getWebContentsId()) === i) return r;
    },
    t = (i, r) => {
      e(r.openerWebContentsId).then(s => {
        s?.handlePopupClosed(r);
      });
    },
    n = (i, r) => {
      e(r.openerWebContentsId).then(s => {
        s?.handlePopupOpenTab(r);
      });
    };
  $h.on("vscode:webviewPopupClosed", t), $h.on("vscode:webviewPopupOpenTab", n), Gzm = !0;
}
function zgw(e) {
  return $h ? (h4a.add(e), qgw(), {
    dispose: () => {
      h4a.delete(e);
    }
  }) : {
    dispose: () => {}
  };
}