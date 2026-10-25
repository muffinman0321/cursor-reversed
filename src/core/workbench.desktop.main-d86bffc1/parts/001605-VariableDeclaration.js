var $ah,
  Hah,
  ibo = W({
    "prompt-blocks.ts"() {
      "use strict";

      I(), wXi(), $ah = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"], Hah = /^-\s+([^:]+?)(?:\s*:.*)?$/;
    }
  });
function Wah(e) {
  return e.role === "user" && e.providerOptions?.cursor?.isSummary === !0;
}
function Xn_(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  try {
    return JSON.stringify(e) ?? "";
  } catch {
    return "";
  }
}
function rbo(e, t) {
  if (!(typeof e != "object" || e === null || !(t in e))) return e[t];
}
function Zn_(e) {
  if (typeof e != "object" || e === null) return;
  const t = rbo(e, "role");
  if (typeof t != "string") return;
  const n = rbo(e, "providerOptions");
  return {
    role: t,
    content: rbo(e, "content"),
    ...(typeof n == "object" && n !== null ? {
      providerOptions: n
    } : {})
  };
}
var Gah = W({
  "prompt-context-message.ts"() {
    "use strict";

    I();
  }
});
function Qn_(e, t, n, i) {
  const r = {
      messageIndex: t,
      role: e.role,
      isInitialUserPrompt: n,
      isSummaryCarrier: Wah(e),
      visit: i
    },
    {
      content: s
    } = e;
  if (typeof s == "string") abo(r, {
    contentPath: "content",
    text: s,
    valueKind: "prompt_text",
    toolName: void 0
  });else if (Array.isArray(s)) for (let o = 0; o < s.length; o++) Jn_(r, s[o], o);
}
function sbo(e) {
  for (let t = 0; t < e.length; t++) {
    const n = e[t];
    if (obo(n)) return n === void 0 ? void 0 : t;
  }
}
function obo(e) {
  return e === void 0 || e.role === "user" && !Wah(e);
}
function jah(e, t) {
  const n = e < zah ? qah[e] ??= new Map() : void 0;
  let i = n?.get(t);
  return i === void 0 && (i = t === void 0 ? `content[${e}]` : `content[${e}].${t}`, n?.set(t, i)), i;
}
function Jn_(e, t, n) {
  if (typeof t == "string") {
    abo(e, {
      contentPath: jah(n),
      text: t,
      valueKind: "prompt_text",
      toolName: void 0
    });
    return;
  }
  if (typeof t != "object" || t === null) return;
  const i = t,
    r = typeof i.toolName == "string" ? i.toolName : void 0;
  if ("text" in i) {
    const o = !("type" in i) || i.type === "text" ? typeof i.text == "string" ? "prompt_text" : "message_text" : "reasoning";
    bnt(e, n, "text", i.text, o, r);
  }
  "reasoning" in i && bnt(e, n, "reasoning", i.reasoning, "reasoning", r), "thinking" in i && bnt(e, n, "thinking", i.thinking, "reasoning", r), r !== void 0 && bnt(e, n, "toolName", r, "tool_name", r), "args" in i && bnt(e, n, "args", i.args, "tool_call", r), "input" in i && bnt(e, n, "input", i.input, "tool_call", r), "result" in i ? bnt(e, n, "result", i.result, "tool_result", r) : "content" in i && bnt(e, n, "content", i.content, "tool_result", r);
}
function bnt(e, t, n, i, r, s) {
  abo(e, {
    contentPath: jah(t, n),
    text: Xn_(i),
    valueKind: r,
    toolName: s
  });
}
function abo(e, t) {
  const {
    text: n
  } = t;
  if (e.isSummaryCarrier) {
    R3n(e, t, "summarized_conversation", Vah(n), void 0);
    return;
  }
  const i = e.role === "system" ? "system_prompt" : "conversation";
  if (t.valueKind !== "prompt_text" || e.role === "tool") {
    R3n(e, t, i, Vah(n), void 0);
    return;
  }
  if (e.isInitialUserPrompt) for (const r of ei_(n)) R3n(e, t, r.categoryId, r.ranges, r.tagName);
  for (const r of Uah(A3n(n, nbo))) R3n(e, t, "mcp", [{
    start: r.start,
    end: r.end
  }], r.tagName);
  R3n(e, t, i, Yn_(n, e.isInitialUserPrompt ? zn_ : nbo), void 0);
}
function Vah(e) {
  return e.length > 0 ? [{
    start: 0,
    end: e.length
  }] : [];
}
function R3n(e, t, n, i, r) {
  i.length !== 0 && e.visit({
    categoryId: n,
    messageIndex: e.messageIndex,
    role: e.role,
    contentPath: t.contentPath,
    text: t.text,
    valueKind: t.valueKind,
    toolName: t.toolName,
    tagName: r,
    ranges: i
  });
}
function ei_(e) {
  const t = tbo(e, "user_info").length > 0;
  return Kah.flatMap(n => n.rendersInUserInfo && !t ? [] : tbo(e, n.tagName).map(i => ({
    categoryId: n.categoryId,
    ranges: [{
      start: i.start,
      end: i.end
    }],
    tagName: n.tagName
  })));
}
var qah,
  zah,
  Kah,
  Yah = W({
    "prompt-context-parts.ts"() {
      "use strict";

      I(), ibo(), Gah(), wXi(), qah = [], zah = 256, Kah = [{
        tagName: "rules",
        categoryId: "rules",
        rendersInUserInfo: !1
      }, {
        tagName: "agent_skills",
        categoryId: "skills",
        rendersInUserInfo: !0
      }, {
        tagName: "available_subagent_models",
        categoryId: "subagents",
        rendersInUserInfo: !0
      }, {
        tagName: "available_subagent_types",
        categoryId: "subagents",
        rendersInUserInfo: !0
      }];
    }
  });
