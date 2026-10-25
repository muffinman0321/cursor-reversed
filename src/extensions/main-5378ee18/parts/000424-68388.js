68388(e, t, r) {
      "use strict";

      r.d(t, {
        BJ: () => p,
        DN: () => c,
        ZU: () => u,
        fl: () => f,
        kM: () => m,
        o1: () => l,
        oL: () => h,
        yn: () => a
      });
      var n = r(51455),
        o = r(48161),
        s = r(76760),
        i = r(73136);
      function a(e, t) {
        return void 0 !== e && ("win32" === process.platform ? (0, s.normalize)(e).toLowerCase() === (0, s.normalize)(t).toLowerCase() : e === t);
      }
      function l(e, t) {
        const r = function (e) {
          return e.replace(/^~(?=$|\/|\\)/, (0, o.homedir)());
        }(function (e) {
          if (!e.startsWith("file://")) return e;
          try {
            return (0, i.fileURLToPath)(e);
          } catch {
            return e;
          }
        }(e));
        return t && !(0, s.isAbsolute)(r) ? (0, s.resolve)(t, r) : (0, s.resolve)(r);
      }
      async function c(e, t) {
        const r = l(e, t);
        let o = r;
        for (;;) try {
          const e = await (0, n.realpath)(o);
          return (0, s.resolve)(e, (0, s.relative)(o, r));
        } catch (e) {
          if ("ENOENT" !== e.code) return null;
          const t = (0, s.dirname)(o);
          if (t === o) return r;
          o = t;
        }
      }
      function u({
        basePath: e,
        targetPath: t
      }) {
        const r = (0, s.resolve)(e),
          n = (0, s.resolve)(e, t);
        return r === (0, s.parse)(r).root ? (0, s.parse)(n).root === r && (n === r || n.length > r.length) : n === r || n.startsWith(r + s.sep);
      }
      function d(e, t) {
        for (const r of t) if (u({
          basePath: r,
          targetPath: e
        })) return !0;
        return !1;
      }
      function p(e, t) {
        const r = "win32" === process.platform || "darwin" === process.platform,
          n = r ? e.toLowerCase() : e,
          o = r ? t.toLowerCase() : t;
        if (n === o) return !0;
        const i = o.endsWith(s.sep) ? o : o + s.sep;
        return n.startsWith(i);
      }
      function h(e) {
        return e.replace(/\\/g, "/");
      }
      function m(e) {
        return h(e).includes(".cursor/worktrees");
      }
      function f(e) {
        const {
          targetPath: t,
          workspacePaths: r,
          mainWorktreePath: n
        } = e;
        if (void 0 === t) return !1;
        if (0 === r.length) return !1;
        if (!r.every(e => m(e))) return !1;
        if (d(t, r)) return !1;
        const o = (0, s.isAbsolute)(t) ? [(0, s.resolve)(t)] : r.map(e => (0, s.resolve)(e, t)),
          i = r.map(e => function (e) {
            const t = h(e),
              r = "/.cursor/worktrees/",
              n = t.indexOf(r);
            if (-1 === n) return;
            const o = t.slice(n + 19).split("/");
            if (o.length < 2) return;
            const s = o[0] ?? "";
            return 0 !== s.length ? t.slice(0, n + 19 + s.length) : void 0;
          }(e)).filter(e => void 0 !== e);
        return !!(i.length > 0 && o.some(e => d(e, i))) || !(void 0 === n || !o.some(e => d(e, [n])));
      }
      r.d(t, ["PS", 0, "You cannot search other worktrees for this repository, stay within your workspace paths."]);
    },
    65716(e, t, r) {
      "use strict";

      r.d(t, {
        MU: () => a,
        PH: () => s,
        TJ: () => c,
        cb: () => i,
        wj: () => l,
        xb: () => o
      });
      var n = r(97357);
      function o(e, t, r) {
        const {
            max: o = 4
          } = r ?? {},
          s = (0, n.from)(e).pipe((0, n.map)(e => (0, n.defer)(() => (0, n.from)(t(e)).pipe((0, n.map)(t => ({
            k: e,
            v: t
          }))))), (0, n.mergeAll)(o), (0, n.reduce)((e, t) => (e.set(t.k, t.v), e), new Map()));
        return (0, n.firstValueFrom)(s);
      }
      async function s(e, t, r) {
        const {
            max: o = 4
          } = r ?? {},
          s = (0, n.from)(e.map((e, t) => t)).pipe((0, n.map)(r => (0, n.defer)(() => (0, n.from)(t(e[r])).pipe((0, n.map)(e => ({
            idx: r,
            v: e
          }))))), (0, n.mergeAll)(o), (0, n.reduce)((e, t) => (e[t.idx] = t.v, e), []));
        return (0, n.firstValueFrom)(s);
      }
      function i(e) {
        return new Promise(t => {
          setTimeout(t, e);
        });
      }
      class a extends Error {
        constructor(e) {
          super(e), this.name = "TimeoutError";
        }
      }
      function l(e, t, r) {
        return (0, n.firstValueFrom)((0, n.from)(e).pipe((0, n.timeout)({
          first: t,
          with: () => (0, n.throwError)(() => new a(r ?? `Promise timed out after ${t}ms`))
        })));
      }
      class c {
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
            o = (0, n.firstValueFrom)(this.opResultStream.pipe((0, n.filter)(e => e.id === t))).then(e => e.error ? Promise.reject(e.error) : Promise.resolve(e.result));
          return this.opQueue.next(r), o;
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
    87199(e, t, r) {
      "use strict";

      r.d(t, {
        $Y: () => E,
        $f: () => _,
        A: () => b,
        D1: () => S,
        KX: () => O,
        Vn: () => A,
        Zv: () => h,
        fK: () => P,
        iA: () => T,
        mM: () => x,
        qr: () => k,
        wr: () => D,
        wz: () => I
      });
      var n = r(77598),
        o = r(73024),
        s = r(48161),
        i = r(76760),
        a = r(57075);
      const l = "/cursor/stores",
        c = "cursor-fuse-cwd",
        u = "cursor-fuse-cwd:cd",
        d = Buffer.from(u);
      function p(e) {
        return Buffer.from(Buffer.concat(e));
      }
      class h {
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
      const m = `cd "$1" || { printf %s '${u}'; exit 79; }; shift; exec "$@"`;
      function f() {
        try {
          return (0, o.readFileSync)("/proc/self/mountinfo", "utf8");
        } catch {
          return;
        }
      }
      let g,
        y,
        v = f;
      function w(e, t) {
        return "/" === t || e === t || e.startsWith(`${t}/`);
      }
      function b(e, t) {
        const r = function (e) {
          return e?.readMountinfo ?? v;
        }(t)();
        if (void 0 === r) return !1;
        const n = function (e, t) {
          let r;
          for (const n of t) w(e, n.mountPoint) && (void 0 === r || n.mountPoint.length >= r.mountPoint.length) && (r = n);
          return r;
        }(i.resolve(e), function (e) {
          return g === e && void 0 !== y || (g = e, y = function (e) {
            const t = [];
            for (const o of e.split("\n")) {
              if (0 === o.length) continue;
              const e = o.split(" ");
              if (e.length < 10) continue;
              let s = -1;
              for (let t = 6; t < e.length; t++) if ("-" === e[t]) {
                s = t;
                break;
              }
              const i = e[4],
                a = -1 === s ? void 0 : e[s + 1];
              void 0 !== i && void 0 !== a && 0 !== a.length && t.push({
                mountPoint: (n = i, r = n.replace(/\\([0-7]{3})/g, (e, t) => String.fromCharCode(Number.parseInt(t, 8))), "/" === r ? "/" : r.replace(/\/+$/, "")),
                fstype: a
              });
            }
            var r, n;
            return t;
          }(e)), y;
        }(r));
        return void 0 !== n && ("fuse" === (o = n.fstype) || "fuseblk" === o || o.startsWith("fuse."));
        var o;
      }
      function _(e) {
        const t = i.resolve(e);
        return t === l || t.startsWith(`${l}/`);
      }
      function S(e) {
        const t = e?.processCwd ?? process.cwd();
        return "linux" === (e?.platform ?? process.platform) && b(t, e) ? e?.tmpdir ?? (0, s.tmpdir)() : t;
      }
      function x(e, t, r, n) {
        const o = n?.platform ?? process.platform,
          s = r?.cwd;
        if ("linux" !== o || void 0 === s || r?.shell || !b(s, n)) return {
          command: e,
          args: [...t],
          options: r,
          hopped: !1
        };
        const a = i.resolve(s),
          l = S({
            processCwd: n?.processCwd,
            tmpdir: n?.tmpdir,
            platform: o,
            readMountinfo: n?.readMountinfo
          });
        return {
          command: "/bin/sh",
          args: ["-c", m, c, a, e, ...t],
          options: {
            ...r,
            cwd: l
          },
          hopped: !0,
          hopCwd: a
        };
      }
      function k(e = process.env) {
        return "1" === e.CURSOR_SPAWN_CWD_HOP;
      }
      function T(e) {
        return {
          cwdKind: _(e) ? "agent_store_fuse" : "fuse",
          cwdHash: (0, n.createHash)("sha256").update(e, "utf8").digest("hex").slice(0, 12)
        };
      }
      function E(e, t = process.env) {
        return k(t) && void 0 !== e && b(e);
      }
      function C(e) {
        return `working directory is not accessible: ${i.resolve(e)}`;
      }
      function I(e) {
        return E(e.cwd, e.env) && 79 === e.exitCode && 18 === e.stdoutBytes && ("string" == typeof (t = e.stdoutPrefix) ? t === u : Buffer.from(t).equals(Buffer.from(u)));
        var t;
      }
      function A(e) {
        const t = new Error(C(e));
        return t.code = "ENOENT", t;
      }
      function P(e, t) {
        return e instanceof Error && "ENOENT" === e.code && e.message === C(t);
      }
      function M(e, t) {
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
        return I({
          exitCode: "number" == typeof r.status ? r.status : null,
          stdoutBytes: n.bytes,
          stdoutPrefix: n.prefix,
          cwd: t
        });
      }
      function R(e) {
        return "object" == typeof e && null !== e && "emit" in e && "function" == typeof e.emit && "on" in e && "function" == typeof e.on && "stdout" in e && "stdin" in e;
      }
      function O(e, t) {
        if (M(e, t)) throw A(t);
        throw e;
      }
      function D(e, t) {
        return R(e) ? (function (e, t) {
          const r = new h(),
            n = new a.PassThrough();
          let o,
            s = !1;
          const i = e.stdout,
            l = e.emit.bind(e),
            c = e => {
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
            d = e => I({
              exitCode: u(e),
              stdoutBytes: r.bytes,
              stdoutPrefix: r.stdoutPrefix,
              cwd: t
            }),
            p = () => (s = !0, c(!0), l("error", A(t))),
            m = () => {
              void 0 !== o && 79 === u(o) && (l("exit", ...o), o = void 0);
            };
          i && (i.on("data", e => {
            if (s) return;
            const t = r.note(e);
            if (void 0 !== t) return n.write(t), void m();
            d(o) && p();
          }), i.on("error", e => {
            n.destroy(e);
          }), Object.defineProperty(e, "stdout", {
            configurable: !0,
            enumerable: !0,
            get: () => n
          })), e.emit = (e, ...t) => s ? "exit" !== e && "close" !== e && l(e, ...t) : "exit" === e ? (o = t, 79 !== u(t) ? l(e, ...t) : d(t) ? p() : !(!r.diverged && null != i) && (o = void 0, l(e, ...t))) : "close" === e ? d(t) || d(o) ? p() : (c(!1), m(), l(e, ...t)) : l(e, ...t);
        }(e, t), e) : "object" == typeof (r = e) && null !== r && !R(r) && "onData" in r && "function" == typeof r.onData && "onExit" in r && "function" == typeof r.onExit ? (function (e, t) {
          const r = new h(),
            n = [],
            o = e.onData.bind(e),
            s = e.onExit.bind(e);
          e.onData = e => (n.push(e), o(t => {
            const n = "string" == typeof t ? Buffer.from(t) : t,
              o = r.note(n);
            void 0 !== o && e("string" == typeof t ? o.toString("utf8") : o);
          })), e.onExit = e => s(o => {
            const s = r.takeHeld();
            if (I({
              exitCode: o.exitCode,
              stdoutBytes: r.bytes,
              stdoutPrefix: r.stdoutPrefix,
              cwd: t
            })) e(o);else {
              if (void 0 !== s) for (const e of n) e(s);
              e(o);
            }
          });
        }(e, t), e) : function (e) {
          return "object" == typeof e && null !== e && "then" in e && "function" == typeof e.then;
        }(e) ? e.then(e => e, e => O(e, t)) : e;
        var r;
      }
      r.d(t, ["Gq", 0, "exec_daemon.spawn.cwd_hop_cd_failed", "Gw", 0, c, "N6", 0, m, "yo", 0, "exec_daemon.spawn.cwd_hop"]);
    },
    73015(e, t, r) {
      "use strict";

      r.d(t, {
        D9: () => d
      });
      var n = r(73024);
      function o(e) {
        if (!("linux" !== process.platform || void 0 === e || e <= 0)) try {
          (0, n.writeFileSync)(`/proc/${e}/oom_score_adj`, "0");
        } catch {}
      }
      var s = r(87199);
      const i = /^\/sys\/fs\/cgroup\/[A-Za-z0-9_/.-]+$/,
        a = Object.freeze({
          kind: "direct"
        });
      function l({
        workloadCgroupDir: e,
        hopCwd: t
      }) {
        const r = `echo $$ 2>/dev/null > '${e}/cgroup.procs'; echo 0 2>/dev/null > /proc/$$/oom_score_adj; `;
        return void 0 !== t ? r + s.N6 : `${r}exec "$0" "$@"`;
      }
      function c(e) {
        try {
          return !!(0, n.statSync)(e).isDirectory() && ((0, n.accessSync)(`${e}/cgroup.procs`, n.constants.W_OK), !0);
        } catch {
          return !1;
        }
      }
      const u = function (e, t, r = c) {
        return "linux" === e && void 0 !== t && i.test(t) && !t.includes("..") && r(t) ? Object.freeze({
          kind: "armed",
          workloadCgroupDir: t,
          executable: "/bin/sh",
          argumentPrefix: Object.freeze(["-c", l({
            workloadCgroupDir: t
          })])
        }) : a;
      }(process.platform, process.env.CURSOR_WORKLOAD_CGROUP);
      const d = function (e, t = o) {
        return function (r, n, o, ...i) {
          const a = i[0],
            c = (0, s.qr)() && null !== (u = a) && "object" == typeof u && !Array.isArray(u) ? (0, s.mM)(n, o, a) : void 0;
          var u;
          let d,
            p = n,
            h = [...o],
            m = i;
          !0 === c?.hopped && void 0 !== c.hopCwd ? (m = function (e, t) {
            return [t, ...e.slice(1)];
          }(i, c.options), "armed" === e.kind ? (p = "/bin/sh", h = ["-c", l({
            workloadCgroupDir: e.workloadCgroupDir,
            hopCwd: c.hopCwd
          }), s.Gw, c.hopCwd, n, ...o]) : (p = c.command, h = c.args)) : "armed" === e.kind && (p = e.executable, h = [...e.argumentPrefix, n, ...o]);
          try {
            d = r(p, h, ...m);
          } catch (e) {
            throw !0 === c?.hopped && void 0 !== c.hopCwd && (0, s.KX)(e, c.hopCwd), e;
          }
          return function (e, t) {
            "object" == typeof e && null !== e && "pid" in e && "number" == typeof e.pid ? t(e.pid) : "object" == typeof e && null !== e && "child" in e && "object" == typeof e.child && null !== e.child && "pid" in e.child && "number" == typeof e.child.pid && t(e.child.pid);
          }(d, t), !0 === c?.hopped && void 0 !== c.hopCwd ? (0, s.wr)(d, c.hopCwd) : d;
        };
      }(u);
    },
    68503(e, t, r) {
      "use strict";

      r.d(t, {
        r_: () => n,
        sh: () => o
      });
      function n(e) {
        return e.replace(/[^a-zA-Z0-9]/g, "-").replace(/-+/g, "-").replace(/^-+|-+$/g, "");
      }
      function o(e) {
        let t = encodeURIComponent(e);
        return t = t.replace(/%/g, "_"), t.length > 200 && (t = t.slice(0, 200)), t;
      }
      r.d(t, ["O2", 0, "agent-transcripts"]);
    },
    91434(e, t, r) {
      "use strict";

      r.d(t, {
        Jt: () => o,
        W2: () => n
      });
      class n extends Error {
        constructor(e) {
          super(e), this.name = "WriteIterableClosedError";
        }
      }
      function o() {
        const e = [],
          t = [];
        let r,
          o = !1,
          s = () => {},
          i = () => {};
        const a = () => {
          const e = new Promise((e, t) => {
            s = e, i = t;
          });
          return e.catch(() => {}), e;
        };
        let l = a();
        function c(t, r) {
          for (; e.length > 0;) {
            const n = e.shift();
            r ? n.reject(r) : n.resolve(t);
          }
        }
        function u(e) {
          t.length = 0, i(e), l = Promise.reject(e), l.catch(() => {});
        }
        return {
          async write(s) {
            if (o) throw r ?? new n("WritableIterable is closed");
            const i = e.shift();
            if (i) {
              if (i.resolve({
                done: !1,
                value: s
              }), e.length > 0) return;
            } else t.push(s);
            const a = t.length + 1;
            for (let e = 0; e < a; e++) await l;
          },
          throw(e) {
            o || (o = !0, r = e, u(e), c({
              done: !0,
              value: void 0
            }, e));
          },
          close() {
            o || (o = !0, t.length = 0, s(), l = Promise.reject(new n("WritableIterable is closed")), l.catch(() => {}), c({
              done: !0,
              value: void 0
            }));
          },
          [Symbol.asyncIterator]: () => ({
            next() {
              s(), l = a();
              const n = t.shift();
              return void 0 !== n ? Promise.resolve({
                done: !1,
                value: n
              }) : o ? r ? Promise.reject(r) : Promise.resolve({
                done: !0,
                value: void 0
              }) : new Promise((t, r) => {
                e.push({
                  resolve: t,
                  reject: r
                });
              });
            },
            throw: e => (o = !0, r = e, t.length = 0, u(e), c({
              done: !0,
              value: void 0
            }, e), Promise.resolve({
              done: !0,
              value: void 0
            })),
            return: () => (o = !0, t.length = 0, s(), l = Promise.reject(new Error("Iterator was closed")), l.catch(() => {}), c({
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