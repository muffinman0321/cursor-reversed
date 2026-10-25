var te = class {
  constructor(e, t) {
    this.parameters = new Map(), this.performanceClient = t, this.correlationId = e;
  }
  addResponseTypeCode() {
    this.parameters.set(Uo, encodeURIComponent(p.CODE_RESPONSE_TYPE));
  }
  addResponseTypeForTokenAndIdToken() {
    this.parameters.set(Uo, encodeURIComponent(`${p.TOKEN_RESPONSE_TYPE} ${p.ID_TOKEN_RESPONSE_TYPE}`));
  }
  addResponseMode(e) {
    this.parameters.set(bs, encodeURIComponent(e || mt.QUERY));
  }
  addNativeBroker() {
    this.parameters.set(aa, encodeURIComponent("1"));
  }
  addScopes(e, t = !0, n = Oe) {
    t && !n.includes("openid") && !e.includes("openid") && n.push("openid");
    let o = t ? [...(e || []), ...n] : e || [],
      i = new ke(o);
    this.parameters.set(Ds, encodeURIComponent(i.printScopes()));
  }
  addClientId(e) {
    this.parameters.set(it, encodeURIComponent(e));
  }
  addRedirectUri(e) {
    $e.validateRedirectUri(e), this.parameters.set(Do, encodeURIComponent(e));
  }
  addPostLogoutRedirectUri(e) {
    $e.validateRedirectUri(e), this.parameters.set(Zs, encodeURIComponent(e));
  }
  addIdTokenHint(e) {
    this.parameters.set(ea, encodeURIComponent(e));
  }
  addDomainHint(e) {
    this.parameters.set(ua, encodeURIComponent(e));
  }
  addLoginHint(e) {
    this.parameters.set(da, encodeURIComponent(e));
  }
  addCcsUpn(e) {
    this.parameters.set(B.CCS_HEADER, encodeURIComponent(`UPN:${e}`));
  }
  addCcsOid(e) {
    this.parameters.set(B.CCS_HEADER, encodeURIComponent(`Oid:${e.uid}@${e.utid}`));
  }
  addSid(e) {
    this.parameters.set("sid", encodeURIComponent(e));
  }
  addClaims(e, t) {
    let n = this.addClientCapabilitiesToClaims(e, t);
    $e.validateClaims(n), this.parameters.set(Ms, encodeURIComponent(n));
  }
  addCorrelationId(e) {
    this.parameters.set(Vs, encodeURIComponent(e));
  }
  addLibraryInfo(e) {
    this.parameters.set($s, e.sku), this.parameters.set(Ks, e.version), e.os && this.parameters.set(zs, e.os), e.cpu && this.parameters.set(Ys, e.cpu);
  }
  addApplicationTelemetry(e) {
    e?.appName && this.parameters.set(Js, e.appName), e?.appVersion && this.parameters.set(Xs, e.appVersion);
  }
  addPrompt(e) {
    $e.validatePrompt(e), this.parameters.set(`${Fs}`, encodeURIComponent(e));
  }
  addState(e) {
    e && this.parameters.set(xs, encodeURIComponent(e));
  }
  addNonce(e) {
    this.parameters.set(Ls, encodeURIComponent(e));
  }
  addCodeChallengeParams(e, t) {
    if ($e.validateCodeChallengeParams(e, t), e && t) this.parameters.set(Bs, encodeURIComponent(e)), this.parameters.set(qs, encodeURIComponent(t));else throw N(_t);
  }
  addAuthorizationCode(e) {
    this.parameters.set(Hs, encodeURIComponent(e));
  }
  addDeviceCode(e) {
    this.parameters.set(ta, encodeURIComponent(e));
  }
  addRefreshToken(e) {
    this.parameters.set(Us, encodeURIComponent(e));
  }
  addCodeVerifier(e) {
    this.parameters.set(Gs, encodeURIComponent(e));
  }
  addClientSecret(e) {
    this.parameters.set(ra, encodeURIComponent(e));
  }
  addClientAssertion(e) {
    e && this.parameters.set(na, encodeURIComponent(e));
  }
  addClientAssertionType(e) {
    e && this.parameters.set(oa, encodeURIComponent(e));
  }
  addOboAssertion(e) {
    this.parameters.set(ia, encodeURIComponent(e));
  }
  addRequestTokenUse(e) {
    this.parameters.set(sa, encodeURIComponent(e));
  }
  addGrantType(e) {
    this.parameters.set(Ns, encodeURIComponent(e));
  }
  addClientInfo() {
    this.parameters.set(Zc, "1");
  }
  addExtraQueryParameters(e) {
    Object.entries(e).forEach(([t, n]) => {
      !this.parameters.has(t) && n && this.parameters.set(t, n);
    });
  }
  addClientCapabilitiesToClaims(e, t) {
    let n;
    if (!e) n = {};else try {
      n = JSON.parse(e);
    } catch {
      throw N(It);
    }
    return t && t.length > 0 && (n.hasOwnProperty(mr.ACCESS_TOKEN) || (n[mr.ACCESS_TOKEN] = {}), n[mr.ACCESS_TOKEN][mr.XMS_CC] = {
      values: t
    }), JSON.stringify(n);
  }
  addUsername(e) {
    this.parameters.set(mo.username, encodeURIComponent(e));
  }
  addPassword(e) {
    this.parameters.set(mo.password, encodeURIComponent(e));
  }
  addPopToken(e) {
    e && (this.parameters.set(xo, O.POP), this.parameters.set(Lo, encodeURIComponent(e)));
  }
  addSshJwk(e) {
    e && (this.parameters.set(xo, O.SSH), this.parameters.set(Lo, encodeURIComponent(e)));
  }
  addServerTelemetry(e) {
    this.parameters.set(js, e.generateCurrentRequestHeaderValue()), this.parameters.set(Ws, e.generateLastRequestHeaderValue());
  }
  addThrottling() {
    this.parameters.set(Qs, Ze.X_MS_LIB_CAPABILITY_VALUE);
  }
  addLogoutHint(e) {
    this.parameters.set(ca, encodeURIComponent(e));
  }
  addBrokerParameters(e) {
    let t = {};
    t[Ho] = e.brokerClientId, t[ha] = e.brokerRedirectUri, this.addExtraQueryParameters(t);
  }
  createQueryString() {
    let e = new Array();
    return this.parameters.forEach((t, n) => {
      e.push(`${n}=${t}`);
    }), Zf(this.parameters, this.correlationId, this.performanceClient), e.join("&");
  }
};
var qo = {};
pt(qo, {
  createDiscoveredInstance: () => ma
});
function ll(r) {
  return r.hasOwnProperty("authorization_endpoint") && r.hasOwnProperty("token_endpoint") && r.hasOwnProperty("issuer") && r.hasOwnProperty("jwks_uri");
}
function dl(r) {
  return r.hasOwnProperty("tenant_discovery_endpoint") && r.hasOwnProperty("metadata");
}
function ul(r) {
  return r.hasOwnProperty("error") && r.hasOwnProperty("error_description");
}
var h = {
    AcquireTokenByCode: "acquireTokenByCode",
    AcquireTokenByRefreshToken: "acquireTokenByRefreshToken",
    AcquireTokenSilent: "acquireTokenSilent",
    AcquireTokenSilentAsync: "acquireTokenSilentAsync",
    AcquireTokenPopup: "acquireTokenPopup",
    AcquireTokenPreRedirect: "acquireTokenPreRedirect",
    AcquireTokenRedirect: "acquireTokenRedirect",
    CryptoOptsGetPublicKeyThumbprint: "cryptoOptsGetPublicKeyThumbprint",
    CryptoOptsSignJwt: "cryptoOptsSignJwt",
    SilentCacheClientAcquireToken: "silentCacheClientAcquireToken",
    SilentIframeClientAcquireToken: "silentIframeClientAcquireToken",
    AwaitConcurrentIframe: "awaitConcurrentIframe",
    SilentRefreshClientAcquireToken: "silentRefreshClientAcquireToken",
    SsoSilent: "ssoSilent",
    StandardInteractionClientGetDiscoveredAuthority: "standardInteractionClientGetDiscoveredAuthority",
    FetchAccountIdWithNativeBroker: "fetchAccountIdWithNativeBroker",
    NativeInteractionClientAcquireToken: "nativeInteractionClientAcquireToken",
    BaseClientCreateTokenRequestHeaders: "baseClientCreateTokenRequestHeaders",
    NetworkClientSendPostRequestAsync: "networkClientSendPostRequestAsync",
    RefreshTokenClientExecutePostToTokenEndpoint: "refreshTokenClientExecutePostToTokenEndpoint",
    AuthorizationCodeClientExecutePostToTokenEndpoint: "authorizationCodeClientExecutePostToTokenEndpoint",
    BrokerHandhshake: "brokerHandshake",
    AcquireTokenByRefreshTokenInBroker: "acquireTokenByRefreshTokenInBroker",
    AcquireTokenByBroker: "acquireTokenByBroker",
    RefreshTokenClientExecuteTokenRequest: "refreshTokenClientExecuteTokenRequest",
    RefreshTokenClientAcquireToken: "refreshTokenClientAcquireToken",
    RefreshTokenClientAcquireTokenWithCachedRefreshToken: "refreshTokenClientAcquireTokenWithCachedRefreshToken",
    RefreshTokenClientAcquireTokenByRefreshToken: "refreshTokenClientAcquireTokenByRefreshToken",
    RefreshTokenClientCreateTokenRequestBody: "refreshTokenClientCreateTokenRequestBody",
    AcquireTokenFromCache: "acquireTokenFromCache",
    SilentFlowClientAcquireCachedToken: "silentFlowClientAcquireCachedToken",
    SilentFlowClientGenerateResultFromCacheRecord: "silentFlowClientGenerateResultFromCacheRecord",
    AcquireTokenBySilentIframe: "acquireTokenBySilentIframe",
    InitializeBaseRequest: "initializeBaseRequest",
    InitializeSilentRequest: "initializeSilentRequest",
    InitializeClientApplication: "initializeClientApplication",
    SilentIframeClientTokenHelper: "silentIframeClientTokenHelper",
    SilentHandlerInitiateAuthRequest: "silentHandlerInitiateAuthRequest",
    SilentHandlerMonitorIframeForHash: "silentHandlerMonitorIframeForHash",
    SilentHandlerLoadFrame: "silentHandlerLoadFrame",
    SilentHandlerLoadFrameSync: "silentHandlerLoadFrameSync",
    StandardInteractionClientCreateAuthCodeClient: "standardInteractionClientCreateAuthCodeClient",
    StandardInteractionClientGetClientConfiguration: "standardInteractionClientGetClientConfiguration",
    StandardInteractionClientInitializeAuthorizationRequest: "standardInteractionClientInitializeAuthorizationRequest",
    StandardInteractionClientInitializeAuthorizationCodeRequest: "standardInteractionClientInitializeAuthorizationCodeRequest",
    GetAuthCodeUrl: "getAuthCodeUrl",
    HandleCodeResponseFromServer: "handleCodeResponseFromServer",
    HandleCodeResponse: "handleCodeResponse",
    UpdateTokenEndpointAuthority: "updateTokenEndpointAuthority",
    AuthClientAcquireToken: "authClientAcquireToken",
    AuthClientExecuteTokenRequest: "authClientExecuteTokenRequest",
    AuthClientCreateTokenRequestBody: "authClientCreateTokenRequestBody",
    AuthClientCreateQueryString: "authClientCreateQueryString",
    PopTokenGenerateCnf: "popTokenGenerateCnf",
    PopTokenGenerateKid: "popTokenGenerateKid",
    HandleServerTokenResponse: "handleServerTokenResponse",
    DeserializeResponse: "deserializeResponse",
    AuthorityFactoryCreateDiscoveredInstance: "authorityFactoryCreateDiscoveredInstance",
    AuthorityResolveEndpointsAsync: "authorityResolveEndpointsAsync",
    AuthorityResolveEndpointsFromLocalSources: "authorityResolveEndpointsFromLocalSources",
    AuthorityGetCloudDiscoveryMetadataFromNetwork: "authorityGetCloudDiscoveryMetadataFromNetwork",
    AuthorityUpdateCloudDiscoveryMetadata: "authorityUpdateCloudDiscoveryMetadata",
    AuthorityGetEndpointMetadataFromNetwork: "authorityGetEndpointMetadataFromNetwork",
    AuthorityUpdateEndpointMetadata: "authorityUpdateEndpointMetadata",
    AuthorityUpdateMetadataWithRegionalInformation: "authorityUpdateMetadataWithRegionalInformation",
    RegionDiscoveryDetectRegion: "regionDiscoveryDetectRegion",
    RegionDiscoveryGetRegionFromIMDS: "regionDiscoveryGetRegionFromIMDS",
    RegionDiscoveryGetCurrentVersion: "regionDiscoveryGetCurrentVersion",
    AcquireTokenByCodeAsync: "acquireTokenByCodeAsync",
    GetEndpointMetadataFromNetwork: "getEndpointMetadataFromNetwork",
    GetCloudDiscoveryMetadataFromNetworkMeasurement: "getCloudDiscoveryMetadataFromNetworkMeasurement",
    HandleRedirectPromiseMeasurement: "handleRedirectPromise",
    HandleNativeRedirectPromiseMeasurement: "handleNativeRedirectPromise",
    UpdateCloudDiscoveryMetadataMeasurement: "updateCloudDiscoveryMetadataMeasurement",
    UsernamePasswordClientAcquireToken: "usernamePasswordClientAcquireToken",
    NativeMessageHandlerHandshake: "nativeMessageHandlerHandshake",
    NativeGenerateAuthResult: "nativeGenerateAuthResult",
    RemoveHiddenIframe: "removeHiddenIframe",
    ClearTokensAndKeysWithClaims: "clearTokensAndKeysWithClaims",
    CacheManagerGetRefreshToken: "cacheManagerGetRefreshToken",
    GeneratePkceCodes: "generatePkceCodes",
    GenerateCodeVerifier: "generateCodeVerifier",
    GenerateCodeChallengeFromVerifier: "generateCodeChallengeFromVerifier",
    Sha256Digest: "sha256Digest",
    GetRandomValues: "getRandomValues"
  },
  qv = new Map([[h.AcquireTokenByCode, "ATByCode"], [h.AcquireTokenByRefreshToken, "ATByRT"], [h.AcquireTokenSilent, "ATS"], [h.AcquireTokenSilentAsync, "ATSAsync"], [h.AcquireTokenPopup, "ATPopup"], [h.AcquireTokenRedirect, "ATRedirect"], [h.CryptoOptsGetPublicKeyThumbprint, "CryptoGetPKThumb"], [h.CryptoOptsSignJwt, "CryptoSignJwt"], [h.SilentCacheClientAcquireToken, "SltCacheClientAT"], [h.SilentIframeClientAcquireToken, "SltIframeClientAT"], [h.SilentRefreshClientAcquireToken, "SltRClientAT"], [h.SsoSilent, "SsoSlt"], [h.StandardInteractionClientGetDiscoveredAuthority, "StdIntClientGetDiscAuth"], [h.FetchAccountIdWithNativeBroker, "FetchAccIdWithNtvBroker"], [h.NativeInteractionClientAcquireToken, "NtvIntClientAT"], [h.BaseClientCreateTokenRequestHeaders, "BaseClientCreateTReqHead"], [h.NetworkClientSendPostRequestAsync, "NetClientSendPost"], [h.RefreshTokenClientExecutePostToTokenEndpoint, "RTClientExecPost"], [h.AuthorizationCodeClientExecutePostToTokenEndpoint, "AuthCodeClientExecPost"], [h.BrokerHandhshake, "BrokerHandshake"], [h.AcquireTokenByRefreshTokenInBroker, "ATByRTInBroker"], [h.AcquireTokenByBroker, "ATByBroker"], [h.RefreshTokenClientExecuteTokenRequest, "RTClientExecTReq"], [h.RefreshTokenClientAcquireToken, "RTClientAT"], [h.RefreshTokenClientAcquireTokenWithCachedRefreshToken, "RTClientATWithCachedRT"], [h.RefreshTokenClientAcquireTokenByRefreshToken, "RTClientATByRT"], [h.RefreshTokenClientCreateTokenRequestBody, "RTClientCreateTReqBody"], [h.AcquireTokenFromCache, "ATFromCache"], [h.SilentFlowClientAcquireCachedToken, "SltFlowClientATCached"], [h.SilentFlowClientGenerateResultFromCacheRecord, "SltFlowClientGenResFromCache"], [h.AcquireTokenBySilentIframe, "ATBySltIframe"], [h.InitializeBaseRequest, "InitBaseReq"], [h.InitializeSilentRequest, "InitSltReq"], [h.InitializeClientApplication, "InitClientApplication"], [h.SilentIframeClientTokenHelper, "SIClientTHelper"], [h.SilentHandlerInitiateAuthRequest, "SHandlerInitAuthReq"], [h.SilentHandlerMonitorIframeForHash, "SltHandlerMonitorIframeForHash"], [h.SilentHandlerLoadFrame, "SHandlerLoadFrame"], [h.SilentHandlerLoadFrameSync, "SHandlerLoadFrameSync"], [h.StandardInteractionClientCreateAuthCodeClient, "StdIntClientCreateAuthCodeClient"], [h.StandardInteractionClientGetClientConfiguration, "StdIntClientGetClientConf"], [h.StandardInteractionClientInitializeAuthorizationRequest, "StdIntClientInitAuthReq"], [h.StandardInteractionClientInitializeAuthorizationCodeRequest, "StdIntClientInitAuthCodeReq"], [h.GetAuthCodeUrl, "GetAuthCodeUrl"], [h.HandleCodeResponseFromServer, "HandleCodeResFromServer"], [h.HandleCodeResponse, "HandleCodeResp"], [h.UpdateTokenEndpointAuthority, "UpdTEndpointAuth"], [h.AuthClientAcquireToken, "AuthClientAT"], [h.AuthClientExecuteTokenRequest, "AuthClientExecTReq"], [h.AuthClientCreateTokenRequestBody, "AuthClientCreateTReqBody"], [h.AuthClientCreateQueryString, "AuthClientCreateQueryStr"], [h.PopTokenGenerateCnf, "PopTGenCnf"], [h.PopTokenGenerateKid, "PopTGenKid"], [h.HandleServerTokenResponse, "HandleServerTRes"], [h.DeserializeResponse, "DeserializeRes"], [h.AuthorityFactoryCreateDiscoveredInstance, "AuthFactCreateDiscInst"], [h.AuthorityResolveEndpointsAsync, "AuthResolveEndpointsAsync"], [h.AuthorityResolveEndpointsFromLocalSources, "AuthResolveEndpointsFromLocal"], [h.AuthorityGetCloudDiscoveryMetadataFromNetwork, "AuthGetCDMetaFromNet"], [h.AuthorityUpdateCloudDiscoveryMetadata, "AuthUpdCDMeta"], [h.AuthorityGetEndpointMetadataFromNetwork, "AuthUpdCDMetaFromNet"], [h.AuthorityUpdateEndpointMetadata, "AuthUpdEndpointMeta"], [h.AuthorityUpdateMetadataWithRegionalInformation, "AuthUpdMetaWithRegInfo"], [h.RegionDiscoveryDetectRegion, "RegDiscDetectReg"], [h.RegionDiscoveryGetRegionFromIMDS, "RegDiscGetRegFromIMDS"], [h.RegionDiscoveryGetCurrentVersion, "RegDiscGetCurrentVer"], [h.AcquireTokenByCodeAsync, "ATByCodeAsync"], [h.GetEndpointMetadataFromNetwork, "GetEndpointMetaFromNet"], [h.GetCloudDiscoveryMetadataFromNetworkMeasurement, "GetCDMetaFromNet"], [h.HandleRedirectPromiseMeasurement, "HandleRedirectPromise"], [h.HandleNativeRedirectPromiseMeasurement, "HandleNtvRedirectPromise"], [h.UpdateCloudDiscoveryMetadataMeasurement, "UpdateCDMeta"], [h.UsernamePasswordClientAcquireToken, "UserPassClientAT"], [h.NativeMessageHandlerHandshake, "NtvMsgHandlerHandshake"], [h.NativeGenerateAuthResult, "NtvGenAuthRes"], [h.RemoveHiddenIframe, "RemoveHiddenIframe"], [h.ClearTokensAndKeysWithClaims, "ClearTAndKeysWithClaims"], [h.CacheManagerGetRefreshToken, "CacheManagerGetRT"], [h.GeneratePkceCodes, "GenPkceCodes"], [h.GenerateCodeVerifier, "GenCodeVerifier"], [h.GenerateCodeChallengeFromVerifier, "GenCodeChallengeFromVerifier"], [h.Sha256Digest, "Sha256Digest"], [h.GetRandomValues, "GetRandomValues"]]);
