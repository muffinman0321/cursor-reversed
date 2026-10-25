var Urs,
  $$c,
  rs,
  H$c,
  ob = W({
    "keybindingsRegistry.js"() {
      "use strict";

      I(), Xre(), qn(), wi(), pr(), we(), l2(), Urs = class Bni {
        constructor() {
          this._coreKeybindings = new hA(), this._extensionKeybindings = [], this._cachedMergedKeybindings = null, this._version = 0;
        }
        static bindToCurrentPlatform(t) {
          if (dp === Wl.Windows) {
            if (t && t.win) return t.win;
          } else if (dp === Wl.Macintosh) {
            if (t && t.mac) return t.mac;
          } else if (t && t.linux) return t.linux;
          return t;
        }
        registerKeybindingRule(t) {
          const n = Bni.bindToCurrentPlatform(t),
            i = new We();
          if (n && n.primary) {
            const r = XFt(n.primary, dp);
            r && i.add(this._registerDefaultKeybinding(r, t.id, t.args, t.weight, 0, t.when));
          }
          if (n && Array.isArray(n.secondary)) for (let r = 0, s = n.secondary.length; r < s; r++) {
            const o = n.secondary[r],
              a = XFt(o, dp);
            a && i.add(this._registerDefaultKeybinding(a, t.id, t.args, t.weight, -r - 1, t.when));
          }
          return i;
        }
        setExtensionKeybindings(t) {
          const n = [];
          let i = 0;
          for (const r of t) r.keybinding && (n[i++] = {
            keybinding: r.keybinding,
            command: r.id,
            commandArgs: r.args,
            when: r.when,
            weight1: r.weight,
            weight2: 0,
            extensionId: r.extensionId || null,
            isBuiltinExtension: r.isBuiltinExtension || !1
          });
          Bni._areExtensionKeybindingsEqual(this._extensionKeybindings, n) || (this._extensionKeybindings = n, this._cachedMergedKeybindings = null, this._version++);
        }
        static _areExtensionKeybindingsEqual(t, n) {
          if (t === n) return !0;
          if (t.length !== n.length) return !1;
          for (let i = 0, r = t.length; i < r; i++) if (!Bni._isKeybindingItemEqual(t[i], n[i])) return !1;
          return !0;
        }
        static _isKeybindingItemEqual(t, n) {
          return t === n ? !0 : t.command !== n.command || t.weight1 !== n.weight1 || t.weight2 !== n.weight2 || t.extensionId !== n.extensionId || t.isBuiltinExtension !== n.isBuiltinExtension || t.commandArgs !== n.commandArgs ? !1 : t.keybinding === null || n.keybinding === null ? t.keybinding === n.keybinding : t.keybinding.equals(n.keybinding) ? Bni._isWhenEqual(t.when, n.when) : !1;
        }
        static _isWhenEqual(t, n) {
          return t === n ? !0 : !t || !n ? !1 : t.equals(n);
        }
        registerCommandAndKeybindingRule(t) {
          return T_(this.registerKeybindingRule(t), xi.registerCommand(t));
        }
        _registerDefaultKeybinding(t, n, i, r, s, o) {
          const a = this._coreKeybindings.push({
            keybinding: t,
            command: n,
            commandArgs: i,
            when: o,
            weight1: r,
            weight2: s,
            extensionId: null,
            isBuiltinExtension: !1
          });
          return this._cachedMergedKeybindings = null, this._version++, en(() => {
            a(), this._cachedMergedKeybindings = null, this._version++;
          });
        }
        getVersion() {
          return this._version;
        }
        getDefaultKeybindings() {
          return this._cachedMergedKeybindings || (this._cachedMergedKeybindings = Array.from(this._coreKeybindings).concat(this._extensionKeybindings), this._cachedMergedKeybindings.sort(O7g)), this._cachedMergedKeybindings.slice(0);
        }
      }, $$c = Urs.bindToCurrentPlatform, rs = new Urs(), H$c = {
        EditorModes: "platform.keybindingsRegistry"
      }, yn.add(H$c.EditorModes, rs);
    }
  });
