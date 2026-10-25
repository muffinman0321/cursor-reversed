var IEditSessionIdentityService = createDecorator("editSessionIdentityService"),
  EditSessionIdentityMatch = (e => (e[e.Complete = 100] = "Complete", e[e.Partial = 50] = "Partial", e[e.None = 0] = "None", e))(EditSessionIdentityMatch || {}),
  DEBUG_CONFIGURE_LABEL = localize(5976, null, "launch.json"),
  CONTEXT_DEBUG_TYPE = new RawContextKey("debugType", void 0, {
    type: "string",
    description: localize(5977, null)
  }),
  CONTEXT_DEBUG_CONFIGURATION_TYPE = new RawContextKey("debugConfigurationType", void 0, {
    type: "string",
    description: localize(5978, null)
  }),
  CONTEXT_DEBUG_STATE = new RawContextKey("debugState", "inactive", {
    type: "string",
    description: localize(5979, null)
  }),
  CONTEXT_DEBUG_RECORDING_STATE = new RawContextKey("debugRecordingState", !1, {
    type: "string",
    description: localize(5980, null)
  }),
  CONTEXT_DEBUG_UX_KEY = "debugUx",
  CONTEXT_DEBUG_UX = new RawContextKey(CONTEXT_DEBUG_UX_KEY, "default", {
    type: "string",
    description: localize(5981, null)
  }),
  CONTEXT_HAS_DEBUGGED = new RawContextKey("hasDebugged", !1, {
    type: "boolean",
    description: localize(5982, null)
  }),
  CONTEXT_IN_DEBUG_MODE = new RawContextKey("inDebugMode", !1, {
    type: "boolean",
    description: localize(5983, null)
  }),
  CONTEXT_IN_DEBUG_REPL = new RawContextKey("inDebugRepl", !1, {
    type: "boolean",
    description: localize(5984, null)
  }),
  CONTEXT_BREAKPOINT_WIDGET_VISIBLE = new RawContextKey("breakpointWidgetVisible", !1, {
    type: "boolean",
    description: localize(5985, null)
  }),
  CONTEXT_IN_BREAKPOINT_WIDGET = new RawContextKey("inBreakpointWidget", !1, {
    type: "boolean",
    description: localize(5986, null)
  }),
  CONTEXT_BREAKPOINTS_FOCUSED = new RawContextKey("breakpointsFocused", !0, {
    type: "boolean",
    description: localize(5987, null)
  }),
  CONTEXT_WATCH_EXPRESSIONS_FOCUSED = new RawContextKey("watchExpressionsFocused", !0, {
    type: "boolean",
    description: localize(5988, null)
  }),
  CONTEXT_WATCH_EXPRESSIONS_EXIST = new RawContextKey("watchExpressionsExist", !1, {
    type: "boolean",
    description: localize(5989, null)
  }),
  CONTEXT_VARIABLES_FOCUSED = new RawContextKey("variablesFocused", !0, {
    type: "boolean",
    description: localize(5990, null)
  }),
  CONTEXT_EXPRESSION_SELECTED = new RawContextKey("expressionSelected", !1, {
    type: "boolean",
    description: localize(5991, null)
  }),
  CONTEXT_BREAKPOINT_INPUT_FOCUSED = new RawContextKey("breakpointInputFocused", !1, {
    type: "boolean",
    description: localize(5992, null)
  }),
  CONTEXT_CALLSTACK_ITEM_TYPE = new RawContextKey("callStackItemType", void 0, {
    type: "string",
    description: localize(5993, null)
  }),
  CONTEXT_CALLSTACK_SESSION_IS_ATTACH = new RawContextKey("callStackSessionIsAttach", !1, {
    type: "boolean",
    description: localize(5994, null)
  }),
  CONTEXT_CALLSTACK_ITEM_STOPPED = new RawContextKey("callStackItemStopped", !1, {
    type: "boolean",
    description: localize(5995, null)
  }),
  CONTEXT_CALLSTACK_SESSION_HAS_ONE_THREAD = new RawContextKey("callStackSessionHasOneThread", !1, {
    type: "boolean",
    description: localize(5996, null)
  }),
  CONTEXT_CALLSTACK_FOCUSED = new RawContextKey("callStackFocused", !0, {
    type: "boolean",
    description: localize(5997, null)
  }),
  CONTEXT_WATCH_ITEM_TYPE = new RawContextKey("watchItemType", void 0, {
    type: "string",
    description: localize(5998, null)
  }),
  CONTEXT_CAN_VIEW_MEMORY = new RawContextKey("canViewMemory", void 0, {
    type: "boolean",
    description: localize(5999, null)
  }),
  CONTEXT_BREAKPOINT_ITEM_TYPE = new RawContextKey("breakpointItemType", void 0, {
    type: "string",
    description: localize(6e3, null)
  }),
  CONTEXT_BREAKPOINT_ITEM_IS_DATA_BYTES = new RawContextKey("breakpointItemBytes", void 0, {
    type: "boolean",
    description: localize(6001, null)
  }),
  CONTEXT_BREAKPOINT_HAS_MODES = new RawContextKey("breakpointHasModes", !1, {
    type: "boolean",
    description: localize(6002, null)
  }),
  CONTEXT_BREAKPOINT_SUPPORTS_CONDITION = new RawContextKey("breakpointSupportsCondition", !1, {
    type: "boolean",
    description: localize(6003, null)
  }),
  CONTEXT_LOADED_SCRIPTS_SUPPORTED = new RawContextKey("loadedScriptsSupported", !1, {
    type: "boolean",
    description: localize(6004, null)
  }),
  CONTEXT_LOADED_SCRIPTS_ITEM_TYPE = new RawContextKey("loadedScriptsItemType", void 0, {
    type: "string",
    description: localize(6005, null)
  }),
  CONTEXT_FOCUSED_SESSION_IS_ATTACH = new RawContextKey("focusedSessionIsAttach", !1, {
    type: "boolean",
    description: localize(6006, null)
  }),
  CONTEXT_FOCUSED_SESSION_IS_NO_DEBUG = new RawContextKey("focusedSessionIsNoDebug", !1, {
    type: "boolean",
    description: localize(6007, null)
  }),
  CONTEXT_STEP_BACK_SUPPORTED = new RawContextKey("stepBackSupported", !1, {
    type: "boolean",
    description: localize(6008, null)
  }),
  CONTEXT_RESTART_FRAME_SUPPORTED = new RawContextKey("restartFrameSupported", !1, {
    type: "boolean",
    description: localize(6009, null)
  }),
  CONTEXT_STACK_FRAME_SUPPORTS_RESTART = new RawContextKey("stackFrameSupportsRestart", !1, {
    type: "boolean",
    description: localize(6010, null)
  }),
  CONTEXT_JUMP_TO_CURSOR_SUPPORTED = new RawContextKey("jumpToCursorSupported", !1, {
    type: "boolean",
    description: localize(6011, null)
  }),
  CONTEXT_STEP_INTO_TARGETS_SUPPORTED = new RawContextKey("stepIntoTargetsSupported", !1, {
    type: "boolean",
    description: localize(6012, null)
  }),
  CONTEXT_BREAKPOINTS_EXIST = new RawContextKey("breakpointsExist", !1, {
    type: "boolean",
    description: localize(6013, null)
  }),
  CONTEXT_DEBUGGERS_AVAILABLE = new RawContextKey("debuggersAvailable", !1, {
    type: "boolean",
    description: localize(6014, null)
  }),
  CONTEXT_DEBUG_EXTENSION_AVAILABLE = new RawContextKey("debugExtensionAvailable", !0, {
    type: "boolean",
    description: localize(6015, null)
  }),
  CONTEXT_DEBUG_PROTOCOL_VARIABLE_MENU_CONTEXT = new RawContextKey("debugProtocolVariableMenuContext", void 0, {
    type: "string",
    description: localize(6016, null)
  }),
  CONTEXT_SET_VARIABLE_SUPPORTED = new RawContextKey("debugSetVariableSupported", !1, {
    type: "boolean",
    description: localize(6017, null)
  }),
  CONTEXT_SET_DATA_BREAKPOINT_BYTES_SUPPORTED = new RawContextKey("debugSetDataBreakpointAddressSupported", !1, {
    type: "boolean",
    description: localize(6018, null)
  }),
  CONTEXT_SET_EXPRESSION_SUPPORTED = new RawContextKey("debugSetExpressionSupported", !1, {
    type: "boolean",
    description: localize(6019, null)
  }),
  CONTEXT_BREAK_WHEN_VALUE_CHANGES_SUPPORTED = new RawContextKey("breakWhenValueChangesSupported", !1, {
    type: "boolean",
    description: localize(6020, null)
  }),
  CONTEXT_BREAK_WHEN_VALUE_IS_ACCESSED_SUPPORTED = new RawContextKey("breakWhenValueIsAccessedSupported", !1, {
    type: "boolean",
    description: localize(6021, null)
  }),
  CONTEXT_BREAK_WHEN_VALUE_IS_READ_SUPPORTED = new RawContextKey("breakWhenValueIsReadSupported", !1, {
    type: "boolean",
    description: localize(6022, null)
  }),
  CONTEXT_TERMINATE_DEBUGGEE_SUPPORTED = new RawContextKey("terminateDebuggeeSupported", !1, {
    type: "boolean",
    description: localize(6023, null)
  }),
  CONTEXT_SUSPEND_DEBUGGEE_SUPPORTED = new RawContextKey("suspendDebuggeeSupported", !1, {
    type: "boolean",
    description: localize(6024, null)
  }),
  CONTEXT_VARIABLE_EVALUATE_NAME_PRESENT = new RawContextKey("variableEvaluateNamePresent", !1, {
    type: "boolean",
    description: localize(6025, null)
  }),
  CONTEXT_VARIABLE_IS_READONLY = new RawContextKey("variableIsReadonly", !1, {
    type: "boolean",
    description: localize(6026, null)
  }),
  CONTEXT_VARIABLE_VALUE = new RawContextKey("variableValue", !1, {
    type: "string",
    description: localize(6027, null)
  }),
  CONTEXT_VARIABLE_TYPE = new RawContextKey("variableType", !1, {
    type: "string",
    description: localize(6028, null)
  }),
  CONTEXT_VARIABLE_INTERFACES = new RawContextKey("variableInterfaces", !1, {
    type: "array",
    description: localize(6029, null)
  }),
  CONTEXT_VARIABLE_NAME = new RawContextKey("variableName", !1, {
    type: "string",
    description: localize(6030, null)
  }),
  CONTEXT_VARIABLE_LANGUAGE = new RawContextKey("variableLanguage", !1, {
    type: "string",
    description: localize(6031, null)
  }),
  CONTEXT_VARIABLE_EXTENSIONID = new RawContextKey("variableExtensionId", !1, {
    type: "string",
    description: localize(6032, null)
  }),
  CONTEXT_EXCEPTION_WIDGET_VISIBLE = new RawContextKey("exceptionWidgetVisible", !1, {
    type: "boolean",
    description: localize(6033, null)
  }),
  CONTEXT_MULTI_SESSION_REPL = new RawContextKey("multiSessionRepl", !1, {
    type: "boolean",
    description: localize(6034, null)
  }),
  CONTEXT_MULTI_SESSION_DEBUG = new RawContextKey("multiSessionDebug", !1, {
    type: "boolean",
    description: localize(6035, null)
  }),
  CONTEXT_DISASSEMBLE_REQUEST_SUPPORTED = new RawContextKey("disassembleRequestSupported", !1, {
    type: "boolean",
    description: localize(6036, null)
  }),
  CONTEXT_DISASSEMBLY_VIEW_FOCUS = new RawContextKey("disassemblyViewFocus", !1, {
    type: "boolean",
    description: localize(6037, null)
  }),
  CONTEXT_LANGUAGE_SUPPORTS_DISASSEMBLE_REQUEST = new RawContextKey("languageSupportsDisassembleRequest", !1, {
    type: "boolean",
    description: localize(6038, null)
  }),
  CONTEXT_FOCUSED_STACK_FRAME_HAS_INSTRUCTION_POINTER_REFERENCE = new RawContextKey("focusedStackFrameHasInstructionReference", !1, {
    type: "boolean",
    description: localize(6039, null)
  }),
  INTERNAL_CONSOLE_OPTIONS_SCHEMA = {
    enum: ["neverOpen", "openOnSessionStart", "openOnFirstSessionStart"],
    default: "openOnFirstSessionStart",
    description: localize(6041, null)
  },
  DebugConfigurationProviderTriggerKind = (e => (e[e.Initial = 1] = "Initial", e[e.Dynamic = 2] = "Dynamic", e))(DebugConfigurationProviderTriggerKind || {}),
  IDebugService = createDecorator("debugService"),
  IDebugVisualizationTreeItem;
