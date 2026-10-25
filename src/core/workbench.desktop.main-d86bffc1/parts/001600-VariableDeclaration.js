var Xrh,
  Zrh,
  eXi,
  v3n,
  YLe,
  tXi,
  g7e = W({
    "connectRequestService.js"() {
      "use strict";

      I(), Nhe(), Ct(), we(), Sx(), Mn(), nt(), em(), JQv(), Xrh = 3e4, Zrh = 100, eXi = 12e4, v3n = {
        didSignalAuthReady: "code/cursor/didSignalAuthReady",
        didRegisterConnectTransport: "code/cursor/didRegisterConnectTransport",
        willSendFirstConnectRequest: "code/cursor/willSendFirstConnectRequest",
        didReceiveFirstConnectResponse: "code/cursor/didReceiveFirstConnectResponse"
      }, YLe = Zu("aiConnectRequestService"), tXi = class extends Ee {
        constructor(e) {
          super(), this.structuredLogService = e, this._onDidChangeTransport = this._register(new be()), this.onDidChangeTransport = this._onDidChangeTransport.event, this._provider = new S8(), this._extensionHostProvider = new S8(), this._authReady = new S8(), this._authHasToken = !1, this._transportGeneration = 0, this._sentFirstRequest = !1, this._receivedFirstResponse = !1;
        }
        registerConnectTransportProvider(e) {
          const t = this._markFirstResponse(e);
          return this._extensionHostProvider.set(t), this._setProvider(t);
        }
        registerStartupConnectTransportProvider(e) {
          this._transportGeneration === 0 && this._setProvider(e);
        }
        _setProvider(e) {
          this._transportGeneration === 0 && Vl(v3n.didRegisterConnectTransport), this._provider.set(this._markFirstRequest(QQv(e))), this._transportRegisteredTime = Date.now();
          const t = ++this._transportGeneration;
          return this._liveTransportGeneration = t, this._onDidChangeTransport.fire(), t;
        }
        markTransportUnavailable(e) {
          this._liveTransportGeneration === e && (this._liveTransportGeneration = void 0, this._provider.clear(), this._extensionHostProvider.clear(), this._onDidChangeTransport.fire());
        }
        isTransportLive() {
          return this._liveTransportGeneration !== void 0;
        }
        _markFirstRequest(e) {
          const t = () => {
            this._sentFirstRequest || (this._sentFirstRequest = !0, Vl(v3n.willSendFirstConnectRequest));
          };
          return {
            unary: (n, i, r, s, o, a, c) => (t(), e.unary(n, i, r, s, o, a, c)),
            stream: (n, i, r, s, o, a, c) => (t(), e.stream(n, i, r, s, o, a, c))
          };
        }
        _markFirstResponse(e) {
          const t = () => {
            this._receivedFirstResponse || (this._receivedFirstResponse = !0, Vl(v3n.didReceiveFirstConnectResponse));
          };
          return {
            unary: async (n, i, r, s, o, a, c) => {
              const l = await e.unary(n, i, r, s, o, a, c);
              return t(), l;
            },
            stream: async (n, i, r, s, o, a, c) => {
              const l = await e.stream(n, i, r, s, o, a, c);
              return this._receivedFirstResponse ? l : {
                ...l,
                message: eJv(l.message, t)
              };
            }
          };
        }
        signalAuthReady(e) {
          this._authReadyTime === void 0 && Vl(v3n.didSignalAuthReady), this._authHasToken = e, this._authReady.set(!0), this._authReadyTime = Date.now();
          const t = this._transportRegisteredTime !== void 0 && this._authReadyTime > this._transportRegisteredTime,
            n = {
              isReady: !0,
              hasToken: e,
              raceConditionPrevented: t,
              waitedMs: this._transportRegisteredTime ? this._authReadyTime - this._transportRegisteredTime : void 0
            };
          t && this.structuredLogService.info("auth", "Auth ready signal received - race condition would have been prevented", {
            subkey: "auth_ready_race_prevented",
            hasToken: String(e),
            waitedMs: String(n.waitedMs ?? 0)
          });
        }
        async waitForAuthReady() {
          const e = Date.now();
          try {
            await zg(this._authReady, AbortSignal.timeout(Xrh));
            const t = this._authHasToken,
              n = Date.now() - e;
            return {
              isReady: !0,
              hasToken: t,
              waitedMs: n,
              raceConditionPrevented: n > Zrh
            };
          } catch {
            const t = Date.now() - e;
            return this._authReady.getState().state === "pending" && this.structuredLogService.warn("auth", "Timeout waiting for auth ready signal", {
              subkey: "auth_ready_timeout",
              waitedMs: String(t)
            }), {
              isReady: !1,
              hasToken: !1,
              waitedMs: t
            };
          }
        }
        async transport() {
          try {
            return await zg(this._provider, AbortSignal.timeout(eXi));
          } catch {
            throw this.structuredLogService.warn("transport", "Connect transport did not register within the wait budget", {
              subkey: "connect_transport_wait_timeout",
              waitedMs: String(eXi),
              registrations: String(this._transportGeneration)
            }), new Error("No Connect transport provider registered.");
          }
        }
        async extensionHostTransport() {
          try {
            return await zg(this._extensionHostProvider, AbortSignal.timeout(eXi));
          } catch {
            throw new Error("No extension-host Connect transport registered.");
          }
        }
      }, tXi = re([C(0, Yh)], tXi), un(YLe, tXi, 1, 1);
    }
  }),
  o_o,
  a_o,
  _3n,
  Qrh,
  Jrh,
  c_o,
  fb,
  lT = W({
    "backendClient.js"() {
      "use strict";

      I(), Np(), Brh(), fm(), we(), Na(), em(), g7e(), Tp(), o_o = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e), a_o = e => {
        throw TypeError(e);
      }, _3n = (e, t) => (n, i) => t(n, i, e), Qrh = (e, t, n) => {
        if (t != null) {
          typeof t != "object" && typeof t != "function" && a_o("Object expected");
          var i, r;
          n && (i = t[o_o("asyncDispose")]), i === void 0 && (i = t[o_o("dispose")], n && (r = i)), typeof i != "function" && a_o("Object not disposable"), r && (i = function () {
            try {
              r.call(this);
            } catch (s) {
              return Promise.reject(s);
            }
          }), e.push([n, i, t]);
        } else n && e.push([n]);
        return t;
      }, Jrh = (e, t, n) => {
        var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
            return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
          },
          r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
          s = o => {
            for (; o = e.pop();) try {
              var a = o[1] && o[1].call(o[2]);
              if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
            } catch (c) {
              r(c);
            }
            if (n) throw t;
          };
        return s();
      }, c_o = new FinalizationRegistry(e => e.dispose()), fb = class extends Ee {
        constructor(e, t, n, i, r) {
          super(), this.opts = e, this._reactiveStorageService = t, this._aiConnectRequestService = n, this._structuredLogService = i, this._metricsService = r, this._authWaitedOnce = !1, this.reactiveStorageRoot = this._register(this._reactiveStorageService.createScoped(this));
          const s = new WeakRef(this),
            o = this._aiConnectRequestService.onDidChangeTransport(() => {
              const a = s.deref();
              if (!a) {
                o.dispose();
                return;
              }
              a.server = void 0;
            });
          this._register(o), c_o.register(this, o);
        }
        async get(e) {
          this.server === void 0 && this.createServer(e);
          const t = await this.server;
          if (t === void 0) throw new Error("Invariant violated! server did not get created.");
          return t;
        }
        createServer(e) {
          const t = this.createSingleServer(e);
          this.server = t, t.catch(() => {
            this.server === t && (this.server = void 0);
          });
        }
        async createSingleServer(e) {
          const t = this.opts.service.typeName;
          if (this.opts.waitForAuth !== !1 && !this._authWaitedOnce) {
            let c;
            if (e === void 0) c = await this._aiConnectRequestService.waitForAuthReady();else {
              var i = [];
              try {
                const l = Qrh(i, qv(e.withName("backendClient.waitForAuthReady")));
                l.span.setAttribute("service", t), c = await this._aiConnectRequestService.waitForAuthReady(), l.span.setAttribute("isReady", c.isReady), l.span.setAttribute("hasToken", c.hasToken), l.span.setAttribute("waitedMs", c.waitedMs ?? 0), l.span.setAttribute("raceConditionPrevented", c.raceConditionPrevented ?? !1);
              } catch (l) {
                var r = l,
                  s = !0;
              } finally {
                Jrh(i, r, s);
              }
            }
            this._authWaitedOnce = !0, this._metricsService.distribution({
              stat: "backendClient.authReadyWaitMs",
              value: c.waitedMs ?? 0,
              tags: {
                service: t,
                isReady: c.isReady ? "true" : "false",
                hasToken: c.hasToken ? "true" : "false",
                raceConditionPrevented: c.raceConditionPrevented ? "true" : "false"
              }
            }), c.raceConditionPrevented && this._structuredLogService.info("auth", "BackendClient waited for auth before creating server", {
              subkey: "backend_client_auth_wait",
              service: t,
              waitedMs: String(c.waitedMs ?? 0),
              hasToken: String(c.hasToken)
            }), c.isReady || this._structuredLogService.warn("auth", "BackendClient proceeding without auth ready (timeout or logged out)", {
              subkey: "backend_client_no_auth",
              service: t,
              waitedMs: String(c.waitedMs ?? 0)
            });
          }
          const o = await this._aiConnectRequestService.transport();
          let a = o;
          if (this.opts.headerInjector) {
            const c = this.opts.headerInjector;
            a = {
              unary: async (l, u, h, p, g, f, v) => {
                const b = new Headers(g);
                for (const [y, w] of Object.entries(await c(v?.get(ZYi)))) b.set(y, w);
                return o.unary(l, u, h, p, b, f, v);
              },
              stream: async (l, u, h, p, g, f, v) => {
                const b = new Headers(g);
                for (const [y, w] of Object.entries(await c(v?.get(ZYi)))) b.set(y, w);
                return o.stream(l, u, h, p, Object.fromEntries(b), f, v);
              }
            };
          }
          return NXv(this.opts.service, a);
        }
      }, fb = re([_3n(1, Co), _3n(2, YLe), _3n(3, Yh), _3n(4, yp)], fb);
    }
  }),
  a0t,
  nXi,
  esh,
  tsh,
  nsh,
  ish,
  rsh,
  ssh,
  osh,
  ash,
  l_o,
  csh,
  lsh,
  ush,
  dsh,
  u_o,
  hsh,
  psh,
  d_o,
  msh,
  gsh,
  fsh,
  vsh,
  _sh,
  b3n = W({
    "analytics_pb.js"() {
      "use strict";

      I(), yi(), a0t = S.makeEnum("aiserver.v1.ClientOS", [{
        no: 0,
        name: "CLIENT_OS_UNSPECIFIED"
      }, {
        no: 1,
        name: "CLIENT_OS_WINDOWS"
      }, {
        no: 2,
        name: "CLIENT_OS_MACOS"
      }, {
        no: 3,
        name: "CLIENT_OS_LINUX"
      }, {
        no: 4,
        name: "CLIENT_OS_IOS"
      }, {
        no: 5,
        name: "CLIENT_OS_ANDROID"
      }]), nXi = S.makeEnum("aiserver.v1.ClientLogLevel", [{
        no: 0,
        name: "CLIENT_LOG_LEVEL_UNSPECIFIED",
        localName: "UNSPECIFIED"
      }, {
        no: 1,
        name: "CLIENT_LOG_LEVEL_INFO",
        localName: "INFO"
      }, {
        no: 2,
        name: "CLIENT_LOG_LEVEL_DEBUG",
        localName: "DEBUG"
      }, {
        no: 3,
        name: "CLIENT_LOG_LEVEL_WARN",
        localName: "WARN"
      }, {
        no: 4,
        name: "CLIENT_LOG_LEVEL_ERROR",
        localName: "ERROR"
      }]), esh = S.makeMessageType("aiserver.v1.BootstrapStatsigRequest", () => [{
        no: 1,
        name: "ignore_dev_status",
        kind: "scalar",
        T: 8,
        opt: !0
      }, {
        no: 2,
        name: "operating_system",
        kind: "enum",
        T: S.getEnumType(a0t),
        opt: !0
      }, {
        no: 3,
        name: "device_model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "os_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "form_factor",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "stable_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "client_channel",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 8,
        name: "bundle_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 9,
        name: "mobile_app_store_country",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 10,
        name: "native_build",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 11,
        name: "ota_update_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 12,
        name: "ota_runtime_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 13,
        name: "ota_embedded_launch",
        kind: "scalar",
        T: 8,
        opt: !0
      }]), tsh = S.makeMessageType("aiserver.v1.BootstrapStatsigResponse", () => [{
        no: 1,
        name: "config",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "generated_at_ms",
        kind: "scalar",
        T: 4
      }]), nsh = S.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionRequest", () => [{
        no: 1,
        name: "operating_system",
        kind: "enum",
        T: S.getEnumType(a0t),
        opt: !0
      }]), ish = S.makeMessageType("aiserver.v1.GetFirstWindowStatsigDecisionResponse", () => [{
        no: 1,
        name: "variant",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
      }]), rsh = S.makeMessageType("aiserver.v1.EventData", () => [{
        no: 1,
        name: "string_value",
        kind: "scalar",
        T: 9,
        oneof: "data"
      }, {
        no: 2,
        name: "int_value",
        kind: "scalar",
        T: 3,
        oneof: "data"
      }, {
        no: 3,
        name: "bool_value",
        kind: "scalar",
        T: 8,
        oneof: "data"
      }, {
        no: 4,
        name: "double_value",
        kind: "scalar",
        T: 1,
        oneof: "data"
      }]), ssh = S.makeMessageType("aiserver.v1.AnalyticsEvent", () => [{
        no: 1,
        name: "event_name",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "event_data",
        kind: "map",
        K: 9,
        V: {
          kind: "message",
          T: rsh
        }
      }, {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }]), osh = S.makeMessageType("aiserver.v1.TrackEventsRequest", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: ssh,
        repeated: !0
      }]), ash = S.makeMessageType("aiserver.v1.TrackEventsResponse", []), l_o = S.makeMessageType("aiserver.v1.BatchEvent", () => [{
        no: 1,
        name: "event",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "properties",
        kind: "message",
        T: rd
      }, {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }, {
        no: 4,
        name: "user_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "anonymous_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "message_id",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "context",
        kind: "message",
        T: csh,
        opt: !0
      }]), csh = S.makeMessageType("aiserver.v1.AnalyticsContext", () => [{
        no: 1,
        name: "client",
        kind: "message",
        T: lsh,
        opt: !0
      }]), lsh = S.makeMessageType("aiserver.v1.ClientInfo", () => [{
        no: 1,
        name: "os",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 2,
        name: "arch",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "os_version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "version",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "layout",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), ush = S.makeMessageType("aiserver.v1.BatchRequest", () => [{
        no: 1,
        name: "events",
        kind: "message",
        T: l_o,
        repeated: !0
      }]), dsh = S.makeMessageType("aiserver.v1.BatchResponse", []), u_o = S.makeMessageType("aiserver.v1.ClientLogEntry", () => [{
        no: 1,
        name: "level",
        kind: "enum",
        T: S.getEnumType(nXi)
      }, {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "metadata",
        kind: "map",
        K: 9,
        V: {
          kind: "scalar",
          T: 9
        }
      }, {
        no: 4,
        name: "timestamp",
        kind: "scalar",
        T: 3
      }, {
        no: 5,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "error_stack",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 7,
        name: "key",
        kind: "scalar",
        T: 9
      }]), hsh = S.makeMessageType("aiserver.v1.SubmitLogsRequest", () => [{
        no: 1,
        name: "logs",
        kind: "message",
        T: u_o,
        repeated: !0
      }]), psh = S.makeMessageType("aiserver.v1.SubmitLogsResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "logs_processed",
        kind: "scalar",
        T: 13
      }, {
        no: 4,
        name: "logs_dropped",
        kind: "scalar",
        T: 13
      }]), d_o = S.makeMessageType("aiserver.v1.IngestConversationRequest", () => [{
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "transcript",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "transcript_json",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "mode",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 5,
        name: "model",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 6,
        name: "last_updated_at",
        kind: "scalar",
        T: 3
      }]), msh = S.makeMessageType("aiserver.v1.IngestConversationResponse", () => [{
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
      }, {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 3,
        name: "detailed_summary",
        kind: "scalar",
        T: 9,
        opt: !0
      }, {
        no: 4,
        name: "error_message",
        kind: "scalar",
        T: 9,
        opt: !0
      }]), gsh = S.makeMessageType("aiserver.v1.UploadIssueTraceRequest", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "payload",
        kind: "scalar",
        T: 9
      }, {
        no: 3,
        name: "payload_hash",
        kind: "scalar",
        T: 9
      }]), fsh = S.makeMessageType("aiserver.v1.UploadIssueTraceResponse", () => [{
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "size",
        kind: "scalar",
        T: 3
      }]), vsh = S.makeMessageType("aiserver.v1.DownloadIssueTracesRequest", () => [{
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
      }, {
        no: 2,
        name: "limit",
        kind: "scalar",
        T: 5
      }]), _sh = S.makeMessageType("aiserver.v1.DownloadIssueTracesResponse", () => [{
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
      }, {
        no: 2,
        name: "total_traces",
        kind: "scalar",
        T: 5
      }, {
        no: 3,
        name: "total_bytes",
        kind: "scalar",
        T: 3
      }]);
    }
  }),
  wVt,
  y3n = W({
    "analytics_connectweb.js"() {
      "use strict";

      I(), b3n(), yi(), wVt = {
        typeName: "aiserver.v1.AnalyticsService",
        methods: {
          trackEvents: {
            name: "TrackEvents",
            I: osh,
            O: ash,
            kind: se.Unary
          },
          batch: {
            name: "Batch",
            I: ush,
            O: dsh,
            kind: se.Unary
          },
          bootstrapStatsig: {
            name: "BootstrapStatsig",
            I: esh,
            O: tsh,
            kind: se.Unary
          },
          getFirstWindowStatsigDecision: {
            name: "GetFirstWindowStatsigDecision",
            I: nsh,
            O: ish,
            kind: se.Unary
          },
          submitLogs: {
            name: "SubmitLogs",
            I: hsh,
            O: psh,
            kind: se.Unary
          },
          ingestConversation: {
            name: "IngestConversation",
            I: d_o,
            O: msh,
            kind: se.Unary
          },
          uploadIssueTrace: {
            name: "UploadIssueTrace",
            I: gsh,
            O: fsh,
            kind: se.Unary
          },
          downloadIssueTraces: {
            name: "DownloadIssueTraces",
            I: vsh,
            O: _sh,
            kind: se.Unary
          }
        }
      };
    }
  });
