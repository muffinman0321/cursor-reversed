function YWg(e) {
  return e && Ae.isUri(e.uri) && _t.isIRange(e.range) && (_t.isIRange(e.originSelectionRange) || _t.isIRange(e.targetSelectionRange));
}
function Dzc(e, t) {
  return k(882, null, e, Bas[t]);
}
var jwi,
  H3,
  nf,
  _ft,
  Syn,
  kyn,
  wyn,
  jYe,
  uve,
  Pzc,
  MBt,
  Cyn,
  RMe,
  DBt,
  wM,
  Bas,
  Vwi,
  XCe,
  VYe,
  DY,
  Uas,
  Tyn,
  qwi,
  PU,
  qW,
  zwi,
  PBt,
  Kwi,
  $as,
  qy,
  ZCe,
  bft,
  Has,
  Vp = W({
    "languages.js"() {
      "use strict";

      I(), Si(), Qt(), hR(), rr(), KWg(), ut(), jwi = class {
        constructor(e, t) {
          this.tokens = e, this.endState = t, this._encodedTokenizationResultBrand = void 0;
        }
      }, H3 = (e => (e[e.Increase = 0] = "Increase", e[e.Decrease = 1] = "Decrease", e))(H3 || {}), nf = (e => (e[e.Method = 0] = "Method", e[e.Function = 1] = "Function", e[e.Constructor = 2] = "Constructor", e[e.Field = 3] = "Field", e[e.Variable = 4] = "Variable", e[e.Class = 5] = "Class", e[e.Struct = 6] = "Struct", e[e.Interface = 7] = "Interface", e[e.Module = 8] = "Module", e[e.Property = 9] = "Property", e[e.Event = 10] = "Event", e[e.Operator = 11] = "Operator", e[e.Unit = 12] = "Unit", e[e.Value = 13] = "Value", e[e.Constant = 14] = "Constant", e[e.Enum = 15] = "Enum", e[e.EnumMember = 16] = "EnumMember", e[e.Keyword = 17] = "Keyword", e[e.Text = 18] = "Text", e[e.Color = 19] = "Color", e[e.File = 20] = "File", e[e.Reference = 21] = "Reference", e[e.Customcolor = 22] = "Customcolor", e[e.Folder = 23] = "Folder", e[e.TypeParameter = 24] = "TypeParameter", e[e.User = 25] = "User", e[e.Issue = 26] = "Issue", e[e.Snippet = 27] = "Snippet", e))(nf || {}), (e => {
        const t = new Map();
        t.set(0, Oe.symbolMethod), t.set(1, Oe.symbolFunction), t.set(2, Oe.symbolConstructor), t.set(3, Oe.symbolField), t.set(4, Oe.symbolVariable), t.set(5, Oe.symbolClass), t.set(6, Oe.symbolStruct), t.set(7, Oe.symbolInterface), t.set(8, Oe.symbolModule), t.set(9, Oe.symbolProperty), t.set(10, Oe.symbolEvent), t.set(11, Oe.symbolOperator), t.set(12, Oe.symbolUnit), t.set(13, Oe.symbolValue), t.set(15, Oe.symbolEnum), t.set(14, Oe.symbolConstant), t.set(15, Oe.symbolEnum), t.set(16, Oe.symbolEnumMember), t.set(17, Oe.symbolKeyword), t.set(27, Oe.symbolSnippet), t.set(18, Oe.symbolText), t.set(19, Oe.symbolColor), t.set(20, Oe.symbolFile), t.set(21, Oe.symbolReference), t.set(22, Oe.symbolCustomColor), t.set(23, Oe.symbolFolder), t.set(24, Oe.symbolTypeParameter), t.set(25, Oe.account), t.set(26, Oe.issues);
        function n(o) {
          let a = t.get(o);
          return a || (console.info("No codicon found for CompletionItemKind " + o), a = Oe.symbolProperty), a;
        }
        e.toIcon = n;
        function i(o) {
          switch (o) {
            case 0:
              return k(828, null);
            case 1:
              return k(829, null);
            case 2:
              return k(830, null);
            case 3:
              return k(831, null);
            case 4:
              return k(832, null);
            case 5:
              return k(833, null);
            case 6:
              return k(834, null);
            case 7:
              return k(835, null);
            case 8:
              return k(836, null);
            case 9:
              return k(837, null);
            case 10:
              return k(838, null);
            case 11:
              return k(839, null);
            case 12:
              return k(840, null);
            case 13:
              return k(841, null);
            case 14:
              return k(842, null);
            case 15:
              return k(843, null);
            case 16:
              return k(844, null);
            case 17:
              return k(845, null);
            case 18:
              return k(846, null);
            case 19:
              return k(847, null);
            case 20:
              return k(848, null);
            case 21:
              return k(849, null);
            case 22:
              return k(850, null);
            case 23:
              return k(851, null);
            case 24:
              return k(852, null);
            case 25:
              return k(853, null);
            case 26:
              return k(854, null);
            case 27:
              return k(855, null);
            default:
              return "";
          }
        }
        e.toLabel = i;
        const r = new Map();
        r.set("method", 0), r.set("function", 1), r.set("constructor", 2), r.set("field", 3), r.set("variable", 4), r.set("class", 5), r.set("struct", 6), r.set("interface", 7), r.set("module", 8), r.set("property", 9), r.set("event", 10), r.set("operator", 11), r.set("unit", 12), r.set("value", 13), r.set("constant", 14), r.set("enum", 15), r.set("enum-member", 16), r.set("enumMember", 16), r.set("keyword", 17), r.set("snippet", 27), r.set("text", 18), r.set("color", 19), r.set("file", 20), r.set("reference", 21), r.set("customcolor", 22), r.set("folder", 23), r.set("type-parameter", 24), r.set("typeParameter", 24), r.set("account", 25), r.set("issue", 26);
        function s(o, a) {
          let c = r.get(o);
          return typeof c > "u" && !a && (c = 9), c;
        }
        e.fromString = s;
      })(_ft || (_ft = {})), Syn = (e => (e[e.Deprecated = 1] = "Deprecated", e))(Syn || {}), kyn = (e => (e[e.None = 0] = "None", e[e.KeepWhitespace = 1] = "KeepWhitespace", e[e.InsertAsSnippet = 4] = "InsertAsSnippet", e))(kyn || {}), wyn = (e => (e[e.Word = 0] = "Word", e[e.Line = 1] = "Line", e[e.Suggest = 2] = "Suggest", e))(wyn || {}), jYe = (e => (e[e.Invoke = 0] = "Invoke", e[e.TriggerCharacter = 1] = "TriggerCharacter", e[e.TriggerForIncompleteCompletions = 2] = "TriggerForIncompleteCompletions", e))(jYe || {}), uve = (e => (e[e.Automatic = 0] = "Automatic", e[e.Explicit = 1] = "Explicit", e))(uve || {}), Pzc = class {
        constructor(e, t, n, i) {
          this.range = e, this.text = t, this.completionKind = n, this.isSnippetText = i;
        }
        equals(e) {
          return _t.lift(this.range).equalsRange(e.range) && this.text === e.text && this.completionKind === e.completionKind && this.isSnippetText === e.isSnippetText;
        }
      }, MBt = (e => (e[e.Invoke = 1] = "Invoke", e[e.Auto = 2] = "Auto", e))(MBt || {}), Cyn = (e => (e[e.Automatic = 0] = "Automatic", e[e.PasteAs = 1] = "PasteAs", e))(Cyn || {}), RMe = (e => (e[e.Invoke = 1] = "Invoke", e[e.TriggerCharacter = 2] = "TriggerCharacter", e[e.ContentChange = 3] = "ContentChange", e))(RMe || {}), DBt = (e => (e[e.Text = 0] = "Text", e[e.Read = 1] = "Read", e[e.Write = 2] = "Write", e))(DBt || {}), wM = (e => (e[e.File = 0] = "File", e[e.Module = 1] = "Module", e[e.Namespace = 2] = "Namespace", e[e.Package = 3] = "Package", e[e.Class = 4] = "Class", e[e.Method = 5] = "Method", e[e.Property = 6] = "Property", e[e.Field = 7] = "Field", e[e.Constructor = 8] = "Constructor", e[e.Enum = 9] = "Enum", e[e.Interface = 10] = "Interface", e[e.Function = 11] = "Function", e[e.Variable = 12] = "Variable", e[e.Constant = 13] = "Constant", e[e.String = 14] = "String", e[e.Number = 15] = "Number", e[e.Boolean = 16] = "Boolean", e[e.Array = 17] = "Array", e[e.Object = 18] = "Object", e[e.Key = 19] = "Key", e[e.Null = 20] = "Null", e[e.EnumMember = 21] = "EnumMember", e[e.Struct = 22] = "Struct", e[e.Event = 23] = "Event", e[e.Operator = 24] = "Operator", e[e.TypeParameter = 25] = "TypeParameter", e))(wM || {}), Bas = {
        17: k(856, null),
        16: k(857, null),
        4: k(858, null),
        13: k(859, null),
        8: k(860, null),
        9: k(861, null),
        21: k(862, null),
        23: k(863, null),
        7: k(864, null),
        0: k(865, null),
        11: k(866, null),
        10: k(867, null),
        19: k(868, null),
        5: k(869, null),
        1: k(870, null),
        2: k(871, null),
        20: k(872, null),
        15: k(873, null),
        18: k(874, null),
        24: k(875, null),
        3: k(876, null),
        6: k(877, null),
        14: k(878, null),
        22: k(879, null),
        25: k(880, null),
        12: k(881, null)
      }, Vwi = (e => (e[e.Deprecated = 1] = "Deprecated", e))(Vwi || {}), (e => {
        const t = new Map();
        t.set(0, Oe.symbolFile), t.set(1, Oe.symbolModule), t.set(2, Oe.symbolNamespace), t.set(3, Oe.symbolPackage), t.set(4, Oe.symbolClass), t.set(5, Oe.symbolMethod), t.set(6, Oe.symbolProperty), t.set(7, Oe.symbolField), t.set(8, Oe.symbolConstructor), t.set(9, Oe.symbolEnum), t.set(10, Oe.symbolInterface), t.set(11, Oe.symbolFunction), t.set(12, Oe.symbolVariable), t.set(13, Oe.symbolConstant), t.set(14, Oe.symbolString), t.set(15, Oe.symbolNumber), t.set(16, Oe.symbolBoolean), t.set(17, Oe.symbolArray), t.set(18, Oe.symbolObject), t.set(19, Oe.symbolKey), t.set(20, Oe.symbolNull), t.set(21, Oe.symbolEnumMember), t.set(22, Oe.symbolStruct), t.set(23, Oe.symbolEvent), t.set(24, Oe.symbolOperator), t.set(25, Oe.symbolTypeParameter);
        function n(s) {
          let o = t.get(s);
          return o || (console.info("No codicon found for SymbolKind " + s), o = Oe.symbolProperty), o;
        }
        e.toIcon = n;
        const i = new Map();
        i.set(0, 20), i.set(1, 8), i.set(2, 8), i.set(3, 8), i.set(4, 5), i.set(5, 0), i.set(6, 9), i.set(7, 3), i.set(8, 2), i.set(9, 15), i.set(10, 7), i.set(11, 1), i.set(12, 4), i.set(13, 14), i.set(14, 18), i.set(15, 13), i.set(16, 13), i.set(17, 13), i.set(18, 13), i.set(19, 17), i.set(20, 13), i.set(21, 16), i.set(22, 6), i.set(23, 10), i.set(24, 11), i.set(25, 24);
        function r(s) {
          let o = i.get(s);
          return o === void 0 && (console.info("No completion kind found for SymbolKind " + s), o = 20), o;
        }
        e.toCompletionKind = r;
      })(XCe || (XCe = {})), VYe = class qni {
        constructor(t) {
          this.value = t;
        }
        static fromValue(t) {
          switch (t) {
            case "comment":
              return qni.Comment;
            case "imports":
              return qni.Imports;
            case "region":
              return qni.Region;
          }
          return new qni(t);
        }
      }, VYe.Comment = new VYe("comment"), VYe.Imports = new VYe("imports"), VYe.Region = new VYe("region"), DY = VYe, Uas = (e => (e[e.AIGenerated = 1] = "AIGenerated", e))(Uas || {}), Tyn = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(Tyn || {}), (e => {
        function t(n) {
          return !n || typeof n != "object" ? !1 : typeof n.id == "string" && typeof n.title == "string";
        }
        e.is = t;
      })(qwi || (qwi = {})), PU = (e => (e[e.Collapsed = 0] = "Collapsed", e[e.Expanded = 1] = "Expanded", e))(PU || {}), qW = (e => (e[e.Unresolved = 0] = "Unresolved", e[e.Resolved = 1] = "Resolved", e))(qW || {}), zwi = (e => (e[e.Current = 0] = "Current", e[e.Outdated = 1] = "Outdated", e))(zwi || {}), PBt = (e => (e[e.Editing = 0] = "Editing", e[e.Preview = 1] = "Preview", e))(PBt || {}), Kwi = (e => (e[e.Type = 1] = "Type", e[e.Parameter = 2] = "Parameter", e))(Kwi || {}), $as = class {
        constructor(e) {
          this.createSupport = e, this._tokenizationSupport = null;
        }
        dispose() {
          this._tokenizationSupport && this._tokenizationSupport.then(e => {
            e && e.dispose();
          });
        }
        get tokenizationSupport() {
          return this._tokenizationSupport || (this._tokenizationSupport = this.createSupport()), this._tokenizationSupport;
        }
      }, qy = new Fas(), ZCe = new Fas(), bft = (e => (e[e.None = 0] = "None", e[e.Option = 1] = "Option", e[e.Default = 2] = "Default", e[e.Preferred = 3] = "Preferred", e))(bft || {}), Has = (e => (e[e.Invoke = 0] = "Invoke", e[e.Automatic = 1] = "Automatic", e))(Has || {});
    }
  });
