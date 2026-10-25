import { jsx as hae, jsxs as U7r, Fragment as OsS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Urt } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as FsS, useContext as BsS, useId as UsS } from "./react-runtime/react/esm-index-production.js";
function Kip(t) {
  const e = BsS(sCa);
  if (e === null) throw new Error(`CardList.${t} must be used within CardList.Section`);
  return e;
}
function jsS(t) {
  const e = Urt(7),
    {
      "aria-label": n,
      children: i,
      contentInset: r,
      scrollMode: s
    } = t,
    o = r === void 0 ? "page" : r,
    a = s === void 0 ? "contained" : s;
  let l;
  e[0] !== i || e[1] !== o || e[2] !== a ? (l = a === "contained" ? hae(Uf, {
    contentStyle: [jrt.sectionStack, jrt.content, o === "none" && jrt.contentFlush],
    "data-card-list-content-inset": o,
    "data-component": "card-list-scroll",
    direction: "vertical",
    rootStyle: jrt.gutter,
    scrollbarVisibility: "never",
    children: i
  }) : hae("div", {
    "data-card-list-content-inset": o,
    "data-component": "card-list-content",
    ...{
      0: {
        className: "ui-8ky9kg ui-2imrbv ui-1qhopif ui-78zum5 ui-dt5ytf ui-uve7l6 ui-1w8q5y7 ui-1rgtt3y ui-9s6atj"
      },
      1: {
        className: "ui-8ky9kg ui-2imrbv ui-1qhopif ui-78zum5 ui-dt5ytf ui-exx8yu ui-13botnq ui-18d9i69 ui-1sudrl5"
      }
    }[(o === "none") << 0],
    children: i
  }), e[0] = i, e[1] = o, e[2] = a, e[3] = l) : l = e[3];
  const c = l;
  let u;
  return e[4] !== n || e[5] !== c ? (u = hae("section", {
    "aria-label": n,
    "data-component": "card-list-root",
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    children: c
  }), e[4] = n, e[5] = c, e[6] = u) : u = e[6], u;
}
function $sS(t) {
  const e = Urt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = hae("div", {
    "data-component": "card-list-content-inset",
    className: "ui-1qhopif ui-78zum5 ui-h8yej3 ui-euugli ui-9f619 ui-dt5ytf ui-t9g0qb ui-1lg90n0 ui-20eq2h ui-1h3bj18",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function HsS(t) {
  const e = Urt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = hae(Jt, {
    as: "div",
    color: "tertiary",
    "data-component": "card-list-empty",
    rootStyle: jrt.empty,
    size: "md",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function WsS(t) {
  const e = Urt(9),
    {
      children: n,
      id: i
    } = t,
    r = UsS();
  let s;
  e[0] !== r ? (s = {
    headingId: r
  }, e[0] = r, e[1] = s) : s = e[1];
  let o;
  e[2] !== n || e[3] !== r || e[4] !== i ? (o = hae("section", {
    "aria-labelledby": r,
    "data-card-list-section-id": i,
    "data-component": "card-list-section",
    className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-137clkk",
    children: n
  }), e[2] = n, e[3] = r, e[4] = i, e[5] = o) : o = e[5];
  let a;
  return e[6] !== s || e[7] !== o ? (a = hae(sCa, {
    value: s,
    children: o
  }), e[6] = s, e[7] = o, e[8] = a) : a = e[8], a;
}
function GsS(t) {
  const e = Urt(13),
    {
      count: n,
      emphasis: i,
      label: r,
      tone: s
    } = t,
    o = i === void 0 ? "default" : i,
    {
      headingId: a
    } = Kip("SectionHeader"),
    l = o === "muted" ? "secondary" : void 0;
  let c;
  e[0] !== s ? (c = yn(jrt.titleRow, s !== void 0 && Yip[s]), e[0] = s, e[1] = c) : c = e[1];
  let u;
  e[2] !== r || e[3] !== s ? (u = hae("span", {
    "data-card-list-tone": s,
    children: r
  }), e[2] = r, e[3] = s, e[4] = u) : u = e[4];
  let d;
  e[5] !== n ? (d = n === void 0 || n === 0 ? null : U7r(OsS, {
    children: [" ", hae(Jt, {
      color: "quaternary",
      numeric: !0,
      size: "sm",
      weight: "regular",
      children: n
    })]
  }), e[5] = n, e[6] = d) : d = e[6];
  let h;
  return e[7] !== a || e[8] !== l || e[9] !== c || e[10] !== u || e[11] !== d ? (h = hae("header", {
    "data-component": "card-list-section-header",
    className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n",
    children: U7r(Jt, {
      "aria-level": 2,
      as: "div",
      color: l,
      id: a,
      role: "heading",
      size: "sm",
      weight: "regular",
      ...c,
      children: [u, d]
    })
  }), e[7] = a, e[8] = l, e[9] = c, e[10] = u, e[11] = d, e[12] = h) : h = e[12], h;
}
function qsS(t) {
  const e = Urt(2),
    {
      children: n
    } = t;
  Kip("Items");
  let i;
  return e[0] !== n ? (i = hae("div", {
    "data-component": "card-list-items",
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-5cdhqx",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function zsS(t) {
  const e = Urt(2),
    {
      children: n
    } = t;
  let i;
  return e[0] !== n ? (i = hae("div", {
    "data-component": "card-list-row",
    className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-2lah0s",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
function VsS(t) {
  const e = Urt(30),
    {
      children: n,
      id: i,
      label: r,
      leading: s,
      onActivate: o,
      state: a,
      trailing: l
    } = t,
    c = a === void 0 ? "default" : a;
  let u;
  e[0] !== i || e[1] !== o ? (u = j => {
    o?.(i, j);
  }, e[0] = i, e[1] = o, e[2] = u) : u = e[2];
  const d = u;
  let h;
  e[3] !== i || e[4] !== o ? (h = j => {
    j.key !== "Enter" && j.key !== " " || (j.preventDefault(), o?.(i, j));
  }, e[3] = i, e[4] = o, e[5] = h) : h = e[5];
  const p = h,
    f = o !== void 0,
    g = f ? r : void 0,
    _ = f ? d : void 0,
    b = f ? p : void 0,
    y = f ? "button" : void 0,
    S = f ? 0 : void 0;
  let k;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (k = {
    0: {
      className: "ui--default-marker ui-1n2onr6 ui-78zum5 ui-12lumcd ui-euugli ui-phwom3 ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-dpxx8g ui-1wd3ewq ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-1m7fhj7 ui-jbqb8w ui-1k57tk5"
    },
    2: {
      className: "ui--default-marker ui-1n2onr6 ui-78zum5 ui-12lumcd ui-euugli ui-phwom3 ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-dpxx8g ui-1wd3ewq ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-1m7fhj7 ui-1k57tk5 ui-jbqb8w ui-qjnua1 ui-10co6l2 ui-1ypdohk"
    },
    1: {
      className: "ui--default-marker ui-1n2onr6 ui-78zum5 ui-12lumcd ui-euugli ui-phwom3 ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-dpxx8g ui-1wd3ewq ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-1m7fhj7 ui-1k57tk5 ui-i07v4r ui-1iuyybk ui-19wsfbc"
    },
    3: {
      className: "ui--default-marker ui-1n2onr6 ui-78zum5 ui-12lumcd ui-euugli ui-phwom3 ui-qr9sye ui-1yywrm5 ui-1f2e1fj ui-1t7xhzw ui-dpxx8g ui-1wd3ewq ui-uxw1ft ui-6ikm8r ui-10wlt62 ui-1m7fhj7 ui-1k57tk5 ui-1ypdohk ui-i07v4r ui-1iuyybk ui-19wsfbc"
    }
  }, e[6] = k) : k = e[6];
  const w = k[!!f << 1 | (c === "selected") << 0],
    T = s === void 0 ? !0 : void 0;
  let I;
  e[7] !== s || e[8] !== T ? (I = hae("div", {
    "aria-hidden": T,
    "data-component": "card-list-leading",
    className: "ui-78zum5 ui-y1keyj ui-2lwn1j ui-2lah0s ui-6s0dn4 ui-l56j7k",
    children: s
  }), e[7] = s, e[8] = T, e[9] = I) : I = e[9];
  let A;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (A = {
    0: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-17v7654 ui-1iusha1"
    },
    1: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-1iusha1 ui-1xpa7k"
    }
  }, e[10] = A) : A = e[10];
  const P = A[(l !== void 0) << 0];
  let M;
  e[11] !== n ? (M = hae("div", {
    "data-component": "card-list-item-main",
    className: "ui-78zum5 ui-2lwn1j ui-1mkiy5m ui-12lumcd ui-dt5ytf ui-l56j7k ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
    children: n
  }), e[11] = n, e[12] = M) : M = e[12];
  let N;
  e[13] !== l ? (N = l === void 0 ? null : hae("div", {
    "data-component": "card-list-trailing",
    className: "ui-3nfvp2 ui-2lah0s ui-6s0dn4 ui-g01cxk ui-cynye9 ui-aa8gfd ui-47corl ui-slz20d ui-1hdsbzh ui-19991ni ui-7pq1vu ui-6ekqhr",
    children: l
  }), e[13] = l, e[14] = N) : N = e[14];
  let O;
  e[15] !== P || e[16] !== M || e[17] !== N ? (O = U7r("div", {
    "data-component": "card-list-item-content",
    ...P,
    children: [M, N]
  }), e[15] = P, e[16] = M, e[17] = N, e[18] = O) : O = e[18];
  let U;
  return e[19] !== i || e[20] !== f || e[21] !== w || e[22] !== I || e[23] !== O || e[24] !== g || e[25] !== _ || e[26] !== b || e[27] !== y || e[28] !== S ? (U = U7r("article", {
    "aria-label": g,
    "data-card-list-item": !0,
    "data-card-list-item-id": i,
    "data-card-list-item-interactive": f,
    "data-component": "card-list-item",
    onClick: _,
    onKeyDown: b,
    role: y,
    tabIndex: S,
    ...w,
    children: [I, O]
  }), e[19] = i, e[20] = f, e[21] = w, e[22] = I, e[23] = O, e[24] = g, e[25] = _, e[26] = b, e[27] = y, e[28] = S, e[29] = U) : U = e[29], U;
}
function KsS(t) {
  const e = Urt(8),
    {
      collapsedLabel: n,
      expandedLabel: i,
      onStateChange: r,
      state: s
    } = t,
    o = n === void 0 ? "More" : n,
    a = i === void 0 ? "Show less" : i,
    l = s === "collapsed" ? "expanded" : "collapsed",
    c = s === "expanded";
  let u;
  e[0] !== l || e[1] !== r ? (u = () => r(l), e[0] = l, e[1] = r, e[2] = u) : u = e[2];
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    root: jrt.overflowToggleRoot,
    iconWrapper: jrt.overflowToggleIcon
  }, e[3] = d) : d = e[3];
  const h = s === "collapsed" ? o : a;
  let p;
  return e[4] !== c || e[5] !== u || e[6] !== h ? (p = hae(cwe, {
    "aria-expanded": c,
    "data-card-list-item": "",
    "data-card-list-item-id": "overflow-toggle",
    "data-project-list-overflow-toggle": "",
    onClick: u,
    reserveIconSpace: !0,
    stylexStyles: d,
    tone: "muted",
    children: h
  }), e[4] = c, e[5] = u, e[6] = h, e[7] = p) : p = e[7], p;
}
var jrt,
  Yip,
  sCa,
  uwe,
  Xip = L({
    "CardList.js"() {
      "use strict";

      E(), Za(), B7r(), y2(), Ob(), jrt = {
        gutter: {
          k71WvV: "ui-8ky9kg",
          keTefX: "ui-2imrbv",
          $$css: !0
        },
        sectionStack: {
          kOIVth: "ui-1qhopif",
          $$css: !0
        },
        content: {
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kLKAdn: "ui-uve7l6",
          kwRFfy: "ui-1w8q5y7",
          kGO01o: "ui-1rgtt3y",
          kZCmMZ: "ui-9s6atj",
          $$css: !0
        },
        contentFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-13botnq",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1sudrl5",
          $$css: !0
        },
        titleRow: {
          k1xSpc: "ui-78zum5",
          k7Eaqz: "ui-euugli",
          kwnvtZ: "ui-1a02dak",
          kGNEyG: "ui-1pha0wt",
          kOIVth: "ui-pkkfsy",
          $$css: !0
        },
        empty: {
          kzqmXN: "ui-h8yej3",
          k9WMMc: "ui-2b8uid",
          kLKAdn: "ui-1t8xvyj",
          kwRFfy: "ui-19bzwdx",
          kGO01o: "ui-usxwy5",
          kZCmMZ: "ui-v853mj",
          $$css: !0
        },
        overflowToggleRoot: {
          kE3dHu: "ui-1uhho1l",
          $$css: !0
        },
        overflowToggleIcon: {
          kzqmXN: "ui-y1keyj",
          $$css: !0
        }
      }, Yip = {
        default: {
          kMwMTN: "ui-1lbmi28",
          $$css: !0
        },
        accent: {
          kMwMTN: "ui-scuw3h",
          $$css: !0
        },
        blue: {
          kMwMTN: "ui-101qeuz",
          $$css: !0
        },
        green: {
          kMwMTN: "ui-p6nzhx",
          $$css: !0
        },
        yellow: {
          kMwMTN: "ui-1hn9r2r",
          $$css: !0
        },
        orange: {
          kMwMTN: "ui-4qtrdv",
          $$css: !0
        },
        red: {
          kMwMTN: "ui-ku4wcm",
          $$css: !0
        },
        purple: {
          kMwMTN: "ui-1b0hn6l",
          $$css: !0
        },
        magenta: {
          kMwMTN: "ui-pwp9en",
          $$css: !0
        },
        cyan: {
          kMwMTN: "ui-1rbygr4",
          $$css: !0
        }
      }, sCa = FsS(null), uwe = {
        Root: jsS,
        ContentInset: $sS,
        Empty: HsS,
        Section: WsS,
        SectionHeader: GsS,
        Items: qsS,
        Row: zsS,
        Item: VsS,
        OverflowToggle: KsS
      };
    }
  });
import { jsx as YsS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as XsS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Qip(t) {
  const e = XsS(5),
    {
      isExpanded: n,
      onToggle: i
    } = t;
  let r;
  e[0] !== i ? (r = () => i(), e[0] = i, e[1] = r) : r = e[1];
  const s = n ? "expanded" : "collapsed";
  let o;
  return e[2] !== r || e[3] !== s ? (o = YsS(uwe.OverflowToggle, {
    onStateChange: r,
    state: s
  }), e[2] = r, e[3] = s, e[4] = o) : o = e[4], o;
}
var Zip = L({
  "ProjectListOverflowToggle.js"() {
    "use strict";

    E(), Xip();
  }
});
import { jsxs as oCa, jsx as pae } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as QsS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as ZsS, useState as JsS } from "./react-runtime/react/esm-index-production.js";
function j7r(t) {
  const e = QsS(40),
    {
      board: n,
      dependencyGraph: i,
      layout: r,
      onCardActivate: s,
      getCardContextMenu: o,
      getCardPresentation: a,
      getCardSelectionValue: l,
      listContentInset: c,
      initialVisibleCardCountPerSection: u,
      sectionHeadingTone: d,
      onLinkClick: h,
      scrollMode: p,
      visibleTaskIds: f
    } = t,
    g = c === void 0 ? "default" : c,
    _ = d === void 0 ? "group" : d,
    b = p === void 0 ? "contained" : p,
    y = ZsS(),
    [S, k] = JsS(eoS);
  let w, T;
  if (e[0] !== n || e[1] !== i || e[2] !== S || e[3] !== o || e[4] !== a || e[5] !== l || e[6] !== y || e[7] !== u || e[8] !== r || e[9] !== g || e[10] !== s || e[11] !== h || e[12] !== b || e[13] !== _ || e[14] !== f) {
    T = Symbol.for("react.early_return_sentinel");
    e: {
      const P = vha(n, f);
      if (r === "list") {
        let N;
        e[17] !== n || e[18] !== i || e[19] !== S || e[20] !== o || e[21] !== a || e[22] !== l || e[23] !== u || e[24] !== s || e[25] !== h || e[26] !== _ ? (N = O => {
          const U = u !== void 0 && O.cards.length > u,
            j = S.has(O.groupValue),
            $ = U && !j ? O.cards.slice(0, u) : O.cards,
            H = () => {
              k(W => {
                const z = new Set(W);
                return j ? z.delete(O.groupValue) : z.add(O.groupValue), z;
              });
            };
          return oCa(Xkn.Section, {
            count: O.cards.length,
            title: O.label,
            titleTone: _ === "neutral" ? "neutral" : "default",
            tone: _ === "group" ? O.tone : void 0,
            children: [O.cards.length === 0 ? pae(Jt, {
              as: "div",
              size: "md",
              color: "tertiary",
              className: "ui-f6zju3 ui-cnij5n",
              children: "No items."
            }) : $.map(W => pae(Xkn.Row, {
              children: pae(b7r, {
                board: n,
                card: W,
                contextMenu: o?.(W),
                sectionGroupValue: O.groupValue,
                sectionToneKind: O.tone,
                dependencyState: i.byTaskId[W.id],
                layout: "list",
                onActivate: s,
                onLinkClick: h,
                presentation: a?.(W),
                selectionValue: l?.(W)
              })
            }, W.id)), U ? pae(Xkn.Row, {
              children: pae(Qip, {
                isExpanded: j,
                onToggle: H
              })
            }) : null]
          }, O.groupValue);
        }, e[17] = n, e[18] = i, e[19] = S, e[20] = o, e[21] = a, e[22] = l, e[23] = u, e[24] = s, e[25] = h, e[26] = _, e[27] = N) : N = e[27], T = pae(Xkn, {
          contentInset: g,
          scrollMode: b,
          surface: "list",
          children: P.map(N)
        });
        break e;
      }
      let M;
      e[28] !== n || e[29] !== i || e[30] !== o || e[31] !== a || e[32] !== l || e[33] !== y || e[34] !== s || e[35] !== h ? (M = (N, O) => {
        const U = `${y}-${O}`;
        return oCa("section", {
          className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-11twubx",
          "aria-labelledby": U,
          children: [pae("header", {
            className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n ui-so031l ui-1q0q8m5 ui-17fyfba",
            children: oCa(Jt, {
              as: "div",
              id: U,
              role: "heading",
              "aria-level": 2,
              size: "sm",
              weight: "medium",
              className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
              children: [pae(Vit, {
                tone: N.tone,
                children: N.label
              }), N.cards.length > 0 ? pae(Jt, {
                size: "sm",
                weight: "regular",
                color: "tertiary",
                numeric: !0,
                children: N.cards.length
              }) : null]
            })
          }), pae("div", {
            className: "ui-euugli ui-pkkfsy ui-rvj5dj ui-1mkdm3x ui-1b6slwd ui-5p20rn ui-iqf31s ui-10ukxgv",
            children: N.cards.length === 0 ? pae(Jt, {
              as: "div",
              size: "md",
              color: "tertiary",
              className: "ui-f6zju3 ui-cnij5n",
              children: "No items."
            }) : N.cards.map(j => pae("div", {
              className: "ui-78zum5 ui-arig7l ui-euugli",
              children: pae(b7r, {
                board: n,
                card: j,
                contextMenu: o?.(j),
                sectionGroupValue: N.groupValue,
                sectionToneKind: N.tone,
                dependencyState: i.byTaskId[j.id],
                layout: "grid",
                onActivate: s,
                onLinkClick: h,
                presentation: a?.(j),
                selectionValue: l?.(j)
              })
            }, j.id))
          })]
        }, N.groupValue);
      }, e[28] = n, e[29] = i, e[30] = o, e[31] = a, e[32] = l, e[33] = y, e[34] = s, e[35] = h, e[36] = M) : M = e[36], w = P.map(M);
    }
    e[0] = n, e[1] = i, e[2] = S, e[3] = o, e[4] = a, e[5] = l, e[6] = y, e[7] = u, e[8] = r, e[9] = g, e[10] = s, e[11] = h, e[12] = b, e[13] = _, e[14] = f, e[15] = w, e[16] = T;
  } else w = e[15], T = e[16];
  if (T !== Symbol.for("react.early_return_sentinel")) return T;
  const I = w;
  let A;
  return e[37] !== b || e[38] !== I ? (A = pae("div", {
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    children: b === "contained" ? pae(Uf, {
      contentStyle: Jip.gridRoot,
      direction: "vertical",
      scrollbarVisibility: "never",
      "data-project-surface": "grid",
      children: I
    }) : pae("div", {
      className: "ui-1oot3zn ui-13ly8rp ui-196pc8s ui-1xlntvz ui-22095l",
      "data-project-surface": "grid",
      children: I
    })
  }), e[37] = b, e[38] = I, e[39] = A) : A = e[39], A;
}
function eoS() {
  return new Set();
}
var Jip,
  aCa = L({
    "TaskSectionView.js"() {
      "use strict";

      E(), _ha(), Kit(), fwa(), nip(), Zip(), Ob(), y2(), Jip = {
        gridRoot: {
          kOIVth: "ui-1oot3zn",
          kLKAdn: "ui-13ly8rp",
          kwRFfy: "ui-196pc8s",
          kGO01o: "ui-1xlntvz",
          kZCmMZ: "ui-22095l",
          $$css: !0
        }
      };
    }
  }),
  erp,
  trp,
  nrp,
  irp,
  rrp,
  srp,
  orp,
  arp,
  toS = L({
    "migration-bridge.js"() {
      "use strict";

      E(), wE(), Wbh(), R0(), hR(), n3r(), usa(), Zu(), erp = J1, trp = lk, nrp = SSt, irp = QN, rrp = kSt, srp = t3r, orp = Hbh, arp = yr;
    }
  });
import { jsxs as noS, jsx as lrp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { forwardRef as ioS, useState as crp, Children as roS, useRef as urp, useLayoutEffect as soS, useCallback as ooS } from "./react-runtime/react/esm-index-production.js";
function aoS(t) {
  const {
    totalCount: e,
    initialPageSize: n,
    extraBatches: i,
    maxVisible: r
  } = t;
  return Math.min(e, n + i * r);
}
function lCa(t) {
  const {
      totalCount: e,
      initialPageSize: n,
      extraBatches: i,
      maxVisible: r,
      forceExpanded: s,
      forcedVisibleCount: o
    } = t,
    a = aoS({
      totalCount: e,
      initialPageSize: n,
      extraBatches: i,
      maxVisible: r
    });
  return Math.min(e, Math.max(a, s ? e : 0, o ?? 0));
}
function loS({
  totalCount: t,
  initialMaxVisible: e,
  maxVisible: n,
  forcedVisibleCount: i
}) {
  const s = Math.min(t, e ?? n),
    o = Math.min(t, Math.max(s, i ?? 0)),
    l = t - o === 1 ? t : o,
    c = Math.min(l + n, t);
  return {
    canShowMore: l < t,
    effectiveVisible: l,
    initialPageSize: s,
    nextVisible: c
  };
}
var drp,
  Tvi,
  hrp = L({
    "SidebarPaginatedMenu.js"() {
      "use strict";

      E(), W6(), Za(), rv(), A7r(), B7r(), Zu(), drp = {
        end: RD.paginatedEnd
      }, Tvi = ioS(function ({
        children: e,
        className: n,
        rootStyle: i,
        maxVisible: r = 5,
        initialMaxVisible: s,
        expanded: o,
        forcedVisibleCount: a,
        resetKey: l = 0,
        onShowMore: c,
        followScrollOnShowMore: u = !1,
        moreLabel: d = "Show more",
        moreIcon: h,
        showMoreHighlighted: p,
        totalCount: f,
        ...g
      }, _) {
        const [b, y] = crp(0),
          [S, k] = crp(l);
        l !== S && (k(l), y(0));
        const w = typeof e == "function" ? e : void 0;
        if (w !== void 0 && f === void 0) throw new Error("SidebarPaginatedMenu requires totalCount when children is a render function");
        const T = w === void 0 ? roS.toArray(e) : [],
          I = w !== void 0 ? f ?? 0 : T.length,
          P = Math.min(I, s ?? r),
          M = lCa({
            totalCount: I,
            initialPageSize: P,
            extraBatches: b,
            maxVisible: r,
            forceExpanded: o,
            forcedVisibleCount: a
          }),
          O = I - M === 1 ? I : M,
          U = O < I,
          j = I > P,
          $ = urp(null),
          H = urp(!1);
        soS(() => {
          H.current && (H.current = !1, $.current?.lastElementChild?.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          }));
        }, [O]);
        const W = H6([$, _]),
          z = ooS(() => {
            const X = lCa({
                totalCount: I,
                initialPageSize: P,
                extraBatches: b,
                maxVisible: r,
                forceExpanded: o,
                forcedVisibleCount: a
              }),
              ee = Math.min(X + r, I);
            ee <= X || (H.current = u, c?.(ee), c === void 0 && y(te => {
              const ie = lCa({
                  totalCount: I,
                  initialPageSize: P,
                  extraBatches: te,
                  maxVisible: r,
                  forceExpanded: o,
                  forcedVisibleCount: a
                }),
                re = Math.min(ie + r, I);
              if (re <= ie || Math.max(o ? I : 0, a ?? 0) >= re) return te;
              const le = Math.min(I, re) - P,
                ce = Math.max(1, r),
                ae = Math.ceil(Math.max(0, le) / ce);
              return Math.max(te, ae);
            }));
          }, [I, P, b, r, o, a, c, u]),
          K = {
            canShowMore: U,
            effectiveVisible: O,
            initialPageSize: P,
            nextVisible: Math.min(O + r, I)
          },
          G = w !== void 0 ? w(K) : T.slice(0, O),
          Y = yr({
            rootClass: "ui-sidebar-menu",
            stylexStyles: [oip(), i],
            className: n
          }),
          Q = yn(Mwa.root);
        return noS("ul", {
          ref: W,
          className: Y.className,
          style: Y.style,
          ...g,
          children: [G, j && U && lrp("li", {
            className: pi("ui-sidebar-menu-item", Q.className),
            style: Q.style,
            children: lrp(cwe, {
              "data-sidebar-paginated-menu-toggle": "",
              endIcon: p ? "return" : void 0,
              endIconColor: "quaternary",
              icon: h,
              isHighlighted: p,
              onClick: z,
              reserveIconSpace: h === void 0,
              stylexStyles: drp,
              tone: "muted",
              children: d
            })
          })]
        });
      });
    }
  });
import { jsx as prp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as coS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function uoS(t) {
  switch (t) {
    case "needs-attention":
      return [mae.base, mae.visibleSize, mae.needsAttention];
    case "error":
      return [mae.base, mae.visibleSize, mae.error];
    case "done-unseen":
      return [mae.base, mae.visibleSize, mae.doneUnseen];
    case "done-seen":
      return [mae.base, mae.visibleSize, mae.doneSeen];
    case "draft":
      return [mae.base, mae.visibleSize, mae.draft];
  }
}
function $rt(t) {
  const e = coS(9),
    {
      variant: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = yr({
    rootClass: "ui-agent-status-dot",
    stylexStyles: mrp.base
  }), e[0] = i) : i = e[0];
  const r = i;
  let s;
  e[1] !== n ? (s = yr({
    rootClass: "ui-agent-status-dot__indicator",
    stylexStyles: uoS(n)
  }), e[1] = n, e[2] = s) : s = e[2];
  const o = s;
  let a;
  e[3] !== o.className || e[4] !== o.style ? (a = prp("span", {
    "aria-hidden": !0,
    className: o.className,
    style: o.style
  }), e[3] = o.className, e[4] = o.style, e[5] = a) : a = e[5];
  let l;
  return e[6] !== a || e[7] !== n ? (l = prp("span", {
    "aria-hidden": !0,
    className: r.className,
    "data-variant": n,
    style: r.style,
    children: a
  }), e[6] = a, e[7] = n, e[8] = l) : l = e[8], l;
}
var mrp,
  mae,
  frp = L({
    "AgentStatusDot.js"() {
      "use strict";

      E(), Zu(), mrp = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, mae = {
        base: {
          kIxVMA: "ui-1xgkolo",
          ksF3WI: "ui-19887o6",
          kYm2EN: "ui-1qlrwul",
          kqGeR4: "ui-99hwvi",
          kmuXW: "ui-2lah0s",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        visibleSize: {
          kzqmXN: "ui-19j8p08",
          kZKoxP: "ui-1feg4er",
          $$css: !0
        },
        needsAttention: {
          kWkggS: "ui-1lrqy4w",
          $$css: !0
        },
        error: {
          kWkggS: "ui-1szgyur",
          $$css: !0
        },
        doneUnseen: {
          kWkggS: "ui-1nawb4t",
          $$css: !0
        },
        doneSeen: {
          kWkggS: "ui-101nw62",
          $$css: !0
        },
        draft: {
          kWkggS: "ui-jbqb8w",
          kEafiO: "ui-178xt8z",
          kWqL5O: "ui-s1s249",
          kt9PQ7: "ui-so031l",
          kZ1KPB: "ui-e0pwq",
          kPef9Z: "ui-13fuv20",
          kSWEuD: "ui-32b0ac",
          kfdmCh: "ui-1q0q8m5",
          k4WBpm: "ui-19ypqd9",
          kLZC3w: "ui-g070e0",
          k26BEO: "ui-2rjbhi",
          kL6WhQ: "ui-y5wzia",
          kaZRDh: "ui-m14zli",
          $$css: !0
        }
      };
    }
  });
import { jsx as fae } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Jkn } from "./react-runtime/react/esm-compiler-runtime-production.js";
function doS(t) {
  if (!t) return null;
  const e = t.match(/(\d+)\s*\/\s*(\d+)/);
  if (e) {
    const n = parseInt(e[1], 10),
      i = parseInt(e[2], 10);
    if (i > 0) return n / i;
  }
  return null;
}
function grp(t) {
  const e = Jkn(9),
    {
      size: n
    } = t,
    i = n === void 0 ? 14 : n;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(y2e.icon, y2e.draft), s = pi("ui-agent-status-icon ui-agent-status-draft", r.className), e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  e[2] !== i ? (o = {
    ...r.style,
    width: i,
    height: i
  }, e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== i ? (a = fae($t, {
    name: "circle-dashed",
    size: i,
    color: "quaternary"
  }), e[4] = i, e[5] = a) : a = e[5];
  let l;
  return e[6] !== o || e[7] !== a ? (l = fae("span", {
    className: s,
    style: o,
    role: "img",
    "aria-label": "Draft",
    children: a
  }), e[6] = o, e[7] = a, e[8] = l) : l = e[8], l;
}
function hoS(t) {
  const e = Jkn(10),
    {
      progress: n,
      size: i
    } = t,
    r = i === void 0 ? 14 : i;
  let s, o;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = yn(y2e.icon, y2e.inProgress), o = pi("ui-agent-status-icon ui-agent-status-in-progress", s.className), e[0] = s, e[1] = o) : (s = e[0], o = e[1]);
  const a = s.style;
  let l;
  e[2] !== n ? (l = Math.round(n * 100), e[2] = n, e[3] = l) : l = e[3];
  const c = `${l}% complete`;
  let u;
  e[4] !== n || e[5] !== r ? (u = fae(CB, {
    fillStyle: y2e.progressFill,
    size: r,
    trackStyle: y2e.progressTrack,
    value: n
  }), e[4] = n, e[5] = r, e[6] = u) : u = e[6];
  let d;
  return e[7] !== c || e[8] !== u ? (d = fae("span", {
    className: o,
    style: a,
    role: "img",
    "aria-label": c,
    children: u
  }), e[7] = c, e[8] = u, e[9] = d) : d = e[9], d;
}
function poS(t) {
  const e = Jkn(9),
    {
      size: n
    } = t,
    i = n === void 0 ? 14 : n;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(y2e.icon, y2e.needsAttention), s = pi("ui-agent-status-icon ui-agent-status-needs-attention", r.className), e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  e[2] !== i ? (o = {
    ...r.style,
    width: i,
    height: i
  }, e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== i ? (a = fae($t, {
    name: "exclamation-circle",
    size: i,
    color: "yellow"
  }), e[4] = i, e[5] = a) : a = e[5];
  let l;
  return e[6] !== o || e[7] !== a ? (l = fae("span", {
    className: s,
    style: o,
    role: "img",
    "aria-label": "Needs attention",
    children: a
  }), e[6] = o, e[7] = a, e[8] = l) : l = e[8], l;
}
function moS(t) {
  const e = Jkn(7),
    {
      size: n
    } = t,
    i = n === void 0 ? 14 : n;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(y2e.icon), s = pi("ui-agent-status-icon ui-agent-status-error", r.className), e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  e[2] !== i ? (o = {
    ...r.style,
    width: i,
    height: i
  }, e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = fae($rt, {
    variant: "error"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== o ? (l = fae("span", {
    className: s,
    style: o,
    role: "img",
    "aria-label": "Error",
    children: a
  }), e[5] = o, e[6] = l) : l = e[6], l;
}
function foS(t) {
  const e = Jkn(9),
    {
      size: n
    } = t,
    i = n === void 0 ? 14 : n;
  let r, s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = yn(y2e.icon, y2e.done), s = pi("ui-agent-status-icon ui-agent-status-done", r.className), e[0] = r, e[1] = s) : (r = e[0], s = e[1]);
  let o;
  e[2] !== i ? (o = {
    ...r.style,
    width: i,
    height: i
  }, e[2] = i, e[3] = o) : o = e[3];
  let a;
  e[4] !== i ? (a = fae($t, {
    name: "check-circle",
    size: i,
    color: "quaternary"
  }), e[4] = i, e[5] = a) : a = e[5];
  let l;
  return e[6] !== o || e[7] !== a ? (l = fae("span", {
    className: s,
    style: o,
    role: "img",
    "aria-label": "Done",
    children: a
  }), e[6] = o, e[7] = a, e[8] = l) : l = e[8], l;
}
function goS(t) {
  const e = Jkn(13),
    {
      status: n,
      progress: i,
      size: r
    } = t,
    s = r === void 0 ? 14 : r;
  switch (n) {
    case "draft":
      {
        let o;
        return e[0] !== s ? (o = fae(grp, {
          size: s
        }), e[0] = s, e[1] = o) : o = e[1], o;
      }
    case "in_progress":
      {
        const o = i ?? 0;
        let a;
        return e[2] !== s || e[3] !== o ? (a = fae(hoS, {
          progress: o,
          size: s
        }), e[2] = s, e[3] = o, e[4] = a) : a = e[4], a;
      }
    case "needs_attention":
      {
        let o;
        return e[5] !== s ? (o = fae(poS, {
          size: s
        }), e[5] = s, e[6] = o) : o = e[6], o;
      }
    case "error":
      {
        let o;
        return e[7] !== s ? (o = fae(moS, {
          size: s
        }), e[7] = s, e[8] = o) : o = e[8], o;
      }
    case "done":
      {
        let o;
        return e[9] !== s ? (o = fae(foS, {
          size: s
        }), e[9] = s, e[10] = o) : o = e[10], o;
      }
    default:
      {
        let o;
        return e[11] !== s ? (o = fae(grp, {
          size: s
        }), e[11] = s, e[12] = o) : o = e[12], o;
      }
  }
}
var voS = L({
    "AgentStatusIcon.js"() {
      "use strict";

      E(), Za(), rv(), frp(), A7r(), xd(), hvi();
    }
  }),
  TB,
  _oS = L({
    "index.js"() {
      "use strict";

      E(), B7r(), hrp(), TB = Object.assign(Vip, {
        PaginatedMenu: Tvi
      });
    }
  }),
  dwe,
  vrp = L({
    "chat-bubble.stylex.js"() {
      "use strict";

      E(), dwe = {
        paddingBlock: "7px",
        paddingInline: "16px",
        radius: "20px",
        tuckedRadius: "6px"
      };
    }
  });
function $7r({
  side: t = "end",
  connectedAbove: e = !1,
  connectedBelow: n = !1,
  interactive: i = !1
} = {}) {
  const r = t === "start";
  return [_0t.bubble, i && _0t.interactive, e && (r ? _0t.startConnectedAbove : _0t.endConnectedAbove), n && (r ? _0t.startConnectedBelow : _0t.endConnectedBelow)];
}
function cCa() {
  return _0t.padding;
}
function uCa({
  maxWidth: t,
  clearance: e = "0px"
}) {
  return `min(${t}, calc(100% - ${e}))`;
}
function _rp(t) {
  return `calc(${t} - 2 * (${dwe.paddingInline} + 1px))`;
}
var _0t,
  Evi,
  brp = L({
    "chat-bubble-style.stylex.js"() {
      "use strict";

      E(), vrp(), _0t = {
        bubble: {
          kVAEAm: "ui-1n2onr6",
          kB7OPa: "ui-9f619",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kWqL5O: "ui-s1s249",
          kSWEuD: "ui-32b0ac",
          kt9PQ7: "ui-so031l",
          kfdmCh: "ui-1q0q8m5",
          kZ1KPB: "ui-e0pwq",
          k4WBpm: "ui-19ypqd9",
          kVAM5u: "ui-9r1u3d",
          kIxVMA: "ui-17dj63q",
          ksF3WI: "ui-174bj4h",
          kYm2EN: "ui-1kz7tyn",
          kqGeR4: "ui-19mu3eg",
          kWkggS: "ui-x9tvmx",
          kfSwDN: "ui-1hx0egp",
          $$css: !0
        },
        padding: {
          kLKAdn: "ui-1pcnr9j",
          kpe85a: "ui-1ag1rxa",
          kGO01o: "ui-ge4j0e",
          kE3dHu: "ui-jn1lua",
          $$css: !0
        },
        interactive: {
          kWkggS: "ui-x9tvmx ui-10wwgcw ui-nk2ev3",
          $$css: !0
        },
        endConnectedAbove: {
          ksF3WI: "ui-1l5zmlo",
          $$css: !0
        },
        endConnectedBelow: {
          kYm2EN: "ui-12ty4by",
          $$css: !0
        },
        startConnectedAbove: {
          kIxVMA: "ui-puir99",
          $$css: !0
        },
        startConnectedBelow: {
          kqGeR4: "ui-9jwslv",
          $$css: !0
        }
      }, Evi = {
        base: {
          kzqmXN: "ui-8cagxo",
          keoZOQ: "ui-8r58z4",
          km5ZXQ: "ui-1uqcdco",
          koQZXg: "ui-1ddtchp",
          kLKAdn: "ui-oyc9vk",
          kpe85a: "ui-124138p",
          kGO01o: "ui-2lprc",
          kE3dHu: "ui-l7oc35",
          kIxVMA: "ui-1pu8ymc",
          ksF3WI: "ui-uf2sab",
          $$css: !0
        },
        tuckedTopLeft: {
          kIxVMA: "ui-qjv3nm",
          $$css: !0
        },
        tuckedTopRight: {
          ksF3WI: "ui-1dxb5ed",
          $$css: !0
        }
      };
    }
  }),
  H7r,
  boS = L({
    "conversation.stylex.js"() {
      "use strict";

      E(), H7r = {
        lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
        textFontSize: "var(--conversation-text-font-size, var(--cursor-font-size-lg, 14px))",
        transcriptRowGap: "var(--react-composer-transcript-row-gap, var(--cursor-spacing-2))"
      };
    }
  });
function Ivi(t) {
  switch (t) {
    case "detailed":
    case "compact-shells":
    case "compact-ungrouped":
    case "compact-grouped":
    case "compact-all-grouped":
      return t;
    case "verbose":
      return "detailed";
    case "minimal":
      return "compact-all-grouped";
    default:
      return b0t;
  }
}
function yrp(t) {
  return dCa(t);
}