var require_parse4 = __commonJS({
  "node_modules/node-html-parser/dist/parse.js"(exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.default = void 0;
    var html_1 = require_html();
    Object.defineProperty(exports, "default", {
      enumerable: true,
      get: function () {
        return html_1.parse;
      }
    });
  }
});

// node_modules/node-html-parser/dist/valid.js
var require_valid = __commonJS({
  "node_modules/node-html-parser/dist/valid.js"(exports) {
    "use strict";

    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    var html_1 = require_html();
    function valid(data, options) {
      if (options === void 0) {
        options = {};
      }
      var stack = (0, html_1.base_parse)(data, options);
      return Boolean(stack.length === 1);
    }
    exports.default = valid;
  }
});

// node_modules/node-html-parser/dist/index.js
var require_dist = __commonJS({
  "node_modules/node-html-parser/dist/index.js"(exports) {
    "use strict";

    var __importDefault = exports && exports.__importDefault || function (mod) {
      return mod && mod.__esModule ? mod : {
        "default": mod
      };
    };
    Object.defineProperty(exports, "__esModule", {
      value: true
    });
    exports.NodeType = exports.TextNode = exports.Node = exports.valid = exports.CommentNode = exports.HTMLElement = exports.parse = void 0;
    var comment_1 = __importDefault(require_comment());
    exports.CommentNode = comment_1.default;
    var html_1 = __importDefault(require_html());
    exports.HTMLElement = html_1.default;
    var node_1 = __importDefault(require_node4());
    exports.Node = node_1.default;
    var text_1 = __importDefault(require_text());
    exports.TextNode = text_1.default;
    var type_1 = __importDefault(require_type());
    exports.NodeType = type_1.default;
    var parse_1 = __importDefault(require_parse4());
    var valid_1 = __importDefault(require_valid());
    exports.valid = valid_1.default;
    function parse3(data, options) {
      if (options === void 0) {
        options = {};
      }
      return (0, parse_1.default)(data, options);
    }
    exports.default = parse3;
    exports.parse = parse3;
    parse3.parse = parse_1.default;
    parse3.HTMLElement = html_1.default;
    parse3.CommentNode = comment_1.default;
    parse3.valid = valid_1.default;
    parse3.Node = node_1.default;
    parse3.TextNode = text_1.default;
    parse3.NodeType = type_1.default;
  }
});

