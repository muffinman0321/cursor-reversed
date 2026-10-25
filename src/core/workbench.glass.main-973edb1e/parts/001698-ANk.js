function ANk(t, e) {
  const n = [],
    i = new Object();
  let r;
  const s = {
    value: {},
    offset: 0,
    length: 0,
    type: "object",
    parent: void 0
  };
  let o = !1;
  function a(l, c, u, d) {
    s.value = l, s.offset = c, s.length = u, s.type = d, s.colonOffset = void 0, r = s;
  }
  try {
    oVt(t, {
      onObjectBegin: (l, c) => {
        if (e <= l) throw i;
        r = void 0, o = e > l, n.push("");
      },
      onObjectProperty: (l, c, u) => {
        if (e < c || (a(l, c, u, "property"), n[n.length - 1] = l, e <= c + u)) throw i;
      },
      onObjectEnd: (l, c) => {
        if (e <= l) throw i;
        r = void 0, n.pop();
      },
      onArrayBegin: (l, c) => {
        if (e <= l) throw i;
        r = void 0, n.push(0);
      },
      onArrayEnd: (l, c) => {
        if (e <= l) throw i;
        r = void 0, n.pop();
      },
      onLiteralValue: (l, c, u) => {
        if (e < c || (a(l, c, u, o4e(l)), e <= c + u)) throw i;
      },
      onSeparator: (l, c, u) => {
        if (e <= c) throw i;
        if (l === ":" && r && r.type === "property") r.colonOffset = c, o = !1, r = void 0;else if (l === ",") {
          const d = n[n.length - 1];
          typeof d == "number" ? n[n.length - 1] = d + 1 : (o = !0, n[n.length - 1] = ""), r = void 0;
        }
      }
    });
  } catch (l) {
    if (l !== i) throw l;
  }
  return {
    path: n,
    previousNode: r,
    isAtPropertyKey: o,
    matches: l => {
      let c = 0;
      for (let u = 0; c < l.length && u < n.length; u++) if (l[c] === n[u] || l[c] === "*") c++;else if (l[c] !== "**") return !1;
      return c === l.length;
    }
  };
}
function VT(t, e = [], n = BEi.DEFAULT) {
  let i = null,
    r = [];
  const s = [];
  function o(l) {
    Array.isArray(r) ? r.push(l) : i !== null && (r[i] = l);
  }
  return oVt(t, {
    onObjectBegin: () => {
      const l = {};
      o(l), s.push(r), r = l, i = null;
    },
    onObjectProperty: l => {
      i = l;
    },
    onObjectEnd: () => {
      r = s.pop();
    },
    onArrayBegin: () => {
      const l = [];
      o(l), s.push(r), r = l, i = null;
    },
    onArrayEnd: () => {
      r = s.pop();
    },
    onLiteralValue: o,
    onError: (l, c, u) => {
      e.push({
        error: l,
        offset: c,
        length: u
      });
    }
  }, n), r[0];
}
function Ail(t, e = [], n = BEi.DEFAULT) {
  let i = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function r(l) {
    i.type === "property" && (i.length = l - i.offset, i = i.parent);
  }
  function s(l) {
    return i.children.push(l), l;
  }
  oVt(t, {
    onObjectBegin: l => {
      i = s({
        type: "object",
        offset: l,
        length: -1,
        parent: i,
        children: []
      });
    },
    onObjectProperty: (l, c, u) => {
      i = s({
        type: "property",
        offset: c,
        length: -1,
        parent: i,
        children: []
      }), i.children.push({
        type: "string",
        value: l,
        offset: c,
        length: u,
        parent: i
      });
    },
    onObjectEnd: (l, c) => {
      i.length = l + c - i.offset, i = i.parent, r(l + c);
    },
    onArrayBegin: (l, c) => {
      i = s({
        type: "array",
        offset: l,
        length: -1,
        parent: i,
        children: []
      });
    },
    onArrayEnd: (l, c) => {
      i.length = l + c - i.offset, i = i.parent, r(l + c);
    },
    onLiteralValue: (l, c, u) => {
      s({
        type: o4e(l),
        offset: c,
        length: u,
        parent: i,
        value: l
      }), r(c + u);
    },
    onSeparator: (l, c, u) => {
      i.type === "property" && (l === ":" ? i.colonOffset = c : l === "," && r(c));
    },
    onError: (l, c, u) => {
      e.push({
        error: l,
        offset: c,
        length: u
      });
    }
  }, n);
  const a = i.children[0];
  return a && delete a.parent, a;
}
function iof(t, e) {
  if (!t) return;
  let n = t;
  for (const i of e) if (typeof i == "string") {
    if (n.type !== "object" || !Array.isArray(n.children)) return;
    let r = !1;
    for (const s of n.children) if (Array.isArray(s.children) && s.children[0].value === i) {
      n = s.children[1], r = !0;
      break;
    }
    if (!r) return;
  } else {
    const r = i;
    if (n.type !== "array" || r < 0 || !Array.isArray(n.children) || r >= n.children.length) return;
    n = n.children[r];
  }
  return n;
}
function rof(t) {
  if (!t.parent || !t.parent.children) return [];
  const e = rof(t.parent);
  if (t.parent.type === "property") {
    const n = t.parent.children[0].value;
    e.push(n);
  } else if (t.parent.type === "array") {
    const n = t.parent.children.indexOf(t);
    n !== -1 && e.push(n);
  }
  return e;
}
function RNk(t, e, n = !1) {
  return e >= t.offset && e < t.offset + t.length || n && e === t.offset + t.length;
}
function sof(t, e, n = !1) {
  if (RNk(t, e, n)) {
    const i = t.children;
    if (Array.isArray(i)) for (let r = 0; r < i.length && i[r].offset <= e; r++) {
      const s = sof(i[r], e, n);
      if (s) return s;
    }
    return t;
  }
}
function oVt(t, e, n = BEi.DEFAULT) {
  const i = Iil(t, !1);
  function r(P) {
    return P ? () => P(i.getTokenOffset(), i.getTokenLength()) : () => !0;
  }
  function s(P) {
    return P ? M => P(M, i.getTokenOffset(), i.getTokenLength()) : () => !0;
  }
  const o = r(e.onObjectBegin),
    a = s(e.onObjectProperty),
    l = r(e.onObjectEnd),
    c = r(e.onArrayBegin),
    u = r(e.onArrayEnd),
    d = s(e.onLiteralValue),
    h = s(e.onSeparator),
    p = r(e.onComment),
    f = s(e.onError),
    g = n && n.disallowComments,
    _ = n && n.allowTrailingComma;
  function b() {
    for (;;) {
      const P = i.scan();
      switch (i.getTokenError()) {
        case 4:
          y(14);
          break;
        case 5:
          y(15);
          break;
        case 3:
          y(13);
          break;
        case 1:
          g || y(11);
          break;
        case 2:
          y(12);
          break;
        case 6:
          y(16);
          break;
      }
      switch (P) {
        case 12:
        case 13:
          g ? y(10) : p();
          break;
        case 16:
          y(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return P;
      }
    }
  }
  function y(P, M = [], N = []) {
    if (f(P), M.length + N.length > 0) {
      let O = i.getToken();
      for (; O !== 17;) {
        if (M.indexOf(O) !== -1) {
          b();
          break;
        } else if (N.indexOf(O) !== -1) break;
        O = b();
      }
    }
  }
  function S(P) {
    const M = i.getTokenValue();
    return P ? d(M) : a(M), b(), !0;
  }
  function k() {
    switch (i.getToken()) {
      case 11:
        {
          let P = 0;
          try {
            P = JSON.parse(i.getTokenValue()), typeof P != "number" && (y(2), P = 0);
          } catch {
            y(2);
          }
          d(P);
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
    return b(), !0;
  }
  function w() {
    return i.getToken() !== 10 ? (y(3, [], [2, 5]), !1) : (S(!1), i.getToken() === 6 ? (h(":"), b(), A() || y(4, [], [2, 5])) : y(5, [], [2, 5]), !0);
  }
  function T() {
    o(), b();
    let P = !1;
    for (; i.getToken() !== 2 && i.getToken() !== 17;) {
      if (i.getToken() === 5) {
        if (P || y(4, [], []), h(","), b(), i.getToken() === 2 && _) break;
      } else P && y(6, [], []);
      w() || y(4, [], [2, 5]), P = !0;
    }
    return l(), i.getToken() !== 2 ? y(7, [2], []) : b(), !0;
  }
  function I() {
    c(), b();
    let P = !1;
    for (; i.getToken() !== 4 && i.getToken() !== 17;) {
      if (i.getToken() === 5) {
        if (P || y(4, [], []), h(","), b(), i.getToken() === 4 && _) break;
      } else P && y(6, [], []);
      A() || y(4, [], [4, 5]), P = !0;
    }
    return u(), i.getToken() !== 4 ? y(8, [4], []) : b(), !0;
  }
  function A() {
    switch (i.getToken()) {
      case 3:
        return I();
      case 1:
        return T();
      case 10:
        return S(!0);
      default:
        return k();
    }
  }
  return b(), i.getToken() === 17 ? n.allowEmptyContent ? !0 : (y(4, [], []), !1) : A() ? (i.getToken() !== 17 && y(9, [], []), !0) : (y(4, [], []), !1);
}
function o4e(t) {
  switch (typeof t) {
    case "boolean":
      return "boolean";
    case "number":
      return "number";
    case "string":
      return "string";
    case "object":
      {
        if (t) {
          if (Array.isArray(t)) return "array";
        } else return "null";
        return "object";
      }
    default:
      return "null";
  }
}
var IPe,
  BEi,
  PM = L({
    "json.js"() {
      "use strict";

      E(), IPe = (t => (t[t.OpenBraceToken = 1] = "OpenBraceToken", t[t.CloseBraceToken = 2] = "CloseBraceToken", t[t.OpenBracketToken = 3] = "OpenBracketToken", t[t.CloseBracketToken = 4] = "CloseBracketToken", t[t.CommaToken = 5] = "CommaToken", t[t.ColonToken = 6] = "ColonToken", t[t.NullKeyword = 7] = "NullKeyword", t[t.TrueKeyword = 8] = "TrueKeyword", t[t.FalseKeyword = 9] = "FalseKeyword", t[t.StringLiteral = 10] = "StringLiteral", t[t.NumericLiteral = 11] = "NumericLiteral", t[t.LineCommentTrivia = 12] = "LineCommentTrivia", t[t.BlockCommentTrivia = 13] = "BlockCommentTrivia", t[t.LineBreakTrivia = 14] = "LineBreakTrivia", t[t.Trivia = 15] = "Trivia", t[t.Unknown = 16] = "Unknown", t[t.EOF = 17] = "EOF", t))(IPe || {}), (t => {
        t.DEFAULT = {
          allowTrailingComma: !0
        };
      })(BEi || (BEi = {}));
    }
  });
function PNk(t, e, n) {
  let i, r, s, o, a;
  if (e) {
    for (o = e.offset, a = o + e.length, s = o; s > 0 && !Zrs(t, s - 1);) s--;
    let S = a;
    for (; S < t.length && !Zrs(t, S);) S++;
    r = t.substring(s, S), i = MNk(r, n);
  } else r = t, i = 0, s = 0, o = 0, a = t.length;
  const l = oof(n, t);
  let c = !1,
    u = 0,
    d;
  n.insertSpaces ? d = Ril(" ", n.tabSize || 4) : d = "	";
  const h = Iil(r, !1);
  let p = !1;
  function f() {
    return l + Ril(d, i + u);
  }
  function g() {
    let S = h.scan();
    for (c = !1; S === 15 || S === 14;) c = c || S === 14, S = h.scan();
    return p = S === 16 || h.getTokenError() !== 0, S;
  }
  const _ = [];
  function b(S, k, w) {
    !p && k < a && w > o && t.substring(k, w) !== S && _.push({
      offset: k,
      length: w - k,
      content: S
    });
  }
  let y = g();
  if (y !== 17) {
    const S = h.getTokenOffset() + s,
      k = Ril(d, i);
    b(k, s, S);
  }
  for (; y !== 17;) {
    let S = h.getTokenOffset() + h.getTokenLength() + s,
      k = g(),
      w = "";
    for (; !c && (k === 12 || k === 13);) {
      const I = h.getTokenOffset() + s;
      b(" ", S, I), S = h.getTokenOffset() + h.getTokenLength() + s, w = k === 12 ? f() : "", k = g();
    }
    if (k === 2) y !== 1 && (u--, w = f());else if (k === 4) y !== 3 && (u--, w = f());else {
      switch (y) {
        case 3:
        case 1:
          u++, w = f();
          break;
        case 5:
        case 12:
          w = f();
          break;
        case 13:
          c ? w = f() : w = " ";
          break;
        case 6:
          w = " ";
          break;
        case 10:
          if (k === 6) {
            w = "";
            break;
          }
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          k === 12 || k === 13 ? w = " " : k !== 5 && k !== 17 && (p = !0);
          break;
        case 16:
          p = !0;
          break;
      }
      c && (k === 12 || k === 13) && (w = f());
    }
    const T = h.getTokenOffset() + s;
    b(w, S, T), y = k;
  }
  return _;
}
function Qrs(t, e) {
  const n = JSON.stringify(t, void 0, e.insertSpaces ? e.tabSize || 4 : "	");
  return e.eol !== void 0 ? n.replace(/\r\n|\r|\n/g, e.eol) : n;
}
function Ril(t, e) {
  let n = "";
  for (let i = 0; i < e; i++) n += t;
  return n;
}
function MNk(t, e) {
  let n = 0,
    i = 0;
  const r = e.tabSize || 4;
  for (; n < t.length;) {
    const s = t.charAt(n);
    if (s === " ") i++;else if (s === "	") i += r;else break;
    n++;
  }
  return Math.floor(i / r);
}
function oof(t, e) {
  for (let n = 0; n < e.length; n++) {
    const i = e.charAt(n);
    if (i === "\r") return n + 1 < e.length && e.charAt(n + 1) === `
` ? `\r
` : "\r";
    if (i === `
`) return `
`;
  }
  return t && t.eol || `
`;
}
function Zrs(t, e) {
  return `\r
`.indexOf(t.charAt(e)) !== -1;
}
var Jxn = L({
  "jsonFormatter.js"() {
    "use strict";

    E(), PM();
  }
});
function DNk(t, e, n) {
  return Ape(t, e, void 0, n);
}
function Ape(t, e, n, i, r) {
  const s = e.slice(),
    a = Ail(t, []);
  let l, c;
  for (; s.length > 0 && (c = s.pop(), l = iof(a, s), l === void 0 && n !== void 0);) typeof c == "string" ? n = {
    [c]: n
  } : n = [n];
  if (l) {
    if (l.type === "object" && typeof c == "string" && Array.isArray(l.children)) {
      const u = iof(l, [c]);
      if (u !== void 0) {
        if (n === void 0) {
          if (!u.parent) throw new Error("Malformed AST");
          const d = l.children.indexOf(u.parent);
          let h,
            p = u.parent.offset + u.parent.length;
          if (d > 0) {
            const f = l.children[d - 1];
            h = f.offset + f.length;
          } else h = l.offset + 1, l.children.length > 1 && (p = l.children[1].offset);
          return aVt(t, {
            offset: h,
            length: p - h,
            content: ""
          }, i);
        } else return aVt(t, {
          offset: u.offset,
          length: u.length,
          content: JSON.stringify(n)
        }, i);
      } else {
        if (n === void 0) return [];
        const d = `${JSON.stringify(c)}: ${JSON.stringify(n)}`,
          h = r ? r(l.children.map(f => f.children[0].value)) : l.children.length;
        let p;
        if (h > 0) {
          const f = l.children[h - 1];
          p = {
            offset: f.offset + f.length,
            length: 0,
            content: "," + d
          };
        } else l.children.length === 0 ? p = {
          offset: l.offset + 1,
          length: 0,
          content: d
        } : p = {
          offset: l.offset + 1,
          length: 0,
          content: d + ","
        };
        return aVt(t, p, i);
      }
    } else if (l.type === "array" && typeof c == "number" && Array.isArray(l.children)) {
      if (n !== void 0) {
        const u = `${JSON.stringify(n)}`;
        let d;
        if (l.children.length === 0 || c === 0) d = {
          offset: l.offset + 1,
          length: 0,
          content: l.children.length === 0 ? u : u + ","
        };else {
          const h = c === -1 || c > l.children.length ? l.children.length : c,
            p = l.children[h - 1];
          d = {
            offset: p.offset + p.length,
            length: 0,
            content: "," + u
          };
        }
        return aVt(t, d, i);
      } else {
        const u = c,
          d = l.children[u];
        let h;
        if (l.children.length === 1) h = {
          offset: l.offset + 1,
          length: l.length - 2,
          content: ""
        };else if (l.children.length - 1 === u) {
          const p = l.children[u - 1],
            f = p.offset + p.length,
            g = l.offset + l.length;
          h = {
            offset: f,
            length: g - 2 - f,
            content: ""
          };
        } else h = {
          offset: d.offset,
          length: l.children[u + 1].offset - d.offset,
          content: ""
        };
        return aVt(t, h, i);
      }
    } else throw new Error(`Can not add ${typeof c != "number" ? "index" : "property"} to parent of type ${l.type}`);
  } else return n === void 0 ? [] : aVt(t, {
    offset: a ? a.offset : 0,
    length: a ? a.length : 0,
    content: JSON.stringify(n)
  }, i);
}
function aVt(t, e, n) {
  let i = Pil(t, e),
    r = e.offset,
    s = e.offset + e.content.length;
  if (e.length === 0 || e.content.length === 0) {
    for (; r > 0 && !Zrs(i, r - 1);) r--;
    for (; s < i.length && !Zrs(i, s);) s++;
  }
  const o = PNk(i, {
    offset: r,
    length: s - r
  }, n);
  for (let l = o.length - 1; l >= 0; l--) {
    const c = o[l];
    i = Pil(i, c), r = Math.min(r, c.offset), s = Math.max(s, c.offset + c.length), s += c.content.length - c.length;
  }
  const a = t.length - (i.length - s) - r;
  return [{
    offset: r,
    length: a,
    content: i.substring(r, s)
  }];
}
function Pil(t, e) {
  return t.substring(0, e.offset) + e.content + t.substring(e.offset + e.length);
}
function UEi(t, e) {
  const n = e.slice(0).sort((r, s) => {
    const o = r.offset - s.offset;
    return o === 0 ? r.length - s.length : o;
  });
  let i = t.length;
  for (let r = n.length - 1; r >= 0; r--) {
    const s = n[r];
    if (s.offset + s.length <= i) t = Pil(t, s);else throw new Error("Overlapping edit");
    i = s.offset;
  }
  return t;
}
var HTt = L({
  "jsonEdit.js"() {
    "use strict";

    E(), PM(), Jxn();
  }
});
function jEi(t) {
  return t.hasOwnProperty("workspace");
}
function zqe(t) {
  return t.hasOwnProperty("folderUri");
}
function Jrs(t) {
  return ess(t) || aof(t);
}
function ess(t) {
  const e = t;
  return typeof e?.path == "string" && (!e.name || typeof e.name == "string");
}
function aof(t) {
  const e = t;
  return typeof e?.uri == "string" && (!e.name || typeof e.name == "string");
}
function Mil(t, e, n, i, r) {
  if (t.scheme !== i.scheme) return {
    name: n,
    uri: t.toString(!0)
  };
  let s = e ? void 0 : r.relativePath(i, t);
  if (s !== void 0) s.length === 0 ? s = "." : La && (s = lof(s));else if (t.scheme === Mt.file) s = t.fsPath, La && (s = lof(s));else if (r.isEqualAuthority(t.authority, i.authority)) s = t.path;else return {
    name: n,
    uri: t.toString(!0)
  };
  return {
    name: n,
    path: s
  };
}
function lof(t) {
  return t = AFe(t), e9t(t) || (t = ebt(t)), t;
}
function $Ei(t, e, n) {
  const i = [],
    r = new Set(),
    s = n.dirname(e);
  for (const o of t) {
    let a;
    if (ess(o)) o.path && (a = n.resolvePath(s, o.path));else if (aof(o)) try {
      a = st.parse(o.uri), a.path[0] !== Cd.sep && (a = a.with({
        path: Cd.sep + a.path
      }));
    } catch (l) {
      console.warn(l);
    }
    if (a) {
      const l = n.getComparisonKey(a);
      if (!r.has(l)) {
        r.add(l);
        const c = o.name || n.basenameOrAuthority(a);
        i.push(new x1r({
          uri: a,
          name: c,
          index: i.length
        }, o));
      }
    }
  }
  return i;
}
function Dil(t, e, n, i, r) {
  const s = NNk(e, t),
    o = r.dirname(e),
    a = r.dirname(i),
    l = [];
  for (const h of s.folders) {
    const p = ess(h) ? r.resolvePath(o, h.path) : st.parse(h.uri);
    let f;
    n ? f = !1 : f = !ess(h) || Aj(h.path), l.push(Mil(p, f, h.name, a, r));
  }
  const c = {
      insertSpaces: !1,
      tabSize: 4,
      eol: n_ || vr ? `
` : `\r
`
    },
    u = Ape(t, ["folders"], l, c);
  let d = UEi(t, u);
  return obt(s.remoteAuthority, AEn(i)) && (d = UEi(d, DNk(d, ["remoteAuthority"], c))), d;
}
function NNk(t, e) {
  const n = VT(e);
  if (n && Array.isArray(n.folders)) n.folders = n.folders.filter(i => Jrs(i));else throw new Error(`${t} looks like an invalid workspace file.`);
  return n;
}
function LNk(t) {
  return t.workspace && typeof t.workspace == "object" && typeof t.workspace.id == "string" && typeof t.workspace.configPath == "string";
}
function ONk(t) {
  return typeof t.folderUri == "string";
}
function FNk(t) {
  return typeof t.fileUri == "string";
}
function BNk(t, e) {
  const n = {
    workspaces: [],
    files: []
  };
  if (t) {
    const i = function (s, o) {
        for (let a = 0; a < s.length; a++) try {
          o(s[a], a);
        } catch (l) {
          e.warn(`Error restoring recent entry ${JSON.stringify(s[a])}: ${l.toString()}. Skip entry.`);
        }
      },
      r = t;
    Array.isArray(r.entries) && i(r.entries, s => {
      const o = s.label,
        a = s.remoteAuthority;
      LNk(s) ? n.workspaces.push({
        label: o,
        remoteAuthority: a,
        workspace: {
          id: s.workspace.id,
          configPath: st.parse(s.workspace.configPath)
        }
      }) : ONk(s) ? n.workspaces.push({
        label: o,
        remoteAuthority: a,
        folderUri: st.parse(s.folderUri)
      }) : FNk(s) && n.files.push({
        label: o,
        remoteAuthority: a,
        fileUri: st.parse(s.fileUri)
      });
    });
  }
  return n;
}
var sN,
  HD = L({
    "workspaces.js"() {
      "use strict";

      E(), JR(), PM(), HTt(), jx(), Yi(), Gl(), Ri(), Rr(), Sn(), kt(), ape(), wr(), sN = Qn("workspacesService");
    }
  }),
  UNk = L({
    "editorquickaccess.css"() {}
  });
function Nil(t) {
  const e = t;
  return Array.isArray(e.items);
}
function cof(t) {
  const e = t;
  return !!e.picks && e.additionalPicks instanceof Promise;
}
var Rpe,
  lVt,
  cVt = L({
    "pickerQuickAccess.js"() {
      "use strict";

      E(), Xn(), fo(), Ve(), Eo(), Rpe = (t => (t[t.NO_ACTION = 0] = "NO_ACTION", t[t.CLOSE_PICKER = 1] = "CLOSE_PICKER", t[t.REFRESH_PICKER = 2] = "REFRESH_PICKER", t[t.REMOVE_ITEM = 3] = "REMOVE_ITEM", t))(Rpe || {}), lVt = class extends at {
        constructor(t, e) {
          super(), this.prefix = t, this.options = e;
        }
        provide(t, e, n) {
          const i = new Pt();
          t.canAcceptInBackground = !!this.options?.canAcceptInBackground, t.matchOnLabel = t.matchOnDescription = t.matchOnDetail = t.sortByLabel = !1;
          let r;
          const s = i.add(new ei()),
            o = async () => {
              r?.dispose(!0), t.busy = !1;
              const l = s.value = new Pt();
              r = l.add(new Al(e));
              const c = r.token;
              let u = t.value.substring(this.prefix.length);
              this.options?.shouldSkipTrimPickFilter || (u = u.trim());
              const d = this._getPicks(u, l, c, n),
                h = (f, g) => {
                  let _, b;
                  if (Nil(f) ? (_ = f.items, b = f.active) : _ = f, _.length === 0) {
                    if (g) return !1;
                    (u.length > 0 || t.hideInput) && this.options?.noResultsPick && (z_t(this.options.noResultsPick) ? _ = [this.options.noResultsPick(u)] : _ = [this.options.noResultsPick]);
                  }
                  return t.items = _, b && (t.activeItems = [b]), !0;
                },
                p = async f => {
                  let g = !1,
                    _ = !1;
                  await Promise.all([(async () => {
                    typeof f.mergeDelay == "number" && (await pd(f.mergeDelay), c.isCancellationRequested) || _ || (g = h(f.picks, !0));
                  })(), (async () => {
                    t.busy = !0;
                    try {
                      const b = await f.additionalPicks;
                      if (c.isCancellationRequested) return;
                      let y, S;
                      Nil(f.picks) ? (y = f.picks.items, S = f.picks.active) : y = f.picks;
                      let k, w;
                      if (Nil(b) ? (k = b.items, w = b.active) : k = b, k.length > 0 || !g) {
                        let T;
                        if (!S && !w) {
                          const I = t.activeItems[0];
                          I && y.indexOf(I) !== -1 && (T = I);
                        }
                        h({
                          items: [...y, ...k],
                          active: S || w || T
                        });
                      }
                    } finally {
                      c.isCancellationRequested || (t.busy = !1), _ = !0;
                    }
                  })()]);
                };
              if (d !== null) if (cof(d)) await p(d);else if (!(d instanceof Promise)) h(d);else {
                t.busy = !0;
                try {
                  const f = await d;
                  if (c.isCancellationRequested) return;
                  cof(f) ? await p(f) : h(f);
                } finally {
                  c.isCancellationRequested || (t.busy = !1);
                }
              }
            };
          i.add(t.onDidChangeValue(() => o())), o(), i.add(t.onDidAccept(l => {
            if (n?.handleAccept) {
              l.inBackground || t.hide(), n.handleAccept?.(t.activeItems[0], l.inBackground);
              return;
            }
            const [c] = t.selectedItems;
            typeof c?.accept == "function" && (l.inBackground || t.hide(), c.accept(t.keyMods, l));
          }));
          const a = async (l, c) => {
            if (typeof c.trigger != "function") return;
            const u = c.buttons?.indexOf(l) ?? -1;
            if (u >= 0) {
              const d = c.trigger(u, t.keyMods),
                h = typeof d == "number" ? d : await d;
              if (e.isCancellationRequested) return;
              switch (h) {
                case 0:
                  break;
                case 1:
                  t.hide();
                  break;
                case 2:
                  o();
                  break;
                case 3:
                  {
                    const p = t.items.indexOf(c);
                    if (p !== -1) {
                      const f = t.items.slice(),
                        g = f.splice(p, 1),
                        _ = t.activeItems.filter(y => y !== g[0]),
                        b = t.keepScrollPosition;
                      t.keepScrollPosition = !0, t.items = f, _ && (t.activeItems = _), t.keepScrollPosition = b;
                    }
                    break;
                  }
              }
            }
          };
          return i.add(t.onDidTriggerItemButton(({
            button: l,
            item: c
          }) => a(l, c))), i.add(t.onDidTriggerSeparatorButton(({
            button: l,
            separator: c
          }) => a(l, c))), i;
        }
      };
    }
  });
function yat(t, e, n = !1) {
  const i = t || "",
    r = e || "",
    s = uVt.value.collator.compare(i, r);
  return uVt.value.collatorIsNumeric && s === 0 && i !== r ? i < r ? -1 : 1 : s;
}
function uof(t, e) {
  const [n, i] = dof(t),
    [r, s] = dof(e);
  let o = uVt.value.collator.compare(i, s);
  if (o === 0) {
    if (uVt.value.collatorIsNumeric && i !== s) return i < s ? -1 : 1;
    if (o = uVt.value.collator.compare(n, r), uVt.value.collatorIsNumeric && o === 0 && n !== r) return n < r ? -1 : 1;
  }
  return o;
}
function dof(t, e = !1) {
  const n = t ? hof.exec(t) : [];
  let i = [n && n[1] || "", n && n[3] || ""];
  return e && (!i[0] && i[1] || i[0] && i[0].charAt(0) === ".") && (i = [i[0] + "." + i[1], ""]), i;
}
function jNk(t, e, n = !1) {
  return n || (t = t && t.toLowerCase(), e = e && e.toLowerCase()), t === e ? 0 : t < e ? -1 : 1;
}
function tss(t, e, n = !1) {
  const i = t.split(yS),
    r = e.split(yS),
    s = i.length - 1,
    o = r.length - 1;
  let a, l;
  for (let c = 0;; c++) {
    if (a = s === c, l = o === c, a && l) return yat(i[c], r[c], n);
    if (a) return -1;
    if (l) return 1;
    const u = jNk(i[c], r[c], n);
    if (u !== 0) return u;
  }
}
function nss(t, e, n) {
  const i = t.toLowerCase(),
    r = e.toLowerCase(),
    s = $Nk(t, e, n);
  if (s) return s;
  const o = i.endsWith(n),
    a = r.endsWith(n);
  if (o !== a) return o ? -1 : 1;
  const l = yat(i, r);
  return l !== 0 ? l : i.localeCompare(r);
}
function $Nk(t, e, n) {
  const i = t.toLowerCase(),
    r = e.toLowerCase(),
    s = i.startsWith(n),
    o = r.startsWith(n);
  if (s !== o) return s ? -1 : 1;
  if (s && o) {
    if (i.length < r.length) return -1;
    if (i.length > r.length) return 1;
  }
  return 0;
}
var uVt,
  HNk,
  WNk,
  hof,
  eAn = L({
    "comparers.js"() {
      "use strict";

      E(), cP(), Gl(), uVt = new A1(() => {
        const t = new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: "base"
        });
        return {
          collator: t,
          collatorIsNumeric: t.resolvedOptions().numeric
        };
      }), HNk = new A1(() => ({
        collator: new Intl.Collator(void 0, {
          numeric: !0
        })
      })), WNk = new A1(() => ({
        collator: new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: "accent"
        })
      })), hof = /^(.*?)(\.([^.]*))?$/;
    }
  });
