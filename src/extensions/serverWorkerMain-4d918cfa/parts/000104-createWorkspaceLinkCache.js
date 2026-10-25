function createWorkspaceLinkCache(parser, workspace) {
  const linkComputer = new MdLinkComputer(parser, workspace);
  return new MdWorkspaceInfoCache(workspace, (doc, token) => linkComputer.getAllLinks(doc, token));
}
var l10n5, import_node_html_parser2, lsp11, _a2, angleBracketLinkRe, linkPattern, referenceLinkPattern, autoLinkPattern, definitionPattern, MdLinkComputer, MdLinkProvider;
var init_documentLinks = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/documentLinks.js"() {
    l10n5 = __toESM(require_main6(), 1);
    import_node_html_parser2 = __toESM(require_dist(), 1);
    lsp11 = __toESM(require_main4(), 1);
    init_logging();
    init_documentLink();
    init_position();
    init_textDocument();
    init_arrays();
    init_dispose();
    init_html();
    init_mdLinks();
    init_noLinkRanges();
    init_path();
    init_string();
    init_uri();
    init_vscodeUri();
    init_workspace();
    init_workspaceCache();
    angleBracketLinkRe = /^<(.*)>$/;
    linkPattern = new RegExp(r`(?<!\\)` +
    // Must not start with escape
    // text
    r`(!?\[` +
    // open prefix match -->
    /**/
    r`(?:` + /*****/
    r`[^\[\]\\]|` +
    // Non-bracket chars, or...
    /*****/
    r`\\.|` +
    // Escaped char, or...
    /*****/
    r`\[[^\[\]]*\]` +
    // Matched bracket pair
    /**/
    r`)*` + r`\])` +
    // <-- close prefix match
    // Destination
    r`(\(\s*)` +
    // Pre href
    /**/
    r`(` + /*****/
    r`[^\s\(\)\<](?:[^\s\(\)]|\([^\s\(\)]*?\))*|` +
    // Link without whitespace, or...
    /*****/
    r`<(?:\\[<>]|[^<>])+>` +
    // In angle brackets
    /**/
    r`)` +
    // Title
    /**/
    r`\s*(?<title>"[^"]*"|'[^']*'|\([^\(\)]*\))?\s*` + r`\)`, "g");
    referenceLinkPattern = new RegExp(r`(?<![\]\\])` +
    // Must not start with another bracket
    r`(?:` +
    // [text][ref] or [text][]
    /**/
    r`(?<prefix>` +
    // Start link prefix
    /****/
    r`!?` +
    // Optional image ref
    /****/
    r`\[(?<text>(?:` +
    // Link text
    /******/
    r`\\.|` +
    // escaped character, or...
    /******/
    r`[^\[\]\\]|` +
    // non bracket char, or...
    /******/
    r`\[[^\[\]]*\]` +
    // matched bracket pair
    /****/
    `)*)]` +
    // end link  text
    /****/
    r`\[\s*` +
    // Start of link def
    /**/
    r`)` +
    // end link prefix
    /**/
    r`(?<ref>(?:[^\\\]]|\\.)*?)\]` +
    // link def
    /**/
    r`|` +
    // [shorthand] but not [!shorthand]
    /****/
    r`\[(?!\!)\s*(?<shorthand>(?:\\.|[^\[\]\n\\])+?)\s*\]` + r`)` + r`(?![\(])`,
    // Must not be followed by a paren to avoid matching normal links
    "gm");
    autoLinkPattern = /(?<!\\)\<(\w+:[^\>\s]+)\>/g;
    definitionPattern = /^([\t ]*(?<!\\)\[(?!\^)((?:\\\]|\\\[|[^\]\[\n])+)\]:[\t ]*)([^<]\S*|<(?:\\[<>]|[^<>])+>)/gm;
    MdLinkComputer = class {
      #tokenizer;
      #workspace;
      constructor(tokenizer, workspace) {
        this.#tokenizer = tokenizer;
        this.#workspace = workspace;
      }
      async getAllLinks(document, token) {
        const tokens = await this.#tokenizer.tokenize(document);
        if (token.isCancellationRequested) {
          return [];
        }
        const noLinkRanges = NoLinkRanges.compute(tokens, document);
        const inlineLinks = Array.from(this.#getInlineLinks(document, noLinkRanges));
        return [...inlineLinks, ...this.#getReferenceLinks(document, noLinkRanges.concatInline(inlineLinks.map(x => x.source.range))), ...this.#getLinkDefinitions(document, noLinkRanges), ...this.#getAutoLinks(document, noLinkRanges), ...this.#getHtmlLinks(document, noLinkRanges)];
      }
      *#getInlineLinks(document, noLinkRanges) {
        const text = document.getText();
        for (const match of text.matchAll(linkPattern)) {
          const linkTextIncludingBrackets = match[1];
          const matchLinkData = createMdLink(document, linkTextIncludingBrackets, match[2], match[3], match.index ?? 0, match[0], match.groups?.["title"], this.#workspace);
          if (matchLinkData && !noLinkRanges.contains(matchLinkData.source.hrefRange.start)) {
            yield matchLinkData;
            if (/\![\[\(]/.test(linkTextIncludingBrackets)) {
              const linkText = linkTextIncludingBrackets.slice(1, -1);
              const startOffset = (match.index ?? 0) + 1;
              for (const innerMatch of linkText.matchAll(linkPattern)) {
                const innerData = createMdLink(document, innerMatch[1], innerMatch[2], innerMatch[3], startOffset + (innerMatch.index ?? 0), innerMatch[0], innerMatch.groups?.["title"], this.#workspace);
                if (innerData) {
                  yield innerData;
                }
              }
              yield* this.#getReferenceLinksInText(document, linkText, startOffset, noLinkRanges);
            }
          }
        }
      }
      *#getAutoLinks(document, noLinkRanges) {
        const text = document.getText();
        const docUri = getDocUri(document);
        for (const match of text.matchAll(autoLinkPattern)) {
          const linkOffset = match.index ?? 0;
          const linkStart = document.positionAt(linkOffset);
          if (noLinkRanges.contains(linkStart)) {
            continue;
          }
          const link = match[1];
          const linkTarget = createHref(docUri, link, this.#workspace);
          if (linkTarget?.kind !== HrefKind.External) {
            continue;
          }
          const linkEnd = translatePosition(linkStart, {
            characterDelta: match[0].length
          });
          const hrefStart = translatePosition(linkStart, {
            characterDelta: 1
          });
          const hrefEnd = translatePosition(hrefStart, {
            characterDelta: link.length
          });
          const hrefRange = {
            start: hrefStart,
            end: hrefEnd
          };
          yield {
            kind: MdLinkKind.AutoLink,
            href: linkTarget,
            source: {
              isAngleBracketLink: false,
              hrefText: link,
              resource: docUri,
              targetRange: hrefRange,
              hrefRange,
              range: {
                start: linkStart,
                end: linkEnd
              },
              ...getLinkSourceFragmentInfo(document, link, hrefStart, hrefEnd),
              titleRange: void 0
            }
          };
        }
      }
      #getReferenceLinks(document, noLinkRanges) {
        const text = document.getText();
        return this.#getReferenceLinksInText(document, text, 0, noLinkRanges);
      }
      *#getReferenceLinksInText(document, text, startingOffset, noLinkRanges) {
        for (const match of text.matchAll(referenceLinkPattern)) {
          if (!match.groups) {
            continue;
          }
          const linkStartOffset = startingOffset + (match.index ?? 0);
          const linkStart = document.positionAt(linkStartOffset);
          if (noLinkRanges.contains(linkStart)) {
            continue;
          }
          let hrefStart;
          let hrefEnd;
          let reference = match.groups["ref"];
          if (reference === "") {
            reference = match.groups["text"].trim();
            if (!reference) {
              continue;
            }
            const offset = linkStartOffset + 1;
            hrefStart = document.positionAt(offset);
            hrefEnd = document.positionAt(offset + reference.length);
          } else if (reference) {
            const text2 = match.groups["text"];
            if (!text2) {
              if (!match[0].startsWith("!")) {
                continue;
              }
            }
            if (!match[0].startsWith("!")) {
              yield* this.#getReferenceLinksInText(document, match[2], linkStartOffset + 1, noLinkRanges);
            }
            const pre = match[1];
            const offset = linkStartOffset + pre.length;
            hrefStart = document.positionAt(offset);
            hrefEnd = document.positionAt(offset + reference.length);
          } else if (match.groups["shorthand"]) {
            reference = match.groups["shorthand"].trim();
            if (!reference) {
              continue;
            }
            const offset = linkStartOffset + 1;
            hrefStart = document.positionAt(offset);
            const line = getLine(document, hrefStart.line);
            if (linkStart.character === 0 && line[match[0].length] === ":") {
              continue;
            }
            const checkboxMatch = line.match(/^\s*[\-\*\+]\s*\[x\]/i);
            if (checkboxMatch && hrefStart.character <= checkboxMatch[0].length) {
              continue;
            }
            hrefEnd = document.positionAt(offset + reference.length);
          } else {
            continue;
          }
          const linkEnd = translatePosition(linkStart, {
            characterDelta: match[0].length
          });
          yield {
            kind: MdLinkKind.Link,
            source: {
              isAngleBracketLink: false,
              hrefText: reference,
              hrefPathText: reference,
              resource: getDocUri(document),
              range: {
                start: linkStart,
                end: linkEnd
              },
              targetRange: lsp11.Range.create(translatePosition(hrefStart, {
                characterDelta: -1
              }), translatePosition(hrefEnd, {
                characterDelta: 1
              })),
              hrefRange: lsp11.Range.create(hrefStart, hrefEnd),
              hrefFragmentRange: void 0,
              titleRange: void 0
              // TODO: support title
            },
            href: {
              kind: HrefKind.Reference,
              ref: reference
            }
          };
        }
      }
      *#getLinkDefinitions(document, noLinkRanges) {
        const text = document.getText();
        const docUri = getDocUri(document);
        for (const match of text.matchAll(definitionPattern)) {
          const offset = match.index ?? 0;
          const linkStart = document.positionAt(offset);
          if (noLinkRanges.contains(linkStart)) {
            continue;
          }
          const pre = match[1];
          const reference = match[2];
          const rawLinkText = match[3].trim();
          const isAngleBracketLink = angleBracketLinkRe.test(rawLinkText);
          const linkText = stripAngleBrackets(rawLinkText);
          const target = createHref(docUri, linkText, this.#workspace);
          if (!target) {
            continue;
          }
          const hrefStart = translatePosition(linkStart, {
            characterDelta: pre.length + (isAngleBracketLink ? 1 : 0)
          });
          const hrefEnd = translatePosition(hrefStart, {
            characterDelta: linkText.length
          });
          const hrefRange = {
            start: hrefStart,
            end: hrefEnd
          };
          const refStart = translatePosition(linkStart, {
            characterDelta: 1
          });
          const refRange = {
            start: refStart,
            end: translatePosition(refStart, {
              characterDelta: reference.length
            })
          };
          const line = getLine(document, linkStart.line);
          const linkEnd = translatePosition(linkStart, {
            characterDelta: line.length
          });
          yield {
            kind: MdLinkKind.Definition,
            source: {
              isAngleBracketLink,
              hrefText: linkText,
              resource: docUri,
              range: {
                start: linkStart,
                end: linkEnd
              },
              targetRange: hrefRange,
              hrefRange,
              ...getLinkSourceFragmentInfo(document, rawLinkText, hrefStart, hrefEnd),
              titleRange: void 0
              // TODO: support title
            },
            ref: {
              text: reference,
              range: refRange
            },
            href: target
          };
        }
      }
      #getHtmlLinks(document, noLinkRanges) {
        const text = document.getText();
        if (!/<\w/.test(text)) {
          return [];
        }
        try {
          const tree = (0, import_node_html_parser2.parse)(text);
          return this.#getHtmlLinksFromNode(document, tree, noLinkRanges);
        } catch {
          return [];
        }
      }
      static #linkAttrsByTag = new Map(Array.from(htmlTagPathAttrs.entries(), ([key, value]) => [key, value.map(attr => {
        return {
          attr,
          regexp: new RegExp(`(${attr}=["'])([^'"]*)["']`, "i")
        };
      })]));
      *#getHtmlLinksFromNode(document, node, noLinkRanges) {
        const attrs = _a2.#linkAttrsByTag.get(node.tagName);
        if (attrs) {
          for (const attr of attrs) {
            const link = node.attributes[attr.attr];
            if (!link) {
              continue;
            }
            const attrMatch = node.outerHTML.match(attr.regexp);
            if (!attrMatch) {
              continue;
            }
            const docUri = getDocUri(document);
            const linkTarget = createHref(docUri, link, this.#workspace);
            if (!linkTarget) {
              continue;
            }
            const linkStart = document.positionAt(node.range[0] + attrMatch.index + attrMatch[1].length);
            if (noLinkRanges.contains(linkStart, "html_block")) {
              continue;
            }
            const linkEnd = translatePosition(linkStart, {
              characterDelta: attrMatch[2].length
            });
            const hrefRange = {
              start: linkStart,
              end: linkEnd
            };
            yield {
              kind: MdLinkKind.Link,
              href: linkTarget,
              source: {
                isAngleBracketLink: false,
                hrefText: link,
                resource: docUri,
                targetRange: hrefRange,
                hrefRange,
                range: {
                  start: linkStart,
                  end: linkEnd
                },
                ...getLinkSourceFragmentInfo(document, link, linkStart, linkEnd),
                titleRange: void 0
              }
            };
          }
        }
        for (const child of node.childNodes) {
          if (child instanceof import_node_html_parser2.HTMLElement) {
            yield* this.#getHtmlLinksFromNode(document, child, noLinkRanges);
          }
        }
      }
    };
    _a2 = MdLinkComputer;
    MdLinkProvider = class extends Disposable {
      #linkCache;
      #linkComputer;
      #config;
      #workspace;
      #tocProvider;
      #logger;
      constructor(config2, tokenizer, workspace, tocProvider, logger) {
        super();
        this.#config = config2;
        this.#workspace = workspace;
        this.#tocProvider = tocProvider;
        this.#logger = logger;
        this.#linkComputer = new MdLinkComputer(tokenizer, this.#workspace);
        this.#linkCache = this._register(new MdDocumentInfoCache(this.#workspace, (doc, token) => this.getLinksWithoutCaching(doc, token)));
      }
      getLinks(document) {
        return this.#linkCache.getForDocument(document);
      }
      async getLinksWithoutCaching(doc, token) {
        this.#logger.log(LogLevel.Debug, "LinkProvider.compute", {
          document: doc.uri,
          version: doc.version
        });
        const links = await this.#linkComputer.getAllLinks(doc, token);
        return {
          links,
          definitions: new LinkDefinitionSet(links)
        };
      }
      async provideDocumentLinks(document, token) {
        const {
          links,
          definitions
        } = await this.getLinks(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return coalesce(links.map(data => this.#toValidDocumentLink(data, definitions)));
      }
      async resolveDocumentLink(inLink, token) {
        const linkData = this.#reviveLinkHrefData(inLink);
        if (!linkData) {
          return void 0;
        }
        const target = await this.#resolveInternalLinkTarget(linkData, token);
        switch (target.kind) {
          case "folder":
            inLink.target = this.#createCommandUri("revealInExplorer", linkData.path);
            break;
          case "external":
            inLink.target = target.uri.toString(true);
            break;
          case "file":
            if (target.positionOrRange) {
              inLink.target = this.#createOpenAtPosCommand(target.uri, target.positionOrRange);
            } else {
              inLink.target = target.uri.toString(true);
            }
            break;
        }
        return inLink;
      }
      async resolveLinkTarget(linkText, sourceDoc, token) {
        const href = createHref(sourceDoc, linkText, this.#workspace);
        if (href?.kind !== HrefKind.Internal) {
          return void 0;
        }
        const resolved = resolveInternalDocumentLink(sourceDoc, linkText, this.#workspace);
        if (!resolved) {
          return void 0;
        }
        return this.#resolveInternalLinkTarget({
          path: resolved.resource,
          fragment: resolved.linkFragment,
          isAngleBracketLink: false
        }, token);
      }
      async #resolveInternalLinkTarget(linkData, token) {
        let target = linkData.path;
        const containingContext = this.#workspace.getContainingDocument?.(target);
        if (!containingContext) {
          const stat = await this.#workspace.stat(target);
          if (stat?.isDirectory) {
            return {
              kind: "folder",
              uri: target
            };
          }
          if (token.isCancellationRequested) {
            return {
              kind: "folder",
              uri: target
            };
          }
          if (!stat) {
            let found = false;
            const dotMdResource = tryAppendMarkdownFileExtension(this.#config, target);
            if (dotMdResource) {
              if (await this.#workspace.stat(dotMdResource)) {
                target = dotMdResource;
                found = true;
              }
            }
            if (!found) {
              return {
                kind: "file",
                uri: target
              };
            }
          }
        }
        if (!linkData.fragment) {
          return {
            kind: "file",
            uri: target
          };
        }
        const locationLinkPosition = parseLocationInfoFromFragment(linkData.fragment);
        if (locationLinkPosition) {
          return {
            kind: "file",
            uri: target,
            positionOrRange: locationLinkPosition
          };
        }
        const doc = await this.#workspace.openMarkdownDocument(target);
        if (token.isCancellationRequested) {
          return {
            kind: "file",
            uri: target
          };
        }
        if (doc) {
          const toc = await this.#tocProvider.getForContainingDoc(doc, token);
          let entry = toc.lookByLink({
            fragment: linkData.fragment,
            isAngleBracketLink: linkData.isAngleBracketLink
          });
          if (!entry) {
            const tocWithHtmlIds = await this.#tocProvider.getForDocument(doc, {
              includeHtmlIds: true
            });
            entry = tocWithHtmlIds.lookByLink({
              fragment: linkData.fragment,
              isAngleBracketLink: linkData.isAngleBracketLink
            });
          }
          if (entry) {
            return {
              kind: "file",
              uri: URI3.parse(entry.declarationLocation.uri),
              positionOrRange: entry.declarationLocation.range.start,
              fragment: linkData.fragment
            };
          }
        }
        return {
          kind: "file",
          uri: target
        };
      }
      #reviveLinkHrefData(link) {
        if (!link.data) {
          return void 0;
        }
        const mdLink = link.data;
        if (mdLink.href.kind !== HrefKind.Internal) {
          return void 0;
        }
        return {
          path: URI3.from(mdLink.href.path),
          fragment: mdLink.href.fragment,
          isAngleBracketLink: mdLink.source.isAngleBracketLink
        };
      }
      #toValidDocumentLink(link, definitionSet) {
        switch (link.href.kind) {
          case HrefKind.External:
            {
              return {
                range: link.source.hrefRange,
                target: link.href.uri.toString(true)
              };
            }
          case HrefKind.Internal:
            {
              return {
                range: link.source.hrefRange,
                target: void 0,
                // Needs to be resolved later
                tooltip: l10n5.t("Follow link"),
                data: link
              };
            }
          case HrefKind.Reference:
            {
              const def = definitionSet.lookup(link.href.ref);
              if (!def) {
                return void 0;
              }
              const target = this.#createOpenAtPosCommand(link.source.resource, def.source.hrefRange.start);
              return {
                range: link.source.hrefRange,
                tooltip: l10n5.t("Go to link definition"),
                target,
                data: link
              };
            }
        }
      }
      #createCommandUri(command, ...args) {
        return `command:${command}?${encodeURIComponent(JSON.stringify(args))}`;
      }
      #createOpenAtPosCommand(resource, posOrRange) {
        const start = lsp11.Range.is(posOrRange) ? posOrRange.start : posOrRange;
        const end = lsp11.Range.is(posOrRange) ? posOrRange.end : posOrRange;
        if (resource.fragment) {
          return this.#createCommandUri("vscodeMarkdownLanguageservice.open", resource, {
            selection: lsp11.Range.create(start, end)
          });
        }
        const startFragment = `L${start.line + 1},${start.character + 1}`;
        const endFragment = start.line === end.line && start.character === end.character ? "" : `-L${end.line + 1},${end.character + 1}`;
        return resource.with({
          fragment: startFragment + endFragment
        }).toString(true);
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/documentSymbols.js
var lsp12, MdDocumentSymbolProvider;
var init_documentSymbols = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/documentSymbols.js"() {
    lsp12 = __toESM(require_main4(), 1);
    init_logging();
    init_documentLink();
    init_position();
    MdDocumentSymbolProvider = class {
      #tocProvider;
      #linkProvider;
      #logger;
      constructor(tocProvider, linkProvider, logger) {
        this.#tocProvider = tocProvider;
        this.#linkProvider = linkProvider;
        this.#logger = logger;
      }
      async provideDocumentSymbols(document, options, token) {
        this.#logger.log(LogLevel.Debug, "DocumentSymbolProvider.provideDocumentSymbols", {
          document: document.uri,
          version: document.version
        });
        const linkSymbols = await (options.includeLinkDefinitions ? this.#provideLinkDefinitionSymbols(document, token) : []);
        if (token.isCancellationRequested) {
          return [];
        }
        const toc = await this.#tocProvider.getForDocument(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return this.#toSymbolTree(document, linkSymbols, toc);
      }
      #toSymbolTree(document, linkSymbols, toc) {
        const root = {
          level: -Infinity,
          children: [],
          parent: void 0,
          range: lsp12.Range.create(0, 0, document.lineCount + 1, 0)
        };
        const additionalSymbols = [...linkSymbols];
        this.#buildTocSymbolTree(root, toc.entries, additionalSymbols);
        root.children.push(...additionalSymbols);
        return root.children;
      }
      async #provideLinkDefinitionSymbols(document, token) {
        const {
          links
        } = await this.#linkProvider.getLinks(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return links.filter(link => link.kind === MdLinkKind.Definition).map(link => this.#definitionToDocumentSymbol(link));
      }
      #definitionToDocumentSymbol(def) {
        return {
          kind: lsp12.SymbolKind.Constant,
          name: `[${def.ref.text}]`,
          selectionRange: def.ref.range,
          range: def.source.range
        };
      }
      #buildTocSymbolTree(root, entries, additionalSymbols) {
        let parent = root;
        for (const entry of entries) {
          if (entry.kind !== "header") {
            continue;
          }
          while (additionalSymbols.length && isBefore(additionalSymbols[0].range.end, entry.sectionLocation.range.start)) {
            parent.children.push(additionalSymbols.shift());
          }
          while (parent && entry.level <= parent.level) {
            parent = parent.parent;
          }
          if (!parent) {
            return;
          }
          const symbol = this.#tocToDocumentSymbol(entry);
          symbol.children = [];
          parent.children.push(symbol);
          parent = {
            level: entry.level,
            children: symbol.children,
            parent,
            range: entry.sectionLocation.range
          };
        }
      }
      #tocToDocumentSymbol(entry) {
        return {
          name: this.#getTocSymbolName(entry),
          kind: lsp12.SymbolKind.String,
          range: entry.sectionLocation.range,
          selectionRange: entry.sectionLocation.range
        };
      }
      #getTocSymbolName(entry) {
        return "#".repeat(entry.level) + " " + entry.text;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/fileRename.js
