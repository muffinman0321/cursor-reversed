var Q8m = class $ng extends vt {
  constructor() {
    super({
      id: $ng.ID,
      title: De(4722, "Help: List Signal Announcements"),
      f1: !0,
      metadata: {
        description: k(4717, null)
      }
    });
  }
  async run(t) {
    const n = t.get(P0),
      i = t.get(Vs),
      r = t.get(qt),
      s = t.get(Cm),
      o = t.get(sg),
      a = [Of.save, Of.format],
      c = Of.allAccessibilitySignals.filter(p => !!p.legacyAnnouncementSettingsKey).map((p, g) => ({
        label: a.includes(p) ? `${p.name} (${r.getValue(p.settingsKey + ".announcement")})` : p.name,
        signal: p,
        buttons: a.includes(p) ? [{
          iconClass: Ft.asClassName(Oe.settingsGear),
          tooltip: k(4718, null),
          alwaysVisible: !0
        }] : []
      })).sort((p, g) => p.label.localeCompare(g.label)),
      l = new We(),
      u = l.add(i.createQuickPick());
    u.items = c, u.selectedItems = c.filter(p => n.isAnnouncementEnabled(p.signal) || a.includes(p.signal) && r.getValue(p.signal.settingsKey + ".announcement") !== "never");
    const h = s.isScreenReaderOptimized();
    l.add(u.onDidAccept(() => {
      if (!h) {
        u.hide();
        return;
      }
      const p = u.selectedItems.map(f => f.signal),
        g = Of.allAccessibilitySignals.filter(f => !!f.legacyAnnouncementSettingsKey && !p.includes(f));
      for (const f of p) {
        let {
          sound: v,
          announcement: b
        } = r.getValue(f.settingsKey);
        b = a.includes(f) ? "userGesture" : f.announcementMessage && s.isScreenReaderOptimized() ? "auto" : void 0, r.updateValue(f.settingsKey, {
          sound: v,
          announcement: b
        });
      }
      for (const f of g) {
        const v = Z8m(a.includes(f), !0),
          b = r.getValue(f.settingsKey + ".sound"),
          y = v ? {
            sound: b,
            announcement: v
          } : {
            sound: b
          };
        r.updateValue(f.settingsKey, y);
      }
      u.hide();
    })), l.add(u.onDidTriggerItemButton(p => {
      o.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: p.item.signal.settingsKey,
          edit: !0
        }
      });
    })), l.add(u.onDidHide(() => l.dispose())), u.placeholder = k(h ? 4719 : 4720, null), u.canSelectMany = !0, await u.show();
  }
};
Q8m.ID = "accessibility.announcement.help";
var lVk = Q8m;
I(), gn(), we(), Ya(), Ir(), Dv(), QT(), nt(), W_(), $i();
var TOa = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorService = e, this._instantiationService = t, this._accessibilitySignalService = n, this._textProperties = [this._instantiationService.createInstance(nMr, Of.errorAtPosition, Of.errorOnLine, ac.Error), this._instantiationService.createInstance(nMr, Of.warningAtPosition, Of.warningOnLine, ac.Warning), this._instantiationService.createInstance(uVk), this._instantiationService.createInstance(IOa)], this._someAccessibilitySignalIsEnabled = Os(this, i => this._textProperties.flatMap(r => [r.lineSignal, r.positionSignal]).filter(Pl).some(r => nrs(this, this._accessibilitySignalService.getEnabledState(r, !1)).read(i))), this._activeEditorObservable = Yp(this, this._editorService.onDidActiveEditorChange, i => {
      const r = this._editorService.activeTextEditorControl,
        s = XP(r) ? r.getOriginalEditor() : Wp(r) ? r : void 0;
      return s && s.hasModel() ? {
        editor: s,
        model: s.getModel()
      } : void 0;
    }), this._register(aw((i, r) => {
      if (!this._someAccessibilitySignalIsEnabled.read(i)) return;
      const s = this._activeEditorObservable.read(i);
      s && this._registerAccessibilitySignalsForEditor(s.editor, s.model, r);
    }));
  }
  _registerAccessibilitySignalsForEditor(e, t, n) {
    let i = -1;
    const r = new Set(),
      s = n.add(new We()),
      o = this._textProperties.map(c => ({
        source: c.createSource(e, t),
        property: c
      })),
      a = U8g(e.onDidChangeModelContent, 100, n);
    n.add(e.onDidChangeCursorPosition(c => {
      if (s.clear(), c && c.reason !== 3 && c.reason !== 0) {
        r.clear();
        return;
      }
      const l = (p, g, f) => {
          const v = f === "line" ? p.lineSignal : p.positionSignal;
          if (!(!v || !this._accessibilitySignalService.getEnabledState(v, !1).value || !g.isPresent(u, f, void 0))) {
            for (const b of ["sound", "announcement"]) if (this._accessibilitySignalService.getEnabledState(v, !1, b).value) {
              const y = this._accessibilitySignalService.getDelayMs(v, b, f) + (a.get() ? 1e3 : 0);
              s.add(nl(() => {
                g.isPresent(u, f, void 0) && ((f !== "line" || !r.has(p)) && this._accessibilitySignalService.playSignal(v, {
                  modality: b
                }), r.add(p));
              }, y));
            }
          }
        },
        u = c.position,
        h = u.lineNumber;
      if (h !== i) {
        r.clear(), i = h;
        for (const p of o) l(p.property, p.source, "line");
      }
      for (const p of o) l(p.property, p.source, "positional");
      for (const p of o) {
        if (![p.property.lineSignal, p.property.positionSignal].some(v => v && this._accessibilitySignalService.getEnabledState(v, !1).value)) return;
        let g, f;
        s.add(Kc(v => {
          const b = p.source.isPresentAtPosition(c.position, v),
            y = p.source.isPresentOnLine(c.position.lineNumber, v);
          g !== void 0 && g !== void 0 && (!g && b && l(p.property, p.source, "positional"), !f && y && l(p.property, p.source, "line")), g = b, f = y;
        }));
      }
    }));
  }
};
TOa = re([C(0, hn), C(1, wt), C(2, P0)], TOa);
var EOa = class {
  constructor(t) {
    this.isPresentOnLine = t.isPresentOnLine, this.isPresentAtPosition = t.isPresentAtPosition ?? (() => !1);
  }
  isPresent(t, n, i) {
    return n === "line" ? this.isPresentOnLine(t.lineNumber, i) : this.isPresentAtPosition(t, i);
  }
};
EOa.notPresent = new EOa({
  isPresentAtPosition: () => !1,
  isPresentOnLine: () => !1
});
var tMr = EOa,
  nMr = class {
    constructor(e, t, n, i) {
      this.positionSignal = e, this.lineSignal = t, this.severity = n, this.markerService = i, this.debounceWhileTyping = !0;
    }
    createSource(e, t) {
      const n = S6("onMarkerChanged", this.markerService.onMarkerChanged);
      return new tMr({
        isPresentAtPosition: (i, r) => (n.read(r), this.markerService.read({
          resource: t.uri
        }).some(o => o.severity === this.severity && o.startLineNumber <= i.lineNumber && i.lineNumber <= o.endLineNumber && o.startColumn <= i.column && i.column <= o.endColumn)),
        isPresentOnLine: (i, r) => (n.read(r), this.markerService.read({
          resource: t.uri
        }).some(o => o.severity === this.severity && o.startLineNumber <= i && i <= o.endLineNumber))
      });
    }
  };
