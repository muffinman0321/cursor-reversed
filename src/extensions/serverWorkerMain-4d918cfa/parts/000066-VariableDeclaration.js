var URI3, Utils2;
var init_vscodeUri = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/vscodeUri.js"() {
    init_vscode_uri_default_export();
    URI3 = vscode_uri_default_export_default.URI;
    Utils2 = vscode_uri_default_export_default.Utils;
  }
});

// node_modules/vscode-markdown-languageservice/out/util/number.js
var maxLspUInt;
var init_number = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/number.js"() {
    maxLspUInt = 2147483647;
  }
});

// node_modules/vscode-markdown-languageservice/out/types/textDocument.js
function getLine(doc, line) {
  return doc.getText(lsp.Range.create(line, 0, line, maxLspUInt)).replace(/\r?\n$/, "");
}
function getDocUri(doc) {
  return doc.$uri ?? URI3.parse(doc.uri);
}
var lsp;
var init_textDocument = __esm({
  "node_modules/vscode-markdown-languageservice/out/types/textDocument.js"() {
    lsp = __toESM(require_main4(), 1);
    init_vscodeUri();
    init_number();
  }
});

// node_modules/vscode-markdown-languageservice/out/util/editBuilder.js
var lsp2, WorkspaceEditBuilder;
var init_editBuilder = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/editBuilder.js"() {
    lsp2 = __toESM(require_main4(), 1);
    WorkspaceEditBuilder = class {
      #changes = {};
      #documentChanges = [];
      replace(resource, range, newText) {
        this.#addEdit(resource, lsp2.TextEdit.replace(range, newText));
      }
      insert(resource, position, newText) {
        this.#addEdit(resource, lsp2.TextEdit.insert(position, newText));
      }
      #addEdit(resource, edit) {
        const resourceKey = resource.toString();
        let edits = this.#changes[resourceKey];
        if (!edits) {
          edits = [];
          this.#changes[resourceKey] = edits;
        }
        edits.push(edit);
      }
      getEdit() {
        const textualChanges = Object.entries(this.#changes).map(([uri2, edits]) => {
          return lsp2.TextDocumentEdit.create({
            uri: uri2,
            version: null
          }, edits);
        });
        return {
          documentChanges: [...textualChanges, ...this.#documentChanges]
        };
      }
      renameFile(targetUri, resolvedNewFilePath) {
        this.#documentChanges.push(lsp2.RenameFile.create(targetUri.toString(), resolvedNewFilePath.toString()));
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/schemes.js
var Schemes;
var init_schemes = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/schemes.js"() {
    Schemes = Object.freeze({
      file: "file",
      untitled: "untitled"
    });
  }
});

