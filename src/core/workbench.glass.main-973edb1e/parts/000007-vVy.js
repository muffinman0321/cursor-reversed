function vVy(t, e, n, i) {
  if (!(t && typeof t == "object")) {
    e.eventTypes.push("unknown:non-object");
    return;
  }
  if (t instanceof Error) {
    i.setStatus({
      code: DI,
      message: "internal_error"
    }), mv(t, {
      mechanism: {
        handled: !1,
        type: "auto.ai.openai.stream-response"
      }
    });
    return;
  }
  if (!("type" in t)) return;
  const r = t;
  if (!tdd.includes(r.type)) {
    e.eventTypes.push(r.type);
    return;
  }
  if (n && (r.type === "response.output_item.done" && "item" in r && e.responsesApiToolCalls.push(r.item), r.type === "response.output_text.delta" && "delta" in r && r.delta)) {
    e.responseTexts.push(r.delta);
    return;
  }
  if ("response" in r) {
    const {
      response: s
    } = r;
    e.responseId = s.id ?? e.responseId, e.responseModel = s.model ?? e.responseModel, e.responseTimestamp = s.created_at ?? e.responseTimestamp, s.usage && (e.promptTokens = s.usage.input_tokens, e.completionTokens = s.usage.output_tokens, e.totalTokens = s.usage.total_tokens), s.status && e.finishReasons.push(s.status), n && s.output_text && e.responseTexts.push(s.output_text);
  }
}
async function* _Vy(t, e, n) {
  const i = {
    eventTypes: [],
    responseTexts: [],
    finishReasons: [],
    responseId: "",
    responseModel: "",
    responseTimestamp: 0,
    promptTokens: void 0,
    completionTokens: void 0,
    totalTokens: void 0,
    chatCompletionToolCalls: {},
    responsesApiToolCalls: []
  };
  try {
    for await (const r of t) mVy(r) ? gVy(r, i, n) : pVy(r) && vVy(r, i, n, e), yield r;
  } finally {
    q2o(e, i.responseId, i.responseModel, i.responseTimestamp), G2o(e, i.promptTokens, i.completionTokens, i.totalTokens), e.setAttributes({
      [UJn]: !0
    }), i.finishReasons.length && e.setAttributes({
      [j_t]: JSON.stringify(i.finishReasons)
    }), n && i.responseTexts.length && e.setAttributes({
      [eAe]: i.responseTexts.join("")
    });
    const s = [...Object.values(i.chatCompletionToolCalls), ...i.responsesApiToolCalls];
    s.length > 0 && e.setAttributes({
      [Jje]: JSON.stringify(s)
    }), e.end();
  }
}
var bVy = L({
  "streaming.js"() {
    "use strict";

    E(), Ede(), rZ(), tAe(), obr(), idd();
  }
});
function yVy(t, e) {
  const n = {
    [LJn]: "openai",
    [D4t]: W2o(e),
    [YE]: "auto.ai.openai"
  };
  if (t.length > 0 && typeof t[0] == "object" && t[0] !== null) {
    const i = t[0],
      r = Array.isArray(i.tools) ? i.tools : [],
      o = i.web_search_options && typeof i.web_search_options == "object" ? [{
        type: "web_search_options",
        ...i.web_search_options
      }] : [],
      a = [...r, ...o];
    a.length > 0 && (n[tbr] = JSON.stringify(a));
  }
  if (t.length > 0 && typeof t[0] == "object" && t[0] !== null) {
    const i = t[0];
    n[Ide] = i.model ?? "unknown", "temperature" in i && (n[OJn] = i.temperature), "top_p" in i && (n[BJn] = i.top_p), "frequency_penalty" in i && (n[FJn] = i.frequency_penalty), "presence_penalty" in i && (n[ebr] = i.presence_penalty), "stream" in i && (n[Z_r] = i.stream);
  } else n[Ide] = "unknown";
  return n;
}
function SVy(t, e, n) {
  if (q2o(t, e.id, e.model, e.created), e.usage && G2o(t, e.usage.prompt_tokens, e.usage.completion_tokens, e.usage.total_tokens), Array.isArray(e.choices)) {
    const i = e.choices.map(r => r.finish_reason).filter(r => r !== null);
    if (i.length > 0 && t.setAttributes({
      [j_t]: JSON.stringify(i)
    }), n) {
      const r = e.choices.map(s => s.message?.tool_calls).filter(s => Array.isArray(s) && s.length > 0).flat();
      r.length > 0 && t.setAttributes({
        [Jje]: JSON.stringify(r)
      });
    }
  }
}
function kVy(t, e, n) {
  if (q2o(t, e.id, e.model, e.created_at), e.status && t.setAttributes({
    [j_t]: JSON.stringify([e.status])
  }), e.usage && G2o(t, e.usage.input_tokens, e.usage.output_tokens, e.usage.total_tokens), n) {
    const i = e;
    if (Array.isArray(i.output) && i.output.length > 0) {
      const r = i.output.filter(s => typeof s == "object" && s !== null && s.type === "function_call");
      r.length > 0 && t.setAttributes({
        [Jje]: JSON.stringify(r)
      });
    }
  }
}
function wVy(t, e, n) {
  if (!e || typeof e != "object") return;
  const i = e;
  if (dVy(i)) {
    if (SVy(t, i, n), n && i.choices?.length) {
      const r = i.choices.map(s => s.message?.content || "");
      t.setAttributes({
        [eAe]: JSON.stringify(r)
      });
    }
  } else hVy(i) && (kVy(t, i, n), n && i.output_text && t.setAttributes({
    [eAe]: i.output_text
  }));
}
function rdd(t, e) {
  if ("messages" in e) {
    const n = $_t(e.messages);
    t.setAttributes({
      [Zje]: n
    });
  }
  if ("input" in e) {
    const n = $_t(e.input);
    t.setAttributes({
      [Zje]: n
    });
  }
}
function CVy() {
  const e = qb().getClient(),
    n = e?.getIntegrationByName(H2o),
    i = n ? !!e?.getOptions().sendDefaultPii : !1;
  return {
    recordInputs: n?.options?.recordInputs ?? i,
    recordOutputs: n?.options?.recordOutputs ?? i
  };
}
function TVy(t, e, n, i) {
  return async function (...s) {
    const o = i || CVy(),
      a = yVy(s, e),
      l = a[Ide] || "unknown",
      c = W2o(e),
      u = s[0];
    return u && typeof u == "object" && u.stream === !0 ? ROe({
      name: `${c} ${l} stream-response`,
      op: ndd(e),
      attributes: a
    }, async h => {
      try {
        o.recordInputs && s[0] && typeof s[0] == "object" && rdd(h, s[0]);
        const p = await t.apply(n, s);
        return _Vy(p, h, o.recordOutputs ?? !1);
      } catch (p) {
        throw h.setStatus({
          code: DI,
          message: "internal_error"
        }), mv(p, {
          mechanism: {
            handled: !1,
            type: "auto.ai.openai.stream",
            data: {
              function: e
            }
          }
        }), h.end(), p;
      }
    }) : Uet({
      name: `${c} ${l}`,
      op: ndd(e),
      attributes: a
    }, async h => {
      try {
        o.recordInputs && s[0] && typeof s[0] == "object" && rdd(h, s[0]);
        const p = await t.apply(n, s);
        return wVy(h, p, o.recordOutputs), p;
      } catch (p) {
        throw mv(p, {
          mechanism: {
            handled: !1,
            type: "auto.ai.openai",
            data: {
              function: e
            }
          }
        }), p;
      }
    });
  };
}
function sdd(t, e = "", n) {
  return new Proxy(t, {
    get(i, r) {
      const s = i[r],
        o = uVy(e, String(r));
      return typeof s == "function" && cVy(o) ? TVy(s, o, i, n) : typeof s == "function" ? s.bind(i) : s && typeof s == "object" ? sdd(s, o, n) : s;
    }
  });
}
function odd(t, e) {
  return sdd(t, "", e);
}
var EVy = L({
  "index.js"() {
    "use strict";

    E(), nR(), Ede(), rW(), rZ(), Zhn(), tAe(), WJn(), obr(), bVy(), idd();
  }
});
function IVy(t, e) {
  return "type" in t && typeof t.type == "string" && t.type === "error" ? (e.setStatus({
    code: DI,
    message: t.error?.type ?? "internal_error"
  }), mv(t.error, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic.anthropic_error"
    }
  }), !0) : !1;
}
function xVy(t, e) {
  if (t.type === "message_delta" && t.usage && "output_tokens" in t.usage && typeof t.usage.output_tokens == "number" && (e.completionTokens = t.usage.output_tokens), t.message) {
    const n = t.message;
    n.id && (e.responseId = n.id), n.model && (e.responseModel = n.model), n.stop_reason && e.finishReasons.push(n.stop_reason), n.usage && (typeof n.usage.input_tokens == "number" && (e.promptTokens = n.usage.input_tokens), typeof n.usage.cache_creation_input_tokens == "number" && (e.cacheCreationInputTokens = n.usage.cache_creation_input_tokens), typeof n.usage.cache_read_input_tokens == "number" && (e.cacheReadInputTokens = n.usage.cache_read_input_tokens));
  }
}
function AVy(t, e) {
  t.type !== "content_block_start" || typeof t.index != "number" || !t.content_block || (t.content_block.type === "tool_use" || t.content_block.type === "server_tool_use") && (e.activeToolBlocks[t.index] = {
    id: t.content_block.id,
    name: t.content_block.name,
    inputJsonParts: []
  });
}
function RVy(t, e, n) {
  if (!(t.type !== "content_block_delta" || !t.delta)) {
    if (typeof t.index == "number" && "partial_json" in t.delta && typeof t.delta.partial_json == "string") {
      const i = e.activeToolBlocks[t.index];
      i && i.inputJsonParts.push(t.delta.partial_json);
    }
    n && typeof t.delta.text == "string" && e.responseTexts.push(t.delta.text);
  }
}
function PVy(t, e) {
  if (t.type !== "content_block_stop" || typeof t.index != "number") return;
  const n = e.activeToolBlocks[t.index];
  if (!n) return;
  const i = n.inputJsonParts.join("");
  let r;
  try {
    r = i ? JSON.parse(i) : {};
  } catch {
    r = {
      __unparsed: i
    };
  }
  e.toolCalls.push({
    type: "tool_use",
    id: n.id,
    name: n.name,
    input: r
  }), delete e.activeToolBlocks[t.index];
}
function add(t, e, n, i) {
  !(t && typeof t == "object") || IVy(t, i) || (xVy(t, e), AVy(t, e), RVy(t, e, n), PVy(t, e));
}
function MVy(t, e, n) {
  e.isRecording() && (t.responseId && e.setAttributes({
    [P4t]: t.responseId
  }), t.responseModel && e.setAttributes({
    [R4t]: t.responseModel
  }), F2o(e, t.promptTokens, t.completionTokens, t.cacheCreationInputTokens, t.cacheReadInputTokens), e.setAttributes({
    [UJn]: !0
  }), t.finishReasons.length > 0 && e.setAttributes({
    [j_t]: JSON.stringify(t.finishReasons)
  }), n && t.responseTexts.length > 0 && e.setAttributes({
    [eAe]: t.responseTexts.join("")
  }), n && t.toolCalls.length > 0 && e.setAttributes({
    [Jje]: JSON.stringify(t.toolCalls)
  }), e.end());
}
async function* DVy(t, e, n) {
  const i = {
    responseTexts: [],
    finishReasons: [],
    responseId: "",
    responseModel: "",
    promptTokens: void 0,
    completionTokens: void 0,
    cacheCreationInputTokens: void 0,
    cacheReadInputTokens: void 0,
    toolCalls: [],
    activeToolBlocks: {}
  };
  try {
    for await (const r of t) add(r, i, n, e), yield r;
  } finally {
    i.responseId && e.setAttributes({
      [P4t]: i.responseId
    }), i.responseModel && e.setAttributes({
      [R4t]: i.responseModel
    }), F2o(e, i.promptTokens, i.completionTokens, i.cacheCreationInputTokens, i.cacheReadInputTokens), e.setAttributes({
      [UJn]: !0
    }), i.finishReasons.length > 0 && e.setAttributes({
      [j_t]: JSON.stringify(i.finishReasons)
    }), n && i.responseTexts.length > 0 && e.setAttributes({
      [eAe]: i.responseTexts.join("")
    }), n && i.toolCalls.length > 0 && e.setAttributes({
      [Jje]: JSON.stringify(i.toolCalls)
    }), e.end();
  }
}
function NVy(t, e, n) {
  const i = {
    responseTexts: [],
    finishReasons: [],
    responseId: "",
    responseModel: "",
    promptTokens: void 0,
    completionTokens: void 0,
    cacheCreationInputTokens: void 0,
    cacheReadInputTokens: void 0,
    toolCalls: [],
    activeToolBlocks: {}
  };
  return t.on("streamEvent", r => {
    add(r, i, n, e);
  }), t.on("message", () => {
    MVy(i, e, n);
  }), t.on("error", r => {
    mv(r, {
      mechanism: {
        handled: !1,
        type: "auto.ai.anthropic.stream_error"
      }
    }), e.isRecording() && (e.setStatus({
      code: DI,
      message: "stream_error"
    }), e.end());
  }), t;
}
var LVy = L({
    "streaming.js"() {
      "use strict";

      E(), Ede(), rZ(), tAe(), WJn();
    }
  }),
  ldd,
  cdd,
  udd = L({
    "constants.js"() {
      "use strict";

      E(), ldd = "Anthropic_AI", cdd = ["messages.create", "messages.stream", "messages.countTokens", "models.get", "completions.create", "models.retrieve", "beta.messages.create"];
    }
  });
