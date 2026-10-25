function W5g(e, t, n, i) {
  if (!(e && typeof e == "object")) {
    t.eventTypes.push("unknown:non-object");
    return;
  }
  if (e instanceof Error) {
    i.setStatus({
      code: A0,
      message: "internal_error"
    }), Jm(e, {
      mechanism: {
        handled: !1,
        type: "auto.ai.openai.stream-response"
      }
    });
    return;
  }
  if (!("type" in e)) return;
  const r = e;
  if (!l5c.includes(r.type)) {
    t.eventTypes.push(r.type);
    return;
  }
  if (n && (r.type === "response.output_item.done" && "item" in r && t.responsesApiToolCalls.push(r.item), r.type === "response.output_text.delta" && "delta" in r && r.delta)) {
    t.responseTexts.push(r.delta);
    return;
  }
  if ("response" in r) {
    const {
      response: s
    } = r;
    t.responseId = s.id ?? t.responseId, t.responseModel = s.model ?? t.responseModel, t.responseTimestamp = s.created_at ?? t.responseTimestamp, s.usage && (t.promptTokens = s.usage.input_tokens, t.completionTokens = s.usage.output_tokens, t.totalTokens = s.usage.total_tokens), s.status && t.finishReasons.push(s.status), n && s.output_text && t.responseTexts.push(s.output_text);
  }
}
async function* G5g(e, t, n) {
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
    for await (const r of e) U5g(r) ? H5g(r, i, n) : B5g(r) && W5g(r, i, n, t), yield r;
  } finally {
    tes(t, i.responseId, i.responseModel, i.responseTimestamp), ees(t, i.promptTokens, i.completionTokens, i.totalTokens), t.setAttributes({
      [lvn]: !0
    }), i.finishReasons.length && t.setAttributes({
      [RKe]: JSON.stringify(i.finishReasons)
    }), n && i.responseTexts.length && t.setAttributes({
      [Ife]: i.responseTexts.join("")
    });
    const s = [...Object.values(i.chatCompletionToolCalls), ...i.responsesApiToolCalls];
    s.length > 0 && t.setAttributes({
      [qRe]: JSON.stringify(s)
    }), t.end();
  }
}
var j5g = W({
  "streaming.js"() {
    "use strict";

    I(), QJ(), AW(), xfe(), Sbi(), d5c();
  }
});
function V5g(e, t) {
  const n = {
    [svn]: "openai",
    [Fmt]: JJr(t),
    [VC]: "auto.ai.openai"
  };
  if (e.length > 0 && typeof e[0] == "object" && e[0] !== null) {
    const i = e[0],
      r = Array.isArray(i.tools) ? i.tools : [],
      o = i.web_search_options && typeof i.web_search_options == "object" ? [{
        type: "web_search_options",
        ...i.web_search_options
      }] : [],
      a = [...r, ...o];
    a.length > 0 && (n[fbi] = JSON.stringify(a));
  }
  if (e.length > 0 && typeof e[0] == "object" && e[0] !== null) {
    const i = e[0];
    n[JJ] = i.model ?? "unknown", "temperature" in i && (n[ovn] = i.temperature), "top_p" in i && (n[cvn] = i.top_p), "frequency_penalty" in i && (n[avn] = i.frequency_penalty), "presence_penalty" in i && (n[gbi] = i.presence_penalty), "stream" in i && (n[pbi] = i.stream);
  } else n[JJ] = "unknown";
  return n;
}
function q5g(e, t, n) {
  if (tes(e, t.id, t.model, t.created), t.usage && ees(e, t.usage.prompt_tokens, t.usage.completion_tokens, t.usage.total_tokens), Array.isArray(t.choices)) {
    const i = t.choices.map(r => r.finish_reason).filter(r => r !== null);
    if (i.length > 0 && e.setAttributes({
      [RKe]: JSON.stringify(i)
    }), n) {
      const r = t.choices.map(s => s.message?.tool_calls).filter(s => Array.isArray(s) && s.length > 0).flat();
      r.length > 0 && e.setAttributes({
        [qRe]: JSON.stringify(r)
      });
    }
  }
}
function z5g(e, t, n) {
  if (tes(e, t.id, t.model, t.created_at), t.status && e.setAttributes({
    [RKe]: JSON.stringify([t.status])
  }), t.usage && ees(e, t.usage.input_tokens, t.usage.output_tokens, t.usage.total_tokens), n) {
    const i = t;
    if (Array.isArray(i.output) && i.output.length > 0) {
      const r = i.output.filter(s => typeof s == "object" && s !== null && s.type === "function_call");
      r.length > 0 && e.setAttributes({
        [qRe]: JSON.stringify(r)
      });
    }
  }
}
function K5g(e, t, n) {
  if (!t || typeof t != "object") return;
  const i = t;
  if (O5g(i)) {
    if (q5g(e, i, n), n && i.choices?.length) {
      const r = i.choices.map(s => s.message?.content || "");
      e.setAttributes({
        [Ife]: JSON.stringify(r)
      });
    }
  } else F5g(i) && (z5g(e, i, n), n && i.output_text && e.setAttributes({
    [Ife]: i.output_text
  }));
}
function h5c(e, t) {
  if ("messages" in t) {
    const n = MKe(t.messages);
    e.setAttributes({
      [VRe]: n
    });
  }
  if ("input" in t) {
    const n = MKe(t.input);
    e.setAttributes({
      [VRe]: n
    });
  }
}
function Y5g() {
  const t = tv().getClient(),
    n = t?.getIntegrationByName(QJr),
    i = n ? !!t?.getOptions().sendDefaultPii : !1;
  return {
    recordInputs: n?.options?.recordInputs ?? i,
    recordOutputs: n?.options?.recordOutputs ?? i
  };
}
function X5g(e, t, n, i) {
  return async function (...s) {
    const o = i || Y5g(),
      a = V5g(s, t),
      c = a[JJ] || "unknown",
      l = JJr(t),
      u = s[0];
    return u && typeof u == "object" && u.stream === !0 ? ICe({
      name: `${l} ${c} stream-response`,
      op: u5c(t),
      attributes: a
    }, async p => {
      try {
        o.recordInputs && s[0] && typeof s[0] == "object" && h5c(p, s[0]);
        const g = await e.apply(n, s);
        return G5g(g, p, o.recordOutputs ?? !1);
      } catch (g) {
        throw p.setStatus({
          code: A0,
          message: "internal_error"
        }), Jm(g, {
          mechanism: {
            handled: !1,
            type: "auto.ai.openai.stream",
            data: {
              function: t
            }
          }
        }), p.end(), g;
      }
    }) : B5e({
      name: `${l} ${c}`,
      op: u5c(t),
      attributes: a
    }, async p => {
      try {
        o.recordInputs && s[0] && typeof s[0] == "object" && h5c(p, s[0]);
        const g = await e.apply(n, s);
        return K5g(p, g, o.recordOutputs), g;
      } catch (g) {
        throw Jm(g, {
          mechanism: {
            handled: !1,
            type: "auto.ai.openai",
            data: {
              function: t
            }
          }
        }), g;
      }
    });
  };
}
function p5c(e, t = "", n) {
  return new Proxy(e, {
    get(i, r) {
      const s = i[r],
        o = N5g(t, String(r));
      return typeof s == "function" && L5g(o) ? X5g(s, o, i, n) : typeof s == "function" ? s.bind(i) : s && typeof s == "object" ? p5c(s, o, n) : s;
    }
  });
}
function m5c(e, t) {
  return p5c(e, "", t);
}
var Z5g = W({
  "index.js"() {
    "use strict";

    I(), UT(), QJ(), g6(), AW(), HOt(), xfe(), pvn(), Sbi(), j5g(), d5c();
  }
});
function Q5g(e, t) {
  return "type" in e && typeof e.type == "string" && e.type === "error" ? (t.setStatus({
    code: A0,
    message: e.error?.type ?? "internal_error"
  }), Jm(e.error, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic.anthropic_error"
    }
  }), !0) : !1;
}
function J5g(e, t) {
  if (e.type === "message_delta" && e.usage && "output_tokens" in e.usage && typeof e.usage.output_tokens == "number" && (t.completionTokens = e.usage.output_tokens), e.message) {
    const n = e.message;
    n.id && (t.responseId = n.id), n.model && (t.responseModel = n.model), n.stop_reason && t.finishReasons.push(n.stop_reason), n.usage && (typeof n.usage.input_tokens == "number" && (t.promptTokens = n.usage.input_tokens), typeof n.usage.cache_creation_input_tokens == "number" && (t.cacheCreationInputTokens = n.usage.cache_creation_input_tokens), typeof n.usage.cache_read_input_tokens == "number" && (t.cacheReadInputTokens = n.usage.cache_read_input_tokens));
  }
}
function e9g(e, t) {
  e.type !== "content_block_start" || typeof e.index != "number" || !e.content_block || (e.content_block.type === "tool_use" || e.content_block.type === "server_tool_use") && (t.activeToolBlocks[e.index] = {
    id: e.content_block.id,
    name: e.content_block.name,
    inputJsonParts: []
  });
}
function t9g(e, t, n) {
  if (!(e.type !== "content_block_delta" || !e.delta)) {
    if (typeof e.index == "number" && "partial_json" in e.delta && typeof e.delta.partial_json == "string") {
      const i = t.activeToolBlocks[e.index];
      i && i.inputJsonParts.push(e.delta.partial_json);
    }
    n && typeof e.delta.text == "string" && t.responseTexts.push(e.delta.text);
  }
}
function n9g(e, t) {
  if (e.type !== "content_block_stop" || typeof e.index != "number") return;
  const n = t.activeToolBlocks[e.index];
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
  t.toolCalls.push({
    type: "tool_use",
    id: n.id,
    name: n.name,
    input: r
  }), delete t.activeToolBlocks[e.index];
}
function g5c(e, t, n, i) {
  !(e && typeof e == "object") || Q5g(e, i) || (J5g(e, t), e9g(e, t), t9g(e, t, n), n9g(e, t));
}
function i9g(e, t, n) {
  t.isRecording() && (e.responseId && t.setAttributes({
    [Nmt]: e.responseId
  }), e.responseModel && t.setAttributes({
    [Lmt]: e.responseModel
  }), zJr(t, e.promptTokens, e.completionTokens, e.cacheCreationInputTokens, e.cacheReadInputTokens), t.setAttributes({
    [lvn]: !0
  }), e.finishReasons.length > 0 && t.setAttributes({
    [RKe]: JSON.stringify(e.finishReasons)
  }), n && e.responseTexts.length > 0 && t.setAttributes({
    [Ife]: e.responseTexts.join("")
  }), n && e.toolCalls.length > 0 && t.setAttributes({
    [qRe]: JSON.stringify(e.toolCalls)
  }), t.end());
}
async function* r9g(e, t, n) {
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
    for await (const r of e) g5c(r, i, n, t), yield r;
  } finally {
    i.responseId && t.setAttributes({
      [Nmt]: i.responseId
    }), i.responseModel && t.setAttributes({
      [Lmt]: i.responseModel
    }), zJr(t, i.promptTokens, i.completionTokens, i.cacheCreationInputTokens, i.cacheReadInputTokens), t.setAttributes({
      [lvn]: !0
    }), i.finishReasons.length > 0 && t.setAttributes({
      [RKe]: JSON.stringify(i.finishReasons)
    }), n && i.responseTexts.length > 0 && t.setAttributes({
      [Ife]: i.responseTexts.join("")
    }), n && i.toolCalls.length > 0 && t.setAttributes({
      [qRe]: JSON.stringify(i.toolCalls)
    }), t.end();
  }
}
function s9g(e, t, n) {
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
  return e.on("streamEvent", r => {
    g5c(r, i, n, t);
  }), e.on("message", () => {
    i9g(i, t, n);
  }), e.on("error", r => {
    Jm(r, {
      mechanism: {
        handled: !1,
        type: "auto.ai.anthropic.stream_error"
      }
    }), t.isRecording() && (t.setStatus({
      code: A0,
      message: "stream_error"
    }), t.end());
  }), e;
}
var o9g = W({
    "streaming.js"() {
      "use strict";

      I(), QJ(), AW(), xfe(), pvn();
    }
  }),
  f5c,
  v5c,
  _5c = W({
    "constants.js"() {
      "use strict";

      I(), f5c = "Anthropic_AI", v5c = ["messages.create", "messages.stream", "messages.countTokens", "models.get", "completions.create", "models.retrieve", "beta.messages.create"];
    }
  });
