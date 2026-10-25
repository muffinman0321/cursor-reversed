init_dist14();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist14();
    init_dist13();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist13();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist14();
    init_zod();
    init_dist14();
    init_zod();
    init_dist13();
    init_dist14();
    init_zod();
    init_dist13();
    init_dist14();
    init_dist13();
    init_zod();
    init_dist14();
    init_zod();
    openaiErrorDataSchema = external_exports.object({
      error: external_exports.object({
        message: external_exports.string(),
        type: external_exports.string().nullish(),
        param: external_exports.any().nullish(),
        code: external_exports.union([external_exports.string(), external_exports.number()]).nullish()
      })
    });
    openaiFailedResponseHandler = createJsonErrorResponseHandler({
      errorSchema: openaiErrorDataSchema,
      errorToMessage: data => data.error.message
    });
    OpenAIChatLanguageModel = class {
      constructor(modelId, settings, config2) {
        this.specificationVersion = "v1";
        this.modelId = modelId;
        this.settings = settings;
        this.config = config2;
      }
      get supportsStructuredOutputs() {
        var _a18;
        return (_a18 = this.settings.structuredOutputs) != null ? _a18 : isReasoningModel(this.modelId);
      }
      get defaultObjectGenerationMode() {
        if (isAudioModel(this.modelId)) {
          return "tool";
        }
        return this.supportsStructuredOutputs ? "json" : "tool";
      }
      get provider() {
        return this.config.provider;
      }
      get supportsImageUrls() {
        return !this.settings.downloadImages;
      }
      getArgs({
        mode,
        prompt,
        maxTokens,
        temperature,
        topP,
        topK,
        frequencyPenalty,
        presencePenalty,
        stopSequences,
        responseFormat,
        seed,
        providerMetadata
      }) {
        var _a18, _b2, _c, _d, _e2, _f, _g, _h;
        const type2 = mode.type;
        const warnings = [];
        if (topK != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "topK"
          });
        }
        if ((responseFormat == null ? void 0 : responseFormat.type) === "json" && responseFormat.schema != null && !this.supportsStructuredOutputs) {
          warnings.push({
            type: "unsupported-setting",
            setting: "responseFormat",
            details: "JSON response format schema is only supported with structuredOutputs"
          });
        }
        const useLegacyFunctionCalling = this.settings.useLegacyFunctionCalling;
        if (useLegacyFunctionCalling && this.settings.parallelToolCalls === true) {
          throw new UnsupportedFunctionalityError({
            functionality: "useLegacyFunctionCalling with parallelToolCalls"
          });
        }
        if (useLegacyFunctionCalling && this.supportsStructuredOutputs) {
          throw new UnsupportedFunctionalityError({
            functionality: "structuredOutputs with useLegacyFunctionCalling"
          });
        }
        const {
          messages,
          warnings: messageWarnings
        } = convertToOpenAIChatMessages({
          prompt,
          useLegacyFunctionCalling,
          systemMessageMode: getSystemMessageMode(this.modelId)
        });
        warnings.push(...messageWarnings);
        const baseArgs = {
          model: this.modelId,
          logit_bias: this.settings.logitBias,
          logprobs: this.settings.logprobs === true || typeof this.settings.logprobs === "number" ? true : void 0,
          top_logprobs: typeof this.settings.logprobs === "number" ? this.settings.logprobs : typeof this.settings.logprobs === "boolean" ? this.settings.logprobs ? 0 : void 0 : void 0,
          user: this.settings.user,
          parallel_tool_calls: this.settings.parallelToolCalls,
          max_tokens: maxTokens,
          temperature,
          top_p: topP,
          frequency_penalty: frequencyPenalty,
          presence_penalty: presencePenalty,
          response_format: (responseFormat == null ? void 0 : responseFormat.type) === "json" ? this.supportsStructuredOutputs && responseFormat.schema != null ? {
            type: "json_schema",
            json_schema: {
              schema: responseFormat.schema,
              strict: true,
              name: (_a18 = responseFormat.name) != null ? _a18 : "response",
              description: responseFormat.description
            }
          } : {
            type: "json_object"
          } : void 0,
          stop: stopSequences,
          seed,
          max_completion_tokens: (_b2 = providerMetadata == null ? void 0 : providerMetadata.openai) == null ? void 0 : _b2.maxCompletionTokens,
          store: (_c = providerMetadata == null ? void 0 : providerMetadata.openai) == null ? void 0 : _c.store,
          metadata: (_d = providerMetadata == null ? void 0 : providerMetadata.openai) == null ? void 0 : _d.metadata,
          prediction: (_e2 = providerMetadata == null ? void 0 : providerMetadata.openai) == null ? void 0 : _e2.prediction,
          reasoning_effort: (_g = (_f = providerMetadata == null ? void 0 : providerMetadata.openai) == null ? void 0 : _f.reasoningEffort) != null ? _g : this.settings.reasoningEffort,
          messages
        };
        if (isReasoningModel(this.modelId)) {
          if (baseArgs.temperature != null) {
            baseArgs.temperature = void 0;
            warnings.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for reasoning models"
            });
          }
          if (baseArgs.top_p != null) {
            baseArgs.top_p = void 0;
            warnings.push({
              type: "unsupported-setting",
              setting: "topP",
              details: "topP is not supported for reasoning models"
            });
          }
          if (baseArgs.frequency_penalty != null) {
            baseArgs.frequency_penalty = void 0;
            warnings.push({
              type: "unsupported-setting",
              setting: "frequencyPenalty",
              details: "frequencyPenalty is not supported for reasoning models"
            });
          }
          if (baseArgs.presence_penalty != null) {
            baseArgs.presence_penalty = void 0;
            warnings.push({
              type: "unsupported-setting",
              setting: "presencePenalty",
              details: "presencePenalty is not supported for reasoning models"
            });
          }
          if (baseArgs.logit_bias != null) {
            baseArgs.logit_bias = void 0;
            warnings.push({
              type: "other",
              message: "logitBias is not supported for reasoning models"
            });
          }
          if (baseArgs.logprobs != null) {
            baseArgs.logprobs = void 0;
            warnings.push({
              type: "other",
              message: "logprobs is not supported for reasoning models"
            });
          }
          if (baseArgs.top_logprobs != null) {
            baseArgs.top_logprobs = void 0;
            warnings.push({
              type: "other",
              message: "topLogprobs is not supported for reasoning models"
            });
          }
          if (baseArgs.max_tokens != null) {
            if (baseArgs.max_completion_tokens == null) {
              baseArgs.max_completion_tokens = baseArgs.max_tokens;
            }
            baseArgs.max_tokens = void 0;
          }
        } else if (this.modelId.startsWith("gpt-4o-search-preview") || this.modelId.startsWith("gpt-4o-mini-search-preview")) {
          if (baseArgs.temperature != null) {
            baseArgs.temperature = void 0;
            warnings.push({
              type: "unsupported-setting",
              setting: "temperature",
              details: "temperature is not supported for the search preview models and has been removed."
            });
          }
        }
        switch (type2) {
          case "regular":
            {
              const {
                tools,
                tool_choice,
                functions,
                function_call,
                toolWarnings
              } = prepareTools({
                mode,
                useLegacyFunctionCalling,
                structuredOutputs: this.supportsStructuredOutputs
              });
              return {
                args: {
                  ...baseArgs,
                  tools,
                  tool_choice,
                  functions,
                  function_call
                },
                warnings: [...warnings, ...toolWarnings]
              };
            }
          case "object-json":
            {
              return {
                args: {
                  ...baseArgs,
                  response_format: this.supportsStructuredOutputs && mode.schema != null ? {
                    type: "json_schema",
                    json_schema: {
                      schema: mode.schema,
                      strict: true,
                      name: (_h = mode.name) != null ? _h : "response",
                      description: mode.description
                    }
                  } : {
                    type: "json_object"
                  }
                },
                warnings
              };
            }
          case "object-tool":
            {
              return {
                args: useLegacyFunctionCalling ? {
                  ...baseArgs,
                  function_call: {
                    name: mode.tool.name
                  },
                  functions: [{
                    name: mode.tool.name,
                    description: mode.tool.description,
                    parameters: mode.tool.parameters
                  }]
                } : {
                  ...baseArgs,
                  tool_choice: {
                    type: "function",
                    function: {
                      name: mode.tool.name
                    }
                  },
                  tools: [{
                    type: "function",
                    function: {
                      name: mode.tool.name,
                      description: mode.tool.description,
                      parameters: mode.tool.parameters,
                      strict: this.supportsStructuredOutputs ? true : void 0
                    }
                  }]
                },
                warnings
              };
            }
          default:
            {
              const _exhaustiveCheck = type2;
              throw new Error(`Unsupported type: ${_exhaustiveCheck}`);
            }
        }
      }
      async doGenerate(options2) {
        var _a18, _b2, _c, _d, _e2, _f, _g, _h;
        const {
          args: body,
          warnings
        } = this.getArgs(options2);
        const {
          responseHeaders,
          value: response,
          rawValue: rawResponse
        } = await postJsonToApi({
          url: this.config.url({
            path: "/chat/completions",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(openaiChatResponseSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const {
          messages: rawPrompt,
          ...rawSettings
        } = body;
        const choice = response.choices[0];
        const completionTokenDetails = (_a18 = response.usage) == null ? void 0 : _a18.completion_tokens_details;
        const promptTokenDetails = (_b2 = response.usage) == null ? void 0 : _b2.prompt_tokens_details;
        const providerMetadata = {
          openai: {}
        };
        if ((completionTokenDetails == null ? void 0 : completionTokenDetails.reasoning_tokens) != null) {
          providerMetadata.openai.reasoningTokens = completionTokenDetails == null ? void 0 : completionTokenDetails.reasoning_tokens;
        }
        if ((completionTokenDetails == null ? void 0 : completionTokenDetails.accepted_prediction_tokens) != null) {
          providerMetadata.openai.acceptedPredictionTokens = completionTokenDetails == null ? void 0 : completionTokenDetails.accepted_prediction_tokens;
        }
        if ((completionTokenDetails == null ? void 0 : completionTokenDetails.rejected_prediction_tokens) != null) {
          providerMetadata.openai.rejectedPredictionTokens = completionTokenDetails == null ? void 0 : completionTokenDetails.rejected_prediction_tokens;
        }
        if ((promptTokenDetails == null ? void 0 : promptTokenDetails.cached_tokens) != null) {
          providerMetadata.openai.cachedPromptTokens = promptTokenDetails == null ? void 0 : promptTokenDetails.cached_tokens;
        }
        return {
          text: (_c = choice.message.content) != null ? _c : void 0,
          toolCalls: this.settings.useLegacyFunctionCalling && choice.message.function_call ? [{
            toolCallType: "function",
            toolCallId: generateId(),
            toolName: choice.message.function_call.name,
            args: choice.message.function_call.arguments
          }] : (_d = choice.message.tool_calls) == null ? void 0 : _d.map(toolCall => {
            var _a24;
            return {
              toolCallType: "function",
              toolCallId: (_a24 = toolCall.id) != null ? _a24 : generateId(),
              toolName: toolCall.function.name,
              args: toolCall.function.arguments
            };
          }),
          finishReason: mapOpenAIFinishReason(choice.finish_reason),
          usage: {
            promptTokens: (_f = (_e2 = response.usage) == null ? void 0 : _e2.prompt_tokens) != null ? _f : NaN,
            completionTokens: (_h = (_g = response.usage) == null ? void 0 : _g.completion_tokens) != null ? _h : NaN
          },
          rawCall: {
            rawPrompt,
            rawSettings
          },
          rawResponse: {
            headers: responseHeaders,
            body: rawResponse
          },
          request: {},
          response: getResponseMetadata(response),
          warnings,
          logprobs: mapOpenAIChatLogProbsOutput(choice.logprobs),
          providerMetadata
        };
      }
      async doStream(options2) {
        if (this.settings.simulateStreaming) {
          const result = await this.doGenerate(options2);
          const simulatedStream = new ReadableStream({
            start(controller) {
              controller.enqueue({
                type: "response-metadata",
                ...result.response
              });
              if (result.text) {
                controller.enqueue({
                  type: "text-delta",
                  textDelta: result.text
                });
              }
              if (result.toolCalls) {
                for (const toolCall of result.toolCalls) {
                  controller.enqueue({
                    type: "tool-call-delta",
                    toolCallType: "function",
                    toolCallId: toolCall.toolCallId,
                    toolName: toolCall.toolName,
                    argsTextDelta: toolCall.args
                  });
                  controller.enqueue({
                    type: "tool-call",
                    ...toolCall
                  });
                }
              }
              controller.enqueue({
                type: "finish",
                finishReason: result.finishReason,
                usage: result.usage,
                logprobs: result.logprobs,
                providerMetadata: result.providerMetadata
              });
              controller.close();
            }
          });
          return {
            stream: simulatedStream,
            rawCall: result.rawCall,
            rawResponse: result.rawResponse,
            warnings: result.warnings
          };
        }
        const {
          args,
          warnings
        } = this.getArgs(options2);
        const body = {
          ...args,
          stream: true,
          stream_options: this.config.compatibility === "strict" ? {
            include_usage: true
          } : void 0
        };
        const {
          responseHeaders,
          value: response
        } = await postJsonToApi({
          url: this.config.url({
            path: "/chat/completions",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createEventSourceResponseHandler(openaiChatChunkSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const {
          messages: rawPrompt,
          ...rawSettings
        } = args;
        const toolCalls = [];
        let finishReason = "unknown";
        let usage = {
          promptTokens: void 0,
          completionTokens: void 0
        };
        let logprobs;
        let isFirstChunk = true;
        const {
          useLegacyFunctionCalling
        } = this.settings;
        const providerMetadata = {
          openai: {}
        };
        return {
          stream: response.pipeThrough(new TransformStream({
            transform(chunk, controller) {
              var _a18, _b2, _c, _d, _e2, _f, _g, _h, _i2, _j, _k, _l;
              if (!chunk.success) {
                finishReason = "error";
                controller.enqueue({
                  type: "error",
                  error: chunk.error
                });
                return;
              }
              const value = chunk.value;
              if ("error" in value) {
                finishReason = "error";
                controller.enqueue({
                  type: "error",
                  error: value.error
                });
                return;
              }
              if (isFirstChunk) {
                isFirstChunk = false;
                controller.enqueue({
                  type: "response-metadata",
                  ...getResponseMetadata(value)
                });
              }
              if (value.usage != null) {
                const {
                  prompt_tokens,
                  completion_tokens,
                  prompt_tokens_details,
                  completion_tokens_details
                } = value.usage;
                usage = {
                  promptTokens: prompt_tokens != null ? prompt_tokens : void 0,
                  completionTokens: completion_tokens != null ? completion_tokens : void 0
                };
                if ((completion_tokens_details == null ? void 0 : completion_tokens_details.reasoning_tokens) != null) {
                  providerMetadata.openai.reasoningTokens = completion_tokens_details == null ? void 0 : completion_tokens_details.reasoning_tokens;
                }
                if ((completion_tokens_details == null ? void 0 : completion_tokens_details.accepted_prediction_tokens) != null) {
                  providerMetadata.openai.acceptedPredictionTokens = completion_tokens_details == null ? void 0 : completion_tokens_details.accepted_prediction_tokens;
                }
                if ((completion_tokens_details == null ? void 0 : completion_tokens_details.rejected_prediction_tokens) != null) {
                  providerMetadata.openai.rejectedPredictionTokens = completion_tokens_details == null ? void 0 : completion_tokens_details.rejected_prediction_tokens;
                }
                if ((prompt_tokens_details == null ? void 0 : prompt_tokens_details.cached_tokens) != null) {
                  providerMetadata.openai.cachedPromptTokens = prompt_tokens_details == null ? void 0 : prompt_tokens_details.cached_tokens;
                }
              }
              const choice = value.choices[0];
              if ((choice == null ? void 0 : choice.finish_reason) != null) {
                finishReason = mapOpenAIFinishReason(choice.finish_reason);
              }
              if ((choice == null ? void 0 : choice.delta) == null) {
                return;
              }
              const delta = choice.delta;
              if (delta.content != null) {
                controller.enqueue({
                  type: "text-delta",
                  textDelta: delta.content
                });
              }
              const mappedLogprobs = mapOpenAIChatLogProbsOutput(choice == null ? void 0 : choice.logprobs);
              if (mappedLogprobs == null ? void 0 : mappedLogprobs.length) {
                if (logprobs === void 0) logprobs = [];
                logprobs.push(...mappedLogprobs);
              }
              const mappedToolCalls = useLegacyFunctionCalling && delta.function_call != null ? [{
                type: "function",
                id: generateId(),
                function: delta.function_call,
                index: 0
              }] : delta.tool_calls;
              if (mappedToolCalls != null) {
                for (const toolCallDelta of mappedToolCalls) {
                  const index = toolCallDelta.index;
                  if (toolCalls[index] == null) {
                    if (toolCallDelta.type !== "function") {
                      throw new InvalidResponseDataError({
                        data: toolCallDelta,
                        message: `Expected 'function' type.`
                      });
                    }
                    if (toolCallDelta.id == null) {
                      throw new InvalidResponseDataError({
                        data: toolCallDelta,
                        message: `Expected 'id' to be a string.`
                      });
                    }
                    if (((_a18 = toolCallDelta.function) == null ? void 0 : _a18.name) == null) {
                      throw new InvalidResponseDataError({
                        data: toolCallDelta,
                        message: `Expected 'function.name' to be a string.`
                      });
                    }
                    toolCalls[index] = {
                      id: toolCallDelta.id,
                      type: "function",
                      function: {
                        name: toolCallDelta.function.name,
                        arguments: (_b2 = toolCallDelta.function.arguments) != null ? _b2 : ""
                      },
                      hasFinished: false
                    };
                    const toolCall2 = toolCalls[index];
                    if (((_c = toolCall2.function) == null ? void 0 : _c.name) != null && ((_d = toolCall2.function) == null ? void 0 : _d.arguments) != null) {
                      if (toolCall2.function.arguments.length > 0) {
                        controller.enqueue({
                          type: "tool-call-delta",
                          toolCallType: "function",
                          toolCallId: toolCall2.id,
                          toolName: toolCall2.function.name,
                          argsTextDelta: toolCall2.function.arguments
                        });
                      }
                      if (isParsableJson(toolCall2.function.arguments)) {
                        controller.enqueue({
                          type: "tool-call",
                          toolCallType: "function",
                          toolCallId: (_e2 = toolCall2.id) != null ? _e2 : generateId(),
                          toolName: toolCall2.function.name,
                          args: toolCall2.function.arguments
                        });
                        toolCall2.hasFinished = true;
                      }
                    }
                    continue;
                  }
                  const toolCall = toolCalls[index];
                  if (toolCall.hasFinished) {
                    continue;
                  }
                  if (((_f = toolCallDelta.function) == null ? void 0 : _f.arguments) != null) {
                    toolCall.function.arguments += (_h = (_g = toolCallDelta.function) == null ? void 0 : _g.arguments) != null ? _h : "";
                  }
                  controller.enqueue({
                    type: "tool-call-delta",
                    toolCallType: "function",
                    toolCallId: toolCall.id,
                    toolName: toolCall.function.name,
                    argsTextDelta: (_i2 = toolCallDelta.function.arguments) != null ? _i2 : ""
                  });
                  if (((_j = toolCall.function) == null ? void 0 : _j.name) != null && ((_k = toolCall.function) == null ? void 0 : _k.arguments) != null && isParsableJson(toolCall.function.arguments)) {
                    controller.enqueue({
                      type: "tool-call",
                      toolCallType: "function",
                      toolCallId: (_l = toolCall.id) != null ? _l : generateId(),
                      toolName: toolCall.function.name,
                      args: toolCall.function.arguments
                    });
                    toolCall.hasFinished = true;
                  }
                }
              }
            },
            flush(controller) {
              var _a18, _b2;
              controller.enqueue({
                type: "finish",
                finishReason,
                logprobs,
                usage: {
                  promptTokens: (_a18 = usage.promptTokens) != null ? _a18 : NaN,
                  completionTokens: (_b2 = usage.completionTokens) != null ? _b2 : NaN
                },
                ...(providerMetadata != null ? {
                  providerMetadata
                } : {})
              });
            }
          })),
          rawCall: {
            rawPrompt,
            rawSettings
          },
          rawResponse: {
            headers: responseHeaders
          },
          request: {},
          warnings
        };
      }
    };
    openaiTokenUsageSchema = external_exports.object({
      prompt_tokens: external_exports.number().nullish(),
      completion_tokens: external_exports.number().nullish(),
      prompt_tokens_details: external_exports.object({
        cached_tokens: external_exports.number().nullish()
      }).nullish(),
      completion_tokens_details: external_exports.object({
        reasoning_tokens: external_exports.number().nullish(),
        accepted_prediction_tokens: external_exports.number().nullish(),
        rejected_prediction_tokens: external_exports.number().nullish()
      }).nullish()
    }).nullish();
    openaiChatResponseSchema = external_exports.object({
      id: external_exports.string().nullish(),
      created: external_exports.number().nullish(),
      model: external_exports.string().nullish(),
      choices: external_exports.array(external_exports.object({
        message: external_exports.object({
          role: external_exports.literal("assistant").nullish(),
          content: external_exports.string().nullish(),
          function_call: external_exports.object({
            arguments: external_exports.string(),
            name: external_exports.string()
          }).nullish(),
          tool_calls: external_exports.array(external_exports.object({
            id: external_exports.string().nullish(),
            type: external_exports.literal("function"),
            function: external_exports.object({
              name: external_exports.string(),
              arguments: external_exports.string()
            })
          })).nullish()
        }),
        index: external_exports.number(),
        logprobs: external_exports.object({
          content: external_exports.array(external_exports.object({
            token: external_exports.string(),
            logprob: external_exports.number(),
            top_logprobs: external_exports.array(external_exports.object({
              token: external_exports.string(),
              logprob: external_exports.number()
            }))
          })).nullable()
        }).nullish(),
        finish_reason: external_exports.string().nullish()
      })),
      usage: openaiTokenUsageSchema
    });
    openaiChatChunkSchema = external_exports.union([external_exports.object({
      id: external_exports.string().nullish(),
      created: external_exports.number().nullish(),
      model: external_exports.string().nullish(),
      choices: external_exports.array(external_exports.object({
        delta: external_exports.object({
          role: external_exports.enum(["assistant"]).nullish(),
          content: external_exports.string().nullish(),
          function_call: external_exports.object({
            name: external_exports.string().optional(),
            arguments: external_exports.string().optional()
          }).nullish(),
          tool_calls: external_exports.array(external_exports.object({
            index: external_exports.number(),
            id: external_exports.string().nullish(),
            type: external_exports.literal("function").nullish(),
            function: external_exports.object({
              name: external_exports.string().nullish(),
              arguments: external_exports.string().nullish()
            })
          })).nullish()
        }).nullish(),
        logprobs: external_exports.object({
          content: external_exports.array(external_exports.object({
            token: external_exports.string(),
            logprob: external_exports.number(),
            top_logprobs: external_exports.array(external_exports.object({
              token: external_exports.string(),
              logprob: external_exports.number()
            }))
          })).nullable()
        }).nullish(),
        finish_reason: external_exports.string().nullish(),
        index: external_exports.number()
      })),
      usage: openaiTokenUsageSchema
    }), openaiErrorDataSchema]);
    reasoningModels = {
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