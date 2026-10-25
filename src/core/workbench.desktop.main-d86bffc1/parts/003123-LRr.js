function LRr(e, t) {
  return `${e}:${ZH(t)}`;
}
function NRr(e) {
  if (e.accounts === void 0 || e.accounts.length === 0) return [{
    accountKey: $je,
    userHasAccessToken: !1
  }];
  const t = new Set(),
    n = [];
  for (const i of e.accounts) {
    const r = ZH(i.accountKey);
    t.has(r) || (t.add(r), n.push({
      accountKey: r,
      userHasAccessToken: i.userHasAccessToken === !0
    }));
  }
  return n;
}
function aUm(e) {
  const t = [],
    n = new Map();
  for (const r of e) {
    if ((r.accounts?.length ?? 0) === 0) {
      t.push(r.id);
      continue;
    }
    for (const s of NRr(r)) {
      const o = n.get(s.accountKey) ?? [];
      o.push(r.id), n.set(s.accountKey, o);
    }
  }
  const i = [];
  t.length > 0 && i.push({
    accountKey: void 0,
    serverIds: t
  });
  for (const [r, s] of n) i.push({
    accountKey: r,
    serverIds: s
  });
  return i;
}
function cUm(e) {
  return e.accountKey === void 0 ? {
    serverIds: e.serverIds
  } : {
    serverIds: e.serverIds,
    accountKey: e.accountKey
  };
}
async function lUm(e) {
  const t = await Promise.allSettled(e.groups.map(async r => ({
      group: r,
      statusResponse: await e.probe(r)
    }))),
    n = [],
    i = [];
  for (let r = 0; r < t.length; r++) {
    const s = t[r];
    s.status === "fulfilled" ? n.push(s.value) : i.push({
      group: e.groups[r],
      error: s.reason
    });
  }
  return {
    ok: n,
    failed: i
  };
}
function f7k(e) {
  const t = e.error instanceof Error ? e.error.message : "Failed to check MCP server status.";
  return e.group.serverIds.map(n => ({
    serverId: n,
    accountKey: e.group.accountKey,
    phase: "error",
    error: t
  }));
}
function uUm(e) {
  return e.isAvailable ? "online" : e.requiresAuth ? "needsAuth" : u7k(e.error) ? "clientPlaced" : e.error ? "error" : "idle";
}
function ZNa(e, t) {
  return `${e}:${ZH(t)}`;
}
function v7k(e) {
  if (e.canAddAccount) return ZH(e.accountKey);
}
function ORr(e) {
  const t = h7k(e.accountKey),
    n = PRr(e.accountKey, {
      hostedListing: e.hostedListing
    }),
    i = e.accountKey === void 0 ? void 0 : ZH(e.accountKey),
    r = e.canAddAccount === !0,
    s = QNa({
      canAddAccount: r
    }),
    o = JNa({
      canAddAccount: r
    });
  if (e.isRechecking === !0) return {
    id: t,
    kind: "cloud",
    label: n,
    statusType: "initializing",
    statusLabel: "Checking\u2026",
    canAuthenticate: !1,
    canLogout: !1,
    canRemove: s,
    canRename: o,
    accountKey: i
  };
  const {
    phase: a
  } = e;
  return {
    id: t,
    kind: "cloud",
    label: n,
    ...{
      online: {
        statusType: "connected",
        statusLabel: "Connected"
      },
      needsAuth: {
        statusType: "needsAuth",
        statusLabel: "Needs Authentication"
      },
      error: {
        statusType: "error",
        statusLabel: "Error"
      },
      idle: {
        statusType: "disconnected",
        statusLabel: "Disconnected"
      },
      clientPlaced: {
        statusType: "disconnected",
        statusLabel: "Runs on this machine"
      }
    }[a],
    canAuthenticate: a === "needsAuth" && e.hasAuthUrl,
    canLogout: e.hasValidToken && (a === "online" || a === "error"),
    errorDetail: a === "error" ? e.error : void 0,
    canRetry: a === "error",
    canRemove: s,
    canRename: o,
    accountKey: i
  };
}
function QNa(e) {
  return e.canAddAccount;
}
function JNa(e) {
  return e.canAddAccount;
}
function _7k(e) {
  return e.filter(t => !t.isTeamServer && t.pluginId === void 0).map(t => ({
    id: t.id,
    name: t.name,
    url: t.url,
    enabled: t.enabled
  }));
}
function dUm(e) {
  const t = new Map(),
    n = (s, o) => {
      for (const {
        group: a,
        error: c
      } of s) for (const l of f7k({
        group: a,
        error: c
      })) t.set(ZNa(l.serverId, l.accountKey), {
        phase: l.phase,
        error: l.error
      });
      for (const {
        group: a,
        statuses: c
      } of o) for (const l of c) t.set(ZNa(l.id, a.accountKey), {
        phase: uUm(l),
        authUrl: l.authUrl,
        hasValidToken: l.hasValidToken,
        error: l.error
      });
    },
    i = s => s.accountKey === void 0;
  n(e.failed.filter(({
    group: s
  }) => i(s)), e.ok.filter(({
    group: s
  }) => i(s))), n(e.failed.filter(({
    group: s
  }) => !i(s)), e.ok.filter(({
    group: s
  }) => !i(s)));
  const r = new Map();
  for (const s of e.servers) {
    const o = (s.accounts?.length ?? 0) > 0,
      a = NRr(s).map(c => {
        const l = t.get(ZNa(s.id, c.accountKey));
        return {
          serverId: s.id,
          name: s.name,
          url: s.url,
          accountKey: c.accountKey,
          canAddAccount: o,
          phase: l?.phase ?? "idle",
          authUrl: l?.authUrl,
          hasValidToken: l?.hasValidToken ?? (c.userHasAccessToken || c.accountKey === $je && !!s.userHasAccessToken),
          error: l?.error
        };
      });
    hUm(r, s.name, a);
  }
  return r;
}
function hUm(e, t, n) {
  const i = t.trim().toLowerCase();
  e.set(i, [...(e.get(i) ?? []), ...n]);
}
function b7k(e) {
  const t = e.at(-1);
  return t === void 0 || e.every(n => n.serverId === t.serverId) ? e : e.filter(n => n.serverId === t.serverId);
}
function y7k(e, t) {
  const n = new Map(e);
  for (const [i, r] of dUm({
    servers: [t.server],
    ok: t.ok,
    failed: t.failed
  })) n.set(i, [...(e.get(i) ?? []).filter(s => s.serverId !== t.server.id), ...r]);
  return n;
}
function S7k(e) {
  const t = new Map();
  for (const n of e) {
    const i = (n.accounts?.length ?? 0) > 0,
      r = NRr(n).map(s => ({
        serverId: n.id,
        name: n.name,
        url: n.url,
        accountKey: s.accountKey,
        canAddAccount: i,
        phase: "idle",
        hasValidToken: !1
      }));
    hUm(t, n.name, r);
  }
  return t;
}
function k7k(e) {
  const t = new Set();
  for (const n of e.values()) for (const i of n) t.add(LRr(i.serverId, i.accountKey));
  return t;
}
function pUm(e, t) {
  const n = new Set(e);
  for (const i of k7k(t)) n.add(i);
  return n;
}
async function mUm(e) {
  const t = await e.cursorAuthenticationService.dashboardClient(),
    n = ZH(e.accountKey);
  await t.deleteMcpOAuthToken({
    serverUrl: e.serverUrl,
    source: e.isGlass ? "glass" : "ide",
    ...(n !== $je ? {
      accountKey: n
    } : {})
  });
}
async function w7k(e) {
  const t = ZH(e.accountKey);
  await (await e.cursorAuthenticationService.dashboardClient()).deleteMcpOAuthAccount({
    serverId: e.serverId,
    accountKey: t
  });
}
async function C7k(e) {
  const t = ZH(e.accountKey),
    n = ZH(e.newAccountKey);
  if (n === $je || n === t) return;
  await (await e.cursorAuthenticationService.dashboardClient()).renameMcpOAuthAccount({
    serverId: e.serverId,
    accountKey: t,
    newAccountKey: n
  });
}
KG(), I(), $u(), z9n(), KG(), eRo();
var e2a = "hosted:",
  T7k = "Cursor's servers";
