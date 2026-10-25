var Sya = class extends Ee {
  constructor() {
    super(), this.registerKeybindingsEditorActions();
  }
  registerKeybindingsEditorActions() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: hzS,
          title: De(8567, "Show System Keybindings"),
          menu: [{
            id: Le.EditorTitle,
            when: he.and(DB),
            group: "1_keyboard_preferences_actions"
          }]
        });
      }
      run(e, ...t) {
        const i = CRt(e, t)?.activeEditorPane;
        i instanceof qN && i.search("@source:system");
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: mzS,
          title: De(8568, "Show Extension Keybindings"),
          menu: [{
            id: Le.EditorTitle,
            when: he.and(DB),
            group: "1_keyboard_preferences_actions"
          }]
        });
      }
      run(e, ...t) {
        const i = CRt(e, t)?.activeEditorPane;
        i instanceof qN && i.search("@source:extension");
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: pzS,
          title: De(8569, "Show User Keybindings"),
          menu: [{
            id: Le.EditorTitle,
            when: he.and(DB),
            group: "1_keyboard_preferences_actions"
          }]
        });
      }
      run(e, ...t) {
        const i = CRt(e, t)?.activeEditorPane;
        i instanceof qN && i.search("@source:user");
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: PCm,
          title: k(8565, null),
          keybinding: {
            weight: 200,
            when: he.and(DB, x1r),
            primary: ve.Escape
          }
        });
      }
      run(e) {
        const t = e.get(hn).activeEditorPane;
        t instanceof qN && t.clearSearchResults();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: czS,
          title: k(8566, null),
          category: Kn.Preferences,
          menu: [{
            id: Le.CommandPalette,
            when: he.and(DB)
          }]
        });
      }
      run(e) {
        const t = e.get(hn).activeEditorPane;
        t instanceof qN && t.clearKeyboardShortcutSearchHistory();
      }
    })), rs.registerCommandAndKeybindingRule({
      id: A1r,
      weight: 200,
      when: he.and(DB, sFe, FKn.toNegated()),
      primary: ve.Enter,
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.defineKeybinding(n.activeKeybindingEntry, !1);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: OCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: Js(Pd, Me.CtrlCmd | ve.KeyA),
      mac: {
        primary: Js(Th, Me.CtrlCmd | ve.KeyA)
      },
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.defineKeybinding(n.activeKeybindingEntry, !0);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: FCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: Js(Pd, Me.CtrlCmd | ve.KeyE),
      mac: {
        primary: Js(Th, Me.CtrlCmd | ve.KeyE)
      },
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.activeKeybindingEntry.keybindingItem.keybinding && n.defineWhenExpression(n.activeKeybindingEntry);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: BCm,
      weight: 200,
      when: he.and(DB, sFe, VU.toNegated()),
      primary: ve.Delete,
      mac: {
        primary: Me.CtrlCmd | ve.Backspace
      },
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.removeKeybinding(n.activeKeybindingEntry);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: UCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: 0,
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.resetKeybinding(n.activeKeybindingEntry);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: azS,
      weight: 200,
      when: he.and(DB),
      primary: Me.CtrlCmd | ve.KeyF,
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.focusSearch();
      }
    }), rs.registerCommandAndKeybindingRule({
      id: LCm,
      weight: 200,
      when: he.and(DB, x1r),
      primary: Me.Alt | ve.KeyK,
      mac: {
        primary: Me.CtrlCmd | Me.Alt | ve.KeyK
      },
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.recordSearchKeys();
      }
    }), rs.registerCommandAndKeybindingRule({
      id: NCm,
      weight: 200,
      when: he.and(DB),
      primary: Me.Alt | ve.KeyP,
      mac: {
        primary: Me.CtrlCmd | Me.Alt | ve.KeyP
      },
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.toggleSortByPrecedence();
      }
    }), rs.registerCommandAndKeybindingRule({
      id: GCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: 0,
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.showSimilarKeybindings(n.activeKeybindingEntry);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: $Cm,
      weight: 200,
      when: he.and(DB, sFe, FKn.negate()),
      primary: Me.CtrlCmd | ve.KeyC,
      handler: async (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && (await n.copyKeybinding(n.activeKeybindingEntry));
      }
    }), rs.registerCommandAndKeybindingRule({
      id: HCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: 0,
      handler: async (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && (await n.copyKeybindingCommand(n.activeKeybindingEntry));
      }
    }), rs.registerCommandAndKeybindingRule({
      id: WCm,
      weight: 200,
      when: he.and(DB, sFe),
      primary: 0,
      handler: async (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && (await n.copyKeybindingCommandTitle(n.activeKeybindingEntry));
      }
    }), rs.registerCommandAndKeybindingRule({
      id: dzS,
      weight: 200,
      when: he.and(DB, x1r),
      primary: Me.CtrlCmd | ve.DownArrow,
      handler: (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.focusKeybindings();
      }
    }), rs.registerCommandAndKeybindingRule({
      id: uzS,
      weight: 200,
      when: he.and(DB, FKn, Um.Visible.toNegated()),
      primary: ve.Escape,
      handler: async (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.rejectWhenExpression(n.activeKeybindingEntry);
      }
    }), rs.registerCommandAndKeybindingRule({
      id: lzS,
      weight: 200,
      when: he.and(DB, FKn, Um.Visible.toNegated()),
      primary: ve.Enter,
      handler: async (e, t) => {
        const n = e.get(hn).activeEditorPane;
        n instanceof qN && n.acceptWhenExpression(n.activeKeybindingEntry);
      }
    });
  }
};
Sya.ID = "workbench.contrib.keybindingsEditorActions", ls(Sya.ID, Sya, ds.BlockStartup), I(), Hr(), ut(), Uu(), ni(), dn(), wm(), Em(), pr(), W0(), zXt(), Nc(), $i(), Gc(), I(), Jt(), gS(), jg(), tg(), zo(), gn(), Lr(), ii(), Ct(), Ag(), Hr(), we(), qn(), Qt(), ut(), dn(), nt(), Xn(), Vn(), oc(), us(), Ar(), BA(), I(), qn(), ut();
var uKS = ["files.autoSave", "editor.fontSize", "editor.fontFamily", "editor.tabSize", "editor.renderWhitespace", "editor.cursorStyle", "editor.multiCursorModifier", "editor.insertSpaces", "editor.wordWrap", "files.exclude", "files.associations", "workbench.editor.enablePreview"];
function dKS(e) {
  return {
    id: "commonlyUsed",
    label: k(8675, null),
    settings: e?.commonlyUsed ?? uKS
  };
}
var p0m = {
    id: "root",
    label: "root",
    children: [{
      id: "ai",
      label: "Cursor",
      settings: ["cursor.*"]
    }, {
      id: "editor",
      label: k(8676, null),
      settings: ["editor.*"],
      children: [{
        id: "editor/cursor",
        label: k(8677, null),
        settings: ["editor.cursor*"]
      }, {
        id: "editor/find",
        label: k(8678, null),
        settings: ["editor.find.*"]
      }, {
        id: "editor/font",
        label: k(8679, null),
        settings: ["editor.font*"]
      }, {
        id: "editor/format",
        label: k(8680, null),
        settings: ["editor.format*"]
      }, {
        id: "editor/diffEditor",
        label: k(8681, null),
        settings: ["diffEditor.*"]
      }, {
        id: "editor/multiDiffEditor",
        label: k(8682, null),
        settings: ["multiDiffEditor.*"]
      }, {
        id: "editor/minimap",
        label: k(8683, null),
        settings: ["editor.minimap.*"]
      }, {
        id: "editor/suggestions",
        label: k(8684, null),
        settings: ["editor.*suggest*"]
      }, {
        id: "editor/files",
        label: k(8685, null),
        settings: ["files.*"]
      }]
    }, {
      id: "workbench",
      label: k(8686, null),
      settings: ["workbench.*"],
      children: [{
        id: "workbench/appearance",
        label: k(8687, null),
        settings: ["workbench.activityBar.*", "workbench.*color*", "workbench.fontAliasing", "workbench.iconTheme", "workbench.sidebar.location", "workbench.*.visible", "workbench.tips.enabled", "workbench.tree.*", "workbench.view.*"]
      }, {
        id: "workbench/breadcrumbs",
        label: k(8688, null),
        settings: ["breadcrumbs.*"]
      }, {
        id: "workbench/editor",
        label: k(8689, null),
        settings: ["workbench.editor.*"]
      }, {
        id: "workbench/settings",
        label: k(8690, null),
        settings: ["workbench.settings.*"]
      }, {
        id: "workbench/zenmode",
        label: k(8691, null),
        settings: ["zenmode.*"]
      }, {
        id: "workbench/screencastmode",
        label: k(8692, null),
        settings: ["screencastMode.*"]
      }]
    }, {
      id: "window",
      label: k(8693, null),
      settings: ["window.*"],
      children: [{
        id: "window/newWindow",
        label: k(8694, null),
        settings: ["window.*newwindow*"]
      }]
    }, {
      id: "features",
      label: k(8695, null),
      children: [{
        id: "features/accessibilitySignals",
        label: k(8696, null),
        settings: ["accessibility.signal*"]
      }, {
        id: "features/accessibility",
        label: k(8697, null),
        settings: ["accessibility.*"]
      }, {
        id: "features/explorer",
        label: k(8698, null),
        settings: ["explorer.*", "outline.*"]
      }, {
        id: "features/search",
        label: k(8699, null),
        settings: ["search.*"]
      }, {
        id: "features/debug",
        label: k(8700, null),
        settings: ["debug.*", "launch"]
      }, {
        id: "features/testing",
        label: k(8701, null),
        settings: ["testing.*"]
      }, {
        id: "features/scm",
        label: k(8702, null),
        settings: ["scm.*"]
      }, {
        id: "features/extensions",
        label: k(8703, null),
        settings: ["extensions.*"]
      }, {
        id: "features/terminal",
        label: k(8704, null),
        settings: ["terminal.*"]
      }, {
        id: "features/task",
        label: k(8705, null),
        settings: ["task.*"]
      }, {
        id: "features/problems",
        label: k(8706, null),
        settings: ["problems.*"]
      }, {
        id: "features/output",
        label: k(8707, null),
        settings: ["output.*"]
      }, {
        id: "features/comments",
        label: k(8708, null),
        settings: ["comments.*"]
      }, {
        id: "features/remote",
        label: k(8709, null),
        settings: ["remote.*"]
      }, {
        id: "features/timeline",
        label: k(8710, null),
        settings: ["timeline.*"]
      }, {
        id: "features/notebook",
        label: k(8711, null),
        settings: ["notebook.*", "interactiveWindow.*"]
      }, {
        id: "features/mergeEditor",
        label: k(8712, null),
        settings: ["mergeEditor.*"]
      }]
    }, {
      id: "application",
      label: k(8713, null),
      children: [{
        id: "application/http",
        label: k(8714, null),
        settings: ["http.*"]
      }, {
        id: "application/keyboard",
        label: k(8715, null),
        settings: ["keyboard.*"]
      }, {
        id: "application/update",
        label: k(8716, null),
        settings: ["update.*"]
      }, {
        id: "application/telemetry",
        label: k(8717, null),
        settings: ["telemetry.*"]
      }, {
        id: "application/experimental",
        label: k(8718, null),
        settings: ["application.experimental.*"]
      }, {
        id: "application/other",
        label: k(8719, null),
        settings: ["application.*"],
        hide: Ho
      }]
    }, {
      id: "security",
      label: k(8720, null),
      settings: ["security.*"],
      children: [{
        id: "security/workspace",
        label: k(8721, null),
        settings: ["security.workspace.*"]
      }]
    }]
  },
  m0m = new Set();
