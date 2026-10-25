function Tup(t) {
  const e = y0n(4),
    {
      indicator: n
    } = t;
  let i;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-w4jnvo ui-uve7l6 ui-1e7ydrk"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-w4jnvo ui-uve7l6 ui-1e7ydrk ui-190dgpg"
    }
  }, e[0] = i) : i = e[0];
  const r = i[(n.dimmed === !0) << 0];
  let s;
  return e[1] !== n.node || e[2] !== r ? (s = SO("span", {
    "aria-hidden": !0,
    ...r,
    children: n.node
  }), e[1] = n.node, e[2] = r, e[3] = s) : s = e[3], s;
}
function Eup(t) {
  const e = y0n(13),
    {
      status: n,
      startupTip: i
    } = t;
  let r;
  e[0] !== n.color ? (r = yn(sGe.statusText, zpS(n.color)), e[0] = n.color, e[1] = r) : r = e[1];
  const s = n.shimmer === !0;
  let o;
  e[2] !== n.text || e[3] !== s ? (o = SO(W5e, {
    minHoldMs: Aup,
    shimmer: s,
    size: "inherit",
    text: n.text,
    textKey: n.text
  }), e[2] = n.text, e[3] = s, e[4] = o) : o = e[4];
  let a;
  e[5] !== r || e[6] !== o ? (a = SO("span", {
    ...r,
    children: o
  }), e[5] = r, e[6] = o, e[7] = a) : a = e[7];
  let l;
  e[8] !== i ? (l = i !== void 0 && i.length > 0 ? SO("span", {
    className: "ui-euugli ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1bcdmom ui-1e4uaio ui-1pq7d6b",
    children: (() => {
      let u = 0;
      return i.map(d => {
        const h = `${u}:${d.text}`;
        return u = u + d.text.length, SO("span", {
          ...{
            0: {},
            1: {
              className: "ui-1izesbo"
            }
          }[!!d.isSlashCommand << 0],
          children: d.text
        }, h);
      });
    })()
  }) : null, e[8] = i, e[9] = l) : l = e[9];
  let c;
  return e[10] !== a || e[11] !== l ? (c = rGe("span", {
    className: "ui-3nfvp2 ui-euugli ui-193iq5w ui-6s0dn4 ui-11twubx",
    children: [a, l]
  }), e[10] = a, e[11] = l, e[12] = c) : c = e[12], c;
}
function Iup(t) {
  const e = y0n(8),
    {
      action: n,
      onClick: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-e0957l ui-f6zju3 ui-cnij5n ui-yab65l ui-1yxiud8 ui-1wm8ruf ui-k50ysn ui-o5v014 ui-jb2p0i ui-1wd3ewq ui-i07v4r ui-1kj6vsg ui-c342km ui-ng3xce ui-1m3ak92 ui-1ypdohk ui-9f619 ui-15406qy ui-g3p6pi ui-1bt1wk1"
    },
    2: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-e0957l ui-f6zju3 ui-cnij5n ui-yab65l ui-1yxiud8 ui-1wm8ruf ui-k50ysn ui-o5v014 ui-jb2p0i ui-c342km ui-ng3xce ui-1m3ak92 ui-1ypdohk ui-9f619 ui-15406qy ui-g3p6pi ui-1bt1wk1 ui-1dhvxgz ui-144x4tx ui-1569x6o"
    },
    1: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-e0957l ui-f6zju3 ui-cnij5n ui-yab65l ui-1yxiud8 ui-1wm8ruf ui-k50ysn ui-o5v014 ui-jb2p0i ui-c342km ui-ng3xce ui-1m3ak92 ui-1ypdohk ui-9f619 ui-15406qy ui-g3p6pi ui-1bt1wk1 ui-70xvah ui-1h2qwge ui-99xuug"
    },
    3: {
      className: "ui-3nfvp2 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-e0957l ui-f6zju3 ui-cnij5n ui-yab65l ui-1yxiud8 ui-1wm8ruf ui-k50ysn ui-o5v014 ui-jb2p0i ui-c342km ui-ng3xce ui-1m3ak92 ui-1ypdohk ui-9f619 ui-15406qy ui-g3p6pi ui-1bt1wk1 ui-70xvah ui-1h2qwge ui-99xuug"
    }
  }, e[0] = r) : r = e[0];
  const s = r[(n.variant === "accent") << 1 | (n.variant === "warning") << 0];
  let o;
  e[1] !== i ? (o = l => {
    l.stopPropagation(), i?.();
  }, e[1] = i, e[2] = o) : o = e[2];
  let a;
  return e[3] !== n.id || e[4] !== n.label || e[5] !== s || e[6] !== o ? (a = SO("button", {
    "data-subagent-task-action": n.id,
    type: "button",
    ...s,
    onClick: o,
    onAuxClick: VpS,
    children: n.label
  }), e[3] = n.id, e[4] = n.label, e[5] = s, e[6] = o, e[7] = a) : a = e[7], a;
}
function VpS(t) {
  return t.stopPropagation();
}
function xup(t) {
  const e = y0n(7),
    {
      model: n
    } = t;
  let i;
  e[0] !== n.label ? (i = SO("span", {
    "data-subagent-task-model": !0,
    className: "ui-3nfvp2 ui-euugli ui-1c4vz4f ui-5wqa0o ui-dl72j9 ui-1pha0wt ui-1fcty0u ui-1bcdmom ui-1pq7d6b ui-b3r6kr",
    children: SO(V6, {
      singleLine: !0,
      stylexStyles: sGe.modelMarkdown,
      children: n.label
    })
  }), e[0] = n.label, e[1] = i) : i = e[1];
  const r = i,
    s = (n.hoverSubagentLabel?.trim().length ?? 0) > 0 || (n.hoverModelName?.trim().length ?? 0) > 0 || n.onEdit !== void 0;
  if (n.disableHover === !0 || !s) return r;
  let o;
  e[2] !== n ? (o = l => rGe("span", {
    "data-subagent-task-model-hover-card": !0,
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-uxw1ft ui-1pq7d6b ui-1bcdmom",
    children: [rGe("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
      children: [n.hoverSubagentLabel ? SO("span", {
        className: "ui-1wd3ewq",
        children: n.hoverSubagentLabel
      }) : null, SO(V6, {
        stylexStyles: sGe.modelMarkdown,
        children: n.hoverModelName
      })]
    }), n.onEdit ? SO("button", {
      type: "button",
      className: "ui-c342km ui-ng3xce ui-jbqb8w ui-l1v4ol ui-549hx6 ui-1ypdohk ui-jb2p0i ui-1qlqyl8 ui-1pd3egz ui-15bjb6t ui-1ghz6dp ui-1717udv",
      onClick: c => {
        c.preventDefault(), c.stopPropagation(), n.onEdit?.(), l();
      },
      onAuxClick: KpS,
      children: "Edit"
    }) : null]
  }), e[2] = n, e[3] = o) : o = e[3];
  let a;
  return e[4] !== o || e[5] !== r ? (a = SO(vB, {
    closeDelay: 200,
    content: o,
    contentStyle: sGe.modelHoverContent,
    offset: 4,
    placement: "top",
    width: "max-content",
    children: r
  }), e[4] = o, e[5] = r, e[6] = a) : a = e[6], a;
}
function KpS(t) {
  return t.stopPropagation();
}
function YpS(t) {
  const e = y0n(37),
    {
      row: n,
      onClick: i,
      onActionClick: r
    } = t,
    s = n.clickable !== !1;
  let o;
  e[0] !== s || e[1] !== i || e[2] !== n.id ? (o = T => {
    T.stopPropagation(), s && i?.(n.id, T);
  }, e[0] = s, e[1] = i, e[2] = n.id, e[3] = o) : o = e[3];
  const a = o,
    l = s ? "button" : void 0,
    c = s ? 0 : void 0;
  let u;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-493x5y ui-b6dno7 ui-1o7kk3e ui-1bcdmom ui-19aaqeu"
    },
    1: {
      className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-493x5y ui-b6dno7 ui-1o7kk3e ui-1bcdmom ui-19aaqeu ui-1ypdohk"
    }
  }, e[4] = u) : u = e[4];
  const d = u[!!s << 0];
  let h, p;
  e[5] !== a ? (h = T => {
    T.button === 1 && (T.preventDefault(), a(T));
  }, p = T => {
    T.target === T.currentTarget && (T.key === "Enter" || T.key === " ") && (T.preventDefault(), a(T));
  }, e[5] = a, e[6] = h, e[7] = p) : (h = e[6], p = e[7]);
  let f;
  e[8] !== n.indicator ? (f = SO(Tup, {
    indicator: n.indicator
  }), e[8] = n.indicator, e[9] = f) : f = e[9];
  let g;
  e[10] !== n.name ? (g = SO("span", {
    className: "ui-euugli ui-1c4vz4f ui-s83m0k ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1fcty0u ui-1bcdmom ui-1wd3ewq ui-1pq7d6b",
    children: n.name
  }), e[10] = n.name, e[11] = g) : g = e[11];
  let _;
  e[12] !== n.model ? (_ = n.model ? SO(xup, {
    model: n.model
  }) : null, e[12] = n.model, e[13] = _) : _ = e[13];
  let b;
  e[14] !== _ || e[15] !== g ? (b = rGe("span", {
    className: "ui-78zum5 ui-euugli ui-193iq5w ui-ozqiw3 ui-1pha0wt ui-pkkfsy",
    children: [g, _]
  }), e[14] = _, e[15] = g, e[16] = b) : b = e[16];
  let y;
  e[17] !== n.status ? (y = SO(Eup, {
    status: n.status
  }), e[17] = n.status, e[18] = y) : y = e[18];
  let S;
  e[19] !== b || e[20] !== y ? (S = rGe("span", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-137clkk",
    children: [b, y]
  }), e[19] = b, e[20] = y, e[21] = S) : S = e[21];
  let k;
  e[22] !== r || e[23] !== n.actions || e[24] !== n.id ? (k = n.actions !== void 0 && n.actions.length > 0 ? SO("span", {
    className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-pkkfsy ui-493x5y ui-1n2onr6 ui-htitgo",
    children: n.actions.map(T => SO(Iup, {
      action: T,
      onClick: () => r?.(n.id, T.id)
    }, T.id))
  }) : null, e[22] = r, e[23] = n.actions, e[24] = n.id, e[25] = k) : k = e[25];
  let w;
  return e[26] !== a || e[27] !== n.id || e[28] !== S || e[29] !== k || e[30] !== l || e[31] !== c || e[32] !== d || e[33] !== h || e[34] !== p || e[35] !== f ? (w = rGe("div", {
    "data-subagent-task-nested-row": n.id,
    role: l,
    tabIndex: c,
    ...d,
    onClick: a,
    onAuxClick: h,
    onKeyDown: p,
    children: [f, S, k]
  }), e[26] = a, e[27] = n.id, e[28] = S, e[29] = k, e[30] = l, e[31] = c, e[32] = d, e[33] = h, e[34] = p, e[35] = f, e[36] = w) : w = e[36], w;
}
function OEa(t) {
  const e = y0n(49),
    {
      title: n,
      indicator: i,
      status: r,
      startupTip: s,
      model: o,
      environmentIcon: a,
      actions: l,
      nestedRows: c,
      clickable: u,
      onClick: d,
      onContextMenu: h,
      onActionClick: p,
      onNestedRowClick: f,
      onNestedRowActionClick: g
    } = t,
    _ = u === void 0 ? !0 : u;
  let b;
  e[0] !== l ? (b = l ?? [], e[0] = l, e[1] = b) : b = e[1];
  const y = b;
  let S;
  e[2] !== y ? (S = y.some(XpS), e[2] = y, e[3] = S) : S = e[3];
  const k = S,
    w = _ ? "button" : void 0,
    T = _ ? 0 : void 0;
  let I;
  e[4] !== _ ? (I = yn(qpS(_)), e[4] = _, e[5] = I) : I = e[5];
  let A, P, M;
  e[6] !== _ || e[7] !== d ? (A = Y => {
    _ && d?.(Y);
  }, P = Y => {
    _ && Y.button === 1 && (Y.preventDefault(), d?.(Y));
  }, M = Y => {
    Y.target === Y.currentTarget && _ && (Y.key === "Enter" || Y.key === " ") && (Y.preventDefault(), d?.(Y));
  }, e[6] = _, e[7] = d, e[8] = A, e[9] = P, e[10] = M) : (A = e[8], P = e[9], M = e[10]);
  let N;
  e[11] !== i ? (N = SO(Tup, {
    indicator: i
  }), e[11] = i, e[12] = N) : N = e[12];
  let O;
  e[13] !== n ? (O = SO("span", {
    className: "ui-euugli ui-1c4vz4f ui-s83m0k ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1fcty0u ui-1bcdmom ui-1wd3ewq ui-1pq7d6b",
    children: n
  }), e[13] = n, e[14] = O) : O = e[14];
  let U;
  e[15] !== o ? (U = o ? SO(xup, {
    model: o
  }) : null, e[15] = o, e[16] = U) : U = e[16];
  let j;
  e[17] !== a || e[18] !== O || e[19] !== U ? (j = rGe("div", {
    className: "ui-78zum5 ui-euugli ui-193iq5w ui-ozqiw3 ui-6s0dn4 ui-pkkfsy",
    children: [O, U, a]
  }), e[17] = a, e[18] = O, e[19] = U, e[20] = j) : j = e[20];
  let $;
  e[21] !== s || e[22] !== r ? ($ = SO(Eup, {
    startupTip: s,
    status: r
  }), e[21] = s, e[22] = r, e[23] = $) : $ = e[23];
  let H;
  e[24] !== j || e[25] !== $ ? (H = rGe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-137clkk",
    children: [j, $]
  }), e[24] = j, e[25] = $, e[26] = H) : H = e[26];
  let W;
  e[27] !== k || e[28] !== p || e[29] !== y ? (W = y.length > 0 ? SO("div", {
    "data-subagent-task-actions": k ? "inline" : "overlay",
    ...{
      0: {
        className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-qcrz7y ui-htitgo ui-493x5y ui-g31tg3 ui-10l6tqk ui-13vifvy ui-3m8u43"
      },
      1: {
        className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-qcrz7y ui-1n2onr6 ui-htitgo ui-493x5y ui-g31tg3"
      }
    }[!!k << 0],
    children: SO("div", {
      ...{
        0: {
          className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-19991ni ui-7pq1vu ui-1bt1wk1 ui-g01cxk ui-1ubc8sc ui-1euntei ui-8u565s ui-rk1pmx ui-eb3ovv"
        },
        1: {
          className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-19991ni ui-7pq1vu ui-1bt1wk1"
        }
      }[!!k << 0],
      children: y.map(Y => SO(Iup, {
        action: Y,
        onClick: () => p?.(Y.id)
      }, Y.id))
    })
  }) : null, e[27] = k, e[28] = p, e[29] = y, e[30] = W) : W = e[30];
  let z;
  e[31] !== N || e[32] !== H || e[33] !== W ? (z = rGe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-1cy8zhl ui-ehausa",
    children: [N, H, W]
  }), e[31] = N, e[32] = H, e[33] = W, e[34] = z) : z = e[34];
  let K;
  e[35] !== c || e[36] !== g || e[37] !== f ? (K = c !== void 0 && c.length > 0 ? SO("div", {
    className: "ui-6wyluh",
    children: c.map(Y => SO(YpS, {
      onActionClick: g,
      onClick: f,
      row: Y
    }, Y.id))
  }) : null, e[35] = c, e[36] = g, e[37] = f, e[38] = K) : K = e[38];
  let G;
  return e[39] !== h || e[40] !== z || e[41] !== K || e[42] !== w || e[43] !== T || e[44] !== I || e[45] !== A || e[46] !== P || e[47] !== M ? (G = SO("div", {
    "data-subagent-task-card": !0,
    className: "ui-78zum5 ui-dt5ytf ui-h8yej3 ui-9f619 ui-16qrkmw ui-124oym4 ui-hwpfco",
    children: rGe("div", {
      "data-subagent-task-card-header": !0,
      role: w,
      tabIndex: T,
      ...I,
      onClick: A,
      onAuxClick: P,
      onKeyDown: M,
      onContextMenu: h,
      children: [z, K]
    })
  }), e[39] = h, e[40] = z, e[41] = K, e[42] = w, e[43] = T, e[44] = I, e[45] = A, e[46] = P, e[47] = M, e[48] = G) : G = e[48], G;
}
function XpS(t) {
  return t.revealOnHover !== !0;
}
var Aup,
  Rup,
  sGe,
  Pup = L({
    "SubagentTaskCard.js"() {
      "use strict";

      E(), Za(), vae(), Jvi(), skt(), Aup = 1200, Rup = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, sGe = {
        header: {
          kVAEAm: "ui-1n2onr6",
          k1xSpc: "ui-78zum5",
          kXwgrk: "ui-dt5ytf",
          kB7OPa: "ui-9f619",
          $$css: !0
        },
        clickable: {
          kkrTdU: "ui-1ypdohk",
          $$css: !0
        },
        statusText: {
          k1xSpc: "ui-3nfvp2",
          kGNEyG: "ui-6s0dn4",
          k7Eaqz: "ui-euugli",
          kmuXW: "ui-2lah0s",
          kOIVth: "ui-pkkfsy",
          k63SB2: "ui-1fcty0u",
          kLWn49: "ui-1bcdmom",
          kGuDYH: "ui-1pq7d6b",
          $$css: !0
        },
        statusColorSecondary: {
          kMwMTN: "ui-19aaqeu",
          $$css: !0
        },
        statusColorLink: {
          kMwMTN: "ui-l1v4ol",
          kSiTet: "ui-iiclqw",
          $$css: !0
        },
        statusColorYellow: {
          kMwMTN: "ui-1izesbo",
          $$css: !0
        },
        modelHoverContent: {
          kLKAdn: "ui-f6zju3",
          kwRFfy: "ui-1fg0g13",
          kGO01o: "ui-cnij5n",
          kZCmMZ: "ui-1tajz9i",
          $$css: !0
        },
        modelMarkdown: {
          k1xSpc: "ui-1lliihq",
          k7Eaqz: "ui-euugli",
          ks0D6T: "ui-193iq5w",
          kGuDYH: "ui-1qlqyl8",
          kLWn49: "ui-15bjb6t",
          "--markdown-foreground": "ui-xnzb8u",
          kMwMTN: "ui-smg4zj",
          $$css: !0
        }
      };
    }
  }),
  Mup,
  QpS = L({
    "process-available-models.js"() {
      "use strict";

      E(), (function (t) {
        t[t.UNSPECIFIED = 0] = "UNSPECIFIED", t[t.STANDARD = 1] = "STANDARD", t[t.GRIND = 2] = "GRIND";
      })(Mup || (Mup = {}));
    }
  }),
  S0n,
  FEa = L({
    "types.js"() {
      "use strict";

      E(), S0n = {
        UNSPECIFIED: 0,
        ACCENT: 1,
        NEUTRAL: 2,
        SUCCESS: 3,
        WARN: 4,
        DANGER: 5
      };
    }
  });
