function bBS(t) {
  const e = fBS(25),
    {
      plugin: n,
      action: i,
      scopeOptions: r,
      selectedScope: s,
      onScopeChange: o,
      workspaceName: a,
      teamName: l,
      userEmail: c,
      scopeOptionRefsRef: u,
      onDetailsClick: d,
      onConfirm: h,
      onCancel: p,
      isLoading: f,
      error: g,
      localProjects: _,
      selectedProjectId: b,
      onProjectChange: y,
      hideChrome: S
    } = t,
    k = i === void 0 ? "add" : i,
    w = f === void 0 ? !1 : f,
    T = g === void 0 ? null : g,
    I = S === void 0 ? !1 : S,
    A = gBS(null),
    P = n.publisher?.isVerified === !0,
    M = P ? "Verified plugin" : void 0,
    N = T != null && T !== "",
    O = k === "add" && r.length > 1,
    U = _BS({
      scopeOptions: r,
      localProjects: _,
      userEmail: c,
      workspaceName: a,
      teamName: l
    });
  let j, $;
  e[0] !== w || e[1] !== p ? (j = () => {
    const re = yBS,
      se = oe => {
        w || oe.target instanceof HTMLElement && oe.target.closest("[data-ui-dialog-root]") != null || re(oe.target) || oe.key === "Escape" && p != null && (oe.preventDefault(), oe.stopPropagation(), p());
      };
    return document.addEventListener("keydown", se, {
      capture: !0
    }), () => document.removeEventListener("keydown", se, {
      capture: !0
    });
  }, $ = [w, p], e[0] = w, e[1] = p, e[2] = j, e[3] = $) : (j = e[2], $ = e[3]), GRp(j, $);
  let H, W;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (H = () => {
    const re = requestAnimationFrame(() => {
      A.current?.focus();
    });
    return () => cancelAnimationFrame(re);
  }, W = [], e[4] = H, e[5] = W) : (H = e[4], W = e[5]), GRp(H, W);
  const z = w ? k === "remove" ? "Removing..." : "Installing..." : k === "remove" ? "Remove" : "Install";
  let K;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (K = {
    0: {
      className: "ui-78zum5 ui-dt5ytf ui-1dbef6d ui-13ly8rp ui-1xlntvz ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-esxkg8"
    },
    1: {
      className: "ui-78zum5 ui-dt5ytf ui-1dbef6d ui-1k57tk5 ui-1t137rt ui-1uczgqu ui-esxkg8 ui-exx8yu ui-18d9i69"
    }
  }, e[6] = K) : K = e[6];
  const G = K[!!I << 0],
    Y = -1,
    Q = "add-plugin-banner";
  let X;
  e[7] !== I || e[8] !== w || e[9] !== P || e[10] !== p || e[11] !== h || e[12] !== d || e[13] !== n || e[14] !== z || e[15] !== M ? (X = !I && xst("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-o7x2bt ui-16b7oty",
    children: [xst("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli",
      children: [U_e("span", {
        className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-1td3qas ui-10w6t97 ui-2lah0s ui-1e1y6u3 ui-b3r6kr",
        "aria-hidden": !0,
        children: Z8(n, qRp)
      }), xst("div", {
        className: "ui-78zum5 ui-dt5ytf ui-l56j7k ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-euugli",
        children: [xst("div", {
          className: "ui-78zum5 ui-6s0dn4 ui-137clkk ui-euugli",
          children: [U_e("p", {
            className: "ui-1ghz6dp ui-11wthnw ui-1ja60sm ui-1wd3ewq ui-uxw1ft ui-b3r6kr ui-lyipyv ui-euugli",
            children: n.displayName
          }), P && U_e($t, {
            color: "blue",
            name: "verified",
            size: "sm",
            title: "Verified",
            variant: "filled"
          })]
        }), (M != null || d != null) && xst("p", {
          className: "ui-1ghz6dp ui-78zum5 ui-1pha0wt ui-11twubx ui-y5h43f ui-19ji09o ui-19aaqeu ui-uxw1ft ui-b3r6kr ui-euugli",
          children: [M != null && U_e("span", {
            className: "ui-b3r6kr ui-lyipyv ui-euugli",
            children: M
          }), M != null && d != null && U_e("span", {
            className: "ui-2lah0s ui-4b2ntj",
            "aria-hidden": !0,
            children: "\u2022"
          }), d != null && U_e("button", {
            type: "button",
            className: "ui-2lah0s ui-t0psk2 ui-jb2p0i ui-1qlqyl8 ui-15bjb6t ui-19aaqeu ui-7gh5u8 ui-jbqb8w ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4 ui-exx8yu ui-1xpa7k ui-18d9i69 ui-1uhho1l ui-1ypdohk",
            onClick: d,
            children: "Details"
          })]
        })]
      })]
    }), xst("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-1dbef6d ui-2lah0s",
      children: [p != null && U_e(Fn, {
        disabled: w,
        onClick: p,
        size: "sm",
        variant: "text",
        children: "Dismiss"
      }), U_e(Fn, {
        disabled: w,
        onClick: h,
        rounded: !0,
        size: "md",
        variant: "primary",
        children: z
      })]
    })]
  }), e[7] = I, e[8] = w, e[9] = P, e[10] = p, e[11] = h, e[12] = d, e[13] = n, e[14] = z, e[15] = M, e[16] = X) : X = e[16];
  let ee;
  e[17] !== T || e[18] !== N ? (ee = N && U_e("p", {
    className: "ui-1ghz6dp ui-o7x2bt ui-16b7oty ui-y5h43f ui-19ji09o ui-1jh5svw",
    children: T
  }), e[17] = T, e[18] = N, e[19] = ee) : ee = e[19];
  const te = O && U_e("div", {
    className: "ui-78zum5 ui-dt5ytf ui-o7x2bt ui-16b7oty",
    children: U.map((re, se) => {
      const oe = re.kind === "project" ? `project:${re.project.id}` : re.scope,
        le = re.kind === "project" ? re.project.displayName : re.subtitle,
        ce = re.kind === "project" ? s === "project" && b === re.project.id : s === re.scope;
      return xst("button", {
        type: "button",
        "aria-pressed": ce,
        className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-ehausa ui-h8yej3 ui-uve7l6 ui-1yxiud8 ui-1rgtt3y ui-yab65l ui-1e1y6u3 ui-972fbf ui-gfja2r ui-1qhh985 ui-yj58a3 ui-1ejq31n ui-11pwa6s ui-1sy0etr ui-1b16gh4 ui-jbqb8w ui-mj0db2 ui-1w9gnzd ui-jb2p0i ui-1ypdohk ui-dpxx8g ui-1l9t207 ui-1x65lqo ui-hlp2gg ui-i5y0ii ui-1xwnvu1 ui-z2lg3n",
        "data-selected": ce || void 0,
        onClick: () => {
          re.kind === "project" ? (o("project"), y?.(re.project.id)) : o(re.scope);
        },
        ref: u ? ae => {
          u.current && (u.current[se] = ae);
        } : void 0,
        children: [xst("span", {
          className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-euugli ui-y5h43f ui-19ji09o",
          children: [U_e("span", {
            className: "ui-2lah0s ui-uxw1ft ui-1wd3ewq",
            children: vBS(re)
          }), le != null && le !== "" && U_e("span", {
            className: "ui-4b2ntj ui-b3r6kr ui-lyipyv ui-uxw1ft ui-euugli",
            children: le
          })]
        }), ce && U_e("span", {
          className: "ui-2lah0s ui-78zum5 ui-6s0dn4",
          "aria-hidden": !0,
          children: U_e($t, {
            color: "green",
            name: "check",
            size: "sm"
          })
        })]
      }, oe);
    })
  });
  let ie;
  return e[20] !== G || e[21] !== X || e[22] !== ee || e[23] !== te ? (ie = xst("div", {
    ...G,
    ref: A,
    tabIndex: Y,
    "data-testid": Q,
    children: [X, ee, te]
  }), e[20] = G, e[21] = X, e[22] = ee, e[23] = te, e[24] = ie) : ie = e[24], ie;
}
function yBS(t) {
  return t instanceof HTMLElement ? t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable : !1;
}
var qRp,
  SBS = L({
    "AddPluginBanner.js"() {
      "use strict";

      E(), Ist(), xd(), Sw(), qRp = 32;
    }
  });
