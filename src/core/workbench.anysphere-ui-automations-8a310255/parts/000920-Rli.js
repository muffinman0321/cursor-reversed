function Rli(r) {
  const e = aTt(24),
    {
      actions: a
    } = r;
  if (a.length === 0) {
    let A;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (A = Ne({
      rootClass: "ui-automations-run-cell-empty",
      stylexStyles: OBe(),
      className: "automations-run-cell-empty"
    }), e[0] = A) : A = e[0];
    let $;
    return e[1] !== A.className ? ($ = JM("span", {
      className: A.className,
      children: "\u2014"
    }), e[1] = A.className, e[2] = $) : $ = e[2], $;
  }
  const s = a[0];
  let l;
  e[3] !== a ? (l = a.slice(1), e[3] = a, e[4] = l) : l = e[4];
  const u = l;
  let p;
  e[5] !== a ? (p = i(() => JM(Ili, {
    actions: a
  }), "t2"), e[5] = a, e[6] = p) : p = e[6];
  let m;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
    rootClass: "ui-automations-run-tools-cell",
    stylexStyles: jzi.base,
    className: "automations-run-tools-cell"
  }), e[7] = m) : m = e[7];
  const b = m.className;
  let g;
  e[8] !== s.status ? (g = JM(R0e, {
    status: s.status,
    variant: "plain"
  }), e[8] = s.status, e[9] = g) : g = e[9];
  let _;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (_ = Ne({
    rootClass: "ui-automations-run-tools-cell__label",
    stylexStyles: Lzi.base,
    className: "automations-run-tools-cell__label"
  }), e[10] = _) : _ = e[10];
  let k;
  e[11] !== s.label || e[12] !== _.className ? (k = JM("span", {
    className: _.className,
    children: s.label
  }), e[11] = s.label, e[12] = _.className, e[13] = k) : k = e[13];
  let x;
  e[14] !== u.length ? (x = u.length > 0 && yme("span", {
    className: Ne({
      rootClass: "ui-automations-run-tools-cell__overflow",
      stylexStyles: Dzi.base,
      className: "automations-run-tools-cell__overflow"
    }).className,
    children: ["+", u.length]
  }), e[14] = u.length, e[15] = x) : x = e[15];
  let C;
  e[16] !== m.className || e[17] !== g || e[18] !== k || e[19] !== x ? (C = yme("span", {
    className: b,
    children: [g, k, x]
  }), e[16] = m.className, e[17] = g, e[18] = k, e[19] = x, e[20] = C) : C = e[20];
  let E;
  return e[21] !== p || e[22] !== C ? (E = JM(hm, {
    content: p,
    placement: "top",
    openDelay: 100,
    children: C
  }), e[21] = p, e[22] = C, e[23] = E) : E = e[23], E;
}
i(Rli, "ToolsCell");
function Qan(r) {
  const e = aTt(7),
    {
      runVm: a,
      slackChannelNames: s
    } = r;
  let l;
  if (e[0] !== a.actions || e[1] !== s) {
    let m;
    e[3] !== s ? (m = i(b => ({
      actionType: b.actionType,
      status: b.status,
      timestampSeconds: b.timestampSeconds,
      label: MBe(b, s)
    }), "t2"), e[3] = s, e[4] = m) : m = e[4], l = PBe(a.actions).map(m), e[0] = a.actions, e[1] = s, e[2] = l;
  } else l = e[2];
  const u = l;
  let p;
  return e[5] !== u ? (p = JM(Rli, {
    actions: u
  }), e[5] = u, e[6] = p) : p = e[6], p;
}
i(Qan, "RowToolsCell"), Li();
var qzi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-pkkfsy",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-193iq5w",
      $$css: !0
    }
  },
  Uzi = {
    base: {
      kzqmXN: "ui-6jxa94",
      kZKoxP: "ui-1v9usgg",
      kmuXW: "ui-2lah0s",
      kMwMTN: "ui-1lbmi28",
      $$css: !0
    }
  },
  Gzi = {
    base: {
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-12lumcd",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  };
function eon(r) {
  const e = p3i(16),
    {
      runVm: a,
      slackChannelNames: s
    } = r;
  let l;
  e[0] !== a || e[1] !== s ? (l = tte(a, s), e[0] = a, e[1] = s, e[2] = l) : l = e[2];
  const u = l,
    p = a.triggers[0]?.triggerType ?? null,
    m = u ?? "Unknown trigger";
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = Ne({
    rootClass: "ui-automations-run-trigger-cell",
    stylexStyles: qzi.base,
    className: "automations-run-trigger-cell"
  }), e[3] = b) : b = e[3];
  const g = b.className;
  let _;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (_ = Ne({
    rootClass: "ui-automations-run-trigger-cell__icon",
    stylexStyles: Uzi.base,
    className: "automations-run-trigger-cell__icon"
  }), e[4] = _) : _ = e[4];
  let k;
  e[5] !== p ? (k = oTt(N8, {
    triggerType: p,
    className: _.className
  }), e[5] = p, e[6] = k) : k = e[6];
  let x;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (x = Ne({
    rootClass: "ui-automations-run-trigger-cell__label",
    stylexStyles: Gzi.base,
    className: "automations-run-trigger-cell__label"
  }), e[7] = x) : x = e[7];
  let C;
  e[8] !== m ? (C = oTt("span", {
    className: x.className,
    children: m
  }), e[8] = m, e[9] = C) : C = e[9];
  let E;
  e[10] !== k || e[11] !== C ? (E = m3i("span", {
    className: g,
    children: [k, C]
  }), e[10] = k, e[11] = C, e[12] = E) : E = e[12];
  let A;
  return e[13] !== m || e[14] !== E ? (A = oTt(hm, {
    content: m,
    placement: "top",
    openDelay: 100,
    children: E
  }), e[13] = m, e[14] = E, e[15] = A) : A = e[15], A;
}
i(eon, "RowTriggerCell"), Li(), td();
var Wzi = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kXwgrk: "ui-dt5ytf",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-17v7654",
      kGO01o: "ui-1rgtt3y",
      kE3dHu: "ui-1lfpczk",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1w002xl",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-1ppb01f",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-1g95lbd",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-fektcw",
      kaIpWk: "ui-1m7fhj7",
      kWkggS: "ui-f1vpex",
      $$css: !0
    }
  },
  Mli = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kGNEyG: "ui-6s0dn4",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kLKAdn: "ui-1t8xvyj",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-usxwy5",
      kE3dHu: "ui-1e7ydrk",
      kMwMTN: "ui-19aaqeu",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kmkexE: "ui-po99wt",
      $$css: !0
    }
  },
  Hzi = {
    base: {
      kjj79g: "ui-13a6bvl",
      k9WMMc: "ui-1hr2gdg",
      $$css: !0
    }
  },
  Vzi = {
    base: {
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  Zzi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kGNEyG: "ui-6s0dn4",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kLKAdn: "ui-1t8xvyj",
      kpe85a: "ui-14ndyrl",
      kGO01o: "ui-usxwy5",
      kE3dHu: "ui-1e7ydrk",
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-fifm61",
      k63SB2: "ui-20ajya",
      kLWn49: "ui-1d3mw78",
      k9WMMc: "ui-dpxx8g",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  },
  Kzi = {
    base: {
      kjj79g: "ui-13a6bvl",
      k9WMMc: "ui-1hr2gdg",
      $$css: !0
    }
  },
  Xzi = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-1q0g3np",
      kGNEyG: "ui-1qjc9v5",
      kOIVth: "ui-1oot3zn",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-yab65l",
      $$css: !0
    }
  },
  Yzi = {
    base: {
      kVAEAm: "ui-1n2onr6",
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-1q0g3np",
      kGNEyG: "ui-1qjc9v5",
      kOIVth: "ui-1oot3zn",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-yab65l",
      k4Z53h: "ui-gfevyv",
      kGzVvX: "ui-qjnua1",
      kSWMeD: "ui-h5l0ry",
      kNVotH: "ui-1487vgl",
      k2syFR: "ui-o4r6jd",
      kyZIQH: "ui-fp6kh7",
      $$css: !0
    }
  },
  Jzi = {
    base: {
      kkrTdU: "ui-1ypdohk",
      $$css: !0
    }
  },
  Qzi = {
    base: {
      kVAEAm: "ui-10l6tqk",
      k87sOh: "ui-13vifvy",
      kCIrl2: "ui-1qo02jc",
      kbCHJM: "ui-134kyd4",
      kZKoxP: "ui-jyxbwm",
      kWkggS: "ui-iw1gut",
      kfzvcC: "ui-47corl",
      k1xSpc: "ui-1vga6i0",
      $$css: !0
    }
  },
  Pli = {
    base: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-1fc57z9",
      $$css: !0
    }
  },
  eBi = {
    base: {
      kjj79g: "ui-l56j7k",
      k9WMMc: "ui-2b8uid",
      $$css: !0
    }
  },
  tBi = {
    base: {
      kMwMTN: "ui-1e4uaio",
      $$css: !0
    }
  },
  nBi = {
    base: {
      kMwMTN: "ui-19aaqeu",
      $$css: !0
    }
  },
  rBi = {
    base: {
      kMwMTN: "ui-4b2ntj",
      $$css: !0
    }
  },
  iBi = {
    base: {
      k1xSpc: "ui-78zum5",
      kAzted: "ui-i3av73",
      kXwgrk: "ui-dt5ytf",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kOIVth: "ui-11twubx",
      kLKAdn: "ui-t9g0qb",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-20eq2h",
      kE3dHu: "ui-yab65l",
      k9WMMc: "ui-2b8uid",
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-1fc57z9",
      $$css: !0
    }
  },
  aBi = {
    base: {
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  oBi = {
    base: {
      kMwMTN: "ui-19aaqeu",
      kGuDYH: "ui-4z9k3i",
      k63SB2: "ui-20ajya",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  sBi = {
    base: {
      kjj79g: "ui-l56j7k",
      k9WMMc: "ui-2b8uid",
      $$css: !0
    }
  },
  jli = {
    base: {
      k1xSpc: "ui-jp7ctv",
      kMwMTN: "ui-1heor9g",
      kybGjl: "ui-1hl2dhg",
      kysU6D: "ui-jyslct",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kVVagm: "ui-ln7xf2",
      k9WMMc: "ui-16tdsg8",
      kkrTdU: "ui-1ypdohk",
      kDPRdz: "ui-144v4sp",
      k67Jb4: "ui-1lku1pv",
      kfbEmr: "ui-17kgsl5",
      kxHR8W: "ui-1dmdw0h",
      $$css: !0
    }
  },
  cBi = {
    base: {
      k1xSpc: "ui-1lliihq",
      kZKoxP: "ui-1qx5ct2",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-flfp0o",
      kKVMdj: "ui-16iawpz",
      k44tkh: "ui-1c74tu6",
      kyAemX: "ui-w1l40g",
      ko0y90: "ui-a4qsjk",
      $$css: !0
    }
  },
  lBi = {
    base: {
      kzqmXN: "ui-3hqpx7",
      $$css: !0
    }
  },
  uBi = {
    base: {
      kzqmXN: "ui-1iy3nof",
      $$css: !0
    }
  },
  dBi = {
    base: {
      kzqmXN: "ui-g0jo4d",
      $$css: !0
    }
  },
  pBi = {
    base: {
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      k7Eaqz: "ui-euugli",
      kXwgrk: "ui-dt5ytf",
      $$css: !0
    }
  },
  mBi = {
    base: {
      keoZOQ: "ui-1e66mq1",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-yab65l",
      $$css: !0
    }
  },
  Lli = [{
    identityClass: "automations-run-history-table__skeleton--wide",
    style: dBi.base
  }, {
    identityClass: "automations-run-history-table__skeleton--medium",
    style: lBi.base
  }, {
    identityClass: "automations-run-history-table__skeleton--short",
    style: uBi.base
  }];
function Dli(r) {
  return typeof r == "number" ? `${r}px` : r;
}
i(Dli, "flexBasisFromWidth");
function Fli(r) {
  if (r.fixedWidth !== void 0) return {
    flexValue: `0 0 ${Dli(r.fixedWidth)}`,
    minWidth: r.fixedWidth,
    maxWidth: r.fixedWidth
  };
  const e = r.flexWidth;
  return e !== void 0 ? {
    flexValue: `${e.grow ?? 1} 1 0`,
    minWidth: e.minWidth,
    maxWidth: e.maxWidth
  } : {
    flexValue: "1 1 0",
    minWidth: void 0,
    maxWidth: void 0
  };
}
i(Fli, "computeColumnLayout");
function BBe(r) {
  const e = Fli(r),
    a = {
      flex: e.flexValue
    };
  return e.minWidth !== void 0 && (a.minWidth = e.minWidth), e.maxWidth !== void 0 && (a.maxWidth = e.maxWidth), a;
}
i(BBe, "getColumnStyle");
var ton = {
  identityClass: "",
  style: null
};
function non(r) {
  switch (r) {
    case "right":
      return {
        identityClass: "automations-run-history-table__cell--align-right",
        style: Hzi.base
      };
    case "center":
      return {
        identityClass: "automations-run-history-table__cell--align-center",
        style: eBi.base
      };
    default:
      return ton;
  }
}
i(non, "alignVariant");
function Oli(r) {
  switch (r) {
    case "right":
      return {
        identityClass: "automations-run-history-table__header--align-right",
        style: Kzi.base
      };
    case "center":
      return {
        identityClass: "automations-run-history-table__header--align-center",
        style: sBi.base
      };
    default:
      return ton;
  }
}
i(Oli, "headerAlignVariant");
function zli(r) {
  switch (r) {
    case "primary":
      return {
        identityClass: "automations-run-history-table__cell--tint-primary",
        style: Vzi.base
      };
    case "secondary":
      return {
        identityClass: "automations-run-history-table__cell--tint-secondary",
        style: nBi.base
      };
    case "tertiary":
      return {
        identityClass: "automations-run-history-table__cell--tint-tertiary",
        style: rBi.base
      };
    case "quaternary":
      return {
        identityClass: "automations-run-history-table__cell--tint-quaternary",
        style: tBi.base
      };
    default:
      return ton;
  }
}
i(zli, "tintVariant");
function Bli(r) {
  return !r.defaultPrevented && r.button === 0 && !r.metaKey && !r.altKey && !r.ctrlKey && !r.shiftKey && r.currentTarget.target !== "_blank";
}
i(Bli, "shouldHandleLocalLinkClick");
function nte(...r) {
  return r.filter(Boolean).join(" ");
}
i(nte, "joinClass");
function ron(r) {
  return Wr(Ne({
    rootClass: "ui-automations-run-history-table__row",
    stylexStyles: [Yzi.base, r && Jzi.base],
    className: nte("automations-run-history-table__row", r && "automations-run-history-table__row--linked")
  }).className, "ui--default-marker");
}
i(ron, "rowClassName");
function ion() {
  const r = wme(1);
  let e;
  return r[0] === Symbol.for("react.memo_cache_sentinel") ? (e = Kh("div", {
    className: Ne({
      rootClass: "ui-automations-run-history-table__row-divider",
      stylexStyles: Qzi.base,
      className: "automations-run-history-table__row-divider"
    }).className,
    "data-run-history-row-divider": ""
  }), r[0] = e) : e = r[0], e;
}
i(ion, "RowDivider");
function qli(r) {
  const e = wme(5),
    {
      columns: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-automations-run-history-table__header-row",
    stylexStyles: Xzi.base,
    className: "automations-run-history-table__header-row"
  }), e[0] = s) : s = e[0];
  const l = s.className;
  let u;
  e[1] !== a ? (u = a.map(Uli), e[1] = a, e[2] = u) : u = e[2];
  let p;
  return e[3] !== u ? (p = Kh("div", {
    className: l,
    children: u
  }), e[3] = u, e[4] = p) : p = e[4], p;
}
i(qli, "HeaderRow");
function Uli(r) {
  const e = Oli(r.align);
  return Kh("div", {
    className: Ne({
      rootClass: "ui-automations-run-history-table__header",
      stylexStyles: [Zzi.base, e.style],
      className: nte("automations-run-history-table__header", e.identityClass)
    }).className,
    style: BBe(r),
    children: r.header
  }, `header-${r.key}`);
}
i(Uli, "_temp");
function aon(r) {
  const e = wme(12),
    {
      row: a,
      column: s
    } = r;
  let l;
  if (e[0] !== s.align || e[1] !== s.tintColor) {
    const g = non(s.align),
      _ = zli(s.tintColor);
    l = Ne({
      rootClass: "ui-automations-run-history-table__cell",
      stylexStyles: [Mli.base, g.style, _.style],
      className: nte("automations-run-history-table__cell", g.identityClass, _.identityClass)
    }), e[0] = s.align, e[1] = s.tintColor, e[2] = l;
  } else l = e[2];
  const u = l.className;
  let p;
  e[3] !== s ? (p = BBe(s), e[3] = s, e[4] = p) : p = e[4];
  let m;
  e[5] !== s || e[6] !== a ? (m = s.render(a), e[5] = s, e[6] = a, e[7] = m) : m = e[7];
  let b;
  return e[8] !== l.className || e[9] !== p || e[10] !== m ? (b = Kh("div", {
    className: u,
    style: p,
    children: m
  }), e[8] = l.className, e[9] = p, e[10] = m, e[11] = b) : b = e[11], b;
}
i(aon, "RowCell");
function Gli(r) {
  const e = wme(9),
    {
      columns: a,
      rowIndex: s
    } = r,
    l = Lli[s % Lli.length];
  let u;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (u = ron(!1), e[0] = u) : u = e[0];
  let p;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (p = Kh(ion, {}), e[1] = p) : p = e[1];
  let m;
  if (e[2] !== a || e[3] !== l) {
    let g;
    e[5] !== l ? (g = i(_ => {
      const k = non(_.align);
      return Kh("div", {
        className: Ne({
          rootClass: "ui-automations-run-history-table__cell",
          stylexStyles: [Mli.base, k.style],
          className: nte("automations-run-history-table__cell", k.identityClass)
        }).className,
        style: BBe(_),
        children: _.header !== "" && _.header != null && Kh("span", {
          className: Ne({
            rootClass: "ui-automations-run-history-table__skeleton",
            stylexStyles: [cBi.base, l.style],
            className: nte("automations-run-history-table__skeleton", l.identityClass)
          }).className
        })
      }, `skeleton-${_.key}`);
    }, "t4"), e[5] = l, e[6] = g) : g = e[6], m = a.map(g), e[2] = a, e[3] = l, e[4] = m;
  } else m = e[4];
  let b;
  return e[7] !== m ? (b = _me("div", {
    className: u,
    "data-run-history-row": "",
    children: [p, m]
  }), e[7] = m, e[8] = b) : b = e[8], b;
}
i(Gli, "SkeletonRow");
function Wli(r) {
  const e = wme(34),
    {
      data: a,
      columns: s,
      isLoading: l,
      skeletonRowCount: u,
      emptyState: p,
      onRowClick: m,
      getRowHref: b,
      pagination: g,
      ariaLabel: _
    } = r,
    k = l === void 0 ? !1 : l,
    x = u === void 0 ? 3 : u,
    C = _ === void 0 ? "Run history" : _;
  let E, A;
  if (e[0] !== s) {
    A = [], E = [];
    for (const J of s) J.excludeFromRowLink === !0 ? E.push(J) : A.push(J);
    e[0] = s, e[1] = E, e[2] = A;
  } else E = e[1], A = e[2];
  const $ = E.length > 0;
  let I;
  e[3] !== E || e[4] !== A || e[5] !== $ ? (I = {
    linkColumns: A,
    excludedColumns: E,
    hasExcludedColumns: $
  }, e[3] = E, e[4] = A, e[5] = $, e[6] = I) : I = e[6];
  const {
      linkColumns: R,
      excludedColumns: M,
      hasExcludedColumns: P
    } = I,
    j = k && a.length === 0,
    L = !k && a.length === 0,
    z = g !== void 0 && g.totalPages > 1 && !k;
  let B;
  e[7] === Symbol.for("react.memo_cache_sentinel") ? (B = Ne({
    rootClass: "ui-automations-run-history-table__wrapper",
    stylexStyles: pBi.base,
    className: "automations-run-history-table__wrapper"
  }), e[7] = B) : B = e[7];
  const F = B.className;
  let q;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (q = Ne({
    rootClass: "ui-automations-run-history-table",
    stylexStyles: Wzi.base,
    className: "automations-run-history-table"
  }), e[8] = q) : q = e[8];
  let H;
  e[9] !== s ? (H = Kh(qli, {
    columns: s
  }), e[9] = s, e[10] = H) : H = e[10];
  let Z;
  e[11] !== s || e[12] !== a || e[13] !== p || e[14] !== M || e[15] !== b || e[16] !== P || e[17] !== R || e[18] !== m || e[19] !== L || e[20] !== j || e[21] !== x ? (Z = j ? Kh("div", {
    className: Ne({
      rootClass: "ui-automations-run-history-table__rows",
      stylexStyles: Pli.base,
      className: "automations-run-history-table__rows"
    }).className,
    children: Array.from({
      length: x
    }, (J, te) => Kh(Gli, {
      columns: s,
      rowIndex: te
    }, `skeleton-row-${te.toString()}`))
  }) : L ? Kh("div", {
    "aria-live": "polite",
    className: Ne({
      rootClass: "ui-automations-run-history-table__empty",
      stylexStyles: iBi.base,
      className: "automations-run-history-table__empty"
    }).className,
    role: "status",
    children: p ?? _me(h3i, {
      children: [Kh("span", {
        className: Ne({
          rootClass: "ui-automations-run-history-table__empty-title",
          stylexStyles: oBi.base,
          className: "automations-run-history-table__empty-title"
        }).className,
        children: "No Results"
      }), Kh("span", {
        className: Ne({
          rootClass: "ui-automations-run-history-table__empty-description",
          stylexStyles: aBi.base,
          className: "automations-run-history-table__empty-description"
        }).className,
        children: "Try different filters"
      })]
    })
  }) : Kh("div", {
    className: Ne({
      rootClass: "ui-automations-run-history-table__rows",
      stylexStyles: Pli.base,
      className: "automations-run-history-table__rows"
    }).className,
    children: a.map(J => {
      const te = b?.(J),
        ne = te !== void 0 && te !== "" && R.length > 0,
        ie = ne || m !== void 0 && R.length > 0,
        W = i(() => R.map(oe => Kh(aon, {
          column: oe,
          row: J
        }, `cell-${J.id}-${oe.key}`)), "renderLinkContent");
      return Kh(f3i, {
        children: _me("div", {
          className: ron(ie),
          "data-run-history-row": "",
          children: [Kh(ion, {}), ne ? Kh("a", {
            className: Ne({
              rootClass: "ui-automations-run-history-table__row-link",
              stylexStyles: jli.base,
              className: "automations-run-history-table__row-link"
            }).className,
            "data-run-history-row-link": "",
            href: te,
            onClick: oe => {
              m !== void 0 && Bli(oe) && (oe.preventDefault(), m(J));
            },
            children: W()
          }) : m !== void 0 && R.length > 0 ? Kh("button", {
            className: Ne({
              rootClass: "ui-automations-run-history-table__row-link",
              stylexStyles: jli.base,
              className: "automations-run-history-table__row-link"
            }).className,
            "data-run-history-row-link": "",
            onClick: () => m(J),
            type: "button",
            children: W()
          }) : W(), P && M.map(oe => Kh(aon, {
            column: oe,
            row: J
          }, `cell-${J.id}-${oe.key}`))]
        })
      }, J.id);
    })
  }), e[11] = s, e[12] = a, e[13] = p, e[14] = M, e[15] = b, e[16] = P, e[17] = R, e[18] = m, e[19] = L, e[20] = j, e[21] = x, e[22] = Z) : Z = e[22];
  let V;
  e[23] !== C || e[24] !== k || e[25] !== Z || e[26] !== H ? (V = _me("section", {
    "aria-busy": k,
    "aria-label": C,
    className: q.className,
    children: [H, Z]
  }), e[23] = C, e[24] = k, e[25] = Z, e[26] = H, e[27] = V) : V = e[27];
  let K;
  e[28] !== g || e[29] !== z ? (K = z && g !== void 0 && Kh(IVt, {
    currentPage: g.currentPage,
    onPageChange: g.onPageChange,
    pageSize: g.pageSize,
    rootStyle: mBi.base,
    totalItems: g.totalItems,
    totalPages: g.totalPages
  }), e[28] = g, e[29] = z, e[30] = K) : K = e[30];
  let X;
  return e[31] !== V || e[32] !== K ? (X = _me("div", {
    className: F,
    "data-vr": "all-runs",
    children: [V, K]
  }), e[31] = V, e[32] = K, e[33] = X) : X = e[33], X;
}
i(Wli, "RunHistoryTable"), Aa(), Li();
var fBi = 18,
  qBe = 2,
  hBi = {
    base: {
      k1xSpc: "ui-rvj5dj",
      kumcoG: "ui-11klgcs ui-bgc89n ui-jc20aj",
      kOIVth: "ui-1oot3zn",
      $$css: !0
    }
  },
  gBi = {
    base: {
      kUk6DE: "ui-12lumcd",
      k7Eaqz: "ui-euugli",
      ks0D6T: "ui-1efha3r",
      kaIpWk: "ui-1cum3z5",
      kWkggS: "ui-1h27yg5",
      kmkexE: "ui-14ouxyb",
      kJA4h5: "ui-9kvfbb",
      $$css: !0
    }
  },
  bBi = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-uk3077",
      kOIVth: "ui-195vfkc",
      kzqmXN: "ui-h8yej3",
      kZKoxP: "ui-mix8c7",
      $$css: !0
    }
  },
  yBi = {
    base: {
      kzqmXN: "ui-h8yej3",
      kZKoxP: "ui-mix8c7",
      $$css: !0
    }
  },
  wBi = {
    base: {
      kUk6DE: "ui-12lumcd",
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-uk3077",
      keoZOQ: "ui-1om1abp",
      $$css: !0
    }
  },
  _Bi = {
    base: {
      k1xSpc: "ui-t0psk2 ui-1oob3yn",
      $$css: !0
    }
  },
  vBi = {
    base: {
      k1xSpc: "ui-1s85apg ui-kdx0rw",
      $$css: !0
    }
  },
  Hli = {
    base: {
      kysU6D: "ui-jyslct",
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kLKAdn: "ui-oyc9vk",
      kpe85a: "ui-1jkygx",
      kGO01o: "ui-2lprc",
      kE3dHu: "ui-1o7kk3e",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kaIpWk: "ui-1m7fhj7",
      kWkggS: "ui-f1vpex",
      kMwMTN: "ui-1heor9g",
      k9WMMc: "ui-dpxx8g",
      kybGjl: "ui-1hl2dhg",
      kkrTdU: "ui-1ypdohk",
      kmkexE: "ui-14cjn5z",
      kGVxlE: "ui-zvx7k4",
      kJA4h5: "ui-9kvfbb",
      $$css: !0
    }
  },
  kBi = {
    base: {
      kMwMTN: "ui-15rks2t",
      k3aq6I: "ui-1nouqcy",
      kmkexE: "ui-vtmsdk",
      $$css: !0
    }
  },
  xBi = {
    base: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-11twubx",
      kMwMTN: "ui-1wd3ewq",
      kGuDYH: "ui-fifm61",
      kLWn49: "ui-1d3mw78",
      kmkexE: "ui-vcpnt5",
      $$css: !0
    }
  },
  Vli = {
    base: {
      k1xSpc: "ui-1s85apg ui-kdx0rw",
      kMwMTN: "ui-4b2ntj",
      kGuDYH: "ui-fifm61",
      $$css: !0
    }
  },
  CBi = {
    base: {
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-flfp0o",
      k44tkh: "ui-1c74tu6",
      kyAemX: "ui-4hg4is",
      ko0y90: "ui-a4qsjk",
      kJA4h5: "ui-9kvfbb",
      $$css: !0
    }
  },
  SBi = {
    base: {
      kZKoxP: "ui-xk0z11",
      kzqmXN: "ui-1fu8urw",
      $$css: !0
    }
  },
  Zli = {
    base: {
      kZKoxP: "ui-xk0z11",
      kzqmXN: "ui-1useyqa",
      $$css: !0
    }
  },
  Kli = {
    base: {
      k1xSpc: "ui-3nfvp2",
      kGNEyG: "ui-1pha0wt",
      kOIVth: "ui-pkkfsy",
      $$css: !0
    }
  };
