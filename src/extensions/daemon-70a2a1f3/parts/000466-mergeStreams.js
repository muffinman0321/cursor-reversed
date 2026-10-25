function mergeStreams(stream1, stream22) {
  const reader1 = stream1.getReader();
  const reader2 = stream22.getReader();
  let lastRead1 = void 0;
  let lastRead2 = void 0;
  let stream1Done = false;
  let stream2Done = false;
  async function readStream1(controller) {
    try {
      if (lastRead1 == null) {
        lastRead1 = reader1.read();
      }
      const result = await lastRead1;
      lastRead1 = void 0;
      if (!result.done) {
        controller.enqueue(result.value);
      } else {
        controller.close();
      }
    } catch (error3) {
      controller.error(error3);
    }
  }
  async function readStream2(controller) {
    try {
      if (lastRead2 == null) {
        lastRead2 = reader2.read();
      }
      const result = await lastRead2;
      lastRead2 = void 0;
      if (!result.done) {
        controller.enqueue(result.value);
      } else {
        controller.close();
      }
    } catch (error3) {
      controller.error(error3);
    }
  }
  return new ReadableStream({
    async pull(controller) {
      try {
        if (stream1Done) {
          await readStream2(controller);
          return;
        }
        if (stream2Done) {
          await readStream1(controller);
          return;
        }
        if (lastRead1 == null) {
          lastRead1 = reader1.read();
        }
        if (lastRead2 == null) {
          lastRead2 = reader2.read();
        }
        const {
          result,
          reader
        } = await Promise.race([lastRead1.then(result2 => ({
          result: result2,
          reader: reader1
        })), lastRead2.then(result2 => ({
          result: result2,
          reader: reader2
        }))]);
        if (!result.done) {
          controller.enqueue(result.value);
        }
        if (reader === reader1) {
          lastRead1 = void 0;
          if (result.done) {
            await readStream2(controller);
            stream1Done = true;
          }
        } else {
          lastRead2 = void 0;
          if (result.done) {
            stream2Done = true;
            await readStream1(controller);
          }
        }
      } catch (error3) {
        controller.error(error3);
      }
    },
    cancel() {
      reader1.cancel();
      reader2.cancel();
    }
  });
}
function runToolsTransformation({
  tools,
  generatorStream,
  toolCallStreaming,
  tracer,
  telemetry,
  system,
  messages,
  abortSignal,
  repairToolCall
}) {
  let toolResultsStreamController = null;
  const toolResultsStream = new ReadableStream({
    start(controller) {
      toolResultsStreamController = controller;
    }
  });
  const activeToolCalls = {};
  const outstandingToolResults = new Set();
  let canClose = false;
  let finishChunk = void 0;
  function attemptClose() {
    if (canClose && outstandingToolResults.size === 0) {
      if (finishChunk != null) {
        toolResultsStreamController.enqueue(finishChunk);
      }
      toolResultsStreamController.close();
    }
  }
  const forwardStream = new TransformStream({
    async transform(chunk, controller) {
      const chunkType = chunk.type;
      switch (chunkType) {
        case "text-delta":
        case "reasoning":
        case "reasoning-signature":
        case "redacted-reasoning":
        case "source":
        case "response-metadata":
        case "error":
          {
            controller.enqueue(chunk);
            break;
          }
        case "file":
          {
            controller.enqueue(new DefaultGeneratedFileWithType({
              data: chunk.data,
              mimeType: chunk.mimeType
            }));
            break;
          }
        case "tool-call-delta":
          {
            if (toolCallStreaming) {
              if (!activeToolCalls[chunk.toolCallId]) {
                controller.enqueue({
                  type: "tool-call-streaming-start",
                  toolCallId: chunk.toolCallId,
                  toolName: chunk.toolName
                });
                activeToolCalls[chunk.toolCallId] = true;
              }
              controller.enqueue({
                type: "tool-call-delta",
                toolCallId: chunk.toolCallId,
                toolName: chunk.toolName,
                argsTextDelta: chunk.argsTextDelta
              });
            }
            break;
          }
        case "tool-call":
          {
            try {
              const toolCall = await parseToolCall({
                toolCall: chunk,
                tools,
                repairToolCall,
                system,
                messages
              });
              controller.enqueue(toolCall);
              const tool2 = tools[toolCall.toolName];
              if (tool2.execute != null) {
                const toolExecutionId = generateId();
                outstandingToolResults.add(toolExecutionId);
                recordSpan({
                  name: "ai.toolCall",
                  attributes: selectTelemetryAttributes({
                    telemetry,
                    attributes: {
                      ...assembleOperationName({
                        operationId: "ai.toolCall",
                        telemetry
                      }),
                      "ai.toolCall.name": toolCall.toolName,
                      "ai.toolCall.id": toolCall.toolCallId,
                      "ai.toolCall.args": {
                        output: () => JSON.stringify(toolCall.args)
                      }
                    }
                  }),
                  tracer,
                  fn: async span => tool2.execute(toolCall.args, {
                    toolCallId: toolCall.toolCallId,
                    messages,
                    abortSignal
                  }).then(result => {
                    toolResultsStreamController.enqueue({
                      ...toolCall,
                      type: "tool-result",
                      result
                    });
                    outstandingToolResults.delete(toolExecutionId);
                    attemptClose();
                    try {
                      span.setAttributes(selectTelemetryAttributes({
                        telemetry,
                        attributes: {
                          "ai.toolCall.result": {
                            output: () => JSON.stringify(result)
                          }
                        }
                      }));
                    } catch (ignored) {}
                  }, error3 => {
                    toolResultsStreamController.enqueue({
                      type: "error",
                      error: new ToolExecutionError({
                        toolCallId: toolCall.toolCallId,
                        toolName: toolCall.toolName,
                        toolArgs: toolCall.args,
                        cause: error3
                      })
                    });
                    outstandingToolResults.delete(toolExecutionId);
                    attemptClose();
                  })
                });
              }
            } catch (error3) {
              toolResultsStreamController.enqueue({
                type: "error",
                error: error3
              });
            }
            break;
          }
        case "finish":
          {
            finishChunk = {
              type: "finish",
              finishReason: chunk.finishReason,
              logprobs: chunk.logprobs,
              usage: calculateLanguageModelUsage(chunk.usage),
              experimental_providerMetadata: chunk.providerMetadata
            };
            break;
          }
        default:
          {
            const _exhaustiveCheck = chunkType;
            throw new Error(`Unhandled chunk type: ${_exhaustiveCheck}`);
          }
      }
    },
    flush() {
      canClose = true;
      attemptClose();
    }
  });
  return new ReadableStream({
    async start(controller) {
      return Promise.all([generatorStream.pipeThrough(forwardStream).pipeTo(new WritableStream({
        write(chunk) {
          controller.enqueue(chunk);
        },
        close() {}
      })), toolResultsStream.pipeTo(new WritableStream({
        write(chunk) {
          controller.enqueue(chunk);
        },
        close() {
          controller.close();
        }
      }))]);
    }
  });
}
function streamText({
  model,
  tools,
  toolChoice,
  system,
  prompt,
  messages,
  maxRetries,
  abortSignal,
  headers,
  maxSteps = 1,
  experimental_generateMessageId: generateMessageId = originalGenerateMessageId2,
  experimental_output: output,
  experimental_continueSteps: continueSteps = false,
  experimental_telemetry: telemetry,
  experimental_providerMetadata,
  providerOptions = experimental_providerMetadata,
  experimental_toolCallStreaming = false,
  toolCallStreaming = experimental_toolCallStreaming,
  experimental_activeTools: activeTools,
  experimental_repairToolCall: repairToolCall,
  experimental_transform: transform2,
  onChunk,
  onError,
  onFinish,
  onStepFinish,
  _internal: {
    now: now2 = now,
    generateId: generateId3 = originalGenerateId4,
    currentDate = () => new Date()
  } = {},
  ...settings
}) {
  return new DefaultStreamTextResult({
    model,
    telemetry,
    headers,
    settings,
    maxRetries,
    abortSignal,
    system,
    prompt,
    messages,
    tools,
    toolChoice,
    toolCallStreaming,
    transforms: asArray(transform2),
    activeTools,
    repairToolCall,
    maxSteps,
    output,
    continueSteps,
    providerOptions,
    onChunk,
    onError,
    onFinish,
    onStepFinish,
    now: now2,
    currentDate,
    generateId: generateId3,
    generateMessageId
  });
}
function createOutputTransformStream(output) {
  if (!output) {
    return new TransformStream({
      transform(chunk, controller) {
        controller.enqueue({
          part: chunk,
          partialOutput: void 0
        });
      }
    });
  }
  let text22 = "";
  let textChunk = "";
  let lastPublishedJson = "";
  function publishTextChunk({
    controller,
    partialOutput = void 0
  }) {
    controller.enqueue({
      part: {
        type: "text-delta",
        textDelta: textChunk
      },
      partialOutput
    });
    textChunk = "";
  }
  return new TransformStream({
    transform(chunk, controller) {
      if (chunk.type === "step-finish") {
        publishTextChunk({
          controller
        });
      }
      if (chunk.type !== "text-delta") {
        controller.enqueue({
          part: chunk,
          partialOutput: void 0
        });
        return;
      }
      text22 += chunk.textDelta;
      textChunk += chunk.textDelta;
      const result = output.parsePartial({
        text: text22
      });
      if (result != null) {
        const currentJson = JSON.stringify(result.partial);
        if (currentJson !== lastPublishedJson) {
          publishTextChunk({
            controller,
            partialOutput: result.partial
          });
          lastPublishedJson = currentJson;
        }
      }
    },
    flush(controller) {
      if (textChunk.length > 0) {
        publishTextChunk({
          controller
        });
      }
    }
  });
}
function createCallbacksTransformer(callbacks = {}) {
  const textEncoder2 = new TextEncoder();
  let aggregatedResponse = "";
  return new TransformStream({
    async start() {
      if (callbacks.onStart) await callbacks.onStart();
    },
    async transform(message, controller) {
      controller.enqueue(textEncoder2.encode(message));
      aggregatedResponse += message;
      if (callbacks.onToken) await callbacks.onToken(message);
      if (callbacks.onText && typeof message === "string") {
        await callbacks.onText(message);
      }
    },
    async flush() {
      if (callbacks.onCompletion) {
        await callbacks.onCompletion(aggregatedResponse);
      }
      if (callbacks.onFinal) {
        await callbacks.onFinal(aggregatedResponse);
      }
    }
  });
}
function toDataStreamInternal(stream3, callbacks) {
  return stream3.pipeThrough(new TransformStream({
    transform: async (value, controller) => {
      var _a172;
      if (typeof value === "string") {
        controller.enqueue(value);
        return;
      }
      if ("event" in value) {
        if (value.event === "on_chat_model_stream") {
          forwardAIMessageChunk((_a172 = value.data) == null ? void 0 : _a172.chunk, controller);
        }
        return;
      }
      forwardAIMessageChunk(value, controller);
    }
  })).pipeThrough(createCallbacksTransformer(callbacks)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
    transform: async (chunk, controller) => {
      controller.enqueue(formatDataStreamPart("text", chunk));
    }
  }));
}
function toDataStream(stream3, callbacks) {
  return toDataStreamInternal(stream3, callbacks).pipeThrough(new TextEncoderStream());
}
function toDataStreamResponse(stream3, options2) {
  var _a172;
  const dataStream = toDataStreamInternal(stream3, options2 == null ? void 0 : options2.callbacks).pipeThrough(new TextEncoderStream());
  const data = options2 == null ? void 0 : options2.data;
  const init = options2 == null ? void 0 : options2.init;
  const responseStream = data ? mergeStreams(data.stream, dataStream) : dataStream;
  return new Response(responseStream, {
    status: (_a172 = init == null ? void 0 : init.status) != null ? _a172 : 200,
    statusText: init == null ? void 0 : init.statusText,
    headers: prepareResponseHeaders(init == null ? void 0 : init.headers, {
      contentType: "text/plain; charset=utf-8",
      dataStreamVersion: "v1"
    })
  });
}
function mergeIntoDataStream(stream3, options2) {
  options2.dataStream.merge(toDataStreamInternal(stream3, options2.callbacks));
}
function forwardAIMessageChunk(chunk, controller) {
  if (typeof chunk.content === "string") {
    controller.enqueue(chunk.content);
  } else {
    const content = chunk.content;
    for (const item of content) {
      if (item.type === "text") {
        controller.enqueue(item.text);
      }
    }
  }
}
function toDataStreamInternal2(stream3, callbacks) {
  const trimStart = trimStartOfStream();
  return convertAsyncIteratorToReadableStream(stream3[Symbol.asyncIterator]()).pipeThrough(new TransformStream({
    async transform(message, controller) {
      controller.enqueue(trimStart(message.delta));
    }
  })).pipeThrough(createCallbacksTransformer(callbacks)).pipeThrough(new TextDecoderStream()).pipeThrough(new TransformStream({
    transform: async (chunk, controller) => {
      controller.enqueue(formatDataStreamPart("text", chunk));
    }
  }));
}
function toDataStream2(stream3, callbacks) {
  return toDataStreamInternal2(stream3, callbacks).pipeThrough(new TextEncoderStream());
}
function toDataStreamResponse2(stream3, options2 = {}) {
  var _a172;
  const {
    init,
    data,
    callbacks
  } = options2;
  const dataStream = toDataStreamInternal2(stream3, callbacks).pipeThrough(new TextEncoderStream());
  const responseStream = data ? mergeStreams(data.stream, dataStream) : dataStream;
  return new Response(responseStream, {
    status: (_a172 = init == null ? void 0 : init.status) != null ? _a172 : 200,
    statusText: init == null ? void 0 : init.statusText,
    headers: prepareResponseHeaders(init == null ? void 0 : init.headers, {
      contentType: "text/plain; charset=utf-8",
      dataStreamVersion: "v1"
    })
  });
}
function mergeIntoDataStream2(stream3, options2) {
  options2.dataStream.merge(toDataStreamInternal2(stream3, options2.callbacks));
}
function trimStartOfStream() {
  let isStreamStart = true;
  return text22 => {
    if (isStreamStart) {
      text22 = text22.trimStart();
      if (text22) isStreamStart = false;
    }
    return text22;
  };
}
var __defProp2, __export2, name14, marker15, symbol15, _a15, InvalidArgumentError2, name22, marker22, symbol22, _a23, RetryError, retryWithExponentialBackoff, noopTracer, noopSpan, noopSpanContext, name32, marker32, symbol32, _a33, DefaultGeneratedFile, DefaultGeneratedFileWithType, imageMimeTypeSignatures, stripID3, name42, marker42, symbol42, _a42, NoObjectGeneratedError, name52, marker52, symbol52, _a52, DownloadError, name62, marker62, symbol62, _a62, InvalidDataContentError, dataContentSchema, name72, marker72, symbol72, _a72, InvalidMessageRoleError, name82, marker82, symbol82, _a82, MessageConversionError, jsonValueSchema, providerMetadataSchema, toolResultContentSchema, textPartSchema, imagePartSchema, filePartSchema, reasoningPartSchema, redactedReasoningPartSchema, toolCallPartSchema, toolResultPartSchema, coreSystemMessageSchema, coreUserMessageSchema, coreAssistantMessageSchema, coreToolMessageSchema, coreMessageSchema, DEFAULT_SCHEMA_PREFIX, DEFAULT_SCHEMA_SUFFIX, DEFAULT_GENERIC_SUFFIX, originalGenerateId, DelayedPromise, originalGenerateId2, name92, marker92, symbol92, _a92, NoOutputSpecifiedError, name102, marker102, symbol102, _a102, ToolExecutionError, lastWhitespaceRegexp, name112, marker112, symbol112, _a112, InvalidToolArgumentsError, name122, marker122, symbol122, _a122, NoSuchToolError, name132, marker132, symbol132, _a132, ToolCallRepairError, originalGenerateId3, originalGenerateMessageId, output_exports, name142, marker142, symbol142, _a142, InvalidStreamPartError, name15, marker152, symbol152, _a152, text, object, originalGenerateId4, originalGenerateMessageId2, DefaultStreamTextResult, name16, marker16, symbol16, _a16, ClientOrServerImplementationSchema, BaseParamsSchema, ResultSchema, RequestSchema, ServerCapabilitiesSchema, InitializeResultSchema, PaginatedResultSchema, ToolSchema, ListToolsResultSchema, TextContentSchema, ImageContentSchema, ResourceContentsSchema, TextResourceContentsSchema, BlobResourceContentsSchema, EmbeddedResourceSchema, CallToolResultSchema, JSONRPC_VERSION, JSONRPCRequestSchema, JSONRPCResponseSchema, JSONRPCErrorSchema, JSONRPCNotificationSchema, JSONRPCMessageSchema, langchain_adapter_exports, llamaindex_adapter_exports, HANGING_STREAM_WARNING_TIME_MS;