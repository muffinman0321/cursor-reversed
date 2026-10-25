77095(e, t, r) {
      "use strict";

      r.d(t, {
        Ti: () => w,
        q1: () => b,
        ir: () => _,
        gV: () => v
      });
      var n = r(95226),
        s = r(1429),
        o = r(47902),
        i = r(63070);
      const a = {
        loopNudge: void 0,
        progressReminderThreshold: void 0,
        longReasoningReminder: void 0,
        effortLevel: void 0,
        supportsAssistantMessagePrefill: !0,
        enableLineNumbers: !0,
        useSparseReadLineNumbers: !1,
        postToolReminders: []
      };
      function c(e, t) {
        return {
          ...t,
          agentTokenLimit: e.contextWindowTokens,
          estimatedCacheTtlMs: e.cacheTtlMs ?? t.estimatedCacheTtlMs,
          promptConfig: l(t.promptConfig, e.supportsAssistantPrefill)
        };
      }
      function l(e, t) {
        return void 0 === t ? e : {
          ...(e ?? a),
          supportsAssistantMessagePrefill: t
        };
      }
      var u = r(44829),
        d = r(95981);
      function p(e, t, r) {
        const n = new Set(r);
        return new Set(e.models.filter(e => e.id === t.id || !n.has(e.id)).map(e => e.id));
      }
      function m(e, t, r, n) {
        const s = new Map();
        for (const r of p(e, t, n)) s.set(r, {
          slug: r,
          advertised: !0,
          valid: !0,
          blocked: !1,
          requiresMaxMode: !1,
          representativeCostDollars: 0
        });
        return {
          kind: "config",
          config: {
            forcePolicy: d.KQr.None,
            forceModelId: void 0,
            parentMaxMode: !1,
            parentRequestedModelName: t.id,
            models: s,
            aliasToSlug: new Map(),
            overrides: f(r, s)
          }
        };
      }
      function h(e, t, r) {
        const n = new Set(e.models.map(e => e.id)),
          s = p(e, t, r),
          o = e => s.has(e) ? e : n.has(e) ? t.id : void 0;
        return async e => {
          const t = new Map();
          for (const r of e) t.set(r, o(r));
          return t;
        };
      }
      function f(e, t) {
        const r = {};
        for (const n of e) {
          const e = (0, d.jyZ)(n.subagentType);
          if (void 0 === e) continue;
          const s = n.selection;
          "disabled" !== s.case && "inherit" !== s.case || !0 !== s.value ? "model" === s.case && t.has(s.value.modelId) && (r[e] = {
            type: "model",
            modelId: s.value.modelId
          }) : r[e] = {
            type: s.case
          };
        }
        const n = (0, d.jyZ)("explore");
        return void 0 !== n && (r[n] ??= {
          type: "inherit"
        }), r;
      }
      function g(e) {
        return {
          actionCase: void 0,
          turnModeName: void 0,
          ...e
        };
      }
      const y = [u.n, "effort", "thought_level"];
      function w(e, t, r, n) {
        return async a => {
          const l = function (e, t) {
            const r = t.parameters.find(e => e.id === i.Qt && "" !== e.value)?.value,
              n = (0, i.Rz)(e),
              o = [n.defaultTokens, n.longTokens].filter(e => void 0 !== e),
              a = void 0 === r ? n.defaultTokens : o.find(e => String(e) === r);
            if (void 0 === a) {
              if (void 0 === n.longTokens) return e;
              throw new s.p("private-inference-context-not-supported", g({
                modelId: e.id,
                contextWindow: {
                  requested: r ?? "",
                  supported: o
                }
              }));
            }
            return a === e.contextWindowTokens ? e : {
              ...e,
              contextWindowTokens: a
            };
          }(v(t, a.requestedModel), a.requestedModel);
          !function (e, t) {
            if (e.vision) return;
            const r = "userMessageAction" === t.action.case ? t.action.value.userMessage?.selectedContext?.selectedImages.length ?? 0 : 0;
            if (0 === r) return;
            throw new s.p("private-inference-vision-not-supported", g({
              modelId: e.id,
              imageCount: r
            }));
          }(l, a.action);
          const u = _(l, a.requestedModel),
            d = await r({
              modelId: l.providerModelId,
              promptModel: void 0 === l.cursorModelId ? void 0 : {
                modelId: l.cursorModelId,
                parameters: u
              },
              conversationId: a.runOptions.conversationId,
              attemptRequestId: a.attemptRequestId,
              originalRequestId: a.originalRequestId,
              signal: a.signal
            }),
            p = a.runOptions.privateInferenceTurnedOffModelIds ?? [];
          try {
            const r = void 0 === d.resolvedModelMetadata ? void 0 : {
                ...c(l, d.resolvedModelMetadata),
                subagentModelConfig: m(t, l, a.runOptions.subagentModelOverrides ?? [], p)
              },
              s = await e({
                model: l,
                modelParameters: u,
                attemptRequestId: a.attemptRequestId,
                originalRequestId: a.originalRequestId,
                attempt: a.attempt,
                signal: a.signal,
                onUsage: d.onUsage,
                onGatewayRequest: a.runOptions.onGatewayRequest,
                promptMiddleware: (0, o.KW)(r?.promptConfig)
              }),
              i = void 0 === n ? s : n.wrapAttemptSession(a, s, l.providerModelId);
            return {
              promptSession: i.promptSession,
              promptToolSession: i.promptToolSession,
              attempt: {
                resolvedModel: a.requestedModel,
                supportsSelfSummary: !1,
                routedModelDisplayName: void 0,
                resolvedModelMetadata: r,
                resolveCustomSubagentModels: h(t, l, p),
                nonFileRules: [],
                finish: d.finish
              }
            };
          } catch (e) {
            throw d.finish(), e;
          }
        };
      }
      function v(e, t) {
        const r = e.models.find(e => e.id === t.modelId);
        if (void 0 !== r) return r;
        throw new s.p("private-inference-model-not-in-catalog", g({
          modelId: t.modelId || void 0,
          catalogModelIds: e.models.map(e => e.id)
        }));
      }
      function _(e, t) {
        const r = t.parameters.find(e => y.includes(e.id) && "" !== e.value)?.value,
          n = e.effort;
        if (void 0 === n) return [];
        const o = r ?? n.default,
          i = n.tiers.find(e => e.id === o);
        if (void 0 === i) throw new s.p("private-inference-reasoning-not-supported", g({
          modelId: e.id,
          reasoning: {
            requested: o,
            supported: n.tiers.map(e => e.id)
          }
        }));
        return [{
          id: u.n,
          value: i.value
        }];
      }
      function b(e) {
        return t => {
          throw new n.SK("Private inference is not configured", {
            requestId: t.attemptRequestId,
            displayInfo: {
              title: "Private inference not configured",
              detail: e,
              isRetryable: !1
            }
          });
        };
      }
    },
    94698(e, t, r) {
      "use strict";

      r.d(t, {
        $: () => l
      });
      var n = r(95226),
        s = r(8844),
        o = r(45904),
        i = r(13342),
        a = r(1025),
        c = r(26814);
      function l(e, t, r = () => new Date()) {
        return async l => {
          l.signal.throwIfAborted();
          const u = await e.getIdentity();
          if (l.signal.throwIfAborted(), void 0 === u) throw new n.SK("Private inference usage admission needs authentication", {
            requestId: l.attemptRequestId,
            displayInfo: {
              title: "Private inference authentication required",
              detail: "Sign in to Cursor before starting a private inference turn.",
              isRetryable: !1
            }
          });
          const d = await e.admitRun(u, new o.u({
            modelName: l.modelId,
            conversationId: l.conversationId,
            clientTurnId: l.attemptRequestId,
            ...(void 0 === l.promptModel ? {} : {
              promptModelName: l.promptModel.modelId,
              promptModel: new s.RK({
                modelId: l.promptModel.modelId,
                parameters: l.promptModel.parameters.map(e => new s.nF({
                  id: e.id,
                  value: e.value
                }))
              })
            })
          }), l.signal, {
            headers: {
              "x-request-id": l.attemptRequestId,
              "x-original-request-id": l.originalRequestId
            }
          });
          if ("" === d.usageUuid) throw new n.SK("Private inference admission returned no usage identifier", {
            requestId: l.attemptRequestId
          });
          let p = 0,
            m = !1,
            h = !1;
          const f = () => {
            h || (h = !0, t.enqueueTurn(u, new o.YN({
              usageUuid: d.usageUuid,
              finishedAt: i.Timestamp.fromDate(r()),
              invocationCount: p,
              modelOutputDelivered: m
            })));
          };
          if (l.signal.aborted && (f(), l.signal.throwIfAborted()), !(0, a.B9)(await e.getIdentity(), u)) throw f(), (0, a.H8)();
          return {
            onUsage: e => {
              p++, (e.usage.outputTokens ?? 0) > 0 && (m = !0), t.enqueue(u, new o.u0({
                usageUuid: d.usageUuid,
                invocationId: e.invocationId,
                modelId: e.modelId,
                observedAt: i.Timestamp.fromDate(e.observedAt),
                status: e.status,
                usage: {
                  case: "openaiResponses",
                  value: e.usage
                },
                ...(void 0 === e.headerUsage ? {} : {
                  headerUsage: e.headerUsage
                })
              }));
            },
            finish: f,
            resolvedModelMetadata: (0, c.Wt)(d.promptModelMetadata, l.promptModel?.modelId ?? l.modelId)
          };
        };
      }
    },
    85897(e, t, r) {
      "use strict";

      r.d(t, {
        il: () => p,
        ld: () => h,
        xF: () => l,
        xU: () => d
      });
      var n = r(31421),
        s = r(73024),
        o = r(51455),
        i = r(81958),
        a = r(17479),
        c = r(88608);
      class l extends Error {
        constructor() {
          super(...arguments), this.name = "LocalApiKeyHelperError";
        }
      }
      const u = new Map();
      function d(e) {
        const t = p(e),
          r = u.get(t);
        if (void 0 !== r) return r;
        const n = function (e, t = {}) {
          const r = t.now ?? Date.now,
            n = t.runHelper ?? f;
          let s,
            o,
            i = 0;
          const u = t => {
              if (void 0 !== o) return o;
              const u = i,
                d = function (e) {
                  if (void 0 === e) return {};
                  const t = {
                    token: e.value,
                    expiresAtMs: e.expiresAtMs,
                    ...(void 0 === e.refreshToken ? {} : {
                      refreshToken: e.refreshToken
                    })
                  };
                  return {
                    previous: t
                  };
                }(t),
                p = n(e, d).then(t => {
                  const n = function (e) {
                      const {
                          stdout: t,
                          command: r
                        } = e,
                        n = t.trim();
                      if (!n) throw new l(`apiKeyHelper produced empty stdout: ${r}`);
                      if (!n.startsWith("{")) return {
                        token: n
                      };
                      let s;
                      try {
                        s = JSON.parse(n);
                      } catch {
                        throw new l(`apiKeyHelper printed JSON that does not parse: ${r}`);
                      }
                      const o = function (e) {
                          const t = w.safeParse(e);
                          return t.success ? t.data : {};
                        }(s),
                        i = o.access_token;
                      if (void 0 === i) throw new l(`apiKeyHelper printed JSON without a string access_token: ${r}`);
                      const a = o.expires_in,
                        c = o.refresh_token;
                      return {
                        token: i,
                        ...(void 0 !== a && a > 0 ? {
                          expiresInMs: Math.floor(1e3 * a)
                        } : {}),
                        ...(void 0 === c ? {} : {
                          refreshToken: c
                        })
                      };
                    }({
                      stdout: t,
                      command: e.command
                    }),
                    o = r(),
                    a = {
                      value: n.token,
                      ...(void 0 === n.refreshToken ? {} : {
                        refreshToken: n.refreshToken
                      }),
                      mintedAtMs: o,
                      expiresAtMs: o + m(n, e, o)
                    };
                  return u === i && (s = a), a;
                }).catch(t => {
                  throw function (e, t) {
                    if (e instanceof l) return e;
                    const r = (0, a.g)(e);
                    return new l(`apiKeyHelper failed: ${t}: ${(0, c.rg)(r)}`, {
                      cause: e instanceof Error ? e : void 0
                    });
                  }(t, e.command);
                }).finally(() => {
                  o === p && (o = void 0);
                });
              return o = p, p;
            },
            d = (e, t) => {
              const r = e.expiresAtMs - e.mintedAtMs,
                n = Math.min(6e4, Math.floor(r / 2));
              return t < e.expiresAtMs - n;
            };
          return {
            async getApiKey() {
              const e = s;
              return void 0 !== e && d(e, r()) ? e.value : (await u(e)).value;
            },
            invalidate() {
              i += 1, s = void 0, o = void 0;
            },
            async refreshAfterRejection(e) {
              const t = s;
              return void 0 === t ? (await u(void 0)).value : t.value !== e ? t.value : r() - t.mintedAtMs < 3e4 ? void 0 : (await u(t)).value;
            }
          };
        }(e);
        return u.set(t, n), n;
      }
      function p(e) {
        return JSON.stringify([e.command, e.args ?? null, e.tokenTtlMs ?? null, e.timeoutMs ?? null]);
      }
      function m(e, t, r) {
        if (void 0 !== e.expiresInMs) return e.expiresInMs;
        if (void 0 !== t.tokenTtlMs) return t.tokenTtlMs;
        const n = function (e) {
          const t = e.split(".");
          if (3 !== t.length || void 0 === t[1]) return;
          try {
            const e = function (e) {
              const t = v.safeParse(e);
              return t.success ? t.data : {};
            }(JSON.parse(Buffer.from(t[1], "base64url").toString("utf8"))).exp;
            return void 0 === e ? void 0 : 1e3 * e;
          } catch {
            return;
          }
        }(e.token);
        return void 0 !== n && n > r ? n - r : 12e5;
      }
      function h(e, t) {
        const r = new Headers(e?.headers);
        return r.set("X-Api-Key", t), r.set("Authorization", `Bearer ${t}`), {
          ...e,
          headers: r
        };
      }
      async function f(e, t = {}) {
        const r = e.command.trim();
        if (!r) throw new l("apiKeyHelper command must not be empty");
        const i = e.timeoutMs ?? 3e4,
          a = await async function (e, t) {
            if (void 0 !== t) return {
              file: e,
              args: [...t]
            };
            if ("win32" === process.platform) throw new l(`apiKeyHelper on Windows needs \`args\` (the helper is spawned directly, there is no /bin/sh): ${e}`);
            try {
              await (0, o.access)(e, s.constants.R_OK);
            } catch (t) {
              throw new l(`apiKeyHelper script is not readable: ${e}`, {
                cause: t
              });
            }
            return {
              file: "/bin/sh",
              args: [e]
            };
          }(r, e.args),
          u = function (e) {
            const t = {
              ...process.env
            };
            delete t.GROK_AUTH_EXPIRED, delete t.GROK_AUTH_PROVIDER_ACCESS_TOKEN, delete t.GROK_AUTH_PROVIDER_EXPIRES_AT, delete t.GROK_AUTH_PROVIDER_REFRESH_TOKEN;
            const r = e.previous;
            void 0 !== r && (t.GROK_AUTH_EXPIRED = "1", t.GROK_AUTH_PROVIDER_ACCESS_TOKEN = r.token, t.GROK_AUTH_PROVIDER_EXPIRES_AT = String(Math.floor(r.expiresAtMs / 1e3)), void 0 !== r.refreshToken && (t.GROK_AUTH_PROVIDER_REFRESH_TOKEN = r.refreshToken));
            return t;
          }(t);
        return await new Promise((e, t) => {
          const s = (0, n.spawn)(a.file, a.args, {
              stdio: ["ignore", "pipe", "pipe"],
              env: u,
              timeout: i,
              killSignal: "SIGKILL"
            }),
            o = [],
            d = [];
          let p = !1;
          const m = e => {
            p || (p = !0, e());
          };
          s.stdout.on("data", e => {
            o.push(Buffer.from(e));
          }), s.stderr.on("data", e => {
            d.push(Buffer.from(e));
          }), s.on("error", e => {
            m(() => t(new l("apiKeyHelper failed to start", {
              cause: e
            })));
          }), s.on("exit", () => {
            s.killed && (s.stdout.destroy(), s.stderr.destroy(), s.unref(), m(() => t(new l(`apiKeyHelper timed out after ${Math.round(i / 1e3)}s: ${r}`))));
          }), s.on("close", (r, n) => {
            m(() => {
              const s = Buffer.concat(o).toString("utf8");
              if (0 === r) return void e(s);
              const i = Buffer.concat(d).toString("utf8");
              t(new l(`apiKeyHelper exited unsuccessfully: ${(0, c.KE)(r, n)}${(0, c.mF)(i)}`));
            });
          });
        });
      }
      const g = i.Yj().transform(e => e.trim()).refine(e => e.length > 0).optional().catch(void 0),
        y = i.ai().finite().optional().catch(void 0),
        w = i.Ik({
          access_token: g,
          expires_in: y,
          refresh_token: g
        }),
        v = i.Ik({
          exp: y
        });
    },
    41837(e, t, r) {
      "use strict";

      r.d(t, {
        G: () => o,
        V: () => s
      });
      var n = r(85897);
      function s(e) {
        return 401 === e || 403 === e;
      }
      function o(e, t) {
        return async (r, o) => {
          const i = await t.getApiKey(),
            a = await e(r, (0, n.ld)(o, i));
          if (!s(a.status) || (c = o?.body, "undefined" != typeof ReadableStream && c instanceof ReadableStream)) return a;
          var c;
          const l = await t.refreshAfterRejection(i);
          return void 0 === l || l === i ? a : (a.body?.cancel().catch(e => {}), e(r, (0, n.ld)(o, l)));
        };
      }
    },
    71649(e, t, r) {
      "use strict";

      r.d(t, {
        Nz: () => C,
        Kt: () => x,
        nh: () => T,
        g3: () => E
      });
      var n = r(65716),
        s = r(85897),
        o = r(41837),
        i = r(81958),
        a = r(55448);
      function c(e) {
        if (!(0, a.u)(e) || "string" != typeof e.id) return;
        const t = m(e.api_types),
          r = function (e, t) {
            if (void 0 !== e?.context_length || void 0 === t) return e;
            return {
              ...e,
              context_length: t
            };
          }(function (e) {
            if (!(0, a.u)(e)) return;
            const t = m(e.reasoning_effort);
            return {
              ...(f(e.context_length) ? {
                context_length: e.context_length
              } : {}),
              ...(f(e.max_output_tokens) ? {
                max_output_tokens: e.max_output_tokens
              } : {}),
              ...("boolean" == typeof e.supports_vision ? {
                supports_vision: e.supports_vision
              } : {}),
              ...(void 0 !== t ? {
                reasoning_effort: t
              } : {})
            };
          }(e.capabilities), f(e.context_length) ? e.context_length : void 0),
          n = h(e.cost) ?? h((0, a.u)(e.capabilities) ? e.capabilities.cost : void 0);
        return {
          id: e.id,
          ...(void 0 !== t ? {
            api_types: t
          } : {}),
          ...(void 0 !== r ? {
            capabilities: r
          } : {}),
          ...(void 0 !== n ? {
            long_context_threshold_tokens: n
          } : {})
        };
      }
      function l(e) {
        return (0, a.u)(e) && Array.isArray(e.data) ? e.data : Array.isArray(e) ? e : [];
      }
      const u = new Set(["chat_completions", "responses", "openai_chat", "openai_responses"]),
        d = i.KC([i.g1(i.L5()), i.YO(i.g1(i.L5()))]),
        p = i.Ik({
          api_types: i.YO(i.Yj().min(1)).min(1).refine(e => e.some(e => u.has(e))),
          capabilities: i.Ik({
            context_length: i.ai().finite().positive().optional(),
            max_output_tokens: i.ai().finite().positive().optional(),
            output_modalities: i.YO(i.Yj()).optional(),
            input_modalities: i.YO(i.Yj()).optional(),
            supports_tool_use: i.zM().optional(),
            supports_streaming: i.zM().optional(),
            supports_reasoning: i.zM().optional(),
            supports_vision: i.zM().optional(),
            reasoning_effort: i.YO(i.Yj()).optional(),
            cost: d.optional()
          }).optional(),
          cost: d.optional()
        });
      function m(e) {
        if (Array.isArray(e)) return e.filter(e => "string" == typeof e);
      }
      function h(e) {
        const t = Array.isArray(e) ? e : [e];
        for (const e of t) {
          if (!(0, a.u)(e) || !(0, a.u)(e.long_context)) continue;
          const t = e.long_context.threshold_tokens;
          if (f(t) && t > 0) return Math.floor(t);
        }
      }
      function f(e) {
        return "number" == typeof e && Number.isFinite(e);
      }
      const g = new Set(["preview"]);
      function y(e, t) {
        const r = e.trim();
        if (!r || 0 === t.length) return;
        if (void 0 !== w(t, r)) return r;
        for (const e of function (e) {
          switch (e) {
            case "composer-2":
              return ["grok-composer-2"];
            case "composer-2.5":
              return ["grok-composer-2.5"];
            default:
              return [];
          }
        }(r)) if (void 0 !== w(t, e)) return e;
        return function (e, t) {
          const r = v(e, t, b);
          if (r.length > 0) return _(r);
          return _(v(e, t, S));
        }(t, r);
      }
      function w(e, t) {
        for (const r of e) if (r.id === t) return r;
      }
      function v(e, t, r) {
        const n = [];
        for (const s of e) r(t, s.id) && n.push(s.id);
        return n;
      }
      function _(e) {
        if (1 === e.length) return e[0];
      }
      function b(e, t) {
        if (t === e) return !1;
        const r = k(e);
        return k(t) === r;
      }
      function S(e, t) {
        const r = k(e),
          n = k(t),
          s = n.slice(r.length + 1);
        return n.startsWith(`${r}-`) && function (e) {
          const t = e.split("-")[0];
          return g.has(t);
        }(s);
      }
      function k(e) {
        const t = e.lastIndexOf("/");
        return -1 === t ? e : e.slice(t + 1);
      }
      var I = r(88875);
      async function x(e) {
        const t = await E(e);
        return "string" == typeof t ? void 0 : t;
      }
      async function E(e) {
        const t = await async function (e) {
          const t = function (e) {
              const t = Object.entries(e.customHeaders ?? {}).map(([e, t]) => `${e.toLowerCase()}:${t}`).sort(J).join("\n");
              return [e.baseUrl, e.apiKey ?? "", void 0 === e.apiKeyHelper ? "" : (0, s.il)(e.apiKeyHelper), t].join("\0");
            }(e),
            r = P.get(t);
          if (void 0 !== r) return r;
          const i = A.get(t);
          if (void 0 !== i) return i;
          const c = async function (e) {
            const t = new AbortController();
            try {
              const r = {
                  method: "GET",
                  headers: {
                    ...(0, I.AJ)(e),
                    ...(void 0 !== e.apiKey ? {
                      authorization: `Bearer ${e.apiKey}`
                    } : {})
                  },
                  signal: t.signal
                },
                i = await async function (e) {
                  const t = e.fetchImpl ?? fetch;
                  if (void 0 !== e.apiKey || void 0 === e.apiKeyHelper) return t;
                  const r = (0, s.xU)(e.apiKeyHelper);
                  return await r.getApiKey(), (0, o.G)(t, r);
                }(e),
                c = async () => {
                  const t = await i(T(e.baseUrl, "/models"), r);
                  if (!t.ok) return t.status >= 500 ? "no-answer" : "unusable-answer";
                  return function (e) {
                    return (0, a.u)(e) && Array.isArray(e.data) ? e.data : void 0;
                  }(await t.json()) ?? "unusable-answer";
                };
              return await (0, n.wj)(c(), e.timeoutMs ?? 2e3, "gateway /models probe timed out");
            } catch {
              return t.abort(), "no-answer";
            }
          }(e).then(e => ("string" != typeof e && P.set(t, e), e)).finally(() => {
            A.delete(t);
          });
          return A.set(t, c), c;
        }(e);
        return "string" == typeof t ? t : {
          entry: R(t, e.modelId),
          extendedCapabilitiesDetected: (r = t, l(r).some(e => p.safeParse(e).success))
        };
        var r;
      }
      function C(e) {
        return e.includes("responses") || e.includes("openai_responses") ? "responses" : e.includes("chat_completions") || e.includes("openai_chat") ? "chat_completions" : void 0;
      }
      function T(e, t) {
        return `${e.replace(/\/+$/u, "").replace(/\/chat\/completions$/u, "").replace(/\/responses$/u, "").replace(/\/messages$/u, "")}${t}`;
      }
      const P = new Map(),
        A = new Map();
      function J(e, t) {
        return e < t ? -1 : e > t ? 1 : 0;
      }
      function R(e, t) {
        const r = function (e) {
            return l(e).flatMap(e => {
              const t = c(e);
              return void 0 !== t ? [t] : [];
            });
          }(e),
          n = y(t, r.map(e => ({
            id: e.id.trim()
          })));
        if (void 0 === n) return;
        const s = r.find(e => e.id.trim() === n);
        return void 0 !== s ? function (e, t) {
          return {
            modelId: t,
            apiTypes: e.api_types ?? [],
            contextLength: B(e.capabilities?.context_length),
            longContextThresholdTokens: B(e.long_context_threshold_tokens),
            maxOutputTokens: B(e.capabilities?.max_output_tokens),
            ...(void 0 !== e.capabilities?.supports_vision ? {
              supportsVision: e.capabilities.supports_vision
            } : {}),
            ...(void 0 !== e.capabilities?.reasoning_effort ? {
              reasoningEffortValues: [...e.capabilities.reasoning_effort]
            } : {})
          };
        }(s, n) : void 0;
      }
      function B(e) {
        return "number" == typeof e && Number.isFinite(e) && e > 0 ? Math.floor(e) : void 0;
      }
    },
    55448(e, t, r) {
      "use strict";

      function n(e) {
        return null !== e && "object" == typeof e && !Array.isArray(e);
      }
      function s(e, t) {
        if (null === e || "object" != typeof e) return;
        if (!Object.prototype.propertyIsEnumerable.call(e, t)) return;
        const r = Object.getOwnPropertyDescriptor(e, t);
        return void 0 === r?.get ? r?.value : r.get.call(e);
      }
      r.d(t, {
        Z: () => s,
        u: () => n
      });
    },
    88875(e, t, r) {
      "use strict";

      r.d(t, {
        AJ: () => s,
        l2: () => o
      });
      function n(e) {
        return void 0 !== e && "" !== e ? e : "Cursor-CLI/unknown";
      }
      function s(e) {
        return {
          ...e.customHeaders,
          "User-Agent": n(e.userAgent)
        };
      }
      function o(e, t = fetch, r) {
        return (s, o) => {
          const i = new Headers(s instanceof Request ? s.headers : void 0);
          if (void 0 !== o?.headers && new Headers(o.headers).forEach((e, t) => {
            i.set(t, e);
          }), void 0 !== r) for (const [e, t] of Object.entries(r)) i.set(e, t);
          return i.set("User-Agent", n(e)), t(s, {
            ...o,
            headers: i
          });
        };
      }
    },
    49296(e, t, r) {
      "use strict";

      r.d(t, {
        QZ: () => u
      });
      var n = r(37949),
        s = r(69584),
        o = r(1429),
        i = r(51635);
      const a = {
        "managed-local-unavailable": "expected",
        "managed-local-client-absent": "fallback",
        "gate-reader-unavailable": "fallback",
        "gate-check-failed": "fallback",
        "gate-off": "expected",
        "enrollment-denied": "expected",
        "subscription-notification-connect-routed": "fallback",
        "byok-connect-routed": "fallback",
        "private-inference-not-enrolled": "fallback"
      };
      function c(e) {
        return {
          runtime: "connect",
          reason: e,
          disposition: a[e]
        };
      }
      const l = (0, n.h)("@anysphere/agent-host:local-loop-turn-router");
      function u(e) {
        return async t => {
          if (void 0 !== e.privateInference) return async function (e, t, r) {
            const n = p(r);
            if (!e) return d("private-inference-unavailable", n);
            let s;
            try {
              s = await t.readTeamEnablement();
            } catch (e) {
              l.warn(r.ctx, "Private inference team enablement read threw", {
                error: e instanceof Error ? e.stack ?? e.message : String(e)
              }), s = "unavailable";
            }
            switch (s) {
              case "enabled":
                break;
              case "disabled":
                return t.enrollmentUndecided ? c("private-inference-not-enrolled") : d("private-inference-disabled-for-team", n);
              case "unavailable":
                return d("private-inference-enablement-unavailable", n);
            }
            if (n.hasModelCredentials) return d("private-inference-byok-not-supported", n);
            const o = h(n);
            if (void 0 !== o) return d(o, n);
            return {
              runtime: "managed-local",
              reason: "private-inference-eligible"
            };
          }(e.managedLocalAvailable, e.privateInference, t);
          if (void 0 !== e.readEnrollmentAfterActivation && "enabled" === function (e, t) {
            try {
              return e();
            } catch (e) {
              return l.warn(t.ctx, "Private inference enrollment read threw", {
                error: e instanceof Error ? e.stack ?? e.message : String(e)
              }), "unavailable";
            }
          }(e.readEnrollmentAfterActivation, t)) return d("private-inference-enrolled-after-activation", p(t));
          if (!e.managedLocalAvailable) return c(e.localLoopRequested ?? e.managedLocalAvailable ? "managed-local-client-absent" : "managed-local-unavailable");
          let r;
          const n = t.runOptions.localLoopGateEnabled;
          if (void 0 !== n) r = n;else {
            const n = e.runtimeCapabilities;
            if (void 0 === n || void 0 === n.checkFeatureGate) return c("gate-reader-unavailable");
            try {
              r = !0 === (await n.checkFeatureGate("agent_host_local_loop"));
            } catch (e) {
              return l.warn(t.ctx, "Local loop gate check threw", {
                error: e instanceof Error ? e.stack ?? e.message : String(e)
              }), c("gate-check-failed");
            }
          }
          const s = !0 === e.enrollmentLatch?.observeGate(r);
          if (!r) return c("gate-off");
          if (s) return c("enrollment-denied");
          if ("subscriptionNotificationAction" === t.action.action.case) return c("subscription-notification-connect-routed");
          const o = p(t);
          if (o.hasModelCredentials) return c("byok-connect-routed");
          const i = h(o);
          return void 0 !== i ? d(i, o) : {
            runtime: "managed-local",
            reason: "eligible"
          };
        };
      }
      function d(e, t) {
        return {
          runtime: "fail",
          reason: e,
          error: new o.p(e, {
            actionCase: t.actionCase,
            turnModeName: s.xyI[t.turnMode],
            modelId: t.modelId
          })
        };
      }
      function p(e) {
        const t = e.runOptions.requestedModel?.modelId,
          r = e.modelDetails?.modelId;
        return {
          conversationId: e.runOptions.conversationId,
          generationUUID: e.runOptions.generationUUID,
          actionCase: e.action.action.case,
          modelId: t || r || void 0,
          requestedMode: (0, i.SY)(e.action),
          turnMode: (0, i.au)(e.action, e.conversationState),
          hasModelCredentials: void 0 !== e.runOptions.requestedModel?.credentials.case || void 0 !== e.modelDetails?.credentials.case,
          hasCustomSystemPrompt: (e.runOptions.customSystemPrompt ?? "").length > 0,
          unsupportedRunOptionReason: m(e.runOptions),
          isHostedSubagentChild: (0, i.gy)(e.runOptions)
        };
      }
      function m(e) {
        return void 0 !== e.harness ? "harness-not-supported" : !0 === e.excludeWorkspaceContext ? "exclude-workspace-context-not-supported" : !0 === e.directMetaParentChildSubagent ? "direct-meta-subagent-not-supported" : void 0;
      }
      function h(e) {
        return "backgroundTaskCompletionAction" !== (t = e.actionCase) && "resumeAction" !== t && "summarizeAction" !== t && "goalContinuationAction" !== t && "asyncAskQuestionCompletionAction" !== t && "shellCommandAction" !== t && "userMessageAction" !== e.actionCase && "executePlanAction" !== e.actionCase ? "action-not-supported" : function (e) {
          if (i.nn.has(e.turnMode)) return !0;
          return e.isHostedSubagentChild && e.requestedMode === s.xyI.UNSPECIFIED;
        }(e) ? function (e) {
          if (void 0 === e.modelId) return "model-not-supported";
          if (e.hasCustomSystemPrompt && e.isHostedSubagentChild) return "custom-system-prompt-not-supported";
          return e.unsupportedRunOptionReason;
        }(e) : "mode-not-supported";
        var t;
      }
    },
    34472(e, t, r) {
      "use strict";

      const n = (0, r(33002).cF)(Symbol.for("cursor.agentStreamMetadata"), void 0);
      r.d(t, ["u", 0, n]);
    }