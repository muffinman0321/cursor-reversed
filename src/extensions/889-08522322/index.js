"use strict";

exports.id = 889, exports.ids = [270, 889], exports.modules = {
  61889(e, s, o) {
    o.d(s, {
      fromSSO: () => x
    });
    var t = o(63725),
      n = o(76964),
      i = o(29359),
      r = o(95519),
      a = o(65835);
    const c = e => Object.entries(e).filter(([e]) => e.startsWith(a.I.SSO_SESSION + ".")).reduce((e, [s, o]) => ({
      ...e,
      [s.substring(s.indexOf(".") + 1)]: o
    }), {});
    var l = o(74285),
      g = o(85004);
    const f = () => ({}),
      d = async (e = {}) => (0, g.TA)(e.configFilepath ?? (0, r.g)()).then(l.A).then(c).catch(f);
    var p = o(97464),
      u = o(38353);
    class h extends u.m {
      name = "TokenProviderError";
      constructor(e, s = !0) {
        super(e, s), Object.setPrototypeOf(this, h.prototype);
      }
    }
    var w = o(47646);
    const C = "To refresh this SSO session run 'aws sso login' with the corresponding profile.",
      S = async (e, s, t = {}, n) => {
        const {
            CreateTokenCommand: i
          } = await Promise.all([o.e(517), o.e(478)]).then(o.t.bind(o, 972, 23)),
          r = await (async (e, s = {}, t) => {
            const {
                SSOOIDCClient: n
              } = await Promise.all([o.e(517), o.e(478)]).then(o.t.bind(o, 972, 23)),
              i = e => s.clientConfig?.[e] ?? s.parentClientConfig?.[e] ?? t?.[e];
            return new n(Object.assign({}, s.clientConfig ?? {}, {
              region: e ?? s.clientConfig?.region,
              logger: i("logger"),
              userAgentAppId: i("userAgentAppId")
            }));
          })(s, t, n);
        return r.send(new i({
          clientId: e.clientId,
          clientSecret: e.clientSecret,
          refreshToken: e.refreshToken,
          grantType: "refresh_token"
        }));
      },
      _ = e => {
        if (e.expiration && e.expiration.getTime() < Date.now()) throw new h(`Token is expired. ${C}`, !1);
      },
      m = (e, s, o = !1) => {
        if (void 0 === s) throw new h(`Value not present for '${e}' in SSO Token${o ? ". Cannot refresh" : ""}. ${C}`, !1);
      };
    var O = o(56589),
      T = o(73024);
    const {
        writeFile: A
      } = T.promises,
      k = new Date(0),
      y = (e = {}) => async ({
        callerClientConfig: s
      } = {}) => {
        e.logger?.debug("@aws-sdk/token-providers - fromSso");
        const o = await (0, i.Y)(e),
          t = (0, n.Bz)({
            profile: e.profile ?? s?.profile
          }),
          r = o[t];
        if (!r) throw new h(`Profile '${t}' could not be found in shared credentials file.`, !1);
        if (!r.sso_session) throw new h(`Profile '${t}' is missing required property 'sso_session'.`);
        const a = r.sso_session,
          c = (await d(e))[a];
        if (!c) throw new h(`Sso session '${a}' could not be found in shared credentials file.`, !1);
        for (const e of ["sso_start_url", "sso_region"]) if (!c[e]) throw new h(`Sso session '${a}' is missing required property '${e}'.`, !1);
        c.sso_start_url;
        const l = c.sso_region;
        let g;
        try {
          g = await (0, w.v)(a);
        } catch (e) {
          throw new h(`The SSO session token associated with profile=${t} was not found or is invalid. ${C}`, !1);
        }
        m("accessToken", g.accessToken), m("expiresAt", g.expiresAt);
        const {
            accessToken: f,
            expiresAt: p
          } = g,
          u = {
            token: f,
            expiration: new Date(p)
          };
        if (u.expiration.getTime() - Date.now() > 3e5) return u;
        if (Date.now() - k.getTime() < 3e4) return _(u), u;
        m("clientId", g.clientId, !0), m("clientSecret", g.clientSecret, !0), m("refreshToken", g.refreshToken, !0);
        try {
          k.setTime(Date.now());
          const o = await S(g, l, e, s);
          m("accessToken", o.accessToken), m("expiresIn", o.expiresIn);
          const t = new Date(Date.now() + 1e3 * o.expiresIn);
          try {
            await ((e, s) => {
              const o = (0, O.C)(e),
                t = JSON.stringify(s, null, 2);
              return A(o, t);
            })(a, {
              ...g,
              accessToken: o.accessToken,
              expiresAt: t.toISOString(),
              refreshToken: o.refreshToken
            });
          } catch (e) {}
          return {
            token: o.accessToken,
            expiration: t
          };
        } catch (e) {
          return _(u), u;
        }
      },
      I = !1,
      v = async ({
        ssoStartUrl: e,
        ssoSession: s,
        ssoAccountId: n,
        ssoRegion: i,
        ssoRoleName: r,
        ssoClient: a,
        clientConfig: c,
        parentClientConfig: l,
        callerClientConfig: g,
        profile: f,
        filepath: d,
        configFilepath: u,
        ignoreCache: h,
        logger: C
      }) => {
        let S;
        const _ = "To refresh this SSO session run aws sso login with the corresponding profile.";
        if (s) try {
          const e = await y({
            profile: f,
            filepath: d,
            configFilepath: u,
            ignoreCache: h
          })();
          S = {
            accessToken: e.token,
            expiresAt: new Date(e.expiration).toISOString()
          };
        } catch (e) {
          throw new t.C(e.message, {
            tryNextLink: I,
            logger: C
          });
        } else try {
          S = await (0, w.v)(e);
        } catch (e) {
          throw new t.C(`The SSO session associated with this profile is invalid. ${_}`, {
            tryNextLink: I,
            logger: C
          });
        }
        if (new Date(S.expiresAt).getTime() - Date.now() <= 0) throw new t.C(`The SSO session associated with this profile has expired. ${_}`, {
          tryNextLink: I,
          logger: C
        });
        const {
            accessToken: m
          } = S,
          {
            SSOClient: O,
            GetRoleCredentialsCommand: T
          } = await Promise.all([o.e(517), o.e(538)]).then(o.bind(o, 10664)),
          A = a || new O(Object.assign({}, c ?? {}, {
            logger: c?.logger ?? g?.logger ?? l?.logger,
            region: c?.region ?? i,
            userAgentAppId: c?.userAgentAppId ?? g?.userAgentAppId ?? l?.userAgentAppId
          }));
        let k;
        try {
          k = await A.send(new T({
            accountId: n,
            roleName: r,
            accessToken: m
          }));
        } catch (e) {
          throw new t.C(e, {
            tryNextLink: I,
            logger: C
          });
        }
        const {
          roleCredentials: {
            accessKeyId: v,
            secretAccessKey: x,
            sessionToken: R,
            expiration: $,
            credentialScope: b,
            accountId: F
          } = {}
        } = k;
        if (!(v && x && R && $)) throw new t.C("SSO returns an invalid temporary credential.", {
          tryNextLink: I,
          logger: C
        });
        const N = {
          accessKeyId: v,
          secretAccessKey: x,
          sessionToken: R,
          expiration: new Date($),
          ...(b && {
            credentialScope: b
          }),
          ...(F && {
            accountId: F
          })
        };
        return s ? (0, p.setCredentialFeature)(N, "CREDENTIALS_SSO", "s") : (0, p.setCredentialFeature)(N, "CREDENTIALS_SSO_LEGACY", "u"), N;
      },
      x = (e = {}) => async ({
        callerClientConfig: s
      } = {}) => {
        e.logger?.debug("@aws-sdk/credential-provider-sso - fromSSO");
        const {
            ssoStartUrl: o,
            ssoAccountId: r,
            ssoRegion: a,
            ssoRoleName: c,
            ssoSession: l
          } = e,
          {
            ssoClient: g
          } = e,
          f = (0, n.Bz)({
            profile: e.profile ?? s?.profile
          });
        if (o || r || a || c || l) {
          if (o && r && a && c) return v({
            ssoStartUrl: o,
            ssoSession: l,
            ssoAccountId: r,
            ssoRegion: a,
            ssoRoleName: c,
            ssoClient: g,
            clientConfig: e.clientConfig,
            parentClientConfig: e.parentClientConfig,
            callerClientConfig: e.callerClientConfig,
            profile: f,
            filepath: e.filepath,
            configFilepath: e.configFilepath,
            ignoreCache: e.ignoreCache,
            logger: e.logger
          });
          throw new t.C('Incomplete configuration. The fromSSO() argument hash must include "ssoStartUrl", "ssoAccountId", "ssoRegion", "ssoRoleName"', {
            tryNextLink: !1,
            logger: e.logger
          });
        }
        {
          const s = (await (0, i.Y)(e))[f];
          if (!s) throw new t.C(`Profile ${f} was not found.`, {
            logger: e.logger
          });
          if (!(p = s) || "string" != typeof p.sso_start_url && "string" != typeof p.sso_account_id && "string" != typeof p.sso_session && "string" != typeof p.sso_region && "string" != typeof p.sso_role_name) throw new t.C(`Profile ${f} is not configured with SSO credentials.`, {
            logger: e.logger
          });
          if (s?.sso_session) {
            const n = (await d(e))[s.sso_session],
              i = ` configurations in profile ${f} and sso-session ${s.sso_session}`;
            if (a && a !== n.sso_region) throw new t.C("Conflicting SSO region" + i, {
              tryNextLink: !1,
              logger: e.logger
            });
            if (o && o !== n.sso_start_url) throw new t.C("Conflicting SSO start_url" + i, {
              tryNextLink: !1,
              logger: e.logger
            });
            s.sso_region = n.sso_region, s.sso_start_url = n.sso_start_url;
          }
          const {
            sso_start_url: n,
            sso_account_id: r,
            sso_region: c,
            sso_role_name: l,
            sso_session: u
          } = ((e, s) => {
            const {
              sso_start_url: o,
              sso_account_id: n,
              sso_region: i,
              sso_role_name: r
            } = e;
            if (!(o && n && i && r)) throw new t.C(`Profile is configured with invalid SSO credentials. Required parameters "sso_account_id", "sso_region", "sso_role_name", "sso_start_url". Got ${Object.keys(e).join(", ")}\nReference: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-sso.html`, {
              tryNextLink: !1,
              logger: s
            });
            return e;
          })(s, e.logger);
          return v({
            ssoStartUrl: n,
            ssoSession: u,
            ssoAccountId: r,
            ssoRegion: c,
            ssoRoleName: l,
            ssoClient: g,
            clientConfig: e.clientConfig,
            parentClientConfig: e.parentClientConfig,
            callerClientConfig: e.callerClientConfig,
            profile: f,
            filepath: e.filepath,
            configFilepath: e.configFilepath,
            ignoreCache: e.ignoreCache,
            logger: e.logger
          });
        }
        var p;
      };
  },
  95519(e, s, o) {
    var t = o(16928),
      n = o(44988);
    o.d(s, ["g", 0, () => process.env.AWS_CONFIG_FILE || (0, t.join)((0, n.R)(), ".aws", "config")]);
  },
  44988(e, s, o) {
    var t = o(70857),
      n = o(16928);
    const i = {};
    o.d(s, ["R", 0, () => {
      const {
        HOME: e,
        USERPROFILE: s,
        HOMEPATH: o,
        HOMEDRIVE: r = `C:${n.sep}`
      } = process.env;
      if (e) return e;
      if (s) return s;
      if (o) return `${r}${o}`;
      const a = process && process.geteuid ? `${process.geteuid()}` : "DEFAULT";
      return i[a] || (i[a] = (0, t.homedir)()), i[a];
    }]);
  },
  56589(e, s, o) {
    var t = o(76982),
      n = o(16928),
      i = o(44988);
    o.d(s, ["C", 0, e => {
      const s = (0, t.createHash)("sha1").update(e).digest("hex");
      return (0, n.join)((0, i.R)(), ".aws", "sso", "cache", `${s}.json`);
    }]);
  },
  47646(e, s, o) {
    var t = o(91943),
      n = o(56589);
    const i = {};
    o.d(s, ["a", 0, i, "v", 0, async e => {
      if (i[e]) return i[e];
      const s = (0, n.C)(e),
        o = await (0, t.readFile)(s, "utf8");
      return JSON.parse(o);
    }]);
  },
  61247(e, s, o) {
    o.d(s, {
      p: () => d
    });
    var t = o(16928),
      n = o(65835);
    const i = e => Object.entries(e).filter(([e]) => {
      const s = e.indexOf(".");
      return -1 !== s && Object.values(n.I).includes(e.substring(0, s));
    }).reduce((e, [s, o]) => {
      const t = s.indexOf(".");
      return e[s.substring(0, t) === n.I.PROFILE ? s.substring(t + 1) : s] = o, e;
    }, {
      ...(e.default && {
        default: e.default
      })
    });
    var r = o(95519),
      a = o(44988);
    const c = () => process.env.AWS_SHARED_CREDENTIALS_FILE || (0, t.join)((0, a.R)(), ".aws", "credentials");
    var l = o(74285),
      g = o(85004);
    const f = () => ({}),
      d = async (e = {}) => {
        const {
            filepath: s = c(),
            configFilepath: o = (0, r.g)()
          } = e,
          n = (0, a.R)();
        let d = s;
        s.startsWith("~/") && (d = (0, t.join)(n, s.slice(2)));
        let p = o;
        o.startsWith("~/") && (p = (0, t.join)(n, o.slice(2)));
        const u = await Promise.all([(0, g.TA)(p, {
          ignoreCache: e.ignoreCache
        }).then(l.A).then(i).catch(f), (0, g.TA)(d, {
          ignoreCache: e.ignoreCache
        }).then(l.A).catch(f)]);
        return {
          configFile: u[0],
          credentialsFile: u[1]
        };
      };
  },
  74285(e, s, o) {
    var t = o(65835);
    const n = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
      i = ["__proto__", "profile __proto__"];
    o.d(s, ["A", 0, e => {
      const s = {};
      let o, r;
      for (const a of e.split(/\r?\n/)) {
        const e = a.split(/(^|\s)[;#]/)[0].trim();
        if ("[" === e[0] && "]" === e[e.length - 1]) {
          o = void 0, r = void 0;
          const s = e.substring(1, e.length - 1),
            a = n.exec(s);
          if (a) {
            const [, e,, s] = a;
            Object.values(t.I).includes(e) && (o = [e, s].join("."));
          } else o = s;
          if (i.includes(s)) throw new Error(`Found invalid profile name "${s}"`);
        } else if (o) {
          const t = e.indexOf("=");
          if (![0, -1].includes(t)) {
            const [n, i] = [e.substring(0, t).trim(), e.substring(t + 1).trim()];
            if ("" === i) r = n;else {
              r && a.trimStart() === a && (r = void 0), s[o] = s[o] || {};
              const e = r ? [r, n].join(".") : n;
              s[o][e] = i;
            }
          }
        }
      }
      return s;
    }]);
  },
  29359(e, s, o) {
    o.d(s, {
      Y: () => n
    });
    var t = o(61247);
    const n = async e => {
      const s = await (0, t.p)(e);
      return ((...e) => {
        const s = {};
        for (const o of e) for (const [e, t] of Object.entries(o)) void 0 !== s[e] ? Object.assign(s[e], t) : s[e] = t;
        return s;
      })(s.configFile, s.credentialsFile);
    };
  },
  85004(e, s, o) {
    var t = o(51455);
    const n = {},
      i = {};
    o.d(s, ["Jj", 0, i, "TA", 0, (e, s) => void 0 !== i[e] ? i[e] : (n[e] && !s?.ignoreCache || (n[e] = (0, t.readFile)(e, "utf8")), n[e])]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/889.js.map
