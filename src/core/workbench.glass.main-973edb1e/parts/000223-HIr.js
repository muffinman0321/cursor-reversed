function HIr() {
  return Object.values(yt);
}
var nQd,
  yt,
  vs = L({
    "codicons.js"() {
      "use strict";

      E(), $Ir(), tQd(), nQd = {
        dialogError: Vt("dialog-error", "error"),
        dialogWarning: Vt("dialog-warning", "warning"),
        dialogInfo: Vt("dialog-info", "info"),
        dialogClose: Vt("dialog-close", "close"),
        treeItemExpanded: Vt("tree-item-expanded", "chevron-down"),
        treeFilterOnTypeOn: Vt("tree-filter-on-type-on", "list-filter"),
        treeFilterOnTypeOff: Vt("tree-filter-on-type-off", "list-selection"),
        treeFilterClear: Vt("tree-filter-clear", "close"),
        treeItemLoading: Vt("tree-item-loading", "loading"),
        menuSelection: Vt("menu-selection", "check"),
        menuSubmenu: Vt("menu-submenu", "chevron-right"),
        menuBarMore: Vt("menubar-more", "more"),
        scrollbarButtonLeft: Vt("scrollbar-button-left", "triangle-left"),
        scrollbarButtonRight: Vt("scrollbar-button-right", "triangle-right"),
        scrollbarButtonUp: Vt("scrollbar-button-up", "triangle-up"),
        scrollbarButtonDown: Vt("scrollbar-button-down", "triangle-down"),
        toolBarMore: Vt("toolbar-more", "more"),
        quickInputBack: Vt("quick-input-back", "arrow-left"),
        dropDownButton: Vt("drop-down-button", 60084),
        symbolCustomColor: Vt("symbol-customcolor", 60252),
        exportIcon: Vt("export", 60332),
        workspaceUnspecified: Vt("workspace-unspecified", 60355),
        newLine: Vt("newline", 60394),
        gitFetch: Vt("git-fetch", 60445),
        lightbulbSparkleAutofix: Vt("lightbulb-sparkle-autofix", 60447),
        debugBreakpointPending: Vt("debug-breakpoint-pending", 60377),
        circles: Vt("circles", 62352)
      }, yt = {
        ...eKo,
        ...nQd
      };
    }
  });
