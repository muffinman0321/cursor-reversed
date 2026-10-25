var require_eventsource = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/lib/web/eventsource/eventsource.js"(exports2, module2) {
    "use strict";

    var {
      pipeline
    } = require("node:stream");
    var {
      fetching
    } = require_fetch();
    var {
      makeRequest
    } = require_request2();
    var {
      webidl
    } = require_webidl();
    var {
      EventSourceStream
    } = require_eventsource_stream();
    var {
      parseMIMEType
    } = require_data_url();
    var {
      createFastMessageEvent
    } = require_events();
    var {
      isNetworkError
    } = require_response();
    var {
      delay: delay3
    } = require_util10();
    var {
      kEnumerableProperty
    } = require_util3();
    var {
      environmentSettingsObject
    } = require_util4();
    var experimentalWarned = false;
    var defaultReconnectionTime = 3e3;
    var CONNECTING = 0;
    var OPEN = 1;
    var CLOSED = 2;
    var ANONYMOUS = "anonymous";
    var USE_CREDENTIALS = "use-credentials";
    var EventSource2 = class _EventSource extends EventTarget {
      #events = {
        open: null,
        error: null,
        message: null
      };
      #url = null;
      #withCredentials = false;
      #readyState = CONNECTING;
      #request = null;
      #controller = null;
      #dispatcher;
      #state;
      constructor(url2, eventSourceInitDict = {}) {
        super();
        webidl.util.markAsUncloneable(this);
        const prefix = "EventSource constructor";
        webidl.argumentLengthCheck(arguments, 1, prefix);
        if (!experimentalWarned) {
          experimentalWarned = true;
          process.emitWarning("EventSource is experimental, expect them to change at any time.", {
            code: "UNDICI-ES"
          });
        }
        url2 = webidl.converters.USVString(url2, prefix, "url");
        eventSourceInitDict = webidl.converters.EventSourceInitDict(eventSourceInitDict, prefix, "eventSourceInitDict");
        this.#dispatcher = eventSourceInitDict.dispatcher;
        this.#state = {
          lastEventId: "",
          reconnectionTime: defaultReconnectionTime
        };
        const settings = environmentSettingsObject;
        let urlRecord;
        try {
          urlRecord = new URL(url2, settings.settingsObject.baseUrl);
          this.#state.origin = urlRecord.origin;
        } catch (e) {
          throw new DOMException(e, "SyntaxError");
        }
        this.#url = urlRecord.href;
        let corsAttributeState = ANONYMOUS;
        if (eventSourceInitDict.withCredentials) {
          corsAttributeState = USE_CREDENTIALS;
          this.#withCredentials = true;
        }
        const initRequest = {
          redirect: "follow",
          keepalive: true,
          mode: "cors",
          credentials: corsAttributeState === "anonymous" ? "same-origin" : "omit",
          referrer: "no-referrer"
        };
        initRequest.client = environmentSettingsObject.settingsObject;
        initRequest.headersList = [["accept", {
          name: "accept",
          value: "text/event-stream"
        }]];
        initRequest.cache = "no-store";
        initRequest.initiator = "other";
        initRequest.urlList = [new URL(this.#url)];
        this.#request = makeRequest(initRequest);
        this.#connect();
      }
      get readyState() {
        return this.#readyState;
      }
      get url() {
        return this.#url;
      }
      get withCredentials() {
        return this.#withCredentials;
      }
      #connect() {
        if (this.#readyState === CLOSED) return;
        this.#readyState = CONNECTING;
        const fetchParams = {
          request: this.#request,
          dispatcher: this.#dispatcher
        };
        const processEventSourceEndOfBody = response => {
          if (isNetworkError(response)) {
            this.dispatchEvent(new Event("error"));
            this.close();
          }
          this.#reconnect();
        };
        fetchParams.processResponseEndOfBody = processEventSourceEndOfBody;
        fetchParams.processResponse = response => {
          if (isNetworkError(response)) {
            if (response.aborted) {
              this.close();
              this.dispatchEvent(new Event("error"));
              return;
            } else {
              this.#reconnect();
              return;
            }
          }
          const contentType = response.headersList.get("content-type", true);
          const mimeType = contentType !== null ? parseMIMEType(contentType) : "failure";
          const contentTypeValid = mimeType !== "failure" && mimeType.essence === "text/event-stream";
          if (response.status !== 200 || contentTypeValid === false) {
            this.close();
            this.dispatchEvent(new Event("error"));
            return;
          }
          this.#readyState = OPEN;
          this.dispatchEvent(new Event("open"));
          this.#state.origin = response.urlList[response.urlList.length - 1].origin;
          const eventSourceStream = new EventSourceStream({
            eventSourceSettings: this.#state,
            push: event => {
              this.dispatchEvent(createFastMessageEvent(event.type, event.options));
            }
          });
          pipeline(response.body.stream, eventSourceStream, error3 => {
            if (error3?.aborted === false) {
              this.close();
              this.dispatchEvent(new Event("error"));
            }
          });
        };
        this.#controller = fetching(fetchParams);
      }
      async #reconnect() {
        if (this.#readyState === CLOSED) return;
        this.#readyState = CONNECTING;
        this.dispatchEvent(new Event("error"));
        await delay3(this.#state.reconnectionTime);
        if (this.#readyState !== CONNECTING) return;
        if (this.#state.lastEventId.length) {
          this.#request.headersList.set("last-event-id", this.#state.lastEventId, true);
        }
        this.#connect();
      }
      close() {
        webidl.brandCheck(this, _EventSource);
        if (this.#readyState === CLOSED) return;
        this.#readyState = CLOSED;
        this.#controller.abort();
        this.#request = null;
      }
      get onopen() {
        return this.#events.open;
      }
      set onopen(fn) {
        if (this.#events.open) {
          this.removeEventListener("open", this.#events.open);
        }
        if (typeof fn === "function") {
          this.#events.open = fn;
          this.addEventListener("open", fn);
        } else {
          this.#events.open = null;
        }
      }
      get onmessage() {
        return this.#events.message;
      }
      set onmessage(fn) {
        if (this.#events.message) {
          this.removeEventListener("message", this.#events.message);
        }
        if (typeof fn === "function") {
          this.#events.message = fn;
          this.addEventListener("message", fn);
        } else {
          this.#events.message = null;
        }
      }
      get onerror() {
        return this.#events.error;
      }
      set onerror(fn) {
        if (this.#events.error) {
          this.removeEventListener("error", this.#events.error);
        }
        if (typeof fn === "function") {
          this.#events.error = fn;
          this.addEventListener("error", fn);
        } else {
          this.#events.error = null;
        }
      }
    };
    var constantsPropertyDescriptors = {
      CONNECTING: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        value: CONNECTING,
        writable: false
      },
      OPEN: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        value: OPEN,
        writable: false
      },
      CLOSED: {
        __proto__: null,
        configurable: false,
        enumerable: true,
        value: CLOSED,
        writable: false
      }
    };
    Object.defineProperties(EventSource2, constantsPropertyDescriptors);
    Object.defineProperties(EventSource2.prototype, constantsPropertyDescriptors);
    Object.defineProperties(EventSource2.prototype, {
      close: kEnumerableProperty,
      onerror: kEnumerableProperty,
      onmessage: kEnumerableProperty,
      onopen: kEnumerableProperty,
      readyState: kEnumerableProperty,
      url: kEnumerableProperty,
      withCredentials: kEnumerableProperty
    });
    webidl.converters.EventSourceInitDict = webidl.dictionaryConverter([{
      key: "withCredentials",
      converter: webidl.converters.boolean,
      defaultValue: () => false
    }, {
      key: "dispatcher",
      converter: webidl.converters.any
    }]);
    module2.exports = {
      EventSource: EventSource2,
      defaultReconnectionTime
    };
  }
});
var require_undici = __commonJS({
  "../../node_modules/.pnpm/undici@6.28.0/node_modules/undici/index.js"(exports2, module2) {
    "use strict";

    var Client2 = require_client();
    var Dispatcher = require_dispatcher();
    var Pool = require_pool();
    var BalancedPool = require_balanced_pool();
    var Agent2 = require_agent();
    var ProxyAgent = require_proxy_agent();
    var EnvHttpProxyAgent = require_env_http_proxy_agent();
    var RetryAgent = require_retry_agent();
    var errors = require_errors2();
    var util2 = require_util3();
    var {
      InvalidArgumentError: InvalidArgumentError3
    } = errors;
    var api = require_api();
    var buildConnector = require_connect2();
    var MockClient = require_mock_client();
    var MockAgent = require_mock_agent();
    var MockPool = require_mock_pool();
    var mockErrors = require_mock_errors();
    var RetryHandler = require_retry_handler();
    var {
      getGlobalDispatcher,
      setGlobalDispatcher
    } = require_global2();
    var DecoratorHandler = require_decorator_handler();
    var RedirectHandler = require_redirect_handler();
    var createRedirectInterceptor = require_redirect_interceptor();
    Object.assign(Dispatcher.prototype, api);
    module2.exports.Dispatcher = Dispatcher;
    module2.exports.Client = Client2;
    module2.exports.Pool = Pool;
    module2.exports.BalancedPool = BalancedPool;
    module2.exports.Agent = Agent2;
    module2.exports.ProxyAgent = ProxyAgent;
    module2.exports.EnvHttpProxyAgent = EnvHttpProxyAgent;
    module2.exports.RetryAgent = RetryAgent;
    module2.exports.RetryHandler = RetryHandler;
    module2.exports.DecoratorHandler = DecoratorHandler;
    module2.exports.RedirectHandler = RedirectHandler;
    module2.exports.createRedirectInterceptor = createRedirectInterceptor;
    module2.exports.interceptors = {
      redirect: require_redirect(),
      retry: require_retry2(),
      dump: require_dump(),
      dns: require_dns()
    };
    module2.exports.buildConnector = buildConnector;
    module2.exports.errors = errors;
    module2.exports.util = {
      parseHeaders: util2.parseHeaders,
      headerNameToString: util2.headerNameToString
    };
    function makeDispatcher(fn) {
      return (url2, opts, handler) => {
        if (typeof opts === "function") {
          handler = opts;
          opts = null;
        }
        if (!url2 || typeof url2 !== "string" && typeof url2 !== "object" && !(url2 instanceof URL)) {
          throw new InvalidArgumentError3("invalid url");
        }
        if (opts != null && typeof opts !== "object") {
          throw new InvalidArgumentError3("invalid opts");
        }
        if (opts && opts.path != null) {
          if (typeof opts.path !== "string") {
            throw new InvalidArgumentError3("invalid opts.path");
          }
          let path57 = opts.path;
          if (!opts.path.startsWith("/")) {
            path57 = `/${path57}`;
          }
          url2 = new URL(util2.parseOrigin(url2).origin + path57);
        } else {
          if (!opts) {
            opts = typeof url2 === "object" ? url2 : {};
          }
          url2 = util2.parseURL(url2);
        }
        const {
          agent,
          dispatcher = getGlobalDispatcher()
        } = opts;
        if (agent) {
          throw new InvalidArgumentError3("unsupported opts.agent. Did you mean opts.client?");
        }
        return fn.call(dispatcher, {
          ...opts,
          origin: url2.origin,
          path: url2.search ? `${url2.pathname}${url2.search}` : url2.pathname,
          method: opts.method || (opts.body ? "PUT" : "GET")
        }, handler);
      };
    }
    module2.exports.setGlobalDispatcher = setGlobalDispatcher;
    module2.exports.getGlobalDispatcher = getGlobalDispatcher;
    var fetchImpl = require_fetch().fetch;
    module2.exports.fetch = async function fetch2(init, options2 = void 0) {
      try {
        return await fetchImpl(init, options2);
      } catch (err) {
        if (err && typeof err === "object") {
          Error.captureStackTrace(err);
        }
        throw err;
      }
    };
    module2.exports.Headers = require_headers().Headers;
    module2.exports.Response = require_response().Response;
    module2.exports.Request = require_request2().Request;
    module2.exports.FormData = require_formdata().FormData;
    module2.exports.File = globalThis.File ?? require("node:buffer").File;
    module2.exports.FileReader = require_filereader().FileReader;
    var {
      setGlobalOrigin,
      getGlobalOrigin
    } = require_global();
    module2.exports.setGlobalOrigin = setGlobalOrigin;
    module2.exports.getGlobalOrigin = getGlobalOrigin;
    var {
      CacheStorage
    } = require_cachestorage();
    var {
      kConstruct
    } = require_symbols4();
    module2.exports.caches = new CacheStorage(kConstruct);
    var {
      deleteCookie,
      getCookies,
      getSetCookies,
      setCookie
    } = require_cookies();
    module2.exports.deleteCookie = deleteCookie;
    module2.exports.getCookies = getCookies;
    module2.exports.getSetCookies = getSetCookies;
    module2.exports.setCookie = setCookie;
    var {
      parseMIMEType,
      serializeAMimeType
    } = require_data_url();
    module2.exports.parseMIMEType = parseMIMEType;
    module2.exports.serializeAMimeType = serializeAMimeType;
    var {
      CloseEvent,
      ErrorEvent: ErrorEvent2,
      MessageEvent: MessageEvent2
    } = require_events();
    module2.exports.WebSocket = require_websocket().WebSocket;
    module2.exports.CloseEvent = CloseEvent;
    module2.exports.ErrorEvent = ErrorEvent2;
    module2.exports.MessageEvent = MessageEvent2;
    module2.exports.request = makeDispatcher(api.request);
    module2.exports.stream = makeDispatcher(api.stream);
    module2.exports.pipeline = makeDispatcher(api.pipeline);
    module2.exports.connect = makeDispatcher(api.connect);
    module2.exports.upgrade = makeDispatcher(api.upgrade);
    module2.exports.MockClient = MockClient;
    module2.exports.MockPool = MockPool;
    module2.exports.MockAgent = MockAgent;
    module2.exports.mockErrors = mockErrors;
    var {
      EventSource: EventSource2
    } = require_eventsource();
    module2.exports.EventSource = EventSource2;
  }
});
function importUndici() {
  return Promise.resolve().then(() => __toESM(require_undici(), 1));
}
function tryCreateAuthDispatcher(undici) {
  try {
    return createAuthDispatcher(undici, proxyUrl, tryCreateSystemAwareTlsOptions());
  } catch {
    return void 0;
  }
}
function tryCreateSystemAwareTlsOptions() {
  try {
    return createSystemAwareTlsOptions();
  } catch {
    return void 0;
  }
}
function createSystemAwareTlsOptions() {
  const getCACertificates = import_node_tls.default.getCACertificates;
  if (getCACertificates === void 0) return void 0;
  const defaultCertificates = getCACertificates("default");
  const systemCertificates = getCACertificates("system");
  if (systemCertificates.length === 0) return void 0;
  return {
    ca: [...new Set([...defaultCertificates, ...systemCertificates])]
  };
}
function createAuthDispatcher(undici, url2, options2) {
  if (url2 !== void 0 && url2.length > 0) {
    return options2 === void 0 ? new undici.ProxyAgent(url2) : new undici.ProxyAgent({
      uri: url2,
      proxyTls: options2,
      requestTls: options2
    });
  }
  return options2 === void 0 ? void 0 : new undici.Agent({
    connect: options2
  });
}
async function proxyFetch(url2, options2) {
  authTransport ??= importUndici().then(undici => ({
    fetch: undici.fetch,
    dispatcher: tryCreateAuthDispatcher(undici)
  }));
  const {
    fetch: fetch2,
    dispatcher
  } = await authTransport;
  if (dispatcher !== void 0) {
    return fetch2(url2, {
      ...options2,
      dispatcher
    });
  }
  return fetch2(url2, options2);
}
var import_node_tls, proxyUrl, authTransport;
var init_proxy_fetch = __esm({
  "../cursor-config/dist/auth/proxy-fetch.js"() {
    "use strict";

    import_node_tls = __toESM(require("node:tls"), 1);
    proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy || void 0;
  }
});
function stripTrailingSlashes(url2) {
  return url2.replace(/\/+$/, "");
}
function resolveWebsiteUrl(url2) {
  return stripTrailingSlashes(url2 ?? process.env.CURSOR_WEBSITE_URL ?? "https://cursor.com");
}
function resolveApiBaseUrl(url2) {
  return stripTrailingSlashes(url2 ?? process.env.CURSOR_API_BASE_URL ?? "https://api2.cursor.sh");
}
function base64URLEncode(buffer) {
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function sha256(data) {
  return import_node_crypto30.default.createHash("sha256").update(data).digest();
}
function generateUuid() {
  return import_node_crypto30.default.randomUUID();
}
function generateAuthParams(redirectTarget = "cli", websiteUrl = resolveWebsiteUrl(), supportsSelectedTeamLogin = false) {
  const verifierArray = import_node_crypto30.default.randomBytes(32);
  const verifier = base64URLEncode(verifierArray);
  const challengeHash = sha256(verifier);
  const challenge = base64URLEncode(challengeHash);
  const uuid2 = generateUuid();
  const loginUrl = new URL("/loginDeepControl", websiteUrl);
  loginUrl.searchParams.set("challenge", challenge);
  loginUrl.searchParams.set("uuid", uuid2);
  loginUrl.searchParams.set("mode", "login");
  loginUrl.searchParams.set("redirectTarget", redirectTarget);
  if (supportsSelectedTeamLogin) {
    loginUrl.searchParams.set("supportsSelectedTeamLogin", "true");
  }
  return {
    uuid: uuid2,
    challenge,
    verifier,
    loginUrl: loginUrl.toString()
  };
}
function stripCredentialsFromProxyUrl(proxyUrl2) {
  try {
    const url2 = new URL(proxyUrl2);
    url2.username = "";
    url2.password = "";
    return url2.toString();
  } catch {
    return "[proxy URL redacted]";
  }
}
async function exchangeApiKeyForTokens(apiKey, options2) {
  const baseUrl = resolveApiBaseUrl(options2?.endpoint);
  const policyHeaders = await mdmSignInPolicyHeaders();
  const authFetch = options2?.fetch ?? proxyFetch;
  try {
    const headers = createLocalCliModeHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...policyHeaders
    });
    const response = await authFetch(`${baseUrl}/auth/exchange_user_api_key`, {
      method: "POST",
      headers,
      body: JSON.stringify({})
    });
    if (response.status === 403) {
      const body = await response.json().catch(() => void 0);
      if (body?.error === SIGN_IN_POLICY_VIOLATION_ERROR) {
        throw new SignInPolicyViolationError();
      }
      return null;
    }
    if (response.status >= 500) {
      throw new AuthNetworkError(new Error(`exchange_user_api_key returned HTTP ${response.status}`));
    }
    if (!response.ok) return null;
    const authResult = await response.json();
    if (typeof authResult === "object" && authResult !== null && "accessToken" in authResult && "refreshToken" in authResult) {
      return authResult;
    }
    return null;
  } catch (err) {
    if (err instanceof SignInPolicyViolationError || err instanceof AuthNetworkError) {
      throw err;
    }
    throw new AuthNetworkError(err);
  }
}
function isAborted2(signal) {
  return signal?.aborted === true;
}
function sleep2(ms2, signal) {
  return new Promise(resolve31 => {
    if (signal?.aborted === true) {
      resolve31();
      return;
    }
    const onAbort = () => {
      clearTimeout(timer2);
      resolve31();
    };
    const timer2 = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve31();
    }, ms2);
    signal?.addEventListener("abort", onAbort, {
      once: true
    });
  });
}
function clientErrorClass(error3) {
  if (typeof error3 !== "object" || error3 === null) return "unknown";
  const candidate = error3;
  if (typeof candidate.code === "string" && /^[A-Z][A-Z0-9_]{0,63}$/.test(candidate.code)) {
    return candidate.code.includes("TIMEOUT") || candidate.code === "ETIMEDOUT" ? "timeout" : candidate.code;
  }
  if (candidate.cause !== void 0) return clientErrorClass(candidate.cause);
  return "other";
}
async function pollAuthenticationStatus({
  uuid: uuid2,
  verifier,
  apiBaseUrl = resolveApiBaseUrl(),
  signal,
  onGiveUp,
  fetch: authFetch = proxyFetch
}) {
  const pollingEndpoint = `${apiBaseUrl}/auth/poll`;
  const maxAttempts = 150;
  const baseDelay = 1e3;
  const maxDelay = 1e4;
  const backoffMultiplier = 1.2;
  const maxConsecutiveErrors = 3;
  const policyHeaders = await mdmSignInPolicyHeaders();
  let consecutiveErrors = 0;
  let pollAttemptCount = 0;
  let lastHttpStatus;
  let lastClientErrorClass;
  const startedAt = Date.now();
  const giveUp = reason => {
    try {
      onGiveUp?.({
        uuid: uuid2,
        elapsedMs: Math.max(0, Date.now() - startedAt),
        reason,
        lastHttpStatus,
        clientErrorClass: lastClientErrorClass,
        consecutiveErrorCount: consecutiveErrors,
        pollAttemptCount
      });
    } catch {}
    return null;
  };
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (isAborted2(signal)) {
      return giveUp("other");
    }
    pollAttemptCount++;
    try {
      const headers = createLocalCliModeHeaders({
        "Content-Type": "application/json",
        ...policyHeaders
      });
      const response = await authFetch(`${pollingEndpoint}?uuid=${uuid2}&verifier=${verifier}`, {
        headers,
        signal
      });
      lastHttpStatus = response.status;
      lastClientErrorClass = void 0;
      if (response.status === 403) {
        const body = await response.json().catch(() => void 0);
        if (body?.error === SIGN_IN_POLICY_VIOLATION_ERROR) {
          throw new SignInPolicyViolationError();
        }
      }
      if (response.status === 404) {
        consecutiveErrors = 0;
        const delay3 = Math.min(baseDelay * backoffMultiplier ** attempt, maxDelay);
        await sleep2(delay3, signal);
        continue;
      }
      if (!response.ok) {
        consecutiveErrors++;
        if (consecutiveErrors >= maxConsecutiveErrors) {
          return giveUp("three_non_404");
        }
        const delay3 = Math.min(baseDelay * backoffMultiplier ** attempt, maxDelay);
        await sleep2(delay3, signal);
        continue;
      }
      consecutiveErrors = 0;
      const authResult = await response.json();
      if (typeof authResult === "object" && authResult !== null && "accessToken" in authResult && "refreshToken" in authResult) {
        return authResult;
      }
      return giveUp("bad_200");
    } catch (_error) {
      if (_error instanceof SignInPolicyViolationError) {
        throw _error;
      }
      if (isAborted2(signal)) {
        return giveUp("other");
      }
      lastHttpStatus = void 0;
      lastClientErrorClass = clientErrorClass(_error);
      consecutiveErrors++;
      if (consecutiveErrors >= maxConsecutiveErrors) {
        return giveUp("three_non_404");
      }
      const delay3 = Math.min(baseDelay * backoffMultiplier ** attempt, maxDelay);
      await sleep2(delay3, signal);
    }
  }
  return giveUp("other");
}
var import_node_crypto30, AuthNetworkError, LoginManager;
var init_login = __esm({
  "../cursor-config/dist/auth/login.js"() {
    "use strict";

    import_node_crypto30 = __toESM(require("node:crypto"), 1);
    init_request();
    init_mdm_sign_in_policy();
    init_proxy_fetch();
    AuthNetworkError = class extends Error {
      constructor(cause) {
        const rawProxy = process.env.HTTPS_PROXY || process.env.https_proxy;
        const message = "Failed to reach the Cursor API. " + (rawProxy ? `Check that your proxy (${stripCredentialsFromProxyUrl(rawProxy)}) is reachable.` : "If you are behind a corporate proxy, set the HTTPS_PROXY environment variable.");
        super(message);
        this.name = "AuthNetworkError";
        this.cause = cause;
      }
    };
    LoginManager = class {
      constructor(options2) {
        this.redirectTarget = options2?.redirectTarget ?? "cli";
        this.supportsSelectedTeamLogin = options2?.supportsSelectedTeamLogin ?? false;
        this.apiUrl = resolveApiBaseUrl(options2?.apiUrl);
        this.websiteUrl = resolveWebsiteUrl(options2?.websiteUrl);
        this.onPollGiveUp = options2?.onPollGiveUp;
        this.fetch = options2?.fetch;
      }
      startLogin() {
        const authParams = generateAuthParams(this.redirectTarget, this.websiteUrl, this.supportsSelectedTeamLogin);
        return {
          metadata: {
            uuid: authParams.uuid,
            verifier: authParams.verifier
          },
          loginUrl: authParams.loginUrl
        };
      }
      async waitForResult(metadata, signal) {
        return pollAuthenticationStatus({
          uuid: metadata.uuid,
          verifier: metadata.verifier,
          apiBaseUrl: this.apiUrl,
          signal,
          onGiveUp: this.onPollGiveUp,
          fetch: this.fetch
        });
      }
      async loginWithApiKey(apiKey, options2) {
        return exchangeApiKeyForTokens(apiKey, {
          endpoint: options2?.endpoint ?? this.apiUrl,
          fetch: options2?.fetch ?? this.fetch
        });
      }
      async login(linkHandler, signal) {
        const {
          metadata,
          loginUrl
        } = this.startLogin();
        await linkHandler.openUrl(loginUrl);
        return this.waitForResult(metadata, signal);
      }
    };
  }
});
async function resolveAccessTokenWithRefreshPolicy(params) {
  const {
    currentToken,
    ephemeralToken,
    isTokenExpiringSoon: isTokenExpiringSoon3,
    refreshToken
  } = params;
  const sessionToken = ephemeralToken ?? currentToken;
  if (!sessionToken) {
    return await refreshToken();
  }
  if (!isTokenExpiringSoon3(sessionToken)) {
    return sessionToken;
  }
  const refreshedToken = await refreshToken();
  return refreshedToken ?? sessionToken;
}
async function cacheThenPersistAccessToken(params) {
  const {
    accessToken,
    persist,
    setEphemeralToken,
    onPersistError
  } = params;
  setEphemeralToken(accessToken);
  try {
    await persist();
  } catch (error3) {
    onPersistError?.(error3);
  }
}
var init_token_refresh_policy = __esm({
  "../cursor-config/dist/auth/token-refresh-policy.js"() {
    "use strict";
  }
});
var init_auth3 = __esm({
  "../cursor-config/dist/auth/index.js"() {
    "use strict";

    init_login();
    init_token_refresh_policy();
  }
});
function decodeJwt_ONLY_FOR_EXPIRATION_CHECK(token) {
  const base64Payload = token.split(".")[1];
  const payloadBuffer = Buffer.from(base64Payload, "base64");
  return JSON.parse(payloadBuffer.toString());
}
function isTokenExpiringSoon(token) {
  try {
    const decoded = decodeJwt_ONLY_FOR_EXPIRATION_CHECK(token);
    const currentTime = Math.floor(Date.now() / 1e3);
    const expirationTime = decoded.exp;
    return expirationTime - currentTime < 300;
  } catch {
    return true;
  }
}
async function refreshTokenWithApiKey(credentialManager, endpoint) {
  const apiKey = (await credentialManager.getApiKey()) ?? process.env.CURSOR_API_KEY;
  if (!apiKey) {
    return null;
  }
  const loginManager = new LoginManager();
  let authResult;
  try {
    authResult = await loginManager.loginWithApiKey(apiKey, {
      endpoint
    });
  } catch (err) {
    if (err instanceof AuthNetworkError) {
      return null;
    }
    throw err;
  }
  if (authResult?.accessToken && authResult.refreshToken) {
    await cacheThenPersistAccessToken({
      accessToken: authResult.accessToken,
      setEphemeralToken: token => {
        ephemeralAccessToken = token;
      },
      persist: async () => {
        await credentialManager.setAuthentication(authResult.accessToken, authResult.refreshToken, apiKey);
      }
    });
    return authResult.accessToken;
  }
  return null;
}
async function getValidAccessToken(credentialManager, endpoint) {
  const currentToken = (await credentialManager.getAccessToken()) ?? null;
  return await resolveAccessTokenWithRefreshPolicy({
    currentToken,
    ephemeralToken: ephemeralAccessToken,
    isTokenExpiringSoon,
    refreshToken: async () => {
      const apiKey = (await credentialManager.getApiKey()) ?? process.env.CURSOR_API_KEY;
      if (!apiKey) {
        return null;
      }
      return await refreshTokenWithApiKey(credentialManager, endpoint);
    }
  });
}
function envToNumber(name17, fallback3) {
  const raw = process.env[name17];
  if (!raw) return fallback3;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : fallback3;
}
function protoPrivacyToGhostMode(privacyMode) {
  return privacyMode === 0 || privacyMode === 1 || privacyMode === 2;
}
function getPrivacyCacheSafe(provider) {
  const c = provider.get();
  const pc = c.privacyCache;
  if (!pc) return void 0;
  return {
    ghostMode: pc.ghostMode,
    privacyMode: pc.privacyMode,
    updatedAt: pc.updatedAt
  };
}
function maybeRefreshPrivacyCacheInBackground(args) {
  try {
    const now2 = Date.now();
    const maxAgeMs = envToNumber("CURSOR_PRIVACY_CACHE_MAX_AGE_MS", ONE_HOUR_MS);
    const sampleEvery = envToNumber("CURSOR_PRIVACY_SAMPLE_RATE", 10);
    const current = getPrivacyCacheSafe(args.configProvider);
    const isStale = !current || now2 - current.updatedAt > maxAgeMs;
    const doSample = Math.floor(Math.random() * sampleEvery) === 0;
    const shouldRefresh = !current || isStale || doSample;
    if (!shouldRefresh) {
      return;
    }
    void (async () => {
      try {
        const authInterceptor = next => async req => {
          const token = await args.credentialManager.getAccessToken();
          if (token) req.header.set("authorization", `Bearer ${token}`);
          applyLocalCliModeHeader(req.header);
          return next(req);
        };
        const baseUrl = args.baseUrl.endsWith("cursor.sh") ? "https://api2.cursor.sh" : args.baseUrl;
        const transport = createConnectTransport({
          baseUrl,
          httpVersion: "1.1",
          interceptors: [authInterceptor],
          nodeOptions: {
            rejectUnauthorized: !isDev
          }
        });
        const dashboard = createClient(DashboardService, transport);
        const resp = await dashboard.getUserPrivacyMode({
          inferredPrivacyMode: 0
        });
        const newGhost = protoPrivacyToGhostMode(resp.privacyMode);
        await args.configProvider.transform(c => ({
          ...c,
          privacyCache: {
            ghostMode: newGhost,
            privacyMode: resp.privacyMode,
            updatedAt: Date.now()
          }
        }));
      } catch (_e2) {}
    })();
  } catch (_e2) {}
}
function createAuthInterceptor(credentialManager, requestMiddleware, opts) {
  const pinnedActiveTeamId = opts?.configProvider?.get().authInfo?.activeTeamId;
  return next => async req => {
    if (opts?.baseUrl && opts?.configProvider) {
      try {
        maybeRefreshPrivacyCacheInBackground({
          credentialManager,
          baseUrl: opts.baseUrl,
          configProvider: opts.configProvider
        });
      } catch {}
    }
    const baseUrl = opts?.baseUrl || "";
    const token = await getValidAccessToken(credentialManager, baseUrl);
    if (token !== void 0 && token !== null) {
      req.header.set("authorization", `Bearer ${token}`);
    }
    const ghostMode = (() => {
      try {
        const configValue = opts?.configProvider?.get().privacyCache?.ghostMode;
        if (typeof configValue === "boolean") {
          return configValue;
        }
        return true;
      } catch {
        return true;
      }
    })();
    req.header.set("x-ghost-mode", ghostMode ? "true" : "false");
    applyLocalCliModeHeader(req.header);
    applyActiveTeamIdHeader(req.header, pinnedActiveTeamId);
    req.header.set("x-cursor-client-version", `extension-${process.env.VSCODE_VERSION ?? "unknown"}`);
    if (!req.header.get("x-request-id")) {
      req.header.set("x-request-id", crypto.randomUUID());
    }
    const anyReq = {
      requestId: req.header.get("x-request-id"),
      inner: req
    };
    const response = await requestMiddleware(anyReq, req2 => next(req2.inner));
    return response;
  };
}
function createDashboardClient(options2) {
  const authInterceptor = createAuthInterceptor(options2.credentialManager, options2.requestMiddleware ?? noopRequestMiddleware, {
    baseUrl: options2.endpoint,
    configProvider: options2.configProvider
  });
  const transport = createConnectTransport({
    baseUrl: options2.endpoint,
    httpVersion: "1.1",
    interceptors: [authInterceptor, ...(options2.extraInterceptors ?? [])],
    nodeOptions: {
      rejectUnauthorized: !isDev
    }
  });
  return createClient(DashboardService, transport);
}
var isDev, ONE_HOUR_MS, ephemeralAccessToken;
var init_dashboard = __esm({
  "../cursor-config/dist/dashboard.js"() {
    "use strict";

    init_dashboard_connect();
    init_esm3();
    init_esm4();
    init_auth3();
    init_request();
    isDev = process.env.NODE_ENV === "development";
    ONE_HOUR_MS = 60 * 60 * 1e3;
    ephemeralAccessToken = null;
  }
});
function getConfigDir() {
  const override = process.env.CURSOR_CONFIG_DIR;
  if (override?.trim()) return override;
  const xdg = process.env.XDG_CONFIG_HOME;
  if (xdg?.trim()) return (0, import_node_path79.join)(xdg, "cursor");
  return (0, import_node_path79.join)((0, import_node_os25.homedir)(), ".cursor");
}
function getDataDir() {
  const override = process.env.CURSOR_DATA_DIR;
  if (override?.trim()) return override;
  return (0, import_node_path79.join)((0, import_node_os25.homedir)(), ".cursor");
}
function getProjectsDir() {
  return (0, import_node_path79.join)(getDataDir(), "projects");
}
function getProjectDir(projectPath) {
  return (0, import_node_path79.join)(getProjectsDir(), slugifyPath(projectPath));
}
var import_node_os25, import_node_path79, HASH_LENGTH, MAX_SOCKET_PATH_LENGTH, WINDOWS_SOCK_LENGTH, MAX_PREFIX_LENGTH_BEFORE_HASH, MAX_FULL_PATH_LENGTH;
var init_paths3 = __esm({
  "../cursor-config/dist/paths.js"() {
    "use strict";

    import_node_os25 = require("node:os");
    import_node_path79 = require("node:path");
    init_dist3();
    HASH_LENGTH = 7;
    MAX_SOCKET_PATH_LENGTH = 104;
    WINDOWS_SOCK_LENGTH = "worker.sock".length;
    MAX_PREFIX_LENGTH_BEFORE_HASH = MAX_SOCKET_PATH_LENGTH - 1 - HASH_LENGTH - 1 - WINDOWS_SOCK_LENGTH;
    MAX_FULL_PATH_LENGTH = MAX_SOCKET_PATH_LENGTH - WINDOWS_SOCK_LENGTH - 1;
  }
});
var MergedMcpLoader;