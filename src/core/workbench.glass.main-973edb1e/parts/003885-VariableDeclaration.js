var qfu = class extends at {
  constructor(t, e, n) {
    super(), this.analyticsService = t, this.modelConfigService = e, this.cronService = n, this.MODEL_PICKER_TRACKING_INTERVAL_MIN = 20, this.taskDisposable = this._register(new ei()), this._trackModelPickerSlug();
  }
  _trackModelPickerSlug() {
    this.taskDisposable.value === void 0 && (this.taskDisposable.value = this.cronService.registerTask({
      id: "model-picker-slug-tracking",
      intervalMs: this.MODEL_PICKER_TRACKING_INTERVAL_MIN * 60 * 1e3,
      execute: () => this._recordModelPickerSlug()
    }));
  }
  _recordModelPickerSlug() {
    const t = this.modelConfigService.getModelConfig("composer"),
      e = t.modelName,
      n = t.maxMode;
    this.analyticsService.trackEvent("composer.model_picker_slug_periodic", {
      modelName: e,
      maxMode: n
    });
  }
  dispose() {
    this.taskDisposable.clear(), super.dispose();
  }
};
qfu = Ae([F(0, Zr), F(1, Om), F(2, MKi)], qfu), Wo("modelPickerTelemetry", qfu, Ho.Eventually), E(), Ns(), Ve(), Eo(), er(), sa(), _L(), Ss(), bd();
var ztr = class extends at {
  constructor(t, e, n, i) {
    super(), this.hostService = t, this.analyticsService = e, this.storageService = n, this.environmentService = i, this._totalFocusedTimeSec = 0, this.hostService.hasFocus && (this._foregroundStartTime = Date.now()), this._register(this.hostService.onDidChangeFocus(r => {
      r && !Ym(this._foregroundStartTime) ? this._foregroundStartTime = Date.now() : !r && Ym(this._foregroundStartTime) && (this._totalFocusedTimeSec += (Date.now() - this._foregroundStartTime) / 1e3, this._foregroundStartTime = void 0);
    })), this._intervalHandle = Ut.setInterval(() => {
      this._recordSummary();
    }, ztr.CAPTURE_INTERVAL_SEC * 1e3);
  }
  _recordSummary() {
    if (Ym(this._foregroundStartTime)) {
      const e = Date.now();
      this._totalFocusedTimeSec += (e - this._foregroundStartTime) / 1e3, this._foregroundStartTime = e;
    }
    const t = YVe({
      isGlass: this.environmentService.isGlass,
      storageService: this.storageService
    });
    this.analyticsService.trackEvent("client.window_focus_summary", {
      nativeWindowId: this.environmentService.window.id,
      layoutContext: t,
      focusedTimeSec: this._totalFocusedTimeSec
    }), this._totalFocusedTimeSec = 0;
  }
  dispose() {
    this._intervalHandle !== void 0 && (Ut.clearInterval(this._intervalHandle), this._intervalHandle = void 0), super.dispose();
  }
};
ztr.CAPTURE_INTERVAL_SEC = 1200, ztr = Ae([F(0, Ec), F(1, Zr), F(2, yi), F(3, wb)], ztr), Wo("windowFocusSummaryTelemetry", ztr, Ho.Eventually), E(), Ve(), E(), kt();
var Md2 = Qn("openWindowCountsMainService"),
  Nay = "vscode:openWindowCountsAnalytics";
