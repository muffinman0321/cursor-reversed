var init_references = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/references.js"() {
    init_logging();
    init_documentLink();
    init_position();
    init_range();
    init_textDocument();
    init_dispose();
    init_path();
    init_workspace();
    (function (MdReferenceKind2) {
      MdReferenceKind2[MdReferenceKind2["Link"] = 1] = "Link";
      MdReferenceKind2[MdReferenceKind2["Header"] = 2] = "Header";
      MdReferenceKind2[MdReferenceKind2["HtmlId"] = 3] = "HtmlId";
    })(MdReferenceKind || (MdReferenceKind = {}));
    MdReferencesProvider = class extends Disposable {
      #configuration;
      #parser;
      #workspace;
      #tocProvider;
      #linkCache;
      #logger;
      constructor(configuration, parser, workspace, tocProvider, linkCache, logger) {
        super();
        this.#configuration = configuration;
        this.#parser = parser;
        this.#workspace = workspace;
        this.#tocProvider = tocProvider;
        this.#linkCache = linkCache;
        this.#logger = logger;
      }
      async provideReferences(document, position, context, token) {
        const allRefs = await this.getReferencesAtPosition(document, position, token);
        return allRefs.filter(ref => context.includeDeclaration || !ref.isDefinition).map(ref => ref.location);
      }
      async getReferencesAtPosition(document, position, token) {
        this.#logger.log(LogLevel.Debug, "ReferencesProvider.getReferencesAtPosition", {
          document: document.uri,
          version: document.version
        });
        const toc = await this.#tocProvider.getForDocument(document, {
          includeHtmlIds: true
        });
        if (token.isCancellationRequested) {
          return [];
        }
        const header = toc.entries.find(entry => rangeContains(entry.declarationLocation.range, position));
        if (header) {
          if (header.kind === "header") {
            return this.#getReferencesToHeader(document, header, token);
          } else if (header.kind === "html-id") {
            return this.#getReferencesToHtmlId(document, header, token);
          } else {
            return [];
          }
        } else {
          return this.#getReferencesToLinkAtPosition(document, position, token);
        }
      }
      async getReferencesToFileInWorkspace(resource, token) {
        this.#logger.log(LogLevel.Debug, "ReferencesProvider.getAllReferencesToFileInWorkspace", {
          resource
        });
        const allLinksInWorkspace = await this.#getAllLinksInWorkspace();
        if (token.isCancellationRequested) {
          return [];
        }
        return Array.from(this.#findLinksToFile(resource, allLinksInWorkspace, void 0));
      }
      async #getReferencesToHeader(document, header, token) {
        const links = await this.#getAllLinksInWorkspace();
        if (token.isCancellationRequested) {
          return [];
        }
        const references = [];
        references.push({
          kind: MdReferenceKind.Header,
          isTriggerLocation: true,
          isDefinition: true,
          location: header.declarationLocation,
          header
        });
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && looksLikePathToResource(this.#configuration, link.href.path, getDocUri(document)) && this.#parser.slugifier.fromFragment(link.href.fragment).equals(header.slug)) {
            references.push({
              kind: MdReferenceKind.Link,
              isTriggerLocation: false,
              isDefinition: false,
              link,
              location: {
                uri: link.source.resource.toString(),
                range: link.source.hrefRange
              }
            });
          }
        }
        return references;
      }
      async #getReferencesToHtmlId(document, htmlId, token) {
        const links = await this.#getAllLinksInWorkspace();
        if (token.isCancellationRequested) {
          return [];
        }
        const references = [];
        references.push({
          kind: MdReferenceKind.HtmlId,
          isTriggerLocation: true,
          isDefinition: true,
          location: htmlId.declarationLocation,
          htmlId
        });
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && looksLikePathToResource(this.#configuration, link.href.path, getDocUri(document)) && this.#parser.slugifier.fromFragment(link.href.fragment).equals(htmlId.slug)) {
            references.push({
              kind: MdReferenceKind.Link,
              isTriggerLocation: false,
              isDefinition: false,
              link,
              location: {
                uri: link.source.resource.toString(),
                range: link.source.hrefRange
              }
            });
          }
        }
        return references;
      }
      async #getReferencesToLinkAtPosition(document, position, token) {
        const docLinks = (await this.#linkCache.getForDocs([document]))[0];
        if (token.isCancellationRequested) {
          return [];
        }
        for (const link of docLinks) {
          if (link.kind === MdLinkKind.Definition) {
            if (rangeContains(link.ref.range, position)) {
              return Array.from(this.#getReferencesToLinkReference(docLinks, link.ref.text, {
                resource: getDocUri(document),
                range: link.ref.range
              }));
            } else if (rangeContains(link.source.hrefRange, position)) {
              return this.#getReferencesToLink(docLinks, link, position, token);
            }
          } else {
            if (rangeContains(link.source.hrefRange, position)) {
              return this.#getReferencesToLink(docLinks, link, position, token);
            }
          }
        }
        return [];
      }
      async #getReferencesToLink(docLinks, sourceLink, triggerPosition, token) {
        if (sourceLink.href.kind === HrefKind.Reference) {
          return Array.from(this.#getReferencesToLinkReference(docLinks, sourceLink.href.ref, {
            resource: sourceLink.source.resource,
            range: sourceLink.source.hrefRange
          }));
        }
        const allLinksInWorkspace = await this.#getAllLinksInWorkspace();
        if (token.isCancellationRequested) {
          return [];
        }
        if (sourceLink.href.kind === HrefKind.External) {
          const references2 = [];
          for (const link of allLinksInWorkspace) {
            if (link.href.kind === HrefKind.External && isSameResource(link.href.uri, sourceLink.href.uri)) {
              const isTriggerLocation = sourceLink.source.resource.fsPath === link.source.resource.fsPath && areRangesEqual(sourceLink.source.hrefRange, link.source.hrefRange);
              references2.push({
                kind: MdReferenceKind.Link,
                isTriggerLocation,
                isDefinition: false,
                link,
                location: {
                  uri: link.source.resource.toString(),
                  range: link.source.hrefRange
                }
              });
            }
          }
          return references2;
        }
        const resolvedResource = await statLinkToMarkdownFile(this.#configuration, this.#workspace, sourceLink.href.path);
        if (token.isCancellationRequested) {
          return [];
        }
        const references = [];
        if (resolvedResource && this.#isMarkdownPath(resolvedResource) && sourceLink.href.fragment && sourceLink.source.hrefFragmentRange && rangeContains(sourceLink.source.hrefFragmentRange, triggerPosition)) {
          const toc = await this.#tocProvider.get(resolvedResource, {
            includeHtmlIds: true
          });
          const entry = toc?.lookupByFragment(sourceLink.href.fragment);
          if (entry && entry.kind === "header") {
            references.push({
              kind: MdReferenceKind.Header,
              isTriggerLocation: false,
              isDefinition: true,
              location: entry.declarationLocation,
              header: entry
            });
          } else if (entry && entry.kind === "html-id") {
            references.push({
              kind: MdReferenceKind.HtmlId,
              isTriggerLocation: false,
              isDefinition: true,
              location: entry.declarationLocation,
              htmlId: entry
            });
          }
          for (const link of allLinksInWorkspace) {
            if (link.href.kind !== HrefKind.Internal || !looksLikePathToResource(this.#configuration, link.href.path, resolvedResource)) {
              continue;
            }
            if (this.#parser.slugifier.fromHeading(link.href.fragment).equals(this.#parser.slugifier.fromHeading(sourceLink.href.fragment))) {
              const isTriggerLocation = sourceLink.source.resource.fsPath === link.source.resource.fsPath && areRangesEqual(sourceLink.source.hrefRange, link.source.hrefRange);
              references.push({
                kind: MdReferenceKind.Link,
                isTriggerLocation,
                isDefinition: false,
                link,
                location: {
                  uri: link.source.resource.toString(),
                  range: link.source.hrefRange
                }
              });
            }
          }
        } else {
          references.push(...this.#findLinksToFile(resolvedResource ?? sourceLink.href.path, allLinksInWorkspace, sourceLink));
        }
        return references;
      }
      async #getAllLinksInWorkspace() {
        return (await this.#linkCache.values()).flat();
      }
      #isMarkdownPath(resolvedHrefPath) {
        return this.#workspace.hasMarkdownDocument(resolvedHrefPath) || looksLikeMarkdownUri(this.#configuration, resolvedHrefPath);
      }
      *#findLinksToFile(resource, links, sourceLink) {
        for (const link of links) {
          if (link.href.kind !== HrefKind.Internal || !looksLikePathToResource(this.#configuration, link.href.path, resource)) {
            continue;
          }
          if (link.source.hrefText.startsWith("#") && link.source.resource.fsPath === resource.fsPath) {
            continue;
          }
          const isTriggerLocation = !!sourceLink && sourceLink.source.resource.fsPath === link.source.resource.fsPath && areRangesEqual(sourceLink.source.hrefRange, link.source.hrefRange);
          const pathRange = this.#getPathRange(link);
          yield {
            kind: MdReferenceKind.Link,
            isTriggerLocation,
            isDefinition: false,
            link,
            location: {
              uri: link.source.resource.toString(),
              range: pathRange
            }
          };
        }
      }
      *#getReferencesToLinkReference(allLinks, refToFind, from) {
        for (const link of allLinks) {
          let ref;
          if (link.kind === MdLinkKind.Definition) {
            ref = link.ref.text;
          } else if (link.href.kind === HrefKind.Reference) {
            ref = link.href.ref;
          } else {
            continue;
          }
          if (ref === refToFind && link.source.resource.fsPath === from.resource.fsPath) {
            const isTriggerLocation = from.resource.fsPath === link.source.resource.fsPath && (link.href.kind === HrefKind.Reference && areRangesEqual(from.range, link.source.hrefRange) || link.kind === MdLinkKind.Definition && areRangesEqual(from.range, link.ref.range));
            const pathRange = this.#getPathRange(link);
            yield {
              kind: MdReferenceKind.Link,
              isTriggerLocation,
              isDefinition: link.kind === MdLinkKind.Definition,
              link,
              location: {
                uri: from.resource.toString(),
                range: pathRange
              }
            };
          }
        }
      }
      /**
       * Get just the range of the file path, dropping the fragment
       */
      #getPathRange(link) {
        return link.source.hrefFragmentRange ? modifyRange(link.source.hrefRange, void 0, translatePosition(link.source.hrefFragmentRange.start, {
          characterDelta: -1
        })) : link.source.hrefRange;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/rename.js
