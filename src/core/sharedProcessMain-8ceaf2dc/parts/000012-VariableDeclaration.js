var Hr = class {
    constructor(e, t, i) {
      this.resource = e, this.operation = t, this.target = i;
    }
    isOperation(e) {
      return this.operation === e;
    }
  },
  tg = class Ma {
    constructor(t, i) {
      this.ignorePathCasing = i, this.correlationId = void 0, this.added = new Wi(() => {
        const r = Wr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawAdded.map(s => [s, !0])), r;
      }), this.updated = new Wi(() => {
        const r = Wr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawUpdated.map(s => [s, !0])), r;
      }), this.deleted = new Wi(() => {
        const r = Wr.forUris(() => this.ignorePathCasing);
        return r.fill(this.rawDeleted.map(s => [s, !0])), r;
      }), this.rawAdded = [], this.rawUpdated = [], this.rawDeleted = [];
      for (const r of t) {
        switch (r.type) {
          case 1:
            this.rawAdded.push(r.resource);
            break;
          case 0:
            this.rawUpdated.push(r.resource);
            break;
          case 2:
            this.rawDeleted.push(r.resource);
            break;
        }
        this.correlationId !== Ma.MIXED_CORRELATION && (typeof r.cId == "number" ? this.correlationId === void 0 ? this.correlationId = r.cId : this.correlationId !== r.cId && (this.correlationId = Ma.MIXED_CORRELATION) : this.correlationId !== void 0 && (this.correlationId = Ma.MIXED_CORRELATION));
      }
    }
    contains(t, ...i) {
      return this.doContains(t, {
        includeChildren: !1
      }, ...i);
    }
    affects(t, ...i) {
      return this.doContains(t, {
        includeChildren: !0
      }, ...i);
    }
    doContains(t, i, ...r) {
      if (!t) return !1;
      const s = r.length > 0;
      return !!((!s || r.includes(1)) && (this.added.value.get(t) || i.includeChildren && this.added.value.findSuperstr(t)) || (!s || r.includes(0)) && (this.updated.value.get(t) || i.includeChildren && this.updated.value.findSuperstr(t)) || (!s || r.includes(2)) && (this.deleted.value.findSubstr(t) || i.includeChildren && this.deleted.value.findSuperstr(t)));
    }
    gotAdded() {
      return this.rawAdded.length > 0;
    }
    gotDeleted() {
      return this.rawDeleted.length > 0;
    }
    gotUpdated() {
      return this.rawUpdated.length > 0;
    }
    correlates(t) {
      return this.correlationId === t;
    }
    hasCorrelation() {
      return typeof this.correlationId == "number";
    }
  };
tg.MIXED_CORRELATION = null;
var F4 = tg;
function M4(e, t, i) {
  return !e || !t || e === t || t.length > e.length ? !1 : (t.charAt(t.length - 1) !== lt && (t += lt), i ? sf(e, t) : e.indexOf(t) === 0);
}
var _t = class extends Error {
    constructor(e, t, i) {
      super(e), this.fileOperationResult = t, this.options = i;
    }
  },
  fl = class extends _t {
    constructor(e, t, i, r) {
      super(e, t, r), this.fileOperationResult = t, this.size = i;
    }
  },
  pl = class extends _t {
    constructor(e, t, i) {
      super(e, 2, i), this.stat = t;
    }
  },
  gl = "";
function ig(e) {
  if (!(typeof e.size != "number" || typeof e.mtime != "number")) return e.mtime.toString(29) + e.size.toString(31);
}
var Qt = class Oi {
  static formatSize(t) {
    return Gn(t) || (t = 0), t < Oi.KB ? y(2024, null, t.toFixed(0)) : t < Oi.MB ? y(2025, null, (t / Oi.KB).toFixed(2)) : t < Oi.GB ? y(2026, null, (t / Oi.MB).toFixed(2)) : t < Oi.TB ? y(2027, null, (t / Oi.GB).toFixed(2)) : y(2028, null, (t / Oi.TB).toFixed(2));
  }
};
Qt.KB = 1024, Qt.MB = Qt.KB * Qt.KB, Qt.GB = Qt.MB * Qt.KB, Qt.TB = Qt.GB * Qt.KB;
var js = Qt,
  ml = class {
    constructor(e) {
      this.fileService = e;
    }
    async checksum(e) {
      const t = (await this.fileService.readFileStream(e)).value;
      return new Promise((i, r) => {
        const s = C4("sha256");
        xs(t, {
          onData: n => s.update(n.buffer),
          onError: n => r(n),
          onEnd: () => i(s.digest("base64").replace(/=+$/, ""))
        });
      });
    }
  };