function vyi(t) {
  const e = t.trim().toLowerCase();
  if (e.length === 0) return {
    normalized: "",
    spaced: "",
    collapsed: ""
  };
  const n = e.replace(MNa, " ").replace(/\s+/g, " ").trim(),
    i = e.replace(MNa, "");
  return {
    normalized: e,
    spaced: n,
    collapsed: i
  };
}
function _yi(t) {
  return t.normalized.length > 0;
}
function Ast(t, e) {
  if (t === void 0) return !1;
  if (!_yi(e)) return !0;
  const n = vyi(t);
  return !!(e.normalized.length > 0 && n.normalized.includes(e.normalized) || e.spaced.length > 0 && n.spaced.includes(e.spaced) || e.collapsed.length > 0 && n.collapsed.includes(e.collapsed));
}
function zRp(t, e) {
  return !_yi(e) || Ast(t.publisher?.displayName, e);
}
function VRp(t, e) {
  return _yi(e) ? Ast(t.displayName, e) || Ast(t.name, e) : !0;
}
function kBS(t, e) {
  return [t.skills, t.mcpServers, t.subagents, t.commands, t.hooks, t.rules].some(n => n.some(i => Ast(i.name, e) || Ast(i.description, e)));
}
function KRp(t, e) {
  const n = vyi(e);
  return _yi(n) ? t.some(i => Ast(i, n)) : !0;
}
function YRp(t, e) {
  const n = vyi(e);
  return !_yi(n) || VRp(t, n) || Ast(t.description, n) || t.tags?.some(i => Ast(i, n)) || t.keywords?.some(i => Ast(i, n)) || kBS(t, n) ? !0 : zRp(t, n);
}
function aFe(t, e) {
  const n = e.trim();
  if (n.length === 0) return t;
  const i = n.indexOf("/");
  if (i !== -1) {
    const r = n.slice(0, i),
      s = n.slice(i + 1),
      o = vyi(r),
      a = vyi(s);
    return t.filter(l => zRp(l, o) && VRp(l, a));
  }
  return t.filter(r => YRp(r, n));
}
var MNa,
  UGr = L({
    "Plugins.search.js"() {
      "use strict";

      E(), MNa = /[\s_-]+/g;
    }
  });
