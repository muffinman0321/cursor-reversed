var K8,
  D1a,
  WZ,
  Bkt,
  FKh,
  BKh,
  N1a = L({
    "decode.js"() {
      E(), NKh(), NKh(), Uz1(), jz1(), $z1(), (function (t) {
        t[t.NUM = 35] = "NUM", t[t.SEMI = 59] = "SEMI", t[t.EQUALS = 61] = "EQUALS", t[t.ZERO = 48] = "ZERO", t[t.NINE = 57] = "NINE", t[t.LOWER_A = 97] = "LOWER_A", t[t.LOWER_F = 102] = "LOWER_F", t[t.LOWER_X = 120] = "LOWER_X", t[t.LOWER_Z = 122] = "LOWER_Z", t[t.UPPER_A = 65] = "UPPER_A", t[t.UPPER_F = 70] = "UPPER_F", t[t.UPPER_Z = 90] = "UPPER_Z";
      })(K8 || (K8 = {})), D1a = 32, (function (t) {
        t[t.EntityStart = 0] = "EntityStart", t[t.NumericStart = 1] = "NumericStart", t[t.NumericDecimal = 2] = "NumericDecimal", t[t.NumericHex = 3] = "NumericHex", t[t.NamedEntity = 4] = "NamedEntity";
      })(WZ || (WZ = {})), (function (t) {
        t[t.Legacy = 0] = "Legacy", t[t.Strict = 1] = "Strict", t[t.Attribute = 2] = "Attribute";
      })(Bkt || (Bkt = {})), FKh = class {
        constructor(t, e, n) {
          this.decodeTree = t, this.emitCodePoint = e, this.errors = n, this.state = WZ.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = Bkt.Strict, this.runConsumed = 0;
        }
        startEntity(t) {
          this.decodeMode = t, this.state = WZ.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1, this.runConsumed = 0;
        }
        write(t, e) {
          switch (this.state) {
            case WZ.EntityStart:
              return t.charCodeAt(e) === K8.NUM ? (this.state = WZ.NumericStart, this.consumed += 1, this.stateNumericStart(t, e + 1)) : (this.state = WZ.NamedEntity, this.stateNamedEntity(t, e));
            case WZ.NumericStart:
              return this.stateNumericStart(t, e);
            case WZ.NumericDecimal:
              return this.stateNumericDecimal(t, e);
            case WZ.NumericHex:
              return this.stateNumericHex(t, e);
            case WZ.NamedEntity:
              return this.stateNamedEntity(t, e);
          }
        }
        stateNumericStart(t, e) {
          return e >= t.length ? -1 : (t.charCodeAt(e) | D1a) === K8.LOWER_X ? (this.state = WZ.NumericHex, this.consumed += 1, this.stateNumericHex(t, e + 1)) : (this.state = WZ.NumericDecimal, this.stateNumericDecimal(t, e));
        }
        stateNumericHex(t, e) {
          for (; e < t.length;) {
            const n = t.charCodeAt(e);
            if (M1a(n) || Hz1(n)) {
              const i = n <= K8.NINE ? n - K8.ZERO : (n | D1a) - K8.LOWER_A + 10;
              this.result = this.result * 16 + i, this.consumed++, e++;
            } else return this.emitNumericEntity(n, 3);
          }
          return -1;
        }
        stateNumericDecimal(t, e) {
          for (; e < t.length;) {
            const n = t.charCodeAt(e);
            if (M1a(n)) this.result = this.result * 10 + (n - K8.ZERO), this.consumed++, e++;else return this.emitNumericEntity(n, 2);
          }
          return -1;
        }
        emitNumericEntity(t, e) {
          var n;
          if (this.consumed <= e) return (n = this.errors) === null || n === void 0 || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (t === K8.SEMI) this.consumed += 1;else if (this.decodeMode === Bkt.Strict) return 0;
          return this.emitCodePoint(Fz1(this.result), this.consumed), this.errors && (t !== K8.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(t, e) {
          const {
            decodeTree: n
          } = this;
          let i = n[this.treeIndex],
            r = (i & Fhe.VALUE_LENGTH) >> 14;
          for (; e < t.length;) {
            if (r === 0 && (i & Fhe.FLAG13) !== 0) {
              const o = (i & Fhe.BRANCH_LENGTH) >> 7;
              if (this.runConsumed === 0) {
                const a = i & Fhe.JUMP_TABLE;
                if (t.charCodeAt(e) !== a) return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                e++, this.excess++, this.runConsumed++;
              }
              for (; this.runConsumed < o;) {
                if (e >= t.length) return -1;
                const a = this.runConsumed - 1,
                  l = n[this.treeIndex + 1 + (a >> 1)],
                  c = a % 2 === 0 ? l & 255 : l >> 8 & 255;
                if (t.charCodeAt(e) !== c) return this.runConsumed = 0, this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                e++, this.excess++, this.runConsumed++;
              }
              this.runConsumed = 0, this.treeIndex += 1 + (o >> 1), i = n[this.treeIndex], r = (i & Fhe.VALUE_LENGTH) >> 14;
            }
            if (e >= t.length) break;
            const s = t.charCodeAt(e);
            if (s === K8.SEMI && r !== 0 && (i & Fhe.FLAG13) !== 0) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
            if (this.treeIndex = zz1(n, i, this.treeIndex + Math.max(1, r), s), this.treeIndex < 0) return this.result === 0 || this.decodeMode === Bkt.Attribute && (r === 0 || Gz1(s)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (i = n[this.treeIndex], r = (i & Fhe.VALUE_LENGTH) >> 14, r !== 0) {
              if (s === K8.SEMI) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
              this.decodeMode !== Bkt.Strict && (i & Fhe.FLAG13) === 0 && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
            e++, this.excess++;
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var t;
          const {
              result: e,
              decodeTree: n
            } = this,
            i = (n[e] & Fhe.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(e, i, this.consumed), (t = this.errors) === null || t === void 0 || t.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(t, e, n) {
          const {
            decodeTree: i
          } = this;
          return this.emitCodePoint(e === 1 ? i[t] & ~(Fhe.VALUE_LENGTH | Fhe.FLAG13) : i[t + 1], n), e === 3 && this.emitCodePoint(i[t + 2], n), n;
        }
        end() {
          var t;
          switch (this.state) {
            case WZ.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== Bkt.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case WZ.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case WZ.NumericHex:
              return this.emitNumericEntity(0, 3);
            case WZ.NumericStart:
              return (t = this.errors) === null || t === void 0 || t.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case WZ.EntityStart:
              return 0;
          }
        }
      }, BKh = qz1(OKh);
    }
  }),
  Kz1,
  L1a = L({
    "escape.js"() {
      E(), Kz1 = String.prototype.codePointAt == null ? (t, e) => (t.charCodeAt(e) & 64512) === 55296 ? (t.charCodeAt(e) - 55296) * 1024 + t.charCodeAt(e + 1) - 56320 + 65536 : t.charCodeAt(e) : (t, e) => t.codePointAt(e);
    }
  }),
  Yz1 = L({
    "encode-shared.js"() {
      E();
    }
  }),
  Xz1 = L({
    "encode-html.js"() {
      E(), Yz1();
    }
  }),
  Qz1 = L({
    "encode.js"() {
      E(), L1a(), Xz1();
    }
  }),
  UKh,
  jKh,
  Zz1 = L({
    "index.js"() {
      E(), N1a(), N1a(), Qz1(), L1a(), L1a(), (function (t) {
        t[t.XML = 0] = "XML", t[t.HTML = 1] = "HTML";
      })(UKh || (UKh = {})), (function (t) {
        t[t.UTF8 = 0] = "UTF8", t[t.ASCII = 1] = "ASCII", t[t.Extensive = 2] = "Extensive", t[t.Attribute = 3] = "Attribute", t[t.Text = 4] = "Text";
      })(jKh || (jKh = {}));
    }
  });
function _9r(t) {
  throw new Error('Could not dynamically require "' + t + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var Jz1 = L({
    "_commonjs-dynamic-modules.js"() {
      "use strict";

      E();
    }
  }),
  gkn,
  eV1 = L({
    "elk.bundled2.js"() {
      "use strict";

      E(), gkn = {
        exports: {}
      };
    }
  });