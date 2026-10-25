var Rjt,
  H2h,
  W2h,
  ZOr,
  G2h,
  V21 = L({
    "index.js"() {
      E(), qpi(), tSn(), Rjt = {
        indicator: "indicator",
        textOnly: "text-only",
        remove: "remove"
      }, H2h = new Set(["https:", "http:", "irc:", "ircs:", "mailto:", "xmpp:", "blob:"]), W2h = new Set(["javascript:", "data:", "file:", "vbscript:"]), ZOr = Symbol("node-seen"), G2h = (t, e, n, i, r, s, o, a, l) => {
        const c = (u, d, h) => {
          if (u.type !== "element" || u[ZOr]) return eSn;
          if (u.tagName === "a") {
            const p = j2h(u.properties.href, e, t, !1, !1, r);
            if (p === null) {
              if (u[ZOr] = !0, c5e(u, c), h && typeof d == "number") {
                const f = q21(u, a, o);
                if (f.type === "remove") return h.children.splice(d, 1), [Yit, d];
                h.children[d] = f.element;
              }
              return Yit;
            } else return u.properties.href = p, u.properties.target = "_blank", u.properties.rel = "noopener noreferrer", eSn;
          }
          if (u.tagName === "img") {
            const p = j2h(u.properties.src, n, t, i, !0, r);
            if (p === null) {
              if (u[ZOr] = !0, c5e(u, c), h && typeof d == "number") {
                const f = z21(u, l, s);
                if (f.type === "remove") return h.children.splice(d, 1), [Yit, d];
                h.children[d] = f.element;
              }
              return Yit;
            } else return u.properties.src = p, eSn;
          }
          return eSn;
        };
        return c;
      };
    }
  }),
  wha,
  zpi,
  nSn,
  Vpi,
  JOr,
  e6r,
  t6r,
  n6r,
  Cha,
  Tha,
  q2h = L({
    "types.js"() {
      E(), wha = -1, zpi = 0, nSn = 1, Vpi = 2, JOr = 3, e6r = 4, t6r = 5, n6r = 6, Cha = 7, Tha = 8;
    }
  }),
  Eha,
  z2h,
  Iha,
  K21 = L({
    "deserialize.js"() {
      E(), q2h(), Eha = typeof self == "object" ? self : globalThis, z2h = (t, e) => {
        const n = (r, s) => (t.set(s, r), r),
          i = r => {
            if (t.has(r)) return t.get(r);
            const [s, o] = e[r];
            switch (s) {
              case zpi:
              case wha:
                return n(o, r);
              case nSn:
                {
                  const a = n([], r);
                  for (const l of o) a.push(i(l));
                  return a;
                }
              case Vpi:
                {
                  const a = n({}, r);
                  for (const [l, c] of o) a[i(l)] = i(c);
                  return a;
                }
              case JOr:
                return n(new Date(o), r);
              case e6r:
                {
                  const {
                    source: a,
                    flags: l
                  } = o;
                  return n(new RegExp(a, l), r);
                }
              case t6r:
                {
                  const a = n(new Map(), r);
                  for (const [l, c] of o) a.set(i(l), i(c));
                  return a;
                }
              case n6r:
                {
                  const a = n(new Set(), r);
                  for (const l of o) a.add(i(l));
                  return a;
                }
              case Cha:
                {
                  const {
                    name: a,
                    message: l
                  } = o;
                  return n(new Eha[a](l), r);
                }
              case Tha:
                return n(BigInt(o), r);
              case "BigInt":
                return n(Object(BigInt(o)), r);
              case "ArrayBuffer":
                return n(new Uint8Array(o).buffer, o);
              case "DataView":
                {
                  const {
                    buffer: a
                  } = new Uint8Array(o);
                  return n(new DataView(a), o);
                }
            }
            return n(new Eha[s](o), r);
          };
        return i;
      }, Iha = t => z2h(new Map(), t)(0);
    }
  }),
  Pjt,
  V2h,
  K2h,
  iSn,
  Kpi,
  Y2h,
  xha,
  Y21 = L({
    "serialize.js"() {
      E(), q2h(), Pjt = "", {
        toString: V2h
      } = {}, {
        keys: K2h
      } = Object, iSn = t => {
        const e = typeof t;
        if (e !== "object" || !t) return [zpi, e];
        const n = V2h.call(t).slice(8, -1);
        switch (n) {
          case "Array":
            return [nSn, Pjt];
          case "Object":
            return [Vpi, Pjt];
          case "Date":
            return [JOr, Pjt];
          case "RegExp":
            return [e6r, Pjt];
          case "Map":
            return [t6r, Pjt];
          case "Set":
            return [n6r, Pjt];
          case "DataView":
            return [nSn, n];
        }
        return n.includes("Array") ? [nSn, n] : n.includes("Error") ? [Cha, n] : [Vpi, n];
      }, Kpi = ([t, e]) => t === zpi && (e === "function" || e === "symbol"), Y2h = (t, e, n, i) => {
        const r = (o, a) => {
            const l = i.push(o) - 1;
            return n.set(a, l), l;
          },
          s = o => {
            if (n.has(o)) return n.get(o);
            let [a, l] = iSn(o);
            switch (a) {
              case zpi:
                {
                  let u = o;
                  switch (l) {
                    case "bigint":
                      a = Tha, u = o.toString();
                      break;
                    case "function":
                    case "symbol":
                      if (t) throw new TypeError("unable to serialize " + l);
                      u = null;
                      break;
                    case "undefined":
                      return r([wha], o);
                  }
                  return r([a, u], o);
                }
              case nSn:
                {
                  if (l) {
                    let h = o;
                    return l === "DataView" ? h = new Uint8Array(o.buffer) : l === "ArrayBuffer" && (h = new Uint8Array(o)), r([l, [...h]], o);
                  }
                  const u = [],
                    d = r([a, u], o);
                  for (const h of o) u.push(s(h));
                  return d;
                }
              case Vpi:
                {
                  if (l) switch (l) {
                    case "BigInt":
                      return r([l, o.toString()], o);
                    case "Boolean":
                    case "Number":
                    case "String":
                      return r([l, o.valueOf()], o);
                  }
                  if (e && "toJSON" in o) return s(o.toJSON());
                  const u = [],
                    d = r([a, u], o);
                  for (const h of K2h(o)) (t || !Kpi(iSn(o[h]))) && u.push([s(h), s(o[h])]);
                  return d;
                }
              case JOr:
                return r([a, o.toISOString()], o);
              case e6r:
                {
                  const {
                    source: u,
                    flags: d
                  } = o;
                  return r([a, {
                    source: u,
                    flags: d
                  }], o);
                }
              case t6r:
                {
                  const u = [],
                    d = r([a, u], o);
                  for (const [h, p] of o) (t || !(Kpi(iSn(h)) || Kpi(iSn(p)))) && u.push([s(h), s(p)]);
                  return d;
                }
              case n6r:
                {
                  const u = [],
                    d = r([a, u], o);
                  for (const h of o) (t || !Kpi(iSn(h))) && u.push(s(h));
                  return d;
                }
            }
            const {
              message: c
            } = o;
            return r([a, {
              name: l,
              message: c
            }], o);
          };
        return s;
      }, xha = (t, {
        json: e,
        lossy: n
      } = {}) => {
        const i = [];
        return Y2h(!(e || n), !!e, new Map(), i)(t), i;
      };
    }
  }),
  lkt,
  i6r = L({
    "index.js"() {
      E(), K21(), Y21(), lkt = typeof structuredClone == "function" ? (t, e) => e && ("json" in e || "lossy" in e) ? Iha(xha(t, e)) : structuredClone(t) : (t, e) => Iha(xha(t, e));
    }
  });