["css", "html", "scss", "less", "json", "js", "ts", "ie", "id", "php", "scm"].forEach(e => m0m.add(e));
var Cnn = new Map();
Cnn.set("power shell", "PowerShell"), Cnn.set("powershell", "PowerShell"), Cnn.set("javascript", "JavaScript"), Cnn.set("typescript", "TypeScript"), Cnn.set("github", "GitHub"), I(), sMe(), Jt(), cw(), jg(), S$(), gS(), sG(), m6e(), NV(), vXe(), $U(), jMe(), Bue(), eTi(), GU(), zo(), br(), Si(), ii(), Ct(), Hr(), we(), qn(), Ls(), Ir(), Qt(), P5(), El(), ut(), Lp(), wi(), Sn(), dn(), ka(), yu(), nt(), ao(), Em(), lo(), Xa(), ap(), rf(), oc(), us(), SC(), jr(), mc(), QS(), I(), Jt(), jg(), Rb(), gn(), kg(), Hr(), we(), El(), ut(), wi(), yu();
var PGe = ze,
  U1r = class {
    constructor(e, t, n, i, r) {
      this.configurationService = t, this.hoverService = n, this.languageService = i, this.commandService = r, this.isolatedIndicators = [], this.keybindingListeners = new We(), this.focusedIndex = 0, this.defaultHoverOptions = {
        trapFocus: !0,
        position: {
          hoverPosition: Al.BELOW
        },
        appearance: {
          showPointer: !0,
          compact: !1
        }
      }, this.indicatorsContainerElement = Ze(e, PGe(".setting-indicators-container")), this.indicatorsContainerElement.style.display = "inline", this.previewIndicator = this.createPreviewIndicator(), this.isolatedIndicators = [this.previewIndicator], this.workspaceTrustIndicator = this.createWorkspaceTrustIndicator(), this.scopeOverridesIndicator = this.createScopeOverridesIndicator(), this.defaultOverrideIndicator = this.createDefaultOverrideIndicator(), this.parenthesizedIndicators = [this.workspaceTrustIndicator, this.scopeOverridesIndicator, this.defaultOverrideIndicator];
    }
    addHoverDisposables(e, t, n) {
      e.clear();
      const i = e.add(new sc(() => {
        const r = n(!1);
        r && e.add(r);
      }, this.configurationService.getValue("workbench.hover.delay")));
      e.add(Yt(t, On.MOUSE_OVER, () => {
        i.isScheduled() || i.schedule();
      })), e.add(Yt(t, On.MOUSE_LEAVE, () => {
        i.cancel();
      })), e.add(Yt(t, On.KEY_DOWN, r => {
        const s = new Cu(r);
        if (s.equals(ve.Space) || s.equals(ve.Enter)) {
          const o = n(!0);
          o && e.add(o), r.preventDefault();
        }
      }));
    }
    createWorkspaceTrustIndicator() {
      const e = new We(),
        t = PGe("span.setting-indicator.setting-item-workspace-trust"),
        n = e.add(new xWe(t));
      n.text = "$(shield) " + k(8634, null);
      const i = k(8635, null),
        r = s => this.hoverService.showInstantHover({
          ...this.defaultHoverOptions,
          content: i,
          target: t,
          actions: [{
            label: k(8636, null),
            commandId: "workbench.trust.manage",
            run: o => {
              this.commandService.executeCommand("workbench.trust.manage");
            }
          }]
        }, s);
      return this.addHoverDisposables(e, t, r), {
        element: t,
        label: n,
        disposables: e
      };
    }
    createScopeOverridesIndicator() {
      const e = new We(),
        t = PGe("span.setting-item-overrides"),
        n = e.add(new xWe(t));
      return {
        element: t,
        label: n,
        disposables: e
      };
    }
    createDefaultOverrideIndicator() {
      const e = new We(),
        t = PGe("span.setting-indicator.setting-item-default-overridden"),
        n = e.add(new xWe(t));
      return n.text = k(8637, null), {
        element: t,
        label: n,
        disposables: e
      };
    }
    createPreviewIndicator() {
      const e = new We(),
        t = PGe("span.setting-indicator.setting-item-preview"),
        n = e.add(new xWe(t));
      return {
        element: t,
        label: n,
        disposables: e
      };
    }
    render() {
      this.indicatorsContainerElement.innerText = "", this.indicatorsContainerElement.style.display = "none";
      const e = this.isolatedIndicators.filter(n => n.element.style.display !== "none");
      if (e.length) {
        this.indicatorsContainerElement.style.display = "inline";
        for (let n = 0; n < e.length; n++) Ze(this.indicatorsContainerElement, e[n].element);
      }
      const t = this.parenthesizedIndicators.filter(n => n.element.style.display !== "none");
      if (t.length) {
        this.indicatorsContainerElement.style.display = "inline", Ze(this.indicatorsContainerElement, PGe("span", void 0, "("));
        for (let n = 0; n < t.length - 1; n++) Ze(this.indicatorsContainerElement, t[n].element), Ze(this.indicatorsContainerElement, PGe("span.comma", void 0, " \u2022 "));
        Ze(this.indicatorsContainerElement, t[t.length - 1].element), Ze(this.indicatorsContainerElement, PGe("span", void 0, ")"));
      }
      this.resetIndicatorNavigationKeyBindings([...e, ...t]);
    }
    resetIndicatorNavigationKeyBindings(e) {
      if (this.keybindingListeners.clear(), this.indicatorsContainerElement.role = e.length >= 1 ? "toolbar" : "button", !e.length) return;
      const t = e[0].focusElement ?? e[0].element;
      t.tabIndex = 0, this.keybindingListeners.add(Yt(this.indicatorsContainerElement, "keydown", n => {
        const i = new Cu(n);
        let r = !0;
        if (i.equals(ve.Home)) this.focusIndicatorAt(e, 0);else if (i.equals(ve.End)) this.focusIndicatorAt(e, e.length - 1);else if (i.equals(ve.RightArrow)) {
          const s = (this.focusedIndex + 1) % e.length;
          this.focusIndicatorAt(e, s);
        } else if (i.equals(ve.LeftArrow)) {
          const s = this.focusedIndex ? this.focusedIndex - 1 : e.length - 1;
          this.focusIndicatorAt(e, s);
        } else r = !1;
        r && (n.preventDefault(), n.stopPropagation());
      }));
    }
    focusIndicatorAt(e, t) {
      if (t === this.focusedIndex) return;
      const n = e[t],
        i = n.focusElement ?? n.element;
      i.tabIndex = 0, i.focus();
      const r = e[this.focusedIndex],
        s = r.focusElement ?? r.element;
      s.tabIndex = -1, this.focusedIndex = t;
    }
    updateWorkspaceTrust(e) {
      this.workspaceTrustIndicator.element.style.display = e.isUntrusted ? "inline" : "none", this.render();
    }
    updateSyncIgnored(e, t) {}
    updatePreviewIndicator(e) {
      const t = e.tags?.has("preview"),
        n = e.tags?.has("experimental");
      this.previewIndicator.element.style.display = t || n ? "inline" : "none", this.previewIndicator.label.text = k(t ? 8638 : 8639, null);
      const i = t ? KCm : YCm,
        r = s => this.hoverService.showInstantHover({
          ...this.defaultHoverOptions,
          content: i,
          target: this.previewIndicator.element
        }, s);
      this.addHoverDisposables(this.previewIndicator.disposables, this.previewIndicator.element, r), this.render();
    }
    getInlineScopeDisplayText(e) {
      const [t, n] = e.split(":"),
        i = k(t === "user" ? 8640 : t === "workspace" ? 8641 : 8642, null);
      return n ? `${this.languageService.getLanguageName(n)} > ${i}` : i;
    }
    dispose() {
      this.keybindingListeners.dispose();
      for (const e of this.isolatedIndicators) e.disposables.dispose();
      for (const e of this.parenthesizedIndicators) e.disposables.dispose();
    }
    updateScopeOverrides(e, t, n) {
      if (this.scopeOverridesIndicator.disposables.clear(), this.scopeOverridesIndicator.element.innerText = "", this.scopeOverridesIndicator.element.style.display = "none", this.scopeOverridesIndicator.focusElement = this.scopeOverridesIndicator.element, e.hasPolicyValue) {
        this.scopeOverridesIndicator.element.style.display = "inline", this.scopeOverridesIndicator.element.classList.add("setting-indicator"), this.scopeOverridesIndicator.label.text = "$(briefcase) " + k(8643, null);
        const i = k(8644, null),
          r = s => this.hoverService.showInstantHover({
            ...this.defaultHoverOptions,
            content: i,
            actions: [{
              label: k(8645, null),
              commandId: "_settings.action.viewPolicySettings",
              run: o => {
                n.fire(`@${vnn}`);
              }
            }],
            target: this.scopeOverridesIndicator.element
          }, s);
        this.addHoverDisposables(this.scopeOverridesIndicator.disposables, this.scopeOverridesIndicator.element, r);
      } else if (e.settingsTarget === 3 && this.configurationService.isSettingAppliedForAllProfiles(e.setting.key)) {
        this.scopeOverridesIndicator.element.style.display = "inline", this.scopeOverridesIndicator.element.classList.add("setting-indicator"), this.scopeOverridesIndicator.label.text = k(8646, null);
        const i = k(8647, null),
          r = s => this.hoverService.showInstantHover({
            ...this.defaultHoverOptions,
            content: i,
            target: this.scopeOverridesIndicator.element
          }, s);
        this.addHoverDisposables(this.scopeOverridesIndicator.disposables, this.scopeOverridesIndicator.element, r);
      } else if (e.overriddenScopeList.length || e.overriddenDefaultsLanguageList.length) if (e.overriddenScopeList.length === 1 && !e.overriddenDefaultsLanguageList.length) {
        this.scopeOverridesIndicator.element.style.display = "inline", this.scopeOverridesIndicator.element.classList.remove("setting-indicator");
        const i = e.isConfigured ? k(8648, null) : k(8649, null);
        this.scopeOverridesIndicator.label.text = `${i} `;
        const r = e.overriddenScopeList[0],
          s = Ze(this.scopeOverridesIndicator.element, PGe("a.modified-scope", void 0, this.getInlineScopeDisplayText(r)));
        s.tabIndex = -1, this.scopeOverridesIndicator.focusElement = s;
        const o = a => {
          const [c, l] = r.split(":");
          t.fire({
            settingKey: e.setting.key,
            scope: c,
            language: l
          }), a.preventDefault(), a.stopPropagation();
        };
        this.scopeOverridesIndicator.disposables.add(Yt(s, On.CLICK, a => {
          o(a);
        })), this.scopeOverridesIndicator.disposables.add(Yt(s, On.KEY_DOWN, a => {
          const c = new Cu(a);
          (c.equals(ve.Space) || c.equals(ve.Enter)) && o(a);
        }));
      } else {
        this.scopeOverridesIndicator.element.style.display = "inline", this.scopeOverridesIndicator.element.classList.add("setting-indicator");
        const i = e.isConfigured ? k(8650, null) : k(8651, null);
        this.scopeOverridesIndicator.label.text = i;
        let r = "";
        if (e.overriddenScopeList.length) {
          r = e.isConfigured ? k(8652, null) : k(8653, null);
          for (const a of e.overriddenScopeList) {
            const c = this.getInlineScopeDisplayText(a);
            r += `
- [${c}](${encodeURIComponent(a)} "${hKS(a, this.languageService)}")`;
          }
        }
        if (e.overriddenDefaultsLanguageList.length) {
          r && (r += `

`);
          const o = k(8654, null);
          r += o;
          for (const a of e.overriddenDefaultsLanguageList) {
            const c = this.languageService.getLanguageName(a);
            r += `
- [${c}](${encodeURIComponent(`default:${a}`)} "${c}")`;
          }
        }
        const s = {
          value: r,
          isTrusted: !1,
          supportHtml: !1
        };
        this.scopeOverridesIndicator.disposables.add(this.hoverService.setupDelayedHover(this.scopeOverridesIndicator.element, () => ({
          ...this.defaultHoverOptions,
          content: s,
          linkHandler: o => {
            const [a, c] = decodeURIComponent(o).split(":");
            t.fire({
              settingKey: e.setting.key,
              scope: a,
              language: c
            });
          }
        }), {
          setupKeyboardEvents: !0
        }));
      }
      this.render();
    }
    updateDefaultOverrideIndicator(e) {
      this.defaultOverrideIndicator.element.style.display = "none";
      let t = g0m(e);
      if (t !== void 0) {
        this.defaultOverrideIndicator.element.style.display = "inline", this.defaultOverrideIndicator.disposables.clear(), Array.isArray(t) && t.length === 1 && (t = t[0]);
        let n;
        Array.isArray(t) ? (t = t.map(r => `\`${r}\``), n = k(8656, null, t.slice(0, -1).join(", ") + " & " + t.slice(-1))) : n = k(8655, null, t);
        const i = r => this.hoverService.showInstantHover({
          content: new Lc().appendMarkdown(n),
          target: this.defaultOverrideIndicator.element,
          position: {
            hoverPosition: Al.BELOW
          },
          appearance: {
            showPointer: !0,
            compact: !1
          }
        }, r);
        this.addHoverDisposables(this.defaultOverrideIndicator.disposables, this.defaultOverrideIndicator.element, i);
      }
      this.render();
    }
  };
