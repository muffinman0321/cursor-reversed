function ICe(e) {
        for (const t of e) if ("tool" === t.role && Array.isArray(t.content)) for (const e of t.content) {
          if ("tool-result" !== e.type) continue;
          const t = nxe(e.toolCallId);
          if (!rxe(t)) continue;
          const r = `<tool_call_id>${t}</tool_call_id>`;
          if ("string" == typeof e.result ? e.result = CCe(e.result, r) : void 0 !== e.result && null !== e.result || (e.result = r), !Array.isArray(e.experimental_content)) continue;
          let n = !1;
          for (let t = e.experimental_content.length - 1; t >= 0; t--) {
            const o = e.experimental_content[t];
            if ("text" === o?.type) {
              o.text = CCe(o.text, r), n = !0;
              break;
            }
          }
          n || e.experimental_content.push({
            type: "text",
            text: r
          });
        }
      }
      function ACe(e) {
        return (e => !0 === e.get(zh))(e);
      }
      function PCe(e, t) {
        if (0 === t.text.length || e.length >= 4e3) return;
        const {
          carrier: r
        } = t;
        e.push(new X.mDu({
          id: t.id,
          parentId: t.parentId,
          kind: t.kind,
          label: t.label,
          categoryId: t.categoryId,
          estimatedTokens: Jwe(t.text),
          characterCount: t.text.length,
          contentAvailable: "metadata" !== r.kind,
          inlineContent: MCe(r, t.text),
          source: "blob" === r.kind ? r.source : void 0
        }));
      }
      function MCe(e, t) {
        switch (e.kind) {
          case "blob":
            return e.inlineText ? t : void 0;
          case "inline":
            return t.slice(0, 4e4);
          case "metadata":
            return;
        }
      }
      function RCe(e, t) {
        let r = !1;
        for (let n = t; n < e.length; n++) {
          const t = e[n];
          if (r) '"' === t && (r = !1);else if ('"' !== t) {
            if (">" === t) return n;
          } else r = !0;
        }
        return -1;
      }
      function OCe(e, t) {
        const r = [],
          n = /<([a-zA-Z_][a-zA-Z0-9_]*)(?=[\s/>])/g;
        let o = 0;
        for (; o < e.length;) {
          n.lastIndex = o;
          const s = n.exec(e);
          if (null === s) break;
          const i = s.index,
            a = s[1];
          if (!t(a)) {
            o = i + 1;
            continue;
          }
          const l = RCe(e, i + 1 + a.length);
          if (-1 === l) break;
          const c = `</${a}>`,
            u = e.indexOf(c, l + 1);
          if (-1 === u) {
            o = i + 1;
            continue;
          }
          const d = u + c.length;
          r.push({
            start: i,
            end: d,
            tagName: a
          }), o = d;
        }
        return r;
      }
      new Set(["mcp_file_system_server", "mcp_meta_tool_server", "namespace", "dynamic_tool_namespace"]);
      function DCe(e, t) {
        return OCe(e, e => e === t);
      }
      function NCe(e) {
        return function (e) {
          return e.startsWith("mcp_");
        }(e) || function (e) {
          return e.startsWith("dynamic_tool");
        }(e);
      }
      const FCe = ["user_info", "rules", "agent_skills", "available_subagent_models", "available_subagent_types"];
      function LCe(e) {
        return FCe.some(t => t === e) || NCe(e);
      }
      const UCe = /^-\s+([^:]+?)(?:\s*:.*)?$/;
      function BCe(e, t) {
        const r = [];
        let n = 0;
        for (const o of $Ce(OCe(e, t))) o.start > n && r.push({
          start: n,
          end: o.start
        }), n = o.end;
        return n < e.length && r.push({
          start: n,
          end: e.length
        }), r;
      }
      function $Ce(e) {
        const t = [...e].sort((e, t) => e.start !== t.start ? e.start - t.start : t.end - e.end),
          r = [];
        let n = -1;
        for (const e of t) e.start < n || (r.push(e), n = e.end);
        return r;
      }
      const qCe = [{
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
      function jCe(e) {
        return "user" === e.role && !0 === e.providerOptions?.cursor?.isSummary;
      }
      function JCe(e) {
        if (null == e) return "";
        if ("string" == typeof e) return e;
        try {
          return JSON.stringify(e) ?? "";
        } catch {
          return "";
        }
      }
      function zCe(e, t) {
        const r = function (e) {
          for (let t = 0; t < e.length; t++) {
            const r = e[t];
            if (WCe(r)) return void 0 === r ? void 0 : t;
          }
          return;
        }(e);
        for (let n = 0; n < e.length; n++) {
          const o = e[n];
          void 0 !== o && HCe(o, n, n === r, t);
        }
      }
      function HCe(e, t, r, n) {
        const o = {
            messageIndex: t,
            role: e.role,
            isInitialUserPrompt: r,
            isSummaryCarrier: jCe(e),
            visit: n
          },
          {
            content: s
          } = e;
        if ("string" == typeof s) ZCe(o, {
          contentPath: "content",
          text: s,
          valueKind: "prompt_text",
          toolName: void 0
        });else if (Array.isArray(s)) for (let e = 0; e < s.length; e++) VCe(o, s[e], e);
      }
      function WCe(e) {
        return void 0 === e || "user" === e.role && !jCe(e);
      }
      const GCe = [];
      function YCe(e, t) {
        const r = e < 256 ? GCe[e] ??= new Map() : void 0;
        let n = r?.get(t);
        return void 0 === n && (n = void 0 === t ? `content[${e}]` : `content[${e}].${t}`, r?.set(t, n)), n;
      }
      function VCe(e, t, r) {
        if ("string" == typeof t) return void ZCe(e, {
          contentPath: YCe(r),
          text: t,
          valueKind: "prompt_text",
          toolName: void 0
        });
        if ("object" != typeof t || null === t) return;
        const n = t,
          o = "string" == typeof n.toolName ? n.toolName : void 0;
        if ("text" in n) {
          const t = !("type" in n) || "text" === n.type ? "string" == typeof n.text ? "prompt_text" : "message_text" : "reasoning";
          KCe(e, r, "text", n.text, t, o);
        }
        "reasoning" in n && KCe(e, r, "reasoning", n.reasoning, "reasoning", o), "thinking" in n && KCe(e, r, "thinking", n.thinking, "reasoning", o), void 0 !== o && KCe(e, r, "toolName", o, "tool_name", o), "args" in n && KCe(e, r, "args", n.args, "tool_call", o), "input" in n && KCe(e, r, "input", n.input, "tool_call", o), "result" in n ? KCe(e, r, "result", n.result, "tool_result", o) : "content" in n && KCe(e, r, "content", n.content, "tool_result", o);
      }
      function KCe(e, t, r, n, o, s) {
        ZCe(e, {
          contentPath: YCe(t, r),
          text: JCe(n),
          valueKind: o,
          toolName: s
        });
      }
      function ZCe(e, t) {
        const {
          text: r
        } = t;
        if (e.isSummaryCarrier) return void QCe(e, t, "summarized_conversation", XCe(r), void 0);
        const n = "system" === e.role ? "system_prompt" : "conversation";
        if ("prompt_text" === t.valueKind && "tool" !== e.role) {
          if (e.isInitialUserPrompt) for (const n of function (e) {
            const t = DCe(e, "user_info").length > 0;
            return eIe.flatMap(r => r.rendersInUserInfo && !t ? [] : DCe(e, r.tagName).map(e => ({
              categoryId: r.categoryId,
              ranges: [{
                start: e.start,
                end: e.end
              }],
              tagName: r.tagName
            })));
          }(r)) QCe(e, t, n.categoryId, n.ranges, n.tagName);
          for (const n of $Ce(OCe(r, NCe))) QCe(e, t, "mcp", [{
            start: n.start,
            end: n.end
          }], n.tagName);
          QCe(e, t, n, BCe(r, e.isInitialUserPrompt ? LCe : NCe), void 0);
        } else QCe(e, t, n, XCe(r), void 0);
      }
      function XCe(e) {
        return e.length > 0 ? [{
          start: 0,
          end: e.length
        }] : [];
      }
      function QCe(e, t, r, n, o) {
        0 !== n.length && e.visit({
          categoryId: r,
          messageIndex: e.messageIndex,
          role: e.role,
          contentPath: t.contentPath,
          text: t.text,
          valueKind: t.valueKind,
          toolName: t.toolName,
          tagName: o,
          ranges: n
        });
      }
      const eIe = [{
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
      const tIe = qCe.map(e => e.id).filter(e => "conversation" !== e);
      function rIe(e, t) {
        const r = function (e, t, r) {
            const {
                tools: n,
                subagents: o
              } = function (e, t) {
                const r = t ?? mY(e),
                  n = fY(e, r),
                  o = [],
                  s = [];
                for (let t = 0; t < e.length; t++) {
                  const i = e[t],
                    a = n[t];
                  if (void 0 === i || void 0 === a) continue;
                  const l = sIe(i, a.description, r);
                  o.push(iIe({
                    ...a,
                    description: l.toolDescription
                  })), l.subagentText.length > 0 && s.push(l.subagentText);
                }
                return {
                  tools: o,
                  subagents: s
                };
              }(t, r),
              s = oIe(e);
            return {
              ...s,
              tools: n,
              subagents: [...o, ...s.subagents]
            };
          }(t.messages, t.tools, t.descriptionProps),
          n = fIe(r, e => function (e) {
            let t = 0;
            for (const r of e) t += r.length;
            return t;
          }(e));
        !function (e, t) {
          for (const r of qCe) yIe.histogram(e, mIe(t[r.id]), {
            category: r.id
          });
        }(e, r);
        const o = t.previousSnapshot;
        if (void 0 === o || !dIe(o)) return function (e, t, r) {
          const n = fIe(e, e => mIe(e)),
            o = function (e, t) {
              const r = gIe(t),
                n = Object.fromEntries(qCe.map(e => [e.id, 0]));
              if (0 === r) return n;
              const o = qCe.map((t, r) => ({
                  id: t.id,
                  originalIndex: r,
                  weight: Math.max(0, e[t.id] ?? 0)
                })),
                s = o.reduce((e, t) => e + t.weight, 0);
              if (0 === s) return n.conversation = r, n;
              const i = o.map(({
                id: e,
                originalIndex: t,
                weight: n
              }) => {
                const o = n / s * r,
                  i = Math.floor(o);
                return {
                  id: e,
                  originalIndex: t,
                  floored: i,
                  remainder: o - i
                };
              });
              for (const {
                id: e,
                floored: t
              } of i) n[e] = t;
              let a = r - i.reduce((e, t) => e + t.floored, 0);
              const l = [...i].sort((e, t) => t.remainder !== e.remainder ? t.remainder - e.remainder : e.originalIndex - t.originalIndex);
              for (const {
                id: e
              } of l) {
                if (a <= 0) break;
                n[e] += 1, a -= 1;
              }
              return n;
            }(n, r.totalUsedTokens);
          return s = {
            estimatedTokensByCategory: o,
            characterCountsByCategory: t,
            totalUsedTokens: r.totalUsedTokens,
            maxTokens: r.maxTokens
          }, new X.Dsb({
            totalUsedTokens: gIe(s.totalUsedTokens),
            maxTokens: gIe(s.maxTokens),
            categories: qCe.map(e => new X.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: s.estimatedTokensByCategory[e.id],
              characterCount: s.characterCountsByCategory[e.id]
            }))
          });
          var s;
        }(r, n, t);
        const s = uIe(o),
          i = function (e, t, r) {
            const n = new Map();
            for (const o of tIe) n.set(o, aIe(e[o], t.get(o), r));
            return n;
          }(n, s, lIe(s)),
          a = pIe(i),
          l = gIe(t.totalUsedTokens);
        return a > l ? o : hIe({
          resolved: i,
          conversationCharCount: n.conversation,
          conversationEstimatedTokens: l - a,
          totalUsedTokens: t.totalUsedTokens,
          maxTokens: t.maxTokens
        });
      }
      function nIe(e) {
        let t = gIe(e.messagesEstimate);
        const r = uIe(e.previousSnapshot);
        if (dIe(e.previousSnapshot) && !function (e) {
          let t = 0,
            r = 0;
          for (const n of tIe) {
            if ("summarized_conversation" === n) continue;
            const o = e.get(n);
            t += o?.characterCount ?? 0, r += o?.estimatedTokens ?? 0;
          }
          return t > 0 && 0 === r;
        }(r)) {
          const n = lIe(r),
            o = cIe(r, n, e.newSummarizedConversationCharCount),
            s = aIe(e.newConversationCharCount, r.get("conversation"), n);
          t = pIe(o) + s.estimatedTokens;
        }
        const n = gIe(e.previousUsedTokens);
        return n > 0 ? Math.min(t, n) : t;
      }
      function oIe(e) {
        const t = Object.fromEntries(qCe.map(e => [e.id, []]));
        return zCe(e, e => {
          t[e.categoryId].push(function (e) {
            const {
                text: t,
                ranges: r
              } = e,
              n = 1 === r.length ? r[0] : void 0;
            if (void 0 !== n) return 0 === n.start && n.end === t.length ? t : t.slice(n.start, n.end);
            let o = "";
            for (const e of r) o += t.slice(e.start, e.end);
            return o;
          }(e));
        }), t;
      }
      function sIe(e, t, r) {
        if ("TASK" !== e.toolIdentifier || !("descriptionTokenPartsGenerator" in e)) return {
          toolDescription: t,
          subagentText: ""
        };
        const n = e.descriptionTokenPartsGenerator?.(r).subagentDescriptionText ?? "";
        if (0 === n.length) return {
          toolDescription: t,
          subagentText: ""
        };
        const o = t.lastIndexOf(n);
        return -1 === o ? {
          toolDescription: t,
          subagentText: ""
        } : {
          toolDescription: t.slice(0, o) + t.slice(o + n.length),
          subagentText: n
        };
      }
      function iIe(e) {
        return `${e.name} ${e.description} ${JSON.stringify(e.customToolFormat ?? e.parameters)}`;
      }
      function aIe(e, t, r) {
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
      function lIe(e) {
        let t = 0,
          r = 0;
        for (const n of e.values()) void 0 === n.characterCount || n.characterCount <= 0 || (t += n.characterCount, r += n.estimatedTokens);
        if (0 !== t) return r / t;
      }
      function cIe(e, t, r) {
        const n = new Map();
        for (const o of tIe) {
          if ("summarized_conversation" === o) {
            n.set(o, aIe(r, e.get(o), t));
            continue;
          }
          const s = e.get(o);
          n.set(o, {
            characterCount: s?.characterCount ?? 0,
            estimatedTokens: s?.estimatedTokens ?? 0
          });
        }
        return n;
      }
      function uIe(e) {
        const t = new Map();
        if (!e) return t;
        const r = new Set(qCe.map(e => e.id));
        for (const n of e.categories) r.has(n.id) && t.set(n.id, n);
        return t;
      }
      function dIe(e) {
        return !!e && e.categories.some(e => void 0 !== e.characterCount);
      }
      function pIe(e) {
        let t = 0;
        for (const r of tIe) t += e.get(r)?.estimatedTokens ?? 0;
        return t;
      }
      function hIe(e) {
        const t = new Map(e.resolved);
        return t.set("conversation", {
          characterCount: e.conversationCharCount,
          estimatedTokens: e.conversationEstimatedTokens
        }), new X.Dsb({
          totalUsedTokens: gIe(e.totalUsedTokens),
          maxTokens: gIe(e.maxTokens),
          categories: qCe.map(e => {
            const r = t.get(e.id) ?? {
              characterCount: 0,
              estimatedTokens: 0
            };
            return new X.FrG({
              id: e.id,
              label: e.label,
              estimatedTokens: r.estimatedTokens,
              characterCount: r.characterCount
            });
          })
        });
      }
      function mIe(e) {
        let t = 0;
        for (const r of e) t += Jwe(r);
        return t;
      }
      function fIe(e, t) {
        const r = {};
        for (const n of qCe) r[n.id] = t(e[n.id], n.id);
        return r;
      }
      function gIe(e) {
        return Math.max(0, Math.round(e));
      }
      const yIe = (0, et.v5)("agent.prompt_token_breakdown.category_estimated_tokens", {
        description: "Raw (pre-apportionment) estimated tokens per category for the prompt-token breakdown visualizer. Tagged with `category` (system_prompt, tools, rules, skills, mcp, subagents, summarized_conversation, conversation).",
        labelNames: ["category"]
      });
      function vIe(e) {
        const t = [],
          r = e.descriptionProps ?? mY(e.tools),
          n = fY(e.tools, r);
        for (let o = 0; o < e.tools.length; o++) {
          const s = e.tools[o],
            i = n[o];
          if (void 0 === s || void 0 === i) continue;
          const a = sIe(s, i.description, r);
          PCe(t, {
            id: `tool:${o}`,
            parentId: cxe("tools"),
            kind: "tool_definition",
            label: i.name,
            categoryId: "tools",
            text: iIe({
              ...i,
              description: a.toolDescription
            }),
            carrier: {
              kind: "metadata"
            }
          }), a.subagentText.length > 0 && wIe(t, {
            toolIndex: o,
            toolName: i.name,
            text: a.subagentText
          });
        }
        return function (e) {
          return new X.d2k({
            schemaVersion: 2,
            nodes: e
          });
        }(t);
      }
      function wIe(e, t) {
        const r = function (e) {
            const t = [];
            let r = 0;
            for (const n of e.split("\n")) {
              const e = n.trim(),
                o = UCe.exec(e)?.[1];
              if (void 0 !== o) {
                const s = r + n.length - n.trimStart().length;
                t.push({
                  start: s,
                  end: s + e.length,
                  name: o
                });
              }
              r += n.length + 1;
            }
            return t;
          }(t.text),
          n = cxe("subagents");
        if (0 !== r.length) for (const [o, s] of r.entries()) PCe(e, {
          id: `tool:${t.toolIndex}:subagent:${o}`,
          parentId: n,
          kind: "subagent_type",
          label: s.name,
          categoryId: "subagents",
          text: t.text.slice(s.start, s.end),
          carrier: {
            kind: "inline"
          }
        });else PCe(e, {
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
      var bIe = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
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
        _Ie = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function SIe(e, t, r, n) {
        const o = {
          stack: [],
          error: void 0,
          hasError: !1
        };
        try {
          const s = bIe(o, (0, ph.VI)(e.withName("nextRedactedPromptContextDetails")), !1).ctx,
            i = r.tokenDetails.breakdown,
            a = i ? Xz(i, Zt.UNSAFE_ALWAYS_ALLOWED) : void 0,
            l = rIe(s, {
              ...n,
              previousSnapshot: a
            }),
            c = r.getPrivacyMode();
          return {
            breakdown: Zz(l, c),
            promptContextUsageTree: !0 === t.featureFlags?.promptContextUsageTree ? tH(vIe({
              tools: n.tools,
              descriptionProps: n.descriptionProps
            }), c) : void 0
          };
        } catch (e) {
          o.error = e, o.hasError = !0;
        } finally {
          _Ie(o);
        }
      }
      const xIe = (0, et.Pu)("skill_catalog_budget.applied", {
          description: "Model invocations that ran the skill-catalog budget pipeline, tagged by which strategy was selected",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        kIe = (0, et.v5)("skill_catalog_budget.rendered_tokens", {
          description: "Estimated tokens rendered for the skill catalog after budgeting, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        TIe = (0, et.v5)("skill_catalog_budget.uncapped_tokens", {
          description: "Estimated tokens the skill catalog would have rendered with no budget applied, tagged by the strategy that ran",
          labelNames: ["strategy", "path_aliases", "placement"]
        }),
        EIe = (0, et.v5)("skill_catalog_budget.omitted_count", {
          description: "Number of skills omitted from the rendered catalog, tagged by strategy",
          labelNames: ["strategy", "path_aliases", "placement"]
        });
      function CIe(e) {
        const {
            ctx: t,
            mcpTools: r,
            requestContext: n,
            messages: o,
            selectedContext: s,
            userInfoDisplayOptions: i,
            readToolName: a,
            invocationId: l,
            agentTokenLimit: c,
            modelInfo: u,
            featureFlags: d,
            stateHandler: p,
            mcpMetaToolServerCount: h,
            messageTokenEstimates: m,
            skillCatalogToolBudget: f
          } = e,
          {
            mcpToolTokens: g,
            mcpToolCount: y
          } = function (e) {
            let t = 0;
            const r = e.length;
            for (const r of e) {
              t += Jwe(JSON.stringify({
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
            discoveryMode: w,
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
          }(n, h),
          {
            ruleTokens: _,
            ruleCount: S
          } = function (e) {
            let t = 0;
            const r = e.requestContext.env?.workspacePaths ?? [],
              {
                globalRules: n,
                agentRequestableRules: o,
                userRules: s
              } = M_e(e.rules, r, e.userInfoDisplayOptions?.agentType, !0 === e.userInfoDisplayOptions?.cacheDisableModelInvocation ? {
                cacheDisableModelInvocation: !0
              } : void 0),
              i = [...n, ...o, ...s],
              a = i.length;
            for (const e of i) t += Jwe(e.fullPath ?? ""), t += Jwe(e.content ?? "");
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
            availableSkillTokens: x,
            availableSkillCount: k
          } = function (e) {
            const t = void 0 === e.userInfoDisplayOptions?.skillCatalogToolName ? "user_info" : "tool_description",
              r = "user_info" === t ? function (e) {
                const {
                  section: t,
                  skillCount: r,
                  renderedEstimatedTokens: n,
                  uncappedEstimatedTokens: o,
                  omittedSkillCount: s,
                  strategy: i
                } = jbe({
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
                if (void 0 === t || void 0 === i || void 0 === n || void 0 === o) return;
                return {
                  retainedCount: r,
                  omittedCount: s ?? 0,
                  renderedEstimatedTokens: n,
                  uncappedEstimatedTokens: o,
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
              xIe.increment(e, 1, r), kIe.histogram(e, t.renderedTokens, r), TIe.histogram(e, t.uncappedTokens, r), EIe.histogram(e, t.omittedCount, r);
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
            agentTokenLimit: c,
            modelInfo: u,
            featureFlags: d,
            stateHandler: p,
            skillCatalogToolBudget: f
          }),
          {
            manuallyAttachedSkillTokens: T,
            manuallyAttachedSkillCount: E
          } = function (e) {
            if (!e) return {
              manuallyAttachedSkillTokens: 0,
              manuallyAttachedSkillCount: 0
            };
            const t = function (e) {
                const t = e;
                return {
                  selectedSkills: (t.selectedSkills ?? []).map(e => ({
                    fullPath: AIe(e.fullPath) ?? "",
                    content: AIe(e.content) ?? "",
                    plugin: AIe(e.plugin),
                    marketplace: AIe(e.marketplace)
                  })),
                  cursorRules: (t.cursorRules ?? []).map(e => ({
                    rule: void 0 === e.rule ? void 0 : {
                      fullPath: AIe(e.rule.fullPath),
                      content: AIe(e.rule.content)
                    }
                  }))
                };
              }(e),
              {
                selectedSkills: r
              } = Dve(t),
              n = qve(r);
            return {
              manuallyAttachedSkillTokens: n ? Jwe(n) : 0,
              manuallyAttachedSkillCount: r.length
            };
          }(s),
          {
            conversationHistoryTokens: C,
            conversationHistoryMessageCount: I
          } = function (e, t) {
            let r = 0,
              n = 0;
            for (const o of e) {
              if ("system" === o.role) continue;
              n += 1;
              let e = t?.get(o);
              void 0 === e && (e = PIe(o), t?.set(o, e)), r += e;
            }
            return {
              conversationHistoryTokens: r,
              conversationHistoryMessageCount: n
            };
          }(o, m),
          {
            fileAttachmentTokens: A,
            fileAttachmentCount: P
          } = function (e) {
            let t = 0,
              r = 0;
            if (!e) return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
            for (const n of e.codeSelections) t += MIe(n.path), t += MIe(n.content), r += 1;
            for (const n of e.terminals) t += MIe(n.content), t += MIe(n.title), r += 1;
            for (const n of e.terminalSelections) t += MIe(n.content), t += MIe(n.title), r += 1;
            for (const n of e.files) t += MIe(n.path), t += MIe(n.content), r += 1;
            for (const n of e.folders) {
              if (t += MIe(n.path), n.directoryTree) {
                const e = nC(n.directoryTree, Zt.UNSAFE_ALWAYS_ALLOWED);
                t += Jwe(JSON.stringify(e));
              }
              r += 1;
            }
            return {
              fileAttachmentTokens: t,
              fileAttachmentCount: r
            };
          }(s);
        !function (e, t) {
          "disabled" !== t.discoveryMode && (t0.increment(e, 1, {
            mcp_discovery_mode: t.discoveryMode
          }), r0.histogram(e, t.serverCount, {
            mcp_discovery_mode: t.discoveryMode
          }));
        }(t, {
          discoveryMode: w,
          serverCount: b
        }), function (e, t) {
          if ("disabled" === t.discoveryMode) return;
          const r = {
            mcp_discovery_mode: t.discoveryMode
          };
          n0.histogram(e, t.toolTokens, r), o0.histogram(e, t.toolCount, r);
        }(t, {
          discoveryMode: w,
          toolCount: y,
          toolTokens: g
        });
        const M = {
          mcpToolTokens: g,
          mcpToolCount: y,
          mcpEnabled: v,
          mcpDiscoveryMode: w,
          mcpServerCount: b,
          ruleTokens: _,
          ruleCount: S,
          availableSkillTokens: x,
          availableSkillCount: k,
          manuallyAttachedSkillTokens: T,
          manuallyAttachedSkillCount: E,
          conversationHistoryTokens: C,
          conversationHistoryMessageCount: I,
          fileAttachmentTokens: A,
          fileAttachmentCount: P,
          invocationId: l
        };
        lf(t).trackPromptTokens(t, M);
      }
      function IIe(e, t) {
        const r = t?.skillCatalogToolName;
        if (void 0 === r) return;
        const n = e.getStaticTools().find(e => e.name === r);
        return void 0 !== n && "skillCatalogBudget" in n ? n.skillCatalogBudget?.() : void 0;
      }
      function AIe(e) {
        return "string" == typeof e ? e : "object" == typeof e && null !== e && "unwrap" in e && "function" == typeof e.unwrap ? e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED) : void 0;
      }
      function PIe(e) {
        if ("string" == typeof e.content) return Jwe(e.content);
        if (!Array.isArray(e.content)) return 0;
        let t = 0;
        for (const r of e.content) "string" == typeof r ? t += Jwe(r) : "object" == typeof r && null !== r && ("text" in r && "string" == typeof r.text && (t += Jwe(r.text)), "toolName" in r && "string" == typeof r.toolName && (t += Jwe(r.toolName)), "args" in r && void 0 !== r.args && (t += Jwe(JSON.stringify(r.args))), "result" in r && void 0 !== r.result && (t += Jwe(JSON.stringify(r.result))));
        return t;
      }
      function MIe(e) {
        return e && 0 !== e.length ? Jwe(e.unwrap(Zt.UNSAFE_ALWAYS_ALLOWED)) : 0;
      }
      class RIe {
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
            const r = Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED);
            return this.unwrappedByRedacted.set(e, r), r;
          }) : e.map(e => Dr(e, Zt.UNSAFE_ALWAYS_ALLOWED));
        }
      }
      const OIe = (0, yt.cF)(Symbol.for("@anysphere/agent/turnFailureTelemetrySink"), {
        book: e => e()
      });