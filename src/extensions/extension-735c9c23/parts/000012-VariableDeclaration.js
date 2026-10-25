var tI = {
    [pm]: "A redirect URI is required for all calls, and none has been set.",
    [mm]: "Could not parse the given claims request object.",
    [fm]: "Authority URIs must use https.  Please see here for valid authority configuration options: https://docs.microsoft.com/en-us/azure/active-directory/develop/msal-js-initializing-client-applications#configuration-options",
    [gm]: "URL could not be parsed into appropriate segments.",
    [Em]: "URL was empty or null.",
    [Am]: "Scopes cannot be passed as null, undefined or empty array because they are required to obtain an access token.",
    [ym]: "Given claims parameter must be a stringified JSON object.",
    [Tm]: "Token request was empty and not found in cache.",
    [Cm]: "The logout request was null or undefined.",
    [Sm]: 'code_challenge_method passed is invalid. Valid values are "plain" and "S256".',
    [Im]: "Both params: code_challenge and code_challenge_method are to be passed if to be sent in the request",
    [_m]: "Invalid cloudDiscoveryMetadata provided. Must be a stringified JSON object containing tenant_discovery_endpoint and metadata fields",
    [vm]: "Invalid authorityMetadata provided. Must by a stringified JSON object containing authorization_endpoint, token_endpoint, issuer fields.",
    [Yi]: "The provided authority is not a trusted authority. Please include this authority in the knownAuthorities config parameter.",
    [Rm]: "Missing sshJwk in SSH certificate request. A stringified JSON Web Key is required when using the SSH authentication scheme.",
    [wm]: "Missing sshKid in SSH certificate request. A string that uniquely identifies the public SSH key is required when using the SSH authentication scheme.",
    [km]: "Unable to find an authentication header containing server nonce. Either the Authentication-Info or WWW-Authenticate headers must be present in order to obtain a server nonce.",
    [Pm]: "Invalid authentication header provided",
    [Om]: "Cannot set OIDCOptions parameter. Please change the protocol mode to OIDC or use a non-Microsoft authority.",
    [bm]: "Cannot set allowPlatformBroker parameter to true when not in AAD protocol mode.",
    [Nm]: "Authority mismatch error. Authority provided in login request or PublicClientApplication config does not match the environment of the provided account. Please use a matching account or make an interactive request to login to this authority.",
    [Dm]: "Invalid authorize post body parameters provided. If you are using authorizePostBodyParameters, the request method must be POST. Please check the request method and parameters.",
    [Mm]: "Invalid request method for EAR protocol mode. The request method cannot be GET when using EAR protocol mode. Please change the request method to POST.",
    [Um]: "Invalid platform broker configuration. `allowPlatformBrokerWithDOM` can only be enabled when `allowPlatformBroker` is enabled."
  },
  wc = class r extends _e {
    constructor(e) {
      super(e, tI[e]), this.name = "ClientConfigurationError", Object.setPrototypeOf(this, r.prototype);
    }
  };
