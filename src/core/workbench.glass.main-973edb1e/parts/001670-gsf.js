function gsf(t) {
  if (!t) return "";
  let e = "";
  const n = Prs(t, Ynl);
  if (n.every(i => i === yEi)) e = ".*";else {
    let i = !1;
    n.forEach((r, s) => {
      if (r === yEi) {
        if (i) return;
        e += fsf(2, s === n.length - 1);
      } else {
        let o = !1,
          a = "",
          l = !1,
          c = "";
        for (const u of r) {
          if (u !== "}" && o) {
            a += u;
            continue;
          }
          if (l && (u !== "]" || !c)) {
            let d;
            u === "-" ? d = u : (u === "^" || u === "!") && !c ? d = "^" : u === Ynl ? d = "" : d = NI(u), c += d;
            continue;
          }
          switch (u) {
            case "{":
              o = !0;
              continue;
            case "[":
              l = !0;
              continue;
            case "}":
              {
                const h = `(?:${Prs(a, ",").map(p => gsf(p)).join("|")})`;
                e += h, o = !1, a = "";
                break;
              }
            case "]":
              {
                e += "[" + c + "]", l = !1, c = "";
                break;
              }
            case "?":
              e += kEi;
              continue;
            case "*":
              e += fsf(1);
              continue;
            default:
              e += NI(u);
          }
        }
        s < n.length - 1 && (n[s + 1] !== yEi || s + 2 < n.length) && (e += SEi);
      }
      i = r === yEi;
    });
  }
  return e;
}
function Vnl(t, e) {
  if (!t) return t4e;
  let n;
  typeof t != "string" ? n = t.pattern : n = t, n = n.trim();
  const i = e.ignoreCase ?? !1,
    r = e.ignoreCase ?? !n_,
    s = {
      ...e,
      equals: i ? q0 : (c, u) => c === u,
      endsWith: i ? gXy : (c, u) => c.endsWith(u),
      isEqualOrParent: (c, u) => d$e(c, u, r)
    },
    o = `${i ? n.toLowerCase() : n}_${!!e.trimForExclusions}_${i}`;
  let a = Xnl.get(o);
  if (a) return vsf(a, t, s);
  let l;
  return Ssf.test(n) ? a = W3k(n.substring(4), n, s) : (l = ksf.exec(Knl(n, s))) ? a = G3k(l[1], n, s) : (e.trimForExclusions ? Csf : wsf).test(n) ? a = q3k(n, s) : (l = Tsf.exec(Knl(n, s))) ? a = _sf(l[1].substring(1), n, !0, s) : (l = Esf.exec(Knl(n, s))) ? a = _sf(l[1], n, !1, s) : a = z3k(n, s), Xnl.set(o, a), vsf(a, t, s);
}
function H3k(t, e) {
  const n = e.length;
  if (n === 0) return {
    ...t,
    isEqualOrParent: () => !1
  };
  const i = yS.charCodeAt(0),
    r = e.charCodeAt(n - 1) === i;
  let s = !0;
  for (let o = 0; o < n; o++) if (e.charCodeAt(o) > 127) {
    s = !1;
    break;
  }
  if (s) {
    const o = e.toLowerCase(),
      a = u => u >= 65 && u <= 90 ? u + 32 : u,
      l = a(o.charCodeAt(0)),
      c = n > 1 ? a(o.charCodeAt(n - 1)) : l;
    return {
      ...t,
      isEqualOrParent(u, d) {
        if (u.length < n) return !1;
        if (u.length > n) {
          const p = r ? n - 1 : n;
          if (u.charCodeAt(p) !== i) return !1;
        }
        let h = u.charCodeAt(0);
        if (h !== l) {
          if (h > 127) return d$e(u, e, !0);
          if (h = a(h), h !== l) return !1;
        }
        if (n > 1) {
          let p = u.charCodeAt(n - 1);
          if (p !== c) {
            if (p > 127) return d$e(u, e, !0);
            if (p = a(p), p !== c) return !1;
          }
        }
        for (let p = 0; p < n; p++) {
          const f = u.charCodeAt(p),
            g = o.charCodeAt(p);
          if (f === g) continue;
          if (f > 127) return d$e(u, e, !0);
          let _ = f;
          if (_ >= 65 && _ <= 90 && (_ += 32), _ !== g) return !1;
        }
        return !0;
      }
    };
  }
  return {
    ...t,
    isEqualOrParent(o, a) {
      return d$e(o, e, !0);
    }
  };
}
function vsf(t, e, n) {
  if (typeof e == "string") return t;
  const i = e.base,
    r = i.length,
    o = n.ignoreCase ?? !n_ ? H3k(n, i) : n,
    a = yS.charCodeAt(0),
    l = function (c, u) {
      if (!o.isEqualOrParent(c, i)) return null;
      let d = r;
      for (; d < c.length && c.charCodeAt(d) === a;) d++;
      return t(c.substring(d), u);
    };
  return l.allBasenames = t.allBasenames, l.allPaths = t.allPaths, l.basenames = t.basenames, l.patterns = t.patterns, l;
}
function Knl(t, e) {
  return e.trimForExclusions && t.endsWith("/**") ? t.substring(0, t.length - 2) : t;
}
function W3k(t, e, n) {
  return function (i, r) {
    return typeof i == "string" && n.endsWith(i, t) ? e : null;
  };
}
function G3k(t, e, n) {
  const i = `/${t}`,
    r = `\\${t}`,
    s = function (a, l) {
      return typeof a != "string" ? null : l ? n.equals(l, t) ? e : null : n.equals(a, t) || n.endsWith(a, i) || n.endsWith(a, r) ? e : null;
    },
    o = [t];
  return s.basenames = o, s.patterns = [e], s.allBasenames = o, s;
}
function q3k(t, e) {
  const n = bsf(t.slice(1, -1).split(",").map(a => Vnl(a, e)).filter(a => a !== t4e), t),
    i = n.length;
  if (!i) return t4e;
  if (i === 1) return n[0];
  const r = function (a, l) {
      for (let c = 0, u = n.length; c < u; c++) if (n[c](a, l)) return t;
      return null;
    },
    s = n.find(a => !!a.allBasenames);
  s && (r.allBasenames = s.allBasenames);
  const o = n.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function _sf(t, e, n, i) {
  const r = yS === Cd.sep,
    s = r ? t : t.replace(ysf, yS),
    o = yS + s,
    a = Cd.sep + t;
  let l;
  return n ? l = function (c, u) {
    return typeof c == "string" && (i.equals(c, s) || i.endsWith(c, o) || !r && (i.equals(c, t) || i.endsWith(c, a))) ? e : null;
  } : l = function (c, u) {
    return typeof c == "string" && (i.equals(c, s) || !r && i.equals(c, t)) ? e : null;
  }, l.allPaths = [(n ? "*/" : "./") + t], l;
}
function z3k(t, e) {
  try {
    const n = new RegExp(`^${gsf(t)}$`, e.ignoreCase ? "i" : void 0);
    return function (i) {
      return n.lastIndex = 0, typeof i == "string" && n.test(i) ? t : null;
    };
  } catch {
    return t4e;
  }
}
function f$(t, e, n) {
  return !t || typeof e != "string" ? !1 : typeof n == "function" ? ACe(t)(e, void 0, n) : ACe(t, n)(e);
}
function ACe(t, e = {}) {
  if (!t) return Qnl;
  if (typeof t == "string" || tVt(t)) {
    const n = Vnl(t, e);
    if (n === t4e) return Qnl;
    const i = function (r, s) {
      return !!n(r, s);
    };
    return n.allBasenames && (i.allBasenames = n.allBasenames), n.allPaths && (i.allPaths = n.allPaths), i;
  }
  return V3k(t, e);
}
function tVt(t) {
  const e = t;
  return e ? typeof e.base == "string" && typeof e.pattern == "string" : !1;
}
function V3k(t, e) {
  const n = bsf(Object.getOwnPropertyNames(t).map(a => K3k(a, t[a], e)).filter(a => a !== t4e)),
    i = n.length;
  if (!i) return t4e;
  if (!n.some(a => !!a.requiresSiblings)) {
    if (i === 1) return n[0];
    const a = function (u, d) {
        for (let h = 0, p = n.length; h < p; h++) {
          const f = n[h](u, d);
          if (typeof f == "string") return f;
        }
        return null;
      },
      l = n.find(u => !!u.allBasenames);
    l && (a.allBasenames = l.allBasenames);
    const c = n.reduce((u, d) => d.allPaths ? u.concat(d.allPaths) : u, []);
    return c.length && (a.allPaths = c), a;
  }
  const r = function (a, l, c) {
      let u, d;
      for (let h = 0, p = n.length; h < p; h++) {
        const f = n[h];
        f.requiresSiblings && c && (l || (l = Yu(a)), u || (u = l.substr(0, l.length - ZL(a).length)));
        const g = f(a, l, u, c);
        if (typeof g == "string") return g;
        xei(g) && (d || (d = []), d.push(g));
      }
      return d ? (async () => {
        for (const h of d) {
          const p = await h;
          if (typeof p == "string") return p;
        }
        return null;
      })() : null;
    },
    s = n.find(a => !!a.allBasenames);
  s && (r.allBasenames = s.allBasenames);
  const o = n.reduce((a, l) => l.allPaths ? a.concat(l.allPaths) : a, []);
  return o.length && (r.allPaths = o), r;
}
function K3k(t, e, n) {
  if (e === !1) return t4e;
  const i = Vnl(t, n);
  if (i === t4e) return t4e;
  if (typeof e == "boolean") return i;
  if (e) {
    const r = e.when;
    if (typeof r == "string") {
      const s = (o, a, l, c) => {
        if (!c || !i(o, a)) return null;
        const u = r.replace("$(basename)", () => l),
          d = c(u);
        return xei(d) ? d.then(h => h ? t : null) : d ? t : null;
      };
      return s.requiresSiblings = !0, s;
    }
  }
  return i;
}
function bsf(t, e) {
  const n = t.filter(a => !!a.basenames);
  if (n.length < 2) return t;
  const i = n.reduce((a, l) => {
    const c = l.basenames;
    return c ? a.concat(c) : a;
  }, []);
  let r;
  if (e) {
    r = [];
    for (let a = 0, l = i.length; a < l; a++) r.push(e);
  } else r = n.reduce((a, l) => {
    const c = l.patterns;
    return c ? a.concat(c) : a;
  }, []);
  const s = function (a, l) {
    if (typeof a != "string") return null;
    if (!l) {
      let u;
      for (u = a.length; u > 0; u--) {
        const d = a.charCodeAt(u - 1);
        if (d === 47 || d === 92) break;
      }
      l = a.substr(u);
    }
    const c = i.indexOf(l);
    return c !== -1 ? r[c] : null;
  };
  s.basenames = i, s.patterns = r, s.allBasenames = i;
  const o = t.filter(a => !a.basenames);
  return o.push(s), o;
}
var yEi,
  Ynl,
  SEi,
  kEi,
  ysf,
  Ssf,
  ksf,
  wsf,
  Csf,
  Tsf,
  Esf,
  Xnl,
  Qnl,
  t4e,
  WB = L({
    "glob.js"() {
      "use strict";

      E(), ho(), Xn(), JR(), hu(), Gl(), Ri(), Da(), yEi = "**", Ynl = "/", SEi = "[/\\\\]", kEi = "[^/\\\\]", ysf = /\//g, Ssf = /^\*\*\/\*\.[\w\.-]+$/, ksf = /^\*\*\/([\w\.-]+)\/?$/, wsf = /^{\*\*\/\*?[\w\.-]+\/?(,\*\*\/\*?[\w\.-]+\/?)*}$/, Csf = /^{\*\*\/\*?[\w\.-]+(\/(\*\*)?)?(,\*\*\/\*?[\w\.-]+(\/(\*\*)?)?)*}$/, Tsf = /^\*\*((\/[\w\.-]+)+)\/?$/, Esf = /^([\w\.-]+(\/[\w\.-]+)*)\/?$/, Xnl = new Mv(1e4), Qnl = function () {
        return !1;
      }, t4e = function () {
        return null;
      };
    }
  });
