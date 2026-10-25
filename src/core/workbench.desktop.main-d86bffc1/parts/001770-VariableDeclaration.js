var cRo = W({
    "paths.ts"() {
      "use strict";

      I(), Il();
    }
  }),
  DE_ = W({
    "previous-request-id.ts"() {
      "use strict";

      I(), Md();
    }
  }),
  PE_ = W({
    "trace-format.ts"() {
      "use strict";

      I(), Nu();
    }
  }),
  nPh,
  LE_ = W({
    "transcript-loader.ts"() {
      "use strict";

      I(), IPh(), nPh = class {
        constructor(e, t) {
          this.blobStore = e, this.stateReader = t;
        }
        async listRecentConversations(e, t = 100) {
          return (await this.stateReader.listConversations(e)).slice(0, t);
        }
        async getTranscript(e, t) {
          const n = await this.stateReader.getLatestCheckpoint(e, t);
          if (!n) return;
          const i = await hPh(e, this.blobStore, n),
            r = mPh(i),
            s = fPh(i),
            a = (await this.stateReader.listConversations(e)).find(c => c.conversationId === t);
          return {
            conversationId: t,
            transcript: r,
            transcriptJson: s,
            messages: i,
            lastUpdatedAt: a?.lastUpdatedAt ?? Date.now(),
            mode: iPh(n.mode)
          };
        }
        async getTranscripts(e, t) {
          const n = new Map();
          return await Promise.all(t.map(async i => {
            const r = await this.getTranscript(e, i);
            r && n.set(i, r);
          })), n;
        }
        serializeForWire(e) {
          return {
            conversationId: e.conversationId,
            transcript: e.transcript,
            transcriptJson: e.transcriptJson,
            messageCount: e.messages.length,
            lastUpdatedAt: e.lastUpdatedAt,
            mode: e.mode
          };
        }
        batchSerializeForWire(e) {
          return Array.from(e.values()).map(t => this.serializeForWire(t));
        }
      };
    }
  });
