function zt_(t, e, n, i) {
  const r = e.isError ? new dZ({
    result: {
      case: "error",
      value: new $$e({
        path: n,
        error: e.content.length > 0 ? e.content : `Tool ${t.name} failed`
      })
    }
  }) : new dZ({
    result: {
      case: "success",
      value: new Ott({
        path: n,
        beforeFullFileContent: Vt_(i.map(s => s.oldString)),
        afterFullFileContent: Vt_(i.map(s => s.newString)),
        ...(e.content.length > 0 ? {
          message: e.content
        } : {})
      })
    }
  });
  return new Xm({
    tool: {
      case: "editToolCall",
      value: new Lte({
        args: new Ltt({
          path: n
        }),
        result: r
      })
    }
  });
}
function Vt_(t) {
  return t.map(e => e.endsWith(`
`) ? e.slice(0, -1) : e).join(`

`);
}
function wkC(t, e) {
  const n = Wt_.parse(t.input),
    i = i1e(n.url) ?? "",
    r = new Asi({
      url: i,
      toolCallId: t.id
    }),
    s = e.isError ? new Rsi({
      result: {
        case: "error",
        value: new Ajo({
          error: e.content.length > 0 ? e.content : `Tool ${t.name} failed`
        })
      }
    }) : new Rsi({
      result: {
        case: "success",
        value: new xjo({
          url: i,
          markdown: e.content
        })
      }
    });
  return new Xm({
    tool: {
      case: "webFetchToolCall",
      value: new dTr({
        args: r,
        result: s
      })
    }
  });
}
function CkC(t, e) {
  const n = Gt_.parse(t.input),
    i = i1e(n.query, n.search_term, n.q) ?? "",
    r = new Bgn({
      searchTerm: i,
      toolCallId: t.id
    }),
    s = e.isError ? new Ugn({
      result: {
        case: "error",
        value: new djo({
          error: e.content.length > 0 ? e.content : `Tool ${t.name} failed`
        })
      }
    }) : new Ugn({
      result: {
        case: "success",
        value: new cTr({
          references: [new ysi({
            title: i.length > 0 ? i : "Web search",
            url: "",
            chunk: e.content
          })]
        })
      }
    });
  return new Xm({
    tool: {
      case: "webSearchToolCall",
      value: new jgn({
        args: r,
        result: s
      })
    }
  });
}
function TkC(t, e) {
  const n = qt_.parse(t.input),
    i = i1e(n.pattern, n.glob_pattern, n.glob) ?? "",
    r = i1e(n.path, n.target_directory),
    s = new ssi({
      globPattern: i,
      ...(r !== void 0 ? {
        targetDirectory: r
      } : {})
    });
  if (e.isError) return new Xm({
    tool: {
      case: "globToolCall",
      value: new Zbt({
        args: s,
        result: new Rgn({
          result: {
            case: "error",
            value: new $Uo({
              error: e.content.length > 0 ? e.content : `Tool ${t.name} failed`
            })
          }
        })
      })
    }
  });
  const o = At_(e.content) ? [] : e.content.split(`
`).map(a => a.trim()).filter(a => a.length > 0);
  return new Xm({
    tool: {
      case: "globToolCall",
      value: new Zbt({
        args: s,
        result: new Rgn({
          result: {
            case: "success",
            value: new GCr({
              pattern: i,
              path: r ?? "",
              files: o,
              totalFiles: o.length,
              clientTruncated: !1,
              ripgrepTruncated: !1
            })
          }
        })
      })
    }
  });
}
function EkC(t) {
  return new Xm({
    tool: {
      case: "mcpToolCall",
      value: new Btt({
        args: new W$e({
          name: `claude-code-${t.name}`,
          toolCallId: t.id,
          providerIdentifier: "claude-code",
          toolName: t.name,
          args: xkC(t.input)
        }),
        result: t.result ? IkC(t.result.content, t.result.isError) : void 0
      })
    }
  });
}
function IkC(t, e) {
  return e ? new Ogn({
    result: {
      case: "error",
      value: new aTr({
        error: t
      })
    }
  }) : new Ogn({
    result: {
      case: "success",
      value: new msi({
        content: [new oTr({
          content: {
            case: "text",
            value: new sTr({
              text: t
            })
          }
        })]
      })
    }
  });
}
function xkC(t) {
  const e = It_(t);
  return e !== null && typeof e == "object" && !Array.isArray(e) ? Object.fromEntries(Object.entries(e).map(([n, i]) => [n, Lj.fromJson(i)])) : {
    input: Lj.fromJson(e)
  };
}
var Kt_,
  AkC = L({
    "tool-mapping.ts"() {
      "use strict";

      E(), Su(), MBt(), osi(), ABt(), RBt(), zke(), Fgn(), nyt(), Mte(), IBt(), Msi(), $gn(), hr(), Qmc(), ckC(), Kt_ = [":", "-"];
    }
  });