function OVy(t) {
  return cdd.includes(t);
}
function FVy(t, e) {
  e.error && (t.setStatus({
    code: DI,
    message: e.error.type || "internal_error"
  }), mv(e.error, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic.anthropic_error"
    }
  }));
}
var BVy = L({
  "utils.js"() {
    "use strict";

    E(), Ede(), rZ(), udd();
  }
});
function UVy(t, e) {
  const n = {
    [LJn]: "anthropic",
    [D4t]: HJn(e),
    [YE]: "auto.ai.anthropic"
  };
  if (t.length > 0 && typeof t[0] == "object" && t[0] !== null) {
    const i = t[0];
    i.tools && Array.isArray(i.tools) && (n[tbr] = JSON.stringify(i.tools)), n[Ide] = i.model ?? "unknown", "temperature" in i && (n[OJn] = i.temperature), "top_p" in i && (n[BJn] = i.top_p), "stream" in i && (n[Z_r] = i.stream), "top_k" in i && (n[P2o] = i.top_k), "frequency_penalty" in i && (n[FJn] = i.frequency_penalty), "max_tokens" in i && (n[J_r] = i.max_tokens);
  } else e === "models.retrieve" || e === "models.get" ? n[Ide] = t[0] : n[Ide] = "unknown";
  return n;
}
function z2o(t, e) {
  if ("messages" in e) {
    const n = $_t(e.messages);
    t.setAttributes({
      [Zje]: n
    });
  }
  if ("input" in e) {
    const n = $_t(e.input);
    t.setAttributes({
      [Zje]: n
    });
  }
  "prompt" in e && t.setAttributes({
    [Cud]: JSON.stringify(e.prompt)
  });
}
function jVy(t, e) {
  if ("content" in e && Array.isArray(e.content)) {
    t.setAttributes({
      [eAe]: e.content.map(i => i.text).filter(i => !!i).join("")
    });
    const n = [];
    for (const i of e.content) (i.type === "tool_use" || i.type === "server_tool_use") && n.push(i);
    n.length > 0 && t.setAttributes({
      [Jje]: JSON.stringify(n)
    });
  }
  "completion" in e && t.setAttributes({
    [eAe]: e.completion
  }), "input_tokens" in e && t.setAttributes({
    [eAe]: JSON.stringify(e.input_tokens)
  });
}
function $Vy(t, e) {
  "id" in e && "model" in e && (t.setAttributes({
    [P4t]: e.id,
    [R4t]: e.model
  }), "created" in e && typeof e.created == "number" && t.setAttributes({
    [N2o]: new Date(e.created * 1e3).toISOString()
  }), "created_at" in e && typeof e.created_at == "number" && t.setAttributes({
    [N2o]: new Date(e.created_at * 1e3).toISOString()
  }), "usage" in e && e.usage && F2o(t, e.usage.input_tokens, e.usage.output_tokens, e.usage.cache_creation_input_tokens, e.usage.cache_read_input_tokens));
}
function HVy(t, e, n) {
  if (!(!e || typeof e != "object")) {
    if ("type" in e && e.type === "error") {
      FVy(t, e);
      return;
    }
    n && jVy(t, e), $Vy(t, e);
  }
}
function ddd(t, e, n) {
  throw mv(t, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic",
      data: {
        function: n
      }
    }
  }), e.isRecording() && (e.setStatus({
    code: DI,
    message: "internal_error"
  }), e.end()), t;
}
function WVy(t, e, n, i, r, s, o, a, l, c, u) {
  const d = r[Ide] ?? "unknown",
    h = {
      name: `${s} ${d} stream-response`,
      op: nbr(o),
      attributes: r
    };
  return c && !u ? ROe(h, async p => {
    try {
      l.recordInputs && a && z2o(p, a);
      const f = await t.apply(n, i);
      return DVy(f, p, l.recordOutputs ?? !1);
    } catch (f) {
      return ddd(f, p, o);
    }
  }) : ROe(h, p => {
    try {
      l.recordInputs && a && z2o(p, a);
      const f = e.apply(n, i);
      return NVy(f, p, l.recordOutputs ?? !1);
    } catch (f) {
      return ddd(f, p, o);
    }
  });
}
function GVy(t, e, n, i) {
  return new Proxy(t, {
    apply(r, s, o) {
      const a = UVy(o, e),
        l = a[Ide] ?? "unknown",
        c = HJn(e),
        u = typeof o[0] == "object" ? o[0] : void 0,
        d = !!u?.stream,
        h = e === "messages.stream";
      return d || h ? WVy(t, r, n, o, a, c, e, u, i, d, h) : Uet({
        name: `${c} ${l}`,
        op: nbr(e),
        attributes: a
      }, p => (i.recordInputs && u && z2o(p, u), _Jn(() => r.apply(n, o), f => {
        mv(f, {
          mechanism: {
            handled: !1,
            type: "auto.ai.anthropic",
            data: {
              function: e
            }
          }
        });
      }, () => {}, f => HVy(p, f, i.recordOutputs))));
    }
  });
}
function hdd(t, e = "", n) {
  return new Proxy(t, {
    get(i, r) {
      const s = i[r],
        o = Nud(e, String(r));
      return typeof s == "function" && OVy(o) ? GVy(s, o, i, n) : typeof s == "function" ? s.bind(i) : s && typeof s == "object" ? hdd(s, o, n) : s;
    }
  });
}
function pdd(t, e) {
  const n = !!lh()?.getOptions().sendDefaultPii,
    i = {
      recordInputs: n,
      recordOutputs: n,
      ...e
    };
  return hdd(t, "", i);
}
var qVy = L({
    "index.js"() {
      "use strict";

      E(), nR(), Ede(), rW(), rZ(), Zhn(), tAe(), WJn(), p_r(), LVy(), BVy();
    }
  }),
  mdd,
  V2o,
  fdd,
  K2o,
  gdd,
  Y2o = L({
    "constants.js"() {
      "use strict";

      E(), mdd = "Google_GenAI", V2o = ["models.generateContent", "models.generateContentStream", "chats.create", "sendMessage", "sendMessageStream"], fdd = "google_genai", K2o = "chats.create", gdd = "chat";
    }
  });