function XAe(t) {
  return {
    id: t
  };
}
var tKo,
  ni,
  na = L({
    "themables.js"() {
      "use strict";

      E(), vs(), (t => {
        function e(n) {
          return n && typeof n == "object" && typeof n.id == "string";
        }
        t.isThemeColor = e;
      })(tKo || (tKo = {})), (t => {
        t.iconNameSegment = "[A-Za-z0-9]+", t.iconNameExpression = "[A-Za-z0-9-]+", t.iconModifierExpression = "~[A-Za-z]+", t.iconNameCharacter = "[A-Za-z0-9~-]";
        const e = new RegExp(`^(${t.iconNameExpression})(${t.iconModifierExpression})?$`);
        function n(h) {
          if (!h) return n(yt.error);
          const p = e.exec(h.id);
          if (!p) return n(yt.error);
          const [, f, g] = p,
            _ = ["codicon", "codicon-" + f];
          return g && _.push("codicon-modifier-" + g.substring(1)), _;
        }
        t.asClassNameArray = n;
        function i(h) {
          if (!h) return i(yt.error);
          const p = e.exec(h.id);
          if (!p) return i(yt.error);
          const [, f, g] = p;
          let _ = `codicon codicon-${f}`;
          return g && (_ += ` codicon-modifier-${g.substring(1)}`), _;
        }
        t.asClassName = i;
        function r(h) {
          if (!h) return r(yt.error);
          const p = e.exec(h.id);
          if (!p) return r(yt.error);
          const [, f, g] = p;
          let _ = `.codicon.codicon-${f}`;
          return g && (_ += `.codicon-modifier-${g.substring(1)}`), _;
        }
        t.asCSSSelector = r;
        function s(h) {
          return h && typeof h == "object" && typeof h.id == "string" && (typeof h.color > "u" || tKo.isThemeColor(h.color));
        }
        t.isThemeIcon = s;
        const o = new RegExp(`^\\$\\((${t.iconNameExpression}(?:${t.iconModifierExpression})?)\\)$`);
        function a(h) {
          const p = o.exec(h);
          if (!p) return;
          const [, f] = p;
          return {
            id: f
          };
        }
        t.fromString = a;
        function l(h) {
          return {
            id: h
          };
        }
        t.fromId = l;
        function c(h, p) {
          let f = h.id;
          const g = f.lastIndexOf("~");
          return g !== -1 && (f = f.substring(0, g)), p && (f = `${f}~${p}`), {
            id: f
          };
        }
        t.modify = c;
        function u(h) {
          const p = h.id.lastIndexOf("~");
          if (p !== -1) return h.id.substring(p + 1);
        }
        t.getModifier = u;
        function d(h, p) {
          return h.id === p.id && h.color?.id === p.color?.id;
        }
        t.isEqual = d;
      })(ni || (ni = {}));
    }
  }),
  sr,
  us,
  ds = L({
    "commands.js"() {
      "use strict";

      E(), qt(), PT(), Ve(), v8(), Eo(), kt(), sr = Qn("commandService"), us = new class {
        constructor() {
          this._commands = new Map(), this._onDidRegisterCommand = new Ze(), this.onDidRegisterCommand = this._onDidRegisterCommand.event;
        }
        registerCommand(t, e) {
          if (!t) throw new Error("invalid command");
          if (typeof t == "string") {
            if (!e) throw new Error("invalid command");
            return this.registerCommand({
              id: t,
              handler: e
            });
          }
          if (t.metadata && Array.isArray(t.metadata.args)) {
            const o = [];
            for (const l of t.metadata.args) o.push(l.constraint);
            const a = t.handler;
            t.handler = function (l, ...c) {
              return mpd(c, o), a(l, ...c);
            };
          }
          const {
            id: n
          } = t;
          let i = this._commands.get(n);
          i || (i = new WN(), this._commands.set(n, i));
          const r = i.unshift(t),
            s = On(() => {
              r(), this._commands.get(n)?.isEmpty() && this._commands.delete(n);
            });
          return this._onDidRegisterCommand.fire(n), nF(s);
        }
        registerCommandAlias(t, e) {
          return us.registerCommand(t, (n, ...i) => n.get(sr).executeCommand(e, ...i));
        }
        getCommand(t) {
          const e = this._commands.get(t);
          if (!(!e || e.isEmpty())) return ip.first(e);
        }
        getCommands() {
          const t = new Map();
          for (const e of this._commands.keys()) {
            const n = this.getCommand(e);
            n && t.set(e, n);
          }
          return t;
        }
      }(), us.registerCommand("noop", () => {}), us.registerCommandAlias("inlineChat.hideHint", "noop"), us.registerCommandAlias("inlineChat.showHint", "noop");
    }
  });
