var da = class {
        constructor({
          model: e,
          telemetry: t,
          headers: r,
          settings: n,
          maxRetries: s,
          abortSignal: o,
          system: i,
          prompt: a,
          messages: c,
          tools: l,
          toolChoice: u,
          toolCallStreaming: d,
          transforms: p,
          activeTools: m,
          repairToolCall: h,
          maxSteps: f,
          output: g,
          continueSteps: y,
          providerOptions: w,
          now: v,
          currentDate: _,
          generateId: b,
          generateMessageId: S,
          onChunk: k,
          onError: x,
          onFinish: E,
          onStepFinish: I
        }) {
          var T;
          if (this.warningsPromise = new fi(), this.usagePromise = new fi(), this.finishReasonPromise = new fi(), this.providerMetadataPromise = new fi(), this.textPromise = new fi(), this.reasoningPromise = new fi(), this.reasoningDetailsPromise = new fi(), this.sourcesPromise = new fi(), this.filesPromise = new fi(), this.toolCallsPromise = new fi(), this.toolResultsPromise = new fi(), this.requestPromise = new fi(), this.responsePromise = new fi(), this.stepsPromise = new fi(), f < 1) throw new Ls({
            parameter: "maxSteps",
            value: f,
            message: "maxSteps must be at least 1"
          });
          this.output = g;
          let C,
            P = "",
            A = "",
            R = "",
            M = [],
            J = [],
            O = [];
          const B = [],
            D = {
              id: b(),
              timestamp: _(),
              modelId: e.modelId,
              messages: []
            };
          let q,
            N,
            F = [],
            U = [],
            L = "initial";
          const $ = [];
          let j;
          const G = new TransformStream({
              async transform(e, t) {
                t.enqueue(e);
                const {
                  part: r
                } = e;
                if ("text-delta" !== r.type && "reasoning" !== r.type && "source" !== r.type && "tool-call" !== r.type && "tool-result" !== r.type && "tool-call-streaming-start" !== r.type && "tool-call-delta" !== r.type || (await (null == k ? void 0 : k({
                  chunk: r
                }))), "error" === r.type && (await (null == x ? void 0 : x({
                  error: r.error
                }))), "text-delta" === r.type && (P += r.textDelta, A += r.textDelta, R += r.textDelta), "reasoning" === r.type && (null == C ? (C = {
                  type: "text",
                  text: r.textDelta
                }, M.push(C)) : C.text += r.textDelta), "reasoning-signature" === r.type) {
                  if (null == C) throw new Cr({
                    name: "InvalidStreamPart",
                    message: "reasoning-signature without reasoning"
                  });
                  C.signature = r.signature, C = void 0;
                }
                if ("redacted-reasoning" === r.type && M.push({
                  type: "redacted",
                  data: r.data
                }), "file" === r.type && J.push(r), "source" === r.type && (B.push(r.source), O.push(r.source)), "tool-call" === r.type && F.push(r), "tool-result" === r.type && U.push(r), "step-finish" === r.type) {
                  const e = Yi({
                    text: A,
                    files: J,
                    reasoning: M,
                    tools: null != l ? l : {},
                    toolCalls: F,
                    toolResults: U,
                    messageId: r.messageId,
                    generateMessageId: S
                  });
                  let t = "done";
                  $.length + 1 < f && (y && "length" === r.finishReason && 0 === F.length ? t = "continue" : F.length > 0 && U.length === F.length && (t = "tool-result"));
                  const n = {
                    stepType: L,
                    text: P,
                    reasoning: Vi(M),
                    reasoningDetails: M,
                    files: J,
                    sources: O,
                    toolCalls: F,
                    toolResults: U,
                    finishReason: r.finishReason,
                    usage: r.usage,
                    warnings: r.warnings,
                    logprobs: r.logprobs,
                    request: r.request,
                    response: {
                      ...r.response,
                      messages: [...D.messages, ...e]
                    },
                    providerMetadata: r.experimental_providerMetadata,
                    experimental_providerMetadata: r.experimental_providerMetadata,
                    isContinued: r.isContinued
                  };
                  await (null == I ? void 0 : I(n)), $.push(n), F = [], U = [], P = "", O = [], M = [], J = [], C = void 0, "done" !== t && (L = t), "continue" !== t && (D.messages.push(...e), A = "");
                }
                "finish" === r.type && (D.id = r.response.id, D.timestamp = r.response.timestamp, D.modelId = r.response.modelId, D.headers = r.response.headers, N = r.usage, q = r.finishReason);
              },
              async flush(e) {
                var r;
                try {
                  if (0 === $.length) return;
                  const e = $[$.length - 1];
                  X.warningsPromise.resolve(e.warnings), X.requestPromise.resolve(e.request), X.responsePromise.resolve(e.response), X.toolCallsPromise.resolve(e.toolCalls), X.toolResultsPromise.resolve(e.toolResults), X.providerMetadataPromise.resolve(e.experimental_providerMetadata), X.reasoningPromise.resolve(e.reasoning), X.reasoningDetailsPromise.resolve(e.reasoningDetails);
                  const n = null != q ? q : "unknown",
                    s = null != N ? N : {
                      completionTokens: NaN,
                      promptTokens: NaN,
                      totalTokens: NaN
                    };
                  X.finishReasonPromise.resolve(n), X.usagePromise.resolve(s), X.textPromise.resolve(R), X.sourcesPromise.resolve(B), X.filesPromise.resolve(e.files), X.stepsPromise.resolve($), await (null == E ? void 0 : E({
                    finishReason: n,
                    logprobs: void 0,
                    usage: s,
                    text: R,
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
                    steps: $
                  })), j.setAttributes(no({
                    telemetry: t,
                    attributes: {
                      "ai.response.finishReason": n,
                      "ai.response.text": {
                        output: () => R
                      },
                      "ai.response.toolCalls": {
                        output: () => {
                          var t;
                          return (null == (t = e.toolCalls) ? void 0 : t.length) ? JSON.stringify(e.toolCalls) : void 0;
                        }
                      },
                      "ai.usage.promptTokens": s.promptTokens,
                      "ai.usage.completionTokens": s.completionTokens,
                      "ai.response.providerMetadata": JSON.stringify(e.providerMetadata)
                    }
                  }));
                } catch (t) {
                  e.error(t);
                } finally {
                  j.end();
                }
              }
            }),
            z = yi();
          this.addStream = z.addStream, this.closeStream = z.close;
          let W = z.stream;
          for (const e of p) W = W.pipeThrough(e({
            tools: l,
            stopStream() {
              z.terminate();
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
            function s({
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
              transform(o, i) {
                if ("step-finish" === o.type && s({
                  controller: i
                }), "text-delta" !== o.type) return void i.enqueue({
                  part: o,
                  partialOutput: void 0
                });
                t += o.textDelta, r += o.textDelta;
                const a = e.parsePartial({
                  text: t
                });
                if (null != a) {
                  const e = JSON.stringify(a.partial);
                  e !== n && (s({
                    controller: i,
                    partialOutput: a.partial
                  }), n = e);
                }
              },
              flush(e) {
                r.length > 0 && s({
                  controller: e
                });
              }
            });
          }(g)).pipeThrough(G);
          const {
              maxRetries: H,
              retry: K
            } = Vs({
              maxRetries: s
            }),
            V = to(t),
            Y = Qs({
              model: e,
              telemetry: t,
              headers: r,
              settings: {
                ...n,
                maxRetries: H
              }
            }),
            Q = ai({
              prompt: {
                system: null != (T = null == g ? void 0 : g.injectIntoSystemPrompt({
                  system: i,
                  model: e
                })) ? T : i,
                prompt: a,
                messages: c
              },
              tools: l
            }),
            X = this;
          ro({
            name: "ai.streamText",
            attributes: no({
              telemetry: t,
              attributes: {
                ...Ys({
                  operationId: "ai.streamText",
                  telemetry: t
                }),
                ...Y,
                "ai.prompt": {
                  input: () => JSON.stringify({
                    system: i,
                    prompt: a,
                    messages: c
                  })
                },
                "ai.settings.maxSteps": f
              }
            }),
            tracer: V,
            endWhenDone: !1,
            fn: async s => {
              j = s, await async function s({
                currentStep: a,
                responseMessages: c,
                usage: p,
                stepType: k,
                previousStepText: x,
                hasLeadingWhitespace: E,
                messageId: I
              }) {
                var T;
                const C = 0 === c.length ? Q.type : "messages",
                  P = [...Q.messages, ...c],
                  A = await No({
                    prompt: {
                      type: C,
                      system: Q.system,
                      messages: P
                    },
                    modelSupportsImageUrls: e.supportsImageUrls,
                    modelSupportsUrl: null == (T = e.supportsUrl) ? void 0 : T.bind(e)
                  }),
                  R = {
                    type: "regular",
                    ...Pi({
                      tools: l,
                      toolChoice: u,
                      activeTools: m
                    })
                  },
                  {
                    result: {
                      stream: M,
                      warnings: J,
                      rawResponse: O,
                      request: B
                    },
                    doStreamSpan: D,
                    startTimestampMs: q
                  } = await K(() => ro({
                    name: "ai.streamText.doStream",
                    attributes: no({
                      telemetry: t,
                      attributes: {
                        ...Ys({
                          operationId: "ai.streamText.doStream",
                          telemetry: t
                        }),
                        ...Y,
                        "ai.prompt.format": {
                          input: () => C
                        },
                        "ai.prompt.messages": {
                          input: () => mi(A)
                        },
                        "ai.prompt.tools": {
                          input: () => {
                            var e;
                            return null == (e = R.tools) ? void 0 : e.map(e => JSON.stringify(e));
                          }
                        },
                        "ai.prompt.toolChoice": {
                          input: () => null != R.toolChoice ? JSON.stringify(R.toolChoice) : void 0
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
                      startTimestampMs: v(),
                      doStreamSpan: t,
                      result: await e.doStream({
                        mode: R,
                        ...Fo(n),
                        inputFormat: C,
                        responseFormat: null == g ? void 0 : g.responseFormat({
                          model: e
                        }),
                        prompt: A,
                        providerMetadata: w,
                        abortSignal: o,
                        headers: r
                      })
                    })
                  })),
                  N = function ({
                    tools: e,
                    generatorStream: t,
                    toolCallStreaming: r,
                    tracer: n,
                    telemetry: s,
                    system: o,
                    messages: i,
                    abortSignal: a,
                    repairToolCall: c
                  }) {
                    let l = null;
                    const u = new ReadableStream({
                        start(e) {
                          l = e;
                        }
                      }),
                      d = {},
                      p = new Set();
                    let m,
                      h = !1;
                    function f() {
                      h && 0 === p.size && (null != m && l.enqueue(m), l.close());
                    }
                    const g = new TransformStream({
                      async transform(t, u) {
                        const h = t.type;
                        switch (h) {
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
                            u.enqueue(new co({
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
                              const r = await Hi({
                                toolCall: t,
                                tools: e,
                                repairToolCall: c,
                                system: o,
                                messages: i
                              });
                              u.enqueue(r);
                              const d = e[r.toolName];
                              if (null != d.execute) {
                                const e = zn();
                                p.add(e), ro({
                                  name: "ai.toolCall",
                                  attributes: no({
                                    telemetry: s,
                                    attributes: {
                                      ...Ys({
                                        operationId: "ai.toolCall",
                                        telemetry: s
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
                                    l.enqueue({
                                      ...r,
                                      type: "tool-result",
                                      result: n
                                    }), p.delete(e), f();
                                    try {
                                      t.setAttributes(no({
                                        telemetry: s,
                                        attributes: {
                                          "ai.toolCall.result": {
                                            output: () => JSON.stringify(n)
                                          }
                                        }
                                      }));
                                    } catch (e) {}
                                  }, t => {
                                    l.enqueue({
                                      type: "error",
                                      error: new Ci({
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
                              l.enqueue({
                                type: "error",
                                error: e
                              });
                            }
                            break;
                          case "finish":
                            m = {
                              type: "finish",
                              finishReason: t.finishReason,
                              logprobs: t.logprobs,
                              usage: li(t.usage),
                              experimental_providerMetadata: t.providerMetadata
                            };
                            break;
                          default:
                            throw new Error(`Unhandled chunk type: ${h}`);
                        }
                      },
                      flush() {
                        h = !0, f();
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
                    tools: l,
                    generatorStream: M,
                    toolCallStreaming: d,
                    tracer: V,
                    telemetry: t,
                    system: i,
                    messages: P,
                    repairToolCall: h,
                    abortSignal: o
                  }),
                  F = null != B ? B : {},
                  U = [],
                  L = [],
                  $ = [],
                  j = [];
                let G,
                  z,
                  W,
                  H = "unknown",
                  Z = {
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  },
                  ee = !0,
                  te = "",
                  re = "continue" === k ? x : "",
                  ne = {
                    id: b(),
                    timestamp: _(),
                    modelId: e.modelId
                  },
                  se = "",
                  oe = !1,
                  ie = !0,
                  ae = !1;
                async function ce({
                  controller: e,
                  chunk: t
                }) {
                  e.enqueue(t), te += t.textDelta, re += t.textDelta, oe = !0, ae = t.textDelta.trimEnd() !== t.textDelta;
                }
                X.addStream(N.pipeThrough(new TransformStream({
                  async transform(e, t) {
                    var r, n, s;
                    if (ee) {
                      const e = v() - q;
                      ee = !1, D.addEvent("ai.stream.firstChunk", {
                        "ai.response.msToFirstChunk": e
                      }), D.setAttributes({
                        "ai.response.msToFirstChunk": e
                      }), t.enqueue({
                        type: "step-start",
                        messageId: I,
                        request: F,
                        warnings: null != J ? J : []
                      });
                    }
                    if ("text-delta" === e.type && 0 === e.textDelta.length) return;
                    const o = e.type;
                    switch (o) {
                      case "text-delta":
                        if (y) {
                          const r = ie && E ? e.textDelta.trimStart() : e.textDelta;
                          if (0 === r.length) break;
                          ie = !1, se += r;
                          const n = Ri(se);
                          null != n && (se = n.suffix, await ce({
                            controller: t,
                            chunk: {
                              type: "text-delta",
                              textDelta: n.prefix + n.whitespace
                            }
                          }));
                        } else await ce({
                          controller: t,
                          chunk: e
                        });
                        break;
                      case "reasoning":
                        t.enqueue(e), null == G ? (G = {
                          type: "text",
                          text: e.textDelta
                        }, $.push(G)) : G.text += e.textDelta;
                        break;
                      case "reasoning-signature":
                        if (t.enqueue(e), null == G) throw new ta({
                          chunk: e,
                          message: "reasoning-signature without reasoning"
                        });
                        G.signature = e.signature, G = void 0;
                        break;
                      case "redacted-reasoning":
                        t.enqueue(e), $.push({
                          type: "redacted",
                          data: e.data
                        });
                        break;
                      case "tool-call":
                        t.enqueue(e), U.push(e);
                        break;
                      case "tool-result":
                        t.enqueue(e), L.push(e);
                        break;
                      case "response-metadata":
                        ne = {
                          id: null != (r = e.id) ? r : ne.id,
                          timestamp: null != (n = e.timestamp) ? n : ne.timestamp,
                          modelId: null != (s = e.modelId) ? s : ne.modelId
                        };
                        break;
                      case "finish":
                        {
                          Z = e.usage, H = e.finishReason, z = e.experimental_providerMetadata, W = e.logprobs;
                          const t = v() - q;
                          D.addEvent("ai.stream.finish"), D.setAttributes({
                            "ai.response.msToFinish": t,
                            "ai.response.avgCompletionTokensPerSecond": 1e3 * Z.completionTokens / t
                          });
                          break;
                        }
                      case "file":
                        j.push(e), t.enqueue(e);
                        break;
                      case "source":
                      case "tool-call-streaming-start":
                      case "tool-call-delta":
                        t.enqueue(e);
                        break;
                      case "error":
                        t.enqueue(e), H = "error";
                        break;
                      default:
                        throw new Error(`Unknown chunk type: ${o}`);
                    }
                  },
                  async flush(e) {
                    const r = U.length > 0 ? JSON.stringify(U) : void 0;
                    let n = "done";
                    a + 1 < f && (y && "length" === H && 0 === U.length ? n = "continue" : U.length > 0 && L.length === U.length && (n = "tool-result")), y && se.length > 0 && ("continue" !== n || "continue" === k && !oe) && (await ce({
                      controller: e,
                      chunk: {
                        type: "text-delta",
                        textDelta: se
                      }
                    }), se = "");
                    try {
                      D.setAttributes(no({
                        telemetry: t,
                        attributes: {
                          "ai.response.finishReason": H,
                          "ai.response.text": {
                            output: () => te
                          },
                          "ai.response.toolCalls": {
                            output: () => r
                          },
                          "ai.response.id": ne.id,
                          "ai.response.model": ne.modelId,
                          "ai.response.timestamp": ne.timestamp.toISOString(),
                          "ai.response.providerMetadata": JSON.stringify(z),
                          "ai.usage.promptTokens": Z.promptTokens,
                          "ai.usage.completionTokens": Z.completionTokens,
                          "gen_ai.response.finish_reasons": [H],
                          "gen_ai.response.id": ne.id,
                          "gen_ai.response.model": ne.modelId,
                          "gen_ai.usage.input_tokens": Z.promptTokens,
                          "gen_ai.usage.output_tokens": Z.completionTokens
                        }
                      }));
                    } catch (e) {} finally {
                      D.end();
                    }
                    e.enqueue({
                      type: "step-finish",
                      finishReason: H,
                      usage: Z,
                      providerMetadata: z,
                      experimental_providerMetadata: z,
                      logprobs: W,
                      request: F,
                      response: {
                        ...ne,
                        headers: null == O ? void 0 : O.headers
                      },
                      warnings: J,
                      isContinued: "continue" === n,
                      messageId: I
                    });
                    const o = ui(p, Z);
                    if ("done" === n) e.enqueue({
                      type: "finish",
                      finishReason: H,
                      usage: o,
                      providerMetadata: z,
                      experimental_providerMetadata: z,
                      logprobs: W,
                      response: {
                        ...ne,
                        headers: null == O ? void 0 : O.headers
                      }
                    }), X.closeStream();else {
                      if ("continue" === k) {
                        const e = c[c.length - 1];
                        "string" == typeof e.content ? e.content += te : e.content.push({
                          text: te,
                          type: "text"
                        });
                      } else c.push(...Yi({
                        text: te,
                        files: j,
                        reasoning: $,
                        tools: null != l ? l : {},
                        toolCalls: U,
                        toolResults: L,
                        messageId: I,
                        generateMessageId: S
                      }));
                      await s({
                        currentStep: a + 1,
                        responseMessages: c,
                        usage: o,
                        stepType: n,
                        previousStepText: re,
                        hasLeadingWhitespace: ae,
                        messageId: "continue" === n ? I : S()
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
          return pi(this.teeStream().pipeThrough(new TransformStream({
            transform({
              part: e
            }, t) {
              "text-delta" === e.type && t.enqueue(e.textDelta);
            }
          })));
        }
        get fullStream() {
          return pi(this.teeStream().pipeThrough(new TransformStream({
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
          if (null == this.output) throw new ki();
          return pi(this.teeStream().pipeThrough(new TransformStream({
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
          experimental_sendFinish: s = !0
        }) {
          return this.fullStream.pipeThrough(new TransformStream({
            transform: async (o, i) => {
              const a = o.type;
              switch (a) {
                case "text-delta":
                  i.enqueue(Cs("text", o.textDelta));
                  break;
                case "reasoning":
                  r && i.enqueue(Cs("reasoning", o.textDelta));
                  break;
                case "redacted-reasoning":
                  r && i.enqueue(Cs("redacted_reasoning", {
                    data: o.data
                  }));
                  break;
                case "reasoning-signature":
                  r && i.enqueue(Cs("reasoning_signature", {
                    signature: o.signature
                  }));
                  break;
                case "file":
                  i.enqueue(Cs("file", {
                    mimeType: o.mimeType,
                    data: o.base64
                  }));
                  break;
                case "source":
                  n && i.enqueue(Cs("source", o.source));
                  break;
                case "tool-call-streaming-start":
                  i.enqueue(Cs("tool_call_streaming_start", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName
                  }));
                  break;
                case "tool-call-delta":
                  i.enqueue(Cs("tool_call_delta", {
                    toolCallId: o.toolCallId,
                    argsTextDelta: o.argsTextDelta
                  }));
                  break;
                case "tool-call":
                  i.enqueue(Cs("tool_call", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    args: o.args
                  }));
                  break;
                case "tool-result":
                  i.enqueue(Cs("tool_result", {
                    toolCallId: o.toolCallId,
                    result: o.result
                  }));
                  break;
                case "error":
                  i.enqueue(Cs("error", e(o.error)));
                  break;
                case "step-start":
                  i.enqueue(Cs("start_step", {
                    messageId: o.messageId
                  }));
                  break;
                case "step-finish":
                  i.enqueue(Cs("finish_step", {
                    finishReason: o.finishReason,
                    usage: t ? {
                      promptTokens: o.usage.promptTokens,
                      completionTokens: o.usage.completionTokens
                    } : void 0,
                    isContinued: o.isContinued
                  }));
                  break;
                case "finish":
                  s && i.enqueue(Cs("finish_message", {
                    finishReason: o.finishReason,
                    usage: t ? {
                      promptTokens: o.usage.promptTokens,
                      completionTokens: o.usage.completionTokens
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
          data: s,
          getErrorMessage: o,
          sendUsage: i,
          sendReasoning: a,
          sendSources: c,
          experimental_sendFinish: l
        } = {}) {
          Ds({
            response: e,
            status: t,
            statusText: r,
            headers: Bs(n, {
              contentType: "text/plain; charset=utf-8",
              dataStreamVersion: "v1"
            }),
            stream: this.toDataStream({
              data: s,
              getErrorMessage: o,
              sendUsage: i,
              sendReasoning: a,
              sendSources: c,
              experimental_sendFinish: l
            })
          });
        }
        pipeTextStreamToResponse(e, t) {
          Ds({
            response: e,
            status: null == t ? void 0 : t.status,
            statusText: null == t ? void 0 : t.statusText,
            headers: Bs(null == t ? void 0 : t.headers, {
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
          return (null == e ? void 0 : e.data) ? aa(null == e ? void 0 : e.data.stream, t) : t;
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
          getErrorMessage: s,
          sendUsage: o,
          sendReasoning: i,
          sendSources: a,
          experimental_sendFinish: c
        } = {}) {
          return new Response(this.toDataStream({
            data: n,
            getErrorMessage: s,
            sendUsage: o,
            sendReasoning: i,
            sendSources: a,
            experimental_sendFinish: c
          }), {
            status: t,
            statusText: r,
            headers: Os(e, {
              contentType: "text/plain; charset=utf-8",
              dataStreamVersion: "v1"
            })
          });
        }
        toTextStreamResponse(e) {
          var t;
          return new Response(this.textStream.pipeThrough(new TextEncoderStream()), {
            status: null != (t = null == e ? void 0 : e.status) ? t : 200,
            headers: Os(null == e ? void 0 : e.headers, {
              contentType: "text/plain; charset=utf-8"
            })
          });
        }
      };