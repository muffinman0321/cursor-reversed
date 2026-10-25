import { useState as G8k } from "./react-runtime/react/esm-index-production.js";
function q8k() {
  return Kmf.root;
}
function z8k() {
  return Ymf.root;
}
function zmf(t) {
  const e = Vol(34),
    {
      title: n,
      scopeChipLabel: i,
      plugins: r,
      installedPluginIdSet: s,
      onAdd: o,
      onPluginClick: a,
      endCol: l,
      emptyState: c
    } = t,
    [u, d] = G8k(!1);
  if (r.length === 0 && c === void 0) return null;
  let h;
  e[0] !== u || e[1] !== r ? (h = u ? r : r.slice(0, Xmf), e[0] = u, e[1] = r, e[2] = h) : h = e[2];
  const p = h,
    f = r.length - p.length;
  let g;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (g = Cc(q8k()), e[3] = g) : g = e[3];
  const _ = g;
  let b;
  e[4] !== i || e[5] !== n ? (b = MPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli",
    children: i ? MPe(Cs, {
      content: `Team marketplace for ${i}`,
      openDelay: 20,
      children: MPe(Jt, {
        size: "lg",
        weight: "medium",
        color: "primary",
        as: "h3",
        children: n
      })
    }) : MPe(Jt, {
      size: "lg",
      weight: "medium",
      color: "primary",
      as: "h3",
      children: n
    })
  }), e[4] = i, e[5] = n, e[6] = b) : b = e[6];
  let y;
  e[7] !== l || e[8] !== b ? (y = sEt("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-exx8yu cursor-ui-1yxiud8 cursor-ui-18d9i69 cursor-ui-yab65l",
    children: [b, l]
  }), e[7] = l, e[8] = b, e[9] = y) : y = e[9];
  const S = y;
  if (r.length === 0) {
    let M;
    return e[10] !== c || e[11] !== S || e[12] !== _.className || e[13] !== _.style ? (M = sEt("div", {
      className: _.className,
      style: _.style,
      children: [S, c]
    }), e[10] = c, e[11] = S, e[12] = _.className, e[13] = _.style, e[14] = M) : M = e[14], M;
  }
  const k = _.className,
    w = _.style;
  let T;
  if (e[15] !== s || e[16] !== o || e[17] !== a || e[18] !== p) {
    let M;
    e[20] !== s || e[21] !== o || e[22] !== a ? (M = N => MPe(V8k, {
      title: N.displayName,
      description: N.description,
      icon: Z8(N, 32),
      action: MPe(K8k, {
        installed: s.has(N.id),
        onAdd: () => o(N)
      }),
      onClick: () => a(N)
    }, N.id), e[20] = s, e[21] = o, e[22] = a, e[23] = M) : M = e[23], T = p.map(M), e[15] = s, e[16] = o, e[17] = a, e[18] = p, e[19] = T;
  } else T = e[19];
  let I;
  e[24] !== T ? (I = MPe("div", {
    className: "cursor-ui-rvj5dj cursor-ui-nby9oq cursor-ui-jw786u cursor-ui-j1vagl cursor-ui-fbz45d",
    children: T
  }), e[24] = T, e[25] = I) : I = e[25];
  let A;
  e[26] !== f ? (A = f > 0 && sEt("button", {
    type: "button",
    className: "cursor-ui-jyslct cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-13ly8rp cursor-ui-1yxiud8 cursor-ui-1xlntvz cursor-ui-yab65l cursor-ui-1om1abp cursor-ui-jb2p0i cursor-ui-1wm8ruf cursor-ui-1e4uaio cursor-ui-xs50az cursor-ui-dpxx8g cursor-ui-1ypdohk cursor-ui-1043rbw cursor-ui-qcrz7y",
    onClick: () => d(!0),
    children: ["Show ", f, " more"]
  }), e[26] = f, e[27] = A) : A = e[27];
  let P;
  return e[28] !== S || e[29] !== _.className || e[30] !== _.style || e[31] !== I || e[32] !== A ? (P = sEt("div", {
    className: k,
    style: w,
    children: [S, I, A]
  }), e[28] = S, e[29] = _.className, e[30] = _.style, e[31] = I, e[32] = A, e[33] = P) : P = e[33], P;
}
function V8k(t) {
  const e = Vol(20),
    {
      title: n,
      description: i,
      icon: r,
      leadingContent: s,
      action: o,
      onClick: a
    } = t;
  let l;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (l = Cc(z8k()), e[0] = l) : l = e[0];
  const c = l;
  let u;
  e[1] !== r ? (u = r ? MPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1tsk5d4 cursor-ui-tsj531 cursor-ui-1043rbw cursor-ui-6ikm8r cursor-ui-10wlt62",
    children: r
  }) : null, e[1] = r, e[2] = u) : u = e[2];
  let d;
  e[3] !== n ? (d = MPe(Jt, {
    size: "md",
    weight: "medium",
    truncate: !0,
    children: n
  }), e[3] = n, e[4] = d) : d = e[4];
  let h;
  e[5] !== i ? (h = i ? MPe(Jt, {
    size: "sm",
    color: "secondary",
    className: "cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-lyipyv cursor-ui-uxw1ft",
    truncate: !0,
    children: i
  }) : null, e[5] = i, e[6] = h) : h = e[6];
  let p;
  e[7] !== d || e[8] !== h ? (p = sEt("div", {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-5cdhqx cursor-ui-euugli",
    children: [d, h]
  }), e[7] = d, e[8] = h, e[9] = p) : p = e[9];
  let f;
  e[10] !== s || e[11] !== a || e[12] !== u || e[13] !== p ? (f = sEt("button", {
    type: "button",
    className: "cursor-ui-15bjb6t cursor-ui-1pd3egz cursor-ui-1t35e8 cursor-ui-1qlqyl8 cursor-ui-jb2p0i cursor-ui-j3b58b cursor-ui-at24cr cursor-ui-1yf7rl7 cursor-ui-dj266r cursor-ui-1uhho1l cursor-ui-18d9i69 cursor-ui-1xpa7k cursor-ui-exx8yu cursor-ui-1b16gh4 cursor-ui-1sy0etr cursor-ui-11pwa6s cursor-ui-1ejq31n cursor-ui-yj58a3 cursor-ui-1qhh985 cursor-ui-gfja2r cursor-ui-972fbf cursor-ui-jbqb8w cursor-ui-1lugfcp cursor-ui-jyslct cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1oot3zn cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-1ypdohk cursor-ui-euugli",
    onClick: a,
    children: [s, u, p]
  }), e[10] = s, e[11] = a, e[12] = u, e[13] = p, e[14] = f) : f = e[14];
  let g;
  e[15] !== o ? (g = o ? MPe("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-2lah0s",
    children: o
  }) : null, e[15] = o, e[16] = g) : g = e[16];
  let _;
  return e[17] !== f || e[18] !== g ? (_ = sEt("div", {
    className: c.className,
    style: c.style,
    children: [f, g]
  }), e[17] = f, e[18] = g, e[19] = _) : _ = e[19], _;
}
function K8k(t) {
  const e = Vol(9),
    {
      installed: n,
      onAdd: i
    } = t;
  let r;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-1gv78wz cursor-ui-1cea8gx cursor-ui-11twubx cursor-ui-19aaqeu cursor-ui-1dsx48b"
    },
    1: {
      className: "cursor-ui-1gv78wz cursor-ui-1cea8gx cursor-ui-11twubx cursor-ui-19aaqeu cursor-ui-1dsx48b cursor-ui-1fzehxr"
    }
  }, e[0] = r) : r = e[0];
  const s = r[!!n << 0];
  let o;
  e[1] !== n ? (o = n ? MPe($t, {
    name: "check",
    size: "sm",
    "aria-hidden": !0
  }) : null, e[1] = n, e[2] = o) : o = e[2];
  const a = n ? "Added" : "Add";
  let l;
  return e[3] !== n || e[4] !== i || e[5] !== s.className || e[6] !== o || e[7] !== a ? (l = sEt(Fn, {
    variant: "secondary",
    size: "sm",
    rounded: !0,
    onClick: i,
    disabled: n,
    className: s.className,
    style: Vmf,
    children: [o, a]
  }), e[3] = n, e[4] = i, e[5] = s.className, e[6] = o, e[7] = a, e[8] = l) : l = e[8], l;
}
var Vmf,
  Kmf,
  Ymf,
  Xmf,
  Y8k = L({
    "MarketplaceSection.js"() {
      "use strict";

      E(), Rt(), H4(), Vmf = {
        height: "auto"
      }, Kmf = {
        root: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1oot3zn",
          k9g6sI: "cursor-ui-12h1iku",
          $$css: !0
        }
      }, Ymf = {
        root: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-1q0g3np",
          kGNEyG: "cursor-ui-6s0dn4",
          kOIVth: "cursor-ui-1oot3zn",
          kLKAdn: "cursor-ui-13ly8rp",
          kpe85a: "cursor-ui-1yxiud8",
          kGO01o: "cursor-ui-1xlntvz",
          kE3dHu: "cursor-ui-yab65l",
          kaIpWk: "cursor-ui-1m7fhj7",
          kMwMTN: "cursor-ui-1wd3ewq",
          k7Eaqz: "cursor-ui-euugli",
          kWkggS: "cursor-ui-jbqb8w cursor-ui-1iuyybk cursor-ui-k24vx2",
          $$css: !0
        }
      }, Xmf = 4;
    }
  });
