60544(e, t, r) {
      "use strict";

      r.d(t, {
        Z9: () => v,
        QF: () => _
      });
      var n = r(57736),
        s = r(37949),
        o = r(33002),
        i = r(60525),
        a = r(89396);
      function c(...e) {
        const t = new Set(),
          r = [];
        for (const n of e) for (const e of n ?? []) 0 === e.length || t.has(e) || (t.add(e), r.push(e));
        return r;
      }
      const l = e => ({
        fileContents: {},
        fileCount: 0,
        prefetchedCount: 0,
        skippedLargeCount: 0,
        failedCount: 0,
        totalBytes: 0,
        prefetchMs: e
      });
      async function u(e, t, r = () => performance.now()) {
        const n = r(),
          s = c(e);
        if (0 === s.length) return l(r() - n);
        let o = 0,
          i = 0,
          a = 0,
          u = 0;
        const d = {},
          p = await Promise.all(s.map(async e => {
            try {
              if ((await t.stat(e)).size > 10485760) return void i++;
              const r = await t.read(e);
              return o++, u += r.byteLength, [e, r.contents];
            } catch {
              return void a++;
            }
          }));
        for (const e of p) void 0 !== e && (d[e[0]] = e[1]);
        return {
          fileContents: d,
          fileCount: s.length,
          prefetchedCount: o,
          skippedLargeCount: i,
          failedCount: a,
          totalBytes: u,
          prefetchMs: r() - n
        };
      }
      var d = r(18130),
        p = r(66608),
        m = r(18951);
      const h = (0, s.h)("agent-host:own-request-context");
      async function f(e, t) {
        const [r, n] = (0, o.q6)().withTimeoutAndCancel(t);
        try {
          return await Promise.race([e, new Promise(e => {
            r.signal.aborted ? e(void 0) : r.signal.addEventListener("abort", () => e(void 0), {
              once: !0
            });
          })]);
        } finally {
          n();
        }
      }
      async function g(e) {
        const t = e.graceAfterBaseMs ?? 25,
          r = e.firstTurnWaitMs ?? 250,
          n = e.now ?? (() => performance.now()),
          s = n(),
          o = e.baseExecutor.execute(e.ctx, e.args, e.execOptions);
        let i,
          m = "none";
        const g = function (e, t) {
          return e.mailbox.isExpected(e.requestId) ? e.mailbox.awaitOverlay(e.requestId) : void 0 === e.pullOverlay ? Promise.resolve(e.mailbox.peek(e.requestId)) : e.pullOverlay().then(r => void 0 !== r ? (t("pull", r.sourceToolIds), r.overlay) : e.mailbox.peek(e.requestId));
        }(e, (e, t) => {
          m = e, i = t;
        });
        g.then(t => {
          void 0 !== t && e.mailbox.recordLast(e.composerId, t);
        });
        const y = c(e.mailbox.peek(e.requestId)?.prefetchFileUris, e.mailbox.last(e.composerId)?.prefetchFileUris),
          w = void 0 === e.prefetchFileAccess ? Promise.resolve(l(0)) : u(y, e.prefetchFileAccess, n),
          v = await o,
          _ = n();
        let b = await f(g, t),
          S = !1,
          k = !1;
        if (void 0 === b) {
          const t = e.mailbox.last(e.composerId);
          void 0 !== t ? (b = t, m = "last", S = !0, h.warn(e.ctx, "overlay timed out; reusing last overlay for this composer", {
            requestId: e.requestId,
            composerId: e.composerId
          })) : (k = !0, h.warn(e.ctx, "overlay missing after grace; waiting on first turn", {
            requestId: e.requestId,
            composerId: e.composerId,
            waitMs: r
          }), b = await f(g, r));
        }
        void 0 !== b && "none" === m && (m = "mailbox"), void 0 === b || S || e.mailbox.recordLast(e.composerId, b);
        const I = n() - s,
          x = n() - _,
          E = (t, r) => {
            e.onTiming?.({
              baseMs: I,
              overlayWaitMs: x,
              prefetchMs: t.prefetchMs,
              prefetchFileCount: t.fileCount,
              prefetchTotalBytes: t.totalBytes,
              usedOverlay: r.usedOverlay,
              overlaySource: m,
              timedOut: r.timedOut,
              usedLastOverlay: S,
              firstTurnWaited: k
            });
          };
        if (void 0 === b) return h.error(e.ctx, "overlay missing on first turn; failing closed", {
          requestId: e.requestId,
          composerId: e.composerId
        }), E(await w, {
          usedOverlay: !1,
          timedOut: !0
        }), e.mailbox.forget(e.requestId), new a._G({
          result: {
            case: "error",
            value: new a.nf({
              error: "Request context overlay missing on the first turn: refusing to start without renderer policy fields."
            })
          }
        });
        if ("success" !== v.result.case || void 0 === v.result.value.requestContext) return E(await w, {
          usedOverlay: !0,
          timedOut: !1
        }), e.mailbox.forget(e.requestId), v;
        const C = c(b.prefetchFileUris).filter(e => !y.includes(e)),
          T = void 0 === e.prefetchFileAccess || 0 === C.length ? Promise.resolve(l(0)) : u(C, e.prefetchFileAccess, n),
          [P, A] = await Promise.all([w, T]),
          J = {
            ...P.fileContents,
            ...A.fileContents
          },
          R = {
            fileContents: J,
            fileCount: P.fileCount + A.fileCount,
            prefetchedCount: P.prefetchedCount + A.prefetchedCount,
            skippedLargeCount: P.skippedLargeCount + A.skippedLargeCount,
            failedCount: P.failedCount + A.failedCount,
            totalBytes: P.totalBytes + A.totalBytes,
            prefetchMs: P.prefetchMs + A.prefetchMs
          },
          B = v.result.value.requestContext;
        return function (e, t, r) {
          if (e.filteredBrowserMcpProviderIds.length > 0) return e;
          const n = (0, d.$l)(t.tools.map(e => e.providerIdentifier), r);
          0 === n.length || (e.filteredBrowserMcpProviderIds = n);
        }(b, B, i), (0, p.P7)(B, b), B.fileContents = J, E(R, {
          usedOverlay: !0,
          timedOut: S
        }), e.mailbox.forget(e.requestId), function (e) {
          return new a._G({
            result: {
              case: "success",
              value: new a.yW({
                requestContext: e
              })
            }
          });
        }(B);
      }
      function y(e) {
        try {
          return e();
        } catch (e) {
          if (!(e instanceof Error)) throw e;
          return;
        }
      }
      function w(e) {
        return {
          overlay: (0, d.He)(e),
          sourceToolIds: e.tools.map(e => e.providerIdentifier)
        };
      }
      function v(e) {
        const t = y(() => a.bb.fromBinary(e));
        if (void 0 !== t && function (e) {
          const t = e.env;
          return e.rules.some(e => e.fullPath.length > 0) || e.tools.some(e => e.name.length > 0 || e.providerIdentifier.length > 0) || e.gitRepos.some(e => e.path.length > 0) || e.agentSkills.some(e => e.fullPath.length > 0) || void 0 !== t && (t.projectFolder.length > 0 || t.osVersion.length > 0 || !0 === t.sandboxEnabled || void 0 !== t.smartModeClassifierAutoModeEnabled);
        }(t)) return w(t);
        const r = y(() => i.hV.fromBinary(e));
        return void 0 !== r && (0, p.PJ)(r) ? {
          overlay: r
        } : void 0 !== t ? w(t) : void 0;
      }
      function _(e, t) {
        if (void 0 === t) return e;
        const r = (0, m.rw)(e);
        return void 0 === r ? e : new n.dwX(e, [(0, n.VNS)(n.MZM, {
          execute: (e, n, s) => g({
            ctx: e,
            args: n,
            execOptions: s,
            baseExecutor: r,
            mailbox: t.mailbox,
            requestId: t.requestId,
            composerId: t.composerId,
            pullOverlay: t.pullOverlay,
            prefetchFileAccess: t.prefetchFileAccess,
            onTiming: t.onTiming
          })
        })]);
      }
    },
    62778(e, t, r) {
      "use strict";

      r.d(t, {
        x: () => a
      });
      var n = r(98875),
        s = r(66058),
        o = function (e, t, r) {
          if (null != t) {
            if ("object" != typeof t && "function" != typeof t) throw new TypeError("Object expected.");
            var n, s;
            if (r) {
              if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
              n = t[Symbol.asyncDispose];
            }
            if (void 0 === n) {
              if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
              n = t[Symbol.dispose], r && (s = n);
            }
            if ("function" != typeof n) throw new TypeError("Object not disposable.");
            s && (n = function () {
              try {
                s.call(this);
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
        i = function (e) {
          return function (t) {
            function r(r) {
              t.error = t.hasError ? new e(r, t.error, "An error was suppressed during disposal.") : r, t.hasError = !0;
            }
            var n,
              s = 0;
            return function e() {
              for (; n = t.stack.pop();) try {
                if (!n.async && 1 === s) return s = 0, t.stack.push(n), Promise.resolve().then(e);
                if (n.dispose) {
                  var o = n.dispose.call(n.value);
                  if (n.async) return s |= 2, Promise.resolve(o).then(e, (function (t) {
                    return r(t), e();
                  }));
                } else s |= 1;
              } catch (e) {
                r(e);
              }
              if (1 === s) return t.hasError ? Promise.reject(t.error) : Promise.resolve();
              if (t.hasError) throw t.error;
            }();
          };
        }("function" == typeof SuppressedError ? SuppressedError : function (e, t, r) {
          var n = new Error(r);
          return n.name = "SuppressedError", n.error = e, n.suppressed = t, n;
        });
      class a {
        async exec(e, t, r, a) {
          const c = {
            stack: [],
            error: void 0,
            hasError: !1
          };
          try {
            o(c, (0, n.VI)(e.withName("LocalGitExecutor.exec"), {
              attributes: {
                "git.cwd": t,
                "git.args": r,
                "git.caller": a?.caller
              }
            }), !1);
            const {
              stdout: i,
              stderr: l
            } = await (0, s.uM)("git", r, {
              cwd: t,
              timeout: a?.timeout
            });
            return {
              exitCode: 0,
              stdout: i.toString(),
              stderr: l.toString()
            };
          } catch (e) {
            c.error = e, c.hasError = !0;
          } finally {
            i(c);
          }
        }
      }
    }