function OAA() {}
var wWe = L({
    "default.js"() {
      E();
    }
  }),
  rSn,
  X2h = L({
    "schema.js"() {
      E(), rSn = class {
        constructor(t, e, n) {
          this.normal = e, this.property = t, n && (this.space = n);
        }
      }, rSn.prototype.normal = {}, rSn.prototype.property = {}, rSn.prototype.space = void 0;
    }
  });
function Q2h(t, e) {
  const n = {},
    i = {};
  for (const r of t) Object.assign(n, r.property), Object.assign(i, r.normal);
  return new rSn(n, i, e);
}
var X21 = L({
  "merge.js"() {
    E(), X2h();
  }
});
function Ypi(t) {
  return t.toLowerCase();
}
var Aha = L({
    "normalize.js"() {
      E();
    }
  }),
  Rhe,
  Z2h = L({
    "info.js"() {
      E(), Rhe = class {
        constructor(t, e) {
          this.attribute = e, this.property = t;
        }
      }, Rhe.prototype.attribute = "", Rhe.prototype.booleanish = !1, Rhe.prototype.boolean = !1, Rhe.prototype.commaOrSpaceSeparated = !1, Rhe.prototype.commaSeparated = !1, Rhe.prototype.defined = !1, Rhe.prototype.mustUseProperty = !1, Rhe.prototype.number = !1, Rhe.prototype.overloadedBoolean = !1, Rhe.prototype.property = "", Rhe.prototype.spaceSeparated = !1, Rhe.prototype.space = void 0;
    }
  }),
  r6r = {};