function zVy(t, e) {
  const n = t?.promptFeedback;
  if (n?.blockReason) {
    const i = n.blockReasonMessage ?? n.blockReason;
    return e.setStatus({
      code: DI,
      message: `Content blocked: ${i}`
    }), mv(`Content blocked: ${i}`, {
      mechanism: {
        handled: !1,
        type: "auto.ai.google_genai"
      }
    }), !0;
  }
  return !1;
}
function VVy(t, e) {
  typeof t.responseId == "string" && (e.responseId = t.responseId), typeof t.modelVersion == "string" && (e.responseModel = t.modelVersion);
  const n = t.usageMetadata;
  n && (typeof n.promptTokenCount == "number" && (e.promptTokens = n.promptTokenCount), typeof n.candidatesTokenCount == "number" && (e.completionTokens = n.candidatesTokenCount), typeof n.totalTokenCount == "number" && (e.totalTokens = n.totalTokenCount));
}
function KVy(t, e, n) {
  Array.isArray(t.functionCalls) && e.toolCalls.push(...t.functionCalls);
  for (const i of t.candidates ?? []) {
    i?.finishReason && !e.finishReasons.includes(i.finishReason) && e.finishReasons.push(i.finishReason);
    for (const r of i?.content?.parts ?? []) n && r.text && e.responseTexts.push(r.text), r.functionCall && e.toolCalls.push({
      type: "function",
      id: r.functionCall.id,
      name: r.functionCall.name,
      arguments: r.functionCall.args
    });
  }
}
function YVy(t, e, n, i) {
  !t || zVy(t, i) || (VVy(t, e), KVy(t, e, n));
}
async function* XVy(t, e, n) {
  const i = {
    responseTexts: [],
    finishReasons: [],
    toolCalls: []
  };
  try {
    for await (const r of t) YVy(r, i, n, e), yield r;
  } finally {
    const r = {
      [UJn]: !0
    };
    i.responseId && (r[P4t] = i.responseId), i.responseModel && (r[R4t] = i.responseModel), i.promptTokens !== void 0 && (r[Wet] = i.promptTokens), i.completionTokens !== void 0 && (r[Get] = i.completionTokens), i.totalTokens !== void 0 && (r[M4t] = i.totalTokens), i.finishReasons.length && (r[j_t] = JSON.stringify(i.finishReasons)), n && i.responseTexts.length && (r[eAe] = i.responseTexts.join("")), n && i.toolCalls.length && (r[Jje] = JSON.stringify(i.toolCalls)), e.setAttributes(r), e.end();
  }
}
var QVy = L({
  "streaming.js"() {
    "use strict";

    E(), Ede(), rZ(), tAe();
  }
});
function ZVy(t) {
  if (V2o.includes(t)) return !0;
  const e = t.split(".").pop();
  return V2o.includes(e);
}
function JVy(t) {
  return t.includes("Stream") || t.endsWith("generateContentStream") || t.endsWith("sendMessageStream");
}
var eKy = L({
  "utils.js"() {
    "use strict";

    E(), Y2o();
  }
});
function vdd(t, e) {
  if ("model" in t && typeof t.model == "string") return t.model;
  if (e && typeof e == "object") {
    const n = e;
    if ("model" in n && typeof n.model == "string") return n.model;
    if ("modelVersion" in n && typeof n.modelVersion == "string") return n.modelVersion;
  }
  return "unknown";
}
function tKy(t) {
  const e = {};
  return "temperature" in t && typeof t.temperature == "number" && (e[OJn] = t.temperature), "topP" in t && typeof t.topP == "number" && (e[BJn] = t.topP), "topK" in t && typeof t.topK == "number" && (e[P2o] = t.topK), "maxOutputTokens" in t && typeof t.maxOutputTokens == "number" && (e[J_r] = t.maxOutputTokens), "frequencyPenalty" in t && typeof t.frequencyPenalty == "number" && (e[FJn] = t.frequencyPenalty), "presencePenalty" in t && typeof t.presencePenalty == "number" && (e[ebr] = t.presencePenalty), e;
}
function nKy(t, e, n) {
  const i = {
    [LJn]: fdd,
    [D4t]: HJn(t),
    [YE]: "auto.ai.google_genai"
  };
  if (e) {
    if (i[Ide] = vdd(e, n), "config" in e && typeof e.config == "object" && e.config) {
      const r = e.config;
      if (Object.assign(i, tKy(r)), "tools" in r && Array.isArray(r.tools)) {
        const s = r.tools.map(o => o.functionDeclarations);
        i[tbr] = JSON.stringify(s);
      }
    }
  } else i[Ide] = vdd({}, n);
  return i;
}
function _dd(t, e) {
  if ("contents" in e) {
    const n = e.contents,
      i = $_t(n);
    t.setAttributes({
      [Zje]: i
    });
  }
  if ("message" in e) {
    const n = e.message,
      i = $_t(n);
    t.setAttributes({
      [Zje]: i
    });
  }
  if ("history" in e) {
    const n = e.history,
      i = $_t(n);
    t.setAttributes({
      [Zje]: i
    });
  }
}
function iKy(t, e, n) {
  if (!(!e || typeof e != "object")) {
    if (e.usageMetadata && typeof e.usageMetadata == "object") {
      const i = e.usageMetadata;
      typeof i.promptTokenCount == "number" && t.setAttributes({
        [Wet]: i.promptTokenCount
      }), typeof i.candidatesTokenCount == "number" && t.setAttributes({
        [Get]: i.candidatesTokenCount
      }), typeof i.totalTokenCount == "number" && t.setAttributes({
        [M4t]: i.totalTokenCount
      });
    }
    if (n && Array.isArray(e.candidates) && e.candidates.length > 0) {
      const i = e.candidates.map(r => r.content?.parts && Array.isArray(r.content.parts) ? r.content.parts.map(s => typeof s.text == "string" ? s.text : "").filter(s => s.length > 0).join("") : "").filter(r => r.length > 0);
      i.length > 0 && t.setAttributes({
        [eAe]: i.join("")
      });
    }
    if (n && e.functionCalls) {
      const i = e.functionCalls;
      Array.isArray(i) && i.length > 0 && t.setAttributes({
        [Jje]: JSON.stringify(i)
      });
    }
  }
}
function bdd(t, e, n, i) {
  const r = e === K2o;
  return new Proxy(t, {
    apply(s, o, a) {
      const l = a[0],
        c = nKy(e, l, n),
        u = c[Ide] ?? "unknown",
        d = HJn(e);
      return JVy(e) ? ROe({
        name: `${d} ${u} stream-response`,
        op: nbr(e),
        attributes: c
      }, async h => {
        try {
          i.recordInputs && l && _dd(h, l);
          const p = await s.apply(n, a);
          return XVy(p, h, !!i.recordOutputs);
        } catch (p) {
          throw h.setStatus({
            code: DI,
            message: "internal_error"
          }), mv(p, {
            mechanism: {
              handled: !1,
              type: "auto.ai.google_genai",
              data: {
                function: e
              }
            }
          }), h.end(), p;
        }
      }) : Uet({
        name: r ? `${d} ${u} create` : `${d} ${u}`,
        op: nbr(e),
        attributes: c
      }, h => (i.recordInputs && l && _dd(h, l), _Jn(() => s.apply(n, a), p => {
        mv(p, {
          mechanism: {
            handled: !1,
            type: "auto.ai.google_genai",
            data: {
              function: e
            }
          }
        });
      }, () => {}, p => {
        r || iKy(h, p, i.recordOutputs);
      })));
    }
  });
}
function X2o(t, e = "", n) {
  return new Proxy(t, {
    get: (i, r, s) => {
      const o = Reflect.get(i, r, s),
        a = Nud(e, String(r));
      if (typeof o == "function" && ZVy(a)) {
        if (a === K2o) {
          const l = bdd(o, a, i, n);
          return function (...u) {
            const d = l(...u);
            return d && typeof d == "object" ? X2o(d, gdd, n) : d;
          };
        }
        return bdd(o, a, i, n);
      }
      return typeof o == "function" ? o.bind(i) : o && typeof o == "object" ? X2o(o, a, n) : o;
    }
  });
}
function ydd(t, e) {
  const n = !!lh()?.getOptions().sendDefaultPii,
    i = {
      recordInputs: n,
      recordOutputs: n,
      ...e
    };
  return X2o(t, "", i);
}
var rKy = L({
    "index.js"() {
      "use strict";

      E(), nR(), Ede(), rW(), rZ(), Zhn(), tAe(), WJn(), p_r(), Y2o(), QVy(), eKy();
    }
  }),
  Sdd,
  dpn,
  kdd,
  Q2o = L({
    "constants.js"() {
      "use strict";

      E(), Sdd = "LangChain", dpn = "auto.ai.langchain", kdd = {
        human: "user",
        ai: "assistant",
        assistant: "assistant",
        system: "system",
        function: "function",
        tool: "tool"
      };
    }
  });