function sc1(t, e) {
  if (t.weight1 !== e.weight1) return t.weight1 - e.weight1;
  if (t.command && e.command) {
    if (t.command < e.command) return -1;
    if (t.command > e.command) return 1;
  }
  return t.weight2 - e.weight2;
}
var nKo,
  iQd,
  Ga,
  rQd,
  NT = L({
    "keybindingsRegistry.js"() {
      "use strict";

      E(), Jke(), Ri(), ds(), To(), Ve(), v8(), nKo = class dir {
        constructor() {
          this._coreKeybindings = new WN(), this._extensionKeybindings = [], this._cachedMergedKeybindings = null, this._version = 0;
        }
        static bindToCurrentPlatform(e) {
          if (Hf === Ju.Windows) {
            if (e && e.win) return e.win;
          } else if (Hf === Ju.Macintosh) {
            if (e && e.mac) return e.mac;
          } else if (e && e.linux) return e.linux;
          return e;
        }
        registerKeybindingRule(e) {
          const n = dir.bindToCurrentPlatform(e),
            i = new Pt();
          if (n && n.primary) {
            const r = wvn(n.primary, Hf);
            r && i.add(this._registerDefaultKeybinding(r, e.id, e.args, e.weight, 0, e.when));
          }
          if (n && Array.isArray(n.secondary)) for (let r = 0, s = n.secondary.length; r < s; r++) {
            const o = n.secondary[r],
              a = wvn(o, Hf);
            a && i.add(this._registerDefaultKeybinding(a, e.id, e.args, e.weight, -r - 1, e.when));
          }
          return i;
        }
        setExtensionKeybindings(e) {
          const n = [];
          let i = 0;
          for (const r of e) r.keybinding && (n[i++] = {
            keybinding: r.keybinding,
            command: r.id,
            commandArgs: r.args,
            when: r.when,
            weight1: r.weight,
            weight2: 0,
            extensionId: r.extensionId || null,
            isBuiltinExtension: r.isBuiltinExtension || !1
          });
          dir._areExtensionKeybindingsEqual(this._extensionKeybindings, n) || (this._extensionKeybindings = n, this._cachedMergedKeybindings = null, this._version++);
        }
        static _areExtensionKeybindingsEqual(e, n) {
          if (e === n) return !0;
          if (e.length !== n.length) return !1;
          for (let i = 0, r = e.length; i < r; i++) if (!dir._isKeybindingItemEqual(e[i], n[i])) return !1;
          return !0;
        }
        static _isKeybindingItemEqual(e, n) {
          return e === n ? !0 : e.command !== n.command || e.weight1 !== n.weight1 || e.weight2 !== n.weight2 || e.extensionId !== n.extensionId || e.isBuiltinExtension !== n.isBuiltinExtension || e.commandArgs !== n.commandArgs ? !1 : e.keybinding === null || n.keybinding === null ? e.keybinding === n.keybinding : e.keybinding.equals(n.keybinding) ? dir._isWhenEqual(e.when, n.when) : !1;
        }
        static _isWhenEqual(e, n) {
          return e === n ? !0 : !e || !n ? !1 : e.equals(n);
        }
        registerCommandAndKeybindingRule(e) {
          return bS(this.registerKeybindingRule(e), us.registerCommand(e));
        }
        _registerDefaultKeybinding(e, n, i, r, s, o) {
          const a = this._coreKeybindings.push({
            keybinding: e,
            command: n,
            commandArgs: i,
            when: o,
            weight1: r,
            weight2: s,
            extensionId: null,
            isBuiltinExtension: !1
          });
          return this._cachedMergedKeybindings = null, this._version++, On(() => {
            a(), this._cachedMergedKeybindings = null, this._version++;
          });
        }
        getVersion() {
          return this._version;
        }
        getDefaultKeybindings() {
          return this._cachedMergedKeybindings || (this._cachedMergedKeybindings = Array.from(this._coreKeybindings).concat(this._extensionKeybindings), this._cachedMergedKeybindings.sort(sc1)), this._cachedMergedKeybindings.slice(0);
        }
      }, iQd = nKo.bindToCurrentPlatform, Ga = new nKo(), rQd = {
        EditorModes: "platform.keybindingsRegistry"
      }, Ui.add(rQd.EditorModes, Ga);
    }
  });
