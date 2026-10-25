var Gl = class {
        constructor({
          model: e,
          telemetry: t,
          headers: r,
          settings: n,
          maxRetries: o,
          abortSignal: s,
          system: i,
          prompt: a,
          messages: l,
          tools: c,
          toolChoice: u,
          toolCallStreaming: d,
          transforms: p,
          activeTools: h,
          repairToolCall: m,
          maxSteps: f,
          output: g,
          continueSteps: y,
          providerOptions: v,
          now: w,
          currentDate: b,
          generateId: _,
          generateMessageId: S,
          onChunk: x,
          onError: k,
          onFinish: T,
          onStepFinish: E
        }) {
          var C;
          if (this.warningsPromise = new Za(), this.usagePromise = new Za(), this.finishReasonPromise = new Za(), this.providerMetadataPromise = new Za(), this.textPromise = new Za(), this.reasoningPromise = new Za(), this.reasoningDetailsPromise = new Za(), this.sourcesPromise = new Za(), this.filesPromise = new Za(), this.toolCallsPromise = new Za(), this.toolResultsPromise = new Za(), this.requestPromise = new Za(), this.responsePromise = new Za(), this.stepsPromise = new Za(), f < 1) throw new ki({
            parameter: "maxSteps",
            value: f,
            message: "maxSteps must be at least 1"
          });
          this.output = g;
          let I,
            A = "",
            P = "",
            M = "",
            R = [],
            O = [],
            D = [];
          const N = [],
            F = {
              id: _(),
              timestamp: b(),
              modelId: e.modelId,
              messages: []
            };
          let L,
            U,
            B = [],
            $ = [],
            q = "initial";
          const j = [];
          let J;
          const z = new TransformStream({
              async transform(e, t) {
                t.enqueue(e);
                const {
                  part: r
                } = e;
                if ("text-delta" !== r.type && "reasoning" !== r.type && "source" !== r.type && "tool-call" !== r.type && "tool-result" !== r.type && "tool-call-streaming-start" !== r.type && "tool-call-delta" !== r.type || (await (null == x ? void 0 : x({
                  chunk: r
                }))), "error" === r.type && (await (null == k ? void 0 : k({
                  error: r.error
                }))), "text-delta" === r.type && (A += r.textDelta, P += r.textDelta, M += r.textDelta), "reasoning" === r.type && (null == I ? (I = {
                  type: "text",
                  text: r.textDelta
                }, R.push(I)) : I.text += r.textDelta), "reasoning-signature" === r.type) {
                  if (null == I) throw new In({
                    name: "InvalidStreamPart",
                    message: "reasoning-signature without reasoning"
                  });
                  I.signature = r.signature, I = void 0;
                }
                if ("redacted-reasoning" === r.type && R.push({
                  type: "redacted",
                  data: r.data
                }), "file" === r.type && O.push(r), "source" === r.type && (N.push(r.source), D.push(r.source)), "tool-call" === r.type && B.push(r), "tool-result" === r.type && $.push(r), "step-finish" === r.type) {
                  const e = Rl({
                    text: P,
                    files: O,
                    reasoning: R,
                    tools: null != c ? c : {},
                    toolCalls: B,
                    toolResults: $,
                    messageId: r.messageId,
                    generateMessageId: S
                  });
                  let t = "done";
                  j.length + 1 < f && (y && "length" === r.finishReason && 0 === B.length ? t = "continue" : B.length > 0 && $.length === B.length && (t = "tool-result"));
                  const n = {
                    stepType: q,
                    text: A,
                    reasoning: Ml(R),
                    reasoningDetails: R,
                    files: O,
                    sources: D,
                    toolCalls: B,
                    toolResults: $,
                    finishReason: r.finishReason,
                    usage: r.usage,
                    warnings: r.warnings,
                    logprobs: r.logprobs,
                    request: r.request,
                    response: {
                      ...r.response,
                      messages: [...F.messages, ...e]
                    },
                    providerMetadata: r.experimental_providerMetadata,
                    experimental_providerMetadata: r.experimental_providerMetadata,
                    isContinued: r.isContinued
                  };
                  await (null == E ? void 0 : E(n)), j.push(n), B = [], $ = [], A = "", D = [], R = [], O = [], I = void 0, "done" !== t && (q = t), "continue" !== t && (F.messages.push(...e), P = "");
                }
                "finish" === r.type && (F.id = r.response.id, F.timestamp = r.response.timestamp, F.modelId = r.response.modelId, F.headers = r.response.headers, U = r.usage, L = r.finishReason);
              },
              async flush(e) {
                var r;
                try {
                  if (0 === j.length) return;
                  const e = j[j.length - 1];
                  X.warningsPromise.resolve(e.warnings), X.requestPromise.resolve(e.request), X.responsePromise.resolve(e.response), X.toolCallsPromise.resolve(e.toolCalls), X.toolResultsPromise.resolve(e.toolResults), X.providerMetadataPromise.resolve(e.experimental_providerMetadata), X.reasoningPromise.resolve(e.reasoning), X.reasoningDetailsPromise.resolve(e.reasoningDetails);
                  const n = null != L ? L : "unknown",
                    o = null != U ? U : {
                      completionTokens: NaN,
                      promptTokens: NaN,
                      totalTokens: NaN
                    };
                  X.finishReasonPromise.resolve(n), X.usagePromise.resolve(o), X.textPromise.resolve(M), X.sourcesPromise.resolve(N), X.filesPromise.resolve(e.files), X.stepsPromise.resolve(j), await (null == T ? void 0 : T({
                    finishReason: n,
                    logprobs: void 0,
                    usage: o,
                    text: M,
                    reasoning: e.reasoning,
                    reasoningDetails: e.reasoningDetails,
                    files: e.files,
                    sources: e.sources,
                    toolCalls: e.toolCalls,
                    toolResults: e.toolResults,
                    request: null != (r = e.request) ? r : {},
                    response: e.response,
                    warnings: e.warnings,
                    providerMetadata: e.providerMetadata,
                    experimental_providerMetadata: e.experimental_providerMetadata,
                    steps: j
                  })), J.setAttributes($i({
                    telemetry: t,
                    attributes: {
                      "ai.response.finishReason": n,
                      "ai.response.text": {
                        output: () => M
                      },
                      "ai.response.toolCalls": {
                        output: () => {
                          var t;
                          return (null == (t = e.toolCalls) ? void 0 : t.length) ? JSON.stringify(e.toolCalls) : void 0;
                        }
                      },
                      "ai.usage.promptTokens": o.promptTokens,
                      "ai.usage.completionTokens": o.completionTokens,
                      "ai.response.providerMetadata": JSON.stringify(e.providerMetadata)
                    }
                  }));
                } catch (t) {
                  e.error(t);
                } finally {
                  J.end();
                }
              }
            }),
            H = Qa();
          this.addStream = H.addStream, this.closeStream = H.close;
          let W = H.stream;
          for (const e of p) W = W.pipeThrough(e({
            tools: c,
            stopStream() {
              H.terminate();
            }
          }));
          this.baseStream = W.pipeThrough(function (e) {
            if (!e) return new TransformStream({
              transform(e, t) {
                t.enqueue({
                  part: e,
                  partialOutput: void 0
                });
              }
            });
            let t = "",
              r = "",
              n = "";
            function o({
              controller: e,
              partialOutput: t
            }) {
              e.enqueue({
                part: {
                  type: "text-delta",
                  textDelta: r
                },
                partialOutput: t
              }), r = "";
            }
            return new TransformStream({
              transform(s, i) {
                if ("step-finish" === s.type && o({
                  controller: i
                }), "text-delta" !== s.type) return void i.enqueue({
                  part: s,
                  partialOutput: void 0
                });
                t += s.textDelta, r += s.textDelta;
                const a = e.parsePartial({
                  text: t
                });
                if (null != a) {
                  const e = JSON.stringify(a.partial);
                  e !== n && (o({
                    controller: i,
                    partialOutput: a.partial
                  }), n = e);
                }
              },
              flush(e) {
                r.length > 0 && o({
                  controller: e
                });
              }
            });
          }(g)).pipeThrough(z);
          const {
              maxRetries: G,
              retry: Y
            } = Ri({
              maxRetries: o
            }),
            V = Ui(t),
            K = Di({
              model: e,
              telemetry: t,
              headers: r,
              settings: {
                ...n,
                maxRetries: G
              }
            }),
            Z = Ja({
              prompt: {
                system: null != (C = null == g ? void 0 : g.injectIntoSystemPrompt({
                  system: i,
                  model: e
                })) ? C : i,
                prompt: a,
                messages: l
              },
              tools: c
            }),
            X = this;
          Bi({
            name: "ai.streamText",
            attributes: $i({
              telemetry: t,
              attributes: {
                ...Oi({
                  operationId: "ai.streamText",
                  telemetry: t
                }),
                ...K,
                "ai.prompt": {
                  input: () => JSON.stringify({
                    system: i,
                    prompt: a,
                    messages: l
                  })
                },
                "ai.settings.maxSteps": f
              }
            }),
            tracer: V,
            endWhenDone: !1,
            fn: async o => {
              J = o, await async function o({
                currentStep: a,
                responseMessages: l,
                usage: p,
                stepType: x,
                previousStepText: k,
                hasLeadingWhitespace: T,
                messageId: E
              }) {
                var C;
                const I = 0 === l.length ? Z.type : "messages",
                  A = [...Z.messages, ...l],
                  P = await ba({
                    prompt: {
                      type: I,
                      system: Z.system,
                      messages: A
                    },
                    modelSupportsImageUrls: e.supportsImageUrls,
                    modelSupportsUrl: null == (C = e.supportsUrl) ? void 0 : C.bind(e)
                  }),
                  M = {
                    type: "regular",
                    ...dl({
                      tools: c,
                      toolChoice: u,
                      activeTools: h
                    })
                  },
                  {
                    result: {
                      stream: R,
                      warnings: O,
                      rawResponse: D,
                      request: N
                    },
                    doStreamSpan: F,
                    startTimestampMs: L
                  } = await Y(() => Bi({
                    name: "ai.streamText.doStream",
                    attributes: $i({
                      telemetry: t,
                      attributes: {
                        ...Oi({
                          operationId: "ai.streamText.doStream",
                          telemetry: t
                        }),
                        ...K,
                        "ai.prompt.format": {
                          input: () => I
                        },
                        "ai.prompt.messages": {
                          input: () => Va(P)
                        },
                        "ai.prompt.tools": {
                          input: () => {
                            var e;
                            return null == (e = M.tools) ? void 0 : e.map(e => JSON.stringify(e));
                          }
                        },
                        "ai.prompt.toolChoice": {
                          input: () => null != M.toolChoice ? JSON.stringify(M.toolChoice) : void 0
                        },
                        "gen_ai.system": e.provider,
                        "gen_ai.request.model": e.modelId,
                        "gen_ai.request.frequency_penalty": n.frequencyPenalty,
                        "gen_ai.request.max_tokens": n.maxTokens,
                        "gen_ai.request.presence_penalty": n.presencePenalty,
                        "gen_ai.request.stop_sequences": n.stopSequences,
                        "gen_ai.request.temperature": n.temperature,
                        "gen_ai.request.top_k": n.topK,
                        "gen_ai.request.top_p": n.topP
                      }
                    }),
                    tracer: V,
                    endWhenDone: !1,
                    fn: async t => ({
                      startTimestampMs: w(),
                      doStreamSpan: t,
                      result: await e.doStream({
                        mode: M,
                        ..._a(n),
                        inputFormat: I,
                        responseFormat: null == g ? void 0 : g.responseFormat({
                          model: e
                        }),
                        prompt: P,
                        providerMetadata: v,
                        abortSignal: s,
                        headers: r
                      })
                    })
                  })),
                  U = function ({
                    tools: e,
                    generatorStream: t,
                    toolCallStreaming: r,
                    tracer: n,
                    telemetry: o,
                    system: s,
                    messages: i,
                    abortSignal: a,
                    repairToolCall: l
                  }) {
                    let c = null;
                    const u = new ReadableStream({
                        start(e) {
                          c = e;
                        }
                      }),
                      d = {},
                      p = new Set();
                    let h,
                      m = !1;
                    function f() {
                      m && 0 === p.size && (null != h && c.enqueue(h), c.close());
                    }
                    const g = new TransformStream({
                      async transform(t, u) {
                        const m = t.type;
                        switch (m) {
                          case "text-delta":
                          case "reasoning":
                          case "reasoning-signature":
                          case "redacted-reasoning":
                          case "source":
                          case "response-metadata":
                          case "error":
                            u.enqueue(t);
                            break;
                          case "file":
                            u.enqueue(new Hi({
                              data: t.data,
                              mimeType: t.mimeType
                            }));
                            break;
                          case "tool-call-delta":
                            r && (d[t.toolCallId] || (u.enqueue({
                              type: "tool-call-streaming-start",
                              toolCallId: t.toolCallId,
                              toolName: t.toolName
                            }), d[t.toolCallId] = !0), u.enqueue({
                              type: "tool-call-delta",
                              toolCallId: t.toolCallId,
                              toolName: t.toolName,
                              argsTextDelta: t.argsTextDelta
                            }));
                            break;
                          case "tool-call":
                            try {
                              const r = await Al({
                                toolCall: t,
                                tools: e,
                                repairToolCall: l,
                                system: s,
                                messages: i
                              });
                              u.enqueue(r);
                              const d = e[r.toolName];
                              if (null != d.execute) {
                                const e = Ho();
                                p.add(e), Bi({
                                  name: "ai.toolCall",
                                  attributes: $i({
                                    telemetry: o,
                                    attributes: {
                                      ...Oi({
                                        operationId: "ai.toolCall",
                                        telemetry: o
                                      }),
                                      "ai.toolCall.name": r.toolName,
                                      "ai.toolCall.id": r.toolCallId,
                                      "ai.toolCall.args": {
                                        output: () => JSON.stringify(r.args)
                                      }
                                    }
                                  }),
                                  tracer: n,
                                  fn: async t => d.execute(r.args, {
                                    toolCallId: r.toolCallId,
                                    messages: i,
                                    abortSignal: a
                                  }).then(n => {
                                    c.enqueue({
                                      ...r,
                                      type: "tool-result",
                                      result: n
                                    }), p.delete(e), f();
                                    try {
                                      t.setAttributes($i({
                                        telemetry: o,
                                        attributes: {
                                          "ai.toolCall.result": {
                                            output: () => JSON.stringify(n)
                                          }
                                        }
                                      }));
                                    } catch (e) {}
                                  }, t => {
                                    c.enqueue({
                                      type: "error",
                                      error: new ul({
                                        toolCallId: r.toolCallId,
                                        toolName: r.toolName,
                                        toolArgs: r.args,
                                        cause: t
                                      })
                                    }), p.delete(e), f();
                                  })
                                });
                              }
                            } catch (e) {
                              c.enqueue({
                                type: "error",
                                error: e
                              });
                            }
                            break;
                          case "finish":
                            h = {
                              type: "finish",
                              finishReason: t.finishReason,
                              logprobs: t.logprobs,
                              usage: Ha(t.usage),
                              experimental_providerMetadata: t.providerMetadata
                            };
                            break;
                          default:
                            throw new Error(`Unhandled chunk type: ${m}`);
                        }
                      },
                      flush() {
                        m = !0, f();
                      }
                    });
                    return new ReadableStream({
                      start: async e => Promise.all([t.pipeThrough(g).pipeTo(new WritableStream({
                        write(t) {
                          e.enqueue(t);
                        },
                        close() {}
                      })), u.pipeTo(new WritableStream({
                        write(t) {
                          e.enqueue(t);
                        },
                        close() {
                          e.close();
                        }
                      }))])
                    });
                  }({
                    tools: c,
                    generatorStream: R,
                    toolCallStreaming: d,
                    tracer: V,
                    telemetry: t,
                    system: i,
                    messages: A,
                    repairToolCall: m,
                    abortSignal: s
                  }),
                  B = null != N ? N : {},
                  $ = [],
                  q = [],
                  j = [],
                  J = [];
                let z,
                  H,
                  W,
                  G = "unknown",
                  Q = {
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  },
                  ee = !0,
                  te = "",
                  re = "continue" === x ? k : "",
                  ne = {
                    id: _(),
                    timestamp: b(),
                    modelId: e.modelId
                  },
                  oe = "",
                  se = !1,
                  ie = !0,
                  ae = !1;
                async function le({
                  controller: e,
                  chunk: t
                }) {
                  e.enqueue(t), te += t.textDelta, re += t.textDelta, se = !0, ae = t.textDelta.trimEnd() !== t.textDelta;
                }
                X.addStream(U.pipeThrough(new TransformStream({
                  async transform(e, t) {
                    var r, n, o;
                    if (ee) {
                      const e = w() - L;
                      ee = !1, F.addEvent("ai.stream.firstChunk", {
                        "ai.response.msToFirstChunk": e
                      }), F.setAttributes({
                        "ai.response.msToFirstChunk": e
                      }), t.enqueue({
                        type: "step-start",
                        messageId: E,
                        request: B,
                        warnings: null != O ? O : []
                      });
                    }
                    if ("text-delta" === e.type && 0 === e.textDelta.length) return;
                    const s = e.type;
                    switch (s) {
                      case "text-delta":
                        if (y) {
                          const r = ie && T ? e.textDelta.trimStart() : e.textDelta;
                          if (0 === r.length) break;
                          ie = !1, oe += r;
                          const n = hl(oe);
                          null != n && (oe = n.suffix, await le({
                            controller: t,
                            chunk: {
                              type: "text-delta",
                              textDelta: n.prefix + n.whitespace
                            }
                          }));
                        } else await le({
                          controller: t,
                          chunk: e
                        });
                        break;
                      case "reasoning":
                        t.enqueue(e), null == z ? (z = {
                          type: "text",
                          text: e.textDelta
                        }, j.push(z)) : z.text += e.textDelta;
                        break;
                      case "reasoning-signature":
                        if (t.enqueue(e), null == z) throw new Ll({
                          chunk: e,
                          message: "reasoning-signature without reasoning"
                        });
                        z.signature = e.signature, z = void 0;
                        break;
                      case "redacted-reasoning":
                        t.enqueue(e), j.push({
                          type: "redacted",
                          data: e.data
                        });
                        break;
                      case "tool-call":
                        t.enqueue(e), $.push(e);
                        break;
                      case "tool-result":
                        t.enqueue(e), q.push(e);
                        break;
                      case "response-metadata":
                        ne = {
                          id: null != (r = e.id) ? r : ne.id,
                          timestamp: null != (n = e.timestamp) ? n : ne.timestamp,
                          modelId: null != (o = e.modelId) ? o : ne.modelId
                        };
                        break;
                      case "finish":
                        {
                          Q = e.usage, G = e.finishReason, H = e.experimental_providerMetadata, W = e.logprobs;
                          const t = w() - L;
                          F.addEvent("ai.stream.finish"), F.setAttributes({
                            "ai.response.msToFinish": t,
                            "ai.response.avgCompletionTokensPerSecond": 1e3 * Q.completionTokens / t
                          });
                          break;
                        }
                      case "file":
                        J.push(e), t.enqueue(e);
                        break;
                      case "source":
                      case "tool-call-streaming-start":
                      case "tool-call-delta":
                        t.enqueue(e);
                        break;
                      case "error":
                        t.enqueue(e), G = "error";
                        break;
                      default:
                        throw new Error(`Unknown chunk type: ${s}`);
                    }
                  },
                  async flush(e) {
                    const r = $.length > 0 ? JSON.stringify($) : void 0;
                    let n = "done";
                    a + 1 < f && (y && "length" === G && 0 === $.length ? n = "continue" : $.length > 0 && q.length === $.length && (n = "tool-result")), y && oe.length > 0 && ("continue" !== n || "continue" === x && !se) && (await le({
                      controller: e,
                      chunk: {
                        type: "text-delta",
                        textDelta: oe
                      }
                    }), oe = "");
                    try {
                      F.setAttributes($i({
                        telemetry: t,
                        attributes: {
                          "ai.response.finishReason": G,
                          "ai.response.text": {
                            output: () => te
                          },
                          "ai.response.toolCalls": {
                            output: () => r
                          },
                          "ai.response.id": ne.id,
                          "ai.response.model": ne.modelId,
                          "ai.response.timestamp": ne.timestamp.toISOString(),
                          "ai.response.providerMetadata": JSON.stringify(H),
                          "ai.usage.promptTokens": Q.promptTokens,
                          "ai.usage.completionTokens": Q.completionTokens,
                          "gen_ai.response.finish_reasons": [G],
                          "gen_ai.response.id": ne.id,
                          "gen_ai.response.model": ne.modelId,
                          "gen_ai.usage.input_tokens": Q.promptTokens,
                          "gen_ai.usage.output_tokens": Q.completionTokens
                        }
                      }));
                    } catch (e) {} finally {
                      F.end();
                    }
                    e.enqueue({
                      type: "step-finish",
                      finishReason: G,
                      usage: Q,
                      providerMetadata: H,
                      experimental_providerMetadata: H,
                      logprobs: W,
                      request: B,
                      response: {
                        ...ne,
                        headers: null == D ? void 0 : D.headers
                      },
                      warnings: O,
                      isContinued: "continue" === n,
                      messageId: E
                    });
                    const s = Wa(p, Q);
                    if ("done" === n) e.enqueue({
                      type: "finish",
                      finishReason: G,
                      usage: s,
                      providerMetadata: H,
                      experimental_providerMetadata: H,
                      logprobs: W,
                      response: {
                        ...ne,
                        headers: null == D ? void 0 : D.headers
                      }
                    }), X.closeStream();else {
                      if ("continue" === x) {
                        const e = l[l.length - 1];
                        "string" == typeof e.content ? e.content += te : e.content.push({
                          text: te,
                          type: "text"
                        });
                      } else l.push(...Rl({
                        text: te,
                        files: J,
                        reasoning: j,
                        tools: null != c ? c : {},
                        toolCalls: $,
                        toolResults: q,
                        messageId: E,
                        generateMessageId: S
                      }));
                      await o({
                        currentStep: a + 1,
                        responseMessages: l,
                        usage: s,
                        stepType: n,
                        previousStepText: re,
                        hasLeadingWhitespace: ae,
                        messageId: "continue" === n ? E : S()
                      });
                    }
                  }
                })));
              }({
                currentStep: 0,
                responseMessages: [],
                usage: {
                  promptTokens: 0,
                  completionTokens: 0,
                  totalTokens: 0
                },
                previousStepText: "",
                stepType: "initial",
                hasLeadingWhitespace: !1,
                messageId: S()
              });
            }
          }).catch(e => {
            X.addStream(new ReadableStream({
              start(t) {
                t.enqueue({
                  type: "error",
                  error: e
                }), t.close();
              }
            })), X.closeStream();
          });
        }
        get warnings() {
          return this.warningsPromise.value;
        }
        get usage() {
          return this.usagePromise.value;
        }
        get finishReason() {
          return this.finishReasonPromise.value;
        }
        get experimental_providerMetadata() {
          return this.providerMetadataPromise.value;
        }
        get providerMetadata() {
          return this.providerMetadataPromise.value;
        }
        get text() {
          return this.textPromise.value;
        }
        get reasoning() {
          return this.reasoningPromise.value;
        }
        get reasoningDetails() {
          return this.reasoningDetailsPromise.value;
        }
        get sources() {
          return this.sourcesPromise.value;
        }
        get files() {
          return this.filesPromise.value;
        }
        get toolCalls() {
          return this.toolCallsPromise.value;
        }
        get toolResults() {
          return this.toolResultsPromise.value;
        }
        get request() {
          return this.requestPromise.value;
        }
        get response() {
          return this.responsePromise.value;
        }
        get steps() {
          return this.stepsPromise.value;
        }
        teeStream() {
          const [e, t] = this.baseStream.tee();
          return this.baseStream = t, e;
        }
        get textStream() {
          return Ya(this.teeStream().pipeThrough(new TransformStream({
            transform({
              part: e
            }, t) {
              "text-delta" === e.type && t.enqueue(e.textDelta);
            }
          })));
        }
        get fullStream() {
          return Ya(this.teeStream().pipeThrough(new TransformStream({
            transform({
              part: e
            }, t) {
              t.enqueue(e);
            }
          })));
        }
        async consumeStream(e) {
          var t;
          try {
            await async function ({
              stream: e,
              onError: t
            }) {
              const r = e.getReader();
              try {
                for (;;) {
                  const {
                    done: e
                  } = await r.read();
                  if (e) break;
                }
              } catch (e) {
                null == t || t(e);
              } finally {
                r.releaseLock();
              }
            }({
              stream: this.fullStream,
              onError: null == e ? void 0 : e.onError
            });
          } catch (r) {
            null == (t = null == e ? void 0 : e.onError) || t.call(e, r);
          }
        }
        get experimental_partialOutputStream() {
          if (null == this.output) throw new sl();
          return Ya(this.teeStream().pipeThrough(new TransformStream({
            transform({
              partialOutput: e
            }, t) {
              null != e && t.enqueue(e);
            }
          })));
        }
        toDataStreamInternal({
          getErrorMessage: e = () => "An error occurred.",
          sendUsage: t = !0,
          sendReasoning: r = !1,
          sendSources: n = !1,
          experimental_sendFinish: o = !0
        }) {
          return this.fullStream.pipeThrough(new TransformStream({
            transform: async (s, i) => {
              const a = s.type;
              switch (a) {
                case "text-delta":
                  i.enqueue(di("text", s.textDelta));
                  break;
                case "reasoning":
                  r && i.enqueue(di("reasoning", s.textDelta));
                  break;
                case "redacted-reasoning":
                  r && i.enqueue(di("redacted_reasoning", {
                    data: s.data
                  }));
                  break;
                case "reasoning-signature":
                  r && i.enqueue(di("reasoning_signature", {
                    signature: s.signature
                  }));
                  break;
                case "file":
                  i.enqueue(di("file", {
                    mimeType: s.mimeType,
                    data: s.base64
                  }));
                  break;
                case "source":
                  n && i.enqueue(di("source", s.source));
                  break;
                case "tool-call-streaming-start":
                  i.enqueue(di("tool_call_streaming_start", {
                    toolCallId: s.toolCallId,
                    toolName: s.toolName
                  }));
                  break;
                case "tool-call-delta":
                  i.enqueue(di("tool_call_delta", {
                    toolCallId: s.toolCallId,
                    argsTextDelta: s.argsTextDelta
                  }));
                  break;
                case "tool-call":
                  i.enqueue(di("tool_call", {
                    toolCallId: s.toolCallId,
                    toolName: s.toolName,
                    args: s.args
                  }));
                  break;
                case "tool-result":
                  i.enqueue(di("tool_result", {
                    toolCallId: s.toolCallId,
                    result: s.result
                  }));
                  break;
                case "error":
                  i.enqueue(di("error", e(s.error)));
                  break;
                case "step-start":
                  i.enqueue(di("start_step", {
                    messageId: s.messageId
                  }));
                  break;
                case "step-finish":
                  i.enqueue(di("finish_step", {
                    finishReason: s.finishReason,
                    usage: t ? {
                      promptTokens: s.usage.promptTokens,
                      completionTokens: s.usage.completionTokens
                    } : void 0,
                    isContinued: s.isContinued
                  }));
                  break;
                case "finish":
                  o && i.enqueue(di("finish_message", {
                    finishReason: s.finishReason,
                    usage: t ? {
                      promptTokens: s.usage.promptTokens,
                      completionTokens: s.usage.completionTokens
                    } : void 0
                  }));
                  break;
                default:
                  throw new Error(`Unknown chunk type: ${a}`);
              }
            }
          }));
        }
        pipeDataStreamToResponse(e, {
          status: t,
          statusText: r,
          headers: n,
          data: o,
          getErrorMessage: s,
          sendUsage: i,
          sendReasoning: a,
          sendSources: l,
          experimental_sendFinish: c
        } = {}) {
          wi({
            response: e,
            status: t,
            statusText: r,
            headers: vi(n, {
              contentType: "text/plain; charset=utf-8",
              dataStreamVersion: "v1"
            }),
            stream: this.toDataStream({
              data: o,
              getErrorMessage: s,
              sendUsage: i,
              sendReasoning: a,
              sendSources: l,
              experimental_sendFinish: c
            })
          });
        }
        pipeTextStreamToResponse(e, t) {
          wi({
            response: e,
            status: null == t ? void 0 : t.status,
            statusText: null == t ? void 0 : t.statusText,
            headers: vi(null == t ? void 0 : t.headers, {
              contentType: "text/plain; charset=utf-8"
            }),
            stream: this.textStream.pipeThrough(new TextEncoderStream())
          });
        }
        toDataStream(e) {
          const t = this.toDataStreamInternal({
            getErrorMessage: null == e ? void 0 : e.getErrorMessage,
            sendUsage: null == e ? void 0 : e.sendUsage,
            sendReasoning: null == e ? void 0 : e.sendReasoning,
            sendSources: null == e ? void 0 : e.sendSources,
            experimental_sendFinish: null == e ? void 0 : e.experimental_sendFinish
          }).pipeThrough(new TextEncoderStream());
          return (null == e ? void 0 : e.data) ? Jl(null == e ? void 0 : e.data.stream, t) : t;
        }
        mergeIntoDataStream(e, t) {
          e.merge(this.toDataStreamInternal({
            getErrorMessage: e.onError,
            sendUsage: null == t ? void 0 : t.sendUsage,
            sendReasoning: null == t ? void 0 : t.sendReasoning,
            sendSources: null == t ? void 0 : t.sendSources,
            experimental_sendFinish: null == t ? void 0 : t.experimental_sendFinish
          }));
        }
        toDataStreamResponse({
          headers: e,
          status: t,
          statusText: r,
          data: n,
          getErrorMessage: o,
          sendUsage: s,
          sendReasoning: i,
          sendSources: a,
          experimental_sendFinish: l
        } = {}) {
          return new Response(this.toDataStream({
            data: n,
            getErrorMessage: o,
            sendUsage: s,
            sendReasoning: i,
            sendSources: a,
            experimental_sendFinish: l
          }), {
            status: t,
            statusText: r,
            headers: yi(e, {
              contentType: "text/plain; charset=utf-8",
              dataStreamVersion: "v1"
            })
          });
        }
        toTextStreamResponse(e) {
          var t;
          return new Response(this.textStream.pipeThrough(new TextEncoderStream()), {
            status: null != (t = null == e ? void 0 : e.status) ? t : 200,
            headers: yi(null == e ? void 0 : e.headers, {
              contentType: "text/plain; charset=utf-8"
            })
          });
        }
      };