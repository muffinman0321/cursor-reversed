var wl,
  Sa,
  S1s,
  aag,
  DTe,
  lag,
  cag,
  IR = L({
    "glassAction.js"() {
      "use strict";

      E(), qt(), Ve(), Ri(), ss(), s0(), ug(), NT(), ul(), gv(), zd(), Av(), oog(), Dp(), QRl(), wl = (t => (t[t.EMPTY_WORKSPACE = 1] = "EMPTY_WORKSPACE", t[t.AGENT_WORKSPACE = 2] = "AGENT_WORKSPACE", t))(wl || {}), Sa = (t => (t[t.BROWSER = 1] = "BROWSER", t[t.EDITOR_PANEL = 2] = "EDITOR_PANEL", t[t.GENERAL = 3] = "GENERAL", t[t.AGENT = 4] = "AGENT", t[t.WINDOW = 5] = "WINDOW", t[t.DIFF = 6] = "DIFF", t[t.TERMINAL = 7] = "TERMINAL", t[t.PLAN = 8] = "PLAN", t[t.FILE = 9] = "FILE", t[t.DEBUG = 10] = "DEBUG", t[t.QUESTIONNAIRE = 11] = "QUESTIONNAIRE", t[t.QUEUED_MESSAGE = 12] = "QUEUED_MESSAGE", t))(Sa || {}), S1s = Object.freeze([]), aag = class {
        constructor() {
          this._commands = new Map(), this._paletteCommands = S1s, this._onDidChange = new Ze(), this.onDidChange = this._onDidChange.event, this.getPaletteCommands = () => this._paletteCommands;
        }
        register(t) {
          const e = Symbol(t.commandId),
            n = this._commands.get(t.commandId),
            i = n !== void 0 && cA0(n.entry, t) ? n.entry : t;
          return this._commands.set(t.commandId, {
            entry: i,
            ownerToken: e
          }), (n === void 0 || i !== n.entry) && this._publishChange(), On(() => {
            this._commands.get(t.commandId)?.ownerToken === e && (this._commands.delete(t.commandId), this._publishChange());
          });
        }
        has(t) {
          return this._commands.has(t);
        }
        getCommandScope(t) {
          return this._commands.get(t)?.entry.scope;
        }
        getCommand(t) {
          return this._commands.get(t)?.entry;
        }
        getAllCommands() {
          return Array.from(this._commands.values(), t => t.entry);
        }
        dispose() {
          this._commands.clear(), this._paletteCommands = S1s, this._onDidChange.dispose();
        }
        _publishChange() {
          const t = [];
          for (const {
            entry: e
          } of this._commands.values()) e.f1 && t.push(e);
          uA0(this._paletteCommands, t) || (this._paletteCommands = t.length === 0 ? S1s : Object.freeze(t)), this._onDidChange.fire();
        }
      }, DTe = new aag(), lag = ["Agent", "Mode", "Workspace", "View", "Settings", "Appearance", "Developer"], cag = {
        id: i1s,
        title: "Glass Commands"
      };
    }
  }),
  uag,
  Wxt,
  JRl = L({
    "extensionsApiProposals.js"() {
      "use strict";

      E(), uag = {
        activeComment: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.activeComment.d.ts"
        },
        aiRelatedInformation: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.aiRelatedInformation.d.ts"
        },
        aiTextSearchProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.aiTextSearchProvider.d.ts",
          version: 2
        },
        authLearnMore: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.authLearnMore.d.ts"
        },
        authSession: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.authSession.d.ts"
        },
        canonicalUriProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.canonicalUriProvider.d.ts"
        },
        chatContextProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatContextProvider.d.ts"
        },
        chatEditing: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatEditing.d.ts"
        },
        chatParticipantAdditions: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatParticipantAdditions.d.ts"
        },
        chatParticipantPrivate: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatParticipantPrivate.d.ts",
          version: 6
        },
        chatProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatProvider.d.ts",
          version: 4
        },
        chatReferenceBinaryData: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatReferenceBinaryData.d.ts"
        },
        chatReferenceDiagnostic: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatReferenceDiagnostic.d.ts"
        },
        chatSessionsProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatSessionsProvider.d.ts"
        },
        chatStatusItem: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatStatusItem.d.ts"
        },
        chatTab: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.chatTab.d.ts"
        },
        codeActionAI: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.codeActionAI.d.ts"
        },
        codeActionRanges: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.codeActionRanges.d.ts"
        },
        codiconDecoration: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.codiconDecoration.d.ts"
        },
        commentReactor: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.commentReactor.d.ts"
        },
        commentReveal: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.commentReveal.d.ts"
        },
        commentThreadApplicability: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.commentThreadApplicability.d.ts"
        },
        commentingRangeHint: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.commentingRangeHint.d.ts"
        },
        commentsDraftState: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.commentsDraftState.d.ts"
        },
        contribAccessibilityHelpContent: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribAccessibilityHelpContent.d.ts"
        },
        contribChatParticipantDetection: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribChatParticipantDetection.d.ts"
        },
        contribCommentEditorActionsMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribCommentEditorActionsMenu.d.ts"
        },
        contribCommentPeekContext: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribCommentPeekContext.d.ts"
        },
        contribCommentThreadAdditionalMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribCommentThreadAdditionalMenu.d.ts"
        },
        contribCommentsViewThreadMenus: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribCommentsViewThreadMenus.d.ts"
        },
        contribDebugCreateConfiguration: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribDebugCreateConfiguration.d.ts"
        },
        contribDiffEditorGutterToolBarMenus: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribDiffEditorGutterToolBarMenus.d.ts"
        },
        contribEditSessions: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribEditSessions.d.ts"
        },
        contribEditorContentMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribEditorContentMenu.d.ts"
        },
        contribLabelFormatterWorkspaceTooltip: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribLabelFormatterWorkspaceTooltip.d.ts"
        },
        contribMenuBarHome: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribMenuBarHome.d.ts"
        },
        contribMergeEditorMenus: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribMergeEditorMenus.d.ts"
        },
        contribMultiDiffEditorMenus: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribMultiDiffEditorMenus.d.ts"
        },
        contribNotebookStaticPreloads: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribNotebookStaticPreloads.d.ts"
        },
        contribRemoteHelp: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribRemoteHelp.d.ts"
        },
        contribShareMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribShareMenu.d.ts"
        },
        contribSourceControlHistoryItemMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribSourceControlHistoryItemMenu.d.ts"
        },
        contribSourceControlHistoryTitleMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribSourceControlHistoryTitleMenu.d.ts"
        },
        contribSourceControlInputBoxMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribSourceControlInputBoxMenu.d.ts"
        },
        contribSourceControlTitleMenu: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribSourceControlTitleMenu.d.ts"
        },
        contribStatusBarItems: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribStatusBarItems.d.ts"
        },
        contribViewContainerTitle: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribViewContainerTitle.d.ts"
        },
        contribViewsRemote: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribViewsRemote.d.ts"
        },
        contribViewsWelcome: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.contribViewsWelcome.d.ts"
        },
        control: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.control.d.ts"
        },
        cursor: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursor.d.ts"
        },
        cursorAgentHost: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursorAgentHost.d.ts"
        },
        cursorNoDeps: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursorNoDeps.d.ts"
        },
        cursorPseudoterminal: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursorPseudoterminal.d.ts"
        },
        cursorPublic: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursorPublic.d.ts"
        },
        cursorTracing: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.cursorTracing.d.ts"
        },
        customEditorMove: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.customEditorMove.d.ts"
        },
        debugVisualization: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.debugVisualization.d.ts"
        },
        defaultChatParticipant: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.defaultChatParticipant.d.ts",
          version: 3
        },
        diffCommand: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.diffCommand.d.ts"
        },
        diffContentOptions: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.diffContentOptions.d.ts"
        },
        documentFiltersExclusive: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.documentFiltersExclusive.d.ts"
        },
        editSessionIdentityProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.editSessionIdentityProvider.d.ts"
        },
        editorHoverVerbosityLevel: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.editorHoverVerbosityLevel.d.ts"
        },
        editorInsets: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.editorInsets.d.ts"
        },
        embeddings: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.embeddings.d.ts"
        },
        extensionRuntime: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.extensionRuntime.d.ts"
        },
        extensionsAny: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.extensionsAny.d.ts"
        },
        externalUriOpener: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.externalUriOpener.d.ts"
        },
        fileSearchProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.fileSearchProvider.d.ts"
        },
        fileSearchProvider2: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.fileSearchProvider2.d.ts"
        },
        findFiles2: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.findFiles2.d.ts",
          version: 2
        },
        findTextInFiles: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.findTextInFiles.d.ts"
        },
        findTextInFiles2: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.findTextInFiles2.d.ts"
        },
        fsChunks: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.fsChunks.d.ts"
        },
        idToken: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.idToken.d.ts"
        },
        inlineCompletionsAdditions: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.inlineCompletionsAdditions.d.ts"
        },
        inlineEdit: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.inlineEdit.d.ts"
        },
        interactive: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.interactive.d.ts"
        },
        interactiveWindow: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.interactiveWindow.d.ts"
        },
        ipc: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.ipc.d.ts"
        },
        languageModelCapabilities: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageModelCapabilities.d.ts"
        },
        languageModelSystem: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageModelSystem.d.ts"
        },
        languageModelThinkingPart: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageModelThinkingPart.d.ts",
          version: 1
        },
        languageModelToolResultAudience: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageModelToolResultAudience.d.ts"
        },
        languageModelToolsForAgent: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageModelToolsForAgent.d.ts"
        },
        languageStatusText: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.languageStatusText.d.ts"
        },
        mappedEditsProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.mappedEditsProvider.d.ts"
        },
        markdownAlertSyntax: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.markdownAlertSyntax.d.ts"
        },
        mcpConfigurationProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.mcpConfigurationProvider.d.ts"
        },
        multiDocumentHighlightProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.multiDocumentHighlightProvider.d.ts"
        },
        nativeWindowHandle: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.nativeWindowHandle.d.ts"
        },
        newSymbolNamesProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.newSymbolNamesProvider.d.ts"
        },
        notebookCellExecution: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookCellExecution.d.ts"
        },
        notebookCellExecutionState: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookCellExecutionState.d.ts"
        },
        notebookControllerAffinityHidden: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookControllerAffinityHidden.d.ts"
        },
        notebookDeprecated: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookDeprecated.d.ts"
        },
        notebookExecution: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookExecution.d.ts"
        },
        notebookKernelSource: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookKernelSource.d.ts"
        },
        notebookLiveShare: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookLiveShare.d.ts"
        },
        notebookMessaging: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookMessaging.d.ts"
        },
        notebookMime: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookMime.d.ts"
        },
        notebookReplDocument: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookReplDocument.d.ts"
        },
        notebookVariableProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.notebookVariableProvider.d.ts"
        },
        portsAttributes: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.portsAttributes.d.ts"
        },
        profileContentHandlers: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.profileContentHandlers.d.ts"
        },
        quickDiffProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.quickDiffProvider.d.ts"
        },
        quickPickItemTooltip: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.quickPickItemTooltip.d.ts"
        },
        quickPickSortByLabel: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.quickPickSortByLabel.d.ts"
        },
        remoteCodingAgents: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.remoteCodingAgents.d.ts"
        },
        resolvers: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.resolvers.d.ts"
        },
        scmActionButton: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmActionButton.d.ts"
        },
        scmHistoryProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmHistoryProvider.d.ts"
        },
        scmMultiDiffEditor: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmMultiDiffEditor.d.ts"
        },
        scmRemotes: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmRemotes.d.ts"
        },
        scmSelectedProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmSelectedProvider.d.ts"
        },
        scmTextDocument: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmTextDocument.d.ts"
        },
        scmValidation: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.scmValidation.d.ts"
        },
        shareProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.shareProvider.d.ts"
        },
        speech: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.speech.d.ts"
        },
        statusBarItemTooltip: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.statusBarItemTooltip.d.ts"
        },
        tabInputMultiDiff: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.tabInputMultiDiff.d.ts"
        },
        tabInputTextMerge: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.tabInputTextMerge.d.ts"
        },
        taskPresentationGroup: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.taskPresentationGroup.d.ts"
        },
        taskProblemMatcherStatus: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.taskProblemMatcherStatus.d.ts"
        },
        telemetry: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.telemetry.d.ts"
        },
        terminalCompletionProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalCompletionProvider.d.ts"
        },
        terminalDataWriteEvent: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalDataWriteEvent.d.ts"
        },
        terminalDimensions: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalDimensions.d.ts"
        },
        terminalExecuteCommandEvent: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalExecuteCommandEvent.d.ts"
        },
        terminalQuickFixProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalQuickFixProvider.d.ts"
        },
        terminalSelection: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalSelection.d.ts"
        },
        terminalShellEnv: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.terminalShellEnv.d.ts"
        },
        testObserver: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.testObserver.d.ts"
        },
        testRelatedCode: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.testRelatedCode.d.ts"
        },
        textDocumentTextLength: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.textDocumentTextLength.d.ts"
        },
        textEditorDiffInformation: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.textEditorDiffInformation.d.ts"
        },
        textSearchComplete2: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.textSearchComplete2.d.ts"
        },
        textSearchProvider: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.textSearchProvider.d.ts"
        },
        textSearchProvider2: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.textSearchProvider2.d.ts"
        },
        timeline: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.timeline.d.ts"
        },
        tokenInformation: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.tokenInformation.d.ts"
        },
        treeItemMarkdownLabel: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.treeItemMarkdownLabel.d.ts"
        },
        treeViewActiveItem: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.treeViewActiveItem.d.ts"
        },
        treeViewMarkdownMessage: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.treeViewMarkdownMessage.d.ts"
        },
        treeViewReveal: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.treeViewReveal.d.ts"
        },
        tunnelFactory: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.tunnelFactory.d.ts"
        },
        tunnels: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.tunnels.d.ts"
        },
        valueSelectionInQuickPick: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.valueSelectionInQuickPick.d.ts"
        },
        workspaceTrust: {
          proposal: "https://raw.githubusercontent.com/microsoft/vscode/main/src/vscode-dts/vscode.proposed.workspaceTrust.d.ts"
        }
      }, Wxt = Object.freeze(uag);
    }
  }),
  k1s,
  dag,
  w1s,
  C1s,
  hag,
  pag,
  e2l,
  T1s,
  mag,
  t2l,
  vI,
  d5 = L({
    "extensionsRegistry.js"() {
      "use strict";

      E(), Lt(), ho(), bi(), rb(), By(), hW(), To(), M0(), au(), Rpl(), JRl(), k1s = Ui.as(w8.JSONContribution), dag = class {
        constructor(t, e, n) {
          this._messageHandler = t, this._extension = e, this._extensionPointId = n;
        }
        _msg(t, e) {
          this._messageHandler({
            type: t,
            message: e,
            extensionId: this._extension.identifier,
            extensionPointId: this._extensionPointId
          });
        }
        error(t) {
          this._msg(Wa.Error, t);
        }
        warn(t) {
          this._msg(Wa.Warning, t);
        }
        info(t) {
          this._msg(Wa.Info, t);
        }
      }, w1s = void 0, C1s = class Pso {
        constructor(e, n) {
          this.added = e, this.removed = n;
        }
        static _toSet(e) {
          const n = new ebe();
          for (let i = 0, r = e.length; i < r; i++) n.add(e[i].description.identifier);
          return n;
        }
        static compute(e, n) {
          if (!e || !e.length) return new Pso(n, []);
          if (!n || !n.length) return new Pso([], e);
          const i = this._toSet(e),
            r = this._toSet(n),
            s = n.filter(a => !i.has(a.description.identifier)),
            o = e.filter(a => !r.has(a.description.identifier));
          return new Pso(s, o);
        }
      }, hag = class {
        constructor(t, e, n) {
          this._handlers = [], this._globalUsers = null, this._scopedUsers = new Map(), this._aggregateState = {
            users: null,
            delta: null
          }, this.name = t, this.defaultExtensionKind = e, this.canHandleResolver = n;
        }
        setHandler(t) {
          return this._handlers.includes(t) ? {
            dispose: () => {}
          } : (this._handlers.push(t), this._handleSingle(this._aggregateState, t), {
            dispose: () => {
              const e = this._handlers.indexOf(t);
              e >= 0 && this._handlers.splice(e, 1);
            }
          });
        }
        rehandleCurrentUsersAsAdded() {
          const t = this._aggregateState.users;
          t === null || this._handlers.length === 0 || this._handle({
            users: t,
            delta: new C1s(t, [])
          });
        }
        acceptUsers(t) {
          this._globalUsers = t, this._updateAggregateAndHandle();
        }
        acceptUsersInGlassScope(t, e) {
          this._scopedUsers.set(e, t), this._updateAggregateAndHandle();
        }
        disposeGlassExtensionPointScope(t) {
          this._scopedUsers.delete(t) && this._updateAggregateAndHandle();
        }
        _updateAggregateAndHandle() {
          const t = this._computeAggregateUsers(),
            e = this._aggregateState.users;
          if (e !== null && dm(e, t)) return;
          const n = C1s.compute(e, t);
          this._aggregateState = {
            users: t,
            delta: new C1s(t, [])
          }, this._handle({
            users: t,
            delta: n
          });
        }
        _computeAggregateUsers() {
          const t = new D4();
          this._globalUsers !== null && this._addUsersToAggregate(t, this._globalUsers);
          for (const e of this._scopedUsers.values()) this._addUsersToAggregate(t, e);
          return Array.from(t.values());
        }
        _addUsersToAggregate(t, e) {
          for (const n of e) t.has(n.description.identifier) || t.set(n.description.identifier, n);
        }
        _handleSingle(t, e) {
          if (!(t.users === null || t.delta === null)) try {
            e(t.users, t.delta);
          } catch (n) {
            Sr(n);
          }
        }
        _handle(t) {
          if (!(this._handlers.length === 0 || t.users === null || t.delta === null)) for (const e of this._handlers) this._handleSingle(t, e);
        }
      }, pag = {
        type: "string",
        enum: ["ui", "workspace"],
        enumDescriptions: [D(12704, null), D(12705, null)]
      }, e2l = "vscode://schemas/vscode-extensions", T1s = {
        properties: {
          engines: {
            type: "object",
            description: D(12706, null),
            properties: {
              vscode: {
                type: "string",
                description: D(12707, null),
                default: "^1.22.0"
              }
            }
          },
          publisher: {
            description: D(12708, null),
            type: "string"
          },
          displayName: {
            description: D(12709, null),
            type: "string"
          },
          categories: {
            description: D(12710, null),
            type: "array",
            uniqueItems: !0,
            items: {
              oneOf: [{
                type: "string",
                enum: pUa
              }, {
                type: "string",
                const: "Languages",
                deprecationMessage: D(12711, null)
              }]
            }
          },
          galleryBanner: {
            type: "object",
            description: D(12712, null),
            properties: {
              color: {
                description: D(12713, null),
                type: "string"
              },
              theme: {
                description: D(12714, null),
                type: "string",
                enum: ["dark", "light"]
              }
            }
          },
          contributes: {
            description: D(12715, null),
            type: "object",
            properties: {},
            default: {}
          },
          preview: {
            type: "boolean",
            description: D(12716, null)
          },
          enableProposedApi: {
            type: "boolean",
            deprecationMessage: D(12717, null)
          },
          enabledApiProposals: {
            markdownDescription: D(12718, null),
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string",
              enum: Object.keys(Wxt).map(t => t),
              markdownEnumDescriptions: Object.values(Wxt).map(t => t.proposal)
            }
          },
          api: {
            markdownDescription: D(12719, null),
            type: "string",
            enum: ["none"],
            enumDescriptions: [D(12720, null)]
          },
          activationEvents: {
            description: D(12721, null),
            type: "array",
            items: {
              type: "string",
              defaultSnippets: [{
                label: "onWebviewPanel",
                description: D(12722, null),
                body: "onWebviewPanel:viewType"
              }, {
                label: "onLanguage",
                description: D(12723, null),
                body: "onLanguage:${1:languageId}"
              }, {
                label: "onCommand",
                description: D(12724, null),
                body: "onCommand:${2:commandId}"
              }, {
                label: "onDebug",
                description: D(12725, null),
                body: "onDebug"
              }, {
                label: "onDebugInitialConfigurations",
                description: D(12726, null),
                body: "onDebugInitialConfigurations"
              }, {
                label: "onDebugDynamicConfigurations",
                description: D(12727, null),
                body: "onDebugDynamicConfigurations"
              }, {
                label: "onDebugResolve",
                description: D(12728, null),
                body: "onDebugResolve:${6:type}"
              }, {
                label: "onDebugAdapterProtocolTracker",
                description: D(12729, null),
                body: "onDebugAdapterProtocolTracker:${6:type}"
              }, {
                label: "workspaceContains",
                description: D(12730, null),
                body: "workspaceContains:${4:filePattern}"
              }, {
                label: "onStartupFinished",
                description: D(12731, null),
                body: "onStartupFinished"
              }, {
                label: "onTaskType",
                description: D(12732, null),
                body: "onTaskType:${1:taskType}"
              }, {
                label: "onFileSystem",
                description: D(12733, null),
                body: "onFileSystem:${1:scheme}"
              }, {
                label: "onEditSession",
                description: D(12734, null),
                body: "onEditSession:${1:scheme}"
              }, {
                label: "onSearch",
                description: D(12735, null),
                body: "onSearch:${7:scheme}"
              }, {
                label: "onView",
                body: "onView:${5:viewId}",
                description: D(12736, null)
              }, {
                label: "onUri",
                body: "onUri",
                description: D(12737, null)
              }, {
                label: "onOpenExternalUri",
                body: "onOpenExternalUri",
                description: D(12738, null)
              }, {
                label: "onCustomEditor",
                body: "onCustomEditor:${9:viewType}",
                description: D(12739, null)
              }, {
                label: "onNotebook",
                body: "onNotebook:${1:type}",
                description: D(12740, null)
              }, {
                label: "onAuthenticationRequest",
                body: "onAuthenticationRequest:${11:authenticationProviderId}",
                description: D(12741, null)
              }, {
                label: "onRenderer",
                description: D(12742, null),
                body: "onRenderer:${11:rendererId}"
              }, {
                label: "onTerminalProfile",
                body: "onTerminalProfile:${1:terminalId}",
                description: D(12743, null)
              }, {
                label: "onTerminalQuickFixRequest",
                body: "onTerminalQuickFixRequest:${1:quickFixId}",
                description: D(12744, null)
              }, {
                label: "onWalkthrough",
                body: "onWalkthrough:${1:walkthroughID}",
                description: D(12745, null)
              }, {
                label: "onChatParticipant",
                body: "onChatParticipant:${1:participantId}",
                description: D(12746, null)
              }, {
                label: "onLanguageModelTool",
                body: "onLanguageModelTool:${1:toolId}",
                description: D(12747, null)
              }, {
                label: "onTerminalCompletionsRequested",
                body: "onTerminalCompletionsRequested",
                description: D(12748, null)
              }, {
                label: "onMcpCollection",
                description: D(12749, null),
                body: "onMcpCollection:${2:collectionId}"
              }, {
                label: "*",
                description: D(12750, null),
                body: "*"
              }]
            }
          },
          badges: {
            type: "array",
            description: D(12751, null),
            items: {
              type: "object",
              required: ["url", "href", "description"],
              properties: {
                url: {
                  type: "string",
                  description: D(12752, null)
                },
                href: {
                  type: "string",
                  description: D(12753, null)
                },
                description: {
                  type: "string",
                  description: D(12754, null)
                }
              }
            }
          },
          markdown: {
            type: "string",
            description: D(12755, null),
            enum: ["github", "standard"],
            default: "github"
          },
          qna: {
            default: "marketplace",
            description: D(12756, null),
            anyOf: [{
              type: ["string", "boolean"],
              enum: ["marketplace", !1]
            }, {
              type: "string"
            }]
          },
          extensionDependencies: {
            description: D(12757, null),
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string",
              pattern: nVt
            }
          },
          extensionPack: {
            description: D(12758, null),
            type: "array",
            uniqueItems: !0,
            items: {
              type: "string",
              pattern: nVt
            }
          },
          extensionKind: {
            description: D(12759, null),
            type: "array",
            items: pag,
            default: ["workspace"],
            defaultSnippets: [{
              body: ["ui"],
              description: D(12760, null)
            }, {
              body: ["workspace"],
              description: D(12761, null)
            }, {
              body: ["ui", "workspace"],
              description: D(12762, null)
            }, {
              body: ["workspace", "ui"],
              description: D(12763, null)
            }, {
              body: [],
              description: D(12764, null)
            }]
          },
          capabilities: {
            description: D(12765, null),
            type: "object",
            properties: {
              virtualWorkspaces: {
                description: D(12766, null),
                type: ["boolean", "object"],
                defaultSnippets: [{
                  label: "limited",
                  body: {
                    supported: "${1:limited}",
                    description: "${2}"
                  }
                }, {
                  label: "false",
                  body: {
                    supported: !1,
                    description: "${2}"
                  }
                }],
                default: (!0).valueOf,
                properties: {
                  supported: {
                    markdownDescription: D(12767, null),
                    type: ["string", "boolean"],
                    enum: ["limited", !0, !1],
                    enumDescriptions: [D(12768, null), D(12769, null), D(12770, null)]
                  },
                  description: {
                    type: "string",
                    markdownDescription: D(12771, null)
                  }
                }
              },
              untrustedWorkspaces: {
                description: D(12772, null),
                type: "object",
                required: ["supported"],
                defaultSnippets: [{
                  body: {
                    supported: "${1:limited}",
                    description: "${2}"
                  }
                }],
                properties: {
                  supported: {
                    markdownDescription: D(12773, null),
                    type: ["string", "boolean"],
                    enum: ["limited", !0, !1],
                    enumDescriptions: [D(12774, null), D(12775, null), D(12776, null)]
                  },
                  restrictedConfigurations: {
                    description: D(12777, null),
                    type: "array",
                    items: {
                      type: "string"
                    }
                  },
                  description: {
                    type: "string",
                    markdownDescription: D(12778, null)
                  }
                }
              }
            }
          },
          sponsor: {
            description: D(12779, null),
            type: "object",
            defaultSnippets: [{
              body: {
                url: "${1:https:}"
              }
            }],
            properties: {
              url: {
                description: D(12780, null),
                type: "string"
              }
            }
          },
          scripts: {
            type: "object",
            properties: {
              "vscode:prepublish": {
                description: D(12781, null),
                type: "string"
              },
              "vscode:uninstall": {
                description: D(12782, null),
                type: "string"
              }
            }
          },
          icon: {
            type: "string",
            description: D(12783, null)
          },
          l10n: {
            type: "string",
            description: D(12784, null)
          },
          pricing: {
            type: "string",
            markdownDescription: D(12785, null),
            enum: ["Free", "Trial"],
            default: "Free"
          }
        }
      }, mag = class {
        constructor() {
          this._extensionPoints = new Map();
        }
        disposeGlassExtensionPointScope(t) {
          for (const e of this._extensionPoints.values()) e.disposeGlassExtensionPointScope(t);
        }
        registerExtensionPoint(t) {
          if (this._extensionPoints.has(t.extensionPoint)) throw new Error("Duplicate extension point: " + t.extensionPoint);
          const e = new hag(t.extensionPoint, t.defaultExtensionKind, t.canHandleResolver);
          return this._extensionPoints.set(t.extensionPoint, e), t.activationEventsGenerator && mKt.register(t.extensionPoint, t.activationEventsGenerator), T1s.properties.contributes.properties[t.extensionPoint] = t.jsonSchema, k1s.registerSchema(e2l, T1s), e;
        }
        getExtensionPoints() {
          return Array.from(this._extensionPoints.values());
        }
      }, t2l = {
        ExtensionsRegistry: "ExtensionsRegistry"
      }, Ui.add(t2l.ExtensionsRegistry, new mag()), vI = Ui.as(t2l.ExtensionsRegistry), k1s.registerSchema(e2l, T1s), k1s.registerSchema(T_d, {
        properties: {
          extensionEnabledApiProposals: {
            description: D(12786, null),
            type: "object",
            properties: {},
            additionalProperties: {
              anyOf: [{
                type: "array",
                uniqueItems: !0,
                items: {
                  type: "string",
                  enum: Object.keys(Wxt),
                  markdownEnumDescriptions: Object.values(Wxt).map(t => t.proposal)
                }
              }]
            }
          }
        }
      });
    }
  });