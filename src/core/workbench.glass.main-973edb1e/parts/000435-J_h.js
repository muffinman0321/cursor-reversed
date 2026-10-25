function J_h(t, e) {
  if (kSt(t)) for (let n = 0; n < t.items.length; ++n) {
    let i = t.items[n];
    if (!mB(i)) {
      if (SSt(i)) {
        i.items.length > 1 && e("Each pair must have its own sequence indicator");
        const r = i.items[0] || new i_e(new nC(null));
        if (i.commentBefore && (r.key.commentBefore = r.key.commentBefore ? `${i.commentBefore}
${r.key.commentBefore}` : i.commentBefore), i.comment) {
          const s = r.value ?? r.key;
          s.comment = s.comment ? `${i.comment}
${s.comment}` : i.comment;
        }
        i = r;
      }
      t.items[n] = mB(i) ? i : new i_e(i);
    }
  } else e("Expected a sequence for this tag");
  return t;
}
function ebh(t, e, n) {
  const {
      replacer: i
    } = n,
    r = new CSt(t);
  r.tag = "tag:yaml.org,2002:pairs";
  let s = 0;
  if (e && Symbol.iterator in Object(e)) for (let o of e) {
    typeof i == "function" && (o = i.call(e, String(s++), o));
    let a, l;
    if (Array.isArray(o)) {
      if (o.length === 2) a = o[0], l = o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);
    } else if (o && o instanceof Object) {
      const c = Object.keys(o);
      if (c.length === 1) a = c[0], l = o[a];else throw new TypeError(`Expected tuple with one key, not ${c.length} keys`);
    } else a = o;
    r.items.push(Pra(a, l, n));
  }
  return r;
}
var WDr,
  Ura = L({
    "pairs.js"() {
      E(), hR(), fUt(), WY(), bUt(), WDr = {
        collection: "seq",
        default: !1,
        tag: "tag:yaml.org,2002:pairs",
        resolve: J_h,
        createNode: ebh
      };
    }
  }),
  pdi,
  GDr,
  tbh = L({
    "omap.js"() {
      E(), hR(), mUt(), vUt(), bUt(), Ura(), pdi = class Cuy extends CSt {
        constructor() {
          super(), this.add = L0e.prototype.add.bind(this), this.delete = L0e.prototype.delete.bind(this), this.get = L0e.prototype.get.bind(this), this.has = L0e.prototype.has.bind(this), this.set = L0e.prototype.set.bind(this), this.tag = Cuy.tag;
        }
        toJSON(e, n) {
          if (!n) return super.toJSON(e);
          const i = new Map();
          n?.onCreate && n.onCreate(i);
          for (const r of this.items) {
            let s, o;
            if (mB(r) ? (s = FRe(r.key, "", n), o = FRe(r.value, s, n)) : s = FRe(r, "", n), i.has(s)) throw new Error("Ordered maps must not include duplicate keys");
            i.set(s, o);
          }
          return i;
        }
        static from(e, n, i) {
          const r = ebh(e, n, i),
            s = new this();
          return s.items = r.items, s;
        }
      }, pdi.tag = "tag:yaml.org,2002:omap", GDr = {
        collection: "seq",
        identify: t => t instanceof Map,
        nodeClass: pdi,
        default: !1,
        tag: "tag:yaml.org,2002:omap",
        resolve(t, e) {
          const n = J_h(t, e),
            i = [];
          for (const {
            key: r
          } of n.items) QN(r) && (i.includes(r.value) ? e(`Ordered maps must not include duplicate keys: ${r.value}`) : i.push(r.value));
          return Object.assign(new pdi(), n);
        },
        createNode: (t, e, n) => pdi.from(t, e, n)
      };
    }
  });
