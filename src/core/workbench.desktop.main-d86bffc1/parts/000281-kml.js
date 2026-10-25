function kml(e, t) {
  if (Kvt(e)) for (let n = 0; n < e.items.length; ++n) {
    let i = e.items[n];
    if (!aF(i)) {
      if (zvt(i)) {
        i.items.length > 1 && t("Each pair must have its own sequence indicator");
        const r = i.items[0] || new Mse(new vk(null));
        if (i.commentBefore && (r.key.commentBefore = r.key.commentBefore ? `${i.commentBefore}
${r.key.commentBefore}` : i.commentBefore), i.comment) {
          const s = r.value ?? r.key;
          s.comment = s.comment ? `${i.comment}
${s.comment}` : i.comment;
        }
        i = r;
      }
      e.items[n] = aF(i) ? i : new Mse(i);
    }
  } else t("Expected a sequence for this tag");
  return e;
}
function wml(e, t, n) {
  const {
      replacer: i
    } = n,
    r = new oZe(e);
  r.tag = "tag:yaml.org,2002:pairs";
  let s = 0;
  if (t && Symbol.iterator in Object(t)) for (let o of t) {
    typeof i == "function" && (o = i.call(t, String(s++), o));
    let a, c;
    if (Array.isArray(o)) {
      if (o.length === 2) a = o[0], c = o[1];else throw new TypeError(`Expected [key, value] tuple: ${o}`);
    } else if (o && o instanceof Object) {
      const l = Object.keys(o);
      if (l.length === 1) a = l[0], c = o[a];else throw new TypeError(`Expected tuple with one key, not ${l.length} keys`);
    } else a = o;
    r.items.push(yvs(a, c, n));
  }
  return r;
}
var cxi,
  xvs = W({
    "pairs.js"() {
      I(), UE(), Zvt(), L$(), t_t(), cxi = {
        collection: "seq",
        default: !1,
        tag: "tag:yaml.org,2002:pairs",
        resolve: kml,
        createNode: wml
      };
    }
  }),
  FCn,
  lxi,
  Cml = W({
    "omap.js"() {
      I(), UE(), Xvt(), Jvt(), t_t(), xvs(), FCn = class JYm extends oZe {
        constructor() {
          super(), this.add = Kue.prototype.add.bind(this), this.delete = Kue.prototype.delete.bind(this), this.get = Kue.prototype.get.bind(this), this.has = Kue.prototype.has.bind(this), this.set = Kue.prototype.set.bind(this), this.tag = JYm.tag;
        }
        toJSON(t, n) {
          if (!n) return super.toJSON(t);
          const i = new Map();
          n?.onCreate && n.onCreate(i);
          for (const r of this.items) {
            let s, o;
            if (aF(r) ? (s = Yve(r.key, "", n), o = Yve(r.value, s, n)) : s = Yve(r, "", n), i.has(s)) throw new Error("Ordered maps must not include duplicate keys");
            i.set(s, o);
          }
          return i;
        }
        static from(t, n, i) {
          const r = wml(t, n, i),
            s = new this();
          return s.items = r.items, s;
        }
      }, FCn.tag = "tag:yaml.org,2002:omap", lxi = {
        collection: "seq",
        identify: e => e instanceof Map,
        nodeClass: FCn,
        default: !1,
        tag: "tag:yaml.org,2002:omap",
        resolve(e, t) {
          const n = kml(e, t),
            i = [];
          for (const {
            key: r
          } of n.items) RD(r) && (i.includes(r.value) ? t(`Ordered maps must not include duplicate keys: ${r.value}`) : i.push(r.value));
          return Object.assign(new FCn(), n);
        },
        createNode: (e, t, n) => FCn.from(e, t, n)
      };
    }
  });
