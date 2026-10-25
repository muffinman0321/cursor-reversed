function KQt(r) {
  const e = r2i(14),
    {
      data: a,
      onUpdate: s
    } = r,
    [l, u] = i2i(!1),
    p = DXn(null),
    m = DXn(null),
    b = a.channelNameContains !== "" ? `"${a.channelNameContains}"` : "Any Name";
  let g;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (g = Xpe(oc, {
    children: "matching"
  }), e[0] = g) : g = e[0];
  let _;
  e[1] !== b ? (_ = Xpe(ln.Trigger, {
    children: Xpe(Rs, {
      ref: m,
      label: b
    })
  }), e[1] = b, e[2] = _) : _ = e[2];
  let k;
  e[3] !== a || e[4] !== s ? (k = i(A => s(fJt(a, A)), "t3"), e[3] = a, e[4] = s, e[5] = k) : k = e[5];
  let x;
  e[6] === Symbol.for("react.memo_cache_sentinel") ? (x = i(() => {
    p.current?.blur(), u(!1), m.current?.focus();
  }, "t4"), e[6] = x) : x = e[6];
  let C;
  e[7] !== a.channelNameContains || e[8] !== k ? (C = Xpe(ln.Content, {
    "aria-label": "Channel name matching",
    children: Xpe(ln.Input, {
      value: a.channelNameContains,
      onChange: k,
      onSubmit: x,
      placeholder: "Channel name...",
      ref: p,
      "aria-label": "Channel name filter"
    })
  }), e[7] = a.channelNameContains, e[8] = k, e[9] = C) : C = e[9];
  let E;
  return e[10] !== l || e[11] !== _ || e[12] !== C ? (E = FXn(a2i, {
    children: [g, FXn(ln, {
      open: l,
      onOpenChange: u,
      children: [_, C]
    })]
  }), e[10] = l, e[11] = _, e[12] = C, e[13] = E) : E = e[13], E;
}
i(KQt, "InlineSlackChannelCreatedConfig");
function XQt(r) {
  return r !== void 0 && r.name.trim() !== "";
}
i(XQt, "hasConversationName");
function Q1e(r) {
  return r.conversationType === "dm" || r.conversationType === "groupDm" ? r.name : r.isPrivate ? `#${r.name} (private)` : `#${r.name}`;
}
i(Q1e, "formatSlackConversationLabel");
function HZr(r) {
  return r;
}
i(HZr, "formatSlackConversationFallbackLabel");
function wOe({
  conversationId: r,
  conversationsById: e,
  resolvedById: a
}) {
  const s = e.get(r);
  if (XQt(s)) return s;
  const l = a.get(r);
  if (XQt(l)) return l;
}
i(wOe, "getResolvedSlackConversation");
function e0e({
  conversationId: r,
  conversationsById: e,
  resolvedById: a
}) {
  const s = wOe({
    conversationId: r,
    conversationsById: e,
    resolvedById: a
  });
  return s !== void 0 ? Q1e(s) : r;
}
i(e0e, "resolveSlackConversationLabel");
function _Oe({
  conversationId: r,
  conversationsById: e,
  resolvedById: a
}) {
  const s = wOe({
    conversationId: r,
    conversationsById: e,
    resolvedById: a
  });
  if (s !== void 0 && s.conversationType === "channel") return s;
}
i(_Oe, "getResolvedSlackChannelConversation");
function t0e({
  conversationIds: r,
  conversationsById: e,
  resolvedById: a
}) {
  const s = [],
    l = new Set();
  for (const u of r) {
    if (l.has(u)) continue;
    const p = _Oe({
      conversationId: u,
      conversationsById: e,
      resolvedById: a
    });
    p !== void 0 && (l.add(u), s.push(p));
  }
  return s;
}
i(t0e, "getResolvedSlackChannelConversations");
function VZr({
  conversationId: r,
  conversationsById: e,
  resolvedById: a
}) {
  const s = _Oe({
    conversationId: r,
    conversationsById: e,
    resolvedById: a
  });
  if (s?.isPrivate !== !0) return s;
}
i(VZr, "getResolvedPublicSlackConversation");
function ZZr({
  conversationIds: r,
  conversationsById: e,
  resolvedById: a
}) {
  return t0e({
    conversationIds: r,
    conversationsById: e,
    resolvedById: a
  }).filter(s => s.isPrivate !== !0);
}
i(ZZr, "getResolvedPublicSlackConversations");
function YQt({
  conversationIds: r,
  conversationsById: e,
  resolvedById: a
}) {
  return t0e({
    conversationIds: r,
    conversationsById: e,
    resolvedById: a
  }).filter(s => s.isBotInChannel === !1);
}
i(YQt, "getSlackChannelsWithoutBotMembership");
function vOe({
  conversationIds: r,
  conversationsById: e,
  resolvedById: a
}) {
  return YQt({
    conversationIds: r,
    conversationsById: e,
    resolvedById: a
  }).filter(s => s.isPrivate !== !0);
}
i(vOe, "getPublicSlackConversationsWithoutBotMembership");
function kOe(r, e) {
  if (r.length === 0) return null;
  const a = r.map(Q1e),
    s = a.length === 1 ? "the channel" : "the channels";
  return `${e} ${s} ${a.join(", ")} until Cursor Bot is invited`;
}
i(kOe, "formatBotMembershipWarning");
function JQt(r) {
  if (r.length === 0) return null;
  const e = r.map(Q1e),
    a = e.length === 1 ? "This trigger uses a private Slack channel" : "This trigger uses private Slack channels",
    s = e.length === 1 ? "Anyone who can view or run this automation may be able to access information from that channel in the automation output or run history." : "Anyone who can view or run this automation may be able to access information from those channels in the automation output or run history.",
    l = e.length === 1 ? `Selected channel: ${e[0]}` : `Selected channels: ${e.join(", ")}`;
  return `${a}. ${s} ${l}`;
}
i(JQt, "formatPrivateTriggerRiskWarning");
function n0e({
  triggers: r = [],
  workflowActions: e = [],
  conversationsById: a,
  resolvedById: s
}) {
  const l = r.flatMap(g => g.trigger.kind === "slackMessage" || g.trigger.kind === "slackReactionAdded" ? [...g.trigger.channels] : []),
    u = e.flatMap(g => g.action.kind === "slack" && g.action.generalized !== !0 ? [...g.action.channels] : []),
    p = vOe({
      conversationIds: l,
      conversationsById: a,
      resolvedById: s
    }),
    m = vOe({
      conversationIds: u,
      conversationsById: a,
      resolvedById: s
    }),
    b = t0e({
      conversationIds: l,
      conversationsById: a,
      resolvedById: s
    }).filter(g => g.isPrivate === !0);
  return {
    triggerChannelsWithoutBotMembership: p,
    actionChannelsWithoutBotMembership: m,
    privateTriggerChannels: b,
    triggerWarning: kOe(p, "Trigger will not run for messages in"),
    actionWarning: kOe(m, "Agent cannot post to"),
    privateTriggerWarning: JQt(b)
  };
}
i(n0e, "deriveSlackBotMembershipWarnings");
function QQt(r) {
  const e = OXn(78),
    {
      data: a,
      slackConversations: s,
      onUpdate: l,
      hasError: u,
      SlackConversationPicker: p
    } = r,
    m = u === void 0 ? !1 : u;
  let b;
  e[0] !== s ? (b = new Map(s.map(JZr)), e[0] = s, e[1] = b) : b = e[1];
  const g = b,
    _ = ij();
  let k;
  e[2] !== g || e[3] !== _ ? (k = i(ue => e0e({
    conversationId: ue,
    conversationsById: g,
    resolvedById: _
  }), "t3"), e[2] = g, e[3] = _, e[4] = k) : k = e[4];
  const x = k;
  let C;
  e[5] !== a.channels[0] || e[6] !== a.channels.length || e[7] !== x ? (C = a.channels.length === 0 ? "Select Channel" : a.channels.length === 1 ? x(a.channels[0]) : `${a.channels.length} channels`, e[5] = a.channels[0], e[6] = a.channels.length, e[7] = x, e[8] = C) : C = e[8];
  const E = C;
  let A;
  e[9] !== a.channels || e[10] !== x ? (A = a.channels.length <= 1 ? void 0 : a.channels.map(ue => x(ue)).join(", "), e[9] = a.channels, e[10] = x, e[11] = A) : A = e[11];
  const $ = A,
    I = a.messageContains !== "",
    R = I ? a.messageContainsIsRegex ? `Matching "/${a.messageContains}/"` : `Matching "${a.messageContains}"` : "Any Message",
    M = a.blockUnauthenticatedSlackUsers ? "Authenticated Cursor Users" : "Anyone",
    P = I ? R : void 0,
    j = I ? "wide" : "narrow";
  let L;
  e[12] !== R || e[13] !== P || e[14] !== j ? (L = Wm(ln.Trigger, {
    children: Wm(Rs, {
      label: R,
      truncateLabel: !0,
      tooltip: P,
      width: j
    })
  }), e[12] = R, e[13] = P, e[14] = j, e[15] = L) : L = e[15];
  let z;
  e[16] !== a || e[17] !== l ? (z = i(ue => l(lJt(a, ue.target.value)), "t9"), e[16] = a, e[17] = l, e[18] = z) : z = e[18];
  const B = a.messageContainsIsRegex ? "Regex..." : "Keyword...";
  let F;
  e[19] !== a.messageContains || e[20] !== B || e[21] !== z ? (F = Wm("div", {
    className: "ui-9f619 ui-h8yej3 ui-f6zju3 ui-g31tg3 ui-cnij5n ui-43mhey",
    onClick: YZr,
    onKeyDown: XZr,
    onPointerDown: KZr,
    children: Wm(Xy, {
      layout: "textarea",
      size: "md",
      children: Wm(Xy.Textarea, {
        value: a.messageContains,
        onChange: z,
        maxRows: 3,
        minRows: 1,
        placeholder: B,
        "aria-label": "Message filter"
      })
    })
  }), e[19] = a.messageContains, e[20] = B, e[21] = z, e[22] = F) : F = e[22];
  let q;
  e[23] !== a || e[24] !== l ? (q = i(ue => l(uJt(a, ue)), "t12"), e[23] = a, e[24] = l, e[25] = q) : q = e[25];
  let H;
  e[26] !== a.messageContainsIsRegex || e[27] !== q ? (H = Wm(ln.SwitchItem, {
    checked: a.messageContainsIsRegex,
    onChange: q,
    children: "Use Regex"
  }), e[26] = a.messageContainsIsRegex, e[27] = q, e[28] = H) : H = e[28];
  let Z;
  e[29] !== a || e[30] !== l ? (Z = i(ue => l(GWr(a, ue)), "t14"), e[29] = a, e[30] = l, e[31] = Z) : Z = e[31];
  let V;
  e[32] !== a.topLevelOnly || e[33] !== Z ? (V = Wm(ln.SwitchItem, {
    checked: a.topLevelOnly,
    onChange: Z,
    children: "Ignore Thread Replies"
  }), e[32] = a.topLevelOnly, e[33] = Z, e[34] = V) : V = e[34];
  let K;
  e[35] !== F || e[36] !== H || e[37] !== V ? (K = Qz(ln.Content, {
    "aria-label": "Slack message filter",
    minWidth: 300,
    header: F,
    children: [H, V]
  }), e[35] = F, e[36] = H, e[37] = V, e[38] = K) : K = e[38];
  let X;
  e[39] !== K || e[40] !== L ? (X = Qz(ln, {
    children: [L, K]
  }), e[39] = K, e[40] = L, e[41] = X) : X = e[41];
  let J;
  e[42] === Symbol.for("react.memo_cache_sentinel") ? (J = Wm(oc, {
    children: "from"
  }), e[42] = J) : J = e[42];
  let te;
  e[43] !== M ? (te = Wm(ln.Trigger, {
    children: Wm(Rs, {
      label: M,
      truncateLabel: !0,
      width: "medium"
    })
  }), e[43] = M, e[44] = te) : te = e[44];
  let ne;
  e[45] !== a || e[46] !== l ? (ne = i(ue => l(dJt(a, ue)), "t20"), e[45] = a, e[46] = l, e[47] = ne) : ne = e[47];
  let ie;
  e[48] !== a.blockUnauthenticatedSlackUsers || e[49] !== ne ? (ie = Wm(ln.Content, {
    "aria-label": "Slack message author filter",
    children: Wm(hOe, {
      "aria-label": "Slack message author filter",
      blockUnauthenticated: a.blockUnauthenticatedSlackUsers,
      onBlockUnauthenticatedChange: ne
    })
  }), e[48] = a.blockUnauthenticatedSlackUsers, e[49] = ne, e[50] = ie) : ie = e[50];
  let W;
  e[51] !== te || e[52] !== ie ? (W = Qz(ln, {
    children: [te, ie]
  }), e[51] = te, e[52] = ie, e[53] = W) : W = e[53];
  let oe;
  e[54] === Symbol.for("react.memo_cache_sentinel") ? (oe = Wm(oc, {
    children: "in"
  }), e[54] = oe) : oe = e[54];
  let le, Q;
  e[55] !== a || e[56] !== l ? (le = i(ue => l(sJt(a, ue.id)), "t24"), Q = i(ue => l(cJt(a, ue)), "t25"), e[55] = a, e[56] = l, e[57] = le, e[58] = Q) : (le = e[57], Q = e[58]);
  let ce;
  e[59] !== E || e[60] !== $ || e[61] !== a.channels.length || e[62] !== m ? (ce = i(ue => {
    const {
      isLoading: ge
    } = ue;
    return Wm(Rs, {
      label: E,
      placeholder: a.channels.length === 0,
      loading: ge,
      tone: m && a.channels.length === 0 ? "warning" : void 0,
      tooltip: $
    });
  }, "t26"), e[59] = E, e[60] = $, e[61] = a.channels.length, e[62] = m, e[63] = ce) : ce = e[63];
  let de;
  e[64] !== p || e[65] !== a.channels || e[66] !== le || e[67] !== Q || e[68] !== ce ? (de = Wm(p, {
    multiSelect: !0,
    selectedConversationIds: a.channels,
    includePrivate: !0,
    channelsOnly: !0,
    onSelect: le,
    onDeselect: Q,
    trigger: ce
  }), e[64] = p, e[65] = a.channels, e[66] = le, e[67] = Q, e[68] = ce, e[69] = de) : de = e[69];
  let pe;
  e[70] !== a || e[71] !== l ? (pe = Wm(QZr, {
    data: a,
    onUpdate: l
  }), e[70] = a, e[71] = l, e[72] = pe) : pe = e[72];
  let ye;
  return e[73] !== X || e[74] !== W || e[75] !== de || e[76] !== pe ? (ye = Qz(zXn, {
    children: [X, J, W, oe, de, pe]
  }), e[73] = X, e[74] = W, e[75] = de, e[76] = pe, e[77] = ye) : ye = e[77], ye;
}
i(QQt, "InlineSlackConfig");
function KZr(r) {
  return r.stopPropagation();
}
i(KZr, "_temp4");
function XZr(r) {
  return r.stopPropagation();
}
i(XZr, "_temp3");
function YZr(r) {
  return r.stopPropagation();
}
i(YZr, "_temp2");
function JZr(r) {
  return [r.id, r];
}
i(JZr, "_temp");
function QZr(r) {
  const e = OXn(27),
    {
      data: a,
      onUpdate: s
    } = r,
    l = a.slackCompletionModeUi === "custom",
    u = a.slackCompletionModeUi === "off" ? "No Emoji" : l ? `:${a.slackCompletionCustomEmoji || "emoji"}:` : "\u2705";
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = Wm(oc, {
    children: "; react with"
  }), e[0] = p) : p = e[0];
  let m;
  e[1] !== u ? (m = Wm(ln.Trigger, {
    children: Wm(Rs, {
      label: u,
      truncateLabel: !0,
      width: "narrow"
    })
  }), e[1] = u, e[2] = m) : m = e[2];
  let b;
  e[3] !== a || e[4] !== l || e[5] !== s ? (b = i(R => {
    const M = l ? a : {
      ...a,
      slackCompletionModeUi: "custom"
    };
    s(mJt(M, R));
  }, "t3"), e[3] = a, e[4] = l, e[5] = s, e[6] = b) : b = e[6];
  let g;
  e[7] !== a.slackCompletionCustomEmoji || e[8] !== b ? (g = Wm(ln.Input, {
    value: a.slackCompletionCustomEmoji,
    onChange: b,
    placeholder: ":custom_emoji_name:",
    "aria-label": "Custom emoji name"
  }), e[7] = a.slackCompletionCustomEmoji, e[8] = b, e[9] = g) : g = e[9];
  let _;
  e[10] !== a || e[11] !== s ? (_ = i(R => {
    (R === "off" || R === "on" || R === "custom") && s(pJt(a, R));
  }, "t5"), e[10] = a, e[11] = s, e[12] = _) : _ = e[12];
  let k, x;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (k = Wm(ln.RadioItem, {
    closeOnSelect: !0,
    value: "off",
    children: "No Emoji"
  }), x = Wm(ln.RadioItem, {
    closeOnSelect: !0,
    value: "on",
    children: "\u2705"
  }), e[13] = k, e[14] = x) : (k = e[13], x = e[14]);
  let C;
  e[15] !== a.slackCompletionModeUi || e[16] !== _ ? (C = Qz(ln.RadioGroup, {
    "aria-label": "Slack completion reaction",
    value: a.slackCompletionModeUi,
    onValueChange: _,
    children: [k, x]
  }), e[15] = a.slackCompletionModeUi, e[16] = _, e[17] = C) : C = e[17];
  let E;
  e[18] !== g || e[19] !== C ? (E = Wm(ln.Content, {
    "aria-label": "Slack completion reaction",
    footer: g,
    children: C
  }), e[18] = g, e[19] = C, e[20] = E) : E = e[20];
  let A;
  e[21] !== m || e[22] !== E ? (A = Qz(ln, {
    children: [m, E]
  }), e[21] = m, e[22] = E, e[23] = A) : A = e[23];
  let $;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? ($ = Wm(oc, {
    children: "upon completion"
  }), e[24] = $) : $ = e[24];
  let I;
  return e[25] !== A ? (I = Qz(zXn, {
    children: [p, A, $]
  }), e[25] = A, e[26] = I) : I = e[26], I;
}
i(QZr, "InlineCompletionReactionSelect");
function een(r) {
  const e = o2i(60),
    {
      data: a,
      slackConversations: s,
      onUpdate: l,
      hasError: u,
      SlackConversationPicker: p
    } = r,
    m = u === void 0 ? !1 : u;
  let b;
  e[0] !== s ? (b = new Map(s.map(eKr)), e[0] = s, e[1] = b) : b = e[1];
  const g = b,
    _ = ij();
  let k;
  e[2] !== g || e[3] !== _ ? (k = i(Q => e0e({
    conversationId: Q,
    conversationsById: g,
    resolvedById: _
  }), "t3"), e[2] = g, e[3] = _, e[4] = k) : k = e[4];
  const x = k;
  let C;
  e[5] !== a.channels[0] || e[6] !== a.channels.length || e[7] !== x ? (C = a.channels.length === 0 ? "Select Channel" : a.channels.length === 1 ? x(a.channels[0]) : `${a.channels.length} channels`, e[5] = a.channels[0], e[6] = a.channels.length, e[7] = x, e[8] = C) : C = e[8];
  const E = C;
  let A;
  e[9] !== a.channels || e[10] !== x ? (A = a.channels.length <= 1 ? void 0 : a.channels.map(Q => x(Q)).join(", "), e[9] = a.channels, e[10] = x, e[11] = A) : A = e[11];
  const $ = A;
  let I;
  e[12] !== a.emojiName ? (I = tKr(a.emojiName), e[12] = a.emojiName, e[13] = I) : I = e[13];
  const R = I,
    M = R === "" ? "Select Emoji" : `:${R}:`,
    P = a.blockUnauthenticatedSlackUsers ? "Authenticated Cursor Users" : "Anyone";
  let j;
  e[14] === Symbol.for("react.memo_cache_sentinel") ? (j = Gk(oc, {
    children: "Reaction"
  }), e[14] = j) : j = e[14];
  const L = R === "",
    z = m && R === "" ? "warning" : void 0;
  let B;
  e[15] !== M || e[16] !== L || e[17] !== z ? (B = Gk(ln.Trigger, {
    children: Gk(Rs, {
      label: M,
      placeholder: L,
      tone: z
    })
  }), e[15] = M, e[16] = L, e[17] = z, e[18] = B) : B = e[18];
  let F;
  e[19] !== a || e[20] !== l ? (F = i(Q => l(VWr(a, Q)), "t11"), e[19] = a, e[20] = l, e[21] = F) : F = e[21];
  let q;
  e[22] !== a.emojiName || e[23] !== F ? (q = Gk(ln.Content, {
    "aria-label": "Slack reaction emoji picker",
    header: Gk(ln.Input, {
      value: a.emojiName,
      onChange: F,
      placeholder: ":eyes:",
      "aria-label": "Slack reaction emoji"
    }),
    children: null
  }), e[22] = a.emojiName, e[23] = F, e[24] = q) : q = e[24];
  let H;
  e[25] !== B || e[26] !== q ? (H = XEt(ln, {
    children: [B, q]
  }), e[25] = B, e[26] = q, e[27] = H) : H = e[27];
  let Z;
  e[28] === Symbol.for("react.memo_cache_sentinel") ? (Z = Gk(oc, {
    children: "added by"
  }), e[28] = Z) : Z = e[28];
  let V;
  e[29] !== P ? (V = Gk(ln.Trigger, {
    children: Gk(Rs, {
      label: P,
      truncateLabel: !0,
      width: "medium"
    })
  }), e[29] = P, e[30] = V) : V = e[30];
  let K;
  e[31] !== a || e[32] !== l ? (K = i(Q => l(ZWr(a, Q)), "t16"), e[31] = a, e[32] = l, e[33] = K) : K = e[33];
  let X;
  e[34] !== a.blockUnauthenticatedSlackUsers || e[35] !== K ? (X = Gk(ln.Content, {
    "aria-label": "Reaction author filter",
    children: Gk(hOe, {
      "aria-label": "Reaction author filter",
      blockUnauthenticated: a.blockUnauthenticatedSlackUsers,
      onBlockUnauthenticatedChange: K
    })
  }), e[34] = a.blockUnauthenticatedSlackUsers, e[35] = K, e[36] = X) : X = e[36];
  let J;
  e[37] !== V || e[38] !== X ? (J = XEt(ln, {
    children: [V, X]
  }), e[37] = V, e[38] = X, e[39] = J) : J = e[39];
  let te;
  e[40] === Symbol.for("react.memo_cache_sentinel") ? (te = Gk(oc, {
    children: "to message in"
  }), e[40] = te) : te = e[40];
  let ne, ie;
  e[41] !== a || e[42] !== l ? (ne = i(Q => l(WWr(a, Q.id)), "t20"), ie = i(Q => l(HWr(a, Q)), "t21"), e[41] = a, e[42] = l, e[43] = ne, e[44] = ie) : (ne = e[43], ie = e[44]);
  let W;
  e[45] !== E || e[46] !== $ || e[47] !== a.channels.length || e[48] !== m ? (W = i(Q => {
    const {
      isLoading: ce
    } = Q;
    return Gk(Rs, {
      label: E,
      placeholder: a.channels.length === 0,
      loading: ce,
      tone: m && a.channels.length === 0 ? "warning" : void 0,
      tooltip: $
    });
  }, "t22"), e[45] = E, e[46] = $, e[47] = a.channels.length, e[48] = m, e[49] = W) : W = e[49];
  let oe;
  e[50] !== p || e[51] !== a.channels || e[52] !== ne || e[53] !== ie || e[54] !== W ? (oe = Gk(p, {
    multiSelect: !0,
    selectedConversationIds: a.channels,
    includePrivate: !0,
    channelsOnly: !0,
    onSelect: ne,
    onDeselect: ie,
    trigger: W
  }), e[50] = p, e[51] = a.channels, e[52] = ne, e[53] = ie, e[54] = W, e[55] = oe) : oe = e[55];
  let le;
  return e[56] !== H || e[57] !== J || e[58] !== oe ? (le = XEt(s2i, {
    children: [j, H, Z, J, te, oe]
  }), e[56] = H, e[57] = J, e[58] = oe, e[59] = le) : le = e[59], le;
}
i(een, "InlineSlackReactionAddedConfig");
function eKr(r) {
  return [r.id, r];
}
i(eKr, "_temp");
function tKr(r) {
  const e = r.trim();
  return e.startsWith(":") && e.endsWith(":") ? e.slice(1, -1) : e;
}
i(tKr, "stripSlackEmojiColons"), Aa(), Li();
var nKr = {
    iconAction: {
      kysU6D: "ui-jyslct",
      k1xSpc: "ui-3nfvp2",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kaIpWk: "ui-1e1y6u3",
      kWkggS: "ui-jbqb8w",
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-43mhey",
      kMwMTN: "ui-4b2ntj",
      kkrTdU: "ui-1ypdohk",
      kVVagm: "ui-ln7xf2",
      kmkexE: "ui-1xgicu4",
      kIa11j: "ui-1mpvj69",
      kf7JFr: "ui-1dsx48b",
      $$css: !0
    },
    webhookDialogTitle: {
      k1xSpc: "ui-78zum5",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-ehausa",
      $$css: !0
    }
  },
  cMi = {
    base: {
      kTgw9: "ui-1yn0g08",
      $$css: !0
    }
  },
  lMi = {
    base: {
      kMwMTN: "ui-1m3z5z6",
      $$css: !0
    }
  },
  uMi = {
    base: {
      k1xSpc: "ui-3nfvp2",
      ks0D6T: "ui-1racy4e",
      kZKoxP: "ui-1fgtraw",
      kGNEyG: "ui-6s0dn4",
      kOIVth: "ui-11twubx",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1w002xl",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-1ppb01f",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-1g95lbd",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-fektcw",
      kaIpWk: "ui-1043rbw",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-yab65l",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      $$css: !0
    }
  },
  dMi = {
    base: {
      k7Eaqz: "ui-euugli",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kMwMTN: "ui-19aaqeu",
      kg5iWk: "ui-lyipyv",
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      $$css: !0
    }
  };