import * as path2 from "node:path";
function getLinkRenameText(workspace, source, newPath, preferDotSlash = false) {
  if (source.hrefText.startsWith("/")) {
    const root = resolveInternalDocumentLink(source.resource, "/", workspace);
    if (!root) {
      return void 0;
    }
    return "/" + path2.posix.relative(root.resource.path, newPath.path);
  }
  return computeRelativePath(source.resource, newPath, preferDotSlash);
}
function getFilePathRange(link) {
  if (link.source.hrefFragmentRange) {
    return modifyRange(link.source.hrefRange, void 0, translatePosition(link.source.hrefFragmentRange.start, {
      characterDelta: -1
    }));
  }
  return link.source.hrefRange;
}
function newPathWithFragmentIfNeeded(newPath, link) {
  if (link.href.kind === HrefKind.Internal && link.href.fragment) {
    return newPath + "#" + link.href.fragment;
  }
  return newPath;
}
function getLinkRenameEdit(link, newPathText) {
  const linkRange = link.source.hrefRange;
  newPathText = newPathWithFragmentIfNeeded(newPathText.replace(/\\/g, "/"), link);
  if (link.source.isAngleBracketLink) {
    if (!needsAngleBracketLink(newPathText)) {
      const range = lsp9.Range.create(translatePosition(linkRange.start, {
        characterDelta: -1
      }), translatePosition(linkRange.end, {
        characterDelta: 1
      }));
      return {
        range,
        newText: newPathText
      };
    } else {
      return {
        range: linkRange,
        newText: escapeForAngleBracketLink(newPathText)
      };
    }
  }
  if (needsAngleBracketLink(newPathText)) {
    return {
      range: linkRange,
      newText: `<${escapeForAngleBracketLink(newPathText)}>`
    };
  }
  return {
    range: linkRange,
    newText: newPathText
  };
}
var l10n4, lsp9, RenameNotSupportedAtLocationError, MdRenameProvider;
var init_rename = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/rename.js"() {
    l10n4 = __toESM(require_main6(), 1);
    lsp9 = __toESM(require_main4(), 1);
    init_config();
    init_logging();
    init_tableOfContents();
    init_documentLink();
    init_inMemoryDocument();
    init_position();
    init_range();
    init_textDocument();
    init_editBuilder();
    init_mdLinks();
    init_path();
    init_uri();
    init_vscodeUri();
    init_workspace();
    init_references();
    RenameNotSupportedAtLocationError = class extends Error {
      constructor() {
        super(l10n4.t("Renaming is not supported here. Try renaming a header or link."));
      }
    };
    MdRenameProvider = class {
      #cachedRefs;
      #configuration;
      #workspace;
      #parser;
      #referencesProvider;
      #tableOfContentProvider;
      #slugifier;
      #logger;
      constructor(configuration, workspace, parser, referencesProvider, tableOfContentProvider, slugifier, logger) {
        this.#configuration = configuration;
        this.#workspace = workspace;
        this.#parser = parser;
        this.#referencesProvider = referencesProvider;
        this.#tableOfContentProvider = tableOfContentProvider;
        this.#slugifier = slugifier;
        this.#logger = logger;
      }
      async prepareRename(document, position, token) {
        this.#logger.log(LogLevel.Debug, "RenameProvider.prepareRename", {
          document: document.uri,
          version: document.version
        });
        const allRefsInfo = await this.#getAllReferences(document, position, token);
        if (token.isCancellationRequested) {
          return void 0;
        }
        if (!allRefsInfo || !allRefsInfo.references.length) {
          throw new RenameNotSupportedAtLocationError();
        }
        const triggerRef = allRefsInfo.triggerRef;
        switch (triggerRef.kind) {
          case MdReferenceKind.Header:
            {
              return {
                range: triggerRef.header.idDeclarationLocation.range,
                placeholder: triggerRef.header.text
              };
            }
          case MdReferenceKind.HtmlId:
            {
              return {
                range: triggerRef.htmlId.declarationLocation.range,
                placeholder: triggerRef.htmlId.text
              };
            }
          case MdReferenceKind.Link:
            {
              if (triggerRef.link.kind === MdLinkKind.Definition) {
                if (rangeContains(triggerRef.link.ref.range, position)) {
                  return {
                    range: triggerRef.link.ref.range,
                    placeholder: triggerRef.link.ref.text
                  };
                }
              }
              if (triggerRef.link.href.kind === HrefKind.External) {
                return {
                  range: triggerRef.link.source.hrefRange,
                  placeholder: document.getText(triggerRef.link.source.hrefRange)
                };
              }
              const {
                hrefFragmentRange
              } = triggerRef.link.source;
              if (hrefFragmentRange && rangeContains(hrefFragmentRange, position)) {
                const headerDeclaration = this.#findHeaderDeclaration(allRefsInfo.references);
                if (headerDeclaration) {
                  return {
                    range: hrefFragmentRange,
                    placeholder: headerDeclaration.header.text
                  };
                }
                const htmlIdDeclaration = this.#findHtmlIdDeclaration(allRefsInfo.references);
                if (htmlIdDeclaration) {
                  return {
                    range: hrefFragmentRange,
                    placeholder: htmlIdDeclaration.htmlId.text
                  };
                }
                return {
                  range: hrefFragmentRange,
                  placeholder: document.getText(hrefFragmentRange)
                };
              }
              const range = getFilePathRange(triggerRef.link);
              if (!range) {
                throw new RenameNotSupportedAtLocationError();
              }
              return {
                range,
                placeholder: tryDecodeUri(document.getText(range))
              };
            }
        }
      }
      #findHeaderDeclaration(references) {
        return references.find(ref => ref.isDefinition && ref.kind === MdReferenceKind.Header);
      }
      #findHtmlIdDeclaration(references) {
        return references.find(ref => ref.isDefinition && ref.kind === MdReferenceKind.HtmlId);
      }
      async provideRenameEdits(document, position, newName, token) {
        this.#logger.log(LogLevel.Debug, "RenameProvider.provideRenameEdits", {
          document: document.uri,
          version: document.version
        });
        const allRefsInfo = await this.#getAllReferences(document, position, token);
        if (token.isCancellationRequested || !allRefsInfo || !allRefsInfo.references.length) {
          return void 0;
        }
        const triggerRef = allRefsInfo.triggerRef;
        if (triggerRef.kind === MdReferenceKind.Link && (triggerRef.link.kind === MdLinkKind.Definition && rangeContains(triggerRef.link.ref.range, position) || triggerRef.link.href.kind === HrefKind.Reference)) {
          return this.#renameReferenceLinks(allRefsInfo, newName);
        } else if (triggerRef.kind === MdReferenceKind.Link && triggerRef.link.href.kind === HrefKind.External) {
          return this.#renameExternalLink(allRefsInfo, newName);
        } else if (triggerRef.kind === MdReferenceKind.Header || triggerRef.kind === MdReferenceKind.HtmlId || triggerRef.kind === MdReferenceKind.Link && triggerRef.link.source.hrefFragmentRange && rangeContains(triggerRef.link.source.hrefFragmentRange, position) && (triggerRef.link.kind === MdLinkKind.Definition || triggerRef.link.kind === MdLinkKind.Link && triggerRef.link.href.kind === HrefKind.Internal)) {
          return this.#renameFragment(allRefsInfo, newName, token);
        } else if (triggerRef.kind === MdReferenceKind.Link && !(triggerRef.link.source.hrefFragmentRange && rangeContains(triggerRef.link.source.hrefFragmentRange, position)) && (triggerRef.link.kind === MdLinkKind.Link || triggerRef.link.kind === MdLinkKind.Definition) && triggerRef.link.href.kind === HrefKind.Internal) {
          return this.#renameFilePath(triggerRef.link.source.resource, triggerRef.link.href, allRefsInfo, newName, token);
        }
        return void 0;
      }
      async #renameFilePath(triggerDocument, triggerHref, allRefsInfo, newName, token) {
        const builder = new WorkspaceEditBuilder();
        const targetUri = (await statLinkToMarkdownFile(this.#configuration, this.#workspace, triggerHref.path)) ?? triggerHref.path;
        if (token.isCancellationRequested) {
          return builder.getEdit();
        }
        const rawNewFilePath = resolveInternalDocumentLink(triggerDocument, newName, this.#workspace);
        if (!rawNewFilePath) {
          return builder.getEdit();
        }
        let resolvedNewFilePath = rawNewFilePath.resource;
        if (!Utils2.extname(resolvedNewFilePath)) {
          if (Utils2.extname(targetUri)) {
            resolvedNewFilePath = resolvedNewFilePath.with({
              path: resolvedNewFilePath.path + "." + (this.#configuration.markdownFileExtensions[0] ?? defaultMarkdownFileExtension)
            });
          }
        }
        if (await this.#workspace.stat(targetUri)) {
          builder.renameFile(targetUri, resolvedNewFilePath);
        }
        for (const ref of allRefsInfo.references) {
          if (ref.kind === MdReferenceKind.Link) {
            const {
              range,
              newText
            } = this.#getLinkRenameEdit(ref, rawNewFilePath, newName);
            builder.replace(ref.link.source.resource, range, newText);
          }
        }
        return builder.getEdit();
      }
      #getLinkRenameEdit(ref, rawNewFilePath, newName) {
        const newLinkText = getLinkRenameText(this.#workspace, ref.link.source, rawNewFilePath.resource, newName.startsWith("./") || newName.startsWith(".\\"));
        return getLinkRenameEdit(ref.link, newLinkText ?? newName);
      }
      async #renameFragment(allRefsInfo, newHeaderText, token) {
        const builder = new WorkspaceEditBuilder();
        let newSlug = this.#slugifier.fromHeading(newHeaderText);
        const existingHeader = allRefsInfo.references.find(x => x.kind === MdReferenceKind.Header);
        if (existingHeader) {
          const doc = await this.#workspace.openMarkdownDocument(URI3.parse(existingHeader.location.uri));
          if (token.isCancellationRequested) {
            return;
          }
          if (doc) {
            const editedDoc = new InMemoryDocument(URI3.parse(existingHeader.location.uri), doc.getText(), tempDocVersion).applyEdits([lsp9.TextEdit.replace(existingHeader.location.range, "# " + newHeaderText)]);
            const [oldToc, newToc] = await Promise.all([this.#tableOfContentProvider.getForDocument(doc), TableOfContents.create(this.#parser, editedDoc, token)
            // Don't use cache for new temp doc
            ]);
            if (token.isCancellationRequested) {
              return;
            }
            const changedHeaders = [];
            oldToc.entries.forEach((oldEntry, index) => {
              const newEntry = newToc.entries[index];
              if (!newEntry) {
                return;
              }
              if (oldEntry.declarationLocation.range.start.line === existingHeader.location.range.start.line) {
                newSlug = newEntry.slug;
                return;
              }
              if (newEntry && !oldEntry.slug.equals(newEntry.slug)) {
                changedHeaders.push(newEntry);
              }
            });
            for (const changedHeader of changedHeaders) {
              const refs = await this.#getAllReferences(doc, changedHeader.declarationLocation.range.start, token);
              if (token.isCancellationRequested) {
                return;
              }
              for (const ref of refs?.references ?? []) {
                if (ref.kind === MdReferenceKind.Link) {
                  builder.replace(ref.link.source.resource, ref.link.source.hrefFragmentRange ?? ref.location.range, changedHeader.slug.value);
                }
              }
            }
          }
        }
        for (const ref of allRefsInfo.references) {
          switch (ref.kind) {
            case MdReferenceKind.Header:
              builder.replace(URI3.parse(ref.location.uri), ref.header.idDeclarationLocation.range, newHeaderText);
              break;
            case MdReferenceKind.HtmlId:
              builder.replace(URI3.parse(ref.location.uri), ref.htmlId.declarationLocation.range, newSlug.value);
              break;
            case MdReferenceKind.Link:
              builder.replace(ref.link.source.resource, ref.link.source.hrefFragmentRange ?? ref.location.range, !ref.link.source.hrefFragmentRange || ref.link.href.kind === HrefKind.External ? newHeaderText : newSlug.value);
              break;
          }
        }
        return builder.getEdit();
      }
      #renameExternalLink(allRefsInfo, newName) {
        const builder = new WorkspaceEditBuilder();
        for (const ref of allRefsInfo.references) {
          if (ref.kind === MdReferenceKind.Link) {
            builder.replace(ref.link.source.resource, ref.location.range, newName);
          }
        }
        return builder.getEdit();
      }
      #renameReferenceLinks(allRefsInfo, newName) {
        const builder = new WorkspaceEditBuilder();
        for (const ref of allRefsInfo.references) {
          if (ref.kind === MdReferenceKind.Link) {
            if (ref.link.kind === MdLinkKind.Definition) {
              builder.replace(ref.link.source.resource, ref.link.ref.range, newName);
            } else {
              builder.replace(ref.link.source.resource, ref.link.source.hrefFragmentRange ?? ref.location.range, newName);
            }
          }
        }
        return builder.getEdit();
      }
      async #getAllReferences(document, position, token) {
        const version = document.version;
        if (this.#cachedRefs && this.#cachedRefs.resource.fsPath === getDocUri(document).fsPath && this.#cachedRefs.version === document.version && arePositionsEqual(this.#cachedRefs.position, position)) {
          return this.#cachedRefs;
        }
        const references = await this.#referencesProvider.getReferencesAtPosition(document, position, token);
        if (token.isCancellationRequested) {
          return;
        }
        const triggerRef = references.find(ref => ref.isTriggerLocation);
        if (!triggerRef) {
          return void 0;
        }
        this.#cachedRefs = {
          resource: getDocUri(document),
          version,
          position,
          references,
          triggerRef
        };
        return this.#cachedRefs;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/documentHighlights.js
