function Imf(t) {
  const e = NAn(64),
    {
      server: n,
      showDivider: i,
      actions: r,
      showSourceLabel: s
    } = t,
    {
      onAuthenticateMcp: o,
      onCancelMcpAuth: a,
      onConfigureServer: l
    } = r,
    c = !n.enabled,
    u = n.attentionAction === "authenticate",
    d = n.connectProgressLabel !== void 0;
  let h;
  e[0] !== l || e[1] !== n.id ? (h = () => l(n.id), e[0] = l, e[1] = n.id, e[2] = h) : h = e[2];
  const p = h;
  let f, g;
  e[3] !== n ? (f = a7k(n), g = l7k(f), e[3] = n, e[4] = f, e[5] = g) : (f = e[4], g = e[5]);
  const _ = g,
    b = n.name;
  let y;
  e[6] !== i ? (y = Cc(Xos.outer, i && Kh.rowDivided), e[6] = i, e[7] = y) : y = e[7];
  let S;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (S = Cc(Kh.row), e[8] = S) : S = e[8];
  let k;
  e[9] !== c ? (k = Cc(Xos.iconButton, Kh.iconWrap, c && Kh.rowBodyMuted), e[9] = c, e[10] = k) : k = e[10];
  let w;
  e[11] !== n.iconUrl ? (w = MM(Y7k, {
    iconUrl: n.iconUrl
  }), e[11] = n.iconUrl, e[12] = w) : w = e[12];
  let T;
  e[13] !== _ || e[14] !== f ? (T = _ !== void 0 && MM("span", {
    "data-status": f,
    ...Cc(Kh.mcpDot, _ === "error" && Kh.mcpDotError, _ === "warning" && Kh.mcpDotWarning),
    "aria-hidden": !0
  }), e[13] = _, e[14] = f, e[15] = T) : T = e[15];
  let I;
  e[16] !== p || e[17] !== k || e[18] !== w || e[19] !== T ? (I = rEt("button", {
    type: "button",
    ...k,
    onClick: p,
    tabIndex: -1,
    "aria-hidden": !0,
    children: [w, T]
  }), e[16] = p, e[17] = k, e[18] = w, e[19] = T, e[20] = I) : I = e[20];
  const A = `Configure ${n.name}`;
  let P;
  e[21] !== c ? (P = Cc(Xos.rowTextButton, Kh.rowText, c && Kh.rowBodyMuted), e[21] = c, e[22] = P) : P = e[22];
  let M;
  e[23] !== n.name ? (M = MM(Jt, {
    size: "md",
    color: "primary",
    truncate: !0,
    "data-mcp-name": "",
    children: n.name
  }), e[23] = n.name, e[24] = M) : M = e[24];
  let N;
  e[25] !== n.runsLocallyByOverride ? (N = n.runsLocallyByOverride === !0 && MM(DD, {
    variant: "filled",
    color: "secondary",
    size: "sm",
    "data-mcp-local-tag": "",
    children: "Local"
  }), e[25] = n.runsLocallyByOverride, e[26] = N) : N = e[26];
  let O;
  e[27] !== n || e[28] !== s ? (O = s && MM(DD, {
    variant: "filled",
    color: "secondary",
    size: "sm",
    children: u7k(n)
  }), e[27] = n, e[28] = s, e[29] = O) : O = e[29];
  let U;
  e[30] !== M || e[31] !== N || e[32] !== O ? (U = rEt("span", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli cursor-ui-193iq5w cursor-ui-6ikm8r",
    children: [M, N, O]
  }), e[30] = M, e[31] = N, e[32] = O, e[33] = U) : U = e[33];
  let j;
  e[34] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    className: "cursor-ui-euugli cursor-ui-193iq5w"
  }, e[34] = j) : j = e[34];
  const $ = j.className;
  let H;
  e[35] === Symbol.for("react.memo_cache_sentinel") ? (H = {
    className: "cursor-ui-euugli cursor-ui-193iq5w"
  }, e[35] = H) : H = e[35];
  const W = H.style;
  let z;
  e[36] !== n ? (z = c7k(n), e[36] = n, e[37] = z) : z = e[37];
  let K;
  e[38] !== z ? (K = MM(Jt, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    "data-mcp-byline": "",
    className: $,
    style: W,
    children: z
  }), e[38] = z, e[39] = K) : K = e[39];
  let G;
  e[40] !== p || e[41] !== A || e[42] !== P || e[43] !== U || e[44] !== K ? (G = rEt("button", {
    type: "button",
    "aria-label": A,
    ...P,
    onClick: p,
    children: [U, K]
  }), e[40] = p, e[41] = A, e[42] = P, e[43] = U, e[44] = K, e[45] = G) : G = e[45];
  let Y;
  e[46] === Symbol.for("react.memo_cache_sentinel") ? (Y = Cc(Kh.rowAction), e[46] = Y) : Y = e[46];
  let Q;
  e[47] !== u || e[48] !== d || e[49] !== o || e[50] !== a || e[51] !== n.connectProgressLabel || e[52] !== n.id ? (Q = d ? MM(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    "data-mcp-auth-progress": "",
    className: Cc(Kh.mcpProgress).className,
    onClick: () => a(n.id),
    leadingIcon: {
      name: "circle-dashed",
      modifier: "spin"
    },
    children: n.connectProgressLabel
  }) : u ? MM(Fn, {
    variant: "text",
    tone: "accent",
    size: "sm",
    "data-mcp-connect": "",
    onClick: () => o(n.id),
    children: "Authenticate"
  }) : null, e[47] = u, e[48] = d, e[49] = o, e[50] = a, e[51] = n.connectProgressLabel, e[52] = n.id, e[53] = Q) : Q = e[53];
  let X;
  e[54] !== Q ? (X = MM("div", {
    ...Y,
    children: Q
  }), e[54] = Q, e[55] = X) : X = e[55];
  let ee;
  e[56] !== G || e[57] !== X || e[58] !== I ? (ee = rEt("div", {
    ...S,
    children: [I, G, X]
  }), e[56] = G, e[57] = X, e[58] = I, e[59] = ee) : ee = e[59];
  let te;
  return e[60] !== n.name || e[61] !== ee || e[62] !== y ? (te = MM("div", {
    "data-mcp-manage-server": b,
    ...y,
    children: ee
  }), e[60] = n.name, e[61] = ee, e[62] = y, e[63] = te) : te = e[63], te;
}
var Xos,
  $ol = L({
    "CustomizeManageMcp.js"() {
      "use strict";

      E(), Rt(), H4(), Nat(), Lat(), jIi(), Vos(), Kos(), H7k(), V7k(), Xos = {
        outer: {
          k1xSpc: "cursor-ui-78zum5",
          kXwgrk: "cursor-ui-dt5ytf",
          k7Eaqz: "cursor-ui-euugli",
          $$css: !0
        },
        rowTextButton: {
          kkrTdU: "cursor-ui-1ypdohk",
          k9WMMc: "cursor-ui-dpxx8g",
          kMwMTN: "cursor-ui-1heor9g",
          kLWn49: "cursor-ui-15bjb6t",
          k63SB2: "cursor-ui-1pd3egz",
          kKX8nH: "cursor-ui-1t35e8",
          kGuDYH: "cursor-ui-1qlqyl8",
          kMv6JI: "cursor-ui-jb2p0i",
          koQZXg: "cursor-ui-j3b58b",
          k1K539: "cursor-ui-at24cr",
          km5ZXQ: "cursor-ui-1yf7rl7",
          keoZOQ: "cursor-ui-dj266r",
          kE3dHu: "cursor-ui-1uhho1l",
          kGO01o: "cursor-ui-18d9i69",
          kpe85a: "cursor-ui-1xpa7k",
          kLKAdn: "cursor-ui-exx8yu",
          k4WBpm: "cursor-ui-1b16gh4",
          kfdmCh: "cursor-ui-1sy0etr",
          kSWEuD: "cursor-ui-11pwa6s",
          kPef9Z: "cursor-ui-1ejq31n",
          kZ1KPB: "cursor-ui-yj58a3",
          kt9PQ7: "cursor-ui-1qhh985",
          kWqL5O: "cursor-ui-gfja2r",
          kEafiO: "cursor-ui-972fbf",
          kWkggS: "cursor-ui-jbqb8w",
          k3lkva: "cursor-ui-1lugfcp",
          kysU6D: "cursor-ui-jyslct",
          kGNEyG: "cursor-ui-1cy8zhl",
          kaIpWk: "cursor-ui-1043rbw",
          kzQI83: "cursor-ui-1iyjqo2",
          kmuXW: "cursor-ui-s83m0k",
          kCS8Yb: "cursor-ui-1t1x2f9",
          k7Eaqz: "cursor-ui-euugli",
          kXHlph: "cursor-ui-6ikm8r",
          kORKVm: "cursor-ui-10wlt62",
          $$css: !0
        },
        iconButton: {
          kkrTdU: "cursor-ui-1ypdohk",
          k9WMMc: "cursor-ui-dpxx8g",
          kMwMTN: "cursor-ui-1heor9g",
          kLWn49: "cursor-ui-15bjb6t",
          k63SB2: "cursor-ui-1pd3egz",
          kKX8nH: "cursor-ui-1t35e8",
          kGuDYH: "cursor-ui-1qlqyl8",
          kMv6JI: "cursor-ui-jb2p0i",
          koQZXg: "cursor-ui-j3b58b",
          k1K539: "cursor-ui-at24cr",
          km5ZXQ: "cursor-ui-1yf7rl7",
          keoZOQ: "cursor-ui-dj266r",
          kE3dHu: "cursor-ui-1uhho1l",
          kGO01o: "cursor-ui-18d9i69",
          kpe85a: "cursor-ui-1xpa7k",
          kLKAdn: "cursor-ui-exx8yu",
          k4WBpm: "cursor-ui-1b16gh4",
          kfdmCh: "cursor-ui-1sy0etr",
          kSWEuD: "cursor-ui-11pwa6s",
          kPef9Z: "cursor-ui-1ejq31n",
          kZ1KPB: "cursor-ui-yj58a3",
          kt9PQ7: "cursor-ui-1qhh985",
          kWqL5O: "cursor-ui-gfja2r",
          kEafiO: "cursor-ui-972fbf",
          kWkggS: "cursor-ui-jbqb8w",
          k3lkva: "cursor-ui-1lugfcp",
          kysU6D: "cursor-ui-jyslct",
          $$css: !0
        }
      };
    }
  });
