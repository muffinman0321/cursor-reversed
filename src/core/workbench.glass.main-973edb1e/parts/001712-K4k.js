function K4k(t) {
  const e = Rhf(29),
    {
      open: n,
      confirmation: i,
      destructive: r,
      busy: s,
      onConfirm: o,
      onOpenChange: a
    } = t,
    l = r === void 0 ? !1 : r,
    c = s === void 0 ? !1 : s;
  let u;
  e[0] !== c || e[1] !== a ? (u = k => {
    (!c || k) && a(k);
  }, e[0] = c, e[1] = a, e[2] = u) : u = e[2];
  let d;
  e[3] !== i.title ? (d = AVt(xr.Header, {
    children: AVt(xr.Title, {
      children: i.title
    })
  }), e[3] = i.title, e[4] = d) : d = e[4];
  let h;
  e[5] !== i ? (h = AVt(Jt, {
    color: "secondary",
    size: "sm",
    children: AVt(V4k, {
      confirmation: i
    })
  }), e[5] = i, e[6] = h) : h = e[6];
  let p;
  e[7] !== a ? (p = () => a(!1), e[7] = a, e[8] = p) : p = e[8];
  let f;
  e[9] !== c || e[10] !== p ? (f = AVt(Fn, {
    disabled: c,
    onClick: p,
    size: "sm",
    variant: "secondary",
    children: "Cancel"
  }), e[9] = c, e[10] = p, e[11] = f) : f = e[11];
  const g = l ? "danger" : "monochrome";
  let _;
  e[12] !== c || e[13] !== i.confirmLabel || e[14] !== o || e[15] !== g ? (_ = AVt(Fn, {
    disabled: c,
    onClick: o,
    size: "sm",
    tone: g,
    variant: "primary",
    children: i.confirmLabel
  }), e[12] = c, e[13] = i.confirmLabel, e[14] = o, e[15] = g, e[16] = _) : _ = e[16];
  let b;
  e[17] !== f || e[18] !== _ ? (b = kos("div", {
    className: "cursor-ui-78zum5 cursor-ui-13a6bvl cursor-ui-ehausa",
    children: [f, _]
  }), e[17] = f, e[18] = _, e[19] = b) : b = e[19];
  let y;
  e[20] !== b || e[21] !== h ? (y = kos(xr.Content, {
    rootStyle: Phf.body,
    children: [h, b]
  }), e[20] = b, e[21] = h, e[22] = y) : y = e[22];
  let S;
  return e[23] !== i.title || e[24] !== n || e[25] !== y || e[26] !== u || e[27] !== d ? (S = kos(xr, {
    "aria-label": i.title,
    onOpenChange: u,
    open: n,
    role: "alertdialog",
    size: "sm",
    children: [d, y]
  }), e[23] = i.title, e[24] = n, e[25] = y, e[26] = u, e[27] = d, e[28] = S) : S = e[28], S;
}
var Phf,
  Y4k = L({
    "AppPublishConfirmDialog.js"() {
      "use strict";

      E(), Rt(), Phf = {
        body: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1jlwbde",
          $$css: !0
        }
      };
    }
  });
