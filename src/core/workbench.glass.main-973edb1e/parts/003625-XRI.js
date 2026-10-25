function XRI(t) {
  const e = new Set();
  for (const n of t.values()) for (const i of n) e.add(WZs(i.serverId, i.accountKey));
  return e;
}
function jFb(t, e) {
  const n = new Set(t);
  for (const i of XRI(e)) n.add(i);
  return n;
}
async function $Fb(t) {
  const e = await t.cursorAuthenticationService.dashboardClient(),
    n = gQ(t.accountKey);
  await e.deleteMcpOAuthToken({
    serverUrl: t.serverUrl,
    source: t.isGlass ? "glass" : "ide",
    ...(n !== Imt ? {
      accountKey: n
    } : {})
  });
}
async function QRI(t) {
  const e = gQ(t.accountKey);
  await (await t.cursorAuthenticationService.dashboardClient()).deleteMcpOAuthAccount({
    serverId: t.serverId,
    accountKey: e
  });
}
async function ZRI(t) {
  const e = gQ(t.accountKey),
    n = gQ(t.newAccountKey);
  if (n === Imt || n === e) return;
  await (await t.cursorAuthenticationService.dashboardClient()).renameMcpOAuthAccount({
    serverId: t.serverId,
    accountKey: e,
    newAccountKey: n
  });
}
EJ(), E(), Mu(), MAi(), EJ(), Cml();
var itu = "hosted:",
  JRI = "Cursor's servers";
function e2I(t) {
  return `${itu}${t}`;
}
function yQi(t) {
  return t.startsWith(itu);
}
function t2I(t) {
  if (!yQi(t)) return;
  const e = t.slice(itu.length);
  return e.length > 0 ? e : void 0;
}
function rtu(t) {
  return `${JRI} \u2014 ${t.accountLabel}`;
}
function zZs(t) {
  return t.status === "needsAuth" || t.status === "error";
}
function n2I(t, e) {
  if (e.server.placement === "client") return [];
  const n = [e.server, ...e.sourceServers, ...e.environments.map(a => a.server)],
    i = new Set(),
    r = new Set();
  for (const a of n) if (i.add(a.identifier), a.type === "streamableHttp") {
    const l = IG(a.url);
    l !== void 0 && r.add(l);
  }
  const s = a => i.has(a.serverIdentifier) || i.has(a.rowServerIdentifier),
    o = new Map();
  for (const a of t.rows) {
    const l = s(a);
    if (!l && (a.normalizedUrl === void 0 || !r.has(a.normalizedUrl))) continue;
    const c = i2I(a),
      u = o.get(c);
    (u === void 0 || l && !s(u)) && o.set(c, a);
  }
  return [...o.values()];
}
function i2I(t) {
  return t.normalizedUrl === void 0 ? `identifier
${t.serverIdentifier}` : `grant
${t.normalizedUrl}
${gQ(t.accountLabel)}`;
}
function VZs(t) {
  switch (t.status) {
    case "connected":
      return "Connected";
    case "loading":
      return "Connecting\u2026";
    case "error":
      return "Error";
    case "needsAuth":
      return t.servedBy === aJ.GROK ? $Rn : "Needs Authentication";
  }
}
var r2I = "Connected (managed credential)",
  s2I = "Connected (no sign-in needed)";
function o2I(t, e) {
  return t.status === "connected" && e !== void 0 && !e.hasValidToken;
}
function HFb(t) {
  const {
      row: e
    } = t,
    n = e2I(e.serverIdentifier),
    i = rtu(e),
    r = {
      canAddAccount: t.account?.canAddAccount === !0
    },
    s = ttu(r),
    o = ntu(r);
  if (t.isRefreshing === !0) return {
    id: n,
    kind: "cloud",
    label: i,
    statusType: "initializing",
    statusLabel: "Checking\u2026",
    canAuthenticate: !1,
    canLogout: !1,
    canRemove: s,
    canRename: o,
    accountKey: e.accountLabel
  };
  const a = e.status === "loading" ? "initializing" : e.status,
    l = e.status === "needsAuth" && IEt(e),
    c = o2I(e, t.grant);
  return {
    id: n,
    kind: "cloud",
    label: i,
    statusType: a,
    statusLabel: c ? t.rowKind === "plugin" ? r2I : s2I : VZs(e),
    canAuthenticate: l,
    canLogout: IEt(e) && !c && (e.status === "connected" || e.status === "error"),
    canRetry: e.status === "error",
    canRemove: s,
    canRename: o,
    accountKey: e.accountLabel
  };
}
function stu(t, e) {
  if (e.normalizedUrl === void 0) return;
  const n = gQ(e.accountLabel);
  return t.find(i => IG(i.url) === e.normalizedUrl && gQ(i.accountKey) === n);
}
function a2I(t) {
  const e = (r, s) => `${IG(r) ?? r}
${gQ(s)}`,
    n = new Set(t.hostedRows.map(r => e(r.url, r.accountLabel))),
    i = new Set(t.cloudSlots.filter(r => r.phase === "online" && !r.hasValidToken).map(r => e(r.url, r.accountKey)));
  return {
    hostedRows: t.hostedRows.filter(r => r.status === "error" || r.status === "connected" && !i.has(e(r.url, r.accountLabel))),
    cloudSlots: t.cloudSlots.filter(r => r.hasValidToken && !n.has(e(r.url, r.accountKey)))
  };
}
function KZs(t, e) {
  const n = IG(e);
  if (n === void 0) return;
  const i = t.listedRows.filter(r => r.normalizedUrl === n);
  return i.find(r => r.rowKind === "custom") ?? i.find(r => r.rowKind === "unspecified");
}
function l2I(t, e) {
  const n = KZs(t, e);
  return n === void 0 ? [] : t.rows.filter(i => i.rowServerIdentifier === n.rowServerIdentifier);
}
function otu(t, e) {
  const n = [e.server, ...e.sourceServers, ...e.environments.map(i => i.server)];
  for (const i of n) {
    if (i.type !== "streamableHttp") continue;
    const r = cEf(t, {
      identifier: i.identifier,
      url: i.url
    });
    if (r !== void 0) return {
      listed: r,
      member: i
    };
  }
}
var c2I = "team_admin_required",
  u2I = "requires_auth_no_backend_grant",
  d2I = "awaiting_confirmation",
  h2I = "grant_not_refreshable",
  p2I = "refresh_unavailable_on_mcp_tool",
  WFb = "registration_unavailable";
