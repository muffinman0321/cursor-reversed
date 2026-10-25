var yNe = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.modelId = e, this.settings = t, this.config = r;
          }
          get supportsStructuredOutputs() {
            var e;
            return null != (e = this.settings.structuredOutputs) ? e : bNe(this.modelId);
          }
          get defaultObjectGenerationMode() {
            return this.modelId.startsWith("gpt-4o-audio-preview") ? "tool" : this.supportsStructuredOutputs ? "json" : "tool";
          }
          get provider() {
            return this.config.provider;
          }
          get supportsImageUrls() {
            return !this.settings.downloadImages;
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
            var p, m, h, f, g, y, w, v;
            const _ = e.type,
              b = [];
            null != o && b.push({
              type: "unsupported-setting",
              setting: "topK"
            }), "json" !== (null == l ? void 0 : l.type) || null == l.schema || this.supportsStructuredOutputs || b.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format schema is only supported with structuredOutputs"
            });
            const S = this.settings.useLegacyFunctionCalling;
            if (S && !0 === this.settings.parallelToolCalls) throw new Nn({
              functionality: "useLegacyFunctionCalling with parallelToolCalls"
            });
            if (S && this.supportsStructuredOutputs) throw new Nn({
              functionality: "structuredOutputs with useLegacyFunctionCalling"
            });
            const {
              messages: k,
              warnings: x
            } = function ({
              prompt: e,
              useLegacyFunctionCalling: t = !1,
              systemMessageMode: r = "system"
            }) {
              const n = [],
                s = [];
              for (const {
                role: o,
                content: i
              } of e) switch (o) {
                case "system":
                  switch (r) {
                    case "system":
                      n.push({
                        role: "system",
                        content: i
                      });
                      break;
                    case "developer":
                      n.push({
                        role: "developer",
                        content: i
                      });
                      break;
                    case "remove":
                      s.push({
                        type: "other",
                        message: "system messages are removed for this model"
                      });
                      break;
                    default:
                      throw new Error(`Unsupported system message mode: ${r}`);
                  }
                  break;
                case "user":
                  if (1 === i.length && "text" === i[0].type) {
                    n.push({
                      role: "user",
                      content: i[0].text
                    });
                    break;
                  }
                  n.push({
                    role: "user",
                    content: i.map((e, t) => {
                      var r, n, s, o;
                      switch (e.type) {
                        case "text":
                          return {
                            type: "text",
                            text: e.text
                          };
                        case "image":
                          return {
                            type: "image_url",
                            image_url: {
                              url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${hs(e.image)}`,
                              detail: null == (s = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : s.imageDetail
                            }
                          };
                        case "file":
                          if (e.data instanceof URL) throw new Nn({
                            functionality: "'File content parts with URL data' functionality not supported."
                          });
                          switch (e.mimeType) {
                            case "audio/wav":
                              return {
                                type: "input_audio",
                                input_audio: {
                                  data: e.data,
                                  format: "wav"
                                }
                              };
                            case "audio/mp3":
                            case "audio/mpeg":
                              return {
                                type: "input_audio",
                                input_audio: {
                                  data: e.data,
                                  format: "mp3"
                                }
                              };
                            case "application/pdf":
                              return {
                                type: "file",
                                file: {
                                  filename: null != (o = e.filename) ? o : `part-${t}.pdf`,
                                  file_data: `data:application/pdf;base64,${e.data}`
                                }
                              };
                            default:
                              throw new Nn({
                                functionality: `File content part type ${e.mimeType} in user messages`
                              });
                          }
                      }
                    })
                  });
                  break;
                case "assistant":
                  {
                    let e = "";
                    const r = [];
                    for (const t of i) switch (t.type) {
                      case "text":
                        e += t.text;
                        break;
                      case "tool-call":
                        r.push({
                          id: t.toolCallId,
                          type: "function",
                          function: {
                            name: t.toolName,
                            arguments: JSON.stringify(t.args)
                          }
                        });
                    }
                    if (t) {
                      if (r.length > 1) throw new Nn({
                        functionality: "useLegacyFunctionCalling with multiple tool calls in one message"
                      });
                      n.push({
                        role: "assistant",
                        content: e,
                        function_call: r.length > 0 ? r[0].function : void 0
                      });
                    } else n.push({
                      role: "assistant",
                      content: e,
                      tool_calls: r.length > 0 ? r : void 0
                    });
                    break;
                  }
                case "tool":
                  for (const e of i) t ? n.push({
                    role: "function",
                    name: e.toolName,
                    content: "string" == typeof e.result ? e.result : JSON.stringify(e.result)
                  }) : n.push({
                    role: "tool",
                    tool_call_id: e.toolCallId,
                    content: "string" == typeof e.result ? e.result : JSON.stringify(e.result)
                  });
                  break;
                default:
                  throw new Error(`Unsupported role: ${o}`);
              }
              return {
                messages: n,
                warnings: s
              };
            }({
              prompt: t,
              useLegacyFunctionCalling: S,
              systemMessageMode: SNe(this.modelId)
            });
            b.push(...x);
            const E = {
              model: this.modelId,
              logit_bias: this.settings.logitBias,
              logprobs: !0 === this.settings.logprobs || "number" == typeof this.settings.logprobs || void 0,
              top_logprobs: "number" == typeof this.settings.logprobs ? this.settings.logprobs : "boolean" == typeof this.settings.logprobs && this.settings.logprobs ? 0 : void 0,
              user: this.settings.user,
              parallel_tool_calls: this.settings.parallelToolCalls,
              max_tokens: r,
              temperature: n,
              top_p: s,
              frequency_penalty: i,
              presence_penalty: a,
              response_format: "json" === (null == l ? void 0 : l.type) ? this.supportsStructuredOutputs && null != l.schema ? {
                type: "json_schema",
                json_schema: {
                  schema: l.schema,
                  strict: !0,
                  name: null != (p = l.name) ? p : "response",
                  description: l.description
                }
              } : {
                type: "json_object"
              } : void 0,
              stop: c,
              seed: u,
              max_completion_tokens: null == (m = null == d ? void 0 : d.openai) ? void 0 : m.maxCompletionTokens,
              store: null == (h = null == d ? void 0 : d.openai) ? void 0 : h.store,
              metadata: null == (f = null == d ? void 0 : d.openai) ? void 0 : f.metadata,
              prediction: null == (g = null == d ? void 0 : d.openai) ? void 0 : g.prediction,
              reasoning_effort: null != (w = null == (y = null == d ? void 0 : d.openai) ? void 0 : y.reasoningEffort) ? w : this.settings.reasoningEffort,
              messages: k
            };
            switch (bNe(this.modelId) ? (null != E.temperature && (E.temperature = void 0, b.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            })), null != E.top_p && (E.top_p = void 0, b.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            })), null != E.frequency_penalty && (E.frequency_penalty = void 0, b.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty",
              details: "frequencyPenalty is not supported for reasoning models"
            })), null != E.presence_penalty && (E.presence_penalty = void 0, b.push({
              type: "unsupported-setting",
              setting: "presencePenalty",
              details: "presencePenalty is not supported for reasoning models"
            })), null != E.logit_bias && (E.logit_bias = void 0, b.push({
              type: "other",
              message: "logitBias is not supported for reasoning models"
            })), null != E.logprobs && (E.logprobs = void 0, b.push({
              type: "other",
              message: "logprobs is not supported for reasoning models"
            })), null != E.top_logprobs && (E.top_logprobs = void 0, b.push({
              type: "other",
              message: "topLogprobs is not supported for reasoning models"
            })), null != E.max_tokens && (null == E.max_completion_tokens && (E.max_completion_tokens = E.max_tokens), E.max_tokens = void 0)) : (this.modelId.startsWith("gpt-4o-search-preview") || this.modelId.startsWith("gpt-4o-mini-search-preview")) && null != E.temperature && (E.temperature = void 0, b.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for the search preview models and has been removed."
            })), _) {
              case "regular":
                {
                  const {
                    tools: t,
                    tool_choice: r,
                    functions: n,
                    function_call: s,
                    toolWarnings: o
                  } = function ({
                    mode: e,
                    useLegacyFunctionCalling: t = !1,
                    structuredOutputs: r
                  }) {
                    var n;
                    const s = (null == (n = e.tools) ? void 0 : n.length) ? e.tools : void 0,
                      o = [];
                    if (null == s) return {
                      tools: void 0,
                      tool_choice: void 0,
                      toolWarnings: o
                    };
                    const i = e.toolChoice;
                    if (t) {
                      const e = [];
                      for (const t of s) "provider-defined" === t.type ? o.push({
                        type: "unsupported-tool",
                        tool: t
                      }) : e.push({
                        name: t.name,
                        description: t.description,
                        parameters: t.parameters
                      });
                      if (null == i) return {
                        functions: e,
                        function_call: void 0,
                        toolWarnings: o
                      };
                      switch (i.type) {
                        case "auto":
                        case "none":
                        case void 0:
                          return {
                            functions: e,
                            function_call: void 0,
                            toolWarnings: o
                          };
                        case "required":
                          throw new Nn({
                            functionality: "useLegacyFunctionCalling and toolChoice: required"
                          });
                        default:
                          return {
                            functions: e,
                            function_call: {
                              name: i.toolName
                            },
                            toolWarnings: o
                          };
                      }
                    }
                    const a = [];
                    for (const e of s) "provider-defined" === e.type ? o.push({
                      type: "unsupported-tool",
                      tool: e
                    }) : a.push({
                      type: "function",
                      function: {
                        name: e.name,
                        description: e.description,
                        parameters: e.parameters,
                        strict: !!r || void 0
                      }
                    });
                    if (null == i) return {
                      tools: a,
                      tool_choice: void 0,
                      toolWarnings: o
                    };
                    const c = i.type;
                    switch (c) {
                      case "auto":
                      case "none":
                      case "required":
                        return {
                          tools: a,
                          tool_choice: c,
                          toolWarnings: o
                        };
                      case "tool":
                        return {
                          tools: a,
                          tool_choice: {
                            type: "function",
                            function: {
                              name: i.toolName
                            }
                          },
                          toolWarnings: o
                        };
                      default:
                        throw new Nn({
                          functionality: `Unsupported tool choice type: ${c}`
                        });
                    }
                  }({
                    mode: e,
                    useLegacyFunctionCalling: S,
                    structuredOutputs: this.supportsStructuredOutputs
                  });
                  return {
                    args: {
                      ...E,
                      tools: t,
                      tool_choice: r,
                      functions: n,
                      function_call: s
                    },
                    warnings: [...b, ...o]
                  };
                }
              case "object-json":
                return {
                  args: {
                    ...E,
                    response_format: this.supportsStructuredOutputs && null != e.schema ? {
                      type: "json_schema",
                      json_schema: {
                        schema: e.schema,
                        strict: !0,
                        name: null != (v = e.name) ? v : "response",
                        description: e.description
                      }
                    } : {
                      type: "json_object"
                    }
                  },
                  warnings: b
                };
              case "object-tool":
                return {
                  args: S ? {
                    ...E,
                    function_call: {
                      name: e.tool.name
                    },
                    functions: [{
                      name: e.tool.name,
                      description: e.tool.description,
                      parameters: e.tool.parameters
                    }]
                  } : {
                    ...E,
                    tool_choice: {
                      type: "function",
                      function: {
                        name: e.tool.name
                      }
                    },
                    tools: [{
                      type: "function",
                      function: {
                        name: e.tool.name,
                        description: e.tool.description,
                        parameters: e.tool.parameters,
                        strict: !!this.supportsStructuredOutputs || void 0
                      }
                    }]
                  },
                  warnings: b
                };
              default:
                throw new Error(`Unsupported type: ${_}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, s, o, i, a, c;
            const {
                args: l,
                warnings: u
              } = this.getArgs(e),
              {
                responseHeaders: d,
                value: p,
                rawValue: m
              } = await os({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: l,
                failedResponseHandler: fNe,
                successfulResponseHandler: us(vNe),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: h,
                ...f
              } = l,
              g = p.choices[0],
              y = null == (t = p.usage) ? void 0 : t.completion_tokens_details,
              w = null == (r = p.usage) ? void 0 : r.prompt_tokens_details,
              v = {
                openai: {}
              };
            return null != (null == y ? void 0 : y.reasoning_tokens) && (v.openai.reasoningTokens = null == y ? void 0 : y.reasoning_tokens), null != (null == y ? void 0 : y.accepted_prediction_tokens) && (v.openai.acceptedPredictionTokens = null == y ? void 0 : y.accepted_prediction_tokens), null != (null == y ? void 0 : y.rejected_prediction_tokens) && (v.openai.rejectedPredictionTokens = null == y ? void 0 : y.rejected_prediction_tokens), null != (null == w ? void 0 : w.cached_tokens) && (v.openai.cachedPromptTokens = null == w ? void 0 : w.cached_tokens), {
              text: null != (n = g.message.content) ? n : void 0,
              toolCalls: this.settings.useLegacyFunctionCalling && g.message.function_call ? [{
                toolCallType: "function",
                toolCallId: zn(),
                toolName: g.message.function_call.name,
                args: g.message.function_call.arguments
              }] : null == (s = g.message.tool_calls) ? void 0 : s.map(e => {
                var t;
                return {
                  toolCallType: "function",
                  toolCallId: null != (t = e.id) ? t : zn(),
                  toolName: e.function.name,
                  args: e.function.arguments
                };
              }),
              finishReason: mNe(g.finish_reason),
              usage: {
                promptTokens: null != (i = null == (o = p.usage) ? void 0 : o.prompt_tokens) ? i : NaN,
                completionTokens: null != (c = null == (a = p.usage) ? void 0 : a.completion_tokens) ? c : NaN
              },
              rawCall: {
                rawPrompt: h,
                rawSettings: f
              },
              rawResponse: {
                headers: d,
                body: m
              },
              request: {},
              response: gNe(p),
              warnings: u,
              logprobs: pNe(g.logprobs),
              providerMetadata: v
            };
          }
          async doStream(e) {
            if (this.settings.simulateStreaming) {
              const t = await this.doGenerate(e);
              return {
                stream: new ReadableStream({
                  start(e) {
                    if (e.enqueue({
                      type: "response-metadata",
                      ...t.response
                    }), t.text && e.enqueue({
                      type: "text-delta",
                      textDelta: t.text
                    }), t.toolCalls) for (const r of t.toolCalls) e.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: r.toolCallId,
                      toolName: r.toolName,
                      argsTextDelta: r.args
                    }), e.enqueue({
                      type: "tool-call",
                      ...r
                    });
                    e.enqueue({
                      type: "finish",
                      finishReason: t.finishReason,
                      usage: t.usage,
                      logprobs: t.logprobs,
                      providerMetadata: t.providerMetadata
                    }), e.close();
                  }
                }),
                rawCall: t.rawCall,
                rawResponse: t.rawResponse,
                warnings: t.warnings
              };
            }
            const {
                args: t,
                warnings: r
              } = this.getArgs(e),
              n = {
                ...t,
                stream: !0,
                stream_options: "strict" === this.config.compatibility ? {
                  include_usage: !0
                } : void 0
              },
              {
                responseHeaders: s,
                value: o
              } = await os({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: Ln(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: fNe,
                successfulResponseHandler: ls(_Ne),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: i,
                ...a
              } = t,
              c = [];
            let l,
              u = "unknown",
              d = {
                promptTokens: void 0,
                completionTokens: void 0
              },
              p = !0;
            const {
                useLegacyFunctionCalling: m
              } = this.settings,
              h = {
                openai: {}
              };
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, s, o, i, a, f, g, y, w, v, _;
                  if (!e.success) return u = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const b = e.value;
                  if ("error" in b) return u = "error", void t.enqueue({
                    type: "error",
                    error: b.error
                  });
                  if (p && (p = !1, t.enqueue({
                    type: "response-metadata",
                    ...gNe(b)
                  })), null != b.usage) {
                    const {
                      prompt_tokens: e,
                      completion_tokens: t,
                      prompt_tokens_details: r,
                      completion_tokens_details: n
                    } = b.usage;
                    d = {
                      promptTokens: null != e ? e : void 0,
                      completionTokens: null != t ? t : void 0
                    }, null != (null == n ? void 0 : n.reasoning_tokens) && (h.openai.reasoningTokens = null == n ? void 0 : n.reasoning_tokens), null != (null == n ? void 0 : n.accepted_prediction_tokens) && (h.openai.acceptedPredictionTokens = null == n ? void 0 : n.accepted_prediction_tokens), null != (null == n ? void 0 : n.rejected_prediction_tokens) && (h.openai.rejectedPredictionTokens = null == n ? void 0 : n.rejected_prediction_tokens), null != (null == r ? void 0 : r.cached_tokens) && (h.openai.cachedPromptTokens = null == r ? void 0 : r.cached_tokens);
                  }
                  const S = b.choices[0];
                  if (null != (null == S ? void 0 : S.finish_reason) && (u = mNe(S.finish_reason)), null == (null == S ? void 0 : S.delta)) return;
                  const k = S.delta;
                  null != k.content && t.enqueue({
                    type: "text-delta",
                    textDelta: k.content
                  });
                  const x = pNe(null == S ? void 0 : S.logprobs);
                  (null == x ? void 0 : x.length) && (void 0 === l && (l = []), l.push(...x));
                  const E = m && null != k.function_call ? [{
                    type: "function",
                    id: zn(),
                    function: k.function_call,
                    index: 0
                  }] : k.tool_calls;
                  if (null != E) for (const e of E) {
                    const l = e.index;
                    if (null == c[l]) {
                      if ("function" !== e.type) throw new Zr({
                        data: e,
                        message: "Expected 'function' type."
                      });
                      if (null == e.id) throw new Zr({
                        data: e,
                        message: "Expected 'id' to be a string."
                      });
                      if (null == (null == (r = e.function) ? void 0 : r.name)) throw new Zr({
                        data: e,
                        message: "Expected 'function.name' to be a string."
                      });
                      c[l] = {
                        id: e.id,
                        type: "function",
                        function: {
                          name: e.function.name,
                          arguments: null != (n = e.function.arguments) ? n : ""
                        },
                        hasFinished: !1
                      };
                      const a = c[l];
                      null != (null == (s = a.function) ? void 0 : s.name) && null != (null == (o = a.function) ? void 0 : o.arguments) && (a.function.arguments.length > 0 && t.enqueue({
                        type: "tool-call-delta",
                        toolCallType: "function",
                        toolCallId: a.id,
                        toolName: a.function.name,
                        argsTextDelta: a.function.arguments
                      }), rs(a.function.arguments) && (t.enqueue({
                        type: "tool-call",
                        toolCallType: "function",
                        toolCallId: null != (i = a.id) ? i : zn(),
                        toolName: a.function.name,
                        args: a.function.arguments
                      }), a.hasFinished = !0));
                      continue;
                    }
                    const u = c[l];
                    u.hasFinished || (null != (null == (a = e.function) ? void 0 : a.arguments) && (u.function.arguments += null != (g = null == (f = e.function) ? void 0 : f.arguments) ? g : ""), t.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: u.id,
                      toolName: u.function.name,
                      argsTextDelta: null != (y = e.function.arguments) ? y : ""
                    }), null != (null == (w = u.function) ? void 0 : w.name) && null != (null == (v = u.function) ? void 0 : v.arguments) && rs(u.function.arguments) && (t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: null != (_ = u.id) ? _ : zn(),
                      toolName: u.function.name,
                      args: u.function.arguments
                    }), u.hasFinished = !0));
                  }
                },
                flush(e) {
                  var t, r;
                  e.enqueue({
                    type: "finish",
                    finishReason: u,
                    logprobs: l,
                    usage: {
                      promptTokens: null != (t = d.promptTokens) ? t : NaN,
                      completionTokens: null != (r = d.completionTokens) ? r : NaN
                    },
                    ...(null != h ? {
                      providerMetadata: h
                    } : {})
                  });
                }
              })),
              rawCall: {
                rawPrompt: i,
                rawSettings: a
              },
              rawResponse: {
                headers: s
              },
              request: {},
              warnings: r
            };
          }
        },
        wNe = ys.Ik({
          prompt_tokens: ys.ai().nullish(),
          completion_tokens: ys.ai().nullish(),
          prompt_tokens_details: ys.Ik({
            cached_tokens: ys.ai().nullish()
          }).nullish(),
          completion_tokens_details: ys.Ik({
            reasoning_tokens: ys.ai().nullish(),
            accepted_prediction_tokens: ys.ai().nullish(),
            rejected_prediction_tokens: ys.ai().nullish()
          }).nullish()
        }).nullish(),
        vNe = ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            message: ys.Ik({
              role: ys.eu("assistant").nullish(),
              content: ys.Yj().nullish(),
              function_call: ys.Ik({
                arguments: ys.Yj(),
                name: ys.Yj()
              }).nullish(),
              tool_calls: ys.YO(ys.Ik({
                id: ys.Yj().nullish(),
                type: ys.eu("function"),
                function: ys.Ik({
                  name: ys.Yj(),
                  arguments: ys.Yj()
                })
              })).nullish()
            }),
            index: ys.ai(),
            logprobs: ys.Ik({
              content: ys.YO(ys.Ik({
                token: ys.Yj(),
                logprob: ys.ai(),
                top_logprobs: ys.YO(ys.Ik({
                  token: ys.Yj(),
                  logprob: ys.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: ys.Yj().nullish()
          })),
          usage: wNe
        }),
        _Ne = ys.KC([ys.Ik({
          id: ys.Yj().nullish(),
          created: ys.ai().nullish(),
          model: ys.Yj().nullish(),
          choices: ys.YO(ys.Ik({
            delta: ys.Ik({
              role: ys.k5(["assistant"]).nullish(),
              content: ys.Yj().nullish(),
              function_call: ys.Ik({
                name: ys.Yj().optional(),
                arguments: ys.Yj().optional()
              }).nullish(),
              tool_calls: ys.YO(ys.Ik({
                index: ys.ai(),
                id: ys.Yj().nullish(),
                type: ys.eu("function").nullish(),
                function: ys.Ik({
                  name: ys.Yj().nullish(),
                  arguments: ys.Yj().nullish()
                })
              })).nullish()
            }).nullish(),
            logprobs: ys.Ik({
              content: ys.YO(ys.Ik({
                token: ys.Yj(),
                logprob: ys.ai(),
                top_logprobs: ys.YO(ys.Ik({
                  token: ys.Yj(),
                  logprob: ys.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: ys.Yj().nullish(),
            index: ys.ai()
          })),
          usage: wNe
        }), hNe]);
      function bNe(e) {
        return e.startsWith("o");
      }
      function SNe(e) {
        var t, r;
        return bNe(e) ? null != (r = null == (t = kNe[e]) ? void 0 : t.systemMessageMode) ? r : "developer" : "system";
      }
      var kNe = {
        "o1-mini": {
          systemMessageMode: "remove"
        },
        "o1-mini-2024-09-12": {
          systemMessageMode: "remove"
        },
        "o1-preview": {
          systemMessageMode: "remove"
        },
        "o1-preview-2024-09-12": {
          systemMessageMode: "remove"
        },
        o3: {
          systemMessageMode: "developer"
        },
        "o3-2025-04-16": {
          systemMessageMode: "developer"
        },
        "o3-mini": {
          systemMessageMode: "developer"
        },
        "o3-mini-2025-01-31": {
          systemMessageMode: "developer"
        },
        "o4-mini": {
          systemMessageMode: "developer"
        },
        "o4-mini-2025-04-16": {
          systemMessageMode: "developer"
        }
      };
      function xNe(e) {
        return null == e ? void 0 : e.tokens.map((t, r) => ({
          token: t,
          logprob: e.token_logprobs[r],
          topLogprobs: e.top_logprobs ? Object.entries(e.top_logprobs[r]).map(([e, t]) => ({
            token: e,
            logprob: t
          })) : []
        }));
      }