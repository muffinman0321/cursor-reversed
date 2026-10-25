var BGp = (() => {
    if (Di && rb) return "${activeEditorShort}${separator}${rootName}${separator}${profileName}";
    const e = "${dirty}${activeEditorShort}${separator}${rootName}${separator}${profileName}${separator}${appName}";
    return Fl ? e + "${separator}${remoteName}" : e;
  })(),
  UGp = Di ? " \u2014 " : " - ",
  ime = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l, u, h, p) {
      super(), this.configurationService = n, this.contextKeyService = i, this.environmentService = s, this.contextService = o, this.labelService = a, this.userDataProfileService = c, this.productService = l, this.viewsService = u, this.decorationsService = h, this.accessibilityService = p, this.properties = {
        isPure: !0,
        isAdmin: !1,
        prefix: void 0
      }, this.variables = new Map(), this.activeEditorListeners = this._register(new We()), this.titleUpdater = this._register(new sc(() => this.doUpdateTitle(), 0)), this.onDidChangeEmitter = this._register(new be()), this.onDidChange = this.onDidChangeEmitter.event, this.titleIncludesFocusedView = !1, this.titleIncludesEditorState = !1, this.editorService = r.createScoped(t, this._store), this.windowId = e.vscodeWindowId, this.checkTitleVariables(), this.registerListeners();
    }
    get value() {
      return this.title ?? "";
    }
    get workspaceName() {
      return this.labelService.getWorkspaceLabel(this.contextService.getWorkspace());
    }
    get fileName() {
      const e = this.editorService.activeEditor;
      if (!e) return;
      const t = e.getTitle(0);
      return `${e?.isDirty() && !e.isSaving() ? ime.TITLE_DIRTY : ""}${t}`;
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(e => this.onConfigurationChanged(e))), this._register(this.editorService.onDidActiveEditorChange(() => this.onActiveEditorChange())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.titleUpdater.schedule())), this._register(this.contextService.onDidChangeWorkbenchState(() => this.titleUpdater.schedule())), this._register(this.contextService.onDidChangeWorkspaceName(() => this.titleUpdater.schedule())), this._register(this.labelService.onDidChangeFormatters(() => this.titleUpdater.schedule())), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => this.titleUpdater.schedule())), this._register(this.viewsService.onDidChangeFocusedView(() => {
        this.titleIncludesFocusedView && this.titleUpdater.schedule();
      })), this._register(this.contextKeyService.onDidChangeContext(e => {
        e.affectsSome(this.variables) && this.titleUpdater.schedule();
      })), this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => this.titleUpdater.schedule()));
    }
    onConfigurationChanged(e) {
      const t = e.affectsConfiguration("window.title");
      t && this.checkTitleVariables(), (t || e.affectsConfiguration("window.titleSeparator")) && this.titleUpdater.schedule();
    }
    checkTitleVariables() {
      const e = this.configurationService.getValue("window.title");
      typeof e == "string" && (this.titleIncludesFocusedView = e.includes("${focusedView}"), this.titleIncludesEditorState = e.includes("${activeEditorState}"));
    }
    onActiveEditorChange() {
      this.activeEditorListeners.clear(), this.titleUpdater.schedule();
      const e = this.editorService.activeEditor;
      if (e && (this.activeEditorListeners.add(e.onDidChangeDirty(() => this.titleUpdater.schedule())), this.activeEditorListeners.add(e.onDidChangeLabel(() => this.titleUpdater.schedule()))), this.titleIncludesFocusedView) {
        const t = this.editorService.activeTextEditorControl,
          n = [];
        Wp(t) ? n.push(t) : XP(t) && n.push(t.getOriginalEditor(), t.getModifiedEditor());
        for (const i of n) this.activeEditorListeners.add(i.onDidBlurEditorText(() => this.titleUpdater.schedule())), this.activeEditorListeners.add(i.onDidFocusEditorText(() => this.titleUpdater.schedule()));
      }
      this.titleIncludesEditorState && this.activeEditorListeners.add(this.decorationsService.onDidChangeDecorations(() => this.titleUpdater.schedule()));
    }
    doUpdateTitle() {
      const e = this.getFullWindowTitle();
      if (e !== this.title) {
        let t = e;
        Q5e(t) || (t = this.productService.nameLong);
        const n = dee(this.windowId, !0).window;
        !n.document.title && Di && (t === this.productService.nameLong || t === Oph(this.productService.nameShort, this.environmentService.cdpPort)) && (n.document.title = `${t} ${ime.TITLE_DIRTY}`), n.document.title = t, this.title = e, this.onDidChangeEmitter.fire();
      }
    }
    getFullWindowTitle() {
      if (this.environmentService.isGlass) return Oph(this.productService.nameShort, this.environmentService.cdpPort);
      const {
        prefix: e,
        suffix: t
      } = this.getTitleDecorations();
      let n = this.getWindowTitle() || this.productService.nameLong;
      return e && (n = `${e} ${n}`), t && (n = `${n} ${t}`), n.replace(/[^\S ]/g, " ");
    }
    getTitleDecorations() {
      let e, t;
      return this.properties.prefix && (e = this.properties.prefix), this.environmentService.isExtensionDevelopment && (e = e ? `${ime.NLS_EXTENSION_HOST} - ${e}` : ime.NLS_EXTENSION_HOST), this.properties.isAdmin && (t = ime.NLS_USER_IS_ADMIN), {
        prefix: e,
        suffix: t
      };
    }
    updateProperties(e) {
      const t = typeof e.isAdmin == "boolean" ? e.isAdmin : this.properties.isAdmin,
        n = typeof e.isPure == "boolean" ? e.isPure : this.properties.isPure,
        i = typeof e.prefix == "string" ? e.prefix : this.properties.prefix;
      (t !== this.properties.isAdmin || n !== this.properties.isPure || i !== this.properties.prefix) && (this.properties.isAdmin = t, this.properties.isPure = n, this.properties.prefix = i, this.titleUpdater.schedule());
    }
    registerVariables(e) {
      let t = !1;
      for (const {
        name: n,
        contextKey: i
      } of e) this.variables.has(i) || (this.variables.set(i, n), t = !0);
      t && this.titleUpdater.schedule();
    }
    getWindowTitle() {
      const e = this.editorService.activeEditor,
        t = this.contextService.getWorkspace();
      let n;
      t.configuration ? n = t.configuration : t.folders.length && (n = t.folders[0].uri);
      const i = Cd.getOriginalUri(e, {
        supportSideBySide: Qd.PRIMARY
      });
      let r = i ? fl(i) : void 0;
      r?.path === "." && (r = void 0);
      let s;
      this.contextService.getWorkbenchState() === 2 ? s = t.folders[0] : i && (s = this.contextService.getWorkspaceFolder(i) ?? void 0);
      let o;
      if (this.environmentService.remoteAuthority && !Fl) o = this.labelService.getHostLabel(ft.vscodeRemote, this.environmentService.remoteAuthority);else {
        const F = WVt(t);
        F && (o = this.labelService.getHostLabel(F.scheme, F.authority));
      }
      const a = e ? e.getTitle(0) : "",
        c = e ? e.getTitle(1) : a,
        l = e ? e.getTitle(2) : c,
        u = r ? _o(r) : "",
        h = r ? this.labelService.getUriLabel(r, {
          relative: !0
        }) : "",
        p = r ? this.labelService.getUriLabel(r) : "",
        g = this.labelService.getWorkspaceLabel(t),
        f = this.labelService.getWorkspaceLabel(t, {
          verbose: 0
        }),
        v = n ? this.labelService.getUriLabel(n) : "",
        b = s ? s.name : "",
        y = s ? this.labelService.getUriLabel(s.uri) : "",
        w = e?.isDirty() && !e.isSaving() ? ime.TITLE_DIRTY : "",
        E = this.productService.nameLong,
        x = this.userDataProfileService.currentProfile.isDefault ? "" : this.userDataProfileService.currentProfile.name,
        A = this.viewsService.getFocusedViewName(),
        M = i ? this.decorationsService.getDecoration(i, !1)?.tooltip : void 0,
        D = {};
      for (const [F, H] of this.variables) D[H] = this.contextKeyService.getContextKeyValue(F) ?? "";
      let L = this.configurationService.getValue("window.title");
      typeof L != "string" && (L = BGp), !this.titleIncludesEditorState && this.accessibilityService.isScreenReaderOptimized() && this.configurationService.getValue("accessibility.windowTitleOptimized") && (L += "${separator}${activeEditorState}");
      let O = this.configurationService.getValue("window.titleSeparator");
      return typeof O != "string" && (O = UGp), u9u(L, {
        ...D,
        activeEditorShort: a,
        activeEditorLong: l,
        activeEditorMedium: c,
        activeFolderShort: u,
        activeFolderMedium: h,
        activeFolderLong: p,
        rootName: g,
        rootPath: v,
        rootNameShort: f,
        folderName: b,
        folderPath: y,
        dirty: w,
        appName: E,
        remoteName: o,
        profileName: x,
        focusedView: A,
        activeEditorState: M,
        separator: {
          label: O
        }
      });
    }
    isCustomTitleFormat() {
      if (this.accessibilityService.isScreenReaderOptimized() || this.titleIncludesEditorState) return !0;
      const e = this.configurationService.inspect("window.title"),
        t = this.configurationService.inspect("window.titleSeparator");
      return e.value !== e.defaultValue || t.value !== t.defaultValue;
    }
  };