function Tml({
  value: e,
  source: t
}, n) {
  return t && (e ? Avs : Rvs).test.test(t) ? t : e ? n.options.trueStr : n.options.falseStr;
}
var Avs,
  Rvs,
  fnf = W({
    "bool.js"() {
      I(), L$(), Avs = {
        identify: e => e === !0,
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:Y|y|[Yy]es|YES|[Tt]rue|TRUE|[Oo]n|ON)$/,
        resolve: () => new vk(!0),
        stringify: Tml
      }, Rvs = {
        identify: e => e === !1,
        default: !0,
        tag: "tag:yaml.org,2002:bool",
        test: /^(?:N|n|[Nn]o|NO|[Ff]alse|FALSE|[Oo]ff|OFF)$/,
        resolve: () => new vk(!1),
        stringify: Tml
      };
    }
  }),
  Eml,
  Iml,
  xml,
  vnf = W({
    "float.js"() {
      I(), L$(), LCn(), Eml = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^(?:[-+]?\.(?:inf|Inf|INF)|\.nan|\.NaN|\.NAN)$/,
        resolve: e => e.slice(-3).toLowerCase() === "nan" ? NaN : e[0] === "-" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY,
        stringify: A0e
      }, Iml = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "EXP",
        test: /^[-+]?(?:[0-9][0-9_]*)?(?:\.[0-9_]*)?[eE][-+]?[0-9]+$/,
        resolve: e => parseFloat(e.replace(/_/g, "")),
        stringify(e) {
          const t = Number(e.value);
          return isFinite(t) ? t.toExponential() : A0e(e);
        }
      }, xml = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        test: /^[-+]?(?:[0-9][0-9_]*)?\.[0-9_]*$/,
        resolve(e) {
          const t = new vk(parseFloat(e.replace(/_/g, ""))),
            n = e.indexOf(".");
          if (n !== -1) {
            const i = e.substring(n + 1).replace(/_/g, "");
            i[i.length - 1] === "0" && (t.minFractionDigits = i.length);
          }
          return t;
        },
        stringify: A0e
      };
    }
  });
function uxi(e, t, n, {
  intAsBigInt: i
}) {
  const r = e[0];
  if ((r === "-" || r === "+") && (t += 1), e = e.substring(t).replace(/_/g, ""), i) {
    switch (n) {
      case 2:
        e = `0b${e}`;
        break;
      case 8:
        e = `0o${e}`;
        break;
      case 16:
        e = `0x${e}`;
        break;
    }
    const o = BigInt(e);
    return r === "-" ? BigInt(-1) * o : o;
  }
  const s = parseInt(e, n);
  return r === "-" ? -1 * s : s;
}
function Mvs(e, t, n) {
  const {
    value: i
  } = e;
  if (R6t(i)) {
    const r = i.toString(t);
    return i < 0 ? "-" + n + r.substr(1) : n + r;
  }
  return A0e(e);
}
var R6t,
  Aml,
  Rml,
  Mml,
  Dml,
  _nf = W({
    "int.js"() {
      I(), LCn(), R6t = e => typeof e == "bigint" || Number.isInteger(e), Aml = {
        identify: R6t,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "BIN",
        test: /^[-+]?0b[0-1_]+$/,
        resolve: (e, t, n) => uxi(e, 2, 2, n),
        stringify: e => Mvs(e, 2, "0b")
      }, Rml = {
        identify: R6t,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "OCT",
        test: /^[-+]?0[0-7_]+$/,
        resolve: (e, t, n) => uxi(e, 1, 8, n),
        stringify: e => Mvs(e, 8, "0")
      }, Mml = {
        identify: R6t,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        test: /^[-+]?[0-9][0-9_]*$/,
        resolve: (e, t, n) => uxi(e, 0, 10, n),
        stringify: A0e
      }, Dml = {
        identify: R6t,
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "HEX",
        test: /^[-+]?0x[0-9a-fA-F_]+$/,
        resolve: (e, t, n) => uxi(e, 2, 16, n),
        stringify: e => Mvs(e, 16, "0x")
      };
    }
  }),
  BCn,
  dxi,
  Pml = W({
    "set.js"() {
      I(), UE(), Zvt(), Jvt(), BCn = class eXm extends Kue {
        constructor(t) {
          super(t), this.tag = eXm.tag;
        }
        add(t) {
          let n;
          aF(t) ? n = t : t && typeof t == "object" && "key" in t && "value" in t && t.value === null ? n = new Mse(t.key, null) : n = new Mse(t, null), Qvt(this.items, n.key) || this.items.push(n);
        }
        get(t, n) {
          const i = Qvt(this.items, t);
          return !n && aF(i) ? RD(i.key) ? i.key.value : i.key : i;
        }
        set(t, n) {
          if (typeof n != "boolean") throw new Error(`Expected boolean value for set(key, value) in a YAML set, not ${typeof n}`);
          const i = Qvt(this.items, t);
          i && !n ? this.items.splice(this.items.indexOf(i), 1) : !i && n && this.items.push(new Mse(t));
        }
        toJSON(t, n) {
          return super.toJSON(t, n, Set);
        }
        toString(t, n, i) {
          if (!t) return JSON.stringify(this);
          if (this.hasAllNullValues(!0)) return super.toString(Object.assign({}, t, {
            allNullValues: !0
          }), n, i);
          throw new Error("Set items must all have null values");
        }
        static from(t, n, i) {
          const {
              replacer: r
            } = i,
            s = new this(t);
          if (n && Symbol.iterator in Object(n)) for (let o of n) typeof r == "function" && (o = r.call(n, o, o)), s.items.push(yvs(o, null, i));
          return s;
        }
      }, BCn.tag = "tag:yaml.org,2002:set", dxi = {
        collection: "map",
        identify: e => e instanceof Set,
        nodeClass: BCn,
        default: !1,
        tag: "tag:yaml.org,2002:set",
        createNode: (e, t, n) => BCn.from(e, t, n),
        resolve(e, t) {
          if (zvt(e)) {
            if (e.hasAllNullValues(!0)) return Object.assign(new BCn(), e);
            t("Set items must all have null values");
          } else t("Expected a mapping for this tag");
          return e;
        }
      };
    }
  });
