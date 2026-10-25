var Gs,
  Ks,
  Mc,
  Ur,
  Ee,
  ee,
  In,
  Rc,
  Br,
  Js,
  Ys,
  Xs,
  Zs,
  Qs,
  si,
  Dc,
  Pc,
  Di,
  Kt,
  V,
  On,
  Le,
  dn,
  Tn,
  Pi,
  Oi,
  Ii,
  Vr,
  Ri,
  Oc,
  ea,
  Ic,
  Tc,
  Ti,
  Hr,
  zc,
  Nc,
  at,
  hn,
  J,
  qe,
  Lt,
  Wc,
  Lc,
  qc,
  jc,
  ta,
  na,
  zi,
  ia,
  $c,
  Uc,
  pn,
  ra,
  _t,
  Bc,
  sa,
  Vc,
  aa,
  Ni,
  Gr,
  oa,
  la,
  Wi,
  Hc,
  Gc,
  ca,
  ai,
  Kc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  ed,
  da,
  ha,
  td,
  pa,
  nd,
  id,
  rd,
  sd,
  ad,
  od,
  Ow,
  ld,
  cd,
  v,
  Kr = Z(() => {
    "use strict";

    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(Gs || (Gs = {}));
    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(Ks || (Ks = {}));
    (function (t) {
      t.MIN_VALUE = -2147483648, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(Mc || (Mc = {}));
    (function (t) {
      t.MIN_VALUE = 0, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(Ur || (Ur = {}));
    (function (t) {
      function e(i, r) {
        return i === Number.MAX_VALUE && (i = Ur.MAX_VALUE), r === Number.MAX_VALUE && (r = Ur.MAX_VALUE), {
          line: i,
          character: r
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.objectLiteral(r) && v.uinteger(r.line) && v.uinteger(r.character);
      }
      t.is = n;
    })(Ee || (Ee = {}));
    (function (t) {
      function e(i, r, s, a) {
        if (v.uinteger(i) && v.uinteger(r) && v.uinteger(s) && v.uinteger(a)) return {
          start: Ee.create(i, r),
          end: Ee.create(s, a)
        };
        if (Ee.is(i) && Ee.is(r)) return {
          start: i,
          end: r
        };
        throw new Error(`Range#create called with invalid arguments[${i}, ${r}, ${s}, ${a}]`);
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.objectLiteral(r) && Ee.is(r.start) && Ee.is(r.end);
      }
      t.is = n;
    })(ee || (ee = {}));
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
        return v.objectLiteral(r) && ee.is(r.range) && (v.string(r.uri) || v.undefined(r.uri));
      }
      t.is = n;
    })(In || (In = {}));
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
        return v.objectLiteral(r) && ee.is(r.targetRange) && v.string(r.targetUri) && ee.is(r.targetSelectionRange) && (ee.is(r.originSelectionRange) || v.undefined(r.originSelectionRange));
      }
      t.is = n;
    })(Rc || (Rc = {}));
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
        return v.objectLiteral(r) && v.numberRange(r.red, 0, 1) && v.numberRange(r.green, 0, 1) && v.numberRange(r.blue, 0, 1) && v.numberRange(r.alpha, 0, 1);
      }
      t.is = n;
    })(Br || (Br = {}));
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
        return v.objectLiteral(r) && ee.is(r.range) && Br.is(r.color);
      }
      t.is = n;
    })(Js || (Js = {}));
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
        return v.objectLiteral(r) && v.string(r.label) && (v.undefined(r.textEdit) || V.is(r)) && (v.undefined(r.additionalTextEdits) || v.typedArray(r.additionalTextEdits, V.is));
      }
      t.is = n;
    })(Ys || (Ys = {}));
    (function (t) {
      t.Comment = "comment", t.Imports = "imports", t.Region = "region";
    })(Xs || (Xs = {}));
    (function (t) {
      function e(i, r, s, a, o, l) {
        let c = {
          startLine: i,
          endLine: r
        };
        return v.defined(s) && (c.startCharacter = s), v.defined(a) && (c.endCharacter = a), v.defined(o) && (c.kind = o), v.defined(l) && (c.collapsedText = l), c;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.objectLiteral(r) && v.uinteger(r.startLine) && v.uinteger(r.startLine) && (v.undefined(r.startCharacter) || v.uinteger(r.startCharacter)) && (v.undefined(r.endCharacter) || v.uinteger(r.endCharacter)) && (v.undefined(r.kind) || v.string(r.kind));
      }
      t.is = n;
    })(Zs || (Zs = {}));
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
        return v.defined(r) && In.is(r.location) && v.string(r.message);
      }
      t.is = n;
    })(Qs || (Qs = {}));
    (function (t) {
      t.Error = 1, t.Warning = 2, t.Information = 3, t.Hint = 4;
    })(si || (si = {}));
    (function (t) {
      t.Unnecessary = 1, t.Deprecated = 2;
    })(Dc || (Dc = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return v.objectLiteral(i) && v.string(i.href);
      }
      t.is = e;
    })(Pc || (Pc = {}));
    (function (t) {
      function e(s, a, o, l, c, h) {
        let m = {
          range: s,
          message: a
        };
        return v.defined(o) && (m.severity = o), v.defined(l) && (m.code = l), v.defined(c) && (m.source = c), v.defined(h) && (m.relatedInformation = h), m;
      }
      t.create = e;
      function n(s) {
        var a;
        let o = s;
        return v.defined(o) && ee.is(o.range) && (v.string(o.message) || hn.is(o.message)) && (v.number(o.severity) || v.undefined(o.severity)) && (v.integer(o.code) || v.string(o.code) || v.undefined(o.code)) && (v.undefined(o.codeDescription) || v.string((a = o.codeDescription) === null || a === void 0 ? void 0 : a.href)) && (v.string(o.source) || v.undefined(o.source)) && (v.undefined(o.relatedInformation) || v.typedArray(o.relatedInformation, Qs.is));
      }
      t.is = n;
      function i(s) {
        return v.string(s.message);
      }
      t.is3_17 = i;
      function r(s) {
        if (v.string(s.message)) return s.message;
        if (hn.is(s.message)) return s.message.value;
        throw new Error(`Unknown message type ${typeof s.message}`);
      }
      t.getMessageString = r;
    })(Di || (Di = {}));
    (function (t) {
      function e(i, r, ...s) {
        let a = {
          title: i,
          command: r
        };
        return v.defined(s) && s.length > 0 && (a.arguments = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.defined(r) && v.string(r.title) && (r.tooltip === void 0 || v.string(r.tooltip)) && v.string(r.command);
      }
      t.is = n;
    })(Kt || (Kt = {}));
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
        return v.objectLiteral(a) && v.string(a.newText) && ee.is(a.range);
      }
      t.is = r;
    })(V || (V = {}));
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
        return v.objectLiteral(r) && v.string(r.label) && (v.boolean(r.needsConfirmation) || r.needsConfirmation === void 0) && (v.string(r.description) || r.description === void 0);
      }
      t.is = n;
    })(On || (On = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return v.string(i);
      }
      t.is = e;
    })(Le || (Le = {}));
    (function (t) {
      function e(s, a, o) {
        return {
          range: s,
          newText: a,
          annotationId: o
        };
      }
      t.replace = e;
      function n(s, a, o) {
        return {
          range: {
            start: s,
            end: s
          },
          newText: a,
          annotationId: o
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
        return V.is(a) && (On.is(a.annotationId) || Le.is(a.annotationId));
      }
      t.is = r;
    })(dn || (dn = {}));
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
        return v.defined(r) && Hr.is(r.textDocument) && Array.isArray(r.edits);
      }
      t.is = n;
    })(Tn || (Tn = {}));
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
        return r && r.kind === "create" && v.string(r.uri) && (r.options === void 0 || (r.options.overwrite === void 0 || v.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || v.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Le.is(r.annotationId));
      }
      t.is = n;
    })(Pi || (Pi = {}));
    (function (t) {
      function e(i, r, s, a) {
        let o = {
          kind: "rename",
          oldUri: i,
          newUri: r
        };
        return s !== void 0 && (s.overwrite !== void 0 || s.ignoreIfExists !== void 0) && (o.options = s), a !== void 0 && (o.annotationId = a), o;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && r.kind === "rename" && v.string(r.oldUri) && v.string(r.newUri) && (r.options === void 0 || (r.options.overwrite === void 0 || v.boolean(r.options.overwrite)) && (r.options.ignoreIfExists === void 0 || v.boolean(r.options.ignoreIfExists))) && (r.annotationId === void 0 || Le.is(r.annotationId));
      }
      t.is = n;
    })(Oi || (Oi = {}));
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
        return r && r.kind === "delete" && v.string(r.uri) && (r.options === void 0 || (r.options.recursive === void 0 || v.boolean(r.options.recursive)) && (r.options.ignoreIfNotExists === void 0 || v.boolean(r.options.ignoreIfNotExists))) && (r.annotationId === void 0 || Le.is(r.annotationId));
      }
      t.is = n;
    })(Ii || (Ii = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return i && (i.changes !== void 0 || i.documentChanges !== void 0) && (i.documentChanges === void 0 || i.documentChanges.every(r => v.string(r.kind) ? Pi.is(r) || Oi.is(r) || Ii.is(r) : Tn.is(r)));
      }
      t.is = e;
    })(Vr || (Vr = {}));
    Ri = class {
      constructor(e, n) {
        this.edits = e, this.changeAnnotations = n;
      }
      insert(e, n, i) {
        let r, s;
        if (i === void 0 ? r = V.insert(e, n) : Le.is(i) ? (s = i, r = dn.insert(e, n, i)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(i), r = dn.insert(e, n, s)), this.edits.push(r), s !== void 0) return s;
      }
      replace(e, n, i) {
        let r, s;
        if (i === void 0 ? r = V.replace(e, n) : Le.is(i) ? (s = i, r = dn.replace(e, n, i)) : (this.assertChangeAnnotations(this.changeAnnotations), s = this.changeAnnotations.manage(i), r = dn.replace(e, n, s)), this.edits.push(r), s !== void 0) return s;
      }
      delete(e, n) {
        let i, r;
        if (n === void 0 ? i = V.del(e) : Le.is(n) ? (r = n, i = dn.del(e, n)) : (this.assertChangeAnnotations(this.changeAnnotations), r = this.changeAnnotations.manage(n), i = dn.del(e, r)), this.edits.push(i), r !== void 0) return r;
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
        return v.objectLiteral(i) && ee.is(i.range) && pa.isSnippet(i.snippet) && (i.annotationId === void 0 || On.is(i.annotationId) || Le.is(i.annotationId));
      }
      t.is = e;
    })(Oc || (Oc = {}));
    ea = class {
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
        if (Le.is(e) ? i = e : (i = this.nextId(), n = e), this._annotations[i] !== void 0) throw new Error(`Id ${i} is already in use.`);
        if (n === void 0) throw new Error(`No annotation provided for id ${i}`);
        return this._annotations[i] = n, this._size++, i;
      }
      nextId() {
        return this._counter++, this._counter.toString();
      }
    }, Ic = class {
      constructor(e) {
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new ea(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(n => {
          if (Tn.is(n)) {
            let i = new Ri(n.edits, this._changeAnnotations);
            this._textEditChanges[n.textDocument.uri] = i;
          }
        })) : e.changes && Object.keys(e.changes).forEach(n => {
          let i = new Ri(e.changes[n]);
          this._textEditChanges[n] = i;
        })) : this._workspaceEdit = {};
      }
      get edit() {
        return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
      }
      getTextEditChange(e) {
        if (Hr.is(e)) {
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
            this._workspaceEdit.documentChanges.push(s), i = new Ri(r, this._changeAnnotations), this._textEditChanges[n.uri] = i;
          }
          return i;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          let n = this._textEditChanges[e];
          if (!n) {
            let i = [];
            this._workspaceEdit.changes[e] = i, n = new Ri(i), this._textEditChanges[e] = n;
          }
          return n;
        }
      }
      initDocumentChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new ea(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }
      initChanges() {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }
      createFile(e, n, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let r;
        On.is(n) || Le.is(n) ? r = n : i = n;
        let s, a;
        if (r === void 0 ? s = Pi.create(e, i) : (a = Le.is(r) ? r : this._changeAnnotations.manage(r), s = Pi.create(e, i, a)), this._workspaceEdit.documentChanges.push(s), a !== void 0) return a;
      }
      renameFile(e, n, i, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let s;
        On.is(i) || Le.is(i) ? s = i : r = i;
        let a, o;
        if (s === void 0 ? a = Oi.create(e, n, r) : (o = Le.is(s) ? s : this._changeAnnotations.manage(s), a = Oi.create(e, n, r, o)), this._workspaceEdit.documentChanges.push(a), o !== void 0) return o;
      }
      deleteFile(e, n, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        let r;
        On.is(n) || Le.is(n) ? r = n : i = n;
        let s, a;
        if (r === void 0 ? s = Ii.create(e, i) : (a = Le.is(r) ? r : this._changeAnnotations.manage(r), s = Ii.create(e, i, a)), this._workspaceEdit.documentChanges.push(s), a !== void 0) return a;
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
        return v.defined(r) && v.string(r.uri);
      }
      t.is = n;
    })(Tc || (Tc = {}));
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
        return v.defined(r) && v.string(r.uri) && v.integer(r.version);
      }
      t.is = n;
    })(Ti || (Ti = {}));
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
        return v.defined(r) && v.string(r.uri) && (r.version === null || v.integer(r.version));
      }
      t.is = n;
    })(Hr || (Hr = {}));
    (function (t) {
      t.ABAP = "abap", t.WindowsBat = "bat", t.BibTeX = "bibtex", t.Clojure = "clojure", t.Coffeescript = "coffeescript", t.C = "c", t.CPP = "cpp", t.CSharp = "csharp", t.CSS = "css", t.D = "d", t.Delphi = "pascal", t.Diff = "diff", t.Dart = "dart", t.Dockerfile = "dockerfile", t.Elixir = "elixir", t.Erlang = "erlang", t.FSharp = "fsharp", t.GitCommit = "git-commit", t.GitRebase = "git-rebase", t.Go = "go", t.Groovy = "groovy", t.Handlebars = "handlebars", t.Haskell = "haskell", t.HTML = "html", t.Ini = "ini", t.Java = "java", t.JavaScript = "javascript", t.JavaScriptReact = "javascriptreact", t.JSON = "json", t.LaTeX = "latex", t.Less = "less", t.Lua = "lua", t.Makefile = "makefile", t.Markdown = "markdown", t.ObjectiveC = "objective-c", t.ObjectiveCPP = "objective-cpp", t.Pascal = "pascal", t.Perl = "perl", t.Perl6 = "perl6", t.PHP = "php", t.Plaintext = "plaintext", t.Powershell = "powershell", t.Pug = "jade", t.Python = "python", t.R = "r", t.Razor = "razor", t.Ruby = "ruby", t.Rust = "rust", t.SCSS = "scss", t.SASS = "sass", t.Scala = "scala", t.ShaderLab = "shaderlab", t.ShellScript = "shellscript", t.SQL = "sql", t.Swift = "swift", t.TypeScript = "typescript", t.TypeScriptReact = "typescriptreact", t.TeX = "tex", t.VisualBasic = "vb", t.XML = "xml", t.XSL = "xsl", t.YAML = "yaml";
    })(zc || (zc = {}));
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
        return v.defined(r) && v.string(r.uri) && v.string(r.languageId) && v.integer(r.version) && v.string(r.text);
      }
      t.is = n;
    })(Nc || (Nc = {}));
    (function (t) {
      t.PlainText = "plaintext", t.Markdown = "markdown";
      function e(n) {
        let i = n;
        return i === t.PlainText || i === t.Markdown;
      }
      t.is = e;
    })(at || (at = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return v.objectLiteral(n) && at.is(i.kind) && v.string(i.value);
      }
      t.is = e;
    })(hn || (hn = {}));
    (function (t) {
      t.Text = 1, t.Method = 2, t.Function = 3, t.Constructor = 4, t.Field = 5, t.Variable = 6, t.Class = 7, t.Interface = 8, t.Module = 9, t.Property = 10, t.Unit = 11, t.Value = 12, t.Enum = 13, t.Keyword = 14, t.Snippet = 15, t.Color = 16, t.File = 17, t.Reference = 18, t.Folder = 19, t.EnumMember = 20, t.Constant = 21, t.Struct = 22, t.Event = 23, t.Operator = 24, t.TypeParameter = 25;
    })(J || (J = {}));
    (function (t) {
      t.PlainText = 1, t.Snippet = 2;
    })(qe || (qe = {}));
    (function (t) {
      t.Deprecated = 1;
    })(Lt || (Lt = {}));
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
        return r && v.string(r.newText) && ee.is(r.insert) && ee.is(r.replace);
      }
      t.is = n;
    })(Wc || (Wc = {}));
    (function (t) {
      t.asIs = 1, t.adjustIndentation = 2;
    })(Lc || (Lc = {}));
    (function (t) {
      t.Replace = 1, t.Merge = 2;
    })(qc || (qc = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return i && (v.string(i.detail) || i.detail === void 0) && (v.string(i.description) || i.description === void 0);
      }
      t.is = e;
    })(jc || (jc = {}));
    (function (t) {
      function e(n) {
        return {
          label: n
        };
      }
      t.create = e;
    })(ta || (ta = {}));
    (function (t) {
      function e(n, i) {
        return {
          items: n || [],
          isIncomplete: !!i
        };
      }
      t.create = e;
    })(na || (na = {}));
    (function (t) {
      function e(i) {
        return i.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      t.fromPlainText = e;
      function n(i) {
        let r = i;
        return v.string(r) || v.objectLiteral(r) && v.string(r.language) && v.string(r.value);
      }
      t.is = n;
    })(zi || (zi = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return !!i && v.objectLiteral(i) && (hn.is(i.contents) || zi.is(i.contents) || v.typedArray(i.contents, zi.is)) && (n.range === void 0 || ee.is(n.range));
      }
      t.is = e;
    })(ia || (ia = {}));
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
    })($c || ($c = {}));
    (function (t) {
      function e(n, i, ...r) {
        let s = {
          label: n
        };
        return v.defined(i) && (s.documentation = i), v.defined(r) ? s.parameters = r : s.parameters = [], s;
      }
      t.create = e;
    })(Uc || (Uc = {}));
    (function (t) {
      t.Text = 1, t.Read = 2, t.Write = 3;
    })(pn || (pn = {}));
    (function (t) {
      function e(n, i) {
        let r = {
          range: n
        };
        return v.number(i) && (r.kind = i), r;
      }
      t.create = e;
    })(ra || (ra = {}));
    (function (t) {
      t.File = 1, t.Module = 2, t.Namespace = 3, t.Package = 4, t.Class = 5, t.Method = 6, t.Property = 7, t.Field = 8, t.Constructor = 9, t.Enum = 10, t.Interface = 11, t.Function = 12, t.Variable = 13, t.Constant = 14, t.String = 15, t.Number = 16, t.Boolean = 17, t.Array = 18, t.Object = 19, t.Key = 20, t.Null = 21, t.EnumMember = 22, t.Struct = 23, t.Event = 24, t.Operator = 25, t.TypeParameter = 26;
    })(_t || (_t = {}));
    (function (t) {
      t.Deprecated = 1;
    })(Bc || (Bc = {}));
    (function (t) {
      function e(n, i, r, s, a) {
        let o = {
          name: n,
          kind: i,
          location: {
            uri: s,
            range: r
          }
        };
        return a && (o.containerName = a), o;
      }
      t.create = e;
    })(sa || (sa = {}));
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
    })(Vc || (Vc = {}));
    (function (t) {
      function e(i, r, s, a, o, l) {
        let c = {
          name: i,
          detail: r,
          kind: s,
          range: a,
          selectionRange: o
        };
        return l !== void 0 && (c.children = l), c;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && v.string(r.name) && v.number(r.kind) && ee.is(r.range) && ee.is(r.selectionRange) && (r.detail === void 0 || v.string(r.detail)) && (r.deprecated === void 0 || v.boolean(r.deprecated)) && (r.children === void 0 || Array.isArray(r.children)) && (r.tags === void 0 || Array.isArray(r.tags));
      }
      t.is = n;
    })(aa || (aa = {}));
    (function (t) {
      t.Empty = "", t.QuickFix = "quickfix", t.Refactor = "refactor", t.RefactorExtract = "refactor.extract", t.RefactorInline = "refactor.inline", t.RefactorMove = "refactor.move", t.RefactorRewrite = "refactor.rewrite", t.Source = "source", t.SourceOrganizeImports = "source.organizeImports", t.SourceFixAll = "source.fixAll", t.Notebook = "notebook";
    })(Ni || (Ni = {}));
    (function (t) {
      t.Invoked = 1, t.Automatic = 2;
    })(Gr || (Gr = {}));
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
        return v.defined(r) && v.typedArray(r.diagnostics, Di.is) && (r.only === void 0 || v.typedArray(r.only, v.string)) && (r.triggerKind === void 0 || r.triggerKind === Gr.Invoked || r.triggerKind === Gr.Automatic);
      }
      t.is = n;
    })(oa || (oa = {}));
    (function (t) {
      t.LLMGenerated = 1;
      function e(n) {
        return v.defined(n) && n === t.LLMGenerated;
      }
      t.is = e;
    })(la || (la = {}));
    (function (t) {
      function e(i, r, s) {
        let a = {
            title: i
          },
          o = !0;
        return typeof r == "string" ? (o = !1, a.kind = r) : Kt.is(r) ? a.command = r : a.edit = r, o && s !== void 0 && (a.kind = s), a;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return r && v.string(r.title) && (r.diagnostics === void 0 || v.typedArray(r.diagnostics, Di.is)) && (r.kind === void 0 || v.string(r.kind)) && (r.edit !== void 0 || r.command !== void 0) && (r.command === void 0 || Kt.is(r.command)) && (r.isPreferred === void 0 || v.boolean(r.isPreferred)) && (r.edit === void 0 || Vr.is(r.edit)) && (r.tags === void 0 || v.typedArray(r.tags, la.is));
      }
      t.is = n;
    })(Wi || (Wi = {}));
    (function (t) {
      function e(i, r) {
        let s = {
          range: i
        };
        return v.defined(r) && (s.data = r), s;
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.defined(r) && ee.is(r.range) && (v.undefined(r.command) || Kt.is(r.command));
      }
      t.is = n;
    })(Hc || (Hc = {}));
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
        return v.defined(r) && v.uinteger(r.tabSize) && v.boolean(r.insertSpaces);
      }
      t.is = n;
    })(Gc || (Gc = {}));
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
        return v.defined(r) && ee.is(r.range) && (v.undefined(r.target) || v.string(r.target));
      }
      t.is = n;
    })(ca || (ca = {}));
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
        return v.objectLiteral(r) && ee.is(r.range) && (r.parent === void 0 || t.is(r.parent));
      }
      t.is = n;
    })(ai || (ai = {}));
    (function (t) {
      t.namespace = "namespace", t.type = "type", t.class = "class", t.enum = "enum", t.interface = "interface", t.struct = "struct", t.typeParameter = "typeParameter", t.parameter = "parameter", t.variable = "variable", t.property = "property", t.enumMember = "enumMember", t.event = "event", t.function = "function", t.method = "method", t.macro = "macro", t.keyword = "keyword", t.modifier = "modifier", t.comment = "comment", t.string = "string", t.number = "number", t.regexp = "regexp", t.operator = "operator", t.decorator = "decorator", t.label = "label";
    })(Kc || (Kc = {}));
    (function (t) {
      t.declaration = "declaration", t.definition = "definition", t.readonly = "readonly", t.static = "static", t.deprecated = "deprecated", t.abstract = "abstract", t.async = "async", t.modification = "modification", t.documentation = "documentation", t.defaultLibrary = "defaultLibrary";
    })(Jc || (Jc = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return v.objectLiteral(i) && (i.resultId === void 0 || typeof i.resultId == "string") && Array.isArray(i.data) && (i.data.length === 0 || typeof i.data[0] == "number");
      }
      t.is = e;
    })(Yc || (Yc = {}));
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
        return r != null && ee.is(r.range) && v.string(r.text);
      }
      t.is = n;
    })(Xc || (Xc = {}));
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
        return r != null && ee.is(r.range) && v.boolean(r.caseSensitiveLookup) && (v.string(r.variableName) || r.variableName === void 0);
      }
      t.is = n;
    })(Zc || (Zc = {}));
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
        return r != null && ee.is(r.range) && (v.string(r.expression) || r.expression === void 0);
      }
      t.is = n;
    })(Qc || (Qc = {}));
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
        return v.defined(r) && ee.is(i.stoppedLocation);
      }
      t.is = n;
    })(ed || (ed = {}));
    (function (t) {
      t.Type = 1, t.Parameter = 2;
      function e(n) {
        return n === 1 || n === 2;
      }
      t.is = e;
    })(da || (da = {}));
    (function (t) {
      function e(i) {
        return {
          value: i
        };
      }
      t.create = e;
      function n(i) {
        let r = i;
        return v.objectLiteral(r) && (r.tooltip === void 0 || v.string(r.tooltip) || hn.is(r.tooltip)) && (r.location === void 0 || In.is(r.location)) && (r.command === void 0 || Kt.is(r.command));
      }
      t.is = n;
    })(ha || (ha = {}));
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
        return v.objectLiteral(r) && Ee.is(r.position) && (v.string(r.label) || v.typedArray(r.label, ha.is)) && (r.kind === void 0 || da.is(r.kind)) && r.textEdits === void 0 || v.typedArray(r.textEdits, V.is) && (r.tooltip === void 0 || v.string(r.tooltip) || hn.is(r.tooltip)) && (r.paddingLeft === void 0 || v.boolean(r.paddingLeft)) && (r.paddingRight === void 0 || v.boolean(r.paddingRight));
      }
      t.is = n;
    })(td || (td = {}));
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
        return v.objectLiteral(r) && r.kind === "snippet" && v.string(r.value);
      }
      t.isSnippet = n;
    })(pa || (pa = {}));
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
    })(nd || (nd = {}));
    (function (t) {
      function e(n) {
        return {
          items: n
        };
      }
      t.create = e;
    })(id || (id = {}));
    (function (t) {
      t.Invoked = 1, t.Automatic = 2;
    })(rd || (rd = {}));
    (function (t) {
      function e(n, i) {
        return {
          range: n,
          text: i
        };
      }
      t.create = e;
    })(sd || (sd = {}));
    (function (t) {
      function e(n, i) {
        return {
          triggerKind: n,
          selectedCompletionInfo: i
        };
      }
      t.create = e;
    })(ad || (ad = {}));
    (function (t) {
      function e(n) {
        let i = n;
        return v.objectLiteral(i) && Ks.is(i.uri) && v.string(i.name);
      }
      t.is = e;
    })(od || (od = {}));
    Ow = [`
`, `\r
`, "\r"];
    (function (t) {
      function e(s, a, o, l) {
        return new cd(s, a, o, l);
      }
      t.create = e;
      function n(s) {
        let a = s;
        return !!(v.defined(a) && v.string(a.uri) && (v.undefined(a.languageId) || v.string(a.languageId)) && v.uinteger(a.lineCount) && v.func(a.getText) && v.func(a.positionAt) && v.func(a.offsetAt));
      }
      t.is = n;
      function i(s, a) {
        let o = s.getText(),
          l = r(a, (h, m) => {
            let w = h.range.start.line - m.range.start.line;
            return w === 0 ? h.range.start.character - m.range.start.character : w;
          }),
          c = o.length;
        for (let h = l.length - 1; h >= 0; h--) {
          let m = l[h],
            w = s.offsetAt(m.range.start),
            y = s.offsetAt(m.range.end);
          if (y <= c) o = o.substring(0, w) + m.newText + o.substring(y, o.length);else throw new Error("Overlapping edit");
          c = w;
        }
        return o;
      }
      t.applyEdits = i;
      function r(s, a) {
        if (s.length <= 1) return s;
        let o = s.length / 2 | 0,
          l = s.slice(0, o),
          c = s.slice(o);
        r(l, a), r(c, a);
        let h = 0,
          m = 0,
          w = 0;
        for (; h < l.length && m < c.length;) a(l[h], c[m]) <= 0 ? s[w++] = l[h++] : s[w++] = c[m++];
        for (; h < l.length;) s[w++] = l[h++];
        for (; m < c.length;) s[w++] = c[m++];
        return s;
      }
    })(ld || (ld = {}));
    cd = class {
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
        if (r === 0) return Ee.create(0, e);
        for (; i < r;) {
          let a = Math.floor((i + r) / 2);
          n[a] > e ? r = a : i = a + 1;
        }
        let s = i - 1;
        return Ee.create(s, e - n[s]);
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
      function n(y) {
        return typeof y < "u";
      }
      t.defined = n;
      function i(y) {
        return typeof y > "u";
      }
      t.undefined = i;
      function r(y) {
        return y === !0 || y === !1;
      }
      t.boolean = r;
      function s(y) {
        return e.call(y) === "[object String]";
      }
      t.string = s;
      function a(y) {
        return e.call(y) === "[object Number]";
      }
      t.number = a;
      function o(y, O, H) {
        return e.call(y) === "[object Number]" && O <= y && y <= H;
      }
      t.numberRange = o;
      function l(y) {
        return e.call(y) === "[object Number]" && -2147483648 <= y && y <= 2147483647;
      }
      t.integer = l;
      function c(y) {
        return e.call(y) === "[object Number]" && 0 <= y && y <= 2147483647;
      }
      t.uinteger = c;
      function h(y) {
        return e.call(y) === "[object Function]";
      }
      t.func = h;
      function m(y) {
        return y !== null && typeof y == "object";
      }
      t.objectLiteral = m;
      function w(y, O) {
        return Array.isArray(y) && y.every(O);
      }
      t.typedArray = w;
    })(v || (v = {}));
  });