function nbh({
  value: t,
  source: e
}, n) {
  return e && (t ? jra : $ra).test.test(e) ? e : t ? n.options.trueStr : n.options.falseStr;
}
var jra,
  $ra,
  rS1 = L({
    "bool.js"() {
      E(), WY(), jra = {
        identify: t => t === !0,
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
        resolve: () => new nC(!0),
        stringify: nbh
      }, $ra = {
        identify: t => t === !1,
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
        resolve: () => new nC(!1),
        stringify: nbh
      };
    }
  }),
  ibh,
  rbh,
  sbh,
  sS1 = L({
    "float.js"() {
      E(), WY(), udi(), ibh = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: t => t.slice(-3).toLowerCase() === "nan" ? NaN : t[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
        stringify: z6e
      }, rbh = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
        resolve: t => parseFloat(t.replace(/_/g, "")),
        stringify(t) {
          const e = Number(t.value);
          return isFinite(e) ? e.toExponential() : z6e(t);
        }
      }, sbh = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
        resolve(t) {
          const e = new nC(parseFloat(t.replace(/_/g, ""))),
            n = t.indexOf(".");
          if (n !== -1) {
            const i = t.substring(n + 1).replace(/_/g, "");
            i[i.length - 1] === "0" && (e.minFractionDigits = i.length);
          }
          return e;
        },
        stringify: z6e
      };
    }
  });
function qDr(t, e, n, {
  intAsBigInt: i
}) {
  const r = t[0];
  if ((r === "-" || r === "+") && (e += 1), t = t.substring(e).replace(/_/g, ""), i) {
    switch (n) {
      case 2:
        t = `0b${t}`;
        break;
      case 8:
        t = `0o${t}`;
        break;
      case 16:
        t = `0x${t}`;
        break;
    }
    const o = BigInt(t);
    return r === "-" ? BigInt(-1) * o : o;
  }
  const s = parseInt(t, n);
  return r === "-" ? -1 * s : s;
}
function Hra(t, e, n) {
  const {
    value: i
  } = t;
  if (Byn(i)) {
    const r = i.toString(e);
    return i < 0 ? "-" + n + r.substr(1) : n + r;
  }
  return z6e(t);
}
var Byn,
  obh,
  abh,
  lbh,
  cbh,
  oS1 = L({
    "int.js"() {
      E(), udi(), Byn = t => typeof t == "bigint" || Number.isInteger(t), obh = {
        identify: Byn,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "BIN",
        test: /^[-+]?0b[0-1_]+$/,
        resolve: (t, e, n) => qDr(t, 2, 2, n),
        stringify: t => Hra(t, 2, "0b")
      }, abh = {
        identify: Byn,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^[-+]?0[0-7_]+$/,
        resolve: (t, e, n) => qDr(t, 1, 8, n),
        stringify: t => Hra(t, 8, "0")
      }, lbh = {
        identify: Byn,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9][0-9_]*$/,
        resolve: (t, e, n) => qDr(t, 0, 10, n),
        stringify: z6e
      }, cbh = {
        identify: Byn,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^[-+]?0x[0-9a-fA-F_]+$/,
        resolve: (t, e, n) => qDr(t, 2, 16, n),
        stringify: t => Hra(t, 16, "0x")
      };
    }
  }),
  mdi,
  zDr,
  ubh = L({
    "set.js"() {
      E(), hR(), fUt(), vUt(), mdi = class Tuy extends L0e {
        constructor(e) {
          super(e), this.tag = Tuy.tag;
        }
        add(e) {
          let n;
          mB(e) ? n = e : e && typeof e == "object" && "key" in e && "value" in e && e.value === null ? n = new i_e(e.key, null) : n = new i_e(e, null), gUt(this.items, n.key) || this.items.push(n);
        }
        get(e, n) {
          const i = gUt(this.items, e);
          return !n && mB(i) ? QN(i.key) ? i.key.value : i.key : i;
        }
        set(e, n) {
          if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
          const i = gUt(this.items, e);
          i && !n ? this.items.splice(this.items.indexOf(i), 1) : !i && n && this.items.push(new i_e(e));
        }
        toJSON(e, n) {
          return super.toJSON(e, n, Set);
        }
        toString(e, n, i) {
          if (!e) return JSON.stringify(this);
          if (this.hasAllNullValues(!0)) return super.toString(Object.assign({}, e, {
            allNullValues: !0
          }), n, i);
          throw new Error("Set items must all have null values");
        }
        static from(e, n, i) {
          const {
              replacer: r
            } = i,
            s = new this(e);
          if (n && Symbol.iterator in Object(n)) for (let o of n) typeof r == "function" && (o = r.call(n, o, o)), s.items.push(Pra(o, null, i));
          return s;
        }
      }, mdi.tag = "tag:yaml.org,2002:set", zDr = {
        collection: "map",
        identify: t => t instanceof Set,
        nodeClass: mdi,
        default: !1,
        tag: "tag:yaml.org,2002:set",
        createNode: (t, e, n) => mdi.from(t, e, n),
        resolve(t, e) {
          if (SSt(t)) {
            if (t.hasAllNullValues(!0)) return Object.assign(new mdi(), t);
            e("Set items must all have null values");
          } else e("Expected a mapping for this tag");
          return t;
        }
      };
    }
  });