function Xah(e) {
  return Math.round(e.length / 4);
}
var Zah = W({
  "token-estimate.ts"() {
    "use strict";

    I();
  }
});
function ti_(e) {
  return new HGi({
    schemaVersion: $_o,
    nodes: e
  });
}
function ynt(e, t) {
  if (t.text.length === 0 || e.length >= M3n) return;
  const {
    carrier: n
  } = t;
  e.push(new $Gi({
    id: t.id,
    parentId: t.parentId,
    kind: t.kind,
    label: t.label,
    categoryId: t.categoryId,
    estimatedTokens: Xah(t.text),
    characterCount: t.text.length,
    contentAvailable: n.kind !== "metadata",
    inlineContent: ni_(n, t.text),
    source: n.kind === "blob" ? n.source : void 0
  }));
}
function ni_(e, t) {
  switch (e.kind) {
    case "blob":
      return e.inlineText ? t : void 0;
    case "inline":
      return t.slice(0, Qah);
    case "metadata":
      return;
  }
}
function ii_(e, t, n) {
  const i = t.filter(a => a.text.length > 0),
    r = Math.max(M3n - e.length, 0);
  if (i.length <= r && !n.foldsUnlisted) {
    for (const a of i) ynt(e, a);
    return;
  }
  const s = Math.max(i.length - Math.max(r - 1, 0), 0),
    o = i.slice(0, s);
  e.push(new $Gi({
    ...n.folded(o),
    estimatedTokens: o.reduce((a, c) => a + Xah(c.text), 0),
    characterCount: o.reduce((a, c) => a + c.text.length, 0),
    contentAvailable: !1
  }));
  for (const a of i.slice(s)) ynt(e, a);
}
var Qah,
  M3n,
  Jah = W({
    "prompt-context-usage-nodes.ts"() {
      "use strict";

      I(), Md(), Zah(), x3n(), Qah = 4e4, M3n = 4e3;
    }
  });