function $Ce(e) {
  return e.command !== void 0;
}
function F7g(e) {
  return e.submenu !== void 0;
}
function Ye(e) {
  const t = [],
    n = new e(),
    {
      f1: i,
      menu: r,
      keybinding: s,
      ...o
    } = n.desc;
  if (xi.getCommand(o.id)) throw new Error(`Cannot register two commands with the same id: ${o.id}`);
  if (t.push(xi.registerCommand({
    id: o.id,
    handler: (a, ...c) => n.run(a, ...c),
    metadata: o.metadata ?? {
      description: n.desc.title
    }
  })), Array.isArray(r)) for (const a of r) t.push(Fn.appendMenuItem(a.id, {
    command: {
      ...o,
      precondition: a.precondition === null ? void 0 : o.precondition
    },
    ...a
  }));else r && t.push(Fn.appendMenuItem(r.id, {
    command: {
      ...o,
      precondition: r.precondition === null ? void 0 : o.precondition
    },
    ...r
  }));
  if (i && (t.push(Fn.appendMenuItem(Le.CommandPalette, {
    command: o,
    when: o.precondition
  })), t.push(Fn.addCommand(o))), Array.isArray(s)) for (const a of s) t.push(rs.registerKeybindingRule({
    ...a,
    id: o.id,
    when: o.precondition ? he.and(o.precondition, a.when) : a.when
  }));else s && t.push(rs.registerKeybindingRule({
    ...s,
    id: o.id,
    when: o.precondition ? he.and(o.precondition, s.when) : s.when
  }));
  return {
    dispose() {
      Oo(t), t.length = 0;
    }
  };
}
var ci,
  Le,
  hu,
  $rs,
  uYe,
  Fn,
  d2,
  iv,
  vt,
  ni = W({
    "actions.js"() {
      "use strict";

      I(), zo(), Ct(), we(), l2(), Ar(), wi(), dn(), nt(), ob(), ci = class Uni {
        static for(t) {
          return Uni._instances.get(t) ?? new Uni(t);
        }
        constructor(t) {
          if (Uni._instances.has(t)) throw new TypeError(`MenuId with identifier '${t}' already exists. Use MenuId.for(ident) or a unique identifier`);
          Uni._instances.set(t, this), this.id = t;
        }
      }, ci._instances = new Map(), ci.CommandPalette = new ci("CommandPalette"), ci.DebugBreakpointsContext = new ci("DebugBreakpointsContext"), ci.DebugCallStackContext = new ci("DebugCallStackContext"), ci.DebugConsoleContext = new ci("DebugConsoleContext"), ci.DebugVariablesContext = new ci("DebugVariablesContext"), ci.NotebookVariablesContext = new ci("NotebookVariablesContext"), ci.DebugHoverContext = new ci("DebugHoverContext"), ci.DebugWatchContext = new ci("DebugWatchContext"), ci.DebugToolBar = new ci("DebugToolBar"), ci.DebugToolBarStop = new ci("DebugToolBarStop"), ci.DebugCallStackToolbar = new ci("DebugCallStackToolbar"), ci.DebugCreateConfiguration = new ci("DebugCreateConfiguration"), ci.EditorContext = new ci("EditorContext"), ci.SimpleEditorContext = new ci("SimpleEditorContext"), ci.EditorContent = new ci("EditorContent"), ci.EditorLineNumberContext = new ci("EditorLineNumberContext"), ci.EditorContextCopy = new ci("EditorContextCopy"), ci.EditorContextPeek = new ci("EditorContextPeek"), ci.EditorContextShare = new ci("EditorContextShare"), ci.EditorContextCursorBlame = new ci("EditorContextCursorBlame"), ci.EditorTitle = new ci("EditorTitle"), ci.EditorTitleRun = new ci("EditorTitleRun"), ci.EditorTitleContext = new ci("EditorTitleContext"), ci.EditorTitleContextShare = new ci("EditorTitleContextShare"), ci.EmptyEditorGroup = new ci("EmptyEditorGroup"), ci.EmptyEditorGroupContext = new ci("EmptyEditorGroupContext"), ci.EditorTabsBarContext = new ci("EditorTabsBarContext"), ci.EditorTabsBarShowTabsSubmenu = new ci("EditorTabsBarShowTabsSubmenu"), ci.EditorTabsBarShowTabsZenModeSubmenu = new ci("EditorTabsBarShowTabsZenModeSubmenu"), ci.EditorActionsPositionSubmenu = new ci("EditorActionsPositionSubmenu"), ci.ExplorerContext = new ci("ExplorerContext"), ci.ExplorerContextShare = new ci("ExplorerContextShare"), ci.ExtensionContext = new ci("ExtensionContext"), ci.ExtensionEditorContextMenu = new ci("ExtensionEditorContextMenu"), ci.GlobalActivity = new ci("GlobalActivity"), ci.CommandCenter = new ci("CommandCenter"), ci.CommandCenterCenter = new ci("CommandCenterCenter"), ci.LayoutControlMenuSubmenu = new ci("LayoutControlMenuSubmenu"), ci.LayoutControlMenu = new ci("LayoutControlMenu"), ci.MenubarMainMenu = new ci("MenubarMainMenu"), ci.MenubarAppearanceMenu = new ci("MenubarAppearanceMenu"), ci.MenubarDebugMenu = new ci("MenubarDebugMenu"), ci.MenubarEditMenu = new ci("MenubarEditMenu"), ci.MenubarCopy = new ci("MenubarCopy"), ci.MenubarFileMenu = new ci("MenubarFileMenu"), ci.MenubarGoMenu = new ci("MenubarGoMenu"), ci.MenubarHelpMenu = new ci("MenubarHelpMenu"), ci.MenubarLayoutMenu = new ci("MenubarLayoutMenu"), ci.MenubarNewBreakpointMenu = new ci("MenubarNewBreakpointMenu"), ci.PanelAlignmentMenu = new ci("PanelAlignmentMenu"), ci.PanelPositionMenu = new ci("PanelPositionMenu"), ci.MenubarPreferencesMenu = new ci("MenubarPreferencesMenu"), ci.MenubarRecentMenu = new ci("MenubarRecentMenu"), ci.MenubarSelectionMenu = new ci("MenubarSelectionMenu"), ci.MenubarShare = new ci("MenubarShare"), ci.MenubarSwitchEditorMenu = new ci("MenubarSwitchEditorMenu"), ci.MenubarSwitchGroupMenu = new ci("MenubarSwitchGroupMenu"), ci.MenubarTerminalMenu = new ci("MenubarTerminalMenu"), ci.MenubarTerminalSuggestStatusMenu = new ci("MenubarTerminalSuggestStatusMenu"), ci.MenubarViewMenu = new ci("MenubarViewMenu"), ci.MenubarHomeMenu = new ci("MenubarHomeMenu"), ci.OpenEditorsContext = new ci("OpenEditorsContext"), ci.OpenEditorsContextShare = new ci("OpenEditorsContextShare"), ci.ProblemsPanelContext = new ci("ProblemsPanelContext"), ci.SCMInputBox = new ci("SCMInputBox"), ci.SCMChangeContext = new ci("SCMChangeContext"), ci.SCMResourceContext = new ci("SCMResourceContext"), ci.SCMResourceContextShare = new ci("SCMResourceContextShare"), ci.SCMResourceFolderContext = new ci("SCMResourceFolderContext"), ci.SCMResourceGroupContext = new ci("SCMResourceGroupContext"), ci.SCMSourceControl = new ci("SCMSourceControl"), ci.SCMSourceControlInline = new ci("SCMSourceControlInline"), ci.SCMSourceControlTitle = new ci("SCMSourceControlTitle"), ci.SCMHistoryTitle = new ci("SCMHistoryTitle"), ci.SCMHistoryItemContext = new ci("SCMHistoryItemContext"), ci.SCMHistoryItemHover = new ci("SCMHistoryItemHover"), ci.SCMHistoryItemRefContext = new ci("SCMHistoryItemRefContext"), ci.SCMTitle = new ci("SCMTitle"), ci.SearchContext = new ci("SearchContext"), ci.SearchActionMenu = new ci("SearchActionContext"), ci.StatusBarWindowIndicatorMenu = new ci("StatusBarWindowIndicatorMenu"), ci.StatusBarRemoteIndicatorMenu = new ci("StatusBarRemoteIndicatorMenu"), ci.StickyScrollContext = new ci("StickyScrollContext"), ci.TestItem = new ci("TestItem"), ci.TestItemGutter = new ci("TestItemGutter"), ci.TestProfilesContext = new ci("TestProfilesContext"), ci.TestMessageContext = new ci("TestMessageContext"), ci.TestMessageContent = new ci("TestMessageContent"), ci.TestPeekElement = new ci("TestPeekElement"), ci.TestPeekTitle = new ci("TestPeekTitle"), ci.TestCallStack = new ci("TestCallStack"), ci.TestCoverageFilterItem = new ci("TestCoverageFilterItem"), ci.TouchBarContext = new ci("TouchBarContext"), ci.TitleBar = new ci("TitleBar"), ci.TitleBarContext = new ci("TitleBarContext"), ci.TitleBarTitleContext = new ci("TitleBarTitleContext"), ci.TunnelContext = new ci("TunnelContext"), ci.TunnelPrivacy = new ci("TunnelPrivacy"), ci.TunnelProtocol = new ci("TunnelProtocol"), ci.TunnelPortInline = new ci("TunnelInline"), ci.TunnelTitle = new ci("TunnelTitle"), ci.TunnelLocalAddressInline = new ci("TunnelLocalAddressInline"), ci.TunnelOriginInline = new ci("TunnelOriginInline"), ci.ViewItemContext = new ci("ViewItemContext"), ci.ViewContainerTitle = new ci("ViewContainerTitle"), ci.ViewContainerTitleContext = new ci("ViewContainerTitleContext"), ci.ViewTitle = new ci("ViewTitle"), ci.ViewTitleContext = new ci("ViewTitleContext"), ci.CommentEditorActions = new ci("CommentEditorActions"), ci.CommentThreadTitle = new ci("CommentThreadTitle"), ci.CommentThreadActions = new ci("CommentThreadActions"), ci.CommentThreadAdditionalActions = new ci("CommentThreadAdditionalActions"), ci.CommentThreadTitleContext = new ci("CommentThreadTitleContext"), ci.CommentThreadCommentContext = new ci("CommentThreadCommentContext"), ci.CommentTitle = new ci("CommentTitle"), ci.CommentActions = new ci("CommentActions"), ci.CommentsViewThreadActions = new ci("CommentsViewThreadActions"), ci.InteractiveToolbar = new ci("InteractiveToolbar"), ci.InteractiveCellTitle = new ci("InteractiveCellTitle"), ci.InteractiveCellDelete = new ci("InteractiveCellDelete"), ci.InteractiveCellExecute = new ci("InteractiveCellExecute"), ci.InteractiveInputExecute = new ci("InteractiveInputExecute"), ci.InteractiveInputConfig = new ci("InteractiveInputConfig"), ci.ReplInputExecute = new ci("ReplInputExecute"), ci.NotebookToolbar = new ci("NotebookToolbar"), ci.NotebookToolbarContext = new ci("NotebookToolbarContext"), ci.NotebookStickyScrollContext = new ci("NotebookStickyScrollContext"), ci.NotebookCellTitle = new ci("NotebookCellTitle"), ci.NotebookCellDelete = new ci("NotebookCellDelete"), ci.NotebookCellInsert = new ci("NotebookCellInsert"), ci.NotebookCellBetween = new ci("NotebookCellBetween"), ci.NotebookCellListTop = new ci("NotebookCellTop"), ci.NotebookCellExecute = new ci("NotebookCellExecute"), ci.NotebookCellExecuteGoTo = new ci("NotebookCellExecuteGoTo"), ci.NotebookCellExecutePrimary = new ci("NotebookCellExecutePrimary"), ci.NotebookDiffCellInputTitle = new ci("NotebookDiffCellInputTitle"), ci.NotebookDiffDocumentMetadata = new ci("NotebookDiffDocumentMetadata"), ci.NotebookDiffCellMetadataTitle = new ci("NotebookDiffCellMetadataTitle"), ci.NotebookDiffCellOutputsTitle = new ci("NotebookDiffCellOutputsTitle"), ci.NotebookOutputToolbar = new ci("NotebookOutputToolbar"), ci.NotebookOutlineFilter = new ci("NotebookOutlineFilter"), ci.NotebookOutlineActionMenu = new ci("NotebookOutlineActionMenu"), ci.NotebookEditorLayoutConfigure = new ci("NotebookEditorLayoutConfigure"), ci.NotebookKernelSource = new ci("NotebookKernelSource"), ci.BulkEditTitle = new ci("BulkEditTitle"), ci.BulkEditContext = new ci("BulkEditContext"), ci.TimelineItemContext = new ci("TimelineItemContext"), ci.TimelineTitle = new ci("TimelineTitle"), ci.TimelineTitleContext = new ci("TimelineTitleContext"), ci.TimelineFilterSubMenu = new ci("TimelineFilterSubMenu"), ci.AccountsContext = new ci("AccountsContext"), ci.SidebarTitle = new ci("SidebarTitle"), ci.PanelTitle = new ci("PanelTitle"), ci.AuxiliaryBarTitle = new ci("AuxiliaryBarTitle"), ci.AuxiliaryBarHeader = new ci("AuxiliaryBarHeader"), ci.TerminalInstanceContext = new ci("TerminalInstanceContext"), ci.TerminalEditorInstanceContext = new ci("TerminalEditorInstanceContext"), ci.TerminalNewDropdownContext = new ci("TerminalNewDropdownContext"), ci.TerminalTabContext = new ci("TerminalTabContext"), ci.TerminalTabEmptyAreaContext = new ci("TerminalTabEmptyAreaContext"), ci.TerminalStickyScrollContext = new ci("TerminalStickyScrollContext"), ci.WebviewContext = new ci("WebviewContext"), ci.InlineCompletionsActions = new ci("InlineCompletionsActions"), ci.InlineEditsActions = new ci("InlineEditsActions"), ci.NewFile = new ci("NewFile"), ci.MergeInput1Toolbar = new ci("MergeToolbar1Toolbar"), ci.MergeInput2Toolbar = new ci("MergeToolbar2Toolbar"), ci.MergeBaseToolbar = new ci("MergeBaseToolbar"), ci.MergeInputResultToolbar = new ci("MergeToolbarResultToolbar"), ci.InlineSuggestionToolbar = new ci("InlineSuggestionToolbar"), ci.InlineEditToolbar = new ci("InlineEditToolbar"), ci.ChatContext = new ci("ChatContext"), ci.ChatCodeBlock = new ci("ChatCodeblock"), ci.ChatCompareBlock = new ci("ChatCompareBlock"), ci.ChatMessageTitle = new ci("ChatMessageTitle"), ci.ChatMessageFooter = new ci("ChatMessageFooter"), ci.ChatExecute = new ci("ChatExecute"), ci.ChatExecuteSecondary = new ci("ChatExecuteSecondary"), ci.ChatInput = new ci("ChatInput"), ci.ChatInputSide = new ci("ChatInputSide"), ci.ChatModelPicker = new ci("ChatModelPicker"), ci.ChatEditingWidgetToolbar = new ci("ChatEditingWidgetToolbar"), ci.ChatEditingEditorContent = new ci("ChatEditingEditorContent"), ci.ChatEditingEditorHunk = new ci("ChatEditingEditorHunk"), ci.ChatEditingDeletedNotebookCell = new ci("ChatEditingDeletedNotebookCell"), ci.ChatInputAttachmentToolbar = new ci("ChatInputAttachmentToolbar"), ci.ChatEditingWidgetModifiedFilesToolbar = new ci("ChatEditingWidgetModifiedFilesToolbar"), ci.ChatInputResourceAttachmentContext = new ci("ChatInputResourceAttachmentContext"), ci.ChatInputSymbolAttachmentContext = new ci("ChatInputSymbolAttachmentContext"), ci.ChatInlineResourceAnchorContext = new ci("ChatInlineResourceAnchorContext"), ci.ChatInlineSymbolAnchorContext = new ci("ChatInlineSymbolAnchorContext"), ci.ChatEditingCodeBlockContext = new ci("ChatEditingCodeBlockContext"), ci.ChatTitleBarMenu = new ci("ChatTitleBarMenu"), ci.ChatAttachmentsContext = new ci("ChatAttachmentsContext"), ci.AccessibleView = new ci("AccessibleView"), ci.MultiDiffEditorFileToolbar = new ci("MultiDiffEditorFileToolbar"), ci.DiffEditorHunkToolbar = new ci("DiffEditorHunkToolbar"), ci.DiffEditorSelectionToolbar = new ci("DiffEditorSelectionToolbar"), Le = ci, hu = vn("menuService"), $rs = class L4a {
        constructor(t) {
          this.id = t, this.has = n => n === t;
        }
        static for(t) {
          let n = this._all.get(t);
          return n || (n = new L4a(t), this._all.set(t, n)), n;
        }
        static merge(t) {
          const n = new Set();
          for (const i of t) i instanceof L4a && n.add(i.id);
          return n;
        }
      }, $rs._all = new Map(), uYe = $rs, Fn = new class {
        constructor() {
          this._commands = new Map(), this._menuItems = new Map(), this._onDidChangeMenu = new lts({
            merge: uYe.merge
          }), this.onDidChangeMenu = this._onDidChangeMenu.event;
        }
        addCommand(e) {
          return this._commands.set(e.id, e), this._onDidChangeMenu.fire(uYe.for(Le.CommandPalette)), $O(en(() => {
            this._commands.delete(e.id) && this._onDidChangeMenu.fire(uYe.for(Le.CommandPalette));
          }));
        }
        getCommand(e) {
          return this._commands.get(e);
        }
        getCommands() {
          const e = new Map();
          return this._commands.forEach((t, n) => e.set(n, t)), e;
        }
        appendMenuItem(e, t) {
          let n = this._menuItems.get(e);
          n || (n = new hA(), this._menuItems.set(e, n));
          const i = n.push(t);
          return this._onDidChangeMenu.fire(uYe.for(e)), $O(en(() => {
            i(), this._onDidChangeMenu.fire(uYe.for(e));
          }));
        }
        appendMenuItems(e) {
          const t = new We();
          for (const {
            id: n,
            item: i
          } of e) t.add(this.appendMenuItem(n, i));
          return t;
        }
        removeMenuItem(e, t) {
          let n = this._menuItems.get(e);
          if (n) {
            let i = n.first;
            for (; i.element != null && i.element._id !== t._id;) i = i.next;
            i.element != null ? (n.remove(i), this._onDidChangeMenu.fire(uYe.for(e))) : console.error("Could not find element in list");
          }
          return en(() => {
            this._onDidChangeMenu.fire(uYe.for(e));
          });
        }
        getMenuItems(e) {
          let t;
          return this._menuItems.has(e) ? t = [...this._menuItems.get(e)] : t = [], e === Le.CommandPalette && this._appendImplicitItems(t), t;
        }
        _appendImplicitItems(e) {
          const t = new Set();
          for (const n of e) $Ce(n) && (t.add(n.command.id), n.alt && t.add(n.alt.id));
          this._commands.forEach((n, i) => {
            t.has(i) || e.push({
              command: n
            });
          });
        }
      }(), d2 = class extends oN {
        constructor(e, t, n) {
          super(`submenuitem.${e.submenu.id}`, typeof e.title == "string" ? e.title : e.title.value, n, "submenu"), this.item = e, this.hideActions = t;
        }
      }, iv = class {
        constructor(e, t, n, i, r, s, o) {
          this.hideActions = i, this.menuKeybinding = r, this._commandService = o, this.id = e.id, this.label = iv.label(e, n), this.tooltip = (typeof e.tooltip == "string" ? e.tooltip : e.tooltip?.value) ?? "", this.enabled = !e.precondition || s.contextMatchesRules(e.precondition), this.checked = void 0;
          let a;
          if (e.toggled) {
            const c = e.toggled.condition ? e.toggled : {
              condition: e.toggled
            };
            this.checked = s.contextMatchesRules(c.condition), this.checked && c.tooltip && (this.tooltip = typeof c.tooltip == "string" ? c.tooltip : c.tooltip.value), this.checked && Ft.isThemeIcon(c.icon) && (a = c.icon), this.checked && c.title && (this.label = typeof c.title == "string" ? c.title : c.title.value);
          }
          a || (a = Ft.isThemeIcon(e.icon) ? e.icon : void 0), this.item = e, this.alt = t ? new iv(t, void 0, n, i, void 0, s, o) : void 0, this._options = n, this.class = a && Ft.asClassName(a);
        }
        static label(e, t) {
          return t?.renderShortTitle && e.shortTitle ? typeof e.shortTitle == "string" ? e.shortTitle : e.shortTitle.value : typeof e.title == "string" ? e.title : e.title.value;
        }
        run(...e) {
          let t = [];
          return this._options?.arg && (t = [...t, this._options.arg]), this._options?.shouldForwardArgs && (t = [...t, ...e]), this._commandService.executeCommand(this.id, ...t);
        }
      }, iv = re([C(5, Tn), C(6, Wn)], iv), vt = class {
        constructor(e) {
          this.desc = e;
        }
      };
    }
  });