function Znl(t) {
  if (t.scheme !== Mt.vscodeNotebookCell) return;
  const e = t.fragment.indexOf("s");
  if (e < 0) return;
  const n = parseInt(t.fragment.substring(0, e).replace(Isf, ""), eil),
    i = P3(t.fragment.substring(e + 1)).toString();
  if (!isNaN(n)) return {
    handle: n,
    notebook: t.with({
      scheme: i,
      fragment: null
    })
  };
}
function Y3k(t, e) {
  const n = e.toString(eil),
    r = `${n.length < Drs.length ? Drs[n.length - 1] : "z"}${n}s${e2(Ar.fromString(t.scheme), !0, !0)}`;
  return t.with({
    scheme: Mt.vscodeNotebookCell,
    fragment: r
  });
}
function X3k(t) {
  if (t.scheme !== Mt.vscodeNotebookMetadata) return;
  const e = P3(t.fragment).toString();
  return t.with({
    scheme: e,
    fragment: null
  });
}
function Q3k(t) {
  const e = `${e2(Ar.fromString(t.scheme), !0, !0)}`;
  return t.with({
    scheme: Mt.vscodeNotebookMetadata,
    fragment: e
  });
}
function Jnl(t) {
  if (t.scheme !== Mt.vscodeNotebookCellOutput) return;
  const e = new URLSearchParams(t.query),
    n = e.get("openIn");
  if (!n) return;
  const i = e.get("outputId") ?? void 0,
    r = Znl(t.with({
      scheme: Mt.vscodeNotebookCell,
      query: null
    })),
    s = e.get("outputIndex") ? parseInt(e.get("outputIndex") || "", 10) : void 0;
  return {
    notebook: r ? r.notebook : t.with({
      scheme: e.get("notebookScheme") || Mt.file,
      fragment: null,
      query: null
    }),
    openIn: n,
    outputId: i,
    outputIndex: s,
    cellHandle: r?.handle,
    cellFragment: t.fragment
  };
}
var Mrs,
  Drs,
  Isf,
  eil,
  xsf,
  Nrs = L({
    "notebookDocumentService.js"() {
      "use strict";

      E(), za(), hu(), Yi(), Un(), kt(), Mrs = Qn("notebookDocumentService"), Drs = ["W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f"], Isf = new RegExp(`^[${Drs.join("")}]+`), eil = 7, xsf = class {
        constructor() {
          this._documents = new od();
        }
        getNotebook(t) {
          if (t.scheme === Mt.vscodeNotebookCell) {
            const e = Znl(t);
            if (e) {
              const n = this._documents.get(e.notebook);
              if (n) return n;
            }
          }
          if (t.scheme === Mt.vscodeNotebookCellOutput) {
            const e = Jnl(t);
            if (e) {
              const n = this._documents.get(e.notebook);
              if (n) return n;
            }
          }
          return this._documents.get(t);
        }
        addNotebookDocument(t) {
          this._documents.set(t.uri, t);
        }
        removeNotebookDocument(t) {
          this._documents.delete(t.uri);
        }
      }, Cn(Mrs, xsf, 1);
    }
  });