ml = C([E(0, ze)], ml), g(), g();
var Xs;
(e => {
  e.DEFAULT = {
    allowTrailingComma: !0
  };
})(Xs || (Xs = {}));
function rg(e, t = !1) {
  let i = 0;
  const r = e.length;
  let s = "",
    n = 0,
    o = 16,
    a = 0;
  function c(v) {
    let w = 0,
      S = 0;
    for (; w < v;) {
      const x = e.charCodeAt(i);
      if (x >= 48 && x <= 57) S = S * 16 + x - 48;else if (x >= 65 && x <= 70) S = S * 16 + x - 65 + 10;else if (x >= 97 && x <= 102) S = S * 16 + x - 97 + 10;else break;
      i++, w++;
    }
    return w < v && (S = -1), S;
  }
  function l(v) {
    i = v, s = "", n = 0, o = 16, a = 0;
  }
  function h() {
    const v = i;
    if (e.charCodeAt(i) === 48) i++;else for (i++; i < e.length && zr(e.charCodeAt(i));) i++;
    if (i < e.length && e.charCodeAt(i) === 46) if (i++, i < e.length && zr(e.charCodeAt(i))) for (i++; i < e.length && zr(e.charCodeAt(i));) i++;else return a = 3, e.substring(v, i);
    let w = i;
    if (i < e.length && (e.charCodeAt(i) === 69 || e.charCodeAt(i) === 101)) if (i++, (i < e.length && e.charCodeAt(i) === 43 || e.charCodeAt(i) === 45) && i++, i < e.length && zr(e.charCodeAt(i))) {
      for (i++; i < e.length && zr(e.charCodeAt(i));) i++;
      w = i;
    } else a = 3;
    return e.substring(v, w);
  }
  function d() {
    let v = "",
      w = i;
    for (;;) {
      if (i >= r) {
        v += e.substring(w, i), a = 2;
        break;
      }
      const S = e.charCodeAt(i);
      if (S === 34) {
        v += e.substring(w, i), i++;
        break;
      }
      if (S === 92) {
        if (v += e.substring(w, i), i++, i >= r) {
          a = 2;
          break;
        }
        switch (e.charCodeAt(i++)) {
          case 34:
            v += '"';
            break;
          case 92:
            v += "\\";
            break;
          case 47:
            v += "/";
            break;
          case 98:
            v += "\b";
            break;
          case 102:
            v += "\f";
            break;
          case 110:
            v += `
`;
            break;
          case 114:
            v += "\r";
            break;
          case 116:
            v += "	";
            break;
          case 117:
            {
              const k = c(4);
              k >= 0 ? v += String.fromCharCode(k) : a = 4;
              break;
            }
          default:
            a = 5;
        }
        w = i;
        continue;
      }
      if (S >= 0 && S <= 31) if (No(S)) {
        v += e.substring(w, i), a = 2;
        break;
      } else a = 6;
      i++;
    }
    return v;
  }
  function f() {
    if (s = "", a = 0, n = i, i >= r) return n = r, o = 17;
    let v = e.charCodeAt(i);
    if (vl(v)) {
      do i++, s += String.fromCharCode(v), v = e.charCodeAt(i); while (vl(v));
      return o = 15;
    }
    if (No(v)) return i++, s += String.fromCharCode(v), v === 13 && e.charCodeAt(i) === 10 && (i++, s += `
`), o = 14;
    switch (v) {
      case 123:
        return i++, o = 1;
      case 125:
        return i++, o = 2;
      case 91:
        return i++, o = 3;
      case 93:
        return i++, o = 4;
      case 58:
        return i++, o = 6;
      case 44:
        return i++, o = 5;
      case 34:
        return i++, s = d(), o = 10;
      case 47:
        {
          const w = i - 1;
          if (e.charCodeAt(i + 1) === 47) {
            for (i += 2; i < r && !No(e.charCodeAt(i));) i++;
            return s = e.substring(w, i), o = 12;
          }
          if (e.charCodeAt(i + 1) === 42) {
            i += 2;
            const S = r - 1;
            let x = !1;
            for (; i < S;) {
              if (e.charCodeAt(i) === 42 && e.charCodeAt(i + 1) === 47) {
                i += 2, x = !0;
                break;
              }
              i++;
            }
            return x || (i++, a = 1), s = e.substring(w, i), o = 13;
          }
          return s += String.fromCharCode(v), i++, o = 16;
        }
      case 45:
        if (s += String.fromCharCode(v), i++, i === r || !zr(e.charCodeAt(i))) return o = 16;
      case 48:
      case 49:
      case 50:
      case 51:
      case 52:
      case 53:
      case 54:
      case 55:
      case 56:
      case 57:
        return s += h(), o = 11;
      default:
        for (; i < r && p(v);) i++, v = e.charCodeAt(i);
        if (n !== i) {
          switch (s = e.substring(n, i), s) {
            case "true":
              return o = 8;
            case "false":
              return o = 9;
            case "null":
              return o = 7;
          }
          return o = 16;
        }
        return s += String.fromCharCode(v), i++, o = 16;
    }
  }
  function p(v) {
    if (vl(v) || No(v)) return !1;
    switch (v) {
      case 125:
      case 93:
      case 123:
      case 91:
      case 34:
      case 58:
      case 44:
      case 47:
        return !1;
    }
    return !0;
  }
  function m() {
    let v;
    do v = f(); while (v >= 12 && v <= 15);
    return v;
  }
  return {
    setPosition: l,
    getPosition: () => i,
    scan: t ? m : f,
    getToken: () => o,
    getTokenValue: () => s,
    getTokenOffset: () => n,
    getTokenLength: () => i - n,
    getTokenError: () => a
  };
}
function vl(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function No(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function zr(e) {
  return e >= 48 && e <= 57;
}
function Kr(e, t = [], i = Xs.DEFAULT) {
  let r = null,
    s = [];
  const n = [];
  function o(c) {
    Array.isArray(s) ? s.push(c) : r !== null && (s[r] = c);
  }
  return Fo(e, {
    onObjectBegin: () => {
      const c = {};
      o(c), n.push(s), s = c, r = null;
    },
    onObjectProperty: c => {
      r = c;
    },
    onObjectEnd: () => {
      s = n.pop();
    },
    onArrayBegin: () => {
      const c = [];
      o(c), n.push(s), s = c, r = null;
    },
    onArrayEnd: () => {
      s = n.pop();
    },
    onLiteralValue: o,
    onError: (c, l, h) => {
      t.push({
        error: c,
        offset: l,
        length: h
      });
    }
  }, i), s[0];
}
function U4(e, t = [], i = Xs.DEFAULT) {
  let r = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function s(c) {
    r.type === "property" && (r.length = c - r.offset, r = r.parent);
  }
  function n(c) {
    return r.children.push(c), c;
  }
  Fo(e, {
    onObjectBegin: c => {
      r = n({
        type: "object",
        offset: c,
        length: -1,
        parent: r,
        children: []
      });
    },
    onObjectProperty: (c, l, h) => {
      r = n({
        type: "property",
        offset: l,
        length: -1,
        parent: r,
        children: []
      }), r.children.push({
        type: "string",
        value: c,
        offset: l,
        length: h,
        parent: r
      });
    },
    onObjectEnd: (c, l) => {
      r.length = c + l - r.offset, r = r.parent, s(c + l);
    },
    onArrayBegin: (c, l) => {
      r = n({
        type: "array",
        offset: c,
        length: -1,
        parent: r,
        children: []
      });
    },
    onArrayEnd: (c, l) => {
      r.length = c + l - r.offset, r = r.parent, s(c + l);
    },
    onLiteralValue: (c, l, h) => {
      n({
        type: jr(c),
        offset: l,
        length: h,
        parent: r,
        value: c
      }), s(l + h);
    },
    onSeparator: (c, l, h) => {
      r.type === "property" && (c === ":" ? r.colonOffset = l : c === "," && s(l));
    },
    onError: (c, l, h) => {
      t.push({
        error: c,
        offset: l,
        length: h
      });
    }
  }, i);
  const a = r.children[0];
  return a && delete a.parent, a;
}
function sg(e, t) {
  if (!e) return;
  let i = e;
  for (const r of t) if (typeof r == "string") {
    if (i.type !== "object" || !Array.isArray(i.children)) return;
    let s = !1;
    for (const n of i.children) if (Array.isArray(n.children) && n.children[0].value === r) {
      i = n.children[1], s = !0;
      break;
    }
    if (!s) return;
  } else {
    const s = r;
    if (i.type !== "array" || s < 0 || !Array.isArray(i.children) || s >= i.children.length) return;
    i = i.children[s];
  }
  return i;
}
function Fo(e, t, i = Xs.DEFAULT) {
  const r = rg(e, !1);
  function s(L) {
    return L ? () => L(r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  function n(L) {
    return L ? ee => L(ee, r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  const o = s(t.onObjectBegin),
    a = n(t.onObjectProperty),
    c = s(t.onObjectEnd),
    l = s(t.onArrayBegin),
    h = s(t.onArrayEnd),
    d = n(t.onLiteralValue),
    f = n(t.onSeparator),
    p = s(t.onComment),
    m = n(t.onError),
    v = i && i.disallowComments,
    w = i && i.allowTrailingComma;
  function S() {
    for (;;) {
      const L = r.scan();
      switch (r.getTokenError()) {
        case 4:
          x(14);
          break;
        case 5:
          x(15);
          break;
        case 3:
          x(13);
          break;
        case 1:
          v || x(11);
          break;
        case 2:
          x(12);
          break;
        case 6:
          x(16);
          break;
      }
      switch (L) {
        case 12:
        case 13:
          v ? x(10) : p();
          break;
        case 16:
          x(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return L;
      }
    }
  }
  function x(L, ee = [], xe = []) {
    if (m(L), ee.length + xe.length > 0) {
      let H = r.getToken();
      for (; H !== 17;) {
        if (ee.indexOf(H) !== -1) {
          S();
          break;
        } else if (xe.indexOf(H) !== -1) break;
        H = S();
      }
    }
  }
  function k(L) {
    const ee = r.getTokenValue();
    return L ? d(ee) : a(ee), S(), !0;
  }
  function W() {
    switch (r.getToken()) {
      case 11:
        {
          let L = 0;
          try {
            L = JSON.parse(r.getTokenValue()), typeof L != "number" && (x(2), L = 0);
          } catch {
            x(2);
          }
          d(L);
          break;
        }
      case 7:
        d(null);
        break;
      case 8:
        d(!0);
        break;
      case 9:
        d(!1);
        break;
      default:
        return !1;
    }
    return S(), !0;
  }
  function R() {
    return r.getToken() !== 10 ? (x(3, [], [2, 5]), !1) : (k(!1), r.getToken() === 6 ? (f(":"), S(), X() || x(4, [], [2, 5])) : x(5, [], [2, 5]), !0);
  }
  function O() {
    o(), S();
    let L = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (L || x(4, [], []), f(","), S(), r.getToken() === 2 && w) break;
      } else L && x(6, [], []);
      R() || x(4, [], [2, 5]), L = !0;
    }
    return c(), r.getToken() !== 2 ? x(7, [2], []) : S(), !0;
  }
  function U() {
    l(), S();
    let L = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (L || x(4, [], []), f(","), S(), r.getToken() === 4 && w) break;
      } else L && x(6, [], []);
      X() || x(4, [], [4, 5]), L = !0;
    }
    return h(), r.getToken() !== 4 ? x(8, [4], []) : S(), !0;
  }
  function X() {
    switch (r.getToken()) {
      case 3:
        return U();
      case 1:
        return O();
      case 10:
        return k(!0);
      default:
        return W();
    }
  }
  return S(), r.getToken() === 17 ? i.allowEmptyContent ? !0 : (x(4, [], []), !1) : X() ? (r.getToken() !== 17 && x(9, [], []), !0) : (x(4, [], []), !1);
}
function jr(e) {
  switch (typeof e) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      {
        if (e) {
          if (Array.isArray(e)) return "array";
        } else return "null";
        return "object";
      }
    default:
      return "null";
  }
}
g(), g();
function $4(e, t, i) {
  let r, s, n, o, a;
  if (t) {
    for (o = t.offset, a = o + t.length, n = o; n > 0 && !Mo(e, n - 1);) n--;
    let k = a;
    for (; k < e.length && !Mo(e, k);) k++;
    s = e.substring(n, k), r = W4(s, i);
  } else s = e, r = 0, n = 0, o = 0, a = e.length;
  const c = V4(i, e);
  let l = !1,
    h = 0,
    d;
  i.insertSpaces ? d = _l(" ", i.tabSize || 4) : d = "	";
  const f = rg(s, !1);
  let p = !1;
  function m() {
    return c + _l(d, r + h);
  }
  function v() {
    let k = f.scan();
    for (l = !1; k === 15 || k === 14;) l = l || k === 14, k = f.scan();
    return p = k === 16 || f.getTokenError() !== 0, k;
  }
  const w = [];
  function S(k, W, R) {
    !p && W < a && R > o && e.substring(W, R) !== k && w.push({
      offset: W,
      length: R - W,
      content: k
    });
  }
  let x = v();
  if (x !== 17) {
    const k = f.getTokenOffset() + n,
      W = _l(d, r);
    S(W, n, k);
  }
  for (; x !== 17;) {
    let k = f.getTokenOffset() + f.getTokenLength() + n,
      W = v(),
      R = "";
    for (; !l && (W === 12 || W === 13);) {
      const U = f.getTokenOffset() + n;
      S(" ", k, U), k = f.getTokenOffset() + f.getTokenLength() + n, R = W === 12 ? m() : "", W = v();
    }
    if (W === 2) x !== 1 && (h--, R = m());else if (W === 4) x !== 3 && (h--, R = m());else {
      switch (x) {
        case 3:
        case 1:
          h++, R = m();
          break;
        case 5:
        case 12:
          R = m();
          break;
        case 13:
          l ? R = m() : R = " ";
          break;
        case 6:
          R = " ";
          break;
        case 10:
          if (W === 6) {
            R = "";
            break;
          }
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          W === 12 || W === 13 ? R = " " : W !== 5 && W !== 17 && (p = !0);
          break;
        case 16:
          p = !0;
          break;
      }
      l && (W === 12 || W === 13) && (R = m());
    }
    const O = f.getTokenOffset() + n;
    S(R, k, O), x = W;
  }
  return w;
}
function _l(e, t) {
  let i = "";
  for (let r = 0; r < t; r++) i += e;
  return i;
}
function W4(e, t) {
  let i = 0,
    r = 0;
  const s = t.tabSize || 4;
  for (; i < e.length;) {
    const n = e.charAt(i);
    if (n === " ") r++;else if (n === "	") r += s;else break;
    i++;
  }
  return Math.floor(r / s);
}
function V4(e, t) {
  for (let i = 0; i < t.length; i++) {
    const r = t.charAt(i);
    if (r === "\r") return i + 1 < t.length && t.charAt(i + 1) === `
` ? `\r
` : "\r";
    if (r === `
`) return `
`;
  }
  return e && e.eol || `
`;
}
function Mo(e, t) {
  return `\r
`.indexOf(e.charAt(t)) !== -1;
}
function B4(e, t, i, r, s) {
  const n = t.slice(),
    a = U4(e, []);
  let c, l;
  for (; n.length > 0 && (l = n.pop(), c = sg(a, n), c === void 0 && i !== void 0);) typeof l == "string" ? i = {
    [l]: i
  } : i = [i];
  if (c) {
    if (c.type === "object" && typeof l == "string" && Array.isArray(c.children)) {
      const h = sg(c, [l]);
      if (h !== void 0) {
        if (i === void 0) {
          if (!h.parent) throw new Error("Malformed AST");
          const d = c.children.indexOf(h.parent);
          let f,
            p = h.parent.offset + h.parent.length;
          if (d > 0) {
            const m = c.children[d - 1];
            f = m.offset + m.length;
          } else f = c.offset + 1, c.children.length > 1 && (p = c.children[1].offset);
          return Xr(e, {
            offset: f,
            length: p - f,
            content: ""
          }, r);
        } else return Xr(e, {
          offset: h.offset,
          length: h.length,
          content: JSON.stringify(i)
        }, r);
      } else {
        if (i === void 0) return [];
        const d = `${JSON.stringify(l)}: ${JSON.stringify(i)}`,
          f = s ? s(c.children.map(m => m.children[0].value)) : c.children.length;
        let p;
        if (f > 0) {
          const m = c.children[f - 1];
          p = {
            offset: m.offset + m.length,
            length: 0,
            content: "," + d
          };
        } else c.children.length === 0 ? p = {
          offset: c.offset + 1,
          length: 0,
          content: d
        } : p = {
          offset: c.offset + 1,
          length: 0,
          content: d + ","
        };
        return Xr(e, p, r);
      }
    } else if (c.type === "array" && typeof l == "number" && Array.isArray(c.children)) {
      if (i !== void 0) {
        const h = `${JSON.stringify(i)}`;
        let d;
        if (c.children.length === 0 || l === 0) d = {
          offset: c.offset + 1,
          length: 0,
          content: c.children.length === 0 ? h : h + ","
        };else {
          const f = l === -1 || l > c.children.length ? c.children.length : l,
            p = c.children[f - 1];
          d = {
            offset: p.offset + p.length,
            length: 0,
            content: "," + h
          };
        }
        return Xr(e, d, r);
      } else {
        const h = l,
          d = c.children[h];
        let f;
        if (c.children.length === 1) f = {
          offset: c.offset + 1,
          length: c.length - 2,
          content: ""
        };else if (c.children.length - 1 === h) {
          const p = c.children[h - 1],
            m = p.offset + p.length,
            v = c.offset + c.length;
          f = {
            offset: m,
            length: v - 2 - m,
            content: ""
          };
        } else f = {
          offset: d.offset,
          length: c.children[h + 1].offset - d.offset,
          content: ""
        };
        return Xr(e, f, r);
      }
    } else throw new Error(`Can not add ${typeof l != "number" ? "index" : "property"} to parent of type ${c.type}`);
  } else return i === void 0 ? [] : Xr(e, {
    offset: a ? a.offset : 0,
    length: a ? a.length : 0,
    content: JSON.stringify(i)
  }, r);
}
function Xr(e, t, i) {
  let r = yl(e, t),
    s = t.offset,
    n = t.offset + t.content.length;
  if (t.length === 0 || t.content.length === 0) {
    for (; s > 0 && !Mo(r, s - 1);) s--;
    for (; n < r.length && !Mo(r, n);) n++;
  }
  const o = $4(r, {
    offset: s,
    length: n - s
  }, i);
  for (let c = o.length - 1; c >= 0; c--) {
    const l = o[c];
    r = yl(r, l), s = Math.min(s, l.offset), n = Math.max(n, l.offset + l.length), n += l.content.length - l.length;
  }
  const a = e.length - (r.length - n) - s;
  return [{
    offset: s,
    length: a,
    content: r.substring(s, n)
  }];
}
function yl(e, t) {
  return e.substring(0, t.offset) + t.content + e.substring(t.offset + t.length);
}
function G4(e, t) {
  const i = t.slice(0).sort((s, n) => {
    const o = s.offset - n.offset;
    return o === 0 ? s.length - n.length : o;
  });
  let r = e.length;
  for (let s = i.length - 1; s >= 0; s--) {
    const n = i[s];
    if (n.offset + n.length <= r) e = yl(e, n);else throw new Error("Overlapping edit");
    r = n.offset;
  }
  return e;
}
g();
function Di(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const t = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([i, r]) => {
    t[i] = r && typeof r == "object" ? Di(r) : r;
  }), t;
}
function q4(e) {
  if (!e || typeof e != "object") return e;
  const t = [e];
  for (; t.length > 0;) {
    const i = t.shift();
    Object.freeze(i);
    for (const r in i) if (ng.call(i, r)) {
      const s = i[r];
      typeof s == "object" && !Object.isFrozen(s) && !x_(s) && t.push(s);
    }
  }
  return e;
}
var ng = Object.prototype.hasOwnProperty;
function og(e, t) {
  return wl(e, t, new Set());
}
function wl(e, t, i) {
  if (ot(e)) return e;
  const r = t(e);
  if (typeof r < "u") return r;
  if (Array.isArray(e)) {
    const s = [];
    for (const n of e) s.push(wl(n, t, i));
    return s;
  }
  if (Ve(e)) {
    if (i.has(e)) throw new Error("Cannot clone recursive data-structure");
    i.add(e);
    const s = {};
    for (const n in e) ng.call(e, n) && (s[n] = wl(e[n], t, i));
    return i.delete(e), s;
  }
  return e;
}
function Ys(e, t, i = !0) {
  return Ve(e) ? (Ve(t) && Object.keys(t).forEach(r => {
    r in e ? i && (Ve(e[r]) && Ve(t[r]) ? Ys(e[r], t[r], i) : e[r] = t[r]) : e[r] = t[r];
  }), e) : t;
}
function ui(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let i, r;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (i = 0; i < e.length; i++) if (!ui(e[i], t[i])) return !1;
  } else {
    const s = [];
    for (r in e) s.push(r);
    s.sort();
    const n = [];
    for (r in t) n.push(r);
    if (n.sort(), !ui(s, n)) return !1;
    for (i = 0; i < s.length; i++) if (!ui(e[s[i]], t[s[i]])) return !1;
  }
  return !0;
}
function ag(e) {
  const t = new Set();
  return JSON.stringify(e, (i, r) => {
    if (Ve(r) || Array.isArray(r)) {
      if (t.has(r)) return "[Circular]";
      t.add(r);
    }
    return typeof r == "bigint" ? `[BigInt ${r.toString()}]` : r;
  });
}
g(), g();
var Js = "**",
  cg = "/",
  Uo = "[/\\\\]",
  $o = "[^/\\\\]",
  H4 = /\//g;
