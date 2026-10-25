class pe {
      constructor(t = {}) {
        this.lockdownSources = [], this.lockdownSubscriptions = [], this.cursorBackendUrlProviders = [], this.allowedHosts = new Set(), this.logs = [], this.refusalListeners = [], this.loggedRefusals = new Set(), this.allowLoopback = t.allowLoopback ?? !0;
        const r = t.env ?? process.env;
        for (const t of (r.CURSOR_PRIVATE_INFERENCE_ALLOW_HOSTS ?? "").split(",")) this.allowHost(t);
        this.contribute(t);
      }
      contribute(t) {
        void 0 === t.enablement || this.lockdownSources.includes(t.enablement) || (this.lockdownSources.push(t.enablement), this.lockdownSubscriptions.push(t.enablement.onDidChange(() => this.logStateIfChanged())), this.logStateIfChanged()), void 0 !== t.cursorBackendUrls && this.cursorBackendUrlProviders.push(t.cursorBackendUrls);
        for (const r of t.optionalHosts ?? []) this.allowHost(r);
        void 0 === t.log || this.logs.includes(t.log) || this.logs.push(t.log), void 0 !== t.onRefused && this.refusalListeners.push(t.onRefused);
      }
      get lockdownState() {
        return function (t) {
          let r = "disabled";
          for (const e of t) he[e] > he[r] && (r = e);
          return r;
        }(this.lockdownSources.map(t => t.state));
      }
      isActive() {
        return Vr(this.lockdownState);
      }
      logStateIfChanged() {
        const t = this.lockdownState;
        t !== this.lastLoggedState && (this.lastLoggedState = t, this.info(`[PrivateInferenceHttpGuard] lockdown ${t}`));
      }
      allowBaseUrl(t) {
        const r = we(ye(t));
        void 0 !== r && this.allowedHosts.add(r);
      }
      allowHost(t) {
        const r = t.trim();
        if (0 === r.length) return;
        if (/:\d+$/.test(r) && !r.startsWith("[")) {
          const t = we(ye(`https://${r}/`));
          void 0 !== t && this.allowedHosts.add(t);
        } else for (const t of ["http:", "https:"]) {
          const e = we(ye(`${t}//${r}/`));
          void 0 !== e && this.allowedHosts.add(e);
        }
      }
      allowsTarget(t, r = {}) {
        const e = void 0 === t ? void 0 : ye(t);
        if (void 0 === e) return !1;
        if (me.has(e.protocol)) return !0;
        const n = we(e);
        return void 0 !== n && (!(!this.allowLoopback || !function (t) {
          return "localhost" === t || t.endsWith(".localhost") || "::1" === t || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(t);
        }((s = n, s.slice(0, s.lastIndexOf(":"))))) || !!this.allowedHosts.has(n) || !!this.isCursorBackendHost(n) && (!1 === r.pathKnown || function (t, r = "enabled") {
          const e = le.exec(t);
          if (null === e) return !1;
          const [, n, s] = e;
          return void 0 !== n && void 0 !== s && oe(r, n, s);
        }(e.pathname, this.lockdownState)));
        var s;
      }
      isCursorBackendHost(t) {
        for (const r of this.cursorBackendUrlProviders) for (const e of r()) if (void 0 !== e && we(ye(e)) === t) return !0;
        return !1;
      }
      check(t, r) {
        if (!this.isActive() || this.allowsTarget(t, {
          pathKnown: "http2.connect" !== r
        })) return;
        const e = void 0 === t ? void 0 : ye(t),
          n = void 0 === e ? void 0 : we(e);
        throw this.reportRefusal({
          host: n,
          initiator: r,
          stackHint: Se()
        }), new ce(n, r);
      }
      install() {
        if (void 0 !== this.restore) return;
        const t = [],
          r = globalThis.fetch,
          e = (t, e) => {
            try {
              this.check(function (t) {
                if ("string" == typeof t || t instanceof URL) return t;
                if (null !== t && "object" == typeof t && "url" in t && "string" == typeof t.url) return t.url;
                return;
              }(t), "fetch");
            } catch (t) {
              return Promise.reject(t);
            }
            return r.call(globalThis, t, e);
          };
        globalThis.fetch = e, t.push(() => {
          globalThis.fetch === e && (globalThis.fetch = r);
        }), t.push(this.patchHttpModule(Qr, "http")), t.push(this.patchHttpModule(jr, "https"));
        const n = Kr.connect,
          s = (t, r, e) => {
            const s = "string" == typeof t || t instanceof URL ? t : void 0;
            this.check(s, "http2.connect");
            const i = n.call(Kr, t, r, e);
            return this.guardHttp2Session(i, s), i;
          };
        Kr.connect = s, t.push(() => {
          Kr.connect === s && (Kr.connect = n);
        }), (0, Yr.syncBuiltinESMExports)(), this.restore = () => {
          for (const r of t) r();
          (0, Yr.syncBuiltinESMExports)();
        }, this.info(`[PrivateInferenceHttpGuard] installed (lockdown ${this.lockdownState})`);
      }
      dispose() {
        this.restore?.(), this.restore = void 0;
        for (const t of this.lockdownSubscriptions) t.dispose();
        this.lockdownSubscriptions.length = 0;
        const t = globalThis;
        t[fe] === this && delete t[fe];
      }
      guardHttp2Session(t, r) {
        const e = void 0 === r ? void 0 : ye(r);
        if (void 0 === e) return;
        const n = t.request;
        t.request = (r, s) => {
          const i = function (t) {
            if (Array.isArray(t)) {
              for (let r = 0; r + 1 < t.length; r += 2) if (":path" === t[r] && "string" == typeof t[r + 1]) return t[r + 1];
              return;
            }
            if (null !== t && "object" == typeof t) {
              const r = t[":path"];
              return "string" == typeof r ? r : void 0;
            }
            return;
          }(r);
          let o;
          if ("string" == typeof i) try {
            o = new URL(i, e);
          } catch {
            o = void 0;
          }
          return this.check(o, "http2.request"), n.call(t, r, s);
        };
      }
      patchHttpModule(t, r) {
        const e = `${r}:`,
          n = t.request,
          s = t.get,
          i = (...s) => (this.check(_e(s, e), `${r}.request`), n.apply(t, s)),
          o = (...n) => (this.check(_e(n, e), `${r}.get`), s.apply(t, n));
        return t.request = i, t.get = o, () => {
          t.request === i && (t.request = n), t.get === o && (t.get = s);
        };
      }
      reportRefusal(t) {
        const r = `${t.initiator} ${t.host ?? "<unparseable>"}`,
          e = `[PrivateInferenceHttpGuard] refused host=${t.host ?? "<unparseable>"} initiator=${t.initiator} from=${t.stackHint ?? "?"}`;
        if (this.loggedRefusals.has(r)) for (const t of this.logs) t.trace(e);else {
          this.loggedRefusals.add(r);
          for (const t of this.logs) t.warn(`${e} (further refusals of this target are logged at trace level)`);
        }
        for (const r of this.refusalListeners) try {
          r(t);
        } catch {}
      }
      info(t) {
        for (const r of this.logs) r.info(t);
      }
    }
    const he = {
      disabled: 0,
      pending: 1,
      enabled: 2
    };
    function ge(t) {
      return null !== t && "object" == typeof t && !(t instanceof URL);
    }
    function _e(t, r) {
      const [e, n] = t;
      let s, i;
      if ("string" == typeof e || e instanceof URL) {
        if (s = ye(e), void 0 === s) return;
        ge(n) && (i = n);
      } else {
        if (!ge(e)) return;
        i = e;
      }
      return void 0 === i ? s : function (t, r, e) {
        void 0 === r && "string" == typeof t.href && (r = ye(t.href));
        const n = "string" == typeof t.protocol && t.protocol.length > 0 ? t.protocol : r?.protocol ?? e;
        let s, i;
        if ("string" == typeof t.hostname && t.hostname.length > 0) s = t.hostname;else if ("string" == typeof t.host && t.host.length > 0) {
          const r = ye(`${n}//${t.host}`);
          if (void 0 === r) return;
          s = r.hostname, i = r.port.length > 0 ? r.port : void 0;
        } else void 0 !== r && (s = r.hostname, i = r.port.length > 0 ? r.port : void 0);
        "string" != typeof t.port && "number" != typeof t.port || (i = String(t.port));
        if (void 0 === s || 0 === s.length) return;
        let o = "/";
        if ("string" == typeof t.path) {
          if (!t.path.startsWith("/")) return;
          o = t.path;
        } else void 0 !== r && (o = `${r.pathname}${r.search}`);
        const a = s.includes(":") ? `[${s}]` : s;
        return ye(`${n}//${a}${void 0 !== i ? `:${i}` : ""}${o}`);
      }(i, s, r);
    }
    function ye(t) {
      if (t instanceof URL) return t;
      try {
        return new URL(t);
      } catch {
        return;
      }
    }
    function we(t) {
      if (void 0 === t) return;
      const r = t.hostname.toLowerCase().replace(/^\[|\]$/g, "");
      if (0 === r.length) return;
      const e = t.port.length > 0 ? t.port : de[t.protocol];
      return void 0 !== e ? `${r.replace(/\.$/, "")}:${e}` : void 0;
    }
    const Je = /\b(?:PrivateInferenceHttpGuard\.|callerStackHint|guarded(?:Fetch|Request|Get|Connect|SessionRequest))\b/;
    function Se() {
      const t = new Error().stack;
      if (void 0 !== t) for (const r of t.split("\n").slice(1)) {
        const t = r.trim();
        if (!t.startsWith("at ") || Je.test(t) || t.includes("node:internal") || t.includes("node:http") || t.includes("node:https") || t.includes("node:http2")) continue;
        return /\(([^()]+)\)$/.exec(t)?.[1] ?? t.slice(3);
      }
    }
    const Be = require("node:async_hooks");
    var qe = e(7598);
    const be = "aiserver.v1.";
    class ve extends u.HL {
      static get runtime() {
        return (0, u.kU)(this, "runtime", a.proto3);
      }
      static $p() {
        return be;
      }
    }
    var ke = (0, u.QT)(a.proto3, be, "ClientOS", [[0, "CLIENT_OS_UNSPECIFIED"], [1, "CLIENT_OS_WINDOWS"], [2, "CLIENT_OS_MACOS"], [3, "CLIENT_OS_LINUX"], [4, "CLIENT_OS_IOS"], [5, "CLIENT_OS_ANDROID"]]),
      Pe = (0, u.QT)(a.proto3, be, "ClientLogLevel", [[0, "UNSPECIFIED"], [1, "INFO"], [2, "DEBUG"], [3, "WARN"], [4, "ERROR"]], 1);
    class Ie extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ie().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ie().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ie().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ie, t, r);
      }
      static $() {
        return ["BootstrapStatsigRequest|1 ignore_dev_status 8?|2 operating_system #0?|3 device_model 9?|4 os_version 9?|5 form_factor 9?|6 stable_id 9?|7 client_channel 9?|8 bundle_id 9?|9 mobile_app_store_country 9?|10 native_build 9?|11 ota_update_id 9?|12 ota_runtime_version 9?|13 ota_embedded_launch 8?", ke];
      }
    }
    class Te extends ve {
      constructor(t) {
        super(), this.config = "", this.generatedAtMs = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Te().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Te().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Te().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Te, t, r);
      }
      static $() {
        return ["BootstrapStatsigResponse|1 config 9|2 generated_at_ms 4"];
      }
    }
    class xe extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new xe().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new xe().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new xe().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(xe, t, r);
      }
      static $() {
        return ["GetFirstWindowStatsigDecisionRequest|1 operating_system #0?", ke];
      }
    }
    class Ee extends ve {
      constructor(t) {
        super(), this.variant = "", this.reason = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ee().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ee().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ee().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ee, t, r);
      }
      static $() {
        return ["GetFirstWindowStatsigDecisionResponse|1 variant 9|2 reason 9"];
      }
    }
    class Re extends ve {
      constructor(t) {
        super(), this.data = {
          case: void 0
        }, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Re().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Re().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Re().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Re, t, r);
      }
      static $() {
        return ["EventData|1 string_value 9 data|2 int_value 3 data|3 bool_value 8 data|4 double_value 1 data"];
      }
    }
    class Ce extends ve {
      constructor(t) {
        super(), this.eventName = "", this.eventData = {}, this.timestamp = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ce().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ce().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ce().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ce, t, r);
      }
      static $() {
        return ["AnalyticsEvent|1 event_name 9|2 event_data 9,#0|3 timestamp 3", Re];
      }
    }
    class Ue extends ve {
      constructor(t) {
        super(), this.events = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ue().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ue().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ue().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ue, t, r);
      }
      static $() {
        return ["TrackEventsRequest|1 events #0*", Ce];
      }
    }
    class Ae extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ae().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ae().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ae().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ae, t, r);
      }
      static $() {
        return ["TrackEventsResponse"];
      }
    }
    class Oe extends ve {
      constructor(t) {
        super(), this.event = "", this.timestamp = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Oe().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Oe().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Oe().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Oe, t, r);
      }
      static $() {
        return ["BatchEvent|1 event 9|2 properties #0|3 timestamp 3|4 user_id 9?|5 anonymous_id 9?|6 message_id 9?|7 context #1?", a.Struct, Ne];
      }
    }
    class Ne extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ne().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ne().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ne().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ne, t, r);
      }
      static $() {
        return ["AnalyticsContext|1 client #0?", Me];
      }
    }
    class Me extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Me().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Me().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Me().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Me, t, r);
      }
      static $() {
        return ["ClientInfo|1 os 9?|2 arch 9?|3 os_version 9?|4 version 9?|5 layout 9?"];
      }
    }
    class $e extends ve {
      constructor(t) {
        super(), this.events = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new $e().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new $e().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new $e().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals($e, t, r);
      }
      static $() {
        return ["BatchRequest|1 events #0*", Oe];
      }
    }
    class De extends ve {
      constructor(t) {
        super(), a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new De().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new De().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new De().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(De, t, r);
      }
      static $() {
        return ["BatchResponse"];
      }
    }
    class Fe extends ve {
      constructor(t) {
        super(), this.level = Pe.UNSPECIFIED, this.message = "", this.metadata = {}, this.timestamp = a.protoInt64.zero, this.key = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Fe().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Fe().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Fe().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Fe, t, r);
      }
      static $() {
        return ["ClientLogEntry|1 level #0|2 message 9|3 metadata 9,9|4 timestamp 3|5 error_message 9?|6 error_stack 9?|7 key 9", Pe];
      }
    }
    class Le extends ve {
      constructor(t) {
        super(), this.logs = [], a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Le().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Le().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Le().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Le, t, r);
      }
      static $() {
        return ["SubmitLogsRequest|1 logs #0*", Fe];
      }
    }
    class Ge extends ve {
      constructor(t) {
        super(), this.success = !1, this.logsProcessed = 0, this.logsDropped = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ge().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ge().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ge().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ge, t, r);
      }
      static $() {
        return ["SubmitLogsResponse|1 success 8|2 error_message 9?|3 logs_processed 13|4 logs_dropped 13"];
      }
    }
    class ze extends ve {
      constructor(t) {
        super(), this.conversationId = "", this.transcript = "", this.lastUpdatedAt = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new ze().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new ze().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new ze().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(ze, t, r);
      }
      static $() {
        return ["IngestConversationRequest|1 conversation_id 9|2 transcript 9|3 transcript_json 9?|4 mode 9?|5 model 9?|6 last_updated_at 3"];
      }
    }
    class Ke extends ve {
      constructor(t) {
        super(), this.success = !1, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ke().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ke().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ke().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ke, t, r);
      }
      static $() {
        return ["IngestConversationResponse|1 success 8|2 summary 9?|3 detailed_summary 9?|4 error_message 9?"];
      }
    }
    class je extends ve {
      constructor(t) {
        super(), this.token = "", this.payload = "", this.payloadHash = "", a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new je().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new je().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new je().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(je, t, r);
      }
      static $() {
        return ["UploadIssueTraceRequest|1 token 9|2 payload 9|3 payload_hash 9"];
      }
    }
    class Ve extends ve {
      constructor(t) {
        super(), this.eventId = "", this.size = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new Ve().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new Ve().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new Ve().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(Ve, t, r);
      }
      static $() {
        return ["UploadIssueTraceResponse|1 event_id 9|2 size 3"];
      }
    }
    class He extends ve {
      constructor(t) {
        super(), this.token = "", this.limit = 0, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new He().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new He().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new He().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(He, t, r);
      }
      static $() {
        return ["DownloadIssueTracesRequest|1 token 9|2 limit 5"];
      }
    }
    class We extends ve {
      constructor(t) {
        super(), this.data = new Uint8Array(0), this.totalTraces = 0, this.totalBytes = a.protoInt64.zero, a.proto3.util.initPartial(t, this);
      }
      static fromBinary(t, r) {
        return new We().fromBinary(t, r);
      }
      static fromJson(t, r) {
        return new We().fromJson(t, r);
      }
      static fromJsonString(t, r) {
        return new We().fromJsonString(t, r);
      }
      static equals(t, r) {
        return a.proto3.util.equals(We, t, r);
      }
      static $() {
        return ["DownloadIssueTracesResponse|1 data 12|2 total_traces 5|3 total_bytes 3"];
      }
    }
    const Qe = {
      typeName: "aiserver.v1.AnalyticsService",
      methods: {
        trackEvents: {
          name: "TrackEvents",
          I: Ue,
          O: Ae,
          kind: a.MethodKind.Unary
        },
        batch: {
          name: "Batch",
          I: $e,
          O: De,
          kind: a.MethodKind.Unary
        },
        bootstrapStatsig: {
          name: "BootstrapStatsig",
          I: Ie,
          O: Te,
          kind: a.MethodKind.Unary
        },
        getFirstWindowStatsigDecision: {
          name: "GetFirstWindowStatsigDecision",
          I: xe,
          O: Ee,
          kind: a.MethodKind.Unary
        },
        submitLogs: {
          name: "SubmitLogs",
          I: Le,
          O: Ge,
          kind: a.MethodKind.Unary
        },
        ingestConversation: {
          name: "IngestConversation",
          I: ze,
          O: Ke,
          kind: a.MethodKind.Unary
        },
        uploadIssueTrace: {
          name: "UploadIssueTrace",
          I: je,
          O: Ve,
          kind: a.MethodKind.Unary
        },
        downloadIssueTraces: {
          name: "DownloadIssueTraces",
          I: He,
          O: We,
          kind: a.MethodKind.Unary
        }
      }
    };
    var Ye = (0, u.QT)(a.proto3, "aiserver.v1.", "PrivacyMode", [[0, "UNSPECIFIED"], [1, "NO_STORAGE"], [2, "NO_TRAINING"], [3, "USAGE_DATA_TRAINING_ALLOWED"], [4, "USAGE_CODEBASE_TRAINING_ALLOWED"]], 1);
    class Xe extends Error {
      constructor() {
        super("StructuredLogProvider: submitLogs refused under private inference lockdown"), this.name = "PrivateInferenceRefusalError";
      }
    }
    const Ze = "submitlogs_flush_throttle",
      tn = new Set([Ye.UNSPECIFIED, Ye.NO_STORAGE, Ye.NO_TRAINING]),
      rn = new Set(["local_request_trace"]);
    class en {
      static _isLocalhostUrl(t) {
        try {
          const r = new URL(t);
          return "localhost" === r.hostname || "127.0.0.1" === r.hostname || "::1" === r.hostname || "lclhst.build" === r.hostname || r.hostname.endsWith(".lclhst.build");
        } catch {
          return !1;
        }
      }
      static _resolveAnalyticsUrl(t) {
        try {
          const r = t.getCursorCreds()?.backendUrl;
          if (r && en._isLocalhostUrl(r)) return r;
        } catch {}
        return "https://api2.cursor.sh";
      }
      static _getActiveInstance() {
        return en._asyncLocalInstance.getStore() ?? en._instance;
      }
      static get instance() {
        return en._getActiveInstance();
      }
      static runWithInstance(t, r) {
        return en._asyncLocalInstance.run(t, r);
      }
      static debug(t, r, e) {
        en._getActiveInstance()?._addLog("debug", t, r, e);
      }
      static info(t, r, e) {
        en._getActiveInstance()?._addLog("info", t, r, e);
      }
      static warn(t, r, e) {
        en._getActiveInstance()?._addLog("warn", t, r, e);
      }
      static error(t, r, e, n) {
        en._getActiveInstance()?._addLog("error", t, r, n, e);
      }
      constructor(t, {
        isDevelopment: r,
        registerStaticInstance: e = !0,
        privateInferenceLockdown: n = t.getPrivateInferenceEnablement?.() ?? Hr
      }) {
        this.buffer = [], this.disposables = [], this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0, this.forceHttp1ForSession = !1, this.hasLoggedUploadFailureDiagnostic = !1, this.analyticsUrl = "https://api2.cursor.sh", this.isDisposed = !1, this.flushThrottleEnabled = !1, this.flushIntervalStartedAt = Date.now(), this.flushThrottleGateGeneration = 0, this.flushRequested = !1, this._host = t, this._isDevelopment = r, this._privateInferenceLockdown = n, this.disposables.push(n.onDidChange(r => {
          if (t.log.info(`[StructuredLogProvider] private inference lockdown ${r}`), Vr(r)) {
            for (const t of this.buffer) this._writePrivacyLog(t);
            this.buffer = [];
          }
        })), this.analyticsUrl = en._resolveAnalyticsUrl(t), this.disposables.push(t.onDidChangeCursorCreds(() => {
          const r = en._resolveAnalyticsUrl(t);
          r !== this.analyticsUrl && (this.analyticsUrl = r, this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0);
        })), this.disposables.push(t.onDidChangeGates(t => {
          (void 0 === t.changedGates || t.changedGates.includes(Ze)) && this._refreshFlushThrottleGate();
        })), this._refreshFlushThrottleGate(), this.flushIntervalStartedAt = Date.now(), this._scheduleFlush(), e && (en._instance = this);
      }
      debug(t, r, e) {
        this._addLog("debug", t, r, e);
      }
      info(t, r, e) {
        this._addLog("info", t, r, e);
      }
      warn(t, r, e) {
        this._addLog("warn", t, r, e);
      }
      error(t, r, e, n) {
        this._addLog("error", t, r, n, e);
      }
      _isGhostMode() {
        return tn.has(this._host.getPrivacyModeEnum());
      }
      _writePrivacyLog(t) {
        try {
          const r = JSON.stringify({
            level: t.level,
            key: t.key,
            message: t.message,
            metadata: this._flattenMetadata(t.metadata),
            error: t.error ? {
              name: t.error.name,
              message: t.error.message,
              stack: t.error.stack
            } : void 0
          });
          this._host.writePrivacyLog(t.level, r);
        } catch {}
      }
      _addLog(t, r, e, n, s) {
        if (this.isDisposed) return;
        const i = {
          level: t,
          message: e,
          metadata: n ?? {},
          timestamp: Date.now(),
          error: s,
          key: r
        };
        if (this._isPrivateInferenceLocked()) return void this._writePrivacyLog(i);
        const o = this._isGhostMode();
        o && this._writePrivacyLog(i), o && rn.has(r) || (this.buffer.push(i), this.buffer.length > 200 && this.buffer.shift(), this.buffer.length >= this._getImmediateFlushThreshold() && this._flush());
      }
      _getImmediateFlushThreshold() {
        return this.flushThrottleEnabled ? 150 : 10;
      }
      _getFlushIntervalMs() {
        return this.flushThrottleEnabled ? 6e4 : 3e3;
      }
      _refreshFlushThrottleGate() {
        const t = ++this.flushThrottleGateGeneration;
        this._host.checkFeatureGate(Ze).then(r => {
          t === this.flushThrottleGateGeneration && (this.isDisposed || r === this.flushThrottleEnabled || (this.flushThrottleEnabled = r, this._scheduleFlush()));
        }).catch(() => {});
      }
      _scheduleFlush() {
        if (this.isDisposed) return;
        this.flushTimeoutId && clearTimeout(this.flushTimeoutId);
        const t = Date.now() - this.flushIntervalStartedAt,
          r = Math.max(0, this._getFlushIntervalMs() - t);
        this.flushTimeoutId = setTimeout(() => {
          this.flushTimeoutId = void 0, this.isDisposed || (this.flushIntervalStartedAt = Date.now(), this._flush(), void 0 === this.flushTimeoutId && this._scheduleFlush());
        }, r);
      }
      _restartPeriodicFlushInterval() {
        this.isDisposed || (this.flushIntervalStartedAt = Date.now(), this._scheduleFlush());
      }
      _flush() {
        if (this.flushRequested = !0, void 0 !== this.flushPromise) return this.flushPromise;
        const t = this._drainFlushes();
        return this.flushPromise = t, t.then(() => this._onFlushSettled(t), () => this._onFlushSettled(t)), t;
      }
      _onFlushSettled(t) {
        this.flushPromise === t && (this.flushPromise = void 0, this.flushRequested && this._flush());
      }
      async _drainFlushes() {
        for (; this.flushRequested;) this.flushRequested = !1, 0 !== this.buffer.length && (await this._flushOnce(), this.buffer.length > 0 && (this.isDisposed || this.buffer.length >= this._getImmediateFlushThreshold()) && (this.flushRequested = !0));
      }
      async _flushOnce() {
        if (0 === this.buffer.length) return void (this.buffer = []);
        this._restartPeriodicFlushInterval();
        const t = this.buffer;
        if (this.buffer = [], this._isPrivateInferenceLocked()) {
          for (const r of t) this._writePrivacyLog(r);
          return;
        }
        const r = t.map(t => this._convertToProto(t));
        try {
          await this._submitLogs(r);
        } catch (r) {
          if (function (t) {
            return t instanceof Xe;
          }(r)) {
            for (const r of t) this._writePrivacyLog(r);
            return;
          }
          if (!this._shouldFallbackToHttp1(r)) return void this._logUploadFailureDiagnosticOnce(r, {
            httpVersion: this.analyticsClientHttpVersion,
            fallbackAttempted: !1
          });
          await this._disableHttp2AfterAlpnFailure(), this._requeueLogsForNextFlush(t);
        }
      }
      _requeueLogsForNextFlush(t) {
        this.buffer = t.concat(this.buffer), this.buffer.length > 200 && this.buffer.splice(0, this.buffer.length - 200);
      }
      _isPrivateInferenceLocked() {
        return Vr(this._privateInferenceLockdown.state);
      }
      async _submitLogs(t) {
        if (this._isPrivateInferenceLocked()) throw new Xe();
        const r = this._getOrCreateAnalyticsClient();
        await r.submitLogs(new Le({
          logs: t
        }));
      }
      _getDesiredHttpVersion() {
        return this.forceHttp1ForSession || this._host.isHttp2Disabled() ? "1.1" : "2";
      }
      _isHttp2AlpnFailure(t) {
        return t instanceof Error && t.message.includes("expected h2 session, but ALPN protocol failed to negotiate");
      }
      _shouldFallbackToHttp1(t) {
        return "2" === this.analyticsClientHttpVersion && this._isHttp2AlpnFailure(t);
      }
      async _disableHttp2AfterAlpnFailure() {
        this.forceHttp1ForSession = !0, this.analyticsClient = void 0, this.analyticsClientHttpVersion = void 0;
        try {
          await this._host.setHttp2Disabled();
        } catch {}
      }
      _logUploadFailureDiagnosticOnce(t, r) {
        if (this.hasLoggedUploadFailureDiagnostic) return;
        this.hasLoggedUploadFailureDiagnostic = !0;
        const e = t instanceof Error ? t.message : String(t);
        this._host.log.warn("[StructuredLogProvider] submitLogs failed; structured logs may be unavailable for this session", {
          httpVersion: r.httpVersion ?? "unknown",
          fallbackAttempted: r.fallbackAttempted,
          errorMessage: e
        });
      }
      _getOrCreateAnalyticsClient() {
        const t = this._getDesiredHttpVersion();
        if (void 0 !== this.analyticsClient && this.analyticsClientHttpVersion === t) return this.analyticsClient;
        const r = this._isDevelopment && en._isLocalhostUrl(this.analyticsUrl),
          e = Er({
            httpVersion: t,
            baseUrl: this.analyticsUrl,
            interceptors: [t => async r => {
              const e = this._host.getCursorAuthToken();
              return void 0 !== e && r.header.set("Authorization", `Bearer ${e}`), await t(r);
            }, t => async r => (this._host.applyRequestHeaders(r, (0, qe.randomUUID)()), await t(r))],
            useBinaryFormat: !0,
            jsonOptions: {
              ignoreUnknownFields: !0
            },
            sendCompression: Rt,
            acceptCompression: [Rt],
            ...(r ? {
              nodeOptions: {
                rejectUnauthorized: !1
              }
            } : {})
          });
        return this.analyticsClient = Jt(Qe, e), this.analyticsClientHttpVersion = t, this.analyticsClient;
      }
      _convertToProto(t) {
        const r = this._flattenMetadata(t.metadata);
        return this._host.isLocalMode() && (r["client.platform"] = "local_on_prem"), new Fe({
          level: this._convertLogLevel(t.level),
          message: t.message,
          metadata: r,
          timestamp: BigInt(t.timestamp),
          errorMessage: t.error?.message,
          errorStack: t.error?.stack,
          key: t.key
        });
      }
      _flattenMetadata(t, r = "", e = new WeakSet()) {
        const n = {};
        for (const [s, i] of Object.entries(t)) {
          if (null == i) continue;
          const t = r ? `${r}.${s}` : s;
          if (i instanceof Date) n[t] = i.toISOString();else if ("object" != typeof i || Array.isArray(i) || i instanceof Error) Array.isArray(i) ? n[t] = JSON.stringify(i) : n[t] = String(i);else {
            if (e.has(i)) {
              n[t] = "[Circular]";
              continue;
            }
            e.add(i), Object.assign(n, this._flattenMetadata(i, t, e));
          }
        }
        return n;
      }
      _convertLogLevel(t) {
        switch (t) {
          case "debug":
            return Pe.DEBUG;
          case "info":
            return Pe.INFO;
          case "warn":
            return Pe.WARN;
          case "error":
            return Pe.ERROR;
        }
      }
      dispose() {
        en._instance === this && (en._instance = void 0), this.isDisposed = !0, this.flushTimeoutId && (clearTimeout(this.flushTimeoutId), this.flushTimeoutId = void 0), this._flush();
        for (const t of this.disposables) t.dispose();
      }
    }
    en._asyncLocalInstance = new Be.AsyncLocalStorage();
    const nn = new TextDecoder();