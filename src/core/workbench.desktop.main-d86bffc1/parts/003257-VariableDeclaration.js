var suw = C9a,
  ouw = class extends Ee {
    constructor() {
      super(), Ye(ruw), Ye(suw), Iw.registerExtensionPoint({
        extensionPoint: "localizations",
        defaultExtensionKind: ["ui", "workspace"],
        jsonSchema: {
          description: k(7516, null),
          type: "array",
          default: [],
          items: {
            type: "object",
            required: ["languageId", "translations"],
            defaultSnippets: [{
              body: {
                languageId: "",
                languageName: "",
                localizedLanguageName: "",
                translations: [{
                  id: "vscode",
                  path: ""
                }]
              }
            }],
            properties: {
              languageId: {
                description: k(7517, null),
                type: "string"
              },
              languageName: {
                description: k(7518, null),
                type: "string"
              },
              localizedLanguageName: {
                description: k(7519, null),
                type: "string"
              },
              translations: {
                description: k(7520, null),
                type: "array",
                default: [{
                  id: "vscode",
                  path: ""
                }],
                items: {
                  type: "object",
                  required: ["id", "path"],
                  properties: {
                    id: {
                      type: "string",
                      description: k(7521, null),
                      pattern: "^((vscode)|([a-z0-9A-Z][a-z0-9A-Z-]*)\\.([a-z0-9A-Z][a-z0-9A-Z-]*))$",
                      patternErrorMessage: k(7522, null)
                    },
                    path: {
                      type: "string",
                      description: k(7523, null)
                    }
                  },
                  defaultSnippets: [{
                    body: {
                      id: "",
                      path: ""
                    }
                  }]
                }
              }
            }
          }
        }
      });
    }
  },
  auw = class extends Ee {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(e) {
      return !!e.contributes?.localizations;
    }
    render(e) {
      const t = e.contributes?.localizations || [];
      if (!t.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [k(7524, null), k(7525, null), k(7526, null)],
        i = t.sort((r, s) => r.languageId.localeCompare(s.languageId)).map(r => [r.languageId, r.languageName ?? "", r.localizedLanguageName ?? ""]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
yn.as(TL.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "localizations",
  label: k(7527, null),
  access: {
    canToggle: !1
  },
  renderer: new uc(auw)
});
var van = class extends ouw {
  constructor(e, t, n, i, r, s, o) {
    super(), this.notificationService = e, this.localeService = t, this.productService = n, this.storageService = i, this.extensionManagementService = r, this.galleryService = s, this.extensionsWorkbenchService = o, this.checkAndInstall(), this._register(this.extensionManagementService.onDidInstallExtensions(a => this.onDidInstallExtensions(a))), this._register(this.extensionManagementService.onDidUninstallExtension(a => this.onDidUninstallExtension(a)));
  }
  async onDidInstallExtensions(e) {
    for (const t of e) t.operation === 2 && t.local && (await this.onDidInstallExtension(t.local, !!t.context?.extensionsSync));
  }
  async onDidInstallExtension(e, t) {
    const n = e.manifest.contributes?.localizations?.[0];
    if (!n || nw === n.languageId) return;
    const {
      languageId: i,
      languageName: r
    } = n;
    this.notificationService.prompt(Ws.Info, k(7535, null, this.productService.nameLong, r || i), [{
      label: k(7536, null),
      run: async () => {
        await this.localeService.setLocale({
          id: i,
          label: r ?? i,
          extensionId: e.identifier.id
        }, !0);
      }
    }], {
      sticky: !0,
      neverShowAgain: {
        id: "langugage.update.donotask",
        isSecondary: !0,
        scope: mue.APPLICATION
      }
    });
  }
  async onDidUninstallExtension(e) {
    (await this.isLocaleInstalled(nw)) || this.localeService.setLocale({
      id: "en",
      label: "English"
    });
  }
  async checkAndInstall() {
    const e = nw;
    let t = kts ?? "";
    const n = JSON.parse(this.storageService.get(van.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY, -1, "[]"));
    if (!this.galleryService.isEnabled() || !e || !t || Jle.isDefaultVariant() || t.startsWith(e) || n.includes(t) || (await this.isLocaleInstalled(t))) return;
    const r = t;
    let s = await this.galleryService.query({
      text: `tag:lp-${t}`
    }, ur.None);
    if (s.total === 0 && (t = t.split("-")[0], s = await this.galleryService.query({
      text: `tag:lp-${t}`
    }, ur.None), s.total === 0)) return;
    const o = s.total === 1 ? s.firstPage[0] : s.firstPage.find(x => x.publisher === "MS-CEINTL" && x.name.startsWith("vscode-language-pack")),
      a = o ?? s.firstPage[0];
    if (!a.assets.manifest) return;
    const [c, l] = await Promise.all([this.galleryService.getManifest(a, ur.None), this.galleryService.getCoreTranslation(a, t)]),
      u = c?.contributes?.localizations?.find(x => t.startsWith(x.languageId.toLowerCase())),
      h = u && u.languageName || t,
      p = u && (u.localizedLanguageName || u.languageName) || t,
      g = l?.contents?.["vs/workbench/contrib/localization/electron-sandbox/minimalTranslations"] ?? {},
      f = o ? "installAndRestartMessage" : "showLanguagePackExtensions",
      v = !g[f],
      b = {};
    Object.keys(w9a).forEach(x => {
      !g[x] || v ? b[x] = w9a[x].replace("{0}", () => h) : b[x] = `${g[x].replace("{0}", () => p)} (${w9a[x].replace("{0}", () => h)})`;
    });
    const y = {
        label: b.searchMarketplace,
        run: async () => {
          await this.extensionsWorkbenchService.openSearch(`tag:lp-${t}`);
        }
      },
      w = {
        label: b.installAndRestart,
        run: async () => {
          await this.localeService.setLocale({
            id: t,
            label: h,
            extensionId: o?.identifier.id,
            galleryExtension: o
          }, !0);
        }
      },
      E = b[f];
    this.notificationService.prompt(Ws.Info, E, [o ? w : y, {
      label: k(7537, null),
      isSecondary: !0,
      run: () => {
        n.push(r), this.storageService.store(van.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY, JSON.stringify(n), -1, 0);
      }
    }]);
  }
  async isLocaleInstalled(e) {
    return (await this.extensionManagementService.getInstalled()).some(n => !!n.manifest.contributes?.localizations?.length && n.manifest.contributes.localizations.some(i => e.startsWith(i.languageId.toLowerCase())));
  }
};
van.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY = "extensionsAssistant/languagePackSuggestionIgnore", van = re([C(0, pi), C(1, Xtn), C(2, Ko), C(3, _n), C(4, KE), C(5, l0), C(6, mh)], van);
var cuw = yn.as(Mu.Workbench);
cuw.registerWorkbenchContribution(van, 4), I(), ut(), di(), qn(), hi(), ob(), wd(), Hr(), $i(), I(), gn(), hi();
function SVm(e, t, n) {
  if (e.length) iUc(e.map(i => async () => {
    (i.scheme === ft.file || i.scheme === ft.vscodeUserData) && t.showItemInFolder(i.with({
      scheme: ft.file
    }).fsPath);
  }));else if (n.getWorkspace().folders.length) {
    const i = n.getWorkspace().folders[0].uri;
    i.scheme === ft.file && t.showItemInFolder(i.fsPath);
  }
}
ni(), Id(), Nc(), dn(), Em(), Gc();
var fDr = "revealFileInOS",
  T9a = Ho ? De(7344, "Reveal in File Explorer") : Di ? De(7345, "Reveal in Finder") : De(7346, "Open Containing Folder"),
  vDr = he.or(Ru.Scheme.isEqualTo(ft.file), Ru.Scheme.isEqualTo(ft.vscodeUserData));
rs.registerCommandAndKeybindingRule({
  id: fDr,
  weight: 200,
  when: mn.focus.toNegated(),
  primary: Me.CtrlCmd | Me.Alt | ve.KeyR,
  win: {
    primary: Me.Shift | Me.Alt | ve.KeyR
  },
  handler: (e, t) => {
    const n = LWe(t, e.get(fu), e.get(hn), e.get(ys), e.get(tk));
    SVm(n, e.get(yd), e.get(ei));
  }
});
var luw = "workbench.action.files.revealActiveFileInWindows";
rs.registerCommandAndKeybindingRule({
  weight: 200,
  when: void 0,
  primary: Js(Pd, ve.KeyR),
  mac: {
    primary: Js(Th, ve.KeyR)
  },
  id: luw,
  handler: e => {
    const n = e.get(hn).activeEditor,
      i = Cd.getOriginalUri(n, {
        filterByScheme: ft.file,
        supportSideBySide: Qd.PRIMARY
      });
    SVm(i ? [i] : [], e.get(yd), e.get(ei));
  }
}), axr(fDr, T9a.value, vDr, "2_files", !1, 0);
var kVm = {
  id: fDr,
  title: T9a.value
};
Fn.appendMenuItem(Le.OpenEditorsContext, {
  group: "navigation",
  order: 20,
  command: kVm,
  when: vDr
}), Fn.appendMenuItem(Le.OpenEditorsContextShare, {
  title: k(7343, null),
  submenu: Le.MenubarShare,
  group: "share",
  order: 3
}), Fn.appendMenuItem(Le.ExplorerContext, {
  group: "navigation",
  order: 20,
  command: kVm,
  when: vDr
});
var uuw = De(7347, "File");
Fme({
  id: fDr,
  title: T9a,
  category: uuw
}, vDr), I(), we(), I();
var wVm = "cursor_shared_session_file_watcher",
  duw = "cursor.sharedSessionFileWatcher.enabled";
Xn(), Vn(), ms(), Ks();
var Yti = class extends Ee {
  constructor(e, t, n) {
    super(), this.experimentService = e, this.storageService = t, this.logService = n, this.scheduleSync("initial"), this._register(this.experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has(wVm)) && this.scheduleSync("gate-change");
    }));
  }
  scheduleSync(e) {
    this.pendingSync = (this.pendingSync ?? Promise.resolve()).then(() => this.sync(e)).catch(t => this.logService.warn("[SharedSessionFileWatcherGateMirror] Sync failed", t));
  }
  async sync(e) {
    const t = this.experimentService.checkFeatureGate(wVm, {
      disableExposureLog: !0
    });
    this.storageService.store(duw, t, -1, 1), this.logService.info(`[SharedSessionFileWatcherGateMirror] Mirrored gate (reason=${e}, enabled=${t})`);
    try {
      await this.storageService.flush();
    } catch (n) {
      this.logService.warn("[SharedSessionFileWatcherGateMirror] Failed to flush storage", n);
    }
  }
};
Yti.ID = "workbench.contrib.sharedSessionFileWatcherGateMirror", Yti = re([C(0, zr), C(1, _n), C(2, Gn)], Yti), ls(Yti.ID, Yti, ds.Eventually), I(), I(), we(), Mft(), pr(), ms();
var E9a = class extends Ee {
  constructor(e) {
    super(), this._register(e.onDidChangeDisplay(() => {
      hve.clearAllFontInfos();
    }));
  }
};
if (E9a = re([C(0, yd)], E9a), yn.as(Mu.Workbench).registerWorkbenchContribution(E9a, 4), I(), ob(), qn(), Hr(), Jt(), Di) {
  let e = function (t) {
    return () => {
      ua().document.execCommand(t);
    };
  };
  huw = e, rs.registerCommandAndKeybindingRule({
    id: "execCut",
    primary: Me.CtrlCmd | ve.KeyX,
    handler: e("cut"),
    weight: 0,
    when: void 0
  }), rs.registerCommandAndKeybindingRule({
    id: "execCopy",
    primary: Me.CtrlCmd | ve.KeyC,
    handler: e("copy"),
    weight: 0,
    when: void 0
  }), rs.registerCommandAndKeybindingRule({
    id: "execPaste",
    primary: Me.CtrlCmd | ve.KeyV,
    handler: e("paste"),
    weight: 0,
    when: void 0
  });
}
var huw;
I(), ut(), gn(), we(), qn(), Cc(), rr(), Lp(), ms(), Sn(), wd(), ro(), Ct(), Jt();
var Xti = class extends Ee {
  constructor(e, t) {
    if (super(), ff) {
      let n = e.getOption(112);
      this._register(e.onDidChangeConfiguration(r => {
        r.hasChanged(112) && (n = e.getOption(112));
      }));
      const i = this._register(new sc(() => {
        if (!e.hasModel()) return;
        const r = e.getModel();
        let s = e.getSelections();
        s = s.slice(0), s.sort(_t.compareRangesUsingStarts);
        let o = 0;
        for (const l of s) {
          if (l.isEmpty()) return;
          o += r.getValueLengthInRange(l);
        }
        if (o > Xti.SELECTION_LENGTH_LIMIT) return;
        const a = [];
        for (const l of s) a.push(r.getValueInRange(l, 0));
        const c = a.join(r.getEOL());
        t.writeText(c, "selection");
      }, 100));
      this._register(e.onDidChangeCursorSelection(r => {
        n && r.source !== "restoreState" && i.schedule();
      }));
    }
  }
  dispose() {
    super.dispose();
  }
};
Xti.SELECTION_LENGTH_LIMIT = 65536, Xti = re([C(1, Fu)], Xti);
var Zti = class extends Ee {
  constructor(e) {
    super(), this._register(It.runAndSubscribe(TU, ({
      window: t,
      disposables: n
    }) => {
      n.add(Yt(t.document, "mouseup", i => {
        i.button === 1 && (e.getValue("editor").selectionClipboard || i.preventDefault());
      }));
    }, {
      window: rn,
      disposables: this._store
    }));
  }
};
Zti.ID = "workbench.contrib.linuxSelectionClipboardPastePreventer", Zti = re([C(0, qt)], Zti);
var puw = class extends Ka {
  constructor() {
    super({
      id: "editor.action.selectionClipboardPaste",
      label: De(5080, "Paste Selection Clipboard"),
      precondition: mn.writable
    });
  }
  async run(e, t, n) {
    const r = await e.get(Fu).readText("selection");
    t.trigger("keyboard", "paste", {
      text: r,
      pasteOnNewLine: !1,
      multicursorText: null
    });
  }
};
vp(bWe, Xti, 0), ff && (ls(Zti.ID, Zti, ds.BlockRestore), vo(puw)), I(), pr(), ms(), kd(), we();
var I9a = class extends Ee {
  constructor(e, t) {
    super(), this._register(t.onDidResumeOS(() => {
      e.listCodeEditors().forEach(n => n.render(!0));
    }));
  }
};
I9a = re([C(0, ic), C(1, yd)], I9a), yn.as(Mu.Workbench).registerWorkbenchContribution(I9a, 4), I(), ut(), rr(), ni(), Uu(), Gl(), $i(), Qt(), eo(), kd(), aN(), Ul(), Xn(), Ui(), Wi();
var CVm = class JLr extends vt {
  constructor() {
    super({
      id: "editor.action.startDebugTextMate",
      title: De(5081, "Start TextMate Syntax Grammar Logging"),
      category: Kn.Developer,
      f1: !0
    });
  }
  _getOrCreateModel(t) {
    const n = t.getModel(JLr.resource);
    return n || t.createModel("", null, JLr.resource);
  }
  _append(t, n) {
    const i = t.getLineCount();
    t.applyEdits([{
      range: new _t(i, Sy.MAX_SAFE_SMALL_INTEGER, i, Sy.MAX_SAFE_SMALL_INTEGER),
      text: n
    }]);
  }
  async run(t) {
    const n = t.get(Jtn),
      i = t.get(yc),
      r = t.get(hn),
      s = t.get(ic),
      o = t.get(ec),
      a = t.get(yv),
      c = t.get(c1),
      l = t.get(Mi),
      u = Zr(a.tmpDir, `vcode-tm-log-${zn()}.txt`);
    await l.createFile(u);
    const h = c.createLogger(u, {
        name: "debug textmate"
      }),
      p = this._getOrCreateModel(i),
      g = b => {
        this._append(p, b + `
`), v(), h.info(b), h.flush();
      };
    if (await o.openWindow([{
      fileUri: u
    }], {
      forceNewWindow: !0
    }), !(await r.openEditor({
      resource: p.uri,
      options: {
        pinned: !0
      }
    }))) return;
    const v = () => {
      const b = s.listCodeEditors();
      for (const y of b) y.hasModel() && y.getModel().uri.toString() === JLr.resource.toString() && y.revealLine(y.getModel().getLineCount());
    };
    g("// Open the file you want to test to the side and watch here"), g(`// Output mirrored at ${u}`), n.startDebugMode(b => {
      this._append(p, b + `
`), v(), h.info(b), h.flush();
    }, () => {});
  }
};
CVm.resource = Ae.parse("inmemory:///tm-log.txt");
var muw = CVm;
Ye(muw), I(), I(), Ct(), we();
var TVm = class {
  constructor() {
    this._onCloseEmitter = new be(), this._onReloadEmitter = new be(), this._onTerminateEmitter = new be(), this._onAttachEmitter = new be();
  }
  call(e, t, n) {
    switch (t) {
      case "close":
        return Promise.resolve(this._onCloseEmitter.fire({
          sessionId: n[0]
        }));
      case "reload":
        return Promise.resolve(this._onReloadEmitter.fire({
          sessionId: n[0]
        }));
      case "terminate":
        return Promise.resolve(this._onTerminateEmitter.fire({
          sessionId: n[0]
        }));
      case "attach":
        return Promise.resolve(this._onAttachEmitter.fire({
          sessionId: n[0],
          port: n[1],
          subId: n[2]
        }));
    }
    throw new Error("Method not implemented.");
  }
  listen(e, t, n) {
    switch (t) {
      case "close":
        return this._onCloseEmitter.event;
      case "reload":
        return this._onReloadEmitter.event;
      case "terminate":
        return this._onTerminateEmitter.event;
      case "attach":
        return this._onAttachEmitter.event;
    }
    throw new Error("Method not implemented.");
  }
};
TVm.ChannelName = "extensionhostdebugservice";
var guw = class extends Ee {
  constructor(e) {
    super(), this.channel = e;
  }
  reload(e) {
    this.channel.call("reload", [e]);
  }
  get onReload() {
    return this.channel.listen("reload");
  }
  close(e) {
    this.channel.call("close", [e]);
  }
  get onClose() {
    return this.channel.listen("close");
  }
  attachSession(e, t, n) {
    this.channel.call("attach", [e, t, n]);
  }
  get onAttachSession() {
    return this.channel.listen("attach");
  }
  terminateSession(e, t) {
    this.channel.call("terminate", [e, t]);
  }
  get onTerminateSession() {
    return this.channel.listen("terminate");
  }
  openExtensionDevelopmentHostWindow(e, t) {
    return this.channel.call("openExtensionDevelopmentHostWindow", [e, t]);
  }
};
aO(iQn, TVm.ChannelName, {
  channelClientCtor: guw
}), I(), we(), ut(), ni(), I();
var fuw = class {
  constructor(e) {
    this.service = e;
  }
  listen(e, t) {
    throw new Error(`Event not found: ${t}`);
  }
  call(e, t, n) {
    switch (t) {
      case "promptImportantExtensionsInstallNotification":
        return this.service.promptImportantExtensionsInstallNotification(n[0]);
    }
    throw new Error(`Call not found: ${t}`);
  }
};
wm(), Mn(), pr(), W0(), ms(), Nc(), I(), Si(), we(), ut(), Uu(), ni(), jc(), nt(), Xa(), bp(), Vn(), Id(), mc(), Ul(), I(), Fo(), Si(), hi(), Qt(), ut(), Uu(), ni(), Lp(), wi(), dn(), ka(), jc(), Wi(), yu(), nt(), xu(), tr(), I();
var Dlt = 1,
  _an = 1;
