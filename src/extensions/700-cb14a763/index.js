"use strict";

exports.id = 700, exports.ids = [700], exports.modules = {
  12319(e, n, o) {
    o.d(n, {
      fromTokenFile: () => d
    });
    var r = o(97464),
      t = o(63725),
      i = o(44698),
      s = o(73024);
    const a = "AWS_WEB_IDENTITY_TOKEN_FILE",
      d = (e = {}) => async n => {
        e.logger?.debug("@aws-sdk/credential-provider-web-identity - fromTokenFile");
        const d = e?.webIdentityTokenFile ?? process.env[a],
          l = e?.roleArn ?? process.env.AWS_ROLE_ARN,
          c = e?.roleSessionName ?? process.env.AWS_ROLE_SESSION_NAME;
        if (!d || !l) throw new t.C("Web identity configuration not specified", {
          logger: e.logger
        });
        const g = await (e => async n => {
          e.logger?.debug("@aws-sdk/credential-provider-web-identity - fromWebToken");
          const {
            roleArn: r,
            roleSessionName: t,
            webIdentityToken: i,
            providerId: s,
            policyArns: a,
            policy: d,
            durationSeconds: l
          } = e;
          let {
            roleAssumerWithWebIdentity: c
          } = e;
          if (!c) {
            const {
              getDefaultRoleAssumerWithWebIdentity: r
            } = await Promise.all([o.e(517), o.e(33), o.e(891)]).then(o.t.bind(o, 97033, 23));
            c = r({
              ...e.clientConfig,
              credentialProviderLogger: e.logger,
              parentClientConfig: {
                ...n?.callerClientConfig,
                ...e.parentClientConfig
              }
            }, e.clientPlugins);
          }
          return c({
            RoleArn: r,
            RoleSessionName: t ?? `aws-sdk-js-session-${Date.now()}`,
            WebIdentityToken: i,
            ProviderId: s,
            PolicyArns: a,
            Policy: d,
            DurationSeconds: l
          });
        })({
          ...e,
          webIdentityToken: i.Z?.getTokenRecord?.()[d] ?? (0, s.readFileSync)(d, {
            encoding: "ascii"
          }),
          roleArn: l,
          roleSessionName: c
        })(n);
        return d === process.env[a] && (0, r.setCredentialFeature)(g, "CREDENTIALS_ENV_VARS_STS_WEB_ID_TOKEN", "h"), g;
      };
  },
  44698(e, n, o) {
    var r = o(47646),
      t = o(85004);
    const i = {
      getFileRecord: () => t.Jj,
      interceptFile(e, n) {
        t.Jj[e] = Promise.resolve(n);
      },
      getTokenRecord: () => r.a,
      interceptToken(e, n) {
        r.a[e] = n;
      }
    };
    o.d(n, ["Z", 0, i]);
  },
  56589(e, n, o) {
    var r = o(76982),
      t = o(16928),
      i = o(44988);
    o.d(n, ["C", 0, e => {
      const n = (0, r.createHash)("sha1").update(e).digest("hex");
      return (0, t.join)((0, i.R)(), ".aws", "sso", "cache", `${n}.json`);
    }]);
  },
  47646(e, n, o) {
    var r = o(91943),
      t = o(56589);
    const i = {};
    o.d(n, ["a", 0, i, "v", 0, async e => {
      if (i[e]) return i[e];
      const n = (0, t.C)(e),
        o = await (0, r.readFile)(n, "utf8");
      return JSON.parse(o);
    }]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/700.js.map