function tve(t) {
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function GJn(t) {
  const e = t.toLowerCase();
  return kdd[e] ?? e;
}
function wdd(t) {
  return t.includes("System") ? "system" : t.includes("Human") ? "user" : t.includes("AI") || t.includes("Assistant") ? "assistant" : t.includes("Function") ? "function" : t.includes("Tool") ? "tool" : "user";
}
function Cdd(t) {
  if (!(!t || Array.isArray(t))) return t.invocation_params;
}
function sKy(t) {
  return t.map(e => {
    const n = e._getType;
    if (typeof n == "function") {
      const r = n.call(e);
      return {
        role: GJn(r),
        content: tve(e.content)
      };
    }
    const i = e.constructor?.name;
    if (i) return {
      role: GJn(wdd(i)),
      content: tve(e.content)
    };
    if (e.type) {
      const r = String(e.type).toLowerCase();
      return {
        role: GJn(r),
        content: tve(e.content)
      };
    }
    if (e.role) return {
      role: GJn(String(e.role)),
      content: tve(e.content)
    };
    if (e.lc === 1 && e.kwargs) {
      const r = e.id,
        s = Array.isArray(r) && r.length > 0 ? r[r.length - 1] : "",
        o = typeof s == "string" ? wdd(s) : "user";
      return {
        role: GJn(o),
        content: tve(e.kwargs?.content)
      };
    }
    return {
      role: "user",
      content: tve(e.content)
    };
  });
}
function oKy(t, e, n) {
  const i = {},
    r = "kwargs" in t ? t.kwargs : void 0,
    s = e?.temperature ?? n?.ls_temperature ?? r?.temperature;
  nve(i, OJn, s);
  const o = e?.max_tokens ?? n?.ls_max_tokens ?? r?.max_tokens;
  nve(i, J_r, o);
  const a = e?.top_p ?? r?.top_p;
  nve(i, BJn, a);
  const l = e?.frequency_penalty;
  nve(i, FJn, l);
  const c = e?.presence_penalty;
  return nve(i, ebr, c), e && "stream" in e && t$e(i, Z_r, !!e.stream), i;
}
function Tdd(t, e, n, i, r, s) {
  return {
    [LJn]: tve(t ?? "langchain"),
    [D4t]: n,
    [Ide]: tve(e),
    [YE]: dpn,
    ...oKy(i, r, s)
  };
}
function aKy(t, e, n, i, r) {
  const s = r?.ls_provider,
    o = i?.model ?? r?.ls_model_name ?? "unknown",
    a = Tdd(s, o, "pipeline", t, i, r);
  if (n && Array.isArray(e) && e.length > 0) {
    const l = e.map(c => ({
      role: "user",
      content: c
    }));
    t$e(a, Zje, tve(l));
  }
  return a;
}
function lKy(t, e, n, i, r) {
  const s = r?.ls_provider ?? t.id?.[2],
    o = i?.model ?? r?.ls_model_name ?? "unknown",
    a = Tdd(s, o, "chat", t, i, r);
  if (n && Array.isArray(e) && e.length > 0) {
    const l = sKy(e.flat());
    t$e(a, Zje, tve(l));
  }
  return a;
}
function cKy(t, e) {
  const n = [],
    i = t.flat();
  for (const r of i) {
    const s = r.message?.content;
    if (Array.isArray(s)) for (const o of s) {
      const a = o;
      a.type === "tool_use" && n.push(a);
    }
  }
  n.length > 0 && t$e(e, Jje, tve(n));
}
function uKy(t, e) {
  if (!t) return;
  const n = t.tokenUsage,
    i = t.usage;
  if (n) nve(e, Wet, n.promptTokens), nve(e, Get, n.completionTokens), nve(e, M4t, n.totalTokens);else if (i) {
    nve(e, Wet, i.input_tokens), nve(e, Get, i.output_tokens);
    const r = Number(i.input_tokens),
      s = Number(i.output_tokens),
      o = (Number.isNaN(r) ? 0 : r) + (Number.isNaN(s) ? 0 : s);
    o > 0 && nve(e, M4t, o), i.cache_creation_input_tokens !== void 0 && nve(e, Eud, i.cache_creation_input_tokens), i.cache_read_input_tokens !== void 0 && nve(e, Iud, i.cache_read_input_tokens);
  }
}
function dKy(t, e) {
  if (!t) return;
  const n = {};
  if (Array.isArray(t.generations)) {
    const s = t.generations.flat().map(o => o.generation_info?.finish_reason).filter(o => typeof o == "string");
    if (s.length > 0 && t$e(n, j_t, tve(s)), cKy(t.generations, n), e) {
      const o = t.generations.flat().map(a => a.text ?? a.message?.content).filter(a => typeof a == "string");
      o.length > 0 && t$e(n, eAe, tve(o));
    }
  }
  uKy(t.llmOutput, n);
  const i = t.llmOutput,
    r = i?.model_name ?? i?.model;
  return r && t$e(n, R4t, r), i?.id && t$e(n, P4t, i.id), i?.stop_reason && t$e(n, Tud, tve(i.stop_reason)), n;
}
var t$e,
  nve,
  hKy = L({
    "utils.js"() {
      "use strict";

      E(), rW(), tAe(), Q2o(), t$e = (t, e, n) => {
        n != null && (t[e] = n);
      }, nve = (t, e, n) => {
        const i = Number(n);
        Number.isNaN(i) || (t[e] = i);
      };
    }
  });
function pKy(t = {}) {
  const e = t.recordInputs ?? !1,
    n = t.recordOutputs ?? !1,
    i = new Map(),
    r = o => {
      const a = i.get(o);
      a?.isRecording() && (a.end(), i.delete(o));
    },
    s = {
      lc_serializable: !1,
      lc_namespace: ["langchain_core", "callbacks", "sentry"],
      lc_secrets: void 0,
      lc_attributes: void 0,
      lc_aliases: void 0,
      lc_serializable_keys: void 0,
      lc_id: ["langchain_core", "callbacks", "sentry"],
      lc_kwargs: {},
      name: "SentryCallbackHandler",
      ignoreLLM: !1,
      ignoreChain: !1,
      ignoreAgent: !1,
      ignoreRetriever: !1,
      ignoreCustomEvent: !1,
      raiseError: !1,
      awaitHandlers: !0,
      handleLLMStart(o, a, l, c, u, d, h, p) {
        const f = Cdd(d),
          g = aKy(o, a, e, f, h),
          _ = g[Ide],
          b = g[D4t];
        ROe({
          name: `${b} ${_}`,
          op: "gen_ai.pipeline",
          attributes: {
            ...g,
            [Ax]: "gen_ai.pipeline"
          }
        }, y => (i.set(l, y), y));
      },
      handleChatModelStart(o, a, l, c, u, d, h, p) {
        const f = Cdd(d),
          g = lKy(o, a, e, f, h),
          _ = g[Ide],
          b = g[D4t];
        ROe({
          name: `${b} ${_}`,
          op: "gen_ai.chat",
          attributes: {
            ...g,
            [Ax]: "gen_ai.chat"
          }
        }, y => (i.set(l, y), y));
      },
      handleLLMEnd(o, a, l, c, u) {
        const d = i.get(a);
        if (d?.isRecording()) {
          const h = dKy(o, n);
          h && d.setAttributes(h), r(a);
        }
      },
      handleLLMError(o, a) {
        const l = i.get(a);
        l?.isRecording() && (l.setStatus({
          code: DI,
          message: "llm_error"
        }), r(a)), mv(o, {
          mechanism: {
            handled: !1,
            type: `${dpn}.llm_error_handler`
          }
        });
      },
      handleChainStart(o, a, l, c) {
        const u = o.name || "unknown_chain",
          d = {
            [YE]: "auto.ai.langchain",
            "langchain.chain.name": u
          };
        e && (d["langchain.chain.inputs"] = JSON.stringify(a)), ROe({
          name: `chain ${u}`,
          op: "gen_ai.invoke_agent",
          attributes: {
            ...d,
            [Ax]: "gen_ai.invoke_agent"
          }
        }, h => (i.set(l, h), h));
      },
      handleChainEnd(o, a) {
        const l = i.get(a);
        l?.isRecording() && (n && l.setAttributes({
          "langchain.chain.outputs": JSON.stringify(o)
        }), r(a));
      },
      handleChainError(o, a) {
        const l = i.get(a);
        l?.isRecording() && (l.setStatus({
          code: DI,
          message: "chain_error"
        }), r(a)), mv(o, {
          mechanism: {
            handled: !1,
            type: `${dpn}.chain_error_handler`
          }
        });
      },
      handleToolStart(o, a, l, c) {
        const u = o.name || "unknown_tool",
          d = {
            [YE]: dpn,
            "gen_ai.tool.name": u
          };
        e && (d["gen_ai.tool.input"] = a), ROe({
          name: `execute_tool ${u}`,
          op: "gen_ai.execute_tool",
          attributes: {
            ...d,
            [Ax]: "gen_ai.execute_tool"
          }
        }, h => (i.set(l, h), h));
      },
      handleToolEnd(o, a) {
        const l = i.get(a);
        l?.isRecording() && (n && l.setAttributes({
          "gen_ai.tool.output": JSON.stringify(o)
        }), r(a));
      },
      handleToolError(o, a) {
        const l = i.get(a);
        l?.isRecording() && (l.setStatus({
          code: DI,
          message: "tool_error"
        }), r(a)), mv(o, {
          mechanism: {
            handled: !1,
            type: `${dpn}.tool_error_handler`
          }
        });
      },
      copy() {
        return s;
      },
      toJSON() {
        return {
          lc: 1,
          type: "not_implemented",
          id: s.lc_id
        };
      },
      toJSONNotImplemented() {
        return {
          lc: 1,
          type: "not_implemented",
          id: s.lc_id
        };
      }
    };
  return s;
}
var mKy = L({
  "index.js"() {
    "use strict";

    E(), Ede(), rW(), rZ(), Zhn(), tAe(), Q2o(), hKy();
  }
});
function qJn(t) {
  if (t !== void 0) return t >= 400 && t < 500 ? "warning" : t >= 500 ? "error" : void 0;
}
var fKy = L({
    "breadcrumb-log-level.js"() {
      "use strict";

      E();
    }
  }),
  Z2o,
  Edd = L({
    "error.js"() {
      "use strict";

      E(), Z2o = class extends Error {
        constructor(t, e = "warn") {
          super(t), this.message = t, this.logLevel = e;
        }
      };
    }
  });
function gKy() {
  try {
    return new ErrorEvent(""), !0;
  } catch {
    return !1;
  }
}
function vKy() {
  try {
    return new DOMError(""), !0;
  } catch {
    return !1;
  }
}
function _Ky() {
  try {
    return new DOMException(""), !0;
  } catch {
    return !1;
  }
}
function Idd() {
  return "history" in N4t && !!N4t.history;
}
function J2o() {
  if (!("fetch" in N4t)) return !1;
  try {
    return new Headers(), new Request("http://www.example.com"), new Response(), !0;
  } catch {
    return !1;
  }
}
function abr(t) {
  return t && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(t.toString());
}
function lbr() {
  if (typeof EdgeRuntime == "string") return !0;
  if (!J2o()) return !1;
  if (abr(N4t.fetch)) return !0;
  let t = !1;
  const e = N4t.document;
  if (e && typeof e.createElement == "function") try {
    const n = e.createElement("iframe");
    n.hidden = !0, e.head.appendChild(n), n.contentWindow?.fetch && (t = abr(n.contentWindow.fetch)), e.head.removeChild(n);
  } catch (n) {
    of && so.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", n);
  }
  return t;
}
function ePo() {
  return "ReportingObserver" in N4t;
}
function bKy() {
  if (!J2o()) return !1;
  try {
    return new Request("_", {
      referrerPolicy: "origin"
    }), !0;
  } catch {
    return !1;
  }
}
var N4t,
  xdd,
  Add = L({
    "supports.js"() {
      "use strict";

      E(), QR(), JC(), m8(), N4t = t_, xdd = J2o;
    }
  });
function L4t(t, e) {
  const n = "fetch";
  Oet(n, t), Fet(n, () => Rdd(void 0, e));
}
function tPo(t) {
  const e = "fetch-body-resolved";
  Oet(e, t), Fet(e, () => Rdd(SKy));
}
function Rdd(t, e = !1) {
  e && !lbr() || cD(t_, "fetch", function (n) {
    return function (...i) {
      const r = new Error(),
        {
          method: s,
          url: o
        } = kKy(i),
        a = {
          args: i,
          fetchData: {
            method: s,
            url: o
          },
          startTimestamp: R3() * 1e3,
          virtualError: r,
          headers: wKy(i)
        };
      return t || pke("fetch", {
        ...a
      }), n.apply(t_, i).then(async l => (t ? t(l) : pke("fetch", {
        ...a,
        endTimestamp: R3() * 1e3,
        response: l
      }), l), l => {
        if (pke("fetch", {
          ...a,
          endTimestamp: R3() * 1e3,
          error: l
        }), IOe(l) && l.stack === void 0 && (l.stack = r.stack, tZ(l, "framesToPop", 1)), l instanceof TypeError && (l.message === "Failed to fetch" || l.message === "Load failed" || l.message === "NetworkError when attempting to fetch resource.")) try {
          const c = new URL(a.fetchData.url);
          l.message = `${l.message} (${c.host})`;
        } catch {}
        throw l;
      });
    };
  });
}