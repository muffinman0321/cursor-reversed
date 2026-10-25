function registerValidateSupport(connection2, workspace, documents, ls, config2, logger) {
  let diagnosticOptions = defaultDiagnosticOptions;
  function updateDiagnosticsSetting() {
    diagnosticOptions = getDiagnosticsOptions(config2);
  }
  const subs = [];
  const manager = ls.createPullDiagnosticsManager();
  subs.push(manager);
  subs.push(manager.onLinkedToFileChanged(() => {
    connection2.languages.diagnostics.refresh();
  }));
  const emptyDiagnosticsResponse = Object.freeze({
    kind: "full",
    items: []
  });
  connection2.languages.diagnostics.on(async (params, token) => {
    logger.log(LogLevel.Debug, "connection.languages.diagnostics.on", {
      document: params.textDocument.uri
    });
    if (!config2.getSettings()?.markdown.validate.enabled) {
      return emptyDiagnosticsResponse;
    }
    const uri2 = URI2.parse(params.textDocument.uri);
    if (!workspace.hasMarkdownDocument(uri2)) {
      return emptyDiagnosticsResponse;
    }
    const document = await workspace.openMarkdownDocument(uri2);
    if (!document) {
      return emptyDiagnosticsResponse;
    }
    const diagnostics = await manager.computeDiagnostics(document, diagnosticOptions, token);
    return {
      kind: "full",
      items: diagnostics
    };
  });
  updateDiagnosticsSetting();
  subs.push(config2.onDidChangeConfiguration(() => {
    updateDiagnosticsSetting();
    connection2.languages.diagnostics.refresh();
  }));
  subs.push(documents.onDidClose(e => {
    manager.disposeDocumentResources(URI2.parse(e.document.uri));
  }));
  return {
    dispose: () => {
      disposeAll2(subs);
    }
  };
}
var defaultDiagnosticOptions;
var init_diagnostics2 = __esm({
  "src/languageFeatures/diagnostics.ts"() {
    "use strict";

    init_out();
    init_vscode_uri_default_export();
    init_dispose2();
    defaultDiagnosticOptions = {
      validateFileLinks: DiagnosticLevel.ignore,
      validateReferences: DiagnosticLevel.ignore,
      validateFragmentLinks: DiagnosticLevel.ignore,
      validateMarkdownFileLinkFragments: DiagnosticLevel.ignore,
      validateUnusedLinkDefinitions: DiagnosticLevel.ignore,
      validateDuplicateLinkDefinitions: DiagnosticLevel.ignore,
      ignoreLinks: []
    };
  }
});