function ZpS(t) {
  if (t.parameterType?.booleanParameter) return "boolean";
  if (t.parameterType?.enumParameter) return "enum";
}
function BEa(t) {
  let e;
  if (t.parameterType?.enumParameter) e = t.parameterType.enumParameter.values;else if (t.parameterType?.booleanParameter) e = t.parameterType.booleanParameter.values ?? Lup;else return [];
  return e.some(n => n.blockedByAdminAllowlist === !0) ? e.filter(n => n.blockedByAdminAllowlist !== !0) : e;
}
function oUr(t, e) {
  return t.parameterValues.length === e.length && t.parameterValues.every(n => e.find(i => i.id === n.id)?.value === n.value);
}
function Dup(t, e) {
  return BEa(t).some(n => n.value === e);
}
function Nup(t) {
  return BEa(t)[0]?.value;
}
function aUr(t, e) {
  return t.parameterValues.filter(n => e.some(i => i.id === n.id && i.value === n.value)).length;
}
var Lup,
  UEa = L({
    "param-matching.js"() {
      "use strict";

      E(), Lup = [{
        value: "false"
      }, {
        value: "true"
      }];
    }
  }),
  q5e,
  oGe,
  jEa,
  k0n,
  lUr,
  Oup,
  Fup,
  $Ea,
  Bup,
  Uup,
  JpS = L({
    "serving-tier.js"() {
      "use strict";

      E(), q5e = "speed", oGe = "fast", jEa = "default", k0n = "fast", lUr = t => t === q5e || t === oGe, Oup = t => t.id === q5e ? t.value === k0n : t.id === oGe && (t.value === "true" || t.value === k0n), Fup = t => t.id === q5e ? t.value === jEa || t.value === k0n : t.id === oGe && (t.value === "true" || t.value === "false" || t.value === k0n), $Ea = t => {
        const e = new Set();
        for (const i of t.variants) for (const r of i.parameterValues) e.add(r.id);
        if (e.has(oGe)) return oGe;
        if (e.has(q5e)) return q5e;
        const n = new Set(t.parameterDefinitions.map(i => i.id));
        if (n.has(oGe)) return oGe;
        if (n.has(q5e)) return q5e;
      }, Bup = t => {
        const e = new Set();
        for (const n of t.variants) for (const i of n.parameterValues) lUr(i.id) && e.add(i.id);
        return e;
      }, Uup = (t, e) => {
        const n = $Ea(t),
          i = e.find(a => a.id === oGe),
          r = e.find(a => a.id === q5e),
          s = i ?? r;
        if (n === void 0 || s === void 0) return e.map(a => ({
          id: a.id,
          value: a.value
        }));
        const o = Oup(s);
        return [...e.filter(a => !lUr(a.id)).map(a => ({
          id: a.id,
          value: a.value
        })), n === q5e ? {
          id: q5e,
          value: o ? k0n : jEa
        } : {
          id: oGe,
          value: o ? "true" : "false"
        }];
      };
    }
  });