function a9g(e) {
  return v5c.includes(e);
}
function c9g(e, t) {
  t.error && (e.setStatus({
    code: A0,
    message: t.error.type || "internal_error"
  }), Jm(t.error, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic.anthropic_error"
    }
  }));
}
var l9g = W({
  "utils.js"() {
    "use strict";

    I(), QJ(), AW(), _5c();
  }
});
function u9g(e, t) {
  const n = {
    [svn]: "anthropic",
    [Fmt]: hvn(t),
    [VC]: "auto.ai.anthropic"
  };
  if (e.length > 0 && typeof e[0] == "object" && e[0] !== null) {
    const i = e[0];
    i.tools && Array.isArray(i.tools) && (n[fbi] = JSON.stringify(i.tools)), n[JJ] = i.model ?? "unknown", "temperature" in i && (n[ovn] = i.temperature), "top_p" in i && (n[cvn] = i.top_p), "stream" in i && (n[pbi] = i.stream), "top_k" in i && (n[HJr] = i.top_k), "frequency_penalty" in i && (n[avn] = i.frequency_penalty), "max_tokens" in i && (n[mbi] = i.max_tokens);
  } else t === "models.retrieve" || t === "models.get" ? n[JJ] = e[0] : n[JJ] = "unknown";
  return n;
}
function nes(e, t) {
  if ("messages" in t) {
    const n = MKe(t.messages);
    e.setAttributes({
      [VRe]: n
    });
  }
  if ("input" in t) {
    const n = MKe(t.input);
    e.setAttributes({
      [VRe]: n
    });
  }
  "prompt" in t && e.setAttributes({
    [DBc]: JSON.stringify(t.prompt)
  });
}
function d9g(e, t) {
  if ("content" in t && Array.isArray(t.content)) {
    e.setAttributes({
      [Ife]: t.content.map(i => i.text).filter(i => !!i).join("")
    });
    const n = [];
    for (const i of t.content) (i.type === "tool_use" || i.type === "server_tool_use") && n.push(i);
    n.length > 0 && e.setAttributes({
      [qRe]: JSON.stringify(n)
    });
  }
  "completion" in t && e.setAttributes({
    [Ife]: t.completion
  }), "input_tokens" in t && e.setAttributes({
    [Ife]: JSON.stringify(t.input_tokens)
  });
}
function h9g(e, t) {
  "id" in t && "model" in t && (e.setAttributes({
    [Nmt]: t.id,
    [Lmt]: t.model
  }), "created" in t && typeof t.created == "number" && e.setAttributes({
    [jJr]: new Date(t.created * 1e3).toISOString()
  }), "created_at" in t && typeof t.created_at == "number" && e.setAttributes({
    [jJr]: new Date(t.created_at * 1e3).toISOString()
  }), "usage" in t && t.usage && zJr(e, t.usage.input_tokens, t.usage.output_tokens, t.usage.cache_creation_input_tokens, t.usage.cache_read_input_tokens));
}
function p9g(e, t, n) {
  if (!(!t || typeof t != "object")) {
    if ("type" in t && t.type === "error") {
      c9g(e, t);
      return;
    }
    n && d9g(e, t), h9g(e, t);
  }
}
function b5c(e, t, n) {
  throw Jm(e, {
    mechanism: {
      handled: !1,
      type: "auto.ai.anthropic",
      data: {
        function: n
      }
    }
  }), t.isRecording() && (t.setStatus({
    code: A0,
    message: "internal_error"
  }), t.end()), e;
}
function m9g(e, t, n, i, r, s, o, a, c, l, u) {
  const h = r[JJ] ?? "unknown",
    p = {
      name: `${s} ${h} stream-response`,
      op: vbi(o),
      attributes: r
    };
  return l && !u ? ICe(p, async g => {
    try {
      c.recordInputs && a && nes(g, a);
      const f = await e.apply(n, i);
      return r9g(f, g, c.recordOutputs ?? !1);
    } catch (f) {
      return b5c(f, g, o);
    }
  }) : ICe(p, g => {
    try {
      c.recordInputs && a && nes(g, a);
      const f = t.apply(n, i);
      return s9g(f, g, c.recordOutputs ?? !1);
    } catch (f) {
      return b5c(f, g, o);
    }
  });
}
function g9g(e, t, n, i) {
  return new Proxy(e, {
    apply(r, s, o) {
      const a = u9g(o, t),
        c = a[JJ] ?? "unknown",
        l = hvn(t),
        u = typeof o[0] == "object" ? o[0] : void 0,
        h = !!u?.stream,
        p = t === "messages.stream";
      return h || p ? m9g(e, r, n, o, a, l, t, u, i, h, p) : B5e({
        name: `${l} ${c}`,
        op: vbi(t),
        attributes: a
      }, g => (i.recordInputs && u && nes(g, u), Wfn(() => r.apply(n, o), f => {
        Jm(f, {
          mechanism: {
            handled: !1,
            type: "auto.ai.anthropic",
            data: {
              function: t
            }
          }
        });
      }, () => {}, f => p9g(g, f, i.recordOutputs))));
    }
  });
}
function y5c(e, t = "", n) {
  return new Proxy(e, {
    get(i, r) {
      const s = i[r],
        o = WBc(t, String(r));
      return typeof s == "function" && a9g(o) ? g9g(s, o, i, n) : typeof s == "function" ? s.bind(i) : s && typeof s == "object" ? y5c(s, o, n) : s;
    }
  });
}
function S5c(e, t) {
  const n = !!Gu()?.getOptions().sendDefaultPii,
    i = {
      recordInputs: n,
      recordOutputs: n,
      ...t
    };
  return y5c(e, "", i);
}
var f9g = W({
    "index.js"() {
      "use strict";

      I(), UT(), QJ(), g6(), AW(), HOt(), xfe(), pvn(), x_i(), o9g(), l9g();
    }
  }),
  k5c,
  ies,
  w5c,
  res,
  C5c,
  ses = W({
    "constants.js"() {
      "use strict";

      I(), k5c = "Google_GenAI", ies = ["models.generateContent", "models.generateContentStream", "chats.create", "sendMessage", "sendMessageStream"], w5c = "google_genai", res = "chats.create", C5c = "chat";
    }
  });
