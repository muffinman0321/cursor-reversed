function sJt(r, e) {
  return r.channels.includes(e) ? x8(r.channels, r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  }) : x8([...r.channels, e], r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(sJt, "addSlackChannel");
function cJt(r, e) {
  return x8(r.channels.filter(a => a !== e), r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(cJt, "removeSlackChannel");
function lJt(r, e) {
  return x8(r.channels, e, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(lJt, "updateSlackMessageContains");
function uJt(r, e) {
  return x8(r.channels, r.messageContains, {
    messageContainsIsRegex: e,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(uJt, "updateSlackMessageContainsIsRegex");
function dJt(r, e) {
  return x8(r.channels, r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: e,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(dJt, "updateSlackBlockUnauthenticated");
function GWr(r, e) {
  return x8(r.channels, r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: e,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(GWr, "updateSlackTopLevelOnly");
function pee(r) {
  return {
    kind: "slackReactionAdded",
    channels: r.channels,
    emojiName: r.emojiName,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    onlyOwnerReactions: !1
  };
}
i(pee, "makeSlackReactionAddedTrigger");
function WWr(r, e) {
  return r.channels.includes(e) ? pee(r) : pee({
    ...r,
    channels: [...r.channels, e]
  });
}
i(WWr, "addSlackReactionAddedChannel");
function HWr(r, e) {
  return pee({
    ...r,
    channels: r.channels.filter(a => a !== e)
  });
}
i(HWr, "removeSlackReactionAddedChannel");
function VWr(r, e) {
  return pee({
    ...r,
    emojiName: e
  });
}
i(VWr, "updateSlackReactionAddedEmojiName");
function ZWr(r, e) {
  return pee({
    ...r,
    blockUnauthenticatedSlackUsers: e
  });
}
i(ZWr, "updateSlackReactionAddedBlockUnauthenticated");
function KWr(r) {
  return {
    kind: "microsoftTeamsMessage",
    tenantId: r.tenantId,
    teamIds: r.teamIds,
    channelIds: r.channelIds,
    messageContains: r.messageContains,
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedTeamsUsers: r.blockUnauthenticatedTeamsUsers
  };
}
i(KWr, "makeMicrosoftTeamsTrigger");
function mee(r, e) {
  return KWr({
    ...r,
    ...e
  });
}
i(mee, "updateMicrosoftTeamsTrigger");
function YFe(r, e) {
  const a = {
    ...r,
    ...e
  };
  return {
    kind: "microsoftTeamsChannelCreated",
    tenantId: a.tenantId,
    teamIds: a.teamIds,
    channelNameContains: a.channelNameContains
  };
}
i(YFe, "updateMicrosoftTeamsChannelCreatedTrigger");
function pJt(r, e) {
  return x8(r.channels, r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: e,
    slackCompletionCustomEmoji: r.slackCompletionCustomEmoji
  });
}
i(pJt, "updateSlackCompletionMode");
function mJt(r, e) {
  return x8(r.channels, r.messageContains, {
    messageContainsIsRegex: r.messageContainsIsRegex,
    blockUnauthenticatedSlackUsers: r.blockUnauthenticatedSlackUsers,
    topLevelOnly: r.topLevelOnly,
    slackCompletionModeUi: r.slackCompletionModeUi,
    slackCompletionCustomEmoji: e
  });
}
i(mJt, "updateSlackCompletionCustomEmoji");
function fJt(r, e) {
  return {
    kind: "slackChannelCreated",
    channelNameContains: e
  };
}
i(fJt, "updateSlackChannelCreatedNameContains");
function JFe(r, e, a) {
  return {
    kind: "linear",
    event: r,
    projectIds: e,
    teamIds: a
  };
}
i(JFe, "makeLinearTrigger");
function fee(r, e, a, s) {
  const l = typeof a == "function" ? a(e.projectIds) : a,
    u = s?.clearOppositeScope ? [] : e.teamIds,
    p = r.kind === "linear" ? r.event : {
      kind: "unrecognized"
    };
  return JFe(p, l, u);
}
i(fee, "updateLinearProjects");
function QFe(r, e, a, s) {
  const l = typeof a == "function" ? a(e.teamIds) : a,
    u = s?.clearOppositeScope ? [] : e.projectIds,
    p = r.kind === "linear" ? r.event : {
      kind: "unrecognized"
    };
  return JFe(p, u, l);
}
i(QFe, "updateLinearTeams");
function eOe(r, e, a) {
  const s = typeof a == "function" ? a(e.statusIds) : a;
  return r.kind !== "linear" || r.event.kind !== "statusChanged" ? r : JFe({
    kind: "statusChanged",
    statusIds: s
  }, e.projectIds, e.teamIds);
}
i(eOe, "updateLinearStatuses");
function C8(r) {
  const e = y0i(13),
    {
      trigger: a,
      userAllowlist: s,
      currentUserGithubUsername: l,
      githubUserSuggestions: u,
      isLoadingGithubUsers: p,
      onEngageGithubUserSuggestions: m,
      onUpdate: b,
      label: g
    } = r;
  let _;
  e[0] !== u ? (_ = u === void 0 ? [] : u, e[0] = u, e[1] = _) : _ = e[1];
  const k = _,
    x = p === void 0 ? !1 : p;
  let C;
  e[2] !== b || e[3] !== a ? (C = i($ => b(JYt(a, $)), "t4"), e[2] = b, e[3] = a, e[4] = C) : C = e[4];
  const E = g ?? "by";
  let A;
  return e[5] !== l || e[6] !== k || e[7] !== x || e[8] !== m || e[9] !== C || e[10] !== E || e[11] !== s ? (A = w0i(dee, {
    allowlist: s,
    currentUserGithubUsername: l,
    githubUserSuggestions: k,
    isLoadingGithubUsers: x,
    onEngageGithubUserSuggestions: m,
    onUpdate: C,
    prefixLabel: E,
    allLabel: "Anyone"
  }), e[5] = l, e[6] = k, e[7] = x, e[8] = m, e[9] = C, e[10] = E, e[11] = s, e[12] = A) : A = e[12], A;
}
i(C8, "InlineAuthorSelect");
var XWr = Array.from({
    length: 24
  }, (r, e) => e),
  ARi = 3,
  TRi = 360 * 60 * 1e3;
function hJt(r, e) {
  const a = Vpe(8),
    [s, l] = LEt(YWr);
  let u;
  a[0] !== e || a[1] !== r || a[2] !== s ? (u = kKt(r, {
    count: e,
    from: s
  }), a[0] = e, a[1] = r, a[2] = s, a[3] = u) : u = a[3];
  const p = u;
  let m;
  a[4] !== p[0] ? (m = i(() => {
    const g = p[0];
    if (g === void 0) return;
    const _ = g.getTime() - Date.now(),
      k = _ <= 0 ? 0 : Math.min(_ + 500, TRi),
      x = setTimeout(() => l(new Date()), k);
    return () => clearTimeout(x);
  }, "t1"), a[4] = p[0], a[5] = m) : m = a[5];
  let b;
  return a[6] !== p ? (b = [p], a[6] = p, a[7] = b) : b = a[7], _0i(m, b), p;
}
i(hJt, "useNextRunTimes");
function YWr() {
  return new Date();
}
i(YWr, "_temp");
function gJt(r) {
  const e = Vpe(4),
    {
      run: a
    } = r;
  if (a === void 0) return null;
  let s;
  e[0] !== a ? (s = xKt(a), e[0] = a, e[1] = s) : s = e[1];
  let l;
  return e[2] !== s ? (l = vS(xo, {
    size: "md",
    color: "tertiary",
    "data-testid": "cron-next-run-preview",
    children: ["Next run ", s]
  }), e[2] = s, e[3] = l) : l = e[3], l;
}
i(gJt, "NextRunLabel");
function tOe(r) {
  const e = Vpe(2),
    {
      expression: a
    } = r,
    s = hJt(a, 1);
  let l;
  return e[0] !== s[0] ? (l = Gm(gJt, {
    run: s[0]
  }), e[0] = s[0], e[1] = l) : l = e[1], l;
}
i(tOe, "NextRunPreview");
function nOe(r) {
  const e = Vpe(52),
    {
      expression: a,
      onExpressionChange: s
    } = r;
  let l;
  e[0] !== a ? (l = _Kt(a), e[0] = a, e[1] = l) : l = e[1];
  const u = l,
    p = Pq(a);
  if (p === "every-hour") {
    let m;
    return e[2] !== a ? (m = Gm(tOe, {
      expression: a
    }), e[2] = a, e[3] = m) : m = e[3], m;
  }
  if (p === "every-day") {
    let m;
    e[4] === Symbol.for("react.memo_cache_sentinel") ? (m = Gm(oc, {
      children: "at"
    }), e[4] = m) : m = e[4];
    let b;
    e[5] !== u.dailyHourLocal ? (b = u.dailyHourLocal.toString().padStart(2, "0"), e[5] = u.dailyHourLocal, e[6] = b) : b = e[6];
    let g;
    e[7] !== u.dailyMinuteLocal ? (g = u.dailyMinuteLocal.toString().padStart(2, "0"), e[7] = u.dailyMinuteLocal, e[8] = g) : g = e[8];
    const _ = `${b}:${g}`;
    let k;
    e[9] !== s || e[10] !== u.custom ? (k = XWr.map($ => vS(rg.Item, {
      onSelect: () => {
        s(tj("every-day", $, 0, 1, 9, u.custom));
      },
      children: [$.toString().padStart(2, "0"), ":00"]
    }, $)), e[9] = s, e[10] = u.custom, e[11] = k) : k = e[11];
    let x;
    e[12] !== _ || e[13] !== k ? (x = Gm(rg, {
      label: _,
      children: k
    }), e[12] = _, e[13] = k, e[14] = x) : x = e[14];
    let C;
    e[15] === Symbol.for("react.memo_cache_sentinel") ? (C = Gm(oc, {
      children: VC()
    }), e[15] = C) : C = e[15];
    let E;
    e[16] !== a ? (E = Gm(tOe, {
      expression: a
    }), e[16] = a, e[17] = E) : E = e[17];
    let A;
    return e[18] !== x || e[19] !== E ? (A = vS(DEt, {
      children: [m, x, C, E]
    }), e[18] = x, e[19] = E, e[20] = A) : A = e[20], A;
  }
  if (p === "every-week") {
    const m = ej[u.weeklyDay] ?? "Unknown",
      b = u.custom.minute;
    let g;
    e[21] !== u.weeklyHourLocal ? (g = u.weeklyHourLocal.toString().padStart(2, "0"), e[21] = u.weeklyHourLocal, e[22] = g) : g = e[22];
    let _;
    e[23] !== b ? (_ = b.toString().padStart(2, "0"), e[23] = b, e[24] = _) : _ = e[24];
    const k = `${g}:${_}`;
    let x;
    e[25] === Symbol.for("react.memo_cache_sentinel") ? (x = Gm(oc, {
      children: "on"
    }), e[25] = x) : x = e[25];
    let C;
    e[26] !== s || e[27] !== u.custom || e[28] !== u.weeklyHourLocal || e[29] !== b ? (C = ej.map((j, L) => Gm(rg.Item, {
      onSelect: () => {
        s(tj("every-week", 9, 0, L, u.weeklyHourLocal, {
          ...u.custom,
          mode: "weekly",
          minute: b,
          hourLocal: u.weeklyHourLocal,
          dayOfWeek: L
        }));
      },
      children: j
    }, j)), e[26] = s, e[27] = u.custom, e[28] = u.weeklyHourLocal, e[29] = b, e[30] = C) : C = e[30];
    let E;
    e[31] !== m || e[32] !== C ? (E = Gm(rg, {
      label: m,
      children: C
    }), e[31] = m, e[32] = C, e[33] = E) : E = e[33];
    let A;
    e[34] === Symbol.for("react.memo_cache_sentinel") ? (A = Gm(oc, {
      children: "at"
    }), e[34] = A) : A = e[34];
    let $;
    e[35] !== s || e[36] !== u.custom || e[37] !== u.weeklyDay ? ($ = XWr.map(j => vS(rg.Item, {
      onSelect: () => {
        s(tj("every-week", 9, 0, u.weeklyDay, j, {
          ...u.custom,
          mode: "weekly",
          minute: 0,
          hourLocal: j,
          dayOfWeek: u.weeklyDay
        }));
      },
      children: [j.toString().padStart(2, "0"), ":00"]
    }, j)), e[35] = s, e[36] = u.custom, e[37] = u.weeklyDay, e[38] = $) : $ = e[38];
    let I;
    e[39] !== $ || e[40] !== k ? (I = Gm(rg, {
      label: k,
      children: $
    }), e[39] = $, e[40] = k, e[41] = I) : I = e[41];
    let R;
    e[42] === Symbol.for("react.memo_cache_sentinel") ? (R = Gm(oc, {
      children: VC()
    }), e[42] = R) : R = e[42];
    let M;
    e[43] !== a ? (M = Gm(tOe, {
      expression: a
    }), e[43] = a, e[44] = M) : M = e[44];
    let P;
    return e[45] !== M || e[46] !== E || e[47] !== I ? (P = vS(DEt, {
      children: [x, E, A, I, R, M]
    }), e[45] = M, e[46] = E, e[47] = I, e[48] = P) : P = e[48], P;
  }
  if (p === "custom") {
    let m;
    return e[49] !== a || e[50] !== s ? (m = Gm(JWr, {
      expression: a,
      onExpressionChange: s
    }), e[49] = a, e[50] = s, e[51] = m) : m = e[51], m;
  }
  return null;
}
i(nOe, "InlineCronConfig");
function JWr(r) {
  const e = Vpe(40),
    {
      expression: a,
      onExpressionChange: s
    } = r,
    [l, u] = LEt(a),
    [p, m] = LEt(!1);
  let b;
  e[0] !== l ? (b = u1e(l), e[0] = l, e[1] = b) : b = e[1];
  const g = b,
    _ = g !== void 0,
    k = hJt(_ ? "" : l, ARi);
  let x;
  e[2] !== l || e[3] !== a || e[4] !== _ || e[5] !== s ? (x = i(() => {
    if (_) return !1;
    const Z = l.trim();
    return Z !== a && s(Z), !0;
  }, "t2"), e[2] = l, e[3] = a, e[4] = _, e[5] = s, e[6] = x) : x = e[6];
  const C = x;
  let E;
  e[7] !== a || e[8] !== C ? (E = i(Z => {
    if (Z) {
      u(a), m(!0);
      return;
    }
    C() && m(!1);
  }, "t3"), e[7] = a, e[8] = C, e[9] = E) : E = e[9];
  const A = E;
  let $;
  e[10] !== a ? ($ = Gm(ln.Trigger, {
    children: Gm(Rs, {
      label: a
    })
  }), e[10] = a, e[11] = $) : $ = e[11];
  let I;
  e[12] !== C ? (I = i(() => {
    C() && m(!1);
  }, "t5"), e[12] = C, e[13] = I) : I = e[13];
  let R;
  e[14] !== l || e[15] !== _ || e[16] !== I ? (R = Gm(ln.Input, {
    value: l,
    onChange: u,
    onSubmit: I,
    placeholder: "0 * * * *",
    "aria-label": "Cron expression",
    "aria-invalid": _
  }), e[14] = l, e[15] = _, e[16] = I, e[17] = R) : R = e[17];
  const M = _ ? "red" : "quaternary",
    P = _ ? g : "5-7 fields or @daily/@hourly";
  let j;
  e[18] !== M || e[19] !== P ? (j = Gm("div", {
    "data-component": "cron-menu-supporting-text",
    className: "ui-9f619 ui-h8yej3 ui-1yraood ui-1jpuwqu",
    children: Gm(xo, {
      size: "xs",
      color: M,
      children: P
    })
  }), e[18] = M, e[19] = P, e[20] = j) : j = e[20];
  let L;
  e[21] !== R || e[22] !== j ? (L = vS(ln.Section, {
    title: "Cron expression (UTC)",
    children: [R, j]
  }), e[21] = R, e[22] = j, e[23] = L) : L = e[23];
  let z;
  e[24] !== _ || e[25] !== k ? (z = !_ && Gm("div", {
    "data-component": "cron-menu-run-preview",
    className: "ui-9f619 ui-h8yej3 ui-f6zju3 ui-1yraood ui-cnij5n ui-1jpuwqu",
    children: k.length > 0 ? vS("div", {
      "data-testid": "cron-next-runs-list",
      children: [k.map(QWr), Gm(xo, {
        size: "xs",
        color: "quaternary",
        as: "div",
        children: "\u2026"
      })]
    }) : Gm(xo, {
      size: "xs",
      color: "quaternary",
      children: "No upcoming runs to preview for this expression."
    })
  }), e[24] = _, e[25] = k, e[26] = z) : z = e[26];
  let B;
  e[27] !== L || e[28] !== z ? (B = vS(ln.Content, {
    "aria-label": "Cron expression editor",
    children: [L, z]
  }), e[27] = L, e[28] = z, e[29] = B) : B = e[29];
  let F;
  e[30] !== A || e[31] !== p || e[32] !== B || e[33] !== $ ? (F = vS(ln, {
    open: p,
    onOpenChange: A,
    children: [$, B]
  }), e[30] = A, e[31] = p, e[32] = B, e[33] = $, e[34] = F) : F = e[34];
  let q;
  e[35] !== k[0] ? (q = Gm(gJt, {
    run: k[0]
  }), e[35] = k[0], e[36] = q) : q = e[36];
  let H;
  return e[37] !== F || e[38] !== q ? (H = vS(DEt, {
    children: [F, q]
  }), e[37] = F, e[38] = q, e[39] = H) : H = e[39], H;
}
i(JWr, "InlineCronCustomEditor");
function QWr(r) {
  return Gm(xo, {
    size: "xs",
    color: "tertiary",
    as: "div",
    children: xKt(r)
  }, r.toISOString());
}
i(QWr, "_temp2"), Li();
var $Ri = {
    base: {
      k1xSpc: "ui-3nfvp2",
      $$css: !0
    }
  },
  IRi = {
    failure: "On Failure",
    success: "On Success",
    any: "On Any Completion"
  };
function bJt(r) {
  const e = v0i(83),
    {
      trigger: a,
      data: s,
      allRepos: l,
      currentUserGithubUsername: u,
      githubUserSuggestions: p,
      isLoadingGithubUsers: m,
      onEngageGithubUserSuggestions: b,
      onUpdate: g,
      includeTeamOwnedRepos: _,
      isTeamAdmin: k,
      teamScopeOnly: x,
      hasError: C,
      RepositoryDropdown: E,
      BranchDropdown: A
    } = r;
  let $;
  e[0] !== l ? ($ = l === void 0 ? [] : l, e[0] = l, e[1] = $) : $ = e[1];
  const I = $;
  let R;
  e[2] !== p ? (R = p === void 0 ? [] : p, e[2] = p, e[3] = R) : R = e[3];
  const M = R,
    P = m === void 0 ? !1 : m,
    j = C === void 0 ? !1 : C;
  let L;
  e[4] !== s.repos[0] || e[5] !== s.repos.length ? (L = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? Yy(s.repos[0]) : `${s.repos.length} repos`, e[4] = s.repos[0], e[5] = s.repos.length, e[6] = L) : L = e[6];
  const z = L;
  let B;
  e[7] !== s.repos ? (B = s.repos.length === 0 ? "" : s.repos.length === 1 ? s.repos[0] : s.repos.join(", "), e[7] = s.repos, e[8] = B) : B = e[8];
  const F = B,
    q = s.condition !== void 0 ? IRi[s.condition] : "On Any Completion",
    H = s.branch !== "",
    Z = x0i("main");
  let V, K;
  e[9] !== s.branch ? (K = i(() => {
    s.branch !== "" && (Z.current = s.branch);
  }, "t9"), V = [s.branch], e[9] = s.branch, e[10] = V, e[11] = K) : (V = e[10], K = e[11]), k0i(K, V);
  const X = !H && (s.condition === "failure" || s.condition === void 0);
  let J;
  e[12] !== I || e[13] !== s.repos[0] || e[14] !== s.repos.length ? (J = s.repos.length === 1 ? I.find(Ue => C3(Ue, s.repos[0])) : void 0, e[12] = I, e[13] = s.repos[0], e[14] = s.repos.length, e[15] = J) : J = e[15];
  const te = J,
    ne = s.repos.length !== 1;
  let ie;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (ie = dw(oc, {
    children: "in"
  }), e[16] = ie) : ie = e[16];
  let W, oe;
  e[17] !== s || e[18] !== g || e[19] !== a ? (W = i(Ue => g(aJt(a, s, Ue)), "t13"), oe = i(Ue => g(oJt(a, s, y8(s.repos, Ue))), "t14"), e[17] = s, e[18] = g, e[19] = a, e[20] = W, e[21] = oe) : (W = e[20], oe = e[21]);
  const le = s.repos.length === 0 ? "Select Repos" : s.repos.length === 1 ? s.repos[0] : `${s.repos.length} repos`,
    Q = j && s.repos.length === 0 ? "warning" : s.repos.length === 0 ? "secondary" : void 0;
  let ce;
  e[22] !== s.repos.length || e[23] !== j || e[24] !== z || e[25] !== F ? (ce = i(Ue => {
    const {
      ref: et,
      onClick: ut,
      isOpen: nt
    } = Ue;
    return dw(Rs, {
      ref: et,
      onClick: ut,
      isOpen: nt,
      label: z,
      placeholder: s.repos.length === 0,
      tone: j && s.repos.length === 0 ? "warning" : void 0,
      tooltip: F
    });
  }, "t17"), e[22] = s.repos.length, e[23] = j, e[24] = z, e[25] = F, e[26] = ce) : ce = e[26];
  let de;
  e[27] !== E || e[28] !== s.repos || e[29] !== _ || e[30] !== k || e[31] !== W || e[32] !== oe || e[33] !== le || e[34] !== Q || e[35] !== ce || e[36] !== x ? (de = dw(E, {
    multiSelect: !0,
    selectedRepos: s.repos,
    onRepoSelect: W,
    onRepoDeselect: oe,
    placeholderText: le,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: _,
    isTeamAdmin: k,
    teamScopeOnly: x,
    mobileTriggerTone: Q,
    renderTrigger: ce
  }), e[27] = E, e[28] = s.repos, e[29] = _, e[30] = k, e[31] = W, e[32] = oe, e[33] = le, e[34] = Q, e[35] = ce, e[36] = x, e[37] = de) : de = e[37];
  let pe;
  e[38] !== g || e[39] !== a ? (pe = dw(rg.Item, {
    onSelect: () => g(G1e(a, "failure")),
    children: "On Failure"
  }), e[38] = g, e[39] = a, e[40] = pe) : pe = e[40];
  let ye;
  e[41] !== g || e[42] !== a ? (ye = dw(rg.Item, {
    onSelect: () => g(G1e(a, "success")),
    children: "On Success"
  }), e[41] = g, e[42] = a, e[43] = ye) : ye = e[43];
  let ue;
  e[44] !== g || e[45] !== a ? (ue = dw(rg.Item, {
    onSelect: () => g(G1e(a, "any")),
    children: "On Any Completion"
  }), e[44] = g, e[45] = a, e[46] = ue) : ue = e[46];
  let ge;
  e[47] !== q || e[48] !== pe || e[49] !== ye || e[50] !== ue ? (ge = Zpe(rg, {
    label: q,
    children: [pe, ye, ue]
  }), e[47] = q, e[48] = pe, e[49] = ye, e[50] = ue, e[51] = ge) : ge = e[51];
  const we = H ? "On Branch" : "On PRs";
  let Ce;
  e[52] !== g || e[53] !== a ? (Ce = dw(rg.Item, {
    onSelect: () => g(W1e(a, "")),
    children: "On PRs"
  }), e[52] = g, e[53] = a, e[54] = Ce) : Ce = e[54];
  let Ae;
  e[55] !== g || e[56] !== a ? (Ae = dw(rg.Item, {
    onSelect: () => g(W1e(a, Z.current)),
    children: "On Branch"
  }), e[55] = g, e[56] = a, e[57] = Ae) : Ae = e[57];
  let Se;
  e[58] !== we || e[59] !== Ce || e[60] !== Ae ? (Se = Zpe(rg, {
    label: we,
    children: [Ce, Ae]
  }), e[58] = we, e[59] = Ce, e[60] = Ae, e[61] = Se) : Se = e[61];
  let je;
  e[62] !== A || e[63] !== ne || e[64] !== u || e[65] !== s.branch || e[66] !== s.ignoreBaseFailures || e[67] !== s.repos.length || e[68] !== s.userAllowlist || e[69] !== te || e[70] !== M || e[71] !== H || e[72] !== P || e[73] !== b || e[74] !== g || e[75] !== X || e[76] !== a ? (je = H ? dw(A, {
    selectedRepo: te,
    selectedBranch: s.branch,
    onBranchSelect: Ue => g(W1e(a, Ue)),
    renderTrigger: Ue => {
      const {
          isOpen: et,
          isLoading: ut,
          isDisabled: nt,
          onClick: Ve,
          ref: Ie
        } = Ue,
        De = dw(Rs, {
          ref: Ie,
          onClick: ne ? void 0 : Ve,
          isOpen: et,
          disabled: nt === !0 || ne,
          placeholder: s.branch === "",
          label: s.branch !== "" ? s.branch : ut === !0 ? "Loading..." : "Select a branch"
        });
      return ne ? dw(hm, {
        content: s.repos.length === 0 ? "Select a repo first" : "Select exactly one repo to pick a branch",
        placement: "top",
        openDelay: 200,
        children: dw("span", {
          className: Ne({
            rootClass: "ui-automations-inline-flex",
            stylexStyles: $Ri.base,
            className: "automations-inline-flex"
          }).className,
          children: De
        })
      }) : De;
    }
  }) : Zpe(JKn, {
    children: [dw(C8, {
      trigger: a,
      userAllowlist: s.userAllowlist,
      currentUserGithubUsername: u,
      githubUserSuggestions: M,
      isLoadingGithubUsers: P,
      onEngageGithubUserSuggestions: b,
      onUpdate: g
    }), X && Zpe(rg, {
      label: s.ignoreBaseFailures ? "Ignoring Failures on Main" : "Including Failures on Main",
      children: [dw(rg.Item, {
        onSelect: () => g(XFe(a, !1)),
        children: "Including Failures on Main"
      }), dw(rg.Item, {
        onSelect: () => g(XFe(a, !0)),
        children: "Ignoring Failures on Main"
      })]
    })]
  }), e[62] = A, e[63] = ne, e[64] = u, e[65] = s.branch, e[66] = s.ignoreBaseFailures, e[67] = s.repos.length, e[68] = s.userAllowlist, e[69] = te, e[70] = M, e[71] = H, e[72] = P, e[73] = b, e[74] = g, e[75] = X, e[76] = a, e[77] = je) : je = e[77];
  let He;
  return e[78] !== de || e[79] !== ge || e[80] !== Se || e[81] !== je ? (He = Zpe(JKn, {
    children: [ie, de, ge, Se, je]
  }), e[78] = de, e[79] = ge, e[80] = Se, e[81] = je, e[82] = He) : He = e[82], He;
}
i(bJt, "InlineGitCICompletedConfig");
function eHr(r) {
  return r.onAdded && r.onRemoved ? "both" : r.onRemoved ? "removed" : "added";
}
i(eHr, "getLabelActionValue");
function yJt(r) {
  const e = C0i(69),
    {
      data: a,
      onUpdate: s,
      includeTeamOwnedRepos: l,
      isTeamAdmin: u,
      teamScopeOnly: p,
      hasError: m,
      issuesEnabled: b,
      RepositoryDropdown: g
    } = r,
    _ = m === void 0 ? !1 : m,
    k = b === void 0 ? !1 : b;
  let x;
  e[0] !== a.repos[0] || e[1] !== a.repos.length ? (x = a.repos.length === 0 ? "Select Repos" : a.repos.length === 1 ? Yy(a.repos[0]) : `${a.repos.length} repos`, e[0] = a.repos[0], e[1] = a.repos.length, e[2] = x) : x = e[2];
  const C = x;
  let E;
  e[3] !== a.repos ? (E = a.repos.length === 0 ? "" : a.repos.length === 1 ? a.repos[0] : a.repos.join(", "), e[3] = a.repos, e[4] = E) : E = e[4];
  const A = E,
    $ = a.repos.length > 0,
    I = a.onAdded && a.onRemoved ? "Added or Removed" : a.onAdded ? "Added" : a.onRemoved ? "Removed" : "Added",
    R = k && a.issues,
    M = a.pullRequests && R ? "PRs & Issues" : a.pullRequests ? "PRs" : R ? "Issues" : "PRs";
  let P;
  e[5] !== I ? (P = Cb(ln.Trigger, {
    children: Cb(Rs, {
      label: I
    })
  }), e[5] = I, e[6] = P) : P = e[6];
  let j;
  e[7] !== a ? (j = eHr(a), e[7] = a, e[8] = j) : j = e[8];
  let L;
  e[9] !== a || e[10] !== s ? (L = i(we => {
    we === "added" ? s(lj(a, {
      onAdded: !0,
      onRemoved: !1
    })) : we === "removed" ? s(lj(a, {
      onAdded: !1,
      onRemoved: !0
    })) : we === "both" && s(lj(a, {
      onAdded: !0,
      onRemoved: !0
    }));
  }, "t7"), e[9] = a, e[10] = s, e[11] = L) : L = e[11];
  let z, B, F;
  e[12] === Symbol.for("react.memo_cache_sentinel") ? (B = Cb(ln.RadioItem, {
    closeOnSelect: !0,
    value: "added",
    children: "Added"
  }), F = Cb(ln.RadioItem, {
    closeOnSelect: !0,
    value: "removed",
    children: "Removed"
  }), z = Cb(ln.RadioItem, {
    closeOnSelect: !0,
    value: "both",
    children: "Added or Removed"
  }), e[12] = z, e[13] = B, e[14] = F) : (z = e[12], B = e[13], F = e[14]);
  let q;
  e[15] !== j || e[16] !== L ? (q = Cb(ln.Content, {
    "aria-label": "Label action",
    maxHeight: 200,
    children: KX(ln.RadioGroup, {
      "aria-label": "Label action",
      value: j,
      onValueChange: L,
      children: [B, F, z]
    })
  }), e[15] = j, e[16] = L, e[17] = q) : q = e[17];
  let H;
  e[18] !== q || e[19] !== P ? (H = KX(ln, {
    children: [P, q]
  }), e[18] = q, e[19] = P, e[20] = H) : H = e[20];
  let Z;
  e[21] === Symbol.for("react.memo_cache_sentinel") ? (Z = Cb(oc, {
    children: "on"
  }), e[21] = Z) : Z = e[21];
  let V;
  e[22] !== a || e[23] !== R || e[24] !== k || e[25] !== s || e[26] !== M ? (V = k ? KX(ln, {
    children: [Cb(ln.Trigger, {
      children: Cb(Rs, {
        label: M
      })
    }), KX(ln.Content, {
      "aria-label": "Label scope",
      maxHeight: 200,
      children: [Cb(ln.CheckboxItem, {
        checked: a.pullRequests,
        onChange: we => {
          !we && !R || s(lj(a, {
            pullRequests: we
          }));
        },
        children: "Pull requests"
      }), Cb(ln.CheckboxItem, {
        checked: a.issues,
        onChange: we => {
          !we && !a.pullRequests || s(lj(a, {
            issues: we
          }));
        },
        children: "Issues"
      })]
    })]
  }) : Cb(oc, {
    children: M
  }), e[22] = a, e[23] = R, e[24] = k, e[25] = s, e[26] = M, e[27] = V) : V = e[27];
  let K;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (K = Cb(oc, {
    children: "in"
  }), e[28] = K) : K = e[28];
  let X, J;
  e[29] !== a || e[30] !== s ? (X = i(we => s(nJt(a, we)), "t16"), J = i(we => s(rJt(a, y8(a.repos, we))), "t17"), e[29] = a, e[30] = s, e[31] = X, e[32] = J) : (X = e[31], J = e[32]);
  const te = a.repos.length === 0 ? "Select Repos" : a.repos.length === 1 ? a.repos[0] : `${a.repos.length} repos`,
    ne = _ && a.repos.length === 0 ? "warning" : a.repos.length === 0 ? "secondary" : void 0;
  let ie;
  e[33] !== a.repos.length || e[34] !== _ || e[35] !== C || e[36] !== A ? (ie = i(we => {
    const {
      ref: Ce,
      onClick: Ae,
      isOpen: Se
    } = we;
    return Cb(Rs, {
      ref: Ce,
      onClick: Ae,
      isOpen: Se,
      label: C,
      placeholder: a.repos.length === 0,
      tone: _ && a.repos.length === 0 ? "warning" : void 0,
      tooltip: A
    });
  }, "t20"), e[33] = a.repos.length, e[34] = _, e[35] = C, e[36] = A, e[37] = ie) : ie = e[37];
  let W;
  e[38] !== g || e[39] !== a.repos || e[40] !== l || e[41] !== u || e[42] !== X || e[43] !== J || e[44] !== te || e[45] !== ne || e[46] !== ie || e[47] !== p ? (W = Cb(g, {
    multiSelect: !0,
    selectedRepos: a.repos,
    onRepoSelect: X,
    onRepoDeselect: J,
    placeholderText: te,
    alignMenuLeft: !0,
    includeTeamOwnedRepos: l,
    isTeamAdmin: u,
    teamScopeOnly: p,
    mobileTriggerTone: ne,
    renderTrigger: ie
  }), e[38] = g, e[39] = a.repos, e[40] = l, e[41] = u, e[42] = X, e[43] = J, e[44] = te, e[45] = ne, e[46] = ie, e[47] = p, e[48] = W) : W = e[48];
  const oe = !$,
    le = !$,
    Q = a.labelName !== "" ? `Matching "${a.labelName}"` : "Any Label";
  let ce;
  e[49] !== le || e[50] !== Q ? (ce = Cb(Rs, {
    disabled: le,
    label: Q
  }), e[49] = le, e[50] = Q, e[51] = ce) : ce = e[51];
  let de;
  e[52] !== oe || e[53] !== ce ? (de = Cb(ln.Trigger, {
    disabled: oe,
    children: ce
  }), e[52] = oe, e[53] = ce, e[54] = de) : de = e[54];
  let pe;
  e[55] !== a || e[56] !== s ? (pe = i(we => s(lj(a, {
    labelName: we
  })), "t27"), e[55] = a, e[56] = s, e[57] = pe) : pe = e[57];
  let ye;
  e[58] !== a.labelName || e[59] !== pe ? (ye = Cb(ln.Content, {
    "aria-label": "Label name filter",
    children: Cb(ln.Input, {
      value: a.labelName,
      onChange: pe,
      placeholder: "Label name...",
      "aria-label": "Label name filter"
    })
  }), e[58] = a.labelName, e[59] = pe, e[60] = ye) : ye = e[60];
  let ue;
  e[61] !== de || e[62] !== ye ? (ue = KX(ln, {
    children: [de, ye]
  }), e[61] = de, e[62] = ye, e[63] = ue) : ue = e[63];
  let ge;
  return e[64] !== H || e[65] !== V || e[66] !== W || e[67] !== ue ? (ge = KX(S0i, {
    children: [H, Z, V, K, W, ue]
  }), e[64] = H, e[65] = V, e[66] = W, e[67] = ue, e[68] = ge) : ge = e[68], ge;
}
i(yJt, "InlineGitLabelConfig");
function tHr(r) {
  return r.orgs.length > 0 ? "orgs" : "repos";
}
i(tHr, "getTargetMode");