function ri_(e, t = {}) {
  const n = sbo(e);
  return ech(e.map((i, r) => i === void 0 ? void 0 : D3n(i, r, r === n, t)), t, 0);
}
async function si_(e, t, n) {
  const i = new Array(e).fill(void 0),
    r = async y => {
      const w = await t(y);
      return i[y] = w, w;
    };
  if (n.includeConversationNodes !== !0) {
    let y = 0;
    return await cbo(() => y < e ? y++ : void 0, n.concurrency, r), {
      tree: ri_(i, n),
      unreadMessageCount: 0
    };
  }
  const s = new Array(e).fill(void 0);
  let o = 0,
    a = !1,
    c = 0,
    l = e,
    u = 0,
    h = 0;
  const p = () => u + h >= M3n - 1,
    g = () => {
      const y = i.slice(0, o),
        w = sbo(y);
      y.forEach((E, x) => {
        if (E !== void 0) {
          const M = D3n(E, x, x === w, n);
          s[x] = M, u += M.nodes.length;
        }
      });
    };
  await cbo(() => !a && o < e ? (c++, o++) : a && !p() && l > o ? --l : void 0, n.concurrency, async y => {
    const w = await r(y);
    if (y < o) c--, w !== void 0 && w.role !== "system" && w.role !== "user" && (a = !0), (a || o >= e) && c === 0 && g();else if (w !== void 0) {
      const E = D3n(w, y, !1, n);
      s[y] = E, u += E.nodes.length, h += E.conversationLeaves.length;
    }
  });
  let f = i.slice(0, o).some(obo);
  await cbo(() => f || o >= l ? void 0 : o++, n.concurrency, async y => {
    const w = await r(y);
    obo(w) && (f = !0), w !== void 0 && (s[y] = D3n(w, y, !1, n));
  });
  const v = sbo(i),
    b = l - o;
  return {
    tree: ech(i.map((y, w) => {
      const E = s[w];
      if (y === void 0 || E === void 0) return;
      const x = w === v;
      return E.isInitialUserPrompt === x ? E : D3n(y, w, x, n);
    }), n, b),
    unreadMessageCount: b
  };
}
async function cbo(e, t, n) {
  const i = async () => {
    for (let r = e(); r !== void 0; r = e()) await n(r);
  };
  await Promise.all(Array.from({
    length: Math.max(t, 1)
  }, i));
}
function D3n(e, t, n, i) {
  const r = [],
    s = [],
    o = i.inlineText !== void 0;
  return Qn_(e, t, n, a => {
    switch (a.categoryId) {
      case "rules":
      case "skills":
        li_(r, a, o);
        return;
      case "mcp":
        di_(r, a, o);
        return;
      case "subagents":
        hi_(r, a, o);
        return;
      case "summarized_conversation":
        pi_(r, a, o);
        return;
      case "conversation":
        i.includeConversationNodes === !0 && s.push(...gi_(a, o));
        return;
      case "system_prompt":
      case "tools":
        return;
    }
  }), {
    isInitialUserPrompt: n,
    nodes: r,
    conversationLeaves: s
  };
}
function ech(e, t, n) {
  const i = [],
    r = [];
  for (const s of e) {
    for (const o of s?.nodes ?? []) i.length < M3n && i.push(o);
    for (const o of s?.conversationLeaves ?? []) r.push(o);
  }
  return t.includeConversationNodes === !0 && ii_(i, r, {
    foldsUnlisted: n > 0,
    folded: s => ({
      id: "conversation:earlier",
      parentId: f7e("conversation"),
      kind: _Xi,
      label: ai_(oi_(s) + n),
      categoryId: "conversation"
    })
  }), t.inlineText?.kind === "previews" && ci_(i, t.inlineText.budgetChars), ti_(i);
}
function oi_(e) {
  const t = new Set();
  for (const {
    carrier: n
  } of e) n.kind === "blob" && t.add(n.source.messageIndex);
  return t.size;
}
function ai_(e) {
  return `Earlier Conversation (${e} ${e === 1 ? "message" : "messages"})`;
}
function ci_(e, t) {
  const n = vn_(e.map(i => i.inlineContent?.length ?? 0), t);
  for (const i of e) i.inlineContent !== void 0 && (i.inlineContent = i.inlineContent.slice(0, n));
}
function m0t(e, t, n) {
  return {
    kind: "blob",
    source: new xeo({
      sourceType: "root_prompt_message",
      messageIndex: e.messageIndex,
      contentPath: e.contentPath,
      startOffset: t.start,
      endOffset: t.end
    }),
    inlineText: n
  };
}
function li_(e, t, n) {
  const i = t.tagName === void 0 ? void 0 : rch.get(t.tagName),
    [r] = t.ranges;
  if (i === void 0 || r === void 0) return;
  const s = `message:${t.messageIndex}:${t.contentPath}:${t.tagName}:${r.start}`,
    o = t.text.slice(r.start, r.end);
  A3n(o, i.matcher).forEach((a, c) => {
    const l = {
        start: r.start + a.start,
        end: r.start + a.end
      },
      u = t.text.slice(l.start, l.end);
    ynt(e, {
      id: `${s}:${i.kind}:${l.start}`,
      parentId: f7e(t.categoryId),
      kind: i.kind,
      label: tch(u, `${i.labelPrefix} ${c + 1}`),
      categoryId: t.categoryId,
      text: u,
      carrier: m0t(t, l, n)
    });
  });
}
function tch(e, t) {
  const n = e.indexOf(">");
  if (n === -1) return t;
  const i = ui_(e.slice(0, n + 1));
  return sch.exec(i)?.[1] ?? t;
}
function ui_(e) {
  return e.replaceAll("&quot;", '"').replaceAll("&amp;", "&");
}
function di_(e, t, n) {
  const [i] = t.ranges;
  if (i === void 0 || t.tagName === void 0) return;
  const r = t.text.slice(i.start, i.end);
  for (const s of jn_(r)) {
    const o = {
        start: i.start + s.start,
        end: i.start + s.end
      },
      a = t.text.slice(o.start, o.end);
    ynt(e, {
      id: `message:${t.messageIndex}:${t.contentPath}:mcp_server:${o.start}`,
      parentId: f7e("mcp"),
      kind: s.tagName,
      label: tch(a, `<${s.tagName}>`),
      categoryId: "mcp",
      text: a,
      carrier: m0t(t, o, n)
    });
  }
  och.has(t.tagName) || ynt(e, {
    id: `message:${t.messageIndex}:${t.contentPath}:mcp:${i.start}`,
    parentId: f7e("mcp"),
    kind: "mcp_block",
    label: `<${t.tagName}>`,
    categoryId: "mcp",
    text: r,
    carrier: m0t(t, i, n)
  });
}
function hi_(e, t, n) {
  const [i] = t.ranges;
  if (i === void 0 || t.tagName === void 0) return;
  const r = `message:${t.messageIndex}:${t.contentPath}:${t.tagName}:${i.start}`,
    s = t.tagName === "available_subagent_types" ? Kn_(t.text.slice(i.start, i.end)) : [];
  for (const o of s) {
    const a = {
      start: i.start + o.start,
      end: i.start + o.end
    };
    ynt(e, {
      id: `${r}:subagent_type:${a.start}`,
      parentId: f7e("subagents"),
      kind: "subagent_type",
      label: o.name,
      categoryId: "subagents",
      text: t.text.slice(a.start, a.end),
      carrier: m0t(t, a, n)
    });
  }
  s.length > 0 || ynt(e, {
    id: r,
    parentId: f7e("subagents"),
    kind: "subagent_catalog",
    label: ach.get(t.tagName) ?? `<${t.tagName}>`,
    categoryId: "subagents",
    text: t.text.slice(i.start, i.end),
    carrier: m0t(t, i, n)
  });
}
function pi_(e, t, n) {
  const [i] = t.ranges;
  i !== void 0 && ynt(e, {
    id: `message:${t.messageIndex}:${t.contentPath}`,
    parentId: f7e("summarized_conversation"),
    kind: "summary_message",
    label: "User Message",
    categoryId: "summarized_conversation",
    text: t.text.slice(i.start, i.end),
    carrier: m0t(t, i, n)
  });
}
function nch(e) {
  return e === "user" ? {
    kind: "user_context",
    label: "Context Message"
  } : e === "assistant" ? {
    kind: "assistant_message",
    label: "Agent Message"
  } : {
    kind: "tool_message",
    label: "Tool Message"
  };
}
function ich(e, t) {
  return e === "call" ? {
    kind: "tool_call",
    label: t === void 0 ? "Tool Call" : `Tool: ${t}`
  } : {
    kind: "tool_result",
    label: t === void 0 ? "Tool Result" : `Tool Result: ${t}`
  };
}
function mi_(e, t, n) {
  switch (e) {
    case "message_text":
      return nch(t);
    case "reasoning":
      return lch;
    case "tool_call":
      return ich("call", n);
    case "tool_result":
      return ich("result", n);
  }
}
function gi_(e, t) {
  if (e.valueKind === "tool_name") return [];
  const n = `message:${e.messageIndex}:${e.contentPath}`,
    i = [],
    r = (a, c) => {
      const l = vi_(e.text, c);
      l !== void 0 && i.push({
        id: e.valueKind === "prompt_text" ? `${n}:${l.start}` : n,
        parentId: f7e("conversation"),
        ...a,
        categoryId: "conversation",
        text: e.text.slice(l.start, l.end),
        carrier: m0t(e, l, t)
      });
    };
  if (e.valueKind !== "prompt_text") {
    const a = mi_(e.valueKind, e.role, e.toolName);
    for (const c of e.ranges) r(a, c);
    return i;
  }
  const s = nch(e.role),
    o = e.role === "user" ? fi_(e.text) : [];
  for (const a of e.ranges) {
    let c = a.start;
    for (const l of o) l.end <= a.start || l.start >= a.end || (r(s, {
      start: c,
      end: l.start
    }), r(cch, {
      start: Math.max(l.inner.start, a.start),
      end: Math.min(l.inner.end, a.end)
    }), c = Math.min(l.end, a.end));
    r(s, {
      start: c,
      end: a.end
    });
  }
  return i;
}
function fi_(e) {
  const t = "</user_query>";
  return tbo(e, "user_query").map(n => ({
    start: n.start,
    end: n.end,
    inner: {
      start: e.indexOf(">", n.start) + 1,
      end: n.end - t.length
    }
  }));
}
function vi_(e, t) {
  let n = t.end;
  for (; n > t.start && /\s/.test(e.charAt(n - 1));) n--;
  let i = t.start;
  for (let r = t.start; r < n && /\s/.test(e.charAt(r)); r++) e.charAt(r) === `
` && (i = r + 1);
  return n > i ? {
    start: i,
    end: n
  } : void 0;
}
var rch,
  sch,
  och,
  ach,
  cch,
  lch,
  _i_ = W({
    "prompt-context-message-tree.ts"() {
      "use strict";

      I(), Md(), ibo(), Yah(), x3n(), Jah(), wXi(), rch = new Map([["rules", {
        matcher: e => e.endsWith("_rule"),
        kind: "rule",
        labelPrefix: "Rule"
      }], ["agent_skills", {
        matcher: e => e === "agent_skill",
        kind: "skill",
        labelPrefix: "Skill"
      }]]), sch = /\b(?:name|fullPath|title)="([^"]*)"/, och = new Set(["mcp_file_system", "mcp_file_system_servers", "mcp_meta_tool_servers", "mcp_server_catalog", "mcp_file_system_server", "mcp_meta_tool_server", "dynamic_tools", "dynamic_tool_namespaces", "dynamic_tool_catalog", "dynamic_tool_namespace"]), ach = new Map([["available_subagent_types", "Subagent Types"], ["available_subagent_models", "Subagent Models"]]), cch = {
        kind: "user_message",
        label: yXi
      }, lch = {
        kind: "assistant_reasoning",
        label: "Thinking"
      };
    }
  }),
  YD = W({
    "index.ts"() {
      I(), Ot_(), Ft_(), $t_(), Gt_(), Vt_(), Zt_(), on_(), an_(), un_(), xah(), pn_(), mn_(), gn_(), fn_(), Mn_(), Wn_(), ibo(), Gah(), _i_(), Yah(), x3n(), Jah(), wXi(), Zah();
    }
  });
