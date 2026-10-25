var XEf,
  oZk,
  QEf = L({
    "context-stripping.ts"() {
      "use strict";

      E(), XEf = ["user_info", "project_layout", "rules", "always_applied_workspace_rules", "agent_requestable_workspace_rules", "user_rules", "agent_skills", "available_skills", "cloud_instructions", "cloud_task_instructions", "open_and_recently_viewed_files", "system_reminder", "system-reminder", "instructions_update", "mcp_instructions", "mcp_file_system", "mcp_file_system_servers", "git_status", "agent_transcripts", "cursor_rules_context", "attached_files", "system_notification", "task_notification", "agent_notification"], oZk = (() => {
        const t = globalThis.Intl?.Segmenter;
        return t ? new t(void 0, {
          granularity: "grapheme"
        }) : void 0;
      })();
    }
  });
function dus(t) {
  const e = fts(t.conversationId);
  if (t.kind === "subagent" && t.parentConversationId) {
    const n = fts(t.parentConversationId);
    return `${GCi}/${n}/subagents/${e}.${t.ext}`;
  }
  return `${GCi}/${e}/${e}.${t.ext}`;
}
function aZk(t) {
  const e = fts(t.conversationId);
  return `${GCi}/${e}.${t.ext}`;
}
function ZEf(t) {
  const e = t.exts ?? ["jsonl", "txt"],
    n = t.includeLegacy ?? !0,
    i = [],
    r = s => {
      i.includes(s) || i.push(s);
    };
  for (const s of e) r(dus({
    conversationId: t.conversationId,
    ext: s,
    kind: t.kind,
    parentConversationId: t.parentConversationId
  })), t.kind === "subagent" && t.parentConversationId && r(dus({
    conversationId: t.conversationId,
    ext: s,
    kind: "primary"
  })), n && r(aZk({
    conversationId: t.conversationId,
    ext: s
  }));
  return i;
}
var Fml = L({
    "paths.ts"() {
      "use strict";

      E(), zo();
    }
  }),
  lZk = L({
    "previous-request-id.ts"() {
      "use strict";

      E(), Su();
    }
  }),
  cZk = L({
    "trace-format.ts"() {
      "use strict";

      E(), ju();
    }
  }),
  JEf,
  uZk = L({
    "transcript-loader.ts"() {
      "use strict";

      E(), wIf(), JEf = class {
        constructor(t, e) {
          this.blobStore = t, this.stateReader = e;
        }
        async listRecentConversations(t, e = 100) {
          return (await this.stateReader.listConversations(t)).slice(0, e);
        }
        async getTranscript(t, e) {
          const n = await this.stateReader.getLatestCheckpoint(t, e);
          if (!n) return;
          const i = await cIf(t, this.blobStore, n),
            r = dIf(i),
            s = pIf(i),
            a = (await this.stateReader.listConversations(t)).find(l => l.conversationId === e);
          return {
            conversationId: e,
            transcript: r,
            transcriptJson: s,
            messages: i,
            lastUpdatedAt: a?.lastUpdatedAt ?? Date.now(),
            mode: eIf(n.mode)
          };
        }
        async getTranscripts(t, e) {
          const n = new Map();
          return await Promise.all(e.map(async i => {
            const r = await this.getTranscript(t, i);
            r && n.set(i, r);
          })), n;
        }
        serializeForWire(t) {
          return {
            conversationId: t.conversationId,
            transcript: t.transcript,
            transcriptJson: t.transcriptJson,
            messageCount: t.messages.length,
            lastUpdatedAt: t.lastUpdatedAt,
            mode: t.mode
          };
        }
        batchSerializeForWire(t) {
          return Array.from(t.values()).map(e => this.serializeForWire(e));
        }
      };
    }
  });
