var a9b = class hgy extends ln {
  constructor() {
    super({
      id: hgy.ID,
      title: xt(4722, "Help: List Signal Announcements"),
      f1: !0,
      metadata: {
        description: D(4717, null)
      }
    });
  }
  async run(e) {
    const n = e.get(Fx),
      i = e.get(Pl),
      r = e.get(fi),
      s = e.get(Q1),
      o = e.get(xy),
      a = [Nb.save, Nb.format],
      l = Nb.allAccessibilitySignals.filter(h => !!h.legacyAnnouncementSettingsKey).map((h, p) => ({
        label: a.includes(h) ? `${h.name} (${r.getValue(h.settingsKey + ".announcement")})` : h.name,
        signal: h,
        buttons: a.includes(h) ? [{
          iconClass: ni.asClassName(yt.settingsGear),
          tooltip: D(4718, null),
          alwaysVisible: !0
        }] : []
      })).sort((h, p) => h.label.localeCompare(p.label)),
      c = new Pt(),
      u = c.add(i.createQuickPick());
    u.items = l, u.selectedItems = l.filter(h => n.isAnnouncementEnabled(h.signal) || a.includes(h.signal) && r.getValue(h.signal.settingsKey + ".announcement") !== "never");
    const d = s.isScreenReaderOptimized();
    c.add(u.onDidAccept(() => {
      if (!d) {
        u.hide();
        return;
      }
      const h = u.selectedItems.map(f => f.signal),
        p = Nb.allAccessibilitySignals.filter(f => !!f.legacyAnnouncementSettingsKey && !h.includes(f));
      for (const f of h) {
        let {
          sound: g,
          announcement: _
        } = r.getValue(f.settingsKey);
        _ = a.includes(f) ? "userGesture" : f.announcementMessage && s.isScreenReaderOptimized() ? "auto" : void 0, r.updateValue(f.settingsKey, {
          sound: g,
          announcement: _
        });
      }
      for (const f of p) {
        const g = o9b(a.includes(f), !0),
          _ = r.getValue(f.settingsKey + ".sound"),
          b = g ? {
            sound: _,
            announcement: g
          } : {
            sound: _
          };
        r.updateValue(f.settingsKey, b);
      }
      u.hide();
    })), c.add(u.onDidTriggerItemButton(h => {
      o.openUserSettings({
        jsonEditor: !0,
        revealSetting: {
          key: h.item.signal.settingsKey,
          edit: !0
        }
      });
    })), c.add(u.onDidHide(() => c.dispose())), u.placeholder = D(d ? 4719 : 4720, null), u.canSelectMany = !0, await u.show();
  }
};
a9b.ID = "accessibility.announcement.help";
var E3I = a9b;
E(), Xn(), Ve(), Qc(), Eo(), A0(), p2(), kt(), oT(), $o();
var enu = class extends at {
  constructor(t, e, n) {
    super(), this._editorService = t, this._instantiationService = e, this._accessibilitySignalService = n, this._textProperties = [this._instantiationService.createInstance(sJs, Nb.errorAtPosition, Nb.errorOnLine, Qu.Error), this._instantiationService.createInstance(sJs, Nb.warningAtPosition, Nb.warningOnLine, Qu.Warning), this._instantiationService.createInstance(I3I), this._instantiationService.createInstance(nnu)], this._someAccessibilitySignalIsEnabled = ea(this, i => this._textProperties.flatMap(r => [r.lineSignal, r.positionSignal]).filter(Ym).some(r => LVo(this, this._accessibilitySignalService.getEnabledState(r, !1)).read(i))), this._activeEditorObservable = qv(this, this._editorService.onDidActiveEditorChange, i => {
      const r = this._editorService.activeTextEditorControl,
        s = Gj(r) ? r.getOriginalEditor() : Z1(r) ? r : void 0;
      return s && s.hasModel() ? {
        editor: s,
        model: s.getModel()
      } : void 0;
    }), this._register(BI((i, r) => {
      if (!this._someAccessibilitySignalIsEnabled.read(i)) return;
      const s = this._activeEditorObservable.read(i);
      s && this._registerAccessibilitySignalsForEditor(s.editor, s.model, r);
    }));
  }
  _registerAccessibilitySignalsForEditor(t, e, n) {
    let i = -1;
    const r = new Set(),
      s = n.add(new Pt()),
      o = this._textProperties.map(l => ({
        source: l.createSource(t, e),
        property: l
      })),
      a = dl1(t.onDidChangeModelContent, 100, n);
    n.add(t.onDidChangeCursorPosition(l => {
      if (s.clear(), l && l.reason !== 3 && l.reason !== 0) {
        r.clear();
        return;
      }
      const c = (h, p, f) => {
          const g = f === "line" ? h.lineSignal : h.positionSignal;
          if (!(!g || !this._accessibilitySignalService.getEnabledState(g, !1).value || !p.isPresent(u, f, void 0))) {
            for (const _ of ["sound", "announcement"]) if (this._accessibilitySignalService.getEnabledState(g, !1, _).value) {
              const b = this._accessibilitySignalService.getDelayMs(g, _, f) + (a.get() ? 1e3 : 0);
              s.add($l(() => {
                p.isPresent(u, f, void 0) && ((f !== "line" || !r.has(h)) && this._accessibilitySignalService.playSignal(g, {
                  modality: _
                }), r.add(h));
              }, b));
            }
          }
        },
        u = l.position,
        d = u.lineNumber;
      if (d !== i) {
        r.clear(), i = d;
        for (const h of o) c(h.property, h.source, "line");
      }
      for (const h of o) c(h.property, h.source, "positional");
      for (const h of o) {
        if (![h.property.lineSignal, h.property.positionSignal].some(g => g && this._accessibilitySignalService.getEnabledState(g, !1).value)) return;
        let p, f;
        s.add(eh(g => {
          const _ = h.source.isPresentAtPosition(l.position, g),
            b = h.source.isPresentOnLine(l.position.lineNumber, g);
          p !== void 0 && p !== void 0 && (!p && _ && c(h.property, h.source, "positional"), !f && b && c(h.property, h.source, "line")), p = _, f = b;
        }));
      }
    }));
  }
};
enu = Ae([F(0, mr), F(1, _n), F(2, Fx)], enu);
var tnu = class {
  constructor(e) {
    this.isPresentOnLine = e.isPresentOnLine, this.isPresentAtPosition = e.isPresentAtPosition ?? (() => !1);
  }
  isPresent(e, n, i) {
    return n === "line" ? this.isPresentOnLine(e.lineNumber, i) : this.isPresentAtPosition(e, i);
  }
};
tnu.notPresent = new tnu({
  isPresentAtPosition: () => !1,
  isPresentOnLine: () => !1
});
var rJs = tnu,
  sJs = class {
    constructor(t, e, n, i) {
      this.positionSignal = t, this.lineSignal = e, this.severity = n, this.markerService = i, this.debounceWhileTyping = !0;
    }
    createSource(t, e) {
      const n = SW("onMarkerChanged", this.markerService.onMarkerChanged);
      return new rJs({
        isPresentAtPosition: (i, r) => (n.read(r), this.markerService.read({
          resource: e.uri
        }).some(o => o.severity === this.severity && o.startLineNumber <= i.lineNumber && i.lineNumber <= o.endLineNumber && o.startColumn <= i.column && i.column <= o.endColumn)),
        isPresentOnLine: (i, r) => (n.read(r), this.markerService.read({
          resource: e.uri
        }).some(o => o.severity === this.severity && o.startLineNumber <= i && i <= o.endLineNumber))
      });
    }
  };
