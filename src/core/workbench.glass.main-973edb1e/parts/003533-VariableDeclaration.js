var lYi = class extends at {
  constructor(t, e, n, i, r, s, o, a) {
    super(), this.environmentService = t, this.userDataProfileService = e, this.preferencesService = n, this.workspaceContextService = i, this.labelService = r, this.extensionService = s, this.userDataProfilesService = o, this.workbenchCommandRegistry = a, this.registerSettingsActions(), this.registerKeybindingsActions(), this.updatePreferencesEditorMenuItem(), this._register(i.onDidChangeWorkbenchState(() => this.updatePreferencesEditorMenuItem())), this._register(i.onDidChangeWorkspaceFolders(() => this.updatePreferencesEditorMenuItemForWorkspaceFolders()));
  }
  registerSettingsActions() {
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: YPb,
          title: {
            ...xt(8545, "Settings"),
            mnemonicTitle: D(8534, null),
            original: "Settings"
          },
          keybinding: {
            weight: 200,
            primary: dt.CtrlCmd | Xe.Comma
          },
          menu: [{
            id: Nt.GlobalActivity,
            group: "2_configuration",
            order: 2
          }, {
            id: Nt.MenubarPreferencesMenu,
            group: "2_configuration",
            order: 2,
            when: BA
          }]
        });
      }
      run(e, n) {
        const i = typeof n == "string" ? {
          query: n
        } : aIe(n);
        return e.get(xy).openSettings(i);
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: xhI,
          title: {
            ...xt(8546, "VS Code Settings"),
            mnemonicTitle: D(8535, null),
            original: "VS Code Settings"
          },
          f1: !1,
          keybinding: {
            weight: 200,
            primary: dt.CtrlCmd | dt.Shift | Xe.Comma,
            when: ft.and(BA.negate(), ui.focus.toNegated())
          },
          menu: [{
            id: Nt.MenubarPreferencesMenu,
            group: "2_configuration",
            order: 2,
            when: BA.negate()
          }]
        });
      }
      run(e) {
        return e.get(sr).executeCommand(YPb);
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openSettings2",
          title: xt(8547, "Open Settings (UI)"),
          category: $1e,
          f1: !0
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openSettings({
          jsonEditor: !1,
          ...n
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openSettingsJson",
          title: UhI,
          metadata: {
            description: xt(8548, "Opens the JSON file containing the current user profile settings")
          },
          category: $1e,
          f1: !0
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openSettings({
          jsonEditor: !0,
          ...n
        });
      }
    }));
    const t = this;
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openApplicationSettingsJson",
          title: jhI,
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: ft.notEquals(cqf.key, t.userDataProfilesService.defaultProfile.id)
          }
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openApplicationSettings({
          jsonEditor: !0,
          ...n
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openGlobalSettings",
          title: xt(8549, "Open User Settings"),
          category: $1e,
          f1: !0
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openUserSettings(n);
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openGlobalSettingsCursorAlias",
          title: {
            value: E2b,
            original: E2b
          },
          f1: !0
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openUserSettings(n);
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openRawDefaultSettings",
          title: xt(8550, "Open Default Settings (JSON)"),
          category: $1e,
          f1: !0
        });
      }
      run(e) {
        return e.get(xy).openRawDefaultSettings();
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: imt.ID,
          title: imt.LABEL,
          category: $1e,
          f1: !0
        });
      }
      run(e) {
        return e.get(_n).createInstance(imt, imt.ID, imt.LABEL.value).run();
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openWorkspaceSettings",
          title: xt(8551, "Open Workspace Settings"),
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: Y4.notEqualsTo("empty")
          }
        });
      }
      run(e, n) {
        return n = typeof n == "string" ? {
          query: n
        } : aIe(n), e.get(xy).openWorkspaceSettings(n);
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openAccessibilitySettings",
          title: xt(8552, "Open Accessibility Settings"),
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: Y4.notEqualsTo("empty")
          }
        });
      }
      async run(e) {
        await e.get(xy).openSettings({
          jsonEditor: !1,
          query: "@tag:accessibility"
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openWorkspaceSettingsFile",
          title: xt(8553, "Open Workspace Settings (JSON)"),
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: Y4.notEqualsTo("empty")
          }
        });
      }
      run(e, n) {
        return n = aIe(n), e.get(xy).openWorkspaceSettings({
          jsonEditor: !0,
          ...n
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openFolderSettings",
          title: xt(8554, "Open Folder Settings"),
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: Y4.isEqualTo("workspace")
          }
        });
      }
      async run(e, n) {
        const i = e.get(sr),
          r = e.get(xy),
          s = await i.executeCommand(axt);
        s && (n = aIe(n), await r.openFolderSettings({
          folderUri: s.uri,
          ...n
        }));
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openFolderSettingsFile",
          title: xt(8555, "Open Folder Settings (JSON)"),
          category: $1e,
          menu: {
            id: Nt.CommandPalette,
            when: Y4.isEqualTo("workspace")
          }
        });
      }
      async run(e, n) {
        const i = e.get(sr),
          r = e.get(xy),
          s = await i.executeCommand(axt);
        s && (n = aIe(n), await r.openFolderSettings({
          folderUri: s.uri,
          jsonEditor: !0,
          ...n
        }));
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "_workbench.action.openFolderSettings",
          title: D(8536, null),
          category: $1e,
          menu: {
            id: Nt.ExplorerContext,
            group: "2_workspace",
            order: 20,
            when: ft.and(pme, a7)
          }
        });
      }
      async run(e, n) {
        if (st.isUri(n)) await e.get(xy).openFolderSettings({
          folderUri: n
        });else {
          const i = e.get(sr),
            r = e.get(xy),
            s = await i.executeCommand(axt);
          s && (await r.openFolderSettings({
            folderUri: s.uri
          }));
        }
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: OhI,
          title: D(8537, null),
          menu: {
            id: Nt.MenubarPreferencesMenu,
            group: "3_settings",
            order: 1
          }
        });
      }
      run(e) {
        e.get(xy).openSettings({
          jsonEditor: !1,
          query: "@tag:usesOnlineServices"
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: FhI,
          title: xt(8556, "Show untrusted workspace settings")
        });
      }
      run(e) {
        e.get(xy).openWorkspaceSettings({
          jsonEditor: !1,
          query: `@tag:${BSE}`
        });
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: BhI,
          title: D(8538, null)
        });
      }
      run(e) {
        e.get(xy).openSettings({
          jsonEditor: !1,
          query: "@tag:telemetry"
        });
      }
    })), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      const e = this.environmentService.remoteAuthority,
        n = this.labelService.getHostLabel(Mt.vscodeRemote, e) || e;
      this._register(Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.openRemoteSettings",
            title: xt(8557, "Open Remote Settings ({0})", n),
            category: $1e,
            menu: {
              id: Nt.CommandPalette,
              when: XYt.notEqualsTo("")
            }
          });
        }
        run(i, r) {
          return r = aIe(r), i.get(xy).openRemoteSettings(r);
        }
      })), this._register(Ht(class extends ln {
        constructor() {
          super({
            id: "workbench.action.openRemoteSettingsFile",
            title: xt(8558, "Open Remote Settings (JSON) ({0})", n),
            category: $1e,
            menu: {
              id: Nt.CommandPalette,
              when: XYt.notEqualsTo("")
            }
          });
        }
        run(i, r) {
          return r = aIe(r), i.get(xy).openRemoteSettings({
            jsonEditor: !0,
            ...r
          });
        }
      }));
    });
  }
  registerKeybindingsActions() {
    const t = this,
      e = xt(8559, "Preferences"),
      n = "workbench.action.openGlobalKeybindings";
    this._register(Ht(class extends ln {
      constructor() {
        super({
          id: n,
          title: xt(8560, "Open Keyboard Shortcuts"),
          shortTitle: D(8539, null),
          category: e,
          icon: F3n,
          keybinding: {
            when: null,
            weight: 200,
            primary: Xl(wf, dt.CtrlCmd | Xe.KeyS),
            mac: {
              primary: Xl(ag, dt.CtrlCmd | Xe.KeyS)
            }
          },
          menu: [{
            id: Nt.CommandPalette
          }, {
            id: Nt.EditorTitle,
            when: Ih.Resource.isEqualTo(t.userDataProfileService.currentProfile.keybindingsResource.toString()),
            group: "navigation",
            order: 1
          }, {
            id: Nt.GlobalActivity,
            group: "2_configuration",
            order: 4
          }]
        });
      }
      run(i, ...r) {
        const s = typeof r[0] == "string" ? r[0] : void 0,
          o = BXs(i, r)?.id;
        return i.get(xy).openGlobalKeybindingSettings(!1, {
          query: s,
          groupId: o
        });
      }
    })), this._register(Gi.appendMenuItem(Nt.MenubarPreferencesMenu, {
      command: {
        id: n,
        title: D(8540, null)
      },
      group: "2_configuration",
      order: 4
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openDefaultKeybindingsFile",
          title: xt(8561, "Open Default Keyboard Shortcuts (JSON)"),
          category: e,
          menu: {
            id: Nt.CommandPalette
          }
        });
      }
      run(i) {
        return i.get(xy).openDefaultKeybindingsFile();
      }
    })), this._register(Ht(class extends ln {
      constructor() {
        super({
          id: "workbench.action.openGlobalKeybindingsFile",
          title: xt(8562, "Open Keyboard Shortcuts (JSON)"),
          category: e,
          icon: F3n,
          menu: [{
            id: Nt.CommandPalette
          }, {
            id: Nt.EditorTitle,
            when: ft.and(FSE),
            group: "navigation"
          }]
        });
      }
      run(i, ...r) {
        const s = BXs(i, r)?.id;
        return i.get(xy).openGlobalKeybindingSettings(!0, {
          groupId: s
        });
      }
    })), this.registerDefineKeybindingAction();
  }
  registerDefineKeybindingAction() {
    const t = this,
      e = this._register(new Pt()),
      n = () => {
        e.clear(), e.add(Ht(class extends ln {
          constructor() {
            const r = Ih.Resource.isEqualTo(t.userDataProfileService.currentProfile.keybindingsResource.toString());
            super({
              id: "editor.action.defineKeybinding",
              title: xt(8563, "Define Keybinding"),
              f1: !0,
              precondition: r,
              keybinding: {
                weight: 200,
                when: r,
                primary: Xl(wf, dt.CtrlCmd | Xe.KeyK),
                mac: {
                  primary: Xl(ag, dt.CtrlCmd | Xe.KeyK)
                }
              },
              menu: {
                id: Nt.EditorContent,
                when: r
              }
            });
          }
          async run(r) {
            const s = r.get(mr).activeTextEditorControl;
            Z1(s) && s.getContribution(Zxl)?.showDefineKeybindingWidget();
          }
        }));
      };
    n(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => n()));
  }
  updatePreferencesEditorMenuItem() {
    const t = "_workbench.openWorkspaceSettingsEditor";
    this.workspaceContextService.getWorkbenchState() === 3 && !this.workbenchCommandRegistry.getCommand(t) && (us.registerCommand(t, () => this.preferencesService.openWorkspaceSettings({
      jsonEditor: !1
    })), Gi.appendMenuItem(Nt.EditorTitle, {
      command: {
        id: t,
        title: xVc,
        icon: F3n
      },
      when: ft.and(Ih.Resource.isEqualTo(this.preferencesService.workspaceSettingsResource.toString()), Y4.isEqualTo("workspace"), ft.not("isInDiffEditor")),
      group: "navigation",
      order: 1
    })), this.updatePreferencesEditorMenuItemForWorkspaceFolders();
  }
  updatePreferencesEditorMenuItemForWorkspaceFolders() {
    for (const t of this.workspaceContextService.getWorkspace().folders) {
      const e = `_workbench.openFolderSettings.${t.uri.toString()}`;
      this.workbenchCommandRegistry.getCommand(e) || (us.registerCommand(e, (n, ...i) => {
        const r = BXs(n, i)?.id;
        return this.workspaceContextService.getWorkbenchState() === 2 ? this.preferencesService.openWorkspaceSettings({
          jsonEditor: !1,
          groupId: r
        }) : this.preferencesService.openFolderSettings({
          folderUri: t.uri,
          jsonEditor: !1,
          groupId: r
        });
      }), Gi.appendMenuItem(Nt.EditorTitle, {
        command: {
          id: e,
          title: xVc,
          icon: F3n
        },
        when: ft.and(Ih.Resource.isEqualTo(this.preferencesService.getFolderSettingsResource(t.uri).toString()), ft.not("isInDiffEditor")),
        group: "navigation",
        order: 1
      }));
    }
  }
};
lYi.ID = "workbench.contrib.preferencesActions", lYi = Ae([F(0, cs), F(1, O0), F(2, xy), F(3, kr), F(4, Kp), F(5, nd), F(6, dP), F(7, yV)], lYi);
var cYi = class extends at {
  constructor(t, e) {
    super(), this.userDataProfileService = t, this.userDataProfilesService = e, this.registerSettingsEditorTitleActions();
  }
  registerSettingsEditorTitleActions() {
    const t = this._register(new ei()),
      e = () => {
        const n = ft.and(OSE.toNegated(), ft.or(Ih.Resource.isEqualTo(this.userDataProfileService.currentProfile.settingsResource.toString()), Ih.Resource.isEqualTo(this.userDataProfilesService.defaultProfile.settingsResource.toString())), ft.not("isInDiffEditor"));
        t.clear(), t.value = Ht(class extends ln {
          constructor() {
            super({
              id: "_workbench.openUserSettingsEditor",
              title: xVc,
              icon: F3n,
              menu: [{
                id: Nt.EditorTitle,
                when: n,
                group: "navigation",
                order: 1
              }]
            });
          }
          run(i, ...r) {
            const s = aIe(r[0]),
              o = BXs(i, r)?.id;
            return i.get(xy).openUserSettings({
              jsonEditor: !1,
              ...s,
              groupId: o
            });
          }
        });
      };
    e(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => {
      e();
    }));
  }
};
cYi.ID = "workbench.contrib.settingsEditorTitleBarActions", cYi = Ae([F(0, O0), F(1, dP)], cYi);
function BXs(t, e) {
  return l7(e, t.get(mr), t.get(wa), t.get(pp)).groupedEditors[0]?.group;
}
Wo(lYi.ID, lYi, Ho.BlockStartup), Wo(oYi.ID, oYi, Ho.BlockStartup), Wo(cYi.ID, cYi, Ho.AfterRestored), nv(sYi.ID, sYi, 1), Gi.appendMenuItem(Nt.MenubarFileMenu, {
  title: D(8541, null),
  submenu: Nt.MenubarPreferencesMenu,
  group: "5_autosave",
  order: 2,
  when: uZ.toNegated()
}), E(), Lt(), Xn(), Rk(), Ve(), nu(), kt(), Js(), Fd(), tCe(), E(), PM(), qc(), Js();
var HhI = class {
  static hasOpenBrace(t) {
    for (; t.scan() !== IPe.EOF;) if (t.getToken() === IPe.OpenBraceToken) return !0;
    return !1;
  }
  static offsetToPosition(t, e) {
    let n = 0;
    const i = t.getEOL().length,
      r = t.getLineCount();
    for (let s = 1; s <= r; s++) {
      const o = t.getLineLength(s) + i,
        a = n + o;
      if (a > e) return new rr(s, e - n + 1);
      n = a;
    }
    return new rr(r, t.getLineMaxColumn(r));
  }
  static insertSnippet(t, e) {
    const n = t.getValueLengthInRange(new zt(1, 1, e.lineNumber, e.column));
    let i;
    (h => {
      h[h.INVALID = 0] = "INVALID", h[h.AFTER_OBJECT = 1] = "AFTER_OBJECT", h[h.BEFORE_OBJECT = 2] = "BEFORE_OBJECT";
    })(i || (i = {}));
    let r = 0,
      s = -1,
      o = 0;
    const a = Iil(t.getValue());
    let l = 0,
      c = 0;
    const u = (h, p) => {
      p !== 0 && l === 1 && c === 0 ? (r = p, s = h, o = p) : r !== 0 && (r = 0, s = a.getTokenOffset());
    };
    for (; a.scan() !== IPe.EOF;) {
      const h = a.getPosition(),
        p = a.getToken();
      let f = !1;
      switch (p) {
        case IPe.OpenBracketToken:
          f = !0, l++, u(h, 2);
          break;
        case IPe.CloseBracketToken:
          f = !0, l--, u(h, 0);
          break;
        case IPe.CommaToken:
          f = !0, u(h, 2);
          break;
        case IPe.OpenBraceToken:
          f = !0, c++, u(h, 0);
          break;
        case IPe.CloseBraceToken:
          f = !0, c--, u(h, 1);
          break;
        case IPe.Trivia:
        case IPe.LineBreakTrivia:
          f = !0;
      }
      if (h >= n && (r !== 0 || s !== -1)) {
        let g, _;
        return r !== 0 ? (g = f ? h : a.getTokenOffset(), _ = r) : (g = s, _ = o), _ === 1 ? {
          position: this.offsetToPosition(t, g),
          prepend: ",",
          append: ""
        } : (a.setPosition(g), {
          position: this.offsetToPosition(t, g),
          prepend: "",
          append: this.hasOpenBrace(a) ? "," : ""
        });
      }
    }
    const d = t.getLineCount();
    return {
      position: new rr(d, t.getLineMaxColumn(d)),
      prepend: `
[`,
      append: "]"
    };
  }
};
z3g(), PM(), E(), T0(), Oa(), Jke(), w8t(), Ri(), E(), bi(), w8t(), Jke();
var RVc = class Eoo extends pYd {
    constructor(e, n) {
      if (super(), n.length === 0) throw _S("chords");
      this._os = e, this._chords = n;
    }
    getLabel() {
      const e = k8t.toLabel(this._os, this._chords, n => this._getLabel(n));
      return e ? e.replace(/Enter/g, "\u23CE").replace(/Backspace/g, "\u232B").replace(/Space/g, "\u2423").replace(/Escape/g, "Esc") : null;
    }
    getAriaLabel() {
      return Aea.toLabel(this._os, this._chords, e => this._getAriaLabel(e));
    }
    isProperPrefixOf(e) {
      if (!(e instanceof Eoo) || e._chords.length <= this._chords.length) return !1;
      for (let n = 0; n < this._chords.length; n++) if (!this._chords[n].equals(e._chords[n])) return !1;
      return !0;
    }
    replacePrefixAndGetUserSettingsLabel(e, n) {
      if (!(e instanceof Eoo) || !(n instanceof Eoo) || !e.isProperPrefixOf(this)) return null;
      const i = [...n._chords, ...this._chords.slice(e._chords.length)];
      return this.getUserSettingsLabel(i);
    }
    getElectronAccelerator() {
      return this._chords.length > 1 || this._chords[0].isDuplicateModifierCase() ? null : fdh.toLabel(this._os, this._chords, e => this._getElectronAccelerator(e));
    }
    getUserSettingsLabel(e) {
      return j2r.toLabel(this._os, e ?? this._chords, n => this._getUserSettingsLabel(n));
    }
    isWYSIWYG() {
      return this._chords.every(e => this._isWYSIWYG(e));
    }
    hasMultipleChords() {
      return this._chords.length > 1;
    }
    getChords() {
      return this._chords.map(e => this._getChord(e));
    }
    _getChord(e) {
      return new hYd(e.ctrlKey, e.shiftKey, e.altKey, e.metaKey, this._getLabel(e), this._getAriaLabel(e));
    }
    getDispatchChords() {
      return this._dispatchChords ??= Object.freeze(this._chords.map(e => this._getChordDispatch(e))), this._dispatchChords;
    }
    getSingleModifierDispatchChords() {
      return this._chords.map(e => this._getSingleModifierChordDispatch(e));
    }
  },
  WhI = !1;
