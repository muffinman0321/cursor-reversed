function wie(e) {
        for (const t of e) if ("tool" === t.role && Array.isArray(t.content)) for (const e of t.content) {
          if ("tool-result" !== e.type) continue;
          const t = $te(e.toolCallId);
          if (!Lte(t)) continue;
          const r = `<tool_call_id>${t}</tool_call_id>`;
          if ("string" == typeof e.result ? e.result = yie(e.result, r) : void 0 !== e.result && null !== e.result || (e.result = r), !Array.isArray(e.experimental_content)) continue;
          let n = !1;
          for (let t = e.experimental_content.length - 1; t >= 0; t--) {
            const s = e.experimental_content[t];
            if ("text" === s?.type) {
              s.text = yie(s.text, r), n = !0;
              break;
            }
          }
          n || e.experimental_content.push({
            type: "text",
            text: r
          });
        }
      }
      function vie(e) {
        return (e => !0 === e.get(dd))(e);
      }
      function _ie(e, t) {
        if (0 === t.text.length || e.length >= 4e3) return;
        const {
          carrier: r
        } = t;
        e.push(new L.mDu({
          id: t.id,
          parentId: t.parentId,
          kind: t.kind,
          label: t.label,
          categoryId: t.categoryId,
          estimatedTokens: C8(t.text),
          characterCount: t.text.length,
          contentAvailable: "metadata" !== r.kind,
          inlineContent: bie(r, t.text),
          source: "blob" === r.kind ? r.source : void 0
        }));
      }
      function bie(e, t) {
        switch (e.kind) {
          case "blob":
            return e.inlineText ? t : void 0;
          case "inline":
            return t.slice(0, 4e4);
          case "metadata":
            return;
        }
      }
      function Sie(e, t) {
        let r = !1;
        for (let n = t; n < e.length; n++) {
          const t = e[n];
          if (r) '"' === t && (r = !1);else if ('"' !== t) {
            if (">" === t) return n;
          } else r = !0;
        }
        return -1;
      }
      function kie(e, t) {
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
          const c = Sie(e, i + 1 + a.length);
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
      function xie(e, t) {
        return kie(e, e => e === t);
      }
      function Eie(e) {
        return function (e) {
          return e.startsWith("mcp_");
        }(e) || function (e) {
          return e.startsWith("dynamic_tool");
        }(e);
      }
      const Iie = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"];
      function Tie(e) {
        return Iie.some(t => t === e) || Eie(e);
      }
      const Cie = /^-\s+([^:]+?)(?:\s*:.*)?$/;
      function Pie(e, t) {
        const r = [];
        let n = 0;
        for (const s of Aie(kie(e, t))) s.start > n && r.push({
          start: n,
          end: s.start
        }), n = s.end;
        return n < e.length && r.push({
          start: n,
          end: e.length
        }), r;
      }
      function Aie(e) {
        const t = [...e].sort((e, t) => e.start !== t.start ? e.start - t.start : t.end - e.end),
          r = [];
        let n = -1;
        for (const e of t) e.start < n || (r.push(e), n = e.end);
        return r;
      }
      const Rie = [{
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
      function Mie(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function Jie(e) {
        if (null == e) return "";
        if ("string" == typeof e) return e;
        try {
          return JSON.stringify(e) ?? "";
        } catch {
          return "";
        }
      }
      function Oie(e, t) {
        const r = function (e) {
          for (let t = 0; t < e.length; t++) {
            const r = e[t];
            if (Die(r)) return void 0 === r ? void 0 : t;
          }
          return;
        }(e);
        for (let n = 0; n < e.length; n++) {
          const s = e[n];
          void 0 !== s && Bie(s, n, n === r, t);
        }
      }
      function Bie(e, t, r, n) {
        const s = {
            messageIndex: t,
            role: e.role,
            isInitialUserPrompt: r,
            isSummaryCarrier: Mie(e),
            visit: n
          },
          {
            content: o
          } = e;
        if ("string" == typeof o) Lie(s, {
          contentPath: "content",
          text: o,
          valueKind: "prompt_text",
          toolName: void 0
        });else if (Array.isArray(o)) for (let e = 0; e < o.length; e++) Fie(s, o[e], e);
      }
      function Die(e) {
        return void 0 === e || "user" === e.role && !Mie(e);
      }
      const qie = [];
      function Nie(e, t) {
        const r = e < 256 ? qie[e] ??= new Map() : void 0;
        let n = r?.get(t);
        return void 0 === n && (n = void 0 === t ? `content[${e}]` : `content[${e}].${t}`, r?.set(t, n)), n;
      }
      function Fie(e, t, r) {
        if ("string" == typeof t) return void Lie(e, {
          contentPath: Nie(r),
          text: t,
          valueKind: "prompt_text",
          toolName: void 0
        });
        if ("object" != typeof t || null === t) return;
        const n = t,
          s = "string" == typeof n.toolName ? n.toolName : void 0;
        if ("text" in n) {
          const t = !("type" in n) || "text" === n.type ? "string" == typeof n.text ? "prompt_text" : "message_text" : "reasoning";
          Uie(e, r, "text", n.text, t, s);
        }
        "reasoning" in n && Uie(e, r, "reasoning", n.reasoning, "reasoning", s), "thinking" in n && Uie(e, r, "thinking", n.thinking, "reasoning", s), void 0 !== s && Uie(e, r, "toolName", s, "tool_name", s), "args" in n && Uie(e, r, "args", n.args, "tool_call", s), "input" in n && Uie(e, r, "input", n.input, "tool_call", s), "result" in n ? Uie(e, r, "result", n.result, "tool_result", s) : "content" in n && Uie(e, r, "content", n.content, "tool_result", s);
      }
      function Uie(e, t, r, n, s, o) {
        Lie(e, {
          contentPath: Nie(t, r),
          text: Jie(n),
          valueKind: s,
          toolName: o
        });
      }
      function Lie(e, t) {
        const {
          text: r
        } = t;
        if (e.isSummaryCarrier) return void jie(e, t, "summarized_conversation", $ie(r), void 0);
        const n = "system" === e.role ? "system_prompt" : "conversation";
        if ("prompt_text" === t.valueKind && "tool" !== e.role) {
          if (e.isInitialUserPrompt) for (const n of function (e) {
            const t = xie(e, "user_info").length > 0;
            return Gie.flatMap(r => r.rendersInUserInfo && !t ? [] : xie(e, r.tagName).map(e => ({
              categoryId: r.categoryId,
              ranges: [{
                start: e.start,
                end: e.end
              }],
              tagName: r.tagName
            })));
          }(r)) jie(e, t, n.categoryId, n.ranges, n.tagName);
          for (const n of Aie(kie(r, Eie))) jie(e, t, "mcp", [{
            start: n.start,
            end: n.end
          }], n.tagName);
          jie(e, t, n, Pie(r, e.isInitialUserPrompt ? Tie : Eie), void 0);
        } else jie(e, t, n, $ie(r), void 0);
      }
      function $ie(e) {
        return e.length > 0 ? [{
          start: 0,
          end: e.length
        }] : [];
      }
      function jie(e, t, r, n, s) {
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
      const Gie = [{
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
      const zie = Rie.map(e => e.id).filter(e => "conversation" !== e);
      function Wie(e, t) {
        const r = function (e, t, r) {
            const {
                tools: n,
                subagents: s
              } = function (e, t) {
                const r = t ?? Az(e),
                  n = Rz(e, r),
                  s = [],
                  o = [];
                for (let t = 0; t < e.length; t++) {
                  const i = e[t],
                    a = n[t];
                  if (void 0 === i || void 0 === a) continue;
                  const c = Vie(i, a.description, r);
                  s.push(Yie({
                    ...a,
                    description: c.toolDescription
                  })), c.subagentText.length > 0 && o.push(c.subagentText);
                }
                return {
                  tools: s,
                  subagents: o
                };
              }(t, r),
              o = Kie(e);
            return {
              ...o,
              tools: n,
              subagents: [...s, ...o.subagents]
            };
          }(t.messages, t.tools, t.descriptionProps),
          n = oae(r, e => function (e) {
            let t = 0;
            for (const r of e) t += r.length;
            return t;
          }(e));
        !function (e, t) {
          for (const r of Rie) aae.histogram(e, sae(t[r.id]), {
            category: r.id
          });
        }(e, r);
        const s = t.previousSnapshot;
        if (void 0 === s || !tae(s)) return function (e, t, r) {
          const n = oae(e, e => sae(e)),
            s = function (e, t) {
              const r = iae(t),
                n = Object.fromEntries(Rie.map(e => [e.id, 0]));
              if (0 === r) return n;
              const s = Rie.map((t, r) => ({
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
          }, new L.Dsb({
            totalUsedTokens: iae(o.totalUsedTokens),
            maxTokens: iae(o.maxTokens),
            categories: Rie.map(e => new L.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: o.estimatedTokensByCategory[e.id],
              characterCount: o.characterCountsByCategory[e.id]
            }))
          });
          var o;
        }(r, n, t);
        const o = eae(s),
          i = function (e, t, r) {
            const n = new Map();
            for (const s of zie) n.set(s, Qie(e[s], t.get(s), r));
            return n;
          }(n, o, Xie(o)),
          a = rae(i),
          c = iae(t.totalUsedTokens);
        return a > c ? s : nae({
          resolved: i,
          conversationCharCount: n.conversation,
          conversationEstimatedTokens: c - a,
          totalUsedTokens: t.totalUsedTokens,
          maxTokens: t.maxTokens
        });
      }
      function Hie(e) {
        let t = iae(e.messagesEstimate);
        const r = eae(e.previousSnapshot);
        if (tae(e.previousSnapshot) && !function (e) {
          let t = 0,
            r = 0;
          for (const n of zie) {
            if ("summarized_conversation" === n) continue;
            const s = e.get(n);
            t += s?.characterCount ?? 0, r += s?.estimatedTokens ?? 0;
          }
          return t > 0 && 0 === r;
        }(r)) {
          const n = Xie(r),
            s = Zie(r, n, e.newSummarizedConversationCharCount),
            o = Qie(e.newConversationCharCount, r.get("conversation"), n);
          t = rae(s) + o.estimatedTokens;
        }
        const n = iae(e.previousUsedTokens);
        return n > 0 ? Math.min(t, n) : t;
      }
      function Kie(e) {
        const t = Object.fromEntries(Rie.map(e => [e.id, []]));
        return Oie(e, e => {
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
      function Vie(e, t, r) {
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
      function Yie(e) {
        return `${e.name} ${e.description} ${JSON.stringify(e.customToolFormat ?? e.parameters)}`;
      }
      function Qie(e, t, r) {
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
      function Xie(e) {
        let t = 0,
          r = 0;
        for (const n of e.values()) void 0 === n.characterCount || n.characterCount <= 0 || (t += n.characterCount, r += n.estimatedTokens);
        if (0 !== t) return r / t;
      }
      function Zie(e, t, r) {
        const n = new Map();
        for (const s of zie) {
          if ("summarized_conversation" === s) {
            n.set(s, Qie(r, e.get(s), t));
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
      function eae(e) {
        const t = new Map();
        if (!e) return t;
        const r = new Set(Rie.map(e => e.id));
        for (const n of e.categories) r.has(n.id) && t.set(n.id, n);
        return t;
      }
      function tae(e) {
        return !!e && e.categories.some(e => void 0 !== e.characterCount);
      }
      function rae(e) {
        let t = 0;
        for (const r of zie) t += e.get(r)?.estimatedTokens ?? 0;
        return t;
      }
      function nae(e) {
        const t = new Map(e.resolved);
        return t.set("conversation", {
          characterCount: e.conversationCharCount,
          estimatedTokens: e.conversationEstimatedTokens
        }), new L.Dsb({
          totalUsedTokens: iae(e.totalUsedTokens),
          maxTokens: iae(e.maxTokens),
          categories: Rie.map(e => {
            const r = t.get(e.id) ?? {
              characterCount: 0,
              estimatedTokens: 0
            };
            return new L.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: r.estimatedTokens,
              characterCount: r.characterCount
            });
          })
        });
      }
      function sae(e) {
        let t = 0;
        for (const r of e) t += C8(r);
        return t;
      }
      function oae(e, t) {
        const r = {};
        for (const n of Rie) r[n.id] = t(e[n.id], n.id);
        return r;
      }
      function iae(e) {
        return Math.max(0, Math.round(e));
      }
      const aae = (0, te.v5)("agent.prompt_token_breakdown.category_estimated_tokens", {
        description: "Raw (pre-apportionment) estimated tokens per category for the prompt-token breakdown visualizer. Tagged with `category` (system_prompt, tools, rules, skills, mcp, subagents, summarized_conversation, conversation).",
        labelNames: ["category"]
      });
      function cae(e) {
        const t = [],
          r = e.descriptionProps ?? Az(e.tools),
          n = Rz(e.tools, r);
        for (let s = 0; s < e.tools.length; s++) {
          const o = e.tools[s],
            i = n[s];
          if (void 0 === o || void 0 === i) continue;
          const a = Vie(o, i.description, r);
          _ie(t, {
            id: `tool:${s}`,
            parentId: Kte("tools"),
            kind: "tool_definition",
            label: i.name,
            categoryId: "tools",
            text: Yie({
              ...i,
              description: a.toolDescription
            }),
            carrier: {
              kind: "metadata"
            }
          }), a.subagentText.length > 0 && lae(t, {
            toolIndex: s,
            toolName: i.name,
            text: a.subagentText
          });
        }
        return function (e) {
          return new L.d2k({
            schemaVersion: 2,
            nodes: e
          });
        }(t);
      }
      function lae(e, t) {
        const r = function (e) {
            const t = [];
            let r = 0;
            for (const n of e.split("\n")) {
              const e = n.trim(),
                s = Cie.exec(e)?.[1];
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
          n = Kte("subagents");
        if (0 !== r.length) for (const [s, o] of r.entries()) _ie(e, {
          id: `tool:${t.toolIndex}:subagent:${s}`,
          parentId: n,
          kind: "subagent_type",
          label: o.name,
          categoryId: "subagents",
          text: t.text.slice(o.start, o.end),
          carrier: {
            kind: "inline"
          }
        });else _ie(e, {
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
      var uae = function (e, t, r) {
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
        dae = function (e) {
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
      function pae(e, t, r, n) {
        const s = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const o = uae(s, (0, Ju.VI)(e.withName("nextRedactedPromptContextDetails")), !1).ctx,
            i = r.tokenDetails.breakdown,
            a = i ? A$(i, Xe.UNSAFE_ALWAYS_ALLOWED) : void 0,
            c = Wie(o, {
              ...n,
              previousSnapshot: a
            }),
            l = r.getPrivacyMode();
          return {
            breakdown: P$(c, l),
            promptContextUsageTree: !0 === t.featureFlags?.promptContextUsageTree ? J$(cae({
              tools: n.tools,
              descriptionProps: n.descriptionProps
            }), l) : void 0
          };
        } catch (e) {
          s.error = e, s.hasError = !0;
        } finally {
          dae(s);
        }
      }
      const mae = (0, te.Pu)("skill_catalog_budget.applied", {
          description: "Model invocations that ran the skill-catalog budget pipeline, tagged by which strategy was selected",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        hae = (0, te.v5)("skill_catalog_budget.rendered_tokens", {
          description: "Estimated tokens rendered for the skill catalog after budgeting, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        fae = (0, te.v5)("skill_catalog_budget.uncapped_tokens", {
          description: "Estimated tokens the skill catalog would have rendered with no budget applied, tagged by the strategy that ran",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        gae = (0, te.v5)("skill_catalog_budget.omitted_count", {
          description: "Number of skills omitted from the rendered catalog, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        });
      function yae(e) {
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
            mcpToolTokens: g,
            mcpToolCount: y
          } = function (e) {
            let t = 0;
            const r = e.length;
            for (const r of e) {
              t += C8(JSON.stringify({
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
            mcpEnabled: w,
            discoveryMode: v,
            serverCount: _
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
            ruleTokens: b,
            ruleCount: S
          } = function (e) {
            let t = 0;
            const r = e.requestContext.env?.workspacePaths ?? [],
              {
                globalRules: n,
                agentRequestableRules: s,
                userRules: o
              } = gee(e.rules, r, e.userInfoDisplayOptions?.agentType, !0 === e.userInfoDisplayOptions?.cacheDisableModelInvocation ? {
                cacheDisableModelInvocation: !0
              } : void 0),
              i = [...n, ...s, ...o],
              a = i.length;
            for (const e of i) t += C8(e.fullPath ?? ""), t += C8(e.content ?? "");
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
            availableSkillTokens: k,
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
                } = T7({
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
              mae.increment(e, 1, r), hae.histogram(e, t.renderedTokens, r), fae.histogram(e, t.uncappedTokens, r), gae.histogram(e, t.omittedCount, r);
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
            manuallyAttachedSkillCount: I
          } = function (e) {
            if (!e) return {
              manuallyAttachedSkillTokens: 0,
              manuallyAttachedSkillCount: 0
            };
            const t = function (e) {
                const t = e;
                return {
                  selectedSkills: (t.selectedSkills ?? []).map(e => ({
                    fullPath: vae(e.fullPath) ?? "",
                    content: vae(e.content) ?? "",
                    plugin: vae(e.plugin),
                    marketplace: vae(e.marketplace)
                  })),
                  cursorRules: (t.cursorRules ?? []).map(e => ({
                    rule: void 0 === e.rule ? void 0 : {
                      fullPath: vae(e.rule.fullPath),
                      content: vae(e.rule.content)
                    }
                  }))
                };
              }(e),
              {
                selectedSkills: r
              } = g9(t),
              n = k9(r);
            return {
              manuallyAttachedSkillTokens: n ? C8(n) : 0,
              manuallyAttachedSkillCount: r.length
            };
          }(o),
          {
            conversationHistoryTokens: T,
            conversationHistoryMessageCount: C
          } = function (e, t) {
            let r = 0,
              n = 0;
            for (const s of e) {
              if ("system" === s.role) continue;
              n += 1;
              let e = t?.get(s);
              void 0 === e && (e = _ae(s), t?.set(s, e)), r += e;
            }
            return {
              conversationHistoryTokens: r,
              conversationHistoryMessageCount: n
            };
          }(s, h),
          {
            fileAttachmentTokens: P,
            fileAttachmentCount: A
          } = function (e) {
            let t = 0,
              r = 0;
            if (!e) return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
            for (const n of e.codeSelections) t += bae(n.path), t += bae(n.content), r += 1;
            for (const n of e.terminals) t += bae(n.content), t += bae(n.title), r += 1;
            for (const n of e.terminalSelections) t += bae(n.content), t += bae(n.title), r += 1;
            for (const n of e.files) t += bae(n.path), t += bae(n.content), r += 1;
            for (const n of e.folders) {
              if (t += bae(n.path), n.directoryTree) {
                const e = Ix(n.directoryTree, Xe.UNSAFE_ALWAYS_ALLOWED);
                t += C8(JSON.stringify(e));
              }
              r += 1;
            }
            return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
          }(o);
        !function (e, t) {
          "disabled" !== t.discoveryMode && (UY.increment(e, 1, {
            mcp_discovery_mode: t.discoveryMode
          }), LY.histogram(e, t.serverCount, {
            mcp_discovery_mode: t.discoveryMode
          }));
        }(t, {
          discoveryMode: v,
          serverCount: _
        }), function (e, t) {
          if ("disabled" === t.discoveryMode) return;
          const r = {
            mcp_discovery_mode: t.discoveryMode
          };
          $Y.histogram(e, t.toolTokens, r), jY.histogram(e, t.toolCount, r);
        }(t, {
          discoveryMode: v,
          toolCount: y,
          toolTokens: g
        });
        const R = {
          mcpToolTokens: g,
          mcpToolCount: y,
          mcpEnabled: w,
          mcpDiscoveryMode: v,
          mcpServerCount: _,
          ruleTokens: b,
          ruleCount: S,
          availableSkillTokens: k,
          availableSkillCount: x,
          manuallyAttachedSkillTokens: E,
          manuallyAttachedSkillCount: I,
          conversationHistoryTokens: T,
          conversationHistoryMessageCount: C,
          fileAttachmentTokens: P,
          fileAttachmentCount: A,
          invocationId: c
        };
        Ep(t).trackPromptTokens(t, R);
      }
      function wae(e, t) {
        const r = t?.skillCatalogToolName;
        if (void 0 === r) return;
        const n = e.getStaticTools().find(e => e.name === r);
        return void 0 !== n && "skillCatalogBudget" in n ? n.skillCatalogBudget?.() : void 0;
      }
      function vae(e) {
        return "string" == typeof e ? e : "object" == typeof e && null !== e && "unwrap" in e && "function" == typeof e.unwrap ? e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function _ae(e) {
        if ("string" == typeof e.content) return C8(e.content);
        if (!Array.isArray(e.content)) return 0;
        let t = 0;
        for (const r of e.content) "string" == typeof r ? t += C8(r) : "object" == typeof r && null !== r && ("text" in r && "string" == typeof r.text && (t += C8(r.text)), "toolName" in r && "string" == typeof r.toolName && (t += C8(r.toolName)), "args" in r && void 0 !== r.args && (t += C8(JSON.stringify(r.args))), "result" in r && void 0 !== r.result && (t += C8(JSON.stringify(r.result))));
        return t;
      }
      function bae(e) {
        return e && 0 !== e.length ? C8(e.unwrap(Xe.UNSAFE_ALWAYS_ALLOWED)) : 0;
      }
      class Sae {
        constructor(e = () => !0) {
          this.isEnabled = e, this.unwrappedByRedacted = new WeakMap(), this.estimates = new WeakMap();
        }
        get tokenEstimates() {
          return this.isEnabled() ? this.estimates : void 0;
        }
        unwrap(e) {
          return this.isEnabled() ? e.map(e => {
            const t = this.unwrappedByRedacted.get(e);
            if (void 0 !== t) return t;
            const r = Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED);
            return this.unwrappedByRedacted.set(e, r), r;
          }) : e.map(e => Bt(e, Xe.UNSAFE_ALWAYS_ALLOWED));
        }
      }
      const kae = (0, we.cF)(Symbol.for("@anysphere/agent/turnFailureTelemetrySink"), {
        book: e => e()
      });