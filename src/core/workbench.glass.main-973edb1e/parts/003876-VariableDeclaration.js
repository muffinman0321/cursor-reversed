var hfu = class extends iGn {
  constructor(t, e, n, i, r, s, o, a, l, c, u, d, h, p) {
    super(t, e, l, n, u, s, r, a, o, i, h, p), this._nativeHostService = d, this._findStarted = !1, this._iframeDelayer = this._register(new OI(200)), this._webviewKeyboardHandler = new Toy(l, c, d), this._webviewMainService = EP.toService(c.getChannel("webview")), t.options.enableFindWidget && (this._register(this.onDidHtmlChange(f => {
      this._findStarted && this._cachedHtmlContent !== f && (this.stopFind(!1), this._cachedHtmlContent = f);
    })), this._register(this._webviewMainService.onFoundInFrame(f => {
      this._hasFindResult.fire(f.matches > 0);
    })));
  }
  get platform() {
    return "electron";
  }
  dispose() {
    this._webviewKeyboardHandler.didBlur(), super.dispose();
  }
  webviewContentEndpoint(t) {
    return `${Mt.vscodeWebview}://${t}`;
  }
  find(t, e) {
    if (this.element) if (!this._findStarted) this.updateFind(t);else {
      const n = {
        forward: !e,
        findNext: !1,
        matchCase: !1
      };
      this._webviewMainService.findInFrame({
        windowId: this._nativeHostService.windowId
      }, this.id, t, n);
    }
  }
  updateFind(t) {
    if (!t || !this.element) return;
    const e = {
      forward: !0,
      findNext: !0,
      matchCase: !1
    };
    this._iframeDelayer.trigger(() => {
      this._findStarted = !0, this._webviewMainService.findInFrame({
        windowId: this._nativeHostService.windowId
      }, this.id, t, e);
    });
  }
  stopFind(t) {
    this.element && (this._iframeDelayer.cancel(), this._findStarted = !1, this._webviewMainService.stopFindInFrame({
      windowId: this._nativeHostService.windowId
    }, this.id, {
      keepSelection: t
    }), this._onDidStopFind.fire());
  }
  handleFocusChange(t) {
    super.handleFocusChange(t), t ? this._webviewKeyboardHandler.didFocus() : this._webviewKeyboardHandler.didBlur();
  }
};
hfu = Ae([F(2, Og), F(3, e5), F(4, Vr), F(5, cs), F(6, EF), F(7, Ni), F(8, fi), F(9, XF), F(10, $r), F(11, Ah), F(12, _n), F(13, Q1)], hfu);
var pVx = class extends dfu {
  createWebviewElement(t) {
    const e = this._instantiationService.createInstance(hfu, t, this._webviewThemeDataProvider);
    return this.registerNewWebview(e), e;
  }
};
Cn(qMe, pVx, 1), Ht(nVx), Ht(iVx), E(), sa(), Ufc(), Un(), E(), R_(), qn(), pb(), qt(), Ve(), Ip(), jl(), c9e(), L2(), Iv(), ao(), Nd(), ur(), uP(), Eo(), Ufc(), Ns(), jp();
var Van = class {
  constructor(t, e, n, i, r, s, o) {
    this._themeService = t, this._layoutService = e, this._environmentService = n, this._configService = i, this._partSplashService = r, this._disposables = new Pt();
    const a = this._disposables.add(new ei());
    this._environmentService.isGlass || (a.value = sn.once(e.onDidLayoutMainContainer)(() => {
      this._removePartsSplash(), ad("code/didRemovePartsSplash"), a.clear();
    }));
    const l = this._disposables.add(new ei()),
      c = () => {
        l.value = _4(Ut, () => this._savePartsSplash(), 2500);
      };
    o.when(3).then(() => {
      sn.any(sn.filter(Zde, u => u === Ut.vscodeWindowId), s.mainPart.onDidLayout, t.onDidColorThemeChange)(c, void 0, this._disposables), c();
    }), i.onDidChangeConfiguration(u => {
      u.affectsConfiguration("window.titleBarStyle") && (this._didChangeTitleBarStyle = !0, this._savePartsSplash());
    }, this, this._disposables);
  }
  dispose() {
    this._disposables.dispose();
  }
  _savePartsSplash() {
    if (this._environmentService.isGlass) return;
    const t = this._themeService.getColorTheme();
    this._partSplashService.saveWindowSplash({
      zoomLevel: this._configService.getValue("window.zoomLevel"),
      baseTheme: qai(t.type),
      colorInfo: {
        foreground: t.getColor(V_)?.toString(),
        background: hs.Format.CSS.formatHex(t.getColor(Jk) || hbs(t)),
        editorBackground: t.getColor(Jk)?.toString(),
        titleBarBackground: t.getColor(XMn)?.toString(),
        titleBarBorder: t.getColor(Wxl)?.toString(),
        activityBarBackground: t.getColor(Pxl)?.toString(),
        activityBarBorder: t.getColor(Mxl)?.toString(),
        sideBarBackground: t.getColor(NMe)?.toString(),
        sideBarBorder: t.getColor(dxt)?.toString(),
        statusBarBackground: t.getColor(Ytg)?.toString(),
        statusBarBorder: t.getColor(Axl)?.toString(),
        statusBarNoFolderBackground: t.getColor(Xtg)?.toString(),
        windowBorder: t.getColor(zxl)?.toString() ?? t.getColor(Vxl)?.toString()
      },
      layoutInfo: this._shouldSaveLayoutInfo() ? {
        sideBarSide: this._layoutService.getSideBarPosition() === 1 ? "right" : "left",
        editorPartMinWidth: TMe.width,
        titleBarHeight: this._layoutService.isVisible("workbench.parts.titlebar", Ut) ? YAe(Pd(this._layoutService.getContainer(Ut, "workbench.parts.titlebar"))) : 0,
        activityBarWidth: this._layoutService.activityBarDirection === "vertical" && this._layoutService.isVisible("workbench.parts.activitybar") ? Bj(Pd(this._layoutService.getContainer(Ut, "workbench.parts.activitybar"))) : 0,
        sideBarWidth: this._layoutService.isVisible("workbench.parts.sidebar") ? Bj(Pd(this._layoutService.getContainer(Ut, "workbench.parts.sidebar"))) : 0,
        auxiliarySideBarWidth: this._layoutService.isVisible("workbench.parts.auxiliarybar") ? Bj(Pd(this._layoutService.getContainer(Ut, "workbench.parts.auxiliarybar"))) : 0,
        statusBarHeight: this._layoutService.isVisible("workbench.parts.statusbar", Ut) ? YAe(Pd(this._layoutService.getContainer(Ut, "workbench.parts.statusbar"))) : 0,
        windowBorder: this._layoutService.hasMainWindowBorder(),
        windowBorderRadius: this._layoutService.getMainWindowBorderRadius(),
        unifiedSideBarWidth: this._layoutService.isVisible("workbench.parts.unifiedsidebar") ? Bj(Pd(this._layoutService.getContainer(Ut, "workbench.parts.unifiedsidebar"))) : void 0
      } : void 0
    });
  }
  _shouldSaveLayoutInfo() {
    return !TY(Ut) && !this._environmentService.isExtensionDevelopment && !this._didChangeTitleBarStyle;
  }
  _removePartsSplash() {
    const t = Ut.document.getElementById(Van._splashElementId);
    t && (t.style.display = "none"), Ut.document.head.getElementsByClassName("initialShellColors")[0]?.remove();
  }
};
Van.ID = "workbench.contrib.partsSplash", Van._splashElementId = "monaco-parts-splash", Van = Ae([F(0, Ul), F(1, Td), F(2, cs), F(3, fi), F(4, F5s), F(5, wa), F(6, Cp)], Van);
var pfu = class {
  constructor(t) {
    this.saveWindowSplash = t.saveWindowSplash.bind(t), this.saveGlassSplash = t.saveGlassSplash.bind(t);
  }
};
pfu = Ae([F(0, Ah)], pfu), Cn(F5s, pfu, 1), Wo(Van.ID, Van, Ho.BlockStartup), E(), sa(), E(), Ns(), Ve(), er(), Wde(), Xi();
var pft = class extends at {
  constructor(t, e, n) {
    super(), this.storageService = t, this.metricsService = e, this.logService = n, this.timerId = Ut.setInterval(() => this.pollAndReport(), pft.POLL_INTERVAL_MS);
  }
  dispose() {
    this.timerId !== void 0 && (Ut.clearInterval(this.timerId), this.timerId = void 0), super.dispose();
  }
  async pollAndReport() {
    try {
      const t = await this.storageService.getStorageStats(-1);
      t && t.queryCount > 0 && this.reportStats("app", t);
      const e = await this.storageService.getStorageStats(1);
      e && e.queryCount > 0 && this.reportStats("ws", e);
    } catch (t) {
      this.logService.debug("[storage] Error getting storage stats", {
        error: t
      });
    }
  }
  reportStats(t, e) {
    const n = `sqlite.${t}`;
    for (const [i, r] of pft.TIMING_BUCKET_LABELS.entries()) this.metricsService.report(`${n}.timing.${r}`, e.timingBuckets[i] ?? 0);
    this.metricsService.report(`${n}.query_count`, e.queryCount), this.metricsService.report(`${n}.total_time_ms`, e.totalTimeMs), this.metricsService.report(`${n}.max_time_ms`, e.maxTimeMs);
  }
};
pft.ID = "workbench.contrib.storageStats", pft.POLL_INTERVAL_MS = 3e5, pft.TIMING_BUCKET_LABELS = ["lt_1ms", "1_10ms", "10_100ms", "100ms_1s", "1_10s", "10_100s", "gt_100s"], pft = Ae([F(0, yi), F(1, SY), F(2, Ni)], pft), Wo(pft.ID, pft, Ho.Eventually), E(), E(), Lt(), ss(), Ri(), Vi(), Yi(), ug(), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.localHistory.revealInOS",
      title: La ? xt(7513, "Reveal in File Explorer") : vr ? xt(7514, "Reveal in Finder") : xt(7515, "Open Containing Folder"),
      menu: {
        id: Nt.TimelineItemContext,
        group: "4_reveal",
        order: 1,
        when: ft.and(Amt, Ih.Scheme.isEqualTo(Mt.file))
      }
    });
  }
  async run(t, e) {
    const n = t.get(xfe),
      i = t.get(Ah),
      {
        entry: r
      } = await WQe(n, e);
    r && (await i.showItemInFolder(r.location.with({
      scheme: Mt.file
    }).fsPath));
  }
}), E(), ss(), E(), za(), vs(), JR(), Sn(), Vp(), Lt(), ss(), M_(), hb(), fs(), Gu(), $o();
var xoy = xt(7851, "Merge Editor (Dev)"),
  Aoy = class extends ln {
    constructor() {
      super({
        id: "merge.dev.openContentsJson",
        category: xoy,
        title: xt(7852, "Open Merge Editor State from JSON"),
        icon: yt.layoutCentered,
        f1: !0
      });
    }
    async run(t, e) {
      const n = t.get(Pl),
        i = t.get(Wf),
        r = t.get(mr),
        s = t.get(Dh),
        o = t.get(Mke),
        a = t.get(Vr);
      e || (e = {});
      let l;
      if (e.data) l = e.data;else {
        const S = await n.input({
          prompt: D(7850, null),
          value: await i.readText()
        });
        if (S === void 0) return;
        l = S !== "" ? JSON.parse(S) : {
          base: "",
          input1: "",
          input2: "",
          result: "",
          languageId: "plaintext"
        };
      }
      const c = st.joinPath(o.tmpDir, LMo()),
        u = s.getExtensions(l.languageId)[0] || "",
        d = st.joinPath(c, `/base${u}`),
        h = st.joinPath(c, `/input1${u}`),
        p = st.joinPath(c, `/input2${u}`),
        f = st.joinPath(c, `/result${u}`),
        g = st.joinPath(c, `/initialResult${u}`);
      async function _(S, k) {
        await a.writeFile(S, Ar.fromString(k));
      }
      const b = await mVx(n, e.resultState);
      await Promise.all([_(d, l.base), _(h, l.input1), _(p, l.input2), _(f, b ? l.initialResult || "" : l.result), _(g, l.initialResult || "")]);
      const y = {
        base: {
          resource: d
        },
        input1: {
          resource: h,
          label: "Input 1",
          description: "Input 1",
          detail: "(from JSON)"
        },
        input2: {
          resource: p,
          label: "Input 2",
          description: "Input 2",
          detail: "(from JSON)"
        },
        result: {
          resource: f
        }
      };
      r.openEditor(y);
    }
  };