function xm(r) {
  return new wc(r);
}
var ji = class r extends _e {
  constructor(e, t, n, o, i) {
    super(e, t, n), this.name = "ServerError", this.errorNo = o, this.status = i, Object.setPrototypeOf(this, r.prototype);
  }
};
var Wi = class r extends _e {
  constructor(e, t, n, o, i, s, a, c) {
    super(e, t, n), Object.setPrototypeOf(this, r.prototype), this.timestamp = o || P.EMPTY_STRING, this.traceId = i || P.EMPTY_STRING, this.correlationId = s || P.EMPTY_STRING, this.claims = a || P.EMPTY_STRING, this.name = "InteractionRequiredAuthError", this.errorNo = c;
  }
};
var Qi = "x-client-xtra-sku";
function Lm(r) {
  return r ? new Date(Number(r) * 1e3) : new Date();
}
var Xn = class {
  constructor() {
    let e = {
      loggerCallback: () => {},
      piiLoggingEnabled: !1
    };
    this.logger = new jr(e, vc, qi), this.isBrokerAvailable = !he.StartupError;
  }
  setLogger(e) {
    this.logger = new jr(e, vc, qi);
    let t = (n, o, i) => {
      switch (o) {
        case ut.Trace:
          i ? this.logger.tracePii(n) : this.logger.trace(n);
          break;
        case ut.Debug:
          i ? this.logger.tracePii(n) : this.logger.trace(n);
          break;
        case ut.Info:
          i ? this.logger.infoPii(n) : this.logger.info(n);
          break;
        case ut.Warning:
          i ? this.logger.warningPii(n) : this.logger.warning(n);
          break;
        case ut.Error:
          i ? this.logger.errorPii(n) : this.logger.error(n);
          break;
        case ut.Fatal:
          i ? this.logger.errorPii(n) : this.logger.error(n);
          break;
        default:
          i ? this.logger.infoPii(n) : this.logger.info(n);
          break;
      }
    };
    try {
      he.RegisterLogger(t, e.piiLoggingEnabled || !1);
    } catch (n) {
      let o = this.wrapError(n);
      if (o) throw o;
    }
  }
  async getAccountById(e, t) {
    this.logger.trace("NativeBrokerPlugin - getAccountById called", t);
    let n = await this.readAccountById(e, t);
    return this.generateAccountInfo(n.account);
  }
  async getAllAccounts(e, t) {
    return this.logger.trace("NativeBrokerPlugin - getAllAccounts called", t), new Promise((n, o) => {
      let i = s => {
        try {
          s.CheckError();
        } catch (c) {
          let l = this.wrapError(c);
          if (l) {
            o(l);
            return;
          }
        }
        let a = [];
        s.accounts.forEach(c => {
          a.push(this.generateAccountInfo(c));
        }), n(a);
      };
      try {
        he.DiscoverAccountsAsync(e, t, i);
      } catch (s) {
        let a = this.wrapError(s);
        a && o(a);
      }
    });
  }
  async acquireTokenSilent(e) {
    this.logger.trace("NativeBrokerPlugin - acquireTokenSilent called", e.correlationId);
    let t = e;
    t.redirectUri || (t.redirectUri = this.chooseRedirectUriByPlatform(t), this.logger.info("NativeBrokerPlugin - No Redirect URI provided, using default", t.correlationId));
    let n = this.generateRequestParameters(t),
      o = await this.getAccount(t);
    return new Promise((i, s) => {
      let a = c => {
        try {
          c.CheckError();
        } catch (d) {
          let u = this.wrapError(d);
          if (u) {
            s(u);
            return;
          }
        }
        let l = this.getAuthenticationResult(t, c);
        i(l);
      };
      try {
        o ? he.AcquireTokenSilentlyAsync(n, t.correlationId, o, a) : he.SignInSilentlyAsync(n, t.correlationId, a);
      } catch (c) {
        let l = this.wrapError(c);
        l && s(l);
      }
    });
  }
  async acquireTokenInteractive(e, t) {
    this.logger.trace("NativeBrokerPlugin - acquireTokenInteractive called", e.correlationId);
    let n = e;
    n.redirectUri || (n.redirectUri = this.chooseRedirectUriByPlatform(n), this.logger.info("NativeBrokerPlugin - No Redirect URI provided, using default", n.correlationId));
    let o = this.generateRequestParameters(n),
      i = await this.getAccount(n),
      s = t || Buffer.from([0]);
    return new Promise((a, c) => {
      let l = d => {
        try {
          d.CheckError();
        } catch (g) {
          let m = this.wrapError(g);
          if (m) {
            c(m);
            return;
          }
        }
        let u = this.getAuthenticationResult(n, d);
        a(u);
      };
      try {
        switch (n.prompt) {
          case Qn.LOGIN:
          case Qn.SELECT_ACCOUNT:
          case Qn.CREATE:
            this.logger.info("Calling native interop SignInInteractively API", n.correlationId);
            let d = n.loginHint || P.EMPTY_STRING;
            he.SignInInteractivelyAsync(s, o, n.correlationId, d, l);
            break;
          case Qn.NONE:
            i ? (this.logger.info("Calling native interop AcquireTokenSilently API", n.correlationId), he.AcquireTokenSilentlyAsync(o, n.correlationId, i, l)) : (this.logger.info("Calling native interop SignInSilently API", n.correlationId), he.SignInSilentlyAsync(o, n.correlationId, l));
            break;
          default:
            if (i) this.logger.info("Calling native interop AcquireTokenInteractively API", n.correlationId), he.AcquireTokenInteractivelyAsync(s, o, n.correlationId, i, l);else {
              this.logger.info("Calling native interop SignIn API", n.correlationId);
              let u = n.loginHint || P.EMPTY_STRING;
              he.SignInAsync(s, o, n.correlationId, u, l);
            }
            break;
        }
      } catch (d) {
        let u = this.wrapError(d);
        u && c(u);
      }
    });
  }
  async signOut(e) {
    this.logger.trace("NativeBrokerPlugin - signOut called", e.correlationId);
    let t = await this.getAccount(e);
    if (!t) throw Wr(Jn);
    return new Promise((n, o) => {
      let i = s => {
        try {
          s.CheckError();
        } catch (a) {
          let c = this.wrapError(a);
          if (c) {
            o(c);
            return;
          }
        }
        n();
      };
      try {
        he.SignOutSilentlyAsync(e.clientId, e.correlationId, t, i);
      } catch (s) {
        let a = this.wrapError(s);
        a && o(a);
      }
    });
  }
  async getAccount(e) {
    return e.accountId ? (await this.readAccountById(e.accountId, e.correlationId)).account : null;
  }
  async readAccountById(e, t) {
    return this.logger.trace("NativeBrokerPlugin - readAccountById called", t), new Promise((n, o) => {
      let i = s => {
        try {
          s.CheckError();
        } catch (a) {
          let c = this.wrapError(a);
          if (c) {
            o(c);
            return;
          }
        }
        n(s);
      };
      try {
        he.ReadAccountByIdAsync(e, t, i);
      } catch (s) {
        let a = this.wrapError(s);
        a && o(a);
      }
    });
  }
  generateRequestParameters(e) {
    this.logger.trace("NativeBrokerPlugin - generateRequestParameters called", e.correlationId);
    let t = new he.AuthParameters();
    try {
      if (t.CreateAuthParameters(e.clientId, e.authority), t.SetRedirectUri(e.redirectUri), t.SetRequestedScopes(e.scopes.join(" ")), e.claims && t.SetDecodedClaims(e.claims), e.authenticationScheme === xi.POP) {
        if (!e.resourceRequestMethod || !e.resourceRequestUri) throw new Error("Authentication Scheme set to POP but one or more of the following parameters are missing: resourceRequestMethod, resourceRequestUri");
        let o = new URL(e.resourceRequestUri);
        t.SetPopParams(e.resourceRequestMethod, o.host, o.pathname, e.shrNonce || "");
      }
      e.extraParameters && Object.entries(e.extraParameters).forEach(([o, i]) => {
        t.SetAdditionalParameter(o, i);
      });
      let n = e.extraParameters && e.extraParameters[Qi]?.length ? e.extraParameters[Qi] : "";
      t.SetAdditionalParameter(Qi, Ki.makeExtraSkuString({
        skus: n,
        extensionName: "msal.node.ext",
        extensionVersion: qi
      }));
    } catch (n) {
      let o = this.wrapError(n);
      if (o) throw o;
    }
    return t;
  }
  chooseRedirectUriByPlatform(e) {
    this.logger.trace("NativeBrokerPlugin - chooseRedirectUriByPlatform called", e.correlationId);
    let t;
    switch (process.platform) {
      case "darwin":
        t = "msauth.com.msauth.unsignedapp://auth";
        break;
      case "win32":
        t = `ms-appx-web://Microsoft.AAD.BrokerPlugin/${e.clientId}`;
        break;
      default:
        t = "https://login.microsoftonline.com/common/oauth2/nativeclient";
    }
    return t;
  }
  getAuthenticationResult(e, t) {
    this.logger.trace("NativeBrokerPlugin - getAuthenticationResult called", e.correlationId);
    let n = !1;
    try {
      n = !!JSON.parse(t.telemetryData).is_cache;
    } catch {
      this.logger.error("NativeBrokerPlugin: getAuthenticationResult - Error parsing telemetry data. Could not determine if response came from cache.", e.correlationId);
    }
    let o;
    try {
      o = JSON.parse(t.idToken);
    } catch {
      throw new Error("Unable to parse idToken claims");
    }
    let i = this.generateAccountInfo(t.account, o),
      s,
      a;
    return t.isPopAuthorization ? (s = t.authorizationHeader.split(" ")[1], a = xi.POP) : (s = t.accessToken, a = xi.BEARER), {
      authority: e.authority,
      uniqueId: o.oid || o.sub || "",
      tenantId: o.tid || "",
      scopes: t.grantedScopes.split(" "),
      account: i,
      idToken: t.rawIdToken,
      idTokenClaims: o,
      accessToken: s,
      fromCache: n,
      expiresOn: Lm(t.expiresOn),
      tokenType: a,
      correlationId: e.correlationId,
      fromNativeBroker: !0
    };
  }
  generateAccountInfo(e, t) {
    return this.logger.trace("NativeBrokerPlugin - generateAccountInfo called"), {
      homeAccountId: e.homeAccountId,
      environment: e.environment,
      tenantId: e.realm,
      username: e.username,
      localAccountId: e.localAccountId,
      name: e.displayName,
      idTokenClaims: t,
      nativeAccountId: e.accountId
    };
  }
  isMsalRuntimeError(e) {
    return e.hasOwnProperty("errorCode") || e.hasOwnProperty("errorStatus") || e.hasOwnProperty("errorContext") || e.hasOwnProperty("errorTag");
  }
  wrapError(e) {
    if (e && typeof e == "object" && this.isMsalRuntimeError(e)) {
      let {
          errorCode: t,
          errorStatus: n,
          errorContext: o,
          errorTag: i
        } = e,
        s = new zi(Se[n], o, t, i),
        a;
      switch (n) {
        case Se.InteractionRequired:
        case Se.AccountUnusable:
          a = new Wi(Di.INTERATION_REQUIRED_ERROR_CODE, s.message);
          break;
        case Se.NoNetwork:
        case Se.NetworkTemporarilyUnavailable:
          a = Wr(Gi);
          break;
        case Se.ServerTemporarilyUnavailable:
          a = new ji(Di.SERVER_UNAVAILABLE, o);
          break;
        case Se.UserCanceled:
          a = Wr(Vi);
          break;
        case Se.AuthorityUntrusted:
          a = xm(Yi);
          break;
        case Se.UserSwitched:
          return null;
        case Se.AccountNotFound:
          a = Wr(Jn);
          break;
        default:
          a = Wr($i);
      }
      return a.platformBrokerError = s, a;
    }
    throw e;
  }
};
var qe = require("vscode");
var Xi = require("vscode"),
  Ji = class {
    constructor(e, t) {
      this._secretStorage = e;
      this._key = t;
      this._onDidChange = new Xi.EventEmitter();
      this.onDidChange = this._onDidChange.event;
      this._disposable = Xi.Disposable.from(this._onDidChange, this._registerChangeHandler());
    }
    _registerChangeHandler() {
      return this._secretStorage.onDidChange(e => {
        e.key === this._key && this._onDidChange.fire();
      });
    }
    async beforeCacheAccess(e) {
      let t = await this._secretStorage.get(this._key);
      this._value = t, t && e.tokenCache.deserialize(t);
    }
    async afterCacheAccess(e) {
      if (e.cacheHasChanged) {
        let t = e.tokenCache.serialize();
        t !== this._value && (await this._secretStorage.store(this._key, t));
      }
    }
    dispose() {
      this._disposable.dispose();
    }
  };