function m2I(t) {
  return t === d2I || t === h2I || t === p2I || t === WFb;
}
function f2I(t) {
  return t.listed.probeReason === u2I || t.machineStatus === "needsAuth" || t.dashboardSlotNeedsAuth === !0 ? "sign_in" : t.machineStatus === "connected" || t.machineStatus === "degraded" ? "take_over" : "unknown";
}
function GFb(t) {
  const {
      listed: e,
      member: n
    } = t,
    r = n.placement !== void 0 ? {
      label: "mcp.json",
      canOpen: !0
    } : e.source === "explicit" ? {
      label: "the server's configuration",
      canOpen: !1
    } : void 0,
    s = r !== void 0 || e.source === "team_default" || e.servedBy === aJ.GROK,
    o = e.status === "connected",
    a = e.probe === "unreachable" || e.probe === "inconclusive",
    l = !s && e.placement === "undecided" && a,
    c = e.placement === "undecided" && e.probe === "server_capable" && e.probeReason === c2I,
    u = !s && (e.placement === "client" && o || c && e.viewerCanDecide),
    d = e.placement === "undecided" && e.probe === "server_capable" && m2I(e.probeReason),
    h = !s && e.placement === "client",
    p = !s && e.placement === "server",
    f = (h || p) && e.viewerCanDecide,
    g = h && e.rowKind === "team" && !e.viewerCanDecide,
    _ = !s && e.url.trim().length > 0 && (e.placement === "undecided" && e.probe === "server_capable" && !c && !d || e.placement === "client" && !o && e.rowKind !== "team" && e.probeReason !== WFb),
    b = n.placement === "client" && e.placement === "server",
    y = !(_ && e.placement === "client" && f2I({
      listed: e,
      machineStatus: t.machineStatus,
      dashboardSlotNeedsAuth: t.dashboardSlotNeedsAuth
    }) === "take_over");
  return {
    value: n.placement ?? e.placement,
    source: e.source,
    probe: e.probe,
    ...(e.probeReason.length > 0 ? {
      probeReason: e.probeReason
    } : {}),
    canMoveToClient: l,
    canMoveToServer: u,
    canSignInOnServer: _,
    ...(_ && !y ? {
      serverNeedsSignIn: !1
    } : {}),
    ...(f ? {
      canResetPlacement: !0
    } : {}),
    ...(g ? {
      resetNeedsTeamAdmin: !0
    } : {}),
    ...(e.placement === "server" && t.grant?.hasValidToken === !1 ? {
      serverHoldsGrant: !1
    } : {}),
    ...(r !== void 0 ? {
      declaredIn: r
    } : {}),
    ...(b ? {
      alsoHeldOnServer: !0
    } : {}),
    overriddenByTeam: e.overriddenDeclared,
    ...(t.isUpdating === !0 ? {
      isUpdating: !0
    } : {}),
    ...(t.errorDetail !== void 0 ? {
      errorDetail: t.errorDetail
    } : {})
  };
}
function g2I(t) {
  return t.localOverride !== "unspecified" && t.servedBy !== aJ.GROK;
}
function v2I(t) {
  const {
      listed: e,
      member: n
    } = t,
    i = t.accountRow === !0,
    r = {
      teamRow: e.rowKind === "team",
      viewerCanDecide: e.viewerCanDecide,
      ...(t.isUpdating === !0 ? {
        isUpdating: !0
      } : {}),
      ...(t.errorDetail !== void 0 ? {
        errorDetail: t.errorDetail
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
  if (e.source === "team_default") return {
    ...r,
    state: "team_default"
  };
  if (e.source === "explicit") return {
    ...r,
    state: "declared",
    declared: {
      value: e.placement === "server" ? "server" : "client",
      label: "the server's configuration",
      canOpen: !1
    }
  };
  if (n.placement === "server" && e.placement === "server") return {
    ...r,
    state: "declared",
    declared: {
      value: "server",
      label: "mcp.json",
      canOpen: !0
    }
  };
  if (e.localOverride === "owner" || e.localOverride === "team_admin") return {
    ...r,
    state: "override",
    overrideBy: e.localOverride
  };
  switch (e.placement) {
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
        state: e.probe === "unreachable" || e.probe === "inconclusive" ? "unreachable_offer" : "server"
      } : {
        ...r,
        state: "pending"
      };
  }
}
function _2I(t) {
  return {
    serverIdentifier: t.serverIdentifier,
    rowServerIdentifier: t.rowServerIdentifier,
    accountLabel: MEf,
    url: t.url,
    normalizedUrl: t.normalizedUrl,
    servedBy: t.servedBy,
    status: t.status,
    tools: [],
    ...(t.probeReason.length > 0 ? {
      probeReason: t.probeReason
    } : {})
  };
}
var YZs = "Reset placement",
  atu = "hosted-mcp-placement-confirm",
  b2I = "hosted-mcp-placement-cancel";
function qFb(t) {
  const e = t.serverName.trim().length > 0 ? t.serverName.trim() : "this server",
    n = t.listed.rowKind === "team",
    i = `Desktop: this computer has no copy of ${e} in mcp.json, so it doesn't run from here.`,
    r = `This changes where ${e} runs for everyone on your team, not just for you.`,
    s = `To undo, open ${e}'s settings here and choose ${YZs}.`;
  switch (t.target) {
    case "client":
      return n ? {
        title: `Run ${e} on each member's machine?`,
        intro: r,
        effects: [`Desktop: Cursor runs ${e} from each member's computer. Anyone not signed in to it there is asked to sign in.`, `Grok Bot, web and iOS: Cursor's servers can't reach ${e} now, and after this nobody on your team can sign in to it there, even once they can.`, `Your own sign-in to ${e} on Cursor's servers is removed.`],
        undo: s,
        confirmLabel: "Run on members' machines",
        destructive: !0
      } : {
        title: `Run ${e} on this machine?`,
        intro: `Cursor's servers can't reach ${e}, so Cursor on desktop runs it from your computer.`,
        effects: [`Grok Bot, web and iOS: you can't sign in to ${e} there while it runs from your computer, even once Cursor's servers can reach it.`, `Your sign-in to ${e} on Cursor's servers is removed.`],
        undo: s,
        confirmLabel: "Run on this machine",
        destructive: !0
      };
    case "server":
      return n ? {
        title: `Run ${e} on Cursor's servers for your team?`,
        intro: r,
        effects: [`Desktop: members not signed in to ${e} on Cursor's servers are asked to sign in there the next time they use it.`, `Grok Bot, web and iOS already run ${e} on Cursor's servers and aren't affected.`],
        undo: s,
        confirmLabel: "Run on Cursor's servers"
      } : void 0;
    case "undecided":
      return t.listed.placement === "server" ? {
        title: `Reset where ${e} runs?`,
        intro: n ? `Cursor decides again where ${e} runs for everyone on your team.` : `Cursor decides again where ${e} runs.`,
        effects: [n ? `Desktop: ${e} runs from each member's computer again. Anyone not signed in to it there is asked to sign in.` : t.hasLocalEntry === !1 ? i : `Desktop: ${e} runs from your computer again. If you aren't signed in to it there, you're asked to sign in.`, `Grok Bot, web and iOS keep running ${e} on Cursor's servers.`, "Cursor won't move it back to its servers for 24 hours."],
        confirmLabel: YZs
      } : n ? {
        title: `Reset where ${e} runs?`,
        intro: `Cursor decides again where ${e} runs for everyone on your team.`,
        effects: [`Grok Bot, web and iOS: signing in to ${e} works again right away.`, `Desktop: ${e} keeps running from each member's computer for now.`, `If you used ${e} on Cursor's servers before, sign in there again.`],
        confirmLabel: YZs
      } : {
        title: `Reset where ${e} runs?`,
        intro: `Cursor decides again where ${e} runs.`,
        effects: [`Grok Bot, web and iOS: signing in to ${e} works again right away.`, t.hasLocalEntry === !1 ? i : `Desktop: ${e} keeps running from your computer for now.`],
        confirmLabel: YZs
      };
  }
}
function zFb(t) {
  return {
    title: t.title,
    message: [{
      message: t.intro
    }, ...t.effects.map(e => ({
      message: e
    })), ...(t.undo === void 0 ? [] : [{
      type: "callout",
      message: t.undo
    }])],
    primaryButton: {
      id: atu,
      label: t.confirmLabel,
      ...(t.destructive === !0 ? {
        type: "danger"
      } : {})
    },
    cancelButton: {
      id: b2I,
      label: "Cancel"
    }
  };
}
function y2I(t, e) {
  if (t === void 0) return {
    id: "local",
    kind: "local",
    label: "Local"
  };
  const n = e !== void 0 && e.trim().length > 0 ? e : t;
  return {
    id: `remote:${t}`,
    kind: "remote",
    label: n
  };
}
function XZs(t, e) {
  const n = $pe(t);
  return n === "dashboard" ? "team" : n === "project" ? "project" : n === "plugin" ? "plugin" : n === "user" && e.isRemoteWorkspaceEntry ? "project" : "user";
}
function S2I(t) {
  return t === "user" || t === "team" || t === "plugin";
}
function k2I(t) {
  switch (t) {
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
function w2I(t, e, n) {
  const i = s => ({
    servers: [s],
    sourceServers: [s],
    selectedIdentifiers: new Set([s.identifier]),
    group: void 0
  });
  if (t.dedupeGroups.length === 0) return t.effectiveServers.filter(e).map(i);
  const r = [];
  for (const s of t.dedupeGroups) {
    if (!(s.isGrouped && s.servers.filter(n).length > 1)) {
      for (const c of s.selectedServers) e(c) && r.push(i(c));
      continue;
    }
    const a = s.servers.filter(e);
    if (a.length === 0) continue;
    const l = s.selectedServerIdentifiers.length > 0 ? new Set(s.selectedServerIdentifiers) : new Set([a[0].identifier]);
    r.push({
      servers: a,
      sourceServers: s.servers.filter(n),
      selectedIdentifiers: l,
      group: s
    });
  }
  return r;
}
function C2I(t) {
  return t.servers.find(e => t.selectedIdentifiers.has(e.identifier)) ?? t.servers[0];
}
function VFb(t) {
  return t.accountLabel === void 0 ? t.environment.label : t.environment.kind === "local" ? t.accountLabel : `${t.environment.label} \u2014 ${t.accountLabel}`;
}
function KFb(t, e, n, i) {
  const r = e.filter(a => n.has(a.identifier));
  if (r.length <= 1) return [{
    entryId: t.entryId,
    environment: t.environment,
    environmentRowId: t.environment.id,
    server: r[0] ?? i
  }];
  const s = TVk(r.map(a => a.name)),
    o = new Map();
  for (const a of s) o.set(a, (o.get(a) ?? 0) + 1);
  return r.map((a, l) => {
    const c = s[l],
      u = (o.get(c) ?? 0) > 1 ? `${MFb[$pe(a)].label} \u2014 ${c}` : c;
    return {
      entryId: t.entryId,
      environment: t.environment,
      environmentRowId: `${t.environment.id}/${a.identifier}`,
      accountLabel: u,
      server: a
    };
  });
}
function T2I(t, e) {
  return KFb(t, e.servers, e.selectedIdentifiers, C2I(e));
}
function YFb(t, e) {
  return e.projectPath === void 0 ? t.workspaceId : t.projectOwnerWorkspaceIdByProjectPath?.get(e.projectPath) ?? t.workspaceId;
}
function XFb(t, e, n, i) {
  for (const r of i) {
    const s = XZs(r, e),
      o = t.membersByScope.get(s);
    o === void 0 ? t.membersByScope.set(s, {
      owningEntry: e,
      unit: n,
      members: [r]
    }) : o.members.push(r);
  }
}
function E2I(t) {
  const {
      isManageableServer: e,
      isVisibleServer: n
    } = t,
    i = [...t.entries].sort((l, c) => Number(c.isPrimary) - Number(l.isPrimary)),
    r = [],
    s = new Map(),
    o = [];
  for (const l of i) for (const c of w2I(l, e, n)) {
    const u = c.servers.filter(h => S2I(XZs(h, l))),
      d = c.servers.filter(h => XZs(h, l) === "project");
    if (u.length > 0) {
      const h = u.map(f => s.get(f.identifier)).find(f => f !== void 0);
      let p;
      h === void 0 ? (p = {
        owningEntry: l,
        membersByScope: new Map(),
        environments: [],
        environmentIds: new Set()
      }, XFb(p, l, c, u), r.push(p)) : (p = h, XFb(p, l, c, u));
      for (const f of u) s.set(f.identifier, p);
      p.environmentIds.has(l.environment.id) || (p.environmentIds.add(l.environment.id), p.environments.push(...T2I(l, c)));
    }
    if (d.length > 0) {
      const h = new Map();
      for (const p of d) {
        const f = YFb(l, p),
          g = h.get(f);
        g === void 0 ? h.set(f, [p]) : g.push(p);
      }
      for (const [p, f] of h) {
        const g = f.find(y => c.selectedIdentifiers.has(y.identifier)) ?? f[0],
          _ = c.sourceServers.filter(y => XZs(y, l) !== "project" ? !0 : YFb(l, y) === p),
          b = f.length > 1 ? Akf(f.map(y => y.name)) : void 0;
        o.push({
          rowId: `project:${p}:${g.identifier}`,
          scope: "project",
          ownerWorkspaceId: p,
          entryId: l.entryId,
          server: g,
          ...(b !== void 0 ? {
            displayName: b
          } : {}),
          isActiveSource: f.some(y => c.selectedIdentifiers.has(y.identifier)),
          sourceServers: _,
          selectedSourceIdentifiers: c.selectedIdentifiers,
          group: c.group,
          environments: KFb(l, f, c.selectedIdentifiers, g)
        });
      }
    }
  }
  const a = [];
  for (const l of r) {
    const c = new Map();
    for (const [u, d] of l.membersByScope) {
      const h = k2I(u),
        p = c.get(h);
      p === void 0 ? c.set(h, [[u, d]]) : p.push([u, d]);
    }
    for (const u of c.values()) {
      const d = u.find(([, S]) => S.members.some(k => S.unit.selectedIdentifiers.has(k.identifier))) ?? u[0];
      if (d === void 0) continue;
      const [h, p] = d,
        {
          owningEntry: f,
          unit: g,
          members: _
        } = p,
        b = _.find(S => g.selectedIdentifiers.has(S.identifier)) ?? _[0],
        y = g.sourceServers.length > 1 ? Akf(g.sourceServers.map(S => S.name)) : void 0;
      a.push({
        rowId: `${h}:${b.identifier}`,
        scope: h,
        ownerWorkspaceId: void 0,
        entryId: f.entryId,
        server: b,
        ...(y !== void 0 ? {
          displayName: y
        } : {}),
        isActiveSource: _.some(S => g.selectedIdentifiers.has(S.identifier)),
        sourceServers: g.sourceServers,
        selectedSourceIdentifiers: g.selectedIdentifiers,
        group: g.group,
        environments: l.environments
      });
    }
  }
  return a.push(...o), a;
}
function ltu(t) {
  if (t.length <= 1) return;
  const e = t.filter(i => i.needsAttention);
  return e.length === 0 ? void 0 : `${e.every(i => i.needsAuth) ? "Needs Authentication" : "Needs attention"} in ${e.map(i => i.label).join(", ")}`;
}
function I2I(t) {
  switch (t.type) {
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
function x2I(t) {
  const {
    presence: e,
    status: n
  } = t;
  return {
    id: e.environmentRowId,
    kind: e.environment.kind,
    label: VFb(e),
    statusType: n.type,
    statusLabel: I2I(n),
    canAuthenticate: t.needsAttention,
    canLogout: e.server.type === "streamableHttp" && (n.type === "connected" || n.type === "error"),
    connectProgressLabel: t.connectProgressLabel,
    canReopenAuth: t.authUrlOpened === !0 && t.isExchangingToken !== !0,
    errorDetail: n.type === "error" ? n.error : void 0
  };
}
function A2I(t) {
  const {
      row: e,
      owningMcpService: n
    } = t,
    i = t.hosted !== void 0 && t.hosted.length > 0 && e.isActiveSource ? t.hosted : void 0;
  if (i !== void 0) return R2I({
    ...t,
    hosted: i
  });
  const r = t.hostedListing === !0,
    {
      envInfos: s,
      cloud: o
    } = t,
    a = e.isActiveSource,
    l = a && n.isServerEnabled(e.server),
    c = s.some(O => O.status.type === "connected"),
    u = O => Jeu(O) && !(O === "needsAuth" && c),
    d = o !== void 0 && o.some(O => u(O.state.phase)),
    h = a && (s.some(O => O.needsAttention) || d),
    p = a ? ltu([...s.map(O => ({
      label: VFb(O.presence),
      needsAttention: O.needsAttention,
      needsAuth: O.status.type === "needsAuth"
    })), ...(o ?? []).map(O => ({
      label: HZs(O.state.accountKey, {
        hostedListing: r
      }),
      needsAttention: u(O.state.phase),
      needsAuth: O.state.phase === "needsAuth"
    }))]) : void 0,
    f = a ? s.find(O => O.connectProgressLabel !== void 0)?.connectProgressLabel : void 0,
    {
      tools: g,
      reads: _,
      writes: b
    } = ctu(n, e.server, a ? n.toolsCache()[e.server.identifier] ?? [] : []),
    y = {
      reads: _,
      writes: b
    },
    S = a ? n.getUserToolGroupPolicy(e.server) : {
      reads: "all",
      writes: "all"
    },
    k = g.filter(O => O.enabled).length,
    w = a ? (n.resourcesCache()[e.server.identifier] ?? []).length : 0,
    T = s.find(O => O.needsAttention),
    I = h && T !== void 0 ? TEf({
      status: T.status.type,
      isEnabled: l,
      isBlocked: T.isBlocked,
      blockedMessage: T.blockedMessage,
      error: T.status.type === "error" ? T.status.error : void 0,
      isConnecting: T.isConnecting,
      authUrlOpened: T.authUrlOpened,
      isExchangingToken: T.isExchangingToken,
      enabledToolCount: k,
      resourceCount: w
    }) : void 0,
    A = !h || !l || f !== void 0 ? void 0 : T !== void 0 ? T.status.type === "error" ? "showOutput" : T.status.type === "needsAuth" ? "authenticate" : void 0 : o?.some(O => O.state.phase === "needsAuth") ? "authenticate" : void 0,
    P = s.find(O => O.presence.entryId === e.entryId)?.status ?? {
      type: "disconnected"
    },
    M = s.map(O => x2I({
      presence: O.presence,
      status: O.status,
      needsAttention: O.needsAttention,
      connectProgressLabel: O.connectProgressLabel,
      authUrlOpened: O.authUrlOpened,
      isExchangingToken: O.isExchangingToken
    }));
  for (const O of o ?? []) M.push(qZs({
    phase: O.state.phase,
    hasValidToken: O.state.hasValidToken,
    hasAuthUrl: O.state.authUrl !== void 0,
    error: O.state.error,
    isRechecking: O.isRechecking,
    accountKey: O.state.accountKey,
    canAddAccount: O.state.canAddAccount,
    hostedListing: r
  }));
  t.cloudCatalogPending === !0 && a && e.server.type === "streamableHttp" && (o === void 0 || o.length === 0) && M.push(qZs({
    phase: "idle",
    hasValidToken: !1,
    hasAuthUrl: !1,
    isRechecking: !0
  }));
  const N = QFb({
    row: e,
    mcpService: n,
    status: P,
    environments: M,
    isEnabled: l,
    iconDataUri: t.iconUrl,
    projectSourceLabel: t.ownerWorkspaceLabel,
    projectSourceFilePath: t.ownerWorkspaceMcpConfigPath
  });
  return {
    id: e.rowId,
    name: e.displayName ?? e.server.name,
    iconUrl: t.iconUrl,
    needsAttention: h,
    statusSummary: p,
    statusLabel: I,
    attentionAction: A,
    toolCount: k,
    resourceCount: w,
    tools: g,
    toolGroups: y,
    toolGroupPolicy: S,
    enabled: l,
    scope: e.scope,
    pluginId: e.server.pluginId,
    pluginName: e.server.pluginName,
    ownerWorkspaceId: e.ownerWorkspaceId,
    ownerWorkspaceLabel: t.ownerWorkspaceLabel,
    connectProgressLabel: f,
    canLogout: a && e.server.type === "streamableHttp",
    canReload: a && t.reloadablePresences.some(Boolean),
    configureModel: N,
    canAddCloudAccount: (o ?? []).some(O => O.state.canAddAccount)
  };
}
function ctu(t, e, n) {
  const i = [],
    r = [],
    s = [];
  for (const o of n) {
    const a = t.isToolDisabled(e, o.name, o.annotations),
      l = {
        name: o.name,
        enabled: !a,
        configLocked: a === "disabledByConfig" || a === "disabledByAdmin",
        lockReason: a === "disabledByAdmin" ? "admin" : a === "disabledByConfig" ? "config" : void 0,
        annotations: o.annotations
      };
    i.push(l), T6f(o.annotations) ? r.push(l) : s.push(l);
  }
  return {
    tools: i,
    reads: r,
    writes: s
  };
}
function R2I(t) {
  const {
      row: e,
      owningMcpService: n,
      hosted: i
    } = t,
    r = PAi(n),
    s = r.isServerEnabled(e.server),
    o = i.map(I => I.row),
    a = o.filter(zZs),
    l = a.length > 0,
    c = ltu(o.map(I => ({
      label: rtu(I),
      needsAttention: zZs(I),
      needsAuth: I.status === "needsAuth"
    }))),
    u = a[0],
    d = l && u !== void 0 ? VZs(u) : void 0,
    h = l && s && u !== void 0 && u.status === "needsAuth" && IEt(u) ? "authenticate" : void 0,
    p = o.find(I => I.accountLabel === "default") ?? o[0],
    {
      tools: f,
      reads: g,
      writes: _
    } = ctu(n, e.server, p.tools),
    b = {
      reads: g,
      writes: _
    },
    y = n.getUserToolGroupPolicy(e.server),
    S = f.filter(I => I.enabled).length,
    k = i.map(I => HFb({
      row: I.row,
      isRefreshing: I.isRefreshing,
      grant: I.grant,
      rowKind: I.rowKind,
      account: I.account
    })),
    w = p.status === "loading" ? {
      type: "initializing"
    } : p.status === "error" ? {
      type: "error",
      error: VZs(p)
    } : p.status === "needsAuth" ? {
      type: "needsAuth",
      authorizationUrl: ""
    } : {
      type: "connected"
    },
    T = QFb({
      row: e,
      mcpService: r,
      status: w,
      environments: k,
      isEnabled: s,
      iconDataUri: t.iconUrl,
      projectSourceLabel: t.ownerWorkspaceLabel,
      projectSourceFilePath: t.ownerWorkspaceMcpConfigPath
    });
  return {
    id: e.rowId,
    name: e.displayName ?? e.server.name,
    iconUrl: t.iconUrl,
    needsAttention: l,
    statusSummary: c,
    statusLabel: d,
    attentionAction: h,
    toolCount: S,
    resourceCount: 0,
    tools: f,
    toolGroups: b,
    toolGroupPolicy: y,
    enabled: s,
    scope: e.scope,
    pluginId: e.server.pluginId,
    pluginName: e.server.pluginName,
    ownerWorkspaceId: e.ownerWorkspaceId,
    ownerWorkspaceLabel: t.ownerWorkspaceLabel,
    connectProgressLabel: void 0,
    canLogout: k.some(I => I.canLogout),
    canReload: !1,
    configureModel: T,
    canAddCloudAccount: (t.cloud ?? []).some(I => I.state.canAddAccount)
  };
}
function QFb(t) {
  const {
      row: e
    } = t,
    n = MRI(e.sourceServers).map(r => {
      const s = r.find(a => e.selectedSourceIdentifiers.has(a.identifier)) ?? r[0],
        o = DRI(s, {
          isSelected: r.some(a => e.selectedSourceIdentifiers.has(a.identifier)),
          mcpService: t.mcpService,
          projectSourceLabel: t.projectSourceLabel,
          projectSourceFilePath: t.projectSourceFilePath
        });
      return r.length === 1 ? o : {
        ...o,
        isEnabled: r.some(a => e.selectedSourceIdentifiers.has(a.identifier) && t.mcpService.isServerEnabled(a) && !t.mcpService.isServerBlocked(a)),
        canToggleEnabled: r.some(a => !t.mcpService.isServerBlocked(a))
      };
    });
  return {
    ...LRI({
      representativeServer: e.server,
      displayName: e.displayName,
      sources: n,
      status: t.status,
      isEnabled: t.isEnabled,
      iconDataUri: t.iconDataUri
    }),
    identifier: e.rowId,
    environments: ZFb(t.environments)
  };
}
function ZFb(t) {
  return t.length > 0 && t.every(n => n.kind === "cloud" && n.accountKey !== void 0) ? t.map(n => ({
    ...n,
    label: n.accountKey ?? n.label
  })) : [...t];
}
function P2I(t, e) {
  const n = new Set(),
    i = new Set();
  for (const r of e) {
    $pe(r.server) === "user" && n.add(r.server.name.trim().toLowerCase());
    for (const s of [r.server, ...r.sourceServers]) if (s.type === "streamableHttp" && $pe(s) === "user") {
      const o = IG(s.url);
      o !== void 0 && i.add(o);
    }
  }
  return t.filter(r => {
    const s = IG(r.url);
    return !n.has(r.name.trim().toLowerCase()) && (s === void 0 || !i.has(s));
  });
}
function JFb(t, e, n) {
  const i = a => a !== void 0 && "url" in a && typeof a.url == "string" ? a : void 0,
    r = Object.entries(n).find(([, a]) => a.serverId === BigInt(t.id));
  if (r !== void 0) return i(e[r[0]]);
  const s = i(e[t.name]);
  if (s !== void 0) return s;
  const o = IG(t.url);
  return o === void 0 ? void 0 : Object.values(e).map(i).find(a => a !== void 0 && IG(a.url) === o);
}
Aze(), LEt(), E();
var e4b = "account-mcp:";
function t4b(t) {
  return `${e4b}${t}`;
}
function xmt(t) {
  return t.startsWith(e4b);
}
var M2I = "mcp.customize.account_row_missing";
function D2I(t) {
  if (!xmt(t.rowId)) return;
  const e = t.servers.find(n => t4b(n.id) === t.rowId);
  return e === void 0 && (t.log.warn(`[CustomizeEditor] MCP ${t.action} skipped: account row ${t.rowId} is no longer listed`), t.metrics.increment({
    stat: M2I,
    tags: {
      action: t.action
    }
  })), e;
}
var n4b = "Not running on this computer",
  SQi = "This computer",
  N2I = "Runs in local windows",
  L2I = "Sign in on this computer",
  i4b = ":this-computer";
function utu(t) {
  return `${t}${i4b}`;
}
function dtu(t) {
  return xmt(t) && t.endsWith(i4b);
}
function O2I(t, e) {
  const n = e?.status,
    i = (() => {
      switch (n?.type) {
        case void 0:
          return "Starting on this computer\u2026";
        case "needsAuth":
          return SQi;
        case "connected":
          return "Connected on this computer";
        case "initializing":
          return "Connecting on this computer\u2026";
        case "degraded":
          return "Degraded on this computer";
        case "error":
          return "Error on this computer";
        case "disconnected":
          return "Not connected on this computer";
      }
    })();
  return {
    id: utu(t),
    kind: "local",
    label: SQi,
    statusType: n?.type ?? "initializing",
    statusLabel: i,
    canAuthenticate: n?.type === "needsAuth",
    canLogout: n?.type === "connected" || n?.type === "error",
    ...(e?.connectProgressLabel !== void 0 ? {
      connectProgressLabel: e.connectProgressLabel
    } : {}),
    ...(e?.authUrlOpened === !0 && e.isExchangingToken !== !0 ? {
      canReopenAuth: !0
    } : {}),
    ...(n?.type === "error" ? {
      errorDetail: n.error
    } : {})
  };
}
var F2I = "Manage on cursor.com",
  B2I = "Off \xB7 Grok Bot, cloud agents and Cursor's servers don't use it until you turn it back on";
function U2I(t) {
  return {
    ...GFb({
      ...t,
      member: {}
    }),
    canMoveToClient: !1,
    noLocalCopy: !0
  };
}
function j2I(t, e, n) {
  const i = {},
    r = [];
  for (const [c, u] of Object.entries(e?.headers ?? {})) u === n ? r.push(c) : i[c] = u;
  const s = e?.auth?.CLIENT_ID?.trim(),
    o = s !== void 0 && s.length > 0,
    a = e?.auth?.CLIENT_SECRET,
    l = o && a !== void 0 && a !== n;
  return a !== void 0 && !l && r.push("Client Secret"), {
    config: {
      url: e?.url ?? t.url,
      ...(Object.keys(i).length > 0 ? {
        headers: i
      } : {}),
      ...(o ? {
        auth: {
          CLIENT_ID: s,
          ...(l ? {
            CLIENT_SECRET: a
          } : {})
        }
      } : {})
    },
    droppedSecrets: r
  };
}
function $2I(t) {
  return t.length === 0 ? void 0 : `Re-enter ${t.length === 1 ? t[0] : `${t.slice(0, -1).join(", ")} and ${t[t.length - 1]}`} here. Your Cursor account doesn't send secret values back to this computer.`;
}
function H2I(t) {
  const e = ["needsAuth", "error", "degraded", "initializing", "connected", "disconnected"];
  for (const n of e) if (t.some(i => i.statusType === n)) return n;
  return "disconnected";
}
function W2I(t) {
  const {
      server: e,
      cloud: n,
      hosted: i,
      clientPlacement: r,
      local: s
    } = t,
    o = t4b(e.id);
  let a,
    l,
    c,
    u,
    d = 0;
  const h = e.enabled && r?.source === "local_override",
    p = h && t.runsAccountServers !== !1;
  if (!e.enabled) a = [{
    id: `${o}:off`,
    kind: "cloud",
    label: HZs(void 0, {
      hostedListing: !1
    }),
    statusType: "disconnected",
    statusLabel: B2I,
    canAuthenticate: !1,
    canLogout: !1
  }], l = [], c = void 0, u = !1;else if (p) {
    const g = O2I(o, s);
    a = [g];
    const _ = g.statusType === "needsAuth",
      b = g.statusType === "error";
    l = [{
      label: SQi,
      needsAttention: _ || b,
      needsAuth: _
    }], c = _ ? L2I : b ? g.statusLabel : void 0, u = _, d = s?.tools.filter(y => y.enabled).length ?? 0;
  } else if (h) a = [{
    id: utu(o),
    kind: "local",
    label: SQi,
    statusType: "disconnected",
    statusLabel: N2I,
    canAuthenticate: !1,
    canLogout: !1
  }], l = [], c = void 0, u = !1;else if (r !== void 0) a = [{
    id: utu(o),
    kind: "local",
    label: SQi,
    statusType: "degraded",
    statusLabel: n4b,
    canAuthenticate: !1,
    canLogout: !1
  }], l = [{
    label: "This computer",
    needsAttention: !0,
    needsAuth: !1
  }], c = n4b, u = !1;else if (i.length > 0) {
    const g = i.map(y => y.row);
    a = i.map(y => HFb({
      row: y.row,
      isRefreshing: y.isRefreshing,
      grant: y.grant,
      rowKind: y.rowKind,
      account: y.account
    })), l = g.map(y => ({
      label: rtu(y),
      needsAttention: zZs(y),
      needsAuth: y.status === "needsAuth"
    }));
    const _ = g.find(zZs);
    c = _ === void 0 ? void 0 : VZs(_), u = _?.status === "needsAuth" && IEt(_), d = (g.find(y => y.accountLabel === "default") ?? g[0])?.tools.length ?? 0;
  } else if (n.length > 0) {
    a = n.map(_ => qZs({
      phase: _.state.phase,
      hasValidToken: _.state.hasValidToken,
      hasAuthUrl: _.state.authUrl !== void 0,
      error: _.state.error,
      isRechecking: _.isRechecking,
      accountKey: _.state.accountKey,
      canAddAccount: _.state.canAddAccount,
      hostedListing: t.hostedListing
    })), l = n.map(_ => ({
      label: HZs(_.state.accountKey, {
        hostedListing: t.hostedListing
      }),
      needsAttention: Jeu(_.state.phase),
      needsAuth: _.state.phase === "needsAuth"
    }));
    const g = n.find(_ => Jeu(_.state.phase));
    c = g === void 0 ? void 0 : g.state.phase === "needsAuth" ? "Needs authentication" : g.state.error ?? "Error", u = g?.state.phase === "needsAuth";
  } else a = [qZs({
    phase: "idle",
    hasValidToken: !1,
    hasAuthUrl: !1,
    isRechecking: t.cloudCatalogPending,
    hostedListing: t.hostedListing
  })], l = [], c = void 0, u = !1;
  const f = l.some(g => g.needsAttention);
  return {
    id: o,
    name: e.name,
    iconUrl: t.iconUrl,
    needsAttention: f,
    statusSummary: ltu(l),
    statusLabel: f ? c : void 0,
    attentionAction: f && u ? "authenticate" : void 0,
    toolCount: d,
    resourceCount: 0,
    ...(p && s !== void 0 ? {
      tools: s.tools,
      toolGroups: s.toolGroups,
      toolGroupPolicy: s.toolGroupPolicy
    } : {}),
    enabled: e.enabled,
    scope: "user",
    canLogout: a.some(g => g.canLogout),
    canReload: p && s !== void 0,
    canAddCloudAccount: e.enabled && r === void 0 && i.length === 0 && n.some(g => g.state.canAddAccount),
    canAddToComputer: e.enabled && r !== void 0,
    canRemoveFromAccount: !0,
    canEditInAccount: !0,
    configureModel: {
      identifier: o,
      name: e.name,
      type: "streamableHttp",
      url: e.url,
      isEnabled: e.enabled,
      statusType: H2I(a),
      iconDataUri: t.iconUrl,
      sources: [{
        id: o,
        kind: "user",
        label: "Your Cursor account",
        description: F2I,
        descriptionFilePath: t.manageUrl,
        isSelected: !0,
        isEnabled: e.enabled,
        canToggleEnabled: !0
      }],
      environments: ZFb(a)
    }
  };
}
_a(), xyl(), E();