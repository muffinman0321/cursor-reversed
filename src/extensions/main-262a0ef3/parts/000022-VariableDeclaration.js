const n = {};
  function a(s) {
    const o = n[s];
    if (void 0 !== o) return o.exports;
    const t = n[s] = {
      exports: {}
    };
    return e[s].call(t.exports, t, t.exports, a), t.exports;
  }
  (() => {
    const e = Object.getPrototypeOf ? e => Object.getPrototypeOf(e) : e => e.__proto__;
    let n;
    a.t = function (s, o) {
      if (1 & o && (s = this(s)), 8 & o) return s;
      if ("object" == typeof s && s) {
        if (4 & o && s.__esModule) return s;
        if (16 & o && "function" == typeof s.then) return s;
      }
      const t = Object.create(null);
      a.r(t);
      const r = {};
      n = n || [null, e({}), e([]), e(e)];
      for (var i = 2 & o && s; ("object" == typeof i || "function" == typeof i) && !~n.indexOf(i); i = e(i)) Object.getOwnPropertyNames(i).forEach(e => r[e] = () => s[e]);
      return r.default = () => s, a.d(t, r), t;
    };
  })(), a.d = (e, n) => {
    if (Array.isArray(n)) for (var s = 0; s < n.length;) {
      var o = n[s++],
        t = n[s++];
      a.o(e, o) ? 0 === t && s++ : 0 === t ? Object.defineProperty(e, o, {
        enumerable: !0,
        value: n[s++]
      }) : Object.defineProperty(e, o, {
        enumerable: !0,
        get: t
      });
    } else for (var o in n) a.o(n, o) && !a.o(e, o) && Object.defineProperty(e, o, {
      enumerable: !0,
      get: n[o]
    });
  }, a.o = (e, n) => Object.prototype.hasOwnProperty.call(e, n), a.r = e => {
    Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
      value: "Module"
    }), Object.defineProperty(e, "__esModule", {
      value: !0
    });
  };
  let s = {};
  a.r(s), a.d(s, {
    activate: () => pB,
    deactivate: () => uB
  });
  const o = {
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
  const t = require("vscode");
  class r {
    static init() {
      r.output = t.window.createOutputChannel("Cursor Agent Review", {
        log: !0
      });
    }
    static isTrace() {
      return r.output?.logLevel === t.LogLevel.Trace;
    }
    static error(e, ...n) {
      r.output?.error(e, ...n);
    }
    static warn(e, ...n) {
      r.output?.warn(e, ...n);
    }
    static info(e, ...n) {
      r.output?.info(e, ...n);
    }
    static debug(e, ...n) {
      r.output?.debug(e, ...n);
    }
    static trace(e, ...n) {
      r.output?.trace(e, ...n);
    }
  }
  class i {
    static init() {
      i.output = t.window.createOutputChannel("Cursor-commits debug logs", {
        log: !0
      });
    }
    static error(e, ...n) {
      i.output?.error(e, ...n);
    }
    static warn(e, ...n) {
      i.output?.warn(e, ...n);
    }
    static info(e, ...n) {
      i.output?.info(e, ...n);
    }
    static debug(e, ...n) {
      i.output?.debug(e, ...n);
    }
    static trace(e, ...n) {
      i.output?.trace(e, ...n);
    }
  }
  const m = function () {
    if ("object" == typeof crypto && "function" == typeof crypto.randomUUID) return crypto.randomUUID.bind(crypto);
    let e;
    e = "object" == typeof crypto && "function" == typeof crypto.getRandomValues ? crypto.getRandomValues.bind(crypto) : function (e) {
      for (let n = 0; n < e.length; n++) e[n] = Math.floor(256 * Math.random());
      return e;
    };
    const n = new Uint8Array(16),
      a = [];
    for (let e = 0; e < 256; e++) a.push(e.toString(16).padStart(2, "0"));
    return function () {
      e(n), n[6] = 15 & n[6] | 64, n[8] = 63 & n[8] | 128;
      let s = 0,
        o = "";
      return o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o += "-", o += a[n[s++]], o += a[n[s++]], o += "-", o += a[n[s++]], o += a[n[s++]], o += "-", o += a[n[s++]], o += a[n[s++]], o += "-", o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o += a[n[s++]], o;
    };
  }();
  class l {
    constructor(e, n) {
      this.context = e, this.config = n, this.pending = new Map();
    }
    async ensureWorker() {
      if (this.worker) return this.worker;
      if (!this.context) throw new Error("DiffWorkerManager not initialized");
      const {
          Worker: e
        } = await Promise.resolve().then(a.t.bind(a, 5919, 23)),
        n = t.extensions.getExtension("anysphere.cursor-commits")?.packageJSON?.main || "",
        s = t.Uri.joinPath(this.context.extensionUri, "worker", -1 !== n.indexOf("/dist/") ? "dist" : "out", "main.js").fsPath;
      this.worker = new e(s, {}), this.worker.on("message", e => {
        const n = this.pending.get(e.id);
        n && (this.pending.delete(e.id), e.error ? n.reject(Object.assign(new Error(e.error.message), {
          code: e.error.code,
          stack: e.error.stack
        })) : e.response ? n.resolve(e.response) : n.reject(new Error("Worker sent empty message")));
      });
      const o = e => {
        try {
          for (const [, n] of this.pending) n.reject(e instanceof Error ? e : new Error(String(e)));
        } finally {
          this.pending.clear();
          try {
            this.worker?.terminate();
          } catch (e) {
            i.error("Failed to terminate worker after fatal", e);
          }
          this.worker = void 0;
        }
      };
      return this.worker.on("error", o), this.worker.on("messageerror", o), this.worker.on("exit", e => {
        0 !== e ? o(new Error(`Worker exited with code ${e}`)) : this.worker = void 0;
      }), this.worker;
    }
    armDisposeTimer() {
      this.disposeTimer && clearTimeout(this.disposeTimer), this.disposeTimer = setTimeout(() => {
        try {
          this.worker?.terminate();
        } catch (e) {
          i.error("Failed to terminate worker", e);
        }
        this.worker = void 0;
      }, 60 * this.config.timeoutAfterNoRequestsForMinutes * 1e3);
    }
    async call(e) {
      const n = await this.ensureWorker();
      this.armDisposeTimer();
      const a = m();
      return new Promise((s, o) => {
        this.pending.set(a, {
          resolve: s,
          reject: o
        });
        try {
          n.postMessage({
            id: a,
            request: e
          });
        } catch (e) {
          this.pending.delete(a), o(e);
        }
      });
    }
    dispose() {
      this.disposeTimer && (clearTimeout(this.disposeTimer), this.disposeTimer = void 0);
      try {
        this.worker?.terminate();
      } catch (e) {
        i.error("Failed to terminate worker", e);
      }
      this.worker = void 0, this.pending.clear();
    }
  }
  let d;
  class c {
    constructor(e) {
      if (this.context = e, d) throw new Error("DiffService already initialized");
      d = this, this.workerManager = new l(e, {
        timeoutAfterNoRequestsForMinutes: 5
      });
    }
    async computeLinesDiff(e) {
      const n = await this.workerManager.call({
        kind: "computeLinesDiff",
        request: e
      });
      if ("computeLinesDiff" !== n.kind) throw new Error("Unexpected response kind");
      return n.response;
    }
    dispose() {
      this.workerManager.dispose(), d = void 0;
    }
  }
  var T;
  function p(e) {
    const n = T[e];
    return "string" != typeof n ? e.toString() : n[0].toLowerCase() + n.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
  }
  let u;
  !function (e) {
    e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
  }(T || (T = {}));
  class _ extends Error {
    constructor(e, n = T.Unknown, a, s, o) {
      super(function (e, n) {
        return e.length ? `[${p(n)}] ${e}` : `[${p(n)}]`;
      }(e, n)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = n, this.metadata = new Headers(null != a ? a : {}), this.details = null != s ? s : [], this.cause = o;
    }
    static from(e, n = T.Unknown) {
      return e instanceof _ ? e : e instanceof Error ? "AbortError" == e.name ? new _(e.message, T.Canceled) : new _(e.message, n, void 0, void 0, e) : new _(String(e), n, void 0, void 0, e);
    }
    findDetails(e) {
      const n = "typeName" in e ? {
          findMessage: n => n === e.typeName ? e : void 0
        } : e,
        a = [];
      for (const e of this.details) {
        if ("getType" in e) {
          n.findMessage(e.getType().typeName) && a.push(e);
          continue;
        }
        const s = n.findMessage(e.type);
        if (s) try {
          a.push(s.fromBinary(e.value));
        } catch (e) {}
      }
      return a;
    }
  }
  const k = 4294967295,
    g = k;
  function f(e, n, a = !1) {
    if (n > e) {
      let s = `message size is larger than configured readMaxBytes ${e}`;
      throw a && (s = `message size ${n} is larger than configured readMaxBytes ${e}`), new _(s, T.ResourceExhausted);
    }
  }
  const E = require("zlib"),
    v = require("util");
  function h(e) {
    let n = T.Internal;
    const a = y(e).map(N);
    a.some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || a.some(e => "ERR_STREAM_DESTROYED" == e.code || "ERR_HTTP2_INVALID_STREAM" == e.code || "ECONNRESET" == e.code) ? n = T.Aborted : a.some(e => "ETIMEDOUT" == e.code || "ENOTFOUND" == e.code || "EAI_AGAIN" == e.code || "ECONNREFUSED" == e.code) && (n = T.Unavailable);
    const s = _.from(e, n);
    return s !== e && (s.cause = e), s;
  }
  function y(e) {
    const n = [];
    for (; e instanceof Error && !n.includes(e) && (n.push(e), "cause" in e);) e = e.cause;
    return n;
  }
  function N(e) {
    const n = {};
    return e instanceof Error && ("code" in e && "string" == typeof e.code && (n.code = e.code), "syscall" in e && "string" == typeof e.syscall && (n.syscall = e.syscall)), n;
  }
  var S;
  !function (e) {
    e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR", e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR", e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR", e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT", e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED", e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR", e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM", e[e.CANCEL = 8] = "CANCEL", e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR", e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR", e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM", e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY", e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
  }(S || (S = {}));
  const I = (0, v.promisify)(E.gzip),
    R = (0, v.promisify)(E.gunzip),
    C = (0, v.promisify)(E.brotliCompress),
    O = (0, v.promisify)(E.brotliDecompress),
    M = {
      name: "gzip",
      compress: e => I(e, {}),
      decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : D(R(e, {
        maxOutputLength: n
      }), n)
    },
    b = {
      name: "br",
      compress: e => C(e, {}),
      decompress: (e, n) => 0 == e.length ? Promise.resolve(new Uint8Array(0)) : D(O(e, {
        maxOutputLength: n
      }), n)
    };
  function D(e, n) {
    return e.catch(e => {
      const a = N(e);
      let s = T.Internal,
        o = "decompression failed";
      switch (a.code) {
        case "ERR_BUFFER_TOO_LARGE":
          s = T.ResourceExhausted, o = `message is larger than configured readMaxBytes ${n} after decompression`;
          break;
        case "Z_DATA_ERROR":
        case "ERR_PADDING_2":
          s = T.InvalidArgument;
          break;
        default:
          void 0 !== a.code && a.code.startsWith("ERR__ERROR_FORMAT_") && (s = T.InvalidArgument);
      }
      return Promise.reject(new _(o, s, void 0, void 0, e));
    });
  }
  const P = require("http2"),
    A = require("http"),
    w = require("https");
  function F(e) {
    const n = new Headers();
    for (const [a, s] of Object.entries(e)) if (!a.startsWith(":") && void 0 !== s) if ("string" == typeof s) n.append(a, s);else if ("number" == typeof s) n.append(a, String(s));else for (const e of s) n.append(a, e);
    return n;
  }
  function L(e, n) {
    if (void 0 === e && void 0 === n) return;
    const a = Object.create(null);
    if (void 0 !== n) for (const [e, s] of Object.entries(n)) Array.isArray(s) ? a[e] = s.concat() : void 0 !== s && (a[e] = s);
    if (void 0 !== e) if (Array.isArray(e)) for (const [n, s] of e) U(a, n, s);else if ("forEach" in e) "function" == typeof e.forEach && e.forEach((e, n) => {
      U(a, n, e);
    });else for (const [n, s] of Object.entries(e)) U(a, n, s);
    return a;
  }
  function U(e, n, a) {
    const s = e[n = n.toLowerCase()];
    Array.isArray(s) ? s.push(a) : e[n] = void 0 === s ? a : [s.toString(), a];
  }
  function x(e) {
    if (!e.aborted) return;
    if (void 0 !== e.reason) return e.reason;
    const n = new Error("This operation was aborted");
    return n.name = "AbortError", n;
  }
  class B {
    state() {
      return "ready" == this.s.t ? void 0 !== this.verifying ? "verifying" : this.s.streamCount() > 0 ? "open" : "idle" : this.s.t;
    }
    error() {
      if ("error" == this.s.t) return this.s.reason;
    }
    constructor(e, n, a) {
      var s, o, t, r;
      this.s = {
        t: "closed"
      }, this.shuttingDown = [], this.authority = new URL(e).origin, this.http2SessionOptions = a, this.options = {
        pingIntervalMs: null !== (s = null == n ? void 0 : n.pingIntervalMs) && void 0 !== s ? s : Number.POSITIVE_INFINITY,
        pingTimeoutMs: null !== (o = null == n ? void 0 : n.pingTimeoutMs) && void 0 !== o ? o : 15e3,
        pingIdleConnection: null !== (t = null == n ? void 0 : n.pingIdleConnection) && void 0 !== t && t,
        idleConnectionTimeoutMs: null !== (r = null == n ? void 0 : n.idleConnectionTimeoutMs) && void 0 !== r ? r : 9e5
      };
    }
    async connect() {
      try {
        return (await this.gotoReady()).streamCount() > 0 ? "open" : "idle";
      } catch (e) {
        return "error";
      }
    }
    async request(e, n, a, s) {
      for (;;) {
        const o = await this.gotoReady();
        try {
          const t = o.conn.request(Object.assign(Object.assign({}, a), {
            ":method": e,
            ":path": n
          }), s);
          return o.registerRequest(t), t;
        } catch (e) {
          if (o.conn.closed || o.conn.destroyed) continue;
          throw e;
        }
      }
    }
    notifyResponseByteRead(e) {
      "ready" == this.s.t && this.s.responseByteRead(e);
      for (const n of this.shuttingDown) n.responseByteRead(e);
    }
    abort(e) {
      var n, a, s;
      const o = null != e ? e : new _("connection aborted", T.Canceled);
      null === (a = (n = this.s).abort) || void 0 === a || a.call(n, o);
      for (const e of this.shuttingDown) null === (s = e.abort) || void 0 === s || s.call(e, o);
      this.setState(G(o));
    }
    abortCurrent(e) {
      var n, a;
      const s = this.s;
      if ("ready" === s.t && s.isShuttingDown()) return;
      const o = null != e ? e : new _("connection aborted", T.Canceled);
      null === (a = (n = s).abort) || void 0 === a || a.call(n, o);
    }
    captureSessions() {
      const e = [];
      "function" == typeof this.s.abort && e.push(this.s);
      for (const n of this.shuttingDown) -1 === e.indexOf(n) && e.push(n);
      return e;
    }
    async gotoReady() {
      var e;
      for ("ready" == this.s.t ? this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed ? this.setState(q(this.authority, this.http2SessionOptions)) : this.s.requiresVerify() && (await this.verify(this.s)) : "closed" != this.s.t && "error" != this.s.t || this.setState(q(this.authority, this.http2SessionOptions)); "ready" !== this.s.t;) {
        if ("error" === this.s.t) throw this.s.reason;
        if ("unavailable" === this.s.t) throw new _("expected h2 session, but ALPN protocol failed to negotiate", T.Unavailable, {
          authority: this.authority,
          issuer: null !== (e = this.s.issuer) && void 0 !== e ? e : "unknown"
        });
        "connecting" === this.s.t && (await this.s.conn);
      }
      return this.s;
    }
    setState(e) {
      var n, a;
      if (null === (a = (n = this.s).onExitState) || void 0 === a || a.call(n), "ready" == this.s.t && this.s.isShuttingDown()) {
        const e = this.s;
        this.shuttingDown.push(e), e.onClose = e.onError = () => {
          const n = this.shuttingDown.indexOf(e);
          -1 !== n && this.shuttingDown.splice(n, 1);
        };
      }
      switch (e.t) {
        case "connecting":
          e.conn.then(e => {
            this.setState(function (e, n) {
              var a, s;
              if (function (e) {
                if (e.connecting) throw new _("expected open session, but it is connecting", T.Internal);
                if (e.destroyed) throw new _("expected open session, but it is destroyed", T.Internal);
                if (e.closed) throw new _("expected open session, but it is closed", T.Internal);
              }(e), !0 === e.encrypted && "h2" !== e.alpnProtocol) {
                var o = e.socket,
                  t = null == o ? void 0 : o.getPeerCertificate,
                  r = "function" == typeof t ? null === (s = null === (a = t.call(o)) || void 0 === a ? void 0 : a.issuer) || void 0 === s ? void 0 : s.CN : void 0;
                return e.destroyed || e.destroy(), {
                  t: "unavailable",
                  issuer: r
                };
              }
              e.unref();
              let i,
                m,
                l,
                d = Date.now(),
                c = 0,
                p = !1,
                u = !1,
                k = !1;
              I();
              const g = {
                t: "ready",
                conn: e,
                streamCount: () => c,
                requiresVerify: () => Date.now() - d > n.pingIntervalMs,
                isShuttingDown: () => p,
                onClose: void 0,
                onError: void 0,
                registerRequest(n) {
                  c++, 1 == c && (e.ref(), f(), S()), n.once("response", () => {
                    d = Date.now(), f();
                  }), n.once("close", () => {
                    c--, 0 == c && (e.unref(), f(), I());
                  });
                },
                responseByteRead(n) {
                  n.session === e && (e.closed || e.destroyed || c <= 0 || (d = Date.now(), f()));
                },
                verify: () => (e.ref(), new Promise(a => {
                  let s = !1;
                  const o = n => {
                      s || (s = !0, clearTimeout(r), e.off("error", t), e.off("close", t), n && 0 == c && e.unref(), a(n));
                    },
                    t = () => o(!1);
                  e.on("error", t), e.on("close", t);
                  const r = Y(() => {
                    g.abort(new _("PING timed out", T.Unavailable)), o(!1);
                  }, n.pingTimeoutMs);
                  y(() => o(!0));
                })),
                abort(n) {
                  e.destroyed || (e.once("error", () => {}), e.destroy(n, P.constants.NGHTTP2_CANCEL));
                },
                onExitState() {
                  g.isShuttingDown() || (b(), this.onError = void 0, this.onClose = void 0);
                }
              };
              function f() {
                E(), k || e.destroyed || (c > 0 || n.pingIdleConnection) && (i = Y(v, n.pingIntervalMs));
              }
              function E() {
                clearTimeout(i), clearTimeout(m);
              }
              function v() {
                y(f);
              }
              function y(a) {
                if (clearTimeout(m), !e.destroyed) {
                  m = Y(() => {
                    e.destroy(new _("PING timed out", T.Unavailable), P.constants.NGHTTP2_CANCEL);
                  }, n.pingTimeoutMs);
                  try {
                    N(a);
                  } catch (e) {
                    clearTimeout(m);
                  }
                }
              }
              function N(a) {
                e.ping((s, o) => {
                  clearTimeout(m), null === s && (o > n.pingTimeoutMs ? e.destroy(new _("PING timed out", T.Unavailable), P.constants.NGHTTP2_CANCEL) : (d = Date.now(), a()));
                });
              }
              function S() {
                clearTimeout(l);
              }
              function I() {
                k || e.destroyed || (l = Y(R, n.idleConnectionTimeoutMs));
              }
              function R() {
                e.close(), O();
              }
              function C(a, s, o) {
                p = !0;
                const t = Buffer.from("too_many_pings", "ascii");
                if (a === P.constants.NGHTTP2_ENHANCE_YOUR_CALM && null != o && o.equals(t) && (n.pingIntervalMs = 2 * n.pingIntervalMs, u = !0), a === P.constants.NGHTTP2_NO_ERROR) {
                  const n = parseInt(process.versions.node.split(".")[0], 10);
                  0 == c && n >= 18 && e.destroy(new _("received GOAWAY without any open streams", T.Canceled), P.constants.NGHTTP2_NO_ERROR);
                }
              }
              function O() {
                var e;
                b(), null === (e = g.onClose) || void 0 === e || e.call(g);
              }
              function M(e) {
                var n, a;
                if (b(), u) {
                  const e = new _(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${P.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, T.ResourceExhausted);
                  null === (n = g.onError) || void 0 === n || n.call(g, e);
                } else null === (a = g.onError) || void 0 === a || a.call(g, h(e));
              }
              function b() {
                k = !0, E(), S(), e.off("error", M), e.off("close", O), e.off("goaway", C);
              }
              return e.on("error", M), e.on("close", O), e.on("goaway", C), g;
            }(e, this.options));
          }, e => {
            this.setState(G(e));
          });
          break;
        case "ready":
          e.onClose = () => this.setState({
            t: "closed"
          }), e.onError = e => this.setState(G(e));
      }
      this.s = e;
    }
    verify(e) {
      return void 0 !== this.verifying || (this.verifying = e.verify().then(e => {
        e || this.setState(q(this.authority, this.http2SessionOptions));
      }, e => {
        this.setState(G(e));
      }).finally(() => {
        this.verifying = void 0;
      })), this.verifying;
    }
  }
  function G(e) {
    return e instanceof _ && _.from(e).code == T.Canceled ? {
      t: "closed"
    } : function (e) {
      return {
        t: "error",
        reason: e
      };
    }(e);
  }
  function q(e, n) {
    let a, s;
    const o = new Promise((e, n) => {
        a = e, s = n;
      }),
      t = P.connect(e, n);
    function r() {
      null == a || a(t), m();
    }
    function i(e) {
      null == s || s(h(e)), m();
    }
    function m() {
      t.off("connect", r), t.off("error", i);
    }
    return t.on("connect", r), t.on("error", i), {
      t: "connecting",
      conn: o,
      abort(e) {
        t.destroyed || t.destroy(void 0, P.constants.NGHTTP2_CANCEL), null == s || s(e);
      },
      onExitState() {
        m();
      }
    };
  }
  function Y(e, n) {
    if (!(n > 2147483647)) return setTimeout(e, n).unref();
  }
  function V(e) {
    var n, a;
    if ("1.1" == e.httpVersion) return a = e.nodeOptions, async function (e) {
      const n = W(e.signal);
      return new Promise((s, o) => {
        n.catch(e => {
          o(e);
        }), function (e, n, a, s) {
          let o;
          o = new URL(n).protocol.startsWith("https") ? w.request(n, a) : A.request(n, a), e.catch(e => o.destroy(h(e))), o.flushHeaders(), o.on("error", e.reject), o.on("socket", (function (e) {
            function n() {
              e.off("connect", n), s(o);
            }
            "open" === e.readyState ? s(o) : e.on("connect", n);
          }));
        }(n, e.url, Object.assign(Object.assign({}, a), {
          headers: L(e.header, null == a ? void 0 : a.headers),
          method: e.method
        }), a => {
          H(e, a, n), a.on("response", e => {
            var a;
            e.on("error", n.reject), n.catch(n => e.destroy(h(n)));
            const o = new Headers();
            s({
              status: null !== (a = e.statusCode) && void 0 !== a ? a : 0,
              header: F(e.headers),
              body: J(n, e, o),
              trailer: o
            });
          });
        });
      });
    };
    return function (e) {
      return function (n) {
        const a = W(n.signal),
          s = e(n.url);
        return new Promise((e, o) => {
          a.catch(e => {
            o(e);
          }), function (e, n, a, s, o, t, r) {
            const i = new URL(a);
            if (i.origin !== n.authority) {
              const a = `cannot make a request to ${i.origin}: the http2 session is connected to ${n.authority}`;
              return void e.reject(new _(a, T.Internal));
            }
            n.request(s, i.pathname + i.search, o, {}).then(n => {
              e.catch(e => {
                if (n.closed) return;
                const a = e instanceof _ && e.code == T.Canceled ? S.CANCEL : S.INTERNAL_ERROR;
                return new Promise(e => n.close(a, e));
              }), n.on("error", (function (a) {
                n.writableEnded && y(a).map(N).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || e.reject(a);
              })), n.on("close", (function () {
                const a = function (e) {
                  switch (e) {
                    case S.PROTOCOL_ERROR:
                    case S.INTERNAL_ERROR:
                    case S.FLOW_CONTROL_ERROR:
                    case S.SETTINGS_TIMEOUT:
                    case S.FRAME_SIZE_ERROR:
                    case S.COMPRESSION_ERROR:
                    case S.CONNECT_ERROR:
                      return new _(`http/2 stream closed with error code ${S[e]} (0x${e.toString(16)})`, T.Internal);
                    case S.REFUSED_STREAM:
                      return new _(`http/2 stream closed with error code ${S[e]} (0x${e.toString(16)})`, T.Unavailable);
                    case S.CANCEL:
                      return new _(`http/2 stream closed with error code ${S[e]} (0x${e.toString(16)})`, T.Canceled);
                    case S.ENHANCE_YOUR_CALM:
                      return new _(`http/2 stream closed with error code ${S[e]} (0x${e.toString(16)})`, T.ResourceExhausted);
                    case S.INADEQUATE_SECURITY:
                    case S.HTTP_1_1_REQUIRED:
                      return new _(`http/2 stream closed with error code ${S[e]} (0x${e.toString(16)})`, T.PermissionDenied);
                    case S.STREAM_CLOSED:
                  }
                }(n.rstCode);
                a && e.reject(a);
              })), r(n);
            }, n => {
              e.reject(n);
            });
          }(a, s, n.url, n.method, L(n.header), 0, o => {
            H(n, o, a), o.on("response", n => {
              var t;
              const r = {
                status: null !== (t = n[":status"]) && void 0 !== t ? t : 0,
                header: F(n),
                body: j(a, o, s),
                trailer: K(o)
              };
              e(r);
            });
          });
        });
      };
    }(null !== (n = e.sessionProvider) && void 0 !== n ? n : e => new B(e));
  }
  function J(e, n, a) {
    const s = n[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]: () => ({
        async next() {
          let o;
          try {
            o = await s.next();
          } catch (n) {
            throw e.isRejected() && (await e), n;
          }
          return !0 === o.done && (F(n.trailers).forEach((e, n) => {
            a.set(n, e);
          }), e.resolve(), await e), o;
        },
        throw(n) {
          throw e.reject(n), n;
        }
      })
    };
  }
  function K(e) {
    const n = new Headers();
    return e.on("trailers", e => {
      F(e).forEach((e, a) => {
        n.set(a, e);
      });
    }), n;
  }
  function j(e, n, a) {
    const s = n[Symbol.asyncIterator]();
    return {
      [Symbol.asyncIterator]: () => ({
        async next() {
          let o;
          try {
            o = await s.next();
          } catch (n) {
            throw e.isRejected() && (await e), n;
          }
          return !0 === o.done && (e.resolve(), await e), null == a || a.notifyResponseByteRead(n), o;
        },
        throw(n) {
          throw e.reject(n), n;
        }
      })
    };
  }
  async function H(e, n, a) {
    if (void 0 === e.body) return void (await new Promise(e => n.end(e)));
    const s = e.body[Symbol.asyncIterator]();
    return new Promise(e => {
      !function o() {
        if (a.isRejected()) return;
        s.next().then(t => {
          !0 !== t.done ? n.write(t.value, "binary", (function (e) {
            null != e ? (void 0 !== s.throw && s.throw(h(e)).catch(() => {}), n.writableEnded && y(e).map(N).some(e => "ERR_STREAM_WRITE_AFTER_END" == e.code) || a.reject(e)) : o();
          })) : n.end(e);
        }, e => {
          a.reject(e);
        });
      }();
    });
  }
  function W(e) {
    let n,
      a,
      s = !1,
      o = !1;
    const t = new Promise((e, s) => {
        n = e, a = s;
      }),
      r = {
        resolve() {
          s || o || (s = !0, null == n || n());
        },
        isResolved: () => s,
        reject(e) {
          s || o || (o = !0, null == a || a(h(e)));
        },
        isRejected: () => o,
        async race(e) {
          const n = await Promise.race([e, t]);
          if (void 0 === n && s) throw new _("sentinel completed early", T.Internal);
          return n;
        }
      },
      i = Object.assign(t, r);
    function m() {
      r.reject(x(this));
    }
    return e && (e.aborted ? r.reject(x(e)) : e.addEventListener("abort", m), t.finally(() => e.removeEventListener("abort", m)).catch(() => {})), i;
  }