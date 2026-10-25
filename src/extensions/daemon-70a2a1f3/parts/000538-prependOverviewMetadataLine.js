function prependOverviewMetadataLine(jsonlContent, overview) {
  const metadataLine = {
    type: "metadata",
    metadata: {
      overview
    }
  };
  return `${JSON.stringify(metadataLine)}
${jsonlContent}`;
}
function ensureTrailingNewline(content) {
  return content.endsWith("\n") ? content : `${content}
`;
}
function formatTurnEndedText(turnEnded) {
  switch (turnEnded.status) {
    case "success":
      return "Turn ended: success.";
    case "error":
      return `Turn ended: error: ${turnEnded.error}`;
    case "aborted":
      return turnEnded.error ? `Turn ended: aborted: ${turnEnded.error}` : "Turn ended: aborted.";
    default:
      {
        const _exhaustive = turnEnded;
        return _exhaustive;
      }
  }
}
function getTranscriptTerminalMarkers(options2) {
  const {
    turnEnded
  } = options2;
  const textSuffixes = [];
  const jsonFields = {};
  const jsonlLines = [];
  if (turnEnded !== void 0) {
    textSuffixes.push(formatTurnEndedText(turnEnded));
    jsonFields.turnEnded = turnEnded;
    jsonlLines.push(JSON.stringify({
      type: "turn_ended",
      ...turnEnded
    }));
  }
  return {
    textSuffixes,
    jsonFields,
    jsonlLines
  };
}
function formatSingleMessageJsonl(message) {
  if (message.role === "system" || isSummaryMessage2(message)) {
    return void 0;
  }
  const stripTags2 = message.role === "user";
  const jsonMessage = formatMessageToJson(message, stripTags2);
  const content = [];
  const textParts = [];
  if (jsonMessage.text) {
    textParts.push(jsonMessage.text);
  }
  if (jsonMessage.thinking) {
    textParts.push(jsonMessage.thinking);
  }
  if (textParts.length > 0) {
    content.push({
      type: "text",
      text: textParts.join("\n\n")
    });
  }
  if (jsonMessage.toolCalls) {
    for (const call of jsonMessage.toolCalls) {
      content.push({
        type: "tool_use",
        name: call.toolName,
        input: call.args
      });
    }
  }
  if (content.length === 0) {
    return void 0;
  }
  const line = {
    role: message.role,
    message: {
      content
    }
  };
  return JSON.stringify(line);
}
function formatTranscriptJsonl(messages) {
  let filteredMessages = messages.filter(msg => msg.role !== "system");
  if (filteredMessages.length >= 2 && isLeadingUserInfoPair(filteredMessages[0], filteredMessages[1])) {
    filteredMessages = filteredMessages.slice(1);
  }
  const lines2 = [];
  for (const message of filteredMessages) {
    const line = formatSingleMessageJsonl(message);
    if (line) {
      lines2.push(line);
    }
  }
  return lines2.join("\n");
}
var __addDisposableResource9, __disposeResources9, TRANSCRIPTS_SUBDIR2, getSafeConversationId2, textEncoder, textDecoder, SERIALIZED_UINT8_ARRAY_MARKER, OVERSIZE_TRANSCRIPT_BLOB_THRESHOLD_BYTES, STREAMED_FULL_WRITE_CHUNK_CHARS, STREAMED_HYDRATION_READ_AHEAD, CoreMessageSerde, coreMessageSerde, TranscriptStore;
var init_dist18 = __esm({
  "../agent-transcript/dist/index.js"() {
    "use strict";

    init_dist();
    init_agent_pb();
    init_dist3();
    init_context_stripping();
    init_paths();
    init_paths();
    init_previous_request_id();
    init_trace_format();
    init_transcript_loader();
    __addDisposableResource9 = function (env, value, async) {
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
    __disposeResources9 = (function (SuppressedError2) {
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
    TRANSCRIPTS_SUBDIR2 = TRANSCRIPTS_SUBDIR;
    getSafeConversationId2 = getSafeConversationId;
    textEncoder = new TextEncoder();
    textDecoder = new TextDecoder();
    SERIALIZED_UINT8_ARRAY_MARKER = '"__type":"Uint8Array"';
    OVERSIZE_TRANSCRIPT_BLOB_THRESHOLD_BYTES = 5e6;
    STREAMED_FULL_WRITE_CHUNK_CHARS = 1e6;
    STREAMED_HYDRATION_READ_AHEAD = 8;
    CoreMessageSerde = class {
      serialize(value) {
        const json2 = JSON.stringify(value, jsonReplacer);
        return textEncoder.encode(json2);
      }
      deserialize(blob) {
        const json2 = textDecoder.decode(blob);
        if (json2.includes(SERIALIZED_UINT8_ARRAY_MARKER)) {
          return JSON.parse(json2, jsonReviver);
        }
        return JSON.parse(json2);
      }
    };
    coreMessageSerde = new CoreMessageSerde();
    TranscriptStore = class {
      constructor(projectDir, blobStore, writeFile15, options2 = {}) {
        this.projectDir = projectDir;
        this.blobStore = blobStore;
        this.writeFile = writeFile15;
        this.options = {
          writeText: options2.writeText ?? true,
          writeJson: options2.writeJson ?? false,
          writeJsonl: options2.writeJsonl ?? false,
          pathResolver: options2.pathResolver,
          appendFile: options2.appendFile,
          streamFullJsonlWrites: options2.streamFullJsonlWrites ?? false,
          fallbackToFullWriteOnIncrementalFailure: options2.fallbackToFullWriteOnIncrementalFailure ?? true
        };
      }
      resolveFilePath(conversationId, ext2) {
        if (this.options.pathResolver) {
          return this.options.pathResolver(conversationId, ext2);
        }
        const relPath = getTranscriptRelativePath({
          conversationId,
          ext: ext2,
          kind: "primary"
        });
        return `${this.projectDir}/${relPath}`;
      }
      async writeFromStateFull(ctx, state, conversationId, options2 = {}) {
        const env_2 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const span = __addDisposableResource9(env_2, createSpan(ctx.withName("writeFromState")), false);
          try {
            const {
              overviewFactory
            } = options2;
            const terminalMarkers = getTranscriptTerminalMarkers(options2);
            const {
              appendFile,
              streamFullJsonlWrites,
              writeJsonl,
              writeText: writeText2,
              writeJson
            } = this.options;
            const writesJsonlOnly = writeJsonl && !writeText2 && !writeJson;
            if (appendFile && streamFullJsonlWrites && writesJsonlOnly && !overviewFactory) {
              try {
                await this.writeJsonlStreamed(span, {
                  state,
                  filePath: this.resolveFilePath(conversationId, "jsonl"),
                  appendFile,
                  terminalLines: terminalMarkers.jsonlLines
                });
                return true;
              } catch (streamError) {
                console.error("[TranscriptStore] Streamed transcript write failed, retrying as a single write:", streamError);
              }
            }
            const messages = await hydrateMessages(span.ctx, this.blobStore, state);
            if (messages.length === 0 && terminalMarkers.jsonlLines.length === 0) {
              return true;
            }
            let formattedConversation;
            if (this.options.writeText || overviewFactory) {
              formattedConversation = formatTranscript(messages);
            }
            if (this.options.writeText) {
              const base = formattedConversation ?? "";
              const textContent = terminalMarkers.textSuffixes.length > 0 ? base.trim().length > 0 ? `${base}

${terminalMarkers.textSuffixes.join("\n")}` : terminalMarkers.textSuffixes.join("\n") : base;
              if (textContent.trim()) {
                await this.writeFile(this.resolveFilePath(conversationId, "txt"), textContent);
              }
            }
            if (this.options.writeJson) {
              const jsonContent = formatTranscriptJson(messages);
              if (jsonContent || terminalMarkers.jsonlLines.length > 0) {
                const wrapper = {
                  mode: agentModeToString(state.mode),
                  messages: jsonContent ? JSON.parse(jsonContent) : [],
                  ...terminalMarkers.jsonFields
                };
                await this.writeFile(this.resolveFilePath(conversationId, "json"), JSON.stringify(wrapper, null, 2));
              }
            }
            if (this.options.writeJsonl) {
              const body = formatTranscriptJsonl(messages);
              let finalJsonl = [body, ...terminalMarkers.jsonlLines].filter(line => line.length > 0).join("\n");
              if (finalJsonl && overviewFactory && formattedConversation?.trim()) {
                try {
                  const overview = await overviewFactory(formattedConversation);
                  const trimmed = overview.trim();
                  if (trimmed) {
                    finalJsonl = prependOverviewMetadataLine(finalJsonl, trimmed);
                  }
                } catch (overviewError) {
                  console.error("[TranscriptStore] Failed to generate transcript overview:", overviewError);
                }
              }
              if (finalJsonl) {
                await this.writeFile(this.resolveFilePath(conversationId, "jsonl"), ensureTrailingNewline(finalJsonl));
              }
            }
            return true;
          } catch (error3) {
            console.error("[TranscriptStore] Failed to write transcript:", error3);
            return false;
          }
        } catch (e_2) {
          env_2.error = e_2;
          env_2.hasError = true;
        } finally {
          __disposeResources9(env_2);
        }
      }
      async writeJsonlStreamed(span, params) {
        const {
          filePath,
          appendFile
        } = params;
        let pendingLines = [];
        let pendingChars = 0;
        let chunkCount = 0;
        let writtenChars = 0;
        const flush = async () => {
          if (pendingLines.length === 0) {
            return;
          }
          const content = `${pendingLines.join("\n")}
`;
          pendingLines = [];
          pendingChars = 0;
          if (chunkCount === 0) {
            await this.writeFile(filePath, content);
          } else {
            await appendFile(filePath, content);
          }
          chunkCount++;
          writtenChars += content.length;
        };
        const addLine = async line => {
          if (!line) {
            return;
          }
          pendingLines.push(line);
          pendingChars += line.length + 1;
          if (pendingChars >= STREAMED_FULL_WRITE_CHUNK_CHARS) {
            await flush();
          }
        };
        let firstMessage;
        let nonSystemCount = 0;
        const stats = await forEachHydratedMessage(withSuppressedChildSpans(span.ctx), this.blobStore, params.state, async message => {
          if (message.role === "system") {
            return;
          }
          nonSystemCount++;
          if (nonSystemCount === 1) {
            firstMessage = message;
            return;
          }
          if (nonSystemCount === 2 && firstMessage) {
            if (!isLeadingUserInfoPair(firstMessage, message)) {
              await addLine(formatSingleMessageJsonl(firstMessage));
            }
            firstMessage = void 0;
          }
          await addLine(formatSingleMessageJsonl(message));
        });
        if (firstMessage) {
          await addLine(formatSingleMessageJsonl(firstMessage));
        }
        for (const line of params.terminalLines) {
          await addLine(line);
        }
        await flush();
        span.span.setAttribute("streamed", true);
        span.span.setAttribute("chunkCount", chunkCount);
        span.span.setAttribute("writtenChars", writtenChars);
        span.span.setAttribute("hydratedBlobCount", stats.hydratedBlobCount);
        span.span.setAttribute("hydratedBlobBytes", stats.hydratedBlobBytes);
        span.span.setAttribute("largestHydratedBlobBytes", stats.largestHydratedBlobBytes);
        span.span.setAttribute("totalDeserializeDurationMs", stats.totalDeserializeDurationMs);
        span.span.setAttribute("omittedOversizeBlobCount", stats.omittedOversizeBlobCount);
        span.span.setAttribute("omittedOversizeBlobBytes", stats.omittedOversizeBlobBytes);
        span.span.setAttribute("largestOmittedOversizeBlobBytes", stats.largestOmittedOversizeBlobBytes);
      }
      async writeFromStateIncremental(ctx, state, conversationId, previousRootPromptCount, options2 = {}) {
        const env_3 = {
          stack: [],
          error: void 0,
          hasError: false
        };
        try {
          const currentCount = state.rootPromptMessagesJson.length;
          const terminalMarkers = getTranscriptTerminalMarkers(options2);
          const hasTerminalMarker = terminalMarkers.jsonlLines.length > 0;
          if (currentCount === previousRootPromptCount && !hasTerminalMarker && !options2.overviewFactory) {
            return currentCount;
          }
          const appendFile = this.options.appendFile;
          const canAppend = appendFile && this.options.writeJsonl && !this.options.writeText && !this.options.writeJson && previousRootPromptCount > 0 && currentCount >= previousRootPromptCount && (currentCount > previousRootPromptCount || hasTerminalMarker) && !options2.overviewFactory;
          if (!canAppend) {
            const ok = await this.writeFromStateFull(ctx, state, conversationId, options2);
            return ok ? currentCount : 0;
          }
          const span = __addDisposableResource9(env_3, createSpan(ctx.withName("writeFromStateIncremental")), false);
          if (currentCount === previousRootPromptCount && hasTerminalMarker) {
            try {
              await appendFile(this.resolveFilePath(conversationId, "jsonl"), ensureTrailingNewline(terminalMarkers.jsonlLines.join("\n")));
              return currentCount;
            } catch (error3) {
              console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", error3);
              if (!this.options.fallbackToFullWriteOnIncrementalFailure) {
                return 0;
              }
              const ok = await this.writeFromStateFull(ctx, state, conversationId, options2);
              return ok ? currentCount : 0;
            }
          }
          try {
            const newBlobIds = state.rootPromptMessagesJson.slice(previousRootPromptCount);
            const newMessages = await hydrateBlobIds(span.ctx, this.blobStore, newBlobIds);
            span.span.setAttribute("hydratedBlobCount", newMessages.hydratedBlobCount);
            span.span.setAttribute("hydratedBlobBytes", newMessages.hydratedBlobBytes);
            span.span.setAttribute("largestHydratedBlobBytes", newMessages.largestHydratedBlobBytes);
            span.span.setAttribute("totalDeserializeDurationMs", newMessages.totalDeserializeDurationMs);
            span.span.setAttribute("omittedOversizeBlobCount", newMessages.omittedOversizeBlobCount);
            span.span.setAttribute("omittedOversizeBlobBytes", newMessages.omittedOversizeBlobBytes);
            span.span.setAttribute("largestOmittedOversizeBlobBytes", newMessages.largestOmittedOversizeBlobBytes);
            const lines2 = [];
            for (const message of newMessages.messages) {
              const line = formatSingleMessageJsonl(message);
              if (line) {
                lines2.push(line);
              }
            }
            lines2.push(...terminalMarkers.jsonlLines);
            if (lines2.length > 0) {
              const content = ensureTrailingNewline(lines2.join("\n"));
              await appendFile(this.resolveFilePath(conversationId, "jsonl"), content);
            }
            return currentCount;
          } catch (error3) {
            console.error(this.options.fallbackToFullWriteOnIncrementalFailure ? "[TranscriptStore] Failed to append transcript, falling back to full write:" : "[TranscriptStore] Failed to append transcript:", error3);
            if (!this.options.fallbackToFullWriteOnIncrementalFailure) {
              return 0;
            }
            const ok = await this.writeFromStateFull(ctx, state, conversationId, options2);
            return ok ? currentCount : 0;
          }
        } catch (e_3) {
          env_3.error = e_3;
          env_3.hasError = true;
        } finally {
          __disposeResources9(env_3);
        }
      }
    };
  }
});
function formatTranscriptLocation(agentTranscriptsFolder, options2) {
  const conversationId = options2?.conversationId;
  const useXml = options2?.useXml === true;
  const markdownSection = formatTranscriptLocationMarkdownSection(agentTranscriptsFolder, conversationId);
  if (!useXml) {
    return markdownSection;
  }
  const xmlContent = markdownSection.replace("\n\n### Transcript location:\n", "").replace(/^ {2}/gm, "").trimEnd();
  return `

<transcript_location>
${xmlContent}
</transcript_location>`;
}
function formatTranscriptLocationMarkdownSection(agentTranscriptsFolder, conversationId) {
  if (conversationId) {
    const transcriptRelativePath = getTranscriptRelativePath({
      conversationId,
      ext: "jsonl",
      kind: "primary"
    });
    const transcriptPath = (0, import_node_path10.join)(agentTranscriptsFolder, stripTranscriptsDirPrefix(transcriptRelativePath));
    return `

### Transcript location:
  This is the full JSONL transcript of your past conversation with the user (pre- and post-summary): ${transcriptPath}

  If anything about the task or current state is unclear (missing context, ambiguous requirements, uncertain decisions, exact wording, IDs/paths, errors/logs), you should consult this transcript.

  How to use it:
  - Search first for relevant keywords (task name, filenames, IDs, errors, tool names).
  - Then read a small window around the matching lines to reconstruct intent and state.
  - Avoid reading linearly end-to-end; the file can be very large and some single lines can be huge.
  - Files contain one structured json event per line including user/assistant messages. Currently tool calls and results are excluded.
  `;
  }
  return `

### Transcript location:
  - This folder contains full transcripts of past conversations with the user (pre- and post-summary): ${agentTranscriptsFolder}
  - Each conversation is stored as a <convoId>/<convoId>.jsonl.`;
}
function stripTranscriptsDirPrefix(relativePath2) {
  const prefix = `${TRANSCRIPTS_SUBDIR2}/`;
  return relativePath2.startsWith(prefix) ? relativePath2.slice(prefix.length) : relativePath2;
}
var import_node_path10;
var init_transcript_location = __esm({
  "../agent-summarization/dist/transcript-location.js"() {
    "use strict";

    import_node_path10 = require("node:path");
    init_dist18();
  }
});
function todoUpdateTag(todoContent) {
  return `<todo_update>
${todoContent}
</todo_update>`;
}
function unwrapPlanContent(plan) {
  const rawContent = plan.content.unwrap(PrivacyCapability.UNSAFE_ALWAYS_ALLOWED);
  return rawContent && rawContent.trim().length > 0 ? rawContent : void 0;
}
function planFilePath(plan) {
  const planName = plan.name || "plan";
  const planFilename = planName.endsWith(".plan.md") ? planName : `${planName}.plan.md`;
  return plan.composerId ? `cursor-plan://${plan.composerId}/${planFilename}` : `cursor-plan:///${planFilename}`;
}
function renderTranscript(agentTranscriptsFolder, conversationId, useXml) {
  const section = formatTranscriptLocation(agentTranscriptsFolder, {
    conversationId,
    useXml
  });
  return section.startsWith(BLOCK_SEPARATOR) ? section.slice(BLOCK_SEPARATOR.length) : section;
}
function placedBlockIds(summarizer) {
  const {
    leading,
    trailing
  } = SUMMARIZERS[summarizer];
  return [...new Set([...leading, ...trailing])];
}
function renderDurableBlocks(summarizer, enrichments, context2 = {}) {
  const blocks = new Map();
  for (const id of placedBlockIds(summarizer)) {
    const spec = BLOCK_RENDERERS[id];
    const render2 = spec.overrides?.[summarizer] ?? spec.render;
    const promptText = render2(enrichments, context2);
    if (promptText !== void 0 && promptText.length > 0) {
      blocks.set(id, promptText);
    }
  }
  return blocks;
}
function selectBlockPrompts(blocks, ids) {
  const seen = new Set();
  const promptTexts = [];
  for (const id of ids) {
    if (seen.has(id)) {
      continue;
    }
    seen.add(id);
    const promptText = blocks.get(id);
    if (promptText !== void 0) {
      promptTexts.push(promptText);
    }
  }
  return promptTexts;
}
function appendDurableBlocks(summarizer, blocks) {
  return selectBlockPrompts(blocks, SUMMARIZERS[summarizer].trailing).map(promptText => `${BLOCK_SEPARATOR}${promptText}`).join("");
}
function prependDurableBlocks(summarizer, blocks) {
  return selectBlockPrompts(blocks, SUMMARIZERS[summarizer].leading).map(promptText => `${promptText}${BLOCK_SEPARATOR}`).join("");
}
var SUMMARIZERS, BLOCK_SEPARATOR, BLOCK_RENDERERS;
var init_durable_blocks = __esm({
  "../agent-summarization/dist/durable-blocks.js"() {
    "use strict";

    init_dist12();
    init_transcript_location();
    SUMMARIZERS = {
      external: {
        leading: [],
        trailing: ["plan", "transcript", "mode-prompt", "custom-mode", "project-root", "automation-trigger", "todos", "active-subscriptions", "skills"]
      },
      "self-summary": {
        leading: ["mode-prompt", "custom-mode", "project-root"],
        trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
      },
      "openai-compaction": {
        leading: ["mode-prompt", "custom-mode", "project-root"],
        trailing: ["todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
      },
      "anthropic-compaction": {
        leading: ["mode-prompt", "custom-mode", "project-root"],
        trailing: ["transcript", "todos", "automation-trigger", "active-subscriptions", "skills"]
      },
      "xai-compaction": {
        leading: [],
        trailing: ["plan", "mode-prompt", "custom-mode", "project-root", "todos", "automation-trigger", "active-subscriptions", "skills", "transcript"]
      }
    };
    BLOCK_SEPARATOR = "\n\n";
    BLOCK_RENDERERS = {
      "mode-prompt": {
        render: enrichments => enrichments.modePrompt
      },
      "custom-mode": {
        render: enrichments => enrichments.customModeSkillBlock
      },
      "project-root": {
        render: enrichments => enrichments.projectRootPrompt
      },
      plan: {
        render: enrichments => {
          if (!enrichments.currentPlan) {
            return void 0;
          }
          const content = unwrapPlanContent(enrichments.currentPlan);
          if (content === void 0) {
            return void 0;
          }
          const instruction = "The below plan was previously created in this session. If you are still in plan mode, continue to iterate on the plan with the user given the rest of your context on the current conversation. Otherwise, if there are remaining relevant todos, you should continue to implement them according to the plan.";
          return `10. Current plan mode progress:
   ${instruction}

<file_contents path="${planFilePath(enrichments.currentPlan)}" isFullFile="true">
${content}
</file_contents>`;
        },
        overrides: {
          "xai-compaction": enrichments => {
            if (!enrichments.currentPlan) {
              return void 0;
            }
            const content = unwrapPlanContent(enrichments.currentPlan);
            return content === void 0 ? void 0 : `<current_plan>
${content}
</current_plan>`;
          }
        }
      },
      transcript: {
        render: (enrichments, context2) => context2.includeTranscript !== false && enrichments.agentTranscriptsFolder ? renderTranscript(enrichments.agentTranscriptsFolder, enrichments.conversationId, true) : void 0,
        overrides: {
          external: (enrichments, context2) => context2.includeTranscript !== false && enrichments.agentTranscriptsFolder ? renderTranscript(enrichments.agentTranscriptsFolder, enrichments.conversationId, false) : void 0
        }
      },
      "automation-trigger": {
        render: enrichments => enrichments.automationTriggerContext ? `NOTE: This is an automation run. The original trigger info that started this session:
${enrichments.automationTriggerContext}` : void 0,
        overrides: {
          external: enrichments => enrichments.automationTriggerContext ? `12. Automation trigger info (this is the original trigger that started this agent):

${enrichments.automationTriggerContext}` : void 0,
          "xai-compaction": enrichments => enrichments.automationTriggerContext
        }
      },
      todos: {
        render: enrichments => enrichments.todoContent ? `NOTE: There was an active todo list in the conversation. Here is the latest update before summarization:
${todoUpdateTag(enrichments.todoContent)}` : void 0,
        overrides: {
          "xai-compaction": enrichments => enrichments.todoContent ? todoUpdateTag(enrichments.todoContent) : void 0
        }
      },
      "active-subscriptions": {
        render: enrichments => enrichments.activeSubscriptionsContext
      },
      skills: {
        render: enrichments => enrichments.skillBlocks.length > 0 ? enrichments.skillBlocks.join(BLOCK_SEPARATOR) : void 0
      }
    };
  }
});
function* iterateErrorChain(error3) {
  let current = error3;
  const seen = new Set();
  while (current !== void 0 && current !== null && !seen.has(current)) {
    seen.add(current);
    yield current;
    if (current instanceof Error) {
      current = current.cause;
    } else {
      break;
    }
  }
}
function hasErrorName(error3, targetName) {
  for (const current of iterateErrorChain(error3)) {
    if (current instanceof Error && current.name === targetName) {
      return true;
    }
  }
  return false;
}
function errorMessageIncludes(error3, needle) {
  const normalizedNeedle = needle.toLowerCase();
  for (const current of iterateErrorChain(error3)) {
    if (current instanceof Error && current.message.toLowerCase().includes(normalizedNeedle)) {
      return true;
    }
  }
  return false;
}
function hasConnectCode(error3, targetCode) {
  for (const current of iterateErrorChain(error3)) {
    if (typeof current === "object" && current !== null && "code" in current && current.code === targetCode) {
      return true;
    }
  }
  return false;
}
function isTextFieldsTooLargeError(error3) {
  return errorMessageIncludes(error3, "request contains text fields that are too large");
}
function isInvalidJsonError(error3) {
  return errorMessageIncludes(error3, "not valid json") || errorMessageIncludes(error3, "invalid json");
}
function isInvalidArgumentError(error3) {
  return errorMessageIncludes(error3, "invalid argument");
}
function isUserApiKeyRateLimitExceededError(error3) {
  return errorMessageIncludes(error3, "User API Key Rate limit exceeded");
}
function isHttpRateLimitError(error3) {
  const seen = new Set();
  const queue = [error3];
  while (queue.length > 0) {
    const current = queue.shift();
    if (current === null || typeof current !== "object" || seen.has(current)) {
      continue;
    }
    seen.add(current);
    const candidate = current;
    if (candidate.statusCode === 429) {
      return true;
    }
    queue.push(candidate.cause, candidate.lastError);
  }
  return false;
}
function isTooManyImagesOrDocumentsError(error3) {
  return TOO_MANY_IMAGES_OR_DOCUMENTS_MESSAGE_MARKERS.some(marker17 => errorMessageIncludes(error3, marker17));
}
function getRetryDirective(error3, options2) {
  if (options2.enableRetryRateLimited === false && isHttpRateLimitError(error3)) {
    return {
      errorType: "RateLimited",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error3 instanceof OutputTokensLimitExceededError || hasErrorName(error3, "OutputTokensLimitExceededError")) {
    const enableRetryOutputTokenLimit = options2.enableRetryOutputTokenLimit ?? true;
    return {
      errorType: "OutputTokensLimitExceededError",
      shouldRetry: enableRetryOutputTokenLimit,
      retryDelayMs: enableRetryOutputTokenLimit ? options2.transientRetryDelayMs : 0,
      requestShorterOutput: enableRetryOutputTokenLimit,
      reduceInputs: enableRetryOutputTokenLimit && (options2.enableReduceInputsRetry ?? false)
    };
  }
  if (error3 instanceof InputTokenLimitError || hasErrorName(error3, "InputTokenLimitError")) {
    const reduceInputs = options2.enableReduceInputsRetry ?? false;
    return {
      errorType: "InputTokenLimitError",
      shouldRetry: reduceInputs,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.ResourceExhausted) || hasErrorName(error3, "ResourceExhausted")) {
    if (isTextFieldsTooLargeError(error3)) {
      const reduceInputs = options2.enableReduceInputsRetry ?? false;
      return {
        errorType: "InputTooLargeError",
        shouldRetry: reduceInputs,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs
      };
    }
    if (isInvalidJsonError(error3)) {
      return {
        errorType: "InvalidJson",
        shouldRetry: false,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    if (isInvalidArgumentError(error3)) {
      return {
        errorType: "InvalidArgument",
        shouldRetry: false,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    return {
      errorType: "ResourceExhausted",
      shouldRetry: true,
      retryDelayMs: options2.transientRetryDelayMs,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.Unavailable) || hasErrorName(error3, "Unavailable")) {
    return {
      errorType: "Unavailable",
      shouldRetry: true,
      retryDelayMs: options2.transientRetryDelayMs,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.Aborted) || hasErrorName(error3, "UserAbortedError") || hasErrorName(error3, "AbortError")) {
    return {
      errorType: "AbortError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasErrorName(error3, "InteractionListenerStreamClosedError")) {
    return {
      errorType: "InteractionListenerStreamClosedError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.Unauthenticated) || hasErrorName(error3, "Unauthenticated")) {
    return {
      errorType: "Unauthenticated",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.InvalidArgument) || hasErrorName(error3, "InvalidArgument")) {
    if (isUserApiKeyRateLimitExceededError(error3)) {
      return {
        errorType: "InvalidArgument",
        shouldRetry: true,
        retryDelayMs: options2.transientRetryDelayMs,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    return {
      errorType: "InvalidArgument",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error3, CONNECT_ERROR_CODES.NotFound) || hasErrorName(error3, "NotFound") || hasErrorName(error3, "StringNotFoundError")) {
    return {
      errorType: "NotFound",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error3 instanceof NoSummaryResponseError || hasErrorName(error3, "NoSummaryResponseError")) {
    return {
      errorType: "NoSummaryResponseError",
      shouldRetry: options2.enableRetryNoSummaryResponse ?? false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error3 instanceof CannotTruncatePromptError || hasErrorName(error3, "CannotTruncatePromptError")) {
    return {
      errorType: "CannotTruncatePromptError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error3 instanceof Error) {
    return {
      errorType: error3.name || "UncategorizedError",
      shouldRetry: options2.enableRetryUncategorizedErrors ?? true,
      retryDelayMs: options2.enableRetryUncategorizedErrors ?? true ? options2.transientRetryDelayMs : 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  return {
    errorType: "UnknownError",
    shouldRetry: false,
    retryDelayMs: 0,
    requestShorterOutput: false,
    reduceInputs: false
  };
}
var NoSummaryResponseError, SummaryPlaceholderRejectedError, CONNECT_ERROR_CODES, TOO_MANY_IMAGES_OR_DOCUMENTS_MESSAGE_MARKERS, CannotTruncatePromptError;
var init_error_handling = __esm({
  "../agent-summarization/dist/error-handling.js"() {
    "use strict";

    init_dist17();
    NoSummaryResponseError = class _NoSummaryResponseError extends Error {
      constructor() {
        super("No assistant response received");
        this.name = "NoSummaryResponseError";
        Object.setPrototypeOf(this, _NoSummaryResponseError.prototype);
      }
    };
    SummaryPlaceholderRejectedError = class extends Error {
      constructor(details) {
        super(`Context summarization on ${details.summarizerModelId} failed (${details.errorKind}); the previous context was kept`, details.cause === void 0 ? void 0 : {
          cause: details.cause
        });
        this.name = "SummaryPlaceholderRejectedError";
        Object.setPrototypeOf(this, new.target.prototype);
        this.errorKind = details.errorKind;
        this.summarizerModelId = details.summarizerModelId;
      }
    };
    CONNECT_ERROR_CODES = {
      InvalidArgument: 3,
      NotFound: 5,
      ResourceExhausted: 8,
      Aborted: 10,
      Unavailable: 14,
      Unauthenticated: 16
    };
    TOO_MANY_IMAGES_OR_DOCUMENTS_MESSAGE_MARKERS = ["request contained too many images or documents", "too many images or documents error", "too many images and documents", "too much media"];
    CannotTruncatePromptError = class extends Error {
      constructor(message, details) {
        super(message);
        this.name = "CannotTruncatePromptError";
        Object.setPrototypeOf(this, new.target.prototype);
        this.totalMessages = details.totalMessages;
        this.originalChars = details.originalChars;
        this.budgetChars = details.budgetChars;
      }
    };
  }
});