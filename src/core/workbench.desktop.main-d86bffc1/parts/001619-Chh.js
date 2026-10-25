function Chh(e) {
  if (!e) return "";
  let t = "";
  const n = A0t(e, rSo);
  if (n.every(i => i === J3n)) t = ".*";else {
    let i = !1;
    n.forEach((r, s) => {
      if (r === J3n) {
        if (i) return;
        t += whh(2, s === n.length - 1);
      } else {
        let o = !1,
          a = "",
          c = !1,
          l = "";
        for (const u of r) {
          if (u !== "}" && o) {
            a += u;
            continue;
          }
          if (c && (u !== "]" || !l)) {
            let h;
            u === "-" ? h = u : (u === "^" || u === "!") && !l ? h = "^" : u === rSo ? h = "" : h = KC(u), l += h;
            continue;
          }
          switch (u) {
            case "{":
              o = !0;
              continue;
            case "[":
              c = !0;
              continue;
            case "}":
              {
                const p = `(?:${A0t(a, ",").map(g => Chh(g)).join("|")})`;
                t += p, o = !1, a = "";
                break;
              }
            case "]":
              {
                t += "[" + l + "]", c = !1, l = "";
                break;
              }
            case "?":
              t += tBn;
              continue;
            case "*":
              t += whh(1);
              continue;
            default:
              t += KC(u);
          }
        }
        s < n.length - 1 && (n[s + 1] !== J3n || s + 2 < n.length) && (t += eBn);
      }
      i = r === J3n;
    });
  }
  return t;
}
function nSo(e, t) {
  if (!e) return FTe;
  let n;
  typeof e != "string" ? n = e.pattern : n = e, n = n.trim();
  const i = t.ignoreCase ?? !1,
    r = t.ignoreCase ?? !ff,
    s = {
      ...t,
      equals: i ? jb : (l, u) => l === u,
      endsWith: i ? G4g : (l, u) => l.endsWith(u),
      isEqualOrParent: (l, u) => tMe(l, u, r)
    },
    o = `${i ? n.toLowerCase() : n}_${!!t.trimForExclusions}_${i}`;
  let a = sSo.get(o);
  if (a) return Thh(a, e, s);
  let c;
  return Ahh.test(n) ? a = ro_(n.substring(4), n, s) : (c = Rhh.exec(iSo(n, s))) ? a = so_(c[1], n, s) : (t.trimForExclusions ? Dhh : Mhh).test(n) ? a = oo_(n, s) : (c = Phh.exec(iSo(n, s))) ? a = Ehh(c[1].substring(1), n, !0, s) : (c = Lhh.exec(iSo(n, s))) ? a = Ehh(c[1], n, !1, s) : a = ao_(n, s), sSo.set(o, a), Thh(a, e, s);
}
function io_(e, t) {
  const n = t.length;
  if (n === 0) return {
    ...e,
    isEqualOrParent: () => !1
  };
  const i = hS.charCodeAt(0),
    r = t.charCodeAt(n - 1) === i;
  let s = !0;
  for (let o = 0; o < n; o++) if (t.charCodeAt(o) > 127) {
    s = !1;
    break;
  }
  if (s) {
    const o = t.toLowerCase(),
      a = u => u >= 65 && u <= 90 ? u + 32 : u,
      c = a(o.charCodeAt(0)),
      l = n > 1 ? a(o.charCodeAt(n - 1)) : c;
    return {
      ...e,
      isEqualOrParent(u, h) {
        if (u.length < n) return !1;
        if (u.length > n) {
          const g = r ? n - 1 : n;
          if (u.charCodeAt(g) !== i) return !1;
        }
        let p = u.charCodeAt(0);
        if (p !== c) {
          if (p > 127) return tMe(u, t, !0);
          if (p = a(p), p !== c) return !1;
        }
        if (n > 1) {
          let g = u.charCodeAt(n - 1);
          if (g !== l) {
            if (g > 127) return tMe(u, t, !0);
            if (g = a(g), g !== l) return !1;
          }
        }
        for (let g = 0; g < n; g++) {
          const f = u.charCodeAt(g),
            v = o.charCodeAt(g);
          if (f === v) continue;
          if (f > 127) return tMe(u, t, !0);
          let b = f;
          if (b >= 65 && b <= 90 && (b += 32), b !== v) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...e,
    isEqualOrParent(o, a) {
      return tMe(o, t, !0);
    }
  };
}
function Thh(e, t, n) {
  if (typeof t == "string") return e;
  const i = t.base,
    r = i.length,
    o = n.ignoreCase ?? !ff ? io_(n, i) : n,
    a = hS.charCodeAt(0),
    c = function (l, u) {
      if (!o.isEqualOrParent(l, i)) return null;
      let h = r;
      for (; h < l.length && l.charCodeAt(h) === a;) h++;
      return e(l.substring(h), u);
    };
  return c.allBasenames = e.allBasenames, c.allPaths = e.allPaths, c.basenames = e.basenames, c.patterns = e.patterns, c;
}
function iSo(e, t) {
  return t.trimForExclusions && e.endsWith("/**") ? e.substring(0, e.length - 2) : e;
}
function ro_(e, t, n) {
  return function (i, r) {
    return typeof i == "string" && n.endsWith(i, e) ? t : null;
  };
}
function so_(e, t, n) {
  const i = `/${e}`,
    r = `\\${e}`,
    s = function (a, c) {
      return typeof a != "string" ? null : c ? n.equals(c, e) ? t : null : n.equals(a, e) || n.endsWith(a, i) || n.endsWith(a, r) ? t : null;
    },
    o = [e];
  return s.basenames = o, s.patterns = [t], s.allBasenames = o, s;
}
function oo_(e, t) {
  const n = Ihh(e.slice(1, -1).split(",").map(a => nSo(a, t)).filter(a => a !== FTe), e),
    i = n.length;
  if (!i) return FTe;
  if (i === 1) return n[0];
  const r = function (a, c) {
      for (let l = 0, u = n.length; l < u; l++) if (n[l](a, c)) return e;
      return null;
    },
    s = n.find(a => !!a.allBasenames);
  s && (r.allBasenames = s.allBasenames);
  const o = n.reduce((a, c) => c.allPaths ? a.concat(c.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function Ehh(e, t, n, i) {
  const r = hS === su.sep,
    s = r ? e : e.replace(xhh, hS),
    o = hS + s,
    a = su.sep + e;
  let c;
  return n ? c = function (l, u) {
    return typeof l == "string" && (i.equals(l, s) || i.endsWith(l, o) || !r && (i.equals(l, e) || i.endsWith(l, a))) ? t : null;
  } : c = function (l, u) {
    return typeof l == "string" && (i.equals(l, s) || !r && i.equals(l, e)) ? t : null;
  }, c.allPaths = [(n ? "*/" : "./") + e], c;
}
function ao_(e, t) {
  try {
    const n = new RegExp(`^${Chh(e)}$`, t.ignoreCase ? "i" : void 0);
    return function (i) {
      return n.lastIndex = 0, typeof i == "string" && n.test(i) ? e : null;
    };
  } catch {
    return FTe;
  }
}
function EF(e, t, n) {
  return !e || typeof t != "string" ? !1 : typeof n == "function" ? $oe(e)(t, void 0, n) : $oe(e, n)(t);
}
function $oe(e, t = {}) {
  if (!e) return oSo;
  if (typeof e == "string" || Int(e)) {
    const n = nSo(e, t);
    if (n === FTe) return oSo;
    const i = function (r, s) {
      return !!n(r, s);
    };
    return n.allBasenames && (i.allBasenames = n.allBasenames), n.allPaths && (i.allPaths = n.allPaths), i;
  }
  return co_(e, t);
}
function Int(e) {
  const t = e;
  return t ? typeof t.base == "string" && typeof t.pattern == "string" : !1;
}
function co_(e, t) {
  const n = Ihh(Object.getOwnPropertyNames(e).map(a => lo_(a, e[a], t)).filter(a => a !== FTe)),
    i = n.length;
  if (!i) return FTe;
  if (!n.some(a => !!a.requiresSiblings)) {
    if (i === 1) return n[0];
    const a = function (u, h) {
        for (let p = 0, g = n.length; p < g; p++) {
          const f = n[p](u, h);
          if (typeof f == "string") return f;
        }
        return null;
      },
      c = n.find(u => !!u.allBasenames);
    c && (a.allBasenames = c.allBasenames);
    const l = n.reduce((u, h) => h.allPaths ? u.concat(h.allPaths) : u, []);
    return l.length && (a.allPaths = l), a;
  }
  const r = function (a, c, l) {
      let u, h;
      for (let p = 0, g = n.length; p < g; p++) {
        const f = n[p];
        f.requiresSiblings && l && (c || (c = du(a)), u || (u = c.substr(0, c.length - fD(a).length)));
        const v = f(a, c, u, l);
        if (typeof v == "string") return v;
        e_n(v) && (h || (h = []), h.push(v));
      }
      return h ? (async () => {
        for (const p of h) {
          const g = await p;
          if (typeof g == "string") return g;
        }
        return null;
      })() : null;
    },
    s = n.find(a => !!a.allBasenames);
  s && (r.allBasenames = s.allBasenames);
  const o = n.reduce((a, c) => c.allPaths ? a.concat(c.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function lo_(e, t, n) {
  if (t === !1) return FTe;
  const i = nSo(e, n);
  if (i === FTe) return FTe;
  if (typeof t == "boolean") return i;
  if (t) {
    const r = t.when;
    if (typeof r == "string") {
      const s = (o, a, c, l) => {
        if (!l || !i(o, a)) return null;
        const u = r.replace("$(basename)", () => c),
          h = l(u);
        return e_n(h) ? h.then(p => p ? e : null) : h ? e : null;
      };
      return s.requiresSiblings = !0, s;
    }
  }
  return i;
}
function Ihh(e, t) {
  const n = e.filter(a => !!a.basenames);
  if (n.length < 2) return e;
  const i = n.reduce((a, c) => {
    const l = c.basenames;
    return l ? a.concat(l) : a;
  }, []);
  let r;
  if (t) {
    r = [];
    for (let a = 0, c = i.length; a < c; a++) r.push(t);
  } else r = n.reduce((a, c) => {
    const l = c.patterns;
    return l ? a.concat(l) : a;
  }, []);
  const s = function (a, c) {
    if (typeof a != "string") return null;
    if (!c) {
      let u;
      for (u = a.length; u > 0; u--) {
        const h = a.charCodeAt(u - 1);
        if (h === 47 || h === 92) break;
      }
      c = a.substr(u);
    }
    const l = i.indexOf(c);
    return l !== -1 ? r[l] : null;
  };
  s.basenames = i, s.patterns = r, s.allBasenames = i;
  const o = e.filter(a => !a.basenames);
  return o.push(s), o;
}
var J3n,
  rSo,
  eBn,
  tBn,
  xhh,
  Ahh,
  Rhh,
  Mhh,
  Dhh,
  Phh,
  Lhh,
  sSo,
  oSo,
  FTe,
  ZD = W({
    "glob.js"() {
      "use strict";

      I(), br(), gn(), wI(), lc(), ga(), qn(), Ls(), J3n = "**", rSo = "/", eBn = "[/\\\\]", tBn = "[^/\\\\]", xhh = /\//g, Ahh = /^\*\*\/\*\.[\w\.-]+$/, Rhh = /^\*\*\/([\w\.-]+)\/?$/, Mhh = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/, Dhh = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/, Phh = /^\*\*((\/[\w\.-]+)+)\/?$/, Lhh = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/, sSo = new ug(1e4), oSo = function () {
        return !1;
      }, FTe = function () {
        return null;
      };
    }
  });
function aSo(e) {
  if (e.scheme !== ft.vscodeNotebookCell) return;
  const t = e.fragment.indexOf("s");
  if (t < 0) return;
  const n = parseInt(e.fragment.substring(0, t).replace(Nhh, ""), lSo),
    i = iN(e.fragment.substring(t + 1)).toString();
  if (!isNaN(n)) return {
    handle: n,
    notebook: e.with({
      scheme: i,
      fragment: null
    })
  };
}
function uo_(e, t) {
  const n = t.toString(lSo),
    r = `${n.length < bZi.length ? bZi[n.length - 1] : "z"}${n}s${vx(Ai.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: ft.vscodeNotebookCell,
    fragment: r
  });
}
function do_(e) {
  if (e.scheme !== ft.vscodeNotebookMetadata) return;
  const t = iN(e.fragment).toString();
  return e.with({
    scheme: t,
    fragment: null
  });
}
function ho_(e) {
  const t = `${vx(Ai.fromString(e.scheme), !0, !0)}`;
  return e.with({
    scheme: ft.vscodeNotebookMetadata,
    fragment: t
  });
}
function cSo(e) {
  if (e.scheme !== ft.vscodeNotebookCellOutput) return;
  const t = new URLSearchParams(e.query),
    n = t.get("openIn");
  if (!n) return;
  const i = t.get("outputId") ?? void 0,
    r = aSo(e.with({
      scheme: ft.vscodeNotebookCell,
      query: null
    })),
    s = t.get("outputIndex") ? parseInt(t.get("outputIndex") || "", 10) : void 0;
  return {
    notebook: r ? r.notebook : e.with({
      scheme: t.get("notebookScheme") || ft.file,
      fragment: null,
      query: null
    }),
    openIn: n,
    outputId: i,
    outputIndex: s,
    cellHandle: r?.handle,
    cellFragment: e.fragment
  };
}
var nBn,
  bZi,
  Nhh,
  lSo,
  Ohh,
  iBn = W({
    "notebookDocumentService.js"() {
      "use strict";

      I(), Fo(), lc(), hi(), Mn(), nt(), nBn = vn("notebookDocumentService"), bZi = ["W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f"], Nhh = new RegExp(`^[${bZi.join("")}]+`), lSo = 7, Ohh = class {
        constructor() {
          this._documents = new $c();
        }
        getNotebook(e) {
          if (e.scheme === ft.vscodeNotebookCell) {
            const t = aSo(e);
            if (t) {
              const n = this._documents.get(t.notebook);
              if (n) return n;
            }
          }
          if (e.scheme === ft.vscodeNotebookCellOutput) {
            const t = cSo(e);
            if (t) {
              const n = this._documents.get(t.notebook);
              if (n) return n;
            }
          }
          return this._documents.get(e);
        }
        addNotebookDocument(e) {
          this._documents.set(e.uri, e);
        }
        removeNotebookDocument(e) {
          this._documents.delete(e.uri);
        }
      }, un(nBn, Ohh, 1);
    }
  });
function uSo(e, t, n, i = (r, s) => r === s) {
  const r = [];
  function s(c, l, u) {
    if (l === 0 && u.length === 0) return;
    const h = r[r.length - 1];
    h && h.start + h.deleteCount === c ? (h.deleteCount += l, h.toInsert.push(...u)) : r.push({
      start: c,
      deleteCount: l,
      toInsert: u
    });
  }
  let o = 0,
    a = 0;
  for (;;) {
    if (o === e.length) {
      s(o, 0, t.slice(a));
      break;
    }
    if (a === t.length) {
      s(o, e.length - o, []);
      break;
    }
    const c = e[o],
      l = t[a];
    if (i(c, l)) {
      o += 1, a += 1;
      continue;
    }
    n(l) ? (s(o, 1, []), o += 1) : (s(o, 0, [l]), a += 1);
  }
  return r;
}
function Fhh(e) {
  const t = e;
  return !!((typeof t.include == "string" || Int(t.include)) && (typeof t.exclude == "string" || Int(t.exclude)));
}
function xnt(e) {
  return ["application/vnd.code.notebook.stdout", "application/vnd.code.notebook.stderr"].includes(e);
}
function po_(e) {
  const t = [];
  let n = !1;
  for (const o of e) (t.length === 0 || n) && (t.push(o), n = !0);
  let i = mo_(t);
  const r = Ai.concat(t.map(o => Ai.wrap(o))),
    s = vo_(r);
  return i = i || s.byteLength !== r.byteLength, {
    data: s,
    didCompression: i
  };
}
function mo_(e) {
  let t = !1;
  return e.forEach((n, i) => {
    if (i === 0 || n.length < oBn.length) return;
    const r = e[i - 1],
      s = n.subarray(0, oBn.length);
    if (s[0] === CZi[0] && s[1] === CZi[1] && s[2] === CZi[2]) {
      const o = r.lastIndexOf(Ghh);
      if (o === -1) return;
      t = !0, e[i - 1] = r.subarray(0, o), e[i] = n.subarray(oBn.length);
    }
  }), t;
}
function go_(e) {
  let t = e;
  do e = t, t = e.replace(/[^\n]\x08/gm, ""); while (t.length < e.length);
  return e;
}
function fo_(e) {
  for (e = e.replace(/\r+\n/gm, `
`); e.search(/\r[^$]/g) > -1;) {
    const t = e.match(/^(.*)\r+/m)[1];
    let n = e.match(/\r+(.*)$/m)[1];
    n = n + t.slice(n.length, t.length), e = e.replace(/\r+.*$/m, "\r").replace(/^.*\r/m, n);
  }
  return e;
}
function vo_(e) {
  return !e.buffer.includes(jhh) && !e.buffer.includes(Vhh) ? e : Ai.fromString(fo_(go_(Whh.decode(e.buffer))));
}
var Ant,
  n9,
  IF,
  XVt,
  yZi,
  eu,
  dSo,
  Bhh,
  Uhh,
  R0t,
  R1,
  ZVt,
  xf,
  s_,
  SZi,
  kZi,
  vm,
  rBn,
  $hh,
  QVt,
  Hhh,
  sBn,
  Pte,
  Kr,
  wZi,
  hSo,
  JVt,
  Whh,
  oBn,
  CZi,
  Ghh,
  jhh,
  Vhh,
  dd = W({
    "notebookCommon.js"() {
      "use strict";

      I(), Fo(), ZD(), Ag(), E6(), hi(), qn(), dn(), iBn(), Ant = "workbench.editor.notebook", n9 = "workbench.editor.notebookTextDiffEditor", IF = "workbench.editor.notebookMultiTextDiffEditor", XVt = "workbench.editor.interactive", yZi = "workbench.editor.repl", eu = (e => (e[e.Markup = 1] = "Markup", e[e.Code = 2] = "Code", e))(eu || {}), dSo = ["application/json", "application/javascript", "text/html", "image/svg+xml", ab.latex, ab.markdown, "image/png", "image/jpeg", ab.text], Bhh = [ab.latex, ab.markdown, "application/json", "text/html", "image/svg+xml", "image/png", "image/jpeg", ab.text], Uhh = new Map([["ms-toolsai.jupyter", new Set(["jupyter-notebook", "interactive"])], ["ms-toolsai.jupyter-renderers", new Set(["jupyter-notebook", "interactive"])]]), R0t = "_notAvailable", R1 = (e => (e[e.Unconfirmed = 1] = "Unconfirmed", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(R1 || {}), ZVt = (e => (e[e.Unconfirmed = 1] = "Unconfirmed", e[e.Pending = 2] = "Pending", e[e.Executing = 3] = "Executing", e))(ZVt || {}), xf = (e => (e[e.ModelChange = 1] = "ModelChange", e[e.Move = 2] = "Move", e[e.ChangeCellLanguage = 5] = "ChangeCellLanguage", e[e.Initialize = 6] = "Initialize", e[e.ChangeCellMetadata = 7] = "ChangeCellMetadata", e[e.Output = 8] = "Output", e[e.OutputItem = 9] = "OutputItem", e[e.ChangeCellContent = 10] = "ChangeCellContent", e[e.ChangeDocumentMetadata = 11] = "ChangeDocumentMetadata", e[e.ChangeCellInternalMetadata = 12] = "ChangeCellInternalMetadata", e[e.ChangeCellMime = 13] = "ChangeCellMime", e[e.Unknown = 100] = "Unknown", e))(xf || {}), s_ = (e => (e[e.Handle = 0] = "Handle", e[e.Index = 1] = "Index", e))(s_ || {}), SZi = (e => (e[e.Replace = 1] = "Replace", e[e.Output = 2] = "Output", e[e.Metadata = 3] = "Metadata", e[e.CellLanguage = 4] = "CellLanguage", e[e.DocumentMetadata = 5] = "DocumentMetadata", e[e.Move = 6] = "Move", e[e.OutputItems = 7] = "OutputItems", e[e.PartialMetadata = 8] = "PartialMetadata", e[e.PartialInternalMetadata = 9] = "PartialInternalMetadata", e))(SZi || {}), (e => {
        e.scheme = ft.vscodeNotebookMetadata;
        function t(i) {
          return ho_(i);
        }
        e.generate = t;
        function n(i) {
          return do_(i);
        }
        e.parse = n;
      })(kZi || (kZi = {})), (e => {
        e.scheme = ft.vscodeNotebookCell;
        function t(c, l) {
          return uo_(c, l);
        }
        e.generate = t;
        function n(c) {
          return aSo(c);
        }
        e.parse = n;
        function i(c, l) {
          return c.with({
            scheme: ft.vscodeNotebookCellOutput,
            query: new URLSearchParams({
              openIn: "editor",
              outputId: l ?? "",
              notebookScheme: c.scheme !== ft.file ? c.scheme : ""
            }).toString()
          });
        }
        e.generateCellOutputUriWithId = i;
        function r(c, l, u) {
          return c.with({
            scheme: ft.vscodeNotebookCellOutput,
            fragment: l.fragment,
            query: new URLSearchParams({
              openIn: "notebook",
              outputIndex: String(u)
            }).toString()
          });
        }
        e.generateCellOutputUriWithIndex = r;
        function s(c) {
          return cSo(c);
        }
        e.parseCellOutputUri = s;
        function o(c, l, u) {
          return e.generate(c, l).with({
            scheme: u
          });
        }
        e.generateCellPropertyUri = o;
        function a(c, l) {
          if (c.scheme === l) return e.parse(c.with({
            scheme: e.scheme
          }));
        }
        e.parseCellPropertyUri = a;
      })(vm || (vm = {})), rBn = e => Ho ? e.replace(/\//g, "\\") : e, $hh = class {
        constructor(e = [], t = dSo) {
          this.defaultOrder = t, this.order = [...new Set(e)].map(n => ({
            pattern: n,
            matches: $oe(rBn(n))
          }));
        }
        sort(e) {
          const t = new Map(ba.map(e, i => [i, rBn(i)]));
          let n = [];
          for (const {
            matches: i
          } of this.order) for (const [r, s] of t) if (i(s)) {
            n.push(r), t.delete(r);
            break;
          }
          return t.size && (n = n.concat([...t.keys()].sort((i, r) => this.defaultOrder.indexOf(i) - this.defaultOrder.indexOf(r)))), n;
        }
        prioritize(e, t) {
          const n = this.findIndex(e);
          if (n === -1) {
            this.order.unshift({
              pattern: e,
              matches: $oe(rBn(e))
            });
            return;
          }
          const i = new Set(t.map(s => this.findIndex(s, n)));
          i.delete(-1);
          const r = Array.from(i).sort();
          this.order.splice(n + 1, 0, ...r.map(s => this.order[s]));
          for (let s = r.length - 1; s >= 0; s--) this.order.splice(r[s], 1);
        }
        toArray() {
          return this.order.map(e => e.pattern);
        }
        findIndex(e, t = this.order.length) {
          const n = rBn(e);
          for (let i = 0; i < t; i++) if (this.order[i].matches(n)) return i;
          return -1;
        }
      }, QVt = new Mt("notebookEditorCursorAtBoundary", "none"), Hhh = new Mt("notebookEditorCursorAtLineBoundary", "none"), sBn = (e => (e.default = "default", e.option = "option", e))(sBn || {}), Pte = (e => (e.Cells = "cells", e.Text = "text", e.None = "none", e))(Pte || {}), Kr = {
        displayOrder: "notebook.displayOrder",
        cellToolbarLocation: "notebook.cellToolbarLocation",
        cellToolbarVisibility: "notebook.cellToolbarVisibility",
        showCellStatusBar: "notebook.showCellStatusBar",
        cellExecutionTimeVerbosity: "notebook.cellExecutionTimeVerbosity",
        textDiffEditorPreview: "notebook.diff.enablePreview",
        diffOverviewRuler: "notebook.diff.overviewRuler",
        experimentalInsertToolbarAlignment: "notebook.experimental.insertToolbarAlignment",
        compactView: "notebook.compactView",
        focusIndicator: "notebook.cellFocusIndicator",
        insertToolbarLocation: "notebook.insertToolbarLocation",
        globalToolbar: "notebook.globalToolbar",
        stickyScrollEnabled: "notebook.stickyScroll.enabled",
        stickyScrollMode: "notebook.stickyScroll.mode",
        undoRedoPerCell: "notebook.undoRedoPerCell",
        consolidatedOutputButton: "notebook.consolidatedOutputButton",
        showFoldingControls: "notebook.showFoldingControls",
        dragAndDropEnabled: "notebook.dragAndDropEnabled",
        cellEditorOptionsCustomizations: "notebook.editorOptionsCustomizations",
        consolidatedRunButton: "notebook.consolidatedRunButton",
        globalToolbarShowLabel: "notebook.globalToolbarShowLabel",
        markupFontSize: "notebook.markup.fontSize",
        markdownLineHeight: "notebook.markdown.lineHeight",
        interactiveWindowCollapseCodeCells: "interactiveWindow.collapseCellInputCode",
        outputScrollingDeprecated: "notebook.experimental.outputScrolling",
        outputScrolling: "notebook.output.scrolling",
        textOutputLineLimit: "notebook.output.textLineLimit",
        LinkifyOutputFilePaths: "notebook.output.linkifyFilePaths",
        minimalErrorRendering: "notebook.output.minimalErrorRendering",
        formatOnSave: "notebook.formatOnSave.enabled",
        insertFinalNewline: "notebook.insertFinalNewline",
        defaultFormatter: "notebook.defaultFormatter",
        formatOnCellExecution: "notebook.formatOnCellExecution",
        codeActionsOnSave: "notebook.codeActionsOnSave",
        outputWordWrap: "notebook.output.wordWrap",
        outputLineHeightDeprecated: "notebook.outputLineHeight",
        outputLineHeight: "notebook.output.lineHeight",
        outputFontSizeDeprecated: "notebook.outputFontSize",
        outputFontSize: "notebook.output.fontSize",
        outputFontFamilyDeprecated: "notebook.outputFontFamily",
        outputFontFamily: "notebook.output.fontFamily",
        findFilters: "notebook.find.filters",
        logging: "notebook.logging",
        confirmDeleteRunningCell: "notebook.confirmDeleteRunningCell",
        remoteSaving: "notebook.experimental.remoteSave",
        gotoSymbolsAllSymbols: "notebook.gotoSymbols.showAllSymbols",
        outlineShowMarkdownHeadersOnly: "notebook.outline.showMarkdownHeadersOnly",
        outlineShowCodeCells: "notebook.outline.showCodeCells",
        outlineShowCodeCellSymbols: "notebook.outline.showCodeCellSymbols",
        breadcrumbsShowCodeCells: "notebook.breadcrumbs.showCodeCells",
        scrollToRevealCell: "notebook.scrolling.revealNextCellOnExecute",
        cellChat: "notebook.experimental.cellChat",
        cellGenerate: "notebook.experimental.generate",
        notebookVariablesView: "notebook.variablesView",
        notebookInlineValues: "notebook.inlineValues",
        InteractiveWindowPromptToSave: "interactiveWindow.promptToSaveOnClose",
        cellFailureDiagnostics: "notebook.cellFailureDiagnostics",
        outputBackupSizeLimit: "notebook.backup.sizeLimit",
        multiCursor: "notebook.multiCursor.enabled",
        markupFontFamily: "notebook.markup.fontFamily"
      }, wZi = (e => (e[e.Left = 1] = "Left", e[e.Right = 2] = "Right", e))(wZi || {}), hSo = class IPr {
        static create(t, n) {
          return `${IPr._prefix}${t}/${n ?? t}`;
        }
        static parse(t) {
          if (t.startsWith(IPr._prefix)) {
            const n = t.substring(IPr._prefix.length).split("/");
            if (n.length === 2) return {
              notebookType: n[0],
              viewType: n[1]
            };
          }
        }
      }, hSo._prefix = "notebook/", JVt = hSo, Whh = new TextDecoder(), oBn = "\x1B[A", CZi = oBn.split("").map(e => e.charCodeAt(0)), Ghh = 10, jhh = 8, Vhh = 13;
    }
  }),
  P_,
  k7e,
  zw = W({
    "notebookService.js"() {
      "use strict";

      I(), nt(), P_ = vn("notebookService"), k7e = class {
        constructor(e, t, n) {
          this.viewType = e, this.serializer = t, this.extensionData = n;
        }
      };
    }
  }),
  qhh = {};
rc(qhh, {
  IAIService: () => ju
});
var ju,
  eh = W({
    "aiService.js"() {
      "use strict";

      I(), nt(), ju = vn("aiService");
    }
  }),
  pSo,
  hB,
  TZi,
  BTe = W({
    "cmdKStateService.js"() {
      "use strict";

      I(), Ct(), nt(), we(), Mn(), dn(), pSo = new Mt("editcontextbarcursor", !1), hB = vn("cmdKStateService"), TZi = class extends Ee {
        constructor(e) {
          super(), this.contextKeyService = e, this._onDiffAttachmentChanged = this._register(new be()), this.onDiffAttachmentChanged = this._onDiffAttachmentChanged.event, this._onPromptBarAdded = this._register(new be()), this.onPromptBarAdded = this._onPromptBarAdded.event, this._onPromptBarRemoved = this._register(new be()), this.onPromptBarRemoved = this._onPromptBarRemoved.event, this._onPropertyChanged = this._register(new be()), this.onPropertyChanged = this._onPropertyChanged.event, this._onDataPropertyChanged = this._register(new be()), this.onDataPropertyChanged = this._onDataPropertyChanged.event, this._promptBars = [], this._editPromptBarContextKey = pSo.bindTo(this.contextKeyService);
        }
        getPromptBars() {
          return this._promptBars;
        }
        addPromptBar(e) {
          this._promptBars.push(e), this._onPromptBarAdded.fire(e), this._promptBars.length === 1 && this._editPromptBarContextKey.set(!0);
        }
        getPromptBar(e) {
          return this._promptBars.find(t => t.id === e);
        }
        getPromptBarByDiffId(e) {
          return this._promptBars.find(t => t.diffId === e);
        }
        updatePromptBar(e, t, n) {
          const i = this.getPromptBar(e);
          i && (i[t] = n, t === "diffId" && this._onDiffAttachmentChanged.fire(i), this._onPropertyChanged.fire({
            promptBar: i,
            key: t
          }));
        }
        updatePromptBarData(e, t) {
          const n = this.getPromptBar(e);
          if (n) {
            Object.assign(n.data, t);
            for (const i of Object.keys(t)) this._onDataPropertyChanged.fire({
              promptBar: n,
              key: i
            });
            n.forceRerenderInputBox++, this._onPropertyChanged.fire({
              promptBar: n,
              key: "forceRerenderInputBox"
            });
          }
        }
        appendChatResponse(e, t) {
          const n = this.getPromptBar(e);
          n && (n.chatResponse = n.chatResponse ? n.chatResponse + t : t, this._onPropertyChanged.fire({
            promptBar: n,
            key: "chatResponse"
          }));
        }
        appendDataSelection(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selections.push(t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selections"
          }));
        }
        removeDataSelection(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selections.splice(t, 1), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selections"
          }));
        }
        appendDataCommit(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedCommits ??= [], n.data.selectedCommits?.push(t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedCommits"
          }));
        }
        removeDataCommit(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedCommits?.splice(t, 1), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedCommits"
          }));
        }
        appendDataDoc(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedDocs ??= [], n.data.selectedDocs.push(t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedDocs"
          }));
        }
        removeDataDoc(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedDocs = n.data.selectedDocs?.filter(i => i.docId !== t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedDocs"
          }));
        }
        appendDataLink(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedLinks ??= [], n.data.selectedLinks.push(t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedLinks"
          }));
        }
        removeDataLink(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.selectedLinks = n.data.selectedLinks?.filter(i => i.uuid !== t), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedLinks"
          }));
        }
        setDataImage(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.images = t ? [t] : [], this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "images"
          }));
        }
        updateDataInitText(e, t) {
          const n = this.getPromptBar(e);
          n && (n.data.initText = t, this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "initText"
          }));
        }
        prependPreviousStructuredTextsNewestFirst(e, t) {
          const n = this.getPromptBar(e);
          n && (n.previousStructuredTextsNewestFirst = [...t, ...n.previousStructuredTextsNewestFirst], this._onPropertyChanged.fire({
            promptBar: n,
            key: "previousStructuredTextsNewestFirst"
          }));
        }
        removePromptBar(e) {
          const t = this._promptBars.findIndex(n => n.id === e);
          if (t !== -1) {
            const n = this._promptBars[t];
            this._promptBars.splice(t, 1), this._promptBars.length === 0 && this._editPromptBarContextKey.set(!1), this._onPromptBarRemoved.fire(n);
          }
        }
        replacePromptBar(e) {
          const t = this._promptBars.findIndex(n => n.id === e.id);
          t !== -1 ? this._promptBars[t] = e : this._promptBars.push(e);
        }
      }, TZi = re([C(0, Tn)], TZi), un(hB, TZi, 0);
    }
  });
function zhh(e) {
  const t = e;
  return _6c(t.setEncoding, t.getEncoding, t.save, t.revert, t.isDirty, t.getLanguageId);
}
function _o_(e) {
  let t = !1;
  return {
    read() {
      return t ? null : (t = !0, e);
    }
  };
}
function bo_(e) {
  if (!(typeof e > "u")) return typeof e == "string" ? Ai.fromString(e) : {
    read: () => {
      const t = e.read();
      return typeof t == "string" ? Ai.fromString(t) : null;
    }
  };
}
var tm,
  Khh,
  Dg = W({
    "textfiles.js"() {
      "use strict";

      I(), Wi(), nt(), Fo(), Ir(), tm = vn("textFileService"), Khh = class extends qT {
        constructor(e, t, n) {
          super(e, 10), this.textFileOperationResult = t, this.options = n;
        }
        static isTextFileOperationError(e) {
          return e instanceof Error && !wf(e.textFileOperationResult);
        }
      };
    }
  }),
  w7e,
  aBn = W({
    "genericUndoRedoElement.js"() {
      "use strict";

      I(), w7e = class {
        constructor(e, t, n, i, r) {
          this.label = e, this.code = t, this.resource = n, this.undos = [], this.redos = [], this.confirmBeforeUndo = !1, this.undos.push(i), this.redos.push(r);
        }
        get type() {
          return 0;
        }
        async undo() {
          for (let e = this.undos.length - 1; e >= 0; e--) {
            const t = this.undos[e],
              n = t();
            n instanceof Promise && (await n);
          }
        }
        async redo() {
          for (let e = 0; e < this.redos.length; e++) {
            const t = this.redos[e],
              n = t();
            n instanceof Promise && (await n);
          }
        }
        rebase(e, t, n, i, r, s, o, a) {}
      };
    }
  });
function yo_(e) {
  return {
    ...e,
    uri: Ae.revive(e.uri),
    originalLineTokens: e.originalLineTokens ? e.originalLineTokens.map(t => ({
      ...t,
      tokens: new Uint32Array(t.tokens.buffer)
    })) : void 0
  };
}
function So_(e) {
  return e < 200 ? "lt_200" : e < 1e3 ? "lt_1k" : e < 5e3 ? "lt_5k" : "gte_5k";
}
function ko_(e, t, n) {
  return e && nh(t, n);
}
function wo_(e, t, n, i) {
  const r = [];
  for (const s of e) if (t > s.addedRange.endLineNumberExclusive) r.push(s);else if (n < s.addedRange.startLineNumber - 1) r.push(i === 0 ? s : {
    ...s,
    removedLinesOriginalRange: mSo(s.removedLinesOriginalRange, i),
    addedRange: mSo(s.addedRange, i),
    ...(s.indentation ? {
      indentation: {
        ...s.indentation,
        range: mSo(s.indentation.range, i)
      }
    } : {})
  });else return;
  return r;
}
function mSo(e, t) {
  return new Zl(e.startLineNumber + t, e.endLineNumberExclusive + t);
}
function Co_(e, t) {
  return e.endLineNumberExclusive <= t.startLineNumber ? 2 : e.startLineNumber > t.endLineNumber ? 0 : 1;
}
function Yhh(e, t, n, i, r) {
  const s = (n ? pte.getLegacy() : pte.getDefault()).computeDiff(e, t, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 200,
    computeMoves: !1,
    onlyCareAboutPrefixOfOriginalLines: !n,
    shouldGracefullyFallBackOnTimeout: !n
  });
  let o = s.changes;
  s.hitTimeout && (console.warn("diff computation quit early, not sure what to do here"), o = [new j3(new Zl(1, e.length + 1), new Zl(1, t.length + 1), void 0)]);
  const a = [];
  let c = [];
  for (const p of o) if (p.modified.endLineNumberExclusive === t.length + 1 && !n) {
    if (c = e.slice(p.original.startLineNumber - 1, p.original.endLineNumberExclusive - 1), p.modified.isEmpty) continue;
    a.push({
      removedTextLines: [],
      removedLinesOriginalRange: new Zl(p.original.startLineNumber, p.original.startLineNumber),
      addedRange: p.modified,
      relativeInnerChanges: void 0,
      removedLinesMetaData: [],
      addedLinesMetaData: Array(p.modified.endLineNumberExclusive - p.modified.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      })
    });
  } else {
    const g = To_(e, t, p);
    a.push({
      removedTextLines: e.slice(p.original.startLineNumber - 1, p.original.endLineNumberExclusive - 1),
      removedLinesOriginalRange: p.original,
      addedRange: p.modified,
      relativeInnerChanges: p.innerChanges?.map(f => ({
        originalRange: f.originalRange.delta(-p.original.startLineNumber + 1),
        modifiedRange: f.modifiedRange.delta(-p.modified.startLineNumber + 1)
      })),
      indentation: g,
      removedLinesMetaData: Array(p.original.endLineNumberExclusive - p.original.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      }),
      addedLinesMetaData: Array(p.modified.endLineNumberExclusive - p.modified.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      })
    });
  }
  const l = [...t, ...c];
  let u,
    h = new Zl(1, 1);
  return c.length > 0 && (u = t.length + 1, h = new Zl(t.length + 1, t.length + 1 + c.length)), {
    newFullRangeTextLines: l,
    changes: a,
    activeLine: u,
    pendingRange: h
  };
}