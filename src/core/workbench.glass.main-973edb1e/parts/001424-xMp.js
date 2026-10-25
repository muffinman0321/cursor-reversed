function xMp(t) {
  const e = lUS(29),
    {
      plugin: n,
      action: i,
      location: r,
      variant: s,
      scopeOptions: o,
      selectedScope: a,
      onScopeChange: l,
      workspaceName: c,
      userEmail: u,
      scopeOptionRefsRef: d,
      onDetailsClick: h,
      onConfirm: p,
      onCancel: f,
      isLoading: g,
      error: _,
      primaryButtonRef: b,
      primaryActionKeybinding: y,
      hideChrome: S
    } = t,
    k = s === void 0 ? "default" : s,
    w = g === void 0 ? !1 : g,
    T = _ === void 0 ? null : _,
    I = S === void 0 ? !1 : S;
  let A;
  e[0] !== r ? (A = uUS(r), e[0] = r, e[1] = A) : A = e[1];
  let P;
  e[2] !== i || e[3] !== o ? (P = i === "remove" ? [] : o, e[2] = i, e[3] = o, e[4] = P) : P = e[4];
  let M;
  e[5] !== i || e[6] !== T || e[7] !== I || e[8] !== w || e[9] !== f || e[10] !== p || e[11] !== h || e[12] !== l || e[13] !== n || e[14] !== y || e[15] !== b || e[16] !== d || e[17] !== a || e[18] !== A || e[19] !== P || e[20] !== u || e[21] !== k || e[22] !== c ? (M = IMp(sUS, {
    action: i,
    error: T,
    hideChrome: I,
    isLoading: w,
    location: A,
    variant: k,
    onCancel: f,
    onConfirm: p,
    onDetailsClick: h,
    onScopeChange: l,
    plugin: n,
    primaryActionKeybinding: y,
    primaryButtonRef: b,
    scopeOptionRefsRef: d,
    scopeOptions: P,
    selectedScope: a,
    userEmail: u,
    workspaceName: c
  }), e[5] = i, e[6] = T, e[7] = I, e[8] = w, e[9] = f, e[10] = p, e[11] = h, e[12] = l, e[13] = n, e[14] = y, e[15] = b, e[16] = d, e[17] = a, e[18] = A, e[19] = P, e[20] = u, e[21] = k, e[22] = c, e[23] = M) : M = e[23];
  const N = M;
  if (I) return N;
  let O;
  e[24] !== r ? (O = cUS(r), e[24] = r, e[25] = O) : O = e[25];
  let U;
  return e[26] !== N || e[27] !== O ? (U = IMp("div", {
    style: O,
    children: N
  }), e[26] = N, e[27] = O, e[28] = U) : U = e[28], U;
}
var dUS = L({
  "PluginActionConfirmCard.js"() {
    "use strict";

    E(), aUS();
  }
});
function uqr(t, e, n) {
  return n && t.ctrlKey === !0 && t.altKey !== !0 && t.metaKey !== !0 && t.shiftKey !== !0 && t.key.toLowerCase() === e;
}
function dqr(t, e = VY()) {
  return t.key === "ArrowDown" ? "down" : t.key === "ArrowUp" ? "up" : uqr(t, "n", e) || uqr(t, "j", e) ? "down" : uqr(t, "p", e) || uqr(t, "k", e) ? "up" : null;
}
function CLa(t, e, n) {
  return n <= 0 ? 0 : (((t ?? (e === "down" ? -1 : 0)) + (e === "down" ? 1 : -1)) % n + n) % n;
}
var AMp = L({
  "promptInputMenuNavigation.js"() {
    "use strict";

    E(), JRe();
  }
});
import { jsx as hqr, jsxs as hUS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RMp } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as PMp, useEffect as TLa } from "./react-runtime/react/esm-index-production.js";
function ELa(t) {
  const e = RMp(40),
    [n, i] = PMp(0),
    [r, s] = PMp(null);
  let o;
  e[0] !== r || e[1] !== t ? (o = () => {
    if (!t.open) return;
    const A = P => {
      if (P.button !== 0) return;
      const M = P.target;
      !(M instanceof Node) || r == null || r.contains(M) || t.onClose();
    };
    return window.document.addEventListener("mousedown", A, !0), () => {
      window.document.removeEventListener("mousedown", A, !0);
    };
  }, e[0] = r, e[1] = t, e[2] = o) : o = e[2];
  let a;
  e[3] !== r || e[4] !== t.onClose || e[5] !== t.open ? (a = [r, t.onClose, t.open], e[3] = r, e[4] = t.onClose, e[5] = t.open, e[6] = a) : a = e[6], TLa(o, a);
  let l;
  e[7] !== t.error || e[8] !== t.isLoading || e[9] !== t.plugins ? (l = t.isLoading || t.error ? [] : t.plugins, e[7] = t.error, e[8] = t.isLoading, e[9] = t.plugins, e[10] = l) : l = e[10];
  const c = l,
    u = t.anchor.yBottom > window.innerHeight / 2 ? "top-start" : "bottom-start",
    d = t.placement ?? u;
  let h;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (h = {
    className: "ui-qtp20y ui-nalus7 ui-47corl ui-ixxii4"
  }, e[11] = h) : h = e[11];
  const p = h,
    f = d === "top-start" ? t.anchor.yTop : t.anchor.yBottom,
    g = t.searchQuery ?? "";
  let _;
  e[12] !== c || e[13] !== g ? (_ = aFe(c, g), e[12] = c, e[13] = g, e[14] = _) : _ = e[14];
  const b = _.length;
  let y;
  e[15] !== t ? (y = A => {
    A || t.onClose();
  }, e[15] = t, e[16] = y) : y = e[16];
  let S;
  e[17] !== t.anchor.x || e[18] !== f ? (S = hqr(Cl.Trigger, {
    children: hqr("span", {
      className: p.className,
      style: {
        ...p.style,
        left: t.anchor.x,
        top: f
      }
    })
  }), e[17] = t.anchor.x, e[18] = f, e[19] = S) : S = e[19];
  const k = `${t.isLoading}:${t.hasLoaded}:${t.error ?? ""}:${t.searchQuery ?? ""}:${c.length}:${b}`;
  let w;
  e[20] !== t.open || e[21] !== k ? (w = hqr(pUS, {
    listVersion: k,
    open: t.open
  }), e[20] = t.open, e[21] = k, e[22] = w) : w = e[22];
  let T;
  e[23] !== c || e[24] !== t.action || e[25] !== t.hasLoaded || e[26] !== t.isLoading || e[27] !== t.loadingText || e[28] !== t.onBrowseMarketplace || e[29] !== t.onSelectPlugin || e[30] !== t.searchQuery ? (T = hqr(e2p, {
    action: t.action,
    externalSearchValue: t.searchQuery,
    hasLoaded: t.hasLoaded,
    isLoading: t.isLoading,
    loadingText: t.loadingText,
    menuContentRef: s,
    onBrowseMarketplace: t.onBrowseMarketplace,
    onSelectPlugin: t.onSelectPlugin,
    plugins: c,
    stickyBrowseMarketplace: !0
  }), e[23] = c, e[24] = t.action, e[25] = t.hasLoaded, e[26] = t.isLoading, e[27] = t.loadingText, e[28] = t.onBrowseMarketplace, e[29] = t.onSelectPlugin, e[30] = t.searchQuery, e[31] = T) : T = e[31];
  let I;
  return e[32] !== n || e[33] !== d || e[34] !== t.open || e[35] !== T || e[36] !== y || e[37] !== S || e[38] !== w ? (I = hUS(Cl, {
    activeIndex: n,
    focusItemOnOpen: !0,
    offset: 4,
    onActiveIndexChange: i,
    onOpenChange: y,
    open: t.open,
    placement: d,
    virtualFocus: !0,
    children: [S, w, T]
  }), e[32] = n, e[33] = d, e[34] = t.open, e[35] = T, e[36] = y, e[37] = S, e[38] = w, e[39] = I) : I = e[39], I;
}
function pUS(t) {
  const e = RMp(19),
    {
      listVersion: n,
      open: i
    } = t,
    {
      activeIndex: r,
      listRef: s,
      setActiveIndex: o
    } = Cl.useContext();
  let a;
  e[0] !== s ? (a = () => s.current.filter(mUS), e[0] = s, e[1] = a) : a = e[1];
  const l = a;
  let c;
  e[2] !== r || e[3] !== l || e[4] !== i || e[5] !== o ? (c = () => {
    if (!i) return;
    const p = requestAnimationFrame(() => {
      const f = l();
      if (f.length === 0) {
        o(null);
        return;
      }
      (r === null || r < 0 || r >= f.length) && o(0);
    });
    return () => cancelAnimationFrame(p);
  }, e[2] = r, e[3] = l, e[4] = i, e[5] = o, e[6] = c) : c = e[6];
  let u;
  e[7] !== r || e[8] !== l || e[9] !== n || e[10] !== i || e[11] !== o ? (u = [r, l, n, i, o], e[7] = r, e[8] = l, e[9] = n, e[10] = i, e[11] = o, e[12] = u) : u = e[12], TLa(c, u);
  let d, h;
  return e[13] !== r || e[14] !== l || e[15] !== i || e[16] !== o ? (d = () => {
    if (!i) return;
    const p = f => {
      const g = dqr(f),
        _ = f.key === "Tab" && !f.shiftKey || f.key === "Enter";
      if (!g && !_) return;
      const b = l();
      if (b.length === 0) return;
      if (f.preventDefault(), f.stopPropagation(), g) {
        const S = r === null ? g === "down" ? -1 : b.length : r,
          k = g === "down" ? Math.min(S + 1, b.length - 1) : Math.max(S - 1, 0);
        o(k);
        const w = b[k];
        w && requestAnimationFrame(() => {
          w.scrollIntoView({
            block: "nearest",
            inline: "nearest"
          });
        });
        return;
      }
      (r !== null && r >= 0 && r < b.length ? b[r] : b[0])?.click();
    };
    return window.document.addEventListener("keydown", p, !0), () => {
      window.document.removeEventListener("keydown", p, !0);
    };
  }, h = [r, l, i, o], e[13] = r, e[14] = l, e[15] = i, e[16] = o, e[17] = d, e[18] = h) : (d = e[17], h = e[18]), TLa(d, h), null;
}
function mUS(t) {
  return t instanceof HTMLElement;
}
var fUS = L({
  "PluginCommandSearchMenu.js"() {
    "use strict";

    E(), AMp(), t2p(), UGr(), ZZ();
  }
});
import { jsxs as ILa, jsx as xLa } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as gUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function vUS(t) {
  const e = gUS(18),
    {
      title: n,
      description: i,
      children: r,
      className: s,
      style: o,
      titleExtra: a,
      header: l
    } = t;
  let c, u;
  e[0] !== s ? (c = {
    className: "ui-78zum5 ui-dt5ytf ui-1v2ro7d"
  }, u = pi(c.className, s), e[0] = s, e[1] = c, e[2] = u) : (c = e[1], u = e[2]);
  let d;
  e[3] !== c.style || e[4] !== o ? (d = {
    ...c.style,
    ...o
  }, e[3] = c.style, e[4] = o, e[5] = d) : d = e[5];
  let h;
  e[6] !== i || e[7] !== l || e[8] !== n || e[9] !== a ? (h = l !== void 0 ? l : !!n && ILa("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1jnr06f",
    children: [ILa("div", {
      className: "ui-78zum5 ui-6s0dn4 ui-1qughib ui-1v2ro7d",
      children: [xLa("h3", {
        className: "ui-fc7y3v ui-1yl5bsf ui-1wd3ewq ui-1yxxptd ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
        children: n
      }), a]
    }), i && xLa("p", {
      className: "ui-1wm8ruf ui-20ajya ui-19aaqeu ui-spwq11 ui-dj266r ui-1yf7rl7 ui-at24cr ui-j3b58b",
      children: i
    })]
  }), e[6] = i, e[7] = l, e[8] = n, e[9] = a, e[10] = h) : h = e[10];
  let p;
  e[11] !== r ? (p = xLa("div", {
    className: "ui-78zum5 ui-dt5ytf ui-193iq5w ui-b3r6kr",
    children: r
  }), e[11] = r, e[12] = p) : p = e[12];
  let f;
  return e[13] !== u || e[14] !== d || e[15] !== h || e[16] !== p ? (f = ILa("div", {
    className: u,
    style: d,
    children: [h, p]
  }), e[13] = u, e[14] = d, e[15] = h, e[16] = p, e[17] = f) : f = e[17], f;
}
var _US = L({
  "PluginSection.js"() {
    "use strict";

    E(), rv();
  }
});
import { jsx as bUS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as yUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function SUS(t) {
  const e = yUS(2),
    {
      title: n
    } = t;
  let i;
  return e[0] !== n ? (i = bUS("div", {
    className: "ui-1iorvi4 ui-y13l1i ui-18d9i69 ui-163pfp ui-y5h43f ui-19ji09o ui-19aaqeu ui-20ajya",
    children: n
  }), e[0] = n, e[1] = i) : i = e[1], i;
}
var kUS = L({
  "PluginSectionHeader.js"() {
    "use strict";

    E();
  }
});
import { jsx as MMp, Fragment as wUS } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as CUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function pqr(t) {
  const e = CUS(12),
    {
      labels: n,
      surface: i
    } = t,
    r = i === void 0 ? "item" : i;
  if (n.length === 0) return null;
  let s, o;
  e[0] !== r ? (s = yn(r === "detail" ? $Pp : cLa), o = pi(r === "detail" ? "ui-plugin-detail-view__imported-tag" : "ui-plugin-item__imported-tag", s.className), e[0] = r, e[1] = s, e[2] = o) : (s = e[1], o = e[2]);
  const a = o;
  let l;
  if (e[3] !== s || e[4] !== a || e[5] !== n) {
    let u;
    e[7] !== s || e[8] !== a ? (u = d => MMp("span", {
      className: a,
      style: s.style,
      children: d
    }, d), e[7] = s, e[8] = a, e[9] = u) : u = e[9], l = n.map(u), e[3] = s, e[4] = a, e[5] = n, e[6] = l;
  } else l = e[6];
  let c;
  return e[10] !== l ? (c = MMp(wUS, {
    children: l
  }), e[10] = l, e[11] = c) : c = e[11], c;
}
var TUS = L({
  "PluginSourceBadges.js"() {
    "use strict";

    E(), Za(), HPp(), rv();
  }
});
function EUS(t) {
  const e = t.marketplace?.name;
  return e && e !== "cursor-public" ? `${t.name}@${e}` : t.name;
}
function DMp(t) {
  const e = [];
  return t.subagents && t.subagents.length > 0 && e.push(`${t.subagents.length} ${t.subagents.length === 1 ? "subagent" : "subagents"}`), t.skills && t.skills.length > 0 && e.push(`${t.skills.length} ${t.skills.length === 1 ? "skill" : "skills"}`), t.hooks && t.hooks.length > 0 && e.push(`${t.hooks.length} ${t.hooks.length === 1 ? "hook" : "hooks"}`), t.rules && t.rules.length > 0 && e.push(`${t.rules.length} ${t.rules.length === 1 ? "rule" : "rules"}`), t.mcpServers && t.mcpServers.length > 0 && e.push(`${t.mcpServers.length} ${t.mcpServers.length === 1 ? "MCP server" : "MCP servers"}`), t.commands && t.commands.length > 0 && e.push(`${t.commands.length} ${t.commands.length === 1 ? "command" : "commands"}`), e.join(", ");
}
var IUS = L({
  "Plugins.types.js"() {
    "use strict";

    E();
  }
});
function xCn(t) {
  return t.map(e => ({
    name: e.name,
    description: e.description,
    sourceUrl: e.sourceUrl,
    sourcePath: e.sourcePath
  })).filter(e => e.name.length > 0);
}
function xUS(t, e) {
  const n = e.marketplaceName,
    i = `${n}/${t.name}`,
    r = e.commitSha || e.defaultBranch;
  return {
    id: i,
    name: t.name,
    displayName: t.displayName || t.name,
    description: t.description || "",
    status: "unspecified",
    repositoryUrl: e.repositoryUrl,
    tags: [],
    logoUrl: t.logoUrl ?? void 0,
    isPublished: !0,
    createdAt: BigInt(0),
    updatedAt: BigInt(0),
    isDeprecated: !1,
    marketplace: {
      name: n
    },
    gitUrl: e.repositoryUrl,
    gitRef: r,
    gitPath: t.gitPath,
    fullRef: i,
    curatedCategoryKeys: [],
    lifecycleState: "unspecified",
    keywords: [],
    capabilities: [],
    variables: t.variables,
    loadError: t.parseError ?? void 0,
    skills: xCn(t.skills),
    subagents: xCn(t.subagents),
    hooks: xCn(t.hooks),
    rules: xCn(t.rules),
    mcpServers: xCn(t.mcpServers),
    commands: xCn(t.commands)
  };
}
var AUS = L({
  "parsed-plugin-entry-to-ui-plugin.js"() {
    "use strict";

    E();
  }
});
import { jsx as iGt, jsxs as mqr } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as RUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
function PUS(t) {
  const e = RUS(34),
    {
      title: n,
      valueLabel: i,
      value: r,
      max: s,
      progressLabel: o,
      progressValueText: a,
      footerLabel: l,
      dismissLabel: c,
      onDismiss: u
    } = t,
    d = Math.max(0, s),
    h = Math.min(d, Math.max(0, r)),
    p = d === 0 ? 0 : h / d * 100;
  let f;
  e[0] !== n ? (f = iGt(Jt, {
    color: "primary",
    rootStyle: fqr.title,
    size: "md",
    truncate: !0,
    children: n
  }), e[0] = n, e[1] = f) : f = e[1];
  let g;
  e[2] !== i ? (g = iGt(Jt, {
    color: "secondary",
    numeric: !0,
    size: "md",
    children: i
  }), e[2] = i, e[3] = g) : g = e[3];
  let _;
  e[4] !== c || e[5] !== u ? (_ = iGt(co, {
    "aria-label": c,
    tone: "tertiary",
    icon: "x",
    onClick: u,
    size: "sm"
  }), e[4] = c, e[5] = u, e[6] = _) : _ = e[6];
  let b;
  e[7] !== g || e[8] !== _ ? (b = mqr("div", {
    className: "ui-6s0dn4 ui-78zum5 ui-2lah0s ui-11twubx",
    children: [g, _]
  }), e[7] = g, e[8] = _, e[9] = b) : b = e[9];
  let y;
  e[10] !== f || e[11] !== b ? (y = mqr("div", {
    className: "ui-6s0dn4 ui-78zum5 ui-11twubx ui-1qughib",
    children: [f, b]
  }), e[10] = f, e[11] = b, e[12] = y) : y = e[12];
  let S;
  e[13] !== p ? (S = yn(fqr.fill, fqr.fillWidth(p)), e[13] = p, e[14] = S) : S = e[14];
  let k;
  e[15] !== S ? (k = iGt("div", {
    "data-component": "progress-card-meter-fill",
    ...S
  }), e[15] = S, e[16] = k) : k = e[16];
  let w;
  e[17] !== d || e[18] !== h || e[19] !== o || e[20] !== a || e[21] !== k ? (w = iGt("div", {
    "aria-label": o,
    "aria-valuemax": d,
    "aria-valuemin": 0,
    "aria-valuenow": h,
    "aria-valuetext": a,
    "data-component": "progress-card-meter",
    role: "progressbar",
    className: "ui-1buh4up ui-1i4c3av ui-wbbb81 ui-6ikm8r ui-10wlt62",
    children: k
  }), e[17] = d, e[18] = h, e[19] = o, e[20] = a, e[21] = k, e[22] = w) : w = e[22];
  let T;
  e[23] !== a ? (T = iGt(Jt, {
    color: "secondary",
    numeric: !0,
    size: "xs",
    children: a
  }), e[23] = a, e[24] = T) : T = e[24];
  let I;
  e[25] !== l ? (I = iGt(Jt, {
    color: "secondary",
    numeric: !0,
    size: "xs",
    children: l
  }), e[25] = l, e[26] = I) : I = e[26];
  let A;
  e[27] !== I || e[28] !== T ? (A = mqr("div", {
    className: "ui-6s0dn4 ui-78zum5 ui-1a02dak ui-11twubx ui-1qughib",
    children: [T, I]
  }), e[27] = I, e[28] = T, e[29] = A) : A = e[29];
  let P;
  return e[30] !== A || e[31] !== y || e[32] !== w ? (P = mqr("div", {
    "data-component": "progress-card",
    className: "ui-f1vpex ui-1aeic0j ui-13fuv20 ui-178xt8z ui-141kqco ui-32b0ac ui-s1s249 ui-17fyfba ui-1q0q8m5 ui-so031l ui-1arpupx ui-19ypqd9 ui-e0pwq ui-1pkpdue ui-e8b6fs ui-9f619 ui-78zum5 ui-dt5ytf ui-ehausa ui-15wvsb0",
    children: [y, w, A]
  }), e[30] = A, e[31] = y, e[32] = w, e[33] = P) : P = e[33], P;
}
var NMp,
  fqr,
  MUS = L({
    "ProgressCard.js"() {
      "use strict";

      E(), Za(), Ob(), nL(), NMp = {
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, fqr = {
        title: {
          kzQI83: "ui-1iyjqo2",
          k7Eaqz: "ui-euugli",
          $$css: !0
        },
        fill: {
          kWkggS: "ui-1h27yg5",
          kaIpWk: "ui-1i4c3av",
          kZKoxP: "ui-5yr21d",
          $$css: !0
        },
        fillWidth: t => [NMp, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}%`)
        }]
      };
    }
  });
function ywt({
  level: t,
  code: e,
  message: n
}) {
  return {
    level: t,
    code: e,
    message: n
  };
}
function tJ(t, e, n) {
  return {
    state: t,
    accepted: !1,
    diagnostics: [ywt({
      level: "error",
      code: e,
      message: n
    })]
  };
}
function Swt(t, e = []) {
  return {
    state: t,
    accepted: !0,
    diagnostics: e
  };
}
function ALa(t) {
  return [...new Set(t)];
}
function LMp(t, e, n, i) {
  const r = akt(t).filter(d => d !== e),
    s = t.config.view.groupBy,
    o = [];
  for (const [d, h] of r.entries()) {
    const p = t.cards[h];
    p !== void 0 && VOr(p, s) === n && o.push(d);
  }
  const a = i === void 0 ? o.length : Math.max(0, Math.min(i, o.length)),
    l = Number.isNaN(a) ? 0 : Math.trunc(a),
    c = o[o.length - 1],
    u = l < o.length ? o[l] : c === void 0 ? r.length : c + 1;
  return [...r.slice(0, u), e, ...r.slice(u)];
}
function OMp(t, e) {
  const n = new Set(t.options?.map(r => r.id) ?? []);
  return (t.type === "number" ? typeof e == "number" : t.type === "boolean" ? typeof e == "boolean" : t.type === "multiSelect" ? Array.isArray(e) && e.every(r => n.has(r)) : t.type === "select" ? typeof e == "string" && n.has(e) : typeof e == "string") ? void 0 : ywt({
    level: "error",
    code: "invalid-property-value",
    message: `Invalid value for ${t.type} property ${t.id}.`
  });
}
function FMp(t, e) {
  for (const [n, i] of Object.entries(e)) {
    if (i === null) continue;
    const r = Ajt(t, n);
    if (r === void 0) return ywt({
      level: "error",
      code: "missing-property",
      message: `Unknown property ${n}.`
    });
    const s = OMp(r, i);
    if (s !== void 0) return s;
  }
}
function DUS(t, e) {
  const n = new Set(e.options?.map(o => o.id) ?? []),
    i = e.id === t.config.view.groupBy && (e.type === "select" ? t.config.view.groupOrder.some(o => !n.has(o)) : t.config.view.groupOrder.length > 0),
    r = e.id === t.config.dependency.completionPropertyId && (e.type !== "select" || t.config.dependency.completionOptionIds.some(o => !n.has(o))),
    s = e.id === t.config.dependency.completionPropertyId && (e.type !== "select" || (t.config.dependency.ignoredOptionIds ?? []).some(o => !n.has(o)));
  return i || r || s ? ywt({
    level: "error",
    code: "property-in-use",
    message: `Cannot update property ${e.id} in a way that invalidates board configuration.`
  }) : void 0;
}
function NUS(t, e) {
  for (const n of Object.values(t.cards)) {
    const i = n.properties[e.id];
    if (i === void 0) continue;
    const r = OMp(e, i);
    if (r !== void 0) return r;
  }
}
function LUS(t, e) {
  switch (e.type) {
    case "select":
    case "multiSelect":
      return {
        id: t.id,
        name: t.name,
        type: e.type,
        options: e.options
      };
    case "text":
    case "number":
    case "boolean":
      return {
        id: t.id,
        name: t.name,
        type: e.type
      };
  }
}
function BMp(t, e) {
  const n = FMp(t, e.properties);
  if (n !== void 0) return n;
  const i = t.cards[e.id];
  if (e.blockedBy?.includes(e.id) === !0 && i?.blockedBy?.includes(e.id) !== !0) return ywt({
    level: "error",
    code: "self-dependency",
    message: `Card ${e.id} cannot be blocked by itself.`
  });
  const s = {
      ...t,
      cards: {
        ...t.cards,
        [e.id]: e
      }
    },
    o = fha(t).map(l => new Set(l.taskIds));
  return fha(s).some(l => !o.some(c => l.taskIds.every(u => c.has(u)))) ? ywt({
    level: "error",
    code: "dependency-cycle",
    message: `Blocked-by update for ${e.id} would create a cycle.`
  }) : void 0;
}
function UMp(t, e, n) {
  const i = ALa(n.filter(r => t.cards[r] === void 0));
  return i.length === 0 ? [] : [ywt({
    level: "warning",
    code: "missing-dependency",
    message: `Card ${e} is blocked by missing task ids: ${i.join(", ")}.`
  })];
}
function OUS(t, e) {
  const n = {
    ...t
  };
  for (const [i, r] of Object.entries(e)) r === null ? delete n[i] : n[i] = r;
  return n;
}
function FUS(t, e, n, i) {
  const r = t.cards[e];
  if (r === void 0) return tJ(t, "missing-card", `Cannot move missing card ${e}.`);
  if (!t.config.view.groupOrder.includes(n)) return tJ(t, "unknown-group-value", `Cannot move card ${e} to unknown group value ${n}.`);
  const s = FMp(t, {
    [t.config.view.groupBy]: n
  });
  return s !== void 0 ? tJ(t, s.code, s.message) : Swt({
    ...t,
    cards: {
      ...t.cards,
      [e]: {
        ...r,
        properties: {
          ...r.properties,
          [t.config.view.groupBy]: n
        }
      }
    },
    cardOrder: LMp(t, e, n, i)
  });
}
function BUS(t, e) {
  switch (e.type) {
    case "card.create":
      {
        if (t.cards[e.card.id] !== void 0) return tJ(t, "duplicate-card", `Card ${e.card.id} already exists.`);
        const n = VOr(e.card, t.config.view.groupBy) ?? t.config.view.groupOrder[0];
        if (n === void 0 || !t.config.view.groupOrder.includes(n)) return tJ(t, "unknown-group-value", `Cannot create card in group ${String(n)}.`);
        const i = {
            ...e.card,
            blockedBy: e.card.blockedBy === void 0 ? void 0 : ALa(e.card.blockedBy),
            properties: {
              ...e.card.properties,
              [t.config.view.groupBy]: n
            }
          },
          r = BMp(t, i);
        if (r !== void 0) return tJ(t, r.code, r.message);
        const s = {
          ...t,
          cards: {
            ...t.cards,
            [i.id]: i
          },
          cardOrder: LMp(t, i.id, n, e.index)
        };
        return Swt(s, UMp(s, i.id, i.blockedBy ?? []));
      }
    case "card.update":
      {
        const n = t.cards[e.cardId];
        if (n === void 0) return tJ(t, "missing-card", `Cannot update missing card ${e.cardId}.`);
        const i = e.patch.properties,
          r = t.config.view.groupBy;
        if (i?.[r] !== void 0 && i[r] !== n.properties[r]) return tJ(t, "group-property-requires-move", `Use card.move to update grouped property ${r}.`);
        const s = e.patch.blockedBy === void 0 ? n.blockedBy : ALa(e.patch.blockedBy),
          o = {
            ...n,
            title: e.patch.title ?? n.title,
            subtitle: e.patch.subtitle === null ? void 0 : e.patch.subtitle ?? n.subtitle,
            body: e.patch.body === null ? void 0 : e.patch.body ?? n.body,
            blockedBy: s,
            properties: i === void 0 ? n.properties : OUS(n.properties, i)
          },
          a = BMp(t, o);
        return a !== void 0 ? tJ(t, a.code, a.message) : Swt({
          ...t,
          cards: {
            ...t.cards,
            [n.id]: o
          }
        }, e.patch.blockedBy === void 0 ? [] : UMp(t, n.id, s ?? []));
      }
    case "card.delete":
      {
        if (t.cards[e.cardId] === void 0) return tJ(t, "missing-card", `Cannot delete missing card ${e.cardId}.`);
        const {
          [e.cardId]: n,
          ...i
        } = t.cards;
        return Swt({
          ...t,
          cards: Object.fromEntries(Object.entries(i).map(([r, s]) => [r, {
            ...s,
            blockedBy: s.blockedBy?.filter(o => o !== e.cardId)
          }])),
          cardOrder: akt(t).filter(r => r !== e.cardId)
        });
      }
    case "card.move":
      return FUS(t, e.cardId, e.toGroupValue, e.toIndex);
    case "property.create":
      return Ajt(t, e.property.id) !== void 0 ? tJ(t, "duplicate-property", `Property ${e.property.id} already exists.`) : Swt({
        ...t,
        config: {
          ...t.config,
          propertyDefinitions: [...t.config.propertyDefinitions, e.property]
        }
      });
    case "property.update":
      {
        const n = Ajt(t, e.propertyId);
        if (n === void 0) return tJ(t, "missing-property", `Cannot update missing property ${e.propertyId}.`);
        const i = e.patch?.name;
        if (i !== void 0 && typeof i != "string") return tJ(t, "invalid-property-metadata", `Invalid metadata update for property ${n.id}.`);
        const r = i === void 0 ? n : {
          ...n,
          name: i
        };
        return Swt({
          ...t,
          config: {
            ...t.config,
            propertyDefinitions: t.config.propertyDefinitions.map(s => s.id === n.id ? r : s)
          }
        });
      }
    case "property.schema.replace":
      {
        const n = Ajt(t, e.propertyId);
        if (n === void 0) return tJ(t, "missing-property", `Cannot update missing property ${e.propertyId}.`);
        const i = LUS(n, e.schema),
          r = DUS(t, i);
        if (r !== void 0) return tJ(t, r.code, r.message);
        const s = NUS(t, i);
        return s !== void 0 ? tJ(t, s.code, s.message) : Swt({
          ...t,
          config: {
            ...t.config,
            propertyDefinitions: t.config.propertyDefinitions.map(o => o.id === n.id ? i : o)
          }
        });
      }
    case "property.delete":
      return Ajt(t, e.propertyId) === void 0 ? tJ(t, "missing-property", `Cannot delete missing property ${e.propertyId}.`) : e.propertyId === t.config.view.groupBy || e.propertyId === t.config.view.sortBy || e.propertyId === t.config.view.filter?.propertyId || e.propertyId === t.config.dependency.completionPropertyId ? tJ(t, "property-in-use", `Cannot delete property ${e.propertyId} while board configuration uses it.`) : Swt({
        ...t,
        config: {
          ...t.config,
          propertyDefinitions: t.config.propertyDefinitions.filter(n => n.id !== e.propertyId)
        },
        cards: Object.fromEntries(Object.entries(t.cards).map(([n, i]) => {
          const {
            [e.propertyId]: r,
            ...s
          } = i.properties;
          return [n, {
            ...i,
            properties: s
          }];
        }))
      });
    default:
      {
        const n = e.type;
        return {
          state: t,
          accepted: !1,
          diagnostics: [ywt({
            level: "warning",
            code: "unknown-action",
            message: `Ignoring unknown project board action type ${String(n)}.`
          })]
        };
      }
  }
}
var UUS = L({
    "boardReducer.js"() {
      "use strict";

      E(), qOr(), KOr(), Wpi();
    }
  }),
  gqr,
  jUS = L({
    "Project.types.js"() {
      "use strict";

      E(), gqr = ["default", "brand", "accent", "blue", "green", "yellow", "orange", "red", "purple", "magenta", "cyan"];
    }
  }),
  RLa,
  J8,
  $US = L({
    "ProjectDatabaseDocument.js"() {
      "use strict";

      E(), RLa = 256 * 1024, J8 = Object.freeze({
        tasks: 256,
        properties: 32,
        optionsPerProperty: 64,
        blockedByReferencesPerTask: 32,
        propertyValuesPerTask: 32,
        multiSelectValuesPerProperty: 64,
        projectTitleCharacters: 512,
        projectDescriptionCharacters: 8 * 1024,
        propertyNameCharacters: 256,
        optionLabelCharacters: 256,
        taskSubtitleCharacters: 2 * 1024,
        taskBodyCharacters: 16 * 1024,
        textPropertyValueCharacters: 4 * 1024
      });
    }
  });
function HUS(t, e) {
  return kwt[t].order - kwt[e].order;
}
var kwt,
  jMp = L({
    "contextItemPresentation.js"() {
      "use strict";

      E(), kwt = {
        repo: {
          order: 0,
          icon: "book",
          groupLabel: "Repos",
          kindLabel: "Git Repository",
          badgeLabel: "repo"
        },
        plan: {
          order: 1,
          icon: "file-text",
          groupLabel: "Plans",
          kindLabel: "Project Plan",
          badgeLabel: "plan"
        },
        notion: {
          order: 2,
          icon: "logo-notion",
          groupLabel: "Notion",
          kindLabel: "Notion Page",
          badgeLabel: "notion"
        },
        figma: {
          order: 3,
          icon: "logo-figma",
          groupLabel: "Figma",
          kindLabel: "Figma Design File",
          badgeLabel: "fig"
        },
        markdown: {
          order: 4,
          icon: "file-text",
          groupLabel: "Markdown",
          kindLabel: "Markdown Document",
          badgeLabel: "md"
        },
        mermaid: {
          order: 5,
          icon: "graph",
          groupLabel: "Mermaid",
          kindLabel: "Mermaid Diagram",
          badgeLabel: "mmd"
        }
      };
    }
  });
function WUS(t) {
  return t && t.match(/```mermaid\s*([\s\S]*?)```/i)?.[1]?.trim() || null;
}
function $Mp(t) {
  switch (t.kind) {
    case "markdown":
      return t.markdown;
    case "plan":
      return t.markdown;
    case "mermaid":
      return t.markdown;
    default:
      return;
  }
}
function GUS(t) {
  return t.kind === "mermaid" && t.mermaid ? t.mermaid : WUS($Mp(t));
}
var qUS = L({
  "projectContextContent.js"() {
    "use strict";

    E();
  }
});
import { jsx as zne, jsxs as ACn } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as vqr } from "./react-runtime/react/esm-compiler-runtime-production.js";
function zUS() {
  const t = vqr(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = zne(HMp, {
    label: "Gallery",
    left: "6%",
    top: "14%",
    width: "42%",
    height: "78%",
    selected: !0,
    children: zne(VUS, {})
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = ACn("span", {
    className: "ui-10l6tqk ui-13vifvy ui-3m8u43 ui-1ey2m1c ui-u96u03 ui-6ikm8r ui-10wlt62 ui-3dhcaw ui-r3seop ui-u00q2a",
    children: [e, zne(HMp, {
      label: "List",
      left: "52%",
      top: "14%",
      width: "42%",
      height: "78%",
      children: zne(YUS, {})
    })]
  }), t[1] = n) : n = t[1], n;
}
function HMp(t) {
  const e = vqr(17),
    {
      label: n,
      left: i,
      top: r,
      width: s,
      height: o,
      selected: a,
      children: l
    } = t;
  let c;
  e[0] !== o || e[1] !== i || e[2] !== r || e[3] !== s ? (c = yn($2e.figmaFrame(i, r, s, o)), e[0] = o, e[1] = i, e[2] = r, e[3] = s, e[4] = c) : c = e[4];
  let u;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (u = {
    0: {
      className: "ui-jpr12u ui-6ikm8r ui-10wlt62 ui-101qeuz ui-yyubip ui-o5v014 ui-k50ysn ui-lyipyv ui-uxw1ft"
    },
    1: {
      className: "ui-jpr12u ui-6ikm8r ui-10wlt62 ui-yyubip ui-o5v014 ui-k50ysn ui-lyipyv ui-uxw1ft ui-4b2ntj"
    }
  }, e[5] = u) : u = e[5];
  const d = u[!a << 0];
  let h;
  e[6] !== n || e[7] !== d ? (h = zne("span", {
    ...d,
    children: n
  }), e[6] = n, e[7] = d, e[8] = h) : h = e[8];
  let p;
  e[9] === Symbol.for("react.memo_cache_sentinel") ? (p = {
    0: {
      className: "ui-1n2onr6 ui-12lumcd ui-6ikm8r ui-10wlt62 ui-mkeg23 ui-1y0btm7 ui-1088osx ui-1e1y6u3 ui-cq4si4"
    },
    1: {
      className: "ui-1n2onr6 ui-12lumcd ui-6ikm8r ui-10wlt62 ui-mkeg23 ui-1y0btm7 ui-1e1y6u3 ui-cq4si4 ui-qz0629"
    }
  }, e[9] = p) : p = e[9];
  const f = p[!a << 0];
  let g;
  e[10] !== l || e[11] !== f ? (g = zne("span", {
    ...f,
    children: l
  }), e[10] = l, e[11] = f, e[12] = g) : g = e[12];
  let _;
  return e[13] !== c || e[14] !== h || e[15] !== g ? (_ = ACn("span", {
    ...c,
    children: [h, g]
  }), e[13] = c, e[14] = h, e[15] = g, e[16] = _) : _ = e[16], _;
}
function VUS() {
  const t = vqr(2);
  let e;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = zne("span", {
    ...yn($2e.figmaBarMuted, $2e.figmaBarWidth(55))
  }), t[0] = e) : e = t[0];
  let n;
  return t[1] === Symbol.for("react.memo_cache_sentinel") ? (n = ACn("span", {
    className: "ui-78zum5 ui-5yr21d ui-dt5ytf ui-1ed6fcf ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey",
    children: [e, zne("span", {
      className: "ui-rvj5dj ui-12lumcd ui-185a7wo ui-1ed6fcf",
      children: [0, 1, 2].map(KUS)
    })]
  }), t[1] = n) : n = t[1], n;
}
function KUS(t) {
  return ACn("span", {
    className: "ui-78zum5 ui-euugli ui-dt5ytf ui-195vfkc",
    children: [zne("span", {
      ...yn($2e.figmaBarSoft, $2e.figmaBarWidth(70))
    }), zne("span", {
      className: "ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1e1y6u3 ui-flfp0o"
    }), t !== 0 ? zne("span", {
      className: "ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1e1y6u3 ui-flfp0o"
    }) : null, t === 1 ? zne("span", {
      className: "ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1e1y6u3 ui-flfp0o"
    }) : null]
  }, t);
}
function YUS() {
  const t = vqr(3);
  let e, n;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (e = zne("span", {
    ...yn($2e.figmaBarMuted, $2e.figmaBarWidth(70))
  }), n = zne("span", {
    ...yn($2e.figmaBarSoft, $2e.figmaBarWidth(40))
  }), t[0] = e, t[1] = n) : (e = t[0], n = t[1]);
  let i;
  return t[2] === Symbol.for("react.memo_cache_sentinel") ? (i = ACn("span", {
    className: "ui-78zum5 ui-5yr21d ui-dt5ytf ui-1ed6fcf ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey",
    children: [e, n, ACn("span", {
      className: "ui-rvj5dj ui-12lumcd ui-zz7lr2 ui-1ed6fcf",
      children: [zne("span", {
        className: "ui-78zum5 ui-euugli ui-dt5ytf ui-195vfkc",
        children: [100, 92, 78, 88, 64].map(XUS)
      }), zne("span", {
        className: "ui-mkeg23 ui-1y0btm7 ui-qz0629 ui-1e1y6u3 ui-flfp0o"
      })]
    })]
  }), t[2] = i) : i = t[2], i;
}
function XUS(t) {
  return zne("span", {
    ...yn($2e.figmaBarSoft, $2e.figmaBarWidth(t))
  }, t);
}
var WMp,
  GMp,
  $2e,
  QUS = L({
    "FigmaFileThumbnail.js"() {
      "use strict";

      E(), Za(), WMp = {
        kVAEAm: "ui-10l6tqk",
        k1xSpc: "ui-78zum5",
        kXwgrk: "ui-dt5ytf",
        $$css: !0
      }, GMp = {
        kzqmXN: "ui-5lhr3w",
        $$css: !0
      }, $2e = {
        figmaFrame: (t, e, n, i) => [WMp, {
          kbCHJM: t != null ? "ui-gq9j65" : t,
          k87sOh: e != null ? "ui-jbys53" : e,
          kzqmXN: n != null ? "ui-5lhr3w" : n,
          kZKoxP: i != null ? "ui-16ye13r" : i,
          $$css: !0
        }, {
          "--x-left": (r => typeof r == "number" ? r + "px" : r ?? void 0)(t),
          "--x-top": (r => typeof r == "number" ? r + "px" : r ?? void 0)(e),
          "--x-width": (r => typeof r == "number" ? r + "px" : r ?? void 0)(n),
          "--x-height": (r => typeof r == "number" ? r + "px" : r ?? void 0)(i)
        }],
        figmaBarMuted: {
          kZKoxP: "ui-uoj239",
          kaIpWk: "ui-1i4c3av",
          kWkggS: "ui-1qmjd7y",
          $$css: !0
        },
        figmaBarSoft: {
          kZKoxP: "ui-uoj239",
          kaIpWk: "ui-1i4c3av",
          kWkggS: "ui-1m4ooaa",
          $$css: !0
        },
        figmaBarWidth: t => [GMp, {
          "--x-width": (e => typeof e == "number" ? e + "px" : e ?? void 0)(`${t}%`)
        }]
      };
    }
  });
import { jsx as qMp } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as ZUS } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useRef as JUS, useState as ejS, useLayoutEffect as tjS } from "./react-runtime/react/esm-index-production.js";