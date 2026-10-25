var jn = class extends Pe {
  constructor(e) {
    super(e);
  }
  async acquireToken(e) {
    let t = await this.getDeviceCode(e);
    e.deviceCodeCallback(t);
    let n = Z.nowSeconds(),
      o = await this.acquireTokenWithDeviceCode(e, t),
      i = new de(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
    return i.validateTokenResponse(o), i.handleServerTokenResponse(o, this.authority, n, e);
  }
  async getDeviceCode(e) {
    let t = this.createExtraQueryParameters(e),
      n = b.appendQueryString(this.authority.deviceCodeEndpoint, t),
      o = this.createQueryString(e),
      i = this.createTokenRequestHeaders(),
      s = {
        clientId: this.config.authOptions.clientId,
        authority: e.authority,
        scopes: e.scopes,
        claims: e.claims,
        authenticationScheme: e.authenticationScheme,
        resourceRequestMethod: e.resourceRequestMethod,
        resourceRequestUri: e.resourceRequestUri,
        shrClaims: e.shrClaims,
        sshKid: e.sshKid
      };
    return this.executePostRequestToDeviceCodeEndpoint(n, o, i, s, e.correlationId);
  }
  createExtraQueryParameters(e) {
    let t = new te();
    return e.extraQueryParameters && t.addExtraQueryParameters(e.extraQueryParameters), t.createQueryString();
  }
  async executePostRequestToDeviceCodeEndpoint(e, t, n, o, i) {
    let {
      body: {
        user_code: s,
        device_code: a,
        verification_uri: c,
        expires_in: l,
        interval: d,
        message: u
      }
    } = await this.sendPostRequest(o, e, {
      body: t,
      headers: n
    }, i);
    return {
      userCode: s,
      deviceCode: a,
      verificationUri: c,
      expiresIn: l,
      interval: d,
      message: u
    };
  }
  createQueryString(e) {
    let t = new te();
    return t.addScopes(e.scopes), t.addClientId(this.config.authOptions.clientId), e.extraQueryParameters && t.addExtraQueryParameters(e.extraQueryParameters), (e.claims || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && t.addClaims(e.claims, this.config.authOptions.clientCapabilities), t.createQueryString();
  }
  continuePolling(e, t, n) {
    if (n) throw this.logger.error("Token request cancelled by setting DeviceCodeRequest.cancel = true"), f(le.deviceCodePollingCancelled);
    if (t && t < e && Z.nowSeconds() > t) throw this.logger.error(`User defined timeout for device code polling reached. The timeout was set for ${t}`), f(le.userTimeoutReached);
    if (Z.nowSeconds() > e) throw t && this.logger.verbose(`User specified timeout ignored as the device code has expired before the timeout elapsed. The user specified timeout was set for ${t}`), this.logger.error(`Device code expired. Expiration time of device code was ${e}`), f(le.deviceCodeExpired);
    return !0;
  }
  async acquireTokenWithDeviceCode(e, t) {
    let n = this.createTokenQueryParameters(e),
      o = b.appendQueryString(this.authority.tokenEndpoint, n),
      i = this.createTokenRequestBody(e, t),
      s = this.createTokenRequestHeaders(),
      a = e.timeout ? Z.nowSeconds() + e.timeout : void 0,
      c = Z.nowSeconds() + t.expiresIn,
      l = t.interval * 1e3;
    for (; this.continuePolling(c, a, e.cancel);) {
      let d = {
          clientId: this.config.authOptions.clientId,
          authority: e.authority,
          scopes: e.scopes,
          claims: e.claims,
          authenticationScheme: e.authenticationScheme,
          resourceRequestMethod: e.resourceRequestMethod,
          resourceRequestUri: e.resourceRequestUri,
          shrClaims: e.shrClaims,
          sshKid: e.sshKid
        },
        u = await this.executePostToTokenEndpoint(o, i, s, d, e.correlationId);
      if (u.body && u.body.error) {
        if (u.body.error === p.AUTHORIZATION_PENDING) this.logger.info("Authorization pending. Continue polling."), await Z.delay(l);else throw this.logger.info("Unexpected error in polling from the server"), ys(sn.postRequestFailed, u.body.error);
      } else return this.logger.verbose("Authorization completed successfully. Polling stopped."), u.body;
    }
    throw this.logger.error("Polling stopped for unknown reasons."), f(le.deviceCodeUnknownError);
  }
  createTokenRequestBody(e, t) {
    let n = new te();
    n.addScopes(e.scopes), n.addClientId(this.config.authOptions.clientId), n.addGrantType(Xe.DEVICE_CODE_GRANT), n.addDeviceCode(t.deviceCode);
    let o = e.correlationId || this.config.cryptoInterface.createNewGuid();
    return n.addCorrelationId(o), n.addClientInfo(), n.addLibraryInfo(this.config.libraryInfo), n.addApplicationTelemetry(this.config.telemetry.application), n.addThrottling(), this.serverTelemetryManager && n.addServerTelemetry(this.serverTelemetryManager), (!$.isEmptyObj(e.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && n.addClaims(e.claims, this.config.authOptions.clientCapabilities), n.createQueryString();
  }
};
var Wn = class extends zr {
  constructor(e) {
    super(e), this.config.broker.nativeBrokerPlugin && (this.config.broker.nativeBrokerPlugin.isBrokerAvailable ? (this.nativeBrokerPlugin = this.config.broker.nativeBrokerPlugin, this.nativeBrokerPlugin.setLogger(this.config.system.loggerOptions)) : this.logger.warning("NativeBroker implementation was provided but the broker is unavailable.")), this.skus = or.makeExtraSkuString({
      libraryName: ue.MSAL_SKU,
      libraryVersion: lr
    });
  }
  async acquireTokenByDeviceCode(e) {
    this.logger.info("acquireTokenByDeviceCode called", e.correlationId);
    let t = Object.assign(e, await this.initializeBaseRequest(e)),
      n = this.initializeServerTelemetryManager(Pt.acquireTokenByDeviceCode, t.correlationId);
    try {
      let o = await this.buildOauthClientConfiguration(t.authority, t.correlationId, "", n, void 0, e.azureCloudOptions),
        i = new jn(o);
      return this.logger.verbose("Device code client created", t.correlationId), await i.acquireToken(t);
    } catch (o) {
      throw o instanceof w && o.setCorrelationId(t.correlationId), n.cacheFailedRequest(o), o;
    }
  }
  async acquireTokenInteractive(e) {
    let t = e.correlationId || this.cryptoProvider.createNewGuid();
    this.logger.trace("acquireTokenInteractive called", t);
    let {
      openBrowser: n,
      successTemplate: o,
      errorTemplate: i,
      windowHandle: s,
      loopbackClient: a,
      ...c
    } = e;
    if (this.nativeBrokerPlugin) {
      let A = {
        ...c,
        clientId: this.config.auth.clientId,
        scopes: e.scopes || Oe,
        redirectUri: `${ue.HTTP_PROTOCOL}${ue.LOCALHOST}`,
        authority: e.authority || this.config.auth.authority,
        correlationId: t,
        extraParameters: {
          ...c.extraQueryParameters,
          ...c.tokenQueryParameters,
          [On.X_CLIENT_EXTRA_SKU]: this.skus
        },
        accountId: c.account?.nativeAccountId
      };
      return this.nativeBrokerPlugin.acquireTokenInteractive(A, s);
    }
    let {
        verifier: l,
        challenge: d
      } = await this.cryptoProvider.generatePkceCodes(),
      u = a || new bi(),
      g = {},
      m = null;
    try {
      let A = u.listenForAuthCode(o, i).then(Q => {
          g = Q;
        }).catch(Q => {
          m = Q;
        }),
        C = await this.waitForRedirectUri(u),
        U = {
          ...c,
          correlationId: t,
          scopes: e.scopes || Oe,
          redirectUri: C,
          responseMode: mt.QUERY,
          codeChallenge: d,
          codeChallengeMethod: fr.S256
        },
        ce = await this.getAuthCodeUrl(U);
      if (await n(ce), await A, m) throw m;
      if (g.error) throw new Ae(g.error, g.error_description, g.suberror);
      if (!g.code) throw Ie.createNoAuthCodeInResponseError();
      let F = g.client_info,
        j = {
          code: g.code,
          codeVerifier: l,
          clientInfo: F || p.EMPTY_STRING,
          ...U
        };
      return await this.acquireTokenByCode(j);
    } finally {
      u.closeServer();
    }
  }
  async acquireTokenSilent(e) {
    let t = e.correlationId || this.cryptoProvider.createNewGuid();
    if (this.logger.trace("acquireTokenSilent called", t), this.nativeBrokerPlugin) {
      let n = {
        ...e,
        clientId: this.config.auth.clientId,
        scopes: e.scopes || Oe,
        redirectUri: `${ue.HTTP_PROTOCOL}${ue.LOCALHOST}`,
        authority: e.authority || this.config.auth.authority,
        correlationId: t,
        extraParameters: {
          ...e.tokenQueryParameters,
          [On.X_CLIENT_EXTRA_SKU]: this.skus
        },
        accountId: e.account.nativeAccountId,
        forceRefresh: e.forceRefresh || !1
      };
      return this.nativeBrokerPlugin.acquireTokenSilent(n);
    }
    return super.acquireTokenSilent(e);
  }
  async signOut(e) {
    if (this.nativeBrokerPlugin && e.account.nativeAccountId) {
      let t = {
        clientId: this.config.auth.clientId,
        accountId: e.account.nativeAccountId,
        correlationId: e.correlationId || this.cryptoProvider.createNewGuid()
      };
      await this.nativeBrokerPlugin.signOut(t);
    }
    await this.getTokenCache().removeAccount(e.account, e.correlationId);
  }
  async getAllAccounts() {
    if (this.nativeBrokerPlugin) {
      let e = this.cryptoProvider.createNewGuid();
      return this.nativeBrokerPlugin.getAllAccounts(this.config.auth.clientId, e);
    }
    return this.getTokenCache().getAllAccounts();
  }
  async waitForRedirectUri(e) {
    return new Promise((t, n) => {
      let o = 0,
        i = setInterval(() => {
          if (Wo.TIMEOUT_MS / Wo.INTERVAL_MS < o) {
            clearInterval(i), n(Ie.createLoopbackServerTimeoutError());
            return;
          }
          try {
            let s = e.getRedirectUri();
            clearInterval(i), t(s);
            return;
          } catch (s) {
            if (s instanceof w && s.errorCode === W.noLoopbackServerExists.code) {
              o++;
              return;
            }
            clearInterval(i), n(s);
            return;
          }
        }, Wo.INTERVAL_MS);
    });
  }
};
var Tc = {
    MANAGED_IDENTITY_CLIENT_ID: "client_id",
    MANAGED_IDENTITY_OBJECT_ID: "object_id",
    MANAGED_IDENTITY_RESOURCE_ID: "mi_res_id"
  },
  Mt = class {
    constructor(e, t, n, o) {
      this.logger = e, this.nodeStorage = t, this.networkClient = n, this.cryptoProvider = o;
    }
    async getServerTokenResponseAsync(e, t, n, o) {
      return this.getServerTokenResponse(e);
    }
    getServerTokenResponse(e) {
      let t, n;
      return e.body.expires_on && (n = e.body.expires_on - Z.nowSeconds(), n > 2 * 3600 && (t = n / 2)), {
        status: e.status,
        access_token: e.body.access_token,
        expires_in: n,
        scope: e.body.resource,
        token_type: e.body.token_type,
        refresh_in: t,
        correlation_id: e.body.correlation_id || e.body.correlationId,
        error: typeof e.body.error == "string" ? e.body.error : e.body.error?.code,
        error_description: e.body.message || (typeof e.body.error == "string" ? e.body.error_description : e.body.error?.message),
        error_codes: e.body.error_codes,
        timestamp: e.body.timestamp,
        trace_id: e.body.trace_id
      };
    }
    async acquireTokenWithManagedIdentity(e, t, n, o) {
      let i = this.createRequest(e.resource, t),
        s = i.headers;
      s[B.CONTENT_TYPE] = p.URL_FORM_CONTENT_TYPE;
      let a = {
        headers: s
      };
      Object.keys(i.bodyParameters).length && (a.body = i.computeParametersBodyString());
      let c = Z.nowSeconds(),
        l;
      try {
        i.httpMethod === Te.POST ? l = await this.networkClient.sendPostRequestAsync(i.computeUri(), a) : l = await this.networkClient.sendGetRequestAsync(i.computeUri(), a);
      } catch (g) {
        throw g instanceof w ? g : f(le.networkError);
      }
      let d = new de(t.id, this.nodeStorage, this.cryptoProvider, this.logger, null, null),
        u = await this.getServerTokenResponseAsync(l, this.networkClient, i, a);
      return d.validateTokenResponse(u, o), d.handleServerTokenResponse(u, n, c, e);
    }
    getManagedIdentityUserAssignedIdQueryParameterKey(e) {
      switch (e) {
        case ze.USER_ASSIGNED_CLIENT_ID:
          return this.logger.info("[Managed Identity] Adding user assigned client id to the request."), Tc.MANAGED_IDENTITY_CLIENT_ID;
        case ze.USER_ASSIGNED_RESOURCE_ID:
          return this.logger.info("[Managed Identity] Adding user assigned resource id to the request."), Tc.MANAGED_IDENTITY_RESOURCE_ID;
        case ze.USER_ASSIGNED_OBJECT_ID:
          return this.logger.info("[Managed Identity] Adding user assigned object id to the request."), Tc.MANAGED_IDENTITY_OBJECT_ID;
        default:
          throw sr(Un);
      }
    }
  };
Mt.getValidatedEnvVariableUrlString = (r, e, t, n) => {
  try {
    return new b(e).urlString;
  } catch {
    throw n.info(`[Managed Identity] ${t} managed identity is unavailable because the '${r}' environment variable is malformed.`), sr(ir[r]);
  }
};
var YN = {
    win32: `${process.env.ProgramData}\\AzureConnectedMachineAgent\\Tokens\\`,
    linux: "/var/opt/azcmagent/tokens/"
  },
  jN = {
    win32: `${process.env.ProgramFiles}\\AzureConnectedMachineAgent\\himds.exe`,
    linux: "/opt/azcmagent/bin/himds"
  };
var LS = "/metadata/identity/oauth2/token",
  iM = `http://169.254.169.254${LS}`;
var me = require("vscode");
var ht = require("vscode");
var Di = {
  INTERATION_REQUIRED_ERROR_CODE: "interaction_required",
  SERVER_UNAVAILABLE: "server_unavailable",
  UNKNOWN: "unknown_error"
};
var P = {
    LIBRARY_NAME: "MSAL.JS",
    SKU: "msal.js.common",
    DEFAULT_AUTHORITY: "https://login.microsoftonline.com/common/",
    DEFAULT_AUTHORITY_HOST: "login.microsoftonline.com",
    DEFAULT_COMMON_TENANT: "common",
    ADFS: "adfs",
    DSTS: "dstsv2",
    AAD_INSTANCE_DISCOVERY_ENDPT: "https://login.microsoftonline.com/common/discovery/instance?api-version=1.1&authorization_endpoint=",
    CIAM_AUTH_URL: ".ciamlogin.com",
    AAD_TENANT_DOMAIN_SUFFIX: ".onmicrosoft.com",
    RESOURCE_DELIM: "|",
    NO_ACCOUNT: "NO_ACCOUNT",
    CLAIMS: "claims",
    CONSUMER_UTID: "9188040d-6c67-4c5b-b112-36a304b66dad",
    OPENID_SCOPE: "openid",
    PROFILE_SCOPE: "profile",
    OFFLINE_ACCESS_SCOPE: "offline_access",
    EMAIL_SCOPE: "email",
    CODE_GRANT_TYPE: "authorization_code",
    RT_GRANT_TYPE: "refresh_token",
    S256_CODE_CHALLENGE_METHOD: "S256",
    URL_FORM_CONTENT_TYPE: "application/x-www-form-urlencoded;charset=utf-8",
    AUTHORIZATION_PENDING: "authorization_pending",
    NOT_DEFINED: "not_defined",
    EMPTY_STRING: "",
    NOT_APPLICABLE: "N/A",
    NOT_AVAILABLE: "Not Available",
    FORWARD_SLASH: "/",
    IMDS_ENDPOINT: "http://169.254.169.254/metadata/instance/compute/location",
    IMDS_VERSION: "2020-06-01",
    IMDS_TIMEOUT: 2e3,
    AZURE_REGION_AUTO_DISCOVER_FLAG: "TryAutoDetect",
    REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX: "login.microsoft.com",
    KNOWN_PUBLIC_CLOUDS: ["login.microsoftonline.com", "login.windows.net", "login.microsoft.com", "sts.windows.net"],
    SHR_NONCE_VALIDITY: 240,
    INVALID_INSTANCE: "invalid_instance"
  },
  Qn = {
    LOGIN: "login",
    SELECT_ACCOUNT: "select_account",
    CONSENT: "consent",
    NONE: "none",
    CREATE: "create",
    NO_SESSION: "no_session"
  },
  yp = {
    CACHE_KEY_SEPARATOR: "-"
  },
  ie = {
    SCHEMA_VERSION: 5,
    MAX_LAST_HEADER_BYTES: 330,
    MAX_CACHED_ERRORS: 50,
    CACHE_KEY: "server-telemetry",
    CATEGORY_SEPARATOR: "|",
    VALUE_SEPARATOR: ",",
    OVERFLOW_TRUE: "1",
    OVERFLOW_FALSE: "0",
    UNKNOWN_ERROR: "unknown_error"
  },
  xi = {
    BEARER: "Bearer",
    POP: "pop",
    SSH: "ssh-cert"
  },
  Tp = {
    NOT_APPLICABLE: "0"
  };
var se;
(function (r) {
  r[r.Error = 0] = "Error", r[r.Warning = 1] = "Warning", r[r.Info = 2] = "Info", r[r.Verbose = 3] = "Verbose", r[r.Trace = 4] = "Trace";
})(se || (se = {}));
var jr = class r {
  constructor(e, t, n) {
    this.level = se.Info;
    let o = () => {},
      i = e || r.createDefaultLoggerOptions();
    this.localCallback = i.loggerCallback || o, this.piiLoggingEnabled = i.piiLoggingEnabled || !1, this.level = typeof i.logLevel == "number" ? i.logLevel : se.Info, this.correlationId = i.correlationId || P.EMPTY_STRING, this.packageName = t || P.EMPTY_STRING, this.packageVersion = n || P.EMPTY_STRING;
  }
  static createDefaultLoggerOptions() {
    return {
      loggerCallback: () => {},
      piiLoggingEnabled: !1,
      logLevel: se.Info
    };
  }
  clone(e, t, n) {
    return new r({
      loggerCallback: this.localCallback,
      piiLoggingEnabled: this.piiLoggingEnabled,
      logLevel: this.level,
      correlationId: n || this.correlationId
    }, e, t);
  }
  logMessage(e, t) {
    if (t.logLevel > this.level || !this.piiLoggingEnabled && t.containsPii) return;
    let i = `${`[${new Date().toUTCString()}] : [${t.correlationId || this.correlationId || ""}]`} : ${this.packageName}@${this.packageVersion} : ${se[t.logLevel]} - ${e}`;
    this.executeCallback(t.logLevel, i, t.containsPii || !1);
  }
  executeCallback(e, t, n) {
    this.localCallback && this.localCallback(e, t, n);
  }
  error(e, t) {
    this.logMessage(e, {
      logLevel: se.Error,
      containsPii: !1,
      correlationId: t || P.EMPTY_STRING
    });
  }
  errorPii(e, t) {
    this.logMessage(e, {
      logLevel: se.Error,
      containsPii: !0,
      correlationId: t || P.EMPTY_STRING
    });
  }
  warning(e, t) {
    this.logMessage(e, {
      logLevel: se.Warning,
      containsPii: !1,
      correlationId: t || P.EMPTY_STRING
    });
  }
  warningPii(e, t) {
    this.logMessage(e, {
      logLevel: se.Warning,
      containsPii: !0,
      correlationId: t || P.EMPTY_STRING
    });
  }
  info(e, t) {
    this.logMessage(e, {
      logLevel: se.Info,
      containsPii: !1,
      correlationId: t || P.EMPTY_STRING
    });
  }
  infoPii(e, t) {
    this.logMessage(e, {
      logLevel: se.Info,
      containsPii: !0,
      correlationId: t || P.EMPTY_STRING
    });
  }
  verbose(e, t) {
    this.logMessage(e, {
      logLevel: se.Verbose,
      containsPii: !1,
      correlationId: t || P.EMPTY_STRING
    });
  }
  verbosePii(e, t) {
    this.logMessage(e, {
      logLevel: se.Verbose,
      containsPii: !0,
      correlationId: t || P.EMPTY_STRING
    });
  }
  trace(e, t) {
    this.logMessage(e, {
      logLevel: se.Trace,
      containsPii: !1,
      correlationId: t || P.EMPTY_STRING
    });
  }
  tracePii(e, t) {
    this.logMessage(e, {
      logLevel: se.Trace,
      containsPii: !0,
      correlationId: t || P.EMPTY_STRING
    });
  }
  isPiiLoggingEnabled() {
    return this.piiLoggingEnabled || !1;
  }
};
var Cp = require("module"),
  FS = {};
var Fi = class {
    constructor(e) {
      this.errorMessage = e;
    }
    protectData() {
      throw new Error(this.errorMessage);
    }
    unprotectData() {
      throw new Error(this.errorMessage);
    }
  },
  Li;
if (process.platform !== "win32") Li = new Fi("Dpapi is not supported on this platform");else {
  let r = typeof require < "u" ? require : (0, Cp.createRequire)(FS.url);
  try {
    Li = r(`../bin/${process.arch}/dpapi`);
  } catch {
    Li = new Fi("Dpapi bindings unavailable");
  }
}
var HS = J(_c(), 1);
var BS = J(_c(), 1);
var KS = new Map([["win32", new Set(["x64", "ia32", "arm64"])], ["darwin", new Set(["arm64", "x64"])], ["linux", new Set(["x64"])]]),
  Se;
(function (r) {
  r[r.Unexpected = 0] = "Unexpected", r[r.Reserved = 1] = "Reserved", r[r.InteractionRequired = 2] = "InteractionRequired", r[r.NoNetwork = 3] = "NoNetwork", r[r.NetworkTemporarilyUnavailable = 4] = "NetworkTemporarilyUnavailable", r[r.ServerTemporarilyUnavailable = 5] = "ServerTemporarilyUnavailable", r[r.ApiContractViolation = 6] = "ApiContractViolation", r[r.UserCanceled = 7] = "UserCanceled", r[r.ApplicationCanceled = 8] = "ApplicationCanceled", r[r.IncorrectConfiguration = 9] = "IncorrectConfiguration", r[r.InsufficientBuffer = 10] = "InsufficientBuffer", r[r.AuthorityUntrusted = 11] = "AuthorityUntrusted", r[r.UserSwitched = 12] = "UserSwitched", r[r.AccountUnusable = 13] = "AccountUnusable", r[r.UserDataRemovalRequired = 14] = "UserDataRemovalRequired", r[r.KeyNotFound = 15] = "KeyNotFound", r[r.AccountNotFound = 16] = "AccountNotFound";
})(Se || (Se = {}));
var ut;
(function (r) {
  r[r.Trace = 1] = "Trace", r[r.Debug = 2] = "Debug", r[r.Info = 3] = "Info", r[r.Warning = 4] = "Warning", r[r.Error = 5] = "Error", r[r.Fatal = 6] = "Fatal";
})(ut || (ut = {}));
var zS = {
    errorCode: 0,
    errorStatus: Se.Unexpected,
    errorContext: "Platform and/or architecture combination is unsupported. Supported: Windows (x64, ia32, arm64), macOS (arm64, x64) and Linux (RHEL 8+ and Ubuntu 22/24)",
    errorTag: 0
  },
  YS = {
    errorCode: 0,
    errorStatus: Se.Unexpected,
    errorContext: "Binaries could not be loaded. This is unexpected.",
    errorTag: 0
  };
function ae() {
  var r,
    e = KS.get(process.platform),
    t = (r = e?.has(process.arch)) !== null && r !== void 0 ? r : !1;
  return t ? YS : zS;
}
var jS = (function () {
    function r() {}
    return r.prototype.CreateAuthParameters = function () {
      throw ae();
    }, r.prototype.SetRedirectUri = function () {
      throw ae();
    }, r.prototype.SetRequestedScopes = function () {
      throw ae();
    }, r.prototype.SetDecodedClaims = function () {
      throw ae();
    }, r.prototype.SetAccessTokenToRenew = function () {
      throw ae();
    }, r.prototype.SetPopParams = function () {
      throw ae();
    }, r.prototype.SetAdditionalParameter = function () {
      throw ae();
    }, r;
  })(),
  WS = (function () {
    function r() {
      this.AuthParameters = jS, this.StartupError = ae();
    }
    return r.prototype.ReadAccountByIdAsync = function () {
      throw ae();
    }, r.prototype.SignInAsync = function () {
      throw ae();
    }, r.prototype.SignInSilentlyAsync = function () {
      throw ae();
    }, r.prototype.SignInInteractivelyAsync = function () {
      throw ae();
    }, r.prototype.AcquireTokenSilentlyAsync = function () {
      throw ae();
    }, r.prototype.AcquireTokenInteractivelyAsync = function () {
      throw ae();
    }, r.prototype.SignOutSilentlyAsync = function () {
      throw ae();
    }, r.prototype.RegisterLogger = function () {
      throw ae();
    }, r.prototype.DiscoverAccountsAsync = function () {
      throw ae();
    }, r;
  })();
function QS() {
  try {
    var r = require("fs").readFileSync("/etc/os-release", "utf8"),
      e = r.match(/^VERSION_ID="?(\d+)/m),
      t = e ? parseInt(e[1], 10) : 0;
    if (/^ID(?:_LIKE)?=.*\brhel\b/m.test(r)) return t >= 10 ? "rhel10" : "rhel8_9";
  } catch {}
  return "ubuntu";
}
function JS() {
  var r = require("path"),
    e = {
      win32: "windows",
      darwin: "macos",
      linux: "linux"
    },
    t = e[process.platform],
    n = process.arch === "ia32" ? "x86" : process.arch,
    o = process.platform === "linux" ? r.join("linux", QS(), n) : r.join(t, n);
  return r.join(__dirname, o, "msal-node-runtime.node");
}
var he;
try {
  he = require(JS());
} catch {
  he = new WS();
}
var vc = "@azure/msal-node-extensions",
  qi = "1.5.32";
var _e = class r extends Error {
  constructor(e, t, n) {
    let o = t ? `${e}: ${t}` : e;
    super(o), Object.setPrototypeOf(this, r.prototype), this.errorCode = e || P.EMPTY_STRING, this.errorMessage = t || P.EMPTY_STRING, this.subError = n || P.EMPTY_STRING, this.name = "AuthError";
  }
  setCorrelationId(e) {
    this.correlationId = e;
  }
};
var Ip = "client_info_decoding_error",
  _p = "client_info_empty_error",
  vp = "token_parsing_error",
  Rp = "null_or_empty_token",
  wp = "endpoints_resolution_error",
  kp = "network_error",
  Pp = "openid_config_error",
  Op = "hash_not_deserialized",
  bp = "invalid_state",
  Np = "state_mismatch",
  Mp = "state_not_found",
  Dp = "nonce_mismatch",
  Up = "auth_time_not_found",
  xp = "max_age_transpired",
  Lp = "multiple_matching_tokens",
  Fp = "multiple_matching_accounts",
  Hp = "multiple_matching_appMetadata",
  Bp = "request_cannot_be_made",
  qp = "cannot_remove_empty_scope",
  Gp = "cannot_append_scopeset",
  Vp = "empty_input_scopeset",
  $p = "device_code_polling_cancelled",
  Kp = "device_code_expired",
  zp = "device_code_unknown_error",
  Yp = "no_account_in_silent_request",
  jp = "invalid_cache_record",
  Wp = "invalid_cache_environment",
  Jn = "no_account_found",
  Qp = "no_crypto_object",
  Jp = "unexpected_credential_type",
  Xp = "invalid_assertion",
  Zp = "invalid_client_credential",
  em = "token_refresh_required",
  tm = "user_timeout_reached",
  rm = "token_claims_cnf_required_for_signedjwt",
  nm = "authorization_code_missing_from_server_response",
  om = "binding_key_not_removed",
  im = "end_session_endpoint_not_supported",
  sm = "key_id_missing",
  Gi = "no_network_connectivity",
  Vi = "user_canceled",
  am = "missing_tenant_id_error",
  cm = "method_not_implemented",
  lm = "nested_app_auth_bridge_disabled",
  $i = "platform_broker_error";
var dm = {
    [Ip]: "The client info could not be parsed/decoded correctly",
    [_p]: "The client info was empty",
    [vp]: "Token cannot be parsed",
    [Rp]: "The token is null or empty",
    [wp]: "Endpoints cannot be resolved",
    [kp]: "Network request failed",
    [Pp]: "Could not retrieve endpoints. Check your authority and verify the .well-known/openid-configuration endpoint returns the required endpoints.",
    [Op]: "The hash parameters could not be deserialized",
    [bp]: "State was not the expected format",
    [Np]: "State mismatch error",
    [Mp]: "State not found",
    [Dp]: "Nonce mismatch error",
    [Up]: "Max Age was requested and the ID token is missing the auth_time variable. auth_time is an optional claim and is not enabled by default - it must be enabled. See https://aka.ms/msaljs/optional-claims for more information.",
    [xp]: "Max Age is set to 0, or too much time has elapsed since the last end-user authentication.",
    [Lp]: "The cache contains multiple tokens satisfying the requirements. Call AcquireToken again providing more requirements such as authority or account.",
    [Fp]: "The cache contains multiple accounts satisfying the given parameters. Please pass more info to obtain the correct account",
    [Hp]: "The cache contains multiple appMetadata satisfying the given parameters. Please pass more info to obtain the correct appMetadata",
    [Bp]: "Token request cannot be made without authorization code or refresh token.",
    [qp]: "Cannot remove null or empty scope from ScopeSet",
    [Gp]: "Cannot append ScopeSet",
    [Vp]: "Empty input ScopeSet cannot be processed",
    [$p]: "Caller has cancelled token endpoint polling during device code flow by setting DeviceCodeRequest.cancel = true.",
    [Kp]: "Device code is expired.",
    [zp]: "Device code stopped polling for unknown reasons.",
    [Yp]: "Please pass an account object, silent flow is not supported without account information",
    [jp]: "Cache record object was null or undefined.",
    [Wp]: "Invalid environment when attempting to create cache entry",
    [Jn]: "No account found in cache for given key.",
    [Qp]: "No crypto object detected.",
    [Jp]: "Unexpected credential type.",
    [Xp]: "Client assertion must meet requirements described in https://tools.ietf.org/html/rfc7515",
    [Zp]: "Client credential (secret, certificate, or assertion) must not be empty when creating a confidential client. An application should at most have one credential",
    [em]: "Cannot return token from cache because it must be refreshed. This may be due to one of the following reasons: forceRefresh parameter is set to true, claims have been requested, there is no cached access token or it is expired.",
    [tm]: "User defined timeout for device code polling reached",
    [rm]: "Cannot generate a POP jwt if the token_claims are not populated",
    [nm]: "Server response does not contain an authorization code to proceed",
    [om]: "Could not remove the credential's binding key from storage.",
    [im]: "The provided authority does not support logout",
    [sm]: "A keyId value is missing from the requested bound token's cache record and is required to match the token to it's stored binding key.",
    [Gi]: "No network connectivity. Check your internet connection.",
    [Vi]: "User cancelled the flow.",
    [am]: "A tenant id - not common, organizations, or consumers - must be specified when using the client_credentials flow.",
    [cm]: "This method has not been implemented",
    [lm]: "The nested app auth bridge is disabled",
    [$i]: "An error occurred in the native broker. See the platformBrokerError property for details."
  },
  Rc = class r extends _e {
    constructor(e, t) {
      super(e, t ? `${dm[e]}: ${t}` : dm[e]), this.name = "ClientAuthError", Object.setPrototypeOf(this, r.prototype);
    }
  };
function Wr(r, e) {
  return new Rc(r, e);
}
var um = ",",
  hm = "|";
function XS(r) {
  let {
      skus: e,
      libraryName: t,
      libraryVersion: n,
      extensionName: o,
      extensionVersion: i
    } = r,
    s = new Map([[0, [t, n]], [2, [o, i]]]),
    a = [];
  if (e?.length) {
    if (a = e.split(um), a.length < 4) return e;
  } else a = Array.from({
    length: 4
  }, () => hm);
  return s.forEach((c, l) => {
    c.length === 2 && c[0]?.length && c[1]?.length && ZS({
      skuArr: a,
      index: l,
      skuName: c[0],
      skuVersion: c[1]
    });
  }), a.join(um);
}
function ZS(r) {
  let {
    skuArr: e,
    index: t,
    skuName: n,
    skuVersion: o
  } = r;
  t >= e.length || (e[t] = [n, o].join(hm));
}
var Ki = class r {
  constructor(e, t) {
    this.cacheOutcome = Tp.NOT_APPLICABLE, this.cacheManager = t, this.apiId = e.apiId, this.correlationId = e.correlationId, this.wrapperSKU = e.wrapperSKU || P.EMPTY_STRING, this.wrapperVer = e.wrapperVer || P.EMPTY_STRING, this.telemetryCacheKey = ie.CACHE_KEY + yp.CACHE_KEY_SEPARATOR + e.clientId;
  }
  generateCurrentRequestHeaderValue() {
    let e = `${this.apiId}${ie.VALUE_SEPARATOR}${this.cacheOutcome}`,
      t = [this.wrapperSKU, this.wrapperVer],
      n = this.getNativeBrokerErrorCode();
    n?.length && t.push(`broker_error=${n}`);
    let o = t.join(ie.VALUE_SEPARATOR),
      i = this.getRegionDiscoveryFields(),
      s = [e, i].join(ie.VALUE_SEPARATOR);
    return [ie.SCHEMA_VERSION, s, o].join(ie.CATEGORY_SEPARATOR);
  }
  generateLastRequestHeaderValue() {
    let e = this.getLastRequests(),
      t = r.maxErrorsToSend(e),
      n = e.failedRequests.slice(0, 2 * t).join(ie.VALUE_SEPARATOR),
      o = e.errors.slice(0, t).join(ie.VALUE_SEPARATOR),
      i = e.errors.length,
      s = t < i ? ie.OVERFLOW_TRUE : ie.OVERFLOW_FALSE,
      a = [i, s].join(ie.VALUE_SEPARATOR);
    return [ie.SCHEMA_VERSION, e.cacheHits, n, o, a].join(ie.CATEGORY_SEPARATOR);
  }
  cacheFailedRequest(e) {
    let t = this.getLastRequests();
    t.errors.length >= ie.MAX_CACHED_ERRORS && (t.failedRequests.shift(), t.failedRequests.shift(), t.errors.shift()), t.failedRequests.push(this.apiId, this.correlationId), e instanceof Error && e && e.toString() ? e instanceof _e ? e.subError ? t.errors.push(e.subError) : e.errorCode ? t.errors.push(e.errorCode) : t.errors.push(e.toString()) : t.errors.push(e.toString()) : t.errors.push(ie.UNKNOWN_ERROR), this.cacheManager.setServerTelemetry(this.telemetryCacheKey, t, this.correlationId);
  }
  incrementCacheHits() {
    let e = this.getLastRequests();
    return e.cacheHits += 1, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, e, this.correlationId), e.cacheHits;
  }
  getLastRequests() {
    let e = {
      failedRequests: [],
      errors: [],
      cacheHits: 0
    };
    return this.cacheManager.getServerTelemetry(this.telemetryCacheKey) || e;
  }
  clearTelemetryCache() {
    let e = this.getLastRequests(),
      t = r.maxErrorsToSend(e),
      n = e.errors.length;
    if (t === n) this.cacheManager.removeItem(this.telemetryCacheKey, this.correlationId);else {
      let o = {
        failedRequests: e.failedRequests.slice(t * 2),
        errors: e.errors.slice(t),
        cacheHits: 0
      };
      this.cacheManager.setServerTelemetry(this.telemetryCacheKey, o, this.correlationId);
    }
  }
  static maxErrorsToSend(e) {
    let t,
      n = 0,
      o = 0,
      i = e.errors.length;
    for (t = 0; t < i; t++) {
      let s = e.failedRequests[2 * t] || P.EMPTY_STRING,
        a = e.failedRequests[2 * t + 1] || P.EMPTY_STRING,
        c = e.errors[t] || P.EMPTY_STRING;
      if (o += s.toString().length + a.toString().length + c.length + 3, o < ie.MAX_LAST_HEADER_BYTES) n += 1;else break;
    }
    return n;
  }
  getRegionDiscoveryFields() {
    let e = [];
    return e.push(this.regionUsed || P.EMPTY_STRING), e.push(this.regionSource || P.EMPTY_STRING), e.push(this.regionOutcome || P.EMPTY_STRING), e.join(",");
  }
  updateRegionDiscoveryMetadata(e) {
    this.regionUsed = e.region_used, this.regionSource = e.region_source, this.regionOutcome = e.region_outcome;
  }
  setCacheOutcome(e) {
    this.cacheOutcome = e;
  }
  setNativeBrokerErrorCode(e) {
    let t = this.getLastRequests();
    t.nativeBrokerErrorCode = e, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, t, this.correlationId);
  }
  getNativeBrokerErrorCode() {
    return this.getLastRequests().nativeBrokerErrorCode;
  }
  clearNativeBrokerErrorCode() {
    let e = this.getLastRequests();
    delete e.nativeBrokerErrorCode, this.cacheManager.setServerTelemetry(this.telemetryCacheKey, e, this.correlationId);
  }
  static makeExtraSkuString(e) {
    return XS(e);
  }
};
function eI(r) {
  if (r === 0) return "UNTAG";
  let e = "abcdefghijklmnopqrstuvwxyz0123456789****************************",
    t = "*****";
  return t = [e[r >> 24 & 63], e[r >> 18 & 63], e[r >> 12 & 63], e[r >> 6 & 63], e[r >> 0 & 63]].join(""), t;
}
var zi = class r extends _e {
  constructor(e, t, n, o) {
    let i = eI(o),
      s = t ? `${t} (Error Code: ${n}, Tag: ${i})` : `(Error Code: ${n}, Tag: ${i})`;
    super(e, s), this.name = "PlatformBrokerError", this.statusCode = n, this.tag = i, Object.setPrototypeOf(this, r.prototype);
  }
};
var pm = "redirect_uri_empty",
  mm = "claims_request_parsing_error",
  fm = "authority_uri_insecure",
  gm = "url_parse_error",
  Em = "empty_url_error",
  Am = "empty_input_scopes_error",
  ym = "invalid_claims",
  Tm = "token_request_empty",
  Cm = "logout_request_empty",
  Sm = "invalid_code_challenge_method",
  Im = "pkce_params_missing",
  _m = "invalid_cloud_discovery_metadata",
  vm = "invalid_authority_metadata",
  Yi = "untrusted_authority",
  Rm = "missing_ssh_jwk",
  wm = "missing_ssh_kid",
  km = "missing_nonce_authentication_header",
  Pm = "invalid_authentication_header",
  Om = "cannot_set_OIDCOptions",
  bm = "cannot_allow_platform_broker",
  Nm = "authority_mismatch",
  Mm = "invalid_request_method_for_EAR",
  Dm = "invalid_authorize_post_body_parameters",
  Um = "invalid_platform_broker_configuration";