import { jsx as XRp, jsxs as wBS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function QRp(t) {
  const e = CBS(4);
  let n, i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (n = XRp("title", {
    children: "Enter"
  }), i = XRp("path", {
    opacity: "0.4",
    d: "M2.66406 7.17188C2.56771 7.17188 2.48438 7.13672 2.41406 7.06641L0.117188 4.8125C0.078125 4.77344 0.0481771 4.73177 0.0273438 4.6875C0.00911458 4.64323 0 4.59766 0 4.55078C0 4.5013 0.00911458 4.45443 0.0273438 4.41016C0.0481771 4.36589 0.078125 4.32552 0.117188 4.28906L2.41406 2.03516C2.48438 1.96224 2.56771 1.92578 2.66406 1.92578C2.76823 1.92578 2.85156 1.95833 2.91406 2.02344C2.97917 2.08854 3.01172 2.17057 3.01172 2.26953C3.01172 2.32161 3.0026 2.36719 2.98438 2.40625C2.96875 2.44531 2.94661 2.48047 2.91797 2.51172L1.78906 3.60938L0.824219 4.43359L0.753906 4.25391L1.96484 4.20312H6.95312C7.15885 4.20312 7.30859 4.15625 7.40234 4.0625C7.49609 3.96615 7.54297 3.8112 7.54297 3.59766V1.28906C7.54297 1.08073 7.49609 0.929688 7.40234 0.835938C7.30859 0.742188 7.15885 0.695312 6.95312 0.695312H4.76562C4.65625 0.695312 4.56901 0.661458 4.50391 0.59375C4.44141 0.526042 4.41016 0.44401 4.41016 0.347656C4.41016 0.251302 4.44271 0.169271 4.50781 0.101562C4.57292 0.0338542 4.65885 0 4.76562 0H6.95312C7.40885 0 7.73698 0.101562 7.9375 0.304688C8.14062 0.505208 8.24219 0.833333 8.24219 1.28906V3.59766C8.24219 4.04036 8.14062 4.36849 7.9375 4.58203C7.73698 4.79297 7.40885 4.89844 6.95312 4.89844H1.96484L0.753906 4.84375L0.824219 4.66406L1.78906 5.49219L2.91797 6.58984C2.94661 6.62109 2.96875 6.65625 2.98438 6.69531C3.0026 6.73438 3.01172 6.77865 3.01172 6.82812C3.01172 6.92969 2.97917 7.01172 2.91406 7.07422C2.85156 7.13932 2.76823 7.17188 2.66406 7.17188Z",
    fill: "currentColor"
  }), e[0] = n, e[1] = i) : (n = e[0], i = e[1]);
  let r;
  return e[2] !== t ? (r = wBS("svg", {
    width: "9",
    height: "8",
    viewBox: "0 0 9 8",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    ...t,
    children: [n, i]
  }), e[2] = t, e[3] = r) : r = e[3], r;
}
var ZRp = L({
  "EnterIcon.js"() {
    "use strict";

    E();
  }
});
import { jsx as Gne, jsxs as zWt } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as DNa } from "./react-runtime/react/esm-compiler-runtime-production.js";
function TBS(t, e) {
  const n = DNa(3);
  let i;
  return n[0] !== t || n[1] !== e ? (i = aFe(t, e), n[0] = t, n[1] = e, n[2] = i) : i = n[2], i;
}
function JRp(t) {
  const e = DNa(23),
    {
      plugin: n,
      trailing: i,
      className: r
    } = t;
  let s, o;
  e[0] !== r ? (s = {
    className: "ui-78zum5 ui-1nn3v0j ui-w7nc43 ui-1120s5i ui-yms1uu ui-6s0dn4 ui-98rzlu ui-euugli ui-167g77z"
  }, o = pi(s.className, r), e[0] = r, e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  const a = s.style;
  let l;
  e[3] !== n ? (l = Z8(n, 28), e[3] = n, e[4] = l) : l = e[4];
  let c;
  e[5] !== n.displayName ? (c = Gne("span", {
    className: "ui-euugli ui-b3r6kr ui-lyipyv",
    children: n.displayName
  }), e[5] = n.displayName, e[6] = c) : c = e[6];
  let u;
  e[7] !== n.name ? (u = Gne("span", {
    className: "ui-2lah0s ui-4b2ntj",
    children: n.name
  }), e[7] = n.name, e[8] = u) : u = e[8];
  let d;
  e[9] !== c || e[10] !== u ? (d = zWt("span", {
    className: "ui-78zum5 ui-1pha0wt ui-11twubx ui-1wm8ruf ui-spwq11 ui-1wd3ewq ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: [c, u]
  }), e[9] = c, e[10] = u, e[11] = d) : d = e[11];
  let h;
  e[12] !== n.description ? (h = Gne("span", {
    className: "ui-y5h43f ui-19ji09o ui-18cvvyg ui-19aaqeu ui-b3r6kr ui-lyipyv ui-uxw1ft",
    children: n.description
  }), e[12] = n.description, e[13] = h) : h = e[13];
  let p;
  e[14] !== d || e[15] !== h ? (p = zWt("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-98rzlu",
    children: [d, h]
  }), e[14] = d, e[15] = h, e[16] = p) : p = e[16];
  let f;
  return e[17] !== s.style || e[18] !== o || e[19] !== l || e[20] !== p || e[21] !== i ? (f = zWt("div", {
    className: o,
    style: a,
    children: [l, p, i]
  }), e[17] = s.style, e[18] = o, e[19] = l, e[20] = p, e[21] = i, e[22] = f) : f = e[22], f;
}
function e2p(t) {
  const e = DNa(38),
    {
      plugins: n,
      isLoading: i,
      hasLoaded: r,
      loadingText: s,
      onSelectPlugin: o,
      onBrowseMarketplace: a,
      stickyBrowseMarketplace: l,
      onImportMarketplace: c,
      onManagePlugins: u,
      menuContentRef: d,
      externalSearchValue: h,
      action: p
    } = t,
    f = i === void 0 ? !1 : i,
    g = r === void 0 ? !0 : r,
    _ = s === void 0 ? "Loading plugins..." : s,
    b = l === void 0 ? !1 : l,
    y = p === "add" ? "Add Plugin" : "Remove Plugin",
    {
      searchValue: S
    } = Ywn();
  let k;
  if (e[0] === Symbol.for("react.memo_cache_sentinel")) {
    const Q = {
      className: "ui-8x9d4c ui-2lah0s ui-19aaqeu ui-1s85apg ui-1qse2nd"
    };
    k = Gne(QRp, {
      className: Q.className,
      style: Q.style
    }), e[0] = k;
  } else k = e[0];
  const w = k,
    T = h ?? S,
    I = TBS(n, T);
  let A;
  e[1] !== I ? (A = jia(I), e[1] = I, e[2] = A) : A = e[2];
  const P = A,
    M = f || !g,
    N = b && a != null,
    O = `${y}s from marketplace`;
  let U;
  e[3] !== h ? (U = h === void 0 && Gne(Cl.SearchInput, {
    placeholder: "Search the marketplace"
  }), e[3] = h, e[4] = U) : U = e[4];
  let j;
  e[5] !== _ || e[6] !== M ? (j = M && Gne(Cl.LoadingState, {
    children: _
  }), e[5] = _, e[6] = M, e[7] = j) : j = e[7];
  let $;
  e[8] !== o || e[9] !== M || e[10] !== P ? ($ = !M && P.length > 0 && P.map(Q => Gne(Cl.Item, {
    rootStyle: U2e.menuRow,
    onSelect: () => o(Q),
    trailing: w,
    children: Gne(JRp, {
      plugin: Q
    })
  }, Q.id)), e[8] = o, e[9] = M, e[10] = P, e[11] = $) : $ = e[11];
  let H;
  e[12] !== M || e[13] !== P ? (H = !M && P.length === 0 && Gne(Cl.EmptyState, {
    children: zWt("div", {
      className: "ui-r931m4 ui-78zum5 ui-dt5ytf ui-6s0dn4 ui-l56j7k ui-1jnr06f",
      children: [Gne("span", {
        children: "No result"
      }), Gne("span", {
        children: "Try changing your search query"
      })]
    })
  }), e[12] = M, e[13] = P, e[14] = H) : H = e[14];
  let W;
  e[15] !== y || e[16] !== $ || e[17] !== H || e[18] !== j ? (W = zWt(Cl.Section, {
    title: y,
    rootStyle: U2e.menuSection,
    children: [j, $, H]
  }), e[15] = y, e[16] = $, e[17] = H, e[18] = j, e[19] = W) : W = e[19];
  let z;
  e[20] !== T || e[21] !== a || e[22] !== c || e[23] !== N ? (z = (c || a && !N) && !T.trim() && zWt(Cl.Section, {
    rootStyle: U2e.menuSection,
    children: [c && Gne(Cl.Item, {
      rootStyle: U2e.menuRow,
      onSelect: c,
      trailing: w,
      children: "Import Marketplace..."
    }), a && !N && Gne(Cl.Item, {
      rootStyle: U2e.menuRow,
      onSelect: a,
      trailing: w,
      children: "Browse Marketplace"
    })]
  }), e[20] = T, e[21] = a, e[22] = c, e[23] = N, e[24] = z) : z = e[24];
  let K;
  e[25] !== u ? (K = u && Gne(Cl.Section, {
    rootStyle: U2e.menuSection,
    children: Gne(Cl.Item, {
      rootStyle: U2e.menuRow,
      onSelect: u,
      variant: "muted",
      ignoreSearch: !0,
      trailing: w,
      children: "Manage plugins"
    })
  }), e[25] = u, e[26] = K) : K = e[26];
  let G;
  e[27] !== a || e[28] !== N ? (G = N && Gne(Cl.Section, {
    noDivider: !0,
    rootStyle: [U2e.menuSection, U2e.menuStickySection],
    children: Gne(Cl.Item, {
      rootStyle: U2e.menuRow,
      "data-testid": "add-plugin-search-browse-marketplace-sticky",
      onSelect: a,
      trailing: w,
      ignoreSearch: !0,
      children: "Browse Marketplace"
    })
  }), e[27] = a, e[28] = N, e[29] = G) : G = e[29];
  let Y;
  return e[30] !== d || e[31] !== W || e[32] !== z || e[33] !== K || e[34] !== G || e[35] !== O || e[36] !== U ? (Y = zWt(Cl.Content, {
    ref: d,
    "aria-label": O,
    width: 260,
    maxHeight: 230,
    size: "sm",
    contentStyle: U2e.menuContentFlush,
    children: [U, W, z, K, G]
  }), e[30] = d, e[31] = W, e[32] = z, e[33] = K, e[34] = G, e[35] = O, e[36] = U, e[37] = Y) : Y = e[37], Y;
}
var U2e,
  t2p = L({
    "AddPluginSearch.js"() {
      "use strict";

      E(), rv(), Svh(), UGr(), Ist(), ZZ(), IGe(), ZRp(), U2e = {
        trigger: {
          kMeerF: "ui-1k57tk5",
          k3XXqK: "ui-1t137rt",
          kjBf7l: "ui-1uczgqu",
          kInvED: "ui-1wfwxd8",
          $$css: !0
        },
        menuContentFlush: {
          kLKAdn: "ui-exx8yu",
          kwRFfy: "ui-yri2b",
          kGO01o: "ui-18d9i69",
          kZCmMZ: "ui-1c1uobl",
          $$css: !0
        },
        menuSection: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1tlft3r",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-tw3t59",
          $$css: !0
        },
        menuStickySection: {
          kVAEAm: "ui-7wzq59",
          krVfgx: "ui-19ip775",
          kWkggS: "ui-f1vpex",
          kEafiO: "ui-178xt8z",
          kPef9Z: "ui-13fuv20",
          kLZC3w: "ui-1aeic0j",
          kVL7Gh: "ui-1pczhz8",
          kT0f0o: "ui-1wcsgtt",
          $$css: !0
        },
        menuRow: {
          kaIpWk: "ui-1kogg8i",
          $$css: !0
        }
      };
    }
  });