function lnt(t) {
  return t.command !== void 0;
}
function oc1(t) {
  return t.submenu !== void 0;
}
function Ht(t) {
  const e = [],
    n = new t(),
    {
      f1: i,
      menu: r,
      keybinding: s,
      ...o
    } = n.desc;
  if (us.getCommand(o.id)) throw new Error(`Cannot register two commands with the same id: ${o.id}`);
  if (e.push(us.registerCommand({
    id: o.id,
    handler: (a, ...l) => n.run(a, ...l),
    metadata: o.metadata ?? {
      description: n.desc.title
    }
  })), Array.isArray(r)) for (const a of r) e.push(Gi.appendMenuItem(a.id, {
    command: {
      ...o,
      precondition: a.precondition === null ? void 0 : o.precondition
    },
    ...a
  }));else r && e.push(Gi.appendMenuItem(r.id, {
    command: {
      ...o,
      precondition: r.precondition === null ? void 0 : o.precondition
    },
    ...r
  }));
  if (i && (e.push(Gi.appendMenuItem(Nt.CommandPalette, {
    command: o,
    when: o.precondition
  })), e.push(Gi.addCommand(o))), Array.isArray(s)) for (const a of s) e.push(Ga.registerKeybindingRule({
    ...a,
    id: o.id,
    when: o.precondition ? ft.and(o.precondition, a.when) : a.when
  }));else s && e.push(Ga.registerKeybindingRule({
    ...s,
    id: o.id,
    when: o.precondition ? ft.and(o.precondition, s.when) : s.when
  }));
  return {
    dispose() {
      Bc(e), e.length = 0;
    }
  };
}
var Qi,
  Nt,
  Db,
  iKo,
  Byt,
  Gi,
  mZ,
  cF,
  ln,
  ss = L({
    "actions.js"() {
      "use strict";

      E(), gu(), qt(), Ve(), v8(), na(), ds(), Vi(), kt(), NT(), Qi = class hir {
        static for(e) {
          return hir._instances.get(e) ?? new hir(e);
        }
        constructor(e) {
          if (hir._instances.has(e)) throw new TypeError(`MenuId with identifier '${e}' already exists. Use MenuId.for(ident) or a unique identifier`);
          hir._instances.set(e, this), this.id = e;
        }
      }, Qi._instances = new Map(), Qi.CommandPalette = new Qi("CommandPalette"), Qi.DebugBreakpointsContext = new Qi("DebugBreakpointsContext"), Qi.DebugCallStackContext = new Qi("DebugCallStackContext"), Qi.DebugConsoleContext = new Qi("DebugConsoleContext"), Qi.DebugVariablesContext = new Qi("DebugVariablesContext"), Qi.NotebookVariablesContext = new Qi("NotebookVariablesContext"), Qi.DebugHoverContext = new Qi("DebugHoverContext"), Qi.DebugWatchContext = new Qi("DebugWatchContext"), Qi.DebugToolBar = new Qi("DebugToolBar"), Qi.DebugToolBarStop = new Qi("DebugToolBarStop"), Qi.DebugCallStackToolbar = new Qi("DebugCallStackToolbar"), Qi.DebugCreateConfiguration = new Qi("DebugCreateConfiguration"), Qi.EditorContext = new Qi("EditorContext"), Qi.SimpleEditorContext = new Qi("SimpleEditorContext"), Qi.EditorContent = new Qi("EditorContent"), Qi.EditorLineNumberContext = new Qi("EditorLineNumberContext"), Qi.EditorContextCopy = new Qi("EditorContextCopy"), Qi.EditorContextPeek = new Qi("EditorContextPeek"), Qi.EditorContextShare = new Qi("EditorContextShare"), Qi.EditorContextCursorBlame = new Qi("EditorContextCursorBlame"), Qi.EditorTitle = new Qi("EditorTitle"), Qi.EditorTitleRun = new Qi("EditorTitleRun"), Qi.EditorTitleContext = new Qi("EditorTitleContext"), Qi.EditorTitleContextShare = new Qi("EditorTitleContextShare"), Qi.EmptyEditorGroup = new Qi("EmptyEditorGroup"), Qi.EmptyEditorGroupContext = new Qi("EmptyEditorGroupContext"), Qi.EditorTabsBarContext = new Qi("EditorTabsBarContext"), Qi.EditorTabsBarShowTabsSubmenu = new Qi("EditorTabsBarShowTabsSubmenu"), Qi.EditorTabsBarShowTabsZenModeSubmenu = new Qi("EditorTabsBarShowTabsZenModeSubmenu"), Qi.EditorActionsPositionSubmenu = new Qi("EditorActionsPositionSubmenu"), Qi.ExplorerContext = new Qi("ExplorerContext"), Qi.ExplorerContextShare = new Qi("ExplorerContextShare"), Qi.ExtensionContext = new Qi("ExtensionContext"), Qi.ExtensionEditorContextMenu = new Qi("ExtensionEditorContextMenu"), Qi.GlobalActivity = new Qi("GlobalActivity"), Qi.CommandCenter = new Qi("CommandCenter"), Qi.CommandCenterCenter = new Qi("CommandCenterCenter"), Qi.LayoutControlMenuSubmenu = new Qi("LayoutControlMenuSubmenu"), Qi.LayoutControlMenu = new Qi("LayoutControlMenu"), Qi.MenubarMainMenu = new Qi("MenubarMainMenu"), Qi.MenubarAppearanceMenu = new Qi("MenubarAppearanceMenu"), Qi.MenubarDebugMenu = new Qi("MenubarDebugMenu"), Qi.MenubarEditMenu = new Qi("MenubarEditMenu"), Qi.MenubarCopy = new Qi("MenubarCopy"), Qi.MenubarFileMenu = new Qi("MenubarFileMenu"), Qi.MenubarGoMenu = new Qi("MenubarGoMenu"), Qi.MenubarHelpMenu = new Qi("MenubarHelpMenu"), Qi.MenubarLayoutMenu = new Qi("MenubarLayoutMenu"), Qi.MenubarNewBreakpointMenu = new Qi("MenubarNewBreakpointMenu"), Qi.PanelAlignmentMenu = new Qi("PanelAlignmentMenu"), Qi.PanelPositionMenu = new Qi("PanelPositionMenu"), Qi.MenubarPreferencesMenu = new Qi("MenubarPreferencesMenu"), Qi.MenubarRecentMenu = new Qi("MenubarRecentMenu"), Qi.MenubarSelectionMenu = new Qi("MenubarSelectionMenu"), Qi.MenubarShare = new Qi("MenubarShare"), Qi.MenubarSwitchEditorMenu = new Qi("MenubarSwitchEditorMenu"), Qi.MenubarSwitchGroupMenu = new Qi("MenubarSwitchGroupMenu"), Qi.MenubarTerminalMenu = new Qi("MenubarTerminalMenu"), Qi.MenubarTerminalSuggestStatusMenu = new Qi("MenubarTerminalSuggestStatusMenu"), Qi.MenubarViewMenu = new Qi("MenubarViewMenu"), Qi.MenubarHomeMenu = new Qi("MenubarHomeMenu"), Qi.OpenEditorsContext = new Qi("OpenEditorsContext"), Qi.OpenEditorsContextShare = new Qi("OpenEditorsContextShare"), Qi.ProblemsPanelContext = new Qi("ProblemsPanelContext"), Qi.SCMInputBox = new Qi("SCMInputBox"), Qi.SCMChangeContext = new Qi("SCMChangeContext"), Qi.SCMResourceContext = new Qi("SCMResourceContext"), Qi.SCMResourceContextShare = new Qi("SCMResourceContextShare"), Qi.SCMResourceFolderContext = new Qi("SCMResourceFolderContext"), Qi.SCMResourceGroupContext = new Qi("SCMResourceGroupContext"), Qi.SCMSourceControl = new Qi("SCMSourceControl"), Qi.SCMSourceControlInline = new Qi("SCMSourceControlInline"), Qi.SCMSourceControlTitle = new Qi("SCMSourceControlTitle"), Qi.SCMHistoryTitle = new Qi("SCMHistoryTitle"), Qi.SCMHistoryItemContext = new Qi("SCMHistoryItemContext"), Qi.SCMHistoryItemHover = new Qi("SCMHistoryItemHover"), Qi.SCMHistoryItemRefContext = new Qi("SCMHistoryItemRefContext"), Qi.SCMTitle = new Qi("SCMTitle"), Qi.SearchContext = new Qi("SearchContext"), Qi.SearchActionMenu = new Qi("SearchActionContext"), Qi.StatusBarWindowIndicatorMenu = new Qi("StatusBarWindowIndicatorMenu"), Qi.StatusBarRemoteIndicatorMenu = new Qi("StatusBarRemoteIndicatorMenu"), Qi.StickyScrollContext = new Qi("StickyScrollContext"), Qi.TestItem = new Qi("TestItem"), Qi.TestItemGutter = new Qi("TestItemGutter"), Qi.TestProfilesContext = new Qi("TestProfilesContext"), Qi.TestMessageContext = new Qi("TestMessageContext"), Qi.TestMessageContent = new Qi("TestMessageContent"), Qi.TestPeekElement = new Qi("TestPeekElement"), Qi.TestPeekTitle = new Qi("TestPeekTitle"), Qi.TestCallStack = new Qi("TestCallStack"), Qi.TestCoverageFilterItem = new Qi("TestCoverageFilterItem"), Qi.TouchBarContext = new Qi("TouchBarContext"), Qi.TitleBar = new Qi("TitleBar"), Qi.TitleBarContext = new Qi("TitleBarContext"), Qi.TitleBarTitleContext = new Qi("TitleBarTitleContext"), Qi.TunnelContext = new Qi("TunnelContext"), Qi.TunnelPrivacy = new Qi("TunnelPrivacy"), Qi.TunnelProtocol = new Qi("TunnelProtocol"), Qi.TunnelPortInline = new Qi("TunnelInline"), Qi.TunnelTitle = new Qi("TunnelTitle"), Qi.TunnelLocalAddressInline = new Qi("TunnelLocalAddressInline"), Qi.TunnelOriginInline = new Qi("TunnelOriginInline"), Qi.ViewItemContext = new Qi("ViewItemContext"), Qi.ViewContainerTitle = new Qi("ViewContainerTitle"), Qi.ViewContainerTitleContext = new Qi("ViewContainerTitleContext"), Qi.ViewTitle = new Qi("ViewTitle"), Qi.ViewTitleContext = new Qi("ViewTitleContext"), Qi.CommentEditorActions = new Qi("CommentEditorActions"), Qi.CommentThreadTitle = new Qi("CommentThreadTitle"), Qi.CommentThreadActions = new Qi("CommentThreadActions"), Qi.CommentThreadAdditionalActions = new Qi("CommentThreadAdditionalActions"), Qi.CommentThreadTitleContext = new Qi("CommentThreadTitleContext"), Qi.CommentThreadCommentContext = new Qi("CommentThreadCommentContext"), Qi.CommentTitle = new Qi("CommentTitle"), Qi.CommentActions = new Qi("CommentActions"), Qi.CommentsViewThreadActions = new Qi("CommentsViewThreadActions"), Qi.InteractiveToolbar = new Qi("InteractiveToolbar"), Qi.InteractiveCellTitle = new Qi("InteractiveCellTitle"), Qi.InteractiveCellDelete = new Qi("InteractiveCellDelete"), Qi.InteractiveCellExecute = new Qi("InteractiveCellExecute"), Qi.InteractiveInputExecute = new Qi("InteractiveInputExecute"), Qi.InteractiveInputConfig = new Qi("InteractiveInputConfig"), Qi.ReplInputExecute = new Qi("ReplInputExecute"), Qi.NotebookToolbar = new Qi("NotebookToolbar"), Qi.NotebookToolbarContext = new Qi("NotebookToolbarContext"), Qi.NotebookStickyScrollContext = new Qi("NotebookStickyScrollContext"), Qi.NotebookCellTitle = new Qi("NotebookCellTitle"), Qi.NotebookCellDelete = new Qi("NotebookCellDelete"), Qi.NotebookCellInsert = new Qi("NotebookCellInsert"), Qi.NotebookCellBetween = new Qi("NotebookCellBetween"), Qi.NotebookCellListTop = new Qi("NotebookCellTop"), Qi.NotebookCellExecute = new Qi("NotebookCellExecute"), Qi.NotebookCellExecuteGoTo = new Qi("NotebookCellExecuteGoTo"), Qi.NotebookCellExecutePrimary = new Qi("NotebookCellExecutePrimary"), Qi.NotebookDiffCellInputTitle = new Qi("NotebookDiffCellInputTitle"), Qi.NotebookDiffDocumentMetadata = new Qi("NotebookDiffDocumentMetadata"), Qi.NotebookDiffCellMetadataTitle = new Qi("NotebookDiffCellMetadataTitle"), Qi.NotebookDiffCellOutputsTitle = new Qi("NotebookDiffCellOutputsTitle"), Qi.NotebookOutputToolbar = new Qi("NotebookOutputToolbar"), Qi.NotebookOutlineFilter = new Qi("NotebookOutlineFilter"), Qi.NotebookOutlineActionMenu = new Qi("NotebookOutlineActionMenu"), Qi.NotebookEditorLayoutConfigure = new Qi("NotebookEditorLayoutConfigure"), Qi.NotebookKernelSource = new Qi("NotebookKernelSource"), Qi.BulkEditTitle = new Qi("BulkEditTitle"), Qi.BulkEditContext = new Qi("BulkEditContext"), Qi.TimelineItemContext = new Qi("TimelineItemContext"), Qi.TimelineTitle = new Qi("TimelineTitle"), Qi.TimelineTitleContext = new Qi("TimelineTitleContext"), Qi.TimelineFilterSubMenu = new Qi("TimelineFilterSubMenu"), Qi.AccountsContext = new Qi("AccountsContext"), Qi.SidebarTitle = new Qi("SidebarTitle"), Qi.PanelTitle = new Qi("PanelTitle"), Qi.AuxiliaryBarTitle = new Qi("AuxiliaryBarTitle"), Qi.AuxiliaryBarHeader = new Qi("AuxiliaryBarHeader"), Qi.TerminalInstanceContext = new Qi("TerminalInstanceContext"), Qi.TerminalEditorInstanceContext = new Qi("TerminalEditorInstanceContext"), Qi.TerminalNewDropdownContext = new Qi("TerminalNewDropdownContext"), Qi.TerminalTabContext = new Qi("TerminalTabContext"), Qi.TerminalTabEmptyAreaContext = new Qi("TerminalTabEmptyAreaContext"), Qi.TerminalStickyScrollContext = new Qi("TerminalStickyScrollContext"), Qi.WebviewContext = new Qi("WebviewContext"), Qi.InlineCompletionsActions = new Qi("InlineCompletionsActions"), Qi.InlineEditsActions = new Qi("InlineEditsActions"), Qi.NewFile = new Qi("NewFile"), Qi.MergeInput1Toolbar = new Qi("MergeToolbar1Toolbar"), Qi.MergeInput2Toolbar = new Qi("MergeToolbar2Toolbar"), Qi.MergeBaseToolbar = new Qi("MergeBaseToolbar"), Qi.MergeInputResultToolbar = new Qi("MergeToolbarResultToolbar"), Qi.InlineSuggestionToolbar = new Qi("InlineSuggestionToolbar"), Qi.InlineEditToolbar = new Qi("InlineEditToolbar"), Qi.ChatContext = new Qi("ChatContext"), Qi.ChatCodeBlock = new Qi("ChatCodeblock"), Qi.ChatCompareBlock = new Qi("ChatCompareBlock"), Qi.ChatMessageTitle = new Qi("ChatMessageTitle"), Qi.ChatMessageFooter = new Qi("ChatMessageFooter"), Qi.ChatExecute = new Qi("ChatExecute"), Qi.ChatExecuteSecondary = new Qi("ChatExecuteSecondary"), Qi.ChatInput = new Qi("ChatInput"), Qi.ChatInputSide = new Qi("ChatInputSide"), Qi.ChatModelPicker = new Qi("ChatModelPicker"), Qi.ChatEditingWidgetToolbar = new Qi("ChatEditingWidgetToolbar"), Qi.ChatEditingEditorContent = new Qi("ChatEditingEditorContent"), Qi.ChatEditingEditorHunk = new Qi("ChatEditingEditorHunk"), Qi.ChatEditingDeletedNotebookCell = new Qi("ChatEditingDeletedNotebookCell"), Qi.ChatInputAttachmentToolbar = new Qi("ChatInputAttachmentToolbar"), Qi.ChatEditingWidgetModifiedFilesToolbar = new Qi("ChatEditingWidgetModifiedFilesToolbar"), Qi.ChatInputResourceAttachmentContext = new Qi("ChatInputResourceAttachmentContext"), Qi.ChatInputSymbolAttachmentContext = new Qi("ChatInputSymbolAttachmentContext"), Qi.ChatInlineResourceAnchorContext = new Qi("ChatInlineResourceAnchorContext"), Qi.ChatInlineSymbolAnchorContext = new Qi("ChatInlineSymbolAnchorContext"), Qi.ChatEditingCodeBlockContext = new Qi("ChatEditingCodeBlockContext"), Qi.ChatTitleBarMenu = new Qi("ChatTitleBarMenu"), Qi.ChatAttachmentsContext = new Qi("ChatAttachmentsContext"), Qi.AccessibleView = new Qi("AccessibleView"), Qi.MultiDiffEditorFileToolbar = new Qi("MultiDiffEditorFileToolbar"), Qi.DiffEditorHunkToolbar = new Qi("DiffEditorHunkToolbar"), Qi.DiffEditorSelectionToolbar = new Qi("DiffEditorSelectionToolbar"), Nt = Qi, Db = Qn("menuService"), iKo = class wgu {
        constructor(e) {
          this.id = e, this.has = n => n === e;
        }
        static for(e) {
          let n = this._all.get(e);
          return n || (n = new wgu(e), this._all.set(e, n)), n;
        }
        static merge(e) {
          const n = new Set();
          for (const i of e) i instanceof wgu && n.add(i.id);
          return n;
        }
      }, iKo._all = new Map(), Byt = iKo, Gi = new class {
        constructor() {
          this._commands = new Map(), this._menuItems = new Map(), this._onDidChangeMenu = new tMo({
            merge: Byt.merge
          }), this.onDidChangeMenu = this._onDidChangeMenu.event;
        }
        addCommand(t) {
          return this._commands.set(t.id, t), this._onDidChangeMenu.fire(Byt.for(Nt.CommandPalette)), nF(On(() => {
            this._commands.delete(t.id) && this._onDidChangeMenu.fire(Byt.for(Nt.CommandPalette));
          }));
        }
        getCommand(t) {
          return this._commands.get(t);
        }
        getCommands() {
          const t = new Map();
          return this._commands.forEach((e, n) => t.set(n, e)), t;
        }
        appendMenuItem(t, e) {
          let n = this._menuItems.get(t);
          n || (n = new WN(), this._menuItems.set(t, n));
          const i = n.push(e);
          return this._onDidChangeMenu.fire(Byt.for(t)), nF(On(() => {
            i(), this._onDidChangeMenu.fire(Byt.for(t));
          }));
        }
        appendMenuItems(t) {
          const e = new Pt();
          for (const {
            id: n,
            item: i
          } of t) e.add(this.appendMenuItem(n, i));
          return e;
        }
        removeMenuItem(t, e) {
          let n = this._menuItems.get(t);
          if (n) {
            let i = n.first;
            for (; i.element != null && i.element._id !== e._id;) i = i.next;
            i.element != null ? (n.remove(i), this._onDidChangeMenu.fire(Byt.for(t))) : console.error("Could not find element in list");
          }
          return On(() => {
            this._onDidChangeMenu.fire(Byt.for(t));
          });
        }
        getMenuItems(t) {
          let e;
          return this._menuItems.has(t) ? e = [...this._menuItems.get(t)] : e = [], t === Nt.CommandPalette && this._appendImplicitItems(e), e;
        }
        _appendImplicitItems(t) {
          const e = new Set();
          for (const n of t) lnt(n) && (e.add(n.command.id), n.alt && e.add(n.alt.id));
          this._commands.forEach((n, i) => {
            e.has(i) || t.push({
              command: n
            });
          });
        }
      }(), mZ = class extends yz {
        constructor(t, e, n) {
          super(`submenuitem.${t.submenu.id}`, typeof t.title == "string" ? t.title : t.title.value, n, "submenu"), this.item = t, this.hideActions = e;
        }
      }, cF = class {
        constructor(t, e, n, i, r, s, o) {
          this.hideActions = i, this.menuKeybinding = r, this._commandService = o, this.id = t.id, this.label = cF.label(t, n), this.tooltip = (typeof t.tooltip == "string" ? t.tooltip : t.tooltip?.value) ?? "", this.enabled = !t.precondition || s.contextMatchesRules(t.precondition), this.checked = void 0;
          let a;
          if (t.toggled) {
            const l = t.toggled.condition ? t.toggled : {
              condition: t.toggled
            };
            this.checked = s.contextMatchesRules(l.condition), this.checked && l.tooltip && (this.tooltip = typeof l.tooltip == "string" ? l.tooltip : l.tooltip.value), this.checked && ni.isThemeIcon(l.icon) && (a = l.icon), this.checked && l.title && (this.label = typeof l.title == "string" ? l.title : l.title.value);
          }
          a || (a = ni.isThemeIcon(t.icon) ? t.icon : void 0), this.item = t, this.alt = e ? new cF(e, void 0, n, i, void 0, s, o) : void 0, this._options = n, this.class = a && ni.asClassName(a);
        }
        static label(t, e) {
          return e?.renderShortTitle && t.shortTitle ? typeof t.shortTitle == "string" ? t.shortTitle : t.shortTitle.value : typeof t.title == "string" ? t.title : t.title.value;
        }
        run(...t) {
          let e = [];
          return this._options?.arg && (e = [...e, this._options.arg]), this._options?.shouldForwardArgs && (e = [...e, ...t]), this._commandService.executeCommand(this.id, ...e);
        }
      }, cF = Ae([F(5, Dr), F(6, sr)], cF), ln = class {
        constructor(t) {
          this.desc = t;
        }
      };
    }
  });
