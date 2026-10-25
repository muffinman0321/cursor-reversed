!function () {
  try {
    var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof globalThis ? globalThis : "undefined" != typeof self ? self : {},
      n = new e.Error().stack;
    n && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[n] = "2c523f6c-dd6e-55df-9c82-e022497bdf7f");
  } catch (e) {}
}();
var aFe = Object.create,
  rR = Object.defineProperty,
  oFe = Object.getOwnPropertyDescriptor,
  sR = Object.getOwnPropertyNames,
  cFe = Object.getPrototypeOf,
  lFe = Object.prototype.hasOwnProperty,
  g = (e, t) => function () {
    return e && (t = (0, e[sR(e)[0]])(e = 0)), t;
  },
  dFe = (e, t) => function () {
    return t || (0, e[sR(e)[0]])((t = {
      exports: {}
    }).exports, t), t.exports;
  },
  Y4 = (e, t) => {
    for (var n in t) rR(e, n, {
      get: t[n],
      enumerable: !0
    });
  },
  uFe = (e, t, n, r) => {
    if (t && typeof t == "object" || typeof t == "function") for (let s of sR(t)) !lFe.call(e, s) && s !== n && rR(e, s, {
      get: () => t[s],
      enumerable: !(r = oFe(t, s)) || r.enumerable
    });
    return e;
  },
  J4 = (e, t, n) => (n = e != null ? aFe(cFe(e)) : {}, uFe(t || !e || !e.__esModule ? rR(n, "default", {
    value: e,
    enumerable: !0
  }) : n, e));
