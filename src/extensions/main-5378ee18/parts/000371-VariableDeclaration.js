var D2e = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1", this.provider = "amazon-bedrock", this.defaultObjectGenerationMode = "tool", this.supportsImageUrls = !1;
          }
          getArgs({
            mode: e,
            prompt: t,
            maxTokens: r,
            temperature: n,
            topP: o,
            topK: s,
            frequencyPenalty: i,
            presencePenalty: a,
            stopSequences: l,
            responseFormat: c,
            seed: u,
            providerMetadata: d
          }) {
            var p, h, m, f, g, y, v;
            const w = e.type,
              b = [];
            null != i && b.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty"
            }), null != a && b.push({
              type: "unsupported-setting",
              setting: "presencePenalty"
            }), null != u && b.push({
              type: "unsupported-setting",
              setting: "seed"
            }), null != s && b.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != c && "text" !== c.type && b.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                system: _,
                messages: S
              } = P2e(t),
              x = N2e.safeParse(null == (p = null == d ? void 0 : d.bedrock) ? void 0 : p.reasoningConfig);
            if (!x.success) throw new Jn({
              argument: "providerOptions.bedrock.reasoningConfig",
              message: "invalid reasoning configuration options",
              cause: x.error
            });
            const k = "enabled" === (null == (h = x.data) ? void 0 : h.type),
              T = null != (g = null == (m = x.data) ? void 0 : m.budgetTokens) ? g : null == (f = x.data) ? void 0 : f.budget_tokens,
              E = {
                ...(null != r && {
                  maxTokens: r
                }),
                ...(null != n && {
                  temperature: n
                }),
                ...(null != o && {
                  topP: o
                }),
                ...(null != l && {
                  stopSequences: l
                })
              };
            k && null != T && (null != E.maxTokens ? E.maxTokens += T : E.maxTokens = T + 4096), k && null != E.temperature && (delete E.temperature, b.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported when thinking is enabled"
            })), k && null != E.topP && (delete E.topP, b.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported when thinking is enabled"
            }));
            const {
                thinking: C,
                reasoningConfig: I,
                ...A
              } = (null == d ? void 0 : d.bedrock) || {},
              P = {
                ...this.settings.additionalModelRequestFields,
                ...(k && null != T && {
                  thinking: {
                    type: null == (y = x.data) ? void 0 : y.type,
                    budget_tokens: T
                  }
                })
              },
              M = {
                system: _,
                ...(Object.keys(P).length > 0 && {
                  additionalModelRequestFields: P
                }),
                ...(Object.keys(E).length > 0 && {
                  inferenceConfig: E
                }),
                messages: S,
                ...A
              };
            switch (w) {
              case "regular":
                {
                  const {
                    toolConfig: t,
                    toolWarnings: r
                  } = function (e) {
                    var t;
                    const r = (null == (t = e.tools) ? void 0 : t.length) ? e.tools : void 0;
                    if (null == r) return {
                      toolConfig: {
                        tools: void 0,
                        toolChoice: void 0
                      },
                      toolWarnings: []
                    };
                    const n = [],
                      o = [];
                    for (const e of r) "provider-defined" === e.type ? n.push({
                      type: "unsupported-tool",
                      tool: e
                    }) : o.push({
                      toolSpec: {
                        name: e.name,
                        description: e.description,
                        inputSchema: {
                          json: e.parameters
                        }
                      }
                    });
                    const s = e.toolChoice;
                    if (null == s) return {
                      toolConfig: {
                        tools: o,
                        toolChoice: void 0
                      },
                      toolWarnings: n
                    };
                    const i = s.type;
                    switch (i) {
                      case "auto":
                        return {
                          toolConfig: {
                            tools: o,
                            toolChoice: {
                              auto: {}
                            }
                          },
                          toolWarnings: n
                        };
                      case "required":
                        return {
                          toolConfig: {
                            tools: o,
                            toolChoice: {
                              any: {}
                            }
                          },
                          toolWarnings: n
                        };
                      case "none":
                        return {
                          toolConfig: {
                            tools: void 0,
                            toolChoice: void 0
                          },
                          toolWarnings: n
                        };
                      case "tool":
                        return {
                          toolConfig: {
                            tools: o,
                            toolChoice: {
                              tool: {
                                name: s.toolName
                              }
                            }
                          },
                          toolWarnings: n
                        };
                      default:
                        throw new Uo({
                          functionality: `Unsupported tool choice type: ${i}`
                        });
                    }
                  }(e);
                  return {
                    command: {
                      ...M,
                      ...((null == (v = t.tools) ? void 0 : v.length) ? {
                        toolConfig: t
                      } : {})
                    },
                    warnings: [...b, ...r]
                  };
                }
              case "object-json":
                throw new Uo({
                  functionality: "json-mode object generation"
                });
              case "object-tool":
                return {
                  command: {
                    ...M,
                    toolConfig: {
                      tools: [{
                        toolSpec: {
                          name: e.tool.name,
                          description: e.tool.description,
                          inputSchema: {
                            json: e.tool.parameters
                          }
                        }
                      }],
                      toolChoice: {
                        tool: {
                          name: e.tool.name
                        }
                      }
                    }
                  },
                  warnings: b
                };
              default:
                throw new Error(`Unsupported type: ${w}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, o, s, i, a, l, c, u, d, p, h, m, f, g;
            const {
                command: y,
                warnings: v
              } = this.getArgs(e),
              w = `${this.getUrl(this.modelId)}/converse`,
              {
                value: b,
                responseHeaders: _
              } = await ss({
                url: w,
                headers: qo(await as(this.config.headers), e.headers),
                body: y,
                failedResponseHandler: ls({
                  errorSchema: C2e,
                  errorToMessage: e => {
                    var t;
                    return `${null != (t = e.message) ? t : "Unknown error"}`;
                  }
                }),
                successfulResponseHandler: us($2e),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: S,
                ...x
              } = y,
              k = b.trace || b.usage ? {
                bedrock: {
                  ...(b.trace && "object" == typeof b.trace ? {
                    trace: b.trace
                  } : {}),
                  ...(b.usage && {
                    usage: {
                      cacheReadInputTokens: null != (r = null == (t = b.usage) ? void 0 : t.cacheReadInputTokens) ? r : Number.NaN,
                      cacheWriteInputTokens: null != (o = null == (n = b.usage) ? void 0 : n.cacheWriteInputTokens) ? o : Number.NaN
                    }
                  })
                }
              } : void 0,
              T = b.output.message.content.filter(e => e.reasoningContent).map(e => {
                var t;
                return e.reasoningContent && "reasoningText" in e.reasoningContent ? {
                  type: "text",
                  text: e.reasoningContent.reasoningText.text,
                  ...(e.reasoningContent.reasoningText.signature && {
                    signature: e.reasoningContent.reasoningText.signature
                  })
                } : e.reasoningContent && "redactedReasoning" in e.reasoningContent ? {
                  type: "redacted",
                  data: null != (t = e.reasoningContent.redactedReasoning.data) ? t : ""
                } : void 0;
              }).filter(e => void 0 !== e);
            return {
              text: null != (l = null == (a = null == (i = null == (s = b.output) ? void 0 : s.message) ? void 0 : i.content) ? void 0 : a.map(e => {
                var t;
                return null != (t = e.text) ? t : "";
              }).join("")) ? l : void 0,
              toolCalls: null == (p = null == (d = null == (u = null == (c = b.output) ? void 0 : c.message) ? void 0 : u.content) ? void 0 : d.filter(e => !!e.toolUse)) ? void 0 : p.map(e => {
                var t, r, n, o, s, i;
                return {
                  toolCallType: "function",
                  toolCallId: null != (r = null == (t = e.toolUse) ? void 0 : t.toolUseId) ? r : this.config.generateId(),
                  toolName: null != (o = null == (n = e.toolUse) ? void 0 : n.name) ? o : `tool-${this.config.generateId()}`,
                  args: JSON.stringify(null != (i = null == (s = e.toolUse) ? void 0 : s.input) ? i : "")
                };
              }),
              finishReason: O2e(b.stopReason),
              usage: {
                promptTokens: null != (m = null == (h = b.usage) ? void 0 : h.inputTokens) ? m : Number.NaN,
                completionTokens: null != (g = null == (f = b.usage) ? void 0 : f.outputTokens) ? g : Number.NaN
              },
              rawCall: {
                rawPrompt: S,
                rawSettings: x
              },
              rawResponse: {
                headers: _
              },
              warnings: v,
              reasoning: T.length > 0 ? T : void 0,
              ...(k && {
                providerMetadata: k
              })
            };
          }
          async doStream(e) {
            const {
                command: t,
                warnings: r
              } = this.getArgs(e),
              n = `${this.getUrl(this.modelId)}/converse-stream`,
              {
                value: o,
                responseHeaders: s
              } = await ss({
                url: n,
                headers: qo(await as(this.config.headers), e.headers),
                body: t,
                failedResponseHandler: ls({
                  errorSchema: C2e,
                  errorToMessage: e => `${e.type}: ${e.message}`
                }),
                successfulResponseHandler: (i = q2e, async ({
                  response: e
                }) => {
                  const t = Jo(e);
                  if (null == e.body) throw new Ln({});
                  const r = new m2e(f2e.P, g2e.a);
                  let n = new Uint8Array(0);
                  const o = new TextDecoder();
                  return {
                    responseHeaders: t,
                    value: e.body.pipeThrough(new TransformStream({
                      transform(e, t) {
                        var s, a;
                        const l = new Uint8Array(n.length + e.length);
                        for (l.set(n), l.set(e, n.length), n = l; n.length >= 4;) {
                          const e = new DataView(n.buffer, n.byteOffset, n.byteLength).getUint32(0, !1);
                          if (n.length < e) break;
                          try {
                            const l = n.subarray(0, e),
                              c = r.decode(l);
                            if (n = n.slice(e), "event" === (null == (s = c.headers[":message-type"]) ? void 0 : s.value)) {
                              const e = ts({
                                text: o.decode(c.body)
                              });
                              if (!e.success) {
                                t.enqueue(e);
                                break;
                              }
                              delete e.value.p;
                              let r = {
                                [null == (a = c.headers[":event-type"]) ? void 0 : a.value]: e.value
                              };
                              const n = Qo({
                                value: r,
                                schema: i
                              });
                              n.success ? t.enqueue({
                                success: !0,
                                value: n.value,
                                rawValue: r
                              }) : t.enqueue(n);
                            }
                          } catch (e) {
                            break;
                          }
                        }
                      }
                    }))
                  };
                }),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              });
            var i;
            const {
              messages: a,
              ...l
            } = t;
            let c,
              u = "unknown",
              d = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              };
            const p = {};
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, o, s, i, a, l, h, m, f, g, y, v, w;
                  function b(e) {
                    u = "error", t.enqueue({
                      type: "error",
                      error: e
                    });
                  }
                  if (!e.success) return void b(e.error);
                  const _ = e.value;
                  if (_.internalServerException) return void b(_.internalServerException);
                  if (_.modelStreamErrorException) return void b(_.modelStreamErrorException);
                  if (_.throttlingException) return void b(_.throttlingException);
                  if (_.validationException) return void b(_.validationException);
                  if (_.messageStop && (u = O2e(_.messageStop.stopReason)), _.metadata) {
                    d = {
                      promptTokens: null != (n = null == (r = _.metadata.usage) ? void 0 : r.inputTokens) ? n : Number.NaN,
                      completionTokens: null != (s = null == (o = _.metadata.usage) ? void 0 : o.outputTokens) ? s : Number.NaN
                    };
                    const e = null != (null == (i = _.metadata.usage) ? void 0 : i.cacheReadInputTokens) || null != (null == (a = _.metadata.usage) ? void 0 : a.cacheWriteInputTokens) ? {
                        usage: {
                          cacheReadInputTokens: null != (h = null == (l = _.metadata.usage) ? void 0 : l.cacheReadInputTokens) ? h : Number.NaN,
                          cacheWriteInputTokens: null != (f = null == (m = _.metadata.usage) ? void 0 : m.cacheWriteInputTokens) ? f : Number.NaN
                        }
                      } : void 0,
                      t = _.metadata.trace ? {
                        trace: _.metadata.trace
                      } : void 0;
                    (e || t) && (c = {
                      bedrock: {
                        ...e,
                        ...t
                      }
                    });
                  }
                  if ((null == (g = _.contentBlockDelta) ? void 0 : g.delta) && "text" in _.contentBlockDelta.delta && _.contentBlockDelta.delta.text && t.enqueue({
                    type: "text-delta",
                    textDelta: _.contentBlockDelta.delta.text
                  }), (null == (y = _.contentBlockDelta) ? void 0 : y.delta) && "reasoningContent" in _.contentBlockDelta.delta && _.contentBlockDelta.delta.reasoningContent) {
                    const e = _.contentBlockDelta.delta.reasoningContent;
                    "text" in e && e.text ? t.enqueue({
                      type: "reasoning",
                      textDelta: e.text
                    }) : "signature" in e && e.signature ? t.enqueue({
                      type: "reasoning-signature",
                      signature: e.signature
                    }) : "data" in e && e.data && t.enqueue({
                      type: "redacted-reasoning",
                      data: e.data
                    });
                  }
                  const S = _.contentBlockStart;
                  if (null != (null == (v = null == S ? void 0 : S.start) ? void 0 : v.toolUse)) {
                    const e = S.start.toolUse;
                    p[S.contentBlockIndex] = {
                      toolCallId: e.toolUseId,
                      toolName: e.name,
                      jsonText: ""
                    };
                  }
                  const x = _.contentBlockDelta;
                  if ((null == x ? void 0 : x.delta) && "toolUse" in x.delta && x.delta.toolUse) {
                    const e = p[x.contentBlockIndex],
                      r = null != (w = x.delta.toolUse.input) ? w : "";
                    t.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: e.toolCallId,
                      toolName: e.toolName,
                      argsTextDelta: r
                    }), e.jsonText += r;
                  }
                  const k = _.contentBlockStop;
                  if (null != k) {
                    const e = k.contentBlockIndex,
                      r = p[e];
                    null != r && (t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: r.toolCallId,
                      toolName: r.toolName,
                      args: r.jsonText
                    }), delete p[e]);
                  }
                },
                flush(e) {
                  e.enqueue({
                    type: "finish",
                    finishReason: u,
                    usage: d,
                    ...(c && {
                      providerMetadata: c
                    })
                  });
                }
              })),
              rawCall: {
                rawPrompt: a,
                rawSettings: l
              },
              rawResponse: {
                headers: s
              },
              warnings: r
            };
          }
          getUrl(e) {
            const t = encodeURIComponent(e);
            return `${this.config.baseUrl()}/model/${t}`;
          }
        },
        N2e = ys.Ik({
          type: ys.KC([ys.eu("enabled"), ys.eu("disabled")]).nullish(),
          budget_tokens: ys.ai().nullish(),
          budgetTokens: ys.ai().nullish()
        }).nullish(),
        F2e = ys.KC([ys.k5(["stop", "stop_sequence", "end_turn", "length", "max_tokens", "content-filter", "content_filtered", "guardrail_intervened", "tool-calls", "tool_use"]), ys.Yj()]),
        L2e = ys.Ik({
          toolUseId: ys.Yj(),
          name: ys.Yj(),
          input: ys.L5()
        }),
        U2e = ys.Ik({
          signature: ys.Yj().nullish(),
          text: ys.Yj()
        }),
        B2e = ys.Ik({
          data: ys.Yj()
        }),
        $2e = ys.Ik({
          metrics: ys.Ik({
            latencyMs: ys.ai()
          }).nullish(),
          output: ys.Ik({
            message: ys.Ik({
              content: ys.YO(ys.Ik({
                text: ys.Yj().nullish(),
                toolUse: L2e.nullish(),
                reasoningContent: ys.KC([ys.Ik({
                  reasoningText: U2e
                }), ys.Ik({
                  redactedReasoning: B2e
                })]).nullish()
              })),
              role: ys.Yj()
            })
          }),
          stopReason: F2e,
          trace: ys.L5().nullish(),
          usage: ys.Ik({
            inputTokens: ys.ai(),
            outputTokens: ys.ai(),
            totalTokens: ys.ai(),
            cacheReadInputTokens: ys.ai().nullish(),
            cacheWriteInputTokens: ys.ai().nullish()
          })
        }),
        q2e = ys.Ik({
          contentBlockDelta: ys.Ik({
            contentBlockIndex: ys.ai(),
            delta: ys.KC([ys.Ik({
              text: ys.Yj()
            }), ys.Ik({
              toolUse: ys.Ik({
                input: ys.Yj()
              })
            }), ys.Ik({
              reasoningContent: ys.Ik({
                text: ys.Yj()
              })
            }), ys.Ik({
              reasoningContent: ys.Ik({
                signature: ys.Yj()
              })
            }), ys.Ik({
              reasoningContent: ys.Ik({
                data: ys.Yj()
              })
            })]).nullish()
          }).nullish(),
          contentBlockStart: ys.Ik({
            contentBlockIndex: ys.ai(),
            start: ys.Ik({
              toolUse: L2e.nullish()
            }).nullish()
          }).nullish(),
          contentBlockStop: ys.Ik({
            contentBlockIndex: ys.ai()
          }).nullish(),
          internalServerException: ys.g1(ys.L5()).nullish(),
          messageStop: ys.Ik({
            additionalModelResponseFields: ys.g1(ys.L5()).nullish(),
            stopReason: F2e
          }).nullish(),
          metadata: ys.Ik({
            trace: ys.L5().nullish(),
            usage: ys.Ik({
              cacheReadInputTokens: ys.ai().nullish(),
              cacheWriteInputTokens: ys.ai().nullish(),
              inputTokens: ys.ai(),
              outputTokens: ys.ai()
            }).nullish()
          }).nullish(),
          modelStreamErrorException: ys.g1(ys.L5()).nullish(),
          throttlingException: ys.g1(ys.L5()).nullish(),
          validationException: ys.g1(ys.L5()).nullish()
        }),
        j2e = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1", this.provider = "amazon-bedrock", this.maxEmbeddingsPerCall = void 0, this.supportsParallelCalls = !0;
          }
          getUrl(e) {
            const t = encodeURIComponent(e);
            return `${this.config.baseUrl()}/model/${t}/invoke`;
          }
          async doEmbed({
            values: e,
            headers: t,
            abortSignal: r
          }) {
            const n = await Promise.all(e.map(async e => {
              const n = {
                  inputText: e,
                  dimensions: this.settings.dimensions,
                  normalize: this.settings.normalize
                },
                o = this.getUrl(this.modelId),
                {
                  value: s
                } = await ss({
                  url: o,
                  headers: await as(qo(await as(this.config.headers), t)),
                  body: n,
                  failedResponseHandler: ls({
                    errorSchema: C2e,
                    errorToMessage: e => `${e.type}: ${e.message}`
                  }),
                  successfulResponseHandler: us(J2e),
                  fetch: this.config.fetch,
                  abortSignal: r
                });
              return {
                embedding: s.embedding,
                inputTextTokenCount: s.inputTextTokenCount
              };
            }));
            return n.reduce((e, t) => (e.embeddings.push(t.embedding), e.usage.tokens += t.inputTextTokenCount, e), {
              embeddings: [],
              usage: {
                tokens: 0
              }
            });
          }
        },
        J2e = ys.Ik({
          embedding: ys.YO(ys.ai()),
          inputTextTokenCount: ys.ai()
        }),
        z2e = {
          "amazon.nova-canvas-v1:0": 5
        },
        H2e = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1", this.provider = "amazon-bedrock";
          }
          get maxImagesPerCall() {
            var e, t;
            return null != (t = null != (e = this.settings.maxImagesPerCall) ? e : z2e[this.modelId]) ? t : 1;
          }
          getUrl(e) {
            const t = encodeURIComponent(e);
            return `${this.config.baseUrl()}/model/${t}/invoke`;
          }
          async doGenerate({
            prompt: e,
            n: t,
            size: r,
            aspectRatio: n,
            seed: o,
            providerOptions: s,
            headers: i,
            abortSignal: a
          }) {
            var l, c, u, d, p, h;
            const m = [],
              [f, g] = r ? r.split("x").map(Number) : [],
              y = {
                taskType: "TEXT_IMAGE",
                textToImageParams: {
                  text: e,
                  ...((null == (l = null == s ? void 0 : s.bedrock) ? void 0 : l.negativeText) ? {
                    negativeText: s.bedrock.negativeText
                  } : {})
                },
                imageGenerationConfig: {
                  ...(f ? {
                    width: f
                  } : {}),
                  ...(g ? {
                    height: g
                  } : {}),
                  ...(o ? {
                    seed: o
                  } : {}),
                  ...(t ? {
                    numberOfImages: t
                  } : {}),
                  ...((null == (c = null == s ? void 0 : s.bedrock) ? void 0 : c.quality) ? {
                    quality: s.bedrock.quality
                  } : {}),
                  ...((null == (u = null == s ? void 0 : s.bedrock) ? void 0 : u.cfgScale) ? {
                    cfgScale: s.bedrock.cfgScale
                  } : {})
                }
              };
            null != n && m.push({
              type: "unsupported-setting",
              setting: "aspectRatio",
              details: "This model does not support aspect ratio. Use `size` instead."
            });
            const v = null != (h = null == (p = null == (d = this.config._internal) ? void 0 : d.currentDate) ? void 0 : p.call(d)) ? h : new Date(),
              {
                value: w,
                responseHeaders: b
              } = await ss({
                url: this.getUrl(this.modelId),
                headers: await as(qo(await as(this.config.headers), i)),
                body: y,
                failedResponseHandler: ls({
                  errorSchema: C2e,
                  errorToMessage: e => `${e.type}: ${e.message}`
                }),
                successfulResponseHandler: us(W2e),
                abortSignal: a,
                fetch: this.config.fetch
              });
            return {
              images: w.images,
              warnings: m,
              response: {
                timestamp: v,
                modelId: this.modelId,
                headers: b
              }
            };
          }
        },
        W2e = ys.Ik({
          images: ys.YO(ys.Yj())
        });
      function G2e(e) {
        const t = {};
        return e.forEach((e, r) => {
          t[r.toLowerCase()] = e;
        }), t;
      }
      function Y2e(e, t = globalThis.fetch) {
        return async (r, n) => {
          var o;
          if ("POST" !== (null == (o = null == n ? void 0 : n.method) ? void 0 : o.toUpperCase()) || !(null == n ? void 0 : n.body)) return t(r, n);
          const s = "string" == typeof r ? r : r instanceof URL ? r.href : r.url,
            i = function (e) {
              let t = {};
              if (e) if (e instanceof Headers) t = G2e(e);else if (Array.isArray(e)) for (const [r, n] of e) t[r.toLowerCase()] = n;else t = Object.fromEntries(Object.entries(e).map(([e, t]) => [e.toLowerCase(), t]));
              return t;
            }(n.headers),
            a = function (e) {
              return "string" == typeof e ? e : e instanceof Uint8Array ? new TextDecoder().decode(e) : e instanceof ArrayBuffer ? new TextDecoder().decode(new Uint8Array(e)) : JSON.stringify(e);
            }(n.body),
            l = await e(),
            c = new b2e({
              url: s,
              method: "POST",
              headers: Object.entries(Wo(i)),
              body: a,
              region: l.region,
              accessKeyId: l.accessKeyId,
              secretAccessKey: l.secretAccessKey,
              sessionToken: l.sessionToken,
              service: "bedrock"
            }),
            u = G2e((await c.sign()).headers);
          return t(r, {
            ...n,
            body: a,
            headers: Wo(qo(i, u))
          });
        };
      }
      function V2e(e = {}) {
        const t = Y2e(async () => {
            const t = Ko({
              settingValue: e.region,
              settingName: "region",
              environmentVariableName: "AWS_REGION",
              description: "AWS region"
            });
            return e.credentialProvider ? {
              ...(await e.credentialProvider()),
              region: t
            } : {
              region: t,
              accessKeyId: Ko({
                settingValue: e.accessKeyId,
                settingName: "accessKeyId",
                environmentVariableName: "AWS_ACCESS_KEY_ID",
                description: "AWS access key ID"
              }),
              secretAccessKey: Ko({
                settingValue: e.secretAccessKey,
                settingName: "secretAccessKey",
                environmentVariableName: "AWS_SECRET_ACCESS_KEY",
                description: "AWS secret access key"
              }),
              sessionToken: Vo({
                settingValue: e.sessionToken,
                environmentVariableName: "AWS_SESSION_TOKEN"
              })
            };
          }, e.fetch),
          r = () => {
            var t, r;
            return null != (r = fs(null != (t = e.baseURL) ? t : `https://bedrock-runtime.${Ko({
              settingValue: e.region,
              settingName: "region",
              environmentVariableName: "AWS_REGION",
              description: "AWS region"
            })}.amazonaws.com`)) ? r : "https://bedrock-runtime.us-east-1.amazonaws.com";
          },
          n = (n, o = {}) => {
            var s;
            return new D2e(n, o, {
              baseUrl: r,
              headers: null != (s = e.headers) ? s : {},
              fetch: t,
              generateId: Ho
            });
          },
          o = function (e, t) {
            if (new.target) throw new Error("The Amazon Bedrock model function cannot be called with the new keyword.");
            return n(e, t);
          },
          s = (n, o = {}) => {
            var s;
            return new j2e(n, o, {
              baseUrl: r,
              headers: null != (s = e.headers) ? s : {},
              fetch: t
            });
          },
          i = (n, o = {}) => {
            var s;
            return new H2e(n, o, {
              baseUrl: r,
              headers: null != (s = e.headers) ? s : {},
              fetch: t
            });
          };
        return o.languageModel = n, o.embedding = s, o.textEmbedding = s, o.textEmbeddingModel = s, o.image = i, o.imageModel = i, o;
      }
      V2e();
      var K2e = ys.Ik({
          type: ys.eu("error"),
          error: ys.Ik({
            type: ys.Yj(),
            message: ys.Yj()
          })
        }),
        Z2e = ls({
          errorSchema: K2e,
          errorToMessage: e => e.error.message
        });