async function RkC(t, e = {}) {
  const n = new Xmc(),
    i = new mg(),
    r = t.sessionId ?? "unknown-session",
    s = new Set(),
    o = [];
  let a,
    l = 0,
    c = 0,
    u = 0,
    d = 0;
  const h = async () => {
      if (!a) return;
      if (a.userMessage.length === 0 && a.steps.length === 0) {
        a = void 0;
        return;
      }
      const b = Zt_.serialize(new vW({
          turn: {
            case: "agentConversationTurn",
            value: a
          }
        })),
        y = await n.addBlob(b);
      i.turns.push(y), a = void 0;
    },
    p = async b => {
      const y = pus.serialize(b),
        S = await n.addBlob(y);
      i.rootPromptMessagesJson.push(S), d++;
    },
    f = async () => {
      i.rootPromptMessagesJson.length > 0 || (await p({
        role: "user",
        content: ""
      }));
    },
    g = async () => {
      const b = c++,
        y = Yt_(r, "synthetic-user-message", b),
        S = efc.serialize(new Qk({
          text: "",
          messageId: y,
          isSimulatedMsg: !0
        })),
        k = await n.addBlob(S);
      return new zBt({
        userMessage: k
      });
    },
    _ = b => {
      Mt_(b) || s.has(b) || (s.add(b), o.push(b), lkC({
        toolName: b,
        sessionId: r,
        recorder: e.recordUnmappedTool
      }));
    };
  for (const b of t.turns) switch (b.kind) {
    case "user":
      {
        if (b.isMeta) continue;
        await h();
        const y = b.messageId ?? Yt_(r, "user-message", l),
          S = efc.serialize(new Qk({
            text: b.content,
            messageId: y
          })),
          k = await n.addBlob(S);
        l++, a = new zBt({
          userMessage: k
        }), await p({
          role: "user",
          content: b.content
        });
        break;
      }
    case "assistant":
      {
        const y = [],
          S = [];
        for (const k of b.blocks) {
          rkC(k, y, S), k.kind === "tool_use" && _(k.name);
          const w = PkC(k);
          if (!w) continue;
          a ??= await g();
          const T = Qt_.serialize(w),
            I = await n.addBlob(T);
          a.steps.push(I), u++;
        }
        (y.length > 0 || S.length > 0) && (await f()), y.length > 0 && (await p({
          role: "assistant",
          content: y
        })), S.length > 0 && (await p({
          role: "tool",
          content: S
        })), await h();
        break;
      }
    default:
      Xt_(b);
  }
  return await h(), {
    conversationState: i,
    blobStore: n,
    stats: {
      turnsCreated: i.turns.length,
      stepsCreated: u,
      rootPromptMessagesCreated: d,
      unmappedToolNames: o
    }
  };
}
function PkC(t) {
  switch (t.kind) {
    case "text":
      return t.text.length === 0 ? void 0 : new gW({
        message: {
          case: "assistantMessage",
          value: new hyt({
            text: t.text
          })
        }
      });
    case "thinking":
      return t.thinking.length === 0 && t.signature === void 0 ? void 0 : new gW({
        message: {
          case: "thinkingMessage",
          value: new jTr({
            text: t.thinking
          })
        }
      });
    case "tool_use":
      return new gW({
        message: {
          case: "toolCall",
          value: ukC(t)
        }
      });
    default:
      return Xt_(t);
  }
}
function Yt_(t, e, n) {
  return `claude-code:${t}:${e}:${n}`;
}
function Xt_(t) {
  throw new Error(`Unexpected Claude Code variant: ${JSON.stringify(t)}`);
}
var efc,
  Qt_,
  Zt_,
  Jt_ = L({
    "synthesize-state.ts"() {
      "use strict";

      E(), TE(), slt(), Su(), Et_(), akC(), Lt_(), AkC(), efc = new IO(Qk), Qt_ = new IO(gW), Zt_ = new IO(vW);
    }
  }),
  d7e,
  v5s = L({
    "types.ts"() {
      "use strict";

      E(), d7e = class extends Error {
        constructor(t) {
          super(`Failed to read Claude Code transcript: ${t.filePath}`, {
            cause: t.cause
          }), this.name = "ClaudeCodeReadError", this.code = t.code, this.filePath = t.filePath;
        }
      };
    }
  });
