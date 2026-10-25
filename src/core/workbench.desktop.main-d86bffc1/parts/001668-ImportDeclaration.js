import { useState as hf_ } from "./react-runtime/react/esm-index-production.js";
function pf_() {
  return TSh.root;
}
function mf_() {
  return ESh.root;
}
function wSh(e) {
  const t = WCo(34),
    {
      title: n,
      scopeChipLabel: i,
      plugins: r,
      installedPluginIdSet: s,
      onAdd: o,
      onPluginClick: a,
      endCol: c,
      emptyState: l
    } = e,
    [u, h] = hf_(!1);
  if (r.length === 0 && l === void 0) return null;
  let p;
  t[0] !== u || t[1] !== r ? (p = u ? r : r.slice(0, ISh), t[0] = u, t[1] = r, t[2] = p) : p = t[2];
  const g = p,
    f = r.length - g.length;
  let v;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (v = dc(pf_()), t[3] = v) : v = t[3];
  const b = v;
  let y;
  t[4] !== i || t[5] !== n ? (y = Vbe("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-euugli",
    children: i ? Vbe(Zh, {
      content: `Team marketplace for ${i}`,
      openDelay: 20,
      children: Vbe($s, {
        size: "lg",
        weight: "medium",
        color: "primary",
        as: "h3",
        children: n
      })
    }) : Vbe($s, {
      size: "lg",
      weight: "medium",
      color: "primary",
      as: "h3",
      children: n
    })
  }), t[4] = i, t[5] = n, t[6] = y) : y = t[6];
  let w;
  t[7] !== c || t[8] !== y ? (w = iit("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1qughib cursor-ui-exx8yu cursor-ui-1yxiud8 cursor-ui-18d9i69 cursor-ui-yab65l",
    children: [y, c]
  }), t[7] = c, t[8] = y, t[9] = w) : w = t[9];
  const E = w;
  if (r.length === 0) {
    let F;
    return t[10] !== l || t[11] !== E || t[12] !== b.className || t[13] !== b.style ? (F = iit("div", {
      className: b.className,
      style: b.style,
      children: [E, l]
    }), t[10] = l, t[11] = E, t[12] = b.className, t[13] = b.style, t[14] = F) : F = t[14], F;
  }
  const x = b.className,
    A = b.style;
  let M;
  if (t[15] !== s || t[16] !== o || t[17] !== a || t[18] !== g) {
    let F;
    t[20] !== s || t[21] !== o || t[22] !== a ? (F = H => Vbe(gf_, {
      title: H.displayName,
      description: H.description,
      icon: AG(H, 32),
      action: Vbe(ff_, {
        installed: s.has(H.id),
        onAdd: () => o(H)
      }),
      onClick: () => a(H)
    }, H.id), t[20] = s, t[21] = o, t[22] = a, t[23] = F) : F = t[23], M = g.map(F), t[15] = s, t[16] = o, t[17] = a, t[18] = g, t[19] = M;
  } else M = t[19];
  let D;
  t[24] !== M ? (D = Vbe("div", {
    className: "cursor-ui-rvj5dj cursor-ui-nby9oq cursor-ui-jw786u cursor-ui-j1vagl cursor-ui-fbz45d",
    children: M
  }), t[24] = M, t[25] = D) : D = t[25];
  let L;
  t[26] !== f ? (L = f > 0 && iit("button", {
    type: "button",
    className: "cursor-ui-jyslct cursor-ui-jbqb8w cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4 cursor-ui-13ly8rp cursor-ui-1yxiud8 cursor-ui-1xlntvz cursor-ui-yab65l cursor-ui-1om1abp cursor-ui-jb2p0i cursor-ui-1wm8ruf cursor-ui-1e4uaio cursor-ui-xs50az cursor-ui-dpxx8g cursor-ui-1ypdohk cursor-ui-1043rbw cursor-ui-qcrz7y",
    onClick: () => h(!0),
    children: ["Show ", f, " more"]
  }), t[26] = f, t[27] = L) : L = t[27];
  let O;
  return t[28] !== E || t[29] !== b.className || t[30] !== b.style || t[31] !== D || t[32] !== L ? (O = iit("div", {
    className: x,
    style: A,
    children: [E, D, L]
  }), t[28] = E, t[29] = b.className, t[30] = b.style, t[31] = D, t[32] = L, t[33] = O) : O = t[33], O;
}
function gf_(e) {
  const t = WCo(20),
    {
      title: n,
      description: i,
      icon: r,
      leadingContent: s,
      action: o,
      onClick: a
    } = e;
  let c;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (c = dc(mf_()), t[0] = c) : c = t[0];
  const l = c;
  let u;
  t[1] !== r ? (u = r ? Vbe("div", {
    className: "cursor-ui-78zum5 cursor-ui-2lah0s cursor-ui-6s0dn4 cursor-ui-l56j7k cursor-ui-1tsk5d4 cursor-ui-tsj531 cursor-ui-1043rbw cursor-ui-6ikm8r cursor-ui-10wlt62",
    children: r
  }) : null, t[1] = r, t[2] = u) : u = t[2];
  let h;
  t[3] !== n ? (h = Vbe($s, {
    size: "md",
    weight: "medium",
    truncate: !0,
    children: n
  }), t[3] = n, t[4] = h) : h = t[4];
  let p;
  t[5] !== i ? (p = i ? Vbe($s, {
    size: "sm",
    color: "secondary",
    className: "cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-lyipyv cursor-ui-uxw1ft",
    truncate: !0,
    children: i
  }) : null, t[5] = i, t[6] = p) : p = t[6];
  let g;
  t[7] !== h || t[8] !== p ? (g = iit("div", {
    className: "cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-dt5ytf cursor-ui-5cdhqx cursor-ui-euugli",
    children: [h, p]
  }), t[7] = h, t[8] = p, t[9] = g) : g = t[9];
  let f;
  t[10] !== s || t[11] !== a || t[12] !== u || t[13] !== g ? (f = iit("button", {
    type: "button",
    className: "cursor-ui-15bjb6t cursor-ui-1pd3egz cursor-ui-1t35e8 cursor-ui-1qlqyl8 cursor-ui-jb2p0i cursor-ui-j3b58b cursor-ui-at24cr cursor-ui-1yf7rl7 cursor-ui-dj266r cursor-ui-1uhho1l cursor-ui-18d9i69 cursor-ui-1xpa7k cursor-ui-exx8yu cursor-ui-1b16gh4 cursor-ui-1sy0etr cursor-ui-11pwa6s cursor-ui-1ejq31n cursor-ui-yj58a3 cursor-ui-1qhh985 cursor-ui-gfja2r cursor-ui-972fbf cursor-ui-jbqb8w cursor-ui-1lugfcp cursor-ui-jyslct cursor-ui-78zum5 cursor-ui-1iyjqo2 cursor-ui-s83m0k cursor-ui-dl72j9 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-1oot3zn cursor-ui-1heor9g cursor-ui-dpxx8g cursor-ui-1ypdohk cursor-ui-euugli",
    onClick: a,
    children: [s, u, g]
  }), t[10] = s, t[11] = a, t[12] = u, t[13] = g, t[14] = f) : f = t[14];
  let v;
  t[15] !== o ? (v = o ? Vbe("div", {
    className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-2lah0s",
    children: o
  }) : null, t[15] = o, t[16] = v) : v = t[16];
  let b;
  return t[17] !== f || t[18] !== v ? (b = iit("div", {
    className: l.className,
    style: l.style,
    children: [f, v]
  }), t[17] = f, t[18] = v, t[19] = b) : b = t[19], b;
}
function ff_(e) {
  const t = WCo(9),
    {
      installed: n,
      onAdd: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-1gv78wz cursor-ui-1cea8gx cursor-ui-11twubx cursor-ui-19aaqeu cursor-ui-1dsx48b"
    },
    1: {
      className: "cursor-ui-1gv78wz cursor-ui-1cea8gx cursor-ui-11twubx cursor-ui-19aaqeu cursor-ui-1dsx48b cursor-ui-1fzehxr"
    }
  }, t[0] = r) : r = t[0];
  const s = r[!!n << 0];
  let o;
  t[1] !== n ? (o = n ? Vbe(ki, {
    name: "check",
    size: "sm",
    "aria-hidden": !0
  }) : null, t[1] = n, t[2] = o) : o = t[2];
  const a = n ? "Added" : "Add";
  let c;
  return t[3] !== n || t[4] !== i || t[5] !== s.className || t[6] !== o || t[7] !== a ? (c = iit(Sr, {
    variant: "secondary",
    size: "sm",
    rounded: !0,
    onClick: i,
    disabled: n,
    className: s.className,
    style: CSh,
    children: [o, a]
  }), t[3] = n, t[4] = i, t[5] = s.className, t[6] = o, t[7] = a, t[8] = c) : c = t[8], c;
}
var CSh,
  TSh,
  ESh,
  ISh,
  vf_ = W({
    "MarketplaceSection.js"() {
      "use strict";

      I(), mi(), mB(), CSh = {
        height: "auto"
      }, TSh = {
        root: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          kOIVth: "cursor-ui-1oot3zn",
          k9g6sI: "cursor-ui-12h1iku",
          $$css: !0
        }
      }, ESh = {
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
      }, ISh = 4;
    }
  });
