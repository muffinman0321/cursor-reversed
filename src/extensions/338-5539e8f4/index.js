"use strict";

exports.id = 338, exports.ids = [338], exports.modules = {
  73957(e, r, o) {
    o.d(r, {
      fromProcess: () => p
    });
    var t = o(29359),
      s = o(76964),
      i = o(63725),
      n = o(44698),
      c = o(31421),
      a = o(57975),
      d = o(97464);
    const l = async (e, r, o) => {
        const t = r[e];
        if (!r[e]) throw new i.C(`Profile ${e} could not be found in shared credentials file.`, {
          logger: o
        });
        {
          const s = t.credential_process;
          if (void 0 === s) throw new i.C(`Profile ${e} did not contain credential_process.`, {
            logger: o
          });
          {
            const t = (0, a.promisify)(n.Z?.getTokenRecord?.().exec ?? c.exec);
            try {
              const {
                stdout: o
              } = await t(s);
              let i;
              try {
                i = JSON.parse(o.trim());
              } catch {
                throw Error(`Profile ${e} credential_process returned invalid JSON.`);
              }
              return ((e, r, o) => {
                if (1 !== r.Version) throw Error(`Profile ${e} credential_process did not return Version 1.`);
                if (void 0 === r.AccessKeyId || void 0 === r.SecretAccessKey) throw Error(`Profile ${e} credential_process returned invalid credentials.`);
                if (r.Expiration) {
                  const o = new Date();
                  if (new Date(r.Expiration) < o) throw Error(`Profile ${e} credential_process returned expired credentials.`);
                }
                let t = r.AccountId;
                !t && o?.[e]?.aws_account_id && (t = o[e].aws_account_id);
                const s = {
                  accessKeyId: r.AccessKeyId,
                  secretAccessKey: r.SecretAccessKey,
                  ...(r.SessionToken && {
                    sessionToken: r.SessionToken
                  }),
                  ...(r.Expiration && {
                    expiration: new Date(r.Expiration)
                  }),
                  ...(r.CredentialScope && {
                    credentialScope: r.CredentialScope
                  }),
                  ...(t && {
                    accountId: t
                  })
                };
                return (0, d.setCredentialFeature)(s, "CREDENTIALS_PROCESS", "w"), s;
              })(e, i, r);
            } catch (e) {
              throw new i.C(e.message, {
                logger: o
              });
            }
          }
        }
      },
      p = (e = {}) => async ({
        callerClientConfig: r
      } = {}) => {
        e.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
        const o = await (0, t.Y)(e);
        return l((0, s.Bz)({
          profile: e.profile ?? r?.profile
        }), o, e.logger);
      };
  },
  44698(e, r, o) {
    var t = o(47646),
      s = o(85004);
    const i = {
      getFileRecord: () => s.Jj,
      interceptFile(e, r) {
        s.Jj[e] = Promise.resolve(r);
      },
      getTokenRecord: () => t.a,
      interceptToken(e, r) {
        t.a[e] = r;
      }
    };
    o.d(r, ["Z", 0, i]);
  },
  56589(e, r, o) {
    var t = o(76982),
      s = o(16928),
      i = o(44988);
    o.d(r, ["C", 0, e => {
      const r = (0, t.createHash)("sha1").update(e).digest("hex");
      return (0, s.join)((0, i.R)(), ".aws", "sso", "cache", `${r}.json`);
    }]);
  },
  47646(e, r, o) {
    var t = o(91943),
      s = o(56589);
    const i = {};
    o.d(r, ["a", 0, i, "v", 0, async e => {
      if (i[e]) return i[e];
      const r = (0, s.C)(e),
        o = await (0, t.readFile)(r, "utf8");
      return JSON.parse(o);
    }]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/338.js.map