function Wra(t, e) {
  const n = t[0],
    i = n === "-" || n === "+" ? t.substring(1) : t,
    r = o => e ? BigInt(o) : Number(o),
    s = i.replace(/_/g, "").split(":").reduce((o, a) => o * r(60) + r(a), r(0));
  return n === "-" ? r(-1) * s : s;
}
function dbh(t) {
  let {
      value: e
    } = t,
    n = o => o;
  if (typeof e == "bigint") n = o => BigInt(o);else if (isNaN(e) || !isFinite(e)) return z6e(t);
  let i = "";
  e < 0 && (i = "-", e *= n(-1));
  const r = n(60),
    s = [e % r];
  return e < 60 ? s.unshift(0) : (e = (e - s[0]) / r, s.unshift(e % r), e >= 60 && (e = (e - s[0]) / r, s.unshift(e))), i + s.map(o => String(o).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var Gra,
  qra,
  fdi,
  hbh = L({
    "timestamp.js"() {
      E(), udi(), Gra = {
        identify: t => typeof t == "bigint" || Number.isInteger(t),
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
        resolve: (t, e, {
          intAsBigInt: n
        }) => Wra(t, n),
        stringify: dbh
      }, qra = {
        identify: t => typeof t == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
        resolve: t => Wra(t, !1),
        stringify: dbh
      }, fdi = {
        identify: t => t instanceof Date,
        default: !0,
        tag: "tag:yaml.org,2002:timestamp",
        test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
        resolve(t) {
          const e = t.match(fdi.test);
          if (!e) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
          const [, n, i, r, s, o, a] = e.map(Number),
            l = e[7] ? Number((e[7] + "00").substr(1, 3)) : 0;
          let c = Date.UTC(n, i - 1, r, s || 0, o || 0, a || 0, l);
          const u = e[8];
          if (u && u !== "Z") {
            let d = Wra(u, !1);
            Math.abs(d) < 30 && (d *= 60), c -= 6e4 * d;
          }
          return new Date(c);
        },
        stringify: ({
          value: t
        }) => t?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
      };
    }
  }),
  zra,
  aS1 = L({
    "schema.js"() {
      E(), odi(), Mra(), adi(), UDr(), Z_h(), rS1(), sS1(), oS1(), Rra(), tbh(), Ura(), ubh(), hbh(), zra = [_Ut, yUt, ldi, cdi, jra, $ra, obh, abh, lbh, cbh, ibh, rbh, sbh, HDr, GHe, GDr, WDr, zDr, Gra, qra, fdi];
    }
  });
function Vra(t, e, n) {
  const i = Kra.get(e);
  if (i && !t) return n && !i.includes(GHe) ? i.concat(GHe) : i.slice();
  let r = i;
  if (!r) if (Array.isArray(t)) r = [];else {
    const s = Array.from(Kra.keys()).filter(o => o !== "yaml11").map(o => JSON.stringify(o)).join(", ");
    throw new Error(`Unknown schema "${e}"; use one of ${s} or define customTags array`);
  }
  if (Array.isArray(t)) for (const s of t) r = r.concat(s);else typeof t == "function" && (r = t(r.slice()));
  return n && (r = r.concat(GHe)), r.reduce((s, o) => {
    const a = typeof o == "string" ? Yra[o] : o;
    if (!a) {
      const l = JSON.stringify(o),
        c = Object.keys(Yra).map(u => JSON.stringify(u)).join(", ");
      throw new Error(`Unknown custom tag ${l}; use one of ${c}`);
    }
    return s.includes(a) || s.push(a), s;
  }, []);
}
var Kra,
  Yra,
  pbh,
  lS1 = L({
    "tags.js"() {
      E(), odi(), Mra(), adi(), UDr(), W_h(), G_h(), z_h(), nS1(), iS1(), Z_h(), Rra(), tbh(), Ura(), aS1(), ubh(), hbh(), Kra = new Map([["core", V_h], ["failsafe", [_Ut, yUt, ldi]], ["json", Q_h], ["yaml11", zra], ["yaml-1.1", zra]]), Yra = {
        binary: HDr,
        bool: jDr,
        float: Lra,
        floatExp: Nra,
        floatNaN: Dra,
        floatTime: qra,
        int: Fra,
        intHex: Bra,
        intOct: Ora,
        intTime: Gra,
        map: _Ut,
        merge: GHe,
        null: cdi,
        omap: GDr,
        pairs: WDr,
        seq: yUt,
        set: zDr,
        timestamp: fdi
      }, pbh = {
        "tag:yaml.org,2002:binary": HDr,
        "tag:yaml.org,2002:merge": GHe,
        "tag:yaml.org,2002:omap": GDr,
        "tag:yaml.org,2002:pairs": WDr,
        "tag:yaml.org,2002:set": zDr,
        "tag:yaml.org,2002:timestamp": fdi
      };
    }
  }),
  mbh,
  fbh,
  gbh = L({
    "Schema.js"() {
      E(), hR(), odi(), adi(), UDr(), lS1(), mbh = (t, e) => t.key < e.key ? -1 : t.key > e.key ? 1 : 0, fbh = class Euy {
        constructor({
          compat: e,
          customTags: n,
          merge: i,
          resolveKnownTags: r,
          schema: s,
          sortMapEntries: o,
          toStringDefaults: a
        }) {
          this.compat = Array.isArray(e) ? Vra(e, "compat") : e ? Vra(null, e) : null, this.name = typeof s == "string" && s || "core", this.knownTags = r ? pbh : {}, this.tags = Vra(n, this.name, i), this.toStringOptions = a ?? null, Object.defineProperty(this, pit, {
            value: _Ut
          }), Object.defineProperty(this, G6e, {
            value: ldi
          }), Object.defineProperty(this, dUt, {
            value: yUt
          }), this.sortMapEntries = typeof o == "function" ? o : o === !0 ? mbh : null;
        }
        clone() {
          const e = Object.create(Euy.prototype, Object.getOwnPropertyDescriptors(this));
          return e.tags = this.tags.slice(), e;
        }
      };
    }
  });
function cS1(t, e) {
  const n = [];
  let i = e.directives === !0;
  if (e.directives !== !1 && t.directives) {
    const l = t.directives.toString(t);
    l ? (n.push(l), i = !0) : t.directives.docStart && (i = !0);
  }
  i && n.push("---");
  const r = N_h(t, e),
    {
      commentString: s
    } = r.options;
  if (t.commentBefore) {
    n.length !== 1 && n.unshift("");
    const l = s(t.commentBefore);
    n.unshift(mit(l, ""));
  }
  let o = !1,
    a = null;
  if (t.contents) {
    if (Yj(t.contents)) {
      if (t.contents.spaceBefore && i && n.push(""), t.contents.commentBefore) {
        const u = s(t.contents.commentBefore);
        n.push(mit(u, ""));
      }
      r.forceBlockIndent = !!t.comment, a = t.contents.comment;
    }
    const l = a ? void 0 : () => o = !0;
    let c = Fyn(t.contents, r, () => a = null, l);
    a && (c += wSt(c, "", s(a))), (c[0] === "|" || c[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${c}` : n.push(c);
  } else n.push(Fyn(t.contents, r));
  if (t.directives?.docEnd) {
    if (t.comment) {
      const l = s(t.comment);
      l.includes(`
`) ? (n.push("..."), n.push(mit(l, ""))) : n.push(`... ${l}`);
    } else n.push("...");
  } else {
    let l = t.comment;
    l && o && (l = l.replace(/^\n+/, "")), l && ((!o || a) && n[n.length - 1] !== "" && n.push(""), n.push(mit(s(l), "")));
  }
  return n.join(`
`) + `
`;
}
var uS1 = L({
  "stringifyDocument.js"() {
    E(), hR(), ODr(), PDr();
  }
});
function Uyn(t) {
  if (Kj(t)) return !0;
  throw new Error("Expected a YAML collection as document contents");
}
var Xra,
  VDr = L({
    "Document.js"() {
      E(), xDr(), Cra(), hR(), fUt(), mUt(), gbh(), uS1(), yra(), R_h(), ADr(), E_h(), Xra = class Iuy {
        constructor(e, n, i) {
          this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, N0e, {
            value: wDr
          });
          let r = null;
          typeof n == "function" || Array.isArray(n) ? r = n : i === void 0 && n && (i = n, n = void 0);
          const s = Object.assign({
            intAsBigInt: !1,
            keepSourceTokens: !1,
            logLevel: "warn",
            prettyErrors: !0,
            strict: !0,
            stringKeys: !1,
            uniqueKeys: !0,
            version: "1.2"
          }, i);
          this.options = s;
          let {
            version: o
          } = s;
          i?._directives ? (this.directives = i._directives.atDocument(), this.directives.yaml.explicit && (o = this.directives.yaml.version)) : this.directives = new pUt({
            version: o
          }), this.setSchema(o, i), this.contents = e === void 0 ? null : this.createNode(e, r, i);
        }
        clone() {
          const e = Object.create(Iuy.prototype, {
            [N0e]: {
              value: wDr
            }
          });
          return e.commentBefore = this.commentBefore, e.comment = this.comment, e.errors = this.errors.slice(), e.warnings = this.warnings.slice(), e.options = Object.assign({}, this.options), this.directives && (e.directives = this.directives.clone()), e.schema = this.schema.clone(), e.contents = Yj(this.contents) ? this.contents.clone(e.schema) : this.contents, this.range && (e.range = this.range.slice()), e;
        }
        add(e) {
          Uyn(this.contents) && this.contents.add(e);
        }
        addIn(e, n) {
          Uyn(this.contents) && this.contents.addIn(e, n);
        }
        createAlias(e, n) {
          if (!e.anchor) {
            const i = x_h(this);
            e.anchor = !n || i.has(n) ? A_h(n || "a", i) : n;
          }
          return new IDr(e.anchor);
        }
        createNode(e, n, i) {
          let r;
          if (typeof n == "function") e = n.call({
            "": e
          }, "", e), r = n;else if (Array.isArray(n)) {
            const _ = y => typeof y == "number" || y instanceof String || y instanceof Number,
              b = n.filter(_).map(String);
            b.length > 0 && (n = n.concat(b)), r = n;
          } else i === void 0 && n && (i = n, n = void 0);
          const {
              aliasDuplicateObjects: s,
              anchorPrefix: o,
              flow: a,
              keepUndefined: l,
              onTagObj: c,
              tag: u
            } = i ?? {},
            {
              onAnchor: d,
              setAnchors: h,
              sourceObjects: p
            } = W11(this, o || "a"),
            f = {
              aliasDuplicateObjects: s ?? !0,
              keepUndefined: l ?? !1,
              onAnchor: d,
              onTagObj: c,
              replacer: r,
              schema: this.schema,
              sourceObjects: p
            },
            g = edi(e, u, f);
          return a && Kj(g) && (g.flow = !0), h(), g;
        }
        createPair(e, n, i = {}) {
          const r = this.createNode(e, null, i),
            s = this.createNode(n, null, i);
          return new i_e(r, s);
        }
        delete(e) {
          return Uyn(this.contents) ? this.contents.delete(e) : !1;
        }
        deleteIn(e) {
          return Lyn(e) ? this.contents == null ? !1 : (this.contents = null, !0) : Uyn(this.contents) ? this.contents.deleteIn(e) : !1;
        }
        get(e, n) {
          return Kj(this.contents) ? this.contents.get(e, n) : void 0;
        }
        getIn(e, n) {
          return Lyn(e) ? !n && QN(this.contents) ? this.contents.value : this.contents : Kj(this.contents) ? this.contents.getIn(e, n) : void 0;
        }
        has(e) {
          return Kj(this.contents) ? this.contents.has(e) : !1;
        }
        hasIn(e) {
          return Lyn(e) ? this.contents !== void 0 : Kj(this.contents) ? this.contents.hasIn(e) : !1;
        }
        set(e, n) {
          this.contents == null ? this.contents = RDr(this.schema, [e], n) : Uyn(this.contents) && this.contents.set(e, n);
        }
        setIn(e, n) {
          Lyn(e) ? this.contents = n : this.contents == null ? this.contents = RDr(this.schema, Array.from(e), n) : Uyn(this.contents) && this.contents.setIn(e, n);
        }
        setSchema(e, n = {}) {
          typeof e == "number" && (e = String(e));
          let i;
          switch (e) {
            case "1.1":
              this.directives ? this.directives.yaml.version = "1.1" : this.directives = new pUt({
                version: "1.1"
              }), i = {
                resolveKnownTags: !1,
                schema: "yaml-1.1"
              };
              break;
            case "1.2":
            case "next":
              this.directives ? this.directives.yaml.version = e : this.directives = new pUt({
                version: e
              }), i = {
                resolveKnownTags: !0,
                schema: "core"
              };
              break;
            case null:
              this.directives && delete this.directives, i = null;
              break;
            default:
              {
                const r = JSON.stringify(e);
                throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`);
              }
          }
          if (n.schema instanceof Object) this.schema = n.schema;else if (i) this.schema = new fbh(Object.assign(i, n));else throw new Error("With a null YAML version, the { schema: Schema } option is required");
        }
        toJS({
          json: e,
          jsonArg: n,
          mapAsMap: i,
          maxAliasCount: r,
          onAnchor: s,
          reviver: o
        } = {}) {
          const a = {
              anchors: new Map(),
              doc: this,
              keep: !e,
              mapAsMap: i === !0,
              mapKeyWarned: !1,
              maxAliasCount: typeof r == "number" ? r : 100
            },
            l = FRe(this.contents, n ?? "", a);
          if (typeof s == "function") for (const {
            count: c,
            res: u
          } of a.anchors.values()) s(u, c);
          return typeof o == "function" ? Nyn(o, {
            "": l
          }, "", l) : l;
        }
        toJSON(e, n) {
          return this.toJS({
            json: !0,
            jsonArg: e,
            mapAsMap: !1,
            onAnchor: n
          });
        }
        toString(e = {}) {
          if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
          if ("indent" in e && (!Number.isInteger(e.indent) || Number(e.indent) <= 0)) {
            const n = JSON.stringify(e.indent);
            throw new Error(`"indent" option must be a positive integer, not ${n}`);
          }
          return cS1(this, e);
        }
      };
    }
  }),
  Qra,
  jyn,
  vbh,
  Zra,
  KDr = L({
    "errors.js"() {
      E(), Qra = class extends Error {
        constructor(t, e, n, i) {
          super(), this.name = t, this.code = n, this.message = i, this.pos = e;
        }
      }, jyn = class extends Qra {
        constructor(t, e, n) {
          super("YAMLParseError", t, e, n);
        }
      }, vbh = class extends Qra {
        constructor(t, e, n) {
          super("YAMLWarning", t, e, n);
        }
      }, Zra = (t, e) => n => {
        if (n.pos[0] === -1) return;
        n.linePos = n.pos.map(a => e.linePos(a));
        const {
          line: i,
          col: r
        } = n.linePos[0];
        n.message += ` at line ${i}, column ${r}`;
        let s = r - 1,
          o = t.substring(e.lineStarts[i - 1], e.lineStarts[i]).replace(/[\n\r]+$/, "");
        if (s >= 60 && o.length > 80) {
          const a = Math.min(s - 39, o.length - 79);
          o = "\u2026" + o.substring(a), s -= a - 1;
        }
        if (o.length > 80 && (o = o.substring(0, 79) + "\u2026"), i > 1 && /^ *$/.test(o.substring(0, s))) {
          let a = t.substring(e.lineStarts[i - 2], e.lineStarts[i - 1]);
          a.length > 80 && (a = a.substring(0, 79) + `\u2026
`), o = a + o;
        }
        if (/[^ ]/.test(o)) {
          let a = 1;
          const l = n.linePos[1];
          l?.line === i && l.col > r && (a = Math.max(1, Math.min(l.col - r, 80 - s)));
          const c = " ".repeat(s) + "^".repeat(a);
          n.message += `:

${o}
${c}
`;
        }
      };
    }
  });
