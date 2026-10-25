i(Oti, "AgentSettingsForm");
function Onn(r) {
  const e = L_i(25),
    {
      state: a,
      onUpdate: s,
      hasError: l,
      MicrosoftTeamsChannelPicker: u
    } = r;
  if (a.action.kind !== "microsoftTeams") return null;
  const p = a.action;
  let m;
  e[0] !== p.channelIds ? (m = [...p.channelIds], e[0] = p.channelIds, e[1] = m) : m = e[1];
  const b = m;
  let g;
  e[2] !== b || e[3] !== p.teamId || e[4] !== p.tenantId ? (g = b.map(P => ({
    tenantId: p.tenantId,
    teamId: p.teamId,
    channelId: P
  })), e[2] = b, e[3] = p.teamId, e[4] = p.tenantId, e[5] = g) : g = e[5];
  const _ = g;
  let k;
  e[6] !== s || e[7] !== a || e[8] !== p ? (k = i(P => {
    s({
      ...a,
      action: {
        ...p,
        ...P
      }
    });
  }, "t3"), e[6] = s, e[7] = a, e[8] = p, e[9] = k) : k = e[9];
  const x = k;
  let C;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (C = TYn(oc, {
    children: "to"
  }), e[10] = C) : C = e[10];
  let E;
  e[11] !== _ || e[12] !== p.generalized ? (E = p.generalized ? [] : _, e[11] = _, e[12] = p.generalized, e[13] = E) : E = e[13];
  const A = p.generalized ? "Any channel" : "Select channels",
    $ = l && !p.generalized && b.length === 0;
  let I, R;
  e[14] !== b || e[15] !== x ? (I = i(P => x({
    tenantId: P.tenantId,
    teamId: P.teamId,
    channelIds: [...new Set([...b, P.channelId])],
    generalized: !1,
    respondInThread: !1,
    postAsThread: !1
  }), "t8"), R = i(P => {
    const j = b.filter(L => L !== P.channelId);
    x({
      channelIds: j,
      generalized: j.length === 0,
      respondInThread: !1,
      postAsThread: !1
    });
  }, "t9"), e[14] = b, e[15] = x, e[16] = I, e[17] = R) : (I = e[16], R = e[17]);
  let M;
  return e[18] !== u || e[19] !== E || e[20] !== A || e[21] !== $ || e[22] !== I || e[23] !== R ? (M = F_i(D_i, {
    children: [C, TYn(u, {
      selectedChannels: E,
      placeholder: A,
      hasError: $,
      onSelect: I,
      onDeselect: R
    })]
  }), e[18] = u, e[19] = E, e[20] = A, e[21] = $, e[22] = I, e[23] = R, e[24] = M) : M = e[24], M;
}
i(Onn, "MicrosoftTeamsActionForm");
function znn(r) {
  const e = O_i(16),
    {
      state: a,
      onUpdate: s,
      showPrApprovalControl: l
    } = r,
    u = l === void 0 ? !0 : l;
  if (a.action.kind !== "prComment" || !u) return null;
  const p = a.action;
  let m;
  e[0] !== s || e[1] !== a || e[2] !== p ? (m = i(I => {
    s({
      ...a,
      action: {
        ...p,
        allowApprove: I
      }
    });
  }, "t2"), e[0] = s, e[1] = a, e[2] = p, e[3] = m) : m = e[3];
  const b = m,
    g = p.allowApprove ? "Allow PR Approval" : "Don't Allow PR Approval";
  let _;
  e[4] !== g ? (_ = rme(ln.Trigger, {
    children: rme(Rs, {
      label: g
    })
  }), e[4] = g, e[5] = _) : _ = e[5];
  const k = p.allowApprove ? "allow" : "deny";
  let x;
  e[6] !== b ? (x = i(I => b(I === "allow"), "t6"), e[6] = b, e[7] = x) : x = e[7];
  let C, E;
  e[8] === Symbol.for("react.memo_cache_sentinel") ? (C = rme(ln.RadioItem, {
    closeOnSelect: !0,
    value: "allow",
    children: "Allow PR Approval"
  }), E = rme(ln.RadioItem, {
    closeOnSelect: !0,
    value: "deny",
    children: "Don't Allow PR Approval"
  }), e[8] = C, e[9] = E) : (C = e[8], E = e[9]);
  let A;
  e[10] !== k || e[11] !== x ? (A = rme(ln.Content, {
    "aria-label": "PR approval",
    children: $Yn(ln.RadioGroup, {
      "aria-label": "PR approval",
      value: k,
      onValueChange: x,
      children: [C, E]
    })
  }), e[10] = k, e[11] = x, e[12] = A) : A = e[12];
  let $;
  return e[13] !== _ || e[14] !== A ? ($ = $Yn(ln, {
    children: [_, A]
  }), e[13] = _, e[14] = A, e[15] = $) : $ = e[15], $;
}
i(znn, "PrCommentActionForm");
function Bnn(r) {
  const e = z_i(41),
    {
      state: a,
      onUpdate: s,
      hasError: l,
      slackConversations: u,
      SlackConversationPicker: p
    } = r;
  let m;
  e[0] !== u ? (m = new Map(u.map(zti)), e[0] = u, e[1] = m) : m = e[1];
  const b = m;
  let g;
  e[2] !== a.action.channels || e[3] !== a.action.kind ? (g = a.action.kind === "slack" ? [...a.action.channels] : [], e[2] = a.action.channels, e[3] = a.action.kind, e[4] = g) : g = e[4];
  const _ = g,
    k = ij();
  let x;
  e[5] !== b || e[6] !== k ? (x = i(V => e0e({
    conversationId: V,
    conversationsById: b,
    resolvedById: k
  }), "t3"), e[5] = b, e[6] = k, e[7] = x) : x = e[7];
  const C = x,
    E = a.action.kind === "slack" && a.action.generalized;
  let A;
  e: {
    if (_.length === 0) {
      A = E ? "Any channel" : "Select channels";
      break e;
    }
    if (_.length === 1) {
      let V;
      e[8] !== C || e[9] !== _[0] ? (V = C(_[0]), e[8] = C, e[9] = _[0], e[10] = V) : V = e[10], A = V;
      break e;
    }
    A = `${_.length} channels`;
  }
  const $ = A;
  let I;
  e: {
    if (_.length <= 1) {
      I = void 0;
      break e;
    }
    let V;
    e[11] !== C || e[12] !== _ ? (V = _.map(C), e[11] = C, e[12] = _, e[13] = V) : V = e[13], I = V.join(", ");
  }
  const R = I;
  if (a.action.kind !== "slack") return null;
  const M = a.action;
  let P;
  e[14] !== s || e[15] !== M || e[16] !== a ? (P = i(V => {
    s({
      ...a,
      action: {
        ...M,
        ...V
      }
    });
  }, "t6"), e[14] = s, e[15] = M, e[16] = a, e[17] = P) : P = e[17];
  const j = P;
  let L;
  e[18] === Symbol.for("react.memo_cache_sentinel") ? (L = EAt(oc, {
    children: "to"
  }), e[18] = L) : L = e[18];
  let z;
  e[19] !== j ? (z = i(() => j({
    channels: [],
    generalized: !0
  }), "t8"), e[19] = j, e[20] = z) : z = e[20];
  let B;
  e[21] !== E || e[22] !== z ? (B = {
    isSelected: E,
    onSelect: z
  }, e[21] = E, e[22] = z, e[23] = B) : B = e[23];
  let F, q;
  e[24] !== _ || e[25] !== j ? (F = i(V => {
    const K = [..._, V.id];
    j({
      channels: K,
      generalized: !1
    });
  }, "t10"), q = i(V => {
    const K = _.filter(X => X !== V);
    j({
      channels: K,
      generalized: K.length === 0
    });
  }, "t11"), e[24] = _, e[25] = j, e[26] = F, e[27] = q) : (F = e[26], q = e[27]);
  let H;
  e[28] !== $ || e[29] !== R || e[30] !== l || e[31] !== E || e[32] !== _.length ? (H = i(V => {
    const {
      isLoading: K
    } = V;
    return EAt(Rs, {
      label: $,
      tooltip: R,
      placeholder: _.length === 0 && !E,
      loading: K,
      tone: l && _.length === 0 && !E ? "warning" : void 0
    });
  }, "t12"), e[28] = $, e[29] = R, e[30] = l, e[31] = E, e[32] = _.length, e[33] = H) : H = e[33];
  let Z;
  return e[34] !== p || e[35] !== _ || e[36] !== F || e[37] !== q || e[38] !== H || e[39] !== B ? (Z = q_i(B_i, {
    children: [L, EAt(p, {
      multiSelect: !0,
      selectedConversationIds: _,
      includePrivate: !0,
      anyChannelOption: B,
      onSelect: F,
      onDeselect: q,
      trigger: H
    })]
  }), e[34] = p, e[35] = _, e[36] = F, e[37] = q, e[38] = H, e[39] = B, e[40] = Z) : Z = e[40], Z;
}
i(Bnn, "SlackActionForm");
function zti(r) {
  return [r.id, r];
}
i(zti, "_temp");
function C0e(r) {
  const e = j_i(24),
    {
      state: a,
      onUpdate: s,
      workflowOwnerId: l,
      isTeamScoped: u,
      teamId: p,
      serviceAccountId: m,
      mcpAuthMode: b,
      mcpServerNeedsAuth: g,
      onBeforeMcpAuthenticate: _,
      hasError: k,
      showPrApprovalControl: x,
      slackConversations: C,
      SlackConversationPicker: E,
      MicrosoftTeamsChannelPicker: A,
      McpActionForm: $
    } = r,
    I = oee(a.action);
  if (I === null) return null;
  let R;
  e[0] !== k || e[1] !== u || e[2] !== b || e[3] !== g || e[4] !== _ || e[5] !== s || e[6] !== m || e[7] !== x || e[8] !== a || e[9] !== p || e[10] !== l ? (R = {
    state: a,
    onUpdate: s,
    workflowOwnerId: l,
    isTeamScoped: u,
    teamId: p,
    serviceAccountId: m,
    mcpAuthMode: b,
    mcpServerNeedsAuth: g,
    onBeforeMcpAuthenticate: _,
    hasError: k,
    showPrApprovalControl: x
  }, e[0] = k, e[1] = u, e[2] = b, e[3] = g, e[4] = _, e[5] = s, e[6] = m, e[7] = x, e[8] = a, e[9] = p, e[10] = l, e[11] = R) : R = e[11];
  const M = R;
  switch (I) {
    case "prComment":
      {
        let P;
        return e[12] !== M ? (P = w$e(znn, {
          ...M
        }), e[12] = M, e[13] = P) : P = e[13], P;
      }
    case "slack":
      {
        let P;
        return e[14] !== E || e[15] !== M || e[16] !== C ? (P = w$e(Bnn, {
          ...M,
          slackConversations: C,
          SlackConversationPicker: E
        }), e[14] = E, e[15] = M, e[16] = C, e[17] = P) : P = e[17], P;
      }
    case "microsoftTeams":
      {
        let P;
        return e[18] !== A || e[19] !== M ? (P = w$e(Onn, {
          ...M,
          MicrosoftTeamsChannelPicker: A
        }), e[18] = A, e[19] = M, e[20] = P) : P = e[20], P;
      }
    case "mcp":
      {
        let P;
        return e[21] !== $ || e[22] !== M ? (P = $ !== void 0 ? w$e($, {
          ...M
        }) : null, e[21] = $, e[22] = M, e[23] = P) : P = e[23], P;
      }
    case "gitPr":
    case "requestReviewers":
    case "readSlack":
    case "readMicrosoftTeams":
      return null;
    default:
      return null;
  }
}
i(C0e, "ActionFormRenderer"), Li();
var YLi = {
  base: {
    kMwMTN: "ui-4b2ntj",
    kGuDYH: "ui-1j6dyjg",
    kLWn49: "ui-1xxsxie",
    $$css: !0
  }
};
function Bti() {
  return YLi.base;
}
i(Bti, "automationsMcpActionFormOwnerHintStyleForProps");
function qti(r) {
  const e = U_i(14),
    {
      state: a,
      status: s,
      isOwner: l,
      mcpAuthMode: u,
      isTeamScoped: p,
      serviceAccountId: m,
      mcpServerNeedsAuth: b,
      isAuthenticating: g,
      isLoggingOut: _,
      onAuthenticate: k,
      onLogout: x,
      buttonSize: C
    } = r,
    E = C === void 0 ? "md" : C;
  if (a.action.kind !== "mcp") return null;
  const A = a.action.server;
  if (A === void 0 || A.name === "" || u === "creator_user") return null;
  const $ = b === !0 || s.needsAuth,
    I = !$ && s.isHttpServer && (s.isOnline || s.isError) && l && (p !== !0 || m !== void 0);
  let R;
  e[0] !== E || e[1] !== g || e[2] !== l || e[3] !== $ || e[4] !== k ? (R = $ && (l ? AAt($a, {
    variant: "primary",
    tone: "monochrome",
    size: E,
    className: Ne({
      rootClass: "ui-automations-row-button",
      stylexStyles: qC(),
      className: "automations-row-button"
    }).className,
    onClick: k,
    disabled: g,
    children: g ? "..." : "Authenticate"
  }) : AAt("span", {
    className: Ne({
      rootClass: "ui-automations-mcp-action-form__owner-hint",
      stylexStyles: Bti(),
      className: "automations-mcp-action-form__owner-hint"
    }).className,
    children: "Owner must authenticate"
  })), e[0] = E, e[1] = g, e[2] = l, e[3] = $, e[4] = k, e[5] = R) : R = e[5];
  let M;
  e[6] !== E || e[7] !== _ || e[8] !== x || e[9] !== I ? (M = I && AAt($a, {
    variant: "outline",
    size: E,
    className: Ne({
      rootClass: "ui-automations-row-button",
      stylexStyles: qC(),
      className: "automations-row-button"
    }).className,
    onClick: x,
    disabled: _,
    children: _ ? "..." : "Disconnect"
  }), e[6] = E, e[7] = _, e[8] = x, e[9] = I, e[10] = M) : M = e[10];
  let P;
  return e[11] !== R || e[12] !== M ? (P = W_i(G_i, {
    children: [R, M]
  }), e[11] = R, e[12] = M, e[13] = P) : P = e[13], P;
}
i(qti, "McpActionForm"), Aa(), Li();
function Uti({
  availableServers: r,
  serverName: e,
  serverId: a,
  isTeamScoped: s
}) {
  if (a !== void 0) {
    const p = r.find(m => String(m.id) === a);
    if (p !== void 0) return p;
  }
  const l = e.toLowerCase(),
    u = r.filter(p => p.name.toLowerCase() === l);
  if (u.length !== 0) {
    if (u.length === 1) return u[0];
    if (s === !0) {
      const p = u.filter(m => m.isTeamServer);
      if (p.length > 0) return p[0];
    }
    if (s === !1) {
      const p = u.filter(m => !m.isTeamServer);
      if (p.length > 0) return p[0];
    }
    return u[0];
  }
}
i(Uti, "resolveMcpServerStatusTarget");
function qnn(r) {
  if (r === void 0 || r === "") return "Failing";
  const e = r.toLowerCase();
  return e.includes("unable to reach") || e.includes("econnrefused") || e.includes("fetch failed") ? "Connection Failed" : e.includes("timeout") || e.includes("timed out") ? "Timed Out" : e.includes("401") || e.includes("unauthorized") ? "Unauthorized" : e.includes("403") || e.includes("forbidden") ? "Forbidden" : e.includes("404") || e.includes("not found") ? "Not Found" : e.includes("500") || e.includes("internal server") ? "Server Error" : "Failing";
}
i(qnn, "getHumanReadableMcpError");
var JLi = {
  base: {
    k1xSpc: "ui-3nfvp2",
    kGNEyG: "ui-6s0dn4",
    kLKAdn: "ui-493x5y",
    kpe85a: "ui-1yxiud8",
    kGO01o: "ui-b6dno7",
    kE3dHu: "ui-yab65l",
    kaIpWk: "ui-1i4c3av",
    kGuDYH: "ui-fifm61",
    kLWn49: "ui-1d3mw78",
    kMwMTN: "ui-jz5xfr",
    kWkggS: "ui-1ooyhqb",
    kkrTdU: "ui-t0e3qv",
    $$css: !0
  }
};
function Gti() {
  return JLi.base;
}
i(Gti, "automationsMcpStatusBadgeErrorStyleForProps");
var QLi = {
  base: {
    kmuXW: "ui-2lah0s",
    kKVMdj: "ui-1cpg8ea",
    k44tkh: "ui-1q3qbx4",
    kyAemX: "ui-1esw782",
    ko0y90: "ui-a4qsjk",
    kMwMTN: "ui-4b2ntj",
    $$css: !0
  }
};
function Wti() {
  return QLi.base;
}
i(Wti, "automationsMcpStatusBadgeSpinnerStyleForProps");
function Hti(r) {
  const e = H_i(12),
    {
      status: a
    } = r;
  if (a.isChecking) {
    let s;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
      rootClass: "ui-automations-mcp-status-badge__spinner",
      stylexStyles: Wti(),
      className: "automations-mcp-status-badge__spinner"
    }), e[0] = s) : s = e[0];
    let l;
    return e[1] !== s.className ? (l = TAt(Mn, {
      name: "loading",
      size: "sm",
      className: s.className
    }), e[1] = s.className, e[2] = l) : l = e[2], l;
  }
  if (a.isHttpServer && a.isError) {
    const s = a.httpStatus?.error;
    let l;
    e[3] !== s ? (l = qnn(s), e[3] = s, e[4] = l) : l = e[4];
    const u = l,
      p = a.httpStatus?.error ?? "Error";
    let m;
    e[5] === Symbol.for("react.memo_cache_sentinel") ? (m = Ne({
      rootClass: "ui-automations-mcp-status-badge__error",
      stylexStyles: Gti(),
      className: "automations-mcp-status-badge__error"
    }), e[5] = m) : m = e[5];
    let b;
    e[6] !== u || e[7] !== m.className ? (b = TAt("span", {
      className: m.className,
      children: u
    }), e[6] = u, e[7] = m.className, e[8] = b) : b = e[8];
    let g;
    return e[9] !== p || e[10] !== b ? (g = TAt(hm, {
      content: p,
      placement: "top",
      openDelay: 200,
      children: b
    }), e[9] = p, e[10] = b, e[11] = g) : g = e[11], g;
  }
  return null;
}
i(Hti, "McpStatusBadge");
var Vti = "md",
  eDi = "min(340px, calc(100vh - 14rem))",
  Fee = 240,
  tDi = 180;
