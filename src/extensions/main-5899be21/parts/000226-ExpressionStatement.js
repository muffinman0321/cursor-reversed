Object.keys(hgr), ggr(["control", "grok_primary", "pinned_selection", "grouped_auto_expand"]), ggr(["control", "treatment"]);
    function ggr(t) {
      return Object.assign(r => {
        if (-1 === t.findIndex(t => t === r)) throw new Error(`Invalid value for enum: ${r}, expected one of: ${t.join(", ")}`);
        return r;
      }, {
        enumValues: t
      });
    }
    function _gr(t) {
      if ("boolean" != typeof t) throw new Error(`Invalid value for boolean: ${t}`);
      return t;
    }
    function ygr(t) {
      if ("string" != typeof t) throw new Error(`Invalid value for string: ${t}`);
      return t;
    }
    function wgr(t) {
      if ("number" != typeof t) throw new Error(`Invalid value for number: ${t}`);
      return t;
    }
    class Jgr {
      static init() {
        Jgr.output = o.window.createOutputChannel("Cursor-always-local debug logs", {
          log: !0
        });
      }
      static error(t, ...r) {
        Jgr.output && Jgr.output.error(t, ...r);
      }
      static warn(t, ...r) {
        Jgr.output && Jgr.output.warn(t, ...r);
      }
      static info(t, ...r) {
        Jgr.output && Jgr.output.info(t, ...r);
      }
      static debug(t, ...r) {
        Jgr.output && Jgr.output.debug(t, ...r);
      }
      static trace(t, ...r) {
        Jgr.output && Jgr.output.trace(t, ...r);
      }
    }
    class Sgr {
      static init() {
        Sgr.output = o.window.createOutputChannel("Cursor Tab", {
          log: !0
        });
      }
      static error(t, ...r) {
        Sgr.output && Sgr.output.error(t, ...r);
      }
      static warn(t, ...r) {
        Sgr.output && Sgr.output.warn(t, ...r);
      }
      static info(t, ...r) {
        Sgr.output && Sgr.output.info(t, ...r);
      }
      static debug(t, ...r) {
        Sgr.output && Sgr.output.debug(t, ...r);
      }
      static trace(t, ...r) {
        Sgr.output && Sgr.output.trace(t, ...r);
      }
    }
    class Bgr {
      constructor(t) {
        let r = t.globalState.get("unique_cpp_user_id");
        null == r && (r = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15), t.globalState.update("unique_cpp_user_id", r)), this._uniqueCppUserId = r;
      }
      static initialize(t) {
        Bgr._instance || (Bgr._instance = new Bgr(t));
      }
      static getInstance() {
        if (!Bgr._instance) throw new Error("SpoofedIdProvider not initialized");
        return Bgr._instance;
      }
      maybeGetSpoofedCppAccessToken(t, r) {
        const e = o.cursor.getCursorCreds()?.backendUrl,
          n = "redacted" + this._uniqueCppUserId;
        return (e?.includes("lclhst.build") || e?.includes("localhost")) && r?.includes("cursor.sh") ? (m6t.info("Using spoofed token"), function (t, r) {
          let e = t.split("").map(t => t.charCodeAt(0));
          for (let t = 0; t < e.length; t++) e[t] = (e[t] + 128 - r % 128) % 128;
          return String.fromCharCode(...e);
        }(n, 1)) : t;
      }
    }
    const qgr = (() => {
      try {
        const t = hor.totalmem();
        return Number.isFinite(t) && t > 0 ? String(Math.round(t)) : void 0;
      } catch {
        return;
      }
    })();
    class bgr {
      constructor(t) {
        this.disposables = [], this.privacyLogChannel = void 0, this.log = {
          debug: (t, ...r) => m6t.debug(t, ...r),
          info: (t, ...r) => m6t.info(t, ...r),
          warn: (t, ...r) => m6t.warn(t, ...r),
          error: (t, ...r) => m6t.error(t, ...r),
          trace: (t, ...r) => m6t.trace(t, ...r)
        }, this.debugLog = {
          debug: (t, ...r) => Jgr.debug(t, ...r),
          info: (t, ...r) => Jgr.info(t, ...r),
          warn: (t, ...r) => Jgr.warn(t, ...r),
          error: (t, ...r) => Jgr.error(t, ...r),
          trace: (t, ...r) => Jgr.trace(t, ...r)
        }, this.context = t, void 0 !== t && Bgr.initialize(t);
      }
      getCursorCreds() {
        return o.cursor.getCursorCreds();
      }
      onDidChangeCursorCreds(t) {
        const r = o.cursor.onDidChangeCursorCreds(t);
        return this.disposables.push(r), r;
      }
      getCursorAuthToken() {
        return o.cursor.getCursorAuthToken();
      }
      onDidChangeCursorAuthToken(t) {
        const r = o.cursor.onDidChangeCursorAuthToken(t);
        return this.disposables.push(r), r;
      }
      triggerTokenRefresh() {
        o.commands.executeCommand("cursorAuth.triggerTokenRefresh", !0);
      }
      maybeGetSpoofedCppAccessToken(t, r) {
        return void 0 === this.context ? t : Bgr.getInstance().maybeGetSpoofedCppAccessToken(t, r);
      }
      getTeamId() {
        return o.cursor.getTeamId();
      }
      onDidChangeActiveTeamId(t) {
        const r = o.cursor.onDidChangeActiveTeamId(t);
        return this.disposables.push(r), r;
      }
      getPrivacyModeEnum() {
        return o.cursor.getPrivacyModeEnum();
      }
      getPrivateInferenceEnablement() {
        return void 0 === this.privateInferenceEnablement && (this.privateInferenceEnablement = Wr({
          getEnablement: () => o.cursor.getPrivateInferenceEnablement()
        }), this.disposables.push(this.privateInferenceEnablement)), this.privateInferenceEnablement;
      }
      applyRequestHeaders(t, r, e) {
        o.cursor.getAllRequestHeadersExceptAccessToken({
          req: t,
          backupRequestId: r,
          ...(void 0 !== e ? {
            clientKey: e
          } : {})
        });
        const n = t.header;
        void 0 === qgr || void 0 === n || n.has("x-cursor-client-device-memory") || n.set("x-cursor-client-device-memory", qgr);
      }
      runWithNetworkContext(t) {
        return t();
      }
      checkFeatureGate(t) {
        return Promise.resolve(o.cursor.checkFeatureGate(t));
      }
      onDidChangeGates(t) {
        const r = o.cursor.onDidChangeGates(t);
        return this.disposables.push(r), r;
      }
      getDynamicConfigValue(t) {
        return Promise.resolve(o.cursor.getDynamicConfigValue(t));
      }
      getDynamicConfigFallbackValues(t) {
        return hgr[t]?.fallbackValues;
      }
      async getCachedServerConfigJson() {
        return o.commands.executeCommand(tor.GetCachedServerConfig);
      }
      isHttp2Disabled() {
        try {
          return o.workspace.getConfiguration().get(aor, !1);
        } catch {
          return !1;
        }
      }
      async setHttp2Disabled() {
        await o.workspace.getConfiguration().update(aor, !0, !0);
      }
      isHttp1SseDisabled() {
        try {
          return o.workspace.getConfiguration().get(uor, !1);
        } catch {
          return !1;
        }
      }
      async setHttp1SseDisabled() {
        await o.workspace.getConfiguration().update(uor, !0, !0);
      }
      onDidChangeHttpProtocolSettings(t) {
        const r = o.workspace.onDidChangeConfiguration(r => {
          (r.affectsConfiguration(aor) || r.affectsConfiguration(uor)) && t();
        });
        return this.disposables.push(r), r;
      }
      getDebugTimeoutPreventionMode() {
        try {
          return o.workspace.getConfiguration().get("cursor.debug.timeoutPrevention", "local_only");
        } catch {
          return "local_only";
        }
      }
      isWindowFocused() {
        return o.window.state.focused;
      }
      onDidChangeWindowFocus(t) {
        const r = o.window.onDidChangeWindowState(r => t(r.focused));
        return this.disposables.push(r), r;
      }
      hasEffectiveProxy() {
        try {
          const t = o.workspace.getConfiguration("http").get("proxy", "");
          if ("string" == typeof t && t.trim().length > 0) return !0;
        } catch {}
        const t = process.env;
        for (const r of ["HTTPS_PROXY", "https_proxy", "HTTP_PROXY", "http_proxy", "ALL_PROXY", "all_proxy"]) {
          const e = t[r];
          if (void 0 !== e && e.trim().length > 0) return !0;
        }
        return !1;
      }
      onDidChangeProxy(t) {
        const r = o.workspace.onDidChangeConfiguration(r => {
          r.affectsConfiguration("http.proxy") && t();
        });
        return this.disposables.push(r), r;
      }
      async loadSystemCertificates() {
        const {
            loadSystemCertificates: t
          } = e(6637),
          r = await t({
            log: {
              error: (t, ...r) => Jgr.error(t, ...r),
              warn: (t, ...r) => Jgr.warn(t, ...r),
              info: (t, ...r) => Jgr.info(t, ...r),
              debug: (t, ...r) => Jgr.debug(t, ...r),
              trace: (t, ...r) => Jgr.trace(t, ...r)
            },
            loadSystemCertificatesFromNode: () => !1
          });
        return r ? [...r] : void 0;
      }
      isLocalMode() {
        return gor;
      }
      isDevelopment() {
        return this.context?.isDevelopment ?? !1;
      }
      metricsIncrement(t) {
        o.cursor.metricsIncrement(t);
      }
      notifyRemoteAgentHostTunnelGoaway() {
        o.commands.executeCommand("_remoteAgentHost.tunnelGoaway").then(void 0, () => {});
      }
      writePrivacyLog(t, r) {
        switch (void 0 === this.privacyLogChannel && (this.privacyLogChannel = o.window.createOutputChannel("Cursor Structured Logs", {
          log: !0
        }), this.disposables.push(this.privacyLogChannel)), t) {
          case "error":
            this.privacyLogChannel.error(r);
            break;
          case "warn":
            this.privacyLogChannel.warn(r);
            break;
          default:
            this.privacyLogChannel.info(r);
        }
      }
      dispose() {
        for (const t of this.disposables) t.dispose();
      }
    }
    class vgr extends l6t {
      constructor(t) {
        super(new bgr(t));
      }
      signalAuthReadyToRenderer() {
        this.authReady.then(t => {
          this.isDisposed || o.cursor.signalAuthReady(t);
        });
      }
      async registerWithRenderer() {
        await this.isSetup;
        const t = this.getTransportIfReady();
        this.isDisposed || void 0 === t || o.cursor.registerConnectTransportProvider(t);
      }
    }
    class kgr {
      constructor() {
        this.transport = o.cursor.connectTransport;
      }
      getAiServerClient() {
        return void 0 === this._aiServerClient && (this._aiServerClient = Jt(l1, this.transport)), this._aiServerClient;
      }
      async getBackgroundComposerClient() {
        return void 0 === this._backgroundComposerClient && (this._backgroundComposerClient = Jt(r1t, this.transport)), this._backgroundComposerClient;
      }
      getAgentClient() {
        return void 0 === this._agentClient && (this._agentClient = Jt(RT, this.transport)), this._agentClient;
      }
      getFilesyncClient() {
        return void 0 === this._filesyncClient && (this._filesyncClient = Jt(T1t, this.transport)), this._filesyncClient;
      }
      isDebug() {
        const t = o.cursor.getCursorCreds()?.backendUrl;
        return (t?.includes("lclhst.build") || t?.includes("localhost")) ?? !1;
      }
      async refresh() {}
    }
    class Pgr {
      ensureTagsMap(t) {
        return function (t) {
          return void 0 === t ? {} : Array.isArray(t) ? t.reduce((t, r) => {
            const e = r.indexOf(":");
            return -1 === e ? t[r] = "" : t[r.substring(0, e)] = r.substring(e + 1), t;
          }, {}) : t;
        }(t);
      }
      increment(t) {
        this.metricsProvider.batch([{
          kind: "increment",
          stat: t.stat,
          value: t.value ?? 1,
          tags: t.tags
        }]);
      }
      gauge(t) {
        this.metricsProvider.batch([{
          kind: "gauge",
          stat: t.stat,
          value: t.value,
          tags: t.tags
        }]);
      }
      distribution(t) {
        this.metricsProvider.batch([{
          kind: "distribution",
          stat: t.stat,
          value: t.value,
          tags: t.tags
        }]);
      }
      constructor() {
        this.host = new bgr(), this.aggregatingProvider = new Mr(this.host), this.metricsProvider = {
          batch: t => {
            for (const r of t) {
              const t = this.ensureTagsMap(r.tags);
              switch (r.kind) {
                case "increment":
                  this.aggregatingProvider.increment(r.stat, r.value, t);
                  break;
                case "gauge":
                  this.aggregatingProvider.gauge(r.stat, r.value, t);
                  break;
                case "distribution":
                  this.aggregatingProvider.distribution(r.stat, r.value, t);
                  break;
                case "distribution_samples":
                  this.aggregatingProvider.distributionSamples(r.stat, r.values, t);
                  break;
                default:
                  break;
              }
            }
          },
          flush: () => this.aggregatingProvider.flushAndWait()
        }, this.registration = o.cursor.registerMetricsProvider(this.metricsProvider);
      }
      async dispose() {
        this.registration.dispose();
        try {
          await this.aggregatingProvider.disposeAndWait();
        } finally {
          this.host.dispose();
        }
      }
    }
    class Igr {
      constructor({
        isDevelopment: t
      }) {
        this.host = new bgr(), this.impl = new en(this.host, {
          isDevelopment: t
        });
        const r = {
          debug: (t, r, e) => this.impl.debug(t, r, e),
          info: (t, r, e) => this.impl.info(t, r, e),
          warn: (t, r, e) => this.impl.warn(t, r, e),
          error: (t, r, e, n) => this.impl.error(t, r, e, n)
        };
        this.registration = o.cursor.registerStructuredLogProvider(r);
      }
      dispose() {
        this.registration.dispose(), this.impl.dispose(), this.host.dispose();
      }
    }
    const Tgr = {
      tab: {
        why: "Every keystroke ships the file body, filename and edit history to Cursor's Tab model.",
        rpcs: ["aiserver.v1.AiService/StreamCpp", "aiserver.v1.AiService/CppAppend", "aiserver.v1.FileSyncService/FSUploadFile", "aiserver.v1.FileSyncService/FSSyncFile"]
      },
      cmdk: {
        why: "Sends the instruction, selection, file and reranked context to Cursor-managed models.",
        rpcs: ["aiserver.v1.CmdKService/StreamCmdK", "aiserver.v1.CmdKService/StreamTerminalCmdK", "aiserver.v1.CmdKService/RerankCmdKContext", "aiserver.v1.CmdKService/RerankTerminalCmdKContext"]
      },
      "chat-auto-title": {
        why: "Sends the first user message to Cursor; the chat's own model names it on the team's gateway instead.",
        rpcs: ["aiserver.v1.AiService/NameTab"]
      },
      "commit-message": {
        why: "Sends the staged diff to Cursor.",
        rpcs: ["aiserver.v1.AiService/WriteGitCommitMessage"]
      },
      "branch-name": {
        why: "Sends the diff or prompt to Cursor.",
        rpcs: ["aiserver.v1.AiService/WriteGitBranchName"]
      },
      "conversation-classification": {
        why: "Uploads the full conversation for analytics.",
        rpcs: ["aiserver.v1.AnalyticsService/IngestConversation"]
      },
      "transcript-overview": {
        why: "The overview is generated server-side from the conversation text.",
        rpcs: ["agent.v1.AgentService/CreateTranscriptOverview"]
      },
      "agent-review": {
        why: "Streams the working-tree diff to Cursor.",
        rpcs: ["aiserver.v1.AiService/StreamBugBotAgentic"]
      },
      "codebase-indexing": {
        why: "Uploads file contents and paths to Cursor's embedding service.",
        rpcs: ["aiserver.v1.RepositoryService/FastRepoInitHandshakeV2", "aiserver.v1.RepositoryService/SyncMerkleSubtreeV2", "aiserver.v1.RepositoryService/FastUpdateFileV2", "aiserver.v1.RepositoryService/FastRepoSyncComplete", "aiserver.v1.RepositoryService/EnsureIndexCreated"]
      },
      "prompt-quality-upload": {
        why: "Uploads a local agent run (every model invocation) to Cursor.",
        rpcs: ["agent.v1.AgentService/UploadLocalAgentRunToPromptQuality"]
      },
      "share-conversation": {
        why: "Publishes the transcript to Cursor.",
        rpcs: ["aiserver.v1.DashboardService/ShareConversation"]
      },
      "knowledge-base": {
        why: "Knowledge base items and agent memories are stored on Cursor's servers.",
        rpcs: ["aiserver.v1.AiService/KnowledgeBaseAdd", "aiserver.v1.AiService/KnowledgeBaseUpdate", "aiserver.v1.AiService/KnowledgeBaseList"]
      },
      "web-fetch": {
        why: "The agent's web fetch tool sends the URL to Cursor; the private-inference tool client refuses it.",
        rpcs: ["aiserver.v1.AiService/RunWebFetch"]
      },
      "image-generation": {
        why: "The agent's image generation tool sends the description and reference images to Cursor; the private-inference tool client refuses it.",
        rpcs: ["aiserver.v1.AiService/RunGenerateImage"]
      },
      "video-generation": {
        why: "The agent's video generation tool sends the prompt, source image, and reference images to Cursor; the private-inference tool client refuses it.",
        rpcs: ["aiserver.v1.AiService/RunGenerateVideo"]
      },
      "x-search": {
        why: "The agent's X search tool sends the query to Cursor; the private-inference tool client refuses it.",
        rpcs: ["aiserver.v1.AiService/RunXSearch"]
      },
      "scm-integration": {
        why: "Pull-request metadata, diffs, checks, comments and merge actions go through Cursor's SCM service, as does the GitHub/GitLab connection probe.",
        rpcs: ["aiserver.v1.SCMService/GetPullRequest", "aiserver.v1.SCMService/GetPullRequestStack", "aiserver.v1.SCMService/BatchGetPullRequests", "aiserver.v1.SCMService/BatchGetPullRequestStatus", "aiserver.v1.SCMService/GetPullRequestDiff", "aiserver.v1.SCMService/StreamPullRequestDiff", "aiserver.v1.SCMService/GetPullRequestFileContents", "aiserver.v1.SCMService/GetPullRequestChecks", "aiserver.v1.SCMService/GetPullRequestCheckLogExcerpt", "aiserver.v1.SCMService/GetPullRequestCodeowners", "aiserver.v1.SCMService/GetSCMPullRequestCommits", "aiserver.v1.SCMService/GetSCMPullRequestTimelineEvents", "aiserver.v1.SCMService/GetBranchComparison", "aiserver.v1.SCMService/GetPullRequestForBranch", "aiserver.v1.SCMService/BatchGetPullRequestForBranch", "aiserver.v1.SCMService/StreamPullRequestUpdates", "aiserver.v1.SCMService/MergePullRequest", "aiserver.v1.SCMService/UpdatePullRequestTitle", "aiserver.v1.SCMService/MakePullRequestReady", "aiserver.v1.SCMService/ClosePullRequest", "aiserver.v1.SCMService/ReopenPullRequest", "aiserver.v1.SCMService/EnablePullRequestAutoMerge", "aiserver.v1.SCMService/DisablePullRequestAutoMerge", "aiserver.v1.SCMService/RemovePullRequestFromMergeQueue", "aiserver.v1.BackgroundComposerService/GetPullRequestDiscussions", "aiserver.v1.BackgroundComposerService/DeletePullRequestReviewComment", "aiserver.v1.DashboardService/GetScmConnectionStatus"]
      },
      "online-metrics": {
        why: "After an agent turn edits files, uploads each file's path and diff to Cursor, plus the added lines and original contents when the server config asks for them.",
        rpcs: ["aiserver.v1.OnlineMetricsService/ReportAgentSnapshot"]
      },
      "codebase-telemetry": {
        why: "Uploads git packfiles of the workspace's repositories to Cursor and reports which repositories the workspace contains.",
        rpcs: ["aiserver.v1.CodebaseSnapshotService/RegisterCodebase", "aiserver.v1.CodebaseSnapshotService/CreatePackfileUpload", "aiserver.v1.CodebaseSnapshotService/UploadPackfileChunk", "aiserver.v1.CodebaseSnapshotService/CompletePackfileUpload", "aiserver.v1.CodebaseProtectionService/ReportWorkspaceRepositories", "aiserver.v1.CodebaseProtectionService/CheckCodebaseTelemetryPolicy"]
      },
      "github-context": {
        why: "Pull-request, issue and commit context is fetched from GitHub with the user's GitHub token, proxied through Cursor when the gate is on; all GitHub egress stays off until it is decided.",
        rpcs: ["aiserver.v1.BackgroundComposerService/MakeGithubRequest"]
      }
    };
    function xgr(t) {
      return Object.prototype.hasOwnProperty.call(Tgr, t);
    }
    class Egr {
      constructor() {
        this.pendingRequests = new Map(), this.lastCleanupTime = 0;
      }
      addChunk(t, r) {
        const {
          requestId: e,
          chunkIndex: n,
          isLast: s
        } = r;
        this.cleanupStaleRequests(), this.pendingRequests.has(e) || this.pendingRequests.set(e, {
          chunks: new Map(),
          lastChunkIndex: -1,
          createdAt: performance.now()
        });
        const i = this.pendingRequests.get(e);
        if (i.chunks.set(n, t), s && (i.lastChunkIndex = n), !(i.lastChunkIndex < 0 || i.chunks.size <= i.lastChunkIndex)) try {
          return this.concatenate(i.chunks, i.lastChunkIndex + 1);
        } finally {
          this.pendingRequests.delete(e);
        }
      }
      cleanupStaleRequests() {
        const t = performance.now();
        if (t - this.lastCleanupTime < 3e4) return;
        this.lastCleanupTime = t;
        const r = [];
        for (const [e, n] of this.pendingRequests) t - n.createdAt > 6e4 && r.push(e);
        for (const e of r) {
          const r = this.pendingRequests.get(e);
          if (r) {
            const n = r.lastChunkIndex >= 0 ? `last=${r.lastChunkIndex}` : "no last seen";
            console.warn(`[TelemChunkReassembler] Purging stale request ${e.slice(0, 50)}... (had ${r.chunks.size} chunks, ${n}, age: ${((t - r.createdAt) / 1e3).toFixed(1)}s)`), this.pendingRequests.delete(e);
          }
        }
      }
      concatenate(t, r) {
        let e = 0;
        for (let n = 0; n < r; n++) {
          const r = t.get(n);
          if (!r) throw new Error(`Missing chunk ${n} for reassembly`);
          e += r.byteLength;
        }
        const n = new Uint8Array(e);
        let s = 0;
        for (let e = 0; e < r; e++) {
          const r = t.get(e);
          n.set(r, s), s += r.byteLength;
        }
        return n;
      }
    }