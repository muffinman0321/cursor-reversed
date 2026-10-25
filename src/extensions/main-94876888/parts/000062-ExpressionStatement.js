Ls.create = (e, t) => new Ls({
      innerType: e,
      typeName: Xs.ZodOptional,
      ...Ln(t)
    });
    class Vs extends Vn {
      _parse(e) {
        return this._getType(e) === En.null ? jn(null) : this._def.innerType._parse(e);
      }
      unwrap() {
        return this._def.innerType;
      }
    }
    Vs.create = (e, t) => new Vs({
      innerType: e,
      typeName: Xs.ZodNullable,
      ...Ln(t)
    });
    class Ks extends Vn {
      _parse(e) {
        const {
          ctx: t
        } = this._processInputParams(e);
        let r = t.data;
        return t.parsedType === En.undefined && (r = this._def.defaultValue()), this._def.innerType._parse({
          data: r,
          path: t.path,
          parent: t
        });
      }
      removeDefault() {
        return this._def.innerType;
      }
    }
    Ks.create = (e, t) => new Ks({
      innerType: e,
      typeName: Xs.ZodDefault,
      defaultValue: "function" == typeof t.default ? t.default : () => t.default,
      ...Ln(t)
    });
    class Ws extends Vn {
      _parse(e) {
        const {
            ctx: t
          } = this._processInputParams(e),
          r = {
            ...t,
            common: {
              ...t.common,
              issues: []
            }
          },
          n = this._def.innerType._parse({
            data: r.data,
            path: r.path,
            parent: {
              ...r
            }
          });
        return Un(n) ? n.then(e => ({
          status: "valid",
          value: "valid" === e.status ? e.value : this._def.catchValue({
            get error() {
              return new In(r.common.issues);
            },
            input: r.data
          })
        })) : {
          status: "valid",
          value: "valid" === n.status ? n.value : this._def.catchValue({
            get error() {
              return new In(r.common.issues);
            },
            input: r.data
          })
        };
      }
      removeCatch() {
        return this._def.innerType;
      }
    }
    Ws.create = (e, t) => new Ws({
      innerType: e,
      typeName: Xs.ZodCatch,
      catchValue: "function" == typeof t.catch ? t.catch : () => t.catch,
      ...Ln(t)
    });
    class Hs extends Vn {
      _parse(e) {
        if (this._getType(e) !== En.nan) {
          const t = this._getOrReturnCtx(e);
          return $n(t, {
            code: Tn.invalid_type,
            expected: En.nan,
            received: t.parsedType
          }), Mn;
        }
        return {
          status: "valid",
          value: e.data
        };
      }
    }
    Hs.create = e => new Hs({
      typeName: Xs.ZodNaN,
      ...Ln(e)
    });
    Symbol("zod_brand");
    class Ys extends Vn {
      _parse(e) {
        const {
            ctx: t
          } = this._processInputParams(e),
          r = t.data;
        return this._def.type._parse({
          data: r,
          path: t.path,
          parent: t
        });
      }
      unwrap() {
        return this._def.type;
      }
    }
    class Zs extends Vn {
      _parse(e) {
        const {
          status: t,
          ctx: r
        } = this._processInputParams(e);
        if (r.common.async) {
          return (async () => {
            const e = await this._def.in._parseAsync({
              data: r.data,
              path: r.path,
              parent: r
            });
            return "aborted" === e.status ? Mn : "dirty" === e.status ? (t.dirty(), Jn(e.value)) : this._def.out._parseAsync({
              data: e.value,
              path: r.path,
              parent: r
            });
          })();
        }
        {
          const e = this._def.in._parseSync({
            data: r.data,
            path: r.path,
            parent: r
          });
          return "aborted" === e.status ? Mn : "dirty" === e.status ? (t.dirty(), {
            status: "dirty",
            value: e.value
          }) : this._def.out._parseSync({
            data: e.value,
            path: r.path,
            parent: r
          });
        }
      }
      static create(e, t) {
        return new Zs({
          in: e,
          out: t,
          typeName: Xs.ZodPipeline
        });
      }
    }
    class Gs extends Vn {
      _parse(e) {
        const t = this._def.innerType._parse(e),
          r = e => (qn(e) && (e.value = Object.freeze(e.value)), e);
        return Un(t) ? t.then(e => r(e)) : r(t);
      }
      unwrap() {
        return this._def.innerType;
      }
    }
    Gs.create = (e, t) => new Gs({
      innerType: e,
      typeName: Xs.ZodReadonly,
      ...Ln(t)
    });
    Os.lazycreate;
    var Xs;
    !function (e) {
      e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
    }(Xs || (Xs = {}));
    const Qs = hs.create,
      eo = gs.create,
      to = (Hs.create, ys.create, _s.create),
      ro = (vs.create, ws.create, bs.create, Ss.create, ks.create, Es.create, xs.create, Ts.create, Is.create),
      no = Os.create,
      so = (Os.strictCreate, Cs.create, Rs.create, $s.create, Ns.create);
    Ms.create, Js.create, js.create, Ds.create, qs.create, Us.create, Bs.create, zs.create, Ls.create, Vs.create, zs.createWithPreprocess, Zs.create;
    r(1970), r(2557);
    var oo = r(5015);
    class io extends Error {
      constructor(e) {
        super(`${e} must be authorized by the Cursor backend: its token endpoint requires client credentials held server-side. Connect this server from the cloud MCP surface (Cursor Settings, or the dashboard) instead of a local mcp.json entry.`), this.name = "McpBackendOnlyTokenExchangeError";
      }
    }
    function ao(t) {
      return !0 === (0, e.TG)(t)?.backendOnlyTokenExchange;
    }
    async function co(t, r) {
      !function (e) {
        if (ao(e)) throw new io(e);
      }(t);
      const n = await (0, oo.Ez)(t, r);
      if (!0 === n?.backendOnlyTokenExchange) throw new io(t);
      if (void 0 === n && void 0 !== (0, e.sr)(t)) throw new Error(`Could not read ${t}'s provider metadata to determine how its tokens must be exchanged; not spending the authorization code. Retry the connection.`);
    }
    function uo(e) {
      return e.query.match((t = e.key, new RegExp(`(?:^|&)${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}=([^&]*)`)))?.[1];
      var t;
    }
    function lo(e) {
      if (void 0 !== e) try {
        return decodeURIComponent(e);
      } catch {
        return e;
      }
    }
    function po(e) {
      return lo(uo(e));
    }
    var fo = r(9206);
    function ho(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e);
    }
    function mo(e) {
      if (ho(e) && "string" == typeof e.workspaceId) return {
        workspaceId: e.workspaceId
      };
    }
    function go(t) {
      try {
        return function (e) {
          if (!ho(e) || "string" != typeof e.id) return;
          const t = mo(e.owner);
          if (!t) return;
          if (void 0 !== e.attemptId && "string" != typeof e.attemptId) return;
          const r = "mcp_process" === e.surface || "exthost" === e.surface ? e.surface : void 0;
          return {
            id: e.id,
            owner: t,
            ...(void 0 !== e.attemptId ? {
              attemptId: e.attemptId
            } : {}),
            ...(void 0 !== r ? {
              surface: r
            } : {})
          };
        }(JSON.parse((0, fo.Z)((0, e.ix)(t))));
      } catch {
        return;
      }
    }
    var yo = r(9465);
    const _o = new Map();
    function vo(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e);
    }
    function wo(e) {
      return Array.isArray(e) && e.every(e => "string" == typeof e);
    }
    function bo() {
      if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
      const e = new Uint8Array(16);
      if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(e);else for (let t = 0; t < e.length; t++) e[t] = Math.floor(256 * Math.random());
      e[6] = 15 & e[6] | 64, e[8] = 63 & e[8] | 128;
      const t = Array.from(e, e => e.toString(16).padStart(2, "0")).join("");
      return `${t.slice(0, 8)}-${t.slice(8, 12)}-${t.slice(12, 16)}-${t.slice(16, 20)}-${t.slice(20)}`;
    }
    function So() {
      return `${bo()}:${Date.now()}`;
    }
    function ko(e) {
      const t = e.lastIndexOf(":");
      return t <= 0 ? So() : `${e.slice(0, t)}:${Date.now()}`;
    }
    function Eo(e) {
      const t = e.lastIndexOf(":");
      if (t < 0) return 0;
      const r = parseInt(e.slice(t + 1), 10);
      return Number.isFinite(r) ? r : 0;
    }
    function xo(e) {
      if (!vo(e) || "string" != typeof e.attemptId || "string" != typeof e.identifier || "number" != typeof e.createdAtMs) return;
      const t = mo(e.owner);
      if (!t) return;
      const r = void 0 !== e.clientInformation ? function (e) {
        if (!vo(e) || "string" != typeof e.client_id) return;
        const t = {
          ...e,
          client_id: e.client_id
        };
        return void 0 !== e.client_secret && "string" != typeof e.client_secret || void 0 !== e.redirect_uris && !wo(e.redirect_uris) || void 0 !== e.grant_types && !wo(e.grant_types) || void 0 !== e.response_types && !wo(e.response_types) ? void 0 : t;
      }(e.clientInformation) : void 0;
      return void 0 === e.clientInformation || void 0 !== r ? {
        attemptId: e.attemptId,
        identifier: e.identifier,
        owner: t,
        createdAtMs: e.createdAtMs,
        ...("string" == typeof e.serverUrl ? {
          serverUrl: e.serverUrl
        } : {}),
        ...("string" == typeof e.transportServerUrl ? {
          transportServerUrl: e.transportServerUrl
        } : {}),
        ...("string" == typeof e.codeVerifier ? {
          codeVerifier: e.codeVerifier
        } : {}),
        ...(r ? {
          clientInformation: r
        } : {}),
        ...("string" == typeof e.authorizationServerUrl ? {
          authorizationServerUrl: e.authorizationServerUrl
        } : {}),
        ...("string" == typeof e.activeIdentifier ? {
          activeIdentifier: e.activeIdentifier
        } : {})
      } : void 0;
    }
    async function To(e, t) {
      return xo(await e.readAttempt(t));
    }
    async function Io(e, t) {
      const r = await To(e, t);
      if (!r) return;
      const [n, s] = await Promise.all([r.clientInformation?.client_secret ? void 0 : e.getSecret((0, yo.ds)(t)), e.getSecret((0, yo.L1)(t))]);
      return n || s ? {
        ...r,
        ...(s ? {
          codeVerifier: s
        } : {}),
        ...(n && r.clientInformation ? {
          clientInformation: {
            ...r.clientInformation,
            client_secret: n
          }
        } : {})
      } : r;
    }
    async function Po(e) {
      const {
          discoverAuthorizationServerMetadata: t,
          discoverOAuthProtectedResourceMetadata: n,
          exchangeAuthorization: s,
          selectResourceURL: o
        } = await Promise.resolve().then(r.bind(r, 6447)),
        i = e.fetch ?? e.provider.getOAuthHttpFetch?.() ?? globalThis.fetch;
      let a, c;
      await co(e.transportServerUrl, i);
      const u = i ? await async function (e, t) {
        try {
          const n = await t(e, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            }
          });
          if (401 === n.status) {
            const {
                extractWWWAuthenticateParams: e
              } = await Promise.resolve().then(r.bind(r, 6447)),
              {
                resourceMetadataUrl: t
              } = e(n);
            return t;
          }
          await n.body?.cancel();
        } catch {}
      }(e.transportServerUrl, i) : void 0;
      try {
        a = await n(e.transportServerUrl, {
          resourceMetadataUrl: u
        }, i), a.authorization_servers && a.authorization_servers.length > 0 && (c = a.authorization_servers[0]);
      } catch {}
      const l = c ?? e.persistedAuthorizationServerUrl ?? e.transportServerUrl,
        d = await o(e.transportServerUrl, e.provider, a),
        p = await t(l, {
          fetchFn: i
        }),
        f = await e.provider.clientInformation();
      if (!f) throw new Error("Existing OAuth client information is required when exchanging an authorization code");
      const h = await e.provider.codeVerifier(),
        m = await s(l, {
          metadata: p,
          clientInformation: f,
          authorizationCode: e.authorizationCode,
          codeVerifier: h,
          redirectUri: e.provider.redirectUrl,
          resource: d,
          fetchFn: i
        });
      await e.provider.saveTokens(m);
    }
    var Oo;
    r(3736);
    const Co = Object.freeze({
      status: "aborted"
    });
    function Ao(e, t, r) {
      function n(r, n) {
        if (r._zod || Object.defineProperty(r, "_zod", {
          value: {
            def: n,
            constr: i,
            traits: new Set()
          },
          enumerable: !1
        }), r._zod.traits.has(e)) return;
        r._zod.traits.add(e), t(r, n);
        const s = i.prototype,
          o = Object.keys(s);
        for (let e = 0; e < o.length; e++) {
          const t = o[e];
          t in r || (r[t] = s[t].bind(r));
        }
      }
      const s = r?.Parent ?? Object;
      class o extends s {}
      function i(e) {
        var t;
        const s = r?.Parent ? new o() : this;
        n(s, e), (t = s._zod).deferred ?? (t.deferred = []);
        for (const e of s._zod.deferred) e();
        return s;
      }
      return Object.defineProperty(o, "name", {
        value: e
      }), Object.defineProperty(i, "init", {
        value: n
      }), Object.defineProperty(i, Symbol.hasInstance, {
        value: t => !!(r?.Parent && t instanceof r.Parent) || t?._zod?.traits?.has(e)
      }), Object.defineProperty(i, "name", {
        value: e
      }), i;
    }
    Symbol("zod_brand");
    class Ro extends Error {
      constructor() {
        super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
      }
    }
    class $o extends Error {
      constructor(e) {
        super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError";
      }
    }
    (Oo = globalThis).__zod_globalConfig ?? (Oo.__zod_globalConfig = {});
    const No = globalThis.__zod_globalConfig;
    function Mo(e) {
      return e && Object.assign(No, e), No;
    }
    const Jo = /^[cC][0-9a-z]{6,}$/,
      jo = /^[0-9a-z]+$/,
      Do = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
      Fo = /^[0-9a-vA-V]{20}$/,
      qo = /^[A-Za-z0-9]{27}$/,
      Uo = /^[a-zA-Z0-9_-]{21}$/,
      Bo = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
      zo = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
      Lo = e => e ? new RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      Vo = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
    const Ko = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
      Wo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
      Ho = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
      Yo = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
      Zo = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
      Go = /^[A-Za-z0-9_-]*$/,
      Xo = /^https?$/,
      Qo = /^\+[1-9]\d{6,14}$/,
      ei = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
      ti = new RegExp(`^${ei}$`);
    function ri(e) {
      const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
      return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
    }
    const ni = /^-?\d+$/,
      si = /^-?\d+(?:\.\d+)?$/,
      oi = /^(?:true|false)$/i,
      ii = /^null$/i,
      ai = /^[^A-Z]*$/,
      ci = /^[^a-z]*$/;
    function ui(e) {
      const t = Object.values(e).filter(e => "number" == typeof e);
      return Object.entries(e).filter(([e, r]) => -1 === t.indexOf(+e)).map(([e, t]) => t);
    }
    function li(e, t) {
      return "bigint" == typeof t ? t.toString() : t;
    }
    function di(e) {
      return {
        get value() {
          {
            const t = e();
            return Object.defineProperty(this, "value", {
              value: t
            }), t;
          }
        }
      };
    }
    function pi(e) {
      return null == e;
    }
    function fi(e) {
      const t = e.startsWith("^") ? 1 : 0,
        r = e.endsWith("$") ? e.length - 1 : e.length;
      return e.slice(t, r);
    }
    const hi = Symbol("evaluating");
    function mi(e, t, r) {
      let n;
      Object.defineProperty(e, t, {
        get() {
          if (n !== hi) return void 0 === n && (n = hi, n = r()), n;
        },
        set(r) {
          Object.defineProperty(e, t, {
            value: r
          });
        },
        configurable: !0
      });
    }
    function gi(e, t, r) {
      Object.defineProperty(e, t, {
        value: r,
        writable: !0,
        enumerable: !0,
        configurable: !0
      });
    }
    function yi(...e) {
      const t = {};
      for (const r of e) {
        const e = Object.getOwnPropertyDescriptors(r);
        Object.assign(t, e);
      }
      return Object.defineProperties({}, t);
    }
    function _i(e) {
      return JSON.stringify(e);
    }
    const vi = "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
    function wi(e) {
      return "object" == typeof e && null !== e && !Array.isArray(e);
    }
    const bi = di(() => {
      if (No.jitless) return !1;
      if ("undefined" != typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
      try {
        return new Function(""), !0;
      } catch (e) {
        return !1;
      }
    });
    function Si(e) {
      if (!1 === wi(e)) return !1;
      const t = e.constructor;
      if (void 0 === t) return !0;
      if ("function" != typeof t) return !0;
      const r = t.prototype;
      return !1 !== wi(r) && !1 !== Object.prototype.hasOwnProperty.call(r, "isPrototypeOf");
    }
    function ki(e) {
      return Si(e) ? {
        ...e
      } : Array.isArray(e) ? [...e] : e instanceof Map ? new Map(e) : e instanceof Set ? new Set(e) : e;
    }
    const Ei = new Set(["string", "number", "symbol"]);
    function xi(e) {
      return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    }
    function Ti(e, t, r) {
      const n = new e._zod.constr(t ?? e._zod.def);
      return t && !r?.parent || (n._zod.parent = e), n;
    }
    function Ii(e) {
      const t = e;
      if (!t) return {};
      if ("string" == typeof t) return {
        error: () => t
      };
      if (void 0 !== t?.message) {
        if (void 0 !== t?.error) throw new Error("Cannot specify both `message` and `error` params");
        t.error = t.message;
      }
      return delete t.message, "string" == typeof t.error ? {
        ...t,
        error: () => t.error
      } : t;
    }
    const Pi = {
      safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
      int32: [-2147483648, 2147483647],
      uint32: [0, 4294967295],
      float32: [-34028234663852886e22, 34028234663852886e22],
      float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
    };
    function Oi(e, t = 0) {
      if (!0 === e.aborted) return !0;
      for (let r = t; r < e.issues.length; r++) if (!0 !== e.issues[r]?.continue) return !0;
      return !1;
    }
    function Ci(e, t = 0) {
      if (!0 === e.aborted) return !0;
      for (let r = t; r < e.issues.length; r++) if (!1 === e.issues[r]?.continue) return !0;
      return !1;
    }
    function Ai(e, t) {
      return t.map(t => {
        var r;
        return (r = t).path ?? (r.path = []), t.path.unshift(e), t;
      });
    }
    function Ri(e) {
      return "string" == typeof e ? e : e?.message;
    }
    function $i(e, t, r) {
      const n = e.message ? e.message : Ri(e.inst?._zod.def?.error?.(e)) ?? Ri(t?.error?.(e)) ?? Ri(r.customError?.(e)) ?? Ri(r.localeError?.(e)) ?? "Invalid input",
        {
          inst: s,
          continue: o,
          input: i,
          ...a
        } = e;
      return a.path ?? (a.path = []), a.message = n, t?.reportInput && (a.input = i), a;
    }
    function Ni(e) {
      return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
    }
    function Mi(...e) {
      const [t, r, n] = e;
      return "string" == typeof t ? {
        message: t,
        code: "custom",
        input: r,
        inst: n
      } : {
        ...t
      };
    }
    const Ji = Ao("$ZodCheck", (e, t) => {
        var r;
        e._zod ?? (e._zod = {}), e._zod.def = t, (r = e._zod).onattach ?? (r.onattach = []);
      }),
      ji = {
        number: "number",
        bigint: "bigint",
        object: "date"
      },
      Di = Ao("$ZodCheckLessThan", (e, t) => {
        Ji.init(e, t);
        const r = ji[typeof t.value];
        e._zod.onattach.push(e => {
          const r = e._zod.bag,
            n = (t.inclusive ? r.maximum : r.exclusiveMaximum) ?? Number.POSITIVE_INFINITY;
          t.value < n && (t.inclusive ? r.maximum = t.value : r.exclusiveMaximum = t.value);
        }), e._zod.check = n => {
          (t.inclusive ? n.value <= t.value : n.value < t.value) || n.issues.push({
            origin: r,
            code: "too_big",
            maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Fi = Ao("$ZodCheckGreaterThan", (e, t) => {
        Ji.init(e, t);
        const r = ji[typeof t.value];
        e._zod.onattach.push(e => {
          const r = e._zod.bag,
            n = (t.inclusive ? r.minimum : r.exclusiveMinimum) ?? Number.NEGATIVE_INFINITY;
          t.value > n && (t.inclusive ? r.minimum = t.value : r.exclusiveMinimum = t.value);
        }), e._zod.check = n => {
          (t.inclusive ? n.value >= t.value : n.value > t.value) || n.issues.push({
            origin: r,
            code: "too_small",
            minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
            input: n.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      qi = Ao("$ZodCheckMultipleOf", (e, t) => {
        Ji.init(e, t), e._zod.onattach.push(e => {
          var r;
          (r = e._zod.bag).multipleOf ?? (r.multipleOf = t.value);
        }), e._zod.check = r => {
          if (typeof r.value != typeof t.value) throw new Error("Cannot mix number and bigint in multiple_of check.");
          ("bigint" == typeof r.value ? r.value % t.value === BigInt(0) : 0 === function (e, t) {
            const r = e / t,
              n = Math.round(r),
              s = Number.EPSILON * Math.max(Math.abs(r), 1);
            return Math.abs(r - n) < s ? 0 : r - n;
          }(r.value, t.value)) || r.issues.push({
            origin: typeof r.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Ui = Ao("$ZodCheckNumberFormat", (e, t) => {
        Ji.init(e, t), t.format = t.format || "float64";
        const r = t.format?.includes("int"),
          n = r ? "int" : "number",
          [s, o] = Pi[t.format];
        e._zod.onattach.push(e => {
          const n = e._zod.bag;
          n.format = t.format, n.minimum = s, n.maximum = o, r && (n.pattern = ni);
        }), e._zod.check = i => {
          const a = i.value;
          if (r) {
            if (!Number.isInteger(a)) return void i.issues.push({
              expected: n,
              format: t.format,
              code: "invalid_type",
              continue: !1,
              input: a,
              inst: e
            });
            if (!Number.isSafeInteger(a)) return void (a > 0 ? i.issues.push({
              input: a,
              code: "too_big",
              maximum: Number.MAX_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              inclusive: !0,
              continue: !t.abort
            }) : i.issues.push({
              input: a,
              code: "too_small",
              minimum: Number.MIN_SAFE_INTEGER,
              note: "Integers must be within the safe integer range.",
              inst: e,
              origin: n,
              inclusive: !0,
              continue: !t.abort
            }));
          }
          a < s && i.issues.push({
            origin: "number",
            input: a,
            code: "too_small",
            minimum: s,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          }), a > o && i.issues.push({
            origin: "number",
            input: a,
            code: "too_big",
            maximum: o,
            inclusive: !0,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Bi = Ao("$ZodCheckMaxLength", (e, t) => {
        var r;
        Ji.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !pi(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
          t.maximum < r && (e._zod.bag.maximum = t.maximum);
        }), e._zod.check = r => {
          const n = r.value;
          if (n.length <= t.maximum) return;
          const s = Ni(n);
          r.issues.push({
            origin: s,
            code: "too_big",
            maximum: t.maximum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      zi = Ao("$ZodCheckMinLength", (e, t) => {
        var r;
        Ji.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !pi(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
          t.minimum > r && (e._zod.bag.minimum = t.minimum);
        }), e._zod.check = r => {
          const n = r.value;
          if (n.length >= t.minimum) return;
          const s = Ni(n);
          r.issues.push({
            origin: s,
            code: "too_small",
            minimum: t.minimum,
            inclusive: !0,
            input: n,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Li = Ao("$ZodCheckLengthEquals", (e, t) => {
        var r;
        Ji.init(e, t), (r = e._zod.def).when ?? (r.when = e => {
          const t = e.value;
          return !pi(t) && void 0 !== t.length;
        }), e._zod.onattach.push(e => {
          const r = e._zod.bag;
          r.minimum = t.length, r.maximum = t.length, r.length = t.length;
        }), e._zod.check = r => {
          const n = r.value,
            s = n.length;
          if (s === t.length) return;
          const o = Ni(n),
            i = s > t.length;
          r.issues.push({
            origin: o,
            ...(i ? {
              code: "too_big",
              maximum: t.length
            } : {
              code: "too_small",
              minimum: t.length
            }),
            inclusive: !0,
            exact: !0,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Vi = Ao("$ZodCheckStringFormat", (e, t) => {
        var r, n;
        Ji.init(e, t), e._zod.onattach.push(e => {
          const r = e._zod.bag;
          r.format = t.format, t.pattern && (r.patterns ?? (r.patterns = new Set()), r.patterns.add(t.pattern));
        }), t.pattern ? (r = e._zod).check ?? (r.check = r => {
          t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: t.format,
            input: r.value,
            ...(t.pattern ? {
              pattern: t.pattern.toString()
            } : {}),
            inst: e,
            continue: !t.abort
          });
        }) : (n = e._zod).check ?? (n.check = () => {});
      }),
      Ki = Ao("$ZodCheckRegex", (e, t) => {
        Vi.init(e, t), e._zod.check = r => {
          t.pattern.lastIndex = 0, t.pattern.test(r.value) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "regex",
            input: r.value,
            pattern: t.pattern.toString(),
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Wi = Ao("$ZodCheckLowerCase", (e, t) => {
        t.pattern ?? (t.pattern = ai), Vi.init(e, t);
      }),
      Hi = Ao("$ZodCheckUpperCase", (e, t) => {
        t.pattern ?? (t.pattern = ci), Vi.init(e, t);
      }),
      Yi = Ao("$ZodCheckIncludes", (e, t) => {
        Ji.init(e, t);
        const r = xi(t.includes),
          n = new RegExp("number" == typeof t.position ? `^.{${t.position}}${r}` : r);
        t.pattern = n, e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(n);
        }), e._zod.check = r => {
          r.value.includes(t.includes, t.position) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Zi = Ao("$ZodCheckStartsWith", (e, t) => {
        Ji.init(e, t);
        const r = new RegExp(`^${xi(t.prefix)}.*`);
        t.pattern ?? (t.pattern = r), e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
        }), e._zod.check = r => {
          r.value.startsWith(t.prefix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      }),
      Gi = Ao("$ZodCheckEndsWith", (e, t) => {
        Ji.init(e, t);
        const r = new RegExp(`.*${xi(t.suffix)}$`);
        t.pattern ?? (t.pattern = r), e._zod.onattach.push(e => {
          const t = e._zod.bag;
          t.patterns ?? (t.patterns = new Set()), t.patterns.add(r);
        }), e._zod.check = r => {
          r.value.endsWith(t.suffix) || r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: r.value,
            inst: e,
            continue: !t.abort
          });
        };
      });
    const Xi = Ao("$ZodCheckOverwrite", (e, t) => {
      Ji.init(e, t), e._zod.check = e => {
        e.value = t.tx(e.value);
      };
    });
    class Qi {
      constructor(e = []) {
        this.content = [], this.indent = 0, this && (this.args = e);
      }
      indented(e) {
        this.indent += 1, e(this), this.indent -= 1;
      }
      write(e) {
        if ("function" == typeof e) return e(this, {
          execution: "sync"
        }), void e(this, {
          execution: "async"
        });
        const t = e.split("\n").filter(e => e),
          r = Math.min(...t.map(e => e.length - e.trimStart().length)),
          n = t.map(e => e.slice(r)).map(e => " ".repeat(2 * this.indent) + e);
        for (const e of n) this.content.push(e);
      }
      compile() {
        const e = Function,
          t = this?.args;
        return new e(...t, [...(this?.content ?? [""]).map(e => `  ${e}`)].join("\n"));
      }
    }
    const ea = (e, t) => {
        e.name = "$ZodError", Object.defineProperty(e, "_zod", {
          value: e._zod,
          enumerable: !1
        }), Object.defineProperty(e, "issues", {
          value: t,
          enumerable: !1
        }), e.message = JSON.stringify(t, li, 2), Object.defineProperty(e, "toString", {
          value: () => e.message,
          enumerable: !1
        });
      },
      ta = Ao("$ZodError", ea),
      ra = Ao("$ZodError", ea, {
        Parent: Error
      });