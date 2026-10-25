var ni,
  Bt,
  Wi,
  kt,
  ma = x(() => {
    "use strict";

    ni = v(require("path")), Bt = v(require("vscode"));
    yt();
    lt();
    xe();
    ve();
    le();
    ji();
    Zn();
    Wi = class extends A {
      constructor(e, r) {
        super();
        this.client = e;
        this.formatOptions = new Ge(void 0, {
          onCaseInsensitiveFileSystem: r
        }), Bt.workspace.onDidCloseTextDocument(n => {
          this.formatOptions.delete(n.uri);
        }, void 0, this._disposables);
      }
      async ensureConfigurationForDocument(e, r) {
        let n = this.getFormattingOptions(e) ?? {
          tabSize: void 0,
          insertSpaces: void 0
        };
        return this.ensureConfigurationOptions(e, n, r);
      }
      getFormattingOptions(e) {
        let r = Bt.window.visibleTextEditors.find(n => n.document.uri.toString() === e.uri.toString());
        if (r) return {
          tabSize: typeof r.options.tabSize == "number" ? r.options.tabSize : void 0,
          insertSpaces: typeof r.options.insertSpaces == "boolean" ? r.options.insertSpaces : void 0
        };
      }
      async ensureConfigurationOptions(e, r, n) {
        let o = this.client.toOpenTsFilePath(e);
        if (!o) return;
        let s = this.getFileOptions(e, r),
          a = this.formatOptions.get(e.uri);
        if (a) {
          let l = await a;
          if (n.isCancellationRequested || l && by(l, s)) return;
        }
        let c = (async () => {
          try {
            return (await this.client.execute("configure", {
              file: o,
              ...s
            }, n)).type === "response" ? s : void 0;
          } catch {
            return;
          }
        })();
        this.formatOptions.set(e.uri, c), await c;
      }
      async setGlobalConfigurationFromDocument(e, r) {
        let n = this.getFormattingOptions(e);
        if (!n) return;
        let o = {
          file: void 0,
          ...this.getFileOptions(e, n)
        };
        await this.client.execute("configure", o, r);
      }
      reset() {
        this.formatOptions.clear();
      }
      getFileOptions(e, r) {
        return {
          formatOptions: this.getFormatOptions(e, r),
          preferences: this.getPreferences(e)
        };
      }
      getFormatOptions(e, r) {
        let n = Ir(e) ? "typescript" : "javascript";
        return {
          tabSize: r.tabSize,
          indentSize: r.tabSize,
          convertTabsToSpaces: r.insertSpaces,
          newLineCharacter: `
`,
          insertSpaceAfterCommaDelimiter: y("format.insertSpaceAfterCommaDelimiter", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterConstructor: y("format.insertSpaceAfterConstructor", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterSemicolonInForStatements: y("format.insertSpaceAfterSemicolonInForStatements", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceBeforeAndAfterBinaryOperators: y("format.insertSpaceBeforeAndAfterBinaryOperators", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterKeywordsInControlFlowStatements: y("format.insertSpaceAfterKeywordsInControlFlowStatements", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterFunctionKeywordForAnonymousFunctions: y("format.insertSpaceAfterFunctionKeywordForAnonymousFunctions", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceBeforeFunctionParenthesis: y("format.insertSpaceBeforeFunctionParenthesis", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: y("format.insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: y("format.insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: y("format.insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingEmptyBraces: y("format.insertSpaceAfterOpeningAndBeforeClosingEmptyBraces", !0, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: y("format.insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: y("format.insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces", !1, {
            scope: e,
            fallbackSection: n
          }),
          insertSpaceAfterTypeAssertion: y("format.insertSpaceAfterTypeAssertion", !1, {
            scope: e,
            fallbackSection: n
          }),
          placeOpenBraceOnNewLineForFunctions: y("format.placeOpenBraceOnNewLineForFunctions", !1, {
            scope: e,
            fallbackSection: n
          }),
          placeOpenBraceOnNewLineForControlBlocks: y("format.placeOpenBraceOnNewLineForControlBlocks", !1, {
            scope: e,
            fallbackSection: n
          }),
          semicolons: y("format.semicolons", "ignore", {
            scope: e,
            fallbackSection: n
          }),
          indentSwitchCase: y("format.indentSwitchCase", !0, {
            scope: e,
            fallbackSection: n
          })
        };
      }
      getPreferences(e) {
        let r = Ir(e) ? "typescript" : "javascript";
        return {
          ...Bt.workspace.getConfiguration(r, e).get("unstable"),
          quotePreference: Ty(e, r),
          importModuleSpecifierPreference: Py(e, r),
          importModuleSpecifierEnding: xy(e, r),
          jsxAttributeCompletionStyle: wy(e, r),
          allowTextChangesInNewFiles: e.uri.scheme === vt,
          providePrefixAndSuffixTextForRename: y("preferences.useAliasesForRenames", !0, {
            scope: e,
            fallbackSection: r
          }),
          allowRenameOfImportPath: !0,
          includeAutomaticOptionalChainCompletions: y("suggest.includeAutomaticOptionalChainCompletions", !0, {
            scope: e,
            fallbackSection: r
          }),
          provideRefactorNotApplicableReason: !0,
          generateReturnInDocTemplate: y("suggest.jsdoc.generateReturns", !0, {
            scope: e,
            fallbackSection: r
          }),
          includeCompletionsForImportStatements: y("suggest.includeCompletionsForImportStatements", !0, {
            scope: e,
            fallbackSection: r
          }),
          includeCompletionsWithSnippetText: !0,
          includeCompletionsWithClassMemberSnippets: y("suggest.classMemberSnippets.enabled", !0, {
            scope: e,
            fallbackSection: r
          }),
          includeCompletionsWithObjectLiteralMethodSnippets: y("suggest.objectLiteralMethodSnippets.enabled", !0, {
            scope: e,
            fallbackSection: r
          }),
          autoImportFileExcludePatterns: this.getAutoImportFileExcludePatternsPreference(e, r, Bt.workspace.getWorkspaceFolder(e.uri)?.uri),
          autoImportSpecifierExcludeRegexes: y("preferences.autoImportSpecifierExcludeRegexes", void 0, {
            scope: e,
            fallbackSection: r
          }),
          preferTypeOnlyAutoImports: y("preferences.preferTypeOnlyAutoImports", !1, {
            scope: e,
            fallbackSection: r
          }),
          useLabelDetailsInCompletionEntries: !0,
          allowIncompleteCompletions: !0,
          displayPartsForJSDoc: !0,
          disableLineTextInReferences: !0,
          interactiveInlayHints: !0,
          includeCompletionsForModuleExports: y("suggest.autoImports", !0, {
            scope: e,
            fallbackSection: r
          }),
          ...ga(e, r),
          ...Ry(e, r),
          maximumHoverLength: this.getMaximumHoverLength(e)
        };
      }
      getAutoImportFileExcludePatternsPreference(e, r, n) {
        let o = y("preferences.autoImportFileExcludePatterns", void 0, {
          scope: e,
          fallbackSection: r
        });
        return n && o?.map(s => {
          let a = /^\.\.?($|[\/\\])/.test(s),
            c = this.client.apiVersion.gte(_.v540) ? "" : ni.parse(this.client.toTsFilePath(n)).root;
          return ni.isAbsolute(s) ? s : s.startsWith("*") ? c + s : a ? this.client.toTsFilePath(Bt.Uri.joinPath(n, s)) : c + "**" + ni.sep + s;
        });
      }
      getMaximumHoverLength(e) {
        let n = Bt.workspace.getConfiguration("js/ts", e).get("hover.maximumLength", 500);
        return !Number.isSafeInteger(n) || n <= 0 ? 500 : n;
      }
    };
    kt = Object.freeze({
      parameterNamesEnabled: "inlayHints.parameterNames.enabled",
      parameterNamesSuppressWhenArgumentMatchesName: "inlayHints.parameterNames.suppressWhenArgumentMatchesName",
      parameterTypesEnabled: "inlayHints.parameterTypes.enabled",
      variableTypesEnabled: "inlayHints.variableTypes.enabled",
      variableTypesSuppressWhenTypeMatchesName: "inlayHints.variableTypes.suppressWhenTypeMatchesName",
      propertyDeclarationTypesEnabled: "inlayHints.propertyDeclarationTypes.enabled",
      functionLikeReturnTypesEnabled: "inlayHints.functionLikeReturnTypes.enabled",
      enumMemberValuesEnabled: "inlayHints.enumMemberValues.enabled"
    });
  });
var oi,
  eo = x(() => {
    "use strict";

    oi = Object.freeze({
      file: "file",
      untitled: "untitled",
      mailto: "mailto",
      vscode: "vscode",
      "vscode-insiders": "vscode-insiders",
      notebookCell: "vscode-notebook-cell"
    });
  });
var It,
  lr,
  ae = x(() => {
    "use strict";

    (r => {
      class i {
        constructor(o) {
          this.reason = o;
          this.type = "cancelled";
        }
      }
      r.Cancelled = i, r.NoContent = {
        type: "noContent"
      }, r.NoServer = {
        type: "noServer"
      };
    })(It ||= {});
    lr = class {
      constructor(...t) {
        this.capabilities = new Set(t);
      }
      has(t) {
        return this.capabilities.has(t);
      }
    };
  });
function Ht(i) {
  return new Set(i.split(/,|\s+/g));
}
var Ki = x(() => {
  "use strict";
});
var g,
  Lr,
  et,
  zt,
  Je = x(() => {
    "use strict";

    g = class {
      static {
        this.alias = "alias";
      }
      static {
        this.callSignature = "call";
      }
      static {
        this.class = "class";
      }
      static {
        this.const = "const";
      }
      static {
        this.constructorImplementation = "constructor";
      }
      static {
        this.constructSignature = "construct";
      }
      static {
        this.directory = "directory";
      }
      static {
        this.enum = "enum";
      }
      static {
        this.enumMember = "enum member";
      }
      static {
        this.externalModuleName = "external module name";
      }
      static {
        this.function = "function";
      }
      static {
        this.indexSignature = "index";
      }
      static {
        this.interface = "interface";
      }
      static {
        this.keyword = "keyword";
      }
      static {
        this.let = "let";
      }
      static {
        this.localFunction = "local function";
      }
      static {
        this.localVariable = "local var";
      }
      static {
        this.method = "method";
      }
      static {
        this.memberGetAccessor = "getter";
      }
      static {
        this.memberSetAccessor = "setter";
      }
      static {
        this.memberVariable = "property";
      }
      static {
        this.module = "module";
      }
      static {
        this.primitiveType = "primitive type";
      }
      static {
        this.script = "script";
      }
      static {
        this.type = "type";
      }
      static {
        this.variable = "var";
      }
      static {
        this.warning = "warning";
      }
      static {
        this.string = "string";
      }
      static {
        this.parameter = "parameter";
      }
      static {
        this.typeParameter = "type parameter";
      }
    }, Lr = class {
      static {
        this.error = "error";
      }
      static {
        this.warning = "warning";
      }
      static {
        this.suggestion = "suggestion";
      }
    }, et = class i {
      static {
        this.optional = "optional";
      }
      static {
        this.deprecated = "deprecated";
      }
      static {
        this.color = "color";
      }
      static {
        this.dtsFile = ".d.ts";
      }
      static {
        this.tsFile = ".ts";
      }
      static {
        this.tsxFile = ".tsx";
      }
      static {
        this.jsFile = ".js";
      }
      static {
        this.jsxFile = ".jsx";
      }
      static {
        this.jsonFile = ".json";
      }
      static {
        this.fileExtensionKindModifiers = [i.dtsFile, i.tsFile, i.tsxFile, i.jsFile, i.jsxFile, i.jsonFile];
      }
    }, zt = class {
      static {
        this.functionName = "functionName";
      }
      static {
        this.methodName = "methodName";
      }
      static {
        this.parameterName = "parameterName";
      }
      static {
        this.propertyName = "propertyName";
      }
      static {
        this.punctuation = "punctuation";
      }
      static {
        this.text = "text";
      }
    };
  });
var J,
  M,
  N,
  _e,
  dr,
  Le,
  Sa,
  ba,
  Ca,
  te = x(() => {
    "use strict";

    J = v(require("vscode"));
    Je();
    (a => (a.fromTextSpan = c => (0, a.fromLocations)(c.start, c.end), a.toTextSpan = c => ({
      start: N.toLocation(c.start),
      end: N.toLocation(c.end)
    }), a.fromLocations = (c, l) => new J.Range(Math.max(0, c.line - 1), Math.max(c.offset - 1, 0), Math.max(0, l.line - 1), Math.max(0, l.offset - 1)), a.toFileRange = c => ({
      startLine: c.start.line + 1,
      startOffset: c.start.character + 1,
      endLine: c.end.line + 1,
      endOffset: c.end.character + 1
    }), a.toFileRangeRequestArgs = (c, l) => ({
      file: c,
      ...(0, a.toFileRange)(l)
    }), a.toFileRangesRequestArgs = (c, l) => ({
      file: c,
      ranges: l.map(a.toFileRange)
    }), a.toFormattingRequestArgs = (c, l) => ({
      file: c,
      line: l.start.line + 1,
      offset: l.start.character + 1,
      endLine: l.end.line + 1,
      endOffset: l.end.character + 1
    })))(M ||= {});
    (r => (r.fromLocation = n => new J.Position(n.line - 1, n.offset - 1), r.toLocation = n => ({
      line: n.line + 1,
      offset: n.character + 1
    }), r.toFileLocationRequestArgs = (n, o) => ({
      file: n,
      line: o.line + 1,
      offset: o.character + 1
    })))(N ||= {});
    (t => t.fromTextSpan = (e, r) => new J.Location(e, M.fromTextSpan(r)))(_e ||= {});
    (t => t.fromCodeEdit = e => new J.TextEdit(M.fromTextSpan(e), e.newText))(dr ||= {});
    (e => {
      function i(r, n) {
        return t(new J.WorkspaceEdit(), r, n);
      }
      e.fromFileCodeEdits = i;
      function t(r, n, o) {
        for (let s of o) {
          let a = n.toResource(s.fileName);
          for (let c of s.textChanges) r.replace(a, M.fromTextSpan(c), c.newText);
        }
        return r;
      }
      e.withFileCodeEdits = t;
    })(Le ||= {});
    (t => {
      function i(e) {
        switch (e) {
          case g.module:
            return J.SymbolKind.Module;
          case g.class:
            return J.SymbolKind.Class;
          case g.enum:
            return J.SymbolKind.Enum;
          case g.enumMember:
            return J.SymbolKind.EnumMember;
          case g.interface:
            return J.SymbolKind.Interface;
          case g.indexSignature:
            return J.SymbolKind.Method;
          case g.callSignature:
            return J.SymbolKind.Method;
          case g.method:
            return J.SymbolKind.Method;
          case g.memberVariable:
            return J.SymbolKind.Property;
          case g.memberGetAccessor:
            return J.SymbolKind.Property;
          case g.memberSetAccessor:
            return J.SymbolKind.Property;
          case g.variable:
            return J.SymbolKind.Variable;
          case g.let:
            return J.SymbolKind.Variable;
          case g.const:
            return J.SymbolKind.Variable;
          case g.localVariable:
            return J.SymbolKind.Variable;
          case g.alias:
            return J.SymbolKind.Variable;
          case g.function:
            return J.SymbolKind.Function;
          case g.localFunction:
            return J.SymbolKind.Function;
          case g.constructSignature:
            return J.SymbolKind.Constructor;
          case g.constructorImplementation:
            return J.SymbolKind.Constructor;
          case g.typeParameter:
            return J.SymbolKind.TypeParameter;
          case g.string:
            return J.SymbolKind.String;
          default:
            return J.SymbolKind.Variable;
        }
      }
      t.fromProtocolScriptElementKind = i;
    })(Sa ||= {});
    (t => {
      function i(e) {
        switch (e) {
          case J.CompletionTriggerKind.Invoke:
            return 1;
          case J.CompletionTriggerKind.TriggerCharacter:
            return 2;
          case J.CompletionTriggerKind.TriggerForIncompleteCompletions:
            return 3;
        }
      }
      t.toProtocolCompletionTriggerKind = i;
    })(ba ||= {});
    (t => {
      function i(e) {
        switch (e) {
          case "All":
            return "All";
          case "SortAndCombine":
            return "SortAndCombine";
          case "RemoveUnused":
            return "RemoveUnused";
        }
      }
      t.toProtocolOrganizeImportsMode = i;
    })(Ca ||= {});
  });
function W(i, t, e) {
  return new Ta(i, t, e);
}
function Dt(i, t) {
  return new Gt(() => i.apiVersion.gte(t), i.onTsServerStarted);
}
function io(i, t) {
  return new Gt(() => bn(i, {
    fallbackSection: t
  }), pr.workspace.onDidChangeConfiguration);
}
function si(i, t) {
  return new Gt(() => !!y(i, void 0, t), pr.workspace.onDidChangeConfiguration);
}
function H(i, ...t) {
  return new Gt(() => t.some(e => i.capabilities.has(e)), i.onDidChangeCapabilities);
}
function hp(i) {
  return new Gt(() => i.some(t => pr.extensions.getExtension(t)), pr.extensions.onDidChange);
}
var pr,
  Gt,
  Ta,
  ye = x(() => {
    "use strict";

    pr = v(require("vscode"));
    ve();
    le();
    Gt = class extends A {
      constructor(e, r) {
        super();
        this.getValue = e;
        this._onDidChange = this._register(new pr.EventEmitter());
        this.onDidChange = this._onDidChange.event;
        this._value = this.getValue(), r(() => {
          let n = this.getValue();
          n !== this._value && (this._value = n, this._onDidChange.fire());
        });
      }
      get value() {
        return this._value;
      }
    }, Ta = class {
      constructor(t, e, r) {
        this.conditions = t;
        this.doRegister = e;
        this.elseDoRegister = r;
        for (let n of t) n.onDidChange(() => this.update());
        this.update();
      }
      dispose() {
        this.state?.registration?.dispose(), this.state = void 0;
      }
      update() {
        this.conditions.every(e => e.value) ? this.state?.enabled || (this.state?.registration?.dispose(), this.state = {
          enabled: !0,
          registration: this.doRegister()
        }) : (this.state?.enabled || !this.state) && (this.state?.registration?.dispose(), this.state = {
          enabled: !1,
          registration: this.elseDoRegister?.()
        });
      }
    };
  });
var vp = {};
ee(vp, {
  register: () => Fy
});
function Dy(i) {
  return i.kind === g.script || i.kind === g.module && i.selectionSpan.start.line === 1 && i.selectionSpan.start.offset === 1;
}
function oo(i) {
  let t = Dy(i),
    e = t ? so.basename(i.file) : i.name,
    r = t ? Xe.workspace.asRelativePath(so.dirname(i.file)) : i.containerName ?? "",
    n = new Xe.CallHierarchyItem(Sa.fromProtocolScriptElementKind(i.kind), e, r, Xe.Uri.file(i.file), M.fromTextSpan(i.span), M.fromTextSpan(i.selectionSpan));
  return (i.kindModifiers ? Ht(i.kindModifiers) : void 0)?.has(et.deprecated) && (n.tags = [Xe.SymbolTag.Deprecated]), n;
}
function Ay(i) {
  return new Xe.CallHierarchyIncomingCall(oo(i.from), i.fromSpans.map(M.fromTextSpan));
}
function _y(i) {
  return new Xe.CallHierarchyOutgoingCall(oo(i.to), i.fromSpans.map(M.fromTextSpan));
}
function Fy(i, t) {
  return W([Dt(t, no.minVersion), H(t, 2)], () => Xe.languages.registerCallHierarchyProvider(i.semantic, new no(t)));
}
var so,
  Xe,
  no,
  yp = x(() => {
    "use strict";

    so = v(require("path")), Xe = v(require("vscode"));
    xe();
    Ki();
    Je();
    te();
    ae();
    ye();
    no = class {
      constructor(t) {
        this.client = t;
      }
      static {
        this.minVersion = _.v380;
      }
      async prepareCallHierarchy(t, e, r) {
        let n = this.client.toOpenTsFilePath(t);
        if (!n) return;
        let o = N.toFileLocationRequestArgs(n, e),
          s = await this.client.execute("prepareCallHierarchy", o, r);
        if (!(s.type !== "response" || !s.body)) return Array.isArray(s.body) ? s.body.map(oo) : oo(s.body);
      }
      async provideCallHierarchyIncomingCalls(t, e) {
        let r = this.client.toTsFilePath(t.uri);
        if (!r) return;
        let n = N.toFileLocationRequestArgs(r, t.selectionRange.start),
          o = await this.client.execute("provideCallHierarchyIncomingCalls", n, e);
        if (!(o.type !== "response" || !o.body)) return o.body.map(Ay);
      }
      async provideCallHierarchyOutgoingCalls(t, e) {
        let r = this.client.toTsFilePath(t.uri);
        if (!r) return;
        let n = N.toFileLocationRequestArgs(r, t.selectionRange.start),
          o = await this.client.execute("provideCallHierarchyOutgoingCalls", n, e);
        if (!(o.type !== "response" || !o.body)) return o.body.map(_y);
      }
    };
  });
function Sp(i) {
  return i.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
}
var bp = x(() => {
  "use strict";
});
function pt(i, t) {
  if (t.nameSpan) return M.fromTextSpan(t.nameSpan);
  let e = t.spans?.[0];
  if (!e) return;
  let r = M.fromTextSpan(e),
    n = i.getText(r),
    s = new RegExp(`^(.*?(\\b|\\W))${Sp(t.text || "")}(\\b|\\W)`, "gm").exec(n),
    a = s ? s.index + s[1].length : 0,
    c = i.offsetAt(new _t.Position(r.start.line, r.start.character)) + a;
  return new _t.Range(i.positionAt(c), i.positionAt(c + t.text.length));
}
var _t,
  Pa,
  At,
  xa = x(() => {
    "use strict";

    _t = v(require("vscode"));
    te();
    bp();
    le();
    Pa = class extends _t.CodeLens {
      constructor(e, r, n) {
        super(n);
        this.document = e;
        this.file = r;
      }
    }, At = class extends A {
      constructor(e, r) {
        super();
        this.client = e;
        this.cachedResponse = r;
        this.changeEmitter = this._register(new _t.EventEmitter());
        this.onDidChangeCodeLenses = this.changeEmitter.event;
      }
      static {
        this.cancelledCommand = {
          title: "",
          command: ""
        };
      }
      static {
        this.errorCommand = {
          title: _t.l10n.t("Could not determine references"),
          command: ""
        };
      }
      async provideCodeLenses(e, r) {
        let n = this.client.toOpenTsFilePath(e);
        if (!n) return [];
        let o = await this.cachedResponse.execute(e, () => this.client.execute("navtree", {
          file: n
        }, r));
        if (o.type !== "response") return [];
        let s = [];
        return o.body?.childItems?.forEach(a => this.walkNavTree(e, a, void 0, s)), s.map(a => new Pa(e.uri, n, a));
      }
      walkNavTree(e, r, n, o) {
        let s = this.extractSymbol(e, r, n);
        s && o.push(s), r.childItems?.forEach(a => this.walkNavTree(e, a, r, o));
      }
    };
  });
var Cp = O($i => {
  "use strict";

  Object.defineProperty($i, "__esModule", {
    value: !0
  });
  $i.Cancellation = void 0;
  var Ly;
  (function (i) {
    function t(r) {
      if (r.$cancellationData !== void 0) throw new Error("Message already has a property $cancellationData");
      let n = new SharedArrayBuffer(4),
        o = new Int32Array(n, 0, 1);
      return o[0] = 0, r.$cancellationData = n, () => {
        Atomics.store(o, 0, 1);
      };
    }
    i.addData = t;
    function e(r) {
      let n = r;
      if (!(n instanceof SharedArrayBuffer)) return () => !1;
      let o = new Int32Array(n.$cancellationData, 0, 1);
      return () => Atomics.load(o, 0) === 1;
    }
    i.retrieveCheck = e;
  })(Ly = $i.Cancellation || ($i.Cancellation = {}));
});
var ao,
  Tp = x(() => {
    "use strict";

    ae();
    ao = class {
      constructor() {
        this._callbacks = new Map();
        this._asyncCallbacks = new Map();
      }
      destroy(t) {
        let e = new It.Cancelled(t);
        for (let r of this._callbacks.values()) r.onSuccess(e);
        this._callbacks.clear();
        for (let r of this._asyncCallbacks.values()) r.onSuccess(e);
        this._asyncCallbacks.clear();
      }
      add(t, e, r) {
        r ? this._asyncCallbacks.set(t, e) : this._callbacks.set(t, e);
      }
      fetch(t) {
        let e = this._callbacks.get(t) || this._asyncCallbacks.get(t);
        return this.delete(t), e;
      }
      peek(t) {
        return this._callbacks.get(t) ?? this._asyncCallbacks.get(t);
      }
      delete(t) {
        this._callbacks.delete(t) || this._asyncCallbacks.delete(t);
      }
    };
  });
var co,
  Pp = x(() => {
    "use strict";

    co = class {
      constructor() {
        this.queue = [];
        this.sequenceNumber = 0;
      }
      get length() {
        return this.queue.length;
      }
      enqueue(t) {
        if (t.queueingType === 1) {
          let e = this.queue.length - 1;
          for (; e >= 0 && this.queue[e].queueingType === 2;) --e;
          this.queue.splice(e + 1, 0, t);
        } else this.queue.push(t);
      }
      dequeue() {
        return this.queue.shift();
      }
      getQueuedCommands(t = !1) {
        let e = [],
          r = t ? this.queue.length - 1 : this.queue.length;
        if (r <= 0) return e;
        for (let n = 0; n < r; n++) {
          let o = this.queue[n];
          if (e.push(o.request.command), e.length >= 5) break;
        }
        return e;
      }
      tryDeletePendingRequest(t) {
        for (let e = 0; e < this.queue.length; e++) if (this.queue[e].request.seq === t) return this.queue.splice(e, 1), !0;
        return !1;
      }
      createRequest(t, e) {
        return {
          seq: this.sequenceNumber++,
          type: "request",
          command: t,
          arguments: e
        };
      }
    };
  });
var Jt,
  wa = x(() => {
    "use strict";

    Jt = class i extends Error {
      constructor(e, r, n, o, s, a) {
        super([`<${e}> TypeScript Server Error (${r.displayName})`, o, s].filter(Boolean).join(`
`));
        this.serverId = e;
        this.version = r;
        this.response = n;
        this.serverMessage = o;
        this.serverStack = s;
        this.sanitizedStack = a;
      }
      static create(e, r, n) {
        let o = i.parseErrorText(n);
        return new i(e, r, n, o?.message, o?.stack, o?.sanitizedStack);
      }
      get serverErrorText() {
        return this.response.message;
      }
      get serverCommand() {
        return this.response.command;
      }
      get telemetry() {
        return {
          command: this.serverCommand,
          serverid: this.serverId,
          sanitizedstack: this.sanitizedStack || "",
          badclient: /\bBADCLIENT\b/.test(this.stack || "")
        };
      }
      static parseErrorText(e) {
        let r = e.message;
        if (r) {
          let n = "Error processing request. ";
          if (r.startsWith(n)) {
            let o = r.substr(n.length),
              s = o.indexOf(`
`);
            if (s >= 0) {
              let a = o.substring(s + 1);
              return {
                message: o.substring(0, s),
                stack: a,
                sanitizedStack: i.sanitizeStack(a)
              };
            }
          }
        }
      }
      static sanitizeStack(e) {
        if (!e) return "";
        let r = /(\btsserver)?(\.(?:ts|tsx|js|jsx)(?::\d+(?::\d+)?)?)\)?$/igm,
          n = "";
        for (;;) {
          let o = r.exec(e);
          if (!o) break;
          n += `${o[1] || "suppressed"}${o[2]}
`;
        }
        return n;
      }
    };
  });