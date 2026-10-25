function ph1(t) {
  return t && st.isUri(t.uri) && zt.isIRange(t.range) && (zt.isIRange(t.originSelectionRange) || zt.isIRange(t.targetSelectionRange));
}
function Gnh(t, e) {
  return D(882, null, t, vXo[e]);
}
var bAr,
  D8,
  K_,
  x_n,
  mli,
  fli,
  gli,
  g1t,
  iRe,
  qnh,
  A_n,
  vli,
  dHe,
  R_n,
  YN,
  vXo,
  yAr,
  hHe,
  v1t,
  foe,
  _Xo,
  _li,
  SAr,
  kAr,
  bXo,
  HI,
  Tnt,
  X7t,
  yXo,
  Ey = L({
    "languages.js"() {
      "use strict";

      E(), vs(), Sn(), $j(), Js(), hh1(), Lt(), bAr = class {
        constructor(t, e) {
          this.tokens = t, this.endState = e, this._encodedTokenizationResultBrand = void 0;
        }
      }, D8 = (t => (t[t.Increase = 0] = "Increase", t[t.Decrease = 1] = "Decrease", t))(D8 || {}), K_ = (t => (t[t.Method = 0] = "Method", t[t.Function = 1] = "Function", t[t.Constructor = 2] = "Constructor", t[t.Field = 3] = "Field", t[t.Variable = 4] = "Variable", t[t.Class = 5] = "Class", t[t.Struct = 6] = "Struct", t[t.Interface = 7] = "Interface", t[t.Module = 8] = "Module", t[t.Property = 9] = "Property", t[t.Event = 10] = "Event", t[t.Operator = 11] = "Operator", t[t.Unit = 12] = "Unit", t[t.Value = 13] = "Value", t[t.Constant = 14] = "Constant", t[t.Enum = 15] = "Enum", t[t.EnumMember = 16] = "EnumMember", t[t.Keyword = 17] = "Keyword", t[t.Text = 18] = "Text", t[t.Color = 19] = "Color", t[t.File = 20] = "File", t[t.Reference = 21] = "Reference", t[t.Customcolor = 22] = "Customcolor", t[t.Folder = 23] = "Folder", t[t.TypeParameter = 24] = "TypeParameter", t[t.User = 25] = "User", t[t.Issue = 26] = "Issue", t[t.Snippet = 27] = "Snippet", t))(K_ || {}), (t => {
        const e = new Map();
        e.set(0, yt.symbolMethod), e.set(1, yt.symbolFunction), e.set(2, yt.symbolConstructor), e.set(3, yt.symbolField), e.set(4, yt.symbolVariable), e.set(5, yt.symbolClass), e.set(6, yt.symbolStruct), e.set(7, yt.symbolInterface), e.set(8, yt.symbolModule), e.set(9, yt.symbolProperty), e.set(10, yt.symbolEvent), e.set(11, yt.symbolOperator), e.set(12, yt.symbolUnit), e.set(13, yt.symbolValue), e.set(15, yt.symbolEnum), e.set(14, yt.symbolConstant), e.set(15, yt.symbolEnum), e.set(16, yt.symbolEnumMember), e.set(17, yt.symbolKeyword), e.set(27, yt.symbolSnippet), e.set(18, yt.symbolText), e.set(19, yt.symbolColor), e.set(20, yt.symbolFile), e.set(21, yt.symbolReference), e.set(22, yt.symbolCustomColor), e.set(23, yt.symbolFolder), e.set(24, yt.symbolTypeParameter), e.set(25, yt.account), e.set(26, yt.issues);
        function n(o) {
          let a = e.get(o);
          return a || (console.info("No codicon found for CompletionItemKind " + o), a = yt.symbolProperty), a;
        }
        t.toIcon = n;
        function i(o) {
          switch (o) {
            case 0:
              return D(828, null);
            case 1:
              return D(829, null);
            case 2:
              return D(830, null);
            case 3:
              return D(831, null);
            case 4:
              return D(832, null);
            case 5:
              return D(833, null);
            case 6:
              return D(834, null);
            case 7:
              return D(835, null);
            case 8:
              return D(836, null);
            case 9:
              return D(837, null);
            case 10:
              return D(838, null);
            case 11:
              return D(839, null);
            case 12:
              return D(840, null);
            case 13:
              return D(841, null);
            case 14:
              return D(842, null);
            case 15:
              return D(843, null);
            case 16:
              return D(844, null);
            case 17:
              return D(845, null);
            case 18:
              return D(846, null);
            case 19:
              return D(847, null);
            case 20:
              return D(848, null);
            case 21:
              return D(849, null);
            case 22:
              return D(850, null);
            case 23:
              return D(851, null);
            case 24:
              return D(852, null);
            case 25:
              return D(853, null);
            case 26:
              return D(854, null);
            case 27:
              return D(855, null);
            default:
              return "";
          }
        }
        t.toLabel = i;
        const r = new Map();
        r.set("method", 0), r.set("function", 1), r.set("constructor", 2), r.set("field", 3), r.set("variable", 4), r.set("class", 5), r.set("struct", 6), r.set("interface", 7), r.set("module", 8), r.set("property", 9), r.set("event", 10), r.set("operator", 11), r.set("unit", 12), r.set("value", 13), r.set("constant", 14), r.set("enum", 15), r.set("enum-member", 16), r.set("enumMember", 16), r.set("keyword", 17), r.set("snippet", 27), r.set("text", 18), r.set("color", 19), r.set("file", 20), r.set("reference", 21), r.set("customcolor", 22), r.set("folder", 23), r.set("type-parameter", 24), r.set("typeParameter", 24), r.set("account", 25), r.set("issue", 26);
        function s(o, a) {
          let l = r.get(o);
          return typeof l > "u" && !a && (l = 9), l;
        }
        t.fromString = s;
      })(x_n || (x_n = {})), mli = (t => (t[t.Deprecated = 1] = "Deprecated", t))(mli || {}), fli = (t => (t[t.None = 0] = "None", t[t.KeepWhitespace = 1] = "KeepWhitespace", t[t.InsertAsSnippet = 4] = "InsertAsSnippet", t))(fli || {}), gli = (t => (t[t.Word = 0] = "Word", t[t.Line = 1] = "Line", t[t.Suggest = 2] = "Suggest", t))(gli || {}), g1t = (t => (t[t.Invoke = 0] = "Invoke", t[t.TriggerCharacter = 1] = "TriggerCharacter", t[t.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", t))(g1t || {}), iRe = (t => (t[t.Automatic = 0] = "Automatic", t[t.Explicit = 1] = "Explicit", t))(iRe || {}), qnh = class {
        constructor(t, e, n, i) {
          this.range = t, this.text = e, this.completionKind = n, this.isSnippetText = i;
        }
        equals(t) {
          return zt.lift(this.range).equalsRange(t.range) && this.text === t.text && this.completionKind === t.completionKind && this.isSnippetText === t.isSnippetText;
        }
      }, A_n = (t => (t[t.Invoke = 1] = "Invoke", t[t.Auto = 2] = "Auto", t))(A_n || {}), vli = (t => (t[t.Automatic = 0] = "Automatic", t[t.PasteAs = 1] = "PasteAs", t))(vli || {}), dHe = (t => (t[t.Invoke = 1] = "Invoke", t[t.TriggerCharacter = 2] = "TriggerCharacter", t[t.ContentChange = 3] = "ContentChange", t))(dHe || {}), R_n = (t => (t[t.Text = 0] = "Text", t[t.Read = 1] = "Read", t[t.Write = 2] = "Write", t))(R_n || {}), YN = (t => (t[t.File = 0] = "File", t[t.Module = 1] = "Module", t[t.Namespace = 2] = "Namespace", t[t.Package = 3] = "Package", t[t.Class = 4] = "Class", t[t.Method = 5] = "Method", t[t.Property = 6] = "Property", t[t.Field = 7] = "Field", t[t.Constructor = 8] = "Constructor", t[t.Enum = 9] = "Enum", t[t.Interface = 10] = "Interface", t[t.Function = 11] = "Function", t[t.Variable = 12] = "Variable", t[t.Constant = 13] = "Constant", t[t.String = 14] = "String", t[t.Number = 15] = "Number", t[t.Boolean = 16] = "Boolean", t[t.Array = 17] = "Array", t[t.Object = 18] = "Object", t[t.Key = 19] = "Key", t[t.Null = 20] = "Null", t[t.EnumMember = 21] = "EnumMember", t[t.Struct = 22] = "Struct", t[t.Event = 23] = "Event", t[t.Operator = 24] = "Operator", t[t.TypeParameter = 25] = "TypeParameter", t))(YN || {}), vXo = {
        17: D(856, null),
        16: D(857, null),
        4: D(858, null),
        13: D(859, null),
        8: D(860, null),
        9: D(861, null),
        21: D(862, null),
        23: D(863, null),
        7: D(864, null),
        0: D(865, null),
        11: D(866, null),
        10: D(867, null),
        19: D(868, null),
        5: D(869, null),
        1: D(870, null),
        2: D(871, null),
        20: D(872, null),
        15: D(873, null),
        18: D(874, null),
        24: D(875, null),
        3: D(876, null),
        6: D(877, null),
        14: D(878, null),
        22: D(879, null),
        25: D(880, null),
        12: D(881, null)
      }, yAr = (t => (t[t.Deprecated = 1] = "Deprecated", t))(yAr || {}), (t => {
        const e = new Map();
        e.set(0, yt.symbolFile), e.set(1, yt.symbolModule), e.set(2, yt.symbolNamespace), e.set(3, yt.symbolPackage), e.set(4, yt.symbolClass), e.set(5, yt.symbolMethod), e.set(6, yt.symbolProperty), e.set(7, yt.symbolField), e.set(8, yt.symbolConstructor), e.set(9, yt.symbolEnum), e.set(10, yt.symbolInterface), e.set(11, yt.symbolFunction), e.set(12, yt.symbolVariable), e.set(13, yt.symbolConstant), e.set(14, yt.symbolString), e.set(15, yt.symbolNumber), e.set(16, yt.symbolBoolean), e.set(17, yt.symbolArray), e.set(18, yt.symbolObject), e.set(19, yt.symbolKey), e.set(20, yt.symbolNull), e.set(21, yt.symbolEnumMember), e.set(22, yt.symbolStruct), e.set(23, yt.symbolEvent), e.set(24, yt.symbolOperator), e.set(25, yt.symbolTypeParameter);
        function n(s) {
          let o = e.get(s);
          return o || (console.info("No codicon found for SymbolKind " + s), o = yt.symbolProperty), o;
        }
        t.toIcon = n;
        const i = new Map();
        i.set(0, 20), i.set(1, 8), i.set(2, 8), i.set(3, 8), i.set(4, 5), i.set(5, 0), i.set(6, 9), i.set(7, 3), i.set(8, 2), i.set(9, 15), i.set(10, 7), i.set(11, 1), i.set(12, 4), i.set(13, 14), i.set(14, 18), i.set(15, 13), i.set(16, 13), i.set(17, 13), i.set(18, 13), i.set(19, 17), i.set(20, 13), i.set(21, 16), i.set(22, 6), i.set(23, 10), i.set(24, 11), i.set(25, 24);
        function r(s) {
          let o = i.get(s);
          return o === void 0 && (console.info("No completion kind found for SymbolKind " + s), o = 20), o;
        }
        t.toCompletionKind = r;
      })(hHe || (hHe = {})), v1t = class _ir {
        constructor(e) {
          this.value = e;
        }
        static fromValue(e) {
          switch (e) {
            case "comment":
              return _ir.Comment;
            case "imports":
              return _ir.Imports;
            case "region":
              return _ir.Region;
          }
          return new _ir(e);
        }
      }, v1t.Comment = new v1t("comment"), v1t.Imports = new v1t("imports"), v1t.Region = new v1t("region"), foe = v1t, _Xo = (t => (t[t.AIGenerated = 1] = "AIGenerated", t))(_Xo || {}), _li = (t => (t[t.Invoke = 0] = "Invoke", t[t.Automatic = 1] = "Automatic", t))(_li || {}), (t => {
        function e(n) {
          return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
        }
        t.is = e;
      })(SAr || (SAr = {})), kAr = (t => (t[t.Type = 1] = "Type", t[t.Parameter = 2] = "Parameter", t))(kAr || {}), bXo = class {
        constructor(t) {
          this.createSupport = t, this._tokenizationSupport = null;
        }
        dispose() {
          this._tokenizationSupport && this._tokenizationSupport.then(t => {
            t && t.dispose();
          });
        }
        get tokenizationSupport() {
          return this._tokenizationSupport || (this._tokenizationSupport = this.createSupport()), this._tokenizationSupport;
        }
      }, HI = new gXo(), Tnt = new gXo(), X7t = (t => (t[t.None = 0] = "None", t[t.Option = 1] = "Option", t[t.Default = 2] = "Default", t[t.Preferred = 3] = "Preferred", t))(X7t || {}), yXo = (t => (t[t.Invoke = 0] = "Invoke", t[t.Automatic = 1] = "Automatic", t))(yXo || {});
    }
  });
function SXo(t, e) {
  const n = new Uint32Array(2);
  return n[0] = 0, n[1] = (t << 0 | 0 | 0 | 32768 | 2 << 24) >>> 0, new bAr(n, e === null ? kXo : e);
}
var kXo,
  wXo = L({
    "nullTokenize.js"() {
      "use strict";

      E(), Ey(), kXo = new class {
        clone() {
          return this;
        }
        equals(t) {
          return this === t;
        }
      }();
    }
  });
function mh1(t, e) {
  const n = [];
  for (let i = 0; i < t; i++) n[i] = e;
  return n;
}
var znh,
  fh1 = L({
    "fixedArray.js"() {
      "use strict";

      E(), ho(), znh = class {
        constructor(t) {
          this._default = t, this._store = [];
        }
        get(t) {
          return t < this._store.length ? this._store[t] : this._default;
        }
        set(t, e) {
          for (; t >= this._store.length;) this._store[this._store.length] = this._default;
          this._store[t] = e;
        }
        replace(t, e, n) {
          if (t >= this._store.length) return;
          if (e === 0) {
            this.insert(t, n);
            return;
          } else if (n === 0) {
            this.delete(t, e);
            return;
          }
          const i = this._store.slice(0, t),
            r = this._store.slice(t + e),
            s = mh1(n, this._default);
          this._store = i.concat(s, r);
        }
        delete(t, e) {
          e === 0 || t >= this._store.length || this._store.splice(t, e);
        }
        insert(t, e) {
          if (e === 0 || t >= this._store.length) return;
          const n = [];
          for (let i = 0; i < e; i++) n[i] = this._default;
          this._store = uei(this._store, t, n);
        }
      };
    }
  });
function Ent(t) {
  return t instanceof Uint32Array ? t : new Uint32Array(t);
}
var pHe,
  Zte,
  Vnh = L({
    "contiguousTokensEditing.js"() {
      "use strict";

      E(), AY(), pHe = new Uint32Array(0).buffer, Zte = class Rgu {
        static deleteBeginning(e, n) {
          return e === null || e === pHe ? e : Rgu.delete(e, 0, n);
        }
        static deleteEnding(e, n) {
          if (e === null || e === pHe) return e;
          const i = Ent(e),
            r = i[i.length - 2];
          return Rgu.delete(e, n, r);
        }
        static delete(e, n, i) {
          if (e === null || e === pHe || n === i) return e;
          const r = Ent(e),
            s = r.length >>> 1;
          if (n === 0 && r[r.length - 2] === i) return pHe;
          const o = _D.findIndexInTokensArray(r, n),
            a = o > 0 ? r[o - 1 << 1] : 0,
            l = r[o << 1];
          if (i < l) {
            const p = i - n;
            for (let f = o; f < s; f++) r[f << 1] -= p;
            return e;
          }
          let c, u;
          a !== n ? (r[o << 1] = n, c = o + 1 << 1, u = n) : (c = o << 1, u = a);
          const d = i - n;
          for (let p = o + 1; p < s; p++) {
            const f = r[p << 1] - d;
            f > u && (r[c++] = f, r[c++] = r[(p << 1) + 1], u = f);
          }
          if (c === r.length) return e;
          const h = new Uint32Array(c);
          return h.set(r.subarray(0, c), 0), h.buffer;
        }
        static append(e, n) {
          if (n === pHe) return e;
          if (e === pHe) return n;
          if (e === null) return e;
          if (n === null) return null;
          const i = Ent(e),
            r = Ent(n),
            s = r.length >>> 1,
            o = new Uint32Array(i.length + r.length);
          o.set(i, 0);
          let a = i.length;
          const l = i[i.length - 2];
          for (let c = 0; c < s; c++) o[a++] = r[c << 1] + l, o[a++] = r[(c << 1) + 1];
          return o.buffer;
        }
        static insert(e, n, i) {
          if (e === null || e === pHe) return e;
          const r = Ent(e),
            s = r.length >>> 1;
          let o = _D.findIndexInTokensArray(r, n);
          o > 0 && r[o - 1 << 1] === n && o--;
          for (let a = o; a < s; a++) r[a << 1] += i;
          return e;
        }
      };
    }
  }),
  CXo,
  gh1 = L({
    "contiguousMultilineTokens.js"() {
      "use strict";

      E(), ho(), za(), qc(), o1t(), Vnh(), yD(), CXo = class acy {
        static deserialize(e, n, i) {
          const r = new Uint32Array(e.buffer),
            s = Ose(e, n);
          n += 4;
          const o = Ose(e, n);
          n += 4;
          const a = [];
          for (let l = 0; l < o; l++) {
            const c = Ose(e, n);
            n += 4, a.push(r.subarray(n / 4, n / 4 + c / 4)), n += c;
          }
          return i.push(new acy(s, a)), n;
        }
        get startLineNumber() {
          return this._startLineNumber;
        }
        get endLineNumber() {
          return this._startLineNumber + this._tokens.length - 1;
        }
        constructor(e, n) {
          this._startLineNumber = e, this._tokens = n;
        }
        getLineRange() {
          return new md(this._startLineNumber, this._startLineNumber + this._tokens.length);
        }
        getLineTokens(e) {
          return this._tokens[e - this._startLineNumber];
        }
        appendLineTokens(e) {
          this._tokens.push(e);
        }
        serializeSize() {
          let e = 0;
          e += 4, e += 4;
          for (let n = 0; n < this._tokens.length; n++) {
            const i = this._tokens[n];
            if (!(i instanceof Uint32Array)) throw new Error("Not supported!");
            e += 4, e += i.byteLength;
          }
          return e;
        }
        serialize(e, n) {
          Fse(e, this._startLineNumber, n), n += 4, Fse(e, this._tokens.length, n), n += 4;
          for (let i = 0; i < this._tokens.length; i++) {
            const r = this._tokens[i];
            if (!(r instanceof Uint32Array)) throw new Error("Not supported!");
            Fse(e, r.byteLength, n), n += 4, e.set(new Uint8Array(r.buffer), n), n += r.byteLength;
          }
          return n;
        }
        applyEdit(e, n) {
          const [i, r] = s1t(n);
          this._acceptDeleteRange(e), this._acceptInsertText(new rr(e.startLineNumber, e.startColumn), i, r);
        }
        _acceptDeleteRange(e) {
          if (e.startLineNumber === e.endLineNumber && e.startColumn === e.endColumn) return;
          const n = e.startLineNumber - this._startLineNumber,
            i = e.endLineNumber - this._startLineNumber;
          if (i < 0) {
            const r = i - n;
            this._startLineNumber -= r;
            return;
          }
          if (!(n >= this._tokens.length)) {
            if (n < 0 && i >= this._tokens.length) {
              this._startLineNumber = 0, this._tokens = [];
              return;
            }
            if (n === i) {
              this._tokens[n] = Zte.delete(this._tokens[n], e.startColumn - 1, e.endColumn - 1);
              return;
            }
            if (n >= 0) {
              if (this._tokens[n] = Zte.deleteEnding(this._tokens[n], e.startColumn - 1), i < this._tokens.length) {
                const r = Zte.deleteBeginning(this._tokens[i], e.endColumn - 1);
                this._tokens[n] = Zte.append(this._tokens[n], r), this._tokens.splice(n + 1, i - n);
              } else this._tokens[n] = Zte.append(this._tokens[n], null), this._tokens = this._tokens.slice(0, n + 1);
            } else {
              const r = -n;
              this._startLineNumber -= r, this._tokens[i] = Zte.deleteBeginning(this._tokens[i], e.endColumn - 1), this._tokens = this._tokens.slice(i);
            }
          }
        }
        _acceptInsertText(e, n, i) {
          if (n === 0 && i === 0) return;
          const r = e.lineNumber - this._startLineNumber;
          if (r < 0) {
            this._startLineNumber += n;
            return;
          }
          if (!(r >= this._tokens.length)) {
            if (n === 0) {
              this._tokens[r] = Zte.insert(this._tokens[r], e.column - 1, i);
              return;
            }
            this._tokens[r] = Zte.deleteEnding(this._tokens[r], e.column - 1), this._tokens[r] = Zte.insert(this._tokens[r], e.column - 1, i), this._insertLines(e.lineNumber, n);
          }
        }
        _insertLines(e, n) {
          if (n === 0) return;
          const i = [];
          for (let r = 0; r < n; r++) i[r] = null;
          this._tokens = uei(this._tokens, e, i);
        }
      };
    }
  }),
  P_n,
  TXo = L({
    "contiguousMultilineTokensBuilder.js"() {
      "use strict";

      E(), za(), gh1(), P_n = class {
        static deserialize(t) {
          let e = 0;
          const n = Ose(t, e);
          e += 4;
          const i = [];
          for (let r = 0; r < n; r++) e = CXo.deserialize(t, e, i);
          return i;
        }
        constructor() {
          this._tokens = [];
        }
        add(t, e) {
          if (this._tokens.length > 0) {
            const n = this._tokens[this._tokens.length - 1];
            if (n.endLineNumber + 1 === t) {
              n.appendLineTokens(e);
              return;
            }
          }
          this._tokens.push(new CXo(t, [e]));
        }
        finalize() {
          return this._tokens;
        }
        serialize() {
          const t = this._serializeSize(),
            e = new Uint8Array(t);
          return this._serialize(e), e;
        }
        _serializeSize() {
          let t = 0;
          t += 4;
          for (let e = 0; e < this._tokens.length; e++) t += this._tokens[e].serializeSize();
          return t;
        }
        _serialize(t) {
          let e = 0;
          Fse(t, this._tokens.length, e), e += 4;
          for (let n = 0; n < this._tokens.length; n++) e = this._tokens[n].serialize(t, e);
        }
      };
    }
  });
function Knh(t, e, n) {
  let i = t.getLineFirstNonWhitespaceColumn(e);
  const r = [];
  let s = null;
  for (let o = e - 1; i > 1 && o >= 1; o--) {
    const a = t.getLineFirstNonWhitespaceColumn(o);
    if (a !== 0 && a < i && (r.push(t.getLineContent(o)), i = a, s = n?.getStartState(o), s)) break;
  }
  return r.reverse(), {
    likelyRelevantLines: r,
    initialState: s ?? void 0
  };
}
function bli(t, e, n, i, r, s) {
  let o = null;
  if (n) try {
    o = n.tokenizeEncoded(i, r, s.clone());
  } catch (a) {
    Sr(a);
  }
  return o || (o = SXo(t.encodeLanguageId(e), s)), _D.convertToEndOffset(o.tokens, i.length), o;
}
var Ynh,
  Xnh,
  wAr,
  EXo,
  Qnh,
  Znh,
  IXo = L({
    "textModelTokens.js"() {
      "use strict";

      E(), Xn(), bi(), Ri(), GN(), o1t(), yD(), $3(), wXo(), fh1(), TXo(), AY(), Ynh = class {
        constructor(t, e) {
          this.tokenizationSupport = e, this.initialState = this.tokenizationSupport.getInitialState(), this.store = new wAr(t);
        }
        getStartState(t) {
          return this.store.getStartState(t, this.initialState);
        }
        getFirstInvalidLine() {
          return this.store.getFirstInvalidLine(this.initialState);
        }
      }, Xnh = class extends Ynh {
        constructor(t, e, n, i) {
          super(t, e), this._textModel = n, this._languageIdCodec = i;
        }
        updateTokensUntilLine(t, e) {
          const n = this._textModel.getLanguageId();
          for (;;) {
            const i = this.getFirstInvalidLine();
            if (!i || i.lineNumber > e) break;
            const r = this._textModel.getLineContent(i.lineNumber),
              s = bli(this._languageIdCodec, n, this.tokenizationSupport, r, !0, i.startState);
            t.add(i.lineNumber, s.tokens), this.store.setEndState(i.lineNumber, s.endState);
          }
        }
        getTokenTypeIfInsertingCharacter(t, e) {
          const n = this.getStartState(t.lineNumber);
          if (!n) return 0;
          const i = this._textModel.getLanguageId(),
            r = this._textModel.getLineContent(t.lineNumber),
            s = r.substring(0, t.column - 1) + e + r.substring(t.column - 1),
            o = bli(this._languageIdCodec, i, this.tokenizationSupport, s, !0, n),
            a = new _D(o.tokens, s, this._languageIdCodec);
          if (a.getCount() === 0) return 0;
          const l = a.findTokenIndexAtOffset(t.column - 1);
          return a.getStandardTokenType(l);
        }
        tokenizeLinesAt(t, e) {
          const n = this.getStartState(t);
          if (!n) return null;
          const i = this._textModel.getLanguageId(),
            r = [];
          let s = n;
          for (const o of e) {
            const a = bli(this._languageIdCodec, i, this.tokenizationSupport, o, !0, s);
            r.push(new _D(a.tokens, o, this._languageIdCodec)), s = a.endState;
          }
          return r;
        }
        hasAccurateTokensForLine(t) {
          const e = this.store.getFirstInvalidEndStateLineNumberOrMax();
          return t < e;
        }
        isCheapToTokenize(t) {
          const e = this.store.getFirstInvalidEndStateLineNumberOrMax();
          return t < e || t === e && this._textModel.getLineLength(t) < 2048;
        }
        tokenizeHeuristically(t, e, n) {
          if (n <= this.store.getFirstInvalidEndStateLineNumberOrMax()) return {
            heuristicTokens: !1
          };
          if (e <= this.store.getFirstInvalidEndStateLineNumberOrMax()) return this.updateTokensUntilLine(t, n), {
            heuristicTokens: !1
          };
          let i = this.guessStartState(e);
          const r = this._textModel.getLanguageId();
          for (let s = e; s <= n; s++) {
            const o = this._textModel.getLineContent(s),
              a = bli(this._languageIdCodec, r, this.tokenizationSupport, o, !0, i);
            t.add(s, a.tokens), i = a.endState;
          }
          return {
            heuristicTokens: !0
          };
        }
        guessStartState(t) {
          let {
            likelyRelevantLines: e,
            initialState: n
          } = Knh(this._textModel, t, this);
          n || (n = this.tokenizationSupport.getInitialState());
          const i = this._textModel.getLanguageId();
          let r = n;
          for (const s of e) r = bli(this._languageIdCodec, i, this.tokenizationSupport, s, !1, r).endState;
          return r;
        }
      }, wAr = class {
        constructor(t) {
          this.lineCount = t, this._tokenizationStateStore = new EXo(), this._invalidEndStatesLineNumbers = new Qnh(), this._invalidEndStatesLineNumbers.addRange(new km(1, t + 1));
        }
        getEndState(t) {
          return this._tokenizationStateStore.getEndState(t);
        }
        setEndState(t, e) {
          if (!e) throw new Ph("Cannot set null/undefined state");
          this._invalidEndStatesLineNumbers.delete(t);
          const n = this._tokenizationStateStore.setEndState(t, e);
          return n && t < this.lineCount && this._invalidEndStatesLineNumbers.addRange(new km(t + 1, t + 2)), n;
        }
        acceptChange(t, e) {
          this.lineCount += e - t.length, this._tokenizationStateStore.acceptChange(t, e), this._invalidEndStatesLineNumbers.addRangeAndResize(new km(t.startLineNumber, t.endLineNumberExclusive), e);
        }
        acceptChanges(t) {
          for (const e of t) {
            const [n] = Jai(e);
            this.acceptChange(new md(e.range.startLineNumber, e.range.endLineNumber + 1), n + 1);
          }
        }
        invalidateEndStateRange(t) {
          this._invalidEndStatesLineNumbers.addRange(new km(t.startLineNumber, t.endLineNumberExclusive));
        }
        getFirstInvalidEndStateLineNumber() {
          return this._invalidEndStatesLineNumbers.min;
        }
        getFirstInvalidEndStateLineNumberOrMax() {
          return this.getFirstInvalidEndStateLineNumber() || Number.MAX_SAFE_INTEGER;
        }
        allStatesValid() {
          return this._invalidEndStatesLineNumbers.min === null;
        }
        getStartState(t, e) {
          return t === 1 ? e : this.getEndState(t - 1);
        }
        getFirstInvalidLine(t) {
          const e = this.getFirstInvalidEndStateLineNumber();
          if (e === null) return null;
          const n = this.getStartState(e, t);
          if (!n) throw new Ph("Start state must be defined");
          return {
            lineNumber: e,
            startState: n
          };
        }
      }, EXo = class {
        constructor() {
          this._lineEndStates = new znh(null);
        }
        getEndState(t) {
          return this._lineEndStates.get(t);
        }
        setEndState(t, e) {
          const n = this._lineEndStates.get(t);
          return n && n.equals(e) ? !1 : (this._lineEndStates.set(t, e), !0);
        }
        acceptChange(t, e) {
          let n = t.length;
          e > 0 && n > 0 && (n--, e--), this._lineEndStates.replace(t.startLineNumber, n, e);
        }
        acceptChanges(t) {
          for (const e of t) {
            const [n] = Jai(e);
            this.acceptChange(new md(e.range.startLineNumber, e.range.endLineNumber + 1), n + 1);
          }
        }
      }, Qnh = class {
        constructor() {
          this._ranges = [];
        }
        getRanges() {
          return this._ranges;
        }
        get min() {
          return this._ranges.length === 0 ? null : this._ranges[0].start;
        }
        removeMin() {
          if (this._ranges.length === 0) return null;
          const t = this._ranges[0];
          return t.start + 1 === t.endExclusive ? this._ranges.shift() : this._ranges[0] = new km(t.start + 1, t.endExclusive), t.start;
        }
        delete(t) {
          const e = this._ranges.findIndex(n => n.contains(t));
          if (e !== -1) {
            const n = this._ranges[e];
            n.start === t ? n.endExclusive === t + 1 ? this._ranges.splice(e, 1) : this._ranges[e] = new km(t + 1, n.endExclusive) : n.endExclusive === t + 1 ? this._ranges[e] = new km(n.start, t) : this._ranges.splice(e, 1, new km(n.start, t), new km(t + 1, n.endExclusive));
          }
        }
        addRange(t) {
          km.addRange(t, this._ranges);
        }
        addRangeAndResize(t, e) {
          let n = 0;
          for (; !(n >= this._ranges.length || t.start <= this._ranges[n].endExclusive);) n++;
          let i = n;
          for (; !(i >= this._ranges.length || t.endExclusive < this._ranges[i].start);) i++;
          const r = e - t.length;
          for (let s = i; s < this._ranges.length; s++) this._ranges[s] = this._ranges[s].delta(r);
          if (n === i) {
            const s = new km(t.start, t.start + e);
            s.isEmpty || this._ranges.splice(n, 0, s);
          } else {
            const s = Math.min(t.start, this._ranges[n].start),
              o = Math.max(t.endExclusive, this._ranges[i - 1].endExclusive),
              a = new km(s, o + r);
            a.isEmpty ? this._ranges.splice(n, i - n) : this._ranges.splice(n, i - n, a);
          }
        }
        toString() {
          return this._ranges.map(t => t.toString()).join(" + ");
        }
      }, Znh = class {
        constructor(t, e) {
          this._tokenizerWithStateStore = t, this._backgroundTokenStore = e, this._isDisposed = !1, this._isScheduled = !1;
        }
        dispose() {
          this._isDisposed = !0;
        }
        handleChanges() {
          this._beginBackgroundTokenization();
        }
        _beginBackgroundTokenization() {
          this._isScheduled || !this._tokenizerWithStateStore._textModel.isAttachedToEditor() || !this._hasLinesToTokenize() || (this._isScheduled = !0, mAe(t => {
            this._isScheduled = !1, this._backgroundTokenizeWithDeadline(t);
          }));
        }
        _backgroundTokenizeWithDeadline(t) {
          const e = Date.now() + t.timeRemaining(),
            n = () => {
              this._isDisposed || !this._tokenizerWithStateStore._textModel.isAttachedToEditor() || !this._hasLinesToTokenize() || (this._backgroundTokenizeForAtLeast1ms(), Date.now() < e ? Mde(n) : this._beginBackgroundTokenization());
            };
          n();
        }
        _backgroundTokenizeForAtLeast1ms() {
          const t = this._tokenizerWithStateStore._textModel.getLineCount(),
            e = new P_n(),
            n = eT.create(!1);
          do if (n.elapsed() > 1 || this._tokenizeOneInvalidLine(e) >= t) break; while (this._hasLinesToTokenize());
          this._backgroundTokenStore.setTokens(e.finalize()), this.checkFinished();
        }
        _hasLinesToTokenize() {
          return this._tokenizerWithStateStore ? !this._tokenizerWithStateStore.store.allStatesValid() : !1;
        }
        _tokenizeOneInvalidLine(t) {
          const e = this._tokenizerWithStateStore?.getFirstInvalidLine();
          return e ? (this._tokenizerWithStateStore.updateTokensUntilLine(t, e.lineNumber), e.lineNumber) : this._tokenizerWithStateStore._textModel.getLineCount() + 1;
        }
        checkFinished() {
          this._isDisposed || this._tokenizerWithStateStore.store.allStatesValid() && this._backgroundTokenStore.backgroundTokenizationFinished();
        }
        requestTokens(t, e) {
          this._tokenizerWithStateStore.store.invalidateEndStateRange(new md(t, e));
        }
      };
    }
  }),
  Jnh,
  eih,
  tih,
  xXo,
  AXo = L({
    "tokens.js"() {
      "use strict";

      E(), ho(), Xn(), qt(), Ve(), yD(), Jnh = class {
        constructor() {
          this._onDidChangeVisibleRanges = new Ze(), this.onDidChangeVisibleRanges = this._onDidChangeVisibleRanges.event, this._views = new Set();
        }
        attachView() {
          const t = new eih(e => {
            this._onDidChangeVisibleRanges.fire({
              view: t,
              state: e
            });
          });
          return this._views.add(t), t;
        }
        detachView(t) {
          this._views.delete(t), this._onDidChangeVisibleRanges.fire({
            view: t,
            state: void 0
          });
        }
      }, eih = class {
        constructor(t) {
          this.handleStateChange = t;
        }
        setVisibleLines(t, e) {
          const n = t.map(i => new md(i.startLineNumber, i.endLineNumber + 1));
          this.handleStateChange({
            visibleLineRanges: n,
            stabilized: e
          });
        }
      }, tih = class extends at {
        constructor(t) {
          super(), this._refreshTokens = t, this.runner = this._register(new Wu(() => this.update(), 50)), this._computedLineRanges = [], this._lineRanges = [];
        }
        get lineRanges() {
          return this._lineRanges;
        }
        update() {
          dm(this._computedLineRanges, this._lineRanges, (t, e) => t.equals(e)) || (this._computedLineRanges = this._lineRanges, this._refreshTokens());
        }
        handleStateChange(t) {
          this._lineRanges = t.visibleLineRanges, t.stabilized ? (this.runner.cancel(), this.update()) : this.runner.schedule();
        }
      }, xXo = class extends at {
        constructor(t, e, n) {
          super(), this._languageIdCodec = t, this._textModel = e, this.getLanguageId = n, this._onDidChangeTokens = this._register(new Ze()), this.onDidChangeTokens = this._onDidChangeTokens.event;
        }
        get backgroundTokenizationState() {
          return this._backgroundTokenizationState;
        }
        tokenizeIfCheap(t) {
          this.isCheapToTokenize(t) && this.forceTokenization(t);
        }
      };
    }
  });
function xW(t) {
  return t.token !== void 0;
}
function nih(t, e) {
  let n = t;
  const i = [];
  let r;
  for (;;) {
    if (e.height === n.height) {
      r = e;
      break;
    }
    if (xW(n)) throw new Error("unexpected");
    i.push(n), n = n.lastChild();
  }
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r && (o.children.length >= 3 ? r = _1t.create(o.unappendChild(), r) : (o.appendChild(r), r = void 0));
  }
  if (r) {
    const s = new _1t(r.height + 1);
    return s.appendChild(t), s.appendChild(r), s;
  } else return t;
}
function vh1(t, e) {
  let n = t;
  const i = [];
  for (; e.height !== n.height;) {
    if (xW(n)) throw new Error("unexpected");
    i.push(n), n = n.children[0];
  }
  let r = e;
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r && (o.children.length >= 3 ? r = _1t.create(r, o.unprependChild()) : (o.prependChild(r), r = void 0));
  }
  return r ? _1t.create(r, t) : t;
}
function _h1(t, e) {
  return t.height === e.height ? _1t.create(t, e) : t.height > e.height ? nih(t, e) : vh1(e, t);
}