function Was(e, t) {
  const n = new Uint32Array(2);
  return n[0] = 0, n[1] = (e << 0 | 0 | 0 | 32768 | 2 << 24) >>> 0, new jwi(n, t === null ? Gas : t);
}
var Gas,
  jas = W({
    "nullTokenize.js"() {
      "use strict";

      I(), Vp(), Gas = new class {
        clone() {
          return this;
        }
        equals(e) {
          return this === e;
        }
      }();
    }
  });
function XWg(e, t) {
  const n = [];
  for (let i = 0; i < e; i++) n[i] = t;
  return n;
}
var Lzc,
  ZWg = W({
    "fixedArray.js"() {
      "use strict";

      I(), br(), Lzc = class {
        constructor(e) {
          this._default = e, this._store = [];
        }
        get(e) {
          return e < this._store.length ? this._store[e] : this._default;
        }
        set(e, t) {
          for (; e >= this._store.length;) this._store[this._store.length] = this._default;
          this._store[e] = t;
        }
        replace(e, t, n) {
          if (e >= this._store.length) return;
          if (t === 0) {
            this.insert(e, n);
            return;
          } else if (n === 0) {
            this.delete(e, t);
            return;
          }
          const i = this._store.slice(0, e),
            r = this._store.slice(e + t),
            s = XWg(n, this._default);
          this._store = i.concat(s, r);
        }
        delete(e, t) {
          t === 0 || e >= this._store.length || this._store.splice(e, t);
        }
        insert(e, t) {
          if (t === 0 || e >= this._store.length) return;
          const n = [];
          for (let i = 0; i < t; i++) n[i] = this._default;
          this._store = Ovn(this._store, e, n);
        }
      };
    }
  });