function Dvs(e, t) {
  const n = e[0],
    i = n === "-" || n === "+" ? e.substring(1) : e,
    r = o => t ? BigInt(o) : Number(o),
    s = i.replace(/_/g, "").split(":").reduce((o, a) => o * r(60) + r(a), r(0));
  return n === "-" ? r(-1) * s : s;
}
function Lml(e) {
  let {
      value: t
    } = e,
    n = o => o;
  if (typeof t == "bigint") n = o => BigInt(o);else if (isNaN(t) || !isFinite(t)) return A0e(e);
  let i = "";
  t < 0 && (i = "-", t *= n(-1));
  const r = n(60),
    s = [t % r];
  return t < 60 ? s.unshift(0) : (t = (t - s[0]) / r, s.unshift(t % r), t >= 60 && (t = (t - s[0]) / r, s.unshift(t))), i + s.map(o => String(o).padStart(2, "0")).join(":").replace(/000000\d*$/, "");
}
var Pvs,
  Lvs,
  UCn,
  Nml = W({
    "timestamp.js"() {
      I(), LCn(), Pvs = {
        identify: e => typeof e == "bigint" || Number.isInteger(e),
        default: !0,
        tag: "tag:yaml.org,2002:int",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+$/,
        resolve: (e, t, {
          intAsBigInt: n
        }) => Dvs(e, n),
        stringify: Lml
      }, Lvs = {
        identify: e => typeof e == "number",
        default: !0,
        tag: "tag:yaml.org,2002:float",
        format: "TIME",
        test: /^[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\.[0-9_]*$/,
        resolve: e => Dvs(e, !1),
        stringify: Lml
      }, UCn = {
        identify: e => e instanceof Date,
        default: !0,
        tag: "tag:yaml.org,2002:timestamp",
        test: RegExp("^([0-9]{4})-([0-9]{1,2})-([0-9]{1,2})(?:(?:t|T|[ \\t]+)([0-9]{1,2}):([0-9]{1,2}):([0-9]{1,2}(\\.[0-9]+)?)(?:[ \\t]*(Z|[-+][012]?[0-9](?::[0-9]{2})?))?)?$"),
        resolve(e) {
          const t = e.match(UCn.test);
          if (!t) throw new Error("!!timestamp expects a date, starting with yyyy-mm-dd");
          const [, n, i, r, s, o, a] = t.map(Number),
            c = t[7] ? Number((t[7] + "00").substr(1, 3)) : 0;
          let l = Date.UTC(n, i - 1, r, s || 0, o || 0, a || 0, c);
          const u = t[8];
          if (u && u !== "Z") {
            let h = Dvs(u, !1);
            Math.abs(h) < 30 && (h *= 60), l -= 6e4 * h;
          }
          return new Date(l);
        },
        stringify: ({
          value: e
        }) => e?.toISOString().replace(/(T00:00:00)?\.000Z$/, "") ?? ""
      };
    }
  }),
  Nvs,
  bnf = W({
    "schema.js"() {
      I(), RCn(), Svs(), MCn(), rxi(), Sml(), fnf(), vnf(), _nf(), bvs(), Cml(), xvs(), Pml(), Nml(), Nvs = [e_t, n_t, DCn, PCn, Avs, Rvs, Aml, Rml, Mml, Dml, Eml, Iml, xml, axi, mDe, lxi, cxi, dxi, Pvs, Lvs, UCn];
    }
  });
function Ovs(e, t, n) {
  const i = Fvs.get(t);
  if (i && !e) return n && !i.includes(mDe) ? i.concat(mDe) : i.slice();
  let r = i;
  if (!r) if (Array.isArray(e)) r = [];else {
    const s = Array.from(Fvs.keys()).filter(o => o !== "yaml11").map(o => JSON.stringify(o)).join(", ");
    throw new Error(`Unknown schema "${t}"; use one of ${s} or define customTags array`);
  }
  if (Array.isArray(e)) for (const s of e) r = r.concat(s);else typeof e == "function" && (r = e(r.slice()));
  return n && (r = r.concat(mDe)), r.reduce((s, o) => {
    const a = typeof o == "string" ? Bvs[o] : o;
    if (!a) {
      const c = JSON.stringify(o),
        l = Object.keys(Bvs).map(u => JSON.stringify(u)).join(", ");
      throw new Error(`Unknown custom tag ${c}; use one of ${l}`);
    }
    return s.includes(a) || s.push(a), s;
  }, []);
}
var Fvs,
  Bvs,
  Oml,
  ynf = W({
    "tags.js"() {
      I(), RCn(), Svs(), MCn(), rxi(), hml(), pml(), gml(), mnf(), gnf(), Sml(), bvs(), Cml(), xvs(), bnf(), Pml(), Nml(), Fvs = new Map([["core", fml], ["failsafe", [e_t, n_t, DCn]], ["json", yml], ["yaml11", Nvs], ["yaml-1.1", Nvs]]), Bvs = {
        binary: axi,
        bool: sxi,
        float: Cvs,
        floatExp: wvs,
        floatNaN: kvs,
        floatTime: Lvs,
        int: Evs,
        intHex: Ivs,
        intOct: Tvs,
        intTime: Pvs,
        map: e_t,
        merge: mDe,
        null: PCn,
        omap: lxi,
        pairs: cxi,
        seq: n_t,
        set: dxi,
        timestamp: UCn
      }, Oml = {
        "tag:yaml.org,2002:binary": axi,
        "tag:yaml.org,2002:merge": mDe,
        "tag:yaml.org,2002:omap": lxi,
        "tag:yaml.org,2002:pairs": cxi,
        "tag:yaml.org,2002:set": dxi,
        "tag:yaml.org,2002:timestamp": UCn
      };
    }
  }),
  Fml,
  Bml,
  Uml = W({
    "Schema.js"() {
      I(), UE(), RCn(), MCn(), rxi(), ynf(), Fml = (e, t) => e.key < t.key ? -1 : e.key > t.key ? 1 : 0, Bml = class tXm {
        constructor({
          compat: t,
          customTags: n,
          merge: i,
          resolveKnownTags: r,
          schema: s,
          sortMapEntries: o,
          toStringDefaults: a
        }) {
          this.compat = Array.isArray(t) ? Ovs(t, "compat") : t ? Ovs(null, t) : null, this.name = typeof s == "string" && s || "core", this.knownTags = r ? Oml : {}, this.tags = Ovs(n, this.name, i), this.toStringOptions = a ?? null, Object.defineProperty(this, O6e, {
            value: e_t
          }), Object.defineProperty(this, I0e, {
            value: DCn
          }), Object.defineProperty(this, Vvt, {
            value: n_t
          }), this.sortMapEntries = typeof o == "function" ? o : o === !0 ? Fml : null;
        }
        clone() {
          const t = Object.create(tXm.prototype, Object.getOwnPropertyDescriptors(this));
          return t.tags = this.tags.slice(), t;
        }
      };
    }
  });
function Snf(e, t) {
  const n = [];
  let i = t.directives === !0;
  if (t.directives !== !1 && e.directives) {
    const c = e.directives.toString(e);
    c ? (n.push(c), i = !0) : e.directives.docStart && (i = !0);
  }
  i && n.push("---");
  const r = iml(e, t),
    {
      commentString: s
    } = r.options;
  if (e.commentBefore) {
    n.length !== 1 && n.unshift("");
    const c = s(e.commentBefore);
    n.unshift(F6e(c, ""));
  }
  let o = !1,
    a = null;
  if (e.contents) {
    if (H5(e.contents)) {
      if (e.contents.spaceBefore && i && n.push(""), e.contents.commentBefore) {
        const u = s(e.contents.commentBefore);
        n.push(F6e(u, ""));
      }
      r.forceBlockIndent = !!e.comment, a = e.contents.comment;
    }
    const c = a ? void 0 : () => o = !0;
    let l = A6t(e.contents, r, () => a = null, c);
    a && (l += sZe(l, "", s(a))), (l[0] === "|" || l[0] === ">") && n[n.length - 1] === "---" ? n[n.length - 1] = `--- ${l}` : n.push(l);
  } else n.push(A6t(e.contents, r));
  if (e.directives?.docEnd) {
    if (e.comment) {
      const c = s(e.comment);
      c.includes(`
`) ? (n.push("..."), n.push(F6e(c, ""))) : n.push(`... ${c}`);
    } else n.push("...");
  } else {
    let c = e.comment;
    c && o && (c = c.replace(/^\n+/, "")), c && ((!o || a) && n[n.length - 1] !== "" && n.push(""), n.push(F6e(s(c), "")));
  }
  return n.join(`
`) + `
`;
}
var knf = W({
  "stringifyDocument.js"() {
    I(), UE(), txi(), XIi();
  }
});
function M6t(e) {
  if ($5(e)) return !0;
  throw new Error("Expected a YAML collection as document contents");
}
var Uvs,
  hxi = W({
    "Document.js"() {
      I(), zIi(), pvs(), UE(), Zvt(), Xvt(), Uml(), knf(), lvs(), Jpl(), KIi(), Ypl(), Uvs = class nXm {
        constructor(t, n, i) {
          this.commentBefore = null, this.comment = null, this.errors = [], this.warnings = [], Object.defineProperty(this, zue, {
            value: WIi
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
          i?._directives ? (this.directives = i._directives.atDocument(), this.directives.yaml.explicit && (o = this.directives.yaml.version)) : this.directives = new Yvt({
            version: o
          }), this.setSchema(o, i), this.contents = t === void 0 ? null : this.createNode(t, r, i);
        }
        clone() {
          const t = Object.create(nXm.prototype, {
            [zue]: {
              value: WIi
            }
          });
          return t.commentBefore = this.commentBefore, t.comment = this.comment, t.errors = this.errors.slice(), t.warnings = this.warnings.slice(), t.options = Object.assign({}, this.options), this.directives && (t.directives = this.directives.clone()), t.schema = this.schema.clone(), t.contents = H5(this.contents) ? this.contents.clone(t.schema) : this.contents, this.range && (t.range = this.range.slice()), t;
        }
        add(t) {
          M6t(this.contents) && this.contents.add(t);
        }
        addIn(t, n) {
          M6t(this.contents) && this.contents.addIn(t, n);
        }
        createAlias(t, n) {
          if (!t.anchor) {
            const i = Zpl(this);
            t.anchor = !n || i.has(n) ? Qpl(n || "a", i) : n;
          }
          return new qIi(t.anchor);
        }
        createNode(t, n, i) {
          let r;
          if (typeof n == "function") t = n.call({
            "": t
          }, "", t), r = n;else if (Array.isArray(n)) {
            const b = w => typeof w == "number" || w instanceof String || w instanceof Number,
              y = n.filter(b).map(String);
            y.length > 0 && (n = n.concat(y)), r = n;
          } else i === void 0 && n && (i = n, n = void 0);
          const {
              aliasDuplicateObjects: s,
              anchorPrefix: o,
              flow: a,
              keepUndefined: c,
              onTagObj: l,
              tag: u
            } = i ?? {},
            {
              onAnchor: h,
              setAnchors: p,
              sourceObjects: g
            } = tnf(this, o || "a"),
            f = {
              aliasDuplicateObjects: s ?? !0,
              keepUndefined: c ?? !1,
              onAnchor: h,
              onTagObj: l,
              replacer: r,
              schema: this.schema,
              sourceObjects: g
            },
            v = CCn(t, u, f);
          return a && $5(v) && (v.flow = !0), p(), v;
        }
        createPair(t, n, i = {}) {
          const r = this.createNode(t, null, i),
            s = this.createNode(n, null, i);
          return new Mse(r, s);
        }
        delete(t) {
          return M6t(this.contents) ? this.contents.delete(t) : !1;
        }
        deleteIn(t) {
          return I6t(t) ? this.contents == null ? !1 : (this.contents = null, !0) : M6t(this.contents) ? this.contents.deleteIn(t) : !1;
        }
        get(t, n) {
          return $5(this.contents) ? this.contents.get(t, n) : void 0;
        }
        getIn(t, n) {
          return I6t(t) ? !n && RD(this.contents) ? this.contents.value : this.contents : $5(this.contents) ? this.contents.getIn(t, n) : void 0;
        }
        has(t) {
          return $5(this.contents) ? this.contents.has(t) : !1;
        }
        hasIn(t) {
          return I6t(t) ? this.contents !== void 0 : $5(this.contents) ? this.contents.hasIn(t) : !1;
        }
        set(t, n) {
          this.contents == null ? this.contents = YIi(this.schema, [t], n) : M6t(this.contents) && this.contents.set(t, n);
        }
        setIn(t, n) {
          I6t(t) ? this.contents = n : this.contents == null ? this.contents = YIi(this.schema, Array.from(t), n) : M6t(this.contents) && this.contents.setIn(t, n);
        }
        setSchema(t, n = {}) {
          typeof t == "number" && (t = String(t));
          let i;
          switch (t) {
            case "1.1":
              this.directives ? this.directives.yaml.version = "1.1" : this.directives = new Yvt({
                version: "1.1"
              }), i = {
                resolveKnownTags: !1,
                schema: "yaml-1.1"
              };
              break;
            case "1.2":
            case "next":
              this.directives ? this.directives.yaml.version = t : this.directives = new Yvt({
                version: t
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
                const r = JSON.stringify(t);
                throw new Error(`Expected '1.1', '1.2' or null as first argument, but found: ${r}`);
              }
          }
          if (n.schema instanceof Object) this.schema = n.schema;else if (i) this.schema = new Bml(Object.assign(i, n));else throw new Error("With a null YAML version, the { schema: Schema } option is required");
        }
        toJS({
          json: t,
          jsonArg: n,
          mapAsMap: i,
          maxAliasCount: r,
          onAnchor: s,
          reviver: o
        } = {}) {
          const a = {
              anchors: new Map(),
              doc: this,
              keep: !t,
              mapAsMap: i === !0,
              mapKeyWarned: !1,
              maxAliasCount: typeof r == "number" ? r : 100
            },
            c = Yve(this.contents, n ?? "", a);
          if (typeof s == "function") for (const {
            count: l,
            res: u
          } of a.anchors.values()) s(u, l);
          return typeof o == "function" ? E6t(o, {
            "": c
          }, "", c) : c;
        }
        toJSON(t, n) {
          return this.toJS({
            json: !0,
            jsonArg: t,
            mapAsMap: !1,
            onAnchor: n
          });
        }
        toString(t = {}) {
          if (this.errors.length > 0) throw new Error("Document with errors cannot be stringified");
          if ("indent" in t && (!Number.isInteger(t.indent) || Number(t.indent) <= 0)) {
            const n = JSON.stringify(t.indent);
            throw new Error(`"indent" option must be a positive integer, not ${n}`);
          }
          return Snf(this, t);
        }
      };
    }
  }),
  $vs,
  D6t,
  $ml,
  Hvs,
  pxi = W({
    "errors.js"() {
      I(), $vs = class extends Error {
        constructor(e, t, n, i) {
          super(), this.name = e, this.code = n, this.message = i, this.pos = t;
        }
      }, D6t = class extends $vs {
        constructor(e, t, n) {
          super("YAMLParseError", e, t, n);
        }
      }, $ml = class extends $vs {
        constructor(e, t, n) {
          super("YAMLWarning", e, t, n);
        }
      }, Hvs = (e, t) => n => {
        if (n.pos[0] === -1) return;
        n.linePos = n.pos.map(a => t.linePos(a));
        const {
          line: i,
          col: r
        } = n.linePos[0];
        n.message += ` at line ${i}, column ${r}`;
        let s = r - 1,
          o = e.substring(t.lineStarts[i - 1], t.lineStarts[i]).replace(/[\n\r]+$/, "");
        if (s >= 60 && o.length > 80) {
          const a = Math.min(s - 39, o.length - 79);
          o = "\u2026" + o.substring(a), s -= a - 1;
        }
        if (o.length > 80 && (o = o.substring(0, 79) + "\u2026"), i > 1 && /^ *$/.test(o.substring(0, s))) {
          let a = e.substring(t.lineStarts[i - 2], t.lineStarts[i - 1]);
          a.length > 80 && (a = a.substring(0, 79) + `\u2026
`), o = a + o;
        }
        if (/[^ ]/.test(o)) {
          let a = 1;
          const c = n.linePos[1];
          c?.line === i && c.col > r && (a = Math.max(1, Math.min(c.col - r, 80 - s)));
          const l = " ".repeat(s) + "^".repeat(a);
          n.message += `:

${o}
${l}
`;
        }
      };
    }
  });
function P6t(e, {
  flow: t,
  indicator: n,
  next: i,
  offset: r,
  onError: s,
  parentIndent: o,
  startOnNewline: a
}) {
  let c = !1,
    l = a,
    u = a,
    h = "",
    p = "",
    g = !1,
    f = !1,
    v = null,
    b = null,
    y = null,
    w = null,
    E = null,
    x = null,
    A = null;
  for (const L of e) switch (f && (L.type !== "space" && L.type !== "newline" && L.type !== "comma" && s(L.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), f = !1), v && (l && L.type !== "comment" && L.type !== "newline" && s(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), v = null), L.type) {
    case "space":
      !t && (n !== "doc-start" || i?.type !== "flow-collection") && L.source.includes("	") && (v = L), u = !0;
      break;
    case "comment":
      {
        u || s(L, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
        const O = L.source.substring(1) || " ";
        h ? h += p + O : h = O, p = "", l = !1;
        break;
      }
    case "newline":
      l ? h ? h += L.source : (!x || n !== "seq-item-ind") && (c = !0) : p += L.source, l = !0, g = !0, (b || y) && (w = L), u = !0;
      break;
    case "anchor":
      b && s(L, "MULTIPLE_ANCHORS", "A node can have at most one anchor"), L.source.endsWith(":") && s(L.offset + L.source.length - 1, "BAD_ALIAS", "Anchor ending in : is ambiguous", !0), b = L, A ?? (A = L.offset), l = !1, u = !1, f = !0;
      break;
    case "tag":
      {
        y && s(L, "MULTIPLE_TAGS", "A node can have at most one tag"), y = L, A ?? (A = L.offset), l = !1, u = !1, f = !0;
        break;
      }
    case n:
      (b || y) && s(L, "BAD_PROP_ORDER", `Anchors and tags must be after the ${L.source} indicator`), x && s(L, "UNEXPECTED_TOKEN", `Unexpected ${L.source} in ${t ?? "collection"}`), x = L, l = n === "seq-item-ind" || n === "explicit-key-ind", u = !1;
      break;
    case "comma":
      if (t) {
        E && s(L, "UNEXPECTED_TOKEN", `Unexpected , in ${t}`), E = L, l = !1, u = !1;
        break;
      }
    default:
      s(L, "UNEXPECTED_TOKEN", `Unexpected ${L.type} token`), l = !1, u = !1;
  }
  const M = e[e.length - 1],
    D = M ? M.offset + M.source.length : r;
  return f && i && i.type !== "space" && i.type !== "newline" && i.type !== "comma" && (i.type !== "scalar" || i.source !== "") && s(i.offset, "MISSING_CHAR", "Tags and anchors must be separated from the next token by white space"), v && (l && v.indent <= o || i?.type === "block-map" || i?.type === "block-seq") && s(v, "TAB_AS_INDENT", "Tabs are not allowed as indentation"), {
    comma: E,
    found: x,
    spaceBefore: c,
    comment: h,
    hasNewline: g,
    anchor: b,
    tag: y,
    newlineAfterProp: w,
    end: D,
    start: A ?? D
  };
}
var mxi = W({
  "resolve-props.js"() {
    I();
  }
});
function $Cn(e) {
  if (!e) return null;
  switch (e.type) {
    case "alias":
    case "scalar":
    case "double-quoted-scalar":
    case "single-quoted-scalar":
      if (e.source.includes(`
`)) return !0;
      if (e.end) {
        for (const t of e.end) if (t.type === "newline") return !0;
      }
      return !1;
    case "flow-collection":
      for (const t of e.items) {
        for (const n of t.start) if (n.type === "newline") return !0;
        if (t.sep) {
          for (const n of t.sep) if (n.type === "newline") return !0;
        }
        if ($Cn(t.key) || $Cn(t.value)) return !0;
      }
      return !1;
    default:
      return !0;
  }
}
var Wvs = W({
  "util-contains-newline.js"() {
    I();
  }
});
function Gvs(e, t, n) {
  if (t?.type === "flow-collection") {
    const i = t.end[0];
    i.indent === e && (i.source === "]" || i.source === "}") && $Cn(t) && n(i, "BAD_INDENT", "Flow end indicator should be more indented than parent", !0);
  }
}
var Hml = W({
  "util-flow-indent-check.js"() {
    I(), Wvs();
  }
});
function Wml(e, t, n) {
  const {
    uniqueKeys: i
  } = e.options;
  if (i === !1) return !1;
  const r = typeof i == "function" ? i : (s, o) => s === o || RD(s) && RD(o) && s.value === o.value;
  return t.some(s => r(s.key, n));
}
var Gml = W({
  "util-map-includes.js"() {
    I(), UE();
  }
});
function wnf({
  composeNode: e,
  composeEmptyNode: t
}, n, i, r, s) {
  const o = s?.nodeClass ?? Kue,
    a = new o(n.schema);
  n.atRoot && (n.atRoot = !1);
  let c = i.offset,
    l = null;
  for (const u of i.items) {
    const {
        start: h,
        key: p,
        sep: g,
        value: f
      } = u,
      v = P6t(h, {
        indicator: "explicit-key-ind",
        next: p ?? g?.[0],
        offset: c,
        onError: r,
        parentIndent: i.indent,
        startOnNewline: !0
      }),
      b = !v.found;
    if (b) {
      if (p && (p.type === "block-seq" ? r(c, "BLOCK_AS_IMPLICIT_KEY", "A block sequence may not be used as an implicit map key") : "indent" in p && p.indent !== i.indent && r(c, "BAD_INDENT", jvs)), !v.anchor && !v.tag && !g) {
        l = v.end, v.comment && (a.comment ? a.comment += `
` + v.comment : a.comment = v.comment);
        continue;
      }
      (v.newlineAfterProp || $Cn(p)) && r(p ?? h[h.length - 1], "MULTILINE_IMPLICIT_KEY", "Implicit keys need to be on a single line");
    } else v.found?.indent !== i.indent && r(c, "BAD_INDENT", jvs);
    n.atKey = !0;
    const y = v.end,
      w = p ? e(n, p, v, r) : t(n, y, h, null, v, r);
    n.schema.compat && Gvs(i.indent, p, r), n.atKey = !1, Wml(n, a.items, w) && r(y, "DUPLICATE_KEY", "Map keys must be unique");
    const E = P6t(g ?? [], {
      indicator: "map-value-ind",
      next: f,
      offset: w.range[2],
      onError: r,
      parentIndent: i.indent,
      startOnNewline: !p || p.type === "block-scalar"
    });
    if (c = E.end, E.found) {
      b && (f?.type === "block-map" && !E.hasNewline && r(c, "BLOCK_AS_IMPLICIT_KEY", "Nested mappings are not allowed in compact mappings"), n.options.strict && v.start < E.found.offset - 1024 && r(w.range, "KEY_OVER_1024_CHARS", "The : indicator must be at most 1024 chars after the start of an implicit block mapping key"));
      const x = f ? e(n, f, E, r) : t(n, c, g, null, E, r);
      n.schema.compat && Gvs(i.indent, f, r), c = x.range[2];
      const A = new Mse(w, x);
      n.options.keepSourceTokens && (A.srcToken = u), a.items.push(A);
    } else {
      b && r(w.range, "MISSING_CHAR", "Implicit map keys need to be followed by map values"), E.comment && (w.comment ? w.comment += `
` + E.comment : w.comment = E.comment);
      const x = new Mse(w);
      n.options.keepSourceTokens && (x.srcToken = u), a.items.push(x);
    }
  }
  return l && l < c && r(l, "IMPOSSIBLE", "Map comment with trailing content"), a.range = [i.offset, c, l ?? c], a;
}
var jvs,
  Cnf = W({
    "resolve-block-map.js"() {
      I(), Zvt(), Jvt(), mxi(), Wvs(), Hml(), Gml(), jvs = "All mapping items must start at the same column";
    }
  });
function Tnf({
  composeNode: e,
  composeEmptyNode: t
}, n, i, r, s) {
  const o = s?.nodeClass ?? oZe,
    a = new o(n.schema);
  n.atRoot && (n.atRoot = !1), n.atKey && (n.atKey = !1);
  let c = i.offset,
    l = null;
  for (const {
    start: u,
    value: h
  } of i.items) {
    const p = P6t(u, {
      indicator: "seq-item-ind",
      next: h,
      offset: c,
      onError: r,
      parentIndent: i.indent,
      startOnNewline: !0
    });
    if (!p.found) if (p.anchor || p.tag || h) h?.type === "block-seq" ? r(p.end, "BAD_INDENT", "All sequence items must start at the same column") : r(c, "MISSING_CHAR", "Sequence item without - indicator");else {
      l = p.end, p.comment && (a.comment = p.comment);
      continue;
    }
    const g = h ? e(n, h, p, r) : t(n, p.end, u, null, p, r);
    n.schema.compat && Gvs(i.indent, h, r), c = g.range[2], a.items.push(g);
  }
  return a.range = [i.offset, c, l ?? c], a;
}
var Enf = W({
  "resolve-block-seq.js"() {
    I(), t_t(), mxi(), Hml();
  }
});
function HCn(e, t, n, i) {
  let r = "";
  if (e) {
    let s = !1,
      o = "";
    for (const a of e) {
      const {
        source: c,
        type: l
      } = a;
      switch (l) {
        case "space":
          s = !0;
          break;
        case "comment":
          {
            n && !s && i(a, "MISSING_CHAR", "Comments must be separated from other tokens by white space characters");
            const u = c.substring(1) || " ";
            r ? r += o + u : r = u, o = "";
            break;
          }
        case "newline":
          r && (o += c), s = !0;
          break;
        default:
          i(a, "UNEXPECTED_TOKEN", `Unexpected ${l} at node end`);
      }
      t += c.length;
    }
  }
  return {
    comment: r,
    offset: t
  };
}
var WCn = W({
  "resolve-end.js"() {
    I();
  }
});