function v9g(e, t) {
  const n = e?.promptFeedback;
  if (n?.blockReason) {
    const i = n.blockReasonMessage ?? n.blockReason;
    return t.setStatus({
      code: A0,
      message: `Content blocked: ${i}`
    }), Jm(`Content blocked: ${i}`, {
      mechanism: {
        handled: !1,
        type: "auto.ai.google_genai"
      }
    }), !0;
  }
  return !1;
}
function _9g(e, t) {
  typeof e.responseId == "string" && (t.responseId = e.responseId), typeof e.modelVersion == "string" && (t.responseModel = e.modelVersion);
  const n = e.usageMetadata;
  n && (typeof n.promptTokenCount == "number" && (t.promptTokens = n.promptTokenCount), typeof n.candidatesTokenCount == "number" && (t.completionTokens = n.candidatesTokenCount), typeof n.totalTokenCount == "number" && (t.totalTokens = n.totalTokenCount));
}
function b9g(e, t, n) {
  Array.isArray(e.functionCalls) && t.toolCalls.push(...e.functionCalls);
  for (const i of e.candidates ?? []) {
    i?.finishReason && !t.finishReasons.includes(i.finishReason) && t.finishReasons.push(i.finishReason);
    for (const r of i?.content?.parts ?? []) n && r.text && t.responseTexts.push(r.text), r.functionCall && t.toolCalls.push({
      type: "function",
      id: r.functionCall.id,
      name: r.functionCall.name,
      arguments: r.functionCall.args
    });
  }
}
function y9g(e, t, n, i) {
  !e || v9g(e, i) || (_9g(e, t), b9g(e, t, n));
}
async function* S9g(e, t, n) {
  const i = {
    responseTexts: [],
    finishReasons: [],
    toolCalls: []
  };
  try {
    for await (const r of e) y9g(r, i, n, t), yield r;
  } finally {
    const r = {
      [lvn]: !0
    };
    i.responseId && (r[Nmt] = i.responseId), i.responseModel && (r[Lmt] = i.responseModel), i.promptTokens !== void 0 && (r[W5e] = i.promptTokens), i.completionTokens !== void 0 && (r[G5e] = i.completionTokens), i.totalTokens !== void 0 && (r[Omt] = i.totalTokens), i.finishReasons.length && (r[RKe] = JSON.stringify(i.finishReasons)), n && i.responseTexts.length && (r[Ife] = i.responseTexts.join("")), n && i.toolCalls.length && (r[qRe] = JSON.stringify(i.toolCalls)), t.setAttributes(r), t.end();
  }
}
var k9g = W({
  "streaming.js"() {
    "use strict";

    I(), QJ(), AW(), xfe();
  }
});
function w9g(e) {
  if (ies.includes(e)) return !0;
  const t = e.split(".").pop();
  return ies.includes(t);
}
function C9g(e) {
  return e.includes("Stream") || e.endsWith("generateContentStream") || e.endsWith("sendMessageStream");
}
var T9g = W({
  "utils.js"() {
    "use strict";

    I(), ses();
  }
});
function T5c(e, t) {
  if ("model" in e && typeof e.model == "string") return e.model;
  if (t && typeof t == "object") {
    const n = t;
    if ("model" in n && typeof n.model == "string") return n.model;
    if ("modelVersion" in n && typeof n.modelVersion == "string") return n.modelVersion;
  }
  return "unknown";
}
function E9g(e) {
  const t = {};
  return "temperature" in e && typeof e.temperature == "number" && (t[ovn] = e.temperature), "topP" in e && typeof e.topP == "number" && (t[cvn] = e.topP), "topK" in e && typeof e.topK == "number" && (t[HJr] = e.topK), "maxOutputTokens" in e && typeof e.maxOutputTokens == "number" && (t[mbi] = e.maxOutputTokens), "frequencyPenalty" in e && typeof e.frequencyPenalty == "number" && (t[avn] = e.frequencyPenalty), "presencePenalty" in e && typeof e.presencePenalty == "number" && (t[gbi] = e.presencePenalty), t;
}
function I9g(e, t, n) {
  const i = {
    [svn]: w5c,
    [Fmt]: hvn(e),
    [VC]: "auto.ai.google_genai"
  };
  if (t) {
    if (i[JJ] = T5c(t, n), "config" in t && typeof t.config == "object" && t.config) {
      const r = t.config;
      if (Object.assign(i, E9g(r)), "tools" in r && Array.isArray(r.tools)) {
        const s = r.tools.map(o => o.functionDeclarations);
        i[fbi] = JSON.stringify(s);
      }
    }
  } else i[JJ] = T5c({}, n);
  return i;
}
function E5c(e, t) {
  if ("contents" in t) {
    const n = t.contents,
      i = MKe(n);
    e.setAttributes({
      [VRe]: i
    });
  }
  if ("message" in t) {
    const n = t.message,
      i = MKe(n);
    e.setAttributes({
      [VRe]: i
    });
  }
  if ("history" in t) {
    const n = t.history,
      i = MKe(n);
    e.setAttributes({
      [VRe]: i
    });
  }
}
function x9g(e, t, n) {
  if (!(!t || typeof t != "object")) {
    if (t.usageMetadata && typeof t.usageMetadata == "object") {
      const i = t.usageMetadata;
      typeof i.promptTokenCount == "number" && e.setAttributes({
        [W5e]: i.promptTokenCount
      }), typeof i.candidatesTokenCount == "number" && e.setAttributes({
        [G5e]: i.candidatesTokenCount
      }), typeof i.totalTokenCount == "number" && e.setAttributes({
        [Omt]: i.totalTokenCount
      });
    }
    if (n && Array.isArray(t.candidates) && t.candidates.length > 0) {
      const i = t.candidates.map(r => r.content?.parts && Array.isArray(r.content.parts) ? r.content.parts.map(s => typeof s.text == "string" ? s.text : "").filter(s => s.length > 0).join("") : "").filter(r => r.length > 0);
      i.length > 0 && e.setAttributes({
        [Ife]: i.join("")
      });
    }
    if (n && t.functionCalls) {
      const i = t.functionCalls;
      Array.isArray(i) && i.length > 0 && e.setAttributes({
        [qRe]: JSON.stringify(i)
      });
    }
  }
}
function I5c(e, t, n, i) {
  const r = t === res;
  return new Proxy(e, {
    apply(s, o, a) {
      const c = a[0],
        l = I9g(t, c, n),
        u = l[JJ] ?? "unknown",
        h = hvn(t);
      return C9g(t) ? ICe({
        name: `${h} ${u} stream-response`,
        op: vbi(t),
        attributes: l
      }, async p => {
        try {
          i.recordInputs && c && E5c(p, c);
          const g = await s.apply(n, a);
          return S9g(g, p, !!i.recordOutputs);
        } catch (g) {
          throw p.setStatus({
            code: A0,
            message: "internal_error"
          }), Jm(g, {
            mechanism: {
              handled: !1,
              type: "auto.ai.google_genai",
              data: {
                function: t
              }
            }
          }), p.end(), g;
        }
      }) : B5e({
        name: r ? `${h} ${u} create` : `${h} ${u}`,
        op: vbi(t),
        attributes: l
      }, p => (i.recordInputs && c && E5c(p, c), Wfn(() => s.apply(n, a), g => {
        Jm(g, {
          mechanism: {
            handled: !1,
            type: "auto.ai.google_genai",
            data: {
              function: t
            }
          }
        });
      }, () => {}, g => {
        r || x9g(p, g, i.recordOutputs);
      })));
    }
  });
}
function oes(e, t = "", n) {
  return new Proxy(e, {
    get: (i, r, s) => {
      const o = Reflect.get(i, r, s),
        a = WBc(t, String(r));
      if (typeof o == "function" && w9g(a)) {
        if (a === res) {
          const c = I5c(o, a, i, n);
          return function (...u) {
            const h = c(...u);
            return h && typeof h == "object" ? oes(h, C5c, n) : h;
          };
        }
        return I5c(o, a, i, n);
      }
      return typeof o == "function" ? o.bind(i) : o && typeof o == "object" ? oes(o, a, n) : o;
    }
  });
}
function x5c(e, t) {
  const n = !!Gu()?.getOptions().sendDefaultPii,
    i = {
      recordInputs: n,
      recordOutputs: n,
      ...t
    };
  return oes(e, "", i);
}
var A9g = W({
    "index.js"() {
      "use strict";

      I(), UT(), QJ(), g6(), AW(), HOt(), xfe(), pvn(), x_i(), ses(), k9g(), T9g();
    }
  }),
  A5c,
  eFt,
  R5c,
  aes = W({
    "constants.js"() {
      "use strict";

      I(), A5c = "LangChain", eFt = "auto.ai.langchain", R5c = {
        human: "user",
        ai: "assistant",
        assistant: "assistant",
        system: "system",
        function: "function",
        tool: "tool"
      };
    }
  });
