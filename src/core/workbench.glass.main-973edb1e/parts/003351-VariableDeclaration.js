var NSb = (() => {
    if (vr && vw) return "${activeEditorShort}${separator}${rootName}${separator}${profileName}";
    const t = "${dirty}${activeEditorShort}${separator}${rootName}${separator}${profileName}${separator}${appName}";
    return ih ? t + "${separator}${remoteName}" : t;
  })(),
  LSb = vr ? " \u2014 " : " - ",
  nIe = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d, h) {
      super(), this.configurationService = n, this.contextKeyService = i, this.environmentService = s, this.contextService = o, this.labelService = a, this.userDataProfileService = l, this.productService = c, this.viewsService = u, this.decorationsService = d, this.accessibilityService = h, this.properties = {
        isPure: !0,
        isAdmin: !1,
        prefix: void 0
      }, this.variables = new Map(), this.activeEditorListeners = this._register(new Pt()), this.titleUpdater = this._register(new Wu(() => this.doUpdateTitle(), 0)), this.onDidChangeEmitter = this._register(new Ze()), this.onDidChange = this.onDidChangeEmitter.event, this.titleIncludesFocusedView = !1, this.titleIncludesEditorState = !1, this.editorService = r.createScoped(e, this._store), this.windowId = t.vscodeWindowId, this.checkTitleVariables(), this.registerListeners();
    }
    get value() {
      return this.title ?? "";
    }
    get workspaceName() {
      return this.labelService.getWorkspaceLabel(this.contextService.getWorkspace());
    }
    get fileName() {
      const t = this.editorService.activeEditor;
      if (!t) return;
      const e = t.getTitle(0);
      return `${t?.isDirty() && !t.isSaving() ? nIe.TITLE_DIRTY : ""}${e}`;
    }
    registerListeners() {
      this._register(this.configurationService.onDidChangeConfiguration(t => this.onConfigurationChanged(t))), this._register(this.editorService.onDidActiveEditorChange(() => this.onActiveEditorChange())), this._register(this.contextService.onDidChangeWorkspaceFolders(() => this.titleUpdater.schedule())), this._register(this.contextService.onDidChangeWorkbenchState(() => this.titleUpdater.schedule())), this._register(this.contextService.onDidChangeWorkspaceName(() => this.titleUpdater.schedule())), this._register(this.labelService.onDidChangeFormatters(() => this.titleUpdater.schedule())), this._register(this.userDataProfileService.onDidChangeCurrentProfile(() => this.titleUpdater.schedule())), this._register(this.viewsService.onDidChangeFocusedView(() => {
        this.titleIncludesFocusedView && this.titleUpdater.schedule();
      })), this._register(this.contextKeyService.onDidChangeContext(t => {
        t.affectsSome(this.variables) && this.titleUpdater.schedule();
      })), this._register(this.accessibilityService.onDidChangeScreenReaderOptimized(() => this.titleUpdater.schedule()));
    }
    onConfigurationChanged(t) {
      const e = t.affectsConfiguration("window.title");
      e && this.checkTitleVariables(), (e || t.affectsConfiguration("window.titleSeparator")) && this.titleUpdater.schedule();
    }
    checkTitleVariables() {
      const t = this.configurationService.getValue("window.title");
      typeof t == "string" && (this.titleIncludesFocusedView = t.includes("${focusedView}"), this.titleIncludesEditorState = t.includes("${activeEditorState}"));
    }
    onActiveEditorChange() {
      this.activeEditorListeners.clear(), this.titleUpdater.schedule();
      const t = this.editorService.activeEditor;
      if (t && (this.activeEditorListeners.add(t.onDidChangeDirty(() => this.titleUpdater.schedule())), this.activeEditorListeners.add(t.onDidChangeLabel(() => this.titleUpdater.schedule()))), this.titleIncludesFocusedView) {
        const e = this.editorService.activeTextEditorControl,
          n = [];
        Z1(e) ? n.push(e) : Gj(e) && n.push(e.getOriginalEditor(), e.getModifiedEditor());
        for (const i of n) this.activeEditorListeners.add(i.onDidBlurEditorText(() => this.titleUpdater.schedule())), this.activeEditorListeners.add(i.onDidFocusEditorText(() => this.titleUpdater.schedule()));
      }
      this.titleIncludesEditorState && this.activeEditorListeners.add(this.decorationsService.onDidChangeDecorations(() => this.titleUpdater.schedule()));
    }
    doUpdateTitle() {
      const t = this.getFullWindowTitle();
      if (t !== this.title) {
        let e = t;
        Yet(e) || (e = this.productService.nameLong);
        const n = the(this.windowId, !0).window;
        !n.document.title && vr && (e === this.productService.nameLong || e === Iof(this.productService.nameShort, this.environmentService.cdpPort)) && (n.document.title = `${e} ${nIe.TITLE_DIRTY}`), n.document.title = e, this.title = t, this.onDidChangeEmitter.fire();
      }
    }
    getFullWindowTitle() {
      if (this.environmentService.isGlass) return Iof(this.productService.nameShort, this.environmentService.cdpPort);
      const {
        prefix: t,
        suffix: e
      } = this.getTitleDecorations();
      let n = this.getWindowTitle() || this.productService.nameLong;
      return t && (n = `${t} ${n}`), e && (n = `${n} ${e}`), n.replace(/[^\S ]/g, " ");
    }
    getTitleDecorations() {
      let t, e;
      return this.properties.prefix && (t = this.properties.prefix), this.environmentService.isExtensionDevelopment && (t = t ? `${nIe.NLS_EXTENSION_HOST} - ${t}` : nIe.NLS_EXTENSION_HOST), this.properties.isAdmin && (e = nIe.NLS_USER_IS_ADMIN), {
        prefix: t,
        suffix: e
      };
    }
    updateProperties(t) {
      const e = typeof t.isAdmin == "boolean" ? t.isAdmin : this.properties.isAdmin,
        n = typeof t.isPure == "boolean" ? t.isPure : this.properties.isPure,
        i = typeof t.prefix == "string" ? t.prefix : this.properties.prefix;
      (e !== this.properties.isAdmin || n !== this.properties.isPure || i !== this.properties.prefix) && (this.properties.isAdmin = e, this.properties.isPure = n, this.properties.prefix = i, this.titleUpdater.schedule());
    }
    registerVariables(t) {
      let e = !1;
      for (const {
        name: n,
        contextKey: i
      } of t) this.variables.has(i) || (this.variables.set(i, n), e = !0);
      e && this.titleUpdater.schedule();
    }
    getWindowTitle() {
      const t = this.editorService.activeEditor,
        e = this.contextService.getWorkspace();
      let n;
      e.configuration ? n = e.configuration : e.folders.length && (n = e.folders[0].uri);
      const i = $m.getOriginalUri(t, {
        supportSideBySide: Mm.PRIMARY
      });
      let r = i ? Dc(i) : void 0;
      r?.path === "." && (r = void 0);
      let s;
      this.contextService.getWorkbenchState() === 2 ? s = e.folders[0] : i && (s = this.contextService.getWorkspaceFolder(i) ?? void 0);
      let o;
      if (this.environmentService.remoteAuthority && !ih) o = this.labelService.getHostLabel(Mt.vscodeRemote, this.environmentService.remoteAuthority);else {
        const M = Lxn(e);
        M && (o = this.labelService.getHostLabel(M.scheme, M.authority));
      }
      const a = t ? t.getTitle(0) : "",
        l = t ? t.getTitle(1) : a,
        c = t ? t.getTitle(2) : l,
        u = r ? Ta(r) : "",
        d = r ? this.labelService.getUriLabel(r, {
          relative: !0
        }) : "",
        h = r ? this.labelService.getUriLabel(r) : "",
        p = this.labelService.getWorkspaceLabel(e),
        f = this.labelService.getWorkspaceLabel(e, {
          verbose: 0
        }),
        g = n ? this.labelService.getUriLabel(n) : "",
        _ = s ? s.name : "",
        b = s ? this.labelService.getUriLabel(s.uri) : "",
        y = t?.isDirty() && !t.isSaving() ? nIe.TITLE_DIRTY : "",
        S = this.productService.nameLong,
        k = this.userDataProfileService.currentProfile.isDefault ? "" : this.userDataProfileService.currentProfile.name,
        w = this.viewsService.getFocusedViewName(),
        T = i ? this.decorationsService.getDecoration(i, !1)?.tooltip : void 0,
        I = {};
      for (const [M, N] of this.variables) I[N] = this.contextKeyService.getContextKeyValue(M) ?? "";
      let A = this.configurationService.getValue("window.title");
      typeof A != "string" && (A = NSb), !this.titleIncludesEditorState && this.accessibilityService.isScreenReaderOptimized() && this.configurationService.getValue("accessibility.windowTitleOptimized") && (A += "${separator}${activeEditorState}");
      let P = this.configurationService.getValue("window.titleSeparator");
      return typeof P != "string" && (P = LSb), JZp(A, {
        ...I,
        activeEditorShort: a,
        activeEditorLong: c,
        activeEditorMedium: l,
        activeFolderShort: u,
        activeFolderMedium: d,
        activeFolderLong: h,
        rootName: p,
        rootPath: g,
        rootNameShort: f,
        folderName: _,
        folderPath: b,
        dirty: y,
        appName: S,
        remoteName: o,
        profileName: k,
        focusedView: w,
        activeEditorState: T,
        separator: {
          label: P
        }
      });
    }
    isCustomTitleFormat() {
      if (this.accessibilityService.isScreenReaderOptimized() || this.titleIncludesEditorState) return !0;
      const t = this.configurationService.inspect("window.title"),
        e = this.configurationService.inspect("window.titleSeparator");
      return t.value !== t.defaultValue || e.value !== e.defaultValue;
    }
  };