function vuw(e, t) {
  const n = e?.startTime ?? 0,
    i = e?.endTime ?? n + (t.endTime - t.startTime) * 1e3,
    r = [{
      name: "process_name",
      cat: "__metadata",
      ph: "M",
      ts: 0,
      pid: Dlt,
      tid: 0,
      args: {
        name: "Renderer"
      }
    }, {
      name: "thread_name",
      cat: "__metadata",
      ph: "M",
      ts: 0,
      pid: Dlt,
      tid: _an,
      args: {
        name: "CrRendererMain"
      }
    }, {
      name: "TracingStartedInBrowser",
      cat: "disabled-by-default-devtools.timeline",
      ph: "I",
      s: "t",
      ts: n,
      pid: Dlt,
      tid: _an,
      args: {
        data: {
          frameTreeNodeId: 1,
          frames: [{
            frame: "extension-host",
            isInPrimaryMainFrame: !0,
            isOutermostMainFrame: !0,
            name: "Extension Host",
            processId: Dlt,
            url: "extension-host://profile"
          }],
          persistentIds: !0
        }
      }
    }];
  e && r.push({
    name: "CpuProfile",
    cat: "disabled-by-default-devtools.timeline",
    ph: "X",
    ts: e.startTime,
    dur: Math.max(e.endTime - e.startTime, 0),
    pid: Dlt,
    tid: _an,
    id: "0x1",
    args: {
      data: {
        cpuProfile: e
      }
    }
  });
  for (const s of t.samples) {
    const o = n + s.elapsed * 1e3;
    r.push({
      name: "UpdateCounters",
      cat: "disabled-by-default-devtools.timeline",
      ph: "I",
      s: "t",
      ts: o,
      pid: Dlt,
      tid: _an,
      args: {
        data: {
          documents: 0,
          jsEventListeners: 0,
          jsHeapSizeUsed: s.processHeapUsed ?? s.v8HeapUsed ?? 0,
          nodes: 0
        }
      }
    }), r.push({
      name: "V8 Heap",
      cat: "memory",
      ph: "C",
      ts: o,
      pid: Dlt,
      tid: _an,
      args: {
        usedSize: s.v8HeapUsed,
        totalSize: s.v8HeapTotal,
        embedderHeapUsedSize: s.v8EmbedderHeapUsed,
        backingStorageSize: s.v8BackingStorage
      }
    }), r.push({
      name: "Process Memory",
      cat: "memory",
      ph: "C",
      ts: o,
      pid: Dlt,
      tid: _an,
      args: {
        rss: s.processRss,
        heapTotal: s.processHeapTotal,
        heapUsed: s.processHeapUsed,
        external: s.processExternal,
        arrayBuffers: s.processArrayBuffers
      }
    });
  }
  return {
    traceEvents: r,
    metadata: {
      source: "extensionHostProfiler",
      dataOrigin: "TraceEvents",
      startTime: n,
      endTime: i,
      interval: t.interval,
      sampleCount: t.samples.length
    }
  };
}
Vn(), us(), Id(), $i(), jr(), mc(), Tu(), I(), Jt(), tg(), Ff(), NE(), zo(), br(), gn(), C6(), we(), hi(), ut(), mm(), ni(), Lp(), dn(), ka(), V_(), yu(), nt(), xu(), Em(), tr(), pr(), Vn(), oc(), us(), BA(), jr(), ES(), mc();
var Qti = class extends jx {
  constructor(e, t, n, i, r, s, o, a, c, l, u, h, p, g, f) {
    super(Qti.ID, e, t, c), this.contextKeyService = n, this._extensionsWorkbenchService = i, this._extensionService = r, this._notificationService = s, this._contextMenuService = o, this._instantiationService = a, this._labelService = l, this._environmentService = u, this._clipboardService = h, this._extensionFeaturesManagementService = p, this._hoverService = g, this._menuService = f, this._list = null, this._elements = null, this._updateSoon = this._register(new sc(() => this._updateExtensions(), 200)), this._register(this._extensionService.onDidChangeExtensionsStatus(() => this._updateSoon.schedule())), this._register(this._extensionFeaturesManagementService.onDidChangeAccessData(() => this._updateSoon.schedule())), this._updateExtensions();
  }
  async _updateExtensions() {
    this._elements = await this._resolveExtensions(), this._list?.splice(0, this._list.length, this._elements);
  }
  async _resolveExtensions() {
    await this._extensionService.whenInstalledExtensionsRegistered();
    const e = this._extensionService.extensions.filter(u => !!u.main || !!u.browser),
      t = new CN(),
      n = await this._extensionsWorkbenchService.queryLocal();
    for (const u of n) t.set(u.identifier.id, u);
    const i = this._extensionService.getExtensionsStatus(),
      r = new CN(),
      s = this._getProfileInfo();
    if (s) {
      let u = s.startTime;
      for (let h = 0, p = s.deltas.length; h < p; h++) {
        const g = s.ids[h],
          f = s.deltas[h];
        let v = r.get(g);
        v || (v = [], r.set(g, v)), v.push(u), u = u + f, v.push(u);
      }
    }
    let o = [];
    for (let u = 0, h = e.length; u < h; u++) {
      const p = e[u];
      let g = null;
      if (s) {
        const f = r.get(p.identifier) || [];
        let v = 0;
        for (let b = 0, y = f.length / 2; b < y; b++) {
          const w = f[2 * b],
            E = f[2 * b + 1];
          v += E - w;
        }
        g = {
          segments: f,
          totalTime: v
        };
      }
      o[u] = {
        originalIndex: u,
        description: p,
        marketplaceInfo: t.get(p.identifier),
        status: i[p.identifier.value],
        profileInfo: g || void 0,
        unresponsiveProfile: this._getUnresponsiveProfile(p.identifier)
      };
    }
    o = o.filter(u => u.status.activationStarted);
    const a = u => u.unresponsiveProfile === s,
      c = u => u.profileInfo?.totalTime ?? 0,
      l = u => (u.status.activationTimes?.codeLoadingTime ?? 0) + (u.status.activationTimes?.activateCallTime ?? 0);
    return o = o.sort((u, h) => a(u) || a(h) ? +a(h) - +a(u) : c(u) || c(h) ? c(h) - c(u) : l(u) || l(h) ? l(h) - l(u) : u.originalIndex - h.originalIndex), o;
  }
  createEditor(e) {
    e.classList.add("runtime-extensions-editor");
    const t = "runtimeExtensionElementTemplate",
      n = new class {
        getHeight(r) {
          return 70;
        }
        getTemplateId(r) {
          return t;
        }
      }(),
      i = {
        templateId: t,
        renderTemplate: r => {
          const s = Ze(r, ze(".extension")),
            o = Ze(s, ze(".icon-container")),
            a = Ze(o, ze("img.icon")),
            c = Ze(s, ze("div.desc")),
            l = Ze(c, ze(".header-container")),
            u = Ze(l, ze(".header")),
            h = Ze(u, ze("div.name")),
            p = Ze(u, ze("span.version")),
            g = Ze(c, ze("div.msg")),
            f = new pm(c);
          f.onDidRun(({
            error: E
          }) => E && this._notificationService.error(E));
          const v = Ze(s, ze(".time")),
            b = Ze(v, ze("div.activation-time")),
            y = Ze(v, ze("div.profile-time"));
          return {
            root: r,
            element: s,
            icon: a,
            name: h,
            version: p,
            actionbar: f,
            activationTime: b,
            profileTime: y,
            msgContainer: g,
            disposables: [f],
            elementDisposables: []
          };
        },
        renderElement: (r, s, o) => {
          o.elementDisposables = Oo(o.elementDisposables), o.root.classList.toggle("odd", s % 2 === 1), o.elementDisposables.push(Yt(o.icon, "error", () => o.icon.src = r.marketplaceInfo?.iconUrlFallback || EUn, {
            once: !0
          })), o.icon.src = r.marketplaceInfo?.iconUrl || EUn, o.icon.complete ? o.icon.style.visibility = "inherit" : (o.icon.style.visibility = "hidden", o.icon.onload = () => o.icon.style.visibility = "inherit"), o.name.textContent = (r.marketplaceInfo?.displayName || r.description.identifier.value).substr(0, 50), o.version.textContent = r.description.version;
          const a = r.status.activationTimes;
          if (a) {
            const p = a.codeLoadingTime + a.activateCallTime;
            o.activationTime.textContent = a.activationReason.startup ? `Startup Activation: ${p}ms` : `Activation: ${p}ms`;
          } else o.activationTime.textContent = "Activating...";
          o.actionbar.clear();
          const c = this._createSlowExtensionAction(r);
          if (c && o.actionbar.push(c, {
            icon: !1,
            label: !0
          }), iy(r.status.runtimeErrors)) {
            const p = this._createReportExtensionIssueAction(r);
            p && o.actionbar.push(p, {
              icon: !1,
              label: !0
            });
          }
          let l;
          if (a) {
            const p = a.activationReason.extensionId.value,
              g = a.activationReason.activationEvent;
            if (g === "*") l = k(6190, null, p);else if (/^workspaceContains:/.test(g)) {
              const f = g.substr(18);
              f.indexOf("*") >= 0 || f.indexOf("?") >= 0 ? l = k(6191, null, f, p) : l = k(6192, null, f, p);
            } else if (/^workspaceContainsTimeout:/.test(g)) {
              const f = g.substr(25);
              l = k(6193, null, f, p);
            } else if (g === "onStartupFinished") l = k(6194, null, p);else if (/^onLanguage:/.test(g)) {
              const f = g.substr(11);
              l = k(6195, null, f, p);
            } else l = k(6196, null, g, p);
          } else l = k(6197, null);
          if (o.elementDisposables.push(this._hoverService.setupManagedHover(dh("mouse"), o.activationTime, l)), Hd(o.msgContainer), this._getUnresponsiveProfile(r.description.identifier)) {
            const p = ze("span", void 0, ...bS(" $(alert) Unresponsive")),
              g = k(6198, null);
            o.elementDisposables.push(this._hoverService.setupManagedHover(dh("mouse"), p, g)), o.msgContainer.appendChild(p);
          }
          if (iy(r.status.runtimeErrors)) {
            const p = r.status.runtimeErrorsTotalCount,
              g = p > r.status.runtimeErrors.length,
              f = k(g ? 6199 : 6200, null, p),
              v = ze("span", void 0, ...bS(`$(bug) ${f}`));
            o.msgContainer.appendChild(v);
          }
          if (r.status.messages && r.status.messages.length > 0) {
            const p = ze("span", void 0, ...bS(`$(alert) ${r.status.messages[0].message}`));
            o.msgContainer.appendChild(p);
          }
          let u = null;
          if (r.status.runningLocation && r.status.runningLocation.equals(new msn(0))) u = "$(globe) web worker";else if (r.description.extensionLocation.scheme === ft.vscodeRemote) {
            const p = this._labelService.getHostLabel(ft.vscodeRemote, this._environmentService.remoteAuthority);
            p ? u = `$(remote) ${p}` : u = `$(remote) ${r.description.extensionLocation.authority}`;
          } else r.status.runningLocation && r.status.runningLocation.affinity > 0 && (u = r.status.runningLocation instanceof msn ? `$(globe) web worker ${r.status.runningLocation.affinity + 1}` : `$(server-process) local process ${r.status.runningLocation.affinity + 1}`);
          if (u) {
            const p = ze("span", void 0, ...bS(u));
            o.msgContainer.appendChild(p);
          }
          const h = yn.as(TL.ExtensionFeaturesRegistry).getExtensionFeatures();
          for (const p of h) {
            const g = this._extensionFeaturesManagementService.getAccessData(r.description.identifier, p.id);
            if (g) {
              const f = g?.current?.status;
              if (f && (o.msgContainer.appendChild(ze("span", void 0, `${p.label}: `)), o.msgContainer.appendChild(ze("span", void 0, ...bS(`$(${f.severity === _i.Error ? YSe.id : zN.id}) ${f.message}`)))), g?.accessTimes.length > 0) {
                const v = ze("span", void 0, `${k(6201, null, p.label, g.accessTimes.length)}${g.current ? k(6202, null, g.current.accessTimes.length) : ""}`);
                if (g.current) {
                  const b = k(6203, null, E5(g.current.lastAccessed, !0, !0));
                  o.elementDisposables.push(this._hoverService.setupManagedHover(dh("mouse"), v, b));
                }
                o.msgContainer.appendChild(v);
              }
            }
          }
          r.profileInfo ? o.profileTime.textContent = `Profile: ${(r.profileInfo.totalTime / 1e3).toFixed(2)}ms` : o.profileTime.textContent = "";
        },
        disposeTemplate: r => {
          r.disposables = Oo(r.disposables), r.elementDisposables = Oo(r.elementDisposables);
        }
      };
    this._list = this._register(this._instantiationService.createInstance(WV, "RuntimeExtensions", e, n, [i], {
      multipleSelectionSupport: !1,
      setRowLineHeight: !1,
      horizontalScrolling: !1,
      overrideStyles: {
        listBackground: Fh
      },
      accessibilityProvider: new class {
        getWidgetAriaLabel() {
          return k(6204, null);
        }
        getAriaLabel(r) {
          return r.description.name;
        }
      }()
    })), this._list.splice(0, this._list.length, this._elements || void 0), this._list.onContextMenu(r => {
      if (!r.element) return;
      const s = [];
      s.push(new dr("runtimeExtensionsEditor.action.copyId", k(6205, null, r.element.description.identifier.value), void 0, !0, () => {
        this._clipboardService.writeText(r.element.description.identifier.value);
      }));
      const o = this._createReportExtensionIssueAction(r.element);
      o && s.push(o), s.push(new Jc()), r.element.marketplaceInfo && (s.push(new dr("runtimeExtensionsEditor.action.disableWorkspace", k(6206, null), void 0, !0, () => this._extensionsWorkbenchService.setEnablement(r.element.marketplaceInfo, 10))), s.push(new dr("runtimeExtensionsEditor.action.disable", k(6207, null), void 0, !0, () => this._extensionsWorkbenchService.setEnablement(r.element.marketplaceInfo, 9)))), s.push(new Jc());
      const a = this._menuService.getMenuActions(Le.ExtensionEditorContextMenu, this.contextKeyService);
      s.push(...Pue(a).secondary), this._contextMenuService.showContextMenu({
        getAnchor: () => r.anchor,
        getActions: () => s
      });
    });
  }
  layout(e) {
    this._list?.layout(e.height);
  }
};
Qti.ID = "workbench.editor.runtimeExtensions", Qti = re([C(1, Gr), C(2, Tn), C(3, mh), C(4, Ua), C(5, pi), C(6, Jo), C(7, wt), C(8, _n), C(9, pc), C(10, nr), C(11, Fu), C(12, _Ie), C(13, _a), C(14, hu)], Qti), I(), Ui(), Qt();
var EVm = "workbench.extensions.profileSavePath";
function _uw(e, t, n) {
  const i = t.get(EVm, -1);
  return i ? Zr(Ae.file(i), e) : Zr(n, "Downloads", e);
}
function buw(e, t) {
  t.store(EVm, fl(e).fsPath, -1, 1);
}
I(), ut(), zo(), Qt(), xo(), wi(), lo();
var BDt = class extends dr {
  constructor(e, t, n) {
    super(BDt._id, BDt._label, "extension-action report-issue"), this.extension = e, this.commandService = t, this.openerService = n, this.enabled = e.isBuiltin || !!e.repository && !!e.repository.url;
  }
  async run() {
    const e = this.extension.bugs?.url,
      t = this.extension.repository?.url;
    if (!this.extension.isBuiltin && (e || t)) {
      await this.openerService.open(Ae.parse(e || t));
      return;
    }
    await this.commandService.executeCommand(A_n);
  }
};
BDt._id = "workbench.extensions.action.reportExtensionIssue", BDt._label = k(6845, null), BDt = re([C(1, Wn), C(2, zs)], BDt), I(), Xa(), zo(), Qt(), nt(), ut(), Lr(), Ui(), jc(), lo(), Wi(), Fo();
var IVm = class {
    static fromExtension(e) {
      let t;
      if (e.bugs && typeof e.bugs.url == "string") {
        const n = Ae.parse(e.bugs.url),
          i = /\/([^/]+)\/([^/]+)\/issues\/?$/.exec(e.bugs.url);
        i && (t = {
          base: n.with({
            path: null,
            fragment: null,
            query: null
          }).toString(!0),
          owner: i[1],
          repo: i[2]
        });
      }
      if (!t && e.repository && typeof e.repository.url == "string") {
        const n = Ae.parse(e.repository.url),
          i = /\/([^/]+)\/([^/]+)(\.git)?$/.exec(e.repository.url);
        i && (t = {
          base: n.with({
            path: null,
            fragment: null,
            query: null
          }).toString(!0),
          owner: i[1],
          repo: i[2]
        });
      }
      return t && t.base.indexOf("github") === -1 && (t = void 0), t;
    }
  },
  x9a = class extends dr {
    constructor(e, t, n) {
      super("report.slow", k(6904, null), "extension-action report-issue"), this.extension = e, this.profile = t, this._instantiationService = n, this.enabled = !!IVm.fromExtension(e);
    }
    async run() {
      const e = await this._instantiationService.invokeFunction(yuw, this.extension, this.profile);
      e && (await e.run());
    }
  };
x9a = re([C(2, wt)], x9a);
async function yuw(e, t, n) {
  const i = IVm.fromExtension(t);
  if (!i) return;
  const r = e.get(Gae),
    s = e.get(wt),
    o = `https://api.github.com/search/issues?q=is:issue+state:open+in:title+repo:${i.owner}/${i.repo}+%22Extension+causes+high+cpu+load%22`;
  let a;
  try {
    a = await r.request({
      url: o
    }, ur.None);
  } catch {
    return;
  }
  const c = await T_r(a);
  if (!c) return;
  const l = JSON.parse(c);
  if (!(!l || typeof l.total_count != "number")) return l.total_count === 0 ? s.createInstance(A9a, t, i, n) : s.createInstance(R9a, t, i, n);
}