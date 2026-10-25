var ee = class r {
  generateAccountId() {
    return [this.homeAccountId, this.environment].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
  }
  generateAccountKey() {
    return r.generateAccountCacheKey({
      homeAccountId: this.homeAccountId,
      environment: this.environment,
      tenantId: this.realm,
      username: this.username,
      localAccountId: this.localAccountId
    });
  }
  getAccountInfo() {
    return {
      homeAccountId: this.homeAccountId,
      environment: this.environment,
      tenantId: this.realm,
      username: this.username,
      localAccountId: this.localAccountId,
      name: this.name,
      nativeAccountId: this.nativeAccountId,
      authorityType: this.authorityType,
      tenantProfiles: new Map((this.tenantProfiles || []).map(e => [e.tenantId, e]))
    };
  }
  isSingleTenant() {
    return !this.tenantProfiles;
  }
  static generateAccountCacheKey(e) {
    let t = e.homeAccountId.split(".")[1];
    return [e.homeAccountId, e.environment || "", t || e.tenantId || ""].join(V.CACHE_KEY_SEPARATOR).toLowerCase();
  }
  static createAccount(e, t, n) {
    let o = new r();
    t.authorityType === be.Adfs ? o.authorityType = gr.ADFS_ACCOUNT_TYPE : t.protocolMode === He.AAD ? o.authorityType = gr.MSSTS_ACCOUNT_TYPE : o.authorityType = gr.GENERIC_ACCOUNT_TYPE;
    let i;
    e.clientInfo && n && (i = br(e.clientInfo, n)), o.clientInfo = e.clientInfo, o.homeAccountId = e.homeAccountId, o.nativeAccountId = e.nativeAccountId;
    let s = e.environment || t && t.getPreferredCache();
    if (!s) throw f(rt);
    o.environment = s, o.realm = i?.utid || bo(e.idTokenClaims) || "", o.localAccountId = i?.uid || e.idTokenClaims?.oid || e.idTokenClaims?.sub || "";
    let a = e.idTokenClaims?.preferred_username || e.idTokenClaims?.upn,
      c = e.idTokenClaims?.emails ? e.idTokenClaims.emails[0] : null;
    if (o.username = a || c || "", o.name = e.idTokenClaims?.name || "", o.cloudGraphHostName = e.cloudGraphHostName, o.msGraphHost = e.msGraphHost, e.tenantProfiles) o.tenantProfiles = e.tenantProfiles;else {
      let l = vn(e.homeAccountId, o.localAccountId, o.realm, e.idTokenClaims);
      o.tenantProfiles = [l];
    }
    return o;
  }
  static createFromAccountInfo(e, t, n) {
    let o = new r();
    return o.authorityType = e.authorityType || gr.GENERIC_ACCOUNT_TYPE, o.homeAccountId = e.homeAccountId, o.localAccountId = e.localAccountId, o.nativeAccountId = e.nativeAccountId, o.realm = e.tenantId, o.environment = e.environment, o.username = e.username, o.name = e.name, o.cloudGraphHostName = t, o.msGraphHost = n, o.tenantProfiles = Array.from(e.tenantProfiles?.values() || []), o;
  }
  static generateHomeAccountId(e, t, n, o, i) {
    if (!(t === be.Adfs || t === be.Dsts)) {
      if (e) try {
        let s = br(e, o.base64Decode);
        if (s.uid && s.utid) return `${s.uid}.${s.utid}`;
      } catch {}
      n.warning("No client info in response");
    }
    return i?.sub || "";
  }
  static isAccountEntity(e) {
    return e ? e.hasOwnProperty("homeAccountId") && e.hasOwnProperty("environment") && e.hasOwnProperty("realm") && e.hasOwnProperty("localAccountId") && e.hasOwnProperty("username") && e.hasOwnProperty("authorityType") : !1;
  }
  static accountInfoIsEqual(e, t, n) {
    if (!e || !t) return !1;
    let o = !0;
    if (n) {
      let i = e.idTokenClaims || {},
        s = t.idTokenClaims || {};
      o = i.iat === s.iat && i.nonce === s.nonce;
    }
    return e.homeAccountId === t.homeAccountId && e.localAccountId === t.localAccountId && e.username === t.username && e.tenantId === t.tenantId && e.environment === t.environment && e.nativeAccountId === t.nativeAccountId && o;
  }
};
var No = {};
pt(No, {
  getDeserializedResponse: () => vs,
  stripLeadingHashOrQuery: () => rl
});
function rl(r) {
  return r.startsWith("#/") ? r.substring(2) : r.startsWith("#") || r.startsWith("?") ? r.substring(1) : r;
}
function vs(r) {
  if (!r || r.indexOf("=") < 0) return null;
  try {
    let e = rl(r),
      t = Object.fromEntries(new URLSearchParams(e));
    if (t.code || t.error || t.error_description || t.state) return t;
  } catch {
    throw f(qt);
  }
  return null;
}
var b = class r {
  get urlString() {
    return this._urlString;
  }
  constructor(e) {
    if (this._urlString = e, !this._urlString) throw N(Ir);
    e.includes("#") || (this._urlString = r.canonicalizeUri(e));
  }
  static canonicalizeUri(e) {
    if (e) {
      let t = e.toLowerCase();
      return $.endsWith(t, "?") ? t = t.slice(0, -1) : $.endsWith(t, "?/") && (t = t.slice(0, -2)), $.endsWith(t, "/") || (t += "/"), t;
    }
    return e;
  }
  validateAsUri() {
    let e;
    try {
      e = this.getUrlComponents();
    } catch {
      throw N(nt);
    }
    if (!e.HostNameAndPort || !e.PathSegments) throw N(nt);
    if (!e.Protocol || e.Protocol.toLowerCase() !== "https:") throw N(Sr);
  }
  static appendQueryString(e, t) {
    return t ? e.indexOf("?") < 0 ? `${e}?${t}` : `${e}&${t}` : e;
  }
  static removeHashFromUrl(e) {
    return r.canonicalizeUri(e.split("#")[0]);
  }
  replaceTenantPath(e) {
    let t = this.getUrlComponents(),
      n = t.PathSegments;
    return e && n.length !== 0 && (n[0] === xe.COMMON || n[0] === xe.ORGANIZATIONS) && (n[0] = e), r.constructAuthorityUriFromObject(t);
  }
  getUrlComponents() {
    let e = RegExp("^(([^:/?#]+):)?(//([^/?#]*))?([^?#]*)(\\?([^#]*))?(#(.*))?"),
      t = this.urlString.match(e);
    if (!t) throw N(nt);
    let n = {
        Protocol: t[1],
        HostNameAndPort: t[4],
        AbsolutePath: t[5],
        QueryString: t[7]
      },
      o = n.AbsolutePath.split("/");
    return o = o.filter(i => i && i.length > 0), n.PathSegments = o, n.QueryString && n.QueryString.endsWith("/") && (n.QueryString = n.QueryString.substring(0, n.QueryString.length - 1)), n;
  }
  static getDomainFromUrl(e) {
    let t = RegExp("^([^:/?#]+://)?([^/?#]*)"),
      n = e.match(t);
    if (!n) throw N(nt);
    return n[2];
  }
  static getAbsoluteUrl(e, t) {
    if (e[0] === p.FORWARD_SLASH) {
      let o = new r(t).getUrlComponents();
      return o.Protocol + "//" + o.HostNameAndPort + e;
    }
    return e;
  }
  static constructAuthorityUriFromObject(e) {
    return new r(e.Protocol + "//" + e.HostNameAndPort + "/" + e.PathSegments.join("/"));
  }
  static hashContainsKnownProperties(e) {
    return !!vs(e);
  }
};
var ol = {
    endpointMetadata: {
      "login.microsoftonline.com": {
        token_endpoint: "https://login.microsoftonline.com/{tenantid}/oauth2/v2.0/token",
        jwks_uri: "https://login.microsoftonline.com/{tenantid}/discovery/v2.0/keys",
        issuer: "https://login.microsoftonline.com/{tenantid}/v2.0",
        authorization_endpoint: "https://login.microsoftonline.com/{tenantid}/oauth2/v2.0/authorize",
        end_session_endpoint: "https://login.microsoftonline.com/{tenantid}/oauth2/v2.0/logout"
      },
      "login.chinacloudapi.cn": {
        token_endpoint: "https://login.chinacloudapi.cn/{tenantid}/oauth2/v2.0/token",
        jwks_uri: "https://login.chinacloudapi.cn/{tenantid}/discovery/v2.0/keys",
        issuer: "https://login.partner.microsoftonline.cn/{tenantid}/v2.0",
        authorization_endpoint: "https://login.chinacloudapi.cn/{tenantid}/oauth2/v2.0/authorize",
        end_session_endpoint: "https://login.chinacloudapi.cn/{tenantid}/oauth2/v2.0/logout"
      },
      "login.microsoftonline.us": {
        token_endpoint: "https://login.microsoftonline.us/{tenantid}/oauth2/v2.0/token",
        jwks_uri: "https://login.microsoftonline.us/{tenantid}/discovery/v2.0/keys",
        issuer: "https://login.microsoftonline.us/{tenantid}/v2.0",
        authorization_endpoint: "https://login.microsoftonline.us/{tenantid}/oauth2/v2.0/authorize",
        end_session_endpoint: "https://login.microsoftonline.us/{tenantid}/oauth2/v2.0/logout"
      }
    },
    instanceDiscoveryMetadata: {
      tenant_discovery_endpoint: "https://{canonicalAuthority}/v2.0/.well-known/openid-configuration",
      metadata: [{
        preferred_network: "login.microsoftonline.com",
        preferred_cache: "login.windows.net",
        aliases: ["login.microsoftonline.com", "login.windows.net", "login.microsoft.com", "sts.windows.net"]
      }, {
        preferred_network: "login.partner.microsoftonline.cn",
        preferred_cache: "login.partner.microsoftonline.cn",
        aliases: ["login.partner.microsoftonline.cn", "login.chinacloudapi.cn"]
      }, {
        preferred_network: "login.microsoftonline.de",
        preferred_cache: "login.microsoftonline.de",
        aliases: ["login.microsoftonline.de"]
      }, {
        preferred_network: "login.microsoftonline.us",
        preferred_cache: "login.microsoftonline.us",
        aliases: ["login.microsoftonline.us", "login.usgovcloudapi.net"]
      }, {
        preferred_network: "login-us.microsoftonline.com",
        preferred_cache: "login-us.microsoftonline.com",
        aliases: ["login-us.microsoftonline.com"]
      }]
    }
  },
  Rs = ol.endpointMetadata,
  ws = ol.instanceDiscoveryMetadata,
  ks = new Set();
