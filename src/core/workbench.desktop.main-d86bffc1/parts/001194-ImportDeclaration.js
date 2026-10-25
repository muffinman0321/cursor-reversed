import { jsx as OX, jsxs as PFi, Fragment as qHf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Z4e } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as zHf, useContext as KHf, useId as YHf } from "./react-runtime/react/esm-index-production.js";
function wJl(e) {
  const t = KHf(MNs);
  if (t === null) throw new Error(`CardList.${e} must be used within CardList.Section`);
  return t;
}
function XHf(e) {
  const t = Z4e(7),
    {
      "aria-label": n,
      children: i,
      contentInset: r,
      scrollMode: s
    } = e,
    o = r === void 0 ? "page" : r,
    a = s === void 0 ? "contained" : s;
  let c;
  t[0] !== i || t[1] !== o || t[2] !== a ? (c = a === "contained" ? OX(n0, {
    contentStyle: [Q4e.sectionStack, Q4e.content, o === "none" && Q4e.contentFlush],
    "data-card-list-content-inset": o,
    "data-component": "card-list-scroll",
    direction: "vertical",
    rootStyle: Q4e.gutter,
    scrollbarVisibility: "never",
    children: i
  }) : OX("div", {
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
  }), t[0] = i, t[1] = o, t[2] = a, t[3] = c) : c = t[3];
  const l = c;
  let u;
  return t[4] !== n || t[5] !== l ? (u = OX("section", {
    "aria-label": n,
    "data-component": "card-list-root",
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    children: l
  }), t[4] = n, t[5] = l, t[6] = u) : u = t[6], u;
}
function ZHf(e) {
  const t = Z4e(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = OX("div", {
    "data-component": "card-list-content-inset",
    className: "ui-1qhopif ui-78zum5 ui-h8yej3 ui-euugli ui-9f619 ui-dt5ytf ui-t9g0qb ui-1lg90n0 ui-20eq2h ui-1h3bj18",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function QHf(e) {
  const t = Z4e(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = OX($s, {
    as: "div",
    color: "tertiary",
    "data-component": "card-list-empty",
    rootStyle: Q4e.empty,
    size: "md",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function JHf(e) {
  const t = Z4e(9),
    {
      children: n,
      id: i
    } = e,
    r = YHf();
  let s;
  t[0] !== r ? (s = {
    headingId: r
  }, t[0] = r, t[1] = s) : s = t[1];
  let o;
  t[2] !== n || t[3] !== r || t[4] !== i ? (o = OX("section", {
    "aria-labelledby": r,
    "data-card-list-section-id": i,
    "data-component": "card-list-section",
    className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-137clkk",
    children: n
  }), t[2] = n, t[3] = r, t[4] = i, t[5] = o) : o = t[5];
  let a;
  return t[6] !== s || t[7] !== o ? (a = OX(MNs, {
    value: s,
    children: o
  }), t[6] = s, t[7] = o, t[8] = a) : a = t[8], a;
}
function eWf(e) {
  const t = Z4e(13),
    {
      count: n,
      emphasis: i,
      label: r,
      tone: s
    } = e,
    o = i === void 0 ? "default" : i,
    {
      headingId: a
    } = wJl("SectionHeader"),
    c = o === "muted" ? "secondary" : void 0;
  let l;
  t[0] !== s ? (l = Pn(Q4e.titleRow, s !== void 0 && CJl[s]), t[0] = s, t[1] = l) : l = t[1];
  let u;
  t[2] !== r || t[3] !== s ? (u = OX("span", {
    "data-card-list-tone": s,
    children: r
  }), t[2] = r, t[3] = s, t[4] = u) : u = t[4];
  let h;
  t[5] !== n ? (h = n === void 0 || n === 0 ? null : PFi(qHf, {
    children: [" ", OX($s, {
      color: "quaternary",
      numeric: !0,
      size: "sm",
      weight: "regular",
      children: n
    })]
  }), t[5] = n, t[6] = h) : h = t[6];
  let p;
  return t[7] !== a || t[8] !== c || t[9] !== l || t[10] !== u || t[11] !== h ? (p = OX("header", {
    "data-component": "card-list-section-header",
    className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n",
    children: PFi($s, {
      "aria-level": 2,
      as: "div",
      color: c,
      id: a,
      role: "heading",
      size: "sm",
      weight: "regular",
      ...l,
      children: [u, h]
    })
  }), t[7] = a, t[8] = c, t[9] = l, t[10] = u, t[11] = h, t[12] = p) : p = t[12], p;
}
function tWf(e) {
  const t = Z4e(2),
    {
      children: n
    } = e;
  wJl("Items");
  let i;
  return t[0] !== n ? (i = OX("div", {
    "data-component": "card-list-items",
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-5cdhqx",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function nWf(e) {
  const t = Z4e(2),
    {
      children: n
    } = e;
  let i;
  return t[0] !== n ? (i = OX("div", {
    "data-component": "card-list-row",
    className: "ui-1n2onr6 ui-78zum5 ui-euugli ui-2lah0s",
    children: n
  }), t[0] = n, t[1] = i) : i = t[1], i;
}
function iWf(e) {
  const t = Z4e(30),
    {
      children: n,
      id: i,
      label: r,
      leading: s,
      onActivate: o,
      state: a,
      trailing: c
    } = e,
    l = a === void 0 ? "default" : a;
  let u;
  t[0] !== i || t[1] !== o ? (u = j => {
    o?.(i, j);
  }, t[0] = i, t[1] = o, t[2] = u) : u = t[2];
  const h = u;
  let p;
  t[3] !== i || t[4] !== o ? (p = j => {
    j.key !== "Enter" && j.key !== " " || (j.preventDefault(), o?.(i, j));
  }, t[3] = i, t[4] = o, t[5] = p) : p = t[5];
  const g = p,
    f = o !== void 0,
    v = f ? r : void 0,
    b = f ? h : void 0,
    y = f ? g : void 0,
    w = f ? "button" : void 0,
    E = f ? 0 : void 0;
  let x;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (x = {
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
  }, t[6] = x) : x = t[6];
  const A = x[!!f << 1 | (l === "selected") << 0],
    M = s === void 0 ? !0 : void 0;
  let D;
  t[7] !== s || t[8] !== M ? (D = OX("div", {
    "aria-hidden": M,
    "data-component": "card-list-leading",
    className: "ui-78zum5 ui-y1keyj ui-2lwn1j ui-2lah0s ui-6s0dn4 ui-l56j7k",
    children: s
  }), t[7] = s, t[8] = M, t[9] = D) : D = t[9];
  let L;
  t[10] === Symbol.for("react.memo_cache_sentinel") ? (L = {
    0: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-17v7654 ui-1iusha1"
    },
    1: {
      className: "ui-78zum5 ui-2lwn1j ui-euugli ui-12lumcd ui-6s0dn4 ui-11twubx ui-6ikm8r ui-10wlt62 ui-1iusha1 ui-1xpa7k"
    }
  }, t[10] = L) : L = t[10];
  const O = L[(c !== void 0) << 0];
  let F;
  t[11] !== n ? (F = OX("div", {
    "data-component": "card-list-item-main",
    className: "ui-78zum5 ui-2lwn1j ui-1mkiy5m ui-12lumcd ui-dt5ytf ui-l56j7k ui-137clkk ui-6ikm8r ui-10wlt62 ui-j9uezu ui-pf9j6y ui-ip9h3s ui-1bxrdft",
    children: n
  }), t[11] = n, t[12] = F) : F = t[12];
  let H;
  t[13] !== c ? (H = c === void 0 ? null : OX("div", {
    "data-component": "card-list-trailing",
    className: "ui-3nfvp2 ui-2lah0s ui-6s0dn4 ui-g01cxk ui-cynye9 ui-aa8gfd ui-47corl ui-slz20d ui-1hdsbzh ui-19991ni ui-7pq1vu ui-6ekqhr",
    children: c
  }), t[13] = c, t[14] = H) : H = t[14];
  let B;
  t[15] !== O || t[16] !== F || t[17] !== H ? (B = PFi("div", {
    "data-component": "card-list-item-content",
    ...O,
    children: [F, H]
  }), t[15] = O, t[16] = F, t[17] = H, t[18] = B) : B = t[18];
  let G;
  return t[19] !== i || t[20] !== f || t[21] !== A || t[22] !== D || t[23] !== B || t[24] !== v || t[25] !== b || t[26] !== y || t[27] !== w || t[28] !== E ? (G = PFi("article", {
    "aria-label": v,
    "data-card-list-item": !0,
    "data-card-list-item-id": i,
    "data-card-list-item-interactive": f,
    "data-component": "card-list-item",
    onClick: b,
    onKeyDown: y,
    role: w,
    tabIndex: E,
    ...A,
    children: [D, B]
  }), t[19] = i, t[20] = f, t[21] = A, t[22] = D, t[23] = B, t[24] = v, t[25] = b, t[26] = y, t[27] = w, t[28] = E, t[29] = G) : G = t[29], G;
}
function rWf(e) {
  const t = Z4e(8),
    {
      collapsedLabel: n,
      expandedLabel: i,
      onStateChange: r,
      state: s
    } = e,
    o = n === void 0 ? "More" : n,
    a = i === void 0 ? "Show less" : i,
    c = s === "collapsed" ? "expanded" : "collapsed",
    l = s === "expanded";
  let u;
  t[0] !== c || t[1] !== r ? (u = () => r(c), t[0] = c, t[1] = r, t[2] = u) : u = t[2];
  let h;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    root: Q4e.overflowToggleRoot,
    iconWrapper: Q4e.overflowToggleIcon
  }, t[3] = h) : h = t[3];
  const p = s === "collapsed" ? o : a;
  let g;
  return t[4] !== l || t[5] !== u || t[6] !== p ? (g = OX(RNs, {
    "aria-expanded": l,
    "data-card-list-item": "",
    "data-card-list-item-id": "overflow-toggle",
    "data-project-list-overflow-toggle": "",
    onClick: u,
    reserveIconSpace: !0,
    stylexStyles: h,
    tone: "muted",
    children: p
  }), t[4] = l, t[5] = u, t[6] = p, t[7] = g) : g = t[7], g;
}
var Q4e,
  CJl,
  MNs,
  TJl,
  sWf = W({
    "CardList.js"() {
      "use strict";

      I(), Ac(), VHf(), RM(), mw(), Q4e = {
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
      }, CJl = {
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
      }, MNs = zHf(null), TJl = {
        Root: XHf,
        ContentInset: ZHf,
        Empty: QHf,
        Section: JHf,
        SectionHeader: eWf,
        Items: tWf,
        Row: nWf,
        Item: iWf,
        OverflowToggle: rWf
      };
    }
  });
import { jsx as oWf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as aWf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function cWf(e) {
  const t = aWf(5),
    {
      isExpanded: n,
      onToggle: i
    } = e;
  let r;
  t[0] !== i ? (r = () => i(), t[0] = i, t[1] = r) : r = t[1];
  const s = n ? "expanded" : "collapsed";
  let o;
  return t[2] !== r || t[3] !== s ? (o = oWf(TJl.OverflowToggle, {
    onStateChange: r,
    state: s
  }), t[2] = r, t[3] = s, t[4] = o) : o = t[4], o;
}
var lWf = W({
  "ProjectListOverflowToggle.js"() {
    "use strict";

    I(), sWf();
  }
});
import { jsxs as DNs, jsx as FX } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as uWf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useId as dWf, useState as hWf } from "./react-runtime/react/esm-index-production.js";
function pWf(e) {
  const t = uWf(40),
    {
      board: n,
      dependencyGraph: i,
      layout: r,
      onCardActivate: s,
      getCardContextMenu: o,
      getCardPresentation: a,
      getCardSelectionValue: c,
      listContentInset: l,
      initialVisibleCardCountPerSection: u,
      sectionHeadingTone: h,
      onLinkClick: p,
      scrollMode: g,
      visibleTaskIds: f
    } = e,
    v = l === void 0 ? "default" : l,
    b = h === void 0 ? "group" : h,
    y = g === void 0 ? "contained" : g,
    w = dWf(),
    [E, x] = hWf(mWf);
  let A, M;
  if (t[0] !== n || t[1] !== i || t[2] !== E || t[3] !== o || t[4] !== a || t[5] !== c || t[6] !== w || t[7] !== u || t[8] !== r || t[9] !== v || t[10] !== s || t[11] !== p || t[12] !== y || t[13] !== b || t[14] !== f) {
    M = Symbol.for("react.early_return_sentinel");
    e: {
      const O = WCs(n, f);
      if (r === "list") {
        let H;
        t[17] !== n || t[18] !== i || t[19] !== E || t[20] !== o || t[21] !== a || t[22] !== c || t[23] !== u || t[24] !== s || t[25] !== p || t[26] !== b ? (H = B => {
          const G = u !== void 0 && B.cards.length > u,
            j = E.has(B.groupValue),
            q = G && !j ? B.cards.slice(0, u) : B.cards,
            z = () => {
              x(Y => {
                const Z = new Set(Y);
                return j ? Z.delete(B.groupValue) : Z.add(B.groupValue), Z;
              });
            };
          return DNs(Txn.Section, {
            count: B.cards.length,
            title: B.label,
            titleTone: b === "neutral" ? "neutral" : "default",
            tone: b === "group" ? B.tone : void 0,
            children: [B.cards.length === 0 ? FX($s, {
              as: "div",
              size: "md",
              color: "tertiary",
              className: "ui-f6zju3 ui-cnij5n",
              children: "No items."
            }) : q.map(Y => FX(Txn.Row, {
              children: FX(aNs, {
                board: n,
                card: Y,
                contextMenu: o?.(Y),
                sectionGroupValue: B.groupValue,
                sectionToneKind: B.tone,
                dependencyState: i.byTaskId[Y.id],
                layout: "list",
                onActivate: s,
                onLinkClick: p,
                presentation: a?.(Y),
                selectionValue: c?.(Y)
              })
            }, Y.id)), G ? FX(Txn.Row, {
              children: FX(cWf, {
                isExpanded: j,
                onToggle: z
              })
            }) : null]
          }, B.groupValue);
        }, t[17] = n, t[18] = i, t[19] = E, t[20] = o, t[21] = a, t[22] = c, t[23] = u, t[24] = s, t[25] = p, t[26] = b, t[27] = H) : H = t[27], M = FX(Txn, {
          contentInset: v,
          scrollMode: y,
          surface: "list",
          children: O.map(H)
        });
        break e;
      }
      let F;
      t[28] !== n || t[29] !== i || t[30] !== o || t[31] !== a || t[32] !== c || t[33] !== w || t[34] !== s || t[35] !== p ? (F = (H, B) => {
        const G = `${w}-${B}`;
        return DNs("section", {
          className: "ui-78zum5 ui-euugli ui-2lah0s ui-dt5ytf ui-11twubx",
          "aria-labelledby": G,
          children: [FX("header", {
            className: "ui-78zum5 ui-3zvfii ui-6s0dn4 ui-f6zju3 ui-cnij5n ui-so031l ui-1q0q8m5 ui-17fyfba",
            children: DNs($s, {
              as: "div",
              id: G,
              role: "heading",
              "aria-level": 2,
              size: "sm",
              weight: "medium",
              className: "ui-78zum5 ui-euugli ui-1a02dak ui-1pha0wt ui-pkkfsy",
              children: [FX(iTn, {
                tone: H.tone,
                children: H.label
              }), H.cards.length > 0 ? FX($s, {
                size: "sm",
                weight: "regular",
                color: "tertiary",
                numeric: !0,
                children: H.cards.length
              }) : null]
            })
          }), FX("div", {
            className: "ui-euugli ui-pkkfsy ui-rvj5dj ui-1mkdm3x ui-1b6slwd ui-5p20rn ui-iqf31s ui-10ukxgv",
            children: H.cards.length === 0 ? FX($s, {
              as: "div",
              size: "md",
              color: "tertiary",
              className: "ui-f6zju3 ui-cnij5n",
              children: "No items."
            }) : H.cards.map(j => FX("div", {
              className: "ui-78zum5 ui-arig7l ui-euugli",
              children: FX(aNs, {
                board: n,
                card: j,
                contextMenu: o?.(j),
                sectionGroupValue: H.groupValue,
                sectionToneKind: H.tone,
                dependencyState: i.byTaskId[j.id],
                layout: "grid",
                onActivate: s,
                onLinkClick: p,
                presentation: a?.(j),
                selectionValue: c?.(j)
              })
            }, j.id))
          })]
        }, H.groupValue);
      }, t[28] = n, t[29] = i, t[30] = o, t[31] = a, t[32] = c, t[33] = w, t[34] = s, t[35] = p, t[36] = F) : F = t[36], A = O.map(F);
    }
    t[0] = n, t[1] = i, t[2] = E, t[3] = o, t[4] = a, t[5] = c, t[6] = w, t[7] = u, t[8] = r, t[9] = v, t[10] = s, t[11] = p, t[12] = y, t[13] = b, t[14] = f, t[15] = A, t[16] = M;
  } else A = t[15], M = t[16];
  if (M !== Symbol.for("react.early_return_sentinel")) return M;
  const D = A;
  let L;
  return t[37] !== y || t[38] !== D ? (L = FX("div", {
    className: "ui-rvj5dj ui-2lwn1j ui-12lumcd ui-5o4joa ui-1mkdm3x",
    children: y === "contained" ? FX(n0, {
      contentStyle: EJl.gridRoot,
      direction: "vertical",
      scrollbarVisibility: "never",
      "data-project-surface": "grid",
      children: D
    }) : FX("div", {
      className: "ui-1oot3zn ui-13ly8rp ui-196pc8s ui-1xlntvz ui-22095l",
      "data-project-surface": "grid",
      children: D
    })
  }), t[37] = y, t[38] = D, t[39] = L) : L = t[39], L;
}
function mWf() {
  return new Set();
}
var EJl,
  gWf = W({
    "TaskSectionView.js"() {
      "use strict";

      I(), GCs(), hDi(), eQl(), H$f(), lWf(), mw(), RM(), EJl = {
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
  });
import { jsx as IJl } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as fWf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vWf(e) {
  switch (e) {
    case "needs-attention":
      return [BX.base, BX.visibleSize, BX.needsAttention];
    case "error":
      return [BX.base, BX.visibleSize, BX.error];
    case "done-unseen":
      return [BX.base, BX.visibleSize, BX.doneUnseen];
    case "done-seen":
      return [BX.base, BX.visibleSize, BX.doneSeen];
    case "draft":
      return [BX.base, BX.visibleSize, BX.draft];
  }
}
function _Wf(e) {
  const t = fWf(9),
    {
      variant: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = qr({
    rootClass: "ui-agent-status-dot",
    stylexStyles: xJl.base
  }), t[0] = i) : i = t[0];
  const r = i;
  let s;
  t[1] !== n ? (s = qr({
    rootClass: "ui-agent-status-dot__indicator",
    stylexStyles: vWf(n)
  }), t[1] = n, t[2] = s) : s = t[2];
  const o = s;
  let a;
  t[3] !== o.className || t[4] !== o.style ? (a = IJl("span", {
    "aria-hidden": !0,
    className: o.className,
    style: o.style
  }), t[3] = o.className, t[4] = o.style, t[5] = a) : a = t[5];
  let c;
  return t[6] !== a || t[7] !== n ? (c = IJl("span", {
    "aria-hidden": !0,
    className: r.className,
    "data-variant": n,
    style: r.style,
    children: a
  }), t[6] = a, t[7] = n, t[8] = c) : c = t[8], c;
}
var xJl,
  BX,
  bWf = W({
    "AgentStatusDot.js"() {
      "use strict";

      I(), yh(), xJl = {
        base: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          kjj79g: "ui-l56j7k",
          kzqmXN: "ui-ek66a6",
          kZKoxP: "ui-1q5geii",
          kmuXW: "ui-2lah0s",
          $$css: !0
        }
      }, BX = {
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
  }),
  Ixn,
  yWf = W({
    "chat-bubble.stylex.js"() {
      "use strict";

      I(), Ixn = {
        paddingBlock: "7px",
        paddingInline: "16px",
        radius: "20px",
        tuckedRadius: "6px"
      };
    }
  });
function SWf({
  side: e = "end",
  connectedAbove: t = !1,
  connectedBelow: n = !1,
  interactive: i = !1
} = {}) {
  const r = e === "start";
  return [Lyt.bubble, i && Lyt.interactive, t && (r ? Lyt.startConnectedAbove : Lyt.endConnectedAbove), n && (r ? Lyt.startConnectedBelow : Lyt.endConnectedBelow)];
}
var Lyt,
  kWf = W({
    "chat-bubble-style.stylex.js"() {
      "use strict";

      I(), Lyt = {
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
      };
    }
  }),
  AJl,
  wWf = W({
    "conversation.stylex.js"() {
      "use strict";

      I(), AJl = {
        lineHeight: "var(--conversation-line-height, var(--cursor-line-height-lg, 22px))",
        textFontSize: "var(--conversation-text-font-size, var(--cursor-font-size-lg, 14px))",
        transcriptRowGap: "var(--react-composer-transcript-row-gap, var(--cursor-spacing-2))"
      };
    }
  });
function PNs(e) {
  switch (e) {
    case "detailed":
    case "compact-shells":
    case "compact-ungrouped":
    case "compact-grouped":
    case "compact-all-grouped":
      return e;
    case "verbose":
      return "detailed";
    case "minimal":
      return "compact-all-grouped";
    default:
      return U8t;
  }
}
function CWf(e) {
  return RJl(e);
}
function RJl(e) {
  return e === "compact-ungrouped" || e === "compact-grouped" || e === "compact-all-grouped";
}
function MJl(e) {
  return e !== "detailed";
}
function LFi(e) {
  return e === "compact-grouped" || e === "compact-all-grouped";
}
function DJl(e) {
  return LFi(e);
}
function TWf(e) {
  return e === "compact-all-grouped";
}
function EWf(e) {
  return e === "compact-all-grouped";
}
var U8t,
  Nyt = W({
    "conversation-density.js"() {
      "use strict";

      I(), U8t = "compact-all-grouped";
    }
  });
import { jsx as NFi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as PJl } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as IWf, useContext as xWf } from "./react-runtime/react/esm-index-production.js";
function LNs(e) {
  const t = PJl(57),
    {
      workspaceRoot: n,
      lineTokenizer: i,
      copyToClipboard: r,
      onFileClick: s,
      onFileReferenceContextMenu: o,
      onUrlContextMenu: a,
      onTableContextMenu: c,
      onLinkTargetContextMenu: l,
      onUrlClick: u,
      onSubscriptionEventOpen: h,
      onCitationClick: p,
      stopShellCommand: g,
      getTurnActions: f,
      renderEndOfTurnSummary: v,
      renderHumanRow: b,
      renderMarkdownLinkContent: y,
      richLinkPresentationProvider: w,
      mcpServerIconStore: E,
      resolveMcpToolTitle: x,
      resolveMcpToolDisplay: A,
      isInternalMcpServer: M,
      onLinkClick: D,
      onLinkIntent: L,
      codeBlockWordWrap: O,
      assistantMarkdownPlugins: F,
      stableDiffGroupKeys: H,
      projectAgentToolRows: B,
      assistantMarkdownComponents: G,
      preprocessAssistantMarkdown: j,
      onPromptButtonSubmit: q,
      renderAssistantCodeBlock: z,
      assistantInlineCode: Y,
      onOpenPlan: Z,
      onBeforeTranscriptDisclosureChange: X,
      onWorkGroupOpen: K,
      loadActivityGroupFileChangeSummary: Q,
      onNotificationNavigate: te,
      renderNotificationLine: ee,
      onOpenSubagent: ne,
      userMessageActions: oe,
      conversationDensity: ce,
      messageLayout: le,
      renderToolCallCard: ue,
      renderToolCallExtras: de,
      resolveGenerateImageFileUrl: pe,
      children: fe
    } = e;
  let me;
  t[0] !== ce ? (me = PNs(ce), t[0] = ce, t[1] = me) : me = t[1];
  const Ce = me,
    ye = le ?? "default";
  let ke;
  t[2] !== D ? (ke = (Xe, Be) => !D || Xe.startsWith("#") ? !1 : (D(Xe, Be), !0), t[2] = D, t[3] = ke) : ke = t[3];
  const Re = ke;
  let Ne;
  t[4] !== Y || t[5] !== G || t[6] !== F || t[7] !== O || t[8] !== r || t[9] !== f || t[10] !== M || t[11] !== i || t[12] !== Q || t[13] !== E || t[14] !== Ce || t[15] !== ye || t[16] !== X || t[17] !== p || t[18] !== s || t[19] !== o || t[20] !== L || t[21] !== l || t[22] !== te || t[23] !== Z || t[24] !== ne || t[25] !== q || t[26] !== h || t[27] !== c || t[28] !== u || t[29] !== a || t[30] !== K || t[31] !== j || t[32] !== B || t[33] !== z || t[34] !== v || t[35] !== b || t[36] !== ee || t[37] !== ue || t[38] !== de || t[39] !== pe || t[40] !== A || t[41] !== x || t[42] !== w || t[43] !== H || t[44] !== g || t[45] !== oe || t[46] !== n ? (Ne = {
    workspaceRoot: n,
    lineTokenizer: i,
    copyToClipboard: r,
    onFileClick: s,
    onFileReferenceContextMenu: o,
    onUrlContextMenu: a,
    onTableContextMenu: c,
    onLinkTargetContextMenu: l,
    onUrlClick: u,
    onSubscriptionEventOpen: h,
    onCitationClick: p,
    stopShellCommand: g,
    getTurnActions: f,
    renderEndOfTurnSummary: v,
    renderHumanRow: b,
    richLinkPresentationProvider: w,
    mcpServerIconStore: E,
    resolveMcpToolTitle: x,
    resolveMcpToolDisplay: A,
    isInternalMcpServer: M,
    onLinkIntent: L,
    codeBlockWordWrap: O,
    assistantMarkdownPlugins: F,
    stableDiffGroupKeys: H,
    projectAgentToolRows: B,
    assistantMarkdownComponents: G,
    preprocessAssistantMarkdown: j,
    onPromptButtonSubmit: q,
    renderAssistantCodeBlock: z,
    assistantInlineCode: Y,
    onOpenPlan: Z,
    onBeforeTranscriptDisclosureChange: X,
    onWorkGroupOpen: K,
    loadActivityGroupFileChangeSummary: Q,
    onNotificationNavigate: te,
    renderNotificationLine: ee,
    onOpenSubagent: ne,
    userMessageActions: oe,
    conversationDensity: Ce,
    messageLayout: ye,
    renderToolCallCard: ue,
    renderToolCallExtras: de,
    resolveGenerateImageFileUrl: pe
  }, t[4] = Y, t[5] = G, t[6] = F, t[7] = O, t[8] = r, t[9] = f, t[10] = M, t[11] = i, t[12] = Q, t[13] = E, t[14] = Ce, t[15] = ye, t[16] = X, t[17] = p, t[18] = s, t[19] = o, t[20] = L, t[21] = l, t[22] = te, t[23] = Z, t[24] = ne, t[25] = q, t[26] = h, t[27] = c, t[28] = u, t[29] = a, t[30] = K, t[31] = j, t[32] = B, t[33] = z, t[34] = v, t[35] = b, t[36] = ee, t[37] = ue, t[38] = de, t[39] = pe, t[40] = A, t[41] = x, t[42] = w, t[43] = H, t[44] = g, t[45] = oe, t[46] = n, t[47] = Ne) : Ne = t[47];
  const Ke = Ne,
    qe = D ? Re : void 0;
  let je;
  t[48] !== fe || t[49] !== Ke ? (je = NFi(FFi.Provider, {
    value: Ke,
    children: fe
  }), t[48] = fe, t[49] = Ke, t[50] = je) : je = t[50];
  let it;
  t[51] !== y || t[52] !== je ? (it = NFi(UEn, {
    renderLinkContent: y,
    children: je
  }), t[51] = y, t[52] = je, t[53] = it) : it = t[53];
  let Ge;
  return t[54] !== qe || t[55] !== it ? (Ge = NFi(RMf, {
    navigate: qe,
    children: it
  }), t[54] = qe, t[55] = it, t[56] = Ge) : Ge = t[56], Ge;
}
function HE() {
  return xWf(FFi);
}
function OFi(e) {
  const t = PJl(9),
    {
      codeBlockWordWrap: n,
      onBeforeTranscriptDisclosureChange: i,
      onFileReferenceContextMenu: r,
      onLinkTargetContextMenu: s,
      children: o
    } = e,
    a = HE(),
    c = n ?? a.codeBlockWordWrap,
    l = i ?? a.onBeforeTranscriptDisclosureChange,
    u = r ?? a.onFileReferenceContextMenu,
    h = s ?? a.onLinkTargetContextMenu;
  let p;
  t[0] !== a || t[1] !== c || t[2] !== l || t[3] !== u || t[4] !== h ? (p = {
    ...a,
    codeBlockWordWrap: c,
    onBeforeTranscriptDisclosureChange: l,
    onFileReferenceContextMenu: u,
    onLinkTargetContextMenu: h
  }, t[0] = a, t[1] = c, t[2] = l, t[3] = u, t[4] = h, t[5] = p) : p = t[5];
  const g = p;
  let f;
  return t[6] !== o || t[7] !== g ? (f = NFi(FFi.Provider, {
    value: g,
    children: o
  }), t[6] = o, t[7] = g, t[8] = f) : f = t[8], f;
}
var FFi,
  yN = W({
    "AgentConversationContext.js"() {
      "use strict";

      I(), fNi(), $En(), Nyt(), FFi = IWf({
        conversationDensity: U8t,
        messageLayout: "default"
      });
    }
  });
import { c as AWf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as RWf, useRef as MWf } from "./react-runtime/react/esm-index-production.js";
function Kse(e) {
  const t = AWf(5),
    {
      onBeforeTranscriptDisclosureChange: n
    } = HE(),
    i = pu(n),
    [r, s] = RWf(e),
    o = MWf(e);
  let a;
  t[0] !== i ? (a = u => {
    const h = o.current,
      p = typeof u == "function" ? u(h) : u;
    p !== h && (i.current?.(), o.current = p, s(p));
  }, t[0] = i, t[1] = a) : a = t[1];
  const c = a;
  let l;
  return t[2] !== c || t[3] !== r ? (l = [r, c], t[2] = c, t[3] = r, t[4] = l) : l = t[4], l;
}
var M_e = W({
  "use-disclosure-state.js"() {
    "use strict";

    I(), lX(), yN();
  }
});
import * as LJl from "./react-runtime/react/esm-index-production.js";
function DWf(e) {
  const {
      open: t,
      defaultOpen: n = !1,
      onOpenChange: i,
      disabled: r
    } = e,
    [s, o] = Nee({
      controlled: t,
      default: n,
      name: "Collapsible",
      state: "open"
    }),
    {
      mounted: a,
      setMounted: c,
      transitionStatus: l
    } = o_e(s, !0, !0),
    u = CR(),
    [h, p] = LJl.useState(),
    g = h === null ? void 0 : h ?? u,
    f = Dl(v => {
      const b = !s,
        y = ih(r_e, v.nativeEvent);
      i(b, y), !y.isCanceled && o(b);
    });
  return LJl.useMemo(() => ({
    defaultPanelId: u,
    disabled: r,
    handleTrigger: f,
    mounted: a,
    open: s,
    panelId: g,
    setMounted: c,
    setOpen: o,
    setPanelIdState: p,
    transitionStatus: l
  }), [u, r, f, a, s, g, c, o, p, l]);
}
var PWf = W({
  "useCollapsibleRoot.js"() {
    I(), n_e(), ay(), TR(), Zy(), a_e(), i_();
  }
});
import * as NJl from "./react-runtime/react/esm-index-production.js";
function OJl() {
  const e = NJl.useContext(BFi);
  if (e === void 0) throw new Error(process.env.NODE_ENV !== "production" ? "Base UI: CollapsibleRootContext is missing. Collapsible parts must be placed within <Collapsible.Root>." : G_(15));
  return e;
}
var BFi,
  NNs = W({
    "CollapsibleRootContext.js"() {
      I(), Ey(), BFi = NJl.createContext(void 0), process.env.NODE_ENV !== "production" && (BFi.displayName = "CollapsibleRootContext");
    }
  }),
  FJl,
  BJl,
  UJl,
  $Jl = W({
    "CollapsiblePanelDataAttributes.js"() {
      I(), lys(), FJl = "data-open", BJl = "data-closed", UJl = gAi;
    }
  }),
  HJl,
  LWf = W({
    "CollapsibleTriggerDataAttributes.js"() {
      I(), HJl = "data-panel-open";
    }
  }),
  WJl,
  GJl,
  jJl,
  VJl,
  qJl = W({
    "collapsibleOpenStateMapping.js"() {
      I(), $Jl(), LWf(), WJl = {
        [FJl]: ""
      }, GJl = {
        [BJl]: ""
      }, jJl = {
        open(e) {
          return e ? {
            [HJl]: ""
          } : null;
        }
      }, VJl = {
        open(e) {
          return e ? WJl : GJl;
        }
      };
    }
  }),
  ONs,
  zJl = W({
    "stateAttributesMapping.js"() {
      I(), qJl(), JY(), ONs = {
        ...VJl,
        ...tq
      };
    }
  });
import * as FNs from "./react-runtime/react/esm-index-production.js";
import { jsx as NWf } from "./react-runtime/react/esm-jsx-runtime-production.js";
var BNs,
  OWf = W({
    "CollapsibleRoot.js"() {
      I(), ay(), mp(), PWf(), NNs(), zJl(), BNs = FNs.forwardRef(function (t, n) {
        const {
            render: i,
            className: r,
            defaultOpen: s = !1,
            disabled: o = !1,
            onOpenChange: a,
            open: c,
            style: l,
            ...u
          } = t,
          h = Dl(a),
          p = DWf({
            open: c,
            defaultOpen: s,
            onOpenChange: h,
            disabled: o
          }),
          g = FNs.useMemo(() => ({
            open: p.open,
            disabled: p.disabled,
            transitionStatus: p.transitionStatus
          }), [p.open, p.disabled, p.transitionStatus]),
          f = FNs.useMemo(() => ({
            ...p,
            onOpenChange: h,
            state: g
          }), [p, h, g]),
          v = pp("div", t, {
            state: g,
            ref: n,
            props: u,
            stateAttributesMapping: ONs
          });
        return NWf(BFi.Provider, {
          value: f,
          children: v
        });
      }), process.env.NODE_ENV !== "production" && (BNs.displayName = "CollapsibleRoot");
    }
  });
import * as FWf from "./react-runtime/react/esm-index-production.js";