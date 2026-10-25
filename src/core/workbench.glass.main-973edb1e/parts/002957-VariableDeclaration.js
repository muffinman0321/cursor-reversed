var A1_,
  R1_,
  Eee,
  Kkc,
  Ykc,
  Xkc,
  P1_,
  Qkc,
  M1_,
  D1_ = L({
    "workspace-search-panel.react.js"() {
      "use strict";

      E(), Rt(), nf(), CR(), Ve(), Ri(), Da(), R6n(), Av(), fnn(), k1(), Uk(), Yn(), ax(), $xt(), Ky_(), lYC(), T1_(), hYC(), A1_ = {
        "--ui-file-tree-row-height": "glass-1xk1ogv",
        $$css: !0
      }, R1_ = {
        "--ui-file-tree-row-gap": "glass-10kbeb6",
        $$css: !0
      }, Eee = {
        panel: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          k7Eaqz: "glass-euugli",
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-1wd3ewq",
          "--file-tab-search-panel-horizontal-padding": "glass-5kshz9",
          "--file-tab-search-panel-content-inset": "glass-oeu1a8",
          "--file-tab-search-panel-search-actions-right-inset": "glass-122e8wt",
          "--file-tab-search-panel-search-actions-width": "glass-a7hkaz",
          "--file-tab-search-panel-search-actions-width-with-clear": "glass-m41qua",
          "--file-tab-search-panel-trailing-action": "glass-1fnjh5v",
          "--file-tab-search-panel-replace-actions-width": "glass-13rt8lx",
          $$css: !0
        },
        rowHeight: t => [A1_, {
          "--x---ui-file-tree-row-height": `${t}px` != null ? `${t}px` : void 0
        }],
        rowGap: t => [R1_, {
          "--x---ui-file-tree-row-gap": `${t}px` != null ? `${t}px` : void 0
        }],
        inputRoot: {
          kzqmXN: "glass-h8yej3",
          kLZC3w: "glass-2kampu",
          kBCPoo: "glass-15nuqqu",
          kL6WhQ: "glass-1jfuf7k",
          kGJrpR: "glass-19smxde",
          kaIpWk: "glass-1043rbw",
          kMwMTN: "glass-1rdm5kk",
          $$css: !0
        },
        replaceInputRoot: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          k7Eaqz: "glass-euugli",
          $$css: !0
        },
        inputTextarea: {
          "--cursor-placeholder-opacity": "glass-1air3mv",
          kGuDYH: "glass-11wthnw",
          kjBf7l: "glass-1uczgqu",
          k8Qsv1: "glass-qe54s2",
          kH8XJS: "glass-7xwk5j",
          $$css: !0
        },
        searchTextarea: {
          kwRFfy: "glass-16ymxtb",
          $$css: !0
        },
        inputAddon: {
          kMwMTN: "glass-19aaqeu",
          kZKoxP: "glass-1a6rlst",
          kAzted: "glass-4jlmx6",
          keoZOQ: "glass-u4j5zy",
          $$css: !0
        },
        searchInputIcon: {
          "--icon-size": "glass-3uxjpp",
          $$css: !0
        },
        replaceTextarea: {
          kwRFfy: "glass-1qz2z8q",
          $$css: !0
        },
        treeChevronIcon: {
          "--icon-size": "glass-13kiu2a",
          $$css: !0
        }
      }, Kkc = 12, Ykc = 24, Xkc = 2, P1_ = 4, Qkc = 5, M1_ = 250;
    }
  });