nMr = re([C(3, tT)], nMr);
var uVk = class {
    constructor() {
      this.lineSignal = Of.foldedArea;
    }
    createSource(e, t) {
      const n = T9.get(e);
      if (!n) return tMr.notPresent;
      const i = B8g(n.getFoldingModel() ?? Promise.resolve(void 0));
      return new tMr({
        isPresentOnLine(r, s) {
          const a = i.read(s).value?.getRegionAtLine(r);
          return a ? a.isCollapsed && a.startLineNumber === r : !1;
        }
      });
    }
  },
  IOa = class {
    constructor(e) {
      this.debugService = e, this.lineSignal = Of.break;
    }
    createSource(e, t) {
      const n = S6("onDidChangeBreakpoints", this.debugService.getModel().onDidChangeBreakpoints),
        i = this.debugService;
      return new tMr({
        isPresentOnLine(r, s) {
          return n.read(s), i.getModel().getBreakpoints({
            uri: t.uri,
            lineNumber: r
          }).length > 0;
        }
      });
    }
  };
IOa = re([C(0, nu)], IOa), un(P0, a0i, 1), ls("EditorTextPropertySignalsContribution", wRb(() => TOa), ds.AfterRestored), ls("AccessibilitySignalLineDebuggerContribution", COa, ds.AfterRestored), Ye(cVk), Ye(lVk), I(), zo(), ii(), Ir(), ut(), Sn(), tr(), lo(), pr(), Vn(), ms();
var xOa = class {
  constructor(e, t, n, i, r) {
    this.configurationService = e, this.extensionsWorkbenchService = t, this.storageService = n, this.notificationService = i, this.openerService = r, this.storageKey = "deprecatedExtensionMigrator.state", this.init().catch(Vr);
  }
  async init() {
    const e = "coenraads.bracket-pair-colorizer";
    await this.extensionsWorkbenchService.queryLocal();
    const t = this.extensionsWorkbenchService.installed.find(o => o.identifier.id === e);
    if (!t || t.enablementState !== 11 && t.enablementState !== 12) return;
    const n = await this.getState();
    if (n.disablementLog.some(o => o.extensionId === e)) return;
    n.disablementLog.push({
      extensionId: e,
      disablementDateTime: new Date().getTime()
    }), await this.setState(n), await this.extensionsWorkbenchService.setEnablement(t, 9);
    const r = "editor.bracketPairColorization.enabled",
      s = !!this.configurationService.inspect(r).user;
    this.notificationService.notify({
      message: k(6178, null),
      severity: _i.Info,
      actions: {
        primary: [new dr("", k(6179, null), void 0, void 0, () => {
          this.extensionsWorkbenchService.uninstall(t);
        })],
        secondary: [s ? void 0 : new dr("", k(6180, null), void 0, void 0, () => {
          this.configurationService.updateValue(r, !0, 2);
        }), new dr("", k(6181, null), void 0, void 0, () => {
          this.openerService.open("https://github.com/microsoft/vscode/issues/155179");
        })].filter(Pl)
      }
    });
  }
  async getState() {
    const e = await this.storageService.get(this.storageKey, -1, "");
    return e === "" ? {
      disablementLog: []
    } : JSON.parse(e);
  }
  async setState(e) {
    const t = JSON.stringify(e);
    await this.storageService.store(this.storageKey, t, -1, 0);
  }
};
xOa = re([C(0, qt), C(1, mh), C(2, _n), C(3, pi), C(4, zs)], xOa), yn.as(Mu.Workbench).registerWorkbenchContribution(xOa, 3), I(), Mn(), npe(), ms(), pr(), I(), cw(), Ct(), we(), mA(), Sn();
var AOa = class extends Ee {
  constructor(e) {
    super(), this._styleElementDisposables = this._register(new on()), this._register(en(() => this._removeStyleElement())), this._register(It.runAndSubscribe(e.onDidChangeConfiguration, t => {
      if (t && !t.affectsConfiguration("accessibility.dimUnfocused.enabled") && !t.affectsConfiguration("accessibility.dimUnfocused.opacity")) return;
      let n = "";
      if (dVk(e.getValue("accessibility.dimUnfocused.enabled"), !1)) {
        const r = H_(hVk(e.getValue("accessibility.dimUnfocused.opacity"), .75), .2, 1);
        if (r !== 1) {
          const s = new Set(),
            o = `filter: opacity(${r});`;
          s.add(`.monaco-workbench .pane-body.integrated-terminal:not(:focus-within) .tabs-container { ${o} }`), s.add(`.monaco-workbench .pane-body.integrated-terminal .terminal-wrapper:not(:focus-within) { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .monaco-editor { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .breadcrumbs-below-tabs { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .terminal-wrapper { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .settings-editor { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .keybindings-editor { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .monaco-editor-pane-placeholder { ${o} }`), s.add(`.monaco-workbench .editor-instance:not(:focus-within) .gettingStartedContainer { ${o} }`), n = [...s].join(`
`);
        }
      }
      n.length === 0 ? this._removeStyleElement() : this._getStyleElement().textContent = n;
    }));
  }
  _getStyleElement() {
    if (!this._styleElement) {
      const e = new We();
      this._styleElementDisposables.value = e, this._styleElement = pS(void 0, void 0, e), this._styleElement.className = "accessibilityUnfocusedViewOpacity";
    }
    return this._styleElement;
  }
  _removeStyleElement() {
    this._styleElementDisposables.clear(), this._styleElement = void 0;
  }
};
AOa = re([C(0, qt)], AOa);
function dVk(e, t) {
  return typeof e == "boolean" ? e : t;
}
function hVk(e, t) {
  return typeof e == "number" ? e : t;
}
I(), we(), Ct(), Zp(), ut(), Hp(), wi(), Sn(), tr(), M1(), lo();
var pei = class extends Ee {
  constructor(e, t, n, i, r) {
    super(), this.configurationService = e, this.notificationService = t, this.accessibilityService = n, this.statusbarService = i, this.openerService = r, this.screenReaderNotification = null, this.promptedScreenReader = !1, this.screenReaderModeElement = this._register(new on()), this._register(xi.registerCommand({
      id: "showEditorScreenReaderNotification",
      handler: () => this.showScreenReaderNotification()
    })), this.updateScreenReaderModeElement(this.accessibilityService.isScreenReaderOptimized()), this.registerListeners();
  }
  registerListeners() {
    this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => this.onScreenReaderModeChange())), this._register(this.configurationService.onDidChangeConfiguration(e => {
      e.affectsConfiguration("editor.accessibilitySupport") && this.onScreenReaderModeChange();
    }));
  }
  showScreenReaderNotification() {
    this.screenReaderNotification = this.notificationService.prompt(Ws.Info, k(4672, null, "editor.accessibilitySupport"), [{
      label: k(4673, null),
      run: () => {
        this.configurationService.updateValue("editor.accessibilitySupport", "on", 2);
      }
    }, {
      label: k(4674, null),
      run: () => {
        this.configurationService.updateValue("editor.accessibilitySupport", "off", 2);
      }
    }, {
      label: k(4675, null),
      run: () => {
        this.openerService.open("https://code.visualstudio.com/docs/editor/accessibility#_screen-readers");
      }
    }], {
      sticky: !0,
      priority: Cy.URGENT
    }), It.once(this.screenReaderNotification.onDidClose)(() => this.screenReaderNotification = null);
  }
  updateScreenReaderModeElement(e) {
    if (e) {
      if (!this.screenReaderModeElement.value) {
        const t = k(4676, null);
        this.screenReaderModeElement.value = this.statusbarService.addEntry({
          name: k(4677, null),
          text: t,
          ariaLabel: t,
          command: "showEditorScreenReaderNotification",
          kind: "prominent",
          showInAllWindows: !0
        }, "status.editor.screenReaderMode", 1, 100.6);
      }
    } else this.screenReaderModeElement.clear();
  }
  onScreenReaderModeChange() {
    this.accessibilityService.isScreenReaderOptimized() && this.configurationService.getValue("editor.accessibilitySupport") === "auto" && (this.promptedScreenReader || (this.promptedScreenReader = !0, setTimeout(() => this.showScreenReaderNotification(), 100))), this.screenReaderNotification && this.screenReaderNotification.close(), this.updateScreenReaderModeElement(this.accessibilityService.isScreenReaderOptimized());
  }
};
pei.ID = "workbench.contrib.accessibilityStatus", pei = re([C(0, qt), C(1, pi), C(2, Cm), C(3, CS), C(4, zs)], pei), I(), we(), QT(), gL();
var mei = class extends Ee {
  constructor(e, t) {
    super(), this._accessibilitySignalService = e, this._workingCopyService = t, this._register(this._workingCopyService.onDidSave(n => this._accessibilitySignalService.playSignal(Of.save, {
      userGesture: n.reason === 1
    })));
  }
};
mei.ID = "workbench.contrib.saveAccessibilitySignal", mei = re([C(0, P0), C(1, VM)], mei), I(), we(), Dv(), ut(), Hp(), Sn(), $i(), Ct();
var gei = class extends Ee {
  constructor(e, t, n) {
    super(), this._editorService = e, this._accessibilityService = t, this._configurationService = n, this._onDidActiveEditorChangeListener = this._register(new on()), this._register(It.runAndSubscribe(t.onDidChangeScreenReaderOptimized, () => this._updateListener())), this._register(n.onDidChangeConfiguration(i => {
      i.affectsConfiguration("accessibility.verbosity.diffEditorActive") && this._updateListener();
    }));
  }
  _updateListener() {
    const e = this._configurationService.getValue("accessibility.verbosity.diffEditorActive"),
      t = this._accessibilityService.isScreenReaderOptimized();
    if (!e || !t) {
      this._onDidActiveEditorChangeListener.clear();
      return;
    }
    this._onDidActiveEditorChangeListener.value || (this._onDidActiveEditorChangeListener.value = this._editorService.onDidActiveEditorChange(() => {
      XP(this._editorService.activeTextEditorControl) && this._accessibilityService.alert(k(4723, null));
    }));
  }
};
gei.ID = "workbench.contrib.diffEditorActiveAnnouncement", gei = re([C(0, hn), C(1, Cm), C(2, qt)], gei), I(), we(), QT(), D1t();
var fei = class extends Ee {
  constructor(e, t) {
    super(), this._accessibilitySignalService = e, this._speechService = t, this._register(this._speechService.onDidStartSpeechToTextSession(() => this._accessibilitySignalService.playSignal(Of.voiceRecordingStarted))), this._register(this._speechService.onDidEndSpeechToTextSession(() => this._accessibilitySignalService.playSignal(Of.voiceRecordingStopped)));
  }
};
fei.ID = "workbench.contrib.speechAccessibilitySignal", fei = re([C(0, P0), C(1, Mzt)], fei), I(), we(), npe();
var pVk = class extends Ee {
    constructor() {
      super(), this._register(Lxr.addImplementation(115, "accessible-view-help", e => (e.get(t7).showAccessibleViewHelp(), !0), fL));
    }
  },
  mVk = class extends Ee {
    constructor() {
      super(), TB.getImplementations().forEach(e => {
        const t = n => {
          const i = e.getProvider(n);
          if (!i) return !1;
          try {
            return n.get(t7).show(i), !0;
          } catch {
            return i.dispose(), !1;
          }
        };
        e.type === "view" ? this._register(Nxr.addImplementation(e.priority, e.name, t, e.when)) : this._register(Lxr.addImplementation(e.priority, e.name, t, e.when));
      });
    }
  };