function Z9e(e) {
  return e instanceof Uint32Array ? e : new Uint32Array(e);
}
var MMe,
  MV,
  Nzc = W({
    "contiguousTokensEditing.js"() {
      "use strict";

      I(), u$(), MMe = new Uint32Array(0).buffer, MV = class W4a {
        static deleteBeginning(t, n) {
          return t === null || t === MMe ? t : W4a.delete(t, 0, n);
        }
        static deleteEnding(t, n) {
          if (t === null || t === MMe) return t;
          const i = Z9e(t),
            r = i[i.length - 2];
          return W4a.delete(t, n, r);
        }
        static delete(t, n, i) {
          if (t === null || t === MMe || n === i) return t;
          const r = Z9e(t),
            s = r.length >>> 1;
          if (n === 0 && r[r.length - 2] === i) return MMe;
          const o = vA.findIndexInTokensArray(r, n),
            a = o > 0 ? r[o - 1 << 1] : 0,
            c = r[o << 1];
          if (i < c) {
            const g = i - n;
            for (let f = o; f < s; f++) r[f << 1] -= g;
            return t;
          }
          let l, u;
          a !== n ? (r[o << 1] = n, l = o + 1 << 1, u = n) : (l = o << 1, u = a);
          const h = i - n;
          for (let g = o + 1; g < s; g++) {
            const f = r[g << 1] - h;
            f > u && (r[l++] = f, r[l++] = r[(g << 1) + 1], u = f);
          }
          if (l === r.length) return t;
          const p = new Uint32Array(l);
          return p.set(r.subarray(0, l), 0), p.buffer;
        }
        static append(t, n) {
          if (n === MMe) return t;
          if (t === MMe) return n;
          if (t === null) return t;
          if (n === null) return null;
          const i = Z9e(t),
            r = Z9e(n),
            s = r.length >>> 1,
            o = new Uint32Array(i.length + r.length);
          o.set(i, 0);
          let a = i.length;
          const c = i[i.length - 2];
          for (let l = 0; l < s; l++) o[a++] = r[l << 1] + c, o[a++] = r[(l << 1) + 1];
          return o.buffer;
        }
        static insert(t, n, i) {
          if (t === null || t === MMe) return t;
          const r = Z9e(t),
            s = r.length >>> 1;
          let o = vA.findIndexInTokensArray(r, n);
          o > 0 && r[o - 1 << 1] === n && o--;
          for (let a = o; a < s; a++) r[a << 1] += i;
          return t;
        }
      };
    }
  }),
  Vas,
  QWg = W({
    "contiguousMultilineTokens.js"() {
      "use strict";

      I(), br(), Fo(), ya(), NYe(), Nzc(), bA(), Vas = class qKm {
        static deserialize(t, n, i) {
          const r = new Uint32Array(t.buffer),
            s = dY(t, n);
          n += 4;
          const o = dY(t, n);
          n += 4;
          const a = [];
          for (let c = 0; c < o; c++) {
            const l = dY(t, n);
            n += 4, a.push(r.subarray(n / 4, n / 4 + l / 4)), n += l;
          }
          return i.push(new qKm(s, a)), n;
        }
        get startLineNumber() {
          return this._startLineNumber;
        }
        get endLineNumber() {
          return this._startLineNumber + this._tokens.length - 1;
        }
        constructor(t, n) {
          this._startLineNumber = t, this._tokens = n;
        }
        getLineRange() {
          return new Zl(this._startLineNumber, this._startLineNumber + this._tokens.length);
        }
        getLineTokens(t) {
          return this._tokens[t - this._startLineNumber];
        }
        appendLineTokens(t) {
          this._tokens.push(t);
        }
        serializeSize() {
          let t = 0;
          t += 4, t += 4;
          for (let n = 0; n < this._tokens.length; n++) {
            const i = this._tokens[n];
            if (!(i instanceof Uint32Array)) throw new Error("Not supported!");
            t += 4, t += i.byteLength;
          }
          return t;
        }
        serialize(t, n) {
          hY(t, this._startLineNumber, n), n += 4, hY(t, this._tokens.length, n), n += 4;
          for (let i = 0; i < this._tokens.length; i++) {
            const r = this._tokens[i];
            if (!(r instanceof Uint32Array)) throw new Error("Not supported!");
            hY(t, r.byteLength, n), n += 4, t.set(new Uint8Array(r.buffer), n), n += r.byteLength;
          }
          return n;
        }
        applyEdit(t, n) {
          const [i, r] = LYe(n);
          this._acceptDeleteRange(t), this._acceptInsertText(new Yn(t.startLineNumber, t.startColumn), i, r);
        }
        _acceptDeleteRange(t) {
          if (t.startLineNumber === t.endLineNumber && t.startColumn === t.endColumn) return;
          const n = t.startLineNumber - this._startLineNumber,
            i = t.endLineNumber - this._startLineNumber;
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
              this._tokens[n] = MV.delete(this._tokens[n], t.startColumn - 1, t.endColumn - 1);
              return;
            }
            if (n >= 0) {
              if (this._tokens[n] = MV.deleteEnding(this._tokens[n], t.startColumn - 1), i < this._tokens.length) {
                const r = MV.deleteBeginning(this._tokens[i], t.endColumn - 1);
                this._tokens[n] = MV.append(this._tokens[n], r), this._tokens.splice(n + 1, i - n);
              } else this._tokens[n] = MV.append(this._tokens[n], null), this._tokens = this._tokens.slice(0, n + 1);
            } else {
              const r = -n;
              this._startLineNumber -= r, this._tokens[i] = MV.deleteBeginning(this._tokens[i], t.endColumn - 1), this._tokens = this._tokens.slice(i);
            }
          }
        }
        _acceptInsertText(t, n, i) {
          if (n === 0 && i === 0) return;
          const r = t.lineNumber - this._startLineNumber;
          if (r < 0) {
            this._startLineNumber += n;
            return;
          }
          if (!(r >= this._tokens.length)) {
            if (n === 0) {
              this._tokens[r] = MV.insert(this._tokens[r], t.column - 1, i);
              return;
            }
            this._tokens[r] = MV.deleteEnding(this._tokens[r], t.column - 1), this._tokens[r] = MV.insert(this._tokens[r], t.column - 1, i), this._insertLines(t.lineNumber, n);
          }
        }
        _insertLines(t, n) {
          if (n === 0) return;
          const i = [];
          for (let r = 0; r < n; r++) i[r] = null;
          this._tokens = Ovn(this._tokens, t, i);
        }
      };
    }
  }),
  LBt,
  qas = W({
    "contiguousMultilineTokensBuilder.js"() {
      "use strict";

      I(), Fo(), QWg(), LBt = class {
        static deserialize(e) {
          let t = 0;
          const n = dY(e, t);
          t += 4;
          const i = [];
          for (let r = 0; r < n; r++) t = Vas.deserialize(e, t, i);
          return i;
        }
        constructor() {
          this._tokens = [];
        }
        add(e, t) {
          if (this._tokens.length > 0) {
            const n = this._tokens[this._tokens.length - 1];
            if (n.endLineNumber + 1 === e) {
              n.appendLineTokens(t);
              return;
            }
          }
          this._tokens.push(new Vas(e, [t]));
        }
        finalize() {
          return this._tokens;
        }
        serialize() {
          const e = this._serializeSize(),
            t = new Uint8Array(e);
          return this._serialize(t), t;
        }
        _serializeSize() {
          let e = 0;
          e += 4;
          for (let t = 0; t < this._tokens.length; t++) e += this._tokens[t].serializeSize();
          return e;
        }
        _serialize(e) {
          let t = 0;
          hY(e, this._tokens.length, t), t += 4;
          for (let n = 0; n < this._tokens.length; n++) t = this._tokens[n].serialize(e, t);
        }
      };
    }
  });
