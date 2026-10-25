24804(e, t, r) {
      "use strict";

      r.d(t, {
        O2: () => h,
        YF: () => U,
        zn: () => g,
        nb: () => d,
        sh: () => f,
        sk: () => u
      });
      var n = r(98875),
        s = r(69584),
        o = r(68503);
      const i = ["user_info", "project_layout", "rules", "always_applied_workspace_rules", "agent_requestable_workspace_rules", "user_rules", "agent_skills", "available_skills", "cloud_instructions", "cloud_task_instructions", "open_and_recently_viewed_files", "system_reminder", "system-reminder", "instructions_update", "mcp_instructions", "mcp_file_system", "mcp_file_system_servers", "git_status", "agent_transcripts", "cursor_rules_context", "attached_files", "system_notification", "task_notification", "agent_notification"];
      function a(e) {
        return c(e, i);
      }
      function c(e, t) {
        let r = e;
        for (const e of t) {
          const t = new RegExp(`<${e}(?:\\s[^>]*)?>[\\s\\S]*?</${e}>`, "gi");
          r = r.replace(t, "");
        }
        return r.replace(/\n{3,}/g, "\n\n").trim();
      }
      (() => {
        const e = globalThis.Intl?.Segmenter;
        e && new e(void 0, {
          granularity: "grapheme"
        });
      })();
      var l;
      function u(e) {
        const t = (0, o.sh)(e.conversationId);
        if ("subagent" === e.kind && e.parentConversationId) {
          const r = (0, o.sh)(e.parentConversationId);
          return `${o.O2}/${r}/subagents/${t}.${e.ext}`;
        }
        return `${o.O2}/${t}/${t}.${e.ext}`;
      }
      async function d(e, t, r) {
        for (let n = r.length - 1; n >= 0; n--) try {
          const o = await t.getBlob(e, r[n]);
          if (!o) return;
          const i = s.cmU.fromBinary(o, {
            readUnknownFields: !0
          });
          if ("agentConversationTurn" !== i.turn.case) continue;
          const a = i.turn.value.requestId;
          return void 0 !== a && "" !== a ? a : void 0;
        } catch {
          return;
        }
      }
      !function (e) {
        e.INTERNAL = "INTERNAL", e.EXTERNAL = "EXTERNAL", e.NO_PREAMBLE = "NO_PREAMBLE";
      }(l || (l = {}));
      var p = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        m = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      const h = o.O2,
        f = o.sh;
      function g(e) {
        switch (e) {
          case s.xyI.AGENT:
            return "agent";
          case s.xyI.ASK:
            return "ask";
          case s.xyI.PLAN:
            return "plan";
          case s.xyI.DEBUG:
            return "debug";
          case s.xyI.TRIAGE:
            return "triage";
          case s.xyI.MULTITASK:
            return "multitask";
          case s.xyI.CUSTOM:
            return "custom";
          case s.xyI.UNSPECIFIED:
          case void 0:
            return "agent";
          default:
            return "agent";
        }
      }
      function y(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: (r = t, Array.from(r).map(e => e.toString(16).padStart(2, "0")).join(""))
        } : "bigint" == typeof t ? t.toString() : t;
        var r;
      }
      function w(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          return `[Binary data omitted from transcript: ${t.hex.length / 2} bytes]`;
        }
        return t;
      }
      const v = new TextEncoder(),
        _ = new TextDecoder();
      const b = new class {
        serialize(e) {
          const t = JSON.stringify(e, y);
          return v.encode(t);
        }
        deserialize(e) {
          const t = _.decode(e);
          return t.includes('"__type":"Uint8Array"') ? JSON.parse(t, w) : JSON.parse(t);
        }
      }();
      function S(e) {
        const t = e.providerOptions;
        return !0 === t?.cursor?.isSummary;
      }
      function k(e) {
        return "system" !== e.role && !S(e);
      }
      function I(e, t) {
        return "user" === e.role && "user" === t.role;
      }
      async function x(e, t, r) {
        const n = await t.getBlob(e, r);
        return n ? s.Anz.fromBinary(n).summarizedMessages : [];
      }
      async function E(e, t, r, n) {
        const s = await t.getBlob(e, r);
        if (s) {
          if (s.length > 5e6) return n.omittedOversizeBlobCount++, n.omittedOversizeBlobBytes += s.length, n.largestOmittedOversizeBlobBytes = Math.max(n.largestOmittedOversizeBlobBytes, s.length), o = s.length, {
            role: "assistant",
            content: `[Oversize transcript blob omitted: ${i = o, `${(i / 1e6).toFixed(1)} MB`}]`
          };
          var o, i;
          try {
            const e = performance.now(),
              t = b.deserialize(s);
            return n.totalDeserializeDurationMs += performance.now() - e, n.hydratedBlobCount++, n.hydratedBlobBytes += s.length, n.largestHydratedBlobBytes = Math.max(n.largestHydratedBlobBytes, s.length), t;
          } catch {
            return;
          }
        }
      }
      async function C(e, t, r) {
        const n = {
          messages: [],
          hydratedBlobCount: 0,
          hydratedBlobBytes: 0,
          largestHydratedBlobBytes: 0,
          totalDeserializeDurationMs: 0,
          omittedOversizeBlobCount: 0,
          omittedOversizeBlobBytes: 0,
          largestOmittedOversizeBlobBytes: 0
        };
        for (const s of r) {
          const r = await E(e, t, s, n);
          r && n.messages.push(r);
        }
        return n;
      }
      async function T(e, t, r, n, s) {
        const o = [];
        let i = 0;
        const a = () => {
          const s = E(e, t, r[i++], n);
          s.catch(() => {}), o.push(s);
        };
        for (; i < r.length && o.length < 8;) a();
        for (let e = o.shift(); e; e = o.shift()) {
          let t;
          try {
            t = await e;
          } catch (e) {
            if (!s.skipFailedReads) throw e;
          }
          i < r.length && a(), t && (await s.visit(t));
        }
      }
      async function P(e, t, r) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = p(s, (0, n.VI)(e.withName("hydrateSummaryArchives")), !1);
          let i = 0;
          const a = (0, n.OA)(o.ctx),
            c = [];
          let l = 0,
            u = 0,
            d = 0,
            m = 0,
            h = 0,
            f = 0,
            g = 0;
          const y = await Promise.all(r.summaryArchives.map(async e => {
            i++;
            try {
              const r = await x(a, t, e);
              return i += r.length, await C(a, t, r);
            } catch {
              return {
                messages: [],
                hydratedBlobCount: 0,
                hydratedBlobBytes: 0,
                largestHydratedBlobBytes: 0,
                totalDeserializeDurationMs: 0,
                omittedOversizeBlobCount: 0,
                omittedOversizeBlobBytes: 0,
                largestOmittedOversizeBlobBytes: 0
              };
            }
          }));
          for (const e of y) c.push(...e.messages), l += e.hydratedBlobCount, u += e.hydratedBlobBytes, d = Math.max(d, e.largestHydratedBlobBytes), m += e.totalDeserializeDurationMs, h += e.omittedOversizeBlobCount, f += e.omittedOversizeBlobBytes, g = Math.max(g, e.largestOmittedOversizeBlobBytes);
          o.span.setAttribute("getBlobCount", i), o.span.setAttribute("hydratedBlobCount", l), o.span.setAttribute("hydratedBlobBytes", u), o.span.setAttribute("largestHydratedBlobBytes", d), o.span.setAttribute("totalDeserializeDurationMs", m), o.span.setAttribute("omittedOversizeBlobCount", h), o.span.setAttribute("omittedOversizeBlobBytes", f), o.span.setAttribute("largestOmittedOversizeBlobBytes", g);
          const w = p(s, (0, n.VI)(e.withName("hydratePromptMessages")), !1),
            v = await C(a, t, r.rootPromptMessagesJson);
          w.span.setAttribute("getBlobCount", r.rootPromptMessagesJson.length), w.span.setAttribute("hydratedBlobCount", v.hydratedBlobCount), w.span.setAttribute("hydratedBlobBytes", v.hydratedBlobBytes), w.span.setAttribute("largestHydratedBlobBytes", v.largestHydratedBlobBytes), w.span.setAttribute("totalDeserializeDurationMs", v.totalDeserializeDurationMs), w.span.setAttribute("omittedOversizeBlobCount", v.omittedOversizeBlobCount), w.span.setAttribute("omittedOversizeBlobBytes", v.omittedOversizeBlobBytes), w.span.setAttribute("largestOmittedOversizeBlobBytes", v.largestOmittedOversizeBlobBytes);
          const _ = v.messages.filter(k);
          return c.push(..._), c;
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          m(s);
        }
      }
      function A(e, t) {
        switch (e.type) {
          case "text":
            return t ? J(e.text) : e.text;
          case "image":
            return "[Image]";
          case "file":
            return e.filename ? `[File: ${e.filename}]` : "[File]";
          case "reasoning":
            return `[Thinking] ${e.text}`;
          case "redacted-reasoning":
            return "[Thinking]";
          case "tool-call":
            return `[Tool call] ${e.toolName}${function (e) {
              if (null == e) return "";
              if ("object" != typeof e) return String(e);
              const t = e,
                r = Object.entries(t);
              return 0 === r.length ? "" : `\n${r.map(([e, t]) => {
                let r;
                return r = "string" == typeof t ? t : "object" == typeof t && null !== t ? JSON.stringify(t) : String(t), `  ${e}: ${r}`;
              }).join("\n")}`;
            }(e.args)}`;
          case "tool-result":
            return `[Tool result] ${e.toolName}`;
          default:
            return "";
        }
      }
      function J(e) {
        return a(e);
      }
      function R(e) {
        return e.replace(/<think>[\s\S]*?<\/think>/gi, "").replace(/<thinking>[\s\S]*?<\/thinking>/gi, "").replace(/\n{3,}/g, "\n\n").trim();
      }
      function B(e, t, r) {
        if (void 0 === e) return "";
        if ("string" == typeof e) {
          const n = t ? J(e) : e;
          return r ? R(n) : n;
        }
        return e.map(e => {
          if (r && "text" === e.type) {
            const r = R(t ? J(e.text) : e.text);
            return A({
              ...e,
              text: r
            }, !1);
          }
          return A(e, t);
        }).filter(Boolean).join("\n");
      }
      function M(e) {
        let t = e.filter(e => "system" !== e.role);
        t.length >= 2 && "user" === t[0].role && "user" === t[1].role && (t = t.slice(1));
        const r = [];
        for (const e of t) {
          const t = "user" === e.role,
            n = "assistant" === e.role,
            s = B(e.content, t, n);
          s.trim() && ("tool" === e.role ? r.push(s) : r.push(`${e.role}:\n${s}`));
        }
        return r.join("\n\n");
      }
      function q(e, t) {
        const r = {
            role: e.role
          },
          n = e.content;
        if ("string" == typeof n) {
          const s = t ? J(n) : n,
            o = "assistant" === e.role ? R(s) : s;
          o.trim() && (r.text = o);
        } else if (Array.isArray(n)) {
          const s = [],
            o = [],
            i = [];
          let a;
          for (const r of n) switch (r.type) {
            case "text":
              {
                const n = t ? J(r.text) : r.text,
                  o = "assistant" === e.role ? R(n) : n;
                o.trim() && s.push(o);
                break;
              }
            case "reasoning":
              r.text.trim() && o.push(r.text);
              break;
            case "redacted-reasoning":
              o.push("[REDACTED]");
              break;
            case "image":
              s.push("[Image]");
              break;
            case "file":
              s.push(r.filename ? `[File: ${r.filename}]` : "[File]");
              break;
            case "tool-call":
              i.push({
                toolName: r.toolName,
                args: r.args
              });
              break;
            case "tool-result":
              a = {
                toolName: r.toolName
              };
          }
          s.length > 0 && (r.text = s.join("\n")), o.length > 0 && (r.thinking = o.join("\n")), i.length > 0 && (r.toolCalls = i), a && (r.toolResult = a);
        }
        return r;
      }
      function O(e) {
        return e.endsWith("\n") ? e : `${e}\n`;
      }
      function D(e) {
        const {
            turnEnded: t
          } = e,
          r = [],
          n = {},
          s = [];
        return void 0 !== t && (r.push(function (e) {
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
        }(t)), n.turnEnded = t, s.push(JSON.stringify({
          type: "turn_ended",
          ...t
        }))), {
          textSuffixes: r,
          jsonFields: n,
          jsonlLines: s
        };
      }
      function N(e) {
        if ("system" === e.role || S(e)) return;
        const t = q(e, "user" === e.role),
          r = [],
          n = [];
        if (t.text && n.push(t.text), t.thinking && n.push(t.thinking), n.length > 0 && r.push({
          type: "text",
          text: n.join("\n\n")
        }), t.toolCalls) for (const e of t.toolCalls) r.push({
          type: "tool_use",
          name: e.toolName,
          input: e.args
        });
        if (0 === r.length) return;
        const s = {
          role: e.role,
          message: {
            content: r
          }
        };
        return JSON.stringify(s);
      }
      class U {
        constructor(e, t, r, n = {}) {
          this.projectDir = e, this.blobStore = t, this.writeFile = r, this.options = {
            writeText: n.writeText ?? !0,
            writeJson: n.writeJson ?? !1,
            writeJsonl: n.writeJsonl ?? !1,
            pathResolver: n.pathResolver,
            appendFile: n.appendFile,
            streamFullJsonlWrites: n.streamFullJsonlWrites ?? !1,
            fallbackToFullWriteOnIncrementalFailure: n.fallbackToFullWriteOnIncrementalFailure ?? !0
          };
        }
        resolveFilePath(e, t) {
          if (this.options.pathResolver) return this.options.pathResolver(e, t);
          const r = u({
            conversationId: e,
            ext: t,
            kind: "primary"
          });
          return `${this.projectDir}/${r}`;
        }
        async writeFromStateFull(e, t, r, s = {}) {
          const o = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const i = p(o, (0, n.VI)(e.withName("writeFromState")), !1);
            try {
              const {
                  overviewFactory: e
                } = s,
                n = D(s),
                {
                  appendFile: o,
                  streamFullJsonlWrites: a,
                  writeJsonl: c,
                  writeText: l,
                  writeJson: u
                } = this.options;
              if (o && a && c && !l && !u && !e) try {
                return await this.writeJsonlStreamed(i, {
                  state: t,
                  filePath: this.resolveFilePath(r, "jsonl"),
                  appendFile: o,
                  terminalLines: n.jsonlLines
                }), !0;
              } catch (e) {
                console.error("[TranscriptStore] Streamed transcript write failed, retrying as a single write:", e);
              }
              const d = await P(i.ctx, this.blobStore, t);
              if (0 === d.length && 0 === n.jsonlLines.length) return !0;
              let p;
              if ((this.options.writeText || e) && (p = M(d)), this.options.writeText) {
                const e = p ?? "",
                  t = n.textSuffixes.length > 0 ? e.trim().length > 0 ? `${e}\n\n${n.textSuffixes.join("\n")}` : n.textSuffixes.join("\n") : e;
                t.trim() && (await this.writeFile(this.resolveFilePath(r, "txt"), t));
              }
              if (this.options.writeJson) {
                const e = function (e) {
                  let t = e.filter(e => "system" !== e.role);
                  t.length >= 2 && "user" === t[0].role && "user" === t[1].role && (t = t.slice(1));
                  const r = [];
                  for (const e of t) {
                    const t = q(e, "user" === e.role);
                    (t.text || t.thinking || t.toolCalls || t.toolResult) && r.push(t);
                  }
                  return 0 === r.length ? "" : JSON.stringify(r, null, 2);
                }(d);
                if (e || n.jsonlLines.length > 0) {
                  const s = {
                    mode: g(t.mode),
                    messages: e ? JSON.parse(e) : [],
                    ...n.jsonFields
                  };
                  await this.writeFile(this.resolveFilePath(r, "json"), JSON.stringify(s, null, 2));
                }
              }
              if (this.options.writeJsonl) {
                const t = function (e) {
                  let t = e.filter(e => "system" !== e.role);
                  t.length >= 2 && I(t[0], t[1]) && (t = t.slice(1));
                  const r = [];
                  for (const e of t) {
                    const t = N(e);
                    t && r.push(t);
                  }
                  return r.join("\n");
                }(d);
                let s = [t, ...n.jsonlLines].filter(e => e.length > 0).join("\n");
                if (s && e && p?.trim()) try {
                  const t = (await e(p)).trim();
                  t && (s = function (e, t) {
                    const r = {
                      type: "metadata",
                      metadata: {
                        overview: t
                      }
                    };
                    return `${JSON.stringify(r)}\n${e}`;
                  }(s, t));
                } catch (e) {
                  console.error("[TranscriptStore] Failed to generate transcript overview:", e);
                }
                s && (await this.writeFile(this.resolveFilePath(r, "jsonl"), O(s)));
              }
              return !0;
            } catch (e) {
              return console.error("[TranscriptStore] Failed to write transcript:", e), !1;
            }
          } catch (e) {
            o.error = e, o.hasError = !0;
          } finally {
            m(o);
          }
        }
        async writeJsonlStreamed(e, t) {
          const {
            filePath: r,
            appendFile: s
          } = t;
          let o = [],
            i = 0,
            a = 0,
            c = 0;
          const l = async () => {
              if (0 === o.length) return;
              const e = `${o.join("\n")}\n`;
              o = [], i = 0, 0 === a ? await this.writeFile(r, e) : await s(r, e), a++, c += e.length;
            },
            u = async e => {
              e && (o.push(e), i += e.length + 1, i >= 1e6 && (await l()));
            };
          let d,
            p = 0;
          const m = await async function (e, t, r, n) {
            const s = {
              hydratedBlobCount: 0,
              hydratedBlobBytes: 0,
              largestHydratedBlobBytes: 0,
              totalDeserializeDurationMs: 0,
              omittedOversizeBlobCount: 0,
              omittedOversizeBlobBytes: 0,
              largestOmittedOversizeBlobBytes: 0
            };
            for (const o of r.summaryArchives) {
              let r;
              try {
                r = await x(e, t, o);
              } catch {
                continue;
              }
              await T(e, t, r, s, {
                skipFailedReads: !0,
                visit: n
              });
            }
            return await T(e, t, r.rootPromptMessagesJson, s, {
              skipFailedReads: !1,
              visit: async e => {
                k(e) && (await n(e));
              }
            }), s;
          }((0, n.OA)(e.ctx), this.blobStore, t.state, async e => {
            "system" !== e.role && (p++, 1 !== p ? (2 === p && d && (I(d, e) || (await u(N(d))), d = void 0), await u(N(e))) : d = e);
          });
          d && (await u(N(d)));
          for (const e of t.terminalLines) await u(e);
          await l(), e.span.setAttribute("streamed", !0), e.span.setAttribute("chunkCount", a), e.span.setAttribute("writtenChars", c), e.span.setAttribute("hydratedBlobCount", m.hydratedBlobCount), e.span.setAttribute("hydratedBlobBytes", m.hydratedBlobBytes), e.span.setAttribute("largestHydratedBlobBytes", m.largestHydratedBlobBytes), e.span.setAttribute("totalDeserializeDurationMs", m.totalDeserializeDurationMs), e.span.setAttribute("omittedOversizeBlobCount", m.omittedOversizeBlobCount), e.span.setAttribute("omittedOversizeBlobBytes", m.omittedOversizeBlobBytes), e.span.setAttribute("largestOmittedOversizeBlobBytes", m.largestOmittedOversizeBlobBytes);
        }
        async writeFromStateIncremental(e, t, r, s, o = {}) {
          const i = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            const a = t.rootPromptMessagesJson.length,
              c = D(o),
              l = c.jsonlLines.length > 0;
            if (a === s && !l && !o.overviewFactory) return a;
            const u = this.options.appendFile;
            if (!(u && this.options.writeJsonl && !this.options.writeText && !this.options.writeJson && s > 0 && a >= s && (a > s || l) && !o.overviewFactory)) {
              return (await this.writeFromStateFull(e, t, r, o)) ? a : 0;
            }
            const d = p(i, (0, n.VI)(e.withName("writeFromStateIncremental")), !1);
            if (a === s && l) try {
              return await u(this.resolveFilePath(r, "jsonl"), O(c.jsonlLines.join("\n"))), a;
            } catch (n) {
              if (console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", n), !this.options.fallbackToFullWriteOnIncrementalFailure) return 0;
              return (await this.writeFromStateFull(e, t, r, o)) ? a : 0;
            }
            try {
              const e = t.rootPromptMessagesJson.slice(s),
                n = await C(d.ctx, this.blobStore, e);
              d.span.setAttribute("hydratedBlobCount", n.hydratedBlobCount), d.span.setAttribute("hydratedBlobBytes", n.hydratedBlobBytes), d.span.setAttribute("largestHydratedBlobBytes", n.largestHydratedBlobBytes), d.span.setAttribute("totalDeserializeDurationMs", n.totalDeserializeDurationMs), d.span.setAttribute("omittedOversizeBlobCount", n.omittedOversizeBlobCount), d.span.setAttribute("omittedOversizeBlobBytes", n.omittedOversizeBlobBytes), d.span.setAttribute("largestOmittedOversizeBlobBytes", n.largestOmittedOversizeBlobBytes);
              const o = [];
              for (const e of n.messages) {
                const t = N(e);
                t && o.push(t);
              }
              if (o.push(...c.jsonlLines), o.length > 0) {
                const e = O(o.join("\n"));
                await u(this.resolveFilePath(r, "jsonl"), e);
              }
              return a;
            } catch (n) {
              if (console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", n), !this.options.fallbackToFullWriteOnIncrementalFailure) return 0;
              return (await this.writeFromStateFull(e, t, r, o)) ? a : 0;
            }
          } catch (e) {
            i.error = e, i.hasError = !0;
          } finally {
            m(i);
          }
        }
      }
    }