async function mVx(t, e) {
  return e ? e === "initial" : (await t.pick([{
    label: "result",
    result: !1
  }, {
    label: "initial result",
    result: !0
  }], {
    canPickMany: !1
  }))?.result;
}
var fVx = class extends ln {
    constructor(t) {
      super(t);
    }
    run(t) {
      const {
        activeEditorPane: e
      } = t.get(mr);
      if (e instanceof Gee) {
        const n = e.viewModel.get();
        if (!n) return;
        this.runWithViewModel(n, t);
      }
    }
  },
  gVx = class extends fVx {
    constructor() {
      super({
        id: "merge.dev.openSelectionInTemporaryMergeEditor",
        category: xoy,
        title: xt(7853, "Open Selection In Temporary Merge Editor"),
        icon: yt.layoutCentered,
        f1: !0
      });
    }
    async runWithViewModel(t, e) {
      const n = t.selectionInBase.get()?.rangesInBase;
      if (!n || n.length === 0) return;
      const i = n.map(a => t.model.base.getValueInRange(a)).join(`
`),
        r = n.map(a => t.inputCodeEditorView1.editor.getModel().getValueInRange(t.model.translateBaseRangeToInput(1, a))).join(`
`),
        s = n.map(a => t.inputCodeEditorView2.editor.getModel().getValueInRange(t.model.translateBaseRangeToInput(2, a))).join(`
`),
        o = n.map(a => t.resultCodeEditorView.editor.getModel().getValueInRange(t.model.translateBaseRangeToResult(a))).join(`
`);
      new Aoy().run(e, {
        data: {
          base: i,
          input1: r,
          input2: s,
          result: o,
          languageId: t.resultCodeEditorView.editor.getModel().getLanguageId()
        }
      });
    }
  };