// src/logging.ts
var LogFunctionLogger;
var init_logging2 = __esm({
  "src/logging.ts"() {
    "use strict";

    init_out();
    init_dispose2();
    LogFunctionLogger = class _LogFunctionLogger extends Disposable2 {
      constructor(_logFn, _config) {
        super();
        this._logFn = _logFn;
        this._config = _config;
        this._register(this._config.onDidChangeConfiguration(() => {
          this._logLevel = _LogFunctionLogger.readLogLevel(this._config);
        }));
        this._logLevel = _LogFunctionLogger.readLogLevel(this._config);
      }
      _logFn;
      _config;
      static now() {
        const now = /* @__PURE__ */new Date();
        return String(now.getUTCHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0") + ":" + String(now.getUTCSeconds()).padStart(2, "0") + "." + String(now.getMilliseconds()).padStart(3, "0");
      }
      static data2String(data) {
        if (data instanceof Error) {
          if (typeof data.stack === "string") {
            return data.stack;
          }
          return data.message;
        }
        if (typeof data === "string") {
          return data;
        }
        return JSON.stringify(data, void 0, 2);
      }
      _logLevel;
      static readLogLevel(config2) {
        switch (config2.getSettings()?.markdown.server.log) {
          case "trace":
            return LogLevel.Trace;
          case "debug":
            return LogLevel.Debug;
          case "off":
          default:
            return LogLevel.Off;
        }
      }
      get level() {
        return this._logLevel;
      }
      log(level, message, data) {
        if (this.level < level) {
          return;
        }
        this.appendLine(`[${this.toLevelLabel(level)} ${_LogFunctionLogger.now()}] ${message}`);
        if (data) {
          this.appendLine(_LogFunctionLogger.data2String(data));
        }
      }
      toLevelLabel(level) {
        switch (level) {
          case LogLevel.Off:
            return "Off";
          case LogLevel.Debug:
            return "Debug";
          case LogLevel.Trace:
            return "Trace";
        }
      }
      appendLine(value) {
        this._logFn(value);
      }
    };
  }
});

// src/protocol.ts
var import_vscode_languageserver_protocol4, parse2, fs_readFile, fs_readDirectory, fs_stat, fs_watcher_create, fs_watcher_delete, findMarkdownFilesInWorkspace, getReferencesToFileInWorkspace, getEditForFileRenames, prepareUpdatePastedLinks, getUpdatePastedLinksEdit, fs_watcher_onChange, resolveLinkTarget;
var init_protocol = __esm({
  "src/protocol.ts"() {
    "use strict";

    import_vscode_languageserver_protocol4 = __toESM(require_main4(), 1);
    parse2 = new import_vscode_languageserver_protocol4.RequestType("markdown/parse");
    fs_readFile = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/readFile");
    fs_readDirectory = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/readDirectory");
    fs_stat = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/stat");
    fs_watcher_create = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/watcher/create");
    fs_watcher_delete = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/watcher/delete");
    findMarkdownFilesInWorkspace = new import_vscode_languageserver_protocol4.RequestType("markdown/findMarkdownFilesInWorkspace");
    getReferencesToFileInWorkspace = new import_vscode_languageserver_protocol4.RequestType("markdown/getReferencesToFileInWorkspace");
    getEditForFileRenames = new import_vscode_languageserver_protocol4.RequestType("markdown/getEditForFileRenames");
    prepareUpdatePastedLinks = new import_vscode_languageserver_protocol4.RequestType("markdown/prepareUpdatePastedLinks");
    getUpdatePastedLinksEdit = new import_vscode_languageserver_protocol4.RequestType("markdown/getUpdatePastedLinksEdit");
    fs_watcher_onChange = new import_vscode_languageserver_protocol4.RequestType("markdown/fs/watcher/onChange");
    resolveLinkTarget = new import_vscode_languageserver_protocol4.RequestType("markdown/resolveLinkTarget");
  }
});

// src/util/file.ts
function looksLikeMarkdownPath(config2, resolvedHrefPath) {
  return config2.markdownFileExtensions.includes(Utils.extname(resolvedHrefPath).toLowerCase().replace(".", ""));
}
function isMarkdownFile(document) {
  return document.languageId === "markdown";
}
var init_file = __esm({
  "src/util/file.ts"() {
    "use strict";

    init_vscode_uri_default_export();
  }
});

// src/util/limiter.ts
var Limiter2;
var init_limiter2 = __esm({
  "src/util/limiter.ts"() {
    "use strict";

    Limiter2 = class {
      _size = 0;
      runningPromises;
      maxDegreeOfParalellism;
      outstandingPromises;
      constructor(maxDegreeOfParalellism) {
        this.maxDegreeOfParalellism = maxDegreeOfParalellism;
        this.outstandingPromises = [];
        this.runningPromises = 0;
      }
      get size() {
        return this._size;
      }
      queue(factory) {
        this._size++;
        return new Promise((c, e) => {
          this.outstandingPromises.push({
            factory,
            c,
            e
          });
          this.consume();
        });
      }
      consume() {
        while (this.outstandingPromises.length && this.runningPromises < this.maxDegreeOfParalellism) {
          const iLimitedTask = this.outstandingPromises.shift();
          this.runningPromises++;
          const promise = iLimitedTask.factory();
          promise.then(iLimitedTask.c, iLimitedTask.e);
          promise.then(() => this.consumed(), () => this.consumed());
        }
      }
      consumed() {
        this._size--;
        this.runningPromises--;
        if (this.outstandingPromises.length > 0) {
          this.consume();
        }
      }
    };
  }
});

// src/util/resourceMap.ts
var defaultResourceToKey2, ResourceMap2;
var init_resourceMap2 = __esm({
  "src/util/resourceMap.ts"() {
    "use strict";

    defaultResourceToKey2 = resource => resource.toString();
    ResourceMap2 = class {
      map = /* @__PURE__ */new Map();
      toKey;
      constructor(toKey = defaultResourceToKey2) {
        this.toKey = toKey;
      }
      set(uri2, value) {
        this.map.set(this.toKey(uri2), {
          uri: uri2,
          value
        });
        return this;
      }
      get(resource) {
        return this.map.get(this.toKey(resource))?.value;
      }
      has(resource) {
        return this.map.has(this.toKey(resource));
      }
      get size() {
        return this.map.size;
      }
      clear() {
        this.map.clear();
      }
      delete(resource) {
        return this.map.delete(this.toKey(resource));
      }
      *values() {
        for (const entry of this.map.values()) {
          yield entry.value;
        }
      }
      *keys() {
        for (const entry of this.map.values()) {
          yield entry.uri;
        }
      }
      *entries() {
        for (const entry of this.map.values()) {
          yield [entry.uri, entry.value];
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
  }
});

// src/util/schemes.ts
var Schemes2;
var init_schemes2 = __esm({
  "src/util/schemes.ts"() {
    "use strict";

    Schemes2 = Object.freeze({
      notebookCell: "vscode-notebook-cell"
    });
  }
});

// src/workspace.ts
var import_vscode_languageserver_protocol5, VsCodeDocument, VsCodeClientWorkspace;
var init_workspace2 = __esm({
  "src/workspace.ts"() {
    "use strict";

    import_vscode_languageserver_protocol5 = __toESM(require_main4(), 1);
    init_main();
    init_out();
    init_vscode_uri_default_export();
    init_protocol();
    init_file();
    init_limiter2();
    init_resourceMap2();
    init_schemes2();
    VsCodeDocument = class {
      inMemoryDoc;
      onDiskDoc;
      uri;
      constructor(uri2, init) {
        this.uri = uri2;
        this.inMemoryDoc = init?.inMemoryDoc;
        this.onDiskDoc = init?.onDiskDoc;
      }
      get version() {
        return this.inMemoryDoc?.version ?? this.onDiskDoc?.version ?? 0;
      }
      get lineCount() {
        return this.inMemoryDoc?.lineCount ?? this.onDiskDoc?.lineCount ?? 0;
      }
      getText(range) {
        if (this.inMemoryDoc) {
          return this.inMemoryDoc.getText(range);
        }
        if (this.onDiskDoc) {
          return this.onDiskDoc.getText(range);
        }
        throw new Error("Document has been closed");
      }
      positionAt(offset) {
        if (this.inMemoryDoc) {
          return this.inMemoryDoc.positionAt(offset);
        }
        if (this.onDiskDoc) {
          return this.onDiskDoc.positionAt(offset);
        }
        throw new Error("Document has been closed");
      }
      offsetAt(position) {
        if (this.inMemoryDoc) {
          return this.inMemoryDoc.offsetAt(position);
        }
        if (this.onDiskDoc) {
          return this.onDiskDoc.offsetAt(position);
        }
        throw new Error("Document has been closed");
      }
      hasInMemoryDoc() {
        return !!this.inMemoryDoc;
      }
      isDetached() {
        return !this.onDiskDoc && !this.inMemoryDoc;
      }
      setInMemoryDoc(doc) {
        this.inMemoryDoc = doc;
      }
      setOnDiskDoc(doc) {
        this.onDiskDoc = doc;
      }
    };
    VsCodeClientWorkspace = class {
      constructor(connection2, config2, documents, notebooks, logger) {
        this.connection = connection2;
        this.config = config2;
        this.documents = documents;
        this.notebooks = notebooks;
        this.logger = logger;
        documents.onDidOpen(e => {
          if (!this.isRelevantMarkdownDocument(e.document)) {
            return;
          }
          this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.TextDocument.onDidOpen", {
            document: e.document.uri
          });
          const uri2 = URI2.parse(e.document.uri);
          const doc = this._documentCache.get(uri2);
          if (doc) {
            doc.setInMemoryDoc(e.document);
            this._onDidChangeMarkdownDocument.fire(doc);
          } else {
            const doc2 = new VsCodeDocument(e.document.uri, {
              inMemoryDoc: e.document
            });
            this._documentCache.set(uri2, doc2);
            this._onDidCreateMarkdownDocument.fire(doc2);
          }
        });
        documents.onDidChangeContent(e => {
          if (!this.isRelevantMarkdownDocument(e.document)) {
            return;
          }
          this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.TextDocument.onDidChanceContent", {
            document: e.document.uri
          });
          const uri2 = URI2.parse(e.document.uri);
          const entry = this._documentCache.get(uri2);
          if (entry) {
            entry.setInMemoryDoc(e.document);
            this._onDidChangeMarkdownDocument.fire(entry);
          }
        });
        documents.onDidClose(async e => {
          if (!this.isRelevantMarkdownDocument(e.document)) {
            return;
          }
          this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.TextDocument.onDidClose", {
            document: e.document.uri
          });
          const uri2 = URI2.parse(e.document.uri);
          const doc = this._documentCache.get(uri2);
          if (!doc) {
            return;
          }
          doc.setInMemoryDoc(void 0);
          if (doc.isDetached()) {
            this.doDeleteDocument(uri2);
            return;
          }
          if (!(await this.statBypassingCache(uri2))) {
            if (this._documentCache.get(uri2) === doc && !doc.hasInMemoryDoc()) {
              this.doDeleteDocument(uri2);
              return;
            }
          }
          this._onDidChangeMarkdownDocument.fire(doc);
        });
        connection2.onDidChangeWatchedFiles(async ({
          changes
        }) => {
          for (const change of changes) {
            const resource = URI2.parse(change.uri);
            this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.onDidChangeWatchedFiles", {
              type: change.type,
              resource: resource.toString()
            });
            switch (change.type) {
              case import_vscode_languageserver_protocol5.FileChangeType.Changed:
                {
                  const entry = this._documentCache.get(resource);
                  if (entry) {
                    const document = await this.openMarkdownDocumentFromFs(resource);
                    if (document) {
                      this._onDidChangeMarkdownDocument.fire(document);
                    }
                  }
                  break;
                }
              case import_vscode_languageserver_protocol5.FileChangeType.Created:
                {
                  const entry = this._documentCache.get(resource);
                  if (entry) {
                    const document = await this.openMarkdownDocumentFromFs(resource);
                    if (document) {
                      this._onDidCreateMarkdownDocument.fire(document);
                    }
                  }
                  break;
                }
              case import_vscode_languageserver_protocol5.FileChangeType.Deleted:
                {
                  const entry = this._documentCache.get(resource);
                  if (entry) {
                    entry.setOnDiskDoc(void 0);
                    if (entry.isDetached()) {
                      this.doDeleteDocument(resource);
                    }
                  }
                  break;
                }
            }
          }
        });
        connection2.onRequest(fs_watcher_onChange, params => {
          this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.fs_watcher_onChange", {
            kind: params.kind,
            uri: params.uri
          });
          const watcher = this._watchers.get(params.id);
          if (!watcher) {
            return;
          }
          switch (params.kind) {
            case "create":
              watcher.onDidCreate.fire(URI2.parse(params.uri));
              return;
            case "change":
              watcher.onDidChange.fire(URI2.parse(params.uri));
              return;
            case "delete":
              watcher.onDidDelete.fire(URI2.parse(params.uri));
              return;
          }
        });
      }
      connection;
      config;
      documents;
      notebooks;
      logger;
      _onDidCreateMarkdownDocument = new import_vscode_languageserver_protocol5.Emitter();
      onDidCreateMarkdownDocument = this._onDidCreateMarkdownDocument.event;
      _onDidChangeMarkdownDocument = new import_vscode_languageserver_protocol5.Emitter();
      onDidChangeMarkdownDocument = this._onDidChangeMarkdownDocument.event;
      _onDidDeleteMarkdownDocument = new import_vscode_languageserver_protocol5.Emitter();
      onDidDeleteMarkdownDocument = this._onDidDeleteMarkdownDocument.event;
      _documentCache = new ResourceMap2();
      _utf8Decoder = new TextDecoder("utf-8");
      _watcherPool = 0;
      _watchers = /* @__PURE__ */new Map();
      listen() {
        this.connection.workspace.onDidChangeWorkspaceFolders(async () => {
          this.workspaceFolders = ((await this.connection.workspace.getWorkspaceFolders()) ?? []).map(x => URI2.parse(x.uri));
        });
      }
      _workspaceFolders = [];
      get workspaceFolders() {
        return this._workspaceFolders;
      }
      set workspaceFolders(value) {
        this._workspaceFolders = value;
      }
      async getAllMarkdownDocuments() {
        const openTextDocumentResults = this.documents.all().filter(doc => this.isRelevantMarkdownDocument(doc));
        const allDocs = new ResourceMap2();
        for (const doc of openTextDocumentResults) {
          allDocs.set(URI2.parse(doc.uri), doc);
        }
        const maxConcurrent = 20;
        const limiter = new Limiter2(maxConcurrent);
        const resources = await this.connection.sendRequest(findMarkdownFilesInWorkspace, {});
        await Promise.all(resources.map(strResource => {
          return limiter.queue(async () => {
            const resource = URI2.parse(strResource);
            if (allDocs.has(resource)) {
              return;
            }
            const doc = await this.openMarkdownDocument(resource);
            if (doc) {
              allDocs.set(resource, doc);
            }
            return doc;
          });
        }));
        return allDocs.values();
      }
      hasMarkdownDocument(resource) {
        return !!this.documents.get(resource.toString());
      }
      async openMarkdownDocument(resource) {
        const existing = this._documentCache.get(resource);
        if (existing) {
          return existing;
        }
        const matchingDocument = this.documents.get(resource.toString());
        if (matchingDocument) {
          let entry = this._documentCache.get(resource);
          if (entry) {
            entry.setInMemoryDoc(matchingDocument);
          } else {
            entry = new VsCodeDocument(resource.toString(), {
              inMemoryDoc: matchingDocument
            });
            this._documentCache.set(resource, entry);
          }
          return entry;
        }
        return this.openMarkdownDocumentFromFs(resource);
      }
      async openMarkdownDocumentFromFs(resource) {
        if (!looksLikeMarkdownPath(this.config, resource)) {
          return void 0;
        }
        try {
          const response = await this.connection.sendRequest(fs_readFile, {
            uri: resource.toString()
          });
          const bytes = new Uint8Array(response);
          const text = this._utf8Decoder.decode(bytes);
          const doc = new VsCodeDocument(resource.toString(), {
            onDiskDoc: TextDocument.create(resource.toString(), "markdown", 0, text)
          });
          this._documentCache.set(resource, doc);
          return doc;
        } catch (e) {
          return void 0;
        }
      }
      async stat(resource) {
        this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.stat", {
          resource: resource.toString()
        });
        if (this._documentCache.has(resource)) {
          return {
            isDirectory: false
          };
        }
        return this.statBypassingCache(resource);
      }
      async statBypassingCache(resource) {
        const uri2 = resource.toString();
        if (this.documents.get(uri2)) {
          return {
            isDirectory: false
          };
        }
        const fsResult = await this.connection.sendRequest(fs_stat, {
          uri: uri2
        });
        return fsResult ?? void 0;
      }
      async readDirectory(resource) {
        this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.readDir", {
          resource: resource.toString()
        });
        return this.connection.sendRequest(fs_readDirectory, {
          uri: resource.toString()
        });
      }
      getContainingDocument(resource) {
        if (resource.scheme === Schemes2.notebookCell) {
          const nb = this.notebooks.findNotebookDocumentForCell(resource.toString());
          if (nb) {
            return {
              uri: URI2.parse(nb.uri),
              children: nb.cells.map(cell => ({
                uri: URI2.parse(cell.document)
              }))
            };
          }
        }
        return void 0;
      }
      watchFile(resource, options) {
        const id = this._watcherPool++;
        this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.watchFile", {
          id,
          resource: resource.toString()
        });
        const entry = {
          resource,
          options,
          onDidCreate: new import_vscode_languageserver_protocol5.Emitter(),
          onDidChange: new import_vscode_languageserver_protocol5.Emitter(),
          onDidDelete: new import_vscode_languageserver_protocol5.Emitter()
        };
        this._watchers.set(id, entry);
        this.connection.sendRequest(fs_watcher_create, {
          id,
          uri: resource.toString(),
          options,
          watchParentDirs: true
        });
        return {
          onDidCreate: entry.onDidCreate.event,
          onDidChange: entry.onDidChange.event,
          onDidDelete: entry.onDidDelete.event,
          dispose: () => {
            this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.disposeWatcher", {
              id,
              resource: resource.toString()
            });
            this.connection.sendRequest(fs_watcher_delete, {
              id
            });
            this._watchers.delete(id);
          }
        };
      }
      isRelevantMarkdownDocument(doc) {
        return isMarkdownFile(doc) && URI2.parse(doc.uri).scheme !== "vscode-bulkeditpreview";
      }
      doDeleteDocument(uri2) {
        this.logger.log(LogLevel.Trace, "VsCodeClientWorkspace.deleteDocument", {
          document: uri2.toString()
        });
        this._documentCache.delete(uri2);
        this._onDidDeleteMarkdownDocument.fire(uri2);
      }
    };
  }
});