function bi_(e) {
  return `Too many local subagents are already running (limit: ${e.maxRunning}). Wait for running subagents to finish (or collect background subagent results) before starting another one.`;
}
function yi_(e) {
  if (e instanceof lbo && e.agentId) return e.agentId;
  if (!e || typeof e != "object") return;
  const t = e;
  if (typeof t.agentId == "string") return t.agentId;
}
function Si_(e) {
  if (!(!e.toolCallId || !e.parentConversationId)) return [e.parentConversationId, e.toolCallId, e.resumeAgentId ?? "", e.forkAgentId ?? ""].join("\0");
}
function uch(e) {
  const t = new Map(),
    n = new Map();
  async function i(r, s, o) {
    let a;
    try {
      a = await e.createOrResumeSession(r, s);
      const c = await e.runSession(r, a, s, {
        execId: o?.execId
      });
      return c.status === "error" ? new btt({
        result: {
          case: "error",
          value: new XGt({
            agentId: a,
            error: c.error
          })
        }
      }) : c.status === "aborted" ? new btt({
        result: {
          case: "error",
          value: new XGt({
            agentId: a,
            error: c.error ?? "Subagent was aborted by the user"
          })
        }
      }) : c.status === "background" ? new btt({
        result: {
          case: "success",
          value: new bji({
            agentId: a,
            finalMessage: c.finalMessage,
            toolCallCount: c.toolCallCount ?? 0,
            backgroundReason: c.backgroundReason,
            transcriptPath: c.transcriptPath
          })
        }
      }) : new btt({
        result: {
          case: "success",
          value: new bji({
            agentId: a,
            finalMessage: c.finalMessage,
            toolCallCount: c.toolCallCount ?? 0
          })
        }
      });
    } catch (c) {
      if (a && e.releaseSession && e.releaseSession(a), c instanceof Iah) throw c;
      const l = c instanceof Error ? c.message : String(c),
        u = a ?? yi_(c) ?? s.resumeAgentId;
      return new btt({
        result: {
          case: "error",
          value: new XGt({
            ...(u ? {
              agentId: u
            } : {}),
            error: l
          })
        }
      });
    }
  }
  return {
    execute(r, s, o) {
      const a = Si_(s);
      if (a === void 0) return i(r, s, o);
      const c = n.get(a);
      if (c !== void 0) return Promise.resolve(c);
      const l = t.get(a);
      if (l !== void 0) return l;
      const u = i(r, s, o).then(h => (h.result.case === "success" && (n.set(a, h), n.size > hch && n.delete(n.keys().next().value)), h)).finally(() => {
        t.delete(a);
      });
      return t.set(a, u), u;
    }
  };
}
var P3n,
  ki_,
  dch,
  lbo,
  hch,
  pch,
  wi_ = W({
    "subagent.ts"() {
      "use strict";

      I(), YD(), Np(), Stt(), uT(), dT(), x1(), U0(), hT(), Stt(), Eq(), P3n = "Sub-agent is currently running. You may send the follow-up message when it has completed.", ki_ = b8(Symbol("pendingSubagentReplay"), void 0), dch = "If you intended to interrupt this agent, you may retry with `interrupt` set to true", lbo = class extends Error {
        constructor(e, t) {
          super(e), this.name = "SubagentHostError", this.agentId = t?.agentId, this.cause = t?.cause;
        }
      }, hch = 1e3, pch = qw(ww.subagentExecutor, e => new xC(e, AC("subagentArgs"), RC("subagentResult")), (e, t) => {
        t.register(new IC(e, DC("subagentArgs"), MC("subagentResult")));
      });
    }
  }),
  mch,
  Ci_ = W({
    "subagent-await.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), mch = qw(ww.subagentAwaitExecutor, e => new xC(e, AC("subagentAwaitArgs"), RC("subagentAwaitResult")), (e, t) => {
        t.register(new IC(e, DC("subagentAwaitArgs"), MC("subagentAwaitResult")));
      });
    }
  }),
  ubo,
  Ti_ = W({
    "subagent-control.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), ubo = qw(ww.forceBackgroundSubagentExecutor, e => new xC(e, AC("forceBackgroundSubagentArgs"), RC("forceBackgroundSubagentResult")), (e, t) => {
        t.register(new IC(e, DC("forceBackgroundSubagentArgs"), MC("forceBackgroundSubagentResult")));
      });
    }
  }),
  Ei_ = W({
    "subagent-final-message.ts"() {
      "use strict";

      I();
    }
  });