function lg(e, t) {
  switch (e) {
    case 0:
      return "";
    case 1:
      return `${$o}*?`;
    default:
      return `(?:${Uo}|${$o}+${Uo}${t ? `|${Uo}${$o}+` : ""})*?`;
  }
}
function ug(e, t) {
  if (!e) return [];
  const i = [];
  let r = !1,
    s = !1,
    n = "";
  for (const o of e) {
    switch (o) {
      case t:
        if (!r && !s) {
          i.push(n), n = "";
          continue;
        }
        break;
      case "{":
        r = !0;
        break;
      case "}":
        r = !1;
        break;
      case "[":
        s = !0;
        break;
      case "]":
        s = !1;
        break;
    }
    n += o;
  }
  return n && i.push(n), i;
}
function hg(e) {
  if (!e) return "";
  let t = "";
  const i = ug(e, cg);
  if (i.every(r => r === Js)) t = ".*";else {
    let r = !1;
    i.forEach((s, n) => {
      if (s === Js) {
        if (r) return;
        t += lg(2, n === i.length - 1);
      } else {
        let o = !1,
          a = "",
          c = !1,
          l = "";
        for (const h of s) {
          if (h !== "}" && o) {
            a += h;
            continue;
          }
          if (c && (h !== "]" || !l)) {
            let d;
            h === "-" ? d = h : (h === "^" || h === "!") && !l ? d = "^" : h === cg ? d = "" : d = kr(h), l += d;
            continue;
          }
          switch (h) {
            case "{":
              o = !0;
              continue;
            case "[":
              c = !0;
              continue;
            case "}":
              {
                const f = `(?:${ug(a, ",").map(p => hg(p)).join("|")})`;
                t += f, o = !1, a = "";
                break;
              }
            case "]":
              {
                t += "[" + l + "]", c = !1, l = "";
                break;
              }
            case "?":
              t += $o;
              continue;
            case "*":
              t += lg(1);
              continue;
            default:
              t += kr(h);
          }
        }
        n < i.length - 1 && (i[n + 1] !== Js || n + 2 < i.length) && (t += Uo);
      }
      r = s === Js;
    });
  }
  return t;
}
var z4 = /^\*\*\/\*\.[\w\.-]+$/,
  K4 = /^\*\*\/([\w\.-]+)\/?$/,
  j4 = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/,
  X4 = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/,
  Y4 = /^\*\*((\/[\w\.-]+)+)\/?$/,
  J4 = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/,
  dg = new Hn(1e4),
  fg = function () {
    return !1;
  },
  hi = function () {
    return null;
  };