function bsh(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0 && e <= wsh;
}
function tJv(e) {
  if (typeof e != "object" || e === null) return;
  const t = e.identity;
  if (typeof t != "object" || t === null) return;
  const {
    source: n,
    sequence: i
  } = t;
  return n === "installed" && bsh(i) ? i : void 0;
}
function nJv(e, t) {
  return e !== "installed" ? ksh : t;
}
function iJv(e) {
  const t = {};
  return e === void 0 || (e.version !== void 0 && bsh(e.version) && (t[ysh] = String(e.version)), e.generation !== void 0 && (t[Ssh] = e.generation)), t;
}
var ysh,
  Ssh,
  ksh,
  wsh,
  h_o = W({
    "agentHostModuleHeaders.js"() {
      "use strict";

      I(), ysh = "x-cursor-agent-host-module-version", Ssh = "x-cursor-agent-host-module-generation", ksh = 0, wsh = 999999999;
    }
  }),
  p_o,
  Csh,
  XLe,
  mnt,
  Ohe = W({
    "agentHostModuleService.js"() {
      "use strict";

      I(), nt(), p_o = "mixed", Csh = 8, XLe = vn("agentHostModuleService"), mnt = Zu("windowAgentHostModuleService");
    }
  }),
  w8,
  Fhe,
  tH = W({
    "experimentRefreshService.js"() {
      "use strict";

      I(), nt(), Mn(), we(), Ov(), Ct(), Nd(), lT(), y3n(), b3n(), ro(), jr(), wo(), O0(), Tp(), Ks(), qn(), dn(), sf(), Xa(), em(), Ul(), h_o(), Ohe(), w8 = Zu("experimentRefreshService"), Fhe = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c, l, u, h) {
          if (super(), this.environmentService = n, this.authService = i, this.aiServerConfigService = r, this.metricsService = s, this.experimentService = o, this.productService = c, this.structuredLogService = l, this.hostService = u, this.windowAgentHostModuleService = h, this._onDidRefreshStatsigIdentity = this._register(new be()), this.onDidRefreshStatsigIdentity = this._onDidRefreshStatsigIdentity.event, this._refreshing = !1, this._currentRefresh = Promise.resolve(), this._startupRefreshComplete = Promise.resolve(), this._pollLoop = this._register(new on()), this._disposed = !1, this._basePollIntervalMs = Fhe.BASE_POLL_INTERVAL_MS, this._cachedAuthId = void 0, this._authIdentityRevision = 0, this._lastInitializedAuthId = void 0, this._ignoreDevStatus = !1, this._authChangeRefreshComplete = Promise.resolve(), this._isDevUserContext = sy.bindTo(a), this._updateDevUserContext(), n.enableSmokeTestDriver) {
            console.log("[ExperimentRefreshService] Test mode detected (enableSmokeTestDriver) - skipping Statsig network initialization");
            return;
          }
          this.productService.simulateProdOnDev && (!this._isProduction() || this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers === !0) && (this._ignoreDevStatus = !0), this._basePollIntervalMs = this._calculatePollInterval(n);
          const p = performance.now();
          this._backendClient = this._register(e.createInstance(fb, {
            service: wVt,
            headerInjector: async () => {
              const v = this._agentModuleHeaders();
              return this._sentModuleHeaders = JSON.stringify(v), v;
            }
          })), this._backendClient.createServer(), this._startupRefreshComplete = (async () => {
            for (await this._updateCachedAuthId(); !this._disposed && this._refreshing;) await this._currentRefresh.catch(() => {});
            this._disposed || (await this._refreshBootstrapFromServer("startup"));
          })();
          const g = v => {
            this._authChangeRefreshComplete = (async () => {
              for (await this._updateCachedAuthId(); !this._disposed && this._refreshing;) await this._currentRefresh.catch(() => {});
              this._disposed || (await this._refreshBootstrapFromServer("auth_change"));
            })(), this._authChangeRefreshComplete.catch(() => {});
          };
          this.authService.addLoginChangedListener(g), this._register({
            dispose: () => this.authService.removeLoginChangedListener(g)
          }), this._register(this.windowAgentHostModuleService.onDidChange(() => {
            this._moduleHeadersBootstrapped() || (async () => {
              for (; !this._disposed && this._refreshing;) await this._currentRefresh;
              this._disposed || this._moduleHeadersBootstrapped() || (await this._refreshBootstrapFromServer("module_change"));
            })();
          })), this._register(this.aiServerConfigService.onDidRefreshServerConfig(() => {
            this._updateDevUserContext(), this._basePollIntervalMs = this._calculatePollInterval(n), this._pollLoop.value !== void 0 && this._startPolling();
          })), this._register({
            dispose: () => {
              this._disposed = !0;
            }
          }), t.when(2).then(() => {
            this._startPolling();
          });
          const f = performance.now();
          this.metricsService.distribution({
            stat: "experimentRefreshService.blocking_time",
            value: f - p
          });
        }
        _agentModuleHeaders() {
          return iJv(this.windowAgentHostModuleService.target());
        }
        _moduleHeadersBootstrapped() {
          return JSON.stringify(this._agentModuleHeaders()) === this._bootstrappedModuleHeaders;
        }
        async _refreshBootstrapFromServer(e = "poll") {
          if (this._refreshing) return;
          this._refreshing = !0;
          const t = this._doRefreshBootstrapFromServer(e);
          return this._currentRefresh = t, t;
        }
        async _doRefreshBootstrapFromServer(e) {
          const t = performance.now();
          this._lastStatsigRefreshStartMs !== void 0 && this.metricsService.distribution({
            stat: "experimentRefreshService.statsig_refresh_period_ms",
            value: t - this._lastStatsigRefreshStartMs,
            tags: {
              trigger: e
            }
          }), this._lastStatsigRefreshStartMs = t;
          try {
            const n = await this._backendClient?.get();
            if (!n) return;
            const i = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1,
              r = this._isProduction() && !i ? void 0 : this._ignoreDevStatus ? !0 : void 0,
              s = AbortSignal.timeout(300 * 1e3),
              o = this._cachedAuthId,
              a = this._authIdentityRevision,
              c = await n.bootstrapStatsig({
                ignoreDevStatus: r,
                operatingSystem: this._getClientOS()
              }, {
                signal: s
              });
            if (o !== this._cachedAuthId || a !== this._authIdentityRevision) return;
            const l = c.config,
              u = JSON.parse(l);
            let h = u && u.user ? u.user : {};
            o && (h = {
              ...h,
              userID: o
            }), this.experimentService.refreshStatsigConfig(l, h, e), this._lastInitializedAuthId = o, this._bootstrappedModuleHeaders = this._sentModuleHeaders, this._onDidRefreshStatsigIdentity.fire();
            const p = performance.now();
            this.metricsService.distribution({
              stat: "experimentRefreshService.server_refresh_time",
              value: p - t,
              tags: {
                trigger: e
              }
            }), this.metricsService.increment({
              stat: "experimentRefreshService.server_refresh_success",
              tags: {
                trigger: e
              }
            });
          } catch (n) {
            const i = this.experimentService.isInitialized();
            this.metricsService.increment({
              stat: "experimentRefreshService.server_refresh_failure",
              tags: {
                was_initialized: String(i),
                trigger: e
              }
            }), this.structuredLogService.error("experiment_refresh_service", "ExperimentRefreshService: Statsig bootstrap from server failed", n instanceof Error ? n : new Error(String(n)), {
              trigger: e,
              was_initialized: i
            });
          } finally {
            this._refreshing = !1;
          }
        }
        _calculatePollInterval(e) {
          if (!e.isBuilt || e.isExtensionDevelopment) return Fhe.MIN_POLL_INTERVAL_MS;
          const t = this.aiServerConfigService.cachedServerConfig.chatConfig?.clientStatsigPollIntervalMs,
            i = typeof t == "number" && Number.isFinite(t) && t > 0 ? t : Fhe.BASE_POLL_INTERVAL_MS;
          return Math.max(i, Fhe.MIN_POLL_INTERVAL_MS);
        }
        _startPolling() {
          if (this._disposed) return;
          const e = Math.max(this._basePollIntervalMs, Fhe.MIN_POLL_INTERVAL_MS),
            t = Math.max(Fhe.UNFOCUSED_POLL_INTERVAL_MS, e),
            n = new qq(() => this._refreshBootstrapFromServer("poll"), {
              focusedIntervalMs: e,
              unfocusedIntervalMs: t,
              maxIntervalMs: t,
              focus: this.hostService,
              context: rn
            });
          this._pollLoop.value = n, n.start();
        }
        async _updateCachedAuthId() {
          try {
            const e = await this.authService.getAccessToken();
            this._setCachedAuthId(e ? this.authService.getAuthIdFromToken(e) : void 0);
          } catch {
            this._setCachedAuthId(void 0);
          }
        }
        _setCachedAuthId(e) {
          this._cachedAuthId !== e && (this._cachedAuthId = e, this._authIdentityRevision += 1, this._lastInitializedAuthId = void 0, this._onDidRefreshStatsigIdentity.fire());
        }
        setIgnoreDevStatus(e) {
          const t = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (this._isProduction() && !t) {
            console.warn("[ExperimentService] Cannot set ignoreDevStatus in production builds");
            return;
          }
          const n = this._ignoreDevStatus;
          this._ignoreDevStatus = !!e, n !== this._ignoreDevStatus && this._refreshBootstrapFromServer("auth_change");
        }
        getIgnoreDevStatus() {
          const e = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          return this._isProduction() && !e ? !1 : this._ignoreDevStatus;
        }
        async refreshStatsigConfig() {
          const e = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          if (this._isProduction() && !e) {
            console.warn("[ExperimentService] Cannot manually refresh Statsig config in production builds");
            return;
          }
          await this._refreshBootstrapFromServer("poll");
        }
        whenStartupRefreshComplete() {
          return this._startupRefreshComplete.catch(() => {});
        }
        whenAuthChangeRefreshComplete() {
          return this._authChangeRefreshComplete.catch(() => {});
        }
        isInitializedForIdentity(e) {
          return this.environmentService.enableSmokeTestDriver ? e.length > 0 : e.length > 0 && this.experimentService.isInitialized() && this._lastInitializedAuthId === e;
        }
        _isProduction() {
          return this.environmentService.isBuilt && !this.environmentService.isExtensionDevelopment;
        }
        _getClientOS() {
          switch (dp) {
            case Wl.Windows:
              return a0t.CLIENT_OS_WINDOWS;
            case Wl.Macintosh:
              return a0t.CLIENT_OS_MACOS;
            case Wl.Linux:
              return a0t.CLIENT_OS_LINUX;
            default:
              return a0t.CLIENT_OS_UNSPECIFIED;
          }
        }
        _updateDevUserContext() {
          const e = this.aiServerConfigService.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1;
          this._isDevUserContext.set(e);
        }
      }, Fhe.MIN_POLL_INTERVAL_MS = 30 * 1e3, Fhe.BASE_POLL_INTERVAL_MS = 300 * 1e3, Fhe.UNFOCUSED_POLL_INTERVAL_MS = 1800 * 1e3, Fhe = re([C(0, wt), C(1, Ed), C(2, nr), C(3, Xs), C(4, KS), C(5, yp), C(6, zr), C(7, Tn), C(8, Ko), C(9, Yh), C(10, ec), C(11, mnt)], Fhe), un(w8, Fhe, 0, 1);
    }
  });
