var INTEGRATION_NAME8 = "RewriteFrames",
  rewriteFramesIntegration = (e = {}) => {
    const a = e.root,
      n = e.prefix || "app:///",
      t = "window" in GLOBAL_OBJ && !!GLOBAL_OBJ.window,
      s = e.iteratee || generateIteratee({
        isBrowser: t,
        root: a,
        prefix: n
      });
    function r(i) {
      try {
        return {
          ...i,
          exception: {
            ...i.exception,
            values: i.exception.values.map(l => ({
              ...l,
              ...(l.stacktrace && {
                stacktrace: o(l.stacktrace)
              })
            }))
          }
        };
      } catch {
        return i;
      }
    }
    function o(i) {
      return {
        ...i,
        frames: i?.frames?.map(l => s(l))
      };
    }
    return {
      name: INTEGRATION_NAME8,
      processEvent(i) {
        let l = i;
        return i.exception && Array.isArray(i.exception.values) && (l = r(l)), l;
      }
    };
  };
function generateIteratee({
  isBrowser: e,
  root: a,
  prefix: n
}) {
  return t => {
    if (!t.filename) return t;
    const s = /^[a-zA-Z]:\\/.test(t.filename) || t.filename.includes("\\") && !t.filename.includes("/"),
      r = /^\//.test(t.filename);
    if (e) {
      if (a) {
        const o = t.filename;
        o.indexOf(a) === 0 && (t.filename = o.replace(a, n));
      }
    } else if (s || r) {
      const o = s ? t.filename.replace(/^[a-zA-Z]:/, "").replace(/\\/g, "/") : t.filename,
        i = a ? relative2(a, o) : basename3(o);
      t.filename = `${n}${i}`;
    }
    return t;
  };
}
var AUTH_OPERATIONS_TO_INSTRUMENT = ["reauthenticate", "signInAnonymously", "signInWithOAuth", "signInWithIdToken", "signInWithOtp", "signInWithPassword", "signInWithSSO", "signOut", "signUp", "verifyOtp"],
  AUTH_ADMIN_OPERATIONS_TO_INSTRUMENT = ["createUser", "deleteUser", "listUsers", "getUserById", "updateUserById", "inviteUserByEmail"],
  FILTER_MAPPINGS = {
    eq: "eq",
    neq: "neq",
    gt: "gt",
    gte: "gte",
    lt: "lt",
    lte: "lte",
    like: "like",
    "like(all)": "likeAllOf",
    "like(any)": "likeAnyOf",
    ilike: "ilike",
    "ilike(all)": "ilikeAllOf",
    "ilike(any)": "ilikeAnyOf",
    is: "is",
    in: "in",
    cs: "contains",
    cd: "containedBy",
    sr: "rangeGt",
    nxl: "rangeGte",
    sl: "rangeLt",
    nxr: "rangeLte",
    adj: "rangeAdjacent",
    ov: "overlaps",
    fts: "",
    plfts: "plain",
    phfts: "phrase",
    wfts: "websearch",
    not: "not"
  },
  DB_OPERATIONS_TO_INSTRUMENT = ["select", "insert", "upsert", "update", "delete"];