function ihe(t, e) {
  us.registerCommand(t, function (n, ...i) {
    const r = n.get(_n),
      [s, o] = i;
    Gv(st.isUri(s)), Gv(rr.isIPosition(o));
    const a = n.get(ld).getModel(s);
    if (a) {
      const l = rr.lift(o);
      return r.invokeFunction(e, a, l, ...i.slice(2));
    }
    return n.get(zh).createModelReference(s).then(l => new Promise((c, u) => {
      try {
        const d = r.invokeFunction(e, l.object.textEditorModel, rr.lift(o), i.slice(2));
        c(d);
      } catch (d) {
        u(d);
      }
    }).finally(() => {
      l.dispose();
    }));
  });
}
function Zc(t) {
  return s0e.INSTANCE.registerEditorCommand(t), t;
}
function Il(t) {
  const e = new t();
  return s0e.INSTANCE.registerEditorAction(e), e;
}
function sQd(t) {
  return s0e.INSTANCE.registerEditorAction(t), t;
}
function ac1(t) {
  s0e.INSTANCE.registerEditorAction(t);
}
function nv(t, e, n) {
  s0e.INSTANCE.registerEditorContribution(t, e, n);
}
function oQd(t, e) {
  s0e.INSTANCE.registerDiffEditorContribution(t, e);
}
function tai(t) {
  return t.register(), t;
}