import { jsx as NNa, jsxs as EBS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as IBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function xBS(t, e) {
  const n = t * .875,
    i = n / 2,
    r = n * .25,
    s = n * .417,
    o = e === "none";
  let a;
  switch (e) {
    case "slow":
      a = .3;
      break;
    case "regular":
      a = .2;
      break;
    case "fast":
      a = .125;
      break;
    case "very-fast":
      a = .06;
      break;
    case "none":
      a = 0;
      break;
    default:
      a = .2;
      break;
  }
  const l = [];
  for (let c = 0; c < i2p; c++) {
    const d = (c * r2p + s2p) * Math.PI / 180,
      h = Math.cos(d),
      p = Math.sin(d);
    l.push({
      x1: i + h * r,
      y1: i + p * r,
      x2: i + h * s,
      y2: i + p * s,
      animationDelay: `${c * a}s`,
      opacity: o ? 1 : void 0
    });
  }
  return l;
}
function fwt(t) {
  const e = IBS(42),
    {
      size: n,
      spinSpeed: i,
      color: r
    } = t,
    s = n === void 0 ? 20 : n,
    o = i === void 0 ? "very-fast" : i;
  let a;
  e[0] !== s || e[1] !== o ? (a = xBS(s, o), e[0] = s, e[1] = o, e[2] = a) : a = e[2];
  const l = a,
    c = s * .875,
    u = s * .075;
  let d;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (d = {
    className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k"
  }, e[3] = d) : d = e[3];
  const h = d,
    p = n2p[o];
  let f, g, _, b, y, S, k, w, T, I, A, P;
  if (e[4] !== r || e[5] !== p || e[6] !== l || e[7] !== s || e[8] !== u || e[9] !== c) {
    const O = yn(SCn.line, p ?? void 0);
    b = h.className;
    const U = `${s}px`,
      j = `${s}px`,
      $ = r ?? void 0;
    e[22] !== U || e[23] !== j || e[24] !== $ ? (y = {
      ...h.style,
      width: U,
      height: j,
      color: $
    }, e[22] = U, e[23] = j, e[24] = $, e[25] = y) : y = e[25], S = "status", k = "Loading", w = c, T = c, I = `0 0 ${c} ${c}`, A = "none", P = "http://www.w3.org/2000/svg", f = !0, e[26] === Symbol.for("react.memo_cache_sentinel") ? (g = NNa("title", {
      children: "Loading"
    }), e[26] = g) : g = e[26], _ = l.map(H => NNa("line", {
      x1: H.x1,
      y1: H.y1,
      x2: H.x2,
      y2: H.y2,
      stroke: "currentColor",
      strokeWidth: u,
      strokeLinecap: "round",
      className: O.className,
      style: {
        ...O.style,
        animationDelay: H.animationDelay,
        opacity: H.opacity
      }
    }, `${H.x1},${H.y1},${H.x2},${H.y2}`)), e[4] = r, e[5] = p, e[6] = l, e[7] = s, e[8] = u, e[9] = c, e[10] = f, e[11] = g, e[12] = _, e[13] = b, e[14] = y, e[15] = S, e[16] = k, e[17] = w, e[18] = T, e[19] = I, e[20] = A, e[21] = P;
  } else f = e[10], g = e[11], _ = e[12], b = e[13], y = e[14], S = e[15], k = e[16], w = e[17], T = e[18], I = e[19], A = e[20], P = e[21];
  let M;
  e[27] !== f || e[28] !== g || e[29] !== _ || e[30] !== w || e[31] !== T || e[32] !== I || e[33] !== A || e[34] !== P ? (M = EBS("svg", {
    width: w,
    height: T,
    viewBox: I,
    fill: A,
    xmlns: P,
    "aria-hidden": f,
    children: [g, _]
  }), e[27] = f, e[28] = g, e[29] = _, e[30] = w, e[31] = T, e[32] = I, e[33] = A, e[34] = P, e[35] = M) : M = e[35];
  let N;
  return e[36] !== b || e[37] !== y || e[38] !== S || e[39] !== k || e[40] !== M ? (N = NNa("div", {
    className: b,
    style: y,
    role: S,
    "aria-label": k,
    children: M
  }), e[36] = b, e[37] = y, e[38] = S, e[39] = k, e[40] = M, e[41] = N) : N = e[41], N;
}
var SCn,
  n2p,
  i2p,
  r2p,
  s2p,
  byi = L({
    "SpinningLoader.js"() {
      "use strict";

      E(), Za(), SCn = {
        line: {
          kSiTet: "ui-1ptxcow",
          kKVMdj: "ui-1trkvz9",
          k44tkh: "ui-18hd8ej",
          kyAemX: "ui-1esw782",
          ko0y90: "ui-a4qsjk",
          $$css: !0
        },
        lineSlow: {
          k44tkh: "ui-ius3t",
          $$css: !0
        },
        lineFast: {
          k44tkh: "ui-1q3qbx4",
          $$css: !0
        },
        lineVeryFast: {
          k44tkh: "ui-xkxylk",
          $$css: !0
        },
        lineNone: {
          kKVMdj: "ui-1a5igra",
          kSiTet: "ui-1hc1fzr",
          $$css: !0
        }
      }, n2p = {
        slow: SCn.lineSlow,
        regular: null,
        fast: SCn.lineFast,
        "very-fast": SCn.lineVeryFast,
        none: SCn.lineNone
      }, i2p = 8, r2p = 45, s2p = -90;
    }
  });
import { useState as LNa, useRef as o2p, useEffect as ABS } from "./react-runtime/react/esm-index-production.js";
function a2p(t, e) {
  const [n, i] = LNa(!1),
    [r, s] = LNa(null),
    [o, a] = LNa(null),
    l = o2p(null),
    c = o2p(e);
  return c.current = e, ABS(() => {
    const u = t.trim(),
      d = c.current;
    if (!u || !d) {
      l.current?.abort(), l.current = null, i(!1), s(null), a(null);
      return;
    }
    i(!0), s(null), a(null);
    const h = setTimeout(() => {
      l.current?.abort();
      const p = new AbortController();
      l.current = p;
      const f = c.current;
      f && f(u, p.signal).then(g => {
        p.signal.aborted || (s(g), i(!1));
      }).catch(g => {
        p.signal.aborted || (a(g instanceof Error ? g.message : "Failed to parse repository"), s(null), i(!1));
      });
    }, l2p);
    return () => {
      clearTimeout(h), l.current?.abort(), l.current = null;
    };
  }, [t]), {
    isParsing: n,
    parseResult: r,
    parseError: o
  };
}
var l2p,
  c2p = L({
    "useParseGitHubUrl.js"() {
      "use strict";

      E(), l2p = 500;
    }
  });
import { jsxs as ONa, jsx as j_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as FNa, useMemo as BNa, useRef as u2p, useEffect as d2p, useCallback as h2p } from "./react-runtime/react/esm-index-production.js";
function p2p({
  availableGlobalPlugins: t,
  isLoadingGlobalPlugins: e,
  existingPluginIds: n,
  onParseGitHubUrl: i,
  onConfirmGlobal: r,
  onConfirmParsed: s,
  onCancel: o,
  open: a
}) {
  const [l, c] = FNa(""),
    [u, d] = FNa(new Set()),
    [h, p] = FNa(new Set()),
    f = HRp(l),
    {
      isParsing: g,
      parseResult: _,
      parseError: b
    } = a2p(f ? l : "", i),
    y = BNa(() => _ ? _.plugins.filter(N => !N.parseError && !n.has(`${_.marketplaceName}/${N.name}`)) : [], [_, n]),
    S = u2p(n);
  S.current = n;
  const k = u2p(null);
  d2p(() => {
    a === !1 && (c(""), d(new Set()), p(new Set()), k.current = null);
  }, [a]), d2p(() => {
    const N = _ ? `${_.repositoryUrl}@${_.commitSha}` : null;
    if (N === k.current) return;
    if (k.current = N, !_) {
      p(new Set());
      return;
    }
    const O = S.current;
    p(new Set(_.plugins.filter(U => !U.parseError && !O.has(`${_.marketplaceName}/${U.name}`)).map(U => U.name)));
  }, [_]);
  const w = BNa(() => {
      if (!t) return [];
      const N = t.filter(j => !n.has(j.id)),
        O = l.trim();
      return [...(O ? N.filter(j => {
        const $ = O.toLowerCase();
        return (j.displayName || j.name).toLowerCase().includes($) || (j.description ?? "").toLowerCase().includes($);
      }) : N)].sort((j, $) => (j.displayName || j.name).localeCompare($.displayName || $.name));
    }, [t, n, l]),
    T = h2p(N => {
      d(O => {
        const U = new Set(O);
        return U.has(N) ? U.delete(N) : U.add(N), U;
      });
    }, []),
    I = h2p(N => {
      p(O => {
        const U = new Set(O);
        return U.has(N) ? U.delete(N) : U.add(N), U;
      });
    }, []),
    A = BNa(() => y.filter(N => h.has(N.name)), [y, h]),
    P = f ? A.length : u.size,
    M = () => {
      if (f && _) {
        s(A, _);
        return;
      }
      const N = (t ?? []).filter(O => u.has(O.id) && !n.has(O.id));
      r(N);
    };
  return {
    header: j_e(mn.Input, {
      placeholder: "Search or Paste Link",
      value: l,
      onChange: c,
      type: "search",
      autoFocus: !0
    }),
    footer: ONa("div", {
      className: "ui-78zum5 ui-13a6bvl ui-167g77z ui-1y1aw1k ui-nuq7ks ui-sag5q8 ui-f18ygs",
      children: [j_e(Fn, {
        variant: "ghost",
        size: "lg",
        onClick: o,
        children: "Cancel"
      }), ONa(Fn, {
        variant: "outline",
        size: "lg",
        disabled: P === 0,
        onClick: M,
        children: ["Add ", P, " plugin", P !== 1 ? "s" : ""]
      })]
    }),
    body: f ? MBS({
      isParsing: g,
      parseError: b,
      parseResult: _,
      availableParsedPlugins: y,
      selectedParsedNames: h,
      onToggleParsed: I
    }) : DBS({
      isLoading: !!e,
      availablePlugins: w,
      searchQuery: l,
      selectedGlobalIds: u,
      onToggleGlobal: T
    })
  };
}
function PBS(t) {
  const e = RBS(4),
    {
      header: n,
      footer: i,
      body: r
    } = p2p(t);
  let s;
  return e[0] !== r || e[1] !== i || e[2] !== n ? (s = j_e(mn.Content, {
    "aria-label": "Add plugins to marketplace",
    placement: "bottom-end",
    offset: 8,
    width: 340,
    maxHeight: 420,
    header: n,
    footer: i,
    children: r
  }), e[0] = r, e[1] = i, e[2] = n, e[3] = s) : s = e[3], s;
}
function m2p(t, e) {
  return e === void 0 || e.length === 0 ? t : `${t} ${e}`;
}
function MBS({
  isParsing: t,
  parseError: e,
  parseResult: n,
  availableParsedPlugins: i,
  selectedParsedNames: r,
  onToggleParsed: s
}) {
  if (t) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return j_e("div", {
      className: o.className,
      style: o.style,
      children: j_e(fwt, {
        size: 16
      })
    });
  }
  if (e !== null) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-1jh5svw"
    };
    return j_e("div", {
      className: o.className,
      style: o.style,
      children: e
    });
  }
  if (i.length > 0) {
    const o = {
        className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
      },
      a = {
        className: "ui-y5h43f ui-1yl5bsf ui-19aaqeu ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
      };
    return ONa("div", {
      className: o.className,
      style: o.style,
      children: [j_e("p", {
        className: a.className,
        style: a.style,
        children: "Pasted Link"
      }), i.map(l => j_e(mn.CheckboxItem, {
        "aria-label": m2p(l.displayName || l.name, l.description),
        checked: r.has(l.name),
        description: l.description,
        indicator: "check",
        leading: Z8(qWt(l), 28),
        onChange: () => s(l.name),
        children: l.displayName || l.name
      }, l.name))]
    });
  }
  if (n) {
    const o = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return j_e("div", {
      className: o.className,
      style: o.style,
      children: n.plugins.length > 0 ? "All plugins from this repository have already been added." : "No plugins found in this repository."
    });
  }
  return null;
}
function DBS({
  isLoading: t,
  availablePlugins: e,
  searchQuery: n,
  selectedGlobalIds: i,
  onToggleGlobal: r
}) {
  if (t) {
    const s = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return j_e("div", {
      className: s.className,
      style: s.style,
      children: j_e(fwt, {
        size: 16
      })
    });
  }
  if (e.length === 0) {
    const s = {
      className: "ui-yamay9 ui-1xpa7k ui-1l90r2v ui-1uhho1l ui-2b8uid ui-11wthnw ui-19aaqeu"
    };
    return j_e("div", {
      className: s.className,
      style: s.style,
      children: n ? "No plugins match your search." : "All plugins have been added."
    });
  }
  return j_e("div", {
    className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp",
    style: {
      className: "ui-78zum5 ui-dt5ytf ui-195vfkc ui-1iorvi4 ui-y13l1i ui-jkvuk6 ui-163pfp"
    }.style,
    children: e.map(s => j_e(mn.CheckboxItem, {
      "aria-label": m2p(s.displayName || s.name, s.description),
      checked: i.has(s.id),
      description: s.description,
      indicator: "check",
      leading: Z8(qWt(s), 28),
      onChange: () => r(s.id),
      children: s.displayName || s.name
    }, s.id))
  });
}
var f2p = L({
  "AddPluginsToMarketplaceMenu.js"() {
    "use strict";

    E(), Ist(), byi(), c2p(), Sw(), n$();
  }
});
import { jsx as yyi, jsxs as UNa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as NBS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function VWt(t) {
  const e = NBS(35),
    {
      directoryGroups: n,
      selectedGroupIds: i,
      onToggleGroupId: r,
      onSelectAll: s,
      teamName: o,
      disabled: a
    } = t,
    l = i.length === 0,
    c = n.reduce(LBS, 0);
  let u;
  e: {
    if (l) {
      u = `Everyone in ${o ?? "team"}`;
      break e;
    }
    if (i.length === 1) {
      let T;
      if (e[0] !== n || e[1] !== i[0]) {
        let A;
        e[3] !== i[0] ? (A = P => P.id === i[0], e[3] = i[0], e[4] = A) : A = e[4], T = n.find(A), e[0] = n, e[1] = i[0], e[2] = T;
      } else T = e[2];
      u = T?.name ?? "1 group";
      break e;
    }
    u = `${i.length} groups`;
  }
  const d = u;
  if (n.length === 0) {
    let T;
    return e[5] === Symbol.for("react.memo_cache_sentinel") ? (T = yyi("span", {
      className: "ui-4z9k3i ui-19aaqeu",
      children: "All Members"
    }), e[5] = T) : T = e[5], T;
  }
  let h;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (h = yyi($t, {
    name: "chevron-down",
    size: "base",
    color: "secondary"
  }), e[6] = h) : h = e[6];
  let p;
  e[7] !== a || e[8] !== d ? (p = UNa(Fn, {
    variant: "outline",
    size: "lg",
    disabled: a,
    className: "ui-13e3tqs",
    children: [d, h]
  }), e[7] = a, e[8] = d, e[9] = p) : p = e[9];
  let f;
  e[10] !== a || e[11] !== p ? (f = yyi(mn.Trigger, {
    disabled: a,
    children: p
  }), e[10] = a, e[11] = p, e[12] = f) : f = e[12];
  const g = c > 0 ? `${c} members` : "No members";
  let _;
  e[13] !== s ? (_ = (T, I) => {
    if (!T) {
      I.cancel();
      return;
    }
    s();
  }, e[13] = s, e[14] = _) : _ = e[14];
  const b = `Everyone in ${o ?? "team"}`;
  let y;
  e[15] !== l || e[16] !== g || e[17] !== _ || e[18] !== b ? (y = yyi(mn.CheckboxItem, {
    checked: l,
    closeOnSelect: !1,
    description: g,
    onChange: _,
    children: b
  }), e[15] = l, e[16] = g, e[17] = _, e[18] = b, e[19] = y) : y = e[19];
  let S;
  if (e[20] !== n || e[21] !== l || e[22] !== r || e[23] !== i) {
    let T;
    e[25] !== l || e[26] !== r || e[27] !== i ? (T = I => {
      const A = i.includes(I.id);
      return yyi(mn.CheckboxItem, {
        checked: A,
        closeOnSelect: !1,
        description: I.memberCount > 0 ? `${I.memberCount} members` : "No members",
        priority: l ? "tertiary" : "primary",
        onChange: () => r(I.id),
        children: I.name
      }, String(I.id));
    }, e[25] = l, e[26] = r, e[27] = i, e[28] = T) : T = e[28], S = n.map(T), e[20] = n, e[21] = l, e[22] = r, e[23] = i, e[24] = S;
  } else S = e[24];
  let k;
  e[29] !== y || e[30] !== S ? (k = UNa(mn.Content, {
    "aria-label": "Select directory groups",
    minWidth: 288,
    maxHeight: 192,
    children: [y, S]
  }), e[29] = y, e[30] = S, e[31] = k) : k = e[31];
  let w;
  return e[32] !== k || e[33] !== f ? (w = UNa(mn, {
    children: [f, k]
  }), e[32] = k, e[33] = f, e[34] = w) : w = e[34], w;
}
function LBS(t, e) {
  return t + e.memberCount;
}
var jGr = L({
  "DirectoryGroupSelect.js"() {
    "use strict";

    E(), xd(), Sw(), n$();
  }
});
import { jsxs as KWt, Fragment as OBS, jsx as $_e } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { useState as kCn, useId as g2p, useCallback as jNa } from "./react-runtime/react/esm-index-production.js";
function FBS(t) {
  return t.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function $Na(t, e, n = []) {
  return t && (e?.length ?? 0) > 0 && n.length === 0;
}