function Ozc(e, t, n) {
  let i = e.getLineFirstNonWhitespaceColumn(t);
  const r = [];
  let s = null;
  for (let o = t - 1; i > 1 && o >= 1; o--) {
    const a = e.getLineFirstNonWhitespaceColumn(o);
    if (a !== 0 && a < i && (r.push(e.getLineContent(o)), i = a, s = n?.getStartState(o), s)) break;
  }
  return r.reverse(), {
    likelyRelevantLines: r,
    initialState: s ?? void 0
  };
}
function Eyn(e, t, n, i, r, s) {
  let o = null;
  if (n) try {
    o = n.tokenizeEncoded(i, r, s.clone());
  } catch (a) {
    Vr(a);
  }
  return o || (o = Was(e.encodeLanguageId(t), s)), vA.convertToEndOffset(o.tokens, i.length), o;
}
var Fzc,
  Bzc,
  Ywi,
  zas,
  Uzc,
  $zc,
  Kas = W({
    "textModelTokens.js"() {
      "use strict";

      I(), gn(), ii(), qn(), sR(), NYe(), bA(), uR(), jas(), ZWg(), qas(), u$(), Fzc = class {
        constructor(e, t) {
          this.tokenizationSupport = t, this.initialState = this.tokenizationSupport.getInitialState(), this.store = new Ywi(e);
        }
        getStartState(e) {
          return this.store.getStartState(e, this.initialState);
        }
        getFirstInvalidLine() {
          return this.store.getFirstInvalidLine(this.initialState);
        }
      }, Bzc = class extends Fzc {
        constructor(e, t, n, i) {
          super(e, t), this._textModel = n, this._languageIdCodec = i;
        }
        updateTokensUntilLine(e, t) {
          const n = this._textModel.getLanguageId();
          for (;;) {
            const i = this.getFirstInvalidLine();
            if (!i || i.lineNumber > t) break;
            const r = this._textModel.getLineContent(i.lineNumber),
              s = Eyn(this._languageIdCodec, n, this.tokenizationSupport, r, !0, i.startState);
            e.add(i.lineNumber, s.tokens), this.store.setEndState(i.lineNumber, s.endState);
          }
        }
        getTokenTypeIfInsertingCharacter(e, t) {
          const n = this.getStartState(e.lineNumber);
          if (!n) return 0;
          const i = this._textModel.getLanguageId(),
            r = this._textModel.getLineContent(e.lineNumber),
            s = r.substring(0, e.column - 1) + t + r.substring(e.column - 1),
            o = Eyn(this._languageIdCodec, i, this.tokenizationSupport, s, !0, n),
            a = new vA(o.tokens, s, this._languageIdCodec);
          if (a.getCount() === 0) return 0;
          const c = a.findTokenIndexAtOffset(e.column - 1);
          return a.getStandardTokenType(c);
        }
        tokenizeLinesAt(e, t) {
          const n = this.getStartState(e);
          if (!n) return null;
          const i = this._textModel.getLanguageId(),
            r = [];
          let s = n;
          for (const o of t) {
            const a = Eyn(this._languageIdCodec, i, this.tokenizationSupport, o, !0, s);
            r.push(new vA(a.tokens, o, this._languageIdCodec)), s = a.endState;
          }
          return r;
        }
        hasAccurateTokensForLine(e) {
          const t = this.store.getFirstInvalidEndStateLineNumberOrMax();
          return e < t;
        }
        isCheapToTokenize(e) {
          const t = this.store.getFirstInvalidEndStateLineNumberOrMax();
          return e < t || e === t && this._textModel.getLineLength(e) < 2048;
        }
        tokenizeHeuristically(e, t, n) {
          if (n <= this.store.getFirstInvalidEndStateLineNumberOrMax()) return {
            heuristicTokens: !1
          };
          if (t <= this.store.getFirstInvalidEndStateLineNumberOrMax()) return this.updateTokensUntilLine(e, n), {
            heuristicTokens: !1
          };
          let i = this.guessStartState(t);
          const r = this._textModel.getLanguageId();
          for (let s = t; s <= n; s++) {
            const o = this._textModel.getLineContent(s),
              a = Eyn(this._languageIdCodec, r, this.tokenizationSupport, o, !0, i);
            e.add(s, a.tokens), i = a.endState;
          }
          return {
            heuristicTokens: !0
          };
        }
        guessStartState(e) {
          let {
            likelyRelevantLines: t,
            initialState: n
          } = Ozc(this._textModel, e, this);
          n || (n = this.tokenizationSupport.getInitialState());
          const i = this._textModel.getLanguageId();
          let r = n;
          for (const s of t) r = Eyn(this._languageIdCodec, i, this.tokenizationSupport, s, !1, r).endState;
          return r;
        }
      }, Ywi = class {
        constructor(e) {
          this.lineCount = e, this._tokenizationStateStore = new zas(), this._invalidEndStatesLineNumbers = new Uzc(), this._invalidEndStatesLineNumbers.addRange(new Oh(1, e + 1));
        }
        getEndState(e) {
          return this._tokenizationStateStore.getEndState(e);
        }
        setEndState(e, t) {
          if (!t) throw new ld("Cannot set null/undefined state");
          this._invalidEndStatesLineNumbers.delete(e);
          const n = this._tokenizationStateStore.setEndState(e, t);
          return n && e < this.lineCount && this._invalidEndStatesLineNumbers.addRange(new Oh(e + 1, e + 2)), n;
        }
        acceptChange(e, t) {
          this.lineCount += t - e.length, this._tokenizationStateStore.acceptChange(e, t), this._invalidEndStatesLineNumbers.addRangeAndResize(new Oh(e.startLineNumber, e.endLineNumberExclusive), t);
        }
        acceptChanges(e) {
          for (const t of e) {
            const [n] = oyn(t);
            this.acceptChange(new Zl(t.range.startLineNumber, t.range.endLineNumber + 1), n + 1);
          }
        }
        invalidateEndStateRange(e) {
          this._invalidEndStatesLineNumbers.addRange(new Oh(e.startLineNumber, e.endLineNumberExclusive));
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
        getStartState(e, t) {
          return e === 1 ? t : this.getEndState(e - 1);
        }
        getFirstInvalidLine(e) {
          const t = this.getFirstInvalidEndStateLineNumber();
          if (t === null) return null;
          const n = this.getStartState(t, e);
          if (!n) throw new ld("Start state must be defined");
          return {
            lineNumber: t,
            startState: n
          };
        }
      }, zas = class {
        constructor() {
          this._lineEndStates = new Lzc(null);
        }
        getEndState(e) {
          return this._lineEndStates.get(e);
        }
        setEndState(e, t) {
          const n = this._lineEndStates.get(e);
          return n && n.equals(t) ? !1 : (this._lineEndStates.set(e, t), !0);
        }
        acceptChange(e, t) {
          let n = e.length;
          t > 0 && n > 0 && (n--, t--), this._lineEndStates.replace(e.startLineNumber, n, t);
        }
        acceptChanges(e) {
          for (const t of e) {
            const [n] = oyn(t);
            this.acceptChange(new Zl(t.range.startLineNumber, t.range.endLineNumber + 1), n + 1);
          }
        }
      }, Uzc = class {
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
          const e = this._ranges[0];
          return e.start + 1 === e.endExclusive ? this._ranges.shift() : this._ranges[0] = new Oh(e.start + 1, e.endExclusive), e.start;
        }
        delete(e) {
          const t = this._ranges.findIndex(n => n.contains(e));
          if (t !== -1) {
            const n = this._ranges[t];
            n.start === e ? n.endExclusive === e + 1 ? this._ranges.splice(t, 1) : this._ranges[t] = new Oh(e + 1, n.endExclusive) : n.endExclusive === e + 1 ? this._ranges[t] = new Oh(n.start, e) : this._ranges.splice(t, 1, new Oh(n.start, e), new Oh(e + 1, n.endExclusive));
          }
        }
        addRange(e) {
          Oh.addRange(e, this._ranges);
        }
        addRangeAndResize(e, t) {
          let n = 0;
          for (; !(n >= this._ranges.length || e.start <= this._ranges[n].endExclusive);) n++;
          let i = n;
          for (; !(i >= this._ranges.length || e.endExclusive < this._ranges[i].start);) i++;
          const r = t - e.length;
          for (let s = i; s < this._ranges.length; s++) this._ranges[s] = this._ranges[s].delta(r);
          if (n === i) {
            const s = new Oh(e.start, e.start + t);
            s.isEmpty || this._ranges.splice(n, 0, s);
          } else {
            const s = Math.min(e.start, this._ranges[n].start),
              o = Math.max(e.endExclusive, this._ranges[i - 1].endExclusive),
              a = new Oh(s, o + r);
            a.isEmpty ? this._ranges.splice(n, i - n) : this._ranges.splice(n, i - n, a);
          }
        }
        toString() {
          return this._ranges.map(e => e.toString()).join(" + ");
        }
      }, $zc = class {
        constructor(e, t) {
          this._tokenizerWithStateStore = e, this._backgroundTokenStore = t, this._isDisposed = !1, this._isScheduled = !1;
        }
        dispose() {
          this._isDisposed = !0;
        }
        handleChanges() {
          this._beginBackgroundTokenization();
        }
        _beginBackgroundTokenization() {
          this._isScheduled || !this._tokenizerWithStateStore._textModel.isAttachedToEditor() || !this._hasLinesToTokenize() || (this._isScheduled = !0, jfe(e => {
            this._isScheduled = !1, this._backgroundTokenizeWithDeadline(e);
          }));
        }
        _backgroundTokenizeWithDeadline(e) {
          const t = Date.now() + e.timeRemaining(),
            n = () => {
              this._isDisposed || !this._tokenizerWithStateStore._textModel.isAttachedToEditor() || !this._hasLinesToTokenize() || (this._backgroundTokenizeForAtLeast1ms(), Date.now() < t ? Gre(n) : this._beginBackgroundTokenization());
            };
          n();
        }
        _backgroundTokenizeForAtLeast1ms() {
          const e = this._tokenizerWithStateStore._textModel.getLineCount(),
            t = new LBt(),
            n = Dk.create(!1);
          do if (n.elapsed() > 1 || this._tokenizeOneInvalidLine(t) >= e) break; while (this._hasLinesToTokenize());
          this._backgroundTokenStore.setTokens(t.finalize()), this.checkFinished();
        }
        _hasLinesToTokenize() {
          return this._tokenizerWithStateStore ? !this._tokenizerWithStateStore.store.allStatesValid() : !1;
        }
        _tokenizeOneInvalidLine(e) {
          const t = this._tokenizerWithStateStore?.getFirstInvalidLine();
          return t ? (this._tokenizerWithStateStore.updateTokensUntilLine(e, t.lineNumber), t.lineNumber) : this._tokenizerWithStateStore._textModel.getLineCount() + 1;
        }
        checkFinished() {
          this._isDisposed || this._tokenizerWithStateStore.store.allStatesValid() && this._backgroundTokenStore.backgroundTokenizationFinished();
        }
        requestTokens(e, t) {
          this._tokenizerWithStateStore.store.invalidateEndStateRange(new Zl(e, t));
        }
      };
    }
  }),
  Hzc,
  Wzc,
  Gzc,
  Yas,
  Xas = W({
    "tokens.js"() {
      "use strict";

      I(), br(), gn(), Ct(), we(), bA(), Hzc = class {
        constructor() {
          this._onDidChangeVisibleRanges = new be(), this.onDidChangeVisibleRanges = this._onDidChangeVisibleRanges.event, this._views = new Set();
        }
        attachView() {
          const e = new Wzc(t => {
            this._onDidChangeVisibleRanges.fire({
              view: e,
              state: t
            });
          });
          return this._views.add(e), e;
        }
        detachView(e) {
          this._views.delete(e), this._onDidChangeVisibleRanges.fire({
            view: e,
            state: void 0
          });
        }
      }, Wzc = class {
        constructor(e) {
          this.handleStateChange = e;
        }
        setVisibleLines(e, t) {
          const n = e.map(i => new Zl(i.startLineNumber, i.endLineNumber + 1));
          this.handleStateChange({
            visibleLineRanges: n,
            stabilized: t
          });
        }
      }, Gzc = class extends Ee {
        constructor(e) {
          super(), this._refreshTokens = e, this.runner = this._register(new sc(() => this.update(), 50)), this._computedLineRanges = [], this._lineRanges = [];
        }
        get lineRanges() {
          return this._lineRanges;
        }
        update() {
          nh(this._computedLineRanges, this._lineRanges, (e, t) => e.equals(t)) || (this._computedLineRanges = this._lineRanges, this._refreshTokens());
        }
        handleStateChange(e) {
          this._lineRanges = e.visibleLineRanges, e.stabilized ? (this.runner.cancel(), this.update()) : this.runner.schedule();
        }
      }, Yas = class extends Ee {
        constructor(e, t, n) {
          super(), this._languageIdCodec = e, this._textModel = t, this.getLanguageId = n, this._onDidChangeTokens = this._register(new be()), this.onDidChangeTokens = this._onDidChangeTokens.event;
        }
        get backgroundTokenizationState() {
          return this._backgroundTokenizationState;
        }
        tokenizeIfCheap(e) {
          this.isCheapToTokenize(e) && this.forceTokenization(e);
        }
      };
    }
  });
function A6(e) {
  return e.token !== void 0;
}
function jzc(e, t) {
  let n = e;
  const i = [];
  let r;
  for (;;) {
    if (t.height === n.height) {
      r = t;
      break;
    }
    if (A6(n)) throw new Error("unexpected");
    i.push(n), n = n.lastChild();
  }
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r && (o.children.length >= 3 ? r = qYe.create(o.unappendChild(), r) : (o.appendChild(r), r = void 0));
  }
  if (r) {
    const s = new qYe(r.height + 1);
    return s.appendChild(e), s.appendChild(r), s;
  } else return e;
}
function JWg(e, t) {
  let n = e;
  const i = [];
  for (; t.height !== n.height;) {
    if (A6(n)) throw new Error("unexpected");
    i.push(n), n = n.children[0];
  }
  let r = t;
  for (let s = i.length - 1; s >= 0; s--) {
    const o = i[s];
    r && (o.children.length >= 3 ? r = qYe.create(r, o.unprependChild()) : (o.prependChild(r), r = void 0));
  }
  return r ? qYe.create(r, e) : e;
}
function eGg(e, t) {
  return e.height === t.height ? qYe.create(e, t) : e.height > t.height ? jzc(e, t) : JWg(t, e);
}