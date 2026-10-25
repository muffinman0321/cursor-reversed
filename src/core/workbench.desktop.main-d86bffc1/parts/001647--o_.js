function $o_(e, t) {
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
  function a(c, l, u, h) {
    s.value = c, s.offset = l, s.length = u, s.type = h, s.colonOffset = void 0, r = s;
  }
  try {
    Nnt(e, {
      onObjectBegin: (c, l) => {
        if (t <= c) throw i;
        r = void 0, o = t > c, n.push("");
      },
      onObjectProperty: (c, l, u) => {
        if (t < l || (a(c, l, u, "property"), n[n.length - 1] = c, t <= l + u)) throw i;
      },
      onObjectEnd: (c, l) => {
        if (t <= c) throw i;
        r = void 0, n.pop();
      },
      onArrayBegin: (c, l) => {
        if (t <= c) throw i;
        r = void 0, n.push(0);
      },
      onArrayEnd: (c, l) => {
        if (t <= c) throw i;
        r = void 0, n.pop();
      },
      onLiteralValue: (c, l, u) => {
        if (t < l || (a(c, l, u, HTe(c)), t <= l + u)) throw i;
      },
      onSeparator: (c, l, u) => {
        if (t <= l) throw i;
        if (c === ":" && r && r.type === "property") r.colonOffset = l, o = !1, r = void 0;else if (c === ",") {
          const h = n[n.length - 1];
          typeof h == "number" ? n[n.length - 1] = h + 1 : (o = !0, n[n.length - 1] = ""), r = void 0;
        }
      }
    });
  } catch (c) {
    if (c !== i) throw c;
  }
  return {
    path: n,
    previousNode: r,
    isAtPropertyKey: o,
    matches: c => {
      let l = 0;
      for (let u = 0; l < c.length && u < n.length; u++) if (c[l] === n[u] || c[l] === "*") l++;else if (c[l] !== "**") return !1;
      return l === c.length;
    }
  };
}
function jk(e, t = [], n = gBn.DEFAULT) {
  let i = null,
    r = [];
  const s = [];
  function o(c) {
    Array.isArray(r) ? r.push(c) : i !== null && (r[i] = c);
  }
  return Nnt(e, {
    onObjectBegin: () => {
      const c = {};
      o(c), s.push(r), r = c, i = null;
    },
    onObjectProperty: c => {
      i = c;
    },
    onObjectEnd: () => {
      r = s.pop();
    },
    onArrayBegin: () => {
      const c = [];
      o(c), s.push(r), r = c, i = null;
    },
    onArrayEnd: () => {
      r = s.pop();
    },
    onLiteralValue: o,
    onError: (c, l, u) => {
      t.push({
        error: c,
        offset: l,
        length: u
      });
    }
  }, n), r[0];
}
function UZi(e, t = [], n = gBn.DEFAULT) {
  let i = {
    type: "array",
    offset: -1,
    length: -1,
    children: [],
    parent: void 0
  };
  function r(c) {
    i.type === "property" && (i.length = c - i.offset, i = i.parent);
  }
  function s(c) {
    return i.children.push(c), c;
  }
  Nnt(e, {
    onObjectBegin: c => {
      i = s({
        type: "object",
        offset: c,
        length: -1,
        parent: i,
        children: []
      });
    },
    onObjectProperty: (c, l, u) => {
      i = s({
        type: "property",
        offset: l,
        length: -1,
        parent: i,
        children: []
      }), i.children.push({
        type: "string",
        value: c,
        offset: l,
        length: u,
        parent: i
      });
    },
    onObjectEnd: (c, l) => {
      i.length = c + l - i.offset, i = i.parent, r(c + l);
    },
    onArrayBegin: (c, l) => {
      i = s({
        type: "array",
        offset: c,
        length: -1,
        parent: i,
        children: []
      });
    },
    onArrayEnd: (c, l) => {
      i.length = c + l - i.offset, i = i.parent, r(c + l);
    },
    onLiteralValue: (c, l, u) => {
      s({
        type: HTe(c),
        offset: l,
        length: u,
        parent: i,
        value: c
      }), r(l + u);
    },
    onSeparator: (c, l, u) => {
      i.type === "property" && (c === ":" ? i.colonOffset = l : c === "," && r(l));
    },
    onError: (c, l, u) => {
      t.push({
        error: c,
        offset: l,
        length: u
      });
    }
  }, n);
  const a = i.children[0];
  return a && delete a.parent, a;
}
function NSo(e, t) {
  if (!e) return;
  let n = e;
  for (const i of t) if (typeof i == "string") {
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
function dph(e) {
  if (!e.parent || !e.parent.children) return [];
  const t = dph(e.parent);
  if (e.parent.type === "property") {
    const n = e.parent.children[0].value;
    t.push(n);
  } else if (e.parent.type === "array") {
    const n = e.parent.children.indexOf(e);
    n !== -1 && t.push(n);
  }
  return t;
}
function Ho_(e, t, n = !1) {
  return t >= e.offset && t < e.offset + e.length || n && t === e.offset + e.length;
}
function hph(e, t, n = !1) {
  if (Ho_(e, t, n)) {
    const i = e.children;
    if (Array.isArray(i)) for (let r = 0; r < i.length && i[r].offset <= t; r++) {
      const s = hph(i[r], t, n);
      if (s) return s;
    }
    return e;
  }
}
function Nnt(e, t, n = gBn.DEFAULT) {
  const i = PSo(e, !1);
  function r(O) {
    return O ? () => O(i.getTokenOffset(), i.getTokenLength()) : () => !0;
  }
  function s(O) {
    return O ? F => O(F, i.getTokenOffset(), i.getTokenLength()) : () => !0;
  }
  const o = r(t.onObjectBegin),
    a = s(t.onObjectProperty),
    c = r(t.onObjectEnd),
    l = r(t.onArrayBegin),
    u = r(t.onArrayEnd),
    h = s(t.onLiteralValue),
    p = s(t.onSeparator),
    g = r(t.onComment),
    f = s(t.onError),
    v = n && n.disallowComments,
    b = n && n.allowTrailingComma;
  function y() {
    for (;;) {
      const O = i.scan();
      switch (i.getTokenError()) {
        case 4:
          w(14);
          break;
        case 5:
          w(15);
          break;
        case 3:
          w(13);
          break;
        case 1:
          v || w(11);
          break;
        case 2:
          w(12);
          break;
        case 6:
          w(16);
          break;
      }
      switch (O) {
        case 12:
        case 13:
          v ? w(10) : g();
          break;
        case 16:
          w(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return O;
      }
    }
  }
  function w(O, F = [], H = []) {
    if (f(O), F.length + H.length > 0) {
      let B = i.getToken();
      for (; B !== 17;) {
        if (F.indexOf(B) !== -1) {
          y();
          break;
        } else if (H.indexOf(B) !== -1) break;
        B = y();
      }
    }
  }
  function E(O) {
    const F = i.getTokenValue();
    return O ? h(F) : a(F), y(), !0;
  }
  function x() {
    switch (i.getToken()) {
      case 11:
        {
          let O = 0;
          try {
            O = JSON.parse(i.getTokenValue()), typeof O != "number" && (w(2), O = 0);
          } catch {
            w(2);
          }
          h(O);
          break;
        }
      case 7:
        h(null);
        break;
      case 8:
        h(!0);
        break;
      case 9:
        h(!1);
        break;
      default:
        return !1;
    }
    return y(), !0;
  }
  function A() {
    return i.getToken() !== 10 ? (w(3, [], [2, 5]), !1) : (E(!1), i.getToken() === 6 ? (p(":"), y(), L() || w(4, [], [2, 5])) : w(5, [], [2, 5]), !0);
  }
  function M() {
    o(), y();
    let O = !1;
    for (; i.getToken() !== 2 && i.getToken() !== 17;) {
      if (i.getToken() === 5) {
        if (O || w(4, [], []), p(","), y(), i.getToken() === 2 && b) break;
      } else O && w(6, [], []);
      A() || w(4, [], [2, 5]), O = !0;
    }
    return c(), i.getToken() !== 2 ? w(7, [2], []) : y(), !0;
  }
  function D() {
    l(), y();
    let O = !1;
    for (; i.getToken() !== 4 && i.getToken() !== 17;) {
      if (i.getToken() === 5) {
        if (O || w(4, [], []), p(","), y(), i.getToken() === 4 && b) break;
      } else O && w(6, [], []);
      L() || w(4, [], [4, 5]), O = !0;
    }
    return u(), i.getToken() !== 4 ? w(8, [4], []) : y(), !0;
  }
  function L() {
    switch (i.getToken()) {
      case 3:
        return D();
      case 1:
        return M();
      case 10:
        return E(!0);
      default:
        return x();
    }
  }
  return y(), i.getToken() === 17 ? n.allowEmptyContent ? !0 : (w(4, [], []), !1) : L() ? (i.getToken() !== 17 && w(9, [], []), !0) : (w(4, [], []), !1);
}
function HTe(e) {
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
var Fbe,
  gBn,
  YE = W({
    "json.js"() {
      "use strict";

      I(), Fbe = (e => (e[e.OpenBraceToken = 1] = "OpenBraceToken", e[e.CloseBraceToken = 2] = "CloseBraceToken", e[e.OpenBracketToken = 3] = "OpenBracketToken", e[e.CloseBracketToken = 4] = "CloseBracketToken", e[e.CommaToken = 5] = "CommaToken", e[e.ColonToken = 6] = "ColonToken", e[e.NullKeyword = 7] = "NullKeyword", e[e.TrueKeyword = 8] = "TrueKeyword", e[e.FalseKeyword = 9] = "FalseKeyword", e[e.StringLiteral = 10] = "StringLiteral", e[e.NumericLiteral = 11] = "NumericLiteral", e[e.LineCommentTrivia = 12] = "LineCommentTrivia", e[e.BlockCommentTrivia = 13] = "BlockCommentTrivia", e[e.LineBreakTrivia = 14] = "LineBreakTrivia", e[e.Trivia = 15] = "Trivia", e[e.Unknown = 16] = "Unknown", e[e.EOF = 17] = "EOF", e))(Fbe || {}), (e => {
        e.DEFAULT = {
          allowTrailingComma: !0
        };
      })(gBn || (gBn = {}));
    }
  });
function Wo_(e, t, n) {
  let i, r, s, o, a;
  if (t) {
    for (o = t.offset, a = o + t.length, s = o; s > 0 && !HZi(e, s - 1);) s--;
    let E = a;
    for (; E < e.length && !HZi(e, E);) E++;
    r = e.substring(s, E), i = Go_(r, n);
  } else r = e, i = 0, s = 0, o = 0, a = e.length;
  const c = pph(n, e);
  let l = !1,
    u = 0,
    h;
  n.insertSpaces ? h = OSo(" ", n.tabSize || 4) : h = "	";
  const p = PSo(r, !1);
  let g = !1;
  function f() {
    return c + OSo(h, i + u);
  }
  function v() {
    let E = p.scan();
    for (l = !1; E === 15 || E === 14;) l = l || E === 14, E = p.scan();
    return g = E === 16 || p.getTokenError() !== 0, E;
  }
  const b = [];
  function y(E, x, A) {
    !g && x < a && A > o && e.substring(x, A) !== E && b.push({
      offset: x,
      length: A - x,
      content: E
    });
  }
  let w = v();
  if (w !== 17) {
    const E = p.getTokenOffset() + s,
      x = OSo(h, i);
    y(x, s, E);
  }
  for (; w !== 17;) {
    let E = p.getTokenOffset() + p.getTokenLength() + s,
      x = v(),
      A = "";
    for (; !l && (x === 12 || x === 13);) {
      const D = p.getTokenOffset() + s;
      y(" ", E, D), E = p.getTokenOffset() + p.getTokenLength() + s, A = x === 12 ? f() : "", x = v();
    }
    if (x === 2) w !== 1 && (u--, A = f());else if (x === 4) w !== 3 && (u--, A = f());else {
      switch (w) {
        case 3:
        case 1:
          u++, A = f();
          break;
        case 5:
        case 12:
          A = f();
          break;
        case 13:
          l ? A = f() : A = " ";
          break;
        case 6:
          A = " ";
          break;
        case 10:
          if (x === 6) {
            A = "";
            break;
          }
        case 7:
        case 8:
        case 9:
        case 11:
        case 2:
        case 4:
          x === 12 || x === 13 ? A = " " : x !== 5 && x !== 17 && (g = !0);
          break;
        case 16:
          g = !0;
          break;
      }
      l && (x === 12 || x === 13) && (A = f());
    }
    const M = p.getTokenOffset() + s;
    y(A, E, M), w = x;
  }
  return b;
}
function $Zi(e, t) {
  const n = JSON.stringify(e, void 0, t.insertSpaces ? t.tabSize || 4 : "	");
  return t.eol !== void 0 ? n.replace(/\r\n|\r|\n/g, t.eol) : n;
}
function OSo(e, t) {
  let n = "";
  for (let i = 0; i < t; i++) n += e;
  return n;
}
function Go_(e, t) {
  let n = 0,
    i = 0;
  const r = t.tabSize || 4;
  for (; n < e.length;) {
    const s = e.charAt(n);
    if (s === " ") i++;else if (s === "	") i += r;else break;
    n++;
  }
  return Math.floor(i / r);
}
function pph(e, t) {
  for (let n = 0; n < t.length; n++) {
    const i = t.charAt(n);
    if (i === "\r") return n + 1 < t.length && t.charAt(n + 1) === `
` ? `\r
` : "\r";
    if (i === `
`) return `
`;
  }
  return e && e.eol || `
`;
}
function HZi(e, t) {
  return `\r
`.indexOf(e.charAt(t)) !== -1;
}
var uqt = W({
  "jsonFormatter.js"() {
    "use strict";

    I(), YE();
  }
});
function jo_(e, t, n) {
  return Yq(e, t, void 0, n);
}
function Yq(e, t, n, i, r) {
  const s = t.slice(),
    a = UZi(e, []);
  let c, l;
  for (; s.length > 0 && (l = s.pop(), c = NSo(a, s), c === void 0 && n !== void 0);) typeof l == "string" ? n = {
    [l]: n
  } : n = [n];
  if (c) {
    if (c.type === "object" && typeof l == "string" && Array.isArray(c.children)) {
      const u = NSo(c, [l]);
      if (u !== void 0) {
        if (n === void 0) {
          if (!u.parent) throw new Error("Malformed AST");
          const h = c.children.indexOf(u.parent);
          let p,
            g = u.parent.offset + u.parent.length;
          if (h > 0) {
            const f = c.children[h - 1];
            p = f.offset + f.length;
          } else p = c.offset + 1, c.children.length > 1 && (g = c.children[1].offset);
          return L0t(e, {
            offset: p,
            length: g - p,
            content: ""
          }, i);
        } else return L0t(e, {
          offset: u.offset,
          length: u.length,
          content: JSON.stringify(n)
        }, i);
      } else {
        if (n === void 0) return [];
        const h = `${JSON.stringify(l)}: ${JSON.stringify(n)}`,
          p = r ? r(c.children.map(f => f.children[0].value)) : c.children.length;
        let g;
        if (p > 0) {
          const f = c.children[p - 1];
          g = {
            offset: f.offset + f.length,
            length: 0,
            content: "," + h
          };
        } else c.children.length === 0 ? g = {
          offset: c.offset + 1,
          length: 0,
          content: h
        } : g = {
          offset: c.offset + 1,
          length: 0,
          content: h + ","
        };
        return L0t(e, g, i);
      }
    } else if (c.type === "array" && typeof l == "number" && Array.isArray(c.children)) {
      if (n !== void 0) {
        const u = `${JSON.stringify(n)}`;
        let h;
        if (c.children.length === 0 || l === 0) h = {
          offset: c.offset + 1,
          length: 0,
          content: c.children.length === 0 ? u : u + ","
        };else {
          const p = l === -1 || l > c.children.length ? c.children.length : l,
            g = c.children[p - 1];
          h = {
            offset: g.offset + g.length,
            length: 0,
            content: "," + u
          };
        }
        return L0t(e, h, i);
      } else {
        const u = l,
          h = c.children[u];
        let p;
        if (c.children.length === 1) p = {
          offset: c.offset + 1,
          length: c.length - 2,
          content: ""
        };else if (c.children.length - 1 === u) {
          const g = c.children[u - 1],
            f = g.offset + g.length,
            v = c.offset + c.length;
          p = {
            offset: f,
            length: v - 2 - f,
            content: ""
          };
        } else p = {
          offset: h.offset,
          length: c.children[u + 1].offset - h.offset,
          content: ""
        };
        return L0t(e, p, i);
      }
    } else throw new Error(`Can not add ${typeof l != "number" ? "index" : "property"} to parent of type ${c.type}`);
  } else return n === void 0 ? [] : L0t(e, {
    offset: a ? a.offset : 0,
    length: a ? a.length : 0,
    content: JSON.stringify(n)
  }, i);
}
function L0t(e, t, n) {
  let i = FSo(e, t),
    r = t.offset,
    s = t.offset + t.content.length;
  if (t.length === 0 || t.content.length === 0) {
    for (; r > 0 && !HZi(i, r - 1);) r--;
    for (; s < i.length && !HZi(i, s);) s++;
  }
  const o = Wo_(i, {
    offset: r,
    length: s - r
  }, n);
  for (let c = o.length - 1; c >= 0; c--) {
    const l = o[c];
    i = FSo(i, l), r = Math.min(r, l.offset), s = Math.max(s, l.offset + l.length), s += l.content.length - l.length;
  }
  const a = e.length - (i.length - s) - r;
  return [{
    offset: r,
    length: a,
    content: i.substring(r, s)
  }];
}
function FSo(e, t) {
  return e.substring(0, t.offset) + t.content + e.substring(t.offset + t.length);
}
function fBn(e, t) {
  const n = t.slice(0).sort((r, s) => {
    const o = r.offset - s.offset;
    return o === 0 ? r.length - s.length : o;
  });
  let i = e.length;
  for (let r = n.length - 1; r >= 0; r--) {
    const s = n[r];
    if (s.offset + s.length <= i) e = FSo(e, s);else throw new Error("Overlapping edit");
    i = s.offset;
  }
  return e;
}
var T7e = W({
  "jsonEdit.js"() {
    "use strict";

    I(), YE(), uqt();
  }
});
function N0t(e) {
  return e.hasOwnProperty("workspace");
}
function WTe(e) {
  return e.hasOwnProperty("folderUri");
}
function BSo(e) {
  return WZi(e) || mph(e);
}
function WZi(e) {
  const t = e;
  return typeof t?.path == "string" && (!t.name || typeof t.name == "string");
}
function mph(e) {
  const t = e;
  return typeof t?.uri == "string" && (!t.name || typeof t.name == "string");
}
function gph(e, t, n, i, r) {
  if (e.scheme !== i.scheme) return {
    name: n,
    uri: e.toString(!0)
  };
  let s = t ? void 0 : r.relativePath(i, e);
  if (s !== void 0) s.length === 0 ? s = "." : Ho && (s = fph(s));else if (e.scheme === ft.file) s = e.fsPath, Ho && (s = fph(s));else if (r.isEqualAuthority(e.authority, i.authority)) s = e.path;else return {
    name: n,
    uri: e.toString(!0)
  };
  return {
    name: n,
    path: s
  };
}
function fph(e) {
  return e = Aq(e), ngt(e) || (e = eMe(e)), e;
}
function GZi(e, t, n) {
  const i = [],
    r = new Set(),
    s = n.dirname(t);
  for (const o of e) {
    let a;
    if (WZi(o)) o.path && (a = n.resolvePath(s, o.path));else if (mph(o)) try {
      a = Ae.parse(o.uri), a.path[0] !== su.sep && (a = a.with({
        path: su.sep + a.path
      }));
    } catch (c) {
      console.warn(c);
    }
    if (a) {
      const c = n.getComparisonKey(a);
      if (!r.has(c)) {
        r.add(c);
        const l = o.name || n.basenameOrAuthority(a);
        i.push(new lwi({
          uri: a,
          name: l,
          index: i.length
        }, o));
      }
    }
  }
  return i;
}
function USo(e, t, n, i, r) {
  const s = Vo_(t, e),
    o = r.dirname(t),
    a = r.dirname(i),
    c = [];
  for (const p of s.folders) {
    const g = WZi(p) ? r.resolvePath(o, p.path) : Ae.parse(p.uri);
    let f;
    n ? f = !1 : f = !WZi(p) || nN(p.path), c.push(gph(g, f, p.name, a, r));
  }
  const l = {
      insertSpaces: !1,
      tabSize: 4,
      eol: ff || Di ? `
` : `\r
`
    },
    u = Yq(e, ["folders"], c, l);
  let h = fBn(e, u);
  return ogt(s.remoteAuthority, HWt(i)) && (h = fBn(h, jo_(h, ["remoteAuthority"], l))), h;
}
function Vo_(e, t) {
  const n = jk(t);
  if (n && Array.isArray(n.folders)) n.folders = n.folders.filter(i => BSo(i));else throw new Error(`${e} looks like an invalid workspace file.`);
  return n;
}
function qo_(e) {
  return e.workspace && typeof e.workspace == "object" && typeof e.workspace.id == "string" && typeof e.workspace.configPath == "string";
}
function zo_(e) {
  return typeof e.folderUri == "string";
}
function Ko_(e) {
  return typeof e.fileUri == "string";
}
function Yo_(e, t) {
  const n = {
    workspaces: [],
    files: []
  };
  if (e) {
    const i = function (s, o) {
        for (let a = 0; a < s.length; a++) try {
          o(s[a], a);
        } catch (c) {
          t.warn(`Error restoring recent entry ${JSON.stringify(s[a])}: ${c.toString()}. Skip entry.`);
        }
      },
      r = e;
    Array.isArray(r.entries) && i(r.entries, s => {
      const o = s.label,
        a = s.remoteAuthority;
      qo_(s) ? n.workspaces.push({
        label: o,
        remoteAuthority: a,
        workspace: {
          id: s.workspace.id,
          configPath: Ae.parse(s.workspace.configPath)
        }
      }) : zo_(s) ? n.workspaces.push({
        label: o,
        remoteAuthority: a,
        folderUri: Ae.parse(s.folderUri)
      }) : Ko_(s) && n.files.push({
        label: o,
        remoteAuthority: a,
        fileUri: Ae.parse(s.fileUri)
      });
    });
  }
  return n;
}
var JD,
  FR = W({
    "workspaces.js"() {
      "use strict";

      I(), wI(), YE(), T7e(), aT(), hi(), ga(), qn(), Ui(), Qt(), nt(), voe(), di(), JD = vn("workspacesService");
    }
  }),
  Xo_ = W({
    "editorquickaccess.css"() {}
  });
function $So(e) {
  const t = e;
  return Array.isArray(t.items);
}
function vph(e) {
  const t = e;
  return !!t.picks && t.additionalPicks instanceof Promise;
}
var cH,
  Ote,
  Vhe = W({
    "pickerQuickAccess.js"() {
      "use strict";

      I(), gn(), Lr(), we(), Ir(), cH = (e => (e[e.NO_ACTION = 0] = "NO_ACTION", e[e.CLOSE_PICKER = 1] = "CLOSE_PICKER", e[e.REFRESH_PICKER = 2] = "REFRESH_PICKER", e[e.REMOVE_ITEM = 3] = "REMOVE_ITEM", e))(cH || {}), Ote = class extends Ee {
        constructor(e, t) {
          super(), this.prefix = e, this.options = t;
        }
        provide(e, t, n) {
          const i = new We();
          e.canAcceptInBackground = !!this.options?.canAcceptInBackground, e.matchOnLabel = e.matchOnDescription = e.matchOnDetail = e.sortByLabel = !1;
          let r;
          const s = i.add(new on()),
            o = async () => {
              r?.dispose(!0), e.busy = !1;
              const c = s.value = new We();
              r = c.add(new So(t));
              const l = r.token;
              let u = e.value.substring(this.prefix.length);
              this.options?.shouldSkipTrimPickFilter || (u = u.trim());
              const h = this._getPicks(u, c, l, n),
                p = (f, v) => {
                  let b, y;
                  if ($So(f) ? (b = f.items, y = f.active) : b = f, b.length === 0) {
                    if (v) return !1;
                    (u.length > 0 || e.hideInput) && this.options?.noResultsPick && (FKe(this.options.noResultsPick) ? b = [this.options.noResultsPick(u)] : b = [this.options.noResultsPick]);
                  }
                  return e.items = b, y && (e.activeItems = [y]), !0;
                },
                g = async f => {
                  let v = !1,
                    b = !1;
                  await Promise.all([(async () => {
                    typeof f.mergeDelay == "number" && (await $l(f.mergeDelay), l.isCancellationRequested) || b || (v = p(f.picks, !0));
                  })(), (async () => {
                    e.busy = !0;
                    try {
                      const y = await f.additionalPicks;
                      if (l.isCancellationRequested) return;
                      let w, E;
                      $So(f.picks) ? (w = f.picks.items, E = f.picks.active) : w = f.picks;
                      let x, A;
                      if ($So(y) ? (x = y.items, A = y.active) : x = y, x.length > 0 || !v) {
                        let M;
                        if (!E && !A) {
                          const D = e.activeItems[0];
                          D && w.indexOf(D) !== -1 && (M = D);
                        }
                        p({
                          items: [...w, ...x],
                          active: E || A || M
                        });
                      }
                    } finally {
                      l.isCancellationRequested || (e.busy = !1), b = !0;
                    }
                  })()]);
                };
              if (h !== null) if (vph(h)) await g(h);else if (!(h instanceof Promise)) p(h);else {
                e.busy = !0;
                try {
                  const f = await h;
                  if (l.isCancellationRequested) return;
                  vph(f) ? await g(f) : p(f);
                } finally {
                  l.isCancellationRequested || (e.busy = !1);
                }
              }
            };
          i.add(e.onDidChangeValue(() => o())), o(), i.add(e.onDidAccept(c => {
            if (n?.handleAccept) {
              c.inBackground || e.hide(), n.handleAccept?.(e.activeItems[0], c.inBackground);
              return;
            }
            const [l] = e.selectedItems;
            typeof l?.accept == "function" && (c.inBackground || e.hide(), l.accept(e.keyMods, c));
          }));
          const a = async (c, l) => {
            if (typeof l.trigger != "function") return;
            const u = l.buttons?.indexOf(c) ?? -1;
            if (u >= 0) {
              const h = l.trigger(u, e.keyMods),
                p = typeof h == "number" ? h : await h;
              if (t.isCancellationRequested) return;
              switch (p) {
                case 0:
                  break;
                case 1:
                  e.hide();
                  break;
                case 2:
                  o();
                  break;
                case 3:
                  {
                    const g = e.items.indexOf(l);
                    if (g !== -1) {
                      const f = e.items.slice(),
                        v = f.splice(g, 1),
                        b = e.activeItems.filter(w => w !== v[0]),
                        y = e.keepScrollPosition;
                      e.keepScrollPosition = !0, e.items = f, b && (e.activeItems = b), e.keepScrollPosition = y;
                    }
                    break;
                  }
              }
            }
          };
          return i.add(e.onDidTriggerItemButton(({
            button: c,
            item: l
          }) => a(c, l))), i.add(e.onDidTriggerSeparatorButton(({
            button: c,
            separator: l
          }) => a(c, l))), i;
        }
      };
    }
  });
function eNe(e, t, n = !1) {
  const i = e || "",
    r = t || "",
    s = O0t.value.collator.compare(i, r);
  return O0t.value.collatorIsNumeric && s === 0 && i !== r ? i < r ? -1 : 1 : s;
}
function HSo(e, t) {
  const n = F0t.value.collator;
  return e = e || "", t = t || "", E7e(n, e, t);
}
function Zo_(e, t) {
  const n = F0t.value.collator;
  return e = e || "", t = t || "", Sph(e, t) || E7e(n, e, t);
}
function Qo_(e, t) {
  const n = F0t.value.collator;
  return e = e || "", t = t || "", yph(e, t) || E7e(n, e, t);
}
function Jo_(e, t) {
  return e = e || "", t = t || "", e === t ? 0 : e < t ? -1 : 1;
}
function _ph(e, t) {
  const [n, i] = bph(e),
    [r, s] = bph(t);
  let o = O0t.value.collator.compare(i, s);
  if (o === 0) {
    if (O0t.value.collatorIsNumeric && i !== s) return i < s ? -1 : 1;
    if (o = O0t.value.collator.compare(n, r), O0t.value.collatorIsNumeric && o === 0 && n !== r) return n < r ? -1 : 1;
  }
  return o;
}
function ea_(e, t) {
  e = e || "", t = t || "";
  const n = Ont(e),
    i = Ont(t),
    r = F0t.value.collator,
    s = zZi.value.collator;
  return E7e(s, n, i) || E7e(r, e, t);
}
function ta_(e, t) {
  e = e || "", t = t || "";
  const n = Ont(e),
    i = Ont(t),
    r = F0t.value.collator,
    s = zZi.value.collator;
  return E7e(s, n, i) || Sph(e, t) || E7e(r, e, t);
}
function na_(e, t) {
  e = e || "", t = t || "";
  const n = Ont(e),
    i = Ont(t),
    r = F0t.value.collator,
    s = zZi.value.collator;
  return E7e(s, n, i) || yph(e, t) || E7e(r, e, t);
}
function ia_(e, t) {
  e = e || "", t = t || "";
  const n = Ont(e).toLowerCase(),
    i = Ont(t).toLowerCase();
  return n !== i ? n < i ? -1 : 1 : e !== t ? e < t ? -1 : 1 : 0;
}
function bph(e, t = !1) {
  const n = e ? WSo.exec(e) : [];
  let i = [n && n[1] || "", n && n[3] || ""];
  return t && (!i[0] && i[1] || i[0] && i[0].charAt(0) === ".") && (i = [i[0] + "." + i[1], ""]), i;
}
function Ont(e) {
  const t = e ? WSo.exec(e) : [];
  return t && t[1] && t[1].charAt(0) !== "." && t[3] || "";
}
function E7e(e, t, n) {
  const i = e.compare(t, n);
  return i !== 0 ? i : t.length !== n.length ? t.length < n.length ? -1 : 1 : 0;
}
function jZi(e) {
  const t = e.charAt(0);
  return t.toLocaleUpperCase() !== t;
}
function VZi(e) {
  const t = e.charAt(0);
  return t.toLocaleLowerCase() !== t;
}
function yph(e, t) {
  return jZi(e) && VZi(t) ? -1 : VZi(e) && jZi(t) ? 1 : 0;
}
function Sph(e, t) {
  return VZi(e) && jZi(t) ? -1 : jZi(e) && VZi(t) ? 1 : 0;
}
function ra_(e, t, n = !1) {
  return n || (e = e && e.toLowerCase(), t = t && t.toLowerCase()), e === t ? 0 : e < t ? -1 : 1;
}
function vBn(e, t, n = !1) {
  const i = e.split(hS),
    r = t.split(hS),
    s = i.length - 1,
    o = r.length - 1;
  let a, c;
  for (let l = 0;; l++) {
    if (a = s === l, c = o === l, a && c) return eNe(i[l], r[l], n);
    if (a) return -1;
    if (c) return 1;
    const u = ra_(i[l], r[l], n);
    if (u !== 0) return u;
  }
}
function qZi(e, t, n) {
  const i = e.toLowerCase(),
    r = t.toLowerCase(),
    s = sa_(e, t, n);
  if (s) return s;
  const o = i.endsWith(n),
    a = r.endsWith(n);
  if (o !== a) return o ? -1 : 1;
  const c = eNe(i, r);
  return c !== 0 ? c : i.localeCompare(r);
}
function sa_(e, t, n) {
  const i = e.toLowerCase(),
    r = t.toLowerCase(),
    s = i.startsWith(n),
    o = r.startsWith(n);
  if (s !== o) return s ? -1 : 1;
  if (s && o) {
    if (i.length < r.length) return -1;
    if (i.length > r.length) return 1;
  }
  return 0;
}
var O0t,
  F0t,
  zZi,
  WSo,
  Fnt = W({
    "comparers.js"() {
      "use strict";

      I(), zC(), ga(), O0t = new zf(() => {
        const e = new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: "base"
        });
        return {
          collator: e,
          collatorIsNumeric: e.resolvedOptions().numeric
        };
      }), F0t = new zf(() => ({
        collator: new Intl.Collator(void 0, {
          numeric: !0
        })
      })), zZi = new zf(() => ({
        collator: new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: "accent"
        })
      })), WSo = /^(.*?)(\.([^.]*))?$/;
    }
  });