nIe.NLS_USER_IS_ADMIN = D(La ? 3993 : 3994, null), nIe.NLS_EXTENSION_HOST = D(3995, null), nIe.TITLE_DIRTY = "\u25CF ", nIe = Ae([F(2, fi), F(3, Dr), F(4, mr), F(5, wX), F(6, kr), F(7, Kp), F(8, O0), F(9, _c), F(10, bb), F(11, Zbe), F(12, Q1)], nIe);
var FHE = !1;
FHE || (console.log = () => {}, console.info = () => {});
var DKs = Ui.as(_p.Configuration);
(function () {
  Wo(ARn.ID, ARn, Ho.Eventually), Wo(bKt.ID, bKt, Ho.AfterRestored), DKs.registerConfiguration({
    ...Kpe,
    properties: {
      "workbench.externalBrowser": {
        type: "string",
        markdownDescription: D(4047, null),
        included: vw,
        restricted: !0
      },
      "workbench.editor.titleScrollbarSizing": {
        type: "string",
        enum: ["default", "large"],
        enumDescriptions: [D(4048, null), D(4049, null)],
        description: D(4050, null),
        default: "default"
      },
      "workbench.editor.showTabs": {
        type: "string",
        enum: ["multiple", "single", "none"],
        enumDescriptions: [D(4051, null), D(4052, null), D(4053, null)],
        description: D(4054, null),
        default: "multiple"
      },
      "workbench.editor.editorActionsLocation": {
        type: "string",
        enum: ["default", "titleBar", "hidden"],
        markdownEnumDescriptions: [D(4055, null, "`#workbench.editor.showTabs#`", "`none`"), D(4056, null), D(4057, null)],
        markdownDescription: D(4058, null),
        default: "default"
      },
      "workbench.editor.alwaysShowEditorActions": {
        type: "boolean",
        markdownDescription: D(4059, null),
        default: !1
      },
      "workbench.editor.wrapTabs": {
        type: "boolean",
        markdownDescription: D(4060, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.scrollToSwitchTabs": {
        type: "boolean",
        markdownDescription: D(4061, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.highlightModifiedTabs": {
        type: "boolean",
        markdownDescription: D(4062, null, "`#workbench.editor.showTabs#`", "multiple"),
        default: !1
      },
      "workbench.editor.decorations.badges": {
        type: "boolean",
        markdownDescription: D(4063, null),
        default: !0
      },
      "workbench.editor.decorations.colors": {
        type: "boolean",
        markdownDescription: D(4064, null),
        default: !0
      },
      [qPe.SETTING_ID_ENABLED]: {
        type: "boolean",
        markdownDescription: D(4065, null),
        default: !0
      },
      [qPe.SETTING_ID_PATTERNS]: {
        type: "object",
        markdownDescription: (() => {
          let n = D(4066, null);
          return n += `
- ` + [D(4067, null), D(4068, null), D(4069, null), D(4070, null), D(4071, null)].join(`
- `), n += `

` + D(4072, null), n;
        })(),
        additionalProperties: {
          type: ["string", "null"],
          markdownDescription: D(4073, null),
          minLength: 1,
          pattern: ".*[a-zA-Z0-9].*"
        },
        default: {}
      },
      "workbench.editor.labelFormat": {
        type: "string",
        enum: ["default", "short", "medium", "long"],
        enumDescriptions: [D(4074, null), D(4075, null), D(4076, null), D(4077, null)],
        default: "default",
        description: D(4078, null)
      },
      "workbench.editor.untitled.labelFormat": {
        type: "string",
        enum: ["content", "name"],
        enumDescriptions: [D(4079, null), D(4080, null)],
        default: "content",
        description: D(4081, null)
      },
      "workbench.editor.empty.hint": {
        type: "string",
        enum: ["text", "hidden"],
        default: "text",
        markdownDescription: D(4082, null)
      },
      "workbench.editor.languageDetection": {
        type: "boolean",
        default: !0,
        description: D(4083, null),
        scope: 6
      },
      "workbench.editor.historyBasedLanguageDetection": {
        type: "boolean",
        default: !0,
        description: D(4084, null)
      },
      "workbench.editor.preferHistoryBasedLanguageDetection": {
        type: "boolean",
        default: !1,
        description: D(4085, null)
      },
      "workbench.editor.languageDetectionHints": {
        type: "object",
        default: {
          untitledEditors: !0,
          notebookEditors: !0
        },
        description: D(4086, null),
        additionalProperties: !1,
        properties: {
          untitledEditors: {
            type: "boolean",
            description: D(4087, null)
          },
          notebookEditors: {
            type: "boolean",
            description: D(4088, null)
          }
        }
      },
      "workbench.editor.tabActionLocation": {
        type: "string",
        enum: ["left", "right"],
        default: "right",
        markdownDescription: D(4089, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.tabActionCloseVisibility": {
        type: "boolean",
        default: !0,
        description: D(4090, null)
      },
      "workbench.editor.tabActionUnpinVisibility": {
        type: "boolean",
        default: !0,
        description: D(4091, null)
      },
      "workbench.editor.tabSizing": {
        type: "string",
        enum: ["fit", "shrink", "fixed"],
        default: "fit",
        enumDescriptions: [D(4092, null), D(4093, null), D(4094, null)],
        markdownDescription: D(4095, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.tabSizingFixedMinWidth": {
        type: "number",
        default: 50,
        minimum: 38,
        markdownDescription: D(4096, null, "`#workbench.editor.tabSizing#`", "`fixed`")
      },
      "workbench.editor.tabSizingFixedMaxWidth": {
        type: "number",
        default: 160,
        minimum: 38,
        markdownDescription: D(4097, null, "`#workbench.editor.tabSizing#`", "`fixed`")
      },
      "window.density.editorTabHeight": {
        type: "string",
        enum: ["default", "compact"],
        default: "default",
        markdownDescription: D(4098, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.pinnedTabSizing": {
        type: "string",
        enum: ["normal", "compact", "shrink"],
        default: "normal",
        enumDescriptions: [D(4099, null), D(4100, null), D(4101, null)],
        markdownDescription: D(4102, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.pinnedTabsOnSeparateRow": {
        type: "boolean",
        default: !1,
        markdownDescription: D(4103, null, "`#workbench.editor.showTabs#`", "`multiple`")
      },
      "workbench.editor.preventPinnedEditorClose": {
        type: "string",
        enum: ["keyboardAndMouse", "keyboard", "mouse", "never"],
        default: "keyboardAndMouse",
        enumDescriptions: [D(4104, null), D(4105, null), D(4106, null), D(4107, null)],
        description: D(4108, null)
      },
      "workbench.editor.splitSizing": {
        type: "string",
        enum: ["auto", "distribute", "split"],
        default: "auto",
        enumDescriptions: [D(4109, null), D(4110, null), D(4111, null)],
        description: D(4112, null)
      },
      "workbench.editor.splitOnDragAndDrop": {
        type: "boolean",
        default: !0,
        description: D(4113, null)
      },
      "workbench.editor.dragToOpenWindow": {
        type: "boolean",
        default: !0,
        markdownDescription: D(4114, null)
      },
      "workbench.editor.focusRecentEditorAfterClose": {
        type: "boolean",
        description: D(4115, null),
        default: !0
      },
      "workbench.editor.showIcons": {
        type: "boolean",
        description: D(4116, null),
        default: !0
      },
      "workbench.editor.enablePreview": {
        type: "boolean",
        description: D(4117, null),
        default: !0
      },
      "workbench.editor.enablePreviewFromQuickOpen": {
        type: "boolean",
        markdownDescription: D(4118, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.enablePreviewFromCodeNavigation": {
        type: "boolean",
        markdownDescription: D(4119, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        default: !1
      },
      "workbench.editor.closeOnFileDelete": {
        type: "boolean",
        description: D(4120, null),
        default: !1
      },
      "workbench.editor.openPositioning": {
        type: "string",
        enum: ["left", "right", "first", "last"],
        default: "right",
        markdownDescription: D(4121, null, "`left`", "`right`", "`first`", "`last`")
      },
      "workbench.editor.openSideBySideDirection": {
        type: "string",
        enum: ["right", "down"],
        default: "right",
        markdownDescription: D(4122, null)
      },
      "workbench.editor.closeEmptyGroups": {
        type: "boolean",
        description: D(4123, null),
        default: !0
      },
      "workbench.editor.revealIfOpen": {
        type: "boolean",
        description: D(4124, null),
        default: !1
      },
      "workbench.editor.mouseBackForwardToNavigate": {
        type: "boolean",
        description: D(4125, null),
        default: !0
      },
      "workbench.editor.navigationScope": {
        type: "string",
        enum: ["default", "editorGroup", "editor"],
        default: "default",
        markdownDescription: D(4126, null),
        enumDescriptions: [D(4127, null), D(4128, null), D(4129, null)]
      },
      "workbench.editor.restoreViewState": {
        type: "boolean",
        markdownDescription: D(4130, null, "`#workbench.editor.sharedViewState#`"),
        default: !0,
        scope: 6
      },
      "workbench.editor.sharedViewState": {
        type: "boolean",
        description: D(4131, null),
        default: !1
      },
      "workbench.editor.splitInGroupLayout": {
        type: "string",
        enum: ["vertical", "horizontal"],
        default: "horizontal",
        markdownDescription: D(4132, null),
        enumDescriptions: [D(4133, null), D(4134, null)]
      },
      "workbench.editor.centeredLayoutAutoResize": {
        type: "boolean",
        default: !0,
        description: D(4135, null)
      },
      "workbench.editor.centeredLayoutFixedWidth": {
        type: "boolean",
        default: !1,
        description: D(4136, null)
      },
      "workbench.editor.doubleClickTabToToggleEditorGroupSizes": {
        type: "string",
        enum: ["maximize", "expand", "off"],
        default: "expand",
        markdownDescription: D(4137, null, "`#workbench.editor.showTabs#`", "`multiple`"),
        enumDescriptions: [D(4138, null), D(4139, null), D(4140, null)]
      },
      "workbench.editor.limit.enabled": {
        type: "boolean",
        default: !1,
        description: D(4141, null)
      },
      "workbench.editor.limit.value": {
        type: "number",
        default: 10,
        exclusiveMinimum: 0,
        markdownDescription: D(4142, null, "`#workbench.editor.limit.perEditorGroup#`")
      },
      "workbench.editor.limit.excludeDirty": {
        type: "boolean",
        default: !1,
        description: D(4143, null)
      },
      "workbench.editor.limit.perEditorGroup": {
        type: "boolean",
        default: !1,
        description: D(4144, null)
      },
      "workbench.localHistory.enabled": {
        type: "boolean",
        default: !0,
        description: D(4145, null),
        scope: 5
      },
      "workbench.localHistory.maxFileSize": {
        type: "number",
        default: 256,
        minimum: 1,
        description: D(4146, null),
        scope: 5
      },
      "workbench.localHistory.maxFileEntries": {
        type: "number",
        default: 50,
        minimum: 0,
        description: D(4147, null),
        scope: 5
      },
      "workbench.localHistory.exclude": {
        type: "object",
        patternProperties: {
          ".*": {
            type: "boolean"
          }
        },
        markdownDescription: D(4148, null),
        scope: 5
      },
      "workbench.localHistory.mergeWindow": {
        type: "number",
        default: 10,
        minimum: 1,
        markdownDescription: D(4149, null),
        scope: 5
      },
      "workbench.commandPalette.history": {
        type: "number",
        description: D(4150, null),
        default: 50,
        minimum: 0
      },
      "workbench.commandPalette.preserveInput": {
        type: "boolean",
        description: D(4151, null),
        default: !1
      },
      "workbench.commandPalette.experimental.suggestCommands": {
        type: "boolean",
        tags: ["experimental"],
        description: D(4152, null),
        default: !1
      },
      "workbench.commandPalette.experimental.askChatLocation": {
        type: "string",
        tags: ["experimental"],
        description: D(4153, null),
        default: "chatView",
        enum: ["chatView", "quickChat"],
        enumDescriptions: [D(4154, null), D(4155, null)]
      },
      "workbench.commandPalette.experimental.enableNaturalLanguageSearch": {
        type: "boolean",
        tags: ["experimental"],
        description: D(4156, null),
        default: !0
      },
      "workbench.quickOpen.closeOnFocusLost": {
        type: "boolean",
        description: D(4157, null),
        default: !0
      },
      "workbench.quickOpen.preserveInput": {
        type: "boolean",
        description: D(4158, null),
        default: !1
      },
      "workbench.quickOpen.width": {
        type: "number",
        description: D(4159, null),
        default: 820,
        minimum: 580,
        maximum: 1e3
      },
      "workbench.settings.openDefaultSettings": {
        type: "boolean",
        description: D(4160, null),
        default: !1
      },
      "workbench.settings.useSplitJSON": {
        type: "boolean",
        markdownDescription: D(4161, null),
        default: !1
      },
      "workbench.settings.openDefaultKeybindings": {
        type: "boolean",
        description: D(4162, null),
        default: !1
      },
      "workbench.sideBar.location": {
        type: "string",
        enum: ["left", "right"],
        default: Lbt,
        description: D(4163, null)
      },
      "workbench.panel.showLabels": {
        type: "boolean",
        default: !0,
        description: D(4164, null)
      },
      "workbench.panel.defaultLocation": {
        type: "string",
        enum: ["left", "bottom", "top", "right"],
        default: "bottom",
        description: D(4165, null)
      },
      "workbench.panel.opensMaximized": {
        type: "string",
        enum: ["always", "never", "preserve"],
        default: "preserve",
        description: D(4166, null),
        enumDescriptions: [D(4167, null), D(4168, null), D(4169, null)]
      },
      "workbench.secondarySideBar.showLabels": {
        type: "boolean",
        default: !0,
        markdownDescription: D(4170, null, "`#workbench.activityBar.location#`", "`top`")
      },
      "workbench.statusBar.visible": {
        type: "boolean",
        default: !0,
        description: D(4171, null)
      },
      "workbench.activityBar.location": {
        type: "string",
        enum: ["default", "top", "bottom", "hidden"],
        default: "default",
        markdownDescription: D(4172, null),
        enumDescriptions: [D(4173, null), D(4174, null), D(4175, null), D(4176, null)]
      },
      [Nbt]: {
        type: "string",
        enum: ["horizontal", "vertical"],
        default: "horizontal",
        description: D(4177, null)
      },
      "workbench.activityBar.iconClickBehavior": {
        type: "string",
        enum: ["toggle", "focus"],
        default: "toggle",
        markdownDescription: D(4178, null, "`#workbench.activityBar.location#`", "`default`"),
        enumDescriptions: [D(4179, null), D(4180, null)]
      },
      "workbench.view.alwaysShowHeaderActions": {
        type: "boolean",
        default: !1,
        description: D(4181, null)
      },
      "workbench.view.showQuietly": {
        type: "object",
        description: D(4182, null),
        scope: 4,
        properties: {
          "workbench.panel.output": {
            type: "boolean",
            description: D(4183, null)
          }
        },
        additionalProperties: !1
      },
      "workbench.fontAliasing": {
        type: "string",
        enum: ["default", "antialiased", "none", "auto"],
        default: "default",
        description: D(4184, null),
        enumDescriptions: [D(4185, null), D(4186, null), D(4187, null), D(4188, null)],
        included: vr
      },
      "workbench.settings.editor": {
        type: "string",
        enum: ["ui", "json"],
        enumDescriptions: [D(4189, null), D(4190, null)],
        description: D(4191, null),
        default: "ui",
        scope: 4
      },
      "workbench.hover.delay": {
        type: "number",
        description: D(4192, null),
        default: 250,
        minimum: 0
      },
      "workbench.reduceMotion": {
        type: "string",
        description: D(4193, null),
        enumDescriptions: [D(4194, null), D(4195, null), D(4196, null)],
        default: "auto",
        tags: ["accessibility"],
        enum: ["on", "off", "auto"]
      },
      "workbench.navigationControl.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: D(4197, null)
      },
      "workbench.agentsWindowButton.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: D(4198, null)
      },
      "workbench.layoutControl.enabled": {
        type: "boolean",
        default: !0,
        markdownDescription: D(4199, null)
      },
      "workbench.layoutControl.type": {
        type: "string",
        enum: ["menu", "toggles", "both"],
        enumDescriptions: [D(4200, null), D(4201, null), D(4202, null)],
        default: "both",
        description: D(4203, null)
      },
      "workbench.tips.enabled": {
        type: "boolean",
        default: !0,
        description: D(4204, null)
      }
    }
  });
  let e = D(4205, null);
  e += `
- ` + [D(4206, null), D(4207, null), D(4208, null), D(4209, null), D(4210, null), D(4211, null), D(4212, null), D(4213, null), D(4214, null), D(4215, null), D(4216, null), D(4217, null), D(4218, null), D(4219, null), D(4220, null), D(4221, null), D(4222, null), D(4223, null), D(4224, null, "`accessibility.windowTitleOptimized`"), D(4225, null)].join(`
- `), DKs.registerConfiguration({
    ...qpl,
    properties: {
      "window.title": {
        type: "string",
        default: NSb,
        markdownDescription: e
      },
      "window.titleSeparator": {
        type: "string",
        default: LSb,
        markdownDescription: D(4226, null, "`#window.title#`")
      },
      "window.commandCenter": {
        type: "boolean",
        default: !1,
        markdownDescription: D(4227, null)
      },
      "window.menuBarVisibility": {
        type: "string",
        enum: ["classic", "visible", "toggle", "hidden", "compact"],
        markdownEnumDescriptions: [D(4228, null), D(4229, null), D(vr ? 4230 : 4231, null), D(4232, null), ih ? D(4233, null) : D(4234, null, "`#window.titleBarStyle#`", "`native`")],
        default: ih ? "compact" : "classic",
        scope: 1,
        markdownDescription: D(vr ? 4235 : 4236, null),
        included: La || n_ || ih
      },
      "window.enableMenuBarMnemonics": {
        type: "boolean",
        default: !1,
        scope: 1,
        description: D(4237, null),
        included: !1
      },
      "window.customMenuBarAltFocus": {
        type: "boolean",
        default: !1,
        scope: 1,
        markdownDescription: D(4238, null),
        included: !1
      },
      "window.openFilesInNewWindow": {
        type: "string",
        enum: ["on", "off", "default"],
        enumDescriptions: [D(4239, null), D(4240, null), D(vr ? 4241 : 4242, null)],
        default: "off",
        scope: 1,
        markdownDescription: D(vr ? 4243 : 4244, null)
      },
      "window.openFoldersInNewWindow": {
        type: "string",
        enum: ["on", "off", "default"],
        enumDescriptions: [D(4245, null), D(4246, null), D(4247, null)],
        default: "default",
        scope: 1,
        markdownDescription: D(4248, null)
      },
      "window.confirmBeforeClose": {
        type: "string",
        enum: ["always", "keyboardOnly", "never"],
        enumDescriptions: [D(ih ? 4249 : 4250, null), D(ih ? 4251 : 4252, null), D(ih ? 4253 : 4254, null)],
        default: ih && !Jzo() ? "keyboardOnly" : "never",
        markdownDescription: D(ih ? 4255 : 4256, null),
        scope: 1
      }
    }
  }), Wo(RRn.ID, RRn, Ho.Eventually), DKs.registerConfiguration({
    ...Gpl,
    properties: {
      "problems.visibility": {
        type: "boolean",
        default: !0,
        description: D(4257, null)
      }
    }
  }), DKs.registerConfiguration({
    id: "zenMode",
    order: 9,
    title: D(4258, null),
    type: "object",
    properties: {
      "zenMode.fullScreen": {
        type: "boolean",
        default: !0,
        description: D(4259, null)
      },
      "zenMode.centerLayout": {
        type: "boolean",
        default: !0,
        description: D(4260, null)
      },
      "zenMode.showTabs": {
        type: "string",
        enum: ["multiple", "single", "none"],
        description: D(4261, null),
        enumDescriptions: [D(4262, null), D(4263, null), D(4264, null)],
        default: "multiple"
      },
      "zenMode.hideStatusBar": {
        type: "boolean",
        default: !0,
        description: D(4265, null)
      },
      "zenMode.hideActivityBar": {
        type: "boolean",
        default: !0,
        description: D(4266, null)
      },
      "zenMode.hideLineNumbers": {
        type: "boolean",
        default: !0,
        description: D(4267, null)
      },
      "zenMode.restore": {
        type: "boolean",
        default: !0,
        description: D(4268, null)
      },
      "zenMode.silentNotifications": {
        type: "boolean",
        default: !0,
        description: D(4269, null)
      }
    }
  });
})(), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.activityBar.visible",
  migrateFn: t => {
    const e = [];
    return t !== void 0 && e.push(["workbench.activityBar.visible", {
      value: void 0
    }]), t === !1 && e.push(["workbench.activityBar.location", {
      value: "hidden"
    }]), e;
  }
}]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.activityBar.location",
  migrateFn: t => {
    const e = [];
    return t === "side" && e.push(["workbench.activityBar.location", {
      value: "default"
    }]), e;
  }
}]), Ui.as(uU.ConfigurationMigration).registerConfigurationMigrations([{
  key: "workbench.editor.doubleClickTabToToggleEditorGroupSizes",
  migrateFn: t => {
    const e = [];
    return typeof t == "boolean" && (t = t ? "expand" : "off", e.push(["workbench.editor.doubleClickTabToToggleEditorGroupSizes", {
      value: t
    }])), e;
  }
}, {
  key: "workbench.editor.showTabs",
  migrateFn: t => {
    const e = [];
    return typeof t == "boolean" && (t = t ? "multiple" : "single", e.push(["workbench.editor.showTabs", {
      value: t
    }])), e;
  }
}, {
  key: "workbench.editor.tabCloseButton",
  migrateFn: t => {
    const e = [];
    return t === "left" || t === "right" ? e.push(["workbench.editor.tabActionLocation", {
      value: t
    }]) : t === "off" && e.push(["workbench.editor.tabActionCloseVisibility", {
      value: !1
    }]), e;
  }
}, {
  key: "zenMode.hideTabs",
  migrateFn: t => {
    const e = [["zenMode.hideTabs", {
      value: void 0
    }]];
    return t === !0 && e.push(["zenMode.showTabs", {
      value: "single"
    }]), e;
  }
}]), E(), gu(), Lt(), Iv(), wg(), Ve(), qn(), sa(), M_(), l2(), qt(), cP();
function OSb(t) {
  return [Cf({
    id: "undo",
    label: D(3183, null),
    run: () => bE().execCommand("undo")
  }), Cf({
    id: "redo",
    label: D(3184, null),
    run: () => bE().execCommand("redo")
  }), new Qh(), Cf({
    id: "editor.action.clipboardCutAction",
    label: D(3185, null),
    run: () => bE().execCommand("cut")
  }), Cf({
    id: "editor.action.clipboardCopyAction",
    label: D(3186, null),
    run: () => bE().execCommand("copy")
  }), Cf({
    id: "editor.action.clipboardPasteAction",
    label: D(3187, null),
    run: async e => {
      const n = await t.readText();
      if (ant(e) || g7t(e)) {
        const i = e.selectionStart || 0,
          r = e.selectionEnd || 0;
        e.value = `${e.value.substring(0, i)}${n}${e.value.substring(r, e.value.length)}`, e.selectionStart = i + n.length, e.selectionEnd = e.selectionStart, e.dispatchEvent(new Event("input", {
          bubbles: !0,
          cancelable: !0
        }));
      }
    }
  }), new Qh(), Cf({
    id: "editor.action.selectAll",
    label: D(3188, null),
    run: () => bE().execCommand("selectAll")
  })];
}
var Vzi = class extends at {
  constructor(t, e, n) {
    super(), this.layoutService = t, this.contextMenuService = e, this.clipboardService = n, this.textInputActions = new A1(() => OSb(this.clipboardService)), this.registerListeners();
  }
  registerListeners() {
    this._register(sn.runAndSubscribe(this.layoutService.onDidAddContainer, ({
      container: t,
      disposables: e
    }) => {
      e.add(si(t, "contextmenu", n => this.onContextMenu(Qr(t), n)));
    }, {
      container: this.layoutService.mainContainer,
      disposables: this._store
    }));
  }
  onContextMenu(t, e) {
    if (e.defaultPrevented) return;
    const n = e.target;
    if (!ant(n) && !g7t(n)) return;
    Md.stop(e, !0);
    const i = new rT(t, e);
    this.contextMenuService.showContextMenu({
      getAnchor: () => i,
      getActions: () => this.textInputActions.value,
      getActionsContext: () => n
    });
  }
};
Vzi.ID = "workbench.contrib.textInputActionsProvider", Vzi = Ae([F(0, Td), F(1, Og), F(2, Wf)], Vzi), Wo(Vzi.ID, Vzi, Ho.BlockRestore), E(), Lt(), Sn(), za(), nu(), voe(), pb(), qt(), bi(), Ve(), qn(), B3(), ur(), Vi(), iT(), Xn(), ED(), To(), ss(), er(), aF(), Oa(), Jf(), Xi(), G4(), Wm(), oye(), _d(), aN(), E(), Lt();
var NKs = "rendererLog",
  usn = {
    id: NKs,
    name: D(12926, null)
  },
  FSb = "workbench.action.showWindowLog";
fs(), Gu(), Rw(), $o(), cz(), yX(), hb(), Gs(), ds(), FTt(), sh(), A_(), id(), Ja(), bs(), Hse(), If();