function E7k(e) {
  return `${e2a}${e}`;
}
function zJn(e) {
  return e.startsWith(e2a);
}
function I7k(e) {
  if (!zJn(e)) return;
  const t = e.slice(e2a.length);
  return t.length > 0 ? t : void 0;
}
function t2a(e) {
  return `${T7k} \u2014 ${e.accountLabel}`;
}
function FRr(e) {
  return e.status === "needsAuth" || e.status === "error";
}
function x7k(e, t) {
  if (t.server.placement === "client") return [];
  const n = [t.server, ...t.sourceServers, ...t.environments.map(a => a.server)],
    i = new Set(),
    r = new Set();
  for (const a of n) if (i.add(a.identifier), a.type === "streamableHttp") {
    const c = y4(a.url);
    c !== void 0 && r.add(c);
  }
  const s = a => i.has(a.serverIdentifier) || i.has(a.rowServerIdentifier),
    o = new Map();
  for (const a of e.rows) {
    const c = s(a);
    if (!c && (a.normalizedUrl === void 0 || !r.has(a.normalizedUrl))) continue;
    const l = A7k(a),
      u = o.get(l);
    (u === void 0 || c && !s(u)) && o.set(l, a);
  }
  return [...o.values()];
}
function A7k(e) {
  return e.normalizedUrl === void 0 ? `identifier
${e.serverIdentifier}` : `grant
${e.normalizedUrl}
${ZH(e.accountLabel)}`;
}
function BRr(e) {
  switch (e.status) {
    case "connected":
      return "Connected";
    case "loading":
      return "Connecting\u2026";
    case "error":
      return "Error";
    case "needsAuth":
      return e.servedBy === NG.GROK ? Hzt : "Needs Authentication";
  }
}
var R7k = "Connected (managed credential)",
  M7k = "Connected (no sign-in needed)";
