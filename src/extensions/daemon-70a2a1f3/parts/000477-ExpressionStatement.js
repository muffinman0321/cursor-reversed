DefaultStreamTextResult = class {
      constructor({
        model,
        telemetry,
        headers,
        settings,
        maxRetries: maxRetriesArg,
        abortSignal,
        system,
        prompt,
        messages,
        tools,
        toolChoice,
        toolCallStreaming,
        transforms,
        activeTools,
        repairToolCall,
        maxSteps,
        output,
        continueSteps,
        providerOptions,
        now: now2,
        currentDate,
        generateId: generateId3,
        generateMessageId,
        onChunk,
        onError,
        onFinish,
        onStepFinish
      }) {
        this.warningsPromise = new DelayedPromise();
        this.usagePromise = new DelayedPromise();
        this.finishReasonPromise = new DelayedPromise();
        this.providerMetadataPromise = new DelayedPromise();
        this.textPromise = new DelayedPromise();
        this.reasoningPromise = new DelayedPromise();
        this.reasoningDetailsPromise = new DelayedPromise();
        this.sourcesPromise = new DelayedPromise();
        this.filesPromise = new DelayedPromise();
        this.toolCallsPromise = new DelayedPromise();
        this.toolResultsPromise = new DelayedPromise();
        this.requestPromise = new DelayedPromise();
        this.responsePromise = new DelayedPromise();
        this.stepsPromise = new DelayedPromise();
        var _a172;
        if (maxSteps < 1) {
          throw new InvalidArgumentError2({
            parameter: "maxSteps",
            value: maxSteps,
            message: "maxSteps must be at least 1"
          });
        }
        this.output = output;
        let recordedStepText = "";
        let recordedContinuationText = "";
        let recordedFullText = "";
        let stepReasoning = [];
        let stepFiles = [];
        let activeReasoningText = void 0;
        let recordedStepSources = [];
        const recordedSources = [];
        const recordedResponse = {
          id: generateId3(),
          timestamp: currentDate(),
          modelId: model.modelId,
          messages: []
        };
        let recordedToolCalls = [];
        let recordedToolResults = [];
        let recordedFinishReason = void 0;
        let recordedUsage = void 0;
        let stepType = "initial";
        const recordedSteps = [];
        let rootSpan;
        const eventProcessor = new TransformStream({
          async transform(chunk, controller) {
            controller.enqueue(chunk);
            const {
              part
            } = chunk;
            if (part.type === "text-delta" || part.type === "reasoning" || part.type === "source" || part.type === "tool-call" || part.type === "tool-result" || part.type === "tool-call-streaming-start" || part.type === "tool-call-delta") {
              await (onChunk == null ? void 0 : onChunk({
                chunk: part
              }));
            }
            if (part.type === "error") {
              await (onError == null ? void 0 : onError({
                error: part.error
              }));
            }
            if (part.type === "text-delta") {
              recordedStepText += part.textDelta;
              recordedContinuationText += part.textDelta;
              recordedFullText += part.textDelta;
            }
            if (part.type === "reasoning") {
              if (activeReasoningText == null) {
                activeReasoningText = {
                  type: "text",
                  text: part.textDelta
                };
                stepReasoning.push(activeReasoningText);
              } else {
                activeReasoningText.text += part.textDelta;
              }
            }
            if (part.type === "reasoning-signature") {
              if (activeReasoningText == null) {
                throw new AISDKError({
                  name: "InvalidStreamPart",
                  message: "reasoning-signature without reasoning"
                });
              }
              activeReasoningText.signature = part.signature;
              activeReasoningText = void 0;
            }
            if (part.type === "redacted-reasoning") {
              stepReasoning.push({
                type: "redacted",
                data: part.data
              });
            }
            if (part.type === "file") {
              stepFiles.push(part);
            }
            if (part.type === "source") {
              recordedSources.push(part.source);
              recordedStepSources.push(part.source);
            }
            if (part.type === "tool-call") {
              recordedToolCalls.push(part);
            }
            if (part.type === "tool-result") {
              recordedToolResults.push(part);
            }
            if (part.type === "step-finish") {
              const stepMessages = toResponseMessages({
                text: recordedContinuationText,
                files: stepFiles,
                reasoning: stepReasoning,
                tools: tools != null ? tools : {},
                toolCalls: recordedToolCalls,
                toolResults: recordedToolResults,
                messageId: part.messageId,
                generateMessageId
              });
              const currentStep = recordedSteps.length;
              let nextStepType = "done";
              if (currentStep + 1 < maxSteps) {
                if (continueSteps && part.finishReason === "length" && recordedToolCalls.length === 0) {
                  nextStepType = "continue";
                } else if (recordedToolCalls.length > 0 && recordedToolResults.length === recordedToolCalls.length) {
                  nextStepType = "tool-result";
                }
              }
              const currentStepResult = {
                stepType,
                text: recordedStepText,
                reasoning: asReasoningText(stepReasoning),
                reasoningDetails: stepReasoning,
                files: stepFiles,
                sources: recordedStepSources,
                toolCalls: recordedToolCalls,
                toolResults: recordedToolResults,
                finishReason: part.finishReason,
                usage: part.usage,
                warnings: part.warnings,
                logprobs: part.logprobs,
                request: part.request,
                response: {
                  ...part.response,
                  messages: [...recordedResponse.messages, ...stepMessages]
                },
                providerMetadata: part.experimental_providerMetadata,
                experimental_providerMetadata: part.experimental_providerMetadata,
                isContinued: part.isContinued
              };
              await (onStepFinish == null ? void 0 : onStepFinish(currentStepResult));
              recordedSteps.push(currentStepResult);
              recordedToolCalls = [];
              recordedToolResults = [];
              recordedStepText = "";
              recordedStepSources = [];
              stepReasoning = [];
              stepFiles = [];
              activeReasoningText = void 0;
              if (nextStepType !== "done") {
                stepType = nextStepType;
              }
              if (nextStepType !== "continue") {
                recordedResponse.messages.push(...stepMessages);
                recordedContinuationText = "";
              }
            }
            if (part.type === "finish") {
              recordedResponse.id = part.response.id;
              recordedResponse.timestamp = part.response.timestamp;
              recordedResponse.modelId = part.response.modelId;
              recordedResponse.headers = part.response.headers;
              recordedUsage = part.usage;
              recordedFinishReason = part.finishReason;
            }
          },
          async flush(controller) {
            var _a18;
            try {
              if (recordedSteps.length === 0) {
                return;
              }
              const lastStep = recordedSteps[recordedSteps.length - 1];
              self2.warningsPromise.resolve(lastStep.warnings);
              self2.requestPromise.resolve(lastStep.request);
              self2.responsePromise.resolve(lastStep.response);
              self2.toolCallsPromise.resolve(lastStep.toolCalls);
              self2.toolResultsPromise.resolve(lastStep.toolResults);
              self2.providerMetadataPromise.resolve(lastStep.experimental_providerMetadata);
              self2.reasoningPromise.resolve(lastStep.reasoning);
              self2.reasoningDetailsPromise.resolve(lastStep.reasoningDetails);
              const finishReason = recordedFinishReason != null ? recordedFinishReason : "unknown";
              const usage = recordedUsage != null ? recordedUsage : {
                completionTokens: NaN,
                promptTokens: NaN,
                totalTokens: NaN
              };
              self2.finishReasonPromise.resolve(finishReason);
              self2.usagePromise.resolve(usage);
              self2.textPromise.resolve(recordedFullText);
              self2.sourcesPromise.resolve(recordedSources);
              self2.filesPromise.resolve(lastStep.files);
              self2.stepsPromise.resolve(recordedSteps);
              await (onFinish == null ? void 0 : onFinish({
                finishReason,
                logprobs: void 0,
                usage,
                text: recordedFullText,
                reasoning: lastStep.reasoning,
                reasoningDetails: lastStep.reasoningDetails,
                files: lastStep.files,
                sources: lastStep.sources,
                toolCalls: lastStep.toolCalls,
                toolResults: lastStep.toolResults,
                request: (_a18 = lastStep.request) != null ? _a18 : {},
                response: lastStep.response,
                warnings: lastStep.warnings,
                providerMetadata: lastStep.providerMetadata,
                experimental_providerMetadata: lastStep.experimental_providerMetadata,
                steps: recordedSteps
              }));
              rootSpan.setAttributes(selectTelemetryAttributes({
                telemetry,
                attributes: {
                  "ai.response.finishReason": finishReason,
                  "ai.response.text": {
                    output: () => recordedFullText
                  },
                  "ai.response.toolCalls": {
                    output: () => {
                      var _a19;
                      return ((_a19 = lastStep.toolCalls) == null ? void 0 : _a19.length) ? JSON.stringify(lastStep.toolCalls) : void 0;
                    }
                  },
                  "ai.usage.promptTokens": usage.promptTokens,
                  "ai.usage.completionTokens": usage.completionTokens,
                  "ai.response.providerMetadata": JSON.stringify(lastStep.providerMetadata)
                }
              }));
            } catch (error3) {
              controller.error(error3);
            } finally {
              rootSpan.end();
            }
          }
        });
        const stitchableStream = createStitchableStream();
        this.addStream = stitchableStream.addStream;
        this.closeStream = stitchableStream.close;
        let stream3 = stitchableStream.stream;
        for (const transform2 of transforms) {
          stream3 = stream3.pipeThrough(transform2({
            tools,
            stopStream() {
              stitchableStream.terminate();
            }
          }));
        }
        this.baseStream = stream3.pipeThrough(createOutputTransformStream(output)).pipeThrough(eventProcessor);
        const {
          maxRetries,
          retry: retry2
        } = prepareRetries({
          maxRetries: maxRetriesArg
        });
        const tracer = getTracer2(telemetry);
        const baseTelemetryAttributes = getBaseTelemetryAttributes({
          model,
          telemetry,
          headers,
          settings: {
            ...settings,
            maxRetries
          }
        });
        const initialPrompt = standardizePrompt({
          prompt: {
            system: (_a172 = output == null ? void 0 : output.injectIntoSystemPrompt({
              system,
              model
            })) != null ? _a172 : system,
            prompt,
            messages
          },
          tools
        });
        const self2 = this;
        recordSpan({
          name: "ai.streamText",
          attributes: selectTelemetryAttributes({
            telemetry,
            attributes: {
              ...assembleOperationName({
                operationId: "ai.streamText",
                telemetry
              }),
              ...baseTelemetryAttributes,
              "ai.prompt": {
                input: () => JSON.stringify({
                  system,
                  prompt,
                  messages
                })
              },
              "ai.settings.maxSteps": maxSteps
            }
          }),
          tracer,
          endWhenDone: false,
          fn: async rootSpanArg => {
            rootSpan = rootSpanArg;
            async function streamStep({
              currentStep,
              responseMessages,
              usage,
              stepType: stepType2,
              previousStepText,
              hasLeadingWhitespace,
              messageId
            }) {
              var _a18;
              const promptFormat = responseMessages.length === 0 ? initialPrompt.type : "messages";
              const stepInputMessages = [...initialPrompt.messages, ...responseMessages];
              const promptMessages = await convertToLanguageModelPrompt({
                prompt: {
                  type: promptFormat,
                  system: initialPrompt.system,
                  messages: stepInputMessages
                },
                modelSupportsImageUrls: model.supportsImageUrls,
                modelSupportsUrl: (_a18 = model.supportsUrl) == null ? void 0 : _a18.bind(model)
              });
              const mode = {
                type: "regular",
                ...prepareToolsAndToolChoice({
                  tools,
                  toolChoice,
                  activeTools
                })
              };
              const {
                result: {
                  stream: stream22,
                  warnings,
                  rawResponse,
                  request: request3
                },
                doStreamSpan,
                startTimestampMs
              } = await retry2(() => recordSpan({
                name: "ai.streamText.doStream",
                attributes: selectTelemetryAttributes({
                  telemetry,
                  attributes: {
                    ...assembleOperationName({
                      operationId: "ai.streamText.doStream",
                      telemetry
                    }),
                    ...baseTelemetryAttributes,
                    "ai.prompt.format": {
                      input: () => promptFormat
                    },
                    "ai.prompt.messages": {
                      input: () => stringifyForTelemetry(promptMessages)
                    },
                    "ai.prompt.tools": {
                      input: () => {
                        var _a19;
                        return (_a19 = mode.tools) == null ? void 0 : _a19.map(tool2 => JSON.stringify(tool2));
                      }
                    },
                    "ai.prompt.toolChoice": {
                      input: () => mode.toolChoice != null ? JSON.stringify(mode.toolChoice) : void 0
                    },
                    "gen_ai.system": model.provider,
                    "gen_ai.request.model": model.modelId,
                    "gen_ai.request.frequency_penalty": settings.frequencyPenalty,
                    "gen_ai.request.max_tokens": settings.maxTokens,
                    "gen_ai.request.presence_penalty": settings.presencePenalty,
                    "gen_ai.request.stop_sequences": settings.stopSequences,
                    "gen_ai.request.temperature": settings.temperature,
                    "gen_ai.request.top_k": settings.topK,
                    "gen_ai.request.top_p": settings.topP
                  }
                }),
                tracer,
                endWhenDone: false,
                fn: async doStreamSpan2 => ({
                  startTimestampMs: now2(),
                  doStreamSpan: doStreamSpan2,
                  result: await model.doStream({
                    mode,
                    ...prepareCallSettings(settings),
                    inputFormat: promptFormat,
                    responseFormat: output == null ? void 0 : output.responseFormat({
                      model
                    }),
                    prompt: promptMessages,
                    providerMetadata: providerOptions,
                    abortSignal,
                    headers
                  })
                })
              }));
              const transformedStream = runToolsTransformation({
                tools,
                generatorStream: stream22,
                toolCallStreaming,
                tracer,
                telemetry,
                system,
                messages: stepInputMessages,
                repairToolCall,
                abortSignal
              });
              const stepRequest = request3 != null ? request3 : {};
              const stepToolCalls = [];
              const stepToolResults = [];
              const stepReasoning2 = [];
              const stepFiles2 = [];
              let activeReasoningText2 = void 0;
              let stepFinishReason = "unknown";
              let stepUsage = {
                promptTokens: 0,
                completionTokens: 0,
                totalTokens: 0
              };
              let stepProviderMetadata;
              let stepFirstChunk = true;
              let stepText = "";
              let fullStepText = stepType2 === "continue" ? previousStepText : "";
              let stepLogProbs;
              let stepResponse = {
                id: generateId3(),
                timestamp: currentDate(),
                modelId: model.modelId
              };
              let chunkBuffer = "";
              let chunkTextPublished = false;
              let inWhitespacePrefix = true;
              let hasWhitespaceSuffix = false;
              async function publishTextChunk({
                controller,
                chunk
              }) {
                controller.enqueue(chunk);
                stepText += chunk.textDelta;
                fullStepText += chunk.textDelta;
                chunkTextPublished = true;
                hasWhitespaceSuffix = chunk.textDelta.trimEnd() !== chunk.textDelta;
              }
              self2.addStream(transformedStream.pipeThrough(new TransformStream({
                async transform(chunk, controller) {
                  var _a19, _b2, _c;
                  if (stepFirstChunk) {
                    const msToFirstChunk = now2() - startTimestampMs;
                    stepFirstChunk = false;
                    doStreamSpan.addEvent("ai.stream.firstChunk", {
                      "ai.response.msToFirstChunk": msToFirstChunk
                    });
                    doStreamSpan.setAttributes({
                      "ai.response.msToFirstChunk": msToFirstChunk
                    });
                    controller.enqueue({
                      type: "step-start",
                      messageId,
                      request: stepRequest,
                      warnings: warnings != null ? warnings : []
                    });
                  }
                  if (chunk.type === "text-delta" && chunk.textDelta.length === 0) {
                    return;
                  }
                  const chunkType = chunk.type;
                  switch (chunkType) {
                    case "text-delta":
                      {
                        if (continueSteps) {
                          const trimmedChunkText = inWhitespacePrefix && hasLeadingWhitespace ? chunk.textDelta.trimStart() : chunk.textDelta;
                          if (trimmedChunkText.length === 0) {
                            break;
                          }
                          inWhitespacePrefix = false;
                          chunkBuffer += trimmedChunkText;
                          const split = splitOnLastWhitespace(chunkBuffer);
                          if (split != null) {
                            chunkBuffer = split.suffix;
                            await publishTextChunk({
                              controller,
                              chunk: {
                                type: "text-delta",
                                textDelta: split.prefix + split.whitespace
                              }
                            });
                          }
                        } else {
                          await publishTextChunk({
                            controller,
                            chunk
                          });
                        }
                        break;
                      }
                    case "reasoning":
                      {
                        controller.enqueue(chunk);
                        if (activeReasoningText2 == null) {
                          activeReasoningText2 = {
                            type: "text",
                            text: chunk.textDelta
                          };
                          stepReasoning2.push(activeReasoningText2);
                        } else {
                          activeReasoningText2.text += chunk.textDelta;
                        }
                        break;
                      }
                    case "reasoning-signature":
                      {
                        controller.enqueue(chunk);
                        if (activeReasoningText2 == null) {
                          throw new InvalidStreamPartError({
                            chunk,
                            message: "reasoning-signature without reasoning"
                          });
                        }
                        activeReasoningText2.signature = chunk.signature;
                        activeReasoningText2 = void 0;
                        break;
                      }
                    case "redacted-reasoning":
                      {
                        controller.enqueue(chunk);
                        stepReasoning2.push({
                          type: "redacted",
                          data: chunk.data
                        });
                        break;
                      }
                    case "tool-call":
                      {
                        controller.enqueue(chunk);
                        stepToolCalls.push(chunk);
                        break;
                      }
                    case "tool-result":
                      {
                        controller.enqueue(chunk);
                        stepToolResults.push(chunk);
                        break;
                      }
                    case "response-metadata":
                      {
                        stepResponse = {
                          id: (_a19 = chunk.id) != null ? _a19 : stepResponse.id,
                          timestamp: (_b2 = chunk.timestamp) != null ? _b2 : stepResponse.timestamp,
                          modelId: (_c = chunk.modelId) != null ? _c : stepResponse.modelId
                        };
                        break;
                      }
                    case "finish":
                      {
                        stepUsage = chunk.usage;
                        stepFinishReason = chunk.finishReason;
                        stepProviderMetadata = chunk.experimental_providerMetadata;
                        stepLogProbs = chunk.logprobs;
                        const msToFinish = now2() - startTimestampMs;
                        doStreamSpan.addEvent("ai.stream.finish");
                        doStreamSpan.setAttributes({
                          "ai.response.msToFinish": msToFinish,
                          "ai.response.avgCompletionTokensPerSecond": 1e3 * stepUsage.completionTokens / msToFinish
                        });
                        break;
                      }
                    case "file":
                      {
                        stepFiles2.push(chunk);
                        controller.enqueue(chunk);
                        break;
                      }
                    case "source":
                    case "tool-call-streaming-start":
                    case "tool-call-delta":
                      {
                        controller.enqueue(chunk);
                        break;
                      }
                    case "error":
                      {
                        controller.enqueue(chunk);
                        stepFinishReason = "error";
                        break;
                      }
                    default:
                      {
                        const exhaustiveCheck = chunkType;
                        throw new Error(`Unknown chunk type: ${exhaustiveCheck}`);
                      }
                  }
                },
                async flush(controller) {
                  const stepToolCallsJson = stepToolCalls.length > 0 ? JSON.stringify(stepToolCalls) : void 0;
                  let nextStepType = "done";
                  if (currentStep + 1 < maxSteps) {
                    if (continueSteps && stepFinishReason === "length" && stepToolCalls.length === 0) {
                      nextStepType = "continue";
                    } else if (stepToolCalls.length > 0 && stepToolResults.length === stepToolCalls.length) {
                      nextStepType = "tool-result";
                    }
                  }
                  if (continueSteps && chunkBuffer.length > 0 && (nextStepType !== "continue" || stepType2 === "continue" && !chunkTextPublished)) {
                    await publishTextChunk({
                      controller,
                      chunk: {
                        type: "text-delta",
                        textDelta: chunkBuffer
                      }
                    });
                    chunkBuffer = "";
                  }
                  try {
                    doStreamSpan.setAttributes(selectTelemetryAttributes({
                      telemetry,
                      attributes: {
                        "ai.response.finishReason": stepFinishReason,
                        "ai.response.text": {
                          output: () => stepText
                        },
                        "ai.response.toolCalls": {
                          output: () => stepToolCallsJson
                        },
                        "ai.response.id": stepResponse.id,
                        "ai.response.model": stepResponse.modelId,
                        "ai.response.timestamp": stepResponse.timestamp.toISOString(),
                        "ai.response.providerMetadata": JSON.stringify(stepProviderMetadata),
                        "ai.usage.promptTokens": stepUsage.promptTokens,
                        "ai.usage.completionTokens": stepUsage.completionTokens,
                        "gen_ai.response.finish_reasons": [stepFinishReason],
                        "gen_ai.response.id": stepResponse.id,
                        "gen_ai.response.model": stepResponse.modelId,
                        "gen_ai.usage.input_tokens": stepUsage.promptTokens,
                        "gen_ai.usage.output_tokens": stepUsage.completionTokens
                      }
                    }));
                  } catch (error3) {} finally {
                    doStreamSpan.end();
                  }
                  controller.enqueue({
                    type: "step-finish",
                    finishReason: stepFinishReason,
                    usage: stepUsage,
                    providerMetadata: stepProviderMetadata,
                    experimental_providerMetadata: stepProviderMetadata,
                    logprobs: stepLogProbs,
                    request: stepRequest,
                    response: {
                      ...stepResponse,
                      headers: rawResponse == null ? void 0 : rawResponse.headers
                    },
                    warnings,
                    isContinued: nextStepType === "continue",
                    messageId
                  });
                  const combinedUsage = addLanguageModelUsage(usage, stepUsage);
                  if (nextStepType === "done") {
                    controller.enqueue({
                      type: "finish",
                      finishReason: stepFinishReason,
                      usage: combinedUsage,
                      providerMetadata: stepProviderMetadata,
                      experimental_providerMetadata: stepProviderMetadata,
                      logprobs: stepLogProbs,
                      response: {
                        ...stepResponse,
                        headers: rawResponse == null ? void 0 : rawResponse.headers
                      }
                    });
                    self2.closeStream();
                  } else {
                    if (stepType2 === "continue") {
                      const lastMessage = responseMessages[responseMessages.length - 1];
                      if (typeof lastMessage.content === "string") {
                        lastMessage.content += stepText;
                      } else {
                        lastMessage.content.push({
                          text: stepText,
                          type: "text"
                        });
                      }
                    } else {
                      responseMessages.push(...toResponseMessages({
                        text: stepText,
                        files: stepFiles2,
                        reasoning: stepReasoning2,
                        tools: tools != null ? tools : {},
                        toolCalls: stepToolCalls,
                        toolResults: stepToolResults,
                        messageId,
                        generateMessageId
                      }));
                    }
                    await streamStep({
                      currentStep: currentStep + 1,
                      responseMessages,
                      usage: combinedUsage,
                      stepType: nextStepType,
                      previousStepText: fullStepText,
                      hasLeadingWhitespace: hasWhitespaceSuffix,
                      messageId: nextStepType === "continue" ? messageId : generateMessageId()
                    });
                  }
                }
              })));
            }
            await streamStep({
              currentStep: 0,
              responseMessages: [],
              usage: {
                promptTokens: 0,
                completionTokens: 0,
                totalTokens: 0
              },
              previousStepText: "",
              stepType: "initial",
              hasLeadingWhitespace: false,
              messageId: generateMessageId()
            });
          }
        }).catch(error3 => {
          self2.addStream(new ReadableStream({
            start(controller) {
              controller.enqueue({
                type: "error",
                error: error3
              });
              controller.close();
            }
          }));
          self2.closeStream();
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
        const [stream1, stream22] = this.baseStream.tee();
        this.baseStream = stream22;
        return stream1;
      }
      get textStream() {
        return createAsyncIterableStream(this.teeStream().pipeThrough(new TransformStream({
          transform({
            part
          }, controller) {
            if (part.type === "text-delta") {
              controller.enqueue(part.textDelta);
            }
          }
        })));
      }
      get fullStream() {
        return createAsyncIterableStream(this.teeStream().pipeThrough(new TransformStream({
          transform({
            part
          }, controller) {
            controller.enqueue(part);
          }
        })));
      }
      async consumeStream(options2) {
        var _a172;
        try {
          await consumeStream({
            stream: this.fullStream,
            onError: options2 == null ? void 0 : options2.onError
          });
        } catch (error3) {
          (_a172 = options2 == null ? void 0 : options2.onError) == null ? void 0 : _a172.call(options2, error3);
        }
      }
      get experimental_partialOutputStream() {
        if (this.output == null) {
          throw new NoOutputSpecifiedError();
        }
        return createAsyncIterableStream(this.teeStream().pipeThrough(new TransformStream({
          transform({
            partialOutput
          }, controller) {
            if (partialOutput != null) {
              controller.enqueue(partialOutput);
            }
          }
        })));
      }
      toDataStreamInternal({
        getErrorMessage: getErrorMessage5 = () => "An error occurred.",
        sendUsage = true,
        sendReasoning = false,
        sendSources = false,
        experimental_sendFinish = true
      }) {
        return this.fullStream.pipeThrough(new TransformStream({
          transform: async (chunk, controller) => {
            const chunkType = chunk.type;
            switch (chunkType) {
              case "text-delta":
                {
                  controller.enqueue(formatDataStreamPart("text", chunk.textDelta));
                  break;
                }
              case "reasoning":
                {
                  if (sendReasoning) {
                    controller.enqueue(formatDataStreamPart("reasoning", chunk.textDelta));
                  }
                  break;
                }
              case "redacted-reasoning":
                {
                  if (sendReasoning) {
                    controller.enqueue(formatDataStreamPart("redacted_reasoning", {
                      data: chunk.data
                    }));
                  }
                  break;
                }
              case "reasoning-signature":
                {
                  if (sendReasoning) {
                    controller.enqueue(formatDataStreamPart("reasoning_signature", {
                      signature: chunk.signature
                    }));
                  }
                  break;
                }
              case "file":
                {
                  controller.enqueue(formatDataStreamPart("file", {
                    mimeType: chunk.mimeType,
                    data: chunk.base64
                  }));
                  break;
                }
              case "source":
                {
                  if (sendSources) {
                    controller.enqueue(formatDataStreamPart("source", chunk.source));
                  }
                  break;
                }
              case "tool-call-streaming-start":
                {
                  controller.enqueue(formatDataStreamPart("tool_call_streaming_start", {
                    toolCallId: chunk.toolCallId,
                    toolName: chunk.toolName
                  }));
                  break;
                }
              case "tool-call-delta":
                {
                  controller.enqueue(formatDataStreamPart("tool_call_delta", {
                    toolCallId: chunk.toolCallId,
                    argsTextDelta: chunk.argsTextDelta
                  }));
                  break;
                }
              case "tool-call":
                {
                  controller.enqueue(formatDataStreamPart("tool_call", {
                    toolCallId: chunk.toolCallId,
                    toolName: chunk.toolName,
                    args: chunk.args
                  }));
                  break;
                }
              case "tool-result":
                {
                  controller.enqueue(formatDataStreamPart("tool_result", {
                    toolCallId: chunk.toolCallId,
                    result: chunk.result
                  }));
                  break;
                }
              case "error":
                {
                  controller.enqueue(formatDataStreamPart("error", getErrorMessage5(chunk.error)));
                  break;
                }
              case "step-start":
                {
                  controller.enqueue(formatDataStreamPart("start_step", {
                    messageId: chunk.messageId
                  }));
                  break;
                }
              case "step-finish":
                {
                  controller.enqueue(formatDataStreamPart("finish_step", {
                    finishReason: chunk.finishReason,
                    usage: sendUsage ? {
                      promptTokens: chunk.usage.promptTokens,
                      completionTokens: chunk.usage.completionTokens
                    } : void 0,
                    isContinued: chunk.isContinued
                  }));
                  break;
                }
              case "finish":
                {
                  if (experimental_sendFinish) {
                    controller.enqueue(formatDataStreamPart("finish_message", {
                      finishReason: chunk.finishReason,
                      usage: sendUsage ? {
                        promptTokens: chunk.usage.promptTokens,
                        completionTokens: chunk.usage.completionTokens
                      } : void 0
                    }));
                  }
                  break;
                }
              default:
                {
                  const exhaustiveCheck = chunkType;
                  throw new Error(`Unknown chunk type: ${exhaustiveCheck}`);
                }
            }
          }
        }));
      }
      pipeDataStreamToResponse(response, {
        status,
        statusText,
        headers,
        data,
        getErrorMessage: getErrorMessage5,
        sendUsage,
        sendReasoning,
        sendSources,
        experimental_sendFinish
      } = {}) {
        writeToServerResponse({
          response,
          status,
          statusText,
          headers: prepareOutgoingHttpHeaders(headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          }),
          stream: this.toDataStream({
            data,
            getErrorMessage: getErrorMessage5,
            sendUsage,
            sendReasoning,
            sendSources,
            experimental_sendFinish
          })
        });
      }
      pipeTextStreamToResponse(response, init) {
        writeToServerResponse({
          response,
          status: init == null ? void 0 : init.status,
          statusText: init == null ? void 0 : init.statusText,
          headers: prepareOutgoingHttpHeaders(init == null ? void 0 : init.headers, {
            contentType: "text/plain; charset=utf-8"
          }),
          stream: this.textStream.pipeThrough(new TextEncoderStream())
        });
      }
      toDataStream(options2) {
        const stream3 = this.toDataStreamInternal({
          getErrorMessage: options2 == null ? void 0 : options2.getErrorMessage,
          sendUsage: options2 == null ? void 0 : options2.sendUsage,
          sendReasoning: options2 == null ? void 0 : options2.sendReasoning,
          sendSources: options2 == null ? void 0 : options2.sendSources,
          experimental_sendFinish: options2 == null ? void 0 : options2.experimental_sendFinish
        }).pipeThrough(new TextEncoderStream());
        return (options2 == null ? void 0 : options2.data) ? mergeStreams(options2 == null ? void 0 : options2.data.stream, stream3) : stream3;
      }
      mergeIntoDataStream(writer, options2) {
        writer.merge(this.toDataStreamInternal({
          getErrorMessage: writer.onError,
          sendUsage: options2 == null ? void 0 : options2.sendUsage,
          sendReasoning: options2 == null ? void 0 : options2.sendReasoning,
          sendSources: options2 == null ? void 0 : options2.sendSources,
          experimental_sendFinish: options2 == null ? void 0 : options2.experimental_sendFinish
        }));
      }
      toDataStreamResponse({
        headers,
        status,
        statusText,
        data,
        getErrorMessage: getErrorMessage5,
        sendUsage,
        sendReasoning,
        sendSources,
        experimental_sendFinish
      } = {}) {
        return new Response(this.toDataStream({
          data,
          getErrorMessage: getErrorMessage5,
          sendUsage,
          sendReasoning,
          sendSources,
          experimental_sendFinish
        }), {
          status,
          statusText,
          headers: prepareResponseHeaders(headers, {
            contentType: "text/plain; charset=utf-8",
            dataStreamVersion: "v1"
          })
        });
      }
      toTextStreamResponse(init) {
        var _a172;
        return new Response(this.textStream.pipeThrough(new TextEncoderStream()), {
          status: (_a172 = init == null ? void 0 : init.status) != null ? _a172 : 200,
          headers: prepareResponseHeaders(init == null ? void 0 : init.headers, {
            contentType: "text/plain; charset=utf-8"
          })
        });
      }
    };