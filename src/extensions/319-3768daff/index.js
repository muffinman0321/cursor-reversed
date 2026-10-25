"use strict";

exports.id = 319, exports.ids = [319, 700], exports.modules = {
  12319(e, r, n) {
    n.d(r, {
      fromTokenFile: () => a
    });
    var o = n(97464),
      t = n(63725),
      i = n(44698),
      s = n(73024);
    const d = "AWS_WEB_IDENTITY_TOKEN_FILE",
      a = (e = {}) => async r => {
        e.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
        const a = e?.webIdentityTokenFile ?? process.env[d],
          c = e?.roleArn ?? process.env.AWS_ROLE_ARN,
          l = e?.roleSessionName ?? process.env.AWS_ROLE_SESSION_NAME;
        if (!a || !c) throw new t.C("Web identity configuration not specified", {
          logger: e.logger
        });
        const g = await (e => async r => {
          e.logger?.debug("@aws-sdk/credential-provider-web-identity - fromWebToken");
          const {
            roleArn: o,
            roleSessionName: t,
            webIdentityToken: i,
            providerId: s,
            policyArns: d,
            policy: a,
            durationSeconds: c
          } = e;
          let {
            roleAssumerWithWebIdentity: l
          } = e;
          if (!l) {
            const {
              getDefaultRoleAssumerWithWebIdentity: o
            } = await Promise.all([n.e(517), n.e(33), n.e(891)]).then(n.t.bind(n, 97033, 23));
            l = o({
              ...e.clientConfig,
              credentialProviderLogger: e.logger,
              parentClientConfig: {
                ...r?.callerClientConfig,
                ...e.parentClientConfig
              }
            }, e.clientPlugins);
          }
          return l({
            RoleArn: o,
            RoleSessionName: t ?? `aws-sdk-js-session-${Date.now()}`,
            WebIdentityToken: i,
            ProviderId: s,
            PolicyArns: d,
            Policy: a,
            DurationSeconds: c
          });
        })({
          ...e,
          webIdentityToken: i.Z?.getTokenRecord?.()[a] ?? (0, s.readFileSync)(a, {
            encoding: "ascii"
          }),
          roleArn: c,
          roleSessionName: l
        })(r);
        return a === process.env[d] && (0, o.setCredentialFeature)(g, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h"), g;
      };
  },
  44698(e, r, n) {
    var o = n(47646),
      t = n(85004);
    const i = {
      getFileRecord: () => t.Jj,
      interceptFile(e, r) {
        t.Jj[e] = Promise.resolve(r);
      },
      getTokenRecord: () => o.a,
      interceptToken(e, r) {
        o.a[e] = r;
      }
    };
    n.d(r, ["Z", 0, i]);
  },
  44988(e, r, n) {
    var o = n(70857),
      t = n(16928);
    const i = {};
    n.d(r, ["R", 0, () => {
      const {
        HOME: e,
        USERPROFILE: r,
        HOMEPATH: n,
        HOMEDRIVE: s = `C:${t.sep}`
      } = process.env;
      if (e) return e;
      if (r) return r;
      if (n) return `${s}${n}`;
      const d = process && process.geteuid ? `${process.geteuid()}` : "DEFAULT";
      return i[d] || (i[d] = (0, o.homedir)()), i[d];
    }]);
  },
  56589(e, r, n) {
    var o = n(76982),
      t = n(16928),
      i = n(44988);
    n.d(r, ["C", 0, e => {
      const r = (0, o.createHash)("sha1").update(e).digest("hex");
      return (0, t.join)((0, i.R)(), ".aws", "sso", "cache", `${r}.json`);
    }]);
  },
  47646(e, r, n) {
    var o = n(91943),
      t = n(56589);
    const i = {};
    n.d(r, ["a", 0, i, "v", 0, async e => {
      if (i[e]) return i[e];
      const r = (0, t.C)(e),
        n = await (0, o.readFile)(r, "utf8");
      return JSON.parse(n);
    }]);
  },
  85004(e, r, n) {
    var o = n(51455);
    const t = {},
      i = {};
    n.d(r, ["Jj", 0, i, "TA", 0, (e, r) => void 0 !== i[e] ? i[e] : (t[e] && !r?.ignoreCache || (t[e] = (0, o.readFile)(e, "utf8")), t[e])]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/319.js.map