function BFn(t) {
  const e = sn_.safeParse(t);
  return e.success ? e.data : void 0;
}
function _5s(t, e) {
  return BFn(t[e]);
}
function w7(t, e) {
  const n = t[e];
  return typeof n == "string" ? n : void 0;
}
function tfc(t, e) {
  return t[e] === !0;
}
function nfc(t, e) {
  const n = t[e];
  return Array.isArray(n) ? n : [];
}
function en_(t) {
  if (tfc(t, "isMeta") || t.toolUseResult !== void 0) return !0;
  const e = _5s(t, "message");
  if (e === void 0) return !1;
  const n = e.content;
  return typeof n == "string" ? in_(n) : Array.isArray(n) ? n.some(i => {
    const r = BFn(i);
    return r === void 0 ? !1 : w7(r, "type") === "tool_result" ? !0 : in_(UFn(r.text));
  }) : !1;
}
function MkC(t) {
  return /^\s*<[a-z][\w-]*[\s>]/.test(t);
}
async function DkC(t) {
  try {
    const e = await t.fileApi.readFile(t.filePath, {
        maxBytes: t.maxBytes
      }),
      n = typeof e == "string" ? e : new TextDecoder().decode(e);
    return t.maxBytes === void 0 ? n : n.slice(0, t.maxBytes);
  } catch (e) {
    throw new d7e({
      code: rn_(e),
      filePath: t.filePath,
      cause: e
    });
  }
}
async function NkC(t) {
  try {
    const e = await t.fileApi.readFile(t.filePath, {
      maxBytes: t.maxBytes + 1
    });
    return typeof e == "string" ? {
      text: e.length > t.maxBytes ? e.slice(0, t.maxBytes) : e,
      didHitByteLimit: e.length > t.maxBytes
    } : {
      text: new TextDecoder().decode(e.byteLength > t.maxBytes ? e.slice(0, t.maxBytes) : e),
      didHitByteLimit: e.byteLength > t.maxBytes
    };
  } catch (e) {
    throw new d7e({
      code: rn_(e),
      filePath: t.filePath,
      cause: e
    });
  }
}
function tn_(t) {
  try {
    const e = BFn(JSON.parse(t));
    return e === void 0 ? {
      error: "line is not a JSON object"
    } : {
      record: e
    };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : "invalid JSON"
    };
  }
}
function nn_(t) {
  return t.split(/\r?\n/).filter(e => e.trim().length > 0);
}
function UFn(t) {
  return typeof t == "string" ? t : t == null ? "" : JSON.stringify(t);
}
function in_(t) {
  const e = t.trimStart();
  return an_.some(n => e.startsWith(n)) || on_.some(n => e.startsWith(n)) || cn_.some(n => e.startsWith(n)) && LkC(e) || OkC(t) ? !0 : ln_.some(n => t.includes(n));
}
function LkC(t) {
  const e = t.indexOf(`
`);
  return e !== -1 && t.startsWith("<", e + 1);
}
function OkC(t) {
  const e = un_.exec(t);
  return e === null ? !1 : t.includes("</tick>", e.index + e[0].length);
}
function rn_(t) {
  return FkC(t, "ENOENT") ? "not_found" : "read_failed";
}
function FkC(t, e) {
  return typeof t == "object" && t !== null && "code" in t && t.code === e;
}
var sn_,
  on_,
  an_,
  ln_,
  cn_,
  un_,
  ifc,
  dn_ = L({
    "records.ts"() {
      "use strict";

      E(), Ng(), v5s(), sn_ = Ge.record(Ge.string(), Ge.unknown()), on_ = ["[Request interrupted by user]", "[Request interrupted by user for tool use]", "The user doesn't want to take this action right now. STOP what you are doing and wait for the user to tell you how to proceed."], an_ = ["<bash-stdout", "<bash-stderr", "<local-command-stdout", "<local-command-stderr", '<channel source="', "<teammate-message>", "<teammate-message ", "<command-name>"], ln_ = ["<bash-input>", "<command-message>", "<user-memory-input>", "<task-notification", "<mcp-resource-update", "<mcp-polling-update", "<fork-boilerplate>", "<cross-session-message", "<local-command-caveat>"], cn_ = ["A message arrived from ", "Another Claude session sent a message"], un_ = /<tick[\s>]/, ifc = new Set(["attachment", "file-history-snapshot", "last-prompt", "permission-mode", "system"]);
    }
  });