ws.metadata.forEach(r => {
  r.aliases.forEach(e => {
    ks.add(e);
  });
});
function il(r, e) {
  let t,
    n = r.canonicalAuthority;
  if (n) {
    let o = new b(n).getUrlComponents().HostNameAndPort;
    t = nl(o, r.cloudDiscoveryMetadata?.metadata, fe.CONFIG, e) || nl(o, ws.metadata, fe.HARDCODED_VALUES, e) || r.knownAuthorities;
  }
  return t || [];
}
function nl(r, e, t, n) {
  if (n?.trace(`getAliasesFromMetadata called with source: ${t}`), r && e) {
    let o = Rn(e, r);
    if (o) return n?.trace(`getAliasesFromMetadata: found cloud discovery metadata in ${t}, returning aliases`), o.aliases;
    n?.trace(`getAliasesFromMetadata: did not find cloud discovery metadata in ${t}`);
  }
  return null;
}
function sl(r) {
  return Rn(ws.metadata, r);
}
function Rn(r, e) {
  for (let t = 0; t < r.length; t++) {
    let n = r[t];
    if (n.aliases.includes(e)) return n;
  }
  return null;
}
var Ps = "cache_quota_exceeded",
  Mo = "cache_error_unknown";
var Os = {
    [Ps]: "Exceeded cache storage capacity.",
    [Mo]: "Unexpected error occurred when using cache storage."
  },
  wn = class r extends Error {
    constructor(e, t) {
      let n = t || (Os[e] ? Os[e] : Os[Mo]);
      super(`${e}: ${n}`), Object.setPrototypeOf(this, r.prototype), this.name = "CacheError", this.errorCode = e, this.errorMessage = n;
    }
  };