// node_modules/vscode-markdown-languageservice/out/util/path.js
import * as path from "node:path";
function isSameResource(a, b) {
  return a.toString() === b.toString();
}
function isParentDir(parent, maybeChild) {
  if (parent.scheme === maybeChild.scheme && parent.authority === maybeChild.authority) {
    const relative2 = path.relative(parent.path, maybeChild.path);
    return !relative2.startsWith("..");
  }
  return false;
}
function computeRelativePath(fromDoc, toDoc, preferDotSlash = false) {
  if (fromDoc.scheme === toDoc.scheme && fromDoc.scheme !== Schemes.untitled) {
    const rootDir = Utils2.dirname(fromDoc);
    let newLink = path.posix.relative(rootDir.path, toDoc.path);
    if (preferDotSlash && !(newLink.startsWith("../") || newLink.startsWith("..\\"))) {
      newLink = "./" + newLink;
    }
    return newLink;
  }
  return void 0;
}
function looksLikePathToResource(configuration, path4, target) {
  if (path4.fsPath === target.fsPath) {
    return true;
  }
  return configuration.markdownFileExtensions.some(ext => path4.with({
    path: path4.path + "." + ext
  }).fsPath === target.fsPath);
}
function looksLikeMarkdownUri(config2, resolvedHrefPath) {
  return looksLikeMarkdownExt(config2, Utils2.extname(resolvedHrefPath));
}
function looksLikeMarkdownFilePath(config2, fileName) {
  return looksLikeMarkdownExt(config2, path.extname(fileName));
}
function looksLikeMarkdownExt(config2, rawExt) {
  return config2.markdownFileExtensions.includes(rawExt.toLowerCase().replace(".", ""));
}
function parseLocationInfoFromFragment(fragment) {
  const match = fragment.match(/^L?(?<startLine>\d+)(?:,(?<startCol>\d+))?(?:-L?(?<endLine>\d+)(?:,(?<endCol>\d+))?)?$/i);
  if (!match?.groups) {
    return void 0;
  }
  const startLine = +match.groups["startLine"] - 1;
  if (isNaN(startLine)) {
    return void 0;
  }
  const startCol = +match.groups["startCol"] - 1;
  const start = {
    line: startLine,
    character: isNaN(startCol) ? 0 : startCol
  };
  if (match.groups["endLine"] !== void 0) {
    const endLine = +match.groups["endLine"] - 1;
    if (isNaN(endLine)) {
      return void 0;
    }
    const endCol = +match.groups["endCol"] - 1;
    const end = {
      line: endLine,
      character: isNaN(endCol) ? 0 : endCol
    };
    return {
      start,
      end
    };
  }
  return {
    start,
    end: start
  };
}
var init_path = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/path.js"() {
    init_schemes();
    init_vscodeUri();
  }
});