function w0n(t, e) {
  const {
    variants: n
  } = t;
  if (n.length === 0) return;
  const i = e?.maxMode === !0,
    r = a => i ? a.isMaxMode === !0 : a.isMaxMode !== !0,
    s = a => i ? a.isDefaultMaxConfig === !0 : a.isDefaultNonMaxConfig === !0;
  return n.find(s) ?? n.find(r) ?? n[0];
}
var e_i = L({
  "get-default-variant.js"() {
    "use strict";

    E();
  }
});
function jup(t, e, n) {
  const i = t.find(s => s.name === e),
    r = i?.variants.find(s => oUr(s, n));
  return i && r ? {
    model: i,
    variant: r
  } : void 0;
}
function cUr(t, e, n, i) {
  const r = t.find(A => A.name === e);
  if (!r) return;
  const s = Uup(r, n),
    o = $Ea(r),
    a = Bup(r),
    l = w0n(r, {
      maxMode: i?.maxMode
    }),
    c = new Map((l?.parameterValues ?? []).map(A => [A.id, A.value])),
    u = new Map(r.parameterDefinitions.map(A => [A.id, A])),
    d = [],
    h = new Set(),
    p = [],
    f = [],
    g = [];
  for (const A of s) {
    const P = u.get(A.id);
    if (!P) {
      if (o !== void 0 && A.id === o) {
        d.push({
          id: A.id,
          value: A.value
        }), h.add(A.id);
        continue;
      }
      if (i?.forbidExtraParams) return;
      p.push(A.id);
      continue;
    }
    if (Dup(P, A.value) || Fup(A) && ZpS(P) === void 0) {
      d.push({
        id: A.id,
        value: A.value
      }), h.add(A.id);
      continue;
    }
    if (i?.disableParameterHealing) return;
    const M = c.get(A.id) ?? Nup(P);
    M !== void 0 && (d.push({
      id: A.id,
      value: M
    }), f.push(A.id), h.add(A.id));
  }
  const _ = r.variants.filter(A => d.every(P => A.parameterValues.some(M => M.id === P.id && M.value === P.value))),
    b = l?.parameterValues ?? [],
    y = _.length > 0 ? _.reduce((A, P) => {
      const M = aUr(P, b),
        N = aUr(A, b);
      return M > N || M === N && P === l ? P : A;
    }) : l,
    S = new Map((y?.parameterValues ?? []).map(A => [A.id, A.value]));
  for (const A of r.parameterDefinitions) {
    if (h.has(A.id) || lUr(A.id) && !a.has(A.id)) continue;
    if (i?.forbidMissingParams) return;
    const P = S.get(A.id) ?? Nup(A);
    P !== void 0 && (d.push({
      id: A.id,
      value: P
    }), g.push(A.id));
  }
  const k = r.variants.find(A => oUr(A, d));
  if (k) return {
    model: r,
    variant: k,
    explanation: $up({
      extraParams: p,
      healedParams: f,
      missingParams: g,
      variantChangedParams: []
    })
  };
  if (!l) return;
  const w = [],
    T = new Map(d.map(A => [A.id, A.value])),
    I = new Set([...f, ...g]);
  for (const A of l.parameterValues) {
    if (I.has(A.id)) continue;
    const P = T.get(A.id);
    P !== void 0 && P !== A.value && w.push(A.id);
  }
  return {
    model: r,
    variant: l,
    explanation: $up({
      extraParams: p,
      healedParams: f,
      missingParams: g,
      variantChangedParams: w
    })
  };
}
function $up({
  extraParams: t,
  healedParams: e,
  missingParams: n,
  variantChangedParams: i
}) {
  if (!(t.length === 0 && e.length === 0 && n.length === 0 && i.length === 0)) return {
    ...(t.length > 0 ? {
      extraParams: t
    } : void 0),
    ...(e.length > 0 ? {
      healedParams: e
    } : void 0),
    ...(n.length > 0 ? {
      missingParams: n
    } : void 0),
    ...(i.length > 0 ? {
      variantChangedParams: i
    } : void 0)
  };
}
var t_i = L({
  "find-model-variant.js"() {
    "use strict";

    E(), UEa(), JpS(), e_i();
  }
});
function C0n(t, e) {
  return t.supportsNonMaxMode === !1 || e?.isMaxMode === !0;
}
function Hup(t, e) {
  return e ? !0 : t.supportsNonMaxMode === !1 ? !1 : t.variants.length === 0 || t.variants.some(n => n.isMaxMode !== !0);
}
var n_i = L({
    "mode.js"() {
      "use strict";

      E();
    }
  }),
  emS = L({
    "cloud-max-mode.js"() {
      "use strict";

      E(), t_i(), n_i();
    }
  });