function Hrs(e, t) {
  return t && (e.stack || e.stacktrace) ? k(108, null, G$c(e), W$c(e.stack) || W$c(e.stacktrace)) : G$c(e);
}
function W$c(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function G$c(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? k(109, null, e.message) : e.message || k(110, null);
}
function Rg(e = null, t = !1) {
  if (!e) return k(111, null);
  if (Array.isArray(e)) {
    const n = id(e),
      i = Rg(n[0], t);
    return n.length > 1 ? k(112, null, i, n.length) : i;
  }
  if (ns(e)) return e;
  if (e.detail) {
    const n = e.detail;
    if (n.error) return Hrs(n.error, t);
    if (n.exception) return Hrs(n.exception, t);
  }
  return e.stack ? Hrs(e, t) : e.message ? e.message : k(113, null);
}
function cki(e) {
  const t = e;
  return t instanceof Error && Array.isArray(t.actions);
}
function I3t(e, t) {
  let n;
  return typeof e == "string" ? n = new Error(e) : n = e, n.actions = t, n;
}
var GS = W({
  "errorMessage.js"() {
    "use strict";

    I(), br(), Ir(), ut();
  }
});
function lki(e) {
  return R0(e);
}
function Wrs(e, t) {
  return e !== 0 && e <= t;
}
function j$c(e, t, n) {
  switch (t) {
    case 1:
      e.trace(n);
      break;
    case 2:
      e.debug(n);
      break;
    case 3:
      e.info(n);
      break;
    case 4:
      e.warn(n);
      break;
    case 5:
      e.error(n);
      break;
    case 0:
      break;
    default:
      throw new Error(`Invalid log level ${t}`);
  }
}
function x3t(e, t = !1) {
  let n = "";
  for (let i = 0; i < e.length; i++) {
    let r = e[i];
    if (r instanceof Error && (r = Rg(r, t)), typeof r == "object") try {
      r = JSON.stringify(r);
    } catch {}
    n += (i > 0 ? " " : "") + r;
  }
  return n;
}
function V$c(e) {
  if (e.verbose) return 1;
  if (typeof e.logLevel == "string") {
    const t = Z_n(e.logLevel.toLowerCase());
    if (t !== void 0) return t;
  }
  return Q_n;
}
function Qfe(e) {
  switch (e) {
    case 1:
      return "trace";
    case 2:
      return "debug";
    case 3:
      return "info";
    case 4:
      return "warn";
    case 5:
      return "error";
    case 0:
      return "off";
  }
}
function Grs(e) {
  switch (e) {
    case 1:
      return {
        original: "Trace",
        value: k(2106, null)
      };
    case 2:
      return {
        original: "Debug",
        value: k(2107, null)
      };
    case 3:
      return {
        original: "Info",
        value: k(2108, null)
      };
    case 4:
      return {
        original: "Warning",
        value: k(2109, null)
      };
    case 5:
      return {
        original: "Error",
        value: k(2110, null)
      };
    case 0:
      return {
        original: "Off",
        value: k(2111, null)
      };
  }
}
function Z_n(e) {
  switch (e) {
    case "trace":
      return 1;
    case "debug":
      return 2;
    case "info":
      return 3;
    case "warn":
      return 4;
    case "error":
      return 5;
    case "critical":
      return 5;
    case "off":
      return 0;
  }
}
var Gn,
  c1,
  Nh,
  Q_n,
  A3t,
  jrs,
  q$c,
  z$c,
  K$c,
  Y$c,
  Vrs,
  X$c,
  Z$c,
  Xn = W({
    "log.js"() {
      "use strict";

      I(), ut(), GS(), Ct(), t_(), we(), lc(), qn(), Ui(), Ir(), Qt(), dn(), nt(), Gn = vn("logService"), c1 = vn("loggerService"), Nh = (e => (e[e.Off = 0] = "Off", e[e.Trace = 1] = "Trace", e[e.Debug = 2] = "Debug", e[e.Info = 3] = "Info", e[e.Warning = 4] = "Warning", e[e.Error = 5] = "Error", e))(Nh || {}), Q_n = 3, A3t = class extends Ee {
        constructor() {
          super(...arguments), this.level = Q_n, this._onDidChangeLogLevel = this._register(new be()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        setLevel(e) {
          this.level !== e && (this.level = e, this._onDidChangeLogLevel.fire(this.level));
        }
        getLevel() {
          return this.level;
        }
        checkLogLevel(e) {
          return Wrs(this.level, e);
        }
        canLog(e) {
          return this._store.isDisposed ? !1 : this.checkLogLevel(e);
        }
      }, jrs = class extends A3t {
        constructor(e) {
          super(), this.logAlways = e;
        }
        checkLogLevel(e) {
          return this.logAlways || super.checkLogLevel(e);
        }
        trace(e, ...t) {
          this.canLog(1) && this.log(1, x3t([e, ...t], !0));
        }
        debug(e, ...t) {
          this.canLog(2) && this.log(2, x3t([e, ...t]));
        }
        info(e, ...t) {
          this.canLog(3) && this.log(3, x3t([e, ...t]));
        }
        warn(e, ...t) {
          this.canLog(4) && this.log(4, x3t([e, ...t]));
        }
        error(e, ...t) {
          if (this.canLog(5)) if (e instanceof Error) {
            const n = Array.prototype.slice.call(arguments);
            n[0] = e.stack, this.log(5, x3t(n));
          } else this.log(5, x3t([e, ...t]));
        }
        flush() {}
      }, q$c = class extends A3t {
        constructor(e = Q_n, t = !0) {
          super(), this.useColors = t, this.setLevel(e);
        }
        trace(e, ...t) {
          this.canLog(1) && (this.useColors ? console.log("%cTRACE", "color: #888", e, ...t) : console.log(e, ...t));
        }
        debug(e, ...t) {
          this.canLog(2) && (this.useColors ? console.log("%cDEBUG", "background: #eee; color: #888", e, ...t) : console.log(e, ...t));
        }
        info(e, ...t) {
          this.canLog(3) && (this.useColors ? console.log("%c INFO", "color: #33f", e, ...t) : console.log(e, ...t));
        }
        warn(e, ...t) {
          this.canLog(4) && (this.useColors ? console.warn("%c WARN", "color: #993", e, ...t) : console.log(e, ...t));
        }
        error(e, ...t) {
          this.canLog(5) && (this.useColors ? console.error("%c  ERR", "color: #f33", e, ...t) : console.error(e, ...t));
        }
        flush() {}
      }, z$c = class extends A3t {
        constructor(e, t = Q_n) {
          super(), this.adapter = e, this.setLevel(t);
        }
        trace(e, ...t) {
          this.canLog(1) && this.adapter.log(1, [this.extractMessage(e), ...t]);
        }
        debug(e, ...t) {
          this.canLog(2) && this.adapter.log(2, [this.extractMessage(e), ...t]);
        }
        info(e, ...t) {
          this.canLog(3) && this.adapter.log(3, [this.extractMessage(e), ...t]);
        }
        warn(e, ...t) {
          this.canLog(4) && this.adapter.log(4, [this.extractMessage(e), ...t]);
        }
        error(e, ...t) {
          this.canLog(5) && this.adapter.log(5, [this.extractMessage(e), ...t]);
        }
        extractMessage(e) {
          return typeof e == "string" ? e : Rg(e, this.canLog(1));
        }
        flush() {}
      }, K$c = class extends A3t {
        constructor(e) {
          super(), this.loggers = e, e.length && this.setLevel(e[0].getLevel());
        }
        setLevel(e) {
          for (const t of this.loggers) t.setLevel(e);
          super.setLevel(e);
        }
        trace(e, ...t) {
          for (const n of this.loggers) n.trace(e, ...t);
        }
        debug(e, ...t) {
          for (const n of this.loggers) n.debug(e, ...t);
        }
        info(e, ...t) {
          for (const n of this.loggers) n.info(e, ...t);
        }
        warn(e, ...t) {
          for (const n of this.loggers) n.warn(e, ...t);
        }
        error(e, ...t) {
          for (const n of this.loggers) n.error(e, ...t);
        }
        flush() {
          for (const e of this.loggers) e.flush();
        }
        dispose() {
          for (const e of this.loggers) e.dispose();
          super.dispose();
        }
      }, Y$c = class extends Ee {
        constructor(e, t, n) {
          if (super(), this.logLevel = e, this.logsHome = t, this._loggers = new $c(), this._onDidChangeLoggers = this._register(new be()), this.onDidChangeLoggers = this._onDidChangeLoggers.event, this._onDidChangeLogLevel = this._register(new be()), this.onDidChangeLogLevel = this._onDidChangeLogLevel.event, this._onDidChangeVisibility = this._register(new be()), this.onDidChangeVisibility = this._onDidChangeVisibility.event, n) for (const i of n) this._loggers.set(i.resource, {
            logger: void 0,
            info: i
          });
        }
        getLoggerEntry(e) {
          return ns(e) ? [...this._loggers.values()].find(t => t.info.id === e) : this._loggers.get(e);
        }
        getLogger(e) {
          return this.getLoggerEntry(e)?.logger;
        }
        createLogger(e, t) {
          const n = this.toResource(e),
            i = ns(e) ? e : t?.id ?? vC(n.toString()).toString(16);
          let r = this._loggers.get(n)?.logger;
          const s = t?.logLevel === "always" ? 1 : t?.logLevel;
          r || (r = this.doCreateLogger(n, s ?? this.getLogLevel(n) ?? this.logLevel, {
            ...t,
            id: i
          }));
          const o = {
            logger: r,
            info: {
              resource: n,
              id: i,
              logLevel: s,
              name: t?.name,
              hidden: t?.hidden,
              group: t?.group,
              extensionId: t?.extensionId,
              workspaceId: t?.workspaceId,
              when: t?.when
            }
          };
          return this.registerLogger(o.info), this._loggers.set(n, o), r;
        }
        toResource(e) {
          return ns(e) ? Zr(this.logsHome, `${e}.log`) : e;
        }
        setLogLevel(e, t) {
          if (Ae.isUri(e)) {
            const n = e,
              i = t,
              r = this._loggers.get(n);
            r && i !== r.info.logLevel && (r.info.logLevel = i === this.logLevel ? void 0 : i, r.logger?.setLevel(i), this._loggers.set(r.info.resource, r), this._onDidChangeLogLevel.fire([n, i]));
          } else {
            this.logLevel = e;
            for (const [n, i] of this._loggers.entries()) this._loggers.get(n)?.info.logLevel === void 0 && i.logger?.setLevel(this.logLevel);
            this._onDidChangeLogLevel.fire(this.logLevel);
          }
        }
        setVisibility(e, t) {
          const n = this.getLoggerEntry(e);
          n && t !== !n.info.hidden && (n.info.hidden = !t, this._loggers.set(n.info.resource, n), this._onDidChangeVisibility.fire([n.info.resource, t]));
        }
        getLogLevel(e) {
          let t;
          return e && (t = this._loggers.get(e)?.info.logLevel), t ?? this.logLevel;
        }
        registerLogger(e) {
          const t = this._loggers.get(e.resource);
          t ? t.info.hidden !== e.hidden && this.setVisibility(e.resource, !e.hidden) : (this._loggers.set(e.resource, {
            info: e,
            logger: void 0
          }), this._onDidChangeLoggers.fire({
            added: [e],
            removed: []
          }));
        }
        deregisterLogger(e) {
          const t = this.toResource(e),
            n = this._loggers.get(t);
          n && (n.logger && n.logger.dispose(), this._loggers.delete(t), this._onDidChangeLoggers.fire({
            added: [],
            removed: [n.info]
          }));
        }
        *getRegisteredLoggers() {
          for (const e of this._loggers.values()) yield e.info;
        }
        getRegisteredLogger(e) {
          return this._loggers.get(e)?.info;
        }
        dispose() {
          this._loggers.forEach(e => e.logger?.dispose()), this._loggers.clear(), super.dispose();
        }
      }, Vrs = class {
        constructor() {
          this._isDisposed = !1, this.onDidChangeLogLevel = new be().event;
        }
        get isDisposed() {
          return this._isDisposed;
        }
        setLevel(e) {}
        getLevel() {
          return 3;
        }
        trace(e, ...t) {}
        debug(e, ...t) {}
        info(e, ...t) {}
        warn(e, ...t) {}
        error(e, ...t) {}
        critical(e, ...t) {}
        dispose() {
          this._isDisposed = !0;
        }
        flush() {}
      }, X$c = class extends Vrs {
        get vscodeService() {
          return this;
        }
      }, Z$c = new Mt("logLevel", Qfe(3));
    }
  });
function yY(e, t) {
  xi.registerCommand(e, function (n, ...i) {
    const r = n.get(wt),
      [s, o] = i;
    Pm(Ae.isUri(s)), Pm(Yn.isIPosition(o));
    const a = n.get(yc).getModel(s);
    if (a) {
      const c = Yn.lift(o);
      return r.invokeFunction(t, a, c, ...i.slice(2));
    }
    return n.get(wc).createModelReference(s).then(c => new Promise((l, u) => {
      try {
        const h = r.invokeFunction(t, c.object.textEditorModel, Yn.lift(o), i.slice(2));
        l(h);
      } catch (h) {
        u(h);
      }
    }).finally(() => {
      c.dispose();
    }));
  });
}
function Hc(e) {
  return due.INSTANCE.registerEditorCommand(e), e;
}
function vo(e) {
  const t = new e();
  return due.INSTANCE.registerEditorAction(t), t;
}
function Q$c(e) {
  return due.INSTANCE.registerEditorAction(e), e;
}
function B7g(e) {
  due.INSTANCE.registerEditorAction(e);
}
function vp(e, t, n) {
  due.INSTANCE.registerEditorContribution(e, t, n);
}
function J$c(e, t) {
  due.INSTANCE.registerDiffEditorContribution(e, t);
}
function J_n(e) {
  return e.register(), e;
}