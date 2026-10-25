function rSh(e) {
  const t = Fqt(64),
    {
      server: n,
      showDivider: i,
      actions: r,
      showSourceLabel: s
    } = e,
    {
      onAuthenticateMcp: o,
      onCancelMcpAuth: a,
      onConfigureServer: c
    } = r,
    l = !n.enabled,
    u = n.attentionAction === "authenticate",
    h = n.connectProgressLabel !== void 0;
  let p;
  t[0] !== c || t[1] !== n.id ? (p = () => c(n.id), t[0] = c, t[1] = n.id, t[2] = p) : p = t[2];
  const g = p;
  let f, v;
  t[3] !== n ? (f = Am_(n), v = Rm_(f), t[3] = n, t[4] = f, t[5] = v) : (f = t[4], v = t[5]);
  const b = v,
    y = n.name;
  let w;
  t[6] !== i ? (w = dc(xJi.outer, i && gd.rowDivided), t[6] = i, t[7] = w) : w = t[7];
  let E;
  t[8] === Symbol.for("react.memo_cache_sentinel") ? (E = dc(gd.row), t[8] = E) : E = t[8];
  let x;
  t[9] !== l ? (x = dc(xJi.iconButton, gd.iconWrap, l && gd.rowBodyMuted), t[9] = l, t[10] = x) : x = t[10];
  let A;
  t[11] !== n.iconUrl ? (A = Ox(vg_, {
    iconUrl: n.iconUrl
  }), t[11] = n.iconUrl, t[12] = A) : A = t[12];
  let M;
  t[13] !== b || t[14] !== f ? (M = b !== void 0 && Ox("span", {
    "data-status": f,
    ...dc(gd.mcpDot, b === "error" && gd.mcpDotError, b === "warning" && gd.mcpDotWarning),
    "aria-hidden": !0
  }), t[13] = b, t[14] = f, t[15] = M) : M = t[15];
  let D;
  t[16] !== g || t[17] !== x || t[18] !== A || t[19] !== M ? (D = nit("button", {
    type: "button",
    ...x,
    onClick: g,
    tabIndex: -1,
    "aria-hidden": !0,
    children: [A, M]
  }), t[16] = g, t[17] = x, t[18] = A, t[19] = M, t[20] = D) : D = t[20];
  const L = `Configure ${n.name}`;
  let O;
  t[21] !== l ? (O = dc(xJi.rowTextButton, gd.rowText, l && gd.rowBodyMuted), t[21] = l, t[22] = O) : O = t[22];
  let F;
  t[23] !== n.name ? (F = Ox($s, {
    size: "md",
    color: "primary",
    truncate: !0,
    "data-mcp-name": "",
    children: n.name
  }), t[23] = n.name, t[24] = F) : F = t[24];
  let H;
  t[25] !== n.runsLocallyByOverride ? (H = n.runsLocallyByOverride === !0 && Ox(Ode, {
    variant: "filled",
    color: "secondary",
    size: "sm",
    "data-mcp-local-tag": "",
    children: "Local"
  }), t[25] = n.runsLocallyByOverride, t[26] = H) : H = t[26];
  let B;
  t[27] !== n || t[28] !== s ? (B = s && Ox(Ode, {
    variant: "filled",
    color: "secondary",
    size: "sm",
    children: Dm_(n)
  }), t[27] = n, t[28] = s, t[29] = B) : B = t[29];
  let G;
  t[30] !== F || t[31] !== H || t[32] !== B ? (G = nit("span", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-pkkfsy cursor-ui-euugli cursor-ui-193iq5w cursor-ui-6ikm8r",
    children: [F, H, B]
  }), t[30] = F, t[31] = H, t[32] = B, t[33] = G) : G = t[33];
  let j;
  t[34] === Symbol.for("react.memo_cache_sentinel") ? (j = {
    className: "cursor-ui-euugli cursor-ui-193iq5w"
  }, t[34] = j) : j = t[34];
  const q = j.className;
  let z;
  t[35] === Symbol.for("react.memo_cache_sentinel") ? (z = {
    className: "cursor-ui-euugli cursor-ui-193iq5w"
  }, t[35] = z) : z = t[35];
  const Y = z.style;
  let Z;
  t[36] !== n ? (Z = Mm_(n), t[36] = n, t[37] = Z) : Z = t[37];
  let X;
  t[38] !== Z ? (X = Ox($s, {
    size: "sm",
    color: "tertiary",
    truncate: !0,
    "data-mcp-byline": "",
    className: q,
    style: Y,
    children: Z
  }), t[38] = Z, t[39] = X) : X = t[39];
  let K;
  t[40] !== g || t[41] !== L || t[42] !== O || t[43] !== G || t[44] !== X ? (K = nit("button", {
    type: "button",
    "aria-label": L,
    ...O,
    onClick: g,
    children: [G, X]
  }), t[40] = g, t[41] = L, t[42] = O, t[43] = G, t[44] = X, t[45] = K) : K = t[45];
  let Q;
  t[46] === Symbol.for("react.memo_cache_sentinel") ? (Q = dc(gd.rowAction), t[46] = Q) : Q = t[46];
  let te;
  t[47] !== u || t[48] !== h || t[49] !== o || t[50] !== a || t[51] !== n.connectProgressLabel || t[52] !== n.id ? (te = h ? Ox(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    "data-mcp-auth-progress": "",
    className: dc(gd.mcpProgress).className,
    onClick: () => a(n.id),
    leadingIcon: {
      name: "circle-dashed",
      modifier: "spin"
    },
    children: n.connectProgressLabel
  }) : u ? Ox(Sr, {
    variant: "text",
    tone: "accent",
    size: "sm",
    "data-mcp-connect": "",
    onClick: () => o(n.id),
    children: "Authenticate"
  }) : null, t[47] = u, t[48] = h, t[49] = o, t[50] = a, t[51] = n.connectProgressLabel, t[52] = n.id, t[53] = te) : te = t[53];
  let ee;
  t[54] !== te ? (ee = Ox("div", {
    ...Q,
    children: te
  }), t[54] = te, t[55] = ee) : ee = t[55];
  let ne;
  t[56] !== K || t[57] !== ee || t[58] !== D ? (ne = nit("div", {
    ...E,
    children: [D, K, ee]
  }), t[56] = K, t[57] = ee, t[58] = D, t[59] = ne) : ne = t[59];
  let oe;
  return t[60] !== n.name || t[61] !== ne || t[62] !== w ? (oe = Ox("div", {
    "data-mcp-manage-server": y,
    ...w,
    children: ne
  }), t[60] = n.name, t[61] = ne, t[62] = w, t[63] = oe) : oe = t[63], oe;
}
var xJi,
  OCo = W({
    "CustomizeManageMcp.js"() {
      "use strict";

      I(), mi(), mB(), O7e(), F7e(), p5n(), TJi(), EJi(), ug_(), gg_(), xJi = {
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
import { jsx as Xhe, jsxs as AJi, Fragment as yg_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as FCo } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as Sg_ } from "./react-runtime/react/esm-index-production.js";
function sSh(e) {
  return Xhe(ki, {
    name: e,
    size: "sm",
    style: aSh,
    "aria-hidden": !0
  });
}
function kg_(e) {
  const t = FCo(3),
    {
      leading: n,
      children: i
    } = e;
  let r;
  return t[0] !== i || t[1] !== n ? (r = Xhe(Pi.Trigger, {
    children: Xhe(T1n, {
      "aria-label": "Manage scope",
      hug: !0,
      leading: n,
      rootStyle: gd.scopeTrigger,
      shape: "pill",
      size: "md",
      variant: "ghost",
      children: i
    })
  }), t[0] = i, t[1] = n, t[2] = r) : r = t[2], r;
}
function wg_(e) {
  const t = FCo(56),
    {
      multiselect: n,
      selectedScope: i,
      onSelectedScopeChange: r,
      userDisplayName: s,
      teamDisplayName: o,
      hasTeam: a,
      visibleRepoOptions: c,
      hasWorkspaces: l,
      moreItem: u
    } = e;
  let h;
  t[0] !== i ? (h = uNe(i), t[0] = i, t[1] = h) : h = t[1];
  const p = h;
  let g;
  t[2] !== i ? (g = Q0t(i), t[2] = i, t[3] = g) : g = t[3];
  const f = g;
  let v;
  t[4] !== i ? (v = new Set(zoe(i)), t[4] = i, t[5] = v) : v = t[5];
  const b = v;
  let y;
  t[6] !== l || t[7] !== u ? (y = F => l ? AJi(Pi.Section, {
    title: "Workspaces",
    children: [F, u]
  }) : null, t[6] = l, t[7] = u, t[8] = y) : y = t[8];
  const w = y;
  if (n) {
    let F;
    t[9] !== r || t[10] !== i ? (F = () => r(ECo({
      scope: i,
      target: {
        kind: "user"
      }
    })), t[9] = r, t[10] = i, t[11] = F) : F = t[11];
    let H;
    t[12] !== p || t[13] !== F || t[14] !== s ? (H = Xhe(Pi.CheckboxItem, {
      checked: p,
      description: s,
      onChange: F,
      children: "User"
    }), t[12] = p, t[13] = F, t[14] = s, t[15] = H) : H = t[15];
    let B;
    t[16] !== a || t[17] !== r || t[18] !== i || t[19] !== f || t[20] !== o ? (B = a ? Xhe(Pi.CheckboxItem, {
      checked: f,
      description: o,
      onChange: () => r(ECo({
        scope: i,
        target: {
          kind: "team"
        }
      })),
      children: "Team"
    }) : null, t[16] = a, t[17] = r, t[18] = i, t[19] = f, t[20] = o, t[21] = B) : B = t[21];
    let G;
    if (t[22] !== r || t[23] !== i || t[24] !== b || t[25] !== c || t[26] !== w) {
      let q;
      t[28] !== r || t[29] !== i || t[30] !== b ? (q = z => Xhe(Pi.CheckboxItem, {
        checked: b.has(z.id),
        description: z.subtitle,
        onChange: () => r(ECo({
          scope: i,
          target: {
            kind: "workspace",
            id: z.id
          }
        })),
        children: z.displayName
      }, z.id), t[28] = r, t[29] = i, t[30] = b, t[31] = q) : q = t[31], G = w(c.map(q)), t[22] = r, t[23] = i, t[24] = b, t[25] = c, t[26] = w, t[27] = G;
    } else G = t[27];
    let j;
    return t[32] !== H || t[33] !== B || t[34] !== G ? (j = AJi(yg_, {
      children: [H, B, G]
    }), t[32] = H, t[33] = B, t[34] = G, t[35] = j) : j = t[35], j;
  }
  let E;
  t[36] !== i ? (E = Yhe(i), t[36] = i, t[37] = E) : E = t[37];
  let x;
  t[38] !== r ? (x = F => {
    typeof F == "string" && r(Iyh(F));
  }, t[38] = r, t[39] = x) : x = t[39];
  let A;
  t[40] === Symbol.for("react.memo_cache_sentinel") ? (A = Yhe({
    kind: "user"
  }), t[40] = A) : A = t[40];
  let M;
  t[41] !== A || t[42] !== s ? (M = Xhe(Pi.RadioItem, {
    value: A,
    description: s,
    closeOnSelect: !0,
    children: "User"
  }), t[41] = A, t[42] = s, t[43] = M) : M = t[43];
  let D;
  t[44] !== a || t[45] !== o ? (D = a ? Xhe(Pi.RadioItem, {
    value: Yhe({
      kind: "team"
    }),
    description: o,
    closeOnSelect: !0,
    children: "Team"
  }) : null, t[44] = a, t[45] = o, t[46] = D) : D = t[46];
  let L;
  t[47] !== c || t[48] !== w ? (L = w(c.map(Cg_)), t[47] = c, t[48] = w, t[49] = L) : L = t[49];
  let O;
  return t[50] !== L || t[51] !== E || t[52] !== x || t[53] !== M || t[54] !== D ? (O = AJi(Pi.RadioGroup, {
    "aria-label": "Manage scope",
    value: E,
    onValueChange: x,
    children: [M, D, L]
  }), t[50] = L, t[51] = E, t[52] = x, t[53] = M, t[54] = D, t[55] = O) : O = t[55], O;
}
function Cg_(e) {
  return Xhe(Pi.RadioItem, {
    value: Yhe({
      kind: "workspace",
      id: e.id
    }),
    description: e.subtitle,
    closeOnSelect: !0,
    children: e.displayName
  }, e.id);
}
function Tg_(e) {
  const t = FCo(23),
    {
      triggerLabel: n,
      triggerIconName: i,
      multiselect: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      userDisplayName: a,
      teamDisplayName: c,
      hasTeam: l,
      repoOptions: u
    } = e,
    [h, p] = Sg_(!1);
  let g;
  t[0] !== u || t[1] !== h ? (g = h ? u : u.slice(0, oSh), t[0] = u, t[1] = h, t[2] = g) : g = t[2];
  const f = g,
    v = u.length - f.length;
  let b;
  t[3] !== v ? (b = v > 0 ? Xhe(Pi.Item, {
    priority: "tertiary",
    leading: sSh("ellipsis"),
    closeOnSelect: !1,
    onSelect: () => p(!0),
    children: `${v} more`
  }) : null, t[3] = v, t[4] = b) : b = t[4];
  const y = b;
  let w;
  t[5] !== i ? (w = sSh(i), t[5] = i, t[6] = w) : w = t[6];
  let E;
  t[7] !== w || t[8] !== n ? (E = Xhe(kg_, {
    leading: w,
    children: n
  }), t[7] = w, t[8] = n, t[9] = E) : E = t[9];
  const x = u.length > 0;
  let A;
  t[10] !== l || t[11] !== y || t[12] !== r || t[13] !== o || t[14] !== s || t[15] !== x || t[16] !== c || t[17] !== a || t[18] !== f ? (A = Xhe(Pi.Content, {
    "aria-label": "Manage scope",
    maxHeight: 360,
    width: 272,
    children: Xhe(wg_, {
      multiselect: r,
      selectedScope: s,
      onSelectedScopeChange: o,
      userDisplayName: a,
      teamDisplayName: c,
      hasTeam: l,
      visibleRepoOptions: f,
      hasWorkspaces: x,
      moreItem: y
    })
  }), t[10] = l, t[11] = y, t[12] = r, t[13] = o, t[14] = s, t[15] = x, t[16] = c, t[17] = a, t[18] = f, t[19] = A) : A = t[19];
  let M;
  return t[20] !== E || t[21] !== A ? (M = AJi(Pi, {
    children: [E, A]
  }), t[20] = E, t[21] = A, t[22] = M) : M = t[22], M;
}
var oSh,
  aSh,
  Eg_ = W({
    "CustomizeManageScopeMenu.js"() {
      "use strict";

      I(), mi(), O7e(), F7e(), oSh = 4, aSh = {
        color: "var(--vscode-descriptionForeground)"
      };
    }
  });
import { jsx as Bqt, Fragment as Ig_ } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as xg_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Ag_(e, t) {
  return e.name.toLowerCase().includes(t) || e.description?.toLowerCase().includes(t) === !0 ? !0 : e.aliases?.some(n => n.toLowerCase().includes(t)) === !0;
}
function Rg_(e, t) {
  return uet(e, t, n => ({
    value: n.name,
    keywords: n.description !== void 0 ? [n.description] : void 0
  }));
}
function Mg_(e) {
  if (!e.startsWith("workspace:")) return e;
  const t = e.indexOf(":", 10);
  return t === -1 ? e : e.slice(t + 1);
}
function Dg_(e) {
  return e.pluginId ?? Mg_(e.id);
}
function Pg_(e) {
  const t = [];
  for (const n of Nqt) t.push(n.id), n.id === "plugins" && t.push("marketplace");
  return [e, ...t.filter(n => n !== e)];
}
function Lg_({
  query: e,
  searchContext: t,
  selectedTab: n,
  selectedScope: i,
  sourceMatchesSelectedScope: r,
  installedPlugins: s,
  marketplacePlugins: o,
  primitiveDescriptors: a,
  mcpServers: c,
  hooks: l
}) {
  const u = e.trim().toLowerCase();
  if (u === "") return [];
  const h = t === "browse" ? "marketplace" : n,
    p = [];
  for (const g of Pg_(h)) {
    if (g === "marketplace") {
      o.length > 0 && p.push({
        kind: "rows",
        key: "marketplace",
        title: "Marketplace",
        items: o.map(w => ({
          kind: "marketplacePlugin",
          id: w.id,
          plugin: w
        }))
      });
      continue;
    }
    if (!SJi(g, i.kind)) continue;
    if (g === "plugins") {
      const w = uet(FPe([...s], e), e, E => ({
        value: E.displayName
      }));
      w.length > 0 && p.push({
        kind: "rows",
        key: "plugins",
        title: "Plugins",
        items: w.map(E => ({
          kind: "plugin",
          id: E.id,
          plugin: E
        }))
      });
      continue;
    }
    if (g === "mcps") {
      c.length > 0 && p.push({
        kind: "mcps",
        key: "mcps",
        title: "MCPs",
        servers: [...c]
      });
      continue;
    }
    if (g === "hooks") {
      l.length > 0 && p.push({
        kind: "hooks",
        key: "hooks",
        title: "Hooks",
        hooks: [...l]
      });
      continue;
    }
    const f = d5n[g];
    if (f === void 0 || a === void 0) continue;
    const v = {
        skill: a.skills,
        rule: a.rules,
        subagent: a.subagents,
        mcp: a.mcps,
        command: a.commands
      },
      b = new Set(v[f].filter(w => w.scope === "plugin" && w.ownerWorkspaceId === void 0 && r(w)).map(Dg_)),
      y = Rg_(v[f].filter(w => r(w, {
        globalPluginSourceKeys: b
      }) && Ag_(w, u)), e);
    y.length > 0 && p.push({
      kind: "rows",
      key: g,
      title: Nqt.find(w => w.id === g)?.label ?? g,
      items: y.map(w => ({
        kind: "primitive",
        id: w.id,
        primitive: w
      }))
    });
  }
  return p;
}
function Ng_(e) {
  const t = xg_(19),
    {
      query: n,
      sections: i,
      rowActions: r,
      mcpActions: s,
      hookActions: o,
      onCreatePrimitive: a
    } = e;
  if (i.length === 0) {
    const p = `No results match "${n}".`;
    let g;
    return t[0] !== p ? (g = Bqt(h5n, {
      message: p
    }), t[0] = p, t[1] = g) : g = t[1], g;
  }
  let c;
  t[2] !== i.length ? (c = _Ji(i.length), t[2] = i.length, t[3] = c) : c = t[3];
  const l = c;
  let u;
  if (t[4] !== o || t[5] !== s || t[6] !== a || t[7] !== r || t[8] !== i || t[9] !== l) {
    let p;
    t[11] !== o || t[12] !== s || t[13] !== a || t[14] !== r || t[15] !== l ? (p = g => g.kind === "mcps" ? Bqt(iSh, {
      group: {
        key: g.key,
        title: g.title,
        servers: g.servers
      },
      actions: s,
      visibleLimit: l,
      showSourceLabel: !0
    }, g.key) : g.kind === "hooks" ? Bqt(g5n, {
      title: g.title,
      items: g.hooks,
      visibleLimit: l,
      renderRow: (f, v) => Bqt(Yyh, {
        hook: f,
        showDivider: v > 0,
        actions: o
      }, f.id)
    }, g.key) : Bqt(qyh, {
      group: {
        key: g.key,
        title: g.title,
        items: g.items,
        removable: !1
      },
      actions: r,
      onCreatePrimitive: a,
      visibleLimit: l
    }, g.key), t[11] = o, t[12] = s, t[13] = a, t[14] = r, t[15] = l, t[16] = p) : p = t[16], u = i.map(p), t[4] = o, t[5] = s, t[6] = a, t[7] = r, t[8] = i, t[9] = l, t[10] = u;
  } else u = t[10];
  let h;
  return t[17] !== u ? (h = Bqt(Ig_, {
    children: u
  }), t[17] = u, t[18] = h) : h = t[18], h;
}
var Og_ = W({
  "CustomizeManageSearch.js"() {
    "use strict";

    I(), mi(), F7e(), p5n(), TJi(), EJi(), Xyh(), OCo();
  }
});
function Fg_(e) {
  const t = ["all"];
  return e.has("user") && t.push("user"), e.has("project") && t.push("project"), (e.has("team") || e.has("dashboard")) && t.push("team"), e.has("plugin") && t.push("plugin"), t.map(n => ({
    value: n,
    label: pSh[n],
    icon: hSh[n]
  }));
}
var cSh,
  lSh,
  uSh,
  dSh,
  hSh,
  pSh,
  Bg_ = W({
    "customizeManageViewMenuOptions.js"() {
      "use strict";

      I(), cSh = [{
        value: "status",
        label: "Status",
        icon: "circle-dashed"
      }, {
        value: "scope",
        label: "Scope",
        icon: "folder"
      }], lSh = [{
        value: "name",
        label: "Name",
        icon: "text-aa"
      }, {
        value: "mostUsed",
        label: "Most Used",
        icon: "chart-bars",
        disabled: !0
      }], uSh = [{
        value: "scope",
        label: "Source",
        icon: "folder"
      }, {
        value: "author",
        label: "Author",
        icon: "person"
      }], dSh = [{
        value: "name",
        label: "Name",
        icon: "text-aa"
      }, {
        value: "author",
        label: "Author",
        icon: "person"
      }], hSh = {
        all: "list-bullets",
        user: "person",
        project: "folder",
        team: "organization",
        plugin: "extensions"
      }, pSh = {
        all: "All",
        user: "Local",
        project: "Workspace",
        team: "Team",
        plugin: "Plugin"
      };
    }
  });
import { jsx as A8, jsxs as BCo } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Ug_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as UCo, useEffect as $g_ } from "./react-runtime/react/esm-index-production.js";
import { createPortal as Hg_ } from "./react-runtime/react-dom/esm-index-production.js";
function Wg_(e) {
  if (!e.startsWith("workspace:")) return e;
  const t = e.indexOf(":", 10);
  return t === -1 ? e : e.slice(t + 1);
}
function RJi(e) {
  return e.pluginId ?? Wg_(e.sourceKey ?? e.id);
}