function Wup(t, e, n) {
  const i = t.find(o => o.name === e.modelId);
  if (!i) return {
    kind: "fallback",
    modelId: e.modelId
  };
  const s = cUr([i], i.name, e.parameters ?? [], {
    maxMode: n?.maxMode
  })?.variant.legacySlug?.trim();
  return s ? {
    kind: "legacy",
    modelId: e.modelId,
    value: s
  } : {
    kind: "fallback",
    modelId: e.modelId
  };
}
var Gup = L({
  "hook-model-name.js"() {
    "use strict";

    E(), t_i();
  }
});
function qup(t, e) {
  if (e.length === 0) return `${t}[]`;
  const n = e.map(i => `${i.id}=${i.value}`).join(",");
  return `${t}[${n}]`;
}
function zup(t) {
  const e = t.indexOf("["),
    n = t.lastIndexOf("]");
  if (e <= 0 || n !== t.length - 1 || n <= e) return {
    ok: !1,
    error: 'invalid variant string representation; expected "modelId[]" or "modelId[param=value,...]"'
  };
  const i = t.slice(0, e),
    r = t.slice(e + 1, n);
  if (r === "") return {
    ok: !0,
    modelId: i,
    parameterValues: []
  };
  const s = [];
  for (const o of r.split(",")) {
    const a = o.indexOf("=");
    if (a <= 0 || a !== o.lastIndexOf("=") || a === o.length - 1) return {
      ok: !1,
      error: 'invalid parameter segment in variant string representation; expected "id=value"'
    };
    const l = o.slice(0, a),
      c = o.slice(a + 1);
    if (l.length === 0 || c.length === 0) return {
      ok: !1,
      error: 'invalid parameter segment in variant string representation; expected non-empty "id=value"'
    };
    s.push({
      id: l,
      value: c
    });
  }
  return {
    ok: !0,
    modelId: i,
    parameterValues: s
  };
}
var Vup = L({
  "model-id-params-string.js"() {
    "use strict";

    E();
  }
});
function HEa(t) {
  return t?.split(",")[0]?.trim() ?? "";
}
function WEa(t, e, n) {
  const i = t.variants.filter(a => a.legacySlug === e);
  if (i.length <= 1) return i[0];
  const r = n === void 0 ? [] : i.filter(a => a.isMaxMode === !0 === n),
    s = r.length > 0 ? r : i,
    o = n === void 0 ? s : tmS(t, s, n);
  return o.length === 1 ? o[0] : o.find(a => a.isDefaultNonMaxConfig === !0) ?? o.find(a => a.isDefaultMaxConfig === !0) ?? o[0];
}
function tmS(t, e, n) {
  const i = w0n(t, {
    maxMode: n
  });
  if (i === void 0) return e;
  const r = new Map(i.parameterValues.map(({
      id: a,
      value: l
    }) => [a, l])),
    s = e.map(a => a.parameterValues.filter(({
      id: l,
      value: c
    }) => r.get(l) === c).length),
    o = Math.max(...s);
  return e.filter((a, l) => s[l] === o);
}
function Kup(t, e, n) {
  const i = HEa(e);
  if (i) for (const r of t) {
    const s = WEa(r, i, n?.maxMode);
    if (s) return {
      modelId: r.name,
      parameters: [...s.parameterValues]
    };
    if (r.name === i || r.legacySlugs?.includes(i) || r.idAliases?.includes(i)) return {
      modelId: r.name,
      parameters: []
    };
  }
}
var GEa = L({
  "model-name-selection.js"() {
    "use strict";

    E(), e_i();
  }
});
function Yup(t, e) {
  const n = BEa(t);
  if (n.length === 0) return e;
  const i = n.findIndex(s => s.value === e);
  return n[i < 0 ? 0 : (i + 1) % n.length]?.value ?? e;
}
function nmS(t, e) {
  if (e.length === 0) return [];
  const n = new Map(t.map(r => [r.id, r])),
    i = [];
  for (const r of e) {
    const s = n.get(r.id);
    !s || !Dup(s, r.value) || i.push(r);
  }
  return i;
}
function imS(t, e, n) {
  if (t.parameterDefinitions.length === 0) return [...e];
  const i = cUr([t], t.name, e, {
    maxMode: n?.maxMode
  });
  return i ? [...i.variant.parameterValues] : nmS(t.parameterDefinitions, e);
}
var qEa = L({
  "params.js"() {
    "use strict";

    E(), t_i(), UEa();
  }
});
function rmS(t, e) {
  const n = t.findIndex(r => r.id === e.id);
  if (n < 0) return [...t, e];
  const i = t.slice();
  return i[n] = e, i;
}
function zEa(t, e) {
  return {
    model: t,
    variant: e,
    parameters: e.parameterValues,
    requiresMaxMode: C0n(t, e)
  };
}
function smS(t, e, n, i) {
  if (t.variants.length === 0) return;
  const r = rmS(e, n),
    s = t.variants.find(l => oUr(l, r));
  if (s) return zEa(t, s);
  const o = t.variants.filter(l => l.parameterValues.some(c => c.id === n.id && c.value === n.value));
  if (o.length > 0) {
    const l = w0n(t, {
        maxMode: i?.currentMaxMode
      })?.parameterValues ?? [],
      c = o.map(u => ({
        v: u,
        score: aUr(u, r),
        tie: aUr(u, l)
      })).reduce((u, d) => d.score > u.score || d.score === u.score && d.tie > u.tie ? d : u);
    return zEa(t, c.v);
  }
  const a = w0n(t, {
    maxMode: i?.currentMaxMode
  });
  return a ? zEa(t, a) : void 0;
}
function omS(t, e, n) {
  if (t.variants.length === 0 || !n && t.supportsNonMaxMode === !1) return;
  const i = t.variants.find(o => oUr(o, e)),
    s = i !== void 0 && i.isMaxMode === !0 === n ? i : w0n(t, {
      maxMode: n
    });
  if (s && !(!n && s.isMaxMode === !0)) return {
    model: t,
    variant: s,
    parameters: s.parameterValues
  };
}
var Xup = L({
    "solve.js"() {
      "use strict";

      E(), e_i(), UEa(), n_i();
    }
  }),
  VEa = L({
    "index.js"() {
      "use strict";

      E(), QpS(), FEa(), t_i(), e_i(), emS(), Gup(), n_i(), Vup(), GEa(), qEa(), Xup();
    }
  });
