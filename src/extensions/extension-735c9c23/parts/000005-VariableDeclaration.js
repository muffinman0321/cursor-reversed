var p = {
    LIBRARY_NAME: "MSAL.JS",
    SKU: "msal.js.common",
    CACHE_PREFIX: "msal",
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
    CODE_RESPONSE_TYPE: "code",
    CODE_GRANT_TYPE: "authorization_code",
    RT_GRANT_TYPE: "refresh_token",
    FRAGMENT_RESPONSE_MODE: "fragment",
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
    TOKEN_RESPONSE_TYPE: "token",
    ID_TOKEN_RESPONSE_TYPE: "id_token",
    SHR_NONCE_VALIDITY: 240,
    INVALID_INSTANCE: "invalid_instance"
  },
  M = {
    SUCCESS: 200,
    SUCCESS_RANGE_START: 200,
    SUCCESS_RANGE_END: 299,
    REDIRECT: 302,
    CLIENT_ERROR: 400,
    CLIENT_ERROR_RANGE_START: 400,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    REQUEST_TIMEOUT: 408,
    TOO_MANY_REQUESTS: 429,
    CLIENT_ERROR_RANGE_END: 499,
    SERVER_ERROR: 500,
    SERVER_ERROR_RANGE_START: 500,
    SERVICE_UNAVAILABLE: 503,
    GATEWAY_TIMEOUT: 504,
    SERVER_ERROR_RANGE_END: 599,
    MULTI_SIDED_ERROR: 600
  },
  Oe = [p.OPENID_SCOPE, p.PROFILE_SCOPE, p.OFFLINE_ACCESS_SCOPE],
  Es = [...Oe, p.EMAIL_SCOPE],
  B = {
    CONTENT_TYPE: "Content-Type",
    CONTENT_LENGTH: "Content-Length",
    RETRY_AFTER: "Retry-After",
    CCS_HEADER: "X-AnchorMailbox",
    WWWAuthenticate: "WWW-Authenticate",
    AuthenticationInfo: "Authentication-Info",
    X_MS_REQUEST_ID: "x-ms-request-id",
    X_MS_HTTP_VERSION: "x-ms-httpver"
  };
var xe = {
    COMMON: "common",
    ORGANIZATIONS: "organizations",
    CONSUMERS: "consumers"
  },
  mr = {
    ACCESS_TOKEN: "access_token",
    XMS_CC: "xms_cc"
  },
  Je = {
    LOGIN: "login",
    SELECT_ACCOUNT: "select_account",
    CONSENT: "consent",
    NONE: "none",
    CREATE: "create",
    NO_SESSION: "no_session"
  },
  fr = {
    PLAIN: "plain",
    S256: "S256"
  },
  Xc = {
    QUERY: "query",
    FRAGMENT: "fragment"
  },
  mt = {
    ...Xc,
    FORM_POST: "form_post"
  },
  Xe = {
    IMPLICIT_GRANT: "implicit",
    AUTHORIZATION_CODE_GRANT: "authorization_code",
    CLIENT_CREDENTIALS_GRANT: "client_credentials",
    RESOURCE_OWNER_PASSWORD_GRANT: "password",
    REFRESH_TOKEN_GRANT: "refresh_token",
    DEVICE_CODE_GRANT: "device_code",
    JWT_BEARER: "urn:ietf:params:oauth:grant-type:jwt-bearer"
  },
  gr = {
    MSSTS_ACCOUNT_TYPE: "MSSTS",
    ADFS_ACCOUNT_TYPE: "ADFS",
    MSAV1_ACCOUNT_TYPE: "MSA",
    GENERIC_ACCOUNT_TYPE: "Generic"
  },
  V = {
    CACHE_KEY_SEPARATOR: "-",
    CLIENT_INFO_SEPARATOR: "."
  },
  D = {
    ID_TOKEN: "IdToken",
    ACCESS_TOKEN: "AccessToken",
    ACCESS_TOKEN_WITH_AUTH_SCHEME: "AccessToken_With_AuthScheme",
    REFRESH_TOKEN: "RefreshToken"
  };
