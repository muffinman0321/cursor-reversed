function a9a({
  options: t,
  value: e,
  defaultValue: n,
  onValueChange: i,
  placeholder: r,
  leading: s = rJ($t, {
    name: "search",
    "aria-hidden": !0
  }),
  virtualization: o,
  width: a = 200,
  hug: l = !1,
  size: c = "lg",
  variant: u = "default",
  disabled: d = !1,
  "aria-label": h,
  "aria-labelledby": p,
  ref: f,
  ...g
}) {
  const {
      labelId: _
    } = Fz(),
    b = p ?? _,
    y = eL(),
    [S, k] = o9a(!1),
    [w, T] = o9a(!1),
    I = SHp(null),
    A = SHp(null),
    [P, M] = o9a(null),
    {
      zIndex: N,
      portalLayerStyles: O
    } = Zj("popover", S),
    U = fWe("bottom-start", 4, !1),
    j = bKr(() => cok(t), [t]),
    $ = bKr(() => lok(j), [j]),
    H = bKr(() => $ ? $.map(ee => ({
      key: ee.key === null ? "ungrouped" : `group:${ee.key}`,
      label: ee.label ?? "Ungrouped",
      items: ee.options.map(te => te.value),
      ungrouped: ee.label === null
    })) : j.map(ee => ee.value), [$, j]),
    W = bKr(() => uok(j), [j]),
    z = DSi((ee, te) => {
      Uxp(I, te);
    }, []),
    {
      contains: K
    } = e5S(),
    G = DSi(ee => W(ee)?.label ?? String(ee), [W]),
    Y = DSi((ee, te) => {
      const ie = W(ee);
      return ie ? K(`${ie.label} ${ie.description ?? ""}`.trim(), te) : !1;
    }, [K, W]),
    Q = DSi((ee, te) => {
      te.isCanceled || (T(ee && vok(te)), k(ee), l && ee && te.reason !== "input-change" ? M(A.current?.getBoundingClientRect().width ?? null) : l && !ee && M(null));
    }, [l]),
    X = DSi(() => {
      !S && l && M(A.current?.getBoundingClientRect().width ?? null);
    }, [l, S]);
  if (o !== void 0 && $ !== null) throw new Error("Combobox virtualization supports flat options only");
  return rJ("div", {
    ref: A,
    "data-component": "combobox",
    ...yn(QGe.root, l && S && P !== null ? [QGe.rootWidth(P), QGe.rootHugMaxWidth(a)] : l ? [QGe.rootHug, QGe.rootHugMaxWidth(a)] : QGe.rootWidth(a)),
    children: _Kr(P3a, {
      ...g,
      autoHighlight: !0,
      defaultValue: n,
      disabled: d,
      filter: Y,
      itemToStringLabel: G,
      items: H,
      onItemHighlighted: o === void 0 ? void 0 : z,
      onOpenChange: Q,
      onValueChange: i,
      value: e,
      virtualized: o !== void 0,
      children: [rJ(O3a, {
        children: _Kr(Fu.Root, {
          disabled: d,
          size: c,
          variant: u,
          children: [s != null ? rJ(Fu.Span, {
            children: s
          }) : null, rJ(rGr, {
            ref: f,
            "aria-label": h,
            "aria-labelledby": p,
            disabled: d,
            onBeforeInput: X,
            onCut: X,
            onKeyDown: X,
            onPaste: X,
            placeholder: r,
            render: rJ(Fu.Input, {
              autoComplete: "off",
              ...{
                0: {
                  className: "ui-lyipyv"
                },
                1: {
                  className: "ui-lyipyv ui-5f5z56"
                }
              }[!!l << 0]
            })
          }), rJ(sGr, {
            render: rJ(Fu.IconButton, {
              "aria-label": "Toggle options",
              icon: "chevrons-up-down"
            })
          })]
        })
      }), _Kr(lGr, {
        container: y ?? void 0,
        style: O,
        children: [rJ(cGr, {
          "data-component": "combobox-backdrop",
          ...yn(epi, N !== null && tpi(N - 1))
        }), rJ(uGr, {
          align: U.align,
          alignOffset: U.alignOffset,
          collisionAvoidance: U.collisionAvoidance,
          "data-component": "combobox-positioner",
          "data-instant": w ? "" : void 0,
          positionMethod: U.positionMethod,
          side: U.side,
          sideOffset: U.sideOffset,
          ...Hit(ZSt, JSt),
          children: rJ(ayi, {
            "data-block-global-shortcuts": S ? "Escape" : void 0,
            "data-component": "combobox-popup",
            "data-instant": w ? "" : void 0,
            "data-size": "sm",
            ...yn(Vca, pWe, QGe.popupSizing),
            children: _Kr(yw, {
              menuSize: "sm",
              children: [o === void 0 ? rJ(lpi, {
                children: rJ(oyi, {
                  "aria-label": h,
                  "aria-labelledby": b,
                  ...yn(PLr),
                  children: $ ? rJ(fok, {
                    findOption: W
                  }) : rJ(pok, {
                    findOption: W
                  })
                })
              }) : rJ(oyi, {
                "aria-label": h,
                "aria-labelledby": b,
                ...yn(Pca, QGe.virtualizedList),
                children: rJ(mok, {
                  estimateSize: o.estimateSize,
                  findOption: W,
                  virtualizerRef: I
                })
              }), rJ(gGr, {
                ...yn(QGe.empty, j8.root),
                children: "No results"
              })]
            })
          })
        })]
      })]
    })
  });
}
var QGe,
  _ok = L({
    "Combobox.js"() {
      "use strict";

      E(), Za(), mWe(), d_e(), eua(), h_e(), $8(), uyi(), xhe(), Uhe(), cpi(), bHp(), gok(), Bz(), gB(), joe(), NIp(), LIp(), S5S(), WIp(), qIp(), rxp(), oxp(), axp(), j3a(), uR(), YIp(), Sxp(), xd(), QGe = {
        root: {
          kzqmXN: "ui-1oysuqx",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        rootWidth: t => [{
          kzqmXN: t != null ? "ui-5lhr3w" : t,
          $$css: !0
        }, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        rootHug: {
          kzqmXN: "ui-eq5yr9",
          ks0D6T: "ui-193iq5w",
          $$css: !0
        },
        rootHugMaxWidth: t => [{
          ks0D6T: t != null ? "ui-f68679" : t,
          $$css: !0
        }, {
          "--x-maxWidth": (e => typeof e == "number" ? e + "px" : e ?? void 0)(t)
        }],
        popupSizing: {
          kzqmXN: "ui-ezivpi",
          k7Eaqz: "ui-t0jynu",
          $$css: !0
        },
        virtualizedList: {
          kzQI83: "ui-1iyjqo2",
          kmuXW: "ui-s83m0k",
          $$css: !0
        },
        empty: {
          kLKAdn: "ui-13ly8rp ui-l6bsgv",
          kpe85a: "ui-1jkygx ui-lbdvbg",
          kGO01o: "ui-1xlntvz ui-1tsmoef",
          kE3dHu: "ui-1o7kk3e ui-78wcqu",
          kMwMTN: "ui-4b2ntj",
          k9WMMc: "ui-2b8uid",
          $$css: !0
        }
      };
    }
  });
import { jsx as kHp, jsxs as bok } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yok } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as wHp, useRef as Sok, useEffect as kok } from "./react-runtime/react/esm-index-production.js";
function yKr(t) {
  const e = yok(48),
    {
      label: n,
      copyValue: i,
      className: r,
      copyText: s,
      compact: o,
      presentation: a,
      typography: l,
      rootClass: c,
      copyDescription: u
    } = t,
    d = o === void 0 ? !1 : o,
    h = a === void 0 ? "default" : a,
    p = l === void 0 ? "default" : l,
    f = c === void 0 ? THp : c,
    [g, _] = wHp(!1),
    [b, y] = wHp(!1),
    S = Sok(null),
    k = i ?? n,
    w = p === "code-xs";
  let T, I;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (T = () => () => {
    S.current !== null && clearTimeout(S.current);
  }, I = [], e[0] = T, e[1] = I) : (T = e[0], I = e[1]), kok(T, I);
  let A;
  e[2] !== s || e[3] !== k ? (A = async () => {
    if (k) {
      try {
        s ? await s(k) : await navigator.clipboard.writeText(k);
      } catch (_e) {
        console.error("[CopyableLabel] Failed to copy label text:", _e), _(!1);
        return;
      }
      _(!0), S.current !== null && clearTimeout(S.current), S.current = setTimeout(() => {
        _(!1), S.current = null;
      }, CHp);
    }
  }, e[2] = s, e[3] = k, e[4] = A) : A = e[4];
  const P = A,
    M = d ? MTn.compact : null,
    N = b ? d ? MTn.compactHovered : MTn.hovered : null,
    O = h === "pill" ? MTn.pill : null;
  let U;
  e[5] !== r || e[6] !== d || e[7] !== f || e[8] !== O || e[9] !== M || e[10] !== N ? (U = yr({
    rootClass: f,
    stylexStyles: [MTn.base, M, N, O],
    className: pi(d && `${f}--compact`, r)
  }), e[5] = r, e[6] = d, e[7] = f, e[8] = O, e[9] = M, e[10] = N, e[11] = U) : U = e[11];
  const j = U,
    $ = `${f}__text`,
    H = d ? qwt.compact : null;
  let W;
  e[12] !== d || e[13] !== b || e[14] !== h || e[15] !== f || e[16] !== $ || e[17] !== H ? (W = yr({
    rootClass: $,
    stylexStyles: [qwt.base, H, b ? [qwt.hovered, d ? qwt.compactHovered : null] : qwt.truncate, h === "pill" ? qwt.pill : null],
    className: b ? void 0 : `${f}__text--truncate`
  }), e[12] = d, e[13] = b, e[14] = h, e[15] = f, e[16] = $, e[17] = H, e[18] = W) : W = e[18];
  const z = W,
    K = `${f}__icon`,
    G = d ? NSi.compact : null,
    Y = h === "pill" ? NSi.pill : null,
    Q = b ? NSi.hovered : null;
  let X;
  e[19] !== K || e[20] !== G || e[21] !== Y || e[22] !== Q ? (X = yr({
    rootClass: K,
    stylexStyles: [NSi.base, G, Y, Q]
  }), e[19] = K, e[20] = G, e[21] = Y, e[22] = Q, e[23] = X) : X = e[23];
  const ee = X,
    te = u ? `Copy ${u}: ${n}` : `Copy: ${n}`,
    ie = g ? "Copied!" : te,
    re = h === "pill" ? h : void 0,
    se = w ? p : void 0;
  let oe, le;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (oe = () => y(!0), le = () => y(!1), e[24] = oe, e[25] = le) : (oe = e[24], le = e[25]);
  const ce = g ? "Copied!" : n,
    ae = w ? "code" : "default",
    de = w ? "xs" : "md",
    ue = w ? qwt.codeXsLetterSpacing : void 0;
  let pe;
  e[26] !== n || e[27] !== ae || e[28] !== de || e[29] !== ue || e[30] !== z.className || e[31] !== z.style ? (pe = kHp(Jt, {
    as: "span",
    variant: ae,
    size: de,
    rootStyle: ue,
    className: z.className,
    style: z.style,
    children: n
  }), e[26] = n, e[27] = ae, e[28] = de, e[29] = ue, e[30] = z.className, e[31] = z.style, e[32] = pe) : pe = e[32];
  const me = g ? "check" : "copy",
    fe = d ? "xs" : "sm";
  let be;
  e[33] !== ee.className || e[34] !== ee.style || e[35] !== me || e[36] !== fe ? (be = kHp($t, {
    className: ee.className,
    name: me,
    size: fe,
    style: ee.style
  }), e[33] = ee.className, e[34] = ee.style, e[35] = me, e[36] = fe, e[37] = be) : be = e[37];
  let ge;
  return e[38] !== P || e[39] !== j.className || e[40] !== j.style || e[41] !== ie || e[42] !== re || e[43] !== se || e[44] !== ce || e[45] !== pe || e[46] !== be ? (ge = bok("button", {
    type: "button",
    className: j.className,
    style: j.style,
    "aria-label": ie,
    "data-presentation": re,
    "data-typography": se,
    onClick: P,
    onMouseEnter: oe,
    onMouseLeave: le,
    title: ce,
    children: [pe, be]
  }), e[38] = P, e[39] = j.className, e[40] = j.style, e[41] = ie, e[42] = re, e[43] = se, e[44] = ce, e[45] = pe, e[46] = be, e[47] = ge) : ge = e[47], ge;
}
var MTn,
  qwt,
  NSi,
  CHp,
  THp,
  wok = L({
    "CopyableLabel.js"() {
      "use strict";

      E(), rv(), Zu(), Ob(), xd(), MTn = {
        base: {
          kysU6D: "ui-jyslct",
          kWkggS: "ui-jbqb8w",
          kKwaWg: "ui-18o3ruo",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-1v8p93f",
          k26BEO: "ui-he5wa1",
          kL6WhQ: "ui-16stqrj",
          kaZRDh: "ui-1g4hjc",
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-18d9i69",
          kE3dHu: "ui-1uhho1l",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          kMwMTN: "ui-1heor9g",
          kkrTdU: "ui-1ypdohk",
          kB7OPa: "ui-9f619",
          kFalU9: "ui-ggy1nq",
          kMeerF: "ui-1k57tk5 ui-784prv",
          k3XXqK: "ui-1t137rt ui-9v5kkp",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1wfwxd8 ui-7s97pk",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kVAEAm: "ui-1n2onr6",
          kVQacm: "ui-b3r6kr",
          k1ekBW: "ui-1oy24xj",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        hovered: {
          kWkggS: "ui-flfp0o",
          $$css: !0
        },
        compact: {
          kIxVMA: "ui-1rlb8dw",
          ksF3WI: "ui-tg4lcy",
          kYm2EN: "ui-10zfh2d",
          kqGeR4: "ui-ipogy4",
          $$css: !0
        },
        compactHovered: {
          kWkggS: "ui-1ciwos8",
          $$css: !0
        },
        pill: {
          kIxVMA: "ui-c8ce4q",
          ksF3WI: "ui-j5toj7",
          kYm2EN: "ui-16ti9za",
          kqGeR4: "ui-11hym3f",
          $$css: !0
        }
      }, qwt = {
        base: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kVQacm: "ui-b3r6kr",
          khDVqt: "ui-uxw1ft",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        compact: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        truncate: {
          kg5iWk: "ui-lyipyv",
          $$css: !0
        },
        hovered: {
          kAExgp: "ui-1tm70kf",
          kX1K2I: "ui-xrdtun",
          kucrf1: "ui-1qsw9wy",
          kJcbqH: "ui-16fucec",
          kRUf43: "ui-1vluf5",
          kn1fP1: "ui-3b2oae",
          kg5iWk: "ui-brixnn",
          $$css: !0
        },
        compactHovered: {
          kAExgp: "ui-1khpt9p",
          kX1K2I: "ui-viij4o",
          $$css: !0
        },
        pill: {
          kLKAdn: "ui-493x5y",
          kpe85a: "ui-1yxiud8",
          kGO01o: "ui-b6dno7",
          kE3dHu: "ui-43mhey",
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        codeXsLetterSpacing: {
          kb6lSQ: "ui-vu1jfw",
          $$css: !0
        }
      }, NSi = {
        base: {
          kVAEAm: "ui-10l6tqk",
          kCIrl2: "ui-1qo02jc",
          k87sOh: "ui-wa60dl",
          k3aq6I: "ui-1cb1t30",
          kmuXW: "ui-2lah0s",
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kfzvcC: "ui-47corl",
          kMwMTN: "ui-1lbmi28",
          kSiTet: "ui-g01cxk",
          k1ekBW: "ui-19991ni",
          kIyJzY: "ui-g3p6pi ui-sagj69",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        compact: {
          kCIrl2: "ui-7zl9wm",
          $$css: !0
        },
        pill: {
          kCIrl2: "ui-1s3hisn",
          $$css: !0
        },
        hovered: {
          kSiTet: "ui-1hc1fzr",
          kMwMTN: "ui-1mh7f6w",
          $$css: !0
        }
      }, CHp = 2e3, THp = "ui-copyable-label";
    }
  });
function l9a(t, e) {
  const n = t.modifiedStartLine,
    i = n + t.lineCount - 1;
  return e >= n && e <= i;
}
function c9a(t, e) {
  const n = t.originalStartLine,
    i = n + t.lineCount - 1;
  return e >= n && e <= i;
}
function EHp(t, e) {
  return t.modifiedLineNumber === e;
}
function IHp(t, e) {
  return t.originalLineNumber === e;
}
function u9a(t, e, n) {
  if (!n || n.length === 0) return t;
  const i = Kkt.toExpansionOffsets(t, new D5e(n), e.lines);
  return i.size === 0 ? t : GSa(t, i, e.lines);
}
function d9a(t) {
  const e = t.precomputedDiff ?? p2e(t.original, t.modified),
    n = Ckn(e.lines, t.contextLines),
    i = [];
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if (kw(s)) {
      if ((r === 0 || r === n.length - 1) && !t.expandableUnchanged) continue;
      i.push({
        key: `collapsed-${s.originalStartLine}-${s.modifiedStartLine}-${s.lineCount}`,
        item: s
      });
      continue;
    }
    const o = s;
    i.push({
      key: `${r}-${o.type}-${o.originalLineNumber ?? "x"}-${o.modifiedLineNumber ?? "x"}`,
      item: o
    });
  }
  return {
    entries: i,
    diffResult: e
  };
}
function xHp(t) {
  const {
      entries: e,
      diffResult: n
    } = d9a(t),
    i = u9a(e, n, t.revealedRanges),
    r = Ikn(i);
  for (const s of r) {
    const {
      item: o
    } = s;
    if (kw(o)) {
      if (t.side === "modified" ? l9a(o, t.lineOneBased) : c9a(o, t.lineOneBased)) return !0;
      continue;
    }
    const a = o;
    if (t.side === "modified" ? EHp(a, t.lineOneBased) : IHp(a, t.lineOneBased)) return !1;
  }
  return !0;
}
function AHp(t) {
  const {
      entries: e,
      diffResult: n
    } = d9a(t),
    i = u9a(e, n, t.revealedRanges),
    r = new Set(),
    s = new Set();
  for (const {
    item: o
  } of i) {
    if (kw(o)) continue;
    const a = o;
    a.originalLineNumber !== void 0 && r.add(a.originalLineNumber), a.modifiedLineNumber !== void 0 && s.add(a.modifiedLineNumber);
  }
  return {
    original: r,
    modified: s
  };
}
function Cok(t) {
  return xHp(t);
}
function Tok(t, e) {
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      {
        item: r
      } = i;
    if (kw(r)) {
      if (l9a(r, e)) return {
        kind: "collapsed",
        entryIndex: n,
        regionKey: i.key,
        region: r
      };
      continue;
    }
    if (EHp(r, e)) return {
      kind: "line",
      entryIndex: n
    };
  }
}
function Eok(t, e) {
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      {
        item: r
      } = i;
    if (kw(r)) {
      if (c9a(r, e)) return {
        kind: "collapsed",
        entryIndex: n,
        regionKey: i.key,
        region: r
      };
      continue;
    }
    if (IHp(r, e)) return {
      kind: "line",
      entryIndex: n
    };
  }
}
function Iok(t) {
  if (!kw(t)) return t.right?.modifiedLineNumber;
}
function xok(t) {
  if (!kw(t)) return t.left?.originalLineNumber ?? t.right?.originalLineNumber;
}
function Aok(t, e) {
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      {
        item: r
      } = i;
    if (kw(r)) {
      if (l9a(r, e)) return {
        kind: "collapsed",
        entryIndex: n,
        regionKey: i.key,
        region: r
      };
      continue;
    }
    if (Iok(r) === e) return {
      kind: "line",
      entryIndex: n
    };
  }
}
function Rok(t, e) {
  for (let n = 0; n < t.length; n++) {
    const i = t[n],
      {
        item: r
      } = i;
    if (kw(r)) {
      if (c9a(r, e)) return {
        kind: "collapsed",
        entryIndex: n,
        regionKey: i.key,
        region: r
      };
      continue;
    }
    if (xok(r) === e) return {
      kind: "line",
      entryIndex: n
    };
  }
}
function Pok(t, e) {
  return Math.max(0, t) * e;
}
function Mok(t) {
  const {
      entries: e,
      diffResult: n
    } = d9a(t),
    i = u9a(e, n, t.revealedRanges);
  return Ikn(i);
}
function Dok(t) {
  const {
    diffScrollRoot: e,
    cardRoot: n
  } = t;
  if (!e || !n.contains(e)) return 0;
  const i = n.getBoundingClientRect();
  return e.getBoundingClientRect().top - i.top;
}
function h9a(t) {
  const e = Mok({
      original: t.original,
      modified: t.modified,
      precomputedDiff: t.precomputedDiff,
      contextLines: t.contextLines,
      expandableUnchanged: t.expandableUnchanged,
      revealedRanges: t.revealedRanges
    }),
    n = t.viewMode === "split" ? t.side === "modified" ? Aok(Cgi(ygi(e)), t.lineOneBased) : Rok(Cgi(ygi(e)), t.lineOneBased) : t.side === "modified" ? Tok(e, t.lineOneBased) : Eok(e, t.lineOneBased);
  if (!n) return;
  const i = Dok({
      diffScrollRoot: t.diffScrollRoot,
      cardRoot: t.cardRoot
    }),
    r = Pok(n.entryIndex, t.lineHeightPx);
  return i + r;
}
var Nok = L({
  "diff-scroll-target.js"() {
    "use strict";

    E(), Rgi(), X9r(), M5e(), gSa(), B9r();
  }
});
import { c as Lok } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as p9a, useRef as m9a } from "./react-runtime/react/esm-index-production.js";
function Ook(t) {
  const e = Lok(20);
  let n;
  e[0] !== t ? (n = t === void 0 ? {} : t, e[0] = t, e[1] = n) : n = e[1];
  const i = n,
    {
      onOpenChange: r,
      defaultOpen: s
    } = i,
    o = s === void 0 ? !1 : s,
    [a, l] = p9a(o),
    [c, u] = p9a(null),
    [d, h] = p9a(null),
    p = m9a(null),
    f = m9a(!1),
    g = m9a(null),
    _ = Fok;
  let b;
  e[2] !== r ? (b = M => {
    const N = M.current;
    if (!N) return;
    g.current !== null && (clearTimeout(g.current), g.current = null), f.current = !1, p.current = N;
    const O = _(N);
    u(O), O && O.width > 0 && O.height > 0 && h(O.width / O.height), l(!0), r?.(!0);
  }, e[2] = r, e[3] = b) : b = e[3];
  const y = b;
  let S;
  e[4] !== r ? (S = () => {
    if (f.current) return;
    f.current = !0;
    const M = p.current;
    if (M) {
      const N = _(M);
      u(N);
    }
    l(!1), r?.(!1), g.current = setTimeout(() => {
      f.current = !1, u(null), h(null), p.current = null, g.current = null;
    }, l9r);
  }, e[4] = r, e[5] = S) : S = e[5];
  const k = S;
  let w;
  e[6] !== k ? (w = M => {
    M || k();
  }, e[6] = k, e[7] = w) : w = e[7];
  const T = w,
    I = d ?? void 0;
  let A;
  e[8] !== c || e[9] !== T || e[10] !== a || e[11] !== I ? (A = {
    open: a,
    onOpenChange: T,
    size: "fullscreen",
    animationSource: c,
    aspectRatio: I
  }, e[8] = c, e[9] = T, e[10] = a, e[11] = I, e[12] = A) : A = e[12];
  let P;
  return e[13] !== c || e[14] !== d || e[15] !== k || e[16] !== a || e[17] !== y || e[18] !== A ? (P = {
    isOpen: a,
    animationSource: c,
    aspectRatio: d,
    open: y,
    close: k,
    dialogProps: A
  }, e[13] = c, e[14] = d, e[15] = k, e[16] = a, e[17] = y, e[18] = A, e[19] = P) : P = e[19], P;
}
function Fok(t) {
  if (!t) return null;
  const e = t.getBoundingClientRect(),
    n = window.getComputedStyle(t),
    i = parseFloat(n.borderRadius) || 0;
  return {
    top: e.top,
    left: e.left,
    width: e.width,
    height: e.height,
    borderRadius: i
  };
}
var Bok = L({
  "useFullscreenDialog.js"() {
    "use strict";

    E(), f1a();
  }
});
import * as f9a from "./react-runtime/react/esm-index-production.js";
import { jsx as Uok } from "./react-runtime/react/esm-jsx-runtime-production.js";
var g9a,
  jok = L({
    "FieldsetRoot.js"() {
      E(), UBr(), Nm(), g9a = f9a.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            disabled: o = !1,
            ...a
          } = e,
          [l, c] = f9a.useState(void 0),
          d = FBr(!0)?.disabled || o,
          p = Dm("fieldset", e, {
            ref: n,
            state: {
              disabled: d
            },
            props: [{
              "aria-labelledby": l,
              disabled: d
            }, a]
          }),
          f = f9a.useMemo(() => ({
            legendId: l,
            setLegendId: c,
            disabled: d
          }), [l, c, d]);
        return Uok(BBr.Provider, {
          value: f,
          children: p
        });
      }), process.env.NODE_ENV !== "production" && (g9a.displayName = "FieldsetRoot");
    }
  });
