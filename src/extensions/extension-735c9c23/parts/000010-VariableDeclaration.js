var Aa = "invalid_file_extension",
  ya = "invalid_file_path",
  Un = "invalid_managed_identity_id_type",
  Ta = "invalid_secret",
  Rl = "missing_client_id",
  wl = "network_unavailable",
  Ca = "platform_not_supported",
  Sa = "unable_to_create_azure_arc",
  Ia = "unable_to_create_cloud_shell",
  _a = "unable_to_create_source",
  va = "unable_to_read_secret_file",
  kl = "user_assigned_not_available_at_runtime",
  Ra = "www_authenticate_header_missing",
  wa = "www_authenticate_header_unsupported_format",
  ir = {
    [ye.AZURE_POD_IDENTITY_AUTHORITY_HOST]: "azure_pod_identity_authority_host_url_malformed",
    [ye.IDENTITY_ENDPOINT]: "identity_endpoint_url_malformed",
    [ye.IMDS_ENDPOINT]: "imds_endpoint_url_malformed",
    [ye.MSI_ENDPOINT]: "msi_endpoint_url_malformed"
  };
var hg = {
    [Aa]: "The file path in the WWW-Authenticate header does not contain a .key file.",
    [ya]: "The file path in the WWW-Authenticate header is not in a valid Windows or Linux Format.",
    [Un]: "More than one ManagedIdentityIdType was provided.",
    [Ta]: "The secret in the file on the file path in the WWW-Authenticate header is greater than 4096 bytes.",
    [Ca]: "The platform is not supported by Azure Arc. Azure Arc only supports Windows and Linux.",
    [Rl]: "A ManagedIdentityId id was not provided.",
    [ir.AZURE_POD_IDENTITY_AUTHORITY_HOST]: `The Managed Identity's '${ye.AZURE_POD_IDENTITY_AUTHORITY_HOST}' environment variable is malformed.`,
    [ir.IDENTITY_ENDPOINT]: `The Managed Identity's '${ye.IDENTITY_ENDPOINT}' environment variable is malformed.`,
    [ir.IMDS_ENDPOINT]: `The Managed Identity's '${ye.IMDS_ENDPOINT}' environment variable is malformed.`,
    [ir.MSI_ENDPOINT]: `The Managed Identity's '${ye.MSI_ENDPOINT}' environment variable is malformed.`,
    [wl]: "Authentication unavailable. The request to the managed identity endpoint timed out.",
    [Sa]: "Azure Arc Managed Identities can only be system assigned.",
    [Ia]: "Cloud Shell Managed Identities can only be system assigned.",
    [_a]: "Unable to create a Managed Identity source based on environment variables.",
    [va]: "Unable to read the secret file.",
    [kl]: "Service Fabric user assigned managed identity ClientId or ResourceId is not configurable at runtime.",
    [Ra]: "A 401 response was received form the Azure Arc Managed Identity, but the www-authenticate header is missing.",
    [wa]: "A 401 response was received form the Azure Arc Managed Identity, but the www-authenticate header is in an unsupported format."
  },
  ka = class r extends w {
    constructor(e) {
      super(e, hg[e]), this.name = "ManagedIdentityError", Object.setPrototypeOf(this, r.prototype);
    }
  };
function sr(r) {
  return new ka(r);
}
var W = {
    invalidLoopbackAddressType: {
      code: "invalid_loopback_server_address_type",
      desc: "Loopback server address is not type string. This is unexpected."
    },
    unableToLoadRedirectUri: {
      code: "unable_to_load_redirectUrl",
      desc: "Loopback server callback was invoked without a url. This is unexpected."
    },
    noAuthCodeInResponse: {
      code: "no_auth_code_in_response",
      desc: "No auth code found in the server response. Please check your network trace to determine what happened."
    },
    noLoopbackServerExists: {
      code: "no_loopback_server_exists",
      desc: "No loopback server exists yet."
    },
    loopbackServerAlreadyExists: {
      code: "loopback_server_already_exists",
      desc: "Loopback server already exists. Cannot create another."
    },
    loopbackServerTimeout: {
      code: "loopback_server_timeout",
      desc: "Timed out waiting for auth code listener to be registered."
    },
    stateNotFoundError: {
      code: "state_not_found",
      desc: "State not found. Please verify that the request originated from msal."
    },
    thumbprintMissing: {
      code: "thumbprint_missing_from_client_certificate",
      desc: "Client certificate does not contain a SHA-1 or SHA-256 thumbprint."
    }
  },
  Ie = class r extends w {
    constructor(e, t) {
      super(e, t), this.name = "NodeAuthError";
    }
    static createInvalidLoopbackAddressTypeError() {
      return new r(W.invalidLoopbackAddressType.code, `${W.invalidLoopbackAddressType.desc}`);
    }
    static createUnableToLoadRedirectUrlError() {
      return new r(W.unableToLoadRedirectUri.code, `${W.unableToLoadRedirectUri.desc}`);
    }
    static createNoAuthCodeInResponseError() {
      return new r(W.noAuthCodeInResponse.code, `${W.noAuthCodeInResponse.desc}`);
    }
    static createNoLoopbackServerExistsError() {
      return new r(W.noLoopbackServerExists.code, `${W.noLoopbackServerExists.desc}`);
    }
    static createLoopbackServerAlreadyExistsError() {
      return new r(W.loopbackServerAlreadyExists.code, `${W.loopbackServerAlreadyExists.desc}`);
    }
    static createLoopbackServerTimeoutError() {
      return new r(W.loopbackServerTimeout.code, `${W.loopbackServerTimeout.desc}`);
    }
    static createStateNotFoundError() {
      return new r(W.stateNotFoundError.code, W.stateNotFoundError.desc);
    }
    static createThumbprintMissingError() {
      return new r(W.thumbprintMissing.code, W.thumbprintMissing.desc);
    }
  };