import { jsx as FCe, jsxs as Qos, Fragment as Z7k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Hol } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as J7k } from "./react-runtime/react/esm-index-production.js";
function xmf(t) {
  return FCe($t, {
    name: t,
    size: "sm",
    style: Rmf,
    "aria-hidden": !0
  });
}
function e8k(t) {
  const e = Hol(3),
    {
      leading: n,
      children: i
    } = t;
  let r;
  return e[0] !== i || e[1] !== n ? (r = FCe(mn.Trigger, {
    children: FCe(gne, {
      "aria-label": "Manage scope",
      hug: !0,
      leading: n,
      rootStyle: Kh.scopeTrigger,
      shape: "pill",
      size: "md",
      variant: "ghost",
      children: i
    })
  }), e[0] = i, e[1] = n, e[2] = r) : r = e[2], r;
}
function t8k(t) {
  const e = Hol(56),
    {
      multiselect: n,
      selectedScope: i,
      onSelectedScopeChange: r,
      userDisplayName: s,
      teamDisplayName: o,
      hasTeam: a,
      visibleRepoOptions: l,
      hasWorkspaces: c,
      moreItem: u
    } = t;
  let d;
  e[0] !== i ? (d = rze(i), e[0] = i, e[1] = d) : d = e[1];
  const h = d;
  let p;
  e[2] !== i ? (p = DVt(i), e[2] = i, e[3] = p) : p = e[3];
  const f = p;
  let g;
  e[4] !== i ? (g = new Set(Dbe(i)), e[4] = i, e[5] = g) : g = e[5];
  const _ = g;
  let b;
  e[6] !== c || e[7] !== u ? (b = M => c ? Qos(mn.Section, {
    title: "Workspaces",
    children: [M, u]
  }) : null, e[6] = c, e[7] = u, e[8] = b) : b = e[8];
  const y = b;
  if (n) {
    let M;
    e[9] !== r || e[10] !== i ? (M = () => r(Pol({
      scope: i,
      target: {
        kind: "user"
      }
    })), e[9] = r, e[10] = i, e[11] = M) : M = e[11];
    let N;
    e[12] !== h || e[13] !== M || e[14] !== s ? (N = FCe(mn.CheckboxItem, {
      checked: h,
      description: s,
      onChange: M,
      children: "User"
    }), e[12] = h, e[13] = M, e[14] = s, e[15] = N) : N = e[15];
    let O;
    e[16] !== a || e[17] !== r || e[18] !== i || e[19] !== f || e[20] !== o ? (O = a ? FCe(mn.CheckboxItem, {
      checked: f,
      description: o,
      onChange: () => r(Pol({
        scope: i,
        target: {
          kind: "team"
        }
      })),
      children: "Team"
    }) : null, e[16] = a, e[17] = r, e[18] = i, e[19] = f, e[20] = o, e[21] = O) : O = e[21];
    let U;
    if (e[22] !== r || e[23] !== i || e[24] !== _ || e[25] !== l || e[26] !== y) {
      let $;
      e[28] !== r || e[29] !== i || e[30] !== _ ? ($ = H => FCe(mn.CheckboxItem, {
        checked: _.has(H.id),
        description: H.subtitle,
        onChange: () => r(Pol({
          scope: i,
          target: {
            kind: "workspace",
            id: H.id
          }
        })),
        children: H.displayName
      }, H.id), e[28] = r, e[29] = i, e[30] = _, e[31] = $) : $ = e[31], U = y(l.map($)), e[22] = r, e[23] = i, e[24] = _, e[25] = l, e[26] = y, e[27] = U;
    } else U = e[27];
    let j;
    return e[32] !== N || e[33] !== O || e[34] !== U ? (j = Qos(Z7k, {
      children: [N, O, U]
    }), e[32] = N, e[33] = O, e[34] = U, e[35] = j) : j = e[35], j;
  }
  let S;
  e[36] !== i ? (S = OCe(i), e[36] = i, e[37] = S) : S = e[37];
  let k;
  e[38] !== r ? (k = M => {
    typeof M == "string" && r(Xpf(M));
  }, e[38] = r, e[39] = k) : k = e[39];
  let w;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (w = OCe({
    kind: "user"
  }), e[40] = w) : w = e[40];
  let T;
  e[41] !== w || e[42] !== s ? (T = FCe(mn.RadioItem, {
    value: w,
    description: s,
    closeOnSelect: !0,
    children: "User"
  }), e[41] = w, e[42] = s, e[43] = T) : T = e[43];
  let I;
  e[44] !== a || e[45] !== o ? (I = a ? FCe(mn.RadioItem, {
    value: OCe({
      kind: "team"
    }),
    description: o,
    closeOnSelect: !0,
    children: "Team"
  }) : null, e[44] = a, e[45] = o, e[46] = I) : I = e[46];
  let A;
  e[47] !== l || e[48] !== y ? (A = y(l.map(n8k)), e[47] = l, e[48] = y, e[49] = A) : A = e[49];
  let P;
  return e[50] !== A || e[51] !== S || e[52] !== k || e[53] !== T || e[54] !== I ? (P = Qos(mn.RadioGroup, {
    "aria-label": "Manage scope",
    value: S,
    onValueChange: k,
    children: [T, I, A]
  }), e[50] = A, e[51] = S, e[52] = k, e[53] = T, e[54] = I, e[55] = P) : P = e[55], P;
}
function n8k(t) {
  return FCe(mn.RadioItem, {
    value: OCe({
      kind: "workspace",
      id: t.id
    }),
    description: t.subtitle,
    closeOnSelect: !0,
    children: t.displayName
  }, t.id);
}
function i8k(t) {
  const e = Hol(23),
    {
      triggerLabel: n,
      triggerIconName: i,
      multiselect: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      userDisplayName: a,
      teamDisplayName: l,
      hasTeam: c,
      repoOptions: u
    } = t,
    [d, h] = J7k(!1);
  let p;
  e[0] !== u || e[1] !== d ? (p = d ? u : u.slice(0, Amf), e[0] = u, e[1] = d, e[2] = p) : p = e[2];
  const f = p,
    g = u.length - f.length;
  let _;
  e[3] !== g ? (_ = g > 0 ? FCe(mn.Item, {
    priority: "tertiary",
    leading: xmf("ellipsis"),
    closeOnSelect: !1,
    onSelect: () => h(!0),
    children: `${g} more`
  }) : null, e[3] = g, e[4] = _) : _ = e[4];
  const b = _;
  let y;
  e[5] !== i ? (y = xmf(i), e[5] = i, e[6] = y) : y = e[6];
  let S;
  e[7] !== y || e[8] !== n ? (S = FCe(e8k, {
    leading: y,
    children: n
  }), e[7] = y, e[8] = n, e[9] = S) : S = e[9];
  const k = u.length > 0;
  let w;
  e[10] !== c || e[11] !== b || e[12] !== r || e[13] !== o || e[14] !== s || e[15] !== k || e[16] !== l || e[17] !== a || e[18] !== f ? (w = FCe(mn.Content, {
    "aria-label": "Manage scope",
    maxHeight: 360,
    width: 272,
    children: FCe(t8k, {
      multiselect: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      userDisplayName: a,
      teamDisplayName: l,
      hasTeam: c,
      visibleRepoOptions: f,
      hasWorkspaces: k,
      moreItem: b
    })
  }), e[10] = c, e[11] = b, e[12] = r, e[13] = o, e[14] = s, e[15] = k, e[16] = l, e[17] = a, e[18] = f, e[19] = w) : w = e[19];
  let T;
  return e[20] !== S || e[21] !== w ? (T = Qos(mn, {
    children: [S, w]
  }), e[20] = S, e[21] = w, e[22] = T) : T = e[22], T;
}
var Amf,
  Rmf,
  r8k = L({
    "CustomizeManageScopeMenu.js"() {
      "use strict";

      E(), Rt(), Nat(), Lat(), Amf = 4, Rmf = {
        color: "var(--vscode-descriptionForeground)"
      };
    }
  });