sa(), Ss();
var zfu = class extends at {
  constructor(t) {
    super(), this.analyticsService = t, this.onOpenWindowCountsAnalytics = (e, n) => {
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
        Cm.removeListener(Nay, this.onOpenWindowCountsAnalytics);
      }
    }), Cm.on(Nay, this.onOpenWindowCountsAnalytics);
  }
};
zfu = Ae([F(0, Zr)], zfu), Wo("openWindowCountsTelemetry", zfu, Ho.Eventually), E(), Ve(), sa(), Ss(), lqs(), wr(), Yi(), Ja(), bs(), Ri(), hb();
var mft = class extends at {
  constructor(t, e, n, i, r, s) {
    super(), this.analyticsService = t, this.pathInspectionService = e, this.workspaceContextService = n, this.reactiveStorageService = i, this.experimentService = r, this.nativeEnvironmentService = s, this.checkPathForExecutables().catch(() => {}), this.checkForApplications().catch(() => {});
  }
  getAdditionalSearchPaths() {
    if (La) return [];
    const t = [],
      e = this.nativeEnvironmentService.userHome;
    return e && t.push(`${e.fsPath}/.local/bin`), t;
  }
  async checkPathForExecutables() {
    const t = {
        claudeStatus: "unknown",
        codexStatus: "unknown",
        agentStatus: "unknown"
      },
      e = this.getWorkspacePath(),
      n = this.getAdditionalSearchPaths();
    for (const {
      name: o,
      event: a
    } of mft.EXECUTABLES_TO_CHECK) try {
      const l = await this.pathInspectionService.checkExecutableInPath(o, e, n),
        c = l ? "installed" : "not_found";
      l && this.analyticsService.trackEvent(a, {}), o === "claude" ? t.claudeStatus = c : o === "codex" ? t.codexStatus = c : o === "agent" && (t.agentStatus = c);
    } catch {}
    const i = t.claudeStatus === "installed" || t.codexStatus === "installed",
      r = t.agentStatus === "installed";
    !La && i && !r && this.experimentService.getExperimentParam("cli_install_ad", "enabled", {
      disableExposureLog: !1
    }), this.reactiveStorageService.setApplicationUserPersistentStorage("cliDetectionStatus", {
      claudeStatus: t.claudeStatus,
      codexStatus: t.codexStatus,
      agentStatus: t.agentStatus,
      checkedAt: Date.now()
    });
  }
  async checkForApplications() {
    for (const {
      name: t,
      event: e
    } of mft.APPLICATIONS_TO_CHECK) try {
      (await this.pathInspectionService.checkApplicationExists(t)) && this.analyticsService.trackEvent(e, {});
    } catch {}
  }
  getWorkspacePath() {
    for (const t of this.workspaceContextService.getWorkspace().folders) if (t.uri.scheme === Mt.file) return t.uri.fsPath;
  }
};
mft.ID = "workbench.contrib.pathInspection", mft.EXECUTABLES_TO_CHECK = [{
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
}], mft.APPLICATIONS_TO_CHECK = [{
  name: "Antigravity",
  event: "env_ag"
}], mft = Ae([F(0, Zr), F(1, tqi), F(2, kr), F(3, ia), F(4, Pr), F(5, Mke)], mft), Wo(mft.ID, mft, Ho.Eventually), E(), E(), Ve(), qt(), kt(), Vi(), F4(), E(), Ve(), Xn(), x8(), qt(), Qc(), kt(), Xi(), ta(), ds(), au(), ao(), Yi(), E();
function PYx(t, e) {
  const n = Math.max(e.width / t.width, e.height / t.height);
  if (!(!Number.isFinite(n) || n <= 1)) return {
    scale: n,
    originX: (e.width / 2 - t.left - n * t.width / 2) / (1 - n),
    originY: t.top / (n - 1)
  };
}
E();
var Rro = {
  maxEntries: 1e3,
  maxArgChars: 8 * 1024
};
function MYx(t, e) {
  if (typeof t != "string" || t.length <= e) return t;
  const n = t.length - e;
  return `${t.slice(0, e)}\u2026 [${n} chars elided]`;
}
function DYx(t, e) {
  let n = !1;
  return {
    args: t.map(r => {
      const s = MYx(r, e);
      return s !== r && (n = !0), s;
    }),
    truncated: n
  };
}
function NYx(t, e) {
  return t.method !== e.method || t.url !== e.url || t.source?.file !== e.source?.file || t.source?.line !== e.source?.line || t.args.length !== 1 || e.args.length !== 1 ? !1 : t.args[0] === e.args[0];
}
function LYx(t, e, n = Rro) {
  const i = t.slice();
  let r = !1;
  for (const s of e) {
    const {
      args: o,
      truncated: a
    } = DYx(s.args, n.maxArgChars);
    a && (r = !0);
    const l = a ? {
        ...s,
        args: o
      } : s,
      c = i[i.length - 1];
    if (c && NYx(c, l)) {
      i[i.length - 1] = {
        ...c,
        timestamp: l.timestamp,
        repeatCount: (c.repeatCount ?? 1) + 1
      }, r = !0;
      continue;
    }
    i.push(l);
  }
  return i.length > n.maxEntries && (i.splice(0, i.length - n.maxEntries), r = !0), {
    logs: i,
    capEngaged: r
  };
}
E();
function oGn(t) {
  const e = (t ?? "").trim();
  return e.length === 0 || e === "about:blank";
}
function Pro(t, e) {
  return oGn(t) && !oGn(e);
}
function OYx(t) {
  const e = {};
  return t.queuedPendingNavigationUrl !== void 0 ? (e.pendingUrl = t.queuedPendingNavigationUrl, e) : (Pro(t.cachedUrl, t.liveWebviewUrl) && (e.url = t.liveWebviewUrl), oGn(t.liveWebviewUrl) || (e.pendingUrl = void 0), e);
}
E();
function Lay(t) {
  return !t.throttlingEnabled || t.renderLeaseActive ? !0 : t.containerShown && !t.isOffscreenHost;
}
function FYx(t) {
  return Lay(t) ? "" : "hidden";
}
function BYx(t) {
  return t.leaseActive ? t.now + t.leaseMs > t.leaseUntil : !0;
}
function UYx(t) {
  return Math.max(t.postLoadLeaseMs, t.toolLeaseUntil - t.now);
}
qn(), Ns(), R_(), ED(), er(), sTe(), E(), qn(), ho(), Xn(), Kg(), Ve(), aF(), Qc(), D$(), E(), qn(), Ve();
var jYx = ["border-top-left-radius", "border-top-right-radius", "border-bottom-left-radius", "border-bottom-right-radius", "corner-shape", "-electron-corner-smoothing"],
  $Yx = "20",
  Oay = 120,
  HYx = class extends at {
    constructor(t) {
      super(), this.captureFrame = t, this.refreshSeq = 0;
    }
    get isShown() {
      return this.shown !== void 0;
    }
    async refresh(t, e) {
      const n = ++this.refreshSeq,
        {
          host: i,
          overlay: r
        } = t,
        s = r.getBoundingClientRect(),
        o = i.getBoundingClientRect();
      if (s.width === 0 || s.height === 0) return !1;
      const a = t.layers.map(f => ({
          layer: f,
          rect: f.element.getBoundingClientRect()
        })),
        l = t.fills.map(f => ({
          rect: f.getBoundingClientRect(),
          color: Qr(f).getComputedStyle(f).backgroundColor
        })),
        [c, ...u] = await Promise.all([t.backdrop, ...a.map(({
          layer: f
        }) => this.captureFrame(f.webContentsId).catch(() => {}))]);
      if (n !== this.refreshSeq || c === void 0 || !e() || !GYx(s, r.getBoundingClientRect())) return !1;
      const d = r.ownerDocument,
        h = d.createElement("div");
      h.style.cssText = "position: absolute; overflow: hidden; pointer-events: none; box-sizing: border-box;", h.style.backgroundColor = c;
      const p = Qr(r).getComputedStyle(r);
      for (const f of jYx) h.style.setProperty(f, p.getPropertyValue(f));
      for (const f of l) {
        const g = d.createElement("div");
        g.style.cssText = "position: absolute;", Fay(g, {
          rect: f.rect,
          origin: s
        }), g.style.backgroundColor = f.color, h.appendChild(g);
      }
      for (let f = 0; f < a.length; f++) {
        const g = u[f],
          {
            rect: _
          } = a[f];
        if (!g || _.width === 0 || _.height === 0) return !1;
        const b = d.createElement("canvas");
        if (b.width = g.width, b.height = g.height, b.style.cssText = "position: absolute;", Fay(b, {
          rect: _,
          origin: s
        }), !WYx(b, g)) return !1;
        h.appendChild(b);
      }
      return this.snapshot = {
        element: h,
        box: {
          ...(t.insets ?? {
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
    coverHost(t) {
      this.cancelFade();
      const e = this.snapshot;
      if (!e) return this.remove(), !1;
      const {
        element: n,
        box: i
      } = e;
      return this.shown !== n && this.shown?.remove(), Object.assign(n.style, {
        left: `${i.left}px`,
        top: `${i.top}px`,
        right: `${i.right}px`,
        bottom: `${i.bottom}px`,
        minWidth: `${i.width}px`,
        minHeight: `${i.height}px`,
        zIndex: "",
        opacity: ""
      }), (n.parentElement !== t || t.firstChild !== n) && t.prepend(n), this.shown = n, !0;
    }
    liftOnto(t) {
      const e = this.shown;
      e && (Object.assign(e.style, {
        left: "0px",
        top: "0px",
        right: "0px",
        bottom: "0px",
        zIndex: $Yx
      }), t.appendChild(e));
    }
    fadeOut() {
      const t = this.shown;
      if (!t) return;
      this.cancelFade();
      const e = t.animate([{
        opacity: 1
      }, {
        opacity: 0
      }], {
        duration: Oay,
        easing: "ease-out",
        fill: "forwards"
      });
      this.fade = e, e.finished.then(() => {
        this.fade === e && this.remove();
      }, () => {});
    }
    remove() {
      this.cancelFade(), this.shown?.remove(), this.shown = void 0;
    }
    discard(t) {
      this.remove(), this.refreshSeq++;
      const e = this.snapshot?.element;
      e?.replaceChildren(), e && t !== void 0 && (e.style.backgroundColor = t);
    }
    dispose() {
      this.remove(), this.refreshSeq++, this.snapshot = void 0, super.dispose();
    }
    cancelFade() {
      const t = this.fade;
      this.fade = void 0, t?.cancel();
    }
  };
function Fay(t, {
  rect: e,
  origin: n
}) {
  t.style.left = `${e.left - n.left}px`, t.style.top = `${e.top - n.top}px`, t.style.width = `${e.width}px`, t.style.height = `${e.height}px`;
}
function WYx(t, e) {
  const n = t.getContext("2d"),
    i = Qr(t).VideoFrame;
  if (!n || !i) return !1;
  const r = new i(e.data.buffer, {
    format: "BGRA",
    codedWidth: e.width,
    codedHeight: e.height,
    timestamp: 0
  });
  try {
    n.drawImage(r, 0, 0);
  } finally {
    r.close();
  }
  return !0;
}
function GYx(t, e) {
  return t.left === e.left && t.top === e.top && t.width === e.width && t.height === e.height;
}
var Bay = `(() => {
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
  Uay = "(prefers-color-scheme: dark)",
  qYx = `(() => ({ dark: matchMedia('${Uay}').matches, backdrop: ${Bay}.backdrop }))()`,
  jay = 50,
  $ay = "copy",
  Hay = 1e3,
  Mro = 1,
  zYx = {
    layers: [],
    fills: []
  };
function Way(t, e) {
  return t.width === e?.width && t.height === e.height;
}
var VYx = t => `new Promise(resolve => {
	const present = () => requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)));
	if (${t ? `innerWidth === ${t.width} && innerHeight === ${t.height}` : "false"}) {
		addEventListener('resize', present, { once: true });
	} else {
		present();
	}
})`,
  KYx = "data-webview-covered";
function Gay(t) {
  return new Promise(e => {
    t.requestAnimationFrame(() => {
      t.requestAnimationFrame(() => e());
    });
  });
}
var YYx = {
  left: 0,
  top: 0,
  right: 0,
  bottom: 0
};
function Vfu(t) {
  return {
    width: t.style.width,
    height: t.style.height
  };
}
function XYx(t, e) {
  const [n, i, r, s] = [t.style.left, t.style.top, t.style.width, t.style.height].map(parseFloat);
  if ([n, i, r, s].some(Number.isNaN)) return;
  const o = R1(n, Mro - r, e.innerWidth - Mro),
    a = R1(i, Mro - s, e.innerHeight - Mro);
  (o !== n || a !== i) && (t.style.left = `${o}px`, t.style.top = `${a}px`);
}
var QYx = 200,
  ZYx = 1e3,
  qay = 200,
  JYx = 500,
  eXx = class extends at {
    constructor(t) {
      super(), this.owner = t, this.covered = Sc("browser-page-covered", !1), this.coverAncestors = [], this.coverObserver = this._register(new ei()), this.isClipShaped = !1, this.pageSnapshot = this._register(new HYx(e => this.owner.captureFrame(e))), this.prepaintedSnapshot = this._register(new ei()), this.copyWrites = new fPe(), this.revealSeq = 0, this.isRevealPending = !1, this._register(On(() => {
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
    track(t) {
      t.add(On(() => {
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
      const t = this.owner.container();
      t && !this.pageSnapshot.isShown && this.pageSnapshot.coverHost(t);
    }
    syncClipShape({
      overlay: t,
      host: e,
      hostRect: n
    }) {
      const i = e.closest(`[${pzf}]`);
      if (!i) {
        this.isClipShaped && (this.isClipShaped = !1, t.style.borderRadius = "", t.style.removeProperty("corner-shape"), t.style.removeProperty("-electron-corner-smoothing"));
        return;
      }
      this.isClipShaped = !0;
      const r = Qr(i).getComputedStyle(i),
        s = i.getBoundingClientRect(),
        o = (d, h) => Math.abs(d - h) < 1,
        a = o(n.top, s.top),
        l = o(n.right, s.right),
        c = o(n.bottom, s.bottom),
        u = o(n.left, s.left);
      t.style.borderTopLeftRadius = a && u ? r.borderTopLeftRadius : "", t.style.borderTopRightRadius = a && l ? r.borderTopRightRadius : "", t.style.borderBottomLeftRadius = c && u ? r.borderBottomLeftRadius : "", t.style.borderBottomRightRadius = c && l ? r.borderBottomRightRadius : "", t.style.setProperty("corner-shape", r.getPropertyValue("corner-shape")), t.style.setProperty("-electron-corner-smoothing", r.getPropertyValue("-electron-corner-smoothing"));
    }
    sync() {
      const t = this.owner.isThumbnail() ? void 0 : this.owner.container(),
        e = [];
      for (let i = t?.closest(`[${Klt}]`); i; i = i.parentElement?.closest(`[${Klt}]`)) e.push(i);
      this.watchCoverAncestors(e);
      const n = e.map(i => i.getAttribute(Klt));
      return this.setCoverMode(n.includes("hidden") ? "hidden" : n.includes("moving") ? "moving" : void 0);
    }
    onPageChanged() {
      (!this.pageSnapshot.isShown || this.prepaintedSnapshot.value) && (this.prepaintedSnapshot.clear(), this.pageSnapshot.discard());
    }
    async onColorSchemeChanged(t) {
      const e = this.owner.webview();
      if (!this.pageStateAtSnapshot || !e || !this.owner.isWebviewReady()) return;
      const n = this.copyWrites.bump($ay),
        i = await this.readBackdropInScheme(e, t, n),
        r = !n.isCurrent() || this.pendingCoverCapture !== void 0 || this.pageSnapshot.isShown || e !== this.owner.webview();
      i === void 0 || r || this.pageSnapshot.discard(i);
    }
    async readBackdropInScheme(t, e, n) {
      const i = Date.now() + qay;
      for (; n.isCurrent();) {
        const r = await this.evaluateInPage(t, qYx);
        if (r && typeof r == "object") {
          const {
            dark: s,
            backdrop: o
          } = r;
          if (s === e && typeof o == "string") return o;
        }
        if (Date.now() + jay > i) return;
        await pd(jay);
      }
    }
    watchCoverAncestors(t) {
      if (!dm(t, this.coverAncestors) && (this.coverAncestors = t, this.coverObserver.clear(), t.length > 0)) {
        const e = new Pt(),
          n = i => {
            const r = this.captureForCover();
            r && i.detail.captures.push(r);
          };
        for (const i of t) e.add(aoe.observe(i, e, {
          attributes: !0,
          attributeFilter: [Klt]
        })(() => this.sync())), e.add(si(i, PCl, n));
        this.coverObserver.value = e;
      }
    }
    syncPageCovered() {
      this.owner.overlay()?.toggleAttribute(KYx, this.hidesPage);
    }
    setCoverMode(t) {
      const e = this.coverMode;
      if (t === e) return !1;
      this.coverMode = t, this.prepaintedSnapshot.clear(), this.covered.set(t !== void 0, void 0), e === void 0 && (this.pageWake = void 0);
      const n = this.owner.container();
      return e === void 0 && n && (this.revealSeq++, this.isRevealPending = !1, this.owner.isContainerShown() && this.pageSnapshot.coverHost(n)), this.syncPageCovered(), e === void 0 && t === "moving" ? this.owner.isContainerShown() && this.owner.showContainer() : this.owner.updateVisibility(), t === void 0 && this.revealPage(), !0;
    }
    revealPage() {
      const t = this.owner.overlay();
      if (!t) return;
      if (!this.owner.isVisible()) {
        this.isRevealPending = !1, this.pageSnapshot.remove();
        return;
      }
      const e = Vfu(t),
        n = this.pageWake && Way(e, this.pageWake.size) && Date.now() < this.pageWake.rendersUntil ? this.pageWake : void 0;
      if (n?.isPresented) {
        this.revealSeq++, this.isRevealPending = !1, this.pageSnapshot.remove(), this.syncPageCovered(), this.owner.isContainerShown() && this.owner.showContainer();
        return;
      }
      this.owner.isContainerShown() && this.showKeptCopy();
      const i = this.pageSnapshot.isShown;
      i ? this.pageSnapshot.liftOnto(t) : (this.isRevealPending = !0, this.owner.isContainerShown() && this.owner.showContainer());
      const r = Way(e, this.overlaySizeAtSnapshot) ? void 0 : this.pageStateAtSnapshot,
        s = ++this.revealSeq;
      (n ? n.presented.then(a => a || this.guestPresented(r)) : this.guestPresented(r)).then(() => Gay(Qr(t))).then(() => {
        s !== this.revealSeq || this.coverMode !== void 0 || (i ? this.pageSnapshot.fadeOut() : (this.isRevealPending = !1, this.owner.isContainerShown() && (this.owner.showContainer(), t.animate([{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Oay,
          easing: "ease-out"
        }))));
      });
    }
    async guestPresented(t) {
      const e = this.owner.webview();
      if (!e || !this.owner.isWebviewReady()) return !1;
      const n = e.executeJavaScript(VYx(t)).catch(() => {});
      return (await Xd(n, QYx)) === !0;
    }
    async wakeUnderCover() {
      const t = this.owner.overlay(),
        e = this.owner.window();
      if (!t || !e || !this.owner.isWebviewReady()) return;
      XYx(t, e), this.owner.keepRenderingAlive(Hay);
      const n = {
        size: Vfu(t),
        presented: this.guestPresented(void 0),
        isPresented: !1,
        rendersUntil: Date.now() + Hay
      };
      if (this.pageWake = n, this.captureUnderCover(n, zYx), !(await n.presented) || this.pageWake !== n) return;
      n.isPresented = !0;
      const i = this.coverMode === "moving" ? this.owner.snapshotLayers() : void 0;
      i && (await this.captureUnderCover(n, i));
    }
    async captureUnderCover(t, e) {
      const n = this.owner.container(),
        i = this.owner.overlay(),
        r = this.owner.webview();
      if (!n || !i || !r || this.owner.isThumbnail()) return;
      const s = () => this.pageWake === t && this.coverMode !== void 0 && r === this.owner.webview();
      (await this.refreshSnapshot({
        host: n,
        overlay: i,
        webview: r,
        ...e,
        insets: YYx
      }, s)) && s() && this.coverMode === "moving" && this.owner.isContainerShown() && this.pageSnapshot.coverHost(n);
    }
    captureForCover() {
      if (this.pendingCoverCapture) return this.pendingCoverCapture;
      const t = this.capturePageSnapshot();
      if (!t) return;
      const e = Xd(t.then(n => n ? this.prepaintSnapshot() : void 0), JYx).then(() => {});
      return this.pendingCoverCapture = e, e.finally(() => {
        this.pendingCoverCapture === e && (this.pendingCoverCapture = void 0, this.owner.syncPosition());
      });
    }
    async prepaintSnapshot() {
      const t = this.owner.container(),
        e = this.owner.window();
      !t || !e || this.coverMode !== void 0 || !this.pageSnapshot.coverHost(t) || (this.prepaintedSnapshot.value = $l(() => {
        this.prepaintedSnapshot.clear(), this.coverMode === void 0 && this.pageSnapshot.remove();
      }, ZYx), await Gay(e));
    }
    capturePageSnapshot() {
      const t = this.owner.container(),
        e = this.owner.overlay(),
        n = this.owner.webview();
      if (!t || !e || !n || !this.owner.isWebviewReady() || this.coverMode !== void 0 || !this.owner.isVisible() || !this.owner.isContainerShown() || this.owner.isOffscreenHost() || this.owner.isThumbnail() || this.pageSnapshot.isShown || Qr(t).document.visibilityState === "hidden") return;
      const i = this.owner.snapshotLayers();
      if (!i) return;
      const r = () => n === this.owner.webview() && this.coverMode === void 0 && this.owner.isVisible() && !this.pageSnapshot.isShown;
      return this.refreshSnapshot({
        host: t,
        overlay: e,
        webview: n,
        ...i
      }, r);
    }
    refreshSnapshot({
      webview: t,
      ...e
    }, n) {
      const i = this.readPageState(t),
        r = Vfu(e.overlay),
        s = i.then(o => o?.backdrop);
      return this.pageSnapshot.refresh({
        ...e,
        backdrop: s
      }, n).then(async o => {
        const a = await i;
        return !o || !a ? !1 : (this.pageStateAtSnapshot = a, this.overlaySizeAtSnapshot = r, this.copyWrites.bump($ay), !0);
      });
    }
    async readPageState(t) {
      const e = await this.evaluateInPage(t, Bay);
      if (!e || typeof e != "object") return;
      const {
        backdrop: n,
        width: i,
        height: r
      } = e;
      if (!(typeof n != "string" || typeof i != "number" || typeof r != "number")) return {
        backdrop: n,
        width: i,
        height: r
      };
    }
    async evaluateInPage(t, e) {
      try {
        return await Xd(t.executeJavaScript(e), qay);
      } catch {
        return;
      }
    }
  };
nu(), E(), Yi(), cz();
var tXx = new Set([Mt.http, Mt.https, Mt.data, "blob", "about"]);
function nXx(t) {
  try {
    return new URL(t).protocol.replace(":", "").toLowerCase();
  } catch {
    return;
  }
}
function iXx(t) {
  return tXx.has(t.toLowerCase());
}
function rXx(t) {
  const e = t.toLowerCase();
  return e === Mt.http || e === Mt.https;
}
var sXx = ["vscode", "cursor"];
function oXx(t) {
  return sXx.some(e => t === e || t.startsWith(e + "-") || t.startsWith(e + "."));
}
var zay = new Set([Mt.file, Mt.command, Mt.vsls, Mt.webviewPanel, Mt.internal, Mt.extension, Mt.commentsInput, Mt.codeSetting, Mt.walkThrough, Mt.walkThroughSnippet, Mt.untitled, Mt.terminal, Mt.tmp, "javascript", "chrome", "devtools"].map(t => t.toLowerCase())),
  Vay = typeof Qw.urlProtocol == "string" ? Qw.urlProtocol.toLowerCase() : void 0;
Vay && zay.add(Vay);
function aXx(t) {
  const e = t.toLowerCase();
  return zay.has(e) || oXx(e);
}
function Kfu(t, e = "browser-tab") {
  const n = nXx(t);
  return n === void 0 || aXx(n) ? "drop" : (e === "external-open" ? rXx(n) : iXx(n)) ? "navigate" : "confirm-external";
}
var lXx = 1,
  cXx = -1;
E(), Lt();
var uXx = class {
  constructor(t, e, n) {
    this.nativeHostService = t, this.logService = e, this.logLabel = n, this.confirmationPending = !1;
  }
  async confirmAndOpen(t) {
    const {
      rawUrl: e,
      source: n,
      targetWindowId: i
    } = t;
    if (Kfu(e) !== "confirm-external") {
      this.logService.warn(`${this.logLabel} Dropping page-originated URL with unparseable or denied scheme (${n}): ${e}`);
      return;
    }
    if (this.confirmationPending) {
      this.logService.warn(`${this.logLabel} Skipping concurrent external-scheme prompt (${n}): ${e}`);
      return;
    }
    if (i === void 0) {
      this.logService.warn(`${this.logLabel} Skipping external-scheme prompt with no owner window (${n}): ${e}`);
      return;
    }
    this.confirmationPending = !0;
    try {
      this.logService.info(`${this.logLabel} Requesting user confirmation to open external URL (${n})`);
      const r = D(1802, null),
        s = D(1803, null),
        {
          response: o
        } = await this.nativeHostService.showMessageBox({
          type: "question",
          buttons: [s, r],
          cancelId: cXx,
          title: D(1804, null),
          message: D(1805, null),
          detail: D(1806, null, e),
          noLink: !0,
          targetWindowId: i,
          showOverHiddenWindowInWindow: !0
        });
      o === lXx ? await this.nativeHostService.openExternal(e) : this.logService.info(`${this.logLabel} User declined opening external URL (${n})`);
    } catch (r) {
      this.logService.error(`${this.logLabel} Failed to open external URL:`, r);
    } finally {
      this.confirmationPending = !1;
    }
  }
};
ba(), AJ(), iT(), gu(), wg(), M_(), Gs(), Nd(), Lt(), kc(), ID(), E(), E();
var dXx = "persist:",
  hXx = "-browser";
function pXx(t, e, n) {
  const i = e ? t : `${t}-dev`,
    r = n === void 0 ? i : `${i}-${n}`;
  return `${dXx}${r}${hXx}`.toLowerCase();
}
function mXx(t) {
  return pXx(t.productService.applicationName, t.environmentService.isBuilt, t.workspaceContextService.getWorkbenchState() === 1 ? void 0 : t.workspaceContextService.getWorkspace().id);
}
async function fXx(t) {
  t.browserAutomationService.clearHistory(), t.browserAutomationService.clearLastUrls();
  let e;
  for (const n of t.browserViewStore.getAllViewIds()) {
    const i = t.browserViewStore.getView(n);
    if (i) try {
      await i.clearDataOnSignOut();
    } catch (r) {
      e ??= r;
    }
  }
  if (e) throw e;
}
async function gXx(t) {
  const e = [{
      label: "live browser data",
      run: () => fXx(t)
    }, {
      label: "session data",
      run: () => t.browserSessionDataMainService.clearAllPartitionsData()
    }],
    n = await Promise.allSettled(e.map(i => i.run()));
  for (const [i, r] of n.entries()) r.status === "rejected" && t.logService.warn(`[BrowserDataClearing] Failed to clear browser ${e[i].label} on sign-out`, r.reason);
}
wr(), bs(), E(), x8();
var Dro = "unknown",
  vXx = new Set(["Emulation.setDeviceMetricsOverride", "Emulation.clearDeviceMetricsOverride", "Emulation.setTouchEmulationEnabled", "Emulation.setUserAgentOverride", "Network.setUserAgentOverride"]);
function _Xx({
  pushed: t,
  wanted: e,
  reloadOnChange: n = !0
}) {
  if (t === Dro) return {
    commands: Kay(e),
    reload: !0
  };
  if (bW(t, e)) return;
  const i = n && ((t?.userAgent ?? "") !== (e?.userAgent ?? "") || (t?.mobile ?? !1) !== (e?.mobile ?? !1));
  return {
    commands: Kay(e),
    reload: i
  };
}
function bXx(t) {
  return typeof t == "object" && t !== null;
}
function Yfu(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : 0;
}
function yXx(t, e, n) {
  const i = t ?? {
      metrics: void 0,
      touch: !1,
      userAgent: !1
    },
    r = bXx(n) ? n : {};
  let s;
  switch (e) {
    case "Emulation.setDeviceMetricsOverride":
      s = {
        ...i,
        metrics: {
          width: Yfu(r.width),
          height: Yfu(r.height),
          deviceScaleFactor: Yfu(r.deviceScaleFactor),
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
      return t;
  }
  return s.metrics === void 0 && !s.touch && !s.userAgent ? void 0 : s;
}
function SXx(t) {
  const e = [];
  return t.metrics !== void 0 && e.push({
    method: "Emulation.clearDeviceMetricsOverride",
    params: {}
  }), t.touch && e.push({
    method: "Emulation.setTouchEmulationEnabled",
    params: {
      enabled: !1
    }
  }), t.userAgent && e.push({
    method: "Emulation.setUserAgentOverride",
    params: {
      userAgent: ""
    }
  }), e;
}
function Kay(t) {
  return t ? [{
    method: "Emulation.setDeviceMetricsOverride",
    params: {
      width: t.width,
      height: t.height,
      deviceScaleFactor: t.deviceScaleFactor,
      mobile: t.mobile,
      scale: t.scale,
      screenWidth: t.width,
      screenHeight: t.height
    }
  }, {
    method: "Emulation.setTouchEmulationEnabled",
    params: {
      enabled: t.mobile,
      maxTouchPoints: 5
    }
  }, {
    method: "Emulation.setUserAgentOverride",
    params: {
      userAgent: t.userAgent ?? ""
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
cI(), Cy();
var Yay = "webviewBrowser.devtoolsWidth",
  Nro = "webviewBrowser.acceptedCertificates",
  kXx = 500,
  Xay = 1,
  Qay = 200,
  wXx = 200,
  Zay = "about:blank#blocked",
  CXx = 8,
  TXx = 1e4,
  EXx = "data-device-framed",
  aGn = "data-device-frame-zoom",
  Xfu = 220,
  IXx = 150,
  xXx = 100,
  AXx = "application/x-cursor-draggable",
  Qfu = 3e4,
  Jay = 3e3,
  ely = 1e4,
  RXx = 300,
  tly = "glass_webview_guest_render_throttle_killswitch",
  Lro = {
    query: "",
    visible: !1,
    matches: 0,
    activeMatchOrdinal: 0,
    isSearching: !1
  },
  nly = new Ze(),
  PXx = nly.event,
  MXx = 600 * 1e3,
  DXx = new Set(["focus-composer"]),
  NXx = 12e3;
function ily(t) {
  try {
    return new URL(t).protocol === "file:";
  } catch {
    return /^file:/i.test(t.trim());
  }
}
var Zfu = new Set(),
  rly = !1;
function LXx() {
  if (!Cm || rly) return;
  const t = async i => {
      for (const r of Zfu) if ((await r.getWebContentsId()) === i) return r;
    },
    e = (i, r) => {
      t(r.openerWebContentsId).then(s => {
        s?.handlePopupClosed(r);
      });
    },
    n = (i, r) => {
      t(r.openerWebContentsId).then(s => {
        s?.handlePopupOpenTab(r);
      });
    };
  Cm.on("vscode:webviewPopupClosed", e), Cm.on("vscode:webviewPopupOpenTab", n), rly = !0;
}
function OXx(t) {
  return Cm ? (Zfu.add(t), LXx(), {
    dispose: () => {
      Zfu.delete(t);
    }
  }) : {
    dispose: () => {}
  };
}