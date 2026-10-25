function structuredContentOf(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value) ? value : void 0;
}
function restMcpTransportFetch(url2, headers, fetch2) {
  const cursorAuthSplit = splitRestMcpCursorAuthHeader(url2, headers);
  const rawFetch = fetch2 ?? (globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0);
  const baseFetch = cursorAuthSplit.cursorAuthHeaderValue !== void 0 && cursorAuthSplit.cursorAuthOrigin !== void 0 && rawFetch !== void 0 ? wrapFetchWithRestMcpCursorAuthHeader(() => cursorAuthSplit.cursorAuthHeaderValue, cursorAuthSplit.cursorAuthOrigin, rawFetch) : rawFetch;
  return {
    transportHeaders: cursorAuthSplit.headers,
    baseFetch
  };
}
function isMcpToolNotFoundError(error3) {
  if (error3 instanceof McpToolNotFoundError) {
    return true;
  }
  if (!(error3 instanceof Error) || error3.name !== "McpToolNotFoundError") {
    return false;
  }
  const candidate = error3;
  return typeof candidate.toolName === "string" && Array.isArray(candidate.availableTools);
}
function startListingDeadline(deadlineAt) {
  if (deadlineAt === void 0) {
    return {
      concurrency: 4,
      within: promise => promise,
      [Symbol.dispose]: () => void 0
    };
  }
  let timer2;
  const expired = new Promise(resolve31 => {
    timer2 = setTimeout(() => resolve31(void 0), Math.max(0, deadlineAt - performance.now()));
  });
  return {
    concurrency: Number.POSITIVE_INFINITY,
    within: promise => Promise.race([promise, expired]),
    [Symbol.dispose]: () => clearTimeout(timer2)
  };
}
var import_node_child_process12, import_node_crypto21, __addDisposableResource34, __disposeResources34, COMMAND_MCP_CONNECT_TIMEOUT_MS, MAX_COMMAND_MCP_CONNECT_TIMEOUT_MS, mcpToolAttemptCounter, OAUTH_GRANT_TYPES, OAUTH_RESPONSE_TYPES, InMemoryOAuthClientProvider, liveStdioMcpChildPids, stdioMcpKillOnExitInstalled, McpSdkClient, McpToolNotFoundError, McpServerNotFoundError, ExecutableMcpToolSet, NoopMcpLease, ManagerMcpLease, McpManager;