function eIf(t) {
  switch (t) {
    case a2.AGENT:
      return "agent";
    case a2.ASK:
      return "ask";
    case a2.PLAN:
      return "plan";
    case a2.DEBUG:
      return "debug";
    case a2.TRIAGE:
      return "triage";
    case a2.MULTITASK:
      return "multitask";
    case a2.CUSTOM:
      return "custom";
    case a2.UNSPECIFIED:
    case void 0:
      return "agent";
    default:
      {
        const e = t;
        return "agent";
      }
  }
}
function dZk(t) {
  return Array.from(t).map(e => e.toString(16).padStart(2, "0")).join("");
}
function hZk(t, e) {
  return e instanceof Uint8Array ? {
    __type: "Uint8Array",
    hex: dZk(e)
  } : typeof e == "bigint" ? e.toString() : e;
}
function pZk(t) {
  return `[Binary data omitted from transcript: ${t} bytes]`;
}
function mZk(t, e) {
  return e && typeof e == "object" && e.__type === "Uint8Array" && typeof e.hex == "string" ? pZk(e.hex.length / 2) : e;
}
function fZk(t) {
  return `${(t / 1e6).toFixed(1)} MB`;
}
function gZk(t) {
  return {
    role: "assistant",
    content: `[Oversize transcript blob omitted: ${fZk(t)}]`
  };
}
function tIf() {
  return {
    hydratedBlobCount: 0,
    hydratedBlobBytes: 0,
    largestHydratedBlobBytes: 0,
    totalDeserializeDurationMs: 0,
    omittedOversizeBlobCount: 0,
    omittedOversizeBlobBytes: 0,
    largestOmittedOversizeBlobBytes: 0
  };
}
function nIf() {
  return {
    messages: [],
    ...tIf()
  };
}
function iIf(t) {
  return t.providerOptions?.cursor?.isSummary === !0;
}
function rIf(t) {
  return t.role !== "system" && !iIf(t);
}
function sIf(t, e) {
  return t.role === "user" && e.role === "user";
}
async function oIf(t, e, n) {
  const i = await e.getBlob(t, n);
  return i ? X$o.fromBinary(i).summarizedMessages : [];
}
async function aIf(t, e, n, i) {
  const r = await e.getBlob(t, n);
  if (r) {
    if (r.length > _If) return i.omittedOversizeBlobCount++, i.omittedOversizeBlobBytes += r.length, i.largestOmittedOversizeBlobBytes = Math.max(i.largestOmittedOversizeBlobBytes, r.length), gZk(r.length);
    try {
      const s = performance.now(),
        o = pus.deserialize(r);
      return i.totalDeserializeDurationMs += performance.now() - s, i.hydratedBlobCount++, i.hydratedBlobBytes += r.length, i.largestHydratedBlobBytes = Math.max(i.largestHydratedBlobBytes, r.length), o;
    } catch {
      return;
    }
  }
}
async function Bml(t, e, n) {
  const i = nIf();
  for (const r of n) {
    const s = await aIf(t, e, r, i);
    s && i.messages.push(s);
  }
  return i;
}
async function vZk(t, e, n, i) {
  const r = tIf();
  for (const s of n.summaryArchives) {
    let o;
    try {
      o = await oIf(t, e, s);
    } catch {
      continue;
    }
    await lIf(t, e, o, r, {
      skipFailedReads: !0,
      visit: i
    });
  }
  return await lIf(t, e, n.rootPromptMessagesJson, r, {
    skipFailedReads: !1,
    visit: async s => {
      rIf(s) && (await i(s));
    }
  }), r;
}
async function lIf(t, e, n, i, r) {
  const s = [];
  let o = 0;
  const a = () => {
    const l = aIf(t, e, n[o++], i);
    l.catch(() => {}), s.push(l);
  };
  for (; o < n.length && s.length < yIf;) a();
  for (let l = s.shift(); l; l = s.shift()) {
    let c;
    try {
      c = await l;
    } catch (u) {
      if (!r.skipFailedReads) throw u;
    }
    o < n.length && a(), c && (await r.visit(c));
  }
}
async function cIf(t, e, n) {
  var i = [];
  try {
    const o = wde(i, Oy(t.withName("hydrateSummaryArchives")));
    let a = 0;
    const l = zVm(o.ctx),
      c = [];
    let u = 0,
      d = 0,
      h = 0,
      p = 0,
      f = 0,
      g = 0,
      _ = 0;
    const b = await Promise.all(n.summaryArchives.map(async w => {
      a++;
      try {
        const T = await oIf(l, e, w);
        return a += T.length, await Bml(l, e, T);
      } catch {
        return nIf();
      }
    }));
    for (const w of b) c.push(...w.messages), u += w.hydratedBlobCount, d += w.hydratedBlobBytes, h = Math.max(h, w.largestHydratedBlobBytes), p += w.totalDeserializeDurationMs, f += w.omittedOversizeBlobCount, g += w.omittedOversizeBlobBytes, _ = Math.max(_, w.largestOmittedOversizeBlobBytes);
    o.span.setAttribute("getBlobCount", a), o.span.setAttribute("hydratedBlobCount", u), o.span.setAttribute("hydratedBlobBytes", d), o.span.setAttribute("largestHydratedBlobBytes", h), o.span.setAttribute("totalDeserializeDurationMs", p), o.span.setAttribute("omittedOversizeBlobCount", f), o.span.setAttribute("omittedOversizeBlobBytes", g), o.span.setAttribute("largestOmittedOversizeBlobBytes", _);
    const y = wde(i, Oy(t.withName("hydratePromptMessages"))),
      S = await Bml(l, e, n.rootPromptMessagesJson);
    y.span.setAttribute("getBlobCount", n.rootPromptMessagesJson.length), y.span.setAttribute("hydratedBlobCount", S.hydratedBlobCount), y.span.setAttribute("hydratedBlobBytes", S.hydratedBlobBytes), y.span.setAttribute("largestHydratedBlobBytes", S.largestHydratedBlobBytes), y.span.setAttribute("totalDeserializeDurationMs", S.totalDeserializeDurationMs), y.span.setAttribute("omittedOversizeBlobCount", S.omittedOversizeBlobCount), y.span.setAttribute("omittedOversizeBlobBytes", S.omittedOversizeBlobBytes), y.span.setAttribute("largestOmittedOversizeBlobBytes", S.largestOmittedOversizeBlobBytes);
    const k = S.messages.filter(rIf);
    return c.push(...k), c;
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    Yxe(i, r, s);
  }
}
function _Zk(t) {
  if (t == null) return "";
  if (typeof t != "object") return String(t);
  const n = Object.entries(t);
  return n.length === 0 ? "" : `
${n.map(([r, s]) => {
    let o;
    return typeof s == "string" ? o = s : typeof s == "object" && s !== null ? o = JSON.stringify(s) : o = String(s), `  ${r}: ${o}`;
  }).join(`
`)}`;
}
function uIf(t, e) {
  switch (t.type) {
    case "text":
      return e ? NAi(t.text) : t.text;
    case "image":
      return "[Image]";
    case "file":
      return t.filename ? `[File: ${t.filename}]` : "[File]";
    case "reasoning":
      return `[Thinking] ${t.text}`;
    case "redacted-reasoning":
      return "[Thinking]";
    case "tool-call":
      return `[Tool call] ${t.toolName}${_Zk(t.args)}`;
    case "tool-result":
      return `[Tool result] ${t.toolName}`;
    default:
      return "";
  }
}
function NAi(t) {
  return Oml(t);
}
function hus(t) {
  return t.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<thinking>[\s\S]*?<\/thinking>/gi, "").replace(/\n{3,}/g, `

`).trim();
}
function bZk(t, e, n) {
  if (t === void 0) return "";
  if (typeof t == "string") {
    const i = e ? NAi(t) : t;
    return n ? hus(i) : i;
  }
  return t.map(i => {
    if (n && i.type === "text") {
      const r = hus(e ? NAi(i.text) : i.text);
      return uIf({
        ...i,
        text: r
      }, !1);
    }
    return uIf(i, e);
  }).filter(Boolean).join(`
`);
}
function dIf(t) {
  let e = t.filter(i => i.role !== "system");
  e.length >= 2 && e[0].role === "user" && e[1].role === "user" && (e = e.slice(1));
  const n = [];
  for (const i of e) {
    const r = i.role === "user",
      s = i.role === "assistant",
      o = bZk(i.content, r, s);
    o.trim() && (i.role === "tool" ? n.push(o) : n.push(`${i.role}:
${o}`));
  }
  return n.join(`

`);
}
function hIf(t, e) {
  const n = {
      role: t.role
    },
    i = t.content;
  if (typeof i == "string") {
    const r = e ? NAi(i) : i,
      s = t.role === "assistant" ? hus(r) : r;
    s.trim() && (n.text = s);
  } else if (Array.isArray(i)) {
    const r = [],
      s = [],
      o = [];
    let a;
    for (const l of i) switch (l.type) {
      case "text":
        {
          const c = e ? NAi(l.text) : l.text,
            u = t.role === "assistant" ? hus(c) : c;
          u.trim() && r.push(u);
          break;
        }
      case "reasoning":
        l.text.trim() && s.push(l.text);
        break;
      case "redacted-reasoning":
        s.push("[REDACTED]");
        break;
      case "image":
        r.push("[Image]");
        break;
      case "file":
        r.push(l.filename ? `[File: ${l.filename}]` : "[File]");
        break;
      case "tool-call":
        o.push({
          toolName: l.toolName,
          args: l.args
        });
        break;
      case "tool-result":
        a = {
          toolName: l.toolName
        };
        break;
    }
    r.length > 0 && (n.text = r.join(`
`)), s.length > 0 && (n.thinking = s.join(`
`)), o.length > 0 && (n.toolCalls = o), a && (n.toolResult = a);
  }
  return n;
}
function pIf(t) {
  let e = t.filter(i => i.role !== "system");
  e.length >= 2 && e[0].role === "user" && e[1].role === "user" && (e = e.slice(1));
  const n = [];
  for (const i of e) {
    const r = i.role === "user",
      s = hIf(i, r);
    (s.text || s.thinking || s.toolCalls || s.toolResult) && n.push(s);
  }
  return n.length === 0 ? "" : JSON.stringify(n, null, 2);
}
function yZk(t, e) {
  return `${JSON.stringify({
    type: "metadata",
    metadata: {
      overview: e
    }
  })}
${t}`;
}
function Uml(t) {
  return t.endsWith(`
`) ? t : `${t}
`;
}
function SZk(t) {
  switch (t.status) {
    case "success":
      return "Turn ended: success.";
    case "error":
      return `Turn ended: error: ${t.error}`;
    case "aborted":
      return t.error ? `Turn ended: aborted: ${t.error}` : "Turn ended: aborted.";
    default:
      return t;
  }
}
function mIf(t) {
  const {
      turnEnded: e
    } = t,
    n = [],
    i = {},
    r = [];
  return e !== void 0 && (n.push(SZk(e)), i.turnEnded = e, r.push(JSON.stringify({
    type: "turn_ended",
    ...e
  }))), {
    textSuffixes: n,
    jsonFields: i,
    jsonlLines: r
  };
}
function LAi(t) {
  if (t.role === "system" || iIf(t)) return;
  const e = t.role === "user",
    n = hIf(t, e),
    i = [],
    r = [];
  if (n.text && r.push(n.text), n.thinking && r.push(n.thinking), r.length > 0 && i.push({
    type: "text",
    text: r.join(`

`)
  }), n.toolCalls) for (const o of n.toolCalls) i.push({
    type: "tool_use",
    name: o.toolName,
    input: o.args
  });
  if (i.length === 0) return;
  const s = {
    role: t.role,
    message: {
      content: i
    }
  };
  return JSON.stringify(s);
}
function kZk(t) {
  let e = t.filter(i => i.role !== "system");
  e.length >= 2 && sIf(e[0], e[1]) && (e = e.slice(1));
  const n = [];
  for (const i of e) {
    const r = LAi(i);
    r && n.push(r);
  }
  return n.join(`
`);
}
var fIf,
  gIf,
  vIf,
  _If,
  bIf,
  yIf,
  SIf,
  pus,
  kIf,
  wIf = L({
    "index.ts"() {
      "use strict";

      E(), Ef(), Su(), zo(), QEf(), Fml(), Fml(), lZk(), cZk(), uZk(), fIf = new TextEncoder(), gIf = new TextDecoder(), vIf = '"__type":"Uint8Array"', _If = 5e6, bIf = 1e6, yIf = 8, SIf = class {
        serialize(t) {
          const e = JSON.stringify(t, hZk);
          return fIf.encode(e);
        }
        deserialize(t) {
          const e = gIf.decode(t);
          return e.includes(vIf) ? JSON.parse(e, mZk) : JSON.parse(e);
        }
      }, pus = new SIf(), kIf = class {
        constructor(t, e, n, i = {}) {
          this.projectDir = t, this.blobStore = e, this.writeFile = n, this.options = {
            writeText: i.writeText ?? !0,
            writeJson: i.writeJson ?? !1,
            writeJsonl: i.writeJsonl ?? !1,
            pathResolver: i.pathResolver,
            appendFile: i.appendFile,
            streamFullJsonlWrites: i.streamFullJsonlWrites ?? !1,
            fallbackToFullWriteOnIncrementalFailure: i.fallbackToFullWriteOnIncrementalFailure ?? !0
          };
        }
        resolveFilePath(t, e) {
          if (this.options.pathResolver) return this.options.pathResolver(t, e);
          const n = dus({
            conversationId: t,
            ext: e,
            kind: "primary"
          });
          return `${this.projectDir}/${n}`;
        }
        async writeFromStateFull(t, e, n, i = {}) {
          var r = [];
          try {
            const a = wde(r, Oy(t.withName("writeFromState")));
            try {
              const {
                  overviewFactory: l
                } = i,
                c = mIf(i),
                {
                  appendFile: u,
                  streamFullJsonlWrites: d,
                  writeJsonl: h,
                  writeText: p,
                  writeJson: f
                } = this.options;
              if (u && d && h && !p && !f && !l) try {
                return await this.writeJsonlStreamed(a, {
                  state: e,
                  filePath: this.resolveFilePath(n, "jsonl"),
                  appendFile: u,
                  terminalLines: c.jsonlLines
                }), !0;
              } catch (y) {
                console.error("[TranscriptStore] Streamed transcript write failed, retrying as a single write:", y);
              }
              const _ = await cIf(a.ctx, this.blobStore, e);
              if (_.length === 0 && c.jsonlLines.length === 0) return !0;
              let b;
              if ((this.options.writeText || l) && (b = dIf(_)), this.options.writeText) {
                const y = b ?? "",
                  S = c.textSuffixes.length > 0 ? y.trim().length > 0 ? `${y}

${c.textSuffixes.join(`
`)}` : c.textSuffixes.join(`
`) : y;
                S.trim() && (await this.writeFile(this.resolveFilePath(n, "txt"), S));
              }
              if (this.options.writeJson) {
                const y = pIf(_);
                if (y || c.jsonlLines.length > 0) {
                  const S = {
                    mode: eIf(e.mode),
                    messages: y ? JSON.parse(y) : [],
                    ...c.jsonFields
                  };
                  await this.writeFile(this.resolveFilePath(n, "json"), JSON.stringify(S, null, 2));
                }
              }
              if (this.options.writeJsonl) {
                let S = [kZk(_), ...c.jsonlLines].filter(k => k.length > 0).join(`
`);
                if (S && l && b?.trim()) try {
                  const w = (await l(b)).trim();
                  w && (S = yZk(S, w));
                } catch (k) {
                  console.error("[TranscriptStore] Failed to generate transcript overview:", k);
                }
                S && (await this.writeFile(this.resolveFilePath(n, "jsonl"), Uml(S)));
              }
              return !0;
            } catch (l) {
              return console.error("[TranscriptStore] Failed to write transcript:", l), !1;
            }
          } catch (a) {
            var s = a,
              o = !0;
          } finally {
            Yxe(r, s, o);
          }
        }
        async writeJsonlStreamed(t, e) {
          const {
            filePath: n,
            appendFile: i
          } = e;
          let r = [],
            s = 0,
            o = 0,
            a = 0;
          const l = async () => {
              if (r.length === 0) return;
              const p = `${r.join(`
`)}
`;
              r = [], s = 0, o === 0 ? await this.writeFile(n, p) : await i(n, p), o++, a += p.length;
            },
            c = async p => {
              p && (r.push(p), s += p.length + 1, s >= bIf && (await l()));
            };
          let u,
            d = 0;
          const h = await vZk(zVm(t.ctx), this.blobStore, e.state, async p => {
            if (p.role !== "system") {
              if (d++, d === 1) {
                u = p;
                return;
              }
              d === 2 && u && (sIf(u, p) || (await c(LAi(u))), u = void 0), await c(LAi(p));
            }
          });
          u && (await c(LAi(u)));
          for (const p of e.terminalLines) await c(p);
          await l(), t.span.setAttribute("streamed", !0), t.span.setAttribute("chunkCount", o), t.span.setAttribute("writtenChars", a), t.span.setAttribute("hydratedBlobCount", h.hydratedBlobCount), t.span.setAttribute("hydratedBlobBytes", h.hydratedBlobBytes), t.span.setAttribute("largestHydratedBlobBytes", h.largestHydratedBlobBytes), t.span.setAttribute("totalDeserializeDurationMs", h.totalDeserializeDurationMs), t.span.setAttribute("omittedOversizeBlobCount", h.omittedOversizeBlobCount), t.span.setAttribute("omittedOversizeBlobBytes", h.omittedOversizeBlobBytes), t.span.setAttribute("largestOmittedOversizeBlobBytes", h.largestOmittedOversizeBlobBytes);
        }
        async writeFromStateIncremental(t, e, n, i, r = {}) {
          var s = [];
          try {
            const l = e.rootPromptMessagesJson.length,
              c = mIf(r),
              u = c.jsonlLines.length > 0;
            if (l === i && !u && !r.overviewFactory) return l;
            const d = this.options.appendFile;
            if (!(d && this.options.writeJsonl && !this.options.writeText && !this.options.writeJson && i > 0 && l >= i && (l > i || u) && !r.overviewFactory)) return (await this.writeFromStateFull(t, e, n, r)) ? l : 0;
            const p = wde(s, Oy(t.withName("writeFromStateIncremental")));
            if (l === i && u) try {
              return await d(this.resolveFilePath(n, "jsonl"), Uml(c.jsonlLines.join(`
`))), l;
            } catch (f) {
              return console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", f), this.options.fallbackToFullWriteOnIncrementalFailure && (await this.writeFromStateFull(t, e, n, r)) ? l : 0;
            }
            try {
              const f = e.rootPromptMessagesJson.slice(i),
                g = await Bml(p.ctx, this.blobStore, f);
              p.span.setAttribute("hydratedBlobCount", g.hydratedBlobCount), p.span.setAttribute("hydratedBlobBytes", g.hydratedBlobBytes), p.span.setAttribute("largestHydratedBlobBytes", g.largestHydratedBlobBytes), p.span.setAttribute("totalDeserializeDurationMs", g.totalDeserializeDurationMs), p.span.setAttribute("omittedOversizeBlobCount", g.omittedOversizeBlobCount), p.span.setAttribute("omittedOversizeBlobBytes", g.omittedOversizeBlobBytes), p.span.setAttribute("largestOmittedOversizeBlobBytes", g.largestOmittedOversizeBlobBytes);
              const _ = [];
              for (const b of g.messages) {
                const y = LAi(b);
                y && _.push(y);
              }
              if (_.push(...c.jsonlLines), _.length > 0) {
                const b = Uml(_.join(`
`));
                await d(this.resolveFilePath(n, "jsonl"), b);
              }
              return l;
            } catch (f) {
              return console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", f), this.options.fallbackToFullWriteOnIncrementalFailure && (await this.writeFromStateFull(t, e, n, r)) ? l : 0;
            }
          } catch (l) {
            var o = l,
              a = !0;
          } finally {
            Yxe(s, o, a);
          }
        }
      };
    }
  }),
  jml,
  WRn,
  slt = L({
    "browser.ts"() {
      E(), zo(), QEf(), wIf(), Fml(), jml = GCi, WRn = fts;
    }
  });