function iPh(e) {
  switch (e) {
    case GE.AGENT:
      return "agent";
    case GE.ASK:
      return "ask";
    case GE.PLAN:
      return "plan";
    case GE.DEBUG:
      return "debug";
    case GE.TRIAGE:
      return "triage";
    case GE.MULTITASK:
      return "multitask";
    case GE.CUSTOM:
      return "custom";
    case GE.UNSPECIFIED:
    case void 0:
      return "agent";
    default:
      {
        const t = e;
        return "agent";
      }
  }
}
function NE_(e) {
  return Array.from(e).map(t => t.toString(16).padStart(2, "0")).join("");
}
function OE_(e, t) {
  return t instanceof Uint8Array ? {
    __type: "Uint8Array",
    hex: NE_(t)
  } : typeof t == "bigint" ? t.toString() : t;
}
function FE_(e) {
  return `[Binary data omitted from transcript: ${e} bytes]`;
}
function BE_(e, t) {
  return t && typeof t == "object" && t.__type === "Uint8Array" && typeof t.hex == "string" ? FE_(t.hex.length / 2) : t;
}
function UE_(e) {
  return `${(e / 1e6).toFixed(1)} MB`;
}
function $E_(e) {
  return {
    role: "assistant",
    content: `[Oversize transcript blob omitted: ${UE_(e)}]`
  };
}
function rPh() {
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
function sPh() {
  return {
    messages: [],
    ...rPh()
  };
}
function oPh(e) {
  return e.providerOptions?.cursor?.isSummary === !0;
}
function aPh(e) {
  return e.role !== "system" && !oPh(e);
}
function cPh(e, t) {
  return e.role === "user" && t.role === "user";
}
async function lPh(e, t, n) {
  const i = await t.getBlob(e, n);
  return i ? Ieo.fromBinary(i).summarizedMessages : [];
}
async function uPh(e, t, n, i) {
  const r = await t.getBlob(e, n);
  if (r) {
    if (r.length > SPh) return i.omittedOversizeBlobCount++, i.omittedOversizeBlobBytes += r.length, i.largestOmittedOversizeBlobBytes = Math.max(i.largestOmittedOversizeBlobBytes, r.length), $E_(r.length);
    try {
      const s = performance.now(),
        o = TPh.deserialize(r);
      return i.totalDeserializeDurationMs += performance.now() - s, i.hydratedBlobCount++, i.hydratedBlobBytes += r.length, i.largestHydratedBlobBytes = Math.max(i.largestHydratedBlobBytes, r.length), o;
    } catch {
      return;
    }
  }
}
async function lRo(e, t, n) {
  const i = sPh();
  for (const r of n) {
    const s = await uPh(e, t, r, i);
    s && i.messages.push(s);
  }
  return i;
}
async function HE_(e, t, n, i) {
  const r = rPh();
  for (const s of n.summaryArchives) {
    let o;
    try {
      o = await lPh(e, t, s);
    } catch {
      continue;
    }
    await dPh(e, t, o, r, {
      skipFailedReads: !0,
      visit: i
    });
  }
  return await dPh(e, t, n.rootPromptMessagesJson, r, {
    skipFailedReads: !1,
    visit: async s => {
      aPh(s) && (await i(s));
    }
  }), r;
}
async function dPh(e, t, n, i, r) {
  const s = [];
  let o = 0;
  const a = () => {
    const c = uPh(e, t, n[o++], i);
    c.catch(() => {}), s.push(c);
  };
  for (; o < n.length && s.length < wPh;) a();
  for (let c = s.shift(); c; c = s.shift()) {
    let l;
    try {
      l = await c;
    } catch (u) {
      if (!r.skipFailedReads) throw u;
    }
    o < n.length && a(), l && (await r.visit(l));
  }
}
async function hPh(e, t, n) {
  var i = [];
  try {
    const o = YJ(i, qv(e.withName("hydrateSummaryArchives")));
    let a = 0;
    const c = mZd(o.ctx),
      l = [];
    let u = 0,
      h = 0,
      p = 0,
      g = 0,
      f = 0,
      v = 0,
      b = 0;
    const y = await Promise.all(n.summaryArchives.map(async A => {
      a++;
      try {
        const M = await lPh(c, t, A);
        return a += M.length, await lRo(c, t, M);
      } catch {
        return sPh();
      }
    }));
    for (const A of y) l.push(...A.messages), u += A.hydratedBlobCount, h += A.hydratedBlobBytes, p = Math.max(p, A.largestHydratedBlobBytes), g += A.totalDeserializeDurationMs, f += A.omittedOversizeBlobCount, v += A.omittedOversizeBlobBytes, b = Math.max(b, A.largestOmittedOversizeBlobBytes);
    o.span.setAttribute("getBlobCount", a), o.span.setAttribute("hydratedBlobCount", u), o.span.setAttribute("hydratedBlobBytes", h), o.span.setAttribute("largestHydratedBlobBytes", p), o.span.setAttribute("totalDeserializeDurationMs", g), o.span.setAttribute("omittedOversizeBlobCount", f), o.span.setAttribute("omittedOversizeBlobBytes", v), o.span.setAttribute("largestOmittedOversizeBlobBytes", b);
    const w = YJ(i, qv(e.withName("hydratePromptMessages"))),
      E = await lRo(c, t, n.rootPromptMessagesJson);
    w.span.setAttribute("getBlobCount", n.rootPromptMessagesJson.length), w.span.setAttribute("hydratedBlobCount", E.hydratedBlobCount), w.span.setAttribute("hydratedBlobBytes", E.hydratedBlobBytes), w.span.setAttribute("largestHydratedBlobBytes", E.largestHydratedBlobBytes), w.span.setAttribute("totalDeserializeDurationMs", E.totalDeserializeDurationMs), w.span.setAttribute("omittedOversizeBlobCount", E.omittedOversizeBlobCount), w.span.setAttribute("omittedOversizeBlobBytes", E.omittedOversizeBlobBytes), w.span.setAttribute("largestOmittedOversizeBlobBytes", E.largestOmittedOversizeBlobBytes);
    const x = E.messages.filter(aPh);
    return l.push(...x), l;
  } catch (o) {
    var r = o,
      s = !0;
  } finally {
    kfe(i, r, s);
  }
}
function WE_(e) {
  if (e == null) return "";
  if (typeof e != "object") return String(e);
  const n = Object.entries(e);
  return n.length === 0 ? "" : `
${n.map(([r, s]) => {
    let o;
    return typeof s == "string" ? o = s : typeof s == "object" && s !== null ? o = JSON.stringify(s) : o = String(s), `  ${r}: ${o}`;
  }).join(`
`)}`;
}
function pPh(e, t) {
  switch (e.type) {
    case "text":
      return t ? X9n(e.text) : e.text;
    case "image":
      return "[Image]";
    case "file":
      return e.filename ? `[File: ${e.filename}]` : "[File]";
    case "reasoning":
      return `[Thinking] ${e.text}`;
    case "redacted-reasoning":
      return "[Thinking]";
    case "tool-call":
      return `[Tool call] ${e.toolName}${WE_(e.args)}`;
    case "tool-result":
      return `[Tool result] ${e.toolName}`;
    default:
      return "";
  }
}
function X9n(e) {
  return aRo(e);
}
function Mnr(e) {
  return e.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<thinking>[\s\S]*?<\/thinking>/gi, "").replace(/\n{3,}/g, `

`).trim();
}
function GE_(e, t, n) {
  if (e === void 0) return "";
  if (typeof e == "string") {
    const i = t ? X9n(e) : e;
    return n ? Mnr(i) : i;
  }
  return e.map(i => {
    if (n && i.type === "text") {
      const r = Mnr(t ? X9n(i.text) : i.text);
      return pPh({
        ...i,
        text: r
      }, !1);
    }
    return pPh(i, t);
  }).filter(Boolean).join(`
`);
}
function mPh(e) {
  let t = e.filter(i => i.role !== "system");
  t.length >= 2 && t[0].role === "user" && t[1].role === "user" && (t = t.slice(1));
  const n = [];
  for (const i of t) {
    const r = i.role === "user",
      s = i.role === "assistant",
      o = GE_(i.content, r, s);
    o.trim() && (i.role === "tool" ? n.push(o) : n.push(`${i.role}:
${o}`));
  }
  return n.join(`

`);
}
function gPh(e, t) {
  const n = {
      role: e.role
    },
    i = e.content;
  if (typeof i == "string") {
    const r = t ? X9n(i) : i,
      s = e.role === "assistant" ? Mnr(r) : r;
    s.trim() && (n.text = s);
  } else if (Array.isArray(i)) {
    const r = [],
      s = [],
      o = [];
    let a;
    for (const c of i) switch (c.type) {
      case "text":
        {
          const l = t ? X9n(c.text) : c.text,
            u = e.role === "assistant" ? Mnr(l) : l;
          u.trim() && r.push(u);
          break;
        }
      case "reasoning":
        c.text.trim() && s.push(c.text);
        break;
      case "redacted-reasoning":
        s.push("[REDACTED]");
        break;
      case "image":
        r.push("[Image]");
        break;
      case "file":
        r.push(c.filename ? `[File: ${c.filename}]` : "[File]");
        break;
      case "tool-call":
        o.push({
          toolName: c.toolName,
          args: c.args
        });
        break;
      case "tool-result":
        a = {
          toolName: c.toolName
        };
        break;
    }
    r.length > 0 && (n.text = r.join(`
`)), s.length > 0 && (n.thinking = s.join(`
`)), o.length > 0 && (n.toolCalls = o), a && (n.toolResult = a);
  }
  return n;
}
function fPh(e) {
  let t = e.filter(i => i.role !== "system");
  t.length >= 2 && t[0].role === "user" && t[1].role === "user" && (t = t.slice(1));
  const n = [];
  for (const i of t) {
    const r = i.role === "user",
      s = gPh(i, r);
    (s.text || s.thinking || s.toolCalls || s.toolResult) && n.push(s);
  }
  return n.length === 0 ? "" : JSON.stringify(n, null, 2);
}
function jE_(e, t) {
  return `${JSON.stringify({
    type: "metadata",
    metadata: {
      overview: t
    }
  })}
${e}`;
}
function uRo(e) {
  return e.endsWith(`
`) ? e : `${e}
`;
}
function VE_(e) {
  switch (e.status) {
    case "success":
      return "Turn ended: success.";
    case "error":
      return `Turn ended: error: ${e.error}`;
    case "aborted":
      return e.error ? `Turn ended: aborted: ${e.error}` : "Turn ended: aborted.";
    default:
      return e;
  }
}
function vPh(e) {
  const {
      turnEnded: t
    } = e,
    n = [],
    i = {},
    r = [];
  return t !== void 0 && (n.push(VE_(t)), i.turnEnded = t, r.push(JSON.stringify({
    type: "turn_ended",
    ...t
  }))), {
    textSuffixes: n,
    jsonFields: i,
    jsonlLines: r
  };
}
function Z9n(e) {
  if (e.role === "system" || oPh(e)) return;
  const t = e.role === "user",
    n = gPh(e, t),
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
    role: e.role,
    message: {
      content: i
    }
  };
  return JSON.stringify(s);
}
function qE_(e) {
  let t = e.filter(i => i.role !== "system");
  t.length >= 2 && cPh(t[0], t[1]) && (t = t.slice(1));
  const n = [];
  for (const i of t) {
    const r = Z9n(i);
    r && n.push(r);
  }
  return n.join(`
`);
}
var _Ph,
  bPh,
  yPh,
  SPh,
  kPh,
  wPh,
  CPh,
  TPh,
  EPh,
  IPh = W({
    "index.ts"() {
      "use strict";

      I(), Np(), Md(), Il(), ePh(), cRo(), cRo(), DE_(), PE_(), LE_(), _Ph = new TextEncoder(), bPh = new TextDecoder(), yPh = '"__type":"Uint8Array"', SPh = 5e6, kPh = 1e6, wPh = 8, CPh = class {
        serialize(e) {
          const t = JSON.stringify(e, OE_);
          return _Ph.encode(t);
        }
        deserialize(e) {
          const t = bPh.decode(e);
          return t.includes(yPh) ? JSON.parse(t, BE_) : JSON.parse(t);
        }
      }, TPh = new CPh(), EPh = class {
        constructor(e, t, n, i = {}) {
          this.projectDir = e, this.blobStore = t, this.writeFile = n, this.options = {
            writeText: i.writeText ?? !0,
            writeJson: i.writeJson ?? !1,
            writeJsonl: i.writeJsonl ?? !1,
            pathResolver: i.pathResolver,
            appendFile: i.appendFile,
            streamFullJsonlWrites: i.streamFullJsonlWrites ?? !1,
            fallbackToFullWriteOnIncrementalFailure: i.fallbackToFullWriteOnIncrementalFailure ?? !0
          };
        }
        resolveFilePath(e, t) {
          if (this.options.pathResolver) return this.options.pathResolver(e, t);
          const n = Rnr({
            conversationId: e,
            ext: t,
            kind: "primary"
          });
          return `${this.projectDir}/${n}`;
        }
        async writeFromStateFull(e, t, n, i = {}) {
          var r = [];
          try {
            const a = YJ(r, qv(e.withName("writeFromState")));
            try {
              const {
                  overviewFactory: c
                } = i,
                l = vPh(i),
                {
                  appendFile: u,
                  streamFullJsonlWrites: h,
                  writeJsonl: p,
                  writeText: g,
                  writeJson: f
                } = this.options;
              if (u && h && p && !g && !f && !c) try {
                return await this.writeJsonlStreamed(a, {
                  state: t,
                  filePath: this.resolveFilePath(n, "jsonl"),
                  appendFile: u,
                  terminalLines: l.jsonlLines
                }), !0;
              } catch (w) {
                console.error("[TranscriptStore] Streamed transcript write failed, retrying as a single write:", w);
              }
              const b = await hPh(a.ctx, this.blobStore, t);
              if (b.length === 0 && l.jsonlLines.length === 0) return !0;
              let y;
              if ((this.options.writeText || c) && (y = mPh(b)), this.options.writeText) {
                const w = y ?? "",
                  E = l.textSuffixes.length > 0 ? w.trim().length > 0 ? `${w}

${l.textSuffixes.join(`
`)}` : l.textSuffixes.join(`
`) : w;
                E.trim() && (await this.writeFile(this.resolveFilePath(n, "txt"), E));
              }
              if (this.options.writeJson) {
                const w = fPh(b);
                if (w || l.jsonlLines.length > 0) {
                  const E = {
                    mode: iPh(t.mode),
                    messages: w ? JSON.parse(w) : [],
                    ...l.jsonFields
                  };
                  await this.writeFile(this.resolveFilePath(n, "json"), JSON.stringify(E, null, 2));
                }
              }
              if (this.options.writeJsonl) {
                let E = [qE_(b), ...l.jsonlLines].filter(x => x.length > 0).join(`
`);
                if (E && c && y?.trim()) try {
                  const A = (await c(y)).trim();
                  A && (E = jE_(E, A));
                } catch (x) {
                  console.error("[TranscriptStore] Failed to generate transcript overview:", x);
                }
                E && (await this.writeFile(this.resolveFilePath(n, "jsonl"), uRo(E)));
              }
              return !0;
            } catch (c) {
              return console.error("[TranscriptStore] Failed to write transcript:", c), !1;
            }
          } catch (a) {
            var s = a,
              o = !0;
          } finally {
            kfe(r, s, o);
          }
        }
        async writeJsonlStreamed(e, t) {
          const {
            filePath: n,
            appendFile: i
          } = t;
          let r = [],
            s = 0,
            o = 0,
            a = 0;
          const c = async () => {
              if (r.length === 0) return;
              const g = `${r.join(`
`)}
`;
              r = [], s = 0, o === 0 ? await this.writeFile(n, g) : await i(n, g), o++, a += g.length;
            },
            l = async g => {
              g && (r.push(g), s += g.length + 1, s >= kPh && (await c()));
            };
          let u,
            h = 0;
          const p = await HE_(mZd(e.ctx), this.blobStore, t.state, async g => {
            if (g.role !== "system") {
              if (h++, h === 1) {
                u = g;
                return;
              }
              h === 2 && u && (cPh(u, g) || (await l(Z9n(u))), u = void 0), await l(Z9n(g));
            }
          });
          u && (await l(Z9n(u)));
          for (const g of t.terminalLines) await l(g);
          await c(), e.span.setAttribute("streamed", !0), e.span.setAttribute("chunkCount", o), e.span.setAttribute("writtenChars", a), e.span.setAttribute("hydratedBlobCount", p.hydratedBlobCount), e.span.setAttribute("hydratedBlobBytes", p.hydratedBlobBytes), e.span.setAttribute("largestHydratedBlobBytes", p.largestHydratedBlobBytes), e.span.setAttribute("totalDeserializeDurationMs", p.totalDeserializeDurationMs), e.span.setAttribute("omittedOversizeBlobCount", p.omittedOversizeBlobCount), e.span.setAttribute("omittedOversizeBlobBytes", p.omittedOversizeBlobBytes), e.span.setAttribute("largestOmittedOversizeBlobBytes", p.largestOmittedOversizeBlobBytes);
        }
        async writeFromStateIncremental(e, t, n, i, r = {}) {
          var s = [];
          try {
            const c = t.rootPromptMessagesJson.length,
              l = vPh(r),
              u = l.jsonlLines.length > 0;
            if (c === i && !u && !r.overviewFactory) return c;
            const h = this.options.appendFile;
            if (!(h && this.options.writeJsonl && !this.options.writeText && !this.options.writeJson && i > 0 && c >= i && (c > i || u) && !r.overviewFactory)) return (await this.writeFromStateFull(e, t, n, r)) ? c : 0;
            const g = YJ(s, qv(e.withName("writeFromStateIncremental")));
            if (c === i && u) try {
              return await h(this.resolveFilePath(n, "jsonl"), uRo(l.jsonlLines.join(`
`))), c;
            } catch (f) {
              return console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", f), this.options.fallbackToFullWriteOnIncrementalFailure && (await this.writeFromStateFull(e, t, n, r)) ? c : 0;
            }
            try {
              const f = t.rootPromptMessagesJson.slice(i),
                v = await lRo(g.ctx, this.blobStore, f);
              g.span.setAttribute("hydratedBlobCount", v.hydratedBlobCount), g.span.setAttribute("hydratedBlobBytes", v.hydratedBlobBytes), g.span.setAttribute("largestHydratedBlobBytes", v.largestHydratedBlobBytes), g.span.setAttribute("totalDeserializeDurationMs", v.totalDeserializeDurationMs), g.span.setAttribute("omittedOversizeBlobCount", v.omittedOversizeBlobCount), g.span.setAttribute("omittedOversizeBlobBytes", v.omittedOversizeBlobBytes), g.span.setAttribute("largestOmittedOversizeBlobBytes", v.largestOmittedOversizeBlobBytes);
              const b = [];
              for (const y of v.messages) {
                const w = Z9n(y);
                w && b.push(w);
              }
              if (b.push(...l.jsonlLines), b.length > 0) {
                const y = uRo(b.join(`
`));
                await h(this.resolveFilePath(n, "jsonl"), y);
              }
              return c;
            } catch (f) {
              return console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", f), this.options.fallbackToFullWriteOnIncrementalFailure && (await this.writeFromStateFull(e, t, n, r)) ? c : 0;
            }
          } catch (c) {
            var o = c,
              a = !0;
          } finally {
            kfe(s, o, a);
          }
        }
      };
    }
  }),
  dRo,
  jzt,
  B1t = W({
    "browser.ts"() {
      I(), Il(), ePh(), IPh(), cRo(), dRo = vFn, jzt = Nzi;
    }
  });