var Dt = require("vscode"),
  Zi = class {
    constructor(e) {
      this._output = e;
      this.piiLoggingEnabled = !1;
    }
    get logLevel() {
      return this._toMsalLogLevel(Dt.env.logLevel);
    }
    loggerCallback(e, t, n) {
      if (n) {
        this._output.debug("Skipped logging message because it may contain PII");
        return;
      }
      switch (e) {
        case k.Error:
          this._output.error(t);
          return;
        case k.Warning:
          this._output.warn(t);
          return;
        case k.Info:
          this._output.debug(t);
          return;
        case k.Verbose:
          this._output.trace(t);
          return;
        case k.Trace:
          return;
        default:
          this._output.debug(t);
          return;
      }
    }
    _toMsalLogLevel(e) {
      switch (e) {
        case Dt.LogLevel.Trace:
          return k.Trace;
        case Dt.LogLevel.Debug:
          return k.Verbose;
        case Dt.LogLevel.Info:
          return k.Info;
        case Dt.LogLevel.Warning:
          return k.Warning;
        case Dt.LogLevel.Error:
          return k.Error;
        default:
          return k.Info;
      }
    }
  };
var es = class r {
    constructor(e, t, n, o) {
      this._clientId = e;
      this._secretStorage = t;
      this._accountAccess = n;
      this._logger = o;
      this._accounts = [];
      this._sequencer = new kc();
      this._secretStorageCachePlugin = new Ji(this._secretStorage, `pca:${this._clientId}`);
      this._onDidAccountsChangeEmitter = new qe.EventEmitter();
      this.onDidAccountsChange = this._onDidAccountsChangeEmitter.event;
      this._onDidRemoveLastAccountEmitter = new qe.EventEmitter();
      this.onDidRemoveLastAccount = this._onDidRemoveLastAccountEmitter.event;
      this._lastSeen = new Map();
      let i = new Zi(o),
        s = new Xn();
      this._isBrokerAvailable = s.isBrokerAvailable, this._pca = new Wn({
        auth: {
          clientId: e
        },
        system: {
          loggerOptions: {
            correlationId: e,
            loggerCallback: (a, c, l) => i.loggerCallback(a, c, l),
            logLevel: k.Trace
          }
        },
        broker: {
          nativeBrokerPlugin: s
        },
        cache: {
          cachePlugin: this._secretStorageCachePlugin
        }
      }), this._disposable = qe.Disposable.from(this._registerOnSecretStorageChanged(), this._onDidAccountsChangeEmitter, this._onDidRemoveLastAccountEmitter, this._secretStorageCachePlugin);
    }
    get accounts() {
      return this._accounts;
    }
    get clientId() {
      return this._clientId;
    }
    static async create(e, t, n, o) {
      let i = new r(e, t, n, o);
      return await i.initialize(), i;
    }
    async initialize() {
      await this._sequencer.queue(() => this._update());
    }
    dispose() {
      this._disposable.dispose();
    }
    async acquireTokenSilent(e) {
      this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] starting...`);
      let t = await this._sequencer.queue(() => this._pca.acquireTokenSilent(e));
      this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] got result`);
      let n = t.idTokenClaims.exp;
      if (n) {
        if (new Date((n - 300) * 1e3) < new Date()) {
          this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] id token is expired or about to expire. Forcing refresh...`);
          let s = this._isBrokerAvailable ? {
            ...e,
            claims: '{ "id_token": {}}'
          } : {
            ...e,
            forceRefresh: !0
          };
          t = await this._sequencer.queue(() => this._pca.acquireTokenSilent(s)), this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] got forced result`);
        }
        let i = t.idTokenClaims.exp;
        if (i && new Date((i - 300) * 1e3) < new Date() && (this._logger.error(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] id token is still expired.`), this._isBrokerAvailable)) {
          this._logger.error(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] forcing refresh with different claims...`);
          let a = {
            ...e,
            claims: '{ "access_token": {}}'
          };
          t = await this._sequencer.queue(() => this._pca.acquireTokenSilent(a)), this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] got forced result with different claims`);
          let c = t.idTokenClaims.exp;
          c && new Date((c - 300) * 1e3) < new Date() && this._logger.error(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] id token is still expired.`);
        }
      }
      return t.account ? !t.fromCache && this._verifyIfUsingBroker(t) && (this._logger.debug(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] firing event due to change`), this._onDidAccountsChangeEmitter.fire({
        added: [],
        changed: [t.account],
        deleted: []
      })) : this._logger.error(`[acquireTokenSilent] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}] [${e.account.username}] no account found in result`), t;
    }
    async acquireTokenInteractive(e) {
      return this._logger.debug(`[acquireTokenInteractive] [${this._clientId}] [${e.authority}] [${e.scopes?.join(" ")}] loopbackClientOverride: ${e.loopbackClient ? "true" : "false"}`), await qe.window.withProgress({
        location: qe.ProgressLocation.Notification,
        cancellable: !0,
        title: qe.l10n.t("Signing in to Microsoft...")
      }, (t, n) => this._sequencer.queue(async () => {
        let o = await Xr(this._pca.acquireTokenInteractive(e), n, 3e5);
        return this._isBrokerAvailable && (await this._accountAccess.setAllowedAccess(o.account, !0)), await this._update(), o;
      }));
    }
    async acquireTokenByRefreshToken(e) {
      this._logger.debug(`[acquireTokenByRefreshToken] [${this._clientId}] [${e.authority}] [${e.scopes.join(" ")}]`);
      let t = await this._sequencer.queue(async () => {
        let n = await this._pca.acquireTokenByRefreshToken(e);
        return await this._update(), n;
      });
      return t && this._isBrokerAvailable && t.account && (await this._accountAccess.setAllowedAccess(t.account, !0)), t;
    }
    removeAccount(e) {
      return this._isBrokerAvailable ? this._accountAccess.setAllowedAccess(e, !1) : this._sequencer.queue(() => this._pca.getTokenCache().removeAccount(e));
    }
    _registerOnSecretStorageChanged() {
      return this._isBrokerAvailable ? this._accountAccess.onDidAccountAccessChange(() => this._sequencer.queue(() => this._update())) : this._secretStorageCachePlugin.onDidChange(() => this._sequencer.queue(() => this._update()));
    }
    _verifyIfUsingBroker(e) {
      if (!e.fromNativeBroker) return !0;
      let t = e.account.nativeAccountId;
      t || (this._logger.error(`[verifyIfUsingBroker] [${this._clientId}] [${e.account.username}] no nativeAccountId found. Using homeAccountId instead.`), t = e.account.homeAccountId);
      let n = this._lastSeen.get(t),
        o = e.account.idTokenClaims.iat;
      return n ? n === o ? !1 : (this._lastSeen.set(t, o), !0) : (this._lastSeen.set(t, o), !0);
    }
    async _update() {
      let e = this._accounts;
      this._logger.debug(`[update] [${this._clientId}] CachedPublicClientApplication update before: ${e.length}`), this._pca.clearCache();
      let t = await this._pca.getAllAccounts();
      this._isBrokerAvailable && (t = t.filter(a => this._accountAccess.isAllowedAccess(a))), this._accounts = t, this._logger.debug(`[update] [${this._clientId}] CachedPublicClientApplication update after: ${t.length}`);
      let n = new Set(e.map(a => a.homeAccountId)),
        o = new Set(t.map(a => a.homeAccountId)),
        i = t.filter(a => !n.has(a.homeAccountId)),
        s = e.filter(a => !o.has(a.homeAccountId));
      (i.length > 0 || s.length > 0) && (this._onDidAccountsChangeEmitter.fire({
        added: i,
        changed: [],
        deleted: s
      }), this._logger.debug(`[update] [${this._clientId}] CachedPublicClientApplication accounts changed. added: ${i.length}, deleted: ${s.length}`), t.length || (this._logger.debug(`[update] [${this._clientId}] CachedPublicClientApplication final account deleted. Firing event.`), this._onDidRemoveLastAccountEmitter.fire())), this._logger.debug(`[update] [${this._clientId}] CachedPublicClientApplication update complete`);
    }
  },
  kc = class {
    constructor() {
      this.current = Promise.resolve(null);
    }
    queue(e) {
      return this.current = this.current.then(() => e(), () => e());
    }
  };
var Qr = require("vscode"),
  ts = class r {
    constructor(e, t = []) {
      this._accountAccessSecretStorage = e;
      this._onDidAccountAccessChangeEmitter = new Qr.EventEmitter();
      this.onDidAccountAccessChange = this._onDidAccountAccessChangeEmitter.event;
      this.value = new Array();
      this._disposable = Qr.Disposable.from(...t, this._onDidAccountAccessChangeEmitter, this._accountAccessSecretStorage.onDidChange(() => this.update()));
    }
    static async create(e, t, n, o) {
      let i = await Pc.create(e, t, n, o),
        s = new r(i, [i]);
      return await s.initialize(), s;
    }
    dispose() {
      this._disposable.dispose();
    }
    async initialize() {
      await this.update();
    }
    isAllowedAccess(e) {
      return this.value.includes(e.homeAccountId);
    }
    async setAllowedAccess(e, t) {
      if (t) {
        if (this.value.includes(e.homeAccountId)) return;
        await this._accountAccessSecretStorage.store([...this.value, e.homeAccountId]);
        return;
      }
      await this._accountAccessSecretStorage.store(this.value.filter(n => n !== e.homeAccountId));
    }
    async update() {
      let e = new Set(this.value),
        t = await this._accountAccessSecretStorage.get();
      this.value = t ?? [], (e.size !== this.value.length || !this.value.every(n => e.has(n))) && this._onDidAccountAccessChangeEmitter.fire();
    }
  },
  Pc = class r {
    constructor(e, t, n, o) {
      this._secretStorage = e;
      this._cloudName = t;
      this._logger = n;
      this._migrations = o;
      this._onDidChangeEmitter = new Qr.EventEmitter();
      this.onDidChange = this._onDidChangeEmitter.event;
      this._key = `accounts-${this._cloudName}`;
      this._disposable = Qr.Disposable.from(this._onDidChangeEmitter, this._secretStorage.onDidChange(i => {
        i.key === this._key && this._onDidChangeEmitter.fire();
      }));
    }
    static async create(e, t, n, o) {
      let i = new r(e, t, n, o);
      return await i.initialize(), i;
    }
    async initialize() {
      if (!(!this._migrations || (await this.get()))) try {
        let t = new Set();
        for (let {
          clientId: n,
          authority: o
        } of this._migrations) {
          let i = `accounts-${this._cloudName}-${n}-${o}`,
            s = await this._secretStorage.get(i);
          s && JSON.parse(s).forEach(c => t.add(c));
        }
        t.size > 0 && (await this.store(Array.from(t)));
      } catch (t) {
        this._logger.error(`Failed to migrate account access secret storage: ${t}`);
      }
    }
    async get() {
      let e = await this._secretStorage.get(this._key);
      if (e) return JSON.parse(e);
    }
    store(e) {
      return this._secretStorage.store(this._key, JSON.stringify(e));
    }
    delete() {
      return this._secretStorage.delete(this._key);
    }
    dispose() {
      this._disposable.dispose();
    }
  };
var rs = class r {
    constructor(e, t, n, o, i) {
      this._pcasSecretStorage = e;
      this._accountAccess = t;
      this._secretStorage = n;
      this._logger = o;
      this._pcas = new Map();
      this._pcaDisposables = new Map();
      this._onDidAccountsChangeEmitter = new ht.EventEmitter();
      this.onDidAccountsChange = this._onDidAccountsChangeEmitter.event;
      this._disposable = ht.Disposable.from(...i, this._registerSecretStorageHandler(), this._onDidAccountsChangeEmitter);
    }
    static async create(e, t, n) {
      let o = await Oc.create(e, n),
        i = await o.getOldValue(),
        s = await ts.create(e, n, t, i),
        a = new r(o, s, e, t, [o, s]);
      return await a.initialize(), a;
    }
    _registerSecretStorageHandler() {
      return this._pcasSecretStorage.onDidChange(() => this._handleSecretStorageChange());
    }
    async initialize() {
      this._logger.debug("[initialize] Initializing PublicClientApplicationManager");
      let e;
      try {
        e = await this._pcasSecretStorage.get();
      } catch (i) {
        this._logger.error("[initialize] Error initializing PublicClientApplicationManager:", i), await this._pcasSecretStorage.delete();
      }
      if (!e) return;
      let t = new Array();
      for (let i of e) try {
        t.push(this._doCreatePublicClientApplication(i));
      } catch {
        this._logger.error("[initialize] Error intitializing PCA:", i);
      }
      let n = await Promise.allSettled(t),
        o = !1;
      for (let i of n) if (i.status === "rejected") this._logger.error("[initialize] Error getting PCA:", i.reason);else if (!i.value.accounts.length) {
        o = !0;
        let s = i.value.clientId;
        this._pcaDisposables.get(s)?.dispose(), this._pcaDisposables.delete(s), this._pcas.delete(s), this._logger.debug(`[initialize] [${s}] PCA disposed because it's empty.`);
      }
      o && (await this._storePublicClientApplications()), this._logger.debug("[initialize] PublicClientApplicationManager initialized");
    }
    dispose() {
      this._disposable.dispose(), ht.Disposable.from(...this._pcaDisposables.values()).dispose();
    }
    async getOrCreate(e, t) {
      let n = this._pcas.get(e);
      if (n ? this._logger.debug(`[getOrCreate] [${e}] PublicClientApplicationManager cache hit`) : (this._logger.debug(`[getOrCreate] [${e}] PublicClientApplicationManager cache miss, creating new PCA...`), n = await this._doCreatePublicClientApplication(e), await this._storePublicClientApplications(), this._logger.debug(`[getOrCreate] [${e}] PCA created.`)), t?.length) {
        this._logger.debug(`[getOrCreate] [${e}] Migrating refresh tokens to PCA...`);
        for (let o of t) try {
          (await n.acquireTokenByRefreshToken({
            refreshToken: o,
            forceCache: !0,
            scopes: []
          }))?.account && this._logger.debug(`[getOrCreate] [${e}] Refresh token migrated to PCA.`);
        } catch (i) {
          this._logger.error(`[getOrCreate] [${e}] Error migrating refresh token:`, i);
        }
      }
      return n;
    }
    async _doCreatePublicClientApplication(e) {
      let t = await es.create(e, this._secretStorage, this._accountAccess, this._logger);
      this._pcas.set(e, t);
      let n = ht.Disposable.from(t, t.onDidAccountsChange(o => this._onDidAccountsChangeEmitter.fire(o)), t.onDidRemoveLastAccount(() => {
        n.dispose(), this._pcaDisposables.delete(e), this._pcas.delete(e), this._logger.debug(`[_doCreatePublicClientApplication] [${e}] PCA disposed. Firing off storing of PCAs...`), this._storePublicClientApplications();
      }));
      return this._pcaDisposables.set(e, n), t.accounts.length > 0 && this._onDidAccountsChangeEmitter.fire({
        added: t.accounts,
        changed: [],
        deleted: []
      }), t;
    }
    getAll() {
      return Array.from(this._pcas.values());
    }
    async _handleSecretStorageChange() {
      this._logger.debug("[_handleSecretStorageChange] Handling PCAs secret storage change...");
      let e;
      try {
        e = await this._pcasSecretStorage.get();
      } catch {
        await this._storePublicClientApplications();
        return;
      }
      if (!e) {
        this._logger.debug("[_handleSecretStorageChange] PCAs deleted in secret storage. Disposing all..."), ht.Disposable.from(...this._pcaDisposables.values()).dispose(), this._pcas.clear(), this._pcaDisposables.clear(), this._logger.debug("[_handleSecretStorageChange] Finished PCAs secret storage change.");
        return;
      }
      let t = new Set(e);
      for (let n of this._pcas.keys()) t.delete(n) || this._logger.debug(`[_handleSecretStorageChange] PCA was deleted in another window: ${n}`);
      for (let n of t) try {
        this._logger.debug(`[_handleSecretStorageChange] [${n}] Creating new PCA that was created in another window...`), await this._doCreatePublicClientApplication(n), this._logger.debug(`[_handleSecretStorageChange] [${n}] PCA created.`);
      } catch {
        this._logger.error(`Failed to create new PublicClientApplication: ${n}`);
        continue;
      }
      this._logger.debug("[_handleSecretStorageChange] Finished handling PCAs secret storage change.");
    }
    _storePublicClientApplications() {
      return this._pcasSecretStorage.store(Array.from(this._pcas.keys()));
    }
  },
  Oc = class r {
    constructor(e, t) {
      this._secretStorage = e;
      this._cloudName = t;
      this._onDidChangeEmitter = new ht.EventEmitter();
      this.onDidChange = this._onDidChangeEmitter.event;
      this._oldKey = `publicClientApplications-${this._cloudName}`;
      this._key = `publicClients-${this._cloudName}`;
      this._disposable = ht.Disposable.from(this._onDidChangeEmitter, this._secretStorage.onDidChange(n => {
        n.key === this._key && this._onDidChangeEmitter.fire();
      }));
    }
    static async create(e, t) {
      let n = new r(e, t);
      return await n.initialize(), n;
    }
    async initialize() {
      let e = await this.getOldValue();
      if (!e) return;
      let t = (await this.get()) ?? [];
      for (let {
        clientId: n
      } of e) t.includes(n) || t.push(n);
      await this.store(t);
    }
    async get() {
      let e = await this._secretStorage.get(this._key);
      if (e) return JSON.parse(e);
    }
    async getOldValue() {
      let e = await this._secretStorage.get(this._oldKey);
      if (!e) return;
      let t = [];
      for (let n of JSON.parse(e)) {
        let o = JSON.parse(n);
        o.clientId && o.authority && t.push(o);
      }
      return t;
    }
    store(e) {
      return this._secretStorage.store(this._key, JSON.stringify(e));
    }
    delete() {
      return this._secretStorage.delete(this._key);
    }
    dispose() {
      this._disposable.dispose();
    }
  };