function KZi(e, t, n, i) {
  if (!e || !t) return jSo;
  const r = e.length,
    s = t.length;
  if (r < s) return jSo;
  const o = e.toLowerCase();
  return oa_(t, n, s, e, o, r, i);
}
function oa_(e, t, n, i, r, s, o) {
  const a = [],
    c = [];
  for (let p = 0; p < n; p++) {
    const g = p * s,
      f = g - s,
      v = p > 0,
      b = e[p],
      y = t[p];
    for (let w = 0; w < s; w++) {
      const E = w > 0,
        x = g + w,
        A = x - 1,
        M = f + w - 1,
        D = E ? a[A] : 0,
        L = v && E ? a[M] : 0,
        O = v && E ? c[M] : 0;
      let F;
      !L && v ? F = 0 : F = aa_(b, y, i, r, w, O), F && L + F >= D && (o || v || r.startsWith(t, w)) ? (c[x] = O + 1, a[x] = L + F) : (c[x] = bBn, a[x] = D);
    }
  }
  const l = [];
  let u = n - 1,
    h = s - 1;
  for (; u >= 0 && h >= 0;) {
    const p = u * s + h;
    c[p] === bBn || (l.push(h), u--), h--;
  }
  return [a[n * s - 1], l.reverse()];
}
function aa_(e, t, n, i, r, s) {
  let o = 0;
  if (!ca_(t, i[r])) return o;
  if (o += 1, s > 0 && (o += s * 5), e === n[r] && (o += 1), r === 0) o += 8;else {
    const a = la_(n.charCodeAt(r - 1));
    a ? o += a : gSn(n.charCodeAt(r)) && s === 0 && (o += 2);
  }
  return o;
}
function ca_(e, t) {
  return e === t ? !0 : e === "/" || e === "\\" ? t === "/" || t === "\\" : !1;
}
function la_(e) {
  switch (e) {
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
function dqt(e, t, n = 0, i = 0) {
  const r = t;
  return r.values && r.values.length > 1 ? ua_(e, r.values, n, i) : kph(e, t, n, i);
}
function ua_(e, t, n, i) {
  let r = 0;
  const s = [];
  for (const o of t) {
    const [a, c] = kph(e, o, n, i);
    if (typeof a != "number") return VSo;
    r += a, s.push(...c);
  }
  return [r, GSo(s)];
}
function kph(e, t, n, i) {
  const r = l6e(t.original, t.originalLowercase, n, e, e.toLowerCase(), i, {
    firstMatchCanBeWeak: !0,
    boostFullMatch: !0
  });
  return r ? [r[0], LE(r)] : VSo;
}
function da_(e, t, n, i) {
  let r = cee(i.normalized, n ? 1 : 0);
  for (const s of i.values ?? [i]) r = cee(s.normalized, oMe(s.expectContiguousMatch ? 1 : 0, r));
  return r = cee(e, r), t === void 0 ? r : cee(t, r);
}
function Bbe(e, t, n, i, r) {
  if (!e || !t.normalized) return yBn;
  const s = i.getItemLabel(e);
  if (!s) return yBn;
  const o = i.getItemDescription(e),
    a = da_(s, o, n, t),
    c = r[a];
  if (c) return c;
  const l = ha_(s, o, i.getItemPath(e), t, n);
  return r[a] = l, l;
}
function ha_(e, t, n, i, r) {
  const s = !n || !i.containsPathSeparator;
  return n && (ff ? i.pathNormalized === n : jb(i.pathNormalized, n)) ? {
    score: SBn,
    labelMatch: [{
      start: 0,
      end: e.length
    }],
    descriptionMatch: t ? [{
      start: 0,
      end: t.length
    }] : void 0
  } : i.values && i.values.length > 1 ? pa_(e, t, n, i.values, s, r) : wph(e, t, n, i, s, r);
}
function pa_(e, t, n, i, r, s) {
  let o = 0;
  const a = [],
    c = [];
  for (const l of i) {
    const {
      score: u,
      labelMatch: h,
      descriptionMatch: p
    } = wph(e, t, n, l, r, s);
    if (u === bBn) return yBn;
    o += u, h && a.push(...h), p && c.push(...p);
  }
  return {
    score: o,
    labelMatch: GSo(a),
    descriptionMatch: GSo(c)
  };
}
function wph(e, t, n, i, r, s) {
  if (r || !t) {
    const [o, a] = KZi(e, i.normalized, i.normalizedLowercase, s && !i.expectContiguousMatch);
    if (o) {
      const c = lXe(i.normalized, e);
      let l;
      if (c) {
        l = XZi;
        const u = Math.round(i.normalized.length / e.length * 100);
        l += u;
      } else l = ZZi;
      return {
        score: l + o,
        labelMatch: c || Cph(a)
      };
    }
  }
  if (t) {
    let o = t;
    n && (o = `${t}${hS}`);
    const a = o.length,
      c = `${o}${e}`,
      [l, u] = KZi(c, i.normalized, i.normalizedLowercase, s && !i.expectContiguousMatch);
    if (l) {
      const h = Cph(u),
        p = [],
        g = [];
      return h.forEach(f => {
        f.start < a && f.end > a ? (p.push({
          start: 0,
          end: f.end - a
        }), g.push({
          start: f.start,
          end: a
        })) : f.start >= a ? p.push({
          start: f.start - a,
          end: f.end - a
        }) : g.push(f);
      }), {
        score: l,
        labelMatch: p,
        descriptionMatch: g
      };
    }
  }
  return yBn;
}
function Cph(e) {
  const t = [];
  if (!e) return t;
  let n;
  for (const i of e) n && n.end === i ? n.end += 1 : (n = {
    start: i,
    end: i + 1
  }, t.push(n));
  return t;
}
function GSo(e) {
  const t = e.sort((r, s) => r.start - s.start),
    n = [];
  let i;
  for (const r of t) !i || !ma_(i, r) ? (i = r, n.push(r)) : (i.start = Math.min(i.start, r.start), i.end = Math.max(i.end, r.end));
  return n;
}
function ma_(e, t) {
  return !(e.end < t.start || t.end < e.start);
}
function _Bn(e, t, n, i, r, s) {
  const o = Bbe(e, n, i, r, s),
    a = Bbe(t, n, i, r, s);
  return ga_(e, o, t, a, n, r);
}
function ga_(e, t, n, i, r, s) {
  const o = t.score,
    a = i.score;
  if ((o === SBn || a === SBn) && o !== a) return o === SBn ? -1 : 1;
  if (o > ZZi || a > ZZi) {
    if (o !== a) return o > a ? -1 : 1;
    if (o < XZi && a < XZi) {
      const f = fa_(t.labelMatch, i.labelMatch);
      if (f !== 0) return f;
    }
    const p = s.getItemLabel(e) || "",
      g = s.getItemLabel(n) || "";
    if (p.length !== g.length) return p.length - g.length;
  }
  if (o !== a) return o > a ? -1 : 1;
  const c = Array.isArray(t.labelMatch) && t.labelMatch.length > 0,
    l = Array.isArray(i.labelMatch) && i.labelMatch.length > 0;
  if (c && !l) return -1;
  if (l && !c) return 1;
  const u = Tph(e, t, s),
    h = Tph(n, i, s);
  return u && h && u !== h ? h > u ? -1 : 1 : va_(e, n, r, s);
}
function Tph(e, t, n) {
  let i = -1,
    r = -1;
  if (t.descriptionMatch && t.descriptionMatch.length ? i = t.descriptionMatch[0].start : t.labelMatch && t.labelMatch.length && (i = t.labelMatch[0].start), t.labelMatch && t.labelMatch.length) {
    if (r = t.labelMatch[t.labelMatch.length - 1].end, t.descriptionMatch && t.descriptionMatch.length) {
      const s = n.getItemDescription(e);
      s && (r += s.length);
    }
  } else t.descriptionMatch && t.descriptionMatch.length && (r = t.descriptionMatch[t.descriptionMatch.length - 1].end);
  return r - i;
}