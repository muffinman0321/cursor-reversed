var Uef,
  jef,
  Bel = L({
    "prompt-blocks.ts"() {
      "use strict";

      E(), Mis(), Uef = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"], jef = /^-\s+([^:]+?)(?:\s*:.*)?$/;
    }
  });
function $ef(t) {
  return t.role === "user" && t.providerOptions?.cursor?.isSummary === !0;
}
function BPk(t) {
  if (t == null) return "";
  if (typeof t == "string") return t;
  try {
    return JSON.stringify(t) ?? "";
  } catch {
    return "";
  }
}
function Uel(t, e) {
  if (!(typeof t != "object" || t === null || !(e in t))) return t[e];
}
function UPk(t) {
  if (typeof t != "object" || t === null) return;
  const e = Uel(t, "role");
  if (typeof e != "string") return;
  const n = Uel(t, "providerOptions");
  return {
    role: e,
    content: Uel(t, "content"),
    ...(typeof n == "object" && n !== null ? {
      providerOptions: n
    } : {})
  };
}
var Hef = L({
  "prompt-context-message.ts"() {
    "use strict";

    E();
  }
});
function jPk(t, e, n, i) {
  const r = {
      messageIndex: e,
      role: t.role,
      isInitialUserPrompt: n,
      isSummaryCarrier: $ef(t),
      visit: i
    },
    {
      content: s
    } = t;
  if (typeof s == "string") Hel(r, {
    contentPath: "content",
    text: s,
    valueKind: "prompt_text",
    toolName: void 0
  });else if (Array.isArray(s)) for (let o = 0; o < s.length; o++) $Pk(r, s[o], o);
}
function jel(t) {
  for (let e = 0; e < t.length; e++) {
    const n = t[e];
    if ($el(n)) return n === void 0 ? void 0 : e;
  }
}
function $el(t) {
  return t === void 0 || t.role === "user" && !$ef(t);
}
function Wef(t, e) {
  const n = t < zef ? qef[t] ??= new Map() : void 0;
  let i = n?.get(e);
  return i === void 0 && (i = e === void 0 ? `content[${t}]` : `content[${t}].${e}`, n?.set(e, i)), i;
}
function $Pk(t, e, n) {
  if (typeof e == "string") {
    Hel(t, {
      contentPath: Wef(n),
      text: e,
      valueKind: "prompt_text",
      toolName: void 0
    });
    return;
  }
  if (typeof e != "object" || e === null) return;
  const i = e,
    r = typeof i.toolName == "string" ? i.toolName : void 0;
  if ("text" in i) {
    const o = !("type" in i) || i.type === "text" ? typeof i.text == "string" ? "prompt_text" : "message_text" : "reasoning";
    ETt(t, n, "text", i.text, o, r);
  }
  "reasoning" in i && ETt(t, n, "reasoning", i.reasoning, "reasoning", r), "thinking" in i && ETt(t, n, "thinking", i.thinking, "reasoning", r), r !== void 0 && ETt(t, n, "toolName", r, "tool_name", r), "args" in i && ETt(t, n, "args", i.args, "tool_call", r), "input" in i && ETt(t, n, "input", i.input, "tool_call", r), "result" in i ? ETt(t, n, "result", i.result, "tool_result", r) : "content" in i && ETt(t, n, "content", i.content, "tool_result", r);
}
function ETt(t, e, n, i, r, s) {
  Hel(t, {
    contentPath: Wef(e, n),
    text: BPk(i),
    valueKind: r,
    toolName: s
  });
}
function Hel(t, e) {
  const {
    text: n
  } = e;
  if (t.isSummaryCarrier) {
    QTi(t, e, "summarized_conversation", Gef(n), void 0);
    return;
  }
  const i = t.role === "system" ? "system_prompt" : "conversation";
  if (e.valueKind !== "prompt_text" || t.role === "tool") {
    QTi(t, e, i, Gef(n), void 0);
    return;
  }
  if (t.isInitialUserPrompt) for (const r of HPk(n)) QTi(t, e, r.categoryId, r.ranges, r.tagName);
  for (const r of Bef(XTi(n, Fel))) QTi(t, e, "mcp", [{
    start: r.start,
    end: r.end
  }], r.tagName);
  QTi(t, e, i, FPk(n, t.isInitialUserPrompt ? LPk : Fel), void 0);
}
function Gef(t) {
  return t.length > 0 ? [{
    start: 0,
    end: t.length
  }] : [];
}
function QTi(t, e, n, i, r) {
  i.length !== 0 && t.visit({
    categoryId: n,
    messageIndex: t.messageIndex,
    role: t.role,
    contentPath: e.contentPath,
    text: e.text,
    valueKind: e.valueKind,
    toolName: e.toolName,
    tagName: r,
    ranges: i
  });
}
function HPk(t) {
  const e = Oel(t, "user_info").length > 0;
  return Vef.flatMap(n => n.rendersInUserInfo && !e ? [] : Oel(t, n.tagName).map(i => ({
    categoryId: n.categoryId,
    ranges: [{
      start: i.start,
      end: i.end
    }],
    tagName: n.tagName
  })));
}
var qef,
  zef,
  Vef,
  Kef = L({
    "prompt-context-parts.ts"() {
      "use strict";

      E(), Bel(), Hef(), Mis(), qef = [], zef = 256, Vef = [{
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
function Yef(t) {
  return Math.round(t.length / 4);
}
var Xef = L({
  "token-estimate.ts"() {
    "use strict";

    E();
  }
});
function WPk(t) {
  return new GTr({
    schemaVersion: Sel,
    nodes: t
  });
}
function ITt(t, e) {
  if (e.text.length === 0 || t.length >= ZTi) return;
  const {
    carrier: n
  } = e;
  t.push(new WTr({
    id: e.id,
    parentId: e.parentId,
    kind: e.kind,
    label: e.label,
    categoryId: e.categoryId,
    estimatedTokens: Yef(e.text),
    characterCount: e.text.length,
    contentAvailable: n.kind !== "metadata",
    inlineContent: GPk(n, e.text),
    source: n.kind === "blob" ? n.source : void 0
  }));
}
function GPk(t, e) {
  switch (t.kind) {
    case "blob":
      return t.inlineText ? e : void 0;
    case "inline":
      return e.slice(0, Qef);
    case "metadata":
      return;
  }
}
function qPk(t, e, n) {
  const i = e.filter(a => a.text.length > 0),
    r = Math.max(ZTi - t.length, 0);
  if (i.length <= r && !n.foldsUnlisted) {
    for (const a of i) ITt(t, a);
    return;
  }
  const s = Math.max(i.length - Math.max(r - 1, 0), 0),
    o = i.slice(0, s);
  t.push(new WTr({
    ...n.folded(o),
    estimatedTokens: o.reduce((a, l) => a + Yef(l.text), 0),
    characterCount: o.reduce((a, l) => a + l.text.length, 0),
    contentAvailable: !1
  }));
  for (const a of i.slice(s)) ITt(t, a);
}
var Qef,
  ZTi,
  Zef = L({
    "prompt-context-usage-nodes.ts"() {
      "use strict";

      E(), Su(), Xef(), YTi(), Qef = 4e4, ZTi = 4e3;
    }
  });
function zPk(t, e = {}) {
  const n = jel(t);
  return Jef(t.map((i, r) => i === void 0 ? void 0 : JTi(i, r, r === n, e)), e, 0);
}
async function VPk(t, e, n) {
  const i = new Array(t).fill(void 0),
    r = async b => {
      const y = await e(b);
      return i[b] = y, y;
    };
  if (n.includeConversationNodes !== !0) {
    let b = 0;
    return await Wel(() => b < t ? b++ : void 0, n.concurrency, r), {
      tree: zPk(i, n),
      unreadMessageCount: 0
    };
  }
  const s = new Array(t).fill(void 0);
  let o = 0,
    a = !1,
    l = 0,
    c = t,
    u = 0,
    d = 0;
  const h = () => u + d >= ZTi - 1,
    p = () => {
      const b = i.slice(0, o),
        y = jel(b);
      b.forEach((S, k) => {
        if (S !== void 0) {
          const T = JTi(S, k, k === y, n);
          s[k] = T, u += T.nodes.length;
        }
      });
    };
  await Wel(() => !a && o < t ? (l++, o++) : a && !h() && c > o ? --c : void 0, n.concurrency, async b => {
    const y = await r(b);
    if (b < o) l--, y !== void 0 && y.role !== "system" && y.role !== "user" && (a = !0), (a || o >= t) && l === 0 && p();else if (y !== void 0) {
      const S = JTi(y, b, !1, n);
      s[b] = S, u += S.nodes.length, d += S.conversationLeaves.length;
    }
  });
  let f = i.slice(0, o).some($el);
  await Wel(() => f || o >= c ? void 0 : o++, n.concurrency, async b => {
    const y = await r(b);
    $el(y) && (f = !0), y !== void 0 && (s[b] = JTi(y, b, !1, n));
  });
  const g = jel(i),
    _ = c - o;
  return {
    tree: Jef(i.map((b, y) => {
      const S = s[y];
      if (b === void 0 || S === void 0) return;
      const k = y === g;
      return S.isInitialUserPrompt === k ? S : JTi(b, y, k, n);
    }), n, _),
    unreadMessageCount: _
  };
}
async function Wel(t, e, n) {
  const i = async () => {
    for (let r = t(); r !== void 0; r = t()) await n(r);
  };
  await Promise.all(Array.from({
    length: Math.max(e, 1)
  }, i));
}
function JTi(t, e, n, i) {
  const r = [],
    s = [],
    o = i.inlineText !== void 0;
  return jPk(t, e, n, a => {
    switch (a.categoryId) {
      case "rules":
      case "skills":
        QPk(r, a, o);
        return;
      case "mcp":
        JPk(r, a, o);
        return;
      case "subagents":
        eMk(r, a, o);
        return;
      case "summarized_conversation":
        tMk(r, a, o);
        return;
      case "conversation":
        i.includeConversationNodes === !0 && s.push(...iMk(a, o));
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
function Jef(t, e, n) {
  const i = [],
    r = [];
  for (const s of t) {
    for (const o of s?.nodes ?? []) i.length < ZTi && i.push(o);
    for (const o of s?.conversationLeaves ?? []) r.push(o);
  }
  return e.includeConversationNodes === !0 && qPk(i, r, {
    foldsUnlisted: n > 0,
    folded: s => ({
      id: "conversation:earlier",
      parentId: pat("conversation"),
      kind: Iis,
      label: YPk(KPk(s) + n),
      categoryId: "conversation"
    })
  }), e.inlineText?.kind === "previews" && XPk(i, e.inlineText.budgetChars), WPk(i);
}
function KPk(t) {
  const e = new Set();
  for (const {
    carrier: n
  } of t) n.kind === "blob" && e.add(n.source.messageIndex);
  return e.size;
}
function YPk(t) {
  return `Earlier Conversation (${t} ${t === 1 ? "message" : "messages"})`;
}
function XPk(t, e) {
  const n = sPk(t.map(i => i.inlineContent?.length ?? 0), e);
  for (const i of t) i.inlineContent !== void 0 && (i.inlineContent = i.inlineContent.slice(0, n));
}
function $zt(t, e, n) {
  return {
    kind: "blob",
    source: new Q$o({
      sourceType: "root_prompt_message",
      messageIndex: t.messageIndex,
      contentPath: t.contentPath,
      startOffset: e.start,
      endOffset: e.end
    }),
    inlineText: n
  };
}
function QPk(t, e, n) {
  const i = e.tagName === void 0 ? void 0 : itf.get(e.tagName),
    [r] = e.ranges;
  if (i === void 0 || r === void 0) return;
  const s = `message:${e.messageIndex}:${e.contentPath}:${e.tagName}:${r.start}`,
    o = e.text.slice(r.start, r.end);
  XTi(o, i.matcher).forEach((a, l) => {
    const c = {
        start: r.start + a.start,
        end: r.start + a.end
      },
      u = e.text.slice(c.start, c.end);
    ITt(t, {
      id: `${s}:${i.kind}:${c.start}`,
      parentId: pat(e.categoryId),
      kind: i.kind,
      label: etf(u, `${i.labelPrefix} ${l + 1}`),
      categoryId: e.categoryId,
      text: u,
      carrier: $zt(e, c, n)
    });
  });
}
function etf(t, e) {
  const n = t.indexOf(">");
  if (n === -1) return e;
  const i = ZPk(t.slice(0, n + 1));
  return rtf.exec(i)?.[1] ?? e;
}
function ZPk(t) {
  return t.replaceAll("&quot;", '"').replaceAll("&amp;", "&");
}
function JPk(t, e, n) {
  const [i] = e.ranges;
  if (i === void 0 || e.tagName === void 0) return;
  const r = e.text.slice(i.start, i.end);
  for (const s of MPk(r)) {
    const o = {
        start: i.start + s.start,
        end: i.start + s.end
      },
      a = e.text.slice(o.start, o.end);
    ITt(t, {
      id: `message:${e.messageIndex}:${e.contentPath}:mcp_server:${o.start}`,
      parentId: pat("mcp"),
      kind: s.tagName,
      label: etf(a, `<${s.tagName}>`),
      categoryId: "mcp",
      text: a,
      carrier: $zt(e, o, n)
    });
  }
  stf.has(e.tagName) || ITt(t, {
    id: `message:${e.messageIndex}:${e.contentPath}:mcp:${i.start}`,
    parentId: pat("mcp"),
    kind: "mcp_block",
    label: `<${e.tagName}>`,
    categoryId: "mcp",
    text: r,
    carrier: $zt(e, i, n)
  });
}
function eMk(t, e, n) {
  const [i] = e.ranges;
  if (i === void 0 || e.tagName === void 0) return;
  const r = `message:${e.messageIndex}:${e.contentPath}:${e.tagName}:${i.start}`,
    s = e.tagName === "available_subagent_types" ? OPk(e.text.slice(i.start, i.end)) : [];
  for (const o of s) {
    const a = {
      start: i.start + o.start,
      end: i.start + o.end
    };
    ITt(t, {
      id: `${r}:subagent_type:${a.start}`,
      parentId: pat("subagents"),
      kind: "subagent_type",
      label: o.name,
      categoryId: "subagents",
      text: e.text.slice(a.start, a.end),
      carrier: $zt(e, a, n)
    });
  }
  s.length > 0 || ITt(t, {
    id: r,
    parentId: pat("subagents"),
    kind: "subagent_catalog",
    label: otf.get(e.tagName) ?? `<${e.tagName}>`,
    categoryId: "subagents",
    text: e.text.slice(i.start, i.end),
    carrier: $zt(e, i, n)
  });
}
function tMk(t, e, n) {
  const [i] = e.ranges;
  i !== void 0 && ITt(t, {
    id: `message:${e.messageIndex}:${e.contentPath}`,
    parentId: pat("summarized_conversation"),
    kind: "summary_message",
    label: "User Message",
    categoryId: "summarized_conversation",
    text: e.text.slice(i.start, i.end),
    carrier: $zt(e, i, n)
  });
}
function ttf(t) {
  return t === "user" ? {
    kind: "user_context",
    label: "Context Message"
  } : t === "assistant" ? {
    kind: "assistant_message",
    label: "Agent Message"
  } : {
    kind: "tool_message",
    label: "Tool Message"
  };
}
function ntf(t, e) {
  return t === "call" ? {
    kind: "tool_call",
    label: e === void 0 ? "Tool Call" : `Tool: ${e}`
  } : {
    kind: "tool_result",
    label: e === void 0 ? "Tool Result" : `Tool Result: ${e}`
  };
}
function nMk(t, e, n) {
  switch (t) {
    case "message_text":
      return ttf(e);
    case "reasoning":
      return ltf;
    case "tool_call":
      return ntf("call", n);
    case "tool_result":
      return ntf("result", n);
  }
}
function iMk(t, e) {
  if (t.valueKind === "tool_name") return [];
  const n = `message:${t.messageIndex}:${t.contentPath}`,
    i = [],
    r = (a, l) => {
      const c = sMk(t.text, l);
      c !== void 0 && i.push({
        id: t.valueKind === "prompt_text" ? `${n}:${c.start}` : n,
        parentId: pat("conversation"),
        ...a,
        categoryId: "conversation",
        text: t.text.slice(c.start, c.end),
        carrier: $zt(t, c, e)
      });
    };
  if (t.valueKind !== "prompt_text") {
    const a = nMk(t.valueKind, t.role, t.toolName);
    for (const l of t.ranges) r(a, l);
    return i;
  }
  const s = ttf(t.role),
    o = t.role === "user" ? rMk(t.text) : [];
  for (const a of t.ranges) {
    let l = a.start;
    for (const c of o) c.end <= a.start || c.start >= a.end || (r(s, {
      start: l,
      end: c.start
    }), r(atf, {
      start: Math.max(c.inner.start, a.start),
      end: Math.min(c.inner.end, a.end)
    }), l = Math.min(c.end, a.end));
    r(s, {
      start: l,
      end: a.end
    });
  }
  return i;
}
function rMk(t) {
  const e = "</user_query>";
  return Oel(t, "user_query").map(n => ({
    start: n.start,
    end: n.end,
    inner: {
      start: t.indexOf(">", n.start) + 1,
      end: n.end - e.length
    }
  }));
}
function sMk(t, e) {
  let n = e.end;
  for (; n > e.start && /\s/.test(t.charAt(n - 1));) n--;
  let i = e.start;
  for (let r = e.start; r < n && /\s/.test(t.charAt(r)); r++) t.charAt(r) === `
` && (i = r + 1);
  return n > i ? {
    start: i,
    end: n
  } : void 0;
}
var itf,
  rtf,
  stf,
  otf,
  atf,
  ltf,
  oMk = L({
    "prompt-context-message-tree.ts"() {
      "use strict";

      E(), Su(), Bel(), Kef(), YTi(), Zef(), Mis(), itf = new Map([["rules", {
        matcher: t => t.endsWith("_rule"),
        kind: "rule",
        labelPrefix: "Rule"
      }], ["agent_skills", {
        matcher: t => t === "agent_skill",
        kind: "skill",
        labelPrefix: "Skill"
      }]]), rtf = /\b(?:name|fullPath|title)="([^"]*)"/, stf = new Set(["mcp_file_system", "mcp_file_system_servers", "mcp_meta_tool_servers", "mcp_server_catalog", "mcp_file_system_server", "mcp_meta_tool_server", "dynamic_tools", "dynamic_tool_namespaces", "dynamic_tool_catalog", "dynamic_tool_namespace"]), otf = new Map([["available_subagent_types", "Subagent Types"], ["available_subagent_models", "Subagent Models"]]), atf = {
        kind: "user_message",
        label: Ais
      }, ltf = {
        kind: "assistant_reasoning",
        label: "Thinking"
      };
    }
  }),
  TP = L({
    "index.ts"() {
      E(), C2k(), T2k(), x2k(), P2k(), D2k(), U2k(), K2k(), Y2k(), Z2k(), Ief(), tPk(), nPk(), iPk(), rPk(), bPk(), RPk(), Bel(), Hef(), oMk(), Kef(), YTi(), Zef(), Mis(), Xef();
    }
  });
function aMk(t) {
  return `Too many local subagents are already running (limit: ${t.maxRunning}). Wait for running subagents to finish (or collect background subagent results) before starting another one.`;
}
function lMk(t) {
  if (t instanceof Gel && t.agentId) return t.agentId;
  if (!t || typeof t != "object") return;
  const e = t;
  if (typeof e.agentId == "string") return e.agentId;
}
function cMk(t) {
  if (!(!t.toolCallId || !t.parentConversationId)) return [t.parentConversationId, t.toolCallId, t.resumeAgentId ?? "", t.forkAgentId ?? ""].join("\0");
}
function ctf(t) {
  const e = new Map(),
    n = new Map();
  async function i(r, s, o) {
    let a;
    try {
      a = await t.createOrResumeSession(r, s);
      const l = await t.runSession(r, a, s, {
        execId: o?.execId
      });
      return l.status === "error" ? new vyt({
        result: {
          case: "error",
          value: new dvn({
            agentId: a,
            error: l.error
          })
        }
      }) : l.status === "aborted" ? new vyt({
        result: {
          case: "error",
          value: new dvn({
            agentId: a,
            error: l.error ?? "Subagent was aborted by the user"
          })
        }
      }) : l.status === "background" ? new vyt({
        result: {
          case: "success",
          value: new gEr({
            agentId: a,
            finalMessage: l.finalMessage,
            toolCallCount: l.toolCallCount ?? 0,
            backgroundReason: l.backgroundReason,
            transcriptPath: l.transcriptPath
          })
        }
      }) : new vyt({
        result: {
          case: "success",
          value: new gEr({
            agentId: a,
            finalMessage: l.finalMessage,
            toolCallCount: l.toolCallCount ?? 0
          })
        }
      });
    } catch (l) {
      if (a && t.releaseSession && t.releaseSession(a), l instanceof Eef) throw l;
      const c = l instanceof Error ? l.message : String(l),
        u = a ?? lMk(l) ?? s.resumeAgentId;
      return new vyt({
        result: {
          case: "error",
          value: new dvn({
            ...(u ? {
              agentId: u
            } : {}),
            error: c
          })
        }
      });
    }
  }
  return {
    execute(r, s, o) {
      const a = cMk(s);
      if (a === void 0) return i(r, s, o);
      const l = n.get(a);
      if (l !== void 0) return Promise.resolve(l);
      const c = e.get(a);
      if (c !== void 0) return c;
      const u = i(r, s, o).then(d => (d.result.case === "success" && (n.set(a, d), n.size > dtf && n.delete(n.keys().next().value)), d)).finally(() => {
        e.delete(a);
      });
      return e.set(a, u), u;
    }
  };
}
var eEi,
  uMk,
  utf,
  Gel,
  dtf,
  htf,
  dMk = L({
    "subagent.ts"() {
      "use strict";

      E(), TP(), Ef(), byt(), IA(), xA(), Wx(), QI(), AA(), byt(), Dte(), eEi = "Sub-agent is currently running. You may send the follow-up message when it has completed.", uMk = oV(Symbol("pendingSubagentReplay"), void 0), utf = "If you intended to interrupt this agent, you may retry with `interrupt` set to true", Gel = class extends Error {
        constructor(t, e) {
          super(t), this.name = "SubagentHostError", this.agentId = e?.agentId, this.cause = e?.cause;
        }
      }, dtf = 1e3, htf = qT(pT.subagentExecutor, t => new IE(t, xE("subagentArgs"), AE("subagentResult")), (t, e) => {
        e.register(new EE(t, PE("subagentArgs"), RE("subagentResult")));
      });
    }
  }),
  ptf,
  hMk = L({
    "subagent-await.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), ptf = qT(pT.subagentAwaitExecutor, t => new IE(t, xE("subagentAwaitArgs"), AE("subagentAwaitResult")), (t, e) => {
        e.register(new EE(t, PE("subagentAwaitArgs"), RE("subagentAwaitResult")));
      });
    }
  }),
  qel,
  pMk = L({
    "subagent-control.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), qel = qT(pT.forceBackgroundSubagentExecutor, t => new IE(t, xE("forceBackgroundSubagentArgs"), AE("forceBackgroundSubagentResult")), (t, e) => {
        e.register(new EE(t, PE("forceBackgroundSubagentArgs"), RE("forceBackgroundSubagentResult")));
      });
    }
  }),
  mMk = L({
    "subagent-final-message.ts"() {
      "use strict";

      E();
    }
  });
