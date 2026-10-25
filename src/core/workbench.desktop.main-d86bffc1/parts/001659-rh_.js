function rh_(e) {
  const t = TZ(57),
    {
      server: n,
      configureOpen: i,
      onConfigureOpenChange: r,
      renderActionMenu: s,
      renderConfigureDialog: o,
      tools: a,
      toolGroups: c,
      toolGroupPolicy: l,
      canReload: u,
      uninstallPluginName: h,
      onUninstallPlugin: p,
      canEdit: g,
      onEdit: f,
      canDelete: v,
      onDelete: b,
      deleteLabel: y,
      onConfigure: w,
      onReload: E,
      onShowOutput: x,
      onToggleTool: A,
      onChangeToolGroupPolicy: M,
      onAuthenticate: D,
      onLogout: L,
      onToggleEnabled: O,
      onToggleSourceEnabled: F,
      onOpenSourceFile: H,
      onAuthenticateEnvironment: B,
      onCancelAuthEnvironment: G,
      onLogoutEnvironment: j,
      onRetryEnvironment: q,
      onAddCloudAccount: z,
      onAddToComputer: Y,
      onRemoveCloudAccount: Z,
      onRenameCloudAccount: X,
      placement: K,
      onSetPlacement: Q,
      onSignInOnServer: te,
      onResetPlacement: ee,
      onOpenPlacementDeclaration: ne,
      runLocally: oe,
      onSetRunLocally: ce,
      compactEnvironments: le,
      onMoveToAccount: ue
    } = e,
    de = s === void 0 ? !0 : s,
    pe = o === void 0 ? !0 : o,
    [fe, me] = iq(i, !1, r, "McpServerConfigMenu");
  let Ce;
  t[0] !== me ? (Ce = Ge => {
    me(Ge);
  }, t[0] = me, t[1] = Ce) : Ce = t[1];
  const ye = Ce;
  let ke;
  t[2] !== w || t[3] !== n || t[4] !== me ? (ke = () => {
    w?.(n), me(!0);
  }, t[2] = w, t[3] = n, t[4] = me, t[5] = ke) : ke = t[5];
  const Re = ke;
  let Ne;
  t[6] === Symbol.for("react.memo_cache_sentinel") ? (Ne = {
    className: "cursor-ui-1w0wmb8 cursor-ui-43mhey cursor-ui-g31tg3"
  }, t[6] = Ne) : Ne = t[6];
  const Ke = Ne;
  let qe;
  t[7] !== D || t[8] !== L || t[9] !== E || t[10] !== O || t[11] !== Re || t[12] !== de || t[13] !== n ? (qe = de ? K_(Pi, {
    returnFocusOnSelect: !1,
    children: [Qc(Pi.Trigger, {
      children: Qc(Sr, {
        variant: "ghost",
        size: "sm",
        className: Ke.className,
        "aria-label": `Actions for ${n.name}`,
        children: Qc(RX, {
          name: "ellipsis",
          "aria-hidden": !0
        })
      })
    }), K_(Pi.Content, {
      "aria-label": `${n.name} MCP actions`,
      width: 180,
      children: [Qc(Pi.Item, {
        onSelect: Re,
        children: "Configure"
      }), Qc(Pi.Item, {
        disabled: E === void 0 || n.isRefreshing,
        onSelect: () => E?.(n),
        children: "Reload"
      }), K_(Pi.Section, {
        children: [n.statusType === "needsAuth" ? Qc(Pi.Item, {
          disabled: D === void 0,
          onSelect: () => D?.(n),
          children: "Authenticate"
        }) : L ? Qc(Pi.Item, {
          onSelect: () => L(n),
          children: "Logout"
        }) : null, Qc(Pi.Item, {
          disabled: O === void 0,
          onSelect: () => O?.(n),
          children: n.isEnabled ? "Disable" : "Enable"
        })]
      })]
    })]
  }) : null, t[7] = D, t[8] = L, t[9] = E, t[10] = O, t[11] = Re, t[12] = de, t[13] = n, t[14] = qe) : qe = t[14];
  let je;
  t[15] !== v || t[16] !== g || t[17] !== u || t[18] !== le || t[19] !== fe || t[20] !== y || t[21] !== z || t[22] !== Y || t[23] !== B || t[24] !== G || t[25] !== M || t[26] !== b || t[27] !== f || t[28] !== j || t[29] !== ue || t[30] !== ne || t[31] !== H || t[32] !== E || t[33] !== Z || t[34] !== X || t[35] !== ee || t[36] !== q || t[37] !== Q || t[38] !== ce || t[39] !== x || t[40] !== te || t[41] !== F || t[42] !== A || t[43] !== p || t[44] !== K || t[45] !== pe || t[46] !== oe || t[47] !== n || t[48] !== ye || t[49] !== l || t[50] !== c || t[51] !== a || t[52] !== h ? (je = pe ? Qc(th_, {
    open: fe,
    onOpenChange: ye,
    server: n,
    tools: a,
    toolGroups: c,
    toolGroupPolicy: l,
    canReload: u,
    uninstallPluginName: h,
    onUninstallPlugin: p,
    onToggleSourceEnabled: F,
    onOpenSourceFile: H,
    onReload: E,
    onShowOutput: x,
    onToggleTool: A,
    onChangeToolGroupPolicy: M,
    onAuthenticateEnvironment: B,
    onCancelAuthEnvironment: G,
    onLogoutEnvironment: j,
    onRetryEnvironment: q,
    onAddCloudAccount: z,
    onAddToComputer: Y,
    onRemoveCloudAccount: Z,
    onRenameCloudAccount: X,
    placement: K,
    onSetPlacement: Q,
    onSignInOnServer: te,
    onResetPlacement: ee,
    onOpenPlacementDeclaration: ne,
    runLocally: oe,
    onSetRunLocally: ce,
    compactEnvironments: le,
    onMoveToAccount: ue,
    canEdit: g,
    onEdit: f,
    canDelete: v,
    onDelete: b,
    deleteLabel: y
  }) : null, t[15] = v, t[16] = g, t[17] = u, t[18] = le, t[19] = fe, t[20] = y, t[21] = z, t[22] = Y, t[23] = B, t[24] = G, t[25] = M, t[26] = b, t[27] = f, t[28] = j, t[29] = ue, t[30] = ne, t[31] = H, t[32] = E, t[33] = Z, t[34] = X, t[35] = ee, t[36] = q, t[37] = Q, t[38] = ce, t[39] = x, t[40] = te, t[41] = F, t[42] = A, t[43] = p, t[44] = K, t[45] = pe, t[46] = oe, t[47] = n, t[48] = ye, t[49] = l, t[50] = c, t[51] = a, t[52] = h, t[53] = je) : je = t[53];
  let it;
  return t[54] !== qe || t[55] !== je ? (it = K_(n5n, {
    children: [qe, je]
  }), t[54] = qe, t[55] = je, t[56] = it) : it = t[56], it;
}
var E_h,
  I_h,
  x_h,
  P7e,
  Pwo,
  A_h,
  u4,
  R_h,
  M_h,
  Lwo,
  D_h,
  P_h,
  L_h,
  N_h,
  O_h,
  F_h,
  B_h,
  U_h,
  $_h,
  H_h,
  W_h,
  G_h,
  j_h,
  V_h,
  sh_ = W({
    "McpServerConfigMenu.js"() {
      "use strict";

      I(), mi(), mB(), E_h = 4e3, I_h = 8, x_h = 2, P7e = {
        header: {
          kOIVth: "cursor-ui-1oot3zn cursor-ui-aky6re",
          $$css: !0
        },
        headerIcon: {
          k1xSpc: "cursor-ui-78zum5",
          kzQI83: "cursor-ui-1c4vz4f",
          kmuXW: "cursor-ui-2lah0s",
          kCS8Yb: "cursor-ui-dl72j9",
          kGNEyG: "cursor-ui-6s0dn4",
          kjj79g: "cursor-ui-l56j7k",
          kzqmXN: "cursor-ui-jst10v",
          kZKoxP: "cursor-ui-170hpbr",
          kIxVMA: "cursor-ui-1vb4fzf",
          ksF3WI: "cursor-ui-14gibnr",
          kYm2EN: "cursor-ui-1u51yxl",
          kqGeR4: "cursor-ui-10a2chs",
          kWkggS: "cursor-ui-72hokp",
          kXHlph: "cursor-ui-6ikm8r",
          kORKVm: "cursor-ui-10wlt62",
          $$css: !0
        },
        headerIconLogo: {
          kWkggS: "cursor-ui-jbqb8w",
          $$css: !0
        },
        headerIconPluginLogo: {
          kIxVMA: "cursor-ui-1njmyyh",
          ksF3WI: "cursor-ui-y7i79c",
          kYm2EN: "cursor-ui-1talola",
          kqGeR4: "cursor-ui-famn59",
          $$css: !0
        },
        headerIconImage: {
          kzqmXN: "cursor-ui-h8yej3",
          kZKoxP: "cursor-ui-5yr21d",
          kVIFPx: "cursor-ui-l1xv1r",
          $$css: !0
        },
        headerIconImagePlugin: {
          kVIFPx: "cursor-ui-19kjcj4",
          $$css: !0
        },
        dialogSections: {
          khm7nJ: "cursor-ui-bldk9i",
          $$css: !0
        },
        toolGroupSelectorLabel: {
          kzQI83: "cursor-ui-1c4vz4f",
          kCS8Yb: "cursor-ui-dl72j9",
          $$css: !0
        }
      }, Pwo = 16, A_h = 32, u4 = "Cursor's servers", R_h = "This machine", M_h = "Not decided yet", Lwo = "This computer has no copy of it in mcp.json, so it doesn't run from here.", D_h = "Set by your team. Web can't sign in to it until a team MCP admin turns off the team default. Grok Bot and iOS ignore the default.", P_h = "Reset placement", L_h = "Grok Bot, web and iOS can't sign in to it while it runs here.", N_h = "Grok Bot, web and iOS can't sign in to it while it's placed on this machine.", O_h = "Run locally", F_h = "Runs on Cursor's servers", B_h = "Your desktop apps connect to it directly. Grok Bot and cloud agents still use Cursor's servers.", U_h = "Cursor's servers can't reach this server.", $_h = "Cursor's servers can't reach this server. Run it locally?", H_h = "Runs locally for now", W_h = "Your team admin runs this locally", G_h = "Your team runs its MCP servers locally.", j_h = [{
        value: "all",
        label: "Allow all"
      }, {
        value: "off",
        label: "Don't allow"
      }, {
        value: "custom",
        label: "Custom"
      }], V_h = {
        reads: "all",
        writes: "all"
      };
    }
  });