async function BkC(t) {
  const e = await DkC(t),
    n = t.stripMetaMessages === !0,
    i = [],
    r = new Set(),
    s = [],
    o = new Map(),
    a = [];
  let l,
    c,
    u,
    d,
    h = 0;
  const p = nn_(e);
  for (const [f, g] of p.entries()) {
    const _ = tn_(g);
    if ("error" in _) {
      i.push({
        lineNumber: f + 1,
        message: _.error
      });
      continue;
    }
    const b = _.record,
      y = w7(b, "type"),
      S = w7(b, "timestamp");
    if (l ??= w7(b, "sessionId"), c ??= w7(b, "cwd"), u ??= S, d = S ?? d, y === "user") {
      h++, UkC({
        record: b,
        turns: s,
        pendingToolUses: o,
        orphanedToolResults: a,
        stripMetaMessages: n
      });
      continue;
    }
    if (y === "assistant") {
      h++, jkC({
        record: b,
        turns: s,
        pendingToolUses: o,
        orphanedToolResults: a
      });
      continue;
    }
    y !== void 0 && !GkC(y) && r.add(y);
  }
  return {
    sessionId: l,
    cwd: c,
    turns: s,
    orphanedToolResults: a,
    parseErrors: i,
    unhandledTypes: [...r].sort(),
    messageCount: h,
    firstTimestamp: u,
    lastTimestamp: d
  };
}
function UkC(t) {
  const e = _5s(t.record, "message");
  if (e === void 0) return;
  const n = e.content,
    i = w7(t.record, "timestamp"),
    r = tfc(t.record, "isMeta"),
    s = t.stripMetaMessages && en_(t.record);
  if (typeof n == "string") {
    if (s) return;
    t.turns.push({
      kind: "user",
      messageId: w7(t.record, "uuid"),
      content: n,
      isMeta: r,
      timestamp: i
    });
    return;
  }
  const o = [];
  for (const a of nfc(e, "content")) {
    const l = BFn(a);
    if (l === void 0) continue;
    if (w7(l, "type") === "tool_result") {
      WkC(l, t.pendingToolUses, t.orphanedToolResults);
      continue;
    }
    const c = UFn(l.text);
    c.length > 0 && o.push(c);
  }
  o.length !== 0 && (s || t.turns.push({
    kind: "user",
    messageId: w7(t.record, "uuid"),
    content: o.join(`
`),
    isMeta: r,
    timestamp: i
  }));
}
function jkC(t) {
  const e = _5s(t.record, "message");
  if (e === void 0) return;
  const n = w7(e, "id"),
    i = w7(t.record, "requestId"),
    r = $kC(e, t.pendingToolUses, t.orphanedToolResults),
    s = t.turns.at(-1);
  if (s?.kind === "assistant" && s.messageId === n) {
    s.sourceRequestId ??= i, s.blocks.push(...r), s.timestamp = w7(t.record, "timestamp");
    return;
  }
  t.turns.push({
    kind: "assistant",
    messageId: n,
    sourceRequestId: i,
    blocks: r,
    timestamp: w7(t.record, "timestamp")
  });
}
function $kC(t, e, n) {
  const i = [];
  for (const r of nfc(t, "content")) {
    const s = BFn(r);
    if (s === void 0) continue;
    const o = w7(s, "type");
    if (o === "text") {
      i.push({
        kind: "text",
        text: UFn(s.text)
      });
      continue;
    }
    if (o === "thinking") {
      i.push({
        kind: "thinking",
        thinking: UFn(s.thinking),
        signature: w7(s, "signature")
      });
      continue;
    }
    if (o === "tool_use") {
      const a = w7(s, "id"),
        l = w7(s, "name");
      if (a === void 0 || l === void 0) continue;
      const c = {
        kind: "tool_use",
        id: a,
        name: l,
        input: s.input,
        result: HkC(a, n)
      };
      if (c.result === void 0) {
        const u = e.get(a);
        u === void 0 ? e.set(a, [c]) : u.push(c);
      }
      i.push(c);
    }
  }
  return i;
}
function HkC(t, e) {
  const n = e.findIndex(i => i.toolUseId === t);
  if (n !== -1) return e.splice(n, 1)[0];
}
function WkC(t, e, n) {
  const i = w7(t, "tool_use_id");
  if (i === void 0) return;
  const r = {
      toolUseId: i,
      content: UFn(t.content),
      isError: tfc(t, "is_error")
    },
    s = e.get(i),
    o = s?.shift();
  if (o === void 0) {
    n.push(r);
    return;
  }
  s?.length === 0 && e.delete(i), o.result = r;
}
function GkC(t) {
  return t === "ai-title" || t === "user" || t === "assistant" || ifc.has(t);
}
var hn_ = L({
    "parse-full.ts"() {
      "use strict";

      E(), dn_();
    }
  }),
  pn_ = L({
    "from-jsonl.ts"() {
      "use strict";

      E(), Jt_(), hn_();
    }
  }),
  qkC = L({
    "import-agent-file.ts"() {
      "use strict";

      E(), pn_();
    }
  });