var lsp10, MdDocumentHighlightProvider;
var init_documentHighlights = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/documentHighlights.js"() {
    lsp10 = __toESM(require_main4(), 1);
    init_documentLink();
    init_position();
    init_range();
    init_textDocument();
    init_path();
    init_workspace();
    init_rename();
    MdDocumentHighlightProvider = class {
      #configuration;
      #tocProvider;
      #linkProvider;
      constructor(configuration, tocProvider, linkProvider) {
        this.#configuration = configuration;
        this.#tocProvider = tocProvider;
        this.#linkProvider = linkProvider;
      }
      async getDocumentHighlights(document, position, token) {
        const toc = await this.#tocProvider.getForDocument(document);
        if (token.isCancellationRequested) {
          return [];
        }
        const {
          links
        } = await this.#linkProvider.getLinks(document);
        if (token.isCancellationRequested) {
          return [];
        }
        const header = toc.entries.find(entry => rangeContains(entry.declarationLocation.range, position));
        if (header) {
          return [...this.#getHighlightsForHeader(document, header, links, toc)];
        }
        return [...this.#getHighlightsForLinkAtPosition(document, position, links, toc)];
      }
      *#getHighlightsForHeader(document, header, links, toc) {
        yield {
          range: header.declarationLocation.range,
          kind: lsp10.DocumentHighlightKind.Write
        };
        const docUri = getDocUri(document);
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && toc.lookupByFragment(link.href.fragment) === header && link.source.hrefFragmentRange && isSameResource(link.href.path, docUri)) {
            yield {
              range: modifyRange(link.source.hrefFragmentRange, translatePosition(link.source.hrefFragmentRange.start, {
                characterDelta: -1
              })),
              kind: lsp10.DocumentHighlightKind.Read
            };
          }
        }
      }
      #getHighlightsForLinkAtPosition(document, position, links, toc) {
        const link = links.find(link2 => rangeContains(link2.source.hrefRange, position) || link2.kind === MdLinkKind.Definition && rangeContains(link2.ref.range, position));
        if (!link) {
          return [];
        }
        if (link.kind === MdLinkKind.Definition && rangeContains(link.ref.range, position)) {
          return this.#getHighlightsForReference(link.ref.text, links);
        }
        switch (link.href.kind) {
          case HrefKind.Reference:
            {
              return this.#getHighlightsForReference(link.href.ref, links);
            }
          case HrefKind.Internal:
            {
              if (link.source.hrefFragmentRange && rangeContains(link.source.hrefFragmentRange, position)) {
                return this.#getHighlightsForLinkFragment(document, link.href, links, toc);
              }
              return this.#getHighlightsForLinkPath(link.href.path, links);
            }
          case HrefKind.External:
            {
              return this.#getHighlightsForExternalLink(link.href.uri, links);
            }
        }
      }
      *#getHighlightsForLinkFragment(document, href, links, toc) {
        const targetDoc = tryAppendMarkdownFileExtension(this.#configuration, href.path);
        if (!targetDoc) {
          return;
        }
        const fragment = href.fragment.toLowerCase();
        if (isSameResource(targetDoc, getDocUri(document))) {
          const header = toc.lookupByFragment(fragment);
          if (header) {
            yield {
              range: header.declarationLocation.range,
              kind: lsp10.DocumentHighlightKind.Write
            };
          }
        }
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && looksLikePathToResource(this.#configuration, link.href.path, targetDoc)) {
            if (link.source.hrefFragmentRange && link.href.fragment.toLowerCase() === fragment) {
              yield {
                range: modifyRange(link.source.hrefFragmentRange, translatePosition(link.source.hrefFragmentRange.start, {
                  characterDelta: -1
                })),
                kind: lsp10.DocumentHighlightKind.Read
              };
            }
          }
        }
      }
      *#getHighlightsForLinkPath(path4, links) {
        const targetDoc = tryAppendMarkdownFileExtension(this.#configuration, path4) ?? path4;
        for (const link of links) {
          if (link.href.kind === HrefKind.Internal && looksLikePathToResource(this.#configuration, link.href.path, targetDoc)) {
            yield {
              range: getFilePathRange(link),
              kind: lsp10.DocumentHighlightKind.Read
            };
          }
        }
      }
      *#getHighlightsForExternalLink(uri2, links) {
        for (const link of links) {
          if (link.href.kind === HrefKind.External && isSameResource(link.href.uri, uri2)) {
            yield {
              range: getFilePathRange(link),
              kind: lsp10.DocumentHighlightKind.Read
            };
          }
        }
      }
      *#getHighlightsForReference(ref, links) {
        for (const link of links) {
          if (link.kind === MdLinkKind.Definition && link.ref.text === ref) {
            yield {
              range: link.ref.range,
              kind: lsp10.DocumentHighlightKind.Write
            };
          } else if (link.href.kind === HrefKind.Reference && link.href.ref === ref) {
            yield {
              range: link.source.hrefRange,
              kind: lsp10.DocumentHighlightKind.Read
            };
          }
        }
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/arrays.js
function coalesce(array) {
  return array.filter(e => !!e);
}
var init_arrays = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/arrays.js"() {}
});