function Sl(e, t) {
  if (!e) return hi;
  let i;
  typeof e != "string" ? i = e.pattern : i = e, i = i.trim();
  const r = t.ignoreCase ?? !1,
    s = t.ignoreCase ?? !Ze,
    n = {
      ...t,
      equals: r ? Ei : (l, h) => l === h,
      endsWith: r ? vy : (l, h) => l.endsWith(h),
      isEqualOrParent: (l, h) => xi(l, h, s)
    },
    o = `${r ? i.toLowerCase() : i}_${!!t.trimForExclusions}_${r}`;
  let a = dg.get(o);
  if (a) return pg(a, e, n);
  let c;
  return z4.test(i) ? a = Z4(i.substring(4), i, n) : (c = K4.exec(El(i, n))) ? a = eE(c[1], i, n) : (t.trimForExclusions ? X4 : j4).test(i) ? a = tE(i, n) : (c = Y4.exec(El(i, n))) ? a = gg(c[1].substring(1), i, !0, n) : (c = J4.exec(El(i, n))) ? a = gg(c[1], i, !1, n) : a = iE(i, n), dg.set(o, a), pg(a, e, n);
}
function Q4(e, t) {
  const i = t.length;
  if (i === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const r = lt.charCodeAt(0),
    s = t.charCodeAt(i - 1) === r;
  let n = !0;
  for (let o = 0; o < i; o++) if (t.charCodeAt(o) > 127) {
    n = !1;
    break;
  }
  if (n) {
    const o = t.toLowerCase(),
      a = h => h >= 65 && h <= 90 ? h + 32 : h,
      c = a(o.charCodeAt(0)),
      l = i > 1 ? a(o.charCodeAt(i - 1)) : c;
    return {
      ...e,
      isEqualOrParent(h, d) {
        if (h.length < i) return !1;
        if (h.length > i) {
          const p = s ? i - 1 : i;
          if (h.charCodeAt(p) !== r) return !1;
        }
        let f = h.charCodeAt(0);
        if (f !== c) {
          if (f > 127) return xi(h, t, !0);
          if (f = a(f), f !== c) return !1;
        }
        if (i > 1) {
          let p = h.charCodeAt(i - 1);
          if (p !== l) {
            if (p > 127) return xi(h, t, !0);
            if (p = a(p), p !== l) return !1;
          }
        }
        for (let p = 0; p < i; p++) {
          const m = h.charCodeAt(p),
            v = o.charCodeAt(p);
          if (m === v) continue;
          if (m > 127) return xi(h, t, !0);
          let w = m;
          if (w >= 65 && w <= 90 && (w += 32), w !== v) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(o, a) {
      return xi(o, t, !0);
    }
  };
}
function pg(e, t, i) {
  if (typeof t == "string") return e;
  const r = t.base,
    s = r.length,
    o = i.ignoreCase ?? !Ze ? Q4(i, r) : i,
    a = lt.charCodeAt(0),
    c = function (l, h) {
      if (!o.isEqualOrParent(l, r)) return null;
      let d = s;
      for (; d < l.length && l.charCodeAt(d) === a;) d++;
      return e(l.substring(d), h);
    };
  return c.allBasenames = e.allBasenames, c.allPaths = e.allPaths, c.basenames = e.basenames, c.patterns = e.patterns, c;
}
function El(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function Z4(e, t, i) {
  return function (r, s) {
    return typeof r == "string" && i.endsWith(r, e) ? t : null;
  };
}
function eE(e, t, i) {
  const r = `/${e}`,
    s = `\\${e}`,
    n = function (a, c) {
      return typeof a != "string" ? null : c ? i.equals(c, e) ? t : null : i.equals(a, e) || i.endsWith(a, r) || i.endsWith(a, s) ? t : null;
    },
    o = [e];
  return n.basenames = o, n.patterns = [t], n.allBasenames = o, n;
}
function tE(e, t) {
  const i = mg(e.slice(1, -1).split(",").map(a => Sl(a, t)).filter(a => a !== hi), e),
    r = i.length;
  if (!r) return hi;
  if (r === 1) return i[0];
  const s = function (a, c) {
      for (let l = 0, h = i.length; l < h; l++) if (i[l](a, c)) return e;
      return null;
    },
    n = i.find(a => !!a.allBasenames);
  n && (s.allBasenames = n.allBasenames);
  const o = i.reduce((a, c) => c.allPaths ? a.concat(c.allPaths) : a, []);
  return o.length && (s.allPaths = o), s;
}
function gg(e, t, i, r) {
  const s = lt === me.sep,
    n = s ? e : e.replace(H4, lt),
    o = lt + n,
    a = me.sep + e;
  let c;
  return i ? c = function (l, h) {
    return typeof l == "string" && (r.equals(l, n) || r.endsWith(l, o) || !s && (r.equals(l, e) || r.endsWith(l, a))) ? t : null;
  } : c = function (l, h) {
    return typeof l == "string" && (r.equals(l, n) || !s && r.equals(l, e)) ? t : null;
  }, c.allPaths = [(i ? "*/" : "./") + e], c;
}
function iE(e, t) {
  try {
    const i = new RegExp(`^${hg(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (r) {
      return i.lastIndex = 0, typeof r == "string" && i.test(r) ? e : null;
    };
  } catch {
    return hi;
  }
}
function rE(e, t, i) {
  return !e || typeof t != "string" ? !1 : typeof i == "function" ? bl(e)(t, void 0, i) : bl(e, i)(t);
}
function bl(e, t = {}) {
  if (!e) return fg;
  if (typeof e == "string" || sE(e)) {
    const i = Sl(e, t);
    if (i === hi) return fg;
    const r = function (s, n) {
      return !!i(s, n);
    };
    return i.allBasenames && (r.allBasenames = i.allBasenames), i.allPaths && (r.allPaths = i.allPaths), r;
  }
  return nE(e, t);
}
function sE(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function nE(e, t) {
  const i = mg(Object.getOwnPropertyNames(e).map(a => oE(a, e[a], t)).filter(a => a !== hi)),
    r = i.length;
  if (!r) return hi;
  if (!i.some(a => !!a.requiresSiblings)) {
    if (r === 1) return i[0];
    const a = function (h, d) {
        for (let f = 0, p = i.length; f < p; f++) {
          const m = i[f](h, d);
          if (typeof m == "string") return m;
        }
        return null;
      },
      c = i.find(h => !!h.allBasenames);
    c && (a.allBasenames = c.allBasenames);
    const l = i.reduce((h, d) => d.allPaths ? h.concat(d.allPaths) : h, []);
    return l.length && (a.allPaths = l), a;
  }
  const s = function (a, c, l) {
      let h, d;
      for (let f = 0, p = i.length; f < p; f++) {
        const m = i[f];
        m.requiresSiblings && l && (c || (c = gt(a)), h || (h = c.substr(0, c.length - Oy(a).length)));
        const v = m(a, c, h, l);
        if (typeof v == "string") return v;
        Ff(v) && (d || (d = []), d.push(v));
      }
      return d ? (async () => {
        for (const f of d) {
          const p = await f;
          if (typeof p == "string") return p;
        }
        return null;
      })() : null;
    },
    n = i.find(a => !!a.allBasenames);
  n && (s.allBasenames = n.allBasenames);
  const o = i.reduce((a, c) => c.allPaths ? a.concat(c.allPaths) : a, []);
  return o.length && (s.allPaths = o), s;
}
function oE(e, t, i) {
  if (t === !1) return hi;
  const r = Sl(e, i);
  if (r === hi) return hi;
  if (typeof t == "boolean") return r;
  if (t) {
    const s = t.when;
    if (typeof s == "string") {
      const n = (o, a, c, l) => {
        if (!l || !r(o, a)) return null;
        const h = s.replace("$(basename)", () => c),
          d = l(h);
        return Ff(d) ? d.then(f => f ? e : null) : d ? e : null;
      };
      return n.requiresSiblings = !0, n;
    }
  }
  return r;
}
function mg(e, t) {
  const i = e.filter(a => !!a.basenames);
  if (i.length < 2) return e;
  const r = i.reduce((a, c) => {
    const l = c.basenames;
    return l ? a.concat(l) : a;
  }, []);
  let s;
  if (t) {
    s = [];
    for (let a = 0, c = r.length; a < c; a++) s.push(t);
  } else s = i.reduce((a, c) => {
    const l = c.patterns;
    return l ? a.concat(l) : a;
  }, []);
  const n = function (a, c) {
    if (typeof a != "string") return null;
    if (!c) {
      let h;
      for (h = a.length; h > 0; h--) {
        const d = a.charCodeAt(h - 1);
        if (d === 47 || d === 92) break;
      }
      c = a.substr(h);
    }
    const l = r.indexOf(c);
    return l !== -1 ? s[l] : null;
  };
  n.basenames = r, n.patterns = s, n.allBasenames = r;
  const o = e.filter(a => !a.basenames);
  return o.push(n), o;
}
function vg(e, t) {
  return br(e, t, (i, r) => typeof i == "string" && typeof r == "string" ? i === r : typeof i != "string" && typeof r != "string" ? i.base === r.base && i.pattern === r.pattern : !1);
}
function Qs(e) {
  return Object.isFrozen(e) ? e : q4(e);
}