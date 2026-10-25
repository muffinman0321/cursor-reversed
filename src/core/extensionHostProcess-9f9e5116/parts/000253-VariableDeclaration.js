const $Te = {
        createTestController(f, y, b) {
          return Rc.createTestController(P, f, y, b);
        },
        createTestObserver() {
          return Q(P, "testObserver"), Rc.createTestObserver();
        },
        runTests(f) {
          return Q(P, "testObserver"), Rc.runTests(f);
        },
        registerTestFollowupProvider(f) {
          return Q(P, "testObserver"), Rc.registerTestFollowupProvider(f);
        },
        get onDidChangeTestResults() {
          return Q(P, "testObserver"), Ae(Rc.onResultsChanged);
        },
        get testResults() {
          return Q(P, "testObserver"), Rc.results;
        }
      },
      $v = n.remote.isRemote ? yd.Workspace : yd.UI,
      zTe = {
        getExtension(f, y) {
          rt(P, "extensionsAny") || (y = !1);
          const b = Nl.getExtensionOverrides?.[P.identifier.value]?.[f];
          b !== void 0 && (f = b);
          const ye = hr.mine.getExtensionDescription(f);
          if (ye) return new IT(o, P.identifier, ye, $v, !1);
          if (y) {
            const Qe = hr.all.getExtensionDescription(f);
            if (Qe) return new IT(o, P.identifier, Qe, $v, !0);
          }
        },
        get all() {
          P.identifier.value;
          const f = [];
          for (const y of hr.mine.getAllExtensionDescriptions()) f.push(new IT(o, P.identifier, y, $v, !1));
          return f;
        },
        get allAcrossExtensionHosts() {
          Q(P, "extensionsAny");
          const f = new Jc(hr.mine.getAllExtensionDescriptions().map(b => b.identifier)),
            y = [];
          for (const b of hr.all.getAllExtensionDescriptions()) {
            const ye = !f.has(b.identifier);
            y.push(new IT(o, P.identifier, b, $v, ye));
          }
          return y;
        },
        get onDidChange() {
          return rt(P, "extensionsAny") ? Ae(De.any(hr.mine.onDidChange, hr.all.onDidChange)) : Ae(hr.mine.onDidChange);
        }
      },
      YTe = {
        createDiagnosticCollection(f) {
          return zn.createDiagnosticCollection(P.identifier, f);
        },
        get onDidChangeDiagnostics() {
          return Ae(zn.onDidChangeDiagnostics);
        },
        getDiagnostics: f => zn.getDiagnostics(f),
        getLanguages() {
          return ta.getLanguages();
        },
        setTextDocumentLanguage(f, y) {
          return ta.changeLanguage(f.uri, y);
        },
        match(f, y) {
          const b = iP.from(f);
          let ye;
          return g$(b) && (ye = X.notebookDocuments.find(Qe => Qe.apiNotebook.getCells().find(Qn => Qn.document === y))?.apiNotebook), T$(b, y.uri, y.languageId, !0, ye?.uri, ye?.notebookType);
        },
        registerCodeActionsProvider(f, y, b) {
          return Ve.registerCodeActionProvider(P, An(f), y, b);
        },
        registerDocumentPasteEditProvider(f, y, b) {
          return Ve.registerDocumentPasteEditProvider(P, An(f), y, b);
        },
        registerCodeLensProvider(f, y) {
          return Ve.registerCodeLensProvider(P, An(f), y);
        },
        registerDefinitionProvider(f, y) {
          return Ve.registerDefinitionProvider(P, An(f), y);
        },
        registerDeclarationProvider(f, y) {
          return Ve.registerDeclarationProvider(P, An(f), y);
        },
        registerImplementationProvider(f, y) {
          return Ve.registerImplementationProvider(P, An(f), y);
        },
        registerTypeDefinitionProvider(f, y) {
          return Ve.registerTypeDefinitionProvider(P, An(f), y);
        },
        registerHoverProvider(f, y) {
          return Ve.registerHoverProvider(P, An(f), y, P.identifier);
        },
        registerEvaluatableExpressionProvider(f, y) {
          return Ve.registerEvaluatableExpressionProvider(P, An(f), y, P.identifier);
        },
        registerInlineValuesProvider(f, y) {
          return Ve.registerInlineValuesProvider(P, An(f), y, P.identifier);
        },
        registerDocumentHighlightProvider(f, y) {
          return Ve.registerDocumentHighlightProvider(P, An(f), y);
        },
        registerMultiDocumentHighlightProvider(f, y) {
          return Ve.registerMultiDocumentHighlightProvider(P, An(f), y);
        },
        registerLinkedEditingRangeProvider(f, y) {
          return Ve.registerLinkedEditingRangeProvider(P, An(f), y);
        },
        registerReferenceProvider(f, y) {
          return Ve.registerReferenceProvider(P, An(f), y);
        },
        registerRenameProvider(f, y) {
          return Ve.registerRenameProvider(P, An(f), y);
        },
        registerNewSymbolNamesProvider(f, y) {
          return Q(P, "newSymbolNamesProvider"), Ve.registerNewSymbolNamesProvider(P, An(f), y);
        },
        registerDocumentSymbolProvider(f, y, b) {
          return Ve.registerDocumentSymbolProvider(P, An(f), y, b);
        },
        registerWorkspaceSymbolProvider(f) {
          return Ve.registerWorkspaceSymbolProvider(P, f);
        },
        registerDocumentFormattingEditProvider(f, y) {
          return Ve.registerDocumentFormattingEditProvider(P, An(f), y);
        },
        registerDocumentRangeFormattingEditProvider(f, y) {
          return Ve.registerDocumentRangeFormattingEditProvider(P, An(f), y);
        },
        registerOnTypeFormattingEditProvider(f, y, b, ...ye) {
          return Ve.registerOnTypeFormattingEditProvider(P, An(f), y, [b].concat(ye));
        },
        registerDocumentSemanticTokensProvider(f, y, b) {
          return Ve.registerDocumentSemanticTokensProvider(P, An(f), y, b);
        },
        registerDocumentRangeSemanticTokensProvider(f, y, b) {
          return Ve.registerDocumentRangeSemanticTokensProvider(P, An(f), y, b);
        },
        registerSignatureHelpProvider(f, y, b, ...ye) {
          return typeof b == "object" ? Ve.registerSignatureHelpProvider(P, An(f), y, b) : Ve.registerSignatureHelpProvider(P, An(f), y, typeof b > "u" ? [] : [b, ...ye]);
        },
        registerCompletionItemProvider(f, y, ...b) {
          return Ve.registerCompletionItemProvider(P, An(f), y, b);
        },
        registerInlineCompletionItemProvider(f, y, b) {
          return y.handleDidShowCompletionItem && Q(P, "inlineCompletionsAdditions"), y.handleDidPartiallyAcceptCompletionItem && Q(P, "inlineCompletionsAdditions"), b && Q(P, "inlineCompletionsAdditions"), Ve.registerInlineCompletionsProvider(P, An(f), y, b);
        },
        registerInlineEditProvider(f, y) {
          return Q(P, "inlineEdit"), Ve.registerInlineEditProvider(P, An(f), y);
        },
        registerDocumentLinkProvider(f, y) {
          return Ve.registerDocumentLinkProvider(P, An(f), y);
        },
        registerColorProvider(f, y) {
          return Ve.registerColorProvider(P, An(f), y);
        },
        registerFoldingRangeProvider(f, y) {
          return Ve.registerFoldingRangeProvider(P, An(f), y);
        },
        registerSelectionRangeProvider(f, y) {
          return Ve.registerSelectionRangeProvider(P, f, y);
        },
        registerCallHierarchyProvider(f, y) {
          return Ve.registerCallHierarchyProvider(P, f, y);
        },
        registerTypeHierarchyProvider(f, y) {
          return Ve.registerTypeHierarchyProvider(P, f, y);
        },
        setLanguageConfiguration: (f, y) => Ve.setLanguageConfiguration(P, f, y),
        getTokenInformationAtPosition(f, y) {
          return Q(P, "tokenInformation"), ta.tokenAtPosition(f, y);
        },
        registerInlayHintsProvider(f, y) {
          return Ve.registerInlayHintsProvider(P, f, y);
        },
        createLanguageStatusItem(f, y) {
          return ta.createLanguageStatusItem(P, f, y);
        },
        registerDocumentDropEditProvider(f, y, b) {
          return Ve.registerDocumentOnDropEditProvider(P, f, y, b);
        }
      },
      jTe = {
        get activeTextEditor() {
          return RG(P, "window.activeTextEditor"), we.getActiveTextEditor();
        },
        get visibleTextEditors() {
          return RG(P, "window.visibleTextEditors"), we.getVisibleTextEditors();
        },
        get activeTerminal() {
          return Se.activeTerminal;
        },
        get terminals() {
          return Se.terminals;
        },
        async showTextDocument(f, y, b) {
          Jo(P, "window.showTextDocument"), A.isUri(f) && f.scheme === ue.vscodeRemote && !f.authority && E.report("workspace.showTextDocument", P, "A URI of 'vscode-remote' scheme requires an authority.");
          const ye = await (A.isUri(f) ? Promise.resolve(Y2.openTextDocument(f)) : Promise.resolve(f));
          return we.showTextDocument(ye, y, b);
        },
        createTextEditorDecorationType(f) {
          return we.createTextEditorDecorationType(P, f);
        },
        onDidChangeActiveTextEditor(f, y, b) {
          return Ae(we.onDidChangeActiveTextEditor)(f, y, b);
        },
        onDidChangeVisibleTextEditors(f, y, b) {
          return Ae(we.onDidChangeVisibleTextEditors)(f, y, b);
        },
        onDidChangeTextEditorSelection(f, y, b) {
          return Ae(we.onDidChangeTextEditorSelection)(f, y, b);
        },
        onDidChangeTextEditorOptions(f, y, b) {
          return Ae(we.onDidChangeTextEditorOptions)(f, y, b);
        },
        onDidChangeTextEditorVisibleRanges(f, y, b) {
          return Ae(we.onDidChangeTextEditorVisibleRanges)(f, y, b);
        },
        onDidChangeTextEditorViewColumn(f, y, b) {
          return Ae(we.onDidChangeTextEditorViewColumn)(f, y, b);
        },
        onDidChangeTextEditorDiffInformation(f, y, b) {
          return Q(P, "textEditorDiffInformation"), Ae(we.onDidChangeTextEditorDiffInformation)(f, y, b);
        },
        onDidCloseTerminal(f, y, b) {
          return Ae(Se.onDidCloseTerminal)(f, y, b);
        },
        onDidOpenTerminal(f, y, b) {
          return Ae(Se.onDidOpenTerminal)(f, y, b);
        },
        onDidChangeActiveTerminal(f, y, b) {
          return Ae(Se.onDidChangeActiveTerminal)(f, y, b);
        },
        onDidChangeTerminalDimensions(f, y, b) {
          return Q(P, "terminalDimensions"), Ae(Se.onDidChangeTerminalDimensions)(f, y, b);
        },
        onDidChangeTerminalState(f, y, b) {
          return Ae(Se.onDidChangeTerminalState)(f, y, b);
        },
        onDidWriteTerminalData(f, y, b) {
          return Q(P, "terminalDataWriteEvent"), Ae(Se.onDidWriteTerminalData)(f, y, b);
        },
        onDidExecuteTerminalCommand(f, y, b) {
          return Q(P, "terminalExecuteCommandEvent"), Ae(Se.onDidExecuteTerminalCommand)(f, y, b);
        },
        onDidChangeTerminalShellIntegration(f, y, b) {
          return Ae(me.onDidChangeTerminalShellIntegration)(f, y, b);
        },
        onDidStartTerminalShellExecution(f, y, b) {
          return Ae(me.onDidStartTerminalShellExecution)(f, y, b);
        },
        onDidEndTerminalShellExecution(f, y, b) {
          return Ae(me.onDidEndTerminalShellExecution)(f, y, b);
        },
        get state() {
          return S.getState();
        },
        onDidChangeWindowState(f, y, b) {
          return Ae(S.onDidChangeWindowState)(f, y, b);
        },
        showInformationMessage(f, ...y) {
          return lA.showMessage(P, na.Info, f, y[0], y.slice(1));
        },
        showWarningMessage(f, ...y) {
          return lA.showMessage(P, na.Warning, f, y[0], y.slice(1));
        },
        showErrorMessage(f, ...y) {
          return lA.showMessage(P, na.Error, f, y[0], y.slice(1));
        },
        showQuickPick(f, y, b) {
          return Je.showQuickPick(P, f, y, b);
        },
        showWorkspaceFolderPick(f) {
          return Je.showWorkspaceFolderPick(f);
        },
        showInputBox(f, y) {
          return Je.showInput(f, y);
        },
        showOpenDialog(f) {
          return K2.showOpenDialog(f);
        },
        showSaveDialog(f) {
          return K2.showSaveDialog(f);
        },
        createStatusBarItem(f, y, b) {
          let ye, Qe, Qn;
          return typeof f == "string" ? (ye = f, Qe = y, Qn = b) : (Qe = f, Qn = y), W2.createStatusBarEntry(P, ye, Qe, Qn);
        },
        setStatusBarMessage(f, y) {
          return W2.setStatusBarMessage(f, y);
        },
        withScmProgress(f) {
          return E.report("window.withScmProgress", P, "Use 'withProgress' instead."), mi.withProgress(P, {
            location: gd.SourceControl
          }, (y, b) => f({
            report(ye) {}
          }));
        },
        withProgress(f, y) {
          return mi.withProgress(P, f, y);
        },
        createOutputChannel(f, y) {
          return ce.createOutputChannel(f, y, P);
        },
        createWebviewPanel(f, y, b, ye) {
          return iA.createWebviewPanel(P, f, y, b, ye);
        },
        createWebviewTextEditorInset(f, y, b, ye) {
          return Q(P, "editorInsets"), Jn.createWebviewEditorInset(f, y, b, ye, P);
        },
        createTerminal(f, y, b) {
          return typeof f == "object" ? "pty" in f ? ((f.convertEol !== void 0 || f.pty.onDidWriteBuffer !== void 0) && Q(P, "cursorPseudoterminal"), Se.createExtensionTerminal(f)) : Se.createTerminalFromOptions(f) : Se.createTerminal(f, y, b);
        },
        registerTerminalLinkProvider(f) {
          return Se.registerLinkProvider(f);
        },
        registerTerminalProfileProvider(f, y) {
          return Se.registerProfileProvider(P, f, y);
        },
        registerTerminalCompletionProvider(f, ...y) {
          return Q(P, "terminalCompletionProvider"), Se.registerTerminalCompletionProvider(P, f, ...y);
        },
        registerTerminalQuickFixProvider(f, y) {
          return Q(P, "terminalQuickFixProvider"), Se.registerTerminalQuickFixProvider(f, P.identifier.value, y);
        },
        registerTreeDataProvider(f, y) {
          return Ca.registerTreeDataProvider(f, y, P);
        },
        createTreeView(f, y) {
          return Ca.createTreeView(f, y, P);
        },
        registerWebviewPanelSerializer: (f, y) => iA.registerWebviewPanelSerializer(P, f, y),
        registerCustomEditorProvider: (f, y, b = {}) => ITe.registerCustomEditorProvider(P, f, y, b),
        registerFileDecorationProvider(f) {
          return W.registerFileDecorationProvider(f, P);
        },
        registerUriHandler(f) {
          return Ce.registerUriHandler(P, f);
        },
        createQuickPick() {
          return Je.createQuickPick(P);
        },
        createInputBox() {
          return Je.createInputBox(P);
        },
        get activeColorTheme() {
          return lp.activeColorTheme;
        },
        onDidChangeActiveColorTheme(f, y, b) {
          return Ae(lp.onDidChangeActiveColorTheme)(f, y, b);
        },
        registerWebviewViewProvider(f, y, b) {
          return ATe.registerWebviewViewProvider(P, f, y, b?.webviewOptions);
        },
        get activeNotebookEditor() {
          return ft ? X.activeNotebookEditor : void 0;
        },
        onDidChangeActiveNotebookEditor(f, y, b) {
          return Ae(ft ? X.onDidChangeActiveNotebookEditor : De.None)(f, y, b);
        },
        get visibleNotebookEditors() {
          return ft ? X.visibleNotebookEditors : [];
        },
        get onDidChangeVisibleNotebookEditors() {
          return Ae(ft ? X.onDidChangeVisibleNotebookEditors : De.None);
        },
        onDidChangeNotebookEditorSelection(f, y, b) {
          return Ae(ft ? V.onDidChangeNotebookEditorSelection : De.None)(f, y, b);
        },
        onDidChangeNotebookEditorVisibleRanges(f, y, b) {
          return Ae(ft ? V.onDidChangeNotebookEditorVisibleRanges : De.None)(f, y, b);
        },
        showNotebookDocument(f, y) {
          return ft ? X.showNotebookDocument(f, y) : Promise.reject(j1());
        },
        registerExternalUriOpener(f, y, b) {
          return Q(P, "externalUriOpener"), NTe.registerExternalUriOpener(P.identifier, f, y, b);
        },
        registerProfileContentHandler(f, y) {
          return Q(P, "profileContentHandlers"), MTe.registerProfileContentHandler(P, f, y);
        },
        registerQuickDiffProvider(f, y, b, ye) {
          return Q(P, "quickDiffProvider"), Da.registerQuickDiffProvider(An(f), y, b, ye);
        },
        get tabGroups() {
          return I.tabGroups;
        },
        registerShareProvider(f, y) {
          return Q(P, "shareProvider"), ra.registerShareProvider(An(f), y);
        },
        get nativeHandle() {
          return Q(P, "nativeWindowHandle"), S.nativeHandle;
        },
        createChatStatusItem: f => (Q(P, "chatStatusItem"), $5e(f))
      },
      Y2 = {
        get rootPath() {
          return E.report("workspace.rootPath", P, "Please use 'workspace.workspaceFolders' instead. More details: https://aka.ms/vscode-eliminating-rootpath"), i.getPath();
        },
        set rootPath(f) {
          throw new Ml("rootPath");
        },
        getWorkspaceFolder(f) {
          return i.getWorkspaceFolder(f);
        },
        get workspaceFolders() {
          return i.getWorkspaceFolders();
        },
        get name() {
          return i.name;
        },
        set name(f) {
          throw new Ml("name");
        },
        get workspaceFile() {
          return i.workspaceFile;
        },
        set workspaceFile(f) {
          throw new Ml("workspaceFile");
        },
        updateWorkspaceFolders: (f, y, ...b) => i.updateWorkspaceFolders(P, f, y || 0, ...b),
        onDidChangeWorkspaceFolders: function (f, y, b) {
          return Ae(i.onDidChangeWorkspace)(f, y, b);
        },
        asRelativePath: (f, y) => i.getRelativePath(f, y),
        findFiles: (f, y, b, ye) => i.findFiles(f, y, b, P.identifier, ye),
        findFiles2: (f, y, b) => (Q(P, "findFiles2"), i.findFiles2(f, y, P.identifier, b)),
        findTextInFiles: (f, y, b, ye) => {
          Q(P, "findTextInFiles");
          let Qe, Qn;
          return typeof y == "object" ? (Qe = y, Qn = b) : (Qe = {}, Qn = y, ye = b), i.findTextInFiles(f, Qe || {}, Qn, P.identifier, ye);
        },
        findTextInFiles2: (f, y, b) => (Q(P, "findTextInFiles2"), Q(P, "textSearchProvider2"), i.findTextInFiles2(f, y, P.identifier, b)),
        save: f => i.save(f),
        saveAs: f => i.saveAs(f),
        saveAll: f => i.saveAll(f),
        applyEdit(f, y) {
          return DTe.applyWorkspaceEdit(f, P, y);
        },
        createFileSystemWatcher: (f, y, b, ye) => {
          const Qe = {
            ignoreCreateEvents: !!y,
            ignoreChangeEvents: !!b,
            ignoreDeleteEvents: !!ye
          };
          return ci.createFileSystemWatcher(i, Sc, P, f, Qe);
        },
        get textDocuments() {
          return RG(P, "workspace.textDocuments"), O.getAllDocumentData().map(f => f.document);
        },
        set textDocuments(f) {
          throw new Ml("textDocuments");
        },
        openTextDocument(f, y) {
          let b;
          if (y = y ?? f, typeof f == "string") b = Promise.resolve(A.file(f));else if (A.isUri(f)) b = Promise.resolve(f);else if (!y || typeof y == "object") b = O.createDocumentData(y);else throw new Error("illegal argument - uriOrFileNameOrOptions");
          return b.then(ye => (v.trace(`openTextDocument from ${P.identifier}`), Jo(P, "workspace.openTextDocument", {
            uriScheme: ye.scheme
          }), ye.scheme === ue.vscodeRemote && !ye.authority && E.report("workspace.openTextDocument", P, "A URI of 'vscode-remote' scheme requires an authority."), O.ensureDocumentData(ye, y).then(Qe => Qe.document)));
        },
        onDidOpenTextDocument: (f, y, b) => (Jo(P, "workspace.onDidOpenTextDocument"), Ae(O.onDidAddDocument)(f, y, b)),
        onDidCloseTextDocument: (f, y, b) => (Jo(P, "workspace.onDidCloseTextDocument"), Ae(O.onDidRemoveDocument)(f, y, b)),
        onDidChangeTextDocument: (f, y, b) => (Jo(P, "workspace.onDidChangeTextDocument"), Ae(O.onDidChangeDocument)(f, y, b)),
        onDidSaveTextDocument: (f, y, b) => (Jo(P, "workspace.onDidSaveTextDocument"), Ae(O.onDidSaveDocument)(f, y, b)),
        onWillSaveTextDocument: (f, y, b) => (Jo(P, "workspace.onWillSaveTextDocument"), Ae(x.getOnWillSaveTextDocumentEvent(P))(f, y, b)),
        get notebookDocuments() {
          return ft ? X.notebookDocuments.map(f => f.apiNotebook) : [];
        },
        async openNotebookDocument(f, y) {
          if (!ft) throw j1();
          let b;
          if (A.isUri(f)) b = f, await X.openNotebookDocument(f);else if (typeof f == "string") b = A.revive(await X.createNotebookDocument({
            viewType: f,
            content: y
          }));else throw new Error("Invalid arguments");
          return X.getNotebookDocument(b).apiNotebook;
        },
        onDidSaveNotebookDocument(f, y, b) {
          return Ae(ft ? Re.onDidSaveNotebookDocument : De.None)(f, y, b);
        },
        onDidChangeNotebookDocument(f, y, b) {
          return Ae(ft ? Re.onDidChangeNotebookDocument : De.None)(f, y, b);
        },
        onWillSaveNotebookDocument(f, y, b) {
          return Ae(ft ? Ue.getOnWillSaveNotebookDocumentEvent(P) : De.None)(f, y, b);
        },
        get onDidOpenNotebookDocument() {
          return Ae(ft ? X.onDidOpenNotebookDocument : De.None);
        },
        get onDidCloseNotebookDocument() {
          return Ae(ft ? X.onDidCloseNotebookDocument : De.None);
        },
        registerNotebookSerializer(f, y, b, ye) {
          return X.registerNotebookSerializer(P, f, y, b, rt(P, "notebookLiveShare") ? ye : void 0);
        },
        onDidChangeConfiguration: (f, y, b) => Ae(Sc.onDidChangeConfiguration)(f, y, b),
        getConfiguration(f, y) {
          return y = arguments.length === 1 ? void 0 : y, Sc.getConfiguration(f, y, P);
        },
        registerTextDocumentContentProvider(f, y) {
          return Jo(P, "workspace.registerTextDocumentContentProvider", {
            scheme: f
          }), G.registerTextDocumentContentProvider(f, y);
        },
        registerTaskProvider: (f, y) => (E.report("window.registerTaskProvider", P, "Use the corresponding function on the 'tasks' namespace instead"), ie.registerTaskProvider(P, f, y)),
        registerFileSystemProvider(f, y, b) {
          return IB(We.registerFileSystemProvider(P, f, y, b), s.addFileSystemProvider(f, y, b));
        },
        get fs() {
          return s.value;
        },
        registerFileSearchProvider: (f, y) => (Q(P, "fileSearchProvider"), j.registerFileSearchProviderOld(f, y)),
        registerTextSearchProvider: (f, y) => (Q(P, "textSearchProvider"), j.registerTextSearchProviderOld(f, y)),
        registerAITextSearchProvider: (f, y) => (Q(P, "aiTextSearchProvider"), Q(P, "textSearchProvider2"), j.registerAITextSearchProvider(f, y)),
        registerFileSearchProvider2: (f, y) => (Q(P, "fileSearchProvider2"), j.registerFileSearchProvider(f, y)),
        registerTextSearchProvider2: (f, y) => (Q(P, "textSearchProvider2"), j.registerTextSearchProvider(f, y)),
        registerRemoteAuthorityResolver: (f, y) => (Q(P, "resolvers"), o.registerRemoteAuthorityResolver(f, y)),
        registerResourceLabelFormatter: f => (Q(P, "resolvers"), qv.$registerResourceLabelFormatter(f)),
        getRemoteExecServer: f => (Q(P, "resolvers"), o.getRemoteExecServer(f)),
        onDidCreateFiles: (f, y, b) => Ae(ci.onDidCreateFile)(f, y, b),
        onDidDeleteFiles: (f, y, b) => Ae(ci.onDidDeleteFile)(f, y, b),
        onDidRenameFiles: (f, y, b) => Ae(ci.onDidRenameFile)(f, y, b),
        onWillCreateFiles: (f, y, b) => Ae(ci.getOnWillCreateFileEvent(P))(f, y, b),
        onWillDeleteFiles: (f, y, b) => Ae(ci.getOnWillDeleteFileEvent(P))(f, y, b),
        onWillRenameFiles: (f, y, b) => Ae(ci.getOnWillRenameFileEvent(P))(f, y, b),
        openTunnel: f => (Q(P, "tunnels"), R.openTunnel(P, f).then(y => {
          if (!y) throw new Error("cannot open tunnel");
          return y;
        })),
        get tunnels() {
          return Q(P, "tunnels"), R.getTunnels();
        },
        onDidChangeTunnels: (f, y, b) => (Q(P, "tunnels"), Ae(R.onDidChangeTunnels)(f, y, b)),
        registerPortAttributesProvider: (f, y) => (Q(P, "portsAttributes"), R.registerPortsAttributesProvider(f, y)),
        registerTunnelProvider: (f, y) => (Q(P, "tunnelFactory"), R.registerTunnelProvider(f, y)),
        registerTimelineProvider: (f, y) => (Q(P, "timeline"), CTe.registerTimelineProvider(f, y, P.identifier, re.converter)),
        get isTrusted() {
          return i.trusted;
        },
        requestWorkspaceTrust: f => (Q(P, "workspaceTrust"), i.requestWorkspaceTrust(f)),
        onDidGrantWorkspaceTrust: (f, y, b) => Ae(i.onDidGrantWorkspaceTrust)(f, y, b),
        registerEditSessionIdentityProvider: (f, y) => (Q(P, "editSessionIdentityProvider"), i.registerEditSessionIdentityProvider(f, y)),
        onWillCreateEditSessionIdentity: (f, y, b) => (Q(P, "editSessionIdentityProvider"), Ae(i.getOnWillCreateEditSessionIdentityEvent(P))(f, y, b)),
        registerControlProvider: (f, y) => (Q(P, "control"), i.registerControlProvider(f, y)),
        registerCanonicalUriProvider: (f, y) => (Q(P, "canonicalUriProvider"), i.registerCanonicalUriProvider(f, y)),
        getCanonicalUri: (f, y, b) => (Q(P, "canonicalUriProvider"), i.provideCanonicalUri(f, y, b)),
        decode(f, y) {
          return i.decode(f, y);
        },
        encode(f, y) {
          return i.encode(f, y);
        }
      },
      XTe = {
        get inputBox() {
          return E.report("scm.inputBox", P, "Use 'SourceControl.inputBox' instead"), kn.getLastInputBox(P);
        },
        createSourceControl(f, y, b) {
          return kn.createSourceControl(P, f, y, b);
        },
        registerGitContextProvider(f) {
          return Q(P, "cursor"), kn.registerGitContextProvider(f);
        },
        registerGitIgnoreProvider(f) {
          return Q(P, "cursor"), kn.registerGitIgnoreProvider(f);
        },
        gitStatusWasRun(f) {
          return Q(P, "cursorNoDeps"), kn.gitStatusWasRun(f);
        },
        gitPushWasRun(f) {
          return Q(P, "cursorNoDeps"), kn.gitPushWasRun(f);
        },
        gitCommitWasRun(f) {
          return Q(P, "cursorNoDeps"), kn.gitCommitWasRun(f);
        },
        gitHeadChanged(f) {
          return Q(P, "cursorNoDeps"), kn.gitHeadChanged(f);
        }
      },
      JTe = {
        createCommentController(f, y) {
          return Fv.createCommentController(P, f, y);
        }
      },
      QTe = {
        get activeDebugSession() {
          return Y.activeDebugSession;
        },
        get activeDebugConsole() {
          return Y.activeDebugConsole;
        },
        get breakpoints() {
          return Y.breakpoints;
        },
        get activeStackItem() {
          return Y.activeStackItem;
        },
        registerDebugVisualizationProvider(f, y) {
          return Q(P, "debugVisualization"), Y.registerDebugVisualizationProvider(P, f, y);
        },
        registerDebugVisualizationTreeProvider(f, y) {
          return Q(P, "debugVisualization"), Y.registerDebugVisualizationTree(P, f, y);
        },
        onDidStartDebugSession(f, y, b) {
          return Ae(Y.onDidStartDebugSession)(f, y, b);
        },
        onDidTerminateDebugSession(f, y, b) {
          return Ae(Y.onDidTerminateDebugSession)(f, y, b);
        },
        onDidChangeActiveDebugSession(f, y, b) {
          return Ae(Y.onDidChangeActiveDebugSession)(f, y, b);
        },
        onDidReceiveDebugSessionCustomEvent(f, y, b) {
          return Ae(Y.onDidReceiveDebugSessionCustomEvent)(f, y, b);
        },
        onDidChangeBreakpoints(f, y, b) {
          return Ae(Y.onDidChangeBreakpoints)(f, y, b);
        },
        onDidChangeActiveStackItem(f, y, b) {
          return Ae(Y.onDidChangeActiveStackItem)(f, y, b);
        },
        registerDebugConfigurationProvider(f, y, b) {
          return Y.registerDebugConfigurationProvider(f, y, b || K9.Initial);
        },
        registerDebugAdapterDescriptorFactory(f, y) {
          return Y.registerDebugAdapterDescriptorFactory(P, f, y);
        },
        registerDebugAdapterTrackerFactory(f, y) {
          return Y.registerDebugAdapterTrackerFactory(f, y);
        },
        startDebugging(f, y, b) {
          return !b || typeof b == "object" && "configuration" in b ? Y.startDebugging(f, y, {
            parentSession: b
          }) : Y.startDebugging(f, y, b || {});
        },
        stopDebugging(f) {
          return Y.stopDebugging(f);
        },
        addBreakpoints(f) {
          return Y.addBreakpoints(f);
        },
        removeBreakpoints(f) {
          return Y.removeBreakpoints(f);
        },
        asDebugSourceUri(f, y) {
          return Y.asDebugSourceUri(f, y);
        }
      },
      ZTe = {
        registerTaskProvider: (f, y) => ie.registerTaskProvider(P, f, y),
        fetchTasks: f => ie.fetchTasks(f),
        executeTask: f => ie.executeTask(P, f),
        get taskExecutions() {
          return ie.taskExecutions;
        },
        onDidStartTask: (f, y, b) => Ae(ie.onDidStartTask)(f, y, b),
        onDidEndTask: (f, y, b) => Ae(ie.onDidEndTask)(f, y, b),
        onDidStartTaskProcess: (f, y, b) => Ae(ie.onDidStartTaskProcess)(f, y, b),
        onDidEndTaskProcess: (f, y, b) => Ae(ie.onDidEndTaskProcess)(f, y, b),
        onDidStartTaskProblemMatchers: (f, y, b) => (Q(P, "taskProblemMatcherStatus"), Ae(ie.onDidStartTaskProblemMatchers)(f, y, b)),
        onDidEndTaskProblemMatchers: (f, y, b) => (Q(P, "taskProblemMatcherStatus"), Ae(ie.onDidEndTaskProblemMatchers)(f, y, b))
      },
      ege = ft ? {
        createNotebookController(f, y, b, ye, Qe) {
          return oe.createNotebookController(P, f, y, b, ye, rt(P, "notebookMessaging") ? Qe : void 0);
        },
        registerNotebookCellStatusBarItemProvider: (f, y) => X.registerNotebookCellStatusBarItemProvider(P, f, y),
        createRendererMessaging(f) {
          return Ee.createRendererMessaging(P, f);
        },
        createNotebookControllerDetectionTask(f) {
          return Q(P, "notebookKernelSource"), oe.createNotebookControllerDetectionTask(P, f);
        },
        registerKernelSourceActionProvider(f, y) {
          return Q(P, "notebookKernelSource"), oe.registerKernelSourceActionProvider(P, f, y);
        },
        onDidChangeNotebookCellExecutionState(f, y, b) {
          return Q(P, "notebookCellExecutionState"), Ae(oe.onDidChangeNotebookCellExecutionState)(f, y, b);
        }
      } : {
        createNotebookController(f, y, b, ye, Qe) {
          return v.warn(qT("vscode.notebooks.createNotebookController")), Y5e(P, f, y, b, ye, rt(P, "notebookMessaging") ? Qe : void 0);
        },
        registerNotebookCellStatusBarItemProvider: () => (v.warn(qT("vscode.notebooks.registerNotebookCellStatusBarItemProvider")), M$),
        createRendererMessaging() {
          return v.warn(qT("vscode.notebooks.createRendererMessaging")), j5e();
        },
        createNotebookControllerDetectionTask() {
          return Q(P, "notebookKernelSource"), v.warn(qT("vscode.notebooks.createNotebookControllerDetectionTask")), X5e();
        },
        registerKernelSourceActionProvider() {
          return Q(P, "notebookKernelSource"), v.warn(qT("vscode.notebooks.registerKernelSourceActionProvider")), M$;
        },
        onDidChangeNotebookCellExecutionState(f, y, b) {
          return Q(P, "notebookCellExecutionState"), Ae(De.None)(f, y, b);
        }
      },
      nge = {
        t(...f) {
          if (typeof f[0] == "string") {
            const y = f.shift(),
              b = !f || typeof f[0] != "object" ? f : f[0];
            return he.getMessage(P.identifier.value, {
              message: y,
              args: b
            });
          }
          return he.getMessage(P.identifier.value, f[0]);
        },
        get bundle() {
          return he.getBundle(P.identifier.value);
        },
        get uri() {
          return he.getBundleUri(P.identifier.value);
        }
      },
      age = {
        transferActiveChat(f) {
          return Q(P, "interactive"), Promise.resolve();
        }
      },
      tge = {
        getRelatedInformation(f, y) {
          return Q(P, "aiRelatedInformation"), V2.getRelatedInformation(P, f, y);
        },
        registerRelatedInformationProvider(f, y) {
          return Q(P, "aiRelatedInformation"), V2.registerRelatedInformationProvider(P, f, y);
        },
        registerEmbeddingVectorProvider(f, y) {
          return Q(P, "aiRelatedInformation"), OTe.registerEmbeddingVectorProvider(P, f, y);
        }
      },
      Bt = W5e,
      rge = {
        registerMappedEditsProvider() {
          return Q(P, "mappedEditsProvider"), Bt;
        },
        registerMappedEditsProvider2() {
          return Q(P, "mappedEditsProvider"), Bt;
        },
        createChatParticipant(f, y) {
          return A$(f, y);
        },
        createDynamicChatParticipant(f, y, b) {
          return Q(P, "chatParticipantPrivate"), A$(f, b);
        },
        registerChatParticipantDetectionProvider() {
          return Q(P, "chatParticipantPrivate"), Bt;
        },
        registerRelatedFilesProvider() {
          return Q(P, "chatEditing"), Bt;
        },
        onDidDisposeChatSession: (f, y, b) => (Q(P, "chatParticipantPrivate"), Ae(De.None)(f, y, b)),
        registerChatWorkspaceContextProvider(f, y) {
          return Q(P, "chatContextProvider"), Bt;
        },
        registerChatExplicitContextProvider(f, y) {
          return Q(P, "chatContextProvider"), Bt;
        },
        registerChatResourceContextProvider(f, y, b) {
          return Q(P, "chatContextProvider"), Bt;
        },
        registerChatContextProvider(f, y, b) {
          return Q(P, "chatContextProvider"), Bt;
        },
        registerChatSessionItemProvider(f, y) {
          return Q(P, "chatSessionsProvider"), Bt;
        },
        createChatSessionItemController(f, y) {
          return Q(P, "chatSessionsProvider"), z5e(f, y);
        },
        registerChatSessionContentProvider(f, y, b, ye) {
          return Q(P, "chatSessionsProvider"), Bt;
        }
      },
      sge = {
        selectChatModels: () => Promise.resolve([]),
        onDidChangeChatModels: (f, y, b) => Ae(De.None)(f, y, b),
        registerLanguageModelChatProvider: () => (v.warn("registerLanguageModelChatProvider is not supported in Cursor"), Bt),
        get embeddingModels() {
          return Q(P, "embeddings"), mp.embeddingsModels;
        },
        onDidChangeEmbeddingModels: (f, y, b) => (Q(P, "embeddings"), mp.onDidChange(f, y, b)),
        registerEmbeddingsProvider(f, y) {
          return Q(P, "embeddings"), mp.registerEmbeddingsProvider(P, f, y);
        },
        async computeEmbeddings(f, y, b) {
          return Q(P, "embeddings"), mp.computeEmbeddings(f, y, b);
        },
        registerTool: () => Bt,
        invokeTool: () => Promise.reject(new Error("Language model tools are not available")),
        get tools() {
          return [];
        },
        fileIsIgnored: () => Promise.resolve(!1),
        registerIgnoredFileProvider: () => Bt,
        registerMcpServerDefinitionProvider: () => (v.warn("registerMcpServerDefinitionProvider is not supported in Cursor"), Bt),
        registerMcpConfigurationProvider(f, y) {
          return Q(P, "mcpConfigurationProvider"), B.registerMcpConfigurationProvider(P, f, y);
        }
      },
      oge = {
        registerSpeechProvider(f, y) {
          return Q(P, "speech"), PTe.registerProvider(P.identifier, f, y);
        }
      };