function wZk(t, e) {
  const n = `${jml}/`,
    r = (e.startsWith(n) ? e.slice(n.length) : e).split("/").filter(Boolean);
  return st.joinPath(t, ...r);
}
function olt(t) {
  const {
    transcriptsDir: e,
    conversationId: n,
    parentConversationId: i,
    preferJsonl: r = !0
  } = t;
  return ZEf({
    conversationId: n,
    kind: i ? "subagent" : "primary",
    parentConversationId: i,
    exts: i ? ["jsonl", "txt"] : r ? ["jsonl", "txt"] : ["txt", "jsonl"],
    includeLegacy: !0
  }).map(l => wZk(e, l));
}
function CIf(t, e) {
  const n = WRn(e);
  return st.joinPath(t, n, `${n}.jsonl`);
}
function TIf(t) {
  const {
      transcriptsDir: e,
      parentConversationId: n,
      conversationId: i
    } = t,
    r = WRn(n),
    s = WRn(i);
  return st.joinPath(e, r, "subagents", `${s}.jsonl`);
}
async function $ml(t, e) {
  for (const n of e) try {
    if (await t.exists(n)) return n;
  } catch {}
}
async function CZk(t, e) {
  const i = (await Promise.all(e.map(r => t.exists(r).catch(() => !1)))).indexOf(!0);
  return i === -1 ? void 0 : e[i];
}
async function TZk(t, e, n) {
  for (const i of e) try {
    let r;
    if (n !== void 0) {
      const s = await t.readFileStream(i, {
        length: n
      });
      r = (await aW(s.value)).toString();
    } else r = (await t.readFile(i)).value.toString();
    return {
      uri: i,
      content: r
    };
  } catch {}
}
async function EIf(t, e, n) {
  for (const i of e) try {
    return {
      uri: i,
      content: await EZk(t, i, n)
    };
  } catch {}
}
async function EZk(t, e, {
  maxBytes: n,
  headBytes: i
}) {
  const {
    size: r
  } = await t.stat(e);
  if (r <= n) {
    const d = await Hml(t, e, 0, n);
    return (d.byteLength > r ? IIf(d) : d).toString();
  }
  const s = Math.max(0, Math.min(i, n - mus.length)),
    o = n - s - mus.length,
    [a, l] = await Promise.all([s > 0 ? Hml(t, e, 0, s) : Promise.resolve(Ar.alloc(0)), Hml(t, e, r - o - 1, o + 1)]),
    c = IIf(a),
    u = IZk(l);
  return c.byteLength === 0 && u.byteLength === 0 ? "" : c.toString() + mus + u.toString();
}
async function Hml(t, e, n, i) {
  const r = await t.readFileStream(e, {
    position: n,
    length: i
  });
  return aW(r.value);
}
function IIf(t) {
  return t.slice(0, t.buffer.lastIndexOf(qml) + 1);
}
function IZk(t) {
  const e = t.buffer.indexOf(qml);
  return e === -1 ? Ar.alloc(0) : t.slice(e + 1);
}
function xZk(t) {
  const e = t.replace(/\\/g, "/"),
    i = (e.split("/").pop() ?? e).replace(/\.(jsonl|txt|json)$/, "");
  try {
    return decodeURIComponent(i.replace(/_/g, "%"));
  } catch {
    return i;
  }
}
var Wml,
  Gml,
  mus,
  qml,
  D4e = L({
    "transcriptPaths.js"() {
      "use strict";

      E(), slt(), za(), Sn(), Wml = 2 * 1024 * 1024, Gml = 64 * 1024, mus = `
[... transcript truncated ...]
`, qml = 10;
    }
  }),
  TV,
  kie = L({
    "cursorCommands.js"() {
      "use strict";

      E(), kt(), TV = Qn("cursorCommandsService");
    }
  });