function mn_(t) {
  const e = t.aiTitle?.trim() || t.firstUserPrompt?.trim();
  return e ? e.length <= rfc ? e : `${e.slice(0, rfc - 3)}...` : "Claude Code session";
}
function zkC(t, e) {
  if (!t) return e;
  const n = Date.parse(t);
  return Number.isFinite(n) ? n : e;
}
function fn_(t) {
  return Math.max(zkC(t.lastTimestamp, t.mtimeMs), t.mtimeMs);
}
function VkC(t) {
  return (e, n) => t(n) - t(e);
}
var rfc,
  KkC = L({
    "display.ts"() {
      "use strict";

      E(), rfc = 80;
    }
  });
function sq(t) {
  return JSON.stringify({
    cwd: t.cwd,
    sessionId: t.sessionId
  });
}
function YkC(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (!(typeof e != "object" || e === null || Array.isArray(e)) && !(!("cwd" in e) || !("sessionId" in e) || typeof e.cwd != "string" || typeof e.sessionId != "string")) return {
    cwd: e.cwd,
    sessionId: e.sessionId
  };
}
function gn_(t) {
  return `${b5s}${sq(t)}`;
}
function vn_(t) {
  if (!t.startsWith(b5s)) throw new yPt(t);
  const e = YkC(t.slice(b5s.length));
  if (!e) throw new yPt(t);
  return e;
}
function _n_(t, e) {
  return t.sourceFilePath === e.sourceFilePath && t.sourceMtimeMs === e.sourceMtimeMs && sq(t.identity) === sq(e.identity);
}
var b5s,
  yPt,
  XkC = L({
    "identity.ts"() {
      "use strict";

      E(), b5s = "claude-code:", yPt = class extends Error {
        constructor(t) {
          super(`Claude Code session not found: ${t}`), this.name = "ClaudeCodeAgentNotFoundError";
        }
      };
    }
  });
async function QkC(t) {
  const e = Math.max(1, t.maxBytes ?? bn_),
    n = Math.max(t.maxHeadBytes ?? yn_, e),
    i = t.stripMetaMessages === !0;
  let r = e,
    s,
    o;
  for (;;) {
    const a = await NkC({
      filePath: t.filePath,
      fileApi: t.fileApi,
      maxBytes: r
    });
    o = a.didHitByteLimit;
    const l = o ? JkC(a.text) : a.text;
    if (s = ZkC(l, i), s.cwd !== void 0 || !o || r >= n) break;
    r = Math.min(r * Sn_, n);
  }
  return {
    ...s,
    truncated: o
  };
}
function ZkC(t, e) {
  const n = [],
    i = new Set();
  let r,
    s,
    o,
    a,
    l,
    c = 0,
    u = !1;
  const d = nn_(t);
  for (const [h, p] of d.entries()) {
    const f = tn_(p);
    if ("error" in f) {
      n.push({
        lineNumber: h + 1,
        message: f.error
      });
      continue;
    }
    const g = f.record,
      _ = w7(g, "type");
    if (r ??= w7(g, "sessionId"), s ??= w7(g, "cwd"), l = w7(g, "timestamp") ?? l, (_ === "user" || _ === "assistant") && c++, _ === "ai-title") a ??= w7(g, "aiTitle");else if (_ === "assistant") u = !0;else if (_ === "user") {
      if (e && en_(g)) continue;
      const b = e0C(g);
      b !== void 0 && (u = !0, e && MkC(b) || (o ??= b));
    } else _ !== void 0 && !t0C(_) && i.add(_);
  }
  return {
    sessionId: r,
    cwd: s,
    firstUserPrompt: o,
    aiTitle: a,
    lastTimestamp: l,
    messageCount: c,
    hasVisibleContent: u,
    parseErrors: n,
    unhandledTypes: [...i].sort()
  };
}
function JkC(t) {
  const e = Math.max(t.lastIndexOf(`
`), t.lastIndexOf("\r"));
  return e === -1 ? "" : t.slice(0, e);
}
function e0C(t) {
  const e = _5s(t, "message");
  if (e === void 0) return;
  const n = e.content;
  if (typeof n == "string") return n;
  const i = [];
  for (const r of nfc(e, "content")) {
    const s = BFn(r);
    if (s === void 0 || w7(s, "type") === "tool_result") continue;
    const o = UFn(s.text);
    o.length > 0 && i.push(o);
  }
  return i.length === 0 ? void 0 : i.join(`
`);
}
function t0C(t) {
  return t === "ai-title" || t === "user" || t === "assistant" || ifc.has(t);
}
var bn_,
  yn_,
  Sn_,
  kn_ = L({
    "parse-head.ts"() {
      "use strict";

      E(), dn_(), bn_ = 64 * 1024, yn_ = 4 * 1024 * 1024, Sn_ = 4;
    }
  });