import { jsx as Jos, jsxs as Qmf } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as X8k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Q8k(t) {
  const e = X8k(14),
    {
      title: n,
      onManage: i,
      onRemove: r,
      isRemoving: s
    } = t,
    o = s === void 0 ? !1 : s,
    a = `${n} options`;
  let l;
  e[0] !== a ? (l = Jos(mn.Trigger, {
    children: Jos(co, {
      icon: "ellipsis",
      variant: "ghost",
      size: "sm",
      "aria-label": a
    })
  }), e[0] = a, e[1] = l) : l = e[1];
  const c = `${n} options`;
  let u;
  e[2] !== i ? (u = i && Jos(mn.Item, {
    onSelect: i,
    children: "Manage Marketplace"
  }), e[2] = i, e[3] = u) : u = e[3];
  let d;
  e[4] !== o || e[5] !== r ? (d = r && Jos(mn.Item, {
    onSelect: r,
    disabled: o,
    children: o ? "Removing..." : "Remove"
  }), e[4] = o, e[5] = r, e[6] = d) : d = e[6];
  let h;
  e[7] !== c || e[8] !== u || e[9] !== d ? (h = Qmf(mn.Content, {
    "aria-label": c,
    children: [u, d]
  }), e[7] = c, e[8] = u, e[9] = d, e[10] = h) : h = e[10];
  let p;
  return e[11] !== l || e[12] !== h ? (p = Qmf(mn, {
    children: [l, h]
  }), e[11] = l, e[12] = h, e[13] = p) : p = e[13], p;
}
var Z8k = L({
  "MarketplaceSectionEndCol.js"() {
    "use strict";

    E(), Rt();
  }
});
import { jsx as J8k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as eUk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Zmf(t) {
  const e = eUk(110),
    {
      servers: n,
      configureServerId: i,
      onConfigureServerIdChange: r,
      mcp: s,
      resolveUninstallPlugin: o,
      confirmUninstall: a,
      onUninstallPlugin: l
    } = t;
  if (i === null) return null;
  let c, u, d, h;
  if (e[0] !== i || e[1] !== l || e[2] !== o || e[3] !== n) {
    h = Symbol.for("react.early_return_sentinel");
    e: {
      let ee;
      if (e[8] !== i ? (ee = te => te.id === i, e[8] = i, e[9] = ee) : ee = e[9], u = n.find(ee), u?.configureModel === void 0) {
        h = null;
        break e;
      }
      c = u.configureModel, d = l === void 0 ? void 0 : o?.(u);
    }
    e[0] = i, e[1] = l, e[2] = o, e[3] = n, e[4] = c, e[5] = u, e[6] = d, e[7] = h;
  } else c = e[4], u = e[5], d = e[6], h = e[7];
  if (h !== Symbol.for("react.early_return_sentinel")) return h;
  const p = d,
    f = p?.displayName;
  let g;
  e[10] !== a || e[11] !== r || e[12] !== l || e[13] !== p ? (g = p === void 0 || l === void 0 ? void 0 : () => {
    (a?.(p) ?? Promise.resolve(!0)).then(ee => {
      ee && (r(null), l(p));
    });
  }, e[10] = a, e[11] = r, e[12] = l, e[13] = p, e[14] = g) : g = e[14];
  let _;
  e[15] !== r ? (_ = ee => {
    ee || r(null);
  }, e[15] = r, e[16] = _) : _ = e[16];
  let b, y, S, k;
  e[17] !== u.id || e[18] !== s ? (b = () => s.onReloadMcp(u.id), y = () => s.onShowMcpOutput(u.id), S = (ee, te) => s.onToggleMcpTool(u.id, te), k = s.onSetMcpToolGroupPolicy === void 0 ? void 0 : (ee, te, ie) => s.onSetMcpToolGroupPolicy?.(u.id, te, ie), e[17] = u.id, e[18] = s, e[19] = b, e[20] = y, e[21] = S, e[22] = k) : (b = e[19], y = e[20], S = e[21], k = e[22]);
  let w, T, I, A, P, M;
  e[23] !== s ? (w = (ee, te, ie) => s.onToggleMcpServerSource?.(ee.identifier, te.id, ie), T = (ee, te) => s.onOpenMcpServerSource?.(ee.identifier, te.id), I = (ee, te) => s.onAuthenticateMcpEnvironment?.(ee.identifier, te.id), A = (ee, te) => s.onCancelMcpAuthEnvironment?.(ee.identifier, te.id), P = (ee, te) => s.onLogoutMcpEnvironment?.(ee.identifier, te.id), M = (ee, te) => s.onRetryMcpEnvironment?.(ee.identifier, te.id), e[23] = s, e[24] = w, e[25] = T, e[26] = I, e[27] = A, e[28] = P, e[29] = M) : (w = e[24], T = e[25], I = e[26], A = e[27], P = e[28], M = e[29]);
  let N;
  e[30] !== u.canAddCloudAccount || e[31] !== u.id || e[32] !== s ? (N = u.canAddCloudAccount === !0 && s.onAddCloudMcpAccount !== void 0 ? (ee, te) => s.onAddCloudMcpAccount?.(u.id, te) : void 0, e[30] = u.canAddCloudAccount, e[31] = u.id, e[32] = s, e[33] = N) : N = e[33];
  let O;
  e[34] !== u.canAddToComputer || e[35] !== u.id || e[36] !== s || e[37] !== r ? (O = u.canAddToComputer === !0 && s.onAddMcpToComputer !== void 0 ? () => (r(null), s.onAddMcpToComputer?.(u.id)) : void 0, e[34] = u.canAddToComputer, e[35] = u.id, e[36] = s, e[37] = r, e[38] = O) : O = e[38];
  let U;
  e[39] !== u.canAddCloudAccount || e[40] !== u.id || e[41] !== s ? (U = u.canAddCloudAccount === !0 && s.onRemoveCloudMcpAccount !== void 0 ? (ee, te) => s.onRemoveCloudMcpAccount?.(u.id, te.id) : void 0, e[39] = u.canAddCloudAccount, e[40] = u.id, e[41] = s, e[42] = U) : U = e[42];
  let j;
  e[43] !== u.canAddCloudAccount || e[44] !== u.id || e[45] !== s ? (j = u.canAddCloudAccount === !0 && s.onRenameCloudMcpAccount !== void 0 ? (ee, te, ie) => s.onRenameCloudMcpAccount?.(u.id, te.id, ie) : void 0, e[43] = u.canAddCloudAccount, e[44] = u.id, e[45] = s, e[46] = j) : j = e[46];
  let $;
  e[47] !== u.canMoveToAccount || e[48] !== u.id || e[49] !== s ? ($ = u.canMoveToAccount === !0 && s.onMoveMcpToAccount !== void 0 ? () => s.onMoveMcpToAccount?.(u.id) : void 0, e[47] = u.canMoveToAccount, e[48] = u.id, e[49] = s, e[50] = $) : $ = e[50];
  let H;
  e[51] !== u.canRemoveFromAccount || e[52] !== u.id || e[53] !== s || e[54] !== r ? (H = u.canRemoveFromAccount === !0 && s.onRemoveMcpFromAccount !== void 0 ? async () => {
    (await s.onRemoveMcpFromAccount?.(u.id)) === !0 && r(null);
  } : void 0, e[51] = u.canRemoveFromAccount, e[52] = u.id, e[53] = s, e[54] = r, e[55] = H) : H = e[55];
  let W;
  e[56] !== u.canEditInAccount || e[57] !== u.id || e[58] !== s || e[59] !== r ? (W = u.canEditInAccount === !0 && s.onEditMcpInAccount !== void 0 ? () => {
    r(null), s.onEditMcpInAccount?.(u.id);
  } : void 0, e[56] = u.canEditInAccount, e[57] = u.id, e[58] = s, e[59] = r, e[60] = W) : W = e[60];
  let z;
  e[61] !== u.id || e[62] !== s ? (z = s.onSetMcpPlacement === void 0 ? void 0 : (ee, te) => s.onSetMcpPlacement?.(u.id, te), e[61] = u.id, e[62] = s, e[63] = z) : z = e[63];
  let K;
  e[64] !== u.id || e[65] !== s ? (K = s.onSignInMcpOnServer === void 0 ? void 0 : () => s.onSignInMcpOnServer?.(u.id), e[64] = u.id, e[65] = s, e[66] = K) : K = e[66];
  let G;
  e[67] !== u.id || e[68] !== s ? (G = s.onResetMcpPlacement === void 0 ? void 0 : () => s.onResetMcpPlacement?.(u.id), e[67] = u.id, e[68] = s, e[69] = G) : G = e[69];
  let Y;
  e[70] !== u.id || e[71] !== s ? (Y = s.onOpenMcpPlacementDeclaration === void 0 ? void 0 : () => s.onOpenMcpPlacementDeclaration?.(u.id), e[70] = u.id, e[71] = s, e[72] = Y) : Y = e[72];
  let Q;
  e[73] !== u.id || e[74] !== s ? (Q = s.onSetMcpRunLocally === void 0 ? void 0 : (ee, te) => s.onSetMcpRunLocally?.(u.id, te), e[73] = u.id, e[74] = s, e[75] = Q) : Q = e[75];
  let X;
  return e[76] !== c || e[77] !== u.canReload || e[78] !== u.compactEnvironments || e[79] !== u.placement || e[80] !== u.runLocally || e[81] !== u.toolGroupPolicy || e[82] !== u.toolGroups || e[83] !== u.tools || e[84] !== w || e[85] !== T || e[86] !== I || e[87] !== A || e[88] !== P || e[89] !== M || e[90] !== N || e[91] !== O || e[92] !== U || e[93] !== j || e[94] !== $ || e[95] !== H || e[96] !== W || e[97] !== z || e[98] !== K || e[99] !== G || e[100] !== Y || e[101] !== Q || e[102] !== f || e[103] !== g || e[104] !== _ || e[105] !== b || e[106] !== y || e[107] !== S || e[108] !== k ? (X = J8k(SFk, {
    server: c,
    renderActionMenu: !1,
    renderConfigureDialog: !0,
    configureOpen: !0,
    canReload: u.canReload,
    uninstallPluginName: f,
    onUninstallPlugin: g,
    onConfigureOpenChange: _,
    onReload: b,
    onShowOutput: y,
    onToggleTool: S,
    onChangeToolGroupPolicy: k,
    tools: u.tools,
    toolGroups: u.toolGroups,
    toolGroupPolicy: u.toolGroupPolicy,
    onToggleSourceEnabled: w,
    onOpenSourceFile: T,
    onAuthenticateEnvironment: I,
    onCancelAuthEnvironment: A,
    onLogoutEnvironment: P,
    onRetryEnvironment: M,
    onAddCloudAccount: N,
    onAddToComputer: O,
    onRemoveCloudAccount: U,
    onRenameCloudAccount: j,
    onMoveToAccount: $,
    onDelete: H,
    deleteLabel: "Remove from account",
    onEdit: W,
    placement: u.placement,
    onSetPlacement: z,
    onSignInOnServer: K,
    onResetPlacement: G,
    onOpenPlacementDeclaration: Y,
    runLocally: u.runLocally,
    onSetRunLocally: Q,
    compactEnvironments: u.compactEnvironments
  }), e[76] = c, e[77] = u.canReload, e[78] = u.compactEnvironments, e[79] = u.placement, e[80] = u.runLocally, e[81] = u.toolGroupPolicy, e[82] = u.toolGroups, e[83] = u.tools, e[84] = w, e[85] = T, e[86] = I, e[87] = A, e[88] = P, e[89] = M, e[90] = N, e[91] = O, e[92] = U, e[93] = j, e[94] = $, e[95] = H, e[96] = W, e[97] = z, e[98] = K, e[99] = G, e[100] = Y, e[101] = Q, e[102] = f, e[103] = g, e[104] = _, e[105] = b, e[106] = y, e[107] = S, e[108] = k, e[109] = X) : X = e[109], X;
}
var tUk = L({
  "McpConfigureDialog.js"() {
    "use strict";

    E(), kFk();
  }
});
import { jsxs as Jmf, Fragment as nUk, jsx as eas } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as iUk } from "./react-runtime/react/esm-compiler-runtime-production.js";
function rUk(t) {
  return `${t} will be removed from your Cursor account, not just this window. Grok Bot and cloud agents will lose it too until you reinstall it.`;
}
function eff(t) {
  const e = iUk(10),
    {
      plugin: n,
      onConfirm: i,
      onCancel: r
    } = t,
    s = n !== null;
  let o;
  e[0] !== r ? (o = c => {
    c || r();
  }, e[0] = r, e[1] = o) : o = e[1];
  let a;
  e[2] !== r || e[3] !== i || e[4] !== n ? (a = n !== null && Jmf(nUk, {
    children: [eas(xr.Header, {
      title: `Uninstall ${n.displayName}?`,
      description: rUk(n.displayName)
    }), Jmf(xr.Footer, {
      children: [eas(Fn, {
        variant: "text",
        size: "lg",
        onClick: r,
        children: "Cancel"
      }), eas(Fn, {
        variant: "outline",
        size: "lg",
        onClick: i,
        children: "Uninstall"
      })]
    })]
  }), e[2] = r, e[3] = i, e[4] = n, e[5] = a) : a = e[5];
  let l;
  return e[6] !== s || e[7] !== o || e[8] !== a ? (l = eas(xr, {
    open: s,
    onOpenChange: o,
    size: "md",
    "aria-label": "Uninstall plugin confirmation",
    children: a
  }), e[6] = s, e[7] = o, e[8] = a, e[9] = l) : l = e[9], l;
}
var sUk = L({
  "PluginUninstallConfirmDialog.js"() {
    "use strict";

    E(), Rt();
  }
});
function oUk(t) {
  const e = [],
    n = [],
    i = [];
  for (const s of t) s.userId !== void 0 ? e.push(s) : s.teamId !== void 0 ? n.push(s) : i.push(s);
  const r = (s, o) => nas(s).localeCompare(nas(o));
  return e.sort(r), n.sort(r), i.sort(r), {
    userMarketplaces: e,
    teamMarketplaces: n,
    globalMarketplaces: i
  };
}
function aUk(t, e) {
  if (t.kind === "marketplace") {
    const n = [...e.userMarketplaces, ...e.teamMarketplaces, ...e.globalMarketplaces].find(i => i.id === t.marketplaceId);
    return n === void 0 ? {
      kind: "scope",
      scope: "all"
    } : {
      kind: "marketplace",
      marketplace: n
    };
  }
  switch (t.scope) {
    case "personal":
      return e.userMarketplaces.length > 0 ? {
        kind: "scope",
        scope: "personal"
      } : {
        kind: "scope",
        scope: "all"
      };
    case "team":
      return e.teamMarketplaces.length > 0 ? {
        kind: "scope",
        scope: "team"
      } : {
        kind: "scope",
        scope: "all"
      };
    default:
      return {
        kind: "scope",
        scope: t.scope
      };
  }
}
function lUk(t, e, n) {
  if (t.kind === "marketplace") return [t.marketplace];
  switch (t.scope) {
    case "all":
      return e;
    case "personal":
      return n.userMarketplaces;
    case "team":
      return n.teamMarketplaces;
    case "cursor":
      return;
  }
}
function cUk(t) {
  if (t.effective.kind === "marketplace") return iff({
    marketplaces: [t.effective.marketplace],
    allMarketplacePlugins: t.allMarketplacePlugins,
    pluginsByMarketplaceId: t.pluginsByMarketplaceId
  });
  switch (t.effective.scope) {
    case "all":
      return [...t.allMarketplacePlugins];
    case "cursor":
      return t.allMarketplacePlugins.filter(Kol);
    case "personal":
    case "team":
      return iff({
        marketplaces: t.scopedMarketplaces ?? [],
        allMarketplacePlugins: t.allMarketplacePlugins,
        pluginsByMarketplaceId: t.pluginsByMarketplaceId
      });
  }
}
function tff(t) {
  return t.kind === "scope" && t.scope === "all";
}
function uUk(t) {
  return t.kind === "marketplace" ? t.marketplace.teamId !== void 0 : t.scope === "team";
}
function dUk(t) {
  if (t !== void 0) return t.flatMap(e => {
    const n = e.principalKind ?? e.principal_kind,
      i = e.principalId ?? e.principal_id ?? "";
    if (n === void 0 || i.length === 0) return [];
    const r = sff.find(s => rff[s] === n);
    return r === void 0 ? [] : [{
      principalKind: r,
      principalId: i
    }];
  });
}
function hUk(t) {
  if (t.id === void 0 || t.id === null) return;
  const e = t.teamConfig?.directoryGroupIds ?? t.team_config?.directory_group_ids,
    n = t.teamConfig?.accessGrants ?? t.team_config?.access_grants,
    i = t.requiredPluginInstalls ?? t.required_plugin_installs;
  return {
    id: String(t.id),
    name: t.name ?? "",
    displayName: t.displayName ?? t.display_name ?? void 0,
    description: t.description ?? void 0,
    gitUrl: t.gitUrl ?? t.git_url ?? void 0,
    gitRef: t.gitRef ?? t.git_ref ?? void 0,
    userId: t.userId ?? t.user_id ?? void 0,
    teamId: t.teamId ?? t.team_id ?? void 0,
    directoryGroupIds: e ? Array.from(e, r => Number(r)) : void 0,
    accessGrants: dUk(n),
    requiredPluginInstalls: i ? Array.from(i, r => ({
      pluginId: String(r.pluginId ?? r.plugin_id ?? ""),
      directoryGroupIds: Array.from(r.directoryGroupIds ?? r.directory_group_ids ?? [], s => Number(s))
    })) : void 0,
    autoReindex: t.autoReindex ?? t.auto_reindex ?? void 0,
    isDefault: t.isDefault ?? t.is_default ?? void 0,
    allowUserPublish: t.allowUserPublish ?? t.allow_user_publish ?? void 0,
    distributionGitUrl: t.distributionGitUrl ?? t.distribution_git_url ?? void 0
  };
}
function tas(t) {
  const e = t?.trim();
  return !e || e === ias;
}
function Kol(t) {
  return tas(t.marketplace?.name);
}
function nff(t) {
  return t.publisher?.isUserOwned === !0 && !Kol(t);
}
function iff(t) {
  const e = new Set(),
    n = [];
  for (const i of t.marketplaces) {
    const s = t.pluginsByMarketplaceId?.get(i.id) ?? t.allMarketplacePlugins.filter(o => o.marketplace?.name.trim() === i.name);
    for (const o of s) e.has(o.id) || (e.add(o.id), n.push(o));
  }
  return n;
}
function nas(t) {
  const e = t.displayName?.trim();
  return e || pUk(t.name);
}
function pUk(t) {
  const e = t.trim(),
    n = e.split("-").filter(Boolean);
  return n.length === 0 ? e : n.map(i => i.charAt(0).toUpperCase() + i.slice(1)).join(" ");
}
function mUk(t) {
  const e = t.marketplace,
    n = e?.name.trim();
  if (!e || !n || n === ias) return;
  const i = nas({
      name: n,
      displayName: e.displayName
    }),
    r = typeof e.teamId == "number";
  return {
    name: n,
    displayName: i,
    isTeamMarketplace: r,
    marketplace: r ? hUk(e) : void 0
  };
}
function fUk(t) {
  const e = [];
  t.teamPinnedPlugins.length > 0 && e.push({
    sectionKey: "pinned",
    title: "Pinned",
    scopeChipLabel: t.teamDisplayName,
    plugins: _St(t.teamPinnedPlugins, t.teamInstallCountByPluginId)
  });
  const n = [],
    i = new Map(),
    r = new Map(),
    s = d => {
      const h = d.publisher;
      if (h === void 0) return;
      const p = h.name.trim() || h.displayName.trim(),
        f = r.get(p);
      if (f === void 0) {
        r.set(p, {
          displayName: h.displayName.trim() || p,
          plugins: [d],
          pluginIds: new Set([d.id])
        });
        return;
      }
      f.pluginIds.has(d.id) || (f.pluginIds.add(d.id), f.plugins.push(d));
    };
  if (t.marketplaces !== void 0) for (const d of t.marketplaces) {
    const h = d.name.trim();
    if (h === "" || h === ias) continue;
    const p = nas(d),
      f = typeof d.teamId == "number";
    i.set(h, {
      displayName: p,
      isTeamMarketplace: f,
      marketplace: d,
      plugins: []
    });
  }
  for (const d of t.allMarketplacePlugins) {
    if (nff(d)) {
      s(d);
      continue;
    }
    const h = mUk(d);
    if (!h) {
      n.push(d);
      continue;
    }
    const p = i.get(h.name);
    p ? p.plugins.push(d) : t.marketplaces === void 0 && i.set(h.name, {
      displayName: h.displayName,
      isTeamMarketplace: h.isTeamMarketplace,
      marketplace: h.marketplace,
      plugins: [d]
    });
  }
  if (t.pluginsByMarketplaceId !== void 0) for (const d of i.values()) {
    const h = d.marketplace?.id;
    if (h === void 0) continue;
    const p = t.pluginsByMarketplaceId.get(h);
    p !== void 0 && (d.plugins = p.filter(f => nff(f) ? (s(f), !1) : !0));
  }
  const o = t.includeCuratedCategorySections ? gvh(n) : [],
    a = o.find(d => d.categoryKey === Yol),
    l = o.filter(d => d.categoryKey !== Yol);
  a && e.push({
    sectionKey: `category:${a.categoryKey}`,
    title: a.categoryDisplayName,
    plugins: _St(a.plugins, t.teamInstallCountByPluginId)
  });
  const c = Array.from(i).sort(([, d], [, h]) => d.displayName.localeCompare(h.displayName));
  for (const [d, h] of c) e.push({
    sectionKey: `marketplace:${d}`,
    title: h.displayName,
    scopeChipLabel: h.isTeamMarketplace ? t.teamDisplayName : void 0,
    marketplace: h.marketplace,
    plugins: _St(h.plugins, t.teamInstallCountByPluginId)
  });
  const u = Array.from(r).sort(([, d], [, h]) => d.displayName.localeCompare(h.displayName));
  for (const [d, h] of u) e.push({
    sectionKey: `publisher:${d}`,
    title: h.displayName,
    plugins: _St(h.plugins, t.teamInstallCountByPluginId)
  });
  for (const d of l) e.push({
    sectionKey: `category:${d.categoryKey}`,
    title: d.categoryDisplayName,
    plugins: _St(d.plugins, t.teamInstallCountByPluginId)
  });
  return e;
}
var ias,
  Yol,
  rff,
  sff,
  off = L({
    "marketplaceSections.js"() {
      "use strict";

      E(), Rt(), ias = "cursor-public", Yol = "FEATURED", rff = {
        USER: 1,
        TEAM_MEMBER_GROUP: 2,
        TEAM_ADMIN_GROUP: 3,
        GROUP: 4
      }, sff = ["USER", "TEAM_MEMBER_GROUP", "TEAM_ADMIN_GROUP", "GROUP"];
    }
  }),
  aff,
  gUk = L({
    "UsageTable.stylex.js"() {
      "use strict";

      E(), aff = {
        "cursor-ui-rnv2eo": "cursor-ui-rnv2eo",
        $$css: !0
      };
    }
  });
