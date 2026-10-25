function Cru(e) {
  const t = s7t(4),
    {
      indicator: n
    } = e;
  let i;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (i = {
    0: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-w4jnvo ui-uve7l6 ui-1e7ydrk"
    },
    1: {
      className: "ui-78zum5 ui-6s0dn4 ui-l56j7k ui-2lah0s ui-w4jnvo ui-uve7l6 ui-1e7ydrk ui-190dgpg"
    }
  }, t[0] = i) : i = t[0];
  const r = i[(n.dimmed === !0) << 0];
  let s;
  return t[1] !== n.node || t[2] !== r ? (s = FD("span", {
    "aria-hidden": !0,
    ...r,
    children: n.node
  }), t[1] = n.node, t[2] = r, t[3] = s) : s = t[3], s;
}
function Tru(e) {
  const t = s7t(13),
    {
      status: n,
      startupTip: i
    } = e;
  let r;
  t[0] !== n.color ? (r = Pn(_Pe.statusText, jZf(n.color)), t[0] = n.color, t[1] = r) : r = t[1];
  const s = n.shimmer === !0;
  let o;
  t[2] !== n.text || t[3] !== s ? (o = FD(sJe, {
    minHoldMs: Aru,
    shimmer: s,
    size: "inherit",
    text: n.text,
    textKey: n.text
  }), t[2] = n.text, t[3] = s, t[4] = o) : o = t[4];
  let a;
  t[5] !== r || t[6] !== o ? (a = FD("span", {
    ...r,
    children: o
  }), t[5] = r, t[6] = o, t[7] = a) : a = t[7];
  let c;
  t[8] !== i ? (c = i !== void 0 && i.length > 0 ? FD("span", {
    className: "ui-euugli ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1bcdmom ui-1e4uaio ui-1pq7d6b",
    children: (() => {
      let u = 0;
      return i.map(h => {
        const p = `${u}:${h.text}`;
        return u = u + h.text.length, FD("span", {
          ...{
            0: {},
            1: {
              className: "ui-1izesbo"
            }
          }[!!h.isSlashCommand << 0],
          children: h.text
        }, p);
      });
    })()
  }) : null, t[8] = i, t[9] = c) : c = t[9];
  let l;
  return t[10] !== a || t[11] !== c ? (l = vPe("span", {
    className: "ui-3nfvp2 ui-euugli ui-193iq5w ui-6s0dn4 ui-11twubx",
    children: [a, c]
  }), t[10] = a, t[11] = c, t[12] = l) : l = t[12], l;
}
function Eru(e) {
  const t = s7t(8),
    {
      action: n,
      onClick: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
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
  }, t[0] = r) : r = t[0];
  const s = r[(n.variant === "accent") << 1 | (n.variant === "warning") << 0];
  let o;
  t[1] !== i ? (o = c => {
    c.stopPropagation(), i?.();
  }, t[1] = i, t[2] = o) : o = t[2];
  let a;
  return t[3] !== n.id || t[4] !== n.label || t[5] !== s || t[6] !== o ? (a = FD("button", {
    "data-subagent-task-action": n.id,
    type: "button",
    ...s,
    onClick: o,
    onAuxClick: VZf,
    children: n.label
  }), t[3] = n.id, t[4] = n.label, t[5] = s, t[6] = o, t[7] = a) : a = t[7], a;
}
function VZf(e) {
  return e.stopPropagation();
}
function Iru(e) {
  const t = s7t(7),
    {
      model: n
    } = e;
  let i;
  t[0] !== n.label ? (i = FD("span", {
    "data-subagent-task-model": !0,
    className: "ui-3nfvp2 ui-euugli ui-1c4vz4f ui-5wqa0o ui-dl72j9 ui-1pha0wt ui-1fcty0u ui-1bcdmom ui-1pq7d6b ui-b3r6kr",
    children: FD(R2, {
      singleLine: !0,
      stylexStyles: _Pe.modelMarkdown,
      children: n.label
    })
  }), t[0] = n.label, t[1] = i) : i = t[1];
  const r = i,
    s = (n.hoverSubagentLabel?.trim().length ?? 0) > 0 || (n.hoverModelName?.trim().length ?? 0) > 0 || n.onEdit !== void 0;
  if (n.disableHover === !0 || !s) return r;
  let o;
  t[2] !== n ? (o = c => vPe("span", {
    "data-subagent-task-model-hover-card": !0,
    className: "ui-78zum5 ui-6s0dn4 ui-ehausa ui-uxw1ft ui-1pq7d6b ui-1bcdmom",
    children: [vPe("span", {
      className: "ui-3nfvp2 ui-6s0dn4 ui-11twubx",
      children: [n.hoverSubagentLabel ? FD("span", {
        className: "ui-1wd3ewq",
        children: n.hoverSubagentLabel
      }) : null, FD(R2, {
        stylexStyles: _Pe.modelMarkdown,
        children: n.hoverModelName
      })]
    }), n.onEdit ? FD("button", {
      type: "button",
      className: "ui-c342km ui-ng3xce ui-jbqb8w ui-l1v4ol ui-549hx6 ui-1ypdohk ui-jb2p0i ui-1qlqyl8 ui-1pd3egz ui-15bjb6t ui-1ghz6dp ui-1717udv",
      onClick: l => {
        l.preventDefault(), l.stopPropagation(), n.onEdit?.(), c();
      },
      onAuxClick: qZf,
      children: "Edit"
    }) : null]
  }), t[2] = n, t[3] = o) : o = t[3];
  let a;
  return t[4] !== o || t[5] !== r ? (a = FD(NDe, {
    closeDelay: 200,
    content: o,
    contentStyle: _Pe.modelHoverContent,
    offset: 4,
    placement: "top",
    width: "max-content",
    children: r
  }), t[4] = o, t[5] = r, t[6] = a) : a = t[6], a;
}
function qZf(e) {
  return e.stopPropagation();
}
function zZf(e) {
  const t = s7t(37),
    {
      row: n,
      onClick: i,
      onActionClick: r
    } = e,
    s = n.clickable !== !1;
  let o;
  t[0] !== s || t[1] !== i || t[2] !== n.id ? (o = M => {
    M.stopPropagation(), s && i?.(n.id, M);
  }, t[0] = s, t[1] = i, t[2] = n.id, t[3] = o) : o = t[3];
  const a = o,
    c = s ? "button" : void 0,
    l = s ? 0 : void 0;
  let u;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-493x5y ui-b6dno7 ui-1o7kk3e ui-1bcdmom ui-19aaqeu"
    },
    1: {
      className: "ui-78zum5 ui-1cy8zhl ui-ehausa ui-493x5y ui-b6dno7 ui-1o7kk3e ui-1bcdmom ui-19aaqeu ui-1ypdohk"
    }
  }, t[4] = u) : u = t[4];
  const h = u[!!s << 0];
  let p, g;
  t[5] !== a ? (p = M => {
    M.button === 1 && (M.preventDefault(), a(M));
  }, g = M => {
    M.target === M.currentTarget && (M.key === "Enter" || M.key === " ") && (M.preventDefault(), a(M));
  }, t[5] = a, t[6] = p, t[7] = g) : (p = t[6], g = t[7]);
  let f;
  t[8] !== n.indicator ? (f = FD(Cru, {
    indicator: n.indicator
  }), t[8] = n.indicator, t[9] = f) : f = t[9];
  let v;
  t[10] !== n.name ? (v = FD("span", {
    className: "ui-euugli ui-1c4vz4f ui-s83m0k ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1fcty0u ui-1bcdmom ui-1wd3ewq ui-1pq7d6b",
    children: n.name
  }), t[10] = n.name, t[11] = v) : v = t[11];
  let b;
  t[12] !== n.model ? (b = n.model ? FD(Iru, {
    model: n.model
  }) : null, t[12] = n.model, t[13] = b) : b = t[13];
  let y;
  t[14] !== b || t[15] !== v ? (y = vPe("span", {
    className: "ui-78zum5 ui-euugli ui-193iq5w ui-ozqiw3 ui-1pha0wt ui-pkkfsy",
    children: [v, b]
  }), t[14] = b, t[15] = v, t[16] = y) : y = t[16];
  let w;
  t[17] !== n.status ? (w = FD(Tru, {
    status: n.status
  }), t[17] = n.status, t[18] = w) : w = t[18];
  let E;
  t[19] !== y || t[20] !== w ? (E = vPe("span", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-137clkk",
    children: [y, w]
  }), t[19] = y, t[20] = w, t[21] = E) : E = t[21];
  let x;
  t[22] !== r || t[23] !== n.actions || t[24] !== n.id ? (x = n.actions !== void 0 && n.actions.length > 0 ? FD("span", {
    className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-pkkfsy ui-493x5y ui-1n2onr6 ui-htitgo",
    children: n.actions.map(M => FD(Eru, {
      action: M,
      onClick: () => r?.(n.id, M.id)
    }, M.id))
  }) : null, t[22] = r, t[23] = n.actions, t[24] = n.id, t[25] = x) : x = t[25];
  let A;
  return t[26] !== a || t[27] !== n.id || t[28] !== E || t[29] !== x || t[30] !== c || t[31] !== l || t[32] !== h || t[33] !== p || t[34] !== g || t[35] !== f ? (A = vPe("div", {
    "data-subagent-task-nested-row": n.id,
    role: c,
    tabIndex: l,
    ...h,
    onClick: a,
    onAuxClick: p,
    onKeyDown: g,
    children: [f, E, x]
  }), t[26] = a, t[27] = n.id, t[28] = E, t[29] = x, t[30] = c, t[31] = l, t[32] = h, t[33] = p, t[34] = g, t[35] = f, t[36] = A) : A = t[36], A;
}
function xru(e) {
  const t = s7t(49),
    {
      title: n,
      indicator: i,
      status: r,
      startupTip: s,
      model: o,
      environmentIcon: a,
      actions: c,
      nestedRows: l,
      clickable: u,
      onClick: h,
      onContextMenu: p,
      onActionClick: g,
      onNestedRowClick: f,
      onNestedRowActionClick: v
    } = e,
    b = u === void 0 ? !0 : u;
  let y;
  t[0] !== c ? (y = c ?? [], t[0] = c, t[1] = y) : y = t[1];
  const w = y;
  let E;
  t[2] !== w ? (E = w.some(KZf), t[2] = w, t[3] = E) : E = t[3];
  const x = E,
    A = b ? "button" : void 0,
    M = b ? 0 : void 0;
  let D;
  t[4] !== b ? (D = Pn(GZf(b)), t[4] = b, t[5] = D) : D = t[5];
  let L, O, F;
  t[6] !== b || t[7] !== h ? (L = Q => {
    b && h?.(Q);
  }, O = Q => {
    b && Q.button === 1 && (Q.preventDefault(), h?.(Q));
  }, F = Q => {
    Q.target === Q.currentTarget && b && (Q.key === "Enter" || Q.key === " ") && (Q.preventDefault(), h?.(Q));
  }, t[6] = b, t[7] = h, t[8] = L, t[9] = O, t[10] = F) : (L = t[8], O = t[9], F = t[10]);
  let H;
  t[11] !== i ? (H = FD(Cru, {
    indicator: i
  }), t[11] = i, t[12] = H) : H = t[12];
  let B;
  t[13] !== n ? (B = FD("span", {
    className: "ui-euugli ui-1c4vz4f ui-s83m0k ui-b3r6kr ui-lyipyv ui-uxw1ft ui-1fcty0u ui-1bcdmom ui-1wd3ewq ui-1pq7d6b",
    children: n
  }), t[13] = n, t[14] = B) : B = t[14];
  let G;
  t[15] !== o ? (G = o ? FD(Iru, {
    model: o
  }) : null, t[15] = o, t[16] = G) : G = t[16];
  let j;
  t[17] !== a || t[18] !== B || t[19] !== G ? (j = vPe("div", {
    className: "ui-78zum5 ui-euugli ui-193iq5w ui-ozqiw3 ui-6s0dn4 ui-pkkfsy",
    children: [B, G, a]
  }), t[17] = a, t[18] = B, t[19] = G, t[20] = j) : j = t[20];
  let q;
  t[21] !== s || t[22] !== r ? (q = FD(Tru, {
    startupTip: s,
    status: r
  }), t[21] = s, t[22] = r, t[23] = q) : q = t[23];
  let z;
  t[24] !== j || t[25] !== q ? (z = vPe("div", {
    className: "ui-78zum5 ui-dt5ytf ui-euugli ui-1iyjqo2 ui-s83m0k ui-1r8uery ui-137clkk",
    children: [j, q]
  }), t[24] = j, t[25] = q, t[26] = z) : z = t[26];
  let Y;
  t[27] !== x || t[28] !== g || t[29] !== w ? (Y = w.length > 0 ? FD("div", {
    "data-subagent-task-actions": x ? "inline" : "overlay",
    ...{
      0: {
        className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-qcrz7y ui-htitgo ui-493x5y ui-g31tg3 ui-10l6tqk ui-13vifvy ui-3m8u43"
      },
      1: {
        className: "ui-78zum5 ui-2lah0s ui-6s0dn4 ui-qcrz7y ui-1n2onr6 ui-htitgo ui-493x5y ui-g31tg3"
      }
    }[!!x << 0],
    children: FD("div", {
      ...{
        0: {
          className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-19991ni ui-7pq1vu ui-1bt1wk1 ui-g01cxk ui-1ubc8sc ui-1euntei ui-8u565s ui-rk1pmx ui-eb3ovv"
        },
        1: {
          className: "ui-78zum5 ui-6s0dn4 ui-13a6bvl ui-pkkfsy ui-19991ni ui-7pq1vu ui-1bt1wk1"
        }
      }[!!x << 0],
      children: w.map(Q => FD(Eru, {
        action: Q,
        onClick: () => g?.(Q.id)
      }, Q.id))
    })
  }) : null, t[27] = x, t[28] = g, t[29] = w, t[30] = Y) : Y = t[30];
  let Z;
  t[31] !== H || t[32] !== z || t[33] !== Y ? (Z = vPe("div", {
    className: "ui-1n2onr6 ui-78zum5 ui-1cy8zhl ui-ehausa",
    children: [H, z, Y]
  }), t[31] = H, t[32] = z, t[33] = Y, t[34] = Z) : Z = t[34];
  let X;
  t[35] !== l || t[36] !== v || t[37] !== f ? (X = l !== void 0 && l.length > 0 ? FD("div", {
    className: "ui-6wyluh",
    children: l.map(Q => FD(zZf, {
      onActionClick: v,
      onClick: f,
      row: Q
    }, Q.id))
  }) : null, t[35] = l, t[36] = v, t[37] = f, t[38] = X) : X = t[38];
  let K;
  return t[39] !== p || t[40] !== Z || t[41] !== X || t[42] !== A || t[43] !== M || t[44] !== D || t[45] !== L || t[46] !== O || t[47] !== F ? (K = FD("div", {
    "data-subagent-task-card": !0,
    className: "ui-78zum5 ui-dt5ytf ui-h8yej3 ui-9f619 ui-16qrkmw ui-124oym4 ui-hwpfco",
    children: vPe("div", {
      "data-subagent-task-card-header": !0,
      role: A,
      tabIndex: M,
      ...D,
      onClick: L,
      onAuxClick: O,
      onKeyDown: F,
      onContextMenu: p,
      children: [Z, X]
    })
  }), t[39] = p, t[40] = Z, t[41] = X, t[42] = A, t[43] = M, t[44] = D, t[45] = L, t[46] = O, t[47] = F, t[48] = K) : K = t[48], K;
}
function KZf(e) {
  return e.revealOnHover !== !0;
}
var Aru,
  Rru,
  _Pe,
  Mru = W({
    "SubagentTaskCard.js"() {
      "use strict";

      I(), Ac(), UX(), D3i(), lbt(), Aru = 1200, Rru = {
        "ui--default-marker": "ui--default-marker",
        $$css: !0
      }, _Pe = {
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
  Dru,
  YZf = W({
    "process-available-models.js"() {
      "use strict";

      I(), (function (e) {
        e[e.UNSPECIFIED = 0] = "UNSPECIFIED", e[e.STANDARD = 1] = "STANDARD", e[e.GRIND = 2] = "GRIND";
      })(Dru || (Dru = {}));
    }
  }),
  Gxn,
  DOs = W({
    "types.js"() {
      "use strict";

      I(), Gxn = {
        UNSPECIFIED: 0,
        ACCENT: 1,
        NEUTRAL: 2,
        SUCCESS: 3,
        WARN: 4,
        DANGER: 5
      };
    }
  });
function XZf(e) {
  if (e.parameterType?.booleanParameter) return "boolean";
  if (e.parameterType?.enumParameter) return "enum";
}
function POs(e) {
  let t;
  if (e.parameterType?.enumParameter) t = e.parameterType.enumParameter.values;else if (e.parameterType?.booleanParameter) t = e.parameterType.booleanParameter.values ?? Nru;else return [];
  return t.some(n => n.blockedByAdminAllowlist === !0) ? t.filter(n => n.blockedByAdminAllowlist !== !0) : t;
}
function P3i(e, t) {
  return e.parameterValues.length === t.length && e.parameterValues.every(n => t.find(i => i.id === n.id)?.value === n.value);
}
function Pru(e, t) {
  return POs(e).some(n => n.value === t);
}
function Lru(e) {
  return POs(e)[0]?.value;
}
function L3i(e, t) {
  return e.parameterValues.filter(n => t.some(i => i.id === n.id && i.value === n.value)).length;
}
var Nru,
  LOs = W({
    "param-matching.js"() {
      "use strict";

      I(), Nru = [{
        value: "false"
      }, {
        value: "true"
      }];
    }
  }),
  S1e,
  bPe,
  NOs,
  o7t,
  N3i,
  Oru,
  Fru,
  OOs,
  Bru,
  Uru,
  ZZf = W({
    "serving-tier.js"() {
      "use strict";

      I(), S1e = "speed", bPe = "fast", NOs = "default", o7t = "fast", N3i = e => e === S1e || e === bPe, Oru = e => e.id === S1e ? e.value === o7t : e.id === bPe && (e.value === "true" || e.value === o7t), Fru = e => e.id === S1e ? e.value === NOs || e.value === o7t : e.id === bPe && (e.value === "true" || e.value === "false" || e.value === o7t), OOs = e => {
        const t = new Set();
        for (const i of e.variants) for (const r of i.parameterValues) t.add(r.id);
        if (t.has(bPe)) return bPe;
        if (t.has(S1e)) return S1e;
        const n = new Set(e.parameterDefinitions.map(i => i.id));
        if (n.has(bPe)) return bPe;
        if (n.has(S1e)) return S1e;
      }, Bru = e => {
        const t = new Set();
        for (const n of e.variants) for (const i of n.parameterValues) N3i(i.id) && t.add(i.id);
        return t;
      }, Uru = (e, t) => {
        const n = OOs(e),
          i = t.find(a => a.id === bPe),
          r = t.find(a => a.id === S1e),
          s = i ?? r;
        if (n === void 0 || s === void 0) return t.map(a => ({
          id: a.id,
          value: a.value
        }));
        const o = Oru(s);
        return [...t.filter(a => !N3i(a.id)).map(a => ({
          id: a.id,
          value: a.value
        })), n === S1e ? {
          id: S1e,
          value: o ? o7t : NOs
        } : {
          id: bPe,
          value: o ? "true" : "false"
        }];
      };
    }
  });
function a7t(e, t) {
  const {
    variants: n
  } = e;
  if (n.length === 0) return;
  const i = t?.maxMode === !0,
    r = a => i ? a.isMaxMode === !0 : a.isMaxMode !== !0,
    s = a => i ? a.isDefaultMaxConfig === !0 : a.isDefaultNonMaxConfig === !0;
  return n.find(s) ?? n.find(r) ?? n[0];
}
var jxn = W({
  "get-default-variant.js"() {
    "use strict";

    I();
  }
});
function $ru(e, t, n) {
  const i = e.find(s => s.name === t),
    r = i?.variants.find(s => P3i(s, n));
  return i && r ? {
    model: i,
    variant: r
  } : void 0;
}
function O3i(e, t, n, i) {
  const r = e.find(L => L.name === t);
  if (!r) return;
  const s = Uru(r, n),
    o = OOs(r),
    a = Bru(r),
    c = a7t(r, {
      maxMode: i?.maxMode
    }),
    l = new Map((c?.parameterValues ?? []).map(L => [L.id, L.value])),
    u = new Map(r.parameterDefinitions.map(L => [L.id, L])),
    h = [],
    p = new Set(),
    g = [],
    f = [],
    v = [];
  for (const L of s) {
    const O = u.get(L.id);
    if (!O) {
      if (o !== void 0 && L.id === o) {
        h.push({
          id: L.id,
          value: L.value
        }), p.add(L.id);
        continue;
      }
      if (i?.forbidExtraParams) return;
      g.push(L.id);
      continue;
    }
    if (Pru(O, L.value) || Fru(L) && XZf(O) === void 0) {
      h.push({
        id: L.id,
        value: L.value
      }), p.add(L.id);
      continue;
    }
    if (i?.disableParameterHealing) return;
    const F = l.get(L.id) ?? Lru(O);
    F !== void 0 && (h.push({
      id: L.id,
      value: F
    }), f.push(L.id), p.add(L.id));
  }
  const b = r.variants.filter(L => h.every(O => L.parameterValues.some(F => F.id === O.id && F.value === O.value))),
    y = c?.parameterValues ?? [],
    w = b.length > 0 ? b.reduce((L, O) => {
      const F = L3i(O, y),
        H = L3i(L, y);
      return F > H || F === H && O === c ? O : L;
    }) : c,
    E = new Map((w?.parameterValues ?? []).map(L => [L.id, L.value]));
  for (const L of r.parameterDefinitions) {
    if (p.has(L.id) || N3i(L.id) && !a.has(L.id)) continue;
    if (i?.forbidMissingParams) return;
    const O = E.get(L.id) ?? Lru(L);
    O !== void 0 && (h.push({
      id: L.id,
      value: O
    }), v.push(L.id));
  }
  const x = r.variants.find(L => P3i(L, h));
  if (x) return {
    model: r,
    variant: x,
    explanation: Hru({
      extraParams: g,
      healedParams: f,
      missingParams: v,
      variantChangedParams: []
    })
  };
  if (!c) return;
  const A = [],
    M = new Map(h.map(L => [L.id, L.value])),
    D = new Set([...f, ...v]);
  for (const L of c.parameterValues) {
    if (D.has(L.id)) continue;
    const O = M.get(L.id);
    O !== void 0 && O !== L.value && A.push(L.id);
  }
  return {
    model: r,
    variant: c,
    explanation: Hru({
      extraParams: g,
      healedParams: f,
      missingParams: v,
      variantChangedParams: A
    })
  };
}
function Hru({
  extraParams: e,
  healedParams: t,
  missingParams: n,
  variantChangedParams: i
}) {
  if (!(e.length === 0 && t.length === 0 && n.length === 0 && i.length === 0)) return {
    ...(e.length > 0 ? {
      extraParams: e
    } : void 0),
    ...(t.length > 0 ? {
      healedParams: t
    } : void 0),
    ...(n.length > 0 ? {
      missingParams: n
    } : void 0),
    ...(i.length > 0 ? {
      variantChangedParams: i
    } : void 0)
  };
}
var Vxn = W({
  "find-model-variant.js"() {
    "use strict";

    I(), LOs(), ZZf(), jxn();
  }
});
function qxn(e, t) {
  return e.supportsNonMaxMode === !1 || t?.isMaxMode === !0;
}
function QZf(e, t) {
  return t ? !0 : e.supportsNonMaxMode === !1 ? !1 : e.variants.length === 0 || e.variants.some(n => n.isMaxMode !== !0);
}
var zxn = W({
    "mode.js"() {
      "use strict";

      I();
    }
  }),
  JZf = W({
    "cloud-max-mode.js"() {
      "use strict";

      I(), Vxn(), zxn();
    }
  });
function eQf(e, t, n) {
  const i = e.find(o => o.name === t.modelId);
  if (!i) return {
    kind: "fallback",
    modelId: t.modelId
  };
  const s = O3i([i], i.name, t.parameters ?? [], {
    maxMode: n?.maxMode
  })?.variant.legacySlug?.trim();
  return s ? {
    kind: "legacy",
    modelId: t.modelId,
    value: s
  } : {
    kind: "fallback",
    modelId: t.modelId
  };
}
var Wru = W({
  "hook-model-name.js"() {
    "use strict";

    I(), Vxn();
  }
});
function tQf(e, t) {
  if (t.length === 0) return `${e}[]`;
  const n = t.map(i => `${i.id}=${i.value}`).join(",");
  return `${e}[${n}]`;
}
function nQf(e) {
  const t = e.indexOf("["),
    n = e.lastIndexOf("]");
  if (t <= 0 || n !== e.length - 1 || n <= t) return {
    ok: !1,
    error: 'invalid variant string representation; expected "modelId[]" or "modelId[param=value,...]"'
  };
  const i = e.slice(0, t),
    r = e.slice(t + 1, n);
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
    const c = o.slice(0, a),
      l = o.slice(a + 1);
    if (c.length === 0 || l.length === 0) return {
      ok: !1,
      error: 'invalid parameter segment in variant string representation; expected non-empty "id=value"'
    };
    s.push({
      id: c,
      value: l
    });
  }
  return {
    ok: !0,
    modelId: i,
    parameterValues: s
  };
}
var Gru = W({
  "model-id-params-string.js"() {
    "use strict";

    I();
  }
});
function jru(e) {
  return e?.split(",")[0]?.trim() ?? "";
}
function Vru(e, t, n) {
  const i = e.variants.filter(a => a.legacySlug === t);
  if (i.length <= 1) return i[0];
  const r = n === void 0 ? [] : i.filter(a => a.isMaxMode === !0 === n),
    s = r.length > 0 ? r : i,
    o = n === void 0 ? s : iQf(e, s, n);
  return o.length === 1 ? o[0] : o.find(a => a.isDefaultNonMaxConfig === !0) ?? o.find(a => a.isDefaultMaxConfig === !0) ?? o[0];
}
function iQf(e, t, n) {
  const i = a7t(e, {
    maxMode: n
  });
  if (i === void 0) return t;
  const r = new Map(i.parameterValues.map(({
      id: a,
      value: c
    }) => [a, c])),
    s = t.map(a => a.parameterValues.filter(({
      id: c,
      value: l
    }) => r.get(c) === l).length),
    o = Math.max(...s);
  return t.filter((a, c) => s[c] === o);
}
function rQf(e, t, n) {
  const i = jru(t);
  if (i) for (const r of e) {
    const s = Vru(r, i, n?.maxMode);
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
var FOs = W({
  "model-name-selection.js"() {
    "use strict";

    I(), jxn();
  }
});
function sQf(e, t) {
  const n = POs(e);
  if (n.length === 0) return t;
  const i = n.findIndex(s => s.value === t);
  return n[i < 0 ? 0 : (i + 1) % n.length]?.value ?? t;
}
function oQf(e, t) {
  if (t.length === 0) return [];
  const n = new Map(e.map(r => [r.id, r])),
    i = [];
  for (const r of t) {
    const s = n.get(r.id);
    !s || !Pru(s, r.value) || i.push(r);
  }
  return i;
}
function aQf(e, t, n) {
  if (e.parameterDefinitions.length === 0) return [...t];
  const i = O3i([e], e.name, t, {
    maxMode: n?.maxMode
  });
  return i ? [...i.variant.parameterValues] : oQf(e.parameterDefinitions, t);
}
var BOs = W({
  "params.js"() {
    "use strict";

    I(), Vxn(), LOs();
  }
});
function cQf(e, t) {
  const n = e.findIndex(r => r.id === t.id);
  if (n < 0) return [...e, t];
  const i = e.slice();
  return i[n] = t, i;
}
function UOs(e, t) {
  return {
    model: e,
    variant: t,
    parameters: t.parameterValues,
    requiresMaxMode: qxn(e, t)
  };
}
function lQf(e, t, n, i) {
  if (e.variants.length === 0) return;
  const r = cQf(t, n),
    s = e.variants.find(c => P3i(c, r));
  if (s) return UOs(e, s);
  const o = e.variants.filter(c => c.parameterValues.some(l => l.id === n.id && l.value === n.value));
  if (o.length > 0) {
    const c = a7t(e, {
        maxMode: i?.currentMaxMode
      })?.parameterValues ?? [],
      l = o.map(u => ({
        v: u,
        score: L3i(u, r),
        tie: L3i(u, c)
      })).reduce((u, h) => h.score > u.score || h.score === u.score && h.tie > u.tie ? h : u);
    return UOs(e, l.v);
  }
  const a = a7t(e, {
    maxMode: i?.currentMaxMode
  });
  return a ? UOs(e, a) : void 0;
}
function uQf(e, t, n) {
  if (e.variants.length === 0 || !n && e.supportsNonMaxMode === !1) return;
  const i = e.variants.find(o => P3i(o, t)),
    s = i !== void 0 && i.isMaxMode === !0 === n ? i : a7t(e, {
      maxMode: n
    });
  if (s && !(!n && s.isMaxMode === !0)) return {
    model: e,
    variant: s,
    parameters: s.parameterValues
  };
}
var qru = W({
    "solve.js"() {
      "use strict";

      I(), jxn(), LOs(), zxn();
    }
  }),
  $Os = W({
    "index.js"() {
      "use strict";

      I(), YZf(), DOs(), Vxn(), jxn(), JZf(), Wru(), zxn(), Gru(), FOs(), BOs(), qru();
    }
  });
function Kxn(e, t) {
  return $ru([e], e.name, t)?.variant;
}
function Yxn(e, t, n) {
  return O3i([e], e.name, t, {
    maxMode: n
  })?.variant;
}
function k1e(e, t, n) {
  return aQf(e, t, {
    maxMode: n
  });
}
function F3i(e, t, n) {
  if (e.variants.length !== 0) return Yxn(e, t, n);
}
function Xxn(e, t) {
  return a7t(e, t === void 0 ? void 0 : {
    maxMode: t
  });
}
function zru(e, t) {
  const n = Xxn(e, t);
  return n || {
    displayName: e.inputboxShortModelName ?? e.clientDisplayName ?? e.name,
    parameterValues: [],
    isMaxMode: !1,
    isDefaultNonMaxConfig: !0,
    isDefaultMaxConfig: !1
  };
}
function dQf(e, t, n, i, r) {
  const s = $ru([e], e.name, t)?.variant,
    o = s !== void 0 && qxn(e, s),
    a = l => l || r && !o,
    c = lQf(e, t, {
      id: n,
      value: i
    }, {
      currentMaxMode: r
    });
  if (!c) {
    const l = Xxn(e, r) ?? e.variants[0];
    return {
      variant: l,
      maxMode: a(qxn(e, l)),
      parameters: l.parameterValues
    };
  }
  return {
    variant: c.variant,
    maxMode: a(c.requiresMaxMode),
    parameters: [...c.parameters]
  };
}
function Kru(e, t, n) {
  if (e.variants.length === 0) return;
  const i = uQf(e, t, n);
  if (i) return {
    variant: i.variant,
    maxMode: n,
    parameters: [...i.parameters]
  };
  if (n) {
    const o = e.variants[0];
    return o ? {
      variant: o,
      maxMode: !0,
      parameters: o.parameterValues
    } : void 0;
  }
  const s = Kxn(e, t) ?? Xxn(e, !0) ?? e.variants[0];
  if (s) return {
    variant: s,
    maxMode: !0,
    parameters: s.parameterValues
  };
}
function Yru(e, t) {
  const n = O3i([e], e.name, t);
  return n ? qxn(e, n.variant) : e.supportsNonMaxMode === !1;
}
function HOs(e, t, n) {
  const i = t.find(s => s.name === e.modelId);
  return i ? F3i(i, e.parameters, n)?.displayName ?? i.clientDisplayName ?? i.name : e.modelId;
}
function B3i(e, t, n) {
  const i = t.find(s => s.name === e.modelId);
  if (!i) return e.modelId;
  const r = F3i(i, e.parameters, n);
  return r?.displayNameOutsidePicker ?? r?.displayName ?? i.inputboxShortModelName ?? i.clientDisplayName ?? i.name;
}
function Qyt(e) {
  return e.clientDisplayName ?? e.name;
}
function Zxn(e, t) {
  const n = t.find(i => i.name === e.modelId);
  return n ? Qyt(n) : e.modelId;
}
var w1e = W({
  "variantSolver.js"() {
    "use strict";

    I(), $Os(), Vxn(), BOs(), jxn(), zxn(), qru();
  }
});
function hQf(e) {
  const t = e?.trim();
  return !t || /^(self|unspecified)$/i.test(t) ? void 0 : t;
}
function pQf(e) {
  return e.resumeTargetSubagentId !== void 0 ? e.subagentModelName : e.bestOfNModelName !== void 0 ? e.bestOfNModelName : e.taskParamModelName ?? e.subagentModelName;
}
function mQf(e, t, n) {
  const i = rQf(t, e);
  return i ? HOs(i, [...t], n) : Xru(jru(e));
}
function Xru(e) {
  return e.replace(/[\\`*_{}[\]()<>&!~:|#]/g, "\\$&").replace(/^([-+])/, "\\$1").replace(/^(\d+)([.)])/, "$1\\$2");
}
function gQf(e) {
  return (U3i[e.trim()] ?? e).trim().toLowerCase().replaceAll("_", "-");
}
function Zru(e) {
  const t = e.subagentType?.trim(),
    n = e.subagentName?.trim();
  return t === "custom" ? n || t : t && t.toLowerCase() !== "unspecified" ? U3i[t] ?? t : n || void 0;
}
function fQf(e) {
  const t = e.trim(),
    n = U3i[t] ?? t;
  return n === "computerUse" ? "Computer Use" : n === "explore" ? "Explorer" : Xru(n.replace(/([a-z])([A-Z])/g, "$1-$2").split(/[-_]/).filter(Boolean).map(i => i.charAt(0).toUpperCase() + i.slice(1).toLowerCase()).join(" "));
}
function Qru(e) {
  const t = e.subagentTypeName?.trim();
  if (!t) return {
    label: e.modelLabel,
    hoverText: ""
  };
  const n = gQf(t);
  if (esu.has(n)) return {
    label: "",
    hoverText: ""
  };
  const i = e.customAgentModelName?.trim().toLowerCase(),
    r = i !== void 0 && i !== "" && i !== "inherit",
    s = Jru.has(n) && !(n === "explore" && e.exploreModelOverrideMode === "inherit");
  let o;
  e.isCustomSubagentType === !0 ? o = r : e.isCustomSubagentType === !1 ? o = s : e.customAgentModelName !== void 0 ? o = r : o = s;
  const a = fQf(t);
  return o ? {
    label: a,
    hoverText: e.modelLabel
  } : {
    label: e.modelLabel,
    hoverText: a
  };
}
var Jru,
  esu,
  U3i,
  tsu = W({
    "subagent-task-model-display.js"() {
      "use strict";

      I(), $Os(), w1e(), FOs(), Jru = new Set(["explore", "computeruse", "videoreview", "watchvideo", "browser-use", "pastconversationexplorer"]), esu = new Set(["bugbot", "security-review"]), U3i = {
        mediaReview: "videoReview",
        bash: "shell",
        browserUse: "browser-use"
      };
    }
  });
function nsu(e) {
  return e === ssu ? rsu : void 0;
}
function isu(e) {
  if (e.currentStep) return e.currentStep;
  const t = e.emptyActiveStatus ?? nsu(e.subagentTypeName) ?? WOs,
    n = e.currentActionLabel;
  return n && n !== WOs ? n : t;
}
var WOs,
  rsu,
  ssu,
  osu = W({
    "subagent-task-status-line.js"() {
      "use strict";

      I(), WOs = "Planning next moves", rsu = "Reviewing attached video", ssu = "watchVideo";
    }
  });
import { jsx as asu } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vQf } from "./react-runtime/react/esm-compiler-runtime-production.js";
function csu(e) {
  const t = vQf(9);
  let n, i, r;
  t[0] !== e ? ({
    size: i,
    title: r,
    ...n
  } = e, t[0] = e, t[1] = n, t[2] = i, t[3] = r) : (n = t[1], i = t[2], r = t[3]);
  const s = i === void 0 ? 16 : i,
    o = r === void 0 ? "MCP" : r;
  let a;
  t[4] === Symbol.for("react.memo_cache_sentinel") ? (a = asu("path", {
    d: "M8.14922 7.23212e-05C8.90477 7.23212e-05 9.5344 0.269914 10.0381 0.809596C10.3619 1.09743 10.5778 1.43923 10.6857 1.83499C10.8296 2.23076 10.8656 2.62653 10.7937 3.02229C11.2254 2.98632 11.6392 3.04028 12.0349 3.1842C12.4307 3.29214 12.7905 3.49002 13.1143 3.77785V3.83182C13.3661 4.04769 13.564 4.31753 13.7079 4.64134C13.8519 4.96515 13.9238 5.30695 13.9238 5.66674C13.9238 6.02653 13.8519 6.36833 13.7079 6.69214C13.564 7.01595 13.3661 7.30378 13.1143 7.55563L7.60953 13.0064V13.1144L8.74287 14.3017C8.81482 14.3376 8.8508 14.3916 8.8508 14.4636C8.88678 14.5355 8.90477 14.6075 8.90477 14.6794C8.90477 14.7514 8.88678 14.8234 8.8508 14.8953C8.8508 14.9313 8.79683 15.0032 8.6889 15.1112C8.61694 15.1831 8.509 15.2191 8.36509 15.2191C8.22117 15.2191 8.09525 15.1652 7.98731 15.0572L6.85398 13.9239C6.74604 13.8159 6.65609 13.69 6.58414 13.5461C6.51218 13.4022 6.4762 13.2583 6.4762 13.1144C6.4762 12.9345 6.51218 12.7726 6.58414 12.6286C6.65609 12.4487 6.74604 12.3048 6.85398 12.1969L12.3587 6.80007C12.5027 6.65616 12.6106 6.49425 12.6825 6.31436C12.7905 6.09848 12.8445 5.88261 12.8445 5.66674C12.8445 5.45087 12.7905 5.25298 12.6825 5.07309C12.6106 4.85722 12.5027 4.67732 12.3587 4.53341C12.0349 4.2096 11.6392 4.04769 11.1714 4.04769C10.7397 4.04769 10.3619 4.2096 10.0381 4.53341L5.4508 9.01277C5.34287 9.12071 5.21694 9.17468 5.07303 9.17468C4.92911 9.17468 4.82117 9.1387 4.74922 9.06674C4.67726 8.99478 4.62329 8.92282 4.58731 8.85087C4.55133 8.77891 4.53334 8.72494 4.53334 8.68896C4.53334 8.617 4.55133 8.54505 4.58731 8.47309C4.62329 8.40113 4.65927 8.34716 4.69525 8.31118L9.28255 3.77785C9.42646 3.63393 9.5344 3.47203 9.60636 3.29214C9.7143 3.07626 9.76826 2.86039 9.76826 2.64452C9.76826 2.42864 9.7143 2.23076 9.60636 2.05087C9.5344 1.87097 9.42646 1.70907 9.28255 1.56515C8.95874 1.24134 8.58096 1.07944 8.14922 1.07944C7.71747 1.07944 7.33969 1.24134 7.01588 1.56515L0.91747 7.50166C0.809533 7.6096 0.683608 7.66356 0.539692 7.66356C0.395777 7.66356 0.28784 7.62759 0.215883 7.55563C0.143925 7.48367 0.0899567 7.41171 0.0539779 7.33976C0.0179991 7.2678 9.61786e-06 7.19584 9.61786e-06 7.12388C9.61786e-06 7.05192 0.0179991 6.99796 0.0539779 6.96198C0.0899567 6.89002 0.125936 6.81806 0.161914 6.7461L6.26033 0.809596C6.80001 0.269914 7.42964 7.23212e-05 8.14922 7.23212e-05ZM8.14922 2.10483C8.29313 2.10483 8.40107 2.1588 8.47303 2.26674C8.58096 2.3387 8.63493 2.41065 8.63493 2.48261C8.67091 2.51859 8.6889 2.57256 8.6889 2.64452C8.6889 2.71647 8.67091 2.78843 8.63493 2.86039C8.63493 2.93235 8.59895 2.98632 8.52699 3.02229L4.04763 7.44769C3.86773 7.59161 3.74181 7.7715 3.66985 7.98737C3.59789 8.16727 3.56191 8.36515 3.56191 8.58102C3.56191 8.7969 3.59789 8.99478 3.66985 9.17468C3.74181 9.35457 3.86773 9.51647 4.04763 9.66039C4.37144 9.9842 4.74922 10.1461 5.18096 10.1461C5.61271 10.1461 5.99049 9.9842 6.3143 9.66039L10.7937 5.28896C10.9016 5.18102 11.0275 5.12706 11.1714 5.12706C11.3513 5.12706 11.4773 5.16303 11.5492 5.23499C11.6212 5.30695 11.6572 5.37891 11.6572 5.45087C11.6931 5.52282 11.7111 5.59478 11.7111 5.66674C11.7111 5.7387 11.6931 5.81065 11.6572 5.88261C11.6572 5.91859 11.6392 5.95457 11.6032 5.99055L7.06985 10.4159C6.53017 10.9556 5.88255 11.2255 5.12699 11.2255C4.40742 11.2255 3.79578 10.9556 3.29207 10.4159C3.04022 10.2001 2.84234 9.93023 2.69842 9.60642C2.55451 9.24663 2.48255 8.90483 2.48255 8.58102C2.48255 8.22124 2.55451 7.87944 2.69842 7.55563C2.84234 7.23182 3.04022 6.94399 3.29207 6.69214L7.77144 2.26674C7.87937 2.1588 8.0053 2.10483 8.14922 2.10483Z",
    fill: "currentColor"
  }), t[4] = a) : a = t[4];
  let c;
  return t[5] !== n || t[6] !== s || t[7] !== o ? (c = asu("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 14 16",
    width: s,
    height: s,
    role: "img",
    "aria-label": o,
    ...n,
    children: a
  }), t[5] = n, t[6] = s, t[7] = o, t[8] = c) : c = t[8], c;
}
var lsu = W({
  "MCPIcon.js"() {
    "use strict";

    I();
  }
});
function _Qf(e) {
  if (e.startsWith("https://www.google.com/s2/favicons?")) try {
    const t = new URL(e);
    if (t.hostname !== "www.google.com" || t.pathname !== "/s2/favicons") return;
    const n = t.searchParams.get("sz");
    if (!n) return;
    const i = Number(n);
    return Number.isFinite(i) ? i : void 0;
  } catch {
    return;
  }
}
function $3i(e) {
  if (!e.src) return !1;
  const t = _Qf(e.src);
  return t === void 0 || t < usu ? !1 : e.naturalWidth <= GOs && e.naturalHeight <= GOs;
}
var usu,
  GOs,
  H3i = W({
    "google-favicon-fallback.js"() {
      "use strict";

      I(), usu = 32, GOs = 16;
    }
  });
import { jsx as dsu } from "./react-runtime/react/esm-jsx-runtime-production.js";