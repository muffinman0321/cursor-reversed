function createDsv3GrepTool(resourceAccessor, promptVersion, featureFlags) {
  return createGrepTool(resourceAccessor, promptVersion, {
    enableBroadGlobGuard: featureFlags?.enableGrepBroadGlobGuard
  });
}
function shouldUseGlassMetaParentAgentMode2(featureFlags) {
  return featureFlags?.glassMetaParentAgent === true && featureFlags?.useClientSideSubagent === true;
}
function shouldIncludeCliReflectGeneralTool2(props) {
  return props.agentType === AgentType.CLI && props.featureFlags?.enableCliReflectGeneralTool === true;
}
function shouldIncludeConnectScmTool2(props) {
  return props.agentType === AgentType.IDE && props.featureFlags?.enableConnectScm === true && props.featureFlags?.scmAlreadyConnected !== true;
}
function shouldDisableTerminalOutputUiStreaming2(props) {
  return props.agentType === AgentType.IDE && props.featureFlags?.disableTerminalOutputUiStreaming === true;
}
function isCiInvestigatorSubagent2(props) {
  return props.subagentConfig !== void 0 && getSubagentTypeName(props.subagentConfig.subagent_type) === CI_INVESTIGATOR_SUBAGENT_TYPE;
}
var import_node_crypto45, logger107, MAX_TOOL_NAME_LENGTH2, HASH_SUFFIX_LENGTH2, DSV3_GET_MCP_TOOLS_TOOL_NAME, DSV3_CALL_MCP_TOOL_NAME, DSV3_GET_DYNAMIC_TOOLS_TOOL_NAME, DSV3_CALL_DYNAMIC_TOOL_NAME, DSV3_FETCH_MCP_RESOURCE_TOOL_NAME, dsv31018ToolsGenerator, getDsv3SlackMcpToolNames, DSV3_1018_DEFAULT_SYSTEM_PROMPT, dsv31018SystemPromptGenerator;