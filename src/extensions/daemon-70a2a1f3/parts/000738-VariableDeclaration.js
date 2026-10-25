var MAX_AGENT_STEPS, SEND_SLACK_MESSAGE_V2_TOOL_NAME, SLACK_AGENT_TOOLS_MCP_SERVER_ID, SLACK_SEND_MESSAGE_MCP_TOOL_NAME, OFFER_REPOSITORY_SWITCH_TOOL_NAME, SLACK_OFFER_REPOSITORY_SWITCH_MCP_TOOL_NAME, START_SLACK_STREAMING_TOOL_NAME, SLACK_START_STREAMING_MCP_TOOL_NAME, SLACK_SET_STATUS_MCP_TOOL_NAME, AUTOMATION_TOOLS_MCP_SERVER_ID, BOT_SKILLS_PLUGIN_PATH, NAMED_AGENT_HOME_STORE_PATH, NAMED_AGENT_SELF_MEMORY_FILE, NAMED_AGENT_STORE_SELF_PATH, NAMED_AGENT_LEGACY_SOUL_MEMORY_FILE, NAMED_AGENT_STORE_ACTIVITY_DIR, CURSOR_SUBSCRIPTIONS_MCP_SERVER_NAME, SUBSCRIBE_TIMER_TOOL_NAME, SUBSCRIBE_SLACK_THREAD_TOOL_NAME, SUBSCRIBE_SLACK_CHANNEL_TOOL_NAME, SUBSCRIBE_SLACK_NEW_CHANNELS_TOOL_NAME, SUBSCRIBE_GITHUB_PR_TOOL_NAME, SUBSCRIBE_ORIGIN_PR_TOOL_NAME, SUBSCRIBE_ORIGIN_CI_TOOL_NAME, LIST_SUBSCRIPTIONS_TOOL_NAME, UNSUBSCRIBE_TOOL_NAME;
var init_constants5 = __esm({
  "../agent/dist/constants.js"() {
    "use strict";

    MAX_AGENT_STEPS = 512;
    SEND_SLACK_MESSAGE_V2_TOOL_NAME = "SendSlackMessageV2";
    SLACK_AGENT_TOOLS_MCP_SERVER_ID = "Cursor Slack Tools";
    SLACK_SEND_MESSAGE_MCP_TOOL_NAME = "send_slack_message";
    OFFER_REPOSITORY_SWITCH_TOOL_NAME = "OfferRepositorySwitch";
    SLACK_OFFER_REPOSITORY_SWITCH_MCP_TOOL_NAME = "offer_repository_switch";
    START_SLACK_STREAMING_TOOL_NAME = "StartSlackStreaming";
    SLACK_START_STREAMING_MCP_TOOL_NAME = "start_slack_streaming";
    SLACK_SET_STATUS_MCP_TOOL_NAME = "set_slack_status";
    AUTOMATION_TOOLS_MCP_SERVER_ID = "Cursor Automation Tools";
    BOT_SKILLS_PLUGIN_PATH = /\/plugins\/bot-skills(?:@|\/)/;
    NAMED_AGENT_HOME_STORE_PATH = "/cursor/stores/home";
    NAMED_AGENT_SELF_MEMORY_FILE = "SELF.md";
    NAMED_AGENT_STORE_SELF_PATH = `${NAMED_AGENT_HOME_STORE_PATH}/${NAMED_AGENT_SELF_MEMORY_FILE}`;
    NAMED_AGENT_LEGACY_SOUL_MEMORY_FILE = "SOUL.md";
    NAMED_AGENT_STORE_ACTIVITY_DIR = `${NAMED_AGENT_HOME_STORE_PATH}/activity`;
    CURSOR_SUBSCRIPTIONS_MCP_SERVER_NAME = "cursor-subscriptions";
    SUBSCRIBE_TIMER_TOOL_NAME = "subscribe_timer";
    SUBSCRIBE_SLACK_THREAD_TOOL_NAME = "subscribe_slack_thread";
    SUBSCRIBE_SLACK_CHANNEL_TOOL_NAME = "subscribe_slack_channel";
    SUBSCRIBE_SLACK_NEW_CHANNELS_TOOL_NAME = "subscribe_slack_new_channels";
    SUBSCRIBE_GITHUB_PR_TOOL_NAME = "subscribe_github_pr";
    SUBSCRIBE_ORIGIN_PR_TOOL_NAME = "subscribe_origin_pr";
    SUBSCRIBE_ORIGIN_CI_TOOL_NAME = "subscribe_origin_ci";
    LIST_SUBSCRIPTIONS_TOOL_NAME = "list_subscriptions";
    UNSUBSCRIBE_TOOL_NAME = "unsubscribe";
  }
});
function automationToolNameToSnakeCase(name17) {
  return name17.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1_$2").toLowerCase();
}
function getMountedPathModule(mountPath) {
  return import_node_path16.default.win32.isAbsolute(mountPath) && !import_node_path16.default.posix.isAbsolute(mountPath) ? import_node_path16.default.win32 : import_node_path16.default.posix;
}
function resolveAutomationMemoryDirectory(stores) {
  const automationStore = stores.find(store => store.kind === MountedAgentStoreKind.PRINCIPAL && store.alias === AGENT_STORE_AUTOMATION_MOUNT_NAME);
  const mountPath = automationStore?.path?.trim();
  if (mountPath === void 0 || mountPath.length === 0) {
    return void 0;
  }
  return getMountedPathModule(mountPath).join(mountPath, AUTOMATION_MEMORY_DIRECTORY_NAME);
}
function buildAutomationMemoryInstruction(memoryDirectory) {
  const pathModule = getMountedPathModule(memoryDirectory);
  const defaultFile = pathModule.join(memoryDirectory, AUTOMATION_MEMORY_DEFAULT_FILE);
  const directoryPrefix = `${memoryDirectory}${pathModule.sep}`;
  return [`Your durable memories live in the directory ${memoryDirectory}; use your normal file tools on it.`, `At the start of a run, inspect ${directoryPrefix} for prior context. Read ${defaultFile} if it exists, along with any relevant topic files.`, "When you learn something that should persist across runs, update those files with ordinary file edits.", "Prefer short, factual notes. Re-read a file before rewriting it if another run may have changed it.", `Prefer per-topic files under ${directoryPrefix} over one ever-growing note when topics diverge.`, "Do not invent a memory tool \u2014 write the files directly."].join(" ");
}
function materializeAutomationMemoryInstruction(automationInstructions, stores) {
  if (!automationInstructions.includes(AUTOMATION_MEMORY_INSTRUCTION_MARKER)) {
    return automationInstructions;
  }
  const memoryDirectory = resolveAutomationMemoryDirectory(stores);
  const replacement = memoryDirectory !== void 0 ? buildAutomationMemoryInstruction(memoryDirectory) : AUTOMATION_MEMORY_UNAVAILABLE_INSTRUCTION;
  return automationInstructions.split(AUTOMATION_MEMORY_INSTRUCTION_MARKER).join(replacement);
}
var import_node_path16, AUTOMATION_MEMORY_DIRECTORY_NAME, AUTOMATION_MEMORY_DEFAULT_FILE, AUTOMATION_MEMORY_INSTRUCTION_MARKER, AUTOMATION_MEMORY_UNAVAILABLE_INSTRUCTION;
var init_automations = __esm({
  "../agent/dist/prompts/bugbot/automations.js"() {
    "use strict";

    import_node_path16 = __toESM(require("node:path"), 1);
    init_dist2();
    init_request_context_exec_pb();
    AUTOMATION_MEMORY_DIRECTORY_NAME = "memories";
    AUTOMATION_MEMORY_DEFAULT_FILE = "MEMORIES.md";
    AUTOMATION_MEMORY_INSTRUCTION_MARKER = "__CURSOR_AUTOMATION_MEMORY_INSTRUCTIONS__";
    AUTOMATION_MEMORY_UNAVAILABLE_INSTRUCTION = "Automation memory is unavailable for this run. Do not attempt to read or write memory; continue with the available context and tools.";
  }
});
function isAutomationsPlatformCommunicationToolName(toolName) {
  return automationsPlatformCommunicationToolNameSet.has(toolName);
}
function isSubagentExcludedPlatformCommunicationToolName(toolName) {
  return subagentExcludedPlatformCommunicationToolNameSet.has(toolName);
}
function isSubagentExcludedCommunicationMcpTool(args) {
  return subagentExcludedCommunicationMcpToolNamesByServer.get(args.serverIdentifier.toLowerCase())?.has(args.toolName.toLowerCase()) === true;
}
var AUTOMATIONS_PLATFORM_COMMUNICATION_TOOL_NAMES, automationsPlatformCommunicationToolNameSet, SUBAGENT_EXCLUDED_AUTOMATION_TOOL_NAMES, subagentExcludedPlatformCommunicationToolNameSet, subagentExcludedCommunicationMcpToolNamesByServer;
var init_platform_communication_tools = __esm({
  "../agent/dist/automations/platform-communication-tools.js"() {
    "use strict";

    init_constants5();
    init_automations();
    AUTOMATIONS_PLATFORM_COMMUNICATION_TOOL_NAMES = ["SendSlackMessage", "SendMicrosoftTeamsMessage", "PostReviewCommentOnPr"];
    automationsPlatformCommunicationToolNameSet = new Set(AUTOMATIONS_PLATFORM_COMMUNICATION_TOOL_NAMES);
    SUBAGENT_EXCLUDED_AUTOMATION_TOOL_NAMES = [...AUTOMATIONS_PLATFORM_COMMUNICATION_TOOL_NAMES, "PostToPrComment"];
    subagentExcludedPlatformCommunicationToolNameSet = new Set([...SUBAGENT_EXCLUDED_AUTOMATION_TOOL_NAMES, SEND_SLACK_MESSAGE_V2_TOOL_NAME, OFFER_REPOSITORY_SWITCH_TOOL_NAME, START_SLACK_STREAMING_TOOL_NAME]);
    subagentExcludedCommunicationMcpToolNamesByServer = new Map([[SLACK_AGENT_TOOLS_MCP_SERVER_ID.toLowerCase(), new Set([SLACK_OFFER_REPOSITORY_SWITCH_MCP_TOOL_NAME, SLACK_SEND_MESSAGE_MCP_TOOL_NAME, SLACK_SET_STATUS_MCP_TOOL_NAME, SLACK_START_STREAMING_MCP_TOOL_NAME])], [AUTOMATION_TOOLS_MCP_SERVER_ID.toLowerCase(), new Set(SUBAGENT_EXCLUDED_AUTOMATION_TOOL_NAMES.map(automationToolNameToSnakeCase))]]);
  }
});
function classifierResultToProto(result) {
  if (result.kind === "classification-succeeded") {
    const suggestedSandboxMode = (() => {
      switch (result.suggestedSandboxMode) {
        case "SANDBOX":
          return CommandClassifierResult_SuggestedSandboxMode.SANDBOX;
        case "NO_SANDBOX":
          return CommandClassifierResult_SuggestedSandboxMode.NO_SANDBOX;
        default:
          return CommandClassifierResult_SuggestedSandboxMode.UNDETERMINED;
      }
    })();
    return new CommandClassifierResult({
      commands: result.commands.map(cmd => new CommandClassifierResult_ClassifiedCommand({
        name: cmd.name,
        arguments: cmd.arguments,
        suggestedAllowlistEntry: cmd.suggestedAllowlistEntry,
        subcommandTokens: cmd.subcommandTokens
      })),
      suggestedSandboxMode,
      classificationFailed: false
    });
  }
  return new CommandClassifierResult({
    commands: [],
    suggestedSandboxMode: CommandClassifierResult_SuggestedSandboxMode.UNDETERMINED,
    classificationFailed: true
  });
}
function resolveSelfSummaryFlavor(config2) {
  return config2?.resolveFlavor?.() ?? config2?.flavor ?? "generic";
}
function isCloudAgentComputerUseEligibleEnvironment(backgroundAgentSource) {
  return backgroundAgentSource !== BackgroundComposerSource.GITHUB_CI_AUTOFIX && backgroundAgentSource !== BackgroundComposerSource.BUGBOT_AUTOFIX;
}
function isCloudAgentTestingPromptEligibleEnvironment(backgroundAgentSource) {
  return isCloudAgentComputerUseEligibleEnvironment(backgroundAgentSource);
}
function isComputerUseEligibleModel(modelId) {
  const modelIdLower = modelId.toLowerCase();
  return COMPUTER_USE_ELIGIBLE_MODEL_PREFIXES.some(prefix => modelIdLower === prefix || modelIdLower.startsWith(`${prefix}-`));
}
function shouldEnableComputerUse(props) {
  if (props.agentType !== AgentType.BACKGROUND || props.isBackground !== true) {
    return false;
  }
  if (!shouldUseExperimentalCloudBehavior({
    agentType: props.agentType,
    enableCloudTesting: props.enableCloudTesting
  })) {
    return false;
  }
  if (!isCloudAgentComputerUseEligibleEnvironment(props.backgroundAgentSource)) {
    return false;
  }
  return isComputerUseEligibleModel(props.modelId);
}
var NoopWebScraperService, NoopDocumentationHydrationService, NoopCommandClassifierService, AgentType, shouldUseExperimentalCloudBehavior, COMPUTER_USE_ELIGIBLE_MODEL_PREFIXES;
var init_agent_config = __esm({
  "../agent/dist/utils/agent-config.js"() {
    "use strict";

    init_shell_exec_pb();
    init_background_composer_pb();
    NoopWebScraperService = class {
      async getContentInWebsiteFast(_ctx, _url3) {
        return null;
      }
    };
    NoopDocumentationHydrationService = class {
      async hydrateDocumentation(_ctx, _documentationIdentifiers, _conversationQuery) {
        return {
          chunks: [],
          customDocNotes: []
        };
      }
    };
    NoopCommandClassifierService = class {
      async classifyCommand(_ctx, _args) {
        return {
          kind: "classification-failed"
        };
      }
    };
    (function (AgentType2) {
      AgentType2["IDE"] = "ide";
      AgentType2["CLI"] = "cli";
      AgentType2["BACKGROUND"] = "background";
      AgentType2["BUGBOT"] = "bugbot";
    })(AgentType || (AgentType = {}));
    shouldUseExperimentalCloudBehavior = props => props.enableCloudTesting === true && props.agentType === AgentType.BACKGROUND;
    COMPUTER_USE_ELIGIBLE_MODEL_PREFIXES = ["claude-4-sonnet", "claude-4.5-sonnet", "claude-4.5-haiku", "claude-4.5-opus"];
  }
});
var SubagentResumeMode;
var init_types7 = __esm({
  "../agent/dist/tools/core/subagent/types.js"() {
    "use strict";

    (function (SubagentResumeMode2) {
      SubagentResumeMode2["DEFAULT"] = "DEFAULT";
      SubagentResumeMode2["LAST_AGENT"] = "LAST_AGENT";
      SubagentResumeMode2["LAST_AGENT_SAME_TYPE"] = "LAST_AGENT_SAME_TYPE";
    })(SubagentResumeMode || (SubagentResumeMode = {}));
  }
});
function mapScrollDirection(direction) {
  switch (direction) {
    case "up":
      return ScrollDirection.UP;
    case "down":
      return ScrollDirection.DOWN;
    case "left":
      return ScrollDirection.LEFT;
    case "right":
      return ScrollDirection.RIGHT;
    default:
      {
        const _exhaustive = direction;
        throw new Error(`Unknown scroll direction: ${_exhaustive}`);
      }
  }
}
function makeCoordinate(tuple) {
  if (tuple === void 0) {
    return void 0;
  }
  return new Coordinate({
    x: tuple[0],
    y: tuple[1]
  });
}
var AnthropicAdapter, anthropicAdapter;
var init_anthropic2 = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/adapters/anthropic.js"() {
    "use strict";

    init_computer_use_tool_pb();
    AnthropicAdapter = class {
      constructor() {
        this.providerId = "anthropic";
      }
      parseAction(input, _config) {
        const {
          action,
          coordinate,
          text: text4,
          key,
          scroll_direction,
          scroll_amount,
          duration: duration3,
          start_coordinate
        } = input;
        switch (action) {
          case "screenshot":
            return [new ComputerUseAction({
              action: {
                case: "screenshot",
                value: new ScreenshotAction({})
              }
            })];
          case "left_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate(coordinate),
                  button: MouseButton.LEFT,
                  count: 1,
                  modifierKeys: key
                })
              }
            })];
          case "right_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate(coordinate),
                  button: MouseButton.RIGHT,
                  count: 1,
                  modifierKeys: key
                })
              }
            })];
          case "middle_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate(coordinate),
                  button: MouseButton.MIDDLE,
                  count: 1,
                  modifierKeys: key
                })
              }
            })];
          case "double_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate(coordinate),
                  button: MouseButton.LEFT,
                  count: 2,
                  modifierKeys: key
                })
              }
            })];
          case "triple_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate(coordinate),
                  button: MouseButton.LEFT,
                  count: 3,
                  modifierKeys: key
                })
              }
            })];
          case "type":
            {
              if (text4 === void 0) {
                throw new Error("type action requires text");
              }
              return [new ComputerUseAction({
                action: {
                  case: "type",
                  value: new TypeAction({
                    text: text4
                  })
                }
              })];
            }
          case "key":
            {
              const keyToPress = text4 ?? key;
              if (keyToPress === void 0) {
                throw new Error("key action requires text");
              }
              return [new ComputerUseAction({
                action: {
                  case: "key",
                  value: new KeyAction({
                    key: keyToPress
                  })
                }
              })];
            }
          case "hold_key":
            {
              const keyToHold = text4 ?? key;
              if (keyToHold === void 0) {
                throw new Error("hold_key action requires text");
              }
              if (duration3 === void 0) {
                throw new Error("hold_key action requires duration");
              }
              if (duration3 < 0) {
                throw new Error("hold_key duration must be non-negative");
              }
              if (duration3 > 100) {
                throw new Error("hold_key duration too long (max 100 seconds)");
              }
              const holdTimeMs = duration3 * 1e3;
              return [new ComputerUseAction({
                action: {
                  case: "key",
                  value: new KeyAction({
                    key: keyToHold,
                    holdDurationMs: holdTimeMs
                  })
                }
              })];
            }
          case "scroll":
            {
              if (scroll_direction === void 0) {
                throw new Error("scroll action requires scroll_direction");
              }
              if (scroll_amount === void 0) {
                throw new Error("scroll action requires scroll_amount");
              }
              const amount = Math.round(scroll_amount);
              if (!Number.isFinite(amount) || amount < 1) {
                throw new Error(`scroll_amount must be a whole number >= 1, got ${scroll_amount}`);
              }
              return [new ComputerUseAction({
                action: {
                  case: "scroll",
                  value: new ScrollAction({
                    coordinate: makeCoordinate(coordinate),
                    direction: mapScrollDirection(scroll_direction),
                    amount,
                    modifierKeys: text4
                  })
                }
              })];
            }
          case "mouse_move":
            {
              if (coordinate === void 0) {
                throw new Error("mouse_move action requires coordinate");
              }
              return [new ComputerUseAction({
                action: {
                  case: "mouseMove",
                  value: new MouseMoveAction({
                    coordinate: new Coordinate({
                      x: coordinate[0],
                      y: coordinate[1]
                    })
                  })
                }
              })];
            }
          case "left_click_drag":
            {
              if (start_coordinate === void 0) {
                throw new Error("left_click_drag action requires start_coordinate");
              }
              if (coordinate === void 0) {
                throw new Error("left_click_drag action requires coordinate");
              }
              return [new ComputerUseAction({
                action: {
                  case: "drag",
                  value: new DragAction({
                    path: [new Coordinate({
                      x: start_coordinate[0],
                      y: start_coordinate[1]
                    }), new Coordinate({
                      x: coordinate[0],
                      y: coordinate[1]
                    })],
                    button: MouseButton.LEFT
                  })
                }
              })];
            }
          case "wait":
            {
              if (duration3 === void 0) {
                throw new Error("wait action requires duration");
              }
              if (duration3 < 0) {
                throw new Error("wait duration must be non-negative");
              }
              if (duration3 > 100) {
                throw new Error("wait duration too long (max 100 seconds)");
              }
              const waitTimeMs = duration3 * 1e3;
              return [new ComputerUseAction({
                action: {
                  case: "wait",
                  value: new WaitAction({
                    durationMs: waitTimeMs
                  })
                }
              })];
            }
          case "cursor_position":
            return [new ComputerUseAction({
              action: {
                case: "cursorPosition",
                value: new CursorPositionAction({})
              }
            })];
          case "left_mouse_down":
            return [new ComputerUseAction({
              action: {
                case: "mouseDown",
                value: new MouseDownAction({
                  button: MouseButton.LEFT
                })
              }
            })];
          case "left_mouse_up":
            return [new ComputerUseAction({
              action: {
                case: "mouseUp",
                value: new MouseUpAction({
                  button: MouseButton.LEFT
                })
              }
            })];
          default:
            {
              const _exhaustive = action;
              throw new Error(`Unknown Anthropic action: ${_exhaustive}`);
            }
        }
      }
    };
    anthropicAdapter = new AnthropicAdapter();
  }
});
function mapScrollDirection2(direction) {
  switch (direction) {
    case "up":
      return ScrollDirection.UP;
    case "down":
      return ScrollDirection.DOWN;
    case "left":
      return ScrollDirection.LEFT;
    case "right":
      return ScrollDirection.RIGHT;
    default:
      {
        const _exhaustive = direction;
        throw new Error(`Unknown scroll direction: ${_exhaustive}`);
      }
  }
}
function denormalize(normalized, maxPixels) {
  return Math.round(normalized / 1e3 * maxPixels);
}
var GeminiAdapter, geminiAdapter;
var init_gemini2 = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/adapters/gemini.js"() {
    "use strict";

    init_computer_use_tool_pb();
    GeminiAdapter = class {
      constructor() {
        this.providerId = "gemini";
      }
      makeCoordinate(x, y, config2) {
        return new Coordinate({
          x: denormalize(x, config2.displayWidth),
          y: denormalize(y, config2.displayHeight)
        });
      }
      parseAction(input, config2) {
        const {
          name: name17,
          args
        } = input;
        switch (name17) {
          case "click_at":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("click_at requires x and y");
              }
              return [new ComputerUseAction({
                action: {
                  case: "click",
                  value: new ClickAction({
                    coordinate: this.makeCoordinate(args.x, args.y, config2),
                    button: MouseButton.LEFT,
                    count: 1
                  })
                }
              })];
            }
          case "double_click":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("double_click requires x and y");
              }
              return [new ComputerUseAction({
                action: {
                  case: "click",
                  value: new ClickAction({
                    coordinate: this.makeCoordinate(args.x, args.y, config2),
                    button: MouseButton.LEFT,
                    count: 2
                  })
                }
              })];
            }
          case "hover_at":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("hover_at requires x and y");
              }
              return [new ComputerUseAction({
                action: {
                  case: "mouseMove",
                  value: new MouseMoveAction({
                    coordinate: this.makeCoordinate(args.x, args.y, config2)
                  })
                }
              })];
            }
          case "type_text_at":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("type_text_at requires x and y");
              }
              if (args.text === void 0) {
                throw new Error("type_text_at requires text");
              }
              const actions = [];
              actions.push(new ComputerUseAction({
                action: {
                  case: "click",
                  value: new ClickAction({
                    coordinate: this.makeCoordinate(args.x, args.y, config2),
                    button: MouseButton.LEFT,
                    count: 1
                  })
                }
              }));
              if (args.clear_before_typing !== false) {
                actions.push(new ComputerUseAction({
                  action: {
                    case: "key",
                    value: new KeyAction({
                      key: "ctrl+a"
                    })
                  }
                }));
                actions.push(new ComputerUseAction({
                  action: {
                    case: "key",
                    value: new KeyAction({
                      key: "BackSpace"
                    })
                  }
                }));
              }
              actions.push(new ComputerUseAction({
                action: {
                  case: "type",
                  value: new TypeAction({
                    text: args.text
                  })
                }
              }));
              if (args.press_enter !== false) {
                actions.push(new ComputerUseAction({
                  action: {
                    case: "key",
                    value: new KeyAction({
                      key: "Return"
                    })
                  }
                }));
              }
              return actions;
            }
          case "key_combination":
            {
              if (args.keys === void 0) {
                throw new Error("key_combination requires keys");
              }
              return [new ComputerUseAction({
                action: {
                  case: "key",
                  value: new KeyAction({
                    key: args.keys
                  })
                }
              })];
            }
          case "scroll_at":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("scroll_at requires x and y");
              }
              if (args.direction === void 0) {
                throw new Error("scroll_at requires direction");
              }
              const normalizedMagnitude = args.magnitude ?? 800;
              const isVertical = args.direction === "up" || args.direction === "down";
              const denormalizedMagnitude = denormalize(normalizedMagnitude, isVertical ? config2.displayHeight : config2.displayWidth);
              const amount = Math.max(1, Math.round(denormalizedMagnitude / 100));
              return [new ComputerUseAction({
                action: {
                  case: "scroll",
                  value: new ScrollAction({
                    coordinate: this.makeCoordinate(args.x, args.y, config2),
                    direction: mapScrollDirection2(args.direction),
                    amount
                  })
                }
              })];
            }
          case "scroll_document":
            {
              if (args.direction === void 0) {
                throw new Error("scroll_document requires direction");
              }
              const normalizedMagnitude = args.magnitude ?? 800;
              const isVertical = args.direction === "up" || args.direction === "down";
              const denormalizedMagnitude = denormalize(normalizedMagnitude, isVertical ? config2.displayHeight : config2.displayWidth);
              const amount = Math.max(1, Math.round(denormalizedMagnitude / 100));
              return [new ComputerUseAction({
                action: {
                  case: "scroll",
                  value: new ScrollAction({
                    direction: mapScrollDirection2(args.direction),
                    amount
                  })
                }
              })];
            }
          case "drag_and_drop":
            {
              if (args.x === void 0 || args.y === void 0) {
                throw new Error("drag_and_drop requires x and y");
              }
              if (args.destination_x === void 0 || args.destination_y === void 0) {
                throw new Error("drag_and_drop requires destination_x and destination_y");
              }
              return [new ComputerUseAction({
                action: {
                  case: "drag",
                  value: new DragAction({
                    path: [this.makeCoordinate(args.x, args.y, config2), this.makeCoordinate(args.destination_x, args.destination_y, config2)],
                    button: MouseButton.LEFT
                  })
                }
              })];
            }
          case "wait_5_seconds":
            return [new ComputerUseAction({
              action: {
                case: "wait",
                value: new WaitAction({
                  durationMs: 5e3
                })
              }
            })];
          default:
            {
              const _exhaustive = name17;
              throw new Error(`Unknown Gemini action: ${_exhaustive}`);
            }
        }
      }
    };
    geminiAdapter = new GeminiAdapter();
  }
});
function mapButton(button) {
  switch (button) {
    case "left":
    case void 0:
      return MouseButton.LEFT;
    case "right":
      return MouseButton.RIGHT;
    case "middle":
      return MouseButton.MIDDLE;
    default:
      {
        const _exhaustive = button;
        throw new Error(`Unknown button: ${_exhaustive}`);
      }
  }
}
function convertScrollDelta(deltaX, deltaY) {
  if (Math.abs(deltaY) >= Math.abs(deltaX)) {
    return {
      direction: deltaY < 0 ? ScrollDirection.UP : ScrollDirection.DOWN,
      amount: Math.max(1, Math.abs(deltaY))
    };
  } else {
    return {
      direction: deltaX < 0 ? ScrollDirection.LEFT : ScrollDirection.RIGHT,
      amount: Math.max(1, Math.abs(deltaX))
    };
  }
}
function convertKeyArray(keys) {
  return keys.map(k2 => OPENAI_KEY_MAP[k2] ?? k2.toLowerCase()).join("+");
}
function makeCoordinate2(coord) {
  if (coord.x === void 0 || coord.y === void 0) {
    return void 0;
  }
  return new Coordinate({
    x: coord.x,
    y: coord.y
  });
}
var OPENAI_KEY_MAP, OpenAIAdapter, openaiAdapter;
var init_openai2 = __esm({
  "../agent/dist/tools/cloud-agents/computer-use/adapters/openai.js"() {
    "use strict";

    init_computer_use_tool_pb();
    OPENAI_KEY_MAP = {
      ENTER: "Return",
      LEFT: "Left",
      RIGHT: "Right",
      UP: "Up",
      DOWN: "Down",
      ESC: "Escape",
      SPACE: "space",
      BACKSPACE: "BackSpace",
      TAB: "Tab"
    };
    OpenAIAdapter = class {
      constructor() {
        this.providerId = "openai";
      }
      parseAction(input, _config) {
        const {
          type: type2
        } = input;
        switch (type2) {
          case "click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate2(input),
                  button: mapButton(input.button),
                  count: 1
                })
              }
            })];
          case "double_click":
            return [new ComputerUseAction({
              action: {
                case: "click",
                value: new ClickAction({
                  coordinate: makeCoordinate2(input),
                  button: MouseButton.LEFT,
                  count: 2
                })
              }
            })];
          case "move":
            {
              const coord = makeCoordinate2(input);
              if (!coord) {
                throw new Error("move requires x and y");
              }
              return [new ComputerUseAction({
                action: {
                  case: "mouseMove",
                  value: new MouseMoveAction({
                    coordinate: coord
                  })
                }
              })];
            }
          case "scroll":
            {
              const scrollX = input.scroll_x ?? 0;
              const scrollY = input.scroll_y ?? 0;
              if (scrollX === 0 && scrollY === 0) {
                return [];
              }
              const {
                direction,
                amount
              } = convertScrollDelta(scrollX, scrollY);
              return [new ComputerUseAction({
                action: {
                  case: "scroll",
                  value: new ScrollAction({
                    coordinate: makeCoordinate2(input),
                    direction,
                    amount
                  })
                }
              })];
            }
          case "type":
            {
              if (input.text === void 0) {
                throw new Error("type requires text");
              }
              return [new ComputerUseAction({
                action: {
                  case: "type",
                  value: new TypeAction({
                    text: input.text
                  })
                }
              })];
            }
          case "keypress":
            {
              if (input.keys === void 0 || input.keys.length === 0) {
                throw new Error("keypress requires keys");
              }
              return [new ComputerUseAction({
                action: {
                  case: "key",
                  value: new KeyAction({
                    key: convertKeyArray(input.keys)
                  })
                }
              })];
            }
          case "drag":
            {
              if (input.path === void 0 || input.path.length < 2) {
                throw new Error("drag requires path with at least 2 points");
              }
              return [new ComputerUseAction({
                action: {
                  case: "drag",
                  value: new DragAction({
                    path: input.path.map(([x, y]) => new Coordinate({
                      x,
                      y
                    })),
                    button: MouseButton.LEFT
                  })
                }
              })];
            }
          case "wait":
            {
              if (input.ms === void 0) {
                throw new Error("wait requires ms");
              }
              return [new ComputerUseAction({
                action: {
                  case: "wait",
                  value: new WaitAction({
                    durationMs: input.ms
                  })
                }
              })];
            }
          default:
            {
              const _exhaustive = type2;
              throw new Error(`Unknown OpenAI action: ${_exhaustive}`);
            }
        }
      }
    };
    openaiAdapter = new OpenAIAdapter();
  }
});
function trackComputerUseExecution(ctx, args) {
  const requested = summarizeComputerUseActions(args.input.actions);
  const {
    result
  } = args.output;
  if (result.case !== "success" && result.case !== "error") {
    return;
  }
  const value = result.value;
  getAgentEventTracker(ctx).trackComputerUseExecution(ctx, {
    provider: args.provider,
    toolCallId: args.input.toolCallId,
    requestedActionCount: requested.actionCount,
    executedActionCount: result.case === "success" ? value.actionCount : void 0,
    mouseMoveCount: requested.actionCounts.mouse_move,
    clickCount: requested.actionCounts.click,
    mouseDownCount: requested.actionCounts.mouse_down,
    mouseUpCount: requested.actionCounts.mouse_up,
    dragCount: requested.actionCounts.drag,
    scrollCount: requested.actionCounts.scroll,
    typeCount: requested.actionCounts.type,
    keyCount: requested.actionCounts.key,
    waitCount: requested.actionCounts.wait,
    screenshotCount: requested.actionCounts.screenshot,
    cursorPositionCount: requested.actionCounts.cursor_position,
    outcome: result.case,
    durationMs: args.durationMs,
    screenshotProduced: result.case === "success" && value.screenshot !== void 0 && value.screenshot.length > 0,
    screenshotSavedToTemp: result.case === "success" && value.screenshotPath !== void 0 && value.screenshotPath.length > 0,
    diagnosticScreenshotProduced: result.case === "error" && value.screenshot !== void 0 && value.screenshot.length > 0,
    diagnosticScreenshotSavedToTemp: result.case === "error" && value.screenshotPath !== void 0 && value.screenshotPath.length > 0,
    requestId: getRequestId(ctx),
    parentRequestId: getParentRequestId(ctx),
    rootParentRequestId: getRootParentRequestId(ctx),
    conversationId: getConversationId(ctx),
    requestModelName: ctx.get(requestModelNameKey),
    isSubagent: getIsSubagentFromContext(ctx)
  });
}