var lu,
  ts,
  du,
  Ro,
  Dn,
  vt,
  yo,
  uu,
  ns,
  _u,
  pu,
  mu,
  gu,
  rs,
  fu,
  Eu,
  Su,
  Oo,
  Xr,
  er,
  Qr,
  Ht,
  Sr,
  No,
  Ri,
  yi,
  Oi,
  is,
  es,
  yE,
  hP,
  hu,
  Tu,
  Io,
  bu,
  os,
  Ni,
  Cu,
  vu,
  Ru,
  yu,
  Ou,
  Nu,
  Iu,
  Au,
  Ao,
  Du,
  wu,
  xu,
  Mu,
  Pu,
  Lu,
  ku,
  Fu,
  Uu,
  Bu,
  qu,
  Do,
  Gu,
  Yu,
  Hu,
  Vu,
  $u,
  Wu,
  zu,
  Ku,
  Qu,
  Xu,
  Zu,
  ju,
  Ju,
  as,
  ss,
  e_,
  t_,
  TP,
  n_,
  bP,
  k,
  ls = $f(() => {
    "use strict";

    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(lu || (lu = {}));
    (function (t) {
      function e(n) {
        return typeof n == "string";
      }
      t.is = e;
    })(ts || (ts = {}));
    (function (t) {
      t.MIN_VALUE = -2147483648, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(du || (du = {}));
    (function (t) {
      t.MIN_VALUE = 0, t.MAX_VALUE = 2147483647;
      function e(n) {
        return typeof n == "number" && t.MIN_VALUE <= n && n <= t.MAX_VALUE;
      }
      t.is = e;
    })(Ro || (Ro = {}));
    (function (t) {
      function e(r, i) {
        return r === Number.MAX_VALUE && (r = Ro.MAX_VALUE), i === Number.MAX_VALUE && (i = Ro.MAX_VALUE), {
          line: r,
          character: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && k.uinteger(i.line) && k.uinteger(i.character);
      }
      t.is = n;
    })(Dn || (Dn = {}));
    (function (t) {
      function e(r, i, o, a) {
        if (k.uinteger(r) && k.uinteger(i) && k.uinteger(o) && k.uinteger(a)) return {
          start: Dn.create(r, i),
          end: Dn.create(o, a)
        };
        if (Dn.is(r) && Dn.is(i)) return {
          start: r,
          end: i
        };
        throw new Error("Range#create called with invalid arguments[".concat(r, ", ").concat(i, ", ").concat(o, ", ").concat(a, "]"));
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && Dn.is(i.start) && Dn.is(i.end);
      }
      t.is = n;
    })(vt || (vt = {}));
    (function (t) {
      function e(r, i) {
        return {
          uri: r,
          range: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && vt.is(i.range) && (k.string(i.uri) || k.undefined(i.uri));
      }
      t.is = n;
    })(yo || (yo = {}));
    (function (t) {
      function e(r, i, o, a) {
        return {
          targetUri: r,
          targetRange: i,
          targetSelectionRange: o,
          originSelectionRange: a
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && vt.is(i.targetRange) && k.string(i.targetUri) && vt.is(i.targetSelectionRange) && (vt.is(i.originSelectionRange) || k.undefined(i.originSelectionRange));
      }
      t.is = n;
    })(uu || (uu = {}));
    (function (t) {
      function e(r, i, o, a) {
        return {
          red: r,
          green: i,
          blue: o,
          alpha: a
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && k.numberRange(i.red, 0, 1) && k.numberRange(i.green, 0, 1) && k.numberRange(i.blue, 0, 1) && k.numberRange(i.alpha, 0, 1);
      }
      t.is = n;
    })(ns || (ns = {}));
    (function (t) {
      function e(r, i) {
        return {
          range: r,
          color: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && vt.is(i.range) && ns.is(i.color);
      }
      t.is = n;
    })(_u || (_u = {}));
    (function (t) {
      function e(r, i, o) {
        return {
          label: r,
          textEdit: i,
          additionalTextEdits: o
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && k.string(i.label) && (k.undefined(i.textEdit) || er.is(i)) && (k.undefined(i.additionalTextEdits) || k.typedArray(i.additionalTextEdits, er.is));
      }
      t.is = n;
    })(pu || (pu = {}));
    (function (t) {
      t.Comment = "comment", t.Imports = "imports", t.Region = "region";
    })(mu || (mu = {}));
    (function (t) {
      function e(r, i, o, a, s, c) {
        var l = {
          startLine: r,
          endLine: i
        };
        return k.defined(o) && (l.startCharacter = o), k.defined(a) && (l.endCharacter = a), k.defined(s) && (l.kind = s), k.defined(c) && (l.collapsedText = c), l;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && k.uinteger(i.startLine) && k.uinteger(i.startLine) && (k.undefined(i.startCharacter) || k.uinteger(i.startCharacter)) && (k.undefined(i.endCharacter) || k.uinteger(i.endCharacter)) && (k.undefined(i.kind) || k.string(i.kind));
      }
      t.is = n;
    })(gu || (gu = {}));
    (function (t) {
      function e(r, i) {
        return {
          location: r,
          message: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && yo.is(i.location) && k.string(i.message);
      }
      t.is = n;
    })(rs || (rs = {}));
    (function (t) {
      t.Error = 1, t.Warning = 2, t.Information = 3, t.Hint = 4;
    })(fu || (fu = {}));
    (function (t) {
      t.Unnecessary = 1, t.Deprecated = 2;
    })(Eu || (Eu = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return k.objectLiteral(r) && k.string(r.href);
      }
      t.is = e;
    })(Su || (Su = {}));
    (function (t) {
      function e(r, i, o, a, s, c) {
        var l = {
          range: r,
          message: i
        };
        return k.defined(o) && (l.severity = o), k.defined(a) && (l.code = a), k.defined(s) && (l.source = s), k.defined(c) && (l.relatedInformation = c), l;
      }
      t.create = e;
      function n(r) {
        var i,
          o = r;
        return k.defined(o) && vt.is(o.range) && k.string(o.message) && (k.number(o.severity) || k.undefined(o.severity)) && (k.integer(o.code) || k.string(o.code) || k.undefined(o.code)) && (k.undefined(o.codeDescription) || k.string((i = o.codeDescription) === null || i === void 0 ? void 0 : i.href)) && (k.string(o.source) || k.undefined(o.source)) && (k.undefined(o.relatedInformation) || k.typedArray(o.relatedInformation, rs.is));
      }
      t.is = n;
    })(Oo || (Oo = {}));
    (function (t) {
      function e(r, i) {
        for (var o = [], a = 2; a < arguments.length; a++) o[a - 2] = arguments[a];
        var s = {
          title: r,
          command: i
        };
        return k.defined(o) && o.length > 0 && (s.arguments = o), s;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.string(i.title) && k.string(i.command);
      }
      t.is = n;
    })(Xr || (Xr = {}));
    (function (t) {
      function e(o, a) {
        return {
          range: o,
          newText: a
        };
      }
      t.replace = e;
      function n(o, a) {
        return {
          range: {
            start: o,
            end: o
          },
          newText: a
        };
      }
      t.insert = n;
      function r(o) {
        return {
          range: o,
          newText: ""
        };
      }
      t.del = r;
      function i(o) {
        var a = o;
        return k.objectLiteral(a) && k.string(a.newText) && vt.is(a.range);
      }
      t.is = i;
    })(er || (er = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
          label: r
        };
        return i !== void 0 && (a.needsConfirmation = i), o !== void 0 && (a.description = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && k.string(i.label) && (k.boolean(i.needsConfirmation) || i.needsConfirmation === void 0) && (k.string(i.description) || i.description === void 0);
      }
      t.is = n;
    })(Qr || (Qr = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return k.string(r);
      }
      t.is = e;
    })(Ht || (Ht = {}));
    (function (t) {
      function e(o, a, s) {
        return {
          range: o,
          newText: a,
          annotationId: s
        };
      }
      t.replace = e;
      function n(o, a, s) {
        return {
          range: {
            start: o,
            end: o
          },
          newText: a,
          annotationId: s
        };
      }
      t.insert = n;
      function r(o, a) {
        return {
          range: o,
          newText: "",
          annotationId: a
        };
      }
      t.del = r;
      function i(o) {
        var a = o;
        return er.is(a) && (Qr.is(a.annotationId) || Ht.is(a.annotationId));
      }
      t.is = i;
    })(Sr || (Sr = {}));
    (function (t) {
      function e(r, i) {
        return {
          textDocument: r,
          edits: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && Io.is(i.textDocument) && Array.isArray(i.edits);
      }
      t.is = n;
    })(No || (No = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
          kind: "create",
          uri: r
        };
        return i !== void 0 && (i.overwrite !== void 0 || i.ignoreIfExists !== void 0) && (a.options = i), o !== void 0 && (a.annotationId = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && i.kind === "create" && k.string(i.uri) && (i.options === void 0 || (i.options.overwrite === void 0 || k.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || k.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Ht.is(i.annotationId));
      }
      t.is = n;
    })(Ri || (Ri = {}));
    (function (t) {
      function e(r, i, o, a) {
        var s = {
          kind: "rename",
          oldUri: r,
          newUri: i
        };
        return o !== void 0 && (o.overwrite !== void 0 || o.ignoreIfExists !== void 0) && (s.options = o), a !== void 0 && (s.annotationId = a), s;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && i.kind === "rename" && k.string(i.oldUri) && k.string(i.newUri) && (i.options === void 0 || (i.options.overwrite === void 0 || k.boolean(i.options.overwrite)) && (i.options.ignoreIfExists === void 0 || k.boolean(i.options.ignoreIfExists))) && (i.annotationId === void 0 || Ht.is(i.annotationId));
      }
      t.is = n;
    })(yi || (yi = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
          kind: "delete",
          uri: r
        };
        return i !== void 0 && (i.recursive !== void 0 || i.ignoreIfNotExists !== void 0) && (a.options = i), o !== void 0 && (a.annotationId = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && i.kind === "delete" && k.string(i.uri) && (i.options === void 0 || (i.options.recursive === void 0 || k.boolean(i.options.recursive)) && (i.options.ignoreIfNotExists === void 0 || k.boolean(i.options.ignoreIfNotExists))) && (i.annotationId === void 0 || Ht.is(i.annotationId));
      }
      t.is = n;
    })(Oi || (Oi = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return r && (r.changes !== void 0 || r.documentChanges !== void 0) && (r.documentChanges === void 0 || r.documentChanges.every(function (i) {
          return k.string(i.kind) ? Ri.is(i) || yi.is(i) || Oi.is(i) : No.is(i);
        }));
      }
      t.is = e;
    })(is || (is = {}));
    es = (function () {
      function t(e, n) {
        this.edits = e, this.changeAnnotations = n;
      }
      return t.prototype.insert = function (e, n, r) {
        var i, o;
        if (r === void 0 ? i = er.insert(e, n) : Ht.is(r) ? (o = r, i = Sr.insert(e, n, r)) : (this.assertChangeAnnotations(this.changeAnnotations), o = this.changeAnnotations.manage(r), i = Sr.insert(e, n, o)), this.edits.push(i), o !== void 0) return o;
      }, t.prototype.replace = function (e, n, r) {
        var i, o;
        if (r === void 0 ? i = er.replace(e, n) : Ht.is(r) ? (o = r, i = Sr.replace(e, n, r)) : (this.assertChangeAnnotations(this.changeAnnotations), o = this.changeAnnotations.manage(r), i = Sr.replace(e, n, o)), this.edits.push(i), o !== void 0) return o;
      }, t.prototype.delete = function (e, n) {
        var r, i;
        if (n === void 0 ? r = er.del(e) : Ht.is(n) ? (i = n, r = Sr.del(e, n)) : (this.assertChangeAnnotations(this.changeAnnotations), i = this.changeAnnotations.manage(n), r = Sr.del(e, i)), this.edits.push(r), i !== void 0) return i;
      }, t.prototype.add = function (e) {
        this.edits.push(e);
      }, t.prototype.all = function () {
        return this.edits;
      }, t.prototype.clear = function () {
        this.edits.splice(0, this.edits.length);
      }, t.prototype.assertChangeAnnotations = function (e) {
        if (e === void 0) throw new Error("Text edit change is not configured to manage change annotations.");
      }, t;
    })(), yE = (function () {
      function t(e) {
        this._annotations = e === void 0 ? Object.create(null) : e, this._counter = 0, this._size = 0;
      }
      return t.prototype.all = function () {
        return this._annotations;
      }, Object.defineProperty(t.prototype, "size", {
        get: function () {
          return this._size;
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.manage = function (e, n) {
        var r;
        if (Ht.is(e) ? r = e : (r = this.nextId(), n = e), this._annotations[r] !== void 0) throw new Error("Id ".concat(r, " is already in use."));
        if (n === void 0) throw new Error("No annotation provided for id ".concat(r));
        return this._annotations[r] = n, this._size++, r;
      }, t.prototype.nextId = function () {
        return this._counter++, this._counter.toString();
      }, t;
    })(), hP = (function () {
      function t(e) {
        var n = this;
        this._textEditChanges = Object.create(null), e !== void 0 ? (this._workspaceEdit = e, e.documentChanges ? (this._changeAnnotations = new yE(e.changeAnnotations), e.changeAnnotations = this._changeAnnotations.all(), e.documentChanges.forEach(function (r) {
          if (No.is(r)) {
            var i = new es(r.edits, n._changeAnnotations);
            n._textEditChanges[r.textDocument.uri] = i;
          }
        })) : e.changes && Object.keys(e.changes).forEach(function (r) {
          var i = new es(e.changes[r]);
          n._textEditChanges[r] = i;
        })) : this._workspaceEdit = {};
      }
      return Object.defineProperty(t.prototype, "edit", {
        get: function () {
          return this.initDocumentChanges(), this._changeAnnotations !== void 0 && (this._changeAnnotations.size === 0 ? this._workspaceEdit.changeAnnotations = void 0 : this._workspaceEdit.changeAnnotations = this._changeAnnotations.all()), this._workspaceEdit;
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.getTextEditChange = function (e) {
        if (Io.is(e)) {
          if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
          var n = {
              uri: e.uri,
              version: e.version
            },
            r = this._textEditChanges[n.uri];
          if (!r) {
            var i = [],
              o = {
                textDocument: n,
                edits: i
              };
            this._workspaceEdit.documentChanges.push(o), r = new es(i, this._changeAnnotations), this._textEditChanges[n.uri] = r;
          }
          return r;
        } else {
          if (this.initChanges(), this._workspaceEdit.changes === void 0) throw new Error("Workspace edit is not configured for normal text edit changes.");
          var r = this._textEditChanges[e];
          if (!r) {
            var i = [];
            this._workspaceEdit.changes[e] = i, r = new es(i), this._textEditChanges[e] = r;
          }
          return r;
        }
      }, t.prototype.initDocumentChanges = function () {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._changeAnnotations = new yE(), this._workspaceEdit.documentChanges = [], this._workspaceEdit.changeAnnotations = this._changeAnnotations.all());
      }, t.prototype.initChanges = function () {
        this._workspaceEdit.documentChanges === void 0 && this._workspaceEdit.changes === void 0 && (this._workspaceEdit.changes = Object.create(null));
      }, t.prototype.createFile = function (e, n, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        var i;
        Qr.is(n) || Ht.is(n) ? i = n : r = n;
        var o, a;
        if (i === void 0 ? o = Ri.create(e, r) : (a = Ht.is(i) ? i : this._changeAnnotations.manage(i), o = Ri.create(e, r, a)), this._workspaceEdit.documentChanges.push(o), a !== void 0) return a;
      }, t.prototype.renameFile = function (e, n, r, i) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        var o;
        Qr.is(r) || Ht.is(r) ? o = r : i = r;
        var a, s;
        if (o === void 0 ? a = yi.create(e, n, i) : (s = Ht.is(o) ? o : this._changeAnnotations.manage(o), a = yi.create(e, n, i, s)), this._workspaceEdit.documentChanges.push(a), s !== void 0) return s;
      }, t.prototype.deleteFile = function (e, n, r) {
        if (this.initDocumentChanges(), this._workspaceEdit.documentChanges === void 0) throw new Error("Workspace edit is not configured for document changes.");
        var i;
        Qr.is(n) || Ht.is(n) ? i = n : r = n;
        var o, a;
        if (i === void 0 ? o = Oi.create(e, r) : (a = Ht.is(i) ? i : this._changeAnnotations.manage(i), o = Oi.create(e, r, a)), this._workspaceEdit.documentChanges.push(o), a !== void 0) return a;
      }, t;
    })();
    (function (t) {
      function e(r) {
        return {
          uri: r
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.string(i.uri);
      }
      t.is = n;
    })(hu || (hu = {}));
    (function (t) {
      function e(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.string(i.uri) && k.integer(i.version);
      }
      t.is = n;
    })(Tu || (Tu = {}));
    (function (t) {
      function e(r, i) {
        return {
          uri: r,
          version: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.string(i.uri) && (i.version === null || k.integer(i.version));
      }
      t.is = n;
    })(Io || (Io = {}));
    (function (t) {
      function e(r, i, o, a) {
        return {
          uri: r,
          languageId: i,
          version: o,
          text: a
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.string(i.uri) && k.string(i.languageId) && k.integer(i.version) && k.string(i.text);
      }
      t.is = n;
    })(bu || (bu = {}));
    (function (t) {
      t.PlainText = "plaintext", t.Markdown = "markdown";
      function e(n) {
        var r = n;
        return r === t.PlainText || r === t.Markdown;
      }
      t.is = e;
    })(os || (os = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return k.objectLiteral(n) && os.is(r.kind) && k.string(r.value);
      }
      t.is = e;
    })(Ni || (Ni = {}));
    (function (t) {
      t.Text = 1, t.Method = 2, t.Function = 3, t.Constructor = 4, t.Field = 5, t.Variable = 6, t.Class = 7, t.Interface = 8, t.Module = 9, t.Property = 10, t.Unit = 11, t.Value = 12, t.Enum = 13, t.Keyword = 14, t.Snippet = 15, t.Color = 16, t.File = 17, t.Reference = 18, t.Folder = 19, t.EnumMember = 20, t.Constant = 21, t.Struct = 22, t.Event = 23, t.Operator = 24, t.TypeParameter = 25;
    })(Cu || (Cu = {}));
    (function (t) {
      t.PlainText = 1, t.Snippet = 2;
    })(vu || (vu = {}));
    (function (t) {
      t.Deprecated = 1;
    })(Ru || (Ru = {}));
    (function (t) {
      function e(r, i, o) {
        return {
          newText: r,
          insert: i,
          replace: o
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && k.string(i.newText) && vt.is(i.insert) && vt.is(i.replace);
      }
      t.is = n;
    })(yu || (yu = {}));
    (function (t) {
      t.asIs = 1, t.adjustIndentation = 2;
    })(Ou || (Ou = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return r && (k.string(r.detail) || r.detail === void 0) && (k.string(r.description) || r.description === void 0);
      }
      t.is = e;
    })(Nu || (Nu = {}));
    (function (t) {
      function e(n) {
        return {
          label: n
        };
      }
      t.create = e;
    })(Iu || (Iu = {}));
    (function (t) {
      function e(n, r) {
        return {
          items: n || [],
          isIncomplete: !!r
        };
      }
      t.create = e;
    })(Au || (Au = {}));
    (function (t) {
      function e(r) {
        return r.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      t.fromPlainText = e;
      function n(r) {
        var i = r;
        return k.string(i) || k.objectLiteral(i) && k.string(i.language) && k.string(i.value);
      }
      t.is = n;
    })(Ao || (Ao = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return !!r && k.objectLiteral(r) && (Ni.is(r.contents) || Ao.is(r.contents) || k.typedArray(r.contents, Ao.is)) && (n.range === void 0 || vt.is(n.range));
      }
      t.is = e;
    })(Du || (Du = {}));
    (function (t) {
      function e(n, r) {
        return r ? {
          label: n,
          documentation: r
        } : {
          label: n
        };
      }
      t.create = e;
    })(wu || (wu = {}));
    (function (t) {
      function e(n, r) {
        for (var i = [], o = 2; o < arguments.length; o++) i[o - 2] = arguments[o];
        var a = {
          label: n
        };
        return k.defined(r) && (a.documentation = r), k.defined(i) ? a.parameters = i : a.parameters = [], a;
      }
      t.create = e;
    })(xu || (xu = {}));
    (function (t) {
      t.Text = 1, t.Read = 2, t.Write = 3;
    })(Mu || (Mu = {}));
    (function (t) {
      function e(n, r) {
        var i = {
          range: n
        };
        return k.number(r) && (i.kind = r), i;
      }
      t.create = e;
    })(Pu || (Pu = {}));
    (function (t) {
      t.File = 1, t.Module = 2, t.Namespace = 3, t.Package = 4, t.Class = 5, t.Method = 6, t.Property = 7, t.Field = 8, t.Constructor = 9, t.Enum = 10, t.Interface = 11, t.Function = 12, t.Variable = 13, t.Constant = 14, t.String = 15, t.Number = 16, t.Boolean = 17, t.Array = 18, t.Object = 19, t.Key = 20, t.Null = 21, t.EnumMember = 22, t.Struct = 23, t.Event = 24, t.Operator = 25, t.TypeParameter = 26;
    })(Lu || (Lu = {}));
    (function (t) {
      t.Deprecated = 1;
    })(ku || (ku = {}));
    (function (t) {
      function e(n, r, i, o, a) {
        var s = {
          name: n,
          kind: r,
          location: {
            uri: o,
            range: i
          }
        };
        return a && (s.containerName = a), s;
      }
      t.create = e;
    })(Fu || (Fu = {}));
    (function (t) {
      function e(n, r, i, o) {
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
      t.create = e;
    })(Uu || (Uu = {}));
    (function (t) {
      function e(r, i, o, a, s, c) {
        var l = {
          name: r,
          detail: i,
          kind: o,
          range: a,
          selectionRange: s
        };
        return c !== void 0 && (l.children = c), l;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && k.string(i.name) && k.number(i.kind) && vt.is(i.range) && vt.is(i.selectionRange) && (i.detail === void 0 || k.string(i.detail)) && (i.deprecated === void 0 || k.boolean(i.deprecated)) && (i.children === void 0 || Array.isArray(i.children)) && (i.tags === void 0 || Array.isArray(i.tags));
      }
      t.is = n;
    })(Bu || (Bu = {}));
    (function (t) {
      t.Empty = "", t.QuickFix = "quickfix", t.Refactor = "refactor", t.RefactorExtract = "refactor.extract", t.RefactorInline = "refactor.inline", t.RefactorRewrite = "refactor.rewrite", t.Source = "source", t.SourceOrganizeImports = "source.organizeImports", t.SourceFixAll = "source.fixAll";
    })(qu || (qu = {}));
    (function (t) {
      t.Invoked = 1, t.Automatic = 2;
    })(Do || (Do = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
          diagnostics: r
        };
        return i != null && (a.only = i), o != null && (a.triggerKind = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.typedArray(i.diagnostics, Oo.is) && (i.only === void 0 || k.typedArray(i.only, k.string)) && (i.triggerKind === void 0 || i.triggerKind === Do.Invoked || i.triggerKind === Do.Automatic);
      }
      t.is = n;
    })(Gu || (Gu = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
            title: r
          },
          s = !0;
        return typeof i == "string" ? (s = !1, a.kind = i) : Xr.is(i) ? a.command = i : a.edit = i, s && o !== void 0 && (a.kind = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i && k.string(i.title) && (i.diagnostics === void 0 || k.typedArray(i.diagnostics, Oo.is)) && (i.kind === void 0 || k.string(i.kind)) && (i.edit !== void 0 || i.command !== void 0) && (i.command === void 0 || Xr.is(i.command)) && (i.isPreferred === void 0 || k.boolean(i.isPreferred)) && (i.edit === void 0 || is.is(i.edit));
      }
      t.is = n;
    })(Yu || (Yu = {}));
    (function (t) {
      function e(r, i) {
        var o = {
          range: r
        };
        return k.defined(i) && (o.data = i), o;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && vt.is(i.range) && (k.undefined(i.command) || Xr.is(i.command));
      }
      t.is = n;
    })(Hu || (Hu = {}));
    (function (t) {
      function e(r, i) {
        return {
          tabSize: r,
          insertSpaces: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && k.uinteger(i.tabSize) && k.boolean(i.insertSpaces);
      }
      t.is = n;
    })(Vu || (Vu = {}));
    (function (t) {
      function e(r, i, o) {
        return {
          range: r,
          target: i,
          data: o
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && vt.is(i.range) && (k.undefined(i.target) || k.string(i.target));
      }
      t.is = n;
    })($u || ($u = {}));
    (function (t) {
      function e(r, i) {
        return {
          range: r,
          parent: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && vt.is(i.range) && (i.parent === void 0 || t.is(i.parent));
      }
      t.is = n;
    })(Wu || (Wu = {}));
    (function (t) {
      t.namespace = "namespace", t.type = "type", t.class = "class", t.enum = "enum", t.interface = "interface", t.struct = "struct", t.typeParameter = "typeParameter", t.parameter = "parameter", t.variable = "variable", t.property = "property", t.enumMember = "enumMember", t.event = "event", t.function = "function", t.method = "method", t.macro = "macro", t.keyword = "keyword", t.modifier = "modifier", t.comment = "comment", t.string = "string", t.number = "number", t.regexp = "regexp", t.operator = "operator", t.decorator = "decorator";
    })(zu || (zu = {}));
    (function (t) {
      t.declaration = "declaration", t.definition = "definition", t.readonly = "readonly", t.static = "static", t.deprecated = "deprecated", t.abstract = "abstract", t.async = "async", t.modification = "modification", t.documentation = "documentation", t.defaultLibrary = "defaultLibrary";
    })(Ku || (Ku = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return k.objectLiteral(r) && (r.resultId === void 0 || typeof r.resultId == "string") && Array.isArray(r.data) && (r.data.length === 0 || typeof r.data[0] == "number");
      }
      t.is = e;
    })(Qu || (Qu = {}));
    (function (t) {
      function e(r, i) {
        return {
          range: r,
          text: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i != null && vt.is(i.range) && k.string(i.text);
      }
      t.is = n;
    })(Xu || (Xu = {}));
    (function (t) {
      function e(r, i, o) {
        return {
          range: r,
          variableName: i,
          caseSensitiveLookup: o
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i != null && vt.is(i.range) && k.boolean(i.caseSensitiveLookup) && (k.string(i.variableName) || i.variableName === void 0);
      }
      t.is = n;
    })(Zu || (Zu = {}));
    (function (t) {
      function e(r, i) {
        return {
          range: r,
          expression: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return i != null && vt.is(i.range) && (k.string(i.expression) || i.expression === void 0);
      }
      t.is = n;
    })(ju || (ju = {}));
    (function (t) {
      function e(r, i) {
        return {
          frameId: r,
          stoppedLocation: i
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.defined(i) && vt.is(r.stoppedLocation);
      }
      t.is = n;
    })(Ju || (Ju = {}));
    (function (t) {
      t.Type = 1, t.Parameter = 2;
      function e(n) {
        return n === 1 || n === 2;
      }
      t.is = e;
    })(as || (as = {}));
    (function (t) {
      function e(r) {
        return {
          value: r
        };
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && (i.tooltip === void 0 || k.string(i.tooltip) || Ni.is(i.tooltip)) && (i.location === void 0 || yo.is(i.location)) && (i.command === void 0 || Xr.is(i.command));
      }
      t.is = n;
    })(ss || (ss = {}));
    (function (t) {
      function e(r, i, o) {
        var a = {
          position: r,
          label: i
        };
        return o !== void 0 && (a.kind = o), a;
      }
      t.create = e;
      function n(r) {
        var i = r;
        return k.objectLiteral(i) && Dn.is(i.position) && (k.string(i.label) || k.typedArray(i.label, ss.is)) && (i.kind === void 0 || as.is(i.kind)) && i.textEdits === void 0 || k.typedArray(i.textEdits, er.is) && (i.tooltip === void 0 || k.string(i.tooltip) || Ni.is(i.tooltip)) && (i.paddingLeft === void 0 || k.boolean(i.paddingLeft)) && (i.paddingRight === void 0 || k.boolean(i.paddingRight));
      }
      t.is = n;
    })(e_ || (e_ = {}));
    (function (t) {
      function e(n) {
        var r = n;
        return k.objectLiteral(r) && ts.is(r.uri) && k.string(r.name);
      }
      t.is = e;
    })(t_ || (t_ = {}));
    TP = [`
`, `\r
`, "\r"];
    (function (t) {
      function e(o, a, s, c) {
        return new bP(o, a, s, c);
      }
      t.create = e;
      function n(o) {
        var a = o;
        return !!(k.defined(a) && k.string(a.uri) && (k.undefined(a.languageId) || k.string(a.languageId)) && k.uinteger(a.lineCount) && k.func(a.getText) && k.func(a.positionAt) && k.func(a.offsetAt));
      }
      t.is = n;
      function r(o, a) {
        for (var s = o.getText(), c = i(a, function (g, S) {
            var T = g.range.start.line - S.range.start.line;
            return T === 0 ? g.range.start.character - S.range.start.character : T;
          }), l = s.length, d = c.length - 1; d >= 0; d--) {
          var _ = c[d],
            u = o.offsetAt(_.range.start),
            p = o.offsetAt(_.range.end);
          if (p <= l) s = s.substring(0, u) + _.newText + s.substring(p, s.length);else throw new Error("Overlapping edit");
          l = u;
        }
        return s;
      }
      t.applyEdits = r;
      function i(o, a) {
        if (o.length <= 1) return o;
        var s = o.length / 2 | 0,
          c = o.slice(0, s),
          l = o.slice(s);
        i(c, a), i(l, a);
        for (var d = 0, _ = 0, u = 0; d < c.length && _ < l.length;) {
          var p = a(c[d], l[_]);
          p <= 0 ? o[u++] = c[d++] : o[u++] = l[_++];
        }
        for (; d < c.length;) o[u++] = c[d++];
        for (; _ < l.length;) o[u++] = l[_++];
        return o;
      }
    })(n_ || (n_ = {}));
    bP = (function () {
      function t(e, n, r, i) {
        this._uri = e, this._languageId = n, this._version = r, this._content = i, this._lineOffsets = void 0;
      }
      return Object.defineProperty(t.prototype, "uri", {
        get: function () {
          return this._uri;
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(t.prototype, "languageId", {
        get: function () {
          return this._languageId;
        },
        enumerable: !1,
        configurable: !0
      }), Object.defineProperty(t.prototype, "version", {
        get: function () {
          return this._version;
        },
        enumerable: !1,
        configurable: !0
      }), t.prototype.getText = function (e) {
        if (e) {
          var n = this.offsetAt(e.start),
            r = this.offsetAt(e.end);
          return this._content.substring(n, r);
        }
        return this._content;
      }, t.prototype.update = function (e, n) {
        this._content = e.text, this._version = n, this._lineOffsets = void 0;
      }, t.prototype.getLineOffsets = function () {
        if (this._lineOffsets === void 0) {
          for (var e = [], n = this._content, r = !0, i = 0; i < n.length; i++) {
            r && (e.push(i), r = !1);
            var o = n.charAt(i);
            r = o === "\r" || o === `
`, o === "\r" && i + 1 < n.length && n.charAt(i + 1) === `
` && i++;
          }
          r && n.length > 0 && e.push(n.length), this._lineOffsets = e;
        }
        return this._lineOffsets;
      }, t.prototype.positionAt = function (e) {
        e = Math.max(Math.min(e, this._content.length), 0);
        var n = this.getLineOffsets(),
          r = 0,
          i = n.length;
        if (i === 0) return Dn.create(0, e);
        for (; r < i;) {
          var o = Math.floor((r + i) / 2);
          n[o] > e ? i = o : r = o + 1;
        }
        var a = r - 1;
        return Dn.create(a, e - n[a]);
      }, t.prototype.offsetAt = function (e) {
        var n = this.getLineOffsets();
        if (e.line >= n.length) return this._content.length;
        if (e.line < 0) return 0;
        var r = n[e.line],
          i = e.line + 1 < n.length ? n[e.line + 1] : this._content.length;
        return Math.max(Math.min(r + e.character, i), r);
      }, Object.defineProperty(t.prototype, "lineCount", {
        get: function () {
          return this.getLineOffsets().length;
        },
        enumerable: !1,
        configurable: !0
      }), t;
    })();
    (function (t) {
      var e = Object.prototype.toString;
      function n(p) {
        return typeof p < "u";
      }
      t.defined = n;
      function r(p) {
        return typeof p > "u";
      }
      t.undefined = r;
      function i(p) {
        return p === !0 || p === !1;
      }
      t.boolean = i;
      function o(p) {
        return e.call(p) === "[object String]";
      }
      t.string = o;
      function a(p) {
        return e.call(p) === "[object Number]";
      }
      t.number = a;
      function s(p, g, S) {
        return e.call(p) === "[object Number]" && g <= p && p <= S;
      }
      t.numberRange = s;
      function c(p) {
        return e.call(p) === "[object Number]" && -2147483648 <= p && p <= 2147483647;
      }
      t.integer = c;
      function l(p) {
        return e.call(p) === "[object Number]" && 0 <= p && p <= 2147483647;
      }
      t.uinteger = l;
      function d(p) {
        return e.call(p) === "[object Function]";
      }
      t.func = d;
      function _(p) {
        return p !== null && typeof p == "object";
      }
      t.objectLiteral = _;
      function u(p, g) {
        return Array.isArray(p) && p.every(g);
      }
      t.typedArray = u;
    })(k || (k = {}));
  });