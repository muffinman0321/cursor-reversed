var Xfs,
  fGf,
  Lwl,
  DPi,
  pVe,
  Llt = L({
    "notebookBrowser.js"() {
      "use strict";

      E(), oU(), AIt(), d_0(), Xfs = "jupyter-notebook", fGf = "ms-toolsai.jupyter", Lwl = new Map(), Lwl.set(Xfs, new Map()), Lwl.get(Xfs)?.set("python", {
        extensionIds: ["ms-python.python", fGf],
        displayName: "Python + Jupyter"
      }), DPi = (t => (t[t.Left = 1] = "Left", t[t.Center = 2] = "Center", t[t.Right = 4] = "Right", t[t.Full = 7] = "Full", t))(DPi || {}), pVe = (t => (t[t.Preview = 0] = "Preview", t[t.Editing = 1] = "Editing", t))(pVe || {});
    }
  }),
  gGf,
  h_0 = L({
    "terminal.accessibility.js"() {
      "use strict";

      E(), gGf = ["workbench.action.terminal.focusAccessibleBuffer"];
    }
  }),
  vGf,
  p_0 = L({
    "terminalAccessibilityConfiguration.js"() {
      "use strict";

      E(), Lt(), vGf = {
        "terminal.integrated.accessibleViewPreserveCursorPosition": {
          markdownDescription: D(10674, null),
          type: "boolean",
          default: !1
        },
        "terminal.integrated.accessibleViewFocusOnCommandExecution": {
          markdownDescription: D(10675, null),
          type: "boolean",
          default: !1
        }
      };
    }
  }),
  _Gf,
  m_0 = L({
    "terminalAutoRepliesConfiguration.js"() {
      "use strict";

      E(), Lt(), _Gf = {
        "terminal.integrated.autoReplies": {
          markdownDescription: D(10676, null, '`"Terminate batch job (Y/N)": "Y\\r"`', '`"\\r"`'),
          type: "object",
          additionalProperties: {
            oneOf: [{
              type: "string",
              description: D(10677, null)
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
  bGf,
  yGf,
  SGf = L({
    "terminalCommandGuideConfiguration.js"() {
      "use strict";

      E(), Lt(), bGf = "terminal.integrated.shellIntegration", yGf = {
        "terminal.integrated.shellIntegration.showCommandGuide": {
          restricted: !0,
          markdownDescription: D(10692, null),
          type: "boolean",
          default: !0
        }
      };
    }
  }),
  kGf,
  f_0 = L({
    "terminal.find.js"() {
      "use strict";

      E(), kGf = ["workbench.action.terminal.focusFind", "workbench.action.terminal.hideFind", "workbench.action.terminal.findNext", "workbench.action.terminal.findPrevious", "workbench.action.terminal.toggleFindRegex", "workbench.action.terminal.toggleFindWholeWord", "workbench.action.terminal.toggleFindCaseSensitive", "workbench.action.terminal.searchWorkspace"];
    }
  }),
  wGf,
  CGf,
  g_0 = L({
    "terminal.history.js"() {
      "use strict";

      E(), Lt(), wGf = ["workbench.action.terminal.goToRecentDirectory", "workbench.action.terminal.runRecentCommand"], CGf = {
        "terminal.integrated.shellIntegration.history": {
          restricted: !0,
          markdownDescription: D(10764, null),
          type: "number",
          default: 100
        }
      };
    }
  }),
  TGf,
  v_0 = L({
    "terminalNotificationConfiguration.js"() {
      "use strict";

      E(), Lt(), TGf = {
        "terminal.integrated.enableNotifications": {
          description: D(10796, null),
          type: "boolean",
          default: !0
        }
      };
    }
  }),
  EGf,
  __0 = L({
    "terminalStickyScrollConfiguration.js"() {
      "use strict";

      E(), Lt(), cz(), EGf = {
        "terminal.integrated.stickyScroll.enabled": {
          markdownDescription: D(10841, null, "https://code.visualstudio.com/docs/terminal/shell-integration", "`#terminal.integrated.shellIntegration.enabled#`"),
          type: "boolean",
          default: Qw.quality !== "stable"
        },
        "terminal.integrated.stickyScroll.maxLineCount": {
          markdownDescription: D(10842, null),
          type: "number",
          default: 5,
          minimum: 1,
          maximum: 10
        },
        "terminal.integrated.stickyScroll.ignoredCommands": {
          markdownDescription: D(10843, null),
          type: "array",
          items: {
            type: "string"
          },
          default: ["clear", "cls", "clear-host", "agent", "agy", "copilot", "claude", "codex", "gemini"]
        }
      };
    }
  }),
  IGf,
  b_0 = L({
    "terminal.suggest.js"() {
      "use strict";

      E(), IGf = ["workbench.action.terminal.selectPrevSuggestion", "workbench.action.terminal.selectPrevPageSuggestion", "workbench.action.terminal.selectNextSuggestion", "workbench.action.terminal.selectNextPageSuggestion", "workbench.action.terminal.acceptSelectedSuggestion", "workbench.action.terminal.acceptSelectedSuggestionEnter", "workbench.action.terminal.hideSuggestWidget", "workbench.action.terminal.requestCompletions", "workbench.action.terminal.suggestToggleDetails", "workbench.action.terminal.suggestToggleDetailsFocus"];
    }
  }),
  xGf,
  Olt,
  AGf,
  Qfs = L({
    "terminalSuggestConfiguration.js"() {
      "use strict";

      E(), Lt(), xGf = ["exe", "bat", "cmd", "com", "msi", "ps1", "vbs", "js", "jar", "py", "rb", "pl", "sh"], Olt = "terminal.integrated.suggest", AGf = {
        "terminal.integrated.suggest.enabled": {
          restricted: !0,
          markdownDescription: D(10886, null, "PowerShell v7+, zsh, bash, fish", "`#terminal.integrated.shellIntegration.enabled#`", "`true`"),
          type: "boolean",
          default: !1,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.providers": {
          restricted: !0,
          markdownDescription: D(10887, null),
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
          markdownDescription: D(10888, null, "`#terminal.integrated.suggest.suggestOnTriggerCharacters#`"),
          type: "object",
          properties: {
            commands: {
              description: D(10889, null),
              type: "string",
              enum: ["off", "on"]
            },
            arguments: {
              description: D(10890, null),
              type: "string",
              enum: ["off", "on"]
            },
            unknown: {
              description: D(10891, null),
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
          markdownDescription: D(10892, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.runOnEnter": {
          restricted: !0,
          markdownDescription: D(10893, null),
          enum: ["ignore", "never", "exactMatch", "exactMatchIgnoreExtension", "always"],
          markdownEnumDescriptions: [D(10894, null), D(10895, null), D(10896, null), D(10897, null), D(10898, null)],
          default: "ignore",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.windowsExecutableExtensions": {
          restricted: !0,
          markdownDescription: D(10899, null, xGf.sort().map(t => `- ${t}`).join(`
`)),
          type: "object",
          default: {},
          tags: ["preview"]
        },
        "terminal.integrated.suggest.showStatusBar": {
          restricted: !0,
          markdownDescription: D(10900, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        },
        "terminal.integrated.suggest.cdPath": {
          restricted: !0,
          markdownDescription: D(10901, null),
          type: "string",
          enum: ["off", "relative", "absolute"],
          markdownEnumDescriptions: [D(10902, null), D(10903, null), D(10904, null)],
          default: "absolute",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.inlineSuggestion": {
          restricted: !0,
          markdownDescription: D(10905, null),
          type: "string",
          enum: ["off", "alwaysOnTopExceptExactMatch", "alwaysOnTop"],
          markdownEnumDescriptions: [D(10906, null), D(10907, null), D(10908, null)],
          default: "alwaysOnTop",
          tags: ["preview"]
        },
        "terminal.integrated.suggest.upArrowNavigatesHistory": {
          restricted: !0,
          markdownDescription: D(10909, null),
          type: "boolean",
          default: !0,
          tags: ["preview"]
        }
      };
    }
  }),
  RGf,
  y_0 = L({
    "terminal.zoom.js"() {
      "use strict";

      E(), Ri(), Lt(), RGf = {
        "terminal.integrated.mouseWheelZoom": {
          markdownDescription: D(vr ? 10915 : 10916, null),
          type: "boolean",
          default: !1
        }
      };
    }
  }),
  GYt,
  Owl = L({
    "cursorDebugHint.js"() {
      "use strict";

      E(), GYt = "terminal.cursorDebugHint";
    }
  }),
  Zfs,
  OPn,
  PGf,
  MGf,
  Flt = L({
    "terminalContribExports.js"() {
      "use strict";

      E(), h_0(), p_0(), m_0(), SGf(), f_0(), g_0(), v_0(), __0(), b_0(), Qfs(), y_0(), Owl(), Zfs = (t => (t.A11yFocusAccessibleBuffer = "workbench.action.terminal.focusAccessibleBuffer", t.DeveloperRestartPtyHost = "workbench.action.terminal.restartPtyHost", t))(Zfs || {}), OPn = (t => (t.StickyScrollEnabled = "terminal.integrated.stickyScroll.enabled", t.SuggestEnabled = "terminal.integrated.suggest.enabled", t))(OPn || {}), PGf = {
        ...vGf,
        ..._Gf,
        ...yGf,
        ...CGf,
        ...TGf,
        ...EGf,
        ...AGf,
        ...RGf
      }, MGf = [...gGf, ...kGf, ...wGf, ...IGf];
    }
  }),
  OA,
  DGf,
  Blt,
  Fwl,
  NGf,
  Bwl,
  Jfs,
  egs,
  LGf,
  OGf,
  Uwl,
  hTe,
  mVe,
  FGf,
  jwl,
  BGf,
  wR = L({
    "terminal.js"() {
      "use strict";

      E(), ba(), Ri(), Lt(), kt(), Flt(), OA = "terminal", DGf = ["workbench.action.terminal.toggleTerminal", "workbench.action.terminal.new", "workbench.action.togglePanel", "workbench.action.terminal.focus"], Blt = "terminal.integrated", Fwl = 0, NGf = -5, Bwl = n_ ? 1.1 : 1, Jfs = 1, egs = 1e3, LGf = "normal", OGf = "bold", Uwl = ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"], hTe = Qn("terminalProfileResolverService"), mVe = Qn("terminalProfileService"), FGf = t => typeof t.write == "function", jwl = ["workbench.action.terminal.clearSelection", "workbench.action.terminal.clear", "workbench.action.terminal.copyAndClearSelection", "workbench.action.terminal.copySelection", "workbench.action.terminal.copySelectionAsHtml", "workbench.action.terminal.copyLastCommand", "workbench.action.terminal.copyLastCommandOutput", "workbench.action.terminal.copyLastCommandAndLastCommandOutput", "workbench.action.terminal.deleteToLineStart", "workbench.action.terminal.deleteWordLeft", "workbench.action.terminal.deleteWordRight", "workbench.action.terminal.focusNextPane", "workbench.action.terminal.focusNext", "workbench.action.terminal.focusPreviousPane", "workbench.action.terminal.focusPrevious", "workbench.action.terminal.focus", "workbench.action.terminal.sizeToContentWidth", "workbench.action.terminal.kill", "workbench.action.terminal.killEditor", "workbench.action.terminal.moveToEditor", "workbench.action.terminal.moveToLineEnd", "workbench.action.terminal.moveToLineStart", "workbench.action.terminal.moveToTerminalPanel", "workbench.action.terminal.newInActiveWorkspace", "workbench.action.terminal.new", "workbench.action.terminal.paste", "workbench.action.terminal.pasteSelection", "workbench.action.terminal.resizePaneDown", "workbench.action.terminal.resizePaneLeft", "workbench.action.terminal.resizePaneRight", "workbench.action.terminal.resizePaneUp", "workbench.action.terminal.runActiveFile", "workbench.action.terminal.runSelectedText", "workbench.action.terminal.scrollDown", "workbench.action.terminal.scrollDownPage", "workbench.action.terminal.scrollToBottom", "workbench.action.terminal.scrollToNextCommand", "workbench.action.terminal.scrollToPreviousCommand", "workbench.action.terminal.scrollToTop", "workbench.action.terminal.scrollUp", "workbench.action.terminal.scrollUpPage", "workbench.action.terminal.sendSequence", "workbench.action.terminal.sendSignal", "workbench.action.terminal.externalAgentActions", "workbench.action.terminal.externalAgentSecondOpinion", "workbench.action.terminal.externalAgentAsk", "workbench.action.terminal.selectAll", "workbench.action.terminal.selectToNextCommand", "workbench.action.terminal.selectToNextLine", "workbench.action.terminal.selectToPreviousCommand", "workbench.action.terminal.selectToPreviousLine", "workbench.action.terminal.splitInActiveWorkspace", "workbench.action.terminal.split", "workbench.action.terminal.toggleTerminal", "workbench.action.terminal.focusHover", FTd, BTd, UTd, jTd, $Td, "editor.action.accessibilityHelp", "workbench.action.tasks.rerunForActiveTerminal", "editor.action.toggleTabFocusMode", "notifications.hideList", "notifications.hideToasts", "workbench.action.closeQuickOpen", "workbench.action.quickOpen", "workbench.action.quickOpenPreviousEditor", "workbench.action.showCommands", "workbench.action.tasks.build", "workbench.action.tasks.restartTask", "workbench.action.tasks.runTask", "workbench.action.tasks.reRunTask", "workbench.action.tasks.showLog", "workbench.action.tasks.showTasks", "workbench.action.tasks.terminate", "workbench.action.tasks.test", "workbench.action.toggleFullScreen", "workbench.action.terminal.focusAtIndex1", "workbench.action.terminal.focusAtIndex2", "workbench.action.terminal.focusAtIndex3", "workbench.action.terminal.focusAtIndex4", "workbench.action.terminal.focusAtIndex5", "workbench.action.terminal.focusAtIndex6", "workbench.action.terminal.focusAtIndex7", "workbench.action.terminal.focusAtIndex8", "workbench.action.terminal.focusAtIndex9", "workbench.action.focusSecondEditorGroup", "workbench.action.focusThirdEditorGroup", "workbench.action.focusFourthEditorGroup", "workbench.action.focusFifthEditorGroup", "workbench.action.focusSixthEditorGroup", "workbench.action.focusSeventhEditorGroup", "workbench.action.focusEighthEditorGroup", "workbench.action.focusNextPart", "workbench.action.focusPreviousPart", "workbench.action.nextPanelView", "workbench.action.previousPanelView", "workbench.action.nextSideBarView", "workbench.action.previousSideBarView", "workbench.action.debug.disconnect", "workbench.action.debug.start", "workbench.action.debug.stop", "workbench.action.debug.run", "workbench.action.debug.restart", "workbench.action.debug.continue", "workbench.action.debug.pause", "workbench.action.debug.stepInto", "workbench.action.debug.stepOut", "workbench.action.debug.stepOver", "workbench.action.nextEditor", "workbench.action.previousEditor", "workbench.action.nextEditorInGroup", "workbench.action.previousEditorInGroup", "workbench.action.openNextRecentlyUsedEditor", "workbench.action.openPreviousRecentlyUsedEditor", "workbench.action.openNextRecentlyUsedEditorInGroup", "workbench.action.openPreviousRecentlyUsedEditorInGroup", "workbench.action.quickOpenPreviousRecentlyUsedEditor", "workbench.action.quickOpenLeastRecentlyUsedEditor", "workbench.action.quickOpenPreviousRecentlyUsedEditorInGroup", "workbench.action.quickOpenLeastRecentlyUsedEditorInGroup", "workbench.action.focusActiveEditorGroup", "workbench.action.focusFirstEditorGroup", "workbench.action.focusLastEditorGroup", "workbench.action.firstEditorInGroup", "workbench.action.lastEditorInGroup", "workbench.action.navigateUp", "workbench.action.navigateDown", "workbench.action.navigateRight", "workbench.action.navigateLeft", "workbench.action.togglePanel", "workbench.action.quickOpenView", "workbench.action.toggleMaximizedPanel", "notification.acceptPrimaryAction", "runCommands", T0r, "workbench.action.terminal.chat.start", "workbench.action.terminal.chat.close", "workbench.action.terminal.chat.discard", "workbench.action.terminal.chat.makeRequest", "workbench.action.terminal.chat.cancel", "workbench.action.terminal.chat.feedbackHelpful", "workbench.action.terminal.chat.feedbackUnhelpful", "workbench.action.terminal.chat.feedbackReportIssue", "workbench.action.terminal.chat.runCommand", "workbench.action.terminal.chat.insertCommand", "workbench.action.terminal.chat.viewInChat", "workbench.action.backgroundComposer.escapeToClose", ...MGf, "glass.nextTab", "glass.previousTab", "glass.openChangesTab", "glass.openBrowserTab", "glass.openFilesTab", "glass.togglePanel", "glass.toggleTerminal", "glass.newAgentFromKeyboard", "glass.newAgentKeepPaneFromKeyboard", "glass.newTab", "glass.newTabFromAgentWorkspace", "glass.focusInput", "glass.toggleSidebarFromKeyboard", "glass.goToTab1", "glass.goToTab2", "glass.goToTab3", "glass.goToTab4", "glass.goToTab5", "glass.goToTab6", "glass.goToTab7", "glass.goToTab8", "glass.goToTab9", "glass.nextAgent", "glass.previousAgent"], BGf = {
        extensionPoint: "terminal",
        defaultExtensionKind: ["workspace"],
        activationEventsGenerator: (t, e) => {
          for (const n of t) for (const i of n.profiles ?? []) e.push(`onTerminalProfile:${i.id}`);
        },
        jsonSchema: {
          description: D(10412, null),
          type: "object",
          properties: {
            profiles: {
              type: "array",
              description: D(10413, null),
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
                    description: D(10414, null),
                    type: "string"
                  },
                  title: {
                    description: D(10415, null),
                    type: "string"
                  },
                  icon: {
                    description: D(10416, null),
                    anyOf: [{
                      type: "string"
                    }, {
                      type: "object",
                      properties: {
                        light: {
                          description: D(10417, null),
                          type: "string"
                        },
                        dark: {
                          description: D(10418, null),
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
  is,
  ex = L({
    "terminalContextKey.js"() {
      "use strict";

      E(), Lt(), Vi(), wR(), (t => {
        t.isOpen = new pn("terminalIsOpen", !1, !0), t.focus = new pn("terminalFocus", !1, D(10604, null)), t.focusInAny = new pn("terminalFocusInAny", !1, D(10605, null)), t.editorFocus = new pn("terminalEditorFocus", !1, D(10606, null)), t.count = new pn("terminalCount", 0, D(10607, null)), t.groupCount = new pn("terminalGroupCount", 0, !0), t.tabsNarrow = new pn("isTerminalTabsNarrow", !1, !0), t.terminalHasFixedWidth = new pn("terminalHasFixedWidth", !1, !0), t.tabsFocus = new pn("terminalTabsFocus", !1, D(10608, null)), t.webExtensionContributedProfile = new pn("terminalWebExtensionContributedProfile", !1, !0), t.terminalHasBeenCreated = new pn("terminalHasBeenCreated", !1, !0), t.terminalEditorActive = new pn("terminalEditorActive", !1, !0), t.tabsMouse = new pn("terminalTabsMouse", !1, !0), t.shellType = new pn("terminalShellType", void 0, {
          type: "string",
          description: D(10609, null)
        }), t.altBufferActive = new pn("terminalAltBufferActive", !1, D(10610, null)), t.suggestWidgetVisible = new pn("terminalSuggestWidgetVisible", !1, D(10611, null)), t.notFocus = t.focus.toNegated(), t.viewShowing = new pn("terminalViewShowing", !1, D(10612, null)), t.textSelected = new pn("terminalTextSelected", !1, D(10613, null)), t.textSelectedInFocused = new pn("terminalTextSelectedInFocused", !1, D(10614, null)), t.notTextSelected = t.textSelected.toNegated(), t.findVisible = new pn("terminalFindVisible", !1, !0), t.notFindVisible = t.findVisible.toNegated(), t.findInputFocus = new pn("terminalFindInputFocused", !1, !0), t.findFocus = new pn("terminalFindFocused", !1, !0), t.notFindFocus = t.findInputFocus.toNegated(), t.processSupported = new pn("terminalProcessSupported", !1, D(10615, null)), t.tabsSingularSelection = new pn("terminalTabsSingularSelection", !1, D(10616, null)), t.splitTerminalTabFocused = new pn("terminalSplitTerminal", !1, D(10617, null)), t.splitTerminalActive = new pn("terminalSplitPaneActive", !1, D(10618, null)), t.inTerminalRunCommandPicker = new pn("inTerminalRunCommandPicker", !1, D(10619, null)), t.terminalShellIntegrationEnabled = new pn("terminalShellIntegrationEnabled", !1, D(10620, null)), t.hasContributionActions = new pn("terminalHasContributionActions", !1, D(10621, null)), t.shouldShowViewInlineActions = ft.and(ft.equals("view", OA), ft.notEquals("config.terminal.integrated.tabs.hideCondition", "never"), ft.or(ft.not("config.terminal.integrated.tabs.enabled"), ft.and(ft.equals("config.terminal.integrated.tabs.showActions", "singleTerminal"), ft.equals("terminalGroupCount", 1)), ft.and(ft.equals("config.terminal.integrated.tabs.showActions", "singleTerminalOrNarrow"), ft.or(ft.equals("terminalGroupCount", 1), ft.has("isTerminalTabsNarrow"))), ft.and(ft.equals("config.terminal.integrated.tabs.showActions", "singleGroup"), ft.equals("terminalGroupCount", 1)), ft.equals("config.terminal.integrated.tabs.showActions", "always")));
      })(is || (is = {}));
    }
  });
function t9e(t) {
  if (!t) return !1;
  const e = "/" + fTt.replace(/\\/g, "/") + "/";
  return t.path.replace(/\\/g, "/").includes(e);
}
function S_0(t) {
  return Kl(t) ? t9e(t.uri) : !1;
}
function k_0(t) {
  const e = fTt.replace(/\\/g, "/") + "/";
  return t.replace(/\\/g, "/").includes(e);
}
var Ult = L({
    "worktreeUtils.js"() {
      "use strict";

      E(), Hm(), wr();
    }
  }),
  bb,
  YT = L({
    "viewsService.js"() {
      "use strict";

      E(), kt(), bb = Qn("viewsService");
    }
  }),
  RIt,
  $wl,
  NPi = L({
    "sourceFilesService.js"() {
      "use strict";

      E(), RIt = t => t.startsWith("/") || t.startsWith("\\") ? RIt(t.slice(1)) : t, $wl = t => t.endsWith("/") || t.endsWith("\\") ? t.slice(0, -1) : t;
    }
  }),
  PIt,
  Hwl = L({
    "aiFileInfoServiceTypes.js"() {
      "use strict";

      E(), kt(), PIt = Qn("aiFileInfoService");
    }
  }),
  UGf = {};
fa(UGf, {
  AIFileInfoService: () => qYt,
  IAIFileInfoService: () => PIt
});