function gch() {
  return {
    status: "idle"
  };
}
function Ii_(e) {
  return e.status !== "idle";
}
function xi_(e, t) {
  switch (e.status) {
    case "idle":
      return Ai_(e, t);
    case "running":
      return Ri_(e, t);
    case "runningWithQueuedResume":
      return Mi_(e, t);
    default:
      return {
        nextState: e,
        effects: []
      };
  }
}
function Ai_(e, t) {
  switch (t.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: t.runId,
          abort: t.abort
        },
        effects: []
      };
    case "queueResume":
      return t.targetRunId === void 0 ? {
        nextState: e,
        effects: []
      } : {
        nextState: {
          status: "runningWithQueuedResume",
          runId: t.targetRunId,
          queuedResume: t.queuedResume
        },
        effects: []
      };
    case "runFinished":
    case "clearQueuedResume":
    case "abort":
    case "release":
      return {
        nextState: e,
        effects: []
      };
    default:
      {
        const n = t;
        throw new Error(`Unhandled idle-state event: ${String(n)}`);
      }
  }
}
function Ri_(e, t) {
  switch (t.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: t.runId,
          abort: t.abort
        },
        effects: [{
          type: "abortActiveRun",
          abort: e.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: e.runId,
          abort: e.abort,
          queuedResume: t.queuedResume
        },
        effects: []
      };
    case "runFinished":
      return t.runId !== e.runId ? {
        nextState: e,
        effects: []
      } : {
        nextState: {
          status: "idle"
        },
        effects: []
      };
    case "clearQueuedResume":
      return {
        nextState: e,
        effects: []
      };
    case "abort":
      return {
        nextState: {
          status: "idle"
        },
        effects: [{
          type: "abortActiveRun",
          abort: e.abort
        }]
      };
    case "release":
      return {
        nextState: e,
        effects: []
      };
    default:
      {
        const n = t;
        throw new Error(`Unhandled running-state event: ${String(n)}`);
      }
  }
}
function Mi_(e, t) {
  switch (t.type) {
    case "startRun":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: t.runId,
          abort: t.abort,
          queuedResume: e.queuedResume
        },
        effects: [{
          type: "abortActiveRun",
          abort: e.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          ...e,
          queuedResume: t.mergeQueuedResume(e.queuedResume, t.queuedResume)
        },
        effects: []
      };
    case "runFinished":
      return t.runId !== e.runId ? {
        nextState: e,
        effects: []
      } : {
        nextState: {
          status: "running",
          runId: e.runId,
          abort: e.abort
        },
        effects: [{
          type: "startQueuedRun",
          sourceRunId: e.runId,
          queuedResume: e.queuedResume
        }]
      };
    case "clearQueuedResume":
      return {
        nextState: {
          status: "running",
          runId: e.runId,
          abort: e.abort
        },
        effects: []
      };
    case "abort":
      return {
        nextState: {
          status: "idle"
        },
        effects: [{
          type: "abortActiveRun",
          abort: e.abort
        }]
      };
    case "release":
      return {
        nextState: e,
        effects: []
      };
    default:
      {
        const n = t;
        throw new Error(`Unhandled runningWithQueuedResume-state event: ${String(n)}`);
      }
  }
}
var fch = W({
    "subagent-lifecycle-state-machine.ts"() {
      "use strict";

      I();
    }
  }),
  vch,
  Di_ = W({
    "subagent-lifecycle-store.ts"() {
      "use strict";

      I(), fch(), vch = class {
        constructor(e = {}) {
          this.options = e, this.states = new Map(), this.runCounterBySession = new Map(), this.dispatchQueueBySession = new Map(), this.dispatchInProgress = new Set(), this.releaseRequestedBySession = new Set();
        }
        getState(e) {
          return this.states.get(e) ?? gch();
        }
        isBusy(e) {
          return Ii_(this.getState(e));
        }
        startRun(e, t) {
          const n = this.nextRunId(e);
          return this.enqueueEvent(e, {
            type: "startRun",
            runId: n,
            abort: t?.abort
          }), n;
        }
        queueResume(e, t) {
          this.enqueueEvent(e, {
            type: "queueResume",
            queuedResume: t.queuedResume,
            targetRunId: t.targetRunId,
            mergeQueuedResume: t.mergeQueuedResume
          });
        }
        finishRun(e, t) {
          this.enqueueEvent(e, {
            type: "runFinished",
            runId: t
          });
        }
        clearQueuedResume(e) {
          this.enqueueEvent(e, {
            type: "clearQueuedResume"
          });
        }
        abort(e) {
          this.enqueueEvent(e, {
            type: "abort"
          });
        }
        release(e) {
          this.enqueueEvent(e, {
            type: "release"
          });
        }
        nextRunId(e) {
          const n = (this.runCounterBySession.get(e) ?? 0) + 1;
          return this.runCounterBySession.set(e, n), n;
        }
        enqueueEvent(e, t) {
          const n = this.dispatchQueueBySession.get(e) ?? [];
          n.push(t), this.dispatchQueueBySession.set(e, n), this.drainEventQueue(e);
        }
        drainEventQueue(e) {
          if (this.dispatchInProgress.has(e)) return;
          this.dispatchInProgress.add(e);
          let t;
          try {
            const n = this.dispatchQueueBySession.get(e);
            if (!n) return;
            for (; n.length > 0;) {
              const i = n.shift();
              if (i) try {
                this.processEvent(e, i);
              } catch (r) {
                t ??= r;
              }
            }
          } finally {
            this.dispatchQueueBySession.delete(e), this.dispatchInProgress.delete(e);
          }
          if (t) throw t;
        }
        processEvent(e, t) {
          const n = this.getState(e),
            {
              nextState: i,
              effects: r
            } = xi_(n, t);
          this.states.set(e, i), this.options.onStateChange?.({
            sessionId: e,
            previousState: n,
            nextState: i
          });
          for (const o of r) switch (o.type) {
            case "abortActiveRun":
              {
                o.abort?.();
                break;
              }
            case "startQueuedRun":
              {
                this.options.onQueuedRunReady?.({
                  sessionId: e,
                  sourceRunId: o.sourceRunId,
                  queuedResume: o.queuedResume
                });
                break;
              }
            default:
              {
                const a = o;
                throw new Error(`Unhandled lifecycle manager effect: ${String(a)}`);
              }
          }
          const s = this.getState(e);
          t.type === "release" && s.status !== "idle" && this.releaseRequestedBySession.add(e), s.status === "idle" && (t.type === "release" || this.releaseRequestedBySession.has(e)) && (this.states.delete(e), this.runCounterBySession.delete(e), this.releaseRequestedBySession.delete(e));
        }
      };
    }
  });
