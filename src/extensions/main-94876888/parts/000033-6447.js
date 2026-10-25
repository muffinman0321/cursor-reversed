6447(e, t, r) {
      "use strict";

      r.d(t, {
        D_: () => S,
        j2: () => C,
        discoverAuthorizationServerMetadata: () => F,
        discoverOAuthProtectedResourceMetadata: () => M,
        exchangeAuthorization: () => B,
        extractWWWAuthenticateParams: () => $,
        selectResourceURL: () => R
      });
      var n = r(3736),
        s = r(9116),
        o = r(1165);
      const i = "custom";
      var a = r(7381),
        c = r(7888);
      const u = o.OZ().superRefine((e, t) => {
          if (!URL.canParse(e)) return t.addIssue({
            code: i,
            message: "URL must be parseable",
            fatal: !0
          }), a.tm;
        }).refine(e => {
          const t = new URL(e);
          return "javascript:" !== t.protocol && "data:" !== t.protocol && "vbscript:" !== t.protocol;
        }, {
          message: "URL cannot use javascript:, data:, or vbscript: scheme"
        }),
        l = o._H({
          resource: o.Yj().url(),
          authorization_servers: o.YO(u).optional(),
          jwks_uri: o.Yj().url().optional(),
          scopes_supported: o.YO(o.Yj()).optional(),
          bearer_methods_supported: o.YO(o.Yj()).optional(),
          resource_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          resource_name: o.Yj().optional(),
          resource_documentation: o.Yj().optional(),
          resource_policy_uri: o.Yj().url().optional(),
          resource_tos_uri: o.Yj().url().optional(),
          tls_client_certificate_bound_access_tokens: o.zM().optional(),
          authorization_details_types_supported: o.YO(o.Yj()).optional(),
          dpop_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          dpop_bound_access_tokens_required: o.zM().optional()
        }),
        d = o._H({
          issuer: o.Yj(),
          authorization_endpoint: u,
          token_endpoint: u,
          registration_endpoint: u.optional(),
          scopes_supported: o.YO(o.Yj()).optional(),
          response_types_supported: o.YO(o.Yj()),
          response_modes_supported: o.YO(o.Yj()).optional(),
          grant_types_supported: o.YO(o.Yj()).optional(),
          token_endpoint_auth_methods_supported: o.YO(o.Yj()).optional(),
          token_endpoint_auth_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          service_documentation: u.optional(),
          revocation_endpoint: u.optional(),
          revocation_endpoint_auth_methods_supported: o.YO(o.Yj()).optional(),
          revocation_endpoint_auth_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          introspection_endpoint: o.Yj().optional(),
          introspection_endpoint_auth_methods_supported: o.YO(o.Yj()).optional(),
          introspection_endpoint_auth_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          code_challenge_methods_supported: o.YO(o.Yj()).optional(),
          client_id_metadata_document_supported: o.zM().optional()
        }),
        p = o._H({
          issuer: o.Yj(),
          authorization_endpoint: u,
          token_endpoint: u,
          userinfo_endpoint: u.optional(),
          jwks_uri: u,
          registration_endpoint: u.optional(),
          scopes_supported: o.YO(o.Yj()).optional(),
          response_types_supported: o.YO(o.Yj()),
          response_modes_supported: o.YO(o.Yj()).optional(),
          grant_types_supported: o.YO(o.Yj()).optional(),
          acr_values_supported: o.YO(o.Yj()).optional(),
          subject_types_supported: o.YO(o.Yj()),
          id_token_signing_alg_values_supported: o.YO(o.Yj()),
          id_token_encryption_alg_values_supported: o.YO(o.Yj()).optional(),
          id_token_encryption_enc_values_supported: o.YO(o.Yj()).optional(),
          userinfo_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          userinfo_encryption_alg_values_supported: o.YO(o.Yj()).optional(),
          userinfo_encryption_enc_values_supported: o.YO(o.Yj()).optional(),
          request_object_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          request_object_encryption_alg_values_supported: o.YO(o.Yj()).optional(),
          request_object_encryption_enc_values_supported: o.YO(o.Yj()).optional(),
          token_endpoint_auth_methods_supported: o.YO(o.Yj()).optional(),
          token_endpoint_auth_signing_alg_values_supported: o.YO(o.Yj()).optional(),
          display_values_supported: o.YO(o.Yj()).optional(),
          claim_types_supported: o.YO(o.Yj()).optional(),
          claims_supported: o.YO(o.Yj()).optional(),
          service_documentation: o.Yj().optional(),
          claims_locales_supported: o.YO(o.Yj()).optional(),
          ui_locales_supported: o.YO(o.Yj()).optional(),
          claims_parameter_supported: o.zM().optional(),
          request_parameter_supported: o.zM().optional(),
          request_uri_parameter_supported: o.zM().optional(),
          require_request_uri_registration: o.zM().optional(),
          op_policy_uri: u.optional(),
          op_tos_uri: u.optional(),
          client_id_metadata_document_supported: o.zM().optional()
        }),
        f = o.Ik({
          ...p.shape,
          ...d.pick({
            code_challenge_methods_supported: !0
          }).shape
        }),
        h = o.Ik({
          access_token: o.Yj(),
          id_token: o.Yj().optional(),
          token_type: o.Yj(),
          expires_in: c.qG(o.rS, m).optional(),
          scope: o.Yj().optional(),
          refresh_token: o.Yj().optional()
        }).strip();
      var m;
      const g = o.Ik({
          error: o.Yj(),
          error_description: o.Yj().optional(),
          error_uri: o.Yj().optional()
        }),
        y = u.optional().or(o.eu("").transform(() => {})),
        _ = o.Ik({
          redirect_uris: o.YO(u),
          token_endpoint_auth_method: o.Yj().optional(),
          grant_types: o.YO(o.Yj()).optional(),
          response_types: o.YO(o.Yj()).optional(),
          client_name: o.Yj().optional(),
          client_uri: u.optional(),
          logo_uri: y,
          scope: o.Yj().optional(),
          contacts: o.YO(o.Yj()).optional(),
          tos_uri: y,
          policy_uri: o.Yj().optional(),
          jwks_uri: u.optional(),
          jwks: o.bz().optional(),
          software_id: o.Yj().optional(),
          software_version: o.Yj().optional(),
          software_statement: o.Yj().optional()
        }).strip(),
        v = o.Ik({
          client_id: o.Yj(),
          client_secret: o.Yj().optional(),
          client_id_issued_at: o.ai().optional(),
          client_secret_expires_at: o.ai().optional()
        }).strip(),
        w = _.merge(v);
      o.Ik({
        error: o.Yj(),
        error_description: o.Yj().optional()
      }).strip(), o.Ik({
        token: o.Yj(),
        token_type_hint: o.Yj().optional()
      }).strip();
      var b = r(5977);
      class S extends Error {
        constructor(e) {
          super(e ?? "Unauthorized");
        }
      }
      function k(e, t) {
        return !0 === t?.isRetryableOAuthRefreshError?.(e);
      }
      const E = "offline_access";
      function x(e) {
        return e instanceof b.W5 && !/^HTTP 5\d\d:/.test(e.message) && ("invalid_redirect_uri" === e.errorCode || /redirect/i.test(e.message));
      }
      const T = "code",
        I = "S256";
      function P(e, t, r, n) {
        const {
          client_id: s,
          client_secret: o
        } = t;
        switch (e) {
          case "client_secret_basic":
            return void function (e, t, r) {
              if (!t) throw new Error("client_secret_basic authentication requires a client_secret");
              const n = btoa(`${e}:${t}`);
              r.set("Authorization", `Basic ${n}`);
            }(s, o, r);
          case "client_secret_post":
            return void function (e, t, r) {
              r.set("client_id", e), t && r.set("client_secret", t);
            }(s, o, n);
          case "none":
            return void function (e, t) {
              t.set("client_id", e);
            }(s, n);
          default:
            throw new Error(`Unsupported client authentication method: ${e}`);
        }
      }
      async function O(e) {
        const t = e instanceof Response ? e.status : void 0,
          r = e instanceof Response ? await e.text() : e;
        try {
          const e = g.parse(JSON.parse(r)),
            {
              error: t,
              error_description: n,
              error_uri: s
            } = e;
          return new (b.WX[t] || b.gP)(n || "", s);
        } catch (e) {
          const n = `${t ? `HTTP ${t}: ` : ""}Invalid OAuth error response: ${e}. Raw body: ${r}`;
          return new b.gP(n);
        }
      }
      async function C(e, t) {
        try {
          return await A(e, t);
        } catch (r) {
          if (r instanceof Error && "OAuthRefreshTransientError" === r.name) throw r;
          if (r instanceof b.Pg || r instanceof b.g) return await e.invalidateCredentials?.("all"), await A(e, t);
          if (r instanceof b.Gy) return await e.invalidateCredentials?.("tokens"), await A(e, t);
          throw r;
        }
      }
      async function A(e, {
        serverUrl: t,
        authorizationCode: r,
        scope: s,
        resourceMetadataUrl: o,
        fetchFn: i
      }) {
        const a = e.getOAuthHttpFetch?.(),
          c = a ?? i;
        let u, l;
        try {
          u = await M(t, {
            resourceMetadataUrl: o
          }, i), u.authorization_servers && u.authorization_servers.length > 0 && (l = u.authorization_servers[0]);
        } catch {}
        l || (l = new URL("/", t));
        const d = await R(t, e, u),
          p = await F(l, {
            fetchFn: i
          }),
          f = function (e, t, r, n) {
            const s = t?.scopes_supported,
              o = e || s?.join(" ") || r;
            if (!o || ![s, n?.scopes_supported].some(e => Array.isArray(e) && e.includes(E))) return o;
            const i = o.split(/\s+/).filter(e => e.length > 0);
            return i.includes(E) ? o : [...i, E].join(" ");
          }(s, u, e.clientMetadata.scope, p);
        let h = await Promise.resolve(e.clientInformation());
        if (!h) {
          if (void 0 !== r) throw new Error("Existing OAuth client information is required when exchanging an authorization code");
          const t = !0 === p?.client_id_metadata_document_supported,
            n = e.clientMetadataUrl;
          if (n && !function (e) {
            if (!e) return !1;
            try {
              const t = new URL(e);
              return "https:" === t.protocol && "/" !== t.pathname;
            } catch {
              return !1;
            }
          }(n)) throw new b.gr(`clientMetadataUrl must be a valid HTTPS URL with a non-root pathname, got: ${n}`);
          if (t && n) h = {
            client_id: n
          }, await e.saveClientInformation?.(h);else {
            if (!e.saveClientInformation) throw new Error("OAuth client information must be saveable for dynamic registration");
            const t = await async function (e, t, {
              metadata: r,
              clientMetadata: n,
              fetchFn: s
            }) {
              await e.prepareForClientRegistration?.();
              const o = String(e.redirectUrl),
                i = n.redirect_uris ?? [],
                a = i.includes(o) ? [...i] : [...i, o],
                c = a.length > 1 ? [a, [o]] : [a];
              let u;
              for (const e of c) try {
                const o = await z(t, {
                  metadata: r,
                  clientMetadata: {
                    ...n,
                    redirect_uris: e
                  },
                  fetchFn: s
                });
                return o.redirect_uris?.length ? o : {
                  ...o,
                  redirect_uris: e
                };
              } catch (e) {
                if (!x(e)) throw e;
                u = e;
              }
              throw u;
            }(e, l, {
              metadata: p,
              clientMetadata: void 0 !== f ? {
                ...e.clientMetadata,
                scope: f
              } : e.clientMetadata,
              fetchFn: c
            });
            await e.saveClientInformation(t), h = t;
          }
        }
        const m = !e.redirectUrl;
        if (void 0 !== r || m) {
          const t = await async function (e, t, {
            metadata: r,
            resource: n,
            authorizationCode: s,
            fetchFn: o
          } = {}) {
            const i = e.clientMetadata.scope;
            let a;
            e.prepareTokenRequest && (a = await e.prepareTokenRequest(i));
            if (!a) {
              if (!s) throw new Error("Either provider.prepareTokenRequest() or authorizationCode is required");
              if (!e.redirectUrl) throw new Error("redirectUrl is required for authorization_code flow");
              a = q(s, await e.codeVerifier(), e.redirectUrl);
            }
            const c = await e.clientInformation();
            return U(t, {
              metadata: r,
              tokenRequestParams: a,
              clientInformation: c ?? void 0,
              addClientAuthentication: e.addClientAuthentication,
              resource: n,
              fetchFn: o
            });
          }(e, l, {
            metadata: p,
            resource: d,
            authorizationCode: r,
            fetchFn: c
          });
          return await e.saveTokens(t), "AUTHORIZED";
        }
        const g = await e.tokens();
        if (g?.refresh_token) try {
          await e.prepareForRefresh?.();
          const t = await async function (e, {
            metadata: t,
            clientInformation: r,
            refreshToken: n,
            resource: s,
            addClientAuthentication: o,
            fetchFn: i
          }) {
            const a = new URLSearchParams({
                grant_type: "refresh_token",
                refresh_token: n
              }),
              c = await U(e, {
                metadata: t,
                tokenRequestParams: a,
                clientInformation: r,
                addClientAuthentication: o,
                resource: s,
                fetchFn: i
              });
            return {
              refresh_token: n,
              ...c
            };
          }(l, {
            metadata: p,
            clientInformation: h,
            refreshToken: g.refresh_token,
            resource: d,
            addClientAuthentication: e.addClientAuthentication,
            fetchFn: c
          });
          return await e.saveTokens(t), "AUTHORIZED";
        } catch (t) {
          if (t && "SiblingAlreadyRefreshedError" === t.name) throw t;
          const r = t instanceof b.W5,
            n = t instanceof b.gP,
            s = k(t, e),
            o = r && !n && !(t instanceof b.pv) || s;
          if (e.logRefreshCatchBranch?.({
            errorIsOAuthError: r,
            errorIsServerError: n,
            errorIsRetryable: s,
            willFallThrough: !o,
            willRethrow: o,
            errorName: t instanceof Error ? t.name : typeof t,
            errorMessage: t instanceof Error ? t.message : String(t),
            underlyingError: t
          }), await e.releaseRefreshLeaseOnError?.(t), t instanceof b.W5 && !(t instanceof b.gP) && !(t instanceof b.pv)) throw t;
          if (k(t, e)) {
            const e = new Error(t instanceof Error ? t.message : String(t));
            throw e.name = "OAuthRefreshTransientError", t instanceof Error && t.stack && (e.stack = t.stack), e;
          }
          if (t instanceof b.W5 && !(t instanceof b.gP)) throw t;
        }
        const y = e.state ? await e.state() : void 0,
          {
            authorizationUrl: _,
            codeVerifier: v
          } = await async function (e, {
            metadata: t,
            clientInformation: r,
            redirectUrl: s,
            scope: o,
            state: i,
            resource: a
          }) {
            let c;
            if (t) {
              if (c = new URL(t.authorization_endpoint), !t.response_types_supported.includes(T)) throw new Error(`Incompatible auth server: does not support response type ${T}`);
              if (t.code_challenge_methods_supported && !t.code_challenge_methods_supported.includes(I)) throw new Error(`Incompatible auth server: does not support code challenge method ${I}`);
            } else c = new URL("/authorize", e);
            const u = await (0, n.Ay)(),
              l = u.code_verifier,
              d = u.code_challenge;
            c.searchParams.set("response_type", T), c.searchParams.set("client_id", r.client_id), c.searchParams.set("code_challenge", d), c.searchParams.set("code_challenge_method", I), c.searchParams.set("redirect_uri", String(s)), i && c.searchParams.set("state", i);
            o && c.searchParams.set("scope", o);
            o?.includes("offline_access") && c.searchParams.append("prompt", "consent");
            a && c.searchParams.set("resource", a.href);
            return {
              authorizationUrl: c,
              codeVerifier: l
            };
          }(l, {
            metadata: p,
            clientInformation: h,
            state: y,
            redirectUrl: e.redirectUrl,
            scope: f,
            resource: d
          });
        return await e.saveCodeVerifier(v), await e.redirectToAuthorization(_), "REDIRECT";
      }
      async function R(e, t, r) {
        const n = function (e) {
          const t = "string" == typeof e ? new URL(e) : new URL(e.href);
          return t.hash = "", t;
        }(e);
        if (t.validateResourceURL) return await t.validateResourceURL(n, r?.resource);
        if (r) {
          if (!function ({
            requestedResource: e,
            configuredResource: t
          }) {
            const r = "string" == typeof e ? new URL(e) : new URL(e.href),
              n = "string" == typeof t ? new URL(t) : new URL(t.href);
            if (r.origin !== n.origin) return !1;
            if (r.pathname.length < n.pathname.length) return !1;
            const s = r.pathname.endsWith("/") ? r.pathname : r.pathname + "/",
              o = n.pathname.endsWith("/") ? n.pathname : n.pathname + "/";
            return s.startsWith(o);
          }({
            requestedResource: n,
            configuredResource: r.resource
          })) throw new Error(`Protected resource ${r.resource} does not match expected ${n} (or origin)`);
          return new URL(r.resource);
        }
      }
      function $(e) {
        const t = e.headers.get("WWW-Authenticate");
        if (!t) return {};
        const [r, n] = t.split(" ");
        if ("bearer" !== r.toLowerCase() || !n) return {};
        const s = N(e, "resource_metadata") || void 0;
        let o;
        if (s) try {
          o = new URL(s);
        } catch {}
        return {
          resourceMetadataUrl: o,
          scope: N(e, "scope") || void 0,
          error: N(e, "error") || void 0
        };
      }
      function N(e, t) {
        const r = e.headers.get("WWW-Authenticate");
        if (!r) return null;
        const n = new RegExp(`${t}=(?:"([^"]+)"|([^\\s,]+))`),
          s = r.match(n);
        return s ? s[1] || s[2] : null;
      }
      async function M(e, t, r = fetch) {
        const n = await D(e, "oauth-protected-resource", r, {
          protocolVersion: t?.protocolVersion,
          metadataUrl: t?.resourceMetadataUrl
        });
        if (!n || 404 === n.status) throw await n?.body?.cancel(), new Error("Resource server does not implement OAuth 2.0 Protected Resource Metadata.");
        if (!n.ok) throw await n.body?.cancel(), new Error(`HTTP ${n.status} trying to load well-known OAuth protected resource metadata.`);
        return l.parse(await n.json());
      }
      async function J(e, t, r = fetch) {
        try {
          return await r(e, {
            headers: t
          });
        } catch (n) {
          if (n instanceof TypeError) return t ? J(e, void 0, r) : void 0;
          throw n;
        }
      }
      async function j(e, t, r = fetch) {
        const n = {
          "MCP-Protocol-Version": t
        };
        return await J(e, n, r);
      }
      async function D(e, t, r, n) {
        const o = new URL(e),
          i = n?.protocolVersion ?? s.aE;
        let a;
        if (n?.metadataUrl) a = new URL(n.metadataUrl);else {
          const e = function (e, t = "", r = {}) {
            return t.endsWith("/") && (t = t.slice(0, -1)), r.prependPathname ? `${t}/.well-known/${e}` : `/.well-known/${e}${t}`;
          }(t, o.pathname);
          a = new URL(e, n?.metadataServerUrl ?? o), a.search = o.search;
        }
        let c = await j(a, i, r);
        if (!n?.metadataUrl && function (e, t) {
          return !e || e.status >= 400 && e.status < 500 && "/" !== t;
        }(c, o.pathname)) {
          const e = new URL(`/.well-known/${t}`, o);
          c = await j(e, i, r);
        }
        return c;
      }
      async function F(e, {
        fetchFn: t = fetch,
        protocolVersion: r = s.aE
      } = {}) {
        const n = {
            "MCP-Protocol-Version": r,
            Accept: "application/json"
          },
          o = function (e) {
            const t = "string" == typeof e ? new URL(e) : e,
              r = [];
            if ("/" === t.pathname) return r.push({
              url: new URL("/.well-known/oauth-authorization-server", t.origin),
              type: "oauth"
            }), r.push({
              url: new URL("/.well-known/openid-configuration", t.origin),
              type: "oidc"
            }), r;
            let n = t.pathname;
            return n.endsWith("/") && (n = n.slice(0, -1)), r.push({
              url: new URL(`/.well-known/oauth-authorization-server${n}`, t.origin),
              type: "oauth"
            }), r.push({
              url: new URL(`/.well-known/openid-configuration${n}`, t.origin),
              type: "oidc"
            }), r.push({
              url: new URL(`${n}/.well-known/openid-configuration`, t.origin),
              type: "oidc"
            }), r;
          }(e);
        for (const {
          url: e,
          type: r
        } of o) {
          const s = await J(e, n, t);
          if (s) {
            if (!s.ok) {
              if (await s.body?.cancel(), s.status >= 400 && s.status < 500) continue;
              throw new Error(`HTTP ${s.status} trying to load ${"oauth" === r ? "OAuth" : "OpenID provider"} metadata from ${e}`);
            }
            return "oauth" === r ? d.parse(await s.json()) : f.parse(await s.json());
          }
        }
      }
      function q(e, t, r) {
        return new URLSearchParams({
          grant_type: "authorization_code",
          code: e,
          code_verifier: t,
          redirect_uri: String(r)
        });
      }
      async function U(e, {
        metadata: t,
        tokenRequestParams: r,
        clientInformation: n,
        addClientAuthentication: s,
        resource: o,
        fetchFn: i
      }) {
        const a = t?.token_endpoint ? new URL(t.token_endpoint) : new URL("/token", e),
          c = new Headers({
            "Content-Type": "application/x-www-form-urlencoded",
            Accept: "application/json"
          });
        if (o && r.set("resource", o.href), s) await s(c, r, a, t);else if (n) {
          const e = function (e, t) {
            const r = void 0 !== e.client_secret;
            return 0 === t.length ? r ? "client_secret_post" : "none" : "token_endpoint_auth_method" in e && e.token_endpoint_auth_method && (n = e.token_endpoint_auth_method, ["client_secret_basic", "client_secret_post", "none"].includes(n)) && t.includes(e.token_endpoint_auth_method) ? e.token_endpoint_auth_method : r && t.includes("client_secret_basic") ? "client_secret_basic" : r && t.includes("client_secret_post") ? "client_secret_post" : t.includes("none") ? "none" : r ? "client_secret_post" : "none";
            var n;
          }(n, t?.token_endpoint_auth_methods_supported ?? []);
          P(e, n, c, r);
        }
        const u = await (i ?? fetch)(a, {
          method: "POST",
          headers: c,
          body: r
        });
        if (!u.ok) throw await O(u);
        return h.parse(await u.json());
      }
      async function B(e, {
        metadata: t,
        clientInformation: r,
        authorizationCode: n,
        codeVerifier: s,
        redirectUri: o,
        resource: i,
        addClientAuthentication: a,
        fetchFn: c
      }) {
        return U(e, {
          metadata: t,
          tokenRequestParams: q(n, s, o),
          clientInformation: r,
          addClientAuthentication: a,
          resource: i,
          fetchFn: c
        });
      }
      async function z(e, {
        metadata: t,
        clientMetadata: r,
        fetchFn: n
      }) {
        let s;
        if (t) {
          if (!t.registration_endpoint) throw new Error("Incompatible auth server: does not support dynamic client registration");
          s = new URL(t.registration_endpoint);
        } else s = new URL("/register", e);
        const o = await (n ?? fetch)(s, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(r)
        });
        if (!o.ok) throw await O(o);
        return w.parse(await o.json());
      }
    },
    5977(e, t, r) {
      "use strict";

      r.d(t, {
        Gy: () => i,
        Pg: () => o,
        W5: () => n,
        g: () => a,
        gP: () => d,
        gr: () => _,
        hY: () => m,
        pv: () => p
      });
      class n extends Error {
        constructor(e, t) {
          super(e), this.errorUri = t, this.name = this.constructor.name;
        }
        toResponseObject() {
          const e = {
            error: this.errorCode,
            error_description: this.message
          };
          return this.errorUri && (e.error_uri = this.errorUri), e;
        }
        get errorCode() {
          return this.constructor.errorCode;
        }
      }
      class s extends n {}
      s.errorCode = "invalid_request";
      class o extends n {}
      o.errorCode = "invalid_client";
      class i extends n {}
      i.errorCode = "invalid_grant";
      class a extends n {}
      a.errorCode = "unauthorized_client";
      class c extends n {}
      c.errorCode = "unsupported_grant_type";
      class u extends n {}
      u.errorCode = "invalid_scope";
      class l extends n {}
      l.errorCode = "access_denied";
      class d extends n {}
      d.errorCode = "server_error";
      class p extends n {}
      p.errorCode = "temporarily_unavailable";
      class f extends n {}
      f.errorCode = "unsupported_response_type";
      class h extends n {}
      h.errorCode = "unsupported_token_type";
      class m extends n {}
      m.errorCode = "invalid_token";
      class g extends n {}
      g.errorCode = "method_not_allowed";
      class y extends n {}
      y.errorCode = "too_many_requests";
      class _ extends n {}
      _.errorCode = "invalid_client_metadata";
      class v extends n {}
      v.errorCode = "insufficient_scope";
      class w extends n {}
      w.errorCode = "invalid_target";
      const b = {
        [s.errorCode]: s,
        [o.errorCode]: o,
        [i.errorCode]: i,
        [a.errorCode]: a,
        [c.errorCode]: c,
        [u.errorCode]: u,
        [l.errorCode]: l,
        [d.errorCode]: d,
        [p.errorCode]: p,
        [f.errorCode]: f,
        [h.errorCode]: h,
        [m.errorCode]: m,
        [g.errorCode]: g,
        [y.errorCode]: y,
        [_.errorCode]: _,
        [v.errorCode]: v,
        [w.errorCode]: w
      };
      r.d(t, ["WX", 0, b]);
    }