var st = class r {
  constructor(e, t, n, o, i, s, a, c) {
    this.canonicalAuthority = e, this._canonicalAuthority.validateAsUri(), this.networkInterface = t, this.cacheManager = n, this.authorityOptions = o, this.regionDiscoveryMetadata = {
      region_used: void 0,
      region_source: void 0,
      region_outcome: void 0
    }, this.logger = i, this.performanceClient = a, this.correlationId = s, this.managedIdentity = c || !1, this.regionDiscovery = new bn(t, this.logger, this.performanceClient, this.correlationId);
  }
  getAuthorityType(e) {
    if (e.HostNameAndPort.endsWith(p.CIAM_AUTH_URL)) return be.Ciam;
    let t = e.PathSegments;
    if (t.length) switch (t[0].toLowerCase()) {
      case p.ADFS:
        return be.Adfs;
      case p.DSTS:
        return be.Dsts;
    }
    return be.Default;
  }
  get authorityType() {
    return this.getAuthorityType(this.canonicalAuthorityUrlComponents);
  }
  get protocolMode() {
    return this.authorityOptions.protocolMode;
  }
  get options() {
    return this.authorityOptions;
  }
  get canonicalAuthority() {
    return this._canonicalAuthority.urlString;
  }
  set canonicalAuthority(e) {
    this._canonicalAuthority = new b(e), this._canonicalAuthority.validateAsUri(), this._canonicalAuthorityUrlComponents = null;
  }
  get canonicalAuthorityUrlComponents() {
    return this._canonicalAuthorityUrlComponents || (this._canonicalAuthorityUrlComponents = this._canonicalAuthority.getUrlComponents()), this._canonicalAuthorityUrlComponents;
  }
  get hostnameAndPort() {
    return this.canonicalAuthorityUrlComponents.HostNameAndPort.toLowerCase();
  }
  get tenant() {
    return this.canonicalAuthorityUrlComponents.PathSegments[0];
  }
  get authorizationEndpoint() {
    if (this.discoveryComplete()) return this.replacePath(this.metadata.authorization_endpoint);
    throw f(ge);
  }
  get tokenEndpoint() {
    if (this.discoveryComplete()) return this.replacePath(this.metadata.token_endpoint);
    throw f(ge);
  }
  get deviceCodeEndpoint() {
    if (this.discoveryComplete()) return this.replacePath(this.metadata.token_endpoint.replace("/token", "/devicecode"));
    throw f(ge);
  }
  get endSessionEndpoint() {
    if (this.discoveryComplete()) {
      if (!this.metadata.end_session_endpoint) throw f(Xt);
      return this.replacePath(this.metadata.end_session_endpoint);
    } else throw f(ge);
  }
  get selfSignedJwtAudience() {
    if (this.discoveryComplete()) return this.replacePath(this.metadata.issuer);
    throw f(ge);
  }
  get jwksUri() {
    if (this.discoveryComplete()) return this.replacePath(this.metadata.jwks_uri);
    throw f(ge);
  }
  canReplaceTenant(e) {
    return e.PathSegments.length === 1 && !r.reservedTenantDomains.has(e.PathSegments[0]) && this.getAuthorityType(e) === be.Default && this.protocolMode === He.AAD;
  }
  replaceTenant(e) {
    return e.replace(/{tenant}|{tenantid}/g, this.tenant);
  }
  replacePath(e) {
    let t = e,
      o = new b(this.metadata.canonical_authority).getUrlComponents(),
      i = o.PathSegments;
    return this.canonicalAuthorityUrlComponents.PathSegments.forEach((a, c) => {
      let l = i[c];
      if (c === 0 && this.canReplaceTenant(o)) {
        let d = new b(this.metadata.authorization_endpoint).getUrlComponents().PathSegments[0];
        l !== d && (this.logger.verbose(`Replacing tenant domain name ${l} with id ${d}`), l = d);
      }
      a !== l && (t = t.replace(`/${l}/`, `/${a}/`));
    }), this.replaceTenant(t);
  }
  get defaultOpenIdConfigurationEndpoint() {
    let e = this.hostnameAndPort;
    return this.canonicalAuthority.endsWith("v2.0/") || this.authorityType === be.Adfs || this.protocolMode !== He.AAD && !this.isAliasOfKnownMicrosoftAuthority(e) ? `${this.canonicalAuthority}.well-known/openid-configuration` : `${this.canonicalAuthority}v2.0/.well-known/openid-configuration`;
  }
  discoveryComplete() {
    return !!this.metadata;
  }
  async resolveEndpointsAsync() {
    this.performanceClient?.addQueueMeasurement(h.AuthorityResolveEndpointsAsync, this.correlationId);
    let e = this.getCurrentMetadataEntity(),
      t = await v(this.updateCloudDiscoveryMetadata.bind(this), h.AuthorityUpdateCloudDiscoveryMetadata, this.logger, this.performanceClient, this.correlationId)(e);
    this.canonicalAuthority = this.canonicalAuthority.replace(this.hostnameAndPort, e.preferred_network);
    let n = await v(this.updateEndpointMetadata.bind(this), h.AuthorityUpdateEndpointMetadata, this.logger, this.performanceClient, this.correlationId)(e);
    this.updateCachedMetadata(e, t, {
      source: n
    }), this.performanceClient?.addFields({
      cloudDiscoverySource: t,
      authorityEndpointSource: n
    }, this.correlationId);
  }
  getCurrentMetadataEntity() {
    let e = this.cacheManager.getAuthorityMetadataByAlias(this.hostnameAndPort);
    return e || (e = {
      aliases: [],
      preferred_cache: this.hostnameAndPort,
      preferred_network: this.hostnameAndPort,
      canonical_authority: this.canonicalAuthority,
      authorization_endpoint: "",
      token_endpoint: "",
      end_session_endpoint: "",
      issuer: "",
      aliasesFromNetwork: !1,
      endpointsFromNetwork: !1,
      expiresAt: To(),
      jwks_uri: ""
    }), e;
  }
  updateCachedMetadata(e, t, n) {
    t !== fe.CACHE && n?.source !== fe.CACHE && (e.expiresAt = To(), e.canonical_authority = this.canonicalAuthority);
    let o = this.cacheManager.generateAuthorityMetadataCacheKey(e.preferred_cache);
    this.cacheManager.setAuthorityMetadata(o, e), this.metadata = e;
  }
  async updateEndpointMetadata(e) {
    this.performanceClient?.addQueueMeasurement(h.AuthorityUpdateEndpointMetadata, this.correlationId);
    let t = this.updateEndpointMetadataFromLocalSources(e);
    if (t) {
      if (t.source === fe.HARDCODED_VALUES && this.authorityOptions.azureRegionConfiguration?.azureRegion && t.metadata) {
        let o = await v(this.updateMetadataWithRegionalInformation.bind(this), h.AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(t.metadata);
        Tr(e, o, !1), e.canonical_authority = this.canonicalAuthority;
      }
      return t.source;
    }
    let n = await v(this.getEndpointMetadataFromNetwork.bind(this), h.AuthorityGetEndpointMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
    if (n) return this.authorityOptions.azureRegionConfiguration?.azureRegion && (n = await v(this.updateMetadataWithRegionalInformation.bind(this), h.AuthorityUpdateMetadataWithRegionalInformation, this.logger, this.performanceClient, this.correlationId)(n)), Tr(e, n, !0), fe.NETWORK;
    throw f(Bt, this.defaultOpenIdConfigurationEndpoint);
  }
  updateEndpointMetadataFromLocalSources(e) {
    this.logger.verbose("Attempting to get endpoint metadata from authority configuration");
    let t = this.getEndpointMetadataFromConfig();
    if (t) return this.logger.verbose("Found endpoint metadata in authority configuration"), Tr(e, t, !1), {
      source: fe.CONFIG
    };
    if (this.logger.verbose("Did not find endpoint metadata in the config... Attempting to get endpoint metadata from the hardcoded values."), this.authorityOptions.skipAuthorityMetadataCache) this.logger.verbose("Skipping hardcoded metadata cache since skipAuthorityMetadataCache is set to true. Attempting to get endpoint metadata from the network metadata cache.");else {
      let o = this.getEndpointMetadataFromHardcodedValues();
      if (o) return Tr(e, o, !1), {
        source: fe.HARDCODED_VALUES,
        metadata: o
      };
      this.logger.verbose("Did not find endpoint metadata in hardcoded values... Attempting to get endpoint metadata from the network metadata cache.");
    }
    let n = Co(e);
    return this.isAuthoritySameType(e) && e.endpointsFromNetwork && !n ? (this.logger.verbose("Found endpoint metadata in the cache."), {
      source: fe.CACHE
    }) : (n && this.logger.verbose("The metadata entity is expired."), null);
  }
  isAuthoritySameType(e) {
    return new b(e.canonical_authority).getUrlComponents().PathSegments.length === this.canonicalAuthorityUrlComponents.PathSegments.length;
  }
  getEndpointMetadataFromConfig() {
    if (this.authorityOptions.authorityMetadata) try {
      return JSON.parse(this.authorityOptions.authorityMetadata);
    } catch {
      throw N(Pr);
    }
    return null;
  }
  async getEndpointMetadataFromNetwork() {
    this.performanceClient?.addQueueMeasurement(h.AuthorityGetEndpointMetadataFromNetwork, this.correlationId);
    let e = {},
      t = this.defaultOpenIdConfigurationEndpoint;
    this.logger.verbose(`Authority.getEndpointMetadataFromNetwork: attempting to retrieve OAuth endpoints from ${t}`);
    try {
      let n = await this.networkInterface.sendGetRequestAsync(t, e);
      return ll(n.body) ? n.body : (this.logger.verbose("Authority.getEndpointMetadataFromNetwork: could not parse response as OpenID configuration"), null);
    } catch (n) {
      return this.logger.verbose(`Authority.getEndpointMetadataFromNetwork: ${n}`), null;
    }
  }
  getEndpointMetadataFromHardcodedValues() {
    return this.hostnameAndPort in Rs ? Rs[this.hostnameAndPort] : null;
  }
  async updateMetadataWithRegionalInformation(e) {
    this.performanceClient?.addQueueMeasurement(h.AuthorityUpdateMetadataWithRegionalInformation, this.correlationId);
    let t = this.authorityOptions.azureRegionConfiguration?.azureRegion;
    if (t) {
      if (t !== p.AZURE_REGION_AUTO_DISCOVER_FLAG) return this.regionDiscoveryMetadata.region_outcome = fo.CONFIGURED_NO_AUTO_DETECTION, this.regionDiscoveryMetadata.region_used = t, r.replaceWithRegionalInformation(e, t);
      let n = await v(this.regionDiscovery.detectRegion.bind(this.regionDiscovery), h.RegionDiscoveryDetectRegion, this.logger, this.performanceClient, this.correlationId)(this.authorityOptions.azureRegionConfiguration?.environmentRegion, this.regionDiscoveryMetadata);
      if (n) return this.regionDiscoveryMetadata.region_outcome = fo.AUTO_DETECTION_REQUESTED_SUCCESSFUL, this.regionDiscoveryMetadata.region_used = n, r.replaceWithRegionalInformation(e, n);
      this.regionDiscoveryMetadata.region_outcome = fo.AUTO_DETECTION_REQUESTED_FAILED;
    }
    return e;
  }
  async updateCloudDiscoveryMetadata(e) {
    this.performanceClient?.addQueueMeasurement(h.AuthorityUpdateCloudDiscoveryMetadata, this.correlationId);
    let t = this.updateCloudDiscoveryMetadataFromLocalSources(e);
    if (t) return t;
    let n = await v(this.getCloudDiscoveryMetadataFromNetwork.bind(this), h.AuthorityGetCloudDiscoveryMetadataFromNetwork, this.logger, this.performanceClient, this.correlationId)();
    if (n) return In(e, n, !0), fe.NETWORK;
    throw N(Or);
  }
  updateCloudDiscoveryMetadataFromLocalSources(e) {
    this.logger.verbose("Attempting to get cloud discovery metadata  from authority configuration"), this.logger.verbosePii(`Known Authorities: ${this.authorityOptions.knownAuthorities || p.NOT_APPLICABLE}`), this.logger.verbosePii(`Authority Metadata: ${this.authorityOptions.authorityMetadata || p.NOT_APPLICABLE}`), this.logger.verbosePii(`Canonical Authority: ${e.canonical_authority || p.NOT_APPLICABLE}`);
    let t = this.getCloudDiscoveryMetadataFromConfig();
    if (t) return this.logger.verbose("Found cloud discovery metadata in authority configuration"), In(e, t, !1), fe.CONFIG;
    if (this.logger.verbose("Did not find cloud discovery metadata in the config... Attempting to get cloud discovery metadata from the hardcoded values."), this.options.skipAuthorityMetadataCache) this.logger.verbose("Skipping hardcoded cloud discovery metadata cache since skipAuthorityMetadataCache is set to true. Attempting to get cloud discovery metadata from the network metadata cache.");else {
      let o = sl(this.hostnameAndPort);
      if (o) return this.logger.verbose("Found cloud discovery metadata from hardcoded values."), In(e, o, !1), fe.HARDCODED_VALUES;
      this.logger.verbose("Did not find cloud discovery metadata in hardcoded values... Attempting to get cloud discovery metadata from the network metadata cache.");
    }
    let n = Co(e);
    return this.isAuthoritySameType(e) && e.aliasesFromNetwork && !n ? (this.logger.verbose("Found cloud discovery metadata in the cache."), fe.CACHE) : (n && this.logger.verbose("The metadata entity is expired."), null);
  }
  getCloudDiscoveryMetadataFromConfig() {
    if (this.authorityType === be.Ciam) return this.logger.verbose("CIAM authorities do not support cloud discovery metadata, generate the aliases from authority host."), r.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort);
    if (this.authorityOptions.cloudDiscoveryMetadata) {
      this.logger.verbose("The cloud discovery metadata has been provided as a network response, in the config.");
      try {
        this.logger.verbose("Attempting to parse the cloud discovery metadata.");
        let e = JSON.parse(this.authorityOptions.cloudDiscoveryMetadata),
          t = Rn(e.metadata, this.hostnameAndPort);
        if (this.logger.verbose("Parsed the cloud discovery metadata."), t) return this.logger.verbose("There is returnable metadata attached to the parsed cloud discovery metadata."), t;
        this.logger.verbose("There is no metadata attached to the parsed cloud discovery metadata.");
      } catch {
        throw this.logger.verbose("Unable to parse the cloud discovery metadata. Throwing Invalid Cloud Discovery Metadata Error."), N(tr);
      }
    }
    return this.isInKnownAuthorities() ? (this.logger.verbose("The host is included in knownAuthorities. Creating new cloud discovery metadata from the host."), r.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort)) : null;
  }
  async getCloudDiscoveryMetadataFromNetwork() {
    this.performanceClient?.addQueueMeasurement(h.AuthorityGetCloudDiscoveryMetadataFromNetwork, this.correlationId);
    let e = `${p.AAD_INSTANCE_DISCOVERY_ENDPT}${this.canonicalAuthority}oauth2/v2.0/authorize`,
      t = {},
      n = null;
    try {
      let o = await this.networkInterface.sendGetRequestAsync(e, t),
        i,
        s;
      if (dl(o.body)) i = o.body, s = i.metadata, this.logger.verbosePii(`tenant_discovery_endpoint is: ${i.tenant_discovery_endpoint}`);else if (ul(o.body)) {
        if (this.logger.warning(`A CloudInstanceDiscoveryErrorResponse was returned. The cloud instance discovery network request's status code is: ${o.status}`), i = o.body, i.error === p.INVALID_INSTANCE) return this.logger.error("The CloudInstanceDiscoveryErrorResponse error is invalid_instance."), null;
        this.logger.warning(`The CloudInstanceDiscoveryErrorResponse error is ${i.error}`), this.logger.warning(`The CloudInstanceDiscoveryErrorResponse error description is ${i.error_description}`), this.logger.warning("Setting the value of the CloudInstanceDiscoveryMetadata (returned from the network) to []"), s = [];
      } else return this.logger.error("AAD did not return a CloudInstanceDiscoveryResponse or CloudInstanceDiscoveryErrorResponse"), null;
      this.logger.verbose("Attempting to find a match between the developer's authority and the CloudInstanceDiscoveryMetadata returned from the network request."), n = Rn(s, this.hostnameAndPort);
    } catch (o) {
      if (o instanceof w) this.logger.error(`There was a network error while attempting to get the cloud discovery instance metadata.
Error: ${o.errorCode}
Error Description: ${o.errorMessage}`);else {
        let i = o;
        this.logger.error(`A non-MSALJS error was thrown while attempting to get the cloud instance discovery metadata.
Error: ${i.name}
Error Description: ${i.message}`);
      }
      return null;
    }
    return n || (this.logger.warning("The developer's authority was not found within the CloudInstanceDiscoveryMetadata returned from the network request."), this.logger.verbose("Creating custom Authority for custom domain scenario."), n = r.createCloudDiscoveryMetadataFromHost(this.hostnameAndPort)), n;
  }
  isInKnownAuthorities() {
    return this.authorityOptions.knownAuthorities.filter(t => t && b.getDomainFromUrl(t).toLowerCase() === this.hostnameAndPort).length > 0;
  }
  static generateAuthority(e, t) {
    let n;
    if (t && t.azureCloudInstance !== Ct.None) {
      let o = t.tenant ? t.tenant : p.DEFAULT_COMMON_TENANT;
      n = `${t.azureCloudInstance}/${o}/`;
    }
    return n || e;
  }
  static createCloudDiscoveryMetadataFromHost(e) {
    return {
      preferred_network: e,
      preferred_cache: e,
      aliases: [e]
    };
  }
  getPreferredCache() {
    if (this.managedIdentity) return p.DEFAULT_AUTHORITY_HOST;
    if (this.discoveryComplete()) return this.metadata.preferred_cache;
    throw f(ge);
  }
  isAlias(e) {
    return this.metadata.aliases.indexOf(e) > -1;
  }
  isAliasOfKnownMicrosoftAuthority(e) {
    return ks.has(e);
  }
  static isPublicCloudAuthority(e) {
    return p.KNOWN_PUBLIC_CLOUDS.indexOf(e) >= 0;
  }
  static buildRegionalAuthorityString(e, t, n) {
    let o = new b(e);
    o.validateAsUri();
    let i = o.getUrlComponents(),
      s = `${t}.${i.HostNameAndPort}`;
    this.isPublicCloudAuthority(i.HostNameAndPort) && (s = `${t}.${p.REGIONAL_AUTH_PUBLIC_CLOUD_SUFFIX}`);
    let a = b.constructAuthorityUriFromObject({
      ...o.getUrlComponents(),
      HostNameAndPort: s
    }).urlString;
    return n ? `${a}?${n}` : a;
  }
  static replaceWithRegionalInformation(e, t) {
    let n = {
      ...e
    };
    return n.authorization_endpoint = r.buildRegionalAuthorityString(n.authorization_endpoint, t), n.token_endpoint = r.buildRegionalAuthorityString(n.token_endpoint, t), n.end_session_endpoint && (n.end_session_endpoint = r.buildRegionalAuthorityString(n.end_session_endpoint, t)), n;
  }
  static transformCIAMAuthority(e) {
    let t = e,
      o = new b(e).getUrlComponents();
    if (o.PathSegments.length === 0 && o.HostNameAndPort.endsWith(p.CIAM_AUTH_URL)) {
      let i = o.HostNameAndPort.split(".")[0];
      t = `${t}${i}${p.AAD_TENANT_DOMAIN_SUFFIX}`;
    }
    return t;
  }
};
st.reservedTenantDomains = new Set(["{tenant}", "{tenantid}", xe.COMMON, xe.CONSUMERS, xe.ORGANIZATIONS]);
function pl(r) {
  let n = new b(r).getUrlComponents().PathSegments.slice(-1)[0]?.toLowerCase();
  switch (n) {
    case xe.COMMON:
    case xe.ORGANIZATIONS:
    case xe.CONSUMERS:
      return;
    default:
      return n;
  }
}
function Bo(r) {
  return r.endsWith(p.FORWARD_SLASH) ? r : `${r}${p.FORWARD_SLASH}`;
}
function pa(r) {
  let e = r.cloudDiscoveryMetadata,
    t;
  if (e) try {
    t = JSON.parse(e);
  } catch {
    throw N(tr);
  }
  return {
    canonicalAuthority: r.authority ? Bo(r.authority) : void 0,
    knownAuthorities: r.knownAuthorities,
    cloudDiscoveryMetadata: t
  };
}
async function ma(r, e, t, n, o, i, s) {
  s?.addQueueMeasurement(h.AuthorityFactoryCreateDiscoveredInstance, i);
  let a = st.transformCIAMAuthority(Bo(r)),
    c = new st(a, e, t, n, o, i, s);
  try {
    return await v(c.resolveEndpointsAsync.bind(c), h.AuthorityResolveEndpointsAsync, o, s, i)(), c;
  } catch {
    throw f(ge);
  }
}
var Ae = class r extends w {
  constructor(e, t, n, o, i) {
    super(e, t, n), this.name = "ServerError", this.errorNo = o, this.status = i, Object.setPrototypeOf(this, r.prototype);
  }
};
var Nn = class r {
  static generateThrottlingStorageKey(e) {
    return `${Ze.THROTTLING_PREFIX}.${JSON.stringify(e)}`;
  }
  static preProcess(e, t, n) {
    let o = r.generateThrottlingStorageKey(t),
      i = e.getThrottlingCache(o);
    if (i) {
      if (i.throttleTime < Date.now()) {
        e.removeItem(o, n);
        return;
      }
      throw new Ae(i.errorCodes?.join(" ") || p.EMPTY_STRING, i.errorMessage, i.subError);
    }
  }
  static postProcess(e, t, n, o) {
    if (r.checkResponseStatus(n) || r.checkResponseForRetryAfter(n)) {
      let i = {
        throttleTime: r.calculateThrottleTime(parseInt(n.headers[B.RETRY_AFTER])),
        error: n.body.error,
        errorCodes: n.body.error_codes,
        errorMessage: n.body.error_description,
        subError: n.body.suberror
      };
      e.setThrottlingCache(r.generateThrottlingStorageKey(t), i, o);
    }
  }
  static checkResponseStatus(e) {
    return e.status === 429 || e.status >= 500 && e.status < 600;
  }
  static checkResponseForRetryAfter(e) {
    return e.headers ? e.headers.hasOwnProperty(B.RETRY_AFTER) && (e.status < 200 || e.status >= 300) : !1;
  }
  static calculateThrottleTime(e) {
    let t = e <= 0 ? 0 : e,
      n = Date.now() / 1e3;
    return Math.floor(Math.min(n + (t || Ze.DEFAULT_THROTTLE_TIME_SECONDS), n + Ze.DEFAULT_MAX_THROTTLE_TIME_SECONDS) * 1e3);
  }
  static removeThrottle(e, t, n, o) {
    let i = {
        clientId: t,
        authority: n.authority,
        scopes: n.scopes,
        homeAccountIdentifier: o,
        claims: n.claims,
        authenticationScheme: n.authenticationScheme,
        resourceRequestMethod: n.resourceRequestMethod,
        resourceRequestUri: n.resourceRequestUri,
        shrClaims: n.shrClaims,
        sshKid: n.sshKid
      },
      s = this.generateThrottlingStorageKey(i);
    e.removeItem(s, n.correlationId);
  }
};
var Go = class r extends w {
  constructor(e, t, n) {
    super(e.errorCode, e.errorMessage, e.subError), Object.setPrototypeOf(this, r.prototype), this.name = "NetworkError", this.error = e, this.httpStatus = t, this.responseHeaders = n;
  }
};
var Pe = class {
  constructor(e, t) {
    this.config = cl(e), this.logger = new Ve(this.config.loggerOptions, Eo, Ar), this.cryptoUtils = this.config.cryptoInterface, this.cacheManager = this.config.storageInterface, this.networkClient = this.config.networkInterface, this.serverTelemetryManager = this.config.serverTelemetryManager, this.authority = this.config.authOptions.authority, this.performanceClient = t;
  }
  createTokenRequestHeaders(e) {
    let t = {};
    if (t[B.CONTENT_TYPE] = p.URL_FORM_CONTENT_TYPE, !this.config.systemOptions.preventCorsPreflight && e) switch (e.type) {
      case Ee.HOME_ACCOUNT_ID:
        try {
          let n = ot(e.credential);
          t[B.CCS_HEADER] = `Oid:${n.uid}@${n.utid}`;
        } catch (n) {
          this.logger.verbose("Could not parse home account ID for CCS Header: " + n);
        }
        break;
      case Ee.UPN:
        t[B.CCS_HEADER] = `UPN: ${e.credential}`;
        break;
    }
    return t;
  }
  async executePostToTokenEndpoint(e, t, n, o, i, s) {
    s && this.performanceClient?.addQueueMeasurement(s, i);
    let a = await this.sendPostRequest(o, e, {
      body: t,
      headers: n
    }, i);
    return this.config.serverTelemetryManager && a.status < 500 && a.status !== 429 && this.config.serverTelemetryManager.clearTelemetryCache(), a;
  }
  async sendPostRequest(e, t, n, o) {
    Nn.preProcess(this.cacheManager, e, o);
    let i;
    try {
      i = await v(this.networkClient.sendPostRequestAsync.bind(this.networkClient), h.NetworkClientSendPostRequestAsync, this.logger, this.performanceClient, o)(t, n);
      let s = i.headers || {};
      this.performanceClient?.addFields({
        refreshTokenSize: i.body.refresh_token?.length || 0,
        httpVerToken: s[B.X_MS_HTTP_VERSION] || "",
        requestId: s[B.X_MS_REQUEST_ID] || ""
      }, o);
    } catch (s) {
      if (s instanceof Go) {
        let a = s.responseHeaders;
        throw a && this.performanceClient?.addFields({
          httpVerToken: a[B.X_MS_HTTP_VERSION] || "",
          requestId: a[B.X_MS_REQUEST_ID] || "",
          contentTypeHeader: a[B.CONTENT_TYPE] || void 0,
          contentLengthHeader: a[B.CONTENT_LENGTH] || void 0,
          httpStatus: s.httpStatus
        }, o), s.error;
      }
      throw s instanceof w ? s : f(Ht);
    }
    return Nn.postProcess(this.cacheManager, e, i, o), i;
  }
  async updateAuthority(e, t) {
    this.performanceClient?.addQueueMeasurement(h.UpdateTokenEndpointAuthority, t);
    let n = `https://${e}/${this.authority.tenant}/`,
      o = await ma(n, this.networkClient, this.cacheManager, this.authority.options, this.logger, t, this.performanceClient);
    this.authority = o;
  }
  createTokenQueryParameters(e) {
    let t = new te(e.correlationId, this.performanceClient);
    return e.embeddedClientId && t.addBrokerParameters({
      brokerClientId: this.config.authOptions.clientId,
      brokerRedirectUri: this.config.authOptions.redirectUri
    }), e.tokenQueryParameters && t.addExtraQueryParameters(e.tokenQueryParameters), t.addCorrelationId(e.correlationId), t.createQueryString();
  }
};
var rr = "no_tokens_found",
  Vo = "native_account_unavailable",
  $o = "refresh_token_expired",
  ml = "interaction_required",
  fl = "consent_required",
  gl = "login_required",
  nr = "bad_token";