async function n0C(t) {
  let e;
  try {
    e = await QkC({
      filePath: t.file.filePath,
      fileApi: t.fileApi,
      stripMetaMessages: !0,
      maxBytes: t.maxBytes,
      maxHeadBytes: t.maxHeadBytes
    });
  } catch (r) {
    return {
      kind: "parseError",
      reason: "head_read_error",
      metadata: {
        errorKind: r instanceof d7e ? "claude_code_read_error" : r instanceof Error ? "error" : "non_error",
        ...(r instanceof d7e ? {
          readErrorCode: r.code
        } : {})
      }
    };
  }
  if (e.parseErrors.length > 0) return {
    kind: "parseError",
    reason: "head_parse_error",
    metadata: {
      parseErrorCount: e.parseErrors.length,
      firstParseErrorLineNumber: e.parseErrors[0]?.lineNumber
    }
  };
  if (e.cwd === void 0) return t.warnSkippedSession?.(e.truncated ? "cwd_beyond_head_limit" : "missing_cwd"), {
    kind: "skip"
  };
  if (e.cwd !== t.workspaceCwd) return {
    kind: "skip"
  };
  if (!e.hasVisibleContent && !e.truncated) return t.warnSkippedSession?.("no_visible_content"), {
    kind: "skip"
  };
  const n = e.sessionId ?? t.file.sessionId;
  if (!n) return t.warnSkippedSession?.("missing_session_id"), {
    kind: "skip"
  };
  const i = {
    cwd: t.workspaceCwd,
    sessionId: n
  };
  return {
    kind: "visible",
    head: {
      ...t.file,
      ...e,
      sessionId: n,
      identity: i,
      isArchived: t.isArchived(i)
    }
  };
}
var i0C = L({
  "visible-head.ts"() {
    "use strict";

    E(), kn_(), v5s();
  }
});
async function sfc(t) {
  const e = await r0C(t.projectDir, t.fileApi),
    n = [];
  for (const a of e) {
    if (!o0C(a)) continue;
    const l = a.filePath ?? a0C(t.projectDir, a.name),
      c = await s0C(l, a, t.fileApi);
    n.push({
      filePath: l,
      sessionId: a.name.slice(0, -ofc.length),
      mtimeMs: c.mtimeMs
    });
  }
  const i = t.nowMs ?? Date.now(),
    r = t.maxSessionAgeDays ?? Tn_,
    s = i - r * En_,
    o = t.maxSessionCount ?? Cn_;
  return n.filter(a => a.mtimeMs >= s).sort((a, l) => l.mtimeMs - a.mtimeMs).slice(0, o);
}
async function r0C(t, e) {
  try {
    if (e.listDir === void 0) throw new d7e({
      code: "read_failed",
      filePath: t
    });
    return await e.listDir(t);
  } catch (n) {
    throw n instanceof d7e ? n : new d7e({
      code: wn_(n),
      filePath: t,
      cause: n
    });
  }
}
async function s0C(t, e, n) {
  if (e.mtimeMs !== void 0) return {
    mtimeMs: e.mtimeMs
  };
  if (n.stat === void 0) throw new d7e({
    code: "read_failed",
    filePath: t
  });
  try {
    return await n.stat(t);
  } catch (i) {
    throw new d7e({
      code: wn_(i),
      filePath: t,
      cause: i
    });
  }
}
function o0C(t) {
  return t.kind !== "directory" && t.name.endsWith(ofc);
}
function a0C(t, e) {
  return `${t.replace(/\/$/, "")}/${e}`;
}
function wn_(t) {
  return l0C(t, "ENOENT") ? "not_found" : "read_failed";
}
function l0C(t, e) {
  return typeof t == "object" && t !== null && "code" in t && t.code === e;
}
var Cn_,
  Tn_,
  ofc,
  En_,
  c0C = L({
    "list-sessions.ts"() {
      "use strict";

      E(), v5s(), Cn_ = 50, Tn_ = 30, ofc = ".jsonl", En_ = 1440 * 60 * 1e3;
    }
  });
