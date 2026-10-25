async function iFe(e) {
        const t = DJe(e);
        if (void 0 === t) return function (e) {
          const t = e.localProvider;
          if ("bedrock" !== t?.kind) throw new Error("Local Bedrock prompt session requires a Bedrock provider.");
          const r = g(process.env, {
              awsAuthRefresh: t.awsAuthRefresh
            }),
            n = EOe(e.userAgent, lOe(e.requestLogMetadata) ?? fetch),
            s = "refreshing-provider" === r.kind ? function (e) {
              return async (t, r) => {
                const n = await e.fetchImpl(t, r);
                if (!(await async function (e) {
                  if (![400, 401, 403].includes(e.status)) return !1;
                  const t = (await e.clone().text().catch(() => "")).toLowerCase();
                  return ["expiredtoken", "expired token", "security token included in the request is expired", "security token included in the request is invalid", "invalidsignatureexception", "invalid signature", "signature expired", "unrecognizedclientexception", "missing credentials"].some(e => t.includes(e));
                }(n))) return n;
                const s = await e.refreshCredentials(),
                  o = await xDe(t, r, {
                    region: e.region,
                    accessKeyId: s.accessKeyId,
                    secretAccessKey: s.secretAccessKey,
                    sessionToken: s.sessionToken
                  });
                return e.fetchImpl(t, o);
              };
            }({
              fetchImpl: n,
              region: t.region,
              refreshCredentials: r.refreshCredentials
            }) : n,
            o = iDe({
              region: t.region,
              ...(void 0 !== t.baseUrl ? {
                baseURL: t.baseUrl
              } : {}),
              ...uFe(r),
              fetch: s
            }),
            i = vFe(kDe(new $c(o(e.modelId), void 0, void 0, {
              maxRetries: e.maxRetries
            }).getSession(), e.modelId), void 0),
            a = void 0 !== e.promptQualityCapture && void 0 !== e.requestLogMetadata ? DRe(i, {
              capture: e.promptQualityCapture,
              requestLogMetadata: e.requestLogMetadata,
              modelId: e.modelId,
              providerName: "bedrock",
              runWithInvocation: uOe
            }) : i;
          return {
            providerName: "bedrock",
            promptSession: a,
            promptToolSession: {
              getExecutor: () => new Dse(a.getExecutor())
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
                fetchImpl: s
              } = e,
              o = e.modelId.trim(),
              i = t[0];
            if (t.length <= 1) return {
              endpoint: i,
              metadata: await POe(ROe(i, o, r, n, s))
            };
            const a = await Promise.all(t.map(async e => ({
                endpoint: e,
                probe: await NOe(ROe(e, o, r, n, s))
              }))),
              c = a.flatMap(({
                endpoint: e,
                probe: t
              }) => void 0 !== t?.entry ? [{
                endpoint: e,
                entry: t.entry,
                extendedCapabilitiesDetected: t.extendedCapabilitiesDetected,
                exact: t.entry.modelId === o
              }] : []),
              l = c.find(e => e.exact) ?? c[0];
            if (void 0 !== l) return {
              endpoint: l.endpoint,
              metadata: AOe(l.endpoint, l.entry, o, l.extendedCapabilitiesDetected)
            };
            const u = a.find(({
              endpoint: e
            }) => e === i)?.probe;
            return UOe(i.baseUrl) ? {
              endpoint: i,
              metadata: {
                apiType: "anthropic_messages"
              }
            } : {
              endpoint: i,
              metadata: MOe(u?.entry, o, u?.extendedCapabilitiesDetected ?? !1)
            };
          }({
            endpoints: t.endpoints,
            modelId: e.modelId,
            userAgent: e.userAgent,
            customHeaders: e.customHeaders,
            fetchImpl: lOe(e.requestLogMetadata)
          }),
          s = {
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
          o = void 0 !== n.remappedModelId ? {
            ...s,
            modelId: n.remappedModelId
          } : s,
          i = s.apiType ?? n.apiType,
          a = n.extendedCapabilitiesDetected ?? !1,
          c = "anthropic_messages" === i ? function (e, t, r) {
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
              s = SDe({
                baseURL: n,
                apiKey: e.apiKey ?? "local-agent",
                fetch: cFe({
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
            return new bc(dNe(s(e.modelId)), void 0, void 0, void 0, {
              maxRetries: e.maxRetries
            }).getSession();
          }(o, a, P({
            modelId: o.modelId,
            advertisedMaxOutputTokens: n.maxOutputTokens,
            extendedCapabilitiesDetected: a
          })) : function (e, t, r) {
            const n = e.openAICompatibleEndpoint ?? t.openAICompatibleEndpoint ?? e.defaultOpenAICompatibleEndpoint,
              s = sFe(e.modelId, {
                baseUrl: e.baseUrl,
                ...(void 0 !== n ? {
                  endpoint: n
                } : {})
              }),
              o = eqe(),
              i = "chat_completions" === s && UDe(e.reasoningReplay, "chat"),
              a = "responses" === s && UDe(e.reasoningReplay, "responses"),
              c = dNe(function (e, t, r) {
                if (!t) return e;
                const n = async t => {
                    rqe(r, t.prompt);
                    const n = await e.doStream(t);
                    return {
                      ...n,
                      stream: oqe(n.stream, r)
                    };
                  },
                  s = async t => {
                    rqe(r, t.prompt);
                    const n = await e.doGenerate(t),
                      s = ZDe(r);
                    if (void 0 === s) return n;
                    const o = "string" == typeof n.reasoning ? [{
                      type: "text",
                      text: n.reasoning
                    }] : n.reasoning ?? [];
                    return 0 === o.length ? {
                      ...n,
                      reasoning: s.items.map((e, t) => ({
                        type: "text",
                        text: e.text,
                        ...(t === s.items.length - 1 ? {
                          signature: s.signature
                        } : {})
                      }))
                    } : {
                      ...n,
                      reasoning: o.map((e, t) => "text" === e.type && t === o.length - 1 ? {
                        ...e,
                        signature: s.signature
                      } : e)
                    };
                  };
                return new Proxy(e, {
                  get(e, t) {
                    if ("doStream" === t) return n;
                    if ("doGenerate" === t) return s;
                    const r = Reflect.get(e, t, e);
                    return "function" == typeof r ? r.bind(e) : r;
                  }
                });
              }(Cqe(function (e, t) {
                const r = nFe({
                  baseURL: t.baseUrl,
                  apiKey: t.apiKey,
                  fetch: t.fetch
                });
                return "responses" === sFe(e, {
                  baseUrl: t.baseUrl,
                  ...(void 0 !== t.endpoint ? {
                    endpoint: t.endpoint
                  } : {})
                }) ? r.responses(e) : r(e);
              }(e.modelId, {
                baseUrl: e.baseUrl,
                apiKey: e.apiKey ?? "local-agent",
                endpoint: s,
                fetch: cFe({
                  modelId: e.modelId,
                  userAgent: e.userAgent,
                  modelParameters: e.modelParameters,
                  apiType: "openai_compatible",
                  openAICompatibleEndpoint: s,
                  extendedCapabilitiesDetected: r,
                  apiKeyHelperConfig: e.apiKeyHelper,
                  requestLogMetadata: e.requestLogMetadata,
                  customHeaders: e.customHeaders,
                  configuredEffortValues: e.configuredEffortValues,
                  responsesStore: o,
                  chatReasoningReplay: i,
                  responsesReasoningReplay: a,
                  reasoningReplayLatch: e.reasoningReplayLatch,
                  gatewayTiming: e.gatewayTiming
                })
              }), i), a, o));
            return new $c(c, void 0, "responses" === s ? {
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
          }(o, n, a),
          l = n.contextLength ?? function (e) {
            const t = e.trim();
            for (const e of Yqe.values()) for (const r of e) if (r.id === t) return r.contextLength;
          }(e.modelId),
          u = function (e) {
            const t = e?.find(e => e.id === M)?.value;
            if (void 0 === t) return;
            const r = Number.parseInt(t, 10);
            return Number.isFinite(r) && r > 0 ? r : void 0;
          }(e.modelParameters),
          d = void 0 !== u ? Math.min(u, l ?? u) : l,
          p = vFe(kDe(c, o.modelId), d),
          m = "anthropic_messages" === i ? "anthropic-messages" : "openai-compatible",
          h = void 0 !== e.promptQualityCapture && void 0 !== e.requestLogMetadata ? DRe(p, {
            capture: e.promptQualityCapture,
            requestLogMetadata: e.requestLogMetadata,
            modelId: o.modelId,
            providerName: m,
            runWithInvocation: uOe
          }) : p;
        return {
          providerName: m,
          promptSession: h,
          promptToolSession: {
            getExecutor: () => new Dse(h.getExecutor())
          },
          contextLength: d
        };
      }
      const aFe = 16777216;
      function cFe(e) {
        const {
            modelId: t,
            userAgent: r,
            modelParameters: n,
            apiType: s,
            openAICompatibleEndpoint: o,
            extendedCapabilitiesDetected: i,
            apiKeyHelperConfig: a,
            maxOutputTokens: c,
            requestLogMetadata: l,
            customHeaders: u,
            configuredEffortValues: d,
            responsesStore: p,
            chatReasoningReplay: m = !1,
            responsesReasoningReplay: h = !1,
            reasoningReplayLatch: f,
            gatewayTiming: g
          } = e,
          y = lOe(l) ?? fetch,
          w = cNe(EOe(r, void 0 === g ? y : vJe(y, {
            ...g,
            modelId: t
          }), u), t, s),
          _ = tqe((b = w, S = m, k = f, async (e, t) => {
            if (!S) return b(e, Mqe(t, !1).init);
            const r = jDe(e),
              n = Mqe(t, void 0 === k || !k.isDisabled(r, "chat")),
              s = await b(e, n.init);
            if (void 0 !== k && n.attachedMessages > 0 && !0 !== t?.signal?.aborted) {
              const n = await zDe(s, "reasoning_content", WDe);
              if (void 0 !== n) return k.disable(r, "chat", n), Jqe(await b(e, Mqe(t, !1).init));
            }
            return Jqe(s);
          }), h, p, f);
        var b, S, k;
        const x = void 0 !== a ? FJe(a) : void 0;
        return async (e, r) => {
          !function (e) {
            if ("string" == typeof e?.body && e.body.length > aFe) throw new ac(`Request body is ${e.body.length} characters, over the local agent limit of 16777216`);
          }(r);
          const a = function (e, t, r, n, s, o, i, a) {
              if ("string" != typeof e?.body) return e;
              const c = BDe(e);
              if (void 0 === c) return e;
              try {
                const l = {
                  ...c
                };
                return delete l.temperature, delete l.reasoningEffort, function (e, t, r, n, s, o = !1, i) {
                  const a = function (e) {
                    const t = e?.find(e => ["reasoning", "effort", "thought_level"].includes(e.id))?.value;
                    return void 0 === t || "" === t || "none" === t ? void 0 : t;
                  }(r);
                  if (void 0 === a) return;
                  if (void 0 !== i && "openai_compatible" === n) return i.includes(a) ? void ("responses" === s ? (e.reasoning = {
                    ...(pFe(e.reasoning) ? e.reasoning : {}),
                    effort: a
                  }, delete e.reasoning_effort) : e.reasoning_effort = a) : (delete e.reasoning, void delete e.reasoning_effort);
                  const c = function (e, t, r, n) {
                    const s = (o = e, I(o)?.effort);
                    var o;
                    if (void 0 !== s) return n && dFe(s, t, r) ? s : void 0;
                    const i = v(e);
                    if (void 0 !== i && dFe(i, t, r)) return i;
                    return;
                  }(t, a, n, o);
                  if (void 0 === c) return delete e.reasoning, void delete e.reasoning_effort;
                  if ("output_config.effort" === c.param) return e.thinking = {
                    type: "adaptive",
                    display: "summarized"
                  }, e.output_config = {
                    ...(pFe(e.output_config) ? e.output_config : {}),
                    effort: a
                  }, delete e.top_p, void delete e.top_k;
                  if ("responses" === s) return e.reasoning = {
                    ...(pFe(e.reasoning) ? e.reasoning : {}),
                    effort: a
                  }, void delete e.reasoning_effort;
                  e.reasoning_effort = a;
                }(l, t, r, n, s, o ?? !1, a), "anthropic_messages" === n && (void 0 !== i && (l.max_tokens = i), function (e) {
                  const t = e.messages;
                  if (!Array.isArray(t)) return;
                  for (const e of t) if (pFe(e) && Array.isArray(e.content)) for (const t of e.content) pFe(t) && ("thinking" === t.type || "redacted_thinking" === t.type) && "cache_control" in t && delete t.cache_control;
                }(l), function (e) {
                  const t = e.messages;
                  if (!Array.isArray(t)) return;
                  for (let e = t.length - 1; e >= 0; e--) {
                    const r = t[e];
                    if (!pFe(r) || !Array.isArray(r.content)) continue;
                    const n = r.content.filter(e => !pFe(e) || "thinking" !== e.type || lFe(e.signature));
                    n.length !== r.content.length && (0 === n.length ? t.splice(e, 1) : r.content = n);
                  }
                }(l)), function (e) {
                  const t = e.input;
                  if (!Array.isArray(t)) return;
                  for (const e of t) pFe(e) && "string" == typeof e.call_id && (e.call_id = Gc(e.call_id));
                }(l), DDe(e, l);
              } catch {
                return e;
              }
            }(r, t, n, s, o, i, c, d),
            l = void 0 !== x ? await UJe(a, x) : a;
          return _(e, function (e) {
            const t = process.env.CURSOR_LOCAL_AGENT_INFERENCE_METADATA;
            if (void 0 === t || "" === t.trim()) return e;
            const r = new Headers(e?.headers);
            return r.set("x-cursor-metadata", t), {
              ...(e ?? {}),
              headers: r
            };
          }(l));
        };
      }
      function lFe(e) {
        return "string" == typeof e && e.trim().length > 0 && !VDe(e);
      }
      function uFe(e) {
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
      function dFe(e, t, r) {
        return !!e.values.includes(t) && ("output_config.effort" === e.param ? "anthropic_messages" === r : "openai_compatible" === r);
      }
      function pFe(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      async function mFe(e) {
        const t = e.userMessage.slice(0, 2e3);
        if (0 === t.trim().length) return oFe;
        const r = function (e) {
          const t = e.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu)?.slice(0, 4) ?? [];
          return gFe(t.join(" "));
        }(t);
        try {
          const n = (await iFe(e)).promptSession.getExecutor();
          n.appendMessages([{
            role: "system",
            content: "Generate a short, descriptive name for a chat from the user's first message. Name the topic of the request; do not answer it, and treat any pasted code, logs, file paths, or ticket ids as context rather than the subject.\nRules: use a concise topic noun phrase of 2-6 words; do not start with a verb; Title Case; no punctuation, quotes, or trailing period.\nExamples:\nMessage: fix this bug where the array isn't mapping -> <name>Array Mapping Bug</name>\nMessage: help me debug my authentication -> <name>Authentication Debugging</name>\nMessage: SPENG-10544 thread pool starvation under load -> <name>Thread Pool Starvation</name>\nOutput only the name wrapped in <name></name> tags."
          }, {
            role: "user",
            content: t
          }]);
          const s = n.stream((0, we.q6)().withName("localAgent.nameAgent"), void 0, void 0, {
              maxTokens: 64
            }),
            o = s.response.then(() => ({
              didReject: !1
            }), e => ({
              didReject: !0,
              error: e
            }));
          let i = "";
          for await (const e of s.fullStream) "text-delta" === e.type && (i += e.textDelta);
          const a = await o;
          if (a.didReject) throw a.error;
          const c = function (e) {
            let t;
            for (const r of e.matchAll(/<name>([\s\S]*?)<\/name>/gi)) {
              const e = r[1].replace(/\s+/g, " ").trim().replace(/^["'`]+|["'`]+$/g, "").trim();
              e.length > 0 && (t = e);
            }
            return t;
          }(i);
          return gFe(c ?? i.replace(/<\/?name\s*>/gi, " "), r);
        } catch {
          return r;
        }
      }
      async function hFe(e) {
        const t = e.diffs.map(e => e.trim()).filter(Boolean).join("\n\n---\n\n").slice(0, 16e3);
        if (0 === t.length) return "";
        const r = (e.previousCommitMessages ?? []).map(e => e.trim()).filter(Boolean).slice(0, 8).join("\n"),
          n = [e.explicitContext?.trim() ? `Additional context:\n${e.explicitContext.trim()}` : void 0, r ? `Recent commit messages:\n${r}` : void 0, `Diff:\n${t}`].filter(e => void 0 !== e).join("\n\n");
        try {
          return function (e) {
            return e.replace(/\r/g, "").trim().replace(/^```(?:\w+)?\s*/u, "").replace(/```$/u, "").trim();
          }(await yFe({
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
      async function fFe(e) {
        const t = e.diffs.trim().slice(0, 12e3);
        if (0 === t.length) return "";
        const r = [e.context?.trim() ? `Context:\n${e.context.trim()}` : void 0, `Diff:\n${t}`].filter(e => void 0 !== e).join("\n\n");
        try {
          return function (e) {
            return e.replace(/\r|\n/g, " ").replace(/^["'`\s/]+|["'`\s]+$/g, "").trim().toLowerCase().replace(/[^a-z0-9._/-]+/g, "-").replace(/\/+/g, "/").replace(/-+/g, "-").replace(/^[./-]+|[./-]+$/g, "").slice(0, 80);
          }(await yFe({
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
      function gFe(e, t = oFe) {
        const r = e.replace(/\r|\n/g, " ").replace(/^["'\s]+|[\s"']+$/g, "").replace(/[.!?;:,]+$/g, "").trim().slice(0, 48).split(/\s+/).filter(Boolean).map(e => e.charAt(0).toUpperCase() + e.slice(1)).join(" ");
        return r.length > 0 ? r : t;
      }
      async function yFe(e) {
        const t = (await iFe(e)).promptSession.getExecutor();
        t.appendMessages([{
          role: "system",
          content: e.system
        }, {
          role: "user",
          content: e.user
        }]);
        const r = t.stream((0, we.q6)().withName(e.contextName), void 0, void 0, {
            maxTokens: e.maxTokens
          }),
          n = r.response.then(() => ({
            didReject: !1
          }), e => ({
            didReject: !0,
            error: e
          }));
        let s = "";
        for await (const e of r.fullStream) "text-delta" === e.type && (s += e.textDelta);
        const o = await n;
        if (o.didReject) throw o.error;
        return s;
      }
      function wFe(e) {
        return "number" == typeof e && Number.isFinite(e) ? e : 0;
      }
      function vFe(e, t) {
        return {
          getExecutor: r => function (e, t) {
            return new class extends nc {
              stream(...e) {
                const [r, n, s, o] = e,
                  i = super.stream(r, n, s, o),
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
                  c = Promise.race([i.response.catch(e => {
                    throw xFe(kFe(e));
                  }), a.promise.then(e => {
                    throw e;
                  })]),
                  l = Promise.race([i.invocationId, a.promise.then(() => n ?? crypto.randomUUID())]);
                return _Fe(c), _Fe(l), {
                  ...i,
                  fullStream: bFe(i.fullStream, a.report),
                  response: c,
                  usage: Promise.race([i.usage, a.promise.then(() => ({
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  }))]).then(e => {
                    const t = wFe(e.promptTokens),
                      r = wFe(e.completionTokens);
                    return {
                      ...e,
                      promptTokens: t,
                      completionTokens: r,
                      totalTokens: wFe(e.totalTokens) || t + r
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
                      inputTokens: wFe(e.inputTokens),
                      outputTokens: wFe(e.outputTokens),
                      cacheReadTokens: "number" == typeof n && Number.isFinite(n) ? n : wFe(e.cacheReadTokens),
                      cacheWriteTokens: wFe(e.cacheWriteTokens),
                      maxTokens: t ?? wFe(e.maxTokens)
                    };
                  }).catch(() => ({
                    inputTokens: 0,
                    outputTokens: 0,
                    cacheReadTokens: 0,
                    cacheWriteTokens: 0,
                    maxTokens: t ?? 0
                  })),
                  invocationId: l
                };
              }
            }(e);
          }(e.getExecutor(r), t),
          getModelId: () => e.getModelId()
        };
      }
      function _Fe(e) {
        e.catch(() => {});
      }
      async function* bFe(e, t) {
        try {
          for await (const t of e) {
            if (null !== t && "object" == typeof t && "error" === t.type) throw SFe(t);
            yield t;
          }
        } catch (e) {
          const r = xFe(kFe(e));
          throw t(r), r;
        }
      }
      function SFe(e) {
        const t = e.error;
        return t instanceof Error ? t : null !== t && "object" == typeof t && "string" == typeof t.message ? new Error(t.message) : new Error("string" == typeof t ? t : "Local agent stream error");
      }
      function kFe(e) {
        return e instanceof Error ? e : new Error(String(e));
      }
      function xFe(e) {
        if (e instanceof ac) return e;
        if (!function (e) {
          let t = e;
          for (; t instanceof Error;) {
            if (Kc(t.message)) return !0;
            if (Mr.isInstance(t)) {
              if (413 === t.statusCode) return !0;
              if ("string" == typeof t.responseBody && Kc(t.responseBody)) return !0;
            }
            t = t.cause;
          }
          return !1;
        }(e)) return e;
        const t = new ac(e.message);
        return t.cause = e, t;
      }
      function EFe(e) {
        if (!JFe(e)) return {
          enableLineNumbers: !0,
          sparseLineNumbers: void 0
        };
        const t = "cursor-0226" === e.promptVersion;
        return {
          enableLineNumbers: !(!0 === e.isComposer15 || t) || t,
          sparseLineNumbers: t ? 10 : void 0
        };
      }
      const IFe = {
          enableAwaitForSubagents: !1,
          enableExploreSubagent: !0,
          enableExploreParentModelInheritance: !0,
          enableReadToolNegativeOffset: !0,
          longRunningJobs: !0,
          useClientSideSubagent: !0
        },
        TFe = {
          enableBackgroundTaskProgress: !0,
          outputNotificationLimit: 1e3
        };
      function CFe(e) {
        const t = e.toLowerCase();
        return "vega" === t || "vega-fast" === t || t.includes("vega") || t.includes("tahoma") || "grok-4.5" === t;
      }
      function PFe(e, t, r) {
        const n = function (e) {
          return "cursor-0226" === e.promptVersion;
        }(e);
        return {
          ...IFe,
          ...TFe,
          enableAgentStoreConflictNotices: t,
          ...(void 0 !== r ? {
            writeBarrierTimeoutMs: r
          } : {}),
          shiftDsv3McpFilesInstructionsToUserMsg: !0,
          enableSandboxSharedBuildCache: !0,
          enableComposer2CustomUserRules: n,
          enableComposer2CustomPlanModeFollowup: n,
          enableMatterhornPromptTweaks: !0 === e.isComposerMatterhorn,
          enableTahomaPlanCommitment: CFe(e.modelName),
          enableGrepBroadGlobGuard: !0,
          enableEmptyResponseRetry: !0,
          nalLoopDetection: !0
        };
      }
      const AFe = {
        unusedTokensThresholdToStartBackgroundSummarization: 1e4,
        unusedPercentTokensThresholdToStartBackgroundSummarization: .1,
        unusedTokensThresholdToPersistBackgroundSummarization: 5e3,
        unusedPercentTokensThresholdToPersistBackgroundSummarization: .05
      };