var El = [ml, fl, gl, nr],
  tg = ["message_only", "additional_action", "basic_action", "user_password_expired", "consent_required", "bad_token"],
  Ko = {
    [rr]: "No refresh token found in the cache. Please sign-in.",
    [Vo]: "The requested account is not available in the native broker. It may have been deleted or logged out. Please sign-in again using an interactive API.",
    [$o]: "Refresh token has expired.",
    [nr]: "Identity provider returned bad_token due to an expired or invalid refresh token. Please invoke an interactive API to resolve."
  },
  rg = {
    noTokensFoundError: {
      code: rr,
      desc: Ko[rr]
    },
    native_account_unavailable: {
      code: Vo,
      desc: Ko[Vo]
    },
    bad_token: {
      code: nr,
      desc: Ko[nr]
    }
  },
  Ke = class r extends w {
    constructor(e, t, n, o, i, s, a, c) {
      super(e, t, n), Object.setPrototypeOf(this, r.prototype), this.timestamp = o || p.EMPTY_STRING, this.traceId = i || p.EMPTY_STRING, this.correlationId = s || p.EMPTY_STRING, this.claims = a || p.EMPTY_STRING, this.name = "InteractionRequiredAuthError", this.errorNo = c;
    }
  };
function fa(r, e, t) {
  let n = !!r && El.indexOf(r) > -1,
    o = !!t && tg.indexOf(t) > -1,
    i = !!e && El.some(s => e.indexOf(s) > -1);
  return n || i || o;
}
function ga(r) {
  return new Ke(r, Ko[r]);
}
var zo = class r {
  static setRequestState(e, t, n) {
    let o = r.generateLibraryState(e, n);
    return t ? `${o}${p.RESOURCE_DELIM}${t}` : o;
  }
  static generateLibraryState(e, t) {
    if (!e) throw f(Tt);
    let n = {
      id: e.createNewGuid()
    };
    t && (n.meta = t);
    let o = JSON.stringify(n);
    return e.base64Encode(o);
  }
  static parseRequestState(e, t) {
    if (!e) throw f(Tt);
    if (!t) throw f(Fe);
    try {
      let n = t.split(p.RESOURCE_DELIM),
        o = n[0],
        i = n.length > 1 ? n.slice(1).join(p.RESOURCE_DELIM) : p.EMPTY_STRING,
        s = e.base64Decode(o),
        a = JSON.parse(s);
      return {
        userRequestState: i || p.EMPTY_STRING,
        libraryState: a
      };
    } catch {
      throw f(Fe);
    }
  }
};
var ng = {
    SW: "sw",
    UHW: "uhw"
  },
  at = class {
    constructor(e, t) {
      this.cryptoUtils = e, this.performanceClient = t;
    }
    async generateCnf(e, t) {
      this.performanceClient?.addQueueMeasurement(h.PopTokenGenerateCnf, e.correlationId);
      let n = await v(this.generateKid.bind(this), h.PopTokenGenerateCnf, t, this.performanceClient, e.correlationId)(e),
        o = this.cryptoUtils.base64UrlEncode(JSON.stringify(n));
      return {
        kid: n.kid,
        reqCnfString: o
      };
    }
    async generateKid(e) {
      return this.performanceClient?.addQueueMeasurement(h.PopTokenGenerateKid, e.correlationId), {
        kid: await this.cryptoUtils.getPublicKeyThumbprint(e),
        xms_ksl: ng.SW
      };
    }
    async signPopToken(e, t, n) {
      return this.signPayload(e, t, n);
    }
    async signPayload(e, t, n, o) {
      let {
          resourceRequestMethod: i,
          resourceRequestUri: s,
          shrClaims: a,
          shrNonce: c,
          shrOptions: l
        } = n,
        u = (s ? new b(s) : void 0)?.getUrlComponents();
      return this.cryptoUtils.signJwt({
        at: e,
        ts: we(),
        m: i?.toUpperCase(),
        u: u?.HostNameAndPort,
        nonce: c || this.cryptoUtils.createNewGuid(),
        p: u?.AbsolutePath,
        q: u?.QueryString ? [[], u.QueryString] : void 0,
        client_claims: a || void 0,
        ...o
      }, t, l, n.correlationId);
    }
  };
