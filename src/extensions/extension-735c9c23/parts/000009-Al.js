function Al(r, e, t, n, o, i, s, a, c, l, d, u) {
  u?.verbose("setCachedAccount called");
  let m = r.getAccountKeys().find(F => F.startsWith(t)),
    A = null;
  m && (A = r.getAccount(m, o, u));
  let C = A || ee.createAccount({
      homeAccountId: t,
      idTokenClaims: i,
      clientInfo: s,
      environment: a,
      cloudGraphHostName: l?.cloud_graph_host_name,
      msGraphHost: l?.msgraph_host,
      nativeAccountId: d
    }, e, n),
    U = C.tenantProfiles || [],
    ce = c || C.realm;
  if (ce && !U.find(F => F.tenantId === ce)) {
    let F = vn(t, C.localAccountId, ce, i);
    U.push(F);
  }
  return C.tenantProfiles = U, C;
}
async function lt(r, e, t) {
  return typeof r == "string" ? r : r({
    clientId: e,
    tokenEndpoint: t
  });
}
var Nr = class extends Pe {
  constructor(e, t) {
    super(e, t), this.includeRedirectUri = !0, this.oidcDefaultScopes = this.config.authOptions.authority.options.OIDCOptions?.defaultScopes;
  }
  async getAuthCodeUrl(e) {
    this.performanceClient?.addQueueMeasurement(h.GetAuthCodeUrl, e.correlationId);
    let t = await v(this.createAuthCodeUrlQueryString.bind(this), h.AuthClientCreateQueryString, this.logger, this.performanceClient, e.correlationId)(e);
    return b.appendQueryString(this.authority.authorizationEndpoint, t);
  }
  async acquireToken(e, t) {
    if (this.performanceClient?.addQueueMeasurement(h.AuthClientAcquireToken, e.correlationId), !e.code) throw f(zt);
    let n = we(),
      o = await v(this.executeTokenRequest.bind(this), h.AuthClientExecuteTokenRequest, this.logger, this.performanceClient, e.correlationId)(this.authority, e),
      i = o.headers?.[B.X_MS_REQUEST_ID],
      s = new de(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin, this.performanceClient);
    return s.validateTokenResponse(o.body), v(s.handleServerTokenResponse.bind(s), h.HandleServerTokenResponse, this.logger, this.performanceClient, e.correlationId)(o.body, this.authority, n, e, t, void 0, void 0, void 0, i);
  }
  handleFragmentResponse(e, t) {
    if (new de(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, null, null).validateServerAuthorizationCodeResponse(e, t), !e.code) throw f(Jt);
    return e;
  }
  getLogoutUri(e) {
    if (!e) throw N(wr);
    let t = this.createLogoutUrlQueryString(e);
    return b.appendQueryString(this.authority.endSessionEndpoint, t);
  }
  async executeTokenRequest(e, t) {
    this.performanceClient?.addQueueMeasurement(h.AuthClientExecuteTokenRequest, t.correlationId);
    let n = this.createTokenQueryParameters(t),
      o = b.appendQueryString(e.tokenEndpoint, n),
      i = await v(this.createTokenRequestBody.bind(this), h.AuthClientCreateTokenRequestBody, this.logger, this.performanceClient, t.correlationId)(t),
      s;
    if (t.clientInfo) try {
      let l = br(t.clientInfo, this.cryptoUtils.base64Decode);
      s = {
        credential: `${l.uid}${V.CLIENT_INFO_SEPARATOR}${l.utid}`,
        type: Ee.HOME_ACCOUNT_ID
      };
    } catch (l) {
      this.logger.verbose("Could not parse client info for CCS Header: " + l);
    }
    let a = this.createTokenRequestHeaders(s || t.ccsCredential),
      c = {
        clientId: t.tokenBodyParameters?.clientId || this.config.authOptions.clientId,
        authority: e.canonicalAuthority,
        scopes: t.scopes,
        claims: t.claims,
        authenticationScheme: t.authenticationScheme,
        resourceRequestMethod: t.resourceRequestMethod,
        resourceRequestUri: t.resourceRequestUri,
        shrClaims: t.shrClaims,
        sshKid: t.sshKid
      };
    return v(this.executePostToTokenEndpoint.bind(this), h.AuthorizationCodeClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, t.correlationId)(o, i, a, c, t.correlationId, h.AuthorizationCodeClientExecutePostToTokenEndpoint);
  }
  async createTokenRequestBody(e) {
    this.performanceClient?.addQueueMeasurement(h.AuthClientCreateTokenRequestBody, e.correlationId);
    let t = new te(e.correlationId, this.performanceClient);
    if (t.addClientId(e.embeddedClientId || e.tokenBodyParameters?.[it] || this.config.authOptions.clientId), this.includeRedirectUri ? t.addRedirectUri(e.redirectUri) : $e.validateRedirectUri(e.redirectUri), t.addScopes(e.scopes, !0, this.oidcDefaultScopes), t.addAuthorizationCode(e.code), t.addLibraryInfo(this.config.libraryInfo), t.addApplicationTelemetry(this.config.telemetry.application), t.addThrottling(), this.serverTelemetryManager && !Pn(this.config) && t.addServerTelemetry(this.serverTelemetryManager), e.codeVerifier && t.addCodeVerifier(e.codeVerifier), this.config.clientCredentials.clientSecret && t.addClientSecret(this.config.clientCredentials.clientSecret), this.config.clientCredentials.clientAssertion) {
      let o = this.config.clientCredentials.clientAssertion;
      t.addClientAssertion(await lt(o.assertion, this.config.authOptions.clientId, e.resourceRequestUri)), t.addClientAssertionType(o.assertionType);
    }
    if (t.addGrantType(Xe.AUTHORIZATION_CODE_GRANT), t.addClientInfo(), e.authenticationScheme === O.POP) {
      let o = new at(this.cryptoUtils, this.performanceClient),
        i;
      e.popKid ? i = this.cryptoUtils.encodeKid(e.popKid) : i = (await v(o.generateCnf.bind(o), h.PopTokenGenerateCnf, this.logger, this.performanceClient, e.correlationId)(e, this.logger)).reqCnfString, t.addPopToken(i);
    } else if (e.authenticationScheme === O.SSH) if (e.sshJwk) t.addSshJwk(e.sshJwk);else throw N(vt);
    (!$.isEmptyObj(e.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && t.addClaims(e.claims, this.config.authOptions.clientCapabilities);
    let n;
    if (e.clientInfo) try {
      let o = br(e.clientInfo, this.cryptoUtils.base64Decode);
      n = {
        credential: `${o.uid}${V.CLIENT_INFO_SEPARATOR}${o.utid}`,
        type: Ee.HOME_ACCOUNT_ID
      };
    } catch (o) {
      this.logger.verbose("Could not parse client info for CCS Header: " + o);
    } else n = e.ccsCredential;
    if (this.config.systemOptions.preventCorsPreflight && n) switch (n.type) {
      case Ee.HOME_ACCOUNT_ID:
        try {
          let o = ot(n.credential);
          t.addCcsOid(o);
        } catch (o) {
          this.logger.verbose("Could not parse home account ID for CCS Header: " + o);
        }
        break;
      case Ee.UPN:
        t.addCcsUpn(n.credential);
        break;
    }
    return e.embeddedClientId && t.addBrokerParameters({
      brokerClientId: this.config.authOptions.clientId,
      brokerRedirectUri: this.config.authOptions.redirectUri
    }), e.tokenBodyParameters && t.addExtraQueryParameters(e.tokenBodyParameters), e.enableSpaAuthorizationCode && (!e.tokenBodyParameters || !e.tokenBodyParameters[Fo]) && t.addExtraQueryParameters({
      [Fo]: "1"
    }), t.createQueryString();
  }
  async createAuthCodeUrlQueryString(e) {
    let t = e.correlationId || this.config.cryptoInterface.createNewGuid();
    this.performanceClient?.addQueueMeasurement(h.AuthClientCreateQueryString, t);
    let n = new te(t, this.performanceClient);
    n.addClientId(e.embeddedClientId || e.extraQueryParameters?.[it] || this.config.authOptions.clientId);
    let o = [...(e.scopes || []), ...(e.extraScopesToConsent || [])];
    if (n.addScopes(o, !0, this.oidcDefaultScopes), n.addRedirectUri(e.redirectUri), n.addCorrelationId(t), n.addResponseMode(e.responseMode), n.addResponseTypeCode(), n.addLibraryInfo(this.config.libraryInfo), Pn(this.config) || n.addApplicationTelemetry(this.config.telemetry.application), n.addClientInfo(), e.codeChallenge && e.codeChallengeMethod && n.addCodeChallengeParams(e.codeChallenge, e.codeChallengeMethod), e.prompt && n.addPrompt(e.prompt), e.domainHint && n.addDomainHint(e.domainHint), e.prompt !== Je.SELECT_ACCOUNT) {
      if (e.sid && e.prompt === Je.NONE) this.logger.verbose("createAuthCodeUrlQueryString: Prompt is none, adding sid from request"), n.addSid(e.sid);else if (e.account) {
        let i = this.extractAccountSid(e.account),
          s = this.extractLoginHint(e.account);
        if (s && e.domainHint && (this.logger.warning('AuthorizationCodeClient.createAuthCodeUrlQueryString: "domainHint" param is set, skipping opaque "login_hint" claim. Please consider not passing domainHint'), s = null), s) {
          this.logger.verbose("createAuthCodeUrlQueryString: login_hint claim present on account"), n.addLoginHint(s);
          try {
            let a = ot(e.account.homeAccountId);
            n.addCcsOid(a);
          } catch {
            this.logger.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header");
          }
        } else if (i && e.prompt === Je.NONE) {
          this.logger.verbose("createAuthCodeUrlQueryString: Prompt is none, adding sid from account"), n.addSid(i);
          try {
            let a = ot(e.account.homeAccountId);
            n.addCcsOid(a);
          } catch {
            this.logger.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header");
          }
        } else if (e.loginHint) this.logger.verbose("createAuthCodeUrlQueryString: Adding login_hint from request"), n.addLoginHint(e.loginHint), n.addCcsUpn(e.loginHint);else if (e.account.username) {
          this.logger.verbose("createAuthCodeUrlQueryString: Adding login_hint from account"), n.addLoginHint(e.account.username);
          try {
            let a = ot(e.account.homeAccountId);
            n.addCcsOid(a);
          } catch {
            this.logger.verbose("createAuthCodeUrlQueryString: Could not parse home account ID for CCS Header");
          }
        }
      } else e.loginHint && (this.logger.verbose("createAuthCodeUrlQueryString: No account, adding login_hint from request"), n.addLoginHint(e.loginHint), n.addCcsUpn(e.loginHint));
    } else this.logger.verbose("createAuthCodeUrlQueryString: Prompt is select_account, ignoring account hints");
    if (e.nonce && n.addNonce(e.nonce), e.state && n.addState(e.state), (e.claims || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && n.addClaims(e.claims, this.config.authOptions.clientCapabilities), e.embeddedClientId && n.addBrokerParameters({
      brokerClientId: this.config.authOptions.clientId,
      brokerRedirectUri: this.config.authOptions.redirectUri
    }), this.addExtraQueryParams(e, n), e.nativeBroker && (n.addNativeBroker(), e.authenticationScheme === O.POP)) {
      let i = new at(this.cryptoUtils),
        s;
      e.popKid ? s = this.cryptoUtils.encodeKid(e.popKid) : s = (await v(i.generateCnf.bind(i), h.PopTokenGenerateCnf, this.logger, this.performanceClient, e.correlationId)(e, this.logger)).reqCnfString, n.addPopToken(s);
    }
    return n.createQueryString();
  }
  createLogoutUrlQueryString(e) {
    let t = new te(e.correlationId, this.performanceClient);
    return e.postLogoutRedirectUri && t.addPostLogoutRedirectUri(e.postLogoutRedirectUri), e.correlationId && t.addCorrelationId(e.correlationId), e.idTokenHint && t.addIdTokenHint(e.idTokenHint), e.state && t.addState(e.state), e.logoutHint && t.addLogoutHint(e.logoutHint), this.addExtraQueryParams(e, t), t.createQueryString();
  }
  addExtraQueryParams(e, t) {
    !(e.extraQueryParameters && e.extraQueryParameters.hasOwnProperty("instance_aware")) && this.config.authOptions.instanceAware && (e.extraQueryParameters = e.extraQueryParameters || {}, e.extraQueryParameters.instance_aware = "true"), e.extraQueryParameters && t.addExtraQueryParameters(e.extraQueryParameters);
  }
  extractAccountSid(e) {
    return e.idTokenClaims?.sid || null;
  }
  extractLoginHint(e) {
    return e.idTokenClaims?.login_hint || null;
  }
};
var ig = 300,
  wt = class extends Pe {
    constructor(e, t) {
      super(e, t);
    }
    async acquireToken(e) {
      this.performanceClient?.addQueueMeasurement(h.RefreshTokenClientAcquireToken, e.correlationId);
      let t = we(),
        n = await v(this.executeTokenRequest.bind(this), h.RefreshTokenClientExecuteTokenRequest, this.logger, this.performanceClient, e.correlationId)(e, this.authority),
        o = n.headers?.[B.X_MS_REQUEST_ID],
        i = new de(this.config.authOptions.clientId, this.cacheManager, this.cryptoUtils, this.logger, this.config.serializableCache, this.config.persistencePlugin);
      return i.validateTokenResponse(n.body), v(i.handleServerTokenResponse.bind(i), h.HandleServerTokenResponse, this.logger, this.performanceClient, e.correlationId)(n.body, this.authority, t, e, void 0, void 0, !0, e.forceCache, o);
    }
    async acquireTokenByRefreshToken(e) {
      if (!e) throw N(Rr);
      if (this.performanceClient?.addQueueMeasurement(h.RefreshTokenClientAcquireTokenByRefreshToken, e.correlationId), !e.account) throw f(tt);
      if (this.cacheManager.isAppMetadataFOCI(e.account.environment)) try {
        return await v(this.acquireTokenWithCachedRefreshToken.bind(this), h.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, e.correlationId)(e, !0);
      } catch (n) {
        let o = n instanceof Ke && n.errorCode === rr,
          i = n instanceof Ae && n.errorCode === po.INVALID_GRANT_ERROR && n.subError === po.CLIENT_MISMATCH_ERROR;
        if (o || i) return v(this.acquireTokenWithCachedRefreshToken.bind(this), h.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, e.correlationId)(e, !1);
        throw n;
      }
      return v(this.acquireTokenWithCachedRefreshToken.bind(this), h.RefreshTokenClientAcquireTokenWithCachedRefreshToken, this.logger, this.performanceClient, e.correlationId)(e, !1);
    }
    async acquireTokenWithCachedRefreshToken(e, t) {
      this.performanceClient?.addQueueMeasurement(h.RefreshTokenClientAcquireTokenWithCachedRefreshToken, e.correlationId);
      let n = hl(this.cacheManager.getRefreshToken.bind(this.cacheManager), h.CacheManagerGetRefreshToken, this.logger, this.performanceClient, e.correlationId)(e.account, t, e.correlationId, void 0, this.performanceClient);
      if (!n) throw ga(rr);
      if (n.expiresOn && yr(n.expiresOn, e.refreshTokenExpirationOffsetSeconds || ig)) throw ga($o);
      let o = {
        ...e,
        refreshToken: n.secret,
        authenticationScheme: e.authenticationScheme || O.BEARER,
        ccsCredential: {
          credential: e.account.homeAccountId,
          type: Ee.HOME_ACCOUNT_ID
        }
      };
      try {
        return await v(this.acquireToken.bind(this), h.RefreshTokenClientAcquireToken, this.logger, this.performanceClient, e.correlationId)(o);
      } catch (i) {
        if (i instanceof Ke && i.subError === nr) {
          this.logger.verbose("acquireTokenWithRefreshToken: bad refresh token, removing from cache");
          let s = Sn(n);
          this.cacheManager.removeRefreshToken(s, e.correlationId);
        }
        throw i;
      }
    }
    async executeTokenRequest(e, t) {
      this.performanceClient?.addQueueMeasurement(h.RefreshTokenClientExecuteTokenRequest, e.correlationId);
      let n = this.createTokenQueryParameters(e),
        o = b.appendQueryString(t.tokenEndpoint, n),
        i = await v(this.createTokenRequestBody.bind(this), h.RefreshTokenClientCreateTokenRequestBody, this.logger, this.performanceClient, e.correlationId)(e),
        s = this.createTokenRequestHeaders(e.ccsCredential),
        a = {
          clientId: e.tokenBodyParameters?.clientId || this.config.authOptions.clientId,
          authority: t.canonicalAuthority,
          scopes: e.scopes,
          claims: e.claims,
          authenticationScheme: e.authenticationScheme,
          resourceRequestMethod: e.resourceRequestMethod,
          resourceRequestUri: e.resourceRequestUri,
          shrClaims: e.shrClaims,
          sshKid: e.sshKid
        };
      return v(this.executePostToTokenEndpoint.bind(this), h.RefreshTokenClientExecutePostToTokenEndpoint, this.logger, this.performanceClient, e.correlationId)(o, i, s, a, e.correlationId, h.RefreshTokenClientExecutePostToTokenEndpoint);
    }
    async createTokenRequestBody(e) {
      this.performanceClient?.addQueueMeasurement(h.RefreshTokenClientCreateTokenRequestBody, e.correlationId);
      let t = e.correlationId,
        n = new te(t, this.performanceClient);
      if (n.addClientId(e.embeddedClientId || e.tokenBodyParameters?.[it] || this.config.authOptions.clientId), e.redirectUri && n.addRedirectUri(e.redirectUri), n.addScopes(e.scopes, !0, this.config.authOptions.authority.options.OIDCOptions?.defaultScopes), n.addGrantType(Xe.REFRESH_TOKEN_GRANT), n.addClientInfo(), n.addLibraryInfo(this.config.libraryInfo), n.addApplicationTelemetry(this.config.telemetry.application), n.addThrottling(), this.serverTelemetryManager && !Pn(this.config) && n.addServerTelemetry(this.serverTelemetryManager), n.addRefreshToken(e.refreshToken), this.config.clientCredentials.clientSecret && n.addClientSecret(this.config.clientCredentials.clientSecret), this.config.clientCredentials.clientAssertion) {
        let o = this.config.clientCredentials.clientAssertion;
        n.addClientAssertion(await lt(o.assertion, this.config.authOptions.clientId, e.resourceRequestUri)), n.addClientAssertionType(o.assertionType);
      }
      if (e.authenticationScheme === O.POP) {
        let o = new at(this.cryptoUtils, this.performanceClient),
          i;
        e.popKid ? i = this.cryptoUtils.encodeKid(e.popKid) : i = (await v(o.generateCnf.bind(o), h.PopTokenGenerateCnf, this.logger, this.performanceClient, e.correlationId)(e, this.logger)).reqCnfString, n.addPopToken(i);
      } else if (e.authenticationScheme === O.SSH) if (e.sshJwk) n.addSshJwk(e.sshJwk);else throw N(vt);
      if ((!$.isEmptyObj(e.claims) || this.config.authOptions.clientCapabilities && this.config.authOptions.clientCapabilities.length > 0) && n.addClaims(e.claims, this.config.authOptions.clientCapabilities), this.config.systemOptions.preventCorsPreflight && e.ccsCredential) switch (e.ccsCredential.type) {
        case Ee.HOME_ACCOUNT_ID:
          try {
            let o = ot(e.ccsCredential.credential);
            n.addCcsOid(o);
          } catch (o) {
            this.logger.verbose("Could not parse home account ID for CCS Header: " + o);
          }
          break;
        case Ee.UPN:
          n.addCcsUpn(e.ccsCredential.credential);
          break;
      }
      return e.embeddedClientId && n.addBrokerParameters({
        brokerClientId: this.config.authOptions.clientId,
        brokerRedirectUri: this.config.authOptions.redirectUri
      }), e.tokenBodyParameters && n.addExtraQueryParameters(e.tokenBodyParameters), n.createQueryString();
    }
  };
var Mn = class extends Pe {
  constructor(e, t) {
    super(e, t);
  }
  async acquireToken(e) {
    try {
      let [t, n] = await this.acquireCachedToken({
        ...e,
        scopes: e.scopes?.length ? e.scopes : [...Oe]
      });
      return n === Le.PROACTIVELY_REFRESHED && (this.logger.info("SilentFlowClient:acquireCachedToken - Cached access token's refreshOn property has been exceeded'. It's not expired, but must be refreshed."), new wt(this.config, this.performanceClient).acquireTokenByRefreshToken(e).catch(() => {})), t;
    } catch (t) {
      if (t instanceof er && t.errorCode === Ge) return new wt(this.config, this.performanceClient).acquireTokenByRefreshToken(e);
      throw t;
    }
  }
  async acquireCachedToken(e) {
    this.performanceClient?.addQueueMeasurement(h.SilentFlowClientAcquireCachedToken, e.correlationId);
    let t = Le.NOT_APPLICABLE;
    if (e.forceRefresh || !this.config.cacheOptions.claimsBasedCachingEnabled && !$.isEmptyObj(e.claims)) throw this.setCacheOutcome(Le.FORCE_REFRESH_OR_CLAIMS, e.correlationId), f(Ge);
    if (!e.account) throw f(tt);
    let n = e.account.tenantId || pl(e.authority),
      o = this.cacheManager.getTokenKeys(),
      i = this.cacheManager.getAccessToken(e.account, e, o, n, this.performanceClient);
    if (i) {
      if (Cs(i.cachedAt) || yr(i.expiresOn, this.config.systemOptions.tokenRenewalOffsetSeconds)) throw this.setCacheOutcome(Le.CACHED_ACCESS_TOKEN_EXPIRED, e.correlationId), f(Ge);
      i.refreshOn && yr(i.refreshOn, 0) && (t = Le.PROACTIVELY_REFRESHED);
    } else throw this.setCacheOutcome(Le.NO_CACHED_ACCESS_TOKEN, e.correlationId), f(Ge);
    let s = e.authority || this.authority.getPreferredCache(),
      a = {
        account: this.cacheManager.readAccountFromCache(e.account, e.correlationId),
        accessToken: i,
        idToken: this.cacheManager.getIdToken(e.account, e.correlationId, o, n, this.performanceClient),
        refreshToken: null,
        appMetadata: this.cacheManager.readAppMetadataFromCache(s)
      };
    return this.setCacheOutcome(t, e.correlationId), this.config.serverTelemetryManager && this.config.serverTelemetryManager.incrementCacheHits(), [await v(this.generateResultFromCacheRecord.bind(this), h.SilentFlowClientGenerateResultFromCacheRecord, this.logger, this.performanceClient, e.correlationId)(a, e), t];
  }
  setCacheOutcome(e, t) {
    this.serverTelemetryManager?.setCacheOutcome(e), this.performanceClient?.addFields({
      cacheOutcome: e
    }, t), e !== Le.NOT_APPLICABLE && this.logger.info(`Token refresh is required due to cache outcome: ${e}`);
  }
  async generateResultFromCacheRecord(e, t) {
    this.performanceClient?.addQueueMeasurement(h.SilentFlowClientGenerateResultFromCacheRecord, t.correlationId);
    let n;
    if (e.idToken && (n = St(e.idToken.secret, this.config.cryptoInterface.base64Decode)), t.maxAge || t.maxAge === 0) {
      let o = n?.auth_time;
      if (!o) throw f(et);
      Ao(o, t.maxAge);
    }
    return de.generateAuthenticationResult(this.cryptoUtils, this.authority, e, !0, t, n);
  }
};
var yl = ",",
  Tl = "|";
function sg(r) {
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
    if (a = e.split(yl), a.length < 4) return e;
  } else a = Array.from({
    length: 4
  }, () => Tl);
  return s.forEach((c, l) => {
    c.length === 2 && c[0]?.length && c[1]?.length && ag({
      skuArr: a,
      index: l,
      skuName: c[0],
      skuVersion: c[1]
    });
  }), a.join(yl);
}
function ag(r) {
  let {
    skuArr: e,
    index: t,
    skuName: n,
    skuVersion: o
  } = r;
  t >= e.length || (e[t] = [n, o].join(Tl));
}
var or = class r {
  constructor(e, t) {
    this.cacheOutcome = Le.NOT_APPLICABLE, this.cacheManager = t, this.apiId = e.apiId, this.correlationId = e.correlationId, this.wrapperSKU = e.wrapperSKU || p.EMPTY_STRING, this.wrapperVer = e.wrapperVer || p.EMPTY_STRING, this.telemetryCacheKey = K.CACHE_KEY + V.CACHE_KEY_SEPARATOR + e.clientId;
  }
  generateCurrentRequestHeaderValue() {
    let e = `${this.apiId}${K.VALUE_SEPARATOR}${this.cacheOutcome}`,
      t = [this.wrapperSKU, this.wrapperVer],
      n = this.getNativeBrokerErrorCode();
    n?.length && t.push(`broker_error=${n}`);
    let o = t.join(K.VALUE_SEPARATOR),
      i = this.getRegionDiscoveryFields(),
      s = [e, i].join(K.VALUE_SEPARATOR);
    return [K.SCHEMA_VERSION, s, o].join(K.CATEGORY_SEPARATOR);
  }
  generateLastRequestHeaderValue() {
    let e = this.getLastRequests(),
      t = r.maxErrorsToSend(e),
      n = e.failedRequests.slice(0, 2 * t).join(K.VALUE_SEPARATOR),
      o = e.errors.slice(0, t).join(K.VALUE_SEPARATOR),
      i = e.errors.length,
      s = t < i ? K.OVERFLOW_TRUE : K.OVERFLOW_FALSE,
      a = [i, s].join(K.VALUE_SEPARATOR);
    return [K.SCHEMA_VERSION, e.cacheHits, n, o, a].join(K.CATEGORY_SEPARATOR);
  }
  cacheFailedRequest(e) {
    let t = this.getLastRequests();
    t.errors.length >= K.MAX_CACHED_ERRORS && (t.failedRequests.shift(), t.failedRequests.shift(), t.errors.shift()), t.failedRequests.push(this.apiId, this.correlationId), e instanceof Error && e && e.toString() ? e instanceof w ? e.subError ? t.errors.push(e.subError) : e.errorCode ? t.errors.push(e.errorCode) : t.errors.push(e.toString()) : t.errors.push(e.toString()) : t.errors.push(K.UNKNOWN_ERROR), this.cacheManager.setServerTelemetry(this.telemetryCacheKey, t, this.correlationId);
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
      let s = e.failedRequests[2 * t] || p.EMPTY_STRING,
        a = e.failedRequests[2 * t + 1] || p.EMPTY_STRING,
        c = e.errors[t] || p.EMPTY_STRING;
      if (o += s.toString().length + a.toString().length + c.length + 3, o < K.MAX_LAST_HEADER_BYTES) n += 1;else break;
    }
    return n;
  }
  getRegionDiscoveryFields() {
    let e = [];
    return e.push(this.regionUsed || p.EMPTY_STRING), e.push(this.regionSource || p.EMPTY_STRING), e.push(this.regionOutcome || p.EMPTY_STRING), e.join(",");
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
    return sg(e);
  }
};
var kt = class {
  static deserializeJSONBlob(e) {
    return e ? JSON.parse(e) : {};
  }
  static deserializeAccounts(e) {
    let t = {};
    return e && Object.keys(e).map(function (n) {
      let o = e[n],
        i = {
          homeAccountId: o.home_account_id,
          environment: o.environment,
          realm: o.realm,
          localAccountId: o.local_account_id,
          username: o.username,
          authorityType: o.authority_type,
          name: o.name,
          clientInfo: o.client_info,
          lastModificationTime: o.last_modification_time,
          lastModificationApp: o.last_modification_app,
          tenantProfiles: o.tenantProfiles?.map(a => JSON.parse(a))
        },
        s = new ee();
      Rt.toObject(s, i), t[n] = s;
    }), t;
  }
  static deserializeIdTokens(e) {
    let t = {};
    return e && Object.keys(e).map(function (n) {
      let o = e[n],
        i = {
          homeAccountId: o.home_account_id,
          environment: o.environment,
          credentialType: o.credential_type,
          clientId: o.client_id,
          secret: o.secret,
          realm: o.realm
        };
      t[n] = i;
    }), t;
  }
  static deserializeAccessTokens(e) {
    let t = {};
    return e && Object.keys(e).map(function (n) {
      let o = e[n],
        i = {
          homeAccountId: o.home_account_id,
          environment: o.environment,
          credentialType: o.credential_type,
          clientId: o.client_id,
          secret: o.secret,
          realm: o.realm,
          target: o.target,
          cachedAt: o.cached_at,
          expiresOn: o.expires_on,
          extendedExpiresOn: o.extended_expires_on,
          refreshOn: o.refresh_on,
          keyId: o.key_id,
          tokenType: o.token_type,
          requestedClaims: o.requestedClaims,
          requestedClaimsHash: o.requestedClaimsHash,
          userAssertionHash: o.userAssertionHash
        };
      t[n] = i;
    }), t;
  }
  static deserializeRefreshTokens(e) {
    let t = {};
    return e && Object.keys(e).map(function (n) {
      let o = e[n],
        i = {
          homeAccountId: o.home_account_id,
          environment: o.environment,
          credentialType: o.credential_type,
          clientId: o.client_id,
          secret: o.secret,
          familyId: o.family_id,
          target: o.target,
          realm: o.realm
        };
      t[n] = i;
    }), t;
  }
  static deserializeAppMetadata(e) {
    let t = {};
    return e && Object.keys(e).map(function (n) {
      let o = e[n];
      t[n] = {
        clientId: o.client_id,
        environment: o.environment,
        familyId: o.family_id
      };
    }), t;
  }
  static deserializeAllCache(e) {
    return {
      accounts: e.Account ? this.deserializeAccounts(e.Account) : {},
      idTokens: e.IdToken ? this.deserializeIdTokens(e.IdToken) : {},
      accessTokens: e.AccessToken ? this.deserializeAccessTokens(e.AccessToken) : {},
      refreshTokens: e.RefreshToken ? this.deserializeRefreshTokens(e.RefreshToken) : {},
      appMetadata: e.AppMetadata ? this.deserializeAppMetadata(e.AppMetadata) : {}
    };
  }
};
var lg = "managed_identity",
  dg = `https://login.microsoftonline.com/${lg}/`,
  ye = {
    AZURE_POD_IDENTITY_AUTHORITY_HOST: "AZURE_POD_IDENTITY_AUTHORITY_HOST",
    IDENTITY_ENDPOINT: "IDENTITY_ENDPOINT",
    IDENTITY_HEADER: "IDENTITY_HEADER",
    IDENTITY_SERVER_THUMBPRINT: "IDENTITY_SERVER_THUMBPRINT",
    IMDS_ENDPOINT: "IMDS_ENDPOINT",
    MSI_ENDPOINT: "MSI_ENDPOINT"
  };
var ze = {
    SYSTEM_ASSIGNED: "system-assigned",
    USER_ASSIGNED_CLIENT_ID: "user-assigned-client-id",
    USER_ASSIGNED_RESOURCE_ID: "user-assigned-resource-id",
    USER_ASSIGNED_OBJECT_ID: "user-assigned-object-id"
  },
  Te = {
    GET: "get",
    POST: "post"
  },
  Yo = {
    SUCCESS_RANGE_START: M.SUCCESS_RANGE_START,
    SUCCESS_RANGE_END: M.SUCCESS_RANGE_END,
    SERVER_ERROR: M.SERVER_ERROR
  };
var Cl = 32,
  Sl = {
    SHA256: "sha256"
  },
  jo = {
    CV_CHARSET: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~"
  },
  ue = {
    MSAL_SKU: "msal.js.node",
    JWT_BEARER_ASSERTION_TYPE: "urn:ietf:params:oauth:client-assertion-type:jwt-bearer",
    AUTHORIZATION_PENDING: "authorization_pending",
    HTTP_PROTOCOL: "http://",
    LOCALHOST: "localhost"
  },
  Pt = {
    acquireTokenSilent: 62,
    acquireTokenByUsernamePassword: 371,
    acquireTokenByDeviceCode: 671,
    acquireTokenByClientCredential: 771,
    acquireTokenByCode: 871,
    acquireTokenByRefreshToken: 872
  },
  Ne = {
    RSA_256: "RS256",
    PSS_256: "PS256",
    X5T_256: "x5t#S256",
    X5T: "x5t",
    X5C: "x5c",
    AUDIENCE: "aud",
    EXPIRATION_TIME: "exp",
    ISSUER: "iss",
    SUBJECT: "sub",
    NOT_BEFORE: "nbf",
    JWT_ID: "jti"
  },
  Wo = {
    INTERVAL_MS: 100,
    TIMEOUT_MS: 5e3
  };
var ug = [M.NOT_FOUND, M.REQUEST_TIMEOUT, M.TOO_MANY_REQUESTS, M.SERVER_ERROR, M.SERVICE_UNAVAILABLE, M.GATEWAY_TIMEOUT];
var Mr = class {
  static getNetworkResponse(e, t, n) {
    return {
      headers: e,
      body: t,
      status: n
    };
  }
  static urlToHttpOptions(e) {
    let t = {
      protocol: e.protocol,
      hostname: e.hostname && e.hostname.startsWith("[") ? e.hostname.slice(1, -1) : e.hostname,
      hash: e.hash,
      search: e.search,
      pathname: e.pathname,
      path: `${e.pathname || ""}${e.search || ""}`,
      href: e.href
    };
    return e.port !== "" && (t.port = Number(e.port)), (e.username || e.password) && (t.auth = `${decodeURIComponent(e.username)}:${decodeURIComponent(e.password)}`), t;
  }
};
var Qo = J(require("http"), 1),
  Ea = J(require("https"), 1);
var Dn = class {
    constructor(e, t) {
      this.proxyUrl = e || "", this.customAgentOptions = t || {};
    }
    async sendGetRequestAsync(e, t, n) {
      return this.proxyUrl ? Il(e, this.proxyUrl, Te.GET, t, this.customAgentOptions, n) : _l(e, Te.GET, t, this.customAgentOptions, n);
    }
    async sendPostRequestAsync(e, t) {
      return this.proxyUrl ? Il(e, this.proxyUrl, Te.POST, t, this.customAgentOptions) : _l(e, Te.POST, t, this.customAgentOptions);
    }
  },
  Il = (r, e, t, n, o, i) => {
    let s = new URL(r),
      a = new URL(e),
      c = n?.headers || {},
      l = {
        host: a.hostname,
        port: a.port,
        method: "CONNECT",
        path: s.hostname,
        headers: c
      };
    o && Object.keys(o).length && (l.agent = new Qo.default.Agent(o));
    let d = "";
    if (t === Te.POST) {
      let g = n?.body || "";
      d = `Content-Type: application/x-www-form-urlencoded\r
Content-Length: ${g.length}\r
\r
${g}`;
    } else i && (l.timeout = i);
    let u = `${t.toUpperCase()} ${s.href} HTTP/1.1\r
Host: ${s.host}\r
Connection: close\r
` + d + `\r
`;
    return new Promise((g, m) => {
      let A = Qo.default.request(l);
      i && A.on("timeout", () => {
        A.destroy(), m(new Error("Request time out"));
      }), A.end(), A.on("connect", (C, U) => {
        let ce = C?.statusCode || Yo.SERVER_ERROR;
        (ce < Yo.SUCCESS_RANGE_START || ce > Yo.SUCCESS_RANGE_END) && (A.destroy(), U.destroy(), m(new Error(`Error connecting to proxy. Http status code: ${C.statusCode}. Http status message: ${C?.statusMessage || "Unknown"}`))), U.write(u);
        let F = [];
        U.on("data", j => {
          F.push(j);
        }), U.on("end", () => {
          let Q = Buffer.concat([...F]).toString().split(`\r
`),
            Qe = parseInt(Q[0].split(" ")[1]),
            $m = Q[0].split(" ").slice(2).join(" "),
            Km = Q[Q.length - 1],
            zm = Q.slice(1, Q.length - 2),
            Dc = new Map();
          zm.forEach(Ym => {
            let Lc = Ym.split(new RegExp(/:\s(.*)/s)),
              jm = Lc[0],
              cs = Lc[1];
            try {
              let ro = JSON.parse(cs);
              ro && typeof ro == "object" && (cs = ro);
            } catch {}
            Dc.set(jm, cs);
          });
          let Uc = Object.fromEntries(Dc),
            xc = Mr.getNetworkResponse(Uc, vl(Qe, $m, Uc, Km), Qe);
          (Qe < M.SUCCESS_RANGE_START || Qe > M.SUCCESS_RANGE_END) && xc.body.error !== ue.AUTHORIZATION_PENDING && A.destroy(), g(xc);
        }), U.on("error", j => {
          A.destroy(), U.destroy(), m(new Error(j.toString()));
        });
      }), A.on("error", C => {
        A.destroy(), m(new Error(C.toString()));
      });
    });
  },
  _l = (r, e, t, n, o) => {
    let i = e === Te.POST,
      s = t?.body || "",
      a = new URL(r),
      c = t?.headers || {},
      l = {
        method: e,
        headers: c,
        ...Mr.urlToHttpOptions(a)
      };
    return n && Object.keys(n).length && (l.agent = new Ea.default.Agent(n)), i ? l.headers = {
      ...l.headers,
      "Content-Length": s.length
    } : o && (l.timeout = o), new Promise((d, u) => {
      let g;
      l.protocol === "http:" ? g = Qo.default.request(l) : g = Ea.default.request(l), i && g.write(s), o && g.on("timeout", () => {
        g.destroy(), u(new Error("Request time out"));
      }), g.end(), g.on("response", m => {
        let A = m.headers,
          C = m.statusCode,
          U = m.statusMessage,
          ce = [];
        m.on("data", F => {
          ce.push(F);
        }), m.on("end", () => {
          let F = Buffer.concat([...ce]).toString(),
            j = A,
            Q = Mr.getNetworkResponse(j, vl(C, U, j, F), C);
          (C < M.SUCCESS_RANGE_START || C > M.SUCCESS_RANGE_END) && Q.body.error !== ue.AUTHORIZATION_PENDING && g.destroy(), d(Q);
        });
      }), g.on("error", m => {
        g.destroy(), u(new Error(m.toString()));
      });
    });
  },
  vl = (r, e, t, n) => {
    let o;
    try {
      o = JSON.parse(n);
    } catch {
      let s, a;
      r >= M.CLIENT_ERROR_RANGE_START && r <= M.CLIENT_ERROR_RANGE_END ? (s = "client_error", a = "A client") : r >= M.SERVER_ERROR_RANGE_START && r <= M.SERVER_ERROR_RANGE_END ? (s = "server_error", a = "A server") : (s = "unknown_error", a = "An unknown"), o = {
        error: s,
        error_description: `${a} error occured.
Http status code: ${r}
Http status message: ${e || "Unknown"}
Headers: ${JSON.stringify(t)}`
      };
    }
    return o;
  };