import { jsx as MJi, jsxs as xSh } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as _f_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function bf_(e) {
  const t = _f_(14),
    {
      title: n,
      onManage: i,
      onRemove: r,
      isRemoving: s
    } = e,
    o = s === void 0 ? !1 : s,
    a = `${n} options`;
  let c;
  t[0] !== a ? (c = MJi(Pi.Trigger, {
    children: MJi(rp, {
      icon: "ellipsis",
      variant: "ghost",
      size: "sm",
      "aria-label": a
    })
  }), t[0] = a, t[1] = c) : c = t[1];
  const l = `${n} options`;
  let u;
  t[2] !== i ? (u = i && MJi(Pi.Item, {
    onSelect: i,
    children: "Manage Marketplace"
  }), t[2] = i, t[3] = u) : u = t[3];
  let h;
  t[4] !== o || t[5] !== r ? (h = r && MJi(Pi.Item, {
    onSelect: r,
    disabled: o,
    children: o ? "Removing..." : "Remove"
  }), t[4] = o, t[5] = r, t[6] = h) : h = t[6];
  let p;
  t[7] !== l || t[8] !== u || t[9] !== h ? (p = xSh(Pi.Content, {
    "aria-label": l,
    children: [u, h]
  }), t[7] = l, t[8] = u, t[9] = h, t[10] = p) : p = t[10];
  let g;
  return t[11] !== c || t[12] !== p ? (g = xSh(Pi, {
    children: [c, p]
  }), t[11] = c, t[12] = p, t[13] = g) : g = t[13], g;
}
var yf_ = W({
  "MarketplaceSectionEndCol.js"() {
    "use strict";

    I(), mi();
  }
});
import { jsx as Sf_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as kf_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function ASh(e) {
  const t = kf_(110),
    {
      servers: n,
      configureServerId: i,
      onConfigureServerIdChange: r,
      mcp: s,
      resolveUninstallPlugin: o,
      confirmUninstall: a,
      onUninstallPlugin: c
    } = e;
  if (i === null) return null;
  let l, u, h, p;
  if (t[0] !== i || t[1] !== c || t[2] !== o || t[3] !== n) {
    p = Symbol.for("react.early_return_sentinel");
    e: {
      let ne;
      if (t[8] !== i ? (ne = oe => oe.id === i, t[8] = i, t[9] = ne) : ne = t[9], u = n.find(ne), u?.configureModel === void 0) {
        p = null;
        break e;
      }
      l = u.configureModel, h = c === void 0 ? void 0 : o?.(u);
    }
    t[0] = i, t[1] = c, t[2] = o, t[3] = n, t[4] = l, t[5] = u, t[6] = h, t[7] = p;
  } else l = t[4], u = t[5], h = t[6], p = t[7];
  if (p !== Symbol.for("react.early_return_sentinel")) return p;
  const g = h,
    f = g?.displayName;
  let v;
  t[10] !== a || t[11] !== r || t[12] !== c || t[13] !== g ? (v = g === void 0 || c === void 0 ? void 0 : () => {
    (a?.(g) ?? Promise.resolve(!0)).then(ne => {
      ne && (r(null), c(g));
    });
  }, t[10] = a, t[11] = r, t[12] = c, t[13] = g, t[14] = v) : v = t[14];
  let b;
  t[15] !== r ? (b = ne => {
    ne || r(null);
  }, t[15] = r, t[16] = b) : b = t[16];
  let y, w, E, x;
  t[17] !== u.id || t[18] !== s ? (y = () => s.onReloadMcp(u.id), w = () => s.onShowMcpOutput(u.id), E = (ne, oe) => s.onToggleMcpTool(u.id, oe), x = s.onSetMcpToolGroupPolicy === void 0 ? void 0 : (ne, oe, ce) => s.onSetMcpToolGroupPolicy?.(u.id, oe, ce), t[17] = u.id, t[18] = s, t[19] = y, t[20] = w, t[21] = E, t[22] = x) : (y = t[19], w = t[20], E = t[21], x = t[22]);
  let A, M, D, L, O, F;
  t[23] !== s ? (A = (ne, oe, ce) => s.onToggleMcpServerSource?.(ne.identifier, oe.id, ce), M = (ne, oe) => s.onOpenMcpServerSource?.(ne.identifier, oe.id), D = (ne, oe) => s.onAuthenticateMcpEnvironment?.(ne.identifier, oe.id), L = (ne, oe) => s.onCancelMcpAuthEnvironment?.(ne.identifier, oe.id), O = (ne, oe) => s.onLogoutMcpEnvironment?.(ne.identifier, oe.id), F = (ne, oe) => s.onRetryMcpEnvironment?.(ne.identifier, oe.id), t[23] = s, t[24] = A, t[25] = M, t[26] = D, t[27] = L, t[28] = O, t[29] = F) : (A = t[24], M = t[25], D = t[26], L = t[27], O = t[28], F = t[29]);
  let H;
  t[30] !== u.canAddCloudAccount || t[31] !== u.id || t[32] !== s ? (H = u.canAddCloudAccount === !0 && s.onAddCloudMcpAccount !== void 0 ? (ne, oe) => s.onAddCloudMcpAccount?.(u.id, oe) : void 0, t[30] = u.canAddCloudAccount, t[31] = u.id, t[32] = s, t[33] = H) : H = t[33];
  let B;
  t[34] !== u.canAddToComputer || t[35] !== u.id || t[36] !== s || t[37] !== r ? (B = u.canAddToComputer === !0 && s.onAddMcpToComputer !== void 0 ? () => (r(null), s.onAddMcpToComputer?.(u.id)) : void 0, t[34] = u.canAddToComputer, t[35] = u.id, t[36] = s, t[37] = r, t[38] = B) : B = t[38];
  let G;
  t[39] !== u.canAddCloudAccount || t[40] !== u.id || t[41] !== s ? (G = u.canAddCloudAccount === !0 && s.onRemoveCloudMcpAccount !== void 0 ? (ne, oe) => s.onRemoveCloudMcpAccount?.(u.id, oe.id) : void 0, t[39] = u.canAddCloudAccount, t[40] = u.id, t[41] = s, t[42] = G) : G = t[42];
  let j;
  t[43] !== u.canAddCloudAccount || t[44] !== u.id || t[45] !== s ? (j = u.canAddCloudAccount === !0 && s.onRenameCloudMcpAccount !== void 0 ? (ne, oe, ce) => s.onRenameCloudMcpAccount?.(u.id, oe.id, ce) : void 0, t[43] = u.canAddCloudAccount, t[44] = u.id, t[45] = s, t[46] = j) : j = t[46];
  let q;
  t[47] !== u.canMoveToAccount || t[48] !== u.id || t[49] !== s ? (q = u.canMoveToAccount === !0 && s.onMoveMcpToAccount !== void 0 ? () => s.onMoveMcpToAccount?.(u.id) : void 0, t[47] = u.canMoveToAccount, t[48] = u.id, t[49] = s, t[50] = q) : q = t[50];
  let z;
  t[51] !== u.canRemoveFromAccount || t[52] !== u.id || t[53] !== s || t[54] !== r ? (z = u.canRemoveFromAccount === !0 && s.onRemoveMcpFromAccount !== void 0 ? async () => {
    (await s.onRemoveMcpFromAccount?.(u.id)) === !0 && r(null);
  } : void 0, t[51] = u.canRemoveFromAccount, t[52] = u.id, t[53] = s, t[54] = r, t[55] = z) : z = t[55];
  let Y;
  t[56] !== u.canEditInAccount || t[57] !== u.id || t[58] !== s || t[59] !== r ? (Y = u.canEditInAccount === !0 && s.onEditMcpInAccount !== void 0 ? () => {
    r(null), s.onEditMcpInAccount?.(u.id);
  } : void 0, t[56] = u.canEditInAccount, t[57] = u.id, t[58] = s, t[59] = r, t[60] = Y) : Y = t[60];
  let Z;
  t[61] !== u.id || t[62] !== s ? (Z = s.onSetMcpPlacement === void 0 ? void 0 : (ne, oe) => s.onSetMcpPlacement?.(u.id, oe), t[61] = u.id, t[62] = s, t[63] = Z) : Z = t[63];
  let X;
  t[64] !== u.id || t[65] !== s ? (X = s.onSignInMcpOnServer === void 0 ? void 0 : () => s.onSignInMcpOnServer?.(u.id), t[64] = u.id, t[65] = s, t[66] = X) : X = t[66];
  let K;
  t[67] !== u.id || t[68] !== s ? (K = s.onResetMcpPlacement === void 0 ? void 0 : () => s.onResetMcpPlacement?.(u.id), t[67] = u.id, t[68] = s, t[69] = K) : K = t[69];
  let Q;
  t[70] !== u.id || t[71] !== s ? (Q = s.onOpenMcpPlacementDeclaration === void 0 ? void 0 : () => s.onOpenMcpPlacementDeclaration?.(u.id), t[70] = u.id, t[71] = s, t[72] = Q) : Q = t[72];
  let te;
  t[73] !== u.id || t[74] !== s ? (te = s.onSetMcpRunLocally === void 0 ? void 0 : (ne, oe) => s.onSetMcpRunLocally?.(u.id, oe), t[73] = u.id, t[74] = s, t[75] = te) : te = t[75];
  let ee;
  return t[76] !== l || t[77] !== u.canReload || t[78] !== u.compactEnvironments || t[79] !== u.placement || t[80] !== u.runLocally || t[81] !== u.toolGroupPolicy || t[82] !== u.toolGroups || t[83] !== u.tools || t[84] !== A || t[85] !== M || t[86] !== D || t[87] !== L || t[88] !== O || t[89] !== F || t[90] !== H || t[91] !== B || t[92] !== G || t[93] !== j || t[94] !== q || t[95] !== z || t[96] !== Y || t[97] !== Z || t[98] !== X || t[99] !== K || t[100] !== Q || t[101] !== te || t[102] !== f || t[103] !== v || t[104] !== b || t[105] !== y || t[106] !== w || t[107] !== E || t[108] !== x ? (ee = Sf_(rh_, {
    server: l,
    renderActionMenu: !1,
    renderConfigureDialog: !0,
    configureOpen: !0,
    canReload: u.canReload,
    uninstallPluginName: f,
    onUninstallPlugin: v,
    onConfigureOpenChange: b,
    onReload: y,
    onShowOutput: w,
    onToggleTool: E,
    onChangeToolGroupPolicy: x,
    tools: u.tools,
    toolGroups: u.toolGroups,
    toolGroupPolicy: u.toolGroupPolicy,
    onToggleSourceEnabled: A,
    onOpenSourceFile: M,
    onAuthenticateEnvironment: D,
    onCancelAuthEnvironment: L,
    onLogoutEnvironment: O,
    onRetryEnvironment: F,
    onAddCloudAccount: H,
    onAddToComputer: B,
    onRemoveCloudAccount: G,
    onRenameCloudAccount: j,
    onMoveToAccount: q,
    onDelete: z,
    deleteLabel: "Remove from account",
    onEdit: Y,
    placement: u.placement,
    onSetPlacement: Z,
    onSignInOnServer: X,
    onResetPlacement: K,
    onOpenPlacementDeclaration: Q,
    runLocally: u.runLocally,
    onSetRunLocally: te,
    compactEnvironments: u.compactEnvironments
  }), t[76] = l, t[77] = u.canReload, t[78] = u.compactEnvironments, t[79] = u.placement, t[80] = u.runLocally, t[81] = u.toolGroupPolicy, t[82] = u.toolGroups, t[83] = u.tools, t[84] = A, t[85] = M, t[86] = D, t[87] = L, t[88] = O, t[89] = F, t[90] = H, t[91] = B, t[92] = G, t[93] = j, t[94] = q, t[95] = z, t[96] = Y, t[97] = Z, t[98] = X, t[99] = K, t[100] = Q, t[101] = te, t[102] = f, t[103] = v, t[104] = b, t[105] = y, t[106] = w, t[107] = E, t[108] = x, t[109] = ee) : ee = t[109], ee;
}
var wf_ = W({
  "McpConfigureDialog.js"() {
    "use strict";

    I(), sh_();
  }
});
import { jsxs as RSh, Fragment as Cf_, jsx as DJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Tf_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ef_(e) {
  return `${e} will be removed from your Cursor account, not just this window. Grok Bot and cloud agents will lose it too until you reinstall it.`;
}
function MSh(e) {
  const t = Tf_(10),
    {
      plugin: n,
      onConfirm: i,
      onCancel: r
    } = e,
    s = n !== null;
  let o;
  t[0] !== r ? (o = l => {
    l || r();
  }, t[0] = r, t[1] = o) : o = t[1];
  let a;
  t[2] !== r || t[3] !== i || t[4] !== n ? (a = n !== null && RSh(Cf_, {
    children: [DJi(Ql.Header, {
      title: `Uninstall ${n.displayName}?`,
      description: Ef_(n.displayName)
    }), RSh(Ql.Footer, {
      children: [DJi(Sr, {
        variant: "text",
        size: "lg",
        onClick: r,
        children: "Cancel"
      }), DJi(Sr, {
        variant: "outline",
        size: "lg",
        onClick: i,
        children: "Uninstall"
      })]
    })]
  }), t[2] = r, t[3] = i, t[4] = n, t[5] = a) : a = t[5];
  let c;
  return t[6] !== s || t[7] !== o || t[8] !== a ? (c = DJi(Ql, {
    open: s,
    onOpenChange: o,
    size: "md",
    "aria-label": "Uninstall plugin confirmation",
    children: a
  }), t[6] = s, t[7] = o, t[8] = a, t[9] = c) : c = t[9], c;
}
var If_ = W({
  "PluginUninstallConfirmDialog.js"() {
    "use strict";

    I(), mi();
  }
});
function xf_(e) {
  const t = [],
    n = [],
    i = [];
  for (const s of e) s.userId !== void 0 ? t.push(s) : s.teamId !== void 0 ? n.push(s) : i.push(s);
  const r = (s, o) => PJi(s).localeCompare(PJi(o));
  return t.sort(r), n.sort(r), i.sort(r), {
    userMarketplaces: t,
    teamMarketplaces: n,
    globalMarketplaces: i
  };
}
function Af_(e, t) {
  if (e.kind === "marketplace") {
    const n = [...t.userMarketplaces, ...t.teamMarketplaces, ...t.globalMarketplaces].find(i => i.id === e.marketplaceId);
    return n === void 0 ? {
      kind: "scope",
      scope: "all"
    } : {
      kind: "marketplace",
      marketplace: n
    };
  }
  switch (e.scope) {
    case "personal":
      return t.userMarketplaces.length > 0 ? {
        kind: "scope",
        scope: "personal"
      } : {
        kind: "scope",
        scope: "all"
      };
    case "team":
      return t.teamMarketplaces.length > 0 ? {
        kind: "scope",
        scope: "team"
      } : {
        kind: "scope",
        scope: "all"
      };
    default:
      return {
        kind: "scope",
        scope: e.scope
      };
  }
}
function Rf_(e, t, n) {
  if (e.kind === "marketplace") return [e.marketplace];
  switch (e.scope) {
    case "all":
      return t;
    case "personal":
      return n.userMarketplaces;
    case "team":
      return n.teamMarketplaces;
    case "cursor":
      return;
  }
}
function Mf_(e) {
  if (e.effective.kind === "marketplace") return LSh({
    marketplaces: [e.effective.marketplace],
    allMarketplacePlugins: e.allMarketplacePlugins,
    pluginsByMarketplaceId: e.pluginsByMarketplaceId
  });
  switch (e.effective.scope) {
    case "all":
      return [...e.allMarketplacePlugins];
    case "cursor":
      return e.allMarketplacePlugins.filter(jCo);
    case "personal":
    case "team":
      return LSh({
        marketplaces: e.scopedMarketplaces ?? [],
        allMarketplacePlugins: e.allMarketplacePlugins,
        pluginsByMarketplaceId: e.pluginsByMarketplaceId
      });
  }
}
function DSh(e) {
  return e.kind === "scope" && e.scope === "all";
}
function Df_(e) {
  return e.kind === "marketplace" ? e.marketplace.teamId !== void 0 : e.scope === "team";
}
function Pf_(e) {
  if (e !== void 0) return e.flatMap(t => {
    const n = t.principalKind ?? t.principal_kind,
      i = t.principalId ?? t.principal_id ?? "";
    if (n === void 0 || i.length === 0) return [];
    const r = OSh.find(s => NSh[s] === n);
    return r === void 0 ? [] : [{
      principalKind: r,
      principalId: i
    }];
  });
}
function Lf_(e) {
  if (e.id === void 0 || e.id === null) return;
  const t = e.teamConfig?.directoryGroupIds ?? e.team_config?.directory_group_ids,
    n = e.teamConfig?.accessGrants ?? e.team_config?.access_grants,
    i = e.requiredPluginInstalls ?? e.required_plugin_installs;
  return {
    id: String(e.id),
    name: e.name ?? "",
    displayName: e.displayName ?? e.display_name ?? void 0,
    description: e.description ?? void 0,
    gitUrl: e.gitUrl ?? e.git_url ?? void 0,
    gitRef: e.gitRef ?? e.git_ref ?? void 0,
    userId: e.userId ?? e.user_id ?? void 0,
    teamId: e.teamId ?? e.team_id ?? void 0,
    directoryGroupIds: t ? Array.from(t, r => Number(r)) : void 0,
    accessGrants: Pf_(n),
    requiredPluginInstalls: i ? Array.from(i, r => ({
      pluginId: String(r.pluginId ?? r.plugin_id ?? ""),
      directoryGroupIds: Array.from(r.directoryGroupIds ?? r.directory_group_ids ?? [], s => Number(s))
    })) : void 0,
    autoReindex: e.autoReindex ?? e.auto_reindex ?? void 0,
    isDefault: e.isDefault ?? e.is_default ?? void 0,
    allowUserPublish: e.allowUserPublish ?? e.allow_user_publish ?? void 0,
    distributionGitUrl: e.distributionGitUrl ?? e.distribution_git_url ?? void 0
  };
}
function GCo(e) {
  const t = e?.trim();
  return !t || t === LJi;
}
function jCo(e) {
  return GCo(e.marketplace?.name);
}
function PSh(e) {
  return e.publisher?.isUserOwned === !0 && !jCo(e);
}
function LSh(e) {
  const t = new Set(),
    n = [];
  for (const i of e.marketplaces) {
    const s = e.pluginsByMarketplaceId?.get(i.id) ?? e.allMarketplacePlugins.filter(o => o.marketplace?.name.trim() === i.name);
    for (const o of s) t.has(o.id) || (t.add(o.id), n.push(o));
  }
  return n;
}
function PJi(e) {
  const t = e.displayName?.trim();
  return t || Nf_(e.name);
}
function Nf_(e) {
  const t = e.trim(),
    n = t.split("-").filter(Boolean);
  return n.length === 0 ? t : n.map(i => i.charAt(0).toUpperCase() + i.slice(1)).join(" ");
}
function Of_(e) {
  const t = e.marketplace,
    n = t?.name.trim();
  if (!t || !n || n === LJi) return;
  const i = PJi({
      name: n,
      displayName: t.displayName
    }),
    r = typeof t.teamId == "number";
  return {
    name: n,
    displayName: i,
    isTeamMarketplace: r,
    marketplace: r ? Lf_(t) : void 0
  };
}
function Ff_(e) {
  const t = [];
  e.teamPinnedPlugins.length > 0 && t.push({
    sectionKey: "pinned",
    title: "Pinned",
    scopeChipLabel: e.teamDisplayName,
    plugins: p6t(e.teamPinnedPlugins, e.teamInstallCountByPluginId)
  });
  const n = [],
    i = new Map(),
    r = new Map(),
    s = h => {
      const p = h.publisher;
      if (p === void 0) return;
      const g = p.name.trim() || p.displayName.trim(),
        f = r.get(g);
      if (f === void 0) {
        r.set(g, {
          displayName: p.displayName.trim() || g,
          plugins: [h],
          pluginIds: new Set([h.id])
        });
        return;
      }
      f.pluginIds.has(h.id) || (f.pluginIds.add(h.id), f.plugins.push(h));
    };
  if (e.marketplaces !== void 0) for (const h of e.marketplaces) {
    const p = h.name.trim();
    if (p === "" || p === LJi) continue;
    const g = PJi(h),
      f = typeof h.teamId == "number";
    i.set(p, {
      displayName: g,
      isTeamMarketplace: f,
      marketplace: h,
      plugins: []
    });
  }
  for (const h of e.allMarketplacePlugins) {
    if (PSh(h)) {
      s(h);
      continue;
    }
    const p = Of_(h);
    if (!p) {
      n.push(h);
      continue;
    }
    const g = i.get(p.name);
    g ? g.plugins.push(h) : e.marketplaces === void 0 && i.set(p.name, {
      displayName: p.displayName,
      isTeamMarketplace: p.isTeamMarketplace,
      marketplace: p.marketplace,
      plugins: [h]
    });
  }
  if (e.pluginsByMarketplaceId !== void 0) for (const h of i.values()) {
    const p = h.marketplace?.id;
    if (p === void 0) continue;
    const g = e.pluginsByMarketplaceId.get(p);
    g !== void 0 && (h.plugins = g.filter(f => PSh(f) ? (s(f), !1) : !0));
  }
  const o = e.includeCuratedCategorySections ? mtf(n) : [],
    a = o.find(h => h.categoryKey === VCo),
    c = o.filter(h => h.categoryKey !== VCo);
  a && t.push({
    sectionKey: `category:${a.categoryKey}`,
    title: a.categoryDisplayName,
    plugins: p6t(a.plugins, e.teamInstallCountByPluginId)
  });
  const l = Array.from(i).sort(([, h], [, p]) => h.displayName.localeCompare(p.displayName));
  for (const [h, p] of l) t.push({
    sectionKey: `marketplace:${h}`,
    title: p.displayName,
    scopeChipLabel: p.isTeamMarketplace ? e.teamDisplayName : void 0,
    marketplace: p.marketplace,
    plugins: p6t(p.plugins, e.teamInstallCountByPluginId)
  });
  const u = Array.from(r).sort(([, h], [, p]) => h.displayName.localeCompare(p.displayName));
  for (const [h, p] of u) t.push({
    sectionKey: `publisher:${h}`,
    title: p.displayName,
    plugins: p6t(p.plugins, e.teamInstallCountByPluginId)
  });
  for (const h of c) t.push({
    sectionKey: `category:${h.categoryKey}`,
    title: h.categoryDisplayName,
    plugins: p6t(h.plugins, e.teamInstallCountByPluginId)
  });
  return t;
}
var LJi,
  VCo,
  NSh,
  OSh,
  FSh = W({
    "marketplaceSections.js"() {
      "use strict";

      I(), mi(), LJi = "cursor-public", VCo = "FEATURED", NSh = {
        USER: 1,
        TEAM_MEMBER_GROUP: 2,
        TEAM_ADMIN_GROUP: 3,
        GROUP: 4
      }, OSh = ["USER", "TEAM_MEMBER_GROUP", "TEAM_ADMIN_GROUP", "GROUP"];
    }
  }),
  BSh,
  Bf_ = W({
    "UsageTable.stylex.js"() {
      "use strict";

      I(), BSh = {
        "cursor-ui-rnv2eo": "cursor-ui-rnv2eo",
        $$css: !0
      };
    }
  });
import { jsxs as h4, jsx as o_, Fragment as qCo } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as $qt } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Uf_(e, t) {
  if (e === void 0 && t === void 0) return;
  const n = e ?? 0,
    i = t ?? 0,
    r = n + i;
  if (!(r <= 0)) return i / r;
}
function $f_(e) {
  const t = $qt(4),
    {
      dateRange: n,
      onDateRangeChange: i
    } = e;
  let r;
  if (t[0] !== n || t[1] !== i) {
    const s = {
        className: "cursor-ui-78zum5 cursor-ui-1q0g3np cursor-ui-1a02dak cursor-ui-6s0dn4 cursor-ui-13a6bvl cursor-ui-1jlwbde cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-dj266r cursor-ui-1yf7rl7 cursor-ui-at24cr cursor-ui-j3b58b cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4"
      },
      o = {
        className: "cursor-ui-10l6tqk cursor-ui-1i1rx1s cursor-ui-jm9jq1 cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-1y332i5 cursor-ui-1y7amh cursor-ui-1jyxor1 cursor-ui-h9i6ac cursor-ui-6ikm8r cursor-ui-10wlt62 cursor-ui-zpqnlu cursor-ui-uxw1ft cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-1ejq31n cursor-ui-11pwa6s cursor-ui-1sy0etr cursor-ui-1b16gh4"
      },
      a = {
        className: "cursor-ui-15bjb6t cursor-ui-1t35e8 cursor-ui-jb2p0i cursor-ui-j3b58b cursor-ui-at24cr cursor-ui-1yf7rl7 cursor-ui-dj266r cursor-ui-1uhho1l cursor-ui-1xpa7k cursor-ui-1b16gh4 cursor-ui-1sy0etr cursor-ui-11pwa6s cursor-ui-1ejq31n cursor-ui-yj58a3 cursor-ui-1qhh985 cursor-ui-gfja2r cursor-ui-972fbf cursor-ui-jbqb8w cursor-ui-1lugfcp cursor-ui-jyslct cursor-ui-493x5y cursor-ui-b6dno7 cursor-ui-1dordt6 cursor-ui-1meac5u cursor-ui-f8eauk cursor-ui-1wm8ruf cursor-ui-1pd3egz cursor-ui-hzi931 cursor-ui-1ypdohk cursor-ui-t3l3uh cursor-ui-7pq1vu cursor-ui-6ekqhr cursor-ui-1k57tk5 cursor-ui-4xl6zf cursor-ui-1t137rt cursor-ui-9v5kkp cursor-ui-1uczgqu cursor-ui-8w47nc cursor-ui-1wfwxd8 cursor-ui-y9f4xx"
      };
    let c;
    t[3] === Symbol.for("react.memo_cache_sentinel") ? (c = o_("legend", {
      className: ri("ui-usage-table__tabs-label", o.className),
      style: o.style,
      children: "Date range"
    }), t[3] = c) : c = t[3], r = h4("fieldset", {
      className: ri("ui-usage-table__tabs", s.className),
      style: s.style,
      children: [c, WSh.map(l => o_("button", {
        type: "button",
        className: ri("ui-usage-table__tab", a.className),
        style: a.style,
        "data-selected": n === l.value ? "" : void 0,
        onClick: () => i(l.value),
        children: l.label
      }, l.value))]
    }), t[0] = n, t[1] = i, t[2] = r;
  } else r = t[2];
  return r;
}