function ten(r) {
  const e = u$e(2);
  let a;
  return e[0] !== r ? (a = pw(rKr, {
    ...r
  }, r.agentId), e[0] = r, e[1] = a) : a = e[1], a;
}
i(ten, "InlineWebhookConfig");
function rKr(r) {
  const e = u$e(18),
    [a, s] = YEt(!1),
    l = r.authHeaderRestrictionTitle ?? "Admin Required",
    u = r.authHeaderRestrictionMessage ?? "Generating an authorization header requires admin privileges. Please contact a team admin to generate the webhook authorization header for you.";
  let p;
  e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = i(() => s(!0), "t0"), e[0] = p) : p = e[0];
  let m;
  e[1] !== r ? (m = pw(iKr, {
    ...r,
    onShowRestrictionModal: p
  }), e[1] = r, e[2] = m) : m = e[2];
  let b;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (b = Ne({
    rootClass: "ui-automations-webhook-dialog-title",
    stylexStyles: nKr.webhookDialogTitle,
    className: "automations-webhook-dialog-title"
  }), e[3] = b) : b = e[3];
  let g;
  e[4] === Symbol.for("react.memo_cache_sentinel") ? (g = pw(Mn, {
    name: "exclamation-triangle",
    size: "lg",
    className: Ne({
      rootClass: "ui-automations-warning-icon",
      stylexStyles: lMi.base,
      className: "automations-warning-icon"
    }).className
  }), e[4] = g) : g = e[4];
  let _;
  e[5] !== l ? (_ = Ype("span", {
    className: b.className,
    children: [g, l]
  }), e[5] = l, e[6] = _) : _ = e[6];
  let k;
  e[7] !== u || e[8] !== _ ? (k = pw(u3, {
    title: _,
    description: u
  }), e[7] = u, e[8] = _, e[9] = k) : k = e[9];
  let x;
  e[10] === Symbol.for("react.memo_cache_sentinel") ? (x = pw(l3, {}), e[10] = x) : x = e[10];
  let C;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (C = pw(q4, {
    children: pw($a, {
      variant: "outline",
      size: "sm",
      onClick: () => s(!1),
      children: "Close"
    })
  }), e[11] = C) : C = e[11];
  let E;
  e[12] !== a || e[13] !== k ? (E = Ype(rd, {
    open: a,
    onOpenChange: s,
    size: "sm",
    children: [k, x, C]
  }), e[12] = a, e[13] = k, e[14] = E) : E = e[14];
  let A;
  return e[15] !== m || e[16] !== E ? (A = Ype(BXn, {
    children: [m, E]
  }), e[15] = m, e[16] = E, e[17] = A) : A = e[17], A;
}
i(rKr, "InlineWebhookConfigSession");
function iKr(r) {
  const e = u$e(3),
    a = r.teamScopeOnly === !0 ? "team" : "personal";
  let s;
  return e[0] !== r || e[1] !== a ? (s = pw(aKr, {
    ...r
  }, a), e[0] = r, e[1] = a, e[2] = s) : s = e[2], s;
}
i(iKr, "InlineWebhookAutomationCredentialSession");
function aKr(r) {
  const e = u$e(47),
    {
      agentId: a,
      endpoint: s,
      writeClipboardText: l,
      createWebhookApiKey: u,
      isCreatingApiKey: p,
      isTeamAdmin: m,
      canGenerateAuthHeader: b,
      onShowRestrictionModal: g
    } = r,
    _ = p === void 0 ? !1 : p,
    k = m === void 0 ? !1 : m,
    [x, C] = YEt(null),
    E = d$e(null),
    A = d$e(0),
    $ = d$e(0),
    [I, R] = YEt(null),
    M = d$e(0),
    P = b ?? k;
  let j;
  e[0] !== l ? (j = i((Ae, Se) => {
    const je = A.current = A.current + 1;
    l(Ae).then(() => {
      if (A.current !== je) return;
      const He = $.current = $.current + 1;
      C(Se), E.current !== null && clearTimeout(E.current), E.current = setTimeout(() => {
        $.current === He && (E.current = null, C(null));
      }, 2e3);
    }, sKr);
  }, "t3"), e[0] = l, e[1] = j) : j = e[1];
  const L = j;
  let z;
  e[2] !== a || e[3] !== u ? (z = i(() => {
    if (u === void 0) return;
    const Ae = M.current = M.current + 1;
    u(a, "automations-webhook").then(Se => {
      M.current === Ae && Se?.apiKey && R(Se.apiKey);
    }, oKr);
  }, "t4"), e[2] = a, e[3] = u, e[4] = z) : z = e[4];
  const B = z;
  let F;
  e[5] !== P || e[6] !== I || e[7] !== L || e[8] !== B || e[9] !== g ? (F = i(() => {
    if (I !== null) {
      L(`Authorization: Bearer ${I}`, "auth");
      return;
    }
    if (!P) {
      g();
      return;
    }
    B();
  }, "t5"), e[5] = P, e[6] = I, e[7] = L, e[8] = B, e[9] = g, e[10] = F) : F = e[10];
  const q = F;
  let H, Z;
  e[11] === Symbol.for("react.memo_cache_sentinel") ? (H = i(() => () => {
    M.current = M.current + 1, A.current = A.current + 1, $.current = $.current + 1, E.current !== null && (clearTimeout(E.current), E.current = null);
  }, "t6"), Z = [], e[11] = H, e[12] = Z) : (H = e[11], Z = e[12]), c2i(H, Z);
  let V;
  e[13] === Symbol.for("react.memo_cache_sentinel") ? (V = Ne({
    rootClass: "ui-automations-break-all",
    stylexStyles: cMi.base,
    className: "automations-break-all"
  }), e[13] = V) : V = e[13];
  let K;
  e[14] !== s ? (K = pw("span", {
    className: V.className,
    children: s
  }), e[14] = s, e[15] = K) : K = e[15];
  let X;
  e[16] === Symbol.for("react.memo_cache_sentinel") ? (X = Ne({
    rootClass: "ui-automations-webhook-endpoint",
    stylexStyles: uMi.base,
    className: "automations-webhook-endpoint"
  }), e[16] = X) : X = e[16];
  const J = X.className;
  let te, ne;
  e[17] === Symbol.for("react.memo_cache_sentinel") ? (te = pw(Mn, {
    name: "link-external",
    size: "sm",
    color: "tertiary"
  }), ne = Ne({
    rootClass: "ui-automations-webhook-endpoint__text",
    stylexStyles: dMi.base,
    className: "automations-webhook-endpoint__text"
  }), e[17] = te, e[18] = ne) : (te = e[17], ne = e[18]);
  let ie;
  e[19] !== s ? (ie = pw("span", {
    className: ne.className,
    children: s
  }), e[19] = s, e[20] = ie) : ie = e[20];
  let W;
  e[21] !== s || e[22] !== L ? (W = i(Ae => {
    Ae.stopPropagation(), L(s, "endpoint");
  }, "t15"), e[21] = s, e[22] = L, e[23] = W) : W = e[23];
  let oe;
  e[24] === Symbol.for("react.memo_cache_sentinel") ? (oe = Ne({
    rootClass: "ui-automations-icon-action",
    stylexStyles: nKr.iconAction,
    className: "automations-icon-action"
  }), e[24] = oe) : oe = e[24];
  const le = x === "endpoint" ? "check" : "copy";
  let Q;
  e[25] !== le ? (Q = pw(Mn, {
    name: le,
    size: "sm"
  }), e[25] = le, e[26] = Q) : Q = e[26];
  let ce;
  e[27] !== W || e[28] !== Q ? (ce = pw("button", {
    type: "button",
    onClick: W,
    className: oe.className,
    "aria-label": "Copy webhook endpoint",
    children: Q
  }), e[27] = W, e[28] = Q, e[29] = ce) : ce = e[29];
  let de;
  e[30] !== ie || e[31] !== ce ? (de = Ype("div", {
    className: J,
    children: [te, ie, ce]
  }), e[30] = ie, e[31] = ce, e[32] = de) : de = e[32];
  let pe;
  e[33] !== de || e[34] !== K ? (pe = pw(hm, {
    content: K,
    placement: "top",
    openDelay: 200,
    children: de
  }), e[33] = de, e[34] = K, e[35] = pe) : pe = e[35];
  const ye = _ || u === void 0;
  let ue;
  e[36] !== x || e[37] !== _ ? (ue = _ ? {
    name: "loading",
    modifier: "spin"
  } : x === "auth" ? "check" : "key", e[36] = x, e[37] = _, e[38] = ue) : ue = e[38];
  const ge = _ ? "Generating..." : x === "auth" ? "Copied!" : I !== null ? "Copy auth header" : "Generate auth header";
  let we;
  e[39] !== q || e[40] !== ye || e[41] !== ue || e[42] !== ge ? (we = pw($a, {
    type: "button",
    variant: "outline",
    tone: "secondary",
    size: "lg",
    onClick: q,
    disabled: ye,
    leadingIcon: ue,
    children: ge
  }), e[39] = q, e[40] = ye, e[41] = ue, e[42] = ge, e[43] = we) : we = e[43];
  let Ce;
  return e[44] !== pe || e[45] !== we ? (Ce = Ype(BXn, {
    children: [pe, we]
  }), e[44] = pe, e[45] = we, e[46] = Ce) : Ce = e[46], Ce;
}
i(aKr, "InlineWebhookGeneratedCredentialSession");
function oKr() {}
i(oKr, "_temp2");
function sKr() {}
i(sKr, "_temp");
var pMi = "background-composer-selected-branch",
  cKr = i(() => {
    if (!(typeof window > "u")) try {
      localStorage.removeItem(pMi);
    } catch (r) {
      console.warn("Failed to clear cached branch:", r);
    }
  }, "clearCachedBranch");