function Z3k(t, e, n, i = (r, s) => r === s) {
  const r = [];
  function s(l, c, u) {
    if (c === 0 && u.length === 0) return;
    const d = r[r.length - 1];
    d && d.start + d.deleteCount === l ? (d.deleteCount += c, d.toInsert.push(...u)) : r.push({
      start: l,
      deleteCount: c,
      toInsert: u
    });
  }
  let o = 0,
    a = 0;
  for (;;) {
    if (o === t.length) {
      s(o, 0, e.slice(a));
      break;
    }
    if (a === e.length) {
      s(o, t.length - o, []);
      break;
    }
    const l = t[o],
      c = e[a];
    if (i(l, c)) {
      o += 1, a += 1;
      continue;
    }
    n(c) ? (s(o, 1, []), o += 1) : (s(o, 0, [c]), a += 1);
  }
  return r;
}
function J3k(t) {
  const e = t;
  return !!((typeof e.include == "string" || tVt(e.include)) && (typeof e.exclude == "string" || tVt(e.exclude)));
}
function til(t) {
  return ["application/vnd.code.notebook.stdout", "application/vnd.code.notebook.stderr"].includes(t);
}
function eNk(t) {
  const e = [];
  let n = !1;
  for (const o of t) (e.length === 0 || n) && (e.push(o), n = !0);
  let i = tNk(e);
  const r = Ar.concat(e.map(o => Ar.wrap(o))),
    s = rNk(r);
  return i = i || s.byteLength !== r.byteLength, {
    data: s,
    didCompression: i
  };
}
function tNk(t) {
  let e = !1;
  return t.forEach((n, i) => {
    if (i === 0 || n.length < TEi.length) return;
    const r = t[i - 1],
      s = n.subarray(0, TEi.length);
    if (s[0] === Brs[0] && s[1] === Brs[1] && s[2] === Brs[2]) {
      const o = r.lastIndexOf(Fsf);
      if (o === -1) return;
      e = !0, t[i - 1] = r.subarray(0, o), t[i] = n.subarray(TEi.length);
    }
  }), e;
}
function nNk(t) {
  let e = t;
  do t = e, e = t.replace(/[^\n]\x08/gm, ""); while (e.length < t.length);
  return t;
}
function iNk(t) {
  for (t = t.replace(/\r+\n/gm, `
`); t.search(/\r[^$]/g) > -1;) {
    const e = t.match(/^(.*)\r+/m)[1];
    let n = t.match(/\r+(.*)$/m)[1];
    n = n + e.slice(n.length, e.length), t = t.replace(/\r+.*$/m, "\r").replace(/^.*\r/m, n);
  }
  return t;
}
function rNk(t) {
  return !t.buffer.includes(Bsf) && !t.buffer.includes(Usf) ? t : Ar.fromString(iNk(nNk(Osf.decode(t.buffer))));
}
var nil,
  Asf,
  Rsf,
  Psf,
  Ipe,
  iil,
  Msf,
  Dsf,
  Lrs,
  Wqe,
  Hxn,
  IP,
  ril,
  Ors,
  sil,
  RM,
  wEi,
  Nsf,
  sNk,
  oNk,
  CEi,
  Qb,
  Frs,
  oil,
  Lsf,
  Osf,
  TEi,
  Brs,
  Fsf,
  Bsf,
  Usf,
  oU = L({
    "notebookCommon.js"() {
      "use strict";

      E(), za(), WB(), PT(), tB(), Yi(), Ri(), Vi(), Nrs(), nil = "workbench.editor.notebook", Asf = "workbench.editor.notebookTextDiffEditor", Rsf = "workbench.editor.interactive", Psf = "workbench.editor.repl", Ipe = (t => (t[t.Markup = 1] = "Markup", t[t.Code = 2] = "Code", t))(Ipe || {}), iil = ["application/json", "application/javascript", "text/html", "image/svg+xml", Zk.latex, Zk.markdown, "image/png", "image/jpeg", Zk.text], Msf = [Zk.latex, Zk.markdown, "application/json", "text/html", "image/svg+xml", "image/png", "image/jpeg", Zk.text], Dsf = new Map([["ms-toolsai.jupyter", new Set(["jupyter-notebook", "interactive"])], ["ms-toolsai.jupyter-renderers", new Set(["jupyter-notebook", "interactive"])]]), Lrs = "_notAvailable", Wqe = (t => (t[t.Unconfirmed = 1] = "Unconfirmed", t[t.Pending = 2] = "Pending", t[t.Executing = 3] = "Executing", t))(Wqe || {}), Hxn = (t => (t[t.Unconfirmed = 1] = "Unconfirmed", t[t.Pending = 2] = "Pending", t[t.Executing = 3] = "Executing", t))(Hxn || {}), IP = (t => (t[t.ModelChange = 1] = "ModelChange", t[t.Move = 2] = "Move", t[t.ChangeCellLanguage = 5] = "ChangeCellLanguage", t[t.Initialize = 6] = "Initialize", t[t.ChangeCellMetadata = 7] = "ChangeCellMetadata", t[t.Output = 8] = "Output", t[t.OutputItem = 9] = "OutputItem", t[t.ChangeCellContent = 10] = "ChangeCellContent", t[t.ChangeDocumentMetadata = 11] = "ChangeDocumentMetadata", t[t.ChangeCellInternalMetadata = 12] = "ChangeCellInternalMetadata", t[t.ChangeCellMime = 13] = "ChangeCellMime", t[t.Unknown = 100] = "Unknown", t))(IP || {}), ril = (t => (t[t.Handle = 0] = "Handle", t[t.Index = 1] = "Index", t))(ril || {}), Ors = (t => (t[t.Replace = 1] = "Replace", t[t.Output = 2] = "Output", t[t.Metadata = 3] = "Metadata", t[t.CellLanguage = 4] = "CellLanguage", t[t.DocumentMetadata = 5] = "DocumentMetadata", t[t.Move = 6] = "Move", t[t.OutputItems = 7] = "OutputItems", t[t.PartialMetadata = 8] = "PartialMetadata", t[t.PartialInternalMetadata = 9] = "PartialInternalMetadata", t))(Ors || {}), (t => {
        t.scheme = Mt.vscodeNotebookMetadata;
        function e(i) {
          return Q3k(i);
        }
        t.generate = e;
        function n(i) {
          return X3k(i);
        }
        t.parse = n;
      })(sil || (sil = {})), (t => {
        t.scheme = Mt.vscodeNotebookCell;
        function e(l, c) {
          return Y3k(l, c);
        }
        t.generate = e;
        function n(l) {
          return Znl(l);
        }
        t.parse = n;
        function i(l, c) {
          return l.with({
            scheme: Mt.vscodeNotebookCellOutput,
            query: new URLSearchParams({
              openIn: "editor",
              outputId: c ?? "",
              notebookScheme: l.scheme !== Mt.file ? l.scheme : ""
            }).toString()
          });
        }
        t.generateCellOutputUriWithId = i;
        function r(l, c, u) {
          return l.with({
            scheme: Mt.vscodeNotebookCellOutput,
            fragment: c.fragment,
            query: new URLSearchParams({
              openIn: "notebook",
              outputIndex: String(u)
            }).toString()
          });
        }
        t.generateCellOutputUriWithIndex = r;
        function s(l) {
          return Jnl(l);
        }
        t.parseCellOutputUri = s;
        function o(l, c, u) {
          return t.generate(l, c).with({
            scheme: u
          });
        }
        t.generateCellPropertyUri = o;
        function a(l, c) {
          if (l.scheme === c) return t.parse(l.with({
            scheme: t.scheme
          }));
        }
        t.parseCellPropertyUri = a;
      })(RM || (RM = {})), wEi = t => La ? t.replace(/\//g, "\\") : t, Nsf = class {
        constructor(t = [], e = iil) {
          this.defaultOrder = e, this.order = [...new Set(t)].map(n => ({
            pattern: n,
            matches: ACe(wEi(n))
          }));
        }
        sort(t) {
          const e = new Map(ip.map(t, i => [i, wEi(i)]));
          let n = [];
          for (const {
            matches: i
          } of this.order) for (const [r, s] of e) if (i(s)) {
            n.push(r), e.delete(r);
            break;
          }
          return e.size && (n = n.concat([...e.keys()].sort((i, r) => this.defaultOrder.indexOf(i) - this.defaultOrder.indexOf(r)))), n;
        }
        prioritize(t, e) {
          const n = this.findIndex(t);
          if (n === -1) {
            this.order.unshift({
              pattern: t,
              matches: ACe(wEi(t))
            });
            return;
          }
          const i = new Set(e.map(s => this.findIndex(s, n)));
          i.delete(-1);
          const r = Array.from(i).sort();
          this.order.splice(n + 1, 0, ...r.map(s => this.order[s]));
          for (let s = r.length - 1; s >= 0; s--) this.order.splice(r[s], 1);
        }
        toArray() {
          return this.order.map(t => t.pattern);
        }
        findIndex(t, e = this.order.length) {
          const n = wEi(t);
          for (let i = 0; i < e; i++) if (this.order[i].matches(n)) return i;
          return -1;
        }
      }, sNk = new pn("notebookEditorCursorAtBoundary", "none"), oNk = new pn("notebookEditorCursorAtLineBoundary", "none"), CEi = (t => (t.default = "default", t.option = "option", t))(CEi || {}), Qb = {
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
      }, Frs = (t => (t[t.Left = 1] = "Left", t[t.Right = 2] = "Right", t))(Frs || {}), oil = class wso {
        static create(e, n) {
          return `${wso._prefix}${e}/${n ?? e}`;
        }
        static parse(e) {
          if (e.startsWith(wso._prefix)) {
            const n = e.substring(wso._prefix.length).split("/");
            if (n.length === 2) return {
              notebookType: n[0],
              viewType: n[1]
            };
          }
        }
      }, oil._prefix = "notebook/", Lsf = oil, Osf = new TextDecoder(), TEi = "\x1B[A", Brs = TEi.split("").map(t => t.charCodeAt(0)), Fsf = 10, Bsf = 8, Usf = 13;
    }
  }),
  zae,
  _at,
  Gqe = L({
    "notebookService.js"() {
      "use strict";

      E(), kt(), zae = Qn("notebookService"), _at = class {
        constructor(t, e, n) {
          this.viewType = t, this.serializer = e, this.extensionData = n;
        }
      };
    }
  }),
  jsf = {};
