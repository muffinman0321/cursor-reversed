var init_diagnostics = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/diagnostics.js"() {
    l10n2 = __toESM(require_main6(), 1);
    import_picomatch2 = __toESM(require_picomatch2(), 1);
    lsp5 = __toESM(require_main4(), 1);
    init_logging();
    init_documentLink();
    init_position();
    init_range();
    init_textDocument();
    init_dispose();
    init_limiter();
    init_path();
    init_resourceMap();
    init_workspace();
    (function (DiagnosticLevel2) {
      DiagnosticLevel2["ignore"] = "ignore";
      DiagnosticLevel2["hint"] = "hint";
      DiagnosticLevel2["warning"] = "warning";
      DiagnosticLevel2["error"] = "error";
    })(DiagnosticLevel || (DiagnosticLevel = {}));
    (function (DiagnosticCode2) {
      DiagnosticCode2["link_noSuchReferences"] = "link.no-such-reference";
      DiagnosticCode2["link_noSuchHeaderInOwnFile"] = "link.no-such-header-in-own-file";
      DiagnosticCode2["link_noSuchFile"] = "link.no-such-file";
      DiagnosticCode2["link_noSuchHeaderInFile"] = "link.no-such-header-in-file";
      DiagnosticCode2["link_unusedDefinition"] = "link.unused-definition";
      DiagnosticCode2["link_duplicateDefinition"] = "link.duplicate-definition";
    })(DiagnosticCode || (DiagnosticCode = {}));
    FileLinkMap = class {
      #filesToLinksMap = new ResourceMap();
      constructor(links) {
        for (const link of links) {
          if (link.href.kind !== HrefKind.Internal) {
            continue;
          }
          const existingFileEntry = this.#filesToLinksMap.get(link.href.path);
          const linkData = {
            source: link.source,
            fragment: link.href.fragment
          };
          if (existingFileEntry) {
            existingFileEntry.outgoingLinks.push(linkData);
          } else {
            this.#filesToLinksMap.set(link.href.path, {
              outgoingLinks: [linkData]
            });
          }
        }
      }
      get size() {
        return this.#filesToLinksMap.size;
      }
      entries() {
        return this.#filesToLinksMap.entries();
      }
    };
    DiagnosticComputer = class {
      #configuration;
      #workspace;
      #linkProvider;
      #tocProvider;
      #logger;
      constructor(configuration, workspace, linkProvider, tocProvider, logger) {
        this.#configuration = configuration;
        this.#workspace = workspace;
        this.#linkProvider = linkProvider;
        this.#tocProvider = tocProvider;
        this.#logger = logger;
      }
      async compute(doc, options, token) {
        this.#logger.log(LogLevel.Debug, "DiagnosticComputer.compute", {
          document: doc.uri,
          version: doc.version
        });
        const {
          links,
          definitions
        } = await this.#linkProvider.getLinks(doc);
        const statCache = new ResourceMap();
        if (token.isCancellationRequested) {
          return {
            links,
            diagnostics: [],
            statCache
          };
        }
        statCache.set(getDocUri(doc), {
          exists: true
        });
        const diagnostics = (await Promise.all([this.#validateFileLinks(options, links, statCache, token), this.#validateFragmentLinks(doc, options, links, token), Array.from(this.#validateReferenceLinks(options, links, definitions)), Array.from(this.#validateUnusedLinkDefinitions(options, links)), Array.from(this.#validateDuplicateLinkDefinitions(options, links))])).flat();
        this.#logger.log(LogLevel.Trace, "DiagnosticComputer.compute finished", {
          document: doc.uri,
          version: doc.version,
          diagnostics
        });
        return {
          links,
          statCache,
          diagnostics
        };
      }
      async #validateFragmentLinks(doc, options, links, token) {
        const severity = toSeverity(options.validateFragmentLinks);
        if (typeof severity === "undefined") {
          return [];
        }
        const toc = await this.#tocProvider.getForDocument(doc, {
          includeHtmlIds: true
        });
        if (token.isCancellationRequested) {
          return [];
        }
        const diagnostics = [];
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && link.source.hrefText.startsWith("#") && isSameResource(link.href.path, getDocUri(doc)) && link.href.fragment && !toc.lookByLink({
            isAngleBracketLink: link.source.isAngleBracketLink,
            fragment: link.href.fragment
          })) {
            if (parseLocationInfoFromFragment(link.href.fragment)) {
              continue;
            }
            if (!this.#isIgnoredLink(options, link.source.hrefText)) {
              diagnostics.push({
                code: DiagnosticCode.link_noSuchHeaderInOwnFile,
                message: l10n2.t("No header found: '{0}'", link.href.fragment),
                range: link.source.hrefRange,
                severity,
                data: {
                  hrefText: link.source.hrefText
                }
              });
            }
          }
        }
        return diagnostics;
      }
      *#validateReferenceLinks(options, links, definitions) {
        const severity = toSeverity(options.validateReferences);
        if (typeof severity === "undefined") {
          return [];
        }
        for (const link of links) {
          if (link.href.kind === HrefKind.Reference && !definitions.lookup(link.href.ref)) {
            yield {
              code: DiagnosticCode.link_noSuchReferences,
              message: l10n2.t("No link definition found: '{0}'", link.href.ref),
              range: link.source.hrefRange,
              severity,
              data: {
                ref: link.href.ref
              }
            };
          }
        }
      }
      *#validateUnusedLinkDefinitions(options, links) {
        const errorSeverity = toSeverity(options.validateUnusedLinkDefinitions);
        if (typeof errorSeverity === "undefined") {
          return;
        }
        const usedRefs = new ReferenceLinkMap();
        for (const link of links) {
          if (link.kind === MdLinkKind.Link && link.href.kind === HrefKind.Reference) {
            usedRefs.set(link.href.ref, true);
          }
        }
        for (const link of links) {
          if (link.kind === MdLinkKind.Definition && !usedRefs.lookup(link.ref.text)) {
            yield {
              code: DiagnosticCode.link_unusedDefinition,
              message: l10n2.t("Link definition is unused"),
              range: link.source.range,
              severity: errorSeverity,
              tags: [lsp5.DiagnosticTag.Unnecessary],
              data: link
            };
          }
        }
      }
      *#validateDuplicateLinkDefinitions(options, links) {
        const errorSeverity = toSeverity(options.validateDuplicateLinkDefinitions);
        if (typeof errorSeverity === "undefined") {
          return;
        }
        const definitionMultiMap = /* @__PURE__ */new Map();
        for (const link of links) {
          if (link.kind === MdLinkKind.Definition) {
            const existing = definitionMultiMap.get(link.ref.text);
            if (existing) {
              existing.push(link);
            } else {
              definitionMultiMap.set(link.ref.text, [link]);
            }
          }
        }
        for (const [ref, defs] of definitionMultiMap) {
          if (defs.length <= 1) {
            continue;
          }
          for (const duplicateDef of defs) {
            yield {
              code: DiagnosticCode.link_duplicateDefinition,
              message: l10n2.t("Link definition for '{0}' already exists", ref),
              range: duplicateDef.ref.range,
              severity: errorSeverity,
              relatedInformation: defs.filter(x => x !== duplicateDef).map(def => lsp5.DiagnosticRelatedInformation.create({
                uri: def.source.resource.toString(),
                range: def.ref.range
              }, l10n2.t("Link is also defined here"))),
              data: duplicateDef
            };
          }
        }
      }
      async #validateFileLinks(options, links, statCache, token) {
        const pathErrorSeverity = toSeverity(options.validateFileLinks);
        if (typeof pathErrorSeverity === "undefined") {
          return [];
        }
        const fragmentErrorSeverity = toSeverity(typeof options.validateMarkdownFileLinkFragments === "undefined" ? options.validateFragmentLinks : options.validateMarkdownFileLinkFragments);
        const linkSet = new FileLinkMap(links.filter(link => !link.source.hrefText.startsWith("#")));
        if (linkSet.size === 0) {
          return [];
        }
        const limiter = new Limiter(10);
        const diagnostics = [];
        await Promise.all(Array.from(linkSet.entries()).map(([path4, {
          outgoingLinks: links2
        }]) => {
          return limiter.queue(async () => {
            if (token.isCancellationRequested) {
              return;
            }
            const resolvedHrefPath = await statLinkToMarkdownFile(this.#configuration, this.#workspace, path4, statCache);
            if (token.isCancellationRequested) {
              return;
            }
            if (!resolvedHrefPath) {
              for (const link of links2) {
                if (!this.#isIgnoredLink(options, link.source.hrefPathText)) {
                  diagnostics.push({
                    code: DiagnosticCode.link_noSuchFile,
                    message: l10n2.t("File does not exist at path: {0}", path4.fsPath),
                    range: link.source.hrefRange,
                    severity: pathErrorSeverity,
                    data: {
                      fsPath: path4.fsPath,
                      hrefText: link.source.hrefPathText
                    }
                  });
                }
              }
            } else if (typeof fragmentErrorSeverity !== "undefined" && this.#isMarkdownPath(resolvedHrefPath)) {
              const fragmentLinks = links2.filter(x => x.fragment);
              if (fragmentLinks.length) {
                const toc = await this.#tocProvider.get(resolvedHrefPath, {
                  includeHtmlIds: true
                });
                if (token.isCancellationRequested) {
                  return;
                }
                for (const link of fragmentLinks) {
                  if (parseLocationInfoFromFragment(link.fragment)) {
                    continue;
                  }
                  if (!(toc && toc.lookByLink({
                    isAngleBracketLink: link.source.isAngleBracketLink,
                    fragment: link.fragment
                  })) && !this.#isIgnoredLink(options, link.source.hrefPathText) && !this.#isIgnoredLink(options, link.source.hrefText)) {
                    const range = (link.source.hrefFragmentRange && modifyRange(link.source.hrefFragmentRange, translatePosition(link.source.hrefFragmentRange.start, {
                      characterDelta: -1
                    }), void 0)) ?? link.source.hrefRange;
                    diagnostics.push({
                      code: DiagnosticCode.link_noSuchHeaderInFile,
                      message: l10n2.t("Header does not exist in file: {0}", link.fragment),
                      range,
                      severity: fragmentErrorSeverity,
                      data: {
                        fragment: link.fragment,
                        hrefText: link.source.hrefText
                      }
                    });
                  }
                }
              }
            }
          });
        }));
        return diagnostics;
      }
      #isMarkdownPath(resolvedHrefPath) {
        return this.#workspace.hasMarkdownDocument(resolvedHrefPath) || looksLikeMarkdownUri(this.#configuration, resolvedHrefPath);
      }
      #isIgnoredLink(options, link) {
        return options.ignoreLinks.some(glob => import_picomatch2.default.isMatch(link, glob));
      }
    };
    FileLinkState = class extends Disposable {
      #onDidChangeLinkedToFile = this._register(new lsp5.Emitter());
      /**
       * Event fired with a list of document uri when one of the links in the document changes
       */
      onDidChangeLinkedToFile = this.#onDidChangeLinkedToFile.event;
      #linkedToFile = new ResourceMap();
      #workspace;
      #logger;
      constructor(workspace, logger) {
        super();
        this.#workspace = workspace;
        this.#logger = logger;
      }
      dispose() {
        super.dispose();
        for (const entry of this.#linkedToFile.values()) {
          entry.watcher.dispose();
        }
        this.#linkedToFile.clear();
      }
      /**
       * Set the known links in a markdown document, adding and removing file watchers as needed
       */
      updateLinksForDocument(document, links, statCache) {
        const linkedToResource = new Set(links.filter(link => link.href.kind === HrefKind.Internal).map(link => ({
          path: link.href.path,
          exists: !!statCache.get(link.href.path)?.exists
        })));
        for (const entry of this.#linkedToFile.values()) {
          entry.documents.delete(document);
        }
        for (const {
          path: path4,
          exists
        } of linkedToResource) {
          let entry = this.#linkedToFile.get(path4);
          if (!entry) {
            entry = {
              watcher: this.#startWatching(path4),
              documents: new ResourceMap(),
              exists
            };
            this.#linkedToFile.set(path4, entry);
          }
          entry.documents.set(document, document);
        }
        for (const [key, value] of this.#linkedToFile) {
          if (value.documents.size === 0) {
            value.watcher.dispose();
            this.#linkedToFile.delete(key);
          }
        }
      }
      deleteDocument(resource) {
        this.updateLinksForDocument(resource, [], new ResourceMap());
      }
      tryStatFileLink(link) {
        const entry = this.#linkedToFile.get(link);
        if (!entry) {
          return void 0;
        }
        return {
          exists: entry.exists
        };
      }
      #startWatching(path4) {
        const watcher = this.#workspace.watchFile(path4, {
          ignoreChange: true
        });
        const deleteReg = watcher.onDidDelete(resource => this.#onLinkedResourceChanged(resource, false));
        const createReg = watcher.onDidCreate(resource => this.#onLinkedResourceChanged(resource, true));
        return {
          dispose: () => {
            watcher.dispose();
            deleteReg.dispose();
            createReg.dispose();
          }
        };
      }
      #onLinkedResourceChanged(resource, exists) {
        this.#logger.log(LogLevel.Trace, "FileLinkState.onLinkedResourceChanged", {
          resource,
          exists
        });
        const entry = this.#linkedToFile.get(resource);
        if (entry) {
          entry.exists = exists;
          this.#onDidChangeLinkedToFile.fire({
            changedResource: resource,
            linkingFiles: entry.documents.values(),
            exists
          });
        }
      }
    };
    DiagnosticsManager = class extends Disposable {
      #computer;
      #linkWatcher;
      #onLinkedToFileChanged = this._register(new lsp5.Emitter());
      onLinkedToFileChanged = this.#onLinkedToFileChanged.event;
      constructor(configuration, workspace, linkProvider, tocProvider, logger) {
        super();
        const linkWatcher = new FileLinkState(workspace, logger);
        this.#linkWatcher = this._register(linkWatcher);
        this._register(this.#linkWatcher.onDidChangeLinkedToFile(e => {
          logger.log(LogLevel.Trace, "DiagnosticsManager.onDidChangeLinkedToFile", {
            resource: e.changedResource
          });
          this.#onLinkedToFileChanged.fire({
            changedResource: e.changedResource,
            linkingResources: Array.from(e.linkingFiles)
          });
        }));
        const stateCachedWorkspace = new Proxy(workspace, {
          get(target, p, receiver) {
            if (p !== "stat") {
              const value = Reflect.get(target, p, receiver);
              return typeof value === "function" ? value.bind(workspace) : value;
            }
            return async function (resource) {
              const stat = linkWatcher.tryStatFileLink(resource);
              if (stat) {
                if (stat.exists) {
                  return {
                    isDirectory: false
                  };
                } else {
                  return void 0;
                }
              }
              return workspace.stat.call(this === receiver ? target : this, resource);
            };
          }
        });
        this.#computer = new DiagnosticComputer(configuration, stateCachedWorkspace, linkProvider, tocProvider, logger);
        this._register(workspace.onDidDeleteMarkdownDocument(uri2 => {
          this.#linkWatcher.deleteDocument(uri2);
        }));
      }
      async computeDiagnostics(doc, options, token) {
        const results = await this.#computer.compute(doc, options, token);
        if (token.isCancellationRequested) {
          return [];
        }
        this.#linkWatcher.updateLinksForDocument(getDocUri(doc), results.links, results.statCache);
        return results.diagnostics;
      }
      disposeDocumentResources(uri2) {
        this.#linkWatcher.deleteDocument(uri2);
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/removeLinkDefinition.js
var l10n3, lsp6, MdRemoveLinkDefinitionCodeActionProvider;
var init_removeLinkDefinition = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/removeLinkDefinition.js"() {
    l10n3 = __toESM(require_main6(), 1);
    lsp6 = __toESM(require_main4(), 1);
    init_range();
    init_textDocument();
    init_editBuilder();
    init_diagnostics();
    init_util();
    MdRemoveLinkDefinitionCodeActionProvider = class _MdRemoveLinkDefinitionCodeActionProvider {
      static #removeUnusedDefTitle = l10n3.t("Remove unused link definition");
      static #removeDuplicateDefTitle = l10n3.t("Remove duplicate link definition");
      *getActions(doc, range, context) {
        if (!this.#isEnabled(context)) {
          return;
        }
        const unusedDiagnosticLines = /* @__PURE__ */new Set();
        for (const diag of context.diagnostics) {
          if (diag.code === DiagnosticCode.link_unusedDefinition && diag.data && rangeIntersects(diag.range, range)) {
            const link = diag.data;
            yield this.#getRemoveDefinitionAction(doc, link, _MdRemoveLinkDefinitionCodeActionProvider.#removeUnusedDefTitle);
            unusedDiagnosticLines.add(link.source.range.start.line);
          }
        }
        for (const diag of context.diagnostics) {
          if (diag.code === DiagnosticCode.link_duplicateDefinition && diag.data && rangeIntersects(diag.range, range)) {
            const link = diag.data;
            if (!unusedDiagnosticLines.has(link.source.range.start.line)) {
              yield this.#getRemoveDefinitionAction(doc, link, _MdRemoveLinkDefinitionCodeActionProvider.#removeDuplicateDefTitle);
            }
          }
        }
      }
      #isEnabled(context) {
        if (typeof context.only === "undefined") {
          return true;
        }
        return context.only.some(kind => codeActionKindContains(lsp6.CodeActionKind.QuickFix, kind));
      }
      #getRemoveDefinitionAction(doc, definition, title) {
        const builder = new WorkspaceEditBuilder();
        const range = definition.source.range;
        builder.replace(getDocUri(doc), lsp6.Range.create(range.start.line, 0, range.start.line + 1, 0), "");
        return {
          title,
          kind: lsp6.CodeActionKind.QuickFix,
          edit: builder.getEdit()
        };
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/definitions.js
var MdDefinitionProvider;
var init_definitions = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/definitions.js"() {
    init_documentLink();
    init_range();
    init_workspace();
    MdDefinitionProvider = class {
      #configuration;
      #workspace;
      #tocProvider;
      #linkCache;
      constructor(configuration, workspace, tocProvider, linkCache) {
        this.#configuration = configuration;
        this.#workspace = workspace;
        this.#tocProvider = tocProvider;
        this.#linkCache = linkCache;
      }
      async provideDefinition(document, position, token) {
        const toc = await this.#tocProvider.getForDocument(document);
        if (token.isCancellationRequested) {
          return [];
        }
        const entryAtPosition = toc.entries.find(entry => rangeContains(entry.declarationLocation.range, position));
        if (entryAtPosition) {
          return entryAtPosition.declarationLocation;
        }
        return this.#getDefinitionOfLinkAtPosition(document, position, token);
      }
      async #getDefinitionOfLinkAtPosition(document, position, token) {
        const docLinks = (await this.#linkCache.getForDocs([document]))[0];
        for (const link of docLinks) {
          if (link.kind === MdLinkKind.Definition && rangeContains(link.ref.range, position)) {
            return this.#getDefinitionOfRef(link.ref.text, docLinks);
          }
          if (rangeContains(link.source.hrefRange, position)) {
            return this.#getDefinitionOfLink(link, docLinks, token);
          }
        }
        return void 0;
      }
      async #getDefinitionOfLink(sourceLink, allLinksInFile, token) {
        if (sourceLink.href.kind === HrefKind.Reference) {
          return this.#getDefinitionOfRef(sourceLink.href.ref, allLinksInFile);
        }
        if (sourceLink.href.kind === HrefKind.External || !sourceLink.href.fragment) {
          return void 0;
        }
        const resolvedResource = await statLinkToMarkdownFile(this.#configuration, this.#workspace, sourceLink.href.path);
        if (!resolvedResource || token.isCancellationRequested) {
          return void 0;
        }
        const toc = await this.#tocProvider.get(resolvedResource);
        return toc?.lookupByFragment(sourceLink.href.fragment)?.declarationLocation;
      }
      #getDefinitionOfRef(ref, allLinksInFile) {
        const allDefinitions = new LinkDefinitionSet(allLinksInFile);
        const def = allDefinitions.lookup(ref);
        return def ? {
          range: def.source.range,
          uri: def.source.resource.toString()
        } : void 0;
      }
    };
  }
});