var tn = "appmetadata",
  Zc = "client_info",
  ft = "1",
  Er = {
    CACHE_KEY: "authority-metadata",
    REFRESH_TIME_SECONDS: 3600 * 24
  },
  fe = {
    CONFIG: "config",
    CACHE: "cache",
    NETWORK: "network",
    HARDCODED_VALUES: "hardcoded_values"
  },
  K = {
    SCHEMA_VERSION: 5,
    MAX_CUR_HEADER_BYTES: 80,
    MAX_LAST_HEADER_BYTES: 330,
    MAX_CACHED_ERRORS: 50,
    CACHE_KEY: "server-telemetry",
    CATEGORY_SEPARATOR: "|",
    VALUE_SEPARATOR: ",",
    OVERFLOW_TRUE: "1",
    OVERFLOW_FALSE: "0",
    UNKNOWN_ERROR: "unknown_error"
  },
  O = {
    BEARER: "Bearer",
    POP: "pop",
    SSH: "ssh-cert"
  },
  Ze = {
    DEFAULT_THROTTLE_TIME_SECONDS: 60,
    DEFAULT_MAX_THROTTLE_TIME_SECONDS: 3600,
    THROTTLING_PREFIX: "throttling",
    X_MS_LIB_CAPABILITY_VALUE: "retry-after, h429"
  },
  po = {
    INVALID_GRANT_ERROR: "invalid_grant",
    CLIENT_MISMATCH_ERROR: "client_mismatch"
  },
  mo = {
    username: "username",
    password: "password"
  },
  rn = {
    httpSuccess: 200,
    httpBadRequest: 400
  },
  xt = {
    FAILED_AUTO_DETECTION: "1",
    INTERNAL_CACHE: "2",
    ENVIRONMENT_VARIABLE: "3",
    IMDS: "4"
  },
  fo = {
    CONFIGURED_MATCHES_DETECTED: "1",
    CONFIGURED_NO_AUTO_DETECTION: "2",
    CONFIGURED_NOT_DETECTED: "3",
    AUTO_DETECTION_REQUESTED_SUCCESSFUL: "4",
    AUTO_DETECTION_REQUESTED_FAILED: "5"
  },
  Le = {
    NOT_APPLICABLE: "0",
    FORCE_REFRESH_OR_CLAIMS: "1",
    NO_CACHED_ACCESS_TOKEN: "2",
    CACHED_ACCESS_TOKEN_EXPIRED: "3",
    PROACTIVELY_REFRESHED: "4"
  };
var As = 300;
var sn = {};
pt(sn, {
  postRequestFailed: () => on,
  unexpectedError: () => nn
});
var nn = "unexpected_error",
  on = "post_request_failed";
var go = {
    [nn]: "Unexpected error in authentication.",
    [on]: "Post request failed from the network, could be a 4xx/5xx or a network unavailability. Please check the exact error code for details."
  },
  el = {
    unexpectedError: {
      code: nn,
      desc: go[nn]
    },
    postRequestFailed: {
      code: on,
      desc: go[on]
    }
  },
  w = class r extends Error {
    constructor(e, t, n) {
      let o = t ? `${e}: ${t}` : e;
      super(o), Object.setPrototypeOf(this, r.prototype), this.errorCode = e || p.EMPTY_STRING, this.errorMessage = t || p.EMPTY_STRING, this.subError = n || p.EMPTY_STRING, this.name = "AuthError";
    }
    setCorrelationId(e) {
      this.correlationId = e;
    }
  };
function ys(r, e) {
  return new w(r, e ? `${go[r]} ${e}` : go[r]);
}
var le = {};
pt(le, {
  authTimeNotFound: () => et,
  authorizationCodeMissingFromServerResponse: () => Jt,
  bindingKeyNotRemoved: () => En,
  cannotAppendScopeSet: () => jt,
  cannotRemoveEmptyScope: () => Yt,
  clientInfoDecodingError: () => gt,
  clientInfoEmptyError: () => Lt,
  deviceCodeExpired: () => dn,
  deviceCodePollingCancelled: () => ln,
  deviceCodeUnknownError: () => un,
  emptyInputScopeSet: () => yt,
  endSessionEndpointNotSupported: () => Xt,
  endpointResolutionError: () => ge,
  hashNotDeserialized: () => qt,
  invalidAssertion: () => mn,
  invalidCacheEnvironment: () => rt,
  invalidCacheRecord: () => Wt,
  invalidClientCredential: () => fn,
  invalidState: () => Fe,
  keyIdMissing: () => Zt,
  maxAgeTranspired: () => $t,
  methodNotImplemented: () => _,
  missingTenantIdError: () => Tn,
  multipleMatchingAccounts: () => cn,
  multipleMatchingAppMetadata: () => Kt,
  multipleMatchingTokens: () => an,
  nestedAppAuthBridgeDisabled: () => Cn,
  networkError: () => Ht,
  noAccountFound: () => hn,
  noAccountInSilentRequest: () => tt,
  noCryptoObject: () => Tt,
  noNetworkConnectivity: () => An,
  nonceMismatch: () => Vt,
  nullOrEmptyToken: () => Ft,
  openIdConfigError: () => Bt,
  requestCannotBeMade: () => zt,
  stateMismatch: () => Gt,
  stateNotFound: () => At,
  tokenClaimsCnfRequiredForSignedJwt: () => Qt,
  tokenParsingError: () => Et,
  tokenRefreshRequired: () => Ge,
  unexpectedCredentialType: () => pn,
  userCanceled: () => yn,
  userTimeoutReached: () => gn
});
var gt = "client_info_decoding_error",
  Lt = "client_info_empty_error",
  Et = "token_parsing_error",
  Ft = "null_or_empty_token",
  ge = "endpoints_resolution_error",
  Ht = "network_error",
  Bt = "openid_config_error",
  qt = "hash_not_deserialized",
  Fe = "invalid_state",
  Gt = "state_mismatch",
  At = "state_not_found",
  Vt = "nonce_mismatch",
  et = "auth_time_not_found",
  $t = "max_age_transpired",
  an = "multiple_matching_tokens",
  cn = "multiple_matching_accounts",
  Kt = "multiple_matching_appMetadata",
  zt = "request_cannot_be_made",
  Yt = "cannot_remove_empty_scope",
  jt = "cannot_append_scopeset",
  yt = "empty_input_scopeset",
  ln = "device_code_polling_cancelled",
  dn = "device_code_expired",
  un = "device_code_unknown_error",
  tt = "no_account_in_silent_request",
  Wt = "invalid_cache_record",
  rt = "invalid_cache_environment",
  hn = "no_account_found",
  Tt = "no_crypto_object",
  pn = "unexpected_credential_type",
  mn = "invalid_assertion",
  fn = "invalid_client_credential",
  Ge = "token_refresh_required",
  gn = "user_timeout_reached",
  Qt = "token_claims_cnf_required_for_signedjwt",
  Jt = "authorization_code_missing_from_server_response",
  En = "binding_key_not_removed",
  Xt = "end_session_endpoint_not_supported",
  Zt = "key_id_missing",
  An = "no_network_connectivity",
  yn = "user_canceled",
  Tn = "missing_tenant_id_error",
  _ = "method_not_implemented",
  Cn = "nested_app_auth_bridge_disabled";