function al(r) {
  return r instanceof Error ? r.name === "QuotaExceededError" || r.name === "NS_ERROR_DOM_QUOTA_REACHED" || r.message.includes("exceeded the quota") ? new wn(Ps) : new wn(r.name, r.message) : new wn(Mo);
}
var Rt = class r {
    constructor(e, t, n, o) {
      this.clientId = e, this.cryptoImpl = t, this.commonLogger = n.clone(Eo, Ar), this.staticAuthorityOptions = o;
    }
    getAllAccounts(e, t) {
      return this.buildTenantProfiles(this.getAccountsFilteredBy(t || {}, e), e, t);
    }
    getAccountInfoFilteredBy(e, t) {
      let n = this.getAllAccounts(t, e);
      return n.length > 1 ? n.sort(i => i.idTokenClaims ? -1 : 1)[0] : n.length === 1 ? n[0] : null;
    }
    getBaseAccountInfo(e, t) {
      let n = this.getAccountsFilteredBy(e, t);
      return n.length > 0 ? n[0].getAccountInfo() : null;
    }
    buildTenantProfiles(e, t, n) {
      return e.flatMap(o => this.getTenantProfilesFromAccountEntity(o, t, n?.tenantId, n));
    }
    getTenantedAccountInfoByFilter(e, t, n, o, i) {
      let s = null,
        a;
      if (i && !this.tenantProfileMatchesFilter(n, i)) return null;
      let c = this.getIdToken(e, o, t, n.tenantId);
      return c && (a = St(c.secret, this.cryptoImpl.base64Decode), !this.idTokenClaimsMatchTenantProfileFilter(a, i)) ? null : (s = Oo(e, n, a, c?.secret), s);
    }
    getTenantProfilesFromAccountEntity(e, t, n, o) {
      let i = e.getAccountInfo(),
        s = i.tenantProfiles || new Map(),
        a = this.getTokenKeys();
      if (n) {
        let l = s.get(n);
        if (l) s = new Map([[n, l]]);else return [];
      }
      let c = [];
      return s.forEach(l => {
        let d = this.getTenantedAccountInfoByFilter(i, a, l, t, o);
        d && c.push(d);
      }), c;
    }
    tenantProfileMatchesFilter(e, t) {
      return !(t.localAccountId && !this.matchLocalAccountIdFromTenantProfile(e, t.localAccountId) || t.name && e.name !== t.name || t.isHomeTenant !== void 0 && e.isHomeTenant !== t.isHomeTenant);
    }
    idTokenClaimsMatchTenantProfileFilter(e, t) {
      return !(t && (t.localAccountId && !this.matchLocalAccountIdFromTokenClaims(e, t.localAccountId) || t.loginHint && !this.matchLoginHintFromTokenClaims(e, t.loginHint) || t.username && !this.matchUsername(e.preferred_username, t.username) || t.name && !this.matchName(e, t.name) || t.sid && !this.matchSid(e, t.sid)));
    }
    async saveCacheRecord(e, t, n) {
      if (!e) throw f(Wt);
      try {
        e.account && this.setAccount(e.account, t), e.idToken && n?.idToken !== !1 && this.setIdTokenCredential(e.idToken, t), e.accessToken && n?.accessToken !== !1 && (await this.saveAccessToken(e.accessToken, t)), e.refreshToken && n?.refreshToken !== !1 && this.setRefreshTokenCredential(e.refreshToken, t), e.appMetadata && this.setAppMetadata(e.appMetadata, t);
      } catch (o) {
        throw this.commonLogger?.error("CacheManager.saveCacheRecord: failed"), o instanceof w ? o : al(o);
      }
    }
    async saveAccessToken(e, t) {
      let n = {
          clientId: e.clientId,
          credentialType: e.credentialType,
          environment: e.environment,
          homeAccountId: e.homeAccountId,
          realm: e.realm,
          tokenType: e.tokenType,
          requestedClaimsHash: e.requestedClaimsHash
        },
        o = this.getTokenKeys(),
        i = ke.fromString(e.target);
      o.accessToken.forEach(s => {
        if (!this.accessTokenKeyMatchesFilter(s, n, !1)) return;
        let a = this.getAccessTokenCredential(s, t);
        a && this.credentialMatchesFilter(a, n) && ke.fromString(a.target).intersectingScopeSets(i) && this.removeAccessToken(s, t);
      }), this.setAccessTokenCredential(e, t);
    }
    getAccountsFilteredBy(e, t) {
      let n = this.getAccountKeys(),
        o = [];
      return n.forEach(i => {
        if (!this.isAccountKey(i, e.homeAccountId)) return;
        let s = this.getAccount(i, t, this.commonLogger);
        if (!s || e.homeAccountId && !this.matchHomeAccountId(s, e.homeAccountId) || e.username && !this.matchUsername(s.username, e.username) || e.environment && !this.matchEnvironment(s, e.environment) || e.realm && !this.matchRealm(s, e.realm) || e.nativeAccountId && !this.matchNativeAccountId(s, e.nativeAccountId) || e.authorityType && !this.matchAuthorityType(s, e.authorityType)) return;
        let a = {
            localAccountId: e?.localAccountId,
            name: e?.name
          },
          c = s.tenantProfiles?.filter(l => this.tenantProfileMatchesFilter(l, a));
        c && c.length === 0 || o.push(s);
      }), o;
    }
    isAccountKey(e, t, n) {
      return !(e.split(V.CACHE_KEY_SEPARATOR).length < 3 || t && !e.toLowerCase().includes(t.toLowerCase()) || n && !e.toLowerCase().includes(n.toLowerCase()));
    }
    isCredentialKey(e) {
      if (e.split(V.CACHE_KEY_SEPARATOR).length < 6) return !1;
      let t = e.toLowerCase();
      if (t.indexOf(D.ID_TOKEN.toLowerCase()) === -1 && t.indexOf(D.ACCESS_TOKEN.toLowerCase()) === -1 && t.indexOf(D.ACCESS_TOKEN_WITH_AUTH_SCHEME.toLowerCase()) === -1 && t.indexOf(D.REFRESH_TOKEN.toLowerCase()) === -1) return !1;
      if (t.indexOf(D.REFRESH_TOKEN.toLowerCase()) > -1) {
        let n = `${D.REFRESH_TOKEN}${V.CACHE_KEY_SEPARATOR}${this.clientId}${V.CACHE_KEY_SEPARATOR}`,
          o = `${D.REFRESH_TOKEN}${V.CACHE_KEY_SEPARATOR}${ft}${V.CACHE_KEY_SEPARATOR}`;
        if (t.indexOf(n.toLowerCase()) === -1 && t.indexOf(o.toLowerCase()) === -1) return !1;
      } else if (t.indexOf(this.clientId.toLowerCase()) === -1) return !1;
      return !0;
    }
    credentialMatchesFilter(e, t) {
      return !(t.clientId && !this.matchClientId(e, t.clientId) || t.userAssertionHash && !this.matchUserAssertionHash(e, t.userAssertionHash) || typeof t.homeAccountId == "string" && !this.matchHomeAccountId(e, t.homeAccountId) || t.environment && !this.matchEnvironment(e, t.environment) || t.realm && !this.matchRealm(e, t.realm) || t.credentialType && !this.matchCredentialType(e, t.credentialType) || t.familyId && !this.matchFamilyId(e, t.familyId) || t.target && !this.matchTarget(e, t.target) || (t.requestedClaimsHash || e.requestedClaimsHash) && e.requestedClaimsHash !== t.requestedClaimsHash || e.credentialType === D.ACCESS_TOKEN_WITH_AUTH_SCHEME && (t.tokenType && !this.matchTokenType(e, t.tokenType) || t.tokenType === O.SSH && t.keyId && !this.matchKeyId(e, t.keyId)));
    }
    getAppMetadataFilteredBy(e) {
      let t = this.getKeys(),
        n = {};
      return t.forEach(o => {
        if (!this.isAppMetadata(o)) return;
        let i = this.getAppMetadata(o);
        i && (e.environment && !this.matchEnvironment(i, e.environment) || e.clientId && !this.matchClientId(i, e.clientId) || (n[o] = i));
      }), n;
    }
    getAuthorityMetadataByAlias(e) {
      let t = this.getAuthorityMetadataKeys(),
        n = null;
      return t.forEach(o => {
        if (!this.isAuthorityMetadata(o) || o.indexOf(this.clientId) === -1) return;
        let i = this.getAuthorityMetadata(o);
        i && i.aliases.indexOf(e) !== -1 && (n = i);
      }), n;
    }
    async removeAllAccounts(e) {
      let t = this.getAccountKeys(),
        n = [];
      t.forEach(o => {
        n.push(this.removeAccount(o, e));
      }), await Promise.all(n);
    }
    async removeAccount(e, t) {
      let n = this.getAccount(e, t, this.commonLogger);
      n && (await this.removeAccountContext(n, t), this.removeItem(e, t));
    }
    async removeAccountContext(e, t) {
      let n = this.getTokenKeys(),
        o = e.generateAccountId();
      n.idToken.forEach(i => {
        i.indexOf(o) === 0 && this.removeIdToken(i, t);
      }), n.accessToken.forEach(i => {
        i.indexOf(o) === 0 && this.removeAccessToken(i, t);
      }), n.refreshToken.forEach(i => {
        i.indexOf(o) === 0 && this.removeRefreshToken(i, t);
      }), this.getKeys().forEach(i => {
        i.includes(o) && this.removeItem(i, t);
      });
    }
    updateOutdatedCachedAccount(e, t, n, o) {
      if (t && t.isSingleTenant()) {
        this.commonLogger?.verbose("updateOutdatedCachedAccount: Found a single-tenant (outdated) account entity in the cache, migrating to multi-tenant account entity");
        let i = this.getAccountKeys().filter(d => d.startsWith(t.homeAccountId)),
          s = [];
        i.forEach(d => {
          let u = this.getCachedAccountEntity(d, n);
          u && s.push(u);
        });
        let a = s.find(d => _n(d.realm, d.homeAccountId)) || s[0];
        a.tenantProfiles = s.map(d => ({
          tenantId: d.realm,
          localAccountId: d.localAccountId,
          name: d.name,
          isHomeTenant: _n(d.realm, d.homeAccountId)
        }));
        let c = r.toObject(new ee(), {
            ...a
          }),
          l = c.generateAccountKey();
        return i.forEach(d => {
          d !== l && this.removeOutdatedAccount(e, n);
        }), this.setAccount(c, n), o?.verbose("Updated an outdated account entity in the cache"), c;
      }
      return t;
    }
    removeAccessToken(e, t) {
      let n = this.getAccessTokenCredential(e, t);
      if (this.removeItem(e, t), !n || n.credentialType.toLowerCase() !== D.ACCESS_TOKEN_WITH_AUTH_SCHEME.toLowerCase() || n.tokenType !== O.POP) return;
      let o = n.keyId;
      o && this.cryptoImpl.removeTokenBindingKey(o).catch(() => {
        this.commonLogger.error("Binding key could not be removed");
      });
    }
    removeAppMetadata(e) {
      return this.getKeys().forEach(n => {
        this.isAppMetadata(n) && this.removeItem(n, e);
      }), !0;
    }
    readAccountFromCache(e, t) {
      let n = ee.generateAccountCacheKey(e);
      return this.getAccount(n, t, this.commonLogger);
    }
    getIdToken(e, t, n, o, i) {
      this.commonLogger.trace("CacheManager - getIdToken called");
      let s = {
          homeAccountId: e.homeAccountId,
          environment: e.environment,
          credentialType: D.ID_TOKEN,
          clientId: this.clientId,
          realm: o
        },
        a = this.getIdTokensByFilter(s, t, n),
        c = a.size;
      if (c < 1) return this.commonLogger.info("CacheManager:getIdToken - No token found"), null;
      if (c > 1) {
        let l = a;
        if (!o) {
          let d = new Map();
          a.forEach((g, m) => {
            g.realm === e.tenantId && d.set(m, g);
          });
          let u = d.size;
          if (u < 1) return this.commonLogger.info("CacheManager:getIdToken - Multiple ID tokens found for account but none match account entity tenant id, returning first result"), a.values().next().value;
          if (u === 1) return this.commonLogger.info("CacheManager:getIdToken - Multiple ID tokens found for account, defaulting to home tenant profile"), d.values().next().value;
          l = d;
        }
        return this.commonLogger.info("CacheManager:getIdToken - Multiple matching ID tokens found, clearing them"), l.forEach((d, u) => {
          this.removeIdToken(u, t);
        }), i && t && i.addFields({
          multiMatchedID: a.size
        }, t), null;
      }
      return this.commonLogger.info("CacheManager:getIdToken - Returning ID token"), a.values().next().value;
    }
    getIdTokensByFilter(e, t, n) {
      let o = n && n.idToken || this.getTokenKeys().idToken,
        i = new Map();
      return o.forEach(s => {
        if (!this.idTokenKeyMatchesFilter(s, {
          clientId: this.clientId,
          ...e
        })) return;
        let a = this.getIdTokenCredential(s, t);
        a && this.credentialMatchesFilter(a, e) && i.set(s, a);
      }), i;
    }
    idTokenKeyMatchesFilter(e, t) {
      let n = e.toLowerCase();
      return !(t.clientId && n.indexOf(t.clientId.toLowerCase()) === -1 || t.homeAccountId && n.indexOf(t.homeAccountId.toLowerCase()) === -1);
    }
    removeIdToken(e, t) {
      this.removeItem(e, t);
    }
    removeRefreshToken(e, t) {
      this.removeItem(e, t);
    }
    getAccessToken(e, t, n, o, i) {
      this.commonLogger.trace("CacheManager - getAccessToken called");
      let s = ke.createSearchScopes(t.scopes),
        a = t.authenticationScheme || O.BEARER,
        c = a && a.toLowerCase() !== O.BEARER.toLowerCase() ? D.ACCESS_TOKEN_WITH_AUTH_SCHEME : D.ACCESS_TOKEN,
        l = {
          homeAccountId: e.homeAccountId,
          environment: e.environment,
          credentialType: c,
          clientId: this.clientId,
          realm: o || e.tenantId,
          target: s,
          tokenType: a,
          keyId: t.sshKid,
          requestedClaimsHash: t.requestedClaimsHash
        },
        d = n && n.accessToken || this.getTokenKeys().accessToken,
        u = [];
      d.forEach(m => {
        if (this.accessTokenKeyMatchesFilter(m, l, !0)) {
          let A = this.getAccessTokenCredential(m, t.correlationId);
          A && this.credentialMatchesFilter(A, l) && u.push(A);
        }
      });
      let g = u.length;
      return g < 1 ? (this.commonLogger.info("CacheManager:getAccessToken - No token found"), null) : g > 1 ? (this.commonLogger.info("CacheManager:getAccessToken - Multiple access tokens found, clearing them"), u.forEach(m => {
        this.removeAccessToken(Sn(m), t.correlationId);
      }), i && t.correlationId && i.addFields({
        multiMatchedAT: u.length
      }, t.correlationId), null) : (this.commonLogger.info("CacheManager:getAccessToken - Returning access token"), u[0]);
    }
    accessTokenKeyMatchesFilter(e, t, n) {
      let o = e.toLowerCase();
      if (t.clientId && o.indexOf(t.clientId.toLowerCase()) === -1 || t.homeAccountId && o.indexOf(t.homeAccountId.toLowerCase()) === -1 || t.realm && o.indexOf(t.realm.toLowerCase()) === -1 || t.requestedClaimsHash && o.indexOf(t.requestedClaimsHash.toLowerCase()) === -1) return !1;
      if (t.target) {
        let i = t.target.asArray();
        for (let s = 0; s < i.length; s++) {
          if (n && !o.includes(i[s].toLowerCase())) return !1;
          if (!n && o.includes(i[s].toLowerCase())) return !0;
        }
      }
      return !0;
    }
    getAccessTokensByFilter(e, t) {
      let n = this.getTokenKeys(),
        o = [];
      return n.accessToken.forEach(i => {
        if (!this.accessTokenKeyMatchesFilter(i, e, !0)) return;
        let s = this.getAccessTokenCredential(i, t);
        s && this.credentialMatchesFilter(s, e) && o.push(s);
      }), o;
    }
    getRefreshToken(e, t, n, o, i) {
      this.commonLogger.trace("CacheManager - getRefreshToken called");
      let s = t ? ft : void 0,
        a = {
          homeAccountId: e.homeAccountId,
          environment: e.environment,
          credentialType: D.REFRESH_TOKEN,
          clientId: this.clientId,
          familyId: s
        },
        c = o && o.refreshToken || this.getTokenKeys().refreshToken,
        l = [];
      c.forEach(u => {
        if (this.refreshTokenKeyMatchesFilter(u, a)) {
          let g = this.getRefreshTokenCredential(u, n);
          g && this.credentialMatchesFilter(g, a) && l.push(g);
        }
      });
      let d = l.length;
      return d < 1 ? (this.commonLogger.info("CacheManager:getRefreshToken - No refresh token found."), null) : (d > 1 && i && n && i.addFields({
        multiMatchedRT: d
      }, n), this.commonLogger.info("CacheManager:getRefreshToken - returning refresh token"), l[0]);
    }
    refreshTokenKeyMatchesFilter(e, t) {
      let n = e.toLowerCase();
      return !(t.familyId && n.indexOf(t.familyId.toLowerCase()) === -1 || !t.familyId && t.clientId && n.indexOf(t.clientId.toLowerCase()) === -1 || t.homeAccountId && n.indexOf(t.homeAccountId.toLowerCase()) === -1);
    }
    readAppMetadataFromCache(e) {
      let t = {
          environment: e,
          clientId: this.clientId
        },
        n = this.getAppMetadataFilteredBy(t),
        o = Object.keys(n).map(s => n[s]),
        i = o.length;
      if (i < 1) return null;
      if (i > 1) throw f(Kt);
      return o[0];
    }
    isAppMetadataFOCI(e) {
      let t = this.readAppMetadataFromCache(e);
      return !!(t && t.familyId === ft);
    }
    matchHomeAccountId(e, t) {
      return typeof e.homeAccountId == "string" && t === e.homeAccountId;
    }
    matchLocalAccountIdFromTokenClaims(e, t) {
      let n = e.oid || e.sub;
      return t === n;
    }
    matchLocalAccountIdFromTenantProfile(e, t) {
      return e.localAccountId === t;
    }
    matchName(e, t) {
      return t.toLowerCase() === e.name?.toLowerCase();
    }
    matchUsername(e, t) {
      return !!(e && typeof e == "string" && t?.toLowerCase() === e.toLowerCase());
    }
    matchUserAssertionHash(e, t) {
      return !!(e.userAssertionHash && t === e.userAssertionHash);
    }
    matchEnvironment(e, t) {
      if (this.staticAuthorityOptions) {
        let o = il(this.staticAuthorityOptions, this.commonLogger);
        if (o.includes(t) && o.includes(e.environment)) return !0;
      }
      let n = this.getAuthorityMetadataByAlias(t);
      return !!(n && n.aliases.indexOf(e.environment) > -1);
    }
    matchCredentialType(e, t) {
      return e.credentialType && t.toLowerCase() === e.credentialType.toLowerCase();
    }
    matchClientId(e, t) {
      return !!(e.clientId && t === e.clientId);
    }
    matchFamilyId(e, t) {
      return !!(e.familyId && t === e.familyId);
    }
    matchRealm(e, t) {
      return e.realm?.toLowerCase() === t.toLowerCase();
    }
    matchNativeAccountId(e, t) {
      return !!(e.nativeAccountId && t === e.nativeAccountId);
    }
    matchLoginHintFromTokenClaims(e, t) {
      return e.login_hint === t || e.preferred_username === t || e.upn === t;
    }
    matchSid(e, t) {
      return e.sid === t;
    }
    matchAuthorityType(e, t) {
      return !!(e.authorityType && t.toLowerCase() === e.authorityType.toLowerCase());
    }
    matchTarget(e, t) {
      return e.credentialType !== D.ACCESS_TOKEN && e.credentialType !== D.ACCESS_TOKEN_WITH_AUTH_SCHEME || !e.target ? !1 : ke.fromString(e.target).containsScopeSet(t);
    }
    matchTokenType(e, t) {
      return !!(e.tokenType && e.tokenType === t);
    }
    matchKeyId(e, t) {
      return !!(e.keyId && e.keyId === t);
    }
    isAppMetadata(e) {
      return e.indexOf(tn) !== -1;
    }
    isAuthorityMetadata(e) {
      return e.indexOf(Er.CACHE_KEY) !== -1;
    }
    generateAuthorityMetadataCacheKey(e) {
      return `${Er.CACHE_KEY}-${this.clientId}-${e}`;
    }
    static toObject(e, t) {
      for (let n in t) e[n] = t[n];
      return e;
    }
  },
  kn = class extends Rt {
    setAccount() {
      throw f(_);
    }
    getAccount() {
      throw f(_);
    }
    getCachedAccountEntity() {
      throw f(_);
    }
    setIdTokenCredential() {
      throw f(_);
    }
    getIdTokenCredential() {
      throw f(_);
    }
    setAccessTokenCredential() {
      throw f(_);
    }
    getAccessTokenCredential() {
      throw f(_);
    }
    setRefreshTokenCredential() {
      throw f(_);
    }
    getRefreshTokenCredential() {
      throw f(_);
    }
    setAppMetadata() {
      throw f(_);
    }
    getAppMetadata() {
      throw f(_);
    }
    setServerTelemetry() {
      throw f(_);
    }
    getServerTelemetry() {
      throw f(_);
    }
    setAuthorityMetadata() {
      throw f(_);
    }
    getAuthorityMetadata() {
      throw f(_);
    }
    getAuthorityMetadataKeys() {
      throw f(_);
    }
    setThrottlingCache() {
      throw f(_);
    }
    getThrottlingCache() {
      throw f(_);
    }
    removeItem() {
      throw f(_);
    }
    getKeys() {
      throw f(_);
    }
    getAccountKeys() {
      throw f(_);
    }
    getTokenKeys() {
      throw f(_);
    }
    updateCredentialCacheKey() {
      throw f(_);
    }
    removeOutdatedAccount() {
      throw f(_);
    }
  };
