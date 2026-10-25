function wo(e, t) {
  return t && (e.stack || e.stacktrace) ? m(108, null, uu(e), cu(e.stack) || cu(e.stacktrace)) : uu(e);
}
function cu(e) {
  return Array.isArray(e) ? e.join(`
`) : e;
}
function uu(e) {
  return e.code === "ERR_UNC_HOST_NOT_ALLOWED" ? `${e.message}. Please update the 'security.allowedUNCHosts' setting if you want to allow this host.` : typeof e.code == "string" && typeof e.errno == "number" && typeof e.syscall == "string" ? m(109, null, e.message) : e.message || m(110, null);
}
function Ci(e = null, t = !1) {
  if (!e) return m(111, null);
  if (Array.isArray(e)) {
    const i = Xi(e),
      r = Ci(i[0], t);
    return i.length > 1 ? m(112, null, r, i.length) : r;
  }
  if (Te(e)) return e;
  if (e.detail) {
    const i = e.detail;
    if (i.error) return wo(i.error, t);
    if (i.exception) return wo(i.exception, t);
  }
  return e.stack ? wo(e, t) : e.message ? e.message : m(113, null);
}
b(), b();
var At;
(e => {
  e.serviceIds = new Map(), e.DI_TARGET = "$di$target", e.DI_DEPENDENCIES = "$di$dependencies";
  function t(i) {
    return i[e.DI_DEPENDENCIES] || [];
  }
  e.getServiceDependencies = t;
})(At || (At = {}));
var js = ue("instantiationService");
function tg(e, t, i) {
  t[At.DI_TARGET] === t ? t[At.DI_DEPENDENCIES].push({
    id: e,
    index: i
  }) : (t[At.DI_DEPENDENCIES] = [{
    id: e,
    index: i
  }], t[At.DI_TARGET] = t);
}
function ue(e) {
  if (At.serviceIds.has(e)) return At.serviceIds.get(e);
  const t = function (i, r, s) {
    if (arguments.length !== 3) throw new Error("@IServiceName-decorator can only be used to decorate a parameter");
    tg(t, i, s);
  };
  return t.toString = () => e, At.serviceIds.set(e, t), t;
}
function _w(e) {
  return e;
}
var Jt = ue("configurationService");
function _o(e) {
  return e && typeof e == "object" && (!e.overrideIdentifier || typeof e.overrideIdentifier == "string") && (!e.resource || e.resource instanceof k);
}
function ig(e) {
  return e && typeof e == "object" && (!e.overrideIdentifiers || Array.isArray(e.overrideIdentifiers)) && !e.overrideIdentifier && (!e.resource || e.resource instanceof k);
}
function Eo(e, t) {
  const i = Object.create(null);
  for (const r in e) hu(i, r, e[r], t);
  return i;
}
function hu(e, t, i, r) {
  const s = t.split("."),
    n = s.pop();
  let o = e;
  for (let a = 0; a < s.length; a++) {
    const l = s[a];
    let c = o[l];
    switch (typeof c) {
      case "undefined":
        c = o[l] = Object.create(null);
        break;
      case "object":
        if (c === null) {
          r(`Ignoring ${t} as ${s.slice(0, a + 1).join(".")} is null`);
          return;
        }
        break;
      default:
        r(`Ignoring ${t} as ${s.slice(0, a + 1).join(".")} is ${JSON.stringify(c)}`);
        return;
    }
    o = c;
  }
  if (typeof o == "object" && o !== null) try {
    o[n] = i;
  } catch {
    r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(o)}`);
  } else r(`Ignoring ${t} as ${s.join(".")} is ${JSON.stringify(o)}`);
}
function rg(e, t) {
  const i = t.split(".");
  fu(e, i);
}
function fu(e, t) {
  if (!e) return;
  const i = t.shift();
  if (t.length === 0) {
    delete e[i];
    return;
  }
  if (Object.keys(e).indexOf(i) !== -1) {
    const r = e[i];
    typeof r == "object" && !Array.isArray(r) && (fu(r, t), Object.keys(r).length === 0 && delete e[i]);
  }
}
function Hs(e, t, i) {
  function r(o, a) {
    let l = o;
    for (const c of a) {
      if (typeof l != "object" || l === null) return;
      l = l[c];
    }
    return l;
  }
  const s = t.split("."),
    n = r(e, s);
  return typeof n > "u" ? i : n;
}
function sg(e) {
  return e.replace(/[\[\]]/g, "");
}
b(), b();
var Vr;
(e => {
  e.DEFAULT = {
    allowTrailingComma: !0
  };
})(Vr || (Vr = {}));
function du(e, t = !1) {
  let i = 0;
  const r = e.length;
  let s = "",
    n = 0,
    o = 16,
    a = 0;
  function l(y) {
    let E = 0,
      w = 0;
    for (; E < y;) {
      const I = e.charCodeAt(i);
      if (I >= 48 && I <= 57) w = w * 16 + I - 48;else if (I >= 65 && I <= 70) w = w * 16 + I - 65 + 10;else if (I >= 97 && I <= 102) w = w * 16 + I - 97 + 10;else break;
      i++, E++;
    }
    return E < y && (w = -1), w;
  }
  function c(y) {
    i = y, s = "", n = 0, o = 16, a = 0;
  }
  function h() {
    const y = i;
    if (e.charCodeAt(i) === 48) i++;else for (i++; i < e.length && or(e.charCodeAt(i));) i++;
    if (i < e.length && e.charCodeAt(i) === 46) if (i++, i < e.length && or(e.charCodeAt(i))) for (i++; i < e.length && or(e.charCodeAt(i));) i++;else return a = 3, e.substring(y, i);
    let E = i;
    if (i < e.length && (e.charCodeAt(i) === 69 || e.charCodeAt(i) === 101)) if (i++, (i < e.length && e.charCodeAt(i) === 43 || e.charCodeAt(i) === 45) && i++, i < e.length && or(e.charCodeAt(i))) {
      for (i++; i < e.length && or(e.charCodeAt(i));) i++;
      E = i;
    } else a = 3;
    return e.substring(y, E);
  }
  function f() {
    let y = "",
      E = i;
    for (;;) {
      if (i >= r) {
        y += e.substring(E, i), a = 2;
        break;
      }
      const w = e.charCodeAt(i);
      if (w === 34) {
        y += e.substring(E, i), i++;
        break;
      }
      if (w === 92) {
        if (y += e.substring(E, i), i++, i >= r) {
          a = 2;
          break;
        }
        switch (e.charCodeAt(i++)) {
          case 34:
            y += '"';
            break;
          case 92:
            y += "\\";
            break;
          case 47:
            y += "/";
            break;
          case 98:
            y += "\b";
            break;
          case 102:
            y += "\f";
            break;
          case 110:
            y += `
`;
            break;
          case 114:
            y += "\r";
            break;
          case 116:
            y += "	";
            break;
          case 117:
            {
              const D = l(4);
              D >= 0 ? y += String.fromCharCode(D) : a = 4;
              break;
            }
          default:
            a = 5;
        }
        E = i;
        continue;
      }
      if (w >= 0 && w <= 31) if (Xs(w)) {
        y += e.substring(E, i), a = 2;
        break;
      } else a = 6;
      i++;
    }
    return y;
  }
  function d() {
    if (s = "", a = 0, n = i, i >= r) return n = r, o = 17;
    let y = e.charCodeAt(i);
    if (So(y)) {
      do i++, s += String.fromCharCode(y), y = e.charCodeAt(i); while (So(y));
      return o = 15;
    }
    if (Xs(y)) return i++, s += String.fromCharCode(y), y === 13 && e.charCodeAt(i) === 10 && (i++, s += `
`), o = 14;
    switch (y) {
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
        return i++, s = f(), o = 10;
      case 47:
        {
          const E = i - 1;
          if (e.charCodeAt(i + 1) === 47) {
            for (i += 2; i < r && !Xs(e.charCodeAt(i));) i++;
            return s = e.substring(E, i), o = 12;
          }
          if (e.charCodeAt(i + 1) === 42) {
            i += 2;
            const w = r - 1;
            let I = !1;
            for (; i < w;) {
              if (e.charCodeAt(i) === 42 && e.charCodeAt(i + 1) === 47) {
                i += 2, I = !0;
                break;
              }
              i++;
            }
            return I || (i++, a = 1), s = e.substring(E, i), o = 13;
          }
          return s += String.fromCharCode(y), i++, o = 16;
        }
      case 45:
        if (s += String.fromCharCode(y), i++, i === r || !or(e.charCodeAt(i))) return o = 16;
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
        for (; i < r && p(y);) i++, y = e.charCodeAt(i);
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
        return s += String.fromCharCode(y), i++, o = 16;
    }
  }
  function p(y) {
    if (So(y) || Xs(y)) return !1;
    switch (y) {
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
  function v() {
    let y;
    do y = d(); while (y >= 12 && y <= 15);
    return y;
  }
  return {
    setPosition: c,
    getPosition: () => i,
    scan: t ? v : d,
    getToken: () => o,
    getTokenValue: () => s,
    getTokenOffset: () => n,
    getTokenLength: () => i - n,
    getTokenError: () => a
  };
}
function So(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function Xs(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function or(e) {
  return e >= 48 && e <= 57;
}
function Wr(e, t = [], i = Vr.DEFAULT) {
  let r = null,
    s = [];
  const n = [];
  function o(l) {
    Array.isArray(s) ? s.push(l) : r !== null && (s[r] = l);
  }
  return Qs(e, {
    onObjectBegin: () => {
      const l = {};
      o(l), n.push(s), s = l, r = null;
    },
    onObjectProperty: l => {
      r = l;
    },
    onObjectEnd: () => {
      s = n.pop();
    },
    onArrayBegin: () => {
      const l = [];
      o(l), n.push(s), s = l, r = null;
    },
    onArrayEnd: () => {
      s = n.pop();
    },
    onLiteralValue: o,
    onError: (l, c, h) => {
      t.push({
        error: l,
        offset: c,
        length: h
      });
    }
  }, i), s[0];
}
function ng(e, t = [], i = Vr.DEFAULT) {
  let r = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function s(l) {
    r.type === "property" && (r.length = l - r.offset, r = r.parent);
  }
  function n(l) {
    return r.children.push(l), l;
  }
  Qs(e, {
    onObjectBegin: l => {
      r = n({
        type: "object",
        offset: l,
        length: -1,
        parent: r,
        children: []
      });
    },
    onObjectProperty: (l, c, h) => {
      r = n({
        type: "property",
        offset: c,
        length: -1,
        parent: r,
        children: []
      }), r.children.push({
        type: "string",
        value: l,
        offset: c,
        length: h,
        parent: r
      });
    },
    onObjectEnd: (l, c) => {
      r.length = l + c - r.offset, r = r.parent, s(l + c);
    },
    onArrayBegin: (l, c) => {
      r = n({
        type: "array",
        offset: l,
        length: -1,
        parent: r,
        children: []
      });
    },
    onArrayEnd: (l, c) => {
      r.length = l + c - r.offset, r = r.parent, s(l + c);
    },
    onLiteralValue: (l, c, h) => {
      n({
        type: $r(l),
        offset: c,
        length: h,
        parent: r,
        value: l
      }), s(c + h);
    },
    onSeparator: (l, c, h) => {
      r.type === "property" && (l === ":" ? r.colonOffset = c : l === "," && s(c));
    },
    onError: (l, c, h) => {
      t.push({
        error: l,
        offset: c,
        length: h
      });
    }
  }, i);
  const a = r.children[0];
  return a && delete a.parent, a;
}
function pu(e, t) {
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
function Qs(e, t, i = Vr.DEFAULT) {
  const r = du(e, !1);
  function s(T) {
    return T ? () => T(r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  function n(T) {
    return T ? ie => T(ie, r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  const o = s(t.onObjectBegin),
    a = n(t.onObjectProperty),
    l = s(t.onObjectEnd),
    c = s(t.onArrayBegin),
    h = s(t.onArrayEnd),
    f = n(t.onLiteralValue),
    d = n(t.onSeparator),
    p = s(t.onComment),
    v = n(t.onError),
    y = i && i.disallowComments,
    E = i && i.allowTrailingComma;
  function w() {
    for (;;) {
      const T = r.scan();
      switch (r.getTokenError()) {
        case 4:
          I(14);
          break;
        case 5:
          I(15);
          break;
        case 3:
          I(13);
          break;
        case 1:
          y || I(11);
          break;
        case 2:
          I(12);
          break;
        case 6:
          I(16);
          break;
      }
      switch (T) {
        case 12:
        case 13:
          y ? I(10) : p();
          break;
        case 16:
          I(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return T;
      }
    }
  }
  function I(T, ie = [], Me = []) {
    if (v(T), ie.length + Me.length > 0) {
      let B = r.getToken();
      for (; B !== 17;) {
        if (ie.indexOf(B) !== -1) {
          w();
          break;
        } else if (Me.indexOf(B) !== -1) break;
        B = w();
      }
    }
  }
  function D(T) {
    const ie = r.getTokenValue();
    return T ? f(ie) : a(ie), w(), !0;
  }
  function W() {
    switch (r.getToken()) {
      case 11:
        {
          let T = 0;
          try {
            T = JSON.parse(r.getTokenValue()), typeof T != "number" && (I(2), T = 0);
          } catch {
            I(2);
          }
          f(T);
          break;
        }
      case 7:
        f(null);
        break;
      case 8:
        f(!0);
        break;
      case 9:
        f(!1);
        break;
      default:
        return !1;
    }
    return w(), !0;
  }
  function R() {
    return r.getToken() !== 10 ? (I(3, [], [2, 5]), !1) : (D(!1), r.getToken() === 6 ? (d(":"), w(), Z() || I(4, [], [2, 5])) : I(5, [], [2, 5]), !0);
  }
  function C() {
    o(), w();
    let T = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (T || I(4, [], []), d(","), w(), r.getToken() === 2 && E) break;
      } else T && I(6, [], []);
      R() || I(4, [], [2, 5]), T = !0;
    }
    return l(), r.getToken() !== 2 ? I(7, [2], []) : w(), !0;
  }
  function F() {
    c(), w();
    let T = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (T || I(4, [], []), d(","), w(), r.getToken() === 4 && E) break;
      } else T && I(6, [], []);
      Z() || I(4, [], [4, 5]), T = !0;
    }
    return h(), r.getToken() !== 4 ? I(8, [4], []) : w(), !0;
  }
  function Z() {
    switch (r.getToken()) {
      case 3:
        return F();
      case 1:
        return C();
      case 10:
        return D(!0);
      default:
        return W();
    }
  }
  return w(), r.getToken() === 17 ? i.allowEmptyContent ? !0 : (I(4, [], []), !1) : Z() ? (r.getToken() !== 17 && I(9, [], []), !0) : (I(4, [], []), !1);
}
function $r(e) {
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
b(), b();
function og(e, t, i) {
  let r, s, n, o, a;
  if (t) {
    for (o = t.offset, a = o + t.length, n = o; n > 0 && !Js(e, n - 1);) n--;
    let D = a;
    for (; D < e.length && !Js(e, D);) D++;
    s = e.substring(n, D), r = ag(s, i);
  } else s = e, r = 0, n = 0, o = 0, a = e.length;
  const l = lg(i, e);
  let c = !1,
    h = 0,
    f;
  i.insertSpaces ? f = bo(" ", i.tabSize || 4) : f = "	";
  const d = du(s, !1);
  let p = !1;
  function v() {
    return l + bo(f, r + h);
  }
  function y() {
    let D = d.scan();
    for (c = !1; D === 15 || D === 14;) c = c || D === 14, D = d.scan();
    return p = D === 16 || d.getTokenError() !== 0, D;
  }
  const E = [];
  function w(D, W, R) {
    !p && W < a && R > o && e.substring(W, R) !== D && E.push({
      offset: W,
      length: R - W,
      content: D
    });
  }
  let I = y();
  if (I !== 17) {
    const D = d.getTokenOffset() + n,
      W = bo(f, r);
    w(W, n, D);
  }
  for (; I !== 17;) {
    let D = d.getTokenOffset() + d.getTokenLength() + n,
      W = y(),
      R = "";
    for (; !c && (W === 12 || W === 13);) {
      const F = d.getTokenOffset() + n;
      w(" ", D, F), D = d.getTokenOffset() + d.getTokenLength() + n, R = W === 12 ? v() : "", W = y();
    }
    if (W === 2) I !== 1 && (h--, R = v());else if (W === 4) I !== 3 && (h--, R = v());else {
      switch (I) {
        case 3:
        case 1:
          h++, R = v();
          break;
        case 5:
        case 12:
          R = v();
          break;
        case 13:
          c ? R = v() : R = " ";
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
      c && (W === 12 || W === 13) && (R = v());
    }
    const C = d.getTokenOffset() + n;
    w(R, D, C), I = W;
  }
  return E;
}
function bo(e, t) {
  let i = "";
  for (let r = 0; r < t; r++) i += e;
  return i;
}
function ag(e, t) {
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
function lg(e, t) {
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
function Js(e, t) {
  return `\r
`.indexOf(e.charAt(t)) !== -1;
}
function cg(e, t, i, r, s) {
  const n = t.slice(),
    a = ng(e, []);
  let l, c;
  for (; n.length > 0 && (c = n.pop(), l = pu(a, n), l === void 0 && i !== void 0);) typeof c == "string" ? i = {
    [c]: i
  } : i = [i];
  if (l) {
    if (l.type === "object" && typeof c == "string" && Array.isArray(l.children)) {
      const h = pu(l, [c]);
      if (h !== void 0) {
        if (i === void 0) {
          if (!h.parent) throw new Error("Malformed AST");
          const f = l.children.indexOf(h.parent);
          let d,
            p = h.parent.offset + h.parent.length;
          if (f > 0) {
            const v = l.children[f - 1];
            d = v.offset + v.length;
          } else d = l.offset + 1, l.children.length > 1 && (p = l.children[1].offset);
          return ar(e, {
            offset: d,
            length: p - d,
            content: ""
          }, r);
        } else return ar(e, {
          offset: h.offset,
          length: h.length,
          content: JSON.stringify(i)
        }, r);
      } else {
        if (i === void 0) return [];
        const f = `${JSON.stringify(c)}: ${JSON.stringify(i)}`,
          d = s ? s(l.children.map(v => v.children[0].value)) : l.children.length;
        let p;
        if (d > 0) {
          const v = l.children[d - 1];
          p = {
            offset: v.offset + v.length,
            length: 0,
            content: "," + f
          };
        } else l.children.length === 0 ? p = {
          offset: l.offset + 1,
          length: 0,
          content: f
        } : p = {
          offset: l.offset + 1,
          length: 0,
          content: f + ","
        };
        return ar(e, p, r);
      }
    } else if (l.type === "array" && typeof c == "number" && Array.isArray(l.children)) {
      if (i !== void 0) {
        const h = `${JSON.stringify(i)}`;
        let f;
        if (l.children.length === 0 || c === 0) f = {
          offset: l.offset + 1,
          length: 0,
          content: l.children.length === 0 ? h : h + ","
        };else {
          const d = c === -1 || c > l.children.length ? l.children.length : c,
            p = l.children[d - 1];
          f = {
            offset: p.offset + p.length,
            length: 0,
            content: "," + h
          };
        }
        return ar(e, f, r);
      } else {
        const h = c,
          f = l.children[h];
        let d;
        if (l.children.length === 1) d = {
          offset: l.offset + 1,
          length: l.length - 2,
          content: ""
        };else if (l.children.length - 1 === h) {
          const p = l.children[h - 1],
            v = p.offset + p.length,
            y = l.offset + l.length;
          d = {
            offset: v,
            length: y - 2 - v,
            content: ""
          };
        } else d = {
          offset: f.offset,
          length: l.children[h + 1].offset - f.offset,
          content: ""
        };
        return ar(e, d, r);
      }
    } else throw new Error(`Can not add ${typeof c != "number" ? "index" : "property"} to parent of type ${l.type}`);
  } else return i === void 0 ? [] : ar(e, {
    offset: a ? a.offset : 0,
    length: a ? a.length : 0,
    content: JSON.stringify(i)
  }, r);
}
function ar(e, t, i) {
  let r = xo(e, t),
    s = t.offset,
    n = t.offset + t.content.length;
  if (t.length === 0 || t.content.length === 0) {
    for (; s > 0 && !Js(r, s - 1);) s--;
    for (; n < r.length && !Js(r, n);) n++;
  }
  const o = og(r, {
    offset: s,
    length: n - s
  }, i);
  for (let l = o.length - 1; l >= 0; l--) {
    const c = o[l];
    r = xo(r, c), s = Math.min(s, c.offset), n = Math.max(n, c.offset + c.length), n += c.content.length - c.length;
  }
  const a = e.length - (r.length - n) - s;
  return [{
    offset: s,
    length: a,
    content: r.substring(s, n)
  }];
}
function xo(e, t) {
  return e.substring(0, t.offset) + t.content + e.substring(t.offset + t.length);
}
function ug(e, t) {
  const i = t.slice(0).sort((s, n) => {
    const o = s.offset - n.offset;
    return o === 0 ? s.length - n.length : o;
  });
  let r = e.length;
  for (let s = i.length - 1; s >= 0; s--) {
    const n = i[s];
    if (n.offset + n.length <= r) e = xo(e, n);else throw new Error("Overlapping edit");
    r = n.offset;
  }
  return e;
}
b();
function Yt(e) {
  if (!e || typeof e != "object" || e instanceof RegExp) return e;
  const t = Array.isArray(e) ? [] : {};
  return Object.entries(e).forEach(([i, r]) => {
    t[i] = r && typeof r == "object" ? Yt(r) : r;
  }), t;
}
function hg(e) {
  if (!e || typeof e != "object") return e;
  const t = [e];
  for (; t.length > 0;) {
    const i = t.shift();
    Object.freeze(i);
    for (const r in i) if (gu.call(i, r)) {
      const s = i[r];
      typeof s == "object" && !Object.isFrozen(s) && !jd(s) && t.push(s);
    }
  }
  return e;
}
var gu = Object.prototype.hasOwnProperty;
function fg(e, t) {
  return Io(e, t, new Set());
}
function Io(e, t, i) {
  if (Ze(e)) return e;
  const r = t(e);
  if (typeof r < "u") return r;
  if (Array.isArray(e)) {
    const s = [];
    for (const n of e) s.push(Io(n, t, i));
    return s;
  }
  if (Ne(e)) {
    if (i.has(e)) throw new Error("Cannot clone recursive data-structure");
    i.add(e);
    const s = {};
    for (const n in e) gu.call(e, n) && (s[n] = Io(e[n], t, i));
    return i.delete(e), s;
  }
  return e;
}
function Br(e, t, i = !0) {
  return Ne(e) ? (Ne(t) && Object.keys(t).forEach(r => {
    r in e ? i && (Ne(e[r]) && Ne(t[r]) ? Br(e[r], t[r], i) : e[r] = t[r]) : e[r] = t[r];
  }), e) : t;
}
function Nt(e, t) {
  if (e === t) return !0;
  if (e == null || t === null || t === void 0 || typeof e != typeof t || typeof e != "object" || Array.isArray(e) !== Array.isArray(t)) return !1;
  let i, r;
  if (Array.isArray(e)) {
    if (e.length !== t.length) return !1;
    for (i = 0; i < e.length; i++) if (!Nt(e[i], t[i])) return !1;
  } else {
    const s = [];
    for (r in e) s.push(r);
    s.sort();
    const n = [];
    for (r in t) n.push(r);
    if (n.sort(), !Nt(s, n)) return !1;
    for (i = 0; i < s.length; i++) if (!Nt(e[s[i]], t[s[i]])) return !1;
  }
  return !0;
}
b(), b(), b(), b();
function dg(e) {
  let t = !1;
  const i = new Map(),
    r = new Map();
  if (pg(e, h => {
    if (e === h) return !0;
    const f = JSON.stringify(h);
    if (f.length < 30) return !0;
    const d = i.get(f);
    if (!d) {
      const p = {
        schemas: [h]
      };
      return i.set(f, p), r.set(h, p), !0;
    }
    return d.schemas.push(h), r.set(h, d), t = !0, !1;
  }), i.clear(), !t) return JSON.stringify(e);
  let n = "$defs";
  for (; e.hasOwnProperty(n);) n += "_";
  const o = [];
  function a(h) {
    return JSON.stringify(h, (f, d) => {
      if (d !== h) {
        const p = r.get(d);
        if (p && p.schemas.length > 1) return p.id || (p.id = `_${o.length}`, o.push(p.schemas[0])), {
          $ref: `#/${n}/${p.id}`
        };
      }
      return d;
    });
  }
  const l = a(e),
    c = [];
  for (let h = 0; h < o.length; h++) c.push(`"_${h}":${a(o[h])}`);
  return c.length ? `${l.substring(0, l.length - 1)},"${n}":{${c.join(",")}}}` : l;
}
function lr(e) {
  return typeof e == "object" && e !== null;
}
function pg(e, t) {
  if (!e || typeof e != "object") return;
  const i = (...l) => {
      for (const c of l) lr(c) && o.push(c);
    },
    r = (...l) => {
      for (const c of l) if (lr(c)) for (const h in c) {
        const f = c[h];
        lr(f) && o.push(f);
      }
    },
    s = (...l) => {
      for (const c of l) if (Array.isArray(c)) for (const h of c) lr(h) && o.push(h);
    },
    n = l => {
      if (Array.isArray(l)) for (const c of l) lr(c) && o.push(c);else lr(l) && o.push(l);
    },
    o = [e];
  let a = o.pop();
  for (; a;) t(a) && (i(a.additionalItems, a.additionalProperties, a.not, a.contains, a.propertyNames, a.if, a.then, a.else, a.unevaluatedItems, a.unevaluatedProperties), r(a.definitions, a.$defs, a.properties, a.patternProperties, a.dependencies, a.dependentSchemas), s(a.anyOf, a.allOf, a.oneOf, a.prefixItems), n(a.items)), a = o.pop();
}
b();
var gg = class {
    constructor() {
      this.data = new Map();
    }
    add(e, t) {
      jn(Te(e)), jn(Ne(t)), jn(!this.data.has(e), "There is already an extension with this id"), this.data.set(e, t);
    }
    knows(e) {
      return this.data.has(e);
    }
    as(e) {
      return this.data.get(e) || null;
    }
    dispose() {
      this.data.forEach(e => {
        Jd(e.dispose) && e.dispose();
      }), this.data.clear();
    }
  },
  Ft = new gg(),
  mu = {
    JSONContribution: "base.contributions.json"
  };