// node_modules/vscode-markdown-languageservice/out/util/string.js
function isEmptyOrWhitespace(str) {
  return /^\s*$/.test(str);
}
function fuzzyContains(target, query) {
  if (target.length < query.length) {
    return false;
  }
  const queryLen = query.length;
  const targetLower = target.toLowerCase();
  let index = 0;
  let lastIndexOf = -1;
  while (index < queryLen) {
    const indexOf = targetLower.indexOf(query[index], lastIndexOf + 1);
    if (indexOf < 0) {
      return false;
    }
    lastIndexOf = indexOf;
    index++;
  }
  return true;
}
var r;
var init_string = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/string.js"() {
    r = String.raw;
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/organizeLinkDefs.js
function getExistingDefinitionBlock(doc, orderedDefinitions) {
  if (!orderedDefinitions.length) {
    return void 0;
  }
  const lastDef = orderedDefinitions[orderedDefinitions.length - 1];
  const textAfter = doc.getText(lsp3.Range.create(lastDef.source.range.end.line + 1, 0, maxLspUInt, 0));
  if (isEmptyOrWhitespace(textAfter)) {
    let prevDef = lastDef;
    for (let i = orderedDefinitions.length - 1; i >= 0; --i) {
      const def = orderedDefinitions[i];
      if (def.source.range.start.line < prevDef.source.range.start.line - 1) {
        break;
      }
      prevDef = def;
    }
    return {
      startLine: prevDef.source.range.start.line,
      endLine: lastDef.source.range.start.line
    };
  }
  return void 0;
}
var lsp3, MdOrganizeLinkDefinitionProvider;
var init_organizeLinkDefs = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/organizeLinkDefs.js"() {
    lsp3 = __toESM(require_main4(), 1);
    init_documentLink();
    init_textDocument();
    init_number();
    init_string();
    MdOrganizeLinkDefinitionProvider = class {
      #linkProvider;
      constructor(linkProvider) {
        this.#linkProvider = linkProvider;
      }
      async getOrganizeLinkDefinitionEdits(doc, options, token) {
        const links = await this.#linkProvider.getLinks(doc);
        if (token.isCancellationRequested) {
          return [];
        }
        const definitions = links.links.filter(link => link.kind === MdLinkKind.Definition);
        if (!definitions.length) {
          return [];
        }
        const existingDefBlockRange = getExistingDefinitionBlock(doc, definitions);
        const edits = [];
        for (const group of this.#getDefinitionBlockGroups(doc, definitions)) {
          if (!existingDefBlockRange || group.startLine < existingDefBlockRange.startLine) {
            edits.push({
              newText: "",
              range: lsp3.Range.create(group.startLine, 0, group.endLine, getLine(doc, group.endLine).length)
            });
          }
        }
        const sortedDefs = [...definitions];
        sortedDefs.sort((a, b) => a.ref.text.localeCompare(b.ref.text));
        const newDefs = sortedDefs.filter(def => {
          if (!options.removeUnused) {
            return true;
          }
          return links.links.some(link => {
            return link.kind === MdLinkKind.Link && link.href.kind === HrefKind.Reference && link.href.ref === def.ref.text;
          });
        });
        const defBlock = newDefs.map(def => `[${def.ref.text}]: ${def.source.hrefText}`).join("\n");
        if (existingDefBlockRange) {
          const hasLeadingWhiteSpace = existingDefBlockRange.startLine <= 0 || isEmptyOrWhitespace(getLine(doc, existingDefBlockRange.startLine - 1));
          if (!edits.length && newDefs.length === definitions.length && definitions.every((def, i) => def.ref === newDefs[i].ref)) {
            return [];
          }
          edits.push({
            newText: (hasLeadingWhiteSpace ? "" : "\n") + defBlock,
            range: lsp3.Range.create(existingDefBlockRange.startLine, 0, existingDefBlockRange.endLine, getLine(doc, existingDefBlockRange.endLine).length)
          });
        } else {
          const line = this.#getLastNonWhitespaceLine(doc, definitions);
          edits.push({
            newText: (line === doc.lineCount - 1 ? "\n\n" : "\n") + defBlock,
            range: lsp3.Range.create(line + 1, 0, doc.lineCount, 0)
          });
        }
        return edits;
      }
      *#getDefinitionBlockGroups(doc, definitions) {
        if (!definitions.length) {
          return;
        }
        let i = 0;
        const startDef = definitions[i];
        let endDef = startDef;
        for (; i < definitions.length - 1; ++i) {
          const nextDef = definitions[i + 1];
          if (nextDef.source.range.start.line === endDef.source.range.start.line + 1) {
            endDef = nextDef;
          } else {
            break;
          }
        }
        yield {
          startLine: startDef.source.range.start.line,
          endLine: endDef.source.range.start.line
        };
        yield* this.#getDefinitionBlockGroups(doc, definitions.slice(i + 1));
      }
      #getLastNonWhitespaceLine(doc, orderedDefinitions) {
        const lastDef = orderedDefinitions[orderedDefinitions.length - 1];
        const textAfter = doc.getText(lsp3.Range.create(lastDef.source.range.end.line + 1, 0, maxLspUInt, 0));
        const lines = textAfter.split(/\r\n|\n/g);
        for (let i = lines.length - 1; i >= 0; --i) {
          if (!isEmptyOrWhitespace(lines[i])) {
            return lastDef.source.range.start.line + 1 + i;
          }
        }
        return lastDef.source.range.start.line;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/util.js