function W(e, t, n, r) {
  var s = arguments.length,
    i = s < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r,
    a;
  if (typeof Reflect == "object" && typeof Reflect.decorate == "function") i = Reflect.decorate(e, t, n, r);else for (var o = e.length - 1; o >= 0; o--) (a = e[o]) && (i = (s < 3 ? a(i) : s > 3 ? a(t, n, i) : a(t, n)) || i);
  return s > 3 && i && Object.defineProperty(t, n, i), i;
}
function w(e, t) {
  return function (n, r) {
    t(n, r, e);
  };
}
var p = g({
  "tslib.es6.js"() {}
});
function iR(e) {
  const t = [];
  typeof e == "number" && t.push("code/timeOrigin", e);
  function n(i, a) {
    t.push(i, a?.startTime ?? Date.now());
  }
  function r() {
    const i = [];
    for (let a = 0; a < t.length; a += 2) i.push({
      name: t[a],
      startTime: t[a + 1]
    });
    return i;
  }
  function s(i) {
    for (let a = t.length - 2; a >= 0; a -= 2) t[a] === i && t.splice(a, 2);
  }
  return {
    mark: n,
    getMarks: r,
    clearMarks: s
  };
}
function mFe() {
  if (typeof performance == "object" && typeof performance.mark == "function" && !performance.nodeTiming) {
    if (typeof performance.timeOrigin != "number" && !performance.timing) return iR();
    {
      const e = new Map();
      return {
        mark(t, n) {
          if (!e.has(t)) {
            const [r] = performance.getEntriesByName(t, "mark");
            r && e.set(t, r.startTime);
          }
          e.has(t) && performance.clearMarks(t), performance.mark(t, n);
        },
        clearMarks(t) {
          e.delete(t), performance.clearMarks(t);
        },
        getMarks() {
          let t = performance.timeOrigin;
          typeof t != "number" && (t = performance.timing.navigationStart || performance.timing.redirectStart || performance.timing.fetchStart);
          const n = [];
          for (const [s, i] of e) n.push({
            name: s,
            startTime: i
          });
          for (const s of performance.getEntriesByType("mark")) n.push({
            name: s.name,
            startTime: s.startTime
          });
          n.sort((s, i) => s.startTime - i.startTime);
          const r = [{
            name: "code/timeOrigin",
            startTime: Math.round(t)
          }];
          for (const s of n) r.push({
            name: s.name,
            startTime: Math.round(t + s.startTime)
          });
          return r;
        }
      };
    }
  } else if (typeof process == "object") {
    const e = performance?.timeOrigin;
    return iR(e);
  } else return console.trace("perf-util loaded in UNKNOWN environment"), iR();
}
function pFe(e) {
  return e.MonacoPerformanceMarks || (e.MonacoPerformanceMarks = mFe()), e.MonacoPerformanceMarks;
}
var qv,
  Pt,
  aR,
  Kv,
  ua = g({
    "performance.js"() {
      "use strict";

      p(), qv = pFe(globalThis), Pt = qv.mark, aR = qv.getMarks, Kv = qv.clearMarks;
    }
  }),
  X4 = dFe({
    "index.js"(e, t) {
      "use strict";

      p();
      function n(i, a) {
        var o = i;
        a.slice(0, -1).forEach(function (d) {
          o = o[d] || {};
        });
        var l = a[a.length - 1];
        return l in o;
      }
      function r(i) {
        return typeof i == "number" || /^0x[0-9a-f]+$/i.test(i) ? !0 : /^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(e[-+]?\d+)?$/.test(i);
      }
      function s(i, a) {
        return a === "constructor" && typeof i[a] == "function" || a === "__proto__";
      }
      t.exports = function (i, a) {
        a || (a = {});
        var o = {
          bools: {},
          strings: {},
          unknownFn: null
        };
        typeof a.unknown == "function" && (o.unknownFn = a.unknown), typeof a.boolean == "boolean" && a.boolean ? o.allBools = !0 : [].concat(a.boolean).filter(Boolean).forEach(function (H) {
          o.bools[H] = !0;
        });
        var l = {};
        function d(H) {
          return l[H].some(function (ue) {
            return o.bools[ue];
          });
        }
        Object.keys(a.alias || {}).forEach(function (H) {
          l[H] = [].concat(a.alias[H]), l[H].forEach(function (ue) {
            l[ue] = [H].concat(l[H].filter(function (Ce) {
              return ue !== Ce;
            }));
          });
        }), [].concat(a.string).filter(Boolean).forEach(function (H) {
          o.strings[H] = !0, l[H] && [].concat(l[H]).forEach(function (ue) {
            o.strings[ue] = !0;
          });
        });
        var u = a.default || {},
          m = {
            _: []
          };
        function f(H, ue) {
          return o.allBools && /^--[^=]+$/.test(ue) || o.strings[H] || o.bools[H] || l[H];
        }
        function v(H, ue, Ce) {
          for (var pe = H, Ht = 0; Ht < ue.length - 1; Ht++) {
            var Me = ue[Ht];
            if (s(pe, Me)) return;
            pe[Me] === void 0 && (pe[Me] = {}), (pe[Me] === Object.prototype || pe[Me] === Number.prototype || pe[Me] === String.prototype) && (pe[Me] = {}), pe[Me] === Array.prototype && (pe[Me] = []), pe = pe[Me];
          }
          var se = ue[ue.length - 1];
          s(pe, se) || ((pe === Object.prototype || pe === Number.prototype || pe === String.prototype) && (pe = {}), pe === Array.prototype && (pe = []), pe[se] === void 0 || o.bools[se] || typeof pe[se] == "boolean" ? pe[se] = Ce : Array.isArray(pe[se]) ? pe[se].push(Ce) : pe[se] = [pe[se], Ce]);
        }
        function T(H, ue, Ce) {
          if (!(Ce && o.unknownFn && !f(H, Ce) && o.unknownFn(Ce) === !1)) {
            var pe = !o.strings[H] && r(ue) ? Number(ue) : ue;
            v(m, H.split("."), pe), (l[H] || []).forEach(function (Ht) {
              v(m, Ht.split("."), pe);
            });
          }
        }
        Object.keys(o.bools).forEach(function (H) {
          T(H, u[H] === void 0 ? !1 : u[H]);
        });
        var S = [];
        i.indexOf("--") !== -1 && (S = i.slice(i.indexOf("--") + 1), i = i.slice(0, i.indexOf("--")));
        for (var k = 0; k < i.length; k++) {
          var y = i[k],
            b,
            I;
          if (/^--.+=/.test(y)) {
            var B = y.match(/^--([^=]+)=([\s\S]*)$/);
            b = B[1];
            var x = B[2];
            o.bools[b] && (x = x !== "false"), T(b, x, y);
          } else if (/^--no-.+/.test(y)) b = y.match(/^--no-(.+)/)[1], T(b, !1, y);else if (/^--.+/.test(y)) b = y.match(/^--(.+)/)[1], I = i[k + 1], I !== void 0 && !/^(-|--)[^-]/.test(I) && !o.bools[b] && !o.allBools && (!l[b] || !d(b)) ? (T(b, I, y), k += 1) : /^(true|false)$/.test(I) ? (T(b, I === "true", y), k += 1) : T(b, o.strings[b] ? "" : !0, y);else if (/^-[^-]+/.test(y)) {
            for (var X = y.slice(1, -1).split(""), G = !1, z = 0; z < X.length; z++) {
              if (I = y.slice(z + 2), I === "-") {
                T(X[z], I, y);
                continue;
              }
              if (/[A-Za-z]/.test(X[z]) && I[0] === "=") {
                T(X[z], I.slice(1), y), G = !0;
                break;
              }
              if (/[A-Za-z]/.test(X[z]) && /-?\d+(\.\d*)?(e-?\d+)?$/.test(I)) {
                T(X[z], I, y), G = !0;
                break;
              }
              if (X[z + 1] && X[z + 1].match(/\W/)) {
                T(X[z], y.slice(z + 2), y), G = !0;
                break;
              } else T(X[z], o.strings[X[z]] ? "" : !0, y);
            }
            b = y.slice(-1)[0], !G && b !== "-" && (i[k + 1] && !/^(-|--)[^-]/.test(i[k + 1]) && !o.bools[b] && (!l[b] || !d(b)) ? (T(b, i[k + 1], y), k += 1) : i[k + 1] && /^(true|false)$/.test(i[k + 1]) ? (T(b, i[k + 1] === "true", y), k += 1) : T(b, o.strings[b] ? "" : !0, y));
          } else if ((!o.unknownFn || o.unknownFn(y) !== !1) && m._.push(o.strings._ || !r(y) ? y : Number(y)), a.stopEarly) {
            m._.push.apply(m._, i.slice(k + 1));
            break;
          }
        }
        return Object.keys(u).forEach(function (H) {
          n(m, H.split(".")) || (v(m, H.split("."), u[H]), (l[H] || []).forEach(function (ue) {
            v(m, ue.split("."), u[H]);
          }));
        }), a["--"] ? m["--"] = S.slice() : S.forEach(function (H) {
          m._.push(H);
        }), m;
      };
    }
  });