// src/server.ts
async function startVsCodeServer(connection2) {
  const configurationManager = new ConfigurationManager(connection2);
  const logger = new LogFunctionLogger(connection2.console.log.bind(connection2.console), configurationManager);
  const parser = new class {
    slugifier = githubSlugifier;
    tokenize(document) {
      return connection2.sendRequest(parse2, {
        uri: document.uri,
        // Clients won't be able to read temp documents.
        // Send along the full text for parsing.
        text: document.version < 0 ? document.getText() : void 0
      });
    }
  }();
  const documents = new import_vscode_languageserver.TextDocuments(TextDocument);
  const notebooks = new import_vscode_languageserver.NotebookDocuments(documents);
  const workspaceFactory = ({
    connection: connection3,
    config: config2,
    workspaceFolders
  }) => {
    const workspace = new VsCodeClientWorkspace(connection3, config2, documents, notebooks, logger);
    workspace.workspaceFolders = (workspaceFolders ?? []).map(x => URI2.parse(x.uri));
    return workspace;
  };
  return startServer(connection2, {
    documents,
    notebooks,
    configurationManager,
    logger,
    parser,
    workspaceFactory
  });
}
async function startServer(connection2, serverConfig) {
  const {
    documents,
    notebooks
  } = serverConfig;
  let mdLs;
  connection2.onInitialize(params => {
    const initOptions = params.initializationOptions;
    const mdConfig = getLsConfiguration2(initOptions ?? {});
    const workspace = serverConfig.workspaceFactory({
      connection: connection2,
      config: mdConfig,
      workspaceFolders: params.workspaceFolders
    });
    mdLs = createLanguageService({
      workspace,
      parser: serverConfig.parser,
      logger: serverConfig.logger,
      ...mdConfig,
      get preferredMdPathExtensionStyle() {
        switch (serverConfig.configurationManager.getSettings()?.markdown.preferredMdPathExtensionStyle) {
          case "includeExtension":
            return PreferredMdPathExtensionStyle.includeExtension;
          case "removeExtension":
            return PreferredMdPathExtensionStyle.removeExtension;
          case "auto":
          default:
            return PreferredMdPathExtensionStyle.auto;
        }
      }
    });
    registerCompletionsSupport(connection2, documents, mdLs, serverConfig.configurationManager);
    registerDocumentHighlightSupport(connection2, documents, mdLs, serverConfig.configurationManager);
    registerValidateSupport(connection2, workspace, documents, mdLs, serverConfig.configurationManager, serverConfig.logger);
    return {
      capabilities: {
        diagnosticProvider: {
          documentSelector: null,
          identifier: "markdown",
          interFileDependencies: true,
          workspaceDiagnostics: false
        },
        codeActionProvider: {
          resolveProvider: true,
          codeActionKinds: [organizeLinkDefKind, "quickfix", "refactor"]
        },
        definitionProvider: true,
        documentLinkProvider: {
          resolveProvider: true
        },
        documentSymbolProvider: true,
        foldingRangeProvider: true,
        hoverProvider: true,
        referencesProvider: true,
        renameProvider: {
          prepareProvider: true
        },
        selectionRangeProvider: true,
        workspaceSymbolProvider: true,
        workspace: {
          workspaceFolders: {
            supported: true,
            changeNotifications: true
          }
        }
      }
    };
  });
  connection2.onDocumentLinks(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return [];
    }
    return mdLs.getDocumentLinks(document, token);
  });
  connection2.onDocumentLinkResolve(async (link, token) => {
    return mdLs.resolveDocumentLink(link, token);
  });
  connection2.onDocumentSymbol(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return [];
    }
    return mdLs.getDocumentSymbols(document, {
      includeLinkDefinitions: true
    }, token);
  });
  connection2.onFoldingRanges(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return [];
    }
    return mdLs.getFoldingRanges(document, token);
  });
  connection2.onSelectionRanges(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return [];
    }
    return mdLs.getSelectionRanges(document, params.positions, token);
  });
  connection2.onWorkspaceSymbol(async (params, token) => {
    return mdLs.getWorkspaceSymbols(params.query, token);
  });
  connection2.onReferences(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return [];
    }
    return mdLs.getReferences(document, params.position, params.context, token);
  });
  connection2.onDefinition(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return void 0;
    }
    return mdLs.getDefinition(document, params.position, token);
  });
  connection2.onPrepareRename(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return void 0;
    }
    try {
      return await mdLs.prepareRename(document, params.position, token);
    } catch (e) {
      if (e instanceof RenameNotSupportedAtLocationError) {
        throw new import_vscode_languageserver_protocol6.ResponseError(0, e.message);
      } else {
        throw e;
      }
    }
  });
  connection2.onRenameRequest(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return void 0;
    }
    return mdLs.getRenameEdit(document, params.position, params.newName, token);
  });
  connection2.onCodeAction(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return void 0;
    }
    if (params.context.only?.some(kind => kind === "source" || kind.startsWith("source."))) {
      const action = {
        title: l10n7.t("Organize link definitions"),
        kind: organizeLinkDefKind,
        data: {
          uri: document.uri
        }
      };
      return [action];
    }
    return mdLs.getCodeActions(document, params.range, params.context, token);
  });
  connection2.onCodeActionResolve(async (codeAction, token) => {
    if (codeAction.kind === organizeLinkDefKind) {
      const data = codeAction.data;
      const document = documents.get(data.uri);
      if (!document) {
        return codeAction;
      }
      const edits = (await mdLs?.organizeLinkDefinitions(document, {
        removeUnused: true
      }, token)) || [];
      codeAction.edit = {
        changes: {
          [data.uri]: edits
        }
      };
      return codeAction;
    }
    return codeAction;
  });
  connection2.onHover(async (params, token) => {
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return null;
    }
    return mdLs.getHover(document, params.position, token);
  });
  connection2.onRequest(getReferencesToFileInWorkspace, async (params, token) => {
    return mdLs.getFileReferences(URI2.parse(params.uri), token);
  });
  connection2.onRequest(getEditForFileRenames, async (params, token) => {
    const result = await mdLs.getRenameFilesInWorkspaceEdit(params.map(x => ({
      oldUri: URI2.parse(x.oldUri),
      newUri: URI2.parse(x.newUri)
    })), token);
    if (!result) {
      return result;
    }
    return {
      edit: result.edit,
      participatingRenames: result.participatingRenames.map(rename => ({
        oldUri: rename.oldUri.toString(),
        newUri: rename.newUri.toString()
      }))
    };
  });
  connection2.onRequest(prepareUpdatePastedLinks, async (params, token) => {
    const document = documents.get(params.uri);
    if (!document) {
      return void 0;
    }
    return mdLs.prepareUpdatePastedLinks(document, params.ranges, token);
  });
  connection2.onRequest(getUpdatePastedLinksEdit, async (params, token) => {
    const document = documents.get(params.pasteIntoDoc);
    if (!document) {
      return void 0;
    }
    const edits = params.edits.map(edit => TextEdit.replace(Range.create(edit.range[0].line, edit.range[0].character, edit.range[1].line, edit.range[1].character), edit.newText));
    return mdLs.getUpdatePastedLinksEdit(document, edits, params.metadata, token);
  });
  connection2.onRequest(resolveLinkTarget, async (params, token) => {
    return mdLs.resolveLinkTarget(params.linkText, URI2.parse(params.uri), token);
  });
  documents.listen(connection2);
  notebooks?.listen(connection2);
  connection2.listen();
}
function registerDynamicClientFeature(config2, isEnabled, register) {
  let registration;
  function update() {
    const settings = config2.getSettings();
    if (isEnabled(settings)) {
      if (!registration) {
        registration = register();
      }
    } else {
      registration?.then(x => x.dispose());
      registration = void 0;
    }
  }
  update();
  return config2.onDidChangeConfiguration(() => update());
}
function registerCompletionsSupport(connection2, documents, ls, config2) {
  function getIncludeWorkspaceHeaderCompletions() {
    switch (config2.getSettings()?.markdown.suggest.paths.includeWorkspaceHeaderCompletions) {
      case "onSingleOrDoubleHash":
        return IncludeWorkspaceHeaderCompletions.onSingleOrDoubleHash;
      case "onDoubleHash":
        return IncludeWorkspaceHeaderCompletions.onDoubleHash;
      case "never":
      default:
        return IncludeWorkspaceHeaderCompletions.never;
    }
  }
  connection2.onCompletion(async (params, token) => {
    const settings = config2.getSettings();
    if (!settings?.markdown.suggest.paths.enabled) {
      return [];
    }
    const document = documents.get(params.textDocument.uri);
    if (document) {
      return ls.getCompletionItems(document, params.position, {
        ...(params.context || {}),
        includeWorkspaceHeaderCompletions: getIncludeWorkspaceHeaderCompletions()
      }, token);
    }
    return [];
  });
  return registerDynamicClientFeature(config2, settings => !!settings?.markdown.suggest.paths.enabled, () => {
    const registrationOptions = {
      documentSelector: null,
      triggerCharacters: [".", "/", "#"]
    };
    return connection2.client.register(import_vscode_languageserver_protocol6.CompletionRequest.type, registrationOptions);
  });
}
function registerDocumentHighlightSupport(connection2, documents, mdLs, configurationManager) {
  connection2.onDocumentHighlight(async (params, token) => {
    const settings = configurationManager.getSettings();
    if (!settings?.markdown.occurrencesHighlight.enabled) {
      return void 0;
    }
    const document = documents.get(params.textDocument.uri);
    if (!document) {
      return void 0;
    }
    return mdLs.getDocumentHighlights(document, params.position, token);
  });
  return registerDynamicClientFeature(configurationManager, settings => !!settings?.markdown.occurrencesHighlight.enabled, () => {
    const registrationOptions = {
      documentSelector: null
    };
    return connection2.client.register(import_vscode_languageserver_protocol6.DocumentHighlightRequest.type, registrationOptions);
  });
}
var l10n7, import_vscode_languageserver, import_vscode_languageserver_protocol6, organizeLinkDefKind;
var init_server = __esm({
  "src/server.ts"() {
    "use strict";

    l10n7 = __toESM(require_main(), 1);
    import_vscode_languageserver = __toESM(require_main5(), 1);
    import_vscode_languageserver_protocol6 = __toESM(require_main4(), 1);
    init_main();
    init_main2();
    init_out();
    init_vscode_uri_default_export();
    init_config2();
    init_configuration();
    init_diagnostics2();
    init_logging2();
    init_protocol();
    init_workspace2();
    organizeLinkDefKind = "source.organizeLinkDefinitions";
  }
});

// src/node/main.ts
var main_exports2 = {};
var import_node, connection;
var init_main3 = __esm({
  "src/node/main.ts"() {
    "use strict";

    import_node = __toESM(require_node3(), 1);
    init_server();
    connection = (0, import_node.createConnection)();
    console.log = connection.console.log.bind(connection.console);
    console.error = connection.console.error.bind(connection.console);
    process.on("unhandledRejection", e => {
      connection.console.error(`Unhandled exception ${e}`);
    });
    startVsCodeServer(connection);
  }
});

// src/node/workerMain.ts
var l10n8 = __toESM(require_main(), 1);
async function setupMain() {
  const l10nLog = [];
  const i10lLocation = process.env["VSCODE_L10N_BUNDLE_LOCATION"];
  if (i10lLocation) {
    try {
      await l10n8.config({
        uri: i10lLocation
      });
      l10nLog.push(`l10n: Configured to ${i10lLocation.toString()}`);
    } catch (e) {
      l10nLog.push(`l10n: Problems loading ${i10lLocation.toString()} : ${e}`);
    }
  }
  await Promise.resolve().then(() => (init_main3(), main_exports2));
  l10nLog.forEach(console.log);
}
setupMain();