import { jsx as Mhf, jsxs as X4k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Dhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function wos(t) {
  const e = Dhf(5),
    {
      tone: n
    } = t;
  let i;
  e[0] !== n ? (i = Cc(Vsl.dot, Vsl[n]), e[0] = n, e[1] = i) : i = e[1];
  let r;
  return e[2] !== i || e[3] !== n ? (r = Mhf("span", {
    "aria-hidden": !0,
    "data-tone": n,
    ...i
  }), e[2] = i, e[3] = n, e[4] = r) : r = e[4], r;
}
function CAn(t) {
  const e = Dhf(5),
    {
      tone: n,
      children: i
    } = t;
  let r;
  e[0] !== n ? (r = Mhf(wos, {
    tone: n
  }), e[0] = n, e[1] = r) : r = e[1];
  let s;
  return e[2] !== i || e[3] !== r ? (s = X4k("span", {
    className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-17d4w8g",
    children: [r, i]
  }), e[2] = i, e[3] = r, e[4] = s) : s = e[4], s;
}
var Vsl,
  Cos = L({
    "AppPublishStatus.js"() {
      "use strict";

      E(), H4(), Vsl = {
        dot: {
          k1xSpc: "cursor-ui-1rg5ohu",
          kmuXW: "cursor-ui-2lah0s",
          kzqmXN: "cursor-ui-1v4s8kt",
          kZKoxP: "cursor-ui-ols6we",
          kaIpWk: "cursor-ui-1e6avla",
          $$css: !0
        },
        neutral: {
          kWkggS: "cursor-ui-bhuhuz",
          $$css: !0
        },
        live: {
          kWkggS: "cursor-ui-1my5qk1",
          $$css: !0
        },
        changes: {
          kWkggS: "cursor-ui-1609r3p",
          $$css: !0
        },
        failed: {
          kWkggS: "cursor-ui-t6suo5",
          $$css: !0
        },
        label: {
          k1xSpc: "cursor-ui-3nfvp2",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-17d4w8g",
          $$css: !0
        }
      };
    }
  });
import { jsx as DO, jsxs as PPe, Fragment as Q4k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Nhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as TAn, useRef as Z4k, Fragment as J4k } from "./react-runtime/react/esm-index-production.js";
function e9k(t) {
  const e = Nhf(14),
    {
      actions: n,
      view: i,
      open: r,
      onOpenChange: s,
      renderSection: o,
      visitHref: a,
      offersAutoPublish: l
    } = t,
    c = l === void 0 ? Gsl : l,
    u = i.published ? "Publish Settings" : "Publish App";
  let d;
  e[0] !== n || e[1] !== c || e[2] !== s || e[3] !== r || e[4] !== o || e[5] !== u || e[6] !== i || e[7] !== a ? (d = r ? DO(t9k, {
    actions: n,
    offersAutoPublish: c,
    onClose: () => s(!1),
    renderSection: o,
    title: u,
    view: i,
    visitHref: a
  }, i.published ? "settings" : "create") : null, e[0] = n, e[1] = c, e[2] = s, e[3] = r, e[4] = o, e[5] = u, e[6] = i, e[7] = a, e[8] = d) : d = e[8];
  let h;
  return e[9] !== s || e[10] !== r || e[11] !== d || e[12] !== u ? (h = DO(xr, {
    "aria-label": u,
    onOpenChange: s,
    open: r,
    size: "sm",
    children: d
  }), e[9] = s, e[10] = r, e[11] = d, e[12] = u, e[13] = h) : h = e[13], h;
}
function t9k(t) {
  const e = Nhf(156),
    {
      actions: n,
      view: i,
      onClose: r,
      renderSection: s,
      title: o,
      visitHref: a,
      offersAutoPublish: l
    } = t,
    c = !i.published && i.pending !== void 0,
    u = i.pending?.proposalId;
  let d;
  e[0] !== i ? (d = () => Ksl(i).slug, e[0] = i, e[1] = d) : d = e[1];
  const [h, p] = TAn(d);
  let f;
  e[2] !== i ? (f = () => Ksl(i).visibility, e[2] = i, e[3] = f) : f = e[3];
  const [g, _] = TAn(f),
    [b, y] = TAn(u);
  if (b !== u) {
    const fe = Ksl(i);
    y(u), p(fe.slug), _(fe.visibility);
  }
  const [S, k] = TAn(!1),
    w = Z4k(!1),
    [T, I] = TAn(),
    [A, P] = TAn(!1);
  let M;
  e[4] !== c || e[5] !== h ? (M = c ? H4k(h) : void 0, e[4] = c, e[5] = h, e[6] = M) : M = e[6];
  const N = M;
  let O;
  e[7] !== i ? (O = L4k(i), e[7] = i, e[8] = O) : O = e[8];
  const U = O;
  let j;
  e[9] !== i ? (j = N4k(i), e[9] = i, e[10] = j) : j = e[10];
  const $ = j;
  let H, W, z, K, G, Y, Q, X, ee, te, ie, re, se, oe;
  if (e[11] !== U || e[12] !== n || e[13] !== S || e[14] !== c || e[15] !== l || e[16] !== r || e[17] !== N || e[18] !== T || e[19] !== s || e[20] !== h || e[21] !== $.label || e[22] !== $.tone || e[23] !== o || e[24] !== i || e[25] !== g || e[26] !== a) {
    const fe = i.pending === void 0 ? [] : U4k(i.pending);
    let be;
    e[41] !== r ? (be = async (xe, lt) => {
      if (w.current) return;
      w.current = !0, k(!0), I(void 0);
      const He = await xe().finally(() => {
        w.current = !1, k(!1);
      });
      He?.kind === "refused" ? I(He.message) : He !== void 0 && lt && r();
    }, e[41] = r, e[42] = be) : be = e[42], K = be;
    let ge;
    e[43] !== n || e[44] !== c || e[45] !== K || e[46] !== h || e[47] !== i.pending?.slug || e[48] !== i.published || e[49] !== i.visibility || e[50] !== g ? (ge = xe => K(() => n.confirm({
      slug: c && h !== i.pending?.slug ? Ehf(h) : void 0,
      visibility: !i.published && g !== i.visibility ? g : void 0,
      autoPublish: xe
    }), !0), e[43] = n, e[44] = c, e[45] = K, e[46] = h, e[47] = i.pending?.slug, e[48] = i.published, e[49] = i.visibility, e[50] = g, e[51] = ge) : ge = e[51], W = ge;
    let _e;
    e[52] !== U.kind || e[53] !== U.reason || e[54] !== n || e[55] !== W || e[56] !== r || e[57] !== N || e[58] !== K ? (_e = () => {
      switch (U.kind) {
        case "confirm":
          {
            N === void 0 && W(!1);
            return;
          }
        case "ask-agent":
          {
            K(() => n.askAgent(U.reason), !0);
            return;
          }
        case "redeploy":
          {
            K(n.redeploy, !0);
            return;
          }
        case "visit":
          {
            n.visit(), r();
            return;
          }
        case "busy":
          return;
      }
    }, e[52] = U.kind, e[53] = U.reason, e[54] = n, e[55] = W, e[56] = r, e[57] = N, e[58] = K, e[59] = _e) : _e = e[59];
    const Ee = _e;
    let ye;
    e[60] !== n || e[61] !== K || e[62] !== i.published || e[63] !== g ? (ye = xe => {
      const lt = g;
      _(xe), i.published && K(async () => {
        const He = await n.updateApp({
          visibility: xe
        });
        return He.kind === "refused" && _(lt), He;
      }, !1);
    }, e[60] = n, e[61] = K, e[62] = i.published, e[63] = g, e[64] = ye) : ye = e[64];
    const Te = ye,
      Ce = whf(i);
    z = `${c ? h : i.slug}.${i.apex}`;
    const De = S || U.kind === "busy" || N !== void 0,
      Re = U.kind === "visit" && a !== void 0 && !S;
    let Me;
    e[65] !== o ? (Me = DO(xr.Title, {
      children: o
    }), e[65] = o, e[66] = Me) : Me = e[66];
    let Fe;
    e[67] !== $.label || e[68] !== $.tone ? (Fe = DO(Jt, {
      color: "secondary",
      size: "sm",
      children: DO(CAn, {
        tone: $.tone,
        children: $.label
      })
    }), e[67] = $.label, e[68] = $.tone, e[69] = Fe) : Fe = e[69];
    let we;
    e[70] !== n || e[71] !== S || e[72] !== l || e[73] !== N || e[74] !== K || e[75] !== i ? (we = O4k(i, l) ? DO(Fn, {
      disabled: S || N !== void 0,
      frame: "content",
      onClick: () => i.autoPublish ? void K(() => n.updateApp({
        autoPublish: !1
      }), !1) : P(!0),
      size: "sm",
      variant: "text",
      children: i.autoPublish ? "Turn Off" : "Auto-Publish"
    }) : null, e[70] = n, e[71] = S, e[72] = l, e[73] = N, e[74] = K, e[75] = i, e[76] = we) : we = e[76];
    let $e;
    e[77] !== Fe || e[78] !== we ? ($e = PPe("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa",
      children: [Fe, we]
    }), e[77] = Fe, e[78] = we, e[79] = $e) : $e = e[79];
    let Le;
    e[80] !== Me || e[81] !== $e ? (Le = PPe("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-137clkk cursor-ui-euugli",
      children: [Me, $e]
    }), e[80] = Me, e[81] = $e, e[82] = Le) : Le = e[82];
    let qe;
    e[83] === Symbol.for("react.memo_cache_sentinel") ? (qe = DO(xr.Close, {}), e[83] = qe) : qe = e[83], e[84] !== Le ? (te = PPe(xr.Header, {
      children: [Le, qe]
    }), e[84] = Le, e[85] = te) : te = e[85], H = xr.Content, oe = Tos.body;
    let Ue;
    e[86] === Symbol.for("react.memo_cache_sentinel") ? (Ue = DO(Jt, {
      color: "secondary",
      size: "sm",
      children: "App URL"
    }), e[86] = Ue) : Ue = e[86];
    const Pe = N !== void 0;
    let Oe;
    e[87] === Symbol.for("react.memo_cache_sentinel") ? (Oe = xe => p($4k(xe.currentTarget.value)), e[87] = Oe) : Oe = e[87];
    let Je;
    e[88] !== c || e[89] !== Ee ? (Je = xe => {
      xe.key === "Enter" && c && (xe.preventDefault(), Ee());
    }, e[88] = c, e[89] = Ee, e[90] = Je) : Je = e[90];
    const it = !c,
      rt = c ? h : i.slug;
    let Ke;
    e[91] !== S || e[92] !== Pe || e[93] !== Je || e[94] !== it || e[95] !== rt ? (Ke = DO(Fu.Input, {
      "aria-invalid": Pe,
      "aria-label": "App URL",
      autoComplete: "off",
      disabled: S,
      onChange: Oe,
      onKeyDown: Je,
      readOnly: it,
      spellCheck: !1,
      value: rt
    }), e[91] = S, e[92] = Pe, e[93] = Je, e[94] = it, e[95] = rt, e[96] = Ke) : Ke = e[96];
    let nt;
    e[97] !== i.apex ? (nt = PPe(Fu.Span, {
      children: [".", i.apex]
    }), e[97] = i.apex, e[98] = nt) : nt = e[98];
    let ze;
    e[99] !== n || e[100] !== i.url ? (ze = i.url === "" ? null : DO(Fu.IconButton, {
      "aria-label": "Copy link",
      icon: "copy",
      onClick: n.copyLink,
      variant: "ghost"
    }), e[99] = n, e[100] = i.url, e[101] = ze) : ze = e[101], e[102] !== Ke || e[103] !== nt || e[104] !== ze ? (G = PPe("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-pkkfsy",
      children: [Ue, PPe(Fu, {
        size: "md",
        children: [Ke, nt, ze]
      })]
    }), e[102] = Ke, e[103] = nt, e[104] = ze, e[105] = G) : G = e[105];
    let ct;
    e[106] === Symbol.for("react.memo_cache_sentinel") ? (ct = DO(Jt, {
      color: "secondary",
      size: "sm",
      children: "Who can access"
    }), e[106] = ct) : ct = e[106];
    const ht = S || !i.published && i.pending === void 0;
    e[107] !== Te || e[108] !== ht || e[109] !== i.teamName || e[110] !== i.visibilityChoices || e[111] !== g ? (Y = PPe("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-pkkfsy",
      children: [ct, DO(G4k, {
        choices: i.visibilityChoices,
        disabled: ht,
        onValueChange: Te,
        teamName: i.teamName,
        value: g
      })]
    }), e[107] = Te, e[108] = ht, e[109] = i.teamName, e[110] = i.visibilityChoices, e[111] = g, e[112] = Y) : Y = e[112], e[113] !== S || e[114] !== s ? (Q = s?.({
      busy: S
    }), e[113] = S, e[114] = s, e[115] = Q) : Q = e[115], X = fe.length === 0 ? null : DO("div", {
      "data-testid": "app-publish-disclosures",
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-11twubx",
      children: fe.map(n9k)
    }), e[116] !== N || e[117] !== T ? (ee = (N ?? T) === void 0 ? null : DO(Jt, {
      color: "red",
      role: "alert",
      size: "sm",
      children: N ?? T
    }), e[116] = N, e[117] = T, e[118] = ee) : ee = e[118], ie = "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa", e[119] !== U || e[120] !== n || e[121] !== Ee || e[122] !== Re || e[123] !== r || e[124] !== De || e[125] !== a ? (re = Re ? DO(Fn, {
      nativeButton: !1,
      onClick: () => {
        n.visit(), r();
      },
      render: DO("a", {
        href: a,
        rel: "noopener noreferrer",
        target: "_blank"
      }),
      role: "link",
      rootStyle: Tos.primary,
      size: "md",
      tone: "monochrome",
      variant: "primary",
      children: Chf(U)
    }) : DO(Fn, {
      disabled: De,
      onClick: Ee,
      rootStyle: Tos.primary,
      size: "md",
      tone: "monochrome",
      variant: "primary",
      children: Chf(U)
    }), e[119] = U, e[120] = n, e[121] = Ee, e[122] = Re, e[123] = r, e[124] = De, e[125] = a, e[126] = re) : re = e[126], se = Ce.length === 0 ? null : PPe(mn, {
      closeOnSelect: !0,
      children: [DO(mn.Trigger, {
        children: DO(co, {
          "aria-label": "More actions",
          disabled: S,
          icon: "ellipsis",
          size: "md",
          variant: "outline"
        })
      }), DO(mn.Content, {
        "aria-label": "App actions",
        placement: "bottom-end",
        width: "max-content",
        children: Ce.map(xe => {
          const lt = qsl[xe];
          switch (xe) {
            case "visit":
              return a === void 0 ? DO(mn.Item, {
                label: lt,
                onSelect: n.visit,
                children: lt
              }, xe) : DO(mn.LinkItem, {
                href: a,
                label: lt,
                onSelect: n.visit,
                rel: "noopener noreferrer",
                target: "_blank",
                children: lt
              }, xe);
            case "settings":
              return null;
            case "copy-link":
              return DO(mn.Item, {
                label: lt,
                onSelect: n.copyLink,
                children: lt
              }, xe);
            case "unpublish":
              return PPe(J4k, {
                children: [Ce.length > 1 ? DO(mn.Separator, {}) : null, DO(mn.Item, {
                  label: lt,
                  onSelect: () => void K(async () => {
                    if (await n.confirmUnpublish()) return n.unpublish();
                  }, !0),
                  children: DO(Jt, {
                    color: "red",
                    children: lt
                  })
                })]
              }, xe);
          }
        })
      })]
    }), e[11] = U, e[12] = n, e[13] = S, e[14] = c, e[15] = l, e[16] = r, e[17] = N, e[18] = T, e[19] = s, e[20] = h, e[21] = $.label, e[22] = $.tone, e[23] = o, e[24] = i, e[25] = g, e[26] = a, e[27] = H, e[28] = W, e[29] = z, e[30] = K, e[31] = G, e[32] = Y, e[33] = Q, e[34] = X, e[35] = ee, e[36] = te, e[37] = ie, e[38] = re, e[39] = se, e[40] = oe;
  } else H = e[27], W = e[28], z = e[29], K = e[30], G = e[31], Y = e[32], Q = e[33], X = e[34], ee = e[35], te = e[36], ie = e[37], re = e[38], se = e[39], oe = e[40];
  let le;
  e[127] !== ie || e[128] !== re || e[129] !== se ? (le = PPe("div", {
    className: ie,
    children: [re, se]
  }), e[127] = ie, e[128] = re, e[129] = se, e[130] = le) : le = e[130];
  let ce;
  e[131] !== H || e[132] !== G || e[133] !== Y || e[134] !== Q || e[135] !== X || e[136] !== ee || e[137] !== le || e[138] !== oe ? (ce = PPe(H, {
    rootStyle: oe,
    children: [G, Y, Q, X, ee, le]
  }), e[131] = H, e[132] = G, e[133] = Y, e[134] = Q, e[135] = X, e[136] = ee, e[137] = le, e[138] = oe, e[139] = ce) : ce = e[139];
  const ae = !i.published;
  let de;
  e[140] !== z || e[141] !== ae ? (de = B4k({
    host: z,
    publishesNow: ae
  }), e[140] = z, e[141] = ae, e[142] = de) : de = e[142];
  let ue;
  e[143] !== n || e[144] !== W || e[145] !== K || e[146] !== i.published ? (ue = () => {
    P(!1), i.published ? K(() => n.updateApp({
      autoPublish: !0
    }), !1) : W(!0);
  }, e[143] = n, e[144] = W, e[145] = K, e[146] = i.published, e[147] = ue) : ue = e[147];
  let pe;
  e[148] !== A || e[149] !== de || e[150] !== ue ? (pe = DO(K4k, {
    confirmation: de,
    onConfirm: ue,
    onOpenChange: P,
    open: A
  }), e[148] = A, e[149] = de, e[150] = ue, e[151] = pe) : pe = e[151];
  let me;
  return e[152] !== te || e[153] !== ce || e[154] !== pe ? (me = PPe(Q4k, {
    children: [te, ce, pe]
  }), e[152] = te, e[153] = ce, e[154] = pe, e[155] = me) : me = e[155], me;
}
function n9k(t) {
  return DO(Jt, {
    color: "secondary",
    size: "sm",
    children: t
  }, t);
}
function Ksl(t) {
  return {
    slug: t.pending?.slug ?? t.slug,
    visibility: t.visibilityChoices.includes(t.visibility) ? t.visibility : t.visibilityChoices[0] ?? "public"
  };
}
var Tos,
  i9k = L({
    "AppPublishDialog.js"() {
      "use strict";

      E(), Rt(), Sos(), q4k(), Y4k(), Cos(), Tos = {
        body: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1jlwbde",
          $$css: !0
        },
        primary: {
          kzQI83: "cursor-ui-1iyjqo2",
          $$css: !0
        }
      };
    }
  });
