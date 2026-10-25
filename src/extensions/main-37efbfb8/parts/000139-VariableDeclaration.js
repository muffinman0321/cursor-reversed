const kle = new Map();
    for (const [e, a] of Object.entries(gle)) for (const [n, t] of Object.entries(a)) {
      const [a, s, o] = t,
        [r, i] = a.split(/ /),
        m = Object.assign({
          method: r,
          url: i
        }, s);
      kle.has(e) || kle.set(e, new Map()), kle.get(e).set(n, {
        scope: e,
        methodName: n,
        endpointDefaults: m,
        decorations: o
      });
    }
    const hle = {
      get({
        octokit: e,
        scope: a,
        cache: n
      }, t) {
        if (n[t]) return n[t];
        const {
          decorations: s,
          endpointDefaults: o
        } = kle.get(a).get(t);
        return n[t] = s ? function (e, a, n, t, s) {
          const o = e.request.defaults(t);
          function r(...t) {
            let r = o.endpoint.merge(...t);
            if (s.mapToData) return r = Object.assign({}, r, {
              data: r[s.mapToData],
              [s.mapToData]: void 0
            }), o(r);
            if (s.renamed) {
              const [t, o] = s.renamed;
              e.log.warn(`octokit.${a}.${n}() has been renamed to octokit.${t}.${o}()`);
            }
            if (s.deprecated && e.log.warn(s.deprecated), s.renamedParameters) {
              const r = o.endpoint.merge(...t);
              for (const [t, o] of Object.entries(s.renamedParameters)) t in r && (e.log.warn(`"${t}" parameter is deprecated for "octokit.${a}.${n}()". Use "${o}" instead`), o in r || (r[o] = r[t]), delete r[t]);
              return o(r);
            }
            return o(...t);
          }
          return Object.assign(r, o);
        }(e, a, t, o, s) : e.request.defaults(o), n[t];
      }
    };
    function fle(e) {
      const a = {};
      for (const n of kle.keys()) a[n] = new Proxy({
        octokit: e,
        scope: n,
        cache: {}
      }, hle);
      return a;
    }
    function vle(e) {
      const a = fle(e);
      return {
        ...a,
        rest: a
      };
    }
    vle.VERSION = "7.2.3";
    var Ele = lle.plugin(ple, vle, _le).defaults({
      userAgent: "octokit-rest.js/19.0.13"
    });
    class yle extends Error {
      constructor(e) {
        super(`MakeGithubRequest rejected with code ${na[e]}`), this.code = e, this.name = "GithubRpcBackendDisabledError";
      }
    }
    async function Sle(e, a) {
      const n = await e.getToken();
      let t, s;
      try {
        t = await e.dispatcher.dispatch({
          method: a.method,
          path: a.concretePath,
          bodyJson: void 0 !== a.body ? JSON.stringify(a.body) : void 0,
          caller: e.caller ?? "ide-retrieval",
          pathTemplate: a.pathTemplate,
          acceptHeader: a.acceptHeader,
          githubUserToken: n
        });
      } catch (e) {
        if (e instanceof oa && (e.code === na.Unimplemented || e.code === na.Unavailable)) throw new yle(e.code);
        throw e;
      }
      if (t.status < 200 || t.status >= 300) {
        const e = new Error(`HTTP ${t.status}${"" !== t.statusText ? `: ${t.statusText}` : ""}`);
        throw e.status = t.status, e.response = t, e;
      }
      if (!0 === a.parseAsString) s = t.body;else if ("" === t.body) s = void 0;else try {
        s = JSON.parse(t.body);
      } catch (e) {
        throw Ln.error(`Failed to parse MakeGithubRequest body as JSON for ${a.method} ${a.pathTemplate}: ${e}`), e;
      }
      return {
        status: t.status,
        data: s
      };
    }
    const Rle = require("child_process");
    var Nle = n(1943);
    const Cle = require("os");
    var Ile = n(6928);
    function ble(e) {
      switch (e) {
        case "A":
        case "C":
          return "added";
        case "D":
          return "deleted";
        case "M":
        default:
          return "modified";
        case "R":
          return "renamed";
      }
    }
    function wle({
      nameStatusOutput: e,
      numstatOutput: a
    }) {
      return Ole(function (e) {
        const a = e.split("\0").filter(Boolean),
          n = [];
        for (let e = 0; e < a.length; e++) {
          const t = a[e].trimStart(),
            s = a.at(++e)?.trimStart();
          let o,
            r = s;
          (t.startsWith("R") || t.startsWith("C")) && (r = a.at(++e)?.trimStart(), t.startsWith("R") && (o = s)), void 0 !== r && void 0 !== s && "" !== r && "" !== s && n.push({
            path: r,
            renamedFromPath: o,
            status: ble(t[0])
          });
        }
        return n;
      }(e), Ale(a));
    }
    function Ale(e) {
      const a = e.split("\0").filter(Boolean),
        n = [];
      for (let e = 0; e < a.length; e++) {
        const t = a[e].trimStart().split("\t"),
          s = "-" === t[0] || "-" === t[1],
          o = s ? 0 : parseInt(t[0], 10) || 0,
          r = s ? 0 : parseInt(t[1], 10) || 0;
        if (3 === t.length) {
          const i = t[2];
          let m = i,
            d = i;
          if ("" === i) {
            const n = a[e + 1],
              t = a[e + 2];
            n && t && (m = n, d = t, e += 2);
          }
          n.push({
            fromPath: m,
            toPath: d,
            additions: o,
            deletions: r,
            isBinary: s
          });
        } else 4 === t.length && n.push({
          fromPath: t[2],
          toPath: t[3],
          additions: o,
          deletions: r,
          isBinary: s
        });
      }
      return n;
    }
    function Ole(e, a) {
      const n = new Map();
      for (const a of e) n.set(a.path, {
        path: a.path,
        originalPath: a.renamedFromPath,
        status: a.status,
        additions: 0,
        deletions: 0,
        isBinary: !1
      });
      for (const e of a) {
        const a = n.get(e.toPath) || n.get(e.fromPath);
        a && (a.additions = e.additions, a.deletions = e.deletions, a.isBinary = e.isBinary);
      }
      return Array.from(n.values()).map(e => ({
        path: e.path,
        renamedFromPath: e.originalPath,
        status: e.status,
        additions: e.additions,
        deletions: e.deletions,
        isBinary: e.isBinary
      }));
    }
    function Mle(e) {
      if (0 === e.length) return !1;
      if (Ple(e, 0)) return !0;
      if (Ple(e, Math.max(0, Math.floor(e.length / 2) - 24))) return !0;
      return !!Ple(e, Math.max(0, e.length - 24));
    }
    function Ple(e, a) {
      if (a = function (e, a) {
        if (0 === a) return 0;
        if (!Dle(e[a])) return a;
        for (let n = 1; n <= 3 && a - n >= 0; n++) {
          const t = e[a - n];
          if (n <= 3 && Lle(t) || n <= 2 && Fle(t) || n <= 1 && Ule(t)) return a - n;
        }
        return -1;
      }(e, a), -1 === a) return !0;
      let n = Math.min(e.length, a + 24);
      if (n = function (e, a) {
        if (a >= e.length) return a;
        for (let n = 1; n <= 3 && a - n >= 0; n++) {
          const t = e[a - n];
          if (Lle(t)) return a + (4 - n);
          if (Fle(t)) return a + (3 - n);
          if (Ule(t)) return a + (2 - n);
          if (!Dle(t)) break;
        }
        return a;
      }(e, n), n > e.length) return !0;
      const t = new TextDecoder("utf-8").decode(e.slice(a, n));
      for (let e = 0; e < t.length; e++) {
        const a = t.charCodeAt(e);
        if (65533 === a || a <= 8) return !0;
      }
      return !1;
    }
    function Dle(e) {
      return e >> 6 == 2;
    }
    function Ule(e) {
      return e >> 5 == 6;
    }
    function Fle(e) {
      return e >> 4 == 14;
    }
    function Lle(e) {
      return e >> 3 == 30;
    }
    function xle(e) {
      const a = e.split(".")[1],
        n = Buffer.from(a, "base64");
      return JSON.parse(n.toString("utf-8"));
    }
    class Gle {
      constructor(e, a) {
        this.max = e, this.counter = 0, this.waiting = [], this.abortSignal = a ?? new AbortController().signal;
      }
      getCount() {
        return this.counter;
      }
      async withSemaphore(e, a) {
        await this.acquire();
        const n = performance.now();
        try {
          return this.abortSignal.aborted ? Promise.reject("Aborted") : await e();
        } finally {
          this.release(), a && a(performance.now() - n);
        }
      }
      async withRetrySemaphore(e, a, n = 3) {
        if (this.abortSignal.aborted) return Promise.reject("Aborted");
        for (let t = 1; t < n; t++) try {
          return await this.withSemaphore(e, a);
        } catch (e) {
          await new Promise(e => setTimeout(e, 200 * t));
        }
        return await this.withSemaphore(e);
      }
      take() {
        if (this.waiting.length > 0 && this.counter < this.max) {
          this.counter++;
          const e = this.waiting.shift();
          e && e.resolve();
        }
      }
      acquire() {
        return this.counter < this.max ? (this.counter++, new Promise(e => {
          e();
        })) : new Promise((e, a) => {
          this.waiting.push({
            resolve: e,
            err: a
          });
        });
      }
      release() {
        this.counter--, this.take();
      }
      purge() {
        const e = this.waiting.length;
        for (let a = 0; a < e; a++) this.waiting[a].err("Task has been purged.");
        return this.counter = 0, this.waiting = [], e;
      }
    }
    const Ble = function () {
        if ("object" == typeof crypto && "function" == typeof crypto.randomUUID) return crypto.randomUUID.bind(crypto);
        let e;
        e = "object" == typeof crypto && "function" == typeof crypto.getRandomValues ? crypto.getRandomValues.bind(crypto) : function (e) {
          for (let a = 0; a < e.length; a++) e[a] = Math.floor(256 * Math.random());
          return e;
        };
        const a = new Uint8Array(16),
          n = [];
        for (let e = 0; e < 256; e++) n.push(e.toString(16).padStart(2, "0"));
        return function () {
          e(a), a[6] = 15 & a[6] | 64, a[8] = 63 & a[8] | 128;
          let t = 0,
            s = "";
          return s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s += "-", s += n[a[t++]], s += n[a[t++]], s += "-", s += n[a[t++]], s += n[a[t++]], s += "-", s += n[a[t++]], s += n[a[t++]], s += "-", s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s += n[a[t++]], s;
        };
      }(),
      qle = e => {
        if (!e) return [];
        if ("string" != typeof e || e.match(/^\s+$/)) return [];
        const a = e.split("\n");
        if (0 === a.length) return [];
        const n = [];
        let t = null,
          s = null,
          o = 0,
          r = 0,
          i = null;
        const m = e => {
            const [a, s] = Hle(e) ?? [];
            t = {
              chunks: [],
              deletions: 0,
              additions: 0,
              from: a,
              to: s
            }, n.push(t);
          },
          d = () => {
            t && !t.chunks.length || m();
          },
          l = e => +(e || 1),
          p = e => {
            if (!s) return;
            const [a] = s.changes.slice(-1);
            s.changes.push({
              type: a.type,
              [a.type]: !0,
              ln1: a.ln1,
              ln2: a.ln2,
              ln: a.ln,
              content: e
            });
          },
          c = [[/^diff\s/, m], [/^new file mode (\d+)$/, (e, a) => {
            d(), t.new = !0, t.newMode = a[1], t.from = "/dev/null";
          }], [/^deleted file mode (\d+)$/, (e, a) => {
            d(), t.deleted = !0, t.oldMode = a[1], t.to = "/dev/null";
          }], [/^old mode (\d+)$/, (e, a) => {
            d(), t.oldMode = a[1];
          }], [/^new mode (\d+)$/, (e, a) => {
            d(), t.newMode = a[1];
          }], [/^index\s[\da-zA-Z]+\.\.[\da-zA-Z]+(\s(\d+))?$/, (e, a) => {
            d(), t.index = e.split(" ").slice(1), a[1] && (t.oldMode = t.newMode = a[1].trim());
          }], [/^---\s/, e => {
            d(), t.from = Kle(e);
          }], [/^\+\+\+\s/, e => {
            d(), t.to = Kle(e);
          }], [/^@@\s+-(\d+),?(\d+)?\s+\+(\d+),?(\d+)?\s@@/, (e, a) => {
            t || m(e);
            const [n, d, p, c] = a.slice(1);
            o = +n, r = +p, s = {
              content: e,
              changes: [],
              oldStart: +n,
              oldLines: l(d),
              newStart: +p,
              newLines: l(c)
            }, i = {
              oldLines: l(d),
              newLines: l(c)
            }, t.chunks.push(s);
          }], [/^\\ No newline at end of file$/, p]],
          u = [[/^\\ No newline at end of file$/, p], [/^-/, e => {
            s && (s.changes.push({
              type: "del",
              del: !0,
              ln: o++,
              content: e
            }), t.deletions++, i.oldLines--);
          }], [/^\+/, e => {
            s && (s.changes.push({
              type: "add",
              add: !0,
              ln: r++,
              content: e
            }), t.additions++, i.newLines--);
          }], [/^\s+/, e => {
            s?.changes.push({
              type: "normal",
              normal: !0,
              ln1: o++,
              ln2: r++,
              content: e
            }), i.oldLines--, i.newLines--;
          }]],
          T = e => {
            i ? (e => {
              for (const [a, n] of u) {
                const t = e.match(a);
                if (t) {
                  n(e, t);
                  break;
                }
              }
              0 === i.oldLines && 0 === i.newLines && (i = null);
            })(e) : (e => {
              for (const [a, n] of c) {
                const t = e.match(a);
                if (t) {
                  n(e, t);
                  break;
                }
              }
            })(e);
          };
        for (const e of a) T(e);
        return n;
      },
      Vle = /(a|i|w|c|o|1|2)\/.*(?=["']? ["']?(b|i|w|c|o|1|2)\/)|(b|i|w|c|o|1|2)\/.*$/g,
      Wle = /^(a|b|i|w|c|o|1|2)\//,
      Hle = e => {
        let a = e?.match(Vle);
        return a?.map(e => e.replace(Wle, "").replace(/("|')$/, ""));
      },
      $le = /^\\?['"]|\\?['"]$/g,
      Kle = e => {
        let a = jle(e, "-+").trim();
        return a = Jle(a), a.replace($le, "").replace(Wle, "");
      },
      jle = (e, a) => {
        if (e = Xle(e), !a && String.prototype.trimLeft) return e.trimLeft();
        let n = zle(a);
        return e.replace(new RegExp(`^${n}+`), "");
      },
      Yle = /\t.*|\d{4}-\d\d-\d\d\s\d\d:\d\d:\d\d(.\d+)?\s(\+|-)\d\d\d\d/,
      Jle = e => {
        const a = Yle.exec(e);
        return a && (e = e.substring(0, a.index).trim()), e;
      },
      zle = e => null == e ? "\\s" : e instanceof RegExp ? e.source : `[${Xle(e).replace(/([.*+?^=!:${}()|[\]/\\])/g, "\\$1")}]`,
      Xle = e => (e ?? "") + "";
    function Qle(e) {
      return `${e.size}:${e.mtimeMs}:${e.ctimeMs}:${e.ino}`;
    }
    class Zle {
      constructor() {
        this.repos = new Map();
      }
      async get({
        cwd: e,
        relativePath: a,
        absolutePath: n
      }) {
        const t = this.repos.get(e),
          s = t?.get(a);
        if (t && s) {
          try {
            if (Qle(await Nle.stat(n)) === s.stamp) return {
              ...s.entry
            };
          } catch {}
          t.delete(a);
        }
      }
      store({
        cwd: e,
        relativePath: a,
        stats: n,
        readStartedAtMs: t,
        entry: s
      }) {
        if (t - Math.max(n.mtimeMs, n.ctimeMs) < 2e3) return;
        let o = this.repos.get(e);
        o || (o = new Map(), this.repos.set(e, o), this.repos.size > 16 && this.repos.delete(this.repos.keys().next().value)), o.set(a, {
          stamp: Qle(n),
          entry: {
            ...s
          }
        });
      }
      retainOnly(e, a) {
        const n = this.repos.get(e);
        if (n) {
          this.repos.delete(e);
          for (const e of n.keys()) a.has(e) || n.delete(e);
          n.size > 0 && this.repos.set(e, n);
        }
      }
      clear() {
        this.repos.clear();
      }
    }
    var epe = n(2414);
    const ape = [["safe.bareRepository", "explicit"]],
      npe = [["core.fsmonitor", "false"], ["core.hooksPath", l.devNull], ["core.attributesFile", l.devNull]];
    function tpe(e, a) {
      const n = function (e) {
          const a = e.GIT_CONFIG_COUNT;
          if (void 0 === a || "" === a) return 0;
          const n = Number.parseInt(String(a), 10);
          return !Number.isFinite(n) || n < 0 ? 0 : n;
        }(e),
        t = {
          ...e
        },
        s = new Set();
      for (let e = 0; e < n; e++) {
        const n = t[`GIT_CONFIG_KEY_${e}`];
        for (const [o, r] of a) n === o && (t[`GIT_CONFIG_VALUE_${e}`] = r, s.add(o));
      }
      let o = n;
      for (const [e, n] of a) s.has(e) || (t[`GIT_CONFIG_KEY_${o}`] = e, t[`GIT_CONFIG_VALUE_${o}`] = n, o++);
      return o !== n && (t.GIT_CONFIG_COUNT = String(o)), t;
    }
    function spe(e) {
      const a = {
        ...process.env,
        ...e.spawnerEnv,
        LC_ALL: "en_US.UTF-8",
        LANG: "en_US.UTF-8",
        GIT_PAGER: "cat",
        ...e.optionsEnv
      };
      return void 0 !== e.command ? a.VSCODE_GIT_COMMAND = e.command : delete a.VSCODE_GIT_COMMAND, tpe(a, function (e) {
        const a = "allow-hooks" === e ? npe.filter(([e]) => "core.hooksPath" !== e) : npe;
        return [...ape, ...a];
      }(e.repoConfigExecution ?? "block"));
    }
    var ope = n(493);
    const rpe = /https?:\/\/\S+/gi,
      ipe = /[)"'<>,.;:\]}]$/;
    function mpe(e) {
      const {
          url: a,
          wrappers: n
        } = function (e) {
          let a = e.length;
          for (; a > 0 && ipe.test(e.slice(a - 1, a));) a -= 1;
          return {
            url: e.slice(0, a),
            wrappers: e.slice(a)
          };
        }(e),
        t = a.search(/[?#]/),
        s = -1 === t ? a : a.slice(0, t),
        o = s.indexOf("//") + 2,
        r = s.slice(o).search(/[/?#]/),
        i = -1 === r ? s.length : o + r,
        m = s.lastIndexOf("@", i - 1);
      return m < o ? s + n : s.slice(0, o) + s.slice(m + 1) + n;
    }
    function dpe(e) {
      return e.replace(rpe, mpe);
    }
    function lpe(e) {
      return `git ${e.map(dpe).join(" ")}`;
    }
    const ppe = "BadConfigFile",
      cpe = "AuthenticationFailed",
      upe = "NotAGitRepository",
      Tpe = "DirtyWorkTree",
      _pe = "CantCreatePipe",
      gpe = "CantAccessRemote",
      kpe = "RepositoryNotFound",
      hpe = "RepositoryIsLocked",
      fpe = "BranchNotFullyMerged",
      vpe = "NoRemoteReference",
      Epe = "InvalidBranchName",
      ype = "BranchAlreadyExists",
      Spe = "WorktreeContainsChanges",
      Rpe = "WorktreeAlreadyExists",
      Npe = "WorktreeBranchAlreadyUsed";
    class Cpe extends Error {
      constructor(e) {
        super(e.error?.message || e.message || "Git error"), this.error = e.error, this.stdout = e.stdout, this.stderr = e.stderr, this.exitCode = e.exitCode, this.gitErrorCode = e.gitErrorCode, this.gitCommand = e.gitCommand, this.gitArgs = e.gitArgs;
      }
      toString() {
        let e = this.message + " " + JSON.stringify({
          exitCode: this.exitCode,
          gitErrorCode: this.gitErrorCode,
          gitCommand: this.gitCommand,
          stdout: this.stdout,
          stderr: this.stderr
        }, null, 2);
        return this.error && (e += this.error.stack), dpe(e);
      }
    }
    function Ipe(e) {
      return a => {
        /ENOENT/.test(a.message) && (a = new Cpe({
          error: a,
          message: "Failed to execute git (ENOENT)",
          gitErrorCode: upe
        })), e(a);
      };
    }
    const bpe = "win32" === process.platform;
    process.platform;
    function wpe(e) {
      return {
        dispose: e
      };
    }
    const Ape = ["/usr/bin/git", "/opt/homebrew/bin/git"];
    function Ope(e) {
      return new Promise((a, n) => {
        let t;
        try {
          t = k.spawn(e, ["--version"]);
        } catch (a) {
          return void n(new Error(function (e, a) {
            const n = a?.errno;
            return "darwin" === process.platform && -86 === n ? `"${e}" cannot run on this CPU architecture (EBADARCH). It is likely an Intel-only binary and Rosetta is not installed.` : `Executing "${e} --version" failed: ${a instanceof Error ? a.message : String(a)}`;
          }(e, a)));
        }
        const s = [];
        t.stdout.on("data", e => s.push(e)), t.on("error", Ipe(n)), t.on("close", (t, o) => {
          return 0 !== t ? n(new Error(`Executing "${e} --version" failed with code ${t}, signal ${o}`)) : a({
            path: e,
            version: (r = Buffer.concat(s).toString("utf8").trim(), r.replace(/^git version /, ""))
          });
          var r;
        });
      });
    }
    function Mpe(e, a) {
      return a(e) ? Ope(e) : Promise.reject(new Error(`Path "${e}" is invalid.`));
    }
    async function Ppe(e, a) {
      if ("/usr/bin/git" === e) {
        const {
          error: e
        } = await new Promise(e => {
          k.exec("xcode-select -p", (a, n) => e({
            error: a,
            stdout: n.toString()
          }));
        });
        if (e && 2 === e.code) throw new Error('Executing "xcode-select -p" failed with error code 2.');
      }
      return Mpe(e, a);
    }
    async function Dpe(e, a) {
      const {
        error: n,
        stdout: t
      } = await new Promise(e => {
        k.exec("which git", (a, n) => e({
          error: a,
          stdout: n.toString()
        }));
      });
      if (n) throw new Error(`Executing "which git" failed: ${n.message}`);
      const s = t.trim();
      try {
        return await Ppe(s, e);
      } catch (n) {
        a?.warn(`Unable to use git from the PATH: "${s}". Error: ${n.message}. Trying well-known native git installs.`);
        for (const n of Ape) if (n !== s) try {
          const t = await Ppe(n, e);
          return a?.info(`Using git from "${t.path}" instead of "${s}".`), t;
        } catch (e) {
          a?.info(`Unable to use git from "${n}". Error: ${e.message}`);
        }
        throw n;
      }
    }
    function Upe(e, a) {
      return e ? Mpe(m.join(e, "Git", "cmd", "git.exe"), a) : Promise.reject("Not found");
    }
    async function Fpe(e) {
      return Upe(process.env.ProgramW6432, e).then(void 0, () => Upe(process.env["ProgramFiles(x86)"], e)).then(void 0, () => Upe(process.env.ProgramFiles, e)).then(void 0, () => Upe(m.join(process.env.LocalAppData, "Programs"), e)).then(void 0, () => async function (e) {
        return Mpe(await ope("git.exe"), e);
      }(e));
    }
    async function Lpe(e) {
      return async function (e, a, n) {
        for (const t of e) try {
          return await Mpe(t, a);
        } catch (e) {
          n?.info(`Unable to find git on the PATH: "${t}". Error: ${e.message}`);
        }
        let t;
        try {
          switch (process.platform) {
            case "darwin":
              return await Dpe(a, n);
            case "win32":
              return await Fpe(a);
            default:
              return await Mpe(await ope("git"), a);
          }
        } catch (e) {
          t = e?.message ?? String(e), n?.warn(`Unable to find git. Error: ${t}`);
        }
        throw new Error(t ? `Git installation not found. ${t}` : "Git installation not found.");
      }([], () => !0, e);
    }
    const xpe = require("node:events"),
      Gpe = require("node:url");
    const Bpe = (0, require("node:util").promisify)(k.execFile),
      qpe = new Set(["-c", "-C", "--git-dir", "--work-tree", "--namespace", "--super-prefix", "--config-env", "--attr-source"]),
      Vpe = new Set(["diff", "show", "blame", "log", "whatchanged"]);
    function Wpe(e) {
      for (let a = 0; a < e.length; a++) {
        const n = e[a];
        if (qpe.has(n)) a++;else if (!n.startsWith("-")) return a;
      }
      return -1;
    }
    function Hpe(e) {
      const a = Wpe(e);
      return -1 === a ? void 0 : e[a];
    }
    function $pe(e) {
      const a = Wpe(e);
      if (-1 === a || !Vpe.has(e[a])) return e.slice();
      const n = [...e.slice(0, a + 1), "--no-ext-diff", "--no-textconv"];
      for (let t = a + 1; t < e.length; t++) {
        const a = e[t];
        "--ext-diff" !== a && "--no-ext-diff" !== a && "--textconv" !== a && "--no-textconv" !== a && n.push(a);
      }
      return n;
    }
    function Kpe(e, a) {
      return spe({
        command: Hpe(e),
        optionsEnv: a
      });
    }
    class jpe extends Error {
      constructor() {
        super("Operation cancelled"), this.name = "CancelledError";
      }
    }
    class Ype {
      get onOutput() {
        return this._onOutput;
      }
      constructor(e) {
        this._onOutput = new xpe.EventEmitter(), this.path = e.gitPath, this.env = e.env || {}, this.repoConfigExecution = e.repoConfigExecution ?? "block", e.onLog && this._onOutput.on("log", e.onLog);
      }
      async exec(e, a, n = {}) {
        const t = {
          cwd: e,
          ...n
        };
        return await this._exec(a, t);
      }
      async exec2(e, a = {}) {
        return await this._exec(e, a);
      }
      stream(e, a, n = {}) {
        const t = {
            cwd: e,
            ...n
          },
          s = this.spawn(a, t);
        if (!1 !== n.log) {
          const e = Date.now();
          s.on("exit", () => {
            this.log(`> ${lpe(a)} [${Date.now() - e}ms]${s.killed ? " (cancelled)" : ""}${this.policyLogSuffix()}\n`);
          });
        }
        return s;
      }
      policyLogSuffix() {
        return "allow-hooks" === this.repoConfigExecution ? " (hooks)" : "";
      }
      async _exec(e, a = {}) {
        const n = this.spawn(e, a);
        a.onSpawn?.(n), a.input && n.stdin.end(a.input, "utf8");
        const t = Date.now();
        let s;
        try {
          s = await async function (e, a) {
            if (!e.stdout || !e.stderr) throw new Cpe({
              message: "Failed to get stdout or stderr from git process."
            });
            if (a?.aborted) throw new jpe();
            const n = [],
              t = (e, a, t) => {
                e.once(a, t), n.push(wpe(() => e.removeListener(a, t)));
              },
              s = (e, a, t) => {
                e.on(a, t), n.push(wpe(() => e.removeListener(a, t)));
              };
            let o = Promise.all([new Promise((a, n) => {
              t(e, "error", Ipe(n)), t(e, "exit", a);
            }), new Promise(a => {
              const n = [];
              s(e.stdout, "data", e => n.push(e)), t(e.stdout, "close", () => a(Buffer.concat(n)));
            }), new Promise(a => {
              const n = [];
              s(e.stderr, "data", e => n.push(e)), t(e.stderr, "close", () => a(Buffer.concat(n).toString("utf8")));
            })]);
            if (a) {
              const t = new Promise((t, s) => {
                const o = () => {
                  try {
                    e.kill();
                  } catch {}
                  s(new jpe());
                };
                a.aborted ? o() : (a.addEventListener("abort", o, {
                  once: !0
                }), n.push(wpe(() => a.removeEventListener("abort", o))));
              });
              o = Promise.race([o, t]);
            }
            try {
              const [e, a, n] = await o;
              return {
                exitCode: e,
                stdout: a,
                stderr: n
              };
            } finally {
              !function (e) {
                for (const a of e) a.dispose();
              }(n);
            }
          }(n, a.signal);
        } catch (a) {
          throw a instanceof jpe && this.log(`> ${lpe(e)} [${Date.now() - t}ms] (cancelled)\n`), a;
        }
        !1 !== a.log && (this.log(`> ${lpe(e)} [${Date.now() - t}ms] ${a.caller ? `(${a.caller})` : ""}${this.policyLogSuffix()}\n`), s.stderr.length > 0 && this.log(`${dpe(s.stderr)}\n`));
        const o = {
          exitCode: s.exitCode,
          stdout: s.stdout.toString("utf8"),
          stderr: s.stderr
        };
        return s.exitCode ? Promise.reject(new Cpe({
          message: "Failed to execute git",
          stdout: o.stdout,
          stderr: o.stderr,
          exitCode: o.exitCode,
          gitErrorCode: (r = o.stderr, /Another git process seems to be running in this repository|If no other git process is currently running/.test(r) ? hpe : /Authentication failed/i.test(r) ? cpe : /Not a git repository/i.test(r) ? upe : /bad config file/.test(r) ? ppe : /cannot make pipe for command substitution|cannot create standard input pipe/.test(r) ? _pe : /Repository not found/.test(r) ? kpe : /unable to access/.test(r) ? gpe : /branch '.+' is not fully merged/.test(r) ? fpe : /Couldn't find remote ref/.test(r) ? vpe : /A branch named '.+' already exists/.test(r) ? ype : /'.+' is not a valid branch name/.test(r) ? Epe : /Please,? commit your changes or stash them/.test(r) ? Tpe : /contains modified or untracked files|use --force to delete it/.test(r) ? Spe : /fatal: '[^']+' already exists/.test(r) ? Rpe : /is already used by worktree at/.test(r) ? Npe : void 0),
          gitCommand: Hpe(e) ?? e[0],
          gitArgs: e
        })) : o;
        var r;
      }
      spawn(e, a = {}) {
        if (!this.path) throw new Error("git could not be found in the system.");
        const n = $pe(e),
          t = {
            ...a
          };
        t.stdio || a.input || (t.stdio = ["ignore", null, null]), t.env = spe({
          command: Hpe(n),
          spawnerEnv: this.env,
          optionsEnv: a.env,
          repoConfigExecution: this.repoConfigExecution
        });
        const s = this.getCwd(a);
        return s && (t.cwd = s.replace(/^([a-z]):\\/i, (e, a) => `${a.toUpperCase()}:\\`)), k.spawn(this.path, n, t);
      }
      getCwd(e) {
        const a = e.cwd;
        return void 0 === a || "string" == typeof a ? a : a instanceof URL && "file:" === a.protocol ? (0, Gpe.fileURLToPath)(a) : void 0;
      }
      log(e) {
        this._onOutput.emit("log", e);
      }
    }
    const Jpe = / \[git: ([^\]]*)\]/,
      zpe = 2048;
    function Xpe(e, a, n) {
      if ("object" != typeof a || null === a) return e;
      if (Jpe.test(e)) return e;
      const t = a,
        s = [];
      if ("string" == typeof t.gitErrorCode && t.gitErrorCode.length > 0 && s.push(`gitErrorCode=${t.gitErrorCode}`), "number" == typeof t.exitCode && Number.isFinite(t.exitCode) && s.push(`exitCode=${t.exitCode}`), 0 === s.length) return e;
      let o = `${e} [git: ${s.join(" ")}]`;
      var r;
      return !0 === n?.includeStderr && "string" == typeof t.stderr && t.stderr.length > 0 && (o += `\n--- git stderr ---\n${r = dpe(t.stderr), r.length <= zpe ? r : `${r.slice(0, zpe)}… [truncated to 2048 chars]`}`), o;
    }
    async function Qpe() {
      const e = aa.extensions.getExtension("vscode.git");
      if (!e) return void Wn.warn("Git extension not found");
      const a = e.isActive ? e.exports : await e.activate();
      if (a && a.enabled) return a.getAPI(1);
      Wn.warn("Git extension is not enabled");
    }
    const Zpe = "<|ENT|><|RY|>",
      ece = "<|COM|><|MIT|>",
      ace = 1e4,
      nce = 1e4,
      tce = 7,
      sce = 8,
      oce = 10,
      rce = 1048576,
      ice = 5242880;
    function* mce(e, a) {
      let n = [],
        t = 0;
      for (const s of e) {
        let e = t + s.length;
        e > a && n.length > 0 && (yield n, n = [], e = s.length), n.push(s), t = e;
      }
      n.length > 0 && (yield n);
    }
    function dce(e, a) {
      return "win32" !== process.platform ? e === a : Ile.win32.normalize(e).toLowerCase() === Ile.win32.normalize(a).toLowerCase();
    }
    const lce = (0, epe.customAlphabet)("abcdefghijklmnopqrstuvwxyz0123456789", 4);
    function pce(e) {
      return e.length > 5e6 ? _ce : qle(e);
    }
    function cce(e) {
      const a = qle(e);
      return new pi({
        diffs: a.map(e => function (e) {
          const a = new ui({
            from: e.from,
            to: e.to,
            chunks: e.chunks.map(e => new Ti({
              content: e.content,
              lines: e.changes.map(e => e.content),
              oldStart: e.oldStart,
              oldLines: e.oldLines,
              newStart: e.newStart,
              newLines: e.newLines
            }))
          });
          return a.added = e.additions, a.removed = e.deletions, a;
        }(e)),
        diffType: ci.UNSPECIFIED
      });
    }
    function uce(e) {
      const a = [];
      for (const n of e) {
        if (n.omittedDueToSize) continue;
        const e = n.contents.split("\n"),
          t = e.length;
        a.push(`diff --git a/${n.path} b/${n.path}`), a.push("--- /dev/null"), a.push(`+++ b/${n.path}`), a.push(`@@ -0,0 +1${1 === t ? "" : "," + t} @@`), a.push(...e.map(e => `+${e}`));
      }
      return a.join("\n");
    }
    function Tce(...e) {
      const a = e.filter(e => e.length > 0);
      return 0 === a.length ? "" : `${a.join("\n")}\n`;
    }
    const _ce = [{
      to: "Diff to large to display",
      deletions: 0,
      additions: 0,
      chunks: [{
        content: "Diff to large to display",
        changes: [],
        newStart: 0,
        newLines: 0,
        oldStart: 0,
        oldLines: 0
      }]
    }];
    function gce(e) {
      return e.split(ece).filter(e => "" !== e.trim()).map(e => {
        const [a, n] = e.trim().split(Zpe);
        return {
          sha: a,
          message: n
        };
      });
    }
    async function kce(e, a, n = {}) {
      return new Promise((t, s) => {
        const o = Rle.execFile("git", a, {
          cwd: e,
          maxBuffer: n.maxBuffer ?? 31457280,
          env: spe({
            command: a[0]
          })
        }, (e, a) => {
          e ? s(e) : t(a.toString());
        });
        let r;
        n.timeoutMs && n.timeoutMs > 0 && (r = setTimeout(() => {
          try {
            o.kill();
          } catch {}
          s(new Error(`git ${a.join(" ")} timed out after ${n.timeoutMs}ms`));
        }, n.timeoutMs));
        const i = () => {
          r && clearTimeout(r);
        };
        o.on("exit", i), o.on("error", i), o.on("close", i);
      });
    }
    async function hce(e, a) {
      const n = performance.now();
      let t = "";
      try {
        const n = ["log", "-n", "25", `--pretty=format:%H${Zpe}%s${ece}`, "--grep", a, "-i"];
        t = await kce(e, n, {
          maxBuffer: 31457280
        });
      } catch (e) {
        t = "";
      }
      return Ln.info(`Search by message took ${performance.now() - n}ms for query "${a}"`), gce(t);
    }
    async function fce(e, a) {
      const n = performance.now(),
        t = [];
      try {
        const n = (await kce(e, ["rev-parse", `--disambiguate=${a}`], {
          maxBuffer: 1048576
        })).split("\n").map(e => e.trim()).filter(Boolean);
        for (const a of n) try {
          if ("commit" === (await kce(e, ["cat-file", "-t", a])).trim()) {
            const n = await kce(e, ["log", "-n", "1", `--pretty=format:%H${Zpe}%s${ece}`, a]);
            n && "" !== n.trim() && t.push(n);
          }
        } catch {}
      } catch {}
      const s = t.join("");
      return Ln.info(`Search by sha took ${performance.now() - n}ms for query "${a}"`), gce(s);
    }
    async function vce(e, a, n) {
      const t = n ?? e,
        s = await kce(t, ["show", "-m", "--name-status", "-z", `--pretty=format:%s${Zpe}%b${Zpe}%an${Zpe}%ad${Zpe}%cI${Zpe}%P${Zpe}`, a], {
          maxBuffer: 5242880
        }),
        [o, r, i, m, d, l, p] = s.split(Zpe, 7);
      return {
        sha: a,
        message: o,
        author: i,
        date: m,
        committerDate: d,
        description: r,
        diff: wle({
          nameStatusOutput: p ?? "",
          numstatOutput: ""
        }).map(e => ({
          from: e.renamedFromPath ?? e.path,
          to: e.path,
          chunks: [],
          additions: 0,
          deletions: 0
        })),
        parents: l ? l.trim().split(" ").filter(e => e.length > 0) : [],
        diffOmitted: !0
      };
    }