function EV(t) {
  return {
    scheme: t.scheme,
    authority: t.authority,
    path: t.path ?? "",
    query: t.query,
    fragment: t.fragment
  };
}
function zml(t) {
  try {
    return st.from({
      scheme: t.scheme,
      authority: t.authority ?? "",
      path: t.path,
      query: t.query ?? "",
      fragment: t.fragment ?? ""
    });
  } catch {
    return;
  }
}
function fus(t) {
  return iR(t, !0, t.scheme !== Mt.file);
}
var N4e = L({
  "promptInputUriPayload.js"() {
    "use strict";

    E(), Yi(), Sn();
  }
});
function AZk() {
  return {
    case: "browserConnection",
    mode: "editor"
  };
}
function xIf(t) {
  return {
    case: "browserSelection",
    browserId: t.browserId,
    url: t.url,
    ...(t.pageTitle !== void 0 ? {
      pageTitle: t.pageTitle
    } : {})
  };
}
function RZk(t) {
  return AIf.safeParse(t).success;
}
function PZk(t) {
  return RIf.safeParse(t).success;
}
var AIf,
  RIf,
  Vml = L({
    "browserMentionPayload.js"() {
      "use strict";

      E(), Ng(), AIf = Ge.object({
        case: Ge.literal("browserConnection"),
        mode: Ge.literal("editor")
      }).passthrough(), RIf = Ge.object({
        case: Ge.literal("browserSelection"),
        browserId: Ge.string(),
        url: Ge.string(),
        pageTitle: Ge.string().optional()
      }).passthrough();
    }
  });