function u0C(t) {
  return t.replaceAll("/", "-") || "-";
}
function y5s(t) {
  return `${t.homeDir.replace(/\/$/, "")}/${Mbd}/${Dbd}/${u0C(t.cwd)}`;
}
var d0C = L({
    "paths.ts"() {
      "use strict";

      E(), _a();
    }
  }),
  S5s = L({
    "index.ts"() {
      E(), Et_(), Jt_(), Lt_(), pn_(), qkC(), KkC(), XkC(), i0C(), c0C(), hn_(), kn_(), d0C(), v5s();
    }
  });
function h0C(t, e) {
  return t ? e : void 0;
}
function p0C(t, e) {
  return e === void 0 || t?.key !== e ? {
    pluginCount: void 0,
    chatCount: void 0,
    claudeCodeInstalled: void 0
  } : {
    pluginCount: t.pluginCount,
    chatCount: t.chatCount,
    claudeCodeInstalled: t.claudeCodeInstalled
  };
}
var m0C = L({
  "claude-code-import-counts-view.js"() {
    "use strict";

    E();
  }
});
function f0C(t, e) {
  return t.id.localeCompare(e.id) || t.uri.toString().localeCompare(e.uri.toString());
}
function In_(t, e) {
  const n = new Map();
  for (const i of t) {
    const r = i.targetEnvironment.type === "existing" ? i.targetEnvironment.environment : i.environment.value;
    if (i.source !== "local" || !Kl(r) || r.uri.scheme !== Mt.file) continue;
    const s = e(r.uri),
      o = n.get(s);
    (o === void 0 || f0C(r, o) < 0) && n.set(s, r);
  }
  return [...n.entries()].sort(([i], [r]) => i.localeCompare(r)).map(([, i]) => i);
}
var xn_ = L({
  "claudeCodeWorkspaceDiscovery.js"() {
    "use strict";

    E(), Yi(), wr();
  }
});
import { c as g0C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as v0C, useState as An_ } from "./react-runtime/react/esm-index-production.js";
function afc(t) {
  const {
    agentRepositoryService: e
  } = t;
  return zu(e.agents);
}
function _0C(t) {
  const e = g0C(4),
    {
      agentRepositoryService: n
    } = t,
    [i, r] = An_("pending"),
    [s, o] = An_(n);
  s !== n && (o(n), r("pending"));
  let a;
  e[0] !== n.whenLocalAgentScanResult ? (a = () => {
    let c = !1;
    const u = setTimeout(() => {
      c || r("timed-out");
    }, Rn_);
    return n.whenLocalAgentScanResult.catch(b0C).then(d => {
      clearTimeout(u), c || r(d === "success" ? "complete" : "failed");
    }), () => {
      c = !0, clearTimeout(u);
    };
  }, e[0] = n.whenLocalAgentScanResult, e[1] = a) : a = e[1];
  let l;
  return e[2] !== n ? (l = [n], e[2] = n, e[3] = l) : l = e[3], v0C(a, l), i;
}
function b0C() {
  return "failure";
}
var Rn_,
  lfc = L({
    "use-agents.react.js"() {
      "use strict";

      E(), kd(), Rn_ = 1e4;
    }
  });