Ht(Aoy), Ht(gVx), E(), Ri(), gYt(), hb(), fs(), To(), er(), sa(), mMe();
var mfu = class {
  constructor(t, e, n, i) {
    this.jsonEditingService = t, this.environmentService = e, this.fileService = n, this.storageService = i, this.migrateToGnomeLibsecret();
  }
  async migrateToGnomeLibsecret() {
    if (!(!n_ || this.storageService.getBoolean("encryption.migratedToGnomeLibsecret", -1, !1))) try {
      const t = await this.fileService.readFile(this.environmentService.argvResource),
        e = sIt(t.value.toString());
      (e["password-store"] === "gnome" || e["password-store"] === "gnome-keyring") && this.jsonEditingService.write(this.environmentService.argvResource, [{
        path: ["password-store"],
        value: "gnome-libsecret"
      }], !0), this.storageService.store("encryption.migratedToGnomeLibsecret", !0, -1, 0);
    } catch (t) {
      console.error(t);
    }
  }
};
mfu = Ae([F(0, aTe), F(1, oy), F(2, Vr), F(3, yi)], mfu), Ui.as(gf.Workbench).registerWorkbenchContribution(mfu, 4), E(), nT(), Ve(), Sn(), Lt(), Lt(), Wm(), ss(), ds(), _d(), Xi(), Gs(), sb(), Gu(), To(), er(), jm(), Zw(), wr(), sh(), A2(), _L(), sa(), Lk(), rp(), bs(), By(), FA(), ul(), gv(), Hl(), E(), OM();
var ffu = {
  requestIds: []
};
function vVx(t) {
  const {
    composerDataService: e,
    glass: n
  } = t;
  if (n) {
    const r = n.activeAgentService.getActiveAgentId();
    return r === void 0 ? ffu : FKt(n.agentRepositoryService, r, s => Roy(e, s)) ?? ffu;
  }
  const i = e.selectedComposerHandle;
  return i === void 0 ? ffu : Roy(e, i);
}
function Roy(t, e) {
  return {
    composerId: e.composerId,
    requestIds: Dzc(t.getLoadedConversation(e))
  };
}
var _Vx = 500;
function gfu(t, e) {
  const n = t.status ?? "unknown";
  Jxe("renderer.debuggingData.upload", {
    level: n === "error" ? "error" : "info",
    fingerprint: ["renderer.debuggingData.upload", n],
    tags: {
      client_error_type: "debugging_data_upload",
      status: n,
      force_upload: "forced"
    },
    extra: {
      ...t,
      ...(e !== void 0 ? {
        error: Gg(e, !0)
      } : {})
    }
  });
}
var Atr = class extends at {
  constructor(t, e, n, i) {
    super(), this._environmentService = t, this._storageService = e, this._tracingService = n, this._serverConfigService = i;
    const r = this._register(new Pt());
    this._register(this._storageService.onDidChangeValue(-1, "cursor/unifiedAppLayout", r)(() => {
      this._syncCrashReportingLayoutTag();
    })), this._register(this._storageService.onDidChangeValue(-1, iQt, r)(() => {
      this._syncCrashReportingLayoutTag();
    })), this._register(this._serverConfigService.onDidRefreshServerConfig(() => {
      this._syncCrashReportingDevTag();
    })), this._syncCrashReportingLayoutTag(), this._syncCrashReportingDevTag();
  }
  _syncCrashReportingLayoutTag() {
    const t = YVe({
      isGlass: this._environmentService.isGlass ?? !1,
      storageService: this._storageService
    });
    t !== this._lastAppliedLayout && (this._lastAppliedLayout = t, this._tracingService.registerRendererTagsForCrashReporting(this._environmentService.window.id, {
      layout: t
    }));
  }
  _syncCrashReportingDevTag() {
    const t = this._serverConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
    t !== this._lastAppliedIsDev && (this._lastAppliedIsDev = t, this._tracingService.registerRendererTagsForCrashReporting(this._environmentService.window.id, {
      "user.is_dev": String(t)
    }));
  }
};
Atr.ID = "workbench.contrib.tracingLayoutCrashRegistration", Atr = Ae([F(0, wb), F(1, yi), F(2, O1e), F(3, Fy)], Atr), Wo(Atr.ID, Atr, Ho.BlockRestore), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.developer.captureAndSendDebuggingData",
      title: xt(11385, "Capture and Send Debugging Data"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(kjn),
      i = e.get(sr),
      r = e.get(wb),
      s = e.get(O1e),
      o = e.get(HS),
      a = e.get(kr),
      l = e.get(Mh),
      c = e.get($r),
      u = e.get(Pr),
      d = e.get(hL),
      h = e.get(mU),
      p = e.get(Pl),
      f = e.get(qh),
      g = e.get(yd),
      _ = vVx({
        composerDataService: e.get(no),
        glass: r.isGlass ? {
          activeAgentService: e.get(Jp),
          agentRepositoryService: e.get(oa)
        } : void 0
      }),
      b = await p.pick([{
        id: "heapSnapshot",
        label: D(11353, null),
        detail: D(11354, null)
      }, {
        id: "userDirectory",
        label: D(11355, null),
        detail: D(11356, null)
      }, {
        id: "logs",
        label: D(11357, null),
        detail: D(11358, null),
        picked: !0
      }, {
        id: "featureFlagsAndExtensionSummary",
        label: D(11359, null),
        detail: D(11360, null),
        picked: !0
      }, {
        id: "processDiagnostics",
        label: D(11361, null),
        detail: D(11362, null),
        picked: !0
      }, {
        id: "agentTranscripts",
        label: D(11363, null),
        detail: D(11364, null)
      }], {
        canPickMany: !0,
        title: D(11365, null),
        placeHolder: D(11366, null),
        ignoreFocusLost: !0
      });
    if (!b) return;
    const y = await p.input({
      title: D(11367, null),
      placeHolder: D(11368, null),
      ignoreFocusLost: !0
    });
    if (y === void 0) return;
    const S = y.trim().slice(0, _Vx),
      k = new Set(b.map(j => j.id)),
      w = [k.has("heapSnapshot") ? "renderer heap snapshot" : void 0, k.has("userDirectory") ? "user database" : void 0, k.has("logs") ? "logs" : void 0, k.has("featureFlagsAndExtensionSummary") ? "feature flags and extension summary" : void 0, k.has("agentTranscripts") ? "agent transcripts (last 7 days)" : void 0, k.has("processDiagnostics") ? "process diagnostics" : void 0].filter(j => j !== void 0).join(", "),
      T = k.has("featureFlagsAndExtensionSummary"),
      I = performance.memory,
      A = I?.usedJSHeapSize ? I.usedJSHeapSize / (1024 * 1024) : 0,
      P = await n.getDebuggingDataUploadUrl(),
      M = P.url !== "",
      N = T ? Kzi(u) : void 0,
      O = T ? await GUc(d, h) : void 0;
    let U;
    if (k.has("agentTranscripts")) try {
      U = (await Dze(a.getWorkspace(), g)).fsPath;
    } catch {
      U = void 0;
    }
    await o.withProgress({
      location: 10,
      title: D(M ? 11369 : 11370, null)
    }, async () => {
      try {
        performance.mark(Lno);
        let j;
        try {
          j = await s.captureAndSendDebuggingData(YF.pid, {
            rendererHeapStatistics: YF.getHeapStatistics(),
            uploadUrl: P.url,
            workspaceId: a.getWorkspace().id,
            isGlassRenderer: r.isGlass,
            captureNewHeapSnapshot: k.has("heapSnapshot"),
            includeLogs: k.has("logs"),
            includeFeatureFlagsAndExtensionSummary: T,
            includeProcessDiagnostics: k.has("processDiagnostics"),
            excludeUserDirectory: !k.has("userDirectory"),
            featureGatesData: N,
            extensionsData: O,
            agentTranscriptsDir: U,
            userInitiated: !0,
            description: fPb(S, _.requestIds).trim() || void 0
          });
        } finally {
          performance.mark(Ono);
        }
        if (j) {
          l.gauge({
            stat: "renderer.debuggingData.savedLocally",
            value: 1
          });
          const $ = {
            level: "manual",
            status: "saved_locally",
            "cursor.debuggingData.jsHeapUsedMB": A.toFixed(0),
            "cursor.debuggingData.contents": w
          };
          f.info("debugging_data", "renderer.debuggingData.upload", $), gfu($), c.prompt(ii.Info, D(11371, null), [{
            label: D(11372, null),
            run: () => {
              i.executeCommand("revealFileInOS", st.file(j));
            }
          }]);
        } else {
          l.gauge({
            stat: "renderer.debuggingData.uploadSuccess",
            value: 1
          });
          let $ = "";
          try {
            $ = `${new URL(P.url).pathname}`;
          } catch {
            $ = "";
          }
          const H = {
            level: "manual",
            status: "success",
            "cursor.debuggingData.url": "http://go/debugdata" + $,
            "cursor.debuggingData.jsHeapUsedMB": A.toFixed(0),
            "cursor.debuggingData.contents": w,
            ...(S ? {
              "cursor.debuggingData.note": S
            } : {}),
            ...(_.composerId ? {
              "cursor.debuggingData.composerId": _.composerId
            } : {}),
            ...(_.requestIds.length > 0 ? {
              "cursor.debuggingData.requestIds": _.requestIds.join(",")
            } : {})
          };
          f.info("debugging_data", "renderer.debuggingData.upload", H), gfu(H), c.info(D(11373, null));
        }
      } catch (j) {
        l.gauge({
          stat: "renderer.debuggingData.uploadFailure",
          value: 1
        });
        const $ = {
          level: "manual",
          status: "error",
          reason: "capture_error",
          "cursor.debuggingData.jsHeapUsedMB": A.toFixed(0),
          "cursor.debuggingData.contents": w
        };
        throw f.info("debugging_data", "renderer.debuggingData.upload", $), gfu($, j), c.error(D(11374, null, Gg(j))), j;
      }
    });
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.developer.toggleWatchForCrashes",
      title: xt(11386, "Toggle Watch for Crashes"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(ud),
      i = e.get($r),
      r = e.get(O1e);
    if (!(await r.getIsWatchingForCrashes()) && !(await n.confirm({
      message: D(11375, null),
      detail: D(11376, null),
      primaryButton: D(11377, null),
      cancelButton: D(11378, null)
    })).confirmed) return;
    const s = await r.toggleWatchForCrashes();
    i.info(D(s ? 11379 : 11380, null));
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: "workbench.action.developer.forceRendererOOM",
      title: xt(11387, "Force Renderer OOM Crash"),
      category: Zi.Developer,
      f1: !0
    });
  }
  async run(e) {
    if (!(await e.get(ud).confirm({
      message: D(11381, null),
      detail: D(11382, null),
      primaryButton: D(11383, null),
      cancelButton: D(11384, null)
    })).confirmed) return;
    const r = [];
    for (;;) r.push(new Array(1e6).fill("x".repeat(100)));
  }
});
var vfu = class extends at {
  constructor(t, e, n) {
    super(), this._experimentService = t, this._logService = e, this._tracingService = n, this._scheduleSyncGateState(), this._register(this._experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has("oom_crash_watcher")) && this._scheduleSyncGateState();
    }));
  }
  _scheduleSyncGateState() {
    this._pendingSync = (this._pendingSync ?? Promise.resolve()).then(() => this._syncGateState()).catch(t => this._logService.warn("[OomCrashWatcher] Failed to sync gate state", t));
  }
  async _syncGateState() {
    const t = this._experimentService.checkFeatureGate("oom_crash_watcher", {
        disableExposureLog: !1
      }),
      e = await this._tracingService.getIsWatchingForCrashes();
    t && !e ? (this._logService.info("[OomCrashWatcher] Gate enabled, starting crash watcher"), await this._tracingService.toggleWatchForCrashes()) : !t && e && (this._logService.info("[OomCrashWatcher] Gate disabled, stopping crash watcher"), await this._tracingService.toggleWatchForCrashes());
  }
};
vfu = Ae([F(0, Pr), F(1, Ni), F(2, O1e)], vfu), Ui.as(gf.Workbench).registerWorkbenchContribution(vfu, 4), E(), sa(), ym(), Y1s();
var _fu = class {
  constructor(t) {}
};
_fu = Ae([F(0, D3i)], _fu), Rl.enableTraceSpanCollection && (console.log("Registering TraceSpanContribution"), Wo("traceSpan.contribution", _fu, Ho.Eventually)), E(), Xn(), qt(), Ve(), Un(), jD(), ym(), Xi(), ta(), au(), fs(), Sn(), kt(), cC(), aRn(), Ffn(), c9o(), Gl(), Lk(), Rs(), Ns(), bd();