function Zti(r) {
  if (r === "*") return new Set([0, 1, 2, 3, 4, 5, 6]);
  const e = new Set();
  for (const a of r.split(",")) {
    const s = /^(\d)(?:-(\d))?$/.exec(a);
    if (s === null) return;
    const l = Number(s[1]),
      u = Number(s[2] ?? s[1]);
    if (l > 7 || u > 7 || l > u) return;
    for (let p = l; p <= u; p += 1) e.add(p === 7 ? 0 : p);
  }
  return e.size > 0 ? e : void 0;
}
i(Zti, "parseCronDayOfWeekSelection");
function Kti(r) {
  if (r.size === 5 && [1, 2, 3, 4, 5].every(l => r.has(l))) return "weekdays";
  const e = [...r].sort((l, u) => l - u),
    a = e.map(l => `${ej[l]}s`),
    s = e.every((l, u) => {
      const p = e[u - 1];
      return p === void 0 || l === p + 1;
    });
  return e.length > 2 && s ? `${a[0]}\u2013${a.at(-1)}` : new Intl.ListFormat("en-US").format(a);
}
i(Kti, "describeEnglishWeekdays");
function Rze(r, e = {}) {
  const a = r.trim().split(/\s+/);
  if (a.length !== 5) return "on a custom schedule";
  const [s, l, u, p, m] = a,
    b = e.referenceDate ?? new Date(),
    g = /^\*\/([1-9]\d?)$/.exec(s),
    _ = g === null ? void 0 : Number(g[1]);
  if (_ !== void 0 && _ <= 59 && l === "*" && u === "*" && p === "*" && m === "*") return _ === 1 ? "every minute" : `every ${_} minutes`;
  const k = /^\d{1,2}$/.test(s) ? Number(s) : -1;
  if (Number.isInteger(k) && k >= 0 && k <= 59 && l === "*" && u === "*" && p === "*" && m === "*") return "every hour";
  const x = /^\d{1,2}$/.test(l) ? Number(l) : -1,
    C = Zti(m);
  if (!Number.isInteger(k) || k < 0 || k > 59 || !Number.isInteger(x) || x < 0 || x > 23 || u !== "*" || p !== "*" || C === void 0) return "on a custom schedule";
  const E = kKt(r, {
    count: C.size,
    from: b
  });
  if (E.length !== C.size) return "on a custom schedule";
  let A, $;
  try {
    const j = e.timeZone === void 0 ? {} : {
      timeZone: e.timeZone
    };
    A = new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      ...j
    }), $ = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      ...j
    });
  } catch {
    return "on a custom schedule";
  }
  const I = E.map(j => {
    const L = $.format(j);
    return {
      day: ej.indexOf(L),
      time: A.format(j)
    };
  });
  if (I.some(j => j.day === -1)) return "on a custom schedule";
  const R = new Set(I.map(j => j.time)),
    M = new Set(I.map(j => j.day));
  if (R.size !== 1 || M.size !== C.size) {
    const j = I[0];
    return j === void 0 ? "on a custom schedule" : `next on ${ej[j.day]} at ${j.time}`;
  }
  const [P] = R;
  return P === void 0 ? "on a custom schedule" : M.size === 7 ? `every day at ${P}` : `on ${Kti(M)} at ${P}`;
}
i(Rze, "describeUtcCronSchedule"), Li();
var nDi = {
  base: {
    kLKAdn: "ui-1t8xvyj",
    kGO01o: "ui-zofaqt",
    $$css: !0
  }
};
function Unn() {
  return nDi.base;
}
i(Unn, "customerEvalDetailContentStyleForProps");
var rDi = {
  base: {
    k1xSpc: "ui-78zum5",
    kXwgrk: "ui-dt5ytf",
    kOIVth: "ui-1jlwbde",
    $$css: !0
  }
};
function Gnn() {
  return rDi.base;
}
i(Gnn, "customerEvalDetailFormStackStyleForProps");
function Wnn(r) {
  const e = IYn(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-customer-evals-content-container",
    stylexStyles: [aXt(), Unn()],
    className: "automations-content-container customer-evals-detail-content"
  }), e[0] = s) : s = e[0];
  let l;
  return e[1] !== a ? (l = NYn("div", {
    className: s.className,
    children: a
  }), e[1] = a, e[2] = l) : l = e[2], l;
}
i(Wnn, "CustomerEvalDetailFrame");
function Hnn(r) {
  const e = IYn(3),
    {
      children: a
    } = r;
  let s;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (s = Ne({
    rootClass: "ui-customer-evals-detail-form-stack",
    stylexStyles: Gnn(),
    className: "customer-evals-detail-form-stack"
  }), e[0] = s) : s = e[0];
  let l;
  return e[1] !== a ? (l = NYn("div", {
    className: s.className,
    children: a
  }), e[1] = a, e[2] = l) : l = e[2], l;
}
i(Hnn, "CustomerEvalDetailFormStack");
var Xti = "tool_call_count",
  iDi = {
    clientKey: "default-task-completion",
    name: "task_completion",
    min: "0",
    max: "1",
    prompt: "Score whether the automation completed the requested task."
  },
  aDi = {
    name: "Task completion eval",
    description: "",
    targetKind: "automation",
    automationId: "",
    createdByUserIds: [],
    environmentPublicIds: [],
    schedule: {
      enabled: !1,
      cron: "0 9 * * *"
    },
    judgedMetrics: [iDi],
    staticMetrics: []
  },
  S0e = [{
    id: Xti,
    label: "Tool call count",
    description: "Counts tool calls made by the agent during the run."
  }],
  Mze = [{
    id: "automation",
    label: "Automation"
  }, {
    id: "created_by_users",
    label: "Created by users"
  }],
  oDi = [{
    type: "off",
    label: "Off"
  }, {
    type: "every-hour",
    label: "Hourly",
    cron: "0 * * * *"
  }, {
    type: "every-day",
    label: "Daily",
    cron: "0 9 * * *"
  }, {
    type: "every-week",
    label: "Weekly",
    cron: "0 9 * * 1"
  }, {
    type: "custom",
    label: "Custom",
    cron: "0 1 1 * *"
  }],
  E0e = {
    stack: {
      k1xSpc: "ui-78zum5",
      kXwgrk: "ui-dt5ytf",
      kOIVth: "ui-1jlwbde",
      kzqmXN: "ui-h8yej3",
      k7Eaqz: "ui-euugli",
      $$css: !0
    }
  };