I(), we(), ao(), pr(), Id(), bd(), Op();
var vei = class extends Ee {
  constructor(e) {
    super(), this._viewHelpDialogMap = this._register(new fo()), this._register(yn.as(Am.ViewsRegistry).onViewsRegistered(t => {
      for (const n of t) for (const i of n.views) i.accessibilityHelpContent && this._viewHelpDialogMap.set(i.id, J8m(e, i));
    })), this._register(yn.as(Am.ViewsRegistry).onViewsDeregistered(t => {
      for (const n of t.views) n.accessibilityHelpContent && this._viewHelpDialogMap.get(n.id)?.dispose();
    }));
  }
};
vei.ID = "extensionAccessibilityHelpDialogContribution", vei = re([C(0, Yr)], vei);
function J8m(e, t) {
  const n = new We(),
    i = t.accessibilityHelpContent?.value;
  if (!i) throw new Error("No content provided for the accessibility help dialog");
  return n.add(TB.register({
    priority: 95,
    name: t.id,
    type: "help",
    when: bT.isEqualTo(t.id),
    getProvider: r => {
      const s = r.get(Oc);
      return new nfr(t.id, {
        type: "help"
      }, () => i, () => s.openView(t.id, !0));
    }
  })), n.add(e.onDidUpdateKeybindings(() => {
    n.clear(), n.add(J8m(e, t));
  })), n;
}
K1_(), un(aqp, cia, 1);
var iMr = yn.as(Mu.Workbench);
iMr.registerWorkbenchContribution(CRk, 4), iMr.registerWorkbenchContribution(AOa, 3), iMr.registerWorkbenchContribution(pVk, 4), iMr.registerWorkbenchContribution(mVk, 4), ls(pei.ID, pei, ds.BlockRestore), ls(vei.ID, vei, ds.BlockRestore), ls(mei.ID, mei, ds.AfterRestored), ls(fei.ID, fei, ds.AfterRestored), ls(gei.ID, gei, ds.AfterRestored), ls(Lzt.ID, Lzt, ds.AfterRestored), I(), Mn(), I(), Jt(), jg(), tg(), gS(), HT(), Si(), Hr(), we(), P5t(), qn(), Ar(), Qt(), Cc(), KP(), ya(), Gl(), ut(), Hp(), mm(), ID(), ni(), wi(), Sn(), dn(), ka(), nt(), ao(), DI(), lo(), tc(), Vn(), npe(), I(), kg();
function gVk(e, t) {
  if (!t) return;
  const n = [],
    i = [],
    r = t.matchAll(/(\<keybinding:(?<commandId>[^\<]*)\>)/gm);
  for (const o of [...r]) {
    const a = o?.groups?.commandId;
    let c;
    if (o?.length && a) {
      const l = e.lookupKeybinding(a)?.getAriaLabel();
      l ? (c = " (" + l + ")", i.push({
        label: a,
        id: a
      })) : (c = " (unassigned keybinding)", n.push({
        label: a,
        id: a
      })), t = t.replace(o[0], c);
    }
  }
  const s = new Lc(t);
  return s.isTrusted = !0, {
    content: s,
    configureKeybindingItems: n.length ? n : void 0,
    configuredKeybindingItems: i.length ? i : void 0
  };
}
hi(), jl();