function GhI(t) {
  WhI && console.info(t);
}
var uYi = class extends RVc {
    constructor(t, e) {
      super(Ju.Windows, e), this._mapper = t;
    }
    _getLabel(t) {
      return t.isDuplicateModifierCase() ? "" : this._mapper.getUILabelForKeyCode(t.keyCode);
    }
    _getUSLabelForKeybinding(t) {
      return t.isDuplicateModifierCase() ? "" : D6.toString(t.keyCode);
    }
    getUSLabel() {
      return k8t.toLabel(this._os, this._chords, t => this._getUSLabelForKeybinding(t));
    }
    _getAriaLabel(t) {
      return t.isDuplicateModifierCase() ? "" : this._mapper.getAriaLabelForKeyCode(t.keyCode);
    }
    _getElectronAccelerator(t) {
      return this._mapper.getElectronAcceleratorForKeyBinding(t);
    }
    _getUserSettingsLabel(t) {
      if (t.isDuplicateModifierCase()) return "";
      const e = this._mapper.getUserSettingsLabelForKeyCode(t.keyCode);
      return e && e.toLowerCase();
    }
    _isWYSIWYG(t) {
      return this.__isWYSIWYG(t.keyCode);
    }
    __isWYSIWYG(t) {
      if (t === Xe.LeftArrow || t === Xe.UpArrow || t === Xe.RightArrow || t === Xe.DownArrow) return !0;
      const e = this._mapper.getAriaLabelForKeyCode(t),
        n = this._mapper.getUserSettingsLabelForKeyCode(t);
      return e === n;
    }
    _getChordDispatch(t) {
      if (t.isModifierKey()) return null;
      let e = "";
      return t.ctrlKey && (e += "ctrl+"), t.shiftKey && (e += "shift+"), t.altKey && (e += "alt+"), t.metaKey && (e += "meta+"), e += D6.toString(t.keyCode), e;
    }
    _getSingleModifierChordDispatch(t) {
      return t.keyCode === Xe.Ctrl && !t.shiftKey && !t.altKey && !t.metaKey ? "ctrl" : t.keyCode === Xe.Shift && !t.ctrlKey && !t.altKey && !t.metaKey ? "shift" : t.keyCode === Xe.Alt && !t.ctrlKey && !t.shiftKey && !t.metaKey ? "alt" : t.keyCode === Xe.Meta && !t.ctrlKey && !t.shiftKey && !t.altKey ? "meta" : null;
    }
    static getProducedCharCode(t, e) {
      return e ? t.ctrlKey && t.shiftKey && t.altKey ? e.withShiftAltGr : t.ctrlKey && t.altKey ? e.withAltGr : t.shiftKey ? e.withShift : e.value : null;
    }
    static getProducedChar(t, e) {
      const n = this.getProducedCharCode(t, e);
      return n === null || n.length === 0 ? " --- " : "  " + n + "  ";
    }
  },
  qhI = class {
    constructor(t, e, n) {
      this._isUSStandard = t, this._mapAltGrToCtrlAlt = n, this._keyCodeToLabel = [], this._scanCodeToKeyCode = [], this._keyCodeToLabel = [], this._keyCodeExists = [], this._keyCodeToLabel[Xe.Unknown] = D6.toString(Xe.Unknown);
      for (let o = pl.None; o < pl.MAX_VALUE; o++) {
        const a = Jse[o];
        a !== Xe.DependsOnKbLayout && (this._scanCodeToKeyCode[o] = a, this._keyCodeToLabel[a] = D6.toString(a), this._keyCodeExists[a] = !0);
      }
      const i = [];
      let r = !1;
      this._codeInfo = [];
      for (const o in e) if (e.hasOwnProperty(o)) {
        const a = Ute.toEnum(o);
        if (a === pl.None) {
          GhI(`Unknown scanCode ${o} in mapping.`);
          continue;
        }
        const l = e[o],
          c = Jse[a];
        if (c !== Xe.DependsOnKbLayout) {
          const _ = pIr[l.vkey] || Xe.Unknown;
          if (_ === Xe.Unknown || c === _ || a !== pl.NumpadComma) continue;
        }
        const u = l.value,
          d = l.withShift,
          h = l.withAltGr,
          p = l.withShiftAltGr,
          f = pIr[l.vkey] || Xe.Unknown,
          g = {
            scanCode: a,
            keyCode: f,
            value: u,
            withShift: d,
            withAltGr: h,
            withShiftAltGr: p
          };
        if (this._codeInfo[a] = g, this._scanCodeToKeyCode[a] = f, f === Xe.Unknown) continue;
        if (this._keyCodeExists[f] = !0, u.length === 0) this._keyCodeToLabel[f] = null;else if (u.length > 1) this._keyCodeToLabel[f] = u;else {
          const _ = u.charCodeAt(0);
          if (_ >= li.a && _ <= li.z) {
            const b = li.A + (_ - li.a);
            i[b] = !0, r = !0, this._keyCodeToLabel[f] = String.fromCharCode(li.A + (_ - li.a));
          } else _ >= li.A && _ <= li.Z ? (i[_] = !0, r = !0, this._keyCodeToLabel[f] = u) : this._keyCodeToLabel[f] = u;
        }
      }
      const s = (o, a) => {
        i[o] || (this._keyCodeToLabel[a] = String.fromCharCode(o));
      };
      if (s(li.A, Xe.KeyA), s(li.B, Xe.KeyB), s(li.C, Xe.KeyC), s(li.D, Xe.KeyD), s(li.E, Xe.KeyE), s(li.F, Xe.KeyF), s(li.G, Xe.KeyG), s(li.H, Xe.KeyH), s(li.I, Xe.KeyI), s(li.J, Xe.KeyJ), s(li.K, Xe.KeyK), s(li.L, Xe.KeyL), s(li.M, Xe.KeyM), s(li.N, Xe.KeyN), s(li.O, Xe.KeyO), s(li.P, Xe.KeyP), s(li.Q, Xe.KeyQ), s(li.R, Xe.KeyR), s(li.S, Xe.KeyS), s(li.T, Xe.KeyT), s(li.U, Xe.KeyU), s(li.V, Xe.KeyV), s(li.W, Xe.KeyW), s(li.X, Xe.KeyX), s(li.Y, Xe.KeyY), s(li.Z, Xe.KeyZ), !r) {
        const o = (a, l) => {
          this._keyCodeToLabel[a] = String.fromCharCode(l);
        };
        o(Xe.Semicolon, li.Semicolon), o(Xe.Equal, li.Equals), o(Xe.Comma, li.Comma), o(Xe.Minus, li.Dash), o(Xe.Period, li.Period), o(Xe.Slash, li.Slash), o(Xe.Backquote, li.BackTick), o(Xe.BracketLeft, li.OpenSquareBracket), o(Xe.Backslash, li.Backslash), o(Xe.BracketRight, li.CloseSquareBracket), o(Xe.Quote, li.SingleQuote);
      }
    }
    dumpDebugInfo() {
      const t = [],
        e = [pl.ArrowUp, pl.Numpad0];
      let n = 0;
      t.push("-----------------------------------------------------------------------------------------------------------------------------------------");
      for (let i = pl.None; i < pl.MAX_VALUE; i++) {
        if (Jse[i] !== Xe.DependsOnKbLayout && e.indexOf(i) === -1) continue;
        n % 6 === 0 && (t.push("|       HW Code combination      |  Key  |    KeyCode combination    |          UI label         |        User settings       | WYSIWYG |"), t.push("-----------------------------------------------------------------------------------------------------------------------------------------")), n++;
        const r = this._codeInfo[i],
          s = Ute.toString(i),
          o = [0, 2, 5, 7];
        for (const a of o) {
          const l = !!(a & 1),
            c = !!(a & 2),
            u = !!(a & 4),
            d = new Jtt(l, c, u, !1, i),
            h = this._resolveChord(d),
            p = h ? D6.toString(h.keyCode) : null,
            f = h ? new uYi(this, [h]) : null,
            g = `${l ? "Ctrl+" : ""}${c ? "Shift+" : ""}${u ? "Alt+" : ""}${s}`,
            _ = f ? f.getAriaLabel() : null,
            b = _ ? _.replace(/Control\+/, "Ctrl+") : null,
            y = f ? f.getUserSettingsLabel() : null,
            S = uYi.getProducedChar(d, r),
            k = p ? `${l ? "Ctrl+" : ""}${c ? "Shift+" : ""}${u ? "Alt+" : ""}${p}` : null,
            T = (f ? f.isWYSIWYG() : !1) ? "       " : "   NO  ";
          t.push(`| ${this._leftPad(g, 30)} | ${S} | ${this._leftPad(k, 25)} | ${this._leftPad(b, 25)} |  ${this._leftPad(y, 25)} | ${T} |`);
        }
        t.push("-----------------------------------------------------------------------------------------------------------------------------------------");
      }
      return t.join(`
`);
    }
    _leftPad(t, e) {
      for (t === null && (t = "null"); t.length < e;) t = " " + t;
      return t;
    }
    getUILabelForKeyCode(t) {
      return this._getLabelForKeyCode(t);
    }
    getAriaLabelForKeyCode(t) {
      return this._getLabelForKeyCode(t);
    }
    getUserSettingsLabelForKeyCode(t) {
      return this._isUSStandard ? D6.toUserSettingsUS(t) : D6.toUserSettingsGeneral(t);
    }
    getElectronAcceleratorForKeyBinding(t) {
      return D6.toElectronAccelerator(t.keyCode);
    }
    _getLabelForKeyCode(t) {
      return this._keyCodeToLabel[t] || D6.toString(Xe.Unknown);
    }
    resolveKeyboardEvent(t) {
      const e = t.ctrlKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        n = t.altKey || this._mapAltGrToCtrlAlt && t.altGraphKey,
        i = new eoe(e, t.shiftKey, n, t.metaKey, t.keyCode);
      return new uYi(this, [i]);
    }
    _resolveChord(t) {
      if (!t) return null;
      if (t instanceof eoe) return this._keyCodeExists[t.keyCode] ? t : null;
      const e = this._scanCodeToKeyCode[t.scanCode] || Xe.Unknown;
      return e === Xe.Unknown || !this._keyCodeExists[e] ? null : new eoe(t.ctrlKey, t.shiftKey, t.altKey, t.metaKey, e);
    }
    resolveKeybinding(t) {
      const e = gYs(t.chords.map(n => this._resolveChord(n)));
      return e.length > 0 ? [new uYi(this, e)] : [];
    }
  };