function PIf(t) {
  return t.replace(/&/gu, "&amp;").replace(/"/gu, "&quot;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
}
function MZk(t) {
  return `<canvas_reference id="${PIf(t.referenceId)}">${PIf(t.name)}</canvas_reference>`;
}
function MIf(t) {
  return {
    id: `canvas-mention:${t.referenceId}`,
    label: t.name,
    type: "canvas",
    rawText: t.name,
    description: "Canvas",
    plainText: MZk(t),
    lastUsedTime: t.updatedAt,
    menuIcon: "brush",
    payload: {
      case: "canvasSelection",
      referenceId: t.referenceId
    }
  };
}
function DZk(t) {
  return t.map(MIf);
}
var DIf = L({
  "canvasMentions.js"() {
    "use strict";

    E();
  }
});
function NZk(t, e) {
  const n = t.split(/[\\/]/).filter(Boolean);
  for (let i = 0; i < n.length - 3; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === e) return !0;
  return !1;
}
function LZk(t) {
  return NZk(t, Xml);
}
function OZk(t) {
  if (t.folders.length > 0) return t.folders[0].uri.fsPath;
  if (t.configuration) return t.configuration.fsPath;
}
function EKt(t) {
  const e = OZk(t);
  return (e ? HCi(e) : void 0) || t.id;
}
async function SX(t, e) {
  const n = EKt(t),
    i = await e.userHome();
  return st.joinPath(i, WCi, n);
}
async function FZk(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, Yml);
}
function NIf(t) {
  return st.joinPath(t, Yml);
}
async function REt(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, Qml);
}
function BZk(t) {
  return st.joinPath(t, Qml);
}
async function LIf(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, Zml);
}
function Kml(t) {
  return st.joinPath(t, Zml);
}
async function Dze(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, Jml);
}
async function UZk(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, OIf);
}
async function jZk(t, e) {
  const n = await SX(t, e);
  return st.joinPath(n, FIf);
}
var Yml,
  Xml,
  Qml,
  Zml,
  Jml,
  OIf,
  FIf,
  A2 = L({
    "workspaceProjectPaths.js"() {
      "use strict";

      E(), zo(), Sn(), Yml = "terminals", Xml = "agent-tools", Qml = "canvases", Zml = "pull-requests", Jml = "agent-transcripts", OIf = "skills", FIf = "uploads";
    }
  }),
  uy,
  IJ,
  alt,
  IV,
  xJ,
  efl,
  tfl,
  gus,
  IKt,
  xv = L({
    "terminal.js"() {
      "use strict";

      E(), kt(), uy = Qn("terminalService"), IJ = Qn("terminalConfigurationService"), alt = Qn("terminalEditorService"), IV = Qn("terminalGroupService"), xJ = Qn("terminalInstanceService"), efl = (t => (t[t.Connecting = 0] = "Connecting", t[t.Connected = 1] = "Connected", t))(efl || {}), tfl = t => typeof t.instanceId != "number", gus = class extends MouseEvent {}, IKt = "terminalEditor";
    }
  });
