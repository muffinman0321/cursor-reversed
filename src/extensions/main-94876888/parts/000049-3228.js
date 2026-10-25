3228(e, t, r) {
      "use strict";

      r.d(t, {
        $f: () => w,
        KX: () => P,
        mM: () => b,
        qr: () => S,
        wr: () => O
      });
      r(7598);
      var n = r(3024),
        s = r(8161),
        o = r(6760),
        i = r(7075);
      const a = "/cursor/stores",
        c = "cursor-fuse-cwd",
        u = "cursor-fuse-cwd:cd",
        l = Buffer.from(u);
      function d(e) {
        return Buffer.from(Buffer.concat(e));
      }
      class p {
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
            this.prefix = d([this.prefix, t.subarray(0, e)]);
          }
          if (this.released) return t;
          const r = d([this.held, t]);
          if (!(r.length <= l.length && l.subarray(0, r.length).equals(r))) return this.released = !0, this.held = Buffer.alloc(0), r;
          this.held = r;
        }
        takeHeld() {
          if (0 === this.held.length) return void (this.released = !0);
          const e = this.held;
          return this.held = Buffer.alloc(0), this.released = !0, e;
        }
      }
      const f = `cd "$1" || { printf %s '${u}'; exit 79; }; shift; exec "$@"`;
      function h() {
        try {
          return (0, n.readFileSync)("/proc/self/mountinfo", "utf8");
        } catch {
          return;
        }
      }
      let m,
        g,
        y = h;
      function _(e, t) {
        return "/" === t || e === t || e.startsWith(`${t}/`);
      }
      function v(e, t) {
        const r = function (e) {
          return e?.readMountinfo ?? y;
        }(t)();
        if (void 0 === r) return !1;
        const n = function (e, t) {
          let r;
          for (const n of t) _(e, n.mountPoint) && (void 0 === r || n.mountPoint.length >= r.mountPoint.length) && (r = n);
          return r;
        }(o.resolve(e), function (e) {
          return m === e && void 0 !== g || (m = e, g = function (e) {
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
          }(e)), g;
        }(r));
        return void 0 !== n && ("fuse" === (s = n.fstype) || "fuseblk" === s || s.startsWith("fuse."));
        var s;
      }
      function w(e) {
        const t = o.resolve(e);
        return t === a || t.startsWith(`${a}/`);
      }
      function b(e, t, r, n) {
        const i = n?.platform ?? process.platform,
          a = r?.cwd;
        if ("linux" !== i || void 0 === a || r?.shell || !v(a, n)) return {
          command: e,
          args: [...t],
          options: r,
          hopped: !1
        };
        const u = o.resolve(a),
          l = function (e) {
            const t = e?.processCwd ?? process.cwd();
            return "linux" === (e?.platform ?? process.platform) && v(t, e) ? e?.tmpdir ?? (0, s.tmpdir)() : t;
          }({
            processCwd: n?.processCwd,
            tmpdir: n?.tmpdir,
            platform: i,
            readMountinfo: n?.readMountinfo
          });
        return {
          command: "/bin/sh",
          args: ["-c", f, c, u, e, ...t],
          options: {
            ...r,
            cwd: l
          },
          hopped: !0,
          hopCwd: u
        };
      }
      function S(e = process.env) {
        return "1" === e.CURSOR_SPAWN_CWD_HOP;
      }
      function k(e) {
        return `working directory is not accessible: ${o.resolve(e)}`;
      }
      function E(e) {
        return function (e, t = process.env) {
          return S(t) && void 0 !== e && v(e);
        }(e.cwd, e.env) && 79 === e.exitCode && 18 === e.stdoutBytes && ("string" == typeof (t = e.stdoutPrefix) ? t === u : Buffer.from(t).equals(Buffer.from(u)));
        var t;
      }
      function x(e) {
        const t = new Error(k(e));
        return t.code = "ENOENT", t;
      }
      function T(e, t) {
        if ("object" != typeof e || null === e || !("status" in e)) return !1;
        const r = e,
          n = function (e) {
            if (null == e.stdout) return {
              bytes: 0,
              prefix: Buffer.alloc(0)
            };
            const t = "string" == typeof e.stdout ? Buffer.from(e.stdout) : d([e.stdout]);
            return {
              bytes: t.length,
              prefix: t.subarray(0, 32)
            };
          }(r);
        return E({
          exitCode: "number" == typeof r.status ? r.status : null,
          stdoutBytes: n.bytes,
          stdoutPrefix: n.prefix,
          cwd: t
        });
      }
      function I(e) {
        return "object" == typeof e && null !== e && "emit" in e && "function" == typeof e.emit && "on" in e && "function" == typeof e.on && "stdout" in e && "stdin" in e;
      }
      function P(e, t) {
        if (T(e, t)) throw x(t);
        throw e;
      }
      function O(e, t) {
        return I(e) ? (function (e, t) {
          const r = new p(),
            n = new i.PassThrough();
          let s,
            o = !1;
          const a = e.stdout,
            c = e.emit.bind(e),
            u = e => {
              if (e) r.takeHeld();else {
                const e = r.takeHeld();
                void 0 === e || n.writableEnded || n.write(e);
              }
              n.writableEnded || n.end();
            },
            l = e => {
              const t = e?.[0];
              return null === t || "number" == typeof t ? t : null;
            },
            d = e => E({
              exitCode: l(e),
              stdoutBytes: r.bytes,
              stdoutPrefix: r.stdoutPrefix,
              cwd: t
            }),
            f = () => (o = !0, u(!0), c("error", x(t))),
            h = () => {
              void 0 !== s && 79 === l(s) && (c("exit", ...s), s = void 0);
            };
          a && (a.on("data", e => {
            if (o) return;
            const t = r.note(e);
            if (void 0 !== t) return n.write(t), void h();
            d(s) && f();
          }), a.on("error", e => {
            n.destroy(e);
          }), Object.defineProperty(e, "stdout", {
            configurable: !0,
            enumerable: !0,
            get: () => n
          })), e.emit = (e, ...t) => o ? "exit" !== e && "close" !== e && c(e, ...t) : "exit" === e ? (s = t, 79 !== l(t) ? c(e, ...t) : d(t) ? f() : !(!r.diverged && null != a) && (s = void 0, c(e, ...t))) : "close" === e ? d(t) || d(s) ? f() : (u(!1), h(), c(e, ...t)) : c(e, ...t);
        }(e, t), e) : "object" == typeof (r = e) && null !== r && !I(r) && "onData" in r && "function" == typeof r.onData && "onExit" in r && "function" == typeof r.onExit ? (function (e, t) {
          const r = new p(),
            n = [],
            s = e.onData.bind(e),
            o = e.onExit.bind(e);
          e.onData = e => (n.push(e), s(t => {
            const n = "string" == typeof t ? Buffer.from(t) : t,
              s = r.note(n);
            void 0 !== s && e("string" == typeof t ? s.toString("utf8") : s);
          })), e.onExit = e => o(s => {
            const o = r.takeHeld();
            if (E({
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
        }(e) ? e.then(e => e, e => P(e, t)) : e;
        var r;
      }
      r.d(t, ["Gw", 0, c, "N6", 0, f]);
    },
    3015(e, t, r) {
      "use strict";

      r.d(t, {
        D9: () => d
      });
      var n = r(3024);
      function s(e) {
        if (!("linux" !== process.platform || void 0 === e || e <= 0)) try {
          (0, n.writeFileSync)(`/proc/${e}/oom_score_adj`, "0");
        } catch {}
      }
      var o = r(3228);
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
      function u(e) {
        try {
          return !!(0, n.statSync)(e).isDirectory() && ((0, n.accessSync)(`${e}/cgroup.procs`, n.constants.W_OK), !0);
        } catch {
          return !1;
        }
      }
      const l = function (e, t, r = u) {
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
            u = (0, o.qr)() && null !== (l = a) && "object" == typeof l && !Array.isArray(l) ? (0, o.mM)(n, s, a) : void 0;
          var l;
          let d,
            p = n,
            f = [...s],
            h = i;
          !0 === u?.hopped && void 0 !== u.hopCwd ? (h = function (e, t) {
            return [t, ...e.slice(1)];
          }(i, u.options), "armed" === e.kind ? (p = "/bin/sh", f = ["-c", c({
            workloadCgroupDir: e.workloadCgroupDir,
            hopCwd: u.hopCwd
          }), o.Gw, u.hopCwd, n, ...s]) : (p = u.command, f = u.args)) : "armed" === e.kind && (p = e.executable, f = [...e.argumentPrefix, n, ...s]);
          try {
            d = r(p, f, ...h);
          } catch (e) {
            throw !0 === u?.hopped && void 0 !== u.hopCwd && (0, o.KX)(e, u.hopCwd), e;
          }
          return function (e, t) {
            "object" == typeof e && null !== e && "pid" in e && "number" == typeof e.pid ? t(e.pid) : "object" == typeof e && null !== e && "child" in e && "object" == typeof e.child && null !== e.child && "pid" in e.child && "number" == typeof e.child.pid && t(e.child.pid);
          }(d, t), !0 === u?.hopped && void 0 !== u.hopCwd ? (0, o.wr)(d, u.hopCwd) : d;
        };
      }(l);
    },
    3411(e) {
      "use strict";

      e.exports = JSON.parse('{"$id":"https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#","description":"Meta-schema for $data reference (JSON AnySchema extension proposal)","type":"object","required":["$data"],"properties":{"$data":{"type":"string","anyOf":[{"format":"relative-json-pointer"},{"format":"json-pointer"}]}},"additionalProperties":false}');
    },
    8345(e) {
      "use strict";

      e.exports = JSON.parse('{"$schema":"http://json-schema.org/draft-07/schema#","$id":"http://json-schema.org/draft-07/schema#","title":"Core schema meta-schema","definitions":{"schemaArray":{"type":"array","minItems":1,"items":{"$ref":"#"}},"nonNegativeInteger":{"type":"integer","minimum":0},"nonNegativeIntegerDefault0":{"allOf":[{"$ref":"#/definitions/nonNegativeInteger"},{"default":0}]},"simpleTypes":{"enum":["array","boolean","integer","null","number","object","string"]},"stringArray":{"type":"array","items":{"type":"string"},"uniqueItems":true,"default":[]}},"type":["object","boolean"],"properties":{"$id":{"type":"string","format":"uri-reference"},"$schema":{"type":"string","format":"uri"},"$ref":{"type":"string","format":"uri-reference"},"$comment":{"type":"string"},"title":{"type":"string"},"description":{"type":"string"},"default":true,"readOnly":{"type":"boolean","default":false},"examples":{"type":"array","items":true},"multipleOf":{"type":"number","exclusiveMinimum":0},"maximum":{"type":"number"},"exclusiveMaximum":{"type":"number"},"minimum":{"type":"number"},"exclusiveMinimum":{"type":"number"},"maxLength":{"$ref":"#/definitions/nonNegativeInteger"},"minLength":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"pattern":{"type":"string","format":"regex"},"additionalItems":{"$ref":"#"},"items":{"anyOf":[{"$ref":"#"},{"$ref":"#/definitions/schemaArray"}],"default":true},"maxItems":{"$ref":"#/definitions/nonNegativeInteger"},"minItems":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"uniqueItems":{"type":"boolean","default":false},"contains":{"$ref":"#"},"maxProperties":{"$ref":"#/definitions/nonNegativeInteger"},"minProperties":{"$ref":"#/definitions/nonNegativeIntegerDefault0"},"required":{"$ref":"#/definitions/stringArray"},"additionalProperties":{"$ref":"#"},"definitions":{"type":"object","additionalProperties":{"$ref":"#"},"default":{}},"properties":{"type":"object","additionalProperties":{"$ref":"#"},"default":{}},"patternProperties":{"type":"object","additionalProperties":{"$ref":"#"},"propertyNames":{"format":"regex"},"default":{}},"dependencies":{"type":"object","additionalProperties":{"anyOf":[{"$ref":"#"},{"$ref":"#/definitions/stringArray"}]}},"propertyNames":{"$ref":"#"},"const":true,"enum":{"type":"array","items":true,"minItems":1,"uniqueItems":true},"type":{"anyOf":[{"$ref":"#/definitions/simpleTypes"},{"type":"array","items":{"$ref":"#/definitions/simpleTypes"},"minItems":1,"uniqueItems":true}]},"format":{"type":"string"},"contentMediaType":{"type":"string"},"contentEncoding":{"type":"string"},"if":{"$ref":"#"},"then":{"$ref":"#"},"else":{"$ref":"#"},"allOf":{"$ref":"#/definitions/schemaArray"},"anyOf":{"$ref":"#/definitions/schemaArray"},"oneOf":{"$ref":"#/definitions/schemaArray"},"not":{"$ref":"#"}},"default":true}');
    }