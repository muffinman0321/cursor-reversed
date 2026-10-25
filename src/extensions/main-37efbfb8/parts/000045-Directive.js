"use strict";

    n.r(t), n.d(t, {
      activate: () => $ke,
      deactivate: () => Kke
    });
    var e = {};
    n.r(e), n.d(e, {
      AbortError: () => Lde,
      FetchError: () => tde,
      Headers: () => vde,
      Request: () => Fde,
      Response: () => bde,
      default: () => Vde
    });
    const a = {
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
    function s(e) {
      return Object.prototype.hasOwnProperty.call(a, e);
    }
    const o = require("@anysphere/file-service");
    require("node:perf_hooks");
    var r, i;
    !function (e) {
      e[e.EventLoopDelayP95Ms = 50] = "EventLoopDelayP95Ms", e[e.EventLoopUtilization = .7] = "EventLoopUtilization";
    }(r || (r = {})), function (e) {
      e[e.SampleIntervalMs = 250] = "SampleIntervalMs", e[e.EventLoopResolutionMs = 20] = "EventLoopResolutionMs";
    }(i || (i = {}));
    const m = require("node:path");
    process.platform;
    require("node:crypto");
    const d = require("node:fs"),
      l = require("node:os");
    require("node:fs/promises");
    n(6613);
    const p = [".local/bin", ".local/share/mise", ".local/share/pnpm", ".nvm", ".volta", ".asdf", ".pyenv", ".rbenv", ".rustup", ".cargo/bin", ".cargo/registry", ".cargo/git"],
      c = ["bin", "sbin", "lib", "opt", "Cellar", "share", "Frameworks", "etc/gitconfig", "etc/openssl@3/cert.pem", "etc/openssl@3/openssl.cnf", "etc/ca-certificates"],
      u = (e, a) => a.flatMap(a => c.map(n => ({
        platform: e,
        scope: "global",
        path: `${a}/${n}`
      }))),
      T = {
        linux: [".cache/node", ".cache/yarn"],
        darwin: [".cache/node", "Library/Caches/Yarn"]
      },
      _ = e => [...p, ...T[e]].map(a => ({
        platform: e,
        scope: "home-dir",
        path: a
      }));
    _("linux"), u("linux", ["/usr/local", "/home/linuxbrew/.linuxbrew"]), _("darwin"), u("darwin", ["/opt/homebrew", "/usr/local"]);
    const g = [{
      type: "workspace",
      pattern: "**/.cursor/*.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/*.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/.workspace-trusted"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/rules"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/rules/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/commands"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/commands/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/worktrees"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/worktrees/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/skills"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/skills/**"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/agents"
    }, {
      type: "workspace",
      pattern: "!**/.cursor/agents/**"
    }, {
      type: "workspace",
      pattern: "**/.claude/*.json"
    }, {
      type: "workspace",
      pattern: "**/.claude/**/*.json"
    }, {
      type: "workspace",
      pattern: "**/.vscode/**"
    }, {
      type: "workspace",
      pattern: "**/.idea/**"
    }, {
      type: "workspace",
      pattern: "**/.venv/"
    }, {
      type: "workspace",
      pattern: "**/venv/"
    }, {
      type: "workspace",
      pattern: "**/*.code-workspace"
    }, {
      type: "workspace",
      pattern: "**/.cursorignore"
    }, {
      type: "workspace",
      pattern: "**/.workspace-trusted"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/cli.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/cli-config.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/mcp.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/mcp-approvals.json"
    }, {
      type: "workspace",
      pattern: "**/.cursor/**/permissions.json"
    }, {
      type: "git",
      pattern: "**/.git/hooks/**"
    }, {
      type: "git",
      pattern: "**/.git/config"
    }, {
      type: "git",
      pattern: "**/.git/config.worktree"
    }, {
      type: "git",
      pattern: "**/.git/info/attributes"
    }, {
      type: "git",
      pattern: "**/.git/commondir"
    }, {
      type: "git",
      pattern: "**/.git/worktrees/*/commondir"
    }, {
      type: "worktree",
      pattern: ".git"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/cert.pem"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/ca-bundle.pem"
    }, {
      type: "absolute",
      pattern: "/private/etc/ssl/cert.pem"
    }, {
      type: "absolute",
      pattern: "/etc/ssl/certs/ca-certificates.crt"
    }, {
      type: "absolute",
      pattern: "/etc/pki/tls/certs/ca-bundle.crt"
    }, {
      type: "absolute",
      pattern: "/etc/pki/ca-trust/extracted/pem/tls-ca-bundle.pem"
    }, {
      type: "home",
      pattern: ".cursor/sandbox-policies"
    }];
    g.filter(e => "git" === e.type).map(e => e.pattern), g.filter(e => "workspace" === e.type && e.pattern.startsWith("!") && !e.pattern.endsWith("/**")).map(e => e.pattern.replace(/^!(\*\*\/)?/, ""));
    new Map();
    "win32" === process.platform || process.platform;
    const k = require("node:child_process");
    function h(e) {
      return "object" == typeof e && null !== e && "getPath" in e && "function" == typeof e.getPath;
    }
    function f(e) {
      return "object" == typeof e && null !== e && ("message" in e || "stack" in e || "name" in e || "cause" in e);
    }
    function v(e, a, n, t, s, o) {
      const r = function (e, a, n, t) {
        if (!a.inlineSerializer) return e;
        try {
          const s = a.inlineSerializer(e, {
            path: n,
            depth: t
          });
          return void 0 === s ? e : s;
        } catch {
          return e;
        }
      }(e, a, o, t);
      if (function (e) {
        return "object" == typeof e && null !== e && "summary" === e.kind && "string" == typeof e.summary;
      }(r)) return n.dim(`<${r.summary}>`);
      if (null === (e = r)) return n.gray("null");
      if (void 0 === e) return n.gray("undefined");
      if ("string" == typeof e) {
        const t = function (e, a) {
          return e.length <= a ? e : `${e.slice(0, a)}...`;
        }(e, a.maxStringLength);
        return n.green(JSON.stringify(t));
      }
      if ("number" == typeof e) return n.yellow(String(e));
      if ("boolean" == typeof e) return n.magenta(String(e));
      if ("bigint" == typeof e) return n.yellow(`${e}n`);
      if ("symbol" == typeof e) return n.cyan(e.toString());
      if ("function" == typeof e) {
        const a = e.name ? ` ${e.name}` : "";
        return n.dim(`[Function${a}]`);
      }
      if (e instanceof Date) {
        const a = Number.isNaN(e.getTime()) ? "Invalid Date" : e.toISOString();
        return n.green(a);
      }
      if (e instanceof RegExp) return n.cyan(e.toString());
      if (f(e)) return E(e, a, n, t, s, o);
      if (Array.isArray(e)) return y(e, a, n, t, s, o);
      if ("undefined" != typeof ArrayBuffer && e instanceof ArrayBuffer) return n.dim(`ArrayBuffer(${e.byteLength})`);
      if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && ArrayBuffer.isView(e)) {
        const a = e,
          t = a.constructor?.name ?? "TypedArray";
        return n.dim(`${t}(${a.byteLength})`);
      }
      return e instanceof Map ? function (e, a, n, t, s, o) {
        if (t >= a.maxDepth) return n.dim(`Map(${e.size})`);
        if (s.has(e)) return n.dim("[Circular]");
        s.add(e);
        const r = Array.from(e.entries()),
          i = Math.min(r.length, a.maxEntries),
          m = r.slice(0, i).map(([e, r]) => {
            const i = v(e, a, n, t + 1, s, o.concat("<key>")),
              m = v(r, a, n, t + 1, s, o.concat(String(e)));
            return `${i} ${n.dim("=>")} ${m}`;
          });
        r.length > i && m.push(n.dim(`... ${r.length - i} more`));
        const d = n.dim(", "),
          l = `${n.dim("Map{")}${m.join(d)}${n.dim("}")}`;
        return s.delete(e), l;
      }(e, a, n, t, s, o) : e instanceof Set ? y(Array.from(e.values()), a, n, t, s, o) : function (e, a, n, t, s, o) {
        if (t >= a.maxDepth) {
          const a = e?.constructor?.name ?? "Object";
          return n.dim(`[${a}]`);
        }
        if (s.has(e)) return n.dim("[Circular]");
        s.add(e);
        const r = Object.entries(e);
        if (0 === r.length) {
          const a = n.dim("{}");
          return s.delete(e), a;
        }
        const i = Math.min(r.length, a.maxEntries),
          m = r.slice(0, i).map(([e, r]) => {
            const i = v(r, a, n, t + 1, s, o.concat(e));
            return `${n.cyan(e)}: ${i}`;
          });
        r.length > i && m.push(n.dim(`... ${r.length - i} more`));
        const d = n.dim(", "),
          l = `${n.dim("{")}${m.join(d)}${n.dim("}")}`;
        return s.delete(e), l;
      }(e, a, n, t, s, o);
    }
    function E(e, a, n, t, s, o) {
      const r = e;
      if (s.has(r)) return n.dim("[Circular]");
      s.add(r);
      const i = "string" == typeof e.name ? e.name : "Error",
        m = "string" == typeof e.message ? e.message : "",
        d = m ? `${i}: ${m}` : i;
      let l = n.red(d);
      if ("cause" in e && void 0 !== e.cause) {
        const r = v(e.cause, a, n, t + 1, s, o.concat("cause"));
        l = `${l} ${n.dim("cause=")}${r}`;
      }
      return s.delete(r), l;
    }
    function y(e, a, n, t, s, o) {
      if (t >= a.maxDepth) return n.dim(`[Array(${e.length})]`);
      if (s.has(e)) return n.dim("[Circular]");
      if (s.add(e), 0 === e.length) {
        const a = n.dim("[]");
        return s.delete(e), a;
      }
      const r = Math.min(e.length, a.maxArrayLength),
        i = e.slice(0, r).map((e, r) => v(e, a, n, t + 1, s, o.concat(r)));
      e.length > r && i.push(n.dim(`... ${e.length - r} more`));
      const m = n.dim(", "),
        d = `${n.dim("[")}${i.join(m)}${n.dim("]")}`;
      return s.delete(e), d;
    }
    let S = function (e = {}) {
      const a = function (e) {
          return {
            indent: " ".repeat(e.indent ?? 2),
            maxDepth: e.maxDepth ?? 6,
            maxEntries: e.maxEntries ?? 50,
            maxArrayLength: e.maxArrayLength ?? 40,
            maxStringLength: e.maxStringLength ?? 200,
            includeTimestamp: e.includeTimestamp ?? !0,
            includeContextPath: e.includeContextPath ?? !0,
            inlineSerializer: e.inlineSerializer
          };
        }(e),
        n = function (e) {
          const a = a => n => e ? `[${a.join(";")}m${n}[0m` : n,
            n = a([2]),
            t = a([90]),
            s = a([31]),
            o = a([32]),
            r = a([33]),
            i = a([34]),
            m = a([35]),
            d = a([36]),
            l = a([1]),
            p = a([1, 31]);
          return {
            dim: n,
            gray: t,
            red: s,
            green: o,
            yellow: r,
            blue: i,
            magenta: m,
            cyan: d,
            bold: l,
            level: (e, a) => {
              switch (e) {
                case "debug":
                  return m(a);
                case "info":
                  return i(a);
                case "warn":
                  return r(a);
                case "error":
                  return p(a);
                default:
                  return e;
              }
            }
          };
        }(function (e) {
          if ("boolean" == typeof e) return e;
          if ("undefined" == typeof process) return !1;
          const a = process.env ?? {};
          if ("NO_COLOR" in a) return !1;
          if ("dumb" === a.TERM) return !1;
          const n = a.FORCE_COLOR;
          return "1" === n || "true" === n || "0" !== n && Boolean(process.stdout?.isTTY);
        }(e.useColors)),
        t = e.console ?? console;
      return {
        log: (e, s) => {
          const o = [];
          a.includeTimestamp && o.push(n.dim(s.timestamp.toISOString().slice(11, 23)));
          const r = s.level.toUpperCase().padEnd(5);
          o.push(n.level(s.level, r));
          const i = "error" === s.level ? n.bold(s.message) : s.message;
          if (o.push(i), a.includeContextPath && h(s.context)) {
            const e = s.context.getPath();
            e.length > 0 && o.push(n.dim(`ctx=${e.join("/")}`));
          }
          const m = new WeakSet();
          if (!h(s.context) && s.context && Object.keys(s.context).length > 0) {
            const e = v(s.context, a, n, 0, m, ["context"]);
            o.push(`${n.dim("context=")}${e}`);
          }
          if (s.metadata && Object.keys(s.metadata).length > 0) {
            const e = v(s.metadata, a, n, 0, m, ["metadata"]);
            o.push(`${n.dim("meta=")}${e}`);
          }
          const d = [o.join(" ")];
          if (void 0 !== s.error) {
            const e = f(s.error) ? E(s.error, a, n, 0, m, ["error"]) : v(s.error, a, n, 0, m, ["error"]);
            if (d[0] = `${d[0]} ${n.dim("error=")}${e}`, f(s.error) && "string" == typeof s.error.stack) {
              const e = s.error.stack.split("\n").slice(1);
              for (const t of e) {
                const e = t.trim();
                e && d.push(`${a.indent}${n.dim(e)}`);
              }
            }
          }
          const l = d.join("\n");
          switch (s.level) {
            case "debug":
            case "info":
              t.log(l);
              break;
            case "warn":
              t.warn(l);
              break;
            case "error":
              t.error(l);
              break;
            default:
              {
                const e = s.level;
                throw new Error(`Unhandled log level: ${e}`);
              }
          }
        }
      };
    }();
    const R = {
      log: (e, a) => S.log(e, a)
    };
    const N = {
      symbol: Symbol("loggerBackend"),
      defaultValue: R
    };
    new WeakMap();
    process.platform, process.platform, function (e) {
      function a(a, n) {
        const t = new Date(),
          s = function (e) {
            return e.get(N);
          }(a);
        s.log(a, {
          ...n,
          timestamp: t,
          logger: e
        });
      }
    }("shell-exec:sandbox");
    Error;
    process.platform;
    require("node:stream");
    var C;
    !function (e) {
      e.Zsh = "zsh", e.ZshLight = "zsh-light", e.Bash = "bash", e.PowerShell = "powershell", e.Naive = "naive";
    }(C || (C = {}));
    "function" == typeof SuppressedError && SuppressedError;
    "function" == typeof SuppressedError && SuppressedError;
    "function" == typeof SuppressedError && SuppressedError;
    "function" == typeof SuppressedError && SuppressedError;
    "function" == typeof SuppressedError && SuppressedError;
    "function" == typeof SuppressedError && SuppressedError;
    var I,
      b,
      w,
      A,
      O,
      M,
      P,
      D,
      U,
      F,
      L,
      x,
      G,
      B,
      q,
      V,
      W,
      H,
      $,
      K,
      j,
      Y,
      J,
      z,
      X,
      Q,
      Z,
      ee,
      ae,
      ne,
      te,
      se,
      oe,
      re,
      ie,
      me,
      de,
      le,
      pe,
      ce,
      ue,
      Te,
      _e,
      ge,
      ke,
      he,
      fe,
      ve,
      Ee,
      ye = function (e, a, n, t, s) {
        if ("m" === t) throw new TypeError("Private method is not writable");
        if ("a" === t && !s) throw new TypeError("Private accessor was defined without a setter");
        if ("function" == typeof a ? e !== a || !s : !a.has(e)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
        return "a" === t ? s.call(e, n) : s ? s.value = n : a.set(e, n), n;
      },
      Se = function (e, a, n, t) {
        if ("a" === n && !t) throw new TypeError("Private accessor was defined without a getter");
        if ("function" == typeof a ? e !== a || !t : !a.has(e)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
        return "m" === n ? t : "a" === n ? t.call(e) : t ? t.value : a.get(e);
      };
    const Re = "object" == typeof performance && performance && "function" == typeof performance.now ? performance : Date,
      Ne = new Set(),
      Ce = "object" == typeof process && process ? process : {},
      Ie = (e, a, n, t) => {
        "function" == typeof Ce.emitWarning ? Ce.emitWarning(e, a, n, t) : console.error(`[${n}] ${a}: ${e}`);
      };
    let be = globalThis.AbortController,
      we = globalThis.AbortSignal;
    if (void 0 === be) {
      we = class {
        constructor() {
          this._onabort = [], this.aborted = !1;
        }
        addEventListener(e, a) {
          this._onabort.push(a);
        }
      }, be = class {
        constructor() {
          this.signal = new we(), a();
        }
        abort(e) {
          if (!this.signal.aborted) {
            this.signal.reason = e, this.signal.aborted = !0;
            for (const a of this.signal._onabort) a(e);
            this.signal.onabort?.(e);
          }
        }
      };
      let e = "1" !== Ce.env?.LRU_CACHE_IGNORE_AC_WARNING;
      const a = () => {
        e && (e = !1, Ie("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", a));
      };
    }
    Symbol("type");
    const Ae = e => e && e === Math.floor(e) && e > 0 && Number.isFinite(e),
      Oe = e => Ae(e) ? e <= 256 ? Uint8Array : e <= 65536 ? Uint16Array : e <= 2 ** 32 ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? Me : null : null;
    class Me extends Array {
      constructor(e) {
        super(e), this.fill(0);
      }
    }
    class Pe {
      static create(e) {
        const a = Oe(e);
        if (!a) return [];
        ye(I, I, !0, "f", b);
        const n = new I(e, a);
        return ye(I, I, !1, "f", b), n;
      }
      constructor(e, a) {
        if (!Se(I, I, "f", b)) throw new TypeError("instantiate Stack using Stack.create(n)");
        this.heap = new a(e), this.length = 0;
      }
      push(e) {
        this.heap[this.length++] = e;
      }
      pop() {
        return this.heap[--this.length];
      }
    }
    I = Pe, b = {
      value: !1
    };