fa(r6r, {
  boolean: () => cT,
  booleanish: () => $W,
  commaOrSpaceSeparated: () => p_e,
  commaSeparated: () => Djt,
  number: () => wm,
  overloadedBoolean: () => s6r,
  spaceSeparated: () => G6
});
function Mjt() {
  return 2 ** ++J2h;
}
var J2h,
  cT,
  $W,
  s6r,
  wm,
  G6,
  Djt,
  p_e,
  o6r = L({
    "types.js"() {
      E(), J2h = 0, cT = Mjt(), $W = Mjt(), s6r = Mjt(), wm = Mjt(), G6 = Mjt(), Djt = Mjt(), p_e = Mjt();
    }
  });
function ePh(t, e, n) {
  n && (t[e] = n);
}
var a6r,
  l6r,
  tPh = L({
    "defined-info.js"() {
      E(), Z2h(), o6r(), a6r = Object.keys(r6r), l6r = class extends Rhe {
        constructor(t, e, n, i) {
          let r = -1;
          if (super(t, e), ePh(this, "space", i), typeof n == "number") for (; ++r < a6r.length;) {
            const s = a6r[r];
            ePh(this, a6r[r], (n & r6r[s]) === r6r[s]);
          }
        }
      }, l6r.prototype.defined = !0;
    }
  });
function sSn(t) {
  const e = {},
    n = {};
  for (const [i, r] of Object.entries(t.properties)) {
    const s = new l6r(i, t.transform(t.attributes || {}, i), r, t.space);
    t.mustUseProperty && t.mustUseProperty.includes(i) && (s.mustUseProperty = !0), e[i] = s, n[Ypi(i)] = i, n[Ypi(s.attribute)] = i;
  }
  return new rSn(e, n, t.space);
}
var oSn = L({
    "create.js"() {
      E(), Aha(), tPh(), X2h();
    }
  }),
  Rha,
  Q21 = L({
    "aria.js"() {
      E(), oSn(), o6r(), Rha = sSn({
        properties: {
          ariaActiveDescendant: null,
          ariaAtomic: $W,
          ariaAutoComplete: null,
          ariaBusy: $W,
          ariaChecked: $W,
          ariaColCount: wm,
          ariaColIndex: wm,
          ariaColSpan: wm,
          ariaControls: G6,
          ariaCurrent: null,
          ariaDescribedBy: G6,
          ariaDetails: null,
          ariaDisabled: $W,
          ariaDropEffect: G6,
          ariaErrorMessage: null,
          ariaExpanded: $W,
          ariaFlowTo: G6,
          ariaGrabbed: $W,
          ariaHasPopup: null,
          ariaHidden: $W,
          ariaInvalid: null,
          ariaKeyShortcuts: null,
          ariaLabel: null,
          ariaLabelledBy: G6,
          ariaLevel: wm,
          ariaLive: null,
          ariaModal: $W,
          ariaMultiLine: $W,
          ariaMultiSelectable: $W,
          ariaOrientation: null,
          ariaOwns: G6,
          ariaPlaceholder: null,
          ariaPosInSet: wm,
          ariaPressed: $W,
          ariaReadOnly: $W,
          ariaRelevant: null,
          ariaRequired: $W,
          ariaRoleDescription: G6,
          ariaRowCount: wm,
          ariaRowIndex: wm,
          ariaRowSpan: wm,
          ariaSelected: $W,
          ariaSetSize: wm,
          ariaSort: null,
          ariaValueMax: wm,
          ariaValueMin: wm,
          ariaValueNow: wm,
          ariaValueText: null,
          role: null
        },
        transform(t, e) {
          return e === "role" ? e : "aria-" + e.slice(4).toLowerCase();
        }
      });
    }
  });
function nPh(t, e) {
  return e in t ? t[e] : e;
}
var iPh = L({
  "case-sensitive-transform.js"() {
    E();
  }
});
function rPh(t, e) {
  return nPh(t, e.toLowerCase());
}