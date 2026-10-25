"use strict";

exports.id = 957, exports.ids = [338, 957], exports.modules = {
  73957(e, r, t) {
    t.d(r, {
      fromProcess: () => f
    });
    var s = t(29359),
      n = t(76964),
      o = t(63725),
      i = t(44698),
      c = t(31421),
      a = t(57975),
      d = t(97464);
    const l = async (e, r, t) => {
        const s = r[e];
        if (!r[e]) throw new o.C(`Profile ${e} could not be found in shared credentials file.`, {
          logger: t
        });
        {
          const n = s.credential_process;
          if (void 0 === n) throw new o.C(`Profile ${e} did not contain credential_process.`, {
            logger: t
          });
          {
            const s = (0, a.promisify)(i.Z?.getTokenRecord?.().exec ?? c.exec);
            try {
              const {
                stdout: t
              } = await s(n);
              let o;
              try {
                o = JSON.parse(t.trim());
              } catch {
                throw Error(`Profile ${e} credential_process returned invalid JSON.`);
              }
              return ((e, r, t) => {
                if (1 !== r.Version) throw Error(`Profile ${e} credential_process did not return Version 1.`);
                if (void 0 === r.AccessKeyId || void 0 === r.SecretAccessKey) throw Error(`Profile ${e} credential_process returned invalid credentials.`);
                if (r.Expiration) {
                  const t = new Date();
                  if (new Date(r.Expiration) < t) throw Error(`Profile ${e} credential_process returned expired credentials.`);
                }
                let s = r.AccountId;
                !s && t?.[e]?.aws_account_id && (s = t[e].aws_account_id);
                const n = {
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
                  ...(s && {
                    accountId: s
                  })
                };
                return (0, d.setCredentialFeature)(n, "CREDENTIALS_PROCESS", "w"), n;
              })(e, o, r);
            } catch (e) {
              throw new o.C(e.message, {
                logger: t
              });
            }
          }
        }
      },
      f = (e = {}) => async ({
        callerClientConfig: r
      } = {}) => {
        e.logger?.debug("@aws-sdk/credential-provider-process - fromProcess");
        const t = await (0, s.Y)(e);
        return l((0, n.Bz)({
          profile: e.profile ?? r?.profile
        }), t, e.logger);
      };
  },
  44698(e, r, t) {
    var s = t(47646),
      n = t(85004);
    const o = {
      getFileRecord: () => n.Jj,
      interceptFile(e, r) {
        n.Jj[e] = Promise.resolve(r);
      },
      getTokenRecord: () => s.a,
      interceptToken(e, r) {
        s.a[e] = r;
      }
    };
    t.d(r, ["Z", 0, o]);
  },
  95519(e, r, t) {
    var s = t(16928),
      n = t(44988);
    t.d(r, ["g", 0, () => process.env.AWS_CONFIG_FILE || (0, s.join)((0, n.R)(), ".aws", "config")]);
  },
  44988(e, r, t) {
    var s = t(70857),
      n = t(16928);
    const o = {};
    t.d(r, ["R", 0, () => {
      const {
        HOME: e,
        USERPROFILE: r,
        HOMEPATH: t,
        HOMEDRIVE: i = `C:${n.sep}`
      } = process.env;
      if (e) return e;
      if (r) return r;
      if (t) return `${i}${t}`;
      const c = process && process.geteuid ? `${process.geteuid()}` : "DEFAULT";
      return o[c] || (o[c] = (0, s.homedir)()), o[c];
    }]);
  },
  56589(e, r, t) {
    var s = t(76982),
      n = t(16928),
      o = t(44988);
    t.d(r, ["C", 0, e => {
      const r = (0, s.createHash)("sha1").update(e).digest("hex");
      return (0, n.join)((0, o.R)(), ".aws", "sso", "cache", `${r}.json`);
    }]);
  },
  47646(e, r, t) {
    var s = t(91943),
      n = t(56589);
    const o = {};
    t.d(r, ["a", 0, o, "v", 0, async e => {
      if (o[e]) return o[e];
      const r = (0, n.C)(e),
        t = await (0, s.readFile)(r, "utf8");
      return JSON.parse(t);
    }]);
  },
  61247(e, r, t) {
    t.d(r, {
      p: () => u
    });
    var s = t(16928),
      n = t(65835);
    const o = e => Object.entries(e).filter(([e]) => {
      const r = e.indexOf(".");
      return -1 !== r && Object.values(n.I).includes(e.substring(0, r));
    }).reduce((e, [r, t]) => {
      const s = r.indexOf(".");
      return e[r.substring(0, s) === n.I.PROFILE ? r.substring(s + 1) : r] = t, e;
    }, {
      ...(e.default && {
        default: e.default
      })
    });
    var i = t(95519),
      c = t(44988);
    const a = () => process.env.AWS_SHARED_CREDENTIALS_FILE || (0, s.join)((0, c.R)(), ".aws", "credentials");
    var d = t(74285),
      l = t(85004);
    const f = () => ({}),
      u = async (e = {}) => {
        const {
            filepath: r = a(),
            configFilepath: t = (0, i.g)()
          } = e,
          n = (0, c.R)();
        let u = r;
        r.startsWith("~/") && (u = (0, s.join)(n, r.slice(2)));
        let p = t;
        t.startsWith("~/") && (p = (0, s.join)(n, t.slice(2)));
        const g = await Promise.all([(0, l.TA)(p, {
          ignoreCache: e.ignoreCache
        }).then(d.A).then(o).catch(f), (0, l.TA)(u, {
          ignoreCache: e.ignoreCache
        }).then(d.A).catch(f)]);
        return {
          configFile: g[0],
          credentialsFile: g[1]
        };
      };
  },
  74285(e, r, t) {
    var s = t(65835);
    const n = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
      o = ["__proto__", "profile __proto__"];
    t.d(r, ["A", 0, e => {
      const r = {};
      let t, i;
      for (const c of e.split(/\r?\n/)) {
        const e = c.split(/(^|\s)[;#]/)[0].trim();
        if ("[" === e[0] && "]" === e[e.length - 1]) {
          t = void 0, i = void 0;
          const r = e.substring(1, e.length - 1),
            c = n.exec(r);
          if (c) {
            const [, e,, r] = c;
            Object.values(s.I).includes(e) && (t = [e, r].join("."));
          } else t = r;
          if (o.includes(r)) throw new Error(`Found invalid profile name "${r}"`);
        } else if (t) {
          const s = e.indexOf("=");
          if (![0, -1].includes(s)) {
            const [n, o] = [e.substring(0, s).trim(), e.substring(s + 1).trim()];
            if ("" === o) i = n;else {
              i && c.trimStart() === c && (i = void 0), r[t] = r[t] || {};
              const e = i ? [i, n].join(".") : n;
              r[t][e] = o;
            }
          }
        }
      }
      return r;
    }]);
  },
  29359(e, r, t) {
    t.d(r, {
      Y: () => n
    });
    var s = t(61247);
    const n = async e => {
      const r = await (0, s.p)(e);
      return ((...e) => {
        const r = {};
        for (const t of e) for (const [e, s] of Object.entries(t)) void 0 !== r[e] ? Object.assign(r[e], s) : r[e] = s;
        return r;
      })(r.configFile, r.credentialsFile);
    };
  },
  85004(e, r, t) {
    var s = t(51455);
    const n = {},
      o = {};
    t.d(r, ["Jj", 0, o, "TA", 0, (e, r) => void 0 !== o[e] ? o[e] : (n[e] && !r?.ignoreCache || (n[e] = (0, s.readFile)(e, "utf8")), n[e])]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/957.js.map
