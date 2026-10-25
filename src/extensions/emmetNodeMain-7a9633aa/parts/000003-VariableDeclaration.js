var na,
  di,
  ra,
  xn,
  we,
  te,
  wn,
  ia,
  pi,
  oa,
  sa,
  aa,
  la,
  hi,
  ua,
  ca,
  fa,
  kn,
  ft,
  Ae,
  Sn,
  We,
  da,
  mi,
  gi,
  bi,
  vi,
  yi,
  pa,
  ha,
  ma,
  xi,
  ga,
  ba,
  wi,
  Ge,
  En,
  Lt,
  va,
  ya,
  xa,
  wa,
  ka,
  jt,
  Ft,
  Tn,
  Sa,
  Ea,
  Ta,
  Aa,
  Ca,
  Na,
  Pa,
  Ia,
  Oa,
  $a,
  Ra,
  An,
  _a,
  ki,
  La,
  ja,
  Fa,
  za,
  Da,
  Ua,
  Ba,
  Ma,
  qa,
  Va,
  Ha,
  Wa,
  Si,
  Ei,
  Ga,
  Ti,
  Qa,
  Ja,
  Xa,
  Ya,
  Za,
  Ka,
  el,
  Ai,
  d,
  tl = re(() => {
    "use strict";

    (function (e) {
      function t(n) {
        return typeof n == "string";
      }
      e.is = t;
    })(na || (na = {}));
    (function (e) {
      function t(n) {
        return typeof n == "string";
      }
      e.is = t;
    })(di || (di = {}));
    (function (e) {
      e.MIN_VALUE = -2147483648, e.MAX_VALUE = 2147483647;
      function t(n) {
        return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
      }
      e.is = t;
    })(ra || (ra = {}));
    (function (e) {
      e.MIN_VALUE = 0, e.MAX_VALUE = 2147483647;
      function t(n) {
        return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
      }
      e.is = t;
    })(xn || (xn = {}));
    (function (e) {
      function t(r, i) {
        return r === Number.MAX_VALUE && (r = xn.MAX_VALUE), i === Number.MAX_VALUE && (i = xn.MAX_VALUE), {
          line: r,
          character: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && d.uinteger(i.line) && d.uinteger(i.character);
      }
      e.is = n;
    })(we || (we = {}));
    (function (e) {
      function t(r, i, o, s) {
        if (d.uinteger(r) && d.uinteger(i) && d.uinteger(o) && d.uinteger(s)) return {
          start: we.create(r, i),
          end: we.create(o, s)
        };
        if (we.is(r) && we.is(i)) return {
          start: r,
          end: i
        };
        throw new Error(`Range#create called with invalid arguments[${r}, ${i}, ${o}, ${s}]`);
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && we.is(i.start) && we.is(i.end);
      }
      e.is = n;
    })(te || (te = {}));
    (function (e) {
      function t(r, i) {
        return {
          uri: r,
          range: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && te.is(i.range) && (d.string(i.uri) || d.undefined(i.uri));
      }
      e.is = n;
    })(wn || (wn = {}));
    (function (e) {
      function t(r, i, o, s) {
        return {
          targetUri: r,
          targetRange: i,
          targetSelectionRange: o,
          originSelectionRange: s
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && te.is(i.targetRange) && d.string(i.targetUri) && te.is(i.targetSelectionRange) && (te.is(i.originSelectionRange) || d.undefined(i.originSelectionRange));
      }
      e.is = n;
    })(ia || (ia = {}));
    (function (e) {
      function t(r, i, o, s) {
        return {
          red: r,
          green: i,
          blue: o,
          alpha: s
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && d.numberRange(i.red, 0, 1) && d.numberRange(i.green, 0, 1) && d.numberRange(i.blue, 0, 1) && d.numberRange(i.alpha, 0, 1);
      }
      e.is = n;
    })(pi || (pi = {}));
    (function (e) {
      function t(r, i) {
        return {
          range: r,
          color: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && te.is(i.range) && pi.is(i.color);
      }
      e.is = n;
    })(oa || (oa = {}));
    (function (e) {
      function t(r, i, o) {
        return {
          label: r,
          textEdit: i,
          additionalTextEdits: o
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && d.string(i.label) && (d.undefined(i.textEdit) || Ae.is(i)) && (d.undefined(i.additionalTextEdits) || d.typedArray(i.additionalTextEdits, Ae.is));
      }
      e.is = n;
    })(sa || (sa = {}));
    (function (e) {
      e.Comment = "comment", e.Imports = "imports", e.Region = "region";
    })(aa || (aa = {}));
    (function (e) {
      function t(r, i, o, s, a, l) {
        let u = {
          startLine: r,
          endLine: i
        };
        return d.defined(o) && (u.startCharacter = o), d.defined(s) && (u.endCharacter = s), d.defined(a) && (u.kind = a), d.defined(l) && (u.collapsedText = l), u;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && d.uinteger(i.startLine) && d.uinteger(i.startLine) && (d.undefined(i.startCharacter) || d.uinteger(i.startCharacter)) && (d.undefined(i.endCharacter) || d.uinteger(i.endCharacter)) && (d.undefined(i.kind) || d.string(i.kind));
      }
      e.is = n;
    })(la || (la = {}));
    (function (e) {
      function t(r, i) {
        return {
          location: r,
          message: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && wn.is(i.location) && d.string(i.message);
      }
      e.is = n;
    })(hi || (hi = {}));
    (function (e) {
      e.Error = 1, e.Warning = 2, e.Information = 3, e.Hint = 4;
    })(ua || (ua = {}));
    (function (e) {
      e.Unnecessary = 1, e.Deprecated = 2;
    })(ca || (ca = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.objectLiteral(r) && d.string(r.href);
      }
      e.is = t;
    })(fa || (fa = {}));
    (function (e) {
      function t(o, s, a, l, u, c) {
        let f = {
          range: o,
          message: s
        };
        return d.defined(a) && (f.severity = a), d.defined(l) && (f.code = l), d.defined(u) && (f.source = u), d.defined(c) && (f.relatedInformation = c), f;
      }
      e.create = t;
      function n(o) {
        var s;
        let a = o;
        return d.defined(a) && te.is(a.range) && (d.string(a.message) || Ge.is(a.message)) && (d.number(a.severity) || d.undefined(a.severity)) && (d.integer(a.code) || d.string(a.code) || d.undefined(a.code)) && (d.undefined(a.codeDescription) || d.string((s = a.codeDescription) === null || s === void 0 ? void 0 : s.href)) && (d.string(a.source) || d.undefined(a.source)) && (d.undefined(a.relatedInformation) || d.typedArray(a.relatedInformation, hi.is));
      }
      e.is = n;
      function r(o) {
        return d.string(o.message);
      }
      e.is3_17 = r;
      function i(o) {
        if (d.string(o.message)) return o.message;
        if (Ge.is(o.message)) return o.message.value;
        throw new Error(`Unknown message type ${typeof o.message}`);
      }
      e.getMessageString = i;
    })(kn || (kn = {}));
    (function (e) {
      function t(r, i, ...o) {
        let s = {
          title: r,
          command: i
        };
        return d.defined(o) && o.length > 0 && (s.arguments = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.string(i.title) && (i.tooltip === void 0 || d.string(i.tooltip)) && d.string(i.command);
      }
      e.is = n;
    })(ft || (ft = {}));
    (function (e) {
      function t(o, s) {
        return {
          range: o,
          newText: s
        };
      }
      e.replace = t;
      function n(o, s) {
        return {
          range: {
            start: o,
            end: o
          },
          newText: s
        };
      }
      e.insert = n;
      function r(o) {
        return {
          range: o,
          newText: ""
        };
      }
      e.del = r;
      function i(o) {
        let s = o;
        return d.objectLiteral(s) && d.string(s.newText) && te.is(s.range);
      }
      e.is = i;
    })(Ae || (Ae = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
          label: r
        };
        return i !== void 0 && (s.needsConfirmation = i), o !== void 0 && (s.description = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && d.string(i.label) && (d.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (d.string(i.description) || i.description === void 0);
      }
      e.is = n;
    })(Sn || (Sn = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.string(r);
      }
      e.is = t;
    })(We || (We = {}));
    (function (e) {
      function t(o, s, a) {
        return {
          range: o,
          newText: s,
          annotationId: a
        };
      }
      e.replace = t;
      function n(o, s, a) {
        return {
          range: {
            start: o,
            end: o
          },
          newText: s,
          annotationId: a
        };
      }
      e.insert = n;
      function r(o, s) {
        return {
          range: o,
          newText: "",
          annotationId: s
        };
      }
      e.del = r;
      function i(o) {
        let s = o;
        return Ae.is(s) && (Sn.is(s.annotationId) || We.is(s.annotationId));
      }
      e.is = i;
    })(da || (da = {}));
    (function (e) {
      function t(r, i) {
        return {
          textDocument: r,
          edits: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && xi.is(i.textDocument) && Array.isArray(i.edits);
      }
      e.is = n;
    })(mi || (mi = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
          kind: "create",
          uri: r
        };
        return i !== void 0 && (i.overwrite !== void 0 || i.ignoreIfExists !== void 0) && (s.options = i), o !== void 0 && (s.annotationId = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && i.kind === "create" && d.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || d.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || d.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || We.is(i.annotationId));
      }
      e.is = n;
    })(gi || (gi = {}));
    (function (e) {
      function t(r, i, o, s) {
        let a = {
          kind: "rename",
          oldUri: r,
          newUri: i
        };
        return o !== void 0 && (o.overwrite !== void 0 || o.ignoreIfExists !== void 0) && (a.options = o), s !== void 0 && (a.annotationId = s), a;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && i.kind === "rename" && d.string(i.oldUri) && d.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || d.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || d.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || We.is(i.annotationId));
      }
      e.is = n;
    })(bi || (bi = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
          kind: "delete",
          uri: r
        };
        return i !== void 0 && (i.recursive !== void 0 || i.ignoreIfNotExists !== void 0) && (s.options = i), o !== void 0 && (s.annotationId = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && i.kind === "delete" && d.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || d.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || d.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || We.is(i.annotationId));
      }
      e.is = n;
    })(vi || (vi = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(i => d.string(i.kind) ? gi.is(i) || bi.is(i) || vi.is(i) : mi.is(i)));
      }
      e.is = t;
    })(yi || (yi = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.objectLiteral(r) && te.is(r.range) && Ti.isSnippet(r.snippet) && (r.annotationId === void 0 || Sn.is(r.annotationId) || We.is(r.annotationId));
      }
      e.is = t;
    })(pa || (pa = {}));
    (function (e) {
      function t(r) {
        return {
          uri: r
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.string(i.uri);
      }
      e.is = n;
    })(ha || (ha = {}));
    (function (e) {
      function t(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.string(i.uri) && d.integer(i.version);
      }
      e.is = n;
    })(ma || (ma = {}));
    (function (e) {
      function t(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.string(i.uri) && (i.version === null || d.integer(i.version));
      }
      e.is = n;
    })(xi || (xi = {}));
    (function (e) {
      e.ABAP = "abap", e.WindowsBat = "bat", e.BibTeX = "bibtex", e.Clojure = "clojure", e.Coffeescript = "coffeescript", e.C = "c", e.CPP = "cpp", e.CSharp = "csharp", e.CSS = "css", e.D = "d", e.Delphi = "pascal", e.Diff = "diff", e.Dart = "dart", e.Dockerfile = "dockerfile", e.Elixir = "elixir", e.Erlang = "erlang", e.FSharp = "fsharp", e.GitCommit = "git-commit", e.GitRebase = "git-rebase", e.Go = "go", e.Groovy = "groovy", e.Handlebars = "handlebars", e.Haskell = "haskell", e.HTML = "html", e.Ini = "ini", e.Java = "java", e.JavaScript = "javascript", e.JavaScriptReact = "javascriptreact", e.JSON = "json", e.LaTeX = "latex", e.Less = "less", e.Lua = "lua", e.Makefile = "makefile", e.Markdown = "markdown", e.ObjectiveC = "objective-c", e.ObjectiveCPP = "objective-cpp", e.Pascal = "pascal", e.Perl = "perl", e.Perl6 = "perl6", e.PHP = "php", e.Plaintext = "plaintext", e.Powershell = "powershell", e.Pug = "jade", e.Python = "python", e.R = "r", e.Razor = "razor", e.Ruby = "ruby", e.Rust = "rust", e.SCSS = "scss", e.SASS = "sass", e.Scala = "scala", e.ShaderLab = "shaderlab", e.ShellScript = "shellscript", e.SQL = "sql", e.Swift = "swift", e.TypeScript = "typescript", e.TypeScriptReact = "typescriptreact", e.TeX = "tex", e.VisualBasic = "vb", e.XML = "xml", e.XSL = "xsl", e.YAML = "yaml";
    })(ga || (ga = {}));
    (function (e) {
      function t(r, i, o, s) {
        return {
          uri: r,
          languageId: i,
          version: o,
          text: s
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.string(i.uri) && d.string(i.languageId) && d.integer(i.version) && d.string(i.text);
      }
      e.is = n;
    })(ba || (ba = {}));
    (function (e) {
      e.PlainText = "plaintext", e.Markdown = "markdown";
      function t(n) {
        let r = n;
        return r === e.PlainText || r === e.Markdown;
      }
      e.is = t;
    })(wi || (wi = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.objectLiteral(n) && wi.is(r.kind) && d.string(r.value);
      }
      e.is = t;
    })(Ge || (Ge = {}));
    (function (e) {
      e.Text = 1, e.Method = 2, e.Function = 3, e.Constructor = 4, e.Field = 5, e.Variable = 6, e.Class = 7, e.Interface = 8, e.Module = 9, e.Property = 10, e.Unit = 11, e.Value = 12, e.Enum = 13, e.Keyword = 14, e.Snippet = 15, e.Color = 16, e.File = 17, e.Reference = 18, e.Folder = 19, e.EnumMember = 20, e.Constant = 21, e.Struct = 22, e.Event = 23, e.Operator = 24, e.TypeParameter = 25;
    })(En || (En = {}));
    (function (e) {
      e.PlainText = 1, e.Snippet = 2;
    })(Lt || (Lt = {}));
    (function (e) {
      e.Deprecated = 1;
    })(va || (va = {}));
    (function (e) {
      function t(r, i, o) {
        return {
          newText: r,
          insert: i,
          replace: o
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && d.string(i.newText) && te.is(i.insert) && te.is(i.replace);
      }
      e.is = n;
    })(ya || (ya = {}));
    (function (e) {
      e.asIs = 1, e.adjustIndentation = 2;
    })(xa || (xa = {}));
    (function (e) {
      e.Replace = 1, e.Merge = 2;
    })(wa || (wa = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return r && (d.string(r.detail) || r.detail === void 0) && (d.string(r.description) || r.description === void 0);
      }
      e.is = t;
    })(ka || (ka = {}));
    (function (e) {
      function t(n) {
        return {
          label: n
        };
      }
      e.create = t;
    })(jt || (jt = {}));
    (function (e) {
      function t(n, r) {
        return {
          items: n || [],
          isIncomplete: !!r
        };
      }
      e.create = t;
    })(Ft || (Ft = {}));
    (function (e) {
      function t(r) {
        return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      e.fromPlainText = t;
      function n(r) {
        let i = r;
        return d.string(i) || d.objectLiteral(i) && d.string(i.language) && d.string(i.value);
      }
      e.is = n;
    })(Tn || (Tn = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return !!r && d.objectLiteral(r) && (Ge.is(r.contents) || Tn.is(r.contents) || d.typedArray(r.contents, Tn.is)) && (n.range === void 0 || te.is(n.range));
      }
      e.is = t;
    })(Sa || (Sa = {}));
    (function (e) {
      function t(n, r) {
        return r ? {
          label: n,
          documentation: r
        } : {
          label: n
        };
      }
      e.create = t;
    })(Ea || (Ea = {}));
    (function (e) {
      function t(n, r, ...i) {
        let o = {
          label: n
        };
        return d.defined(r) && (o.documentation = r), d.defined(i) ? o.parameters = i : o.parameters = [], o;
      }
      e.create = t;
    })(Ta || (Ta = {}));
    (function (e) {
      e.Text = 1, e.Read = 2, e.Write = 3;
    })(Aa || (Aa = {}));
    (function (e) {
      function t(n, r) {
        let i = {
          range: n
        };
        return d.number(r) && (i.kind = r), i;
      }
      e.create = t;
    })(Ca || (Ca = {}));
    (function (e) {
      e.File = 1, e.Module = 2, e.Namespace = 3, e.Package = 4, e.Class = 5, e.Method = 6, e.Property = 7, e.Field = 8, e.Constructor = 9, e.Enum = 10, e.Interface = 11, e.Function = 12, e.Variable = 13, e.Constant = 14, e.String = 15, e.Number = 16, e.Boolean = 17, e.Array = 18, e.Object = 19, e.Key = 20, e.Null = 21, e.EnumMember = 22, e.Struct = 23, e.Event = 24, e.Operator = 25, e.TypeParameter = 26;
    })(Na || (Na = {}));
    (function (e) {
      e.Deprecated = 1;
    })(Pa || (Pa = {}));
    (function (e) {
      function t(n, r, i, o, s) {
        let a = {
          name: n,
          kind: r,
          location: {
            uri: o,
            range: i
          }
        };
        return s && (a.containerName = s), a;
      }
      e.create = t;
    })(Ia || (Ia = {}));
    (function (e) {
      function t(n, r, i, o) {
        return o !== void 0 ? {
          name: n,
          kind: r,
          location: {
            uri: i,
            range: o
          }
        } : {
          name: n,
          kind: r,
          location: {
            uri: i
          }
        };
      }
      e.create = t;
    })(Oa || (Oa = {}));
    (function (e) {
      function t(r, i, o, s, a, l) {
        let u = {
          name: r,
          detail: i,
          kind: o,
          range: s,
          selectionRange: a
        };
        return l !== void 0 && (u.children = l), u;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && d.string(i.name) && d.number(i.kind) && te.is(i.range) && te.is(i.selectionRange) && (i.detail === void 0 || d.string(i.detail)) && (i.deprecated === void 0 || d.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      e.is = n;
    })($a || ($a = {}));
    (function (e) {
      e.Empty = "", e.QuickFix = "quickfix", e.Refactor = "refactor", e.RefactorExtract = "refactor.extract", e.RefactorInline = "refactor.inline", e.RefactorMove = "refactor.move", e.RefactorRewrite = "refactor.rewrite", e.Source = "source", e.SourceOrganizeImports = "source.organizeImports", e.SourceFixAll = "source.fixAll", e.Notebook = "notebook";
    })(Ra || (Ra = {}));
    (function (e) {
      e.Invoked = 1, e.Automatic = 2;
    })(An || (An = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
          diagnostics: r
        };
        return i != null && (s.only = i), o != null && (s.triggerKind = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.typedArray(i.diagnostics, kn.is) && (i.only === void 0 || d.typedArray(i.only, d.string)) && (i.triggerKind === void 0 || i.triggerKind === An.Invoked || i.triggerKind === An.Automatic);
      }
      e.is = n;
    })(_a || (_a = {}));
    (function (e) {
      e.LLMGenerated = 1;
      function t(n) {
        return d.defined(n) && n === e.LLMGenerated;
      }
      e.is = t;
    })(ki || (ki = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
            title: r
          },
          a = !0;
        return typeof i == "string" ? (a = !1, s.kind = i) : ft.is(i) ? s.command = i : s.edit = i, a && o !== void 0 && (s.kind = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && d.string(i.title) && (i.diagnostics === void 0 || d.typedArray(i.diagnostics, kn.is)) && (i.kind === void 0 || d.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || ft.is(i.command)) && (i.isPreferred === void 0 || d.boolean(i.isPreferred)) && (i.edit === void 0 || yi.is(i.edit)) && (i.tags === void 0 || d.typedArray(i.tags, ki.is));
      }
      e.is = n;
    })(La || (La = {}));
    (function (e) {
      function t(r, i) {
        let o = {
          range: r
        };
        return d.defined(i) && (o.data = i), o;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && te.is(i.range) && (d.undefined(i.command) || ft.is(i.command));
      }
      e.is = n;
    })(ja || (ja = {}));
    (function (e) {
      function t(r, i) {
        return {
          tabSize: r,
          insertSpaces: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && d.uinteger(i.tabSize) && d.boolean(i.insertSpaces);
      }
      e.is = n;
    })(Fa || (Fa = {}));
    (function (e) {
      function t(r, i, o) {
        return {
          range: r,
          target: i,
          data: o
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && te.is(i.range) && (d.undefined(i.target) || d.string(i.target));
      }
      e.is = n;
    })(za || (za = {}));
    (function (e) {
      function t(r, i) {
        return {
          range: r,
          parent: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && te.is(i.range) && (i.parent === void 0 || e.is(i.parent));
      }
      e.is = n;
    })(Da || (Da = {}));
    (function (e) {
      e.namespace = "namespace", e.type = "type", e.class = "class", e.enum = "enum", e.interface = "interface", e.struct = "struct", e.typeParameter = "typeParameter", e.parameter = "parameter", e.variable = "variable", e.property = "property", e.enumMember = "enumMember", e.event = "event", e.function = "function", e.method = "method", e.macro = "macro", e.keyword = "keyword", e.modifier = "modifier", e.comment = "comment", e.string = "string", e.number = "number", e.regexp = "regexp", e.operator = "operator", e.decorator = "decorator", e.label = "label";
    })(Ua || (Ua = {}));
    (function (e) {
      e.declaration = "declaration", e.definition = "definition", e.readonly = "readonly", e.static = "static", e.deprecated = "deprecated", e.abstract = "abstract", e.async = "async", e.modification = "modification", e.documentation = "documentation", e.defaultLibrary = "defaultLibrary";
    })(Ba || (Ba = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      e.is = t;
    })(Ma || (Ma = {}));
    (function (e) {
      function t(r, i) {
        return {
          range: r,
          text: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i != null && te.is(i.range) && d.string(i.text);
      }
      e.is = n;
    })(qa || (qa = {}));
    (function (e) {
      function t(r, i, o) {
        return {
          range: r,
          variableName: i,
          caseSensitiveLookup: o
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i != null && te.is(i.range) && d.boolean(i.caseSensitiveLookup) && (d.string(i.variableName) || i.variableName === void 0);
      }
      e.is = n;
    })(Va || (Va = {}));
    (function (e) {
      function t(r, i) {
        return {
          range: r,
          expression: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i != null && te.is(i.range) && (d.string(i.expression) || i.expression === void 0);
      }
      e.is = n;
    })(Ha || (Ha = {}));
    (function (e) {
      function t(r, i) {
        return {
          frameId: r,
          stoppedLocation: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.defined(i) && te.is(r.stoppedLocation);
      }
      e.is = n;
    })(Wa || (Wa = {}));
    (function (e) {
      e.Type = 1, e.Parameter = 2;
      function t(n) {
        return n === 1 || n === 2;
      }
      e.is = t;
    })(Si || (Si = {}));
    (function (e) {
      function t(r) {
        return {
          value: r
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && (i.tooltip === void 0 || d.string(i.tooltip) || Ge.is(i.tooltip)) && (i.location === void 0 || wn.is(i.location)) && (i.command === void 0 || ft.is(i.command));
      }
      e.is = n;
    })(Ei || (Ei = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
          position: r,
          label: i
        };
        return o !== void 0 && (s.kind = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && we.is(i.position) && (d.string(i.label) || d.typedArray(i.label, Ei.is)) && (i.kind === void 0 || Si.is(i.kind)) && i.textEdits === void 0 || d.typedArray(i.textEdits, Ae.is) && (i.tooltip === void 0 || d.string(i.tooltip) || Ge.is(i.tooltip)) && (i.paddingLeft === void 0 || d.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || d.boolean(i.paddingRight));
      }
      e.is = n;
    })(Ga || (Ga = {}));
    (function (e) {
      function t(r) {
        return {
          kind: "snippet",
          value: r
        };
      }
      e.createSnippet = t;
      function n(r) {
        let i = r;
        return d.objectLiteral(i) && i.kind === "snippet" && d.string(i.value);
      }
      e.isSnippet = n;
    })(Ti || (Ti = {}));
    (function (e) {
      function t(n, r, i, o) {
        return {
          insertText: n,
          filterText: r,
          range: i,
          command: o
        };
      }
      e.create = t;
    })(Qa || (Qa = {}));
    (function (e) {
      function t(n) {
        return {
          items: n
        };
      }
      e.create = t;
    })(Ja || (Ja = {}));
    (function (e) {
      e.Invoked = 1, e.Automatic = 2;
    })(Xa || (Xa = {}));
    (function (e) {
      function t(n, r) {
        return {
          range: n,
          text: r
        };
      }
      e.create = t;
    })(Ya || (Ya = {}));
    (function (e) {
      function t(n, r) {
        return {
          triggerKind: n,
          selectedCompletionInfo: r
        };
      }
      e.create = t;
    })(Za || (Za = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return d.objectLiteral(r) && di.is(r.uri) && d.string(r.name);
      }
      e.is = t;
    })(Ka || (Ka = {}));
    (function (e) {
      function t(o, s, a, l) {
        return new Ai(o, s, a, l);
      }
      e.create = t;
      function n(o) {
        let s = o;
        return !!(d.defined(s) && d.string(s.uri) && (d.undefined(s.languageId) || d.string(s.languageId)) && d.uinteger(s.lineCount) && d.func(s.getText) && d.func(s.positionAt) && d.func(s.offsetAt));
      }
      e.is = n;
      function r(o, s) {
        let a = o.getText(),
          l = i(s, (c, f) => {
            let y = c.range.start.line - f.range.start.line;
            return y === 0 ? c.range.start.character - f.range.start.character : y;
          }),
          u = a.length;
        for (let c = l.length - 1; c >= 0; c--) {
          let f = l[c],
            y = o.offsetAt(f.range.start),
            g = o.offsetAt(f.range.end);
          if (g <= u) a = a.substring(0, y) + f.newText + a.substring(g, a.length);else throw new Error("Overlapping edit");
          u = y;
        }
        return a;
      }
      e.applyEdits = r;
      function i(o, s) {
        if (o.length <= 1) return o;
        let a = o.length / 2 | 0,
          l = o.slice(0, a),
          u = o.slice(a);
        i(l, s), i(u, s);
        let c = 0,
          f = 0,
          y = 0;
        for (; c < l.length && f < u.length;) s(l[c], u[f]) <= 0 ? o[y++] = l[c++] : o[y++] = u[f++];
        for (; c < l.length;) o[y++] = l[c++];
        for (; f < u.length;) o[y++] = u[f++];
        return o;
      }
    })(el || (el = {}));
    Ai = class {
      constructor(t, n, r, i) {
        this._uri = t, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
      }
      get uri() {
        return this._uri;
      }
      get languageId() {
        return this._languageId;
      }
      get version() {
        return this._version;
      }
      getText(t) {
        if (t) {
          let n = this.offsetAt(t.start),
            r = this.offsetAt(t.end);
          return this._content.substring(n, r);
        }
        return this._content;
      }
      update(t, n) {
        this._content = t.text, this._version = n, this._lineOffsets = void 0;
      }
      getLineOffsets() {
        if (this._lineOffsets === void 0) {
          let t = [],
            n = this._content,
            r = !0;
          for (let i = 0; i < n.length; i++) {
            r && (t.push(i), r = !1);
            let o = n.charAt(i);
            r = o === "\r" || o === `
`, o === "\r" && i + 1 < n.length && n.charAt(i + 1) === `
` && i++;
          }
          r && n.length > 0 && t.push(n.length), this._lineOffsets = t;
        }
        return this._lineOffsets;
      }
      positionAt(t) {
        t = Math.max(Math.min(t, this._content.length), 0);
        let n = this.getLineOffsets(),
          r = 0,
          i = n.length;
        if (i === 0) return we.create(0, t);
        for (; r < i;) {
          let s = Math.floor((r + i) / 2);
          n[s] > t ? i = s : r = s + 1;
        }
        let o = r - 1;
        return we.create(o, t - n[o]);
      }
      offsetAt(t) {
        let n = this.getLineOffsets();
        if (t.line >= n.length) return this._content.length;
        if (t.line < 0) return 0;
        let r = n[t.line],
          i = t.line + 1 < n.length ? n[t.line + 1] : this._content.length;
        return Math.max(Math.min(r + t.character, i), r);
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
    };
    (function (e) {
      let t = Object.prototype.toString;
      function n(g) {
        return typeof g < "u";
      }
      e.defined = n;
      function r(g) {
        return typeof g > "u";
      }
      e.undefined = r;
      function i(g) {
        return g === !0 || g === !1;
      }
      e.boolean = i;
      function o(g) {
        return t.call(g) === "[object String]";
      }
      e.string = o;
      function s(g) {
        return t.call(g) === "[object Number]";
      }
      e.number = s;
      function a(g, R, P) {
        return t.call(g) === "[object Number]" && R <= g && g <= P;
      }
      e.numberRange = a;
      function l(g) {
        return t.call(g) === "[object Number]" && -2147483648 <= g && g <= 2147483647;
      }
      e.integer = l;
      function u(g) {
        return t.call(g) === "[object Number]" && 0 <= g && g <= 2147483647;
      }
      e.uinteger = u;
      function c(g) {
        return t.call(g) === "[object Function]";
      }
      e.func = c;
      function f(g) {
        return g !== null && typeof g == "object";
      }
      e.objectLiteral = f;
      function y(g, R) {
        return Array.isArray(g) && g.every(R);
      }
      e.typedArray = y;
    })(d || (d = {}));
  });