function Nre(e) {
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e);
  } catch {
    return String(e);
  }
}
function mvn(e) {
  const t = e.toLowerCase();
  return R5c[t] ?? t;
}
function M5c(e) {
  return e.includes("System") ? "system" : e.includes("Human") ? "user" : e.includes("AI") || e.includes("Assistant") ? "assistant" : e.includes("Function") ? "function" : e.includes("Tool") ? "tool" : "user";
}
function D5c(e) {
  if (!(!e || Array.isArray(e))) return e.invocation_params;
}
function R9g(e) {
  return e.map(t => {
    const n = t._getType;
    if (typeof n == "function") {
      const r = n.call(t);
      return {
        role: mvn(r),
        content: Nre(t.content)
      };
    }
    const i = t.constructor?.name;
    if (i) return {
      role: mvn(M5c(i)),
      content: Nre(t.content)
    };
    if (t.type) {
      const r = String(t.type).toLowerCase();
      return {
        role: mvn(r),
        content: Nre(t.content)
      };
    }
    if (t.role) return {
      role: mvn(String(t.role)),
      content: Nre(t.content)
    };
    if (t.lc === 1 && t.kwargs) {
      const r = t.id,
        s = Array.isArray(r) && r.length > 0 ? r[r.length - 1] : "",
        o = typeof s == "string" ? M5c(s) : "user";
      return {
        role: mvn(o),
        content: Nre(t.kwargs?.content)
      };
    }
    return {
      role: "user",
      content: Nre(t.content)
    };
  });
}
function M9g(e, t, n) {
  const i = {},
    r = "kwargs" in e ? e.kwargs : void 0,
    s = t?.temperature ?? n?.ls_temperature ?? r?.temperature;
  Ore(i, ovn, s);
  const o = t?.max_tokens ?? n?.ls_max_tokens ?? r?.max_tokens;
  Ore(i, mbi, o);
  const a = t?.top_p ?? r?.top_p;
  Ore(i, cvn, a);
  const c = t?.frequency_penalty;
  Ore(i, avn, c);
  const l = t?.presence_penalty;
  return Ore(i, gbi, l), t && "stream" in t && KRe(i, pbi, !!t.stream), i;
}
function P5c(e, t, n, i, r, s) {
  return {
    [svn]: Nre(e ?? "langchain"),
    [Fmt]: n,
    [JJ]: Nre(t),
    [VC]: eFt,
    ...M9g(i, r, s)
  };
}
function D9g(e, t, n, i, r) {
  const s = r?.ls_provider,
    o = i?.model ?? r?.ls_model_name ?? "unknown",
    a = P5c(s, o, "pipeline", e, i, r);
  if (n && Array.isArray(t) && t.length > 0) {
    const c = t.map(l => ({
      role: "user",
      content: l
    }));
    KRe(a, VRe, Nre(c));
  }
  return a;
}
function P9g(e, t, n, i, r) {
  const s = r?.ls_provider ?? e.id?.[2],
    o = i?.model ?? r?.ls_model_name ?? "unknown",
    a = P5c(s, o, "chat", e, i, r);
  if (n && Array.isArray(t) && t.length > 0) {
    const c = R9g(t.flat());
    KRe(a, VRe, Nre(c));
  }
  return a;
}
function L9g(e, t) {
  const n = [],
    i = e.flat();
  for (const r of i) {
    const s = r.message?.content;
    if (Array.isArray(s)) for (const o of s) {
      const a = o;
      a.type === "tool_use" && n.push(a);
    }
  }
  n.length > 0 && KRe(t, qRe, Nre(n));
}
function N9g(e, t) {
  if (!e) return;
  const n = e.tokenUsage,
    i = e.usage;
  if (n) Ore(t, W5e, n.promptTokens), Ore(t, G5e, n.completionTokens), Ore(t, Omt, n.totalTokens);else if (i) {
    Ore(t, W5e, i.input_tokens), Ore(t, G5e, i.output_tokens);
    const r = Number(i.input_tokens),
      s = Number(i.output_tokens),
      o = (Number.isNaN(r) ? 0 : r) + (Number.isNaN(s) ? 0 : s);
    o > 0 && Ore(t, Omt, o), i.cache_creation_input_tokens !== void 0 && Ore(t, LBc, i.cache_creation_input_tokens), i.cache_read_input_tokens !== void 0 && Ore(t, NBc, i.cache_read_input_tokens);
  }
}
function O9g(e, t) {
  if (!e) return;
  const n = {};
  if (Array.isArray(e.generations)) {
    const s = e.generations.flat().map(o => o.generation_info?.finish_reason).filter(o => typeof o == "string");
    if (s.length > 0 && KRe(n, RKe, Nre(s)), L9g(e.generations, n), t) {
      const o = e.generations.flat().map(a => a.text ?? a.message?.content).filter(a => typeof a == "string");
      o.length > 0 && KRe(n, Ife, Nre(o));
    }
  }
  N9g(e.llmOutput, n);
  const i = e.llmOutput,
    r = i?.model_name ?? i?.model;
  return r && KRe(n, Lmt, r), i?.id && KRe(n, Nmt, i.id), i?.stop_reason && KRe(n, PBc, Nre(i.stop_reason)), n;
}
var KRe,
  Ore,
  F9g = W({
    "utils.js"() {
      "use strict";

      I(), g6(), xfe(), aes(), KRe = (e, t, n) => {
        n != null && (e[t] = n);
      }, Ore = (e, t, n) => {
        const i = Number(n);
        Number.isNaN(i) || (e[t] = i);
      };
    }
  });