import * as path3 from "node:path";
var MdFileRenameProvider;
var init_fileRename = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/fileRename.js"() {
    init_config();
    init_documentLink();
    init_textDocument();
    init_editBuilder();
    init_mdLinks();
    init_path();
    init_vscodeUri();
    init_references();
    init_rename();
    MdFileRenameProvider = class {
      #config;
      #workspace;
      #linkCache;
      #referencesProvider;
      constructor(config2, workspace, linkCache, referencesProvider) {
        this.#config = config2;
        this.#workspace = workspace;
        this.#linkCache = linkCache;
        this.#referencesProvider = referencesProvider;
      }
      async getRenameFilesInWorkspaceEdit(edits, token) {
        const builder = new WorkspaceEditBuilder();
        const participatingRenames = [];
        for (const edit of edits) {
          const stat = await this.#workspace.stat(edit.newUri);
          if (token.isCancellationRequested) {
            return void 0;
          }
          if (await (stat?.isDirectory ? this.#addDirectoryRenameEdits(edit, builder, token) : this.#addSingleFileRenameEdits(edit, edits, builder, token))) {
            participatingRenames.push(edit);
          }
          if (token.isCancellationRequested) {
            return void 0;
          }
        }
        return {
          participatingRenames,
          edit: builder.getEdit()
        };
      }
      async #addSingleFileRenameEdits(edit, allEdits, builder, token) {
        let didParticipate = false;
        if (await this.#addEditsForReferencesToFile(edit, builder, token)) {
          didParticipate = true;
        }
        if (token.isCancellationRequested) {
          return false;
        }
        if (await this.#tryAddEditsInSelf(edit, allEdits, builder)) {
          didParticipate = true;
        }
        return didParticipate;
      }
      async #addDirectoryRenameEdits(edit, builder, token) {
        const allLinksInWorkspace = await this.#linkCache.entries();
        if (token.isCancellationRequested) {
          return false;
        }
        let didParticipate = false;
        for (const [docUri, links] of allLinksInWorkspace) {
          for (const link of links) {
            if (link.href.kind !== HrefKind.Internal || link.source.hrefText.startsWith("#")) {
              continue;
            }
            if (isParentDir(edit.oldUri, link.href.path)) {
              const relative2 = path3.posix.relative(edit.oldUri.path, link.href.path.path);
              const newUri = edit.newUri.with({
                path: path3.posix.join(edit.newUri.path, relative2)
              });
              if (this.#addLinkRenameEdit(docUri, link, newUri, builder)) {
                didParticipate = true;
                continue;
              }
            }
            if (link.source.hrefText.startsWith("..") && isParentDir(edit.newUri, docUri)) {
              const oldDocUri = docUri.with({
                path: Utils2.joinPath(edit.oldUri, path3.posix.relative(edit.newUri.path, docUri.path)).path
              });
              const oldLink = resolveInternalDocumentLink(oldDocUri, link.source.hrefText, this.#workspace);
              if (oldLink) {
                let newPathText;
                if (isParentDir(edit.oldUri, oldLink.resource)) {
                  const rootDir = Utils2.dirname(oldDocUri);
                  newPathText = "./" + path3.posix.relative(rootDir.path, oldLink.resource.path);
                } else {
                  const rootDir = Utils2.dirname(docUri);
                  newPathText = path3.posix.relative(rootDir.path, oldLink.resource.path);
                }
                const replacementPath = encodeURI(newPathText);
                if (replacementPath !== link.source.hrefPathText) {
                  const {
                    range,
                    newText
                  } = getLinkRenameEdit(link, replacementPath);
                  builder.replace(docUri, range, newText);
                  didParticipate = true;
                }
              }
            }
          }
        }
        return didParticipate;
      }
      /**
       * Try to add edits for when a markdown file has been renamed.
       * In this case we also need to update links within the file.
       */
      async #tryAddEditsInSelf(edit, allEdits, builder) {
        if (!looksLikeMarkdownUri(this.#config, edit.newUri)) {
          return false;
        }
        if (isExcludedPath(this.#config, edit.newUri)) {
          return false;
        }
        const doc = await this.#workspace.openMarkdownDocument(edit.newUri);
        if (!doc) {
          return false;
        }
        const links = (await this.#linkCache.getForDocs([doc]))[0];
        let didParticipate = false;
        for (const link of links) {
          if (await this.#addEditsForLinksInSelf(doc, link, edit, allEdits, builder)) {
            didParticipate = true;
          }
        }
        return didParticipate;
      }
      async #addEditsForLinksInSelf(doc, link, edit, allEdits, builder) {
        if (link.href.kind !== HrefKind.Internal) {
          return false;
        }
        if (link.source.hrefText.startsWith("#")) {
          return false;
        }
        if (link.source.hrefText.startsWith("/")) {
          return false;
        }
        let oldLink = resolveInternalDocumentLink(edit.oldUri, link.source.hrefText, this.#workspace);
        if (!oldLink) {
          return false;
        }
        for (const edit2 of allEdits) {
          if (isSameResource(edit2.oldUri, oldLink.resource) || isParentDir(edit2.oldUri, oldLink.resource)) {
            oldLink = {
              resource: Utils2.joinPath(edit2.newUri, path3.posix.relative(edit2.oldUri.path, oldLink.resource.path)),
              linkFragment: oldLink.linkFragment
            };
            break;
          }
        }
        return this.#addLinkRenameEdit(getDocUri(doc), link, oldLink.resource, builder);
      }
      /**
       * Update links across the workspace for the new file name
       */
      async #addEditsForReferencesToFile(edit, builder, token) {
        if (isExcludedPath(this.#config, edit.newUri)) {
          return false;
        }
        const refs = await this.#referencesProvider.getReferencesToFileInWorkspace(edit.oldUri, token);
        if (token.isCancellationRequested) {
          return false;
        }
        let didParticipate = false;
        for (const ref of refs) {
          if (ref.kind === MdReferenceKind.Link) {
            if (this.#addLinkRenameEdit(URI3.parse(ref.location.uri), ref.link, edit.newUri, builder)) {
              didParticipate = true;
            }
          }
        }
        return didParticipate;
      }
      #addLinkRenameEdit(doc, link, newUri, builder) {
        if (link.href.kind !== HrefKind.Internal) {
          return false;
        }
        const newFilePath = removeNewUriExtIfNeeded(this.#config, link.href, newUri);
        const newLinkText = getLinkRenameText(this.#workspace, link.source, newFilePath, link.source.hrefText.startsWith("."));
        if (typeof newLinkText === "string") {
          const {
            range,
            newText
          } = getLinkRenameEdit(link, newLinkText);
          builder.replace(doc, range, newText);
          return true;
        }
        return false;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/folding.js
function isStartRegion(t8) {
  return /^\s*<!--\s*#?region\b.*-->/.test(t8);
}
function isEndRegion(t8) {
  return /^\s*<!--\s*#?endregion\b.*-->/.test(t8);
}
function asRegionMarker(token) {
  if (!token.map || token.type !== "html_block") {
    return void 0;
  }
  if (isStartRegion(token.content)) {
    return {
      token,
      isStart: true
    };
  }
  if (isEndRegion(token.content)) {
    return {
      token,
      isStart: false
    };
  }
  return void 0;
}
function isFoldableToken(token) {
  if (!token.map) {
    return false;
  }
  switch (token.type) {
    case "fence":
    case "list_item_open":
    case "table_open":
    case "blockquote_open":
      return token.map[1] > token.map[0];
    case "html_block":
      if (asRegionMarker(token)) {
        return false;
      }
      return token.map[1] > token.map[0] + 1;
    default:
      return false;
  }
}
var lsp13, rangeLimit, MdFoldingProvider;