function Yti() {
  return typeof crypto < "u" && "randomUUID" in crypto ? crypto.randomUUID() : `metric-${Date.now()}`;
}
i(Yti, "nextMetricKey");
function Oee(r, e) {
  return r.find(a => a.id === e) ?? {
    id: e,
    label: e
  };
}
i(Oee, "optionById");
function zee(r, e) {
  return r.some(a => a.id === e);
}
i(zee, "hasCatalogOption");
function Jti(r) {
  return r === "automation" || r === "created_by_users";
}
i(Jti, "isCustomerEvalTargetKind");
function Qti(r) {
  return r.enabled ? Pq(r.cron) : "off";
}
i(Qti, "activeSchedulePreset");
function eni(r) {
  return r.enabled ? Rze(r.cron) : "Not scheduled";
}
i(eni, "scheduleSummary");
function tni(r) {
  const e = $At(29),
    {
      draft: a,
      readOnly: s,
      onChange: l
    } = r;
  let u;
  e[0] !== a.schedule ? (u = Qti(a.schedule), e[0] = a.schedule, e[1] = u) : u = e[1];
  const p = u;
  if (s) {
    const C = a.schedule.enabled ? "secondary" : "tertiary";
    let E;
    e[2] !== a.schedule ? (E = eni(a.schedule), e[2] = a.schedule, e[3] = E) : E = e[3];
    let A;
    e[4] !== C || e[5] !== E ? (A = Ea(xo, {
      color: C,
      size: "md",
      children: E
    }), e[4] = C, e[5] = E, e[6] = A) : A = e[6];
    let $;
    e[7] !== a.schedule.cron || e[8] !== a.schedule.enabled ? ($ = a.schedule.enabled ? Fu(xo, {
      color: "tertiary",
      size: "sm",
      children: ["Cron: ", a.schedule.cron, " (UTC)"]
    }) : null, e[7] = a.schedule.cron, e[8] = a.schedule.enabled, e[9] = $) : $ = e[9];
    let I;
    return e[10] !== A || e[11] !== $ ? (I = Fu("div", {
      className: "ui-78zum5 ui-dt5ytf ui-11twubx ui-h8yej3 ui-euugli",
      children: [A, $]
    }), e[10] = A, e[11] = $, e[12] = I) : I = e[12], I;
  }
  let m;
  e[13] !== a || e[14] !== l ? (m = i(C => {
    l({
      ...a,
      schedule: C
    });
  }, "t2"), e[13] = a, e[14] = l, e[15] = m) : m = e[15];
  const b = m;
  let g;
  e[16] !== b || e[17] !== a.schedule || e[18] !== p ? (g = oDi.map(C => Ea($a, {
    onClick: () => {
      if (C.type === "off") {
        b({
          ...a.schedule,
          enabled: !1
        });
        return;
      }
      b({
        enabled: !0,
        cron: C.cron ?? a.schedule.cron
      });
    },
    pressed: p === C.type,
    size: "md",
    variant: p === C.type ? "primary" : "outline",
    children: C.label
  }, C.type)), e[16] = b, e[17] = a.schedule, e[18] = p, e[19] = g) : g = e[19];
  let _;
  e[20] !== g ? (_ = Ea("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1a02dak ui-ehausa ui-h8yej3",
    children: g
  }), e[20] = g, e[21] = _) : _ = e[21];
  let k;
  e[22] !== b || e[23] !== a.schedule.cron || e[24] !== a.schedule.enabled ? (k = a.schedule.enabled ? Fu("div", {
    className: "ui-78zum5 ui-6s0dn4 ui-1a02dak ui-ehausa ui-h8yej3 ui-euugli",
    children: [Ea(xo, {
      color: "secondary",
      size: "md",
      children: "Runs"
    }), Ea(nOe, {
      expression: a.schedule.cron,
      onExpressionChange: C => {
        b({
          enabled: !0,
          cron: C
        });
      }
    }), Fu(xo, {
      color: "tertiary",
      size: "sm",
      children: ["Cron: ", a.schedule.cron, " (UTC)"]
    })]
  }) : null, e[22] = b, e[23] = a.schedule.cron, e[24] = a.schedule.enabled, e[25] = k) : k = e[25];
  let x;
  return e[26] !== _ || e[27] !== k ? (x = Fu("div", {
    className: "ui-78zum5 ui-dt5ytf ui-1oot3zn ui-h8yej3 ui-euugli",
    children: [_, k]
  }), e[26] = _, e[27] = k, e[28] = x) : x = e[28], x;
}
i(tni, "CustomerEvalScheduleControls");
function Bee(r, e, a, s) {
  if (s && r.length === 0 && e.length === 0) return "Loading\u2026";
  if (e.length === 0) return a;
  const l = e.map(u => Oee(r, u).label);
  return l.length === 1 ? l[0] ?? a : `${l.length} selected`;
}
i(Bee, "optionLabel");
function qee(r) {
  const e = $At(5),
    {
      label: a,
      disabled: s
    } = r;
  let l;
  e[0] !== a ? (l = Ea("span", {
    className: "ui-h8yej3 ui-euugli",
    children: a
  }), e[0] = a, e[1] = l) : l = e[1];
  let u;
  return e[2] !== s || e[3] !== l ? (u = Ea("div", {
    className: "ui-h8yej3 ui-euugli",
    children: Ea(mn.Trigger, {
      children: Ea($a, {
        align: "left",
        disabled: s,
        fullWidth: !0,
        size: "md",
        variant: "outline",
        children: l
      })
    })
  }), e[2] = s, e[3] = l, e[4] = u) : u = e[4], u;
}
i(qee, "FullWidthPickerTrigger");