function zE_(e, t) {
  const n = `${dRo}/`,
    r = (t.startsWith(n) ? t.slice(n.length) : t).split("/").filter(Boolean);
  return Ae.joinPath(e, ...r);
}
function r$e(e) {
  const {
    transcriptsDir: t,
    conversationId: n,
    parentConversationId: i,
    preferJsonl: r = !0
  } = e;
  return tPh({
    conversationId: n,
    kind: i ? "subagent" : "primary",
    parentConversationId: i,
    exts: i ? ["jsonl", "txt"] : r ? ["jsonl", "txt"] : ["txt", "jsonl"],
    includeLegacy: !0
  }).map(c => zE_(t, c));
}
function xPh(e, t) {
  const n = jzt(t);
  return Ae.joinPath(e, n, `${n}.jsonl`);
}
function KE_(e) {
  const {
      transcriptsDir: t,
      parentConversationId: n,
      conversationId: i
    } = e,
    r = jzt(n),
    s = jzt(i);
  return Ae.joinPath(t, r, "subagents", `${s}.jsonl`);
}
async function hRo(e, t) {
  for (const n of t) try {
    if (await e.exists(n)) return n;
  } catch {}
}
async function YE_(e, t) {
  const i = (await Promise.all(t.map(r => e.exists(r).catch(() => !1)))).indexOf(!0);
  return i === -1 ? void 0 : t[i];
}
async function XE_(e, t, n) {
  for (const i of t) try {
    let r;
    if (n !== void 0) {
      const s = await e.readFileStream(i, {
        length: n
      });
      r = (await b6(s.value)).toString();
    } else r = (await e.readFile(i)).value.toString();
    return {
      uri: i,
      content: r
    };
  } catch {}
}
async function APh(e, t, n) {
  for (const i of t) try {
    return {
      uri: i,
      content: await ZE_(e, i, n)
    };
  } catch {}
}
async function ZE_(e, t, {
  maxBytes: n,
  headBytes: i
}) {
  const {
    size: r
  } = await e.stat(t);
  if (r <= n) {
    const h = await pRo(e, t, 0, n);
    return (h.byteLength > r ? RPh(h) : h).toString();
  }
  const s = Math.max(0, Math.min(i, n - Dnr.length)),
    o = n - s - Dnr.length,
    [a, c] = await Promise.all([s > 0 ? pRo(e, t, 0, s) : Promise.resolve(Ai.alloc(0)), pRo(e, t, r - o - 1, o + 1)]),
    l = RPh(a),
    u = QE_(c);
  return l.byteLength === 0 && u.byteLength === 0 ? "" : l.toString() + Dnr + u.toString();
}
async function pRo(e, t, n, i) {
  const r = await e.readFileStream(t, {
    position: n,
    length: i
  });
  return b6(r.value);
}
function RPh(e) {
  return e.slice(0, e.buffer.lastIndexOf(fRo) + 1);
}
function QE_(e) {
  const t = e.buffer.indexOf(fRo);
  return t === -1 ? Ai.alloc(0) : e.slice(t + 1);
}
function JE_(e) {
  const t = e.replace(/\\/g, "/"),
    i = (t.split("/").pop() ?? t).replace(/\.(jsonl|txt|json)$/, "");
  try {
    return decodeURIComponent(i.replace(/_/g, "%"));
  } catch {
    return i;
  }
}
var mRo,
  gRo,
  Dnr,
  fRo,
  pEe = W({
    "transcriptPaths.js"() {
      "use strict";

      I(), B1t(), Fo(), Qt(), mRo = 2 * 1024 * 1024, gRo = 64 * 1024, Dnr = `
[... transcript truncated ...]
`, fRo = 10;
    }
  }),
  FZ,
  nne = W({
    "cursorCommands.js"() {
      "use strict";

      I(), nt(), FZ = vn("cursorCommandsService");
    }
  });