import { jsx as vG, jsxs as EAn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Eos } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as r9k } from "./react-runtime/react/esm-index-production.js";
function s9k(t) {
  const e = Eos(21),
    {
      view: n,
      thumbnail: i,
      actions: r,
      size: s
    } = t,
    o = s === void 0 ? "fill" : s;
  let a;
  e[0] !== i ? (a = i ?? vG("div", {
    "aria-hidden": !0,
    className: "cursor-ui-2lah0s cursor-ui-b3r6kr cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-13oubkp cursor-ui-pgsqhg cursor-ui-1043rbw cursor-ui-mkeg23 cursor-ui-1y0btm7 cursor-ui-16sux1g cursor-ui-i07v4r",
    children: vG($t, {
      color: "tertiary",
      name: "globe",
      size: "base"
    })
  }), e[0] = i, e[1] = a) : a = e[1];
  let l;
  e[2] !== n.title ? (l = vG(Jt, {
    rootStyle: IAn.title,
    size: "lg",
    title: n.title,
    truncate: !0,
    weight: "medium",
    children: n.title
  }), e[2] = n.title, e[3] = l) : l = e[3];
  let c;
  e[4] !== n ? (c = vG(l9k, {
    view: n
  }), e[4] = n, e[5] = c) : c = e[5];
  let u;
  e[6] !== l || e[7] !== c ? (u = EAn("div", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-137clkk cursor-ui-euugli",
    children: [l, c]
  }), e[6] = l, e[7] = c, e[8] = u) : u = e[8];
  let d;
  e[9] !== a || e[10] !== u ? (d = vG(gi.BannerContent, {
    children: EAn("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1oot3zn cursor-ui-euugli",
      children: [a, u]
    })
  }), e[9] = a, e[10] = u, e[11] = d) : d = e[11];
  let h;
  e[12] !== r ? (h = vG(gi.BannerActions, {
    children: r
  }), e[12] = r, e[13] = h) : h = e[13];
  let p;
  e[14] !== d || e[15] !== h ? (p = EAn(gi.Banner, {
    inlineActions: !0,
    children: [d, h]
  }), e[14] = d, e[15] = h, e[16] = p) : p = e[16];
  let f;
  return e[17] !== o || e[18] !== p || e[19] !== n.title ? (f = vG(gi.Root, {
    "aria-label": n.title,
    "data-component": "app-publish-open-app-card",
    role: "region",
    size: o,
    children: p
  }), e[17] = o, e[18] = p, e[19] = n.title, e[20] = f) : f = e[20], f;
}
function o9k(t) {
  const e = Eos(3),
    {
      src: n
    } = t,
    [i, r] = r9k(void 0);
  let s;
  return e[0] !== i || e[1] !== n ? (s = vG("div", {
    "aria-hidden": !0,
    "data-testid": "app-publish-card-thumbnail",
    className: "cursor-ui-2lah0s cursor-ui-b3r6kr cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-13oubkp cursor-ui-pgsqhg cursor-ui-1043rbw cursor-ui-mkeg23 cursor-ui-1y0btm7 cursor-ui-16sux1g cursor-ui-i07v4r",
    children: i === n ? vG($t, {
      color: "tertiary",
      name: "globe",
      size: "base"
    }) : vG("img", {
      alt: "",
      draggable: !1,
      onError: () => r(n),
      src: n,
      className: "cursor-ui-1lliihq cursor-ui-h8yej3 cursor-ui-5yr21d cursor-ui-l1xv1r cursor-ui-8ozjh4"
    })
  }), e[0] = i, e[1] = n, e[2] = s) : s = e[2], s;
}
function a9k(t) {
  const e = Eos(4),
    {
      href: n,
      onClick: i,
      disabled: r
    } = t,
    s = r === void 0 ? !1 : r;
  let o;
  return e[0] !== s || e[1] !== n || e[2] !== i ? (o = n === void 0 || s ? vG(Fn, {
    disabled: s,
    onClick: i,
    rootStyle: IAn.actionButton,
    size: "lg",
    tone: "monochrome",
    variant: "primary",
    children: "Open App"
  }) : vG(Fn, {
    nativeButton: !1,
    onClick: i,
    render: vG("a", {
      href: n,
      rel: "noopener noreferrer",
      target: "_blank"
    }),
    role: "link",
    rootStyle: IAn.actionButton,
    size: "lg",
    tone: "monochrome",
    variant: "primary",
    children: "Open App"
  }), e[0] = s, e[1] = n, e[2] = i, e[3] = o) : o = e[3], o;
}
function l9k(t) {
  const e = Eos(13),
    {
      view: n
    } = t;
  switch (n.status) {
    case "publishing":
      {
        let i;
        return e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = vG(Jt, {
          color: "secondary",
          rootStyle: IAn.status,
          size: "md",
          children: "Publishing\u2026"
        }), e[0] = i) : i = e[0], i;
      }
    case "failed":
      {
        let i;
        return e[1] === Symbol.for("react.memo_cache_sentinel") ? (i = vG(Jt, {
          color: "red",
          rootStyle: IAn.status,
          size: "md",
          children: "Publish failed"
        }), e[1] = i) : i = e[1], i;
      }
    case "unpublished":
      {
        let i;
        return e[2] === Symbol.for("react.memo_cache_sentinel") ? (i = EAn("div", {
          className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-euugli cursor-ui-uy8w9f",
          children: [vG($t, {
            color: "secondary",
            name: "lock",
            size: "sm"
          }), vG(Jt, {
            color: "secondary",
            size: "md",
            truncate: !0,
            children: "Unpublished"
          })]
        }), e[2] = i) : i = e[2], i;
      }
    case "live":
    case "changes":
      {
        const i = yos[n.visibility];
        let r;
        e[3] !== i ? (r = vG($t, {
          color: "secondary",
          name: i,
          size: "sm"
        }), e[3] = i, e[4] = r) : r = e[4];
        const s = Ihf[n.visibility];
        let o;
        e[5] !== s ? (o = vG(Jt, {
          color: "secondary",
          size: "md",
          truncate: !0,
          children: s
        }), e[5] = s, e[6] = o) : o = e[6];
        let a;
        e[7] !== n.status ? (a = n.status === "changes" ? EAn("span", {
          className: "cursor-ui-3nfvp2 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-1gk5ko7",
          children: [vG(wos, {
            tone: "changes"
          }), vG(Jt, {
            color: "orange",
            size: "md",
            children: "Changes"
          })]
        }) : null, e[7] = n.status, e[8] = a) : a = e[8];
        let l;
        return e[9] !== r || e[10] !== o || e[11] !== a ? (l = EAn("div", {
          "data-testid": "app-publish-card-status",
          className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-euugli cursor-ui-uy8w9f",
          children: [r, o, a]
        }), e[9] = r, e[10] = o, e[11] = a, e[12] = l) : l = e[12], l;
      }
  }
}
var IAn,
  c9k = L({
    "AppPublishOpenAppCard.js"() {
      "use strict";

      E(), Rt(), Sos(), Cos(), IAn = {
        title: {
          kLWn49: "cursor-ui-17fgdl5",
          $$css: !0
        },
        status: {
          k1xSpc: "cursor-ui-78zum5",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-11twubx",
          k7Eaqz: "cursor-ui-euugli",
          kLWn49: "cursor-ui-uy8w9f",
          $$css: !0
        },
        actionButton: {
          kaIpWk: "cursor-ui-1043rbw",
          kZCmMZ: "cursor-ui-22095l",
          kwRFfy: "cursor-ui-196pc8s",
          $$css: !0
        }
      };
    }
  }),
  Lhf,
  Ohf,
  Fhf,
  u9k = L({
    "app-secrets-request-model.js"() {
      "use strict";

      E(), Lhf = "Saved, but Cursor's agent was not told. It will see the values at its next publish.", Ohf = "Tell the agent", Fhf = "Telling\u2026";
    }
  });