import * as $ok from "./react-runtime/react/esm-index-production.js";
var v9a,
  Hok = L({
    "FieldsetLegend.js"() {
      E(), Nm(), UBr(), Rwh(), v9a = $ok.forwardRef(function (e, n) {
        const {
            render: i,
            className: r,
            style: s,
            id: o,
            ...a
          } = e,
          {
            disabled: l,
            setLegendId: c
          } = FBr(),
          u = Awh(o, c);
        return Dm("div", e, {
          state: {
            disabled: l
          },
          ref: n,
          props: [{
            id: u
          }, a]
        });
      }), process.env.NODE_ENV !== "production" && (v9a.displayName = "FieldsetLegend");
    }
  });
function Wok() {
  return _9a.sectionTitle;
}
function Gok() {
  return _9a.fieldLabel;
}
var _9a,
  RHp = L({
    "search-highlight.stylex.js"() {
      "use strict";

      E(), _9a = {
        sectionTitle: {
          kznITH: "ui-22etoq",
          kr3Jv7: "ui-10ueqvk",
          k3H9Oo: "ui-1o76240",
          kwvCeT: "ui-1v7ayvf",
          knthIx: "ui-r6uipq",
          kogDWg: "ui-1dmxcwy",
          kWJr0j: "ui-1jux5a1",
          k2nHy4: "ui-1ne2am5",
          kB5KxR: "ui-7dy7a6",
          $$css: !0
        },
        fieldLabel: {
          kznITH: "ui-22etoq",
          kr3Jv7: "ui-10ueqvk",
          k3H9Oo: "ui-1o76240",
          kwvCeT: "ui-1g7ydqe",
          knthIx: "ui-g0ea43",
          kogDWg: "ui-1mnqwsj",
          kWJr0j: "ui-y8zw93",
          k2nHy4: "ui-1ne2am5",
          kB5KxR: "ui-7dy7a6",
          $$css: !0
        }
      };
    }
  });