function ape(e) {
  return {
    scheme: e.scheme,
    authority: e.authority,
    path: e.path ?? "",
    query: e.query,
    fragment: e.fragment
  };
}
function MPh(e) {
  try {
    return Ae.from({
      scheme: e.scheme,
      authority: e.authority ?? "",
      path: e.path,
      query: e.query ?? "",
      fragment: e.fragment ?? ""
    });
  } catch {
    return;
  }
}
function vRo(e) {
  return aR(e, !0, e.scheme !== ft.file);
}
var s$e = W({
  "promptInputUriPayload.js"() {
    "use strict";

    I(), hi(), Qt();
  }
});
function eI_() {
  return {
    case: "browserConnection",
    mode: "editor"
  };
}
function tI_(e) {
  return DPh.safeParse(e).success;
}
function nI_(e) {
  return PPh.safeParse(e).success;
}
var DPh,
  PPh,
  LPh = W({
    "browserMentionPayload.js"() {
      "use strict";

      I(), PM(), DPh = Pe.object({
        case: Pe.literal("browserConnection"),
        mode: Pe.literal("editor")
      }).passthrough(), PPh = Pe.object({
        case: Pe.literal("browserSelection"),
        browserId: Pe.string(),
        url: Pe.string(),
        pageTitle: Pe.string().optional()
      }).passthrough();
    }
  });
