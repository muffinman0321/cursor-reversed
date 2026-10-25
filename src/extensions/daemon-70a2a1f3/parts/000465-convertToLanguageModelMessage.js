function convertToLanguageModelMessage(message, downloadedAssets) {
  var _a172, _b2, _c, _d, _e2, _f;
  const role = message.role;
  switch (role) {
    case "system":
      {
        return {
          role: "system",
          content: message.content,
          providerMetadata: (_a172 = message.providerOptions) != null ? _a172 : message.experimental_providerMetadata
        };
      }
    case "user":
      {
        if (typeof message.content === "string") {
          return {
            role: "user",
            content: [{
              type: "text",
              text: message.content
            }],
            providerMetadata: (_b2 = message.providerOptions) != null ? _b2 : message.experimental_providerMetadata
          };
        }
        return {
          role: "user",
          content: message.content.map(part => convertPartToLanguageModelPart(part, downloadedAssets)).filter(part => part.type !== "text" || part.text !== ""),
          providerMetadata: (_c = message.providerOptions) != null ? _c : message.experimental_providerMetadata
        };
      }
    case "assistant":
      {
        if (typeof message.content === "string") {
          return {
            role: "assistant",
            content: [{
              type: "text",
              text: message.content
            }],
            providerMetadata: (_d = message.providerOptions) != null ? _d : message.experimental_providerMetadata
          };
        }
        return {
          role: "assistant",
          content: message.content.filter(part => part.type !== "text" || part.text !== "").map(part => {
            var _a18;
            const providerOptions = (_a18 = part.providerOptions) != null ? _a18 : part.experimental_providerMetadata;
            switch (part.type) {
              case "file":
                {
                  return {
                    type: "file",
                    data: part.data instanceof URL ? part.data : convertDataContentToBase64String(part.data),
                    filename: part.filename,
                    mimeType: part.mimeType,
                    providerMetadata: providerOptions
                  };
                }
              case "reasoning":
                {
                  return {
                    type: "reasoning",
                    text: part.text,
                    signature: part.signature,
                    providerMetadata: providerOptions
                  };
                }
              case "redacted-reasoning":
                {
                  return {
                    type: "redacted-reasoning",
                    data: part.data,
                    providerMetadata: providerOptions
                  };
                }
              case "text":
                {
                  return {
                    type: "text",
                    text: part.text,
                    providerMetadata: providerOptions
                  };
                }
              case "tool-call":
                {
                  return {
                    type: "tool-call",
                    toolCallId: part.toolCallId,
                    toolName: part.toolName,
                    args: part.args,
                    providerMetadata: providerOptions
                  };
                }
            }
          }),
          providerMetadata: (_e2 = message.providerOptions) != null ? _e2 : message.experimental_providerMetadata
        };
      }
    case "tool":
      {
        return {
          role: "tool",
          content: message.content.map(part => {
            var _a18;
            return {
              type: "tool-result",
              toolCallId: part.toolCallId,
              toolName: part.toolName,
              result: part.result,
              content: part.experimental_content,
              isError: part.isError,
              providerMetadata: (_a18 = part.providerOptions) != null ? _a18 : part.experimental_providerMetadata
            };
          }),
          providerMetadata: (_f = message.providerOptions) != null ? _f : message.experimental_providerMetadata
        };
      }
    default:
      {
        const _exhaustiveCheck = role;
        throw new InvalidMessageRoleError({
          role: _exhaustiveCheck
        });
      }
  }
}
async function downloadAssets(messages, downloadImplementation, modelSupportsImageUrls, modelSupportsUrl) {
  const urls = messages.filter(message => message.role === "user").map(message => message.content).filter(content => Array.isArray(content)).flat().filter(part => part.type === "image" || part.type === "file").filter(part => !(part.type === "image" && modelSupportsImageUrls === true)).map(part => part.type === "image" ? part.image : part.data).map(part => typeof part === "string" && (part.startsWith("http:") || part.startsWith("https:")) ? new URL(part) : part).filter(image2 => image2 instanceof URL).filter(url2 => !modelSupportsUrl(url2));
  const downloadedImages = await Promise.all(urls.map(async url2 => ({
    url: url2,
    data: await downloadImplementation({
      url: url2
    })
  })));
  return Object.fromEntries(downloadedImages.map(({
    url: url2,
    data
  }) => [url2.toString(), data]));
}
function convertPartToLanguageModelPart(part, downloadedAssets) {
  var _a172, _b2, _c, _d;
  if (part.type === "text") {
    return {
      type: "text",
      text: part.text,
      providerMetadata: (_a172 = part.providerOptions) != null ? _a172 : part.experimental_providerMetadata
    };
  }
  let mimeType = part.mimeType;
  let data;
  let content;
  let normalizedData;
  const type2 = part.type;
  switch (type2) {
    case "image":
      data = part.image;
      break;
    case "file":
      data = part.data;
      break;
    default:
      throw new Error(`Unsupported part type: ${type2}`);
  }
  try {
    content = typeof data === "string" ? new URL(data) : data;
  } catch (error3) {
    content = data;
  }
  if (content instanceof URL) {
    if (content.protocol === "data:") {
      const {
        mimeType: dataUrlMimeType,
        base64Content
      } = splitDataUrl(content.toString());
      if (dataUrlMimeType == null || base64Content == null) {
        throw new Error(`Invalid data URL format in part ${type2}`);
      }
      mimeType = dataUrlMimeType;
      normalizedData = convertDataContentToUint8Array(base64Content);
    } else {
      const downloadedFile = downloadedAssets[content.toString()];
      if (downloadedFile) {
        normalizedData = downloadedFile.data;
        mimeType != null ? mimeType : mimeType = downloadedFile.mimeType;
      } else {
        normalizedData = content;
      }
    }
  } else {
    normalizedData = convertDataContentToUint8Array(content);
  }
  switch (type2) {
    case "image":
      {
        if (normalizedData instanceof Uint8Array) {
          mimeType = (_b2 = detectMimeType({
            data: normalizedData,
            signatures: imageMimeTypeSignatures
          })) != null ? _b2 : mimeType;
        }
        return {
          type: "image",
          image: normalizedData,
          mimeType,
          providerMetadata: (_c = part.providerOptions) != null ? _c : part.experimental_providerMetadata
        };
      }
    case "file":
      {
        if (mimeType == null) {
          throw new Error(`Mime type is missing for file part`);
        }
        return {
          type: "file",
          data: normalizedData instanceof Uint8Array ? convertDataContentToBase64String(normalizedData) : normalizedData,
          filename: part.filename,
          mimeType,
          providerMetadata: (_d = part.providerOptions) != null ? _d : part.experimental_providerMetadata
        };
      }
  }
}
function prepareCallSettings({
  maxTokens,
  temperature,
  topP,
  topK,
  presencePenalty,
  frequencyPenalty,
  stopSequences,
  seed
}) {
  if (maxTokens != null) {
    if (!Number.isInteger(maxTokens)) {
      throw new InvalidArgumentError2({
        parameter: "maxTokens",
        value: maxTokens,
        message: "maxTokens must be an integer"
      });
    }
    if (maxTokens < 1) {
      throw new InvalidArgumentError2({
        parameter: "maxTokens",
        value: maxTokens,
        message: "maxTokens must be >= 1"
      });
    }
  }
  if (temperature != null) {
    if (typeof temperature !== "number") {
      throw new InvalidArgumentError2({
        parameter: "temperature",
        value: temperature,
        message: "temperature must be a number"
      });
    }
  }
  if (topP != null) {
    if (typeof topP !== "number") {
      throw new InvalidArgumentError2({
        parameter: "topP",
        value: topP,
        message: "topP must be a number"
      });
    }
  }
  if (topK != null) {
    if (typeof topK !== "number") {
      throw new InvalidArgumentError2({
        parameter: "topK",
        value: topK,
        message: "topK must be a number"
      });
    }
  }
  if (presencePenalty != null) {
    if (typeof presencePenalty !== "number") {
      throw new InvalidArgumentError2({
        parameter: "presencePenalty",
        value: presencePenalty,
        message: "presencePenalty must be a number"
      });
    }
  }
  if (frequencyPenalty != null) {
    if (typeof frequencyPenalty !== "number") {
      throw new InvalidArgumentError2({
        parameter: "frequencyPenalty",
        value: frequencyPenalty,
        message: "frequencyPenalty must be a number"
      });
    }
  }
  if (seed != null) {
    if (!Number.isInteger(seed)) {
      throw new InvalidArgumentError2({
        parameter: "seed",
        value: seed,
        message: "seed must be an integer"
      });
    }
  }
  return {
    maxTokens,
    temperature: temperature != null ? temperature : 0,
    topP,
    topK,
    presencePenalty,
    frequencyPenalty,
    stopSequences: stopSequences != null && stopSequences.length > 0 ? stopSequences : void 0,
    seed
  };
}
function attachmentsToParts(attachments) {
  var _a172, _b2, _c;
  const parts = [];
  for (const attachment of attachments) {
    let url2;
    try {
      url2 = new URL(attachment.url);
    } catch (error3) {
      throw new Error(`Invalid URL: ${attachment.url}`);
    }
    switch (url2.protocol) {
      case "http:":
      case "https:":
        {
          if ((_a172 = attachment.contentType) == null ? void 0 : _a172.startsWith("image/")) {
            parts.push({
              type: "image",
              image: url2
            });
          } else {
            if (!attachment.contentType) {
              throw new Error("If the attachment is not an image, it must specify a content type");
            }
            parts.push({
              type: "file",
              data: url2,
              mimeType: attachment.contentType
            });
          }
          break;
        }
      case "data:":
        {
          let header;
          let base64Content;
          let mimeType;
          try {
            [header, base64Content] = attachment.url.split(",");
            mimeType = header.split(";")[0].split(":")[1];
          } catch (error3) {
            throw new Error(`Error processing data URL: ${attachment.url}`);
          }
          if (mimeType == null || base64Content == null) {
            throw new Error(`Invalid data URL format: ${attachment.url}`);
          }
          if ((_b2 = attachment.contentType) == null ? void 0 : _b2.startsWith("image/")) {
            parts.push({
              type: "image",
              image: convertDataContentToUint8Array(base64Content)
            });
          } else if ((_c = attachment.contentType) == null ? void 0 : _c.startsWith("text/")) {
            parts.push({
              type: "text",
              text: convertUint8ArrayToText(convertDataContentToUint8Array(base64Content))
            });
          } else {
            if (!attachment.contentType) {
              throw new Error("If the attachment is not an image or text, it must specify a content type");
            }
            parts.push({
              type: "file",
              data: base64Content,
              mimeType: attachment.contentType
            });
          }
          break;
        }
      default:
        {
          throw new Error(`Unsupported URL protocol: ${url2.protocol}`);
        }
    }
  }
  return parts;
}
function convertToCoreMessages(messages, options2) {
  var _a172, _b2;
  const tools = (_a172 = options2 == null ? void 0 : options2.tools) != null ? _a172 : {};
  const coreMessages = [];
  for (let i = 0; i < messages.length; i++) {
    const message = messages[i];
    const isLastMessage = i === messages.length - 1;
    const {
      role,
      content,
      experimental_attachments
    } = message;
    switch (role) {
      case "system":
        {
          coreMessages.push({
            role: "system",
            content
          });
          break;
        }
      case "user":
        {
          if (message.parts == null) {
            coreMessages.push({
              role: "user",
              content: experimental_attachments ? [{
                type: "text",
                text: content
              }, ...attachmentsToParts(experimental_attachments)] : content
            });
          } else {
            const textParts = message.parts.filter(part => part.type === "text").map(part => ({
              type: "text",
              text: part.text
            }));
            coreMessages.push({
              role: "user",
              content: experimental_attachments ? [...textParts, ...attachmentsToParts(experimental_attachments)] : textParts
            });
          }
          break;
        }
      case "assistant":
        {
          if (message.parts != null) {
            let processBlock2 = function () {
              const content2 = [];
              for (const part of block) {
                switch (part.type) {
                  case "file":
                  case "text":
                    {
                      content2.push(part);
                      break;
                    }
                  case "reasoning":
                    {
                      for (const detail of part.details) {
                        switch (detail.type) {
                          case "text":
                            content2.push({
                              type: "reasoning",
                              text: detail.text,
                              signature: detail.signature
                            });
                            break;
                          case "redacted":
                            content2.push({
                              type: "redacted-reasoning",
                              data: detail.data
                            });
                            break;
                        }
                      }
                      break;
                    }
                  case "tool-invocation":
                    content2.push({
                      type: "tool-call",
                      toolCallId: part.toolInvocation.toolCallId,
                      toolName: part.toolInvocation.toolName,
                      args: part.toolInvocation.args
                    });
                    break;
                  default:
                    {
                      const _exhaustiveCheck = part;
                      throw new Error(`Unsupported part: ${_exhaustiveCheck}`);
                    }
                }
              }
              coreMessages.push({
                role: "assistant",
                content: content2
              });
              const stepInvocations = block.filter(part => part.type === "tool-invocation").map(part => part.toolInvocation);
              if (stepInvocations.length > 0) {
                coreMessages.push({
                  role: "tool",
                  content: stepInvocations.map(toolInvocation => {
                    if (!("result" in toolInvocation)) {
                      throw new MessageConversionError({
                        originalMessage: message,
                        message: "ToolInvocation must have a result: " + JSON.stringify(toolInvocation)
                      });
                    }
                    const {
                      toolCallId,
                      toolName,
                      result
                    } = toolInvocation;
                    const tool2 = tools[toolName];
                    return (tool2 == null ? void 0 : tool2.experimental_toToolResultContent) != null ? {
                      type: "tool-result",
                      toolCallId,
                      toolName,
                      result: tool2.experimental_toToolResultContent(result),
                      experimental_content: tool2.experimental_toToolResultContent(result)
                    } : {
                      type: "tool-result",
                      toolCallId,
                      toolName,
                      result
                    };
                  })
                });
              }
              block = [];
              blockHasToolInvocations = false;
              currentStep++;
            };
            var processBlock = processBlock2;
            let currentStep = 0;
            let blockHasToolInvocations = false;
            let block = [];
            for (const part of message.parts) {
              switch (part.type) {
                case "text":
                  {
                    if (blockHasToolInvocations) {
                      processBlock2();
                    }
                    block.push(part);
                    break;
                  }
                case "file":
                case "reasoning":
                  {
                    block.push(part);
                    break;
                  }
                case "tool-invocation":
                  {
                    if (((_b2 = part.toolInvocation.step) != null ? _b2 : 0) !== currentStep) {
                      processBlock2();
                    }
                    block.push(part);
                    blockHasToolInvocations = true;
                    break;
                  }
              }
            }
            processBlock2();
            break;
          }
          const toolInvocations = message.toolInvocations;
          if (toolInvocations == null || toolInvocations.length === 0) {
            coreMessages.push({
              role: "assistant",
              content
            });
            break;
          }
          const maxStep = toolInvocations.reduce((max, toolInvocation) => {
            var _a18;
            return Math.max(max, (_a18 = toolInvocation.step) != null ? _a18 : 0);
          }, 0);
          for (let i2 = 0; i2 <= maxStep; i2++) {
            const stepInvocations = toolInvocations.filter(toolInvocation => {
              var _a18;
              return ((_a18 = toolInvocation.step) != null ? _a18 : 0) === i2;
            });
            if (stepInvocations.length === 0) {
              continue;
            }
            coreMessages.push({
              role: "assistant",
              content: [...(isLastMessage && content && i2 === 0 ? [{
                type: "text",
                text: content
              }] : []), ...stepInvocations.map(({
                toolCallId,
                toolName,
                args
              }) => ({
                type: "tool-call",
                toolCallId,
                toolName,
                args
              }))]
            });
            coreMessages.push({
              role: "tool",
              content: stepInvocations.map(toolInvocation => {
                if (!("result" in toolInvocation)) {
                  throw new MessageConversionError({
                    originalMessage: message,
                    message: "ToolInvocation must have a result: " + JSON.stringify(toolInvocation)
                  });
                }
                const {
                  toolCallId,
                  toolName,
                  result
                } = toolInvocation;
                const tool2 = tools[toolName];
                return (tool2 == null ? void 0 : tool2.experimental_toToolResultContent) != null ? {
                  type: "tool-result",
                  toolCallId,
                  toolName,
                  result: tool2.experimental_toToolResultContent(result),
                  experimental_content: tool2.experimental_toToolResultContent(result)
                } : {
                  type: "tool-result",
                  toolCallId,
                  toolName,
                  result
                };
              })
            });
          }
          if (content && !isLastMessage) {
            coreMessages.push({
              role: "assistant",
              content
            });
          }
          break;
        }
      case "data":
        {
          break;
        }
      default:
        {
          const _exhaustiveCheck = role;
          throw new MessageConversionError({
            originalMessage: message,
            message: `Unsupported role: ${_exhaustiveCheck}`
          });
        }
    }
  }
  return coreMessages;
}
function standardizePrompt({
  prompt,
  tools
}) {
  if (prompt.prompt == null && prompt.messages == null) {
    throw new InvalidPromptError({
      prompt,
      message: "prompt or messages must be defined"
    });
  }
  if (prompt.prompt != null && prompt.messages != null) {
    throw new InvalidPromptError({
      prompt,
      message: "prompt and messages cannot be defined at the same time"
    });
  }
  if (prompt.system != null && typeof prompt.system !== "string") {
    throw new InvalidPromptError({
      prompt,
      message: "system must be a string"
    });
  }
  if (prompt.prompt != null) {
    if (typeof prompt.prompt !== "string") {
      throw new InvalidPromptError({
        prompt,
        message: "prompt must be a string"
      });
    }
    return {
      type: "prompt",
      system: prompt.system,
      messages: [{
        role: "user",
        content: prompt.prompt
      }]
    };
  }
  if (prompt.messages != null) {
    const promptType = detectPromptType(prompt.messages);
    const messages = promptType === "ui-messages" ? convertToCoreMessages(prompt.messages, {
      tools
    }) : prompt.messages;
    if (messages.length === 0) {
      throw new InvalidPromptError({
        prompt,
        message: "messages must not be empty"
      });
    }
    const validationResult = safeValidateTypes({
      value: messages,
      schema: external_exports.array(coreMessageSchema)
    });
    if (!validationResult.success) {
      throw new InvalidPromptError({
        prompt,
        message: ["message must be a CoreMessage or a UI message", `Validation error: ${validationResult.error.message}`].join("\n"),
        cause: validationResult.error
      });
    }
    return {
      type: "messages",
      messages,
      system: prompt.system
    };
  }
  throw new Error("unreachable");
}
function detectPromptType(prompt) {
  if (!Array.isArray(prompt)) {
    throw new InvalidPromptError({
      prompt,
      message: ["messages must be an array of CoreMessage or UIMessage", `Received non-array value: ${JSON.stringify(prompt)}`].join("\n"),
      cause: prompt
    });
  }
  if (prompt.length === 0) {
    return "messages";
  }
  const characteristics = prompt.map(detectSingleMessageCharacteristics);
  if (characteristics.some(c => c === "has-ui-specific-parts")) {
    return "ui-messages";
  }
  const nonMessageIndex = characteristics.findIndex(c => c !== "has-core-specific-parts" && c !== "message");
  if (nonMessageIndex === -1) {
    return "messages";
  }
  throw new InvalidPromptError({
    prompt,
    message: ["messages must be an array of CoreMessage or UIMessage", `Received message of type: "${characteristics[nonMessageIndex]}" at index ${nonMessageIndex}`, `messages[${nonMessageIndex}]: ${JSON.stringify(prompt[nonMessageIndex])}`].join("\n"),
    cause: prompt
  });
}
function detectSingleMessageCharacteristics(message) {
  if (typeof message === "object" && message !== null && (message.role === "function" || message.role === "data" || "toolInvocations" in message || "parts" in message || "experimental_attachments" in message)) {
    return "has-ui-specific-parts";
  } else if (typeof message === "object" && message !== null && "content" in message && (Array.isArray(message.content) || "experimental_providerMetadata" in message || "providerOptions" in message)) {
    return "has-core-specific-parts";
  } else if (typeof message === "object" && message !== null && "role" in message && "content" in message && typeof message.content === "string" && ["system", "user", "assistant", "tool"].includes(message.role)) {
    return "message";
  } else {
    return "other";
  }
}
function calculateLanguageModelUsage({
  promptTokens,
  completionTokens
}) {
  return {
    promptTokens,
    completionTokens,
    totalTokens: promptTokens + completionTokens
  };
}
function addLanguageModelUsage(usage1, usage2) {
  return {
    promptTokens: usage1.promptTokens + usage2.promptTokens,
    completionTokens: usage1.completionTokens + usage2.completionTokens,
    totalTokens: usage1.totalTokens + usage2.totalTokens
  };
}
function injectJsonInstruction({
  prompt,
  schema: schema2,
  schemaPrefix = schema2 != null ? DEFAULT_SCHEMA_PREFIX : void 0,
  schemaSuffix = schema2 != null ? DEFAULT_SCHEMA_SUFFIX : DEFAULT_GENERIC_SUFFIX
}) {
  return [prompt != null && prompt.length > 0 ? prompt : void 0, prompt != null && prompt.length > 0 ? "" : void 0, schemaPrefix, schema2 != null ? JSON.stringify(schema2) : void 0, schemaSuffix].filter(line => line != null).join("\n");
}
function createAsyncIterableStream(source) {
  const stream3 = source.pipeThrough(new TransformStream());
  stream3[Symbol.asyncIterator] = () => {
    const reader = stream3.getReader();
    return {
      async next() {
        const {
          done,
          value
        } = await reader.read();
        return done ? {
          done: true,
          value: void 0
        } : {
          done: false,
          value
        };
      }
    };
  };
  return stream3;
}
function stringifyForTelemetry(prompt) {
  const processedPrompt = prompt.map(message => {
    return {
      ...message,
      content: typeof message.content === "string" ? message.content : message.content.map(processPart)
    };
  });
  return JSON.stringify(processedPrompt);
}
function processPart(part) {
  if (part.type === "image") {
    return {
      ...part,
      image: part.image instanceof Uint8Array ? convertDataContentToBase64String(part.image) : part.image
    };
  }
  return part;
}
function createResolvablePromise() {
  let resolve31;
  let reject2;
  const promise = new Promise((res, rej) => {
    resolve31 = res;
    reject2 = rej;
  });
  return {
    promise,
    resolve: resolve31,
    reject: reject2
  };
}
function createStitchableStream() {
  let innerStreamReaders = [];
  let controller = null;
  let isClosed = false;
  let waitForNewStream = createResolvablePromise();
  const processPull = async () => {
    if (isClosed && innerStreamReaders.length === 0) {
      controller == null ? void 0 : controller.close();
      return;
    }
    if (innerStreamReaders.length === 0) {
      waitForNewStream = createResolvablePromise();
      await waitForNewStream.promise;
      return processPull();
    }
    try {
      const {
        value,
        done
      } = await innerStreamReaders[0].read();
      if (done) {
        innerStreamReaders.shift();
        if (innerStreamReaders.length > 0) {
          await processPull();
        } else if (isClosed) {
          controller == null ? void 0 : controller.close();
        }
      } else {
        controller == null ? void 0 : controller.enqueue(value);
      }
    } catch (error3) {
      controller == null ? void 0 : controller.error(error3);
      innerStreamReaders.shift();
      if (isClosed && innerStreamReaders.length === 0) {
        controller == null ? void 0 : controller.close();
      }
    }
  };
  return {
    stream: new ReadableStream({
      start(controllerParam) {
        controller = controllerParam;
      },
      pull: processPull,
      async cancel() {
        for (const reader of innerStreamReaders) {
          await reader.cancel();
        }
        innerStreamReaders = [];
        isClosed = true;
      }
    }),
    addStream: innerStream => {
      if (isClosed) {
        throw new Error("Cannot add inner stream: outer stream is closed");
      }
      innerStreamReaders.push(innerStream.getReader());
      waitForNewStream.resolve();
    },
    close: () => {
      isClosed = true;
      waitForNewStream.resolve();
      if (innerStreamReaders.length === 0) {
        controller == null ? void 0 : controller.close();
      }
    },
    terminate: () => {
      isClosed = true;
      waitForNewStream.resolve();
      innerStreamReaders.forEach(reader => reader.cancel());
      innerStreamReaders = [];
      controller == null ? void 0 : controller.close();
    }
  };
}
function now() {
  var _a172, _b2;
  return (_b2 = (_a172 = globalThis == null ? void 0 : globalThis.performance) == null ? void 0 : _a172.now()) != null ? _b2 : Date.now();
}
function isNonEmptyObject(object22) {
  return object22 != null && Object.keys(object22).length > 0;
}
function prepareToolsAndToolChoice({
  tools,
  toolChoice,
  activeTools
}) {
  if (!isNonEmptyObject(tools)) {
    return {
      tools: void 0,
      toolChoice: void 0
    };
  }
  const filteredTools = activeTools != null ? Object.entries(tools).filter(([name17]) => activeTools.includes(name17)) : Object.entries(tools);
  return {
    tools: filteredTools.map(([name17, tool2]) => {
      const toolType = tool2.type;
      switch (toolType) {
        case void 0:
        case "function":
          return {
            type: "function",
            name: name17,
            description: tool2.description,
            parameters: asSchema(tool2.parameters).jsonSchema
          };
        case "provider-defined":
          return {
            type: "provider-defined",
            name: name17,
            id: tool2.id,
            args: tool2.args
          };
        default:
          {
            const exhaustiveCheck = toolType;
            throw new Error(`Unsupported tool type: ${exhaustiveCheck}`);
          }
      }
    }),
    toolChoice: toolChoice == null ? {
      type: "auto"
    } : typeof toolChoice === "string" ? {
      type: toolChoice
    } : {
      type: "tool",
      toolName: toolChoice.toolName
    }
  };
}
function splitOnLastWhitespace(text22) {
  const match2 = text22.match(lastWhitespaceRegexp);
  return match2 ? {
    prefix: match2[1],
    whitespace: match2[2],
    suffix: match2[3]
  } : void 0;
}
async function parseToolCall({
  toolCall,
  tools,
  repairToolCall,
  system,
  messages
}) {
  if (tools == null) {
    throw new NoSuchToolError({
      toolName: toolCall.toolName
    });
  }
  try {
    return await doParseToolCall({
      toolCall,
      tools
    });
  } catch (error3) {
    if (repairToolCall == null || !(NoSuchToolError.isInstance(error3) || InvalidToolArgumentsError.isInstance(error3))) {
      throw error3;
    }
    let repairedToolCall = null;
    try {
      repairedToolCall = await repairToolCall({
        toolCall,
        tools,
        parameterSchema: ({
          toolName
        }) => asSchema(tools[toolName].parameters).jsonSchema,
        system,
        messages,
        error: error3
      });
    } catch (repairError) {
      throw new ToolCallRepairError({
        cause: repairError,
        originalError: error3
      });
    }
    if (repairedToolCall == null) {
      throw error3;
    }
    return await doParseToolCall({
      toolCall: repairedToolCall,
      tools
    });
  }
}
async function doParseToolCall({
  toolCall,
  tools
}) {
  const toolName = toolCall.toolName;
  const tool2 = tools[toolName];
  if (tool2 == null) {
    throw new NoSuchToolError({
      toolName: toolCall.toolName,
      availableTools: Object.keys(tools)
    });
  }
  const schema2 = asSchema(tool2.parameters);
  const parseResult = toolCall.args.trim() === "" ? safeValidateTypes({
    value: {},
    schema: schema2
  }) : safeParseJSON({
    text: toolCall.args,
    schema: schema2
  });
  if (parseResult.success === false) {
    throw new InvalidToolArgumentsError({
      toolName,
      toolArgs: toolCall.args,
      cause: parseResult.error
    });
  }
  return {
    type: "tool-call",
    toolCallId: toolCall.toolCallId,
    toolName,
    args: parseResult.value
  };
}
function asReasoningText(reasoning) {
  const reasoningText = reasoning.filter(part => part.type === "text").map(part => part.text).join("");
  return reasoningText.length > 0 ? reasoningText : void 0;
}
function toResponseMessages({
  text: text22 = "",
  files,
  reasoning,
  tools,
  toolCalls,
  toolResults,
  messageId,
  generateMessageId
}) {
  const responseMessages = [];
  const content = [];
  if (reasoning.length > 0) {
    content.push(...reasoning.map(part => part.type === "text" ? {
      ...part,
      type: "reasoning"
    } : {
      ...part,
      type: "redacted-reasoning"
    }));
  }
  if (files.length > 0) {
    content.push(...files.map(file => ({
      type: "file",
      data: file.base64,
      mimeType: file.mimeType
    })));
  }
  if (text22.length > 0) {
    content.push({
      type: "text",
      text: text22
    });
  }
  if (toolCalls.length > 0) {
    content.push(...toolCalls);
  }
  if (content.length > 0) {
    responseMessages.push({
      role: "assistant",
      content,
      id: messageId
    });
  }
  if (toolResults.length > 0) {
    responseMessages.push({
      role: "tool",
      id: generateMessageId(),
      content: toolResults.map(toolResult => {
        const tool2 = tools[toolResult.toolName];
        return (tool2 == null ? void 0 : tool2.experimental_toToolResultContent) != null ? {
          type: "tool-result",
          toolCallId: toolResult.toolCallId,
          toolName: toolResult.toolName,
          result: tool2.experimental_toToolResultContent(toolResult.result),
          experimental_content: tool2.experimental_toToolResultContent(toolResult.result)
        } : {
          type: "tool-result",
          toolCallId: toolResult.toolCallId,
          toolName: toolResult.toolName,
          result: toolResult.result
        };
      })
    });
  }
  return responseMessages;
}
function asArray(value) {
  return value === void 0 ? [] : Array.isArray(value) ? value : [value];
}
async function consumeStream({
  stream: stream3,
  onError
}) {
  const reader = stream3.getReader();
  try {
    while (true) {
      const {
        done
      } = await reader.read();
      if (done) break;
    }
  } catch (error3) {
    onError == null ? void 0 : onError(error3);
  } finally {
    reader.releaseLock();
  }
}