var rI = {
    dispose: () => {}
  },
  nI = (r, e, t) => rI,
  Zn = class {
    constructor(e, t) {
      this.telemetryLevel = "off";
      this.onDidChangeTelemetryLevel = nI;
    }
    sendTelemetryEvent(e, t, n) {}
    sendRawTelemetryEvent(e, t, n) {}
    sendDangerousTelemetryEvent(e, t, n) {}
    sendTelemetryErrorEvent(e, t, n) {}
    sendDangerousTelemetryErrorEvent(e, t, n) {}
    dispose() {
      return Promise.resolve();
    }
  };
var eo = class {
    constructor(e) {
      this.sharedProperties = {};
      this._telemetryReporter = new Zn("");
    }
    get telemetryReporter() {
      return this._telemetryReporter;
    }
    setSharedProperty(e, t) {
      this.sharedProperties[e] = t;
    }
    postEvent(e, t) {
      let n = {
        ...this.sharedProperties,
        ...Object.fromEntries(t)
      };
      this._telemetryReporter.sendTelemetryEvent(e, n);
    }
    sendLoginEvent(e) {
      this._telemetryReporter.sendTelemetryEvent("login", {
        scopes: JSON.stringify(this._scrubGuids(e))
      });
    }
    sendLoginFailedEvent() {
      this._telemetryReporter.sendTelemetryEvent("loginFailed");
    }
    sendLogoutEvent() {
      this._telemetryReporter.sendTelemetryEvent("logout");
    }
    sendLogoutFailedEvent() {
      this._telemetryReporter.sendTelemetryEvent("logoutFailed");
    }
    sendAccountEvent(e, t) {
      this._telemetryReporter.sendTelemetryEvent("account", {
        scopes: JSON.stringify(this._scrubGuids(e)),
        accountType: t
      });
    }
    _scrubGuids(e) {
      return e.map(t => t.replace(/[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}/i, "{guid}"));
    }
  },
  ns = class extends eo {
    sendLoginEvent(e) {
      this._telemetryReporter.sendTelemetryEvent("loginMicrosoftSovereignCloud", {
        scopes: JSON.stringify(this._scrubGuids(e))
      });
    }
    sendLoginFailedEvent() {
      this._telemetryReporter.sendTelemetryEvent("loginMicrosoftSovereignCloudFailed");
    }
    sendLogoutEvent() {
      this._telemetryReporter.sendTelemetryEvent("logoutMicrosoftSovereignCloud");
    }
    sendLogoutFailedEvent() {
      this._telemetryReporter.sendTelemetryEvent("logoutMicrosoftSovereignCloudFailed");
    }
  };