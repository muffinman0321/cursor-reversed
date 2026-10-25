var eu,
  mo,
  tu,
  os,
  Jt,
  ze,
  as,
  nu,
  yo,
  ru,
  iu,
  su,
  ou,
  _o,
  au,
  cu,
  uu,
  cs,
  Br,
  _n,
  Tr,
  ot,
  Xn,
  us,
  bi,
  Ci,
  wi,
  vo,
  vi,
  lu,
  bo,
  du,
  fu,
  hu,
  ls,
  pu,
  gu,
  Co,
  Or,
  mu,
  yu,
  _u,
  vu,
  bu,
  Cu,
  wu,
  Su,
  Du,
  ds,
  Pu,
  Ru,
  Tu,
  Ou,
  Eu,
  xu,
  qu,
  Mu,
  Iu,
  ju,
  Nu,
  fs,
  Fu,
  wo,
  Lu,
  Au,
  ku,
  $u,
  Hu,
  Uu,
  Wu,
  zu,
  Ku,
  Bu,
  Gu,
  Vu,
  So,
  Do,
  Xu,
  Po,
  Ju,
  Qu,
  Yu,
  Zu,
  el,
  tl,
  ZC,
  nl,
  rl,
  P,
  To = sp(() => {
    "use strict";

    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(eu || (eu = {}));
    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(mo || (mo = {}));
    (function (n) {
      n.MIN_VALUE = -2147483648, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(tu || (tu = {}));
    (function (n) {
      n.MIN_VALUE = 0, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(os || (os = {}));
    (function (n) {
      function e(r, i) {
        return r === Number.MAX_VALUE && (r = os.MAX_VALUE), i === Number.MAX_VALUE && (i = os.MAX_VALUE), {
          line: r,
          character: i
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.objectLiteral(i) && P.uinteger(i.line) && P.uinteger(i.character);
      }
      n.is = t;
    })(Jt || (Jt = {}));
    (function (n) {
      function e(r, i, s, o) {
        if (P.uinteger(r) && P.uinteger(i) && P.uinteger(s) && P.uinteger(o)) return {
          start: Jt.create(r, i),
          end: Jt.create(s, o)
        };
        if (Jt.is(r) && Jt.is(i)) return {
          start: r,
          end: i
        };
        throw new Error(`Range#create called with invalid arguments[${r}, ${i}, ${s}, ${o}]`);
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.objectLiteral(i) && Jt.is(i.start) && Jt.is(i.end);
      }
      n.is = t;
    })(ze || (ze = {}));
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
        return P.objectLiteral(i) && ze.is(i.range) && (P.string(i.uri) || P.undefined(i.uri));
      }
      n.is = t;
    })(as || (as = {}));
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
        return P.objectLiteral(i) && ze.is(i.targetRange) && P.string(i.targetUri) && ze.is(i.targetSelectionRange) && (ze.is(i.originSelectionRange) || P.undefined(i.originSelectionRange));
      }
      n.is = t;
    })(nu || (nu = {}));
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
        return P.objectLiteral(i) && P.numberRange(i.red, 0, 1) && P.numberRange(i.green, 0, 1) && P.numberRange(i.blue, 0, 1) && P.numberRange(i.alpha, 0, 1);
      }
      n.is = t;
    })(yo || (yo = {}));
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
        return P.objectLiteral(i) && ze.is(i.range) && yo.is(i.color);
      }
      n.is = t;
    })(ru || (ru = {}));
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
        return P.objectLiteral(i) && P.string(i.label) && (P.undefined(i.textEdit) || _n.is(i)) && (P.undefined(i.additionalTextEdits) || P.typedArray(i.additionalTextEdits, _n.is));
      }
      n.is = t;
    })(iu || (iu = {}));
    (function (n) {
      n.Comment = "comment", n.Imports = "imports", n.Region = "region";
    })(su || (su = {}));
    (function (n) {
      function e(r, i, s, o, a, c) {
        let l = {
          startLine: r,
          endLine: i
        };
        return P.defined(s) && (l.startCharacter = s), P.defined(o) && (l.endCharacter = o), P.defined(a) && (l.kind = a), P.defined(c) && (l.collapsedText = c), l;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.objectLiteral(i) && P.uinteger(i.startLine) && P.uinteger(i.startLine) && (P.undefined(i.startCharacter) || P.uinteger(i.startCharacter)) && (P.undefined(i.endCharacter) || P.uinteger(i.endCharacter)) && (P.undefined(i.kind) || P.string(i.kind));
      }
      n.is = t;
    })(ou || (ou = {}));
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
        return P.defined(i) && as.is(i.location) && P.string(i.message);
      }
      n.is = t;
    })(_o || (_o = {}));
    (function (n) {
      n.Error = 1, n.Warning = 2, n.Information = 3, n.Hint = 4;
    })(au || (au = {}));
    (function (n) {
      n.Unnecessary = 1, n.Deprecated = 2;
    })(cu || (cu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return P.objectLiteral(r) && P.string(r.href);
      }
      n.is = e;
    })(uu || (uu = {}));
    (function (n) {
      function e(s, o, a, c, l, d) {
        let h = {
          range: s,
          message: o
        };
        return P.defined(a) && (h.severity = a), P.defined(c) && (h.code = c), P.defined(l) && (h.source = l), P.defined(d) && (h.relatedInformation = d), h;
      }
      n.create = e;
      function t(s) {
        var o;
        let a = s;
        return P.defined(a) && ze.is(a.range) && (P.string(a.message) || Or.is(a.message)) && (P.number(a.severity) || P.undefined(a.severity)) && (P.integer(a.code) || P.string(a.code) || P.undefined(a.code)) && (P.undefined(a.codeDescription) || P.string((o = a.codeDescription) === null || o === void 0 ? void 0 : o.href)) && (P.string(a.source) || P.undefined(a.source)) && (P.undefined(a.relatedInformation) || P.typedArray(a.relatedInformation, _o.is));
      }
      n.is = t;
      function r(s) {
        return P.string(s.message);
      }
      n.is3_17 = r;
      function i(s) {
        if (P.string(s.message)) return s.message;
        if (Or.is(s.message)) return s.message.value;
        throw new Error(`Unknown message type ${typeof s.message}`);
      }
      n.getMessageString = i;
    })(cs || (cs = {}));
    (function (n) {
      function e(r, i, ...s) {
        let o = {
          title: r,
          command: i
        };
        return P.defined(s) && s.length > 0 && (o.arguments = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.defined(i) && P.string(i.title) && (i.tooltip === void 0 || P.string(i.tooltip)) && P.string(i.command);
      }
      n.is = t;
    })(Br || (Br = {}));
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
        return P.objectLiteral(o) && P.string(o.newText) && ze.is(o.range);
      }
      n.is = i;
    })(_n || (_n = {}));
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
        return P.objectLiteral(i) && P.string(i.label) && (P.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (P.string(i.description) || i.description === void 0);
      }
      n.is = t;
    })(Tr || (Tr = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return P.string(r);
      }
      n.is = e;
    })(ot || (ot = {}));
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
        return _n.is(o) && (Tr.is(o.annotationId) || ot.is(o.annotationId));
      }
      n.is = i;
    })(Xn || (Xn = {}));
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
        return P.defined(i) && ls.is(i.textDocument) && Array.isArray(i.edits);
      }
      n.is = t;
    })(us || (us = {}));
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
        return i && i.kind === "create" && P.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || P.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || P.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || ot.is(i.annotationId));
      }
      n.is = t;
    })(bi || (bi = {}));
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
        return i && i.kind === "rename" && P.string(i.oldUri) && P.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || P.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || P.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || ot.is(i.annotationId));
      }
      n.is = t;
    })(Ci || (Ci = {}));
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
        return i && i.kind === "delete" && P.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || P.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || P.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || ot.is(i.annotationId));
      }
      n.is = t;
    })(wi || (wi = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(i => P.string(i.kind) ? bi.is(i) || Ci.is(i) || wi.is(i) : us.is(i)));
      }
      n.is = e;
    })(vo || (vo = {}));
    vi = class {
      constructor(e, t) {
        this.edits = e, this.changeAnnotations = t;
      }
      insert(e, t, r) {
        let i, s;
        if (r === void 0 ? i = _n.insert(e, t) : ot.is(r) ? (s = r, i = Xn.insert(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Xn.insert(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      replace(e, t, r) {
        let i, s;
        if (r === void 0 ? i = _n.replace(e, t) : ot.is(r) ? (s = r, i = Xn.replace(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Xn.replace(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      delete(e, t) {
        let r, i;
        if (t === void 0 ? r = _n.del(e) : ot.is(t) ? (i = t, r = Xn.del(e, t)) : (this.assertChangeAnnotations(this.changeAnnotations), i = this.changeAnnotations.manage(t), r = Xn.del(e, i)), this.edits.push(r), i !== void 0) return i;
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
        return P.objectLiteral(r) && ze.is(r.range) && Po.isSnippet(r.snippet) && (r.annotationId === void 0 || Tr.is(r.annotationId) || ot.is(r.annotationId));
      }
      n.is = e;
    })(lu || (lu = {}));
    bo = class {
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
        if (ot.is(e) ? r = e : (r = this.nextId(), t = e), this._annotations[r] !== void 0) throw new Error(`Id ${r} is already in use.`);
        if (t === void 0) throw new Error(`No annotation provided for id ${r}`);
        return this._annotations[r] = t, this._size++, r;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, du = class {
      constructor(e) {
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new bo(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(t => {
          if (us.is(t)) {
            let r = new vi(t.edits, this._changeAnnotations);
            this._textEditChanges[t.textDocument.uri] = r;
          }
        })) : e.changes && Object.keys(e.changes).forEach(t => {
          let r = new vi(e.changes[t]);
          this._textEditChanges[t] = r;
        })) : this._workspaceEdit = {};
      }
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(e) {
        if (ls.is(e)) {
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
            this._workspaceEdit.documentChanges.push(s), r = new vi(i, this._changeAnnotations), this._textEditChanges[t.uri] = r;
          }
          return r;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          let t = this._textEditChanges[e];
          if (!t) {
            let r = [];
            this._workspaceEdit.changes[e] = r, t = new vi(r), this._textEditChanges[e] = t;
          }
          return t;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new bo(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || ot.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = bi.create(e, r) : (o = ot.is(i) ? i : this._changeAnnotations.manage(i), s = bi.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
      }
      renameFile(e, t, r, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let s;
        Tr.is(r) || ot.is(r) ? s = r : i = r;
        let o, a;
        if (s === void 0 ? o = Ci.create(e, t, i) : (a = ot.is(s) ? s : this._changeAnnotations.manage(s), o = Ci.create(e, t, i, a)), this._workspaceEdit.documentChanges.push(o), a !== void 0) return a;
      }
      deleteFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || ot.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = wi.create(e, r) : (o = ot.is(i) ? i : this._changeAnnotations.manage(i), s = wi.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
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
        return P.defined(i) && P.string(i.uri);
      }
      n.is = t;
    })(fu || (fu = {}));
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
        return P.defined(i) && P.string(i.uri) && P.integer(i.version);
      }
      n.is = t;
    })(hu || (hu = {}));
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
        return P.defined(i) && P.string(i.uri) && (i.version === null || P.integer(i.version));
      }
      n.is = t;
    })(ls || (ls = {}));
    (function (n) {
      n.ABAP = "abap", n.WindowsBat = "bat", n.BibTeX = "bibtex", n.Clojure = "clojure", n.Coffeescript = "coffeescript", n.C = "c", n.CPP = "cpp", n.CSharp = "csharp", n.CSS = "css", n.D = "d", n.Delphi = "pascal", n.Diff = "diff", n.Dart = "dart", n.Dockerfile = "dockerfile", n.Elixir = "elixir", n.Erlang = "erlang", n.FSharp = "fsharp", n.GitCommit = "git-commit", n.GitRebase = "git-rebase", n.Go = "go", n.Groovy = "groovy", n.Handlebars = "handlebars", n.Haskell = "haskell", n.HTML = "html", n.Ini = "ini", n.Java = "java", n.JavaScript = "javascript", n.JavaScriptReact = "javascriptreact", n.JSON = "json", n.LaTeX = "latex", n.Less = "less", n.Lua = "lua", n.Makefile = "makefile", n.Markdown = "markdown", n.ObjectiveC = "objective-c", n.ObjectiveCPP = "objective-cpp", n.Pascal = "pascal", n.Perl = "perl", n.Perl6 = "perl6", n.PHP = "php", n.Plaintext = "plaintext", n.Powershell = "powershell", n.Pug = "jade", n.Python = "python", n.R = "r", n.Razor = "razor", n.Ruby = "ruby", n.Rust = "rust", n.SCSS = "scss", n.SASS = "sass", n.Scala = "scala", n.ShaderLab = "shaderlab", n.ShellScript = "shellscript", n.SQL = "sql", n.Swift = "swift", n.TypeScript = "typescript", n.TypeScriptReact = "typescriptreact", n.TeX = "tex", n.VisualBasic = "vb", n.XML = "xml", n.XSL = "xsl", n.YAML = "yaml";
    })(pu || (pu = {}));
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
        return P.defined(i) && P.string(i.uri) && P.string(i.languageId) && P.integer(i.version) && P.string(i.text);
      }
      n.is = t;
    })(gu || (gu = {}));
    (function (n) {
      n.PlainText = "plaintext", n.Markdown = "markdown";
      function e(t) {
        let r = t;
        return r === n.PlainText || r === n.Markdown;
      }
      n.is = e;
    })(Co || (Co = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return P.objectLiteral(t) && Co.is(r.kind) && P.string(r.value);
      }
      n.is = e;
    })(Or || (Or = {}));
    (function (n) {
      n.Text = 1, n.Method = 2, n.Function = 3, n.Constructor = 4, n.Field = 5, n.Variable = 6, n.Class = 7, n.Interface = 8, n.Module = 9, n.Property = 10, n.Unit = 11, n.Value = 12, n.Enum = 13, n.Keyword = 14, n.Snippet = 15, n.Color = 16, n.File = 17, n.Reference = 18, n.Folder = 19, n.EnumMember = 20, n.Constant = 21, n.Struct = 22, n.Event = 23, n.Operator = 24, n.TypeParameter = 25;
    })(mu || (mu = {}));
    (function (n) {
      n.PlainText = 1, n.Snippet = 2;
    })(yu || (yu = {}));
    (function (n) {
      n.Deprecated = 1;
    })(_u || (_u = {}));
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
        return i && P.string(i.newText) && ze.is(i.insert) && ze.is(i.replace);
      }
      n.is = t;
    })(vu || (vu = {}));
    (function (n) {
      n.asIs = 1, n.adjustIndentation = 2;
    })(bu || (bu = {}));
    (function (n) {
      n.Replace = 1, n.Merge = 2;
    })(Cu || (Cu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (P.string(r.detail) || r.detail === void 0) && (P.string(r.description) || r.description === void 0);
      }
      n.is = e;
    })(wu || (wu = {}));
    (function (n) {
      function e(t) {
        return {
          label: t
        };
      }
      n.create = e;
    })(Su || (Su = {}));
    (function (n) {
      function e(t, r) {
        return {
          items: t || [],
          isIncomplete: !!r
        };
      }
      n.create = e;
    })(Du || (Du = {}));
    (function (n) {
      function e(r) {
        return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      n.fromPlainText = e;
      function t(r) {
        let i = r;
        return P.string(i) || P.objectLiteral(i) && P.string(i.language) && P.string(i.value);
      }
      n.is = t;
    })(ds || (ds = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return !!r && P.objectLiteral(r) && (Or.is(r.contents) || ds.is(r.contents) || P.typedArray(r.contents, ds.is)) && (t.range === void 0 || ze.is(t.range));
      }
      n.is = e;
    })(Pu || (Pu = {}));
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
    })(Ru || (Ru = {}));
    (function (n) {
      function e(t, r, ...i) {
        let s = {
          label: t
        };
        return P.defined(r) && (s.documentation = r), P.defined(i) ? s.parameters = i : s.parameters = [], s;
      }
      n.create = e;
    })(Tu || (Tu = {}));
    (function (n) {
      n.Text = 1, n.Read = 2, n.Write = 3;
    })(Ou || (Ou = {}));
    (function (n) {
      function e(t, r) {
        let i = {
          range: t
        };
        return P.number(r) && (i.kind = r), i;
      }
      n.create = e;
    })(Eu || (Eu = {}));
    (function (n) {
      n.File = 1, n.Module = 2, n.Namespace = 3, n.Package = 4, n.Class = 5, n.Method = 6, n.Property = 7, n.Field = 8, n.Constructor = 9, n.Enum = 10, n.Interface = 11, n.Function = 12, n.Variable = 13, n.Constant = 14, n.String = 15, n.Number = 16, n.Boolean = 17, n.Array = 18, n.Object = 19, n.Key = 20, n.Null = 21, n.EnumMember = 22, n.Struct = 23, n.Event = 24, n.Operator = 25, n.TypeParameter = 26;
    })(xu || (xu = {}));
    (function (n) {
      n.Deprecated = 1;
    })(qu || (qu = {}));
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
    })(Mu || (Mu = {}));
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
    })(Iu || (Iu = {}));
    (function (n) {
      function e(r, i, s, o, a, c) {
        let l = {
          name: r,
          detail: i,
          kind: s,
          range: o,
          selectionRange: a
        };
        return c !== void 0 && (l.children = c), l;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && P.string(i.name) && P.number(i.kind) && ze.is(i.range) && ze.is(i.selectionRange) && (i.detail === void 0 || P.string(i.detail)) && (i.deprecated === void 0 || P.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      n.is = t;
    })(ju || (ju = {}));
    (function (n) {
      n.Empty = "", n.QuickFix = "quickfix", n.Refactor = "refactor", n.RefactorExtract = "refactor.extract", n.RefactorInline = "refactor.inline", n.RefactorMove = "refactor.move", n.RefactorRewrite = "refactor.rewrite", n.Source = "source", n.SourceOrganizeImports = "source.organizeImports", n.SourceFixAll = "source.fixAll", n.Notebook = "notebook";
    })(Nu || (Nu = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(fs || (fs = {}));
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
        return P.defined(i) && P.typedArray(i.diagnostics, cs.is) && (i.only === void 0 || P.typedArray(i.only, P.string)) && (i.triggerKind === void 0 || i.triggerKind === fs.Invoked || i.triggerKind === fs.Automatic);
      }
      n.is = t;
    })(Fu || (Fu = {}));
    (function (n) {
      n.LLMGenerated = 1;
      function e(t) {
        return P.defined(t) && t === n.LLMGenerated;
      }
      n.is = e;
    })(wo || (wo = {}));
    (function (n) {
      function e(r, i, s) {
        let o = {
            title: r
          },
          a = !0;
        return typeof i == "string" ? (a = !1, o.kind = i) : Br.is(i) ? o.command = i : o.edit = i, a && s !== void 0 && (o.kind = s), o;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && P.string(i.title) && (i.diagnostics === void 0 || P.typedArray(i.diagnostics, cs.is)) && (i.kind === void 0 || P.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Br.is(i.command)) && (i.isPreferred === void 0 || P.boolean(i.isPreferred)) && (i.edit === void 0 || vo.is(i.edit)) && (i.tags === void 0 || P.typedArray(i.tags, wo.is));
      }
      n.is = t;
    })(Lu || (Lu = {}));
    (function (n) {
      function e(r, i) {
        let s = {
          range: r
        };
        return P.defined(i) && (s.data = i), s;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.defined(i) && ze.is(i.range) && (P.undefined(i.command) || Br.is(i.command));
      }
      n.is = t;
    })(Au || (Au = {}));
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
        return P.defined(i) && P.uinteger(i.tabSize) && P.boolean(i.insertSpaces);
      }
      n.is = t;
    })(ku || (ku = {}));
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
        return P.defined(i) && ze.is(i.range) && (P.undefined(i.target) || P.string(i.target));
      }
      n.is = t;
    })($u || ($u = {}));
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
        return P.objectLiteral(i) && ze.is(i.range) && (i.parent === void 0 || n.is(i.parent));
      }
      n.is = t;
    })(Hu || (Hu = {}));
    (function (n) {
      n.namespace = "namespace", n.type = "type", n.class = "class", n.enum = "enum", n.interface = "interface", n.struct = "struct", n.typeParameter = "typeParameter", n.parameter = "parameter", n.variable = "variable", n.property = "property", n.enumMember = "enumMember", n.event = "event", n.function = "function", n.method = "method", n.macro = "macro", n.keyword = "keyword", n.modifier = "modifier", n.comment = "comment", n.string = "string", n.number = "number", n.regexp = "regexp", n.operator = "operator", n.decorator = "decorator", n.label = "label";
    })(Uu || (Uu = {}));
    (function (n) {
      n.declaration = "declaration", n.definition = "definition", n.readonly = "readonly", n.static = "static", n.deprecated = "deprecated", n.abstract = "abstract", n.async = "async", n.modification = "modification", n.documentation = "documentation", n.defaultLibrary = "defaultLibrary";
    })(Wu || (Wu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return P.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      n.is = e;
    })(zu || (zu = {}));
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
        return i != null && ze.is(i.range) && P.string(i.text);
      }
      n.is = t;
    })(Ku || (Ku = {}));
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
        return i != null && ze.is(i.range) && P.boolean(i.caseSensitiveLookup) && (P.string(i.variableName) || i.variableName === void 0);
      }
      n.is = t;
    })(Bu || (Bu = {}));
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
        return i != null && ze.is(i.range) && (P.string(i.expression) || i.expression === void 0);
      }
      n.is = t;
    })(Gu || (Gu = {}));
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
        return P.defined(i) && ze.is(r.stoppedLocation);
      }
      n.is = t;
    })(Vu || (Vu = {}));
    (function (n) {
      n.Type = 1, n.Parameter = 2;
      function e(t) {
        return t === 1 || t === 2;
      }
      n.is = e;
    })(So || (So = {}));
    (function (n) {
      function e(r) {
        return {
          value: r
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return P.objectLiteral(i) && (i.tooltip === void 0 || P.string(i.tooltip) || Or.is(i.tooltip)) && (i.location === void 0 || as.is(i.location)) && (i.command === void 0 || Br.is(i.command));
      }
      n.is = t;
    })(Do || (Do = {}));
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
        return P.objectLiteral(i) && Jt.is(i.position) && (P.string(i.label) || P.typedArray(i.label, Do.is)) && (i.kind === void 0 || So.is(i.kind)) && i.textEdits === void 0 || P.typedArray(i.textEdits, _n.is) && (i.tooltip === void 0 || P.string(i.tooltip) || Or.is(i.tooltip)) && (i.paddingLeft === void 0 || P.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || P.boolean(i.paddingRight));
      }
      n.is = t;
    })(Xu || (Xu = {}));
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
        return P.objectLiteral(i) && i.kind === "snippet" && P.string(i.value);
      }
      n.isSnippet = t;
    })(Po || (Po = {}));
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
    })(Ju || (Ju = {}));
    (function (n) {
      function e(t) {
        return {
          items: t
        };
      }
      n.create = e;
    })(Qu || (Qu = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(Yu || (Yu = {}));
    (function (n) {
      function e(t, r) {
        return {
          range: t,
          text: r
        };
      }
      n.create = e;
    })(Zu || (Zu = {}));
    (function (n) {
      function e(t, r) {
        return {
          triggerKind: t,
          selectedCompletionInfo: r
        };
      }
      n.create = e;
    })(el || (el = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return P.objectLiteral(r) && mo.is(r.uri) && P.string(r.name);
      }
      n.is = e;
    })(tl || (tl = {}));
    ZC = [`
`, `\r
`, "\r"];
    (function (n) {
      function e(s, o, a, c) {
        return new rl(s, o, a, c);
      }
      n.create = e;
      function t(s) {
        let o = s;
        return !!(P.defined(o) && P.string(o.uri) && (P.undefined(o.languageId) || P.string(o.languageId)) && P.uinteger(o.lineCount) && P.func(o.getText) && P.func(o.positionAt) && P.func(o.offsetAt));
      }
      n.is = t;
      function r(s, o) {
        let a = s.getText(),
          c = i(o, (d, h) => {
            let p = d.range.start.line - h.range.start.line;
            return p === 0 ? d.range.start.character - h.range.start.character : p;
          }),
          l = a.length;
        for (let d = c.length - 1; d >= 0; d--) {
          let h = c[d],
            p = s.offsetAt(h.range.start),
            m = s.offsetAt(h.range.end);
          if (m <= l) a = a.substring(0, p) + h.newText + a.substring(m, a.length);else throw new Error("Overlapping edit");
          l = p;
        }
        return a;
      }
      n.applyEdits = r;
      function i(s, o) {
        if (s.length <= 1) return s;
        let a = s.length / 2 | 0,
          c = s.slice(0, a),
          l = s.slice(a);
        i(c, o), i(l, o);
        let d = 0,
          h = 0,
          p = 0;
        for (; d < c.length && h < l.length;) o(c[d], l[h]) <= 0 ? s[p++] = c[d++] : s[p++] = l[h++];
        for (; d < c.length;) s[p++] = c[d++];
        for (; h < l.length;) s[p++] = l[h++];
        return s;
      }
    })(nl || (nl = {}));
    rl = class {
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
        if (i === 0) return Jt.create(0, e);
        for (; r < i;) {
          let o = Math.floor((r + i) / 2);
          t[o] > e ? i = o : r = o + 1;
        }
        let s = r - 1;
        return Jt.create(s, e - t[s]);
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
      function t(m) {
        return typeof m < "u";
      }
      n.defined = t;
      function r(m) {
        return typeof m > "u";
      }
      n.undefined = r;
      function i(m) {
        return m === !0 || m === !1;
      }
      n.boolean = i;
      function s(m) {
        return e.call(m) === "[object String]";
      }
      n.string = s;
      function o(m) {
        return e.call(m) === "[object Number]";
      }
      n.number = o;
      function a(m, g, y) {
        return e.call(m) === "[object Number]" && g <= m && m <= y;
      }
      n.numberRange = a;
      function c(m) {
        return e.call(m) === "[object Number]" && -2147483648 <= m && m <= 2147483647;
      }
      n.integer = c;
      function l(m) {
        return e.call(m) === "[object Number]" && 0 <= m && m <= 2147483647;
      }
      n.uinteger = l;
      function d(m) {
        return e.call(m) === "[object Function]";
      }
      n.func = d;
      function h(m) {
        return m !== null && typeof m == "object";
      }
      n.objectLiteral = h;
      function p(m, g) {
        return Array.isArray(m) && m.every(g);
      }
      n.typedArray = p;
    })(P || (P = {}));
  });