function codeActionKindContains(kindA, kindB) {
  return kindA === kindB || kindB.startsWith(kindA + ".");
}
var init_util = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/util.js"() {}
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/extractLinkDef.js
function createAddDefinitionEdit(doc, existingDefinitions, newDefs) {
  const defBlock = getExistingDefinitionBlock(doc, existingDefinitions);
  const newDefText = newDefs.map(({
    definitionText,
    placeholder
  }) => `[${placeholder}]: ${definitionText}`).join("\n");
  if (!defBlock) {
    return lsp4.TextEdit.insert({
      line: doc.lineCount,
      character: 0
    }, "\n\n" + newDefText);
  } else {
    const line = getLine(doc, defBlock.endLine);
    return lsp4.TextEdit.insert({
      line: defBlock.endLine,
      character: line.length
    }, "\n" + newDefText);
  }
}
function getLinkTargetText(doc, link) {
  const afterHrefRange = link.kind === MdLinkKind.AutoLink ? link.source.targetRange : lsp4.Range.create(translatePosition(link.source.targetRange.start, {
    characterDelta: 1
  }), translatePosition(link.source.targetRange.end, {
    characterDelta: -1
  }));
  return doc.getText(afterHrefRange);
}
var l10n, lsp4, _a, MdExtractLinkDefinitionCodeActionProvider;
var init_extractLinkDef = __esm({
  "node_modules/vscode-markdown-languageservice/out/languageFeatures/codeActions/extractLinkDef.js"() {
    l10n = __toESM(require_main6(), 1);
    lsp4 = __toESM(require_main4(), 1);
    init_documentLink();
    init_position();
    init_range();
    init_textDocument();
    init_editBuilder();
    init_path();
    init_organizeLinkDefs();
    init_util();
    MdExtractLinkDefinitionCodeActionProvider = class {
      static genericTitle = l10n.t("Extract to link definition");
      static #kind = lsp4.CodeActionKind.RefactorExtract + ".linkDefinition";
      static notOnLinkAction = {
        title: this.genericTitle,
        kind: this.#kind,
        disabled: {
          reason: l10n.t("Not on link")
        }
      };
      static alreadyRefLinkAction = {
        title: this.genericTitle,
        kind: this.#kind,
        disabled: {
          reason: l10n.t("Link is already a reference")
        }
      };
      #linkProvider;
      constructor(linkProvider) {
        this.#linkProvider = linkProvider;
      }
      async getActions(doc, range, context, token) {
        if (!this.#isEnabled(context)) {
          return [];
        }
        const linkInfo = await this.#linkProvider.getLinks(doc);
        if (token.isCancellationRequested) {
          return [];
        }
        const linksInRange = linkInfo.links.filter(link => link.kind !== MdLinkKind.Definition && rangeIntersects(range, link.source.range));
        if (!linksInRange.length) {
          return [_a.notOnLinkAction];
        }
        linksInRange.sort((a, b) => comparePosition(b.source.range.start, a.source.range.start));
        const targetLink = linksInRange.find(link => link.href.kind === HrefKind.External || link.href.kind === HrefKind.Internal);
        if (!targetLink) {
          return [_a.alreadyRefLinkAction];
        }
        return [this.#getExtractLinkAction(doc, linkInfo, targetLink)];
      }
      #isEnabled(context) {
        if (typeof context.only === "undefined") {
          return true;
        }
        return context.only.some(kind => codeActionKindContains(lsp4.CodeActionKind.Refactor, kind));
      }
      #getExtractLinkAction(doc, linkInfo, targetLink) {
        const builder = new WorkspaceEditBuilder();
        const resource = getDocUri(doc);
        const placeholder = this.#getPlaceholder(linkInfo.definitions);
        for (const link of linkInfo.links) {
          if (link.kind === MdLinkKind.Link || link.kind === MdLinkKind.AutoLink) {
            if (this.#matchesHref(targetLink.href, link)) {
              const targetRange = link.kind === MdLinkKind.AutoLink ? link.source.range : link.source.targetRange;
              builder.replace(resource, targetRange, `[${placeholder}]`);
            }
          }
        }
        const definitionText = getLinkTargetText(doc, targetLink).trim();
        const definitions = linkInfo.links.filter(link => link.kind === MdLinkKind.Definition);
        const defEdit = createAddDefinitionEdit(doc, definitions, [{
          definitionText,
          placeholder
        }]);
        builder.insert(resource, defEdit.range.start, defEdit.newText);
        const renamePosition = translatePosition(targetLink.source.targetRange.start, {
          characterDelta: 1
        });
        return {
          title: _a.genericTitle,
          kind: _a.#kind,
          edit: builder.getEdit(),
          command: {
            command: "vscodeMarkdownLanguageservice.rename",
            title: "Rename",
            arguments: [getDocUri(doc), renamePosition]
          }
        };
      }
      #getPlaceholder(definitions) {
        const base = "def";
        for (let i = 1;; ++i) {
          const name = i === 1 ? base : `${base}${i}`;
          if (typeof definitions.lookup(name) === "undefined") {
            return name;
          }
        }
      }
      #matchesHref(href, link) {
        if (link.href.kind === HrefKind.External && href.kind === HrefKind.External) {
          return isSameResource(link.href.uri, href.uri);
        }
        if (link.href.kind === HrefKind.Internal && href.kind === HrefKind.Internal) {
          return isSameResource(link.href.path, href.path) && link.href.fragment === href.fragment;
        }
        return false;
      }
    };
    _a = MdExtractLinkDefinitionCodeActionProvider;
  }
});

