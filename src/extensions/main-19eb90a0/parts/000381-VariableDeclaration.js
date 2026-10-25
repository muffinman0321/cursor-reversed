var Lt = class {
        constructor({
          model: e,
          telemetry: t,
          headers: r,
          settings: o,
          maxRetries: i,
          abortSignal: a,
          system: c,
          prompt: l,
          messages: u,
          tools: d,
          toolChoice: p,
          toolCallStreaming: m,
          transforms: h,
          activeTools: f,
          repairToolCall: g,
          maxSteps: w,
          output: v,
          continueSteps: _,
          providerOptions: b,
          now: S,
          currentDate: k,
          generateId: I,
          generateMessageId: T,
          onChunk: P,
          onError: A,
          onFinish: M,
          onStepFinish: q
        }) {
          var O;
          if (this.warningsPromise = new ze(), this.usagePromise = new ze(), this.finishReasonPromise = new ze(), this.providerMetadataPromise = new ze(), this.textPromise = new ze(), this.reasoningPromise = new ze(), this.reasoningDetailsPromise = new ze(), this.sourcesPromise = new ze(), this.filesPromise = new ze(), this.toolCallsPromise = new ze(), this.toolResultsPromise = new ze(), this.requestPromise = new ze(), this.responsePromise = new ze(), this.stepsPromise = new ze(), w < 1) throw new y({
            parameter: "maxSteps",
            value: w,
            message: "maxSteps must be at least 1"
          });
          this.output = v;
          let D,
            N = "",
            F = "",
            $ = "",
            L = [],
            j = [],
            G = [];
          const z = [],
            H = {
              id: I(),
              timestamp: k(),
              modelId: e.modelId,
              messages: []
            };
          let W,
            K,
            V = [],
            Y = [],
            Z = "initial";
          const Q = [];
          let X;
          const ee = new TransformStream({
              async transform(e, t) {
                t.enqueue(e);
                const {
                  part: r
                } = e;
                if ("text-delta" !== r.type && "reasoning" !== r.type && "source" !== r.type && "tool-call" !== r.type && "tool-result" !== r.type && "tool-call-streaming-start" !== r.type && "tool-call-delta" !== r.type || (await (null == P ? void 0 : P({
                  chunk: r
                }))), "error" === r.type && (await (null == A ? void 0 : A({
                  error: r.error
                }))), "text-delta" === r.type && (N += r.textDelta, F += r.textDelta, $ += r.textDelta), "reasoning" === r.type && (null == D ? (D = {
                  type: "text",
                  text: r.textDelta
                }, L.push(D)) : D.text += r.textDelta), "reasoning-signature" === r.type) {
                  if (null == D) throw new n.bD({
                    name: "InvalidStreamPart",
                    message: "reasoning-signature without reasoning"
                  });
                  D.signature = r.signature, D = void 0;
                }
                if ("redacted-reasoning" === r.type && L.push({
                  type: "redacted",
                  data: r.data
                }), "file" === r.type && j.push(r), "source" === r.type && (z.push(r.source), G.push(r.source)), "tool-call" === r.type && V.push(r), "tool-result" === r.type && Y.push(r), "step-finish" === r.type) {
                  const e = Et({
                    text: F,
                    files: j,
                    reasoning: L,
                    tools: null != d ? d : {},
                    toolCalls: V,
                    toolResults: Y,
                    messageId: r.messageId,
                    generateMessageId: T
                  });
                  let t = "done";
                  Q.length + 1 < w && (_ && "length" === r.finishReason && 0 === V.length ? t = "continue" : V.length > 0 && Y.length === V.length && (t = "tool-result"));
                  const n = {
                    stepType: Z,
                    text: N,
                    reasoning: xt(L),
                    reasoningDetails: L,
                    files: j,
                    sources: G,
                    toolCalls: V,
                    toolResults: Y,
                    finishReason: r.finishReason,
                    usage: r.usage,
                    warnings: r.warnings,
                    logprobs: r.logprobs,
                    request: r.request,
                    response: {
                      ...r.response,
                      messages: [...H.messages, ...e]
                    },
                    providerMetadata: r.experimental_providerMetadata,
                    experimental_providerMetadata: r.experimental_providerMetadata,
                    isContinued: r.isContinued
                  };
                  await (null == q ? void 0 : q(n)), Q.push(n), V = [], Y = [], N = "", G = [], L = [], j = [], D = void 0, "done" !== t && (Z = t), "continue" !== t && (H.messages.push(...e), F = "");
                }
                "finish" === r.type && (H.id = r.response.id, H.timestamp = r.response.timestamp, H.modelId = r.response.modelId, H.headers = r.response.headers, K = r.usage, W = r.finishReason);
              },
              async flush(e) {
                var r;
                try {
                  if (0 === Q.length) return;
                  const e = Q[Q.length - 1];
                  ce.warningsPromise.resolve(e.warnings), ce.requestPromise.resolve(e.request), ce.responsePromise.resolve(e.response), ce.toolCallsPromise.resolve(e.toolCalls), ce.toolResultsPromise.resolve(e.toolResults), ce.providerMetadataPromise.resolve(e.experimental_providerMetadata), ce.reasoningPromise.resolve(e.reasoning), ce.reasoningDetailsPromise.resolve(e.reasoningDetails);
                  const n = null != W ? W : "unknown",
                    s = null != K ? K : {
                      completionTokens: NaN,
                      promptTokens: NaN,
                      totalTokens: NaN
                    };
                  ce.finishReasonPromise.resolve(n), ce.usagePromise.resolve(s), ce.textPromise.resolve($), ce.sourcesPromise.resolve(z), ce.filesPromise.resolve(e.files), ce.stepsPromise.resolve(Q), await (null == M ? void 0 : M({
                    finishReason: n,
                    logprobs: void 0,
                    usage: s,
                    text: $,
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
                    steps: Q
                  })), X.setAttributes(B({
                    telemetry: t,
                    attributes: {
                      "ai.response.finishReason": n,
                      "ai.response.text": {
                        output: () => $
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
                  X.end();
                }
              }
            }),
            te = We();
          this.addStream = te.addStream, this.closeStream = te.close;
          let re = te.stream;
          for (const e of h) re = re.pipeThrough(e({
            tools: d,
            stopStream() {
              te.terminate();
            }
          }));
          this.baseStream = re.pipeThrough(function (e) {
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
          }(v)).pipeThrough(ee);
          const {
              maxRetries: ne,
              retry: se
            } = x({
              maxRetries: i
            }),
            oe = J(t),
            ie = C({
              model: e,
              telemetry: t,
              headers: r,
              settings: {
                ...o,
                maxRetries: ne
              }
            }),
            ae = De({
              prompt: {
                system: null != (O = null == v ? void 0 : v.injectIntoSystemPrompt({
                  system: c,
                  model: e
                })) ? O : c,
                prompt: l,
                messages: u
              },
              tools: d
            }),
            ce = this;
          R({
            name: "ai.streamText",
            attributes: B({
              telemetry: t,
              attributes: {
                ...E({
                  operationId: "ai.streamText",
                  telemetry: t
                }),
                ...ie,
                "ai.prompt": {
                  input: () => JSON.stringify({
                    system: c,
                    prompt: l,
                    messages: u
                  })
                },
                "ai.settings.maxSteps": w
              }
            }),
            tracer: oe,
            endWhenDone: !1,
            fn: async n => {
              X = n, await async function n({
                currentStep: i,
                responseMessages: l,
                usage: u,
                stepType: h,
                previousStepText: y,
                hasLeadingWhitespace: x,
                messageId: C
              }) {
                var P;
                const A = 0 === l.length ? ae.type : "messages",
                  J = [...ae.messages, ...l],
                  M = await he({
                    prompt: {
                      type: A,
                      system: ae.system,
                      messages: J
                    },
                    modelSupportsImageUrls: e.supportsImageUrls,
                    modelSupportsUrl: null == (P = e.supportsUrl) ? void 0 : P.bind(e)
                  }),
                  q = {
                    type: "regular",
                    ...ot({
                      tools: d,
                      toolChoice: p,
                      activeTools: f
                    })
                  },
                  {
                    result: {
                      stream: O,
                      warnings: D,
                      rawResponse: N,
                      request: F
                    },
                    doStreamSpan: $,
                    startTimestampMs: L
                  } = await se(() => R({
                    name: "ai.streamText.doStream",
                    attributes: B({
                      telemetry: t,
                      attributes: {
                        ...E({
                          operationId: "ai.streamText.doStream",
                          telemetry: t
                        }),
                        ...ie,
                        "ai.prompt.format": {
                          input: () => A
                        },
                        "ai.prompt.messages": {
                          input: () => je(M)
                        },
                        "ai.prompt.tools": {
                          input: () => {
                            var e;
                            return null == (e = q.tools) ? void 0 : e.map(e => JSON.stringify(e));
                          }
                        },
                        "ai.prompt.toolChoice": {
                          input: () => null != q.toolChoice ? JSON.stringify(q.toolChoice) : void 0
                        },
                        "gen_ai.system": e.provider,
                        "gen_ai.request.model": e.modelId,
                        "gen_ai.request.frequency_penalty": o.frequencyPenalty,
                        "gen_ai.request.max_tokens": o.maxTokens,
                        "gen_ai.request.presence_penalty": o.presencePenalty,
                        "gen_ai.request.stop_sequences": o.stopSequences,
                        "gen_ai.request.temperature": o.temperature,
                        "gen_ai.request.top_k": o.topK,
                        "gen_ai.request.top_p": o.topP
                      }
                    }),
                    tracer: oe,
                    endWhenDone: !1,
                    fn: async t => ({
                      startTimestampMs: S(),
                      doStreamSpan: t,
                      result: await e.doStream({
                        mode: q,
                        ...fe(o),
                        inputFormat: A,
                        responseFormat: null == v ? void 0 : v.responseFormat({
                          model: e
                        }),
                        prompt: M,
                        providerMetadata: b,
                        abortSignal: a,
                        headers: r
                      })
                    })
                  })),
                  j = function ({
                    tools: e,
                    generatorStream: t,
                    toolCallStreaming: r,
                    tracer: n,
                    telemetry: o,
                    system: i,
                    messages: a,
                    abortSignal: c,
                    repairToolCall: l
                  }) {
                    let u = null;
                    const d = new ReadableStream({
                        start(e) {
                          u = e;
                        }
                      }),
                      p = {},
                      m = new Set();
                    let h,
                      f = !1;
                    function g() {
                      f && 0 === m.size && (null != h && u.enqueue(h), u.close());
                    }
                    const y = new TransformStream({
                      async transform(t, d) {
                        const f = t.type;
                        switch (f) {
                          case "text-delta":
                          case "reasoning":
                          case "reasoning-signature":
                          case "redacted-reasoning":
                          case "source":
                          case "response-metadata":
                          case "error":
                            d.enqueue(t);
                            break;
                          case "file":
                            d.enqueue(new U({
                              data: t.data,
                              mimeType: t.mimeType
                            }));
                            break;
                          case "tool-call-delta":
                            r && (p[t.toolCallId] || (d.enqueue({
                              type: "tool-call-streaming-start",
                              toolCallId: t.toolCallId,
                              toolName: t.toolName
                            }), p[t.toolCallId] = !0), d.enqueue({
                              type: "tool-call-delta",
                              toolCallId: t.toolCallId,
                              toolName: t.toolName,
                              argsTextDelta: t.argsTextDelta
                            }));
                            break;
                          case "tool-call":
                            try {
                              const r = await kt({
                                toolCall: t,
                                tools: e,
                                repairToolCall: l,
                                system: i,
                                messages: a
                              });
                              d.enqueue(r);
                              const p = e[r.toolName];
                              if (null != p.execute) {
                                const e = (0, s.$C)();
                                m.add(e), R({
                                  name: "ai.toolCall",
                                  attributes: B({
                                    telemetry: o,
                                    attributes: {
                                      ...E({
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
                                  fn: async t => p.execute(r.args, {
                                    toolCallId: r.toolCallId,
                                    messages: a,
                                    abortSignal: c
                                  }).then(n => {
                                    u.enqueue({
                                      ...r,
                                      type: "tool-result",
                                      result: n
                                    }), m.delete(e), g();
                                    try {
                                      t.setAttributes(B({
                                        telemetry: o,
                                        attributes: {
                                          "ai.toolCall.result": {
                                            output: () => JSON.stringify(n)
                                          }
                                        }
                                      }));
                                    } catch (e) {}
                                  }, t => {
                                    u.enqueue({
                                      type: "error",
                                      error: new st({
                                        toolCallId: r.toolCallId,
                                        toolName: r.toolName,
                                        toolArgs: r.args,
                                        cause: t
                                      })
                                    }), m.delete(e), g();
                                  })
                                });
                              }
                            } catch (e) {
                              u.enqueue({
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
                              usage: Ue(t.usage),
                              experimental_providerMetadata: t.providerMetadata
                            };
                            break;
                          default:
                            throw new Error(`Unhandled chunk type: ${f}`);
                        }
                      },
                      flush() {
                        f = !0, g();
                      }
                    });
                    return new ReadableStream({
                      start: async e => Promise.all([t.pipeThrough(y).pipeTo(new WritableStream({
                        write(t) {
                          e.enqueue(t);
                        },
                        close() {}
                      })), d.pipeTo(new WritableStream({
                        write(t) {
                          e.enqueue(t);
                        },
                        close() {
                          e.close();
                        }
                      }))])
                    });
                  }({
                    tools: d,
                    generatorStream: O,
                    toolCallStreaming: m,
                    tracer: oe,
                    telemetry: t,
                    system: c,
                    messages: J,
                    repairToolCall: g,
                    abortSignal: a
                  }),
                  G = null != F ? F : {},
                  z = [],
                  H = [],
                  W = [],
                  K = [];
                let V,
                  Y,
                  Z,
                  Q = "unknown",
                  X = {
                    promptTokens: 0,
                    completionTokens: 0,
                    totalTokens: 0
                  },
                  ee = !0,
                  te = "",
                  re = "continue" === h ? y : "",
                  ne = {
                    id: I(),
                    timestamp: k(),
                    modelId: e.modelId
                  },
                  le = "",
                  ue = !1,
                  de = !0,
                  pe = !1;
                async function me({
                  controller: e,
                  chunk: t
                }) {
                  e.enqueue(t), te += t.textDelta, re += t.textDelta, ue = !0, pe = t.textDelta.trimEnd() !== t.textDelta;
                }
                ce.addStream(j.pipeThrough(new TransformStream({
                  async transform(e, t) {
                    var r, n, s;
                    if (ee) {
                      const e = S() - L;
                      ee = !1, $.addEvent("ai.stream.firstChunk", {
                        "ai.response.msToFirstChunk": e
                      }), $.setAttributes({
                        "ai.response.msToFirstChunk": e
                      }), t.enqueue({
                        type: "step-start",
                        messageId: C,
                        request: G,
                        warnings: null != D ? D : []
                      });
                    }
                    if ("text-delta" === e.type && 0 === e.textDelta.length) return;
                    const o = e.type;
                    switch (o) {
                      case "text-delta":
                        if (_) {
                          const r = de && x ? e.textDelta.trimStart() : e.textDelta;
                          if (0 === r.length) break;
                          de = !1, le += r;
                          const n = at(le);
                          null != n && (le = n.suffix, await me({
                            controller: t,
                            chunk: {
                              type: "text-delta",
                              textDelta: n.prefix + n.whitespace
                            }
                          }));
                        } else await me({
                          controller: t,
                          chunk: e
                        });
                        break;
                      case "reasoning":
                        t.enqueue(e), null == V ? (V = {
                          type: "text",
                          text: e.textDelta
                        }, W.push(V)) : V.text += e.textDelta;
                        break;
                      case "reasoning-signature":
                        if (t.enqueue(e), null == V) throw new Jt({
                          chunk: e,
                          message: "reasoning-signature without reasoning"
                        });
                        V.signature = e.signature, V = void 0;
                        break;
                      case "redacted-reasoning":
                        t.enqueue(e), W.push({
                          type: "redacted",
                          data: e.data
                        });
                        break;
                      case "tool-call":
                        t.enqueue(e), z.push(e);
                        break;
                      case "tool-result":
                        t.enqueue(e), H.push(e);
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
                          X = e.usage, Q = e.finishReason, Y = e.experimental_providerMetadata, Z = e.logprobs;
                          const t = S() - L;
                          $.addEvent("ai.stream.finish"), $.setAttributes({
                            "ai.response.msToFinish": t,
                            "ai.response.avgCompletionTokensPerSecond": 1e3 * X.completionTokens / t
                          });
                          break;
                        }
                      case "file":
                        K.push(e), t.enqueue(e);
                        break;
                      case "source":
                      case "tool-call-streaming-start":
                      case "tool-call-delta":
                        t.enqueue(e);
                        break;
                      case "error":
                        t.enqueue(e), Q = "error";
                        break;
                      default:
                        throw new Error(`Unknown chunk type: ${o}`);
                    }
                  },
                  async flush(e) {
                    const r = z.length > 0 ? JSON.stringify(z) : void 0;
                    let s = "done";
                    i + 1 < w && (_ && "length" === Q && 0 === z.length ? s = "continue" : z.length > 0 && H.length === z.length && (s = "tool-result")), _ && le.length > 0 && ("continue" !== s || "continue" === h && !ue) && (await me({
                      controller: e,
                      chunk: {
                        type: "text-delta",
                        textDelta: le
                      }
                    }), le = "");
                    try {
                      $.setAttributes(B({
                        telemetry: t,
                        attributes: {
                          "ai.response.finishReason": Q,
                          "ai.response.text": {
                            output: () => te
                          },
                          "ai.response.toolCalls": {
                            output: () => r
                          },
                          "ai.response.id": ne.id,
                          "ai.response.model": ne.modelId,
                          "ai.response.timestamp": ne.timestamp.toISOString(),
                          "ai.response.providerMetadata": JSON.stringify(Y),
                          "ai.usage.promptTokens": X.promptTokens,
                          "ai.usage.completionTokens": X.completionTokens,
                          "gen_ai.response.finish_reasons": [Q],
                          "gen_ai.response.id": ne.id,
                          "gen_ai.response.model": ne.modelId,
                          "gen_ai.usage.input_tokens": X.promptTokens,
                          "gen_ai.usage.output_tokens": X.completionTokens
                        }
                      }));
                    } catch (e) {} finally {
                      $.end();
                    }
                    e.enqueue({
                      type: "step-finish",
                      finishReason: Q,
                      usage: X,
                      providerMetadata: Y,
                      experimental_providerMetadata: Y,
                      logprobs: Z,
                      request: G,
                      response: {
                        ...ne,
                        headers: null == N ? void 0 : N.headers
                      },
                      warnings: D,
                      isContinued: "continue" === s,
                      messageId: C
                    });
                    const o = Fe(u, X);
                    if ("done" === s) e.enqueue({
                      type: "finish",
                      finishReason: Q,
                      usage: o,
                      providerMetadata: Y,
                      experimental_providerMetadata: Y,
                      logprobs: Z,
                      response: {
                        ...ne,
                        headers: null == N ? void 0 : N.headers
                      }
                    }), ce.closeStream();else {
                      if ("continue" === h) {
                        const e = l[l.length - 1];
                        "string" == typeof e.content ? e.content += te : e.content.push({
                          text: te,
                          type: "text"
                        });
                      } else l.push(...Et({
                        text: te,
                        files: K,
                        reasoning: W,
                        tools: null != d ? d : {},
                        toolCalls: z,
                        toolResults: H,
                        messageId: C,
                        generateMessageId: T
                      }));
                      await n({
                        currentStep: i + 1,
                        responseMessages: l,
                        usage: o,
                        stepType: s,
                        previousStepText: re,
                        hasLeadingWhitespace: pe,
                        messageId: "continue" === s ? C : T()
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
                messageId: T()
              });
            }
          }).catch(e => {
            ce.addStream(new ReadableStream({
              start(t) {
                t.enqueue({
                  type: "error",
                  error: e
                }), t.close();
              }
            })), ce.closeStream();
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
          return Le(this.teeStream().pipeThrough(new TransformStream({
            transform({
              part: e
            }, t) {
              "text-delta" === e.type && t.enqueue(e.textDelta);
            }
          })));
        }
        get fullStream() {
          return Le(this.teeStream().pipeThrough(new TransformStream({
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
          if (null == this.output) throw new Xe();
          return Le(this.teeStream().pipeThrough(new TransformStream({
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
              const c = o.type;
              switch (c) {
                case "text-delta":
                  i.enqueue((0, a.H4)("text", o.textDelta));
                  break;
                case "reasoning":
                  r && i.enqueue((0, a.H4)("reasoning", o.textDelta));
                  break;
                case "redacted-reasoning":
                  r && i.enqueue((0, a.H4)("redacted_reasoning", {
                    data: o.data
                  }));
                  break;
                case "reasoning-signature":
                  r && i.enqueue((0, a.H4)("reasoning_signature", {
                    signature: o.signature
                  }));
                  break;
                case "file":
                  i.enqueue((0, a.H4)("file", {
                    mimeType: o.mimeType,
                    data: o.base64
                  }));
                  break;
                case "source":
                  n && i.enqueue((0, a.H4)("source", o.source));
                  break;
                case "tool-call-streaming-start":
                  i.enqueue((0, a.H4)("tool_call_streaming_start", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName
                  }));
                  break;
                case "tool-call-delta":
                  i.enqueue((0, a.H4)("tool_call_delta", {
                    toolCallId: o.toolCallId,
                    argsTextDelta: o.argsTextDelta
                  }));
                  break;
                case "tool-call":
                  i.enqueue((0, a.H4)("tool_call", {
                    toolCallId: o.toolCallId,
                    toolName: o.toolName,
                    args: o.args
                  }));
                  break;
                case "tool-result":
                  i.enqueue((0, a.H4)("tool_result", {
                    toolCallId: o.toolCallId,
                    result: o.result
                  }));
                  break;
                case "error":
                  i.enqueue((0, a.H4)("error", e(o.error)));
                  break;
                case "step-start":
                  i.enqueue((0, a.H4)("start_step", {
                    messageId: o.messageId
                  }));
                  break;
                case "step-finish":
                  i.enqueue((0, a.H4)("finish_step", {
                    finishReason: o.finishReason,
                    usage: t ? {
                      promptTokens: o.usage.promptTokens,
                      completionTokens: o.usage.completionTokens
                    } : void 0,
                    isContinued: o.isContinued
                  }));
                  break;
                case "finish":
                  s && i.enqueue((0, a.H4)("finish_message", {
                    finishReason: o.finishReason,
                    usage: t ? {
                      promptTokens: o.usage.promptTokens,
                      completionTokens: o.usage.completionTokens
                    } : void 0
                  }));
                  break;
                default:
                  throw new Error(`Unknown chunk type: ${c}`);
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
          p({
            response: e,
            status: t,
            statusText: r,
            headers: d(n, {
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
          p({
            response: e,
            status: null == t ? void 0 : t.status,
            statusText: null == t ? void 0 : t.statusText,
            headers: d(null == t ? void 0 : t.headers, {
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
          return (null == e ? void 0 : e.data) ? Nt(null == e ? void 0 : e.data.stream, t) : t;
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
            headers: u(e, {
              contentType: "text/plain; charset=utf-8",
              dataStreamVersion: "v1"
            })
          });
        }
        toTextStreamResponse(e) {
          var t;
          return new Response(this.textStream.pipeThrough(new TextEncoderStream()), {
            status: null != (t = null == e ? void 0 : e.status) ? t : 200,
            headers: u(null == e ? void 0 : e.headers, {
              contentType: "text/plain; charset=utf-8"
            })
          });
        }
      };