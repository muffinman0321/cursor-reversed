OpenAIResponsesLanguageModel = class {
      constructor(modelId, config2) {
        this.specificationVersion = "v1";
        this.defaultObjectGenerationMode = "json";
        this.supportsStructuredOutputs = true;
        this.modelId = modelId;
        this.config = config2;
      }
      get provider() {
        return this.config.provider;
      }
      getArgs({
        mode,
        maxTokens,
        temperature,
        stopSequences,
        topP,
        topK,
        presencePenalty,
        frequencyPenalty,
        seed,
        prompt,
        providerMetadata,
        responseFormat
      }) {
        var _a18, _b2, _c;
        const warnings = [];
        const modelConfig = getResponsesModelConfig(this.modelId);
        const type2 = mode.type;
        if (topK != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "topK"
          });
        }
        if (seed != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "seed"
          });
        }
        if (presencePenalty != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "presencePenalty"
          });
        }
        if (frequencyPenalty != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "frequencyPenalty"
          });
        }
        if (stopSequences != null) {
          warnings.push({
            type: "unsupported-setting",
            setting: "stopSequences"
          });
        }
        const {
          messages,
          warnings: messageWarnings
        } = convertToOpenAIResponsesMessages({
          prompt,
          systemMessageMode: modelConfig.systemMessageMode
        });
        warnings.push(...messageWarnings);
        const openaiOptions = parseProviderOptions({
          provider: "openai",
          providerOptions: providerMetadata,
          schema: openaiResponsesProviderOptionsSchema
        });
        const isStrict = (_a18 = openaiOptions == null ? void 0 : openaiOptions.strictSchemas) != null ? _a18 : true;
        const baseArgs = {
          model: this.modelId,
          input: messages,
          temperature,
          top_p: topP,
          max_output_tokens: maxTokens,
          ...((responseFormat == null ? void 0 : responseFormat.type) === "json" && {
            text: {
              format: responseFormat.schema != null ? {
                type: "json_schema",
                strict: isStrict,
                name: (_b2 = responseFormat.name) != null ? _b2 : "response",
                description: responseFormat.description,
                schema: responseFormat.schema
              } : {
                type: "json_object"
              }
            }
          }),
          metadata: openaiOptions == null ? void 0 : openaiOptions.metadata,
          parallel_tool_calls: openaiOptions == null ? void 0 : openaiOptions.parallelToolCalls,
          previous_response_id: openaiOptions == null ? void 0 : openaiOptions.previousResponseId,
          store: openaiOptions == null ? void 0 : openaiOptions.store,
          user: openaiOptions == null ? void 0 : openaiOptions.user,
          instructions: openaiOptions == null ? void 0 : openaiOptions.instructions,
          ...(modelConfig.isReasoningModel && ((openaiOptions == null ? void 0 : openaiOptions.reasoningEffort) != null || (openaiOptions == null ? void 0 : openaiOptions.reasoningSummary) != null) && {
            reasoning: {
              ...((openaiOptions == null ? void 0 : openaiOptions.reasoningEffort) != null && {
                effort: openaiOptions.reasoningEffort
              }),
              ...((openaiOptions == null ? void 0 : openaiOptions.reasoningSummary) != null && {
                summary: openaiOptions.reasoningSummary
              })
            }
          }),
          ...(modelConfig.requiredAutoTruncation && {
            truncation: "auto"
          })
        };
        if (modelConfig.isReasoningModel) {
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
        }
        switch (type2) {
          case "regular":
            {
              const {
                tools,
                tool_choice,
                toolWarnings
              } = prepareResponsesTools({
                mode,
                strict: isStrict
              });
              return {
                args: {
                  ...baseArgs,
                  tools,
                  tool_choice
                },
                warnings: [...warnings, ...toolWarnings]
              };
            }
          case "object-json":
            {
              return {
                args: {
                  ...baseArgs,
                  text: {
                    format: mode.schema != null ? {
                      type: "json_schema",
                      strict: isStrict,
                      name: (_c = mode.name) != null ? _c : "response",
                      description: mode.description,
                      schema: mode.schema
                    } : {
                      type: "json_object"
                    }
                  }
                },
                warnings
              };
            }
          case "object-tool":
            {
              return {
                args: {
                  ...baseArgs,
                  tool_choice: {
                    type: "function",
                    name: mode.tool.name
                  },
                  tools: [{
                    type: "function",
                    name: mode.tool.name,
                    description: mode.tool.description,
                    parameters: mode.tool.parameters,
                    strict: isStrict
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
        var _a18, _b2, _c, _d, _e2, _f, _g;
        const {
          args: body,
          warnings
        } = this.getArgs(options2);
        const url2 = this.config.url({
          path: "/responses",
          modelId: this.modelId
        });
        const {
          responseHeaders,
          value: response,
          rawValue: rawResponse
        } = await postJsonToApi({
          url: url2,
          headers: combineHeaders(this.config.headers(), options2.headers),
          body,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createJsonResponseHandler(external_exports.object({
            id: external_exports.string(),
            created_at: external_exports.number(),
            error: external_exports.object({
              message: external_exports.string(),
              code: external_exports.string()
            }).nullish(),
            model: external_exports.string(),
            output: external_exports.array(external_exports.discriminatedUnion("type", [external_exports.object({
              type: external_exports.literal("message"),
              role: external_exports.literal("assistant"),
              content: external_exports.array(external_exports.object({
                type: external_exports.literal("output_text"),
                text: external_exports.string(),
                annotations: external_exports.array(external_exports.object({
                  type: external_exports.literal("url_citation"),
                  start_index: external_exports.number(),
                  end_index: external_exports.number(),
                  url: external_exports.string(),
                  title: external_exports.string()
                }))
              }))
            }), external_exports.object({
              type: external_exports.literal("function_call"),
              call_id: external_exports.string(),
              name: external_exports.string(),
              arguments: external_exports.string()
            }), external_exports.object({
              type: external_exports.literal("web_search_call")
            }), external_exports.object({
              type: external_exports.literal("computer_call")
            }), external_exports.object({
              type: external_exports.literal("reasoning"),
              summary: external_exports.array(external_exports.object({
                type: external_exports.literal("summary_text"),
                text: external_exports.string()
              }))
            })])),
            incomplete_details: external_exports.object({
              reason: external_exports.string()
            }).nullable(),
            usage: usageSchema
          })),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        if (response.error) {
          throw new APICallError({
            message: response.error.message,
            url: url2,
            requestBodyValues: body,
            statusCode: 400,
            responseHeaders,
            responseBody: rawResponse,
            isRetryable: false
          });
        }
        const outputTextElements = response.output.filter(output => output.type === "message").flatMap(output => output.content).filter(content => content.type === "output_text");
        const toolCalls = response.output.filter(output => output.type === "function_call").map(output => ({
          toolCallType: "function",
          toolCallId: output.call_id,
          toolName: output.name,
          args: output.arguments
        }));
        const reasoningSummary = (_b2 = (_a18 = response.output.find(item => item.type === "reasoning")) == null ? void 0 : _a18.summary) != null ? _b2 : null;
        return {
          text: outputTextElements.map(content => content.text).join("\n"),
          sources: outputTextElements.flatMap(content => content.annotations.map(annotation => {
            var _a24, _b22, _c2;
            return {
              sourceType: "url",
              id: (_c2 = (_b22 = (_a24 = this.config).generateId) == null ? void 0 : _b22.call(_a24)) != null ? _c2 : generateId(),
              url: annotation.url,
              title: annotation.title
            };
          })),
          finishReason: mapOpenAIResponseFinishReason({
            finishReason: (_c = response.incomplete_details) == null ? void 0 : _c.reason,
            hasToolCalls: toolCalls.length > 0
          }),
          toolCalls: toolCalls.length > 0 ? toolCalls : void 0,
          reasoning: reasoningSummary ? reasoningSummary.map(summary => ({
            type: "text",
            text: summary.text
          })) : void 0,
          usage: {
            promptTokens: response.usage.input_tokens,
            completionTokens: response.usage.output_tokens
          },
          rawCall: {
            rawPrompt: void 0,
            rawSettings: {}
          },
          rawResponse: {
            headers: responseHeaders,
            body: rawResponse
          },
          request: {},
          response: {
            id: response.id,
            timestamp: new Date(response.created_at * 1e3),
            modelId: response.model
          },
          providerMetadata: {
            openai: {
              responseId: response.id,
              cachedPromptTokens: (_e2 = (_d = response.usage.input_tokens_details) == null ? void 0 : _d.cached_tokens) != null ? _e2 : null,
              reasoningTokens: (_g = (_f = response.usage.output_tokens_details) == null ? void 0 : _f.reasoning_tokens) != null ? _g : null
            }
          },
          warnings
        };
      }
      async doStream(options2) {
        const {
          args: body,
          warnings
        } = this.getArgs(options2);
        const {
          responseHeaders,
          value: response
        } = await postJsonToApi({
          url: this.config.url({
            path: "/responses",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body: {
            ...body,
            stream: true
          },
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createEventSourceResponseHandler(openaiResponsesChunkSchema),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        const self2 = this;
        let finishReason = "unknown";
        let promptTokens = NaN;
        let completionTokens = NaN;
        let cachedPromptTokens = null;
        let reasoningTokens = null;
        let responseId = null;
        const ongoingToolCalls = {};
        let hasToolCalls = false;
        const getToolCallArgsTextDelta = (toolCall, delta) => {
          if (delta.length === 0) {
            return "";
          }
          if (toolCall.argsText.length === 0) {
            return delta;
          }
          if (delta.startsWith(toolCall.argsText)) {
            return delta.slice(toolCall.argsText.length);
          }
          return delta;
        };
        const getCompletedToolCallArgsText = (toolCall, argumentsText) => {
          if (toolCall.argsText.length === 0 || argumentsText === toolCall.argsText) {
            return argumentsText;
          }
          if (argumentsText.startsWith(toolCall.argsText)) {
            const suffix = argumentsText.slice(toolCall.argsText.length);
            if (suffix.length === 0 || toolCall.argsText.endsWith(suffix)) {
              return toolCall.argsText;
            }
          }
          return argumentsText;
        };
        return {
          stream: response.pipeThrough(new TransformStream({
            transform(chunk, controller) {
              var _a18, _b2, _c, _d, _e2, _f, _g, _h;
              if (!chunk.success) {
                finishReason = "error";
                controller.enqueue({
                  type: "error",
                  error: chunk.error
                });
                return;
              }
              if (self2.config.onResponseEvent != null) {
                self2.config.onResponseEvent(chunk.rawValue);
              }
              const value = chunk.value;
              if (isResponseOutputItemAddedChunk(value)) {
                if (value.item.type === "function_call") {
                  ongoingToolCalls[value.output_index] = {
                    toolName: value.item.name,
                    toolCallId: value.item.call_id,
                    argsText: value.item.arguments
                  };
                  if (value.item.arguments.length > 0) {
                    controller.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: value.item.call_id,
                      toolName: value.item.name,
                      argsTextDelta: value.item.arguments
                    });
                  }
                }
              } else if (isResponseFunctionCallArgumentsDeltaChunk(value)) {
                const toolCall = ongoingToolCalls[value.output_index];
                if (toolCall != null) {
                  const argsTextDelta = getToolCallArgsTextDelta(toolCall, value.delta);
                  toolCall.argsText += argsTextDelta;
                  if (argsTextDelta.length > 0) {
                    controller.enqueue({
                      type: "tool-call-delta",
                      toolCallType: "function",
                      toolCallId: toolCall.toolCallId,
                      toolName: toolCall.toolName,
                      argsTextDelta
                    });
                  }
                }
              } else if (isResponseCreatedChunk(value)) {
                responseId = value.response.id;
                controller.enqueue({
                  type: "response-metadata",
                  id: value.response.id,
                  timestamp: new Date(value.response.created_at * 1e3),
                  modelId: value.response.model
                });
              } else if (isTextDeltaChunk(value)) {
                controller.enqueue({
                  type: "text-delta",
                  textDelta: value.delta
                });
              } else if (isResponseReasoningSummaryTextDeltaChunk(value)) {
                controller.enqueue({
                  type: "reasoning",
                  textDelta: value.delta
                });
              } else if (isResponseOutputItemDoneChunk(value) && value.item.type === "function_call") {
                const toolCall = ongoingToolCalls[value.output_index];
                ongoingToolCalls[value.output_index] = void 0;
                hasToolCalls = true;
                controller.enqueue({
                  type: "tool-call",
                  toolCallType: "function",
                  toolCallId: value.item.call_id,
                  toolName: value.item.name,
                  args: toolCall != null ? getCompletedToolCallArgsText(toolCall, value.item.arguments) : value.item.arguments
                });
              } else if (isResponseFinishedChunk(value)) {
                finishReason = mapOpenAIResponseFinishReason({
                  finishReason: (_a18 = value.response.incomplete_details) == null ? void 0 : _a18.reason,
                  hasToolCalls
                });
                promptTokens = value.response.usage.input_tokens;
                completionTokens = value.response.usage.output_tokens;
                cachedPromptTokens = (_c = (_b2 = value.response.usage.input_tokens_details) == null ? void 0 : _b2.cached_tokens) != null ? _c : cachedPromptTokens;
                reasoningTokens = (_e2 = (_d = value.response.usage.output_tokens_details) == null ? void 0 : _d.reasoning_tokens) != null ? _e2 : reasoningTokens;
              } else if (isResponseAnnotationAddedChunk(value)) {
                controller.enqueue({
                  type: "source",
                  source: {
                    sourceType: "url",
                    id: (_h = (_g = (_f = self2.config).generateId) == null ? void 0 : _g.call(_f)) != null ? _h : generateId(),
                    url: value.annotation.url,
                    title: value.annotation.title
                  }
                });
              } else if (isErrorChunk(value)) {
                controller.enqueue({
                  type: "error",
                  error: value
                });
              }
            },
            flush(controller) {
              controller.enqueue({
                type: "finish",
                finishReason,
                usage: {
                  promptTokens,
                  completionTokens
                },
                ...((cachedPromptTokens != null || reasoningTokens != null) && {
                  providerMetadata: {
                    openai: {
                      responseId,
                      cachedPromptTokens,
                      reasoningTokens
                    }
                  }
                })
              });
            }
          })),
          rawCall: {
            rawPrompt: void 0,
            rawSettings: {}
          },
          rawResponse: {
            headers: responseHeaders
          },
          request: {},
          warnings
        };
      }
    };
    usageSchema = external_exports.object({
      input_tokens: external_exports.number(),
      input_tokens_details: external_exports.object({
        cached_tokens: external_exports.number().nullish()
      }).nullish(),
      output_tokens: external_exports.number(),
      output_tokens_details: external_exports.object({
        reasoning_tokens: external_exports.number().nullish()
      }).nullish()
    });
    textDeltaChunkSchema = external_exports.object({
      type: external_exports.literal("response.output_text.delta"),
      delta: external_exports.string()
    });
    responseFinishedChunkSchema = external_exports.object({
      type: external_exports.enum(["response.completed", "response.incomplete"]),
      response: external_exports.object({
        incomplete_details: external_exports.object({
          reason: external_exports.string()
        }).nullish(),
        usage: usageSchema
      })
    });
    responseCreatedChunkSchema = external_exports.object({
      type: external_exports.literal("response.created"),
      response: external_exports.object({
        id: external_exports.string(),
        created_at: external_exports.number(),
        model: external_exports.string()
      })
    });
    responseOutputItemDoneSchema = external_exports.object({
      type: external_exports.literal("response.output_item.done"),
      output_index: external_exports.number(),
      item: external_exports.discriminatedUnion("type", [external_exports.object({
        type: external_exports.literal("message")
      }), external_exports.object({
        type: external_exports.literal("function_call"),
        id: external_exports.string(),
        call_id: external_exports.string(),
        name: external_exports.string(),
        arguments: external_exports.string(),
        status: external_exports.literal("completed")
      })])
    });
    responseFunctionCallArgumentsDeltaSchema = external_exports.object({
      type: external_exports.literal("response.function_call_arguments.delta"),
      item_id: external_exports.string(),
      output_index: external_exports.number(),
      delta: external_exports.string()
    });
    responseOutputItemAddedSchema = external_exports.object({
      type: external_exports.literal("response.output_item.added"),
      output_index: external_exports.number(),
      item: external_exports.discriminatedUnion("type", [external_exports.object({
        type: external_exports.literal("message")
      }), external_exports.object({
        type: external_exports.literal("function_call"),
        id: external_exports.string(),
        call_id: external_exports.string(),
        name: external_exports.string(),
        arguments: external_exports.string()
      })])
    });
    responseAnnotationAddedSchema = external_exports.object({
      type: external_exports.literal("response.output_text.annotation.added"),
      annotation: external_exports.object({
        type: external_exports.literal("url_citation"),
        url: external_exports.string(),
        title: external_exports.string()
      })
    });
    responseReasoningSummaryTextDeltaSchema = external_exports.object({
      type: external_exports.literal("response.reasoning_summary_text.delta"),
      item_id: external_exports.string(),
      output_index: external_exports.number(),
      summary_index: external_exports.number(),
      delta: external_exports.string()
    });
    errorChunkSchema = external_exports.object({
      type: external_exports.literal("error"),
      code: external_exports.string(),
      message: external_exports.string(),
      param: external_exports.string().nullish(),
      sequence_number: external_exports.number()
    });
    openaiResponsesChunkSchema = external_exports.union([textDeltaChunkSchema, responseFinishedChunkSchema, responseCreatedChunkSchema, responseOutputItemDoneSchema, responseFunctionCallArgumentsDeltaSchema, responseOutputItemAddedSchema, responseAnnotationAddedSchema, responseReasoningSummaryTextDeltaSchema, errorChunkSchema, external_exports.object({
      type: external_exports.string()
    }).passthrough()]);
    openaiResponsesProviderOptionsSchema = external_exports.object({
      metadata: external_exports.any().nullish(),
      parallelToolCalls: external_exports.boolean().nullish(),
      previousResponseId: external_exports.string().nullish(),
      store: external_exports.boolean().nullish(),
      user: external_exports.string().nullish(),
      reasoningEffort: external_exports.string().nullish(),
      strictSchemas: external_exports.boolean().nullish(),
      instructions: external_exports.string().nullish(),
      reasoningSummary: external_exports.string().nullish()
    });
    WebSearchPreviewParameters = external_exports.object({});
    openaiTools = {
      webSearchPreview: webSearchPreviewTool
    };
    OpenAIProviderOptionsSchema = external_exports.object({
      instructions: external_exports.string().nullish(),
      speed: external_exports.number().min(.25).max(4).default(1).nullish()
    });
    OpenAISpeechModel = class {
      constructor(modelId, config2) {
        this.modelId = modelId;
        this.config = config2;
        this.specificationVersion = "v1";
      }
      get provider() {
        return this.config.provider;
      }
      getArgs({
        text: text4,
        voice = "alloy",
        outputFormat = "mp3",
        speed,
        instructions,
        providerOptions
      }) {
        const warnings = [];
        const openAIOptions = parseProviderOptions({
          provider: "openai",
          providerOptions,
          schema: OpenAIProviderOptionsSchema
        });
        const requestBody = {
          model: this.modelId,
          input: text4,
          voice,
          response_format: "mp3",
          speed,
          instructions
        };
        if (outputFormat) {
          if (["mp3", "opus", "aac", "flac", "wav", "pcm"].includes(outputFormat)) {
            requestBody.response_format = outputFormat;
          } else {
            warnings.push({
              type: "unsupported-setting",
              setting: "outputFormat",
              details: `Unsupported output format: ${outputFormat}. Using mp3 instead.`
            });
          }
        }
        if (openAIOptions) {
          const speechModelOptions = {};
          for (const key in speechModelOptions) {
            const value = speechModelOptions[key];
            if (value !== void 0) {
              requestBody[key] = value;
            }
          }
        }
        return {
          requestBody,
          warnings
        };
      }
      async doGenerate(options2) {
        var _a18, _b2, _c;
        const currentDate = (_c = (_b2 = (_a18 = this.config._internal) == null ? void 0 : _a18.currentDate) == null ? void 0 : _b2.call(_a18)) != null ? _c : new Date();
        const {
          requestBody,
          warnings
        } = this.getArgs(options2);
        const {
          value: audio,
          responseHeaders,
          rawValue: rawResponse
        } = await postJsonToApi({
          url: this.config.url({
            path: "/audio/speech",
            modelId: this.modelId
          }),
          headers: combineHeaders(this.config.headers(), options2.headers),
          body: requestBody,
          failedResponseHandler: openaiFailedResponseHandler,
          successfulResponseHandler: createBinaryResponseHandler(),
          abortSignal: options2.abortSignal,
          fetch: this.config.fetch
        });
        return {
          audio,
          warnings,
          request: {
            body: JSON.stringify(requestBody)
          },
          response: {
            timestamp: currentDate,
            modelId: this.modelId,
            headers: responseHeaders,
            body: rawResponse
          }
        };
      }
    };
    openai = createOpenAI({
      compatibility: "strict"
    });