function B9g(e = {}) {
  const t = e.recordInputs ?? !1,
    n = e.recordOutputs ?? !1,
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
      handleLLMStart(o, a, c, l, u, h, p, g) {
        const f = D5c(h),
          v = D9g(o, a, t, f, p),
          b = v[JJ],
          y = v[Fmt];
        ICe({
          name: `${y} ${b}`,
          op: "gen_ai.pipeline",
          attributes: {
            ...v,
            [r1]: "gen_ai.pipeline"
          }
        }, w => (i.set(c, w), w));
      },
      handleChatModelStart(o, a, c, l, u, h, p, g) {
        const f = D5c(h),
          v = P9g(o, a, t, f, p),
          b = v[JJ],
          y = v[Fmt];
        ICe({
          name: `${y} ${b}`,
          op: "gen_ai.chat",
          attributes: {
            ...v,
            [r1]: "gen_ai.chat"
          }
        }, w => (i.set(c, w), w));
      },
      handleLLMEnd(o, a, c, l, u) {
        const h = i.get(a);
        if (h?.isRecording()) {
          const p = O9g(o, n);
          p && h.setAttributes(p), r(a);
        }
      },
      handleLLMError(o, a) {
        const c = i.get(a);
        c?.isRecording() && (c.setStatus({
          code: A0,
          message: "llm_error"
        }), r(a)), Jm(o, {
          mechanism: {
            handled: !1,
            type: `${eFt}.llm_error_handler`
          }
        });
      },
      handleChainStart(o, a, c, l) {
        const u = o.name || "unknown_chain",
          h = {
            [VC]: "auto.ai.langchain",
            "langchain.chain.name": u
          };
        t && (h["langchain.chain.inputs"] = JSON.stringify(a)), ICe({
          name: `chain ${u}`,
          op: "gen_ai.invoke_agent",
          attributes: {
            ...h,
            [r1]: "gen_ai.invoke_agent"
          }
        }, p => (i.set(c, p), p));
      },
      handleChainEnd(o, a) {
        const c = i.get(a);
        c?.isRecording() && (n && c.setAttributes({
          "langchain.chain.outputs": JSON.stringify(o)
        }), r(a));
      },
      handleChainError(o, a) {
        const c = i.get(a);
        c?.isRecording() && (c.setStatus({
          code: A0,
          message: "chain_error"
        }), r(a)), Jm(o, {
          mechanism: {
            handled: !1,
            type: `${eFt}.chain_error_handler`
          }
        });
      },
      handleToolStart(o, a, c, l) {
        const u = o.name || "unknown_tool",
          h = {
            [VC]: eFt,
            "gen_ai.tool.name": u
          };
        t && (h["gen_ai.tool.input"] = a), ICe({
          name: `execute_tool ${u}`,
          op: "gen_ai.execute_tool",
          attributes: {
            ...h,
            [r1]: "gen_ai.execute_tool"
          }
        }, p => (i.set(c, p), p));
      },
      handleToolEnd(o, a) {
        const c = i.get(a);
        c?.isRecording() && (n && c.setAttributes({
          "gen_ai.tool.output": JSON.stringify(o)
        }), r(a));
      },
      handleToolError(o, a) {
        const c = i.get(a);
        c?.isRecording() && (c.setStatus({
          code: A0,
          message: "tool_error"
        }), r(a)), Jm(o, {
          mechanism: {
            handled: !1,
            type: `${eFt}.tool_error_handler`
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
var U9g = W({
  "index.js"() {
    "use strict";

    I(), QJ(), g6(), AW(), HOt(), xfe(), aes(), F9g();
  }
});
function gvn(e) {
  if (e !== void 0) return e >= 400 && e < 500 ? "warning" : e >= 500 ? "error" : void 0;
}
var $9g = W({
    "breadcrumb-log-level.js"() {
      "use strict";

      I();
    }
  }),
  ces,
  L5c = W({
    "error.js"() {
      "use strict";

      I(), ces = class extends Error {
        constructor(e, t = "warn") {
          super(e), this.message = e, this.logLevel = t;
        }
      };
    }
  });
function H9g() {
  try {
    return new ErrorEvent(""), !0;
  } catch {
    return !1;
  }
}
function W9g() {
  try {
    return new DOMError(""), !0;
  } catch {
    return !1;
  }
}
function G9g() {
  try {
    return new DOMException(""), !0;
  } catch {
    return !1;
  }
}
function N5c() {
  return "history" in Bmt && !!Bmt.history;
}
function les() {
  if (!("fetch" in Bmt)) return !1;
  try {
    return new Headers(), new Request("http://www.example.com"), new Response(), !0;
  } catch {
    return !1;
  }
}
function kbi(e) {
  return e && /^function\s+\w+\(\)\s+\{\s+\[native code\]\s+\}$/.test(e.toString());
}
function wbi() {
  if (typeof EdgeRuntime == "string") return !0;
  if (!les()) return !1;
  if (kbi(Bmt.fetch)) return !0;
  let e = !1;
  const t = Bmt.document;
  if (t && typeof t.createElement == "function") try {
    const n = t.createElement("iframe");
    n.hidden = !0, t.head.appendChild(n), n.contentWindow?.fetch && (e = kbi(n.contentWindow.fetch)), t.head.removeChild(n);
  } catch (n) {
    np && Jr.warn("Could not create sandbox iframe for pure fetch check, bailing to window.fetch: ", n);
  }
  return e;
}
function ues() {
  return "ReportingObserver" in Bmt;
}
function j9g() {
  if (!les()) return !1;
  try {
    return new Request("_", {
      referrerPolicy: "origin"
    }), !0;
  } catch {
    return !1;
  }
}
var Bmt,
  O5c,
  F5c = W({
    "supports.js"() {
      "use strict";

      I(), EE(), tw(), M3(), Bmt = Og, O5c = les;
    }
  });
function Umt(e, t) {
  const n = "fetch";
  N5e(n, e), O5e(n, () => B5c(void 0, t));
}
function des(e) {
  const t = "fetch-body-resolved";
  N5e(t, e), O5e(t, () => B5c(q9g));
}
function B5c(e, t = !1) {
  t && !wbi() || dA(Og, "fetch", function (n) {
    return function (...i) {
      const r = new Error(),
        {
          method: s,
          url: o
        } = z9g(i),
        a = {
          args: i,
          fetchData: {
            method: s,
            url: o
          },
          startTimestamp: rR() * 1e3,
          virtualError: r,
          headers: K9g(i)
        };
      return e || Wle("fetch", {
        ...a
      }), n.apply(Og, i).then(async c => (e ? e(c) : Wle("fetch", {
        ...a,
        endTimestamp: rR() * 1e3,
        response: c
      }), c), c => {
        if (Wle("fetch", {
          ...a,
          endTimestamp: rR() * 1e3,
          error: c
        }), CCe(c) && c.stack === void 0 && (c.stack = r.stack, EW(c, "framesToPop", 1)), c instanceof TypeError && (c.message === "Failed to fetch" || c.message === "Load failed" || c.message === "NetworkError when attempting to fetch resource.")) try {
          const l = new URL(a.fetchData.url);
          c.message = `${c.message} (${l.host})`;
        } catch {}
        throw c;
      });
    };
  });
}