function NPh(e) {
  return e.replace(/&/gu, "&amp;").replace(/"/gu, "&quot;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");
}
function iI_(e) {
  return `<canvas_reference id="${NPh(e.referenceId)}">${NPh(e.name)}</canvas_reference>`;
}
function OPh(e) {
  return {
    id: `canvas-mention:${e.referenceId}`,
    label: e.name,
    type: "canvas",
    rawText: e.name,
    description: "Canvas",
    plainText: iI_(e),
    lastUsedTime: e.updatedAt,
    menuIcon: "brush",
    payload: {
      case: "canvasSelection",
      referenceId: e.referenceId
    }
  };
}
function rI_(e) {
  return e.map(OPh);
}
var FPh = W({
  "canvasMentions.js"() {
    "use strict";

    I();
  }
});
function sI_(e, t) {
  const n = e.split(/[\\/]/).filter(Boolean);
  for (let i = 0; i < n.length - 3; i++) if (n[i] === ".cursor" && n[i + 1] === "projects" && n[i + 3] === t) return !0;
  return !1;
}
function oI_(e) {
  return sI_(e, yRo);
}
function aI_(e) {
  if (e.folders.length > 0) return e.folders[0].uri.fsPath;
  if (e.configuration) return e.configuration.fsPath;
}
function Pnr(e) {
  const t = aI_(e);
  return (t ? Lzi(t) : void 0) || e.id;
}
async function mH(e, t) {
  const n = Pnr(e),
    i = await t.userHome();
  return Ae.joinPath(i, fFn, n);
}
async function cI_(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, bRo);
}
function BPh(e) {
  return Ae.joinPath(e, bRo);
}
async function Vzt(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, SRo);
}
function lI_(e) {
  return Ae.joinPath(e, SRo);
}
async function UPh(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, kRo);
}
function _Ro(e) {
  return Ae.joinPath(e, kRo);
}
async function o$e(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, wRo);
}
async function uI_(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, $Ph);
}
async function dI_(e, t) {
  const n = await mH(e, t);
  return Ae.joinPath(n, HPh);
}
var bRo,
  yRo,
  SRo,
  kRo,
  wRo,
  $Ph,
  HPh,
  UR = W({
    "workspaceProjectPaths.js"() {
      "use strict";

      I(), Il(), Qt(), bRo = "terminals", yRo = "agent-tools", SRo = "canvases", kRo = "pull-requests", wRo = "agent-transcripts", $Ph = "skills", HPh = "uploads";
    }
  }),
  Af,
  N8,
  a$e,
  rP,
  dz,
  CRo,
  Lnr,
  U1t,
  rg = W({
    "terminal.js"() {
      "use strict";

      I(), nt(), Af = vn("terminalService"), N8 = vn("terminalConfigurationService"), a$e = vn("terminalEditorService"), rP = vn("terminalGroupService"), dz = vn("terminalInstanceService"), CRo = e => typeof e.instanceId != "number", Lnr = class extends MouseEvent {}, U1t = "terminalEditor";
    }
  });