var pg = {
    clientId: p.EMPTY_STRING,
    authority: p.DEFAULT_AUTHORITY,
    clientSecret: p.EMPTY_STRING,
    clientAssertion: p.EMPTY_STRING,
    clientCertificate: {
      thumbprint: p.EMPTY_STRING,
      thumbprintSha256: p.EMPTY_STRING,
      privateKey: p.EMPTY_STRING,
      x5c: p.EMPTY_STRING
    },
    knownAuthorities: [],
    cloudDiscoveryMetadata: p.EMPTY_STRING,
    authorityMetadata: p.EMPTY_STRING,
    clientCapabilities: [],
    protocolMode: He.AAD,
    azureCloudOptions: {
      azureCloudInstance: Ct.None,
      tenant: p.EMPTY_STRING
    },
    skipAuthorityMetadataCache: !1
  },
  mg = {
    claimsBasedCachingEnabled: !1
  },
  Pl = {
    loggerCallback: () => {},
    piiLoggingEnabled: !1,
    logLevel: k.Info
  },
  fg = {
    loggerOptions: Pl,
    networkClient: new Dn(),
    proxyUrl: p.EMPTY_STRING,
    customAgentOptions: {},
    disableInternalRetries: !1
  },
  gg = {
    application: {
      appName: p.EMPTY_STRING,
      appVersion: p.EMPTY_STRING
    }
  };
function Ol({
  auth: r,
  broker: e,
  cache: t,
  system: n,
  telemetry: o
}) {
  let i = {
    ...fg,
    networkClient: new Dn(n?.proxyUrl, n?.customAgentOptions),
    loggerOptions: n?.loggerOptions || Pl,
    disableInternalRetries: n?.disableInternalRetries || !1
  };
  if (r.clientCertificate && !r.clientCertificate.thumbprint && !r.clientCertificate.thumbprintSha256) throw Ie.createStateNotFoundError();
  return {
    auth: {
      ...pg,
      ...r
    },
    broker: {
      ...e
    },
    cache: {
      ...mg,
      ...t
    },
    system: {
      ...i,
      ...n
    },
    telemetry: {
      ...gg,
      ...o
    }
  };
}
var bl = J(require("crypto")),
  Xo = new Uint8Array(256),
  Jo = Xo.length;