jl(), doe(), Jw(), Eo(), Rr(), Rw(), jM();
var zhI = D(8527, null),
  PVc = class extends at {
    constructor(t, e, n) {
      super(), this._editor = t, this._instantiationService = e, this._userDataProfileService = n, this._keybindingDecorationRenderer = this._register(new ei()), this._defineWidget = this._register(this._instantiationService.createInstance(B3n, this._editor)), this._register(this._editor.onDidChangeModel(i => this._update())), this._update();
    }
    _update() {
      this._keybindingDecorationRenderer.value = XPb(this._editor, this._userDataProfileService) ? this._instantiationService.createInstance(UXs, this._editor) : void 0;
    }
    showDefineKeybindingWidget() {
      XPb(this._editor, this._userDataProfileService) && this._defineWidget.start().then(t => this._onAccepted(t));
    }
    _onAccepted(t) {
      if (this._editor.focus(), t && this._editor.hasModel()) {
        new RegExp(/\\/g).test(t) && (t = t.slice(0, -1) + "\\\\");
        let i = ["{", '	"key": ' + JSON.stringify(t) + ",", '	"command": "${1:commandId}",', '	"when": "${2:editorTextFocus}"', "}$0"].join(`
`);
        const r = HhI.insertSnippet(this._editor.getModel(), this._editor.getPosition());
        i = r.prepend + i + r.append, this._editor.setPosition(r.position), $x.get(this._editor)?.insert(i, {
          overwriteBefore: 0,
          overwriteAfter: 0
        });
      }
    }
  };