function BIf(t) {
  return QIf.has(t.type);
}
function nfl(t) {
  if (t.type !== "file" && t.type !== "code") return;
  const e = t.payload;
  if (!(e?.case !== "fileSelection" || !e.uri)) try {
    return st.revive(e.uri);
  } catch {
    return;
  }
}
function ifl(t, e, n) {
  return Math.max(e - t * n, 1);
}
function vus(t) {
  return t.payload?.case === "pastChatSelection";
}
function $Zk(t, e) {
  const n = vus(t),
    i = vus(e),
    r = t.type === "file" || n,
    s = e.type === "file" || i;
  return r && s && n !== i ? n ? 1 : -1 : 0;
}
function HZk(t, e) {
  const n = nfl(t);
  if (!n) return 0;
  const i = e.mentionRanks.get(n.toString());
  if (i !== void 0) return ifl(i, HIf, qIf);
  const r = e.trackerRanks.get(n.toString());
  if (r !== void 0) return ifl(r, WIf, zIf);
  const s = e.historyRanks.get(n.toString());
  return s !== void 0 ? ifl(s, GIf, VIf) : 0;
}
function UIf(t, e) {
  const n = nfl(t);
  if (!n) return 0;
  const i = e.mentionRanks.get(n.toString());
  if (i !== void 0) return KIf - i;
  const r = e.trackerRanks.get(n.toString());
  if (r !== void 0) return YIf - r;
  const s = e.historyRanks.get(n.toString());
  return s !== void 0 ? XIf - s : 0;
}
function jIf(t, e) {
  const n = new Map(t.map((i, r) => [i.id, r]));
  return [...t].sort((i, r) => {
    const s = $Zk(i, r);
    if (s !== 0) return s;
    const o = BIf(i),
      a = BIf(r);
    if (o !== a) return o ? -1 : 1;
    if (o && a) {
      const u = i.label.localeCompare(r.label);
      if (u !== 0) return u;
    }
    const l = UIf(i, e),
      c = UIf(r, e);
    return l !== c ? c - l : (n.get(i.id) ?? 0) - (n.get(r.id) ?? 0);
  });
}
function WZk(t, e) {
  return t.matchTier !== e.matchTier ? t.matchTier < e.matchTier : t.textScore !== e.textScore ? t.textScore > e.textScore : t.recencyBonus !== e.recencyBonus ? t.recencyBonus > e.recencyBonus : t.score > e.score;
}
function $If(t) {
  return ZIf.has(t.type) || vus(t) ? 1 : 0;
}
function GZk(t, e) {
  if (t.matchTier !== e.matchTier) return t.matchTier - e.matchTier;
  const n = $If(e.item) - $If(t.item);
  if (n !== 0) return n;
  if (e.textScore !== t.textScore) return e.textScore - t.textScore;
  if (e.recencyBonus !== t.recencyBonus) return e.recencyBonus - t.recencyBonus;
  const i = t.item.label.localeCompare(e.item.label);
  return i !== 0 ? i : t.item.id.localeCompare(e.item.id);
}
function rfl(t, e, n) {
  const i = new Map();
  for (const r of e) {
    const s = vus(r) ? {
        label: r.label
      } : {
        label: r.label,
        description: r.description,
        rawText: r.rawText,
        secondaryText: r.secondaryText,
        searchAliases: r.searchAliases
      },
      o = WQk(t, s),
      a = GQk(t, s),
      l = HZk(r, n),
      c = {
        item: r,
        matchTier: o,
        textScore: a,
        recencyBonus: l,
        score: a + l
      },
      u = i.get(r.id);
    (!u || WZk(c, u)) && i.set(r.id, c);
  }
  return [...i.values()].sort(GZk);
}
var HIf,
  WIf,
  GIf,
  qIf,
  zIf,
  VIf,
  KIf,
  YIf,
  XIf,
  QIf,
  ZIf,
  sfl = L({
    "mentionsRanking.js"() {
      "use strict";

      E(), Sn(), xEt(), HIf = 20, WIf = 10, GIf = 2, qIf = 1, zIf = 1, VIf = 1, KIf = 1e7, YIf = 1e6, XIf = 1e5, QIf = new Set(["branch", "browser"]), ZIf = new Set(["mcp", "browser", "branch", "canvas"]);
    }
  });
