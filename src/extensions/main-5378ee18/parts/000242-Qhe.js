class Qhe {
        constructor(e) {
          if (e.startsWith("file://")) {
            if (!this.isValidFileUrl(e)) throw new Error(`Invalid file URL: ${e}`);
            this.urlString = e;
          } else {
            const t = this.resolvePath(e);
            this.urlString = this.pathToFileUrl(t);
          }
        }
        isValidFileUrl(e) {
          try {
            return "file:" === new URL(e).protocol;
          } catch {
            return !1;
          }
        }
        resolvePath(e) {
          if (e.includes("\\") && (e = e.replace(/\\/g, "/")), /^[a-zA-Z]:\//.test(e) || /^\//.test(e)) return e;
          const t = e.split("/"),
            r = [];
          for (let e = 0; e < t.length; e++) {
            const n = t[e];
            ".." === n ? r.pop() : "." !== n && "" !== n && r.push(n);
          }
          return 0 === r.length ? "." : `/${r.join("/")}`;
        }
        pathToFileUrl(e) {
          if (/^[a-zA-Z]:\//.test(e)) {
            return `file:///${e.charAt(0).toLowerCase()}:${e.substring(2).replace(/\\/g, "/")}`;
          }
          e.startsWith("/") || (e = `/${e}`);
          return `file://${encodeURIComponent(e).replace(/%2F/g, "/")}`;
        }
        fileUrlToPath(e) {
          try {
            const t = new URL(e);
            if (t.pathname.startsWith("/") && /^\/[a-zA-Z]:\//.test(t.pathname)) {
              const e = t.pathname[1].toUpperCase();
              return `${e}:${t.pathname.substring(3)}`;
            }
            return decodeURIComponent(t.pathname);
          } catch {
            throw new Error(`Invalid file URL format: ${e}`);
          }
        }
        get fsPath() {
          return this.toPath();
        }
        static fromPath(e) {
          return new Qhe(e);
        }
        static fromUrl(e) {
          if (!e.startsWith("file://")) throw new Error(`Expected file:// URL, got: ${e}`);
          return new Qhe(e);
        }
        static fromString(e) {
          return new Qhe(e);
        }
        toPath() {
          return this.fileUrlToPath(this.urlString);
        }
        toString() {
          return this.urlString;
        }
        serialize() {
          return this.toString();
        }
        toURL() {
          try {
            return new URL(this.urlString);
          } catch {
            throw new Error(`Invalid URL format: ${this.urlString}`);
          }
        }
        getFilename() {
          const e = this.toPath(),
            t = e.includes("\\") ? "\\" : "/";
          return e.split(t).pop() || "";
        }
        getDirectory() {
          const e = this.toPath(),
            t = e.includes("\\") ? "\\" : "/",
            r = e.lastIndexOf(t);
          return -1 === r ? e : e.substring(0, r);
        }
        equals(e) {
          return this.urlString === e.urlString;
        }
        toJSON() {
          return this.toString();
        }
      }
      const eme = {
        isFileUrl: e => e.startsWith("file://"),
        pathToUrl: e => new Qhe(e).toString(),
        urlToPath: e => new Qhe(e).toPath()
      };
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("local-git-diff");
      r(88107);
      r(20941), r(50623);
      process.platform, process.platform;
      (0, xn.join)((0, Sn.homedir)(), ".cursor", "projects"), (0, xn.join)((0, Sn.homedir)(), ".cursor", "worktrees");
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("permissions-service"), (0, et.Pu)("local_exec.permissions.mcp_allowlist_check.result", {
        description: "Result of MCP allowlist checks at user and team levels per tool call.",
        labelNames: ["allowlist_scope", "outcome"]
      });
      "function" == typeof SuppressedError && SuppressedError;
      (0, dt.h)("LocalReadExecutor");
      Buffer.from("\n---\n");
      Buffer.from("%PDF-", "ascii"), Buffer.from([208, 207, 17, 224, 161, 177, 26, 225]), Buffer.from([80, 75, 3, 4]), Buffer.from([80, 75, 5, 6]), Buffer.from([80, 75, 7, 8]), Buffer.from([127, 69, 76, 70]), Buffer.from([254, 237, 250, 206]), Buffer.from([254, 237, 250, 207]), Buffer.from([206, 250, 237, 254]), Buffer.from([207, 250, 237, 254]), Buffer.from([77, 90, 144]), Buffer.from([0, 97, 115, 109]), Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.from([255, 216, 255]), Buffer.from("GIF87a", "ascii"), Buffer.from("GIF89a", "ascii"), Buffer.from("SQLite format 3\0", "ascii"), Buffer.from([31, 139]), Buffer.from("BZh", "ascii"), Buffer.from([253, 55, 122, 88, 90, 0]), Buffer.from([40, 181, 47, 253]), Buffer.from([55, 122, 188, 175, 39, 28]), Buffer.from([82, 97, 114, 33, 26, 7, 0]), Buffer.from([82, 97, 114, 33, 26, 7, 1, 0]);
      Error;
      var tme = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, o;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (o = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            o && (n = function () {
              try {
                o.call(this);
              } catch (e) {
                return Promise.reject(e);
              }
            }), e.stack.push({
              value: t,
              dispose: n,
              async: r
            });
          } else r && e.stack.push({
            async: !0
          });
          return t;
        },
        rme = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              o = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === o) return o = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var s = n.dispose.call(n.value);
                  if (n.async) return o |= 2, Promise.resolve(s).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else o |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === o) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      function nme(e) {
        return null !== e.exitCode || null !== e.signalCode || e.killed;
      }
      function ome(e, t) {
        return "object" == typeof e && null !== e && "code" in e && e.code === t;
      }
      function sme(e) {
        return e instanceof Error ? e.message : String(e);
      }
      function ime(e, t, r, n) {
        const o = [],
          s = function (e, t) {
            const r = e.ffmpegExitCode ?? e.childProcess.exitCode,
              n = e.ffmpegExitSignal ?? e.childProcess.signalCode;
            if (!e.ffmpegDiedEarly && null === e.ffmpegDiedTime && null === r && null === n) return;
            return `ffmpeg exited code=${r} signal=${n}${null !== e.ffmpegDiedTime ? ` ${Math.max(0, Math.round((t - e.ffmpegDiedTime) / 1e3))}s before SAVE` : ""}`;
          }(t, n);
        return void 0 !== s && o.push(s), void 0 !== r && o.push(`stop failed: ${sme(r)}`), o.length > 0 ? `${e} (${o.join("; ")})` : e;
      }
      const ame = (0, U8.promisify)(p.execFile);