function oh_(e) {
  switch (e.toLowerCase()) {
    case Nwo:
      return Bwo;
    case Owo:
      return Uwo;
    default:
      return;
  }
}
function ah_(e) {
  const t = e.toLowerCase();
  return Fwo.some(n => n === t);
}
var Nwo,
  Owo,
  Fwo,
  Bwo,
  Uwo,
  $wo = W({
    "pull-request-review-links.js"() {
      "use strict";

      I(), Nwo = "review.cursor.com", Owo = "review.stg.cursor.com", Fwo = [Nwo, Owo], Bwo = "cursor.com", Uwo = "staging.cursor.com";
    }
  }),
  i5n,
  Hwo,
  ch_ = W({
    "origin-stages.js"() {
      "use strict";

      I(), $wo(), i5n = [{
        stage: "prod",
        gitHost: "origin.cursor.com",
        apiHost: "api.origin.cursor.com",
        internalHost: "origin-prod.internal.cursor.com",
        prIdentityHost: Bwo
      }, {
        stage: "staging",
        gitHost: "origin-staging.cursor.com",
        apiHost: "api.origin-staging.cursor.com",
        internalHost: "origin-staging.internal.cursor.com",
        prIdentityHost: Uwo
      }, {
        stage: "test",
        gitHost: "origin-test.cursor.com",
        apiHost: "api.origin-test.cursor.com",
        internalHost: "origin-test.internal.cursor.com",
        prIdentityHost: void 0
      }], new Map(i5n.map(e => [e.gitHost, e.apiHost])), new Map(i5n.map(e => [e.apiHost, e.gitHost])), new Map(i5n.map(e => [e.apiHost, e.internalHost])), Hwo = new Map(i5n.flatMap(e => e.prIdentityHost === void 0 ? [] : [[e.prIdentityHost, e.gitHost]]));
    }
  });
