function _9f({
  userText: t,
  richText: e,
  messageId: n,
  conversationId: i,
  selectedContext: r,
  mode: s,
  bestOfNGroupId: o,
  simulatedMsgReason: a,
  simulatedMessageMetadata: l,
  sentByVoiceCall: c,
  systemReminder: u,
  beforeSubmitPromptHookAdditionalContexts: d,
  projectDetails: h,
  customModeIntent: p
}) {
  const f = a === void 0 ? p : void 0;
  return new Qk({
    text: t,
    messageId: n ?? i,
    selectedContext: r,
    mode: s,
    bestOfNGroupId: o,
    richText: e,
    hookAdditionalContexts: [...(d ?? [])],
    ...(h !== void 0 ? {
      projectDetails: h
    } : {}),
    ...(f !== void 0 ? {
      customModeIntent: f
    } : {}),
    ...(a !== void 0 && {
      isSimulatedMsg: !0,
      simulatedMsgReason: a,
      simulatedMessageMetadata: l
    }),
    ...(c === !0 && {
      sentByVoiceCall: !0
    }),
    ...(u !== void 0 && u.length > 0 && {
      subagentSystemReminder: u
    })
  });
}
function b9f(t) {
  return t.owningProjectAgentId !== void 0 && t.simulatedMsgReason === void 0 && t.bestOfNGroupId === void 0;
}
async function gd0(t) {
  const e = await crypto.subtle.digest("SHA-256", t);
  return new Uint8Array(e);
}
function dms(t, e) {
  return t.aborted ? {
    status: "aborted",
    error: w9f
  } : e !== void 0 ? {
    status: "error",
    error: e instanceof Error ? e.message : String(e)
  } : {
    status: "success"
  };
}
function y9f(t) {
  const e = t.data.fullConversationHeadersOnly;
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i?.type === qr.HUMAN) return;
    if (i?.type === qr.AI) {
      const r = t.data.conversationMap[i.bubbleId]?.text?.trim();
      if (r) return r;
    }
  }
}
function vd0(t) {
  const e = t.data.fullConversationHeadersOnly;
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i?.type !== qr.HUMAN) continue;
    if (!/^[A-Za-z0-9_-]+$/.test(i.bubbleId)) return;
    const r = i.createdAt ?? t.data.conversationMap[i.bubbleId]?.createdAt,
      s = new Date(r ?? 0);
    return {
      runId: i.bubbleId,
      pathTimestamp: Number.isNaN(s.getTime()) ? new Date(0) : s
    };
  }
}
function S9f(t, e = {}) {
  let n = !1;
  const i = t.data.fullConversationHeadersOnly;
  for (let r = i.length - 1; r >= 0; r--) {
    const s = i[r];
    if (s?.type === qr.HUMAN) {
      n = t.data.conversationMap[s.bubbleId]?.isSimulatedMsg === !0;
      break;
    }
  }
  return {
    isSimulatedTurn: e.isSimulatedTurn === !0 || n,
    isBestOfNTurn: e.isBestOfNTurn === !0 || t.data.isBestOfNParent === !0 || t.data.isBestOfNSubcomposer === !0
  };
}
async function hms(t, e, n, i) {
  const r = new Array(n.length);
  let s = 0,
    o = !1;
  const a = async () => {
    for (; !o && s < n.length;) {
      const c = s++;
      let u;
      try {
        u = {
          ok: !0,
          blob: await e.getBlob(t, oie(n[c]))
        };
      } catch (d) {
        u = {
          ok: !1,
          error: d
        };
      }
      r[c] = u, i?.(u) && (o = !0);
    }
  };
  await Promise.all(Array.from({
    length: Math.min(ySl, n.length)
  }, a));
  const l = [];
  for (const c of r) if (!c || (l.push(c), i?.(c))) break;
  return l;
}