var Nf = {
    tokenRenewalOffsetSeconds: As,
    preventCorsPreflight: !1
  },
  Mf = {
    loggerCallback: () => {},
    piiLoggingEnabled: !1,
    logLevel: k.Info,
    correlationId: p.EMPTY_STRING
  },
  Df = {
    claimsBasedCachingEnabled: !1
  },
  Uf = {
    async sendGetRequestAsync() {
      throw f(_);
    },
    async sendPostRequestAsync() {
      throw f(_);
    }
  },
  xf = {
    sku: p.SKU,
    version: Ar,
    cpu: p.EMPTY_STRING,
    os: p.EMPTY_STRING
  },
  Lf = {
    clientSecret: p.EMPTY_STRING,
    clientAssertion: void 0
  },
  Ff = {
    azureCloudInstance: Ct.None,
    tenant: `${p.DEFAULT_COMMON_TENANT}`
  },
  Hf = {
    application: {
      appName: "",
      appVersion: ""
    }
  };
function cl({
  authOptions: r,
  systemOptions: e,
  loggerOptions: t,
  cacheOptions: n,
  storageInterface: o,
  networkInterface: i,
  cryptoInterface: s,
  clientCredentials: a,
  libraryInfo: c,
  telemetry: l,
  serverTelemetryManager: d,
  persistencePlugin: u,
  serializableCache: g
}) {
  let m = {
    ...Mf,
    ...t
  };
  return {
    authOptions: Bf(r),
    systemOptions: {
      ...Nf,
      ...e
    },
    loggerOptions: m,
    cacheOptions: {
      ...Df,
      ...n
    },
    storageInterface: o || new kn(r.clientId, Ts, new Ve(m)),
    networkInterface: i || Uf,
    cryptoInterface: s || Ts,
    clientCredentials: a || Lf,
    libraryInfo: {
      ...xf,
      ...c
    },
    telemetry: {
      ...Hf,
      ...l
    },
    serverTelemetryManager: d || null,
    persistencePlugin: u || null,
    serializableCache: g || null
  };
}
function Bf(r) {
  return {
    clientCapabilities: [],
    azureCloudOptions: Ff,
    skipAuthorityMetadataCache: !1,
    instanceAware: !1,
    ...r
  };
}
function Pn(r) {
  return r.authOptions.authority.options.protocolMode === He.OIDC;
}
var Ee = {
  HOME_ACCOUNT_ID: "home_account_id",
  UPN: "UPN"
};
var On = {};
pt(On, {
  ACCESS_TOKEN: () => Vf,
  BROKER_CLIENT_ID: () => Ho,
  BROKER_REDIRECT_URI: () => ha,
  CCS_HEADER: () => Jf,
  CLAIMS: () => Ms,
  CLIENT_ASSERTION: () => na,
  CLIENT_ASSERTION_TYPE: () => oa,
  CLIENT_ID: () => it,
  CLIENT_INFO: () => jf,
  CLIENT_REQUEST_ID: () => Vs,
  CLIENT_SECRET: () => ra,
  CODE: () => Hs,
  CODE_CHALLENGE: () => Bs,
  CODE_CHALLENGE_METHOD: () => qs,
  CODE_VERIFIER: () => Gs,
  DEVICE_CODE: () => ta,
  DOMAIN_HINT: () => ua,
  ERROR: () => qf,
  ERROR_DESCRIPTION: () => Gf,
  EXPIRES_IN: () => Kf,
  FOCI: () => Qf,
  GRANT_TYPE: () => Ns,
  ID_TOKEN: () => $f,
  ID_TOKEN_HINT: () => ea,
  LOGIN_HINT: () => da,
  LOGOUT_HINT: () => ca,
  NATIVE_BROKER: () => aa,
  NONCE: () => Ls,
  OBO_ASSERTION: () => ia,
  ON_BEHALF_OF: () => Wf,
  POST_LOGOUT_URI: () => Zs,
  PROMPT: () => Fs,
  REDIRECT_URI: () => Do,
  REFRESH_TOKEN: () => Us,
  REFRESH_TOKEN_EXPIRES_IN: () => zf,
  REQUESTED_TOKEN_USE: () => sa,
  REQ_CNF: () => Lo,
  RESPONSE_MODE: () => bs,
  RESPONSE_TYPE: () => Uo,
  RETURN_SPA_CODE: () => Fo,
  SCOPE: () => Ds,
  SESSION_STATE: () => Yf,
  SID: () => la,
  STATE: () => xs,
  TOKEN_TYPE: () => xo,
  X_APP_NAME: () => Js,
  X_APP_VER: () => Xs,
  X_CLIENT_CPU: () => Ys,
  X_CLIENT_CURR_TELEM: () => js,
  X_CLIENT_EXTRA_SKU: () => Xf,
  X_CLIENT_LAST_TELEM: () => Ws,
  X_CLIENT_OS: () => zs,
  X_CLIENT_SKU: () => $s,
  X_CLIENT_VER: () => Ks,
  X_MS_LIB_CAPABILITY: () => Qs
});
var it = "client_id",
  Do = "redirect_uri",
  Uo = "response_type",
  bs = "response_mode",
  Ns = "grant_type",
  Ms = "claims",
  Ds = "scope",
  qf = "error",
  Gf = "error_description",
  Vf = "access_token",
  $f = "id_token",
  Us = "refresh_token",
  Kf = "expires_in",
  zf = "refresh_token_expires_in",
  xs = "state",
  Ls = "nonce",
  Fs = "prompt",
  Yf = "session_state",
  jf = "client_info",
  Hs = "code",
  Bs = "code_challenge",
  qs = "code_challenge_method",
  Gs = "code_verifier",
  Vs = "client-request-id",
  $s = "x-client-SKU",
  Ks = "x-client-VER",
  zs = "x-client-OS",
  Ys = "x-client-CPU",
  js = "x-client-current-telemetry",
  Ws = "x-client-last-telemetry",
  Qs = "x-ms-lib-capability",
  Js = "x-app-name",
  Xs = "x-app-ver",
  Zs = "post_logout_redirect_uri",
  ea = "id_token_hint",
  ta = "device_code",
  ra = "client_secret",
  na = "client_assertion",
  oa = "client_assertion_type",
  xo = "token_type",
  Lo = "req_cnf",
  ia = "assertion",
  sa = "requested_token_use",
  Wf = "on_behalf_of",
  Qf = "foci",
  Jf = "X-AnchorMailbox",
  Fo = "return_spa_code",
  aa = "nativebroker",
  ca = "logout_hint",
  la = "sid",
  da = "login_hint",
  ua = "domain_hint",
  Xf = "x-client-xtra-sku",
  Ho = "brk_client_id",
  ha = "brk_redirect_uri";
var $e = class {
  static validateRedirectUri(e) {
    if (!e) throw N(Cr);
  }
  static validatePrompt(e) {
    let t = [];
    for (let n in Je) t.push(Je[n]);
    if (t.indexOf(e) < 0) throw N(vr);
  }
  static validateClaims(e) {
    try {
      JSON.parse(e);
    } catch {
      throw N(It);
    }
  }
  static validateCodeChallengeParams(e, t) {
    if (!e || !t) throw N(_t);
    this.validateCodeChallengeMethod(t);
  }
  static validateCodeChallengeMethod(e) {
    if ([fr.PLAIN, fr.S256].indexOf(e) < 0) throw N(kr);
  }
};
function Zf(r, e, t) {
  if (!e) return;
  let n = r.get(it);
  n && r.has(Ho) && t?.addFields({
    embeddedClientId: n,
    embeddedRedirectUri: r.get(Do)
  }, e);
}