function hFe(e) {
  return e.replace(Z4, function (t, n, r, s, i, a) {
    if (s) return "";
    if (i) {
      const o = i.length;
      return i[o - 1] === `
` ? i[o - 2] === "\r" ? `\r
` : `
` : "";
    } else return a ? t.substring(1) : t;
  });
}
function Q4(e) {
  const t = hFe(e);
  try {
    return JSON.parse(t);
  } catch {
    const r = t.replace(/,\s*([}\]])/g, "$1");
    return JSON.parse(r);
  }
}
var Z4,
  e5 = g({
    "jsonc.js"() {
      "use strict";

      p(), Z4 = /("[^"\\]*(?:\\.[^"\\]*)*")|('[^'\\]*(?:\\.[^'\\]*)*')|(\/\*[^\/\*]*(?:(?:\*|\/)[^\/\*]*)*?\*\/)|(\/{2,}.*?(?:(?:\r?\n)|$))|(,\s*[}\]])/g;
    }
  });
import * as t5 from "os";
import * as qa from "path";
function oR(e, t) {
  const n = gFe(e, t),
    r = [n];
  return qa.isAbsolute(n) || r.unshift(n5), qa.resolve(...r);
}
function gFe(e, t) {
  process.env.VSCODE_DEV && (t = "code-oss-dev");
  const n = process.env.VSCODE_PORTABLE;
  if (n) return qa.join(n, "user-data");
  let r = process.env.VSCODE_APPDATA;
  if (r) return qa.join(r, t);
  const s = e["user-data-dir"];
  if (s) return s;
  switch (process.platform) {
    case "win32":
      if (r = process.env.APPDATA, !r) {
        const i = process.env.USERPROFILE;
        if (typeof i != "string") throw new Error("Windows: Unexpected undefined %USERPROFILE% environment variable");
        r = qa.join(i, "AppData", "Roaming");
      }
      break;
    case "darwin":
      r = qa.join(t5.homedir(), "Library", "Application Support");
      break;
    case "linux":
      r = process.env.XDG_CONFIG_HOME || qa.join(t5.homedir(), ".config");
      break;
    default:
      throw new Error("Platform not supported");
  }
  return qa.join(r, t);
}
var n5,
  cR = g({
    "userDataPath.js"() {
      "use strict";

      p(), n5 = process.env.VSCODE_CWD || process.cwd();
    }
  });
