68388(e, t, r) {
      "use strict";

      r.d(t, {
        BJ: () => m,
        DN: () => u,
        ZU: () => d,
        fl: () => g,
        jl: () => a,
        kM: () => f,
        o1: () => l,
        oL: () => h,
        yn: () => c
      });
      var n = r(51455),
        s = r(48161),
        o = r(76760),
        i = r(73136);
      function a(e) {
        return e.replace(/^~(?=$|\/|\\)/, (0, s.homedir)());
      }
      function c(e, t) {
        return void 0 !== e && ("win32" === process.platform ? (0, o.normalize)(e).toLowerCase() === (0, o.normalize)(t).toLowerCase() : e === t);
      }
      function l(e, t) {
        const r = a(function (e) {
          if (!e.startsWith("file://")) return e;
          try {
            return (0, i.fileURLToPath)(e);
          } catch {
            return e;
          }
        }(e));
        return t && !(0, o.isAbsolute)(r) ? (0, o.resolve)(t, r) : (0, o.resolve)(r);
      }
      async function u(e, t) {
        const r = l(e, t);
        let s = r;
        for (;;) try {
          const e = await (0, n.realpath)(s);
          return (0, o.resolve)(e, (0, o.relative)(s, r));
        } catch (e) {
          if ("ENOENT" !== e.code) return null;
          const t = (0, o.dirname)(s);
          if (t === s) return r;
          s = t;
        }
      }
      function d({
        basePath: e,
        targetPath: t
      }) {
        const r = (0, o.resolve)(e),
          n = (0, o.resolve)(e, t);
        return r === (0, o.parse)(r).root ? (0, o.parse)(n).root === r && (n === r || n.length > r.length) : n === r || n.startsWith(r + o.sep);
      }
      function p(e, t) {
        for (const r of t) if (d({
          basePath: r,
          targetPath: e
        })) return !0;
        return !1;
      }
      function m(e, t) {
        const r = "win32" === process.platform || "darwin" === process.platform,
          n = r ? e.toLowerCase() : e,
          s = r ? t.toLowerCase() : t;
        if (n === s) return !0;
        const i = s.endsWith(o.sep) ? s : s + o.sep;
        return n.startsWith(i);
      }
      function h(e) {
        return e.replace(/\\/g, "/");
      }
      function f(e) {
        return h(e).includes(".cursor/worktrees");
      }
      function g(e) {
        const {
          targetPath: t,
          workspacePaths: r,
          mainWorktreePath: n
        } = e;
        if (void 0 === t) return !1;
        if (0 === r.length) return !1;
        if (!r.every(e => f(e))) return !1;
        if (p(t, r)) return !1;
        const s = (0, o.isAbsolute)(t) ? [(0, o.resolve)(t)] : r.map(e => (0, o.resolve)(e, t)),
          i = r.map(e => function (e) {
            const t = h(e),
              r = "/.cursor/worktrees/",
              n = t.indexOf(r);
            if (-1 === n) return;
            const s = t.slice(n + 19).split("/");
            if (s.length < 2) return;
            const o = s[0] ?? "";
            return 0 !== o.length ? t.slice(0, n + 19 + o.length) : void 0;
          }(e)).filter(e => void 0 !== e);
        return !!(i.length > 0 && s.some(e => p(e, i))) || !(void 0 === n || !s.some(e => p(e, [n])));
      }
      r.d(t, ["PS", 0, "You cannot search other worktrees for this repository, stay within your workspace paths."]);
    },
    65716(e, t, r) {
      "use strict";

      r.d(t, {
        MU: () => c,
        PH: () => o,
        TJ: () => u,
        cb: () => a,
        up: () => i,
        wj: () => l,
        xb: () => s
      });
      var n = r(97357);
      function s(e, t, r) {
        const {
            max: s = 4
          } = r ?? {},
          o = (0, n.from)(e).pipe((0, n.map)(e => (0, n.defer)(() => (0, n.from)(t(e)).pipe((0, n.map)(t => ({
            k: e,
            v: t
          }))))), (0, n.mergeAll)(s), (0, n.reduce)((e, t) => (e.set(t.k, t.v), e), new Map()));
        return (0, n.firstValueFrom)(o);
      }
      async function o(e, t, r) {
        const {
            max: s = 4
          } = r ?? {},
          o = (0, n.from)(e.map((e, t) => t)).pipe((0, n.map)(r => (0, n.defer)(() => (0, n.from)(t(e[r])).pipe((0, n.map)(e => ({
            idx: r,
            v: e
          }))))), (0, n.mergeAll)(s), (0, n.reduce)((e, t) => (e[t.idx] = t.v, e), []));
        return (0, n.firstValueFrom)(o);
      }
      function i(e, t, r) {
        const {
            max: s = 4
          } = r ?? {},
          o = (0, n.from)(e.map((e, t) => t)).pipe((0, n.map)(r => (0, n.defer)(() => (0, n.from)(t(e[r])).pipe((0, n.map)(e => ({
            idx: r,
            result: {
              status: "fulfilled",
              value: e
            }
          })), (0, n.catchError)(e => (0, n.of)({
            idx: r,
            result: {
              status: "rejected",
              reason: e
            }
          }))))), (0, n.mergeAll)(s), (0, n.reduce)((e, t) => (e[t.idx] = t.result, e), []));
        return (0, n.firstValueFrom)(o);
      }
      function a(e) {
        return new Promise(t => {
          setTimeout(t, e);
        });
      }
      class c extends Error {
        constructor(e) {
          super(e), this.name = "TimeoutError";
        }
      }
      function l(e, t, r) {
        return (0, n.firstValueFrom)((0, n.from)(e).pipe((0, n.timeout)({
          first: t,
          with: () => (0, n.throwError)(() => new c(r ?? `Promise timed out after ${t}ms`))
        })));
      }
      class u {
        constructor(e) {
          this.opQueue = new n.Subject(), this.nextOperation = 1;
          const {
            max: t = 4
          } = e ?? {};
          this.opResultStream = this.opQueue.pipe((0, n.mergeAll)(t), (0, n.share)()), this.dispose = this.opResultStream.subscribe();
        }
        enqueue(e) {
          const t = this.nextOperation++,
            r = (0, n.defer)(() => (0, n.from)(e()).pipe((0, n.map)(e => ({
              id: t,
              result: e
            })), (0, n.catchError)(e => (0, n.of)({
              id: t,
              error: e
            })))),
            s = (0, n.firstValueFrom)(this.opResultStream.pipe((0, n.filter)(e => e.id === t))).then(e => e.error ? Promise.reject(e.error) : Promise.resolve(e.result));
          return this.opQueue.next(r), s;
        }
        enqueueList(e, t) {
          return 0 === e.length ? Promise.resolve(new Map()) : (0, n.firstValueFrom)((0, n.from)(e).pipe((0, n.mergeMap)(e => this.enqueue(() => t(e)).then(t => ({
            key: e,
            value: t
          }))), (0, n.reduce)((e, t) => (e.set(t.key, t.value), e), new Map())));
        }
        close() {
          this.opQueue.complete();
          const e = (0, n.lastValueFrom)(this.opResultStream.pipe((0, n.materialize)(), (0, n.map)(() => {})));
          return this.dispose.unsubscribe(), e;
        }
      }
    },
    15071(e, t, r) {
      "use strict";

      r.d(t, {
        a8: () => d,
        ve: () => i
      });
      var n = r(53024);
      function s(e) {
        let t = e.length;
        for (; t > 0 && 47 === e.charCodeAt(t - 1);) t--;
        const r = e.slice(0, t).replace(/\.git$/i, "");
        return r && "/" !== r ? r.startsWith("/") ? r : `/${r}` : "";
      }
      new Map();
      const o = (0, n.C3)("prod").gitHost;
      function i(e) {
        return /^origin(-[a-z0-9]+)?\.cursor\.com$/i.test(e);
      }
      new Map([...n.YC, ["www.cursor.com", o]]);
      function a(e) {
        let t = e.trim();
        if ("" !== t) {
          t.startsWith("git@") ? t = `https://${t.slice(4).replace(":", "/")}` : /^[a-z][a-z0-9+.-]*:\/\//i.test(t) && !/^https?:\/\//i.test(t) ? t = t.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://") : /^https?:\/\//i.test(t) || (t = `https://${t}`);
          try {
            return new URL(t);
          } catch {
            return;
          }
        }
      }
      const c = new Map();
      function l(e) {
        if (void 0 === e) return;
        if (c.has(e)) return c.get(e);
        const t = function (e) {
          const t = e ? a(e) : void 0;
          if (void 0 === t || !i(t.hostname)) return;
          const r = s(t.pathname).split("/").filter(Boolean),
            n = 3 === r.length && "git" === r[0]?.toLowerCase(),
            o = 2 === r.length && "git" !== r[0]?.toLowerCase();
          if (!n && !o) return;
          const c = n ? r[1] : r[0],
            l = n ? r[2] : r[1];
          if (!c || !l) return;
          return Object.freeze({
            hostname: t.hostname,
            owner: c,
            name: l
          });
        }(e);
        return c.size >= 2048 && c.clear(), c.set(e, t), t;
      }
      function u(e) {
        const t = l(e);
        return void 0 === t ? void 0 : {
          owner: t.owner,
          name: t.name
        };
      }
      new Set(["github.com", "www.github.com"]);
      function d(e) {
        return void 0 !== u(e);
      }
      new RegExp("^tmp-[0-9a-f]{16}$");
    },
    87199(e, t, r) {
      "use strict";

      r.d(t, {
        $Y: () => I,
        $f: () => b,
        A: () => _,
        D1: () => S,
        KX: () => J,
        Vn: () => P,
        Zv: () => m,
        fK: () => A,
        iA: () => E,
        mM: () => k,
        qr: () => x,
        wr: () => O,
        wz: () => C
      });
      var n = r(77598),
        s = r(73024),
        o = r(48161),
        i = r(76760),
        a = r(57075);
      const c = "/cursor/stores",
        l = "cursor-fuse-cwd",
        u = "cursor-fuse-cwd:cd",
        d = Buffer.from(u);
      function p(e) {
        return Buffer.from(Buffer.concat(e));
      }
      class m {
        constructor() {
          this.held = Buffer.alloc(0), this.released = !1, this.seen = 0, this.prefix = Buffer.alloc(0);
        }
        get bytes() {
          return this.seen;
        }
        get stdoutPrefix() {
          return this.prefix;
        }
        get diverged() {
          return this.released;
        }
        note(e) {
          const t = Buffer.from(e);
          if (this.seen += t.length, this.prefix.length < 32) {
            const e = Math.min(t.length, 32 - this.prefix.length);
            this.prefix = p([this.prefix, t.subarray(0, e)]);
          }
          if (this.released) return t;
          const r = p([this.held, t]);
          if (!(r.length <= d.length && d.subarray(0, r.length).equals(r))) return this.released = !0, this.held = Buffer.alloc(0), r;
          this.held = r;
        }
        takeHeld() {
          if (0 === this.held.length) return void (this.released = !0);
          const e = this.held;
          return this.held = Buffer.alloc(0), this.released = !0, e;
        }
      }
      const h = `cd "$1" || { printf %s '${u}'; exit 79; }; shift; exec "$@"`;
      function f() {
        try {
          return (0, s.readFileSync)("/proc/self/mountinfo", "utf8");
        } catch {
          return;
        }
      }
      let g,
        y,
        w = f;
      function v(e, t) {
        return "/" === t || e === t || e.startsWith(`${t}/`);
      }
      function _(e, t) {
        const r = function (e) {
          return e?.readMountinfo ?? w;
        }(t)();
        if (void 0 === r) return !1;
        const n = function (e, t) {
          let r;
          for (const n of t) v(e, n.mountPoint) && (void 0 === r || n.mountPoint.length >= r.mountPoint.length) && (r = n);
          return r;
        }(i.resolve(e), function (e) {
          return g === e && void 0 !== y || (g = e, y = function (e) {
            const t = [];
            for (const s of e.split("\n")) {
              if (0 === s.length) continue;
              const e = s.split(" ");
              if (e.length < 10) continue;
              let o = -1;
              for (let t = 6; t < e.length; t++) if ("-" === e[t]) {
                o = t;
                break;
              }
              const i = e[4],
                a = -1 === o ? void 0 : e[o + 1];
              void 0 !== i && void 0 !== a && 0 !== a.length && t.push({
                mountPoint: (n = i, r = n.replace(/\\([0-7]{3})/g, (e, t) => String.fromCharCode(Number.parseInt(t, 8))), "/" === r ? "/" : r.replace(/\/+$/, "")),
                fstype: a
              });
            }
            var r, n;
            return t;
          }(e)), y;
        }(r));
        return void 0 !== n && ("fuse" === (s = n.fstype) || "fuseblk" === s || s.startsWith("fuse."));
        var s;
      }
      function b(e) {
        const t = i.resolve(e);
        return t === c || t.startsWith(`${c}/`);
      }
      function S(e) {
        const t = e?.processCwd ?? process.cwd();
        return "linux" === (e?.platform ?? process.platform) && _(t, e) ? e?.tmpdir ?? (0, o.tmpdir)() : t;
      }
      function k(e, t, r, n) {
        const s = n?.platform ?? process.platform,
          o = r?.cwd;
        if ("linux" !== s || void 0 === o || r?.shell || !_(o, n)) return {
          command: e,
          args: [...t],
          options: r,
          hopped: !1
        };
        const a = i.resolve(o),
          c = S({
            processCwd: n?.processCwd,
            tmpdir: n?.tmpdir,
            platform: s,
            readMountinfo: n?.readMountinfo
          });
        return {
          command: "/bin/sh",
          args: ["-c", h, l, a, e, ...t],
          options: {
            ...r,
            cwd: c
          },
          hopped: !0,
          hopCwd: a
        };
      }
      function x(e = process.env) {
        return "1" === e.CURSOR_SPAWN_CWD_HOP;
      }
      function E(e) {
        return {
          cwdKind: b(e) ? "agent_store_fuse" : "fuse",
          cwdHash: (0, n.createHash)("sha256").update(e, "utf8").digest("hex").slice(0, 12)
        };
      }
      function I(e, t = process.env) {
        return x(t) && void 0 !== e && _(e);
      }
      function T(e) {
        return `working directory is not accessible: ${i.resolve(e)}`;
      }
      function C(e) {
        return I(e.cwd, e.env) && 79 === e.exitCode && 18 === e.stdoutBytes && ("string" == typeof (t = e.stdoutPrefix) ? t === u : Buffer.from(t).equals(Buffer.from(u)));
        var t;
      }
      function P(e) {
        const t = new Error(T(e));
        return t.code = "ENOENT", t;
      }
      function A(e, t) {
        return e instanceof Error && "ENOENT" === e.code && e.message === T(t);
      }
      function R(e, t) {
        if ("object" != typeof e || null === e || !("status" in e)) return !1;
        const r = e,
          n = function (e) {
            if (null == e.stdout) return {
              bytes: 0,
              prefix: Buffer.alloc(0)
            };
            const t = "string" == typeof e.stdout ? Buffer.from(e.stdout) : p([e.stdout]);
            return {
              bytes: t.length,
              prefix: t.subarray(0, 32)
            };
          }(r);
        return C({
          exitCode: "number" == typeof r.status ? r.status : null,
          stdoutBytes: n.bytes,
          stdoutPrefix: n.prefix,
          cwd: t
        });
      }
      function M(e) {
        return "object" == typeof e && null !== e && "emit" in e && "function" == typeof e.emit && "on" in e && "function" == typeof e.on && "stdout" in e && "stdin" in e;
      }
      function J(e, t) {
        if (R(e, t)) throw P(t);
        throw e;
      }
      function O(e, t) {
        return M(e) ? (function (e, t) {
          const r = new m(),
            n = new a.PassThrough();
          let s,
            o = !1;
          const i = e.stdout,
            c = e.emit.bind(e),
            l = e => {
              if (e) r.takeHeld();else {
                const e = r.takeHeld();
                void 0 === e || n.writableEnded || n.write(e);
              }
              n.writableEnded || n.end();
            },
            u = e => {
              const t = e?.[0];
              return null === t || "number" == typeof t ? t : null;
            },
            d = e => C({
              exitCode: u(e),
              stdoutBytes: r.bytes,
              stdoutPrefix: r.stdoutPrefix,
              cwd: t
            }),
            p = () => (o = !0, l(!0), c("error", P(t))),
            h = () => {
              void 0 !== s && 79 === u(s) && (c("exit", ...s), s = void 0);
            };
          i && (i.on("data", e => {
            if (o) return;
            const t = r.note(e);
            if (void 0 !== t) return n.write(t), void h();
            d(s) && p();
          }), i.on("error", e => {
            n.destroy(e);
          }), Object.defineProperty(e, "stdout", {
            configurable: !0,
            enumerable: !0,
            get: () => n
          })), e.emit = (e, ...t) => o ? "exit" !== e && "close" !== e && c(e, ...t) : "exit" === e ? (s = t, 79 !== u(t) ? c(e, ...t) : d(t) ? p() : !(!r.diverged && null != i) && (s = void 0, c(e, ...t))) : "close" === e ? d(t) || d(s) ? p() : (l(!1), h(), c(e, ...t)) : c(e, ...t);
        }(e, t), e) : "object" == typeof (r = e) && null !== r && !M(r) && "onData" in r && "function" == typeof r.onData && "onExit" in r && "function" == typeof r.onExit ? (function (e, t) {
          const r = new m(),
            n = [],
            s = e.onData.bind(e),
            o = e.onExit.bind(e);
          e.onData = e => (n.push(e), s(t => {
            const n = "string" == typeof t ? Buffer.from(t) : t,
              s = r.note(n);
            void 0 !== s && e("string" == typeof t ? s.toString("utf8") : s);
          })), e.onExit = e => o(s => {
            const o = r.takeHeld();
            if (C({
              exitCode: s.exitCode,
              stdoutBytes: r.bytes,
              stdoutPrefix: r.stdoutPrefix,
              cwd: t
            })) e(s);else {
              if (void 0 !== o) for (const e of n) e(o);
              e(s);
            }
          });
        }(e, t), e) : function (e) {
          return "object" == typeof e && null !== e && "then" in e && "function" == typeof e.then;
        }(e) ? e.then(e => e, e => J(e, t)) : e;
        var r;
      }
      r.d(t, ["Gq", 0, "exec_daemon.spawn.cwd_hop_cd_failed", "Gw", 0, l, "N6", 0, h, "yo", 0, "exec_daemon.spawn.cwd_hop"]);
    },
    61522(e, t, r) {
      "use strict";

      let n;
      const s = () => {
          if (void 0 === n) throw new Error("webp codec not registered: registerWebpCodec() must be called by a Node server before decoding/encoding webp");
          return n;
        },
        o = e => e.length >= 12 && "RIFF" === e.toString("ascii", 0, 4) && "WEBP" === e.toString("ascii", 8, 12);
      r.d(t, ["Tr", 0, () => void 0 !== n, "Vq", 0, e => s().encode(e), "gy", 0, e => {
        if (!o(e) || e.length < 16) return;
        const t = e.toString("ascii", 12, 16);
        if ("VP8 " === t) {
          if (e.length < 30 || 157 !== e[23] || 1 !== e[24] || 42 !== e[25]) return;
          return {
            width: 16383 & (e[26] | e[27] << 8),
            height: 16383 & (e[28] | e[29] << 8)
          };
        }
        if ("VP8L" === t) {
          if (e.length < 25 || 47 !== e[20]) return;
          const t = (e[21] | e[22] << 8 | e[23] << 16 | e[24] << 24) >>> 0;
          return {
            width: 1 + (16383 & t),
            height: 1 + (t >> 14 & 16383)
          };
        }
        if ("VP8X" === t) {
          if (e.length < 30) return;
          return {
            width: 1 + (e[24] | e[25] << 8 | e[26] << 16),
            height: 1 + (e[27] | e[28] << 8 | e[29] << 16)
          };
        }
      }, "jn", 0, e => s().decode(e), "vE", 0, o]);
    },
    73015(e, t, r) {
      "use strict";

      r.d(t, {
        D9: () => d
      });
      var n = r(73024);
      function s(e) {
        if (!("linux" !== process.platform || void 0 === e || e <= 0)) try {
          (0, n.writeFileSync)(`/proc/${e}/oom_score_adj`, "0");
        } catch {}
      }
      var o = r(87199);
      const i = /^\/sys\/fs\/cgroup\/[A-Za-z0-9_/.-]+$/,
        a = Object.freeze({
          kind: "direct"
        });
      function c({
        workloadCgroupDir: e,
        hopCwd: t
      }) {
        const r = `echo $$ 2>/dev/null > '${e}/cgroup.procs'; echo 0 2>/dev/null > /proc/$$/oom_score_adj; `;
        return void 0 !== t ? r + o.N6 : `${r}exec "$0" "$@"`;
      }
      function l(e) {
        try {
          return !!(0, n.statSync)(e).isDirectory() && ((0, n.accessSync)(`${e}/cgroup.procs`, n.constants.W_OK), !0);
        } catch {
          return !1;
        }
      }
      const u = function (e, t, r = l) {
        return "linux" === e && void 0 !== t && i.test(t) && !t.includes("..") && r(t) ? Object.freeze({
          kind: "armed",
          workloadCgroupDir: t,
          executable: "/bin/sh",
          argumentPrefix: Object.freeze(["-c", c({
            workloadCgroupDir: t
          })])
        }) : a;
      }(process.platform, process.env.CURSOR_WORKLOAD_CGROUP);
      const d = function (e, t = s) {
        return function (r, n, s, ...i) {
          const a = i[0],
            l = (0, o.qr)() && null !== (u = a) && "object" == typeof u && !Array.isArray(u) ? (0, o.mM)(n, s, a) : void 0;
          var u;
          let d,
            p = n,
            m = [...s],
            h = i;
          !0 === l?.hopped && void 0 !== l.hopCwd ? (h = function (e, t) {
            return [t, ...e.slice(1)];
          }(i, l.options), "armed" === e.kind ? (p = "/bin/sh", m = ["-c", c({
            workloadCgroupDir: e.workloadCgroupDir,
            hopCwd: l.hopCwd
          }), o.Gw, l.hopCwd, n, ...s]) : (p = l.command, m = l.args)) : "armed" === e.kind && (p = e.executable, m = [...e.argumentPrefix, n, ...s]);
          try {
            d = r(p, m, ...h);
          } catch (e) {
            throw !0 === l?.hopped && void 0 !== l.hopCwd && (0, o.KX)(e, l.hopCwd), e;
          }
          return function (e, t) {
            "object" == typeof e && null !== e && "pid" in e && "number" == typeof e.pid ? t(e.pid) : "object" == typeof e && null !== e && "child" in e && "object" == typeof e.child && null !== e.child && "pid" in e.child && "number" == typeof e.child.pid && t(e.child.pid);
          }(d, t), !0 === l?.hopped && void 0 !== l.hopCwd ? (0, o.wr)(d, l.hopCwd) : d;
        };
      }(u);
    },
    68503(e, t, r) {
      "use strict";

      r.d(t, {
        r_: () => n,
        sh: () => s
      });
      function n(e) {
        return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      }
      function s(e) {
        let t = encodeURIComponent(e);
        return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
      }
      r.d(t, ["O2", 0, "agent-transcripts"]);
    },
    91434(e, t, r) {
      "use strict";

      r.d(t, {
        Jt: () => s,
        W2: () => n
      });
      class n extends Error {
        constructor(e) {
          super(e), this.name = "WriteIterableClosedError";
        }
      }
      function s() {
        const e = [],
          t = [];
        let r,
          s = !1,
          o = () => {},
          i = () => {};
        const a = () => {
          const e = new Promise((e, t) => {
            o = e, i = t;
          });
          return e.catch(() => {}), e;
        };
        let c = a();
        function l(t, r) {
          for (; e.length > 0;) {
            const n = e.shift();
            r ? n.reject(r) : n.resolve(t);
          }
        }
        function u(e) {
          t.length = 0, i(e), c = Promise.reject(e), c.catch(() => {});
        }
        return {
          async write(o) {
            if (s) throw r ?? new n("WritableIterable is closed");
            const i = e.shift();
            if (i) {
              if (i.resolve({
                done: !1,
                value: o
              }), e.length > 0) return;
            } else t.push(o);
            const a = t.length + 1;
            for (let e = 0; e < a; e++) await c;
          },
          throw(e) {
            s || (s = !0, r = e, u(e), l({
              done: !0,
              value: void 0
            }, e));
          },
          close() {
            s || (s = !0, t.length = 0, o(), c = Promise.reject(new n("WritableIterable is closed")), c.catch(() => {}), l({
              done: !0,
              value: void 0
            }));
          },
          [Symbol.asyncIterator]: () => ({
            next() {
              o(), c = a();
              const n = t.shift();
              return void 0 !== n ? Promise.resolve({
                done: !1,
                value: n
              }) : s ? r ? Promise.reject(r) : Promise.resolve({
                done: !0,
                value: void 0
              }) : new Promise((t, r) => {
                e.push({
                  resolve: t,
                  reject: r
                });
              });
            },
            throw: e => (s = !0, r = e, t.length = 0, u(e), l({
              done: !0,
              value: void 0
            }, e), Promise.resolve({
              done: !0,
              value: void 0
            })),
            return: () => (s = !0, t.length = 0, o(), c = Promise.reject(new Error("Iterator was closed")), c.catch(() => {}), l({
              done: !0,
              value: void 0
            }), Promise.resolve({
              done: !0,
              value: void 0
            }))
          })
        };
      }
    },
    43411(e) {
      "use strict";

      e.exports = JSON.parse('{"$id":"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#","description":"Meta-schema for $data reference (JSON AnySchema extension proposal)","type":"object","required":["$data"],"properties":{"$data":{"type":"string","anyOf":[{"format":"relative-json-pointer"},{"format":"json-pointer"}]}},"additionalProperties":false}');
    },
    88345(e) {
      "use strict";

      e.exports = JSON.parse('{"$schema":"http://json-schema.org/draft-07/schema#","$id":"http://json-schema.org/draft-07/schema#","title":"Core schema meta-schema","definitions":{"schemaArray":{"type":"array","minItems":1,"items":{"$ref":"#"}},"nonNegativeInteger":{"type":"integer","minimum":0},"nonNegativeIntegerDefault0":{"allOf":[{"$ref":"#/definitions/nonNegativeInteger"},{"default":0}]},"simpleTypes":{"enum":["array","boolean","integer","null","number","object","string"]},"stringArray":{"type":"array","items":{"type":"string"},"uniqueItems":true,"default":[]}},"type":["object","boolean"],"properties":{"$id":{"type":"string","format":"uri-reference"},"$schema":{"type":"string","format":"uri"},"$ref":{"type":"string","format":"uri-reference"},"$comment":{"type":"string"},"title":{"type":"string"},"description":{"type":"string"},"default":true,"readOnly":{"type":"boolean","default":false},"examples":{"type":"array","items":true},"multipleOf":{"type":"number","exclusiveMinimum":0},"maximum":{"type":"number"},"exclusiveMaximum":{"type":"number"},"minimum":{"type":"number"},"exclusiveMinimum":{"type":"number"},"maxLength":{"$ref":"#/definitions/nonNegativeInteger"},"minLength":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"pattern":{"type":"string","format":"regex"},"additionalItems":{"$ref":"#"},"items":{"anyOf":[{"$ref":"#"},{"$ref":"#/definitions/schemaArray"}],"default":true},"maxItems":{"$ref":"#/definitions/nonNegativeInteger"},"minItems":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"uniqueItems":{"type":"boolean","default":false},"contains":{"$ref":"#"},"maxProperties":{"$ref":"#/definitions/nonNegativeInteger"},"minProperties":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"required":{"$ref":"#/definitions/stringArray"},"additionalProperties":{"$ref":"#"},"definitions":{"type":"object","additionalProperties":{"$ref":"#"},"default":{}},"properties":{"type":"object","additionalProperties":{"$ref":"#"},"default":{}},"patternProperties":{"type":"object","additionalProperties":{"$ref":"#"},"propertyNames":{"format":"regex"},"default":{}},"dependencies":{"type":"object","additionalProperties":{"anyOf":[{"$ref":"#"},{"$ref":"#/definitions/stringArray"}]}},"propertyNames":{"$ref":"#"},"const":true,"enum":{"type":"array","items":true,"minItems":1,"uniqueItems":true},"type":{"anyOf":[{"$ref":"#/definitions/simpleTypes"},{"type":"array","items":{"$ref":"#/definitions/simpleTypes"},"minItems":1,"uniqueItems":true}]},"format":{"type":"string"},"contentMediaType":{"type":"string"},"contentEncoding":{"type":"string"},"if":{"$ref":"#"},"then":{"$ref":"#"},"else":{"$ref":"#"},"allOf":{"$ref":"#/definitions/schemaArray"},"anyOf":{"$ref":"#/definitions/schemaArray"},"oneOf":{"$ref":"#/definitions/schemaArray"},"not":{"$ref":"#"}},"default":true}');
    }