import { jsx as XB, jsxs as Mat, Fragment as Bhf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Uhf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function d9k(t) {
  const e = t.split("/").filter(n => n !== "");
  return e[e.length - 1] ?? t;
}
function h9k(t) {
  const e = Uhf(61),
    {
      projectDir: n,
      appName: i,
      rows: r,
      values: s,
      isSaving: o,
      errorMessage: a,
      untold: l,
      unpublished: c,
      onValueChange: u,
      onSave: d,
      onNotNow: h,
      onCollapse: p
    } = t,
    f = c === void 0 ? !1 : c;
  let g;
  if (e[0] !== r || e[1] !== s) {
    let ee;
    e[3] !== s ? (ee = te => te.state === "requested" && (s[te.name] ?? "") !== "", e[3] = s, e[4] = ee) : ee = e[4], g = r.filter(ee), e[0] = r, e[1] = s, e[2] = g;
  } else g = e[2];
  const _ = g.length,
    b = !o && _ > 0;
  let y;
  e[5] !== b || e[6] !== d ? (y = ee => {
    ee.key !== "Enter" || ee.shiftKey || ee.altKey || ee.ctrlKey || ee.metaKey || ee.nativeEvent.isComposing || !b || (ee.preventDefault(), d());
  }, e[5] = b, e[6] = d, e[7] = y) : y = e[7];
  const S = y;
  let k;
  e[8] !== i || e[9] !== n ? (k = i !== void 0 && i !== "" ? `Add App Secrets for ${i}` : n === "." ? "Add App Secrets" : `Add App Secrets for app in ${d9k(n)}`, e[8] = i, e[9] = n, e[10] = k) : k = e[10];
  const w = k;
  let T;
  e[11] !== w ? (T = XB(gi.HeaderContent, {
    children: XB(gi.HeaderTitle, {
      tone: "muted",
      children: w
    })
  }), e[11] = w, e[12] = T) : T = e[12];
  let I;
  e[13] !== f ? (I = f ? XB(EB, {
    pill: !0,
    size: "sm",
    variant: "neutral",
    children: "Unpublished"
  }) : null, e[13] = f, e[14] = I) : I = e[14];
  let A;
  e[15] !== o || e[16] !== p ? (A = XB(gi.HeaderCloseButton, {
    "aria-label": "Collapse app secrets",
    disabled: o,
    onClick: p
  }), e[15] = o, e[16] = p, e[17] = A) : A = e[17];
  let P;
  e[18] !== I || e[19] !== A ? (P = Mat(gi.HeaderTrailing, {
    children: [I, A]
  }), e[18] = I, e[19] = A, e[20] = P) : P = e[20];
  let M;
  e[21] !== T || e[22] !== P ? (M = Mat(gi.Header, {
    children: [T, P]
  }), e[21] = T, e[22] = P, e[23] = M) : M = e[23];
  let N;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (N = XB(Jt, {
    className: "cursor-ui-1xlntvz",
    color: "secondary",
    size: "sm",
    children: "Name"
  }), e[24] = N) : N = e[24];
  let O;
  e[25] === Symbol.for("react.memo_cache_sentinel") ? (O = XB(Jt, {
    className: "cursor-ui-1xlntvz",
    color: "secondary",
    size: "sm",
    children: "Value"
  }), e[25] = O) : O = e[25];
  let U;
  if (e[26] !== S || e[27] !== o || e[28] !== u || e[29] !== r || e[30] !== s) {
    let ee;
    e[32] !== S || e[33] !== o || e[34] !== u || e[35] !== s ? (ee = te => XB(p9k, {
      isSaving: o,
      onInputKeyDown: S,
      onValueChange: ie => u(te.name, ie),
      row: te,
      value: s[te.name] ?? ""
    }, te.name), e[32] = S, e[33] = o, e[34] = u, e[35] = s, e[36] = ee) : ee = e[36], U = r.map(ee), e[26] = S, e[27] = o, e[28] = u, e[29] = r, e[30] = s, e[31] = U;
  } else U = e[31];
  let j;
  e[37] !== U ? (j = Mat("div", {
    className: "cursor-ui-rvj5dj cursor-ui-cjjqqt cursor-ui-7a106z cursor-ui-4r3nzd cursor-ui-xs79tx",
    children: [N, O, U]
  }), e[37] = U, e[38] = j) : j = e[38];
  let $;
  e[39] !== a ? ($ = a !== void 0 ? XB(Jt, {
    color: "red",
    size: "sm",
    children: a
  }) : null, e[39] = a, e[40] = $) : $ = e[40];
  let H;
  e[41] !== l ? (H = l !== void 0 ? Mat("div", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-ehausa cursor-ui-euugli",
    role: "status",
    children: [XB(Jt, {
      color: "secondary",
      size: "sm",
      children: Lhf
    }), XB(Fn, {
      disabled: l.isTelling,
      onClick: l.onTell,
      size: "sm",
      variant: "secondary",
      children: l.isTelling ? Fhf : Ohf
    })]
  }) : null, e[41] = l, e[42] = H) : H = e[42];
  let W;
  e[43] !== j || e[44] !== $ || e[45] !== H ? (W = XB(gi.Body, {
    children: Mat("div", {
      className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1oot3zn cursor-ui-13ly8rp cursor-ui-1xlntvz",
      children: [j, $, H]
    })
  }), e[43] = j, e[44] = $, e[45] = H, e[46] = W) : W = e[46];
  const z = !b,
    K = o ? "Saving..." : "Save";
  let G;
  e[47] !== d || e[48] !== z || e[49] !== K ? (G = XB(Fn, {
    disabled: z,
    onClick: d,
    size: "md",
    variant: "primary",
    children: K
  }), e[47] = d, e[48] = z, e[49] = K, e[50] = G) : G = e[50];
  let Y;
  e[51] !== o || e[52] !== h ? (Y = XB(Fn, {
    disabled: o,
    onClick: h,
    size: "md",
    variant: "secondary",
    children: "Not now"
  }), e[51] = o, e[52] = h, e[53] = Y) : Y = e[53];
  let Q;
  e[54] !== G || e[55] !== Y ? (Q = XB(gi.Footer, {
    showBorder: !0,
    primaryAction: G,
    secondaryAction: Y
  }), e[54] = G, e[55] = Y, e[56] = Q) : Q = e[56];
  let X;
  return e[57] !== W || e[58] !== Q || e[59] !== M ? (X = Mat(gi.Root, {
    enableKeyboardNavigation: !1,
    maxHeight: 520,
    size: "content",
    visible: !0,
    children: [M, W, Q]
  }), e[57] = W, e[58] = Q, e[59] = M, e[60] = X) : X = e[60], X;
}
function p9k(t) {
  const e = Uhf(24),
    {
      isSaving: n,
      onInputKeyDown: i,
      onValueChange: r,
      row: s,
      value: o
    } = t;
  let a;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (a = {
    className: "cursor-ui-mpsg8l cursor-ui-b3r6kr cursor-ui-lyipyv cursor-ui-uxw1ft"
  }, e[0] = a) : a = e[0];
  let l;
  e[1] !== s.name ? (l = XB(Jt, {
    className: a.className,
    color: "primary",
    size: "sm",
    children: s.name
  }), e[1] = s.name, e[2] = l) : l = e[2];
  const c = l;
  let u;
  e[3] !== c || e[4] !== s.reason ? (u = s.reason !== void 0 && s.reason !== "" ? XB(Cs, {
    content: s.reason,
    placement: "top",
    children: c
  }) : c, e[3] = c, e[4] = s.reason, e[5] = u) : u = e[5];
  let d;
  e[6] !== s.refused ? (d = s.refused ? XB(Cs, {
    content: "This secret was not saved.",
    placement: "top",
    children: XB("span", {
      "aria-label": "This secret was not saved.",
      role: "img",
      children: XB($t, {
        color: "red",
        name: "info",
        size: "sm"
      })
    })
  }) : null, e[6] = s.refused, e[7] = d) : d = e[7];
  let h;
  e[8] !== s.name || e[9] !== s.reason || e[10] !== s.state || e[11] !== u || e[12] !== d ? (h = Mat("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-e0p6wg cursor-ui-6s0dn4 cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz",
    "data-component": "app-secrets-request-row",
    "data-secret-name": s.name,
    "data-secret-reason": s.reason,
    "data-secret-state": s.state,
    children: [u, d]
  }), e[8] = s.name, e[9] = s.reason, e[10] = s.state, e[11] = u, e[12] = d, e[13] = h) : h = e[13];
  let p;
  e[14] !== n || e[15] !== i || e[16] !== r || e[17] !== s.name || e[18] !== s.state || e[19] !== o ? (p = XB("div", {
    className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-e0p6wg cursor-ui-6s0dn4 cursor-ui-kh2ocl cursor-ui-11twubx cursor-ui-13ly8rp cursor-ui-1xlntvz",
    children: s.state === "set" ? Mat(Bhf, {
      children: [XB($t, {
        color: "green",
        name: "check",
        size: "sm"
      }), XB(Jt, {
        color: "secondary",
        size: "sm",
        children: "Set"
      })]
    }) : XB(Fu.Root, {
      disabled: n,
      size: "md",
      variant: "unfilled",
      children: XB(Fu.Input, {
        "aria-label": `Value for ${s.name}`,
        autoComplete: "one-time-code",
        "data-1p-ignore": !0,
        "data-form-type": "other",
        "data-lpignore": "true",
        onChange: g => r(g.currentTarget.value),
        onKeyDown: i,
        placeholder: "Secret value",
        spellCheck: !1,
        type: "password",
        value: o
      })
    })
  }), e[14] = n, e[15] = i, e[16] = r, e[17] = s.name, e[18] = s.state, e[19] = o, e[20] = p) : p = e[20];
  let f;
  return e[21] !== h || e[22] !== p ? (f = Mat(Bhf, {
    children: [h, p]
  }), e[21] = h, e[22] = p, e[23] = f) : f = e[23], f;
}
var m9k = L({
  "AppSecretsRequestTray.js"() {
    "use strict";

    E(), Rt(), u9k();
  }
});
function f9k(t, {
  hosted: e
}) {
  switch (t) {
    case "requested":
      return e ? {
        tone: "neutral",
        label: "Requested, no value yet"
      } : {
        tone: "neutral",
        label: "Not set"
      };
    case "live":
      return {
        tone: "live",
        label: "Live"
      };
    case "deploying":
      return {
        tone: "neutral",
        label: "Saved, deploying\u2026"
      };
    case "unsaved":
      return {
        tone: "changes",
        label: "Value not saved"
      };
    case "saved":
      return e ? {
        tone: "changes",
        label: "Saved, not yet live"
      } : {
        tone: "changes",
        label: "Set"
      };
  }
}
function g9k(t) {
  if (t !== void 0) {
    if (t.kind === "refused" || t.kind === "read_failed") return t.message;
    if (t.kind === "refused_rows") return t.refusals.map(jhf).join(" ");
    switch (t.outcome) {
      case "publish_in_flight":
        return `Nothing applied yet: ${t.reason}`;
      case "failed":
        return `The apply did not start: ${t.reason}`;
    }
  }
}
function v9k(t) {
  return `The value of ${t} was not saved; enter it again.`;
}
function _9k(t, e, n) {
  if (t !== "deploying") return n !== void 0 ? jhf(n) : e.syncError !== "" ? e.syncError : e.valueUnsaved ? v9k(e.name) : void 0;
}
function jhf({
  name: t,
  kind: e,
  message: n
}) {
  switch (e) {
    case "not_owned":
      return `The host already has a variable named ${t} that this app does not own. Remove it there or use another name.`;
    case "not_sensitive":
      return `The host holds ${t} as a plain variable, not a secret. Remove it there or use another name.`;
    case "host_error":
    case "value_not_saved":
      return n;
  }
}
function b9k(t) {
  switch (t) {
    case "empty":
      return "Give the secret a name.";
    case "malformed":
      return "Use uppercase letters, digits and underscores, starting with a letter or underscore.";
  }
}
function y9k(t) {
  return {
    title: `Delete ${t}?`,
    description: `The app stops receiving ${t} on its next deployment.`,
    emphasis: t,
    confirmLabel: "Delete"
  };
}
var $hf = L({
  "app-secrets-settings-copy.js"() {
    "use strict";

    E();
  }
});
function S9k(t) {
  return Khf.has(t);
}
var Hhf,
  Whf,
  Ghf,
  qhf,
  zhf,
  Vhf,
  Khf,
  Yhf = L({
    "app-publish.js"() {
      "use strict";

      E(), Hhf = "Publish App", Whf = "Republish App", Ghf = "Publish App failed", qhf = "Republish App failed", zhf = /^[A-Z_][A-Z0-9_]*$/, Vhf = ["Publish app", "Publish app failed"], Khf = new Set([Hhf, Whf, Ghf, qhf, ...Vhf]);
    }
  });
function k9k(t, {
  deploying: e,
  hosted: n
}) {
  return t.state === "requested" ? "requested" : t.valueUnsaved ? "unsaved" : n && t.live ? "live" : n && e ? "deploying" : "saved";
}
function w9k(t) {
  return t.some(e => e.state === "set" && !e.synced && !e.valueUnsaved);
}