sJs = Ae([F(3, q3)], sJs);
var I3I = class {
    constructor() {
      this.lineSignal = Nb.foldedArea;
    }
    createSource(t, e) {
      const n = vH.get(t);
      if (!n) return rJs.notPresent;
      const i = ul1(n.getFoldingModel() ?? Promise.resolve(void 0));
      return new rJs({
        isPresentOnLine(r, s) {
          const a = i.read(s).value?.getRegionAtLine(r);
          return a ? a.isCollapsed && a.startLineNumber === r : !1;
        }
      });
    }
  },
  nnu = class {
    constructor(t) {
      this.debugService = t, this.lineSignal = Nb.break;
    }
    createSource(t, e) {
      const n = SW("onDidChangeBreakpoints", this.debugService.getModel().onDidChangeBreakpoints),
        i = this.debugService;
      return new rJs({
        isPresentOnLine(r, s) {
          return n.read(s), i.getModel().getBreakpoints({
            uri: e.uri,
            lineNumber: r
          }).length > 0;
        }
      });
    }
  };
nnu = Ae([F(0, zzi)], nnu), Cn(Fx, TRr, 1), Wo("EditorTextPropertySignalsContribution", GvE(() => enu), Ho.AfterRestored), Wo("AccessibilitySignalLineDebuggerContribution", Jtu, Ho.AfterRestored), Ht(T3I), Ht(E3I), E(), Un(), xze(), sa(), To(), E(), B3(), qt(), Ve(), aF(), ur();
var inu = class extends at {
  constructor(t) {
    super(), this._styleElementDisposables = this._register(new ei()), this._register(On(() => this._removeStyleElement())), this._register(sn.runAndSubscribe(t.onDidChangeConfiguration, e => {
      if (e && !e.affectsConfiguration("accessibility.dimUnfocused.enabled") && !e.affectsConfiguration("accessibility.dimUnfocused.opacity")) return;
      let n = "";
      if (x3I(t.getValue("accessibility.dimUnfocused.enabled"), !1)) {
        const r = R1(A3I(t.getValue("accessibility.dimUnfocused.opacity"), .75), .2, 1);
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
      const t = new Pt();
      this._styleElementDisposables.value = t, this._styleElement = mP(void 0, void 0, t), this._styleElement.className = "accessibilityUnfocusedViewOpacity";
    }
    return this._styleElement;
  }
  _removeStyleElement() {
    this._styleElementDisposables.clear(), this._styleElement = void 0;
  }
};
inu = Ae([F(0, fi)], inu);
function x3I(t, e) {
  return typeof t == "boolean" ? t : e;
}
function A3I(t, e) {
  return typeof t == "number" ? t : e;
}
E(), Ve(), qt(), rb(), Lt(), Cy(), ds(), ur(), Gs(), fL(), kc();
var LQi = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.configurationService = t, this.notificationService = e, this.accessibilityService = n, this.statusbarService = i, this.openerService = r, this.screenReaderNotification = null, this.promptedScreenReader = !1, this.screenReaderModeElement = this._register(new ei()), this._register(us.registerCommand({
      id: "showEditorScreenReaderNotification",
      handler: () => this.showScreenReaderNotification()
    })), this.updateScreenReaderModeElement(this.accessibilityService.isScreenReaderOptimized()), this.registerListeners();
  }
  registerListeners() {
    this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => this.onScreenReaderModeChange())), this._register(this.configurationService.onDidChangeConfiguration(t => {
      t.affectsConfiguration("editor.accessibilitySupport") && this.onScreenReaderModeChange();
    }));
  }
  showScreenReaderNotification() {
    this.screenReaderNotification = this.notificationService.prompt(Wa.Info, D(4672, null, "editor.accessibilitySupport"), [{
      label: D(4673, null),
      run: () => {
        this.configurationService.updateValue("editor.accessibilitySupport", "on", 2);
      }
    }, {
      label: D(4674, null),
      run: () => {
        this.configurationService.updateValue("editor.accessibilitySupport", "off", 2);
      }
    }, {
      label: D(4675, null),
      run: () => {
        this.openerService.open("https://code.visualstudio.com/docs/editor/accessibility#_screen-readers");
      }
    }], {
      sticky: !0,
      priority: $S.URGENT
    }), sn.once(this.screenReaderNotification.onDidClose)(() => this.screenReaderNotification = null);
  }
  updateScreenReaderModeElement(t) {
    if (t) {
      if (!this.screenReaderModeElement.value) {
        const e = D(4676, null);
        this.screenReaderModeElement.value = this.statusbarService.addEntry({
          name: D(4677, null),
          text: e,
          ariaLabel: e,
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
LQi.ID = "workbench.contrib.accessibilityStatus", LQi = Ae([F(0, fi), F(1, $r), F(2, Q1), F(3, zD), F(4, oc)], LQi), E(), Ve(), p2(), G4();
var OQi = class extends at {
  constructor(t, e) {
    super(), this._accessibilitySignalService = t, this._workingCopyService = e, this._register(this._workingCopyService.onDidSave(n => this._accessibilitySignalService.playSignal(Nb.save, {
      userGesture: n.reason === 1
    })));
  }
};
OQi.ID = "workbench.contrib.saveAccessibilitySignal", OQi = Ae([F(0, Fx), F(1, i5)], OQi), E(), Ve(), A0(), Lt(), Cy(), ur(), $o(), qt();
var FQi = class extends at {
  constructor(t, e, n) {
    super(), this._editorService = t, this._accessibilityService = e, this._configurationService = n, this._onDidActiveEditorChangeListener = this._register(new ei()), this._register(sn.runAndSubscribe(e.onDidChangeScreenReaderOptimized, () => this._updateListener())), this._register(n.onDidChangeConfiguration(i => {
      i.affectsConfiguration("accessibility.verbosity.diffEditorActive") && this._updateListener();
    }));
  }
  _updateListener() {
    const t = this._configurationService.getValue("accessibility.verbosity.diffEditorActive"),
      e = this._accessibilityService.isScreenReaderOptimized();
    if (!t || !e) {
      this._onDidActiveEditorChangeListener.clear();
      return;
    }
    this._onDidActiveEditorChangeListener.value || (this._onDidActiveEditorChangeListener.value = this._editorService.onDidActiveEditorChange(() => {
      Gj(this._editorService.activeTextEditorControl) && this._accessibilityService.alert(D(4723, null));
    }));
  }
};
FQi.ID = "workbench.contrib.diffEditorActiveAnnouncement", FQi = Ae([F(0, mr), F(1, Q1), F(2, fi)], FQi), E(), Ve(), p2(), DRn();
var BQi = class extends at {
  constructor(t, e) {
    super(), this._accessibilitySignalService = t, this._speechService = e, this._register(this._speechService.onDidStartSpeechToTextSession(() => this._accessibilitySignalService.playSignal(Nb.voiceRecordingStarted))), this._register(this._speechService.onDidEndSpeechToTextSession(() => this._accessibilitySignalService.playSignal(Nb.voiceRecordingStopped)));
  }
};
BQi.ID = "workbench.contrib.speechAccessibilitySignal", BQi = Ae([F(0, Fx), F(1, PRn)], BQi), E(), Ve(), xze();
var R3I = class extends at {
    constructor() {
      super(), this._register(GQs.addImplementation(115, "accessible-view-help", t => (t.get(Uee).showAccessibleViewHelp(), !0), q4));
    }
  },
  P3I = class extends at {
    constructor() {
      super(), h8e.getImplementations().forEach(t => {
        const e = n => {
          const i = t.getProvider(n);
          if (!i) return !1;
          try {
            return n.get(Uee).show(i), !0;
          } catch {
            return i.dispose(), !1;
          }
        };
        t.type === "view" ? this._register(hLb.addImplementation(t.priority, t.name, e, t.when)) : this._register(GQs.addImplementation(t.priority, t.name, e, t.when));
      });
    }
  };
E(), Ve(), nu(), To(), ug(), dk(), YT();
var UQi = class extends at {
  constructor(t) {
    super(), this._viewHelpDialogMap = this._register(new ua()), this._register(Ui.as(uC.ViewsRegistry).onViewsRegistered(e => {
      for (const n of e) for (const i of n.views) i.accessibilityHelpContent && this._viewHelpDialogMap.set(i.id, l9b(t, i));
    })), this._register(Ui.as(uC.ViewsRegistry).onViewsDeregistered(e => {
      for (const n of e.views) n.accessibilityHelpContent && this._viewHelpDialogMap.get(n.id)?.dispose();
    }));
  }
};
UQi.ID = "extensionAccessibilityHelpDialogContribution", UQi = Ae([F(0, Nl)], UQi);
function l9b(t, e) {
  const n = new Pt(),
    i = e.accessibilityHelpContent?.value;
  if (!i) throw new Error("No content provided for the accessibility help dialog");
  return n.add(h8e.register({
    priority: 95,
    name: e.id,
    type: "help",
    when: s7.isEqualTo(e.id),
    getProvider: r => {
      const s = r.get(bb);
      return new RgE(e.id, {
        type: "help"
      }, () => i, () => s.openView(e.id, !0));
    }
  })), n.add(t.onDidUpdateKeybindings(() => {
    n.clear(), n.add(l9b(t, e));
  })), n;
}
bXk(), Cn(Zkb, fjc, 1);
var oJs = Ui.as(gf.Workbench);
oJs.registerWorkbenchContribution(ITI, 4), oJs.registerWorkbenchContribution(inu, 3), oJs.registerWorkbenchContribution(R3I, 4), oJs.registerWorkbenchContribution(P3I, 4), Wo(LQi.ID, LQi, Ho.BlockRestore), Wo(UQi.ID, UQi, Ho.BlockRestore), Wo(OQi.ID, OQi, Ho.AfterRestored), Wo(BQi.ID, BQi, Ho.AfterRestored), Wo(FQi.ID, FQi, Ho.AfterRestored), Wo(NRn.ID, NRn, Ho.AfterRestored), E(), Ve(), Un();
var M3I = class {
  registerShareProvider() {
    return at.None;
  }
  getShareActions() {
    return [];
  }
  provideShare(t, e) {
    return Promise.resolve(void 0);
  }
};
Cn(X1b, M3I, 1), E(), Ve(), Lt(), ss(), M_(), Vi(), Gs(), To(), sa(), $o(), gL(), lf(), ysc(), cd(), V9i();
var aJs,
  lJs,
  cJs = new pn("cursorOrigin.codeBrowseAllowed", !1),
  c9b = xt(5363, "Cursor Origin");
function D3I(t) {
  const e = t.activeEditor;
  return e ? $m.getOriginalUri(e, {
    supportSideBySide: Mm.PRIMARY
  }) : void 0;
}
async function u9b(t, e) {
  const n = t.get(OC),
    i = t.get(Wf),
    r = t.get($r),
    s = t.get(Xu),
    o = D3I(t.get(mr)),
    {
      resourceUri: a,
      lineRange: l
    } = D6v(s, e.resourceUri, o);
  if (!a) {
    r.warn(xt(5364, "No file is currently open.").value);
    return;
  }
  const c = ksc({
    fileUri: a,
    scmService: n,
    lineRange: e.includeSelectionRange ? l : void 0
  });
  if (c) {
    await i.writeText(c);
    return;
  }
  r.warn(xt(5365, "Could not build a cursor.com link. Open a file in a git repository with an eligible remote.").value);
}
Ht((aJs = class extends ln {
  constructor() {
    super({
      id: aJs.ID,
      title: xt(5366, "Copy cursor.com link (with selection)"),
      category: c9b,
      f1: !0,
      precondition: cJs
    });
  }
  async run(t, e) {
    return u9b(t, {
      resourceUri: e,
      includeSelectionRange: !0
    });
  }
}, aJs.ID = "cursorOrigin.copyCodeLink", aJs)), Ht((lJs = class extends ln {
  constructor() {
    super({
      id: lJs.ID,
      title: xt(5367, "Copy cursor.com link (file only)"),
      category: c9b,
      f1: !0,
      precondition: cJs
    });
  }
  async run(t, e) {
    await u9b(t, {
      resourceUri: e,
      includeSelectionRange: !1
    });
  }
}, lJs.ID = "cursorOrigin.copyCodeLinkWithoutRange", lJs));
var uJs = ft.and(cJs, ft.has("config.git.enabled"), ft.not("git.missing"));
Gi.appendMenuItem(Nt.EditorContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLink",
    title: xt(5368, "Copy cursor.com link")
  },
  when: uJs,
  group: "0_cursor",
  order: 0
}), Gi.appendMenuItem(Nt.ExplorerContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLinkWithoutRange",
    title: xt(5369, "Copy cursor.com link")
  },
  when: uJs,
  group: "0_cursor",
  order: 0
}), Gi.appendMenuItem(Nt.EditorTitleContextShare, {
  command: {
    id: "cursorOrigin.copyCodeLinkWithoutRange",
    title: xt(5370, "Copy cursor.com link")
  },
  when: uJs,
  group: "0_cursor",
  order: 0
}), Gi.appendMenuItem(Nt.EditorLineNumberContext, {
  command: {
    id: "cursorOrigin.copyCodeLink",
    title: xt(5371, "Copy cursor.com link")
  },
  when: uJs,
  group: "1_cutcopypaste",
  order: 3
});
var rnu = class extends at {
  constructor(t, e) {
    super(), this._scmService = t, this._repoRemoteListeners = this._register(new ua()), this._codeBrowseAllowedKey = cJs.bindTo(e), this._register(this._scmService.onDidAddRepository(n => {
      this._trackRepository(n), this._refreshContext();
    })), this._register(this._scmService.onDidRemoveRepository(n => {
      this._repoRemoteListeners.deleteAndDispose(n.id), this._refreshContext();
    }));
    for (const n of this._scmService.repositories) this._trackRepository(n);
    this._refreshContext();
  }
  _trackRepository(t) {
    if (this._repoRemoteListeners.has(t.id)) return;
    const e = t.provider.onDidChangeRemotes?.(() => this._refreshContext());
    e && this._repoRemoteListeners.set(t.id, e);
  }
  _refreshContext() {
    this._codeBrowseAllowedKey.set(fHw(this._scmService));
  }
};
rnu = Ae([F(0, OC), F(1, Dr)], rnu), Ui.as(gf.Workbench).registerWorkbenchContribution(rnu, 3), E(), sa(), E(), Ve(), Lt(), Wm(), ss(), nu(), aDi(), cd(), $o(), fL();
var jQi = class extends at {
  constructor(t, e) {
    super(), this.editorService = t, this.statusbarService = e, this.paneInitialScrollTop = new Map(), this.syncScrollDispoasbles = this._register(new Pt()), this.paneDisposables = new Pt(), this.statusBarEntry = this._register(new ei()), this.isActive = !1, this._reentrancyBarrier = new u7c(), this.registerActions();
  }
  registerActiveListeners() {
    this.syncScrollDispoasbles.add(this.editorService.onDidVisibleEditorsChange(() => this.trackVisiblePanes()));
  }
  activate() {
    this.registerActiveListeners(), this.trackVisiblePanes();
  }
  toggle() {
    this.isActive ? this.deactivate() : this.activate(), this.isActive = !this.isActive, this.toggleStatusbarItem(this.isActive);
  }
  trackVisiblePanes() {
    this.paneDisposables.clear(), this.paneInitialScrollTop.clear();
    for (const t of this.getAllVisiblePanes()) qna(t) && (this.paneInitialScrollTop.set(t, t.getScrollPosition()), this.paneDisposables.add(t.onDidChangeScroll(() => this._reentrancyBarrier.runExclusivelyOrSkip(() => {
      this.onDidEditorPaneScroll(t);
    }))));
  }
  onDidEditorPaneScroll(t) {
    const e = this.paneInitialScrollTop.get(t);
    if (e === void 0) throw new Error("Scrolled pane not tracked");
    if (!qna(t)) throw new Error("Scrolled pane does not support scrolling");
    const n = t.getScrollPosition(),
      i = {
        scrollTop: n.scrollTop - e.scrollTop,
        scrollLeft: n.scrollLeft !== void 0 && e.scrollLeft !== void 0 ? n.scrollLeft - e.scrollLeft : void 0
      };
    for (const r of this.getAllVisiblePanes()) {
      if (r === t || !qna(r)) continue;
      const s = this.paneInitialScrollTop.get(r);
      if (s === void 0) throw new Error("Could not find initial offset for pane");
      const o = r.getScrollPosition(),
        a = {
          scrollTop: s.scrollTop + i.scrollTop,
          scrollLeft: s.scrollLeft !== void 0 && i.scrollLeft !== void 0 ? s.scrollLeft + i.scrollLeft : void 0
        };
      o.scrollTop === a.scrollTop && o.scrollLeft === a.scrollLeft || r.setScrollPosition(a);
    }
  }
  getAllVisiblePanes() {
    const t = [];
    for (const e of this.editorService.visibleEditorPanes) {
      if (e instanceof L$) {
        const n = e.getPrimaryEditorPane(),
          i = e.getSecondaryEditorPane();
        n && t.push(n), i && t.push(i);
        continue;
      }
      t.push(e);
    }
    return t;
  }
  deactivate() {
    this.paneDisposables.clear(), this.syncScrollDispoasbles.clear(), this.paneInitialScrollTop.clear();
  }
  toggleStatusbarItem(t) {
    if (t) {
      if (!this.statusBarEntry.value) {
        const e = D(9344, null),
          n = D(9345, null);
        this.statusBarEntry.value = this.statusbarService.addEntry({
          name: e,
          text: e,
          tooltip: n,
          ariaLabel: e,
          command: {
            id: "workbench.action.toggleLockedScrolling",
            title: ""
          },
          kind: "prominent",
          showInAllWindows: !0
        }, "status.scrollLockingEnabled", 1, 102);
      }
    } else this.statusBarEntry.clear();
  }
  registerActions() {
    const t = this;
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.toggleLockedScrolling",
          title: {
            ...xt(9349, "Toggle Locked Scrolling Across Editors"),
            mnemonicTitle: D(9346, null)
          },
          category: Zi.View,
          f1: !0,
          metadata: {
            description: D(9347, null)
          }
        });
      }
      run() {
        t.toggle();
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.holdLockedScrolling",
          title: {
            ...xt(9350, "Hold Locked Scrolling Across Editors"),
            mnemonicTitle: D(9348, null)
          },
          category: Zi.View
        });
      }
      run(e) {
        const n = e.get(Nl);
        t.toggle();
        const i = n.enableKeybindingHoldMode("workbench.action.holdLockedScrolling");
        i && i.finally(() => {
          t.toggle();
        });
      }
    }));
  }
  dispose() {
    this.deactivate(), super.dispose();
  }
};
jQi.ID = "workbench.contrib.syncScrolling", jQi = Ae([F(0, mr), F(1, zD)], jQi), Wo(jQi.ID, jQi, Ho.Eventually), E(), Hle(), LMi(), E(), Fd(), E(), Lt(), Fnt(), Ve(), Qc(), VAe(), rb(), AZ();
var lNe = class extends at {
  constructor(t, e) {
    super(), this._editor = t, this._languageStatusService = e, this._state = ea(this, n => {
      const i = this._c?.model.read(n);
      if (i && G3(this._editor).isFocused.read(n)) return {
        model: i,
        status: NVo(i.status, 300)
      };
    }), this._c = $R.get(this._editor), this._register(BI((n, i) => {
      const r = this._state.read(n);
      if (!r) return;
      const s = r.status.read(n),
        o = {
          loading: {
            shortLabel: "",
            label: D(7380, null),
            loading: !0
          },
          ghostText: {
            shortLabel: "$(lightbulb)",
            label: "$(copilot) " + D(7381, null),
            loading: !1
          },
          inlineEdit: {
            shortLabel: "$(lightbulb-sparkle)",
            label: "$(copilot) " + D(7382, null),
            loading: !1
          },
          noSuggestion: {
            shortLabel: "$(circle-slash)",
            label: "$(copilot) " + D(7383, null),
            loading: !1
          }
        };
      lNe._languageStatus.clear();
      const a = this._languageStatusService.addStatus({
        accessibilityInfo: void 0,
        busy: o[s].loading,
        command: void 0,
        detail: D(7384, null),
        id: "inlineSuggestions",
        label: {
          value: o[s].label,
          shortValue: o[s].shortLabel
        },
        name: D(7385, null),
        selector: {
          pattern: r.model.textModel.uri.fsPath
        },
        severity: Wa.Info,
        source: "inlineSuggestions"
      });
      lNe._languageStatus.value = a, i.add(On(() => {
        lNe._languageStatus.value === a && lNe._languageStatus.clear();
      }));
    }));
  }
};
lNe.hot = nci(lNe), lNe.Id = "vs.editor.contrib.inlineCompletionLanguageStatusBarContribution", lNe._languageStatus = nF(new ei()), lNe = Ae([F(1, kzi)], lNe), nv(lNe.Id, _db(lNe.hot), 3), E(), Jf(), To(), sa(), E(), gu(), Ubn(), Lt(), jM();
var $Qi = class {
  constructor(t) {
    this._preferencesService = t, w4.setConfigureDefaultAction(Cf({
      id: "workbench.action.configurePreferredPasteAction",
      label: D(6182, null),
      run: () => this.configurePreferredPasteAction()
    })), Qce.setConfigureDefaultAction(Cf({
      id: "workbench.action.configurePreferredDropAction",
      label: D(6183, null),
      run: () => this.configurePreferredDropAction()
    }));
  }
  configurePreferredPasteAction() {
    return this._preferencesService.openUserSettings({
      jsonEditor: !0,
      revealSetting: {
        key: uPr,
        edit: !0
      }
    });
  }
  configurePreferredDropAction() {
    return this._preferencesService.openUserSettings({
      jsonEditor: !0,
      revealSetting: {
        key: GFc,
        edit: !0
      }
    });
  }
};
$Qi.ID = "workbench.contrib.dropOrPasteInto", $Qi = Ae([F(0, xy)], $Qi), E(), qt(), Ve(), Bf(), Ubn(), Lt(), Jf(), nu(), To();
var snu = [],
  N3I = {
    type: "array",
    scope: 6,
    description: D(6184, null),
    default: [],
    items: {
      description: D(6185, null),
      anyOf: [{
        type: "string"
      }, {
        enum: snu
      }]
    }
  },
  onu = [],
  L3I = {
    type: "array",
    scope: 6,
    description: D(6186, null),
    default: [],
    items: {
      description: D(6187, null),
      anyOf: [{
        type: "string"
      }, {
        enum: onu
      }]
    }
  },
  d9b = Object.freeze({
    ...c8e,
    properties: {
      [uPr]: L3I,
      [GFc]: N3I
    }
  }),
  HQi = class extends at {
    constructor(t, e) {
      super(), this.languageFeatures = e, this._onDidChangeSchemaContributions = this._register(new Ze()), this._allProvidedDropKinds = [], this._allProvidedPasteKinds = [], this._register(sn.runAndSubscribe(sn.debounce(sn.any(e.documentPasteEditProvider.onDidChange, e.documentPasteEditProvider.onDidChange), () => {}, 1e3), () => {
        this.updateProvidedKinds(), this.updateConfigurationSchema(), this._onDidChangeSchemaContributions.fire();
      })), this._register(t.registerSchemaContribution({
        getSchemaAdditions: () => this.getKeybindingSchemaAdditions(),
        onDidChange: this._onDidChangeSchemaContributions.event
      }));
    }
    updateProvidedKinds() {
      const t = new Map();
      for (const n of this.languageFeatures.documentDropEditProvider.allNoModel()) for (const i of n.providedDropEditKinds ?? []) t.set(i.value, i);
      this._allProvidedDropKinds = Array.from(t.values());
      const e = new Map();
      for (const n of this.languageFeatures.documentPasteEditProvider.allNoModel()) for (const i of n.providedPasteEditKinds ?? []) e.set(i.value, i);
      this._allProvidedPasteKinds = Array.from(e.values());
    }
    updateConfigurationSchema() {
      onu.length = 0;
      for (const t of this._allProvidedPasteKinds) onu.push(t.value);
      snu.length = 0;
      for (const t of this._allProvidedDropKinds) snu.push(t.value);
      Ui.as(_p.Configuration).notifyConfigurationSchemaUpdated(d9b);
    }
    getKeybindingSchemaAdditions() {
      return [{
        if: {
          required: ["command"],
          properties: {
            command: {
              const: sdb
            }
          }
        },
        then: {
          properties: {
            args: {
              oneOf: [{
                required: ["kind"],
                properties: {
                  kind: {
                    anyOf: [{
                      enum: Array.from(this._allProvidedPasteKinds.map(t => t.value))
                    }, {
                      type: "string"
                    }]
                  }
                }
              }, {
                required: ["preferences"],
                properties: {
                  preferences: {
                    type: "array",
                    items: {
                      anyOf: [{
                        enum: Array.from(this._allProvidedPasteKinds.map(t => t.value))
                      }, {
                        type: "string"
                      }]
                    }
                  }
                }
              }]
            }
          }
        }
      }];
    }
  };
HQi.ID = "workbench.contrib.dropOrPasteIntoSchema", HQi = Ae([F(0, Nl), F(1, Dd)], HQi), Wo($Qi.ID, $Qi, Ho.Eventually), Wo(HQi.ID, HQi, Ho.Eventually), Ui.as(_p.Configuration).registerConfiguration(d9b), E(), nT(), Ve(), ss(), ds(), Xi(), Gs(), sa(), E(), _a(), Ve(), Un(), kt(), Xi(), au(), LEt(), Rs(), gze(), E(), Gd(), Mu(), Aze(), nT(), Ve(), EJ();
var O3I = "mcp.hosted_placement.client_probe",
  F3I = new Set(["unreachable", "inconclusive"]),
  B3I = new Set(["plugin"]),
  U3I = new Set(["custom"]);
function j3I(t) {
  return B3I.has(t) ? "yes" : U3I.has(t) ? "no" : "unknown";
}
function $3I(t, e) {
  const n = IG(t.url);
  return n !== void 0 && e.normalizedUrl !== void 0 && n === e.normalizedUrl;
}
function H3I(t) {
  return t !== void 0 && (t.type === "connected" || t.type === "needsAuth");
}