import { c as Zkc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as SYC, useState as Jkc, useSyncExternalStore as kYC } from "./react-runtime/react/esm-index-production.js";
import { jsx as I7, Fragment as wYC, jsxs as hXe } from "./react-runtime/react/esm-jsx-runtime-production.js";
function CYC(t) {
  const e = Zkc(4);
  let n;
  e[0] !== t ? (n = o => {
    const a = t.onDidChange(o);
    return () => a.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  return e[2] !== t.session ? (r = () => t.session, e[2] = t.session, e[3] = r) : r = e[3], kYC(i, r);
}
function TYC(t) {
  const e = Zkc(4),
    {
      workspace: n
    } = _f(),
    i = ji(n, Bxt),
    [r, s] = Jkc(EYC),
    [o, a] = Jkc(t);
  o !== t && (a(t), r.size > 0 && s(new Map()));
  let l, c;
  return e[0] !== t || e[1] !== i ? (l = () => {
    if (!t) return;
    let u = !1;
    const d = () => {
      if (u) return;
      const f = new Map();
      for (const g of t.groups) for (const _ of g.children) f.set(_.id, IYC(g, _));
      s(f);
    };
    (async () => {
      try {
        await Promise.all(t.groups.map(f => i.resolveWith(f)));
      } catch {}
      d();
    })();
    const p = t.onDidChangeReferenceRange(() => d());
    return () => {
      u = !0, p.dispose();
    };
  }, c = [t, i], e[0] = t, e[1] = i, e[2] = l, e[3] = c) : (l = e[2], c = e[3]), SYC(l, c), r;
}
function EYC() {
  return new Map();
}
function IYC(t, e) {
  const n = t.getPreview(e);
  if (!n) return hBs;
  const i = n.preview(e.range);
  if (!i) return hBs;
  const {
      value: r,
      highlight: s
    } = i,
    o = s.start,
    a = Math.max(o, s.end);
  let l = Math.max(0, o - e0c),
    c = Math.min(r.length, l + t0c);
  c < a && (c = Math.min(r.length, a + e0c), l = Math.max(0, c - t0c));
  const u = r.slice(l, o),
    d = r.slice(o, a),
    h = r.slice(a, c);
  return {
    leading: u,
    match: d,
    trailing: h,
    hasLeadingEllipsis: l > 0 && l < o,
    hasTrailingEllipsis: c < r.length
  };
}
function xYC(t) {
  const e = t.range,
    n = e.endLineNumber === e.startLineNumber ? Math.max(e.endColumn, e.startColumn + 1) : Math.max(1, e.endColumn),
    i = new zt(e.startLineNumber, e.startColumn, e.endLineNumber, n);
  return {
    uriString: t.uri.toString(),
    selection: {
      startLineNumber: i.startLineNumber,
      startColumn: i.startColumn,
      endLineNumber: i.endLineNumber,
      endColumn: i.endColumn
    }
  };
}
function AYC({
  kind: t,
  totalReferences: e,
  fileCount: n
}) {
  const i = t === "implementations" ? e === 1 ? "implementation" : "implementations" : e === 1 ? "reference" : "references";
  return e === 0 ? `No ${i} found` : `${e} ${i} in ${n} ${n === 1 ? "file" : "files"}`;
}
function RYC(t) {
  const e = Zkc(71),
    {
      activeFilePath: n,
      onClear: i,
      onOpenReference: r
    } = t,
    {
      workspace: s
    } = _f(),
    o = ji(s, RDn),
    a = CYC(o),
    l = ji(s, J_),
    c = a?.state === "loaded" ? a.model : void 0,
    u = TYC(c),
    d = a ? `${a.query.kind}|${a.query.uriString}|${a.query.position.lineNumber}:${a.query.position.column}` : "",
    [h, p] = rYC(d);
  let f;
  e: {
    if (!c) {
      let ge;
      e[0] === Symbol.for("react.memo_cache_sentinel") ? (ge = [], e[0] = ge) : ge = e[0], f = ge;
      break e;
    }
    let be;
    if (e[1] !== c.groups || e[2] !== l) {
      be = [];
      for (const ge of c.groups) {
        const _e = ge.uri.toString(),
          Ee = ge.children;
        Ee.length !== 0 && be.push({
          group: ge,
          uriString: _e,
          displayPath: tYC(ge.uri, l),
          children: Ee
        });
      }
      e[1] = c.groups, e[2] = l, e[3] = be;
    } else be = e[3];
    f = be;
  }
  const g = f,
    [_, b] = Jkc(null);
  let y;
  e[4] !== h || e[5] !== g ? (y = {
    visibleGroups: g,
    collapsedFiles: h
  }, e[4] = h, e[5] = g, e[6] = y) : y = e[6];
  const S = y;
  let k;
  e[7] !== S || e[8] !== _ ? (k = {
    scroller: _,
    fadeSizePx: L1_,
    contentKey: S
  }, e[7] = S, e[8] = _, e[9] = k) : k = e[9];
  const {
    maskStyle: w
  } = DLr(k);
  let T;
  e[10] !== p ? (T = be => {
    const ge = be.currentTarget.dataset.uriString;
    ge && p(_e => ({
      ..._e,
      [ge]: !_e[ge]
    }));
  }, e[10] = p, e[11] = T) : T = e[11];
  const I = T;
  let A;
  e[12] !== r || e[13] !== g ? (A = be => {
    const ge = Number(be.currentTarget.dataset.groupIndex),
      _e = Number(be.currentTarget.dataset.matchIndex),
      ye = g[ge]?.children[_e];
    ye && r(xYC(ye), be);
  }, e[12] = r, e[13] = g, e[14] = A) : A = e[14];
  const P = A;
  let M;
  e[15] !== o ? (M = () => {
    o.refresh();
  }, e[15] = o, e[16] = M) : M = e[16];
  const N = M,
    O = a?.query.kind === "implementations" ? "Implementations" : "References";
  let U;
  e: {
    if (!a) {
      U = "";
      break e;
    }
    if (a.state === "loading") {
      U = "Searching\u2026";
      break e;
    }
    if (a.state === "error") {
      U = a.error;
      break e;
    }
    let be;
    e[17] !== a.model.references.length || e[18] !== a.query.kind || e[19] !== g.length ? (be = AYC({
      kind: a.query.kind,
      totalReferences: a.model.references.length,
      fileCount: g.length
    }), e[17] = a.model.references.length, e[18] = a.query.kind, e[19] = g.length, e[20] = be) : be = e[20], U = be;
  }
  const j = U,
    $ = a?.query.word,
    H = a?.state === "error",
    W = a?.query.kind === "implementations" ? "Refresh implementations" : "Refresh references";
  let z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (z = Ma(_ji.panel, _ji.rowHeight(m3e.rowHeightPx)), e[21] = z) : z = e[21];
  const K = $ ? `${O} to '${$}'` : O;
  let G;
  e[22] === Symbol.for("react.memo_cache_sentinel") ? (G = {
    className: "glass-1lliihq glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1ghz6dp glass-b3r6kr glass-lyipyv glass-uxw1ft"
  }, e[22] = G) : G = e[22];
  let Y;
  e[23] !== $ ? (Y = $ ? hXe(wYC, {
    children: [" to ", I7("span", {
      className: "glass-19aaqeu glass-1yl5bsf",
      children: $
    })]
  }) : null, e[23] = $, e[24] = Y) : Y = e[24];
  let Q;
  e[25] !== O || e[26] !== Y ? (Q = hXe(Jt, {
    as: "p",
    className: G.className,
    color: "tertiary",
    size: "sm",
    children: [O, Y]
  }), e[25] = O, e[26] = Y, e[27] = Q) : Q = e[27];
  let X;
  e[28] !== W ? (X = I7(to, {
    title: W
  }), e[28] = W, e[29] = X) : X = e[29];
  const ee = !a || a.state === "loading";
  let te;
  e[30] !== N || e[31] !== W || e[32] !== ee ? (te = I7(co, {
    size: "sm",
    "aria-label": W,
    disabled: ee,
    icon: "arrow-cw",
    onClick: N
  }), e[30] = N, e[31] = W, e[32] = ee, e[33] = te) : te = e[33];
  let ie;
  e[34] !== X || e[35] !== te ? (ie = I7(Cs, {
    content: X,
    placement: "bottom",
    children: te
  }), e[34] = X, e[35] = te, e[36] = ie) : ie = e[36];
  let re;
  e[37] === Symbol.for("react.memo_cache_sentinel") ? (re = I7(to, {
    title: "Close"
  }), e[37] = re) : re = e[37];
  let se;
  e[38] !== i ? (se = I7(Cs, {
    content: re,
    placement: "bottom",
    children: I7(co, {
      size: "sm",
      "aria-label": "Close references",
      icon: "close",
      onClick: i
    })
  }), e[38] = i, e[39] = se) : se = e[39];
  let oe;
  e[40] !== ie || e[41] !== se ? (oe = hXe("div", {
    className: "glass-78zum5 glass-2lah0s glass-6s0dn4 glass-11twubx glass-16gtfvg",
    children: [ie, se]
  }), e[40] = ie, e[41] = se, e[42] = oe) : oe = e[42];
  let le;
  e[43] !== Q || e[44] !== oe ? (le = hXe("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-euugli",
    children: [Q, oe]
  }), e[43] = Q, e[44] = oe, e[45] = le) : le = e[45];
  let ce;
  e[46] !== H || e[47] !== j || e[48] !== a ? (ce = a && I7(Jt, {
    as: "p",
    className: "glass-1ghz6dp glass-b3r6kr glass-lyipyv glass-uxw1ft",
    color: H ? "red" : "tertiary",
    size: "sm",
    children: j
  }), e[46] = H, e[47] = j, e[48] = a, e[49] = ce) : ce = e[49];
  let ae;
  e[50] !== le || e[51] !== ce || e[52] !== K ? (ae = hXe("div", {
    className: "glass-78zum5 glass-dt5ytf glass-2lah0s glass-11twubx glass-1ghz6dp glass-13ly8rp glass-1yxiud8 glass-1rgtt3y glass-yab65l glass-euugli",
    title: K,
    children: [le, ce]
  }), e[50] = le, e[51] = ce, e[52] = K, e[53] = ae) : ae = e[53];
  const de = !g.length || void 0;
  let ue;
  e[54] !== w || e[55] !== g.length ? (ue = Ma(_ji.results, !g.length && _ji.resultsEmpty, w), e[54] = w, e[55] = g.length, e[56] = ue) : ue = e[56];
  let pe;
  e[57] !== n || e[58] !== h || e[59] !== P || e[60] !== I || e[61] !== u || e[62] !== g ? (pe = g.map((be, ge) => {
    const _e = h[be.uriString] ?? !1,
      {
        fileName: Ee,
        directoryPath: ye
      } = x1_(be.displayPath);
    return hXe("div", {
      children: [I7("div", {
        className: "glass-78zum5 glass-6s0dn4 glass-137clkk glass-euugli glass-h8yej3 glass-1e1y6u3 glass-akmy3e",
        children: hXe("button", {
          "data-uri-string": be.uriString,
          className: "glass-78zum5 glass-6s0dn4 glass-11twubx glass-1gq4xhb glass-uxw1ft glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1rea2x4 glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1gnnqk1 glass-jbqb8w glass-1k4cjvf glass-jb2p0i glass-4gjf66 glass-19aaqeu glass-dpxx8g glass-1xpa7k glass-11wthnw glass-1evy7pa glass-1ypdohk",
          onClick: I,
          type: "button",
          children: [I7("span", {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-1c4vz4f glass-1wkpsv1 glass-w4jnvo glass-t4ypqs glass-1l4yu9x glass-1qx5ct2 glass-9f619 glass-1lbmi28",
            children: I7($t, {
              name: _e ? "chevron-right" : "chevron-down",
              size: 10
            })
          }), I7("span", {
            className: "glass-78zum5 glass-6s0dn4 glass-l56j7k glass-2lah0s glass-1c4vz4f glass-1wpsl4u glass-1kky2od glass-15kz4h8 glass-i51sqy glass-lup9mm glass-b3r6kr glass-9f619",
            children: I7(I4, {
              name: be.displayPath
            })
          }), hXe("span", {
            title: be.displayPath,
            className: "glass-78zum5 glass-1pha0wt glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-11twubx glass-euugli glass-b3r6kr",
            children: [I7("span", {
              className: "glass-2lah0s",
              children: Ee
            }), ye && I7("span", {
              title: ye,
              className: "glass-euugli glass-b3r6kr glass-lyipyv glass-4b2ntj",
              children: ye
            })]
          }), I7("span", {
            className: "glass-4b2ntj glass-8x9d4c glass-l010v5 glass-2lah0s glass-3nfvp2 glass-6s0dn4 glass-l56j7k glass-16xo4sp glass-mix8c7 glass-exx8yu glass-g31tg3 glass-18d9i69 glass-43mhey glass-1i4c3av glass-flfp0o glass-y5h43f glass-ss6m8b",
            children: be.children.length
          })]
        })
      }), !_e && be.children.map((Te, Ce) => {
        const De = u.get(Te.id) ?? hBs,
          Re = n === be.uriString;
        return I7("div", {
          "data-active": Re || void 0,
          className: "glass-78zum5 glass-6s0dn4 glass-137clkk glass-euugli glass-h8yej3 glass-1e1y6u3 glass-akmy3e",
          children: I7("button", {
            "data-group-index": ge,
            className: "glass-78zum5 glass-6s0dn4 glass-1gq4xhb glass-uxw1ft glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-1rea2x4 glass-jyslct glass-c342km glass-ng3xce glass-1r7ld26 glass-1gnnqk1 glass-jbqb8w glass-1k4cjvf glass-jb2p0i glass-4gjf66 glass-19aaqeu glass-dpxx8g glass-1xpa7k glass-11wthnw glass-1evy7pa glass-1ypdohk glass-1h3bj18 glass-11twubx",
            "data-match-index": Ce,
            onClick: P,
            type: "button",
            children: hXe("span", {
              className: "glass-uxw1ft glass-b3r6kr glass-lyipyv glass-euugli",
              title: `${De.leading}${De.match}${De.trailing}`.trim(),
              children: [De.hasLeadingEllipsis && I7("span", {
                "aria-hidden": "true",
                children: "\u2026"
              }), De.leading && I7("span", {
                children: De.leading
              }), I7("span", {
                className: "glass-t0halc glass-1bl94mz glass-1heor9g",
                children: De.match
              }), De.trailing && I7("span", {
                children: De.trailing
              }), De.hasTrailingEllipsis && I7("span", {
                "aria-hidden": "true",
                children: "\u2026"
              })]
            })
          })
        }, Te.id);
      })]
    }, be.uriString);
  }), e[57] = n, e[58] = h, e[59] = P, e[60] = I, e[61] = u, e[62] = g, e[63] = pe) : pe = e[63];
  let me;
  e[64] !== de || e[65] !== ue || e[66] !== pe ? (me = I7("div", {
    "data-empty": de,
    ref: b,
    ...ue,
    children: pe
  }), e[64] = de, e[65] = ue, e[66] = pe, e[67] = me) : me = e[67];
  let fe;
  return e[68] !== ae || e[69] !== me ? (fe = hXe("div", {
    "data-component": "file-tab-references-panel",
    ...z,
    children: [ae, me]
  }), e[68] = ae, e[69] = me, e[70] = fe) : fe = e[70], fe;
}
var N1_,
  _ji,
  e0c,
  t0c,
  L1_,
  hBs,
  PYC = L({
    "workspace-references-panel.react.js"() {
      "use strict";

      E(), QXt(), Rt(), nf(), Js(), Sd(), fnn(), Yn(), s3i(), nYC(), Xg(), sYC(), D1_(), N1_ = {
        "--ui-file-tree-row-height": "glass-1xk1ogv",
        $$css: !0
      }, _ji = {
        panel: {
          k1xSpc: "glass-78zum5",
          kXwgrk: "glass-dt5ytf",
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          k7Eaqz: "glass-euugli",
          kWkggS: "glass-jbqb8w",
          kMwMTN: "glass-1wd3ewq",
          $$css: !0
        },
        rowHeight: t => [N1_, {
          "--x---ui-file-tree-row-height": `${t}px` != null ? `${t}px` : void 0
        }],
        results: {
          kzQI83: "glass-1iyjqo2",
          kmuXW: "glass-s83m0k",
          kCS8Yb: "glass-1t1x2f9",
          kAzted: "glass-2lwn1j",
          kORKVm: "glass-1odjw0f",
          kLKAdn: "glass-493x5y",
          kpe85a: "glass-g31tg3",
          kGO01o: "glass-cnij5n",
          kE3dHu: "glass-43mhey",
          $$css: !0
        },
        resultsEmpty: {
          kLKAdn: "glass-exx8yu",
          kGO01o: "glass-18d9i69",
          $$css: !0
        }
      }, e0c = 28, t0c = 96, L1_ = 12, hBs = {
        leading: "",
        match: "",
        trailing: "",
        hasLeadingEllipsis: !1,
        hasTrailingEllipsis: !1
      };
    }
  });
function MYC(t) {
  if (typeof t == "string" && t.length > 0) return t;
  if (t !== null && typeof t == "object" && "query" in t) {
    const e = t.query;
    if (typeof e == "string" && e.length > 0) return e;
  }
}
function DYC(t) {
  n0c = typeof t == "string" && t.length > 0 ? t : void 0;
}
function NYC() {
  const t = n0c;
  return n0c = void 0, t;
}
function LYC(t, e, n) {
  for (const i of [t, e, n]) if (typeof i == "string" && i.length > 0) return i;
}
var n0c,
  O1_ = L({
    "workspace-search-seed.js"() {
      "use strict";

      E();
    }
  });
import { c as i0c } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { memo as OYC, useCallback as wT, useEffect as F1_, useLayoutEffect as bji, useMemo as yji, useRef as yMt, useState as vnn, useSyncExternalStore as pBs } from "./react-runtime/react/esm-index-production.js";
import { jsx as f3e, jsxs as mBs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function FYC(t) {
  return Number.isFinite(t) ? R1(t, b9n, vji) : Gkc;
}
function BYC(t) {
  if (t) return {
    startLineNumber: t.lineNumber,
    startColumn: t.startColumn,
    endLineNumber: t.endLineNumber,
    endColumn: t.endLineNumber === t.lineNumber ? Math.max(t.endColumn, t.startColumn + 1) : Math.max(1, t.endColumn)
  };
}
function UYC({
  sidebarMode: t,
  isSidebarExpanded: e,
  isSearchInputFocused: n
}) {
  return t === "search" && e && n;
}
function jYC({
  sidebarMode: t,
  isSidebarExpanded: e,
  isSearchInputFocused: n
}) {
  return t === "search" && e && !n;
}
function $YC(t) {
  return gBs.add(t), () => {
    gBs.delete(t);
  };
}
function B1_(t, e, n) {
  let i = fBs.get(t);
  i || (i = new Map(), fBs.set(t, i)), n ? i.set(e, n) : i.delete(e);
}
function U1_() {
  for (const t of [...gBs]) t();
}
function HYC(t, e, n) {
  const i = i0c(5);
  let r, s;
  i[0] !== n || i[1] !== e || i[2] !== t ? (r = () => (B1_(t, e, n), U1_(), () => {
    B1_(t, e, void 0), U1_();
  }), s = [t, e, n], i[0] = n, i[1] = e, i[2] = t, i[3] = r, i[4] = s) : (r = i[3], s = i[4]), bji(r, s);
}
function WYC(t, e) {
  const n = wT(() => fBs.get(t)?.get(e), [t, e]),
    i = pBs($YC, n),
    r = yMt(i);
  return bji(() => {
    i !== void 0 && (r.current = i);
  }, [i]), i ?? r.current;
}
function GYC(t) {
  const e = i0c(10);
  let n;
  e[0] !== t ? (n = d => {
    const h = t.onDidChangeState(d);
    return () => h.dispose();
  }, e[0] = t, e[1] = n) : n = e[1];
  const i = n;
  let r;
  e[2] !== t.state ? (r = () => t.state, e[2] = t.state, e[3] = r) : r = e[3];
  const o = pBs(i, r),
    a = o.searchSnapshot ?? a3i;
  let l;
  e[4] !== t ? (l = d => t.updateState(d), e[4] = t, e[5] = l) : l = e[5];
  const c = l;
  let u;
  return e[6] !== a || e[7] !== o || e[8] !== c ? (u = {
    ...o,
    searchSnapshot: a,
    update: c
  }, e[6] = a, e[7] = o, e[8] = c, e[9] = u) : u = e[9], u;
}
function j1_({
  controllerKey: t,
  currentFilePath: e,
  onOpenFile: n,
  onOpenSearchMatch: i,
  onPreviewFile: r
}) {
  const {
      workspace: s,
      resolvedAgentReference: o
    } = _f(),
    {
      closeModal: a
    } = wee(),
    l = gYe(s),
    c = l.status === "unreachable",
    u = l.status === "forbidden",
    d = l.status === "private-worker",
    h = !c && !u && !d,
    p = _l("instant_grep_indexing"),
    f = _l("instant_grep_user_search"),
    g = o.header.id,
    _ = Qe(S7),
    b = Qe(a_),
    y = ji(s, el),
    S = Qe($me),
    k = Qe(J_),
    w = Qe(SU),
    T = Qe(Zr),
    I = ji(s, Uxt),
    A = ji(s, RDn),
    P = wT(Nn => {
      const Gn = A.onDidChange(Nn);
      return () => Gn.dispose();
    }, [A]),
    M = wT(() => A.session, [A]),
    N = pBs(P, M),
    O = ji(s, J_),
    U = p && f && O.getWorkspace().folders.every(Nn => Nn.uri.scheme === Mt.file),
    j = ji(s, oXe),
    $ = ji(s, Xu),
    H = Np(s, dre),
    [W, z] = bN({
      key: Uh.EDITOR_PREFERENCES,
      defaultValue: jle,
      decode: pye
    }),
    [K, G] = vnn(!1),
    [Y, Q] = vnn(0),
    {
      sidebarMode: X,
      searchQuery: ee,
      searchOptions: te,
      searchMode: ie,
      includePattern: re,
      excludePattern: se,
      replaceValue: oe,
      preserveCase: le,
      collapsedFiles: ce,
      dismissedFiles: ae,
      dismissedMatches: de,
      isReplaceExpanded: ue,
      searchSnapshot: pe,
      update: me
    } = GYC(I),
    fe = JVC({
      agentReference: o,
      agentWorkspace: s,
      controllerKey: t,
      enabled: X === "search"
    }),
    be = FYC(W.fileTreeSidebarWidth),
    [ge, _e] = vnn(be),
    [Ee, ye] = vnn(be);
  Ee !== be && (ye(be), _e(be));
  const Te = yMt(null),
    Ce = yMt(null),
    De = yMt(null),
    Re = yMt(null);
  bji(() => {
    De.current && I.scrollTop && (De.current.scrollTop = I.scrollTop);
  }, [I]);
  const Me = O.getWorkspace().folders.length,
    Fe = k.getWorkspace().folders.length,
    we = S.getPreferredWorkspaceIdentifier(),
    $e = WGC({
      editorPanelAgentId: g,
      agentWorkspaceFolderCount: Me,
      rootWorkspaceFolderCount: Fe,
      preferredWorkspaceIdentifier: we
    }),
    Le = h && Tog(W),
    [qe, Ue] = vnn(null),
    Pe = yMt(!1),
    [Oe, Je] = vnn(!1),
    [it, rt] = vnn(!1),
    Ke = wT(Nn => {
      Ue(Nn);
    }, []);
  bji(() => {
    if (!qe) return;
    const Nn = Ei => {
      const Pn = PKC(Ei);
      Pn !== Pe.current && (Pe.current = Pn, Je(Pn), Pn && rt(!1));
    };
    Nn(f1_(qe));
    const Gn = new ResizeObserver(Ei => {
      const Pn = Ei[Ei.length - 1];
      Nn(DKC(Pn, f1_(qe)));
    });
    return Gn.observe(qe), () => Gn.disconnect();
  }, [qe]);
  const nt = wT(Nn => {
      rt(Nn && Pe.current), z(Gn => xDn(Gn, Nn));
    }, [z, rt]),
    ze = MKC({
      persistedExpanded: Le,
      isPaneTooNarrow: Oe,
      expandedWhileNarrow: it
    }),
    ct = wT(Nn => {
      _e(R1(Nn, b9n, vji));
    }, []),
    ht = wT(Nn => {
      const Gn = R1(Nn, b9n, vji);
      _e(Gn), z(Ei => ({
        ...Ei,
        fileTreeSidebarWidth: Gn
      }));
    }, [z]),
    {
      width: xe,
      isResizing: lt,
      panelRef: He,
      handleProps: Ne
    } = j2t({
      defaultWidth: Gkc,
      minWidth: b9n,
      maxWidth: vji,
      direction: "left",
      controlledWidth: ge,
      onResize: ct,
      onResizeEnd: ht
    }),
    {
      onMouseDown: tt
    } = Ne,
    {
      search: ot
    } = FKC(I, g),
    gt = wT(() => {
      I.syncSearchFromState({
        canUseIndex: U
      });
    }, [U, I]);
  F1_(() => {
    const Nn = De.current;
    return () => {
      I.scrollTop = Nn?.scrollTop ?? 0;
    };
  }, [I]);
  const pt = wT(Nn => me({
      collapsedFiles: Nn
    }), [me]),
    mt = wT(Nn => me({
      dismissedFiles: Nn
    }), [me]),
    bt = wT(Nn => me({
      dismissedMatches: Nn
    }), [me]),
    It = wT(Nn => me({
      isReplaceExpanded: Nn
    }), [me]),
    Et = wT(() => {
      (async () => {
        const Nn = await mKe(_, w, {
          allowWorkspaceFiles: !0,
          fileService: b
        });
        Nn && (Tye(T, Nn, "glass_files_app"), S.setPreferredWorkspaceIdentifier(Nn), nt(!0));
      })().catch(Nn => {
        console.error("[FilesAppShell] Failed to open workspace for files:", Nn);
      });
    }, [S, T, _, b, nt, w]),
    Tt = wT(() => {
      me({
        sidebarMode: "search"
      }), nt(!0), Q(Nn => Nn + 1);
    }, [nt, me]),
    Gt = wT(Nn => {
      me({
        sidebarMode: "files"
      }), nt(!0);
      try {
        j.requestReveal(st.parse(Nn.uriString), Nn.ownerAgentId);
      } catch {
        return;
      }
    }, [j, nt, me]);
  du("revealFolderInFileTreeRequested", Gt, {
    agentId: g
  });
  const jt = yMt("files");
  (X === "files" || X === "search") && (jt.current = X);
  const Ft = wT(Nn => {
      if (X === "references") {
        me({
          sidebarMode: Nn
        }), nt(!0), Nn === "search" && Q(Gn => Gn + 1);
        return;
      }
      Nn === X && ze ? nt(!1) : (me({
        sidebarMode: Nn
      }), nt(!0), Nn === "search" && Q(Gn => Gn + 1));
    }, [X, ze, nt, me]),
    Wt = wT(() => {
      me({
        sidebarMode: jt.current
      });
    }, [me]),
    nn = wT(Nn => {
      Re.current = Nn;
    }, []),
    tn = wT((Nn, Gn) => {
      i(Nn.uriString, Nn.selection, Gn);
    }, [i]),
    gn = yji(() => {
      if (N?.state !== "loading") return;
      const {
        kind: Nn,
        uriString: Gn,
        position: Ei,
        word: Pn
      } = N.query;
      return `${Nn}:${Gn}:${Ei.lineNumber}:${Ei.column}:${Pn ?? ""}`;
    }, [N]);
  F1_(() => {
    X !== "references" || gn === void 0 || (rt(Pe.current), z(Nn => Tog(Nn) ? Nn : xDn(Nn, !0)));
  }, [X, gn, z]);
  const Tn = wT(() => {
    a("palette");
    const Nn = Re.current,
      Gn = Nn !== null && Nn.ownerDocument.activeElement === Nn;
    if (UYC({
      sidebarMode: X,
      isSidebarExpanded: ze,
      isSearchInputFocused: Gn
    })) {
      nt(!1);
      return;
    }
    const Ei = $.getFocusedCodeEditor(),
      Pn = Ei?.getSelection(),
      An = LYC(NYC(), Pn && !Pn.isEmpty() ? Ei?.getModel()?.getValueInRange(Pn) : void 0, H?.activeInstance?.selection);
    if (An) {
      const zn = An !== ee || ie !== "indexed";
      me({
        sidebarMode: "search",
        searchMode: "indexed",
        searchQuery: An,
        collapsedFiles: {},
        dismissedFiles: {},
        dismissedMatches: {}
      }), nt(!0), Q(kn => kn + 1), zn && I.syncSearchFromState({
        canUseIndex: U
      });
      return;
    }
    if (jYC({
      sidebarMode: X,
      isSidebarExpanded: ze,
      isSearchInputFocused: Gn
    })) {
      Q(zn => zn + 1);
      return;
    }
    Ft("search");
  }, [U, a, $, g, H, Ft, ze, ie, ee, nt, X, me, I]);
  du("workspaceSearchRequested", Tn, {
    agentId: g,
    enabled: !0
  });
  const In = wT(Nn => {
      r(Nn);
    }, [r]),
    en = wT(Nn => {
      n(Nn);
    }, [n]),
    wn = wT((Nn, Gn, Ei) => {
      i(Nn.uriString, BYC(Gn), Ei);
    }, [i]),
    fn = wT(Nn => {
      me({
        searchMode: "indexed",
        searchQuery: Nn,
        collapsedFiles: {},
        dismissedFiles: {},
        dismissedMatches: {}
      }), gt();
    }, [gt, me]),
    xn = wT(() => {
      I.syncSearchFromState({
        canUseIndex: U,
        delay: 0
      });
    }, [U, I]),
    di = wT(() => {
      I.showPreviousSearchQuery();
    }, [I]),
    Vn = wT(() => {
      I.showNextSearchQuery();
    }, [I]),
    Ti = wT(Nn => {
      me({
        searchMode: "indexed",
        searchOptions: Nn,
        collapsedFiles: {},
        dismissedFiles: {},
        dismissedMatches: {}
      }), gt();
    }, [gt, me]),
    hi = wT(() => {
      if (me({
        searchMode: "all"
      }), ee.length === 0) {
        gt();
        return;
      }
      ot(ee, te, !1, re, se);
    }, [ot, se, re, te, ee, gt, me]),
    Ai = wT(() => {
      I.clearSearch();
    }, [I]),
    Ci = wT(Nn => {
      me({
        replaceValue: Nn
      });
    }, [me]),
    un = wT(Nn => {
      me({
        preserveCase: Nn
      });
    }, [me]),
    Ln = wT(Nn => {
      me({
        searchMode: "indexed",
        includePattern: Nn,
        collapsedFiles: {},
        dismissedFiles: {},
        dismissedMatches: {}
      }), gt();
    }, [gt, me]),
    Jn = wT(Nn => {
      me({
        searchMode: "indexed",
        excludePattern: Nn,
        collapsedFiles: {},
        dismissedFiles: {},
        dismissedMatches: {}
      }), gt();
    }, [gt, me]),
    Pi = wT(async Nn => {
      if (!C1_(pe, ee, te)) return;
      const Gn = pe.query,
        Ei = pe.options;
      try {
        await I.replace(Nn, Gn, Ei, oe, le), ot(Gn, Ei, ie === "indexed" && U && Gn.length >= 3, re, se);
      } catch (Pn) {
        y.notify({
          severity: ii.Error,
          message: `Replace failed: ${Pn instanceof Error ? Pn.message : String(Pn)}`
        });
      }
    }, [U, se, re, ee, oe, le, te, pe, ie, I, ot, y]),
    Mi = wT(() => {
      if (!$e) {
        Et();
        return;
      }
      G(!1), Ft("files");
    }, [Et, Ft, $e]),
    $n = wT(() => {
      if (!$e) {
        Et();
        return;
      }
      G(!1), me({
        sidebarMode: "files"
      }), nt(!0);
    }, [Et, $e, nt, me]);
  return du("fileTreeSidebarModeToggleRequested", Mi, {
    agentId: g,
    enabled: !0
  }), ze && K && G(!1), yji(() => ({
    collapsedFiles: ce,
    currentFilePath: e,
    dismissedFiles: ae,
    dismissedMatches: de,
    editorPanelAgentId: g,
    fileTreeControllerKey: t,
    fileTreeLoadState: fe,
    handleClearReferences: Wt,
    handleClearSearchResults: Ai,
    handleCollapsedFilesChange: pt,
    handleDismissedFilesChange: mt,
    handleDismissedMatchesChange: bt,
    handleExcludePatternChange: Jn,
    handleFileTreeMenuOpenChange: G,
    handleOpenFilesSidebar: $n,
    handleFileTreeSidebarModeToggleRequested: Mi,
    handleFocusSearch: Tt,
    handleIncludePatternChange: Ln,
    handleOpenFile: en,
    handleOpenSymbolReference: tn,
    handlePreviewFile: In,
    handleReplace: Pi,
    handleReplaceExpandedChange: It,
    handleReplaceValueChange: Ci,
    handlePreserveCaseChange: un,
    handleSearchAllFiles: hi,
    handleSearchInputElementChange: nn,
    handleSearchMatchSelect: wn,
    handleSidebarIconClick: Ft,
    handleSearchOptionsChange: Ti,
    handleSearchQueryChange: fn,
    handleSearchSubmit: xn,
    handleShowNextSearchQuery: Vn,
    handleShowPreviousSearchQuery: di,
    hasSearchQuery: ee.length > 0,
    includePattern: re,
    excludePattern: se,
    isFileTreeMenuOpen: K,
    isMachineForbidden: u,
    isMachineUnreachable: c,
    isPrivateWorker: d,
    isReplaceExpanded: ue,
    preserveCase: le,
    sidebarMode: X,
    isSidebarExpanded: ze,
    isSidebarResizing: lt,
    bodyElementRef: Ke,
    menuFileTreeRef: Te,
    replaceValue: oe,
    resizedSidebarWidth: xe,
    searchFocusVersion: Y,
    searchOptions: te,
    searchQuery: ee,
    searchSnapshot: pe,
    sidebarFileTreeRef: Ce,
    sidebarPanelRef: He,
    sidebarScrollRef: De,
    handleSidebarResizeMouseDown: tt
  }), [ce, e, t, ae, de, g, fe, se, Wt, Ai, pt, mt, bt, Jn, Mi, $n, Tt, Ln, en, tn, In, Pi, It, Ci, un, hi, nn, wn, Ft, Ti, fn, xn, Vn, di, re, K, u, c, d, ue, le, X, ze, lt, Ke, oe, xe, Y, te, ee, pe, tt, He]);
}
function qYC(t) {
  const e = i0c(8);
  let n, i;
  e[0] !== t ? ({
    browseOnly: n,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i) : (n = e[1], i = e[2]);
  let r;
  e[3] !== n ? (r = n ? $1_ : {}, e[3] = n, e[4] = r) : r = e[4];
  let s;
  return e[5] !== i || e[6] !== r ? (s = f3e(yYC, {
    ...i,
    ...r
  }), e[5] = i, e[6] = r, e[7] = s) : s = e[7], s;
}
function zYC({
  children: t,
  currentAgentId: e,
  dropTarget: n,
  groupId: i,
  manager: r
}) {
  const {
      workspace: s
    } = _f(),
    o = ji(s, dh),
    {
      routeServices: a,
      routingServices: l
    } = _1_(s),
    c = wT(w => r.subscribeAll(T => {
      "groupId" in T.payload && T.payload.groupId === i && w();
    }), [i, r]),
    u = wT(() => {
      const w = r.getGroup(i)?.activeTabId;
      if (!w) return r0c;
      const T = r.getTab({
        groupId: i,
        tabId: w
      });
      return T?.kind !== "file" ? r0c : T.props;
    }, [i, r]),
    d = pBs(c, u),
    h = yMt(null),
    p = yji(() => {
      if (typeof document > "u") return null;
      const w = document.createElement("div");
      return w.className = "file-tab-shell__header-slot", w;
    }, []),
    f = wT(w => {
      XPs(a, l, {
        uri: w,
        editorType: d.editorType,
        preserveFileTreeSidebar: !0
      }, e);
    }, [d.editorType, e, a, l]),
    g = wT((w, T) => {
      o.openPreviewFileTab({
        editorType: d.editorType,
        selection: T,
        uriString: w,
        ownerAgentId: e,
        preserveFileTreeSidebar: !0
      });
    }, [d.editorType, e, o]),
    _ = wT(w => {
      zPs({
        uri: w
      }, l).then(T => {
        if (T.kind === "plan") {
          o.openPlanTab({
            ...T.planRedirect,
            ownerAgentId: e
          });
          return;
        }
        o.openPreviewFileTab({
          editorType: d.editorType,
          uriString: w.toString(),
          ownerAgentId: e,
          preserveFileTreeSidebar: !0
        });
      });
    }, [d.editorType, e, l, o]),
    b = yji(() => y1_(e), [e]),
    y = j1_({
      controllerKey: b,
      currentFilePath: d.filePath,
      onOpenFile: f,
      onOpenSearchMatch: g,
      onPreviewFile: _
    }),
    S = y.isSidebarExpanded ? f3e(vBs, {
      state: y
    }) : null;
  bji(() => {
    const w = h.current;
    if (!(!w || !p)) return w.replaceChildren(p), () => {
      p.parentElement === w && w.removeChild(p);
    };
  }, [p]);
  const k = yji(() => ({
    state: y,
    headerSlotElement: p
  }), [y, p]);
  return HYC(r, i, k), mBs("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
    children: [f3e("div", {
      ref: h,
      style: {
        display: "contents"
      }
    }), mBs("div", {
      ref: y.bodyElementRef,
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-euugli glass-2lwn1j glass-b3r6kr",
      children: [mBs("div", {
        "data-component": "file-tab-main",
        className: "glass-1n2onr6 glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1t1x2f9 glass-12rczxh glass-2lwn1j glass-b3r6kr",
        children: [t, n]
      }), S]
    })]
  });
}