// node_modules/vscode-markdown-languageservice/out/util/html.js
var htmlTagPathAttrs;
var init_html = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/html.js"() {
    htmlTagPathAttrs = /* @__PURE__ */new Map([["IMG", ["src"]], ["VIDEO", ["src", "placeholder"]], ["SOURCE", ["src"]], ["A", ["href"]]]);
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/documentLinks.js
function createHref(sourceDocUri, link, workspace) {
  if (/^[a-z\-][a-z\-]+:/i.test(link)) {
    try {
      return {
        kind: HrefKind.External,
        uri: URI3.parse(tryDecodeUri(link))
      };
    } catch (e) {
      console.warn(r`Failed to parse link ${link} in ${sourceDocUri.toString(true)}`);
      return void 0;
    }
  }
  const resolved = resolveInternalDocumentLink(sourceDocUri, link, workspace);
  if (!resolved) {
    return void 0;
  }
  return {
    kind: HrefKind.Internal,
    path: resolved.resource,
    fragment: resolved.linkFragment
  };
}
function createMdLink(document, targetText, preHrefText, rawLink, matchIndex, fullMatch, titleMatch, workspace) {
  const isAngleBracketLink = rawLink.startsWith("<");
  const link = stripAngleBrackets(rawLink);
  let linkTarget;
  try {
    linkTarget = createHref(getDocUri(document), link, workspace);
  } catch {
    return void 0;
  }
  if (!linkTarget) {
    return void 0;
  }
  const pre = targetText + preHrefText;
  const linkStartOffset = matchIndex;
  const linkStart = document.positionAt(linkStartOffset);
  const linkEnd = document.positionAt(linkStartOffset + fullMatch.length);
  const targetStart = document.positionAt(linkStartOffset + targetText.length);
  const targetRange = {
    start: targetStart,
    end: linkEnd
  };
  const hrefStartOffset = linkStartOffset + pre.length + (isAngleBracketLink ? 1 : 0);
  const hrefStart = document.positionAt(hrefStartOffset);
  const hrefEnd = document.positionAt(hrefStartOffset + link.length);
  const hrefRange = {
    start: hrefStart,
    end: hrefEnd
  };
  let titleRange;
  if (titleMatch) {
    const indexOfTitleInLink = fullMatch.indexOf(titleMatch);
    if (indexOfTitleInLink >= 0) {
      const titleStartOffset = linkStartOffset + indexOfTitleInLink;
      titleRange = lsp11.Range.create(document.positionAt(titleStartOffset), document.positionAt(titleStartOffset + titleMatch.length));
    }
  }
  return {
    kind: MdLinkKind.Link,
    href: linkTarget,
    source: {
      hrefText: link,
      resource: getDocUri(document),
      range: {
        start: linkStart,
        end: linkEnd
      },
      targetRange,
      hrefRange,
      isAngleBracketLink,
      ...getLinkSourceFragmentInfo(document, link, hrefStart, hrefEnd),
      titleRange
    }
  };
}
function getFragmentRange(text, start, end) {
  const index = text.indexOf("#");
  if (index < 0) {
    return void 0;
  }
  return {
    start: translatePosition(start, {
      characterDelta: index + 1
    }),
    end
  };
}
function getLinkSourceFragmentInfo(document, link, linkStart, linkEnd) {
  const fragmentRange = getFragmentRange(link, linkStart, linkEnd);
  return {
    hrefPathText: document.getText({
      start: linkStart,
      end: fragmentRange ? translatePosition(fragmentRange.start, {
        characterDelta: -1
      }) : linkEnd
    }),
    hrefFragmentRange: fragmentRange
  };
}
function stripAngleBrackets(link) {
  return link.replace(angleBracketLinkRe, "$1");
}