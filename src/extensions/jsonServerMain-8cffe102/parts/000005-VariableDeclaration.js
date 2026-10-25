var di,
  pi,
  na,
  Sr,
  ce,
  X,
  At,
  ra,
  Pr,
  hi,
  mi,
  Zt,
  gi,
  yi,
  Ae,
  ia,
  oa,
  tt,
  Qt,
  ke,
  Xt,
  Re,
  Et,
  En,
  An,
  qn,
  In,
  xr,
  jn,
  sa,
  bi,
  aa,
  ca,
  vi,
  Tr,
  ua,
  la,
  Dt,
  qt,
  qe,
  be,
  _i,
  fa,
  da,
  pa,
  ha,
  Ln,
  wi,
  Fn,
  Di,
  ma,
  ga,
  Si,
  Pi,
  nt,
  ya,
  xi,
  ba,
  Ti,
  ki,
  kr,
  Oi,
  Ri,
  Mi,
  va,
  _a,
  Ni,
  hn,
  wa,
  Da,
  Sa,
  Pa,
  xa,
  Ta,
  ka,
  Ci,
  ji,
  Oa,
  Ei,
  Ra,
  Ma,
  Na,
  Ca,
  ja,
  Ea,
  Gg,
  Aa,
  qa,
  M,
  $n = re(() => {
    "use strict";

    (function (e) {
      function t(n) {
        return typeof n == "string";
      }
      e.is = t;
    })(di || (di = {}));
    (function (e) {
      function t(n) {
        return typeof n == "string";
      }
      e.is = t;
    })(pi || (pi = {}));
    (function (e) {
      e.MIN_VALUE = -2147483648, e.MAX_VALUE = 2147483647;
      function t(n) {
        return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
      }
      e.is = t;
    })(na || (na = {}));
    (function (e) {
      e.MIN_VALUE = 0, e.MAX_VALUE = 2147483647;
      function t(n) {
        return typeof n == "number" && e.MIN_VALUE <= n && n <= e.MAX_VALUE;
      }
      e.is = t;
    })(Sr || (Sr = {}));
    (function (e) {
      function t(r, i) {
        return r === Number.MAX_VALUE && (r = Sr.MAX_VALUE), i === Number.MAX_VALUE && (i = Sr.MAX_VALUE), {
          line: r,
          character: i
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.objectLiteral(i) && M.uinteger(i.line) && M.uinteger(i.character);
      }
      e.is = n;
    })(ce || (ce = {}));
    (function (e) {
      function t(r, i, o, s) {
        if (M.uinteger(r) && M.uinteger(i) && M.uinteger(o) && M.uinteger(s)) return {
          start: ce.create(r, i),
          end: ce.create(o, s)
        };
        if (ce.is(r) && ce.is(i)) return {
          start: r,
          end: i
        };
        throw new Error(`Range#create called with invalid arguments[${r}, ${i}, ${o}, ${s}]`);
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.objectLiteral(i) && ce.is(i.start) && ce.is(i.end);
      }
      e.is = n;
    })(X || (X = {}));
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
        return M.objectLiteral(i) && X.is(i.range) && (M.string(i.uri) || M.undefined(i.uri));
      }
      e.is = n;
    })(At || (At = {}));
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
        return M.objectLiteral(i) && X.is(i.targetRange) && M.string(i.targetUri) && X.is(i.targetSelectionRange) && (X.is(i.originSelectionRange) || M.undefined(i.originSelectionRange));
      }
      e.is = n;
    })(ra || (ra = {}));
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
        return M.objectLiteral(i) && M.numberRange(i.red, 0, 1) && M.numberRange(i.green, 0, 1) && M.numberRange(i.blue, 0, 1) && M.numberRange(i.alpha, 0, 1);
      }
      e.is = n;
    })(Pr || (Pr = {}));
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
        return M.objectLiteral(i) && X.is(i.range) && Pr.is(i.color);
      }
      e.is = n;
    })(hi || (hi = {}));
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
        return M.objectLiteral(i) && M.string(i.label) && (M.undefined(i.textEdit) || ke.is(i)) && (M.undefined(i.additionalTextEdits) || M.typedArray(i.additionalTextEdits, ke.is));
      }
      e.is = n;
    })(mi || (mi = {}));
    (function (e) {
      e.Comment = "comment", e.Imports = "imports", e.Region = "region";
    })(Zt || (Zt = {}));
    (function (e) {
      function t(r, i, o, s, a, p) {
        let c = {
          startLine: r,
          endLine: i
        };
        return M.defined(o) && (c.startCharacter = o), M.defined(s) && (c.endCharacter = s), M.defined(a) && (c.kind = a), M.defined(p) && (c.collapsedText = p), c;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.objectLiteral(i) && M.uinteger(i.startLine) && M.uinteger(i.startLine) && (M.undefined(i.startCharacter) || M.uinteger(i.startCharacter)) && (M.undefined(i.endCharacter) || M.uinteger(i.endCharacter)) && (M.undefined(i.kind) || M.string(i.kind));
      }
      e.is = n;
    })(gi || (gi = {}));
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
        return M.defined(i) && At.is(i.location) && M.string(i.message);
      }
      e.is = n;
    })(yi || (yi = {}));
    (function (e) {
      e.Error = 1, e.Warning = 2, e.Information = 3, e.Hint = 4;
    })(Ae || (Ae = {}));
    (function (e) {
      e.Unnecessary = 1, e.Deprecated = 2;
    })(ia || (ia = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return M.objectLiteral(r) && M.string(r.href);
      }
      e.is = t;
    })(oa || (oa = {}));
    (function (e) {
      function t(o, s, a, p, c, l) {
        let x = {
          range: o,
          message: s
        };
        return M.defined(a) && (x.severity = a), M.defined(p) && (x.code = p), M.defined(c) && (x.source = c), M.defined(l) && (x.relatedInformation = l), x;
      }
      e.create = t;
      function n(o) {
        var s;
        let a = o;
        return M.defined(a) && X.is(a.range) && (M.string(a.message) || qt.is(a.message)) && (M.number(a.severity) || M.undefined(a.severity)) && (M.integer(a.code) || M.string(a.code) || M.undefined(a.code)) && (M.undefined(a.codeDescription) || M.string((s = a.codeDescription) === null || s === void 0 ? void 0 : s.href)) && (M.string(a.source) || M.undefined(a.source)) && (M.undefined(a.relatedInformation) || M.typedArray(a.relatedInformation, yi.is));
      }
      e.is = n;
      function r(o) {
        return M.string(o.message);
      }
      e.is3_17 = r;
      function i(o) {
        if (M.string(o.message)) return o.message;
        if (qt.is(o.message)) return o.message.value;
        throw new Error(`Unknown message type ${typeof o.message}`);
      }
      e.getMessageString = i;
    })(tt || (tt = {}));
    (function (e) {
      function t(r, i, ...o) {
        let s = {
          title: r,
          command: i
        };
        return M.defined(o) && o.length > 0 && (s.arguments = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.defined(i) && M.string(i.title) && (i.tooltip === void 0 || M.string(i.tooltip)) && M.string(i.command);
      }
      e.is = n;
    })(Qt || (Qt = {}));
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
        return M.objectLiteral(s) && M.string(s.newText) && X.is(s.range);
      }
      e.is = i;
    })(ke || (ke = {}));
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
        return M.objectLiteral(i) && M.string(i.label) && (M.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (M.string(i.description) || i.description === void 0);
      }
      e.is = n;
    })(Xt || (Xt = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return M.string(r);
      }
      e.is = t;
    })(Re || (Re = {}));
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
        return ke.is(s) && (Xt.is(s.annotationId) || Re.is(s.annotationId));
      }
      e.is = i;
    })(Et || (Et = {}));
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
        return M.defined(i) && Tr.is(i.textDocument) && Array.isArray(i.edits);
      }
      e.is = n;
    })(En || (En = {}));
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
        return i && i.kind === "create" && M.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || M.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || M.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Re.is(i.annotationId));
      }
      e.is = n;
    })(An || (An = {}));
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
        return i && i.kind === "rename" && M.string(i.oldUri) && M.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || M.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || M.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Re.is(i.annotationId));
      }
      e.is = n;
    })(qn || (qn = {}));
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
        return i && i.kind === "delete" && M.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || M.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || M.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || Re.is(i.annotationId));
      }
      e.is = n;
    })(In || (In = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(i => M.string(i.kind) ? An.is(i) || qn.is(i) || In.is(i) : En.is(i)));
      }
      e.is = t;
    })(xr || (xr = {}));
    jn = class {
      constructor(t, n) {
        this.edits = t, this.changeAnnotations = n;
      }
      insert(t, n, r) {
        let i, o;
        if (r === void 0 ? i = ke.insert(t, n) : Re.is(r) ? (o = r, i = Et.insert(t, n, r)) : (this.assertChangeAnnotations(this.changeAnnotations), o = this.changeAnnotations.manage(r), i = Et.insert(t, n, o)), this.edits.push(i), o !== void 0) return o;
      }
      replace(t, n, r) {
        let i, o;
        if (r === void 0 ? i = ke.replace(t, n) : Re.is(r) ? (o = r, i = Et.replace(t, n, r)) : (this.assertChangeAnnotations(this.changeAnnotations), o = this.changeAnnotations.manage(r), i = Et.replace(t, n, o)), this.edits.push(i), o !== void 0) return o;
      }
      delete(t, n) {
        let r, i;
        if (n === void 0 ? r = ke.del(t) : Re.is(n) ? (i = n, r = Et.del(t, n)) : (this.assertChangeAnnotations(this.changeAnnotations), i = this.changeAnnotations.manage(n), r = Et.del(t, i)), this.edits.push(r), i !== void 0) return i;
      }
      add(t) {
        this.edits.push(t);
      }
      all() {
        return this.edits;
      }
      clear() {
        this.edits.splice(0, this.edits.length);
      }
      assertChangeAnnotations(t) {
        if (t === void 0) throw new Error("Text edit change is not configured to manage change annotations.");
      }
    };
    (function (e) {
      function t(n) {
        let r = n;
        return M.objectLiteral(r) && X.is(r.range) && Ei.isSnippet(r.snippet) && (r.annotationId === void 0 || Xt.is(r.annotationId) || Re.is(r.annotationId));
      }
      e.is = t;
    })(sa || (sa = {}));
    bi = class {
      constructor(t) {
        this._annotations = t === void 0 ? Object.create(null) : t, this._counter = 0, this._size = 0;
      }
      all() {
        return this._annotations;
      }
      get size() {
        return this._size;
      }
      manage(t, n) {
        let r;
        if (Re.is(t) ? r = t : (r = this.nextId(), n = t), this._annotations[r] !== void 0) throw new Error(`Id ${r} is already in use.`);
        if (n === void 0) throw new Error(`No annotation provided for id ${r}`);
        return this._annotations[r] = n, this._size++, r;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, aa = class {
      constructor(t) {
        this._textEditChanges = Object.create(null), t !== void 0 ? (this._workspaceEdit = t, t.documentChanges ? (this._changeAnnotations = new bi(t.changeAnnotations), t.changeAnnotations = this._changeAnnotations.all(), t.documentChanges.forEach(n => {
          if (En.is(n)) {
            let r = new jn(n.edits, this._changeAnnotations);
            this._textEditChanges[n.textDocument.uri] = r;
          }
        })) : t.changes && Object.keys(t.changes).forEach(n => {
          let r = new jn(t.changes[n]);
          this._textEditChanges[n] = r;
        })) : this._workspaceEdit = {};
      }
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(t) {
        if (Tr.is(t)) {
          if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
          let n = {
              uri: t.uri,
              version: t.version
            },
            r = this._textEditChanges[n.uri];
          if (!r) {
            let i = [],
              o = {
                textDocument: n,
                edits: i
              };
            this._workspaceEdit.documentChanges.push(o), r = new jn(i, this._changeAnnotations), this._textEditChanges[n.uri] = r;
          }
          return r;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          let n = this._textEditChanges[t];
          if (!n) {
            let r = [];
            this._workspaceEdit.changes[t] = r, n = new jn(r), this._textEditChanges[t] = n;
          }
          return n;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new bi(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(t, n, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Xt.is(n) || Re.is(n) ? i = n : r = n;
        let o, s;
        if (i === void 0 ? o = An.create(t, r) : (s = Re.is(i) ? i : this._changeAnnotations.manage(i), o = An.create(t, r, s)), this._workspaceEdit.documentChanges.push(o), s !== void 0) return s;
      }
      renameFile(t, n, r, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let o;
        Xt.is(r) || Re.is(r) ? o = r : i = r;
        let s, a;
        if (o === void 0 ? s = qn.create(t, n, i) : (a = Re.is(o) ? o : this._changeAnnotations.manage(o), s = qn.create(t, n, i, a)), this._workspaceEdit.documentChanges.push(s), a !== void 0) return a;
      }
      deleteFile(t, n, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Xt.is(n) || Re.is(n) ? i = n : r = n;
        let o, s;
        if (i === void 0 ? o = In.create(t, r) : (s = Re.is(i) ? i : this._changeAnnotations.manage(i), o = In.create(t, r, s)), this._workspaceEdit.documentChanges.push(o), s !== void 0) return s;
      }
    };
    (function (e) {
      function t(r) {
        return {
          uri: r
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.defined(i) && M.string(i.uri);
      }
      e.is = n;
    })(ca || (ca = {}));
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
        return M.defined(i) && M.string(i.uri) && M.integer(i.version);
      }
      e.is = n;
    })(vi || (vi = {}));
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
        return M.defined(i) && M.string(i.uri) && (i.version === null || M.integer(i.version));
      }
      e.is = n;
    })(Tr || (Tr = {}));
    (function (e) {
      e.ABAP = "abap", e.WindowsBat = "bat", e.BibTeX = "bibtex", e.Clojure = "clojure", e.Coffeescript = "coffeescript", e.C = "c", e.CPP = "cpp", e.CSharp = "csharp", e.CSS = "css", e.D = "d", e.Delphi = "pascal", e.Diff = "diff", e.Dart = "dart", e.Dockerfile = "dockerfile", e.Elixir = "elixir", e.Erlang = "erlang", e.FSharp = "fsharp", e.GitCommit = "git-commit", e.GitRebase = "git-rebase", e.Go = "go", e.Groovy = "groovy", e.Handlebars = "handlebars", e.Haskell = "haskell", e.HTML = "html", e.Ini = "ini", e.Java = "java", e.JavaScript = "javascript", e.JavaScriptReact = "javascriptreact", e.JSON = "json", e.LaTeX = "latex", e.Less = "less", e.Lua = "lua", e.Makefile = "makefile", e.Markdown = "markdown", e.ObjectiveC = "objective-c", e.ObjectiveCPP = "objective-cpp", e.Pascal = "pascal", e.Perl = "perl", e.Perl6 = "perl6", e.PHP = "php", e.Plaintext = "plaintext", e.Powershell = "powershell", e.Pug = "jade", e.Python = "python", e.R = "r", e.Razor = "razor", e.Ruby = "ruby", e.Rust = "rust", e.SCSS = "scss", e.SASS = "sass", e.Scala = "scala", e.ShaderLab = "shaderlab", e.ShellScript = "shellscript", e.SQL = "sql", e.Swift = "swift", e.TypeScript = "typescript", e.TypeScriptReact = "typescriptreact", e.TeX = "tex", e.VisualBasic = "vb", e.XML = "xml", e.XSL = "xsl", e.YAML = "yaml";
    })(ua || (ua = {}));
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
        return M.defined(i) && M.string(i.uri) && M.string(i.languageId) && M.integer(i.version) && M.string(i.text);
      }
      e.is = n;
    })(la || (la = {}));
    (function (e) {
      e.PlainText = "plaintext", e.Markdown = "markdown";
      function t(n) {
        let r = n;
        return r === e.PlainText || r === e.Markdown;
      }
      e.is = t;
    })(Dt || (Dt = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return M.objectLiteral(n) && Dt.is(r.kind) && M.string(r.value);
      }
      e.is = t;
    })(qt || (qt = {}));
    (function (e) {
      e.Text = 1, e.Method = 2, e.Function = 3, e.Constructor = 4, e.Field = 5, e.Variable = 6, e.Class = 7, e.Interface = 8, e.Module = 9, e.Property = 10, e.Unit = 11, e.Value = 12, e.Enum = 13, e.Keyword = 14, e.Snippet = 15, e.Color = 16, e.File = 17, e.Reference = 18, e.Folder = 19, e.EnumMember = 20, e.Constant = 21, e.Struct = 22, e.Event = 23, e.Operator = 24, e.TypeParameter = 25;
    })(qe || (qe = {}));
    (function (e) {
      e.PlainText = 1, e.Snippet = 2;
    })(be || (be = {}));
    (function (e) {
      e.Deprecated = 1;
    })(_i || (_i = {}));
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
        return i && M.string(i.newText) && X.is(i.insert) && X.is(i.replace);
      }
      e.is = n;
    })(fa || (fa = {}));
    (function (e) {
      e.asIs = 1, e.adjustIndentation = 2;
    })(da || (da = {}));
    (function (e) {
      e.Replace = 1, e.Merge = 2;
    })(pa || (pa = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return r && (M.string(r.detail) || r.detail === void 0) && (M.string(r.description) || r.description === void 0);
      }
      e.is = t;
    })(ha || (ha = {}));
    (function (e) {
      function t(n) {
        return {
          label: n
        };
      }
      e.create = t;
    })(Ln || (Ln = {}));
    (function (e) {
      function t(n, r) {
        return {
          items: n || [],
          isIncomplete: !!r
        };
      }
      e.create = t;
    })(wi || (wi = {}));
    (function (e) {
      function t(r) {
        return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      e.fromPlainText = t;
      function n(r) {
        let i = r;
        return M.string(i) || M.objectLiteral(i) && M.string(i.language) && M.string(i.value);
      }
      e.is = n;
    })(Fn || (Fn = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return !!r && M.objectLiteral(r) && (qt.is(r.contents) || Fn.is(r.contents) || M.typedArray(r.contents, Fn.is)) && (n.range === void 0 || X.is(n.range));
      }
      e.is = t;
    })(Di || (Di = {}));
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
    })(ma || (ma = {}));
    (function (e) {
      function t(n, r, ...i) {
        let o = {
          label: n
        };
        return M.defined(r) && (o.documentation = r), M.defined(i) ? o.parameters = i : o.parameters = [], o;
      }
      e.create = t;
    })(ga || (ga = {}));
    (function (e) {
      e.Text = 1, e.Read = 2, e.Write = 3;
    })(Si || (Si = {}));
    (function (e) {
      function t(n, r) {
        let i = {
          range: n
        };
        return M.number(r) && (i.kind = r), i;
      }
      e.create = t;
    })(Pi || (Pi = {}));
    (function (e) {
      e.File = 1, e.Module = 2, e.Namespace = 3, e.Package = 4, e.Class = 5, e.Method = 6, e.Property = 7, e.Field = 8, e.Constructor = 9, e.Enum = 10, e.Interface = 11, e.Function = 12, e.Variable = 13, e.Constant = 14, e.String = 15, e.Number = 16, e.Boolean = 17, e.Array = 18, e.Object = 19, e.Key = 20, e.Null = 21, e.EnumMember = 22, e.Struct = 23, e.Event = 24, e.Operator = 25, e.TypeParameter = 26;
    })(nt || (nt = {}));
    (function (e) {
      e.Deprecated = 1;
    })(ya || (ya = {}));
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
    })(xi || (xi = {}));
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
    })(ba || (ba = {}));
    (function (e) {
      function t(r, i, o, s, a, p) {
        let c = {
          name: r,
          detail: i,
          kind: o,
          range: s,
          selectionRange: a
        };
        return p !== void 0 && (c.children = p), c;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && M.string(i.name) && M.number(i.kind) && X.is(i.range) && X.is(i.selectionRange) && (i.detail === void 0 || M.string(i.detail)) && (i.deprecated === void 0 || M.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      e.is = n;
    })(Ti || (Ti = {}));
    (function (e) {
      e.Empty = "", e.QuickFix = "quickfix", e.Refactor = "refactor", e.RefactorExtract = "refactor.extract", e.RefactorInline = "refactor.inline", e.RefactorMove = "refactor.move", e.RefactorRewrite = "refactor.rewrite", e.Source = "source", e.SourceOrganizeImports = "source.organizeImports", e.SourceFixAll = "source.fixAll", e.Notebook = "notebook";
    })(ki || (ki = {}));
    (function (e) {
      e.Invoked = 1, e.Automatic = 2;
    })(kr || (kr = {}));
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
        return M.defined(i) && M.typedArray(i.diagnostics, tt.is) && (i.only === void 0 || M.typedArray(i.only, M.string)) && (i.triggerKind === void 0 || i.triggerKind === kr.Invoked || i.triggerKind === kr.Automatic);
      }
      e.is = n;
    })(Oi || (Oi = {}));
    (function (e) {
      e.LLMGenerated = 1;
      function t(n) {
        return M.defined(n) && n === e.LLMGenerated;
      }
      e.is = t;
    })(Ri || (Ri = {}));
    (function (e) {
      function t(r, i, o) {
        let s = {
            title: r
          },
          a = !0;
        return typeof i == "string" ? (a = !1, s.kind = i) : Qt.is(i) ? s.command = i : s.edit = i, a && o !== void 0 && (s.kind = o), s;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return i && M.string(i.title) && (i.diagnostics === void 0 || M.typedArray(i.diagnostics, tt.is)) && (i.kind === void 0 || M.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Qt.is(i.command)) && (i.isPreferred === void 0 || M.boolean(i.isPreferred)) && (i.edit === void 0 || xr.is(i.edit)) && (i.tags === void 0 || M.typedArray(i.tags, Ri.is));
      }
      e.is = n;
    })(Mi || (Mi = {}));
    (function (e) {
      function t(r, i) {
        let o = {
          range: r
        };
        return M.defined(i) && (o.data = i), o;
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.defined(i) && X.is(i.range) && (M.undefined(i.command) || Qt.is(i.command));
      }
      e.is = n;
    })(va || (va = {}));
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
        return M.defined(i) && M.uinteger(i.tabSize) && M.boolean(i.insertSpaces);
      }
      e.is = n;
    })(_a || (_a = {}));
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
        return M.defined(i) && X.is(i.range) && (M.undefined(i.target) || M.string(i.target));
      }
      e.is = n;
    })(Ni || (Ni = {}));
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
        return M.objectLiteral(i) && X.is(i.range) && (i.parent === void 0 || e.is(i.parent));
      }
      e.is = n;
    })(hn || (hn = {}));
    (function (e) {
      e.namespace = "namespace", e.type = "type", e.class = "class", e.enum = "enum", e.interface = "interface", e.struct = "struct", e.typeParameter = "typeParameter", e.parameter = "parameter", e.variable = "variable", e.property = "property", e.enumMember = "enumMember", e.event = "event", e.function = "function", e.method = "method", e.macro = "macro", e.keyword = "keyword", e.modifier = "modifier", e.comment = "comment", e.string = "string", e.number = "number", e.regexp = "regexp", e.operator = "operator", e.decorator = "decorator", e.label = "label";
    })(wa || (wa = {}));
    (function (e) {
      e.declaration = "declaration", e.definition = "definition", e.readonly = "readonly", e.static = "static", e.deprecated = "deprecated", e.abstract = "abstract", e.async = "async", e.modification = "modification", e.documentation = "documentation", e.defaultLibrary = "defaultLibrary";
    })(Da || (Da = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return M.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      e.is = t;
    })(Sa || (Sa = {}));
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
        return i != null && X.is(i.range) && M.string(i.text);
      }
      e.is = n;
    })(Pa || (Pa = {}));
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
        return i != null && X.is(i.range) && M.boolean(i.caseSensitiveLookup) && (M.string(i.variableName) || i.variableName === void 0);
      }
      e.is = n;
    })(xa || (xa = {}));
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
        return i != null && X.is(i.range) && (M.string(i.expression) || i.expression === void 0);
      }
      e.is = n;
    })(Ta || (Ta = {}));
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
        return M.defined(i) && X.is(r.stoppedLocation);
      }
      e.is = n;
    })(ka || (ka = {}));
    (function (e) {
      e.Type = 1, e.Parameter = 2;
      function t(n) {
        return n === 1 || n === 2;
      }
      e.is = t;
    })(Ci || (Ci = {}));
    (function (e) {
      function t(r) {
        return {
          value: r
        };
      }
      e.create = t;
      function n(r) {
        let i = r;
        return M.objectLiteral(i) && (i.tooltip === void 0 || M.string(i.tooltip) || qt.is(i.tooltip)) && (i.location === void 0 || At.is(i.location)) && (i.command === void 0 || Qt.is(i.command));
      }
      e.is = n;
    })(ji || (ji = {}));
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
        return M.objectLiteral(i) && ce.is(i.position) && (M.string(i.label) || M.typedArray(i.label, ji.is)) && (i.kind === void 0 || Ci.is(i.kind)) && i.textEdits === void 0 || M.typedArray(i.textEdits, ke.is) && (i.tooltip === void 0 || M.string(i.tooltip) || qt.is(i.tooltip)) && (i.paddingLeft === void 0 || M.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || M.boolean(i.paddingRight));
      }
      e.is = n;
    })(Oa || (Oa = {}));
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
        return M.objectLiteral(i) && i.kind === "snippet" && M.string(i.value);
      }
      e.isSnippet = n;
    })(Ei || (Ei = {}));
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
    })(Ra || (Ra = {}));
    (function (e) {
      function t(n) {
        return {
          items: n
        };
      }
      e.create = t;
    })(Ma || (Ma = {}));
    (function (e) {
      e.Invoked = 1, e.Automatic = 2;
    })(Na || (Na = {}));
    (function (e) {
      function t(n, r) {
        return {
          range: n,
          text: r
        };
      }
      e.create = t;
    })(Ca || (Ca = {}));
    (function (e) {
      function t(n, r) {
        return {
          triggerKind: n,
          selectedCompletionInfo: r
        };
      }
      e.create = t;
    })(ja || (ja = {}));
    (function (e) {
      function t(n) {
        let r = n;
        return M.objectLiteral(r) && pi.is(r.uri) && M.string(r.name);
      }
      e.is = t;
    })(Ea || (Ea = {}));
    Gg = [`
`, `\r
`, "\r"];
    (function (e) {
      function t(o, s, a, p) {
        return new qa(o, s, a, p);
      }
      e.create = t;
      function n(o) {
        let s = o;
        return !!(M.defined(s) && M.string(s.uri) && (M.undefined(s.languageId) || M.string(s.languageId)) && M.uinteger(s.lineCount) && M.func(s.getText) && M.func(s.positionAt) && M.func(s.offsetAt));
      }
      e.is = n;
      function r(o, s) {
        let a = o.getText(),
          p = i(s, (l, x) => {
            let f = l.range.start.line - x.range.start.line;
            return f === 0 ? l.range.start.character - x.range.start.character : f;
          }),
          c = a.length;
        for (let l = p.length - 1; l >= 0; l--) {
          let x = p[l],
            f = o.offsetAt(x.range.start),
            _ = o.offsetAt(x.range.end);
          if (_ <= c) a = a.substring(0, f) + x.newText + a.substring(_, a.length);else throw new Error("Overlapping edit");
          c = f;
        }
        return a;
      }
      e.applyEdits = r;
      function i(o, s) {
        if (o.length <= 1) return o;
        let a = o.length / 2 | 0,
          p = o.slice(0, a),
          c = o.slice(a);
        i(p, s), i(c, s);
        let l = 0,
          x = 0,
          f = 0;
        for (; l < p.length && x < c.length;) s(p[l], c[x]) <= 0 ? o[f++] = p[l++] : o[f++] = c[x++];
        for (; l < p.length;) o[f++] = p[l++];
        for (; x < c.length;) o[f++] = c[x++];
        return o;
      }
    })(Aa || (Aa = {}));
    qa = class {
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
        if (i === 0) return ce.create(0, t);
        for (; r < i;) {
          let s = Math.floor((r + i) / 2);
          n[s] > t ? i = s : r = s + 1;
        }
        let o = r - 1;
        return ce.create(o, t - n[o]);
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
      function n(_) {
        return typeof _ < "u";
      }
      e.defined = n;
      function r(_) {
        return typeof _ > "u";
      }
      e.undefined = r;
      function i(_) {
        return _ === !0 || _ === !1;
      }
      e.boolean = i;
      function o(_) {
        return t.call(_) === "[object String]";
      }
      e.string = o;
      function s(_) {
        return t.call(_) === "[object Number]";
      }
      e.number = s;
      function a(_, y, w) {
        return t.call(_) === "[object Number]" && y <= _ && _ <= w;
      }
      e.numberRange = a;
      function p(_) {
        return t.call(_) === "[object Number]" && -2147483648 <= _ && _ <= 2147483647;
      }
      e.integer = p;
      function c(_) {
        return t.call(_) === "[object Number]" && 0 <= _ && _ <= 2147483647;
      }
      e.uinteger = c;
      function l(_) {
        return t.call(_) === "[object Function]";
      }
      e.func = l;
      function x(_) {
        return _ !== null && typeof _ == "object";
      }
      e.objectLiteral = x;
      function f(_, y) {
        return Array.isArray(_) && _.every(y);
      }
      e.typedArray = f;
    })(M || (M = {}));
  });