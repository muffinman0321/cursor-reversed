var NullApiDeprecationService = Object.freeze(new class {
    report(e, a, n) {}
  }()),
  IProductService = createDecorator("productService"),
  productSchemaId = "vscode://schemas/vscode-product",
  _allApiProposals = {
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
  },
  allApiProposals = Object.freeze(_allApiProposals),
  schemaRegistry = Registry.as(Extensions.JSONContribution),
  ExtensionPointUserDelta = class Bn {
    constructor(a, n) {
      this.added = a, this.removed = n;
    }
    static _toSet(a) {
      const n = new ExtensionIdentifierSet();
      for (let t = 0, s = a.length; t < s; t++) n.add(a[t].description.identifier);
      return n;
    }
    static compute(a, n) {
      if (!a || !a.length) return new Bn(n, []);
      if (!n || !n.length) return new Bn([], a);
      const t = this._toSet(a),
        s = this._toSet(n),
        r = n.filter(i => !t.has(i.description.identifier)),
        o = a.filter(i => !s.has(i.description.identifier));
      return new Bn(r, o);
    }
  },
  ExtensionPoint = class {
    constructor(e, a, n) {
      this._handlers = [], this._globalUsers = null, this._scopedUsers = new Map(), this._aggregateState = {
        users: null,
        delta: null
      }, this.name = e, this.defaultExtensionKind = a, this.canHandleResolver = n;
    }
    setHandler(e) {
      return this._handlers.includes(e) ? {
        dispose: () => {}
      } : (this._handlers.push(e), this._handleSingle(this._aggregateState, e), {
        dispose: () => {
          const a = this._handlers.indexOf(e);
          a >= 0 && this._handlers.splice(a, 1);
        }
      });
    }
    rehandleCurrentUsersAsAdded() {
      const e = this._aggregateState.users;
      e === null || this._handlers.length === 0 || this._handle({
        users: e,
        delta: new ExtensionPointUserDelta(e, [])
      });
    }
    acceptUsers(e) {
      this._globalUsers = e, this._updateAggregateAndHandle();
    }
    acceptUsersInGlassScope(e, a) {
      this._scopedUsers.set(a, e), this._updateAggregateAndHandle();
    }
    disposeGlassExtensionPointScope(e) {
      this._scopedUsers.delete(e) && this._updateAggregateAndHandle();
    }
    _updateAggregateAndHandle() {
      const e = this._computeAggregateUsers(),
        a = this._aggregateState.users;
      if (a !== null && equals(a, e)) return;
      const n = ExtensionPointUserDelta.compute(a, e);
      this._aggregateState = {
        users: e,
        delta: new ExtensionPointUserDelta(e, [])
      }, this._handle({
        users: e,
        delta: n
      });
    }
    _computeAggregateUsers() {
      const e = new ExtensionIdentifierMap();
      this._globalUsers !== null && this._addUsersToAggregate(e, this._globalUsers);
      for (const a of this._scopedUsers.values()) this._addUsersToAggregate(e, a);
      return Array.from(e.values());
    }
    _addUsersToAggregate(e, a) {
      for (const n of a) e.has(n.description.identifier) || e.set(n.description.identifier, n);
    }
    _handleSingle(e, a) {
      if (!(e.users === null || e.delta === null)) try {
        a(e.users, e.delta);
      } catch (n) {
        onUnexpectedError(n);
      }
    }
    _handle(e) {
      if (!(this._handlers.length === 0 || e.users === null || e.delta === null)) for (const a of this._handlers) this._handleSingle(e, a);
    }
  },
  extensionKindSchema = {
    type: "string",
    enum: ["ui", "workspace"],
    enumDescriptions: [localize(12704, null), localize(12705, null)]
  },
  schemaId = "vscode://schemas/vscode-extensions",
  schema = {
    properties: {
      engines: {
        type: "object",
        description: localize(12706, null),
        properties: {
          vscode: {
            type: "string",
            description: localize(12707, null),
            default: "^1.22.0"
          }
        }
      },
      publisher: {
        description: localize(12708, null),
        type: "string"
      },
      displayName: {
        description: localize(12709, null),
        type: "string"
      },
      categories: {
        description: localize(12710, null),
        type: "array",
        uniqueItems: !0,
        items: {
          oneOf: [{
            type: "string",
            enum: EXTENSION_CATEGORIES
          }, {
            type: "string",
            const: "Languages",
            deprecationMessage: localize(12711, null)
          }]
        }
      },
      galleryBanner: {
        type: "object",
        description: localize(12712, null),
        properties: {
          color: {
            description: localize(12713, null),
            type: "string"
          },
          theme: {
            description: localize(12714, null),
            type: "string",
            enum: ["dark", "light"]
          }
        }
      },
      contributes: {
        description: localize(12715, null),
        type: "object",
        properties: {},
        default: {}
      },
      preview: {
        type: "boolean",
        description: localize(12716, null)
      },
      enableProposedApi: {
        type: "boolean",
        deprecationMessage: localize(12717, null)
      },
      enabledApiProposals: {
        markdownDescription: localize(12718, null),
        type: "array",
        uniqueItems: !0,
        items: {
          type: "string",
          enum: Object.keys(allApiProposals).map(e => e),
          markdownEnumDescriptions: Object.values(allApiProposals).map(e => e.proposal)
        }
      },
      api: {
        markdownDescription: localize(12719, null),
        type: "string",
        enum: ["none"],
        enumDescriptions: [localize(12720, null)]
      },
      activationEvents: {
        description: localize(12721, null),
        type: "array",
        items: {
          type: "string",
          defaultSnippets: [{
            label: "onWebviewPanel",
            description: localize(12722, null),
            body: "onWebviewPanel:viewType"
          }, {
            label: "onLanguage",
            description: localize(12723, null),
            body: "onLanguage:${1:languageId}"
          }, {
            label: "onCommand",
            description: localize(12724, null),
            body: "onCommand:${2:commandId}"
          }, {
            label: "onDebug",
            description: localize(12725, null),
            body: "onDebug"
          }, {
            label: "onDebugInitialConfigurations",
            description: localize(12726, null),
            body: "onDebugInitialConfigurations"
          }, {
            label: "onDebugDynamicConfigurations",
            description: localize(12727, null),
            body: "onDebugDynamicConfigurations"
          }, {
            label: "onDebugResolve",
            description: localize(12728, null),
            body: "onDebugResolve:${6:type}"
          }, {
            label: "onDebugAdapterProtocolTracker",
            description: localize(12729, null),
            body: "onDebugAdapterProtocolTracker:${6:type}"
          }, {
            label: "workspaceContains",
            description: localize(12730, null),
            body: "workspaceContains:${4:filePattern}"
          }, {
            label: "onStartupFinished",
            description: localize(12731, null),
            body: "onStartupFinished"
          }, {
            label: "onTaskType",
            description: localize(12732, null),
            body: "onTaskType:${1:taskType}"
          }, {
            label: "onFileSystem",
            description: localize(12733, null),
            body: "onFileSystem:${1:scheme}"
          }, {
            label: "onEditSession",
            description: localize(12734, null),
            body: "onEditSession:${1:scheme}"
          }, {
            label: "onSearch",
            description: localize(12735, null),
            body: "onSearch:${7:scheme}"
          }, {
            label: "onView",
            body: "onView:${5:viewId}",
            description: localize(12736, null)
          }, {
            label: "onUri",
            body: "onUri",
            description: localize(12737, null)
          }, {
            label: "onOpenExternalUri",
            body: "onOpenExternalUri",
            description: localize(12738, null)
          }, {
            label: "onCustomEditor",
            body: "onCustomEditor:${9:viewType}",
            description: localize(12739, null)
          }, {
            label: "onNotebook",
            body: "onNotebook:${1:type}",
            description: localize(12740, null)
          }, {
            label: "onAuthenticationRequest",
            body: "onAuthenticationRequest:${11:authenticationProviderId}",
            description: localize(12741, null)
          }, {
            label: "onRenderer",
            description: localize(12742, null),
            body: "onRenderer:${11:rendererId}"
          }, {
            label: "onTerminalProfile",
            body: "onTerminalProfile:${1:terminalId}",
            description: localize(12743, null)
          }, {
            label: "onTerminalQuickFixRequest",
            body: "onTerminalQuickFixRequest:${1:quickFixId}",
            description: localize(12744, null)
          }, {
            label: "onWalkthrough",
            body: "onWalkthrough:${1:walkthroughID}",
            description: localize(12745, null)
          }, {
            label: "onChatParticipant",
            body: "onChatParticipant:${1:participantId}",
            description: localize(12746, null)
          }, {
            label: "onLanguageModelTool",
            body: "onLanguageModelTool:${1:toolId}",
            description: localize(12747, null)
          }, {
            label: "onTerminalCompletionsRequested",
            body: "onTerminalCompletionsRequested",
            description: localize(12748, null)
          }, {
            label: "onMcpCollection",
            description: localize(12749, null),
            body: "onMcpCollection:${2:collectionId}"
          }, {
            label: "*",
            description: localize(12750, null),
            body: "*"
          }]
        }
      },
      badges: {
        type: "array",
        description: localize(12751, null),
        items: {
          type: "object",
          required: ["url", "href", "description"],
          properties: {
            url: {
              type: "string",
              description: localize(12752, null)
            },
            href: {
              type: "string",
              description: localize(12753, null)
            },
            description: {
              type: "string",
              description: localize(12754, null)
            }
          }
        }
      },
      markdown: {
        type: "string",
        description: localize(12755, null),
        enum: ["github", "standard"],
        default: "github"
      },
      qna: {
        default: "marketplace",
        description: localize(12756, null),
        anyOf: [{
          type: ["string", "boolean"],
          enum: ["marketplace", !1]
        }, {
          type: "string"
        }]
      },
      extensionDependencies: {
        description: localize(12757, null),
        type: "array",
        uniqueItems: !0,
        items: {
          type: "string",
          pattern: EXTENSION_IDENTIFIER_PATTERN
        }
      },
      extensionPack: {
        description: localize(12758, null),
        type: "array",
        uniqueItems: !0,
        items: {
          type: "string",
          pattern: EXTENSION_IDENTIFIER_PATTERN
        }
      },
      extensionKind: {
        description: localize(12759, null),
        type: "array",
        items: extensionKindSchema,
        default: ["workspace"],
        defaultSnippets: [{
          body: ["ui"],
          description: localize(12760, null)
        }, {
          body: ["workspace"],
          description: localize(12761, null)
        }, {
          body: ["ui", "workspace"],
          description: localize(12762, null)
        }, {
          body: ["workspace", "ui"],
          description: localize(12763, null)
        }, {
          body: [],
          description: localize(12764, null)
        }]
      },
      capabilities: {
        description: localize(12765, null),
        type: "object",
        properties: {
          virtualWorkspaces: {
            description: localize(12766, null),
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
                markdownDescription: localize(12767, null),
                type: ["string", "boolean"],
                enum: ["limited", !0, !1],
                enumDescriptions: [localize(12768, null), localize(12769, null), localize(12770, null)]
              },
              description: {
                type: "string",
                markdownDescription: localize(12771, null)
              }
            }
          },
          untrustedWorkspaces: {
            description: localize(12772, null),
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
                markdownDescription: localize(12773, null),
                type: ["string", "boolean"],
                enum: ["limited", !0, !1],
                enumDescriptions: [localize(12774, null), localize(12775, null), localize(12776, null)]
              },
              restrictedConfigurations: {
                description: localize(12777, null),
                type: "array",
                items: {
                  type: "string"
                }
              },
              description: {
                type: "string",
                markdownDescription: localize(12778, null)
              }
            }
          }
        }
      },
      sponsor: {
        description: localize(12779, null),
        type: "object",
        defaultSnippets: [{
          body: {
            url: "${1:https:}"
          }
        }],
        properties: {
          url: {
            description: localize(12780, null),
            type: "string"
          }
        }
      },
      scripts: {
        type: "object",
        properties: {
          "vscode:prepublish": {
            description: localize(12781, null),
            type: "string"
          },
          "vscode:uninstall": {
            description: localize(12782, null),
            type: "string"
          }
        }
      },
      icon: {
        type: "string",
        description: localize(12783, null)
      },
      l10n: {
        type: "string",
        description: localize(12784, null)
      },
      pricing: {
        type: "string",
        markdownDescription: localize(12785, null),
        enum: ["Free", "Trial"],
        default: "Free"
      }
    }
  },
  ExtensionsRegistryImpl = class {
    constructor() {
      this._extensionPoints = new Map();
    }
    disposeGlassExtensionPointScope(e) {
      for (const a of this._extensionPoints.values()) a.disposeGlassExtensionPointScope(e);
    }
    registerExtensionPoint(e) {
      if (this._extensionPoints.has(e.extensionPoint)) throw new Error("Duplicate extension point: " + e.extensionPoint);
      const a = new ExtensionPoint(e.extensionPoint, e.defaultExtensionKind, e.canHandleResolver);
      return this._extensionPoints.set(e.extensionPoint, a), e.activationEventsGenerator && ImplicitActivationEvents.register(e.extensionPoint, e.activationEventsGenerator), schema.properties.contributes.properties[e.extensionPoint] = e.jsonSchema, schemaRegistry.registerSchema(schemaId, schema), a;
    }
    getExtensionPoints() {
      return Array.from(this._extensionPoints.values());
    }
  },
  PRExtensions = {
    ExtensionsRegistry: "ExtensionsRegistry"
  };