function vu(e) {
  return e.length > 0 && e.charAt(e.length - 1) === "#" ? e.substring(0, e.length - 1) : e;
}
var mg = class extends Q {
    constructor() {
      super(...arguments), this.schemasById = {}, this.schemaAssociations = {}, this._onDidChangeSchema = this._register(new M()), this.onDidChangeSchema = this._onDidChangeSchema.event, this._onDidChangeSchemaAssociations = this._register(new M()), this.onDidChangeSchemaAssociations = this._onDidChangeSchemaAssociations.event;
    }
    registerSchema(e, t, i) {
      const r = vu(e);
      this.schemasById[r] = t, this._onDidChangeSchema.fire(e), i && i.add(Ee(() => {
        delete this.schemasById[r], this._onDidChangeSchema.fire(e);
      }));
    }
    registerSchemaAssociation(e, t) {
      const i = vu(e);
      return this.schemaAssociations[i] || (this.schemaAssociations[i] = []), this.schemaAssociations[i].includes(t) || (this.schemaAssociations[i].push(t), this._onDidChangeSchemaAssociations.fire()), Ee(() => {
        const r = this.schemaAssociations[i];
        if (r) {
          const s = r.indexOf(t);
          s !== -1 && (r.splice(s, 1), r.length === 0 && delete this.schemaAssociations[i], this._onDidChangeSchemaAssociations.fire());
        }
      });
    }
    notifySchemaChanged(e) {
      this._onDidChangeSchema.fire(e);
    }
    getSchemaContributions() {
      return {
        schemas: this.schemasById
      };
    }
    getSchemaContent(e) {
      const t = this.schemasById[e];
      return t ? dg(t) : void 0;
    }
    hasSchemaContent(e) {
      return !!this.schemasById[e];
    }
    getSchemaAssociations() {
      return this.schemaAssociations;
    }
  },
  vg = new mg();
Ft.add(mu.JSONContribution, vg);