function WHh({
  userText: e,
  richText: t,
  messageId: n,
  conversationId: i,
  selectedContext: r,
  mode: s,
  bestOfNGroupId: o,
  simulatedMsgReason: a,
  simulatedMessageMetadata: c,
  sentByVoiceCall: l,
  systemReminder: u,
  beforeSubmitPromptHookAdditionalContexts: h,
  projectDetails: p,
  customModeIntent: g
}) {
  const f = a === void 0 ? g : void 0;
  return new o0({
    text: e,
    messageId: n ?? i,
    selectedContext: r,
    mode: s,
    bestOfNGroupId: o,
    richText: t,
    hookAdditionalContexts: [...(h ?? [])],
    ...(p !== void 0 ? {
      projectDetails: p
    } : {}),
    ...(f !== void 0 ? {
      customModeIntent: f
    } : {}),
    ...(a !== void 0 && {
      isSimulatedMsg: !0,
      simulatedMsgReason: a,
      simulatedMessageMetadata: c
    }),
    ...(l === !0 && {
      sentByVoiceCall: !0
    }),
    ...(u !== void 0 && u.length > 0 && {
      subagentSystemReminder: u
    })
  });
}
function GHh(e) {
  return e.owningProjectAgentId !== void 0 && e.simulatedMsgReason === void 0 && e.bestOfNGroupId === void 0;
}
async function dB_(e) {
  const t = await crypto.subtle.digest("SHA-256", e);
  return new Uint8Array(t);
}
function oor(e, t) {
  return e.aborted ? {
    status: "aborted",
    error: zHh
  } : t !== void 0 ? {
    status: "error",
    error: t instanceof Error ? t.message : String(t)
  } : {
    status: "success"
  };
}
function jHh(e) {
  const t = e.data.fullConversationHeadersOnly;
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n];
    if (i?.type === kr.HUMAN) return;
    if (i?.type === kr.AI) {
      const r = e.data.conversationMap[i.bubbleId]?.text?.trim();
      if (r) return r;
    }
  }
}
function hB_(e) {
  const t = e.data.fullConversationHeadersOnly;
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n];
    if (i?.type !== kr.HUMAN) continue;
    if (!/^[A-Za-z0-9_-]+$/.test(i.bubbleId)) return;
    const r = i.createdAt ?? e.data.conversationMap[i.bubbleId]?.createdAt,
      s = new Date(r ?? 0);
    return {
      runId: i.bubbleId,
      pathTimestamp: Number.isNaN(s.getTime()) ? new Date(0) : s
    };
  }
}
function VHh(e, t = {}) {
  let n = !1;
  const i = e.data.fullConversationHeadersOnly;
  for (let r = i.length - 1; r >= 0; r--) {
    const s = i[r];
    if (s?.type === kr.HUMAN) {
      n = e.data.conversationMap[s.bubbleId]?.isSimulatedMsg === !0;
      break;
    }
  }
  return {
    isSimulatedTurn: t.isSimulatedTurn === !0 || n,
    isBestOfNTurn: t.isBestOfNTurn === !0 || e.data.isBestOfNParent === !0 || e.data.isBestOfNSubcomposer === !0
  };
}
async function aor(e, t, n, i) {
  const r = new Array(n.length);
  let s = 0,
    o = !1;
  const a = async () => {
    for (; !o && s < n.length;) {
      const l = s++;
      let u;
      try {
        u = {
          ok: !0,
          blob: await t.getBlob(e, Hq(n[l]))
        };
      } catch (h) {
        u = {
          ok: !1,
          error: h
        };
      }
      r[l] = u, i?.(u) && (o = !0);
    }
  };
  await Promise.all(Array.from({
    length: Math.min(dOo, n.length)
  }, a));
  const c = [];
  for (const l of r) if (!l || (c.push(l), i?.(l))) break;
  return c;
}