fa(jsf, {
  IAIService: () => Ql
});
var Ql,
  jc = L({
    "aiService.js"() {
      "use strict";

      E(), kt(), Ql = Qn("aiService");
    }
  }),
  ail,
  aU,
  Urs,
  n4e = L({
    "cmdKStateService.js"() {
      "use strict";

      E(), qt(), kt(), Ve(), Un(), Vi(), ail = new pn("editcontextbarcursor", !1), aU = Qn("cmdKStateService"), Urs = class extends at {
        constructor(t) {
          super(), this.contextKeyService = t, this._onDiffAttachmentChanged = this._register(new Ze()), this.onDiffAttachmentChanged = this._onDiffAttachmentChanged.event, this._onPromptBarAdded = this._register(new Ze()), this.onPromptBarAdded = this._onPromptBarAdded.event, this._onPromptBarRemoved = this._register(new Ze()), this.onPromptBarRemoved = this._onPromptBarRemoved.event, this._onPropertyChanged = this._register(new Ze()), this.onPropertyChanged = this._onPropertyChanged.event, this._onDataPropertyChanged = this._register(new Ze()), this.onDataPropertyChanged = this._onDataPropertyChanged.event, this._promptBars = [], this._editPromptBarContextKey = ail.bindTo(this.contextKeyService);
        }
        getPromptBars() {
          return this._promptBars;
        }
        addPromptBar(t) {
          this._promptBars.push(t), this._onPromptBarAdded.fire(t), this._promptBars.length === 1 && this._editPromptBarContextKey.set(!0);
        }
        getPromptBar(t) {
          return this._promptBars.find(e => e.id === t);
        }
        getPromptBarByDiffId(t) {
          return this._promptBars.find(e => e.diffId === t);
        }
        updatePromptBar(t, e, n) {
          const i = this.getPromptBar(t);
          i && (i[e] = n, e === "diffId" && this._onDiffAttachmentChanged.fire(i), this._onPropertyChanged.fire({
            promptBar: i,
            key: e
          }));
        }
        updatePromptBarData(t, e) {
          const n = this.getPromptBar(t);
          if (n) {
            Object.assign(n.data, e);
            for (const i of Object.keys(e)) this._onDataPropertyChanged.fire({
              promptBar: n,
              key: i
            });
            n.forceRerenderInputBox++, this._onPropertyChanged.fire({
              promptBar: n,
              key: "forceRerenderInputBox"
            });
          }
        }
        appendChatResponse(t, e) {
          const n = this.getPromptBar(t);
          n && (n.chatResponse = n.chatResponse ? n.chatResponse + e : e, this._onPropertyChanged.fire({
            promptBar: n,
            key: "chatResponse"
          }));
        }
        appendDataSelection(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selections.push(e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selections"
          }));
        }
        removeDataSelection(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selections.splice(e, 1), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selections"
          }));
        }
        appendDataCommit(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedCommits ??= [], n.data.selectedCommits?.push(e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedCommits"
          }));
        }
        removeDataCommit(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedCommits?.splice(e, 1), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedCommits"
          }));
        }
        appendDataDoc(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedDocs ??= [], n.data.selectedDocs.push(e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedDocs"
          }));
        }
        removeDataDoc(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedDocs = n.data.selectedDocs?.filter(i => i.docId !== e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedDocs"
          }));
        }
        appendDataLink(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedLinks ??= [], n.data.selectedLinks.push(e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedLinks"
          }));
        }
        removeDataLink(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.selectedLinks = n.data.selectedLinks?.filter(i => i.uuid !== e), this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "selectedLinks"
          }));
        }
        setDataImage(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.images = e ? [e] : [], this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "images"
          }));
        }
        updateDataInitText(t, e) {
          const n = this.getPromptBar(t);
          n && (n.data.initText = e, this._onDataPropertyChanged.fire({
            promptBar: n,
            key: "initText"
          }));
        }
        prependPreviousStructuredTextsNewestFirst(t, e) {
          const n = this.getPromptBar(t);
          n && (n.previousStructuredTextsNewestFirst = [...e, ...n.previousStructuredTextsNewestFirst], this._onPropertyChanged.fire({
            promptBar: n,
            key: "previousStructuredTextsNewestFirst"
          }));
        }
        removePromptBar(t) {
          const e = this._promptBars.findIndex(n => n.id === t);
          if (e !== -1) {
            const n = this._promptBars[e];
            this._promptBars.splice(e, 1), this._promptBars.length === 0 && this._editPromptBarContextKey.set(!1), this._onPromptBarRemoved.fire(n);
          }
        }
        replacePromptBar(t) {
          const e = this._promptBars.findIndex(n => n.id === t.id);
          e !== -1 ? this._promptBars[e] = t : this._promptBars.push(t);
        }
      }, Urs = Ae([F(0, Dr)], Urs), Cn(aU, Urs, 0);
    }
  });