// node_modules/vscode-markdown-languageservice/out/logging.js
var LogLevel;
var init_logging = __esm({
  "node_modules/vscode-markdown-languageservice/out/logging.js"() {
    (function (LogLevel2) {
      LogLevel2[LogLevel2["Off"] = 0] = "Off";
      LogLevel2[LogLevel2["Debug"] = 1] = "Debug";
      LogLevel2[LogLevel2["Trace"] = 2] = "Trace";
    })(LogLevel || (LogLevel = {}));
  }
});

// node_modules/vscode-markdown-languageservice/out/util/dispose.js
function disposeAll(disposables) {
  const errors = [];
  for (const disposable of disposables) {
    try {
      disposable.dispose();
    } catch (e) {
      errors.push(e);
    }
  }
  if (errors.length === 1) {
    throw errors[0];
  } else if (errors.length > 1) {
    throw new MultiDisposeError(errors);
  }
}
var MultiDisposeError, Disposable;
var init_dispose = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/dispose.js"() {
    MultiDisposeError = class extends Error {
      errors;
      constructor(errors) {
        super(`Encountered errors while disposing of store. Errors: [${errors.join(", ")}]`);
        this.errors = errors;
      }
    };
    Disposable = class {
      #isDisposed = false;
      _disposables = [];
      dispose() {
        if (this.#isDisposed) {
          return;
        }
        this.#isDisposed = true;
        disposeAll(this._disposables);
      }
      _register(value) {
        if (this.#isDisposed) {
          value.dispose();
        } else {
          this._disposables.push(value);
        }
        return value;
      }
      get isDisposed() {
        return this.#isDisposed;
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/limiter.js
var Limiter;
var init_limiter = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/limiter.js"() {
    Limiter = class {
      #size = 0;
      #runningPromises;
      #maxDegreeOfParalellism;
      #outstandingPromises;
      constructor(maxDegreeOfParalellism) {
        this.#maxDegreeOfParalellism = maxDegreeOfParalellism;
        this.#outstandingPromises = [];
        this.#runningPromises = 0;
      }
      get size() {
        return this.#size;
      }
      queue(factory) {
        this.#size++;
        return new Promise((c, e) => {
          this.#outstandingPromises.push({
            factory,
            c,
            e
          });
          this.#consume();
        });
      }
      #consume() {
        while (this.#outstandingPromises.length && this.#runningPromises < this.#maxDegreeOfParalellism) {
          const iLimitedTask = this.#outstandingPromises.shift();
          this.#runningPromises++;
          const promise = iLimitedTask.factory();
          promise.then(iLimitedTask.c, iLimitedTask.e);
          promise.then(() => this.#consumed(), () => this.#consumed());
        }
      }
      #consumed() {
        this.#size--;
        this.#runningPromises--;
        if (this.#outstandingPromises.length > 0) {
          this.#consume();
        }
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/util/resourceMap.js
var defaultResourceToKey, ResourceMap;
var init_resourceMap = __esm({
  "node_modules/vscode-markdown-languageservice/out/util/resourceMap.js"() {
    defaultResourceToKey = resource => resource.toString();
    ResourceMap = class {
      #map = /* @__PURE__ */new Map();
      #toKey;
      constructor(toKey = defaultResourceToKey) {
        this.#toKey = toKey;
      }
      set(uri2, value) {
        this.#map.set(this.#toKey(uri2), {
          uri: uri2,
          value
        });
        return this;
      }
      get(resource) {
        return this.#map.get(this.#toKey(resource))?.value;
      }
      has(resource) {
        return this.#map.has(this.#toKey(resource));
      }
      get size() {
        return this.#map.size;
      }
      clear() {
        this.#map.clear();
      }
      delete(resource) {
        return this.#map.delete(this.#toKey(resource));
      }
      *values() {
        for (const entry of this.#map.values()) {
          yield entry.value;
        }
      }
      *keys() {
        for (const entry of this.#map.values()) {
          yield entry.uri;
        }
      }
      *entries() {
        for (const entry of this.#map.values()) {
          yield [entry.uri, entry.value];
        }
      }
      [Symbol.iterator]() {
        return this.entries();
      }
    };
  }
});

