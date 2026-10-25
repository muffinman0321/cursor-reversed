function ue(e, {
        imageNote: t
      }) {
        const r = he(e);
        if (void 0 === r) return e;
        let n = !1;
        for (const e of r.input) {
          if (!(0, ce.u)(e) || "function_call_output" !== e.type) continue;
          const r = e.output;
          Array.isArray(r) && (e.output = r.map(e => me(e, t)).join("\n"), n = !0);
        }
        return n ? JSON.stringify(r.body) : e;
      }
      const de = /"output"\s*:\s*\[/;
      function pe(e) {
        return (0, ce.u)(e) && "function_call_output" === e.type && Array.isArray(e.output);
      }
      function me(e, t) {
        return !(0, ce.u)(e) || "input_text" !== e.type && "output_text" !== e.type || "string" != typeof e.text ? t : e.text;
      }
      function he(e) {
        try {
          const t = JSON.parse(e);
          if (!(0, ce.u)(t)) return;
          const r = t.input;
          return Array.isArray(r) ? {
            body: t,
            input: r
          } : void 0;
        } catch {
          return;
        }
      }
      var fe,
        ge,
        ye,
        we,
        ve,
        _e = function (e, t, r, n) {
          if ("a" === r && !n) throw new TypeError("Private accessor was defined without a getter");
          if ("function" == typeof t ? e !== t || !n : !t.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
          return "m" === r ? n : "a" === r ? n.call(e) : n ? n.value : t.get(e);
        },
        be = function (e, t, r, n, s) {
          if ("m" === n) throw new TypeError("Private method is not writable");
          if ("a" === n && !s) throw new TypeError("Private accessor was defined without a setter");
          if ("function" == typeof t ? e !== t || !s : !t.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
          return "a" === n ? s.call(e, r) : s ? s.value = r : t.set(e, r), r;
        };
      function Se(e) {
        if ("reasoning" !== (0, ce.Z)(e, "type")) return;
        const t = (0, ce.Z)(e, "id"),
          r = (0, ce.Z)(e, "encrypted_content");
        return "string" == typeof t && "string" == typeof r ? {
          type: "reasoning",
          id: (0, oe.Be)(t) ?? t,
          encrypted_content: r,
          summary: []
        } : void 0;
      }
      function ke(e) {
        try {
          return JSON.parse(e);
        } catch {
          return;
        }
      }
      class Ie {
        constructor() {
          fe.add(this), ge.set(this, new Map()), ye.set(this, void 0);
        }
        rewriteRequestBody(e) {
          if (0 === _e(this, ge, "f").size) return e;
          const t = he(e);
          if (void 0 === t) return e;
          const {
              input: r
            } = t,
            n = new Set();
          for (const e of r) {
            const t = Se(e);
            void 0 !== t && n.add(t.id);
          }
          const s = [];
          let o = !1;
          for (const e of r) {
            if ("function_call" === (0, ce.Z)(e, "type")) {
              const t = (0, ce.Z)(e, "call_id"),
                r = "string" == typeof t ? _e(this, ge, "f").get((0, oe.vc)(t)) : void 0;
              void 0 === r || n.has(r.id) || (s.push(r), n.add(r.id), o = !0);
            }
            s.push(e);
          }
          return o ? JSON.stringify({
            ...t.body,
            input: s
          }) : e;
        }
        observeResponse(e) {
          const t = e.headers.get("content-type") ?? "";
          if (null === e.body || !t.includes("text/event-stream")) return e;
          const r = e.clone();
          return null !== r.body && _e(this, fe, "m", ve).call(this, r.body).catch(() => {
            _e(this, ge, "f").clear(), be(this, ye, void 0, "f");
          }), e;
        }
      }
      ge = new WeakMap(), ye = new WeakMap(), fe = new WeakSet(), we = function (e) {
        if ("response.output_item.done" !== (0, ce.Z)(e, "type")) return;
        const t = (0, ce.Z)(e, "item"),
          r = Se(t);
        if (void 0 === r) {
          if ("function_call" === (0, ce.Z)(t, "type")) {
            const e = (0, ce.Z)(t, "call_id");
            "string" == typeof e && void 0 !== _e(this, ye, "f") && (_e(this, ge, "f").set((0, oe.vc)(e), _e(this, ye, "f")), be(this, ye, void 0, "f"));
          }
        } else be(this, ye, r, "f");
      }, ve = async function (e) {
        const t = e.getReader(),
          r = new TextDecoder();
        let n = "";
        for (;;) {
          const {
            done: e,
            value: s
          } = await t.read();
          if (e) break;
          for (n += r.decode(s, {
            stream: !0
          });;) {
            const e = n.indexOf("\n");
            if (-1 === e) break;
            const t = n.slice(0, e).trim();
            if (n = n.slice(e + 1), !t.startsWith("data: ")) continue;
            const r = ke(t.slice(6));
            void 0 !== r && _e(this, fe, "m", we).call(this, r);
          }
        }
      };
      var xe = r(41837);
      class Ee extends Error {
        constructor(e) {
          super(`Provider stream ended without a terminal finish reason (finishReason=${e ?? "none"}) — connection likely dropped mid-stream`), this.name = "LocalIncompleteStreamError", this.finishReason = e;
        }
      }
      const Ce = new Set(["unknown"]);
      function Te(e, t) {
        let r = 0;
        return ae(e, {
          doStream: async n => {
            const s = await e.doStream(n);
            let o,
              i,
              a = !1,
              c = !1;
            const l = s.stream.pipeThrough(new TransformStream({
              transform(e, t) {
                switch (e.type) {
                  case "text-delta":
                    e.textDelta.trim().length > 0 && (a = !0);
                    break;
                  case "tool-call":
                    a = !0;
                    break;
                  case "finish":
                    o = e.finishReason, i = Number.isFinite(e.usage.completionTokens) ? e.usage.completionTokens : void 0;
                    break;
                  case "error":
                    c = !0;
                }
                t.enqueue(e);
              },
              flush() {
                if (!c) {
                  if ("length" === o && !a) {
                    if (r += 1, 1 === r) throw new oe.YE(`Provider exceeded max output tokens: the gateway stopped the response at ${i ?? "its"} output tokens before any text or tool call`);
                    throw r = 0, function (e) {
                      const {
                          model: t,
                          maxOutputTokens: r,
                          cutOffAt: n
                        } = e,
                        s = `[model."${t.id}"]`,
                        o = void 0 === n ? "at its output limit" : `at ${Pe(n)} output tokens`;
                      let i;
                      i = void 0 === r ? `Your gateway stopped ${t.displayName} ${o}, before it wrote a reply or a tool call, and stopped the retry that asked for smaller steps too. No output limit is set for this model, so the gateway's default applied. Set max_completion_tokens for ${s} in your private inference config, or raise the gateway's default, then try again.` : void 0 !== n && n < r ? `Your gateway stopped ${t.displayName} ${o}, before it wrote a reply or a tool call, although Cursor asked for up to ${Pe(r)}. It stopped the retry that asked for smaller steps too. Raise this model's output token limit on the gateway, then try again.` : `${t.displayName} used all ${Pe(r)} output tokens set for it before it wrote a reply or a tool call, and the retry that asked for smaller steps ran out too. Raise max_completion_tokens for ${s} in your private inference config, and the gateway's limit if it is lower, then try again.`;
                      return new se.SK(`Private inference response cut off at the output limit twice (model ${t.id}, cut off at ${n ?? "unknown"} output tokens, requested ${r ?? "none"})`, {
                        ...(void 0 === e.requestId ? {} : {
                          requestId: e.requestId
                        }),
                        displayInfo: {
                          title: "Response cut off at the output limit",
                          detail: i,
                          isRetryable: !0
                        }
                      });
                    }({
                      model: t.model,
                      maxOutputTokens: t.maxOutputTokens,
                      cutOffAt: i,
                      requestId: t.requestId
                    });
                  }
                  r = 0;
                }
              }
            }));
            return {
              ...s,
              stream: l
            };
          }
        });
      }
      function Pe(e) {
        return e.toLocaleString("en-US");
      }
      var Ae = r(45904);
      class Je extends se.SK {
        constructor(e, t) {
          super("Failed to record private inference usage", {
            ...(t instanceof Error ? {
              cause: t
            } : {})
          }), this.usage = e;
        }
      }
      function Re(e) {
        return "number" == typeof e && Number.isInteger(e) && e >= 0 && e <= 2147483647 ? e : void 0;
      }
      function Be(e) {
        return null !== e && /^\d{1,10}$/.test(e) ? Re(Number(e)) : void 0;
      }
      var Me = r(37949),
        qe = r(33002),
        Oe = r(88608);
      const De = "Re-run your credential helper's sign-in step (for example your SSO login), then send the message again.";
      function Ne(e) {
        if (!(e instanceof se.SK)) for (const t of function* (e) {
          const t = new Set(),
            r = [e];
          for (; r.length > 0;) {
            const e = r.shift();
            e instanceof Error && !t.has(e) && (t.add(e), yield e, r.push(e.cause), "lastError" in e && r.push(e.lastError), "errors" in e && Array.isArray(e.errors) && r.push(...e.errors));
          }
        }(e)) {
          if (t instanceof ie.xF) return new se.SK(t.message, {
            cause: e,
            displayInfo: {
              title: "Private inference credential helper failed",
              detail: Ue(t.message, De),
              isRetryable: !1
            }
          });
          if (l.hL.isInstance(t) && void 0 !== t.statusCode && (0, xe.V)(t.statusCode)) {
            const r = Fe(t.url),
              n = $e(t.responseBody);
            return new se.SK(`Private inference gateway rejected the credential (HTTP ${t.statusCode})`, {
              cause: e,
              displayInfo: {
                title: "Inference gateway rejected the credential",
                detail: Ue(`The private inference gateway${void 0 === r ? "" : ` at ${r}`} returned HTTP ${t.statusCode}${void 0 === n ? "" : `: ${n}`}`, De),
                isRetryable: !1
              }
            });
          }
        }
      }
      function Ue(...e) {
        return e.map(e => e.trim()).filter(e => e.length > 0).map(e => /[.!?]$/u.test(e) ? e : `${e}.`).join(" ");
      }
      function Fe(e) {
        if (void 0 !== e) try {
          return new URL(e).host;
        } catch {
          return;
        }
      }
      function $e(e) {
        const t = e?.trim();
        if (t) return (0, Oe.rg)(t).replace(/\s+/gu, " ").slice(0, 300);
      }
      const Le = (0, Me.h)("@anysphere/agent-host:provider-runtime");
      function je(e) {
        return "number" == typeof e && Number.isFinite(e) ? e : 0;
      }
      function Ge(e, t) {
        return {
          getExecutor: r => function (e, t) {
            return new class extends oe.uo {
              stream(...e) {
                const [r, n, s, o] = e,
                  i = super.stream(r, n, s, o),
                  a = function () {
                    let e = () => {};
                    return {
                      promise: new Promise(t => {
                        e = t;
                      }),
                      report: e
                    };
                  }(),
                  c = Promise.race([i.response.catch(e => {
                    throw Ve(Ke(e));
                  }), a.promise.then(e => {
                    throw e;
                  })]),
                  l = Promise.race([i.invocationId, a.promise.then(() => n ?? crypto.randomUUID())]);
                return ze(r ?? (0, qe.q6)(), c, "response"), ze(r ?? (0, qe.q6)(), l, "invocationId"), {
                  ...i,
                  fullStream: He(i.fullStream, a.report),
                  response: c,
                  usage: Promise.race([i.usage, a.promise.then(() => ({
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  }))]).then(e => {
                    const t = je(e.promptTokens),
                      r = je(e.completionTokens);
                    return {
                      ...e,
                      promptTokens: t,
                      completionTokens: r,
                      totalTokens: je(e.totalTokens) || t + r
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
                  }))]), Promise.race([i.providerMetadata.catch(e => {
                    Le.debug(r ?? (0, qe.q6)(), "Provider metadata unavailable", {
                      error: String(e)
                    });
                  }), a.promise.then(() => {})])]).then(([e, r]) => {
                    const n = r?.openai?.cachedPromptTokens;
                    return {
                      inputTokens: je(e.inputTokens),
                      outputTokens: je(e.outputTokens),
                      cacheReadTokens: "number" == typeof n && Number.isFinite(n) ? n : je(e.cacheReadTokens),
                      cacheWriteTokens: je(e.cacheWriteTokens),
                      maxTokens: t ?? je(e.maxTokens)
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
      function ze(e, t, r) {
        t.catch(t => {
          Le.debug(e, "Model call result rejected", {
            result: r,
            error: String(t)
          });
        });
      }
      async function* He(e, t) {
        try {
          for await (const t of e) {
            if (null !== t && "object" == typeof t && "type" in t && "error" === t.type) throw We(t);
            yield t;
          }
        } catch (e) {
          const r = Ve(Ke(e));
          throw t(r), r;
        }
      }
      function We(e) {
        if (!("error" in e)) return new Error("Local agent stream error");
        const t = e.error;
        return t instanceof Error ? t : null !== t && "object" == typeof t && "message" in t && "string" == typeof t.message ? new Error(t.message) : new Error("string" == typeof t ? t : "Local agent stream error");
      }
      function Ke(e) {
        return e instanceof Error ? e : new Error(String(e));
      }
      function Ve(e) {
        if (e instanceof oe.R1) return e;
        const t = Ne(e);
        if (void 0 !== t) return t;
        if (!function (e) {
          let t = e;
          for (; t instanceof Error;) {
            if ((0, oe.cc)(t.message)) return !0;
            if (l.hL.isInstance(t)) {
              if (413 === t.statusCode) return !0;
              if ("string" == typeof t.responseBody && (0, oe.cc)(t.responseBody)) return !0;
            }
            t = t.cause;
          }
          return !1;
        }(e)) return e;
        const r = new oe.R1(e.message);
        return r.cause = e, r;
      }
      const Ye = "[image omitted: this gateway accepts text tool results only]";
      function Ze() {
        const e = new Set(),
          t = ({
            baseUrl: e,
            modelId: t
          }) => `${e} ${t}`;
        return {
          isStrict: r => e.has(t(r)),
          markStrict: r => {
            e.add(t(r));
          }
        };
      }
      function Qe(e, t, r) {
        return async (n, s) => {
          const o = s?.body;
          if ("string" != typeof o || !function (e) {
            return !!de.test(e) && (he(e)?.input.some(pe) ?? !1);
          }(o)) return e(n, s);
          let i;
          if (t.vision ? r.isStrict(t) && (i = Ye) : i = "[image omitted: this model is not configured for image input; set vision = true on its private-inference.toml entry if it accepts images]", void 0 !== i) return e(n, {
            ...s,
            body: ue(o, {
              imageNote: i
            })
          });
          const a = await e(n, s);
          if (!(await async function (e) {
            if (!Xe.has(e.status)) return !1;
            const t = await e.clone().text().catch(() => "");
            return /function_call_output|\boutput\b/.test(t);
          }(a))) return a;
          a.body?.cancel().catch(e => {});
          const c = await e(n, {
            ...s,
            body: ue(o, {
              imageNote: Ye
            })
          });
          return c.ok && r.markStrict(t), c;
        };
      }
      const Xe = new Set([400, 422]);
      var et = r(88875);
      async function tt(e) {
        const t = (await (0, a.Kt)({
            modelId: e.modelId,
            baseUrl: e.baseUrl,
            ...(void 0 !== e.apiKey ? {
              apiKey: e.apiKey
            } : {}),
            ...(void 0 !== e.apiKeyHelper ? {
              apiKeyHelper: e.apiKeyHelper
            } : {}),
            ...(void 0 !== e.userAgent ? {
              userAgent: e.userAgent
            } : {}),
            ...(void 0 !== e.customHeaders ? {
              customHeaders: e.customHeaders
            } : {})
          }))?.entry,
          r = t?.modelId ?? e.modelId,
          n = t?.contextLength,
          s = Te(function (e) {
            return ae(e, {
              doStream: async t => {
                const r = await e.doStream(t);
                let n,
                  s = !1,
                  o = !1;
                const i = r.stream.pipeThrough(new TransformStream({
                  transform(e, t) {
                    "finish" === e.type ? n = e.finishReason : "error" === e.type ? s = !0 : "reasoning" === e.type ? o = !0 : "reasoning-signature" === e.type ? (o || t.enqueue({
                      type: "reasoning",
                      textDelta: ""
                    }), o = !1) : "redacted-reasoning" === e.type && (o = !1), t.enqueue(e);
                  },
                  flush() {
                    if (!s && (void 0 === n || Ce.has(n))) throw new Ee(n);
                  }
                }));
                return {
                  ...r,
                  stream: i
                };
              }
            });
          }(function (e, t) {
            const r = function (e, t) {
                const r = void 0 === t.gatewayTiming ? fetch : (0, se.wq)(fetch, {
                    ...t.gatewayTiming,
                    modelId: t.modelId
                  }),
                  n = (0, et.l2)(t.userAgent, r, void 0 === t.gatewayRequestId ? t.customHeaders : (0, se.oo)(t.customHeaders, t.gatewayRequestId)),
                  s = void 0 !== t.apiKeyHelper ? (0, xe.G)(n, (0, ie.xU)(t.apiKeyHelper)) : n,
                  o = Qe(s, {
                    baseUrl: t.baseUrl,
                    modelId: e,
                    vision: t.vision ?? !0
                  }, t.toolOutputLatch ?? Ze()),
                  i = !0 === t.includeEncryptedReasoningContent ? new Ie() : void 0;
                return async (e, r) => {
                  const n = le(r, t.modelParameters, t.configuredEffortValues, t.includeEncryptedReasoningContent, t.maxOutputTokens),
                    s = void 0 !== i && "string" == typeof n?.body ? {
                      ...n,
                      body: i.rewriteRequestBody(n.body)
                    } : n,
                    a = await o(e, s);
                  return void 0 !== i ? i.observeResponse(a) : a;
                };
              }(e, t),
              n = {
                baseURL: t.baseUrl,
                apiKey: t.apiKey ?? "local-agent",
                fetch: r
              },
              s = re(n).responses(e),
              o = t.onUsage;
            if (void 0 === o) return s;
            return ae(s, {
              async doStream(t) {
                const s = function (e, t, r) {
                  const n = crypto.randomUUID(),
                    s = new Ae.kF();
                  let o,
                    i,
                    a,
                    c,
                    l = e,
                    u = !1,
                    d = !1,
                    p = !1;
                  function m(e) {
                    if (void 0 !== c) return c;
                    if (p = !0, !u && void 0 === o) return c = Promise.resolve(), c;
                    const r = Date.now();
                    Object.freeze(s.inputTokensDetails), Object.freeze(s.outputTokensDetails), Object.freeze(s), Object.freeze(o);
                    const a = Object.freeze({
                      invocationId: n,
                      modelId: l,
                      get observedAt() {
                        return new Date(r);
                      },
                      status: i ?? (d ? Ae.Ts.ERRORED : e),
                      usage: s,
                      ...(void 0 === o ? {} : {
                        headerUsage: o
                      })
                    });
                    return c = Promise.resolve().then(() => t(a)).catch(e => {
                      throw new Je(a, e);
                    }), c;
                  }
                  function h(e) {
                    return m(!0 === r?.aborted || e instanceof Error && "AbortError" === e.name ? Ae.Ts.ABORTED : Ae.Ts.ERRORED);
                  }
                  return {
                    onResponseEvent: function (e) {
                      if (p) return;
                      const t = (0, ce.Z)(e, "response"),
                        r = (0, ce.Z)(t, "model");
                      "string" == typeof r && r.length > 0 && r.length <= 512 && !/[\s\p{Cc}]/u.test(r) && (l = r);
                      const n = (0, ce.Z)(t, "usage"),
                        o = Re((0, ce.Z)(n, "input_tokens")),
                        a = Re((0, ce.Z)(n, "output_tokens")),
                        c = (0, ce.Z)(n, "input_tokens_details"),
                        d = Re((0, ce.Z)(c, "cached_tokens")),
                        m = Re((0, ce.Z)(c, "cache_write_tokens")),
                        h = Re((0, ce.Z)((0, ce.Z)(n, "output_tokens_details"), "reasoning_tokens"));
                      if (void 0 !== o && (s.inputTokens = o, u = !0), void 0 !== a && (s.outputTokens = a, u = !0), void 0 === d && void 0 === m || (s.inputTokensDetails ??= new Ae.pH(), void 0 !== d && (s.inputTokensDetails.cachedTokens = d), void 0 !== m && (s.inputTokensDetails.cacheWriteTokens = m), u = !0), void 0 !== h && (s.outputTokensDetails = new Ae.ah({
                        reasoningTokens: h
                      }), u = !0), void 0 === i) {
                        const r = (0, ce.Z)(e, "type");
                        if ("response.completed" === r) i = Ae.Ts.SUCCESS;else if ("response.failed" === r || "error" === r) i = Ae.Ts.ERRORED;else if ("response.cancelled" === r) i = Ae.Ts.ABORTED;else if ("response.incomplete" === r) {
                          const e = (0, ce.Z)((0, ce.Z)(t, "incomplete_details"), "reason");
                          null != e && "max_output_tokens" !== e && "content_filter" !== e || (i = Ae.Ts.SUCCESS);
                        }
                      }
                    },
                    observeHeaders: function (e) {
                      if (p) return;
                      const t = Be(e.get("fireworks-prompt-tokens")),
                        r = Be(e.get("fireworks-cached-prompt-tokens"));
                      void 0 === t && void 0 === r || (o = new Ae.f$({
                        ...(void 0 === t ? {} : {
                          promptTokens: t
                        }),
                        ...(void 0 === r ? {} : {
                          cachedPromptTokens: r
                        })
                      }));
                    },
                    observeStream: function (e) {
                      const t = e.getReader();
                      let r = !1;
                      return new ReadableStream({
                        async pull(e) {
                          try {
                            const n = await t.read();
                            if (r) return;
                            if (n.done) return await m(void 0 !== a && "unknown" !== a && "error" !== a ? Ae.Ts.SUCCESS : Ae.Ts.ERRORED), t.releaseLock(), void e.close();
                            if ("error" === n.value.type) return d = !0, await t.cancel(n.value.error), await h(n.value.error), t.releaseLock(), e.enqueue(n.value), void e.close();
                            "finish" === n.value.type && (a = n.value.finishReason), e.enqueue(n.value);
                          } catch (n) {
                            if (r) return;
                            let s = n;
                            try {
                              await h(n);
                            } catch (e) {
                              s = e;
                            }
                            t.releaseLock(), e.error(s);
                          }
                        },
                        async cancel(e) {
                          r = !0;
                          try {
                            await t.cancel(e);
                          } finally {
                            try {
                              await m(Ae.Ts.ABORTED);
                            } finally {
                              t.releaseLock();
                            }
                          }
                        }
                      }, {
                        highWaterMark: 0
                      });
                    },
                    finishOnError: h
                  };
                }(e, o, t.abortSignal);
                try {
                  const o = re({
                      ...n,
                      onResponseEvent: s.onResponseEvent,
                      fetch: async (e, t) => {
                        const n = await r(e, t);
                        return s.observeHeaders(n.headers), n;
                      }
                    }).responses(e),
                    i = await o.doStream(t);
                  return {
                    ...i,
                    stream: s.observeStream(i.stream)
                  };
                } catch (e) {
                  try {
                    await s.finishOnError(e);
                  } catch (e) {
                    return {
                      stream: new ReadableStream({
                        start(t) {
                          t.error(e);
                        }
                      }),
                      rawCall: {
                        rawPrompt: void 0,
                        rawSettings: {}
                      }
                    };
                  }
                  throw e;
                }
              }
            });
          }(r, e)), {
            model: e.outputLimitModel ?? {
              id: e.modelId,
              displayName: e.modelId
            },
            maxOutputTokens: e.maxOutputTokens,
            requestId: e.gatewayRequestId
          }),
          o = new oe.Uv(s, void 0, {
            openai: {
              strictSchemas: !1,
              store: !1
            }
          }).getSession(e.promptMiddleware),
          i = Ge(void 0 === e.promptMiddleware ? function (e, t) {
            return function (e) {
              const t = e.toLowerCase(),
                r = t.includes("opus") && ["4.6", "4-6", "4.7", "4-7", "4.8", "4-8"].some(e => t.includes(e)),
                n = t.includes("sonnet") && (t.includes("4.6") || t.includes("4-6")),
                s = t.includes("sonnet-5") || t.includes("sonnet 5"),
                o = t.includes("opus-5") || t.includes("opus 5"),
                i = t.includes("fable-5");
              return !(r || o || n || s || i);
            }(t) ? e : {
              getExecutor: t => (0, oe.sk)()((0, oe.mf)()(e.getExecutor(t))),
              getModelId: () => e.getModelId()
            };
          }(o, r) : o, e.contextWindow ?? n);
        return {
          promptSession: i,
          promptToolSession: {
            getExecutor: () => new ne.Ycw(i.getExecutor())
          },
          ...(void 0 === n ? {} : {
            contextLength: n
          })
        };
      }
      class rt extends Error {
        constructor(e) {
          super(`Could not reach your private inference gateway at ${e}.`), this.baseUrl = e, this.name = "PrivateInferenceGatewayUnreachableError";
        }
      }
      async function nt(e) {
        const t = e.configFile?.path;
        let r;
        if (void 0 !== t) try {
          r = (0, n.readFileSync)(t, "utf8");
        } catch {
          r = void 0;
        }
        const a = (0, o.rX)({
          configFileContent: r,
          configFilePath: t,
          env: e.env
        });
        if (void 0 === a) throw new o.dM("Private inference config: no configuration present");
        e.onCatalogParsed?.(a);
        const c = new Map(),
          l = new Set(),
          u = await (0, s.PH)([...a.models], async t => ({
            id: t.id,
            probe: await st(t.endpoint, t.providerModelId, e.probeTimeoutMs)
          }), {
            max: 8
          });
        for (const {
          id: e,
          probe: t
        } of u) "no-answer" === t ? l.add(e) : "unusable-answer" !== t && c.set(e, t);
        try {
          return function (e, t) {
            0 === e.models.length && (0, o.zF)("catalog lists no models; at least one model is required");
            const r = new Set();
            for (const t of e.models) t.id === i && (0, o.zF)(`model id "${i}" is reserved for Cursor's Auto router; rename the [model.${i}] table ([models] default = "<key>" names the default model)`), r.has(t.id) && (0, o.zF)(`catalog lists model "${t.id}" more than once`), r.add(t.id);
            return r.has(e.defaultModelId) || (0, o.zF)(`defaultModelId "${e.defaultModelId}" is not one of the catalog models (${[...r].join(", ")})`), {
              models: e.models.map(e => (0, o.yz)(e, t.get(e.id))),
              defaultModelId: e.defaultModelId
            };
          }(a, c);
        } catch (e) {
          const t = a.models.find(e => l.has(e.id) && !function (e) {
            try {
              return (0, o.yz)(e, void 0), !0;
            } catch {
              return !1;
            }
          }(e));
          if (void 0 !== t) throw new rt(t.endpoint.baseUrl);
          throw e;
        }
      }
      async function st(e, t, r) {
        const n = await (0, a.g3)({
          modelId: t,
          baseUrl: e.baseUrl,
          ...ot(e),
          ...(void 0 === r ? {} : {
            timeoutMs: r
          })
        });
        if ("string" == typeof n) return n;
        const s = n.entry;
        return {
          extendedCapabilities: n.extendedCapabilitiesDetected,
          ...(void 0 === s ? {} : {
            contextLength: s.contextLength,
            longContextThresholdTokens: s.longContextThresholdTokens,
            maxOutputTokens: s.maxOutputTokens,
            supportsVision: s.supportsVision,
            reasoningEffortValues: s.reasoningEffortValues,
            advertisedDialect: (0, a.Nz)(s.apiTypes)
          })
        };
      }
      function ot(e) {
        return {
          ...(void 0 === e.apiKey ? {} : {
            apiKey: e.apiKey
          }),
          ...it(e.apiKeyHelper),
          ...(void 0 === e.headers ? {} : {
            customHeaders: {
              ...e.headers
            }
          })
        };
      }
      function it(e) {
        return void 0 === e ? {} : {
          apiKeyHelper: {
            command: e.command,
            ...(void 0 === e.args ? {} : {
              args: e.args
            }),
            ...(void 0 === e.tokenTtlSecs ? {} : {
              tokenTtlMs: 1e3 * e.tokenTtlSecs
            }),
            ...(void 0 === e.timeoutSecs ? {} : {
              timeoutMs: 1e3 * e.timeoutSecs
            })
          }
        };
      }
      function at(e, t = {}) {
        const r = Ze();
        return async e => {
          const n = [t.onGatewayRequest, e.onGatewayRequest].filter(e => void 0 !== e),
            s = await tt({
              modelId: e.model.providerModelId,
              baseUrl: e.model.endpoint.baseUrl,
              ...ot(e.model.endpoint),
              toolOutputLatch: r,
              vision: e.model.vision,
              gatewayRequestId: e.originalRequestId,
              modelParameters: [...e.modelParameters],
              contextWindow: e.model.contextWindowTokens,
              ...(void 0 === e.model.maxOutputTokens ? {} : {
                maxOutputTokens: e.model.maxOutputTokens
              }),
              outputLimitModel: {
                id: e.model.id,
                displayName: e.model.displayName
              },
              ...(void 0 === e.onUsage ? {} : {
                onUsage: e.onUsage
              }),
              ...(void 0 === e.promptMiddleware ? {} : {
                promptMiddleware: e.promptMiddleware
              }),
              ...(void 0 === e.model.effort ? {} : {
                configuredEffortValues: e.model.effort.tiers.map(e => e.value)
              }),
              includeEncryptedReasoningContent: e.model.supportsPersistedReasoning,
              ...(0 === n.length ? {} : {
                gatewayTiming: {
                  requestId: e.originalRequestId,
                  attempt: e.attempt ?? 0,
                  onTiming: e => {
                    for (const t of n) t(e);
                  }
                }
              })
            });
          return {
            promptSession: s.promptSession,
            promptToolSession: s.promptToolSession,
            ...(void 0 === s.contextLength ? {} : {
              contextLength: s.contextLength
            })
          };
        };
      }
      function ct(e) {
        const t = (0, o.$B)(e),
          r = t.length > 1,
          n = e.models.map(t => {
            const n = t.id === e.defaultModelId ? " (default)" : "",
              s = t.providerModelId === t.id ? "" : ` -> ${t.providerModelId}`,
              o = r ? ` on ${t.endpoint.baseUrl}` : "",
              i = void 0 === t.effort ? "off" : `${t.effort.default} of [${t.effort.tiers.map(e => e.id).join(", ")}]`,
              a = void 0 === t.maxOutputTokens ? "gateway default" : `${t.maxOutputTokens} tokens`;
            return `"${t.id}"${s}${n}${o}: context ${t.contextWindowTokens} tokens, max output ${a}, vision ${t.vision}, web search ${t.webSearchTool ?? "off"}, reasoning ${i}`;
          }),
          s = e.models.length;
        return `${s} model${1 === s ? "" : "s"} on ${t.join(", ")} — ${n.join("; ")}`;
      }