var hl = (r, e, t, n, o) => (...i) => {
    t.trace(`Executing function ${e}`);
    let s = n?.startMeasurement(e, o);
    if (o) {
      let a = e + "CallCount";
      n?.incrementFields({
        [a]: 1
      }, o);
    }
    try {
      let a = r(...i);
      return s?.end({
        success: !0
      }), t.trace(`Returning result from ${e}`), a;
    } catch (a) {
      t.trace(`Error occurred in ${e}`);
      try {
        t.trace(JSON.stringify(a));
      } catch {
        t.trace("Unable to print error message.");
      }
      throw s?.end({
        success: !1
      }, a), a;
    }
  },
  v = (r, e, t, n, o) => (...i) => {
    t.trace(`Executing function ${e}`);
    let s = n?.startMeasurement(e, o);
    if (o) {
      let a = e + "CallCount";
      n?.incrementFields({
        [a]: 1
      }, o);
    }
    return n?.setPreQueueTime(e, o), r(...i).then(a => (t.trace(`Returning result from ${e}`), s?.end({
      success: !0
    }), a)).catch(a => {
      t.trace(`Error occurred in ${e}`);
      try {
        t.trace(JSON.stringify(a));
      } catch {
        t.trace("Unable to print error message.");
      }
      throw s?.end({
        success: !1
      }, a), a;
    });
  };