function D7k(e, t) {
  return e.status === "connected" && t !== void 0 && !t.hasValidToken;
}
function gUm(e) {
  const {
      row: t
    } = e,
    n = E7k(t.serverIdentifier),
    i = t2a(t),
    r = {
      canAddAccount: e.account?.canAddAccount === !0
    },
    s = QNa(r),
    o = JNa(r);
  if (e.isRefreshing === !0) return {
    id: n,
    kind: "cloud",
    label: i,
    statusType: "initializing",
    statusLabel: "Checking\u2026",
    canAuthenticate: !1,
    canLogout: !1,
    canRemove: s,
    canRename: o,
    accountKey: t.accountLabel
  };
  const a = t.status === "loading" ? "initializing" : t.status,
    c = t.status === "needsAuth" && Tit(t),
    l = D7k(t, e.grant);
  return {
    id: n,
    kind: "cloud",
    label: i,
    statusType: a,
    statusLabel: l ? e.rowKind === "plugin" ? R7k : M7k : BRr(t),
    canAuthenticate: c,
    canLogout: Tit(t) && !l && (t.status === "connected" || t.status === "error"),
    canRetry: t.status === "error",
    canRemove: s,
    canRename: o,
    accountKey: t.accountLabel
  };
}
function n2a(e, t) {
  if (t.normalizedUrl === void 0) return;
  const n = ZH(t.accountLabel);
  return e.find(i => y4(i.url) === t.normalizedUrl && ZH(i.accountKey) === n);
}
function P7k(e) {
  const t = (r, s) => `${y4(r) ?? r}
${ZH(s)}`,
    n = new Set(e.hostedRows.map(r => t(r.url, r.accountLabel))),
    i = new Set(e.cloudSlots.filter(r => r.phase === "online" && !r.hasValidToken).map(r => t(r.url, r.accountKey)));
  return {
    hostedRows: e.hostedRows.filter(r => r.status === "error" || r.status === "connected" && !i.has(t(r.url, r.accountLabel))),
    cloudSlots: e.cloudSlots.filter(r => r.hasValidToken && !n.has(t(r.url, r.accountKey)))
  };
}
function URr(e, t) {
  const n = y4(t);
  if (n === void 0) return;
  const i = e.listedRows.filter(r => r.normalizedUrl === n);
  return i.find(r => r.rowKind === "custom") ?? i.find(r => r.rowKind === "unspecified");
}
function L7k(e, t) {
  const n = URr(e, t);
  return n === void 0 ? [] : e.rows.filter(i => i.rowServerIdentifier === n.rowServerIdentifier);
}
function i2a(e, t) {
  const n = [t.server, ...t.sourceServers, ...t.environments.map(i => i.server)];
  for (const i of n) {
    if (i.type !== "streamableHttp") continue;
    const r = uDh(e, {
      identifier: i.identifier,
      url: i.url
    });
    if (r !== void 0) return {
      listed: r,
      member: i
    };
  }
}
var N7k = "team_admin_required",
  O7k = "requires_auth_no_backend_grant",
  F7k = "awaiting_confirmation",
  B7k = "grant_not_refreshable",
  U7k = "refresh_unavailable_on_mcp_tool",
  fUm = "registration_unavailable";