function GRn(t) {
  return t.scheme === Mt.file || t.scheme === Mt.vscodeRemote || t.scheme === Mt.cursorPlan;
}
function JIf(t) {
  const e = t?.get(_us, afl);
  if (!e) return [];
  try {
    const n = JSON.parse(e);
    if (!Array.isArray(n)) return [];
    const i = [],
      r = new Set();
    for (const s of n) {
      if (typeof s != "string") continue;
      let o;
      try {
        o = st.parse(s);
      } catch {
        continue;
      }
      if (!GRn(o)) continue;
      const a = o.toString();
      if (!r.has(a) && (r.add(a), i.push(o), i.length >= ofl)) break;
    }
    return i;
  } catch {
    return [];
  }
}
function qZk(t) {
  t.remove(_us, txf);
}
function zZk(t, e) {
  if (!GRn(e)) return;
  qZk(t);
  const n = e.toString(),
    i = JIf(t).map(s => s.toString()),
    r = [n, ...i.filter(s => s !== n)].slice(0, ofl);
  try {
    t.store(_us, JSON.stringify(r), afl, exf);
  } catch {}
}
var ofl,
  _us,
  afl,
  exf,
  txf,
  nxf = L({
    "recentMentionedFiles.js"() {
      "use strict";

      E(), Yi(), Sn(), ofl = 50, _us = "glass.recentlyMentionedFileUris", afl = 1, exf = 1, txf = -1;
    }
  });