var S = {
    [gt]: "The client info could not be parsed/decoded correctly",
    [Lt]: "The client info was empty",
    [Et]: "Token cannot be parsed",
    [Ft]: "The token is null or empty",
    [ge]: "Endpoints cannot be resolved",
    [Ht]: "Network request failed",
    [Bt]: "Could not retrieve endpoints. Check your authority and verify the .well-known/openid-configuration endpoint returns the required endpoints.",
    [qt]: "The hash parameters could not be deserialized",
    [Fe]: "State was not the expected format",
    [Gt]: "State mismatch error",
    [At]: "State not found",
    [Vt]: "Nonce mismatch error",
    [et]: "Max Age was requested and the ID token is missing the auth_time variable. auth_time is an optional claim and is not enabled by default - it must be enabled. See https://aka.ms/msaljs/optional-claims for more information.",
    [$t]: "Max Age is set to 0, or too much time has elapsed since the last end-user authentication.",
    [an]: "The cache contains multiple tokens satisfying the requirements. Call AcquireToken again providing more requirements such as authority or account.",
    [cn]: "The cache contains multiple accounts satisfying the given parameters. Please pass more info to obtain the correct account",
    [Kt]: "The cache contains multiple appMetadata satisfying the given parameters. Please pass more info to obtain the correct appMetadata",
    [zt]: "Token request cannot be made without authorization code or refresh token.",
    [Yt]: "Cannot remove null or empty scope from ScopeSet",
    [jt]: "Cannot append ScopeSet",
    [yt]: "Empty input ScopeSet cannot be processed",
    [ln]: "Caller has cancelled token endpoint polling during device code flow by setting DeviceCodeRequest.cancel = true.",
    [dn]: "Device code is expired.",
    [un]: "Device code stopped polling for unknown reasons.",
    [tt]: "Please pass an account object, silent flow is not supported without account information",
    [Wt]: "Cache record object was null or undefined.",
    [rt]: "Invalid environment when attempting to create cache entry",
    [hn]: "No account found in cache for given key.",
    [Tt]: "No crypto object detected.",
    [pn]: "Unexpected credential type.",
    [mn]: "Client assertion must meet requirements described in https://tools.ietf.org/html/rfc7515",
    [fn]: "Client credential (secret, certificate, or assertion) must not be empty when creating a confidential client. An application should at most have one credential",
    [Ge]: "Cannot return token from cache because it must be refreshed. This may be due to one of the following reasons: forceRefresh parameter is set to true, claims have been requested, there is no cached access token or it is expired.",
    [gn]: "User defined timeout for device code polling reached",
    [Qt]: "Cannot generate a POP jwt if the token_claims are not populated",
    [Jt]: "Server response does not contain an authorization code to proceed",
    [En]: "Could not remove the credential's binding key from storage.",
    [Xt]: "The provided authority does not support logout",
    [Zt]: "A keyId value is missing from the requested bound token's cache record and is required to match the token to it's stored binding key.",
    [An]: "No network connectivity. Check your internet connection.",
    [yn]: "User cancelled the flow.",
    [Tn]: "A tenant id - not common, organizations, or consumers - must be specified when using the client_credentials flow.",
    [_]: "This method has not been implemented",
    [Cn]: "The nested app auth bridge is disabled"
  },
  tl = {
    clientInfoDecodingError: {
      code: gt,
      desc: S[gt]
    },
    clientInfoEmptyError: {
      code: Lt,
      desc: S[Lt]
    },
    tokenParsingError: {
      code: Et,
      desc: S[Et]
    },
    nullOrEmptyToken: {
      code: Ft,
      desc: S[Ft]
    },
    endpointResolutionError: {
      code: ge,
      desc: S[ge]
    },
    networkError: {
      code: Ht,
      desc: S[Ht]
    },
    unableToGetOpenidConfigError: {
      code: Bt,
      desc: S[Bt]
    },
    hashNotDeserialized: {
      code: qt,
      desc: S[qt]
    },
    invalidStateError: {
      code: Fe,
      desc: S[Fe]
    },
    stateMismatchError: {
      code: Gt,
      desc: S[Gt]
    },
    stateNotFoundError: {
      code: At,
      desc: S[At]
    },
    nonceMismatchError: {
      code: Vt,
      desc: S[Vt]
    },
    authTimeNotFoundError: {
      code: et,
      desc: S[et]
    },
    maxAgeTranspired: {
      code: $t,
      desc: S[$t]
    },
    multipleMatchingTokens: {
      code: an,
      desc: S[an]
    },
    multipleMatchingAccounts: {
      code: cn,
      desc: S[cn]
    },
    multipleMatchingAppMetadata: {
      code: Kt,
      desc: S[Kt]
    },
    tokenRequestCannotBeMade: {
      code: zt,
      desc: S[zt]
    },
    removeEmptyScopeError: {
      code: Yt,
      desc: S[Yt]
    },
    appendScopeSetError: {
      code: jt,
      desc: S[jt]
    },
    emptyInputScopeSetError: {
      code: yt,
      desc: S[yt]
    },
    DeviceCodePollingCancelled: {
      code: ln,
      desc: S[ln]
    },
    DeviceCodeExpired: {
      code: dn,
      desc: S[dn]
    },
    DeviceCodeUnknownError: {
      code: un,
      desc: S[un]
    },
    NoAccountInSilentRequest: {
      code: tt,
      desc: S[tt]
    },
    invalidCacheRecord: {
      code: Wt,
      desc: S[Wt]
    },
    invalidCacheEnvironment: {
      code: rt,
      desc: S[rt]
    },
    noAccountFound: {
      code: hn,
      desc: S[hn]
    },
    noCryptoObj: {
      code: Tt,
      desc: S[Tt]
    },
    unexpectedCredentialType: {
      code: pn,
      desc: S[pn]
    },
    invalidAssertion: {
      code: mn,
      desc: S[mn]
    },
    invalidClientCredential: {
      code: fn,
      desc: S[fn]
    },
    tokenRefreshRequired: {
      code: Ge,
      desc: S[Ge]
    },
    userTimeoutReached: {
      code: gn,
      desc: S[gn]
    },
    tokenClaimsRequired: {
      code: Qt,
      desc: S[Qt]
    },
    noAuthorizationCodeFromServer: {
      code: Jt,
      desc: S[Jt]
    },
    bindingKeyNotRemovedError: {
      code: En,
      desc: S[En]
    },
    logoutNotSupported: {
      code: Xt,
      desc: S[Xt]
    },
    keyIdMissing: {
      code: Zt,
      desc: S[Zt]
    },
    noNetworkConnectivity: {
      code: An,
      desc: S[An]
    },
    userCanceledError: {
      code: yn,
      desc: S[yn]
    },
    missingTenantIdError: {
      code: Tn,
      desc: S[Tn]
    },
    nestedAppAuthBridgeDisabled: {
      code: Cn,
      desc: S[Cn]
    }
  },
  er = class r extends w {
    constructor(e, t) {
      super(e, t ? `${S[e]}: ${t}` : S[e]), this.name = "ClientAuthError", Object.setPrototypeOf(this, r.prototype);
    }
  };
