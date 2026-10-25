83737(e, t, r) {
      "use strict";

      let n, s;
      r.d(t, {
        $t: () => A,
        A8: () => l.A8,
        AC: () => B,
        Ae: () => l.Ae,
        BE: () => J,
        DE: () => D,
        Dr: () => M,
        Du: () => T,
        EJ: () => l.EJ,
        Ew: () => L,
        N1: () => R,
        OE: () => l.OE,
        PE: () => j,
        PZ: () => l.PZ,
        Pz: () => g,
        QQ: () => b,
        TM: () => d,
        VN: () => O,
        WX: () => y,
        Wo: () => f,
        Y6: () => l.Y6,
        _L: () => "files",
        _b: () => x,
        dv: () => k,
        f$: () => E,
        j6: () => l.j6,
        kM: () => S,
        mD: () => P,
        ol: () => N,
        qh: () => q,
        rs: () => U,
        v5: () => v,
        v8: () => l.v8,
        vS: () => F,
        ve: () => C,
        xD: () => $,
        y$: () => w,
        yA: () => I
      });
      var o = r(31421),
        i = r(73024),
        a = r(48161),
        c = r(76760),
        l = r(61933);
      const u = ".control";
      function d(e) {
        return e.split("/").some(l.Ju);
      }
      const p = "conflict-events.jsonl",
        m = "conflict-events.pending.jsonl",
        h = 448;
      function f(e) {
        return "cursor-dev" === e ? l.OE : l.EJ;
      }
      function g(e) {
        return void 0 !== (0, l.Z6)(e) ? "user" : void 0 !== (0, l.ZJ)(e) ? "team" : (0, l.PZ)(e) ? "cloud" : (0, l.Ae)(e) ? "local" : (0, l.Y6)(e) || (0, l.A8)(e) ? "store" : "unknown";
      }
      function y(e, t) {
        return {
          base: e.base,
          agentId: t,
          tmpDirName: e.tmpDirName
        };
      }
      class w extends Error {
        constructor({
          code: e,
          message: t,
          failedPath: r
        }) {
          super(t), this.name = "AgentStorePathError", this.code = e, this.failedPath = r;
        }
      }
      function v(e = {}) {
        const t = z(e),
          r = f(e.urlProtocol),
          n = t.env.CURSOR_AGENT_STORE_DIR;
        if (n) return {
          base: W(t.path.resolve(n), {
            allowChmodExisting: !1,
            deps: t
          }),
          source: "env_override",
          ephemeralOnLogout: !1,
          tmpDirName: r
        };
        if ("linux" === t.platform) {
          for (const e of function (e) {
            const t = [],
              r = e.env.XDG_STATE_HOME?.trim();
            r && e.path.isAbsolute(r) && t.push(e.path.join(e.path.resolve(r), "cursor", "agent-stores"));
            const n = function (e) {
              let t;
              try {
                t = e.osHomedir().trim();
              } catch {
                return;
              }
              if (0 === t.length || !e.path.isAbsolute(t)) return;
              const r = e.path.resolve(t);
              if (e.path.parse(r).root === r) return;
              return r;
            }(e);
            void 0 !== n && t.push(e.path.join(n, ".local", "state", "cursor", "agent-stores"));
            return t;
          }(t)) try {
            return {
              base: W(e, {
                allowChmodExisting: !0,
                deps: t
              }),
              source: "user_state",
              ephemeralOnLogout: !1,
              tmpDirName: r
            };
          } catch (t) {
            if (t instanceof w && t.failedPath === e) throw t;
          }
          return function (e, t) {
            const r = e.env.XDG_RUNTIME_DIR;
            if (r) {
              const n = e.path.resolve(r);
              if (function (e, t) {
                try {
                  U(e, t);
                } catch (e) {
                  if (e instanceof w) return !1;
                  throw e;
                }
                const r = re(e, t.fs);
                if (!r) return !1;
                return function (e, t, r, n) {
                  try {
                    return Q(e, t, r, n), !0;
                  } catch (e) {
                    if (e instanceof w) return !1;
                    throw e;
                  }
                }(e, r, t, {
                  allowLooseMode: !1
                });
              }(n, e)) return {
                base: n,
                source: "temp_fallback",
                ephemeralOnLogout: !0,
                tmpDirName: t
              };
            }
            const n = X(e);
            return {
              base: W(e.path.join(e.osTmpdir(), `cursor-${n}`), {
                allowChmodExisting: !0,
                deps: e
              }),
              source: "temp_fallback",
              ephemeralOnLogout: !1,
              tmpDirName: t
            };
          }(t, r);
        }
        if ("darwin" === t.platform) {
          let e;
          try {
            e = function (e) {
              let t;
              try {
                t = e.osHomedir();
              } catch {
                return;
              }
              if (0 === t.length) return;
              const r = e.path.resolve(t);
              if (r === e.path.parse(r).root) return;
              const n = re(r, e.fs);
              if (void 0 === n) return;
              return Y(r, n), e.path.join(r, "Library", "Application Support", "Cursor", "AgentStores");
            }(t);
          } catch (e) {
            throw e;
          }
          if (void 0 === e) return _(t, r);
          const n = void 0 !== re(e, t.fs);
          try {
            return {
              base: W(e, {
                allowChmodExisting: !1,
                deps: t
              }),
              source: "user_state",
              ephemeralOnLogout: !1,
              tmpDirName: r
            };
          } catch (e) {
            if (e instanceof w || n) throw e;
          }
          return _(t, r);
        }
        if ("win32" === t.platform) return function (e, t) {
          let r;
          for (const n of function (e) {
            const t = [],
              r = e.env.LOCALAPPDATA?.trim();
            r && e.path.isAbsolute(r) && t.push(() => e.path.join(e.path.resolve(r), "Cursor", "AgentStores"));
            return t.push(() => e.path.join(function (e) {
              const t = e.osHomedir().trim();
              if (0 === t.length) throw new w({
                code: "missing_homedir",
                message: "Could not determine the current user home directory for agent store path resolution"
              });
              return e.path.resolve(t);
            }(e), "AppData", "Local", "Cursor", "AgentStores")), t;
          }(e)) {
            let s;
            try {
              s = n();
            } catch {
              continue;
            }
            const o = void 0 !== re(s, e.fs);
            try {
              return {
                base: H(s, e),
                source: "user_state",
                ephemeralOnLogout: !1,
                tmpDirName: t
              };
            } catch (e) {
              if (o) throw e;
              e instanceof w && "missing_homedir" !== e.code && e.failedPath === s && (r ??= e);
            }
          }
          if (void 0 !== r) throw r;
          const n = e.path.resolve(e.osTmpdir());
          return U(n, e), j(n, e.windowsAcl), {
            base: n,
            source: "temp_fallback",
            ephemeralOnLogout: !1,
            tmpDirName: t
          };
        }(t, r);
        throw new w({
          code: "unsupported_platform",
          message: `Unsupported agent store platform: ${t.platform}`
        });
      }
      function _(e, t) {
        return {
          base: K(function (e, t) {
            const r = t.fs;
            try {
              if ("function" == typeof r.realpathSync) return "function" == typeof r.realpathSync.native ? r.realpathSync.native(e) : r.realpathSync(e);
            } catch {}
            return e;
          }(e.path.resolve(e.osTmpdir()), e), e),
          source: "tmpdir",
          ephemeralOnLogout: !1,
          tmpDirName: t
        };
      }
      function b(e = {}) {
        try {
          return v(e).source;
        } catch {
          return "unresolved";
        }
      }
      function S(e) {
        return (0, l.v8)(e);
      }
      function k({
        base: e,
        agentId: t,
        tmpDirName: r
      }) {
        return function (e) {
          if (!c.isAbsolute(e)) throw new w({
            code: "invalid_store_base",
            message: `Agent store base must be absolute: ${e}`,
            failedPath: e
          });
        }(e), x(t), c.join(e, r ?? l.EJ, t);
      }
      function x(e) {
        if (0 === e.length || e !== e.trim() || "." === e || ".." === e || e.includes("\0") || e.includes("/") || e.includes("\\") || c.posix.isAbsolute(e) || c.win32.isAbsolute(e)) throw new w({
          code: "invalid_agent_id",
          message: `Agent id must be a single safe path segment: ${e}`,
          failedPath: e
        });
      }
      function E(e) {
        return c.join(k(e), "files");
      }
      function I(e) {
        return c.join(E(e), "skills");
      }
      function T(e) {
        return c.join(k(e), ".sync");
      }
      function C(e, t) {
        q(t);
        const r = k(y(e, t));
        return c.join(c.dirname(r), u, t);
      }
      function P(e) {
        return c.join(T(e), "index.sqlite");
      }
      function A(e) {
        return c.join(T(e), "root-id");
      }
      function R(e) {
        return c.join(T(e), "sync.lock");
      }
      function M(e) {
        return c.join(T(e), "owner.json");
      }
      function J(e) {
        return c.join(T(e), "mount.json");
      }
      function O(e) {
        return c.join(T(e), p);
      }
      function B(e) {
        return c.join(T(e), m);
      }
      function D(e) {
        return c.join(T(e), "tmp");
      }
      function q(e) {
        if (!((0, l.v8)(e) || (0, l.XW)(e) || (0, l.Y6)(e) || (0, l.A8)(e))) throw new w({
          code: "invalid_agent_id",
          message: `Mount key must be an agent store source id, agent store id, or store-<digest> share id: ${e}`,
          failedPath: e
        });
        x(e);
      }
      function N(e) {
        const {
          mountKey: t,
          evictedAtMs: r,
          uuid: n
        } = e;
        if (q(t), !Number.isSafeInteger(r) || r < 0) throw new RangeError("Eviction time must be a non-negative safe integer");
        return `${t}.${r}.${n}`;
      }
      function F(e) {
        const t = e.split(".");
        if (t.length < 3) return;
        const r = t[0],
          n = t[t.length - 2];
        if (void 0 === r || void 0 === n || !/^[0-9]+$/.test(n)) return;
        const s = Number(n);
        if (Number.isSafeInteger(s)) {
          try {
            q(r);
          } catch {
            return;
          }
          return {
            mountKey: r,
            evictedAtMs: s
          };
        }
      }
      function U(e, t = {}) {
        const r = z(t),
          n = r.path.resolve(e);
        if (function (e, t) {
          const r = t.realpathSync;
          if ("function" != typeof r?.native) return;
          try {
            return r.native(e);
          } catch {
            return;
          }
        }(n, r.fs) === n) return;
        const s = te(n, r.path);
        for (const e of s) {
          const t = re(e, r.fs);
          if (!t) return;
          if (t.isSymbolicLink()) throw new w({
            code: "symlink_refused",
            message: `Refusing to use symlinked agent store path: ${e}`,
            failedPath: e
          });
        }
      }
      function L(e, t = {}) {
        const r = z(t),
          n = r.path.resolve(e),
          s = void 0 !== t.trustedBase ? r.path.resolve(t.trustedBase) : function (e, t) {
            const r = te(t.path.resolve(e), t.path);
            let n = r[0] ?? t.path.resolve(e);
            for (let e = 1; e < r.length; e++) {
              const s = r[e],
                o = re(s, t.fs);
              if (!o) break;
              if (o.isSymbolicLink()) throw new w({
                code: "symlink_refused",
                message: `Refusing to use symlinked agent store path: ${s}`,
                failedPath: s
              });
              if (!o.isDirectory()) throw new w({
                code: "not_directory",
                message: `Agent store path is not a directory: ${s}`,
                failedPath: s
              });
              n = s;
            }
            return n;
          }(n, r);
        if (n === s) return void Z(s, r);
        const o = r.path.relative(s, n);
        if (0 === o.length || o.startsWith("..") || r.path.isAbsolute(o)) throw new w({
          code: "invalid_store_base",
          message: `Refusing to create ${n} outside trusted base ${s}`,
          failedPath: n
        });
        const i = o.split(r.path.sep).filter(e => e.length > 0);
        let a = s;
        for (const e of i) Z(a, r), a = r.path.join(a, e), ee(a, r);
      }
      function $(e, t = {}) {
        const r = t.execFileSync ?? o.execFileSync;
        r("icacls", [e, "/inheritance:r", "/grant:r", `*${se(t, r).sid}:(OI)(CI)F`, `*${t.systemSid ?? "S-1-5-18"}:(OI)(CI)F`, `*${t.administratorsSid ?? "S-1-5-32-544"}:(OI)(CI)F`]);
      }
      function j(e, t = {}) {
        const r = t.execFileSync ?? o.execFileSync,
          n = se(t, r),
          s = t.systemSid ?? "S-1-5-18",
          i = t.administratorsSid ?? "S-1-5-32-544",
          a = new Set([n.sid.toLowerCase(), n.name.toLowerCase(), s.toLowerCase(), i.toLowerCase()]);
        for (const e of [t.systemName ?? ae(s, r) ?? "NT AUTHORITY\\SYSTEM", t.administratorsName ?? ae(i, r) ?? "BUILTIN\\Administrators"]) e && a.add(e.toLowerCase());
        const c = function ({
          output: e,
          targetPath: t
        }) {
          const r = [],
            n = /^(.+):(?:\([^)]+\))*[A-Z]*$/;
          for (const s of e.split(/\r?\n/)) {
            let e = s.trim();
            if (e.toLowerCase().startsWith(t.toLowerCase()) && (e = e.slice(t.length).trimStart()), e.toUpperCase().includes("(DENY)")) continue;
            const o = e.match(n);
            o && r.push(G(o[1]));
          }
          return r;
        }({
          output: String(r("icacls", [e], {
            encoding: "utf8"
          })),
          targetPath: e
        });
        if (0 === c.length) throw new w({
          code: "acl_refused",
          message: `Could not verify ACL for agent store path: ${e}`,
          failedPath: e
        });
        for (const t of c) if (!a.has(t.toLowerCase())) throw new w({
          code: "acl_refused",
          message: `Refusing agent store path with unexpected ACL entry: ${t}`,
          failedPath: e
        });
      }
      function G(e) {
        const t = e.trim();
        if (!t.includes(":")) return t.replace(/^\*/, "");
        const r = t.match(/(\*?S-\d-\d+(?:-\d+)+)$/) ?? t.match(/(NT AUTHORITY\\SYSTEM|BUILTIN\\Administrators)$/) ?? t.match(/(?:^|\s)([^\s\\:]+\\[^\r\n:]+)$/);
        if (r) return r[1].trim().replace(/^\*/, "");
        const n = t.lastIndexOf(" ");
        return t.slice(n + 1).trim().replace(/^\*/, "");
      }
      function z(e) {
        return {
          env: e.env ?? process.env,
          fs: e.fs ?? (n || (n = r.t(i, 2))),
          geteuid: e.geteuid ?? process.geteuid?.bind(process),
          osHomedir: e.osHomedir ?? a.homedir,
          osTmpdir: e.osTmpdir ?? a.tmpdir,
          path: e.path ?? (s || (s = r.t(c, 2))),
          platform: e.platform ?? process.platform,
          windowsAcl: e.windowsAcl ?? {}
        };
      }
      function W(e, {
        allowChmodExisting: t,
        deps: r
      }) {
        if ("win32" === r.platform) return H(e, r);
        U(e, r), V(e, r);
        const n = re(e, r.fs);
        n && Q(e, n, r, {
          allowLooseMode: t
        }), r.fs.mkdirSync(e, {
          recursive: !0,
          mode: h
        }), !t && n || r.fs.chmodSync(e, h), V(e, r);
        return Q(e, r.fs.lstatSync(e), r, {
          allowLooseMode: !1
        }), e;
      }
      function H(e, t) {
        U(e, t);
        const r = re(e, t.fs);
        if (r) {
          Y(e, r);
          try {
            j(e, t.windowsAcl);
          } catch (r) {
            if (!(r instanceof w)) throw r;
            return function (e, t, r) {
              try {
                t.fs.rmdirSync(e), t.fs.mkdirSync(e, {
                  mode: h
                });
              } catch {
                throw r;
              }
              const n = t.fs.lstatSync(e);
              return Y(e, n), $(e, t.windowsAcl), j(e, t.windowsAcl), e;
            }(e, t, r);
          }
          return e;
        }
        t.fs.mkdirSync(e, {
          recursive: !0,
          mode: h
        });
        return Y(e, t.fs.lstatSync(e)), $(e, t.windowsAcl), j(e, t.windowsAcl), e;
      }
      function K(e, t) {
        U(e, t), V(e, t);
        return Q(e, t.fs.lstatSync(e), t, {
          allowLooseMode: !1
        }), e;
      }
      function V(e, t) {
        const r = te(t.path.resolve(e), t.path);
        for (const e of r.slice(0, -1)) {
          const r = re(e, t.fs);
          if (!r) continue;
          Y(e, r);
          const n = !!(18 & r.mode),
            s = !!(512 & r.mode);
          if (n && !s) throw new w({
            code: "insecure_permissions",
            message: `Agent store parent must not be group/world writable: ${e}`,
            failedPath: e
          });
        }
      }
      function Y(e, t) {
        if (t.isSymbolicLink()) throw new w({
          code: "symlink_refused",
          message: `Refusing to use symlinked agent store path: ${e}`,
          failedPath: e
        });
        if (!t.isDirectory()) throw new w({
          code: "not_directory",
          message: `Agent store path is not a directory: ${e}`,
          failedPath: e
        });
      }
      function Q(e, t, r, n) {
        Y(e, t);
        const s = X(r);
        if (t.uid !== s) throw new w({
          code: "foreign_uid",
          message: `Agent store path is owned by uid ${t.uid}, expected ${s}: ${e}`,
          failedPath: e
        });
        if (!n.allowLooseMode && 63 & t.mode) throw new w({
          code: "insecure_permissions",
          message: `Agent store path must not be group/world accessible: ${e}`,
          failedPath: e
        });
      }
      function X(e) {
        const t = e.geteuid?.();
        if (void 0 === t) throw new w({
          code: "missing_uid",
          message: "Could not determine current uid for agent store path validation"
        });
        return t;
      }
      function Z(e, t) {
        const r = re(e, t.fs);
        if (!r) throw new w({
          code: "not_directory",
          message: `Trusted directory does not exist: ${e}`,
          failedPath: e
        });
        Y(e, r);
      }
      function ee(e, t) {
        let r = re(e, t.fs);
        if (!r) {
          try {
            t.fs.mkdirSync(e, {
              mode: h
            });
          } catch (e) {
            if (!ce(e) || "EEXIST" !== e.code) throw e;
          }
          if (r = re(e, t.fs), !r) throw new w({
            code: "not_directory",
            message: `Failed to create directory: ${e}`,
            failedPath: e
          });
        }
        Y(e, r);
      }
      function te(e, t) {
        const r = t.parse(e).root,
          n = e.slice(r.length).split(/[\\/]+/).filter(Boolean),
          s = [];
        let o = r;
        r && s.push(r);
        for (const e of n) o = o === r ? t.join(r, e) : t.join(o, e), s.push(o);
        return s;
      }
      function re(e, t) {
        try {
          return t.lstatSync(e);
        } catch (e) {
          if (ce(e) && "ENOENT" === e.code) return;
          throw e;
        }
      }
      const ne = function (e) {
        let t;
        return () => (t ??= oe(e), t);
      }(o.execFileSync);
      function se(e, t) {
        if (e.currentUserName && e.currentUserSid) return {
          name: e.currentUserName,
          sid: e.currentUserSid
        };
        const r = void 0 === e.execFileSync ? ne() : oe(t),
          n = e.currentUserName ?? r?.name,
          s = e.currentUserSid ?? r?.sid;
        if (!n || !s) throw new w({
          code: "acl_refused",
          message: "Could not determine current Windows user"
        });
        return {
          name: n,
          sid: s
        };
      }
      function oe(e) {
        const t = String(e("whoami", ["/user", "/fo", "csv", "/nh"], {
            encoding: "utf8"
          })).trim().split(",").map(e => e.replace(/^"|"$/g, "")),
          r = t.at(-2),
          n = t.at(-1);
        if (r && n) return {
          name: r,
          sid: n
        };
      }
      const ie = new Map();
      function ae(e, t) {
        if (!function (e) {
          return /^S-\d-\d+(?:-\d+)+$/.test(e);
        }(e)) return;
        const r = t === o.execFileSync;
        if (r && ie.has(e)) return ie.get(e);
        const n = function (e, t) {
          try {
            const r = String(t("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", `[System.Security.Principal.SecurityIdentifier]::new('${e}').Translate([System.Security.Principal.NTAccount]).Value`], {
              encoding: "utf8",
              timeout: 1e4,
              windowsHide: !0
            })).trim();
            return r.length > 0 && !r.includes("\n") && r.includes("\\") ? r : void 0;
          } catch {
            return;
          }
        }(e, t);
        return r && ie.set(e, n), n;
      }
      function ce(e) {
        return e instanceof Error && "string" == typeof e.code;
      }
      r.d(t, ["AD", 0, u, "Ai", 0, p, "Jl", 0, ".evicted", "Wi", 0, m, "Yy", 0, ne, "qA", 0, ".recovered"]);
    },
    71831(e, t, r) {
      "use strict";

      r.d(t, {
        O2: () => i,
        sh: () => a,
        sk: () => o
      });
      var n = r(68503);
      (() => {
        const e = globalThis.Intl?.Segmenter;
        e && new e(void 0, {
          granularity: "grapheme"
        });
      })();
      var s;
      function o(e) {
        const t = (0, n.sh)(e.conversationId);
        if ("subagent" === e.kind && e.parentConversationId) {
          const r = (0, n.sh)(e.parentConversationId);
          return `${n.O2}/${r}/subagents/${t}.${e.ext}`;
        }
        return `${n.O2}/${t}/${t}.${e.ext}`;
      }
      !function (e) {
        e.INTERNAL = "INTERNAL", e.EXTERNAL = "EXTERNAL", e.NO_PREAMBLE = "NO_PREAMBLE";
      }(s || (s = {}));
      "function" == typeof SuppressedError && SuppressedError;
      const i = n.O2,
        a = n.sh;
      function c(e, t) {
        return t instanceof Uint8Array ? {
          __type: "Uint8Array",
          hex: (r = t, Array.from(r).map(e => e.toString(16).padStart(2, "0")).join(""))
        } : "bigint" == typeof t ? t.toString() : t;
        var r;
      }
      function l(e, t) {
        if (t && "object" == typeof t && "Uint8Array" === t.__type && "string" == typeof t.hex) {
          return `[Binary data omitted from transcript: ${t.hex.length / 2} bytes]`;
        }
        return t;
      }
      const u = new TextEncoder(),
        d = new TextDecoder();
      new class {
        serialize(e) {
          const t = JSON.stringify(e, c);
          return u.encode(t);
        }
        deserialize(e) {
          const t = d.decode(e);
          return t.includes('"__type":"Uint8Array"') ? JSON.parse(t, l) : JSON.parse(t);
        }
      }();
    },
    58322(e, t, r) {
      "use strict";

      r.r(t), r.d(t, {
        ChunkerRouter: () => n.ChunkerRouter
      });
      const n = require("@anysphere/tree-chunk-napi");
    },
    76576(e, t, r) {
      "use strict";

      r.d(t, {
        IR: () => l,
        Up: () => a,
        vP: () => i,
        wz: () => c
      });
      var n = r(61933);
      const s = "canvas.json",
        o = "canvas.bundle.gz";
      function i(e, t) {
        return `${e}/${t}/${n.EN}`;
      }
      function a(e) {
        return i(n.b1, e);
      }
      function c(e) {
        const t = e.trim().toLowerCase();
        return n.__.test(t) ? {
          ok: !0,
          value: t
        } : {
          ok: !1
        };
      }
      function l(e) {
        return e.length >= 2 && 31 === e[0] && 139 === e[1];
      }
      r.d(t, ["Rj", 0, o, "_g", 0, s]);
    },
    61933(e, t, r) {
      "use strict";

      r.d(t, {
        A8: () => P,
        Ae: () => E,
        Ju: () => p,
        Ko: () => y,
        PZ: () => I,
        XW: () => v,
        Y6: () => T,
        Z6: () => g,
        ZJ: () => w,
        _N: () => f,
        j6: () => M,
        v8: () => C
      });
      const n = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        s = /^store-[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        o = /^store-[A-Za-z0-9_-]{24}$/,
        i = /^bc-(?:[0-9a-z][0-9a-z-]*-)?[0-9a-f]{8}-[0-9a-f]{4}-[1-57][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
        a = /^(?:t([1-9][0-9]*)-)?u([1-9][0-9]*)$/,
        c = /^t([1-9][0-9]*)$/,
        l = "user",
        u = "automation",
        d = ".cursor";
      function p(e) {
        return e.slice(0, 7).toLowerCase() === d;
      }
      function m(e, t) {
        if (!Number.isSafeInteger(e) || e <= 0) throw new Error(`${t} must be a positive safe integer`);
      }
      function h(e) {
        const t = Number(e);
        return Number.isSafeInteger(t) && t > 0 ? t : void 0;
      }
      function f(e) {
        m(e.userId, "userId");
        const t = e.teamId ?? void 0;
        return void 0 === t ? `u${e.userId}` : (m(t, "teamId"), `t${t}-u${e.userId}`);
      }
      function g(e) {
        const t = a.exec(e);
        if (null === t || void 0 === t[2]) return;
        const r = h(t[2]),
          n = void 0 === t[1] ? void 0 : h(t[1]);
        return void 0 === r || void 0 !== t[1] && void 0 === n ? void 0 : {
          userId: r,
          teamId: n
        };
      }
      function y(e) {
        return m(e, "teamId"), `t${e}`;
      }
      function w(e) {
        const t = c.exec(e);
        if (null === t || void 0 === t[1]) return;
        const r = h(t[1]);
        return void 0 === r ? void 0 : {
          teamId: r
        };
      }
      function v(e) {
        return void 0 !== g(e) || void 0 !== w(e);
      }
      const _ = "/cursor/stores",
        b = "canvases",
        S = `${_}/${l}/${b}`,
        k = [S, `${_}/${u}/${b}`],
        x = new Set(["agent-stores", "shared-agent-stores"]);
      function E(e) {
        return n.test(e);
      }
      function I(e) {
        return i.test(e);
      }
      function T(e) {
        return s.test(e);
      }
      function C(e) {
        return I(e) || E(e);
      }
      function P(e) {
        return o.test(e);
      }
      function A(e) {
        const t = e.protocol.toLowerCase();
        return ("http:" === t || "https:" === t) && function (e) {
          const t = e.replace(/\/+$/, "").split("/").filter(Boolean);
          if (t.length < 2) return !1;
          let r = t.length;
          return !("shared" === t[r - 1] && (r -= 1, r < 2) || !x.has(t[r - 1] ?? "") || (r -= 1, r < 1 || !("dashboard" === t[r - 1] || r >= 2 && "t" === t[r - 2])));
        }(e.pathname);
      }
      function R(e) {
        const t = e.trim();
        if (0 === t.length) return;
        let r;
        try {
          r = new URL(t);
        } catch {
          return;
        }
        return function (e) {
          if (!A(e)) return;
          const t = e.searchParams.get("shareId")?.trim();
          if (void 0 !== t && o.test(t)) return {
            kind: "share",
            shareId: t
          };
          const r = e.searchParams.get("storeId")?.trim();
          return void 0 !== r && (C(r) || T(r)) ? {
            kind: "peer",
            agentId: r
          } : void 0;
        }(r);
      }
      function M(e) {
        const t = e.shareId?.trim();
        if (void 0 !== t && t.length > 0) {
          if (!o.test(t)) return;
          return {
            kind: "share",
            shareId: t
          };
        }
        const r = e.storeId?.trim();
        if (void 0 !== r && r.length > 0) {
          if (!C(r) && !T(r)) return;
          return {
            kind: "peer",
            agentId: r
          };
        }
        const n = e.input?.trim();
        if (void 0 !== n && n.length > 0) return R(n);
      }
      r.d(t, ["$8", 0, "agent_store_sync_client_config", "EJ", 0, "cursor_agent_stores", "EN", 0, "source.canvas.tsx", "EO", 0, 104857600, "OE", 0, "cursor_agent_stores_dev", "QT", 0, "agent_store_use_dedicated_service", "SN", 0, u, "__", 0, n, "b1", 0, S, "eX", 0, "CURSOR_AGENT_STORE_SHARED_PATHS", "f", 0, _, "hG", 0, s, "jO", 0, "CURSOR_AGENT_STORE_FILES_DIR", "sz", 0, b, "ur", 0, k]);
    },
    20941(e, t, r) {
      "use strict";

      r.d(t, ["p", 0, 8388608]);
    },
    49137(e, t, r) {
      "use strict";

      function n(e, t) {
        if ((e.disabledEnvironments ?? []).includes(t)) return !1;
        const r = e.environments ?? [];
        return 0 === r.length || r.includes(t);
      }
      function s(e, t) {
        return e.filter(e => n(e, t));
      }
      r.d(t, {
        D: () => s,
        r: () => n
      });
    }