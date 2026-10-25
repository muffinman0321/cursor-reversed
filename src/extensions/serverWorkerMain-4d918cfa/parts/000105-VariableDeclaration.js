var init_folding = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/folding.js"() {
    lsp13 = __toESM(require_main4(), 1);
    init_logging();
    init_textDocument();
    init_string();
    rangeLimit = 5e3;
    MdFoldingProvider = class {
      #parser;
      #tocProvider;
      #logger;
      constructor(parser, tocProvider, logger) {
        this.#parser = parser;
        this.#tocProvider = tocProvider;
        this.#logger = logger;
      }
      async provideFoldingRanges(document, token) {
        this.#logger.log(LogLevel.Debug, "MdFoldingProvider.provideFoldingRanges", {
          document: document.uri,
          version: document.version
        });
        const foldables = await Promise.all([this.#getRegions(document, token), this.#getHeaderFoldingRanges(document, token), this.#getBlockFoldingRanges(document, token)]);
        const result = foldables.flat();
        return result.length > rangeLimit ? result.slice(0, rangeLimit) : result;
      }
      async #getRegions(document, token) {
        const tokens = await this.#parser.tokenize(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return Array.from(this.#getRegionsFromTokens(tokens));
      }
      *#getRegionsFromTokens(tokens) {
        const nestingStack = [];
        for (const token of tokens) {
          const marker = asRegionMarker(token);
          if (marker) {
            if (marker.isStart) {
              nestingStack.push(marker);
            } else if (nestingStack.length && nestingStack[nestingStack.length - 1].isStart) {
              yield {
                startLine: nestingStack.pop().token.map[0],
                endLine: marker.token.map[0],
                kind: lsp13.FoldingRangeKind.Region
              };
            } else {}
          }
        }
      }
      async #getHeaderFoldingRanges(document, token) {
        const toc = await this.#tocProvider.getForDocument(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return toc.entries.filter(entry => entry.kind === "header").map(entry => {
          let endLine = entry.sectionLocation.range.end.line;
          if (isEmptyOrWhitespace(getLine(document, endLine)) && endLine >= entry.declarationLocation.range.start.line + 1) {
            endLine = endLine - 1;
          }
          return {
            startLine: entry.declarationLocation.range.start.line,
            endLine
          };
        });
      }
      async #getBlockFoldingRanges(document, token) {
        const tokens = await this.#parser.tokenize(document);
        if (token.isCancellationRequested) {
          return [];
        }
        return Array.from(this.#getBlockFoldingRangesFromTokens(document, tokens));
      }
      *#getBlockFoldingRangesFromTokens(document, tokens) {
        for (const token of tokens) {
          if (isFoldableToken(token)) {
            const startLine = token.map[0];
            let endLine = token.map[1] - 1;
            if (isEmptyOrWhitespace(getLine(document, endLine)) && endLine >= startLine + 1) {
              endLine = endLine - 1;
            }
            if (endLine > startLine) {
              yield {
                startLine,
                endLine,
                kind: this.#getFoldingRangeKind(token)
              };
            }
          }
        }
      }
      #getFoldingRangeKind(listItem) {
        return listItem.type === "html_block" && listItem.content.startsWith("<!--") ? lsp13.FoldingRangeKind.Comment : void 0;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/mdBuilder.js