function Pa() {
  return Jo > Xo.length - 16 && (bl.default.randomFillSync(Xo), Jo = 0), Xo.slice(Jo, Jo += 16);
}
var Nl = /^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;
function Eg(r) {
  return typeof r == "string" && Nl.test(r);
}
var Ml = Eg;
var re = [];
for (let r = 0; r < 256; ++r) re.push((r + 256).toString(16).substr(1));
function Ag(r, e = 0) {
  let t = (re[r[e + 0]] + re[r[e + 1]] + re[r[e + 2]] + re[r[e + 3]] + "-" + re[r[e + 4]] + re[r[e + 5]] + "-" + re[r[e + 6]] + re[r[e + 7]] + "-" + re[r[e + 8]] + re[r[e + 9]] + "-" + re[r[e + 10]] + re[r[e + 11]] + re[r[e + 12]] + re[r[e + 13]] + re[r[e + 14]] + re[r[e + 15]]).toLowerCase();
  if (!Ml(t)) throw TypeError("Stringified UUID is invalid");
  return t;
}
var Dl = Ag;
function yg(r, e, t) {
  r = r || {};
  let n = r.random || (r.rng || Pa)();
  if (n[6] = n[6] & 15 | 64, n[8] = n[8] & 63 | 128, e) {
    t = t || 0;
    for (let o = 0; o < 16; ++o) e[t + o] = n[o];
    return e;
  }
  return Dl(n);
}
var Oa = yg;
var Zo = class {
  generateGuid() {
    return Oa();
  }
  isGuid(e) {
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(e);
  }
};
var Me = class r {
  static base64Encode(e, t) {
    return Buffer.from(e, t).toString("base64");
  }
  static base64EncodeUrl(e, t) {
    return r.base64Encode(e, t).replace(/=/g, p.EMPTY_STRING).replace(/\+/g, "-").replace(/\//g, "_");
  }
  static base64Decode(e) {
    return Buffer.from(e, "base64").toString("utf8");
  }
  static base64DecodeUrl(e) {
    let t = e.replace(/-/g, "+").replace(/_/g, "/");
    for (; t.length % 4;) t += "=";
    return r.base64Decode(t);
  }
};
var Ul = J(require("crypto"), 1);
var Dr = class {
  sha256(e) {
    return Ul.default.createHash(Sl.SHA256).update(e).digest();
  }
};
var xl = J(require("crypto"), 1);
var ei = class {
  constructor() {
    this.hashUtils = new Dr();
  }
  async generatePkceCodes() {
    let e = this.generateCodeVerifier(),
      t = this.generateCodeChallengeFromVerifier(e);
    return {
      verifier: e,
      challenge: t
    };
  }
  generateCodeVerifier() {
    let e = [],
      t = 256 - 256 % jo.CV_CHARSET.length;
    for (; e.length <= Cl;) {
      let o = xl.default.randomBytes(1)[0];
      if (o >= t) continue;
      let i = o % jo.CV_CHARSET.length;
      e.push(jo.CV_CHARSET[i]);
    }
    let n = e.join(p.EMPTY_STRING);
    return Me.base64EncodeUrl(n);
  }
  generateCodeChallengeFromVerifier(e) {
    return Me.base64EncodeUrl(this.hashUtils.sha256(e).toString("base64"), "base64");
  }
};
var dt = class {
  constructor() {
    this.pkceGenerator = new ei(), this.guidGenerator = new Zo(), this.hashUtils = new Dr();
  }
  base64UrlEncode() {
    throw new Error("Method not implemented.");
  }
  encodeKid() {
    throw new Error("Method not implemented.");
  }
  createNewGuid() {
    return this.guidGenerator.generateGuid();
  }
  base64Encode(e) {
    return Me.base64Encode(e);
  }
  base64Decode(e) {
    return Me.base64Decode(e);
  }
  generatePkceCodes() {
    return this.pkceGenerator.generatePkceCodes();
  }
  getPublicKeyThumbprint() {
    throw new Error("Method not implemented.");
  }
  removeTokenBindingKey() {
    throw new Error("Method not implemented.");
  }
  clearKeystore() {
    throw new Error("Method not implemented.");
  }
  signJwt() {
    throw new Error("Method not implemented.");
  }
  async hashString(e) {
    return Me.base64EncodeUrl(this.hashUtils.sha256(e).toString("base64"), "base64");
  }
};
var Ur = class extends Rt {
  constructor(e, t, n, o) {
    super(t, n, e, o), this.cache = {}, this.changeEmitters = [], this.logger = e;
  }
  registerChangeEmitter(e) {
    this.changeEmitters.push(e);
  }
  emitChange() {
    this.changeEmitters.forEach(e => e.call(null));
  }
  cacheToInMemoryCache(e) {
    let t = {
      accounts: {},
      idTokens: {},
      accessTokens: {},
      refreshTokens: {},
      appMetadata: {}
    };
    for (let n in e) {
      let o = e[n];
      if (typeof o == "object") if (o instanceof ee) t.accounts[n] = o;else if (z.isIdTokenEntity(o)) t.idTokens[n] = o;else if (z.isAccessTokenEntity(o)) t.accessTokens[n] = o;else if (z.isRefreshTokenEntity(o)) t.refreshTokens[n] = o;else if (z.isAppMetadataEntity(n, o)) t.appMetadata[n] = o;else continue;
    }
    return t;
  }
  inMemoryCacheToCache(e) {
    let t = this.getCache();
    return t = {
      ...t,
      ...e.accounts,
      ...e.idTokens,
      ...e.accessTokens,
      ...e.refreshTokens,
      ...e.appMetadata
    }, t;
  }
  getInMemoryCache() {
    return this.logger.trace("Getting in-memory cache"), this.cacheToInMemoryCache(this.getCache());
  }
  setInMemoryCache(e) {
    this.logger.trace("Setting in-memory cache");
    let t = this.inMemoryCacheToCache(e);
    this.setCache(t), this.emitChange();
  }
  getCache() {
    return this.logger.trace("Getting cache key-value store"), this.cache;
  }
  setCache(e) {
    this.logger.trace("Setting cache key value store"), this.cache = e, this.emitChange();
  }
  getItem(e) {
    return this.logger.tracePii(`Item key: ${e}`), this.getCache()[e];
  }
  setItem(e, t) {
    this.logger.tracePii(`Item key: ${e}`);
    let n = this.getCache();
    n[e] = t, this.setCache(n);
  }
  getAccountKeys() {
    let e = this.getInMemoryCache();
    return Object.keys(e.accounts);
  }
  getTokenKeys() {
    let e = this.getInMemoryCache();
    return {
      idToken: Object.keys(e.idTokens),
      accessToken: Object.keys(e.accessTokens),
      refreshToken: Object.keys(e.refreshTokens)
    };
  }
  getAccount(e) {
    let t = this.getCachedAccountEntity(e);
    return t && ee.isAccountEntity(t) ? this.updateOutdatedCachedAccount(e, t, "") : null;
  }
  getCachedAccountEntity(e) {
    return this.getItem(e) ? Object.assign(new ee(), this.getItem(e)) : null;
  }
  setAccount(e) {
    let t = e.generateAccountKey();
    this.setItem(t, e);
  }
  getIdTokenCredential(e) {
    let t = this.getItem(e);
    return z.isIdTokenEntity(t) ? t : null;
  }
  setIdTokenCredential(e) {
    let t = z.generateCredentialKey(e);
    this.setItem(t, e);
  }
  getAccessTokenCredential(e) {
    let t = this.getItem(e);
    return z.isAccessTokenEntity(t) ? t : null;
  }
  setAccessTokenCredential(e) {
    let t = z.generateCredentialKey(e);
    this.setItem(t, e);
  }
  getRefreshTokenCredential(e) {
    let t = this.getItem(e);
    return z.isRefreshTokenEntity(t) ? t : null;
  }
  setRefreshTokenCredential(e) {
    let t = z.generateCredentialKey(e);
    this.setItem(t, e);
  }
  getAppMetadata(e) {
    let t = this.getItem(e);
    return z.isAppMetadataEntity(e, t) ? t : null;
  }
  setAppMetadata(e) {
    let t = z.generateAppMetadataKey(e);
    this.setItem(t, e);
  }
  getServerTelemetry(e) {
    let t = this.getItem(e);
    return t && z.isServerTelemetryEntity(e, t) ? t : null;
  }
  setServerTelemetry(e, t) {
    this.setItem(e, t);
  }
  getAuthorityMetadata(e) {
    let t = this.getItem(e);
    return t && z.isAuthorityMetadataEntity(e, t) ? t : null;
  }
  getAuthorityMetadataKeys() {
    return this.getKeys().filter(e => this.isAuthorityMetadata(e));
  }
  setAuthorityMetadata(e, t) {
    this.setItem(e, t);
  }
  getThrottlingCache(e) {
    let t = this.getItem(e);
    return t && z.isThrottlingEntity(e, t) ? t : null;
  }
  setThrottlingCache(e, t) {
    this.setItem(e, t);
  }
  removeItem(e) {
    this.logger.tracePii(`Item key: ${e}`);
    let t = !1,
      n = this.getCache();
    return n[e] && (delete n[e], t = !0), t && (this.setCache(n), this.emitChange()), t;
  }
  removeOutdatedAccount(e) {
    this.removeItem(e);
  }
  containsKey(e) {
    return this.getKeys().includes(e);
  }
  getKeys() {
    this.logger.trace("Retrieving all cache keys");
    let e = this.getCache();
    return [...Object.keys(e)];
  }
  clear() {
    this.logger.trace("Clearing cache entries created by MSAL"), this.getKeys().forEach(t => {
      this.removeItem(t);
    }), this.emitChange();
  }
  static generateInMemoryCache(e) {
    return kt.deserializeAllCache(kt.deserializeJSONBlob(e));
  }
  static generateJsonCache(e) {
    return Ut.serializeAllCache(e);
  }
  updateCredentialCacheKey(e, t) {
    let n = z.generateCredentialKey(t);
    if (e !== n) {
      let o = this.getItem(e);
      if (o) return this.removeItem(e), this.setItem(n, o), this.logger.verbose(`Updated an outdated ${t.credentialType} cache key`), n;
      this.logger.error(`Attempted to update an outdated ${t.credentialType} cache key but no item matching the outdated key was found in storage`);
    }
    return e;
  }
};
var xn = {
    Account: {},
    IdToken: {},
    AccessToken: {},
    RefreshToken: {},
    AppMetadata: {}
  },
  Ln = class {
    constructor(e, t, n) {
      this.cacheHasChanged = !1, this.storage = e, this.storage.registerChangeEmitter(this.handleChangeEvent.bind(this)), n && (this.persistence = n), this.logger = t;
    }
    hasChanged() {
      return this.cacheHasChanged;
    }
    serialize() {
      this.logger.trace("Serializing in-memory cache");
      let e = Ut.serializeAllCache(this.storage.getInMemoryCache());
      return this.cacheSnapshot ? (this.logger.trace("Reading cache snapshot from disk"), e = this.mergeState(JSON.parse(this.cacheSnapshot), e)) : this.logger.trace("No cache snapshot to merge"), this.cacheHasChanged = !1, JSON.stringify(e);
    }
    deserialize(e) {
      if (this.logger.trace("Deserializing JSON to in-memory cache"), this.cacheSnapshot = e, this.cacheSnapshot) {
        this.logger.trace("Reading cache snapshot from disk");
        let t = kt.deserializeAllCache(this.overlayDefaults(JSON.parse(this.cacheSnapshot)));
        this.storage.setInMemoryCache(t);
      } else this.logger.trace("No cache snapshot to deserialize");
    }
    getKVStore() {
      return this.storage.getCache();
    }
    async getAllAccounts(e = new dt().createNewGuid()) {
      this.logger.trace("getAllAccounts called");
      let t;
      try {
        return this.persistence && (t = new ct(this, !1), await this.persistence.beforeCacheAccess(t)), this.storage.getAllAccounts(e);
      } finally {
        this.persistence && t && (await this.persistence.afterCacheAccess(t));
      }
    }
    async getAccountByHomeId(e) {
      let t = await this.getAllAccounts();
      return e && t && t.length && t.filter(n => n.homeAccountId === e)[0] || null;
    }
    async getAccountByLocalId(e) {
      let t = await this.getAllAccounts();
      return e && t && t.length && t.filter(n => n.localAccountId === e)[0] || null;
    }
    async removeAccount(e, t = new dt().createNewGuid()) {
      this.logger.trace("removeAccount called");
      let n;
      try {
        this.persistence && (n = new ct(this, !0), await this.persistence.beforeCacheAccess(n)), await this.storage.removeAccount(ee.generateAccountCacheKey(e), t);
      } finally {
        this.persistence && n && (await this.persistence.afterCacheAccess(n));
      }
    }
    handleChangeEvent() {
      this.cacheHasChanged = !0;
    }
    mergeState(e, t) {
      this.logger.trace("Merging in-memory cache with cache snapshot");
      let n = this.mergeRemovals(e, t);
      return this.mergeUpdates(n, t);
    }
    mergeUpdates(e, t) {
      return Object.keys(t).forEach(n => {
        let o = t[n];
        if (!e.hasOwnProperty(n)) o !== null && (e[n] = o);else {
          let i = o !== null,
            s = typeof o == "object",
            a = !Array.isArray(o),
            c = typeof e[n] < "u" && e[n] !== null;
          i && s && a && c ? this.mergeUpdates(e[n], o) : e[n] = o;
        }
      }), e;
    }
    mergeRemovals(e, t) {
      this.logger.trace("Remove updated entries in cache");
      let n = e.Account ? this.mergeRemovalsDict(e.Account, t.Account) : e.Account,
        o = e.AccessToken ? this.mergeRemovalsDict(e.AccessToken, t.AccessToken) : e.AccessToken,
        i = e.RefreshToken ? this.mergeRemovalsDict(e.RefreshToken, t.RefreshToken) : e.RefreshToken,
        s = e.IdToken ? this.mergeRemovalsDict(e.IdToken, t.IdToken) : e.IdToken,
        a = e.AppMetadata ? this.mergeRemovalsDict(e.AppMetadata, t.AppMetadata) : e.AppMetadata;
      return {
        ...e,
        Account: n,
        AccessToken: o,
        RefreshToken: i,
        IdToken: s,
        AppMetadata: a
      };
    }
    mergeRemovalsDict(e, t) {
      let n = {
        ...e
      };
      return Object.keys(e).forEach(o => {
        (!t || !t.hasOwnProperty(o)) && delete n[o];
      }), n;
    }
    overlayDefaults(e) {
      return this.logger.trace("Overlaying input cache with the default cache"), {
        Account: {
          ...xn.Account,
          ...e.Account
        },
        IdToken: {
          ...xn.IdToken,
          ...e.IdToken
        },
        AccessToken: {
          ...xn.AccessToken,
          ...e.AccessToken
        },
        RefreshToken: {
          ...xn.RefreshToken,
          ...e.RefreshToken
        },
        AppMetadata: {
          ...xn.AppMetadata,
          ...e.AppMetadata
        }
      };
    }
  };
var fp = J(mp(), 1);
var Kr = class r {
  static fromAssertion(e) {
    let t = new r();
    return t.jwt = e, t;
  }
  static fromCertificate(e, t, n) {
    let o = new r();
    return o.privateKey = t, o.thumbprint = e, o.useSha256 = !1, n && (o.publicCertificate = this.parseCertificate(n)), o;
  }
  static fromCertificateWithSha256Thumbprint(e, t, n) {
    let o = new r();
    return o.privateKey = t, o.thumbprint = e, o.useSha256 = !0, n && (o.publicCertificate = this.parseCertificate(n)), o;
  }
  getJwt(e, t, n) {
    if (this.privateKey && this.thumbprint) return this.jwt && !this.isExpired() && t === this.issuer && n === this.jwtAudience ? this.jwt : this.createJwt(e, t, n);
    if (this.jwt) return this.jwt;
    throw f(le.invalidAssertion);
  }
  createJwt(e, t, n) {
    this.issuer = t, this.jwtAudience = n;
    let o = Z.nowSeconds();
    this.expirationTime = o + 600;
    let s = {
        alg: this.useSha256 ? Ne.PSS_256 : Ne.RSA_256
      },
      a = this.useSha256 ? Ne.X5T_256 : Ne.X5T;
    Object.assign(s, {
      [a]: Me.base64EncodeUrl(this.thumbprint, "hex")
    }), this.publicCertificate && Object.assign(s, {
      [Ne.X5C]: this.publicCertificate
    });
    let c = {
      [Ne.AUDIENCE]: this.jwtAudience,
      [Ne.EXPIRATION_TIME]: this.expirationTime,
      [Ne.ISSUER]: this.issuer,
      [Ne.SUBJECT]: this.issuer,
      [Ne.NOT_BEFORE]: o,
      [Ne.JWT_ID]: e.createNewGuid()
    };
    return this.jwt = fp.default.sign(c, this.privateKey, {
      header: s
    }), this.jwt;
  }
  isExpired() {
    return this.expirationTime < Z.nowSeconds();
  }
  static parseCertificate(e) {
    let t = /-----BEGIN CERTIFICATE-----\r*\n(.+?)\r*\n-----END CERTIFICATE-----/gs,
      n = [],
      o;
    for (; (o = t.exec(e)) !== null;) n.push(o[1].replace(/\r*\n/g, p.EMPTY_STRING));
    return n;
  }
};
var yc = "@azure/msal-node",
  lr = "2.16.3";
var Yn = class extends Pe {
  constructor(e) {
    super(e);
  }
  async acquireToken(e) {
    this.logger.info("in acquireToken call in username-password client");
    let t = Z.nowSeconds(),
      n = await this.executeTokenRequest(this.authority, e),
      o = new de(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
    return o.validateTokenResponse(n.body), o.handleServerTokenResponse(n.body, this.authority, t, e);
  }
  async executeTokenRequest(e, t) {
    let n = this.createTokenQueryParameters(t),
      o = b.appendQueryString(e.tokenEndpoint, n),
      i = await this.createTokenRequestBody(t),
      s = this.createTokenRequestHeaders({
        credential: t.username,
        type: Ee.UPN
      }),
      a = {
        clientId: this.config.authOptions.clientId,
        authority: e.canonicalAuthority,
        scopes: t.scopes,
        claims: t.claims,
        authenticationScheme: t.authenticationScheme,
        resourceRequestMethod: t.resourceRequestMethod,
        resourceRequestUri: t.resourceRequestUri,
        shrClaims: t.shrClaims,
        sshKid: t.sshKid
      };
    return this.executePostToTokenEndpoint(o, i, s, a, t.correlationId);
  }
  async createTokenRequestBody(e) {
    let t = new te();
    t.addClientId(this.config.authOptions.clientId), t.addUsername(e.username), t.addPassword(e.password), t.addScopes(e.scopes), t.addResponseTypeForTokenAndIdToken(), t.addGrantType(Xe.RESOURCE_OWNER_PASSWORD_GRANT), t.addClientInfo(), t.addLibraryInfo(this.config.libraryInfo), t.addApplicationTelemetry(this.config.telemetry.application), t.addThrottling(), this.serverTelemetryManager && t.addServerTelemetry(this.serverTelemetryManager);
    let n = e.correlationId || this.config.cryptoInterface.createNewGuid();
    t.addCorrelationId(n), this.config.clientCredentials.clientSecret && t.addClientSecret(this.config.clientCredentials.clientSecret);
    let o = this.config.clientCredentials.clientAssertion;
    return o && (t.addClientAssertion(await lt(o.assertion, this.config.authOptions.clientId, e.resourceRequestUri)), t.addClientAssertionType(o.assertionType)), (!$.isEmptyObj(e.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && t.addClaims(e.claims, this.config.authOptions.clientCapabilities), this.config.systemOptions.preventCorsPreflight && e.username && t.addCcsUpn(e.username), t.createQueryString();
  }
};
var zr = class {
  constructor(e) {
    this.config = Ol(e), this.cryptoProvider = new dt(), this.logger = new Ve(this.config.system.loggerOptions, yc, lr), this.storage = new Ur(this.logger, this.config.auth.clientId, this.cryptoProvider, pa(this.config.auth)), this.tokenCache = new Ln(this.storage, this.logger, this.config.cache.cachePlugin);
  }
  async getAuthCodeUrl(e) {
    this.logger.info("getAuthCodeUrl called", e.correlationId);
    let t = {
        ...e,
        ...(await this.initializeBaseRequest(e)),
        responseMode: e.responseMode || mt.QUERY,
        authenticationScheme: O.BEARER
      },
      n = await this.buildOauthClientConfiguration(t.authority, t.correlationId, t.redirectUri, void 0, void 0, e.azureCloudOptions),
      o = new Nr(n);
    return this.logger.verbose("Auth code client created", t.correlationId), o.getAuthCodeUrl(t);
  }
  async acquireTokenByCode(e, t) {
    this.logger.info("acquireTokenByCode called"), e.state && t && (this.logger.info("acquireTokenByCode - validating state"), this.validateState(e.state, t.state || ""), t = {
      ...t,
      state: ""
    });
    let n = {
        ...e,
        ...(await this.initializeBaseRequest(e)),
        authenticationScheme: O.BEARER
      },
      o = this.initializeServerTelemetryManager(Pt.acquireTokenByCode, n.correlationId);
    try {
      let i = await this.buildOauthClientConfiguration(n.authority, n.correlationId, n.redirectUri, o, void 0, e.azureCloudOptions),
        s = new Nr(i);
      return this.logger.verbose("Auth code client created", n.correlationId), await s.acquireToken(n, t);
    } catch (i) {
      throw i instanceof w && i.setCorrelationId(n.correlationId), o.cacheFailedRequest(i), i;
    }
  }
  async acquireTokenByRefreshToken(e) {
    this.logger.info("acquireTokenByRefreshToken called", e.correlationId);
    let t = {
        ...e,
        ...(await this.initializeBaseRequest(e)),
        authenticationScheme: O.BEARER
      },
      n = this.initializeServerTelemetryManager(Pt.acquireTokenByRefreshToken, t.correlationId);
    try {
      let o = await this.buildOauthClientConfiguration(t.authority, t.correlationId, t.redirectUri || "", n, void 0, e.azureCloudOptions),
        i = new wt(o);
      return this.logger.verbose("Refresh token client created", t.correlationId), await i.acquireToken(t);
    } catch (o) {
      throw o instanceof w && o.setCorrelationId(t.correlationId), n.cacheFailedRequest(o), o;
    }
  }
  async acquireTokenSilent(e) {
    let t = {
        ...e,
        ...(await this.initializeBaseRequest(e)),
        forceRefresh: e.forceRefresh || !1
      },
      n = this.initializeServerTelemetryManager(Pt.acquireTokenSilent, t.correlationId, t.forceRefresh);
    try {
      let o = await this.buildOauthClientConfiguration(t.authority, t.correlationId, t.redirectUri || "", n, void 0, e.azureCloudOptions),
        i = new Mn(o);
      return this.logger.verbose("Silent flow client created", t.correlationId), await i.acquireToken(t);
    } catch (o) {
      throw o instanceof w && o.setCorrelationId(t.correlationId), n.cacheFailedRequest(o), o;
    }
  }
  async acquireTokenByUsernamePassword(e) {
    this.logger.info("acquireTokenByUsernamePassword called", e.correlationId);
    let t = {
        ...e,
        ...(await this.initializeBaseRequest(e))
      },
      n = this.initializeServerTelemetryManager(Pt.acquireTokenByUsernamePassword, t.correlationId);
    try {
      let o = await this.buildOauthClientConfiguration(t.authority, t.correlationId, "", n, void 0, e.azureCloudOptions),
        i = new Yn(o);
      return this.logger.verbose("Username password client created", t.correlationId), await i.acquireToken(t);
    } catch (o) {
      throw o instanceof w && o.setCorrelationId(t.correlationId), n.cacheFailedRequest(o), o;
    }
  }
  getTokenCache() {
    return this.logger.info("getTokenCache called"), this.tokenCache;
  }
  validateState(e, t) {
    if (!e) throw Ie.createStateNotFoundError();
    if (e !== t) throw f(le.stateMismatch);
  }
  getLogger() {
    return this.logger;
  }
  setLogger(e) {
    this.logger = e;
  }
  async buildOauthClientConfiguration(e, t, n, o, i, s) {
    this.logger.verbose("buildOauthClientConfiguration called", t);
    let a = s || this.config.auth.azureCloudOptions,
      c = await this.createAuthority(e, t, i, a);
    return this.logger.info(`Building oauth client configuration with the following authority: ${c.tokenEndpoint}.`, t), o?.updateRegionDiscoveryMetadata(c.regionDiscoveryMetadata), {
      authOptions: {
        clientId: this.config.auth.clientId,
        authority: c,
        clientCapabilities: this.config.auth.clientCapabilities,
        redirectUri: n
      },
      loggerOptions: {
        logLevel: this.config.system.loggerOptions.logLevel,
        loggerCallback: this.config.system.loggerOptions.loggerCallback,
        piiLoggingEnabled: this.config.system.loggerOptions.piiLoggingEnabled,
        correlationId: t
      },
      cacheOptions: {
        claimsBasedCachingEnabled: this.config.cache.claimsBasedCachingEnabled
      },
      cryptoInterface: this.cryptoProvider,
      networkInterface: this.config.system.networkClient,
      storageInterface: this.storage,
      serverTelemetryManager: o,
      clientCredentials: {
        clientSecret: this.clientSecret,
        clientAssertion: await this.getClientAssertion(c)
      },
      libraryInfo: {
        sku: ue.MSAL_SKU,
        version: lr,
        cpu: process.arch || p.EMPTY_STRING,
        os: process.platform || p.EMPTY_STRING
      },
      telemetry: this.config.telemetry,
      persistencePlugin: this.config.cache.cachePlugin,
      serializableCache: this.tokenCache
    };
  }
  async getClientAssertion(e) {
    return this.developerProvidedClientAssertion && (this.clientAssertion = Kr.fromAssertion(await lt(this.developerProvidedClientAssertion, this.config.auth.clientId, e.tokenEndpoint))), this.clientAssertion && {
      assertion: this.clientAssertion.getJwt(this.cryptoProvider, this.config.auth.clientId, e.tokenEndpoint),
      assertionType: ue.JWT_BEARER_ASSERTION_TYPE
    };
  }
  async initializeBaseRequest(e) {
    return this.logger.verbose("initializeRequestScopes called", e.correlationId), e.authenticationScheme && e.authenticationScheme === O.POP && this.logger.verbose("Authentication Scheme 'pop' is not supported yet, setting Authentication Scheme to 'Bearer' for request", e.correlationId), e.authenticationScheme = O.BEARER, this.config.cache.claimsBasedCachingEnabled && e.claims && !$.isEmptyObj(e.claims) && (e.requestedClaimsHash = await this.cryptoProvider.hashString(e.claims)), {
      ...e,
      scopes: [...(e && e.scopes || []), ...Oe],
      correlationId: e && e.correlationId || this.cryptoProvider.createNewGuid(),
      authority: e.authority || this.config.auth.authority
    };
  }
  initializeServerTelemetryManager(e, t, n) {
    let o = {
      clientId: this.config.auth.clientId,
      correlationId: t,
      apiId: e,
      forceRefresh: n || !1
    };
    return new or(o, this.storage);
  }
  async createAuthority(e, t, n, o) {
    this.logger.verbose("createAuthority called", t);
    let i = st.generateAuthority(e, o),
      s = {
        protocolMode: this.config.auth.protocolMode,
        knownAuthorities: this.config.auth.knownAuthorities,
        cloudDiscoveryMetadata: this.config.auth.cloudDiscoveryMetadata,
        authorityMetadata: this.config.auth.authorityMetadata,
        azureRegionConfiguration: n,
        skipAuthorityMetadataCache: this.config.auth.skipAuthorityMetadataCache
      };
    return qo.createDiscoveredInstance(i, this.config.system.networkClient, this.storage, s, this.logger, t);
  }
  clearCache() {
    this.storage.clear();
  }
};
var gp = J(require("http"), 1);
var bi = class {
  async listenForAuthCode(e, t) {
    if (this.server) throw Ie.createLoopbackServerAlreadyExistsError();
    return new Promise((n, o) => {
      this.server = gp.default.createServer((i, s) => {
        let a = i.url;
        if (a) {
          if (a === p.FORWARD_SLASH) {
            s.end(e || "Auth code was successfully acquired. You can close this window now.");
            return;
          }
        } else {
          s.end(t || "Error occurred loading redirectUrl"), o(Ie.createUnableToLoadRedirectUrlError());
          return;
        }
        let c = this.getRedirectUri(),
          l = new URL(a, c),
          d = No.getDeserializedResponse(l.search) || {};
        d.code && (s.writeHead(M.REDIRECT, {
          location: c
        }), s.end()), d.error && s.end(t || `Error occurred: ${d.error}`), n(d);
      }), this.server.listen(0, "127.0.0.1");
    });
  }
  getRedirectUri() {
    if (!this.server || !this.server.listening) throw Ie.createNoLoopbackServerExistsError();
    let e = this.server.address();
    if (!e || typeof e == "string" || !e.port) throw this.closeServer(), Ie.createInvalidLoopbackAddressTypeError();
    let t = e && e.port;
    return `${ue.HTTP_PROTOCOL}${ue.LOCALHOST}:${t}`;
  }
  closeServer() {
    this.server && (this.server.close(), typeof this.server.closeAllConnections == "function" && this.server.closeAllConnections(), this.server.unref(), this.server = void 0);
  }
};