function Wxn(t) {
  const e = t;
  return ppd(e.setEncoding, e.getEncoding, e.save, e.revert, e.isDirty, e.getLanguageId);
}
function aNk(t) {
  let e = !1;
  return {
    read() {
      return e ? null : (e = !0, t);
    }
  };
}
function lNk(t) {
  if (!(typeof t > "u")) return typeof t == "string" ? Ar.fromString(t) : {
    read: () => {
      const e = t.read();
      return typeof e == "string" ? Ar.fromString(e) : null;
    }
  };
}
var lv,
  jrs,
  y_ = L({
    "textfiles.js"() {
      "use strict";

      E(), fs(), kt(), za(), Eo(), lv = Qn("textFileService"), jrs = class extends vA {
        constructor(t, e, n) {
          super(t, 10), this.textFileOperationResult = e, this.options = n;
        }
        static isTextFileOperationError(t) {
          return t instanceof Error && !G0(t.textFileOperationResult);
        }
      };
    }
  }),
  bat,
  EEi = L({
    "genericUndoRedoElement.js"() {
      "use strict";

      E(), bat = class {
        constructor(t, e, n, i, r) {
          this.label = t, this.code = e, this.resource = n, this.undos = [], this.redos = [], this.confirmBeforeUndo = !1, this.undos.push(i), this.redos.push(r);
        }
        get type() {
          return 0;
        }
        async undo() {
          for (let t = this.undos.length - 1; t >= 0; t--) {
            const e = this.undos[t],
              n = e();
            n instanceof Promise && (await n);
          }
        }
        async redo() {
          for (let t = 0; t < this.redos.length; t++) {
            const e = this.redos[t],
              n = e();
            n instanceof Promise && (await n);
          }
        }
        rebase(t, e, n, i, r, s, o, a) {}
      };
    }
  });
