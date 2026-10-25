class A {
        constructor(e = {}) {
          this.lockdownSources = [], this.lockdownSubscriptions = [], this.cursorBackendUrlProviders = [], this.allowedHosts = new Set(), this.logs = [], this.refusalListeners = [], this.loggedRefusals = new Set(), this.allowLoopback = e.allowLoopback ?? !0;
          const t = e.env ?? process.env;
          for (const e of (t.CURSOR_PRIVATE_INFERENCE_ALLOW_HOSTS ?? "").split(",")) this.allowHost(e);
          this.contribute(e);
        }
        contribute(e) {
          void 0 === e.enablement || this.lockdownSources.includes(e.enablement) || (this.lockdownSources.push(e.enablement), this.lockdownSubscriptions.push(e.enablement.onDidChange(() => this.logStateIfChanged())), this.logStateIfChanged()), void 0 !== e.cursorBackendUrls && this.cursorBackendUrlProviders.push(e.cursorBackendUrls);
          for (const t of e.optionalHosts ?? []) this.allowHost(t);
          void 0 === e.log || this.logs.includes(e.log) || this.logs.push(e.log), void 0 !== e.onRefused && this.refusalListeners.push(e.onRefused);
        }
        get lockdownState() {
          return function (e) {
            let t = "disabled";
            for (const r of e) B[r] > B[t] && (t = r);
            return t;
          }(this.lockdownSources.map(e => e.state));
        }
        isActive() {
          return a(this.lockdownState);
        }
        logStateIfChanged() {
          const e = this.lockdownState;
          e !== this.lastLoggedState && (this.lastLoggedState = e, this.info(`[PrivateInferenceHttpGuard] lockdown ${e}`));
        }
        allowBaseUrl(e) {
          const t = D(O(e));
          void 0 !== t && this.allowedHosts.add(t);
        }
        allowHost(e) {
          const t = e.trim();
          if (0 === t.length) return;
          if (/:\d+$/.test(t) && !t.startsWith("[")) {
            const e = D(O(`https://${t}/`));
            void 0 !== e && this.allowedHosts.add(e);
          } else for (const e of ["http:", "https:"]) {
            const r = D(O(`${e}//${t}/`));
            void 0 !== r && this.allowedHosts.add(r);
          }
        }
        allowsTarget(e, t = {}) {
          const r = void 0 === e ? void 0 : O(e);
          if (void 0 === r) return !1;
          if (C.has(r.protocol)) return !0;
          const n = D(r);
          return void 0 !== n && (!!(this.allowLoopback && (o = n, s = o.slice(0, o.lastIndexOf(":")), "localhost" === s || s.endsWith(".localhost") || "::1" === s || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(s))) || !!this.allowedHosts.has(n) || !!this.isCursorBackendHost(n) && (!1 === t.pathKnown || function (e, t = "enabled") {
            const r = E.exec(e);
            if (null === r) return !1;
            const [, n, s] = r;
            return void 0 !== n && void 0 !== s && S(t, n, s);
          }(r.pathname, this.lockdownState)));
          var s, o;
        }
        isCursorBackendHost(e) {
          for (const t of this.cursorBackendUrlProviders) for (const r of t()) if (void 0 !== r && D(O(r)) === e) return !0;
          return !1;
        }
        check(e, t) {
          if (!this.isActive() || this.allowsTarget(e, {
            pathKnown: "http2.connect" !== t
          })) return;
          const r = void 0 === e ? void 0 : O(e),
            n = void 0 === r ? void 0 : D(r);
          throw this.reportRefusal({
            host: n,
            initiator: t,
            stackHint: U()
          }), new x(n, t);
        }
        install() {
          if (void 0 !== this.restore) return;
          const e = [],
            t = globalThis.fetch,
            r = (e, r) => {
              try {
                this.check(function (e) {
                  if ("string" == typeof e || e instanceof URL) return e;
                  if (null !== e && "object" == typeof e && "url" in e && "string" == typeof e.url) return e.url;
                  return;
                }(e), "fetch");
              } catch (e) {
                return Promise.reject(e);
              }
              return t.call(globalThis, e, r);
            };
          globalThis.fetch = r, e.push(() => {
            globalThis.fetch === r && (globalThis.fetch = t);
          }), e.push(this.patchHttpModule(u, "http")), e.push(this.patchHttpModule(i, "https"));
          const n = o.connect,
            s = (e, t, r) => {
              const s = "string" == typeof e || e instanceof URL ? e : void 0;
              this.check(s, "http2.connect");
              const i = n.call(o, e, t, r);
              return this.guardHttp2Session(i, s), i;
            };
          o.connect = s, e.push(() => {
            o.connect === s && (o.connect = n);
          }), (0, d.syncBuiltinESMExports)(), this.restore = () => {
            for (const t of e) t();
            (0, d.syncBuiltinESMExports)();
          }, this.info(`[PrivateInferenceHttpGuard] installed (lockdown ${this.lockdownState})`);
        }
        dispose() {
          this.restore?.(), this.restore = void 0;
          for (const e of this.lockdownSubscriptions) e.dispose();
          this.lockdownSubscriptions.length = 0;
          const e = globalThis;
          e[P] === this && delete e[P];
        }
        guardHttp2Session(e, t) {
          const r = void 0 === t ? void 0 : O(t);
          if (void 0 === r) return;
          const n = e.request;
          e.request = (t, s) => {
            const o = function (e) {
              if (Array.isArray(e)) {
                for (let t = 0; t + 1 < e.length; t += 2) if (":path" === e[t] && "string" == typeof e[t + 1]) return e[t + 1];
                return;
              }
              if (null !== e && "object" == typeof e) {
                const t = e[":path"];
                return "string" == typeof t ? t : void 0;
              }
              return;
            }(t);
            let i;
            if ("string" == typeof o) try {
              i = new URL(o, r);
            } catch {
              i = void 0;
            }
            return this.check(i, "http2.request"), n.call(e, t, s);
          };
        }
        patchHttpModule(e, t) {
          const r = `${t}:`,
            n = e.request,
            s = e.get,
            o = (...s) => (this.check(q(s, r), `${t}.request`), n.apply(e, s)),
            i = (...n) => (this.check(q(n, r), `${t}.get`), s.apply(e, n));
          return e.request = o, e.get = i, () => {
            e.request === o && (e.request = n), e.get === i && (e.get = s);
          };
        }
        reportRefusal(e) {
          const t = `${e.initiator} ${e.host ?? "<unparseable>"}`,
            r = `[PrivateInferenceHttpGuard] refused host=${e.host ?? "<unparseable>"} initiator=${e.initiator} from=${e.stackHint ?? "?"}`;
          if (this.loggedRefusals.has(t)) for (const e of this.logs) e.trace(r);else {
            this.loggedRefusals.add(t);
            for (const e of this.logs) e.warn(`${r} (further refusals of this target are logged at trace level)`);
          }
          for (const t of this.refusalListeners) try {
            t(e);
          } catch {}
        }
        info(e) {
          for (const t of this.logs) t.info(e);
        }
      }
      function J(e = {}) {
        const t = globalThis,
          r = t[P];
        if (void 0 !== r) return r.contribute(e), r;
        const n = new A(e);
        return t[P] = n, n.install(), n;
      }
      function R() {
        return globalThis[P];
      }
      const B = {
        disabled: 0,
        pending: 1,
        enabled: 2
      };
      function M(e) {
        return null !== e && "object" == typeof e && !(e instanceof URL);
      }
      function q(e, t) {
        const [r, n] = e;
        let s, o;
        if ("string" == typeof r || r instanceof URL) {
          if (s = O(r), void 0 === s) return;
          M(n) && (o = n);
        } else {
          if (!M(r)) return;
          o = r;
        }
        return void 0 === o ? s : function (e, t, r) {
          void 0 === t && "string" == typeof e.href && (t = O(e.href));
          const n = "string" == typeof e.protocol && e.protocol.length > 0 ? e.protocol : t?.protocol ?? r;
          let s, o;
          if ("string" == typeof e.hostname && e.hostname.length > 0) s = e.hostname;else if ("string" == typeof e.host && e.host.length > 0) {
            const t = O(`${n}//${e.host}`);
            if (void 0 === t) return;
            s = t.hostname, o = t.port.length > 0 ? t.port : void 0;
          } else void 0 !== t && (s = t.hostname, o = t.port.length > 0 ? t.port : void 0);
          "string" != typeof e.port && "number" != typeof e.port || (o = String(e.port));
          if (void 0 === s || 0 === s.length) return;
          let i = "/";
          if ("string" == typeof e.path) {
            if (!e.path.startsWith("/")) return;
            i = e.path;
          } else void 0 !== t && (i = `${t.pathname}${t.search}`);
          const a = s.includes(":") ? `[${s}]` : s;
          return O(`${n}//${a}${void 0 !== o ? `:${o}` : ""}${i}`);
        }(o, s, t);
      }
      function O(e) {
        if (e instanceof URL) return e;
        try {
          return new URL(e);
        } catch {
          return;
        }
      }
      function D(e) {
        if (void 0 === e) return;
        const t = e.hostname.toLowerCase().replace(/^\[|\]$/g, "");
        if (0 === t.length) return;
        const r = e.port.length > 0 ? e.port : T[e.protocol];
        return void 0 !== r ? `${t.replace(/\.$/, "")}:${r}` : void 0;
      }
      const N = /\b(?:PrivateInferenceHttpGuard\.|callerStackHint|guarded(?:Fetch|Request|Get|Connect|SessionRequest))\b/;
      function U() {
        const e = new Error().stack;
        if (void 0 !== e) for (const t of e.split("\n").slice(1)) {
          const e = t.trim();
          if (!e.startsWith("at ") || N.test(e) || e.includes("node:internal") || e.includes("node:http") || e.includes("node:https") || e.includes("node:http2")) continue;
          return /\(([^()]+)\)$/.exec(e)?.[1] ?? e.slice(3);
        }
      }
      var F = r(16698),
        $ = r(77598),
        L = r(13342),
        j = r(8592);
      const G = "aiserver.v1.";
      class z extends j.HL {
        static get runtime() {
          return (0, j.kU)(this, "runtime", L.proto3);
        }
        static $p() {
          return G;
        }
      }
      var H = (0, j.QT)(L.proto3, G, "ClientOS", [[0, "CLIENT_OS_UNSPECIFIED"], [1, "CLIENT_OS_WINDOWS"], [2, "CLIENT_OS_MACOS"], [3, "CLIENT_OS_LINUX"], [4, "CLIENT_OS_IOS"], [5, "CLIENT_OS_ANDROID"]]),
        W = (0, j.QT)(L.proto3, G, "ClientLogLevel", [[0, "UNSPECIFIED"], [1, "INFO"], [2, "DEBUG"], [3, "WARN"], [4, "ERROR"]], 1);
      class K extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new K().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new K().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new K().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(K, e, t);
        }
        static $() {
          return ["BootstrapStatsigRequest|1 ignore_dev_status 8?|2 operating_system #0?|3 device_model 9?|4 os_version 9?|5 form_factor 9?|6 stable_id 9?|7 client_channel 9?|8 bundle_id 9?|9 mobile_app_store_country 9?|10 native_build 9?|11 ota_update_id 9?|12 ota_runtime_version 9?|13 ota_embedded_launch 8?", H];
        }
      }
      class V extends z {
        constructor(e) {
          super(), this.config = "", this.generatedAtMs = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new V().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new V().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new V().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(V, e, t);
        }
        static $() {
          return ["BootstrapStatsigResponse|1 config 9|2 generated_at_ms 4"];
        }
      }
      class Y extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Y().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Y().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Y().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Y, e, t);
        }
        static $() {
          return ["GetFirstWindowStatsigDecisionRequest|1 operating_system #0?", H];
        }
      }
      class Z extends z {
        constructor(e) {
          super(), this.variant = "", this.reason = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Z().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Z().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Z().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Z, e, t);
        }
        static $() {
          return ["GetFirstWindowStatsigDecisionResponse|1 variant 9|2 reason 9"];
        }
      }
      class Q extends z {
        constructor(e) {
          super(), this.data = {
            case: void 0
          }, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new Q().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new Q().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new Q().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(Q, e, t);
        }
        static $() {
          return ["EventData|1 string_value 9 data|2 int_value 3 data|3 bool_value 8 data|4 double_value 1 data"];
        }
      }
      class X extends z {
        constructor(e) {
          super(), this.eventName = "", this.eventData = {}, this.timestamp = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new X().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new X().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new X().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(X, e, t);
        }
        static $() {
          return ["AnalyticsEvent|1 event_name 9|2 event_data 9,#0|3 timestamp 3", Q];
        }
      }
      class ee extends z {
        constructor(e) {
          super(), this.events = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ee().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ee().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ee().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ee, e, t);
        }
        static $() {
          return ["TrackEventsRequest|1 events #0*", X];
        }
      }
      class te extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new te().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new te().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new te().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(te, e, t);
        }
        static $() {
          return ["TrackEventsResponse"];
        }
      }
      class re extends z {
        constructor(e) {
          super(), this.event = "", this.timestamp = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new re().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new re().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new re().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(re, e, t);
        }
        static $() {
          return ["BatchEvent|1 event 9|2 properties #0|3 timestamp 3|4 user_id 9?|5 anonymous_id 9?|6 message_id 9?|7 context #1?", L.Struct, ne];
        }
      }
      class ne extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ne().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ne().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ne().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ne, e, t);
        }
        static $() {
          return ["AnalyticsContext|1 client #0?", se];
        }
      }
      class se extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new se().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new se().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new se().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(se, e, t);
        }
        static $() {
          return ["ClientInfo|1 os 9?|2 arch 9?|3 os_version 9?|4 version 9?|5 layout 9?"];
        }
      }
      class oe extends z {
        constructor(e) {
          super(), this.events = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new oe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new oe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new oe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(oe, e, t);
        }
        static $() {
          return ["BatchRequest|1 events #0*", re];
        }
      }
      class ie extends z {
        constructor(e) {
          super(), L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ie().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ie().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ie().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ie, e, t);
        }
        static $() {
          return ["BatchResponse"];
        }
      }
      class ae extends z {
        constructor(e) {
          super(), this.level = W.UNSPECIFIED, this.message = "", this.metadata = {}, this.timestamp = L.protoInt64.zero, this.key = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ae().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ae().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ae().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ae, e, t);
        }
        static $() {
          return ["ClientLogEntry|1 level #0|2 message 9|3 metadata 9,9|4 timestamp 3|5 error_message 9?|6 error_stack 9?|7 key 9", W];
        }
      }
      class ce extends z {
        constructor(e) {
          super(), this.logs = [], L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ce().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ce().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ce().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ce, e, t);
        }
        static $() {
          return ["SubmitLogsRequest|1 logs #0*", ae];
        }
      }
      class le extends z {
        constructor(e) {
          super(), this.success = !1, this.logsProcessed = 0, this.logsDropped = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new le().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new le().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new le().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(le, e, t);
        }
        static $() {
          return ["SubmitLogsResponse|1 success 8|2 error_message 9?|3 logs_processed 13|4 logs_dropped 13"];
        }
      }
      class ue extends z {
        constructor(e) {
          super(), this.conversationId = "", this.transcript = "", this.lastUpdatedAt = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new ue().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new ue().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new ue().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(ue, e, t);
        }
        static $() {
          return ["IngestConversationRequest|1 conversation_id 9|2 transcript 9|3 transcript_json 9?|4 mode 9?|5 model 9?|6 last_updated_at 3"];
        }
      }
      class de extends z {
        constructor(e) {
          super(), this.success = !1, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new de().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new de().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new de().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(de, e, t);
        }
        static $() {
          return ["IngestConversationResponse|1 success 8|2 summary 9?|3 detailed_summary 9?|4 error_message 9?"];
        }
      }
      class pe extends z {
        constructor(e) {
          super(), this.token = "", this.payload = "", this.payloadHash = "", L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new pe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new pe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new pe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(pe, e, t);
        }
        static $() {
          return ["UploadIssueTraceRequest|1 token 9|2 payload 9|3 payload_hash 9"];
        }
      }
      class me extends z {
        constructor(e) {
          super(), this.eventId = "", this.size = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new me().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new me().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new me().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(me, e, t);
        }
        static $() {
          return ["UploadIssueTraceResponse|1 event_id 9|2 size 3"];
        }
      }
      class he extends z {
        constructor(e) {
          super(), this.token = "", this.limit = 0, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new he().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new he().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new he().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(he, e, t);
        }
        static $() {
          return ["DownloadIssueTracesRequest|1 token 9|2 limit 5"];
        }
      }
      class fe extends z {
        constructor(e) {
          super(), this.data = new Uint8Array(0), this.totalTraces = 0, this.totalBytes = L.protoInt64.zero, L.proto3.util.initPartial(e, this);
        }
        static fromBinary(e, t) {
          return new fe().fromBinary(e, t);
        }
        static fromJson(e, t) {
          return new fe().fromJson(e, t);
        }
        static fromJsonString(e, t) {
          return new fe().fromJsonString(e, t);
        }
        static equals(e, t) {
          return L.proto3.util.equals(fe, e, t);
        }
        static $() {
          return ["DownloadIssueTracesResponse|1 data 12|2 total_traces 5|3 total_bytes 3"];
        }
      }
      const ge = {
        typeName: "aiserver.v1.AnalyticsService",
        methods: {
          trackEvents: {
            name: "TrackEvents",
            I: ee,
            O: te,
            kind: L.MethodKind.Unary
          },
          batch: {
            name: "Batch",
            I: oe,
            O: ie,
            kind: L.MethodKind.Unary
          },
          bootstrapStatsig: {
            name: "BootstrapStatsig",
            I: K,
            O: V,
            kind: L.MethodKind.Unary
          },
          getFirstWindowStatsigDecision: {
            name: "GetFirstWindowStatsigDecision",
            I: Y,
            O: Z,
            kind: L.MethodKind.Unary
          },
          submitLogs: {
            name: "SubmitLogs",
            I: ce,
            O: le,
            kind: L.MethodKind.Unary
          },
          ingestConversation: {
            name: "IngestConversation",
            I: ue,
            O: de,
            kind: L.MethodKind.Unary
          },
          uploadIssueTrace: {
            name: "UploadIssueTrace",
            I: pe,
            O: me,
            kind: L.MethodKind.Unary
          },
          downloadIssueTraces: {
            name: "DownloadIssueTraces",
            I: he,
            O: fe,
            kind: L.MethodKind.Unary
          }
        }
      };
      var ye = r(5289),
        we = r(59844);
      class ve extends Error {
        constructor() {
          super("StructuredLogProvider: submitLogs refused under private inference lockdown"), this.name = "PrivateInferenceRefusalError";
        }
      }
      const _e = "submitlogs_flush_throttle",
        be = new Set([ye.Y.UNSPECIFIED, ye.Y.NO_STORAGE, ye.Y.NO_TRAINING]),
        Se = new Set(["local_request_trace"]);