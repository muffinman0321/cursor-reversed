async function n5_(e, t) {
  return t <= 0 ? !e.aborted : e.aborted ? !1 : new Promise(n => {
    const i = setTimeout(() => {
        e.removeEventListener("abort", r), n(!0);
      }, t),
      r = () => {
        clearTimeout(i), n(!1);
      };
    e.addEventListener("abort", r, {
      once: !0
    });
  });
}
function i5_(e) {
  if (e === void 0) return {
    apiKey: void 0,
    openaiApiBaseUrl: void 0,
    azureState: void 0,
    bedrockState: void 0
  };
  switch (e.case) {
    case "apiKeyCredentials":
      return {
        apiKey: e.value.apiKey,
        openaiApiBaseUrl: e.value.baseUrl,
        azureState: void 0,
        bedrockState: void 0
      };
    case "azureCredentials":
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: new _ms({
          apiKey: e.value.apiKey,
          baseUrl: e.value.baseUrl,
          deployment: e.value.deployment,
          useAzure: !0
        }),
        bedrockState: void 0
      };
    case "bedrockCredentials":
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: void 0,
        bedrockState: new bms({
          accessKey: e.value.accessKey,
          secretKey: e.value.secretKey,
          region: e.value.region,
          sessionToken: e.value.sessionToken ?? "",
          useBedrock: !0
        })
      };
    case void 0:
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: void 0,
        bedrockState: void 0
      };
    default:
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: void 0,
        bedrockState: void 0
      };
  }
}
function r5_(e, t) {
  const n = t?.trim(),
    i = e.conversationMap;
  n && i !== void 0 && (e.fullConversationHeadersOnly = e.fullConversationHeadersOnly?.filter(r => {
    const s = i[r.bubbleId]?.toolFormerData,
      o = (s?.tool === ct.TASK || s?.tool === ct.TASK_V2) && s.toolCallId === n;
    return o && delete i[r.bubbleId], !o;
  }) ?? []), e.queueItems = [], e.selectedQueueItemId = void 0, e.inputEditSession = void 0, e.editingQueueItemId = void 0, e.editingQueueItemSnapshot = void 0;
}
function s5_(e) {
  return e.mode === gDn.PLAN ? "plan" : e.readonly ? "chat" : "agent";
}
function o5_(e, t) {
  return e ?? t;
}
function YZ(e) {
  const t = e?.trim();
  return t && t.length > 0 ? t : void 0;
}
function nGh(e, t) {
  if (!e) return;
  const n = YZ(t);
  if (!n) return;
  const i = e.toolCallIdHistory?.map(YZ).filter(a => a !== void 0) ?? [],
    r = YZ(e.toolCallId);
  i.length === 0 && r && i.push(r), i.at(-1) !== n && i.push(n);
  const s = e.toolCallIdHistory,
    o = s?.length !== i.length || i.some((a, c) => s?.[c] !== a);
  if (!(e.toolCallId === n && !o)) return {
    ...e,
    toolCallId: n,
    toolCallIdHistory: i
  };
}
function iGh(e, t, n) {
  const i = n.trim(),
    r = e?.map(YZ).filter(s => s !== void 0 && s !== i) ?? [];
  if (t && t !== i && !r.includes(t) && r.push(t), r.length !== 0 && !(e && r.length === e.length && r.every((s, o) => e[o] === s))) return r.slice(-oGh);
}
function a5_(e) {
  switch (e) {
    case aGh:
      return Jp.RUN_BUGBOT_REVIEW;
    case cGh:
      return Jp.RUN_SECURITY_REVIEW;
    default:
      return;
  }
}