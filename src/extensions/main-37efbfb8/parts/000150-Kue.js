class Kue {
      constructor(e) {
        this.masterKeyRaw = e;
        const a = Buffer.from(e, "base64url"),
          {
            macKey: n,
            encKey: t
          } = function (e) {
            return {
              macKey: Zre.createHash("sha256").update(e).update(Buffer.from([0])).digest(),
              encKey: Zre.createHash("sha256").update(e).update(Buffer.from([1])).digest()
            };
          }(a);
        this.macKey = n, this.encKey = t;
      }
      exportKey() {
        return this.masterKeyRaw;
      }
      encrypt(e) {
        const a = Zre.createHmac("sha256", this.macKey);
        a.update(e);
        const n = a.digest().subarray(0, 6),
          t = Buffer.concat([n, Buffer.alloc(10)]),
          s = Zre.createCipheriv(Vue, this.encKey, t);
        let o = s.update(function (e) {
          const a = (4 - e.length % 4) % 4;
          return e + "\0".repeat(a);
        }(e), "utf8", "base64url");
        return o += s.final("base64url"), Buffer.concat([n, Buffer.from(o, "base64url")]).toString("base64url");
      }
      decrypt(e) {
        const a = Buffer.from(e, "base64url"),
          n = a.subarray(0, 6),
          t = Buffer.concat([n, Buffer.alloc(10)]),
          s = a.subarray(6).toString("base64url"),
          o = Zre.createDecipheriv(Vue, this.encKey, t);
        let r = o.update(s, "base64url", "utf8");
        return r += o.final("utf8"), r.replace(new RegExp("\0+$"), "");
      }
    }
    class jue {
      exportKey() {
        return "";
      }
      encrypt(e) {
        return e;
      }
      decrypt(e) {
        return e;
      }
    }
    function Yue(e, a) {
      return e.split(Wue).map(e => Wue.test(e) || "" === e ? e : a.encrypt(e)).join("");
    }
    function Jue(e, a) {
      return e.split(Wue).map(e => Wue.test(e) || "" === e ? e : a.decrypt(e)).join("");
    }
    function zue(e, a) {
      return e.split(Hue).map(e => Hue.test(e) || "" === e ? e : "**" === e ? "**" : e.includes("*") ? "*" : a.encrypt(e)).join("");
    }
    function Xue() {
      if (function () {
        try {
          const e = $ue(),
            a = "/home/user/Documents/myfile.txt",
            n = new Kue(e),
            t = Yue(a, n),
            s = Jue(t, n);
          return t !== a && s === a;
        } catch (e) {
          return !1;
        }
      }()) {
        const e = $ue();
        return {
          schemeIdentifier: "aes-256-ctr",
          scheme: new Kue(e),
          key: e
        };
      }
      return {
        schemeIdentifier: "plaintext",
        scheme: new jue(),
        key: ""
      };
    }
    function Que(e, a) {
      return "aes-256-ctr" === e ? new Kue(a) : new jue();
    }
    const Zue = {
      typeName: "aiserver.v1.RepositoryService",
      methods: {
        fastRepoInitHandshake: {
          name: "FastRepoInitHandshake",
          I: dp,
          O: lp,
          kind: Os.Unary
        },
        syncMerkleSubtree: {
          name: "SyncMerkleSubtree",
          I: Sp,
          O: Rp,
          kind: Os.Unary
        },
        fastUpdateFile: {
          name: "FastUpdateFile",
          I: Op,
          O: Dp,
          kind: Os.Unary
        },
        searchRepositoryV2: {
          name: "SearchRepositoryV2",
          I: ec,
          O: sc,
          kind: Os.Unary
        },
        removeRepositoryV2: {
          name: "RemoveRepositoryV2",
          I: Xp,
          O: Qp,
          kind: Os.Unary
        },
        fastRepoInitHandshakeV2: {
          name: "FastRepoInitHandshakeV2",
          I: up,
          O: kp,
          kind: Os.Unary
        },
        syncMerkleSubtreeV2: {
          name: "SyncMerkleSubtreeV2",
          I: Ip,
          O: bp,
          kind: Os.Unary
        },
        fastUpdateFileV2: {
          name: "FastUpdateFileV2",
          I: Fp,
          O: Bp,
          kind: Os.Unary
        },
        fastRepoSyncComplete: {
          name: "FastRepoSyncComplete",
          I: Ep,
          O: yp,
          kind: Os.Unary
        },
        semSearchFast: {
          name: "SemSearchFast",
          I: oc,
          O: mc,
          kind: Os.ServerStreaming
        },
        semSearch: {
          name: "SemSearch",
          I: oc,
          O: mc,
          kind: Os.ServerStreaming
        },
        ensureIndexCreated: {
          name: "EnsureIndexCreated",
          I: rp,
          O: ip,
          kind: Os.Unary
        },
        getHighLevelFolderDescription: {
          name: "GetHighLevelFolderDescription",
          I: tp,
          O: op,
          kind: Os.Unary
        },
        getEmbeddings: {
          name: "GetEmbeddings",
          I: Yp,
          O: Jp,
          kind: Os.Unary
        },
        getUploadLimits: {
          name: "GetUploadLimits",
          I: Vp,
          O: Wp,
          kind: Os.Unary
        },
        getNumFilesToSend: {
          name: "GetNumFilesToSend",
          I: Hp,
          O: $p,
          kind: Os.Unary
        },
        getAvailableChunkingStrategies: {
          name: "GetAvailableChunkingStrategies",
          I: Kp,
          O: jp,
          kind: Os.Unary
        },
        getLineNumberClassifications: {
          name: "GetLineNumberClassifications",
          I: Tc,
          O: _c,
          kind: Os.ServerStreaming
        },
        getCopyStatus: {
          name: "GetCopyStatus",
          I: gc,
          O: kc,
          kind: Os.Unary
        }
      }
    };
    Os.Unary, Os.Unary, Os.Unary, Os.Unary, Os.Unary, Os.Unary;
    function eTe(e, a) {
      if (!(e instanceof oa)) return {
        shouldRetry: !0,
        delayMs: a
      };
      switch (e.code) {
        case na.Canceled:
        case na.InvalidArgument:
        case na.NotFound:
        case na.AlreadyExists:
        case na.PermissionDenied:
        case na.FailedPrecondition:
        case na.Unauthenticated:
        case na.OutOfRange:
        case na.Unimplemented:
          return {
            shouldRetry: !1
          };
        case na.ResourceExhausted:
          return {
            shouldRetry: !0,
            delayMs: Math.max(a, Pue(e) ?? 0)
          };
        default:
          return {
            shouldRetry: !0,
            delayMs: a
          };
      }
    }
    class aTe {
      constructor(e, a, n) {
        this.accessToken = e, this.backendUrl = a, this.globalStatus = n, this.repoClientUsageCount = 0, this.cachedExpirationResult = null, this.disposables = [], this.networkChangeAbortController = new AbortController(), this.lastServerSetHttp2Config = bie.UNSPECIFIED, this.consecutiveReconnectionErrors = 0, this.MAX_CONSECUTIVE_RECONNECTION_ERRORS = 3, this.RECONNECTION_ERROR_PATTERNS = ["NGHTTP2_REFUSED_STREAM"], this._repoClient = this.createRepoClient();
        const t = setInterval(async () => {
          await this.refreshConnectionIfServerSetHttp2ConfigChanged();
        }, 6e5);
        this.disposables.push(new aa.Disposable(() => clearInterval(t)), aa.workspace.onDidChangeConfiguration(e => {
          e.affectsConfiguration(Qe) && this.refreshRepoClient();
        })), this.refreshConnectionIfServerSetHttp2ConfigChanged();
      }
      async getServerSetHttp2Config() {
        try {
          const e = vme.fromJson(await aa.commands.executeCommand($e.GetCachedServerConfig));
          if (void 0 === e) throw new Error("Config is undefined");
          return e?.http2Config;
        } catch (e) {
          return Ln.error("Error getting server config, using proto default config", e), new vme({}).http2Config;
        }
      }
      async refreshConnectionIfServerSetHttp2ConfigChanged() {
        const e = await this.getServerSetHttp2Config();
        e !== this.lastServerSetHttp2Config && (this.lastServerSetHttp2Config = e, this.refreshRepoClient());
      }
      dispose() {
        this.disposables.forEach(e => e.dispose());
      }
      getExpirationTime(e) {
        return 1e3 * xle(e).exp;
      }
      isAlmostExpired(e) {
        if (null === this.cachedExpirationResult || this.cachedExpirationResult.accessToken !== e || this.cachedExpirationResult.cacheExpiration < Date.now()) {
          const a = this.getExpirationTime(e) - 3e5;
          return Date.now() > a ? (this.cachedExpirationResult = null, !0) : (this.cachedExpirationResult = {
            accessToken: e,
            cacheExpiration: a
          }, !1);
        }
        return !1;
      }
      refreshRepoClient() {
        this.repoClientUsageCount = 0, this._repoClient = this.createRepoClient();
      }
      get repoClient() {
        return this.repoClientUsageCount++, this.repoClientUsageCount > 500 && this.refreshRepoClient(), this._repoClient;
      }
      async syncMerkleSubtreeWithRetry(e, a) {
        let n = Math.max(2e3, Math.min(100 * (e.localPartialPaths?.length ?? 0), 1e4));
        for (; n < 12e4;) {
          if (a.aborted) throw new Error("aborted");
          try {
            const t = await this.repoClient.syncMerkleSubtreeV2(e, {
              signal: AbortSignal.any([a, this.networkChangeAbortController.signal]),
              timeoutMs: n
            });
            return this.resetReconnectionErrorCount(), t;
          } catch (e) {
            if (a.aborted) throw e;
            this.handleReconnectionError(e);
            const t = new Promise(e => setTimeout(e, n)),
              s = new Promise((e, n) => {
                const s = () => n(new Error("aborted"));
                a.addEventListener("abort", s, {
                  once: !0
                }), t.finally(() => a.removeEventListener("abort", s));
              });
            await Promise.race([t, s]), n *= 2, Ln.warn(`Retrying sync merkle subtree with timeout ${n}. Error: `, e);
          }
        }
        throw new Error("timeout in sync merkle subtree");
      }
      async deleteFastUpdateFileWithRetry(e, a) {
        let n = 1e4;
        for (; n < 24e4;) {
          if (a.aborted) throw new Error("aborted");
          try {
            const t = await this.repoClient.fastUpdateFileV2(e, {
              signal: AbortSignal.any([a, this.networkChangeAbortController.signal]),
              timeoutMs: n
            });
            return this.resetReconnectionErrorCount(), t;
          } catch (e) {
            if (a.aborted) throw e;
            const t = eTe(e, n);
            if (!t.shouldRetry) throw e;
            if (this.handleReconnectionError(e), await Due(t.delayMs, a), a.aborted) throw new Error("aborted");
            n *= 2, Ln.warn(`Retrying fast update file (delete) after ${t.delayMs}ms with timeout ${n}. Error: `, e);
          }
        }
        throw new Error("timeout in fast update file (delete)");
      }
      async handshakeWithRetry(e, a, n, t, s) {
        const o = {
          ...e,
          localCodebaseRootInfo: void 0,
          doCopy: !1
        };
        t(void 0);
        const r = await this.tryHandshake(o, 2e3, 12e4, a),
          i = r.codebases?.some(e => e.status === gp.EMPTY_WITH_COPY_AVAILABLE);
        if (!i) return r;
        Ln.info("Codebase is empty but similar codebase from within same domain is available"), this.globalStatus.set({
          case: "indexing-init-from-similar-codebase",
          phase: void 0,
          phaseNumber: void 0,
          totalPhases: void 0,
          percentDone: void 0
        });
        const m = r.codebases.find(e => e.status === gp.EMPTY_WITH_COPY_AVAILABLE)?.queryOnlySimilarRepo;
        let d;
        m && m.repository && e.repository && m.queryOnlyRepoAccess && (Ln.info("Setting query only repo info for similar codebase", m.repository.repoName), t({
          repositoryInfo: {
            repoOwner: m.repository.repoOwner,
            repoName: m.repository.repoName,
            preferredEmbeddingModel: m.repository.preferredEmbeddingModel,
            relativeWorkspacePath: e.repository.relativeWorkspacePath
          },
          queryOnlyRepoAccess: m.queryOnlyRepoAccess,
          pathEncryptionKey: void 0
        }));
        try {
          const t = await n(),
            o = {
              ...e,
              localCodebaseRootInfo: t,
              doCopy: !0,
              returnAfterBackgroundCopyStarted: !0
            };
          d = await this.tryHandshake(o, 18e5, 36e5, a);
          let r = d.codebases?.filter(e => e.status === gp.COPY_IN_PROGRESS);
          e: for (const e of r) {
            Ln.info("Waiting for copy to complete", e.codebaseId);
            let n = Date.now();
            const t = 1e3 * (s?.copyStatusCheckPeriodSeconds ?? 1),
              o = 4;
            let r = s?.copyTimeoutSeconds ?? 3600;
            for (0 === r && (r = 3600); Date.now() - n < 1e3 * r;) {
              if (a.aborted) throw new Error("aborted");
              const n = await this.repoClient.getCopyStatus({
                codebaseId: e.codebaseId,
                copyTaskHandle: e.copyTaskHandle
              }, {
                signal: AbortSignal.any([a, this.networkChangeAbortController.signal])
              });
              if (a.aborted) throw new Error("aborted");
              switch (Ln.info("Copy status", e.codebaseId, n), n.phase) {
                case hc.COMPLETED:
                  switch (n.completedStatus) {
                    case fc.UP_TO_DATE:
                      e.status = gp.UP_TO_DATE;
                      continue e;
                    case fc.OUT_OF_SYNC:
                      e.status = gp.OUT_OF_SYNC;
                      continue e;
                    case fc.FAILURE:
                      Ln.warn("Copy failed", e.codebaseId, n.errorMessage), e.status = gp.EMPTY;
                      continue e;
                    default:
                      Ln.warn("Unknown copy completed status; aborting", e.codebaseId, n.completedStatus), e.status = gp.EMPTY;
                      continue e;
                  }
                case hc.COPYING:
                case hc.INITIALIZING:
                  break;
                case hc.CREATING_SEARCH_FILTERS:
                  this.globalStatus.set({
                    case: "indexing-init-from-similar-codebase",
                    phase: "creating search filters",
                    percentDone: n.percentDone,
                    phaseNumber: 1,
                    totalPhases: o
                  });
                  break;
                case hc.COPYING_SEARCH_STATE:
                  this.globalStatus.set({
                    case: "indexing-init-from-similar-codebase",
                    phase: "updating search state",
                    percentDone: n.percentDone,
                    phaseNumber: 2,
                    totalPhases: o
                  });
                  break;
                case hc.COPYING_TREE_STATE:
                  this.globalStatus.set({
                    case: "indexing-init-from-similar-codebase",
                    phase: "updating tree state",
                    percentDone: n.percentDone,
                    phaseNumber: 3,
                    totalPhases: o
                  });
                  break;
                case hc.SYNCING_COPY:
                  this.globalStatus.set({
                    case: "indexing-init-from-similar-codebase",
                    phase: "finalizing remote state",
                    percentDone: n.percentDone,
                    phaseNumber: 4,
                    totalPhases: o
                  });
                  break;
                case hc.UNSPECIFIED:
                  Ln.warn("Unspecified copy phase; aborting", e.codebaseId, n.phase), e.status = gp.EMPTY;
                  continue e;
                default:
                  Ln.warn("Unknown copy phase; ignoring", e.codebaseId, n.phase);
              }
              await Due(t, a);
            }
            Ln.warn("Copy timed out", e.codebaseId), e.status = gp.EMPTY;
          }
        } finally {
          t(void 0);
        }
        return d;
      }
      async tryHandshake(e, a, n, t) {
        let s = a;
        for (; s < n;) {
          if (t.aborted) throw new Error("aborted");
          try {
            const a = performance.now();
            Ln.info("Handshake start"), Ln.debug(`Handshake: ${JSON.stringify(e)}`);
            const n = await this.repoClient.fastRepoInitHandshakeV2(e, {
                signal: AbortSignal.any([t, this.networkChangeAbortController.signal]),
                timeoutMs: s
              }),
              o = performance.now(),
              r = new kp({
                ...n,
                codebases: n.codebases?.map(e => ({
                  codebaseId: e.codebaseId,
                  status: e.status
                }))
              });
            if (Ln.info(`Handshake timing: ${o - a}, response: ${JSON.stringify(r)}`), n.status === hp.FAILURE) throw new Error("FastRepoInitHandshakeResponse_Status.FAILURE in handshakeWithRetry");
            if (n.status === hp.UNSPECIFIED) throw new Error("FastRepoInitHandshakeResponse_Status.UNSPECIFIED in handshakeWithRetry");
            return this.resetReconnectionErrorCount(), n;
          } catch (e) {
            if (t.aborted) throw e;
            this.handleReconnectionError(e), e instanceof oa && e.code === na.FailedPrecondition && this.refreshRepoClient();
            const a = new Promise(e => setTimeout(e, s)),
              n = new Promise((e, n) => {
                const s = () => n(new Error("aborted"));
                t.addEventListener("abort", s, {
                  once: !0
                }), a.finally(() => t.removeEventListener("abort", s));
              });
            await Promise.race([a, n]), s *= 2, Ln.warn(`Retrying handshake with timeout ${s}. Error: `, e);
          }
        }
        throw new Error("timeout in handshake with retry");
      }
      async ensureIndexCreatedWithRetry(e, a) {
        let n = 2e3;
        const t = 12e4;
        for (; n < t;) {
          if (a.aborted) throw new Error("aborted");
          try {
            const t = await this.repoClient.ensureIndexCreated(e, {
              signal: AbortSignal.any([a, this.networkChangeAbortController.signal]),
              timeoutMs: n
            });
            return this.resetReconnectionErrorCount(), t;
          } catch (e) {
            if (a.aborted) throw e;
            if (this.handleReconnectionError(e), 2 * n >= t) throw e;
            const s = new Promise(e => setTimeout(e, n)),
              o = new Promise((e, n) => {
                const t = () => n(new Error("aborted"));
                a.addEventListener("abort", t, {
                  once: !0
                }), s.finally(() => a.removeEventListener("abort", t));
              });
            await Promise.race([s, o]), n *= 2, Ln.warn(`Retrying ensure index created with timeout ${n}. Error: `, e);
          }
        }
        throw new Error("timeout in ensure index created with retry");
      }
      async fastUpdateFileV2(e, a) {
        return this.repoClient.fastUpdateFileV2(e, {
          timeoutMs: 18e4,
          signal: AbortSignal.any([a, this.networkChangeAbortController.signal])
        });
      }
      async fastRepoSyncComplete(e, a) {
        return this.repoClient.fastRepoSyncComplete(e, {
          timeoutMs: 18e4,
          signal: AbortSignal.any([a, this.networkChangeAbortController.signal])
        });
      }
      async getHighLevelFolderDescription(e) {
        return this.repoClient.getHighLevelFolderDescription(e, {
          timeoutMs: 18e4,
          signal: this.networkChangeAbortController.signal
        });
      }
      createRepoClient() {
        Ln.info("Creating Indexing Repo client: ", this.backendUrl);
        const e = (() => {
          if (this.lastServerSetHttp2Config === bie.FORCE_ALL_DISABLED) return !0;
          if (this.lastServerSetHttp2Config === bie.FORCE_ALL_ENABLED) return !1;
          return aa.workspace.getConfiguration().get(Qe, !1);
        })();
        let a = {
            agent: new Sa.Agent({
              keepAlive: !0
            })
          },
          n = this.backendUrl,
          t = "2";
        e && n.includes("repo42.cursor") && (n = n.replace("repo42.cursor", "api2.cursor"), t = "1.1");
        const s = null !== n.match(/(?:[^\/]+\.)?lclhst\.build(?::\d+)?(?:\/|$)/) || null !== n.match(/(?:[^\/]+\.)?localhost(?::\d+)?(?:\/|$)/) ? {
          rejectUnauthorized: !1,
          ALPNProtocols: ["h2"]
        } : {};
        Ln.info(`Creating repo client with backend url: ${n}`);
        const o = Fn({
          httpVersion: t,
          ...("1.1" === t ? a : {}),
          baseUrl: n,
          interceptors: [e => a => aa.tracing.runInSpan(`${Zue.typeName}.${a.method.name}`, () => e(a)), e => async a => {
            if (this.isAlmostExpired(this.accessToken)) {
              await aa.cursor.triggerRefreshCursorAuthToken();
              const e = aa.cursor.getCursorAuthToken();
              e && (this.accessToken = e);
            }
            return a.header.set("Authorization", `Bearer ${this.accessToken}`), await e(a);
          }, e => async a => (aa.cursor.getAllRequestHeadersExceptAccessToken({
            req: a,
            backupRequestId: (0, Zre.randomUUID)()
          }), await e(a)), e => async a => (a.header.set("x-codebase-indexing-enabled", "false"), await e(a))],
          jsonOptions: {
            ignoreUnknownFields: !0
          },
          nodeOptions: {
            ...s
          },
          sendCompression: fa,
          acceptCompression: [fa]
        });
        return Jn(Zue, o);
      }
      handleReconnectionError(e) {
        const a = e?.toString() || "",
          n = this.RECONNECTION_ERROR_PATTERNS.find(e => a.includes(e));
        n && (this.consecutiveReconnectionErrors++, 1 === this.consecutiveReconnectionErrors ? (Ln.warn(`First reconnection error detected (${n}). Full error details:`, e), e?.stack && Ln.warn("Stack trace:", e.stack)) : Ln.warn(`Reconnection error detected (${n}). Consecutive count: ${this.consecutiveReconnectionErrors}`), this.consecutiveReconnectionErrors >= this.MAX_CONSECUTIVE_RECONNECTION_ERRORS && (Ln.warn(`Forcing network reconnect after ${this.consecutiveReconnectionErrors} consecutive reconnection errors`), this.refreshRepoClient(), this.networkChangeAbortController.abort(), this.networkChangeAbortController = new AbortController(), this.consecutiveReconnectionErrors = 0));
      }
      resetReconnectionErrorCount() {
        this.consecutiveReconnectionErrors > 0 && (Ln.debug(`Resetting reconnection error count from ${this.consecutiveReconnectionErrors}`), this.consecutiveReconnectionErrors = 0);
      }
    }
    class nTe {
      constructor(e) {
        this.timePeriodMs = e, this.window = [], this.runningSum = 0;
      }
      incr(e) {
        const a = Date.now();
        this.window.push({
          num: e,
          time: a
        }), this.runningSum += e, this.removeOutdatedValues(a);
      }
      getCurrentValue() {
        return this.removeOutdatedValues(Date.now()), this.runningSum;
      }
      removeOutdatedValues(e) {
        const a = e - this.timePeriodMs,
          n = this.window;
        let t = 0;
        for (; t < n.length && n[t].time < a;) this.runningSum -= n[t].num, t++;
        t > 0 && (this.window = n.slice(t));
      }
    }
    function tTe(e, a, n) {
      const t = e.get(a);
      if (void 0 === t) {
        const t = n();
        return e.set(a, t), t;
      }
      return t;
    }
    const sTe = 10485760;
    async function oTe() {
      await new Promise(e => setTimeout(e, 0));
    }
    function rTe(e, a) {
      return Object.values(e).sort((e, a) => e.fsPath.localeCompare(a.fsPath)).map(e => Yue(e.toString(), a)).join(",");
    }
    function iTe(e) {
      try {
        if (!e.includes("://")) return e;
        const a = new URL(e);
        return (a.username || a.password) && (a.username = "", a.password = ""), a.toString().replace(/\/$/, "");
      } catch {
        return "";
      }
    }
    function mTe(e) {
      const a = new Map(),
        n = e.split(/\r\n|\r|\n/);
      let t = null;
      for (const e of n) {
        const n = e.trim(),
          s = n.match(/^\[remote\s+"([^"]+)"\]$/i);
        if (s) t = s[1] ?? null;else if (n.startsWith("[") && n.endsWith("]")) t = null;else if (null !== t) {
          const e = n.match(/^\s*url\s*=\s*(.+)$/i);
          e && e[1] && a.set(t, e[1].trim());
        }
      }
      return a;
    }
    async function dTe(e) {
      const a = Ile.join(e, ".git");
      try {
        const n = await (0, Nle.stat)(a);
        if (n.isDirectory()) return Ile.join(a, "config");
        if (n.isFile()) {
          const n = (await (0, Nle.readFile)(a, "utf-8")).split(/\r\n|\r|\n/).map(e => e.trim()).find(e => e.startsWith("gitdir:"));
          if (void 0 === n) return null;
          const t = n.replace(/^gitdir:\s*/i, "").trim();
          if (0 === t.length) return null;
          const s = Ile.isAbsolute(t) ? t : Ile.resolve(e, t);
          return Ile.join(s, "config");
        }
      } catch {
        return null;
      }
      return null;
    }
    async function lTe(e) {
      const a = {
        remoteNames: [],
        remoteUrls: []
      };
      for (const n of Object.values(e)) {
        const e = await dTe(n.fsPath);
        if (null !== e) try {
          const n = mTe(await (0, Nle.readFile)(e, "utf-8"));
          for (const [e, t] of n) a.remoteNames.push(e), a.remoteUrls.push(iTe(t));
          if (a.remoteNames.length > 0) {
            Ln.info(`Found ${a.remoteNames.length} git remote(s) in workspace`);
            break;
          }
        } catch {}
      }
      return a;
    }