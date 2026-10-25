var Yc,
  po,
  Zc,
  ss,
  en,
  Be,
  os,
  eu,
  go,
  tu,
  nu,
  ru,
  iu,
  mo,
  su,
  ou,
  au,
  as,
  Br,
  vn,
  Tr,
  at,
  Xn,
  cs,
  bi,
  Ci,
  wi,
  _o,
  vi,
  cu,
  yo,
  uu,
  lu,
  du,
  us,
  fu,
  hu,
  vo,
  Or,
  pu,
  gu,
  mu,
  _u,
  yu,
  vu,
  bu,
  Cu,
  wu,
  ls,
  Du,
  Su,
  Pu,
  Ru,
  Tu,
  Ou,
  Eu,
  qu,
  xu,
  Mu,
  Iu,
  ds,
  Nu,
  bo,
  ju,
  Fu,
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
  Co,
  wo,
  Vu,
  Do,
  Gu,
  Xu,
  Ju,
  Qu,
  Yu,
  Zu,
  zC,
  el,
  tl,
  w,
  Po = tp(() => {
    "use strict";

    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(Yc || (Yc = {}));
    (function (n) {
      function e(t) {
        return typeof t == "string";
      }
      n.is = e;
    })(po || (po = {}));
    (function (n) {
      n.MIN_VALUE = -2147483648, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(Zc || (Zc = {}));
    (function (n) {
      n.MIN_VALUE = 0, n.MAX_VALUE = 2147483647;
      function e(t) {
        return typeof t == "number" && n.MIN_VALUE <= t && t <= n.MAX_VALUE;
      }
      n.is = e;
    })(ss || (ss = {}));
    (function (n) {
      function e(r, i) {
        return r === Number.MAX_VALUE && (r = ss.MAX_VALUE), i === Number.MAX_VALUE && (i = ss.MAX_VALUE), {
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
    })(Be || (Be = {}));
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
        return w.objectLiteral(i) && Be.is(i.range) && (w.string(i.uri) || w.undefined(i.uri));
      }
      n.is = t;
    })(os || (os = {}));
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
        return w.objectLiteral(i) && Be.is(i.targetRange) && w.string(i.targetUri) && Be.is(i.targetSelectionRange) && (Be.is(i.originSelectionRange) || w.undefined(i.originSelectionRange));
      }
      n.is = t;
    })(eu || (eu = {}));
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
    })(go || (go = {}));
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
        return w.objectLiteral(i) && Be.is(i.range) && go.is(i.color);
      }
      n.is = t;
    })(tu || (tu = {}));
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
        return w.objectLiteral(i) && w.string(i.label) && (w.undefined(i.textEdit) || vn.is(i)) && (w.undefined(i.additionalTextEdits) || w.typedArray(i.additionalTextEdits, vn.is));
      }
      n.is = t;
    })(nu || (nu = {}));
    (function (n) {
      n.Comment = "comment", n.Imports = "imports", n.Region = "region";
    })(ru || (ru = {}));
    (function (n) {
      function e(r, i, s, o, a, u) {
        let l = {
          startLine: r,
          endLine: i
        };
        return w.defined(s) && (l.startCharacter = s), w.defined(o) && (l.endCharacter = o), w.defined(a) && (l.kind = a), w.defined(u) && (l.collapsedText = u), l;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && w.uinteger(i.startLine) && w.uinteger(i.startLine) && (w.undefined(i.startCharacter) || w.uinteger(i.startCharacter)) && (w.undefined(i.endCharacter) || w.uinteger(i.endCharacter)) && (w.undefined(i.kind) || w.string(i.kind));
      }
      n.is = t;
    })(iu || (iu = {}));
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
        return w.defined(i) && os.is(i.location) && w.string(i.message);
      }
      n.is = t;
    })(mo || (mo = {}));
    (function (n) {
      n.Error = 1, n.Warning = 2, n.Information = 3, n.Hint = 4;
    })(su || (su = {}));
    (function (n) {
      n.Unnecessary = 1, n.Deprecated = 2;
    })(ou || (ou = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && w.string(r.href);
      }
      n.is = e;
    })(au || (au = {}));
    (function (n) {
      function e(s, o, a, u, l, f) {
        let h = {
          range: s,
          message: o
        };
        return w.defined(a) && (h.severity = a), w.defined(u) && (h.code = u), w.defined(l) && (h.source = l), w.defined(f) && (h.relatedInformation = f), h;
      }
      n.create = e;
      function t(s) {
        var o;
        let a = s;
        return w.defined(a) && Be.is(a.range) && (w.string(a.message) || Or.is(a.message)) && (w.number(a.severity) || w.undefined(a.severity)) && (w.integer(a.code) || w.string(a.code) || w.undefined(a.code)) && (w.undefined(a.codeDescription) || w.string((o = a.codeDescription) === null || o === void 0 ? void 0 : o.href)) && (w.string(a.source) || w.undefined(a.source)) && (w.undefined(a.relatedInformation) || w.typedArray(a.relatedInformation, mo.is));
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
    })(as || (as = {}));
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
        return w.objectLiteral(o) && w.string(o.newText) && Be.is(o.range);
      }
      n.is = i;
    })(vn || (vn = {}));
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
    })(at || (at = {}));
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
        return vn.is(o) && (Tr.is(o.annotationId) || at.is(o.annotationId));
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
        return w.defined(i) && us.is(i.textDocument) && Array.isArray(i.edits);
      }
      n.is = t;
    })(cs || (cs = {}));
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
        return i && i.kind === "create" && w.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || w.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || w.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || at.is(i.annotationId));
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
        return i && i.kind === "rename" && w.string(i.oldUri) && w.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || w.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || w.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || at.is(i.annotationId));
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
        return i && i.kind === "delete" && w.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || w.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || w.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || at.is(i.annotationId));
      }
      n.is = t;
    })(wi || (wi = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(i => w.string(i.kind) ? bi.is(i) || Ci.is(i) || wi.is(i) : cs.is(i)));
      }
      n.is = e;
    })(_o || (_o = {}));
    vi = class {
      constructor(e, t) {
        this.edits = e, this.changeAnnotations = t;
      }
      insert(e, t, r) {
        let i, s;
        if (r === void 0 ? i = vn.insert(e, t) : at.is(r) ? (s = r, i = Xn.insert(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Xn.insert(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      replace(e, t, r) {
        let i, s;
        if (r === void 0 ? i = vn.replace(e, t) : at.is(r) ? (s = r, i = Xn.replace(e, t, r)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(r), i = Xn.replace(e, t, s)), this.edits.push(i), s !== void 0) return s;
      }
      delete(e, t) {
        let r, i;
        if (t === void 0 ? r = vn.del(e) : at.is(t) ? (i = t, r = Xn.del(e, t)) : (this.assertChangeAnnotations(this.changeAnnotations), i = this.changeAnnotations.manage(t), r = Xn.del(e, i)), this.edits.push(r), i !== void 0) return i;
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
        return w.objectLiteral(r) && Be.is(r.range) && Do.isSnippet(r.snippet) && (r.annotationId === void 0 || Tr.is(r.annotationId) || at.is(r.annotationId));
      }
      n.is = e;
    })(cu || (cu = {}));
    yo = class {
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
        if (at.is(e) ? r = e : (r = this.nextId(), t = e), this._annotations[r] !== void 0) throw new Error(`Id ${r} is already in use.`);
        if (t === void 0) throw new Error(`No annotation provided for id ${r}`);
        return this._annotations[r] = t, this._size++, r;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, uu = class {
      constructor(e) {
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new yo(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(t => {
          if (cs.is(t)) {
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
        if (us.is(e)) {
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
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new yo(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || at.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = bi.create(e, r) : (o = at.is(i) ? i : this._changeAnnotations.manage(i), s = bi.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
      }
      renameFile(e, t, r, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let s;
        Tr.is(r) || at.is(r) ? s = r : i = r;
        let o, a;
        if (s === void 0 ? o = Ci.create(e, t, i) : (a = at.is(s) ? s : this._changeAnnotations.manage(s), o = Ci.create(e, t, i, a)), this._workspaceEdit.documentChanges.push(o), a !== void 0) return a;
      }
      deleteFile(e, t, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let i;
        Tr.is(t) || at.is(t) ? i = t : r = t;
        let s, o;
        if (i === void 0 ? s = wi.create(e, r) : (o = at.is(i) ? i : this._changeAnnotations.manage(i), s = wi.create(e, r, o)), this._workspaceEdit.documentChanges.push(s), o !== void 0) return o;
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
    })(lu || (lu = {}));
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
    })(du || (du = {}));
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
    })(us || (us = {}));
    (function (n) {
      n.ABAP = "abap", n.WindowsBat = "bat", n.BibTeX = "bibtex", n.Clojure = "clojure", n.Coffeescript = "coffeescript", n.C = "c", n.CPP = "cpp", n.CSharp = "csharp", n.CSS = "css", n.D = "d", n.Delphi = "pascal", n.Diff = "diff", n.Dart = "dart", n.Dockerfile = "dockerfile", n.Elixir = "elixir", n.Erlang = "erlang", n.FSharp = "fsharp", n.GitCommit = "git-commit", n.GitRebase = "git-rebase", n.Go = "go", n.Groovy = "groovy", n.Handlebars = "handlebars", n.Haskell = "haskell", n.HTML = "html", n.Ini = "ini", n.Java = "java", n.JavaScript = "javascript", n.JavaScriptReact = "javascriptreact", n.JSON = "json", n.LaTeX = "latex", n.Less = "less", n.Lua = "lua", n.Makefile = "makefile", n.Markdown = "markdown", n.ObjectiveC = "objective-c", n.ObjectiveCPP = "objective-cpp", n.Pascal = "pascal", n.Perl = "perl", n.Perl6 = "perl6", n.PHP = "php", n.Plaintext = "plaintext", n.Powershell = "powershell", n.Pug = "jade", n.Python = "python", n.R = "r", n.Razor = "razor", n.Ruby = "ruby", n.Rust = "rust", n.SCSS = "scss", n.SASS = "sass", n.Scala = "scala", n.ShaderLab = "shaderlab", n.ShellScript = "shellscript", n.SQL = "sql", n.Swift = "swift", n.TypeScript = "typescript", n.TypeScriptReact = "typescriptreact", n.TeX = "tex", n.VisualBasic = "vb", n.XML = "xml", n.XSL = "xsl", n.YAML = "yaml";
    })(fu || (fu = {}));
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
    })(hu || (hu = {}));
    (function (n) {
      n.PlainText = "plaintext", n.Markdown = "markdown";
      function e(t) {
        let r = t;
        return r === n.PlainText || r === n.Markdown;
      }
      n.is = e;
    })(vo || (vo = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(t) && vo.is(r.kind) && w.string(r.value);
      }
      n.is = e;
    })(Or || (Or = {}));
    (function (n) {
      n.Text = 1, n.Method = 2, n.Function = 3, n.Constructor = 4, n.Field = 5, n.Variable = 6, n.Class = 7, n.Interface = 8, n.Module = 9, n.Property = 10, n.Unit = 11, n.Value = 12, n.Enum = 13, n.Keyword = 14, n.Snippet = 15, n.Color = 16, n.File = 17, n.Reference = 18, n.Folder = 19, n.EnumMember = 20, n.Constant = 21, n.Struct = 22, n.Event = 23, n.Operator = 24, n.TypeParameter = 25;
    })(pu || (pu = {}));
    (function (n) {
      n.PlainText = 1, n.Snippet = 2;
    })(gu || (gu = {}));
    (function (n) {
      n.Deprecated = 1;
    })(mu || (mu = {}));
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
        return i && w.string(i.newText) && Be.is(i.insert) && Be.is(i.replace);
      }
      n.is = t;
    })(_u || (_u = {}));
    (function (n) {
      n.asIs = 1, n.adjustIndentation = 2;
    })(yu || (yu = {}));
    (function (n) {
      n.Replace = 1, n.Merge = 2;
    })(vu || (vu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return r && (w.string(r.detail) || r.detail === void 0) && (w.string(r.description) || r.description === void 0);
      }
      n.is = e;
    })(bu || (bu = {}));
    (function (n) {
      function e(t) {
        return {
          label: t
        };
      }
      n.create = e;
    })(Cu || (Cu = {}));
    (function (n) {
      function e(t, r) {
        return {
          items: t || [],
          isIncomplete: !!r
        };
      }
      n.create = e;
    })(wu || (wu = {}));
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
    })(ls || (ls = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return !!r && w.objectLiteral(r) && (Or.is(r.contents) || ls.is(r.contents) || w.typedArray(r.contents, ls.is)) && (t.range === void 0 || Be.is(t.range));
      }
      n.is = e;
    })(Du || (Du = {}));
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
    })(Su || (Su = {}));
    (function (n) {
      function e(t, r, ...i) {
        let s = {
          label: t
        };
        return w.defined(r) && (s.documentation = r), w.defined(i) ? s.parameters = i : s.parameters = [], s;
      }
      n.create = e;
    })(Pu || (Pu = {}));
    (function (n) {
      n.Text = 1, n.Read = 2, n.Write = 3;
    })(Ru || (Ru = {}));
    (function (n) {
      function e(t, r) {
        let i = {
          range: t
        };
        return w.number(r) && (i.kind = r), i;
      }
      n.create = e;
    })(Tu || (Tu = {}));
    (function (n) {
      n.File = 1, n.Module = 2, n.Namespace = 3, n.Package = 4, n.Class = 5, n.Method = 6, n.Property = 7, n.Field = 8, n.Constructor = 9, n.Enum = 10, n.Interface = 11, n.Function = 12, n.Variable = 13, n.Constant = 14, n.String = 15, n.Number = 16, n.Boolean = 17, n.Array = 18, n.Object = 19, n.Key = 20, n.Null = 21, n.EnumMember = 22, n.Struct = 23, n.Event = 24, n.Operator = 25, n.TypeParameter = 26;
    })(Ou || (Ou = {}));
    (function (n) {
      n.Deprecated = 1;
    })(Eu || (Eu = {}));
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
    })(qu || (qu = {}));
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
    })(xu || (xu = {}));
    (function (n) {
      function e(r, i, s, o, a, u) {
        let l = {
          name: r,
          detail: i,
          kind: s,
          range: o,
          selectionRange: a
        };
        return u !== void 0 && (l.children = u), l;
      }
      n.create = e;
      function t(r) {
        let i = r;
        return i && w.string(i.name) && w.number(i.kind) && Be.is(i.range) && Be.is(i.selectionRange) && (i.detail === void 0 || w.string(i.detail)) && (i.deprecated === void 0 || w.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      n.is = t;
    })(Mu || (Mu = {}));
    (function (n) {
      n.Empty = "", n.QuickFix = "quickfix", n.Refactor = "refactor", n.RefactorExtract = "refactor.extract", n.RefactorInline = "refactor.inline", n.RefactorMove = "refactor.move", n.RefactorRewrite = "refactor.rewrite", n.Source = "source", n.SourceOrganizeImports = "source.organizeImports", n.SourceFixAll = "source.fixAll", n.Notebook = "notebook";
    })(Iu || (Iu = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(ds || (ds = {}));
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
        return w.defined(i) && w.typedArray(i.diagnostics, as.is) && (i.only === void 0 || w.typedArray(i.only, w.string)) && (i.triggerKind === void 0 || i.triggerKind === ds.Invoked || i.triggerKind === ds.Automatic);
      }
      n.is = t;
    })(Nu || (Nu = {}));
    (function (n) {
      n.LLMGenerated = 1;
      function e(t) {
        return w.defined(t) && t === n.LLMGenerated;
      }
      n.is = e;
    })(bo || (bo = {}));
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
        return i && w.string(i.title) && (i.diagnostics === void 0 || w.typedArray(i.diagnostics, as.is)) && (i.kind === void 0 || w.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Br.is(i.command)) && (i.isPreferred === void 0 || w.boolean(i.isPreferred)) && (i.edit === void 0 || _o.is(i.edit)) && (i.tags === void 0 || w.typedArray(i.tags, bo.is));
      }
      n.is = t;
    })(ju || (ju = {}));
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
        return w.defined(i) && Be.is(i.range) && (w.undefined(i.command) || Br.is(i.command));
      }
      n.is = t;
    })(Fu || (Fu = {}));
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
    })(Lu || (Lu = {}));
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
        return w.defined(i) && Be.is(i.range) && (w.undefined(i.target) || w.string(i.target));
      }
      n.is = t;
    })(Au || (Au = {}));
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
        return w.objectLiteral(i) && Be.is(i.range) && (i.parent === void 0 || n.is(i.parent));
      }
      n.is = t;
    })(ku || (ku = {}));
    (function (n) {
      n.namespace = "namespace", n.type = "type", n.class = "class", n.enum = "enum", n.interface = "interface", n.struct = "struct", n.typeParameter = "typeParameter", n.parameter = "parameter", n.variable = "variable", n.property = "property", n.enumMember = "enumMember", n.event = "event", n.function = "function", n.method = "method", n.macro = "macro", n.keyword = "keyword", n.modifier = "modifier", n.comment = "comment", n.string = "string", n.number = "number", n.regexp = "regexp", n.operator = "operator", n.decorator = "decorator", n.label = "label";
    })($u || ($u = {}));
    (function (n) {
      n.declaration = "declaration", n.definition = "definition", n.readonly = "readonly", n.static = "static", n.deprecated = "deprecated", n.abstract = "abstract", n.async = "async", n.modification = "modification", n.documentation = "documentation", n.defaultLibrary = "defaultLibrary";
    })(Hu || (Hu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      n.is = e;
    })(Uu || (Uu = {}));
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
        return i != null && Be.is(i.range) && w.string(i.text);
      }
      n.is = t;
    })(Wu || (Wu = {}));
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
        return i != null && Be.is(i.range) && w.boolean(i.caseSensitiveLookup) && (w.string(i.variableName) || i.variableName === void 0);
      }
      n.is = t;
    })(zu || (zu = {}));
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
        return i != null && Be.is(i.range) && (w.string(i.expression) || i.expression === void 0);
      }
      n.is = t;
    })(Ku || (Ku = {}));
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
        return w.defined(i) && Be.is(r.stoppedLocation);
      }
      n.is = t;
    })(Bu || (Bu = {}));
    (function (n) {
      n.Type = 1, n.Parameter = 2;
      function e(t) {
        return t === 1 || t === 2;
      }
      n.is = e;
    })(Co || (Co = {}));
    (function (n) {
      function e(r) {
        return {
          value: r
        };
      }
      n.create = e;
      function t(r) {
        let i = r;
        return w.objectLiteral(i) && (i.tooltip === void 0 || w.string(i.tooltip) || Or.is(i.tooltip)) && (i.location === void 0 || os.is(i.location)) && (i.command === void 0 || Br.is(i.command));
      }
      n.is = t;
    })(wo || (wo = {}));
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
        return w.objectLiteral(i) && en.is(i.position) && (w.string(i.label) || w.typedArray(i.label, wo.is)) && (i.kind === void 0 || Co.is(i.kind)) && i.textEdits === void 0 || w.typedArray(i.textEdits, vn.is) && (i.tooltip === void 0 || w.string(i.tooltip) || Or.is(i.tooltip)) && (i.paddingLeft === void 0 || w.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || w.boolean(i.paddingRight));
      }
      n.is = t;
    })(Vu || (Vu = {}));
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
    })(Do || (Do = {}));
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
    })(Gu || (Gu = {}));
    (function (n) {
      function e(t) {
        return {
          items: t
        };
      }
      n.create = e;
    })(Xu || (Xu = {}));
    (function (n) {
      n.Invoked = 1, n.Automatic = 2;
    })(Ju || (Ju = {}));
    (function (n) {
      function e(t, r) {
        return {
          range: t,
          text: r
        };
      }
      n.create = e;
    })(Qu || (Qu = {}));
    (function (n) {
      function e(t, r) {
        return {
          triggerKind: t,
          selectedCompletionInfo: r
        };
      }
      n.create = e;
    })(Yu || (Yu = {}));
    (function (n) {
      function e(t) {
        let r = t;
        return w.objectLiteral(r) && po.is(r.uri) && w.string(r.name);
      }
      n.is = e;
    })(Zu || (Zu = {}));
    zC = [`
`, `\r
`, "\r"];
    (function (n) {
      function e(s, o, a, u) {
        return new tl(s, o, a, u);
      }
      n.create = e;
      function t(s) {
        let o = s;
        return !!(w.defined(o) && w.string(o.uri) && (w.undefined(o.languageId) || w.string(o.languageId)) && w.uinteger(o.lineCount) && w.func(o.getText) && w.func(o.positionAt) && w.func(o.offsetAt));
      }
      n.is = t;
      function r(s, o) {
        let a = s.getText(),
          u = i(o, (f, h) => {
            let p = f.range.start.line - h.range.start.line;
            return p === 0 ? f.range.start.character - h.range.start.character : p;
          }),
          l = a.length;
        for (let f = u.length - 1; f >= 0; f--) {
          let h = u[f],
            p = s.offsetAt(h.range.start),
            g = s.offsetAt(h.range.end);
          if (g <= l) a = a.substring(0, p) + h.newText + a.substring(g, a.length);else throw new Error("Overlapping edit");
          l = p;
        }
        return a;
      }
      n.applyEdits = r;
      function i(s, o) {
        if (s.length <= 1) return s;
        let a = s.length / 2 | 0,
          u = s.slice(0, a),
          l = s.slice(a);
        i(u, o), i(l, o);
        let f = 0,
          h = 0,
          p = 0;
        for (; f < u.length && h < l.length;) o(u[f], l[h]) <= 0 ? s[p++] = u[f++] : s[p++] = l[h++];
        for (; f < u.length;) s[p++] = u[f++];
        for (; h < l.length;) s[p++] = l[h++];
        return s;
      }
    })(el || (el = {}));
    tl = class {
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
      function a(g, _, y) {
        return e.call(g) === "[object Number]" && _ <= g && g <= y;
      }
      n.numberRange = a;
      function u(g) {
        return e.call(g) === "[object Number]" && -2147483648 <= g && g <= 2147483647;
      }
      n.integer = u;
      function l(g) {
        return e.call(g) === "[object Number]" && 0 <= g && g <= 2147483647;
      }
      n.uinteger = l;
      function f(g) {
        return e.call(g) === "[object Function]";
      }
      n.func = f;
      function h(g) {
        return g !== null && typeof g == "object";
      }
      n.objectLiteral = h;
      function p(g, _) {
        return Array.isArray(g) && g.every(_);
      }
      n.typedArray = p;
    })(w || (w = {}));
  });