var init_auth = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/auth.js"() {
    init_v4();
    SafeUrlSchema = url().superRefine((val, ctx) => {
      if (!URL.canParse(val)) {
        ctx.addIssue({
          code: ZodIssueCode2.custom,
          message: "URL must be parseable",
          fatal: true
        });
        return NEVER2;
      }
    }).refine(url2 => {
      const u2 = new URL(url2);
      return u2.protocol !== "javascript:" && u2.protocol !== "data:" && u2.protocol !== "vbscript:";
    }, {
      message: "URL cannot use javascript:, data:, or vbscript: scheme"
    });
    OAuthProtectedResourceMetadataSchema = looseObject({
      resource: string2().url(),
      authorization_servers: array(SafeUrlSchema).optional(),
      jwks_uri: string2().url().optional(),
      scopes_supported: array(string2()).optional(),
      bearer_methods_supported: array(string2()).optional(),
      resource_signing_alg_values_supported: array(string2()).optional(),
      resource_name: string2().optional(),
      resource_documentation: string2().optional(),
      resource_policy_uri: string2().url().optional(),
      resource_tos_uri: string2().url().optional(),
      tls_client_certificate_bound_access_tokens: boolean2().optional(),
      authorization_details_types_supported: array(string2()).optional(),
      dpop_signing_alg_values_supported: array(string2()).optional(),
      dpop_bound_access_tokens_required: boolean2().optional()
    });
    OAuthMetadataSchema = looseObject({
      issuer: string2(),
      authorization_endpoint: SafeUrlSchema,
      token_endpoint: SafeUrlSchema,
      registration_endpoint: SafeUrlSchema.optional(),
      scopes_supported: array(string2()).optional(),
      response_types_supported: array(string2()),
      response_modes_supported: array(string2()).optional(),
      grant_types_supported: array(string2()).optional(),
      token_endpoint_auth_methods_supported: array(string2()).optional(),
      token_endpoint_auth_signing_alg_values_supported: array(string2()).optional(),
      service_documentation: SafeUrlSchema.optional(),
      revocation_endpoint: SafeUrlSchema.optional(),
      revocation_endpoint_auth_methods_supported: array(string2()).optional(),
      revocation_endpoint_auth_signing_alg_values_supported: array(string2()).optional(),
      introspection_endpoint: string2().optional(),
      introspection_endpoint_auth_methods_supported: array(string2()).optional(),
      introspection_endpoint_auth_signing_alg_values_supported: array(string2()).optional(),
      code_challenge_methods_supported: array(string2()).optional(),
      client_id_metadata_document_supported: boolean2().optional()
    });
    OpenIdProviderMetadataSchema = looseObject({
      issuer: string2(),
      authorization_endpoint: SafeUrlSchema,
      token_endpoint: SafeUrlSchema,
      userinfo_endpoint: SafeUrlSchema.optional(),
      jwks_uri: SafeUrlSchema,
      registration_endpoint: SafeUrlSchema.optional(),
      scopes_supported: array(string2()).optional(),
      response_types_supported: array(string2()),
      response_modes_supported: array(string2()).optional(),
      grant_types_supported: array(string2()).optional(),
      acr_values_supported: array(string2()).optional(),
      subject_types_supported: array(string2()),
      id_token_signing_alg_values_supported: array(string2()),
      id_token_encryption_alg_values_supported: array(string2()).optional(),
      id_token_encryption_enc_values_supported: array(string2()).optional(),
      userinfo_signing_alg_values_supported: array(string2()).optional(),
      userinfo_encryption_alg_values_supported: array(string2()).optional(),
      userinfo_encryption_enc_values_supported: array(string2()).optional(),
      request_object_signing_alg_values_supported: array(string2()).optional(),
      request_object_encryption_alg_values_supported: array(string2()).optional(),
      request_object_encryption_enc_values_supported: array(string2()).optional(),
      token_endpoint_auth_methods_supported: array(string2()).optional(),
      token_endpoint_auth_signing_alg_values_supported: array(string2()).optional(),
      display_values_supported: array(string2()).optional(),
      claim_types_supported: array(string2()).optional(),
      claims_supported: array(string2()).optional(),
      service_documentation: string2().optional(),
      claims_locales_supported: array(string2()).optional(),
      ui_locales_supported: array(string2()).optional(),
      claims_parameter_supported: boolean2().optional(),
      request_parameter_supported: boolean2().optional(),
      request_uri_parameter_supported: boolean2().optional(),
      require_request_uri_registration: boolean2().optional(),
      op_policy_uri: SafeUrlSchema.optional(),
      op_tos_uri: SafeUrlSchema.optional(),
      client_id_metadata_document_supported: boolean2().optional()
    });
    OpenIdProviderDiscoveryMetadataSchema = object2({
      ...OpenIdProviderMetadataSchema.shape,
      ...OAuthMetadataSchema.pick({
        code_challenge_methods_supported: true
      }).shape
    });
    OAuthTokensSchema = object2({
      access_token: string2(),
      id_token: string2().optional(),
      token_type: string2(),
      expires_in: coerce_exports.number().optional(),
      scope: string2().optional(),
      refresh_token: string2().optional()
    }).strip();
    OAuthErrorResponseSchema = object2({
      error: string2(),
      error_description: string2().optional(),
      error_uri: string2().optional()
    });
    OptionalSafeUrlSchema = SafeUrlSchema.optional().or(literal("").transform(() => void 0));
    OAuthClientMetadataSchema = object2({
      redirect_uris: array(SafeUrlSchema),
      token_endpoint_auth_method: string2().optional(),
      grant_types: array(string2()).optional(),
      response_types: array(string2()).optional(),
      client_name: string2().optional(),
      client_uri: SafeUrlSchema.optional(),
      logo_uri: OptionalSafeUrlSchema,
      scope: string2().optional(),
      contacts: array(string2()).optional(),
      tos_uri: OptionalSafeUrlSchema,
      policy_uri: string2().optional(),
      jwks_uri: SafeUrlSchema.optional(),
      jwks: any().optional(),
      software_id: string2().optional(),
      software_version: string2().optional(),
      software_statement: string2().optional()
    }).strip();
    OAuthClientInformationSchema = object2({
      client_id: string2(),
      client_secret: string2().optional(),
      client_id_issued_at: number2().optional(),
      client_secret_expires_at: number2().optional()
    }).strip();
    OAuthClientInformationFullSchema = OAuthClientMetadataSchema.merge(OAuthClientInformationSchema);
    OAuthClientRegistrationErrorSchema = object2({
      error: string2(),
      error_description: string2().optional()
    }).strip();
    OAuthTokenRevocationRequestSchema = object2({
      token: string2(),
      token_type_hint: string2().optional()
    }).strip();
  }
});
function resourceUrlFromServerUrl(url2) {
  const resourceURL = typeof url2 === "string" ? new URL(url2) : new URL(url2.href);
  resourceURL.hash = "";
  return resourceURL;
}
function checkResourceAllowed({
  requestedResource,
  configuredResource
}) {
  const requested = typeof requestedResource === "string" ? new URL(requestedResource) : new URL(requestedResource.href);
  const configured = typeof configuredResource === "string" ? new URL(configuredResource) : new URL(configuredResource.href);
  if (requested.origin !== configured.origin) {
    return false;
  }
  if (requested.pathname.length < configured.pathname.length) {
    return false;
  }
  const requestedPath = requested.pathname.endsWith("/") ? requested.pathname : requested.pathname + "/";
  const configuredPath2 = configured.pathname.endsWith("/") ? configured.pathname : configured.pathname + "/";
  return requestedPath.startsWith(configuredPath2);
}
var init_auth_utils = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/shared/auth-utils.js"() {}
});
var OAuthError, InvalidRequestError, InvalidClientError, InvalidGrantError, UnauthorizedClientError, UnsupportedGrantTypeError, InvalidScopeError, AccessDeniedError, ServerError, TemporarilyUnavailableError, UnsupportedResponseTypeError, UnsupportedTokenTypeError, InvalidTokenError, MethodNotAllowedError, TooManyRequestsError, InvalidClientMetadataError, InsufficientScopeError, InvalidTargetError, OAUTH_ERRORS;
var init_errors7 = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/server/auth/errors.js"() {
    OAuthError = class extends Error {
      constructor(message, errorUri) {
        super(message);
        this.errorUri = errorUri;
        this.name = this.constructor.name;
      }
      toResponseObject() {
        const response = {
          error: this.errorCode,
          error_description: this.message
        };
        if (this.errorUri) {
          response.error_uri = this.errorUri;
        }
        return response;
      }
      get errorCode() {
        return this.constructor.errorCode;
      }
    };
    InvalidRequestError = class extends OAuthError {};
    InvalidRequestError.errorCode = "invalid_request";
    InvalidClientError = class extends OAuthError {};
    InvalidClientError.errorCode = "invalid_client";
    InvalidGrantError = class extends OAuthError {};
    InvalidGrantError.errorCode = "invalid_grant";
    UnauthorizedClientError = class extends OAuthError {};
    UnauthorizedClientError.errorCode = "unauthorized_client";
    UnsupportedGrantTypeError = class extends OAuthError {};
    UnsupportedGrantTypeError.errorCode = "unsupported_grant_type";
    InvalidScopeError = class extends OAuthError {};
    InvalidScopeError.errorCode = "invalid_scope";
    AccessDeniedError = class extends OAuthError {};
    AccessDeniedError.errorCode = "access_denied";
    ServerError = class extends OAuthError {};
    ServerError.errorCode = "server_error";
    TemporarilyUnavailableError = class extends OAuthError {};
    TemporarilyUnavailableError.errorCode = "temporarily_unavailable";
    UnsupportedResponseTypeError = class extends OAuthError {};
    UnsupportedResponseTypeError.errorCode = "unsupported_response_type";
    UnsupportedTokenTypeError = class extends OAuthError {};
    UnsupportedTokenTypeError.errorCode = "unsupported_token_type";
    InvalidTokenError = class extends OAuthError {};
    InvalidTokenError.errorCode = "invalid_token";
    MethodNotAllowedError = class extends OAuthError {};
    MethodNotAllowedError.errorCode = "method_not_allowed";
    TooManyRequestsError = class extends OAuthError {};
    TooManyRequestsError.errorCode = "too_many_requests";
    InvalidClientMetadataError = class extends OAuthError {};
    InvalidClientMetadataError.errorCode = "invalid_client_metadata";
    InsufficientScopeError = class extends OAuthError {};
    InsufficientScopeError.errorCode = "insufficient_scope";
    InvalidTargetError = class extends OAuthError {};
    InvalidTargetError.errorCode = "invalid_target";
    OAUTH_ERRORS = {
      [InvalidRequestError.errorCode]: InvalidRequestError,
      [InvalidClientError.errorCode]: InvalidClientError,
      [InvalidGrantError.errorCode]: InvalidGrantError,
      [UnauthorizedClientError.errorCode]: UnauthorizedClientError,
      [UnsupportedGrantTypeError.errorCode]: UnsupportedGrantTypeError,
      [InvalidScopeError.errorCode]: InvalidScopeError,
      [AccessDeniedError.errorCode]: AccessDeniedError,
      [ServerError.errorCode]: ServerError,
      [TemporarilyUnavailableError.errorCode]: TemporarilyUnavailableError,
      [UnsupportedResponseTypeError.errorCode]: UnsupportedResponseTypeError,
      [UnsupportedTokenTypeError.errorCode]: UnsupportedTokenTypeError,
      [InvalidTokenError.errorCode]: InvalidTokenError,
      [MethodNotAllowedError.errorCode]: MethodNotAllowedError,
      [TooManyRequestsError.errorCode]: TooManyRequestsError,
      [InvalidClientMetadataError.errorCode]: InvalidClientMetadataError,
      [InsufficientScopeError.errorCode]: InsufficientScopeError,
      [InvalidTargetError.errorCode]: InvalidTargetError
    };
  }
});
function __cursorIsRetryableOAuthRefreshError(error3, provider) {
  return provider?.isRetryableOAuthRefreshError?.(error3) === true;
}
function __cursorSelectAuthorizationScope(challengeScope, resourceMetadata, clientMetadataScope, authServerMetadata) {
  const supported2 = resourceMetadata?.scopes_supported;
  const selected = challengeScope || supported2?.join(" ") || clientMetadataScope;
  if (!selected || ![supported2, authServerMetadata?.scopes_supported].some(list2 => Array.isArray(list2) && list2.includes(__CURSOR_OFFLINE_ACCESS_SCOPE))) {
    return selected;
  }
  const requested = selected.split(/\s+/).filter(entry => entry.length > 0);
  if (requested.includes(__CURSOR_OFFLINE_ACCESS_SCOPE)) {
    return selected;
  }
  return [...requested, __CURSOR_OFFLINE_ACCESS_SCOPE].join(" ");
}
function __cursorIsRedirectRejection(error3) {
  if (!(error3 instanceof OAuthError) || /^HTTP 5\d\d:/.test(error3.message)) {
    return false;
  }
  return error3.errorCode === "invalid_redirect_uri" || /redirect/i.test(error3.message);
}
async function __cursorRegisterClientWithRedirectFallback(provider, authorizationServerUrl, {
  metadata,
  clientMetadata,
  fetchFn
}) {
  await provider.prepareForClientRegistration?.();
  const activeRedirectUri = String(provider.redirectUrl);
  const requested = clientMetadata.redirect_uris ?? [];
  const full = requested.includes(activeRedirectUri) ? [...requested] : [...requested, activeRedirectUri];
  const attempts = full.length > 1 ? [full, [activeRedirectUri]] : [full];
  let lastError;
  for (const redirect_uris of attempts) {
    try {
      const registered = await registerClient(authorizationServerUrl, {
        metadata,
        clientMetadata: {
          ...clientMetadata,
          redirect_uris
        },
        fetchFn
      });
      return registered.redirect_uris?.length ? registered : {
        ...registered,
        redirect_uris
      };
    } catch (error3) {
      if (!__cursorIsRedirectRejection(error3)) {
        throw error3;
      }
      lastError = error3;
    }
  }
  throw lastError;
}
function isClientAuthMethod(method) {
  return ["client_secret_basic", "client_secret_post", "none"].includes(method);
}
function selectClientAuthMethod(clientInformation, supportedMethods) {
  const hasClientSecret = clientInformation.client_secret !== void 0;
  if (supportedMethods.length === 0) {
    return hasClientSecret ? "client_secret_post" : "none";
  }
  if ("token_endpoint_auth_method" in clientInformation && clientInformation.token_endpoint_auth_method && isClientAuthMethod(clientInformation.token_endpoint_auth_method) && supportedMethods.includes(clientInformation.token_endpoint_auth_method)) {
    return clientInformation.token_endpoint_auth_method;
  }
  if (hasClientSecret && supportedMethods.includes("client_secret_basic")) {
    return "client_secret_basic";
  }
  if (hasClientSecret && supportedMethods.includes("client_secret_post")) {
    return "client_secret_post";
  }
  if (supportedMethods.includes("none")) {
    return "none";
  }
  return hasClientSecret ? "client_secret_post" : "none";
}
function applyClientAuthentication(method, clientInformation, headers, params) {
  const {
    client_id,
    client_secret
  } = clientInformation;
  switch (method) {
    case "client_secret_basic":
      applyBasicAuth(client_id, client_secret, headers);
      return;
    case "client_secret_post":
      applyPostAuth(client_id, client_secret, params);
      return;
    case "none":
      applyPublicAuth(client_id, params);
      return;
    default:
      throw new Error(`Unsupported client authentication method: ${method}`);
  }
}
function applyBasicAuth(clientId, clientSecret, headers) {
  if (!clientSecret) {
    throw new Error("client_secret_basic authentication requires a client_secret");
  }
  const credentials = btoa(`${clientId}:${clientSecret}`);
  headers.set("Authorization", `Basic ${credentials}`);
}
function applyPostAuth(clientId, clientSecret, params) {
  params.set("client_id", clientId);
  if (clientSecret) {
    params.set("client_secret", clientSecret);
  }
}
function applyPublicAuth(clientId, params) {
  params.set("client_id", clientId);
}
async function parseErrorResponse(input) {
  const statusCode = input instanceof Response ? input.status : void 0;
  const body = input instanceof Response ? await input.text() : input;
  try {
    const result = OAuthErrorResponseSchema.parse(JSON.parse(body));
    const {
      error: error3,
      error_description,
      error_uri
    } = result;
    const errorClass = OAUTH_ERRORS[error3] || ServerError;
    return new errorClass(error_description || "", error_uri);
  } catch (error3) {
    const errorMessage4 = `${statusCode ? `HTTP ${statusCode}: ` : ""}Invalid OAuth error response: ${error3}. Raw body: ${body}`;
    return new ServerError(errorMessage4);
  }
}
async function auth(provider, options2) {
  try {
    return await authInternal(provider, options2);
  } catch (error3) {
    if (error3 instanceof Error && error3.name === "OAuthRefreshTransientError") {
      throw error3;
    }
    if (error3 instanceof InvalidClientError || error3 instanceof UnauthorizedClientError) {
      await provider.invalidateCredentials?.("all");
      return await authInternal(provider, options2);
    } else if (error3 instanceof InvalidGrantError) {
      await provider.invalidateCredentials?.("tokens");
      return await authInternal(provider, options2);
    }
    throw error3;
  }
}
async function authInternal(provider, {
  serverUrl,
  authorizationCode,
  scope,
  resourceMetadataUrl,
  fetchFn
}) {
  const oauthFetchFn = provider.getOAuthHttpFetch?.();
  const tokenFetchFn = oauthFetchFn ?? fetchFn;
  let resourceMetadata;
  let authorizationServerUrl;
  try {
    resourceMetadata = await discoverOAuthProtectedResourceMetadata(serverUrl, {
      resourceMetadataUrl
    }, fetchFn);
    if (resourceMetadata.authorization_servers && resourceMetadata.authorization_servers.length > 0) {
      authorizationServerUrl = resourceMetadata.authorization_servers[0];
    }
  } catch {}
  if (!authorizationServerUrl) {
    authorizationServerUrl = new URL("/", serverUrl);
  }
  const resource = await selectResourceURL(serverUrl, provider, resourceMetadata);
  const metadata = await discoverAuthorizationServerMetadata(authorizationServerUrl, {
    fetchFn
  });
  const resolvedScope = __cursorSelectAuthorizationScope(scope, resourceMetadata, provider.clientMetadata.scope, metadata);
  let clientInformation = await Promise.resolve(provider.clientInformation());
  if (!clientInformation) {
    if (authorizationCode !== void 0) {
      throw new Error("Existing OAuth client information is required when exchanging an authorization code");
    }
    const supportsUrlBasedClientId = metadata?.client_id_metadata_document_supported === true;
    const clientMetadataUrl = provider.clientMetadataUrl;
    if (clientMetadataUrl && !isHttpsUrl(clientMetadataUrl)) {
      throw new InvalidClientMetadataError(`clientMetadataUrl must be a valid HTTPS URL with a non-root pathname, got: ${clientMetadataUrl}`);
    }
    const shouldUseUrlBasedClientId = supportsUrlBasedClientId && clientMetadataUrl;
    if (shouldUseUrlBasedClientId) {
      clientInformation = {
        client_id: clientMetadataUrl
      };
      await provider.saveClientInformation?.(clientInformation);
    } else {
      if (!provider.saveClientInformation) {
        throw new Error("OAuth client information must be saveable for dynamic registration");
      }
      const fullInformation = await __cursorRegisterClientWithRedirectFallback(provider, authorizationServerUrl, {
        metadata,
        clientMetadata: resolvedScope !== void 0 ? {
          ...provider.clientMetadata,
          scope: resolvedScope
        } : provider.clientMetadata,
        fetchFn: tokenFetchFn
      });
      await provider.saveClientInformation(fullInformation);
      clientInformation = fullInformation;
    }
  }
  const nonInteractiveFlow = !provider.redirectUrl;
  if (authorizationCode !== void 0 || nonInteractiveFlow) {
    const tokens2 = await fetchToken(provider, authorizationServerUrl, {
      metadata,
      resource,
      authorizationCode,
      fetchFn: tokenFetchFn
    });
    await provider.saveTokens(tokens2);
    return "AUTHORIZED";
  }
  const tokens = await provider.tokens();
  if (tokens?.refresh_token) {
    try {
      await provider.prepareForRefresh?.();
      const newTokens = await refreshAuthorization(authorizationServerUrl, {
        metadata,
        clientInformation,
        refreshToken: tokens.refresh_token,
        resource,
        addClientAuthentication: provider.addClientAuthentication,
        fetchFn: tokenFetchFn
      });
      await provider.saveTokens(newTokens);
      return "AUTHORIZED";
    } catch (error3) {
      if (error3 && error3.name === "SiblingAlreadyRefreshedError") {
        throw error3;
      }
      const __isOAuthError = error3 instanceof OAuthError;
      const __isServerError = error3 instanceof ServerError;
      const __isRetryable = __cursorIsRetryableOAuthRefreshError(error3, provider);
      const __isDefiniteOAuthFailure = __isOAuthError && !__isServerError && !(error3 instanceof TemporarilyUnavailableError);
      const __willRethrow = __isDefiniteOAuthFailure || __isRetryable;
      provider.logRefreshCatchBranch?.({
        errorIsOAuthError: __isOAuthError,
        errorIsServerError: __isServerError,
        errorIsRetryable: __isRetryable,
        willFallThrough: !__willRethrow,
        willRethrow: __willRethrow,
        errorName: error3 instanceof Error ? error3.name : typeof error3,
        errorMessage: error3 instanceof Error ? error3.message : String(error3),
        underlyingError: error3
      });
      await provider.releaseRefreshLeaseOnError?.(error3);
      if (error3 instanceof OAuthError && !(error3 instanceof ServerError) && !(error3 instanceof TemporarilyUnavailableError)) {
        throw error3;
      }
      if (__cursorIsRetryableOAuthRefreshError(error3, provider)) {
        const wrapped = new Error(error3 instanceof Error ? error3.message : String(error3));
        wrapped.name = "OAuthRefreshTransientError";
        if (error3 instanceof Error && error3.stack) {
          wrapped.stack = error3.stack;
        }
        throw wrapped;
      }
      if (!(error3 instanceof OAuthError) || error3 instanceof ServerError) {} else {
        throw error3;
      }
    }
  }
  const state = provider.state ? await provider.state() : void 0;
  const {
    authorizationUrl,
    codeVerifier
  } = await startAuthorization(authorizationServerUrl, {
    metadata,
    clientInformation,
    state,
    redirectUrl: provider.redirectUrl,
    scope: resolvedScope,
    resource
  });
  await provider.saveCodeVerifier(codeVerifier);
  await provider.redirectToAuthorization(authorizationUrl);
  return "REDIRECT";
}
function isHttpsUrl(value) {
  if (!value) return false;
  try {
    const url2 = new URL(value);
    return url2.protocol === "https:" && url2.pathname !== "/";
  } catch {
    return false;
  }
}
async function selectResourceURL(serverUrl, provider, resourceMetadata) {
  const defaultResource = resourceUrlFromServerUrl(serverUrl);
  if (provider.validateResourceURL) {
    return await provider.validateResourceURL(defaultResource, resourceMetadata?.resource);
  }
  if (!resourceMetadata) {
    return void 0;
  }
  if (!checkResourceAllowed({
    requestedResource: defaultResource,
    configuredResource: resourceMetadata.resource
  })) {
    throw new Error(`Protected resource ${resourceMetadata.resource} does not match expected ${defaultResource} (or origin)`);
  }
  return new URL(resourceMetadata.resource);
}
function extractWWWAuthenticateParams(res) {
  const authenticateHeader = res.headers.get("WWW-Authenticate");
  if (!authenticateHeader) {
    return {};
  }
  const [type2, scheme] = authenticateHeader.split(" ");
  if (type2.toLowerCase() !== "bearer" || !scheme) {
    return {};
  }
  const resourceMetadataMatch = extractFieldFromWwwAuth(res, "resource_metadata") || void 0;
  let resourceMetadataUrl;
  if (resourceMetadataMatch) {
    try {
      resourceMetadataUrl = new URL(resourceMetadataMatch);
    } catch {}
  }
  const scope = extractFieldFromWwwAuth(res, "scope") || void 0;
  const error3 = extractFieldFromWwwAuth(res, "error") || void 0;
  return {
    resourceMetadataUrl,
    scope,
    error: error3
  };
}
function extractFieldFromWwwAuth(response, fieldName) {
  const wwwAuthHeader = response.headers.get("WWW-Authenticate");
  if (!wwwAuthHeader) {
    return null;
  }
  const pattern = new RegExp(`${fieldName}=(?:"([^"]+)"|([^\\s,]+))`);
  const match2 = wwwAuthHeader.match(pattern);
  if (match2) {
    return match2[1] || match2[2];
  }
  return null;
}
async function discoverOAuthProtectedResourceMetadata(serverUrl, opts, fetchFn = fetch) {
  const response = await discoverMetadataWithFallback(serverUrl, "oauth-protected-resource", fetchFn, {
    protocolVersion: opts?.protocolVersion,
    metadataUrl: opts?.resourceMetadataUrl
  });
  if (!response || response.status === 404) {
    await response?.body?.cancel();
    throw new Error(`Resource server does not implement OAuth 2.0 Protected Resource Metadata.`);
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`HTTP ${response.status} trying to load well-known OAuth protected resource metadata.`);
  }
  return OAuthProtectedResourceMetadataSchema.parse(await response.json());
}
async function fetchWithCorsRetry(url2, headers, fetchFn = fetch) {
  try {
    return await fetchFn(url2, {
      headers
    });
  } catch (error3) {
    if (error3 instanceof TypeError) {
      if (headers) {
        return fetchWithCorsRetry(url2, void 0, fetchFn);
      } else {
        return void 0;
      }
    }
    throw error3;
  }
}
function buildWellKnownPath(wellKnownPrefix, pathname = "", options2 = {}) {
  if (pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  return options2.prependPathname ? `${pathname}/.well-known/${wellKnownPrefix}` : `/.well-known/${wellKnownPrefix}${pathname}`;
}
async function tryMetadataDiscovery(url2, protocolVersion2, fetchFn = fetch) {
  const headers = {
    "MCP-Protocol-Version": protocolVersion2
  };
  return await fetchWithCorsRetry(url2, headers, fetchFn);
}
function shouldAttemptFallback(response, pathname) {
  return !response || response.status >= 400 && response.status < 500 && pathname !== "/";
}
async function discoverMetadataWithFallback(serverUrl, wellKnownType, fetchFn, opts) {
  const issuer = new URL(serverUrl);
  const protocolVersion2 = opts?.protocolVersion ?? LATEST_PROTOCOL_VERSION;
  let url2;
  if (opts?.metadataUrl) {
    url2 = new URL(opts.metadataUrl);
  } else {
    const wellKnownPath = buildWellKnownPath(wellKnownType, issuer.pathname);
    url2 = new URL(wellKnownPath, opts?.metadataServerUrl ?? issuer);
    url2.search = issuer.search;
  }
  let response = await tryMetadataDiscovery(url2, protocolVersion2, fetchFn);
  if (!opts?.metadataUrl && shouldAttemptFallback(response, issuer.pathname)) {
    const rootUrl = new URL(`/.well-known/${wellKnownType}`, issuer);
    response = await tryMetadataDiscovery(rootUrl, protocolVersion2, fetchFn);
  }
  return response;
}
function buildDiscoveryUrls(authorizationServerUrl) {
  const url2 = typeof authorizationServerUrl === "string" ? new URL(authorizationServerUrl) : authorizationServerUrl;
  const hasPath = url2.pathname !== "/";
  const urlsToTry = [];
  if (!hasPath) {
    urlsToTry.push({
      url: new URL("/.well-known/oauth-authorization-server", url2.origin),
      type: "oauth"
    });
    urlsToTry.push({
      url: new URL(`/.well-known/openid-configuration`, url2.origin),
      type: "oidc"
    });
    return urlsToTry;
  }
  let pathname = url2.pathname;
  if (pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  urlsToTry.push({
    url: new URL(`/.well-known/oauth-authorization-server${pathname}`, url2.origin),
    type: "oauth"
  });
  urlsToTry.push({
    url: new URL(`/.well-known/openid-configuration${pathname}`, url2.origin),
    type: "oidc"
  });
  urlsToTry.push({
    url: new URL(`${pathname}/.well-known/openid-configuration`, url2.origin),
    type: "oidc"
  });
  return urlsToTry;
}
async function discoverAuthorizationServerMetadata(authorizationServerUrl, {
  fetchFn = fetch,
  protocolVersion: protocolVersion2 = LATEST_PROTOCOL_VERSION
} = {}) {
  const headers = {
    "MCP-Protocol-Version": protocolVersion2,
    Accept: "application/json"
  };
  const urlsToTry = buildDiscoveryUrls(authorizationServerUrl);
  for (const {
    url: endpointUrl,
    type: type2
  } of urlsToTry) {
    const response = await fetchWithCorsRetry(endpointUrl, headers, fetchFn);
    if (!response) {
      continue;
    }
    if (!response.ok) {
      await response.body?.cancel();
      if (response.status >= 400 && response.status < 500) {
        continue;
      }
      throw new Error(`HTTP ${response.status} trying to load ${type2 === "oauth" ? "OAuth" : "OpenID provider"} metadata from ${endpointUrl}`);
    }
    if (type2 === "oauth") {
      return OAuthMetadataSchema.parse(await response.json());
    } else {
      return OpenIdProviderDiscoveryMetadataSchema.parse(await response.json());
    }
  }
  return void 0;
}
async function startAuthorization(authorizationServerUrl, {
  metadata,
  clientInformation,
  redirectUrl,
  scope,
  state,
  resource
}) {
  let authorizationUrl;
  if (metadata) {
    authorizationUrl = new URL(metadata.authorization_endpoint);
    if (!metadata.response_types_supported.includes(AUTHORIZATION_CODE_RESPONSE_TYPE)) {
      throw new Error(`Incompatible auth server: does not support response type ${AUTHORIZATION_CODE_RESPONSE_TYPE}`);
    }
    if (metadata.code_challenge_methods_supported && !metadata.code_challenge_methods_supported.includes(AUTHORIZATION_CODE_CHALLENGE_METHOD)) {
      throw new Error(`Incompatible auth server: does not support code challenge method ${AUTHORIZATION_CODE_CHALLENGE_METHOD}`);
    }
  } else {
    authorizationUrl = new URL("/authorize", authorizationServerUrl);
  }
  const challenge = await pkceChallenge();
  const codeVerifier = challenge.code_verifier;
  const codeChallenge = challenge.code_challenge;
  authorizationUrl.searchParams.set("response_type", AUTHORIZATION_CODE_RESPONSE_TYPE);
  authorizationUrl.searchParams.set("client_id", clientInformation.client_id);
  authorizationUrl.searchParams.set("code_challenge", codeChallenge);
  authorizationUrl.searchParams.set("code_challenge_method", AUTHORIZATION_CODE_CHALLENGE_METHOD);
  authorizationUrl.searchParams.set("redirect_uri", String(redirectUrl));
  if (state) {
    authorizationUrl.searchParams.set("state", state);
  }
  if (scope) {
    authorizationUrl.searchParams.set("scope", scope);
  }
  if (scope?.includes("offline_access")) {
    authorizationUrl.searchParams.append("prompt", "consent");
  }
  if (resource) {
    authorizationUrl.searchParams.set("resource", resource.href);
  }
  return {
    authorizationUrl,
    codeVerifier
  };
}
function prepareAuthorizationCodeRequest(authorizationCode, codeVerifier, redirectUri) {
  return new URLSearchParams({
    grant_type: "authorization_code",
    code: authorizationCode,
    code_verifier: codeVerifier,
    redirect_uri: String(redirectUri)
  });
}
async function executeTokenRequest(authorizationServerUrl, {
  metadata,
  tokenRequestParams,
  clientInformation,
  addClientAuthentication,
  resource,
  fetchFn
}) {
  const tokenUrl = metadata?.token_endpoint ? new URL(metadata.token_endpoint) : new URL("/token", authorizationServerUrl);
  const headers = new Headers({
    "Content-Type": "application/x-www-form-urlencoded",
    Accept: "application/json"
  });
  if (resource) {
    tokenRequestParams.set("resource", resource.href);
  }
  if (addClientAuthentication) {
    await addClientAuthentication(headers, tokenRequestParams, tokenUrl, metadata);
  } else if (clientInformation) {
    const supportedMethods = metadata?.token_endpoint_auth_methods_supported ?? [];
    const authMethod = selectClientAuthMethod(clientInformation, supportedMethods);
    applyClientAuthentication(authMethod, clientInformation, headers, tokenRequestParams);
  }
  const response = await (fetchFn ?? fetch)(tokenUrl, {
    method: "POST",
    headers,
    body: tokenRequestParams
  });
  if (!response.ok) {
    throw await parseErrorResponse(response);
  }
  return OAuthTokensSchema.parse(await response.json());
}
async function refreshAuthorization(authorizationServerUrl, {
  metadata,
  clientInformation,
  refreshToken,
  resource,
  addClientAuthentication,
  fetchFn
}) {
  const tokenRequestParams = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: refreshToken
  });
  const tokens = await executeTokenRequest(authorizationServerUrl, {
    metadata,
    tokenRequestParams,
    clientInformation,
    addClientAuthentication,
    resource,
    fetchFn
  });
  return {
    refresh_token: refreshToken,
    ...tokens
  };
}
async function fetchToken(provider, authorizationServerUrl, {
  metadata,
  resource,
  authorizationCode,
  fetchFn
} = {}) {
  const scope = provider.clientMetadata.scope;
  let tokenRequestParams;
  if (provider.prepareTokenRequest) {
    tokenRequestParams = await provider.prepareTokenRequest(scope);
  }
  if (!tokenRequestParams) {
    if (!authorizationCode) {
      throw new Error("Either provider.prepareTokenRequest() or authorizationCode is required");
    }
    if (!provider.redirectUrl) {
      throw new Error("redirectUrl is required for authorization_code flow");
    }
    const codeVerifier = await provider.codeVerifier();
    tokenRequestParams = prepareAuthorizationCodeRequest(authorizationCode, codeVerifier, provider.redirectUrl);
  }
  const clientInformation = await provider.clientInformation();
  return executeTokenRequest(authorizationServerUrl, {
    metadata,
    tokenRequestParams,
    clientInformation: clientInformation ?? void 0,
    addClientAuthentication: provider.addClientAuthentication,
    resource,
    fetchFn
  });
}
async function registerClient(authorizationServerUrl, {
  metadata,
  clientMetadata,
  fetchFn
}) {
  let registrationUrl;
  if (metadata) {
    if (!metadata.registration_endpoint) {
      throw new Error("Incompatible auth server: does not support dynamic client registration");
    }
    registrationUrl = new URL(metadata.registration_endpoint);
  } else {
    registrationUrl = new URL("/register", authorizationServerUrl);
  }
  const response = await (fetchFn ?? fetch)(registrationUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(clientMetadata)
  });
  if (!response.ok) {
    throw await parseErrorResponse(response);
  }
  return OAuthClientInformationFullSchema.parse(await response.json());
}
var UnauthorizedError, __CURSOR_OFFLINE_ACCESS_SCOPE, AUTHORIZATION_CODE_RESPONSE_TYPE, AUTHORIZATION_CODE_CHALLENGE_METHOD;
var init_auth2 = __esm({
  "../../node_modules/.pnpm/@modelcontextprotocol+sdk@1_f57967f111cc31bce3ae8564d9ceaa93/node_modules/@modelcontextprotocol/sdk/dist/esm/client/auth.js"() {
    init_index_node();
    init_types13();
    init_auth();
    init_auth();
    init_auth_utils();
    init_errors7();
    UnauthorizedError = class extends Error {
      constructor(message) {
        super(message ?? "Unauthorized");
      }
    };
    __CURSOR_OFFLINE_ACCESS_SCOPE = "offline_access";
    AUTHORIZATION_CODE_RESPONSE_TYPE = "code";
    AUTHORIZATION_CODE_CHALLENGE_METHOD = "S256";
  }
});
function isRejectedTokenInvalidRequestOAuthError(error3) {
  if (error3 === null || typeof error3 !== "object") {
    return false;
  }
  const name17 = error3.name;
  const errorCode3 = error3.errorCode;
  const isInvalidRequest = name17 === "InvalidRequestError" || typeof errorCode3 === "string" && errorCode3.toLowerCase() === "invalid_request";
  if (!isInvalidRequest) {
    return false;
  }
  const message = error3.message;
  return typeof message === "string" && OAUTH_REJECTED_TOKEN_MESSAGE_PATTERNS.some(pattern => pattern.test(message));
}