var ct = class {
  constructor(e, t) {
    this.cache = e, this.hasChanged = t;
  }
  get cacheHasChanged() {
    return this.hasChanged;
  }
  get tokenCache() {
    return this.cache;
  }
};
function og(r) {
  let e = "code=",
    t = r.error_uri?.lastIndexOf(e);
  return t && t >= 0 ? r.error_uri?.substring(t + e.length) : void 0;
}
var de = class r {
  constructor(e, t, n, o, i, s, a) {
    this.clientId = e, this.cacheStorage = t, this.cryptoObj = n, this.logger = o, this.serializableCache = i, this.persistencePlugin = s, this.performanceClient = a;
  }
  validateServerAuthorizationCodeResponse(e, t) {
    if (!e.state || !t) throw e.state ? f(At, "Cached State") : f(At, "Server State");
    let n, o;
    try {
      n = decodeURIComponent(e.state);
    } catch {
      throw f(Fe, e.state);
    }
    try {
      o = decodeURIComponent(t);
    } catch {
      throw f(Fe, e.state);
    }
    if (n !== o) throw f(Gt);
    if (e.error || e.error_description || e.suberror) {
      let i = og(e);
      throw fa(e.error, e.error_description, e.suberror) ? new Ke(e.error || "", e.error_description, e.suberror, e.timestamp || "", e.trace_id || "", e.correlation_id || "", e.claims || "", i) : new Ae(e.error || "", e.error_description, e.suberror, i);
    }
  }
  validateTokenResponse(e, t) {
    if (e.error || e.error_description || e.suberror) {
      let n = `Error(s): ${e.error_codes || p.NOT_AVAILABLE} - Timestamp: ${e.timestamp || p.NOT_AVAILABLE} - Description: ${e.error_description || p.NOT_AVAILABLE} - Correlation ID: ${e.correlation_id || p.NOT_AVAILABLE} - Trace ID: ${e.trace_id || p.NOT_AVAILABLE}`,
        o = e.error_codes?.length ? e.error_codes[0] : void 0,
        i = new Ae(e.error, n, e.suberror, o, e.status);
      if (t && e.status && e.status >= M.SERVER_ERROR_RANGE_START && e.status <= M.SERVER_ERROR_RANGE_END) {
        this.logger.warning(`executeTokenRequest:validateTokenResponse - AAD is currently unavailable and the access token is unable to be refreshed.
${i}`);
        return;
      } else if (t && e.status && e.status >= M.CLIENT_ERROR_RANGE_START && e.status <= M.CLIENT_ERROR_RANGE_END) {
        this.logger.warning(`executeTokenRequest:validateTokenResponse - AAD is currently available but is unable to refresh the access token.
${i}`);
        return;
      }
      throw fa(e.error, e.error_description, e.suberror) ? new Ke(e.error, e.error_description, e.suberror, e.timestamp || p.EMPTY_STRING, e.trace_id || p.EMPTY_STRING, e.correlation_id || p.EMPTY_STRING, e.claims || p.EMPTY_STRING, o) : i;
    }
  }
  async handleServerTokenResponse(e, t, n, o, i, s, a, c, l) {
    this.performanceClient?.addQueueMeasurement(h.HandleServerTokenResponse, e.correlation_id);
    let d;
    if (e.id_token) {
      if (d = St(e.id_token || p.EMPTY_STRING, this.cryptoObj.base64Decode), i && i.nonce && d.nonce !== i.nonce) throw f(Vt);
      if (o.maxAge || o.maxAge === 0) {
        let A = d.auth_time;
        if (!A) throw f(et);
        Ao(A, o.maxAge);
      }
    }
    this.homeAccountIdentifier = ee.generateHomeAccountId(e.client_info || p.EMPTY_STRING, t.authorityType, this.logger, this.cryptoObj, d);
    let u;
    i && i.state && (u = zo.parseRequestState(this.cryptoObj, i.state)), e.key_id = e.key_id || o.sshKid || void 0;
    let g = this.generateCacheRecord(e, t, n, o, d, s, i),
      m;
    try {
      if (this.persistencePlugin && this.serializableCache && (this.logger.verbose("Persistence enabled, calling beforeCacheAccess"), m = new ct(this.serializableCache, !0), await this.persistencePlugin.beforeCacheAccess(m)), a && !c && g.account) {
        let A = g.account.generateAccountKey();
        if (!this.cacheStorage.getAccount(A, o.correlationId, this.logger)) return this.logger.warning("Account used to refresh tokens not in persistence, refreshed tokens will not be stored in the cache"), await r.generateAuthenticationResult(this.cryptoObj, t, g, !1, o, d, u, void 0, l);
      }
      await this.cacheStorage.saveCacheRecord(g, o.correlationId, o.storeInCache);
    } finally {
      this.persistencePlugin && this.serializableCache && m && (this.logger.verbose("Persistence enabled, calling afterCacheAccess"), await this.persistencePlugin.afterCacheAccess(m));
    }
    return r.generateAuthenticationResult(this.cryptoObj, t, g, !1, o, d, u, e, l);
  }
  generateCacheRecord(e, t, n, o, i, s, a) {
    let c = t.getPreferredCache();
    if (!c) throw f(rt);
    let l = bo(i),
      d,
      u;
    e.id_token && i && (d = Ss(this.homeAccountIdentifier, c, e.id_token, this.clientId, l || ""), u = Al(this.cacheStorage, t, this.homeAccountIdentifier, this.cryptoObj.base64Decode, o.correlationId, i, e.client_info, c, l, a, void 0, this.logger));
    let g = null;
    if (e.access_token) {
      let C = e.scope ? ke.fromString(e.scope) : new ke(o.scopes || []),
        U = (typeof e.expires_in == "string" ? parseInt(e.expires_in, 10) : e.expires_in) || 0,
        ce = (typeof e.ext_expires_in == "string" ? parseInt(e.ext_expires_in, 10) : e.ext_expires_in) || 0,
        F = (typeof e.refresh_in == "string" ? parseInt(e.refresh_in, 10) : e.refresh_in) || void 0,
        j = n + U,
        Q = j + ce,
        Qe = F && F > 0 ? n + F : void 0;
      g = Is(this.homeAccountIdentifier, c, e.access_token, this.clientId, l || t.tenant || "", C.printScopes(), j, Q, this.cryptoObj.base64Decode, Qe, e.token_type, s, e.key_id, o.claims, o.requestedClaimsHash);
    }
    let m = null;
    if (e.refresh_token) {
      let C;
      if (e.refresh_token_expires_in) {
        let U = typeof e.refresh_token_expires_in == "string" ? parseInt(e.refresh_token_expires_in, 10) : e.refresh_token_expires_in;
        C = n + U;
      }
      m = _s(this.homeAccountIdentifier, c, e.refresh_token, this.clientId, e.foci, s, C);
    }
    let A = null;
    return e.foci && (A = {
      clientId: this.clientId,
      environment: c,
      familyId: e.foci
    }), {
      account: u,
      idToken: d,
      accessToken: g,
      refreshToken: m,
      appMetadata: A
    };
  }
  static async generateAuthenticationResult(e, t, n, o, i, s, a, c, l) {
    let d = p.EMPTY_STRING,
      u = [],
      g = null,
      m,
      A,
      C = p.EMPTY_STRING;
    if (n.accessToken) {
      if (n.accessToken.tokenType === O.POP && !i.popKid) {
        let j = new at(e),
          {
            secret: Q,
            keyId: Qe
          } = n.accessToken;
        if (!Qe) throw f(Zt);
        d = await j.signPopToken(Q, Qe, i);
      } else d = n.accessToken.secret;
      u = ke.fromString(n.accessToken.target).asArray(), g = new Date(Number(n.accessToken.expiresOn) * 1e3), m = new Date(Number(n.accessToken.extendedExpiresOn) * 1e3), n.accessToken.refreshOn && (A = new Date(Number(n.accessToken.refreshOn) * 1e3));
    }
    n.appMetadata && (C = n.appMetadata.familyId === ft ? ft : "");
    let U = s?.oid || s?.sub || "",
      ce = s?.tid || "";
    c?.spa_accountid && n.account && (n.account.nativeAccountId = c?.spa_accountid);
    let F = n.account ? Oo(n.account.getAccountInfo(), void 0, s, n.idToken?.secret) : null;
    return {
      authority: t.canonicalAuthority,
      uniqueId: U,
      tenantId: ce,
      scopes: u,
      account: F,
      idToken: n?.idToken?.secret || "",
      idTokenClaims: s || {},
      accessToken: d,
      fromCache: o,
      expiresOn: g,
      extExpiresOn: m,
      refreshOn: A,
      correlationId: i.correlationId,
      requestId: l || p.EMPTY_STRING,
      familyId: C,
      tokenType: n.accessToken?.tokenType || p.EMPTY_STRING,
      state: a ? a.userRequestState : p.EMPTY_STRING,
      cloudGraphHostName: n.account?.cloudGraphHostName || p.EMPTY_STRING,
      msGraphHost: n.account?.msGraphHost || p.EMPTY_STRING,
      code: c?.spa_code,
      fromNativeBroker: !1
    };
  }
};