const ir = Me.makeMessageType("aiserver.v1.ErrorDetails", () => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: Me.getEnumType(lr)
    }, {
      no: 2,
      name: "details",
      kind: "message",
      T: ur
    }, {
      no: 3,
      name: "is_expected",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    lr = Me.makeEnum("aiserver.v1.ErrorDetails.Error", [{
      no: 0,
      name: "ERROR_UNSPECIFIED",
      localName: "UNSPECIFIED"
    }, {
      no: 1,
      name: "ERROR_BAD_API_KEY",
      localName: "BAD_API_KEY"
    }, {
      no: 42,
      name: "ERROR_BAD_USER_API_KEY",
      localName: "BAD_USER_API_KEY"
    }, {
      no: 2,
      name: "ERROR_NOT_LOGGED_IN",
      localName: "NOT_LOGGED_IN"
    }, {
      no: 3,
      name: "ERROR_INVALID_AUTH_ID",
      localName: "INVALID_AUTH_ID"
    }, {
      no: 4,
      name: "ERROR_NOT_HIGH_ENOUGH_PERMISSIONS",
      localName: "NOT_HIGH_ENOUGH_PERMISSIONS"
    }, {
      no: 18,
      name: "ERROR_AGENT_REQUIRES_LOGIN",
      localName: "AGENT_REQUIRES_LOGIN"
    }, {
      no: 5,
      name: "ERROR_BAD_MODEL_NAME",
      localName: "BAD_MODEL_NAME"
    }, {
      no: 39,
      name: "ERROR_NOT_FOUND",
      localName: "NOT_FOUND"
    }, {
      no: 40,
      name: "ERROR_DEPRECATED",
      localName: "DEPRECATED"
    }, {
      no: 6,
      name: "ERROR_USER_NOT_FOUND",
      localName: "USER_NOT_FOUND"
    }, {
      no: 7,
      name: "ERROR_FREE_USER_RATE_LIMIT_EXCEEDED",
      localName: "FREE_USER_RATE_LIMIT_EXCEEDED"
    }, {
      no: 8,
      name: "ERROR_PRO_USER_RATE_LIMIT_EXCEEDED",
      localName: "PRO_USER_RATE_LIMIT_EXCEEDED"
    }, {
      no: 9,
      name: "ERROR_FREE_USER_USAGE_LIMIT",
      localName: "FREE_USER_USAGE_LIMIT"
    }, {
      no: 10,
      name: "ERROR_PRO_USER_USAGE_LIMIT",
      localName: "PRO_USER_USAGE_LIMIT"
    }, {
      no: 41,
      name: "ERROR_RESOURCE_EXHAUSTED",
      localName: "RESOURCE_EXHAUSTED"
    }, {
      no: 11,
      name: "ERROR_AUTH_TOKEN_NOT_FOUND",
      localName: "AUTH_TOKEN_NOT_FOUND"
    }, {
      no: 12,
      name: "ERROR_AUTH_TOKEN_EXPIRED",
      localName: "AUTH_TOKEN_EXPIRED"
    }, {
      no: 13,
      name: "ERROR_OPENAI",
      localName: "OPENAI"
    }, {
      no: 14,
      name: "ERROR_OPENAI_RATE_LIMIT_EXCEEDED",
      localName: "OPENAI_RATE_LIMIT_EXCEEDED"
    }, {
      no: 20,
      name: "ERROR_MAX_TOKENS",
      localName: "MAX_TOKENS"
    }, {
      no: 23,
      name: "ERROR_PRO_USER_ONLY",
      localName: "PRO_USER_ONLY"
    }, {
      no: 21,
      name: "ERROR_USER_ABORTED_REQUEST",
      localName: "USER_ABORTED_REQUEST"
    }, {
      no: 25,
      name: "ERROR_TIMEOUT",
      localName: "TIMEOUT"
    }, {
      no: 22,
      name: "ERROR_GENERIC_RATE_LIMIT_EXCEEDED",
      localName: "GENERIC_RATE_LIMIT_EXCEEDED"
    }, {
      no: 28,
      name: "ERROR_GPT_4_VISION_PREVIEW_RATE_LIMIT",
      localName: "GPT_4_VISION_PREVIEW_RATE_LIMIT"
    }, {
      no: 29,
      name: "ERROR_CUSTOM_MESSAGE",
      localName: "CUSTOM_MESSAGE"
    }, {
      no: 30,
      name: "ERROR_OUTDATED_CLIENT",
      localName: "OUTDATED_CLIENT"
    }, {
      no: 31,
      name: "ERROR_CLAUDE_IMAGE_TOO_LARGE",
      localName: "CLAUDE_IMAGE_TOO_LARGE"
    }, {
      no: 33,
      name: "ERROR_FILE_NOT_FOUND",
      localName: "FILE_NOT_FOUND"
    }, {
      no: 34,
      name: "ERROR_API_KEY_RATE_LIMIT",
      localName: "API_KEY_RATE_LIMIT"
    }, {
      no: 35,
      name: "ERROR_DEBOUNCED",
      localName: "DEBOUNCED"
    }, {
      no: 36,
      name: "ERROR_BAD_REQUEST",
      localName: "BAD_REQUEST"
    }, {
      no: 37,
      name: "ERROR_REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED",
      localName: "REPOSITORY_SERVICE_REPOSITORY_IS_NOT_INITIALIZED"
    }, {
      no: 38,
      name: "ERROR_UNAUTHORIZED",
      localName: "UNAUTHORIZED"
    }, {
      no: 43,
      name: "ERROR_CONVERSATION_TOO_LONG",
      localName: "CONVERSATION_TOO_LONG"
    }, {
      no: 44,
      name: "ERROR_USAGE_PRICING_REQUIRED",
      localName: "USAGE_PRICING_REQUIRED"
    }, {
      no: 45,
      name: "ERROR_USAGE_PRICING_REQUIRED_CHANGEABLE",
      localName: "USAGE_PRICING_REQUIRED_CHANGEABLE"
    }, {
      no: 46,
      name: "ERROR_GITHUB_NO_USER_CREDENTIALS",
      localName: "GITHUB_NO_USER_CREDENTIALS"
    }, {
      no: 47,
      name: "ERROR_GITHUB_USER_NO_ACCESS",
      localName: "GITHUB_USER_NO_ACCESS"
    }, {
      no: 48,
      name: "ERROR_GITHUB_APP_NO_ACCESS",
      localName: "GITHUB_APP_NO_ACCESS"
    }, {
      no: 49,
      name: "ERROR_GITHUB_MULTIPLE_OWNERS",
      localName: "GITHUB_MULTIPLE_OWNERS"
    }, {
      no: 50,
      name: "ERROR_RATE_LIMITED",
      localName: "RATE_LIMITED"
    }, {
      no: 51,
      name: "ERROR_RATE_LIMITED_CHANGEABLE",
      localName: "RATE_LIMITED_CHANGEABLE"
    }, {
      no: 52,
      name: "ERROR_CUSTOM",
      localName: "CUSTOM"
    }, {
      no: 53,
      name: "ERROR_HOOKS_BLOCKED",
      localName: "HOOKS_BLOCKED"
    }, {
      no: 54,
      name: "ERROR_SUSPICIOUS_USAGE_BLOCKED",
      localName: "SUSPICIOUS_USAGE_BLOCKED"
    }, {
      no: 55,
      name: "ERROR_EXTENSION_HOST_TIMEOUT",
      localName: "EXTENSION_HOST_TIMEOUT"
    }, {
      no: 56,
      name: "ERROR_NETWORK_ERROR",
      localName: "NETWORK_ERROR"
    }, {
      no: 57,
      name: "ERROR_PROVIDER_ERROR",
      localName: "PROVIDER_ERROR"
    }, {
      no: 58,
      name: "ERROR_MODEL_BLOCKED",
      localName: "MODEL_BLOCKED"
    }, {
      no: 59,
      name: "ERROR_INTERNAL",
      localName: "INTERNAL"
    }, {
      no: 60,
      name: "ERROR_MAX_MODE_REQUIRED",
      localName: "MAX_MODE_REQUIRED"
    }, {
      no: 61,
      name: "ERROR_MODEL_NO_LONGER_SUPPORTED",
      localName: "MODEL_NO_LONGER_SUPPORTED"
    }, {
      no: 62,
      name: "ERROR_PRICING_WARNING",
      localName: "PRICING_WARNING"
    }, {
      no: 63,
      name: "ERROR_SLOW_POOL",
      localName: "SLOW_POOL"
    }, {
      no: 64,
      name: "ERROR_UNSUPPORTED_REGION",
      localName: "UNSUPPORTED_REGION"
    }, {
      no: 65,
      name: "ERROR_ACCOUNT_CLOSED",
      localName: "ACCOUNT_CLOSED"
    }, {
      no: 66,
      name: "ERROR_TENANT_RESTRICTION_VIOLATION",
      localName: "TENANT_RESTRICTION_VIOLATION"
    }]),
    ur = Me.makeMessageType("aiserver.v1.CustomErrorDetails", () => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "detail",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "is_retryable",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 5,
      name: "show_request_id",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 6,
      name: "should_show_immediate_error",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 8,
      name: "buttons",
      kind: "message",
      T: pr,
      repeated: !0
    }, {
      no: 7,
      name: "additional_info",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 9,
      name: "plan_choices",
      kind: "message",
      T: mr,
      repeated: !0
    }, {
      no: 10,
      name: "analytics_metadata",
      kind: "message",
      T: cr,
      opt: !0
    }]),
    cr = Me.makeMessageType("aiserver.v1.ErrorAnalyticsMetadata", () => [{
      no: 1,
      name: "action_required",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    mr = Me.makeMessageType("aiserver.v1.PlanChoice", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "sublabel",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 4,
      name: "value",
      kind: "scalar",
      T: 9
    }]),
    pr = Me.makeMessageType("aiserver.v1.ErrorButton", () => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "upgrade",
      kind: "message",
      T: Er,
      oneof: "action"
    }, {
      no: 3,
      name: "switch_model",
      kind: "message",
      T: yr,
      oneof: "action"
    }, {
      no: 4,
      name: "configure_spend_limit",
      kind: "message",
      T: Nr,
      oneof: "action"
    }, {
      no: 5,
      name: "url",
      kind: "message",
      T: _r,
      oneof: "action"
    }, {
      no: 6,
      name: "upgrade_choice",
      kind: "message",
      T: gr,
      oneof: "action"
    }, {
      no: 7,
      name: "dashboard_action",
      kind: "message",
      T: Tr,
      oneof: "action"
    }, {
      no: 8,
      name: "reload_window",
      kind: "message",
      T: fr,
      oneof: "action"
    }, {
      no: 9,
      name: "client_action",
      kind: "message",
      T: dr,
      oneof: "action"
    }]),
    dr = Me.makeMessageType("aiserver.v1.ClientAction", () => [{
      no: 1,
      name: "command_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "args",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]),
    fr = Me.makeMessageType("aiserver.v1.ReloadWindowAction", []),
    Tr = Me.makeMessageType("aiserver.v1.DashboardAction", () => [{
      no: 1,
      name: "action",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "args",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 3,
      name: "success_message",
      kind: "scalar",
      T: 9,
      opt: !0
    }]),
    gr = Me.makeMessageType("aiserver.v1.UpgradeChoice", []),
    Er = Me.makeMessageType("aiserver.v1.UpgradeAction", () => [{
      no: 1,
      name: "membership_to_upgrade_to",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "try_immediate_upgrade",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 3,
      name: "allow_trial",
      kind: "scalar",
      T: 8,
      opt: !0
    }, {
      no: 4,
      name: "dashboard_action",
      kind: "message",
      T: Tr,
      opt: !0
    }]),
    yr = Me.makeMessageType("aiserver.v1.SwitchModelAction", () => [{
      no: 1,
      name: "suggested_model",
      kind: "scalar",
      T: 9,
      opt: !0
    }, {
      no: 2,
      name: "parameters",
      kind: "message",
      T: hr,
      repeated: !0
    }, {
      no: 3,
      name: "max_mode",
      kind: "scalar",
      T: 8,
      opt: !0
    }]),
    hr = Me.makeMessageType("aiserver.v1.SwitchModelAction.ModelParameterValue", () => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }], {
      localName: "SwitchModelAction_ModelParameterValue"
    }),
    Nr = Me.makeMessageType("aiserver.v1.ConfigureSpendLimitAction", () => [{
      no: 1,
      name: "confirm_label",
      kind: "scalar",
      T: 9
    }]),
    _r = Me.makeMessageType("aiserver.v1.UrlAction", () => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }]);
  const Ir = Me.makeMessageType("aiserver.v1.GetCursorServerUrlResponse", () => [{
      no: 1,
      name: "host",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "port",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "connection_token",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "headers",
      kind: "message",
      T: Sr,
      repeated: !0
    }, {
      no: 5,
      name: "upgrade_path",
      kind: "scalar",
      T: 9
    }]),
    Sr = Me.makeMessageType("aiserver.v1.GetCursorServerUrlResponse.Header", () => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }], {
      localName: "GetCursorServerUrlResponse_Header"
    });
  function wr(e) {
    return void 0 !== e.upgradePath && "" !== e.upgradePath;
  }
  var Or;
  function br(e) {
    const t = Or[e];
    return "string" != typeof t ? e.toString() : t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => "_" + e.toLowerCase());
  }
  !function (e) {
    e[e.Canceled = 1] = "Canceled", e[e.Unknown = 2] = "Unknown", e[e.InvalidArgument = 3] = "InvalidArgument", e[e.DeadlineExceeded = 4] = "DeadlineExceeded", e[e.NotFound = 5] = "NotFound", e[e.AlreadyExists = 6] = "AlreadyExists", e[e.PermissionDenied = 7] = "PermissionDenied", e[e.ResourceExhausted = 8] = "ResourceExhausted", e[e.FailedPrecondition = 9] = "FailedPrecondition", e[e.Aborted = 10] = "Aborted", e[e.OutOfRange = 11] = "OutOfRange", e[e.Unimplemented = 12] = "Unimplemented", e[e.Internal = 13] = "Internal", e[e.Unavailable = 14] = "Unavailable", e[e.DataLoss = 15] = "DataLoss", e[e.Unauthenticated = 16] = "Unauthenticated";
  }(Or || (Or = {}));
  class kr extends Error {
    constructor(e, t = Or.Unknown, n, r, o) {
      super(function (e, t) {
        return e.length ? `[${br(t)}] ${e}` : `[${br(t)}]`;
      }(e, t)), this.name = "ConnectError", Object.setPrototypeOf(this, new.target.prototype), this.rawMessage = e, this.code = t, this.metadata = new Headers(null != n ? n : {}), this.details = null != r ? r : [], this.cause = o;
    }
    static from(e, t = Or.Unknown) {
      return e instanceof kr ? e : e instanceof Error ? "AbortError" == e.name ? new kr(e.message, Or.Canceled) : new kr(e.message, t, void 0, void 0, e) : new kr(String(e), t, void 0, void 0, e);
    }
    findDetails(e) {
      const t = "typeName" in e ? {
          findMessage: t => t === e.typeName ? e : void 0
        } : e,
        n = [];
      for (const e of this.details) {
        if ("getType" in e) {
          t.findMessage(e.getType().typeName) && n.push(e);
          continue;
        }
        const r = t.findMessage(e.type);
        if (r) try {
          n.push(r.fromBinary(e.value));
        } catch (e) {}
      }
      return n;
    }
  }
  const vr = [0, 5e3, 5e3, 1e4, 1e4, 1e4, 3e4, 3e4, 6e4],
    Fr = 18e4,
    Pr = 63e4;
  function Dr(e) {
    return vr[Math.min(e, vr.length - 1)];
  }
  function Rr(e, t = 0) {
    const n = Jr(e);
    return void 0 !== n && t < n;
  }
  function Jr(e) {
    const t = Ur(e);
    if (void 0 !== t) return function (e) {
      switch (e) {
        case "NO_POD_INFO_YET":
          return 1e4;
        case "NO_VM_CONNECTION_INFO_YET":
          return 3e4;
        case "EXEC_DAEMON_NOT_READY":
        case "POD_REPLACEMENT_IN_PROGRESS":
        case "WORKER_OFFLINE":
          return Fr;
        case "POD_MIGRATING":
          return Pr;
        default:
          return;
      }
    }(t);
    const n = xr(e);
    return n === Or.DeadlineExceeded || n === Or.Unavailable ? Fr : void 0;
  }
  function Ur(e) {
    const t = e instanceof kr ? e.findDetails(ir)[0] : void 0,
      n = t?.details?.additionalInfo?.cursorServerUrlRetryReason;
    if (void 0 !== n && "" !== n) return n;
    const r = t?.details?.additionalInfo?.cursorServerUrlReason;
    if (void 0 !== r && "" !== r) return r;
    const o = e instanceof Error ? e.message : void 0,
      a = o ? /cursorServerUrlRetryReason=([A-Z_]+)/.exec(o) : null;
    if (a?.[1]) return a[1];
    const s = o ? /cursorServerUrlReason=([A-Z_]+)/.exec(o) : null;
    return s?.[1];
  }
  function Ar(e) {
    return xr(e) === Or.NotFound;
  }
  const Lr = new Set(["WORKER_UPDATE_REQUIRED"]);
  function Br(e) {
    const t = Ur(e);
    if (void 0 === t || !Lr.has(t)) return;
    const n = e instanceof kr ? e.findDetails(ir)[0]?.details?.detail : void 0;
    if (void 0 !== n && "" !== n) return n;
    const r = (e instanceof Error ? e.message : String(e)).replace(/^\[[a-z_]+\]\s*/, "").replace(/\s*\(cursorServerUrlReason=[A-Z_]+\)\s*$/, "").trim();
    return "" !== r ? r : "This cloud agent's workspace is unavailable on its self-hosted worker.";
  }
  async function Mr(e) {
    await new Promise(t => setTimeout(t, e));
  }
  function xr(e) {
    if (e instanceof kr) return e.code;
    if ("object" == typeof e && null !== e && "code" in e) {
      const t = e.code;
      if ("number" == typeof t) return function (e) {
        switch (e) {
          case Or.InvalidArgument:
            return Or.InvalidArgument;
          case Or.DeadlineExceeded:
            return Or.DeadlineExceeded;
          case Or.Unavailable:
            return Or.Unavailable;
          case Or.Internal:
            return Or.Internal;
          case Or.Unknown:
            return Or.Unknown;
          case Or.NotFound:
            return Or.NotFound;
          default:
            return;
        }
      }(t);
    }
    if (!(e instanceof Error)) return;
    const t = /^\[([a-z_]+)\](?:\s|$)/.exec(e.message);
    if (t) return Yr(t[1]);
    const n = "string" == typeof e.stack ? /(?:^|\n)\s*ConnectError:\s*\[([a-z_]+)\](?:\s|$)/.exec(e.stack) : null;
    return n ? Yr(n[1]) : void 0;
  }
  function Yr(e) {
    switch (e) {
      case "invalid_argument":
        return Or.InvalidArgument;
      case "deadline_exceeded":
        return Or.DeadlineExceeded;
      case "unavailable":
        return Or.Unavailable;
      case "internal":
        return Or.Internal;
      case "unknown":
        return Or.Unknown;
      case "not_found":
        return Or.NotFound;
      default:
        return;
    }
  }
  class Cr {
    constructor() {
      this.bcIds = new Set();
    }
    markStale(e) {
      return !this.bcIds.has(e) && (this.bcIds.add(e), !0);
    }
    noteFetchError(e, t) {
      (Ar(t) || void 0 !== Br(t)) && this.bcIds.add(e);
    }
    takeUseCache(e) {
      return !this.bcIds.delete(e);
    }
  }
  function Vr(e) {
    return e instanceof Error && "CursorSocketTransient" === e.code ? o.RemoteAuthorityResolverError.TemporarilyNotAvailable(e.message) : e;
  }
  function Gr(e) {
    if (Ar(e)) return o.RemoteAuthorityResolverError.NotAvailable("This cloud agent's environment is no longer available.");
    const t = Br(e);
    return void 0 !== t ? o.RemoteAuthorityResolverError.NotAvailable(t) : e;
  }
  function jr(e) {
    if (!function (e) {
      const t = xr(e);
      return t === Or.Internal || t === Or.Unknown || t === Or.DeadlineExceeded || t === Or.Unavailable;
    }(e)) return e;
    const t = e instanceof Error ? e.message : String(e);
    return o.RemoteAuthorityResolverError.TemporarilyNotAvailable(t);
  }
  let qr;
  function $r(...e) {
    const t = e.map(String).join(" ");
    console.log(`[cursor-resolver]  ${t}`), qr?.appendLine(`[INFO]  ${t}`);
  }
  function Wr(...e) {
    const t = e.map(String).join(" ");
    qr?.appendLine(`[ERROR] ${t}`);
  }
  class Xr {
    constructor(e, t) {
      this.connectionTokenProvider = e, this.staleCursorServerUrls = new Cr(), this.alwaysShowPortsView = !0, function (e) {
        qr = e;
      }(t), $r("RemoteAuthorityResolver constructor");
    }
    createManagedResolvedAuthority(e, t, n) {
      return Object.assign(new o.ManagedResolvedAuthority(e, t, n), {
        skipCreateInspectTunnel: !0,
        isTrusted: !0
      });
    }
    async showCandidatePort(e, t, n) {
      return !function (e) {
        return !!function (e) {
          return e >= 26e3 && e <= 26999;
        }(e) || e >= 5870 && e <= 5890 || 2375 === e || 5901 === e || 50052 === e;
      }(t) || ($r(`Filtering out reserved/internal port ${t} from candidates`), !1);
    }
    async fetchCursorServerUrl({
      bcId: e,
      commit: t,
      initialUseCache: n,
      progress: r
    }) {
      return async function ({
        getCursorServerUrl: e,
        initialUseCache: t,
        sleep: n = Mr,
        onRetry: r
      }) {
        let o = t;
        const a = Date.now();
        for (let t = 0;; t++) try {
          return await e(o);
        } catch (e) {
          const s = Date.now() - a;
          if (!Rr(e, s)) throw e;
          const i = Jr(e),
            l = void 0 !== i ? i - s : 0,
            u = Math.min(Dr(t), Math.max(0, l));
          r?.(e, t + 1, u), u > 0 && (await n(u)), o = !1;
        }
      }({
        initialUseCache: n,
        getCursorServerUrl: n => Hr("getCursorServerUrl", async () => {
          try {
            return await this.connectionTokenProvider.getOrCreateCursorServerUrl(e, t, n);
          } catch (t) {
            throw Wr("Error getting cursor server url", t), this.staleCursorServerUrls.noteFetchError(e, t), t;
          }
        }),
        onRetry: (e, t, n) => {
          const o = function (e) {
            if ("POD_MIGRATING" !== Ur(e)) return;
            const t = e instanceof kr ? e.findDetails(ir)[0]?.details?.detail.trim() : void 0;
            if (t) return t;
            const n = e instanceof kr ? e.rawMessage : e instanceof Error ? e.message : void 0,
              r = n?.replace(/^\[[a-z_]+\]\s*/, "").replace(/\s*(?:\(cursorServerUrl(?:Retry)?Reason=[A-Z_]+\)\s*)+$/, "").trim();
            return r || void 0;
          }(e);
          void 0 !== o && r?.report({
            kind: "retrying",
            phase: "connect",
            attempt: t,
            detail: o
          });
          $r("Error getting cursor server url,", n > 0 ? `retrying in ${n / 1e3}s` : "retrying immediately", `attempt=${t}`, e);
        }
      });
    }
    async resolve(e, t, n) {
      return Hr("resolve", async () => {
        $r("resolve", e, `resolveAttempt=${t.resolveAttempt}`), n?.report({
          phase: "init"
        });
        const r = function (e, t) {
          const n = e.indexOf("+"),
            r = e.substring(n + 1).trim();
          if (-1 === n || 0 === r.length) throw new Error("No bcId found in authority");
          if (!r.startsWith("{")) return {
            kind: "bcId",
            bcId: r
          };
          if (!t.allowInlineJson) throw new Error("Inline remote authority is not supported");
          let o;
          try {
            o = Ir.fromJsonString(r, {
              ignoreUnknownFields: !0
            });
          } catch {
            throw new Error("Invalid url found in authority");
          }
          if (0 === o.host.trim().length || !Number.isInteger(o.port) || o.port < 1 || o.port > 65535) throw new Error("Invalid url found in authority");
          return {
            kind: "inlineUrl",
            url: (0, a.toPlainMessage)(o)
          };
        }(e, {
          allowInlineJson: (s = o.env.uriScheme, "cursor-dev" === s)
        });
        var s;
        if ("inlineUrl" === r.kind) {
          const e = r.url;
          $r("resolved url (inline)", e.host, e.port);
          const t = async () => {
              try {
                return await Zr(e);
              } catch (e) {
                throw Vr(e);
              }
            },
            n = o.cursor.createSocketConsumerTunnelFactory({
              makeConnection: t,
              connectionToken: e.connectionToken,
              endpoint: {
                host: e.host,
                port: e.port
              }
            });
          return this.createManagedResolvedAuthority(t, e.connectionToken, n);
        }
        const i = r.bcId;
        n?.report({
          phase: "auth"
        });
        const l = function () {
            const e = o.cursor.productCommit ?? o.cursor.cursorServerCommit;
            if (!e || !/^[a-zA-Z0-9\-_.]+$/.test(e)) throw Wr("Invalid or missing product commit", e), new Error("Invalid or missing product commit");
            return e;
          }(),
          {
            connectionToken: u
          } = await this.connectionTokenProvider.getOrCreateConnectionToken(i, l);
        n?.report({
          phase: "get-url"
        });
        const c = this.staleCursorServerUrls.takeUseCache(i);
        let m;
        try {
          m = await this.fetchCursorServerUrl({
            bcId: i,
            commit: l,
            initialUseCache: c,
            progress: n
          });
        } catch (e) {
          throw jr(Gr(e));
        }
        $r("resolved url", m.host, m.port, `useCachedUrl=${c}`);
        const p = (d = {
          returnedToken: m.connectionToken,
          mintedToken: u
        }).returnedToken || d.mintedToken;
        var d;
        const f = () => {
            this.staleCursorServerUrls.markStale(i) && $r("marking cursor server url suspect, next resolve fetches fresh", i);
          },
          T = (E = async () => {
            try {
              return await this.fetchCursorServerUrl({
                bcId: i,
                commit: l,
                initialUseCache: this.staleCursorServerUrls.takeUseCache(i),
                progress: n
              });
            } catch (e) {
              throw jr(Gr(e));
            }
          }, wr(g = m) ? E : async () => g);
        var g, E;
        const y = async () => {
            n?.report({
              phase: "socket"
            });
            const e = await T();
            try {
              return await Zr(e, f);
            } catch (e) {
              throw f(), Vr(e);
            }
          },
          h = o.cursor.createSocketConsumerTunnelFactory({
            makeConnection: y,
            connectionToken: p,
            endpoint: {
              host: m.host,
              port: m.port
            }
          });
        return this.createManagedResolvedAuthority(y, p, h);
      });
    }
  }
  const Kr = 1e4;
  async function Zr(e, t) {
    const n = 443 === e.port || wr(e),
      r = await o.cursor.createTcpConnection({
        host: e.host,
        port: e.port,
        tls: n ? {
          rejectUnauthorized: !0,
          servername: e.host
        } : void 0
      });
    $r("tcp connection established", `${e.host}:${e.port}`, n ? "(tls)" : "(plain)");
    const a = new o.EventEmitter(),
      s = new o.EventEmitter(),
      i = new o.EventEmitter(),
      l = Date.now();
    let u = !1;
    return r.onDidReceiveData(e => a.fire(e)), r.onDidClose(e => {
      const n = Date.now() - l < Kr;
      u || void 0 === e && !n || t?.(), s.fire(e), i.fire();
    }), {
      onDidReceiveMessage: a.event,
      onDidClose: s.event,
      onDidEnd: i.event,
      send: e => {
        r.send(e);
      },
      end: () => {
        u = !0, r.close();
      },
      connectionOptions: {
        headers: [`Host: ${e.host}:${e.port}`, ...e.headers.map(e => `${e.key}: ${e.value}`)],
        doNotIncludeWsLocalhostPrefix: !0,
        ...(wr(e) ? {
          path: e.upgradePath
        } : {})
      }
    };
  }
  async function Hr(e, t) {
    const n = performance.now();
    try {
      return await t();
    } finally {
      !function (e, t) {
        try {
          o.cursor.metricsDistribution({
            stat: `background-composer.${e}`,
            value: t,
            tags: {}
          });
        } catch {}
      }(e, performance.now() - n);
    }
  }
  function zr(e) {
    const t = o.window.createOutputChannel("Cursor Resolver");
    e.subscriptions.push(t);
    const n = "undefined" != typeof process && !!process.versions?.node;
    t.appendLine(`[cursor-resolver] Running in ${n ? "Node.js" : "web-worker"} extension host`);
    const r = new Xr(o.cursor.connectionTokenProvider, t);
    e.subscriptions.push(o.workspace.registerRemoteAuthorityResolver("background-composer", r));
  }
  function Qr() {}
  const eo = exports;
  for (var to in r) eo[to] = r[to];
  r.__esModule && Object.defineProperty(eo, "__esModule", {
    value: !0
  });