function cNk(t) {
  return {
    ...t,
    uri: st.revive(t.uri),
    originalLineTokens: t.originalLineTokens ? t.originalLineTokens.map(e => ({
      ...e,
      tokens: new Uint32Array(e.tokens.buffer)
    })) : void 0
  };
}
function uNk(t) {
  return t < 200 ? "lt_200" : t < 1e3 ? "lt_1k" : t < 5e3 ? "lt_5k" : "gte_5k";
}
function dNk(t, e, n) {
  return t && dm(e, n);
}
function hNk(t, e, n, i) {
  const r = [];
  for (const s of t) if (e > s.addedRange.endLineNumberExclusive) r.push(s);else if (n < s.addedRange.startLineNumber - 1) r.push(i === 0 ? s : {
    ...s,
    removedLinesOriginalRange: lil(s.removedLinesOriginalRange, i),
    addedRange: lil(s.addedRange, i),
    ...(s.indentation ? {
      indentation: {
        ...s.indentation,
        range: lil(s.indentation.range, i)
      }
    } : {})
  });else return;
  return r;
}
function lil(t, e) {
  return new md(t.startLineNumber + e, t.endLineNumberExclusive + e);
}
function pNk(t, e) {
  return t.endLineNumberExclusive <= e.startLineNumber ? 2 : t.startLineNumber > e.endLineNumber ? 0 : 1;
}
function $sf(t, e, n, i, r) {
  const s = (n ? lpe.getLegacy() : lpe.getDefault()).computeDiff(t, e, {
    ignoreTrimWhitespace: !1,
    maxComputationTimeMs: 200,
    computeMoves: !1,
    onlyCareAboutPrefixOfOriginalLines: !n,
    shouldGracefullyFallBackOnTimeout: !n
  });
  let o = s.changes;
  s.hitTimeout && (console.warn("diff computation quit early, not sure what to do here"), o = [new O8(new md(1, t.length + 1), new md(1, e.length + 1), void 0)]);
  const a = [];
  let l = [];
  for (const h of o) if (h.modified.endLineNumberExclusive === e.length + 1 && !n) {
    if (l = t.slice(h.original.startLineNumber - 1, h.original.endLineNumberExclusive - 1), h.modified.isEmpty) continue;
    a.push({
      removedTextLines: [],
      removedLinesOriginalRange: new md(h.original.startLineNumber, h.original.startLineNumber),
      addedRange: h.modified,
      relativeInnerChanges: void 0,
      removedLinesMetaData: [],
      addedLinesMetaData: Array(h.modified.endLineNumberExclusive - h.modified.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      })
    });
  } else {
    const p = mNk(t, e, h);
    a.push({
      removedTextLines: t.slice(h.original.startLineNumber - 1, h.original.endLineNumberExclusive - 1),
      removedLinesOriginalRange: h.original,
      addedRange: h.modified,
      relativeInnerChanges: h.innerChanges?.map(f => ({
        originalRange: f.originalRange.delta(-h.original.startLineNumber + 1),
        modifiedRange: f.modifiedRange.delta(-h.modified.startLineNumber + 1)
      })),
      indentation: p,
      removedLinesMetaData: Array(h.original.endLineNumberExclusive - h.original.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      }),
      addedLinesMetaData: Array(h.modified.endLineNumberExclusive - h.modified.startLineNumber).fill({
        composerGenerationID: i,
        toolCallID: r
      })
    });
  }
  const c = [...e, ...l];
  let u,
    d = new md(1, 1);
  return l.length > 0 && (u = e.length + 1, d = new md(e.length + 1, e.length + 1 + l.length)), {
    newFullRangeTextLines: c,
    changes: a,
    activeLine: u,
    pendingRange: d
  };
}