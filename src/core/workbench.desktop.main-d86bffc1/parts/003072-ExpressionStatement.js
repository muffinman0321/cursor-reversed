VH.ID = "terminal.suggest", VH = re([C(1, Tn), C(2, qt), C(3, wt), C(4, S_r)], VH), T4(VH.ID, VH), P9("\x1B[24~e", {
  when: he.and(Or.focus, he.equals("terminalShellType", "pwsh"), Or.terminalShellIntegrationEnabled, AE.negate(), he.equals("config.terminal.integrated.suggest.enabled", !0)),
  primary: Me.CtrlCmd | ve.Space,
  mac: {
    primary: Me.WinCtrl | ve.Space
  }
}), Yg({
  id: "workbench.action.terminal.configureSuggestSettings",
  title: De(10844, "Configure"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: Me.CtrlCmd | Me.Shift | ve.Comma,
    weight: 200
  },
  menu: {
    id: Le.MenubarTerminalSuggestStatusMenu,
    group: "right",
    order: 1
  },
  run: (e, t) => t.get(sg).openSettings({
    query: P$e
  })
}), eC({
  id: "workbench.action.terminal.requestCompletions",
  title: De(10845, "Request Completions"),
  keybinding: {
    primary: Me.CtrlCmd | ve.Space,
    mac: {
      primary: Me.WinCtrl | ve.Space
    },
    weight: 201,
    when: he.and(Or.focus, Or.suggestWidgetVisible.negate(), he.equals("config.terminal.integrated.suggest.enabled", !0))
  },
  run: e => VH.get(e)?.addon?.requestCompletions(!0)
}), eC({
  id: "workbench.action.terminal.resetSuggestWidgetSize",
  title: De(10846, "Reset Suggest Widget Size"),
  run: e => VH.get(e)?.addon?.resetWidgetSize()
}), eC({
  id: "workbench.action.terminal.selectPrevSuggestion",
  title: De(10847, "Select the Previous Suggestion"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.UpArrow,
    weight: 201,
    when: he.or(FQn.HasNavigated, he.equals("config.terminal.integrated.suggest.upArrowNavigatesHistory", !1))
  },
  run: e => VH.get(e)?.addon?.selectPreviousSuggestion()
}), eC({
  id: "workbench.action.terminal.selectPrevPageSuggestion",
  title: De(10848, "Select the Previous Page Suggestion"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.PageUp,
    weight: 201
  },
  run: e => VH.get(e)?.addon?.selectPreviousPageSuggestion()
}), eC({
  id: "workbench.action.terminal.selectNextSuggestion",
  title: De(10849, "Select the Next Suggestion"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.DownArrow,
    weight: 201
  },
  run: e => VH.get(e)?.addon?.selectNextSuggestion()
}), eC({
  id: "terminalSuggestToggleExplainMode",
  title: De(10850, "Suggest Toggle Explain Modes"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    weight: 201,
    primary: Me.CtrlCmd | ve.Slash
  },
  run: e => VH.get(e)?.addon?.toggleExplainMode()
}), eC({
  id: "workbench.action.terminal.suggestToggleDetailsFocus",
  title: De(10851, "Suggest Toggle Suggestion Focus"),
  f1: !1,
  precondition: mn.textInputFocus.negate(),
  keybinding: {
    weight: 200,
    primary: Me.CtrlCmd | Me.Alt | ve.Space,
    mac: {
      primary: Me.WinCtrl | Me.Alt | ve.Space
    }
  },
  run: e => VH.get(e)?.addon?.toggleSuggestionFocus()
}), eC({
  id: "workbench.action.terminal.suggestToggleDetails",
  title: De(10852, "Suggest Toggle Details"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.isOpen, Or.focus, Or.suggestWidgetVisible, FQn.HasFocusedSuggestion),
  keybinding: {
    weight: 402,
    primary: Me.CtrlCmd | ve.Space,
    secondary: [Me.CtrlCmd | ve.KeyI],
    mac: {
      primary: Me.WinCtrl | ve.Space,
      secondary: [Me.CtrlCmd | ve.KeyI]
    }
  },
  run: e => VH.get(e)?.addon?.toggleSuggestionDetails()
}), eC({
  id: "workbench.action.terminal.selectNextPageSuggestion",
  title: De(10853, "Select the Next Page Suggestion"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.PageDown,
    weight: 201
  },
  run: e => VH.get(e)?.addon?.selectNextPageSuggestion()
}), eC({
  id: "workbench.action.terminal.acceptSelectedSuggestion",
  title: De(10854, "Insert"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.Tab,
    weight: 201
  },
  menu: {
    id: Le.MenubarTerminalSuggestStatusMenu,
    order: 1,
    group: "left"
  },
  run: e => VH.get(e)?.addon?.acceptSelectedSuggestion()
}), eC({
  id: "workbench.action.terminal.acceptSelectedSuggestionEnter",
  title: De(10855, "Accept Selected Suggestion (Enter)"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.Enter,
    weight: 201,
    when: he.notEquals("config.terminal.integrated.suggest.runOnEnter", "ignore")
  },
  run: async e => VH.get(e)?.addon?.acceptSelectedSuggestion(void 0, !0)
}), eC({
  id: "workbench.action.terminal.hideSuggestWidget",
  title: De(10856, "Hide Suggest Widget"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.Escape,
    weight: 201
  },
  run: e => VH.get(e)?.addon?.hideSuggestWidget(!0)
}), eC({
  id: "workbench.action.terminal.hideSuggestWidgetAndNavigateHistory",
  title: De(10857, "Hide Suggest Widget and Navigate History"),
  f1: !1,
  precondition: he.and(he.or(Or.processSupported, Or.terminalHasBeenCreated), Or.focus, Or.isOpen, Or.suggestWidgetVisible),
  keybinding: {
    primary: ve.UpArrow,
    when: he.and(FQn.HasNavigated.negate(), he.equals("config.terminal.integrated.suggest.upArrowNavigatesHistory", !0)),
    weight: 202
  },
  run: e => {
    VH.get(e)?.addon?.hideSuggestWidget(!0), e.sendText("\x1B[A", !1);
  }
}), I(), we(), ga(), qn(), ut(), wi(), Bg(), tr(), Xa(), ms(), rg();
var BQn = class extends Ee {
  constructor(e, t, n, i, r) {
    if (super(), !Ho) return;
    const s = i.exeBasedExtensionTips;
    if (!s || !s.wsl) return;
    let o = r.onDidCreateInstance(async a => {
      async function c(u) {
        return (await e.getInstalled()).some(p => p.identifier.id === u);
      }
      if (!a.shellLaunchConfig.executable || du(a.shellLaunchConfig.executable).toLowerCase() !== "wsl.exe") return;
      o?.dispose(), o = void 0;
      const l = Object.keys(s.wsl.recommendations).find(u => s.wsl.recommendations[u].important);
      !l || (await c(l)) || n.prompt(_i.Info, k(10910, null, s.wsl.friendlyName), [{
        label: k(10911, null),
        run: () => {
          t.executeCommand(CWn, l);
        }
      }], {
        priority: Cy.OPTIONAL,
        neverShowAgain: {
          id: "terminalConfigHelper/launchRecommendationsIgnore",
          scope: mue.APPLICATION
        },
        onCancel: () => {}
      });
    });
  }
};
BQn.ID = "terminalWslRecommendation", BQn = re([C(0, KE), C(1, Wn), C(2, pi), C(3, Ko), C(4, Af)], BQn), ls(BQn.ID, BQn, ds.Eventually), I(), qn(), ut(), tr(), Na(), Tw(), wB(), E4(), Mpe(), I(), we(), t7n(), Na(), I();
function pxk(e, t, n = Date.now()) {
  if (!e?.enabled || !e.message || t?.actionTaken) return !1;
  const i = e.showCount ?? 0;
  if (i > 0 && t && t.shownCount >= i) return !1;
  const s = (e.showEveryHours ?? 0) * 60 * 60 * 1e3;
  return !(s > 0 && t && t.lastShownAtMs > 0 && n - t.lastShownAtMs < s);
}
function mxk(e, t = Date.now()) {
  return {
    shownCount: (e?.shownCount ?? 0) + 1,
    lastShownAtMs: t
  };
}
function gxk(e, t = Date.now()) {
  return {
    shownCount: e?.shownCount ?? 0,
    lastShownAtMs: e?.lastShownAtMs ?? t,
    actionTaken: !0
  };
}
function fxk(e, t) {
  return t ? `${e} [Shift+Tab]` : e;
}
Ks(), ea();
var Asn = class extends Ee {
  constructor(e, t, n, i) {
    super(), this._ctx = e, this._analyticsService = t, this._experimentService = n, this._reactiveStorageService = i, this._hintShown = !1, this._isFirstKeyPress = !0, this._decorationDisposable = this._register(new on());
  }
  static get(e) {
    return e.getContribution(Asn.ID);
  }
  xtermOpen(e) {
    const t = this._ctx.instance instanceof S9 ? this._ctx.instance : void 0;
    t && (t.shellLaunchConfig.isExtensionOwnedTerminal || t.shellLaunchConfig.isFeatureTerminal || (this._xterm = e, this._setupPromptListener()));
  }
  _setupPromptListener() {
    const e = this._ctx.instance.capabilities.get(2);
    e ? this._register(e.promptInputModel.onDidStartInput(() => this._onFirstPrompt())) : this._register(this._ctx.instance.capabilities.onDidAddCapability(t => {
      t.id === 2 && this._register(t.capability.promptInputModel.onDidStartInput(() => this._onFirstPrompt()));
    }));
  }
  _onFirstPrompt() {
    this._hintShown || setTimeout(() => this._tryShowHint(), 100);
  }
  _tryShowHint() {
    if (!this._hintShown) {
      if (this._xterm && this._xterm.raw.buffer.active.cursorX > 30) {
        this._hintShown = !0;
        return;
      }
      this._showHint();
    }
  }
  _getTipConfig() {
    return {
      enabled: this._experimentService.getExperimentParam("terminal_tip", "enabled", {
        disableExposureLog: !1
      }),
      message: this._experimentService.getExperimentParam("terminal_tip", "message", {
        disableExposureLog: !1
      }),
      action: this._experimentService.getExperimentParam("terminal_tip", "action", {
        disableExposureLog: !1
      }),
      showCount: this._experimentService.getExperimentParam("terminal_tip", "show_count", {
        disableExposureLog: !1
      }),
      showEveryHours: this._experimentService.getExperimentParam("terminal_tip", "show_every_hours", {
        disableExposureLog: !1
      })
    };
  }
  _userQualifiesForExperiment() {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.cliDetectionStatus;
    if (!e) return !1;
    const t = e.claudeStatus === "installed" || e.codexStatus === "installed",
      n = e.agentStatus === "installed";
    return t && !n;
  }
  _shouldShowTip() {
    if (!this._userQualifiesForExperiment()) return !1;
    const e = this._getTipConfig(),
      t = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState;
    return pxk(e, t);
  }
  _updateTipState() {
    const e = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState,
      t = mxk(e);
    this._reactiveStorageService.setApplicationUserPersistentStorage("terminalTipState", t);
  }
  _showHint() {
    if (!this._shouldShowTip()) {
      this._hintShown = !0;
      return;
    }
    const e = this._getTipConfig(),
      t = e.message;
    if (!this._xterm || !t) {
      this._hintShown = !0;
      return;
    }
    const n = !!e.action,
      i = fxk(t, n),
      r = this._xterm.raw.registerMarker();
    if (!r) {
      this._hintShown = !0;
      return;
    }
    if (this._register(r), this._decoration = this._xterm.raw.registerDecoration({
      marker: r,
      x: this._xterm.raw.buffer.active.cursorX + 1
    }), !this._decoration) {
      this._hintShown = !0;
      return;
    }
    this._decorationDisposable.value = this._decoration, this._register(this._decoration.onRender(o => {
      if (!this._hintElement && this._xterm) {
        this._hintElement = document.createElement("span"), this._hintElement.textContent = i, this._hintElement.style.opacity = "0.6", this._hintElement.style.fontStyle = "italic", this._hintElement.style.whiteSpace = "nowrap", this._hintElement.style.pointerEvents = "none", o.appendChild(this._hintElement);
        const a = this._xterm.getFont();
        a && (o.style.fontFamily = a.fontFamily, o.style.fontSize = a.fontSize + "px");
      }
    })), this._register(this._xterm.raw.onKey(() => {
      this._disposeDecoration();
    })), this._updateTipState();
    const s = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState;
    this._analyticsService.trackEvent("terminal_tip.shown", {
      message: t,
      hasAction: n,
      shownCount: s?.shownCount ?? 1
    }), e.action && (this._pendingAction = e.action, this._setupActionKeyListener()), this._hintShown = !0;
  }
  _disposeDecoration() {
    this._decorationDisposable.clear(), this._decoration = void 0, this._hintElement = void 0;
  }
  _setupActionKeyListener() {
    this._xterm && (this._isFirstKeyPress = !0, this._register(this._xterm.raw.onKey(({
      domEvent: e
    }) => {
      if (this._pendingAction) if (e.key === "Tab" && e.shiftKey && this._isFirstKeyPress) {
        e.preventDefault();
        const t = this._ctx.instance instanceof S9 ? this._ctx.instance : void 0;
        t && (t.sendText(this._pendingAction, !1), this._markActionTaken(this._pendingAction)), this._pendingAction = void 0, this._isFirstKeyPress = !1;
      } else (e.key !== "Tab" || !e.shiftKey) && (this._analyticsService.trackEvent("terminal_tip.dismissed", {}), this._pendingAction = void 0, this._isFirstKeyPress = !1);
    })));
  }
  _markActionTaken(e) {
    const t = this._reactiveStorageService.applicationUserPersistentStorage.terminalTipState,
      n = gxk(t);
    this._reactiveStorageService.setApplicationUserPersistentStorage("terminalTipState", n), this._analyticsService.trackEvent("terminal_tip.action_taken", {
      action: e
    });
  }
};
Asn.ID = "terminal.cursorCliPrompt", Asn = re([C(1, Yo), C(2, zr), C(3, Co)], Asn), T4(Asn.ID, Asn), Yg({
  id: "cursor.installCli",
  title: De(10694, "Install Cursor CLI"),
  f1: !Ho,
  category: Bm.actionCategory,
  run: async (e, t) => {
    const n = t.get(Co),
      i = t.get(pi);
    if (n.applicationUserPersistentStorage.cliDetectionStatus?.agentStatus === "installed") {
      i.info(k(10693, null));
      return;
    }
    const s = await e.service.createTerminal({
      location: Mf.Panel
    });
    e.service.setActiveInstance(s), await e.groupService.showPanel(!0), await s.focusWhenReady(), await s.runCommand("curl https://cursor.com/install -fsS | bash", !0);
  }
}), I(), E4(), I(), ti(), zy(), Jt(), xo(), Si(), eo(), we(), Sn(), nt(), ao(), Tw(), aZ(), Na(), ryn(), di(), acr(), OYt(), rl(), t7n(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), xy(), xo(), qn(), eo(), v0(), _0(), VY(), jg(), Si(), Yy(), Q$e(), bL(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Hf(), ti(), Si(), Ar(), Qt(), ho(), b_();
var k3m = Et("<div>"),
  w3m = Et("<span>"),
  vxk = Et("<div class=input-box-code-selection-collapse-toggle>"),
  eDa = To(!0),
  tDa = To(19),
  nDa = To(null),
  iDa = To(void 0);
function C3m(e) {
  const t = xr(),
    n = 12,
    i = Ug();
  i.set(eDa, !0), i.set(tDa, 19), i.set(nDa, null), i.set(iDa, void 0);
  const r = $a(i, eDa),
    s = $a(i, tDa),
    o = E => i.set(eDa, E),
    a = E => i.set(tDa, E),
    c = YYe(() => (() => {
      var E = k3m();
      return E.style.setProperty("width", "100%"), E.style.setProperty("height", "100%"), E.style.setProperty("box-sizing", "border-box"), E;
    })())(),
    l = He(() => e.text.split(`
`)),
    u = He(() => e.wrapLines ? l().length > e.wrapLines : !1),
    h = $a(i, nDa),
    p = E => i.set(nDa, E),
    g = $a(i, iDa),
    f = E => i.set(iDa, E);
  let v = 0;
  const b = ({
    editor: E,
    override: x,
    skipLayout: A
  }) => {
    if (!E) return;
    const M = E.getDomNode();
    if (!M) return;
    const D = E.getModel()?.getLineCount() || 1,
      L = E.getBottomForLineNumber(D);
    (v !== L || x) && (f(L), v = L, M.style.height = `${L}px`, A || E.layout());
  };
  sn(() => {
    const E = h();
    if (e.autoHeightForModelChanges && E) {
      const x = E?.onDidChangeModelContent(() => {
        b({
          editor: E,
          override: !1,
          skipLayout: !1
        });
      });
      Rn(() => {
        x && x.dispose();
      });
    }
    if (e.autoHeightForWordWrap && E) {
      const x = E?.onDidLayoutChange(() => {
        b({
          editor: E,
          override: !1,
          skipLayout: !0
        });
      });
      Rn(() => {
        x && x.dispose();
      });
    }
  }), sn(xv(() => e.editable, E => {
    const x = h();
    x && x.updateOptions({
      readOnly: !E
    });
  }));
  const y = He(() => e.isVisible ?? !0);
  sn(() => {
    if (!h() && y()) {
      let x = function () {
        let F = "abcdefghijklmnopqrstuvwxyz",
          H = "";
        for (let B = 0; B < 10; B++) H += F.charAt(Math.floor(Math.random() * F.length));
        return H;
      };
      var E = x;
      const A = {
          ...Kpe.getEditorOptions(t.configurationService),
          disableLayerHinting: !0,
          ...e.nonReactiveEditorOptions,
          readOnly: !e.editable
        },
        M = t.instantiationService.createInstance(Kpe, c, A, {
          overwriteIsSimpleWidget: e.isSimpleWidget
        }),
        D = t.languageService.createByLanguageNameOrFilepathOrFirstLine(e.language ?? null, e.resourceForLanguage ?? null, void 0);
      let L = Ae.parse(`aichat-code-block-anysphere://${x()}`);
      const O = t.modelService.createModel(l().join(`
`), D, L, !0, !0, !1);
      M.setModel(O), a(M.getOptions().get(54) + 6), p(M), e.setEditor && e.setEditor(M);
    } else if (h()) {
      const x = h()?.getModel();
      if (x) {
        const A = x.getValue(),
          M = l().join(`
`);
        M.startsWith(A) ? x.applyEdits([{
          range: {
            startLineNumber: x.getLineCount(),
            startColumn: x.getLineMaxColumn(x.getLineCount()),
            endLineNumber: x.getLineCount(),
            endColumn: x.getLineMaxColumn(x.getLineCount())
          },
          text: M.slice(A.length),
          forceMoveMarkers: !0
        }]) : x.setValue(M);
        const D = x.getLanguageId(),
          L = t.languageService.createByLanguageNameOrFilepathOrFirstLine(e.language ?? null, e.resourceForLanguage ?? null, void 0);
        D !== L.languageId && x.setLanguage(L);
      }
    }
  }), sn(() => {
    const E = h();
    E && (r() ? u() && (E.updateOptions({
      scrollbar: {
        vertical: "hidden",
        verticalScrollbarSize: 0,
        horizontal: "hidden",
        handleMouseWheel: !1,
        alwaysConsumeMouseWheel: !1,
        horizontalScrollbarSize: 0
      }
    }), E.setScrollTop(0), E.setScrollLeft(0)) : E.updateOptions({
      scrollbar: {
        vertical: "auto",
        verticalScrollbarSize: 10,
        horizontal: "auto",
        handleMouseWheel: !0,
        alwaysConsumeMouseWheel: !0,
        horizontalScrollbarSize: 10
      }
    }));
  }), sn(() => {
    const E = e.setEditor;
    Rn(() => {
      const x = h();
      x && (x.getModel()?.dispose(), x.dispose(), E && E(null));
    });
  }), sn(() => {
    const E = h(),
      x = e.highlightLines;
    if (E && x?.length) {
      const A = E.getModel();
      if (!A) return;
      const M = {
          isWholeLine: !0,
          className: "highlighted-line-background",
          description: "Highlighted line",
          stickiness: 1
        },
        D = x.map(L => ({
          range: {
            startLineNumber: L,
            startColumn: 1,
            endLineNumber: L,
            endColumn: 1
          },
          options: M
        }));
      A.deltaDecorations([], D);
    }
  }), sn(() => {
    const E = h();
    if (E && e.scrollOnlyWhenFocused) {
      const x = E.onDidFocusEditorWidget(() => {
          E.updateOptions({
            scrollbar: {
              vertical: "visible",
              horizontal: "visible",
              handleMouseWheel: !0
            }
          });
        }),
        A = E.onDidBlurEditorWidget(() => {
          E.updateOptions({
            scrollbar: {
              vertical: "hidden",
              horizontal: "hidden",
              handleMouseWheel: !1
            }
          });
        });
      E.updateOptions({
        scrollbar: {
          vertical: "hidden",
          horizontal: "hidden",
          handleMouseWheel: !1
        }
      }), Rn(() => {
        x.dispose(), A.dispose();
      });
    }
  }), sn(() => {
    const E = h();
    if (!E || !e.onFocus || !e.onBlur) return;
    const x = e.onFocus,
      A = e.onBlur,
      M = E.onDidFocusEditorWidget(() => {
        x?.();
      }),
      D = E.onDidBlurEditorWidget(() => {
        A?.();
      });
    Rn(() => {
      M.dispose(), D.dispose();
    });
  }), sn(() => {
    const E = h();
    if (!E || !e.onTextChange) return;
    const x = e.onTextChange,
      A = () => {
        const D = E.getValue();
        x?.(D);
      },
      M = E.onDidChangeModelContent(A);
    Rn(() => {
      M.dispose();
    });
  }), sn(() => {
    const E = h();
    if (!E || !e.onKeyDown) return;
    const x = e.onKeyDown,
      A = E.onKeyDown(M => {
        x?.(M, E);
      });
    Rn(() => {
      A.dispose();
    });
  });
  const w = He(() => {
    if (h()) return e.style && "height" in e.style ? e.style.height : g() ? `${g()}px` : e.wrapLines ? u() ? r() ? `${s() * n}px` : `${s() * Math.min(l().length + 1, e.wrapLines) + 10}px` : `${s() * l().length + 10}px` : `${s() * (l().length + 1) + 10}px`;
    const x = l().length || 1,
      A = s(),
      O = Math.round(A * 1.2) * x + 8;
    return e.wrapLines ? u() ? r() ? `${Math.round(s() * 1.2 * n + 8)}px` : `${Math.round(s() * 1.2 * Math.min(x + 1, e.wrapLines) + 8)}px` : `${O}px` : `${O}px`;
  });
  return (() => {
    var E = k3m();
    E.addEventListener("mouseleave", () => e.onMouseLeave?.()), E.addEventListener("mouseenter", () => e.onMouseEnter?.());
    var x = e.setContainerRef;
    return typeof x == "function" ? ou(x, E) : e.setContainerRef = E, Fe(E, c, null), Fe(E, _e(Dt, {
      get when() {
        return u();
      },
      get children() {
        var A = vxk();
        return A.addEventListener("click", () => {
          o(!r());
        }), Fe(A, _e(XT, {
          get children() {
            return [_e(Gd, {
              get when() {
                return r();
              },
              get children() {
                var M = w3m();
                return Dn(() => Ki(M, Ft.asClassName(Oe.chevronDown))), M;
              }
            }), _e(Gd, {
              get when() {
                return !r();
              },
              get children() {
                var M = w3m();
                return Dn(() => Ki(M, Ft.asClassName(Oe.chevronUp))), M;
              }
            })];
          }
        })), A;
      }
    }), null), Fe(E, () => e.children, null), Dn(A => {
      var M = `simple-code-render ${e.class}`,
        D = {
          position: "relative",
          "text-align": "left",
          ...e.style,
          height: w()
        };
      return M !== A.e && Ki(E, A.e = M), A.t = Oa(E, D, A.t), A;
    }, {
      e: void 0,
      t: void 0
    }), E;
  })();
}
I(), ut(), dn();
var uK;
(e => {
  e.promptBarVisible = new Mt("terminalPromptBarVisible", !1, k(10702, null)), e.promptBarCanCancelGeneration = new Mt("terminalPromptBarCanCancelGeneration", !1, k(10703, null)), e.promptBarCanRejectGeneration = new Mt("terminalPromptBarCanRejectGeneration", !1, k(10704, null));
})(uK || (uK = {}));
var _xk = Et('<div class="terminal-suggested-command-container show-only-on-hover-force"><div class=terminal-suggested-command-code>'),
  bxk = Et("<div class=terminal-prompt-bar-container><div class=terminal-prompt-bar-inner><div class=terminal-prompt-bar-input-row><div class=terminal-prompt-bar-input></div><div class=terminal-prompt-bar-close></div></div><div class=terminal-prompt-bar-actions-row><div class=terminal-prompt-bar-actions-spacer>"),
  yxk = Et("<div class=terminal-prompt-bar-chat-response>"),
  Sxk = VI(fIe);
function kxk(e, t, n) {
  return IS(() => _e(wxk, n), e, t);
}
function wxk(e) {
  const t = xr(),
    n = uK.promptBarVisible.bindTo(t.contextKeyService),
    i = uK.promptBarCanCancelGeneration.bindTo(t.contextKeyService),
    r = uK.promptBarCanRejectGeneration.bindTo(t.contextKeyService);
  Rn(() => {
    t.aiContextSessionService.removeContextSession(e.data.contextSessionUuid), n.reset(), i.reset(), r.reset();
  }), sn(() => {
    n.set(!0);
  });
  const [s] = Z$e(T_n, t.configurationService, lSi),
    o = He(() => e.data.queryHistory !== void 0),
    [a, c] = $t(!1);
  sn(() => {
    const z = e.data.plainText;
    t.aiContextSessionService.updateContextSession(e.data.contextSessionUuid, {
      input: {
        case: "terminal-cmd-k",
        query: z,
        instanceId: e.data.instanceId,
        queryHistory: e.data.queryHistory?.current,
        chatHistory: e.data.chatHistory?.current
      },
      removedIntentUuids: [],
      upsertedIntents: [],
      rerankEndpoint: Y => t.cmdKService.rerankTerminalCmdK(Y)
    });
  }), sn(() => {
    e.data.abortController === void 0 || e.data.abortController.signal.aborted ? c(!1) : c(!0);
  }), sn(() => {
    i.set(a());
  }), sn(() => {
    const z = !a() && e.data.suggestedCommand.length > 0 && !(o() && (e.data.plainText.length ?? 1) > 0);
    r.set(z);
  });
  function l(z) {
    const Y = z.charCodeAt(0);
    return z === `
` || z === "\r" || z === "	" || z === "\b" || Y >= 0 && Y <= 31 || Y >= 128 && Y <= 159 || Y === 8232 || Y === 8233 || Y >= 8203 && Y <= 8205;
  }
  function u(z) {
    let Y = "";
    for (let Z = 0; Z < z.length; Z++) l(z[Z]) || (Y += z[Z]);
    return Y;
  }
  sn(z => {
    if (s()) return;
    const Y = e.data.suggestedCommand,
      Z = e.data.commandLine,
      X = z && Z === z[1] ? z[0] : "";
    if (Y === X) return [Y, Z];
    if (Y.startsWith(X)) {
      let K = Y.slice(X.length);
      if (K = u(K), K.length === 0) return [Y, Z];
      e.terminalInstance.sendText(K, !1);
    } else {
      e.terminalInstance.sendText("\b".repeat(X.length), !1);
      let K = Y;
      if (K = u(K), K.length === 0) return [Y, Z];
      e.terminalInstance.sendText(K, !1);
    }
    return [Y, Z];
  });
  const h = () => {
      t.analyticsService.trackEvent("terminal.cmdk.close"), e.onClose();
    },
    p = [y_n],
    g = [{
      command: g8e,
      callback: z => {
        const Y = new Cu(z),
          Z = t.keybindingService.softDispatch(Y, Y.target, !0);
        if (Z.kind === 2) {
          for (const X of p) if (X === Z.commandId) return !0;
        }
        return !1;
      }
    }, {
      command: _8e,
      callback: z => e.data.suggestedCommand.length > 0 ? (j(), z.stopPropagation(), !0) : !1
    }, {
      command: fWi,
      callback: z => a() ? (t.commandService.executeCommand(S_n), z.stopPropagation(), !0) : e.data.suggestedCommand.length > 0 ? o() && e.data.plainText.length > 0 ? !1 : (t.commandService.executeCommand(cSi), z.stopPropagation(), !0) : !1
    }, {
      command: Q1e,
      callback: z => (h(), z.stopPropagation(), !0)
    }],
    [f, v] = $t(void 0),
    b = Bk(t.aiService.inprogressAIGenerations),
    y = He(() => b().find(z => z.generationUUID === f())),
    w = () => e.data.plainText.length === 0,
    E = async z => {
      if (t.tooltipService.registerEvent("terminal.cmdk.submit"), w()) return;
      t.analyticsService.trackEvent("terminal.cmdk.submit", {
        isQuickQuestion: z.chatMode
      });
      const Y = zn();
      t.cmdKService2.submitTerminalCmdK(e.data, e.setData, Y, {
        chatMode: z.chatMode
      }), v(Y);
    },
    x = _e(Dt, {
      get when() {
        return e.data.forceRerenderInputBox;
      },
      keyed: !0,
      children: z => _e(RYo, Fk(Kwn, {
        get composerDataHandle() {
          return t.composerDataService.selectedComposerHandle;
        },
        readonly: !1,
        supportsGit: !1,
        source: "terminal.cmdk",
        supportsLink: !1,
        useArrowsForHistory: !0,
        get initText() {
          return e.data.plainText;
        },
        get placeholder() {
          return o() || e.data.chatResponse ? "Add a follow-up" : "Command instructions";
        },
        get delegate() {
          return e.data.delegate;
        },
        get inputBoxDelegate() {
          return e.data.inputBoxDelegate;
        },
        editorConfig: () => ({
          ...Kfr(),
          namespace: "terminal-prompt-input" + e.data.uuid,
          onError: Y => {
            e.terminalLogService.error("Terminal prompt bar lexical error", Y);
          }
        }),
        setEditor: () => {},
        setText: Y => {
          e.setData("plainText", Y), t.aiService.setLastDraftMessage(Y);
        },
        setRichText: Y => {
          e.setData("richText", Y);
        },
        onSubmit: Y => {
          E({
            chatMode: Y.altKey
          });
        },
        setIsFocused: Y => {
          e.setData("isFocused", Y);
        },
        extraCommandListeners: g,
        get contextSessionUuid() {
          return e.data.contextSessionUuid;
        },
        disableSelectionCopyPaste: !0
      }))
    });
  let A;
  const [M, D] = $t(0);
  sn(() => {
    e.onDidChangeHeight && e.onDidChangeHeight(M());
  }), il(() => {
    const z = new ResizeObserver(Y => {
      for (const Z of Y) {
        const {
          height: X
        } = Z.contentRect;
        D(X);
      }
    });
    A && z.observe(A), Rn(() => {
      z.disconnect();
    });
  }), sn(() => {
    e.data.inputBoxDelegate.focus();
  });
  const [L, O] = $t(!1),
    [F, H] = $t(!1),
    [B, G] = $t(!1),
    j = () => {
      t.analyticsService.trackEvent("terminal.cmdk.run"), s() ? (e.terminalInstance.runCommand(e.data.suggestedCommand, !1), h()) : t.commandService.executeCommand(aSi);
    },
    q = He(() => a() ? `${Di ? "\u2318" : "ctrl+"}\u232B` : "Send \u23CE");
  return (() => {
    var z = bxk(),
      Y = z.firstChild,
      Z = Y.firstChild,
      X = Z.firstChild,
      K = X.nextSibling,
      Q = Z.nextSibling,
      te = Q.firstChild,
      ee = A;
    return typeof ee == "function" ? ou(ee, z) : A = z, Fe(Y, _e(Dt, {
      get when() {
        return Wr(() => e.data.suggestedCommand.length > 0)() && s();
      },
      get children() {
        var ne = _xk(),
          oe = ne.firstChild;
        return Fe(oe, _e(C3m, {
          get text() {
            return e.data.suggestedCommand;
          },
          language: "bash",
          isSimpleWidget: !1,
          autoHeightForModelChanges: !0,
          nonReactiveEditorOptions: {
            scrollbar: {
              horizontal: "visible",
              horizontalScrollbarSize: 6,
              ignoreVerticalScrolling: !0,
              vertical: "hidden"
            },
            wordWrap: "on",
            wordWrapOverride1: "on",
            wordWrapOverride2: "on",
            rulers: [],
            overviewRulerBorder: !1,
            overviewRulerLanes: 0,
            automaticLayout: !0
          }
        })), ne;
      }
    }), Z), Fe(X, x), Fe(K, _e($Ko, {
      onClick: () => h()
    })), Fe(Y, _e(Dt, {
      get when() {
        return e.data.chatResponse;
      },
      children: ne => (() => {
        var oe = yxk();
        return Fe(oe, _e(Sxk, {
          get rawText() {
            return ne();
          },
          get finished() {
            return !a();
          }
        })), oe;
      })()
    }), Q), Fe(Q, _e(XT, {
      get children() {
        return _e(Gd, {
          get when() {
            return a();
          },
          get children() {
            return [_e(GNp, {}), _e(ANp, {
              get queueGeneration() {
                return y();
              },
              hideDotsLoading: !1,
              isLoading: !0,
              spaceBelow: !0,
              get statusMessages() {
                return e.data.statusUpdate ? [e.data.statusUpdate] : void 0;
              },
              setIsUpsellFastRequestsShowing: O,
              setIsUpsellingUsageBasedPricing: H,
              setIsUpsellingHardLimit: G
            })];
          }
        });
      }
    }), te), Fe(Q, _e(S0, {
      get title() {
        return (e.data.isFocused ? "\u2325\u23CE " : "") + "Quick Question";
      },
      onClick: () => {
        E({
          chatMode: !0
        });
      },
      type: "secondary",
      get disabled() {
        return e.data.plainText.length === 0;
      },
      extras: {
        style: {
          "margin-right": "8px",
          "font-size": "10px",
          padding: "0px 4px"
        }
      }
    }), null), Fe(Q, _e(bv, {
      get codicon() {
        return a() ? Oe.debugStop : Oe.arrowUpTwo;
      },
      variant: "background",
      onClick: () => {
        a() ? t.commandService.executeCommand(S_n) : E({
          chatMode: !1
        });
      },
      get hintText() {
        return q();
      },
      class: "terminal-prompt-bar-icon-button",
      get disabled() {
        return !a() && e.data.plainText.length === 0;
      }
    }), null), Fe(Y, _e(Dt, {
      get when() {
        return a();
      },
      get children() {
        return [_e(Dt, {
          get when() {
            return L();
          },
          get children() {
            return _e(ONp, {
              setIsUpsellFastRequestsShowing: O,
              conciseMessage: !0
            });
          }
        }), _e(Dt, {
          get when() {
            return F();
          },
          get children() {
            return _e(FNp, {
              setIsUpsellingUsageBasedPricing: H
            });
          }
        }), _e(Dt, {
          get when() {
            return B();
          },
          get children() {
            return _e(BNp, {
              setIsUpsellingHardLimit: G
            });
          }
        })];
      }
    }), null), Fe(Y, _e(LOp, {
      style: {
        padding: "0px 0.5rem 0px 0.5rem"
      },
      get contextSessionUuid() {
        return e.data.contextSessionUuid;
      },
      bottomHeightWhenVisible: 6,
      collapseByDefault: !0
    }), null), z;
  })();
}