function Xli(r) {
  if (r.length === 0) return [];
  const e = Math.max(...r, 1);
  return r.map(a => a === 0 ? qBe : qBe + a / e * (fBi - qBe));
}
i(Xli, "histogramToBarHeights");
function iye(r) {
  const e = sTt(5),
    {
      sizeStyle: a,
      style: s
    } = r;
  let l;
  e[0] !== a ? (l = Ne({
    rootClass: "ui-automations-overview__shimmer",
    stylexStyles: [CBi.base, a],
    className: "automations-overview__shimmer"
  }), e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l.className ? (u = Tb("div", {
    className: l.className,
    style: s
  }), e[2] = s, e[3] = l.className, e[4] = u) : u = e[4], u;
}
i(iye, "ShimmerBlock");
function Yli(r) {
  const e = sTt(15),
    {
      histogram: a,
      isSummaryLoading: s
    } = r;
  let l;
  e[0] !== a || e[1] !== s ? (l = s ? null : Xli(a), e[0] = a, e[1] = s, e[2] = l) : l = e[2];
  const u = l;
  let p;
  e[3] !== s ? (p = i(() => !s, "t2"), e[3] = s, e[4] = p) : p = e[4];
  const [m, b] = b3i(p);
  let g, _;
  e[5] !== u || e[6] !== m ? (g = i(() => {
    if (u === null || m) return;
    let A = !1;
    const $ = requestAnimationFrame(() => {
      A || requestAnimationFrame(() => {
        A || b(!0);
      });
    });
    return () => {
      A = !0, cancelAnimationFrame($);
    };
  }, "t3"), _ = [u, m], e[5] = u, e[6] = m, e[7] = g, e[8] = _) : (g = e[7], _ = e[8]), g3i(g, _);
  let k;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (k = Ne({
    rootClass: "ui-automations-overview__link-label",
    stylexStyles: xBi.base,
    className: "automations-overview__link-label"
  }), e[9] = k) : k = e[9];
  let x, C;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (x = QM("div", {
    className: k.className,
    children: ["Run History", " ", Tb(Mn, {
      name: "arrow-right",
      size: "sm",
      className: Ne({
        rootClass: "ui-automations-overview__link-arrow",
        stylexStyles: kBi.base,
        className: "automations-overview__link-arrow"
      }).className,
      "aria-hidden": "true"
    })]
  }), C = Ne({
    rootClass: "ui-automations-overview__bars-wrapper",
    stylexStyles: wBi.base,
    className: "automations-overview__bars-wrapper"
  }), e[10] = x, e[11] = C) : (x = e[10], C = e[11]);
  let E;
  return e[12] !== u || e[13] !== m ? (E = QM(SJn, {
    children: [x, Tb("div", {
      className: C.className,
      children: u !== null ? Tb("div", {
        className: Ne({
          rootClass: "ui-automations-overview__bars",
          stylexStyles: bBi.base,
          className: "automations-overview__bars"
        }).className,
        children: u.map((A, $) => Tb("div", {
          className: Ne({
            rootClass: "ui-automations-overview__bar",
            stylexStyles: gBi.base,
            className: "automations-overview__bar"
          }).className,
          style: {
            height: m ? `${A}px` : `${qBe}px`
          }
        }, $))
      }) : Tb(iye, {
        sizeStyle: yBi.base
      })
    })]
  }), e[12] = u, e[13] = m, e[14] = E) : E = e[14], E;
}
i(Yli, "RunHistoryTile");
function Jli(r) {
  const e = sTt(43),
    {
      totalAutomations: a,
      totalAutomationsLoading: s,
      totalLabel: l,
      windows: u,
      histogram: p,
      isSummaryLoading: m,
      RunHistoryLink: b,
      onOpenRunHistory: g
    } = r,
    _ = l === void 0 ? "Total Automations" : l;
  let k, x, C, E, A, $, I;
  if (e[0] !== p || e[1] !== m || e[2] !== a || e[3] !== s || e[4] !== _ || e[5] !== u) {
    const j = u.find(Qli),
      L = j?.succeeded ?? null,
      z = j?.failed ?? null,
      B = L !== null && z !== null ? L + z : null,
      F = B !== null && B > 0 && L !== null ? (L / B * 100).toFixed(1) : null,
      q = B !== null && B > 0 && z !== null ? (z / B * 100).toFixed(1) : null;
    let H;
    e[13] !== p || e[14] !== m ? (H = Tb(Yli, {
      histogram: p,
      isSummaryLoading: m
    }), e[13] = p, e[14] = m, e[15] = H) : H = e[15], I = H;
    let Z;
    e[16] === Symbol.for("react.memo_cache_sentinel") ? (Z = Ne({
      rootClass: "ui-automations-overview-grid",
      stylexStyles: hBi.base,
      className: "automations-overview-grid"
    }), e[16] = Z) : Z = e[16], E = Z.className;
    let V, K;
    e[17] === Symbol.for("react.memo_cache_sentinel") ? (K = Tb("span", {
      className: Ne({
        rootClass: "ui-automations-overview__label--compact",
        stylexStyles: _Bi.base,
        className: "automations-overview__label--compact"
      }).className,
      children: "Total"
    }), V = Ne({
      rootClass: "ui-automations-overview__label--full",
      stylexStyles: vBi.base,
      className: "automations-overview__label--full"
    }), e[17] = V, e[18] = K) : (V = e[17], K = e[18]);
    let X;
    e[19] !== _ ? (X = QM(SJn, {
      children: [K, Tb("span", {
        className: V.className,
        children: _
      })]
    }), e[19] = _, e[20] = X) : X = e[20];
    let J;
    e[21] !== a || e[22] !== s ? (J = s ? Tb(iye, {
      sizeStyle: Zli.base
    }) : (a ?? 0).toLocaleString(), e[21] = a, e[22] = s, e[23] = J) : J = e[23], e[24] !== X || e[25] !== J ? (A = Tb(Q0e, {
      label: X,
      children: J
    }), e[24] = X, e[25] = J, e[26] = A) : A = e[26];
    const te = m ? Tb(iye, {
      sizeStyle: SBi.base
    }) : QM("span", {
      className: Ne({
        rootClass: "ui-automations-overview__value-row",
        stylexStyles: Kli.base,
        className: "automations-overview__value-row"
      }).className,
      children: [Tb("span", {
        children: L?.toLocaleString() ?? "\u2014"
      }), F !== null && QM("span", {
        className: Ne({
          rootClass: "ui-automations-overview__rate",
          stylexStyles: Vli.base,
          className: "automations-overview__rate"
        }).className,
        children: [F, "%"]
      })]
    });
    e[27] !== te ? ($ = Tb(Q0e, {
      label: "Successful \xB7 7d",
      children: te
    }), e[27] = te, e[28] = $) : $ = e[28], k = Q0e, x = "Failed \xB7 7d", C = m ? Tb(iye, {
      sizeStyle: Zli.base
    }) : QM("span", {
      className: Ne({
        rootClass: "ui-automations-overview__value-row",
        stylexStyles: Kli.base,
        className: "automations-overview__value-row"
      }).className,
      children: [Tb("span", {
        children: z?.toLocaleString() ?? "\u2014"
      }), q !== null && QM("span", {
        className: Ne({
          rootClass: "ui-automations-overview__rate",
          stylexStyles: Vli.base,
          className: "automations-overview__rate"
        }).className,
        children: [q, "%"]
      })]
    }), e[0] = p, e[1] = m, e[2] = a, e[3] = s, e[4] = _, e[5] = u, e[6] = k, e[7] = x, e[8] = C, e[9] = E, e[10] = A, e[11] = $, e[12] = I;
  } else k = e[6], x = e[7], C = e[8], E = e[9], A = e[10], $ = e[11], I = e[12];
  let R;
  e[29] !== k || e[30] !== x || e[31] !== C ? (R = Tb(k, {
    label: x,
    children: C
  }), e[29] = k, e[30] = x, e[31] = C, e[32] = R) : R = e[32];
  let M;
  e[33] !== b || e[34] !== g || e[35] !== I ? (M = b !== void 0 ? Tb(b, {
    className: Ne({
      rootClass: "ui-automations-overview__link",
      stylexStyles: Hli.base,
      className: "automations-overview__link"
    }).className,
    children: I
  }) : Tb("button", {
    type: "button",
    onClick: g,
    className: Ne({
      rootClass: "ui-automations-overview__link",
      stylexStyles: Hli.base,
      className: "automations-overview__link"
    }).className,
    disabled: g === void 0,
    children: I
  }), e[33] = b, e[34] = g, e[35] = I, e[36] = M) : M = e[36];
  let P;
  return e[37] !== E || e[38] !== A || e[39] !== $ || e[40] !== R || e[41] !== M ? (P = QM("div", {
    className: E,
    children: [A, $, R, M]
  }), e[37] = E, e[38] = A, e[39] = $, e[40] = R, e[41] = M, e[42] = P) : P = e[42], P;
}
i(Jli, "RunSummaryOverview");
function Qli(r) {
  return r.key === "7d";
}
i(Qli, "_temp"), Aa();
function UBe(r) {
  switch (r) {
    case "running":
      return "Running";
    case "failed":
      return "Failed";
    case "succeeded":
      return "Succeeded";
    case "skipped":
      return "Skipped";
    default:
      {
        const e = r;
        return "Running";
      }
  }
}
i(UBe, "getRunStatusLabel");
function GBe(r) {
  switch (r) {
    case "git":
      return "Git";
    case "slack":
      return "Slack";
    case "slackChannelCreated":
      return "Slack";
    case "slackReactionAdded":
      return "Slack";
    case "microsoftTeams":
      return "Microsoft Teams";
    case "linear":
      return "Linear";
    case "cron":
      return "Scheduled";
    case "webhook":
      return "Webhook";
    case "pagerduty":
      return "PagerDuty";
    case "sentry":
      return "Sentry";
    default:
      return "All Triggers";
  }
}
i(GBe, "getTriggerTypeLabel");
function aye(r) {
  switch (r) {
    case "slack":
      return "Slack";
    case "prComment":
      return "PR Comment";
    case "gitPr":
      return "Pull Request";
    case "mcp":
      return "MCP";
    case "requestReviewers":
      return "Reviewers";
    case "readSlack":
      return "Read Slack";
    case "microsoftTeams":
      return "Microsoft Teams";
    case "readMicrosoftTeams":
      return "Read Microsoft Teams";
    case "all":
      return "All Actions";
    default:
      {
        const e = r;
        return "All Actions";
      }
  }
}
i(aye, "getActionTypeLabel");
function eui(r, e) {
  switch (r) {
    case "unknown":
    case "microsoftTeamsChannelCreated":
      return !1;
    case "slackChannelCreated":
    case "slackReactionAdded":
      return e.includes(r) || e.includes("slack");
    default:
      return e.includes(r);
  }
}
i(eui, "triggerMatchesFilters");
function tui(r, e, a) {
  return r.filter(s => {
    if (e.triggerTypes.length > 0 && (s.triggers.length === 0 || !s.triggers.some(u => eui(u.triggerType, e.triggerTypes))) || e.actionFilters.length > 0 && (s.actions.length === 0 || !e.actionFilters.some(u => s.actions.some(p => p.actionType === u.actionType && p.status === u.status))) || e.runStatuses.length > 0 && !e.runStatuses.includes(s.status)) return !1;
    if (e.searchQuery.trim() !== "") {
      const l = e.searchQuery.toLowerCase(),
        u = tte(s) ?? "",
        p = s.triggers.some(_ => Object.values(_.metadata).join(" ").toLowerCase().includes(l)),
        m = u.toLowerCase().includes(l),
        g = a?.get(s.uuid)?.toLowerCase().includes(l);
      if (!p && !m && !g) return !1;
    }
    return !0;
  });
}
i(tui, "filterRuns");