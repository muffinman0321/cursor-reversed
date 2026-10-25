var WKn = class extends Ee {
  constructor(e, t, n, i, r, s, o, a) {
    super(), this.environmentService = e, this.userDataProfileService = t, this.preferencesService = n, this.workspaceContextService = i, this.labelService = r, this.extensionService = s, this.userDataProfilesService = o, this.workbenchCommandRegistry = a, this.registerSettingsActions(), this.registerKeybindingsActions(), this.updatePreferencesEditorMenuItem(), this._register(i.onDidChangeWorkbenchState(() => this.updatePreferencesEditorMenuItem())), this._register(i.onDidChangeWorkspaceFolders(() => this.updatePreferencesEditorMenuItemForWorkspaceFolders()));
  }
  registerSettingsActions() {
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: i0m,
          title: {
            ...De(8545, "Settings"),
            mnemonicTitle: k(8534, null),
            original: "Settings"
          },
          keybinding: {
            weight: 200,
            primary: Me.CtrlCmd | ve.Comma
          },
          menu: [{
            id: Le.GlobalActivity,
            group: "2_configuration",
            order: 2
          }, {
            id: Le.MenubarPreferencesMenu,
            group: "2_configuration",
            order: 2,
            when: nI
          }]
        });
      }
      run(t, n) {
        const i = typeof n == "string" ? {
          query: n
        } : Sme(n);
        return t.get(sg).openSettings(i);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: WzS,
          title: {
            ...De(8546, "VS Code Settings"),
            mnemonicTitle: k(8535, null),
            original: "VS Code Settings"
          },
          f1: !1,
          keybinding: {
            weight: 200,
            primary: Me.CtrlCmd | Me.Shift | ve.Comma,
            when: he.and(nI.negate(), mn.focus.toNegated())
          },
          menu: [{
            id: Le.MenubarPreferencesMenu,
            group: "2_configuration",
            order: 2,
            when: nI.negate()
          }]
        });
      }
      run(t) {
        return t.get(Wn).executeCommand(i0m);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openSettings2",
          title: De(8547, "Open Settings (UI)"),
          category: gce,
          f1: !0
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openSettings({
          jsonEditor: !1,
          ...n
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openSettingsJson",
          title: QzS,
          metadata: {
            description: De(8548, "Opens the JSON file containing the current user profile settings")
          },
          category: gce,
          f1: !0
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openSettings({
          jsonEditor: !0,
          ...n
        });
      }
    }));
    const e = this;
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openApplicationSettingsJson",
          title: JzS,
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: he.notEquals(dcr.key, e.userDataProfilesService.defaultProfile.id)
          }
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openApplicationSettings({
          jsonEditor: !0,
          ...n
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openGlobalSettings",
          title: De(8549, "Open User Settings"),
          category: gce,
          f1: !0
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openUserSettings(n);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openGlobalSettingsCursorAlias",
          title: {
            value: twm,
            original: twm
          },
          f1: !0
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openUserSettings(n);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openRawDefaultSettings",
          title: De(8550, "Open Default Settings (JSON)"),
          category: gce,
          f1: !0
        });
      }
      run(t) {
        return t.get(sg).openRawDefaultSettings();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: MGe.ID,
          title: MGe.LABEL,
          category: gce,
          f1: !0
        });
      }
      run(t) {
        return t.get(wt).createInstance(MGe, MGe.ID, MGe.LABEL.value).run();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openWorkspaceSettings",
          title: De(8551, "Open Workspace Settings"),
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: Ry.notEqualsTo("empty")
          }
        });
      }
      run(t, n) {
        return n = typeof n == "string" ? {
          query: n
        } : Sme(n), t.get(sg).openWorkspaceSettings(n);
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openAccessibilitySettings",
          title: De(8552, "Open Accessibility Settings"),
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: Ry.notEqualsTo("empty")
          }
        });
      }
      async run(t) {
        await t.get(sg).openSettings({
          jsonEditor: !1,
          query: "@tag:accessibility"
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openWorkspaceSettingsFile",
          title: De(8553, "Open Workspace Settings (JSON)"),
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: Ry.notEqualsTo("empty")
          }
        });
      }
      run(t, n) {
        return n = Sme(n), t.get(sg).openWorkspaceSettings({
          jsonEditor: !0,
          ...n
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openFolderSettings",
          title: De(8554, "Open Folder Settings"),
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: Ry.isEqualTo("workspace")
          }
        });
      }
      async run(t, n) {
        const i = t.get(Wn),
          r = t.get(sg),
          s = await i.executeCommand(sHe);
        s && (n = Sme(n), await r.openFolderSettings({
          folderUri: s.uri,
          ...n
        }));
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openFolderSettingsFile",
          title: De(8555, "Open Folder Settings (JSON)"),
          category: gce,
          menu: {
            id: Le.CommandPalette,
            when: Ry.isEqualTo("workspace")
          }
        });
      }
      async run(t, n) {
        const i = t.get(Wn),
          r = t.get(sg),
          s = await i.executeCommand(sHe);
        s && (n = Sme(n), await r.openFolderSettings({
          folderUri: s.uri,
          jsonEditor: !0,
          ...n
        }));
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "_workbench.action.openFolderSettings",
          title: k(8536, null),
          category: gce,
          menu: {
            id: Le.ExplorerContext,
            group: "2_workspace",
            order: 20,
            when: he.and(nQ, lP)
          }
        });
      }
      async run(t, n) {
        if (Ae.isUri(n)) await t.get(sg).openFolderSettings({
          folderUri: n
        });else {
          const i = t.get(Wn),
            r = t.get(sg),
            s = await i.executeCommand(sHe);
          s && (await r.openFolderSettings({
            folderUri: s.uri
          }));
        }
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: YzS,
          title: k(8537, null),
          menu: {
            id: Le.MenubarPreferencesMenu,
            group: "3_settings",
            order: 1
          }
        });
      }
      run(t) {
        t.get(sg).openSettings({
          jsonEditor: !1,
          query: "@tag:usesOnlineServices"
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: XzS,
          title: De(8556, "Show untrusted workspace settings")
        });
      }
      run(t) {
        t.get(sg).openWorkspaceSettings({
          jsonEditor: !1,
          query: `@tag:${aya}`
        });
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: ZzS,
          title: k(8538, null)
        });
      }
      run(t) {
        t.get(sg).openSettings({
          jsonEditor: !1,
          query: "@tag:telemetry"
        });
      }
    })), this.extensionService.whenInstalledExtensionsRegistered().then(() => {
      const t = this.environmentService.remoteAuthority,
        n = this.labelService.getHostLabel(ft.vscodeRemote, t) || t;
      this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.action.openRemoteSettings",
            title: De(8557, "Open Remote Settings ({0})", n),
            category: gce,
            menu: {
              id: Le.CommandPalette,
              when: d2e.notEqualsTo("")
            }
          });
        }
        run(i, r) {
          return r = Sme(r), i.get(sg).openRemoteSettings(r);
        }
      })), this._register(Ye(class extends vt {
        constructor() {
          super({
            id: "workbench.action.openRemoteSettingsFile",
            title: De(8558, "Open Remote Settings (JSON) ({0})", n),
            category: gce,
            menu: {
              id: Le.CommandPalette,
              when: d2e.notEqualsTo("")
            }
          });
        }
        run(i, r) {
          return r = Sme(r), i.get(sg).openRemoteSettings({
            jsonEditor: !0,
            ...r
          });
        }
      }));
    });
  }
  registerKeybindingsActions() {
    const e = this,
      t = De(8559, "Preferences"),
      n = "workbench.action.openGlobalKeybindings";
    this._register(Ye(class extends vt {
      constructor() {
        super({
          id: n,
          title: De(8560, "Open Keyboard Shortcuts"),
          shortTitle: k(8539, null),
          category: t,
          icon: Aen,
          keybinding: {
            when: null,
            weight: 200,
            primary: Js(Pd, Me.CtrlCmd | ve.KeyS),
            mac: {
              primary: Js(Th, Me.CtrlCmd | ve.KeyS)
            }
          },
          menu: [{
            id: Le.CommandPalette
          }, {
            id: Le.EditorTitle,
            when: Ru.Resource.isEqualTo(e.userDataProfileService.currentProfile.keybindingsResource.toString()),
            group: "navigation",
            order: 1
          }, {
            id: Le.GlobalActivity,
            group: "2_configuration",
            order: 4
          }]
        });
      }
      run(i, ...r) {
        const s = typeof r[0] == "string" ? r[0] : void 0,
          o = CRt(i, r)?.id;
        return i.get(sg).openGlobalKeybindingSettings(!1, {
          query: s,
          groupId: o
        });
      }
    })), this._register(Fn.appendMenuItem(Le.MenubarPreferencesMenu, {
      command: {
        id: n,
        title: k(8540, null)
      },
      group: "2_configuration",
      order: 4
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openDefaultKeybindingsFile",
          title: De(8561, "Open Default Keyboard Shortcuts (JSON)"),
          category: t,
          menu: {
            id: Le.CommandPalette
          }
        });
      }
      run(i) {
        return i.get(sg).openDefaultKeybindingsFile();
      }
    })), this._register(Ye(class extends vt {
      constructor() {
        super({
          id: "workbench.action.openGlobalKeybindingsFile",
          title: De(8562, "Open Keyboard Shortcuts (JSON)"),
          category: t,
          icon: Aen,
          menu: [{
            id: Le.CommandPalette
          }, {
            id: Le.EditorTitle,
            when: he.and(DB),
            group: "navigation"
          }]
        });
      }
      run(i, ...r) {
        const s = CRt(i, r)?.id;
        return i.get(sg).openGlobalKeybindingSettings(!0, {
          groupId: s
        });
      }
    })), this.registerDefineKeybindingAction();
  }
  registerDefineKeybindingAction() {
    const e = this,
      t = this._register(new We()),
      n = () => {
        t.clear(), t.add(Ye(class extends vt {
          constructor() {
            const r = Ru.Resource.isEqualTo(e.userDataProfileService.currentProfile.keybindingsResource.toString());
            super({
              id: "editor.action.defineKeybinding",
              title: De(8563, "Define Keybinding"),
              f1: !0,
              precondition: r,
              keybinding: {
                weight: 200,
                when: r,
                primary: Js(Pd, Me.CtrlCmd | ve.KeyK),
                mac: {
                  primary: Js(Th, Me.CtrlCmd | ve.KeyK)
                }
              },
              menu: {
                id: Le.EditorContent,
                when: r
              }
            });
          }
          async run(r) {
            const s = r.get(hn).activeTextEditorControl;
            Wp(s) && s.getContribution(n4o)?.showDefineKeybindingWidget();
          }
        }));
      };
    n(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => n()));
  }
  updatePreferencesEditorMenuItem() {
    const e = "_workbench.openWorkspaceSettingsEditor";
    this.workspaceContextService.getWorkbenchState() === 3 && !this.workbenchCommandRegistry.getCommand(e) && (xi.registerCommand(e, () => this.preferencesService.openWorkspaceSettings({
      jsonEditor: !1
    })), Fn.appendMenuItem(Le.EditorTitle, {
      command: {
        id: e,
        title: gya,
        icon: Aen
      },
      when: he.and(Ru.Resource.isEqualTo(this.preferencesService.workspaceSettingsResource.toString()), Ry.isEqualTo("workspace"), he.not("isInDiffEditor")),
      group: "navigation",
      order: 1
    })), this.updatePreferencesEditorMenuItemForWorkspaceFolders();
  }
  updatePreferencesEditorMenuItemForWorkspaceFolders() {
    for (const e of this.workspaceContextService.getWorkspace().folders) {
      const t = `_workbench.openFolderSettings.${e.uri.toString()}`;
      this.workbenchCommandRegistry.getCommand(t) || (xi.registerCommand(t, (n, ...i) => {
        const r = CRt(n, i)?.id;
        return this.workspaceContextService.getWorkbenchState() === 2 ? this.preferencesService.openWorkspaceSettings({
          jsonEditor: !1,
          groupId: r
        }) : this.preferencesService.openFolderSettings({
          folderUri: e.uri,
          jsonEditor: !1,
          groupId: r
        });
      }), Fn.appendMenuItem(Le.EditorTitle, {
        command: {
          id: t,
          title: gya,
          icon: Aen
        },
        when: he.and(Ru.Resource.isEqualTo(this.preferencesService.getFolderSettingsResource(e.uri).toString()), he.not("isInDiffEditor")),
        group: "navigation",
        order: 1
      }));
    }
  }
};
WKn.ID = "workbench.contrib.preferencesActions", WKn = re([C(0, nr), C(1, Z_), C(2, sg), C(3, ei), C(4, pc), C(5, Ua), C(6, zb), C(7, f4)], WKn);
var GKn = class extends Ee {
  constructor(e, t) {
    super(), this.userDataProfileService = e, this.userDataProfilesService = t, this.registerSettingsEditorTitleActions();
  }
  registerSettingsEditorTitleActions() {
    const e = this._register(new on()),
      t = () => {
        const n = he.and(rFe.toNegated(), he.or(Ru.Resource.isEqualTo(this.userDataProfileService.currentProfile.settingsResource.toString()), Ru.Resource.isEqualTo(this.userDataProfilesService.defaultProfile.settingsResource.toString())), he.not("isInDiffEditor"));
        e.clear(), e.value = Ye(class extends vt {
          constructor() {
            super({
              id: "_workbench.openUserSettingsEditor",
              title: gya,
              icon: Aen,
              menu: [{
                id: Le.EditorTitle,
                when: n,
                group: "navigation",
                order: 1
              }]
            });
          }
          run(i, ...r) {
            const s = Sme(r[0]),
              o = CRt(i, r)?.id;
            return i.get(sg).openUserSettings({
              jsonEditor: !1,
              ...s,
              groupId: o
            });
          }
        });
      };
    t(), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => {
      t();
    }));
  }
};
GKn.ID = "workbench.contrib.settingsEditorTitleBarActions", GKn = re([C(0, Z_), C(1, zb)], GKn);
function CRt(e, t) {
  return K2(t, e.get(hn), e.get(ys), e.get(fu)).groupedEditors[0]?.group;
}
ls(WKn.ID, WKn, ds.BlockStartup), ls($Kn.ID, $Kn, ds.BlockStartup), ls(GKn.ID, GKn, ds.AfterRestored), vp(UKn.ID, UKn, 1), Fn.appendMenuItem(Le.MenubarFileMenu, {
  title: k(8541, null),
  submenu: Le.MenubarPreferencesMenu,
  group: "5_autosave",
  order: 2,
  when: Ave.toNegated()
}), I(), Hr(), we(), ut(), Uu(), ni(), dn(), sf(), wm(), ob(), pr(), W0(), ms(), Nc(), I(), ut(), gn(), Jt(), qn(), we(), $U(), Pve(), g0e(), zo(), tg(), BA(), Lp(), nt(), ao(), ka(), ZTt(), us(), Ar(), dn(), Hr(), oc(), $i(), Cc(), Em(), tr(), Vn(), Ct(), ni(), My(), jMe(), rf(), jg(), Ir(), I(), Jt(), $ft(), QO(), Ct(), fkn(), Hr(), bu(), qn(), Qt(), Cc(), KP(), hR(), ya(), rr(), gMe(), Vp(), Ih(), Gl(), Sn(), dn(), X1e(), nt(), XC(), oc(), I(), Cc(), us(), oc();
function TRt(e) {
  return {
    wordWrap: "on",
    overviewRulerLanes: 0,
    glyphMargin: !1,
    lineNumbers: "off",
    folding: !1,
    selectOnLineNumbers: !1,
    hideCursorInOverviewRuler: !0,
    selectionHighlight: !1,
    scrollbar: {
      horizontal: "hidden",
      alwaysConsumeMouseWheel: !1
    },
    lineDecorationsWidth: 0,
    overviewRulerBorder: !1,
    scrollBeyondLastLine: !1,
    renderLineHighlight: "none",
    fixedOverflowWidgets: !0,
    acceptSuggestionOnEnter: "smart",
    dragAndDrop: !1,
    revealHorizontalRightPadding: 5,
    minimap: {
      enabled: !1
    },
    guides: {
      indentation: !1
    },
    accessibilitySupport: e.getValue("editor.accessibilitySupport"),
    cursorBlinking: e.getValue("editor.cursorBlinking"),
    experimentalEditContextEnabled: e.getValue("editor.experimentalEditContextEnabled"),
    defaultColorDecorators: "never"
  };
}
function r0m() {
  return {
    isSimpleWidget: !0,
    contributions: YC.getSomeEditorContributions([zpe.ID, bWe, xH.ID, pP.ID, Ew.ID, Nne.ID])
  };
}
function s0m(e) {
  return yx((t, n) => {
    const i = t.getColor(Oss);
    if (i) {
      const r = t.getColor(L9e);
      r && (n.addRule(`${e} .monaco-editor-background { background-color: ${r}; } `), n.addRule(`${e} .monaco-editor .selected-text { background-color: ${r.transparent(.4)}; }`));
      const s = t.getColor(CYe);
      s && n.addRule(`${e} .monaco-editor .view-line span.inline-selected-text { color: ${s}; }`), n.addRule(`${e} .monaco-editor .focused .selected-text { background-color: ${i}; }`);
    } else n.addRule(`${e} .monaco-editor .focused .selected-text { background-color: ${t.getColor(nve)}; }`);
  });
}
var bnn = class extends mR {
  constructor(e, t, n, i, r, s, o, a, c, l, u) {
    super(), this._onShouldFocusResults = this._register(new be()), this.onShouldFocusResults = this._onShouldFocusResults.event, this._onInputDidChange = this._register(new be()), this.onInputDidChange = this._onInputDidChange.event, this._onDidFocus = this._register(new be()), this.onDidFocus = this._onDidFocus.event, this._onDidBlur = this._register(new be()), this.onDidBlur = this._onDidBlur.event, this.stylingContainer = Ze(t, ze(".suggest-input-container")), this.element = t, this.placeholderText = Ze(this.stylingContainer, ze(".suggest-input-placeholder", void 0, s.placeholderText || ""));
    const h = $3(TRt(u), tKS(i));
    h.overflowWidgetsDomNode = s.overflowWidgetsDomNode;
    const p = this.getScopedContextKeyService(c),
      g = p ? this._register(o.createChild(new wy([Tn, p]))) : o;
    this.inputWidget = this._register(g.createInstance(Ow, this.stylingContainer, h, {
      contributions: YC.getSomeEditorContributions([pP.ID, Ew.ID, xH.ID, zpe.ID, bWe]),
      isSimpleWidget: !0
    })), this._register(u.onDidChangeConfiguration(w => {
      if (w.affectsConfiguration("editor.accessibilitySupport") || w.affectsConfiguration("editor.cursorBlinking")) {
        const E = u.getValue("editor.accessibilitySupport"),
          x = u.getValue("editor.cursorBlinking");
        this.inputWidget.updateOptions({
          accessibilitySupport: E,
          cursorBlinking: x
        });
      }
    })), this._register(this.inputWidget.onDidFocusEditorText(() => this._onDidFocus.fire())), this._register(this.inputWidget.onDidBlurEditorText(() => this._onDidBlur.fire()));
    const f = Ae.parse(r);
    this.inputModel = a.createModel("", null, f, !0), this._register(this.inputModel), this.inputWidget.setModel(this.inputModel), this._register(this.inputWidget.onDidPaste(() => this.setValue(this.getValue()))), this._register(this.inputWidget.onDidFocusEditorText(() => {
      s.focusContextKey && s.focusContextKey.set(!0), this.stylingContainer.classList.add("synthetic-focus");
    })), this._register(this.inputWidget.onDidBlurEditorText(() => {
      s.focusContextKey && s.focusContextKey.set(!1), this.stylingContainer.classList.remove("synthetic-focus");
    })), this._register(It.chain(this.inputWidget.onKeyDown, w => w.filter(E => E.keyCode === ve.Enter))(w => {
      w.preventDefault();
    }, this)), this._register(It.chain(this.inputWidget.onKeyDown, w => w.filter(E => E.keyCode === ve.DownArrow && (Di ? E.metaKey : E.ctrlKey)))(() => this._onShouldFocusResults.fire(), this));
    let v = this.getValue();
    const b = this.inputWidget.getModel();
    b && this._register(b.onDidChangeContent(() => {
      const w = this.getValue();
      this.placeholderText.style.visibility = w ? "hidden" : "visible", v.trim() !== w.trim() && (this._onInputDidChange.fire(void 0), v = w);
    }));
    const y = {
      provideResults: n.provideResults,
      sortKey: n.sortKey || (w => w),
      triggerCharacters: n.triggerCharacters || [],
      wordDefinition: n.wordDefinition ? lbn(n.wordDefinition) : void 0,
      alwaysShowSuggestions: !!n.alwaysShowSuggestions
    };
    this.setValue(s.value || ""), this._register(l.completionProvider.register({
      scheme: f.scheme,
      pattern: "**/" + f.path,
      hasAccessToAllModels: !0
    }, {
      _debugDisplayName: `suggestEnabledInput/${e}`,
      triggerCharacters: y.triggerCharacters,
      provideCompletionItems: (w, E, x) => {
        const A = w.getValue(),
          M = E.column - 1;
        let D = 0,
          L = 0;
        if (y.wordDefinition) {
          const O = L3t(E.column, y.wordDefinition, A, 0);
          D = O?.word.length ?? 0, L = O ? O.startColumn - 1 : 0;
        } else L = A.lastIndexOf(" ", M - 1) + 1, D = M - L;
        return !y.alwaysShowSuggestions && D > 0 && y.triggerCharacters?.indexOf(A[L]) === -1 ? {
          suggestions: []
        } : {
          suggestions: n.provideResults(A).map(O => {
            let F, H;
            return typeof O == "string" ? F = O : (F = O.label, H = O), {
              label: F,
              insertText: F,
              range: _t.fromPositions(E.delta(0, -D), E),
              sortText: y.sortKey(F),
              kind: nf.Keyword,
              ...H
            };
          })
        };
      }
    })), this.style(s.styleOverrides || {});
  }
  getScopedContextKeyService(e) {}
  updateAriaLabel(e) {
    this.inputWidget.updateOptions({
      ariaLabel: e
    });
  }
  setValue(e) {
    e = e.replace(/\s/g, " ");
    const t = this.inputModel.getFullModelRange();
    this.inputWidget.executeEdits("suggestEnabledInput.setValue", [Iv.replace(t, e)]), this.inputWidget.setScrollTop(0), this.inputWidget.setPosition(new Yn(1, e.length + 1));
  }
  getValue() {
    return this.inputWidget.getValue();
  }
  style(e) {
    this.stylingContainer.style.backgroundColor = Ps(e.inputBackground ?? L9e), this.stylingContainer.style.color = Ps(e.inputForeground ?? CYe), this.placeholderText.style.color = Ps(e.inputPlaceholderForeground ?? CGc), this.stylingContainer.style.borderWidth = "1px", this.stylingContainer.style.borderStyle = "solid", this.stylingContainer.style.borderColor = Kgt(e.inputBorder ?? WCe, "transparent");
    const t = this.stylingContainer.getElementsByClassName("cursor")[0];
    t && (t.style.backgroundColor = Ps(e.inputForeground ?? CYe));
  }
  focus(e) {
    this.inputWidget.focus(), e && this.inputWidget.getValue() && this.selectAll();
  }
  onHide() {
    this.inputWidget.onHide();
  }
  layout(e) {
    this.inputWidget.layout(e), this.placeholderText.style.width = `${e.width - 2}px`;
  }
  selectAll() {
    this.inputWidget.setSelection(new _t(1, 1, 1, this.inputModel.getValueLength() + 1));
  }
};
bnn = re([C(6, wt), C(7, yc), C(8, Tn), C(9, sl), C(10, qt)], bnn);
var vya = class extends bnn {
  constructor({
    id: e,
    parent: t,
    ariaLabel: n,
    suggestionProvider: i,
    resourceHandle: r,
    suggestOptions: s,
    history: o
  }, a, c, l, u, h) {
    super(e, t, i, n, r, s, a, c, l, u, h), this.history = this._register(new V1i(new Set(o), 100));
  }
  addToHistory() {
    const e = this.getValue();
    e && e !== this.getCurrentValue() && this.history.add(e);
  }
  getHistory() {
    return this.history.getHistory();
  }
  showNextValue() {
    this.history.has(this.getValue()) || this.addToHistory();
    let e = this.getNextValue();
    e && (e = e === this.getValue() ? this.getNextValue() : e), this.setValue(e ?? "");
  }
  showPreviousValue() {
    this.history.has(this.getValue()) || this.addToHistory();
    let e = this.getPreviousValue();
    e && (e = e === this.getValue() ? this.getPreviousValue() : e), e && (this.setValue(e), this.inputWidget.setPosition({
      lineNumber: 0,
      column: 0
    }));
  }
  clearHistory() {
    this.history.clear();
  }
  getCurrentValue() {
    let e = this.history.current();
    return e || (e = this.history.last(), this.history.next()), e;
  }
  getPreviousValue() {
    return this.history.previous() || this.history.first();
  }
  getNextValue() {
    return this.history.next();
  }
};
vya = re([C(1, wt), C(2, yc), C(3, Tn), C(4, sl), C(5, qt)], vya);
var _ya = class extends vya {
  constructor(e, t, n, i, r, s) {
    super(e, t, n, i, r, s);
    const {
      historyNavigationBackwardsEnablement: o,
      historyNavigationForwardsEnablement: a
    } = this.historyContext;
    this._register(this.inputWidget.onDidChangeCursorPosition(({
      position: c
    }) => {
      const l = this.inputWidget._getViewModel(),
        u = l.getLineCount(),
        h = l.getLineLength(u) + 1,
        p = l.coordinatesConverter.convertModelPositionToViewPosition(c);
      o.set(p.lineNumber === 1 && p.column === 1), a.set(p.lineNumber === u && p.column === h);
    }));
  }
  getScopedContextKeyService(e) {
    const t = this._register(e.createScoped(this.element));
    return this.historyContext = this._register(MWt(t, this)), t;
  }
};
_ya = re([C(1, wt), C(2, yc), C(3, Tn), C(4, sl), C(5, qt)], _ya), s0m(".suggest-input-container");
function tKS(e) {
  return {
    fontSize: 13,
    lineHeight: 20,
    wordWrap: "off",
    scrollbar: {
      vertical: "hidden"
    },
    roundedSelection: !1,
    guides: {
      indentation: !1
    },
    cursorWidth: 1,
    fontFamily: m5t,
    ariaLabel: e || "",
    snippetSuggestions: "none",
    suggest: {
      filterGraceful: !1,
      showIcons: !1
    },
    autoClosingBrackets: "never"
  };
}
I(), Tm(), ut(), oc(), My();
var O1r = Nt("settings.headerForeground", {
    light: "#444444",
    dark: "#e7e7e7",
    hcDark: "#ffffff",
    hcLight: "#292929"
  }, k(8808, null)),
  o0m = Nt("settings.settingsHeaderHoverForeground", pa(O1r, .7), k(8809, null)),
  vIC = Nt("settings.modifiedItemIndicator", {
    light: new Ri(new Gs(102, 175, 224)),
    dark: new Ri(new Gs(12, 125, 157)),
    hcDark: new Ri(new Gs(0, 73, 122)),
    hcLight: new Ri(new Gs(102, 175, 224))
  }, k(8810, null)),
  nKS = Nt("settings.headerBorder", Az, k(8811, null)),
  bya = Nt("settings.sashBorder", Az, k(8812, null)),
  a0m = Nt("settings.dropdownBackground", ift, k(8813, null)),
  c0m = Nt("settings.dropdownForeground", $bn, k(8814, null)),
  l0m = Nt("settings.dropdownBorder", EYe, k(8815, null)),
  u0m = Nt("settings.dropdownListBorder", Rbn, k(8816, null)),
  _IC = Nt("settings.checkboxBackground", tos, k(8817, null)),
  bIC = Nt("settings.checkboxForeground", nos, k(8818, null)),
  yIC = Nt("settings.checkboxBorder", ios, k(8819, null)),
  F1r = Nt("settings.textInputBackground", L9e, k(8820, null)),
  B1r = Nt("settings.textInputForeground", CYe, k(8821, null)),
  ERt = Nt("settings.textInputBorder", WCe, k(8822, null)),
  iKS = Nt("settings.numberInputBackground", L9e, k(8823, null)),
  rKS = Nt("settings.numberInputForeground", CYe, k(8824, null)),
  sKS = Nt("settings.numberInputBorder", WCe, k(8825, null)),
  SIC = Nt("settings.focusedRowBackground", {
    dark: pa(TMe, .6),
    light: pa(TMe, .6),
    hcDark: null,
    hcLight: null
  }, k(8826, null)),
  kIC = Nt("settings.rowHoverBackground", {
    dark: pa(TMe, .3),
    light: pa(TMe, .3),
    hcDark: null,
    hcLight: null
  }, k(8827, null)),
  wIC = Nt("settings.focusedRowBorder", cN, k(8828, null));
Sn(), Ff(), yu(), Hp();