function $7k(e) {
  return e === F7k || e === B7k || e === U7k || e === fUm;
}
function H7k(e) {
  return e.listed.probeReason === O7k || e.machineStatus === "needsAuth" || e.dashboardSlotNeedsAuth === !0 ? "sign_in" : e.machineStatus === "connected" || e.machineStatus === "degraded" ? "take_over" : "unknown";
}
function vUm(e) {
  const {
      listed: t,
      member: n
    } = e,
    r = n.placement !== void 0 ? {
      label: "mcp.json",
      canOpen: !0
    } : t.source === "explicit" ? {
      label: "the server's configuration",
      canOpen: !1
    } : void 0,
    s = r !== void 0 || t.source === "team_default" || t.servedBy === NG.GROK,
    o = t.status === "connected",
    a = t.probe === "unreachable" || t.probe === "inconclusive",
    c = !s && t.placement === "undecided" && a,
    l = t.placement === "undecided" && t.probe === "server_capable" && t.probeReason === N7k,
    u = !s && (t.placement === "client" && o || l && t.viewerCanDecide),
    h = t.placement === "undecided" && t.probe === "server_capable" && $7k(t.probeReason),
    p = !s && t.placement === "client",
    g = !s && t.placement === "server",
    f = (p || g) && t.viewerCanDecide,
    v = p && t.rowKind === "team" && !t.viewerCanDecide,
    b = !s && t.url.trim().length > 0 && (t.placement === "undecided" && t.probe === "server_capable" && !l && !h || t.placement === "client" && !o && t.rowKind !== "team" && t.probeReason !== fUm),
    y = n.placement === "client" && t.placement === "server",
    w = !(b && t.placement === "client" && H7k({
      listed: t,
      machineStatus: e.machineStatus,
      dashboardSlotNeedsAuth: e.dashboardSlotNeedsAuth
    }) === "take_over");
  return {
    value: n.placement ?? t.placement,
    source: t.source,
    probe: t.probe,
    ...(t.probeReason.length > 0 ? {
      probeReason: t.probeReason
    } : {}),
    canMoveToClient: c,
    canMoveToServer: u,
    canSignInOnServer: b,
    ...(b && !w ? {
      serverNeedsSignIn: !1
    } : {}),
    ...(f ? {
      canResetPlacement: !0
    } : {}),
    ...(v ? {
      resetNeedsTeamAdmin: !0
    } : {}),
    ...(t.placement === "server" && e.grant?.hasValidToken === !1 ? {
      serverHoldsGrant: !1
    } : {}),
    ...(r !== void 0 ? {
      declaredIn: r
    } : {}),
    ...(y ? {
      alsoHeldOnServer: !0
    } : {}),
    overriddenByTeam: t.overriddenDeclared,
    ...(e.isUpdating === !0 ? {
      isUpdating: !0
    } : {}),
    ...(e.errorDetail !== void 0 ? {
      errorDetail: e.errorDetail
    } : {})
  };
}
function W7k(e) {
  return e.localOverride !== "unspecified" && e.servedBy !== NG.GROK;
}
function G7k(e) {
  const {
      listed: t,
      member: n
    } = e,
    i = e.accountRow === !0,
    r = {
      teamRow: t.rowKind === "team",
      viewerCanDecide: t.viewerCanDecide,
      ...(e.isUpdating === !0 ? {
        isUpdating: !0
      } : {}),
      ...(e.errorDetail !== void 0 ? {
        errorDetail: e.errorDetail
      } : {})
    };
  if (n.placement === "client") return {
    ...r,
    state: "declared",
    declared: {
      value: "client",
      label: "mcp.json",
      canOpen: !0
    }
  };
  if (t.source === "team_default") return {
    ...r,
    state: "team_default"
  };
  if (t.source === "explicit") return {
    ...r,
    state: "declared",
    declared: {
      value: t.placement === "server" ? "server" : "client",
      label: "the server's configuration",
      canOpen: !1
    }
  };
  if (n.placement === "server" && t.placement === "server") return {
    ...r,
    state: "declared",
    declared: {
      value: "server",
      label: "mcp.json",
      canOpen: !0
    }
  };
  if (t.localOverride === "owner" || t.localOverride === "team_admin") return {
    ...r,
    state: "override",
    overrideBy: t.localOverride
  };
  switch (t.placement) {
    case "server":
      return {
        ...r,
        state: "server"
      };
    case "client":
      return {
        ...r,
        state: i ? "unreachable_offer" : "unreachable"
      };
    case "undecided":
      return i ? {
        ...r,
        state: t.probe === "unreachable" || t.probe === "inconclusive" ? "unreachable_offer" : "server"
      } : {
        ...r,
        state: "pending"
      };
  }
}
function j7k(e) {
  return {
    serverIdentifier: e.serverIdentifier,
    rowServerIdentifier: e.rowServerIdentifier,
    accountLabel: ODh,
    url: e.url,
    normalizedUrl: e.normalizedUrl,
    servedBy: e.servedBy,
    status: e.status,
    tools: [],
    ...(e.probeReason.length > 0 ? {
      probeReason: e.probeReason
    } : {})
  };
}
var $Rr = "Reset placement",
  r2a = "hosted-mcp-placement-confirm",
  V7k = "hosted-mcp-placement-cancel";
