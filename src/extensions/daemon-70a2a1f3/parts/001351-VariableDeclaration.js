var init_scm_connect = __esm({
  "../proto/dist/generated/aiserver/v1/scm_connect.js"() {
    "use strict";

    init_scm_pb();
    init_esm2();
    SCMService = {
      typeName: "aiserver.v1.SCMService",
      methods: {
        getPullRequest: {
          name: "GetPullRequest",
          I: GetPullRequestRequest,
          O: GetPullRequestResponse,
          kind: MethodKind.Unary
        },
        getPrAgentContext: {
          name: "GetPrAgentContext",
          I: GetPrAgentContextRequest,
          O: GetPrAgentContextResponse,
          kind: MethodKind.Unary
        },
        getPullRequestStack: {
          name: "GetPullRequestStack",
          I: GetPullRequestStackRequest,
          O: GetPullRequestStackResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequests: {
          name: "BatchGetPullRequests",
          I: BatchGetPullRequestsRequest,
          O: BatchGetPullRequestsResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequestStatus: {
          name: "BatchGetPullRequestStatus",
          I: BatchGetPullRequestStatusRequest,
          O: BatchGetPullRequestStatusResponse,
          kind: MethodKind.Unary
        },
        getPullRequestDiff: {
          name: "GetPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: GetPullRequestDiffResponse,
          kind: MethodKind.Unary
        },
        streamPullRequestDiff: {
          name: "StreamPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: StreamPullRequestDiffResponse,
          kind: MethodKind.ServerStreaming
        },
        getPullRequestFileContents: {
          name: "GetPullRequestFileContents",
          I: GetPullRequestFileContentsRequest,
          O: GetPullRequestFileContentsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestChecks: {
          name: "GetPullRequestChecks",
          I: GetPullRequestChecksRequest,
          O: GetPullRequestChecksResponse,
          kind: MethodKind.Unary
        },
        getSCMPullRequestCommits: {
          name: "GetSCMPullRequestCommits",
          I: GetSCMPullRequestCommitsRequest,
          O: GetSCMPullRequestCommitsResponse,
          kind: MethodKind.Unary
        },
        getSCMPullRequestTimelineEvents: {
          name: "GetSCMPullRequestTimelineEvents",
          I: GetSCMPullRequestTimelineEventsRequest,
          O: GetSCMPullRequestTimelineEventsResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequest: {
          name: "InternalGetPullRequest",
          I: GetPullRequestRequest,
          O: GetPullRequestResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequestDiff: {
          name: "InternalGetPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: GetPullRequestDiffResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequestChecks: {
          name: "InternalGetPullRequestChecks",
          I: GetPullRequestChecksRequest,
          O: GetPullRequestChecksResponse,
          kind: MethodKind.Unary
        },
        internalGetSCMPullRequestCommits: {
          name: "InternalGetSCMPullRequestCommits",
          I: GetSCMPullRequestCommitsRequest,
          O: GetSCMPullRequestCommitsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestCheckLogExcerpt: {
          name: "GetPullRequestCheckLogExcerpt",
          I: GetPullRequestCheckLogExcerptRequest,
          O: GetPullRequestCheckLogExcerptResponse,
          kind: MethodKind.Unary
        },
        getBranchComparison: {
          name: "GetBranchComparison",
          I: GetBranchComparisonRequest,
          O: GetBranchComparisonResponse,
          kind: MethodKind.Unary
        },
        getPullRequestForBranch: {
          name: "GetPullRequestForBranch",
          I: SCMGetPullRequestForBranchRequest,
          O: SCMGetPullRequestForBranchResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequestForBranch: {
          name: "BatchGetPullRequestForBranch",
          I: SCMBatchGetPullRequestForBranchRequest,
          O: SCMBatchGetPullRequestForBranchResponse,
          kind: MethodKind.Unary
        },
        mergePullRequest: {
          name: "MergePullRequest",
          I: SCMMergePullRequestRequest,
          O: SCMMergePullRequestResponse,
          kind: MethodKind.Unary
        },
        updatePullRequestTitle: {
          name: "UpdatePullRequestTitle",
          I: SCMUpdatePullRequestTitleRequest,
          O: SCMUpdatePullRequestTitleResponse,
          kind: MethodKind.Unary
        },
        makePullRequestReady: {
          name: "MakePullRequestReady",
          I: SCMMakePullRequestReadyRequest,
          O: SCMMakePullRequestReadyResponse,
          kind: MethodKind.Unary
        },
        closePullRequest: {
          name: "ClosePullRequest",
          I: SCMClosePullRequestRequest,
          O: SCMClosePullRequestResponse,
          kind: MethodKind.Unary
        },
        reopenPullRequest: {
          name: "ReopenPullRequest",
          I: SCMReopenPullRequestRequest,
          O: SCMReopenPullRequestResponse,
          kind: MethodKind.Unary
        },
        enablePullRequestAutoMerge: {
          name: "EnablePullRequestAutoMerge",
          I: SCMEnablePullRequestAutoMergeRequest,
          O: SCMEnablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        disablePullRequestAutoMerge: {
          name: "DisablePullRequestAutoMerge",
          I: SCMDisablePullRequestAutoMergeRequest,
          O: SCMDisablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        removePullRequestFromMergeQueue: {
          name: "RemovePullRequestFromMergeQueue",
          I: SCMRemovePullRequestFromMergeQueueRequest,
          O: SCMRemovePullRequestFromMergeQueueResponse,
          kind: MethodKind.Unary
        },
        getPullRequestCodeowners: {
          name: "GetPullRequestCodeowners",
          I: GetPullRequestCodeownersRequest,
          O: GetPullRequestCodeownersResponse,
          kind: MethodKind.Unary
        },
        streamPullRequestUpdates: {
          name: "StreamPullRequestUpdates",
          I: StreamPullRequestUpdatesRequest,
          O: PullRequestUpdatedEvent,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var ScmService;
var init_scm_connect2 = __esm({
  "../proto/dist/generated/scmapi/v0/scm_connect.js"() {
    "use strict";

    init_scm_pb();
    init_esm2();
    ScmService = {
      typeName: "scmapi.v0.ScmService",
      methods: {
        getPullRequest: {
          name: "GetPullRequest",
          I: GetPullRequestRequest,
          O: GetPullRequestResponse,
          kind: MethodKind.Unary
        },
        getPrAgentContext: {
          name: "GetPrAgentContext",
          I: GetPrAgentContextRequest,
          O: GetPrAgentContextResponse,
          kind: MethodKind.Unary
        },
        getPullRequestStack: {
          name: "GetPullRequestStack",
          I: GetPullRequestStackRequest,
          O: GetPullRequestStackResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequests: {
          name: "BatchGetPullRequests",
          I: BatchGetPullRequestsRequest,
          O: BatchGetPullRequestsResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequestStatus: {
          name: "BatchGetPullRequestStatus",
          I: BatchGetPullRequestStatusRequest,
          O: BatchGetPullRequestStatusResponse,
          kind: MethodKind.Unary
        },
        getPullRequestDiff: {
          name: "GetPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: GetPullRequestDiffResponse,
          kind: MethodKind.Unary
        },
        streamPullRequestDiff: {
          name: "StreamPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: StreamPullRequestDiffResponse,
          kind: MethodKind.ServerStreaming
        },
        getPullRequestFileContents: {
          name: "GetPullRequestFileContents",
          I: GetPullRequestFileContentsRequest,
          O: GetPullRequestFileContentsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestChecks: {
          name: "GetPullRequestChecks",
          I: GetPullRequestChecksRequest,
          O: GetPullRequestChecksResponse,
          kind: MethodKind.Unary
        },
        getSCMPullRequestCommits: {
          name: "GetSCMPullRequestCommits",
          I: GetSCMPullRequestCommitsRequest,
          O: GetSCMPullRequestCommitsResponse,
          kind: MethodKind.Unary
        },
        getSCMPullRequestTimelineEvents: {
          name: "GetSCMPullRequestTimelineEvents",
          I: GetSCMPullRequestTimelineEventsRequest,
          O: GetSCMPullRequestTimelineEventsResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequest: {
          name: "InternalGetPullRequest",
          I: GetPullRequestRequest,
          O: GetPullRequestResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequestDiff: {
          name: "InternalGetPullRequestDiff",
          I: GetPullRequestDiffRequest,
          O: GetPullRequestDiffResponse,
          kind: MethodKind.Unary
        },
        internalGetPullRequestChecks: {
          name: "InternalGetPullRequestChecks",
          I: GetPullRequestChecksRequest,
          O: GetPullRequestChecksResponse,
          kind: MethodKind.Unary
        },
        internalGetSCMPullRequestCommits: {
          name: "InternalGetSCMPullRequestCommits",
          I: GetSCMPullRequestCommitsRequest,
          O: GetSCMPullRequestCommitsResponse,
          kind: MethodKind.Unary
        },
        getPullRequestCheckLogExcerpt: {
          name: "GetPullRequestCheckLogExcerpt",
          I: GetPullRequestCheckLogExcerptRequest,
          O: GetPullRequestCheckLogExcerptResponse,
          kind: MethodKind.Unary
        },
        getBranchComparison: {
          name: "GetBranchComparison",
          I: GetBranchComparisonRequest,
          O: GetBranchComparisonResponse,
          kind: MethodKind.Unary
        },
        getPullRequestForBranch: {
          name: "GetPullRequestForBranch",
          I: SCMGetPullRequestForBranchRequest,
          O: SCMGetPullRequestForBranchResponse,
          kind: MethodKind.Unary
        },
        batchGetPullRequestForBranch: {
          name: "BatchGetPullRequestForBranch",
          I: SCMBatchGetPullRequestForBranchRequest,
          O: SCMBatchGetPullRequestForBranchResponse,
          kind: MethodKind.Unary
        },
        mergePullRequest: {
          name: "MergePullRequest",
          I: SCMMergePullRequestRequest,
          O: SCMMergePullRequestResponse,
          kind: MethodKind.Unary
        },
        updatePullRequestTitle: {
          name: "UpdatePullRequestTitle",
          I: SCMUpdatePullRequestTitleRequest,
          O: SCMUpdatePullRequestTitleResponse,
          kind: MethodKind.Unary
        },
        makePullRequestReady: {
          name: "MakePullRequestReady",
          I: SCMMakePullRequestReadyRequest,
          O: SCMMakePullRequestReadyResponse,
          kind: MethodKind.Unary
        },
        closePullRequest: {
          name: "ClosePullRequest",
          I: SCMClosePullRequestRequest,
          O: SCMClosePullRequestResponse,
          kind: MethodKind.Unary
        },
        reopenPullRequest: {
          name: "ReopenPullRequest",
          I: SCMReopenPullRequestRequest,
          O: SCMReopenPullRequestResponse,
          kind: MethodKind.Unary
        },
        enablePullRequestAutoMerge: {
          name: "EnablePullRequestAutoMerge",
          I: SCMEnablePullRequestAutoMergeRequest,
          O: SCMEnablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        disablePullRequestAutoMerge: {
          name: "DisablePullRequestAutoMerge",
          I: SCMDisablePullRequestAutoMergeRequest,
          O: SCMDisablePullRequestAutoMergeResponse,
          kind: MethodKind.Unary
        },
        removePullRequestFromMergeQueue: {
          name: "RemovePullRequestFromMergeQueue",
          I: SCMRemovePullRequestFromMergeQueueRequest,
          O: SCMRemovePullRequestFromMergeQueueResponse,
          kind: MethodKind.Unary
        },
        getPullRequestCodeowners: {
          name: "GetPullRequestCodeowners",
          I: GetPullRequestCodeownersRequest,
          O: GetPullRequestCodeownersResponse,
          kind: MethodKind.Unary
        },
        streamPullRequestUpdates: {
          name: "StreamPullRequestUpdates",
          I: StreamPullRequestUpdatesRequest,
          O: PullRequestUpdatedEvent,
          kind: MethodKind.ServerStreaming
        }
      }
    };
  }
});
var HTTP2_ALPN_FAILURE_MESSAGE;
var init_http2AlpnFailure = __esm({
  "../cursor-network/dist/transport/http2AlpnFailure.js"() {
    "use strict";

    HTTP2_ALPN_FAILURE_MESSAGE = "expected h2 session, but ALPN protocol failed to negotiate";
  }
});
function isScmApiFallbackError(error3) {
  return error3 instanceof ConnectError && (error3.code === Code.Unavailable || error3.code === Code.Unimplemented) && [...error3.metadata.keys()].length > 0 && !error3.message.includes(HTTP2_ALPN_FAILURE_MESSAGE);
}
function remainingTimeoutMs(timeoutMs, startedAt) {
  if (timeoutMs === void 0) {
    return void 0;
  }
  const remaining = timeoutMs - (Date.now() - startedAt);
  if (remaining <= 0) {
    throw new ConnectError("the operation timed out", Code.DeadlineExceeded);
  }
  return remaining;
}
function settle(promise) {
  return promise.then(value => ({
    ok: true,
    value
  }), error3 => ({
    ok: false,
    error: error3
  }));
}
async function collect(items) {
  const collected = [];
  for await (const item of items) {
    collected.push(item);
  }
  return collected;
}
async function* replay(items) {
  yield* items;
}
async function* continueAfterFirstRead(first, rest) {
  if (!first.ok) {
    throw first.error;
  }
  if (first.value.done === true) {
    return;
  }
  yield first.value.value;
  yield* {
    [Symbol.asyncIterator]: () => rest
  };
}
function createScmApiFirstTransport(transport, onFallback) {
  return {
    async unary(service, method, signal, timeoutMs, header, input, contextValues) {
      if (service.typeName !== SCMService.typeName) {
        return transport.unary(service, method, signal, timeoutMs, header, input, contextValues);
      }
      const startedAt = Date.now();
      try {
        return await transport.unary(ScmService, method, signal, timeoutMs, header, input, contextValues);
      } catch (error3) {
        if (signal?.aborted === true || !isScmApiFallbackError(error3)) {
          throw error3;
        }
        const fallbackTimeoutMs = remainingTimeoutMs(timeoutMs, startedAt);
        onFallback(method.name, error3);
        return transport.unary(service, method, signal, fallbackTimeoutMs, header, input, contextValues);
      }
    },
    async stream(service, method, signal, timeoutMs, header, input, contextValues) {
      if (service.typeName !== SCMService.typeName || method.kind !== MethodKind.ServerStreaming) {
        return transport.stream(service, method, signal, timeoutMs, header, input, contextValues);
      }
      const startedAt = Date.now();
      const requests = await collect(input);
      const canFallBack = error3 => signal?.aborted !== true && isScmApiFallbackError(error3);
      const fallBack = error3 => {
        const fallbackTimeoutMs = remainingTimeoutMs(timeoutMs, startedAt);
        onFallback(method.name, error3);
        return transport.stream(service, method, signal, fallbackTimeoutMs, header, replay(requests), contextValues);
      };
      const opened = await settle(transport.stream(ScmService, method, signal, timeoutMs, header, replay(requests), contextValues));
      if (!opened.ok) {
        if (!canFallBack(opened.error)) {
          throw opened.error;
        }
        return fallBack(opened.error);
      }
      const responses = opened.value.message[Symbol.asyncIterator]();
      const first = await settle(responses.next());
      if (!first.ok && canFallBack(first.error)) {
        return fallBack(first.error);
      }
      return {
        ...opened.value,
        message: continueAfterFirstRead(first, responses)
      };
    }
  };
}
function createScmApiFirstRouter(host, getPrivateInferenceState) {
  let gateOn = false;
  let gateReads = 0;
  const refreshGate = async () => {
    const read = ++gateReads;
    try {
      const on = await host.checkFeatureGate(SCM_API_DIRECT_DESKTOP_GATE);
      if (read === gateReads) {
        gateOn = on;
      }
    } catch (error3) {
      host.debugLog.error(`[ScmApiFirst] Error checking ${SCM_API_DIRECT_DESKTOP_GATE}, keeping previous value`, error3);
    }
  };
  void refreshGate();
  const gateSubscription = host.onDidChangeGates(e => {
    if (e.changedGates === void 0 || e.changedGates.includes(SCM_API_DIRECT_DESKTOP_GATE)) {
      void refreshGate();
    }
  });
  const onFallback = (methodName, error3) => {
    incrementTransportMetric(host, "transport.scm_api_fallback", {
      method: methodName,
      connect_code: Code[error3.code]
    });
    host.debugLog.info(`[ScmApiFirst] ${methodName} fell back to ${SCMService.typeName}`, error3);
  };
  return {
    route(serviceName, transport) {
      if (serviceName !== SCMService.typeName || !gateOn || isPrivateInferenceLockedDown(getPrivateInferenceState())) {
        return transport;
      }
      return createScmApiFirstTransport(transport, onFallback);
    },
    dispose: () => gateSubscription.dispose()
  };
}
var SCM_API_DIRECT_DESKTOP_GATE;
var init_scmApiFirstTransport = __esm({
  "../cursor-network/dist/transport/scmApiFirstTransport.js"() {
    "use strict";

    init_scm_connect();
    init_scm_connect2();
    init_esm2();
    init_esm3();
    init_privateInferenceEnablement();
    init_http2AlpnFailure();
    init_transportTelemetry();
    SCM_API_DIRECT_DESKTOP_GATE = "scm_api_direct_desktop";
  }
});
var ORIGIN_SERVICE_TYPE_NAME, OVERRIDE_METHOD_NAMES, OVERRIDE_SERVICE_NAMES__LOWER_PRIORITY_THAN_METHOD_OVERRIDES;
var init_transportConfig = __esm({
  "../cursor-network/dist/transport/transportConfig.js"() {
    "use strict";

    init_agent_service_connect();
    init_aiserver_connect();
    init_background_composer_connect();
    init_chat_connect();
    init_cmdk_connect();
    init_dashboard_connect();
    init_filesyncserver_connect();
    init_health_connect();
    init_inference_connect();
    init_private_inference_connect();
    init_remote_agent_host_presence_connect();
    init_repository_connect();
    init_uploadserver_connect();
    ORIGIN_SERVICE_TYPE_NAME = "origin.v1.OriginService";
    OVERRIDE_METHOD_NAMES = [AiService.methods.streamNextCursorPrediction.name, AiService.methods.getCppEditClassification.name, AiService.methods.streamCpp.name, AiService.methods.cppConfig.name, AiService.methods.cppEditHistoryAppend.name, AiService.methods.cppAppend.name, ChatService.methods.streamUnifiedChatWithTools.name, ChatService.methods.streamUnifiedChatWithToolsIdempotent.name, ChatService.methods.warmStreamUnifiedChatWithTools.name, AiService.methods.streamStt.name, AiService.methods.streamBugBotAgentic.name, AiService.methods.streamUiBestOfNJudge.name, DashboardService.methods.listBackgroundComposerSecrets.name, DashboardService.methods.createBackgroundComposerSecret.name, DashboardService.methods.revokeBackgroundComposerSecret.name, AgentService.methods.run.name, InferenceService.methods.runInference.name];
    OVERRIDE_SERVICE_NAMES__LOWER_PRIORITY_THAN_METHOD_OVERRIDES = [RepositoryService.typeName, GitIndexService.typeName, UploadService.typeName, CmdKService.typeName, FileSyncService.typeName, BackgroundComposerService.typeName, HealthService.typeName, AgentService.typeName, ORIGIN_SERVICE_TYPE_NAME, RemoteAgentHostPresenceService.typeName, PrivateInferenceService.typeName];
  }
});
var init_failureSimulatorInterceptor = __esm({
  "../cursor-network/dist/transport/failureSimulatorInterceptor.js"() {
    "use strict";
  }
});
function replaceBaseUrlWithApi2(baseUrl) {
  baseUrl = baseUrl.replace("api3.cursor.sh", "api2.cursor.sh");
  baseUrl = baseUrl.replace("api4.cursor.sh", "api2.cursor.sh");
  baseUrl = baseUrl.replace(/^https:\/\/.*\.gcpp\.cursor\.sh/, "https://api2.cursor.sh");
  baseUrl = baseUrl.replace(/^https:\/\/.*\.api5\.cursor\.sh/, "https://api2.cursor.sh");
  return baseUrl;
}
function isBaseUrlHttp2(baseUrl) {
  return baseUrl.includes("api3.cursor.sh") || baseUrl.includes("api4.cursor.sh") || baseUrl.includes("gcpp.cursor.sh") || baseUrl.includes("api5.cursor.sh");
}
var init_http2Override = __esm({
  "../cursor-network/dist/transport/http2Override.js"() {
    "use strict";
  }
});
var http22, SILENT_SESSION_THRESHOLD_MS, Http2SessionReplacer;
var init_http2SessionReplacer = __esm({
  "../cursor-network/dist/transport/http2SessionReplacer.js"() {
    "use strict";

    http22 = __toESM(require("node:http2"), 1);
    init_esm3();
    SILENT_SESSION_THRESHOLD_MS = 15e3;
    Http2SessionReplacer = class {
      constructor(options2) {
        this.options = options2;
        this.sessionOf = new WeakMap();
        this.openStreams = new Set();
        this.goawayWatched = new WeakSet();
        this.now = options2.now ?? (() => Date.now());
        this.current = options2.create();
        this.lastResponseByteAt = this.now();
      }
      get authority() {
        return this.current.authority;
      }
      async request(method, path57, headers, options2) {
        this.judgeClosedStreams();
        const session = this.current;
        const openedAt = this.now();
        const stream3 = await this.requestWithEstablishTimeout(session, method, path57, headers, options2);
        this.sessionOf.set(stream3, session);
        const open8 = {
          stream: stream3,
          session,
          openedAt,
          errored: false
        };
        this.openStreams.add(open8);
        stream3.once("error", () => {
          open8.errored = true;
        });
        stream3.once("close", () => this.judge(open8));
        this.watchGoaway(stream3.session);
        return stream3;
      }
      watchGoaway(session) {
        const onGoaway = this.options.onGoaway;
        if (onGoaway === void 0 || session === void 0 || this.goawayWatched.has(session)) {
          return;
        }
        this.goawayWatched.add(session);
        session.once("goaway", errorCode3 => {
          if (errorCode3 !== http22.constants.NGHTTP2_NO_ERROR) {
            return;
          }
          for (const open8 of this.openStreams) {
            if (open8.stream.session === session && !open8.stream.closed) {
              onGoaway();
              return;
            }
          }
        });
      }
      judgeClosedStreams() {
        for (const open8 of this.openStreams) {
          if (open8.stream.closed) {
            this.judge(open8);
          }
        }
      }
      judge(open8) {
        if (!this.openStreams.delete(open8)) {
          return;
        }
        const {
          stream: stream3,
          session,
          openedAt
        } = open8;
        if (open8.errored || stream3.rstCode === http22.constants.NGHTTP2_NO_ERROR || session !== this.current) {
          return;
        }
        const silentForMs = this.now() - Math.max(openedAt, this.lastResponseByteAt);
        if (silentForMs < SILENT_SESSION_THRESHOLD_MS) {
          return;
        }
        this.replace(session, silentForMs, "silent_stream_abandoned");
      }
      replace(previous, waitedMs, reason) {
        this.current = this.options.create();
        this.lastResponseByteAt = this.now();
        this.options.onReplaced(previous, waitedMs, reason);
      }
      async requestWithEstablishTimeout(session, method, path57, headers, options2) {
        const timeoutMs = this.options.establishTimeoutMs?.() ?? 0;
        if (!(timeoutMs > 0)) {
          return session.request(method, path57, headers, options2);
        }
        const startedAt = this.now();
        let timer2;
        const arm = () => {
          timer2 = setTimeout(() => {
            const state = session.state();
            if (state === "connecting" || state === "verifying") {
              const waitedMs = this.now() - startedAt;
              if (session === this.current) {
                this.replace(session, waitedMs, "establish_timeout");
              }
              session.abortCurrent(new ConnectError(`HTTP/2 session not established after ${Math.round(waitedMs)} ms`, Code.Unavailable));
            }
            arm();
          }, timeoutMs);
          timer2.unref?.();
        };
        arm();
        try {
          return await session.request(method, path57, headers, options2);
        } finally {
          clearTimeout(timer2);
        }
      }
      notifyResponseByteRead(stream3) {
        const session = this.sessionOf.get(stream3);
        if (session === void 0) {
          this.current.notifyResponseByteRead(stream3);
          return;
        }
        if (session === this.current) {
          this.lastResponseByteAt = this.now();
        }
        session.notifyResponseByteRead(stream3);
      }
    };
  }
});
function willAccessTokenExpireSoon(accessToken) {
  try {
    const now2 = new Date();
    const decoded = decodeJwt(accessToken);
    const expirationDate = new Date(decoded.exp * 1e3);
    if (expirationDate.getTime() < now2.getTime() - EXPIRATION_MS_LEEWAY) {
      return true;
    }
  } catch (e) {}
  return false;
}
var EXPIRATION_MS_LEEWAY;
var init_jwt = __esm({
  "../cursor-network/dist/transport/jwt.js"() {
    "use strict";

    init_buffer();
    EXPIRATION_MS_LEEWAY = (60 - 7) * 24 * 60 * 60 * 1e3;
  }
});
function isProtoMessage2(val) {
  return val != null && typeof val.getType === "function";
}
function getProtoFieldSizeBreakdown(message, totalSize, prefix = "", depth = 0) {
  const fieldSizes = [];
  try {
    const messageType = message.getType();
    for (const field2 of messageType.fields.list()) {
      let fieldValue2;
      if (field2.oneof) {
        const oneofValue = message[field2.oneof.localName];
        if (!oneofValue || oneofValue.case !== field2.localName) continue;
        fieldValue2 = oneofValue.value;
      } else {
        fieldValue2 = message[field2.localName];
      }
      if (fieldValue2 === void 0 || fieldValue2 === null) continue;
      if (Array.isArray(fieldValue2) && fieldValue2.length === 0) continue;
      const fieldName = prefix ? `${prefix}.${field2.localName}` : field2.localName;
      const singleFieldMsg = field2.oneof ? new messageType({
        [field2.oneof.localName]: {
          case: field2.localName,
          value: fieldValue2
        }
      }) : new messageType({
        [field2.localName]: fieldValue2
      });
      const fieldSize = singleFieldMsg.toBinary().byteLength;
      if (depth < MAX_BREAKDOWN_DEPTH && isProtoMessage2(fieldValue2)) {
        const nested = getProtoFieldSizeBreakdown(fieldValue2, totalSize, fieldName, depth + 1);
        if (nested.length > 0) {
          fieldSizes.push(...nested);
          continue;
        }
      }
      fieldSizes.push({
        fieldName,
        sizeBytes: fieldSize,
        percentage: fieldSize / totalSize * 100
      });
    }
  } catch (e) {
    const payload = {
      subkey: "field_breakdown_failed",
      error: e instanceof Error ? e.message : String(e)
    };
    console.warn("[LargeProtoLoggingInterceptor] Failed to compute field breakdown", payload);
    StructuredLogProviderImpl.warn("transport", "[LargeProtoLoggingInterceptor] Failed to compute field breakdown", payload);
  }
  return fieldSizes.sort((a, b2) => b2.sizeBytes - a.sizeBytes);
}
function logLargeProto(message, sizeBytes, methodName, toBinaryTimeMs) {
  const breakdownStart = performance.now();
  const breakdown = getProtoFieldSizeBreakdown(message, sizeBytes);
  const fieldBreakdownMs = performance.now() - breakdownStart;
  const topFields = breakdown.slice(0, 5);
  const sizeMB = (sizeBytes / (1024 * 1024)).toFixed(2);
  const typeName = message.getType?.()?.typeName ?? "unknown";
  const totalMs = toBinaryTimeMs + fieldBreakdownMs;
  const payload = {
    service: "large_proto_interceptor",
    subkey: "large_proto_detected",
    method: methodName,
    typeName,
    totalSizeMB: parseFloat(sizeMB),
    topFields: topFields.map(f2 => ({
      field: f2.fieldName,
      sizeBytes: f2.sizeBytes,
      percentage: f2.percentage
    })),
    timingMs: {
      toBinaryTimeMs,
      fieldBreakdownMs,
      totalMs
    }
  };
  console.warn("[LargeProtoLoggingInterceptor] Large proto message detected", payload);
  StructuredLogProviderImpl.warn("transport", "[LargeProtoLoggingInterceptor] Large proto message detected", payload);
}
function checkAndLogMessageSize(message, methodName) {
  try {
    if (typeof message.toBinary !== "function") return;
    const toBinaryStart = performance.now();
    const sizeBytes = message.toBinary().byteLength;
    const toBinaryTimeMs = performance.now() - toBinaryStart;
    if (sizeBytes > LARGE_PROTO_LOG_THRESHOLD) {
      logLargeProto(message, sizeBytes, methodName, toBinaryTimeMs);
    }
  } catch (e) {
    const payload = {
      subkey: "check_message_size_failed",
      method: methodName,
      error: e instanceof Error ? e.message : String(e)
    };
    console.warn("[LargeProtoLoggingInterceptor] Failed to check proto message size", payload);
    StructuredLogProviderImpl.warn("transport", "[LargeProtoLoggingInterceptor] Failed to check proto message size", payload);
  }
}
function wrapAsyncIterable(iterable, methodName) {
  return {
    [Symbol.asyncIterator]() {
      const iterator = iterable[Symbol.asyncIterator]();
      return {
        async next() {
          const result = await iterator.next();
          if (!result.done && result.value) {
            checkAndLogMessageSize(result.value, methodName);
          }
          return result;
        },
        return: iterator.return?.bind(iterator),
        throw: iterator.throw?.bind(iterator)
      };
    }
  };
}
function createLargeProtoLoggingInterceptor(host) {
  return next => async req => {
    let isEnabled = false;
    try {
      isEnabled = await host.checkFeatureGate("large_proto_logging_enabled");
    } catch (error3) {
      return next(req);
    }
    if (!isEnabled) {
      return next(req);
    }
    const methodName = req.method.name;
    if (req.method.kind === MethodKind.Unary || req.method.kind === MethodKind.ServerStreaming) {
      checkAndLogMessageSize(req.message, methodName);
      return next(req);
    }
    if (req.method.kind === MethodKind.BiDiStreaming || req.method.kind === MethodKind.ClientStreaming) {
      const wrappedMessage = wrapAsyncIterable(req.message, methodName);
      const wrappedReq = {
        ...req,
        message: wrappedMessage
      };
      return next(wrappedReq);
    }
    return next(req);
  };
}
var LARGE_PROTO_LOG_THRESHOLD, MAX_BREAKDOWN_DEPTH;
var init_largeProtoLoggingInterceptor = __esm({
  "../cursor-network/dist/transport/largeProtoLoggingInterceptor.js"() {
    "use strict";

    init_esm2();
    init_structuredLogProvider();
    LARGE_PROTO_LOG_THRESHOLD = 20 * 1024 * 1024;
    MAX_BREAKDOWN_DEPTH = 3;
  }
});
function sleep3(ms2) {
  return new Promise(resolve31 => setTimeout(resolve31, ms2));
}
function shouldRetryOnError(code, errorMessage4, methodName, dynamicConfig) {
  if (dynamicConfig.retriableErrors && dynamicConfig.retriableErrors.length > 0) {
    const codeName = Code[code];
    for (const rule of dynamicConfig.retriableErrors) {
      if (rule.code === codeName) {
        if (rule.method && rule.method !== methodName) {
          continue;
        }
        if (!rule.errorMessage) {
          return true;
        }
        if (errorMessage4.includes(rule.errorMessage)) {
          return true;
        }
      }
    }
  }
  return false;
}
async function fetchDynamicRetryConfig(host, interceptorName) {
  try {
    const config2 = await host.getDynamicConfigValue("retry_interceptor_config");
    if (config2 && typeof config2 === "object" && "retriableErrors" in config2) {
      return config2;
    }
    return host.getDynamicConfigFallbackValues("retry_interceptor_config");
  } catch (error3) {
    host.debugLog.error(`[${interceptorName}] Failed to fetch retry_interceptor_config, using fallback defaults`, error3);
    return host.getDynamicConfigFallbackValues("retry_interceptor_config");
  }
}
function parsePositiveInt(headerValue2, min) {
  if (!headerValue2) {
    return void 0;
  }
  const parsed = parseInt(headerValue2, 10);
  if (Number.isNaN(parsed) || parsed < min) {
    return void 0;
  }
  return parsed;
}
function getRetryConfig(req, defaults2) {
  const header = req.header;
  const retryEnabled = header.get("X-Cursor-RetryInterceptor-Enabled");
  if (!retryEnabled || retryEnabled !== "true") {
    return null;
  }
  const maxRetriesHeader = header.get("X-Cursor-RetryInterceptor-MaxRetries");
  const baseDelayMsHeader = header.get("X-Cursor-RetryInterceptor-BaseDelayMs");
  const maxDelayMsHeader = header.get("X-Cursor-RetryInterceptor-MaxDelayMs");
  return {
    maxRetries: parsePositiveInt(maxRetriesHeader, 0) ?? defaults2.maxRetries,
    baseDelayMs: parsePositiveInt(baseDelayMsHeader, 1) ?? defaults2.baseDelayMs,
    maxDelayMs: parsePositiveInt(maxDelayMsHeader, 1) ?? defaults2.maxDelayMs
  };
}
async function executeWithRetry(host, req, config2, interceptorName, executeRequest) {
  const {
    maxRetries,
    baseDelayMs,
    maxDelayMs
  } = config2;
  const dynamicConfig = await fetchDynamicRetryConfig(host, interceptorName);
  const methodName = req.method.name;
  const requestId = typeof req.header?.get === "function" ? req.header.get("x-request-id") ?? void 0 : void 0;
  let attemptNumber = 0;
  let lastError = new ConnectError("executeWithRetry: unknown error", Code.Unknown);
  while (attemptNumber <= maxRetries) {
    try {
      const result = await executeRequest();
      if (attemptNumber > 0) {
        _logRetrySuccess(host, interceptorName, methodName, attemptNumber, requestId);
      }
      if (req.message instanceof RewindableAsyncIterable) {
        req.message.onRetryFinished();
      }
      return result;
    } catch (error3) {
      lastError = error3;
      if (!(error3 instanceof ConnectError)) {
        throw error3;
      }
      const shouldRetry = shouldRetryOnError(error3.code, error3.message, methodName, dynamicConfig);
      if (!shouldRetry) {
        throw error3;
      }
      const delayMs = calculateBackoffDelay(attemptNumber, baseDelayMs, maxDelayMs);
      attemptNumber++;
      if (attemptNumber <= maxRetries) {
        _logRetryAttempt(host, interceptorName, methodName, attemptNumber, maxRetries, delayMs, error3.code, error3.message, requestId);
        await sleep3(delayMs);
      }
    }
  }
  _logMaxRetriesExhausted(host, interceptorName, methodName, maxRetries, attemptNumber, lastError.code, lastError.message, requestId);
  throw lastError;
}
function createStreamRetryInterceptor(host, defaults2) {
  const defaultConfig = {
    maxRetries: defaults2?.maxRetries ?? 3,
    baseDelayMs: defaults2?.baseDelayMs ?? 1e3,
    maxDelayMs: defaults2?.maxDelayMs ?? 3e4
  };
  return next => async req => {
    try {
      const isDisabled = await host.checkFeatureGate("retry_interceptor_disabled");
      if (isDisabled) {
        return next(req);
      }
    } catch (error3) {
      host.debugLog.warn("[StreamRetryInterceptor] Failed to check feature gate, skipping retry logic", error3);
      return next(req);
    }
    if (req.method.kind !== MethodKind.BiDiStreaming && req.method.kind !== MethodKind.ClientStreaming && req.method.kind !== MethodKind.ServerStreaming) {
      return next(req);
    }
    const config2 = getRetryConfig(req, defaultConfig);
    if (config2 === null) {
      return next(req);
    }
    if (req.method.kind === MethodKind.BiDiStreaming || req.method.kind === MethodKind.ClientStreaming) {
      const rewindableIterable = new RewindableAsyncIterable(req.message);
      req = {
        ...req,
        message: rewindableIterable
      };
    }
    return executeWithRetry(host, req, config2, "StreamRetryInterceptor", () => next(req));
  };
}