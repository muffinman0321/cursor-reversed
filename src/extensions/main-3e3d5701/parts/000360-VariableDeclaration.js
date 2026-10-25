var zBe = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1", this.provider = "amazon-bedrock", this.defaultObjectGenerationMode = "tool", this.supportsImageUrls = !1;
          }
          getArgs({
            mode: e,
            prompt: t,
            maxTokens: r,
            temperature: n,
            topP: s,
            topK: o,
            frequencyPenalty: i,
            presencePenalty: a,
            stopSequences: c,
            responseFormat: l,
            seed: u,
            providerMetadata: d
          }) {
            var p, m, h, f, g, y, w;
            const v = e.type,
              _ = [];
            null != i && _.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty"
            }), null != a && _.push({
              type: "unsupported-setting",
              setting: "presencePenalty"
            }), null != u && _.push({
              type: "unsupported-setting",
              setting: "seed"
            }), null != o && _.push({
              type: "unsupported-setting",
              setting: "topK"
            }), null != l && "text" !== l.type && _.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format is not supported."
            });
            const {
                system: b,
                messages: S
              } = LBe(t),
              k = WBe.safeParse(null == (p = null == d ? void 0 : d.bedrock) ? void 0 : p.reasoningConfig);
            if (!k.success) throw new jr({
              argument: "providerOptions.bedrock.reasoningConfig",
              message: "invalid reasoning configuration options",
              cause: k.error
            });
            const x = "enabled" === (null == (m = k.data) ? void 0 : m.type),
              E = null != (g = null == (h = k.data) ? void 0 : h.budgetTokens) ? g : null == (f = k.data) ? void 0 : f.budget_tokens,
              I = {
                ...(null != r && {
                  maxTokens: r
                }),
                ...(null != n && {
                  temperature: n
                }),
                ...(null != s && {
                  topP: s
                }),
                ...(null != c && {
                  stopSequences: c
                })
              };
            x && null != E && (null != I.maxTokens ? I.maxTokens += E : I.maxTokens = E + 4096), x && null != I.temperature && (delete I.temperature, _.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported when thinking is enabled"
            })), x && null != I.topP && (delete I.topP, _.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported when thinking is enabled"
            }));
            const {
                thinking: T,
                reasoningConfig: C,
                ...P
              } = (null == d ? void 0 : d.bedrock) || {},
              A = {
                ...this.settings.additionalModelRequestFields,
                ...(x && null != E && {
                  thinking: {
                    type: null == (y = k.data) ? void 0 : y.type,
                    budget_tokens: E
                  }
                })
              },
              R = {
                system: b,
                ...(Object.keys(A).length > 0 && {
                  additionalModelRequestFields: A
                }),
                ...(Object.keys(I).length > 0 && {
                  inferenceConfig: I
                }),
                messages: S,
                ...P
              };
            switch (v) {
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
                      s = [];
                    for (const e of r) "provider-defined" === e.type ? n.push({
                      type: "unsupported-tool",
                      tool: e
                    }) : s.push({
                      toolSpec: {
                        name: e.name,
                        description: e.description,
                        inputSchema: {
                          json: e.parameters
                        }
                      }
                    });
                    const o = e.toolChoice;
                    if (null == o) return {
                      toolConfig: {
                        tools: s,
                        toolChoice: void 0
                      },
                      toolWarnings: n
                    };
                    const i = o.type;
                    switch (i) {
                      case "auto":
                        return {
                          toolConfig: {
                            tools: s,
                            toolChoice: {
                              auto: {}
                            }
                          },
                          toolWarnings: n
                        };
                      case "required":
                        return {
                          toolConfig: {
                            tools: s,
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
                            tools: s,
                            toolChoice: {
                              tool: {
                                name: o.toolName
                              }
                            }
                          },
                          toolWarnings: n
                        };
                      default:
                        throw new Nn({
                          functionality: `Unsupported tool choice type: ${i}`
                        });
                    }
                  }(e);
                  return {
                    command: {
                      ...R,
                      ...((null == (w = t.tools) ? void 0 : w.length) ? {
                        toolConfig: t
                      } : {})
                    },
                    warnings: [..._, ...r]
                  };
                }
              case "object-json":
                throw new Nn({
                  functionality: "json-mode object generation"
                });
              case "object-tool":
                return {
                  command: {
                    ...R,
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
                  warnings: _
                };
              default:
                throw new Error(`Unsupported type: ${v}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, s, o, i, a, c, l, u, d, p, m, h, f, g;
            const {
                command: y,
                warnings: w
              } = this.getArgs(e),
              v = `${this.getUrl(this.modelId)}/converse`,
              {
                value: _,
                responseHeaders: b
              } = await os({
                url: v,
                headers: Ln(await as(this.config.headers), e.headers),
                body: y,
                failedResponseHandler: cs({
                  errorSchema: NBe,
                  errorToMessage: e => {
                    var t;
                    return `${null != (t = e.message) ? t : "Unknown error"}`;
                  }
                }),
                successfulResponseHandler: us(QBe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: S,
                ...k
              } = y,
              x = _.trace || _.usage ? {
                bedrock: {
                  ...(_.trace && "object" == typeof _.trace ? {
                    trace: _.trace
                  } : {}),
                  ...(_.usage && {
                    usage: {
                      cacheReadInputTokens: null != (r = null == (t = _.usage) ? void 0 : t.cacheReadInputTokens) ? r : Number.NaN,
                      cacheWriteInputTokens: null != (s = null == (n = _.usage) ? void 0 : n.cacheWriteInputTokens) ? s : Number.NaN
                    }
                  })
                }
              } : void 0,
              E = _.output.message.content.filter(e => e.reasoningContent).map(e => {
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
              text: null != (c = null == (a = null == (i = null == (o = _.output) ? void 0 : o.message) ? void 0 : i.content) ? void 0 : a.map(e => {
                var t;
                return null != (t = e.text) ? t : "";
              }).join("")) ? c : void 0,
              toolCalls: null == (p = null == (d = null == (u = null == (l = _.output) ? void 0 : l.message) ? void 0 : u.content) ? void 0 : d.filter(e => !!e.toolUse)) ? void 0 : p.map(e => {
                var t, r, n, s, o, i;
                return {
                  toolCallType: "function",
                  toolCallId: null != (r = null == (t = e.toolUse) ? void 0 : t.toolUseId) ? r : this.config.generateId(),
                  toolName: null != (s = null == (n = e.toolUse) ? void 0 : n.name) ? s : `tool-${this.config.generateId()}`,
                  args: JSON.stringify(null != (i = null == (o = e.toolUse) ? void 0 : o.input) ? i : "")
                };
              }),
              finishReason: GBe(_.stopReason),
              usage: {
                promptTokens: null != (h = null == (m = _.usage) ? void 0 : m.inputTokens) ? h : Number.NaN,
                completionTokens: null != (g = null == (f = _.usage) ? void 0 : f.outputTokens) ? g : Number.NaN
              },
              rawCall: {
                rawPrompt: S,
                rawSettings: k
              },
              rawResponse: {
                headers: b
              },
              warnings: w,
              reasoning: E.length > 0 ? E : void 0,
              ...(x && {
                providerMetadata: x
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
                value: s,
                responseHeaders: o
              } = await os({
                url: n,
                headers: Ln(await as(this.config.headers), e.headers),
                body: t,
                failedResponseHandler: cs({
                  errorSchema: NBe,
                  errorToMessage: e => `${e.type}: ${e.message}`
                }),
                successfulResponseHandler: (i = XBe, async ({
                  response: e
                }) => {
                  const t = jn(e);
                  if (null == e.body) throw new qr({});
                  const r = new EBe(IBe.P, TBe.a);
                  let n = new Uint8Array(0);
                  const s = new TextDecoder();
                  return {
                    responseHeaders: t,
                    value: e.body.pipeThrough(new TransformStream({
                      transform(e, t) {
                        var o, a;
                        const c = new Uint8Array(n.length + e.length);
                        for (c.set(n), c.set(e, n.length), n = c; n.length >= 4;) {
                          const e = new DataView(n.buffer, n.byteOffset, n.byteLength).getUint32(0, !1);
                          if (n.length < e) break;
                          try {
                            const c = n.subarray(0, e),
                              l = r.decode(c);
                            if (n = n.slice(e), "event" === (null == (o = l.headers[":message-type"]) ? void 0 : o.value)) {
                              const e = ts({
                                text: s.decode(l.body)
                              });
                              if (!e.success) {
                                t.enqueue(e);
                                break;
                              }
                              delete e.value.p;
                              let r = {
                                [null == (a = l.headers[":event-type"]) ? void 0 : a.value]: e.value
                              };
                              const n = Zn({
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
              ...c
            } = t;
            let l,
              u = "unknown",
              d = {
                promptTokens: Number.NaN,
                completionTokens: Number.NaN
              };
            const p = {};
            return {
              stream: s.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, s, o, i, a, c, m, h, f, g, y, w, v;
                  function _(e) {
                    u = "error", t.enqueue({
                      type: "error",
                      error: e
                    });
                  }
                  if (!e.success) return void _(e.error);
                  const b = e.value;
                  if (b.internalServerException) return void _(b.internalServerException);
                  if (b.modelStreamErrorException) return void _(b.modelStreamErrorException);
                  if (b.throttlingException) return void _(b.throttlingException);
                  if (b.validationException) return void _(b.validationException);
                  if (b.messageStop && (u = GBe(b.messageStop.stopReason)), b.metadata) {
                    d = {
                      promptTokens: null != (n = null == (r = b.metadata.usage) ? void 0 : r.inputTokens) ? n : Number.NaN,
                      completionTokens: null != (o = null == (s = b.metadata.usage) ? void 0 : s.outputTokens) ? o : Number.NaN
                    };
                    const e = null != (null == (i = b.metadata.usage) ? void 0 : i.cacheReadInputTokens) || null != (null == (a = b.metadata.usage) ? void 0 : a.cacheWriteInputTokens) ? {
                        usage: {
                          cacheReadInputTokens: null != (m = null == (c = b.metadata.usage) ? void 0 : c.cacheReadInputTokens) ? m : Number.NaN,
                          cacheWriteInputTokens: null != (f = null == (h = b.metadata.usage) ? void 0 : h.cacheWriteInputTokens) ? f : Number.NaN
                        }
                      } : void 0,
                      t = b.metadata.trace ? {
                        trace: b.metadata.trace
                      } : void 0;
                    (e || t) && (l = {
                      bedrock: {
                        ...e,
                        ...t
                      }
                    });
                  }
                  if ((null == (g = b.contentBlockDelta) ? void 0 : g.delta) && "text" in b.contentBlockDelta.delta && b.contentBlockDelta.delta.text && t.enqueue({
                    type: "text-delta",
                    textDelta: b.contentBlockDelta.delta.text
                  }), (null == (y = b.contentBlockDelta) ? void 0 : y.delta) && "reasoningContent" in b.contentBlockDelta.delta && b.contentBlockDelta.delta.reasoningContent) {
                    const e = b.contentBlockDelta.delta.reasoningContent;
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
                  const S = b.contentBlockStart;
                  if (null != (null == (w = null == S ? void 0 : S.start) ? void 0 : w.toolUse)) {
                    const e = S.start.toolUse;
                    p[S.contentBlockIndex] = {
                      toolCallId: e.toolUseId,
                      toolName: e.name,
                      jsonText: ""
                    };
                  }
                  const k = b.contentBlockDelta;
                  if ((null == k ? void 0 : k.delta) && "toolUse" in k.delta && k.delta.toolUse) {
                    const e = p[k.contentBlockIndex],
                      r = null != (v = k.delta.toolUse.input) ? v : "";
                    t.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: e.toolCallId,
                      toolName: e.toolName,
                      argsTextDelta: r
                    }), e.jsonText += r;
                  }
                  const x = b.contentBlockStop;
                  if (null != x) {
                    const e = x.contentBlockIndex,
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
                    ...(l && {
                      providerMetadata: l
                    })
                  });
                }
              })),
              rawCall: {
                rawPrompt: a,
                rawSettings: c
              },
              rawResponse: {
                headers: o
              },
              warnings: r
            };
          }
          getUrl(e) {
            const t = encodeURIComponent(e);
            return `${this.config.baseUrl()}/model/${t}`;
          }
        },
        WBe = ys.Ik({
          type: ys.KC([ys.eu("enabled"), ys.eu("disabled")]).nullish(),
          budget_tokens: ys.ai().nullish(),
          budgetTokens: ys.ai().nullish()
        }).nullish(),
        HBe = ys.KC([ys.k5(["stop", "stop_sequence", "end_turn", "length", "max_tokens", "content-filter", "content_filtered", "guardrail_intervened", "tool-calls", "tool_use"]), ys.Yj()]),
        KBe = ys.Ik({
          toolUseId: ys.Yj(),
          name: ys.Yj(),
          input: ys.L5()
        }),
        VBe = ys.Ik({
          signature: ys.Yj().nullish(),
          text: ys.Yj()
        }),
        YBe = ys.Ik({
          data: ys.Yj()
        }),
        QBe = ys.Ik({
          metrics: ys.Ik({
            latencyMs: ys.ai()
          }).nullish(),
          output: ys.Ik({
            message: ys.Ik({
              content: ys.YO(ys.Ik({
                text: ys.Yj().nullish(),
                toolUse: KBe.nullish(),
                reasoningContent: ys.KC([ys.Ik({
                  reasoningText: VBe
                }), ys.Ik({
                  redactedReasoning: YBe
                })]).nullish()
              })),
              role: ys.Yj()
            })
          }),
          stopReason: HBe,
          trace: ys.L5().nullish(),
          usage: ys.Ik({
            inputTokens: ys.ai(),
            outputTokens: ys.ai(),
            totalTokens: ys.ai(),
            cacheReadInputTokens: ys.ai().nullish(),
            cacheWriteInputTokens: ys.ai().nullish()
          })
        }),
        XBe = ys.Ik({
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
              toolUse: KBe.nullish()
            }).nullish()
          }).nullish(),
          contentBlockStop: ys.Ik({
            contentBlockIndex: ys.ai()
          }).nullish(),
          internalServerException: ys.g1(ys.L5()).nullish(),
          messageStop: ys.Ik({
            additionalModelResponseFields: ys.g1(ys.L5()).nullish(),
            stopReason: HBe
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
        ZBe = class {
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
            return (await Promise.all(e.map(async e => {
              const n = {
                  inputText: e,
                  dimensions: this.settings.dimensions,
                  normalize: this.settings.normalize
                },
                s = this.getUrl(this.modelId),
                {
                  value: o
                } = await os({
                  url: s,
                  headers: await as(Ln(await as(this.config.headers), t)),
                  body: n,
                  failedResponseHandler: cs({
                    errorSchema: NBe,
                    errorToMessage: e => `${e.type}: ${e.message}`
                  }),
                  successfulResponseHandler: us(eDe),
                  fetch: this.config.fetch,
                  abortSignal: r
                });
              return {
                embedding: o.embedding,
                inputTextTokenCount: o.inputTextTokenCount
              };
            }))).reduce((e, t) => (e.embeddings.push(t.embedding), e.usage.tokens += t.inputTextTokenCount, e), {
              embeddings: [],
              usage: {
                tokens: 0
              }
            });
          }
        },
        eDe = ys.Ik({
          embedding: ys.YO(ys.ai()),
          inputTextTokenCount: ys.ai()
        }),
        tDe = {
          "amazon.nova-canvas-v1:0": 5
        },
        rDe = class {
          constructor(e, t, r) {
            this.modelId = e, this.settings = t, this.config = r, this.specificationVersion = "v1", this.provider = "amazon-bedrock";
          }
          get maxImagesPerCall() {
            var e, t;
            return null != (t = null != (e = this.settings.maxImagesPerCall) ? e : tDe[this.modelId]) ? t : 1;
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
            seed: s,
            providerOptions: o,
            headers: i,
            abortSignal: a
          }) {
            var c, l, u, d, p, m;
            const h = [],
              [f, g] = r ? r.split("x").map(Number) : [],
              y = {
                taskType: "TEXT_IMAGE",
                textToImageParams: {
                  text: e,
                  ...((null == (c = null == o ? void 0 : o.bedrock) ? void 0 : c.negativeText) ? {
                    negativeText: o.bedrock.negativeText
                  } : {})
                },
                imageGenerationConfig: {
                  ...(f ? {
                    width: f
                  } : {}),
                  ...(g ? {
                    height: g
                  } : {}),
                  ...(s ? {
                    seed: s
                  } : {}),
                  ...(t ? {
                    numberOfImages: t
                  } : {}),
                  ...((null == (l = null == o ? void 0 : o.bedrock) ? void 0 : l.quality) ? {
                    quality: o.bedrock.quality
                  } : {}),
                  ...((null == (u = null == o ? void 0 : o.bedrock) ? void 0 : u.cfgScale) ? {
                    cfgScale: o.bedrock.cfgScale
                  } : {})
                }
              };
            null != n && h.push({
              type: "unsupported-setting",
              setting: "aspectRatio",
              details: "This model does not support aspect ratio. Use `size` instead."
            });
            const w = null != (m = null == (p = null == (d = this.config._internal) ? void 0 : d.currentDate) ? void 0 : p.call(d)) ? m : new Date(),
              {
                value: v,
                responseHeaders: _
              } = await os({
                url: this.getUrl(this.modelId),
                headers: await as(Ln(await as(this.config.headers), i)),
                body: y,
                failedResponseHandler: cs({
                  errorSchema: NBe,
                  errorToMessage: e => `${e.type}: ${e.message}`
                }),
                successfulResponseHandler: us(nDe),
                abortSignal: a,
                fetch: this.config.fetch
              });
            return {
              images: v.images,
              warnings: h,
              response: {
                timestamp: w,
                modelId: this.modelId,
                headers: _
              }
            };
          }
        },
        nDe = ys.Ik({
          images: ys.YO(ys.Yj())
        });
      function sDe(e) {
        const t = {};
        return e.forEach((e, r) => {
          t[r.toLowerCase()] = e;
        }), t;
      }
      function oDe(e, t = globalThis.fetch) {
        return async (r, n) => {
          var s;
          if ("POST" !== (null == (s = null == n ? void 0 : n.method) ? void 0 : s.toUpperCase()) || !(null == n ? void 0 : n.body)) return t(r, n);
          const o = "string" == typeof r ? r : r instanceof URL ? r.href : r.url,
            i = function (e) {
              let t = {};
              if (e) if (e instanceof Headers) t = sDe(e);else if (Array.isArray(e)) for (const [r, n] of e) t[r.toLowerCase()] = n;else t = Object.fromEntries(Object.entries(e).map(([e, t]) => [e.toLowerCase(), t]));
              return t;
            }(n.headers),
            a = function (e) {
              return "string" == typeof e ? e : e instanceof Uint8Array ? new TextDecoder().decode(e) : e instanceof ArrayBuffer ? new TextDecoder().decode(new Uint8Array(e)) : JSON.stringify(e);
            }(n.body),
            c = await e(),
            l = new RBe({
              url: o,
              method: "POST",
              headers: Object.entries(Wn(i)),
              body: a,
              region: c.region,
              accessKeyId: c.accessKeyId,
              secretAccessKey: c.secretAccessKey,
              sessionToken: c.sessionToken,
              service: "bedrock"
            }),
            u = sDe((await l.sign()).headers);
          return t(r, {
            ...n,
            body: a,
            headers: Wn(Ln(i, u))
          });
        };
      }
      function iDe(e = {}) {
        const t = oDe(async () => {
            const t = Yn({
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
              accessKeyId: Yn({
                settingValue: e.accessKeyId,
                settingName: "accessKeyId",
                environmentVariableName: "AWS_ACCESS_KEY_ID",
                description: "AWS access key ID"
              }),
              secretAccessKey: Yn({
                settingValue: e.secretAccessKey,
                settingName: "secretAccessKey",
                environmentVariableName: "AWS_SECRET_ACCESS_KEY",
                description: "AWS secret access key"
              }),
              sessionToken: Vn({
                settingValue: e.sessionToken,
                environmentVariableName: "AWS_SESSION_TOKEN"
              })
            };
          }, e.fetch),
          r = () => {
            var t, r;
            return null != (r = fs(null != (t = e.baseURL) ? t : `https://bedrock-runtime.${Yn({
              settingValue: e.region,
              settingName: "region",
              environmentVariableName: "AWS_REGION",
              description: "AWS region"
            })}.amazonaws.com`)) ? r : "https://bedrock-runtime.us-east-1.amazonaws.com";
          },
          n = (n, s = {}) => {
            var o;
            return new zBe(n, s, {
              baseUrl: r,
              headers: null != (o = e.headers) ? o : {},
              fetch: t,
              generateId: zn
            });
          },
          s = function (e, t) {
            if (new.target) throw new Error("The Amazon Bedrock model function cannot be called with the new keyword.");
            return n(e, t);
          },
          o = (n, s = {}) => {
            var o;
            return new ZBe(n, s, {
              baseUrl: r,
              headers: null != (o = e.headers) ? o : {},
              fetch: t
            });
          },
          i = (n, s = {}) => {
            var o;
            return new rDe(n, s, {
              baseUrl: r,
              headers: null != (o = e.headers) ? o : {},
              fetch: t
            });
          };
        return s.languageModel = n, s.embedding = o, s.textEmbedding = o, s.textEmbeddingModel = o, s.image = i, s.imageModel = i, s;
      }
      iDe();
      var aDe = ys.Ik({
          type: ys.eu("error"),
          error: ys.Ik({
            type: ys.Yj(),
            message: ys.Yj()
          })
        }),
        cDe = cs({
          errorSchema: aDe,
          errorToMessage: e => e.error.message
        });