function WPh(e) {
  return nLh.has(e.type);
}
function GPh(e) {
  if (e.type !== "file" && e.type !== "code") return;
  const t = e.payload;
  if (!(t?.case !== "fileSelection" || !t.uri)) try {
    return Ae.revive(t.uri);
  } catch {
    return;
  }
}
function TRo(e, t, n) {
  return Math.max(t - e * n, 1);
}
function Nnr(e) {
  return e.payload?.case === "pastChatSelection";
}
function hI_(e, t) {
  const n = Nnr(e),
    i = Nnr(t),
    r = e.type === "file" || n,
    s = t.type === "file" || i;
  return r && s && n !== i ? n ? 1 : -1 : 0;
}
function pI_(e, t) {
  const n = GPh(e);
  if (!n) return 0;
  const i = t.mentionRanks.get(n.toString());
  if (i !== void 0) return TRo(i, zPh, XPh);
  const r = t.trackerRanks.get(n.toString());
  if (r !== void 0) return TRo(r, KPh, ZPh);
  const s = t.historyRanks.get(n.toString());
  return s !== void 0 ? TRo(s, YPh, QPh) : 0;
}
function jPh(e, t) {
  const n = GPh(e);
  if (!n) return 0;
  const i = t.mentionRanks.get(n.toString());
  if (i !== void 0) return JPh - i;
  const r = t.trackerRanks.get(n.toString());
  if (r !== void 0) return eLh - r;
  const s = t.historyRanks.get(n.toString());
  return s !== void 0 ? tLh - s : 0;
}
function VPh(e, t) {
  const n = new Map(e.map((i, r) => [i.id, r]));
  return [...e].sort((i, r) => {
    const s = hI_(i, r);
    if (s !== 0) return s;
    const o = WPh(i),
      a = WPh(r);
    if (o !== a) return o ? -1 : 1;
    if (o && a) {
      const u = i.label.localeCompare(r.label);
      if (u !== 0) return u;
    }
    const c = jPh(i, t),
      l = jPh(r, t);
    return c !== l ? l - c : (n.get(i.id) ?? 0) - (n.get(r.id) ?? 0);
  });
}
function mI_(e, t) {
  return e.matchTier !== t.matchTier ? e.matchTier < t.matchTier : e.textScore !== t.textScore ? e.textScore > t.textScore : e.recencyBonus !== t.recencyBonus ? e.recencyBonus > t.recencyBonus : e.score > t.score;
}
function qPh(e) {
  return iLh.has(e.type) || Nnr(e) ? 1 : 0;
}
function gI_(e, t) {
  if (e.matchTier !== t.matchTier) return e.matchTier - t.matchTier;
  const n = qPh(t.item) - qPh(e.item);
  if (n !== 0) return n;
  if (t.textScore !== e.textScore) return t.textScore - e.textScore;
  if (t.recencyBonus !== e.recencyBonus) return t.recencyBonus - e.recencyBonus;
  const i = e.item.label.localeCompare(t.item.label);
  return i !== 0 ? i : e.item.id.localeCompare(t.item.id);
}
function ERo(e, t, n) {
  const i = new Map();
  for (const r of t) {
    const s = Nnr(r) ? {
        label: r.label
      } : {
        label: r.label,
        description: r.description,
        rawText: r.rawText,
        secondaryText: r.secondaryText,
        searchAliases: r.searchAliases
      },
      o = vE_(e, s),
      a = _E_(e, s),
      c = pI_(r, n),
      l = {
        item: r,
        matchTier: o,
        textScore: a,
        recencyBonus: c,
        score: a + c
      },
      u = i.get(r.id);
    (!u || mI_(l, u)) && i.set(r.id, l);
  }
  return [...i.values()].sort(gI_);
}
var zPh,
  KPh,
  YPh,
  XPh,
  ZPh,
  QPh,
  JPh,
  eLh,
  tLh,
  nLh,
  iLh,
  rLh = W({
    "mentionsRanking.js"() {
      "use strict";

      I(), Qt(), Eit(), zPh = 20, KPh = 10, YPh = 2, XPh = 1, ZPh = 1, QPh = 1, JPh = 1e7, eLh = 1e6, tLh = 1e5, nLh = new Set(["branch", "browser"]), iLh = new Set(["mcp", "browser", "branch", "canvas"]);
    }
  });