import { jsx as LAn, Fragment as s8k } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as o8k } from "./react-runtime/react/esm-compiler-runtime-production.js";
function a8k(t, e) {
  return t.name.toLowerCase().includes(e) || t.description?.toLowerCase().includes(e) === !0 ? !0 : t.aliases?.some(n => n.toLowerCase().includes(e)) === !0;
}
function l8k(t, e) {
  return cot(t, e, n => ({
    value: n.name,
    keywords: n.description !== void 0 ? [n.description] : void 0
  }));
}
function c8k(t) {
  if (!t.startsWith("workspace:")) return t;
  const e = t.indexOf(":", 10);
  return e === -1 ? t : t.slice(e + 1);
}
function u8k(t) {
  return t.pluginId ?? c8k(t.id);
}
function d8k(t) {
  const e = [];
  for (const n of MAn) e.push(n.id), n.id === "plugins" && e.push("marketplace");
  return [t, ...e.filter(n => n !== t)];
}
function h8k({
  query: t,
  searchContext: e,
  selectedTab: n,
  selectedScope: i,
  sourceMatchesSelectedScope: r,
  installedPlugins: s,
  marketplacePlugins: o,
  primitiveDescriptors: a,
  mcpServers: l,
  hooks: c
}) {
  const u = t.trim().toLowerCase();
  if (u === "") return [];
  const d = e === "browse" ? "marketplace" : n,
    h = [];
  for (const p of d8k(d)) {
    if (p === "marketplace") {
      o.length > 0 && h.push({
        kind: "rows",
        key: "marketplace",
        title: "Marketplace",
        items: o.map(y => ({
          kind: "marketplacePlugin",
          id: y.id,
          plugin: y
        }))
      });
      continue;
    }
    if (!Wos(p, i.kind)) continue;
    if (p === "plugins") {
      const y = cot(aFe([...s], t), t, S => ({
        value: S.displayName
      }));
      y.length > 0 && h.push({
        kind: "rows",
        key: "plugins",
        title: "Plugins",
        items: y.map(S => ({
          kind: "plugin",
          id: S.id,
          plugin: S
        }))
      });
      continue;
    }
    if (p === "mcps") {
      l.length > 0 && h.push({
        kind: "mcps",
        key: "mcps",
        title: "MCPs",
        servers: [...l]
      });
      continue;
    }
    if (p === "hooks") {
      c.length > 0 && h.push({
        kind: "hooks",
        key: "hooks",
        title: "Hooks",
        hooks: [...c]
      });
      continue;
    }
    const f = BIi[p];
    if (f === void 0 || a === void 0) continue;
    const g = {
        skill: a.skills,
        rule: a.rules,
        subagent: a.subagents,
        mcp: a.mcps,
        command: a.commands
      },
      _ = new Set(g[f].filter(y => y.scope === "plugin" && y.ownerWorkspaceId === void 0 && r(y)).map(u8k)),
      b = l8k(g[f].filter(y => r(y, {
        globalPluginSourceKeys: _
      }) && a8k(y, u)), t);
    b.length > 0 && h.push({
      kind: "rows",
      key: p,
      title: MAn.find(y => y.id === p)?.label ?? p,
      items: b.map(y => ({
        kind: "primitive",
        id: y.id,
        primitive: y
      }))
    });
  }
  return h;
}
function p8k(t) {
  const e = o8k(19),
    {
      query: n,
      sections: i,
      rowActions: r,
      mcpActions: s,
      hookActions: o,
      onCreatePrimitive: a
    } = t;
  if (i.length === 0) {
    const h = `No results match "${n}".`;
    let p;
    return e[0] !== h ? (p = LAn(UIi, {
      message: h
    }), e[0] = h, e[1] = p) : p = e[1], p;
  }
  let l;
  e[2] !== i.length ? (l = jos(i.length), e[2] = i.length, e[3] = l) : l = e[3];
  const c = l;
  let u;
  if (e[4] !== o || e[5] !== s || e[6] !== a || e[7] !== r || e[8] !== i || e[9] !== c) {
    let h;
    e[11] !== o || e[12] !== s || e[13] !== a || e[14] !== r || e[15] !== c ? (h = p => p.kind === "mcps" ? LAn(Emf, {
      group: {
        key: p.key,
        title: p.title,
        servers: p.servers
      },
      actions: s,
      visibleLimit: c,
      showSourceLabel: !0
    }, p.key) : p.kind === "hooks" ? LAn(HIi, {
      title: p.title,
      items: p.hooks,
      visibleLimit: c,
      renderRow: (f, g) => LAn(_mf, {
        hook: f,
        showDivider: g > 0,
        actions: o
      }, f.id)
    }, p.key) : LAn(fmf, {
      group: {
        key: p.key,
        title: p.title,
        items: p.items,
        removable: !1
      },
      actions: r,
      onCreatePrimitive: a,
      visibleLimit: c
    }, p.key), e[11] = o, e[12] = s, e[13] = a, e[14] = r, e[15] = c, e[16] = h) : h = e[16], u = i.map(h), e[4] = o, e[5] = s, e[6] = a, e[7] = r, e[8] = i, e[9] = c, e[10] = u;
  } else u = e[10];
  let d;
  return e[17] !== u ? (d = LAn(s8k, {
    children: u
  }), e[17] = u, e[18] = d) : d = e[18], d;
}
var m8k = L({
  "CustomizeManageSearch.js"() {
    "use strict";

    E(), Rt(), Lat(), jIi(), Vos(), Kos(), bmf(), $ol();
  }
});
function f8k(t) {
  const e = ["all"];
  return t.has("user") && e.push("user"), t.has("project") && e.push("project"), (t.has("team") || t.has("dashboard")) && e.push("team"), t.has("plugin") && e.push("plugin"), e.map(n => ({
    value: n,
    label: Omf[n],
    icon: Lmf[n]
  }));
}
var Pmf,
  Mmf,
  Dmf,
  Nmf,
  Lmf,
  Omf,
  g8k = L({
    "customizeManageViewMenuOptions.js"() {
      "use strict";

      E(), Pmf = [{
        value: "status",
        label: "Status",
        icon: "circle-dashed"
      }, {
        value: "scope",
        label: "Scope",
        icon: "folder"
      }], Mmf = [{
        value: "name",
        label: "Name",
        icon: "text-aa"
      }, {
        value: "mostUsed",
        label: "Most Used",
        icon: "chart-bars",
        disabled: !0
      }], Dmf = [{
        value: "scope",
        label: "Source",
        icon: "folder"
      }, {
        value: "author",
        label: "Author",
        icon: "person"
      }], Nmf = [{
        value: "name",
        label: "Name",
        icon: "text-aa"
      }, {
        value: "author",
        label: "Author",
        icon: "person"
      }], Lmf = {
        all: "list-bullets",
        user: "person",
        project: "folder",
        team: "organization",
        plugin: "extensions"
      }, Omf = {
        all: "All",
        user: "Local",
        project: "Workspace",
        team: "Team",
        plugin: "Plugin"
      };
    }
  });
import { jsx as vV, jsxs as Wol } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as v8k } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Gol, useEffect as _8k } from "./react-runtime/react/esm-index-production.js";
import { createPortal as b8k } from "./react-runtime/react-dom/esm-index-production.js";
function y8k(t) {
  if (!t.startsWith("workspace:")) return t;
  const e = t.indexOf(":", 10);
  return e === -1 ? t : t.slice(e + 1);
}
function Zos(t) {
  return t.pluginId ?? y8k(t.sourceKey ?? t.id);
}