function $yn(t, {
  flow: e,
  indicator: n,
  next: i,
  offset: r,
  onError: s,
  parentIndent: o,
  startOnNewline: a
}) {
  let l = !1,
    c = a,
    u = a,
    d = "",
    h = "",
    p = !1,
    f = !1,
    g = null,
    _ = null,
    b = null,
    y = null,
    S = null,
    k = null,
    w = null;
  for (const A of t) switch (f && (A.type !== "space" && A.type !== "newline" && A.type !== "comma" && s(A.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), f = !1), g && (c && A.type !== "comment" && A.type !== "newline" && s(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), g = null), A.type) {
    case "space":
      !e && (n !== "doc-start" || i?.type !== "flow-collection") && A.source.includes("	") && (g = A), u = !0;
      break;
    case "comment":
      {
        u || s(A, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const P = A.source.substring(1) || " ";
        d ? d += h + P : d = P, h = "", c = !1;
        break;
      }
    case "newline":
      c ? d ? d += A.source : (!k || n !== "seq-item-ind") && (l = !0) : h += A.source, c = !0, p = !0, (_ || b) && (y = A), u = !0;
      break;
    case "anchor":
      _ && s(A, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), A.source.endsWith(":") && s(A.offset + A.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), _ = A, w ?? (w = A.offset), c = !1, u = !1, f = !0;
      break;
    case "tag":
      {
        b && s(A, "MULTIPLE_TAGS", "A node can have at most one tag"), b = A, w ?? (w = A.offset), c = !1, u = !1, f = !0;
        break;
      }
    case n:
      (_ || b) && s(A, "BAD_PROP_ORDER", `Anchors and tags must be after the ${A.source} indicator`), k && s(A, "UNEXPECTED_TOKEN", `Unexpected ${A.source} in ${e ?? "collection"}`), k = A, c = n === "seq-item-ind" || n === "explicit-key-ind", u = !1;
      break;
    case "comma":
      if (e) {
        S && s(A, "UNEXPECTED_TOKEN", `Unexpected , in ${e}`), S = A, c = !1, u = !1;
        break;
      }
    default:
      s(A, "UNEXPECTED_TOKEN", `Unexpected ${A.type} token`), c = !1, u = !1;
  }
  const T = t[t.length - 1],
    I = T ? T.offset + T.source.length : r;
  return f && i && i.type !== "space" && i.type !== "newline" && i.type !== "comma" && (i.type !== "scalar" || i.source !== "") && s(i.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), g && (c && g.indent <= o || i?.type === "block-map" || i?.type === "block-seq") && s(g, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
    comma: S,
    found: k,
    spaceBefore: l,
    comment: d,
    hasNewline: p,
    anchor: _,
    tag: b,
    newlineAfterProp: y,
    end: I,
    start: w ?? I
  };
}
var YDr = L({
  "resolve-props.js"() {
    E();
  }
});
function gdi(t) {
  if (!t) return null;
  switch (t.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (t.source.includes(`
`)) return !0;
      if (t.end) {
        for (const e of t.end) if (e.type === "newline") return !0;
      }
      return !1;
    case "flow-collection":
      for (const e of t.items) {
        for (const n of e.start) if (n.type === "newline") return !0;
        if (e.sep) {
          for (const n of e.sep) if (n.type === "newline") return !0;
        }
        if (gdi(e.key) || gdi(e.value)) return !0;
      }
      return !1;
    default:
      return !0;
  }
}
var Jra = L({
  "util-contains-newline.js"() {
    E();
  }
});
function esa(t, e, n) {
  if (e?.type === "flow-collection") {
    const i = e.end[0];
    i.indent === t && (i.source === "]" || i.source === "}") && gdi(e) && n(i, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
  }
}
var _bh = L({
  "util-flow-indent-check.js"() {
    E(), Jra();
  }
});
function bbh(t, e, n) {
  const {
    uniqueKeys: i
  } = t.options;
  if (i === !1) return !1;
  const r = typeof i == "function" ? i : (s, o) => s === o || QN(s) && QN(o) && s.value === o.value;
  return e.some(s => r(s.key, n));
}
var ybh = L({
  "util-map-includes.js"() {
    E(), hR();
  }
});
function dS1({
  composeNode: t,
  composeEmptyNode: e
}, n, i, r, s) {
  const o = s?.nodeClass ?? L0e,
    a = new o(n.schema);
  n.atRoot && (n.atRoot = !1);
  let l = i.offset,
    c = null;
  for (const u of i.items) {
    const {
        start: d,
        key: h,
        sep: p,
        value: f
      } = u,
      g = $yn(d, {
        indicator: "explicit-key-ind",
        next: h ?? p?.[0],
        offset: l,
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !0
      }),
      _ = !g.found;
    if (_) {
      if (h && (h.type === "block-seq" ? r(l, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in h && h.indent !== i.indent && r(l, "BAD_INDENT", tsa)), !g.anchor && !g.tag && !p) {
        c = g.end, g.comment && (a.comment ? a.comment += `
` + g.comment : a.comment = g.comment);
        continue;
      }
      (g.newlineAfterProp || gdi(h)) && r(h ?? d[d.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
    } else g.found?.indent !== i.indent && r(l, "BAD_INDENT", tsa);
    n.atKey = !0;
    const b = g.end,
      y = h ? t(n, h, g, r) : e(n, b, d, null, g, r);
    n.schema.compat && esa(i.indent, h, r), n.atKey = !1, bbh(n, a.items, y) && r(b, "DUPLICATE_KEY", "Map keys must be unique");
    const S = $yn(p ?? [], {
      indicator: "map-value-ind",
      next: f,
      offset: y.range[2],
      onError: r,
      parentIndent: i.indent,
      startOnNewline: !h || h.type === "block-scalar"
    });
    if (l = S.end, S.found) {
      _ && (f?.type === "block-map" && !S.hasNewline && r(l, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && g.start < S.found.offset - 1024 && r(y.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
      const k = f ? t(n, f, S, r) : e(n, l, p, null, S, r);
      n.schema.compat && esa(i.indent, f, r), l = k.range[2];
      const w = new i_e(y, k);
      n.options.keepSourceTokens && (w.srcToken = u), a.items.push(w);
    } else {
      _ && r(y.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), S.comment && (y.comment ? y.comment += `
` + S.comment : y.comment = S.comment);
      const k = new i_e(y);
      n.options.keepSourceTokens && (k.srcToken = u), a.items.push(k);
    }
  }
  return c && c < l && r(c, "IMPOSSIBLE", "Map comment with trailing content"), a.range = [i.offset, l, c ?? l], a;
}
var tsa,
  hS1 = L({
    "resolve-block-map.js"() {
      E(), fUt(), vUt(), YDr(), Jra(), _bh(), ybh(), tsa = "All mapping items must start at the same column";
    }
  });
function pS1({
  composeNode: t,
  composeEmptyNode: e
}, n, i, r, s) {
  const o = s?.nodeClass ?? CSt,
    a = new o(n.schema);
  n.atRoot && (n.atRoot = !1), n.atKey && (n.atKey = !1);
  let l = i.offset,
    c = null;
  for (const {
    start: u,
    value: d
  } of i.items) {
    const h = $yn(u, {
      indicator: "seq-item-ind",
      next: d,
      offset: l,
      onError: r,
      parentIndent: i.indent,
      startOnNewline: !0
    });
    if (!h.found) if (h.anchor || h.tag || d) d?.type === "block-seq" ? r(h.end, "BAD_INDENT", "All sequence items must start at the same column") : r(l, "MISSING_CHAR", "Sequence item without - indicator");else {
      c = h.end, h.comment && (a.comment = h.comment);
      continue;
    }
    const p = d ? t(n, d, h, r) : e(n, h.end, u, null, h, r);
    n.schema.compat && esa(i.indent, d, r), l = p.range[2], a.items.push(p);
  }
  return a.range = [i.offset, l, c ?? l], a;
}
var mS1 = L({
  "resolve-block-seq.js"() {
    E(), bUt(), YDr(), _bh();
  }
});
function vdi(t, e, n, i) {
  let r = "";
  if (t) {
    let s = !1,
      o = "";
    for (const a of t) {
      const {
        source: l,
        type: c
      } = a;
      switch (c) {
        case "space":
          s = !0;
          break;
        case "comment":
          {
            n && !s && i(a, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const u = l.substring(1) || " ";
            r ? r += o + u : r = u, o = "";
            break;
          }
        case "newline":
          r && (o += l), s = !0;
          break;
        default:
          i(a, "UNEXPECTED_TOKEN", `Unexpected ${c} at node end`);
      }
      e += l.length;
    }
  }
  return {
    comment: r,
    offset: e
  };
}
var _di = L({
  "resolve-end.js"() {
    E();
  }
});