function shouldPreferRedactedReadTool(requestContext) {
  return requestContext?.env?.secretRedactionEnabled === true;
}
function resolveConversationStartedDate(stateHandler, requestContext) {
  return stateHandler.getOrInitializeConversationStartedDate(requestContext?.env?.timeZone, requestContext?.env?.devMockPromptTime?.toDate());
}
var init_common6 = __esm({
  "../agent/dist/configs/common.js"() {
    "use strict";

    init_dist2();
    init_agent_config();
  }
});
function* jsonTokens(text4, start) {
  for (let index = start; index < text4.length; index++) {
    const char = text4[index];
    if (char === '"') {
      const openIndex = index;
      let escaped = false;
      index++;
      while (index < text4.length) {
        const inner = text4[index];
        if (escaped) {
          escaped = false;
        } else if (inner === "\\") {
          escaped = true;
        } else if (inner === '"') {
          break;
        }
        index++;
      }
      yield {
        kind: "string",
        raw: text4.slice(openIndex, index + 1),
        index: openIndex
      };
    } else if (char === "{" || char === "}" || char === "[" || char === "]" || char === ":" || char === ",") {
      yield {
        kind: "punctuation",
        char,
        index
      };
    }
  }
}
var stringifiedDynamicToolArguments, decodeStringLiteral, parseJsonObject, namesAKeyTwice, parseWholeObject, decodeLeadingJsonObject, structuralClosingBraces, leakedParameter, readLeakedParameters, READING_SEARCH_BUDGET, faithfulReadings, parseArgumentsLeniently;
var init_dynamic_tool_argument_repair = __esm({
  "../agent/dist/tools/mcp/dynamic-tool-argument-repair.js"() {
    "use strict";

    init_shim();
    stringifiedDynamicToolArguments = defineShim({
      name: "dynamic_tools_stringified_arguments",
      refusalReasons: ["unparseable_arguments"]
    });
    decodeStringLiteral = raw => {
      try {
        const decoded = JSON.parse(raw);
        return typeof decoded === "string" ? decoded : raw;
      } catch {
        return raw;
      }
    };
    parseJsonObject = text4 => {
      try {
        const value = JSON.parse(text4);
        if (value === null || typeof value !== "object" || Array.isArray(value)) {
          return void 0;
        }
        return value;
      } catch {
        return void 0;
      }
    };
    namesAKeyTwice = text4 => {
      const containers = [];
      const keysPerObject = [];
      let pendingString;
      for (const token of jsonTokens(text4, 0)) {
        if (token.kind === "string") {
          pendingString = token.raw;
          continue;
        }
        switch (token.char) {
          case "{":
            containers.push("object");
            keysPerObject.push(new Set());
            break;
          case "[":
            containers.push("array");
            break;
          case "}":
            if (containers.pop() === "object") {
              keysPerObject.pop();
            }
            break;
          case "]":
            containers.pop();
            break;
          case ":":
            if (containers[containers.length - 1] === "object" && pendingString !== void 0) {
              const key = decodeStringLiteral(pendingString);
              const seen = keysPerObject[keysPerObject.length - 1];
              if (seen !== void 0) {
                if (seen.has(key)) {
                  return true;
                }
                seen.add(key);
              }
            }
            break;
          default:
            break;
        }
        pendingString = void 0;
      }
      return false;
    };
    parseWholeObject = text4 => namesAKeyTwice(text4) ? void 0 : parseJsonObject(text4);
    decodeLeadingJsonObject = blob => {
      const start = blob.indexOf("{");
      if (start < 0) {
        return void 0;
      }
      let depth = 0;
      for (const token of jsonTokens(blob, start)) {
        if (token.kind !== "punctuation") {
          continue;
        }
        if (token.char === "{") {
          depth++;
        } else if (token.char === "}" && --depth === 0) {
          const value = parseJsonObject(blob.slice(start, token.index + 1));
          return value === void 0 ? void 0 : {
            value,
            rest: blob.slice(token.index + 1)
          };
        }
      }
      return void 0;
    };
    structuralClosingBraces = (blob, start) => {
      const out = [];
      for (const token of jsonTokens(blob, start)) {
        if (token.kind === "punctuation" && token.char === "}") {
          out.push(token.index);
        }
      }
      return out;
    };
    leakedParameter = /<(?:antml:)?parameter\s+name="([^"]+)"\s*>([\s\S]*?)(?=<(?:antml:)?parameter\b|<\/|$)/gi;
    readLeakedParameters = markup => {
      const fields = {};
      for (const match2 of markup.matchAll(leakedParameter)) {
        const name17 = match2[1];
        const value = match2[2];
        if (name17 !== void 0 && value !== void 0 && value.trim() !== "") {
          fields[name17] = value.trim();
        }
      }
      return Object.keys(fields).length > 0 ? fields : void 0;
    };
    READING_SEARCH_BUDGET = 25e4;
    faithfulReadings = blob => {
      const start = blob.indexOf("{");
      if (start < 0) {
        return [];
      }
      const closingBraces = structuralClosingBraces(blob, start);
      if (closingBraces.length * blob.length > READING_SEARCH_BUDGET) {
        return void 0;
      }
      const byFingerprint = new Map();
      const add2 = value => {
        if (value !== void 0) {
          const fingerprint = JSON.stringify(value);
          if (!byFingerprint.has(fingerprint)) {
            byFingerprint.set(fingerprint, value);
          }
        }
      };
      const decoded = decodeLeadingJsonObject(blob);
      const leading = decoded !== void 0 && !namesAKeyTwice(blob.slice(start, blob.length - decoded.rest.length)) ? decoded : void 0;
      const tail = leading?.rest.trim() ?? "";
      if (leading !== void 0 && /^[\s,\]}]*$/.test(tail)) {
        add2(leading.value);
      }
      for (const index of closingBraces) {
        add2(parseWholeObject(blob.slice(start, index) + blob.slice(index + 1)));
      }
      return [...byFingerprint.values()];
    };
    parseArgumentsLeniently = blob => {
      const direct = parseJsonObject(blob);
      if (direct !== void 0) {
        return {
          args: direct,
          repaired: false
        };
      }
      const readings = faithfulReadings(blob);
      if (readings === void 0 || readings.length > 1) {
        return void 0;
      }
      if (readings.length === 1) {
        return {
          args: readings[0],
          repaired: true
        };
      }
      const decoded = decodeLeadingJsonObject(blob);
      const leaked = decoded === void 0 ? void 0 : readLeakedParameters(decoded.rest.trim());
      if (decoded === void 0 || leaked === void 0) {
        return void 0;
      }
      return Object.keys(leaked).some(field2 => field2 !== "description") ? void 0 : {
        args: decoded.value,
        repaired: true,
        envelopeFields: leaked
      };
    };
  }
});
function resolveToolDescription(tool, props) {
  if ("descriptionGenerator" in tool) {
    return tool.descriptionGenerator(props, {
      promptVisible: false
    });
  }
  return tool.description;
}
function buildBuiltinToolsServerUseInstructions(tools, header = BUILTIN_TOOLS_SERVER_USE_INSTRUCTIONS) {
  const lines2 = tools.flatMap(tool => {
    const text4 = getConciseStaticContext(tool.contextType);
    return text4 === void 0 ? [] : [`- ${tool.name}: ${text4}`];
  });
  if (lines2.length === 0) {
    return header;
  }
  return [header, "", "Here are some crucial instructions:", ...lines2].join("\n");
}
function buildBuiltinToolsMcpDescriptorFromTools(tools, descriptionProps, useInstructionsHeader) {
  if (tools.length === 0) {
    return void 0;
  }
  const toolDescriptors = tools.map(tool => {
    const schema2 = tool.parameters.jsonSchema;
    return new McpToolDescriptor({
      toolName: tool.name,
      description: resolveToolDescription(tool, descriptionProps),
      ...(schema2 !== void 0 ? {
        inputSchema: Value.fromJson(schema2)
      } : {})
    });
  });
  return new McpDescriptor({
    serverIdentifier: CURSOR_DYNAMIC_TOOLS_NAMESPACE,
    serverName: CURSOR_DYNAMIC_TOOLS_NAMESPACE,
    serverUseInstructions: buildBuiltinToolsServerUseInstructions(tools, useInstructionsHeader),
    tools: toolDescriptors
  });
}
function isReservedDynamicToolsNamespace(namespace) {
  return namespace === CURSOR_DYNAMIC_TOOLS_NAMESPACE;
}
function parseDynamicInvocationArgs(args) {
  let parsed = args;
  if (typeof args === "string") {
    try {
      parsed = JSON.parse(args);
    } catch {
      return void 0;
    }
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return void 0;
  }
  const namespace = "namespace" in parsed ? parsed.namespace : void 0;
  const server = "server" in parsed ? parsed.server : void 0;
  const toolName = "toolName" in parsed ? parsed.toolName : void 0;
  const resolvedNamespace = namespace ?? server;
  return {
    namespace: typeof resolvedNamespace === "string" ? resolvedNamespace : void 0,
    toolName: typeof toolName === "string" ? toolName : void 0,
    arguments: "arguments" in parsed ? parsed.arguments : void 0
  };
}
function parseTargetArguments(value) {
  if (typeof value !== "string") {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch {
    return void 0;
  }
}
function resolveDynamicInvocationHarnessIdentity(args, dynamicToolRegistry) {
  const invocation = parseDynamicInvocationArgs(args);
  if (invocation?.namespace === void 0) {
    return {};
  }
  if (!isReservedDynamicToolsNamespace(invocation.namespace)) {
    return {
      harnessToolName: HARNESS_TOOL_NAME_MCP
    };
  }
  const target = invocation.toolName === void 0 ? void 0 : dynamicToolRegistry.getTool(invocation.toolName);
  if (target === void 0) {
    return {
      harnessToolName: HARNESS_TOOL_NAME_UNKNOWN_DYNAMIC_TOOL
    };
  }
  if (target.resolveToolCallTelemetry === void 0) {
    return {
      harnessToolName: defaultHarnessToolName(target)
    };
  }
  const {
    harnessToolName,
    harnessToolAttributes
  } = resolveToolCallIdentity({
    tool: target,
    args: parseTargetArguments(invocation.arguments)
  });
  return harnessToolAttributes === void 0 ? {
    harnessToolName
  } : {
    harnessToolName,
    harnessToolAttributes
  };
}
function agentToolResultToMcpToolResult(rendered) {
  const content = rendered.content.map(item => {
    if (item.type === "text") {
      return new McpToolResultContentItem({
        content: {
          case: "text",
          value: new McpTextContent({
            text: item.text
          })
        }
      });
    }
    if (item.type === "image") {
      return new McpToolResultContentItem({
        content: {
          case: "image",
          value: new McpImageContent({
            data: Buffer.from(item.data, "base64"),
            mimeType: item.mimeType ?? "image/png"
          })
        }
      });
    }
    return new McpToolResultContentItem({
      content: {
        case: "text",
        value: new McpTextContent({
          text: JSON.stringify(item)
        })
      }
    });
  });
  return new McpToolResult({
    result: {
      case: "success",
      value: new McpSuccess({
        content,
        isError: rendered.isError,
        systemReminders: (rendered.systemReminders ?? []).map(body => new SystemReminder({
          body
        }))
      })
    }
  });
}
var BUILTIN_TOOLS_SERVER_USE_INSTRUCTIONS, DynamicToolRegistry;
var init_builtin_tools = __esm({
  "../agent/dist/tools/mcp/builtin-tools.js"() {
    "use strict";

    init_dist8();
    init_mcp_exec_pb();
    init_mcp_pb();
    init_mcp_tool_pb();
    init_esm2();
    init_core2();
    BUILTIN_TOOLS_SERVER_USE_INSTRUCTIONS = "Native Cursor tools for this session. These are highly recommended and useful tools that you should use when the right situation arises. Don't be afraid to look at one if it seems relevant, even if you don't end up using it. You MUST read the tool schemas before calling them.";
    DynamicToolRegistry = class {
      constructor(options2 = {}) {
        this.options = options2;
        this.toolsByName = new Map();
        this.staticToolNames = new Set();
        this.descriptionProps = {
          allTools: {}
        };
        this.cachedMcpDescriptors = new Map();
      }
      listsFirstInCatalog() {
        return this.options.firstPartyCatalog !== void 0;
      }
      getExternalCatalogOptions() {
        return this.options.externalCatalog;
      }
      replaceTools({
        dynamicTools,
        allTools
      }) {
        const nextToolsByName = new Map();
        for (const tool of dynamicTools) {
          nextToolsByName.set(tool.name, tool);
        }
        let nextStaticToolNames = new Set();
        if (this.usesDirectToolRecovery()) {
          const dynamicToolSet = new Set(dynamicTools);
          nextStaticToolNames = new Set(allTools.filter(tool => !dynamicToolSet.has(tool)).map(tool => tool.name));
        }
        const nextDescriptionProps = buildDescriptionGeneratorProps(allTools);
        const descriptor = buildBuiltinToolsMcpDescriptorFromTools([...nextToolsByName.values()].sort((a, b2) => a.name.localeCompare(b2.name)), nextDescriptionProps, this.options.firstPartyCatalog?.useInstructions);
        const nextCachedDescriptors = new Map();
        if (descriptor !== void 0) {
          nextCachedDescriptors.set("", descriptor);
        }
        this.toolsByName = nextToolsByName;
        this.staticToolNames = nextStaticToolNames;
        this.descriptionProps = nextDescriptionProps;
        this.cachedMcpDescriptors = nextCachedDescriptors;
      }
      isEmpty() {
        return this.toolsByName.size === 0;
      }
      getTool(name17) {
        return this.toolsByName.get(name17);
      }
      isStaticTool(name17) {
        return this.staticToolNames.has(name17);
      }
      usesDirectToolRecovery() {
        return this.options.directToolRecoveryEnabled === true;
      }
      getTools() {
        return [...this.toolsByName.values()].sort((a, b2) => a.name.localeCompare(b2.name));
      }
      getToolNames() {
        return this.getTools().map(tool => tool.name);
      }
      getDescriptionProps() {
        return this.descriptionProps;
      }
      getMcpDescriptor(toolNames2) {
        const key = toolNames2 === void 0 ? "" : `${toolNames2.discoveryToolName}\0${toolNames2.invocationToolName}`;
        const cached2 = this.cachedMcpDescriptors.get(key);
        if (cached2 !== void 0) {
          return cached2;
        }
        const descriptor = buildBuiltinToolsMcpDescriptorFromTools(this.getTools(), this.descriptionProps, this.options.firstPartyCatalog?.useInstructions);
        if (descriptor !== void 0) {
          this.cachedMcpDescriptors.set(key, descriptor);
        }
        return descriptor;
      }
    };
  }
});
function isMcpTailnetRefusalDetail(detail) {
  return detail != null && MCP_TAILNET_REFUSAL_DETAILS.has(detail);
}
var MCP_TAILNET_UNREACHABLE_DETAIL, MCP_TAILNET_CONNECT_DETAIL, MCP_TAILNET_CHATS_ONLY_DETAIL, MCP_TAILNET_UNTRUSTED_TURN_DETAIL, UNAVAILABLE_SERVICE_DETAIL, UNAVAILABLE_RECONNECT_DETAIL, UNAVAILABLE_TAILNET_CHANGED_DETAIL, UNAVAILABLE_HOST_DENIED_DETAIL, UNAVAILABLE_HOST_SILENT_DETAIL, UNAVAILABLE_DETAIL_BY_REASON, MCP_TAILNET_REFUSAL_DETAILS;
var init_tailnet_mcp = __esm({
  "../mcp-core/dist/tailnet-mcp.js"() {
    "use strict";

    MCP_TAILNET_UNREACHABLE_DETAIL = "This MCP server is on a private Tailscale network, which Grok Bot can't reach yet. To use it now, expose it with Tailscale Funnel.";
    MCP_TAILNET_CONNECT_DETAIL = "This MCP server is on a private Tailscale network. Connect your tailnet from the Tailscale plugin in Grok Bot, then try again.";
    MCP_TAILNET_CHATS_ONLY_DETAIL = "Grok Bot reaches this server through your connected tailnet from your chats. It can't be checked from here.";
    MCP_TAILNET_UNTRUSTED_TURN_DETAIL = "This server is on your tailnet. Grok Bot only uses your tailnet for messages you send it, and this turn didn't start from one of your messages, so it can't reach this server now.";
    UNAVAILABLE_SERVICE_DETAIL = "Grok Bot's tailnet service isn't available right now, so it couldn't reach this server. This is on Grok Bot's side. Try again in a few minutes.";
    UNAVAILABLE_RECONNECT_DETAIL = "Grok Bot couldn't reach your tailnet because your Tailscale connection isn't ready. Open the Tailscale plugin in Grok Bot to reconnect, then try again.";
    UNAVAILABLE_TAILNET_CHANGED_DETAIL = "Grok Bot couldn't reach this server because the tailnet connected in the Tailscale plugin changed. Open the Tailscale plugin to check which tailnet is connected.";
    UNAVAILABLE_HOST_DENIED_DETAIL = "Your tailnet didn't let Grok Bot reach this server. Check that your tailnet's access rules allow the Grok Bot device to reach this host and port.";
    UNAVAILABLE_HOST_SILENT_DETAIL = "Grok Bot reached your tailnet, but this server didn't answer. Check that it's running and listening on this port.";
    UNAVAILABLE_DETAIL_BY_REASON = new Map([["egress_unconfigured", UNAVAILABLE_SERVICE_DETAIL], ["egress_connect_unconfigured", UNAVAILABLE_SERVICE_DETAIL], ["signing_unconfigured", UNAVAILABLE_SERVICE_DETAIL], ["egress_unreachable", UNAVAILABLE_SERVICE_DETAIL], ["egress_invalid_response", UNAVAILABLE_SERVICE_DETAIL], ["egress_credentials_rejected", UNAVAILABLE_SERVICE_DETAIL], ["egress_refused", UNAVAILABLE_SERVICE_DETAIL], ["tailnet_changed", UNAVAILABLE_TAILNET_CHANGED_DETAIL], ["host_not_allowed", UNAVAILABLE_HOST_DENIED_DETAIL], ["host_unreachable", UNAVAILABLE_HOST_SILENT_DETAIL]]);
    MCP_TAILNET_REFUSAL_DETAILS = new Set([MCP_TAILNET_UNREACHABLE_DETAIL, MCP_TAILNET_CONNECT_DETAIL, MCP_TAILNET_CHATS_ONLY_DETAIL, MCP_TAILNET_UNTRUSTED_TURN_DETAIL, UNAVAILABLE_RECONNECT_DETAIL, ...UNAVAILABLE_DETAIL_BY_REASON.values()]);
  }
});
var RE2Flags, Codepoint, UnicodeRangeTable, UnicodeTables, Unicode, Utils, createEnum, MatcherInputBase, Utf8MatcherInput, Utf16MatcherInput, MatcherInput, RE2JSException, RE2JSSyntaxException, RE2JSCompileException, RE2JSGroupException, RE2JSFlagsException, Matcher, MachineInputBase, MachineUTF8Input, MachineUTF16Input, MachineInput, Inst, Thread, Queue, Machine, Regexp, Prog, Frag, Compiler, Simplify, CharGroup, code1, code2, code3, PERL_GROUPS, code4, code5, code6, code7, code8, code9, code10, code11, code12, code13, code14, code15, code16, code17, POSIX_GROUPS, CharClass, Pair, StringIterator, Parser, AtomicReference, RE2, TranslateRegExpString, RE2JS;