function iss(t, e, n, i) {
  if (!t || !e) return Oil;
  const r = t.length,
    s = e.length;
  if (r < s) return Oil;
  const o = t.toLowerCase();
  return GNk(e, n, s, t, o, r, i);
}
function GNk(t, e, n, i, r, s, o) {
  const a = [],
    l = [];
  for (let h = 0; h < n; h++) {
    const p = h * s,
      f = p - s,
      g = h > 0,
      _ = t[h],
      b = e[h];
    for (let y = 0; y < s; y++) {
      const S = y > 0,
        k = p + y,
        w = k - 1,
        T = f + y - 1,
        I = S ? a[w] : 0,
        A = g && S ? a[T] : 0,
        P = g && S ? l[T] : 0;
      let M;
      !A && g ? M = 0 : M = qNk(_, b, i, r, y, P), M && A + M >= I && (o || g || r.startsWith(e, y)) ? (l[k] = P + 1, a[k] = A + M) : (l[k] = WEi, a[k] = I);
    }
  }
  const c = [];
  let u = n - 1,
    d = s - 1;
  for (; u >= 0 && d >= 0;) {
    const h = u * s + d;
    l[h] === WEi || (c.push(d), u--), d--;
  }
  return [a[n * s - 1], c.reverse()];
}
function qNk(t, e, n, i, r, s) {
  let o = 0;
  if (!zNk(e, i[r])) return o;
  if (o += 1, s > 0 && (o += s * 5), t === n[r] && (o += 1), r === 0) o += 8;else {
    const a = VNk(n.charCodeAt(r - 1));
    a ? o += a : rci(n.charCodeAt(r)) && s === 0 && (o += 2);
  }
  return o;
}
function zNk(t, e) {
  return t === e ? !0 : t === "/" || t === "\\" ? e === "/" || e === "\\" : !1;
}
function VNk(t) {
  switch (t) {
    case 47:
    case 92:
      return 5;
    case 95:
    case 45:
    case 46:
    case 32:
    case 39:
    case 34:
    case 58:
      return 4;
    default:
      return 0;
  }
}
function tAn(t, e, n = 0, i = 0) {
  const r = e;
  return r.values && r.values.length > 1 ? KNk(t, r.values, n, i) : pof(t, e, n, i);
}
function KNk(t, e, n, i) {
  let r = 0;
  const s = [];
  for (const o of e) {
    const [a, l] = pof(t, o, n, i);
    if (typeof a != "number") return Fil;
    r += a, s.push(...l);
  }
  return [r, Lil(s)];
}
function pof(t, e, n, i) {
  const r = jnt(e.original, e.originalLowercase, n, t, t.toLowerCase(), i, {
    firstMatchCanBeWeak: !0,
    boostFullMatch: !0
  });
  return r ? [r[0], _0e(r)] : Fil;
}
function YNk(t, e, n, i) {
  let r = Ode(i.normalized, n ? 1 : 0);
  for (const s of i.values ?? [i]) r = Ode(s.normalized, p$e(s.expectContiguousMatch ? 1 : 0, r));
  return r = Ode(t, r), e === void 0 ? r : Ode(e, r);
}
function mV(t, e, n, i, r) {
  if (!t || !e.normalized) return GEi;
  const s = i.getItemLabel(t);
  if (!s) return GEi;
  const o = i.getItemDescription(t),
    a = YNk(s, o, n, e),
    l = r[a];
  if (l) return l;
  const c = XNk(s, o, i.getItemPath(t), e, n);
  return r[a] = c, c;
}
function XNk(t, e, n, i, r) {
  const s = !n || !i.containsPathSeparator;
  return n && (n_ ? i.pathNormalized === n : q0(i.pathNormalized, n)) ? {
    score: qEi,
    labelMatch: [{
      start: 0,
      end: t.length
    }],
    descriptionMatch: e ? [{
      start: 0,
      end: e.length
    }] : void 0
  } : i.values && i.values.length > 1 ? QNk(t, e, n, i.values, s, r) : mof(t, e, n, i, s, r);
}
function QNk(t, e, n, i, r, s) {
  let o = 0;
  const a = [],
    l = [];
  for (const c of i) {
    const {
      score: u,
      labelMatch: d,
      descriptionMatch: h
    } = mof(t, e, n, c, r, s);
    if (u === WEi) return GEi;
    o += u, d && a.push(...d), h && l.push(...h);
  }
  return {
    score: o,
    labelMatch: Lil(a),
    descriptionMatch: Lil(l)
  };
}
function mof(t, e, n, i, r, s) {
  if (r || !e) {
    const [o, a] = iss(t, i.normalized, i.normalizedLowercase, s && !i.expectContiguousMatch);
    if (o) {
      const l = L1t(i.normalized, t);
      let c;
      if (l) {
        c = sss;
        const u = Math.round(i.normalized.length / t.length * 100);
        c += u;
      } else c = oss;
      return {
        score: c + o,
        labelMatch: l || fof(a)
      };
    }
  }
  if (e) {
    let o = e;
    n && (o = `${e}${yS}`);
    const a = o.length,
      l = `${o}${t}`,
      [c, u] = iss(l, i.normalized, i.normalizedLowercase, s && !i.expectContiguousMatch);
    if (c) {
      const d = fof(u),
        h = [],
        p = [];
      return d.forEach(f => {
        f.start < a && f.end > a ? (h.push({
          start: 0,
          end: f.end - a
        }), p.push({
          start: f.start,
          end: a
        })) : f.start >= a ? h.push({
          start: f.start - a,
          end: f.end - a
        }) : p.push(f);
      }), {
        score: c,
        labelMatch: h,
        descriptionMatch: p
      };
    }
  }
  return GEi;
}
function fof(t) {
  const e = [];
  if (!t) return e;
  let n;
  for (const i of t) n && n.end === i ? n.end += 1 : (n = {
    start: i,
    end: i + 1
  }, e.push(n));
  return e;
}
function Lil(t) {
  const e = t.sort((r, s) => r.start - s.start),
    n = [];
  let i;
  for (const r of e) !i || !ZNk(i, r) ? (i = r, n.push(r)) : (i.start = Math.min(i.start, r.start), i.end = Math.max(i.end, r.end));
  return n;
}
function ZNk(t, e) {
  return !(t.end < e.start || e.end < t.start);
}
function HEi(t, e, n, i, r, s) {
  const o = mV(t, n, i, r, s),
    a = mV(e, n, i, r, s);
  return JNk(t, o, e, a, n, r);
}
function JNk(t, e, n, i, r, s) {
  const o = e.score,
    a = i.score;
  if ((o === qEi || a === qEi) && o !== a) return o === qEi ? -1 : 1;
  if (o > oss || a > oss) {
    if (o !== a) return o > a ? -1 : 1;
    if (o < sss && a < sss) {
      const f = eLk(e.labelMatch, i.labelMatch);
      if (f !== 0) return f;
    }
    const h = s.getItemLabel(t) || "",
      p = s.getItemLabel(n) || "";
    if (h.length !== p.length) return h.length - p.length;
  }
  if (o !== a) return o > a ? -1 : 1;
  const l = Array.isArray(e.labelMatch) && e.labelMatch.length > 0,
    c = Array.isArray(i.labelMatch) && i.labelMatch.length > 0;
  if (l && !c) return -1;
  if (c && !l) return 1;
  const u = gof(t, e, s),
    d = gof(n, i, s);
  return u && d && u !== d ? d > u ? -1 : 1 : tLk(t, n, r, s);
}
function gof(t, e, n) {
  let i = -1,
    r = -1;
  if (e.descriptionMatch && e.descriptionMatch.length ? i = e.descriptionMatch[0].start : e.labelMatch && e.labelMatch.length && (i = e.labelMatch[0].start), e.labelMatch && e.labelMatch.length) {
    if (r = e.labelMatch[e.labelMatch.length - 1].end, e.descriptionMatch && e.descriptionMatch.length) {
      const s = n.getItemDescription(t);
      s && (r += s.length);
    }
  } else e.descriptionMatch && e.descriptionMatch.length && (r = e.descriptionMatch[e.descriptionMatch.length - 1].end);
  return r - i;
}
function eLk(t, e) {
  if (!t && !e || (!t || !t.length) && (!e || !e.length)) return 0;
  if (!e || !e.length) return -1;
  if (!t || !t.length) return 1;
  const n = t[0].start,
    r = t[t.length - 1].end - n,
    s = e[0].start,
    a = e[e.length - 1].end - s;
  return r === a ? 0 : a < r ? 1 : -1;
}
function tLk(t, e, n, i) {
  const r = i.getItemLabel(t) || "",
    s = i.getItemLabel(e) || "",
    o = i.getItemDescription(t),
    a = i.getItemDescription(e),
    l = r.length + (o ? o.length : 0),
    c = s.length + (a ? a.length : 0);
  if (l !== c) return l - c;
  const u = i.getItemPath(t),
    d = i.getItemPath(e);
  return u && d && u.length !== d.length ? u.length - d.length : r !== s ? nss(r, s, n.normalized) : o && a && o !== a ? nss(o, a, n.normalized) : u && d && u !== d ? nss(u, d, n.normalized) : 0;
}
function vof(t) {
  return t.startsWith('"') && t.endsWith('"');
}
function qB(t) {
  typeof t != "string" && (t = "");
  const e = t.toLowerCase(),
    {
      pathNormalized: n,
      normalized: i,
      normalizedLowercase: r
    } = _of(t),
    s = n.indexOf(yS) >= 0,
    o = vof(t);
  let a;
  const l = t.split(Bil);
  if (l.length > 1) for (const c of l) {
    const u = vof(c),
      {
        pathNormalized: d,
        normalized: h,
        normalizedLowercase: p
      } = _of(c);
    h && (a || (a = []), a.push({
      original: c,
      originalLowercase: c.toLowerCase(),
      pathNormalized: d,
      normalized: h,
      normalizedLowercase: p,
      expectContiguousMatch: u
    }));
  }
  return {
    original: t,
    originalLowercase: e,
    pathNormalized: n,
    normalized: i,
    normalizedLowercase: r,
    values: a,
    containsPathSeparator: s,
    expectContiguousMatch: o
  };
}