var amu = class {
  constructor(t, e, n, i, r, s, o, a, l, c, u) {
    this._workspaceContextService = t, this._editorService = e, this._cursorAuthenticationService = n, this._telemetryService = i, this.nativeHostService = r, this.productService = s, this._aiService = o, this._fileService = a, this._workbenchEnvironmentService = l, this._userDataProfilesService = c, this._agentHostModuleService = u;
  }
  reportFeedback(t) {
    return Promise.resolve();
  }
  async reportBug(t) {
    const e = tqx(this._agentHostModuleService),
      n = await this.nativeHostService.getOSProperties(),
      i = t.logs ?? (t.includeApplicationLogs === !0 ? await this.getApplicationLogsForBugReport() : []);
    this._telemetryService.publicLogCapture("submitted.feedback");
    const r = await this._aiService.aiClient();
    let s;
    for (let o = 0; o < 3; o++) {
      try {
        await r.reportBug({
          bug: t.bug ?? "nothing",
          bugType: t.priority,
          contactEmail: t.contactEmail ?? "",
          context: {
            screenshots: t.screenshots ?? [],
            binaryScreenshots: t.binaryScreenshots ?? [],
            currentFile: this._cursorAuthenticationService.privacyMode() ? void 0 : await this.getCurrentFileInfoSyncWithoutNotebooks(),
            conversation: [],
            logs: i,
            debugInfo: void 0,
            cursorVersion: this.productService.version,
            os: `${n.type} ${n.arch} ${n.release}${_ei ? " snap" : ""}`,
            connectionErrorRaw: t.connectionErrorRaw ?? "",
            failingRequstId: t.failingRequestID ?? "",
            protoUrl: t.protoURL ?? "",
            connectErrorCode: t.connectErrorCode,
            errorDetailCode: t.errorDetailCode,
            errorDetailTitle: t.errorDetailTitle,
            errorDetailDetail: t.errorDetailDetail,
            agentHostModule: e
          }
        });
        return;
      } catch (a) {
        s = a, console.error("[AIFeedbackService] error reporting bug", {
          error: a,
          bug: t
        });
      }
      o < 2 && (await new Promise(a => setTimeout(a, 2e3)));
    }
    throw s;
  }
  async getApplicationLogsForBugReport() {
    const t = this._workbenchEnvironmentService.logsHome.with({
        scheme: this._workbenchEnvironmentService.logFile.scheme
      }),
      e = Dc(t),
      n = await this.getRecentLogSessionRoots(e, t),
      i = [],
      r = {
        value: 0
      };
    await this.collectCursorAgentWorkerLogs(i, r);
    for (const s of n) {
      if (r.value >= TLt) break;
      await this.collectLogFilesFromDirectory({
        logsRoot: e,
        directory: s,
        files: i,
        totalBytes: r
      });
    }
    return i;
  }
  async getRecentLogSessionRoots(t, e) {
    const n = [e];
    try {
      const r = ((await this._fileService.resolve(t, {
        resolveMetadata: !0
      })).children ?? []).filter(s => s.isDirectory && !Xc(s.resource, e) && /^\d{8}T\d{6}$/.test(s.name)).sort(cro).slice(0, XGx - 1).map(s => s.resource);
      n.push(...r);
    } catch {}
    return n;
  }
  async collectLogFilesFromDirectory(t) {
    let e;
    try {
      e = await this._fileService.resolve(t.directory, {
        resolveMetadata: !0
      });
    } catch {
      return;
    }
    const n = e.children ?? [],
      i = n.filter(s => s.isFile && !s.isDirectory).sort(cro),
      r = n.filter(s => s.isDirectory).sort(cro);
    for (const s of i) {
      if (t.totalBytes.value >= TLt) return;
      const o = hD(t.logsRoot, s.resource) ?? s.name;
      await this.appendLogFileWithinBudget({
        resource: s.resource,
        size: s.size,
        relativeLogPath: `logs/${o}`,
        files: t.files,
        totalBytes: t.totalBytes
      });
    }
    for (const s of r) {
      if (t.totalBytes.value >= TLt) return;
      await this.collectLogFilesFromDirectory({
        ...t,
        directory: s.resource
      });
    }
  }
  getCursorAgentWorkerGlobalStorageHome() {
    return this._userDataProfilesService.defaultProfile.globalStorageHome;
  }
  async collectCursorAgentWorkerLogs(t, e) {
    if (e.value >= TLt) return;
    const n = js(this.getCursorAgentWorkerGlobalStorageHome(), ZGx);
    let i;
    try {
      i = await this._fileService.resolve(n, {
        resolveMetadata: !0
      });
    } catch {
      return;
    }
    const r = (i.children ?? []).filter(s => s.isFile && !s.isDirectory && s.name.endsWith(".log")).sort(cro);
    for (const s of r) {
      if (e.value >= TLt) return;
      await this.appendLogFileWithinBudget({
        resource: s.resource,
        size: s.size,
        relativeLogPath: `${JGx}/${s.name}`,
        files: t,
        totalBytes: e,
        allowTail: !0,
        sanitizeContents: !0
      });
    }
  }
  async appendLogFileWithinBudget(t) {
    const {
      resource: e,
      size: n,
      relativeLogPath: i,
      files: r,
      totalBytes: s,
      allowTail: o,
      sanitizeContents: a
    } = t;
    if (s.value >= TLt) return;
    const l = TLt - s.value,
      c = Math.min(QGx, l);
    if (c <= 0) return;
    let u = n;
    if (o === !0) try {
      const h = await this._fileService.resolve(e, {
        resolveMetadata: !0
      });
      h.isDirectory || (u = h.size);
    } catch {}
    const d = u !== void 0 && u > c;
    if (!(d && o !== !0)) try {
      let h;
      if (d) {
        const g = Math.max(0, u - c),
          _ = await this._fileService.readFileStream(e, {
            position: g,
            length: c
          });
        h = await aW(_.value), h.byteLength > c && (h = h.slice(h.byteLength - c));
      } else h = (await this._fileService.readFile(e, {
        limits: {
          size: c
        }
      })).value;
      if (s.value + h.byteLength > TLt) return;
      let p = h.toString();
      a === !0 && (p = eqx(p));
      const f = d ? `[cursor bug report: truncated to last ${h.byteLength} bytes]
${p}` : p;
      r.push(new czo({
        relativePathToCursorFolder: i,
        contents: f
      })), s.value += h.byteLength;
    } catch {}
  }
  getWorkspaceRootPath() {
    const t = this._workspaceContextService.getWorkspace().folders;
    return t.length > 0 ? t[0].uri.path : "";
  }
  asRelativePath(t, e) {
    let n = this._workspaceContextService.getWorkspaceFolder(t);
    if (!n) {
      const s = this._workspaceContextService.getWorkspace().folders.at(0);
      s && t.scheme !== s.uri.scheme && t.path.startsWith(Cd.sep) && (n = this._workspaceContextService.getWorkspaceFolder(s.uri.with({
        path: t.path
      })));
    }
    if (!n) return t.fsPath;
    typeof e > "u" && (e = this._workspaceContextService.getWorkspace().folders.length > 1);
    let i = hD(n.uri, t);
    return e && n.name && (i = `${n.name}/${i}`), i ?? t.fsPath;
  }
  async getCurrentFileInfoSyncWithoutNotebooks() {
    const t = this._editorService.activeEditorPane;
    let e = $m.getOriginalUri(t?.input),
      n = "",
      i,
      r;
    const s = t?.getControl();
    i = s?.getPosition() ?? new rr(1, 1), r = s?.getSelection() ?? new zt(i.lineNumber, i.column, i.lineNumber, i.column);
    const o = s?.getModel();
    n = o?.getValue() ?? "";
    let a = o?.getLanguageIdAtPosition(i.lineNumber, i.column) ?? "";
    return new nI({
      relativeWorkspacePath: e ? this.asRelativePath(e) : "",
      contents: n,
      cursorPosition: new pW({
        line: vg(i.lineNumber - 1),
        column: vg(i.column - 1)
      }),
      selection: new Pte({
        startPosition: new pW({
          line: vg(r.startLineNumber - 1),
          column: vg(r.startColumn - 1)
        }),
        endPosition: new pW({
          line: vg(r.endLineNumber - 1),
          column: vg(r.endColumn - 1)
        })
      }),
      languageId: a
    });
  }
};
amu = Ae([F(0, kr), F(1, mr), F(2, ts), F(3, Ov), F(4, Ah), F(5, _c), F(6, Ql), F(7, Vr), F(8, cs), F(9, dP), F(10, VFe)], amu), Cn(omu, amu, 1);
var lmu = class Lgy extends ln {
  constructor() {
    super({
      id: Lgy.ID,
      title: {
        value: "Share Feedback",
        original: "Share Feedback"
      },
      f1: !1
    });
  }
  run(e, n) {
    e.get(omu).reportFeedback(n);
  }
};
lmu.ID = "aiFeedback.action.reportFeedback", lmu.LABEL = "Give use feedback, and report issues";
var nqx = lmu;
Ht(nqx);
var $sy = class wbu extends ln {
  constructor() {
    super({
      id: Mni,
      title: {
        value: wbu.LABEL,
        original: wbu.LABEL
      },
      f1: !1
    });
  }
  run(e, n) {
    return e.get(omu).reportBug(n);
  }
};
$sy.LABEL = "Report Bug";
var iqx = $sy;
Ht(iqx), E(), Wm(), ss(), E(), gu(), Yi(), Rr(), Lt(), fs();
var dft = class extends rl {
  constructor(t, e, n, i) {
    super(t, e), this.environmentService = n, this.nativeHostService = i;
  }
  run() {
    return this.nativeHostService.showItemInFolder(js(this.environmentService.logsHome, "main.log").with({
      scheme: Mt.file
    }).fsPath);
  }
};
dft.ID = "workbench.action.openLogsFolder", dft.TITLE = xt(7554, "Open Logs Folder"), dft = Ae([F(2, wb), F(3, Ah)], dft);
var hft = class extends rl {
  constructor(t, e, n, i, r) {
    super(t, e), this.environmentSerice = n, this.fileService = i, this.nativeHostService = r;
  }
  async run() {
    const t = await this.fileService.resolve(this.environmentSerice.extHostLogsPath);
    if (t.children && t.children[0]) return this.nativeHostService.showItemInFolder(t.children[0].resource.with({
      scheme: Mt.file
    }).fsPath);
  }
};
hft.ID = "workbench.action.openExtensionLogsFolder", hft.TITLE = xt(7555, "Open Extension Logs Folder"), hft = Ae([F(2, wb), F(3, Vr), F(4, Ah)], hft), kt(), Ht(class extends ln {
  constructor() {
    super({
      id: dft.ID,
      title: dft.TITLE,
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    return t.get(_n).createInstance(dft, dft.ID, dft.TITLE.value).run();
  }
}), Ht(class extends ln {
  constructor() {
    super({
      id: hft.ID,
      title: hft.TITLE,
      category: Zi.Developer,
      f1: !0
    });
  }
  run(t) {
    return t.get(_n).createInstance(hft, hft.ID, hft.TITLE.value).run();
  }
}), E(), E(), ss(), ba(), qn(), R_(), ds(), mI(), Ja();
var cmu = class $oo extends ln {
  constructor() {
    super({
      id: $oo.ID,
      title: {
        value: $oo.LABEL,
        original: $oo.LABEL
      },
      f1: !1
    });
  }
  async run(e, n) {
    const i = e.get(sr),
      r = e.get(ia);
    r.isWindowInWindowShown = w$e.parentWindowId !== void 0;
    const s = al();
    n.forceZoomLevel !== void 0 && Ave(s) !== n.forceZoomLevel && i.executeCommand("workbench.action.setZoomLevel", n.forceZoomLevel), i.executeCommand(cio);
  }
};
cmu.ID = HTd, cmu.LABEL = "Window in Window Did Show";
var rqx = cmu;
Ht(rqx);
var umu = class Hoo extends ln {
  constructor() {
    super({
      id: Hoo.ID,
      title: {
        value: Hoo.LABEL,
        original: Hoo.LABEL
      },
      f1: !1
    });
  }
  async run(e, n) {
    const i = e.get(ia);
    i.isWindowInWindowShown = !1;
  }
};
umu.ID = WTd, umu.LABEL = "Window in Window Did Hide";
var sqx = umu;
Ht(sqx);
var dmu = class Woo extends ln {
  constructor() {
    super({
      id: Woo.ID,
      title: {
        value: Woo.LABEL,
        original: Woo.LABEL
      },
      f1: !1
    });
  }
  async run(e, n) {
    const i = e.get(sr);
    if (!e.get(XS).bcIdForThisWindow()) return;
    const s = al(),
      o = Ave(s);
    n.forceZoomLevel !== void 0 && o !== n.forceZoomLevel && i.executeCommand("workbench.action.setZoomLevel", n.forceZoomLevel);
  }
};
dmu.ID = i4o, dmu.LABEL = "Window in Window Set Zoom Level";
var oqx = dmu;
Ht(oqx), E(), Ve(), sa(), ao(), mp(), mI();
var hmu = class extends at {
  constructor(t, e) {
    super(), this.backgroundComposerService = e, v2(t.remoteAuthority) && this.backgroundComposerService.pingBackgroundComposerShownForever();
  }
};
hmu = Ae([F(0, cs), F(1, XS)], hmu), Wo("workbench.contrib.windowInWindowReloadManager", hmu, Ho.AfterRestored), E(), Lt(), To(), sa(), Ri(), By(), Gs(), rb(), er(), F$(), E(), Lt();
var pmu = {
  showLanguagePackExtensions: D(7538, null),
  searchMarketplace: D(7539, null),
  installAndRestartMessage: D(7540, null),
  installAndRestart: D(7541, null)
};
fo(), au(), E(), Ve(), Lt(), ss(), US(), To(), E(), Lt(), Gu(), fo(), Ve(), ss(), F$();
var Hsy = class Ogy extends ln {
  constructor() {
    super({
      id: Ogy.ID,
      title: xt(7532, "Configure Display Language"),
      menu: {
        id: Nt.CommandPalette
      },
      metadata: {
        description: xt(7533, "Changes the locale of VS Code based on installed language packs. Common languages include French, Chinese, Spanish, Japanese, German, Korean, and more.")
      }
    });
  }
  async run(e) {
    const n = e.get(izi),
      i = e.get(Pl),
      r = e.get(FVi),
      s = e.get(O$),
      o = await n.getInstalledLanguages(),
      a = new Pt(),
      l = a.add(i.createQuickPick({
        useSeparators: !0
      }));
    if (l.matchOnDescription = !0, l.placeholder = D(7528, null), o?.length) {
      const d = [{
        type: "separator",
        label: D(7529, null)
      }];
      l.items = d.concat(this.withMoreInfoButton(o));
    }
    const c = new Al();
    a.add(l.onDispose(() => {
      c.cancel(), a.dispose();
    }));
    const u = new Set(o?.map(d => d.id) ?? []);
    n.getAvailableLanguages().then(d => {
      const h = d.filter(p => p.id && !u.has(p.id));
      h.length && (l.items = [...l.items, {
        type: "separator",
        label: D(7530, null)
      }, ...this.withMoreInfoButton(h)]), l.busy = !1;
    }), a.add(l.onDidAccept(async () => {
      const d = l.activeItems[0];
      d && (l.hide(), await r.setLocale(d));
    })), a.add(l.onDidTriggerItemButton(async d => {
      l.hide(), d.item.extensionId && (await s.open(d.item.extensionId));
    })), l.show(), l.busy = !0;
  }
  withMoreInfoButton(e) {
    for (const n of e) n.extensionId && (n.buttons = [{
      tooltip: D(7531, null),
      iconClass: "codicon-info"
    }]);
    return e;
  }
};
Hsy.ID = "workbench.action.configureLocale";
var aqx = Hsy,
  mmu = class Cbu extends ln {
    constructor() {
      super({
        id: Cbu.ID,
        title: Cbu.LABEL,
        menu: {
          id: Nt.CommandPalette
        }
      });
    }
    async run(e) {
      await e.get(FVi).clearLocalePreference();
    }
  };
mmu.ID = "workbench.action.clearLocalePreference", mmu.LABEL = xt(7534, "Clear Display Language Preference");
var lqx = mmu;
d5();
var cqx = class extends at {
    constructor() {
      super(), Ht(aqx), Ht(lqx), vI.registerExtensionPoint({
        extensionPoint: "localizations",
        defaultExtensionKind: ["ui", "workspace"],
        jsonSchema: {
          description: D(7516, null),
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
                description: D(7517, null),
                type: "string"
              },
              languageName: {
                description: D(7518, null),
                type: "string"
              },
              localizedLanguageName: {
                description: D(7519, null),
                type: "string"
              },
              translations: {
                description: D(7520, null),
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
                      description: D(7521, null),
                      pattern: "^((vscode)|([a-z0-9A-Z][a-z0-9A-Z-]*)\\.([a-z0-9A-Z][a-z0-9A-Z-]*))$",
                      patternErrorMessage: D(7522, null)
                    },
                    path: {
                      type: "string",
                      description: D(7523, null)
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
  uqx = class extends at {
    constructor() {
      super(...arguments), this.type = "table";
    }
    shouldRender(t) {
      return !!t.contributes?.localizations;
    }
    render(t) {
      const e = t.contributes?.localizations || [];
      if (!e.length) return {
        data: {
          headers: [],
          rows: []
        },
        dispose: () => {}
      };
      const n = [D(7524, null), D(7525, null), D(7526, null)],
        i = e.sort((r, s) => r.languageId.localeCompare(s.languageId)).map(r => [r.languageId, r.languageName ?? "", r.localizedLanguageName ?? ""]);
      return {
        data: {
          headers: n,
          rows: i
        },
        dispose: () => {}
      };
    }
  };
Ui.as(wK.ExtensionFeaturesRegistry).registerExtensionFeature({
  id: "localizations",
  label: D(7527, null),
  access: {
    canToggle: !1
  },
  renderer: new qp(uqx)
});
var QWn = class extends cqx {
  constructor(t, e, n, i, r, s, o) {
    super(), this.notificationService = t, this.localeService = e, this.productService = n, this.storageService = i, this.extensionManagementService = r, this.galleryService = s, this.extensionsWorkbenchService = o, this.checkAndInstall(), this._register(this.extensionManagementService.onDidInstallExtensions(a => this.onDidInstallExtensions(a))), this._register(this.extensionManagementService.onDidUninstallExtension(a => this.onDidUninstallExtension(a)));
  }
  async onDidInstallExtensions(t) {
    for (const e of t) e.operation === 2 && e.local && (await this.onDidInstallExtension(e.local, !!e.context?.extensionsSync));
  }
  async onDidInstallExtension(t, e) {
    const n = t.manifest.contributes?.localizations?.[0];
    if (!n || oM === n.languageId) return;
    const {
      languageId: i,
      languageName: r
    } = n;
    this.notificationService.prompt(Wa.Info, D(7535, null, this.productService.nameLong, r || i), [{
      label: D(7536, null),
      run: async () => {
        await this.localeService.setLocale({
          id: i,
          label: r ?? i,
          extensionId: t.identifier.id
        }, !0);
      }
    }], {
      sticky: !0,
      neverShowAgain: {
        id: "langugage.update.donotask",
        isSecondary: !0,
        scope: Vte.APPLICATION
      }
    });
  }
  async onDidUninstallExtension(t) {
    (await this.isLocaleInstalled(oM)) || this.localeService.setLocale({
      id: "en",
      label: "English"
    });
  }
  async checkAndInstall() {
    const t = oM;
    let e = mMo ?? "";
    const n = JSON.parse(this.storageService.get(QWn.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY, -1, "[]"));
    if (!this.galleryService.isEnabled() || !t || !e || Eke.isDefaultVariant() || e.startsWith(t) || n.includes(e) || (await this.isLocaleInstalled(e))) return;
    const r = e;
    let s = await this.galleryService.query({
      text: `tag:lp-${e}`
    }, Qs.None);
    if (s.total === 0 && (e = e.split("-")[0], s = await this.galleryService.query({
      text: `tag:lp-${e}`
    }, Qs.None), s.total === 0)) return;
    const o = s.total === 1 ? s.firstPage[0] : s.firstPage.find(k => k.publisher === "MS-CEINTL" && k.name.startsWith("vscode-language-pack")),
      a = o ?? s.firstPage[0];
    if (!a.assets.manifest) return;
    const [l, c] = await Promise.all([this.galleryService.getManifest(a, Qs.None), this.galleryService.getCoreTranslation(a, e)]),
      u = l?.contributes?.localizations?.find(k => e.startsWith(k.languageId.toLowerCase())),
      d = u && u.languageName || e,
      h = u && (u.localizedLanguageName || u.languageName) || e,
      p = c?.contents?.["vs/workbench/contrib/localization/electron-sandbox/minimalTranslations"] ?? {},
      f = o ? "installAndRestartMessage" : "showLanguagePackExtensions",
      g = !p[f],
      _ = {};
    Object.keys(pmu).forEach(k => {
      !p[k] || g ? _[k] = pmu[k].replace("{0}", () => d) : _[k] = `${p[k].replace("{0}", () => h)} (${pmu[k].replace("{0}", () => d)})`;
    });
    const b = {
        label: _.searchMarketplace,
        run: async () => {
          await this.extensionsWorkbenchService.openSearch(`tag:lp-${e}`);
        }
      },
      y = {
        label: _.installAndRestart,
        run: async () => {
          await this.localeService.setLocale({
            id: e,
            label: d,
            extensionId: o?.identifier.id,
            galleryExtension: o
          }, !0);
        }
      },
      S = _[f];
    this.notificationService.prompt(Wa.Info, S, [o ? y : b, {
      label: D(7537, null),
      isSecondary: !0,
      run: () => {
        n.push(r), this.storageService.store(QWn.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY, JSON.stringify(n), -1, 0);
      }
    }]);
  }
  async isLocaleInstalled(t) {
    return (await this.extensionManagementService.getInstalled()).some(n => !!n.manifest.contributes?.localizations?.length && n.manifest.contributes.localizations.some(i => t.startsWith(i.languageId.toLowerCase())));
  }
};
QWn.LANGUAGEPACK_SUGGESTION_IGNORE_STORAGE_KEY = "extensionsAssistant/languagePackSuggestionIgnore", QWn = Ae([F(0, $r), F(1, FVi), F(2, _c), F(3, yi), F(4, hL), F(5, $D), F(6, O$)], QWn);
var dqx = Ui.as(gf.Workbench);
dqx.registerWorkbenchContribution(QWn, 4), E(), Lt(), wr(), Ri(), Yi(), NT(), hf(), Oa(), sDe(), $o(), E(), Xn(), Yi();
function Wsy(t, e, n) {
  if (t.length) eQy(t.map(i => async () => {
    (i.scheme === Mt.file || i.scheme === Mt.vscodeUserData) && e.showItemInFolder(i.with({
      scheme: Mt.file
    }).fsPath);
  }));else if (n.getWorkspace().folders.length) {
    const i = n.getWorkspace().folders[0].uri;
    i.scheme === Mt.file && e.showItemInFolder(i.fsPath);
  }
}
ss(), ug(), cd(), Vi(), g2(), Nd();
var uro = "revealFileInOS",
  fmu = La ? xt(7344, "Reveal in File Explorer") : vr ? xt(7345, "Reveal in Finder") : xt(7346, "Open Containing Folder"),
  dro = ft.or(Ih.Scheme.isEqualTo(Mt.file), Ih.Scheme.isEqualTo(Mt.vscodeUserData));
Ga.registerCommandAndKeybindingRule({
  id: uro,
  weight: 200,
  when: ui.focus.toNegated(),
  primary: dt.CtrlCmd | dt.Alt | Xe.KeyR,
  win: {
    primary: dt.Shift | dt.Alt | Xe.KeyR
  },
  handler: (t, e) => {
    const n = iut(e, t.get(pp), t.get(mr), t.get(wa), t.get(xR));
    Wsy(n, t.get(Ah), t.get(kr));
  }
});
var hqx = "workbench.action.files.revealActiveFileInWindows";
Ga.registerCommandAndKeybindingRule({
  weight: 200,
  when: void 0,
  primary: Xl(wf, Xe.KeyR),
  mac: {
    primary: Xl(ag, Xe.KeyR)
  },
  id: hqx,
  handler: t => {
    const n = t.get(mr).activeEditor,
      i = $m.getOriginalUri(n, {
        filterByScheme: Mt.file,
        supportSideBySide: Mm.PRIMARY
      });
    Wsy(i ? [i] : [], t.get(Ah), t.get(kr));
  }
}), wQs(uro, fmu.value, dro, "2_files", !1, 0);
var Gsy = {
  id: uro,
  title: fmu.value
};
Gi.appendMenuItem(Nt.OpenEditorsContext, {
  group: "navigation",
  order: 20,
  command: Gsy,
  when: dro
}), Gi.appendMenuItem(Nt.OpenEditorsContextShare, {
  title: D(7343, null),
  submenu: Nt.MenubarShare,
  group: "share",
  order: 3
}), Gi.appendMenuItem(Nt.ExplorerContext, {
  group: "navigation",
  order: 20,
  command: Gsy,
  when: dro
});
var pqx = xt(7347, "File");
hIe({
  id: uro,
  title: fmu,
  category: pqx
}, dro), E(), Ve(), E();
var qsy = "cursor_shared_session_file_watcher",
  mqx = "cursor.sharedSessionFileWatcher.enabled";
Xi(), er(), sa(), bs();
var mtr = class extends at {
  constructor(t, e, n) {
    super(), this.experimentService = t, this.storageService = e, this.logService = n, this.scheduleSync("initial"), this._register(this.experimentService.onDidChangeGates(i => {
      (!i.changedGates || i.changedGates.has(qsy)) && this.scheduleSync("gate-change");
    }));
  }
  scheduleSync(t) {
    this.pendingSync = (this.pendingSync ?? Promise.resolve()).then(() => this.sync(t)).catch(e => this.logService.warn("[SharedSessionFileWatcherGateMirror] Sync failed", e));
  }
  async sync(t) {
    const e = this.experimentService.checkFeatureGate(qsy, {
      disableExposureLog: !0
    });
    this.storageService.store(mqx, e, -1, 1), this.logService.info(`[SharedSessionFileWatcherGateMirror] Mirrored gate (reason=${t}, enabled=${e})`);
    try {
      await this.storageService.flush();
    } catch (n) {
      this.logService.warn("[SharedSessionFileWatcherGateMirror] Failed to flush storage", n);
    }
  }
};
mtr.ID = "workbench.contrib.sharedSessionFileWatcherGateMirror", mtr = Ae([F(0, Pr), F(1, yi), F(2, Ni)], mtr), Wo(mtr.ID, mtr, Ho.Eventually), E(), E(), Ve(), bQo(), To(), sa();
var gmu = class extends at {
  constructor(t) {
    super(), this._register(t.onDidChangeDisplay(() => {
      C1t.clearAllFontInfos();
    }));
  }
};
if (gmu = Ae([F(0, Ah)], gmu), Ui.as(gf.Workbench).registerWorkbenchContribution(gmu, 4), E(), NT(), Ri(), Oa(), qn(), vr) {
  let t = function (e) {
    return () => {
      al().document.execCommand(e);
    };
  };
  fqx = t, Ga.registerCommandAndKeybindingRule({
    id: "execCut",
    primary: dt.CtrlCmd | Xe.KeyX,
    handler: t("cut"),
    weight: 0,
    when: void 0
  }), Ga.registerCommandAndKeybindingRule({
    id: "execCopy",
    primary: dt.CtrlCmd | Xe.KeyC,
    handler: t("copy"),
    weight: 0,
    when: void 0
  }), Ga.registerCommandAndKeybindingRule({
    id: "execPaste",
    primary: dt.CtrlCmd | Xe.KeyV,
    handler: t("paste"),
    weight: 0,
    when: void 0
  });
}
var fqx;
E(), Lt(), Xn(), Ve(), Ri(), Fd(), Js(), M_(), sa(), ur(), hf(), Ns(), qt(), qn();
var ftr = class extends at {
  constructor(t, e) {
    if (super(), n_) {
      let n = t.getOption(112);
      this._register(t.onDidChangeConfiguration(r => {
        r.hasChanged(112) && (n = t.getOption(112));
      }));
      const i = this._register(new Wu(() => {
        if (!t.hasModel()) return;
        const r = t.getModel();
        let s = t.getSelections();
        s = s.slice(0), s.sort(zt.compareRangesUsingStarts);
        let o = 0;
        for (const c of s) {
          if (c.isEmpty()) return;
          o += r.getValueLengthInRange(c);
        }
        if (o > ftr.SELECTION_LENGTH_LIMIT) return;
        const a = [];
        for (const c of s) a.push(r.getValueInRange(c, 0));
        const l = a.join(r.getEOL());
        e.writeText(l, "selection");
      }, 100));
      this._register(t.onDidChangeCursorSelection(r => {
        n && r.source !== "restoreState" && i.schedule();
      }));
    }
  }
  dispose() {
    super.dispose();
  }
};
ftr.SELECTION_LENGTH_LIMIT = 65536, ftr = Ae([F(1, Wf)], ftr);
var gtr = class extends at {
  constructor(t) {
    super(), this._register(sn.runAndSubscribe(kW, ({
      window: e,
      disposables: n
    }) => {
      n.add(si(e.document, "mouseup", i => {
        i.button === 1 && (t.getValue("editor").selectionClipboard || i.preventDefault());
      }));
    }, {
      window: Ut,
      disposables: this._store
    }));
  }
};
gtr.ID = "workbench.contrib.linuxSelectionClipboardPastePreventer", gtr = Ae([F(0, fi)], gtr);
var gqx = class extends xu {
  constructor() {
    super({
      id: "editor.action.selectionClipboardPaste",
      label: xt(5080, "Paste Selection Clipboard"),
      precondition: ui.writable
    });
  }
  async run(t, e, n) {
    const r = await t.get(Wf).readText("selection");
    e.trigger("keyboard", "paste", {
      text: r,
      pasteOnNewLine: !1,
      multicursorText: null
    });
  }
};
nv(S6b, ftr, 0), n_ && (Wo(gtr.ID, gtr, Ho.BlockRestore), Il(gqx)), E(), To(), sa(), lf(), Ve();
var vmu = class extends at {
  constructor(t, e) {
    super(), this._register(e.onDidResumeOS(() => {
      t.listCodeEditors().forEach(n => n.render(!0));
    }));
  }
};
vmu = Ae([F(0, Xu), F(1, Ah)], vmu), Ui.as(gf.Workbench).registerWorkbenchContribution(vmu, 4), E(), Lt(), Js(), ss(), Wm(), h2s(), Ep(), $o(), Sn(), ta(), lf(), Sz(), bd(), Xi(), Rr(), fs();
var zsy = class Goo extends ln {
  constructor() {
    super({
      id: "editor.action.startDebugTextMate",
      title: xt(5081, "Start TextMate Syntax Grammar Logging"),
      category: Zi.Developer,
      f1: !0
    });
  }
  _getOrCreateModel(e) {
    const n = e.getModel(Goo.resource);
    return n || e.createModel("", null, Goo.resource);
  }
  _append(e, n) {
    const i = e.getLineCount();
    e.applyEdits([{
      range: new zt(i, rI.MAX_SAFE_SMALL_INTEGER, i, rI.MAX_SAFE_SMALL_INTEGER),
      text: n
    }]);
  }
  async run(e) {
    const n = e.get(BOn),
      i = e.get(ld),
      r = e.get(mr),
      s = e.get(Xu),
      o = e.get(Ec),
      a = e.get(wb),
      l = e.get(gA),
      c = e.get(Vr),
      u = js(a.tmpDir, `vcode-tm-log-${xi()}.txt`);
    await c.createFile(u);
    const d = l.createLogger(u, {
        name: "debug textmate"
      }),
      h = this._getOrCreateModel(i),
      p = _ => {
        this._append(h, _ + `
`), g(), d.info(_), d.flush();
      };
    if (await o.openWindow([{
      fileUri: u
    }], {
      forceNewWindow: !0
    }), !(await r.openEditor({
      resource: h.uri,
      options: {
        pinned: !0
      }
    }))) return;
    const g = () => {
      const _ = s.listCodeEditors();
      for (const b of _) b.hasModel() && b.getModel().uri.toString() === Goo.resource.toString() && b.revealLine(b.getModel().getLineCount());
    };
    p("// Open the file you want to test to the side and watch here"), p(`// Output mirrored at ${u}`), n.startDebugMode(_ => {
      this._append(h, _ + `
`), g(), d.info(_), d.flush();
    }, () => {});
  }
};
zsy.resource = st.parse("inmemory:///tm-log.txt");
var vqx = zsy;
Ht(vqx), E(), E(), qt(), Ve();
var Vsy = class {
  constructor() {
    this._onCloseEmitter = new Ze(), this._onReloadEmitter = new Ze(), this._onTerminateEmitter = new Ze(), this._onAttachEmitter = new Ze();
  }
  call(t, e, n) {
    switch (e) {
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
  listen(t, e, n) {
    switch (e) {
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
Vsy.ChannelName = "extensionhostdebugservice";
var _qx = class extends at {
  constructor(t) {
    super(), this.channel = t;
  }
  reload(t) {
    this.channel.call("reload", [t]);
  }
  get onReload() {
    return this.channel.listen("reload");
  }
  close(t) {
    this.channel.call("close", [t]);
  }
  get onClose() {
    return this.channel.listen("close");
  }
  attachSession(t, e, n) {
    this.channel.call("attach", [t, e, n]);
  }
  get onAttachSession() {
    return this.channel.listen("attach");
  }
  terminateSession(t, e) {
    this.channel.call("terminate", [t, e]);
  }
  get onTerminateSession() {
    return this.channel.listen("terminate");
  }
  openExtensionDevelopmentHostWindow(t, e) {
    return this.channel.call("openExtensionDevelopmentHostWindow", [t, e]);
  }
};
f9(Bcu, Vsy.ChannelName, {
  channelClientCtor: _qx
}), E(), Ve(), Lt(), ss(), E();
var bqx = class {
  constructor(t) {
    this.service = t;
  }
  listen(t, e) {
    throw new Error(`Event not found: ${e}`);
  }
  call(t, e, n) {
    switch (e) {
      case "promptImportantExtensionsInstallNotification":
        return this.service.promptImportantExtensionsInstallNotification(n[0]);
    }
    throw new Error(`Call not found: ${e}`);
  }
};
US(), Un(), To(), Q4(), sa(), cd(), E(), vs(), Ve(), Lt(), Wm(), ss(), _d(), kt(), au(), sb(), er(), ug(), id(), bd(), E(), za(), vs(), Yi(), Sn(), Lt(), Wm(), ss(), M_(), ds(), Vi(), wg(), _d(), fs(), f1(), kt(), Xf(), Gs(), E();
var ELt = 1,
  ZWn = 1;
function yqx(t, e) {
  const n = t?.startTime ?? 0,
    i = t?.endTime ?? n + (e.endTime - e.startTime) * 1e3,
    r = [{
      name: "process_name",
      cat: "__metadata",
      ph: "M",
      ts: 0,
      pid: ELt,
      tid: 0,
      args: {
        name: "Renderer"
      }
    }, {
      name: "thread_name",
      cat: "__metadata",
      ph: "M",
      ts: 0,
      pid: ELt,
      tid: ZWn,
      args: {
        name: "CrRendererMain"
      }
    }, {
      name: "TracingStartedInBrowser",
      cat: "disabled-by-default-devtools.timeline",
      ph: "I",
      s: "t",
      ts: n,
      pid: ELt,
      tid: ZWn,
      args: {
        data: {
          frameTreeNodeId: 1,
          frames: [{
            frame: "extension-host",
            isInPrimaryMainFrame: !0,
            isOutermostMainFrame: !0,
            name: "Extension Host",
            processId: ELt,
            url: "extension-host://profile"
          }],
          persistentIds: !0
        }
      }
    }];
  t && r.push({
    name: "CpuProfile",
    cat: "disabled-by-default-devtools.timeline",
    ph: "X",
    ts: t.startTime,
    dur: Math.max(t.endTime - t.startTime, 0),
    pid: ELt,
    tid: ZWn,
    id: "0x1",
    args: {
      data: {
        cpuProfile: t
      }
    }
  });
  for (const s of e.samples) {
    const o = n + s.elapsed * 1e3;
    r.push({
      name: "UpdateCounters",
      cat: "disabled-by-default-devtools.timeline",
      ph: "I",
      s: "t",
      ts: o,
      pid: ELt,
      tid: ZWn,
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
      pid: ELt,
      tid: ZWn,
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
      pid: ELt,
      tid: ZWn,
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
      interval: e.interval,
      sampleCount: e.samples.length
    }
  };
}
er(), jl(), ug(), $o(), ao(), id(), sh(), E(), qn(), FT(), lR(), AW(), gu(), ho(), Xn(), xY(), Ve(), Yi(), Lt(), RC(), ss(), M_(), Vi(), wg(), M0(), f1(), kt(), Xf(), g2(), Gs(), To(), er(), Ip(), jl(), BJ(), ao(), FA(), KMs(), id(), F$();