function q_h(e) {
  if (e === void 0) return !1;
  const t = Number.parseInt(e, 10);
  return t > 0 && String(t) === e;
}
function z_h(e, t) {
  return Wwo.test(e) && Wwo.test(t);
}
function QQi({
  owner: e,
  repo: t,
  prNumber: n
}) {
  if (!(!z_h(e, t) || !q_h(n))) return {
    provider: "github",
    owner: e,
    repo: t,
    prNumber: n,
    canonicalUrl: `https://github.com/${e.toLowerCase()}/${t.toLowerCase()}/pull/${n}`
  };
}
function lh_({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  return `https://${e}/codebase/${t.toLowerCase()}/${n.toLowerCase()}/pull/${i}`;
}
function K_h({
  identityHost: e,
  owner: t,
  repo: n,
  prNumber: i
}) {
  if (!(!Hwo.has(e) || !z_h(t, n) || !q_h(i))) return {
    provider: "origin",
    owner: t,
    repo: n,
    prNumber: i,
    canonicalUrl: lh_({
      identityHost: e,
      owner: t,
      repo: n,
      prNumber: i
    })
  };
}
function uh_(e) {
  return ah_(e);
}
function dh_(e) {
  return Hwo.has(e.toLowerCase());
}
function hh_(e) {
  return e.length >= 4 && e[2] === "pull" ? QQi({
    owner: e[0] ?? "",
    repo: e[1] ?? "",
    prNumber: e[3] ?? ""
  }) : void 0;
}
function ph_(e) {
  return e.length >= 5 && e[0] === "github" && e[1] === "pr" ? QQi({
    owner: e[2] ?? "",
    repo: e[3] ?? "",
    prNumber: e[4] ?? ""
  }) : void 0;
}
function mh_({
  hostname: e,
  pathParts: t
}) {
  if (t.length >= 5 && t[0] === "github" && t[1] === "pr") return QQi({
    owner: t[2] ?? "",
    repo: t[3] ?? "",
    prNumber: t[4] ?? ""
  });
  if (t.length >= 5 && t[0] === "github" && t[3] === "pull") return QQi({
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  });
  const n = oh_(e);
  return n !== void 0 && t.length >= 4 && t[0] === "pr" ? K_h({
    identityHost: n,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[3] ?? ""
  }) : void 0;
}
function gh_({
  hostname: e,
  pathParts: t
}) {
  return t.length === 5 && t[0] === "codebase" && t[3] === "pull" ? K_h({
    identityHost: e,
    owner: t[1] ?? "",
    repo: t[2] ?? "",
    prNumber: t[4] ?? ""
  }) : void 0;
}
function JQi(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "http:" && t.protocol !== "https:") return;
  const n = t.hostname.toLowerCase(),
    i = t.pathname.split("/").filter(Boolean);
  return Y_h.has(n) ? hh_(i) : X_h.has(n) ? ph_(i) : uh_(n) ? mh_({
    hostname: n,
    pathParts: i
  }) : dh_(n) && t.protocol === "https:" && t.port === "" ? gh_({
    hostname: n,
    pathParts: i
  }) : void 0;
}
var Y_h,
  Wwo,
  X_h,
  Z_h = W({
    "pull-request-identity.js"() {
      "use strict";

      I(), $wo(), ch_(), Y_h = new Set(["github.com", "www.github.com"]), Wwo = /^[A-Za-z0-9_.-]+$/, X_h = new Set(["app.graphite.com", "app.graphite.dev"]);
    }
  });
