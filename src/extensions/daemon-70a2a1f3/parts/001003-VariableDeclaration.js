var init_tokenparser = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/tokenparser.js"() {
    init_utf_8();
    init_tokenType();
    init_stackElement();
    (function (TokenParserState2) {
      TokenParserState2[TokenParserState2["VALUE"] = 0] = "VALUE";
      TokenParserState2[TokenParserState2["KEY"] = 1] = "KEY";
      TokenParserState2[TokenParserState2["COLON"] = 2] = "COLON";
      TokenParserState2[TokenParserState2["COMMA"] = 3] = "COMMA";
      TokenParserState2[TokenParserState2["ENDED"] = 4] = "ENDED";
      TokenParserState2[TokenParserState2["ERROR"] = 5] = "ERROR";
      TokenParserState2[TokenParserState2["SEPARATOR"] = 6] = "SEPARATOR";
    })(TokenParserState || (TokenParserState = {}));
    defaultOpts2 = {
      paths: void 0,
      keepStack: true,
      separator: void 0,
      emitPartialValues: false
    };
    TokenParserError = class _TokenParserError extends Error {
      constructor(message) {
        super(message);
        Object.setPrototypeOf(this, _TokenParserError.prototype);
      }
    };
    TokenParser = class {
      constructor(opts) {
        this.state = TokenParserState.VALUE;
        this.mode = void 0;
        this.key = void 0;
        this.value = void 0;
        this.stack = [];
        opts = Object.assign(Object.assign({}, defaultOpts2), opts);
        if (opts.paths) {
          this.paths = opts.paths.map(path57 => {
            if (path57 === void 0 || path57 === "$*") return void 0;
            if (!path57.startsWith("$")) throw new TokenParserError(`Invalid selector "${path57}". Should start with "$".`);
            const pathParts = path57.split(".").slice(1);
            if (pathParts.includes("")) throw new TokenParserError(`Invalid selector "${path57}". ".." syntax not supported.`);
            return pathParts;
          });
        }
        this.keepStack = opts.keepStack || false;
        this.separator = opts.separator;
        if (!opts.emitPartialValues) {
          this.emitPartial = () => {};
        }
      }
      shouldEmit() {
        if (!this.paths) return true;
        return this.paths.some(path57 => {
          var _a18;
          if (path57 === void 0) return true;
          if (path57.length !== this.stack.length) return false;
          for (let i = 0; i < path57.length - 1; i++) {
            const selector2 = path57[i];
            const key = this.stack[i + 1].key;
            if (selector2 === "*") continue;
            if (selector2 !== key) return false;
          }
          const selector = path57[path57.length - 1];
          if (selector === "*") return true;
          return selector === ((_a18 = this.key) === null || _a18 === void 0 ? void 0 : _a18.toString());
        });
      }
      push() {
        this.stack.push({
          key: this.key,
          value: this.value,
          mode: this.mode,
          emit: this.shouldEmit()
        });
      }
      pop() {
        const value = this.value;
        let emit2;
        ({
          key: this.key,
          value: this.value,
          mode: this.mode,
          emit: emit2
        } = this.stack.pop());
        this.state = this.mode !== void 0 ? TokenParserState.COMMA : TokenParserState.VALUE;
        this.emit(value, emit2);
      }
      emit(value, emit2) {
        if (!this.keepStack && this.value && this.stack.every(item => !item.emit)) {
          delete this.value[this.key];
        }
        if (emit2) {
          this.onValue({
            value,
            key: this.key,
            parent: this.value,
            stack: this.stack
          });
        }
        if (this.stack.length === 0) {
          if (this.separator) {
            this.state = TokenParserState.SEPARATOR;
          } else if (this.separator === void 0) {
            this.end();
          }
        }
      }
      emitPartial(value) {
        if (!this.shouldEmit()) return;
        if (this.state === TokenParserState.KEY) {
          this.onValue({
            value: void 0,
            key: value,
            parent: this.value,
            stack: this.stack,
            partial: true
          });
          return;
        }
        this.onValue({
          value,
          key: this.key,
          parent: this.value,
          stack: this.stack,
          partial: true
        });
      }
      get isEnded() {
        return this.state === TokenParserState.ENDED;
      }
      write({
        token,
        value,
        partial: partial2
      }) {
        try {
          if (partial2) {
            this.emitPartial(value);
            return;
          }
          if (this.state === TokenParserState.VALUE) {
            if (token === tokenType_default.STRING || token === tokenType_default.NUMBER || token === tokenType_default.TRUE || token === tokenType_default.FALSE || token === tokenType_default.NULL) {
              if (this.mode === TokenParserMode.OBJECT) {
                this.value[this.key] = value;
                this.state = TokenParserState.COMMA;
              } else if (this.mode === TokenParserMode.ARRAY) {
                this.value.push(value);
                this.state = TokenParserState.COMMA;
              }
              this.emit(value, this.shouldEmit());
              return;
            }
            if (token === tokenType_default.LEFT_BRACE) {
              this.push();
              if (this.mode === TokenParserMode.OBJECT) {
                this.value = this.value[this.key] = {};
              } else if (this.mode === TokenParserMode.ARRAY) {
                const val = {};
                this.value.push(val);
                this.value = val;
              } else {
                this.value = {};
              }
              this.mode = TokenParserMode.OBJECT;
              this.state = TokenParserState.KEY;
              this.key = void 0;
              this.emitPartial();
              return;
            }
            if (token === tokenType_default.LEFT_BRACKET) {
              this.push();
              if (this.mode === TokenParserMode.OBJECT) {
                this.value = this.value[this.key] = [];
              } else if (this.mode === TokenParserMode.ARRAY) {
                const val = [];
                this.value.push(val);
                this.value = val;
              } else {
                this.value = [];
              }
              this.mode = TokenParserMode.ARRAY;
              this.state = TokenParserState.VALUE;
              this.key = 0;
              this.emitPartial();
              return;
            }
            if (this.mode === TokenParserMode.ARRAY && token === tokenType_default.RIGHT_BRACKET && this.value.length === 0) {
              this.pop();
              return;
            }
          }
          if (this.state === TokenParserState.KEY) {
            if (token === tokenType_default.STRING) {
              this.key = value;
              this.state = TokenParserState.COLON;
              this.emitPartial();
              return;
            }
            if (token === tokenType_default.RIGHT_BRACE && Object.keys(this.value).length === 0) {
              this.pop();
              return;
            }
          }
          if (this.state === TokenParserState.COLON) {
            if (token === tokenType_default.COLON) {
              this.state = TokenParserState.VALUE;
              return;
            }
          }
          if (this.state === TokenParserState.COMMA) {
            if (token === tokenType_default.COMMA) {
              if (this.mode === TokenParserMode.ARRAY) {
                this.state = TokenParserState.VALUE;
                this.key += 1;
                return;
              }
              if (this.mode === TokenParserMode.OBJECT) {
                this.state = TokenParserState.KEY;
                return;
              }
            }
            if (token === tokenType_default.RIGHT_BRACE && this.mode === TokenParserMode.OBJECT || token === tokenType_default.RIGHT_BRACKET && this.mode === TokenParserMode.ARRAY) {
              this.pop();
              return;
            }
          }
          if (this.state === TokenParserState.SEPARATOR) {
            if (token === tokenType_default.SEPARATOR && value === this.separator) {
              this.state = TokenParserState.VALUE;
              return;
            }
          }
          if (token === tokenType_default.SEPARATOR && this.state !== TokenParserState.SEPARATOR && Array.from(value).map(n => n.charCodeAt(0)).every(n => n === charset.SPACE || n === charset.NEWLINE || n === charset.CARRIAGE_RETURN || n === charset.TAB)) {
            return;
          }
          throw new TokenParserError(`Unexpected ${tokenType_default[token]} (${JSON.stringify(value)}) in state ${TokenParserStateToString(this.state)}`);
        } catch (err) {
          this.error(err);
        }
      }
      error(err) {
        if (this.state !== TokenParserState.ENDED) {
          this.state = TokenParserState.ERROR;
        }
        this.onError(err);
      }
      end() {
        if (this.state !== TokenParserState.VALUE && this.state !== TokenParserState.SEPARATOR || this.stack.length > 0) {
          this.error(new Error(`Parser ended in mid-parsing (state: ${TokenParserStateToString(this.state)}). Either not all the data was received or the data was invalid.`));
        } else {
          this.state = TokenParserState.ENDED;
          this.onEnd();
        }
      }
      onValue(parsedElementInfo) {
        throw new TokenParserError(`Can't emit data before the "onValue" callback has been set up.`);
      }
      onError(err) {
        throw err;
      }
      onEnd() {}
    };
  }
});
var JSONParser;
var init_jsonparser = __esm({
  "../../node_modules/.pnpm/@streamparser+json@0.0.21/node_modules/@streamparser/json/dist/mjs/jsonparser.js"() {
    init_tokenizer();
    init_tokenparser();
    JSONParser = class {
      constructor(opts = {}) {
        this.tokenizer = new Tokenizer(opts);
        this.tokenParser = new TokenParser(opts);
        this.tokenizer.onToken = this.tokenParser.write.bind(this.tokenParser);
        this.tokenizer.onEnd = () => {
          if (!this.tokenParser.isEnded) this.tokenParser.end();
        };
        this.tokenParser.onError = this.tokenizer.error.bind(this.tokenizer);
        this.tokenParser.onEnd = () => {
          if (!this.tokenizer.isEnded) this.tokenizer.end();
        };
      }
      get isEnded() {
        return this.tokenizer.isEnded && this.tokenParser.isEnded;
      }
      write(input) {
        this.tokenizer.write(input);
      }
      end() {
        this.tokenizer.end();
      }
      set onToken(cb) {
        this.tokenizer.onToken = parsedToken => {
          cb(parsedToken);
          this.tokenParser.write(parsedToken);
        };
      }
      set onValue(cb) {
        this.tokenParser.onValue = cb;
      }
      set onError(cb) {
        this.tokenizer.onError = cb;
      }
      set onEnd(cb) {
        this.tokenParser.onEnd = () => {
          if (!this.tokenizer.isEnded) this.tokenizer.end();
          cb.call(this.tokenParser);
        };
      }
    };
  }
});
function preprocessLenientEnumValue(value, options2) {
  if (typeof value !== "string" || options2.includes(value)) {
    return value;
  }
  const lower = value.toLowerCase();
  const matches = options2.filter(option => option.toLowerCase() === lower);
  return matches.length === 1 ? reportShim(enumCasing.applied(matches[0])).value : value;
}
function lenientEnum(schema2) {
  return external_exports.preprocess(value => preprocessLenientEnumValue(value, schema2.options), schema2);
}
var enumCasing;
var init_lenient_enum = __esm({
  "../agent/dist/tools/lenient-enum.js"() {
    "use strict";

    init_zod();
    init_shim();
    enumCasing = defineShim({
      name: "enum_casing"
    });
  }
});
function throttlePartialToolCall(send) {
  let lastSentAt = 0;
  let pending = false;
  const emitNow = () => {
    send();
    lastSentAt = Date.now();
    pending = false;
  };
  return {
    emit: () => {
      if (Date.now() - lastSentAt >= PARTIAL_TOOL_CALL_INTERVAL_MS) {
        emitNow();
      } else {
        pending = true;
      }
    },
    emitNow,
    flush: () => {
      if (pending) {
        emitNow();
      }
    }
  };
}
var PARTIAL_TOOL_CALL_INTERVAL_MS;
var init_partial_tool_call_throttle = __esm({
  "../agent/dist/tools/core/partial-tool-call-throttle.js"() {
    "use strict";

    PARTIAL_TOOL_CALL_INTERVAL_MS = 500;
  }
});
function stringToTodoStatus(status) {
  switch (status) {
    case "pending":
      return TodoStatus.PENDING;
    case "in_progress":
      return TodoStatus.IN_PROGRESS;
    case "completed":
      return TodoStatus.COMPLETED;
    case "cancelled":
      return TodoStatus.CANCELLED;
    default:
      {
        const _exhaustive = status;
        return TodoStatus.UNSPECIFIED;
      }
  }
}
function todoStatusToString(status) {
  switch (status) {
    case TodoStatus.PENDING:
      return "pending";
    case TodoStatus.IN_PROGRESS:
      return "in_progress";
    case TodoStatus.COMPLETED:
      return "completed";
    case TodoStatus.CANCELLED:
      return "cancelled";
    default:
      return "unspecified";
  }
}
function isFinishedTodo(todo) {
  return todo.status === TodoStatus.COMPLETED || todo.status === TodoStatus.CANCELLED;
}
function pruneFinishedTodos(todos) {
  const finishedWithIndex = todos.map((todo, index) => ({
    todo,
    index
  })).filter(({
    todo
  }) => isFinishedTodo(todo));
  if (finishedWithIndex.length <= MAX_FINISHED_TODOS) {
    return todos;
  }
  const byRecency = [...finishedWithIndex].sort((a, b2) => {
    const aUpdated = a.todo.updatedAt || a.todo.createdAt || BigInt(0);
    const bUpdated = b2.todo.updatedAt || b2.todo.createdAt || BigInt(0);
    if (aUpdated !== bUpdated) {
      return aUpdated > bUpdated ? -1 : 1;
    }
    return b2.index - a.index;
  });
  const prunedIndices = new Set(byRecency.slice(MAX_FINISHED_TODOS).map(({
    index
  }) => index));
  return todos.filter((_2, index) => !prunedIndices.has(index));
}
function formatTodosForSummarization(todoItems) {
  if (todoItems.length === 0) return void 0;
  const unwrapped = todoItems.map(todo => fromRedactedTodoItem(todo, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
  return pruneFinishedTodos(unwrapped).map(todo => {
    const statusStr = todoStatusToString(todo.status).toUpperCase();
    return `- **${statusStr}**: ${todo.content} (id: ${todo.id})`;
  }).join("\n");
}
function createTodoItem(rawTodo, existingTodo) {
  return new TodoItem({
    id: rawTodo.id,
    content: rawTodo.content || existingTodo?.content || "",
    status: stringToTodoStatus(rawTodo.status),
    createdAt: existingTodo?.createdAt || BigInt(Date.now()),
    updatedAt: BigInt(Date.now())
  });
}
function createUpdateTodosToolCall(updateTodosTool) {
  return new ToolCall({
    tool: {
      case: "updateTodosToolCall",
      value: updateTodosTool
    }
  });
}
function createStreamingTodoParser(ctx, interactionHandler, meta, existingTodosMap) {
  const parser = new JSONParser({
    emitPartialTokens: true
  });
  const streamedTodos = [];
  const partialToolCall = throttlePartialToolCall(() => {
    interactionHandler.emitPartialToolCall(ctx, meta.toolCallId, createUpdateTodosToolCall(new UpdateTodosToolCall({
      args: new UpdateTodosArgs({
        todos: streamedTodos
      })
    })));
  });
  parser.onValue = ({
    value,
    key,
    stack
  }) => {
    if (stack.length === 2 && typeof key === "number" && value && typeof value === "object" && "id" in value && "status" in value) {
      const todoItem = todoItemSchema.parse(value);
      streamedTodos.push(createTodoItem(todoItem, existingTodosMap.get(todoItem.id)));
      partialToolCall.emit();
    }
  };
  return {
    parser,
    flushPartialToolCall: partialToolCall.flush
  };
}
var todoStatusSchema, todoItemSchema, MAX_FINISHED_TODOS;
var init_common13 = __esm({
  "../agent/dist/tools/core/todo/common.js"() {
    "use strict";

    init_agent_pb();
    init_todo_tool_pb();
    init_agent_v1();
    init_dist12();
    init_jsonparser();
    init_zod();
    init_lenient_enum();
    init_partial_tool_call_throttle();
    todoStatusSchema = lenientEnum(external_exports.enum(["pending", "in_progress", "completed", "cancelled"]));
    todoItemSchema = external_exports.object({
      id: external_exports.string(),
      content: external_exports.string().optional(),
      status: todoStatusSchema
    });
    MAX_FINISHED_TODOS = 50;
  }
});
async function loadActiveSubscriptionsSummaryBlock(ctx, load2) {
  try {
    const block = await withTimeout(load2(), ACTIVE_SUBSCRIPTIONS_BLOCK_TIMEOUT_MS);
    return block !== void 0 && block.length > 0 ? block : void 0;
  } catch (error3) {
    logger68.warn(ctx, "[summarization] active subscriptions block unavailable; compacting without it", {
      error: error3 instanceof Error ? error3.message : String(error3)
    });
    return void 0;
  }
}
function countMessageKinds(messages) {
  let userMessages = 0;
  let systemMessages = 0;
  let assistantMessages = 0;
  let toolMessages = 0;
  let toolCalls = 0;
  for (const message of messages) {
    switch (message.role) {
      case "user":
        userMessages++;
        break;
      case "system":
        systemMessages++;
        break;
      case "assistant":
        assistantMessages++;
        if (Array.isArray(message.content)) {
          for (const part of message.content) {
            if (part.type === "tool-call") {
              toolCalls++;
            }
          }
        }
        break;
      case "tool":
        toolMessages++;
        break;
      default:
        {
          const _exhaustiveCheck = message;
          throw new Error(`Unknown message role: ${String(_exhaustiveCheck)}`);
        }
    }
  }
  return {
    userMessages,
    systemMessages,
    assistantMessages,
    toolMessages,
    toolCalls
  };
}
function messagesEqualByValue(storedMessage, liveMessage) {
  if (liveMessage === void 0) return false;
  if (storedMessage === liveMessage) return true;
  if (storedMessage.role !== liveMessage.role) return false;
  return coreMessageJson(fromRedactedCoreMessage(storedMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED)) === coreMessageJson(fromRedactedCoreMessage(liveMessage, PrivacyCapability.UNSAFE_ALWAYS_ALLOWED));
}
function summaryTranscriptsFolder(config2, requestContext) {
  return config2.enableTranscriptInSummary === true && config2.agentType !== AgentType.BACKGROUND ? requestContext.env?.agentTranscriptsFolder : void 0;
}
var __addDisposableResource59, __disposeResources59, logger68, ACTIVE_SUBSCRIPTIONS_BLOCK_TIMEOUT_MS, summarizationTime, summarizationGenerationTime, summarizationCounter, backgroundSummarizationStarted, backgroundSummarizationDiscarded, backgroundSummarizationPersisted, backgroundSummarizationTimeSavedMs, backgroundSummarizationPersistedEstimatedTokens, backgroundSummarizationPersistedAdditionalMessages, COMPACTION_SEGMENT_FLUSH_TIMEOUT_MS, SummarizationOrchestrator;