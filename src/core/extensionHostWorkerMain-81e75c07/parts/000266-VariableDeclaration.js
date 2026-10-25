const _r = {
        createTestController(p, k, R) {
          return He.createTestController(f, p, k, R);
        },
        createTestObserver() {
          return checkProposedApiEnabled(f, "testObserver"), He.createTestObserver();
        },
        runTests(p) {
          return checkProposedApiEnabled(f, "testObserver"), He.runTests(p);
        },
        registerTestFollowupProvider(p) {
          return checkProposedApiEnabled(f, "testObserver"), He.registerTestFollowupProvider(p);
        },
        get onDidChangeTestResults() {
          return checkProposedApiEnabled(f, "testObserver"), W(He.onResultsChanged);
        },
        get testResults() {
          return checkProposedApiEnabled(f, "testObserver"), He.results;
        }
      },
      Cn = a.remote.isRemote ? ExtensionKind.Workspace : ExtensionKind.UI,
      Tr = {
        getExtension(p, k) {
          isProposedApiEnabled(f, "extensionsAny") || (k = !1);
          const R = product_default.getExtensionOverrides?.[f.identifier.value]?.[p];
          R !== void 0 && (p = R);
          const q = fe.mine.getExtensionDescription(p);
          if (q) return new Extension(r, f.identifier, q, Cn, !1);
          if (k) {
            const ee = fe.all.getExtensionDescription(p);
            if (ee) return new Extension(r, f.identifier, ee, Cn, !0);
          }
        },
        get all() {
          f.identifier.value;
          const p = [];
          for (const k of fe.mine.getAllExtensionDescriptions()) p.push(new Extension(r, f.identifier, k, Cn, !1));
          return p;
        },
        get allAcrossExtensionHosts() {
          checkProposedApiEnabled(f, "extensionsAny");
          const p = new ExtensionIdentifierSet(fe.mine.getAllExtensionDescriptions().map(R => R.identifier)),
            k = [];
          for (const R of fe.all.getAllExtensionDescriptions()) {
            const q = !p.has(R.identifier);
            k.push(new Extension(r, f.identifier, R, Cn, q));
          }
          return k;
        },
        get onDidChange() {
          return isProposedApiEnabled(f, "extensionsAny") ? W(Event2.any(fe.mine.onDidChange, fe.all.onDidChange)) : W(fe.mine.onDidChange);
        }
      },
      gr = {
        createDiagnosticCollection(p) {
          return ue.createDiagnosticCollection(f.identifier, p);
        },
        get onDidChangeDiagnostics() {
          return W(ue.onDidChangeDiagnostics);
        },
        getDiagnostics: p => ue.getDiagnostics(p),
        getLanguages() {
          return Te.getLanguages();
        },
        setTextDocumentLanguage(p, k) {
          return Te.changeLanguage(p.uri, k);
        },
        match(p, k) {
          const R = LanguageSelector.from(p);
          let q;
          return targetsNotebooks(R) && (q = P.notebookDocuments.find(ee => ee.apiNotebook.getCells().find(ie => ie.document === k))?.apiNotebook), score(R, k.uri, k.languageId, !0, q?.uri, q?.notebookType);
        },
        registerCodeActionsProvider(p, k, R) {
          return j.registerCodeActionProvider(f, se(p), k, R);
        },
        registerDocumentPasteEditProvider(p, k, R) {
          return j.registerDocumentPasteEditProvider(f, se(p), k, R);
        },
        registerCodeLensProvider(p, k) {
          return j.registerCodeLensProvider(f, se(p), k);
        },
        registerDefinitionProvider(p, k) {
          return j.registerDefinitionProvider(f, se(p), k);
        },
        registerDeclarationProvider(p, k) {
          return j.registerDeclarationProvider(f, se(p), k);
        },
        registerImplementationProvider(p, k) {
          return j.registerImplementationProvider(f, se(p), k);
        },
        registerTypeDefinitionProvider(p, k) {
          return j.registerTypeDefinitionProvider(f, se(p), k);
        },
        registerHoverProvider(p, k) {
          return j.registerHoverProvider(f, se(p), k, f.identifier);
        },
        registerEvaluatableExpressionProvider(p, k) {
          return j.registerEvaluatableExpressionProvider(f, se(p), k, f.identifier);
        },
        registerInlineValuesProvider(p, k) {
          return j.registerInlineValuesProvider(f, se(p), k, f.identifier);
        },
        registerDocumentHighlightProvider(p, k) {
          return j.registerDocumentHighlightProvider(f, se(p), k);
        },
        registerMultiDocumentHighlightProvider(p, k) {
          return j.registerMultiDocumentHighlightProvider(f, se(p), k);
        },
        registerLinkedEditingRangeProvider(p, k) {
          return j.registerLinkedEditingRangeProvider(f, se(p), k);
        },
        registerReferenceProvider(p, k) {
          return j.registerReferenceProvider(f, se(p), k);
        },
        registerRenameProvider(p, k) {
          return j.registerRenameProvider(f, se(p), k);
        },
        registerNewSymbolNamesProvider(p, k) {
          return checkProposedApiEnabled(f, "newSymbolNamesProvider"), j.registerNewSymbolNamesProvider(f, se(p), k);
        },
        registerDocumentSymbolProvider(p, k, R) {
          return j.registerDocumentSymbolProvider(f, se(p), k, R);
        },
        registerWorkspaceSymbolProvider(p) {
          return j.registerWorkspaceSymbolProvider(f, p);
        },
        registerDocumentFormattingEditProvider(p, k) {
          return j.registerDocumentFormattingEditProvider(f, se(p), k);
        },
        registerDocumentRangeFormattingEditProvider(p, k) {
          return j.registerDocumentRangeFormattingEditProvider(f, se(p), k);
        },
        registerOnTypeFormattingEditProvider(p, k, R, ...q) {
          return j.registerOnTypeFormattingEditProvider(f, se(p), k, [R].concat(q));
        },
        registerDocumentSemanticTokensProvider(p, k, R) {
          return j.registerDocumentSemanticTokensProvider(f, se(p), k, R);
        },
        registerDocumentRangeSemanticTokensProvider(p, k, R) {
          return j.registerDocumentRangeSemanticTokensProvider(f, se(p), k, R);
        },
        registerSignatureHelpProvider(p, k, R, ...q) {
          return typeof R == "object" ? j.registerSignatureHelpProvider(f, se(p), k, R) : j.registerSignatureHelpProvider(f, se(p), k, typeof R > "u" ? [] : [R, ...q]);
        },
        registerCompletionItemProvider(p, k, ...R) {
          return j.registerCompletionItemProvider(f, se(p), k, R);
        },
        registerInlineCompletionItemProvider(p, k, R) {
          return k.handleDidShowCompletionItem && checkProposedApiEnabled(f, "inlineCompletionsAdditions"), k.handleDidPartiallyAcceptCompletionItem && checkProposedApiEnabled(f, "inlineCompletionsAdditions"), R && checkProposedApiEnabled(f, "inlineCompletionsAdditions"), j.registerInlineCompletionsProvider(f, se(p), k, R);
        },
        registerInlineEditProvider(p, k) {
          return checkProposedApiEnabled(f, "inlineEdit"), j.registerInlineEditProvider(f, se(p), k);
        },
        registerDocumentLinkProvider(p, k) {
          return j.registerDocumentLinkProvider(f, se(p), k);
        },
        registerColorProvider(p, k) {
          return j.registerColorProvider(f, se(p), k);
        },
        registerFoldingRangeProvider(p, k) {
          return j.registerFoldingRangeProvider(f, se(p), k);
        },
        registerSelectionRangeProvider(p, k) {
          return j.registerSelectionRangeProvider(f, p, k);
        },
        registerCallHierarchyProvider(p, k) {
          return j.registerCallHierarchyProvider(f, p, k);
        },
        registerTypeHierarchyProvider(p, k) {
          return j.registerTypeHierarchyProvider(f, p, k);
        },
        setLanguageConfiguration: (p, k) => j.setLanguageConfiguration(f, p, k),
        getTokenInformationAtPosition(p, k) {
          return checkProposedApiEnabled(f, "tokenInformation"), Te.tokenAtPosition(p, k);
        },
        registerInlayHintsProvider(p, k) {
          return j.registerInlayHintsProvider(f, p, k);
        },
        createLanguageStatusItem(p, k) {
          return Te.createLanguageStatusItem(f, p, k);
        },
        registerDocumentDropEditProvider(p, k, R) {
          return j.registerDocumentOnDropEditProvider(f, p, k, R);
        }
      },
      kr = {
        get activeTextEditor() {
          return reportSampledTextDocumentApiAccess(f, "window.activeTextEditor"), te.getActiveTextEditor();
        },
        get visibleTextEditors() {
          return reportSampledTextDocumentApiAccess(f, "window.visibleTextEditors"), te.getVisibleTextEditors();
        },
        get activeTerminal() {
          return X.activeTerminal;
        },
        get terminals() {
          return X.terminals;
        },
        async showTextDocument(p, k, R) {
          reportTextDocumentApiAccess(f, "window.showTextDocument"), URI.isUri(p) && p.scheme === Schemas.vscodeRemote && !p.authority && g.report("workspace.showTextDocument", f, "A URI of 'vscode-remote' scheme requires an authority.");
          const q = await (URI.isUri(p) ? Promise.resolve(Dt.openTextDocument(p)) : Promise.resolve(p));
          return te.showTextDocument(q, k, R);
        },
        createTextEditorDecorationType(p) {
          return te.createTextEditorDecorationType(f, p);
        },
        onDidChangeActiveTextEditor(p, k, R) {
          return W(te.onDidChangeActiveTextEditor)(p, k, R);
        },
        onDidChangeVisibleTextEditors(p, k, R) {
          return W(te.onDidChangeVisibleTextEditors)(p, k, R);
        },
        onDidChangeTextEditorSelection(p, k, R) {
          return W(te.onDidChangeTextEditorSelection)(p, k, R);
        },
        onDidChangeTextEditorOptions(p, k, R) {
          return W(te.onDidChangeTextEditorOptions)(p, k, R);
        },
        onDidChangeTextEditorVisibleRanges(p, k, R) {
          return W(te.onDidChangeTextEditorVisibleRanges)(p, k, R);
        },
        onDidChangeTextEditorViewColumn(p, k, R) {
          return W(te.onDidChangeTextEditorViewColumn)(p, k, R);
        },
        onDidChangeTextEditorDiffInformation(p, k, R) {
          return checkProposedApiEnabled(f, "textEditorDiffInformation"), W(te.onDidChangeTextEditorDiffInformation)(p, k, R);
        },
        onDidCloseTerminal(p, k, R) {
          return W(X.onDidCloseTerminal)(p, k, R);
        },
        onDidOpenTerminal(p, k, R) {
          return W(X.onDidOpenTerminal)(p, k, R);
        },
        onDidChangeActiveTerminal(p, k, R) {
          return W(X.onDidChangeActiveTerminal)(p, k, R);
        },
        onDidChangeTerminalDimensions(p, k, R) {
          return checkProposedApiEnabled(f, "terminalDimensions"), W(X.onDidChangeTerminalDimensions)(p, k, R);
        },
        onDidChangeTerminalState(p, k, R) {
          return W(X.onDidChangeTerminalState)(p, k, R);
        },
        onDidWriteTerminalData(p, k, R) {
          return checkProposedApiEnabled(f, "terminalDataWriteEvent"), W(X.onDidWriteTerminalData)(p, k, R);
        },
        onDidExecuteTerminalCommand(p, k, R) {
          return checkProposedApiEnabled(f, "terminalExecuteCommandEvent"), W(X.onDidExecuteTerminalCommand)(p, k, R);
        },
        onDidChangeTerminalShellIntegration(p, k, R) {
          return W(J.onDidChangeTerminalShellIntegration)(p, k, R);
        },
        onDidStartTerminalShellExecution(p, k, R) {
          return W(J.onDidStartTerminalShellExecution)(p, k, R);
        },
        onDidEndTerminalShellExecution(p, k, R) {
          return W(J.onDidEndTerminalShellExecution)(p, k, R);
        },
        get state() {
          return h.getState();
        },
        onDidChangeWindowState(p, k, R) {
          return W(h.onDidChangeWindowState)(p, k, R);
        },
        showInformationMessage(p, ...k) {
          return zn.showMessage(f, severity_default.Info, p, k[0], k.slice(1));
        },
        showWarningMessage(p, ...k) {
          return zn.showMessage(f, severity_default.Warning, p, k[0], k.slice(1));
        },
        showErrorMessage(p, ...k) {
          return zn.showMessage(f, severity_default.Error, p, k[0], k.slice(1));
        },
        showQuickPick(p, k, R) {
          return Z.showQuickPick(f, p, k, R);
        },
        showWorkspaceFolderPick(p) {
          return Z.showWorkspaceFolderPick(p);
        },
        showInputBox(p, k) {
          return Z.showInput(p, k);
        },
        showOpenDialog(p) {
          return Ot.showOpenDialog(p);
        },
        showSaveDialog(p) {
          return Ot.showSaveDialog(p);
        },
        createStatusBarItem(p, k, R) {
          let q, ee, ie;
          return typeof p == "string" ? (q = p, ee = k, ie = R) : (ee = p, ie = k), Mt.createStatusBarEntry(f, q, ee, ie);
        },
        setStatusBarMessage(p, k) {
          return Mt.setStatusBarMessage(p, k);
        },
        withScmProgress(p) {
          return g.report("window.withScmProgress", f, "Use 'withProgress' instead."), Le.withProgress(f, {
            location: ProgressLocation.SourceControl
          }, (k, R) => p({
            report(q) {}
          }));
        },
        withProgress(p, k) {
          return Le.withProgress(f, p, k);
        },
        createOutputChannel(p, k) {
          return B.createOutputChannel(p, k, f);
        },
        createWebviewPanel(p, k, R, q) {
          return Yn.createWebviewPanel(f, p, k, R, q);
        },
        createWebviewTextEditorInset(p, k, R, q) {
          return checkProposedApiEnabled(f, "editorInsets"), ce.createWebviewEditorInset(p, k, R, q, f);
        },
        createTerminal(p, k, R) {
          return typeof p == "object" ? "pty" in p ? ((p.convertEol !== void 0 || p.pty.onDidWriteBuffer !== void 0) && checkProposedApiEnabled(f, "cursorPseudoterminal"), X.createExtensionTerminal(p)) : X.createTerminalFromOptions(p) : X.createTerminal(p, k, R);
        },
        registerTerminalLinkProvider(p) {
          return X.registerLinkProvider(p);
        },
        registerTerminalProfileProvider(p, k) {
          return X.registerProfileProvider(f, p, k);
        },
        registerTerminalCompletionProvider(p, ...k) {
          return checkProposedApiEnabled(f, "terminalCompletionProvider"), X.registerTerminalCompletionProvider(f, p, ...k);
        },
        registerTerminalQuickFixProvider(p, k) {
          return checkProposedApiEnabled(f, "terminalQuickFixProvider"), X.registerTerminalQuickFixProvider(p, f.identifier.value, k);
        },
        registerTreeDataProvider(p, k) {
          return Ee.registerTreeDataProvider(p, k, f);
        },
        createTreeView(p, k) {
          return Ee.createTreeView(p, k, f);
        },
        registerWebviewPanelSerializer: (p, k) => Yn.registerWebviewPanelSerializer(f, p, k),
        registerCustomEditorProvider: (p, k, R = {}) => Ys.registerCustomEditorProvider(f, p, k, R),
        registerFileDecorationProvider(p) {
          return x.registerFileDecorationProvider(p, f);
        },
        registerUriHandler(p) {
          return K.registerUriHandler(f, p);
        },
        createQuickPick() {
          return Z.createQuickPick(f);
        },
        createInputBox() {
          return Z.createInputBox(f);
        },
        get activeColorTheme() {
          return Xe.activeColorTheme;
        },
        onDidChangeActiveColorTheme(p, k, R) {
          return W(Xe.onDidChangeActiveColorTheme)(p, k, R);
        },
        registerWebviewViewProvider(p, k, R) {
          return zs.registerWebviewViewProvider(f, p, k, R?.webviewOptions);
        },
        get activeNotebookEditor() {
          return ke ? P.activeNotebookEditor : void 0;
        },
        onDidChangeActiveNotebookEditor(p, k, R) {
          return W(ke ? P.onDidChangeActiveNotebookEditor : Event2.None)(p, k, R);
        },
        get visibleNotebookEditors() {
          return ke ? P.visibleNotebookEditors : [];
        },
        get onDidChangeVisibleNotebookEditors() {
          return W(ke ? P.onDidChangeVisibleNotebookEditors : Event2.None);
        },
        onDidChangeNotebookEditorSelection(p, k, R) {
          return W(ke ? z.onDidChangeNotebookEditorSelection : Event2.None)(p, k, R);
        },
        onDidChangeNotebookEditorVisibleRanges(p, k, R) {
          return W(ke ? z.onDidChangeNotebookEditorVisibleRanges : Event2.None)(p, k, R);
        },
        showNotebookDocument(p, k) {
          return ke ? P.showNotebookDocument(p, k) : Promise.reject(notebooksUnavailableError());
        },
        registerExternalUriOpener(p, k, R) {
          return checkProposedApiEnabled(f, "externalUriOpener"), js.registerExternalUriOpener(f.identifier, p, k, R);
        },
        registerProfileContentHandler(p, k) {
          return checkProposedApiEnabled(f, "profileContentHandlers"), Xs.registerProfileContentHandler(f, p, k);
        },
        registerQuickDiffProvider(p, k, R, q) {
          return checkProposedApiEnabled(f, "quickDiffProvider"), pe.registerQuickDiffProvider(se(p), k, R, q);
        },
        get tabGroups() {
          return y.tabGroups;
        },
        registerShareProvider(p, k) {
          return checkProposedApiEnabled(f, "shareProvider"), me.registerShareProvider(se(p), k);
        },
        get nativeHandle() {
          return checkProposedApiEnabled(f, "nativeWindowHandle"), h.nativeHandle;
        },
        createChatStatusItem: p => (checkProposedApiEnabled(f, "chatStatusItem"), createStubChatStatusItem(p))
      },
      Dt = {
        get rootPath() {
          return g.report("workspace.rootPath", f, "Please use 'workspace.workspaceFolders' instead. More details: https://aka.ms/vscode-eliminating-rootpath"), o.getPath();
        },
        set rootPath(p) {
          throw new ReadonlyError("rootPath");
        },
        getWorkspaceFolder(p) {
          return o.getWorkspaceFolder(p);
        },
        get workspaceFolders() {
          return o.getWorkspaceFolders();
        },
        get name() {
          return o.name;
        },
        set name(p) {
          throw new ReadonlyError("name");
        },
        get workspaceFile() {
          return o.workspaceFile;
        },
        set workspaceFile(p) {
          throw new ReadonlyError("workspaceFile");
        },
        updateWorkspaceFolders: (p, k, ...R) => o.updateWorkspaceFolders(f, p, k || 0, ...R),
        onDidChangeWorkspaceFolders: function (p, k, R) {
          return W(o.onDidChangeWorkspace)(p, k, R);
        },
        asRelativePath: (p, k) => o.getRelativePath(p, k),
        findFiles: (p, k, R, q) => o.findFiles(p, k, R, f.identifier, q),
        findFiles2: (p, k, R) => (checkProposedApiEnabled(f, "findFiles2"), o.findFiles2(p, k, f.identifier, R)),
        findTextInFiles: (p, k, R, q) => {
          checkProposedApiEnabled(f, "findTextInFiles");
          let ee, ie;
          return typeof k == "object" ? (ee = k, ie = R) : (ee = {}, ie = k, q = R), o.findTextInFiles(p, ee || {}, ie, f.identifier, q);
        },
        findTextInFiles2: (p, k, R) => (checkProposedApiEnabled(f, "findTextInFiles2"), checkProposedApiEnabled(f, "textSearchProvider2"), o.findTextInFiles2(p, k, f.identifier, R)),
        save: p => o.save(p),
        saveAs: p => o.saveAs(p),
        saveAll: p => o.saveAll(p),
        applyEdit(p, k) {
          return er.applyWorkspaceEdit(p, f, k);
        },
        createFileSystemWatcher: (p, k, R, q) => {
          const ee = {
            ignoreCreateEvents: !!k,
            ignoreChangeEvents: !!R,
            ignoreDeleteEvents: !!q
          };
          return we.createFileSystemWatcher(o, Ve, f, p, ee);
        },
        get textDocuments() {
          return reportSampledTextDocumentApiAccess(f, "workspace.textDocuments"), E.getAllDocumentData().map(p => p.document);
        },
        set textDocuments(p) {
          throw new ReadonlyError("textDocuments");
        },
        openTextDocument(p, k) {
          let R;
          if (k = k ?? p, typeof p == "string") R = Promise.resolve(URI.file(p));else if (URI.isUri(p)) R = Promise.resolve(p);else if (!k || typeof k == "object") R = E.createDocumentData(k);else throw new Error("illegal argument - uriOrFileNameOrOptions");
          return R.then(q => (T.trace(`openTextDocument from ${f.identifier}`), reportTextDocumentApiAccess(f, "workspace.openTextDocument", {
            uriScheme: q.scheme
          }), q.scheme === Schemas.vscodeRemote && !q.authority && g.report("workspace.openTextDocument", f, "A URI of 'vscode-remote' scheme requires an authority."), E.ensureDocumentData(q, k).then(ee => ee.document)));
        },
        onDidOpenTextDocument: (p, k, R) => (reportTextDocumentApiAccess(f, "workspace.onDidOpenTextDocument"), W(E.onDidAddDocument)(p, k, R)),
        onDidCloseTextDocument: (p, k, R) => (reportTextDocumentApiAccess(f, "workspace.onDidCloseTextDocument"), W(E.onDidRemoveDocument)(p, k, R)),
        onDidChangeTextDocument: (p, k, R) => (reportTextDocumentApiAccess(f, "workspace.onDidChangeTextDocument"), W(E.onDidChangeDocument)(p, k, R)),
        onDidSaveTextDocument: (p, k, R) => (reportTextDocumentApiAccess(f, "workspace.onDidSaveTextDocument"), W(E.onDidSaveDocument)(p, k, R)),
        onWillSaveTextDocument: (p, k, R) => (reportTextDocumentApiAccess(f, "workspace.onWillSaveTextDocument"), W(N.getOnWillSaveTextDocumentEvent(f))(p, k, R)),
        get notebookDocuments() {
          return ke ? P.notebookDocuments.map(p => p.apiNotebook) : [];
        },
        async openNotebookDocument(p, k) {
          if (!ke) throw notebooksUnavailableError();
          let R;
          if (URI.isUri(p)) R = p, await P.openNotebookDocument(p);else if (typeof p == "string") R = URI.revive(await P.createNotebookDocument({
            viewType: p,
            content: k
          }));else throw new Error("Invalid arguments");
          return P.getNotebookDocument(R).apiNotebook;
        },
        onDidSaveNotebookDocument(p, k, R) {
          return W(ke ? $.onDidSaveNotebookDocument : Event2.None)(p, k, R);
        },
        onDidChangeNotebookDocument(p, k, R) {
          return W(ke ? $.onDidChangeNotebookDocument : Event2.None)(p, k, R);
        },
        onWillSaveNotebookDocument(p, k, R) {
          return W(ke ? le.getOnWillSaveNotebookDocumentEvent(f) : Event2.None)(p, k, R);
        },
        get onDidOpenNotebookDocument() {
          return W(ke ? P.onDidOpenNotebookDocument : Event2.None);
        },
        get onDidCloseNotebookDocument() {
          return W(ke ? P.onDidCloseNotebookDocument : Event2.None);
        },
        registerNotebookSerializer(p, k, R, q) {
          return P.registerNotebookSerializer(f, p, k, R, isProposedApiEnabled(f, "notebookLiveShare") ? q : void 0);
        },
        onDidChangeConfiguration: (p, k, R) => W(Ve.onDidChangeConfiguration)(p, k, R),
        getConfiguration(p, k) {
          return k = arguments.length === 1 ? void 0 : k, Ve.getConfiguration(p, k, f);
        },
        registerTextDocumentContentProvider(p, k) {
          return reportTextDocumentApiAccess(f, "workspace.registerTextDocumentContentProvider", {
            scheme: p
          }), I.registerTextDocumentContentProvider(p, k);
        },
        registerTaskProvider: (p, k) => (g.report("window.registerTaskProvider", f, "Use the corresponding function on the 'tasks' namespace instead"), w.registerTaskProvider(f, p, k)),
        registerFileSystemProvider(p, k, R) {
          return combinedDisposable(Q.registerFileSystemProvider(f, p, k, R), s.addFileSystemProvider(p, k, R));
        },
        get fs() {
          return s.value;
        },
        registerFileSearchProvider: (p, k) => (checkProposedApiEnabled(f, "fileSearchProvider"), D.registerFileSearchProviderOld(p, k)),
        registerTextSearchProvider: (p, k) => (checkProposedApiEnabled(f, "textSearchProvider"), D.registerTextSearchProviderOld(p, k)),
        registerAITextSearchProvider: (p, k) => (checkProposedApiEnabled(f, "aiTextSearchProvider"), checkProposedApiEnabled(f, "textSearchProvider2"), D.registerAITextSearchProvider(p, k)),
        registerFileSearchProvider2: (p, k) => (checkProposedApiEnabled(f, "fileSearchProvider2"), D.registerFileSearchProvider(p, k)),
        registerTextSearchProvider2: (p, k) => (checkProposedApiEnabled(f, "textSearchProvider2"), D.registerTextSearchProvider(p, k)),
        registerRemoteAuthorityResolver: (p, k) => (checkProposedApiEnabled(f, "resolvers"), r.registerRemoteAuthorityResolver(p, k)),
        registerResourceLabelFormatter: p => (checkProposedApiEnabled(f, "resolvers"), En.$registerResourceLabelFormatter(p)),
        getRemoteExecServer: p => (checkProposedApiEnabled(f, "resolvers"), r.getRemoteExecServer(p)),
        onDidCreateFiles: (p, k, R) => W(we.onDidCreateFile)(p, k, R),
        onDidDeleteFiles: (p, k, R) => W(we.onDidDeleteFile)(p, k, R),
        onDidRenameFiles: (p, k, R) => W(we.onDidRenameFile)(p, k, R),
        onWillCreateFiles: (p, k, R) => W(we.getOnWillCreateFileEvent(f))(p, k, R),
        onWillDeleteFiles: (p, k, R) => W(we.getOnWillDeleteFileEvent(f))(p, k, R),
        onWillRenameFiles: (p, k, R) => W(we.getOnWillRenameFileEvent(f))(p, k, R),
        openTunnel: p => (checkProposedApiEnabled(f, "tunnels"), v.openTunnel(f, p).then(k => {
          if (!k) throw new Error("cannot open tunnel");
          return k;
        })),
        get tunnels() {
          return checkProposedApiEnabled(f, "tunnels"), v.getTunnels();
        },
        onDidChangeTunnels: (p, k, R) => (checkProposedApiEnabled(f, "tunnels"), W(v.onDidChangeTunnels)(p, k, R)),
        registerPortAttributesProvider: (p, k) => (checkProposedApiEnabled(f, "portsAttributes"), v.registerPortsAttributesProvider(p, k)),
        registerTunnelProvider: (p, k) => (checkProposedApiEnabled(f, "tunnelFactory"), v.registerTunnelProvider(p, k)),
        registerTimelineProvider: (p, k) => (checkProposedApiEnabled(f, "timeline"), $s.registerTimelineProvider(p, k, f.identifier, V.converter)),
        get isTrusted() {
          return o.trusted;
        },
        requestWorkspaceTrust: p => (checkProposedApiEnabled(f, "workspaceTrust"), o.requestWorkspaceTrust(p)),
        onDidGrantWorkspaceTrust: (p, k, R) => W(o.onDidGrantWorkspaceTrust)(p, k, R),
        registerEditSessionIdentityProvider: (p, k) => (checkProposedApiEnabled(f, "editSessionIdentityProvider"), o.registerEditSessionIdentityProvider(p, k)),
        onWillCreateEditSessionIdentity: (p, k, R) => (checkProposedApiEnabled(f, "editSessionIdentityProvider"), W(o.getOnWillCreateEditSessionIdentityEvent(f))(p, k, R)),
        registerControlProvider: (p, k) => (checkProposedApiEnabled(f, "control"), o.registerControlProvider(p, k)),
        registerCanonicalUriProvider: (p, k) => (checkProposedApiEnabled(f, "canonicalUriProvider"), o.registerCanonicalUriProvider(p, k)),
        getCanonicalUri: (p, k, R) => (checkProposedApiEnabled(f, "canonicalUriProvider"), o.provideCanonicalUri(p, k, R)),
        decode(p, k) {
          return o.decode(p, k);
        },
        encode(p, k) {
          return o.encode(p, k);
        }
      },
      vr = {
        get inputBox() {
          return g.report("scm.inputBox", f, "Use 'SourceControl.inputBox' instead"), ne.getLastInputBox(f);
        },
        createSourceControl(p, k, R) {
          return ne.createSourceControl(f, p, k, R);
        },
        registerGitContextProvider(p) {
          return checkProposedApiEnabled(f, "cursor"), ne.registerGitContextProvider(p);
        },
        registerGitIgnoreProvider(p) {
          return checkProposedApiEnabled(f, "cursor"), ne.registerGitIgnoreProvider(p);
        },
        gitStatusWasRun(p) {
          return checkProposedApiEnabled(f, "cursorNoDeps"), ne.gitStatusWasRun(p);
        },
        gitPushWasRun(p) {
          return checkProposedApiEnabled(f, "cursorNoDeps"), ne.gitPushWasRun(p);
        },
        gitCommitWasRun(p) {
          return checkProposedApiEnabled(f, "cursorNoDeps"), ne.gitCommitWasRun(p);
        },
        gitHeadChanged(p) {
          return checkProposedApiEnabled(f, "cursorNoDeps"), ne.gitHeadChanged(p);
        }
      },
      Er = {
        createCommentController(p, k) {
          return hn.createCommentController(f, p, k);
        }
      },
      fr = {
        get activeDebugSession() {
          return L.activeDebugSession;
        },
        get activeDebugConsole() {
          return L.activeDebugConsole;
        },
        get breakpoints() {
          return L.breakpoints;
        },
        get activeStackItem() {
          return L.activeStackItem;
        },
        registerDebugVisualizationProvider(p, k) {
          return checkProposedApiEnabled(f, "debugVisualization"), L.registerDebugVisualizationProvider(f, p, k);
        },
        registerDebugVisualizationTreeProvider(p, k) {
          return checkProposedApiEnabled(f, "debugVisualization"), L.registerDebugVisualizationTree(f, p, k);
        },
        onDidStartDebugSession(p, k, R) {
          return W(L.onDidStartDebugSession)(p, k, R);
        },
        onDidTerminateDebugSession(p, k, R) {
          return W(L.onDidTerminateDebugSession)(p, k, R);
        },
        onDidChangeActiveDebugSession(p, k, R) {
          return W(L.onDidChangeActiveDebugSession)(p, k, R);
        },
        onDidReceiveDebugSessionCustomEvent(p, k, R) {
          return W(L.onDidReceiveDebugSessionCustomEvent)(p, k, R);
        },
        onDidChangeBreakpoints(p, k, R) {
          return W(L.onDidChangeBreakpoints)(p, k, R);
        },
        onDidChangeActiveStackItem(p, k, R) {
          return W(L.onDidChangeActiveStackItem)(p, k, R);
        },
        registerDebugConfigurationProvider(p, k, R) {
          return L.registerDebugConfigurationProvider(p, k, R || DebugConfigurationProviderTriggerKind.Initial);
        },
        registerDebugAdapterDescriptorFactory(p, k) {
          return L.registerDebugAdapterDescriptorFactory(f, p, k);
        },
        registerDebugAdapterTrackerFactory(p, k) {
          return L.registerDebugAdapterTrackerFactory(p, k);
        },
        startDebugging(p, k, R) {
          return !R || typeof R == "object" && "configuration" in R ? L.startDebugging(p, k, {
            parentSession: R
          }) : L.startDebugging(p, k, R || {});
        },
        stopDebugging(p) {
          return L.stopDebugging(p);
        },
        addBreakpoints(p) {
          return L.addBreakpoints(p);
        },
        removeBreakpoints(p) {
          return L.removeBreakpoints(p);
        },
        asDebugSourceUri(p, k) {
          return L.asDebugSourceUri(p, k);
        }
      },
      Rr = {
        registerTaskProvider: (p, k) => w.registerTaskProvider(f, p, k),
        fetchTasks: p => w.fetchTasks(p),
        executeTask: p => w.executeTask(f, p),
        get taskExecutions() {
          return w.taskExecutions;
        },
        onDidStartTask: (p, k, R) => W(w.onDidStartTask)(p, k, R),
        onDidEndTask: (p, k, R) => W(w.onDidEndTask)(p, k, R),
        onDidStartTaskProcess: (p, k, R) => W(w.onDidStartTaskProcess)(p, k, R),
        onDidEndTaskProcess: (p, k, R) => W(w.onDidEndTaskProcess)(p, k, R),
        onDidStartTaskProblemMatchers: (p, k, R) => (checkProposedApiEnabled(f, "taskProblemMatcherStatus"), W(w.onDidStartTaskProblemMatchers)(p, k, R)),
        onDidEndTaskProblemMatchers: (p, k, R) => (checkProposedApiEnabled(f, "taskProblemMatcherStatus"), W(w.onDidEndTaskProblemMatchers)(p, k, R))
      },
      Sr = ke ? {
        createNotebookController(p, k, R, q, ee) {
          return Y.createNotebookController(f, p, k, R, q, isProposedApiEnabled(f, "notebookMessaging") ? ee : void 0);
        },
        registerNotebookCellStatusBarItemProvider: (p, k) => P.registerNotebookCellStatusBarItemProvider(f, p, k),
        createRendererMessaging(p) {
          return oe.createRendererMessaging(f, p);
        },
        createNotebookControllerDetectionTask(p) {
          return checkProposedApiEnabled(f, "notebookKernelSource"), Y.createNotebookControllerDetectionTask(f, p);
        },
        registerKernelSourceActionProvider(p, k) {
          return checkProposedApiEnabled(f, "notebookKernelSource"), Y.registerKernelSourceActionProvider(f, p, k);
        },
        onDidChangeNotebookCellExecutionState(p, k, R) {
          return checkProposedApiEnabled(f, "notebookCellExecutionState"), W(Y.onDidChangeNotebookCellExecutionState)(p, k, R);
        }
      } : {
        createNotebookController(p, k, R, q, ee) {
          return T.warn(notebookApiUnavailableMessage("vscode.notebooks.createNotebookController")), createStubNotebookController(f, p, k, R, q, isProposedApiEnabled(f, "notebookMessaging") ? ee : void 0);
        },
        registerNotebookCellStatusBarItemProvider: () => (T.warn(notebookApiUnavailableMessage("vscode.notebooks.registerNotebookCellStatusBarItemProvider")), stubNotebookDisposable),
        createRendererMessaging() {
          return T.warn(notebookApiUnavailableMessage("vscode.notebooks.createRendererMessaging")), createStubNotebookRendererMessaging();
        },
        createNotebookControllerDetectionTask() {
          return checkProposedApiEnabled(f, "notebookKernelSource"), T.warn(notebookApiUnavailableMessage("vscode.notebooks.createNotebookControllerDetectionTask")), createStubNotebookControllerDetectionTask();
        },
        registerKernelSourceActionProvider() {
          return checkProposedApiEnabled(f, "notebookKernelSource"), T.warn(notebookApiUnavailableMessage("vscode.notebooks.registerKernelSourceActionProvider")), stubNotebookDisposable;
        },
        onDidChangeNotebookCellExecutionState(p, k, R) {
          return checkProposedApiEnabled(f, "notebookCellExecutionState"), W(Event2.None)(p, k, R);
        }
      },
      yr = {
        t(...p) {
          if (typeof p[0] == "string") {
            const k = p.shift(),
              R = !p || typeof p[0] != "object" ? p : p[0];
            return H.getMessage(f.identifier.value, {
              message: k,
              args: R
            });
          }
          return H.getMessage(f.identifier.value, p[0]);
        },
        get bundle() {
          return H.getBundle(f.identifier.value);
        },
        get uri() {
          return H.getBundleUri(f.identifier.value);
        }
      },
      Cr = {
        transferActiveChat(p) {
          return checkProposedApiEnabled(f, "interactive"), Promise.resolve();
        }
      },
      Ir = {
        getRelatedInformation(p, k) {
          return checkProposedApiEnabled(f, "aiRelatedInformation"), Nt.getRelatedInformation(f, p, k);
        },
        registerRelatedInformationProvider(p, k) {
          return checkProposedApiEnabled(f, "aiRelatedInformation"), Nt.registerRelatedInformationProvider(f, p, k);
        },
        registerEmbeddingVectorProvider(p, k) {
          return checkProposedApiEnabled(f, "aiRelatedInformation"), Js.registerEmbeddingVectorProvider(f, p, k);
        }
      },
      he = stubChatDisposable,
      Ar = {
        registerMappedEditsProvider() {
          return checkProposedApiEnabled(f, "mappedEditsProvider"), he;
        },
        registerMappedEditsProvider2() {
          return checkProposedApiEnabled(f, "mappedEditsProvider"), he;
        },
        createChatParticipant(p, k) {
          return createStubChatParticipant(p, k);
        },
        createDynamicChatParticipant(p, k, R) {
          return checkProposedApiEnabled(f, "chatParticipantPrivate"), createStubChatParticipant(p, R);
        },
        registerChatParticipantDetectionProvider() {
          return checkProposedApiEnabled(f, "chatParticipantPrivate"), he;
        },
        registerRelatedFilesProvider() {
          return checkProposedApiEnabled(f, "chatEditing"), he;
        },
        onDidDisposeChatSession: (p, k, R) => (checkProposedApiEnabled(f, "chatParticipantPrivate"), W(Event2.None)(p, k, R)),
        registerChatWorkspaceContextProvider(p, k) {
          return checkProposedApiEnabled(f, "chatContextProvider"), he;
        },
        registerChatExplicitContextProvider(p, k) {
          return checkProposedApiEnabled(f, "chatContextProvider"), he;
        },
        registerChatResourceContextProvider(p, k, R) {
          return checkProposedApiEnabled(f, "chatContextProvider"), he;
        },
        registerChatContextProvider(p, k, R) {
          return checkProposedApiEnabled(f, "chatContextProvider"), he;
        },
        registerChatSessionItemProvider(p, k) {
          return checkProposedApiEnabled(f, "chatSessionsProvider"), he;
        },
        createChatSessionItemController(p, k) {
          return checkProposedApiEnabled(f, "chatSessionsProvider"), createStubChatSessionItemController(p, k);
        },
        registerChatSessionContentProvider(p, k, R, q) {
          return checkProposedApiEnabled(f, "chatSessionsProvider"), he;
        }
      },
      Nr = {
        selectChatModels: () => Promise.resolve([]),
        onDidChangeChatModels: (p, k, R) => W(Event2.None)(p, k, R),
        registerLanguageModelChatProvider: () => (T.warn("registerLanguageModelChatProvider is not supported in Cursor"), he),
        get embeddingModels() {
          return checkProposedApiEnabled(f, "embeddings"), Je.embeddingsModels;
        },
        onDidChangeEmbeddingModels: (p, k, R) => (checkProposedApiEnabled(f, "embeddings"), Je.onDidChange(p, k, R)),
        registerEmbeddingsProvider(p, k) {
          return checkProposedApiEnabled(f, "embeddings"), Je.registerEmbeddingsProvider(f, p, k);
        },
        async computeEmbeddings(p, k, R) {
          return checkProposedApiEnabled(f, "embeddings"), Je.computeEmbeddings(p, k, R);
        },
        registerTool: () => he,
        invokeTool: () => Promise.reject(new Error("Language model tools are not available")),
        get tools() {
          return [];
        },
        fileIsIgnored: () => Promise.resolve(!1),
        registerIgnoredFileProvider: () => he,
        registerMcpServerDefinitionProvider: () => (T.warn("registerMcpServerDefinitionProvider is not supported in Cursor"), he),
        registerMcpConfigurationProvider(p, k) {
          return checkProposedApiEnabled(f, "mcpConfigurationProvider"), b.registerMcpConfigurationProvider(f, p, k);
        }
      },
      Mr = {
        registerSpeechProvider(p, k) {
          return checkProposedApiEnabled(f, "speech"), Qs.registerProvider(f.identifier, p, k);
        }
      };