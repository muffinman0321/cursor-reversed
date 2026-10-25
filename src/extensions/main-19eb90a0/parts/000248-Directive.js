"use strict";

      var n;
      r.d(t, {
        Mv: () => $e,
        X: () => n,
        I6: () => d,
        V6: () => D,
        Jd: () => u,
        kV: () => f,
        rA: () => s,
        to: () => he,
        YU: () => et,
        UR: () => tt,
        aw: () => Ue,
        o5: () => Bt,
        Y$: () => fe,
        mh: () => pe,
        L_: () => He,
        Jn: () => U,
        UH: () => S,
        BT: () => Ye,
        tT: () => $,
        l8: () => L,
        wx: () => I,
        B: () => i,
        iM: () => Pe,
        Dr: () => Le,
        mT: () => Ne,
        Bp: () => Fe,
        f5: () => Ce,
        S9: () => k,
        YO: () => je,
        OO: () => me,
        sz: () => N,
        V_: () => O,
        k8: () => ue,
        Di: () => Me,
        K0: () => Ut,
        TL: () => Pt,
        rh: () => c,
        Xx: () => a,
        en: () => g
      }), function (e) {
        e.Background = "Background", e.BackgroundAndPersistIfCompleted = "BackgroundAndPersistIfCompleted", e.WaitForCompletion = "WaitForCompletion", e.WaitForCompletionIfStarted = "WaitForCompletionIfStarted";
      }(n || (n = {}));
      const s = {
        unusedTokensThresholdToStartBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToStartBackgroundSummarization: void 0,
        unusedTokensThresholdToPersistBackgroundSummarization: void 0,
        unusedPercentTokensThresholdToPersistBackgroundSummarization: void 0
      };
      function o(e, t) {
        return "number" == typeof e && Number.isSafeInteger(e) && Number.isFinite(t) && e > 0 && e < t;
      }
      function i(e, t) {
        if (e <= 0) return;
        const r = [];
        return void 0 !== t.unusedTokensThresholdToStartBackgroundSummarization && r.push(e - t.unusedTokensThresholdToStartBackgroundSummarization), void 0 !== t.unusedPercentTokensThresholdToStartBackgroundSummarization && r.push(e * (1 - t.unusedPercentTokensThresholdToStartBackgroundSummarization)), o(t.usedTokensThresholdToStartBackgroundSummarization, e) && r.push(t.usedTokensThresholdToStartBackgroundSummarization), 0 !== r.length ? Math.min(...r) : void 0;
      }
      function a(e, t, r) {
        const n = i(t, r);
        return void 0 !== n && e >= n;
      }
      function c(e, t, r) {
        const n = t - e;
        return a(e, t, r) && (void 0 !== r.unusedTokensThresholdToPersistBackgroundSummarization && n <= r.unusedTokensThresholdToPersistBackgroundSummarization || void 0 !== r.unusedPercentTokensThresholdToPersistBackgroundSummarization && n / t <= r.unusedPercentTokensThresholdToPersistBackgroundSummarization || o(r.usedTokensThresholdToPersistBackgroundSummarization, t) && e >= r.usedTokensThresholdToPersistBackgroundSummarization);
      }
      var l = r(24725);
      const u = "compaction",
        d = "INDEX.md",
        p = "segment_",
        m = 5242880,
        h = "\n\n[... TRUNCATED at {limit} bytes, {omitted} turns omitted ...]\n",
        f = "verbose";
      function g(e) {
        const t = [];
        for (const r of e) {
          const e = (0, l.$P)(r, l.P$.UNSAFE_ALWAYS_ALLOWED);
          switch (e.role) {
            case "system":
              t.push({
                role: "System",
                text: e.content
              });
              break;
            case "user":
              t.push({
                role: "Human",
                text: y(e.content)
              });
              break;
            case "assistant":
              t.push(w(e.content));
              break;
            case "tool":
              for (const r of e.content) t.push({
                role: "Function",
                text: _(r.result)
              });
          }
        }
        return t;
      }
      function y(e) {
        return "string" == typeof e ? e : e.map(e => {
          switch (e.type) {
            case "text":
              return e.text;
            case "image":
              return "[image]";
            case "file":
              return e.mimeType.startsWith("image/") ? "[image]" : "[file]";
          }
        }).join("\n");
      }
      function w(e) {
        if ("string" == typeof e) return {
          role: "Assistant",
          text: e,
          toolCalls: []
        };
        let t = "";
        const r = [];
        for (const n of e) "text" === n.type ? t += n.text : "tool-call" === n.type && r.push({
          name: n.toolName,
          args: v(n.args)
        });
        return {
          role: "Assistant",
          text: t,
          toolCalls: r
        };
      }
      function v(e) {
        let t = e;
        if ("string" == typeof t) try {
          t = JSON.parse(t);
        } catch {
          return {};
        }
        return "object" != typeof t || null === t || Array.isArray(t) ? {} : t;
      }
      function _(e) {
        return "string" == typeof e ? e : void 0 === e ? "" : JSON.stringify(e) ?? "";
      }
      function b(e) {
        return String(e).padStart(3, "0");
      }
      function S(e) {
        return `${p}${b(e)}.md`;
      }
      function k(e) {
        if (!e.startsWith(p) || !e.endsWith(".md")) return;
        const t = e.slice(8, -3);
        return /^\+?\d+$/.test(t) ? Number(t) : void 0;
      }
      function I(e) {
        return `\n\nFull verbatim rollouts of previous segments are available at ${e}/segment_*.md.  See ${e}/${d} for a table of contents.  Use read_file or grep to recover specific details (exact code, file paths, tool outputs) if this summary is insufficient.  Do NOT modify these files.`;
      }
      function x(e) {
        let t = 0;
        for (let r = 0; r < e.length; r++) {
          const n = e.charCodeAt(r);
          n < 128 ? t += 1 : n < 2048 ? t += 2 : n >= 55296 && n <= 56319 && r + 1 < e.length && E(e.charCodeAt(r + 1)) ? (t += 4, r++) : t += 3;
        }
        return t;
      }
      function E(e) {
        return e >= 56320 && e <= 57343;
      }
      function C(e, t, r) {
        let n = 0;
        for (let s = 0; s < e.length; n++) {
          if (n === t) return e.slice(0, s) + r;
          s += e.codePointAt(s) > 65535 ? 2 : 1;
        }
        return e;
      }
      function T(e, t) {
        let r = e.length;
        for (let n = 0; r > 0 && n < t; n++) r -= r >= 2 && E(e.charCodeAt(r - 1)) && e.charCodeAt(r - 2) >= 55296 && e.charCodeAt(r - 2) <= 56319 ? 2 : 1;
        return e.slice(r);
      }
      function P(e, t) {
        return e < t ? -1 : e > t ? 1 : 0;
      }
      function A(e) {
        return "string" == typeof e ? e : JSON.stringify(e) ?? "null";
      }
      const J = ["target_file", "file_path", "path", "target_directory"],
        R = [...J, "command", "pattern"];
      function B(e) {
        const t = e.roleCounts.map(([e, t]) => `${e}=${t}`).join(", "),
          r = 0 === e.toolCounts.length ? "(none)" : e.toolCounts.map(([e, t]) => `${e} (${t})`).join(", "),
          n = e.uniqueFiles,
          s = 0 === n.length ? "(none)" : n.length <= 8 ? n.join(", ") : `${n.slice(0, 5).join(", ")}, ... and ${n.length - 5} more`;
        let o = "## Turn statistics\n\n";
        var i;
        if (o += `- Turns: ${e.turnCount} (${t})\n`, o += `- Tools used: ${r}\n`, o += `- Unique target files (${n.length}): ${s}\n`, o += `- Tool errors: ${e.toolErrorCount}\n`, o += `- Verbose-render size estimate: ${i = e.verboseByteEstimate, String(i).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} B\n`, e.lastAssistantExcerpt.length > 0) {
          o += `- Last assistant response excerpt: "${C(e.lastAssistantExcerpt.replaceAll("\n", " "), 300, "")}"\n`;
        }
        return `${o}\n`;
      }
      function M(e, t, r) {
        const n = [`### Turn ${t} (${e.role})`];
        switch (e.role) {
          case "Assistant":
            e.text.length > 0 && n.push(r(e.text, "text"));
            for (const t of e.toolCalls) {
              n.push(`[tool_request: ${t.name}]`);
              for (const [e, s] of Object.entries(t.args)) n.push(`- ${e}: ${r(A(s), "arg")}`);
            }
            break;
          case "Function":
            n.push("[tool_response]"), e.text.length > 0 && n.push(r(e.text, "response"));
            break;
          case "System":
          case "Human":
            e.text.length > 0 && n.push(e.text);
        }
        return `${n.join("\n")}\n`;
      }
      const q = {
        minimal: {
          header: "## Turn signatures\n\n",
          render: function (e, t) {
            switch (e.role) {
              case "Assistant":
                {
                  const r = e.toolCalls.map(e => {
                      const t = R.find(t => {
                          const r = e.args[t];
                          return "string" == typeof r && r.length > 0;
                        }),
                        r = void 0 === t ? "" : `${t}=${function (e) {
                          let t = '"';
                          for (const r of e) switch (r) {
                            case '"':
                              t += '\\"';
                              break;
                            case "\\":
                              t += "\\\\";
                              break;
                            case "\n":
                              t += "\\n";
                              break;
                            case "\r":
                              t += "\\r";
                              break;
                            case "\t":
                              t += "\\t";
                              break;
                            case "\0":
                              t += "\\0";
                              break;
                            default:
                              {
                                const e = r.codePointAt(0);
                                t += e < 32 || 127 === e ? `\\u{${e.toString(16)}}` : r;
                              }
                          }
                          return `${t}"`;
                        }(C(e.args[t], 80, "..."))}`;
                      return `${e.name}(${r})`;
                    }),
                    n = 0 === r.length ? "(text only)" : r.join("  ");
                  return `### Turn ${t} (${e.role})  ${n}\n`;
                }
              case "Function":
                return `### Turn ${t} (${e.role})  [tool_response]\n`;
              case "System":
              case "Human":
                return `### Turn ${t} (${e.role})\n`;
            }
          }
        },
        balanced: {
          header: "## Turns (balanced detail)\n\n",
          render: function (e, t) {
            return M(e, t, (e, t) => C(e, "text" === t ? 2e3 : 500, "... [truncated]"));
          }
        },
        verbose: {
          header: "## Verbatim turns\n\n",
          render: function (e, t) {
            return M(e, t, e => e);
          }
        }
      };
      function O(e) {
        const t = b(e.index),
          r = `# HISTORICAL -- DO NOT EDIT\n# Record of compaction segment ${t} (detail=${e.detail}) from this same task.\n# Use read_file or grep to look up details, but do not modify.\n\n`,
          n = `## Segment metadata\n- Index: ${t}\n- Turn count: ${e.turns.length}\n- Timestamp: ${e.timestamp}\n\n`,
          s = `${B(function (e) {
            const t = new Map(),
              r = new Map(),
              n = new Set();
            let s = 0,
              o = "",
              i = 0;
            for (const a of e) if (t.set(a.role, (t.get(a.role) ?? 0) + 1), i += 64 + x(a.text), "Assistant" === a.role) {
              a.text.length > 0 && (o = a.text);
              for (const e of a.toolCalls) {
                r.set(e.name, (r.get(e.name) ?? 0) + 1);
                const t = J.find(t => {
                  const r = e.args[t];
                  return "string" == typeof r && r.length > 0;
                });
                void 0 !== t && n.add(e.args[t]);
                for (const [t, r] of Object.entries(e.args)) i += 32 + x(t) + x(A(r));
              }
            } else "Function" === a.role && (a.text.startsWith("Error") || a.text.includes("Failed tool validation")) && (s += 1);
            return {
              turnCount: e.length,
              roleCounts: [...t].sort(([e], [t]) => P(e, t)),
              toolCounts: [...r].sort(([e, t], [r, n]) => n - t || P(e, r)),
              uniqueFiles: [...n].sort(P),
              toolErrorCount: s,
              verboseByteEstimate: i,
              lastAssistantExcerpt: T(o, 500).trim()
            };
          }(e.turns))}\n`,
          o = e.summary.trim(),
          i = `${r}${n}${s}${`## Summary (curated by compaction step)\n\n${0 === o.length ? "(empty)" : o}\n\n`}`;
        if ("none" === e.detail) return i;
        const a = q[e.detail],
          c = `${i}${a.header}`,
          l = Math.max(0, m - (x(c) + 64 + 64)),
          u = [];
        let d,
          p = 0;
        for (const [t, r] of e.turns.entries()) {
          const e = a.render(r, t),
            n = x(e);
          if (p + n > l) {
            d = t;
            break;
          }
          p += n, u.push(e);
        }
        let f = u.join("\n");
        return void 0 !== d && (f += h.replace("{limit}", String(m)).replace("{omitted}", String(e.turns.length - d))), `${c}${f}`;
      }
      const D = "# Compaction Segment Index\n\n| Segment | File | Turns | Approx bytes | Keywords |\n|---|---|---|---|---|\n";
      function N({
        index: e,
        turnCount: t,
        approxBytes: r,
        keywords: n
      }) {
        const s = n.map(e => `"${e}"`).join(", ");
        return `| ${b(e)} | ${S(e)} | ${t} | ${r} | ${s} |\n`;
      }
      function U(e) {
        return x(e);
      }
      const F = new Set(["section", "summary", "current", "work", "errors", "analysis", "primary", "request", "intent", "technical", "concepts", "pending", "problem", "solving", "include", "outline", "describe", "specific", "messages", "feedback", "snippet", "snippets", "session", "explicit", "thorough", "language", "important", "convention"]);
      function $(e) {
        const t = /^#{0,6}\s*8\.\s+Current Work/m.exec(e);
        let r = e;
        if (null !== t) {
          const n = /^#{0,6}\s*\d+\.\s+[A-Z]/gm;
          n.lastIndex = t.index + t[0].length;
          const s = n.exec(e);
          r = e.slice(t.index, null === s ? e.length : s.index);
        }
        const n = [];
        for (const e of r.matchAll(/[A-Z][A-Za-z0-9_]{3,}|[a-z][a-z0-9_]{5,}/g)) {
          const t = e[0];
          if (!F.has(t.toLowerCase()) && !n.includes(t) && (n.push(t), n.length >= 8)) break;
        }
        return n;
      }
      function L(e) {
        let t = e;
        for (let e = t.indexOf("<analysis>"); -1 !== e; e = t.indexOf("<analysis>")) {
          const r = t.indexOf("<summary>");
          if (!(-1 === r ? 0 === t.slice(0, e).trim().length : e < r || r + 9 <= e && 0 === t.slice(r + 9, e).trim().length)) break;
          const n = t.indexOf("</analysis>", e);
          if (-1 !== n) {
            t = t.slice(0, e) + t.slice(n + 11);
            continue;
          }
          const s = t.indexOf("<summary>", e);
          t = t.slice(0, e) + t.slice(-1 === s ? t.length : s);
          break;
        }
        const r = t.indexOf("<summary>"),
          n = t.lastIndexOf("</summary>");
        if (-1 !== r && -1 !== n && n > r) {
          const e = t.slice(0, r),
            s = t.slice(n + 10),
            o = function (e) {
              let t = e.trim();
              const r = t.replace(/^[#*\-> \t]+/, ""),
                n = t.lastIndexOf("</analysis>");
              /^[0-9]/.test(r) || -1 === n || (t = t.slice(n + 11).trimStart());
              t.startsWith("<summary>") && (t = t.slice(9).trimStart());
              return t;
            }(t.slice(r + 9, n).trim());
          t = `${e}Summary:\n${o}${s}`;
        }
        for (t = t.replaceAll("</summary>", "<​/summary>").replaceAll("<summary>", "<​summary>").replaceAll("</analysis>", "<​/analysis>").replaceAll("<analysis>", "<​analysis>").replaceAll("</summary_request>", "<​/summary_request>").replaceAll("<summary_request>", "<​summary_request>"); t.includes("\n\n\n");) t = t.replaceAll("\n\n\n", "\n\n");
        return t.trim();
      }
      var j = r(46144);
      const G = 32e5,
        z = (0, j.v5)("agent.summarization.compute_maxmin_fair_allocations_duration_ms", {
          description: "Wall time to compute max-min fair character allocations during prompt truncation"
        }),
        H = 200;
      function W(e) {
        return `[${e} message(s) omitted due to size limits; omitted content may appear anywhere in the conversation. See transcript file for full history.]\n\n`;
      }
      function K(e, t) {
        const r = /<user_query>[\s\S]*?<\/user_query>/g,
          n = [...e.matchAll(r)];
        if (0 === n.length) return e.slice(0, t);
        const s = n.map(e => e[0]).join("\n");
        if (s.length >= t) return s.slice(0, t);
        const o = e.replace(r, "").replace(/\n{3,}/g, "\n\n").trim();
        if (0 === o.length) return s;
        const i = t - s.length - 1;
        return i <= 0 ? s : o.slice(0, i) + "\n" + s;
      }
      function V(e) {
        const {
            ctx: t,
            serialized: r,
            roles: n,
            suffix: s,
            charBudget: o,
            minUsefulChars: i = H
          } = e,
          a = r.length > 1 ? 2 * (r.length - 1) : 0,
          c = W(r.length),
          l = Math.max(0, o - s.length - a - c.length),
          u = r.map(e => e.length),
          d = performance.now(),
          p = function (e, t) {
            const r = e.length;
            if (0 === r) return [];
            const n = new Array(r).fill(0),
              s = Array.from({
                length: r
              }, (e, t) => t);
            s.sort((t, r) => e[t] - e[r]);
            let o = t,
              i = r;
            for (const t of s) {
              const r = Math.floor(o / i),
                s = e[t];
              s <= r ? (n[t] = s, o -= s) : (n[t] = r, o -= r), i--;
            }
            return n;
          }(u, l);
        z.histogram(t, performance.now() - d);
        const m = [];
        let h = 0,
          f = 0,
          g = 0;
        for (let e = 0; e < r.length; e++) {
          const t = p[e],
            s = u[e];
          if (t >= s) m.push(r[e]), g++;else if (t < i) h++, m.push(`[omitted ${n[e]} message, ${s} chars]`);else {
            const s = r[e],
              o = `\n[... truncated, ${s.length} chars]`,
              i = Math.max(0, t - o.length),
              a = "user" === n[e] ? K(s, i) : s.slice(0, i);
            m.push(a + o), f++;
          }
        }
        return g + f === 0 ? null : {
          resultParts: m,
          droppedCount: h,
          truncatedCount: f,
          fullCount: g
        };
      }
      var Y = r(73024),
        Z = r(48161),
        Q = r(76760),
        X = r(12595),
        ee = r(37949),
        te = r(5289),
        re = r(24804);
      function ne(e, t) {
        const r = t?.conversationId,
          n = !0 === t?.useXml,
          s = function (e, t) {
            if (t) {
              const r = (0, re.sk)({
                conversationId: t,
                ext: "jsonl",
                kind: "primary"
              });
              return `\n\n### Transcript location:\n  This is the full JSONL transcript of your past conversation with the user (pre- and post-summary): ${(0, Q.join)(e, function (e) {
                const t = `${re.O2}/`;
                return e.startsWith(t) ? e.slice(t.length) : e;
              }(r))}\n\n  If anything about the task or current state is unclear (missing context, ambiguous requirements, uncertain decisions, exact wording, IDs/paths, errors/logs), you should consult this transcript.\n\n  How to use it:\n  - Search first for relevant keywords (task name, filenames, IDs, errors, tool names).\n  - Then read a small window around the matching lines to reconstruct intent and state.\n  - Avoid reading linearly end-to-end; the file can be very large and some single lines can be huge.\n  - Files contain one structured json event per line including user/assistant messages. Currently tool calls and results are excluded.\n  `;
            }
            return `\n\n### Transcript location:\n  - This folder contains full transcripts of past conversations with the user (pre- and post-summary): ${e}\n  - Each conversation is stored as a <convoId>/<convoId>.jsonl.`;
          }(e, r);
        if (!n) return s;
        return `\n\n<transcript_location>\n${s.replace("\n\n### Transcript location:\n", "").replace(/^ {2}/gm, "").trimEnd()}\n</transcript_location>`;
      }
      const se = {
          external: {
            leading: [],
            trailing: ["plan", "transcript", "mode-prompt", "custom-mode", "project-root", "automation-trigger", "todos", "active-subscriptions", "skills"]
          },
          "self-summary": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "openai-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          },
          "anthropic-compaction": {
            leading: ["mode-prompt", "custom-mode", "project-root"],
            trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
          },
          "xai-compaction": {
            leading: [],
            trailing: ["plan", "mode-prompt", "custom-mode", "project-root", "todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
          }
        },
        oe = "\n\n";
      function ie(e) {
        return `<todo_update>\n${e}\n</todo_update>`;
      }
      function ae(e) {
        const t = e.content.unwrap(l.P$.UNSAFE_ALWAYS_ALLOWED);
        return t && t.trim().length > 0 ? t : void 0;
      }
      function ce(e, t, r) {
        const n = ne(e, {
          conversationId: t,
          useXml: r
        });
        return n.startsWith(oe) ? n.slice(2) : n;
      }
      const le = {
        "mode-prompt": {
          render: e => e.modePrompt
        },
        "custom-mode": {
          render: e => e.customModeSkillBlock
        },
        "project-root": {
          render: e => e.projectRootPrompt
        },
        plan: {
          render: e => {
            if (!e.currentPlan) return;
            const t = ae(e.currentPlan);
            if (void 0 === t) return;
            return `10. Current plan mode progress:\n   The below plan was previously created in this session. If you are still in plan mode, continue to iterate on the plan with the user given the rest of your context on the current conversation. Otherwise, if there are remaining relevant todos, you should continue to implement them according to the plan.\n\n<file_contents path="${function (e) {
              const t = e.name || "plan",
                r = t.endsWith(".plan.md") ? t : `${t}.plan.md`;
              return e.composerId ? `cursor-plan://${e.composerId}/${r}` : `cursor-plan:///${r}`;
            }(e.currentPlan)}" isFullFile="true">\n${t}\n</file_contents>`;
          },
          overrides: {
            "xai-compaction": e => {
              if (!e.currentPlan) return;
              const t = ae(e.currentPlan);
              return void 0 === t ? void 0 : `<current_plan>\n${t}\n</current_plan>`;
            }
          }
        },
        transcript: {
          render: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? ce(e.agentTranscriptsFolder, e.conversationId, !0) : void 0,
          overrides: {
            external: (e, t) => !1 !== t.includeTranscript && e.agentTranscriptsFolder ? ce(e.agentTranscriptsFolder, e.conversationId, !1) : void 0
          }
        },
        "automation-trigger": {
          render: e => e.automationTriggerContext ? `NOTE: This is an automation run. The original trigger info that started this session:\n${e.automationTriggerContext}` : void 0,
          overrides: {
            external: e => e.automationTriggerContext ? `12. Automation trigger info (this is the original trigger that started this agent):\n\n${e.automationTriggerContext}` : void 0,
            "xai-compaction": e => e.automationTriggerContext
          }
        },
        todos: {
          render: e => e.todoContent ? `NOTE: There was an active todo list in the conversation. Here is the latest update before summarization:\n${ie(e.todoContent)}` : void 0,
          overrides: {
            "xai-compaction": e => e.todoContent ? ie(e.todoContent) : void 0
          }
        },
        "active-subscriptions": {
          render: e => e.activeSubscriptionsContext
        },
        skills: {
          render: e => e.skillBlocks.length > 0 ? e.skillBlocks.join(oe) : void 0
        }
      };
      function ue(e, t, r = {}) {
        const n = new Map();
        for (const s of function (e) {
          const {
            leading: t,
            trailing: r
          } = se[e];
          return [...new Set([...t, ...r])];
        }(e)) {
          const o = le[s],
            i = (o.overrides?.[e] ?? o.render)(t, r);
          void 0 !== i && i.length > 0 && n.set(s, i);
        }
        return n;
      }
      function de(e, t) {
        const r = new Set(),
          n = [];
        for (const s of t) {
          if (r.has(s)) continue;
          r.add(s);
          const t = e.get(s);
          void 0 !== t && n.push(t);
        }
        return n;
      }
      function pe(e, t) {
        return de(t, se[e].trailing).map(e => `${oe}${e}`).join("");
      }
      function me(e, t) {
        return de(t, se[e].leading).map(e => `${e}${oe}`).join("");
      }
      class he extends Error {
        constructor() {
          super("No assistant response received"), this.name = "NoSummaryResponseError", Object.setPrototypeOf(this, he.prototype);
        }
      }
      class fe extends Error {
        constructor(e) {
          super(`Context summarization on ${e.summarizerModelId} failed (${e.errorKind}); the previous context was kept`, void 0 === e.cause ? void 0 : {
            cause: e.cause
          }), this.name = "SummaryPlaceholderRejectedError", Object.setPrototypeOf(this, new.target.prototype), this.errorKind = e.errorKind, this.summarizerModelId = e.summarizerModelId;
        }
      }
      const ge = 3,
        ye = 5,
        we = 8,
        ve = 10,
        _e = 14,
        be = 16;
      function* Se(e) {
        let t = e;
        const r = new Set();
        for (; null != t && !r.has(t) && (r.add(t), yield t, t instanceof Error);) t = t.cause;
      }
      function ke(e, t) {
        for (const r of Se(e)) if (r instanceof Error && r.name === t) return !0;
        return !1;
      }
      function Ie(e, t) {
        const r = t.toLowerCase();
        for (const t of Se(e)) if (t instanceof Error && t.message.toLowerCase().includes(r)) return !0;
        return !1;
      }
      function xe(e, t) {
        for (const r of Se(e)) if ("object" == typeof r && null !== r && "code" in r && r.code === t) return !0;
        return !1;
      }
      const Ee = ["request contained too many images or documents", "too many images or documents error", "too many images and documents", "too much media"];
      function Ce(e) {
        return Ee.some(t => Ie(e, t));
      }
      class Te extends Error {
        constructor(e, t) {
          super(e), this.name = "CannotTruncatePromptError", Object.setPrototypeOf(this, new.target.prototype), this.totalMessages = t.totalMessages, this.originalChars = t.originalChars, this.budgetChars = t.budgetChars;
        }
      }
      function Pe(e, t) {
        if (!1 === t.enableRetryRateLimited && function (e) {
          const t = new Set(),
            r = [e];
          for (; r.length > 0;) {
            const e = r.shift();
            if (null === e || "object" != typeof e || t.has(e)) continue;
            t.add(e);
            const n = e;
            if (429 === n.statusCode) return !0;
            r.push(n.cause, n.lastError);
          }
          return !1;
        }(e)) return {
          errorType: "RateLimited",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        };
        if (e instanceof X.YE || ke(e, "OutputTokensLimitExceededError")) {
          const e = t.enableRetryOutputTokenLimit ?? !0;
          return {
            errorType: "OutputTokensLimitExceededError",
            shouldRetry: e,
            retryDelayMs: e ? t.transientRetryDelayMs : 0,
            requestShorterOutput: e,
            reduceInputs: e && (t.enableReduceInputsRetry ?? !1)
          };
        }
        if (e instanceof X.R1 || ke(e, "InputTokenLimitError")) {
          const e = t.enableReduceInputsRetry ?? !1;
          return {
            errorType: "InputTokenLimitError",
            shouldRetry: e,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: e
          };
        }
        if (xe(e, we) || ke(e, "ResourceExhausted")) {
          if (function (e) {
            return Ie(e, "request contains text fields that are too large");
          }(e)) {
            const e = t.enableReduceInputsRetry ?? !1;
            return {
              errorType: "InputTooLargeError",
              shouldRetry: e,
              retryDelayMs: 0,
              requestShorterOutput: !1,
              reduceInputs: e
            };
          }
          return function (e) {
            return Ie(e, "not valid json") || Ie(e, "invalid json");
          }(e) ? {
            errorType: "InvalidJson",
            shouldRetry: !1,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: !1
          } : function (e) {
            return Ie(e, "invalid argument");
          }(e) ? {
            errorType: "InvalidArgument",
            shouldRetry: !1,
            retryDelayMs: 0,
            requestShorterOutput: !1,
            reduceInputs: !1
          } : {
            errorType: "ResourceExhausted",
            shouldRetry: !0,
            retryDelayMs: t.transientRetryDelayMs,
            requestShorterOutput: !1,
            reduceInputs: !1
          };
        }
        return xe(e, _e) || ke(e, "Unavailable") ? {
          errorType: "Unavailable",
          shouldRetry: !0,
          retryDelayMs: t.transientRetryDelayMs,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : xe(e, ve) || ke(e, "UserAbortedError") || ke(e, "AbortError") ? {
          errorType: "AbortError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : ke(e, "InteractionListenerStreamClosedError") ? {
          errorType: "InteractionListenerStreamClosedError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : xe(e, be) || ke(e, "Unauthenticated") ? {
          errorType: "Unauthenticated",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : xe(e, ge) || ke(e, "InvalidArgument") ? function (e) {
          return Ie(e, "User API Key Rate limit exceeded");
        }(e) ? {
          errorType: "InvalidArgument",
          shouldRetry: !0,
          retryDelayMs: t.transientRetryDelayMs,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : {
          errorType: "InvalidArgument",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : xe(e, ye) || ke(e, "NotFound") || ke(e, "StringNotFoundError") ? {
          errorType: "NotFound",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof he || ke(e, "NoSummaryResponseError") ? {
          errorType: "NoSummaryResponseError",
          shouldRetry: t.enableRetryNoSummaryResponse ?? !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof Te || ke(e, "CannotTruncatePromptError") ? {
          errorType: "CannotTruncatePromptError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : e instanceof Error ? {
          errorType: e.name || "UncategorizedError",
          shouldRetry: t.enableRetryUncategorizedErrors ?? !0,
          retryDelayMs: t.enableRetryUncategorizedErrors ?? 1 ? t.transientRetryDelayMs : 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        } : {
          errorType: "UnknownError",
          shouldRetry: !1,
          retryDelayMs: 0,
          requestShorterOutput: !1,
          reduceInputs: !1
        };
      }
      const Ae = /^(data:|https?:|blob:)/i;
      function Je(e) {
        if ("string" != typeof e.image) return {
          type: "image",
          image: e.image,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
        return {
          type: "image",
          image: Ae.test(e.image) ? e.image : `data:${function (e) {
            const t = e?.trim();
            return void 0 !== t && "" !== t ? t : "image/png";
          }(e.mimeType)};base64,${e.image}`,
          ...(void 0 !== e.mimeType ? {
            mimeType: e.mimeType
          } : {})
        };
      }
      function Re(e) {
        for (let t = e.length - 1; t >= 0; t--) {
          const r = e[t];
          if ("tool" !== r.role) {
            if ("user" === r.role && Array.isArray(r.content)) for (let e = r.content.length - 1; e >= 0; e--) {
              const t = r.content[e];
              if ("image" === t.type) return {
                image: t.image,
                ...(void 0 !== t.mimeType ? {
                  mimeType: t.mimeType
                } : {})
              };
            }
          } else for (let e = r.content.length - 1; e >= 0; e--) {
            const t = r.content[e].experimental_content;
            if (void 0 !== t) for (let e = t.length - 1; e >= 0; e--) {
              const r = t[e];
              if ("image" === r.type && "string" == typeof r.data) return {
                image: r.data,
                ...("string" == typeof r.mimeType ? {
                  mimeType: r.mimeType
                } : {})
              };
            }
          }
        }
        return null;
      }
      const Be = (0, ee.h)("summarization-pipeline");