function Pi_(e) {
  const {
    existingPrompt: t,
    newPrompt: n
  } = e;
  return t.trim().length === 0 ? n : n.trim().length === 0 ? t : `${t}${_ch}${n}`;
}
var _ch,
  Li_ = W({
    "subagent-queue.ts"() {
      "use strict";

      I(), _ch = `

---

`;
    }
  }),
  Ni_ = W({
    "subagent-required-global-commands.ts"() {
      "use strict";

      I();
    }
  }),
  bch,
  Oi_ = W({
    "web-fetch-allowlist-precheck.ts"() {
      "use strict";

      I(), uT(), dT(), x1(), U0(), hT(), Vqu(), bch = qw(ww.webFetchAllowlistPrecheckExecutor, e => new xC(e, AC("webFetchAllowlistPrecheckArgs"), RC("webFetchAllowlistPrecheckResult")), (e, t) => {
        t.register(new IC(e, DC("webFetchAllowlistPrecheckArgs"), MC("webFetchAllowlistPrecheckResult")));
      });
    }
  }),
  _Z = W({
    "index.ts"() {
      I(), Ush(), gJv(), fJv(), IJv(), AJv(), MJv(), DJv(), soh(), LJv(), OJv(), FJv(), BJv(), $Jv(), uT(), HJv(), hoh(), WJv(), jsh(), qJv(), zJv(), YJv(), XJv(), ZJv(), qe_(), Ze_(), Qe_(), aah(), Je_(), et_(), ct_(), ut_(), ht_(), mt_(), ft_(), _t_(), yt_(), kt_(), Ct_(), lah(), Tt_(), It_(), dT(), xt_(), Rt_(), U0(), x1(), hT(), uah(), Mt_(), Dt_(), Pt_(), dah(), Nt_(), wi_(), Ci_(), Ti_(), Ei_(), fch(), Di_(), Li_(), Ni_(), aoh(), Oi_(), hah();
    }
  });
function Fi_(e) {
  return {
    ...(e.parentRequestId !== void 0 ? {
      "x-parent-request-id": CXi(e.parentRequestId)
    } : {}),
    ...(e.rootParentRequestId !== void 0 ? {
      "x-root-parent-request-id": CXi(e.rootParentRequestId)
    } : {}),
    ...(e.parentAgentToolCallId !== void 0 ? {
      "x-parent-agent-tool-call-id": CXi(e.parentAgentToolCallId)
    } : {}),
    ...(e.directMetaParentChildSubagent === !0 ? {
      "x-direct-meta-parent-child-subagent": "true"
    } : {})
  };
}
function Bi_() {
  const t = globalThis.process?.env?.INFERENCE_PROXY_JWT?.trim();
  return t === void 0 || t === "" || t.startsWith("$") ? {} : {
    [ych]: t
  };
}
function Ui_(e, t) {
  return e.includes(t);
}