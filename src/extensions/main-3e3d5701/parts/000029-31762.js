31762(e, t, r) {
      "use strict";

      const n = r(35317),
        s = r(69797),
        o = r(95269);
      function i(e, t, r) {
        const i = s(e, t, r),
          a = n.spawn(i.command, i.args, i.options);
        return o.hookChildProcess(a, i), a;
      }
      e.exports = i, e.exports.spawn = i, e.exports.sync = function (e, t, r) {
        const i = s(e, t, r),
          a = n.spawnSync(i.command, i.args, i.options);
        return a.error = a.error || o.verifyENOENTSync(a.status, i), a;
      }, e.exports._parse = s, e.exports._enoent = o;
    },
    95269(e) {
      "use strict";

      const t = "win32" === process.platform;
      function r(e, t) {
        return Object.assign(new Error(`${t} ${e.command} ENOENT`), {
          code: "ENOENT",
          errno: "ENOENT",
          syscall: `${t} ${e.command}`,
          path: e.command,
          spawnargs: e.args
        });
      }
      function n(e, n) {
        return t && 1 === e && !n.file ? r(n.original, "spawn") : null;
      }
      e.exports = {
        hookChildProcess: function (e, r) {
          if (!t) return;
          const s = e.emit;
          e.emit = function (t, o) {
            if ("exit" === t) {
              const t = n(o, r);
              if (t) return s.call(e, "error", t);
            }
            return s.apply(e, arguments);
          };
        },
        verifyENOENT: n,
        verifyENOENTSync: function (e, n) {
          return t && 1 === e && !n.file ? r(n.original, "spawnSync") : null;
        },
        notFoundError: r
      };
    },
    69797(e, t, r) {
      "use strict";

      const n = r(16928),
        s = r(15538),
        o = r(20068),
        i = r(32151),
        a = "win32" === process.platform,
        c = /\.(?:com|exe)$/i,
        l = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
      function u(e) {
        if (!a) return e;
        const t = function (e) {
            e.file = s(e);
            const t = e.file && i(e.file);
            return t ? (e.args.unshift(e.file), e.command = t, s(e)) : e.file;
          }(e),
          r = !c.test(t);
        if (e.options.forceShell || r) {
          const r = l.test(t);
          e.command = n.normalize(e.command), e.command = o.command(e.command), e.args = e.args.map(e => o.argument(e, r));
          const s = [e.command].concat(e.args).join(" ");
          e.args = ["/d", "/s", "/c", `"${s}"`], e.command = process.env.comspec || "cmd.exe", e.options.windowsVerbatimArguments = !0;
        }
        return e;
      }
      e.exports = function (e, t, r) {
        t && !Array.isArray(t) && (r = t, t = null);
        const n = {
          command: e,
          args: t = t ? t.slice(0) : [],
          options: r = Object.assign({}, r),
          file: void 0,
          original: {
            command: e,
            args: t
          }
        };
        return r.shell ? n : u(n);
      };
    },
    20068(e) {
      "use strict";

      const t = /([()\][%!^"`<>&|;, *?])/g;
      e.exports.command = function (e) {
        return e = e.replace(t, "^$1");
      }, e.exports.argument = function (e, r) {
        return e = (e = `"${e = (e = (e = `${e}`).replace(/(?=(\\+?)?)\1"/g, '$1$1\\"')).replace(/(?=(\\+?)?)\1$/, "$1$1")}"`).replace(t, "^$1"), r && (e = e.replace(t, "^$1")), e;
      };
    },
    32151(e, t, r) {
      "use strict";

      const n = r(79896),
        s = r(70597);
      e.exports = function (e) {
        const t = Buffer.alloc(150);
        let r;
        try {
          r = n.openSync(e, "r"), n.readSync(r, t, 0, 150, 0), n.closeSync(r);
        } catch (e) {}
        return s(t.toString());
      };
    },
    15538(e, t, r) {
      "use strict";

      const n = r(16928),
        s = r(58796),
        o = r(84234);
      function i(e, t) {
        const r = e.options.env || process.env,
          i = process.cwd(),
          a = null != e.options.cwd,
          c = a && void 0 !== process.chdir && !process.chdir.disabled;
        if (c) try {
          process.chdir(e.options.cwd);
        } catch (e) {}
        let l;
        try {
          l = s.sync(e.command, {
            path: r[o({
              env: r
            })],
            pathExt: t ? n.delimiter : void 0
          });
        } catch (e) {} finally {
          c && process.chdir(i);
        }
        return l && (l = n.resolve(a ? e.options.cwd : "", l)), l;
      }
      e.exports = function (e) {
        return i(e) || i(e, !0);
      };
    }