function bFe(r) {
  const e = h1i(72),
    {
      searchQuery: a,
      onSearchChange: s,
      onSearchSubmit: l,
      disabled: u,
      placeholder: p,
      expandable: m,
      style: b
    } = r,
    g = u === void 0 ? !1 : u,
    _ = p === void 0 ? "Search..." : p,
    k = m === void 0 ? !0 : m,
    [x, C] = y1i(!1),
    E = b1i(null),
    A = !k || x || a !== "";
  let $, I;
  e[0] !== x ? ($ = i(() => {
    x && E.current?.focus();
  }, "t4"), I = [x], e[0] = x, e[1] = $, e[2] = I) : ($ = e[1], I = e[2]), g1i($, I);
  let R;
  e[3] !== g ? (R = i(() => {
    g || C(!0);
  }, "t6"), e[3] = g, e[4] = R) : R = e[4];
  const M = R;
  let P;
  e[5] !== s ? (P = i(() => {
    s(""), C(!1);
  }, "t7"), e[5] = s, e[6] = P) : P = e[6];
  const j = P;
  let L;
  e[7] !== j || e[8] !== l ? (L = i(de => {
    if (de.key === "Enter") {
      l?.(), de.currentTarget.blur();
      return;
    }
    de.key === "Escape" && (j(), de.currentTarget.blur());
  }, "t8"), e[7] = j, e[8] = l, e[9] = L) : L = e[9];
  const z = L;
  let B;
  e[10] !== k || e[11] !== a ? (B = i(() => {
    !k || a !== "" || C(!1);
  }, "t9"), e[10] = k, e[11] = a, e[12] = B) : B = e[12];
  const F = B;
  if (!k) {
    let de;
    e[13] === Symbol.for("react.memo_cache_sentinel") ? (de = Ne({
      rootClass: "ui-automations-compact-search-outlined",
      stylexStyles: [p$i.base]
    }), e[13] = de) : de = e[13];
    const pe = de;
    let ye;
    e[14] !== pe.style || e[15] !== b ? (ye = {
      ...pe.style,
      ...b
    }, e[14] = pe.style, e[15] = b, e[16] = ye) : ye = e[16];
    let ue;
    e[17] !== s ? (ue = i(Se => s(Se.target.value), "t12"), e[17] = s, e[18] = ue) : ue = e[18];
    let ge;
    e[19] !== g || e[20] !== z || e[21] !== _ || e[22] !== a || e[23] !== ue ? (ge = Gz(Xy.Input, {
      ref: E,
      "aria-label": _,
      autoComplete: "off",
      disabled: g,
      onChange: ue,
      onKeyDown: z,
      placeholder: _,
      type: "text",
      value: a
    }), e[19] = g, e[20] = z, e[21] = _, e[22] = a, e[23] = ue, e[24] = ge) : ge = e[24];
    let we;
    e[25] !== j || e[26] !== a ? (we = a.trim() !== "" ? Gz(Xy.IconButton, {
      "aria-label": "Clear search",
      icon: "x",
      onMouseDown: Se => {
        Se.preventDefault(), j();
      }
    }) : null, e[25] = j, e[26] = a, e[27] = we) : we = e[27];
    let Ce;
    e[28] !== g || e[29] !== ge || e[30] !== we ? (Ce = jKn(Xy, {
      disabled: g,
      size: "lg",
      children: [ge, we]
    }), e[28] = g, e[29] = ge, e[30] = we, e[31] = Ce) : Ce = e[31];
    let Ae;
    return e[32] !== pe.className || e[33] !== ye || e[34] !== Ce ? (Ae = Gz("div", {
      className: pe.className,
      style: ye,
      children: Ce
    }), e[32] = pe.className, e[33] = ye, e[34] = Ce, e[35] = Ae) : Ae = e[35], Ae;
  }
  const q = g ? "automations-compact-search--disabled" : null;
  let H;
  e[36] !== q ? (H = ["automations-compact-search", q].filter(Boolean), e[36] = q, e[37] = H) : H = e[37];
  const Z = H.join(" ");
  let V;
  e[38] !== g || e[39] !== Z ? (V = Ne({
    rootClass: "ui-automations-compact-search",
    stylexStyles: [Ozr(), g && zzr()],
    className: Z
  }), e[38] = g, e[39] = Z, e[40] = V) : V = e[40];
  const K = V.className;
  if (!A) {
    let de;
    return e[41] !== g || e[42] !== M || e[43] !== b ? (de = Gz($b, {
      "aria-label": "Search",
      disabled: g,
      icon: "search",
      onClick: M,
      size: "md",
      iconSize: "base",
      style: b
    }), e[41] = g, e[42] = M, e[43] = b, e[44] = de) : de = e[44], de;
  }
  let X;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (X = Ne({
    rootClass: "ui-automations-compact-search__icon",
    stylexStyles: qzr(),
    className: "automations-compact-search__icon"
  }), e[45] = X) : X = e[45];
  let J;
  e[46] !== X.className ? (J = Gz(Mn, {
    className: X.className,
    color: "secondary",
    name: "search",
    size: 14
  }), e[46] = X.className, e[47] = J) : J = e[47];
  let te;
  e[48] === Symbol.for("react.memo_cache_sentinel") ? (te = Ne({
    rootClass: "ui-automations-compact-search__input",
    stylexStyles: Uzr(),
    className: "automations-compact-search__input"
  }), e[48] = te) : te = e[48];
  let ne;
  e[49] !== s ? (ne = i(de => s(de.target.value), "t16"), e[49] = s, e[50] = ne) : ne = e[50];
  let ie;
  e[51] !== g || e[52] !== F || e[53] !== z || e[54] !== _ || e[55] !== a || e[56] !== te.className || e[57] !== ne ? (ie = Gz("input", {
    ref: E,
    "aria-label": _,
    autoComplete: "off",
    className: te.className,
    disabled: g,
    onBlur: F,
    onChange: ne,
    onKeyDown: z,
    placeholder: _,
    type: "text",
    value: a
  }), e[51] = g, e[52] = F, e[53] = z, e[54] = _, e[55] = a, e[56] = te.className, e[57] = ne, e[58] = ie) : ie = e[58];
  let W;
  e[59] === Symbol.for("react.memo_cache_sentinel") ? (W = Ne({
    rootClass: "ui-automations-compact-search__clear",
    stylexStyles: Bzr(),
    className: "automations-compact-search__clear"
  }), e[59] = W) : W = e[59];
  let oe;
  e[60] !== j ? (oe = i(de => {
    de.preventDefault(), j();
  }, "t19"), e[60] = j, e[61] = oe) : oe = e[61];
  const le = a.trim() !== "" ? iXt.visible : iXt.hidden;
  let Q;
  e[62] !== W.className || e[63] !== oe || e[64] !== le ? (Q = Gz($b, {
    "aria-label": "Clear search",
    className: W.className,
    icon: "x",
    onMouseDown: oe,
    size: "sm",
    rootStyle: le
  }), e[62] = W.className, e[63] = oe, e[64] = le, e[65] = Q) : Q = e[65];
  let ce;
  return e[66] !== b || e[67] !== J || e[68] !== ie || e[69] !== Q || e[70] !== K ? (ce = jKn("div", {
    className: K,
    style: b,
    children: [J, ie, Q]
  }), e[66] = b, e[67] = J, e[68] = ie, e[69] = Q, e[70] = K, e[71] = ce) : ce = e[71], ce;
}
i(bFe, "AutomationsCompactSearchInput");
var Gzr = {
  base: {
    "--bg-elevated": "ui-43uua0",
    "--border-secondary": "ui-l2ecb6",
    "--border-tertiary": "ui-tsey96",
    "--border-quaternary": "ui-1bizyrg",
    koQZXg: "ui-8x9d4c",
    km5ZXQ: "ui-ack27t",
    kB7OPa: "ui-9f619",
    kzqmXN: "ui-h8yej3",
    ks0D6T: "ui-14jpq49",
    kE3dHu: "ui-1hi4g37",
    kpe85a: "ui-l8an7g",
    kgwC0W: "ui-1kyyjj0",
    kxw8Nd: "ui-98fzwu",
    $$css: !0
  }
};
function aXt() {
  return Gzr.base;
}
i(aXt, "automationsContentContainerStyleForProps");
var m$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kwnvtZ: "ui-1a02dak",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-5cdhqx",
      $$css: !0
    }
  },
  Wzr = {
    base: {
      kLKAdn: "ui-f6mfmo",
      kGO01o: "ui-1q8uoa4",
      kczPvX: "ui-1g325gp",
      kNoo6H: "ui-1hr4iz1",
      $$css: !0
    },
    compactTop: {
      kLKAdn: "ui-1avjwpx",
      $$css: !0
    }
  },
  f$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1m87ff3",
      $$css: !0
    }
  },
  h$i = {
    base: {
      kOIVth: "ui-v9sppr",
      $$css: !0
    }
  },
  g$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-1qjc9v5",
      kOIVth: "ui-1m87ff3",
      kSGwAc: "ui-kh2ocl",
      $$css: !0
    }
  },
  b$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-1qjc9v5",
      kOIVth: "ui-v9sppr",
      kSGwAc: "ui-kh2ocl",
      $$css: !0
    }
  },
  y$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-1qughib",
      kOIVth: "ui-1oot3zn",
      kE3dHu: "ui-yab65l",
      kpe85a: "ui-1yxiud8",
      $$css: !0
    }
  },
  w$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  _$i = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1oot3zn",
      $$css: !0
    }
  };
