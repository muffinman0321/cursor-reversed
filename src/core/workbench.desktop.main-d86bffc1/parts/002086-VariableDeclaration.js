var Far,
  pXh,
  Bar,
  tBo,
  nBo,
  iBo,
  SUn,
  kUn,
  mXh,
  Uar,
  DYt,
  yB,
  rBo,
  W8,
  PEe,
  X_,
  Qw,
  wye,
  LEe,
  Kg = W({
    "notebookBrowser.js"() {
      "use strict";

      I(), dd(), ZZ(), DEe(), Far = "notebook.cell.expandCellInput", pXh = "notebook.cell.execute", Bar = "notebook.cell.detectLanguage", tBo = "notebook.cell.changeLanguage", nBo = "notebook.cell.quitEdit", iBo = "notebook.cell.expandCellOutput", SUn = "jupyter-notebook", kUn = "ms-toolsai.jupyter", mXh = new Map([[SUn, kUn]]), Uar = new Map(), Uar.set(SUn, new Map()), Uar.get(SUn)?.set("python", {
        extensionIds: ["ms-python.python", kUn],
        displayName: "Python + Jupyter"
      }), DYt = (e => (e[e.fullCell = 0] = "fullCell", e[e.firstLine = 1] = "firstLine", e))(DYt || {}), yB = (e => (e[e.Uninitialized = 0] = "Uninitialized", e[e.Estimated = 1] = "Estimated", e[e.FromCache = 2] = "FromCache", e[e.Measured = 3] = "Measured", e))(yB || {}), rBo = (e => (e[e.Fold = 0] = "Fold", e))(rBo || {}), W8 = (e => (e[e.Left = 1] = "Left", e[e.Center = 2] = "Center", e[e.Right = 4] = "Right", e[e.Full = 7] = "Full", e))(W8 || {}), PEe = (e => (e[e.Default = 1] = "Default", e[e.Center = 2] = "Center", e[e.CenterIfOutsideViewport = 3] = "CenterIfOutsideViewport", e))(PEe || {}), X_ = (e => (e[e.Preview = 0] = "Preview", e[e.Editing = 1] = "Editing", e))(X_ || {}), Qw = (e => (e[e.Container = 0] = "Container", e[e.Editor = 1] = "Editor", e[e.Output = 2] = "Output", e[e.ChatInput = 3] = "ChatInput", e))(Qw || {}), wye = (e => (e[e.None = 0] = "None", e[e.Top = 1] = "Top", e[e.Bottom = 2] = "Bottom", e[e.Both = 3] = "Both", e))(wye || {}), LEe = (e => (e[e.None = 0] = "None", e[e.Start = 1] = "Start", e[e.End = 2] = "End", e[e.Both = 3] = "Both", e))(LEe || {});
    }
  }),
  gXh,
  O7_ = W({
    "terminal.accessibility.js"() {
      "use strict";

      I(), gXh = ["workbench.action.terminal.focusAccessibleBuffer"];
    }
  }),
  fXh,
  F7_ = W({
    "terminalAccessibilityConfiguration.js"() {
      "use strict";

      I(), ut(), fXh = {
        "terminal.integrated.accessibleViewPreserveCursorPosition": {
          markdownDescription: k(10674, null),
          type: "boolean",
          default: !1
        },
        "terminal.integrated.accessibleViewFocusOnCommandExecution": {
          markdownDescription: k(10675, null),
          type: "boolean",
          default: !1
        }
      };
    }
  }),
  vXh,
  B7_ = W({
    "terminalAutoRepliesConfiguration.js"() {
      "use strict";

      I(), ut(), vXh = {
        "terminal.integrated.autoReplies": {
          markdownDescription: k(10676, null, '`"Terminate batch job (Y/N)": "Y\\r"`', '`"\\r"`'),
          type: "object",
          additionalProperties: {
            oneOf: [{
              type: "string",
              description: k(10677, null)
            }, {
              type: "null"
            }]
          },
          restricted: !0,
          default: {}
        }
      };
    }
  }),
  _Xh,
  bXh,
  yXh = W({
    "terminalCommandGuideConfiguration.js"() {
      "use strict";

      I(), ut(), _Xh = "terminal.integrated.shellIntegration", bXh = {
        "terminal.integrated.shellIntegration.showCommandGuide": {
          restricted: !0,
          markdownDescription: k(10692, null),
          type: "boolean",
          default: !0
        }
      };
    }
  }),
  SXh,
  U7_ = W({
    "terminal.find.js"() {
      "use strict";

      I(), SXh = ["workbench.action.terminal.focusFind", "workbench.action.terminal.hideFind", "workbench.action.terminal.findNext", "workbench.action.terminal.findPrevious", "workbench.action.terminal.toggleFindRegex", "workbench.action.terminal.toggleFindWholeWord", "workbench.action.terminal.toggleFindCaseSensitive", "workbench.action.terminal.searchWorkspace"];
    }
  }),
  kXh,
  wXh,
  $7_ = W({
    "terminal.history.js"() {
      "use strict";

      I(), ut(), kXh = ["workbench.action.terminal.goToRecentDirectory", "workbench.action.terminal.runRecentCommand"], wXh = {
        "terminal.integrated.shellIntegration.history": {
          restricted: !0,
          markdownDescription: k(10764, null),
          type: "number",
          default: 100
        }
      };
    }
  }),
  CXh,
  H7_ = W({
    "terminalNotificationConfiguration.js"() {
      "use strict";

      I(), ut(), CXh = {
        "terminal.integrated.enableNotifications": {
          description: k(10796, null),
          type: "boolean",
          default: !0
        }
      };
    }
  }),
  TXh,
  W7_ = W({
    "terminalStickyScrollConfiguration.js"() {
      "use strict";

      I(), ut(), OW(), TXh = {
        "terminal.integrated.stickyScroll.enabled": {
          markdownDescription: k(10841, null, "https://code.visualstudio.com/docs/terminal/shell-integration", "`#terminal.integrated.shellIntegration.enabled#`"),
          type: "boolean",
          default: sw.quality !== "stable"
        },
        "terminal.integrated.stickyScroll.maxLineCount": {
          markdownDescription: k(10842, null),
          type: "number",
          default: 5,
          minimum: 1,
          maximum: 10
        },
        "terminal.integrated.stickyScroll.ignoredCommands": {
          markdownDescription: k(10843, null),
          type: "array",
          items: {
            type: "string"
          },
          default: ["clear", "cls", "clear-host", "agent", "agy", "copilot", "claude", "codex", "gemini"]
        }
      };
    }
  }),
  EXh,
  G7_ = W({
    "terminal.suggest.js"() {
      "use strict";

      I(), EXh = ["workbench.action.terminal.selectPrevSuggestion", "workbench.action.terminal.selectPrevPageSuggestion", "workbench.action.terminal.selectNextSuggestion", "workbench.action.terminal.selectNextPageSuggestion", "workbench.action.terminal.acceptSelectedSuggestion", "workbench.action.terminal.acceptSelectedSuggestionEnter", "workbench.action.terminal.hideSuggestWidget", "workbench.action.terminal.requestCompletions", "workbench.action.terminal.suggestToggleDetails", "workbench.action.terminal.suggestToggleDetailsFocus"];
    }
  }),
  IXh,
  P$e,
  xXh,
  $ar = W({
    "terminalSuggestConfiguration.js"() {
      "use strict";

      I(), ut(), IXh = ["exe", "bat", "cmd", "com", "msi", "ps1", "vbs", "js", "jar", "py", "rb", "pl", "sh"], P$e = "terminal.integrated.suggest", xXh = {
        "terminal.integrated.suggest.enabled": {
          restricted: !0,
          markdownDescription: k(10886, null, "PowerShell v7+, zsh, bash, fish", "`#terminal.integrated.shellIntegration.enabled#`", "`true`"),
          type: "boolean",
          default: !1,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.providers": {
          restricted: !0,
          markdownDescription: k(10887, null),
          type: "object",
          properties: {},
          default: {
            "terminal-suggest": !0,
            "pwsh-shell-integration": !0
          },
          tags: ["preview"]
        },
        "terminal.integrated.suggest.quickSuggestions": {
          restricted: !0,
          markdownDescription: k(10888, null, "`#terminal.integrated.suggest.suggestOnTriggerCharacters#`"),
          type: "object",
          properties: {
            commands: {
              description: k(10889, null),
              type: "string",
              enum: ["off", "on"]
            },
            arguments: {
              description: k(10890, null),
              type: "string",
              enum: ["off", "on"]
            },
            unknown: {
              description: k(10891, null),
              type: "string",
              enum: ["off", "on"]
            }
          },
          default: {
            commands: "on",
            arguments: "on",
            unknown: "off"
          },
          tags: ["preview"]
        },
        "terminal.integrated.suggest.suggestOnTriggerCharacters": {
          restricted: !0,
          markdownDescription: k(10892, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.runOnEnter": {
          restricted: !0,
          markdownDescription: k(10893, null),
          enum: ["ignore", "never", "exactMatch", "exactMatchIgnoreExtension", "always"],
          markdownEnumDescriptions: [k(10894, null), k(10895, null), k(10896, null), k(10897, null), k(10898, null)],
          default: "ignore",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.windowsExecutableExtensions": {
          restricted: !0,
          markdownDescription: k(10899, null, IXh.sort().map(e => `- ${e}`).join(`
`)),
          type: "object",
          default: {},
          tags: ["preview"]
        },
        "terminal.integrated.suggest.showStatusBar": {
          restricted: !0,
          markdownDescription: k(10900, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.cdPath": {
          restricted: !0,
          markdownDescription: k(10901, null),
          type: "string",
          enum: ["off", "relative", "absolute"],
          markdownEnumDescriptions: [k(10902, null), k(10903, null), k(10904, null)],
          default: "absolute",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.inlineSuggestion": {
          restricted: !0,
          markdownDescription: k(10905, null),
          type: "string",
          enum: ["off", "alwaysOnTopExceptExactMatch", "alwaysOnTop"],
          markdownEnumDescriptions: [k(10906, null), k(10907, null), k(10908, null)],
          default: "alwaysOnTop",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.upArrowNavigatesHistory": {
          restricted: !0,
          markdownDescription: k(10909, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        }
      };
    }
  }),
  AXh,
  j7_ = W({
    "terminal.zoom.js"() {
      "use strict";

      I(), qn(), ut(), AXh = {
        "terminal.integrated.mouseWheelZoom": {
          markdownDescription: k(Di ? 10915 : 10916, null),
          type: "boolean",
          default: !1
        }
      };
    }
  }),
  zTt,
  sBo = W({
    "cursorDebugHint.js"() {
      "use strict";

      I(), zTt = "terminal.cursorDebugHint";
    }
  }),
  Har,
  PYt,
  RXh,
  MXh,
  L$e = W({
    "terminalContribExports.js"() {
      "use strict";

      I(), O7_(), F7_(), B7_(), yXh(), U7_(), $7_(), H7_(), W7_(), G7_(), $ar(), j7_(), sBo(), Har = (e => (e.A11yFocusAccessibleBuffer = "workbench.action.terminal.focusAccessibleBuffer", e.DeveloperRestartPtyHost = "workbench.action.terminal.restartPtyHost", e))(Har || {}), PYt = (e => (e.StickyScrollEnabled = "terminal.integrated.stickyScroll.enabled", e.SuggestEnabled = "terminal.integrated.suggest.enabled", e))(PYt || {}), RXh = {
        ...fXh,
        ...vXh,
        ...bXh,
        ...wXh,
        ...CXh,
        ...TXh,
        ...xXh,
        ...AXh
      }, MXh = [...gXh, ...SXh, ...kXh, ...EXh];
    }
  }),
  O1,
  DXh,
  N$e,
  oBo,
  PXh,
  aBo,
  War,
  Gar,
  LXh,
  NXh,
  cBo,
  lne,
  Cye,
  OXh,
  lBo,
  FXh,
  fT = W({
    "terminal.js"() {
      "use strict";

      I(), xo(), qn(), ut(), nt(), L$e(), O1 = "terminal", DXh = ["workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.togglePanel", "workbench.action.terminal.focus"], N$e = "terminal.integrated", oBo = 0, PXh = -5, aBo = ff ? 1.1 : 1, War = 1, Gar = 1e3, LXh = "normal", NXh = "bold", cBo = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], lne = vn("terminalProfileResolverService"), Cye = vn("terminalProfileService"), OXh = e => typeof e.write == "function", lBo = ["workbench.action.terminal.clearSelection", "workbench.action.terminal.clear", "workbench.action.terminal.copyAndClearSelection", "workbench.action.terminal.copySelection", "workbench.action.terminal.copySelectionAsHtml", "workbench.action.terminal.copyLastCommand", "workbench.action.terminal.copyLastCommandOutput", "workbench.action.terminal.copyLastCommandAndLastCommandOutput", "workbench.action.terminal.deleteToLineStart", "workbench.action.terminal.deleteWordLeft", "workbench.action.terminal.deleteWordRight", "workbench.action.terminal.focusNextPane", "workbench.action.terminal.focusNext", "workbench.action.terminal.focusPreviousPane", "workbench.action.terminal.focusPrevious", "workbench.action.terminal.focus", "workbench.action.terminal.sizeToContentWidth", "workbench.action.terminal.kill", "workbench.action.terminal.killEditor", "workbench.action.terminal.moveToEditor", "workbench.action.terminal.moveToLineEnd", "workbench.action.terminal.moveToLineStart", "workbench.action.terminal.moveToTerminalPanel", "workbench.action.terminal.newInActiveWorkspace", "workbench.action.terminal.new", "workbench.action.terminal.paste", "workbench.action.terminal.pasteSelection", "workbench.action.terminal.resizePaneDown", "workbench.action.terminal.resizePaneLeft", "workbench.action.terminal.resizePaneRight", "workbench.action.terminal.resizePaneUp", "workbench.action.terminal.runActiveFile", "workbench.action.terminal.runSelectedText", "workbench.action.terminal.scrollDown", "workbench.action.terminal.scrollDownPage", "workbench.action.terminal.scrollToBottom", "workbench.action.terminal.scrollToNextCommand", "workbench.action.terminal.scrollToPreviousCommand", "workbench.action.terminal.scrollToTop", "workbench.action.terminal.scrollUp", "workbench.action.terminal.scrollUpPage", "workbench.action.terminal.sendSequence", "workbench.action.terminal.sendSignal", "workbench.action.terminal.externalAgentActions", "workbench.action.terminal.externalAgentSecondOpinion", "workbench.action.terminal.externalAgentAsk", "workbench.action.terminal.selectAll", "workbench.action.terminal.selectToNextCommand", "workbench.action.terminal.selectToNextLine", "workbench.action.terminal.selectToPreviousCommand", "workbench.action.terminal.selectToPreviousLine", "workbench.action.terminal.splitInActiveWorkspace", "workbench.action.terminal.split", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.focusHover", y_n, sis, S_n, aSi, cSi, "editor.action.accessibilityHelp", "workbench.action.tasks.rerunForActiveTerminal", "editor.action.toggleTabFocusMode", "notifications.hideList", "notifications.hideToasts", "workbench.action.closeQuickOpen", "workbench.action.quickOpen", "workbench.action.quickOpenPreviousEditor", "workbench.action.showCommands", "workbench.action.tasks.build", "workbench.action.tasks.restartTask", "workbench.action.tasks.runTask", "workbench.action.tasks.reRunTask", "workbench.action.tasks.showLog", "workbench.action.tasks.showTasks", "workbench.action.tasks.terminate", "workbench.action.tasks.test", "workbench.action.toggleFullScreen", "workbench.action.terminal.focusAtIndex1", "workbench.action.terminal.focusAtIndex2", "workbench.action.terminal.focusAtIndex3", "workbench.action.terminal.focusAtIndex4", "workbench.action.terminal.focusAtIndex5", "workbench.action.terminal.focusAtIndex6", "workbench.action.terminal.focusAtIndex7", "workbench.action.terminal.focusAtIndex8", "workbench.action.terminal.focusAtIndex9", "workbench.action.focusSecondEditorGroup", "workbench.action.focusThirdEditorGroup", "workbench.action.focusFourthEditorGroup", "workbench.action.focusFifthEditorGroup", "workbench.action.focusSixthEditorGroup", "workbench.action.focusSeventhEditorGroup", "workbench.action.focusEighthEditorGroup", "workbench.action.focusNextPart", "workbench.action.focusPreviousPart", "workbench.action.nextPanelView", "workbench.action.previousPanelView", "workbench.action.nextSideBarView", "workbench.action.previousSideBarView", "workbench.action.debug.disconnect", "workbench.action.debug.start", "workbench.action.debug.stop", "workbench.action.debug.run", "workbench.action.debug.restart", "workbench.action.debug.continue", "workbench.action.debug.pause", "workbench.action.debug.stepInto", "workbench.action.debug.stepOut", "workbench.action.debug.stepOver", "workbench.action.nextEditor", "workbench.action.previousEditor", "workbench.action.nextEditorInGroup", "workbench.action.previousEditorInGroup", "workbench.action.openNextRecentlyUsedEditor", "workbench.action.openPreviousRecentlyUsedEditor", "workbench.action.openNextRecentlyUsedEditorInGroup", "workbench.action.openPreviousRecentlyUsedEditorInGroup", "workbench.action.quickOpenPreviousRecentlyUsedEditor", "workbench.action.quickOpenLeastRecentlyUsedEditor", "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup", "workbench.action.quickOpenLeastRecentlyUsedEditorInGroup", "workbench.action.focusActiveEditorGroup", "workbench.action.focusFirstEditorGroup", "workbench.action.focusLastEditorGroup", "workbench.action.firstEditorInGroup", "workbench.action.lastEditorInGroup", "workbench.action.navigateUp", "workbench.action.navigateDown", "workbench.action.navigateRight", "workbench.action.navigateLeft", "workbench.action.togglePanel", "workbench.action.quickOpenView", "workbench.action.toggleMaximizedPanel", "notification.acceptPrimaryAction", "runCommands", mSi, "workbench.action.terminal.chat.start", "workbench.action.terminal.chat.close", "workbench.action.terminal.chat.discard", "workbench.action.terminal.chat.makeRequest", "workbench.action.terminal.chat.cancel", "workbench.action.terminal.chat.feedbackHelpful", "workbench.action.terminal.chat.feedbackUnhelpful", "workbench.action.terminal.chat.feedbackReportIssue", "workbench.action.terminal.chat.runCommand", "workbench.action.terminal.chat.insertCommand", "workbench.action.terminal.chat.viewInChat", "workbench.action.backgroundComposer.escapeToClose", ...MXh, "glass.nextTab", "glass.previousTab", "glass.openChangesTab", "glass.openBrowserTab", "glass.openFilesTab", "glass.togglePanel", "glass.toggleTerminal", "glass.newAgentFromKeyboard", "glass.newAgentKeepPaneFromKeyboard", "glass.newTab", "glass.newTabFromAgentWorkspace", "glass.focusInput", "glass.toggleSidebarFromKeyboard", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.nextAgent", "glass.previousAgent"], FXh = {
        extensionPoint: "terminal",
        defaultExtensionKind: ["workspace"],
        activationEventsGenerator: (e, t) => {
          for (const n of e) for (const i of n.profiles ?? []) t.push(`onTerminalProfile:${i.id}`);
        },
        jsonSchema: {
          description: k(10412, null),
          type: "object",
          properties: {
            profiles: {
              type: "array",
              description: k(10413, null),
              items: {
                type: "object",
                required: ["id", "title"],
                defaultSnippets: [{
                  body: {
                    id: "$1",
                    title: "$2"
                  }
                }],
                properties: {
                  id: {
                    description: k(10414, null),
                    type: "string"
                  },
                  title: {
                    description: k(10415, null),
                    type: "string"
                  },
                  icon: {
                    description: k(10416, null),
                    anyOf: [{
                      type: "string"
                    }, {
                      type: "object",
                      properties: {
                        light: {
                          description: k(10417, null),
                          type: "string"
                        },
                        dark: {
                          description: k(10418, null),
                          type: "string"
                        }
                      }
                    }]
                  }
                }
              }
            }
          }
        }
      };
    }
  }),
  Or,
  jI = W({
    "terminalContextKey.js"() {
      "use strict";

      I(), ut(), dn(), fT(), (e => {
        e.isOpen = new Mt("terminalIsOpen", !1, !0), e.focus = new Mt("terminalFocus", !1, k(10604, null)), e.focusInAny = new Mt("terminalFocusInAny", !1, k(10605, null)), e.editorFocus = new Mt("terminalEditorFocus", !1, k(10606, null)), e.count = new Mt("terminalCount", 0, k(10607, null)), e.groupCount = new Mt("terminalGroupCount", 0, !0), e.tabsNarrow = new Mt("isTerminalTabsNarrow", !1, !0), e.terminalHasFixedWidth = new Mt("terminalHasFixedWidth", !1, !0), e.tabsFocus = new Mt("terminalTabsFocus", !1, k(10608, null)), e.webExtensionContributedProfile = new Mt("terminalWebExtensionContributedProfile", !1, !0), e.terminalHasBeenCreated = new Mt("terminalHasBeenCreated", !1, !0), e.terminalEditorActive = new Mt("terminalEditorActive", !1, !0), e.tabsMouse = new Mt("terminalTabsMouse", !1, !0), e.shellType = new Mt("terminalShellType", void 0, {
          type: "string",
          description: k(10609, null)
        }), e.altBufferActive = new Mt("terminalAltBufferActive", !1, k(10610, null)), e.suggestWidgetVisible = new Mt("terminalSuggestWidgetVisible", !1, k(10611, null)), e.notFocus = e.focus.toNegated(), e.viewShowing = new Mt("terminalViewShowing", !1, k(10612, null)), e.textSelected = new Mt("terminalTextSelected", !1, k(10613, null)), e.textSelectedInFocused = new Mt("terminalTextSelectedInFocused", !1, k(10614, null)), e.notTextSelected = e.textSelected.toNegated(), e.findVisible = new Mt("terminalFindVisible", !1, !0), e.notFindVisible = e.findVisible.toNegated(), e.findInputFocus = new Mt("terminalFindInputFocused", !1, !0), e.findFocus = new Mt("terminalFindFocused", !1, !0), e.notFindFocus = e.findInputFocus.toNegated(), e.processSupported = new Mt("terminalProcessSupported", !1, k(10615, null)), e.tabsSingularSelection = new Mt("terminalTabsSingularSelection", !1, k(10616, null)), e.splitTerminalTabFocused = new Mt("terminalSplitTerminal", !1, k(10617, null)), e.splitTerminalActive = new Mt("terminalSplitPaneActive", !1, k(10618, null)), e.inTerminalRunCommandPicker = new Mt("inTerminalRunCommandPicker", !1, k(10619, null)), e.terminalShellIntegrationEnabled = new Mt("terminalShellIntegrationEnabled", !1, k(10620, null)), e.hasContributionActions = new Mt("terminalHasContributionActions", !1, k(10621, null)), e.shouldShowViewInlineActions = he.and(he.equals("view", O1), he.notEquals("config.terminal.integrated.tabs.hideCondition", "never"), he.or(he.not("config.terminal.integrated.tabs.enabled"), he.and(he.equals("config.terminal.integrated.tabs.showActions", "singleTerminal"), he.equals("terminalGroupCount", 1)), he.and(he.equals("config.terminal.integrated.tabs.showActions", "singleTerminalOrNarrow"), he.or(he.equals("terminalGroupCount", 1), he.has("isTerminalTabsNarrow"))), he.and(he.equals("config.terminal.integrated.tabs.showActions", "singleGroup"), he.equals("terminalGroupCount", 1)), he.equals("config.terminal.integrated.tabs.showActions", "always")));
      })(Or || (Or = {}));
    }
  });
function NEe(e) {
  if (!e) return !1;
  const t = "/" + tnt.replace(/\\/g, "/") + "/";
  return e.path.replace(/\\/g, "/").includes(t);
}
function V7_(e) {
  return hp(e) ? NEe(e.uri) : !1;
}
function q7_(e) {
  const t = tnt.replace(/\\/g, "/") + "/";
  return e.replace(/\\/g, "/").includes(t);
}
var O$e = W({
    "worktreeUtils.js"() {
      "use strict";

      I(), qp(), di();
    }
  }),
  Oc,
  Op = W({
    "viewsService.js"() {
      "use strict";

      I(), nt(), Oc = vn("viewsService");
    }
  }),
  KTt,
  BXh,
  jar = W({
    "sourceFilesService.js"() {
      "use strict";

      I(), KTt = e => e.startsWith("/") || e.startsWith("\\") ? KTt(e.slice(1)) : e, BXh = e => e.endsWith("/") || e.endsWith("\\") ? e.slice(0, -1) : e;
    }
  }),
  YTt,
  uBo = W({
    "aiFileInfoServiceTypes.js"() {
      "use strict";

      I(), nt(), YTt = vn("aiFileInfoService");
    }
  }),
  UXh = {};
rc(UXh, {
  AIFileInfoService: () => LYt,
  IAIFileInfoService: () => YTt
});