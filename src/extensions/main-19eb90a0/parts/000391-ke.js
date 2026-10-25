class ke {
        static _isLocalhostUrl(e) {
          try {
            const t = new URL(e);
            return "localhost" === t.hostname || "127.0.0.1" === t.hostname || "::1" === t.hostname || "lclhst.build" === t.hostname || t.hostname.endsWith(".lclhst.build");
          } catch {
            return !1;
          }
        }
        static _resolveAnalyticsUrl(e) {
          try {
            const t = e.getCursorCreds()?.backendUrl;
            if (t && ke._isLocalhostUrl(t)) return t;
          } catch {}
          return "https://api2.cursor.sh";
        }
        static _getActiveInstance() {
          return ke._asyncLocalInstance.getStore() ?? ke._instance;
        }
        static get instance() {
          return ke._getActiveInstance();
        }
        static runWithInstance(e, t) {
          return ke._asyncLocalInstance.run(e, t);
        }
        static debug(e, t, r) {
          ke._getActiveInstance()?._addLog("debug", e, t, r);
        }
        static info(e, t, r) {
          ke._getActiveInstance()?._addLog("info", e, t, r);
        }
        static warn(e, t, r) {
          ke._getActiveInstance()?._addLog("warn", e, t, r);
        }
        static error(e, t, r, n) {
          ke._getActiveInstance()?._addLog("error", e, t, n, r);
        }
        constructor(e, {
          isDevelopment: t,
          registerStaticInstance: r = !0,
          privateInferenceLockdown: n = e.getPrivateInferenceEnablement?.() ?? c
        }) {
          this.buffer = [], this.disposables = [], this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0, this.forceHttp1ForSession = !1, this.hasLoggedUploadFailureDiagnostic = !1, this.analyticsUrl = "https://api2.cursor.sh", this.isDisposed = !1, this.flushThrottleEnabled = !1, this.flushIntervalStartedAt = Date.now(), this.flushThrottleGateGeneration = 0, this.flushRequested = !1, this._host = e, this._isDevelopment = t, this._privateInferenceLockdown = n, this.disposables.push(n.onDidChange(t => {
            if (e.log.info(`[StructuredLogProvider] private inference lockdown ${t}`), a(t)) {
              for (const e of this.buffer) this._writePrivacyLog(e);
              this.buffer = [];
            }
          })), this.analyticsUrl = ke._resolveAnalyticsUrl(e), this.disposables.push(e.onDidChangeCursorCreds(() => {
            const t = ke._resolveAnalyticsUrl(e);
            t !== this.analyticsUrl && (this.analyticsUrl = t, this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0);
          })), this.disposables.push(e.onDidChangeGates(e => {
            (void 0 === e.changedGates || e.changedGates.includes(_e)) && this._refreshFlushThrottleGate();
          })), this._refreshFlushThrottleGate(), this.flushIntervalStartedAt = Date.now(), this._scheduleFlush(), r && (ke._instance = this);
        }
        debug(e, t, r) {
          this._addLog("debug", e, t, r);
        }
        info(e, t, r) {
          this._addLog("info", e, t, r);
        }
        warn(e, t, r) {
          this._addLog("warn", e, t, r);
        }
        error(e, t, r, n) {
          this._addLog("error", e, t, n, r);
        }
        _isGhostMode() {
          return be.has(this._host.getPrivacyModeEnum());
        }
        _writePrivacyLog(e) {
          try {
            const t = JSON.stringify({
              level: e.level,
              key: e.key,
              message: e.message,
              metadata: this._flattenMetadata(e.metadata),
              error: e.error ? {
                name: e.error.name,
                message: e.error.message,
                stack: e.error.stack
              } : void 0
            });
            this._host.writePrivacyLog(e.level, t);
          } catch {}
        }
        _addLog(e, t, r, n, s) {
          if (this.isDisposed) return;
          const o = {
            level: e,
            message: r,
            metadata: n ?? {},
            timestamp: Date.now(),
            error: s,
            key: t
          };
          if (this._isPrivateInferenceLocked()) return void this._writePrivacyLog(o);
          const i = this._isGhostMode();
          i && this._writePrivacyLog(o), i && Se.has(t) || (this.buffer.push(o), this.buffer.length > 200 && this.buffer.shift(), this.buffer.length >= this._getImmediateFlushThreshold() && this._flush());
        }
        _getImmediateFlushThreshold() {
          return this.flushThrottleEnabled ? 150 : 10;
        }
        _getFlushIntervalMs() {
          return this.flushThrottleEnabled ? 6e4 : 3e3;
        }
        _refreshFlushThrottleGate() {
          const e = ++this.flushThrottleGateGeneration;
          this._host.checkFeatureGate(_e).then(t => {
            e === this.flushThrottleGateGeneration && (this.isDisposed || t === this.flushThrottleEnabled || (this.flushThrottleEnabled = t, this._scheduleFlush()));
          }).catch(() => {});
        }
        _scheduleFlush() {
          if (this.isDisposed) return;
          this.flushTimeoutId && clearTimeout(this.flushTimeoutId);
          const e = Date.now() - this.flushIntervalStartedAt,
            t = Math.max(0, this._getFlushIntervalMs() - e);
          this.flushTimeoutId = setTimeout(() => {
            this.flushTimeoutId = void 0, this.isDisposed || (this.flushIntervalStartedAt = Date.now(), this._flush(), void 0 === this.flushTimeoutId && this._scheduleFlush());
          }, t);
        }
        _restartPeriodicFlushInterval() {
          this.isDisposed || (this.flushIntervalStartedAt = Date.now(), this._scheduleFlush());
        }
        _flush() {
          if (this.flushRequested = !0, void 0 !== this.flushPromise) return this.flushPromise;
          const e = this._drainFlushes();
          return this.flushPromise = e, e.then(() => this._onFlushSettled(e), () => this._onFlushSettled(e)), e;
        }
        _onFlushSettled(e) {
          this.flushPromise === e && (this.flushPromise = void 0, this.flushRequested && this._flush());
        }
        async _drainFlushes() {
          for (; this.flushRequested;) this.flushRequested = !1, 0 !== this.buffer.length && (await this._flushOnce(), this.buffer.length > 0 && (this.isDisposed || this.buffer.length >= this._getImmediateFlushThreshold()) && (this.flushRequested = !0));
        }
        async _flushOnce() {
          if (0 === this.buffer.length) return void (this.buffer = []);
          this._restartPeriodicFlushInterval();
          const e = this.buffer;
          if (this.buffer = [], this._isPrivateInferenceLocked()) {
            for (const t of e) this._writePrivacyLog(t);
            return;
          }
          const t = e.map(e => this._convertToProto(e));
          try {
            await this._submitLogs(t);
          } catch (t) {
            if (function (e) {
              return e instanceof ve;
            }(t)) {
              for (const t of e) this._writePrivacyLog(t);
              return;
            }
            if (!this._shouldFallbackToHttp1(t)) return void this._logUploadFailureDiagnosticOnce(t, {
              httpVersion: this.analyticsClientHttpVersion,
              fallbackAttempted: !1
            });
            await this._disableHttp2AfterAlpnFailure(), this._requeueLogsForNextFlush(e);
          }
        }
        _requeueLogsForNextFlush(e) {
          this.buffer = e.concat(this.buffer), this.buffer.length > 200 && this.buffer.splice(0, this.buffer.length - 200);
        }
        _isPrivateInferenceLocked() {
          return a(this._privateInferenceLockdown.state);
        }
        async _submitLogs(e) {
          if (this._isPrivateInferenceLocked()) throw new ve();
          const t = this._getOrCreateAnalyticsClient();
          await t.submitLogs(new ce({
            logs: e
          }));
        }
        _getDesiredHttpVersion() {
          return this.forceHttp1ForSession || this._host.isHttp2Disabled() ? "1.1" : "2";
        }
        _isHttp2AlpnFailure(e) {
          return e instanceof Error && e.message.includes("expected h2 session, but ALPN protocol failed to negotiate");
        }
        _shouldFallbackToHttp1(e) {
          return "2" === this.analyticsClientHttpVersion && this._isHttp2AlpnFailure(e);
        }
        async _disableHttp2AfterAlpnFailure() {
          this.forceHttp1ForSession = !0, this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0;
          try {
            await this._host.setHttp2Disabled();
          } catch {}
        }
        _logUploadFailureDiagnosticOnce(e, t) {
          if (this.hasLoggedUploadFailureDiagnostic) return;
          this.hasLoggedUploadFailureDiagnostic = !0;
          const r = e instanceof Error ? e.message : String(e);
          this._host.log.warn("[StructuredLogProvider] submitLogs failed; structured logs may be unavailable for this session", {
            httpVersion: t.httpVersion ?? "unknown",
            fallbackAttempted: t.fallbackAttempted,
            errorMessage: r
          });
        }
        _getOrCreateAnalyticsClient() {
          const e = this._getDesiredHttpVersion();
          if (void 0 !== this.analyticsClient && this.analyticsClientHttpVersion === e) return this.analyticsClient;
          const t = this._isDevelopment && ke._isLocalhostUrl(this.analyticsUrl),
            r = (0, n.wQ)({
              httpVersion: e,
              baseUrl: this.analyticsUrl,
              interceptors: [e => async t => {
                const r = this._host.getCursorAuthToken();
                return void 0 !== r && t.header.set("Authorization", `Bearer ${r}`), await e(t);
              }, e => async t => (this._host.applyRequestHeaders(t, (0, $.randomUUID)()), await e(t))],
              useBinaryFormat: !0,
              jsonOptions: {
                ignoreUnknownFields: !0
              },
              sendCompression: n.JY,
              acceptCompression: [n.JY],
              ...(t ? {
                nodeOptions: {
                  rejectUnauthorized: !1
                }
              } : {})
            });
          return this.analyticsClient = (0, we.t0)(ge, r), this.analyticsClientHttpVersion = e, this.analyticsClient;
        }
        _convertToProto(e) {
          const t = this._flattenMetadata(e.metadata);
          return this._host.isLocalMode() && (t["client.platform"] = "local_on_prem"), new ae({
            level: this._convertLogLevel(e.level),
            message: e.message,
            metadata: t,
            timestamp: BigInt(e.timestamp),
            errorMessage: e.error?.message,
            errorStack: e.error?.stack,
            key: e.key
          });
        }
        _flattenMetadata(e, t = "", r = new WeakSet()) {
          const n = {};
          for (const [s, o] of Object.entries(e)) {
            if (null == o) continue;
            const e = t ? `${t}.${s}` : s;
            if (o instanceof Date) n[e] = o.toISOString();else if ("object" != typeof o || Array.isArray(o) || o instanceof Error) Array.isArray(o) ? n[e] = JSON.stringify(o) : n[e] = String(o);else {
              if (r.has(o)) {
                n[e] = "[Circular]";
                continue;
              }
              r.add(o), Object.assign(n, this._flattenMetadata(o, e, r));
            }
          }
          return n;
        }
        _convertLogLevel(e) {
          switch (e) {
            case "debug":
              return W.DEBUG;
            case "info":
              return W.INFO;
            case "warn":
              return W.WARN;
            case "error":
              return W.ERROR;
          }
        }
        dispose() {
          ke._instance === this && (ke._instance = void 0), this.isDisposed = !0, this.flushTimeoutId && (clearTimeout(this.flushTimeoutId), this.flushTimeoutId = void 0), this._flush();
          for (const e of this.disposables) e.dispose();
        }
      }
      ke._asyncLocalInstance = new F.AsyncLocalStorage();
      const Ie = new TextDecoder();
      function xe(e) {
        const t = function (e) {
          let t = 0,
            r = 0,
            n = 0;
          const s = new Uint8Array(Math.floor(e.length / 4 * 3)),
            o = e => {
              switch (r) {
                case 3:
                  s[n++] = t | e, r = 0;
                  break;
                case 2:
                  s[n++] = t | e >>> 2, t = e << 6, r = 3;
                  break;
                case 1:
                  s[n++] = t | e >>> 4, t = e << 4, r = 2;
                  break;
                default:
                  t = e << 2, r = 1;
              }
            };
          for (let t = 0; t < e.length; t++) {
            const r = e.charCodeAt(t);
            if (r >= 65 && r <= 90) o(r - 65);else if (r >= 97 && r <= 122) o(r - 97 + 26);else if (r >= 48 && r <= 57) o(r - 48 + 52);else if (43 === r || 45 === r) o(62);else {
              if (47 !== r && 95 !== r) {
                if (61 === r) break;
                throw new SyntaxError(`Unexpected base64 character ${e[t]}`);
              }
              o(63);
            }
          }
          const i = n;
          for (; r > 0;) o(0);
          return s.subarray(0, i);
        }(e.split(".")[1]);
        return JSON.parse(Ie.decode(t));
      }
      var Ee = r(17714),
        Ce = r(43860),
        Te = r(31791),
        Pe = r(50464),
        Ae = r(82537);
      const Je = {
        typeName: "aiserver.v1.ChatService",
        methods: {
          streamUnifiedChat: {
            name: "StreamUnifiedChat",
            I: Pe.w1,
            O: Pe.QX,
            kind: L.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithTools: {
            name: "StreamUnifiedChatWithTools",
            I: Pe.jc,
            O: Pe.pV,
            kind: L.MethodKind.BiDiStreaming
          },
          streamUnifiedChatWithToolsSSE: {
            name: "StreamUnifiedChatWithToolsSSE",
            I: Ae.$r,
            O: Pe.pV,
            kind: L.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsPoll: {
            name: "StreamUnifiedChatWithToolsPoll",
            I: Ae.hD,
            O: Ae.xy,
            kind: L.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsIdempotent: {
            name: "StreamUnifiedChatWithToolsIdempotent",
            I: Pe.Wu,
            O: Pe.gr,
            kind: L.MethodKind.BiDiStreaming
          },
          streamUnifiedChatWithToolsIdempotentSSE: {
            name: "StreamUnifiedChatWithToolsIdempotentSSE",
            I: Ae.$r,
            O: Pe.gr,
            kind: L.MethodKind.ServerStreaming
          },
          streamUnifiedChatWithToolsIdempotentPoll: {
            name: "StreamUnifiedChatWithToolsIdempotentPoll",
            I: Ae.hD,
            O: Ae.xy,
            kind: L.MethodKind.ServerStreaming
          },
          getConversationSummary: {
            name: "GetConversationSummary",
            I: Pe.w1,
            O: Pe.KR,
            kind: L.MethodKind.Unary
          },
          streamSpeculativeSummaries: {
            name: "StreamSpeculativeSummaries",
            I: Pe.w1,
            O: Pe.KR,
            kind: L.MethodKind.ServerStreaming
          },
          warmStreamUnifiedChatWithTools: {
            name: "WarmStreamUnifiedChatWithTools",
            I: Pe.w1,
            O: Pe.oP,
            kind: L.MethodKind.Unary
          },
          getPromptDryRun: {
            name: "GetPromptDryRun",
            I: Pe.w1,
            O: Pe.K4,
            kind: L.MethodKind.Unary
          },
          streamFullFileCmdK: {
            name: "StreamFullFileCmdK",
            I: Pe.w1,
            O: Pe.pV,
            kind: L.MethodKind.ServerStreaming
          },
          warmFullFileCmdK: {
            name: "WarmFullFileCmdK",
            I: Pe.w1,
            O: Pe.oP,
            kind: L.MethodKind.Unary
          },
          convertOALToNAL: {
            name: "ConvertOALToNAL",
            I: Pe.Db,
            O: Pe.xb,
            kind: L.MethodKind.Unary
          }
        }
      };
      Pe.fN, Pe.pV, L.MethodKind.ServerStreaming;
      var Re = r(16496);
      const Be = "aiserver.v1.CmdKService";
      Re.V_, Re.Xo, L.MethodKind.ServerStreaming, Re.bO, Re.Xo, L.MethodKind.ServerStreaming, Re.jm, Re.n9, L.MethodKind.Unary, Re.xu, Re.$2, L.MethodKind.ServerStreaming, Re.NF, Re.Xx, L.MethodKind.Unary, Re.Tv, Re.D, L.MethodKind.ServerStreaming;
      var Me = r(72795),
        qe = r(66637);
      const Oe = {
        typeName: "aiserver.v1.FileSyncService",
        methods: {
          fSUploadFile: {
            name: "FSUploadFile",
            I: qe.uh,
            O: qe.wY,
            kind: L.MethodKind.Unary
          },
          fSSyncFile: {
            name: "FSSyncFile",
            I: qe.Gk,
            O: qe.Yb,
            kind: L.MethodKind.Unary
          },
          fSIsEnabledForUser: {
            name: "FSIsEnabledForUser",
            I: qe.iz,
            O: qe.e9,
            kind: L.MethodKind.Unary
          },
          fSConfig: {
            name: "FSConfig",
            I: qe.vr,
            O: qe.Zt,
            kind: L.MethodKind.Unary
          },
          fSGetFileContents: {
            name: "FSGetFileContents",
            I: qe.h7,
            O: qe.LD,
            kind: L.MethodKind.Unary
          },
          fSGetMultiFileContents: {
            name: "FSGetMultiFileContents",
            I: qe.sR,
            O: qe.Ou,
            kind: L.MethodKind.Unary
          },
          fSInternalSyncFile: {
            name: "FSInternalSyncFile",
            I: qe.Gk,
            O: qe.Yb,
            kind: L.MethodKind.Unary
          },
          fSInternalUploadFile: {
            name: "FSInternalUploadFile",
            I: qe.uh,
            O: qe.wY,
            kind: L.MethodKind.Unary
          },
          fSInternalHealthCheck: {
            name: "FSInternalHealthCheck",
            I: qe.oF,
            O: qe.M5,
            kind: L.MethodKind.Unary
          }
        }
      };
      class De extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return "aiserver.v1.";
        }
      }
      class Ne extends De {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ne, e, t);
        }
        static $() {
          return ["HealthEmptyRequest"];
        }
      }
      class Ue extends De {
        constructor(e) {
          super(), this.payload = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Ue, e, t);
        }
        static $() {
          return ["HealthRequest|1 payload 9|2 simulate_error 8?"];
        }
      }
      class Fe extends De {
        constructor(e) {
          super(), this.payload = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Fe, e, t);
        }
        static $() {
          return ["HealthResponse|1 payload 9"];
        }
      }
      const $e = {
        typeName: "aiserver.v1.HealthService",
        methods: {
          ping: {
            name: "Ping",
            I: Ue,
            O: Fe,
            kind: L.MethodKind.Unary
          },
          unary: {
            name: "Unary",
            I: Ne,
            O: Fe,
            kind: L.MethodKind.Unary
          },
          stream: {
            name: "Stream",
            I: Ue,
            O: Fe,
            kind: L.MethodKind.ServerStreaming
          },
          streamSSE: {
            name: "StreamSSE",
            I: Ue,
            O: Fe,
            kind: L.MethodKind.ServerStreaming
          },
          streamBidi: {
            name: "StreamBidi",
            I: Ue,
            O: Fe,
            kind: L.MethodKind.BiDiStreaming
          },
          streamBidiSSE: {
            name: "StreamBidiSSE",
            I: Ae.$r,
            O: Fe,
            kind: L.MethodKind.ServerStreaming
          },
          streamBidiPoll: {
            name: "StreamBidiPoll",
            I: Ae.hD,
            O: Ae.xy,
            kind: L.MethodKind.ServerStreaming
          }
        }
      };
      var Le = r(4410),
        je = r(5326);
      const Ge = "aiserver.v1.";
      class ze extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return Ge;
        }
      }
      class He extends ze {
        constructor(e) {
          super(), this.id = "", this.method = "", this.data = new Uint8Array(0), this.kind = We.UNSPECIFIED, this.error = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new He().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new He().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new He().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(He, e, t);
        }
        static $() {
          return ["RemoteAgentHostFrame|1 id 9|2 method 9|3 data 12|4 kind #0|5 error 9", We];
        }
      }
      var We = (0, j.QT)(L.proto3, Ge, "RemoteAgentHostFrame.Kind", [[0, "UNSPECIFIED"], [1, "REQUEST"], [2, "RESPONSE"], [3, "ERROR"]], 1);
      var Ke = r(60829);
      const Ve = "aiserver.v1.";
      class Ye extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return Ve;
        }
      }
      var Ze = (0, j.QT)(L.proto3, Ve, "RemoteAgentHostControllerMethod", [[0, "UNSPECIFIED"], [1, "LIST_SESSIONS"], [2, "WATCH_SESSIONS"], [3, "ATTACH_SESSION"], [4, "GET_SESSION_BLOBS"], [5, "SEND_MESSAGE"], [6, "INTERRUPT_TURN"], [7, "CANCEL_QUEUED_TURN"], [8, "CREATE_SESSION"], [9, "RESPOND_TO_INTERACTION"], [10, "LIST_WORKSPACES"], [12, "SEND_ACTION"], [13, "READ_FILE"], [14, "LIST_SKILLS"], [15, "REORDER_QUEUED_TURNS"], [16, "EDIT_QUEUED_TURN"]], 1),
        Qe = (0, j.QT)(L.proto3, Ve, "RemoteAgentHostTargetPresence", [[0, "UNSPECIFIED"], [1, "ONLINE"], [2, "OFFLINE"]], 1),
        Xe = (0, j.QT)(L.proto3, Ve, "RemoteAgentHostControllerPairing", [[0, "UNSPECIFIED"], [1, "PAIRED"], [2, "PENDING"], [3, "UNPAIRED"], [4, "REVOKED"]], 1),
        et = (0, j.QT)(L.proto3, Ve, "RemoteControlV2RegistrationState", [[0, "UNSPECIFIED"], [1, "NOT_ENROLLED"], [2, "ENABLED"], [3, "DISABLED"]], 1),
        tt = (0, j.QT)(L.proto3, Ve, "RemoteControlV2RegistrationReason", [[0, "UNSPECIFIED"], [1, "MANUAL"], [2, "AUTOMATIC"]], 1),
        rt = (L.proto3, (0, j.QT)(L.proto3, Ve, "ControllerTrustStatus", [[0, "UNSPECIFIED"], [1, "PENDING"], [2, "TRUSTED"], [3, "REVOKED"], [4, "REJECTED"], [5, "NONE"]], 1));
      L.proto3, L.proto3;
      class nt extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new nt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new nt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new nt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(nt, e, t);
        }
        static $() {
          return ["GetRemoteControlV2UserSettingsRequest"];
        }
      }
      class st extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new st().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new st().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new st().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(st, e, t);
        }
        static $() {
          return ["GetRemoteControlV2UserSettingsResponse|1 settings #0|2 policy #1", Ke.WH, Ke.WJ];
        }
      }
      class ot extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ot().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ot().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ot().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ot, e, t);
        }
        static $() {
          return ["UpdateRemoteControlV2UserSettingsRequest|1 settings #0", Ke.WH];
        }
      }
      class it extends Ye {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new it().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new it().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new it().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(it, e, t);
        }
        static $() {
          return ["UpdateRemoteControlV2UserSettingsResponse|1 settings #0|2 policy #1", Ke.WH, Ke.WJ];
        }
      }
      class at extends Ye {
        constructor(e) {
          super(), this.targetId = "", this.method = Ze.UNSPECIFIED, this.data = new Uint8Array(0), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new at().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new at().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new at().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(at, e, t);
        }
        static $() {
          return ["CallAgentHostRequest|1 target_id 9|2 method #0|3 data 12", Ze];
        }
      }
      class ct extends Ye {
        constructor(e) {
          super(), this.data = new Uint8Array(0), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ct().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ct().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ct().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ct, e, t);
        }
        static $() {
          return ["CallAgentHostResponse|1 data 12"];
        }
      }
      class lt extends Ye {
        constructor(e) {
          super(), this.targetId = "", this.method = Ze.UNSPECIFIED, this.data = new Uint8Array(0), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new lt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new lt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new lt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(lt, e, t);
        }
        static $() {
          return ["StreamAgentHostRequest|1 target_id 9|2 method #0|3 data 12", Ze];
        }
      }
      class ut extends Ye {
        constructor(e) {
          super(), this.data = new Uint8Array(0), this.keepalive = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ut().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ut().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ut().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ut, e, t);
        }
        static $() {
          return ["StreamAgentHostResponse|1 data 12|2 keepalive 8"];
        }
      }
      class dt extends Ye {
        constructor(e) {
          super(), this.targetId = "", this.displayName = "", this.agentHostVersion = "", this.presence = Qe.UNSPECIFIED, this.enrollmentGeneration = 0, this.controllerPairing = Xe.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new dt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new dt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new dt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(dt, e, t);
        }
        static $() {
          return ["SharedRemoteAgentHostTarget|1 target_id 9|2 display_name 9|3 agent_host_version 9|4 presence #0|5 enrollment_generation 5|6 controller_pairing #1|7 reset_at_ms 3?", Qe, Xe];
        }
      }
      class pt extends Ye {
        constructor(e) {
          super(), this.pageSize = 0, this.pageToken = "", this.controllerThumbprint = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(pt, e, t);
        }
        static $() {
          return ["ListSharedTargetsRequest|1 page_size 5|2 page_token 9|3 controller_thumbprint 9"];
        }
      }
      class mt extends Ye {
        constructor(e) {
          super(), this.targets = [], this.nextPageToken = "", this.recentlyResetTargets = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new mt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new mt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new mt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(mt, e, t);
        }
        static $() {
          return ["ListSharedTargetsResponse|1 targets #0*|2 next_page_token 9|3 recently_reset_targets #0*", dt];
        }
      }
      class ht extends Ye {
        constructor(e) {
          super(), this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ht().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ht().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ht().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ht, e, t);
        }
        static $() {
          return ["RevokeSharedTargetRequest|1 target_id 9|2 expected_enrollment_generation 5?"];
        }
      }
      class ft extends Ye {
        constructor(e) {
          super(), this.affectedGeneration = 0, this.currentGeneration = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ft().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ft().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ft().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ft, e, t);
        }
        static $() {
          return ["RevokeSharedTargetResponse|1 affected_generation 5|2 current_generation 5"];
        }
      }
      class gt extends Ye {
        constructor(e) {
          super(), this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new gt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new gt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new gt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(gt, e, t);
        }
        static $() {
          return ["GetSharedTargetRegistrationStateRequest|1 target_id 9"];
        }
      }
      class yt extends Ye {
        constructor(e) {
          super(), this.state = et.UNSPECIFIED, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new yt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new yt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new yt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(yt, e, t);
        }
        static $() {
          return ["GetSharedTargetRegistrationStateResponse|1 state #0|2 enrollment_generation 5?|3 has_enrollment_history 8?", et];
        }
      }
      class wt extends Ye {
        constructor(e) {
          super(), this.targetId = "", this.displayName = "", this.agentHostVersion = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new wt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new wt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new wt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(wt, e, t);
        }
        static $() {
          return ["EnableSharedTargetRequest|1 target_id 9|2 display_name 9|3 agent_host_version 9|4 registration_reason #0?|5 public_key_jwk 9?", tt];
        }
      }
      class vt extends Ye {
        constructor(e) {
          super(), this.enrollmentGeneration = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new vt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new vt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new vt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(vt, e, t);
        }
        static $() {
          return ["EnableSharedTargetResponse|1 enrollment_generation 5|2 display_name 9?"];
        }
      }
      class _t extends Ye {
        constructor(e) {
          super(), this.publicKeyJwk = "", this.label = "", this.targetId = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new _t().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new _t().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new _t().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(_t, e, t);
        }
        static $() {
          return ["TrustControllerRequest|1 public_key_jwk 9|2 label 9|3 target_id 9"];
        }
      }
      class bt extends Ye {
        constructor(e) {
          super(), this.status = rt.UNSPECIFIED, this.thumbprint = "", this.verificationCode = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new bt().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new bt().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new bt().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(bt, e, t);
        }
        static $() {
          return ["TrustControllerResponse|1 status #0|2 thumbprint 9|3 challenge_id 9?|4 verification_code 9", rt];
        }
      }