import { jsx as NGt, jsxs as SKr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as b9a } from "./react-runtime/react/esm-compiler-runtime-production.js";
function qok(t) {
  const e = b9a(22);
  let n, i, r;
  e[0] !== t ? ({
    accessibleLabel: n,
    children: i,
    ...r
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  let s, o, a, l, c;
  if (e[4] !== r) {
    a = {
      className: "ui-78zum5 ui-dt5ytf ui-kh2ocl ui-c342km ui-ng3xce ui-dj266r ui-at24cr ui-1lziwak ui-14z9mp ui-exx8yu ui-18d9i69 ui-1c1uobl ui-yri2b ui-euugli"
    };
    let h;
    e[10] === Symbol.for("react.memo_cache_sentinel") ? (h = {
      className: "ui-10l6tqk ui-1i1rx1s ui-jm9jq1 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1y332i5 ui-1y7amh ui-1jyxor1 ui-h9i6ac ui-6ikm8r ui-10wlt62 ui-zpqnlu ui-kyw5k8 ui-jlip5 ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3"
    }, e[10] = h) : h = e[10], o = h, s = g9a, l = r, c = pi("ui-field-group", a.className), e[4] = r, e[5] = s, e[6] = o, e[7] = a, e[8] = l, e[9] = c;
  } else s = e[5], o = e[6], a = e[7], l = e[8], c = e[9];
  let u;
  e[11] !== n || e[12] !== o.className || e[13] !== o.style ? (u = NGt(v9a, {
    className: o.className,
    style: o.style,
    children: n
  }), e[11] = n, e[12] = o.className, e[13] = o.style, e[14] = u) : u = e[14];
  let d;
  return e[15] !== s || e[16] !== i || e[17] !== a.style || e[18] !== l || e[19] !== c || e[20] !== u ? (d = SKr(s, {
    ...l,
    className: c,
    style: a.style,
    children: [i, u]
  }), e[15] = s, e[16] = i, e[17] = a.style, e[18] = l, e[19] = c, e[20] = u, e[21] = d) : d = e[21], d;
}
function zok(t) {
  const e = b9a(40);
  let n, i, r, s, o, a, l, c, u, d, h, p;
  e[0] !== t ? ({
    label: s,
    labelAccessory: o,
    description: r,
    children: n,
    supplemental: u,
    align: d,
    layout: h,
    rootStyle: l,
    trailingStyle: p,
    className: i,
    searchAliases: c,
    ...a
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d, e[11] = h, e[12] = p) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10], h = e[11], p = e[12]);
  const f = d === void 0 ? "center" : d,
    g = h === void 0 ? "responsive" : h;
  let _;
  if (e[13] !== f || e[14] !== n || e[15] !== i || e[16] !== r || e[17] !== s || e[18] !== o || e[19] !== g || e[20] !== a || e[21] !== l || e[22] !== c || e[23] !== u || e[24] !== p) {
    const b = yn(LSi.base, f === "center" ? LSi.alignCenter : LSi.alignTop, g === "row" && LSi.row, S9a.inset, S9a.entryAfterPreview, l);
    let y;
    e[26] === Symbol.for("react.memo_cache_sentinel") ? (y = {
      0: {
        className: "ui-78zum5 ui-1cqoux5 ui-18i7x6g ui-sqxlxn ui-dt5ytf ui-5cdhqx ui-euugli ui-193iq5w ui-14atkfc ui-1ifrov1 ui-15934ca ui-b3r6kr"
      },
      1: {
        className: "ui-78zum5 ui-dt5ytf ui-5cdhqx ui-euugli ui-193iq5w ui-b3r6kr ui-1cqoux5 ui-apst4a ui-4pgi8l ui-14atkfc ui-zhp38u ui-16wfzk1"
      }
    }, e[26] = y) : y = e[26];
    const S = y[(g === "row") << 0],
      k = yn(PHp.base, Gok()),
      w = {
        className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-11wthnw ui-1ja60sm ui-19aaqeu ui-1vvkbs ui-1mzt3pk"
      },
      T = yn(y9a.base, g === "row" && y9a.row, p),
      I = {
        className: "ui-78zum5 ui-h8yej3 ui-1l7klhg ui-euugli"
      };
    let A;
    e[27] !== c ? (A = c?.join(`
`), e[27] = c, e[28] = A) : A = e[28];
    let P;
    e[29] === Symbol.for("react.memo_cache_sentinel") ? (P = NGt("span", {}), e[29] = P) : P = e[29];
    let M;
    e[30] !== s ? (M = NGt(g2e.Label, {
      nativeLabel: !1,
      render: P,
      children: s
    }), e[30] = s, e[31] = M) : M = e[31];
    let N;
    e[32] !== o || e[33] !== M ? (N = SKr("div", {
      className: pi("ui-field-group__entry-label", k.className),
      style: k.style,
      children: [M, o]
    }), e[32] = o, e[33] = M, e[34] = N) : N = e[34];
    const O = r != null && NGt(g2e.Description, {
      className: pi("ui-field-group__entry-description", w.className),
      style: w.style,
      children: r
    });
    let U;
    e[35] !== S.className || e[36] !== S.style || e[37] !== N || e[38] !== O ? (U = SKr("div", {
      className: S.className,
      style: S.style,
      children: [N, O]
    }), e[35] = S.className, e[36] = S.style, e[37] = N, e[38] = O, e[39] = U) : U = e[39], _ = SKr(g2e.Root, {
      ...a,
      "data-align": f,
      "data-layout": g,
      "data-search-aliases": A,
      className: pi("ui-field-group__entry", b.className, i),
      style: b.style,
      children: [U, n != null && NGt("div", {
        className: pi("ui-field-group__entry-trailing", T.className),
        style: T.style,
        children: n
      }), u != null && NGt("div", {
        className: pi("ui-field-group__entry-supplemental", I.className),
        style: I.style,
        children: u
      })]
    }), e[13] = f, e[14] = n, e[15] = i, e[16] = r, e[17] = s, e[18] = o, e[19] = g, e[20] = a, e[21] = l, e[22] = c, e[23] = u, e[24] = p, e[25] = _;
  } else _ = e[25];
  return _;
}
function Vok(t) {
  const e = b9a(8),
    {
      children: n,
      divider: i
    } = t,
    r = i === void 0 ? "inset" : i;
  let s, o;
  e[0] !== r ? (s = {
    0: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l"
    },
    2: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-fwd2i3 ui-mha93p ui-y80zi5 ui-rbyuox ui-1oo1iut"
    },
    1: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-9oxnq ui-14mlv9v"
    },
    3: {
      className: "ui-1n2onr6 ui-kh2ocl ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1cpjm7i ui-1hmns74 ui-1y3wzot ui-fwd2i3 ui-mha93p ui-y80zi5 ui-rbyuox ui-1oo1iut ui-9oxnq ui-14mlv9v"
    }
  }[(r === "inset") << 1 | (r === "inset") << 0], o = pi("ui-field-group__preview", s.className), e[0] = r, e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  let a;
  return e[3] !== n || e[4] !== r || e[5] !== s.style || e[6] !== o ? (a = NGt("div", {
    className: o,
    "data-divider": r,
    style: s.style,
    children: n
  }), e[3] = n, e[4] = r, e[5] = s.style, e[6] = o, e[7] = a) : a = e[7], a;
}
var LSi,
  PHp,
  y9a,
  S9a,
  Ys,
  Kok = L({
    "Fieldset.js"() {
      "use strict";

      E(), Za(), RHp(), rv(), tvi(), jok(), Hok(), LSi = {
        base: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-1q0g3np ui-q9anqm ui-1a992vl",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-1qqbgdy ui-1c4yd7b ui-1b4wul2",
          kmVPX3: "ui-15wvsb0",
          kSGwAc: "ui-kh2ocl",
          $$css: !0
        },
        alignCenter: {
          kGNEyG: "ui-6s0dn4",
          $$css: !0
        },
        alignTop: {
          kGNEyG: "ui-1cy8zhl",
          $$css: !0
        },
        row: {
          kXwgrk: "ui-1q0g3np ui-izasmx ui-uva3ol",
          kOIVth: "ui-1qqbgdy ui-rwgm8p ui-74nuyq",
          $$css: !0
        }
      }, PHp = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kwnvtZ: "ui-1a02dak",
          kOIVth: "ui-11twubx",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          k63SB2: "ui-20ajya",
          kMwMTN: "ui-1wd3ewq",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          $$css: !0
        }
      }, y9a = {
        base: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-ehausa",
          kXwgrk: "ui-1q0g3np",
          kjj79g: "ui-13a6bvl ui-1khlpw ui-nijaqt",
          kUk6DE: "ui-3psx0u ui-yo0tda ui-1x0gr53",
          kzqmXN: "ui-1ifrov1 ui-15934ca",
          ks0D6T: "ui-1s8ub08 ui-zhcxso ui-szer9x",
          kSGwAc: "ui-kh2ocl",
          kKzgqk: "ui-7x7zpb",
          $$css: !0
        },
        row: {
          kjj79g: "ui-13a6bvl ui-iehvah ui-1mc8uqw",
          kUk6DE: "ui-3psx0u ui-18i7x6g ui-sqxlxn",
          kzqmXN: "ui-14atkfc ui-zhp38u ui-16wfzk1",
          ks0D6T: "ui-1s8ub08 ui-13cilym ui-1cft9am",
          $$css: !0
        }
      }, S9a = {
        inset: {
          kgeoSG: "ui-1cpjm7i",
          kEoFBp: "ui-1hmns74",
          k96MEf: "ui-1y3wzot",
          k75S9Q: "ui-fwd2i3",
          kLBHJ3: "ui-mha93p",
          kgzTxl: "ui-y80zi5",
          kLkRvE: "ui-rbyuox",
          k8OcCd: "ui-1oo1iut",
          $$css: !0
        },
        entryAfterPreview: {
          kxvNuh: "ui-wnzw61",
          kD6WQy: "ui-12l0p4g",
          $$css: !0
        }
      }, Ys = {
        Root: qok,
        Entry: zok,
        Preview: Vok
      };
    }
  }),
  k9a,
  Yok = L({
    "disable-browser-autofill-props.js"() {
      "use strict";

      E(), k9a = {
        autoComplete: "off",
        autoCorrect: "off",
        autoCapitalize: "none",
        spellCheck: !1,
        "data-1p-ignore": !0,
        "data-lpignore": "true",
        "data-form-type": "other"
      };
    }
  });