function Q9n(e) {
  return e.scheme === ft.file || e.scheme === ft.vscodeRemote || e.scheme === ft.cursorPlan;
}
function fI_(e) {
  const t = e?.get(oLh, aLh);
  if (!t) return [];
  try {
    const n = JSON.parse(t);
    if (!Array.isArray(n)) return [];
    const i = [],
      r = new Set();
    for (const s of n) {
      if (typeof s != "string") continue;
      let o;
      try {
        o = Ae.parse(s);
      } catch {
        continue;
      }
      if (!Q9n(o)) continue;
      const a = o.toString();
      if (!r.has(a) && (r.add(a), i.push(o), i.length >= sLh)) break;
    }
    return i;
  } catch {
    return [];
  }
}
var sLh,
  oLh,
  aLh,
  vI_ = W({
    "recentMentionedFiles.js"() {
      "use strict";

      I(), hi(), Qt(), sLh = 50, oLh = "glass.recentlyMentionedFileUris", aLh = 1;
    }
  });
function IRo(e) {
  return e !== null && typeof e == "object";
}
function cLh(e) {
  if (typeof e == "string") return e;
  if (!Array.isArray(e)) return;
  const t = [];
  for (const n of e) {
    if (typeof n == "string") {
      t.push(n);
      continue;
    }
    IRo(n) && (n.type === void 0 || n.type === "text" || n.type === "input_text") && typeof n.text == "string" && t.push(n.text);
  }
  return t.length > 0 ? t.join(`
`) : void 0;
}
function _I_(e) {
  if (!IRo(e) || e.role !== "user") return;
  const t = e.message;
  if (IRo(t)) {
    const i = cLh(t.content);
    if (i !== void 0) return i;
    if (typeof t.text == "string") return t.text;
  }
  const n = cLh(e.content);
  if (n !== void 0) return n;
  if (typeof e.text == "string") return e.text;
}
function lLh(e) {
  for (const t of e.split(/\r?\n/)) {
    const n = t.trim();
    if (n.length === 0) continue;
    let i;
    try {
      i = JSON.parse(n);
    } catch {
      continue;
    }
    const r = _I_(i);
    if (r === void 0) continue;
    const s = AE_(r).trim();
    if (s.length !== 0) return s;
  }
}
var uLh = W({
  "agentTranscriptPrompt.js"() {
    "use strict";

    I(), B1t();
  }
});
function bI_(e, t) {
  if (e.length <= t) return e;
  let n = t - xRo.length;
  const i = e.charCodeAt(n - 1);
  return i >= 55296 && i <= 56319 && (n -= 1), `${e.slice(0, n).trimEnd()}${xRo}`;
}
function dLh(e) {
  const t = lLh(e);
  if (t === void 0) return;
  const n = t.replace(/\s+/g, " ").trim();
  return bI_(n, hLh);
}
var hLh,
  xRo,
  yI_ = W({
    "pastChatTooltip.js"() {
      "use strict";

      I(), uLh(), hLh = 160, xRo = "...";
    }
  });
