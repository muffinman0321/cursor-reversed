async function executeMetaParentTaskTool(args) {
  const {
    parentCtx,
    interactionHandler,
    meta,
    taskArgs,
    parentModelInfo,
    resourceAccessor,
    options: options2
  } = args;
  const resolvedPrompt = await resolveMetaParentPrompt({
    parentCtx,
    prompt: taskArgs.prompt,
    stateHandler: options2.stateHandler
  });
  const resolvedModelId = getMetaParentResolvedModelId(parentModelInfo, options2);
  const shouldReuseModelFromResumedAgent = taskArgs.resumeTaskId !== void 0;
  const modelIdForSubagent = shouldReuseModelFromResumedAgent ? "" : resolvedModelId;
  const restoredModelIdForResume = taskArgs.resumeTaskId !== void 0 ? options2.stateHandler?.restoreSubagentState(parentCtx, taskArgs.resumeTaskId)?.modelId?.trim() : void 0;
  const modelIdForAttachments = shouldReuseModelFromResumedAgent ? restoredModelIdForResume && restoredModelIdForResume.length > 0 ? restoredModelIdForResume : void 0 : resolvedModelId;
  const protoTaskArgs = createGeneralPurposeTaskArgs({
    description: taskArgs.description,
    prompt: resolvedPrompt,
    respondingToMessageIds: taskArgs.respondingToMessageIds,
    model: shouldReuseModelFromResumedAgent ? void 0 : resolvedModelId,
    resumeTaskId: taskArgs.resumeTaskId,
    agentId: taskArgs.resumeTaskId,
    mode: taskArgs.mode,
    attachments: taskArgs.attachments
  });
  const baseToolCall = new TaskToolCall({
    args: protoTaskArgs,
    result: void 0
  });
  await interactionHandler.emitPartialToolCall(parentCtx, meta.toolCallId, createTaskToolCall2(baseToolCall));
  return await interactionHandler.executeToolCall(parentCtx, createTaskToolCall2(baseToolCall), meta.toolCallId, async ctx => {
    if (options2.useClientSideSubagent !== true) {
      return new TaskResult({
        result: {
          case: "error",
          value: new TaskError({
            error: "Meta parent agents require client-side subagent execution."
          })
        }
      });
    }
    const subagentExecutor = resourceAccessor.get(subagentExecutorResource);
    const selectedContext = await processAttachments(ctx, taskArgs.attachments ?? [], resourceAccessor, meta.toolCallId, {
      resolvedModelId: modelIdForAttachments,
      privacyMode: options2.stateHandler?.getPrivacyMode(),
      attachedMediaUrlProvider: options2.attachedMediaUrlProvider,
      conversationId: getConversationId(ctx),
      inlineVideoMaxBytes: options2.inlineVideoMaxBytes ?? getInlineVideoMaxBytes({})
    });
    const isDirectMetaParentChildSpawn = !getIsSubagentFromContext(ctx);
    const result = await subagentExecutor.execute(isDirectMetaParentChildSpawn ? ctx.with(directMetaParentChildSubagentKey, true) : ctx, new SubagentArgs({
      toolCallId: meta.toolCallId,
      subagentType: META_PARENT_WORKER_SUBAGENT_TYPE,
      modelId: modelIdForSubagent,
      modelParameters: shouldReuseModelFromResumedAgent ? void 0 : options2.parentModelParameters?.map(parameter => ({
        id: parameter.id,
        value: parameter.value
      })),
      credentials: options2.subagentCredentials,
      prompt: resolvedPrompt,
      readonly: false,
      resumeAgentId: taskArgs.resumeTaskId,
      forkAgentId: taskArgs.forkTaskId,
      runInBackground: true,
      rootParentConversationId: getConversationGroupId(ctx),
      parentConversationId: getConversationId(ctx),
      mode: taskArgs.mode,
      selectedContext,
      directMetaParentChildSubagent: isDirectMetaParentChildSpawn ? true : void 0
    }));
    if (result.result.case === "error") {
      return new TaskResult({
        result: {
          case: "error",
          value: new TaskError({
            error: result.result.value.error
          })
        }
      });
    }
    if (result.result.case !== "success") {
      throw new Error("Unknown meta-parent task result");
    }
    if (result.result.value.backgroundReason === SubagentBackgroundReason.QUEUED_FOLLOW_UP) {
      return new TaskResult({
        result: {
          case: "error",
          value: new TaskError({
            error: RUNNING_SUBAGENT_FOLLOWUP_ERROR
          })
        }
      });
    }
    return createMetaParentTaskResult({
      success: {
        agentId: result.result.value.agentId,
        backgroundReason: result.result.value.backgroundReason,
        transcriptPath: result.result.value.transcriptPath
      },
      resultSuffix: taskArgs.resultSuffix
    });
  }, result => createTaskToolCall2(new TaskToolCall({
    args: baseToolCall.args,
    result
  })));
}
var META_PARENT_WORKER_SUBAGENT_TYPE, RESULT_SEPARATOR, RESPONSE_SEPARATOR, META_PARENT_COMPLETION_BLOCK_PATTERN, ATTACHMENTS_FIELD_DESCRIPTION_SUFFIX;
var init_meta_parent_task_common = __esm({
  "../agent/dist/tools/meta/meta-parent-task-common.js"() {
    "use strict";

    init_dist8();
    init_dist17();
    init_agent_pb();
    init_subagents_pb();
    init_dist12();
    init_zod();
    init_attached_media();
    init_state();
    init_meta_parent_completion_protocol();
    init_request_id();
    init_reference_resolver();
    init_task_subagent_preparation();
    META_PARENT_WORKER_SUBAGENT_TYPE = "meta-task-worker";
    RESULT_SEPARATOR = "\nresult:\n";
    RESPONSE_SEPARATOR = "\nresponse:\n";
    META_PARENT_COMPLETION_BLOCK_PATTERN = new RegExp(`${META_PARENT_COMPLETION_OPEN_TAG}\\n([\\s\\S]*?)\\n${META_PARENT_COMPLETION_CLOSE_TAG}`, "g");
    ATTACHMENTS_FIELD_DESCRIPTION_SUFFIX = "Use for forwarding relevant user-provided attachments to subagents. DO NOT use for non-user-provided files.";
  }
});
var createMetaCreateTaskTool;
var init_create_agent = __esm({
  "../agent/dist/tools/meta/create-agent.js"() {
    "use strict";

    init_agent_pb();
    init_subagents_pb();
    init_zod();
    init_meta_parent_completion_protocol();
    init_common4();
    init_meta_parent_task_common();
    createMetaCreateTaskTool = (resourceAccessor, parentModelInfo, options2) => {
      const parameters2 = external_exports.object({
        title: external_exports.string().min(1, "title is required").describe("A short, user-friendly title for the agent to create. This appears in the UI as the agent's name. Make it concrete and distinct, consider recent titles to avoid reuse, and vary the first word across agent titles."),
        description: external_exports.string().min(1, "description is required").describe("A brief description of this agent's scope of work. 10 words or less."),
        prompt: external_exports.string().min(1, "prompt is required").describe("The prompt for the new asynchronous agent. DO NOT tell the agent that you are a meta-agent. Your prompt should be presented as just a normal user prompt."),
        responding_to_message_ids: external_exports.array(external_exports.string()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
        fork: external_exports.string().min(1, "fork must be a non-empty agent_id").optional().describe("Optional agent_id of a direct child agent to fork from. Use when you wish to start a new agent with the history of an existing agent. Common cases: parallel work that does not depend on the child's in-flight output, status check or question for a running child without interrupting its work, or multiple independent follow-ups from a completed child (e.g. splitting independent TODOs). Explicitly instruct new agent to fully shift its focus to the new task rather than continuing work on the prior task. Do not stop the work of the agent you are forking from (if you are doing this, resume that agent with `interrupt=true` instead). New agent must be given its own unique title."),
        attachments: createAttachmentsField("new agent")
      });
      return createZodAgentTool("CREATE_TASK", {
        name: "create-agent",
        descriptionGenerator: () => "Create an asynchronous agent with the provided prompt. Use `title` to provide a short user-facing name for the new agent. Returns agent_id of the created agent. Agent results will be reported asynchronously as user messages surrounded by " + META_PARENT_COMPLETION_OPEN_TAG + ". ",
        parameters: parameters2,
        execute: withSafeParsedArgs(parameters2, async (ctx, interactionHandler, rawArgs, meta) => {
          const threadResolution = await resolveMetaParentThreading({
            parentCtx: ctx,
            stateHandler: options2.stateHandler,
            respondingToMessageIds: rawArgs.responding_to_message_ids
          });
          const taskResult = await executeMetaParentTaskTool({
            parentCtx: ctx,
            interactionHandler,
            meta,
            taskArgs: {
              description: rawArgs.title,
              prompt: rawArgs.prompt,
              respondingToMessageIds: rawArgs.responding_to_message_ids,
              mode: TaskMode.AGENT,
              forkTaskId: rawArgs.fork,
              attachments: rawArgs.attachments
            },
            parentModelInfo,
            resourceAccessor,
            options: options2
          });
          if (options2.stateHandler !== void 0 && taskResult.result.case === "success") {
            if (threadResolution.threadId !== void 0 && threadResolution.threadId.length > 0) {
              await options2.stateHandler.canonicalizePromptReferenceMatchThreads({
                ctx,
                matches: threadResolution.matches,
                canonicalThreadId: threadResolution.threadId
              });
            }
            const createdAgentId = getTaskResultAgentId(taskResult);
            if (createdAgentId !== void 0 && createdAgentId.length > 0) {
              options2.stateHandler.setSubagentThreadId(createdAgentId, threadResolution.threadId);
            }
          }
          return taskResult;
        }, createTaskToolCall2(new TaskToolCall())),
        render: async (_ctx, taskResult) => renderMetaParentTaskToolResult({
          taskResult,
          action: "create"
        }),
        serializeError: error3 => createTaskToolCall2(new TaskToolCall({
          result: new TaskResult({
            result: {
              case: "error",
              value: new TaskError({
                error: error3 instanceof Error ? error3.message : String(error3)
              })
            }
          })
        }))
      });
    };
  }
});
function agentLinkId(target) {
  return target.split(/[#/?]/, 1)[0] ?? target;
}
function unknownAgentLinkProblem(id, fileLinks) {
  if (!isCloudAgentLinkId(id)) {
    return "is not an agent ID. A new agent's ID exists only in its CreateAgent result: link it after that result arrives, or name it without a link.";
  }
  return fileLinks ? `is not an agent link. Use \`${id}\`, \`${id}#changes\`, \`${id}#desktop\`, or \`${id}#file=<percent-encoded absolute POSIX path>\`.` : `is not an agent link. Use \`${id}\`, \`${id}#changes\`, or \`${id}#desktop\`.`;
}
function refineAgentLinks(message, ctx) {
  const prose = message.replace(MARKDOWN_CODE, " ");
  for (const [, target = ""] of prose.matchAll(MARKDOWN_LINK_TARGET)) {
    if (!target.startsWith("bc-") || classifyAgentLink(target) !== void 0) {
      continue;
    }
    ctx.addIssue({
      code: external_exports.ZodIssueCode.custom,
      message: `\`${target}\` ${unknownAgentLinkProblem(agentLinkId(target), false)}`
    });
    return;
  }
}
function encodeWorkerFilePath(path57) {
  return encodeURIComponent(path57).replaceAll("(", "%28").replaceAll(")", "%29");
}
function endsWithName(path57, name17) {
  return path57 === name17 || path57.endsWith(`/${name17}`);
}
function onceEncodedFileLink(id, fragment, linkText) {
  const name17 = linkText.trim().replace(/^`+|`+$/g, "").replace(/\\(.)/g, "$1").trim();
  const entries = fragment.split("&");
  const lines2 = entries.find(entry => entry.startsWith("L="));
  let path57 = entries.find(entry => entry.startsWith("file="))?.slice("file=".length);
  if (name17 === "" || path57 === void 0) {
    return void 0;
  }
  for (let decodes = 1; decodes <= 1 + MAX_EXTRA_DECODES; decodes++) {
    let decoded;
    try {
      decoded = decodeURIComponent(path57);
    } catch {
      return void 0;
    }
    if (endsWithName(decoded, name17)) {
      if (decodes === 1) {
        return void 0;
      }
      const fixed = `${id}#file=${encodeWorkerFilePath(decoded)}${lines2 === void 0 ? "" : `&${lines2}`}`;
      const fixedLink = classifyAgentLink(fixed);
      return fixedLink?.kind === "cloud" && fixedLink.file?.path === decoded ? fixed : void 0;
    }
    if (decoded === path57) {
      return void 0;
    }
    path57 = decoded;
  }
  return void 0;
}
function lineAnchorProblem(id, fragment) {
  const entries = fragment.split("&");
  const file = entries.find(entry => entry.startsWith("file="));
  const anchor = file === void 0 ? null : LINE_ANCHOR.exec(file);
  if (file === void 0 || anchor === null) {
    return void 0;
  }
  const [suffix, startLine, endLine] = anchor;
  const fixed = `${id}#${file.slice(0, -suffix.length)}&L=${startLine}${endLine === void 0 ? "" : `-${endLine}`}`;
  const fixedLink = classifyAgentLink(fixed);
  const opens = entries.length === 1 && fixedLink?.kind === "cloud" && fixedLink.file?.startLine !== void 0;
  return `ends its path in a \`#L\` line anchor, which Glass reads as part of the file name. Give lines as \`&L=<start>-<end>\`${opens ? `: \`${fixed}\`` : ""}.`;
}
function agentLinkProblem(target, linkText) {
  const id = agentLinkId(target);
  const link = classifyAgentLink(target);
  if (link === void 0) {
    return unknownAgentLinkProblem(id, true);
  }
  const fragment = target.includes("#") ? target.slice(target.indexOf("#") + 1) : "";
  if (link.kind !== "cloud" || link.view !== void 0 || fragment === "") {
    return void 0;
  }
  const anchored = lineAnchorProblem(id, fragment);
  if (anchored !== void 0) {
    return anchored;
  }
  const fixed = linkText === void 0 ? void 0 : onceEncodedFileLink(id, fragment, linkText);
  if (fixed !== void 0) {
    const path57 = link.file?.path;
    const realName = path57 === void 0 ? "" : ` If the file really is named \`${path57.slice(path57.lastIndexOf("/") + 1)}\`, make that the link text.`;
    return `has a path that matches its link text only after another decode, so the path was encoded more than once. Encode it once: \`${fixed}\`.${realName}`;
  }
  return link.file === void 0 ? `names no file it can open, so it would open the agent instead. Use \`${id}#file=<absolute POSIX path>\`, optionally followed by \`&L=<start>-<end>\`, with the path percent-encoded once as encodeURIComponent does plus \`(\` as \`%28\` and \`)\` as \`%29\`.` : void 0;
}
function markdownLinkTargetEnd(prose, start, angle) {
  let depth = 0;
  for (let index = start; index < prose.length; index++) {
    const char = prose[index] ?? "";
    if (char === "\\") {
      index++;
    } else if (angle) {
      if (char === ">") {
        return index;
      }
      if (char === "<" || char === "\n") {
        return -1;
      }
    } else if (/\s/.test(char)) {
      return depth === 0 ? index : -1;
    } else if (char === "(") {
      depth++;
    } else if (char === ")") {
      if (depth === 0) {
        return index;
      }
      depth--;
    }
  }
  return -1;
}
function quotedLinkSource(message, start) {
  const lineEnd = message.indexOf("\n", start);
  const line = message.slice(start, lineEnd < 0 ? void 0 : lineEnd);
  const close = line.indexOf(")");
  const source = close < 0 ? line : line.slice(0, close);
  return source.length > MAX_QUOTED_LINK_SOURCE ? `${source.slice(0, MAX_QUOTED_LINK_SOURCE)}\u2026` : source;
}
function refineAgentAndWorkerFileLinks(message, ctx) {
  const prose = message.replace(MARKDOWN_CODE, code => " ".repeat(code.length));
  const problems = new Map();
  for (const match2 of prose.matchAll(MARKDOWN_LINK_OPENING)) {
    const [opening, blankedText, angleOpening] = match2;
    const start = match2.index + opening.length;
    if (!prose.startsWith("bc-", start)) {
      continue;
    }
    const angle = angleOpening === "<";
    const end = markdownLinkTargetEnd(prose, start, angle);
    if (end < 0 || !MARKDOWN_LINK_TITLE_AND_CLOSE.test(prose.slice(angle ? end + 1 : end))) {
      problems.set(quotedLinkSource(message, angle ? start - 1 : start), angle ? "shows as plain text, because Markdown reads only what is inside `<\u2026>` as the link target and text follows the `>`. Remove the `<` and `>`." : "shows as plain text, because a space, a line break, or a `(` without its `)` ends a Markdown link target. Percent-encode the path once, with spaces as `%20`, `(` as `%28` and `)` as `%29`.");
      continue;
    }
    const target = message.slice(start, end);
    if (problems.has(target)) {
      continue;
    }
    const linkText = blankedText === void 0 ? void 0 : message.slice(match2.index + 1, match2.index + 1 + blankedText.length);
    const problem = agentLinkProblem(target, linkText);
    if (problem !== void 0) {
      problems.set(target, problem);
    }
  }
  if (problems.size === 0) {
    return;
  }
  ctx.addIssue({
    code: external_exports.ZodIssueCode.custom,
    message: ["These links would not open what they name:", ...[...problems].map(([target, problem]) => `- \`${target}\` ${problem}`), "Fix each one and send the message again, or name the file or agent without a link."].join("\n")
  });
}
function sendMessageParameters(workerFileLinks) {
  return external_exports.object({
    message: external_exports.string().trim().min(1, "Message must be non-empty").max(1e5, "Message must be at most 100000 characters").superRefine(workerFileLinks ? refineAgentAndWorkerFileLinks : refineAgentLinks).describe("User-visible message to send."),
    reply_to: external_exports.string().trim().optional().describe("Optional. Id of an earlier message to reply to: an <incoming_message_id>, or the id an earlier SendMessage result returned. Omit to send a plain message.")
  });
}
function createSendMessageToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "sendMessageToolCall",
      value: toolCall
    }
  });
}
function buildSendMessageArgs({
  message,
  replyTo
}) {
  return new SendMessageArgs({
    message: {
      case: "text",
      value: new SendMessageText({
        content: message
      })
    },
    ...(replyTo !== void 0 && replyTo.length > 0 ? {
      replyTo
    } : {})
  });
}
var __addDisposableResource108, __disposeResources108, MARKDOWN_CODE, MARKDOWN_LINK_TARGET, MARKDOWN_LINK_OPENING, MARKDOWN_LINK_TITLE_AND_CLOSE, LINE_ANCHOR, MAX_EXTRA_DECODES, MAX_QUOTED_LINK_SOURCE, SEND_MESSAGE_TOOL_NAME, createSendMessageTool;
var init_send_message = __esm({
  "../agent/dist/tools/meta/send-message.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_send_message_tool_pb();
    init_dist3();
    init_jsonparser();
    init_zod();
    init_common4();
    __addDisposableResource108 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources108 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    MARKDOWN_CODE = /(`{3,}|~{3,})[\s\S]*?\1|(`+)[^\n]*?\2/g;
    MARKDOWN_LINK_TARGET = /\]\(\s*<?([^\s)>]+)/g;
    MARKDOWN_LINK_OPENING = /(?:\[([^\]\n]*))?\]\(\s*(<?)/g;
    MARKDOWN_LINK_TITLE_AND_CLOSE = /^(?:\s+(?:"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^()\\]|\\.)*\)))?\s*\)/;
    LINE_ANCHOR = /#L(\d+)(?:-L?(\d+))?$/;
    MAX_EXTRA_DECODES = 3;
    MAX_QUOTED_LINK_SOURCE = 200;
    SEND_MESSAGE_TOOL_NAME = "SendMessage";
    createSendMessageTool = (options2 = {}) => {
      const exposeReplyTo = options2.replyTo === true;
      const parametersSchema30 = sendMessageParameters(options2.workerFileLinks === true);
      const parameters2 = exposeReplyTo ? parametersSchema30 : parametersSchema30.omit({
        reply_to: true
      });
      const previewStreamingArgs = (ctx, interactionHandler, toolCallId) => {
        let streamedMessage = "";
        let streamedReplyTo = "";
        let lastEmittedMessage = "";
        let lastEmittedReplyTo = "";
        const incrementalJsonParser = new JSONParser({
          emitPartialTokens: true,
          emitPartialValues: true
        });
        incrementalJsonParser.onValue = ({
          value,
          key,
          stack,
          partial: partial2
        }) => {
          if (stack.length !== 1 || typeof value !== "string") {
            return;
          }
          if (key === "message") {
            streamedMessage = value;
          } else if (exposeReplyTo && key === "reply_to" && partial2 !== true) {
            streamedReplyTo = value.trim();
          }
        };
        return argsTextDelta => {
          try {
            incrementalJsonParser.write(argsTextDelta);
          } catch {}
          if (streamedMessage.length === 0 || streamedMessage === lastEmittedMessage && streamedReplyTo === lastEmittedReplyTo) {
            return;
          }
          lastEmittedMessage = streamedMessage;
          lastEmittedReplyTo = streamedReplyTo;
          void interactionHandler.emitPartialToolCall(ctx, toolCallId, createSendMessageToolCall(new SendMessageToolCall({
            args: buildSendMessageArgs({
              message: streamedMessage,
              replyTo: streamedReplyTo
            })
          })));
        };
      };
      const execute = async (parentCtx, interactionHandler, argsStream, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtx = __addDisposableResource108(env_1, createSpan(parentCtx.withName("sendMessageExecute")), false);
          const ctx = spanCtx.ctx;
          let args = "";
          for await (const chunk of argsStream) {
            args += chunk;
          }
          const parsedArgs = parseJsonArgsWithZodSchema(args, parameters2);
          const baseToolCall = new SendMessageToolCall({
            args: buildSendMessageArgs({
              message: parsedArgs.message,
              replyTo: parsedArgs.reply_to
            })
          });
          return interactionHandler.executeToolCall(ctx, createSendMessageToolCall(baseToolCall), meta.toolCallId, async () => new SendMessageResult({
            result: {
              case: "success",
              value: new SendMessageSuccess({
                timestamp: BigInt(Date.now()),
                messageId: meta.toolCallId
              })
            }
          }), result => createSendMessageToolCall(new SendMessageToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources108(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "error":
            return createStringResult(`Failed to send the message to the user: ${result.result.value.error}`, true);
          case "success":
            {
              const messageId = exposeReplyTo ? result.result.value.messageId.trim() : "";
              return createStringResult(messageId.length > 0 ? `Message sent to user. (id: ${messageId})` : "Message sent to user.");
            }
          case void 0:
            return createStringResult("Message sent to user.");
          default:
            {
              const exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${String(exhaustiveCheck)}`);
            }
        }
      };
      return createZodAgentTool("SEND_MESSAGE", {
        name: SEND_MESSAGE_TOOL_NAME,
        descriptionGenerator: () => "Send a message to the user. This is the only channel the user sees; ordinary assistant text is hidden thinking. Send only when there is something the user needs \u2014 a result, a blocker, a question. Many turns (e.g. an irrelevant notification) end without any message. When you do send the turn's final message, make it the last thing you do.",
        parameters: parameters2,
        execute,
        previewStreamingArgs,
        render: render2,
        serializeError: error3 => createSendMessageToolCall(new SendMessageToolCall({
          result: new SendMessageResult({
            result: {
              case: "error",
              value: new SendMessageError({
                error: error3 instanceof Error ? error3.message : "Unknown error"
              })
            }
          })
        }))
      });
    };
  }
});
var createMetaSendToTaskTool;
var init_send_message_to_agent = __esm({
  "../agent/dist/tools/meta/send-message-to-agent.js"() {
    "use strict";

    init_agent_pb();
    init_zod();
    init_common4();
    init_meta_parent_task_common();
    createMetaSendToTaskTool = (resourceAccessor, parentModelInfo, options2) => {
      const parameters2 = external_exports.object({
        agent_id: external_exports.string().min(1, "agent_id is required").describe("The agent_id returned by create-agent for the agent you want to message."),
        prompt: external_exports.string().min(1, "prompt is required").describe("The follow-up prompt to send to the agent"),
        responding_to_message_ids: external_exports.array(external_exports.string()).min(1, "responding_to_message_ids must contain at least one message id").describe("Array of user message IDs this tool call is responding to. Usually this is the latest user message ID, but include older IDs for delayed actions or when a later message clarifies an earlier one. List multiple IDs when replying to multiple user messages."),
        attachments: createAttachmentsField("agent")
      });
      return createZodAgentTool("SEND_TO_TASK", {
        name: "send-message-to-agent",
        descriptionGenerator: () => "Send a prompt to an existing asynchronous agent after it has completed. If the agent is still running, the request fails; wait for its completion before sending a follow-up.",
        parameters: parameters2,
        execute: withSafeParsedArgs(parameters2, async (ctx, interactionHandler, rawArgs, meta) => {
          const preferredThreadId = options2.stateHandler?.getSubagentThreadId(rawArgs.agent_id);
          const threadResolution = await resolveMetaParentThreading({
            parentCtx: ctx,
            stateHandler: options2.stateHandler,
            respondingToMessageIds: rawArgs.responding_to_message_ids,
            preferredThreadId
          });
          const taskResult = await executeMetaParentTaskTool({
            parentCtx: ctx,
            interactionHandler,
            meta,
            taskArgs: {
              description: `Follow up for agent ${rawArgs.agent_id}`,
              prompt: rawArgs.prompt,
              respondingToMessageIds: rawArgs.responding_to_message_ids,
              resumeTaskId: rawArgs.agent_id,
              attachments: rawArgs.attachments
            },
            parentModelInfo,
            resourceAccessor,
            options: options2
          });
          if (options2.stateHandler !== void 0 && taskResult.result.case === "success") {
            if (threadResolution.threadId !== void 0 && threadResolution.threadId.length > 0) {
              await options2.stateHandler.canonicalizePromptReferenceMatchThreads({
                ctx,
                matches: threadResolution.matches,
                canonicalThreadId: threadResolution.threadId,
                additionalThreadIds: preferredThreadId !== void 0 ? [preferredThreadId] : []
              });
            }
            options2.stateHandler.setSubagentThreadId(rawArgs.agent_id, threadResolution.threadId);
            const resolvedAgentId = getTaskResultAgentId(taskResult);
            if (resolvedAgentId !== void 0 && resolvedAgentId.length > 0 && resolvedAgentId !== rawArgs.agent_id) {
              options2.stateHandler.setSubagentThreadId(resolvedAgentId, threadResolution.threadId);
            }
          }
          return taskResult;
        }, createTaskToolCall2(new TaskToolCall())),
        render: async (_ctx, taskResult) => renderMetaParentTaskToolResult({
          taskResult,
          action: "send"
        }),
        serializeError: error3 => createTaskToolCall2(new TaskToolCall({
          result: new TaskResult({
            result: {
              case: "error",
              value: new TaskError({
                error: error3 instanceof Error ? error3.message : String(error3)
              })
            }
          })
        }))
      });
    };
  }
});
function createSendToUserToolCall(toolCall) {
  return new ToolCall({
    tool: {
      case: "sendToUserToolCall",
      value: toolCall
    }
  });
}
var __addDisposableResource109, __disposeResources109, parametersSchema27, createSendToUserTool;
var init_send_to_user = __esm({
  "../agent/dist/tools/meta/send-to-user.js"() {
    "use strict";

    init_dist17();
    init_dist();
    init_agent_pb();
    init_send_to_user_tool_pb();
    init_zod();
    init_common4();
    __addDisposableResource109 = function (env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose2, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose2 = value[Symbol.asyncDispose];
        }
        if (dispose2 === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose2 = value[Symbol.dispose];
          if (async) inner = dispose2;
        }
        if (typeof dispose2 !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose2 = function () {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({
          value,
          dispose: dispose2,
          async
        });
      } else if (async) {
        env.stack.push({
          async: true
        });
      }
      return value;
    };
    __disposeResources109 = (function (SuppressedError2) {
      return function (env) {
        function fail2(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r,
          s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function (e) {
                  fail2(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail2(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function (error3, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error3, e.suppressed = suppressed, e;
    });
    parametersSchema27 = external_exports.object({
      message: external_exports.string().describe("The content to display to the user, exactly as written.")
    });
    createSendToUserTool = () => {
      const execute = async (parentCtx, interactionHandler, rawArgs, meta) => {
        const env_1 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const spanCtx = __addDisposableResource109(env_1, createSpan(parentCtx.withName("SendToUserExecute")), false);
          const args = new SendToUserArgs({
            message: rawArgs.message
          });
          const baseToolCall = new SendToUserToolCall({
            args,
            result: void 0
          });
          return interactionHandler.executeToolCall(spanCtx.ctx, createSendToUserToolCall(baseToolCall), meta.toolCallId, async _ctx => new SendToUserResult({
            result: {
              case: "success",
              value: new SendToUserSuccess()
            }
          }), result => createSendToUserToolCall(new SendToUserToolCall({
            ...baseToolCall,
            result
          })));
        } catch (e_1) {
          env_1.error = e_1;
          env_1.hasError = true;
        } finally {
          __disposeResources109(env_1);
        }
      };
      const render2 = async (_ctx, result, _props) => {
        switch (result.result.case) {
          case "error":
            return createStringResult(`Error: ${result.result.value.error}`);
          case "success":
          case void 0:
            return createStringResult("ok");
          default:
            {
              const exhaustiveCheck = result.result;
              throw new Error(`Unhandled result case: ${String(exhaustiveCheck)}`);
            }
        }
      };
      return createZodAgentTool("SEND_TO_USER", {
        name: "SendToUser",
        descriptionGenerator: () => "Display a message directly to the user. Use this for progress updates, partial results, or content the user must see exactly as written before the task finishes.",
        parameters: parametersSchema27,
        execute: withSafeParsedArgs(parametersSchema27, execute, createSendToUserToolCall(new SendToUserToolCall())),
        render: render2,
        serializeError: error3 => createSendToUserToolCall(new SendToUserToolCall({
          result: new SendToUserResult({
            result: {
              case: "error",
              value: new SendToUserError({
                error: error3 instanceof Error ? error3.message : "Unknown error"
              })
            }
          })
        }))
      });
    };
  }
});