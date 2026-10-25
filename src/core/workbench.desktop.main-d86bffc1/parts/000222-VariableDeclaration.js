var $sl = W({
    "proto-runtime.js"() {
      "use strict";

      I(), jps(), wYg(), Kps(), $Yg(), KYg(), XYg();
    }
  }),
  sms,
  Hsl = W({
    "field-list.js"() {
      "use strict";

      I(), sms = class {
        constructor(e, t) {
          this._fields = e, this._normalizer = t;
        }
        findJsonName(e) {
          if (!this.jsonNames) {
            const t = {};
            for (const n of this.list()) t[n.jsonName] = t[n.name] = n;
            this.jsonNames = t;
          }
          return this.jsonNames[e];
        }
        find(e) {
          if (!this.numbers) {
            const t = {};
            for (const n of this.list()) t[n.no] = n;
            this.numbers = t;
          }
          return this.numbers[e];
        }
        list() {
          return this.all || (this.all = this._normalizer(this._fields)), this.all;
        }
        byNumber() {
          return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, t) => e.no - t.no)), this.numbersAsc;
        }
        byMember() {
          if (!this.members) {
            this.members = [];
            const e = this.members;
            let t;
            for (const n of this.list()) n.oneof ? n.oneof !== t && (t = n.oneof, e.push(t)) : e.push(n);
          }
          return this.members;
        }
      };
    }
  });
function Wsl(e, t) {
  const n = Gsl(e);
  return t ? n : Ksl(zsl(n));
}
function ZYg(e) {
  return Wsl(e, !1);
}
function Gsl(e) {
  let t = !1;
  const n = [];
  for (let i = 0; i < e.length; i++) {
    let r = e.charAt(i);
    switch (r) {
      case "_":
        t = !0;
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        n.push(r), t = !1;
        break;
      default:
        t && (t = !1, r = r.toUpperCase()), n.push(r);
        break;
    }
  }
  return n.join("");
}
var jsl,
  Vsl,
  qsl,
  oms,
  zsl,
  Ksl,
  Bkn = W({
    "names.js"() {
      "use strict";

      I(), jsl = Gsl, Vsl = new Set(["constructor", "toString", "toJSON", "valueOf"]), qsl = new Set(["getType", "clone", "equals", "fromBinary", "fromJson", "fromJsonString", "toBinary", "toJson", "toJsonString", "toObject"]), oms = e => `${e}$`, zsl = e => qsl.has(e) ? oms(e) : e, Ksl = e => Vsl.has(e) ? oms(e) : e;
    }
  }),
  Ysl,
  QYg = W({
    "field.js"() {
      "use strict";

      I(), Bkn(), JMe(), Ysl = class {
        constructor(e) {
          this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = ZYg(e);
        }
        addField(e) {
          N5(e.oneof === this, `field ${e.name} not one of ${this.name}`), this.fields.push(e);
        }
        findField(e) {
          if (!this._lookup) {
            this._lookup = Object.create(null);
            for (let t = 0; t < this.fields.length; t++) this._lookup[this.fields[t].localName] = this.fields[t];
          }
          return this._lookup[e];
        }
      };
    }
  });
function Xsl(e, t) {
  const n = [];
  let i;
  for (const r of typeof e == "function" ? e() : e) {
    const s = r;
    if (s.localName = Wsl(r.name, r.oneof !== void 0), s.jsonName = r.jsonName ?? jsl(r.name), s.repeated = r.repeated ?? !1, r.kind == "scalar" && (s.L = r.L ?? GXe.BIGINT), s.delimited = r.delimited ?? !1, s.req = r.req ?? !1, s.opt = r.opt ?? !1, r.packed === void 0 && (t ? s.packed = r.kind == "enum" || r.kind == "scalar" && r.T != Wc.BYTES && r.T != Wc.STRING : s.packed = !1), r.oneof !== void 0) {
      const o = typeof r.oneof == "string" ? r.oneof : r.oneof.name;
      (!i || i.name != o) && (i = new Ysl(o)), s.oneof = i, i.addField(s);
    }
    n.push(s);
  }
  return n;
}