function pLh({
  name: e,
  agentId: t
}) {
  return `[Past chat "${e}" (id ${t}): transcript not available]`;
}
async function SI_(e, t) {
  const n = e.payload;
  if (n?.case !== "pastChatSelection" || n.transcriptUri !== void 0 || Im(n.agentId)) return;
  const i = await t(n.agentId).catch(() => {});
  if (i === void 0) return {
    rawText: pLh({
      name: n.name,
      agentId: n.agentId
    }),
    payload: n
  };
  const r = Ae.revive(i);
  return {
    rawText: r.fsPath,
    payload: {
      ...n,
      transcriptUri: ape(r.toJSON())
    }
  };
}
var mLh = W({
  "pastChatMentionSelection.js"() {
    "use strict";

    I(), A_(), Qt(), s$e();
  }
});
function gLh(e, t) {
  const n = e.asRelativePath(t.uri);
  return [n || t.name || _o(t.uri), n || _o(t.uri)];
}
function J9n(e, t) {
  const n = "Branch",
    i = vLh,
    r = "Reference the current branch diff";
  return ope(e, n, i, r, "read-branch") ? [{
    id: "branch:read-branch",
    label: n,
    rawText: i,
    secondaryText: _Lh,
    type: "branch",
    description: r,
    payload: {
      case: "branch",
      commandFilename: MRo,
      content: t ?? ""
    }
  }] : [];
}
function ARo(e) {
  const t = "Browser",
    i = {
      id: "browser:connection",
      label: t,
      rawText: t,
      secondaryText: bLh,
      type: "browser",
      description: "Enable browser tools",
      payload: eI_()
    };
  return xnr(e, i) ? [i] : [];
}
function fLh() {
  return {
    mentionRanks: new Map(),
    trackerRanks: new Map(),
    historyRanks: new Map()
  };
}
function kI_(e, t) {
  if (!Q9n(e)) return;
  const n = _o(e),
    i = t.asRelativePath(fl(e)),
    r = t.asRelativePath(e),
    s = i || void 0,
    o = r || e.path || n;
  return {
    id: `file:${e.toString()}`,
    label: n,
    rawText: o,
    type: "file",
    description: s,
    payload: {
      case: "fileSelection",
      uri: ape(e.toJSON())
    }
  };
}
function RRo(e, t, n, i, r) {
  const s = kI_(n, r);
  if (!s) return;
  const o = n.toString();
  t.has(o) || ope(i, s.label, s.description, s.rawText) && (t.add(o), e.push(s));
}