function fFe() {
  const e = r5();
  return e ? Array.from(e) : [];
}
function r5() {
  return process.uncHostAllowlist;
}
function Dm(e) {
  if (process.platform !== "win32") return;
  const t = r5();
  if (t) if (typeof e == "string") t.add(e.toLowerCase());else for (const n of _Fe(e)) Dm(n);
}
function _Fe(e) {
  const t = new Set();
  if (Array.isArray(e)) for (const n of e) typeof n == "string" && t.add(n);
  return Array.from(t);
}
function s5(e) {
  if (typeof e != "string") return;
  const t = ["\\\\.\\UNC\\", "\\\\?\\UNC\\", "\\\\"];
  let n;
  for (const r of t) {
    if (e.indexOf(r) !== 0) continue;
    const i = e.indexOf("\\", r.length);
    if (i === -1) continue;
    const a = e.substring(r.length, i);
    if (a) {
      n = a;
      break;
    }
  }
  return n;
}
function vFe() {
  process.platform === "win32" && (process.restrictUNCAccess = !1);
}
function TFe() {
  return process.platform !== "win32" ? !0 : process.restrictUNCAccess === !1;
}
var Om = g({
  "unc.js"() {
    "use strict";

    p();
  }
});
function i5(e, t = !1) {
  let n = 0;
  const r = e.length;
  let s = "",
    i = 0,
    a = 16,
    o = 0;
  function l(S) {
    let k = 0,
      y = 0;
    for (; k < S;) {
      const b = e.charCodeAt(n);
      if (b >= 48 && b <= 57) y = y * 16 + b - 48;else if (b >= 65 && b <= 70) y = y * 16 + b - 65 + 10;else if (b >= 97 && b <= 102) y = y * 16 + b - 97 + 10;else break;
      n++, k++;
    }
    return k < S && (y = -1), y;
  }
  function d(S) {
    n = S, s = "", i = 0, a = 16, o = 0;
  }
  function u() {
    const S = n;
    if (e.charCodeAt(n) === 48) n++;else for (n++; n < e.length && xl(e.charCodeAt(n));) n++;
    if (n < e.length && e.charCodeAt(n) === 46) if (n++, n < e.length && xl(e.charCodeAt(n))) for (n++; n < e.length && xl(e.charCodeAt(n));) n++;else return o = 3, e.substring(S, n);
    let k = n;
    if (n < e.length && (e.charCodeAt(n) === 69 || e.charCodeAt(n) === 101)) if (n++, (n < e.length && e.charCodeAt(n) === 43 || e.charCodeAt(n) === 45) && n++, n < e.length && xl(e.charCodeAt(n))) {
      for (n++; n < e.length && xl(e.charCodeAt(n));) n++;
      k = n;
    } else o = 3;
    return e.substring(S, k);
  }
  function m() {
    let S = "",
      k = n;
    for (;;) {
      if (n >= r) {
        S += e.substring(k, n), o = 2;
        break;
      }
      const y = e.charCodeAt(n);
      if (y === 34) {
        S += e.substring(k, n), n++;
        break;
      }
      if (y === 92) {
        if (S += e.substring(k, n), n++, n >= r) {
          o = 2;
          break;
        }
        switch (e.charCodeAt(n++)) {
          case 34:
            S += '"';
            break;
          case 92:
            S += "\\";
            break;
          case 47:
            S += "/";
            break;
          case 98:
            S += "\b";
            break;
          case 102:
            S += "\f";
            break;
          case 110:
            S += `
`;
            break;
          case 114:
            S += "\r";
            break;
          case 116:
            S += "	";
            break;
          case 117:
            {
              const I = l(4);
              I >= 0 ? S += String.fromCharCode(I) : o = 4;
              break;
            }
          default:
            o = 5;
        }
        k = n;
        continue;
      }
      if (y >= 0 && y <= 31) if (zv(y)) {
        S += e.substring(k, n), o = 2;
        break;
      } else o = 6;
      n++;
    }
    return S;
  }
  function f() {
    if (s = "", o = 0, i = n, n >= r) return i = r, a = 17;
    let S = e.charCodeAt(n);
    if (lR(S)) {
      do n++, s += String.fromCharCode(S), S = e.charCodeAt(n); while (lR(S));
      return a = 15;
    }
    if (zv(S)) return n++, s += String.fromCharCode(S), S === 13 && e.charCodeAt(n) === 10 && (n++, s += `
`), a = 14;
    switch (S) {
      case 123:
        return n++, a = 1;
      case 125:
        return n++, a = 2;
      case 91:
        return n++, a = 3;
      case 93:
        return n++, a = 4;
      case 58:
        return n++, a = 6;
      case 44:
        return n++, a = 5;
      case 34:
        return n++, s = m(), a = 10;
      case 47:
        {
          const k = n - 1;
          if (e.charCodeAt(n + 1) === 47) {
            for (n += 2; n < r && !zv(e.charCodeAt(n));) n++;
            return s = e.substring(k, n), a = 12;
          }
          if (e.charCodeAt(n + 1) === 42) {
            n += 2;
            const y = r - 1;
            let b = !1;
            for (; n < y;) {
              if (e.charCodeAt(n) === 42 && e.charCodeAt(n + 1) === 47) {
                n += 2, b = !0;
                break;
              }
              n++;
            }
            return b || (n++, o = 1), s = e.substring(k, n), a = 13;
          }
          return s += String.fromCharCode(S), n++, a = 16;
        }
      case 45:
        if (s += String.fromCharCode(S), n++, n === r || !xl(e.charCodeAt(n))) return a = 16;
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
        return s += u(), a = 11;
      default:
        for (; n < r && v(S);) n++, S = e.charCodeAt(n);
        if (i !== n) {
          switch (s = e.substring(i, n), s) {
            case "true":
              return a = 8;
            case "false":
              return a = 9;
            case "null":
              return a = 7;
          }
          return a = 16;
        }
        return s += String.fromCharCode(S), n++, a = 16;
    }
  }
  function v(S) {
    if (lR(S) || zv(S)) return !1;
    switch (S) {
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
  function T() {
    let S;
    do S = f(); while (S >= 12 && S <= 15);
    return S;
  }
  return {
    setPosition: d,
    getPosition: () => n,
    scan: t ? T : f,
    getToken: () => a,
    getTokenValue: () => s,
    getTokenOffset: () => i,
    getTokenLength: () => n - i,
    getTokenError: () => o
  };
}
function lR(e) {
  return e === 32 || e === 9 || e === 11 || e === 12 || e === 160 || e === 5760 || e >= 8192 && e <= 8203 || e === 8239 || e === 8287 || e === 12288 || e === 65279;
}
function zv(e) {
  return e === 10 || e === 13 || e === 8232 || e === 8233;
}
function xl(e) {
  return e >= 48 && e <= 57;
}
function ma(e, t = [], n = Lm.DEFAULT) {
  let r = null,
    s = [];
  const i = [];
  function a(l) {
    Array.isArray(s) ? s.push(l) : r !== null && (s[r] = l);
  }
  return Yv(e, {
    onObjectBegin: () => {
      const l = {};
      a(l), i.push(s), s = l, r = null;
    },
    onObjectProperty: l => {
      r = l;
    },
    onObjectEnd: () => {
      s = i.pop();
    },
    onArrayBegin: () => {
      const l = [];
      a(l), i.push(s), s = l, r = null;
    },
    onArrayEnd: () => {
      s = i.pop();
    },
    onLiteralValue: a,
    onError: (l, d, u) => {
      t.push({
        error: l,
        offset: d,
        length: u
      });
    }
  }, n), s[0];
}
function kFe(e, t = [], n = Lm.DEFAULT) {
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
  function i(l) {
    return r.children.push(l), l;
  }
  Yv(e, {
    onObjectBegin: l => {
      r = i({
        type: "object",
        offset: l,
        length: -1,
        parent: r,
        children: []
      });
    },
    onObjectProperty: (l, d, u) => {
      r = i({
        type: "property",
        offset: d,
        length: -1,
        parent: r,
        children: []
      }), r.children.push({
        type: "string",
        value: l,
        offset: d,
        length: u,
        parent: r
      });
    },
    onObjectEnd: (l, d) => {
      r.length = l + d - r.offset, r = r.parent, s(l + d);
    },
    onArrayBegin: (l, d) => {
      r = i({
        type: "array",
        offset: l,
        length: -1,
        parent: r,
        children: []
      });
    },
    onArrayEnd: (l, d) => {
      r.length = l + d - r.offset, r = r.parent, s(l + d);
    },
    onLiteralValue: (l, d, u) => {
      i({
        type: Fl(l),
        offset: d,
        length: u,
        parent: r,
        value: l
      }), s(d + u);
    },
    onSeparator: (l, d, u) => {
      r.type === "property" && (l === ":" ? r.colonOffset = d : l === "," && s(d));
    },
    onError: (l, d, u) => {
      t.push({
        error: l,
        offset: d,
        length: u
      });
    }
  }, n);
  const o = r.children[0];
  return o && delete o.parent, o;
}
function a5(e, t) {
  if (!e) return;
  let n = e;
  for (const r of t) if (typeof r == "string") {
    if (n.type !== "object" || !Array.isArray(n.children)) return;
    let s = !1;
    for (const i of n.children) if (Array.isArray(i.children) && i.children[0].value === r) {
      n = i.children[1], s = !0;
      break;
    }
    if (!s) return;
  } else {
    const s = r;
    if (n.type !== "array" || s < 0 || !Array.isArray(n.children) || s >= n.children.length) return;
    n = n.children[s];
  }
  return n;
}
function Yv(e, t, n = Lm.DEFAULT) {
  const r = i5(e, !1);
  function s(H) {
    return H ? () => H(r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  function i(H) {
    return H ? ue => H(ue, r.getTokenOffset(), r.getTokenLength()) : () => !0;
  }
  const a = s(t.onObjectBegin),
    o = i(t.onObjectProperty),
    l = s(t.onObjectEnd),
    d = s(t.onArrayBegin),
    u = s(t.onArrayEnd),
    m = i(t.onLiteralValue),
    f = i(t.onSeparator),
    v = s(t.onComment),
    T = i(t.onError),
    S = n && n.disallowComments,
    k = n && n.allowTrailingComma;
  function y() {
    for (;;) {
      const H = r.scan();
      switch (r.getTokenError()) {
        case 4:
          b(14);
          break;
        case 5:
          b(15);
          break;
        case 3:
          b(13);
          break;
        case 1:
          S || b(11);
          break;
        case 2:
          b(12);
          break;
        case 6:
          b(16);
          break;
      }
      switch (H) {
        case 12:
        case 13:
          S ? b(10) : v();
          break;
        case 16:
          b(1);
          break;
        case 15:
        case 14:
          break;
        default:
          return H;
      }
    }
  }
  function b(H, ue = [], Ce = []) {
    if (T(H), ue.length + Ce.length > 0) {
      let pe = r.getToken();
      for (; pe !== 17;) {
        if (ue.indexOf(pe) !== -1) {
          y();
          break;
        } else if (Ce.indexOf(pe) !== -1) break;
        pe = y();
      }
    }
  }
  function I(H) {
    const ue = r.getTokenValue();
    return H ? m(ue) : o(ue), y(), !0;
  }
  function B() {
    switch (r.getToken()) {
      case 11:
        {
          let H = 0;
          try {
            H = JSON.parse(r.getTokenValue()), typeof H != "number" && (b(2), H = 0);
          } catch {
            b(2);
          }
          m(H);
          break;
        }
      case 7:
        m(null);
        break;
      case 8:
        m(!0);
        break;
      case 9:
        m(!1);
        break;
      default:
        return !1;
    }
    return y(), !0;
  }
  function x() {
    return r.getToken() !== 10 ? (b(3, [], [2, 5]), !1) : (I(!1), r.getToken() === 6 ? (f(":"), y(), z() || b(4, [], [2, 5])) : b(5, [], [2, 5]), !0);
  }
  function X() {
    a(), y();
    let H = !1;
    for (; r.getToken() !== 2 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (H || b(4, [], []), f(","), y(), r.getToken() === 2 && k) break;
      } else H && b(6, [], []);
      x() || b(4, [], [2, 5]), H = !0;
    }
    return l(), r.getToken() !== 2 ? b(7, [2], []) : y(), !0;
  }
  function G() {
    d(), y();
    let H = !1;
    for (; r.getToken() !== 4 && r.getToken() !== 17;) {
      if (r.getToken() === 5) {
        if (H || b(4, [], []), f(","), y(), r.getToken() === 4 && k) break;
      } else H && b(6, [], []);
      z() || b(4, [], [4, 5]), H = !0;
    }
    return u(), r.getToken() !== 4 ? b(8, [4], []) : y(), !0;
  }
  function z() {
    switch (r.getToken()) {
      case 3:
        return G();
      case 1:
        return X();
      case 10:
        return I(!0);
      default:
        return B();
    }
  }
  return y(), r.getToken() === 17 ? n.allowEmptyContent ? !0 : (b(4, [], []), !1) : z() ? (r.getToken() !== 17 && b(9, [], []), !0) : (b(4, [], []), !1);
}
function Fl(e) {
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
var Lm,
  ei = g({
    "json.js"() {
      "use strict";

      p(), (e => {
        e.DEFAULT = {
          allowTrailingComma: !0
        };
      })(Lm || (Lm = {}));
    }
  });
function o5(e) {
  return e.cliOptOut === !0 ? !1 : e.cliOptIn === !0 ? !0 : e.smokeTestDriver === !0 ? !1 : e.argvOptIn !== void 0 ? e.argvOptIn : e.internalBuild && !e.isDevBuild;
}
function SFe(e) {
  if (e === void 0) return;
  const t = ma(e);
  if (typeof t != "object" || t === null || Array.isArray(t)) return;
  const n = t[dR];
  return typeof n == "boolean" ? n : void 0;
}
var dR,
  Jv,
  uR = g({
    "reactDevToolsOptIn.js"() {
      "use strict";

      p(), ei(), dR = "enable-react-devtools", Jv = "disable-react-devtools";
    }
  }),
  ti,
  Wl = g({
    "buildFlags.js"() {
      "use strict";

      p(), ti = {
        extensionIsDev: !1,
        developmentTooling: !1,
        enableTraceSpanCollection: !0,
        enableEmbeddingsModelToggle: !1,
        enableCPPControlTokenToggle: !1,
        cursorPredictionOptions: !1,
        localMode: !1
      };
    }
  });
function On() {
  return globalThis._CURSOR_SENTRY;
}
function yFe() {
  return {
    send: function (t) {
      const n = On().buffer;
      return n.length < 64 && n.push(t), Promise.resolve({
        statusCode: 200
      });
    },
    flush: function (t) {
      return Promise.resolve(!0);
    }
  };
}
function wFe() {
  return {
    send: function (e) {
      return On().transport.send(e);
    },
    flush: function (e) {
      return On().transport.flush(e);
    }
  };
}
function EFe() {
  return {
    defaultIntegrations: [],
    dsn: ti.developmentTooling ? l5 : c5,
    maxBreadcrumbs: 200,
    transport: wFe
  };
}
var c5,
  l5,
  Xo = g({
    "global.js"() {
      "use strict";

      p(), Wl(), c5 = "https://80ec2259ebfad12d8aa2afe6eb4f6dd5@metrics.cursor.sh/4508016051945472", l5 = "https://0a7b82d23ca5f4635708bc8e9957e4bd@o4504648565915648.ingest.us.sentry.io/4509635758522369", globalThis._CURSOR_SENTRY === void 0 && (globalThis._CURSOR_SENTRY = {
        buffer: [],
        enabled: !0,
        allowCrashReportsWhenDisabled: !1,
        loggerSampleRate: 1,
        sentry: void 0,
        trace2SampleRate: ti.developmentTooling ? 1 : .01,
        internalSampleRate: 1,
        profilesSampleRate: 0,
        jsonStringifySampleRate: 0,
        replaysSessionSampleRate: 0,
        isInternalUser: !1,
        transport: yFe()
      });
    }
  });
function bFe(e, t) {
  return e.suspendTime <= t.resumeTime && t.suspendTime <= e.resumeTime;
}
function RFe(e) {
  p5 = e;
}
function CFe() {
  return p5;
}
var d5,
  u5,
  m5,
  p5,
  h5 = g({
    "sleepWakeRecorder.js"() {
      "use strict";

      p(), d5 = "vscode:sleepWakeRange", u5 = 32, m5 = class {
        constructor(e = {}) {
          this._ranges = [], this._maxRanges = e.maxRanges ?? u5;
        }
        recordRange(e, t, n = "powerMonitor") {
          !Number.isFinite(e) || !Number.isFinite(t) || t <= e || this._appendRange({
            suspendTime: e,
            resumeTime: t,
            source: n
          });
        }
        getEventsInRange(e, t) {
          if (this._ranges.length === 0 || t < e) return [];
          const n = [];
          for (const r of this._ranges) r.resumeTime >= e && r.suspendTime <= t && n.push(r);
          return n.length > 1 && n.sort((r, s) => r.suspendTime - s.suspendTime), n;
        }
        _getRangesForTesting() {
          return this._ranges;
        }
        _resetForTesting() {
          this._ranges = [];
        }
        _appendRange(e) {
          for (let t = this._ranges.length - 1; t >= 0; t--) {
            const n = this._ranges[t];
            if (bFe(n, e)) {
              this._ranges[t] = {
                suspendTime: Math.min(n.suspendTime, e.suspendTime),
                resumeTime: Math.max(n.resumeTime, e.resumeTime),
                source: e.source
              };
              return;
            }
          }
          this._ranges.push(e), this._ranges.length > this._maxRanges && this._ranges.splice(0, this._ranges.length - this._maxRanges);
        }
      };
    }
  });
function IFe(e, t = Date.now) {
  let n;
  return {
    get(r) {
      const s = t();
      if (n && s - n.at < r) return n.value;
      const i = e();
      return n = {
        at: s,
        value: i
      }, i;
    }
  };
}
var AFe = g({
  "appMetricsCache.js"() {
    "use strict";

    p();
  }
});
import { app as mR } from "electron";
function Xv(e) {
  return f5.get(e);
}
function MFe() {
  mR.getAppMetrics = () => Xv(_5);
}
var g5,
  f5,
  _5,
  pR = g({
    "appMetricsCache.js"() {
      "use strict";

      p(), AFe(), g5 = mR.getAppMetrics.bind(mR), f5 = IFe(g5), _5 = 1e3;
    }
  });
function Qv() {
  return globalThis._VSCODE_NLS_MESSAGES;
}
function Um() {
  return globalThis._VSCODE_NLS_LANGUAGE;
}
var v5 = g({
  "nls.messages.js"() {
    "use strict";

    p();
  }
});
function Zv(e, t) {
  let n;
  return t.length === 0 ? n = e : n = e.replace(/\{(\d+)\}/g, (r, s) => {
    const i = parseInt(s, 10),
      a = t[i];
    let o = r;
    return typeof a == "string" ? o = a : (typeof a == "number" || typeof a == "boolean" || a === void 0 || a === null) && (o = String(a)), o;
  }), S5 && (n = "\uFF3B" + n.replace(/[aouei]/g, "$&$&") + "\uFF3D"), n;
}
function E(e, t, ...n) {
  return Zv(typeof e == "number" ? T5(e, t) : t, n);
}
function T5(e, t) {
  const n = Qv()?.[e];
  if (typeof n != "string") {
    if (typeof t == "string") return t;
    throw new Error(`!!! NLS MISSING: ${e} !!!`);
  }
  return n;
}
function k5(e, t, ...n) {
  let r;
  typeof e == "number" ? r = T5(e, t) : r = t;
  const s = Zv(r, n);
  return {
    value: s,
    original: t === r ? s : Zv(t, n)
  };
}
var S5,
  Le = g({
    "nls.js"() {
      "use strict";

      p(), v5(), v5(), S5 = Um() === "pseudo" || typeof document < "u" && document.location && typeof document.location.hash == "string" && document.location.hash.indexOf("pseudo=true") >= 0;
    }
  });
function y5(e) {
  switch (e) {
    case 0:
      return "Web";
    case 1:
      return "Mac";
    case 2:
      return "Linux";
    case 3:
      return "Windows";
  }
}
function w5(e) {
  return parseFloat(e) >= 25;
}
var Qo,
  Bl,
  Gl,
  Vl,
  hR,
  gR,
  eT,
  E5,
  fR,
  _R,
  b5,
  xm,
  Fm,
  vR,
  TR,
  wi,
  Ei,
  ur,
  kR,
  R5,
  Xr,
  Wm,
  ee,
  q,
  Be,
  SR,
  yR,
  ni,
  C5,
  I5,
  A5,
  Zo,
  ri,
  As,
  M5,
  wR,
  P5,
  N5,
  Ur,
  ds,
  ER,
  D5,
  O5,
  L5,
  PFe,
  tT,
  Bm,
  U5,
  oe = g({
    "platform.js"() {
      "use strict";

      if (p(), Le(), Qo = "en", Bl = !1, Gl = !1, Vl = !1, hR = !1, gR = !1, eT = !1, E5 = !1, fR = !1, _R = !1, b5 = !1, xm = void 0, Fm = Qo, vR = Qo, TR = void 0, wi = void 0, Ei = globalThis, ur = void 0, typeof Ei.vscode < "u" && typeof Ei.vscode.process < "u" ? ur = Ei.vscode.process : typeof process < "u" && typeof process?.versions?.node == "string" && (ur = process), kR = typeof ur?.versions?.electron == "string", R5 = kR && ur?.type === "renderer", typeof ur == "object") {
        Bl = ur.platform === "win32", Gl = ur.platform === "darwin", Vl = ur.platform === "linux", hR = Vl && !!ur.env.SNAP && !!ur.env.SNAP_REVISION, E5 = kR, _R = !!ur.env.CI || !!ur.env.BUILD_ARTIFACTSTAGINGDIRECTORY, xm = Qo, Fm = Qo;
        const e = ur.env.VSCODE_NLS_CONFIG;
        if (e) try {
          const t = JSON.parse(e);
          xm = t.userLocale, vR = t.osLocale, Fm = t.resolvedLanguage || Qo, TR = t.languagePack?.translationsConfigFile;
        } catch {}
        gR = !0;
      } else typeof navigator == "object" && !R5 ? (wi = navigator.userAgent, Bl = wi.indexOf("Windows") >= 0, Gl = wi.indexOf("Macintosh") >= 0, fR = (wi.indexOf("Macintosh") >= 0 || wi.indexOf("iPad") >= 0 || wi.indexOf("iPhone") >= 0) && !!navigator.maxTouchPoints && navigator.maxTouchPoints > 0, Vl = wi.indexOf("Linux") >= 0, b5 = wi?.indexOf("Mobi") >= 0, eT = !0, Fm = Um() || Qo, xm = navigator.language.toLowerCase(), vR = xm) : console.error("Unable to resolve platform.");
      Xr = (e => (e[e.Web = 0] = "Web", e[e.Mac = 1] = "Mac", e[e.Linux = 2] = "Linux", e[e.Windows = 3] = "Windows", e))(Xr || {}), Wm = 0, Gl ? Wm = 1 : Bl ? Wm = 3 : Vl && (Wm = 2), ee = Bl, q = Gl, Be = Vl, SR = hR, yR = gR, ni = eT, C5 = eT && typeof Ei.importScripts == "function", I5 = C5 ? Ei.origin : void 0, A5 = _R, Zo = Wm, ri = wi, As = Fm, (e => {
        function t() {
          return As;
        }
        e.value = t;
        function n() {
          return As.length === 2 ? As === "en" : As.length >= 3 ? As[0] === "e" && As[1] === "n" && As[2] === "-" : !1;
        }
        e.isDefaultVariant = n;
        function r() {
          return As === "en";
        }
        e.isDefault = r;
      })(M5 || (M5 = {})), wR = TR, P5 = typeof Ei.postMessage == "function" && !Ei.importScripts, N5 = (() => {
        if (P5) {
          const e = [];
          Ei.addEventListener("message", n => {
            if (n.data && n.data.vscodeScheduleAsyncWork) for (let r = 0, s = e.length; r < s; r++) {
              const i = e[r];
              if (i.id === n.data.vscodeScheduleAsyncWork) {
                e.splice(r, 1), i.callback();
                return;
              }
            }
          });
          let t = 0;
          return n => {
            const r = ++t;
            e.push({
              id: r,
              callback: n
            }), Ei.postMessage({
              vscodeScheduleAsyncWork: r
            }, "*");
          };
        }
        return e => setTimeout(e);
      })(), Ur = (e => (e[e.Windows = 1] = "Windows", e[e.Macintosh = 2] = "Macintosh", e[e.Linux = 3] = "Linux", e))(Ur || {}), ds = Gl || fR ? 2 : Bl ? 1 : 3, ER = !!(ri && ri.indexOf("Chrome") >= 0), D5 = !!(ri && ri.indexOf("Firefox") >= 0), O5 = !!(!ER && ri && ri.indexOf("Safari") >= 0), L5 = !!(ri && ri.indexOf("Edg/") >= 0), PFe = !!(ri && ri.indexOf("Android") >= 0), tT = ur?.arch, Bm = ur?.platform, U5 = ur?.versions?.node;
    }
  });
function NFe(e, t, n = 0, r = e.length) {
  let s = n,
    i = r;
  for (; s < i;) {
    const a = Math.floor((s + i) / 2);
    t(e[a]) ? s = a + 1 : i = a;
  }
  return s - 1;
}
function DFe(e, t, n = 0, r = e.length) {
  let s = n,
    i = r;
  for (; s < i;) {
    const a = Math.floor((s + i) / 2);
    t(e[a]) ? i = a : s = a + 1;
  }
  return s;
}
var x5,
  OFe = g({
    "arraysFind.js"() {
      "use strict";

      p(), x5 = class S5e {
        constructor(t) {
          this._array = t, this._findLastMonotonousLastIdx = 0;
        }
        findLastMonotonous(t) {
          if (S5e.assertInvariants) {
            if (this._prevFindLastPredicate) {
              for (const r of this._array) if (this._prevFindLastPredicate(r) && !t(r)) throw new Error("MonotonousArray: current predicate must be weaker than (or equal to) the previous predicate.");
            }
            this._prevFindLastPredicate = t;
          }
          const n = NFe(this._array, t, this._findLastMonotonousLastIdx);
          return this._findLastMonotonousLastIdx = n + 1, n === -1 ? void 0 : this._array[n];
        }
      }, x5.assertInvariants = !1;
    }
  });
function F5(e) {
  Gm.setUnexpectedErrorHandler(e);
}
function LFe(e) {
  if (!e || typeof e != "object") return !1;
  const t = e;
  return t.code === "EPIPE" && t.syscall?.toUpperCase() === "WRITE";
}
function En(e) {
  us(e) || Gm.onUnexpectedError(e);
}
function us(e) {
  return e instanceof ct ? !0 : e instanceof Error && e.name === Vm && e.message === Vm;
}
function $l() {
  const e = new Error(Vm);
  return e.name = e.message, e;
}
function W5(e) {
  return e ? new Error(`Illegal state: ${e}`) : new Error("Illegal state");
}
function Ie(e) {
  return e ? e.message ? e.message : e.stack ? e.stack.split(`
`)[0] : String(e) : "Error";
}
function UFe() {
  const e = Date.now();
  return e < bR ? !1 : (bR = e + V5, !0);
}