ime.NLS_USER_IS_ADMIN = k(Ho ? 3993 : 3994, null), ime.NLS_EXTENSION_HOST = k(3995, null), ime.TITLE_DIRTY = "\u25CF ", ime = re([C(2, qt), C(3, Tn), C(4, hn), C(5, fH), C(6, ei), C(7, pc), C(8, Z_), C(9, Ko), C(10, Oc), C(11, _ae), C(12, Cm)], ime);
var lRy = !1;
lRy || (console.log = () => {}, console.info = () => {});
var dyr = yn.as(gu.Configuration);
(function () {
  ls(Azt.ID, Azt, ds.Eventually), ls(M1t.ID, M1t, ds.AfterRestored), dyr.registerConfiguration({
    ...lz,
    properties: {
      "workbench.externalBrowser": {
        type: "string",
        markdownDescription: k(4047, null),
        included: rb,
        restricted: !0
      },
      "workbench.editor.titleScrollbarSizing": {
        type: "string",
        enum: ["default", "large"],
        enumDescriptions: [k(4048, null), k(4049, null)],
        description: k(4050, null),
        default: "default"
      },
      "workbench.editor.showTabs": {
        type: "string",
        enum: ["multiple", "single", "none"],
        enumDescriptions: [k(4051, null), k(4052, null), k(4053, null)],
        description: k(4054, null),
        default: "multiple"
      },
      "workbench.editor.editorActionsLocation": {
        type: "string",
        enum: ["default", "titleBar", "hidden"],
        markdownEnumDescriptions: [k(4055, null, "`#workbench.editor.showTabs#`", "`none`"), k(4056, null), k(4057, null)],
        markdownDescription: k(4058, null),
        default: "default"
      },
      "workbench.editor.alwaysShowEditorActions": {
        type: "boolean",
        markdownDescription: k(4059, null),
        default: !1
      },
      "workbench.editor.wrapTabs": {
        type: "boolean",
        markdownDescription: k(4060, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.scrollToSwitchTabs": {
        type: "boolean",
        markdownDescription: k(4061, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.highlightModifiedTabs": {
        type: "boolean",
        markdownDescription: k(4062, null, "`#workbench.editor.showTabs#`", "multiple"),
        default: !1
      },
      "workbench.editor.decorations.badges": {
        type: "boolean",
        markdownDescription: k(4063, null),
        default: !0
      },
      "workbench.editor.decorations.colors": {
        type: "boolean",
        markdownDescription: k(4064, null),
        default: !0
      },
      [iye.SETTING_ID_ENABLED]: {
        type: "boolean",
        markdownDescription: k(4065, null),
        default: !0
      },
      [iye.SETTING_ID_PATTERNS]: {
        type: "object",
        markdownDescription: (() => {
          let n = k(4066, null);
          return n += `
- ` + [k(4067, null), k(4068, null), k(4069, null), k(4070, null), k(4071, null)].join(`
- `), n += `

` + k(4072, null), n;
        })(),
        additionalProperties: {
          type: ["string", "null"],
          markdownDescription: k(4073, null),
          minLength: 1,
          pattern: ".*[a-zA-Z0-9].*"
        },
        default: {}
      },
      "workbench.editor.labelFormat": {
        type: "string",
        enum: ["default", "short", "medium", "long"],
        enumDescriptions: [k(4074, null), k(4075, null), k(4076, null), k(4077, null)],
        default: "default",
        description: k(4078, null)
      },
      "workbench.editor.untitled.labelFormat": {
        type: "string",
        enum: ["content", "name"],
        enumDescriptions: [k(4079, null), k(4080, null)],
        default: "content",
        description: k(4081, null)
      },
      "workbench.editor.empty.hint": {
        type: "string",
        enum: ["text", "hidden"],
        default: "text",
        markdownDescription: k(4082, null)
      },
      "workbench.editor.languageDetection": {
        type: "boolean",
        default: !0,
        description: k(4083, null),
        scope: 6
      },
      "workbench.editor.historyBasedLanguageDetection": {
        type: "boolean",
        default: !0,
        description: k(4084, null)
      },
      "workbench.editor.preferHistoryBasedLanguageDetection": {
        type: "boolean",
        default: !1,
        description: k(4085, null)
      },
      "workbench.editor.languageDetectionHints": {
        type: "object",
        default: {
          untitledEditors: !0,
          notebookEditors: !0
        },
        description: k(4086, null),
        additionalProperties: !1,
        properties: {
          untitledEditors: {
            type: "boolean",
            description: k(4087, null)
          },
          notebookEditors: {
            type: "boolean",
            description: k(4088, null)
          }
        }
      },
      "workbench.editor.tabActionLocation": {
        type: "string",
        enum: ["left", "right"],
        default: "right",
        markdownDescription: k(4089, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.tabActionCloseVisibility": {
        type: "boolean",
        default: !0,
        description: k(4090, null)
      },
      "workbench.editor.tabActionUnpinVisibility": {
        type: "boolean",
        default: !0,
        description: k(4091, null)
      },
      "workbench.editor.tabSizing": {
        type: "string",
        enum: ["fit", "shrink", "fixed"],
        default: "fit",
        enumDescriptions: [k(4092, null), k(4093, null), k(4094, null)],
        markdownDescription: k(4095, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.tabSizingFixedMinWidth": {
        type: "number",
        default: 50,
        minimum: 38,
        markdownDescription: k(4096, null, "`#workbench.editor.tabSizing#`", "`fixed`")
      },
      "workbench.editor.tabSizingFixedMaxWidth": {
        type: "number",
        default: 160,
        minimum: 38,
        markdownDescription: k(4097, null, "`#workbench.editor.tabSizing#`", "`fixed`")
      },
      "window.density.editorTabHeight": {
        type: "string",
        enum: ["default", "compact"],
        default: "default",
        markdownDescription: k(4098, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.pinnedTabSizing": {
        type: "string",
        enum: ["normal", "compact", "shrink"],
        default: "normal",
        enumDescriptions: [k(4099, null), k(4100, null), k(4101, null)],
        markdownDescription: k(4102, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.pinnedTabsOnSeparateRow": {
        type: "boolean",
        default: !1,
        markdownDescription: k(4103, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.preventPinnedEditorClose": {
        type: "string",
        enum: ["keyboardAndMouse", "keyboard", "mouse", "never"],
        default: "keyboardAndMouse",
        enumDescriptions: [k(4104, null), k(4105, null), k(4106, null), k(4107, null)],
        description: k(4108, null)
      },
      "workbench.editor.splitSizing": {
        type: "string",
        enum: ["auto", "distribute", "split"],
        default: "auto",
        enumDescriptions: [k(4109, null), k(4110, null), k(4111, null)],
        description: k(4112, null)
      },
      "workbench.editor.splitOnDragAndDrop": {
        type: "boolean",
        default: !0,
        description: k(4113, null)
      },
      "workbench.editor.dragToOpenWindow": {
        type: "boolean",
        default: !0,
        markdownDescription: k(4114, null)
      },
      "workbench.editor.focusRecentEditorAfterClose": {
        type: "boolean",
        description: k(4115, null),
        default: !0
      },
      "workbench.editor.showIcons": {
        type: "boolean",
        description: k(4116, null),
        default: !0
      },
      "workbench.editor.enablePreview": {
        type: "boolean",
        description: k(4117, null),
        default: !0
      },
      "workbench.editor.enablePreviewFromQuickOpen": {
        type: "boolean",
        markdownDescription: k(4118, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.enablePreviewFromCodeNavigation": {
        type: "boolean",
        markdownDescription: k(4119, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.closeOnFileDelete": {
        type: "boolean",
        description: k(4120, null),
        default: !1
      },
      "workbench.editor.openPositioning": {
        type: "string",
        enum: ["left", "right", "first", "last"],
        default: "right",
        markdownDescription: k(4121, null, "`left`", "`right`", "`first`", "`last`")
      },
      "workbench.editor.openSideBySideDirection": {
        type: "string",
        enum: ["right", "down"],
        default: "right",
        markdownDescription: k(4122, null)
      },
      "workbench.editor.closeEmptyGroups": {
        type: "boolean",
        description: k(4123, null),
        default: !0
      },
      "workbench.editor.revealIfOpen": {
        type: "boolean",
        description: k(4124, null),
        default: !1
      },
      "workbench.editor.mouseBackForwardToNavigate": {
        type: "boolean",
        description: k(4125, null),
        default: !0
      },
      "workbench.editor.navigationScope": {
        type: "string",
        enum: ["default", "editorGroup", "editor"],
        default: "default",
        markdownDescription: k(4126, null),
        enumDescriptions: [k(4127, null), k(4128, null), k(4129, null)]
      },
      "workbench.editor.restoreViewState": {
        type: "boolean",
        markdownDescription: k(4130, null, "`#workbench.editor.sharedViewState#`"),
        default: !0,
        scope: 6
      },
      "workbench.editor.sharedViewState": {
        type: "boolean",
        description: k(4131, null),
        default: !1
      },
      "workbench.editor.splitInGroupLayout": {
        type: "string",
        enum: ["vertical", "horizontal"],
        default: "horizontal",
        markdownDescription: k(4132, null),
        enumDescriptions: [k(4133, null), k(4134, null)]
      },
      "workbench.editor.centeredLayoutAutoResize": {
        type: "boolean",
        default: !0,
        description: k(4135, null)
      },
      "workbench.editor.centeredLayoutFixedWidth": {
        type: "boolean",
        default: !1,
        description: k(4136, null)
      },
      "workbench.editor.doubleClickTabToToggleEditorGroupSizes": {
        type: "string",
        enum: ["maximize", "expand", "off"],
        default: "expand",
        markdownDescription: k(4137, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        enumDescriptions: [k(4138, null), k(4139, null), k(4140, null)]
      },
      "workbench.editor.limit.enabled": {
        type: "boolean",
        default: !1,
        description: k(4141, null)
      },
      "workbench.editor.limit.value": {
        type: "number",
        default: 10,
        exclusiveMinimum: 0,
        markdownDescription: k(4142, null, "`#workbench.editor.limit.perEditorGroup#`")
      },
      "workbench.editor.limit.excludeDirty": {
        type: "boolean",
        default: !1,
        description: k(4143, null)
      },
      "workbench.editor.limit.perEditorGroup": {
        type: "boolean",
        default: !1,
        description: k(4144, null)
      },
      "workbench.localHistory.enabled": {
        type: "boolean",
        default: !0,
        description: k(4145, null),
        scope: 5
      },
      "workbench.localHistory.maxFileSize": {
        type: "number",
        default: 256,
        minimum: 1,
        description: k(4146, null),
        scope: 5
      },
      "workbench.localHistory.maxFileEntries": {
        type: "number",
        default: 50,
        minimum: 0,
        description: k(4147, null),
        scope: 5
      },
      "workbench.localHistory.exclude": {
        type: "object",
        patternProperties: {
          ".*": {
            type: "boolean"
          }
        },
        markdownDescription: k(4148, null),
        scope: 5
      },
      "workbench.localHistory.mergeWindow": {
        type: "number",
        default: 10,
        minimum: 1,
        markdownDescription: k(4149, null),
        scope: 5
      },
      "workbench.commandPalette.history": {
        type: "number",
        description: k(4150, null),
        default: 50,
        minimum: 0
      },
      "workbench.commandPalette.preserveInput": {
        type: "boolean",
        description: k(4151, null),
        default: !1
      },
      "workbench.commandPalette.experimental.suggestCommands": {
        type: "boolean",
        tags: ["experimental"],
        description: k(4152, null),
        default: !1
      },
      "workbench.commandPalette.experimental.askChatLocation": {
        type: "string",
        tags: ["experimental"],
        description: k(4153, null),
        default: "chatView",
        enum: ["chatView", "quickChat"],
        enumDescriptions: [k(4154, null), k(4155, null)]
      },
      "workbench.commandPalette.experimental.enableNaturalLanguageSearch": {
        type: "boolean",
        tags: ["experimental"],
        description: k(4156, null),
        default: !0
      },
      "workbench.quickOpen.closeOnFocusLost": {
        type: "boolean",
        description: k(4157, null),
        default: !0
      },
      "workbench.quickOpen.preserveInput": {
        type: "boolean",
        description: k(4158, null),
        default: !1
      },
      "workbench.quickOpen.width": {
        type: "number",
        description: k(4159, null),
        default: 820,
        minimum: 580,
        maximum: 1e3
      },
      "workbench.settings.openDefaultSettings": {
        type: "boolean",
        description: k(4160, null),
        default: !1
      },
      "workbench.settings.useSplitJSON": {
        type: "boolean",
        markdownDescription: k(4161, null),
        default: !1
      },
      "workbench.settings.openDefaultKeybindings": {
        type: "boolean",
        description: k(4162, null),
        default: !1
      },
      "workbench.sideBar.location": {
        type: "string",
        enum: ["left", "right"],
        default: rYe,
        description: k(4163, null)
      },
      "workbench.panel.showLabels": {
        type: "boolean",
        default: !0,
        description: k(4164, null)
      },
      "workbench.panel.defaultLocation": {
        type: "string",
        enum: ["left", "bottom", "top", "right"],
        default: "bottom",
        description: k(4165, null)
      },
      "workbench.panel.opensMaximized": {
        type: "string",
        enum: ["always", "never", "preserve"],
        default: "preserve",
        description: k(4166, null),
        enumDescriptions: [k(4167, null), k(4168, null), k(4169, null)]
      },
      "workbench.secondarySideBar.showLabels": {
        type: "boolean",
        default: !0,
        markdownDescription: k(4170, null, "`#workbench.activityBar.location#`", "`top`")
      },
      "workbench.statusBar.visible": {
        type: "boolean",
        default: !0,
        description: k(4171, null)
      },
      "workbench.activityBar.location": {
        type: "string",
        enum: ["default", "top", "bottom", "hidden"],
        default: "default",
        markdownDescription: k(4172, null),
        enumDescriptions: [k(4173, null), k(4174, null), k(4175, null), k(4176, null)]
      },
      [u9e]: {
        type: "string",
        enum: ["horizontal", "vertical"],
        default: "horizontal",
        description: k(4177, null)
      },
      "workbench.activityBar.iconClickBehavior": {
        type: "string",
        enum: ["toggle", "focus"],
        default: "toggle",
        markdownDescription: k(4178, null, "`#workbench.activityBar.location#`", "`default`"),
        enumDescriptions: [k(4179, null), k(4180, null)]
      },
      "workbench.view.alwaysShowHeaderActions": {
        type: "boolean",
        default: !1,
        description: k(4181, null)
      },
      "workbench.view.showQuietly": {
        type: "object",
        description: k(4182, null),
        scope: 4,
        properties: {
          "workbench.panel.output": {
            type: "boolean",
            description: k(4183, null)
          }
        },
        additionalProperties: !1
      },
      "workbench.fontAliasing": {
        type: "string",
        enum: ["default", "antialiased", "none", "auto"],
        default: "default",
        description: k(4184, null),
        enumDescriptions: [k(4185, null), k(4186, null), k(4187, null), k(4188, null)],
        included: Di
      },
      "workbench.settings.editor": {
        type: "string",
        enum: ["ui", "json"],
        enumDescriptions: [k(4189, null), k(4190, null)],
        description: k(4191, null),
        default: "ui",
        scope: 4
      },
      "workbench.hover.delay": {
        type: "number",
        description: k(4192, null),
        default: 250,
        minimum: 0
      },
      "workbench.reduceMotion": {
        type: "string",
        description: k(4193, null),
        enumDescriptions: [k(4194, null), k(4195, null), k(4196, null)],
        default: "auto",
        tags: ["accessibility"],
        enum: ["on", "off", "auto"]
      },
      "workbench.navigationControl.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: k(4197, null)
      },
      "workbench.agentsWindowButton.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: k(4198, null)
      },
      "workbench.layoutControl.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: k(4199, null)
      },
      "workbench.layoutControl.type": {
        type: "string",
        enum: ["menu", "toggles", "both"],
        enumDescriptions: [k(4200, null), k(4201, null), k(4202, null)],
        default: "both",
        description: k(4203, null)
      },
      "workbench.tips.enabled": {
        type: "boolean",
        default: !0,
        description: k(4204, null)
      }
    }
  });
  let t = k(4205, null);
  t += `
- ` + [k(4206, null), k(4207, null), k(4208, null), k(4209, null), k(4210, null), k(4211, null), k(4212, null), k(4213, null), k(4214, null), k(4215, null), k(4216, null), k(4217, null), k(4218, null), k(4219, null), k(4220, null), k(4221, null), k(4222, null), k(4223, null), k(4224, null, "`accessibility.windowTitleOptimized`"), k(4225, null)].join(`
- `), dyr.registerConfiguration({
    ...SAo,
    properties: {
      "window.title": {
        type: "string",
        default: BGp,
        markdownDescription: t
      },
      "window.titleSeparator": {
        type: "string",
        default: UGp,
        markdownDescription: k(4226, null, "`#window.title#`")
      },
      "window.commandCenter": {
        type: "boolean",
        default: !1,
        markdownDescription: k(4227, null)
      },
      "window.menuBarVisibility": {
        type: "string",
        enum: ["classic", "visible", "toggle", "hidden", "compact"],
        markdownEnumDescriptions: [k(4228, null), k(4229, null), k(Di ? 4230 : 4231, null), k(4232, null), Fl ? k(4233, null) : k(4234, null, "`#window.titleBarStyle#`", "`native`")],
        default: Fl ? "compact" : "classic",
        scope: 1,
        markdownDescription: k(Di ? 4235 : 4236, null),
        included: Ho || ff || Fl
      },
      "window.enableMenuBarMnemonics": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: k(4237, null),
        included: !1
      },
      "window.customMenuBarAltFocus": {
        type: "boolean",
        default: !1,
        scope: 1,
        markdownDescription: k(4238, null),
        included: !1
      },
      "window.openFilesInNewWindow": {
        type: "string",
        enum: ["on", "off", "default"],
        enumDescriptions: [k(4239, null), k(4240, null), k(Di ? 4241 : 4242, null)],
        default: "off",
        scope: 1,
        markdownDescription: k(Di ? 4243 : 4244, null)
      },
      "window.openFoldersInNewWindow": {
        type: "string",
        enum: ["on", "off", "default"],
        enumDescriptions: [k(4245, null), k(4246, null), k(4247, null)],
        default: "default",
        scope: 1,
        markdownDescription: k(4248, null)
      },
      "window.confirmBeforeClose": {
        type: "string",
        enum: ["always", "keyboardOnly", "never"],
        enumDescriptions: [k(Fl ? 4249 : 4250, null), k(Fl ? 4251 : 4252, null), k(Fl ? 4253 : 4254, null)],
        default: Fl && !bns() ? "keyboardOnly" : "never",
        markdownDescription: k(Fl ? 4255 : 4256, null),
        scope: 1
      }
    }
  }), ls(Rzt.ID, Rzt, ds.Eventually), dyr.registerConfiguration({
    ...yAo,
    properties: {
      "problems.visibility": {
        type: "boolean",
        default: !0,
        description: k(4257, null)
      }
    }
  }), dyr.registerConfiguration({
    id: "zenMode",
    order: 9,
    title: k(4258, null),
    type: "object",
    properties: {
      "zenMode.fullScreen": {
        type: "boolean",
        default: !0,
        description: k(4259, null)
      },
      "zenMode.centerLayout": {
        type: "boolean",
        default: !0,
        description: k(4260, null)
      },
      "zenMode.showTabs": {
        type: "string",
        enum: ["multiple", "single", "none"],
        description: k(4261, null),
        enumDescriptions: [k(4262, null), k(4263, null), k(4264, null)],
        default: "multiple"
      },
      "zenMode.hideStatusBar": {
        type: "boolean",
        default: !0,
        description: k(4265, null)
      },
      "zenMode.hideActivityBar": {
        type: "boolean",
        default: !0,
        description: k(4266, null)
      },
      "zenMode.hideLineNumbers": {
        type: "boolean",
        default: !0,
        description: k(4267, null)
      },
      "zenMode.restore": {
        type: "boolean",
        default: !0,
        description: k(4268, null)
      },
      "zenMode.silentNotifications": {
        type: "boolean",
        default: !0,
        description: k(4269, null)
      }
    }
  });
})(), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.activityBar.visible",
  migrateFn: e => {
    const t = [];
    return e !== void 0 && t.push(["workbench.activityBar.visible", {
      value: void 0
    }]), e === !1 && t.push(["workbench.activityBar.location", {
      value: "hidden"
    }]), t;
  }
}]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.activityBar.location",
  migrateFn: e => {
    const t = [];
    return e === "side" && t.push(["workbench.activityBar.location", {
      value: "default"
    }]), t;
  }
}]), yn.as(j2.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.editor.doubleClickTabToToggleEditorGroupSizes",
  migrateFn: e => {
    const t = [];
    return typeof e == "boolean" && (e = e ? "expand" : "off", t.push(["workbench.editor.doubleClickTabToToggleEditorGroupSizes", {
      value: e
    }])), t;
  }
}, {
  key: "workbench.editor.showTabs",
  migrateFn: e => {
    const t = [];
    return typeof e == "boolean" && (e = e ? "multiple" : "single", t.push(["workbench.editor.showTabs", {
      value: e
    }])), t;
  }
}, {
  key: "workbench.editor.tabCloseButton",
  migrateFn: e => {
    const t = [];
    return e === "left" || e === "right" ? t.push(["workbench.editor.tabActionLocation", {
      value: e
    }]) : e === "off" && t.push(["workbench.editor.tabActionCloseVisibility", {
      value: !1
    }]), t;
  }
}, {
  key: "zenMode.hideTabs",
  migrateFn: e => {
    const t = [["zenMode.hideTabs", {
      value: void 0
    }]];
    return e === !0 && t.push(["zenMode.showTabs", {
      value: "single"
    }]), t;
  }
}]), I(), zo(), ut(), ep(), ka(), we(), Jt(), ms(), Lp(), ow(), Ct(), zC();
function $Gp(e) {
  return [uh({
    id: "undo",
    label: k(3183, null),
    run: () => _C().execCommand("undo")
  }), uh({
    id: "redo",
    label: k(3184, null),
    run: () => _C().execCommand("redo")
  }), new Jc(), uh({
    id: "editor.action.clipboardCutAction",
    label: k(3185, null),
    run: () => _C().execCommand("cut")
  }), uh({
    id: "editor.action.clipboardCopyAction",
    label: k(3186, null),
    run: () => _C().execCommand("copy")
  }), uh({
    id: "editor.action.clipboardPasteAction",
    label: k(3187, null),
    run: async t => {
      const n = await e.readText();
      if (Lgt(t) || z_n(t)) {
        const i = t.selectionStart || 0,
          r = t.selectionEnd || 0;
        t.value = `${t.value.substring(0, i)}${n}${t.value.substring(r, t.value.length)}`, t.selectionStart = i + n.length, t.selectionEnd = t.selectionStart, t.dispatchEvent(new Event("input", {
          bubbles: !0,
          cancelable: !0
        }));
      }
    }
  }), new Jc(), uh({
    id: "editor.action.selectAll",
    label: k(3188, null),
    run: () => _C().execCommand("selectAll")
  })];
}
var GGn = class extends Ee {
  constructor(e, t, n) {
    super(), this.layoutService = e, this.contextMenuService = t, this.clipboardService = n, this.textInputActions = new zf(() => $Gp(this.clipboardService)), this.registerListeners();
  }
  registerListeners() {
    this._register(It.runAndSubscribe(this.layoutService.onDidAddContainer, ({
      container: e,
      disposables: t
    }) => {
      t.add(Yt(e, "contextmenu", n => this.onContextMenu(Ii(e), n)));
    }, {
      container: this.layoutService.mainContainer,
      disposables: this._store
    }));
  }
  onContextMenu(e, t) {
    if (t.defaultPrevented) return;
    const n = t.target;
    if (!Lgt(n) && !z_n(n)) return;
    Xc.stop(t, !0);
    const i = new sb(e, t);
    this.contextMenuService.showContextMenu({
      getAnchor: () => i,
      getActions: () => this.textInputActions.value,
      getActionsContext: () => n
    });
  }
};
GGn.ID = "workbench.contrib.textInputActionsProvider", GGn = re([C(0, Vc), C(1, Jo), C(2, Fu)], GGn), ls(GGn.ID, GGn, ds.BlockRestore), I(), ut(), Qt(), Fo(), ao(), f$(), Tm(), Ct(), ii(), we(), Jt(), cw(), Sn(), dn(), jg(), gn(), DI(), pr(), ni(), Vn(), mA(), Hr(), _h(), Xn(), gL(), Uu(), rQ(), jc(), OA(), I(), ut();
var hyr = "rendererLog",
  $xt = {
    id: hyr,
    name: k(12926, null)
  },
  pyr = "workbench.action.showWindowLog";
Wi(), tc(), py(), $i(), OW(), M8(), tf(), tr(), wi(), x0t(), Tu(), sf(), mc(), Na(), Ks(), Tbe(), Mp();