// node_modules/vscode-markdown-languageservice/out/util/noLinkRanges.js
var lsp7, inlineCodePattern, InlineRanges, NoLinkRanges;
var init_noLinkRanges = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/noLinkRanges.js"() {
    lsp7 = __toESM(require_main4(), 1);
    init_range();
    inlineCodePattern = /(?<!`)(`+)((?:.+?|.*?(?:(?:\r?\n).+?)*?)(?:\r?\n)?\1)(?!`)/gm;
    InlineRanges = class _InlineRanges {
      static create() {
        return new _InlineRanges();
      }
      #map;
      constructor(data) {
        this.#map = new Map(data);
      }
      get(line) {
        return this.#map.get(line) || [];
      }
      add(range) {
        for (let line = range.start.line; line <= range.end.line; line++) {
          let ranges = this.#map.get(line);
          if (!ranges) {
            ranges = [];
            this.#map.set(line, ranges);
          }
          ranges.push(range);
        }
      }
      concat(newRanges) {
        const result = new _InlineRanges(this.#map);
        for (const range of newRanges) {
          result.add(range);
        }
        return result;
      }
    };
    NoLinkRanges = class _NoLinkRanges {
      multiline;
      inline;
      static compute(tokens, document) {
        const multiline = tokens.filter(t8 => (t8.type === "code_block" || t8.type === "fence" || t8.type === "html_block") && !!t8.map).map(t8 => ({
          type: t8.type,
          range: t8.map
        }));
        const inlineRanges = InlineRanges.create();
        const text = document.getText();
        for (const match of text.matchAll(inlineCodePattern)) {
          const startOffset = match.index ?? 0;
          const startPosition = document.positionAt(startOffset);
          inlineRanges.add(lsp7.Range.create(startPosition, document.positionAt(startOffset + match[0].length)));
        }
        return new _NoLinkRanges(multiline, inlineRanges);
      }
      constructor(multiline, inline) {
        this.multiline = multiline;
        this.inline = inline;
      }
      contains(position, excludeType = "") {
        return this.multiline.some(({
          type,
          range
        }) => type !== excludeType && position.line >= range[0] && position.line < range[1]) || !!this.inline.get(position.line)?.some(inlineRange => rangeContains(inlineRange, position));
      }
      concatInline(inlineRanges) {
        return new _NoLinkRanges(this.multiline, this.inline.concat(inlineRanges));
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/lazy.js
function lazy(getValue) {
  return new LazyValue(getValue);
}
var LazyValue;
var init_lazy = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/lazy.js"() {
    LazyValue = class _LazyValue {
      #hasValue = false;
      #value;
      #getValue;
      constructor(getValue) {
        this.#getValue = getValue;
      }
      get value() {
        if (!this.#hasValue) {
          this.#hasValue = true;
          this.#value = this.#getValue();
        }
        return this.#value;
      }
      get hasValue() {
        return this.#hasValue;
      }
      map(f) {
        return new _LazyValue(() => f(this.value));
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/workspaceCache.js
var import_vscode_languageserver_protocol2, MdDocumentInfoCache, MdWorkspaceInfoCache;
var init_workspaceCache = __esm({
  "node_modules/vscode-markdown-languageservice/out/workspaceCache.js"() {
    import_vscode_languageserver_protocol2 = __toESM(require_main4(), 1);
    init_textDocument();
    init_dispose();
    init_lazy();
    init_resourceMap();
    MdDocumentInfoCache = class extends Disposable {
      #cache = new ResourceMap();
      #loadingDocuments = new ResourceMap();
      #workspace;
      #getValue;
      constructor(workspace, getValue) {
        super();
        this.#workspace = workspace;
        this.#getValue = getValue;
        this._register(this.#workspace.onDidChangeMarkdownDocument(doc => this.#invalidate(doc)));
        this._register(this.#workspace.onDidDeleteMarkdownDocument(this.#onDidDeleteDocument, this));
      }
      async get(resource) {
        let existing = this.#cache.get(resource);
        if (existing) {
          return existing.value.value;
        }
        const doc = await this.#loadDocument(resource);
        if (!doc) {
          return void 0;
        }
        existing = this.#cache.get(resource);
        if (existing) {
          return existing.value.value;
        }
        return this.#resetEntry(doc)?.value;
      }
      getForDocument(document) {
        const existing = this.#cache.get(getDocUri(document));
        if (existing) {
          return existing.value.value;
        }
        return this.#resetEntry(document).value;
      }
      #loadDocument(resource) {
        const existing = this.#loadingDocuments.get(resource);
        if (existing) {
          return existing;
        }
        const p = this.#workspace.openMarkdownDocument(resource);
        this.#loadingDocuments.set(resource, p);
        p.finally(() => {
          this.#loadingDocuments.delete(resource);
        });
        return p;
      }
      #resetEntry(document) {
        const uri2 = getDocUri(document);
        const existing = this.#cache.get(uri2);
        if (existing) {
          existing.cts.cancel();
          existing.cts.dispose();
        }
        const cts = new import_vscode_languageserver_protocol2.CancellationTokenSource();
        const value = lazy(() => this.#getValue(document, cts.token));
        this.#cache.set(uri2, {
          value,
          cts
        });
        return value;
      }
      #invalidate(document) {
        if (this.#cache.has(getDocUri(document))) {
          this.#resetEntry(document);
        }
      }
      #onDidDeleteDocument(resource) {
        this.#evict(resource);
      }
      invalidate(resource) {
        this.#evict(resource);
      }
      #evict(resource) {
        const entry = this.#cache.get(resource);
        if (entry) {
          entry.cts.cancel();
          entry.cts.dispose();
          this.#cache.delete(resource);
        }
      }
    };
    MdWorkspaceInfoCache = class extends Disposable {
      #cache = new ResourceMap();
      #init;
      #workspace;
      #getValue;
      constructor(workspace, getValue) {
        super();
        this.#workspace = workspace;
        this.#getValue = getValue;
        this._register(this.#workspace.onDidChangeMarkdownDocument(this.#onDidChangeDocument, this));
        this._register(this.#workspace.onDidCreateMarkdownDocument(this.#onDidChangeDocument, this));
        this._register(this.#workspace.onDidDeleteMarkdownDocument(this.#onDidDeleteDocument, this));
      }
      async entries() {
        await this.#ensureInit();
        return Promise.all(Array.from(this.#cache.entries(), async ([k, v]) => {
          return [k, await v.value.value];
        }));
      }
      async values() {
        await this.#ensureInit();
        return Promise.all(Array.from(this.#cache.entries(), x => x[1].value.value));
      }
      async getForDocs(docs) {
        for (const doc of docs) {
          if (!this.#cache.has(getDocUri(doc))) {
            this.#update(doc);
          }
        }
        return Promise.all(docs.map(doc => this.#cache.get(getDocUri(doc)).value.value));
      }
      async #ensureInit() {
        if (!this.#init) {
          this.#init = this.#populateCache();
        }
        await this.#init;
      }
      async #populateCache() {
        const markdownDocuments = await this.#workspace.getAllMarkdownDocuments();
        for (const document of markdownDocuments) {
          if (!this.#cache.has(getDocUri(document))) {
            this.#update(document);
          }
        }
      }
      #update(document) {
        const cts = new import_vscode_languageserver_protocol2.CancellationTokenSource();
        this.#cache.set(getDocUri(document), {
          value: lazy(() => this.#getValue(document, cts.token)),
          cts
        });
      }
      #onDidChangeDocument(document) {
        this.#update(document);
      }
      #onDidDeleteDocument(resource) {
        const entry = this.#cache.get(resource);
        if (entry) {
          entry.cts.cancel();
          entry.cts.dispose();
          this.#cache.delete(resource);
        }
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/tableOfContents.js
var lsp8, import_node_html_parser, TableOfContents, MdTableOfContentsProvider;
var init_tableOfContents = __esm({
  "node_modules/vscode-markdown-languageservice/out/tableOfContents.js"() {
    lsp8 = __toESM(require_main4(), 1);
    import_node_html_parser = __toESM(require_dist(), 1);
    init_logging();
    init_textDocument();
    init_dispose();
    init_noLinkRanges();
    init_resourceMap();
    init_workspaceCache();
    TableOfContents = class _TableOfContents {
      entries;
      static async create(parser, document, token, options) {
        const tokens = await parser.tokenize(document);
        if (token.isCancellationRequested) {
          return new _TableOfContents([], parser.slugifier);
        }
        const headerEntries = await this.#buildTocFromTokens(parser, document, tokens, token);
        if (token.isCancellationRequested) {
          return new _TableOfContents([], parser.slugifier);
        }
        if (options?.includeHtmlIds) {
          const htmlIdEntries = this.#getHtmlIdEntries(parser, document, tokens);
          const headerSlugs = new Set(headerEntries.map(e => e.slug.value));
          const uniqueHtmlIds = htmlIdEntries.filter(e => !headerSlugs.has(e.slug.value));
          return new _TableOfContents([...headerEntries, ...uniqueHtmlIds], parser.slugifier);
        }
        return new _TableOfContents(headerEntries, parser.slugifier);
      }
      static async createForContainingDoc(parser, workspace, document, token, options) {
        const context = workspace.getContainingDocument?.(getDocUri(document));
        if (context) {
          const entries = (await Promise.all(Array.from(context.children, async cell => {
            const doc = await workspace.openMarkdownDocument(cell.uri);
            if (!doc || token.isCancellationRequested) {
              return [];
            }
            return this.#buildToc(parser, doc, token, options);
          }))).flat();
          return new _TableOfContents(entries, parser.slugifier);
        }
        return this.create(parser, document, token, options);
      }
      static async #buildToc(parser, document, token, options) {
        const tokens = await parser.tokenize(document);
        if (token.isCancellationRequested) {
          return [];
        }
        const headerEntries = await this.#buildTocFromTokens(parser, document, tokens, token);
        if (options?.includeHtmlIds) {
          const htmlIdEntries = this.#getHtmlIdEntries(parser, document, tokens);
          const headerSlugs = new Set(headerEntries.map(e => e.slug.value));
          const uniqueHtmlIds = htmlIdEntries.filter(e => !headerSlugs.has(e.slug.value));
          return [...headerEntries, ...uniqueHtmlIds];
        }
        return headerEntries;
      }
      static async #buildTocFromTokens(parser, document, tokens, _token) {
        const docUri = getDocUri(document);
        const toc = [];
        const slugBuilder = parser.slugifier.createBuilder();
        const headers = [];
        let currentHeader;
        for (const token of tokens) {
          switch (token.type) {
            case "heading_open":
              {
                currentHeader = {
                  open: token,
                  body: []
                };
                headers.push(currentHeader);
                break;
              }
            case "heading_close":
              {
                currentHeader = void 0;
                break;
              }
            default:
              {
                currentHeader?.body.push(token);
                break;
              }
          }
        }
        for (const {
          open,
          body
        } of headers) {
          if (!open.map) {
            continue;
          }
          const lineNumber = open.map[0];
          const line = getLine(document, lineNumber);
          const bodyText = _TableOfContents.#getHeaderTitleAsPlainText(body);
          const slug = slugBuilder.add(bodyText);
          const headerLocation = {
            uri: docUri.toString(),
            range: lsp8.Range.create(lineNumber, 0, lineNumber, line.length)
          };
          const headerTextLocation = {
            uri: docUri.toString(),
            range: lsp8.Range.create(lineNumber, line.match(/^#+\s*/)?.[0].length ?? 0, lineNumber, line.length - (line.match(/\s*#*$/)?.[0].length ?? 0))
          };
          toc.push({
            kind: "header",
            slug,
            text: bodyText.trim(),
            level: _TableOfContents.#getHeaderLevel(open.markup),
            sectionLocation: headerLocation,
            // Populated in next steps
            declarationLocation: headerLocation,
            idDeclarationLocation: headerTextLocation
          });
        }
        return toc.map((entry, startIndex) => {
          if (entry.kind !== "header") {
            return entry;
          }
          ;
          let end = void 0;
          for (let i = startIndex + 1; i < toc.length; ++i) {
            const targetToc = toc[i];
            if (targetToc.kind === "header" && targetToc.level <= entry.level) {
              end = targetToc.declarationLocation.range.start.line - 1;
              break;
            }
          }
          const endLine = end ?? document.lineCount - 1;
          return {
            ...entry,
            sectionLocation: {
              uri: docUri.toString(),
              range: lsp8.Range.create(entry.sectionLocation.range.start, {
                line: endLine,
                character: getLine(document, endLine).length
              })
            }
          };
        });
      }
      static #getHeaderLevel(markup) {
        if (markup === "=") {
          return 1;
        } else if (markup === "-") {
          return 2;
        } else {
          return markup.length;
        }
      }
      static #tokenToPlainText(token) {
        if (token.children) {
          return token.children.map(_TableOfContents.#tokenToPlainText).join("");
        }
        switch (token.type) {
          case "text":
          case "emoji":
          case "code_inline":
            return token.content;
          default:
            return "";
        }
      }
      static #getHeaderTitleAsPlainText(headerTitleParts) {
        return headerTitleParts.map(_TableOfContents.#tokenToPlainText).join("").trim();
      }
      static #htmlIdAttrPattern = /\bid\s*=\s*["']/i;
      static #getHtmlIdEntries(parser, document, tokens) {
        const text = document.getText();
        if (!/<\w/.test(text)) {
          return [];
        }
        let tree;
        try {
          tree = (0, import_node_html_parser.parse)(text);
        } catch {
          return [];
        }
        const docUri = getDocUri(document);
        const noLinkRanges = NoLinkRanges.compute(tokens, document);
        const entries = [];
        const existingSlugs = /* @__PURE__ */new Set();
        this.#collectHtmlIdEntries(tree, document, parser, docUri, noLinkRanges, existingSlugs, entries);
        return entries;
      }
      static #collectHtmlIdEntries(node, document, parser, docUri, noLinkRanges, existingSlugs, entries) {
        const idValue = node.attributes?.["id"];
        if (idValue) {
          const attrMatch = node.outerHTML.match(this.#htmlIdAttrPattern);
          if (attrMatch) {
            const offset = node.range[0] + attrMatch.index + attrMatch[0].length;
            const position = document.positionAt(offset);
            if (!noLinkRanges.contains(position, "html_block")) {
              const slug = parser.slugifier.fromFragment(idValue);
              if (!existingSlugs.has(slug.value)) {
                existingSlugs.add(slug.value);
                const endPosition = document.positionAt(offset + idValue.length);
                entries.push({
                  kind: "html-id",
                  slug,
                  text: idValue,
                  declarationLocation: {
                    uri: docUri.toString(),
                    range: lsp8.Range.create(position, endPosition)
                  }
                });
              }
            }
          }
        }
        for (const child of node.childNodes) {
          if (child instanceof import_node_html_parser.HTMLElement) {
            this.#collectHtmlIdEntries(child, document, parser, docUri, noLinkRanges, existingSlugs, entries);
          }
        }
      }
      #slugifier;
      constructor(entries, slugifier) {
        this.entries = entries;
        this.#slugifier = slugifier;
      }
      lookupByFragment(fragmentText) {
        const slug = this.#slugifier.fromFragment(fragmentText);
        return this.entries.find(entry => entry.slug.equals(slug));
      }
      lookupByHeading(text) {
        const slug = this.#slugifier.fromHeading(text);
        return this.entries.find(entry => entry.slug.equals(slug));
      }
      lookByLink(link) {
        return link.isAngleBracketLink ? this.lookupByHeading(link.fragment) : this.lookupByFragment(link.fragment);
      }
    };
    MdTableOfContentsProvider = class extends Disposable {
      #cache;
      #htmlIdResources = new ResourceMap();
      #parser;
      #workspace;
      #logger;
      constructor(parser, workspace, logger) {
        super();
        this.#parser = parser;
        this.#workspace = workspace;
        this.#logger = logger;
        this.#cache = this._register(new MdDocumentInfoCache(workspace, (doc, token) => {
          const includeHtmlIds = this.#htmlIdResources.has(getDocUri(doc));
          this.#logger.log(LogLevel.Debug, "TableOfContentsProvider.create", {
            document: doc.uri,
            version: doc.version,
            includeHtmlIds
          });
          return TableOfContents.create(parser, doc, token, {
            includeHtmlIds
          });
        }));
      }
      get(resource, options) {
        if (options?.includeHtmlIds && !this.#htmlIdResources.has(resource)) {
          this.#htmlIdResources.set(resource, true);
          this.#cache.invalidate(resource);
        }
        return this.#cache.get(resource);
      }
      getForDocument(doc, options) {
        const uri2 = getDocUri(doc);
        if (options?.includeHtmlIds && !this.#htmlIdResources.has(uri2)) {
          this.#htmlIdResources.set(uri2, true);
          this.#cache.invalidate(uri2);
        }
        return this.#cache.getForDocument(doc);
      }
      getForContainingDoc(doc, token, options) {
        return TableOfContents.createForContainingDoc(this.#parser, this.#workspace, doc, token, options);
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/types/inMemoryDocument.js
var tempDocVersion, InMemoryDocument;
var init_inMemoryDocument = __esm({
  "node_modules/vscode-markdown-languageservice/out/types/inMemoryDocument.js"() {
    init_main();
    tempDocVersion = -1;
    InMemoryDocument = class {
      version;
      #doc;
      $uri;
      uri;
      constructor(uri2, contents, version = 0) {
        this.version = version;
        this.$uri = uri2;
        this.uri = uri2.toString();
        this.#doc = TextDocument.create(this.uri, "markdown", version, contents);
      }
      get lineCount() {
        return this.#doc.lineCount;
      }
      positionAt(offset) {
        return this.#doc.positionAt(offset);
      }
      offsetAt(position) {
        return this.#doc.offsetAt(position);
      }
      getText(range) {
        return this.#doc.getText(range);
      }
      replaceContents(newContent) {
        this.#update([{
          text: newContent
        }]);
        return this;
      }
      applyEdits(textEdits) {
        this.#update(textEdits.map(x => ({
          range: x.range,
          text: x.newText
        })));
        return this;
      }
      previewEdits(textEdits) {
        return TextDocument.applyEdits(this.#doc, textEdits);
      }
      #update(changes) {
        const newVersion = this.version < 0 ? this.version : this.version + 1;
        this.version = newVersion;
        TextDocument.update(this.#doc, changes, newVersion);
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/mdLinks.js
function escapeForAngleBracketLink(linkText) {
  return linkText.replace(/([<>])/g, "\\$1");
}
function needsAngleBracketLink(linkText) {
  if (linkText.startsWith("<") || /\s|[\u007F\u0000-\u001f]/.test(linkText)) {
    return true;
  }
  return !hasBalancedParens(linkText);
}
function hasBalancedParens(linkText) {
  if (!/[\(\)]/.test(linkText)) {
    return true;
  }
  let previousChar = "";
  let nestingCount = 0;
  for (const char of linkText) {
    if (char === "(" && previousChar !== "\\") {
      nestingCount++;
    } else if (char === ")" && previousChar !== "\\") {
      nestingCount--;
    }
    if (nestingCount < 0) {
      return false;
    }
    previousChar = char;
  }
  return nestingCount === 0;
}
function removeNewUriExtIfNeeded(config2, originalHref, newUri) {
  if (shouldRemoveNewUriExt(config2, originalHref, newUri)) {
    const editExt = Utils2.extname(newUri);
    return newUri.with({
      path: newUri.path.slice(0, newUri.path.length - editExt.length)
    });
  }
  return newUri;
}
function shouldRemoveNewUriExt(config2, originalHref, newUri) {
  if (!looksLikeMarkdownUri(config2, newUri)) {
    return false;
  }
  switch (config2.preferredMdPathExtensionStyle) {
    case PreferredMdPathExtensionStyle.removeExtension:
      return true;
    case PreferredMdPathExtensionStyle.includeExtension:
      return false;
    case PreferredMdPathExtensionStyle.auto:
    case void 0:
      return !Utils2.extname(originalHref.path);
  }
}
function resolveInternalDocumentLink(sourceDocUri, linkText, workspace) {
  const tempUri = URI3.parse(`vscode-resource:${linkText}`);
  const docUri = workspace.getContainingDocument?.(sourceDocUri)?.uri ?? sourceDocUri;
  let resourceUri;
  if (!tempUri.path) {
    if (typeof tempUri.fragment !== "string") {
      return void 0;
    }
    resourceUri = sourceDocUri;
  } else if (tempUri.path[0] === "/") {
    const root = getWorkspaceFolder(workspace, docUri);
    if (root) {
      resourceUri = Utils2.joinPath(root, tempUri.path);
    }
  } else {
    if (docUri.scheme === Schemes.untitled) {
      const root = getWorkspaceFolder(workspace, docUri);
      if (root) {
        resourceUri = Utils2.joinPath(root, tempUri.path);
      }
    } else {
      const base = Utils2.dirname(docUri);
      resourceUri = Utils2.joinPath(base, tempUri.path);
    }
  }
  if (!resourceUri) {
    return void 0;
  }
  return {
    resource: resourceUri,
    linkFragment: tempUri.fragment
  };
}
var init_mdLinks = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/mdLinks.js"() {
    init_config();
    init_workspace();
    init_path();
    init_schemes();
    init_vscodeUri();
  }
});

// node_modules/vscode-markdown-languageservice/out/util/uri.js
function tryDecodeUri(str) {
  try {
    return decodeURI(str);
  } catch {
    return str;
  }
}
var init_uri = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/uri.js"() {}
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/references.js
var MdReferenceKind, MdReferencesProvider;