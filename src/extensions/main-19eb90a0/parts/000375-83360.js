83360(e, t, r) {
      "use strict";

      r.d(t, {
        A6: () => l,
        Ac: () => R,
        Mm: () => re,
        ku: () => c,
        Fn: () => y
      });
      var n = r(12595),
        s = r(37949),
        o = r(98875),
        i = r(8844),
        a = r(33002);
      const c = (0, a.cF)(Symbol("requestId"), void 0),
        l = (0, a.cF)(Symbol("conversationId"), void 0),
        u = (0, a.cF)(Symbol("conversationGroupId"), void 0),
        d = (0, a.cF)(Symbol("automationId"), void 0),
        p = (0, a.cF)(Symbol("originatingFlow"), void 0),
        m = ((0, a.cF)(Symbol("requestModelName"), void 0), (0, a.cF)(Symbol("parentRequestId"), void 0)),
        h = (0, a.cF)(Symbol("rootParentRequestId"), void 0),
        f = (0, a.cF)(Symbol("parentAgentToolCallId"), void 0),
        g = (0, a.cF)(Symbol("subagentType"), void 0),
        y = (0, a.cF)(Symbol("requestedModel"), void 0);
      const w = (0, a.cF)(Symbol("callerRoutingReason"), void 0),
        v = (0, a.cF)(Symbol("turnUnitId"), void 0),
        _ = (0, a.cF)(Symbol("turnUnitType"), void 0);
      var b = r(13342);
      function S(e) {
        const t = e.providerOptions?.cursor?.modelName;
        return "string" == typeof t ? t : void 0;
      }
      function k(e) {
        const t = e.providerOptions?.cursor?.lineageTag;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      function I(e) {
        const t = void 0 !== e.lineageTag && e.lineageTag.length > 0 ? e.lineageTag : void 0;
        return void 0 === e.modelName && void 0 === t ? {} : {
          providerOptions: {
            cursor: {
              ...(void 0 !== e.modelName ? {
                modelName: e.modelName
              } : {}),
              ...(void 0 !== t ? {
                lineageTag: t
              } : {})
            }
          }
        };
      }
      function x(e, t, r) {
        if ("object" == typeof t && null !== t && !Array.isArray(t)) return e.args = A(b.Struct.fromJson(t)), void (void 0 !== r && (e.rawToolCallArgs = T(r)));
        const n = "string" == typeof t ? t : function (e) {
          const t = JSON.stringify(e);
          return C.test(t) ? JSON.stringify(JSON.parse(t, P)) : t;
        }(t);
        if (void 0 === n) throw new Error(`cannot represent tool call arguments of type ${typeof t} as a JSON object or raw text`);
        e.rawToolCallArgs = T(r ?? n);
      }
      function E(e) {
        return e.args?.toJson() ?? e.rawToolCallArgs ?? {};
      }
      const C = /\\ud[89a-f]/;
      function T(e) {
        return "string" == typeof e ? e.toWellFormed() : e;
      }
      function P(e, t) {
        return "string" == typeof t ? T(t) : null === t || "object" != typeof t || Array.isArray(t) ? t : Object.fromEntries(Object.entries(t).map(([e, t]) => [T(e), t]));
      }
      function A(e) {
        const {
          fields: t
        } = e;
        let r = !0;
        for (const e of Object.keys(t)) J(t[e]), r &&= T(e) === e;
        return r || (e.fields = Object.fromEntries(Object.entries(t).map(([e, t]) => [T(e), t]))), e;
      }
      function J(e) {
        const {
          kind: t
        } = e;
        if ("stringValue" === t.case) t.value = T(t.value);else if ("structValue" === t.case) A(t.value);else if ("listValue" === t.case) for (const e of t.value.values) J(e);
      }
      function R(e) {
        const t = new i.C7();
        t.role = F(e.role), function (e, t) {
          const {
            inferenceReason: r,
            featureType: n,
            isSummary: s
          } = function (e) {
            const t = e?.cursor;
            return {
              inferenceReason: "string" == typeof t?.inferenceReason && t.inferenceReason.length > 0 ? t.inferenceReason : void 0,
              featureType: "string" == typeof t?.featureType && t.featureType.length > 0 ? t.featureType : void 0,
              isSummary: !0 === t?.isSummary || void 0
            };
          }(t);
          void 0 !== r && (e.cursorInferenceReason = T(r)), void 0 !== n && (e.cursorFeatureType = T(n)), s && (e.cursorIsSummary = !0);
        }(t, e.providerOptions);
        const r = e.providerOptions?.cursor?.lineageTag;
        "system" !== e.role && "string" == typeof r && r.length > 0 && (t.lineageTag = r);
        const n = e.providerOptions?.cursor?.requestId;
        if ("user" === e.role && "string" == typeof n && n.length > 0 && (t.cursorRequestId = T(n)), "user" === e.role) {
          if ("string" == typeof e.content) t.content = {
            case: "text",
            value: T(e.content)
          };else if (Array.isArray(e.content)) {
            const r = new i.b7();
            r.parts = e.content.map(e => function (e) {
              const t = new i.WC();
              if ("text" === e.type) {
                const r = new i.Mg();
                r.text = T(e.text), r.providerOptions = $(e.providerOptions), t.part = {
                  case: "text",
                  value: r
                };
              } else if ("image" === e.type) {
                const r = new i.KU(),
                  n = e.image;
                "string" == typeof n ? r.data = T(n) : n instanceof URL ? r.data = n.toString() : n instanceof Uint8Array ? r.data = L(n, e.mimeType) : n instanceof ArrayBuffer && (r.data = L(new Uint8Array(n), e.mimeType)), r.mimeType = T(e.mimeType), r.providerOptions = $(e.providerOptions), t.part = {
                  case: "image",
                  value: r
                };
              } else if ("file" === e.type) {
                const r = new i.Mg();
                r.text = T(`[File: ${e.name ?? "unnamed"}]`), t.part = {
                  case: "text",
                  value: r
                };
              } else {
                const e = new i.Mg();
                e.text = "", t.part = {
                  case: "text",
                  value: e
                };
              }
              return t;
            }(e)), t.content = {
              case: "parts",
              value: r
            };
          }
        } else if ("assistant" === e.role) {
          if (B(t, e), "string" == typeof e.content) t.content = {
            case: "text",
            value: T(e.content)
          };else if (Array.isArray(e.content)) {
            const r = q(e.content, t, {
              keepRawToolCallArgs: !0
            });
            void 0 !== r && (t.content = {
              case: "text",
              value: r
            });
          }
        } else if ("tool" === e.role) {
          if (Array.isArray(e.content)) {
            const r = function (e) {
                const t = e.providerOptions?.cursor?.highLevelToolCallResult?.isError;
                return "boolean" == typeof t ? t : void 0;
              }(e),
              n = new i.eQ();
            n.parts = e.content.filter(e => "tool-result" === e.type).map(e => {
              const t = new i.up();
              return t.toolCallId = T(e.toolCallId), t.toolName = T(e.toolName), void 0 !== e.result && (t.result = function (e) {
                if ("string" == typeof e) return b.Value.fromJson(T(e));
                const t = JSON.stringify(e);
                return b.Value.fromJson(JSON.parse(t, C.test(t) ? P : void 0));
              }(e.result)), e.isError && (t.isError = !0), void 0 !== r && (t.cursorToolCallIsError = r), void 0 !== e.experimental_content && e.experimental_content.length > 0 && (t.experimentalContent = e.experimental_content.map(e => {
                const t = new i.WC();
                return "image" === e.type ? t.part = {
                  case: "image",
                  value: new i.KU({
                    data: T(e.data),
                    mimeType: T(e.mimeType)
                  })
                } : t.part = {
                  case: "text",
                  value: new i.Mg({
                    text: T(e.text)
                  })
                }, t;
              })), t.providerOptions = $(e.providerOptions), t;
            }), t.content = {
              case: "toolContent",
              value: n
            };
          }
        } else if ("system" === e.role) {
          t.content = {
            case: "text",
            value: T(e.content)
          };
          const r = e.providerOptions?.cursor?.clearAt;
          if ("string" == typeof r && r.length > 0) {
            t.cursorClearAt = T(r);
            const n = e.providerOptions?.cursor?.fallbackInsertBefore;
            "string" == typeof n && n.length > 0 && (t.cursorFallbackInsertBefore = T(n));
          }
        }
        return t;
      }
      function B(e, t) {
        const r = function (e) {
          const t = e.providerOptions?.cursor,
            r = t?.modelProviderMessageId,
            n = t?.openaiPhase;
          return {
            modelProviderMessageId: "string" == typeof r ? r : void 0,
            openaiPhase: "string" == typeof n || null === n ? n : void 0
          };
        }(t);
        void 0 !== r.modelProviderMessageId && (e.modelProviderMessageId = T(r.modelProviderMessageId)), "string" == typeof r.openaiPhase ? e.openaiPhase = T(r.openaiPhase) : null === r.openaiPhase && (e.openaiPhaseNull = !0);
        const n = t.providerOptions?.cursor?.anthropicNativeContent;
        "string" == typeof n && n.length > 0 && (e.anthropicNativeContent = T(n));
      }
      function M(e) {
        const t = function (e, t, r) {
            if (void 0 !== e || void 0 !== t || r) return {
              cursor: {
                ...(void 0 !== e ? {
                  modelProviderMessageId: e
                } : {}),
                ...(void 0 !== t ? {
                  openaiPhase: t
                } : r ? {
                  openaiPhase: null
                } : {})
              }
            };
          }(e.modelProviderMessageId, e.openaiPhase, !0 === e.openaiPhaseNull),
          r = e.anthropicNativeContent;
        return void 0 === r || 0 === r.length ? t : {
          cursor: {
            ...t?.cursor,
            anthropicNativeContent: r
          }
        };
      }
      function q(e, t, {
        keepRawToolCallArgs: r
      }) {
        const n = [],
          s = [],
          o = [];
        for (const a of e) if ("text" === a.type) {
          const e = T(a.text);
          n.push(e), e.length > 0 && (s.push(e), o.push(i.Hc.TEXT));
        } else if ("tool-call" === a.type) {
          const e = new i.m3();
          e.toolCallId = T(a.toolCallId), e.toolName = T(a.toolName);
          const n = r ? a.providerOptions?.cursor?.rawToolCallArgs : void 0;
          x(e, a.args, "string" == typeof n ? n : void 0), t.toolCalls.push(e), o.push(i.Hc.TOOL_CALL);
        } else if ("reasoning" === a.type) {
          const e = a;
          t.reasoningParts.push(new i.bn({
            isRedacted: !1,
            text: T(e.text),
            signature: T(e.signature),
            modelName: T(S(e)),
            lineageTag: k(e)
          })), o.push(i.Hc.REASONING);
        } else if ("redacted-reasoning" === a.type) {
          const e = a;
          t.reasoningParts.push(new i.bn({
            isRedacted: !0,
            redactedData: T(e.data),
            modelName: T(S(e)),
            lineageTag: k(e)
          })), o.push(i.Hc.REASONING);
        }
        return function (e) {
          let t = 0,
            r = 0;
          for (const n of e) {
            const e = O.get(n) ?? 0;
            if (e < t) return !1;
            if (n === i.Hc.TEXT && ++r > 1) return !1;
            t = e;
          }
          return !0;
        }(o) || (t.assistantPartOrder = o, s.length > 1 && (t.assistantTextParts = s)), n.length > 0 ? n.join("") : void 0;
      }
      const O = new Map([[i.Hc.REASONING, 0], [i.Hc.TEXT, 1], [i.Hc.TOOL_CALL, 2]]);
      function D(e, t, r) {
        const {
          assistantPartOrder: n,
          assistantTextParts: s
        } = function (e, t) {
          const r = e.assistantPartOrder,
            n = e.assistantTextParts,
            s = [...(void 0 === r ? ["assistant_part_order"] : []), ...(void 0 === n ? ["assistant_text_parts"] : [])];
          s.length > 0 && t?.({
            missingFields: s
          });
          return {
            assistantPartOrder: r ?? [],
            assistantTextParts: n ?? []
          };
        }(e, r);
        if (0 === n.length) return;
        let o = 0,
          a = 0,
          c = 0;
        for (const e of n) switch (e) {
          case i.Hc.REASONING:
            o++;
            break;
          case i.Hc.TEXT:
            a++;
            break;
          case i.Hc.TOOL_CALL:
            c++;
            break;
          default:
            return;
        }
        if (o !== e.reasoningParts.length || c !== e.toolCalls.length) return;
        const l = t ?? "",
          u = s.length > 0 ? s : l.length > 0 ? [l] : [];
        return u.length === a && u.join("") === l ? u : void 0;
      }
      function N(e) {
        return e.isRedacted ? {
          type: "redacted-reasoning",
          data: e.redactedData ?? "",
          ...I(e)
        } : {
          type: "reasoning",
          text: e.text,
          ...(void 0 !== e.signature ? {
            signature: e.signature
          } : {}),
          ...I(e)
        };
      }
      function U(e, t, {
        keepRawToolCallArgs: r,
        onSchemaSkew: n
      }) {
        const s = e.reasoningParts.map(N),
          o = e.toolCalls.map(e => function (e, t) {
            return {
              type: "tool-call",
              toolCallId: e.toolCallId,
              toolName: e.toolName,
              args: E(e),
              ...(t && void 0 !== e.rawToolCallArgs ? {
                providerOptions: {
                  cursor: {
                    rawToolCallArgs: e.rawToolCallArgs
                  }
                }
              } : {})
            };
          }(e, r)),
          a = D(e, t, n);
        if (void 0 === a) return [...s, ...(void 0 !== t && t.length > 0 ? [{
          type: "text",
          text: t
        }] : []), ...o];
        let c = 0,
          l = 0,
          u = 0;
        return e.assistantPartOrder.map(e => {
          switch (e) {
            case i.Hc.REASONING:
              return s[c++];
            case i.Hc.TEXT:
              return {
                type: "text",
                text: a[l++]
              };
            default:
              return o[u++];
          }
        });
      }
      function F(e) {
        switch (e) {
          case "user":
            return i.tB.USER;
          case "assistant":
            return i.tB.ASSISTANT;
          case "tool":
            return i.tB.TOOL;
          case "system":
            return i.tB.SYSTEM;
          default:
            return i.tB.UNSPECIFIED;
        }
      }
      function $(e) {
        if (!e || "object" != typeof e) return;
        const t = e,
          r = new i.pQ();
        let n = !1;
        if (t.anthropic?.cacheControl) {
          const e = new i.AC(),
            s = new i.X0();
          s.type = T(t.anthropic.cacheControl.type), e.cacheControl = s, r.anthropic = e, n = !0;
        }
        const s = function (e) {
          if (!e || "object" != typeof e) return;
          const t = new i.iG();
          let r = !1;
          if ("string" == typeof e.imageDescription && e.imageDescription.length > 0 && (t.imageDescription = T(e.imageDescription), r = !0), null !== e.imageDescriptions && "object" == typeof e.imageDescriptions) for (const [n, s] of Object.entries(e.imageDescriptions)) {
            const e = Number(n);
            Number.isInteger(e) && e >= 0 && "string" == typeof s && s.length > 0 && (t.imageDescriptions[e] = T(s), r = !0);
          }
          return "string" == typeof e.imageContentSha256 && e.imageContentSha256.length > 0 && (t.imageContentSha256 = T(e.imageContentSha256), r = !0), r ? t : void 0;
        }(t.cursor);
        return void 0 !== s && (r.cursor = s, n = !0), n ? r : void 0;
      }
      function L(e, t) {
        return `data:${"string" == typeof t && "" !== t.trim() ? T(t) : "image/png"};base64,${Buffer.from(e).toString("base64")}`;
      }
      function j(e) {
        const t = new i.nO();
        if (t.name = e.name, t.description = e.description, t.parameters = b.Struct.fromJsonString(JSON.stringify(e.parameters)), e.customToolFormat) {
          const r = new i.Am();
          r.type = e.customToolFormat.type, r.definition = e.customToolFormat.definition, r.syntax = e.customToolFormat.syntax, t.customToolFormat = r;
        }
        return t;
      }
      function G(e) {
        const t = new i.Vr();
        return t.name = e.name, t.id = e.id, t.type = e.type, e.options && (t.options = b.Struct.fromJson(e.options)), t;
      }
      function z(e) {
        return e.errorType === i.qL.INPUT_TOKEN_LIMIT || e.isInputTokenLimitError ? new n.R1(e.message) : e.errorType === i.qL.OUTPUT_TOKEN_LIMIT || e.isOutputTokenLimitError ? new n.YE(e.message) : (0, n.ud)(e.message) ?? new Error(e.message);
      }
      function H(e) {
        e.catch(() => {});
      }
      const W = (0, s.h)("@anysphere/chat-inference-proto:client");
      class K extends n.D5 {
        replaceMessage(e, t) {
          const r = this.messages.indexOf(e);
          return -1 !== r && (this.messages[r] = t, !0);
        }
      }
      function V(e, t) {
        if (Array.isArray(e.content)) {
          if ("user" === e.role) {
            const r = [...e.content];
            let n = !1;
            for (const e of t) {
              if (void 0 !== e.expContentIndex) continue;
              const t = r[e.partIndex];
              void 0 !== t && "image" === t.type && (r[e.partIndex] = {
                ...t,
                providerOptions: {
                  ...t.providerOptions,
                  cursor: {
                    ...t.providerOptions?.cursor,
                    imageDescription: e.description
                  }
                }
              }, n = !0);
            }
            return n ? {
              ...e,
              content: r
            } : void 0;
          }
          if ("tool" === e.role) {
            const r = [...e.content];
            let n = !1;
            for (const e of t) {
              if (void 0 === e.expContentIndex) continue;
              const t = r[e.partIndex];
              if (void 0 === t || "tool-result" !== t.type || !Array.isArray(t.experimental_content) || "image" !== t.experimental_content[e.expContentIndex]?.type) continue;
              const s = t.providerOptions?.cursor?.imageDescriptions ?? {};
              r[e.partIndex] = {
                ...t,
                providerOptions: {
                  ...t.providerOptions,
                  cursor: {
                    ...t.providerOptions?.cursor,
                    imageDescriptions: {
                      ...s,
                      [e.expContentIndex]: e.description
                    }
                  }
                }
              }, n = !0;
            }
            return n ? {
              ...e,
              content: r
            } : void 0;
          }
        }
      }
      function Y(e, t) {
        return void 0 === t || 0 === t.length ? e : {
          ...e,
          cursor: {
            ...e?.cursor,
            lineageTag: t
          }
        };
      }
      function Z(e, t) {
        if ("string" == typeof e) return e;
        let r = 0;
        return e.map(e => {
          if ("reasoning" !== e.type && "redacted-reasoning" !== e.type) return e;
          const n = t[r];
          return r += 1, void 0 === n || 0 === n.length ? e : {
            ...e,
            providerOptions: {
              ...e.providerOptions,
              cursor: {
                ...e.providerOptions?.cursor,
                lineageTag: n
              }
            }
          };
        });
      }
      class Q extends n.NT {
        constructor(e, t, r, n, s) {
          super(e), this.client = t, this.requestedModel = r, this.modelConfig = n, this.inferenceReason = s, this.protoBuilder = e;
        }
        applyImageDescriptions(e, t) {
          const r = new Map();
          for (const e of t.descriptions) {
            if (0 === e.description.length) continue;
            const t = r.get(e.messageIndex) ?? [];
            t.push(e), r.set(e.messageIndex, t);
          }
          for (const [t, n] of r) {
            const r = e[t];
            if (void 0 === r) continue;
            const s = V(r, n);
            void 0 !== s && this.replaceRequestMessage(e, t, s);
          }
        }
        applyLineageTags(e, t) {
          for (const {
            messageIndex: r,
            tag: n,
            reasoningTags: s
          } of t.tags) {
            const t = e[r];
            if (void 0 === t || "system" === t.role || 0 === n.length) continue;
            const o = Y(t.providerOptions, n);
            this.replaceRequestMessage(e, r, {
              ...t,
              ...("assistant" === t.role && s.length > 0 ? {
                content: Z(t.content, s)
              } : {}),
              providerOptions: o
            });
          }
        }
        replaceRequestMessage(e, t, r) {
          const n = e[t];
          void 0 !== n && this.protoBuilder.replaceMessage(n, r) && (e[t] = r);
        }
        stream(e, t, r, s) {
          const a = [],
            S = [];
          for (const e of r ?? []) "type" in e && "provider-defined" === e.type ? S.push(e) : a.push(e);
          const k = void 0 !== s?.maxTokens ? {
              ...this.modelConfig,
              maxTokens: s.maxTokens
            } : this.modelConfig,
            I = e.get(y) ?? this.requestedModel,
            x = this.builder.getMessages(),
            E = e.get(n.Gb)?.(),
            C = function (e) {
              const {
                  messages: t,
                  requestedModel: r,
                  tools: n,
                  providerDefinedTools: s,
                  modelConfig: o,
                  invocationId: a,
                  conversationId: c,
                  conversationGroupId: l,
                  automationId: u,
                  originatingFlow: d,
                  routingReason: p,
                  parentRequestId: m,
                  rootParentRequestId: h,
                  parentAgentToolCallId: f,
                  subagentType: g,
                  turnUnitId: y,
                  turnUnitType: w,
                  compactionEpoch: v,
                  summarizedMessageCount: _,
                  isSimulatedMsg: S,
                  simulatedMsgReason: k,
                  inferenceReason: I,
                  acceptedUnadvertisedToolNames: x
                } = e,
                E = new i.Zc();
              if (E.messages = t.map(R), E.tools = (n ?? []).map(j), E.providerDefinedTools = (s ?? []).map(G), E.acceptedUnadvertisedToolNames = [...(x ?? [])], E.requestedModel = new i.RK({
                modelId: r.modelId,
                maxMode: r.maxMode,
                parameters: r.parameters.map(e => new i.nF({
                  id: e.id,
                  value: e.value
                })),
                builtInModel: r.builtInModel
              }), a && (E.invocationId = a), c && (E.conversationId = c), l && (E.conversationGroupId = l), u && (E.automationId = u), d && (E.originatingFlow = d), p && (E.routingReason = p), m && (E.parentRequestId = m), h && (E.rootParentRequestId = h), f && (E.parentAgentToolCallId = f), g && (E.subagentType = g), y && (E.turnUnitId = y), w && (E.turnUnitType = w), void 0 !== v && (E.compactionEpoch = v), void 0 !== _ && (E.summarizedMessageCount = _), void 0 !== S && (E.isSimulatedMsg = S), void 0 !== k && (E.simulatedMsgReason = k), I && (E.inferenceReason = I), o) {
                const e = new i.DI();
                e.maxTokens = o.maxTokens, e.temperature = o.temperature, e.topP = o.topP, e.stopSequences = o.stopSequences ?? [], e.topK = o.topK, void 0 !== o.chatTemplateKwargs && (e.chatTemplateKwargs = b.Struct.fromJson(o.chatTemplateKwargs)), e.continueFinalMessage = o.continueFinalMessage, E.modelConfig = e;
              }
              return E;
            }({
              messages: x,
              requestedModel: I,
              tools: a,
              providerDefinedTools: S,
              modelConfig: k,
              invocationId: t,
              conversationId: e.get(l),
              conversationGroupId: e.get(u),
              automationId: e.get(d),
              originatingFlow: e.get(p),
              routingReason: e.get(w),
              parentRequestId: e.get(m),
              rootParentRequestId: e.get(h),
              parentAgentToolCallId: e.get(f),
              subagentType: e.get(g),
              turnUnitId: e.get(v),
              turnUnitType: e.get(_),
              compactionEpoch: e.get(n.Qt)?.(),
              summarizedMessageCount: e.get(n.Nf)?.(),
              isSimulatedMsg: E?.isSimulatedMsg,
              simulatedMsgReason: E?.simulatedMsgReason,
              inferenceReason: this.inferenceReason,
              acceptedUnadvertisedToolNames: s.acceptedUnadvertisedToolNames
            }),
            T = e.get(c),
            P = {};
          T && (P["x-request-id"] = T);
          try {
            const t = (0, o.mJ)(e);
            if (void 0 !== t) {
              const e = `00-${t.traceId}-${t.spanId}-${t.traceFlags.toString(16).padStart(2, "0")}`;
              P.traceparent = e, P["backend-traceparent"] = e;
            }
          } catch {}
          const A = this.client.stream(C, {
            signal: e.signal,
            headers: P
          });
          let J, B;
          const M = new Promise((e, t) => {
            J = e, B = t;
          });
          let q, O;
          H(M);
          const D = new Promise((e, t) => {
            q = e, O = t;
          });
          let N, U;
          H(D);
          const F = new Promise((e, t) => {
            N = e, U = t;
          });
          let $, L;
          H(F);
          const z = new Promise((e, t) => {
            $ = e, L = t;
          });
          let W, K;
          H(z);
          const V = new Promise((e, t) => {
            W = e, K = t;
          });
          H(V);
          return {
            fullStream: this.createFullStream(A, {
              resolveUsage: J,
              rejectUsage: B,
              resolveExtendedUsage: q,
              rejectExtendedUsage: O,
              resolveProviderMetadata: N,
              rejectProviderMetadata: U,
              resolveInvocationId: $,
              rejectInvocationId: L,
              resolveResponse: W,
              rejectResponse: K
            }, e, x),
            usage: M,
            extendedUsage: D,
            providerMetadata: F,
            invocationId: z,
            response: V
          };
        }
        async *createFullStream(e, t, r, s) {
          let o,
            i = !1,
            a = !1,
            c = !1,
            l = !1,
            u = !1,
            d = !1;
          try {
            try {
              for await (const d of e) {
                const e = this.protoResponseToStreamParts(d);
                if ("usage" === d.response.case) {
                  const e = d.response.value;
                  t.resolveUsage({
                    promptTokens: e.promptTokens,
                    completionTokens: e.completionTokens,
                    totalTokens: e.totalTokens ?? 0
                  }), i = !0;
                } else if ("extendedUsage" === d.response.case) {
                  const e = d.response.value;
                  t.resolveExtendedUsage({
                    inputTokens: e.inputTokens,
                    outputTokens: e.outputTokens,
                    cacheReadTokens: e.cacheReadTokens,
                    cacheWriteTokens: e.cacheWriteTokens,
                    reasoningTokens: e.reasoningTokens,
                    maxTokens: e.maxTokens
                  }), a = !0;
                } else if ("providerMetadata" === d.response.case) {
                  const e = d.response.value.metadata?.toJson();
                  t.resolveProviderMetadata(e), c = !0;
                } else if ("invocationId" === d.response.case) t.resolveInvocationId(d.response.value.invocationId), l = !0;else if ("responseInfo" === d.response.case) {
                  const e = d.response.value;
                  t.resolveResponse({
                    id: e.id,
                    modelId: e.model,
                    timestamp: new Date(Number(e.createdAt)),
                    messages: this.protoMessagesToResponseMessages(r, e),
                    error: e.errorMessage ? (0, n.ud)(e.errorMessage) ?? new Error(e.errorMessage) : void 0,
                    inferenceExtraData: e.inferenceExtraData ? this.protoExtraDataToInferenceExtraData(e.inferenceExtraData) : void 0,
                    supportsSelfSummary: e.supportsSelfSummary,
                    earlyCompactionContextTokenThreshold: e.earlyCompactionContextTokenThreshold,
                    selfSummaryFlavor: e.selfSummaryFlavor
                  }), u = !0;
                } else "error" === d.response.case ? o = z(d.response.value) : "imageDescriptions" === d.response.case ? this.applyImageDescriptions(s, d.response.value) : "lineageTags" === d.response.case && this.applyLineageTags(s, d.response.value);
                for (const t of e) yield t;
              }
            } catch (e) {
              o = e instanceof Error ? e : new Error(String(e));
            }
            d = !0;
          } finally {
            (d || void 0 !== o) && (i || (o ? t.rejectUsage(o) : t.resolveUsage({
              promptTokens: 0,
              completionTokens: 0,
              totalTokens: 0
            })), a || (o ? t.rejectExtendedUsage(o) : t.resolveExtendedUsage({
              inputTokens: 0,
              outputTokens: 0,
              cacheReadTokens: 0,
              cacheWriteTokens: 0,
              maxTokens: 0
            })), c || (o ? t.rejectProviderMetadata(o) : t.resolveProviderMetadata(void 0)), l || (o ? t.rejectInvocationId(o) : t.resolveInvocationId(crypto.randomUUID())), u || (o ? t.rejectResponse(o) : t.resolveResponse({
              id: "",
              modelId: "",
              timestamp: new Date(),
              messages: []
            })));
          }
          if (o) throw o;
        }
        protoResponseToStreamParts(e) {
          const t = [];
          switch (e.response.case) {
            case "textPart":
              {
                const r = e.response.value;
                r.isFinal ? t.push({
                  type: "finish",
                  finishReason: "stop",
                  usage: {
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  }
                }) : t.push({
                  type: "text-delta",
                  textDelta: r.text
                });
                break;
              }
            case "thinkingPart":
              {
                const r = e.response.value,
                  n = {
                    ...(!0 === r.isAlreadySummarized ? {
                      isAlreadySummarizedThinking: !0
                    } : {}),
                    ...(void 0 !== r.modelName && r.modelName.length > 0 ? {
                      modelName: r.modelName
                    } : {})
                  },
                  s = Object.keys(n).length > 0 ? {
                    providerOptions: {
                      cursor: n
                    }
                  } : {};
                void 0 !== r.redactedData ? t.push({
                  type: "redacted-reasoning",
                  data: r.redactedData,
                  ...s
                }) : (r.text.length > 0 || void 0 === r.signature) && t.push({
                  type: "reasoning",
                  textDelta: r.text,
                  ...s
                }), void 0 !== r.signature && t.push({
                  type: "reasoning-signature",
                  signature: r.signature
                });
                break;
              }
            case "toolCallPart":
              {
                const r = e.response.value;
                if (r.isComplete) {
                  let e;
                  try {
                    e = JSON.parse(r.args);
                  } catch {
                    e = {};
                  }
                  t.push({
                    type: "tool-call",
                    toolCallId: r.toolCallId,
                    toolName: r.toolName,
                    args: e
                  });
                } else r.toolName ? t.push({
                  type: "tool-call-streaming-start",
                  toolCallId: r.toolCallId,
                  toolName: r.toolName
                }) : t.push({
                  type: "tool-call-delta",
                  toolCallId: r.toolCallId,
                  toolName: "",
                  argsTextDelta: r.args
                });
                break;
              }
            case "error":
              t.push({
                type: "error",
                error: z(e.response.value)
              });
          }
          return t;
        }
        protoMessagesToResponseMessages(e, t) {
          return t.messages.map(r => {
            if ("assistant" === (r.role === i.tB.ASSISTANT ? "assistant" : r.role === i.tB.TOOL ? "tool" : "assistant")) {
              const n = U(r, r.content, {
                  keepRawToolCallArgs: !1,
                  onSchemaSkew: ({
                    missingFields: n
                  }) => W.warn(e, "Assistant response message decoded without fields of this schema", {
                    missingFields: n.join(","),
                    responseId: t.id,
                    messageId: r.id
                  })
                }),
                s = Y(M(r), r.lineageTag);
              return {
                id: r.id,
                role: "assistant",
                content: n,
                ...(void 0 !== s ? {
                  providerOptions: s
                } : {})
              };
            }
            {
              const e = Y(void 0, r.lineageTag);
              return {
                id: r.id,
                role: "tool",
                ...(void 0 !== e ? {
                  providerOptions: e
                } : {}),
                content: r.toolResult ? r.toolResult.parts.map(e => ({
                  type: "tool-result",
                  toolCallId: e.toolCallId,
                  toolName: e.toolName,
                  result: e.result?.toJson(),
                  isError: e.isError || void 0
                })) : []
              };
            }
          });
        }
        protoExtraDataToInferenceExtraData(e) {
          return {
            tokenLogprobs: e.tokenLogprobs.length ? e.tokenLogprobs.map(e => e.values) : void 0,
            tokenIds: e.tokenIds.length ? e.tokenIds.map(e => e.values.map(Number)) : void 0,
            promptTokenIds: e.promptTokenIds.length ? e.promptTokenIds.map(e => e.values.map(Number)) : void 0,
            extraTokens: e.extraTokens.length ? e.extraTokens.map(e => e.values.map(Number)) : void 0,
            extraLogprobs: e.extraLogprobs.length ? e.extraLogprobs.map(e => e.values) : void 0,
            routingMatrix: e.routingMatrix.length ? e.routingMatrix.map(e => e.values.map(e => "" === e ? null : e)) : void 0
          };
        }
      }
      class X extends n.uo {
        stream(...e) {
          const t = super.stream(...e);
          for (const e of [t.response, t.usage, t.extendedUsage, t.providerMetadata, t.invocationId]) H(e);
          return t;
        }
      }
      class ee {
        constructor(e, t, r, n, s) {
          this.client = e, this.requestedModel = t, this.middleware = r, this.modelConfig = n, this.inferenceReason = s;
        }
        getExecutor(e) {
          const t = new K(e),
            r = new Q(t, this.client, this.requestedModel, this.modelConfig, this.inferenceReason);
          return new X(this.middleware ? this.middleware(r) : r);
        }
        getModelId() {
          return this.requestedModel.modelId;
        }
      }
      class te {
        constructor(e, t, r, n) {
          this.client = e, this.requestedModel = t, this.modelConfig = r, this.inferenceReason = n;
        }
        getSession(e) {
          return new ee(this.client, this.requestedModel, e, this.modelConfig, this.inferenceReason);
        }
        getProviderName() {
          return "proto";
        }
        getModelId() {
          return this.requestedModel.modelId;
        }
        getThinkingDetails() {}
      }
      function re(e, t, r, n) {
        return new te(e, t, r, n);
      }
    }