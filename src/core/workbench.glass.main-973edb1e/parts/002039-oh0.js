async function oh0(t, e) {
  return e <= 0 ? !t.aborted : t.aborted ? !1 : new Promise(n => {
    const i = setTimeout(() => {
        t.removeEventListener("abort", r), n(!0);
      }, e),
      r = () => {
        clearTimeout(i), n(!1);
      };
    t.addEventListener("abort", r, {
      once: !0
    });
  });
}
function ah0(t) {
  if (t === void 0) return {
    apiKey: void 0,
    openaiApiBaseUrl: void 0,
    azureState: void 0,
    bedrockState: void 0
  };
  switch (t.case) {
    case "apiKeyCredentials":
      return {
        apiKey: t.value.apiKey,
        openaiApiBaseUrl: t.value.baseUrl,
        azureState: void 0,
        bedrockState: void 0
      };
    case "azureCredentials":
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: new v9o({
          apiKey: t.value.apiKey,
          baseUrl: t.value.baseUrl,
          deployment: t.value.deployment,
          useAzure: !0
        }),
        bedrockState: void 0
      };
    case "bedrockCredentials":
      return {
        apiKey: void 0,
        openaiApiBaseUrl: void 0,
        azureState: void 0,
        bedrockState: new _9o({
          accessKey: t.value.accessKey,
          secretKey: t.value.secretKey,
          region: t.value.region,
          sessionToken: t.value.sessionToken ?? "",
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
function lh0(t, e) {
  const n = e?.trim(),
    i = t.conversationMap;
  n && i !== void 0 && (t.fullConversationHeadersOnly = t.fullConversationHeadersOnly?.filter(r => {
    const s = i[r.bubbleId]?.toolFormerData,
      o = (s?.tool === St.TASK || s?.tool === St.TASK_V2) && s.toolCallId === n;
    return o && delete i[r.bubbleId], !o;
  }) ?? []), t.queueItems = [], t.selectedQueueItemId = void 0, t.inputEditSession = void 0, t.editingQueueItemId = void 0, t.editingQueueItemSnapshot = void 0;
}
function ch0(t) {
  return t.mode === dri.PLAN ? "plan" : t.readonly ? "chat" : "agent";
}
function uh0(t, e) {
  return t ?? e;
}
function Ele(t) {
  const e = t?.trim();
  return e && e.length > 0 ? e : void 0;
}
function RBf(t, e) {
  if (!t) return;
  const n = Ele(e);
  if (!n) return;
  const i = t.toolCallIdHistory?.map(Ele).filter(a => a !== void 0) ?? [],
    r = Ele(t.toolCallId);
  i.length === 0 && r && i.push(r), i.at(-1) !== n && i.push(n);
  const s = t.toolCallIdHistory,
    o = s?.length !== i.length || i.some((a, l) => s?.[l] !== a);
  if (!(t.toolCallId === n && !o)) return {
    ...t,
    toolCallId: n,
    toolCallIdHistory: i
  };
}
function PBf(t, e, n) {
  const i = n.trim(),
    r = t?.map(Ele).filter(s => s !== void 0 && s !== i) ?? [];
  if (e && e !== i && !r.includes(e) && r.push(e), r.length !== 0 && !(t && r.length === t.length && r.every((s, o) => t[o] === s))) return r.slice(-NBf);
}
function dh0(t) {
  switch (t) {
    case LBf:
      return Ou.RUN_BUGBOT_REVIEW;
    case OBf:
      return Ou.RUN_SECURITY_REVIEW;
    default:
      return;
  }
}