function Q_h(e, t) {
  const n = e ? cbh : abh;
  return t === void 0 ? n : {
    ...n,
    stagingPortal: t
  };
}
function Gwo(e) {
  return e === nbh;
}
function J_h(e, t, n, i) {
  if (!Gwo(t)) return;
  const r = e.toolDisplay.get(n);
  return r === void 0 || i === void 0 ? r : fh_(e, n, r, i);
}
function fh_(e, t, n, i) {
  switch (t) {
    case "subscribe_slack_thread":
      {
        const r = ebh(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to thread in ${r}`
        };
      }
    case "subscribe_slack_channel":
      {
        const r = ebh(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r}`
        };
      }
    case "subscribe_github_pr":
      {
        const r = _h_(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r.markdown}`,
          error: `Failed to subscribe to ${r.plain}`
        };
      }
    case "subscribe_github_ci":
      {
        const r = bh_(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to CI ${r.markdown}`,
          error: `Failed to subscribe to CI ${r.plain}`
        };
      }
    case "subscribe_origin_pr":
      {
        const r = kh_(i, e.stagingPortal ?? obh);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to ${r.markdown}`,
          error: `Failed to subscribe to ${r.plain}`
        };
      }
    case "subscribe_origin_ci":
      {
        const r = wh_(i);
        return r === void 0 ? n : {
          ...n,
          success: `Subscribed to CI ${r.markdown}`,
          error: `Failed to subscribe to CI ${r.plain}`
        };
      }
    case "subscribe_timer":
      {
        const r = Ch_(i);
        return r === void 0 ? n : {
          ...n,
          success: `Scheduled reminder ${r}`
        };
      }
    case "unsubscribe":
      return Znt(i.resultText)?.closed === !1 ? {
        ...n,
        success: e.noMatchingSubscription
      } : n;
    default:
      return n;
  }
}
function jwo(e) {
  return e.length <= zwo ? e : `${e.slice(0, zwo - 1)}\u2026`;
}
function Rqt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Znt(e) {
  if (e !== void 0) try {
    const t = JSON.parse(e);
    return Rqt(t) ? t : void 0;
  } catch {
    return;
  }
}
function L7e(e) {
  return typeof e == "string" && e.length > 0 ? e : void 0;
}
function eJi(e) {
  return e.replace(/[\\`*_[\]()<>]/g, "\\$&");
}
function N7e(e, t) {
  const n = eJi(e);
  return t === void 0 ? n : `[${n}](${t.replace(/\(/g, "%28").replace(/\)/g, "%29")})`;
}
function ebh(e) {
  const n = Znt(e.resultText)?.subscriptionMetadata;
  if (!Rqt(n)) return;
  const i = L7e(n.channelName)?.replace(/^#/, "");
  if (i === void 0 || i.length === 0) return;
  const r = L7e(Znt(e.argsJson)?.channelId),
    s = r !== void 0 && lbh.test(r) ? `https://slack.com/app_redirect?channel=${encodeURIComponent(r)}` : void 0;
  return N7e(`#${jwo(i)}`, s);
}
function tJi(e) {
  const t = L7e(e.repo);
  return t !== void 0 && nJi.test(t) ? t : void 0;
}
function vh_(e) {
  let t;
  try {
    t = new URL(e);
  } catch {
    return;
  }
  if (t.protocol !== "https:" && t.protocol !== "http:") return;
  const n = t.pathname.match(/^\/([^/]+\/[^/]+)\/pull\/(\d+)(?:\/|$)/);
  if (n === null || !nJi.test(n[1])) return;
  const i = `${n[1]}#${n[2]}`,
    r = t.hostname.toLowerCase(),
    s = r === "github.com" || r.endsWith(".github.com") ? t.toString() : void 0;
  return {
    markdown: N7e(i, s),
    plain: i
  };
}
function _h_(e) {
  const t = Znt(e.argsJson)?.options;
  if (Rqt(t)) switch (t.scope) {
    case "pr":
      {
        const n = L7e(t.prUrl);
        if (n !== void 0) return vh_(n);
        const i = tJi(t),
          r = t.pullNumber;
        if (i === void 0 || typeof r != "number" || !Number.isInteger(r) || r <= 0) return;
        const s = `${i}#${r}`;
        return {
          markdown: N7e(s, `https://github.com/${i}/pull/${r}`),
          plain: s
        };
      }
    case "repo":
      {
        const n = tJi(t);
        return n === void 0 ? void 0 : {
          markdown: `PRs in ${N7e(n, `https://github.com/${n}`)}`,
          plain: `PRs in ${n}`
        };
      }
    case "author":
      {
        const n = tJi(t),
          i = L7e(t.author);
        return n === void 0 || i === void 0 || !ubh.test(i) ? void 0 : {
          markdown: `PRs by ${eJi(i)} in ${N7e(n, `https://github.com/${n}`)}`,
          plain: `PRs by ${i} in ${n}`
        };
      }
    default:
      return;
  }
}
function bh_(e) {
  const t = Znt(e.argsJson)?.options;
  if (!Rqt(t)) return;
  const n = tJi(t),
    i = L7e(t.branch);
  if (n === void 0 || i === void 0 || i.includes("[") || i.includes("]") || i.includes("(") || i.includes(")")) return;
  const r = jwo(i),
    s = N7e(n, `https://github.com/${n}`);
  return {
    markdown: `on ${eJi(r)} in ${s}`,
    plain: `on ${r} in ${n}`
  };
}
function Vwo(e) {
  const t = L7e(e.repo);
  return t !== void 0 && nJi.test(t) ? t : void 0;
}
function tbh(e) {
  const t = new URL(`/codebase/${e}/pulls`, r5n);
  return N7e(e, t.toString());
}
function yh_(e, t) {
  return e === t.host || e === rbh ? t.baseUrl : sbh.get(e);
}
function Sh_(e, t) {
  const n = JQi(e);
  if (n?.provider !== "origin") return;
  const i = new URL(e),
    r = yh_(i.hostname.toLowerCase(), t);
  if (i.protocol !== "https:" || i.port !== "" || i.username !== "" || i.password !== "" || r === void 0) return;
  const s = i.pathname.endsWith("/") ? i.pathname.slice(0, -1) : i.pathname,
    o = `/pr/${n.owner}/${n.repo}/${n.prNumber}`,
    a = `/codebase/${n.owner}/${n.repo}/pull/${n.prNumber}`;
  if (s !== o && s !== a) return;
  const c = `${n.owner}/${n.repo}#${n.prNumber}`,
    l = new URL(`${a}${i.search}${i.hash}`, r);
  return {
    markdown: N7e(c, l.toString()),
    plain: c
  };
}
function kh_(e, t) {
  const n = Znt(e.argsJson)?.options;
  if (Rqt(n)) switch (n.scope) {
    case "pr":
      {
        const i = L7e(n.prUrl);
        if (i !== void 0) return Sh_(i, t);
        const r = Vwo(n),
          s = n.pullNumber;
        if (r === void 0 || typeof s != "number" || !Number.isInteger(s) || s <= 0) return;
        const o = `${r}#${s}`,
          a = new URL(`/codebase/${r}/pull/${s}`, r5n);
        return {
          markdown: N7e(o, a.toString()),
          plain: o
        };
      }
    case "repo":
      {
        const i = Vwo(n);
        return i === void 0 ? void 0 : {
          markdown: `PRs in ${tbh(i)}`,
          plain: `PRs in ${i}`
        };
      }
    default:
      return;
  }
}
function wh_(e) {
  const t = Znt(e.argsJson)?.options;
  if (!Rqt(t)) return;
  const n = Vwo(t);
  if (n === void 0) return;
  const i = tbh(n);
  switch (t.scope) {
    case "repo":
      return {
        markdown: `in ${i}`,
        plain: `in ${n}`
      };
    case "branch":
      {
        const r = L7e(t.branch);
        if (r === void 0 || r.includes("[") || r.includes("]") || r.includes("(") || r.includes(")")) return;
        const s = jwo(r);
        return {
          markdown: `on ${eJi(s)} in ${i}`,
          plain: `on ${s} in ${n}`
        };
      }
    default:
      return;
  }
}
function Ch_(e) {
  const t = Znt(e.argsJson);
  if (t === void 0) return;
  const n = t.delaySeconds;
  if (typeof n != "number" || !Number.isInteger(n) || n <= 0) return;
  const i = Th_(n);
  return t.once === !0 ? `in ${i}` : `every ${i}`;
}
function Th_(e) {
  const t = [[86400, "day"], [3600, "hour"], [60, "minute"]];
  for (const [n, i] of t) if (e % n === 0) {
    const r = e / n;
    return `${r} ${i}${r === 1 ? "" : "s"}`;
  }
  return `${e} second${e === 1 ? "" : "s"}`;
}
function Eh_(e, t) {
  return Gwo(t) ? e.serverName : void 0;
}
var nbh,
  r5n,
  ibh,
  rbh,
  sbh,
  obh,
  qwo,
  abh,
  cbh,
  zwo,
  lbh,
  nJi,
  ubh,
  Ih_ = W({
    "cursor-backend-mcp-tool-display.js"() {
      "use strict";

      I(), Z_h(), $wo(), nbh = "cursor-subscriptions", r5n = "https://cursor.com", [ibh, rbh] = Fwo, sbh = new Map([["cursor.com", r5n], [ibh, r5n]]), obh = {
        host: "staging.cursor.com",
        baseUrl: "https://staging.cursor.com"
      }, qwo = [["subscribe_slack_thread", {
        loading: "Subscribing to Slack thread",
        success: "Subscribed to Slack thread",
        error: "Failed to subscribe to Slack thread"
      }], ["subscribe_slack_channel", {
        loading: "Subscribing to Slack channel",
        success: "Subscribed to Slack channel",
        error: "Failed to subscribe to Slack channel"
      }], ["subscribe_slack_new_channels", {
        loading: "Subscribing to new Slack channels",
        success: "Subscribed to new Slack channels",
        error: "Failed to subscribe to new Slack channels"
      }], ["subscribe_github_pr", {
        loading: "Subscribing to PR updates",
        success: "Subscribed to PR updates",
        error: "Failed to subscribe to PR updates"
      }], ["subscribe_github_ci", {
        loading: "Subscribing to CI updates",
        success: "Subscribed to CI updates",
        error: "Failed to subscribe to CI updates"
      }], ["subscribe_origin_pr", {
        loading: "Subscribing to PR updates",
        success: "Subscribed to PR updates",
        error: "Failed to subscribe to PR updates"
      }], ["subscribe_origin_ci", {
        loading: "Subscribing to CI updates",
        success: "Subscribed to CI updates",
        error: "Failed to subscribe to CI updates"
      }], ["subscribe_factory_issue", {
        loading: "Subscribing to Factory issue",
        success: "Subscribed to Factory issue",
        error: "Failed to subscribe to Factory issue"
      }], ["subscribe_factory_rollout", {
        loading: "Subscribing to Factory rollout",
        success: "Subscribed to Factory rollout",
        error: "Failed to subscribe to Factory rollout"
      }], ["subscribe_timer", {
        loading: "Scheduling reminder",
        success: "Scheduled reminder",
        error: "Failed to schedule reminder"
      }], ["unsubscribe", {
        loading: "Unsubscribing",
        success: "Unsubscribed",
        error: "Failed to unsubscribe"
      }]], abh = {
        serverName: "Subscriptions",
        toolDisplay: new Map([...qwo, ["list_subscriptions", {
          loading: "Listing subscriptions",
          success: "Listed subscriptions",
          error: "Failed to list subscriptions"
        }]]),
        noMatchingSubscription: "No matching subscription found"
      }, cbh = {
        serverName: "Triggers",
        toolDisplay: new Map([...qwo, ["list_subscriptions", {
          loading: "Listing triggers",
          success: "Listed triggers",
          error: "Failed to list triggers"
        }]]),
        noMatchingSubscription: "No matching trigger found"
      }, zwo = 60, lbh = /^[A-Z][A-Z0-9]+$/, nJi = /^[\w.-]+\/[\w.-]+$/, ubh = /^[\w-]+$/;
    }
  }),
  Kwo,
  dbh,
  xh_ = W({
    "cursor-brand-rich-link-presentation.js"() {
      "use strict";

      I(), mi(), Kwo = [{
        domain: "github.com",
        presentation: {
          icon: {
            name: "logo-github"
          }
        }
      }, {
        domain: "gitlab.com",
        presentation: {
          icon: {
            name: "logo-gitlab"
          }
        }
      }, {
        domain: "linear.app",
        presentation: {
          icon: {
            name: "logo-linear"
          }
        }
      }, {
        domain: "slack.com",
        presentation: {
          icon: {
            name: "logo-slack"
          }
        }
      }, {
        domain: "cursor.com",
        presentation: {
          icon: {
            name: "cursor-logo"
          }
        }
      }, {
        domain: "sentry.io",
        presentation: {
          icon: {
            name: "logo-sentry"
          }
        }
      }, {
        domain: "notion.so",
        presentation: {
          icon: {
            name: "logo-notion"
          }
        }
      }, {
        domain: "notion.site",
        presentation: {
          icon: {
            name: "logo-notion"
          }
        }
      }, {
        domain: "figma.com",
        presentation: {
          icon: {
            name: "logo-figma"
          }
        }
      }, {
        domain: "jira.com",
        presentation: {
          icon: {
            name: "logo-jira"
          }
        }
      }, {
        domain: "atlassian.net",
        presentation: {
          icon: {
            name: "logo-jira"
          }
        }
      }, {
        domain: "teams.microsoft.com",
        presentation: {
          icon: {
            name: "logo-microsoft-teams"
          }
        }
      }, {
        domain: "teams.live.com",
        presentation: {
          icon: {
            name: "logo-microsoft-teams"
          }
        }
      }], dbh = nxu({
        rules: Kwo
      });
    }
  });
function hbh({
  appearance: e,
  generatedIcon: t
}) {
  const n = vJe(e);
  return n || (vJe({
    icon: t,
    colorId: "default"
  }) ?? pbh);
}
function Ah_(e) {
  switch (e) {
    case "default":
      return "var(--cursor-icon-secondary)";
    case "brand":
      return "var(--cursor-brand)";
    case "green":
    case "cyan":
    case "blue":
    case "purple":
    case "magenta":
    case "orange":
    case "yellow":
    case "red":
      return `var(--cursor-icon-${e}-primary)`;
  }
}
var pbh,
  Rh_ = W({
    "agent-appearance.js"() {
      "use strict";

      I(), mi(), pbh = {
        icon: "cube",
        colorId: "default"
      };
    }
  });
function Mh_({
  status: e,
  hasUnreadMessages: t
}) {
  switch (e) {
    case "needs_attention":
      return "needs-attention";
    case "error":
      return "error";
    case "done":
      return t === !0 ? "done-unseen" : "done-seen";
    case "in_progress":
    case "draft":
      return;
  }
}
function Dh_({
  status: e,
  source: t,
  isArchived: n,
  isMigrating: i
}) {
  return i === !0 ? "progress" : n === !0 ? "archived" : t === "draft" || e === "draft" ? "draft" : e === "in_progress" ? "progress" : "dot";
}
var Ph_ = W({
  "agent-leading-status.js"() {
    "use strict";

    I();
  }
});
import { jsxs as mbh, jsx as iJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as Lh_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
function Nh_(e) {
  const t = Lh_(11),
    {
      label: n,
      rating: i,
      onRatingChange: r
    } = e;
  let s;
  t[0] !== n ? (s = mbh("span", {
    children: ["Routed to ", n]
  }), t[0] = n, t[1] = s) : s = t[1];
  const o = i ?? null;
  let a;
  t[2] !== r || t[3] !== i ? (a = u => {
    r(i === u ? void 0 : u);
  }, t[2] = r, t[3] = i, t[4] = a) : a = t[4];
  let c;
  t[5] !== o || t[6] !== a ? (c = iJi(N4t, {
    delay: xAn,
    children: iJi("div", {
      className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx",
      children: iJi(LI, {
        iconButtonSize: "sm",
        children: iJi(O3s, {
          feedback: {
            selectedSentiment: o,
            onSentiment: a
          },
          thumbsDownTooltipTitle: "Bad Routing",
          thumbsUpTooltipTitle: "Good Routing"
        })
      })
    })
  }), t[5] = o, t[6] = a, t[7] = c) : c = t[7];
  let l;
  return t[8] !== s || t[9] !== c ? (l = mbh("div", {
    "data-slot": "auto-routing-result-display",
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-ehausa cursor-ui-h8yej3 cursor-ui-1pbdsak cursor-ui-1fgieo2 cursor-ui-1e4uaio cursor-ui-raizn5 cursor-ui-1u83ck7",
    children: [s, c]
  }), t[8] = s, t[9] = c, t[10] = l) : l = t[10], l;
}
var Oh_ = W({
  "AgentHostAutoRoutingRow.js"() {
    "use strict";

    I(), mi();
  }
});
import { jsx as ZE, jsxs as jbe, Fragment as rJi } from "./react-runtime/react/esm-jsx-runtime-production.js";
import { c as z0t } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as sJi, useEffect as Fh_ } from "./react-runtime/react/esm-index-production.js";
function K0t(e, t) {
  const n = [e, t.className].filter(Boolean).join(" ");
  return n === "" ? t : {
    ...t,
    className: n
  };
}
function s5n(e) {
  const t = z0t(28),
    [n, i] = sJi(!1),
    r = e.showChevron ?? !0,
    s = e.open,
    o = e.loading || void 0;
  let a;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (a = K0t("ui-collapsible solid-collapsible", {
    className: "cursor-ui-78zum5 cursor-ui-dt5ytf"
  }), t[0] = a) : a = t[0];
  const c = e.open,
    l = e.onToggle;
  let u, h;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (u = () => i(!0), h = () => i(!1), t[1] = u, t[2] = h) : (u = t[1], h = t[2]);
  let p;
  t[3] === Symbol.for("react.memo_cache_sentinel") ? (p = K0t("ui-collapsible-header", {
    className: "cursor-ui-78zum5 cursor-ui-6s0dn4 cursor-ui-11twubx cursor-ui-exx8yu cursor-ui-1xpa7k cursor-ui-18d9i69 cursor-ui-1uhho1l cursor-ui-972fbf cursor-ui-gfja2r cursor-ui-1qhh985 cursor-ui-yj58a3 cursor-ui-jbqb8w cursor-ui-1heor9g cursor-ui-1ypdohk cursor-ui-jb2p0i cursor-ui-hwpfco cursor-ui-1vwwtox cursor-ui-dpxx8g"
  }), t[3] = p) : p = t[3];
  const g = e.loading === !0 ? "solid-collapsible-shimmer" : "";
  let f;
  t[4] !== e.loading || t[5] !== g ? (f = K0t(g, {
    0: {
      className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-19aaqeu cursor-ui-o1l8bm cursor-ui-2lah0s"
    },
    1: {
      className: "cursor-ui-78zum5 cursor-ui-euugli cursor-ui-6s0dn4 cursor-ui-19aaqeu cursor-ui-o1l8bm cursor-ui-2lah0s cursor-ui-1sy6ety cursor-ui-akli9p cursor-ui-1ta4xzc cursor-ui-1t23j8t cursor-ui-g7jpbn cursor-ui-1ef5yzf cursor-ui-1c74tu6 cursor-ui-1esw782 cursor-ui-a4qsjk"
    }
  }[!!e.loading << 0]), t[4] = e.loading, t[5] = g, t[6] = f) : f = t[6];
  let v;
  t[7] !== e.title || t[8] !== f ? (v = ZE("span", {
    ...f,
    children: e.title
  }), t[7] = e.title, t[8] = f, t[9] = v) : v = t[9];
  let b;
  t[10] !== n || t[11] !== e.open || t[12] !== r ? (b = r && ZE("span", {
    ...K0t("ui-collapsible-chevron", {
      0: {
        className: "cursor-ui-1kde42o cursor-ui-4b2ntj cursor-ui-g01cxk cursor-ui-p33vsb cursor-ui-4f0zl0 cursor-ui-1bt1wk1"
      },
      2: {
        className: "cursor-ui-1kde42o cursor-ui-p33vsb cursor-ui-1bt1wk1 cursor-ui-19aaqeu cursor-ui-1hc1fzr cursor-ui-17o9ct7"
      },
      1: {
        className: "cursor-ui-1kde42o cursor-ui-4b2ntj cursor-ui-g01cxk cursor-ui-p33vsb cursor-ui-4f0zl0 cursor-ui-1bt1wk1 cursor-ui-1iffjtl"
      },
      3: {
        className: "cursor-ui-1kde42o cursor-ui-p33vsb cursor-ui-1bt1wk1 cursor-ui-19aaqeu cursor-ui-1hc1fzr cursor-ui-17o9ct7 cursor-ui-1iffjtl"
      }
    }[!!(n || e.open) << 1 | !!e.open << 0]),
    children: ZE(ki, {
      "aria-hidden": !0,
      name: "chevron-right",
      size: "sm"
    })
  }), t[10] = n, t[11] = e.open, t[12] = r, t[13] = b) : b = t[13];
  let y;
  t[14] !== e.onToggle || t[15] !== e.open || t[16] !== v || t[17] !== b ? (y = jbe("button", {
    "aria-expanded": c,
    onClick: l,
    onMouseEnter: u,
    onMouseLeave: h,
    type: "button",
    ...p,
    children: [v, b]
  }), t[14] = e.onToggle, t[15] = e.open, t[16] = v, t[17] = b, t[18] = y) : y = t[18];
  let w;
  t[19] !== e.children || t[20] !== e.contentTypography || t[21] !== e.open ? (w = e.open && e.children !== void 0 && ZE("div", {
    ...K0t("ui-collapsible-content", {
      0: {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-1vdilah cursor-ui-1hc1fzr"
      },
      1: {
        className: "cursor-ui-78zum5 cursor-ui-dt5ytf cursor-ui-1y48gol cursor-ui-1vdilah cursor-ui-1hc1fzr cursor-ui-hwpfco cursor-ui-1vwwtox"
      }
    }[!!e.contentTypography << 0]),
    children: e.children
  }), t[19] = e.children, t[20] = e.contentTypography, t[21] = e.open, t[22] = w) : w = t[22];
  let E;
  return t[23] !== e.open || t[24] !== o || t[25] !== y || t[26] !== w ? (E = jbe("div", {
    "data-open": s,
    "data-expandable": "true",
    "data-loading": o,
    ...a,
    children: [y, w]
  }), t[23] = e.open, t[24] = o, t[25] = y, t[26] = w, t[27] = E) : E = t[27], E;
}
function Ywo(e) {
  const t = z0t(8),
    {
      message: n,
      tone: i
    } = e;
  let r;
  t[0] === Symbol.for("react.memo_cache_sentinel") ? (r = {
    0: {
      className: "cursor-ui-78zum5 cursor-ui-167g77z cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-18hk3q6 cursor-ui-aivnq7 cursor-ui-qvbcrl cursor-ui-8slwbi cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-1muuk8f cursor-ui-1lwr8j2 cursor-ui-6nivw1 cursor-ui-102cs4x cursor-ui-k5ndsm"
    },
    1: {
      className: "cursor-ui-78zum5 cursor-ui-167g77z cursor-ui-1y1aw1k cursor-ui-cicffo cursor-ui-wib8y2 cursor-ui-1lqa7cf cursor-ui-18hk3q6 cursor-ui-aivnq7 cursor-ui-qvbcrl cursor-ui-8slwbi cursor-ui-178xt8z cursor-ui-s1s249 cursor-ui-so031l cursor-ui-e0pwq cursor-ui-13fuv20 cursor-ui-32b0ac cursor-ui-1q0q8m5 cursor-ui-19ypqd9 cursor-ui-qnmwfc cursor-ui-cf6eh4 cursor-ui-10a0z64 cursor-ui-xw8qd cursor-ui-1hq4fii"
    }
  }, t[0] = r) : r = t[0];
  const s = r[(i === "error") << 0];
  let o;
  t[1] === Symbol.for("react.memo_cache_sentinel") ? (o = {
    0: {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-1vwwtox cursor-ui-18a2aav"
    },
    1: {
      className: "cursor-ui-euugli cursor-ui-1iyjqo2 cursor-ui-1vwwtox cursor-ui-jvea20"
    }
  }, t[1] = o) : o = t[1];
  const a = o[(i === "error") << 0];
  let c;
  t[2] !== n || t[3] !== a ? (c = ZE("span", {
    ...a,
    children: n
  }), t[2] = n, t[3] = a, t[4] = c) : c = t[4];
  let l;
  return t[5] !== s || t[6] !== c ? (l = ZE("div", {
    ...s,
    children: c
  }), t[5] = s, t[6] = c, t[7] = l) : l = t[7], l;
}