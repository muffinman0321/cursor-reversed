var Vc,
  fo,
  Gc,
  is,
  en,
  Ve,
  ss,
  Xc,
  ho,
  Jc,
  Qc,
  Yc,
  Zc,
  po,
  eu,
  tu,
  nu,
  os,
  Kr,
  bn,
  Tr,
  lt,
  Jn,
  as,
  vi,
  bi,
  Ci,
  go,
  _i,
  ru,
  mo,
  iu,
  su,
  ou,
  cs,
  au,
  cu,
  yo,
  Or,
  uu,
  lu,
  du,
  fu,
  hu,
  pu,
  gu,
  mu,
  yu,
  us,
  _u,
  vu,
  bu,
  Cu,
  wu,
  Du,
  Su,
  Pu,
  Ru,
  Tu,
  Ou,
  ls,
  Eu,
  _o,
  xu,
  qu,
  Mu,
  Iu,
  Nu,
  ju,
  Fu,
  Lu,
  Au,
  ku,
  $u,
  Hu,
  vo,
  bo,
  Uu,
  Co,
  Wu,
  zu,
  Ku,
  Bu,
  Vu,
  Gu,
  zC,
  Xu,
  Ju,
  w,
  Do = Qh(() => {
    "use strict";

    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(Vc || (Vc = {}));
    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(fo || (fo = {}));
    (function (n) {
      n.MIN_VALUE = -2147483648, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(Gc || (Gc = {}));
    (function (n) {
      n.MIN_VALUE = 0, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(is || (is = {}));
    (function (n) {
      function e(r, i) {
        return r === Number.MAX_VALUE && (r = is.MAX_VALUE), i === Number.MAX_VALUE && (i = is.MAX_VALUE), {
          line: r,
          character: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.uinteger(i.line) && w.uinteger(i.character);
      }
      n.is = t;
    })(en || (en = {}));
    (function (n) {
      function e(r, i, s, o) {
        if (w.uinteger(r) && w.uinteger(i) && w.uinteger(s) && w.uinteger(o)) return {
          start: en.create(r, i),
          end: en.create(s, o)
        };
        if (en.is(r) && en.is(i)) return {
          start: r,
          end: i
        };
        throw new Error(`Range#create called with invalid arguments[${r}, ${i}, ${s}, ${o}]`);
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && en.is(i.start) && en.is(i.end);
      }
      n.is = t;
    })(Ve || (Ve = {}));
    (function (n) {
      function e(r, i) {
        return {
          uri: r,
          range: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && Ve.is(i.range) && (w.string(i.uri) || w.undefined(i.uri));
      }
      n.is = t;
    })(ss || (ss = {}));
    (function (n) {
      function e(r, i, s, o) {
        return {
          targetUri: r,
          targetRange: i,
          targetSelectionRange: s,
          originSelectionRange: o
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && Ve.is(i.targetRange) && w.string(i.targetUri) && Ve.is(i.targetSelectionRange) && (Ve.is(i.originSelectionRange) || w.undefined(i.originSelectionRange));
      }
      n.is = t;
    })(Xc || (Xc = {}));
    (function (n) {
      function e(r, i, s, o) {
        return {
          red: r,
          green: i,
          blue: s,
          alpha: o
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.numberRange(i.red, 0, 1) && w.numberRange(i.green, 0, 1) && w.numberRange(i.blue, 0, 1) && w.numberRange(i.alpha, 0, 1);
      }
      n.is = t;
    })(ho || (ho = {}));
    (function (n) {
      function e(r, i) {
        return {
          range: r,
          color: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && Ve.is(i.range) && ho.is(i.color);
      }
      n.is = t;
    })(Jc || (Jc = {}));
    (function (n) {
      function e(r, i, s) {
        return {
          label: r,
          textEdit: i,
          additionalTextEdits: s
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.string(i.label) && (w.undefined(i.textEdit) || bn.is(i)) && (w.undefined(i.additionalTextEdits) || w.typedArray(i.additionalTextEdits, bn.is));
      }
      n.is = t;
    })(Qc || (Qc = {}));
    (function (n) {
      n.Comment = "comment", n.Imports = "imports", n.Region = "region";
    })(Yc || (Yc = {}));
    (function (n) {
      function e(r, i, s, o, a, c) {
        let u = {
          startLine: r,
          endLine: i
        };
        return w.defined(s) && (u.startCharacter = s), w.defined(o) && (u.endCharacter = o), w.defined(a) && (u.kind = a), w.defined(c) && (u.collapsedText = c), u;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.uinteger(i.startLine) && w.uinteger(i.startLine) && (w.undefined(i.startCharacter) || w.uinteger(i.startCharacter)) && (w.undefined(i.endCharacter) || w.uinteger(i.endCharacter)) && (w.undefined(i.kind) || w.string(i.kind));
      }
      n.is = t;
    })(Zc || (Zc = {}));
    (function (n) {
      function e(r, i) {
        return {
          location: r,
          message: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && ss.is(i.location) && w.string(i.message);
      }
      n.is = t;
    })(po || (po = {}));
    (function (n) {
      n.Error = 1, n.Warning = 2, n.Information = 3, n.Hint = 4;
    })(eu || (eu = {}));
    (function (n) {
      n.Unnecessary = 1, n.Deprecated = 2;
    })(tu || (tu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && w.string(r.href);
      }
      n.is = e;
    })(nu || (nu = {}));
    (function (n) {
      function e(s, o, a, c, u, f) {
        let p = {
          range: s,
          message: o
        };
        return w.defined(a) && (p.severity = a), w.defined(c) && (p.code = c), w.defined(u) && (p.source = u), w.defined(f) && (p.relatedInformation = f), p;
      }
      n.create = e;
      function t(s) {
        var o;
        let a = s;
        return w.defined(a) && Ve.is(a.range) && (w.string(a.message) || Or.is(a.message)) && (w.number(a.severity) || w.undefined(a.severity)) && (w.integer(a.code) || w.string(a.code) || w.undefined(a.code)) && (w.undefined(a.codeDescription) || w.string((o = a.codeDescription) === null || o === void 0 ? void 0 : o.href)) && (w.string(a.source) || w.undefined(a.source)) && (w.undefined(a.relatedInformation) || w.typedArray(a.relatedInformation, po.is));
      }
      n.is = t;
      function r(s) {
        return w.string(s.message);
      }
      n.is3_17 = r;
      function i(s) {
        if (w.string(s.message)) return s.message;
        if (Or.is(s.message)) return s.message.value;
        throw new Error(`Unknown message type ${typeof s.message}`);
      }
      n.getMessageString = i;
    })(os || (os = {}));
    (function (n) {
      function e(r, i, ...s) {
        let o = {
          title: r,
          command: i
        };
        return w.defined(s) && s.length > 0 && (o.arguments = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.string(i.title) && (i.tooltip === void 0 || w.string(i.tooltip)) && w.string(i.command);
      }
      n.is = t;
    })(Kr || (Kr = {}));
    (function (n) {
      function e(s, o) {
        return {
          range: s,
          newText: o
        };
      }
      n.replace = e;
      function t(s, o) {
        return {
          range: {
            start: s,
            end: s
          },
          newText: o
        };
      }
      n.insert = t;
      function r(s) {
        return {
          range: s,
          newText: ""
        };
      }
      n.del = r;
      function i(s) {
        let o = s;
        return w.objectLiteral(o) && w.string(o.newText) && Ve.is(o.range);
      }
      n.is = i;
    })(bn || (bn = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
          label: r
        };
        return i !== void 0 && (o.needsConfirmation = i), s !== void 0 && (o.description = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.string(i.label) && (w.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (w.string(i.description) || i.description === void 0);
      }
      n.is = t;
    })(Tr || (Tr = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.string(r);
      }
      n.is = e;
    })(lt || (lt = {}));
    (function (n) {
      function e(s, o, a) {
        return {
          range: s,
          newText: o,
          annotationId: a
        };
      }
      n.replace = e;
      function t(s, o, a) {
        return {
          range: {
            start: s,
            end: s
          },
          newText: o,
          annotationId: a
        };
      }
      n.insert = t;
      function r(s, o) {
        return {
          range: s,
          newText: "",
          annotationId: o
        };
      }
      n.del = r;
      function i(s) {
        let o = s;
        return bn.is(o) && (Tr.is(o.annotationId) || lt.is(o.annotationId));
      }
      n.is = i;
    })(Jn || (Jn = {}));
    (function (n) {
      function e(r, i) {
        return {
          textDocument: r,
          edits: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && cs.is(i.textDocument) && Array.isArray(i.edits);
      }
      n.is = t;
    })(as || (as = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
          kind: "create",
          uri: r
        };
        return i !== void 0 && (i.overwrite !== void 0 || i.ignoreIfExists !== void 0) && (o.options = i), s !== void 0 && (o.annotationId = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && i.kind === "create" && w.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || w.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || w.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || lt.is(i.annotationId));
      }
      n.is = t;
    })(vi || (vi = {}));
    (function (n) {
      function e(r, i, s, o) {
        let a = {
          kind: "rename",
          oldUri: r,
          newUri: i
        };
        return s !== void 0 && (s.overwrite !== void 0 || s.ignoreIfExists !== void 0) && (a.options = s), o !== void 0 && (a.annotationId = o), a;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && i.kind === "rename" && w.string(i.oldUri) && w.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || w.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || w.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || lt.is(i.annotationId));
      }
      n.is = t;
    })(bi || (bi = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
          kind: "delete",
          uri: r
        };
        return i !== void 0 && (i.recursive !== void 0 || i.ignoreIfNotExists !== void 0) && (o.options = i), s !== void 0 && (o.annotationId = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && i.kind === "delete" && w.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || w.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || w.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || lt.is(i.annotationId));
      }
      n.is = t;
    })(Ci || (Ci = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(i => w.string(i.kind) ? vi.is(i) || bi.is(i) || Ci.is(i) : as.is(i)));
      }
      n.is = e;
    })(go || (go = {}));
    _i = class {
      constructor(e, t) {
        this.edits = e, this.changeAnnotations = t;
      }
      insert(e, t, r) {
        let i, s;
        if (r === void 0 ? i = bn.insert(e, t) : lt.is(r) ? (s = r, i = Jn.insert(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Jn.insert(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      replace(e, t, r) {
        let i, s;
        if (r === void 0 ? i = bn.replace(e, t) : lt.is(r) ? (s = r, i = Jn.replace(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Jn.replace(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      delete(e, t) {
        let r, i;
        if (t === void 0 ? r = bn.del(e) : lt.is(t) ? (i = t, r = Jn.del(e, t)) : (this.assertChangeAnnotations(this.changeAnnotations), i = this.changeAnnotations.manage(t), r = Jn.del(e, i)), this.edits.push(r), i !== void 0) return i;
      }
      add(e) {
        this.edits.push(e);
      }
      all() {
        return this.edits;
      }
      clear() {
        this.edits.splice(0, this.edits.length);
      }
      assertChangeAnnotations(e) {
        if (e === void 0) throw new Error("Text edit change is not configured to manage change annotations.");
      }
    };
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && Ve.is(r.range) && Co.isSnippet(r.snippet) && (r.annotationId === void 0 || Tr.is(r.annotationId) || lt.is(r.annotationId));
      }
      n.is = e;
    })(ru || (ru = {}));
    mo = class {
      constructor(e) {
        this._annotations = e === void 0 ? Object.create(null) : e, this._counter = 0, this._size = 0;
      }
      all() {
        return this._annotations;
      }
      get size() {
        return this._size;
      }
      manage(e, t) {
        let r;
        if (lt.is(e) ? r = e : (r = this.nextId(), t = e), this._annotations[r] !== void 0) throw new Error(`Id ${r} is already in use.`);
        if (t === void 0) throw new Error(`No annotation provided for id ${r}`);
        return this._annotations[r] = t, this._size++, r;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, iu = class {
      constructor(e) {
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new mo(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(t => {
          if (as.is(t)) {
            let r = new _i(t.edits, this._changeAnnotations);
            this._textEditChanges[t.textDocument.uri] = r;
          }
        })) : e.changes && Object.keys(e.changes).forEach(t => {
          let r = new _i(e.changes[t]);
          this._textEditChanges[t] = r;
        })) : this._workspaceEdit = {};
      }
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(e) {
        if (cs.is(e)) {
          if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
          let t = {
              uri: e.uri,
              version: e.version
            },
            r = this._textEditChanges[t.uri];
          if (!r) {
            let i = [],
              s = {
                textDocument: t,
                edits: i
              };
            this._workspaceEdit.documentChanges.push(s), r = new _i(i, this._changeAnnotations), this._textEditChanges[t.uri] = r;
          }
          return r;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          let t = this._textEditChanges[e];
          if (!t) {
            let r = [];
            this._workspaceEdit.changes[e] = r, t = new _i(r), this._textEditChanges[e] = t;
          }
          return t;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new mo(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || lt.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = vi.create(e, r) : (o = lt.is(i) ? i : this._changeAnnotations.manage(i), s = vi.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
      }
      renameFile(e, t, r, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let s;
        Tr.is(r) || lt.is(r) ? s = r : i = r;
        let o, a;
        if (s === void 0 ? o = bi.create(e, t, i) : (a = lt.is(s) ? s : this._changeAnnotations.manage(s), o = bi.create(e, t, i, a)), this._workspaceEdit.documentChanges.push(o), a !== void 0) return a;
      }
      deleteFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || lt.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = Ci.create(e, r) : (o = lt.is(i) ? i : this._changeAnnotations.manage(i), s = Ci.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
      }
    };
    (function (n) {
      function e(r) {
        return {
          uri: r
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.string(i.uri);
      }
      n.is = t;
    })(su || (su = {}));
    (function (n) {
      function e(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.string(i.uri) && w.integer(i.version);
      }
      n.is = t;
    })(ou || (ou = {}));
    (function (n) {
      function e(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.string(i.uri) && (i.version === null || w.integer(i.version));
      }
      n.is = t;
    })(cs || (cs = {}));
    (function (n) {
      n.ABAP = "abap", n.WindowsBat = "bat", n.BibTeX = "bibtex", n.Clojure = "clojure", n.Coffeescript = "coffeescript", n.C = "c", n.CPP = "cpp", n.CSharp = "csharp", n.CSS = "css", n.D = "d", n.Delphi = "pascal", n.Diff = "diff", n.Dart = "dart", n.Dockerfile = "dockerfile", n.Elixir = "elixir", n.Erlang = "erlang", n.FSharp = "fsharp", n.GitCommit = "git-commit", n.GitRebase = "git-rebase", n.Go = "go", n.Groovy = "groovy", n.Handlebars = "handlebars", n.Haskell = "haskell", n.HTML = "html", n.Ini = "ini", n.Java = "java", n.JavaScript = "javascript", n.JavaScriptReact = "javascriptreact", n.JSON = "json", n.LaTeX = "latex", n.Less = "less", n.Lua = "lua", n.Makefile = "makefile", n.Markdown = "markdown", n.ObjectiveC = "objective-c", n.ObjectiveCPP = "objective-cpp", n.Pascal = "pascal", n.Perl = "perl", n.Perl6 = "perl6", n.PHP = "php", n.Plaintext = "plaintext", n.Powershell = "powershell", n.Pug = "jade", n.Python = "python", n.R = "r", n.Razor = "razor", n.Ruby = "ruby", n.Rust = "rust", n.SCSS = "scss", n.SASS = "sass", n.Scala = "scala", n.ShaderLab = "shaderlab", n.ShellScript = "shellscript", n.SQL = "sql", n.Swift = "swift", n.TypeScript = "typescript", n.TypeScriptReact = "typescriptreact", n.TeX = "tex", n.VisualBasic = "vb", n.XML = "xml", n.XSL = "xsl", n.YAML = "yaml";
    })(au || (au = {}));
    (function (n) {
      function e(r, i, s, o) {
        return {
          uri: r,
          languageId: i,
          version: s,
          text: o
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.string(i.uri) && w.string(i.languageId) && w.integer(i.version) && w.string(i.text);
      }
      n.is = t;
    })(cu || (cu = {}));
    (function (n) {
      n.PlainText = "plaintext", n.Markdown = "markdown";
      function e(t) {
        let r = t;
        return r === n.PlainText || r === n.Markdown;
      }
      n.is = e;
    })(yo || (yo = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(t) && yo.is(r.kind) && w.string(r.value);
      }
      n.is = e;
    })(Or || (Or = {}));
    (function (n) {
      n.Text = 1, n.Method = 2, n.Function = 3, n.Constructor = 4, n.Field = 5, n.Variable = 6, n.Class = 7, n.Interface = 8, n.Module = 9, n.Property = 10, n.Unit = 11, n.Value = 12, n.Enum = 13, n.Keyword = 14, n.Snippet = 15, n.Color = 16, n.File = 17, n.Reference = 18, n.Folder = 19, n.EnumMember = 20, n.Constant = 21, n.Struct = 22, n.Event = 23, n.Operator = 24, n.TypeParameter = 25;
    })(uu || (uu = {}));
    (function (n) {
      n.PlainText = 1, n.Snippet = 2;
    })(lu || (lu = {}));
    (function (n) {
      n.Deprecated = 1;
    })(du || (du = {}));
    (function (n) {
      function e(r, i, s) {
        return {
          newText: r,
          insert: i,
          replace: s
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && w.string(i.newText) && Ve.is(i.insert) && Ve.is(i.replace);
      }
      n.is = t;
    })(fu || (fu = {}));
    (function (n) {
      n.asIs = 1, n.adjustIndentation = 2;
    })(hu || (hu = {}));
    (function (n) {
      n.Replace = 1, n.Merge = 2;
    })(pu || (pu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (w.string(r.detail) || r.detail === void 0) && (w.string(r.description) || r.description === void 0);
      }
      n.is = e;
    })(gu || (gu = {}));
    (function (n) {
      function e(t) {
        return {
          label: t
        };
      }
      n.create = e;
    })(mu || (mu = {}));
    (function (n) {
      function e(t, r) {
        return {
          items: t || [],
          isIncomplete: !!r
        };
      }
      n.create = e;
    })(yu || (yu = {}));
    (function (n) {
      function e(r) {
        return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      n.fromPlainText = e;
      function t(r) {
        let i = r;
        return w.string(i) || w.objectLiteral(i) && w.string(i.language) && w.string(i.value);
      }
      n.is = t;
    })(us || (us = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return !!r && w.objectLiteral(r) && (Or.is(r.contents) || us.is(r.contents) || w.typedArray(r.contents, us.is)) && (t.range === void 0 || Ve.is(t.range));
      }
      n.is = e;
    })(_u || (_u = {}));
    (function (n) {
      function e(t, r) {
        return r ? {
          label: t,
          documentation: r
        } : {
          label: t
        };
      }
      n.create = e;
    })(vu || (vu = {}));
    (function (n) {
      function e(t, r, ...i) {
        let s = {
          label: t
        };
        return w.defined(r) && (s.documentation = r), w.defined(i) ? s.parameters = i : s.parameters = [], s;
      }
      n.create = e;
    })(bu || (bu = {}));
    (function (n) {
      n.Text = 1, n.Read = 2, n.Write = 3;
    })(Cu || (Cu = {}));
    (function (n) {
      function e(t, r) {
        let i = {
          range: t
        };
        return w.number(r) && (i.kind = r), i;
      }
      n.create = e;
    })(wu || (wu = {}));
    (function (n) {
      n.File = 1, n.Module = 2, n.Namespace = 3, n.Package = 4, n.Class = 5, n.Method = 6, n.Property = 7, n.Field = 8, n.Constructor = 9, n.Enum = 10, n.Interface = 11, n.Function = 12, n.Variable = 13, n.Constant = 14, n.String = 15, n.Number = 16, n.Boolean = 17, n.Array = 18, n.Object = 19, n.Key = 20, n.Null = 21, n.EnumMember = 22, n.Struct = 23, n.Event = 24, n.Operator = 25, n.TypeParameter = 26;
    })(Du || (Du = {}));
    (function (n) {
      n.Deprecated = 1;
    })(Su || (Su = {}));
    (function (n) {
      function e(t, r, i, s, o) {
        let a = {
          name: t,
          kind: r,
          location: {
            uri: s,
            range: i
          }
        };
        return o && (a.containerName = o), a;
      }
      n.create = e;
    })(Pu || (Pu = {}));
    (function (n) {
      function e(t, r, i, s) {
        return s !== void 0 ? {
          name: t,
          kind: r,
          location: {
            uri: i,
            range: s
          }
        } : {
          name: t,
          kind: r,
          location: {
            uri: i
          }
        };
      }
      n.create = e;
    })(Ru || (Ru = {}));
    (function (n) {
      function e(r, i, s, o, a, c) {
        let u = {
          name: r,
          detail: i,
          kind: s,
          range: o,
          selectionRange: a
        };
        return c !== void 0 && (u.children = c), u;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && w.string(i.name) && w.number(i.kind) && Ve.is(i.range) && Ve.is(i.selectionRange) && (i.detail === void 0 || w.string(i.detail)) && (i.deprecated === void 0 || w.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      n.is = t;
    })(Tu || (Tu = {}));
    (function (n) {
      n.Empty = "", n.QuickFix = "quickfix", n.Refactor = "refactor", n.RefactorExtract = "refactor.extract", n.RefactorInline = "refactor.inline", n.RefactorMove = "refactor.move", n.RefactorRewrite = "refactor.rewrite", n.Source = "source", n.SourceOrganizeImports = "source.organizeImports", n.SourceFixAll = "source.fixAll", n.Notebook = "notebook";
    })(Ou || (Ou = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(ls || (ls = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
          diagnostics: r
        };
        return i != null && (o.only = i), s != null && (o.triggerKind = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.typedArray(i.diagnostics, os.is) && (i.only === void 0 || w.typedArray(i.only, w.string)) && (i.triggerKind === void 0 || i.triggerKind === ls.Invoked || i.triggerKind === ls.Automatic);
      }
      n.is = t;
    })(Eu || (Eu = {}));
    (function (n) {
      n.LLMGenerated = 1;
      function e(t) {
        return w.defined(t) && t === n.LLMGenerated;
      }
      n.is = e;
    })(_o || (_o = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
            title: r
          },
          a = !0;
        return typeof i == "string" ? (a = !1, o.kind = i) : Kr.is(i) ? o.command = i : o.edit = i, a && s !== void 0 && (o.kind = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && w.string(i.title) && (i.diagnostics === void 0 || w.typedArray(i.diagnostics, os.is)) && (i.kind === void 0 || w.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Kr.is(i.command)) && (i.isPreferred === void 0 || w.boolean(i.isPreferred)) && (i.edit === void 0 || go.is(i.edit)) && (i.tags === void 0 || w.typedArray(i.tags, _o.is));
      }
      n.is = t;
    })(xu || (xu = {}));
    (function (n) {
      function e(r, i) {
        let s = {
          range: r
        };
        return w.defined(i) && (s.data = i), s;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && Ve.is(i.range) && (w.undefined(i.command) || Kr.is(i.command));
      }
      n.is = t;
    })(qu || (qu = {}));
    (function (n) {
      function e(r, i) {
        return {
          tabSize: r,
          insertSpaces: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && w.uinteger(i.tabSize) && w.boolean(i.insertSpaces);
      }
      n.is = t;
    })(Mu || (Mu = {}));
    (function (n) {
      function e(r, i, s) {
        return {
          range: r,
          target: i,
          data: s
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && Ve.is(i.range) && (w.undefined(i.target) || w.string(i.target));
      }
      n.is = t;
    })(Iu || (Iu = {}));
    (function (n) {
      function e(r, i) {
        return {
          range: r,
          parent: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && Ve.is(i.range) && (i.parent === void 0 || n.is(i.parent));
      }
      n.is = t;
    })(Nu || (Nu = {}));
    (function (n) {
      n.namespace = "namespace", n.type = "type", n.class = "class", n.enum = "enum", n.interface = "interface", n.struct = "struct", n.typeParameter = "typeParameter", n.parameter = "parameter", n.variable = "variable", n.property = "property", n.enumMember = "enumMember", n.event = "event", n.function = "function", n.method = "method", n.macro = "macro", n.keyword = "keyword", n.modifier = "modifier", n.comment = "comment", n.string = "string", n.number = "number", n.regexp = "regexp", n.operator = "operator", n.decorator = "decorator", n.label = "label";
    })(ju || (ju = {}));
    (function (n) {
      n.declaration = "declaration", n.definition = "definition", n.readonly = "readonly", n.static = "static", n.deprecated = "deprecated", n.abstract = "abstract", n.async = "async", n.modification = "modification", n.documentation = "documentation", n.defaultLibrary = "defaultLibrary";
    })(Fu || (Fu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      n.is = e;
    })(Lu || (Lu = {}));
    (function (n) {
      function e(r, i) {
        return {
          range: r,
          text: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i != null && Ve.is(i.range) && w.string(i.text);
      }
      n.is = t;
    })(Au || (Au = {}));
    (function (n) {
      function e(r, i, s) {
        return {
          range: r,
          variableName: i,
          caseSensitiveLookup: s
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i != null && Ve.is(i.range) && w.boolean(i.caseSensitiveLookup) && (w.string(i.variableName) || i.variableName === void 0);
      }
      n.is = t;
    })(ku || (ku = {}));
    (function (n) {
      function e(r, i) {
        return {
          range: r,
          expression: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i != null && Ve.is(i.range) && (w.string(i.expression) || i.expression === void 0);
      }
      n.is = t;
    })($u || ($u = {}));
    (function (n) {
      function e(r, i) {
        return {
          frameId: r,
          stoppedLocation: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.defined(i) && Ve.is(r.stoppedLocation);
      }
      n.is = t;
    })(Hu || (Hu = {}));
    (function (n) {
      n.Type = 1, n.Parameter = 2;
      function e(t) {
        return t === 1 || t === 2;
      }
      n.is = e;
    })(vo || (vo = {}));
    (function (n) {
      function e(r) {
        return {
          value: r
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && (i.tooltip === void 0 || w.string(i.tooltip) || Or.is(i.tooltip)) && (i.location === void 0 || ss.is(i.location)) && (i.command === void 0 || Kr.is(i.command));
      }
      n.is = t;
    })(bo || (bo = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
          position: r,
          label: i
        };
        return s !== void 0 && (o.kind = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && en.is(i.position) && (w.string(i.label) || w.typedArray(i.label, bo.is)) && (i.kind === void 0 || vo.is(i.kind)) && i.textEdits === void 0 || w.typedArray(i.textEdits, bn.is) && (i.tooltip === void 0 || w.string(i.tooltip) || Or.is(i.tooltip)) && (i.paddingLeft === void 0 || w.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || w.boolean(i.paddingRight));
      }
      n.is = t;
    })(Uu || (Uu = {}));
    (function (n) {
      function e(r) {
        return {
          kind: "snippet",
          value: r
        };
      }
      n.createSnippet = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && i.kind === "snippet" && w.string(i.value);
      }
      n.isSnippet = t;
    })(Co || (Co = {}));
    (function (n) {
      function e(t, r, i, s) {
        return {
          insertText: t,
          filterText: r,
          range: i,
          command: s
        };
      }
      n.create = e;
    })(Wu || (Wu = {}));
    (function (n) {
      function e(t) {
        return {
          items: t
        };
      }
      n.create = e;
    })(zu || (zu = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(Ku || (Ku = {}));
    (function (n) {
      function e(t, r) {
        return {
          range: t,
          text: r
        };
      }
      n.create = e;
    })(Bu || (Bu = {}));
    (function (n) {
      function e(t, r) {
        return {
          triggerKind: t,
          selectedCompletionInfo: r
        };
      }
      n.create = e;
    })(Vu || (Vu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && fo.is(r.uri) && w.string(r.name);
      }
      n.is = e;
    })(Gu || (Gu = {}));
    zC = [`
`, `\r
`, "\r"];
    (function (n) {
      function e(s, o, a, c) {
        return new Ju(s, o, a, c);
      }
      n.create = e;
      function t(s) {
        let o = s;
        return !!(w.defined(o) && w.string(o.uri) && (w.undefined(o.languageId) || w.string(o.languageId)) && w.uinteger(o.lineCount) && w.func(o.getText) && w.func(o.positionAt) && w.func(o.offsetAt));
      }
      n.is = t;
      function r(s, o) {
        let a = s.getText(),
          c = i(o, (f, p) => {
            let h = f.range.start.line - p.range.start.line;
            return h === 0 ? f.range.start.character - p.range.start.character : h;
          }),
          u = a.length;
        for (let f = c.length - 1; f >= 0; f--) {
          let p = c[f],
            h = s.offsetAt(p.range.start),
            g = s.offsetAt(p.range.end);
          if (g <= u) a = a.substring(0, h) + p.newText + a.substring(g, a.length);else throw new Error("Overlapping edit");
          u = h;
        }
        return a;
      }
      n.applyEdits = r;
      function i(s, o) {
        if (s.length <= 1) return s;
        let a = s.length / 2 | 0,
          c = s.slice(0, a),
          u = s.slice(a);
        i(c, o), i(u, o);
        let f = 0,
          p = 0,
          h = 0;
        for (; f < c.length && p < u.length;) o(c[f], u[p]) <= 0 ? s[h++] = c[f++] : s[h++] = u[p++];
        for (; f < c.length;) s[h++] = c[f++];
        for (; p < u.length;) s[h++] = u[p++];
        return s;
      }
    })(Xu || (Xu = {}));
    Ju = class {
      constructor(e, t, r, i) {
        this._uri = e, this._languageId = t, this._version = r, this._content = i, this._lineOffsets = void 0;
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
      getText(e) {
        if (e) {
          let t = this.offsetAt(e.start),
            r = this.offsetAt(e.end);
          return this._content.substring(t, r);
        }
        return this._content;
      }
      update(e, t) {
        this._content = e.text, this._version = t, this._lineOffsets = void 0;
      }
      getLineOffsets() {
        if (this._lineOffsets === void 0) {
          let e = [],
            t = this._content,
            r = !0;
          for (let i = 0; i < t.length; i++) {
            r && (e.push(i), r = !1);
            let s = t.charAt(i);
            r = s === "\r" || s === `
`, s === "\r" && i + 1 < t.length && t.charAt(i + 1) === `
` && i++;
          }
          r && t.length > 0 && e.push(t.length), this._lineOffsets = e;
        }
        return this._lineOffsets;
      }
      positionAt(e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        let t = this.getLineOffsets(),
          r = 0,
          i = t.length;
        if (i === 0) return en.create(0, e);
        for (; r < i;) {
          let o = Math.floor((r + i) / 2);
          t[o] > e ? i = o : r = o + 1;
        }
        let s = r - 1;
        return en.create(s, e - t[s]);
      }
      offsetAt(e) {
        let t = this.getLineOffsets();
        if (e.line >= t.length) return this._content.length;
        if (e.line < 0) return 0;
        let r = t[e.line],
          i = e.line + 1 < t.length ? t[e.line + 1] : this._content.length;
        return Math.max(Math.min(r + e.character, i), r);
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
    };
    (function (n) {
      let e = Object.prototype.toString;
      function t(g) {
        return typeof g < "u";
      }
      n.defined = t;
      function r(g) {
        return typeof g > "u";
      }
      n.undefined = r;
      function i(g) {
        return g === !0 || g === !1;
      }
      n.boolean = i;
      function s(g) {
        return e.call(g) === "[object String]";
      }
      n.string = s;
      function o(g) {
        return e.call(g) === "[object Number]";
      }
      n.number = o;
      function a(g, y, _) {
        return e.call(g) === "[object Number]" && y <= g && g <= _;
      }
      n.numberRange = a;
      function c(g) {
        return e.call(g) === "[object Number]" && -2147483648 <= g && g <= 2147483647;
      }
      n.integer = c;
      function u(g) {
        return e.call(g) === "[object Number]" && 0 <= g && g <= 2147483647;
      }
      n.uinteger = u;
      function f(g) {
        return e.call(g) === "[object Function]";
      }
      n.func = f;
      function p(g) {
        return g !== null && typeof g == "object";
      }
      n.objectLiteral = p;
      function h(g, y) {
        return Array.isArray(g) && g.every(y);
      }
      n.typedArray = h;
    })(w || (w = {}));
  });