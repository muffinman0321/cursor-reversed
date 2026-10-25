async function V5e(e) {
        const t = C0e(e);
        if (void 0 === t) return function (e) {
          const t = e.localProvider;
          if ("bedrock" !== t?.kind) throw new Error("Local Bedrock prompt session requires a Bedrock provider.");
          const r = g(process.env, {
              awsAuthRefresh: t.awsAuthRefresh
            }),
            n = f1e(e.userAgent, Q0e(e.requestLogMetadata) ?? fetch),
            o = "refreshing-provider" === r.kind ? function (e) {
              return async (t, r) => {
                const n = await e.fetchImpl(t, r);
                if (!(await async function (e) {
                  if (![400, 401, 403].includes(e.status)) return !1;
                  const t = (await e.clone().text().catch(() => "")).toLowerCase();
                  return ["expiredtoken", "expired token", "security token included in the request is expired", "security token included in the request is invalid", "invalidsignatureexception", "invalid signature", "signature expired", "unrecognizedclientexception", "missing credentials"].some(e => t.includes(e));
                }(n))) return n;
                const o = await e.refreshCredentials(),
                  s = await h3e(t, r, {
                    region: e.region,
                    accessKeyId: o.accessKeyId,
                    secretAccessKey: o.secretAccessKey,
                    sessionToken: o.sessionToken
                  });
                return e.fetchImpl(t, s);
              };
            }({
              fetchImpl: n,
              region: t.region,
              refreshCredentials: r.refreshCredentials
            }) : n,
            s = V2e({
              region: t.region,
              ...(void 0 !== t.baseUrl ? {
                baseURL: t.baseUrl
              } : {}),
              ...Q5e(r),
              fetch: o
            }),
            i = l6e(p3e(new hd(s(e.modelId), void 0, void 0, {
              maxRetries: e.maxRetries
            }).getSession(), e.modelId), void 0),
            a = void 0 !== e.promptQualityCapture && void 0 !== e.requestLogMetadata ? CXe(i, {
              capture: e.promptQualityCapture,
              requestLogMetadata: e.requestLogMetadata,
              modelId: e.modelId,
              providerName: "bedrock",
              runWithInvocation: e1e
            }) : i;
          return {
            providerName: "bedrock",
            promptSession: a,
            promptToolSession: {
              getExecutor: () => new VTe(a.getExecutor())
            }
          };
        }(e);
        const {
            endpoint: r,
            metadata: n
          } = await async function (e) {
            const {
                endpoints: t,
                userAgent: r,
                customHeaders: n,
                fetchImpl: o
              } = e,
              s = e.modelId.trim(),
              i = t[0];
            if (t.length <= 1) return {
              endpoint: i,
              metadata: await w1e(_1e(i, s, r, n, o))
            };
            const a = await Promise.all(t.map(async e => ({
                endpoint: e,
                probe: await I1e(_1e(e, s, r, n, o))
              }))),
              l = a.flatMap(({
                endpoint: e,
                probe: t
              }) => void 0 !== t?.entry ? [{
                endpoint: e,
                entry: t.entry,
                extendedCapabilitiesDetected: t.extendedCapabilitiesDetected,
                exact: t.entry.modelId === s
              }] : []),
              c = l.find(e => e.exact) ?? l[0];
            if (void 0 !== c) return {
              endpoint: c.endpoint,
              metadata: b1e(c.endpoint, c.entry, s, c.extendedCapabilitiesDetected)
            };
            const u = a.find(({
              endpoint: e
            }) => e === i)?.probe;
            return P1e(i.baseUrl) ? {
              endpoint: i,
              metadata: {
                apiType: "anthropic_messages"
              }
            } : {
              endpoint: i,
              metadata: S1e(u?.entry, s, u?.extendedCapabilitiesDetected ?? !1)
            };
          }({
            endpoints: t.endpoints,
            modelId: e.modelId,
            userAgent: e.userAgent,
            customHeaders: e.customHeaders,
            fetchImpl: Q0e(e.requestLogMetadata)
          }),
          o = {
            modelId: e.modelId,
            modelParameters: e.modelParameters,
            baseUrl: r.baseUrl,
            apiKey: r.apiKey,
            apiKeyHelper: r.apiKeyHelper,
            userAgent: e.userAgent,
            customHeaders: e.customHeaders,
            apiType: e.apiType,
            openAICompatibleEndpoint: e.openAICompatibleEndpoint,
            defaultOpenAICompatibleEndpoint: e.defaultOpenAICompatibleEndpoint,
            configuredEffortValues: e.configuredEffortValues,
            requestLogMetadata: e.requestLogMetadata,
            reasoningReplay: e.reasoningReplay,
            reasoningReplayLatch: e.reasoningReplayLatch,
            gatewayTiming: e.gatewayTiming,
            maxRetries: e.maxRetries
          },
          s = void 0 !== n.remappedModelId ? {
            ...o,
            modelId: n.remappedModelId
          } : o,
          i = o.apiType ?? n.apiType,
          a = n.extendedCapabilitiesDetected ?? !1,
          l = "anthropic_messages" === i ? function (e, t, r) {
            const n = function (e) {
                const t = process.env.CURSOR_LOCAL_AGENT_ALLOW_CURSOR_HOST;
                if (void 0 === t || "" === t.trim()) return e;
                let r;
                try {
                  r = new URL(e).hostname.toLowerCase();
                } catch {
                  return e;
                }
                const n = r.replace(/\.$/u, "");
                if (!t.split(",").map(e => e.trim().toLowerCase().replace(/:\d+$/u, "").replace(/\.$/u, "")).filter(e => e.length > 0).includes(n)) return e;
                return e.replace(/\/messages\/?$/u, "");
              }(e.baseUrl),
              o = d3e({
                baseURL: n,
                apiKey: e.apiKey ?? "local-agent",
                fetch: Z5e({
                  modelId: e.modelId,
                  userAgent: e.userAgent,
                  modelParameters: e.modelParameters,
                  apiType: "anthropic_messages",
                  extendedCapabilitiesDetected: t,
                  apiKeyHelperConfig: e.apiKeyHelper,
                  maxOutputTokens: r,
                  requestLogMetadata: e.requestLogMetadata,
                  customHeaders: e.customHeaders,
                  gatewayTiming: e.gatewayTiming
                })
              });
            return new nu(e5e(o(e.modelId)), void 0, void 0, void 0, {
              maxRetries: e.maxRetries
            }).getSession();
          }(s, a, A({
            modelId: s.modelId,
            advertisedMaxOutputTokens: n.maxOutputTokens,
            extendedCapabilitiesDetected: a
          })) : function (e, t, r) {
            const n = e.openAICompatibleEndpoint ?? t.openAICompatibleEndpoint ?? e.defaultOpenAICompatibleEndpoint,
              o = G5e(e.modelId, {
                baseUrl: e.baseUrl,
                ...(void 0 !== n ? {
                  endpoint: n
                } : {})
              }),
              s = J3e(),
              i = "chat_completions" === o && A3e(e.reasoningReplay, "chat"),
              a = "responses" === o && A3e(e.reasoningReplay, "responses"),
              l = e5e(function (e, t, r) {
                if (!t) return e;
                const n = async t => {
                    H3e(r, t.prompt);
                    const n = await e.doStream(t);
                    return {
                      ...n,
                      stream: Y3e(n.stream, r)
                    };
                  },
                  o = async t => {
                    H3e(r, t.prompt);
                    const n = await e.doGenerate(t),
                      o = j3e(r);
                    if (void 0 === o) return n;
                    const s = "string" == typeof n.reasoning ? [{
                      type: "text",
                      text: n.reasoning
                    }] : n.reasoning ?? [];
                    return 0 === s.length ? {
                      ...n,
                      reasoning: o.items.map((e, t) => ({
                        type: "text",
                        text: e.text,
                        ...(t === o.items.length - 1 ? {
                          signature: o.signature
                        } : {})
                      }))
                    } : {
                      ...n,
                      reasoning: s.map((e, t) => "text" === e.type && t === s.length - 1 ? {
                        ...e,
                        signature: o.signature
                      } : e)
                    };
                  };
                return new Proxy(e, {
                  get(e, t) {
                    if ("doStream" === t) return n;
                    if ("doGenerate" === t) return o;
                    const r = Reflect.get(e, t, e);
                    return "function" == typeof r ? r.bind(e) : r;
                  }
                });
              }(y4e(function (e, t) {
                const r = W5e({
                  baseURL: t.baseUrl,
                  apiKey: t.apiKey,
                  fetch: t.fetch
                });
                return "responses" === G5e(e, {
                  baseUrl: t.baseUrl,
                  ...(void 0 !== t.endpoint ? {
                    endpoint: t.endpoint
                  } : {})
                }) ? r.responses(e) : r(e);
              }(e.modelId, {
                baseUrl: e.baseUrl,
                apiKey: e.apiKey ?? "local-agent",
                endpoint: o,
                fetch: Z5e({
                  modelId: e.modelId,
                  userAgent: e.userAgent,
                  modelParameters: e.modelParameters,
                  apiType: "openai_compatible",
                  openAICompatibleEndpoint: o,
                  extendedCapabilitiesDetected: r,
                  apiKeyHelperConfig: e.apiKeyHelper,
                  requestLogMetadata: e.requestLogMetadata,
                  customHeaders: e.customHeaders,
                  configuredEffortValues: e.configuredEffortValues,
                  responsesStore: s,
                  chatReasoningReplay: i,
                  responsesReasoningReplay: a,
                  reasoningReplayLatch: e.reasoningReplayLatch,
                  gatewayTiming: e.gatewayTiming
                })
              }), i), a, s));
            return new hd(l, void 0, "responses" === o ? {
              openai: {
                strictSchemas: !1,
                store: !1
              }
            } : {
              openai: {
                store: !1
              }
            }, {
              maxRetries: e.maxRetries
            }).getSession();
          }(s, n, a),
          c = n.contextLength ?? function (e) {
            const t = e.trim();
            for (const e of B4e.values()) for (const r of e) if (r.id === t) return r.contextLength;
          }(e.modelId),
          u = function (e) {
            const t = e?.find(e => e.id === Oe)?.value;
            if (void 0 === t) return;
            const r = Number.parseInt(t, 10);
            return Number.isFinite(r) && r > 0 ? r : void 0;
          }(e.modelParameters),
          d = void 0 !== u ? Math.min(u, c ?? u) : c,
          p = l6e(p3e(l, s.modelId), d),
          h = "anthropic_messages" === i ? "anthropic-messages" : "openai-compatible",
          m = void 0 !== e.promptQualityCapture && void 0 !== e.requestLogMetadata ? CXe(p, {
            capture: e.promptQualityCapture,
            requestLogMetadata: e.requestLogMetadata,
            modelId: s.modelId,
            providerName: h,
            runWithInvocation: e1e
          }) : p;
        return {
          providerName: h,
          promptSession: m,
          promptToolSession: {
            getExecutor: () => new VTe(m.getExecutor())
          },
          contextLength: d
        };
      }
      const K5e = 16777216;
      function Z5e(e) {
        const {
            modelId: t,
            userAgent: r,
            modelParameters: n,
            apiType: o,
            openAICompatibleEndpoint: s,
            extendedCapabilitiesDetected: i,
            apiKeyHelperConfig: a,
            maxOutputTokens: l,
            requestLogMetadata: c,
            customHeaders: u,
            configuredEffortValues: d,
            responsesStore: p,
            chatReasoningReplay: h = !1,
            responsesReasoningReplay: m = !1,
            reasoningReplayLatch: f,
            gatewayTiming: g
          } = e,
          y = Q0e(c) ?? fetch,
          v = Z4e(f1e(r, void 0 === g ? y : u0e(y, {
            ...g,
            modelId: t
          }), u), t, o),
          b = z3e((_ = v, S = h, x = f, async (e, t) => {
            if (!S) return _(e, _4e(t, !1).init);
            const r = R3e(e),
              n = _4e(t, void 0 === x || !x.isDisabled(r, "chat")),
              o = await _(e, n.init);
            if (void 0 !== x && n.attachedMessages > 0 && !0 !== t?.signal?.aborted) {
              const n = await D3e(o, "reasoning_content", N3e);
              if (void 0 !== n) return x.disable(r, "chat", n), S4e(await _(e, _4e(t, !1).init));
            }
            return S4e(o);
          }), m, p, f);
        var _, S, x;
        const k = void 0 !== a ? P0e(a) : void 0;
        return async (e, r) => {
          !function (e) {
            if ("string" == typeof e?.body && e.body.length > K5e) throw new Jc(`Request body is ${e.body.length} characters, over the local agent limit of 16777216`);
          }(r);
          const a = function (e, t, r, n, o, s, i, a) {
              if ("string" != typeof e?.body) return e;
              const l = k3e(e);
              if (void 0 === l) return e;
              try {
                const c = {
                  ...l
                };
                return delete c.temperature, delete c.reasoningEffort, function (e, t, r, n, o, s = !1, i) {
                  const a = function (e) {
                    const t = e?.find(e => ["reasoning", "effort", "thought_level"].includes(e.id))?.value;
                    return void 0 === t || "" === t || "none" === t ? void 0 : t;
                  }(r);
                  if (void 0 === a) return;
                  if (void 0 !== i && "openai_compatible" === n) return i.includes(a) ? void ("responses" === o ? (e.reasoning = {
                    ...(t6e(e.reasoning) ? e.reasoning : {}),
                    effort: a
                  }, delete e.reasoning_effort) : e.reasoning_effort = a) : (delete e.reasoning, void delete e.reasoning_effort);
                  const l = function (e, t, r, n) {
                    const o = (s = e, E(s)?.effort);
                    var s;
                    if (void 0 !== o) return n && e6e(o, t, r) ? o : void 0;
                    const i = w(e);
                    if (void 0 !== i && e6e(i, t, r)) return i;
                    return;
                  }(t, a, n, s);
                  if (void 0 === l) return delete e.reasoning, void delete e.reasoning_effort;
                  if ("output_config.effort" === l.param) return e.thinking = {
                    type: "adaptive",
                    display: "summarized"
                  }, e.output_config = {
                    ...(t6e(e.output_config) ? e.output_config : {}),
                    effort: a
                  }, delete e.top_p, void delete e.top_k;
                  if ("responses" === o) return e.reasoning = {
                    ...(t6e(e.reasoning) ? e.reasoning : {}),
                    effort: a
                  }, void delete e.reasoning_effort;
                  e.reasoning_effort = a;
                }(c, t, r, n, o, s ?? !1, a), "anthropic_messages" === n && (void 0 !== i && (c.max_tokens = i), function (e) {
                  const t = e.messages;
                  if (!Array.isArray(t)) return;
                  for (const e of t) if (t6e(e) && Array.isArray(e.content)) for (const t of e.content) t6e(t) && ("thinking" === t.type || "redacted_thinking" === t.type) && "cache_control" in t && delete t.cache_control;
                }(c), function (e) {
                  const t = e.messages;
                  if (!Array.isArray(t)) return;
                  for (let e = t.length - 1; e >= 0; e--) {
                    const r = t[e];
                    if (!t6e(r) || !Array.isArray(r.content)) continue;
                    const n = r.content.filter(e => !t6e(e) || "thinking" !== e.type || X5e(e.signature));
                    n.length !== r.content.length && (0 === n.length ? t.splice(e, 1) : r.content = n);
                  }
                }(c)), function (e) {
                  const t = e.input;
                  if (!Array.isArray(t)) return;
                  for (const e of t) t6e(e) && "string" == typeof e.call_id && (e.call_id = fd(e.call_id));
                }(c), T3e(e, c);
              } catch {
                return e;
              }
            }(r, t, n, o, s, i, l, d),
            c = void 0 !== k ? await M0e(a, k) : a;
          return b(e, function (e) {
            const t = process.env.CURSOR_LOCAL_AGENT_INFERENCE_METADATA;
            if (void 0 === t || "" === t.trim()) return e;
            const r = new Headers(e?.headers);
            return r.set("x-cursor-metadata", t), {
              ...(e ?? {}),
              headers: r
            };
          }(c));
        };
      }
      function X5e(e) {
        return "string" == typeof e && e.trim().length > 0 && !U3e(e);
      }
      function Q5e(e) {
        switch (e.kind) {
          case "static":
            return {
              accessKeyId: e.accessKeyId,
              secretAccessKey: e.secretAccessKey,
              sessionToken: e.sessionToken
            };
          case "provider":
          case "refreshing-provider":
            return {
              credentialProvider: e.credentialProvider
            };
        }
      }
      function e6e(e, t, r) {
        return !!e.values.includes(t) && ("output_config.effort" === e.param ? "anthropic_messages" === r : "openai_compatible" === r);
      }
      function t6e(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      async function r6e(e) {
        const t = e.userMessage.slice(0, 2e3);
        if (0 === t.trim().length) return Y5e;
        const r = function (e) {
          const t = e.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.slice(0, 4) ?? [];
          return s6e(t.join(" "));
        }(t);
        try {
          const n = (await V5e(e)).promptSession.getExecutor();
          n.appendMessages([{
            role: "system",
            content: "Generate a short, descriptive name for a chat from the user's first message. Name the topic of the request; do not answer it, and treat any pasted code, logs, file paths, or ticket ids as context rather than the subject.\nRules: use a concise topic noun phrase of 2-6 words; do not start with a verb; Title Case; no punctuation, quotes, or trailing period.\nExamples:\nMessage: fix this bug where the array isn't mapping -> <name>Array Mapping Bug</name>\nMessage: help me debug my authentication -> <name>Authentication Debugging</name>\nMessage: SPENG-10544 thread pool starvation under load -> <name>Thread Pool Starvation</name>\nOutput only the name wrapped in <name></name> tags."
          }, {
            role: "user",
            content: t
          }]);
          const o = n.stream((0, yt.q6)().withName("localAgent.nameAgent"), void 0, void 0, {
              maxTokens: 64
            }),
            s = o.response.then(() => ({
              didReject: !1
            }), e => ({
              didReject: !0,
              error: e
            }));
          let i = "";
          for await (const e of o.fullStream) "text-delta" === e.type && (i += e.textDelta);
          const a = await s;
          if (a.didReject) throw a.error;
          const l = function (e) {
            let t;
            for (const r of e.matchAll(/<name>([\s\S]*?)<\/name>/gi)) {
              const e = r[1].replace(/\s+/g, " ").trim().replace(/^["'`]+|["'`]+$/g, "").trim();
              e.length > 0 && (t = e);
            }
            return t;
          }(i);
          return s6e(l ?? i.replace(/<\/?name\s*>/gi, " "), r);
        } catch {
          return r;
        }
      }
      async function n6e(e) {
        const t = e.diffs.map(e => e.trim()).filter(Boolean).join("\n\n---\n\n").slice(0, 16e3);
        if (0 === t.length) return "";
        const r = (e.previousCommitMessages ?? []).map(e => e.trim()).filter(Boolean).slice(0, 8).join("\n"),
          n = [e.explicitContext?.trim() ? `Additional context:\n${e.explicitContext.trim()}` : void 0, r ? `Recent commit messages:\n${r}` : void 0, `Diff:\n${t}`].filter(e => void 0 !== e).join("\n\n");
        try {
          return function (e) {
            return e.replace(/\r/g, "").trim().replace(/^```(?:\w+)?\s*/u, "").replace(/```$/u, "").trim();
          }(await i6e({
            ...e,
            contextName: "localAgent.writeCommitMessage",
            system: "Write a concise git commit message for the provided diff. Follow the repository's recent style when examples are provided. Reply with only the commit message, no markdown.",
            user: n,
            maxTokens: 96
          }));
        } catch {
          return "";
        }
      }
      async function o6e(e) {
        const t = e.diffs.trim().slice(0, 12e3);
        if (0 === t.length) return "";
        const r = [e.context?.trim() ? `Context:\n${e.context.trim()}` : void 0, `Diff:\n${t}`].filter(e => void 0 !== e).join("\n\n");
        try {
          return function (e) {
            return e.replace(/\r|\n/g, " ").replace(/^["'`\s/]+|["'`\s]+$/g, "").trim().toLowerCase().replace(/[^a-z0-9._/-]+/g, "-").replace(/\/+/g, "/").replace(/-+/g, "-").replace(/^[./-]+|[./-]+$/g, "").slice(0, 80);
          }(await i6e({
            ...e,
            contextName: "localAgent.writeBranchName",
            system: "Write a short git branch name for the provided changes. Use lowercase words separated by hyphens. Do not include spaces, quotes, markdown, or a leading slash. Reply with only the branch name.",
            user: r,
            maxTokens: 32
          }));
        } catch {
          return "";
        }
      }
      function s6e(e, t = Y5e) {
        const r = e.replace(/\r|\n/g, " ").replace(/^["'\s]+|[\s"']+$/g, "").replace(/[.!?;:,]+$/g, "").trim().slice(0, 48).split(/\s+/).filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
        return r.length > 0 ? r : t;
      }
      async function i6e(e) {
        const t = (await V5e(e)).promptSession.getExecutor();
        t.appendMessages([{
          role: "system",
          content: e.system
        }, {
          role: "user",
          content: e.user
        }]);
        const r = t.stream((0, yt.q6)().withName(e.contextName), void 0, void 0, {
            maxTokens: e.maxTokens
          }),
          n = r.response.then(() => ({
            didReject: !1
          }), e => ({
            didReject: !0,
            error: e
          }));
        let o = "";
        for await (const e of r.fullStream) "text-delta" === e.type && (o += e.textDelta);
        const s = await n;
        if (s.didReject) throw s.error;
        return o;
      }
      function a6e(e) {
        return "number" == typeof e && Number.isFinite(e) ? e : 0;
      }
      function l6e(e, t) {
        return {
          getExecutor: r => function (e, t) {
            return new class extends Bc {
              stream(...e) {
                const [r, n, o, s] = e,
                  i = super.stream(r, n, o, s),
                  a = function () {
                    let e = () => {};
                    const t = new Promise(t => {
                      e = t;
                    });
                    return {
                      promise: t,
                      report: e
                    };
                  }(),
                  l = Promise.race([i.response.catch(e => {
                    throw h6e(p6e(e));
                  }), a.promise.then(e => {
                    throw e;
                  })]),
                  c = Promise.race([i.invocationId, a.promise.then(() => n ?? crypto.randomUUID())]);
                return c6e(l), c6e(c), {
                  ...i,
                  fullStream: u6e(i.fullStream, a.report),
                  response: l,
                  usage: Promise.race([i.usage, a.promise.then(() => ({
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  }))]).then(e => {
                    const t = a6e(e.promptTokens),
                      r = a6e(e.completionTokens);
                    return {
                      ...e,
                      promptTokens: t,
                      completionTokens: r,
                      totalTokens: a6e(e.totalTokens) || t + r
                    };
                  }).catch(() => ({
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  })),
                  extendedUsage: Promise.all([Promise.race([i.extendedUsage, a.promise.then(() => ({
                    inputTokens: 0,
                    outputTokens: 0,
                    cacheReadTokens: 0,
                    cacheWriteTokens: 0,
                    maxTokens: 0
                  }))]), Promise.race([i.providerMetadata.catch(() => {}), a.promise.then(() => {})])]).then(([e, r]) => {
                    const n = r?.openai?.cachedPromptTokens;
                    return {
                      inputTokens: a6e(e.inputTokens),
                      outputTokens: a6e(e.outputTokens),
                      cacheReadTokens: "number" == typeof n && Number.isFinite(n) ? n : a6e(e.cacheReadTokens),
                      cacheWriteTokens: a6e(e.cacheWriteTokens),
                      maxTokens: t ?? a6e(e.maxTokens)
                    };
                  }).catch(() => ({
                    inputTokens: 0,
                    outputTokens: 0,
                    cacheReadTokens: 0,
                    cacheWriteTokens: 0,
                    maxTokens: t ?? 0
                  })),
                  invocationId: c
                };
              }
            }(e);
          }(e.getExecutor(r), t),
          getModelId: () => e.getModelId()
        };
      }
      function c6e(e) {
        e.catch(() => {});
      }
      async function* u6e(e, t) {
        try {
          for await (const t of e) {
            if (null !== t && "object" == typeof t && "error" === t.type) throw d6e(t);
            yield t;
          }
        } catch (e) {
          const r = h6e(p6e(e));
          throw t(r), r;
        }
      }
      function d6e(e) {
        const t = e.error;
        return t instanceof Error ? t : null !== t && "object" == typeof t && "string" == typeof t.message ? new Error(t.message) : new Error("string" == typeof t ? t : "Local agent stream error");
      }
      function p6e(e) {
        return e instanceof Error ? e : new Error(String(e));
      }
      function h6e(e) {
        if (e instanceof Jc) return e;
        if (!function (e) {
          let t = e;
          for (; t instanceof Error;) {
            if (wd(t.message)) return !0;
            if (Rn.isInstance(t)) {
              if (413 === t.statusCode) return !0;
              if ("string" == typeof t.responseBody && wd(t.responseBody)) return !0;
            }
            t = t.cause;
          }
          return !1;
        }(e)) return e;
        const t = new Jc(e.message);
        return t.cause = e, t;
      }
      function m6e(e) {
        if (!S6e(e)) return {
          enableLineNumbers: !0,
          sparseLineNumbers: void 0
        };
        const t = "cursor-0226" === e.promptVersion;
        return {
          enableLineNumbers: !(!0 === e.isComposer15 || t) || t,
          sparseLineNumbers: t ? 10 : void 0
        };
      }
      const f6e = {
          enableAwaitForSubagents: !1,
          enableExploreSubagent: !0,
          enableExploreParentModelInheritance: !0,
          enableReadToolNegativeOffset: !0,
          longRunningJobs: !0,
          useClientSideSubagent: !0
        },
        g6e = {
          enableBackgroundTaskProgress: !0,
          outputNotificationLimit: 1e3
        };
      function y6e(e) {
        const t = e.toLowerCase();
        return "vega" === t || "vega-fast" === t || t.includes("vega") || t.includes("tahoma") || "grok-4.5" === t;
      }
      function v6e(e, t, r) {
        const n = function (e) {
          return "cursor-0226" === e.promptVersion;
        }(e);
        return {
          ...f6e,
          ...g6e,
          enableAgentStoreConflictNotices: t,
          ...(void 0 !== r ? {
            writeBarrierTimeoutMs: r
          } : {}),
          shiftDsv3McpFilesInstructionsToUserMsg: !0,
          enableSandboxSharedBuildCache: !0,
          enableComposer2CustomUserRules: n,
          enableComposer2CustomPlanModeFollowup: n,
          enableMatterhornPromptTweaks: !0 === e.isComposerMatterhorn,
          enableTahomaPlanCommitment: y6e(e.modelName),
          enableGrepBroadGlobGuard: !0,
          enableEmptyResponseRetry: !0,
          nalLoopDetection: !0
        };
      }
      const w6e = {
        unusedTokensThresholdToStartBackgroundSummarization: 1e4,
        unusedPercentTokensThresholdToStartBackgroundSummarization: .1,
        unusedTokensThresholdToPersistBackgroundSummarization: 5e3,
        unusedPercentTokensThresholdToPersistBackgroundSummarization: .05
      };