function inlineCode(text) {
  text = text.replace(/\n/, "");
  const longestBacktickSequence = Math.max(0, ...Array.from(text.matchAll(/`+/g), ([match]) => match.length));
  const backticks = "`".repeat(longestBacktickSequence + 1);
  return `${backticks}${text}${backticks}`;
}
function codeLink(text, uri2) {
  const path4 = uri2.toString();
  return `[${inlineCode(text)}](${bracketPathIfNeeded(path4)})`;
}
function image(uri2, alt, width) {
  const path4 = uri2.toString();
  return `![${alt}](${bracketPathIfNeeded(path4 + (width ? `|width=${width}` : ""))})`;
}
function imageLink(uri2, alt, width) {
  const path4 = uri2.toString();
  return `[${image(uri2, alt, width)}](${bracketPathIfNeeded(path4)})`;
}
function video(uri2, width) {
  const path4 = uri2.toString();
  return `<video width="${width ?? ""}" src="${escapeHtmlAttribute(path4)}" autoplay loop controls muted></video>`;
}
function escapeHtmlAttribute(value) {
  return value.replace(/"/g, "&quot;");
}
function bracketPathIfNeeded(path4) {
  return needsAngleBracketLink(path4) ? escapeForAngleBracketLink(path4) : path4;
}
var init_mdBuilder = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/mdBuilder.js"() {
    init_mdLinks();
  }
});

// node_modules/vscode-markdown-languageservice/out/util/media.js
function getMediaPreviewType(uri2) {
  const ext = Utils2.extname(uri2).toLowerCase();
  return previewableMediaFileExtension.get(ext);
}
var MediaType, previewableMediaFileExtension;
var init_media = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/media.js"() {
    init_vscodeUri();
    (function (MediaType2) {
      MediaType2[MediaType2["Image"] = 0] = "Image";
      MediaType2[MediaType2["Video"] = 1] = "Video";
    })(MediaType || (MediaType = {}));
    previewableMediaFileExtension = /* @__PURE__ */new Map([
    // Image
    [".bmp", MediaType.Image], [".gif", MediaType.Image], [".jpg", MediaType.Image], [".jpeg", MediaType.Image], [".png", MediaType.Image], [".svg", MediaType.Image], [".webp", MediaType.Image], [".ico", MediaType.Image], [".tiff", MediaType.Image], [".tif", MediaType.Image],
    // Video
    [".mp4", MediaType.Video]]);
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/hover.js
var MdHoverProvider;
var init_hover = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/hover.js"() {
    init_documentLink();
    init_range();
    init_mdBuilder();
    init_media();
    MdHoverProvider = class {
      #linkProvider;
      constructor(linkProvider) {
        this.#linkProvider = linkProvider;
      }
      async provideHover(document, pos, token) {
        const links = await this.#linkProvider.getLinks(document);
        if (token.isCancellationRequested) {
          return;
        }
        const link = links.links.find(link2 => rangeContains(link2.source.hrefRange, pos));
        if (!link || link.href.kind === HrefKind.Reference) {
          return;
        }
        const contents = this.#getHoverContents(link);
        return contents && {
          contents,
          range: link.source.hrefRange
        };
      }
      #getHoverContents(link) {
        if (link.href.kind === HrefKind.Reference) {
          return void 0;
        }
        const uri2 = link.href.kind === HrefKind.External ? link.href.uri : link.href.path;
        const mediaType = getMediaPreviewType(uri2);
        const maxWidth = 300;
        switch (mediaType) {
          case MediaType.Image:
            {
              return {
                kind: "markdown",
                value: imageLink(uri2, "", maxWidth)
              };
            }
          case MediaType.Video:
            {
              return {
                kind: "markdown",
                value: video(uri2, maxWidth)
              };
            }
        }
        return void 0;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/pathCompletions.js
import { dirname, extname as extname2, resolve } from "node:path";
function tryDecodeUriComponent(str) {
  try {
    return decodeURIComponent(str);
  } catch {
    return str;
  }
}
var l10n6, lsp14, CompletionContextKind, IncludeWorkspaceHeaderCompletions, sortTexts, MdPathCompletionProvider;
var init_pathCompletions = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/pathCompletions.js"() {
    l10n6 = __toESM(require_main6(), 1);
    lsp14 = __toESM(require_main4(), 1);
    init_config();
    init_position();
    init_textDocument();
    init_html();
    init_mdBuilder();
    init_mdLinks();
    init_media();
    init_path();
    init_schemes();
    init_string();
    init_vscodeUri();
    init_workspace();
    init_workspaceCache();
    (function (CompletionContextKind2) {
      CompletionContextKind2[CompletionContextKind2["Link"] = 0] = "Link";
      CompletionContextKind2[CompletionContextKind2["ReferenceLink"] = 1] = "ReferenceLink";
      CompletionContextKind2[CompletionContextKind2["LinkDefinition"] = 2] = "LinkDefinition";
      CompletionContextKind2[CompletionContextKind2["HtmlAttribute"] = 3] = "HtmlAttribute";
    })(CompletionContextKind || (CompletionContextKind = {}));
    (function (IncludeWorkspaceHeaderCompletions2) {
      IncludeWorkspaceHeaderCompletions2["never"] = "never";
      IncludeWorkspaceHeaderCompletions2["onDoubleHash"] = "onDoubleHash";
      IncludeWorkspaceHeaderCompletions2["onSingleOrDoubleHash"] = "onSingleOrDoubleHash";
    })(IncludeWorkspaceHeaderCompletions || (IncludeWorkspaceHeaderCompletions = {}));
    sortTexts = Object.freeze({
      localHeader: "1",
      workspaceHeader: "2"
    });
    MdPathCompletionProvider = class {
      #configuration;
      #workspace;
      #linkProvider;
      #tocProvider;
      #workspaceTocCache;
      constructor(configuration, workspace, linkProvider, tocProvider) {
        this.#configuration = configuration;
        this.#workspace = workspace;
        this.#linkProvider = linkProvider;
        this.#tocProvider = tocProvider;
        this.#workspaceTocCache = new MdWorkspaceInfoCache(workspace, doc => tocProvider.getForDocument(doc));
      }
      async provideCompletionItems(document, position, context, token) {
        const pathContext = this.#getPathCompletionContext(document, position);
        if (!pathContext) {
          return [];
        }
        const items = [];
        for await (const item of this.#provideCompletionItems(document, position, pathContext, context, token)) {
          items.push(item);
        }
        return items;
      }
      async *#provideCompletionItems(document, position, context, options, token) {
        switch (context.kind) {
          case CompletionContextKind.ReferenceLink:
            {
              yield* this.#provideReferenceSuggestions(document, position, context, token);
              return;
            }
          case CompletionContextKind.LinkDefinition:
          case CompletionContextKind.Link:
          case CompletionContextKind.HtmlAttribute:
            {
              if (!context.isImageLink) {
                if (context.linkPrefix.startsWith("#") && options.includeWorkspaceHeaderCompletions === IncludeWorkspaceHeaderCompletions.onSingleOrDoubleHash || context.linkPrefix.startsWith("##") && (options.includeWorkspaceHeaderCompletions === IncludeWorkspaceHeaderCompletions.onDoubleHash || options.includeWorkspaceHeaderCompletions === IncludeWorkspaceHeaderCompletions.onSingleOrDoubleHash)) {
                  const insertRange = lsp14.Range.create(context.linkTextStartPosition, position);
                  yield* this.#provideWorkspaceHeaderSuggestions(document, position, context, insertRange, token);
                  return;
                }
                const isAnchorInCurrentDoc = context.anchorInfo && context.anchorInfo.beforeAnchor.length === 0;
                if (context.linkPrefix.length === 0 || isAnchorInCurrentDoc) {
                  const insertRange = lsp14.Range.create(context.linkTextStartPosition, position);
                  yield* this.#provideHeaderSuggestions(document, position, context, insertRange, token, true);
                }
                if (token.isCancellationRequested) {
                  return;
                }
                if (!isAnchorInCurrentDoc) {
                  if (context.anchorInfo) {
                    const rawUri = this.#resolveReference(document, context.anchorInfo.beforeAnchor);
                    if (rawUri) {
                      const otherDoc = await openLinkToMarkdownFile(this.#configuration, this.#workspace, rawUri);
                      if (token.isCancellationRequested) {
                        return;
                      }
                      if (otherDoc) {
                        const anchorStartPosition = translatePosition(position, {
                          characterDelta: -(context.anchorInfo.anchorPrefix.length + 1)
                        });
                        const range = lsp14.Range.create(anchorStartPosition, position);
                        yield* this.#provideHeaderSuggestions(otherDoc, position, context, range, token, false);
                      }
                    }
                  } else {
                    yield* this.#providePathSuggestions(document, position, context, token);
                  }
                }
              } else {
                if (!context.anchorInfo && !context.linkPrefix.startsWith("#")) {
                  yield* this.#providePathSuggestions(document, position, context, token);
                }
              }
              return;
            }
        }
      }
      /// [...](...|
      #linkStartPattern = new RegExp(
      // text
      r`\[` + /**/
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
      r`)*` + r`\]` +
      // Destination start
      r`\(\s*(<[^\>\)]*|[^\s\(\)]*)` + r`$`
      // Must match cursor position
      );
      /// [...][...|
      #referenceLinkStartPattern = /\[([^\]]*?)\]\[\s*([^\s\(\)]*)$/;
      /// [ref...|
      #referenceLinkShortHandPrefix = /(?<![\]\)])\[([^\s\(\)]*)$/;
      /// [id]: |
      #definitionPattern = /^\s*\[(?!\^)(?:\\\]|\\\[|[^\]\[\n])+]:\s*([^\s]*)$/m;
      /// [id]: |
      #htmlAttributeStartPattern = /\<(?<tag>\w+)([^>]*)\s(?<attr>\w+)=['"](?<link>[^'"]*)$/m;
      #getPathCompletionContext(document, position) {
        const line = getLine(document, position.line);
        const linePrefixText = line.slice(0, position.character);
        const lineSuffixText = line.slice(position.character);
        const htmlAttributePrefixMatch = linePrefixText.match(this.#htmlAttributeStartPattern);
        if (htmlAttributePrefixMatch?.groups) {
          const validPathAttrs = htmlTagPathAttrs.get(htmlAttributePrefixMatch.groups.tag.toUpperCase());
          if (!validPathAttrs || !validPathAttrs.some(attr => attr === htmlAttributePrefixMatch.groups.attr.toLowerCase())) {
            return void 0;
          }
          const prefix = htmlAttributePrefixMatch.groups.link;
          if (this.#refLooksLikeUrl(prefix)) {
            return void 0;
          }
          const suffix = lineSuffixText.match(/^[^\s'"]*/);
          return this.#createCompletionContext(CompletionContextKind.HtmlAttribute, position, prefix, suffix?.[0] ?? "", false);
        }
        const linkPrefixMatch = linePrefixText.match(this.#linkStartPattern);
        if (linkPrefixMatch) {
          const isAngleBracketLink = linkPrefixMatch[1].startsWith("<");
          const prefix = linkPrefixMatch[1].slice(isAngleBracketLink ? 1 : 0);
          if (this.#refLooksLikeUrl(prefix)) {
            return void 0;
          }
          const isImageLink = linePrefixText.charAt(linkPrefixMatch.index - 1) === "!";
          const suffix = lineSuffixText.match(/^[^\)\s][^\)\s\>]*/);
          return this.#createCompletionContext(CompletionContextKind.Link, position, prefix, suffix?.[0] ?? "", isAngleBracketLink, isImageLink);
        }
        const definitionLinkPrefixMatch = linePrefixText.match(this.#definitionPattern);
        if (definitionLinkPrefixMatch) {
          const isAngleBracketLink = definitionLinkPrefixMatch[1].startsWith("<");
          const prefix = definitionLinkPrefixMatch[1].slice(isAngleBracketLink ? 1 : 0);
          if (this.#refLooksLikeUrl(prefix)) {
            return void 0;
          }
          const suffix = lineSuffixText.match(/^[^\s]*/);
          return this.#createCompletionContext(CompletionContextKind.LinkDefinition, position, prefix, suffix?.[0] ?? "", isAngleBracketLink);
        }
        const fullReferenceLinkPrefixMatch = linePrefixText.match(this.#referenceLinkStartPattern);
        if (fullReferenceLinkPrefixMatch) {
          const prefix = fullReferenceLinkPrefixMatch[2];
          const suffix = lineSuffixText.match(/^[^\]\s]*/);
          return {
            kind: CompletionContextKind.ReferenceLink,
            linkPrefix: prefix,
            linkTextStartPosition: translatePosition(position, {
              characterDelta: -prefix.length
            }),
            linkSuffix: suffix ? suffix[0] : ""
          };
        }
        const shorthandReferenceLinkPrefixMatch = linePrefixText.match(this.#referenceLinkShortHandPrefix);
        if (shorthandReferenceLinkPrefixMatch) {
          const prefix = shorthandReferenceLinkPrefixMatch[1];
          const suffix = lineSuffixText.match(/^[^\]\s]*/);
          return {
            kind: CompletionContextKind.ReferenceLink,
            linkPrefix: prefix,
            linkTextStartPosition: translatePosition(position, {
              characterDelta: -prefix.length
            }),
            linkSuffix: suffix ? suffix[0] : ""
          };
        }
        return void 0;
      }
      #createCompletionContext(kind, position, prefix, suffix, isAngleBracketPath, isImageLink) {
        return {
          kind,
          linkPrefix: prefix,
          linkTextStartPosition: translatePosition(position, {
            characterDelta: -prefix.length
          }),
          linkSuffix: suffix,
          anchorInfo: this.#getAnchorContext(prefix),
          isAngleBracketPath,
          isImageLink
        };
      }
      /**
       * Check if {@param ref} looks like a 'http:' style url.
       */
      #refLooksLikeUrl(prefix) {
        return /^\s*[\w\d\-]+:/.test(prefix);
      }
      #getAnchorContext(prefix) {
        const anchorMatch = prefix.match(/^([^#]*)#([^#]*)$/);
        if (!anchorMatch) {
          return void 0;
        }
        return {
          beforeAnchor: anchorMatch[1],
          anchorPrefix: anchorMatch[2]
        };
      }
      async *#provideReferenceSuggestions(document, position, context, token) {
        const insertionRange = lsp14.Range.create(context.linkTextStartPosition, position);
        const replacementRange = lsp14.Range.create(insertionRange.start, translatePosition(position, {
          characterDelta: context.linkSuffix.length
        }));
        const {
          definitions
        } = await this.#linkProvider.getLinks(document);
        if (token.isCancellationRequested) {
          return;
        }
        for (const def of definitions) {
          yield {
            kind: lsp14.CompletionItemKind.Reference,
            label: def.ref.text,
            detail: l10n6.t(`Reference link '{0}'`, def.ref.text),
            textEdit: {
              newText: def.ref.text,
              insert: insertionRange,
              replace: replacementRange
            }
          };
        }
      }
      async *#provideHeaderSuggestions(document, position, context, insertionRange, token, isCurrentDoc) {
        const toc = await this.#tocProvider.getForContainingDoc(document, token, isCurrentDoc ? {
          includeHtmlIds: true
        } : void 0);
        if (token.isCancellationRequested) {
          return;
        }
        const replacementRange = lsp14.Range.create(insertionRange.start, translatePosition(position, {
          characterDelta: context.linkSuffix.length
        }));
        for (const entry of toc.entries) {
          const completionItem = this.#createTocCompletion(entry, insertionRange, replacementRange, void 0);
          completionItem.labelDetails = {};
          yield completionItem;
        }
      }
      #createTocCompletion(entry, insertionRange, replacementRange, filePathOnSystem) {
        if (entry.kind === "html-id") {
          return this.#createHtmlIdCompletion(entry, insertionRange, replacementRange, filePathOnSystem);
        } else {
          return this.#createHeaderCompletion(entry, insertionRange, replacementRange, filePathOnSystem);
        }
      }
      #createHeaderCompletion(entry, insertionRange, replacementRange, filePathOnSystem) {
        const label = "#" + decodeURIComponent(entry.slug.value);
        const newText = (filePathOnSystem ?? "") + "#" + decodeURIComponent(entry.slug.value);
        return {
          kind: lsp14.CompletionItemKind.Reference,
          label,
          detail: l10n6.t(`Link to '{0}'`, "#".repeat(entry.level) + " " + entry.text),
          textEdit: {
            newText,
            insert: insertionRange,
            replace: replacementRange
          }
        };
      }
      #createHtmlIdCompletion(entry, insertionRange, replacementRange, filePathOnSystem) {
        const label = "#" + decodeURIComponent(entry.slug.value);
        const newText = (filePathOnSystem ?? "") + "#" + decodeURIComponent(entry.slug.value);
        return {
          kind: lsp14.CompletionItemKind.Value,
          label,
          detail: l10n6.t(`Link to HTML id '{0}'`, entry.text),
          textEdit: {
            newText,
            insert: insertionRange,
            replace: replacementRange
          }
        };
      }
      /**
       * Suggestions for headers across  all md files in the workspace
       */
      async *#provideWorkspaceHeaderSuggestions(document, position, context, insertionRange, token) {
        const tocs = await this.#workspaceTocCache.entries();
        if (token.isCancellationRequested) {
          return;
        }
        const replacementRange = lsp14.Range.create(insertionRange.start, translatePosition(position, {
          characterDelta: context.linkSuffix.length
        }));
        for (const [toDoc, toc] of tocs) {
          const isHeaderInCurrentDocument = isSameResource(toDoc, getDocUri(document));
          const rawPath = isHeaderInCurrentDocument ? "" : computeRelativePath(getDocUri(document), toDoc);
          if (typeof rawPath === "undefined") {
            continue;
          }
          const effectiveToc = isHeaderInCurrentDocument ? await this.#tocProvider.getForDocument(document, {
            includeHtmlIds: true
          }) : toc;
          const normalizedPath = this.#normalizeFileNameCompletion(rawPath);
          const path4 = this.#getPathInsertText(context, normalizedPath);
          for (const entry of effectiveToc.entries) {
            const completionItem = this.#createTocCompletion(entry, insertionRange, replacementRange, path4);
            completionItem.filterText = "#" + completionItem.label;
            completionItem.sortText = isHeaderInCurrentDocument ? sortTexts.localHeader : sortTexts.workspaceHeader;
            if (!isHeaderInCurrentDocument && path4) {
              completionItem.detail = l10n6.t(`Link to '# {0}' in '{1}'`, entry.text, path4);
              completionItem.labelDetails = {
                description: path4
              };
            }
            yield completionItem;
          }
        }
      }
      async *#providePathSuggestions(document, position, context, token) {
        const valueBeforeLastSlash = context.linkPrefix.substring(0, context.linkPrefix.lastIndexOf("/") + 1);
        const parentDir = this.#resolveReference(document, valueBeforeLastSlash ? tryDecodeUriComponent(valueBeforeLastSlash) : ".");
        if (!parentDir) {
          return;
        }
        const pathSegmentStart = translatePosition(position, {
          characterDelta: valueBeforeLastSlash.length - context.linkPrefix.length
        });
        const insertRange = lsp14.Range.create(pathSegmentStart, position);
        const pathSegmentEnd = translatePosition(position, {
          characterDelta: context.linkSuffix.length
        });
        const replacementRange = lsp14.Range.create(pathSegmentStart, pathSegmentEnd);
        let dirInfo;
        try {
          dirInfo = await this.#workspace.readDirectory(parentDir);
        } catch {
          return;
        }
        if (token.isCancellationRequested) {
          return;
        }
        for (let [name, type] of dirInfo) {
          const uri2 = Utils2.joinPath(parentDir, name);
          if (isExcludedPath(this.#configuration, uri2)) {
            continue;
          }
          if (!type.isDirectory) {
            name = this.#normalizeFileNameCompletion(name);
          }
          const isDir = type.isDirectory;
          const newText = this.#getPathInsertText(context, name) + (isDir ? "/" : "");
          const label = isDir ? name + "/" : name;
          yield {
            label,
            kind: isDir ? lsp14.CompletionItemKind.Folder : lsp14.CompletionItemKind.File,
            detail: l10n6.t(`Link to '{0}'`, label),
            documentation: this.#getPathDocumentation(uri2, type),
            textEdit: {
              newText,
              insert: insertRange,
              replace: replacementRange
            },
            command: isDir ? {
              command: "editor.action.triggerSuggest",
              title: ""
            } : void 0
          };
        }
      }
      #getPathDocumentation(uri2, stat) {
        let documentation = stat.isDirectory ? inlineCode(uri2.path + "/") : codeLink(uri2.path, uri2);
        if (!stat.isDirectory) {
          const maxMediaWidth = 300;
          switch (getMediaPreviewType(uri2)) {
            case MediaType.Image:
              {
                documentation += `

${imageLink(uri2, "Linked image", maxMediaWidth)}`;
                break;
              }
            case MediaType.Video:
              {
                documentation += `

${video(uri2, maxMediaWidth)}`;
                break;
              }
          }
        }
        return {
          kind: lsp14.MarkupKind.Markdown,
          value: documentation
        };
      }
      #getPathInsertText(context, name) {
        name = name.replaceAll("%", "%25");
        if (context.kind === CompletionContextKind.HtmlAttribute) {
          return name.replaceAll(`"`, "&quot;").replaceAll(`'`, "&apos;");
        }
        if (context.isAngleBracketPath) {
          return escapeForAngleBracketLink(name);
        }
        if (!hasBalancedParens(name)) {
          name = name.replace(/([()])/g, "\\$1");
        }
        return name.replaceAll(" ", "%20");
      }
      #normalizeFileNameCompletion(name) {
        if (this.#configuration.preferredMdPathExtensionStyle === "removeExtension") {
          if (looksLikeMarkdownFilePath(this.#configuration, name)) {
            const ext = extname2(name);
            name = name.slice(0, -ext.length);
          }
        }
        return name;
      }
      #resolveReference(document, ref) {
        const docUri = this.#getFileUriOfTextDocument(document);
        if (ref.startsWith("/")) {
          const workspaceFolder = getWorkspaceFolder(this.#workspace, docUri);
          if (workspaceFolder) {
            return Utils2.joinPath(workspaceFolder, ref);
          } else {
            return this.#resolvePath(docUri, ref.slice(1));
          }
        }
        return this.#resolvePath(docUri, ref);
      }
      #resolvePath(root, ref) {
        try {
          if (root.scheme === Schemes.file) {
            return URI3.file(resolve(dirname(root.fsPath), ref));
          } else {
            return root.with({
              path: resolve(dirname(root.path), ref)
            });
          }
        } catch {
          return void 0;
        }
      }
      #getFileUriOfTextDocument(document) {
        return this.#workspace.getContainingDocument?.(getDocUri(document))?.uri ?? getDocUri(document);
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/smartSelect.js
function getHeadersForPosition(toc, position) {
  const enclosingHeaders = toc.filter(header => header.sectionLocation.range.start.line <= position.line && header.sectionLocation.range.end.line >= position.line);
  const sortedHeaders = enclosingHeaders.sort((header1, header2) => header1.declarationLocation.range.start.line - position.line - (header2.declarationLocation.range.start.line - position.line));
  const onThisLine = toc.find(header => header.declarationLocation.range.start.line === position.line) !== void 0;
  return {
    headers: sortedHeaders,
    headerOnThisLine: onThisLine
  };
}
function createHeaderRange(header, isClosestHeaderToPosition, onHeaderLine, parent, startOfChildRange) {
  const range = header.sectionLocation.range;
  const contentRange = lsp15.Range.create(translatePosition(range.start, {
    lineDelta: 1
  }), range.end);
  if (onHeaderLine && isClosestHeaderToPosition && startOfChildRange) {
    return makeSelectionRange(modifyRange(range, void 0, startOfChildRange), makeSelectionRange(range, parent));
  } else if (onHeaderLine && isClosestHeaderToPosition) {
    return makeSelectionRange(range, parent);
  } else if (isClosestHeaderToPosition && startOfChildRange) {
    return makeSelectionRange(modifyRange(contentRange, void 0, startOfChildRange), makeSelectionRange(contentRange, makeSelectionRange(range, parent)));
  } else {
    return makeSelectionRange(contentRange, makeSelectionRange(range, parent));
  }
}
function getBlockTokensForPosition(tokens, position, parent) {
  const enclosingTokens = tokens.filter(token => !!token.map && token.map[0] <= position.line && token.map[1] > position.line && (!parent || token.map[0] >= parent.range.start.line && token.map[1] <= parent.range.end.line + 1) && isBlockElement(token));
  if (enclosingTokens.length === 0) {
    return [];
  }
  const sortedTokens = enclosingTokens.sort((token1, token2) => token2.map[1] - token2.map[0] - (token1.map[1] - token1.map[0]));
  return sortedTokens;
}
function createBlockRange(block, document, cursorLine, parent) {
  if (block.type === "fence") {
    return createFencedRange(block, cursorLine, document, parent);
  }
  let startLine = isEmptyOrWhitespace(getLine(document, block.map[0])) ? block.map[0] + 1 : block.map[0];
  let endLine = startLine === block.map[1] ? block.map[1] : block.map[1] - 1;
  if (block.type === "paragraph_open" && block.map[1] - block.map[0] === 2) {
    startLine = endLine = cursorLine;
  } else if (isList(block) && isEmptyOrWhitespace(getLine(document, endLine))) {
    endLine = endLine - 1;
  }
  let startChar = 0;
  if (block.type === "tr_open" || block.type === "tbody_open" || block.type === "thead_open") {
    const lineText = getLine(document, startLine);
    const pipeIndex = lineText.indexOf("|");
    if (pipeIndex >= 0) {
      startChar = pipeIndex;
    }
  }
  const range = lsp15.Range.create(startLine, startChar, endLine, getLine(document, endLine).length);
  if (parent && rangeContains(parent.range, range) && !areRangesEqual(parent.range, range)) {
    return makeSelectionRange(range, parent);
  } else if (parent && areRangesEqual(parent.range, range)) {
    return parent;
  } else {
    return makeSelectionRange(range, void 0);
  }
}
async function createInlineRange(document, cursorPosition, parent, linkProvider, token) {
  const lineText = getLine(document, cursorPosition.line);
  const tableCellSelection = createTableCellRange(lineText, cursorPosition.character, cursorPosition.line, parent);
  const boldSelection = createBoldRange(lineText, cursorPosition.character, cursorPosition.line, tableCellSelection ?? parent);
  const italicSelection = createOtherInlineRange(lineText, cursorPosition.character, cursorPosition.line, true, tableCellSelection ?? parent);
  let comboSelection;
  if (boldSelection && italicSelection && !areRangesEqual(boldSelection.range, italicSelection.range)) {
    if (rangeContains(boldSelection.range, italicSelection.range)) {
      comboSelection = createOtherInlineRange(lineText, cursorPosition.character, cursorPosition.line, true, boldSelection);
    } else if (rangeContains(italicSelection.range, boldSelection.range)) {
      comboSelection = createBoldRange(lineText, cursorPosition.character, cursorPosition.line, italicSelection);
    }
  }
  const linkSelection = await createLinkRange(document, cursorPosition, comboSelection ?? boldSelection ?? italicSelection ?? tableCellSelection ?? parent, linkProvider, token);
  if (token.isCancellationRequested) {
    return;
  }
  const inlineCodeBlockSelection = createOtherInlineRange(lineText, cursorPosition.character, cursorPosition.line, false, linkSelection ?? tableCellSelection ?? parent);
  return inlineCodeBlockSelection ?? linkSelection ?? comboSelection ?? boldSelection ?? italicSelection ?? tableCellSelection;
}
function getTableCellBoundaries(lineText) {
  const pipePositions = [];
  for (let i = 0; i < lineText.length; i++) {
    if (lineText[i] === "|" && (i === 0 || lineText[i - 1] !== "\\")) {
      pipePositions.push(i);
    }
  }
  if (pipePositions.length < 2) {
    return [];
  }
  const cells = [];
  for (let i = 0; i < pipePositions.length - 1; i++) {
    cells.push({
      start: pipePositions[i],
      end: pipePositions[i + 1] + 1
    });
  }
  return cells;
}
function isTableSeparatorRow(lineText) {
  const trimmed = lineText.trim();
  if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) {
    return false;
  }
  const content = trimmed.slice(1, -1);
  return /^[\s|:\-]+$/.test(content) && content.includes("-");
}
function createTableCellRange(lineText, cursorChar, cursorLine, parent) {
  if (isTableSeparatorRow(lineText)) {
    return void 0;
  }
  const cells = getTableCellBoundaries(lineText);
  for (const cell of cells) {
    if (cursorChar >= cell.start && cursorChar < cell.end) {
      const cellRange = lsp15.Range.create(cursorLine, cell.start, cursorLine, cell.end);
      const cellSelectionRange = makeSelectionRange(cellRange, parent);
      const contentStart = cell.start + 1;
      const contentEnd = cell.end - 1;
      if (contentStart < contentEnd) {
        const contentRange = lsp15.Range.create(cursorLine, contentStart, cursorLine, contentEnd);
        if (!areRangesEqual(contentRange, cellRange)) {
          return makeSelectionRange(contentRange, cellSelectionRange);
        }
      }
      return cellSelectionRange;
    }
  }
  return void 0;
}
function createFencedRange(token, cursorLine, document, parent) {
  const startLine = token.map[0];
  const endLine = token.map[1] - 1;
  const onFenceLine = cursorLine === startLine || cursorLine === endLine;
  const fenceRange = lsp15.Range.create(startLine, 0, endLine, getLine(document, endLine).length);
  const contentRange = endLine - startLine > 2 && !onFenceLine ? lsp15.Range.create(startLine + 1, 0, endLine - 1, getLine(document, endLine - 1).length) : void 0;
  if (contentRange) {
    return makeSelectionRange(contentRange, makeSelectionRange(fenceRange, parent));
  } else {
    if (parent && areRangesEqual(parent.range, fenceRange)) {
      return parent;
    } else {
      return makeSelectionRange(fenceRange, parent);
    }
  }
}
function createBoldRange(lineText, cursorChar, cursorLine, parent) {
  const regex = /\*\*([^*]+\*?[^*]+\*?[^*]+)\*\*/gim;
  const matches = [...lineText.matchAll(regex)].filter(match => lineText.indexOf(match[0]) <= cursorChar && lineText.indexOf(match[0]) + match[0].length >= cursorChar);
  if (matches.length) {
    const bold = matches[0][0];
    const startIndex = lineText.indexOf(bold);
    const cursorOnStars = cursorChar === startIndex || cursorChar === startIndex + 1 || cursorChar === startIndex + bold.length || cursorChar === startIndex + bold.length - 1;
    const contentAndStars = makeSelectionRange(lsp15.Range.create(cursorLine, startIndex, cursorLine, startIndex + bold.length), parent);
    const content = makeSelectionRange(lsp15.Range.create(cursorLine, startIndex + 2, cursorLine, startIndex + bold.length - 2), contentAndStars);
    return cursorOnStars ? contentAndStars : content;
  }
  return void 0;
}