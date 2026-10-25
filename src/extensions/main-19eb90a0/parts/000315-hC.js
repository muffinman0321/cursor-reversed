class hC {
        constructor() {
          this.toolCallCount = 0, this.resultClassificationCounts = new Map();
        }
        getFailedToolCallCount() {
          return Array.from(this.resultClassificationCounts.values()).reduce((e, t) => e + t, 0);
        }
        getUnexpectedToolCallErrorCount() {
          return (this.resultClassificationCounts.get(ir.TIMEOUT) ?? 0) + (this.resultClassificationCounts.get(ir.PROVIDER_ERROR) ?? 0) + (this.resultClassificationCounts.get(ir.BAD_USER_DEVICE_STATE) ?? 0) + (this.resultClassificationCounts.get(ir.OTHER_ERROR) ?? 0);
        }
        hasFailedToolCalls() {
          return this.getFailedToolCallCount() > 0 ? "true" : "false";
        }
        hasUnexpectedToolCallErrors() {
          return this.getUnexpectedToolCallErrorCount() > 0 ? "true" : "false";
        }
      }
      function fC(e) {
        return t => ({
          appendMessages(e) {
            return t.appendMessages(e), this;
          },
          getState: () => t.getState(),
          getMessages: () => t.getMessages(),
          clearMessages() {
            t.clearMessages();
          },
          executeToolStream: (r, n, s, o, i, a, c, l) => t.executeToolStream(r, n, s, o, i, async (t, r, n, s) => {
            if (await a(t, r, n, s), e.toolCallCount++, void 0 !== s) {
              const t = e.resultClassificationCounts.get(s) ?? 0;
              e.resultClassificationCounts.set(s, t + 1);
            }
          }, c, l),
          executeModelStreamOnly: (e, r, n, s, o, i) => t.executeModelStreamOnly(e, r, n, s, o, i),
          stream: (e, r, n, s) => t.stream(e, r, n, s)
        });
      }
      function gC(e, t) {
        return function (e, t) {
          return e.trimEnd().endsWith(t);
        }(e, t) ? e : `${e}\n${t}`;
      }
      function yC(e) {
        for (const t of e) if ("tool" === t.role && Array.isArray(t.content)) for (const e of t.content) {
          if ("tool-result" !== e.type) continue;
          const t = LS(e.toolCallId);
          if (!$S(t)) continue;
          const r = `<tool_call_id>${t}</tool_call_id>`;
          if ("string" == typeof e.result ? e.result = gC(e.result, r) : void 0 !== e.result && null !== e.result || (e.result = r), !Array.isArray(e.experimental_content)) continue;
          let n = !1;
          for (let t = e.experimental_content.length - 1; t >= 0; t--) {
            const s = e.experimental_content[t];
            if ("text" === s?.type) {
              s.text = gC(s.text, r), n = !0;
              break;
            }
          }
          n || e.experimental_content.push({
            type: "text",
            text: r
          });
        }
      }
      function wC(e) {
        return (0, O.$I)(e);
      }
      function vC(e, t) {
        if (0 === t.text.length || e.length >= 4e3) return;
        const {
          carrier: r
        } = t;
        e.push(new ts.mDu({
          id: t.id,
          parentId: t.parentId,
          kind: t.kind,
          label: t.label,
          categoryId: t.categoryId,
          estimatedTokens: Cv(t.text),
          characterCount: t.text.length,
          contentAvailable: "metadata" !== r.kind,
          inlineContent: _C(r, t.text),
          source: "blob" === r.kind ? r.source : void 0
        }));
      }
      function _C(e, t) {
        switch (e.kind) {
          case "blob":
            return e.inlineText ? t : void 0;
          case "inline":
            return t.slice(0, 4e4);
          case "metadata":
            return;
        }
      }
      function bC(e, t) {
        let r = !1;
        for (let n = t; n < e.length; n++) {
          const t = e[n];
          if (r) '"' === t && (r = !1);else if ('"' !== t) {
            if (">" === t) return n;
          } else r = !0;
        }
        return -1;
      }
      function SC(e, t) {
        const r = [],
          n = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
        let s = 0;
        for (; s < e.length;) {
          n.lastIndex = s;
          const o = n.exec(e);
          if (null === o) break;
          const i = o.index,
            a = o[1];
          if (!t(a)) {
            s = i + 1;
            continue;
          }
          const c = bC(e, i + 1 + a.length);
          if (-1 === c) break;
          const l = `</${a}>`,
            u = e.indexOf(l, c + 1);
          if (-1 === u) {
            s = i + 1;
            continue;
          }
          const d = u + l.length;
          r.push({
            start: i,
            end: d,
            tagName: a
          }), s = d;
        }
        return r;
      }
      new Set(["mcp_file_system_server", "mcp_meta_tool_server", "namespace", "dynamic_tool_namespace"]);
      function kC(e, t) {
        return SC(e, e => e === t);
      }
      function IC(e) {
        return function (e) {
          return e.startsWith("mcp_");
        }(e) || function (e) {
          return e.startsWith("dynamic_tool");
        }(e);
      }
      const xC = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"];
      function EC(e) {
        return xC.some(t => t === e) || IC(e);
      }
      const CC = /^-\s+([^:]+?)(?:\s*:.*)?$/;
      function TC(e, t) {
        const r = [];
        let n = 0;
        for (const s of PC(SC(e, t))) s.start > n && r.push({
          start: n,
          end: s.start
        }), n = s.end;
        return n < e.length && r.push({
          start: n,
          end: e.length
        }), r;
      }
      function PC(e) {
        const t = [...e].sort((e, t) => e.start !== t.start ? e.start - t.start : t.end - e.end),
          r = [];
        let n = -1;
        for (const e of t) e.start < n || (r.push(e), n = e.end);
        return r;
      }
      const AC = [{
        id: "system_prompt",
        label: "System prompt"
      }, {
        id: "tools",
        label: "Tool definitions"
      }, {
        id: "rules",
        label: "Rules"
      }, {
        id: "skills",
        label: "Skills"
      }, {
        id: "mcp",
        label: "MCP & dynamic tools"
      }, {
        id: "subagents",
        label: "Subagent definitions"
      }, {
        id: "summarized_conversation",
        label: "Summarized conversation"
      }, {
        id: "conversation",
        label: "Conversation"
      }];
      function JC(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function RC(e) {
        if (null == e) return "";
        if ("string" == typeof e) return e;
        try {
          return JSON.stringify(e) ?? "";
        } catch {
          return "";
        }
      }
      function BC(e, t) {
        const r = function (e) {
          for (let t = 0; t < e.length; t++) {
            const r = e[t];
            if (qC(r)) return void 0 === r ? void 0 : t;
          }
          return;
        }(e);
        for (let n = 0; n < e.length; n++) {
          const s = e[n];
          void 0 !== s && MC(s, n, n === r, t);
        }
      }
      function MC(e, t, r, n) {
        const s = {
            messageIndex: t,
            role: e.role,
            isInitialUserPrompt: r,
            isSummaryCarrier: JC(e),
            visit: n
          },
          {
            content: o
          } = e;
        if ("string" == typeof o) FC(s, {
          contentPath: "content",
          text: o,
          valueKind: "prompt_text",
          toolName: void 0
        });else if (Array.isArray(o)) for (let e = 0; e < o.length; e++) NC(s, o[e], e);
      }
      function qC(e) {
        return void 0 === e || "user" === e.role && !JC(e);
      }
      const OC = [];
      function DC(e, t) {
        const r = e < 256 ? OC[e] ??= new Map() : void 0;
        let n = r?.get(t);
        return void 0 === n && (n = void 0 === t ? `content[${e}]` : `content[${e}].${t}`, r?.set(t, n)), n;
      }
      function NC(e, t, r) {
        if ("string" == typeof t) return void FC(e, {
          contentPath: DC(r),
          text: t,
          valueKind: "prompt_text",
          toolName: void 0
        });
        if ("object" != typeof t || null === t) return;
        const n = t,
          s = "string" == typeof n.toolName ? n.toolName : void 0;
        if ("text" in n) {
          const t = !("type" in n) || "text" === n.type ? "string" == typeof n.text ? "prompt_text" : "message_text" : "reasoning";
          UC(e, r, "text", n.text, t, s);
        }
        "reasoning" in n && UC(e, r, "reasoning", n.reasoning, "reasoning", s), "thinking" in n && UC(e, r, "thinking", n.thinking, "reasoning", s), void 0 !== s && UC(e, r, "toolName", s, "tool_name", s), "args" in n && UC(e, r, "args", n.args, "tool_call", s), "input" in n && UC(e, r, "input", n.input, "tool_call", s), "result" in n ? UC(e, r, "result", n.result, "tool_result", s) : "content" in n && UC(e, r, "content", n.content, "tool_result", s);
      }
      function UC(e, t, r, n, s, o) {
        FC(e, {
          contentPath: DC(t, r),
          text: RC(n),
          valueKind: s,
          toolName: o
        });
      }
      function FC(e, t) {
        const {
          text: r
        } = t;
        if (e.isSummaryCarrier) return void LC(e, t, "summarized_conversation", $C(r), void 0);
        const n = "system" === e.role ? "system_prompt" : "conversation";
        if ("prompt_text" === t.valueKind && "tool" !== e.role) {
          if (e.isInitialUserPrompt) for (const n of function (e) {
            const t = kC(e, "user_info").length > 0;
            return jC.flatMap(r => r.rendersInUserInfo && !t ? [] : kC(e, r.tagName).map(e => ({
              categoryId: r.categoryId,
              ranges: [{
                start: e.start,
                end: e.end
              }],
              tagName: r.tagName
            })));
          }(r)) LC(e, t, n.categoryId, n.ranges, n.tagName);
          for (const n of PC(SC(r, IC))) LC(e, t, "mcp", [{
            start: n.start,
            end: n.end
          }], n.tagName);
          LC(e, t, n, TC(r, e.isInitialUserPrompt ? EC : IC), void 0);
        } else LC(e, t, n, $C(r), void 0);
      }
      function $C(e) {
        return e.length > 0 ? [{
          start: 0,
          end: e.length
        }] : [];
      }
      function LC(e, t, r, n, s) {
        0 !== n.length && e.visit({
          categoryId: r,
          messageIndex: e.messageIndex,
          role: e.role,
          contentPath: t.contentPath,
          text: t.text,
          valueKind: t.valueKind,
          toolName: t.toolName,
          tagName: s,
          ranges: n
        });
      }
      const jC = [{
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
      const GC = AC.map(e => e.id).filter(e => "conversation" !== e);
      function zC(e, t) {
        const r = function (e, t, r) {
            const {
                tools: n,
                subagents: s
              } = function (e, t) {
                const r = t ?? dr(e),
                  n = pr(e, r),
                  s = [],
                  o = [];
                for (let t = 0; t < e.length; t++) {
                  const i = e[t],
                    a = n[t];
                  if (void 0 === i || void 0 === a) continue;
                  const c = KC(i, a.description, r);
                  s.push(VC({
                    ...a,
                    description: c.toolDescription
                  })), c.subagentText.length > 0 && o.push(c.subagentText);
                }
                return {
                  tools: s,
                  subagents: o
                };
              }(t, r),
              o = WC(e);
            return {
              ...o,
              tools: n,
              subagents: [...s, ...o.subagents]
            };
          }(t.messages, t.tools, t.descriptionProps),
          n = sT(r, e => function (e) {
            let t = 0;
            for (const r of e) t += r.length;
            return t;
          }(e));
        !function (e, t) {
          for (const r of AC) iT.histogram(e, nT(t[r.id]), {
            category: r.id
          });
        }(e, r);
        const s = t.previousSnapshot;
        if (void 0 === s || !eT(s)) return function (e, t, r) {
          const n = sT(e, e => nT(e)),
            s = function (e, t) {
              const r = oT(t),
                n = Object.fromEntries(AC.map(e => [e.id, 0]));
              if (0 === r) return n;
              const s = AC.map((t, r) => ({
                  id: t.id,
                  originalIndex: r,
                  weight: Math.max(0, e[t.id] ?? 0)
                })),
                o = s.reduce((e, t) => e + t.weight, 0);
              if (0 === o) return n.conversation = r, n;
              const i = s.map(({
                id: e,
                originalIndex: t,
                weight: n
              }) => {
                const s = n / o * r,
                  i = Math.floor(s);
                return {
                  id: e,
                  originalIndex: t,
                  floored: i,
                  remainder: s - i
                };
              });
              for (const {
                id: e,
                floored: t
              } of i) n[e] = t;
              let a = r - i.reduce((e, t) => e + t.floored, 0);
              const c = [...i].sort((e, t) => t.remainder !== e.remainder ? t.remainder - e.remainder : e.originalIndex - t.originalIndex);
              for (const {
                id: e
              } of c) {
                if (a <= 0) break;
                n[e] += 1, a -= 1;
              }
              return n;
            }(n, r.totalUsedTokens);
          return o = {
            estimatedTokensByCategory: s,
            characterCountsByCategory: t,
            totalUsedTokens: r.totalUsedTokens,
            maxTokens: r.maxTokens
          }, new ts.Dsb({
            totalUsedTokens: oT(o.totalUsedTokens),
            maxTokens: oT(o.maxTokens),
            categories: AC.map(e => new ts.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: o.estimatedTokensByCategory[e.id],
              characterCount: o.characterCountsByCategory[e.id]
            }))
          });
          var o;
        }(r, n, t);
        const o = XC(s),
          i = function (e, t, r) {
            const n = new Map();
            for (const s of GC) n.set(s, YC(e[s], t.get(s), r));
            return n;
          }(n, o, ZC(o)),
          a = tT(i),
          c = oT(t.totalUsedTokens);
        return a > c ? s : rT({
          resolved: i,
          conversationCharCount: n.conversation,
          conversationEstimatedTokens: c - a,
          totalUsedTokens: t.totalUsedTokens,
          maxTokens: t.maxTokens
        });
      }
      function HC(e) {
        let t = oT(e.messagesEstimate);
        const r = XC(e.previousSnapshot);
        if (eT(e.previousSnapshot) && !function (e) {
          let t = 0,
            r = 0;
          for (const n of GC) {
            if ("summarized_conversation" === n) continue;
            const s = e.get(n);
            t += s?.characterCount ?? 0, r += s?.estimatedTokens ?? 0;
          }
          return t > 0 && 0 === r;
        }(r)) {
          const n = ZC(r),
            s = QC(r, n, e.newSummarizedConversationCharCount),
            o = YC(e.newConversationCharCount, r.get("conversation"), n);
          t = tT(s) + o.estimatedTokens;
        }
        const n = oT(e.previousUsedTokens);
        return n > 0 ? Math.min(t, n) : t;
      }
      function WC(e) {
        const t = Object.fromEntries(AC.map(e => [e.id, []]));
        return BC(e, e => {
          t[e.categoryId].push(function (e) {
            const {
                text: t,
                ranges: r
              } = e,
              n = 1 === r.length ? r[0] : void 0;
            if (void 0 !== n) return 0 === n.start && n.end === t.length ? t : t.slice(n.start, n.end);
            let s = "";
            for (const e of r) s += t.slice(e.start, e.end);
            return s;
          }(e));
        }), t;
      }
      function KC(e, t, r) {
        if ("TASK" !== e.toolIdentifier || !("descriptionTokenPartsGenerator" in e)) return {
          toolDescription: t,
          subagentText: ""
        };
        const n = e.descriptionTokenPartsGenerator?.(r).subagentDescriptionText ?? "";
        if (0 === n.length) return {
          toolDescription: t,
          subagentText: ""
        };
        const s = t.lastIndexOf(n);
        return -1 === s ? {
          toolDescription: t,
          subagentText: ""
        } : {
          toolDescription: t.slice(0, s) + t.slice(s + n.length),
          subagentText: n
        };
      }
      function VC(e) {
        return `${e.name} ${e.description} ${JSON.stringify(e.customToolFormat ?? e.parameters)}`;
      }
      function YC(e, t, r) {
        if (0 === e) return {
          characterCount: 0,
          estimatedTokens: 0
        };
        if (void 0 !== t?.characterCount && t.characterCount > 0) {
          if (t.characterCount === e) return {
            characterCount: e,
            estimatedTokens: t.estimatedTokens
          };
          const r = Math.round(t.estimatedTokens * (e / t.characterCount));
          return {
            characterCount: e,
            estimatedTokens: Math.max(0, r)
          };
        }
        return void 0 !== r ? {
          characterCount: e,
          estimatedTokens: Math.max(0, Math.round(e * r))
        } : {
          characterCount: e,
          estimatedTokens: Math.max(0, Math.round(e / 4))
        };
      }
      function ZC(e) {
        let t = 0,
          r = 0;
        for (const n of e.values()) void 0 === n.characterCount || n.characterCount <= 0 || (t += n.characterCount, r += n.estimatedTokens);
        if (0 !== t) return r / t;
      }
      function QC(e, t, r) {
        const n = new Map();
        for (const s of GC) {
          if ("summarized_conversation" === s) {
            n.set(s, YC(r, e.get(s), t));
            continue;
          }
          const o = e.get(s);
          n.set(s, {
            characterCount: o?.characterCount ?? 0,
            estimatedTokens: o?.estimatedTokens ?? 0
          });
        }
        return n;
      }
      function XC(e) {
        const t = new Map();
        if (!e) return t;
        const r = new Set(AC.map(e => e.id));
        for (const n of e.categories) r.has(n.id) && t.set(n.id, n);
        return t;
      }
      function eT(e) {
        return !!e && e.categories.some(e => void 0 !== e.characterCount);
      }
      function tT(e) {
        let t = 0;
        for (const r of GC) t += e.get(r)?.estimatedTokens ?? 0;
        return t;
      }
      function rT(e) {
        const t = new Map(e.resolved);
        return t.set("conversation", {
          characterCount: e.conversationCharCount,
          estimatedTokens: e.conversationEstimatedTokens
        }), new ts.Dsb({
          totalUsedTokens: oT(e.totalUsedTokens),
          maxTokens: oT(e.maxTokens),
          categories: AC.map(e => {
            const r = t.get(e.id) ?? {
              characterCount: 0,
              estimatedTokens: 0
            };
            return new ts.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: r.estimatedTokens,
              characterCount: r.characterCount
            });
          })
        });
      }
      function nT(e) {
        let t = 0;
        for (const r of e) t += Cv(r);
        return t;
      }
      function sT(e, t) {
        const r = {};
        for (const n of AC) r[n.id] = t(e[n.id], n.id);
        return r;
      }
      function oT(e) {
        return Math.max(0, Math.round(e));
      }
      const iT = (0, p.v5)("agent.prompt_token_breakdown.category_estimated_tokens", {
        description: "Raw (pre-apportionment) estimated tokens per category for the prompt-token breakdown visualizer. Tagged with `category` (system_prompt, tools, rules, skills, mcp, subagents, summarized_conversation, conversation).",
        labelNames: ["category"]
      });
      function aT(e) {
        const t = [],
          r = e.descriptionProps ?? dr(e.tools),
          n = pr(e.tools, r);
        for (let s = 0; s < e.tools.length; s++) {
          const o = e.tools[s],
            i = n[s];
          if (void 0 === o || void 0 === i) continue;
          const a = KC(o, i.description, r);
          vC(t, {
            id: `tool:${s}`,
            parentId: KS("tools"),
            kind: "tool_definition",
            label: i.name,
            categoryId: "tools",
            text: VC({
              ...i,
              description: a.toolDescription
            }),
            carrier: {
              kind: "metadata"
            }
          }), a.subagentText.length > 0 && cT(t, {
            toolIndex: s,
            toolName: i.name,
            text: a.subagentText
          });
        }
        return function (e) {
          return new ts.d2k({
            schemaVersion: 2,
            nodes: e
          });
        }(t);
      }
      function cT(e, t) {
        const r = function (e) {
            const t = [];
            let r = 0;
            for (const n of e.split("\n")) {
              const e = n.trim(),
                s = CC.exec(e)?.[1];
              if (void 0 !== s) {
                const o = r + n.length - n.trimStart().length;
                t.push({
                  start: o,
                  end: o + e.length,
                  name: s
                });
              }
              r += n.length + 1;
            }
            return t;
          }(t.text),
          n = KS("subagents");
        if (0 !== r.length) for (const [s, o] of r.entries()) vC(e, {
          id: `tool:${t.toolIndex}:subagent:${s}`,
          parentId: n,
          kind: "subagent_type",
          label: o.name,
          categoryId: "subagents",
          text: t.text.slice(o.start, o.end),
          carrier: {
            kind: "inline"
          }
        });else vC(e, {
          id: `tool:${t.toolIndex}:subagents`,
          parentId: n,
          kind: "subagent_description",
          label: t.toolName,
          categoryId: "subagents",
          text: t.text,
          carrier: {
            kind: "inline"
          }
        });
      }
      var lT = function (e, t, r) {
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
        uT = function (e) {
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
      function dT(e, t, r, n) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = lT(s, (0, d.VI)(e.withName("nextRedactedPromptContextDetails")), !1).ctx,
            i = r.tokenDetails.breakdown,
            a = i ? (0, Ze.$uu)(i, g.P$.UNSAFE_ALWAYS_ALLOWED) : void 0,
            c = zC(o, {
              ...n,
              previousSnapshot: a
            }),
            l = r.getPrivacyMode();
          return {
            breakdown: (0, Ze.O5R)(c, l),
            promptContextUsageTree: !0 === t.featureFlags?.promptContextUsageTree ? (0, Ze.g95)(aT({
              tools: n.tools,
              descriptionProps: n.descriptionProps
            }), l) : void 0
          };
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          uT(s);
        }
      }
      const pT = (0, p.Pu)("skill_catalog_budget.applied", {
          description: "Model invocations that ran the skill-catalog budget pipeline, tagged by which strategy was selected",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        mT = (0, p.v5)("skill_catalog_budget.rendered_tokens", {
          description: "Estimated tokens rendered for the skill catalog after budgeting, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        hT = (0, p.v5)("skill_catalog_budget.uncapped_tokens", {
          description: "Estimated tokens the skill catalog would have rendered with no budget applied, tagged by the strategy that ran",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        fT = (0, p.v5)("skill_catalog_budget.omitted_count", {
          description: "Number of skills omitted from the rendered catalog, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        });
      function gT(e) {
        const {
            ctx: t,
            mcpTools: r,
            requestContext: n,
            messages: s,
            selectedContext: o,
            userInfoDisplayOptions: i,
            readToolName: a,
            invocationId: c,
            agentTokenLimit: l,
            modelInfo: u,
            featureFlags: d,
            stateHandler: p,
            mcpMetaToolServerCount: m,
            messageTokenEstimates: h,
            skillCatalogToolBudget: f
          } = e,
          {
            mcpToolTokens: y,
            mcpToolCount: w
          } = function (e) {
            let t = 0;
            const r = e.length;
            for (const r of e) {
              t += Cv(JSON.stringify({
                name: r.name,
                description: r.description,
                parameters: r.inputSchema
              }));
            }
            return {
              mcpToolTokens: t,
              mcpToolCount: r
            };
          }(r),
          {
            mcpEnabled: v,
            discoveryMode: _,
            serverCount: b
          } = function (e, t) {
            const r = e.mcpMetaToolOptions;
            if (r?.enabled) return {
              mcpEnabled: !0,
              discoveryMode: "meta",
              serverCount: r.mcpDescriptors.length
            };
            if (void 0 !== t && t > 0) return {
              mcpEnabled: !0,
              discoveryMode: "meta",
              serverCount: t
            };
            const n = e.mcpFileSystemOptions;
            if (n?.enabled) return {
              mcpEnabled: !0,
              discoveryMode: "filesystem",
              serverCount: n.mcpDescriptors.length
            };
            return {
              mcpEnabled: !1,
              discoveryMode: "disabled",
              serverCount: 0
            };
          }(n, m),
          {
            ruleTokens: S,
            ruleCount: k
          } = function (e) {
            let t = 0;
            const r = e.requestContext.env?.workspacePaths ?? [],
              {
                globalRules: n,
                agentRequestableRules: s,
                userRules: o
              } = fb(e.rules, r, e.userInfoDisplayOptions?.agentType, !0 === e.userInfoDisplayOptions?.cacheDisableModelInvocation ? {
                cacheDisableModelInvocation: !0
              } : void 0),
              i = [...n, ...s, ...o],
              a = i.length;
            for (const e of i) t += Cv(e.fullPath ?? ""), t += Cv(e.content ?? "");
            return {
              ruleTokens: t,
              ruleCount: a
            };
          }({
            rules: n.rules,
            requestContext: n,
            userInfoDisplayOptions: i
          }),
          {
            availableSkillTokens: I,
            availableSkillCount: x
          } = function (e) {
            const t = void 0 === e.userInfoDisplayOptions?.skillCatalogToolName ? "user_info" : "tool_description",
              r = "user_info" === t ? function (e) {
                const {
                  section: t,
                  skillCount: r,
                  renderedEstimatedTokens: n,
                  uncappedEstimatedTokens: s,
                  omittedSkillCount: o,
                  strategy: i
                } = E_({
                  cursorRules: e.requestContext.rules,
                  agentSkills: e.requestContext.agentSkills,
                  displayOptions: e.userInfoDisplayOptions,
                  env: e.requestContext.env,
                  agentTokenLimit: e.agentTokenLimit,
                  featureFlags: e.featureFlags,
                  modelInfo: e.modelInfo
                }, {
                  readToolName: e.readToolName
                });
                if (void 0 === t || void 0 === i || void 0 === n || void 0 === s) return;
                return {
                  retainedCount: r,
                  omittedCount: o ?? 0,
                  renderedEstimatedTokens: n,
                  uncappedEstimatedTokens: s,
                  strategy: i
                };
              }(e) : e.skillCatalogToolBudget;
            void 0 !== e.stateHandler && (e.stateHandler.lastSkillCatalogBudgetStrategy = r?.strategy);
            if (void 0 === r) return {
              availableSkillTokens: 0,
              availableSkillCount: 0
            };
            return function (e, t) {
              const r = {
                strategy: t.strategy,
                path_aliases: t.pathAliases ? "enabled" : "disabled",
                placement: t.placement
              };
              pT.increment(e, 1, r), mT.histogram(e, t.renderedTokens, r), hT.histogram(e, t.uncappedTokens, r), fT.histogram(e, t.omittedCount, r);
            }(e.ctx, {
              strategy: r.strategy,
              renderedTokens: r.renderedEstimatedTokens,
              uncappedTokens: r.uncappedEstimatedTokens,
              omittedCount: r.omittedCount,
              pathAliases: "user_info" === t && !0 === e.featureFlags?.aliasSkillCatalogPathPrefixes,
              placement: t
            }), {
              availableSkillTokens: r.renderedEstimatedTokens,
              availableSkillCount: r.retainedCount
            };
          }({
            ctx: t,
            requestContext: n,
            userInfoDisplayOptions: i,
            readToolName: a,
            agentTokenLimit: l,
            modelInfo: u,
            featureFlags: d,
            stateHandler: p,
            skillCatalogToolBudget: f
          }),
          {
            manuallyAttachedSkillTokens: E,
            manuallyAttachedSkillCount: C
          } = function (e) {
            if (!e) return {
              manuallyAttachedSkillTokens: 0,
              manuallyAttachedSkillCount: 0
            };
            const t = function (e) {
                const t = e;
                return {
                  selectedSkills: (t.selectedSkills ?? []).map(e => ({
                    fullPath: wT(e.fullPath) ?? "",
                    content: wT(e.content) ?? "",
                    plugin: wT(e.plugin),
                    marketplace: wT(e.marketplace)
                  })),
                  cursorRules: (t.cursorRules ?? []).map(e => ({
                    rule: void 0 === e.rule ? void 0 : {
                      fullPath: wT(e.rule.fullPath),
                      content: wT(e.rule.content)
                    }
                  }))
                };
              }(e),
              {
                selectedSkills: r
              } = mw(t),
              n = _w(r);
            return {
              manuallyAttachedSkillTokens: n ? Cv(n) : 0,
              manuallyAttachedSkillCount: r.length
            };
          }(o),
          {
            conversationHistoryTokens: T,
            conversationHistoryMessageCount: P
          } = function (e, t) {
            let r = 0,
              n = 0;
            for (const s of e) {
              if ("system" === s.role) continue;
              n += 1;
              let e = t?.get(s);
              void 0 === e && (e = vT(s), t?.set(s, e)), r += e;
            }
            return {
              conversationHistoryTokens: r,
              conversationHistoryMessageCount: n
            };
          }(s, h),
          {
            fileAttachmentTokens: A,
            fileAttachmentCount: J
          } = function (e) {
            let t = 0,
              r = 0;
            if (!e) return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
            for (const n of e.codeSelections) t += _T(n.path), t += _T(n.content), r += 1;
            for (const n of e.terminals) t += _T(n.content), t += _T(n.title), r += 1;
            for (const n of e.terminalSelections) t += _T(n.content), t += _T(n.title), r += 1;
            for (const n of e.files) t += _T(n.path), t += _T(n.content), r += 1;
            for (const n of e.folders) {
              if (t += _T(n.path), n.directoryTree) {
                const e = (0, Ze.zqs)(n.directoryTree, g.P$.UNSAFE_ALWAYS_ALLOWED);
                t += Cv(JSON.stringify(e));
              }
              r += 1;
            }
            return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
          }(o);
        !function (e, t) {
          "disabled" !== t.discoveryMode && (Ra.increment(e, 1, {
            mcp_discovery_mode: t.discoveryMode
          }), Ba.histogram(e, t.serverCount, {
            mcp_discovery_mode: t.discoveryMode
          }));
        }(t, {
          discoveryMode: _,
          serverCount: b
        }), function (e, t) {
          if ("disabled" === t.discoveryMode) return;
          const r = {
            mcp_discovery_mode: t.discoveryMode
          };
          Ma.histogram(e, t.toolTokens, r), qa.histogram(e, t.toolCount, r);
        }(t, {
          discoveryMode: _,
          toolCount: w,
          toolTokens: y
        });
        const R = {
          mcpToolTokens: y,
          mcpToolCount: w,
          mcpEnabled: v,
          mcpDiscoveryMode: _,
          mcpServerCount: b,
          ruleTokens: S,
          ruleCount: k,
          availableSkillTokens: I,
          availableSkillCount: x,
          manuallyAttachedSkillTokens: E,
          manuallyAttachedSkillCount: C,
          conversationHistoryTokens: T,
          conversationHistoryMessageCount: P,
          fileAttachmentTokens: A,
          fileAttachmentCount: J,
          invocationId: c
        };
        se(t).trackPromptTokens(t, R);
      }
      function yT(e, t) {
        const r = t?.skillCatalogToolName;
        if (void 0 === r) return;
        const n = e.getStaticTools().find(e => e.name === r);
        return void 0 !== n && "skillCatalogBudget" in n ? n.skillCatalogBudget?.() : void 0;
      }