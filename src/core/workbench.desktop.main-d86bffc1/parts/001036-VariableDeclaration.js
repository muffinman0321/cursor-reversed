var J3,
  DMs,
  _G,
  yQe,
  njl,
  ijl,
  PMs = W({
    "decode.js"() {
      I(), JGl(), JGl(), w2f(), C2f(), T2f(), (function (e) {
        e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
      })(J3 || (J3 = {})), DMs = 32, (function (e) {
        e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
      })(_G || (_G = {})), (function (e) {
        e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
      })(yQe || (yQe = {})), njl = class {
        constructor(e, t, n) {
          this.decodeTree = e, this.emitCodePoint = t, this.errors = n, this.state = _G.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = yQe.Strict, this.runConsumed = 0;
        }
        startEntity(e) {
          this.decodeMode = e, this.state = _G.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1, this.runConsumed = 0;
        }
        write(e, t) {
          switch (this.state) {
            case _G.EntityStart:
              return e.charCodeAt(t) === J3.NUM ? (this.state = _G.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = _G.NamedEntity, this.stateNamedEntity(e, t));
            case _G.NumericStart:
              return this.stateNumericStart(e, t);
            case _G.NumericDecimal:
              return this.stateNumericDecimal(e, t);
            case _G.NumericHex:
              return this.stateNumericHex(e, t);
            case _G.NamedEntity:
              return this.stateNamedEntity(e, t);
          }
        }
        stateNumericStart(e, t) {
          return t >= e.length ? -1 : (e.charCodeAt(t) | DMs) === J3.LOWER_X ? (this.state = _G.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = _G.NumericDecimal, this.stateNumericDecimal(e, t));
        }
        stateNumericHex(e, t) {
          for (; t < e.length;) {
            const n = e.charCodeAt(t);
            if (MMs(n) || E2f(n)) {
              const i = n <= J3.NINE ? n - J3.ZERO : (n | DMs) - J3.LOWER_A + 10;
              this.result = this.result * 16 + i, this.consumed++, t++;
            } else return this.emitNumericEntity(n, 3);
          }
          return -1;
        }
        stateNumericDecimal(e, t) {
          for (; t < e.length;) {
            const n = e.charCodeAt(t);
            if (MMs(n)) this.result = this.result * 10 + (n - J3.ZERO), this.consumed++, t++;else return this.emitNumericEntity(n, 2);
          }
          return -1;
        }
        emitNumericEntity(e, t) {
          var n;
          if (this.consumed <= t) return (n = this.errors) === null || n === void 0 || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
          if (e === J3.SEMI) this.consumed += 1;else if (this.decodeMode === yQe.Strict) return 0;
          return this.emitCodePoint(S2f(this.result), this.consumed), this.errors && (e !== J3.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
        }
        stateNamedEntity(e, t) {
          const {
            decodeTree: n
          } = this;
          let i = n[this.treeIndex],
            r = (i & Yee.VALUE_LENGTH) >> 14;
          for (; t < e.length;) {
            if (r === 0 && (i & Yee.FLAG13) !== 0) {
              const o = (i & Yee.BRANCH_LENGTH) >> 7;
              if (this.runConsumed === 0) {
                const a = i & Yee.JUMP_TABLE;
                if (e.charCodeAt(t) !== a) return this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                t++, this.excess++, this.runConsumed++;
              }
              for (; this.runConsumed < o;) {
                if (t >= e.length) return -1;
                const a = this.runConsumed - 1,
                  c = n[this.treeIndex + 1 + (a >> 1)],
                  l = a % 2 === 0 ? c & 255 : c >> 8 & 255;
                if (e.charCodeAt(t) !== l) return this.runConsumed = 0, this.result === 0 ? 0 : this.emitNotTerminatedNamedEntity();
                t++, this.excess++, this.runConsumed++;
              }
              this.runConsumed = 0, this.treeIndex += 1 + (o >> 1), i = n[this.treeIndex], r = (i & Yee.VALUE_LENGTH) >> 14;
            }
            if (t >= e.length) break;
            const s = e.charCodeAt(t);
            if (s === J3.SEMI && r !== 0 && (i & Yee.FLAG13) !== 0) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
            if (this.treeIndex = R2f(n, i, this.treeIndex + Math.max(1, r), s), this.treeIndex < 0) return this.result === 0 || this.decodeMode === yQe.Attribute && (r === 0 || x2f(s)) ? 0 : this.emitNotTerminatedNamedEntity();
            if (i = n[this.treeIndex], r = (i & Yee.VALUE_LENGTH) >> 14, r !== 0) {
              if (s === J3.SEMI) return this.emitNamedEntityData(this.treeIndex, r, this.consumed + this.excess);
              this.decodeMode !== yQe.Strict && (i & Yee.FLAG13) === 0 && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
            }
            t++, this.excess++;
          }
          return -1;
        }
        emitNotTerminatedNamedEntity() {
          var e;
          const {
              result: t,
              decodeTree: n
            } = this,
            i = (n[t] & Yee.VALUE_LENGTH) >> 14;
          return this.emitNamedEntityData(t, i, this.consumed), (e = this.errors) === null || e === void 0 || e.missingSemicolonAfterCharacterReference(), this.consumed;
        }
        emitNamedEntityData(e, t, n) {
          const {
            decodeTree: i
          } = this;
          return this.emitCodePoint(t === 1 ? i[e] & ~(Yee.VALUE_LENGTH | Yee.FLAG13) : i[e + 1], n), t === 3 && this.emitCodePoint(i[e + 2], n), n;
        }
        end() {
          var e;
          switch (this.state) {
            case _G.NamedEntity:
              return this.result !== 0 && (this.decodeMode !== yQe.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
            case _G.NumericDecimal:
              return this.emitNumericEntity(0, 2);
            case _G.NumericHex:
              return this.emitNumericEntity(0, 3);
            case _G.NumericStart:
              return (e = this.errors) === null || e === void 0 || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
            case _G.EntityStart:
              return 0;
          }
        }
      }, ijl = A2f(tjl);
    }
  }),
  D2f,
  LMs = W({
    "escape.js"() {
      I(), D2f = String.prototype.codePointAt == null ? (e, t) => (e.charCodeAt(t) & 64512) === 55296 ? (e.charCodeAt(t) - 55296) * 1024 + e.charCodeAt(t + 1) - 56320 + 65536 : e.charCodeAt(t) : (e, t) => e.codePointAt(t);
    }
  }),
  P2f = W({
    "encode-shared.js"() {
      I();
    }
  }),
  L2f = W({
    "encode-html.js"() {
      I(), P2f();
    }
  }),
  N2f = W({
    "encode.js"() {
      I(), LMs(), L2f();
    }
  }),
  rjl,
  sjl,
  O2f = W({
    "index.js"() {
      I(), PMs(), PMs(), N2f(), LMs(), LMs(), (function (e) {
        e[e.XML = 0] = "XML", e[e.HTML = 1] = "HTML";
      })(rjl || (rjl = {})), (function (e) {
        e[e.UTF8 = 0] = "UTF8", e[e.ASCII = 1] = "ASCII", e[e.Extensive = 2] = "Extensive", e[e.Attribute = 3] = "Attribute", e[e.Text = 4] = "Text";
      })(sjl || (sjl = {}));
    }
  });
function R2i(e) {
  throw new Error('Could not dynamically require "' + e + '". Please configure the dynamicRequireTargets or/and ignoreDynamicRequires option of @rollup/plugin-commonjs appropriately for this require call to work.');
}
var F2f = W({
    "_commonjs-dynamic-modules.js"() {
      "use strict";

      I();
    }
  }),
  u8t,
  B2f = W({
    "elk.bundled2.js"() {
      "use strict";

      I(), u8t = {
        exports: {}
      };
    }
  });