(e => {
  e.deserialize = a => a, e.serialize = a => a;
})(IDebugVisualizationTreeItem || (IDebugVisualizationTreeItem = {}));
var IDebugVisualization;
(e => {
  e.deserialize = a => ({
    id: a.id,
    name: a.name,
    iconPath: a.iconPath && {
      light: URI.revive(a.iconPath.light),
      dark: URI.revive(a.iconPath.dark)
    },
    iconClass: a.iconClass,
    visualization: a.visualization
  }), e.serialize = a => a;
})(IDebugVisualization || (IDebugVisualization = {}));
var makeCodeAnalyticsAPI = (e, a) => ({
    registerCodeAnalyticsListener: n => a.registerCodeAnalyticsListener(n)
  }),
  makeMCPExtHostAPI = (e, a) => ({
    registerServer: n => a.registerMCPServer(n, e.identifier.value),
    unregisterServer: n => a.unregisterMCPServer(n, e.identifier.value)
  }),
  makePluginsExtHostAPI = (e, a) => {
    const n = e.identifier.value;
    return {
      addPlugin: t => a.addExtensionPlugin({
        path: t.path,
        extensionId: n
      }),
      removePlugin: t => a.removeExtensionPlugin({
        path: t.path,
        extensionId: n
      })
    };
  },
  makePublicAPI = (e, a) => ({
    mcp: makeMCPExtHostAPI(e, a),
    plugins: makePluginsExtHostAPI(e, a),
    __EXPERIMENTAL__codeAnalytics: makeCodeAnalyticsAPI(e, a)
  }),
  ExtHostRelatedInformation = class {
    constructor(e) {
      this._relatedInformationProviders = new Map(), this._nextHandle = 0, this._proxy = e.getProxy(MainContext.MainThreadAiRelatedInformation);
    }
    async $provideAiRelatedInformation(e, a, n) {
      if (this._relatedInformationProviders.size === 0) throw new Error("No related information providers registered");
      const t = this._relatedInformationProviders.get(e);
      if (!t) throw new Error("related information provider not found");
      return (await t.provideRelatedInformation(a, n)) ?? [];
    }
    getRelatedInformation(e, a, n) {
      return this._proxy.$getAiRelatedInformation(a, n);
    }
    registerRelatedInformationProvider(e, a, n) {
      const t = this._nextHandle;
      return this._nextHandle++, this._relatedInformationProviders.set(t, n), this._proxy.$registerAiRelatedInformationProvider(t, a), new Disposable2(() => {
        this._proxy.$unregisterAiRelatedInformationProvider(t), this._relatedInformationProviders.delete(t);
      });
    }
  };
