"use strict";

      r.d(t, {
        ng: () => rt,
        uK: () => at,
        Je: () => ct,
        $B: () => ot,
        _x: () => nt
      });
      var n = r(73024),
        s = r(65716),
        o = r(72119);
      const i = "default";
      var a = r(71649),
        c = r(53742),
        l = r(29017),
        u = r(81958);
      function d(e) {
        var t, r;
        return null != (r = null == (t = null == e ? void 0 : e.content) ? void 0 : t.map(({
          token: e,
          logprob: t,
          top_logprobs: r
        }) => ({
          token: e,
          logprob: t,
          topLogprobs: r ? r.map(({
            token: e,
            logprob: t
          }) => ({
            token: e,
            logprob: t
          })) : []
        }))) ? r : void 0;
      }
      function p(e) {
        switch (e) {
          case "stop":
            return "stop";
          case "length":
            return "length";
          case "content_filter":
            return "content-filter";
          case "function_call":
          case "tool_calls":
            return "tool-calls";
          default:
            return "unknown";
        }
      }
      var m = u.Ik({
          error: u.Ik({
            message: u.Yj(),
            type: u.Yj().nullish(),
            param: u.bz().nullish(),
            code: u.KC([u.Yj(), u.ai()]).nullish()
          })
        }),
        h = (0, c.sl)({
          errorSchema: m,
          errorToMessage: e => e.error.message
        });
      function f({
        id: e,
        model: t,
        created: r
      }) {
        return {
          id: null != e ? e : void 0,
          modelId: null != t ? t : void 0,
          timestamp: null != r ? new Date(1e3 * r) : void 0
        };
      }
      var g = class {
          constructor(e, t, r) {
            this.specificationVersion = "v1", this.modelId = e, this.settings = t, this.config = r;
          }
          get supportsStructuredOutputs() {
            var e;
            return null != (e = this.settings.structuredOutputs) ? e : _(this.modelId);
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
            stopSequences: u,
            responseFormat: d,
            seed: p,
            providerMetadata: m
          }) {
            var h, f, g, y, w, v, S, k;
            const I = e.type,
              x = [];
            null != o && x.push({
              type: "unsupported-setting",
              setting: "topK"
            }), "json" !== (null == d ? void 0 : d.type) || null == d.schema || this.supportsStructuredOutputs || x.push({
              type: "unsupported-setting",
              setting: "responseFormat",
              details: "JSON response format schema is only supported with structuredOutputs"
            });
            const E = this.settings.useLegacyFunctionCalling;
            if (E && !0 === this.settings.parallelToolCalls) throw new l.b8({
              functionality: "useLegacyFunctionCalling with parallelToolCalls"
            });
            if (E && this.supportsStructuredOutputs) throw new l.b8({
              functionality: "structuredOutputs with useLegacyFunctionCalling"
            });
            const {
              messages: C,
              warnings: T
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
                              url: e.image instanceof URL ? e.image.toString() : `data:${null != (r = e.mimeType) ? r : "image/jpeg"};base64,${(0, c.n_)(e.image)}`,
                              detail: null == (s = null == (n = e.providerMetadata) ? void 0 : n.openai) ? void 0 : s.imageDetail
                            }
                          };
                        case "file":
                          if (e.data instanceof URL) throw new l.b8({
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
                              throw new l.b8({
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
                      if (r.length > 1) throw new l.b8({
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
              useLegacyFunctionCalling: E,
              systemMessageMode: b(this.modelId)
            });
            x.push(...T);
            const P = {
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
              response_format: "json" === (null == d ? void 0 : d.type) ? this.supportsStructuredOutputs && null != d.schema ? {
                type: "json_schema",
                json_schema: {
                  schema: d.schema,
                  strict: !0,
                  name: null != (h = d.name) ? h : "response",
                  description: d.description
                }
              } : {
                type: "json_object"
              } : void 0,
              stop: u,
              seed: p,
              max_completion_tokens: null == (f = null == m ? void 0 : m.openai) ? void 0 : f.maxCompletionTokens,
              store: null == (g = null == m ? void 0 : m.openai) ? void 0 : g.store,
              metadata: null == (y = null == m ? void 0 : m.openai) ? void 0 : y.metadata,
              prediction: null == (w = null == m ? void 0 : m.openai) ? void 0 : w.prediction,
              reasoning_effort: null != (S = null == (v = null == m ? void 0 : m.openai) ? void 0 : v.reasoningEffort) ? S : this.settings.reasoningEffort,
              messages: C
            };
            switch (_(this.modelId) ? (null != P.temperature && (P.temperature = void 0, x.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            })), null != P.top_p && (P.top_p = void 0, x.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            })), null != P.frequency_penalty && (P.frequency_penalty = void 0, x.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty",
              details: "frequencyPenalty is not supported for reasoning models"
            })), null != P.presence_penalty && (P.presence_penalty = void 0, x.push({
              type: "unsupported-setting",
              setting: "presencePenalty",
              details: "presencePenalty is not supported for reasoning models"
            })), null != P.logit_bias && (P.logit_bias = void 0, x.push({
              type: "other",
              message: "logitBias is not supported for reasoning models"
            })), null != P.logprobs && (P.logprobs = void 0, x.push({
              type: "other",
              message: "logprobs is not supported for reasoning models"
            })), null != P.top_logprobs && (P.top_logprobs = void 0, x.push({
              type: "other",
              message: "topLogprobs is not supported for reasoning models"
            })), null != P.max_tokens && (null == P.max_completion_tokens && (P.max_completion_tokens = P.max_tokens), P.max_tokens = void 0)) : (this.modelId.startsWith("gpt-4o-search-preview") || this.modelId.startsWith("gpt-4o-mini-search-preview")) && null != P.temperature && (P.temperature = void 0, x.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for the search preview models and has been removed."
            })), I) {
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
                          throw new l.b8({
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
                        {
                          const e = c;
                          throw new l.b8({
                            functionality: `Unsupported tool choice type: ${e}`
                          });
                        }
                    }
                  }({
                    mode: e,
                    useLegacyFunctionCalling: E,
                    structuredOutputs: this.supportsStructuredOutputs
                  });
                  return {
                    args: {
                      ...P,
                      tools: t,
                      tool_choice: r,
                      functions: n,
                      function_call: s
                    },
                    warnings: [...x, ...o]
                  };
                }
              case "object-json":
                return {
                  args: {
                    ...P,
                    response_format: this.supportsStructuredOutputs && null != e.schema ? {
                      type: "json_schema",
                      json_schema: {
                        schema: e.schema,
                        strict: !0,
                        name: null != (k = e.name) ? k : "response",
                        description: e.description
                      }
                    } : {
                      type: "json_object"
                    }
                  },
                  warnings: x
                };
              case "object-tool":
                return {
                  args: E ? {
                    ...P,
                    function_call: {
                      name: e.tool.name
                    },
                    functions: [{
                      name: e.tool.name,
                      description: e.tool.description,
                      parameters: e.tool.parameters
                    }]
                  } : {
                    ...P,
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
                  warnings: x
                };
              default:
                throw new Error(`Unsupported type: ${I}`);
            }
          }
          async doGenerate(e) {
            var t, r, n, s, o, i, a, l;
            const {
                args: u,
                warnings: m
              } = this.getArgs(e),
              {
                responseHeaders: g,
                value: y,
                rawValue: v
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: u,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.cV)(w),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: _,
                ...b
              } = u,
              S = y.choices[0],
              k = null == (t = y.usage) ? void 0 : t.completion_tokens_details,
              I = null == (r = y.usage) ? void 0 : r.prompt_tokens_details,
              x = {
                openai: {}
              };
            return null != (null == k ? void 0 : k.reasoning_tokens) && (x.openai.reasoningTokens = null == k ? void 0 : k.reasoning_tokens), null != (null == k ? void 0 : k.accepted_prediction_tokens) && (x.openai.acceptedPredictionTokens = null == k ? void 0 : k.accepted_prediction_tokens), null != (null == k ? void 0 : k.rejected_prediction_tokens) && (x.openai.rejectedPredictionTokens = null == k ? void 0 : k.rejected_prediction_tokens), null != (null == I ? void 0 : I.cached_tokens) && (x.openai.cachedPromptTokens = null == I ? void 0 : I.cached_tokens), {
              text: null != (n = S.message.content) ? n : void 0,
              toolCalls: this.settings.useLegacyFunctionCalling && S.message.function_call ? [{
                toolCallType: "function",
                toolCallId: (0, c.$C)(),
                toolName: S.message.function_call.name,
                args: S.message.function_call.arguments
              }] : null == (s = S.message.tool_calls) ? void 0 : s.map(e => {
                var t;
                return {
                  toolCallType: "function",
                  toolCallId: null != (t = e.id) ? t : (0, c.$C)(),
                  toolName: e.function.name,
                  args: e.function.arguments
                };
              }),
              finishReason: p(S.finish_reason),
              usage: {
                promptTokens: null != (i = null == (o = y.usage) ? void 0 : o.prompt_tokens) ? i : NaN,
                completionTokens: null != (l = null == (a = y.usage) ? void 0 : a.completion_tokens) ? l : NaN
              },
              rawCall: {
                rawPrompt: _,
                rawSettings: b
              },
              rawResponse: {
                headers: g,
                body: v
              },
              request: {},
              response: f(y),
              warnings: m,
              logprobs: d(S.logprobs),
              providerMetadata: x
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
              } = await (0, c.GU)({
                url: this.config.url({
                  path: "/chat/completions",
                  modelId: this.modelId
                }),
                headers: (0, c.m2)(this.config.headers(), e.headers),
                body: n,
                failedResponseHandler: h,
                successfulResponseHandler: (0, c.Ds)(v),
                abortSignal: e.abortSignal,
                fetch: this.config.fetch
              }),
              {
                messages: i,
                ...a
              } = t,
              u = [];
            let m,
              g = "unknown",
              y = {
                promptTokens: void 0,
                completionTokens: void 0
              },
              w = !0;
            const {
                useLegacyFunctionCalling: _
              } = this.settings,
              b = {
                openai: {}
              };
            return {
              stream: o.pipeThrough(new TransformStream({
                transform(e, t) {
                  var r, n, s, o, i, a, h, v, S, k, I, x;
                  if (!e.success) return g = "error", void t.enqueue({
                    type: "error",
                    error: e.error
                  });
                  const E = e.value;
                  if ("error" in E) return g = "error", void t.enqueue({
                    type: "error",
                    error: E.error
                  });
                  if (w && (w = !1, t.enqueue({
                    type: "response-metadata",
                    ...f(E)
                  })), null != E.usage) {
                    const {
                      prompt_tokens: e,
                      completion_tokens: t,
                      prompt_tokens_details: r,
                      completion_tokens_details: n
                    } = E.usage;
                    y = {
                      promptTokens: null != e ? e : void 0,
                      completionTokens: null != t ? t : void 0
                    }, null != (null == n ? void 0 : n.reasoning_tokens) && (b.openai.reasoningTokens = null == n ? void 0 : n.reasoning_tokens), null != (null == n ? void 0 : n.accepted_prediction_tokens) && (b.openai.acceptedPredictionTokens = null == n ? void 0 : n.accepted_prediction_tokens), null != (null == n ? void 0 : n.rejected_prediction_tokens) && (b.openai.rejectedPredictionTokens = null == n ? void 0 : n.rejected_prediction_tokens), null != (null == r ? void 0 : r.cached_tokens) && (b.openai.cachedPromptTokens = null == r ? void 0 : r.cached_tokens);
                  }
                  const C = E.choices[0];
                  if (null != (null == C ? void 0 : C.finish_reason) && (g = p(C.finish_reason)), null == (null == C ? void 0 : C.delta)) return;
                  const T = C.delta;
                  null != T.content && t.enqueue({
                    type: "text-delta",
                    textDelta: T.content
                  });
                  const P = d(null == C ? void 0 : C.logprobs);
                  (null == P ? void 0 : P.length) && (void 0 === m && (m = []), m.push(...P));
                  const A = _ && null != T.function_call ? [{
                    type: "function",
                    id: (0, c.$C)(),
                    function: T.function_call,
                    index: 0
                  }] : T.tool_calls;
                  if (null != A) for (const e of A) {
                    const d = e.index;
                    if (null == u[d]) {
                      if ("function" !== e.type) throw new l.xn({
                        data: e,
                        message: "Expected 'function' type."
                      });
                      if (null == e.id) throw new l.xn({
                        data: e,
                        message: "Expected 'id' to be a string."
                      });
                      if (null == (null == (r = e.function) ? void 0 : r.name)) throw new l.xn({
                        data: e,
                        message: "Expected 'function.name' to be a string."
                      });
                      u[d] = {
                        id: e.id,
                        type: "function",
                        function: {
                          name: e.function.name,
                          arguments: null != (n = e.function.arguments) ? n : ""
                        },
                        hasFinished: !1
                      };
                      const a = u[d];
                      null != (null == (s = a.function) ? void 0 : s.name) && null != (null == (o = a.function) ? void 0 : o.arguments) && (a.function.arguments.length > 0 && t.enqueue({
                        type: "tool-call-delta",
                        toolCallType: "function",
                        toolCallId: a.id,
                        toolName: a.function.name,
                        argsTextDelta: a.function.arguments
                      }), (0, c.v0)(a.function.arguments) && (t.enqueue({
                        type: "tool-call",
                        toolCallType: "function",
                        toolCallId: null != (i = a.id) ? i : (0, c.$C)(),
                        toolName: a.function.name,
                        args: a.function.arguments
                      }), a.hasFinished = !0));
                      continue;
                    }
                    const p = u[d];
                    p.hasFinished || (null != (null == (a = e.function) ? void 0 : a.arguments) && (p.function.arguments += null != (v = null == (h = e.function) ? void 0 : h.arguments) ? v : ""), t.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: p.id,
                      toolName: p.function.name,
                      argsTextDelta: null != (S = e.function.arguments) ? S : ""
                    }), null != (null == (k = p.function) ? void 0 : k.name) && null != (null == (I = p.function) ? void 0 : I.arguments) && (0, c.v0)(p.function.arguments) && (t.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: null != (x = p.id) ? x : (0, c.$C)(),
                      toolName: p.function.name,
                      args: p.function.arguments
                    }), p.hasFinished = !0));
                  }
                },
                flush(e) {
                  var t, r;
                  e.enqueue({
                    type: "finish",
                    finishReason: g,
                    logprobs: m,
                    usage: {
                      promptTokens: null != (t = y.promptTokens) ? t : NaN,
                      completionTokens: null != (r = y.completionTokens) ? r : NaN
                    },
                    ...(null != b ? {
                      providerMetadata: b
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
        y = u.Ik({
          prompt_tokens: u.ai().nullish(),
          completion_tokens: u.ai().nullish(),
          prompt_tokens_details: u.Ik({
            cached_tokens: u.ai().nullish()
          }).nullish(),
          completion_tokens_details: u.Ik({
            reasoning_tokens: u.ai().nullish(),
            accepted_prediction_tokens: u.ai().nullish(),
            rejected_prediction_tokens: u.ai().nullish()
          }).nullish()
        }).nullish(),
        w = u.Ik({
          id: u.Yj().nullish(),
          created: u.ai().nullish(),
          model: u.Yj().nullish(),
          choices: u.YO(u.Ik({
            message: u.Ik({
              role: u.eu("assistant").nullish(),
              content: u.Yj().nullish(),
              function_call: u.Ik({
                arguments: u.Yj(),
                name: u.Yj()
              }).nullish(),
              tool_calls: u.YO(u.Ik({
                id: u.Yj().nullish(),
                type: u.eu("function"),
                function: u.Ik({
                  name: u.Yj(),
                  arguments: u.Yj()
                })
              })).nullish()
            }),
            index: u.ai(),
            logprobs: u.Ik({
              content: u.YO(u.Ik({
                token: u.Yj(),
                logprob: u.ai(),
                top_logprobs: u.YO(u.Ik({
                  token: u.Yj(),
                  logprob: u.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: u.Yj().nullish()
          })),
          usage: y
        }),
        v = u.KC([u.Ik({
          id: u.Yj().nullish(),
          created: u.ai().nullish(),
          model: u.Yj().nullish(),
          choices: u.YO(u.Ik({
            delta: u.Ik({
              role: u.k5(["assistant"]).nullish(),
              content: u.Yj().nullish(),
              function_call: u.Ik({
                name: u.Yj().optional(),
                arguments: u.Yj().optional()
              }).nullish(),
              tool_calls: u.YO(u.Ik({
                index: u.ai(),
                id: u.Yj().nullish(),
                type: u.eu("function").nullish(),
                function: u.Ik({
                  name: u.Yj().nullish(),
                  arguments: u.Yj().nullish()
                })
              })).nullish()
            }).nullish(),
            logprobs: u.Ik({
              content: u.YO(u.Ik({
                token: u.Yj(),
                logprob: u.ai(),
                top_logprobs: u.YO(u.Ik({
                  token: u.Yj(),
                  logprob: u.ai()
                }))
              })).nullable()
            }).nullish(),
            finish_reason: u.Yj().nullish(),
            index: u.ai()
          })),
          usage: y
        }), m]);
      function _(e) {
        return e.startsWith("o");
      }
      function b(e) {
        var t, r;
        return _(e) ? null != (r = null == (t = S[e]) ? void 0 : t.systemMessageMode) ? r : "developer" : "system";
      }
      var S = {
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
      function k(e) {
        return null == e ? void 0 : e.tokens.map((t, r) => ({
          token: t,
          logprob: e.token_logprobs[r],
          topLogprobs: e.top_logprobs ? Object.entries(e.top_logprobs[r]).map(([e, t]) => ({
            token: e,
            logprob: t
          })) : []
        }));
      }