function markAsInstrumented(e) {
  try {
    e.__SENTRY_INSTRUMENTED__ = !0;
  } catch {}
}
function isInstrumented(e) {
  try {
    return e.__SENTRY_INSTRUMENTED__;
  } catch {
    return !1;
  }
}
function extractOperation(e, a = {}) {
  switch (e) {
    case "GET":
      return "select";
    case "POST":
      return a.Prefer?.includes("resolution=") ? "upsert" : "insert";
    case "PATCH":
      return "update";
    case "DELETE":
      return "delete";
    default:
      return "<unknown-op>";
  }
}
function translateFiltersIntoMethods(e, a) {
  if (a === "" || a === "*") return "select(*)";
  if (e === "select") return `select(${a})`;
  if (e === "or" || e.endsWith(".or")) return `${e}${a}`;
  const [n, ...t] = a.split(".");
  let s;
  return n?.startsWith("fts") ? s = "textSearch" : n?.startsWith("plfts") ? s = "textSearch[plain]" : n?.startsWith("phfts") ? s = "textSearch[phrase]" : n?.startsWith("wfts") ? s = "textSearch[websearch]" : s = n && FILTER_MAPPINGS[n] || "filter", `${s}(${e}, ${t.join(".")})`;
}
function instrumentAuthOperation(e, a = !1) {
  return new Proxy(e, {
    apply(n, t, s) {
      return startSpan({
        name: `auth ${a ? "(admin) " : ""}${e.name}`,
        attributes: {
          [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.supabase",
          [SEMANTIC_ATTRIBUTE_SENTRY_OP]: "db",
          "db.system": "postgresql",
          "db.operation": `auth.${a ? "admin." : ""}${e.name}`
        }
      }, r => Reflect.apply(n, t, s).then(o => (o && typeof o == "object" && "error" in o && o.error ? (r.setStatus({
        code: SPAN_STATUS_ERROR
      }), captureException(o.error, {
        mechanism: {
          handled: !1,
          type: "auto.db.supabase.auth"
        }
      })) : r.setStatus({
        code: SPAN_STATUS_OK
      }), r.end(), o)).catch(o => {
        throw r.setStatus({
          code: SPAN_STATUS_ERROR
        }), r.end(), captureException(o, {
          mechanism: {
            handled: !1,
            type: "auto.db.supabase.auth"
          }
        }), o;
      }).then(...s));
    }
  });
}
function instrumentSupabaseAuthClient(e) {
  const a = e.auth;
  if (!(!a || isInstrumented(e.auth))) {
    for (const n of AUTH_OPERATIONS_TO_INSTRUMENT) {
      const t = a[n];
      t && typeof e.auth[n] == "function" && (e.auth[n] = instrumentAuthOperation(t));
    }
    for (const n of AUTH_ADMIN_OPERATIONS_TO_INSTRUMENT) {
      const t = a.admin[n];
      t && typeof e.auth.admin[n] == "function" && (e.auth.admin[n] = instrumentAuthOperation(t, !0));
    }
    markAsInstrumented(e.auth);
  }
}
function instrumentSupabaseClientConstructor(e) {
  isInstrumented(e.prototype.from) || (e.prototype.from = new Proxy(e.prototype.from, {
    apply(a, n, t) {
      const s = Reflect.apply(a, n, t),
        r = s.constructor;
      return instrumentPostgRESTQueryBuilder(r), s;
    }
  }), markAsInstrumented(e.prototype.from));
}
function instrumentPostgRESTFilterBuilder(e) {
  isInstrumented(e.prototype.then) || (e.prototype.then = new Proxy(e.prototype.then, {
    apply(a, n, t) {
      const s = DB_OPERATIONS_TO_INSTRUMENT,
        r = n,
        o = extractOperation(r.method, r.headers);
      if (!s.includes(o) || !r?.url?.pathname || typeof r.url.pathname != "string") return Reflect.apply(a, n, t);
      const i = r.url.pathname.split("/"),
        l = i.length > 0 ? i[i.length - 1] : "",
        m = [];
      for (const [_, T] of r.url.searchParams.entries()) m.push(translateFiltersIntoMethods(_, T));
      const d = Object.create(null);
      if (isPlainObject(r.body)) for (const [_, T] of Object.entries(r.body)) d[_] = T;
      const c = `${o === "select" ? "" : `${o}${d ? "(...) " : ""}`}${m.join(" ")} from(${l})`,
        u = {
          "db.table": l,
          "db.schema": r.schema,
          "db.url": r.url.origin,
          "db.sdk": r.headers["X-Client-Info"],
          "db.system": "postgresql",
          "db.operation": o,
          [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.db.supabase",
          [SEMANTIC_ATTRIBUTE_SENTRY_OP]: "db"
        };
      return m.length && (u["db.query"] = m), Object.keys(d).length && (u["db.body"] = d), startSpan({
        name: c,
        attributes: u
      }, _ => Reflect.apply(a, n, []).then(T => {
        if (_ && (T && typeof T == "object" && "status" in T && setHttpStatus(_, T.status || 500), _.end()), T.error) {
          const h = new Error(T.error.message);
          T.error.code && (h.code = T.error.code), T.error.details && (h.details = T.error.details);
          const S = {};
          m.length && (S.query = m), Object.keys(d).length && (S.body = d), captureException(h, y => (y.addEventProcessor(A => (addExceptionMechanism(A, {
            handled: !1,
            type: "auto.db.supabase.postgres"
          }), A)), y.setContext("supabase", S), y));
        }
        const v = {
            type: "supabase",
            category: `db.${o}`,
            message: c
          },
          g = {};
        return m.length && (g.query = m), Object.keys(d).length && (g.body = d), Object.keys(g).length && (v.data = g), addBreadcrumb(v), T;
      }, T => {
        throw _ && (setHttpStatus(_, 500), _.end()), T;
      }).then(...t));
    }
  }), markAsInstrumented(e.prototype.then));
}
function instrumentPostgRESTQueryBuilder(e) {
  for (const a of DB_OPERATIONS_TO_INSTRUMENT) isInstrumented(e.prototype[a]) || (e.prototype[a] = new Proxy(e.prototype[a], {
    apply(n, t, s) {
      const r = Reflect.apply(n, t, s),
        o = r.constructor;
      return DEBUG_BUILD && debug.log(`Instrumenting ${a} operation's PostgRESTFilterBuilder`), instrumentPostgRESTFilterBuilder(o), r;
    }
  }), markAsInstrumented(e.prototype[a]));
}
var instrumentSupabaseClient = e => {
    if (!e) {
      DEBUG_BUILD && debug.warn("Supabase integration was not installed because no Supabase client was provided.");
      return;
    }
    const a = e.constructor === Function ? e : e.constructor;
    instrumentSupabaseClientConstructor(a), instrumentSupabaseAuthClient(e);
  },
  INTEGRATION_NAME9 = "Supabase",
  _supabaseIntegration = e => ({
    setupOnce() {
      instrumentSupabaseClient(e);
    },
    name: INTEGRATION_NAME9
  }),
  supabaseIntegration = e => _supabaseIntegration(e.supabaseClient),
  DEFAULT_LIMIT2 = 10,
  INTEGRATION_NAME10 = "ZodErrors";
function originalExceptionIsZodError(e) {
  return isError(e) && e.name === "ZodError" && Array.isArray(e.issues);
}
function flattenIssue(e) {
  return {
    ...e,
    path: "path" in e && Array.isArray(e.path) ? e.path.join(".") : void 0,
    keys: "keys" in e ? JSON.stringify(e.keys) : void 0,
    unionErrors: "unionErrors" in e ? JSON.stringify(e.unionErrors) : void 0
  };
}
function flattenIssuePath(e) {
  return e.map(a => typeof a == "number" ? "<array>" : a).join(".");
}
function formatIssueMessage(e) {
  const a = new Set();
  for (const t of e.issues) {
    const s = flattenIssuePath(t.path);
    s.length > 0 && a.add(s);
  }
  const n = Array.from(a);
  if (n.length === 0) {
    let t = "variable";
    if (e.issues.length > 0) {
      const s = e.issues[0];
      s !== void 0 && "expected" in s && typeof s.expected == "string" && (t = s.expected);
    }
    return `Failed to validate ${t}`;
  }
  return `Failed to validate keys: ${truncate(n.join(", "), 100)}`;
}
function applyZodErrorsToEvent(e, a = !1, n, t) {
  if (!n.exception?.values || !t.originalException || !originalExceptionIsZodError(t.originalException) || t.originalException.issues.length === 0) return n;
  try {
    const r = (a ? t.originalException.issues : t.originalException.issues.slice(0, e)).map(flattenIssue);
    return a && (Array.isArray(t.attachments) || (t.attachments = []), t.attachments.push({
      filename: "zod_issues.json",
      data: JSON.stringify({
        issues: r
      })
    })), {
      ...n,
      exception: {
        ...n.exception,
        values: [{
          ...n.exception.values[0],
          value: formatIssueMessage(t.originalException)
        }, ...n.exception.values.slice(1)]
      },
      extra: {
        ...n.extra,
        "zoderror.issues": r.slice(0, e)
      }
    };
  } catch (s) {
    return {
      ...n,
      extra: {
        ...n.extra,
        "zoderrors sentry integration parse error": {
          message: "an exception was thrown while processing ZodError within applyZodErrorsToEvent()",
          error: s instanceof Error ? `${s.name}: ${s.message}
${s.stack}` : "unknown"
        }
      }
    };
  }
}
var _zodErrorsIntegration = (e = {}) => {
    const a = e.limit ?? DEFAULT_LIMIT2;
    return {
      name: INTEGRATION_NAME10,
      processEvent(n, t) {
        return applyZodErrorsToEvent(a, e.saveZodIssuesAsAttachment, n, t);
      }
    };
  },
  zodErrorsIntegration = _zodErrorsIntegration,
  thirdPartyErrorFilterIntegration = e => ({
    name: "ThirdPartyErrorsFilter",
    setup(a) {
      a.on("beforeEnvelope", n => {
        forEachEnvelopeItem(n, (t, s) => {
          if (s === "event") {
            const r = Array.isArray(t) ? t[1] : void 0;
            r && (stripMetadataFromStackFrames(r), t[1] = r);
          }
        });
      }), a.on("applyFrameMetadata", n => {
        if (n.type) return;
        const t = a.getOptions().stackParser;
        addMetadataToStackFrames(t, n);
      });
    },
    processEvent(a) {
      const n = getBundleKeysForAllFramesWithFilenames(a);
      if (n) {
        const t = e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "apply-tag-if-contains-third-party-frames" ? "some" : "every";
        if (n[t](r => !r.some(o => e.filterKeys.includes(o)))) {
          if (e.behaviour === "drop-error-if-contains-third-party-frames" || e.behaviour === "drop-error-if-exclusively-contains-third-party-frames") return null;
          a.tags = {
            ...a.tags,
            third_party_code: !0
          };
        }
      }
      return a;
    }
  });
function getBundleKeysForAllFramesWithFilenames(e) {
  const a = getFramesFromEvent(e);
  if (a) return a.filter(n => !!n.filename && (n.lineno ?? n.colno) != null).map(n => n.module_metadata ? Object.keys(n.module_metadata).filter(t => t.startsWith(BUNDLER_PLUGIN_APP_KEY_PREFIX)).map(t => t.slice(BUNDLER_PLUGIN_APP_KEY_PREFIX.length)) : []);
}
var BUNDLER_PLUGIN_APP_KEY_PREFIX = "_sentryBundlerPluginAppKey:",
  INTEGRATION_NAME11 = "Console",
  consoleIntegration = (e = {}) => {
    const a = new Set(e.levels || CONSOLE_LEVELS);
    return {
      name: INTEGRATION_NAME11,
      setup(n) {
        addConsoleInstrumentationHandler(({
          args: t,
          level: s
        }) => {
          getClient() !== n || !a.has(s) || addConsoleBreadcrumb(s, t);
        });
      }
    };
  };
function addConsoleBreadcrumb(e, a) {
  const n = {
    category: "console",
    data: {
      arguments: a,
      logger: "console"
    },
    level: severityLevelFromString(e),
    message: formatConsoleArgs(a)
  };
  if (e === "assert") if (a[0] === !1) {
    const t = a.slice(1);
    n.message = t.length > 0 ? `Assertion failed: ${formatConsoleArgs(t)}` : "Assertion failed", n.data.arguments = t;
  } else return;
  addBreadcrumb(n, {
    input: a,
    level: e
  });
}
function formatConsoleArgs(e) {
  return "util" in GLOBAL_OBJ && typeof GLOBAL_OBJ.util.format == "function" ? GLOBAL_OBJ.util.format(...e) : safeJoin(e, " ");
}
var _INTERNAL_FLAG_BUFFER_SIZE = 100,
  _INTERNAL_MAX_FLAGS_PER_SPAN = 10,
  SPAN_FLAG_ATTRIBUTE_PREFIX = "flag.evaluation.";
function _INTERNAL_copyFlagsFromScopeToEvent(e) {
  const n = getCurrentScope().getScopeData().contexts.flags,
    t = n ? n.values : [];
  return t.length && (e.contexts === void 0 && (e.contexts = {}), e.contexts.flags = {
    values: [...t]
  }), e;
}
function _INTERNAL_insertFlagToScope(e, a, n = _INTERNAL_FLAG_BUFFER_SIZE) {
  const t = getCurrentScope().getScopeData().contexts;
  t.flags || (t.flags = {
    values: []
  });
  const s = t.flags.values;
  _INTERNAL_insertToFlagBuffer(s, e, a, n);
}
function _INTERNAL_insertToFlagBuffer(e, a, n, t) {
  if (typeof n != "boolean") return;
  if (e.length > t) {
    DEBUG_BUILD && debug.error(`[Feature Flags] insertToFlagBuffer called on a buffer larger than maxSize=${t}`);
    return;
  }
  const s = e.findIndex(r => r.flag === a);
  s !== -1 && e.splice(s, 1), e.length === t && e.shift(), e.push({
    flag: a,
    result: n
  });
}
function _INTERNAL_addFeatureFlagToActiveSpan(e, a, n = _INTERNAL_MAX_FLAGS_PER_SPAN) {
  if (typeof a != "boolean") return;
  const t = getActiveSpan();
  if (!t) return;
  const s = spanToJSON(t).data;
  if (`${SPAN_FLAG_ATTRIBUTE_PREFIX}${e}` in s) {
    t.setAttribute(`${SPAN_FLAG_ATTRIBUTE_PREFIX}${e}`, a);
    return;
  }
  Object.keys(s).filter(o => o.startsWith(SPAN_FLAG_ATTRIBUTE_PREFIX)).length < n && t.setAttribute(`${SPAN_FLAG_ATTRIBUTE_PREFIX}${e}`, a);
}
var featureFlagsIntegration = () => ({
    name: "FeatureFlags",
    processEvent(e, a, n) {
      return _INTERNAL_copyFlagsFromScopeToEvent(e);
    },
    addFeatureFlag(e, a) {
      _INTERNAL_insertFlagToScope(e, a), _INTERNAL_addFeatureFlagToActiveSpan(e, a);
    }
  }),
  growthbookIntegration = ({
    growthbookClass: e
  }) => ({
    name: "GrowthBook",
    setupOnce() {
      const a = e.prototype;
      typeof a.isOn == "function" && fill(a, "isOn", _wrapAndCaptureBooleanResult), typeof a.getFeatureValue == "function" && fill(a, "getFeatureValue", _wrapAndCaptureBooleanResult);
    },
    processEvent(a, n, t) {
      return _INTERNAL_copyFlagsFromScopeToEvent(a);
    }
  });
function _wrapAndCaptureBooleanResult(e) {
  return function (...a) {
    const n = a[0],
      t = e.apply(this, a);
    return typeof n == "string" && typeof t == "boolean" && (_INTERNAL_insertFlagToScope(n, t), _INTERNAL_addFeatureFlagToActiveSpan(n, t)), t;
  };
}
function formatConsoleArgs2(e, a, n) {
  return "util" in GLOBAL_OBJ && typeof GLOBAL_OBJ.util.format == "function" ? GLOBAL_OBJ.util.format(...e) : safeJoinConsoleArgs(e, a, n);
}
function safeJoinConsoleArgs(e, a, n) {
  return e.map(t => isPrimitive(t) ? String(t) : JSON.stringify(normalize2(t, a, n))).join(" ");
}
function hasConsoleSubstitutions(e) {
  return /%[sdifocO]/.test(e);
}
function createConsoleTemplateAttributes(e, a) {
  const n = {},
    t = new Array(a.length).fill("{}").join(" ");
  return n["sentry.message.template"] = `${e} ${t}`, a.forEach((s, r) => {
    n[`sentry.message.parameter.${r}`] = s;
  }), n;
}
var INTEGRATION_NAME12 = "ConsoleLogs",
  DEFAULT_ATTRIBUTES = {
    [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.log.console"
  },
  _consoleLoggingIntegration = (e = {}) => {
    const a = e.levels || CONSOLE_LEVELS;
    return {
      name: INTEGRATION_NAME12,
      setup(n) {
        const {
          enableLogs: t,
          normalizeDepth: s = 3,
          normalizeMaxBreadth: r = 1e3
        } = n.getOptions();
        if (!t) {
          DEBUG_BUILD && debug.warn("`enableLogs` is not enabled, ConsoleLogs integration disabled");
          return;
        }
        addConsoleInstrumentationHandler(({
          args: o,
          level: i
        }) => {
          if (getClient() !== n || !a.includes(i)) return;
          const l = o[0],
            m = o.slice(1);
          if (i === "assert") {
            if (!l) {
              const _ = m.length > 0 ? `Assertion failed: ${formatConsoleArgs2(m, s, r)}` : "Assertion failed";
              _INTERNAL_captureLog({
                level: "error",
                message: _,
                attributes: DEFAULT_ATTRIBUTES
              });
            }
            return;
          }
          const d = i === "log",
            c = o.length > 1 && typeof o[0] == "string" && !hasConsoleSubstitutions(o[0]),
            u = {
              ...DEFAULT_ATTRIBUTES,
              ...(c ? createConsoleTemplateAttributes(l, m) : {})
            };
          _INTERNAL_captureLog({
            level: d ? "info" : i,
            message: formatConsoleArgs2(o, s, r),
            severityNumber: d ? 10 : void 0,
            attributes: u
          });
        });
      }
    };
  },
  consoleLoggingIntegration = _consoleLoggingIntegration,
  RESPONSES_TOOL_CALL_EVENT_TYPES = ["response.output_item.added", "response.function_call_arguments.delta", "response.function_call_arguments.done", "response.output_item.done"],
  RESPONSE_EVENT_TYPES = ["response.created", "response.in_progress", "response.failed", "response.completed", "response.incomplete", "response.queued", "response.output_text.delta", ...RESPONSES_TOOL_CALL_EVENT_TYPES],
  SentryError = class extends Error {
    constructor(e, a = "warn") {
      super(e), this.message = e, this.logLevel = a;
    }
  },
  jsonStringifyContextStack = [],
  jsonParseContextStack = [];
function withJSONStringifyContext(e, a) {
  jsonStringifyContextStack.push(e);
  try {
    return a();
  } finally {
    jsonStringifyContextStack.pop();
  }
}
function withJSONParseContext(e, a) {
  jsonParseContextStack.push(e);
  try {
    return a();
  } finally {
    jsonParseContextStack.pop();
  }
}
var LazyPromise = class {
    constructor() {
      this._actual = null, this._actualOk = null, this._actualErr = null, this._hasValue = !1, this._value = null, this._hasErr = !1, this._err = null;
    }
    get [Symbol.toStringTag]() {
      return this.toString();
    }
    _ensureActual() {
      return this._actual || (this._actual = new Promise((e, a) => {
        this._actualOk = e, this._actualErr = a, this._hasValue && this._actualOk(this._value), this._hasErr && this._actualErr(this._err);
      })), this._actual;
    }
    resolveOk(e) {
      this._hasValue || this._hasErr || (this._hasValue = !0, this._value = e, this._actual && this._actualOk(e));
    }
    resolveErr(e) {
      this._hasValue || this._hasErr || (this._hasErr = !0, this._err = e, this._actual ? this._actualErr(e) : onUnexpectedError(e));
    }
    then(e, a) {
      return this._ensureActual().then(e, a);
    }
    catch(e) {
      return this._ensureActual().then(void 0, e);
    }
    finally(e) {
      return this._ensureActual().finally(e);
    }
  },
  CanceledLazyPromise = class extends LazyPromise {
    constructor() {
      super(), this._hasErr = !0, this._err = new CancellationError();
    }
  },
  _rpcNetworkDevtoolsEnabled = !1;
function isRpcNetworkDevtoolsEnabled() {
  return _rpcNetworkDevtoolsEnabled;
}
var _a3, _b3;
function safeStringify(e, a) {
  try {
    return JSON.stringify(e, a);
  } catch {
    return "null";
  }
}
function parse2(e, a = null, n) {
  return n ? withJSONParseContext(n, () => JSON.parse(e, a)) : JSON.parse(e, a);
}
var refSymbolName = "$$ref$$",
  undefinedRef = {
    [refSymbolName]: -1
  };
function stringifyJsonWithBufferRefs(e, a = null, n = !1) {
  const t = [];
  return {
    jsonString: (n ? safeStringify : JSON.stringify)(e, (r, o) => {
      if (typeof o > "u") return undefinedRef;
      if (typeof o == "object") {
        if (o instanceof VSBuffer) {
          const i = t.push(o) - 1;
          return {
            [refSymbolName]: i
          };
        }
        if (a) return a(r, o);
      }
      return o;
    }),
    referencedBuffers: t
  };
}
function parseJsonAndRestoreBufferRefs(e, a, n, t) {
  return parse2(e, (s, r) => {
    if (r) {
      const o = r[refSymbolName];
      if (typeof o == "number") return a[o];
      if (n && r.$mid === MarshalledId.Uri) return n.transformIncoming(r);
    }
    return r;
  }, t);
}
function stringify(e, a) {
  return JSON.stringify(e, a);
}
var SAFE_COMMAND_ID = /^[\w\-.:]+$/;
function extractRpcContextMetadata(e, a) {
  if ((e.endsWith(".$acceptValue") || e.endsWith(".$initializeExtensionStorage") || e.endsWith(".$setValue")) && a.length >= 2 && typeof a[1] == "string") return {
    extensionId: a[1]
  };
  if ((e === "MainThreadCommands.$executeCommand" || e === "ExtHostCommands.$executeContributedCommand") && typeof a[0] == "string" && a[0].length > 0 && a[0].length <= RPC_DESCRIBE_LABEL_MAX_LENGTH && SAFE_COMMAND_ID.test(a[0])) return {
    commandId: a[0]
  };
  if (e === "ExtHostDocuments.$acceptModelChanged" && a.length >= 2 && a[1] && typeof a[1] == "object") {
    const n = a[1],
      t = Array.isArray(n.changes) ? n.changes : void 0;
    let s;
    if (t) {
      s = 0;
      for (const r of t) {
        const o = typeof r?.text == "string" ? r.text.length : 0;
        o > s && (s = o);
      }
    }
    return {
      uriScheme: typeof a[0]?.scheme == "string" ? a[0].scheme : void 0,
      isFlush: typeof n.isFlush == "boolean" ? n.isFlush : void 0,
      numChanges: t?.length,
      maxChangeLength: s
    };
  }
  return {};
}
var RPC_DESCRIBE_LABEL_MAX_LENGTH = 96;
function describeRPCCall(e, a) {
  switch (e) {
    case "ExtHostCommands.$executeContributedCommand":
    case "ExtHostCursor.$getEverythingProviderRunCommand":
      {
        const n = a.length > 0 ? a[0] : void 0;
        return typeof n == "string" && n.length > 0 && n.length <= RPC_DESCRIBE_LABEL_MAX_LENGTH ? `${e}[${n}]` : e;
      }
    default:
      return e;
  }
}
var RPC_NEVER_REPLY_BY_DESIGN = new Set(["ExtHostTunnelService.$registerCandidateFinder"]);
function createURIReplacer(e) {
  return e ? (a, n) => n && n.$mid === MarshalledId.Uri ? e.transformOutgoing(n) : n : null;
}
var _rpcChannelHistoryEnabled = !1,
  _rpcRequestStartedReportingEnabled = !1;
function setRpcRequestStartedReportingEnabled(e) {
  _rpcRequestStartedReportingEnabled = e;
}
var _rpcIncomingDrainThresholdMs = 0;
function extractDrainCommandLabel(e, a) {
  const n = e === "MainThreadCommands.$executeCommand";
  if (!n && e !== "MainThreadCommands.$fireCommandActivationEvent") return;
  const t = a[0];
  if (!(typeof t != "string" || t.length === 0 || t.length > RPC_DESCRIBE_LABEL_MAX_LENGTH || !SAFE_COMMAND_ID.test(t))) {
    if (n && t === "setContext") {
      const s = Array.isArray(a[1]) ? a[1][0] : void 0;
      if (typeof s == "string" && s.length > 0 && s.length <= RPC_DESCRIBE_LABEL_MAX_LENGTH && SAFE_COMMAND_ID.test(s)) return `setContext:${s}`;
    }
    return t;
  }
}
var _IncomingMessageDrainTracker = class na {
  constructor(a, n) {
    this._getThresholdMs = a, this._onReport = n, this._runStartMs = -1, this._lastEndMs = -1, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._lastReportMs = -1, this._messageCounts = new Map(), this._commandCounts = new Map();
  }
  onMessageStart(a, n) {
    (this._runStartMs < 0 || a - this._lastEndMs > na.BREAK_GAP_MS) && (this._runStartMs = a, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._messageCounts.clear(), this._commandCounts.clear()), this._messageCount++, this._totalBytes += n;
  }
  noteLabel(a) {
    const n = this._messageCounts.get(a);
    n !== void 0 ? this._messageCounts.set(a, n + 1) : this._messageCounts.size < na.MAX_TRACKED_LABELS ? this._messageCounts.set(a, 1) : this._truncated = !0;
  }
  noteCommand(a, n) {
    const t = this._commandCounts.get(a);
    t !== void 0 ? (t.count++, t.bytes += n) : this._commandCounts.size < na.MAX_TRACKED_COMMANDS ? this._commandCounts.set(a, {
      count: 1,
      bytes: n
    }) : this._commandsTruncated = !0;
  }
  onMessageEnd(a) {
    if (this._lastEndMs = a, this._reportedForRun) return;
    const n = this._getThresholdMs();
    if (n <= 0) return;
    const t = a - this._runStartMs;
    if (!(t < n) && (this._reportedForRun = !0, !(this._lastReportMs >= 0 && a - this._lastReportMs < na.REPORT_COOLDOWN_MS))) {
      this._lastReportMs = a;
      try {
        this._onReport({
          durationMs: t,
          messageCount: this._messageCount,
          totalBytes: this._totalBytes,
          messageCounts: this._messageCounts,
          commandCounts: this._commandCounts,
          truncated: this._truncated,
          commandsTruncated: this._commandsTruncated
        });
      } catch {}
    }
  }
};
_IncomingMessageDrainTracker.BREAK_GAP_MS = 50, _IncomingMessageDrainTracker.MAX_TRACKED_LABELS = 256, _IncomingMessageDrainTracker.MAX_TRACKED_COMMANDS = 64, _IncomingMessageDrainTracker.REPORT_COOLDOWN_MS = 6e4;
var IncomingMessageDrainTracker = _IncomingMessageDrainTracker,
  _IncomingMessageIngressGovernor = class Ht {
    constructor() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
    shouldDefer(a) {
      return this._lastEndMs >= 0 && a - this._lastEndMs > IncomingMessageDrainTracker.BREAK_GAP_MS && (this._runAccumMs = 0), this._runAccumMs > Ht.SYNC_BUDGET_MS;
    }
    noteDispatched(a, n) {
      this._runAccumMs += n - a, this._lastEndMs = n;
    }
    reset() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
  };
_IncomingMessageIngressGovernor.clockNow = globalThis.performance && typeof globalThis.performance.now == "function" ? globalThis.performance.now.bind(globalThis.performance) : Date.now, _IncomingMessageIngressGovernor.SYNC_BUDGET_MS = 32;