function reverseEndianness(e) {
  for (let a = 0, n = e.length; a < n; a += 4) {
    const t = e[a + 0],
      s = e[a + 1],
      r = e[a + 2],
      o = e[a + 3];
    e[a + 0] = o, e[a + 1] = r, e[a + 2] = s, e[a + 3] = t;
  }
}
function toLittleEndianBuffer(e) {
  const a = new Uint8Array(e.buffer, e.byteOffset, e.length * 4);
  return isLittleEndian() || reverseEndianness(a), VSBuffer.wrap(a);
}
function fromLittleEndianBuffer(e) {
  const a = e.buffer;
  if (isLittleEndian() || reverseEndianness(a), a.byteOffset % 4 === 0) return new Uint32Array(a.buffer, a.byteOffset, a.length / 4);
  {
    const n = new Uint8Array(a.byteLength);
    return n.set(a), new Uint32Array(n.buffer, n.byteOffset, n.length / 4);
  }
}
function encodeSemanticTokensDto(e) {
  const a = new Uint32Array(encodeSemanticTokensDtoSize(e));
  let n = 0;
  if (a[n++] = e.id, e.type === "full") a[n++] = 1, a[n++] = e.data.length, a.set(e.data, n), n += e.data.length;else {
    a[n++] = 2, a[n++] = e.deltas.length;
    for (const t of e.deltas) a[n++] = t.start, a[n++] = t.deleteCount, t.data ? (a[n++] = t.data.length, a.set(t.data, n), n += t.data.length) : a[n++] = 0;
  }
  return toLittleEndianBuffer(a);
}
function encodeSemanticTokensDtoSize(e) {
  let a = 0;
  if (a += 2, e.type === "full") a += 1 + e.data.length;else {
    a += 1, a += 3 * e.deltas.length;
    for (const n of e.deltas) n.data && (a += n.data.length);
  }
  return a;
}
function decodeSemanticTokensDto(e) {
  const a = fromLittleEndianBuffer(e);
  let n = 0;
  const t = a[n++];
  if (a[n++] === 1) {
    const i = a[n++],
      l = a.subarray(n, n + i);
    return n += i, {
      id: t,
      type: "full",
      data: l
    };
  }
  const r = a[n++],
    o = [];
  for (let i = 0; i < r; i++) {
    const l = a[n++],
      m = a[n++],
      d = a[n++];
    let c;
    d > 0 && (c = a.subarray(n, n + d), n += d), o[i] = {
      start: l,
      deleteCount: m,
      data: c
    };
  }
  return {
    id: t,
    type: "delta",
    deltas: o
  };
}
var newCommands = [new ApiCommand("vscode.executeDocumentHighlights", "_executeDocumentHighlights", "Execute document highlight provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of DocumentHighlight-instances.", tryMapWith(DocumentHighlight2.to))), new ApiCommand("vscode.executeDocumentSymbolProvider", "_executeDocumentSymbolProvider", "Execute document symbol provider.", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to an array of SymbolInformation and DocumentSymbol instances.", (e, a) => {
    if (isFalsyOrEmpty(e)) return;
    class n extends SymbolInformation {
      static to(s) {
        const r = new n(s.name, SymbolKind3.to(s.kind), s.containerName || "", new Location(a[0], Range3.to(s.range)));
        return r.detail = s.detail, r.range = r.location.range, r.selectionRange = Range3.to(s.selectionRange), r.children = s.children ? s.children.map(n.to) : [], r;
      }
    }
    return e.map(n.to);
  })), new ApiCommand("vscode.executeFormatDocumentProvider", "_executeFormatDocumentProvider", "Execute document format provider.", [ApiCommandArgument.Uri, new ApiCommandArgument("options", "Formatting options", e => !0, e => e)], new ApiCommandResult("A promise that resolves to an array of TextEdits.", tryMapWith(TextEdit2.to))), new ApiCommand("vscode.executeFormatRangeProvider", "_executeFormatRangeProvider", "Execute range format provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Range, new ApiCommandArgument("options", "Formatting options", e => !0, e => e)], new ApiCommandResult("A promise that resolves to an array of TextEdits.", tryMapWith(TextEdit2.to))), new ApiCommand("vscode.executeFormatOnTypeProvider", "_executeFormatOnTypeProvider", "Execute format on type provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position, new ApiCommandArgument("ch", "Trigger character", e => typeof e == "string", e => e), new ApiCommandArgument("options", "Formatting options", e => !0, e => e)], new ApiCommandResult("A promise that resolves to an array of TextEdits.", tryMapWith(TextEdit2.to))), new ApiCommand("vscode.executeDefinitionProvider", "_executeDefinitionProvider", "Execute all definition providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.experimental.executeDefinitionProvider_recursive", "_executeDefinitionProvider_recursive", "Execute all definition providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.executeTypeDefinitionProvider", "_executeTypeDefinitionProvider", "Execute all type definition providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.experimental.executeTypeDefinitionProvider_recursive", "_executeTypeDefinitionProvider_recursive", "Execute all type definition providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.executeDeclarationProvider", "_executeDeclarationProvider", "Execute all declaration providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.experimental.executeDeclarationProvider_recursive", "_executeDeclarationProvider_recursive", "Execute all declaration providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.executeImplementationProvider", "_executeImplementationProvider", "Execute all implementation providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.experimental.executeImplementationProvider_recursive", "_executeImplementationProvider_recursive", "Execute all implementation providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location or LocationLink instances.", mapLocationOrLocationLink)), new ApiCommand("vscode.executeReferenceProvider", "_executeReferenceProvider", "Execute all reference providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location-instances.", tryMapWith(location.to))), new ApiCommand("vscode.experimental.executeReferenceProvider", "_executeReferenceProvider_recursive", "Execute all reference providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Location-instances.", tryMapWith(location.to))), new ApiCommand("vscode.executeHoverProvider", "_executeHoverProvider", "Execute all hover providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Hover-instances.", tryMapWith(Hover2.to))), new ApiCommand("vscode.experimental.executeHoverProvider_recursive", "_executeHoverProvider_recursive", "Execute all hover providers.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of Hover-instances.", tryMapWith(Hover2.to))), new ApiCommand("vscode.executeSelectionRangeProvider", "_executeSelectionRangeProvider", "Execute selection range provider.", [ApiCommandArgument.Uri, new ApiCommandArgument("position", "A position in a text document", e => Array.isArray(e) && e.every(a => Position2.isPosition(a)), e => e.map(Position3.from))], new ApiCommandResult("A promise that resolves to an array of ranges.", e => e.map(a => {
    let n;
    for (const t of a.reverse()) n = new SelectionRange(Range3.to(t), n);
    return n;
  }))), new ApiCommand("vscode.executeWorkspaceSymbolProvider", "_executeWorkspaceSymbolProvider", "Execute all workspace symbol providers.", [ApiCommandArgument.String.with("query", "Search string")], new ApiCommandResult("A promise that resolves to an array of SymbolInformation-instances.", e => e.map(WorkspaceSymbol.to))), new ApiCommand("vscode.prepareCallHierarchy", "_executePrepareCallHierarchy", "Prepare call hierarchy at a position inside a document", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of CallHierarchyItem-instances", e => e.map(CallHierarchyItem2.to))), new ApiCommand("vscode.provideIncomingCalls", "_executeProvideIncomingCalls", "Compute incoming calls for an item", [ApiCommandArgument.CallHierarchyItem], new ApiCommandResult("A promise that resolves to an array of CallHierarchyIncomingCall-instances", e => e.map(CallHierarchyIncomingCall2.to))), new ApiCommand("vscode.provideOutgoingCalls", "_executeProvideOutgoingCalls", "Compute outgoing calls for an item", [ApiCommandArgument.CallHierarchyItem], new ApiCommandResult("A promise that resolves to an array of CallHierarchyOutgoingCall-instances", e => e.map(CallHierarchyOutgoingCall2.to))), new ApiCommand("vscode.prepareRename", "_executePrepareRename", "Execute the prepareRename of rename provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to a range and placeholder text.", e => {
    if (e) return {
      range: Range3.to(e.range),
      placeholder: e.text
    };
  })), new ApiCommand("vscode.executeDocumentRenameProvider", "_executeDocumentRenameProvider", "Execute rename provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position, ApiCommandArgument.String.with("newName", "The new symbol name")], new ApiCommandResult("A promise that resolves to a WorkspaceEdit.", e => {
    if (e) {
      if (e.rejectReason) throw new Error(e.rejectReason);
      return WorkspaceEdit2.to(e);
    }
  })), new ApiCommand("vscode.executeLinkProvider", "_executeLinkProvider", "Execute document link provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Number.with("linkResolveCount", "Number of links that should be resolved, only when links are unresolved.").optional()], new ApiCommandResult("A promise that resolves to an array of DocumentLink-instances.", e => e.map(DocumentLink2.to))), new ApiCommand("vscode.provideDocumentSemanticTokensLegend", "_provideDocumentSemanticTokensLegend", "Provide semantic tokens legend for a document", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to SemanticTokensLegend.", e => {
    if (e) return new SemanticTokensLegend(e.tokenTypes, e.tokenModifiers);
  })), new ApiCommand("vscode.provideDocumentSemanticTokens", "_provideDocumentSemanticTokens", "Provide semantic tokens for a document", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to SemanticTokens.", e => {
    if (!e) return;
    const a = decodeSemanticTokensDto(e);
    if (a.type === "full") return new SemanticTokens(a.data, void 0);
  })), new ApiCommand("vscode.provideDocumentRangeSemanticTokensLegend", "_provideDocumentRangeSemanticTokensLegend", "Provide semantic tokens legend for a document range", [ApiCommandArgument.Uri, ApiCommandArgument.Range.optional()], new ApiCommandResult("A promise that resolves to SemanticTokensLegend.", e => {
    if (e) return new SemanticTokensLegend(e.tokenTypes, e.tokenModifiers);
  })), new ApiCommand("vscode.provideDocumentRangeSemanticTokens", "_provideDocumentRangeSemanticTokens", "Provide semantic tokens for a document range", [ApiCommandArgument.Uri, ApiCommandArgument.Range], new ApiCommandResult("A promise that resolves to SemanticTokens.", e => {
    if (!e) return;
    const a = decodeSemanticTokensDto(e);
    if (a.type === "full") return new SemanticTokens(a.data, void 0);
  })), new ApiCommand("vscode.executeCompletionItemProvider", "_executeCompletionItemProvider", "Execute completion item provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position, ApiCommandArgument.String.with("triggerCharacter", "Trigger completion when the user types the character, like `,` or `(`").optional(), ApiCommandArgument.Number.with("itemResolveCount", "Number of completions to resolve (too large numbers slow down completions)").optional()], new ApiCommandResult("A promise that resolves to a CompletionList-instance.", (e, a, n) => {
    if (!e) return new CompletionList([]);
    const t = e.suggestions.map(s => CompletionItem2.to(s, n));
    return new CompletionList(t, e.incomplete);
  })), new ApiCommand("vscode.executeSignatureHelpProvider", "_executeSignatureHelpProvider", "Execute signature help provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Position, ApiCommandArgument.String.with("triggerCharacter", "Trigger signature help when the user types the character, like `,` or `(`").optional()], new ApiCommandResult("A promise that resolves to SignatureHelp.", e => {
    if (e) return SignatureHelp2.to(e);
  })), new ApiCommand("vscode.executeCodeLensProvider", "_executeCodeLensProvider", "Execute code lens provider.", [ApiCommandArgument.Uri, ApiCommandArgument.Number.with("itemResolveCount", "Number of lenses that should be resolved and returned. Will only return resolved lenses, will impact performance)").optional()], new ApiCommandResult("A promise that resolves to an array of CodeLens-instances.", (e, a, n) => tryMapWith(t => new CodeLens(Range3.to(t.range), t.command && n.fromInternal(t.command)))(e))), new ApiCommand("vscode.executeCodeActionProvider", "_executeCodeActionProvider", "Execute code action provider.", [ApiCommandArgument.Uri, new ApiCommandArgument("rangeOrSelection", "Range in a text document. Some refactoring provider requires Selection object.", e => Range2.isRange(e), e => Selection.isSelection(e) ? Selection2.from(e) : Range3.from(e)), ApiCommandArgument.String.with("kind", "Code action kind to return code actions for").optional(), ApiCommandArgument.Number.with("itemResolveCount", "Number of code actions to resolve (too large numbers slow down code actions)").optional()], new ApiCommandResult("A promise that resolves to an array of Command-instances.", (e, a, n) => tryMapWith(t => {
    if (t._isSynthetic) {
      if (!t.command) throw new Error("Synthetic code actions must have a command");
      return n.fromInternal(t.command);
    } else {
      const s = new CodeAction(t.title, t.kind ? new CodeActionKind(t.kind) : void 0);
      return t.edit && (s.edit = WorkspaceEdit2.to(t.edit)), t.command && (s.command = n.fromInternal(t.command)), s.isPreferred = t.isPreferred, s;
    }
  })(e))), new ApiCommand("vscode.executeDocumentColorProvider", "_executeDocumentColorProvider", "Execute document color provider.", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to an array of ColorInformation objects.", e => e ? e.map(a => new ColorInformation(Range3.to(a.range), Color2.to(a.color))) : [])), new ApiCommand("vscode.executeColorPresentationProvider", "_executeColorPresentationProvider", "Execute color presentation provider.", [new ApiCommandArgument("color", "The color to show and insert", e => e instanceof Color, Color2.from), new ApiCommandArgument("context", "Context object with uri and range", e => !0, e => ({
    uri: e.uri,
    range: Range3.from(e.range)
  }))], new ApiCommandResult("A promise that resolves to an array of ColorPresentation objects.", e => e ? e.map(ColorPresentation2.to) : [])), new ApiCommand("vscode.executeInlayHintProvider", "_executeInlayHintProvider", "Execute inlay hints provider", [ApiCommandArgument.Uri, ApiCommandArgument.Range], new ApiCommandResult("A promise that resolves to an array of Inlay objects", (e, a, n) => e.map(InlayHint2.to.bind(void 0, n)))), new ApiCommand("vscode.executeFoldingRangeProvider", "_executeFoldingRangeProvider", "Execute folding range provider", [ApiCommandArgument.Uri], new ApiCommandResult("A promise that resolves to an array of FoldingRange objects", (e, a) => {
    if (e) return e.map(FoldingRange2.to);
  })), new ApiCommand("vscode.resolveNotebookContentProviders", "_resolveNotebookContentProvider", "Resolve Notebook Content Providers", [], new ApiCommandResult("A promise that resolves to an array of NotebookContentProvider static info objects.", tryMapWith(e => ({
    viewType: e.viewType,
    displayName: e.displayName,
    options: {
      transientOutputs: e.options.transientOutputs,
      transientCellMetadata: e.options.transientCellMetadata,
      transientDocumentMetadata: e.options.transientDocumentMetadata
    },
    filenamePattern: e.filenamePattern.map(a => NotebookExclusiveDocumentPattern.to(a))
  })))), new ApiCommand("vscode.executeInlineValueProvider", "_executeInlineValueProvider", "Execute inline value provider", [ApiCommandArgument.Uri, ApiCommandArgument.Range, new ApiCommandArgument("context", "An InlineValueContext", e => e && typeof e.frameId == "number" && e.stoppedLocation instanceof Range2, e => InlineValueContext2.from(e))], new ApiCommandResult("A promise that resolves to an array of InlineValue objects", e => e.map(InlineValue.to))), new ApiCommand("vscode.open", "_workbench.open", "Opens the provided resource in the editor. Can be a text or binary file, or an http(s) URL. If you need more control over the options for opening a text file, use vscode.window.showTextDocument instead.", [new ApiCommandArgument("uriOrString", "Uri-instance or string (only http/https)", e => URI.isUri(e) || typeof e == "string" && matchesSomeScheme(e, Schemas.http, Schemas.https), e => e), new ApiCommandArgument("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "number" || typeof e == "object", e => e && (typeof e == "number" ? [ViewColumn2.from(e), void 0] : [ViewColumn2.from(e.viewColumn), TextEditorOpenOptions.from(e)])).optional(), ApiCommandArgument.String.with("label", "").optional()], ApiCommandResult.Void), new ApiCommand("vscode.openWith", "_workbench.openWith", "Opens the provided resource with a specific editor.", [ApiCommandArgument.Uri.with("resource", "Resource to open"), ApiCommandArgument.String.with("viewId", "Custom editor view id. This should be the viewType string for custom editors or the notebookType string for notebooks. Use 'default' to use VS Code's default text editor"), new ApiCommandArgument("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "number" || typeof e == "object", e => e && (typeof e == "number" ? [ViewColumn2.from(e), void 0] : [ViewColumn2.from(e.viewColumn), TextEditorOpenOptions.from(e)])).optional()], ApiCommandResult.Void), new ApiCommand("vscode.diff", "_workbench.diff", "Opens the provided resources in the diff editor to compare their contents.", [ApiCommandArgument.Uri.with("left", "Left-hand side resource of the diff editor"), ApiCommandArgument.Uri.with("right", "Right-hand side resource of the diff editor"), ApiCommandArgument.String.with("title", "Human readable title for the diff editor").optional(), new ApiCommandArgument("columnOrOptions", "Either the column in which to open or editor options, see vscode.TextDocumentShowOptions", e => e === void 0 || typeof e == "object", e => e && [ViewColumn2.from(e.viewColumn), TextEditorOpenOptions.from(e)]).optional()], ApiCommandResult.Void), new ApiCommand("vscode.changes", "_workbench.changes", "Opens a list of resources in the changes editor to compare their contents.", [ApiCommandArgument.String.with("title", "Human readable title for the changes editor"), new ApiCommandArgument("resourceList", "List of resources to compare", e => {
    for (const a of e) {
      if (a.length !== 3) return !1;
      const [n, t, s] = a;
      if (!URI.isUri(n) || !URI.isUri(t) && t !== void 0 && t !== null || !URI.isUri(s) && s !== void 0 && s !== null) return !1;
    }
    return !0;
  }, e => e)], ApiCommandResult.Void), new ApiCommand("vscode.prepareTypeHierarchy", "_executePrepareTypeHierarchy", "Prepare type hierarchy at a position inside a document", [ApiCommandArgument.Uri, ApiCommandArgument.Position], new ApiCommandResult("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(TypeHierarchyItem2.to))), new ApiCommand("vscode.provideSupertypes", "_executeProvideSupertypes", "Compute supertypes for an item", [ApiCommandArgument.TypeHierarchyItem], new ApiCommandResult("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(TypeHierarchyItem2.to))), new ApiCommand("vscode.provideSubtypes", "_executeProvideSubtypes", "Compute subtypes for an item", [ApiCommandArgument.TypeHierarchyItem], new ApiCommandResult("A promise that resolves to an array of TypeHierarchyItem-instances", e => e.map(TypeHierarchyItem2.to))), new ApiCommand("vscode.revealTestInExplorer", "_revealTestInExplorer", "Reveals a test instance in the explorer", [ApiCommandArgument.TestItem], ApiCommandResult.Void), new ApiCommand("vscode.startContinuousTestRun", "testing.startContinuousRunFromExtension", "Starts running the given tests with continuous run mode.", [ApiCommandArgument.TestProfile, ApiCommandArgument.Arr(ApiCommandArgument.TestItem)], ApiCommandResult.Void), new ApiCommand("vscode.stopContinuousTestRun", "testing.stopContinuousRunFromExtension", "Stops running the given tests with continuous run mode.", [ApiCommandArgument.Arr(ApiCommandArgument.TestItem)], ApiCommandResult.Void), new ApiCommand("setContext", "_setContext", "Set a custom context key value that can be used in when clauses.", [ApiCommandArgument.String.with("name", "The context key name"), new ApiCommandArgument("value", "The context key value", () => !0, e => e)], ApiCommandResult.Void), new ApiCommand("vscode.editorChat.start", "inlineChat.start", "Invoke a new editor chat session", [new ApiCommandArgument("Run arguments", "", e => !0, e => {
    if (e) return {
      initialRange: e.initialRange ? Range3.from(e.initialRange) : void 0,
      initialSelection: Selection.isSelection(e.initialSelection) ? Selection2.from(e.initialSelection) : void 0,
      message: e.message,
      autoSend: e.autoSend,
      position: e.position ? Position3.from(e.position) : void 0
    };
  })], ApiCommandResult.Void)],
  ExtHostApiCommands = class {
    static register(e) {
      newCommands.forEach(e.registerApiCommand, e), e.registerCommand(!1, "vscode.experimental.editSession.continue", function () {}), this._registerValidateWhenClausesCommand(e);
    }
    static _registerValidateWhenClausesCommand(e) {
      e.registerCommand(!1, "_validateWhenClauses", validateWhenClauses);
    }
  };
function tryMapWith(e) {
  return a => {
    if (Array.isArray(a)) return a.map(e);
  };
}
function mapLocationOrLocationLink(e) {
  if (!Array.isArray(e)) return;
  const a = [];
  for (const n of e) isLocationLink(n) ? a.push(DefinitionLink.to(n)) : a.push(location.to(n));
  return a;
}
var ExtHostBulkEdits = class {
  constructor(e, a) {
    this._proxy = e.getProxy(MainContext.MainThreadBulkEdits), this._versionInformationProvider = {
      getTextDocumentVersion: n => a.getDocument(n)?.version,
      getNotebookDocumentVersion: () => {}
    };
  }
  applyWorkspaceEdit(e, a, n) {
    const t = new SerializableObjectWithBuffers(WorkspaceEdit2.from(e, this._versionInformationProvider));
    return this._proxy.$tryApplyWorkspaceEdit(t, void 0, n?.isRefactoring ?? !1);
  }
};
ExtHostBulkEdits = __decorate([__param(0, IExtHostRpcService)], ExtHostBulkEdits);