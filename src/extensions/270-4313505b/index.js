"use strict";

exports.id = 270, exports.ids = [270], exports.modules = {
  61889(e, s, o) {
    o.d(s, {
      fromSSO: () => N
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
      p = async (e = {}) => (0, g.TA)(e.configFilepath ?? (0, r.g)()).then(l.A).then(c).catch(f);
    var d = o(97464),
      h = o(38353);
    class w extends h.m {
      name = "TokenProviderError";
      constructor(e, s = !0) {
        super(e, s), Object.setPrototypeOf(this, w.prototype);
      }
    }
    var u = o(47646);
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
        if (e.expiration && e.expiration.getTime() < Date.now()) throw new w(`Token is expired. ${C}`, !1);
      },
      k = (e, s, o = !1) => {
        if (void 0 === s) throw new w(`Value not present for '${e}' in SSO Token${o ? ". Cannot refresh" : ""}. ${C}`, !1);
      };
    var m = o(56589),
      y = o(73024);
    const {
        writeFile: T
      } = y.promises,
      x = new Date(0),
      O = (e = {}) => async ({
        callerClientConfig: s
      } = {}) => {
        e.logger?.debug("@aws-sdk/token-providers - fromSso");
        const o = await (0, i.Y)(e),
          t = (0, n.Bz)({
            profile: e.profile ?? s?.profile
          }),
          r = o[t];
        if (!r) throw new w(`Profile '${t}' could not be found in shared credentials file.`, !1);
        if (!r.sso_session) throw new w(`Profile '${t}' is missing required property 'sso_session'.`);
        const a = r.sso_session,
          c = (await p(e))[a];
        if (!c) throw new w(`Sso session '${a}' could not be found in shared credentials file.`, !1);
        for (const e of ["sso_start_url", "sso_region"]) if (!c[e]) throw new w(`Sso session '${a}' is missing required property '${e}'.`, !1);
        c.sso_start_url;
        const l = c.sso_region;
        let g;
        try {
          g = await (0, u.v)(a);
        } catch (e) {
          throw new w(`The SSO session token associated with profile=${t} was not found or is invalid. ${C}`, !1);
        }
        k("accessToken", g.accessToken), k("expiresAt", g.expiresAt);
        const {
            accessToken: f,
            expiresAt: d
          } = g,
          h = {
            token: f,
            expiration: new Date(d)
          };
        if (h.expiration.getTime() - Date.now() > 3e5) return h;
        if (Date.now() - x.getTime() < 3e4) return _(h), h;
        k("clientId", g.clientId, !0), k("clientSecret", g.clientSecret, !0), k("refreshToken", g.refreshToken, !0);
        try {
          x.setTime(Date.now());
          const o = await S(g, l, e, s);
          k("accessToken", o.accessToken), k("expiresIn", o.expiresIn);
          const t = new Date(Date.now() + 1e3 * o.expiresIn);
          try {
            await ((e, s) => {
              const o = (0, m.C)(e),
                t = JSON.stringify(s, null, 2);
              return T(o, t);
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
          return _(h), h;
        }
      },
      I = !1,
      A = async ({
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
        filepath: p,
        configFilepath: h,
        ignoreCache: w,
        logger: C
      }) => {
        let S;
        const _ = "To refresh this SSO session run aws sso login with the corresponding profile.";
        if (s) try {
          const e = await O({
            profile: f,
            filepath: p,
            configFilepath: h,
            ignoreCache: w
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
          S = await (0, u.v)(e);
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
            accessToken: k
          } = S,
          {
            SSOClient: m,
            GetRoleCredentialsCommand: y
          } = await Promise.all([o.e(517), o.e(538)]).then(o.bind(o, 10664)),
          T = a || new m(Object.assign({}, c ?? {}, {
            logger: c?.logger ?? g?.logger ?? l?.logger,
            region: c?.region ?? i,
            userAgentAppId: c?.userAgentAppId ?? g?.userAgentAppId ?? l?.userAgentAppId
          }));
        let x;
        try {
          x = await T.send(new y({
            accountId: n,
            roleName: r,
            accessToken: k
          }));
        } catch (e) {
          throw new t.C(e, {
            tryNextLink: I,
            logger: C
          });
        }
        const {
          roleCredentials: {
            accessKeyId: A,
            secretAccessKey: N,
            sessionToken: v,
            expiration: $,
            credentialScope: R,
            accountId: D
          } = {}
        } = x;
        if (!(A && N && v && $)) throw new t.C("SSO returns an invalid temporary credential.", {
          tryNextLink: I,
          logger: C
        });
        const b = {
          accessKeyId: A,
          secretAccessKey: N,
          sessionToken: v,
          expiration: new Date($),
          ...(R && {
            credentialScope: R
          }),
          ...(D && {
            accountId: D
          })
        };
        return s ? (0, d.setCredentialFeature)(b, "CREDENTIALS_SSO", "s") : (0, d.setCredentialFeature)(b, "CREDENTIALS_SSO_LEGACY", "u"), b;
      },
      N = (e = {}) => async ({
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
          if (o && r && a && c) return A({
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
          if (!(d = s) || "string" != typeof d.sso_start_url && "string" != typeof d.sso_account_id && "string" != typeof d.sso_session && "string" != typeof d.sso_region && "string" != typeof d.sso_role_name) throw new t.C(`Profile ${f} is not configured with SSO credentials.`, {
            logger: e.logger
          });
          if (s?.sso_session) {
            const n = (await p(e))[s.sso_session],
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
            sso_session: h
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
          return A({
            ssoStartUrl: n,
            ssoSession: h,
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
        var d;
      };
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
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/270.js.map