function Hzr({
  header: r,
  title: e = "Automations",
  description: a,
  overview: s,
  prompt: l,
  tabs: u,
  search: p,
  searchControl: m,
  searchLeading: b,
  toolbarActions: g,
  belowToolbar: _,
  templateGallery: k,
  agents: x,
  isLoading: C,
  isSearching: E,
  onSelectAgent: A,
  onDeleteAgent: $,
  getAgentHref: I,
  createAgentHref: R,
  onCreateAgent: M,
  onDuplicateAgent: P,
  defaultAutomationScope: j,
  getAgentWorkflowJson: L,
  getModelDisplayName: z,
  labels: B,
  pageSize: F,
  platform: q,
  renderRowActions: H,
  themeTypeMapping: Z,
  renderAfterOverview: V = i(X => X, "renderAfterOverview"),
  topPadding: K = "default"
}) {
  const X = r ?? wS(sVt, {
      description: a,
      title: e
    }),
    J = m !== void 0 ? m : p !== void 0 ? wS(Vzr, {
      ...p
    }) : null,
    te = JSON.stringify([u.value, p?.value ?? null]),
    ne = HX(v1i, {
      children: [l, HX("div", {
        className: Ne({
          rootClass: "ui-automations-page-shell__toolbar-section",
          stylexStyles: _$i.base,
          className: "automations-page-shell__toolbar-section"
        }).className,
        children: [HX("div", {
          className: Ne({
            rootClass: "ui-automations-page-shell__toolbar",
            stylexStyles: y$i.base,
            className: "automations-page-shell__toolbar"
          }).className,
          children: [wS("div", {
            className: Ne({
              rootClass: "ui-automations-filter-tabs",
              stylexStyles: m$i.base,
              className: "automations-filter-tabs"
            }).className,
            children: wS(n6.Root, {
              value: u.value,
              onValueChange: u.onChange,
              size: "lg",
              children: wS(n6.List, {
                "aria-label": "Automation filters",
                wrap: !0,
                children: u.options.map(ie => wS(n6.Item, {
                  secondaryLabel: ie.secondaryLabel,
                  value: ie.value,
                  children: ie.label
                }, ie.value))
              })
            })
          }), (b != null || J !== null || g != null) && HX("div", {
            className: Ne({
              rootClass: "ui-automations-page-shell__toolbar-actions",
              stylexStyles: w$i.base,
              className: "automations-page-shell__toolbar-actions"
            }).className,
            children: [b, J, g]
          })]
        }), _, wS(rXt, {
          agents: x,
          createAgentHref: R,
          getAgentHref: I,
          isLoading: C,
          isSearching: E,
          onCreateAgent: M,
          onDeleteAgent: $,
          onDuplicateAgent: P,
          defaultAutomationScope: j,
          getAgentWorkflowJson: L,
          getModelDisplayName: z,
          onSelectAgent: A,
          labels: B,
          pageSize: F,
          paginationResetKey: te,
          platform: q,
          renderRowActions: H,
          themeTypeMapping: Z
        })]
      }), k]
    });
  return wS("div", {
    className: Ne({
      rootClass: "ui-automations-content-container",
      stylexStyles: [Gzr.base, Wzr.base, K === "compact" && Wzr.compactTop],
      className: "automations-content-container automations-content-container--padded"
    }).className,
    children: wS("div", {
      className: Ne({
        rootClass: "ui-automations-page-shell__chunks",
        stylexStyles: b$i.base,
        className: "automations-page-shell__chunks"
      }).className,
      children: HX("div", {
        className: Ne({
          rootClass: "ui-automations-page-shell__chunk",
          stylexStyles: g$i.base,
          className: "automations-page-shell__chunk"
        }).className,
        children: [X, HX("div", {
          className: Ne({
            rootClass: "ui-automations-page-shell__body",
            stylexStyles: [f$i.base, h$i.base],
            className: "automations-page-shell__body automations-page-shell__body--list"
          }).className,
          children: [s, V(ne)]
        })]
      })
    })
  });
}
i(Hzr, "AutomationsListPageShell");
function Vzr(r) {
  const e = phi(7),
    {
      value: a,
      onChange: s,
      onSubmit: l,
      placeholder: u,
      disabled: p,
      expandable: m
    } = r,
    b = u === void 0 ? "Search..." : u;
  let g;
  return e[0] !== p || e[1] !== m || e[2] !== s || e[3] !== l || e[4] !== b || e[5] !== a ? (g = wS(bFe, {
    disabled: p,
    expandable: m,
    onSearchChange: s,
    onSearchSubmit: l,
    placeholder: b,
    searchQuery: a
  }), e[0] = p, e[1] = m, e[2] = s, e[3] = l, e[4] = b, e[5] = a, e[6] = g) : g = e[6], g;
}
i(Vzr, "AutomationsSearchControl"), Kar(), Nar(), Mar(), Par(), Aa(), Li();
var v$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1jlwbde",
    $$css: !0
  }
};
function Zzr() {
  return v$i.base;
}
i(Zzr, "automationsMakeDeployStyleForProps");
var k$i = {
  base: {
    kmuXW: "ui-2lah0s",
    $$css: !0
  }
};
function Kzr() {
  return k$i.base;
}
i(Kzr, "automationsMakeDeployCopyButtonStyleForProps");
var x$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-1oot3zn",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1aeic0j",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-141kqco",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-17fyfba",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1arpupx",
    kaIpWk: "ui-1m7fhj7",
    kLKAdn: "ui-1t8xvyj",
    kpe85a: "ui-10cfkro",
    kGO01o: "ui-usxwy5",
    kE3dHu: "ui-193t4r6",
    $$css: !0
  }
};
function Xzr() {
  return x$i.base;
}
i(Xzr, "automationsMakeDeployCopyRowStyleForProps");
var C$i = {
  base: {
    k7Eaqz: "ui-euugli",
    kMwMTN: "ui-19aaqeu",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function Yzr() {
  return C$i.base;
}
i(Yzr, "automationsMakeDeployCopyTextStyleForProps");
var S$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-ehausa",
    kmkexE: "ui-1y4qxsw",
    $$css: !0
  }
};
function Jzr() {
  return S$i.base;
}
i(Jzr, "automationsMakeDeployDeployKeyStyleForProps");
var E$i = {
  base: {
    kSiTet: "ui-byyjgo",
    $$css: !0
  }
};
function Qzr() {
  return E$i.base;
}
i(Qzr, "automationsMakeDeployDeployKeyDisabledStyleForProps");
var A$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-ehausa",
    $$css: !0
  }
};
function eBr() {
  return A$i.base;
}
i(eBr, "automationsMakeDeployGroupStyleForProps");
var T$i = {
  base: {
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function tBr() {
  return T$i.base;
}
i(tBr, "automationsMakeDeployHintStyleForProps");
var $$i = {
  base: {
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-1yl5bsf",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function oXt() {
  return $$i.base;
}
i(oXt, "automationsMakeDeployLabelStyleForProps");
var I$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kzqmXN: "ui-h8yej3",
    kGNEyG: "ui-6s0dn4",
    kjj79g: "ui-1qughib",
    kOIVth: "ui-1oot3zn",
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1v8p93f",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-he5wa1",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-16stqrj",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1g4hjc",
    kaIpWk: "ui-1043rbw",
    kLKAdn: "ui-oyc9vk",
    kpe85a: "ui-1jkygx",
    kGO01o: "ui-2lprc",
    kE3dHu: "ui-1o7kk3e",
    k9WMMc: "ui-dpxx8g",
    kmkexE: "ui-1lbjqsx",
    $$css: !0
  }
};
function nBr() {
  return I$i.base;
}
i(nBr, "automationsMakeDeployModeButtonStyleForProps");
var N$i = {
  base: {
    kVAM5u: "ui-qz0629",
    kWkggS: "ui-f1vpex",
    kGVxlE: "ui-e8b6fs",
    $$css: !0
  }
};
function rBr() {
  return N$i.base;
}
i(rBr, "automationsMakeDeployModeButtonSelectedStyleForProps");
var R$i = {
  base: {
    kGzVvX: "ui-113ai5h",
    $$css: !0
  }
};
function iBr() {
  return R$i.base;
}
i(iBr, "automationsMakeDeployModeButtonUnselectedStyleForProps");
var M$i = {
  base: {
    kmuXW: "ui-2lah0s",
    kMwMTN: "ui-19aaqeu",
    $$css: !0
  }
};
function aBr() {
  return M$i.base;
}
i(aBr, "automationsMakeDeployModeCheckStyleForProps");
var P$i = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kGNEyG: "ui-1cy8zhl",
    kOIVth: "ui-137clkk",
    $$css: !0
  }
};
function oBr() {
  return P$i.base;
}
i(oBr, "automationsMakeDeployModeContentStyleForProps");
var j$i = {
  base: {
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-1j6dyjg",
    kLWn49: "ui-1xxsxie",
    $$css: !0
  }
};
function sBr() {
  return j$i.base;
}
i(sBr, "automationsMakeDeployModeDescriptionStyleForProps");
var L$i = {
  base: {
    kEafiO: "ui-178xt8z",
    kPef9Z: "ui-13fuv20",
    kLZC3w: "ui-1aeic0j",
    kWqL5O: "ui-s1s249",
    kSWEuD: "ui-32b0ac",
    k26BEO: "ui-141kqco",
    kt9PQ7: "ui-so031l",
    kfdmCh: "ui-1q0q8m5",
    kL6WhQ: "ui-17fyfba",
    kZ1KPB: "ui-e0pwq",
    k4WBpm: "ui-19ypqd9",
    kaZRDh: "ui-1arpupx",
    kaIpWk: "ui-1m7fhj7",
    kWkggS: "ui-vvnlm2",
    kLKAdn: "ui-f6zju3",
    kpe85a: "ui-g31tg3",
    kGO01o: "ui-cnij5n",
    kE3dHu: "ui-43mhey",
    $$css: !0
  }
};
function cBr() {
  return L$i.base;
}
i(cBr, "automationsMakeDeployModeListStyleForProps");
var D$i = {
  base: {
    kMwMTN: "ui-1wd3ewq",
    kGuDYH: "ui-fifm61",
    k63SB2: "ui-1yl5bsf",
    kLWn49: "ui-1d3mw78",
    $$css: !0
  }
};
function lBr() {
  return D$i.base;
}
i(lBr, "automationsMakeDeployModeNameStyleForProps");
var F$i = {
  base: {
    koQZXg: "ui-7cu23a",
    kMwMTN: "ui-4b2ntj",
    k63SB2: "ui-20ajya",
    $$css: !0
  }
};
function uBr() {
  return F$i.base;
}
i(uBr, "automationsMakeDeployOptionalStyleForProps");
function dBr(r) {
  switch (r) {
    case "ui":
    case "unspecified":
      return "dashboard_only";
    case "any":
      return "code_and_dashboard";
    case "deploy":
      return "code_only";
    default:
      return "dashboard_only";
  }
}
i(dBr, "getSelectedMode");
function pBr(r) {
  switch (r) {
    case "dashboard_only":
      return "ui";
    case "code_and_dashboard":
      return "any";
    case "code_only":
      return "deploy";
    default:
      return r;
  }
}
i(pBr, "getManagedByForMode");
function mBr(r) {
  switch (r) {
    case "dashboard_only":
      return "The dashboard is the source of truth. Code deploys are ignored.";
    case "code_and_dashboard":
      return "Both sources can update this automation. Last write wins.";
    case "code_only":
      return "Code is the source of truth. Dashboard editing is locked.";
    default:
      return r;
  }
}
i(mBr, "getModeDescription");
function sXt(r) {
  const e = k1i(76),
    {
      isOpen: a,
      managedBy: s,
      deployKey: l,
      isSubmitting: u,
      onCancel: p,
      onCopySpec: m,
      onSave: b
    } = r,
    g = u === void 0 ? !1 : u;
  let _;
  e[0] !== l ? (_ = l?.trim() ?? "", e[0] = l, e[1] = _) : _ = e[1];
  const k = _,
    x = k !== "";
  let C;
  e[2] !== s ? (C = dBr(s), e[2] = s, e[3] = C) : C = e[3];
  const E = C,
    [A, $] = LKn(E),
    [I, R] = LKn(k);
  let M;
  e[4] !== I || e[5] !== k || e[6] !== x ? (M = x ? k : I.trim(), e[4] = I, e[5] = k, e[6] = x, e[7] = M) : M = e[7];
  const P = M;
  let j;
  e[8] !== A ? (j = pBr(A), e[8] = A, e[9] = j) : j = e[9];
  const L = j,
    z = L !== s,
    B = !x && P !== "",
    F = !g && P !== "",
    q = A !== "dashboard_only",
    H = !g && (z || B) && (!q || P !== "");
  let Z;
  e[10] !== g || e[11] !== p ? (Z = i(re => {
    !re && !g && p();
  }, "t6"), e[10] = g, e[11] = p, e[12] = Z) : Z = e[12];
  let V;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (V = uw(u3, {
    title: "Manage with code [DEV]",
    description: "Control how this automation is configured and updated"
  }), e[13] = V) : V = e[13];
  let K;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (K = Ne({
    rootClass: "ui-automations-make-deploy",
    stylexStyles: Zzr(),
    className: "automations-make-deploy"
  }), e[14] = K) : K = e[14];
  const X = K.className;
  let J;
  e[15] === Symbol.for("react.memo_cache_sentinel") ? (J = Ne({
    rootClass: "ui-automations-make-deploy__group",
    stylexStyles: eBr(),
    className: "automations-make-deploy__group"
  }), e[15] = J) : J = e[15];
  const te = J.className;
  let ne, ie;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (ne = uw("div", {
    className: Ne({
      rootClass: "ui-automations-make-deploy__label",
      stylexStyles: oXt(),
      className: "automations-make-deploy__label"
    }).className,
    children: "Mode"
  }), ie = Ne({
    rootClass: "ui-automations-make-deploy__mode-list",
    stylexStyles: cBr(),
    className: "automations-make-deploy__mode-list"
  }), e[16] = ne, e[17] = ie) : (ne = e[16], ie = e[17]);
  let W;
  e[18] !== g || e[19] !== A ? (W = CT("div", {
    className: te,
    children: [ne, uw("div", {
      className: ie.className,
      children: ["dashboard_only", "code_and_dashboard", "code_only"].map(re => {
        const Je = {
            dashboard_only: "Dashboard only",
            code_and_dashboard: "Code + dashboard",
            code_only: "Code only"
          },
          rt = A === re;
        return CT("button", {
          type: "button",
          className: Ne({
            rootClass: "ui-automations-make-deploy__mode-button",
            stylexStyles: [nBr(), rt ? rBr() : iBr()],
            className: `automations-make-deploy__mode-button ${rt ? "automations-make-deploy__mode-button--selected" : "automations-make-deploy__mode-button--unselected"}`
          }).className,
          onClick: () => $(re),
          "aria-pressed": rt,
          disabled: g,
          children: [CT("span", {
            className: Ne({
              rootClass: "ui-automations-make-deploy__mode-content",
              stylexStyles: oBr(),
              className: "automations-make-deploy__mode-content"
            }).className,
            children: [uw("span", {
              className: Ne({
                rootClass: "ui-automations-make-deploy__mode-name",
                stylexStyles: lBr(),
                className: "automations-make-deploy__mode-name"
              }).className,
              children: Je[re]
            }), uw("span", {
              className: Ne({
                rootClass: "ui-automations-make-deploy__mode-description",
                stylexStyles: sBr(),
                className: "automations-make-deploy__mode-description"
              }).className,
              children: mBr(re)
            })]
          }), rt && uw("span", {
            className: Ne({
              rootClass: "ui-automations-make-deploy__mode-check",
              stylexStyles: aBr(),
              className: "automations-make-deploy__mode-check"
            }).className,
            children: uw(Mn, {
              name: "check",
              size: "sm"
            })
          })]
        }, re);
      })
    })]
  }), e[18] = g, e[19] = A, e[20] = W) : W = e[20];
  let oe;
  e[21] !== x || e[22] !== q ? (oe = Ne({
    rootClass: "ui-automations-make-deploy__deploy-key",
    stylexStyles: [Jzr(), !q && !x && Qzr()],
    className: `automations-make-deploy__deploy-key ${!q && !x ? "automations-make-deploy__deploy-key--disabled" : ""}`
  }), e[21] = x, e[22] = q, e[23] = oe) : oe = e[23];
  const le = oe.className;
  let Q;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (Q = Ne({
    rootClass: "ui-automations-make-deploy__label",
    stylexStyles: oXt(),
    className: "automations-make-deploy__label"
  }), e[24] = Q) : Q = e[24];
  let ce;
  e[25] !== x || e[26] !== q ? (ce = !q && !x && uw("span", {
    className: Ne({
      rootClass: "ui-automations-make-deploy__optional",
      stylexStyles: uBr(),
      className: "automations-make-deploy__optional"
    }).className,
    children: "(optional)"
  }), e[25] = x, e[26] = q, e[27] = ce) : ce = e[27];
  let de;
  e[28] !== ce ? (de = CT("div", {
    className: Q.className,
    children: ["Deploy key", ce]
  }), e[28] = ce, e[29] = de) : de = e[29];
  const pe = x ? k : I;
  let ye;
  e[30] === Symbol.for("react.memo_cache_sentinel") ? (ye = i(re => R(re.target.value), "t21"), e[30] = ye) : ye = e[30];
  let ue;
  e[31] !== x || e[32] !== g || e[33] !== pe ? (ue = uw(B$, {
    value: pe,
    onChange: ye,
    placeholder: "security-review",
    readOnly: x,
    disabled: g
  }), e[31] = x, e[32] = g, e[33] = pe, e[34] = ue) : ue = e[34];
  let ge;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (ge = Ne({
    rootClass: "ui-automations-make-deploy__hint",
    stylexStyles: tBr(),
    className: "automations-make-deploy__hint"
  }), e[35] = ge) : ge = e[35];
  const we = x ? "This key is locked and can\u2019t be changed." : "Identifies this automation in config files. Can\u2019t be changed after saving.";
  let Ce;
  e[36] !== we ? (Ce = uw("div", {
    className: ge.className,
    children: we
  }), e[36] = we, e[37] = Ce) : Ce = e[37];
  let Ae;
  e[38] !== oe.className || e[39] !== de || e[40] !== ue || e[41] !== Ce ? (Ae = CT("div", {
    className: le,
    children: [de, ue, Ce]
  }), e[38] = oe.className, e[39] = de, e[40] = ue, e[41] = Ce, e[42] = Ae) : Ae = e[42];
  let Se;
  e[43] === Symbol.for("react.memo_cache_sentinel") ? (Se = Ne({
    rootClass: "ui-automations-make-deploy__copy-row",
    stylexStyles: Xzr(),
    className: "automations-make-deploy__copy-row"
  }), e[43] = Se) : Se = e[43];
  const je = Se.className;
  let He;
  e[44] === Symbol.for("react.memo_cache_sentinel") ? (He = uw("div", {
    className: Ne({
      rootClass: "ui-automations-make-deploy__copy-text",
      stylexStyles: Yzr(),
      className: "automations-make-deploy__copy-text"
    }).className,
    children: "Copy this automation as a YAML config file"
  }), e[44] = He) : He = e[44];
  let Ue;
  e[45] === Symbol.for("react.memo_cache_sentinel") ? (Ue = Ne({
    rootClass: "ui-automations-make-deploy__copy-button",
    stylexStyles: Kzr(),
    className: "automations-make-deploy__copy-button"
  }), e[45] = Ue) : Ue = e[45];
  let et;
  e[46] !== P || e[47] !== m || e[48] !== L ? (et = i(() => m(L, P), "t31"), e[46] = P, e[47] = m, e[48] = L, e[49] = et) : et = e[49];
  const ut = !F;
  let nt;
  e[50] !== et || e[51] !== ut ? (nt = CT("div", {
    className: je,
    children: [He, uw($a, {
      variant: "outline",
      size: "sm",
      className: Ue.className,
      onClick: et,
      disabled: ut,
      children: "Copy config"
    })]
  }), e[50] = et, e[51] = ut, e[52] = nt) : nt = e[52];
  let Ve;
  e[53] !== W || e[54] !== Ae || e[55] !== nt ? (Ve = uw(l3, {
    children: CT("div", {
      className: X,
      children: [W, Ae, nt]
    })
  }), e[53] = W, e[54] = Ae, e[55] = nt, e[56] = Ve) : Ve = e[56];
  let Ie;
  e[57] !== g || e[58] !== p ? (Ie = uw($a, {
    variant: "outline",
    size: "sm",
    onClick: p,
    disabled: g,
    children: "Cancel"
  }), e[57] = g, e[58] = p, e[59] = Ie) : Ie = e[59];
  let De;
  e[60] !== P || e[61] !== b || e[62] !== L ? (De = i(() => void b(L, P), "t36"), e[60] = P, e[61] = b, e[62] = L, e[63] = De) : De = e[63];
  const Ze = !H,
    Ge = g ? "Saving..." : "Save";
  let at;
  e[64] !== De || e[65] !== Ze || e[66] !== Ge ? (at = uw($a, {
    variant: "secondary",
    size: "sm",
    onClick: De,
    disabled: Ze,
    children: Ge
  }), e[64] = De, e[65] = Ze, e[66] = Ge, e[67] = at) : at = e[67];
  let Me;
  e[68] !== Ie || e[69] !== at ? (Me = CT(q4, {
    children: [Ie, at]
  }), e[68] = Ie, e[69] = at, e[70] = Me) : Me = e[70];
  let We;
  return e[71] !== a || e[72] !== Ve || e[73] !== Me || e[74] !== Z ? (We = CT(rd, {
    open: a,
    onOpenChange: Z,
    size: "lg",
    children: [V, Ve, Me]
  }), e[71] = a, e[72] = Ve, e[73] = Me, e[74] = Z, e[75] = We) : We = e[75], We;
}
i(sXt, "MakeDeployManagedModal"), zo(), T$t(), Li(), td(), Aa();