function mtf() {
  return {
    status: "idle"
  };
}
function fMk(t) {
  return t.status !== "idle";
}
function gMk(t, e) {
  switch (t.status) {
    case "idle":
      return vMk(t, e);
    case "running":
      return _Mk(t, e);
    case "runningWithQueuedResume":
      return bMk(t, e);
    default:
      return {
        nextState: t,
        effects: []
      };
  }
}
function vMk(t, e) {
  switch (e.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: e.runId,
          abort: e.abort
        },
        effects: []
      };
    case "queueResume":
      return e.targetRunId === void 0 ? {
        nextState: t,
        effects: []
      } : {
        nextState: {
          status: "runningWithQueuedResume",
          runId: e.targetRunId,
          queuedResume: e.queuedResume
        },
        effects: []
      };
    case "runFinished":
    case "clearQueuedResume":
    case "abort":
    case "release":
      return {
        nextState: t,
        effects: []
      };
    default:
      {
        const n = e;
        throw new Error(`Unhandled idle-state event: ${String(n)}`);
      }
  }
}
function _Mk(t, e) {
  switch (e.type) {
    case "startRun":
      return {
        nextState: {
          status: "running",
          runId: e.runId,
          abort: e.abort
        },
        effects: [{
          type: "abortActiveRun",
          abort: t.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: t.runId,
          abort: t.abort,
          queuedResume: e.queuedResume
        },
        effects: []
      };
    case "runFinished":
      return e.runId !== t.runId ? {
        nextState: t,
        effects: []
      } : {
        nextState: {
          status: "idle"
        },
        effects: []
      };
    case "clearQueuedResume":
      return {
        nextState: t,
        effects: []
      };
    case "abort":
      return {
        nextState: {
          status: "idle"
        },
        effects: [{
          type: "abortActiveRun",
          abort: t.abort
        }]
      };
    case "release":
      return {
        nextState: t,
        effects: []
      };
    default:
      {
        const n = e;
        throw new Error(`Unhandled running-state event: ${String(n)}`);
      }
  }
}
function bMk(t, e) {
  switch (e.type) {
    case "startRun":
      return {
        nextState: {
          status: "runningWithQueuedResume",
          runId: e.runId,
          abort: e.abort,
          queuedResume: t.queuedResume
        },
        effects: [{
          type: "abortActiveRun",
          abort: t.abort
        }]
      };
    case "queueResume":
      return {
        nextState: {
          ...t,
          queuedResume: e.mergeQueuedResume(t.queuedResume, e.queuedResume)
        },
        effects: []
      };
    case "runFinished":
      return e.runId !== t.runId ? {
        nextState: t,
        effects: []
      } : {
        nextState: {
          status: "running",
          runId: t.runId,
          abort: t.abort
        },
        effects: [{
          type: "startQueuedRun",
          sourceRunId: t.runId,
          queuedResume: t.queuedResume
        }]
      };
    case "clearQueuedResume":
      return {
        nextState: {
          status: "running",
          runId: t.runId,
          abort: t.abort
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
          abort: t.abort
        }]
      };
    case "release":
      return {
        nextState: t,
        effects: []
      };
    default:
      {
        const n = e;
        throw new Error(`Unhandled runningWithQueuedResume-state event: ${String(n)}`);
      }
  }
}
var ftf = L({
    "subagent-lifecycle-state-machine.ts"() {
      "use strict";

      E();
    }
  }),
  gtf,
  yMk = L({
    "subagent-lifecycle-store.ts"() {
      "use strict";

      E(), ftf(), gtf = class {
        constructor(t = {}) {
          this.options = t, this.states = new Map(), this.runCounterBySession = new Map(), this.dispatchQueueBySession = new Map(), this.dispatchInProgress = new Set(), this.releaseRequestedBySession = new Set();
        }
        getState(t) {
          return this.states.get(t) ?? mtf();
        }
        isBusy(t) {
          return fMk(this.getState(t));
        }
        startRun(t, e) {
          const n = this.nextRunId(t);
          return this.enqueueEvent(t, {
            type: "startRun",
            runId: n,
            abort: e?.abort
          }), n;
        }
        queueResume(t, e) {
          this.enqueueEvent(t, {
            type: "queueResume",
            queuedResume: e.queuedResume,
            targetRunId: e.targetRunId,
            mergeQueuedResume: e.mergeQueuedResume
          });
        }
        finishRun(t, e) {
          this.enqueueEvent(t, {
            type: "runFinished",
            runId: e
          });
        }
        clearQueuedResume(t) {
          this.enqueueEvent(t, {
            type: "clearQueuedResume"
          });
        }
        abort(t) {
          this.enqueueEvent(t, {
            type: "abort"
          });
        }
        release(t) {
          this.enqueueEvent(t, {
            type: "release"
          });
        }
        nextRunId(t) {
          const n = (this.runCounterBySession.get(t) ?? 0) + 1;
          return this.runCounterBySession.set(t, n), n;
        }
        enqueueEvent(t, e) {
          const n = this.dispatchQueueBySession.get(t) ?? [];
          n.push(e), this.dispatchQueueBySession.set(t, n), this.drainEventQueue(t);
        }
        drainEventQueue(t) {
          if (this.dispatchInProgress.has(t)) return;
          this.dispatchInProgress.add(t);
          let e;
          try {
            const n = this.dispatchQueueBySession.get(t);
            if (!n) return;
            for (; n.length > 0;) {
              const i = n.shift();
              if (i) try {
                this.processEvent(t, i);
              } catch (r) {
                e ??= r;
              }
            }
          } finally {
            this.dispatchQueueBySession.delete(t), this.dispatchInProgress.delete(t);
          }
          if (e) throw e;
        }
        processEvent(t, e) {
          const n = this.getState(t),
            {
              nextState: i,
              effects: r
            } = gMk(n, e);
          this.states.set(t, i), this.options.onStateChange?.({
            sessionId: t,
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
                  sessionId: t,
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
          const s = this.getState(t);
          e.type === "release" && s.status !== "idle" && this.releaseRequestedBySession.add(t), s.status === "idle" && (e.type === "release" || this.releaseRequestedBySession.has(t)) && (this.states.delete(t), this.runCounterBySession.delete(t), this.releaseRequestedBySession.delete(t));
        }
      };
    }
  });
function SMk(t) {
  const {
    existingPrompt: e,
    newPrompt: n
  } = t;
  return e.trim().length === 0 ? n : n.trim().length === 0 ? e : `${e}${vtf}${n}`;
}
var vtf,
  kMk = L({
    "subagent-queue.ts"() {
      "use strict";

      E(), vtf = `

---

`;
    }
  }),
  wMk = L({
    "subagent-required-global-commands.ts"() {
      "use strict";

      E();
    }
  }),
  _tf,
  CMk = L({
    "web-fetch-allowlist-precheck.ts"() {
      "use strict";

      E(), IA(), xA(), Wx(), QI(), AA(), lFd(), _tf = qT(pT.webFetchAllowlistPrecheckExecutor, t => new IE(t, xE("webFetchAllowlistPrecheckArgs"), AE("webFetchAllowlistPrecheckResult")), (t, e) => {
        e.register(new EE(t, PE("webFetchAllowlistPrecheckArgs"), RE("webFetchAllowlistPrecheckResult")));
      });
    }
  }),
  uie = L({
    "index.ts"() {
      E(), WZm(), iAk(), rAk(), fAk(), vAk(), bAk(), yAk(), cJm(), kAk(), CAk(), TAk(), EAk(), xAk(), IA(), AAk(), fJm(), RAk(), KZm(), NAk(), LAk(), FAk(), BAk(), UAk(), NRk(), URk(), jRk(), uef(), $Rk(), HRk(), XRk(), ZRk(), e2k(), n2k(), r2k(), o2k(), l2k(), u2k(), h2k(), hef(), p2k(), f2k(), xA(), g2k(), _2k(), QI(), Wx(), AA(), pef(), b2k(), y2k(), S2k(), mef(), w2k(), dMk(), hMk(), pMk(), mMk(), ftf(), yMk(), kMk(), wMk(), dJm(), CMk(), fef();
    }
  });
function TMk(t) {
  return {
    ...(t.parentRequestId !== void 0 ? {
      "x-parent-request-id": Dis(t.parentRequestId)
    } : {}),
    ...(t.rootParentRequestId !== void 0 ? {
      "x-root-parent-request-id": Dis(t.rootParentRequestId)
    } : {}),
    ...(t.parentAgentToolCallId !== void 0 ? {
      "x-parent-agent-tool-call-id": Dis(t.parentAgentToolCallId)
    } : {}),
    ...(t.directMetaParentChildSubagent === !0 ? {
      "x-direct-meta-parent-child-subagent": "true"
    } : {})
  };
}
function EMk() {
  const e = globalThis.process?.env?.INFERENCE_PROXY_JWT?.trim();
  return e === void 0 || e === "" || e.startsWith("$") ? {} : {
    [btf]: e
  };
}
function IMk(t, e) {
  return t.includes(e);
}