function isSafeFuzzyModelSuffix(suffix) {
  const firstPart = suffix.split("-")[0];
  return SAFE_FUZZY_MODEL_SUFFIXES.has(firstPart);
}
function modelIdTail(modelId) {
  const slashIndex = modelId.lastIndexOf("/");
  return slashIndex === -1 ? modelId : modelId.slice(slashIndex + 1);
}
var SAFE_FUZZY_MODEL_SUFFIXES;
var init_model_match = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/model-match.js"() {
    "use strict";

    SAFE_FUZZY_MODEL_SUFFIXES = new Set(["preview"]);
  }
});
function getLocalAgentUserAgent(userAgent) {
  return userAgent !== void 0 && userAgent !== "" ? userAgent : DEFAULT_LOCAL_AGENT_USER_AGENT;
}
function localAgentRequestHeaders(options2) {
  return {
    ...options2.customHeaders,
    "User-Agent": getLocalAgentUserAgent(options2.userAgent)
  };
}
function createLocalAgentUserAgentFetch(userAgent, baseFetch = fetch, customHeaders) {
  return (input, init) => {
    const headers = new Headers(input instanceof Request ? input.headers : void 0);
    if (init?.headers !== void 0) {
      new Headers(init.headers).forEach((value, key) => {
        headers.set(key, value);
      });
    }
    if (customHeaders !== void 0) {
      for (const [name17, value] of Object.entries(customHeaders)) {
        headers.set(name17, value);
      }
    }
    headers.set("User-Agent", getLocalAgentUserAgent(userAgent));
    return baseFetch(input, {
      ...init,
      headers
    });
  };
}
var DEFAULT_LOCAL_AGENT_USER_AGENT;
var init_user_agent = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/user-agent.js"() {
    "use strict";

    DEFAULT_LOCAL_AGENT_USER_AGENT = "Cursor-CLI/unknown";
  }
});
async function probeGatewayModel(options2) {
  const probe = await readGatewayModelProbe(options2);
  return typeof probe === "string" ? void 0 : probe;
}
async function readGatewayModelProbe(options2) {
  const data = await fetchGatewayModelCatalog(options2);
  if (typeof data === "string") {
    return data;
  }
  return {
    entry: findModelEntry(data, options2.modelId),
    extendedCapabilitiesDetected: catalogAdvertisesExtendedCapabilities(data)
  };
}
function openAICompatibleModelEndpointForApiTypes(apiTypes) {
  if (apiTypes.includes("responses") || apiTypes.includes("openai_responses")) {
    return "responses";
  }
  if (apiTypes.includes("chat_completions") || apiTypes.includes("openai_chat")) {
    return "chat_completions";
  }
  return void 0;
}
function providerEndpoint(baseUrl, path57) {
  const trimmed = baseUrl.replace(/\/+$/u, "");
  const withoutKnownEndpoint = trimmed.replace(/\/chat\/completions$/u, "").replace(/\/responses$/u, "").replace(/\/messages$/u, "");
  return `${withoutKnownEndpoint}${path57}`;
}
function compareHeaderCacheLines(left, right) {
  if (left < right) {
    return -1;
  }
  if (left > right) {
    return 1;
  }
  return 0;
}
function modelCatalogCacheKey(options2) {
  const headers = Object.entries(options2.customHeaders ?? {}).map(([name17, value]) => `${name17.toLowerCase()}:${value}`).sort(compareHeaderCacheLines).join("\n");
  return [options2.baseUrl, options2.apiKey ?? "", options2.apiKeyHelper === void 0 ? "" : localApiKeyHelperCacheKey(options2.apiKeyHelper), headers].join("\0");
}
async function fetchGatewayModelCatalog(options2) {
  const cacheKey2 = modelCatalogCacheKey(options2);
  const cached2 = modelCatalogCache.get(cacheKey2);
  if (cached2 !== void 0) {
    return cached2;
  }
  const inflight = modelCatalogInflight.get(cacheKey2);
  if (inflight !== void 0) {
    return inflight;
  }
  const request3 = fetchModelCatalogData(options2).then(data => {
    if (typeof data !== "string") {
      modelCatalogCache.set(cacheKey2, data);
    }
    return data;
  }).finally(() => {
    modelCatalogInflight.delete(cacheKey2);
  });
  modelCatalogInflight.set(cacheKey2, request3);
  return request3;
}
async function fetchModelCatalogData(options2) {
  const controller = new AbortController();
  try {
    const init = {
      method: "GET",
      headers: {
        ...localAgentRequestHeaders(options2),
        ...(options2.apiKey !== void 0 ? {
          authorization: `Bearer ${options2.apiKey}`
        } : {})
      },
      signal: controller.signal
    };
    const doFetch = await probeFetch(options2);
    const read = async () => {
      const response = await doFetch(providerEndpoint(options2.baseUrl, "/models"), init);
      if (!response.ok) {
        return response.status >= 500 ? "no-answer" : "unusable-answer";
      }
      const body = await response.json();
      return parseModelCatalogResponse(body) ?? "unusable-answer";
    };
    return await withTimeout(read(), options2.timeoutMs ?? MODEL_ENTRY_PROBE_TIMEOUT_MS, "gateway /models probe timed out");
  } catch {
    controller.abort();
    return "no-answer";
  }
}
async function probeFetch(options2) {
  const baseFetch = options2.fetchImpl ?? fetch;
  if (options2.apiKey !== void 0 || options2.apiKeyHelper === void 0) {
    return baseFetch;
  }
  const helper = getLocalApiKeyHelper(options2.apiKeyHelper);
  await helper.getApiKey();
  return createHelperAuthorizedFetch(baseFetch, helper);
}
function findModelEntry(body, modelId) {
  const items = extractModelCatalogEntries(body);
  const providerModels = items.map(item => ({
    id: item.id.trim()
  }));
  const matchedModelId = findProviderModelIdForCatalogModel(modelId, providerModels);
  if (matchedModelId === void 0) {
    return void 0;
  }
  const matchedItem = items.find(item => item.id.trim() === matchedModelId);
  if (matchedItem === void 0) {
    return void 0;
  }
  return makeModelEntry(matchedItem, matchedModelId);
}
function makeModelEntry(item, modelId) {
  return {
    modelId,
    apiTypes: item.api_types ?? [],
    contextLength: positiveInteger(item.capabilities?.context_length),
    longContextThresholdTokens: positiveInteger(item.long_context_threshold_tokens),
    maxOutputTokens: positiveInteger(item.capabilities?.max_output_tokens),
    ...(item.capabilities?.supports_vision !== void 0 ? {
      supportsVision: item.capabilities.supports_vision
    } : {}),
    ...(item.capabilities?.reasoning_effort !== void 0 ? {
      reasoningEffortValues: [...item.capabilities.reasoning_effort]
    } : {})
  };
}
function positiveInteger(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : void 0;
}
var MODEL_ENTRY_PROBE_TIMEOUT_MS, modelCatalogCache, modelCatalogInflight;
var init_model_catalog_probe = __esm({
  "../agent-host/dist/agentAdapter/provider-runtime/model-catalog-probe.js"() {
    "use strict";

    init_dist3();
    init_api_key_helper();
    init_helper_authorized_fetch();
    init_model_catalog();
    init_model_match();
    init_user_agent();
    MODEL_ENTRY_PROBE_TIMEOUT_MS = 2e3;
    modelCatalogCache = new Map();
    modelCatalogInflight = new Map();
  }
});
function convertToOpenAIChatMessages({
  prompt,
  useLegacyFunctionCalling = false,
  systemMessageMode = "system"
}) {
  const messages = [];
  const warnings = [];
  for (const {
    role,
    content
  } of prompt) {
    switch (role) {
      case "system":
        {
          switch (systemMessageMode) {
            case "system":
              {
                messages.push({
                  role: "system",
                  content
                });
                break;
              }
            case "developer":
              {
                messages.push({
                  role: "developer",
                  content
                });
                break;
              }
            case "remove":
              {
                warnings.push({
                  type: "other",
                  message: "system messages are removed for this model"
                });
                break;
              }
            default:
              {
                const _exhaustiveCheck = systemMessageMode;
                throw new Error(`Unsupported system message mode: ${_exhaustiveCheck}`);
              }
          }
          break;
        }
      case "user":
        {
          if (content.length === 1 && content[0].type === "text") {
            messages.push({
              role: "user",
              content: content[0].text
            });
            break;
          }
          messages.push({
            role: "user",
            content: content.map((part, index) => {
              var _a18, _b2, _c, _d;
              switch (part.type) {
                case "text":
                  {
                    return {
                      type: "text",
                      text: part.text
                    };
                  }
                case "image":
                  {
                    return {
                      type: "image_url",
                      image_url: {
                        url: part.image instanceof URL ? part.image.toString() : `data:${(_a18 = part.mimeType) != null ? _a18 : "image/jpeg"};base64,${convertUint8ArrayToBase64(part.image)}`,
                        detail: (_c = (_b2 = part.providerMetadata) == null ? void 0 : _b2.openai) == null ? void 0 : _c.imageDetail
                      }
                    };
                  }
                case "file":
                  {
                    if (part.data instanceof URL) {
                      throw new UnsupportedFunctionalityError({
                        functionality: "'File content parts with URL data' functionality not supported."
                      });
                    }
                    switch (part.mimeType) {
                      case "audio/wav":
                        {
                          return {
                            type: "input_audio",
                            input_audio: {
                              data: part.data,
                              format: "wav"
                            }
                          };
                        }
                      case "audio/mp3":
                      case "audio/mpeg":
                        {
                          return {
                            type: "input_audio",
                            input_audio: {
                              data: part.data,
                              format: "mp3"
                            }
                          };
                        }
                      case "application/pdf":
                        {
                          return {
                            type: "file",
                            file: {
                              filename: (_d = part.filename) != null ? _d : `part-${index}.pdf`,
                              file_data: `data:application/pdf;base64,${part.data}`
                            }
                          };
                        }
                      default:
                        {
                          throw new UnsupportedFunctionalityError({
                            functionality: `File content part type ${part.mimeType} in user messages`
                          });
                        }
                    }
                  }
              }
            })
          });
          break;
        }
      case "assistant":
        {
          let text4 = "";
          const toolCalls = [];
          for (const part of content) {
            switch (part.type) {
              case "text":
                {
                  text4 += part.text;
                  break;
                }
              case "tool-call":
                {
                  toolCalls.push({
                    id: part.toolCallId,
                    type: "function",
                    function: {
                      name: part.toolName,
                      arguments: JSON.stringify(part.args)
                    }
                  });
                  break;
                }
            }
          }
          if (useLegacyFunctionCalling) {
            if (toolCalls.length > 1) {
              throw new UnsupportedFunctionalityError({
                functionality: "useLegacyFunctionCalling with multiple tool calls in one message"
              });
            }
            messages.push({
              role: "assistant",
              content: text4,
              function_call: toolCalls.length > 0 ? toolCalls[0].function : void 0
            });
          } else {
            messages.push({
              role: "assistant",
              content: text4,
              tool_calls: toolCalls.length > 0 ? toolCalls : void 0
            });
          }
          break;
        }
      case "tool":
        {
          for (const toolResponse of content) {
            if (useLegacyFunctionCalling) {
              messages.push({
                role: "function",
                name: toolResponse.toolName,
                content: typeof toolResponse.result === "string" ? toolResponse.result : JSON.stringify(toolResponse.result)
              });
            } else {
              messages.push({
                role: "tool",
                tool_call_id: toolResponse.toolCallId,
                content: typeof toolResponse.result === "string" ? toolResponse.result : JSON.stringify(toolResponse.result)
              });
            }
          }
          break;
        }
      default:
        {
          const _exhaustiveCheck = role;
          throw new Error(`Unsupported role: ${_exhaustiveCheck}`);
        }
    }
  }
  return {
    messages,
    warnings
  };
}
function mapOpenAIChatLogProbsOutput(logprobs) {
  var _a18, _b2;
  return (_b2 = (_a18 = logprobs == null ? void 0 : logprobs.content) == null ? void 0 : _a18.map(({
    token,
    logprob,
    top_logprobs
  }) => ({
    token,
    logprob,
    topLogprobs: top_logprobs ? top_logprobs.map(({
      token: token2,
      logprob: logprob2
    }) => ({
      token: token2,
      logprob: logprob2
    })) : []
  }))) != null ? _b2 : void 0;
}
function mapOpenAIFinishReason(finishReason) {
  switch (finishReason) {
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
function getResponseMetadata({
  id,
  model,
  created
}) {
  return {
    id: id != null ? id : void 0,
    modelId: model != null ? model : void 0,
    timestamp: created != null ? new Date(created * 1e3) : void 0
  };
}
function prepareTools({
  mode,
  useLegacyFunctionCalling = false,
  structuredOutputs
}) {
  var _a18;
  const tools = ((_a18 = mode.tools) == null ? void 0 : _a18.length) ? mode.tools : void 0;
  const toolWarnings = [];
  if (tools == null) {
    return {
      tools: void 0,
      tool_choice: void 0,
      toolWarnings
    };
  }
  const toolChoice = mode.toolChoice;
  if (useLegacyFunctionCalling) {
    const openaiFunctions = [];
    for (const tool of tools) {
      if (tool.type === "provider-defined") {
        toolWarnings.push({
          type: "unsupported-tool",
          tool
        });
      } else {
        openaiFunctions.push({
          name: tool.name,
          description: tool.description,
          parameters: tool.parameters
        });
      }
    }
    if (toolChoice == null) {
      return {
        functions: openaiFunctions,
        function_call: void 0,
        toolWarnings
      };
    }
    const type22 = toolChoice.type;
    switch (type22) {
      case "auto":
      case "none":
      case void 0:
        return {
          functions: openaiFunctions,
          function_call: void 0,
          toolWarnings
        };
      case "required":
        throw new UnsupportedFunctionalityError({
          functionality: "useLegacyFunctionCalling and toolChoice: required"
        });
      default:
        return {
          functions: openaiFunctions,
          function_call: {
            name: toolChoice.toolName
          },
          toolWarnings
        };
    }
  }
  const openaiTools2 = [];
  for (const tool of tools) {
    if (tool.type === "provider-defined") {
      toolWarnings.push({
        type: "unsupported-tool",
        tool
      });
    } else {
      openaiTools2.push({
        type: "function",
        function: {
          name: tool.name,
          description: tool.description,
          parameters: tool.parameters,
          strict: structuredOutputs ? true : void 0
        }
      });
    }
  }
  if (toolChoice == null) {
    return {
      tools: openaiTools2,
      tool_choice: void 0,
      toolWarnings
    };
  }
  const type2 = toolChoice.type;
  switch (type2) {
    case "auto":
    case "none":
    case "required":
      return {
        tools: openaiTools2,
        tool_choice: type2,
        toolWarnings
      };
    case "tool":
      return {
        tools: openaiTools2,
        tool_choice: {
          type: "function",
          function: {
            name: toolChoice.toolName
          }
        },
        toolWarnings
      };
    default:
      {
        const _exhaustiveCheck = type2;
        throw new UnsupportedFunctionalityError({
          functionality: `Unsupported tool choice type: ${_exhaustiveCheck}`
        });
      }
  }
}
function isReasoningModel(modelId) {
  return modelId.startsWith("o");
}
function isAudioModel(modelId) {
  return modelId.startsWith("gpt-4o-audio-preview");
}
function getSystemMessageMode(modelId) {
  var _a18, _b2;
  if (!isReasoningModel(modelId)) {
    return "system";
  }
  return (_b2 = (_a18 = reasoningModels[modelId]) == null ? void 0 : _a18.systemMessageMode) != null ? _b2 : "developer";
}
function convertToOpenAICompletionPrompt({
  prompt,
  inputFormat,
  user = "user",
  assistant = "assistant"
}) {
  if (inputFormat === "prompt" && prompt.length === 1 && prompt[0].role === "user" && prompt[0].content.length === 1 && prompt[0].content[0].type === "text") {
    return {
      prompt: prompt[0].content[0].text
    };
  }
  let text4 = "";
  if (prompt[0].role === "system") {
    text4 += `${prompt[0].content}

`;
    prompt = prompt.slice(1);
  }
  for (const {
    role,
    content
  } of prompt) {
    switch (role) {
      case "system":
        {
          throw new InvalidPromptError({
            message: "Unexpected system message in prompt: ${content}",
            prompt
          });
        }
      case "user":
        {
          const userMessage = content.map(part => {
            switch (part.type) {
              case "text":
                {
                  return part.text;
                }
              case "image":
                {
                  throw new UnsupportedFunctionalityError({
                    functionality: "images"
                  });
                }
            }
          }).join("");
          text4 += `${user}:
${userMessage}

`;
          break;
        }
      case "assistant":
        {
          const assistantMessage = content.map(part => {
            switch (part.type) {
              case "text":
                {
                  return part.text;
                }
              case "tool-call":
                {
                  throw new UnsupportedFunctionalityError({
                    functionality: "tool-call messages"
                  });
                }
            }
          }).join("");
          text4 += `${assistant}:
${assistantMessage}

`;
          break;
        }
      case "tool":
        {
          throw new UnsupportedFunctionalityError({
            functionality: "tool messages"
          });
        }
      default:
        {
          const _exhaustiveCheck = role;
          throw new Error(`Unsupported role: ${_exhaustiveCheck}`);
        }
    }
  }
  text4 += `${assistant}:
`;
  return {
    prompt: text4,
    stopSequences: [`
${user}:`]
  };
}
function mapOpenAICompletionLogProbs(logprobs) {
  return logprobs == null ? void 0 : logprobs.tokens.map((token, index) => ({
    token,
    logprob: logprobs.token_logprobs[index],
    topLogprobs: logprobs.top_logprobs ? Object.entries(logprobs.top_logprobs[index]).map(([token2, logprob]) => ({
      token: token2,
      logprob
    })) : []
  }));
}
function convertToolResultToOpenAIResponsesOutput(part) {
  const content = Array.isArray(part.content) ? part.content : [];
  if (content.some(contentPart => contentPart.type === "image")) {
    return content.map(contentPart => contentPart.type === "image" ? {
      type: "input_image",
      image_url: /^(data:|https?:\/\/)/.test(contentPart.data) ? contentPart.data : `data:${typeof contentPart.mimeType === "string" && contentPart.mimeType.trim() !== "" ? contentPart.mimeType : "image/png"};base64,${contentPart.data}`,
      detail: "auto"
    } : {
      type: "input_text",
      text: contentPart.text
    });
  }
  if (part.result === void 0) {
    return content.filter(contentPart => contentPart.type === "text").map(contentPart => contentPart.text).join("\n");
  }
  return typeof part.result === "string" ? part.result : JSON.stringify(part.result);
}
function convertToOpenAIResponsesMessages({
  prompt,
  systemMessageMode
}) {
  const messages = [];
  const warnings = [];
  for (const {
    role,
    content
  } of prompt) {
    switch (role) {
      case "system":
        {
          switch (systemMessageMode) {
            case "system":
              {
                messages.push({
                  role: "system",
                  content
                });
                break;
              }
            case "developer":
              {
                messages.push({
                  role: "developer",
                  content
                });
                break;
              }
            case "remove":
              {
                warnings.push({
                  type: "other",
                  message: "system messages are removed for this model"
                });
                break;
              }
            default:
              {
                const _exhaustiveCheck = systemMessageMode;
                throw new Error(`Unsupported system message mode: ${_exhaustiveCheck}`);
              }
          }
          break;
        }
      case "user":
        {
          messages.push({
            role: "user",
            content: content.map((part, index) => {
              var _a18, _b2, _c, _d;
              switch (part.type) {
                case "text":
                  {
                    return {
                      type: "input_text",
                      text: part.text
                    };
                  }
                case "image":
                  {
                    return {
                      type: "input_image",
                      image_url: part.image instanceof URL ? part.image.toString() : `data:${(_a18 = part.mimeType) != null ? _a18 : "image/jpeg"};base64,${convertUint8ArrayToBase64(part.image)}`,
                      detail: (_c = (_b2 = part.providerMetadata) == null ? void 0 : _b2.openai) == null ? void 0 : _c.imageDetail
                    };
                  }
                case "file":
                  {
                    if (part.data instanceof URL) {
                      throw new UnsupportedFunctionalityError({
                        functionality: "File URLs in user messages"
                      });
                    }
                    switch (part.mimeType) {
                      case "application/pdf":
                        {
                          return {
                            type: "input_file",
                            filename: (_d = part.filename) != null ? _d : `part-${index}.pdf`,
                            file_data: `data:application/pdf;base64,${part.data}`
                          };
                        }
                      default:
                        {
                          throw new UnsupportedFunctionalityError({
                            functionality: "Only PDF files are supported in user messages"
                          });
                        }
                    }
                  }
              }
            })
          });
          break;
        }
      case "assistant":
        {
          for (const part of content) {
            switch (part.type) {
              case "text":
                {
                  messages.push({
                    role: "assistant",
                    content: [{
                      type: "output_text",
                      text: part.text
                    }]
                  });
                  break;
                }
              case "tool-call":
                {
                  messages.push({
                    type: "function_call",
                    call_id: part.toolCallId,
                    name: part.toolName,
                    arguments: JSON.stringify(part.args)
                  });
                  break;
                }
            }
          }
          break;
        }
      case "tool":
        {
          for (const part of content) {
            messages.push({
              type: "function_call_output",
              call_id: part.toolCallId,
              output: convertToolResultToOpenAIResponsesOutput(part)
            });
          }
          break;
        }
      default:
        {
          const _exhaustiveCheck = role;
          throw new Error(`Unsupported role: ${_exhaustiveCheck}`);
        }
    }
  }
  return {
    messages,
    warnings
  };
}
function mapOpenAIResponseFinishReason({
  finishReason,
  hasToolCalls
}) {
  switch (finishReason) {
    case void 0:
    case null:
      return hasToolCalls ? "tool-calls" : "stop";
    case "max_output_tokens":
      return "length";
    case "content_filter":
      return "content-filter";
    default:
      return hasToolCalls ? "tool-calls" : "unknown";
  }
}
function prepareResponsesTools({
  mode,
  strict
}) {
  var _a18;
  const tools = ((_a18 = mode.tools) == null ? void 0 : _a18.length) ? mode.tools : void 0;
  const toolWarnings = [];
  if (tools == null) {
    return {
      tools: void 0,
      tool_choice: void 0,
      toolWarnings
    };
  }
  const toolChoice = mode.toolChoice;
  const openaiTools2 = [];
  for (const tool of tools) {
    switch (tool.type) {
      case "function":
        openaiTools2.push({
          type: "function",
          name: tool.name,
          description: tool.description,
          parameters: tool.parameters,
          strict: strict ? true : void 0
        });
        break;
      case "provider-defined":
        switch (tool.id) {
          case "openai.web_search_preview":
            openaiTools2.push({
              type: "web_search_preview",
              search_context_size: tool.args.searchContextSize,
              user_location: tool.args.userLocation
            });
            break;
          default:
            toolWarnings.push({
              type: "unsupported-tool",
              tool
            });
            break;
        }
        break;
      default:
        toolWarnings.push({
          type: "unsupported-tool",
          tool
        });
        break;
    }
  }
  if (toolChoice == null) {
    return {
      tools: openaiTools2,
      tool_choice: void 0,
      toolWarnings
    };
  }
  const type2 = toolChoice.type;
  switch (type2) {
    case "auto":
    case "none":
    case "required":
      return {
        tools: openaiTools2,
        tool_choice: type2,
        toolWarnings
      };
    case "tool":
      {
        if (toolChoice.toolName === "web_search_preview") {
          return {
            tools: openaiTools2,
            tool_choice: {
              type: "web_search_preview"
            },
            toolWarnings
          };
        }
        return {
          tools: openaiTools2,
          tool_choice: {
            type: "function",
            name: toolChoice.toolName
          },
          toolWarnings
        };
      }
    default:
      {
        const _exhaustiveCheck = type2;
        throw new UnsupportedFunctionalityError({
          functionality: `Unsupported tool choice type: ${_exhaustiveCheck}`
        });
      }
  }
}
function isTextDeltaChunk(chunk) {
  return chunk.type === "response.output_text.delta";
}
function isResponseOutputItemDoneChunk(chunk) {
  return chunk.type === "response.output_item.done";
}
function isResponseFinishedChunk(chunk) {
  return chunk.type === "response.completed" || chunk.type === "response.incomplete";
}
function isResponseCreatedChunk(chunk) {
  return chunk.type === "response.created";
}
function isResponseFunctionCallArgumentsDeltaChunk(chunk) {
  return chunk.type === "response.function_call_arguments.delta";
}
function isResponseOutputItemAddedChunk(chunk) {
  return chunk.type === "response.output_item.added";
}
function isResponseAnnotationAddedChunk(chunk) {
  return chunk.type === "response.output_text.annotation.added";
}
function isResponseReasoningSummaryTextDeltaChunk(chunk) {
  return chunk.type === "response.reasoning_summary_text.delta";
}
function isErrorChunk(chunk) {
  return chunk.type === "error";
}
function getResponsesModelConfig(modelId) {
  if (modelId.startsWith("o")) {
    if (modelId.startsWith("o1-mini") || modelId.startsWith("o1-preview")) {
      return {
        isReasoningModel: true,
        systemMessageMode: "remove",
        requiredAutoTruncation: false
      };
    }
    return {
      isReasoningModel: true,
      systemMessageMode: "developer",
      requiredAutoTruncation: false
    };
  }
  return {
    isReasoningModel: false,
    systemMessageMode: "system",
    requiredAutoTruncation: false
  };
}
function webSearchPreviewTool({
  searchContextSize,
  userLocation
} = {}) {
  return {
    type: "provider-defined",
    id: "openai.web_search_preview",
    args: {
      searchContextSize,
      userLocation
    },
    parameters: WebSearchPreviewParameters
  };
}
function createOpenAI(options2 = {}) {
  var _a18, _b2, _c;
  const baseURL = (_a18 = withoutTrailingSlash(options2.baseURL)) != null ? _a18 : "https://api.openai.com/v1";
  const compatibility = (_b2 = options2.compatibility) != null ? _b2 : "compatible";
  const providerName = (_c = options2.name) != null ? _c : "openai";
  const getHeaders = () => ({
    Authorization: `Bearer ${loadApiKey({
      apiKey: options2.apiKey,
      environmentVariableName: "OPENAI_API_KEY",
      description: "OpenAI"
    })}`,
    "OpenAI-Organization": options2.organization,
    "OpenAI-Project": options2.project,
    ...options2.headers
  });
  const createChatModel = (modelId, settings = {}) => new OpenAIChatLanguageModel(modelId, settings, {
    provider: `${providerName}.chat`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    compatibility,
    fetch: options2.fetch
  });
  const createCompletionModel = (modelId, settings = {}) => new OpenAICompletionLanguageModel(modelId, settings, {
    provider: `${providerName}.completion`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    compatibility,
    fetch: options2.fetch
  });
  const createEmbeddingModel = (modelId, settings = {}) => new OpenAIEmbeddingModel(modelId, settings, {
    provider: `${providerName}.embedding`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    fetch: options2.fetch
  });
  const createImageModel = (modelId, settings = {}) => new OpenAIImageModel(modelId, settings, {
    provider: `${providerName}.image`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    fetch: options2.fetch
  });
  const createTranscriptionModel = modelId => new OpenAITranscriptionModel(modelId, {
    provider: `${providerName}.transcription`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    fetch: options2.fetch
  });
  const createSpeechModel = modelId => new OpenAISpeechModel(modelId, {
    provider: `${providerName}.speech`,
    url: ({
      path: path57
    }) => `${baseURL}${path57}`,
    headers: getHeaders,
    fetch: options2.fetch
  });
  const createLanguageModel = (modelId, settings) => {
    if (new.target) {
      throw new Error("The OpenAI model function cannot be called with the new keyword.");
    }
    if (modelId === "gpt-3.5-turbo-instruct") {
      return createCompletionModel(modelId, settings);
    }
    return createChatModel(modelId, settings);
  };
  const createResponsesModel = modelId => {
    return new OpenAIResponsesLanguageModel(modelId, {
      provider: `${providerName}.responses`,
      url: ({
        path: path57
      }) => `${baseURL}${path57}`,
      headers: getHeaders,
      fetch: options2.fetch,
      onResponseEvent: options2.onResponseEvent
    });
  };
  const provider = function (modelId, settings) {
    return createLanguageModel(modelId, settings);
  };
  provider.languageModel = createLanguageModel;
  provider.chat = createChatModel;
  provider.completion = createCompletionModel;
  provider.responses = createResponsesModel;
  provider.embedding = createEmbeddingModel;
  provider.textEmbedding = createEmbeddingModel;
  provider.textEmbeddingModel = createEmbeddingModel;
  provider.image = createImageModel;
  provider.imageModel = createImageModel;
  provider.transcription = createTranscriptionModel;
  provider.transcriptionModel = createTranscriptionModel;
  provider.speech = createSpeechModel;
  provider.speechModel = createSpeechModel;
  provider.tools = openaiTools;
  return provider;
}
var openaiErrorDataSchema, openaiFailedResponseHandler, OpenAIChatLanguageModel, openaiTokenUsageSchema, openaiChatResponseSchema, openaiChatChunkSchema, reasoningModels, OpenAICompletionLanguageModel, openaiCompletionResponseSchema, openaiCompletionChunkSchema, OpenAIEmbeddingModel, openaiTextEmbeddingResponseSchema, modelMaxImagesPerCall, hasDefaultResponseFormat, OpenAIImageModel, openaiImageResponseSchema, openAIProviderOptionsSchema, languageMap, OpenAITranscriptionModel, openaiTranscriptionResponseSchema, OpenAIResponsesLanguageModel, usageSchema, textDeltaChunkSchema, responseFinishedChunkSchema, responseCreatedChunkSchema, responseOutputItemDoneSchema, responseFunctionCallArgumentsDeltaSchema, responseOutputItemAddedSchema, responseAnnotationAddedSchema, responseReasoningSummaryTextDeltaSchema, errorChunkSchema, openaiResponsesChunkSchema, openaiResponsesProviderOptionsSchema, WebSearchPreviewParameters, openaiTools, OpenAIProviderOptionsSchema, OpenAISpeechModel, openai;