function S3n(e) {
  return e instanceof m_o;
}
function Tsh(e) {
  try {
    return e.data;
  } catch (t) {
    if (S3n(t)) return;
    throw t;
  }
}
var m_o,
  g_o = W({
    "composerNotLoadedError.js"() {
      "use strict";

      I(), m_o = class extends Error {
        constructor() {
          super("[composer] No loaded composer found"), this.name = "ComposerNotLoadedError";
        }
      };
    }
  });
function rJv(e) {
  if (e != null) return e instanceof Error ? e.name || "Error" : String(e).slice(0, 80);
}
function sJv(e) {
  if (!e || e.length === 0) return;
  let t;
  try {
    t = JSON.stringify(e.length === 1 ? e[0] : e, null, 2);
  } catch {
    t = e.map(n => String(n)).join(", ");
  }
  return t === void 0 && (t = e.map(n => String(n)).join(", ")), t.length > f_o ? oJv(t, f_o) : t;
}
function oJv(e, t) {
  return ` ${e.slice(0, t)}\u2026`.slice(1);
}
function aJv(e) {
  if (e != null) return e instanceof Error ? e.stack || e.message || e.name || "Error" : String(e);
}
function cJv(e, t) {
  const n = new Map();
  return new Proxy(e, {
    get(i, r, s) {
      const o = typeof r == "string" ? n.get(r) : void 0;
      if (o !== void 0) return o;
      const a = Reflect.get(i, r, s);
      if (typeof a != "function" || typeof r != "string" || Psh.has(r)) return a;
      const c = r,
        l = function (...u) {
          if (!CVt.isEnabled()) return a.apply(i, u);
          const h = CVt.begin(c, u, t?.());
          let p;
          try {
            p = a.apply(i, u);
          } catch (g) {
            throw h.settle(!1, g), g;
          }
          return p && typeof p.then == "function" ? p.then(g => (h.settle(!0), g), g => {
            throw h.settle(!1, g), g;
          }) : (h.settle(!0), p);
        };
      return n.set(c, l), l;
    }
  });
}