import { useCallback as y0C, useEffect as S0C, useRef as k0C, useState as w0C } from "./react-runtime/react/esm-index-production.js";
function C0C(t) {
  return {
    readFile: async (e, n) => (await t.readFile(st.file(e), n?.maxBytes === void 0 ? void 0 : {
      position: 0,
      length: n.maxBytes
    })).value.buffer,
    stat: async e => ({
      mtimeMs: (await t.stat(st.file(e))).mtime
    }),
    listDir: async e => ((await t.resolve(st.file(e), {
      resolveMetadata: !0
    })).children ?? []).map(i => ({
      name: i.name,
      filePath: i.resource.fsPath,
      mtimeMs: i.mtime,
      kind: i.isDirectory ? "directory" : "file"
    }))
  };
}
async function T0C(t, e) {
  try {
    const n = await t.readFile(st.file(`${e}/.claude/plugins/installed_plugins.json`)),
      i = JSON.parse(n.value.toString()),
      r = typeof i == "object" && i !== null && "plugins" in i ? i.plugins : void 0;
    return typeof r == "object" && r !== null ? Object.keys(r).length : 0;
  } catch {
    return 0;
  }
}
async function E0C(t, e) {
  try {
    return ((await t.resolve(st.file(`${e}/.claude/skills`), {
      resolveMetadata: !1
    })).children ?? []).filter(i => i.isDirectory && !i.name.startsWith(".")).length;
  } catch {
    return 0;
  }
}
async function I0C(t, e) {
  const n = [`${e}/.claude.json`, `${e}/.claude/projects`].map(async i => {
    try {
      return await t.exists(st.file(i));
    } catch {
      return !1;
    }
  });
  return (await Promise.all(n)).some(i => i);
}
async function x0C(t, e, n) {
  if (n.length === 0) return 0;
  const i = C0C(t),
    r = Date.now();
  return (await Promise.all(n.map(async o => {
    const a = y5s({
      homeDir: e,
      cwd: o
    });
    try {
      return (await sfc({
        projectDir: a,
        fileApi: i,
        nowMs: r
      })).length;
    } catch {
      return 0;
    }
  }))).reduce((o, a) => o + a, 0);
}
function A0C(t, e, n) {
  const i = new Set(),
    r = s => {
      Kl(s) && s.uri.scheme === Mt.file && i.add(s.uri.fsPath);
    };
  for (const s of e.getMaterializedWorkspaceIdentifiers()) r(s);
  for (const s of t) i.add(s);
  for (const s of n.getWorkspace().folders) s.uri.scheme === Mt.file && i.add(s.uri.fsPath);
  return [...i];
}
function Pn_(t) {
  const e = cre(),
    n = afc({
      agentRepositoryService: e
    }),
    i = Qe(a_),
    r = Qe(YBe),
    s = In_(n, g => r.extUri.getComparisonKey(g)).map(g => g.uri.fsPath).join("\0"),
    o = Qe(r9),
    a = Qe($C),
    l = Qe(J_),
    c = Qe(i0),
    u = h0C(t, s),
    [d, h] = w0C(void 0);
  u === void 0 && d !== void 0 && h(void 0);
  const p = k0C(0),
    f = y0C(() => {
      if (u === void 0) return;
      const g = ++p.current,
        _ = u;
      (async () => {
        try {
          const b = o.userHome({
              preferLocal: !0
            }).fsPath,
            y = A0C(s === "" ? [] : s.split("\0"), c, l),
            [S, k, w, T] = await Promise.all([T0C(i, b), E0C(i, b), x0C(i, b, y), I0C(i, b)]);
          g === p.current && h({
            key: _,
            pluginCount: S + k,
            chatCount: w,
            claudeCodeInstalled: T
          });
        } catch {
          g === p.current && h({
            key: _,
            pluginCount: 0,
            chatCount: 0,
            claudeCodeInstalled: !1
          });
        }
      })();
    }, [i, s, o, u, c, l]);
  return S0C(() => {
    if (u === void 0) {
      p.current++;
      return;
    }
    f();
  }, [u, f]), CJt({
    hostService: a,
    tick: f,
    intervalMs: Mn_,
    enabled: t
  }), p0C(d, u);
}
var Mn_,
  Dn_ = L({
    "use-claude-code-import-counts.react.js"() {
      "use strict";

      E(), q$(), ux(), S5s(), m0C(), Yi(), Sn(), Sd(), xn_(), zd(), CL(), lfc(), TJt(), Yn(), vv(), Odt(), Mn_ = 3e4;
    }
  });
import { c as R0C } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as P0C, useState as cfc } from "./react-runtime/react/esm-index-production.js";
import { jsx as dK, jsxs as SPt } from "./react-runtime/react/esm-jsx-runtime-production.js";
function ufc(t, e) {
  return e === void 0 ? t : `${t} (${e})`;
}