function _Um(e) {
  const t = e.serverName.trim().length > 0 ? e.serverName.trim() : "this server",
    n = e.listed.rowKind === "team",
    i = `Desktop: this computer has no copy of ${t} in mcp.json, so it doesn't run from here.`,
    r = `This changes where ${t} runs for everyone on your team, not just for you.`,
    s = `To undo, open ${t}'s settings here and choose ${$Rr}.`;
  switch (e.target) {
    case "client":
      return n ? {
        title: `Run ${t} on each member's machine?`,
        intro: r,
        effects: [`Desktop: Cursor runs ${t} from each member's computer. Anyone not signed in to it there is asked to sign in.`, `Grok Bot, web and iOS: Cursor's servers can't reach ${t} now, and after this nobody on your team can sign in to it there, even once they can.`, `Your own sign-in to ${t} on Cursor's servers is removed.`],
        undo: s,
        confirmLabel: "Run on members' machines",
        destructive: !0
      } : {
        title: `Run ${t} on this machine?`,
        intro: `Cursor's servers can't reach ${t}, so Cursor on desktop runs it from your computer.`,
        effects: [`Grok Bot, web and iOS: you can't sign in to ${t} there while it runs from your computer, even once Cursor's servers can reach it.`, `Your sign-in to ${t} on Cursor's servers is removed.`],
        undo: s,
        confirmLabel: "Run on this machine",
        destructive: !0
      };
    case "server":
      return n ? {
        title: `Run ${t} on Cursor's servers for your team?`,
        intro: r,
        effects: [`Desktop: members not signed in to ${t} on Cursor's servers are asked to sign in there the next time they use it.`, `Grok Bot, web and iOS already run ${t} on Cursor's servers and aren't affected.`],
        undo: s,
        confirmLabel: "Run on Cursor's servers"
      } : void 0;
    case "undecided":
      return e.listed.placement === "server" ? {
        title: `Reset where ${t} runs?`,
        intro: n ? `Cursor decides again where ${t} runs for everyone on your team.` : `Cursor decides again where ${t} runs.`,
        effects: [n ? `Desktop: ${t} runs from each member's computer again. Anyone not signed in to it there is asked to sign in.` : e.hasLocalEntry === !1 ? i : `Desktop: ${t} runs from your computer again. If you aren't signed in to it there, you're asked to sign in.`, `Grok Bot, web and iOS keep running ${t} on Cursor's servers.`, "Cursor won't move it back to its servers for 24 hours."],
        confirmLabel: $Rr
      } : n ? {
        title: `Reset where ${t} runs?`,
        intro: `Cursor decides again where ${t} runs for everyone on your team.`,
        effects: [`Grok Bot, web and iOS: signing in to ${t} works again right away.`, `Desktop: ${t} keeps running from each member's computer for now.`, `If you used ${t} on Cursor's servers before, sign in there again.`],
        confirmLabel: $Rr
      } : {
        title: `Reset where ${t} runs?`,
        intro: `Cursor decides again where ${t} runs.`,
        effects: [`Grok Bot, web and iOS: signing in to ${t} works again right away.`, e.hasLocalEntry === !1 ? i : `Desktop: ${t} keeps running from your computer for now.`],
        confirmLabel: $Rr
      };
  }
}
function bUm(e) {
  return {
    title: e.title,
    message: [{
      message: e.intro
    }, ...e.effects.map(t => ({
      message: t
    })), ...(e.undo === void 0 ? [] : [{
      type: "callout",
      message: e.undo
    }])],
    primaryButton: {
      id: r2a,
      label: e.confirmLabel,
      ...(e.destructive === !0 ? {
        type: "danger"
      } : {})
    },
    cancelButton: {
      id: V7k,
      label: "Cancel"
    }
  };
}
function q7k(e, t) {
  if (e === void 0) return {
    id: "local",
    kind: "local",
    label: "Local"
  };
  const n = t !== void 0 && t.trim().length > 0 ? t : e;
  return {
    id: `remote:${e}`,
    kind: "remote",
    label: n
  };
}
function HRr(e, t) {
  const n = zte(e);
  return n === "dashboard" ? "team" : n === "project" ? "project" : n === "plugin" ? "plugin" : n === "user" && t.isRemoteWorkspaceEntry ? "project" : "user";
}
function z7k(e) {
  return e === "user" || e === "team" || e === "plugin";
}
function K7k(e) {
  switch (e) {
    case "plugin":
      return "user";
    case "dashboard":
      return "team";
    case "user":
      return "user";
    case "team":
      return "team";
    case "project":
      return "project";
  }
}
function Y7k(e, t, n) {
  const i = s => ({
    servers: [s],
    sourceServers: [s],
    selectedIdentifiers: new Set([s.identifier]),
    group: void 0
  });
  if (e.dedupeGroups.length === 0) return e.effectiveServers.filter(t).map(i);
  const r = [];
  for (const s of e.dedupeGroups) {
    if (!(s.isGrouped && s.servers.filter(n).length > 1)) {
      for (const l of s.selectedServers) t(l) && r.push(i(l));
      continue;
    }
    const a = s.servers.filter(t);
    if (a.length === 0) continue;
    const c = s.selectedServerIdentifiers.length > 0 ? new Set(s.selectedServerIdentifiers) : new Set([a[0].identifier]);
    r.push({
      servers: a,
      sourceServers: s.servers.filter(n),
      selectedIdentifiers: c,
      group: s
    });
  }
  return r;
}
function X7k(e) {
  return e.servers.find(t => e.selectedIdentifiers.has(t.identifier)) ?? e.servers[0];
}
function yUm(e) {
  return e.accountLabel === void 0 ? e.environment.label : e.environment.kind === "local" ? e.accountLabel : `${e.environment.label} \u2014 ${e.accountLabel}`;
}
function SUm(e, t, n, i) {
  const r = t.filter(a => n.has(a.identifier));
  if (r.length <= 1) return [{
    entryId: e.entryId,
    environment: e.environment,
    environmentRowId: e.environment.id,
    server: r[0] ?? i
  }];
  const s = Yw_(r.map(a => a.name)),
    o = new Map();
  for (const a of s) o.set(a, (o.get(a) ?? 0) + 1);
  return r.map((a, c) => {
    const l = s[c],
      u = (o.get(l) ?? 0) > 1 ? `${sUm[zte(a)].label} \u2014 ${l}` : l;
    return {
      entryId: e.entryId,
      environment: e.environment,
      environmentRowId: `${e.environment.id}/${a.identifier}`,
      accountLabel: u,
      server: a
    };
  });
}
function Z7k(e, t) {
  return SUm(e, t.servers, t.selectedIdentifiers, X7k(t));
}
function kUm(e, t) {
  return t.projectPath === void 0 ? e.workspaceId : e.projectOwnerWorkspaceIdByProjectPath?.get(t.projectPath) ?? e.workspaceId;
}
function wUm(e, t, n, i) {
  for (const r of i) {
    const s = HRr(r, t),
      o = e.membersByScope.get(s);
    o === void 0 ? e.membersByScope.set(s, {
      owningEntry: t,
      unit: n,
      members: [r]
    }) : o.members.push(r);
  }
}
function Q7k(e) {
  const {
      isManageableServer: t,
      isVisibleServer: n
    } = e,
    i = [...e.entries].sort((c, l) => Number(l.isPrimary) - Number(c.isPrimary)),
    r = [],
    s = new Map(),
    o = [];
  for (const c of i) for (const l of Y7k(c, t, n)) {
    const u = l.servers.filter(p => z7k(HRr(p, c))),
      h = l.servers.filter(p => HRr(p, c) === "project");
    if (u.length > 0) {
      const p = u.map(f => s.get(f.identifier)).find(f => f !== void 0);
      let g;
      p === void 0 ? (g = {
        owningEntry: c,
        membersByScope: new Map(),
        environments: [],
        environmentIds: new Set()
      }, wUm(g, c, l, u), r.push(g)) : (g = p, wUm(g, c, l, u));
      for (const f of u) s.set(f.identifier, g);
      g.environmentIds.has(c.environment.id) || (g.environmentIds.add(c.environment.id), g.environments.push(...Z7k(c, l)));
    }
    if (h.length > 0) {
      const p = new Map();
      for (const g of h) {
        const f = kUm(c, g),
          v = p.get(f);
        v === void 0 ? p.set(f, [g]) : v.push(g);
      }
      for (const [g, f] of p) {
        const v = f.find(w => l.selectedIdentifiers.has(w.identifier)) ?? f[0],
          b = l.sourceServers.filter(w => HRr(w, c) !== "project" ? !0 : kUm(c, w) === g),
          y = f.length > 1 ? OIh(f.map(w => w.name)) : void 0;
        o.push({
          rowId: `project:${g}:${v.identifier}`,
          scope: "project",
          ownerWorkspaceId: g,
          entryId: c.entryId,
          server: v,
          ...(y !== void 0 ? {
            displayName: y
          } : {}),
          isActiveSource: f.some(w => l.selectedIdentifiers.has(w.identifier)),
          sourceServers: b,
          selectedSourceIdentifiers: l.selectedIdentifiers,
          group: l.group,
          environments: SUm(c, f, l.selectedIdentifiers, v)
        });
      }
    }
  }
  const a = [];
  for (const c of r) {
    const l = new Map();
    for (const [u, h] of c.membersByScope) {
      const p = K7k(u),
        g = l.get(p);
      g === void 0 ? l.set(p, [[u, h]]) : g.push([u, h]);
    }
    for (const u of l.values()) {
      const h = u.find(([, E]) => E.members.some(x => E.unit.selectedIdentifiers.has(x.identifier))) ?? u[0];
      if (h === void 0) continue;
      const [p, g] = h,
        {
          owningEntry: f,
          unit: v,
          members: b
        } = g,
        y = b.find(E => v.selectedIdentifiers.has(E.identifier)) ?? b[0],
        w = v.sourceServers.length > 1 ? OIh(v.sourceServers.map(E => E.name)) : void 0;
      a.push({
        rowId: `${p}:${y.identifier}`,
        scope: p,
        ownerWorkspaceId: void 0,
        entryId: f.entryId,
        server: y,
        ...(w !== void 0 ? {
          displayName: w
        } : {}),
        isActiveSource: b.some(E => v.selectedIdentifiers.has(E.identifier)),
        sourceServers: v.sourceServers,
        selectedSourceIdentifiers: v.selectedIdentifiers,
        group: v.group,
        environments: c.environments
      });
    }
  }
  return a.push(...o), a;
}
function s2a(e) {
  if (e.length <= 1) return;
  const t = e.filter(i => i.needsAttention);
  return t.length === 0 ? void 0 : `${t.every(i => i.needsAuth) ? "Needs Authentication" : "Needs attention"} in ${t.map(i => i.label).join(", ")}`;
}
function J7k(e) {
  switch (e.type) {
    case "connected":
      return "Connected";
    case "initializing":
      return "Connecting\u2026";
    case "needsAuth":
      return "Needs Authentication";
    case "degraded":
      return "Degraded";
    case "error":
      return "Error";
    case "disconnected":
      return "Disconnected";
  }
}
function e$k(e) {
  const {
    presence: t,
    status: n
  } = e;
  return {
    id: t.environmentRowId,
    kind: t.environment.kind,
    label: yUm(t),
    statusType: n.type,
    statusLabel: J7k(n),
    canAuthenticate: e.needsAttention,
    canLogout: t.server.type === "streamableHttp" && (n.type === "connected" || n.type === "error"),
    connectProgressLabel: e.connectProgressLabel,
    canReopenAuth: e.authUrlOpened === !0 && e.isExchangingToken !== !0,
    errorDetail: n.type === "error" ? n.error : void 0
  };
}
function t$k(e) {
  const {
      row: t,
      owningMcpService: n
    } = e,
    i = e.hosted !== void 0 && e.hosted.length > 0 && t.isActiveSource ? e.hosted : void 0;
  if (i !== void 0) return n$k({
    ...e,
    hosted: i
  });
  const r = e.hostedListing === !0,
    {
      envInfos: s,
      cloud: o
    } = e,
    a = t.isActiveSource,
    c = a && n.isServerEnabled(t.server),
    l = s.some(B => B.status.type === "connected"),
    u = B => XNa(B) && !(B === "needsAuth" && l),
    h = o !== void 0 && o.some(B => u(B.state.phase)),
    p = a && (s.some(B => B.needsAttention) || h),
    g = a ? s2a([...s.map(B => ({
      label: yUm(B.presence),
      needsAttention: B.needsAttention,
      needsAuth: B.status.type === "needsAuth"
    })), ...(o ?? []).map(B => ({
      label: PRr(B.state.accountKey, {
        hostedListing: r
      }),
      needsAttention: u(B.state.phase),
      needsAuth: B.state.phase === "needsAuth"
    }))]) : void 0,
    f = a ? s.find(B => B.connectProgressLabel !== void 0)?.connectProgressLabel : void 0,
    {
      tools: v,
      reads: b,
      writes: y
    } = o2a(n, t.server, a ? n.toolsCache()[t.server.identifier] ?? [] : []),
    w = {
      reads: b,
      writes: y
    },
    E = a ? n.getUserToolGroupPolicy(t.server) : {
      reads: "all",
      writes: "all"
    },
    x = v.filter(B => B.enabled).length,
    A = a ? (n.resourcesCache()[t.server.identifier] ?? []).length : 0,
    M = s.find(B => B.needsAttention),
    D = p && M !== void 0 ? EDh({
      status: M.status.type,
      isEnabled: c,
      isBlocked: M.isBlocked,
      blockedMessage: M.blockedMessage,
      error: M.status.type === "error" ? M.status.error : void 0,
      isConnecting: M.isConnecting,
      authUrlOpened: M.authUrlOpened,
      isExchangingToken: M.isExchangingToken,
      enabledToolCount: x,
      resourceCount: A
    }) : void 0,
    L = !p || !c || f !== void 0 ? void 0 : M !== void 0 ? M.status.type === "error" ? "showOutput" : M.status.type === "needsAuth" ? "authenticate" : void 0 : o?.some(B => B.state.phase === "needsAuth") ? "authenticate" : void 0,
    O = s.find(B => B.presence.entryId === t.entryId)?.status ?? {
      type: "disconnected"
    },
    F = s.map(B => e$k({
      presence: B.presence,
      status: B.status,
      needsAttention: B.needsAttention,
      connectProgressLabel: B.connectProgressLabel,
      authUrlOpened: B.authUrlOpened,
      isExchangingToken: B.isExchangingToken
    }));
  for (const B of o ?? []) F.push(ORr({
    phase: B.state.phase,
    hasValidToken: B.state.hasValidToken,
    hasAuthUrl: B.state.authUrl !== void 0,
    error: B.state.error,
    isRechecking: B.isRechecking,
    accountKey: B.state.accountKey,
    canAddAccount: B.state.canAddAccount,
    hostedListing: r
  }));
  e.cloudCatalogPending === !0 && a && t.server.type === "streamableHttp" && (o === void 0 || o.length === 0) && F.push(ORr({
    phase: "idle",
    hasValidToken: !1,
    hasAuthUrl: !1,
    isRechecking: !0
  }));
  const H = CUm({
    row: t,
    mcpService: n,
    status: O,
    environments: F,
    isEnabled: c,
    iconDataUri: e.iconUrl,
    projectSourceLabel: e.ownerWorkspaceLabel,
    projectSourceFilePath: e.ownerWorkspaceMcpConfigPath
  });
  return {
    id: t.rowId,
    name: t.displayName ?? t.server.name,
    iconUrl: e.iconUrl,
    needsAttention: p,
    statusSummary: g,
    statusLabel: D,
    attentionAction: L,
    toolCount: x,
    resourceCount: A,
    tools: v,
    toolGroups: w,
    toolGroupPolicy: E,
    enabled: c,
    scope: t.scope,
    pluginId: t.server.pluginId,
    pluginName: t.server.pluginName,
    ownerWorkspaceId: t.ownerWorkspaceId,
    ownerWorkspaceLabel: e.ownerWorkspaceLabel,
    connectProgressLabel: f,
    canLogout: a && t.server.type === "streamableHttp",
    canReload: a && e.reloadablePresences.some(Boolean),
    configureModel: H,
    canAddCloudAccount: (o ?? []).some(B => B.state.canAddAccount)
  };
}
function o2a(e, t, n) {
  const i = [],
    r = [],
    s = [];
  for (const o of n) {
    const a = e.isToolDisabled(t, o.name, o.annotations),
      c = {
        name: o.name,
        enabled: !a,
        configLocked: a === "disabledByConfig" || a === "disabledByAdmin",
        lockReason: a === "disabledByAdmin" ? "admin" : a === "disabledByConfig" ? "config" : void 0,
        annotations: o.annotations
      };
    i.push(c), e8h(o.annotations) ? r.push(c) : s.push(c);
  }
  return {
    tools: i,
    reads: r,
    writes: s
  };
}
function n$k(e) {
  const {
      row: t,
      owningMcpService: n,
      hosted: i
    } = e,
    r = q9n(n),
    s = r.isServerEnabled(t.server),
    o = i.map(D => D.row),
    a = o.filter(FRr),
    c = a.length > 0,
    l = s2a(o.map(D => ({
      label: t2a(D),
      needsAttention: FRr(D),
      needsAuth: D.status === "needsAuth"
    }))),
    u = a[0],
    h = c && u !== void 0 ? BRr(u) : void 0,
    p = c && s && u !== void 0 && u.status === "needsAuth" && Tit(u) ? "authenticate" : void 0,
    g = o.find(D => D.accountLabel === "default") ?? o[0],
    {
      tools: f,
      reads: v,
      writes: b
    } = o2a(n, t.server, g.tools),
    y = {
      reads: v,
      writes: b
    },
    w = n.getUserToolGroupPolicy(t.server),
    E = f.filter(D => D.enabled).length,
    x = i.map(D => gUm({
      row: D.row,
      isRefreshing: D.isRefreshing,
      grant: D.grant,
      rowKind: D.rowKind,
      account: D.account
    })),
    A = g.status === "loading" ? {
      type: "initializing"
    } : g.status === "error" ? {
      type: "error",
      error: BRr(g)
    } : g.status === "needsAuth" ? {
      type: "needsAuth",
      authorizationUrl: ""
    } : {
      type: "connected"
    },
    M = CUm({
      row: t,
      mcpService: r,
      status: A,
      environments: x,
      isEnabled: s,
      iconDataUri: e.iconUrl,
      projectSourceLabel: e.ownerWorkspaceLabel,
      projectSourceFilePath: e.ownerWorkspaceMcpConfigPath
    });
  return {
    id: t.rowId,
    name: t.displayName ?? t.server.name,
    iconUrl: e.iconUrl,
    needsAttention: c,
    statusSummary: l,
    statusLabel: h,
    attentionAction: p,
    toolCount: E,
    resourceCount: 0,
    tools: f,
    toolGroups: y,
    toolGroupPolicy: w,
    enabled: s,
    scope: t.scope,
    pluginId: t.server.pluginId,
    pluginName: t.server.pluginName,
    ownerWorkspaceId: t.ownerWorkspaceId,
    ownerWorkspaceLabel: e.ownerWorkspaceLabel,
    connectProgressLabel: void 0,
    canLogout: x.some(D => D.canLogout),
    canReload: !1,
    configureModel: M,
    canAddCloudAccount: (e.cloud ?? []).some(D => D.state.canAddAccount)
  };
}
function CUm(e) {
  const {
      row: t
    } = e,
    n = r7k(t.sourceServers).map(r => {
      const s = r.find(a => t.selectedSourceIdentifiers.has(a.identifier)) ?? r[0],
        o = s7k(s, {
          isSelected: r.some(a => t.selectedSourceIdentifiers.has(a.identifier)),
          mcpService: e.mcpService,
          projectSourceLabel: e.projectSourceLabel,
          projectSourceFilePath: e.projectSourceFilePath
        });
      return r.length === 1 ? o : {
        ...o,
        isEnabled: r.some(a => t.selectedSourceIdentifiers.has(a.identifier) && e.mcpService.isServerEnabled(a) && !e.mcpService.isServerBlocked(a)),
        canToggleEnabled: r.some(a => !e.mcpService.isServerBlocked(a))
      };
    });
  return {
    ...a7k({
      representativeServer: t.server,
      displayName: t.displayName,
      sources: n,
      status: e.status,
      isEnabled: e.isEnabled,
      iconDataUri: e.iconDataUri
    }),
    identifier: t.rowId,
    environments: TUm(e.environments)
  };
}
function TUm(e) {
  return e.length > 0 && e.every(n => n.kind === "cloud" && n.accountKey !== void 0) ? e.map(n => ({
    ...n,
    label: n.accountKey ?? n.label
  })) : [...e];
}
function i$k(e, t) {
  const n = new Set(),
    i = new Set();
  for (const r of t) {
    zte(r.server) === "user" && n.add(r.server.name.trim().toLowerCase());
    for (const s of [r.server, ...r.sourceServers]) if (s.type === "streamableHttp" && zte(s) === "user") {
      const o = y4(s.url);
      o !== void 0 && i.add(o);
    }
  }
  return e.filter(r => {
    const s = y4(r.url);
    return !n.has(r.name.trim().toLowerCase()) && (s === void 0 || !i.has(s));
  });
}
function EUm(e, t, n) {
  const i = a => a !== void 0 && "url" in a && typeof a.url == "string" ? a : void 0,
    r = Object.entries(n).find(([, a]) => a.serverId === BigInt(e.id));
  if (r !== void 0) return i(t[r[0]]);
  const s = i(t[e.name]);
  if (s !== void 0) return s;
  const o = y4(e.url);
  return o === void 0 ? void 0 : Object.values(t).map(i).find(a => a !== void 0 && y4(a.url) === o);
}
PNe(), Ait(), I();
var IUm = "account-mcp:";
function xUm(e) {
  return `${IUm}${e}`;
}
function Hje(e) {
  return e.startsWith(IUm);
}
var r$k = "mcp.customize.account_row_missing";
function s$k(e) {
  if (!Hje(e.rowId)) return;
  const t = e.servers.find(n => xUm(n.id) === e.rowId);
  return t === void 0 && (e.log.warn(`[CustomizeEditor] MCP ${e.action} skipped: account row ${e.rowId} is no longer listed`), e.metrics.increment({
    stat: r$k,
    tags: {
      action: e.action
    }
  })), t;
}
var AUm = "Not running on this computer",
  KJn = "This computer",
  o$k = "Runs in local windows",
  a$k = "Sign in on this computer",
  RUm = ":this-computer";
function a2a(e) {
  return `${e}${RUm}`;
}
function c2a(e) {
  return Hje(e) && e.endsWith(RUm);
}