import { jsx as DTn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NTn } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Xok(t) {
  const e = NTn(21);
  let n, i, r, s, o, a;
  e[0] !== t ? ({
    children: n,
    interactive: a,
    ref: r,
    render: s,
    stylexStyles: o,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6]);
  const l = a === void 0 ? !1 : a;
  let c;
  e[7] !== l || e[8] !== o ? (c = yn(LW.root, w9a.base, l ? w9a.interactive : null, o), e[7] = l, e[8] = o, e[9] = c) : c = e[9];
  const u = l ? "true" : void 0;
  let d;
  e[10] !== n ? (d = DTn(yw, {
    buttonSize: "sm",
    iconButtonSize: "sm",
    iconSize: "base",
    children: n
  }), e[10] = n, e[11] = d) : d = e[11];
  let h;
  e[12] !== i || e[13] !== c || e[14] !== u || e[15] !== d ? (h = {
    ...i,
    ...c,
    "data-component": "item-root",
    "data-interactive": u,
    children: d
  }, e[12] = i, e[13] = c, e[14] = u, e[15] = d, e[16] = h) : h = e[16];
  let p;
  return e[17] !== r || e[18] !== s || e[19] !== h ? (p = {
    defaultTagName: "div",
    props: h,
    ref: r,
    render: s
  }, e[17] = r, e[18] = s, e[19] = h, e[20] = p) : p = e[20], Z8t(p);
}
function Qok(t) {
  const e = NTn(12);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    ref: r,
    stylexStyles: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  e[5] !== s ? (o = yn(MHp.base, s), e[5] = s, e[6] = o) : o = e[6];
  let a;
  return e[7] !== n || e[8] !== i || e[9] !== r || e[10] !== o ? (a = DTn("span", {
    ref: r,
    ...i,
    ...o,
    "data-component": "item-leading",
    children: n
  }), e[7] = n, e[8] = i, e[9] = r, e[10] = o, e[11] = a) : a = e[11], a;
}
function Zok(t) {
  const e = NTn(12);
  let n, i, r, s;
  e[0] !== t ? ({
    children: n,
    ref: r,
    stylexStyles: s,
    ...i
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s) : (n = e[1], i = e[2], r = e[3], s = e[4]);
  let o;
  e[5] !== s ? (o = yn(DHp.base, s), e[5] = s, e[6] = o) : o = e[6];
  let a;
  return e[7] !== n || e[8] !== i || e[9] !== r || e[10] !== o ? (a = DTn("span", {
    ref: r,
    ...i,
    ...o,
    "data-component": "item-content",
    children: n
  }), e[7] = n, e[8] = i, e[9] = r, e[10] = o, e[11] = a) : a = e[11], a;
}