// node_modules/vscode-markdown-languageservice/out/workspace.js
function isWorkspaceWithFileWatching(workspace) {
  return "watchFile" in workspace;
}
function getWorkspaceFolder(workspace, docUri) {
  if (workspace.workspaceFolders.length === 0) {
    return void 0;
  }
  const possibleWorkspaces = workspace.workspaceFolders.filter(folder => folder.scheme === docUri.scheme && folder.authority === docUri.authority && (docUri.fsPath.startsWith(folder.fsPath + "/") || docUri.fsPath.startsWith(folder.fsPath + "\\"))).sort((a, b) => b.fsPath.length - a.fsPath.length);
  if (possibleWorkspaces.length) {
    return possibleWorkspaces[0];
  }
  return workspace.workspaceFolders[0];
}
async function openLinkToMarkdownFile(config2, workspace, resource) {
  try {
    const doc = await workspace.openMarkdownDocument(resource);
    if (doc) {
      return doc;
    }
  } catch {}
  const dotMdResource = tryAppendMarkdownFileExtension(config2, resource);
  if (dotMdResource) {
    return workspace.openMarkdownDocument(dotMdResource);
  }
  return void 0;
}
async function statLinkToMarkdownFile(config2, workspace, linkUri, out_statCache) {
  const exists = async uri2 => {
    const result = await workspace.stat(uri2);
    out_statCache?.set(uri2, {
      exists: !!result
    });
    return !!result;
  };
  if (await exists(linkUri)) {
    return linkUri;
  }
  const dotMdResource = tryAppendMarkdownFileExtension(config2, linkUri);
  if (dotMdResource && (await exists(dotMdResource))) {
    return dotMdResource;
  }
  return void 0;
}
function tryAppendMarkdownFileExtension(config2, linkUri) {
  const ext = Utils2.extname(linkUri).toLowerCase().replace(/^\./, "");
  if (config2.markdownFileExtensions.includes(ext)) {
    return linkUri;
  }
  if (ext === "" || !config2.knownLinkedToFileExtensions.includes(ext)) {
    return linkUri.with({
      path: linkUri.path + "." + (config2.markdownFileExtensions[0] ?? defaultMarkdownFileExtension)
    });
  }
  return void 0;
}
var init_workspace = __esm({
  "node_modules/vscode-markdown-languageservice/out/workspace.js"() {
    init_vscodeUri();
    init_config();
  }
});

// node_modules/vscode-markdown-languageservice/out/languageFeatures/diagnostics.js
function toSeverity(level) {
  switch (level) {
    case DiagnosticLevel.error:
      return lsp5.DiagnosticSeverity.Error;
    case DiagnosticLevel.warning:
      return lsp5.DiagnosticSeverity.Warning;
    case DiagnosticLevel.hint:
      return lsp5.DiagnosticSeverity.Hint;
    case DiagnosticLevel.ignore:
      return void 0;
    case void 0:
      return void 0;
  }
}
var l10n2, import_picomatch2, lsp5, DiagnosticLevel, DiagnosticCode, FileLinkMap, DiagnosticComputer, FileLinkState, DiagnosticsManager;