U1r = re([C(1, Une), C(2, _a), C(3, gc), C(4, Wn)], U1r);
function g0m(e) {
  let t;
  const n = e.defaultValueSource;
  if (n) if (n instanceof Map) {
    t = [];
    for (const [, i] of n) {
      const r = typeof i != "string" ? i.displayName ?? i.id : i;
      t.includes(r) || t.push(r);
    }
  } else typeof n == "string" ? t = n : t = n.displayName ?? n.id;
  return t;
}
function hKS(e, t) {
  const [n, i] = e.split(":"),
    r = k(n === "user" ? 8657 : n === "workspace" ? 8658 : 8659, null);
  return i ? k(8660, null, r, t.getLanguageName(i)) : r;
}
function pKS(e, t) {
  const [n, i] = e.split(":"),
    r = k(n === "user" ? 8661 : n === "workspace" ? 8662 : 8663, null);
  return i ? k(8664, null, r.toLowerCase(), t.getLanguageName(i)) : r;
}
function mKS(e, t, n, i) {
  const r = [];
  if (e.tags?.has("preview") ? r.push(k(8665, null)) : e.tags?.has("experimental") && r.push(k(8666, null)), e.isUntrusted && r.push(k(8667, null)), e.hasPolicyValue) r.push(k(8668, null));else if (e.settingsTarget === 3 && t.isSettingAppliedForAllProfiles(e.setting.key)) r.push(k(8669, null));else {
    const c = e.isConfigured ? k(8670, null) : k(8671, null),
      l = e.overriddenScopeList.map(u => pKS(u, i)).join(", ");
    e.overriddenScopeList.length && r.push(`${c} ${l}`);
  }
  let s = g0m(e);
  if (s !== void 0) {
    Array.isArray(s) && s.length === 1 && (s = s[0]);
    let c;
    Array.isArray(s) ? c = k(8673, null, s.slice(0, -1).join(", ") + " & " + s.slice(-1)) : c = k(8672, null, s), r.push(c);
  }
  const o = e.overriddenDefaultsLanguageList.map(c => i.getLanguageName(c)).join(", ");
  if (e.overriddenDefaultsLanguageList.length) {
    const c = k(8674, null, o);
    r.push(c);
  }
  return r.join(". ");
}
I(), br(), Ls(), Ir(), Qt(), QS(), jr(), we(), Ct(), _h(), El(), pr(), py(), Xa();
var gKS = class {
    set(e, t) {
      this.pending = {
        anchor: e,
        model: t
      };
    }
    has() {
      return this.pending !== void 0;
    }
    take(e) {
      const t = this.pending;
      return this.pending = void 0, t?.model === e ? t.anchor : void 0;
    }
  },
  kya = class extends Ee {
    constructor(e) {
      super(), this._tabbable = !1, this._onDidChangeTabbable = this._register(new be()), this.onDidChangeTabbable = this._onDidChangeTabbable.event, this.id = e;
    }
    get tabbable() {
      return this._tabbable;
    }
    set tabbable(e) {
      this._tabbable = e, this._onDidChangeTabbable.fire();
    }
  },
  K4 = class extends kya {
    constructor(e, t, n, i, r) {
      super(e), this._childSettingKeys = new Set(), this._children = [], this.count = t, this.label = n, this.level = i, this.isFirstGroup = r;
    }
    get children() {
      return this._children;
    }
    set children(e) {
      this._children = e, this._childSettingKeys = new Set(), this._children.forEach(t => {
        t instanceof Jne && this._childSettingKeys.add(t.setting.key);
      });
    }
    containsSetting(e) {
      return this._childSettingKeys.has(e);
    }
  },
  wya = class extends kya {
    constructor(e, t) {
      super(e), this.extensionIds = t;
    }
  },
  f0m = class W8a extends kya {
    constructor(t, n, i, r, s, o, a, c, l) {
      super(vKS(n.id + "_" + t.key)), this.settingsTarget = i, this.isWorkspaceTrusted = r, this.languageFilter = s, this.languageService = o, this.productService = a, this.userDataProfileService = c, this.configurationService = l, this._displayCategory = null, this._displayLabel = null, this.isConfigured = !1, this.isUntrusted = !1, this.hasPolicyValue = !1, this.overriddenScopeList = [], this.overriddenDefaultsLanguageList = [], this.languageOverrideValues = new Map(), this.setting = t, this.parent = n, this.initSettingDescription(), this.initSettingValueType();
    }
    get displayCategory() {
      return this._displayCategory || this.initLabels(), this._displayCategory;
    }
    get displayLabel() {
      return this._displayLabel || this.initLabels(), this._displayLabel;
    }
    initLabels() {
      if (this.setting.title) {
        this._displayLabel = this.setting.title, this._displayCategory = this.setting.categoryLabel ?? null;
        return;
      }
      const t = _0m(this.setting.key, this.parent.id, this.setting.isLanguageTagSetting);
      this._displayLabel = t.label, this._displayCategory = t.category;
    }
    initSettingDescription() {
      if (this.setting.description.length > W8a.MAX_DESC_LINES) {
        const t = this.setting.description.slice(0, W8a.MAX_DESC_LINES);
        t.push("[...]"), this.description = t.join(`
`);
      } else this.description = this.setting.description.join(`
`);
    }
    initSettingValueType() {
      if (bKS(this.setting, this.productService)) this.valueType = Dy.ExtensionToggle;else if (this.setting.enum && (!this.setting.type || CKS(this.setting.type))) this.valueType = Dy.Enum;else if (this.setting.type === "string") this.setting.editPresentation === hss.Multiline ? this.valueType = Dy.MultilineString : this.valueType = Dy.String;else if (yKS(this.setting)) this.valueType = Dy.Exclude;else if (SKS(this.setting)) this.valueType = Dy.Include;else if (this.setting.type === "integer") this.valueType = Dy.Integer;else if (this.setting.type === "number") this.valueType = Dy.Number;else if (this.setting.type === "boolean") this.valueType = Dy.Boolean;else if (this.setting.type === "array" && this.setting.arrayItemType && ["string", "enum", "number", "integer"].includes(this.setting.arrayItemType)) this.valueType = Dy.Array;else if (Array.isArray(this.setting.type) && this.setting.type.includes(Dy.Null) && this.setting.type.length === 2) this.setting.type.includes(Dy.Integer) ? this.valueType = Dy.NullableInteger : this.setting.type.includes(Dy.Number) ? this.valueType = Dy.NullableNumber : this.valueType = Dy.Complex;else {
        const t = wKS(this.setting);
        t ? this.setting.allKeysAreBoolean ? this.valueType = Dy.BooleanObject : t === "simple" ? this.valueType = Dy.Object : this.valueType = Dy.ComplexObject : this.setting.isLanguageTagSetting ? this.valueType = Dy.LanguageTag : this.valueType = Dy.Complex;
      }
    }
    inspectSelf() {
      const t = this.getTargetToInspect(this.setting),
        n = v0m(this.setting.key, t, this.languageFilter, this.configurationService);
      this.update(n, this.isWorkspaceTrusted);
    }
    getTargetToInspect(t) {
      return !this.userDataProfileService.currentProfile.isDefault && !this.userDataProfileService.currentProfile.useDefaultFlags?.settings && (t.scope === 1 || this.configurationService.isSettingAppliedForAllProfiles(t.key) && this.settingsTarget === 3) ? 1 : this.settingsTarget;
    }
    update(t, n) {
      let {
        isConfigured: i,
        inspected: r,
        targetSelector: s,
        inspectedLanguageOverrides: o,
        languageSelector: a
      } = t;
      switch (s) {
        case "workspaceFolderValue":
        case "workspaceValue":
          this.isUntrusted = !!this.setting.restricted && !n;
          break;
      }
      let c = i ? r[s] : r.defaultValue;
      const l = [],
        u = [];
      if ((a || s !== "workspaceValue") && typeof r.workspaceValue < "u" && l.push("workspace:"), (a || s !== "userRemoteValue") && typeof r.userRemoteValue < "u" && l.push("remote:"), (a || s !== "userLocalValue") && typeof r.userLocalValue < "u" && l.push("user:"), r.overrideIdentifiers) for (const h of r.overrideIdentifiers) {
        const p = o.get(h);
        p && (this.languageService.isRegisteredLanguageId(h) && (a !== h && typeof p.default?.override < "u" && u.push(h), (a !== h || s !== "workspaceValue") && typeof p.workspace?.override < "u" && l.push(`workspace:${h}`), (a !== h || s !== "userRemoteValue") && typeof p.userRemote?.override < "u" && l.push(`remote:${h}`), (a !== h || s !== "userLocalValue") && typeof p.userLocal?.override < "u" && l.push(`user:${h}`)), this.languageOverrideValues.set(h, p));
      }
      if (this.overriddenScopeList = l, this.overriddenDefaultsLanguageList = u, this.defaultValueSource = this.setting.nonLanguageSpecificDefaultValueSource, r.policyValue !== void 0) this.hasPolicyValue = !0, i = !1, c = r.policyValue, this.scopeValue = r.policyValue, this.defaultValue = r.defaultValue;else if (a && this.languageOverrideValues.has(a)) {
        const h = this.languageOverrideValues.get(a);
        c = (i ? h[s] : h.defaultValue) ?? c, this.scopeValue = i && h[s], this.defaultValue = h.defaultValue ?? r.defaultValue;
        const g = yn.as(gu.Configuration).getConfigurationDefaultsOverrides().get(`[${a}]`)?.source,
          f = g instanceof Map ? g.get(this.setting.key) : void 0;
        f && (this.defaultValueSource = f);
      } else this.scopeValue = i && r[s], this.defaultValue = r.defaultValue;
      this.value = c, this.isConfigured = i, (i || this.setting.tags || this.tags || this.setting.restricted || this.hasPolicyValue) && (this.tags = new Set(), i && this.tags.add(fnn), this.setting.tags?.forEach(h => this.tags.add(h)), this.setting.restricted && this.tags.add(aya), this.hasPolicyValue && this.tags.add(vnn));
    }
    matchesAllTags(t) {
      return t?.size ? (this.tags || this.inspectSelf(), !!this.tags?.size && Array.from(t).every(n => this.tags.has(n))) : !0;
    }
    matchesScope(t, n) {
      const i = Ae.isUri(t) ? 6 : t;
      return this.setting.scope ? i === 1 ? NIe.includes(this.setting.scope) : i === 6 ? Byr.includes(this.setting.scope) : i === 5 ? JJt.includes(this.setting.scope) : i === 4 ? Fyr.includes(this.setting.scope) || J5p.includes(this.setting.key) : i === 3 && n ? XVp.includes(this.setting.scope) || J5p.includes(this.setting.key) : !0 : !0;
    }
    matchesAnyExtension(t) {
      return !t || !t.size ? !0 : this.setting.extensionInfo ? Array.from(t).some(n => n.toLowerCase() === this.setting.extensionInfo.id.toLowerCase()) : !1;
    }
    matchesAnyFeature(t) {
      if (!t || !t.size) return !0;
      const n = p0m.children.find(i => i.id === "features");
      return Array.from(t).some(i => {
        if (n && n.children) {
          const r = n.children.find(s => "features/" + i === s.id);
          if (r) {
            const s = r.settings?.map(o => fKS(o));
            return s && !this.setting.extensionInfo && s.some(o => o.test(this.setting.key.toLowerCase()));
          } else return !1;
        } else return !1;
      });
    }
    matchesAnyId(t) {
      return !t || !t.size ? !0 : t.has(this.setting.key);
    }
    matchesAllLanguages(t) {
      return t ? this.languageService.isRegisteredLanguageId(t) ? this.setting.scope === 6 : !1 : !0;
    }
  };
f0m.MAX_DESC_LINES = 20;
var Jne = f0m;