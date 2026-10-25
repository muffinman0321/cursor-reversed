function XlS(t) {
  const e = YlS(33);
  let n, i, r, s, o, a, l, c, u, d;
  e[0] !== t ? ({
    leading: o,
    children: r,
    trailing: d,
    onClick: a,
    onContextMenu: l,
    ariaLabel: i,
    ariaExpanded: n,
    rootStyle: u,
    ref: c,
    ...s
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r, e[4] = s, e[5] = o, e[6] = a, e[7] = l, e[8] = c, e[9] = u, e[10] = d) : (n = e[1], i = e[2], r = e[3], s = e[4], o = e[5], a = e[6], l = e[7], c = e[8], u = e[9], d = e[10]), mHt("TranscriptCard.Row");
  const h = a !== void 0,
    p = h || void 0,
    f = h ? void 0 : -1;
  let g;
  e[11] !== h || e[12] !== u ? (g = yn(QCa.root, h ? QCa.interactive : null, u), e[11] = h, e[12] = u, e[13] = g) : g = e[13];
  let _;
  e[14] !== o ? (_ = o != null ? XCa("span", {
    "data-component": "transcript-card-row-leading",
    className: "ui-9f619 ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-16bvwqk ui-1a6rlst",
    children: o
  }) : null, e[14] = o, e[15] = _) : _ = e[15];
  let b;
  e[16] !== r ? (b = XCa("span", {
    "data-component": "transcript-card-row-content",
    className: "ui-1iyjqo2 ui-s83m0k ui-1t1x2f9 ui-euugli ui-6ikm8r ui-10wlt62 ui-lyipyv ui-uxw1ft",
    children: r
  }), e[16] = r, e[17] = b) : b = e[17];
  let y;
  e[18] !== d ? (y = d != null ? XCa("span", {
    "data-component": "transcript-card-row-trailing",
    className: "ui-3nfvp2 ui-6s0dn4 ui-2lah0s",
    children: d
  }) : null, e[18] = d, e[19] = y) : y = e[19];
  let S;
  return e[20] !== n || e[21] !== i || e[22] !== s || e[23] !== a || e[24] !== l || e[25] !== c || e[26] !== p || e[27] !== f || e[28] !== g || e[29] !== _ || e[30] !== b || e[31] !== y ? (S = KlS("button", {
    ...s,
    ref: c,
    type: "button",
    "aria-label": i,
    "aria-expanded": n,
    "data-component": "transcript-card-row",
    "data-clickable": p,
    tabIndex: f,
    onClick: a,
    onContextMenu: l,
    ...g,
    children: [_, b, y]
  }), e[20] = n, e[21] = i, e[22] = s, e[23] = a, e[24] = l, e[25] = c, e[26] = p, e[27] = f, e[28] = g, e[29] = _, e[30] = b, e[31] = y, e[32] = S) : S = e[32], S;
}
var QCa,
  QlS = L({
    "TranscriptCardRow.js"() {
      "use strict";

      E(), Za(), y0t(), QCa = {
        root: {
          kysU6D: "ui-jyslct",
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-1nhvcw1",
          kOIVth: "ui-11twubx",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          keoZOQ: "ui-dj266r",
          km5ZXQ: "ui-1yf7rl7",
          k1K539: "ui-at24cr",
          koQZXg: "ui-j3b58b",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-cnij5n",
          kE3dHu: "ui-1lfpczk",
          kEafiO: "ui-972fbf",
          kWqL5O: "ui-gfja2r",
          kt9PQ7: "ui-1qhh985",
          kZ1KPB: "ui-yj58a3",
          kPef9Z: "ui-1ejq31n",
          kSWEuD: "ui-11pwa6s",
          kfdmCh: "ui-1sy0etr",
          k4WBpm: "ui-1b16gh4",
          kIxVMA: "ui-1njmyyh",
          ksF3WI: "ui-y7i79c",
          kYm2EN: "ui-1talola",
          kqGeR4: "ui-famn59",
          kWkggS: "ui-jbqb8w",
          kMwMTN: "ui-19aaqeu",
          kkrTdU: "ui-t0e3qv",
          kMv6JI: "ui-jb2p0i",
          kGuDYH: "ui-1qlqyl8",
          k63SB2: "ui-1pd3egz",
          kLWn49: "ui-15bjb6t",
          k9WMMc: "ui-dpxx8g",
          kFalU9: "ui-ggy1nq",
          $$css: !0
        },
        interactive: {
          kkrTdU: "ui-1ypdohk",
          kWkggS: "ui-jbqb8w ui-1iuyybk",
          kMeerF: "ui-1qgsegg",
          k3XXqK: "ui-aatb59",
          kjBf7l: "ui-1uczgqu ui-1725o6r",
          kInvED: "ui-1g40iwv",
          $$css: !0
        }
      };
    }
  });
import { jsx as ZlS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as JlS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ecS(t) {
  const e = JlS(5),
    {
      children: n,
      rootStyle: i
    } = t;
  mHt("TranscriptCard.Rows");
  let r;
  e[0] !== i ? (r = yn(lop.root, i), e[0] = i, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n || e[3] !== r ? (s = ZlS("div", {
    "data-component": "transcript-card-rows",
    ...r,
    children: n
  }), e[2] = n, e[3] = r, e[4] = s) : s = e[4], s;
}
var lop,
  tcS = L({
    "TranscriptCardRows.js"() {
      "use strict";

      E(), Za(), y0t(), lop = {
        root: {
          kB7OPa: "ui-9f619",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kzqmXN: "ui-h8yej3",
          k7Eaqz: "ui-euugli",
          kLKAdn: "ui-f6zju3",
          kpe85a: "ui-17v7654",
          kGO01o: "ui-1rgtt3y",
          kE3dHu: "ui-1lfpczk",
          kGuDYH: "ui-11wthnw",
          kLWn49: "ui-1ja60sm",
          $$css: !0
        }
      };
    }
  });
import { jsx as cop } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ncS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function icS(t) {
  const e = ncS(11),
    {
      startedAtMs: n,
      durationMs: i,
      fill: r,
      fillColor: s
    } = t,
    o = r === void 0 ? "visible" : r;
  mHt("TranscriptCard.Timeout");
  const a = n === void 0 ? 0 : Math.min(i, Math.max(0, Date.now() - n));
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    className: "ui-10l6tqk ui-1ey2m1c ui-u96u03 ui-3m8u43 ui-36qwtl ui-99zy06 ui-b3r6kr ui-47corl"
  }, e[0] = l) : l = e[0];
  const c = l,
    u = `${-a}ms`,
    d = `${i}ms`,
    h = s ?? "var(--cursor-bg-accent)";
  let p;
  e[1] !== u || e[2] !== d || e[3] !== h ? (p = {
    ...c.style,
    "--ui-transcript-timeout-delay": u,
    "--ui-transcript-timeout-duration": d,
    "--ui-transcript-timeout-fill": h
  }, e[1] = u, e[2] = d, e[3] = h, e[4] = p) : p = e[4];
  let f;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (f = {
    0: {
      className: "ui-5yr21d ui-h8yej3 ui-am0erz ui-19w6rv ui-j03kij ui-12n081g ui-1swf7pw ui-1esw782 ui-1u6ievf"
    },
    1: {
      className: "ui-5yr21d ui-h8yej3 ui-am0erz ui-19w6rv ui-12n081g ui-1swf7pw ui-1esw782 ui-1u6ievf ui-g01cxk ui-1a5igra"
    }
  }, e[5] = f) : f = e[5];
  const g = f[(o === "hidden") << 0];
  let _;
  e[6] !== g ? (_ = cop("div", {
    ...g
  }), e[6] = g, e[7] = _) : _ = e[7];
  let b;
  return e[8] !== p || e[9] !== _ ? (b = cop("div", {
    "aria-hidden": !0,
    className: c.className,
    "data-component": "transcript-card-timeout",
    style: p,
    children: _
  }), e[8] = p, e[9] = _, e[10] = b) : b = e[10], b;
}
var rcS = L({
    "TranscriptCardTimeout.js"() {
      "use strict";

      E(), y0t();
    }
  }),
  Bd,
  fwe = L({
    "TranscriptCard.js"() {
      "use strict";

      E(), tlS(), slS(), dlS(), flS(), blS(), wlS(), IlS(), PlS(), NlS(), BlS(), HlS(), VlS(), QlS(), tcS(), rcS(), Bd = {
        Root: zlS,
        Media: $lS,
        Content: elS,
        Rows: ecS,
        Row: XlS,
        Footer: rlS,
        Header: ulS,
        HeaderLeading: RlS,
        HeaderContent: mlS,
        HeaderTrailing: FlS,
        HeaderIcon: ElS,
        HeaderTitle: DlS,
        HeaderDescription: _lS,
        HeaderExpand: klS,
        Timeout: icS
      };
    }
  });
import { jsx as s0n, jsxs as scS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ocS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as uop, useRef as dop, useEffect as hop } from "./react-runtime/react/esm-index-production.js";
function acS() {
  return a0n.body;
}
function lcS() {
  return a0n.streamingFade;
}
function ccS() {
  return [JCa, a0n.expandButton];
}
function ucS(t) {
  return [a0n.expandIcon, t ? a0n.expandIconVisible : null];
}
function dcS(t) {
  const e = t.querySelector(".ui-scroll-area__viewport");
  return e ? e.scrollHeight > e.clientHeight + ZCa : t.scrollHeight > t.clientHeight + ZCa;
}
function o0n(t) {
  const e = ocS(63),
    {
      header: n,
      headerTitle: i,
      children: r,
      loading: s,
      expanded: o,
      expandable: a,
      defaultExpanded: l,
      collapsedHeight: c,
      onHeaderClick: u,
      onExpandChange: d,
      headerVariant: h,
      headerDivider: p,
      rootStyle: f,
      headerStyle: g
    } = t,
    _ = s === void 0 ? !1 : s,
    b = l === void 0 ? !1 : l,
    y = c === void 0 ? pop : c,
    S = h === void 0 ? "default" : h,
    [k, w] = $he(b),
    T = o ?? k,
    [I, A] = uop(!1),
    [P, M] = uop(!1),
    N = dop(null),
    O = dop(!1),
    U = r != null && r !== !1,
    j = a ?? I,
    $ = p ?? (U && S === "default");
  let H;
  e[0] !== y || e[1] !== T || e[2] !== _ ? (H = yr({
    rootClass: "ui-tool-call-card__body",
    stylexStyles: acS(),
    style: !_ && !T ? {
      maxHeight: y,
      overflow: "hidden"
    } : void 0
  }), e[0] = y, e[1] = T, e[2] = _, e[3] = H) : H = e[3];
  const W = H;
  let z;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (z = yn(lcS()), e[4] = z) : z = e[4];
  const K = z;
  let G;
  e[5] !== T ? (G = yr({
    rootClass: "ui-tool-call-card__expand-button",
    stylexStyles: ccS(),
    className: T ? "ui-tool-call-card__expand-button--expanded" : "ui-tool-call-card__expand-button--collapsed"
  }), e[5] = T, e[6] = G) : G = e[6];
  const Y = G;
  let Q;
  e[7] !== T ? (Q = yn(ucS(T)), e[7] = T, e[8] = Q) : Q = e[8];
  const X = Q;
  let ee;
  e[9] !== U || e[10] !== _ ? (ee = () => {
    if (!_ || !U) {
      M(!1);
      return;
    }
    const me = N.current;
    if (!me) return;
    const fe = () => {
      const Ee = dcS(me);
      M(ye => ye === Ee ? ye : Ee);
    };
    let be;
    const ge = () => {
        be === void 0 && (be = requestAnimationFrame(() => {
          be = void 0, fe();
        }));
      },
      _e = new ResizeObserver(ge);
    _e.observe(me);
    for (const Ee of Array.from(me.querySelectorAll(".ui-scroll-area__viewport"))) _e.observe(Ee);
    return ge(), () => {
      be !== void 0 && cancelAnimationFrame(be), _e.disconnect();
    };
  }, e[9] = U, e[10] = _, e[11] = ee) : ee = e[11];
  let te;
  e[12] !== y || e[13] !== U || e[14] !== _ ? (te = [y, U, _], e[12] = y, e[13] = U, e[14] = _, e[15] = te) : te = e[15], hop(ee, te);
  let ie;
  e[16] !== a || e[17] !== T || e[18] !== U || e[19] !== _ ? (ie = () => {
    if (a !== void 0) {
      O.current = !1, A(!1);
      return;
    }
    if (_ || !U || T) return;
    const me = N.current;
    if (!me) return;
    let fe;
    const be = () => {
        fe === void 0 && (fe = requestAnimationFrame(() => {
          fe = void 0;
          const _e = me.scrollHeight > me.clientHeight;
          _e !== O.current && (O.current = _e, A(_e));
        }));
      },
      ge = new ResizeObserver(be);
    return ge.observe(me), be(), () => {
      fe !== void 0 && cancelAnimationFrame(fe), ge.disconnect();
    };
  }, e[16] = a, e[17] = T, e[18] = U, e[19] = _, e[20] = ie) : ie = e[20];
  let re;
  e[21] !== y || e[22] !== a || e[23] !== T || e[24] !== U || e[25] !== _ ? (re = [y, _, U, T, a], e[21] = y, e[22] = a, e[23] = T, e[24] = U, e[25] = _, e[26] = re) : re = e[26], hop(ie, re);
  let se;
  e[27] !== o || e[28] !== T || e[29] !== d || e[30] !== w ? (se = () => {
    const me = !T;
    o === void 0 && w(me), d?.(me);
  }, e[27] = o, e[28] = T, e[29] = d, e[30] = w, e[31] = se) : se = e[31];
  const oe = se;
  let le;
  e[32] !== f ? (le = [JCa, f], e[32] = f, e[33] = le) : le = e[33];
  let ce;
  e[34] !== n || e[35] !== g || e[36] !== i || e[37] !== S || e[38] !== u || e[39] !== $ ? (ce = s0n(Bd.Header, {
    variant: S,
    withDivider: $,
    title: i,
    onClick: u,
    rootStyle: g,
    children: n
  }), e[34] = n, e[35] = g, e[36] = i, e[37] = S, e[38] = u, e[39] = $, e[40] = ce) : ce = e[40];
  let ae;
  e[41] !== W || e[42] !== r || e[43] !== U ? (ae = U ? s0n("div", {
    ref: N,
    className: W.className,
    style: W.style,
    children: r
  }) : null, e[41] = W, e[42] = r, e[43] = U, e[44] = ae) : ae = e[44];
  let de;
  e[45] !== U || e[46] !== _ || e[47] !== P ? (de = _ && U && P ? s0n("div", {
    className: K.className,
    style: K.style
  }) : null, e[45] = U, e[46] = _, e[47] = P, e[48] = de) : de = e[48];
  let ue;
  e[49] !== Y || e[50] !== X || e[51] !== j || e[52] !== T || e[53] !== U || e[54] !== _ || e[55] !== oe ? (ue = !_ && U && j ? s0n("button", {
    type: "button",
    className: Y.className,
    style: Y.style,
    "data-tool-call-card-marker": "button",
    onClick: oe,
    children: s0n("span", {
      className: X.className,
      style: X.style,
      children: s0n($t, {
        name: T ? "chevron-up" : "chevron-down",
        size: "sm"
      })
    })
  }) : null, e[49] = Y, e[50] = X, e[51] = j, e[52] = T, e[53] = U, e[54] = _, e[55] = oe, e[56] = ue) : ue = e[56];
  let pe;
  return e[57] !== le || e[58] !== ce || e[59] !== ae || e[60] !== de || e[61] !== ue ? (pe = scS(Bd.Root, {
    rootStyle: le,
    children: [ce, ae, de, ue]
  }), e[57] = le, e[58] = ce, e[59] = ae, e[60] = de, e[61] = ue, e[62] = pe) : pe = e[62], pe;
}
var pop,
  ZCa,
  JCa,
  a0n,
  $vi = L({
    "ToolCallCard.js"() {
      "use strict";

      E(), Za(), w2e(), Zu(), fwe(), xd(), pop = 80, ZCa = 2, JCa = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, a0n = {
        body: {
          kWkggS: "ui-jbqb8w",
          $$css: !0
        },
        streamingFade: {
          kVAEAm: "ui-10l6tqk",
          krVfgx: "ui-1ey2m1c",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          kZKoxP: "ui-1vatr1o",
          kKwaWg: "ui-u5sbjj",
          kfzvcC: "ui-47corl",
          $$css: !0
        },
        expandButton: {
          kVAEAm: "ui-10l6tqk",
          kbCHJM: "ui-u96u03",
          kCIrl2: "ui-3m8u43",
          krVfgx: "ui-1ey2m1c",
          kZKoxP: "ui-1a6rlst",
          kLKAdn: "ui-exx8yu",
          kpe85a: "ui-1xpa7k",
          kGO01o: "ui-1mmyrcj",
          kE3dHu: "ui-1uhho1l",
          kGNEyG: "ui-uk3077",
          kWkggS: "ui-jbqb8w",
          kKwaWg: "ui-u5sbjj",
          kEafiO: "ui-972fbf",
          kPef9Z: "ui-1ejq31n",
          kWqL5O: "ui-gfja2r",
          kSWEuD: "ui-11pwa6s",
          kt9PQ7: "ui-1qhh985",
          kfdmCh: "ui-1sy0etr",
          kZ1KPB: "ui-yj58a3",
          k4WBpm: "ui-1b16gh4",
          kkrTdU: "ui-1ypdohk",
          k1xSpc: "ui-78zum5",
          kjj79g: "ui-l56j7k",
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          $$css: !0
        },
        expandIcon: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-16bvwqk",
          kZKoxP: "ui-1a6rlst",
          kMwMTN: "ui-19aaqeu ui-1xd8g3f",
          kSiTet: "ui-g01cxk ui-15aqy90",
          k1ekBW: "ui-1mz1wvm",
          kIyJzY: "ui-g3p6pi",
          kAMwcw: "ui-6ekqhr",
          $$css: !0
        },
        expandIconVisible: {
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      };
    }
  });
import { jsx as _8r, jsxs as hcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as pcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function mop(t) {
  return [k0t.root, t ? k0t.clickable : null, t ? gop : null];
}
function eTa(t = "default") {
  return [k0t.action, t === "dimmed" ? k0t.actionDimmed : null];
}
function fop(t = "default") {
  return [k0t.details, t === "dimmed" ? k0t.detailsDimmed : null];
}
function DC(t) {
  const e = pcS(35),
    {
      action: n,
      details: i,
      icon: r,
      tone: s,
      onClick: o,
      onContextMenu: a,
      rootStyle: l,
      detailsStyle: c
    } = t,
    u = s === void 0 ? "default" : s,
    d = t.loading === !0;
  let h;
  e[0] !== o || e[1] !== l ? (h = yr({
    rootClass: "ui-tool-call-line",
    stylexStyles: [mop(o != null), l],
    className: pi(o && "ui-tool-call-line--clickable")
  }), e[0] = o, e[1] = l, e[2] = h) : h = e[2];
  const p = h;
  let f;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (f = yr({
    rootClass: "ui-tool-call-line-icon",
    stylexStyles: k0t.icon
  }), e[3] = f) : f = e[3];
  const g = f;
  let _;
  e[4] !== d || e[5] !== u ? (_ = yr({
    rootClass: "ui-tool-call-line-action",
    stylexStyles: eTa(u),
    className: d ? "ui-tool-call-line-shimmer" : void 0
  }), e[4] = d, e[5] = u, e[6] = _) : _ = e[6];
  const b = _;
  let y;
  e[7] !== c || e[8] !== u ? (y = yr({
    rootClass: "ui-tool-call-line-details",
    stylexStyles: [fop(u), c]
  }), e[7] = c, e[8] = u, e[9] = y) : y = e[9];
  const S = y,
    k = o ? "button" : void 0,
    w = o ? 0 : void 0,
    T = o ? "" : void 0;
  let I;
  e[10] !== o ? (I = o ? O => {
    (O.key === "Enter" || O.key === " ") && (O.preventDefault(), o());
  } : void 0, e[10] = o, e[11] = I) : I = e[11];
  let A;
  e[12] !== r ? (A = r && _8r("span", {
    className: g.className,
    style: g.style,
    children: r
  }), e[12] = r, e[13] = A) : A = e[13];
  let P;
  e[14] !== n || e[15] !== b || e[16] !== t.action || e[17] !== t.loading || e[18] !== u ? (P = n != null && _8r("span", {
    className: b.className,
    style: b.style,
    children: t.loading === !0 && t.action !== void 0 ? _8r(tGe, {
      color: u === "dimmed" ? "tertiary" : "secondary",
      children: t.action
    }) : n
  }), e[14] = n, e[15] = b, e[16] = t.action, e[17] = t.loading, e[18] = u, e[19] = P) : P = e[19];
  let M;
  e[20] !== i || e[21] !== S ? (M = i && _8r("span", {
    className: S.className,
    style: S.style,
    children: i
  }), e[20] = i, e[21] = S, e[22] = M) : M = e[22];
  let N;
  return e[23] !== o || e[24] !== a || e[25] !== p.className || e[26] !== p.style || e[27] !== P || e[28] !== M || e[29] !== k || e[30] !== w || e[31] !== T || e[32] !== I || e[33] !== A ? (N = hcS("div", {
    role: k,
    tabIndex: w,
    className: p.className,
    style: p.style,
    "data-tool-call-line-clickable": T,
    onClick: o,
    onContextMenu: a,
    onKeyDown: I,
    children: [A, P, M]
  }), e[23] = o, e[24] = a, e[25] = p.className, e[26] = p.style, e[27] = P, e[28] = M, e[29] = k, e[30] = w, e[31] = T, e[32] = I, e[33] = A, e[34] = N) : N = e[34], N;
}
var gop,
  k0t,
  gae = L({
    "ToolCallLine.js"() {
      "use strict";

      E(), Hrt(), rv(), Zu(), gop = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, k0t = {
        root: {
          k1xSpc: "ui-78zum5",
          kGNEyG: "ui-6s0dn4",
          kOIVth: "ui-11twubx",
          khDVqt: "ui-uxw1ft",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          kfSwDN: "ui-87ps6o",
          kGuDYH: "ui-hwpfco",
          kLWn49: "ui-1bcdmom",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        icon: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kmuXW: "ui-2lah0s",
          kLWn49: "ui-14ju556",
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        action: {
          kMwMTN: "ui-19aaqeu ui-dezrh0",
          k63SB2: "ui-20ajya",
          kmuXW: "ui-2lah0s",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          $$css: !0
        },
        details: {
          kMwMTN: "ui-4b2ntj ui-7wfkjj",
          kVQacm: "ui-b3r6kr",
          kg5iWk: "ui-lyipyv",
          k1ekBW: "ui-t3l3uh",
          kIyJzY: "ui-7pq1vu",
          kAMwcw: "ui-1bt1wk1",
          kcqcaj: "ui-ss6m8b",
          $$css: !0
        },
        actionDimmed: {
          kMwMTN: "ui-4b2ntj",
          $$css: !0
        },
        detailsDimmed: {
          kMwMTN: "ui-1e4uaio",
          $$css: !0
        }
      };
    }
  }),
  vop = {};
fa(vop, {
  VirtualizedDiff: () => iTa
});
import { jsx as zrt, jsxs as _op, Fragment as mcS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as bop, useState as tTa, useEffect as nTa, memo as gcS, useMemo as w0t, useCallback as l0n } from "./react-runtime/react/esm-index-production.js";
function yop(t, e, n) {
  const i = [];
  for (let r = 0; r < t.length; r += e) {
    const s = t.slice(r, r + e);
    i.push({
      key: n ? `group-${r}` : `group-${r}-${s.length}`,
      startLineIndex: r,
      items: s
    });
  }
  return i;
}
function vcS(t, e) {
  const n = t.item;
  if (kw(n)) return 1;
  if ("left" in n) {
    const i = n;
    return e.rowCountForPair(i.left?.content, i.right?.content);
  }
  return e.rowCountFor(n.content);
}
function _cS(t) {
  const e = fcS(33),
    {
      group: n,
      intersectionObserver: i,
      initialVirtualizedLineCount: r,
      lineHeightPx: s,
      showExpandButtons: o,
      onRootWidthChange: a,
      onVisibilityChange: l,
      renderItem: c,
      trackRootWidth: u,
      wrapLayout: d
    } = t,
    h = bop(null),
    p = HQh(),
    [f, g] = tTa(n.startLineIndex < r);
  let _, b;
  e[0] !== i || e[1] !== a || e[2] !== u ? (_ = () => {
    const O = h.current;
    if (O) return i.observe(O, U => {
      const j = u ? U.rootBounds?.width ?? null : null;
      j && j > 0 && a(j);
      const $ = U.isIntersecting;
      g(H => H === $ ? H : $);
    });
  }, b = [i, a, u], e[0] = i, e[1] = a, e[2] = u, e[3] = _, e[4] = b) : (_ = e[3], b = e[4]), nTa(_, b);
  let y, S;
  e[5] !== n.key || e[6] !== f || e[7] !== l ? (y = () => {
    l(n.key, f);
  }, S = [n.key, f, l], e[5] = n.key, e[6] = f, e[7] = l, e[8] = y, e[9] = S) : (y = e[8], S = e[9]), nTa(y, S);
  let k, w, T;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (T = yn(XX1()), k = h, w = pi("ui-default-diff__virtual-group-wrapper", T.className), e[10] = k, e[11] = w, e[12] = T) : (k = e[10], w = e[11], T = e[12]);
  const I = T.style;
  let A;
  if (e[13] !== n.items || e[14] !== s || e[15] !== o || e[16] !== p || e[17] !== d) {
    let O;
    e[19] !== s || e[20] !== o || e[21] !== p || e[22] !== d ? (O = (U, j) => U + (kw(j.item) ? nZh(s, o && (j.item.unloadedEdge === void 0 || p !== "unavailable"), j.item.lineCount) : s * (d ? vcS(j, d) : 1)), e[19] = s, e[20] = o, e[21] = p, e[22] = d, e[23] = O) : O = e[23], A = n.items.reduce(O, 0), e[13] = n.items, e[14] = s, e[15] = o, e[16] = p, e[17] = d, e[18] = A;
  } else A = e[18];
  let P;
  e[24] !== A ? (P = {
    ...I,
    minHeight: A
  }, e[24] = A, e[25] = P) : P = e[25];
  let M;
  e[26] !== n.items || e[27] !== f || e[28] !== c ? (M = f ? n.items.map(c) : null, e[26] = n.items, e[27] = f, e[28] = c, e[29] = M) : M = e[29];
  let N;
  return e[30] !== M || e[31] !== P ? (N = zrt("div", {
    ref: k,
    className: w,
    style: P,
    children: M
  }), e[30] = M, e[31] = P, e[32] = N) : N = e[32], N;
}
function iTa({
  intersectionObserver: t,
  initialVirtualizedLineCount: e = Sop,
  virtualizationGroupSize: n = kop,
  trackRootWidth: i = !0,
  stableGroupKeys: r = !1,
  fontSizePx: s = Egi,
  gutterFontSizePx: o = Igi,
  lineHeightPx: a = Ekn,
  initialRevealedRanges: l,
  stylexStyles: c,
  ...u
}) {
  const {
      renderItems: d,
      diffLines: h,
      visibleLineTokens: p,
      asyncLineTokens: f,
      precomputedLineTokens: g,
      showLineNumbers: _,
      showPlusMinus: b,
      coloredLineNumbers: y,
      showAccentStrip: S,
      tabSize: k,
      className: w,
      style: T,
      showScrollbar: I,
      wordWrap: A,
      viewMode: P,
      minSplitViewWidth: M,
      unloadedUnchangedFetchState: N
    } = nBr(u),
    O = Oe => zrt($Qh, {
      state: N,
      children: Oe
    }),
    U = w0t(() => Math.max(1, Math.floor(n)), [n]),
    j = w0t(() => Math.max(0, Math.floor(e)), [e]),
    $ = u.expandableUnchanged ?? !1,
    H = $ || u.onRequestExpandUnchanged !== void 0,
    [W, z] = BSa(P, M),
    {
      expandedRenderItems: K,
      revealedRanges: G,
      handleExpandUp: Y,
      handleExpandDown: Q,
      handleExpandAll: X
    } = qSa(d, h, $, l, u.onRequestExpandUnchanged),
    ee = jo(u.onRevealedRangesChange);
  nTa(() => {
    ee.current?.(G);
  }, [G, ee]);
  const te = w0t(() => Ikn(K), [K]),
    ie = XQh(te, u, W),
    {
      wrapLayout: re,
      measureRow: se
    } = CSa({
      enabled: A,
      tabSize: k,
      viewMode: W,
      showLineNumbers: _,
      showPlusMinus: b,
      showAccentStrip: S,
      interactionEnabled: ie.enabled
    }),
    oe = ie.selectionBounds != null ? `${ie.selectionBounds.a}-${ie.selectionBounds.b}` : null,
    {
      scrollRootRef: le,
      overlayDockContentClass: ce,
      renderOverlayDock: ae
    } = eZh({
      overlaySelectionActionsVisible: ie.overlaySelectionActionsVisible,
      selectionRangeKey: oe,
      rowCount: ie.rowCount,
      viewMode: W,
      selectionOverlaySplitPane: ie.selectionOverlaySplitPane
    }),
    de = jo(u.scrollableRef),
    ue = l0n(Oe => {
      le.current = Oe, z(Oe), de.current?.(Oe);
    }, [le, z, de]),
    pe = W === "split" && ie.overlaySelectionActionsVisible ? ie.selectionOverlaySplitPane ?? "right" : null,
    me = W === "split",
    fe = w0t(() => me ? Cgi(ygi(te)) : [], [me, te]),
    be = w0t(() => me ? yop(fe, U, r) : [], [me, fe, U, r]),
    ge = w0t(() => me ? [] : yop(te, U, r), [me, te, U, r]),
    _e = me ? fe.length : te.length,
    [Ee, ye] = tTa(() => new Set()),
    Te = bop(r);
  Te.current !== r && (Te.current = r, ye(new Set()));
  const Ce = l0n((Oe, Je) => {
      ye(it => {
        if (it.has(Oe) === Je) return it;
        const rt = new Set(it);
        return Je ? rt.add(Oe) : rt.delete(Oe), rt;
      });
    }, []),
    De = w0t(() => {
      const Oe = me ? be : ge,
        Je = [];
      for (const it of Oe) (it.startLineIndex < j || Ee.has(it.key)) && Je.push(...it.items);
      return Je;
    }, [me, j, be, ge, Ee]),
    Me = tBr({
      lineTokenizer: u.lineTokenizer,
      entries: De,
      original: u.original,
      modified: u.modified,
      language: u.language,
      existingLineTokens: u.precomputedLineTokens,
      enabled: !u.sync
    }) ?? f,
    [Fe, we] = tTa(void 0),
    $e = w0t(() => {
      if (!(!i || Fe === void 0 || A)) return {
        minWidth: `max(100%, ${Fe}px)`
      };
    }, [i, Fe, A]),
    Le = l0n(Oe => {
      we(Je => Je === Oe ? Je : Oe);
    }, []),
    qe = l0n(Oe => zrt(xgi, {
      entry: Oe,
      side: "left",
      visibleLineTokens: p,
      asyncLineTokens: Me,
      precomputedLineTokens: g,
      showLineNumbers: _,
      coloredLineNumbers: y,
      showAccentStrip: S,
      onExpandUp: Y,
      onExpandDown: Q,
      onExpandAll: X,
      splitPaneInteraction: ie.enabled ? ie.splitPaneInteraction : void 0,
      wrapLayout: re
    }, Oe.key), [Me, y, g, S, _, p, Y, Q, X, ie.enabled, ie.splitPaneInteraction, re]),
    Ue = l0n(Oe => zrt(xgi, {
      entry: Oe,
      side: "right",
      visibleLineTokens: p,
      asyncLineTokens: Me,
      precomputedLineTokens: g,
      showLineNumbers: _,
      coloredLineNumbers: y,
      showAccentStrip: S,
      onExpandUp: Y,
      onExpandDown: Q,
      onExpandAll: X,
      splitPaneInteraction: ie.enabled ? ie.splitPaneInteraction : void 0,
      wrapLayout: re
    }, Oe.key), [Me, y, g, S, _, p, Y, Q, X, ie.enabled, ie.splitPaneInteraction, re]),
    Pe = l0n(Oe => zrt(Agi, {
      entry: Oe,
      visibleLineTokens: p,
      asyncLineTokens: Me,
      precomputedLineTokens: g,
      showLineNumbers: _,
      showPlusMinus: b,
      coloredLineNumbers: y,
      showAccentStrip: S,
      onExpandUp: Y,
      onExpandDown: Q,
      onExpandAll: X,
      lineInteraction: ie.enabled ? ie.lineInteractionForEntry : void 0,
      wrapLayout: re
    }, Oe.key), [Me, y, g, S, _, b, p, Y, Q, X, ie.enabled, ie.lineInteractionForEntry, re]);
  return O(me ? zrt(USa, {
    className: pi(w, ie.enabled && "ui-default-diff--interaction"),
    style: T,
    fontSizePx: s,
    gutterFontSizePx: o,
    lineHeightPx: a,
    showScrollbar: I,
    tabSize: k,
    minHeight: _e * a,
    wordWrap: A,
    stylexStyles: c,
    scrollableRef: ue,
    splitOverlayPane: pe,
    splitOverlayContentClassName: ce,
    splitOverlayChildren: ae(ie.overlaySelectionActions),
    leftChildren: _op(mcS, {
      children: [se, be.map(Oe => zrt(b8r, {
        group: Oe,
        intersectionObserver: t,
        initialVirtualizedLineCount: j,
        lineHeightPx: a,
        showExpandButtons: H,
        onRootWidthChange: Le,
        onVisibilityChange: Ce,
        renderItem: qe,
        trackRootWidth: i,
        wrapLayout: re
      }, Oe.key))]
    }),
    rightChildren: be.map(Oe => zrt(b8r, {
      group: Oe,
      intersectionObserver: t,
      initialVirtualizedLineCount: j,
      lineHeightPx: a,
      showExpandButtons: H,
      onRootWidthChange: Le,
      onVisibilityChange: Ce,
      renderItem: Ue,
      trackRootWidth: i,
      wrapLayout: re
    }, Oe.key))
  }) : _op(eBr, {
    className: pi(w, ie.enabled && "ui-default-diff--interaction"),
    style: T,
    fontSizePx: s,
    gutterFontSizePx: o,
    lineHeightPx: a,
    showScrollbar: I,
    tabSize: k,
    minHeight: _e * a,
    contentStyle: $e,
    contentClassName: ce,
    wordWrap: A,
    stylexStyles: c,
    scrollableRef: ue,
    children: [se, ge.map(Oe => zrt(b8r, {
      group: Oe,
      intersectionObserver: t,
      initialVirtualizedLineCount: j,
      lineHeightPx: a,
      showExpandButtons: H,
      onRootWidthChange: Le,
      onVisibilityChange: Ce,
      renderItem: Pe,
      trackRootWidth: i,
      wrapLayout: re
    }, Oe.key)), ae(ie.overlaySelectionActions)]
  }));
}
var Sop,
  kop,
  b8r,
  wop = L({
    "VirtualizedDiff.js"() {
      "use strict";

      E(), Za(), Goe(), rv(), M5e(), V9r(), Rgi(), BQh(), ASa(), X9r(), ZQh(), tZh(), $9r(), Sop = 200, kop = 64, b8r = gcS(_cS);
    }
  });
import { jsx as iL, jsxs as vHt, Fragment as rTa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as bcS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { lazy as sTa, memo as ycS, useMemo as Vrt, useRef as ScS, useCallback as C0t, useLayoutEffect as kcS, Suspense as oTa } from "./react-runtime/react/esm-index-production.js";
function aTa(t) {
  return [MD.root, t.minimal ? MD.minimal : null, t.minimal && t.deleteKind ? MD.deleteMinimal : null];
}
function Cop() {
  return [$op, MD.minimalHeader];
}
function Top() {
  return MD.planIcon;
}
function y8r(t) {
  return [MD.filename, t.minimal ? MD.filenameMinimal : null, t.minimal && !t.deleteKind ? MD.filenameMinimalHoverHighlight : null, t.deleteKind ? MD.filenameDelete : null];
}
function Eop() {
  return MD.filenameButton;
}
function Iop(t) {
  return [MD.stats, t.minimal ? MD.statsMinimal : null];
}
function xop() {
  return MD.additions;
}
function Aop() {
  return MD.deletions;
}
function Rop(t) {
  return [MD.minimalExpandButton, t.expanded ? MD.minimalExpandButtonExpanded : null];
}
function Pop(t) {
  return [MD.minimalExpandIcon, t.expanded ? MD.minimalExpandIconExpanded : null];
}
function Mop() {
  return MD.minimalContent;
}
function Dop() {
  return MD.content;
}
function Nop() {
  return MD.preview;
}
function Lop(t) {
  return [MD.scrollArea, t.expanded ? MD.expandedScrollArea : null];
}
function lTa(t) {
  const e = bcS(3),
    {
      content: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    className: "ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b ui-uve7l6 ui-16b7oty ui-1rgtt3y ui-o7x2bt ui-1heor9g ui-13r5tfd ui-1sdyfia"
  }, e[0] = i) : i = e[0];
  const r = i;
  let s;
  return e[1] !== n ? (s = iL("pre", {
    className: r.className,
    style: r.style,
    children: n
  }), e[1] = n, e[2] = s) : s = e[2], s;
}
function wcS(t) {
  const e = Math.max(t.lastIndexOf("/"), t.lastIndexOf("\\"));
  return e === -1 ? t : t.slice(e + 1);
}
function Oop(t) {
  const e = Fop(t);
  if (e === 0) return 0;
  let n = 0;
  for (let i = 0; i < e; i++) {
    const r = t.charCodeAt(i);
    (r === 10 || r === 13 && t.charCodeAt(i + 1) !== 10) && n++;
  }
  return n + 1;
}
function CcS(t) {
  return t.toLowerCase().endsWith(".plan.md");
}
function TcS(t) {
  return S8r || (S8r = document.createElement("canvas"), Hvi = S8r.getContext("2d")), Hvi ? (Hvi.font = getComputedStyle(t).font, Hvi.measureText("x").width) : 0;
}
function EcS(t, e) {
  let n = 0;
  for (const i of t) if (i === " ") n++;else if (i === "	") n += e;else break;
  return n;
}
function IcS(t, e) {
  if (e <= 0 || t.length === 0) return "";
  let n = t.length;
  for (; n > 0;) {
    const r = t.charCodeAt(n - 1);
    if (r !== 10 && r !== 13) break;
    n--;
  }
  if (n === 0) return "";
  let i = 0;
  for (let r = n - 1; r >= 0; r--) {
    const s = t.charCodeAt(r),
      o = s === 10,
      a = s === 13 && t.charCodeAt(r + 1) !== 10;
    if ((o || a) && (i++, i === e)) return t.slice(r + 1, n);
  }
  return t.slice(0, n);
}
function Fop(t) {
  let e = t.length;
  for (; e > 0;) {
    const n = t.charCodeAt(e - 1);
    if (n !== 10 && n !== 13) break;
    e--;
  }
  return e;
}
function xcS(t, e) {
  const n = Ckn(t, e);
  let i = 0;
  for (let r = 0; r < n.length; r++) {
    const s = n[r];
    if (kw(s)) {
      r === 0 || r === n.length - 1 || i++;
      continue;
    }
    i++;
  }
  return i;
}