import { jsxs as bG, jsx as e1, Fragment as Xol } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FAn } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vUk(t, e) {
  if (t === void 0 && e === void 0) return;
  const n = t ?? 0,
    i = e ?? 0,
    r = n + i;
  if (!(r <= 0)) return i / r;
}
function _Uk(t) {
  const e = FAn(4),
    {
      dateRange: n,
      onDateRangeChange: i
    } = t;
  let r;
  if (e[0] !== n || e[1] !== i) {
    const s = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-1jlwbde cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4"
      },
      o = {
        className: "cursor-ui-10l6tqk cursor-ui-1i1rx1s cursor-ui-jm9jq1 cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-1y332i5 cursor-ui-1y7amh cursor-ui-1jyxor1 cursor-ui-h9i6ac cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-zpqnlu cursor-ui-uxw1ft cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4"
      },
      a = {
        className: "cursor-ui-15bjb6t cursor-ui-1t35e8 cursor-ui-jb2p0i cursor-ui-j3b58b cursor-ui-at24cr cursor-ui-1yf7rl7 cursor-ui-dj266r cursor-ui-1uhho1l cursor-ui-1xpa7k cursor-ui-1b16gh4 cursor-ui-1sy0etr cursor-ui-11pwa6s cursor-ui-1ejq31n cursor-ui-yj58a3 cursor-ui-1qhh985 cursor-ui-gfja2r cursor-ui-972fbf cursor-ui-jbqb8w cursor-ui-1lugfcp cursor-ui-jyslct cursor-ui-493x5y cursor-ui-b6dno7 cursor-ui-1dordt6 cursor-ui-1meac5u cursor-ui-f8eauk cursor-ui-1wm8ruf cursor-ui-1pd3egz cursor-ui-hzi931 cursor-ui-1ypdohk cursor-ui-t3l3uh cursor-ui-7pq1vu cursor-ui-6ekqhr cursor-ui-1k57tk5 cursor-ui-4xl6zf cursor-ui-1t137rt cursor-ui-9v5kkp cursor-ui-1uczgqu cursor-ui-8w47nc cursor-ui-1wfwxd8 cursor-ui-y9f4xx"
      };
    let l;
    e[3] === Symbol.for("react.memo_cache_sentinel") ? (l = e1("legend", {
      className: pi("ui-usage-table__tabs-label", o.className),
      style: o.style,
      children: "Date range"
    }), e[3] = l) : l = e[3], r = bG("fieldset", {
      className: pi("ui-usage-table__tabs", s.className),
      style: s.style,
      children: [l, dff.map(c => e1("button", {
        type: "button",
        className: pi("ui-usage-table__tab", a.className),
        style: a.style,
        "data-selected": n === c.value ? "" : void 0,
        onClick: () => i(c.value),
        children: c.label
      }, c.value))]
    }), e[0] = n, e[1] = i, e[2] = r;
  } else r = e[2];
  return r;
}