function lfl(t) {
  return t !== null && typeof t == "object";
}
function ixf(t) {
  if (typeof t == "string") return t;
  if (!Array.isArray(t)) return;
  const e = [];
  for (const n of t) {
    if (typeof n == "string") {
      e.push(n);
      continue;
    }
    lfl(n) && (n.type === void 0 || n.type === "text" || n.type === "input_text") && typeof n.text == "string" && e.push(n.text);
  }
  return e.length > 0 ? e.join(`
`) : void 0;
}
function VZk(t) {
  if (!lfl(t) || t.role !== "user") return;
  const e = t.message;
  if (lfl(e)) {
    const i = ixf(e.content);
    if (i !== void 0) return i;
    if (typeof e.text == "string") return e.text;
  }
  const n = ixf(t.content);
  if (n !== void 0) return n;
  if (typeof t.text == "string") return t.text;
}
function rxf(t) {
  for (const e of t.split(/\r?\n/)) {
    const n = e.trim();
    if (n.length === 0) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      continue;
    }
    const r = VZk(i);
    if (r === void 0) continue;
    const s = sZk(r).trim();
    if (s.length !== 0) return s;
  }
}
var sxf = L({
  "agentTranscriptPrompt.js"() {
    "use strict";

    E(), slt();
  }
});
function KZk(t, e) {
  if (t.length <= e) return t;
  let n = e - cfl.length;
  const i = t.charCodeAt(n - 1);
  return i >= 55296 && i <= 56319 && (n -= 1), `${t.slice(0, n).trimEnd()}${cfl}`;
}
function oxf(t) {
  const e = rxf(t);
  if (e === void 0) return;
  const n = e.replace(/\s+/g, " ").trim();
  return KZk(n, axf);
}
var axf,
  cfl,
  YZk = L({
    "pastChatTooltip.js"() {
      "use strict";

      E(), sxf(), axf = 160, cfl = "...";
    }
  });
function lxf({
  name: t,
  agentId: e
}) {
  return `[Past chat "${t}" (id ${e}): transcript not available]`;
}
async function cxf(t, e) {
  const n = t.payload;
  if (n?.case !== "pastChatSelection" || n.transcriptUri !== void 0 || wc(n.agentId)) return;
  const i = await e(n.agentId).catch(() => {});
  if (i === void 0) return {
    rawText: lxf({
      name: n.name,
      agentId: n.agentId
    }),
    payload: n
  };
  const r = st.revive(i);
  return {
    rawText: r.fsPath,
    payload: {
      ...n,
      transcriptUri: EV(r.toJSON())
    }
  };
}
var ufl = L({
  "pastChatMentionSelection.js"() {
    "use strict";

    E(), mp(), Sn(), N4e();
  }
});
function uxf(t, e) {
  const n = t.asRelativePath(e.uri);
  return [n || e.name || Ta(e.uri), n || Ta(e.uri)];
}