function f(r, e) {
  return new er(r, e);
}
var Ts = {
  createNewGuid: () => {
    throw f(_);
  },
  base64Decode: () => {
    throw f(_);
  },
  base64Encode: () => {
    throw f(_);
  },
  base64UrlEncode: () => {
    throw f(_);
  },
  encodeKid: () => {
    throw f(_);
  },
  async getPublicKeyThumbprint() {
    throw f(_);
  },
  async removeTokenBindingKey() {
    throw f(_);
  },
  async clearKeystore() {
    throw f(_);
  },
  async signJwt() {
    throw f(_);
  },
  async hashString() {
    throw f(_);
  }
};
var k;
(function (r) {
  r[r.Error = 0] = "Error", r[r.Warning = 1] = "Warning", r[r.Info = 2] = "Info", r[r.Verbose = 3] = "Verbose", r[r.Trace = 4] = "Trace";
})(k || (k = {}));
var Ve = class r {
  constructor(e, t, n) {
    this.level = k.Info;
    let o = () => {},
      i = e || r.createDefaultLoggerOptions();
    this.localCallback = i.loggerCallback || o, this.piiLoggingEnabled = i.piiLoggingEnabled || !1, this.level = typeof i.logLevel == "number" ? i.logLevel : k.Info, this.correlationId = i.correlationId || p.EMPTY_STRING, this.packageName = t || p.EMPTY_STRING, this.packageVersion = n || p.EMPTY_STRING;
  }
  static createDefaultLoggerOptions() {
    return {
      loggerCallback: () => {},
      piiLoggingEnabled: !1,
      logLevel: k.Info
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
    let i = `${`[${new Date().toUTCString()}] : [${t.correlationId || this.correlationId || ""}]`} : ${this.packageName}@${this.packageVersion} : ${k[t.logLevel]} - ${e}`;
    this.executeCallback(t.logLevel, i, t.containsPii || !1);
  }
  executeCallback(e, t, n) {
    this.localCallback && this.localCallback(e, t, n);
  }
  error(e, t) {
    this.logMessage(e, {
      logLevel: k.Error,
      containsPii: !1,
      correlationId: t || p.EMPTY_STRING
    });
  }
  errorPii(e, t) {
    this.logMessage(e, {
      logLevel: k.Error,
      containsPii: !0,
      correlationId: t || p.EMPTY_STRING
    });
  }
  warning(e, t) {
    this.logMessage(e, {
      logLevel: k.Warning,
      containsPii: !1,
      correlationId: t || p.EMPTY_STRING
    });
  }
  warningPii(e, t) {
    this.logMessage(e, {
      logLevel: k.Warning,
      containsPii: !0,
      correlationId: t || p.EMPTY_STRING
    });
  }
  info(e, t) {
    this.logMessage(e, {
      logLevel: k.Info,
      containsPii: !1,
      correlationId: t || p.EMPTY_STRING
    });
  }
  infoPii(e, t) {
    this.logMessage(e, {
      logLevel: k.Info,
      containsPii: !0,
      correlationId: t || p.EMPTY_STRING
    });
  }
  verbose(e, t) {
    this.logMessage(e, {
      logLevel: k.Verbose,
      containsPii: !1,
      correlationId: t || p.EMPTY_STRING
    });
  }
  verbosePii(e, t) {
    this.logMessage(e, {
      logLevel: k.Verbose,
      containsPii: !0,
      correlationId: t || p.EMPTY_STRING
    });
  }
  trace(e, t) {
    this.logMessage(e, {
      logLevel: k.Trace,
      containsPii: !1,
      correlationId: t || p.EMPTY_STRING
    });
  }
  tracePii(e, t) {
    this.logMessage(e, {
      logLevel: k.Trace,
      containsPii: !0,
      correlationId: t || p.EMPTY_STRING
    });
  }
  isPiiLoggingEnabled() {
    return this.piiLoggingEnabled || !1;
  }
};
var Eo = "@azure/msal-common",
  Ar = "14.16.1";
var Ct = {
  None: "none",
  AzurePublic: "https://login.microsoftonline.com",
  AzurePpe: "https://login.windows-ppe.net",
  AzureChina: "https://login.chinacloudapi.cn",
  AzureGermany: "https://login.microsoftonline.de",
  AzureUsGovernment: "https://login.microsoftonline.us"
};
var z = {};
pt(z, {
  createAccessTokenEntity: () => Is,
  createIdTokenEntity: () => Ss,
  createRefreshTokenEntity: () => _s,
  generateAppMetadataKey: () => wf,
  generateAuthorityMetadataExpiresAt: () => To,
  generateCredentialKey: () => Sn,
  isAccessTokenEntity: () => Ef,
  isAppMetadataEntity: () => kf,
  isAuthorityMetadataEntity: () => Pf,
  isAuthorityMetadataExpired: () => Co,
  isCredentialEntity: () => yo,
  isIdTokenEntity: () => Af,
  isRefreshTokenEntity: () => yf,
  isServerTelemetryEntity: () => vf,
  isThrottlingEntity: () => Rf,
  updateAuthorityEndpointMetadata: () => Tr,
  updateCloudDiscoveryMetadata: () => In
});
function St(r, e) {
  let t = ff(r);
  try {
    let n = e(t);
    return JSON.parse(n);
  } catch {
    throw f(Et);
  }
}
function ff(r) {
  if (!r) throw f(Ft);
  let t = /^([^\.\s]*)\.([^\.\s]+)\.([^\.\s]*)$/.exec(r);
  if (!t || t.length < 4) throw f(Et);
  return t[2];
}
function Ao(r, e) {
  if (e === 0 || Date.now() - 3e5 > r + e) throw f($t);
}
var Z = {};
pt(Z, {
  delay: () => gf,
  isTokenExpired: () => yr,
  nowSeconds: () => we,
  wasClockTurnedBack: () => Cs
});
function we() {
  return Math.round(new Date().getTime() / 1e3);
}
function yr(r, e) {
  let t = Number(r) || 0;
  return we() + e > t;
}
function Cs(r) {
  return Number(r) > we();
}
function gf(r, e) {
  return new Promise(t => setTimeout(() => t(e), r));
}
function Sn(r) {
  return [Tf(r), Cf(r), Sf(r), If(r), _f(r)].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
}
function Ss(r, e, t, n, o) {
  return {
    credentialType: D.ID_TOKEN,
    homeAccountId: r,
    environment: e,
    clientId: n,
    secret: t,
    realm: o
  };
}
function Is(r, e, t, n, o, i, s, a, c, l, d, u, g, m, A) {
  let C = {
    homeAccountId: r,
    credentialType: D.ACCESS_TOKEN,
    secret: t,
    cachedAt: we().toString(),
    expiresOn: s.toString(),
    extendedExpiresOn: a.toString(),
    environment: e,
    clientId: n,
    realm: o,
    target: i,
    tokenType: d || O.BEARER
  };
  if (u && (C.userAssertionHash = u), l && (C.refreshOn = l.toString()), m && (C.requestedClaims = m, C.requestedClaimsHash = A), C.tokenType?.toLowerCase() !== O.BEARER.toLowerCase()) switch (C.credentialType = D.ACCESS_TOKEN_WITH_AUTH_SCHEME, C.tokenType) {
    case O.POP:
      let U = St(t, c);
      if (!U?.cnf?.kid) throw f(Qt);
      C.keyId = U.cnf.kid;
      break;
    case O.SSH:
      C.keyId = g;
  }
  return C;
}
function _s(r, e, t, n, o, i, s) {
  let a = {
    credentialType: D.REFRESH_TOKEN,
    homeAccountId: r,
    environment: e,
    clientId: n,
    secret: t
  };
  return i && (a.userAssertionHash = i), o && (a.familyId = o), s && (a.expiresOn = s.toString()), a;
}
function yo(r) {
  return r.hasOwnProperty("homeAccountId") && r.hasOwnProperty("environment") && r.hasOwnProperty("credentialType") && r.hasOwnProperty("clientId") && r.hasOwnProperty("secret");
}
function Ef(r) {
  return r ? yo(r) && r.hasOwnProperty("realm") && r.hasOwnProperty("target") && (r.credentialType === D.ACCESS_TOKEN || r.credentialType === D.ACCESS_TOKEN_WITH_AUTH_SCHEME) : !1;
}
function Af(r) {
  return r ? yo(r) && r.hasOwnProperty("realm") && r.credentialType === D.ID_TOKEN : !1;
}
function yf(r) {
  return r ? yo(r) && r.credentialType === D.REFRESH_TOKEN : !1;
}
function Tf(r) {
  return [r.homeAccountId, r.environment].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
}
function Cf(r) {
  let e = r.credentialType === D.REFRESH_TOKEN && r.familyId || r.clientId;
  return [r.credentialType, e, r.realm || ""].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
}
function Sf(r) {
  return (r.target || "").toLowerCase();
}
function If(r) {
  return (r.requestedClaimsHash || "").toLowerCase();
}
function _f(r) {
  return r.tokenType && r.tokenType.toLowerCase() !== O.BEARER.toLowerCase() ? r.tokenType.toLowerCase() : "";
}
function vf(r, e) {
  let t = r.indexOf(K.CACHE_KEY) === 0,
    n = !0;
  return e && (n = e.hasOwnProperty("failedRequests") && e.hasOwnProperty("errors") && e.hasOwnProperty("cacheHits")), t && n;
}
function Rf(r, e) {
  let t = !1;
  r && (t = r.indexOf(Ze.THROTTLING_PREFIX) === 0);
  let n = !0;
  return e && (n = e.hasOwnProperty("throttleTime")), t && n;
}
function wf({
  environment: r,
  clientId: e
}) {
  return [tn, r, e].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
}
function kf(r, e) {
  return e ? r.indexOf(tn) === 0 && e.hasOwnProperty("clientId") && e.hasOwnProperty("environment") : !1;
}
function Pf(r, e) {
  return e ? r.indexOf(Er.CACHE_KEY) === 0 && e.hasOwnProperty("aliases") && e.hasOwnProperty("preferred_cache") && e.hasOwnProperty("preferred_network") && e.hasOwnProperty("canonical_authority") && e.hasOwnProperty("authorization_endpoint") && e.hasOwnProperty("token_endpoint") && e.hasOwnProperty("issuer") && e.hasOwnProperty("aliasesFromNetwork") && e.hasOwnProperty("endpointsFromNetwork") && e.hasOwnProperty("expiresAt") && e.hasOwnProperty("jwks_uri") : !1;
}
function To() {
  return we() + Er.REFRESH_TIME_SECONDS;
}
function Tr(r, e, t) {
  r.authorization_endpoint = e.authorization_endpoint, r.token_endpoint = e.token_endpoint, r.end_session_endpoint = e.end_session_endpoint, r.issuer = e.issuer, r.endpointsFromNetwork = t, r.jwks_uri = e.jwks_uri;
}
function In(r, e, t) {
  r.aliases = e.aliases, r.preferred_cache = e.preferred_cache, r.preferred_network = e.preferred_network, r.aliasesFromNetwork = t;
}
function Co(r) {
  return r.expiresAt <= we();
}
var Cr = "redirect_uri_empty",
  So = "claims_request_parsing_error",
  Sr = "authority_uri_insecure",
  nt = "url_parse_error",
  Ir = "empty_url_error",
  _r = "empty_input_scopes_error",
  vr = "invalid_prompt_value",
  It = "invalid_claims",
  Rr = "token_request_empty",
  wr = "logout_request_empty",
  kr = "invalid_code_challenge_method",
  _t = "pkce_params_missing",
  tr = "invalid_cloud_discovery_metadata",
  Pr = "invalid_authority_metadata",
  Or = "untrusted_authority",
  vt = "missing_ssh_jwk",
  Io = "missing_ssh_kid",
  _o = "missing_nonce_authentication_header",
  vo = "invalid_authentication_header",
  Ro = "cannot_set_OIDCOptions",
  wo = "cannot_allow_native_broker",
  ko = "authority_mismatch";
var q = {
    [Cr]: "A redirect URI is required for all calls, and none has been set.",
    [So]: "Could not parse the given claims request object.",
    [Sr]: "Authority URIs must use https.  Please see here for valid authority configuration options: https://docs.microsoft.com/en-us/azure/active-directory/develop/msal-js-initializing-client-applications#configuration-options",
    [nt]: "URL could not be parsed into appropriate segments.",
    [Ir]: "URL was empty or null.",
    [_r]: "Scopes cannot be passed as null, undefined or empty array because they are required to obtain an access token.",
    [vr]: "Please see here for valid configuration options: https://azuread.github.io/microsoft-authentication-library-for-js/ref/modules/_azure_msal_common.html#commonauthorizationurlrequest",
    [It]: "Given claims parameter must be a stringified JSON object.",
    [Rr]: "Token request was empty and not found in cache.",
    [wr]: "The logout request was null or undefined.",
    [kr]: 'code_challenge_method passed is invalid. Valid values are "plain" and "S256".',
    [_t]: "Both params: code_challenge and code_challenge_method are to be passed if to be sent in the request",
    [tr]: "Invalid cloudDiscoveryMetadata provided. Must be a stringified JSON object containing tenant_discovery_endpoint and metadata fields",
    [Pr]: "Invalid authorityMetadata provided. Must by a stringified JSON object containing authorization_endpoint, token_endpoint, issuer fields.",
    [Or]: "The provided authority is not a trusted authority. Please include this authority in the knownAuthorities config parameter.",
    [vt]: "Missing sshJwk in SSH certificate request. A stringified JSON Web Key is required when using the SSH authentication scheme.",
    [Io]: "Missing sshKid in SSH certificate request. A string that uniquely identifies the public SSH key is required when using the SSH authentication scheme.",
    [_o]: "Unable to find an authentication header containing server nonce. Either the Authentication-Info or WWW-Authenticate headers must be present in order to obtain a server nonce.",
    [vo]: "Invalid authentication header provided",
    [Ro]: "Cannot set OIDCOptions parameter. Please change the protocol mode to OIDC or use a non-Microsoft authority.",
    [wo]: "Cannot set allowNativeBroker parameter to true when not in AAD protocol mode.",
    [ko]: "Authority mismatch error. Authority provided in login request or PublicClientApplication config does not match the environment of the provided account. Please use a matching account or make an interactive request to login to this authority."
  },
  bf = {
    redirectUriNotSet: {
      code: Cr,
      desc: q[Cr]
    },
    claimsRequestParsingError: {
      code: So,
      desc: q[So]
    },
    authorityUriInsecure: {
      code: Sr,
      desc: q[Sr]
    },
    urlParseError: {
      code: nt,
      desc: q[nt]
    },
    urlEmptyError: {
      code: Ir,
      desc: q[Ir]
    },
    emptyScopesError: {
      code: _r,
      desc: q[_r]
    },
    invalidPrompt: {
      code: vr,
      desc: q[vr]
    },
    invalidClaimsRequest: {
      code: It,
      desc: q[It]
    },
    tokenRequestEmptyError: {
      code: Rr,
      desc: q[Rr]
    },
    logoutRequestEmptyError: {
      code: wr,
      desc: q[wr]
    },
    invalidCodeChallengeMethod: {
      code: kr,
      desc: q[kr]
    },
    invalidCodeChallengeParams: {
      code: _t,
      desc: q[_t]
    },
    invalidCloudDiscoveryMetadata: {
      code: tr,
      desc: q[tr]
    },
    invalidAuthorityMetadata: {
      code: Pr,
      desc: q[Pr]
    },
    untrustedAuthority: {
      code: Or,
      desc: q[Or]
    },
    missingSshJwk: {
      code: vt,
      desc: q[vt]
    },
    missingSshKid: {
      code: Io,
      desc: q[Io]
    },
    missingNonceAuthenticationHeader: {
      code: _o,
      desc: q[_o]
    },
    invalidAuthenticationHeader: {
      code: vo,
      desc: q[vo]
    },
    cannotSetOIDCOptions: {
      code: Ro,
      desc: q[Ro]
    },
    cannotAllowNativeBroker: {
      code: wo,
      desc: q[wo]
    },
    authorityMismatch: {
      code: ko,
      desc: q[ko]
    }
  },
  Po = class r extends w {
    constructor(e) {
      super(e, q[e]), this.name = "ClientConfigurationError", Object.setPrototypeOf(this, r.prototype);
    }
  };
function N(r) {
  return new Po(r);
}
var $ = class {
  static isEmptyObj(e) {
    if (e) try {
      let t = JSON.parse(e);
      return Object.keys(t).length === 0;
    } catch {}
    return !0;
  }
  static startsWith(e, t) {
    return e.indexOf(t) === 0;
  }
  static endsWith(e, t) {
    return e.length >= t.length && e.lastIndexOf(t) === e.length - t.length;
  }
  static queryStringToObject(e) {
    let t = {},
      n = e.split("&"),
      o = i => decodeURIComponent(i.replace(/\+/g, " "));
    return n.forEach(i => {
      if (i.trim()) {
        let [s, a] = i.split(/=(.+)/g, 2);
        s && a && (t[o(s)] = o(a));
      }
    }), t;
  }
  static trimArrayEntries(e) {
    return e.map(t => t.trim());
  }
  static removeEmptyStringsFromArray(e) {
    return e.filter(t => !!t);
  }
  static jsonParseHelper(e) {
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  static matchPattern(e, t) {
    return new RegExp(e.replace(/\\/g, "\\\\").replace(/\*/g, "[^ ]*").replace(/\?/g, "\\?")).test(t);
  }
};
var ke = class r {
  constructor(e) {
    let t = e ? $.trimArrayEntries([...e]) : [],
      n = t ? $.removeEmptyStringsFromArray(t) : [];
    this.validateInputScopes(n), this.scopes = new Set(), n.forEach(o => this.scopes.add(o));
  }
  static fromString(e) {
    let n = (e || p.EMPTY_STRING).split(" ");
    return new r(n);
  }
  static createSearchScopes(e) {
    let t = new r(e);
    return t.containsOnlyOIDCScopes() ? t.removeScope(p.OFFLINE_ACCESS_SCOPE) : t.removeOIDCScopes(), t;
  }
  validateInputScopes(e) {
    if (!e || e.length < 1) throw N(_r);
  }
  containsScope(e) {
    let t = this.printScopesLowerCase().split(" "),
      n = new r(t);
    return e ? n.scopes.has(e.toLowerCase()) : !1;
  }
  containsScopeSet(e) {
    return !e || e.scopes.size <= 0 ? !1 : this.scopes.size >= e.scopes.size && e.asArray().every(t => this.containsScope(t));
  }
  containsOnlyOIDCScopes() {
    let e = 0;
    return Es.forEach(t => {
      this.containsScope(t) && (e += 1);
    }), this.scopes.size === e;
  }
  appendScope(e) {
    e && this.scopes.add(e.trim());
  }
  appendScopes(e) {
    try {
      e.forEach(t => this.appendScope(t));
    } catch {
      throw f(jt);
    }
  }
  removeScope(e) {
    if (!e) throw f(Yt);
    this.scopes.delete(e.trim());
  }
  removeOIDCScopes() {
    Es.forEach(e => {
      this.scopes.delete(e);
    });
  }
  unionScopeSets(e) {
    if (!e) throw f(yt);
    let t = new Set();
    return e.scopes.forEach(n => t.add(n.toLowerCase())), this.scopes.forEach(n => t.add(n.toLowerCase())), t;
  }
  intersectingScopeSets(e) {
    if (!e) throw f(yt);
    e.containsOnlyOIDCScopes() || e.removeOIDCScopes();
    let t = this.unionScopeSets(e),
      n = e.getScopeCount(),
      o = this.getScopeCount();
    return t.size < o + n;
  }
  getScopeCount() {
    return this.scopes.size;
  }
  asArray() {
    let e = [];
    return this.scopes.forEach(t => e.push(t)), e;
  }
  printScopes() {
    return this.scopes ? this.asArray().join(" ") : p.EMPTY_STRING;
  }
  printScopesLowerCase() {
    return this.printScopes().toLowerCase();
  }
};
function br(r, e) {
  if (!r) throw f(Lt);
  try {
    let t = e(r);
    return JSON.parse(t);
  } catch {
    throw f(gt);
  }
}
function ot(r) {
  if (!r) throw f(gt);
  let e = r.split(V.CLIENT_INFO_SEPARATOR, 2);
  return {
    uid: e[0],
    utid: e.length < 2 ? p.EMPTY_STRING : e[1]
  };
}
function _n(r, e) {
  return !!r && !!e && r === e.split(".")[1];
}
function vn(r, e, t, n) {
  if (n) {
    let {
        oid: o,
        sub: i,
        tid: s,
        name: a,
        tfp: c,
        acr: l
      } = n,
      d = s || c || l || "";
    return {
      tenantId: d,
      localAccountId: o || i || "",
      name: a,
      isHomeTenant: _n(d, r)
    };
  } else return {
    tenantId: t,
    localAccountId: e,
    isHomeTenant: _n(t, r)
  };
}
function Oo(r, e, t, n) {
  let o = r;
  if (e) {
    let {
      isHomeTenant: i,
      ...s
    } = e;
    o = {
      ...r,
      ...s
    };
  }
  if (t) {
    let {
      isHomeTenant: i,
      ...s
    } = vn(r.homeAccountId, r.localAccountId, r.tenantId, t);
    return o = {
      ...o,
      ...s,
      idTokenClaims: t,
      idToken: n
    }, o;
  }
  return o;
}
var be = {
  Default: 0,
  Adfs: 1,
  Dsts: 2,
  Ciam: 3
};
function bo(r) {
  return r && (r.tid || r.tfp || r.acr) || null;
}
var He = {
  AAD: "AAD",
  OIDC: "OIDC"
};