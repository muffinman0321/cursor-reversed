If,
  Zqt,
  x1,
  FP,
  Kqt,
  HSr,
  VSr,
  ZSr = Te({
    "decode.js"() {
      PSr(), DSr(), OSr(), _Si(), PSr(), DSr(), OSr(), (function (r) {
        r[r.NUM = 35] = "NUM", r[r.SEMI = 59] = "SEMI", r[r.EQUALS = 61] = "EQUALS", r[r.ZERO = 48] = "ZERO", r[r.NINE = 57] = "NINE", r[r.LOWER_A = 97] = "LOWER_A", r[r.LOWER_F = 102] = "LOWER_F", r[r.LOWER_X = 120] = "LOWER_X", r[r.LOWER_Z = 122] = "LOWER_Z", r[r.UPPER_A = 65] = "UPPER_A", r[r.UPPER_F = 70] = "UPPER_F", r[r.UPPER_Z = 90] = "UPPER_Z";
      })(If || (If = {})), Zqt = 32, i(Bje, "isNumber"), i(zSr, "isHexadecimalCharacter"), i(BSr, "isAsciiAlphaNumeric"), i(qSr, "isEntityInAttributeInvalidEnd"), (function (r) {
        r[r.EntityStart = 0] = "EntityStart", r[r.NumericStart = 1] = "NumericStart", r[r.NumericDecimal = 2] = "NumericDecimal", r[r.NumericHex = 3] = "NumericHex", r[r.NamedEntity = 4] = "NamedEntity";
      })(x1 || (x1 = {})), (function (r) {
        r[r.Legacy = 0] = "Legacy", r[r.Strict = 1] = "Strict", r[r.Attribute = 2] = "Attribute";
      })(FP || (FP = {})), Kqt = class {
        constructor(e, a, s) {
          this.decodeTree = e, this.emitCodePoint = a, this.errors = s, this.state = x1.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = FP.Strict, this.runConsumed = 0;
        }
        startEntity(e) {
          this.decodeMode = e, this.state = x1.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1, this.runConsumed = 0;
        }
        write(e, a) {
          switch (this.state) {
            case x1.EntityStart:
              return e.charCodeAt(a) === If.NUM ? (this.state = x1.NumericStart, this.consumed += 1, this.stateNumericStart(e, a + 1)) : (this.state = x1.NamedEntity, this.stateNamedEntity(e, a));
            case x1.NumericStart:
              return this.stateNumericStart(e, a);
            case x1.NumericDecimal:
              return this.stateNumericDecimal(e, a);
            case x1.NumericHex:
              return this.stateNumericHex(e, a);
            case x1.NamedEntity:
              return this.stateNamedEntity(e, a);
          }
        }
        stateNumericStart(e, a) {
          return a >= e.length ? -1 : (e.charCodeAt(a) | Zqt) === If.LOWER_X ? (this.state = x1.NumericHex, this.consumed += 1, this.stateNumericHex(e, a + 1)) : (this.state = x1.NumericDecimal, this.stateNumericDecimal(e, a));
        }
        stateNumericHex(e, a) {
          for (; a < e.length;) {
            const s = e.charCodeAt(a);
            if (Bje(s) || zSr(s)) {
              const l = s <= If.NINE ? s - If.ZERO : (s | Zqt) - If.LOWER_A + 10;
              this.result = this.result * 16 + l, this.consumed++, a++;
            } else return this.emitNumericEntity(s, 3);
          }
          return -1;
        }
        stateNumericDecimal(e, a) {
          for (; a < e.length;) {
            const s = e.charCodeAt(a);
            if (Bje(s)) this.result = this.result * 10 + (s - If.ZERO), this.consumed++, a++;else return this.emitNumericEntity(s, 2);
          }
          return -1;
        }
        emitNumericEntity(e, a) {
          var s;
          if (this.consumed <= a) return (s = this.errors) === null || s === void 0 || s.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (e === If.SEMI) this.consumed += 1;else if (this.decodeMode === FP.Strict) return 0;
          return this.emitCodePoint(NSr(this.result), this.consumed), this.errors && (e !== If.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(e, a) {
          const {
            decodeTree: s
          } = this;
          let l = s[this.treeIndex],
            u = (l & _w.VALUE_LENGTH) >> 14;
          for (; a < e.length;) {
            if (u === 0 && (l & _w.FLAG13) !== 0) {
              const m = (l & _w.BRANCH_LENGTH) >> 7;
              if (this.runConsumed === 0) {
                const b = l & _w.JUMP_TABLE;
                if (e.charCodeAt(a) !== b) return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                a++, this.excess++, this.runConsumed++;
              }
              for (; this.runConsumed < m;) {
                if (a >= e.length) return -1;
                const b = this.runConsumed - 1,
                  g = s[this.treeIndex + 1 + (b >> 1)],
                  _ = b % 2 === 0 ? g & 255 : g >> 8 & 255;
                if (e.charCodeAt(a) !== _) return this.runConsumed = 0, this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                a++, this.excess++, this.runConsumed++;
              }
              this.runConsumed = 0, this.treeIndex += 1 + (m >> 1), l = s[this.treeIndex], u = (l & _w.VALUE_LENGTH) >> 14;
            }
            if (a >= e.length) break;
            const p = e.charCodeAt(a);
            if (p === If.SEMI && u !== 0 && (l & _w.FLAG13) !== 0) return this.emitNamedEntityData(this.treeIndex, u, this.consumed + this.excess);
            if (this.treeIndex = GSr(s, l, this.treeIndex + Math.max(1, u), p), this.treeIndex < 0) return this.result === 0 || this.decodeMode === FP.Attribute && (u === 0 || qSr(p)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (l = s[this.treeIndex], u = (l & _w.VALUE_LENGTH) >> 14, u !== 0) {
              if (p === If.SEMI) return this.emitNamedEntityData(this.treeIndex, u, this.consumed + this.excess);
              this.decodeMode !== FP.Strict && (l & _w.FLAG13) === 0 && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
            a++, this.excess++;
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var e;
          const {
              result: a,
              decodeTree: s
            } = this,
            l = (s[a] & _w.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(a, l, this.consumed), (e = this.errors) === null || e === void 0 || e.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(e, a, s) {
          const {
            decodeTree: l
          } = this;
          return this.emitCodePoint(a === 1 ? l[e] & ~(_w.VALUE_LENGTH | _w.FLAG13) : l[e + 1], s), a === 3 && this.emitCodePoint(l[e + 2], s), s;
        }
        end() {
          var e;
          switch (this.state) {
            case x1.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== FP.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case x1.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case x1.NumericHex:
              return this.emitNumericEntity(0, 3);
            case x1.NumericStart:
              return (e = this.errors) === null || e === void 0 || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case x1.EntityStart:
              return 0;
          }
        }
      }, i(Kqt, "EntityDecoder"), HSr = Kqt, i(USr, "getDecoder"), i(GSr, "determineBranch"), VSr = USr(FSr), i(WSr, "decodeXML");
    }
  }),
  vSi,
  Xqt = Te({
    "escape.js"() {
      vSi = String.prototype.codePointAt == null ? (r, e) => (r.charCodeAt(e) & 64512) === 55296 ? (r.charCodeAt(e) - 55296) * 1024 + r.charCodeAt(e + 1) - 56320 + 65536 : r.charCodeAt(e) : (r, e) => r.codePointAt(e);
    }
  }),
  kSi = Te({
    "encode-shared.js"() {}
  }),
  xSi = Te({
    "encode-html.js"() {
      kSi();
    }
  }),
  KSr = Te({
    "encode.js"() {
      Xqt(), xSi();
    }
  }),
  XSr,
  YSr,
  CSi = Te({
    "index.js"() {
      ZSr(), KSr(), Xqt(), ZSr(), KSr(), Xqt(), (function (r) {
        r[r.XML = 0] = "XML", r[r.HTML = 1] = "HTML";
      })(XSr || (XSr = {})), (function (r) {
        r[r.UTF8 = 0] = "UTF8", r[r.ASCII = 1] = "ASCII", r[r.Extensive = 2] = "Extensive", r[r.Attribute = 3] = "Attribute", r[r.Text = 4] = "Text";
      })(YSr || (YSr = {}));
    }
  })