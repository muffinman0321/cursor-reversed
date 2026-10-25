"use strict";

exports.id = 891, exports.ids = [891], exports.modules = {
  50333(t, e, s) {
    s.d(e, {
      K: () => r
    });
    class r {
      method;
      protocol;
      hostname;
      port;
      path;
      query;
      headers;
      username;
      password;
      fragment;
      body;
      constructor(t) {
        this.method = t.method || "GET", this.hostname = t.hostname || "localhost", this.port = t.port, this.query = t.query || {}, this.headers = t.headers || {}, this.body = t.body, this.protocol = t.protocol ? ":" !== t.protocol.slice(-1) ? `${t.protocol}:` : t.protocol : "https:", this.path = t.path ? "/" !== t.path.charAt(0) ? `/${t.path}` : t.path : "/", this.username = t.username, this.password = t.password, this.fragment = t.fragment;
      }
      static clone(t) {
        const e = new r({
          ...t,
          headers: {
            ...t.headers
          }
        });
        var s;
        return e.query && (e.query = (s = e.query, Object.keys(s).reduce((t, e) => {
          const r = s[e];
          return {
            ...t,
            [e]: Array.isArray(r) ? [...r] : r
          };
        }, {}))), e;
      }
      static isInstance(t) {
        if (!t) return !1;
        const e = t;
        return "method" in e && "protocol" in e && "hostname" in e && "path" in e && "object" == typeof e.query && "object" == typeof e.headers;
      }
      clone() {
        return r.clone(this);
      }
    }
  },
  95519(t, e, s) {
    var r = s(16928),
      o = s(44988);
    s.d(e, ["g", 0, () => process.env.AWS_CONFIG_FILE || (0, r.join)((0, o.R)(), ".aws", "config")]);
  },
  61247(t, e, s) {
    s.d(e, {
      p: () => u
    });
    var r = s(16928),
      o = s(65835);
    const n = t => Object.entries(t).filter(([t]) => {
      const e = t.indexOf(".");
      return -1 !== e && Object.values(o.I).includes(t.substring(0, e));
    }).reduce((t, [e, s]) => {
      const r = e.indexOf(".");
      return t[e.substring(0, r) === o.I.PROFILE ? e.substring(r + 1) : e] = s, t;
    }, {
      ...(t.default && {
        default: t.default
      })
    });
    var i = s(95519),
      c = s(44988);
    const a = () => process.env.AWS_SHARED_CREDENTIALS_FILE || (0, r.join)((0, c.R)(), ".aws", "credentials");
    var h = s(74285),
      l = s(85004);
    const d = () => ({}),
      u = async (t = {}) => {
        const {
            filepath: e = a(),
            configFilepath: s = (0, i.g)()
          } = t,
          o = (0, c.R)();
        let u = e;
        e.startsWith("~/") && (u = (0, r.join)(o, e.slice(2)));
        let p = s;
        s.startsWith("~/") && (p = (0, r.join)(o, s.slice(2)));
        const f = await Promise.all([(0, l.TA)(p, {
          ignoreCache: t.ignoreCache
        }).then(h.A).then(n).catch(d), (0, l.TA)(u, {
          ignoreCache: t.ignoreCache
        }).then(h.A).catch(d)]);
        return {
          configFile: f[0],
          credentialsFile: f[1]
        };
      };
  },
  74285(t, e, s) {
    var r = s(65835);
    const o = /^([\w-]+)\s(["'])?([\w-@\+\.%:/]+)\2$/,
      n = ["__proto__", "profile __proto__"];
    s.d(e, ["A", 0, t => {
      const e = {};
      let s, i;
      for (const c of t.split(/\r?\n/)) {
        const t = c.split(/(^|\s)[;#]/)[0].trim();
        if ("[" === t[0] && "]" === t[t.length - 1]) {
          s = void 0, i = void 0;
          const e = t.substring(1, t.length - 1),
            c = o.exec(e);
          if (c) {
            const [, t,, e] = c;
            Object.values(r.I).includes(t) && (s = [t, e].join("."));
          } else s = e;
          if (n.includes(e)) throw new Error(`Found invalid profile name "${e}"`);
        } else if (s) {
          const r = t.indexOf("=");
          if (![0, -1].includes(r)) {
            const [o, n] = [t.substring(0, r).trim(), t.substring(r + 1).trim()];
            if ("" === n) i = o;else {
              i && c.trimStart() === c && (i = void 0), e[s] = e[s] || {};
              const t = i ? [i, o].join(".") : o;
              e[s][t] = n;
            }
          }
        }
      }
      return e;
    }]);
  }
};
//# sourceMappingURL=http://go/sourcemap/sourcemaps/f0df777c412b670d09e3eaf214967d779e67c080/extensions/cursor-local-agent-runtime/dist/891.js.map