PVc = Ae([F(1, _n), F(2, O0)], PVc);
var UXs = class extends at {
  constructor(t, e) {
    super(), this._editor = t, this._keybindingService = e, this._dec = this._editor.createDecorationsCollection(), this._updateDecorations = this._register(new Wu(() => this._updateDecorationsNow(), 500));
    const n = Pd(this._editor.getModel());
    this._register(n.onDidChangeContent(() => this._updateDecorations.schedule())), this._register(this._keybindingService.onDidUpdateKeybindings(() => this._updateDecorations.schedule())), this._register({
      dispose: () => {
        this._dec.clear(), this._updateDecorations.cancel();
      }
    }), this._updateDecorations.schedule();
  }
  _updateDecorationsNow() {
    const t = Pd(this._editor.getModel()),
      e = [],
      n = Ail(t.getValue());
    if (n && Array.isArray(n.children)) for (let i = 0, r = n.children.length; i < r; i++) {
      const s = n.children[i],
        o = this._getDecorationForEntry(t, s);
      o !== null && e.push(o);
    }
    this._dec.set(e);
  }
  _getDecorationForEntry(t, e) {
    if (!Array.isArray(e.children)) return null;
    for (let n = 0, i = e.children.length; n < i; n++) {
      const r = e.children[n];
      if (r.type !== "property" || !Array.isArray(r.children) || r.children.length !== 2 || r.children[0].value !== "key") continue;
      const o = r.children[1];
      if (o.type !== "string") continue;
      const a = this._keybindingService.resolveUserBinding(o.value);
      if (a.length === 0) return this._createDecoration(!0, null, null, t, o);
      const l = a[0];
      let c = null;
      if (l instanceof uYi && (c = l.getUSLabel()), !l.isWYSIWYG()) {
        const d = l.getLabel();
        return typeof d == "string" && o.value.toLowerCase() === d.toLowerCase() ? null : this._createDecoration(!1, l.getLabel(), c, t, o);
      }
      if (/abnt_|oem_/.test(o.value)) return this._createDecoration(!1, l.getLabel(), c, t, o);
      const u = l.getUserSettingsLabel();
      return typeof u == "string" && !UXs._userSettingsFuzzyEquals(o.value, u) ? this._createDecoration(!1, l.getLabel(), c, t, o) : null;
    }
    return null;
  }
  static _userSettingsFuzzyEquals(t, e) {
    if (t = t.trim().toLowerCase(), e = e.trim().toLowerCase(), t === e) return !0;
    const n = SVi.parseKeybinding(t),
      i = SVi.parseKeybinding(e);
    return n === null && i === null ? !0 : !n || !i ? !1 : n.equals(i);
  }
  _createDecoration(t, e, n, i, r) {
    let s, o, a;
    t ? (s = new zg().appendText(zhI), o = "keybindingError", a = jI(RYo)) : (n && e !== n ? s = new zg(D(8528, null, e, n)) : s = new zg(D(8529, null, e)), o = "keybindingInfo", a = jI(PYo));
    const l = i.getPositionAt(r.offset),
      c = i.getPositionAt(r.offset + r.length);
    return {
      range: new zt(l.lineNumber, l.column, c.lineNumber, c.column),
      options: {
        description: "keybindings-widget",
        stickiness: 1,
        className: o,
        hoverMessage: s,
        overviewRuler: {
          color: a,
          position: aO.Right
        }
      }
    };
  }
};
UXs = Ae([F(1, Nl)], UXs);
function XPb(t, e) {
  const n = t.getModel();
  return n ? Xc(n.uri, e.currentProfile.keybindingsResource) : !1;
}
nv(Zxl, PVc, 1), E(), Lt(), ss(), kt(), To(), Wm(), sa(), cd(), E(), Lt(), Sn(), fxt(), Pm(), jp(), Vp(), kt(), Ep(), S9e(), id(), Ve(), lf(), E(), qn(), Ns(), vs(), qt(), Oa(), Ve(), Fd(), lf(), hf(), Lt(), ss(), Vi(), ug(), kt(), sa(), $o();
var QPb = "transientWordWrapState",
  MVc = "isWordWrapMinified",
  DVc = "isDominatedByLongLines",
  ZPb = new pn("canToggleWordWrap", !1, !0),
  JPb = new pn("editorWordWrap", !1, D(5010, null));
function rmt(t, e, n) {
  n.setTransientModelProperty(t, QPb, e);
}
function dYi(t, e) {
  return e.getTransientModelProperty(t, QPb);
}