function T0n(t, e) {
  return jup([t], t.name, e)?.variant;
}
function E0n(t, e, n) {
  return cUr([t], t.name, e, {
    maxMode: n
  })?.variant;
}
function _we(t, e, n) {
  return imS(t, e, {
    maxMode: n
  });
}
function I0n(t, e, n) {
  if (t.variants.length !== 0) return E0n(t, e, n);
}
function x0n(t, e) {
  return w0n(t, e === void 0 ? void 0 : {
    maxMode: e
  });
}
function KEa(t, e) {
  const n = x0n(t, e);
  return n || {
    displayName: t.inputboxShortModelName ?? t.clientDisplayName ?? t.name,
    parameterValues: [],
    isMaxMode: !1,
    isDefaultNonMaxConfig: !0,
    isDefaultMaxConfig: !1
  };
}
function Qup(t, e, n, i, r) {
  const s = jup([t], t.name, e)?.variant,
    o = s !== void 0 && C0n(t, s),
    a = c => c || r && !o,
    l = smS(t, e, {
      id: n,
      value: i
    }, {
      currentMaxMode: r
    });
  if (!l) {
    const c = x0n(t, r) ?? t.variants[0];
    return {
      variant: c,
      maxMode: a(C0n(t, c)),
      parameters: c.parameterValues
    };
  }
  return {
    variant: l.variant,
    maxMode: a(l.requiresMaxMode),
    parameters: [...l.parameters]
  };
}
function YEa(t, e, n) {
  if (t.variants.length === 0) return;
  const i = omS(t, e, n);
  if (i) return {
    variant: i.variant,
    maxMode: n,
    parameters: [...i.parameters]
  };
  if (n) {
    const o = t.variants[0];
    return o ? {
      variant: o,
      maxMode: !0,
      parameters: o.parameterValues
    } : void 0;
  }
  const s = T0n(t, e) ?? x0n(t, !0) ?? t.variants[0];
  if (s) return {
    variant: s,
    maxMode: !0,
    parameters: s.parameterValues
  };
}
function XEa(t, e) {
  const n = cUr([t], t.name, e);
  return n ? C0n(t, n.variant) : t.supportsNonMaxMode === !1;
}
function A0n(t, e, n) {
  const i = e.find(s => s.name === t.modelId);
  return i ? I0n(i, t.parameters, n)?.displayName ?? i.clientDisplayName ?? i.name : t.modelId;
}
function R0n(t, e, n) {
  const i = e.find(s => s.name === t.modelId);
  if (!i) return t.modelId;
  const r = I0n(i, t.parameters, n);
  return r?.displayNameOutsidePicker ?? r?.displayName ?? i.inputboxShortModelName ?? i.clientDisplayName ?? i.name;
}
function AHt(t) {
  return t.clientDisplayName ?? t.name;
}
function RHt(t, e) {
  const n = e.find(i => i.name === t.modelId);
  return n ? AHt(n) : t.modelId;
}
var z5e = L({
  "variantSolver.js"() {
    "use strict";

    E(), VEa(), t_i(), qEa(), e_i(), n_i(), Xup();
  }
});
function Zup(t) {
  const e = t?.trim();
  return !e || /^(self|unspecified)$/i.test(e) ? void 0 : e;
}
function Jup(t) {
  return t.resumeTargetSubagentId !== void 0 ? t.subagentModelName : t.bestOfNModelName !== void 0 ? t.bestOfNModelName : t.taskParamModelName ?? t.subagentModelName;
}
function edp(t, e, n) {
  const i = Kup(e, t);
  return i ? A0n(i, [...e], n) : QEa(HEa(t));
}
function QEa(t) {
  return t.replace(/[\\`*_{}[\]()<>&!~:|#]/g, "\\$&").replace(/^([-+])/, "\\$1").replace(/^(\d+)([.)])/, "$1\\$2");
}
function amS(t) {
  return (uUr[t.trim()] ?? t).trim().toLowerCase().replaceAll("_", "-");
}
function ZEa(t) {
  const e = t.subagentType?.trim(),
    n = t.subagentName?.trim();
  return e === "custom" ? n || e : e && e.toLowerCase() !== "unspecified" ? uUr[e] ?? e : n || void 0;
}
function lmS(t) {
  const e = t.trim(),
    n = uUr[e] ?? e;
  return n === "computerUse" ? "Computer Use" : n === "explore" ? "Explorer" : QEa(n.replace(/([a-z])([A-Z])/g, "$1-$2").split(/[-_]/).filter(Boolean).map(i => i.charAt(0).toUpperCase() + i.slice(1).toLowerCase()).join(" "));
}
function JEa(t) {
  const e = t.subagentTypeName?.trim();
  if (!e) return {
    label: t.modelLabel,
    hoverText: ""
  };
  const n = amS(e);
  if (ndp.has(n)) return {
    label: "",
    hoverText: ""
  };
  const i = t.customAgentModelName?.trim().toLowerCase(),
    r = i !== void 0 && i !== "" && i !== "inherit",
    s = tdp.has(n) && !(n === "explore" && t.exploreModelOverrideMode === "inherit");
  let o;
  t.isCustomSubagentType === !0 ? o = r : t.isCustomSubagentType === !1 ? o = s : t.customAgentModelName !== void 0 ? o = r : o = s;
  const a = lmS(e);
  return o ? {
    label: a,
    hoverText: t.modelLabel
  } : {
    label: t.modelLabel,
    hoverText: a
  };
}
var tdp,
  ndp,
  uUr,
  idp = L({
    "subagent-task-model-display.js"() {
      "use strict";

      E(), VEa(), z5e(), GEa(), tdp = new Set(["explore", "computeruse", "videoreview", "watchvideo", "browser-use", "pastconversationexplorer"]), ndp = new Set(["bugbot", "security-review"]), uUr = {
        mediaReview: "videoReview",
        bash: "shell",
        browserUse: "browser-use"
      };
    }
  });
function eIa(t) {
  return t === rdp ? nIa : void 0;
}
function tIa(t) {
  if (t.currentStep) return t.currentStep;
  const e = t.emptyActiveStatus ?? eIa(t.subagentTypeName) ?? dUr,
    n = t.currentActionLabel;
  return n && n !== dUr ? n : e;
}
var dUr,
  nIa,
  rdp,
  sdp = L({
    "subagent-task-status-line.js"() {
      "use strict";

      E(), dUr = "Planning next moves", nIa = "Reviewing attached video", rdp = "watchVideo";
    }
  });
import { jsx as odp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as cmS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function iIa(t) {
  const e = cmS(9);
  let n, i, r;
  e[0] !== t ? ({
    size: i,
    title: r,
    ...n
  } = t, e[0] = t, e[1] = n, e[2] = i, e[3] = r) : (n = e[1], i = e[2], r = e[3]);
  const s = i === void 0 ? 16 : i,
    o = r === void 0 ? "MCP" : r;
  let a;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (a = odp("path", {
    d: "M8.14922 7.23212e-05C8.90477 7.23212e-05 9.5344 0.269914 10.0381 0.809596C10.3619 1.09743 10.5778 1.43923 10.6857 1.83499C10.8296 2.23076 10.8656 2.62653 10.7937 3.02229C11.2254 2.98632 11.6392 3.04028 12.0349 3.1842C12.4307 3.29214 12.7905 3.49002 13.1143 3.77785V3.83182C13.3661 4.04769 13.564 4.31753 13.7079 4.64134C13.8519 4.96515 13.9238 5.30695 13.9238 5.66674C13.9238 6.02653 13.8519 6.36833 13.7079 6.69214C13.564 7.01595 13.3661 7.30378 13.1143 7.55563L7.60953 13.0064V13.1144L8.74287 14.3017C8.81482 14.3376 8.8508 14.3916 8.8508 14.4636C8.88678 14.5355 8.90477 14.6075 8.90477 14.6794C8.90477 14.7514 8.88678 14.8234 8.8508 14.8953C8.8508 14.9313 8.79683 15.0032 8.6889 15.1112C8.61694 15.1831 8.509 15.2191 8.36509 15.2191C8.22117 15.2191 8.09525 15.1652 7.98731 15.0572L6.85398 13.9239C6.74604 13.8159 6.65609 13.69 6.58414 13.5461C6.51218 13.4022 6.4762 13.2583 6.4762 13.1144C6.4762 12.9345 6.51218 12.7726 6.58414 12.6286C6.65609 12.4487 6.74604 12.3048 6.85398 12.1969L12.3587 6.80007C12.5027 6.65616 12.6106 6.49425 12.6825 6.31436C12.7905 6.09848 12.8445 5.88261 12.8445 5.66674C12.8445 5.45087 12.7905 5.25298 12.6825 5.07309C12.6106 4.85722 12.5027 4.67732 12.3587 4.53341C12.0349 4.2096 11.6392 4.04769 11.1714 4.04769C10.7397 4.04769 10.3619 4.2096 10.0381 4.53341L5.4508 9.01277C5.34287 9.12071 5.21694 9.17468 5.07303 9.17468C4.92911 9.17468 4.82117 9.1387 4.74922 9.06674C4.67726 8.99478 4.62329 8.92282 4.58731 8.85087C4.55133 8.77891 4.53334 8.72494 4.53334 8.68896C4.53334 8.617 4.55133 8.54505 4.58731 8.47309C4.62329 8.40113 4.65927 8.34716 4.69525 8.31118L9.28255 3.77785C9.42646 3.63393 9.5344 3.47203 9.60636 3.29214C9.7143 3.07626 9.76826 2.86039 9.76826 2.64452C9.76826 2.42864 9.7143 2.23076 9.60636 2.05087C9.5344 1.87097 9.42646 1.70907 9.28255 1.56515C8.95874 1.24134 8.58096 1.07944 8.14922 1.07944C7.71747 1.07944 7.33969 1.24134 7.01588 1.56515L0.91747 7.50166C0.809533 7.6096 0.683608 7.66356 0.539692 7.66356C0.395777 7.66356 0.28784 7.62759 0.215883 7.55563C0.143925 7.48367 0.0899567 7.41171 0.0539779 7.33976C0.0179991 7.2678 9.61786e-06 7.19584 9.61786e-06 7.12388C9.61786e-06 7.05192 0.0179991 6.99796 0.0539779 6.96198C0.0899567 6.89002 0.125936 6.81806 0.161914 6.7461L6.26033 0.809596C6.80001 0.269914 7.42964 7.23212e-05 8.14922 7.23212e-05ZM8.14922 2.10483C8.29313 2.10483 8.40107 2.1588 8.47303 2.26674C8.58096 2.3387 8.63493 2.41065 8.63493 2.48261C8.67091 2.51859 8.6889 2.57256 8.6889 2.64452C8.6889 2.71647 8.67091 2.78843 8.63493 2.86039C8.63493 2.93235 8.59895 2.98632 8.52699 3.02229L4.04763 7.44769C3.86773 7.59161 3.74181 7.7715 3.66985 7.98737C3.59789 8.16727 3.56191 8.36515 3.56191 8.58102C3.56191 8.7969 3.59789 8.99478 3.66985 9.17468C3.74181 9.35457 3.86773 9.51647 4.04763 9.66039C4.37144 9.9842 4.74922 10.1461 5.18096 10.1461C5.61271 10.1461 5.99049 9.9842 6.3143 9.66039L10.7937 5.28896C10.9016 5.18102 11.0275 5.12706 11.1714 5.12706C11.3513 5.12706 11.4773 5.16303 11.5492 5.23499C11.6212 5.30695 11.6572 5.37891 11.6572 5.45087C11.6931 5.52282 11.7111 5.59478 11.7111 5.66674C11.7111 5.7387 11.6931 5.81065 11.6572 5.88261C11.6572 5.91859 11.6392 5.95457 11.6032 5.99055L7.06985 10.4159C6.53017 10.9556 5.88255 11.2255 5.12699 11.2255C4.40742 11.2255 3.79578 10.9556 3.29207 10.4159C3.04022 10.2001 2.84234 9.93023 2.69842 9.60642C2.55451 9.24663 2.48255 8.90483 2.48255 8.58102C2.48255 8.22124 2.55451 7.87944 2.69842 7.55563C2.84234 7.23182 3.04022 6.94399 3.29207 6.69214L7.77144 2.26674C7.87937 2.1588 8.0053 2.10483 8.14922 2.10483Z",
    fill: "currentColor"
  }), e[4] = a) : a = e[4];
  let l;
  return e[5] !== n || e[6] !== s || e[7] !== o ? (l = odp("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 14 16",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), e[5] = n, e[6] = s, e[7] = o, e[8] = l) : l = e[8], l;
}
var rIa = L({
  "MCPIcon.js"() {
    "use strict";

    E();
  }
});
function umS(t) {
  if (t.startsWith("https://www.google.com/s2/favicons?")) try {
    const e = new URL(t);
    if (e.hostname !== "www.google.com" || e.pathname !== "/s2/favicons") return;
    const n = e.searchParams.get("sz");
    if (!n) return;
    const i = Number(n);
    return Number.isFinite(i) ? i : void 0;
  } catch {
    return;
  }
}
function i_i(t) {
  if (!t.src) return !1;
  const e = umS(t.src);
  return e === void 0 || e < adp ? !1 : t.naturalWidth <= sIa && t.naturalHeight <= sIa;
}
var adp,
  sIa,
  hUr = L({
    "google-favicon-fallback.js"() {
      "use strict";

      E(), adp = 32, sIa = 16;
    }
  });
import { jsx as ldp } from "./react-runtime/react/esm-jsx-runtime-production.js";