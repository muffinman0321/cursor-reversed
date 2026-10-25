var ls,
  Aa,
  Zc,
  cs,
  be,
  te,
  _n,
  Qc,
  Qi,
  hs,
  ds,
  $n,
  us,
  xa,
  Si,
  eh,
  th,
  yi,
  $t,
  Z,
  jn,
  Ye,
  wn,
  Vn,
  er,
  tr,
  nr,
  ir,
  Zi,
  nh,
  ka,
  ih,
  rh,
  rr,
  ps,
  sh,
  ah,
  Ie,
  sn,
  ee,
  ye,
  Pt,
  Ea,
  Ma,
  oh,
  lh,
  ms,
  fs,
  Fi,
  gs,
  ch,
  hh,
  Et,
  bs,
  dt,
  dh,
  Ci,
  uh,
  Ai,
  sr,
  ws,
  Ta,
  Da,
  ar,
  ph,
  Ra,
  _s,
  Vt,
  mh,
  fh,
  gh,
  bh,
  wh,
  _h,
  vh,
  Ia,
  Pa,
  Sh,
  Oa,
  yh,
  Fh,
  Ch,
  Ah,
  xh,
  kh,
  N2,
  Eh,
  Mh,
  D,
  or = J(() => {
    "use strict";

    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(ls || (ls = {}));
    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(Aa || (Aa = {}));
    (function (t) {
      t.MIN_VALUE = -2147483648, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(Zc || (Zc = {}));
    (function (t) {
      t.MIN_VALUE = 0, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(cs || (cs = {}));
    (function (t) {
      function e(i, r) {
        return i === Number.MAX_VALUE && (i = cs.MAX_VALUE), r === Number.MAX_VALUE && (r = cs.MAX_VALUE), {
          line: i,
          character: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && D.uinteger(r.line) && D.uinteger(r.character);
      }
      t.is = n;
    })(be || (be = {}));
    (function (t) {
      function e(i, r, s, a) {
        if (D.uinteger(i) && D.uinteger(r) && D.uinteger(s) && D.uinteger(a)) return {
          start: be.create(i, r),
          end: be.create(s, a)
        };
        if (be.is(i) && be.is(r)) return {
          start: i,
          end: r
        };
        throw new Error(`Range#create called with invalid arguments[${i}, ${r}, ${s}, ${a}]`);
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && be.is(r.start) && be.is(r.end);
      }
      t.is = n;
    })(te || (te = {}));
    (function (t) {
      function e(i, r) {
        return {
          uri: i,
          range: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && te.is(r.range) && (D.string(r.uri) || D.undefined(r.uri));
      }
      t.is = n;
    })(_n || (_n = {}));
    (function (t) {
      function e(i, r, s, a) {
        return {
          targetUri: i,
          targetRange: r,
          targetSelectionRange: s,
          originSelectionRange: a
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && te.is(r.targetRange) && D.string(r.targetUri) && te.is(r.targetSelectionRange) && (te.is(r.originSelectionRange) || D.undefined(r.originSelectionRange));
      }
      t.is = n;
    })(Qc || (Qc = {}));
    (function (t) {
      function e(i, r, s, a) {
        return {
          red: i,
          green: r,
          blue: s,
          alpha: a
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && D.numberRange(r.red, 0, 1) && D.numberRange(r.green, 0, 1) && D.numberRange(r.blue, 0, 1) && D.numberRange(r.alpha, 0, 1);
      }
      t.is = n;
    })(Qi || (Qi = {}));
    (function (t) {
      function e(i, r) {
        return {
          range: i,
          color: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && te.is(r.range) && Qi.is(r.color);
      }
      t.is = n;
    })(hs || (hs = {}));
    (function (t) {
      function e(i, r, s) {
        return {
          label: i,
          textEdit: r,
          additionalTextEdits: s
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && D.string(r.label) && (D.undefined(r.textEdit) || Z.is(r)) && (D.undefined(r.additionalTextEdits) || D.typedArray(r.additionalTextEdits, Z.is));
      }
      t.is = n;
    })(ds || (ds = {}));
    (function (t) {
      t.Comment = "comment", t.Imports = "imports", t.Region = "region";
    })($n || ($n = {}));
    (function (t) {
      function e(i, r, s, a, l, o) {
        let c = {
          startLine: i,
          endLine: r
        };
        return D.defined(s) && (c.startCharacter = s), D.defined(a) && (c.endCharacter = a), D.defined(l) && (c.kind = l), D.defined(o) && (c.collapsedText = o), c;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && D.uinteger(r.startLine) && D.uinteger(r.startLine) && (D.undefined(r.startCharacter) || D.uinteger(r.startCharacter)) && (D.undefined(r.endCharacter) || D.uinteger(r.endCharacter)) && (D.undefined(r.kind) || D.string(r.kind));
      }
      t.is = n;
    })(us || (us = {}));
    (function (t) {
      function e(i, r) {
        return {
          location: i,
          message: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && _n.is(r.location) && D.string(r.message);
      }
      t.is = n;
    })(xa || (xa = {}));
    (function (t) {
      t.Error = 1, t.Warning = 2, t.Information = 3, t.Hint = 4;
    })(Si || (Si = {}));
    (function (t) {
      t.Unnecessary = 1, t.Deprecated = 2;
    })(eh || (eh = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return D.objectLiteral(i) && D.string(i.href);
      }
      t.is = e;
    })(th || (th = {}));
    (function (t) {
      function e(s, a, l, o, c, h) {
        let d = {
          range: s,
          message: a
        };
        return D.defined(l) && (d.severity = l), D.defined(o) && (d.code = o), D.defined(c) && (d.source = c), D.defined(h) && (d.relatedInformation = h), d;
      }
      t.create = e;
      function n(s) {
        var a;
        let l = s;
        return D.defined(l) && te.is(l.range) && (D.string(l.message) || sn.is(l.message)) && (D.number(l.severity) || D.undefined(l.severity)) && (D.integer(l.code) || D.string(l.code) || D.undefined(l.code)) && (D.undefined(l.codeDescription) || D.string((a = l.codeDescription) === null || a === void 0 ? void 0 : a.href)) && (D.string(l.source) || D.undefined(l.source)) && (D.undefined(l.relatedInformation) || D.typedArray(l.relatedInformation, xa.is));
      }
      t.is = n;
      function i(s) {
        return D.string(s.message);
      }
      t.is3_17 = i;
      function r(s) {
        if (D.string(s.message)) return s.message;
        if (sn.is(s.message)) return s.message.value;
        throw new Error(`Unknown message type ${typeof s.message}`);
      }
      t.getMessageString = r;
    })(yi || (yi = {}));
    (function (t) {
      function e(i, r, ...s) {
        let a = {
          title: i,
          command: r
        };
        return D.defined(s) && s.length > 0 && (a.arguments = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.string(r.title) && (r.tooltip === void 0 || D.string(r.tooltip)) && D.string(r.command);
      }
      t.is = n;
    })($t || ($t = {}));
    (function (t) {
      function e(s, a) {
        return {
          range: s,
          newText: a
        };
      }
      t.replace = e;
      function n(s, a) {
        return {
          range: {
            start: s,
            end: s
          },
          newText: a
        };
      }
      t.insert = n;
      function i(s) {
        return {
          range: s,
          newText: ""
        };
      }
      t.del = i;
      function r(s) {
        let a = s;
        return D.objectLiteral(a) && D.string(a.newText) && te.is(a.range);
      }
      t.is = r;
    })(Z || (Z = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
          label: i
        };
        return r !== void 0 && (a.needsConfirmation = r), s !== void 0 && (a.description = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && D.string(r.label) && (D.boolean(r.needsConfirmation) || r.needsConfirmation === void 0) && (D.string(r.description) || r.description === void 0);
      }
      t.is = n;
    })(jn || (jn = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return D.string(i);
      }
      t.is = e;
    })(Ye || (Ye = {}));
    (function (t) {
      function e(s, a, l) {
        return {
          range: s,
          newText: a,
          annotationId: l
        };
      }
      t.replace = e;
      function n(s, a, l) {
        return {
          range: {
            start: s,
            end: s
          },
          newText: a,
          annotationId: l
        };
      }
      t.insert = n;
      function i(s, a) {
        return {
          range: s,
          newText: "",
          annotationId: a
        };
      }
      t.del = i;
      function r(s) {
        let a = s;
        return Z.is(a) && (jn.is(a.annotationId) || Ye.is(a.annotationId));
      }
      t.is = r;
    })(wn || (wn = {}));
    (function (t) {
      function e(i, r) {
        return {
          textDocument: i,
          edits: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && ps.is(r.textDocument) && Array.isArray(r.edits);
      }
      t.is = n;
    })(Vn || (Vn = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
          kind: "create",
          uri: i
        };
        return r !== void 0 && (r.overwrite !== void 0 || r.ignoreIfExists !== void 0) && (a.options = r), s !== void 0 && (a.annotationId = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && r.kind === "create" && D.string(r.uri) && (r.options === void 0 || (r.options.overwrite === void 0 || D.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || D.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Ye.is(r.annotationId));
      }
      t.is = n;
    })(er || (er = {}));
    (function (t) {
      function e(i, r, s, a) {
        let l = {
          kind: "rename",
          oldUri: i,
          newUri: r
        };
        return s !== void 0 && (s.overwrite !== void 0 || s.ignoreIfExists !== void 0) && (l.options = s), a !== void 0 && (l.annotationId = a), l;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && r.kind === "rename" && D.string(r.oldUri) && D.string(r.newUri) && (r.options === void 0 || (r.options.overwrite === void 0 || D.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || D.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Ye.is(r.annotationId));
      }
      t.is = n;
    })(tr || (tr = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
          kind: "delete",
          uri: i
        };
        return r !== void 0 && (r.recursive !== void 0 || r.ignoreIfNotExists !== void 0) && (a.options = r), s !== void 0 && (a.annotationId = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && r.kind === "delete" && D.string(r.uri) && (r.options === void 0 || (r.options.recursive === void 0 || D.boolean(r.options.recursive)) && (r.options.ignoreIfNotExists === void 0 || D.boolean(r.options.ignoreIfNotExists))) && (r.annotationId === void 0 || Ye.is(r.annotationId));
      }
      t.is = n;
    })(nr || (nr = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return i && (i.changes !== void 0 || i.documentChanges !== void 0) && (i.documentChanges === void 0 || i.documentChanges.every(r => D.string(r.kind) ? er.is(r) || tr.is(r) || nr.is(r) : Vn.is(r)));
      }
      t.is = e;
    })(ir || (ir = {}));
    Zi = class {
      constructor(e, n) {
        this.edits = e, this.changeAnnotations = n;
      }
      insert(e, n, i) {
        let r, s;
        if (i === void 0 ? r = Z.insert(e, n) : Ye.is(i) ? (s = i, r = wn.insert(e, n, i)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(i), r = wn.insert(e, n, s)), this.edits.push(r), s !== void 0) return s;
      }
      replace(e, n, i) {
        let r, s;
        if (i === void 0 ? r = Z.replace(e, n) : Ye.is(i) ? (s = i, r = wn.replace(e, n, i)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(i), r = wn.replace(e, n, s)), this.edits.push(r), s !== void 0) return s;
      }
      delete(e, n) {
        let i, r;
        if (n === void 0 ? i = Z.del(e) : Ye.is(n) ? (r = n, i = wn.del(e, n)) : (this.assertChangeAnnotations(this.changeAnnotations), r = this.changeAnnotations.manage(n), i = wn.del(e, r)), this.edits.push(i), r !== void 0) return r;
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
    (function (t) {
      function e(n) {
        let i = n;
        return D.objectLiteral(i) && te.is(i.range) && Oa.isSnippet(i.snippet) && (i.annotationId === void 0 || jn.is(i.annotationId) || Ye.is(i.annotationId));
      }
      t.is = e;
    })(nh || (nh = {}));
    ka = class {
      constructor(e) {
        this._annotations = e === void 0 ? Object.create(null) : e, this._counter = 0, this._size = 0;
      }
      all() {
        return this._annotations;
      }
      get size() {
        return this._size;
      }
      manage(e, n) {
        let i;
        if (Ye.is(e) ? i = e : (i = this.nextId(), n = e), this._annotations[i] !== void 0) throw new Error(`Id ${i} is already in use.`);
        if (n === void 0) throw new Error(`No annotation provided for id ${i}`);
        return this._annotations[i] = n, this._size++, i;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, ih = class {
      constructor(e) {
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new ka(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(n => {
          if (Vn.is(n)) {
            let i = new Zi(n.edits, this._changeAnnotations);
            this._textEditChanges[n.textDocument.uri] = i;
          }
        })) : e.changes && Object.keys(e.changes).forEach(n => {
          let i = new Zi(e.changes[n]);
          this._textEditChanges[n] = i;
        })) : this._workspaceEdit = {};
      }
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(e) {
        if (ps.is(e)) {
          if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
          let n = {
              uri: e.uri,
              version: e.version
            },
            i = this._textEditChanges[n.uri];
          if (!i) {
            let r = [],
              s = {
                textDocument: n,
                edits: r
              };
            this._workspaceEdit.documentChanges.push(s), i = new Zi(r, this._changeAnnotations), this._textEditChanges[n.uri] = i;
          }
          return i;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          let n = this._textEditChanges[e];
          if (!n) {
            let i = [];
            this._workspaceEdit.changes[e] = i, n = new Zi(i), this._textEditChanges[e] = n;
          }
          return n;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new ka(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(e, n, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let r;
        jn.is(n) || Ye.is(n) ? r = n : i = n;
        let s, a;
        if (r === void 0 ? s = er.create(e, i) : (a = Ye.is(r) ? r : this._changeAnnotations.manage(r), s = er.create(e, i, a)), this._workspaceEdit.documentChanges.push(s), a !== void 0) return a;
      }
      renameFile(e, n, i, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let s;
        jn.is(i) || Ye.is(i) ? s = i : r = i;
        let a, l;
        if (s === void 0 ? a = tr.create(e, n, r) : (l = Ye.is(s) ? s : this._changeAnnotations.manage(s), a = tr.create(e, n, r, l)), this._workspaceEdit.documentChanges.push(a), l !== void 0) return l;
      }
      deleteFile(e, n, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let r;
        jn.is(n) || Ye.is(n) ? r = n : i = n;
        let s, a;
        if (r === void 0 ? s = nr.create(e, i) : (a = Ye.is(r) ? r : this._changeAnnotations.manage(r), s = nr.create(e, i, a)), this._workspaceEdit.documentChanges.push(s), a !== void 0) return a;
      }
    };
    (function (t) {
      function e(i) {
        return {
          uri: i
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.string(r.uri);
      }
      t.is = n;
    })(rh || (rh = {}));
    (function (t) {
      function e(i, r) {
        return {
          uri: i,
          version: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.string(r.uri) && D.integer(r.version);
      }
      t.is = n;
    })(rr || (rr = {}));
    (function (t) {
      function e(i, r) {
        return {
          uri: i,
          version: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.string(r.uri) && (r.version === null || D.integer(r.version));
      }
      t.is = n;
    })(ps || (ps = {}));
    (function (t) {
      t.ABAP = "abap", t.WindowsBat = "bat", t.BibTeX = "bibtex", t.Clojure = "clojure", t.Coffeescript = "coffeescript", t.C = "c", t.CPP = "cpp", t.CSharp = "csharp", t.CSS = "css", t.D = "d", t.Delphi = "pascal", t.Diff = "diff", t.Dart = "dart", t.Dockerfile = "dockerfile", t.Elixir = "elixir", t.Erlang = "erlang", t.FSharp = "fsharp", t.GitCommit = "git-commit", t.GitRebase = "git-rebase", t.Go = "go", t.Groovy = "groovy", t.Handlebars = "handlebars", t.Haskell = "haskell", t.HTML = "html", t.Ini = "ini", t.Java = "java", t.JavaScript = "javascript", t.JavaScriptReact = "javascriptreact", t.JSON = "json", t.LaTeX = "latex", t.Less = "less", t.Lua = "lua", t.Makefile = "makefile", t.Markdown = "markdown", t.ObjectiveC = "objective-c", t.ObjectiveCPP = "objective-cpp", t.Pascal = "pascal", t.Perl = "perl", t.Perl6 = "perl6", t.PHP = "php", t.Plaintext = "plaintext", t.Powershell = "powershell", t.Pug = "jade", t.Python = "python", t.R = "r", t.Razor = "razor", t.Ruby = "ruby", t.Rust = "rust", t.SCSS = "scss", t.SASS = "sass", t.Scala = "scala", t.ShaderLab = "shaderlab", t.ShellScript = "shellscript", t.SQL = "sql", t.Swift = "swift", t.TypeScript = "typescript", t.TypeScriptReact = "typescriptreact", t.TeX = "tex", t.VisualBasic = "vb", t.XML = "xml", t.XSL = "xsl", t.YAML = "yaml";
    })(sh || (sh = {}));
    (function (t) {
      function e(i, r, s, a) {
        return {
          uri: i,
          languageId: r,
          version: s,
          text: a
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.string(r.uri) && D.string(r.languageId) && D.integer(r.version) && D.string(r.text);
      }
      t.is = n;
    })(ah || (ah = {}));
    (function (t) {
      t.PlainText = "plaintext", t.Markdown = "markdown";
      function e(n) {
        let i = n;
        return i === t.PlainText || i === t.Markdown;
      }
      t.is = e;
    })(Ie || (Ie = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return D.objectLiteral(n) && Ie.is(i.kind) && D.string(i.value);
      }
      t.is = e;
    })(sn || (sn = {}));
    (function (t) {
      t.Text = 1, t.Method = 2, t.Function = 3, t.Constructor = 4, t.Field = 5, t.Variable = 6, t.Class = 7, t.Interface = 8, t.Module = 9, t.Property = 10, t.Unit = 11, t.Value = 12, t.Enum = 13, t.Keyword = 14, t.Snippet = 15, t.Color = 16, t.File = 17, t.Reference = 18, t.Folder = 19, t.EnumMember = 20, t.Constant = 21, t.Struct = 22, t.Event = 23, t.Operator = 24, t.TypeParameter = 25;
    })(ee || (ee = {}));
    (function (t) {
      t.PlainText = 1, t.Snippet = 2;
    })(ye || (ye = {}));
    (function (t) {
      t.Deprecated = 1;
    })(Pt || (Pt = {}));
    (function (t) {
      function e(i, r, s) {
        return {
          newText: i,
          insert: r,
          replace: s
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && D.string(r.newText) && te.is(r.insert) && te.is(r.replace);
      }
      t.is = n;
    })(Ea || (Ea = {}));
    (function (t) {
      t.asIs = 1, t.adjustIndentation = 2;
    })(Ma || (Ma = {}));
    (function (t) {
      t.Replace = 1, t.Merge = 2;
    })(oh || (oh = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return i && (D.string(i.detail) || i.detail === void 0) && (D.string(i.description) || i.description === void 0);
      }
      t.is = e;
    })(lh || (lh = {}));
    (function (t) {
      function e(n) {
        return {
          label: n
        };
      }
      t.create = e;
    })(ms || (ms = {}));
    (function (t) {
      function e(n, i) {
        return {
          items: n || [],
          isIncomplete: !!i
        };
      }
      t.create = e;
    })(fs || (fs = {}));
    (function (t) {
      function e(i) {
        return i.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      t.fromPlainText = e;
      function n(i) {
        let r = i;
        return D.string(r) || D.objectLiteral(r) && D.string(r.language) && D.string(r.value);
      }
      t.is = n;
    })(Fi || (Fi = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return !!i && D.objectLiteral(i) && (sn.is(i.contents) || Fi.is(i.contents) || D.typedArray(i.contents, Fi.is)) && (n.range === void 0 || te.is(n.range));
      }
      t.is = e;
    })(gs || (gs = {}));
    (function (t) {
      function e(n, i) {
        return i ? {
          label: n,
          documentation: i
        } : {
          label: n
        };
      }
      t.create = e;
    })(ch || (ch = {}));
    (function (t) {
      function e(n, i, ...r) {
        let s = {
          label: n
        };
        return D.defined(i) && (s.documentation = i), D.defined(r) ? s.parameters = r : s.parameters = [], s;
      }
      t.create = e;
    })(hh || (hh = {}));
    (function (t) {
      t.Text = 1, t.Read = 2, t.Write = 3;
    })(Et || (Et = {}));
    (function (t) {
      function e(n, i) {
        let r = {
          range: n
        };
        return D.number(i) && (r.kind = i), r;
      }
      t.create = e;
    })(bs || (bs = {}));
    (function (t) {
      t.File = 1, t.Module = 2, t.Namespace = 3, t.Package = 4, t.Class = 5, t.Method = 6, t.Property = 7, t.Field = 8, t.Constructor = 9, t.Enum = 10, t.Interface = 11, t.Function = 12, t.Variable = 13, t.Constant = 14, t.String = 15, t.Number = 16, t.Boolean = 17, t.Array = 18, t.Object = 19, t.Key = 20, t.Null = 21, t.EnumMember = 22, t.Struct = 23, t.Event = 24, t.Operator = 25, t.TypeParameter = 26;
    })(dt || (dt = {}));
    (function (t) {
      t.Deprecated = 1;
    })(dh || (dh = {}));
    (function (t) {
      function e(n, i, r, s, a) {
        let l = {
          name: n,
          kind: i,
          location: {
            uri: s,
            range: r
          }
        };
        return a && (l.containerName = a), l;
      }
      t.create = e;
    })(Ci || (Ci = {}));
    (function (t) {
      function e(n, i, r, s) {
        return s !== void 0 ? {
          name: n,
          kind: i,
          location: {
            uri: r,
            range: s
          }
        } : {
          name: n,
          kind: i,
          location: {
            uri: r
          }
        };
      }
      t.create = e;
    })(uh || (uh = {}));
    (function (t) {
      function e(i, r, s, a, l, o) {
        let c = {
          name: i,
          detail: r,
          kind: s,
          range: a,
          selectionRange: l
        };
        return o !== void 0 && (c.children = o), c;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && D.string(r.name) && D.number(r.kind) && te.is(r.range) && te.is(r.selectionRange) && (r.detail === void 0 || D.string(r.detail)) && (r.deprecated === void 0 || D.boolean(r.deprecated)) && (r.children === void 0 || Array.isArray(r.children)) && (r.tags === void 0 || Array.isArray(r.tags));
      }
      t.is = n;
    })(Ai || (Ai = {}));
    (function (t) {
      t.Empty = "", t.QuickFix = "quickfix", t.Refactor = "refactor", t.RefactorExtract = "refactor.extract", t.RefactorInline = "refactor.inline", t.RefactorMove = "refactor.move", t.RefactorRewrite = "refactor.rewrite", t.Source = "source", t.SourceOrganizeImports = "source.organizeImports", t.SourceFixAll = "source.fixAll", t.Notebook = "notebook";
    })(sr || (sr = {}));
    (function (t) {
      t.Invoked = 1, t.Automatic = 2;
    })(ws || (ws = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
          diagnostics: i
        };
        return r != null && (a.only = r), s != null && (a.triggerKind = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.typedArray(r.diagnostics, yi.is) && (r.only === void 0 || D.typedArray(r.only, D.string)) && (r.triggerKind === void 0 || r.triggerKind === ws.Invoked || r.triggerKind === ws.Automatic);
      }
      t.is = n;
    })(Ta || (Ta = {}));
    (function (t) {
      t.LLMGenerated = 1;
      function e(n) {
        return D.defined(n) && n === t.LLMGenerated;
      }
      t.is = e;
    })(Da || (Da = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
            title: i
          },
          l = !0;
        return typeof r == "string" ? (l = !1, a.kind = r) : $t.is(r) ? a.command = r : a.edit = r, l && s !== void 0 && (a.kind = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && D.string(r.title) && (r.diagnostics === void 0 || D.typedArray(r.diagnostics, yi.is)) && (r.kind === void 0 || D.string(r.kind)) && (r.edit !== void 0 || r.command !== void 0) && (r.command === void 0 || $t.is(r.command)) && (r.isPreferred === void 0 || D.boolean(r.isPreferred)) && (r.edit === void 0 || ir.is(r.edit)) && (r.tags === void 0 || D.typedArray(r.tags, Da.is));
      }
      t.is = n;
    })(ar || (ar = {}));
    (function (t) {
      function e(i, r) {
        let s = {
          range: i
        };
        return D.defined(r) && (s.data = r), s;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && te.is(r.range) && (D.undefined(r.command) || $t.is(r.command));
      }
      t.is = n;
    })(ph || (ph = {}));
    (function (t) {
      function e(i, r) {
        return {
          tabSize: i,
          insertSpaces: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && D.uinteger(r.tabSize) && D.boolean(r.insertSpaces);
      }
      t.is = n;
    })(Ra || (Ra = {}));
    (function (t) {
      function e(i, r, s) {
        return {
          range: i,
          target: r,
          data: s
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && te.is(r.range) && (D.undefined(r.target) || D.string(r.target));
      }
      t.is = n;
    })(_s || (_s = {}));
    (function (t) {
      function e(i, r) {
        return {
          range: i,
          parent: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && te.is(r.range) && (r.parent === void 0 || t.is(r.parent));
      }
      t.is = n;
    })(Vt || (Vt = {}));
    (function (t) {
      t.namespace = "namespace", t.type = "type", t.class = "class", t.enum = "enum", t.interface = "interface", t.struct = "struct", t.typeParameter = "typeParameter", t.parameter = "parameter", t.variable = "variable", t.property = "property", t.enumMember = "enumMember", t.event = "event", t.function = "function", t.method = "method", t.macro = "macro", t.keyword = "keyword", t.modifier = "modifier", t.comment = "comment", t.string = "string", t.number = "number", t.regexp = "regexp", t.operator = "operator", t.decorator = "decorator", t.label = "label";
    })(mh || (mh = {}));
    (function (t) {
      t.declaration = "declaration", t.definition = "definition", t.readonly = "readonly", t.static = "static", t.deprecated = "deprecated", t.abstract = "abstract", t.async = "async", t.modification = "modification", t.documentation = "documentation", t.defaultLibrary = "defaultLibrary";
    })(fh || (fh = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return D.objectLiteral(i) && (i.resultId === void 0 || typeof i.resultId == "string") && Array.isArray(i.data) && (i.data.length === 0 || typeof i.data[0] == "number");
      }
      t.is = e;
    })(gh || (gh = {}));
    (function (t) {
      function e(i, r) {
        return {
          range: i,
          text: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r != null && te.is(r.range) && D.string(r.text);
      }
      t.is = n;
    })(bh || (bh = {}));
    (function (t) {
      function e(i, r, s) {
        return {
          range: i,
          variableName: r,
          caseSensitiveLookup: s
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r != null && te.is(r.range) && D.boolean(r.caseSensitiveLookup) && (D.string(r.variableName) || r.variableName === void 0);
      }
      t.is = n;
    })(wh || (wh = {}));
    (function (t) {
      function e(i, r) {
        return {
          range: i,
          expression: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r != null && te.is(r.range) && (D.string(r.expression) || r.expression === void 0);
      }
      t.is = n;
    })(_h || (_h = {}));
    (function (t) {
      function e(i, r) {
        return {
          frameId: i,
          stoppedLocation: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.defined(r) && te.is(i.stoppedLocation);
      }
      t.is = n;
    })(vh || (vh = {}));
    (function (t) {
      t.Type = 1, t.Parameter = 2;
      function e(n) {
        return n === 1 || n === 2;
      }
      t.is = e;
    })(Ia || (Ia = {}));
    (function (t) {
      function e(i) {
        return {
          value: i
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && (r.tooltip === void 0 || D.string(r.tooltip) || sn.is(r.tooltip)) && (r.location === void 0 || _n.is(r.location)) && (r.command === void 0 || $t.is(r.command));
      }
      t.is = n;
    })(Pa || (Pa = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
          position: i,
          label: r
        };
        return s !== void 0 && (a.kind = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && be.is(r.position) && (D.string(r.label) || D.typedArray(r.label, Pa.is)) && (r.kind === void 0 || Ia.is(r.kind)) && r.textEdits === void 0 || D.typedArray(r.textEdits, Z.is) && (r.tooltip === void 0 || D.string(r.tooltip) || sn.is(r.tooltip)) && (r.paddingLeft === void 0 || D.boolean(r.paddingLeft)) && (r.paddingRight === void 0 || D.boolean(r.paddingRight));
      }
      t.is = n;
    })(Sh || (Sh = {}));
    (function (t) {
      function e(i) {
        return {
          kind: "snippet",
          value: i
        };
      }
      t.createSnippet = e;
      function n(i) {
        let r = i;
        return D.objectLiteral(r) && r.kind === "snippet" && D.string(r.value);
      }
      t.isSnippet = n;
    })(Oa || (Oa = {}));
    (function (t) {
      function e(n, i, r, s) {
        return {
          insertText: n,
          filterText: i,
          range: r,
          command: s
        };
      }
      t.create = e;
    })(yh || (yh = {}));
    (function (t) {
      function e(n) {
        return {
          items: n
        };
      }
      t.create = e;
    })(Fh || (Fh = {}));
    (function (t) {
      t.Invoked = 1, t.Automatic = 2;
    })(Ch || (Ch = {}));
    (function (t) {
      function e(n, i) {
        return {
          range: n,
          text: i
        };
      }
      t.create = e;
    })(Ah || (Ah = {}));
    (function (t) {
      function e(n, i) {
        return {
          triggerKind: n,
          selectedCompletionInfo: i
        };
      }
      t.create = e;
    })(xh || (xh = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return D.objectLiteral(i) && Aa.is(i.uri) && D.string(i.name);
      }
      t.is = e;
    })(kh || (kh = {}));
    N2 = [`
`, `\r
`, "\r"];
    (function (t) {
      function e(s, a, l, o) {
        return new Mh(s, a, l, o);
      }
      t.create = e;
      function n(s) {
        let a = s;
        return !!(D.defined(a) && D.string(a.uri) && (D.undefined(a.languageId) || D.string(a.languageId)) && D.uinteger(a.lineCount) && D.func(a.getText) && D.func(a.positionAt) && D.func(a.offsetAt));
      }
      t.is = n;
      function i(s, a) {
        let l = s.getText(),
          o = r(a, (h, d) => {
            let u = h.range.start.line - d.range.start.line;
            return u === 0 ? h.range.start.character - d.range.start.character : u;
          }),
          c = l.length;
        for (let h = o.length - 1; h >= 0; h--) {
          let d = o[h],
            u = s.offsetAt(d.range.start),
            b = s.offsetAt(d.range.end);
          if (b <= c) l = l.substring(0, u) + d.newText + l.substring(b, l.length);else throw new Error("Overlapping edit");
          c = u;
        }
        return l;
      }
      t.applyEdits = i;
      function r(s, a) {
        if (s.length <= 1) return s;
        let l = s.length / 2 | 0,
          o = s.slice(0, l),
          c = s.slice(l);
        r(o, a), r(c, a);
        let h = 0,
          d = 0,
          u = 0;
        for (; h < o.length && d < c.length;) a(o[h], c[d]) <= 0 ? s[u++] = o[h++] : s[u++] = c[d++];
        for (; h < o.length;) s[u++] = o[h++];
        for (; d < c.length;) s[u++] = c[d++];
        return s;
      }
    })(Eh || (Eh = {}));
    Mh = class {
      constructor(e, n, i, r) {
        this._uri = e, this._languageId = n, this._version = i, this._content = r, this._lineOffsets = void 0;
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
          let n = this.offsetAt(e.start),
            i = this.offsetAt(e.end);
          return this._content.substring(n, i);
        }
        return this._content;
      }
      update(e, n) {
        this._content = e.text, this._version = n, this._lineOffsets = void 0;
      }
      getLineOffsets() {
        if (this._lineOffsets === void 0) {
          let e = [],
            n = this._content,
            i = !0;
          for (let r = 0; r < n.length; r++) {
            i && (e.push(r), i = !1);
            let s = n.charAt(r);
            i = s === "\r" || s === `
`, s === "\r" && r + 1 < n.length && n.charAt(r + 1) === `
` && r++;
          }
          i && n.length > 0 && e.push(n.length), this._lineOffsets = e;
        }
        return this._lineOffsets;
      }
      positionAt(e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        let n = this.getLineOffsets(),
          i = 0,
          r = n.length;
        if (r === 0) return be.create(0, e);
        for (; i < r;) {
          let a = Math.floor((i + r) / 2);
          n[a] > e ? r = a : i = a + 1;
        }
        let s = i - 1;
        return be.create(s, e - n[s]);
      }
      offsetAt(e) {
        let n = this.getLineOffsets();
        if (e.line >= n.length) return this._content.length;
        if (e.line < 0) return 0;
        let i = n[e.line],
          r = e.line + 1 < n.length ? n[e.line + 1] : this._content.length;
        return Math.max(Math.min(i + e.character, r), i);
      }
      get lineCount() {
        return this.getLineOffsets().length;
      }
    };
    (function (t) {
      let e = Object.prototype.toString;
      function n(b) {
        return typeof b < "u";
      }
      t.defined = n;
      function i(b) {
        return typeof b > "u";
      }
      t.undefined = i;
      function r(b) {
        return b === !0 || b === !1;
      }
      t.boolean = r;
      function s(b) {
        return e.call(b) === "[object String]";
      }
      t.string = s;
      function a(b) {
        return e.call(b) === "[object Number]";
      }
      t.number = a;
      function l(b, M, y) {
        return e.call(b) === "[object Number]" && M <= b && b <= y;
      }
      t.numberRange = l;
      function o(b) {
        return e.call(b) === "[object Number]" && -2147483648 <= b && b <= 2147483647;
      }
      t.integer = o;
      function c(b) {
        return e.call(b) === "[object Number]" && 0 <= b && b <= 2147483647;
      }
      t.uinteger = c;
      function h(b) {
        return e.call(b) === "[object Function]";
      }
      t.func = h;
      function d(b) {
        return b !== null && typeof b == "object";
      }
      t.objectLiteral = d;
      function u(b, M) {
        return Array.isArray(b) && b.every(M);
      }
      t.typedArray = u;
    })(D || (D = {}));
  });