var bn = class r {
  constructor(e, t, n, o) {
    this.networkInterface = e, this.logger = t, this.performanceClient = n, this.correlationId = o;
  }
  async detectRegion(e, t) {
    this.performanceClient?.addQueueMeasurement(h.RegionDiscoveryDetectRegion, this.correlationId);
    let n = e;
    if (n) t.region_source = xt.ENVIRONMENT_VARIABLE;else {
      let o = r.IMDS_OPTIONS;
      try {
        let i = await v(this.getRegionFromIMDS.bind(this), h.RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(p.IMDS_VERSION, o);
        if (i.status === rn.httpSuccess && (n = i.body, t.region_source = xt.IMDS), i.status === rn.httpBadRequest) {
          let s = await v(this.getCurrentVersion.bind(this), h.RegionDiscoveryGetCurrentVersion, this.logger, this.performanceClient, this.correlationId)(o);
          if (!s) return t.region_source = xt.FAILED_AUTO_DETECTION, null;
          let a = await v(this.getRegionFromIMDS.bind(this), h.RegionDiscoveryGetRegionFromIMDS, this.logger, this.performanceClient, this.correlationId)(s, o);
          a.status === rn.httpSuccess && (n = a.body, t.region_source = xt.IMDS);
        }
      } catch {
        return t.region_source = xt.FAILED_AUTO_DETECTION, null;
      }
    }
    return n || (t.region_source = xt.FAILED_AUTO_DETECTION), n || null;
  }
  async getRegionFromIMDS(e, t) {
    return this.performanceClient?.addQueueMeasurement(h.RegionDiscoveryGetRegionFromIMDS, this.correlationId), this.networkInterface.sendGetRequestAsync(`${p.IMDS_ENDPOINT}?api-version=${e}&format=text`, t, p.IMDS_TIMEOUT);
  }
  async getCurrentVersion(e) {
    this.performanceClient?.addQueueMeasurement(h.RegionDiscoveryGetCurrentVersion, this.correlationId);
    try {
      let t = await this.networkInterface.sendGetRequestAsync(`${p.IMDS_ENDPOINT}?format=json`, e);
      return t.status === rn.httpBadRequest && t.body && t.body["newest-versions"] && t.body["newest-versions"].length > 0 ? t.body["newest-versions"][0] : null;
    } catch {
      return null;
    }
  }
};
bn.IMDS_OPTIONS = {
  headers: {
    Metadata: "true"
  }
};