s3(), Li(), ETt();
function r0e(...r) {
  return Ame(r);
}
i(r0e, "cn"), Li();
var mMi = {
    base: {
      kysU6D: "ui-jyslct",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w ui-qjnua1",
      kMwMTN: "ui-1heor9g",
      kVVagm: "ui-ln7xf2",
      k9WMMc: "ui-16tdsg8",
      kkrTdU: "ui-1ypdohk ui-tgyt42",
      kSiTet: "ui-ijokvz",
      k1xSpc: "ui-78zum5",
      kzqmXN: "ui-h8yej3",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-1qughib",
      kaIpWk: "ui-1kogg8i",
      kLKAdn: "ui-uve7l6",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-1rgtt3y",
      kE3dHu: "ui-yab65l",
      kI3sdo: "ui-1a2a7pz",
      $$css: !0
    }
  },
  fMi = {
    base: {
      kWkggS: "ui-jbqb8w ui-efzv66",
      $$css: !0
    }
  },
  hMi = {
    base: {
      k1xSpc: "ui-78zum5",
      k7Eaqz: "ui-euugli",
      kUk6DE: "ui-845mor",
      kOIVth: "ui-ehausa",
      kGNEyG: "ui-6s0dn4",
      $$css: !0
    }
  },
  gMi = {
    base: {
      k1xSpc: "ui-78zum5",
      kmuXW: "ui-2lah0s",
      kGNEyG: "ui-6s0dn4",
      kjj79g: "ui-l56j7k",
      kzqmXN: "ui-6jxa94",
      kZKoxP: "ui-1v9usgg",
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  bMi = {
    base: {
      k7Eaqz: "ui-euugli",
      kGuDYH: "ui-4z9k3i",
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  yMi = {
    base: {
      k8aIck: "ui-jlip5",
      kqG3fB: "ui-kyw5k8",
      kXHlph: "ui-6ikm8r",
      kORKVm: "ui-10wlt62",
      kg5iWk: "ui-lyipyv",
      $$css: !0
    }
  },
  wMi = {
    base: {
      kMwMTN: "ui-1jh5svw",
      $$css: !0
    }
  },
  _Mi = {
    base: {
      kMwMTN: "ui-1jh5svw",
      $$css: !0
    }
  };
function lKr(r, e) {
  if (!r || !d2i.isValidElement(r)) return r;
  const a = r;
  return QEt("span", {
    className: Ne({
      rootClass: "ui-automations-picker-menu-item__icon",
      stylexStyles: [gMi.base, e && wMi.base],
      className: r0e("automations-picker-menu-item__icon", e && "automations-picker-menu-item__icon--destructive")
    }).className,
    children: a
  });
}
i(lKr, "renderMenuItemIcon");
function i0e(r) {
  const e = u2i(29),
    {
      icon: a,
      label: s,
      onClick: l,
      onMouseDown: u,
      onMouseEnter: p,
      type: m,
      disabled: b,
      rightSlot: g,
      className: _,
      rootStyle: k,
      alignItems: x,
      truncateLabel: C,
      tooltipContent: E
    } = r,
    A = m === void 0 ? "default" : m,
    $ = x === void 0 ? "center" : x,
    I = C === void 0 ? !0 : C,
    R = A === "destructive",
    M = R && fMi.base;
  let P;
  e[0] !== _ || e[1] !== R || e[2] !== k || e[3] !== M ? (P = Ne({
    rootClass: "ui-automations-picker-menu-item",
    stylexStyles: [mMi.base, M, k],
    className: r0e("group automations-picker-menu-item", R && "automations-picker-menu-item--destructive", _)
  }), e[0] = _, e[1] = R, e[2] = k, e[3] = M, e[4] = P) : P = e[4];
  const j = P.className;
  let L;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (L = Ne({
    rootClass: "ui-automations-picker-menu-item__body",
    stylexStyles: hMi.base,
    className: "automations-picker-menu-item__body"
  }), e[5] = L) : L = e[5];
  const z = L.className;
  let B;
  e[6] !== a || e[7] !== R ? (B = lKr(a, R), e[6] = a, e[7] = R, e[8] = B) : B = e[8];
  let F;
  e[9] !== $ || e[10] !== R || e[11] !== s || e[12] !== I ? (F = s && QEt("span", {
    className: Ne({
      rootClass: "ui-automations-picker-menu-item__label",
      stylexStyles: [bMi.base, $ === "center" && I && yMi.base, R && _Mi.base],
      className: r0e("automations-picker-menu-item__label", $ === "center" && I && "automations-picker-menu-item__label--truncate", R && "automations-picker-menu-item__label--destructive")
    }).className,
    children: s
  }), e[9] = $, e[10] = R, e[11] = s, e[12] = I, e[13] = F) : F = e[13];
  let q;
  e[14] !== $ || e[15] !== F || e[16] !== B ? (q = UXn("div", {
    className: z,
    "data-align": $,
    children: [B, F]
  }), e[14] = $, e[15] = F, e[16] = B, e[17] = q) : q = e[17];
  let H;
  e[18] !== b || e[19] !== l || e[20] !== u || e[21] !== p || e[22] !== g || e[23] !== q || e[24] !== P.className ? (H = UXn("button", {
    type: "button",
    onClick: l,
    onMouseDown: u,
    onMouseEnter: p,
    disabled: b,
    className: j,
    children: [q, g]
  }), e[18] = b, e[19] = l, e[20] = u, e[21] = p, e[22] = g, e[23] = q, e[24] = P.className, e[25] = H) : H = e[25];
  const Z = H;
  if (E === void 0 || E === "") return Z;
  let V;
  return e[26] !== Z || e[27] !== E ? (V = QEt(hm, {
    content: E,
    placement: "right",
    sameAxisOnly: !0,
    openDelay: 1e3,
    children: Z
  }), e[26] = Z, e[27] = E, e[28] = V) : V = e[28], V;
}
i(i0e, "MenuItem");
var vMi = {
    base: {
      kVAEAm: "ui-ixxii4",
      kaIpWk: "ui-1m7fhj7",
      kfzvcC: "ui-67bb7w",
      kWkggS: "ui-f1vpex",
      kEafiO: "ui-178xt8z",
      kPef9Z: "ui-13fuv20",
      kLZC3w: "ui-1aeic0j",
      kWqL5O: "ui-s1s249",
      kSWEuD: "ui-32b0ac",
      k26BEO: "ui-141kqco",
      kt9PQ7: "ui-so031l",
      kfdmCh: "ui-1q0q8m5",
      kL6WhQ: "ui-17fyfba",
      kZ1KPB: "ui-e0pwq",
      k4WBpm: "ui-19ypqd9",
      kaZRDh: "ui-1arpupx",
      kGVxlE: "ui-e8b6fs",
      kzqmXN: "ui-14atkfc",
      kMv6JI: "ui-1acoasx",
      kGuDYH: "ui-4z9k3i",
      kLWn49: "ui-d4r4e8",
      kb6lSQ: "ui-1yppyca",
      kMwMTN: "ui-1wd3ewq",
      $$css: !0
    }
  },
  kMi = {
    base: {
      kVAEAm: "ui-ixxii4",
      kpwlN0: "ui-10a8y8t",
      kfzvcC: "ui-67bb7w",
      kkrTdU: "ui-t0e3qv",
      kEafiO: "ui-972fbf",
      kPef9Z: "ui-1ejq31n",
      kWqL5O: "ui-gfja2r",
      kSWEuD: "ui-11pwa6s",
      kt9PQ7: "ui-1qhh985",
      kfdmCh: "ui-1sy0etr",
      kZ1KPB: "ui-yj58a3",
      k4WBpm: "ui-1b16gh4",
      kWkggS: "ui-jbqb8w",
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1uhho1l",
      $$css: !0
    }
  },
  xMi = {
    base: {
      kLKAdn: "ui-f6zju3",
      kpe85a: "ui-g31tg3",
      kGO01o: "ui-cnij5n",
      kE3dHu: "ui-43mhey",
      $$css: !0
    }
  },
  CMi = {
    base: {
      kLKAdn: "ui-uve7l6",
      kpe85a: "ui-1yxiud8",
      kGO01o: "ui-1rgtt3y",
      kE3dHu: "ui-yab65l",
      kGuDYH: "ui-4z9k3i",
      kMwMTN: "ui-19aaqeu",
      kSiTet: "ui-1ks1olk",
      $$css: !0
    }
  },
  SMi = {
    base: {
      kLKAdn: "ui-exx8yu",
      kpe85a: "ui-1xpa7k",
      kGO01o: "ui-18d9i69",
      kE3dHu: "ui-1uhho1l",
      $$css: !0
    }
  },
  xOe = [],
  EMi = 1e3;