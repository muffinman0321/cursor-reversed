function Ue(e, t) {
        const r = e.trim();
        return "" === r ? Promise.reject(new Ne("LLM Gateway credential helper command must not be empty")) : !0 === t.signal?.aborted ? Promise.reject(new Ne("LLM Gateway credential helper run was aborted")) : new Promise((e, n) => {
          const s = "win32" === process.platform ? (0, b.spawn)("cmd.exe", ["/d", "/s", "/c", `"${r}"`], {
              stdio: ["ignore", "pipe", "pipe"],
              windowsHide: !0,
              windowsVerbatimArguments: !0
            }) : (0, b.spawn)("/bin/sh", ["-c", r], {
              stdio: ["ignore", "pipe", "pipe"],
              detached: !0
            }),
            o = [],
            i = [];
          let a = 0,
            c = 0,
            l = !1;
          const u = e => {
              l || (l = !0, clearTimeout(h), clearTimeout(m), t.signal?.removeEventListener("abort", p), n(e));
            },
            d = e => {
              (() => {
                if ("win32" !== process.platform) {
                  if (void 0 !== s.pid) try {
                    return void process.kill(-s.pid, "SIGKILL");
                  } catch {}
                  s.kill("SIGKILL");
                } else void 0 !== s.pid ? (0, b.spawn)("taskkill", ["/pid", String(s.pid), "/t", "/f"], {
                  stdio: "ignore",
                  windowsHide: !0
                }).on("error", () => {
                  s.kill("SIGKILL");
                }) : s.kill("SIGKILL");
              })(), s.stdout.destroy(), s.stderr.destroy(), u(e);
            },
            p = () => {
              d(new Ne("LLM Gateway credential helper run was aborted"));
            };
          let m;
          t.signal?.addEventListener("abort", p, {
            once: !0
          });
          const h = setTimeout(() => {
            if (0 === s.exitCode) return m = setTimeout(() => {
              l || d(new Ne("LLM Gateway credential helper exited successfully but left child processes holding stdout past the deadline; helper scripts must not let background children inherit stdout (for example, redirect them to /dev/null)"));
            }, 250), void m.unref?.();
            d(new Ne(`LLM Gateway credential helper timed out after ${t.timeoutMs}ms`));
          }, t.timeoutMs);
          h.unref?.(), s.stdout.on("data", e => {
            const r = Buffer.from(e);
            a += r.length, a > t.maxOutputBytes ? d(new Ne(`LLM Gateway credential helper exceeded the ${t.maxOutputBytes}-byte output limit`)) : o.push(r);
          }), s.stderr.on("data", e => {
            if (c >= 8192) return;
            const t = Buffer.from(e);
            c += t.length, i.push(t);
          }), s.on("error", e => {
            u(new Ne("LLM Gateway credential helper failed to start", {
              cause: e
            }));
          }), s.on("close", (r, n) => {
            if (l) return;
            if (0 === r) return l = !0, clearTimeout(h), clearTimeout(m), t.signal?.removeEventListener("abort", p), void e(Buffer.concat(o).toString("utf8"));
            const s = Buffer.concat(i).toString("utf8");
            u(new Ne(`LLM Gateway credential helper exited unsuccessfully: ${(0, De.KE)(r, n)}${(0, De.mF)(s)}`));
          });
        });
      }
      function Fe(e, t = {}) {
        const r = t.now ?? Date.now,
          n = t.runHelper ?? Ue,
          s = e.timeoutMs ?? 1e4,
          o = e.maxOutputBytes ?? 1048576;
        let i, a;
        const c = async t => {
          const a = await n(e.helperCommand, {
            timeoutMs: s,
            maxOutputBytes: o,
            signal: t
          });
          if (t.aborted) throw new Ne("LLM Gateway credential helper run was cancelled");
          const c = a.trim();
          if ("" === c) throw new Ne("LLM Gateway credential helper produced empty output");
          if (/[\r\n]/u.test(c)) throw new Ne("LLM Gateway credential helper produced multi-line output");
          return i = {
            value: c,
            expiresAtMs: r() + e.ttlMs
          }, c;
        };
        return {
          getCredential({
            signal: e
          }) {
            if (e.aborted) return Promise.reject(new Ne("LLM Gateway credential request was cancelled"));
            if (void 0 !== i && r() < i.expiresAtMs) return Promise.resolve(i.value);
            if (void 0 === a) {
              const e = new AbortController(),
                t = {
                  promise: c(e.signal).finally(() => {
                    a === t && (a = void 0);
                  }),
                  waiters: 0,
                  abort: e
                };
              a = t;
            }
            const t = a;
            return t.waiters += 1, function (e, t, r) {
              return new Promise((n, s) => {
                const o = () => {
                  s(new Ne("LLM Gateway credential request was cancelled")), r();
                };
                t.addEventListener("abort", o, {
                  once: !0
                }), e.then(e => {
                  t.removeEventListener("abort", o), n(e);
                }, e => {
                  t.removeEventListener("abort", o), s(e);
                });
              });
            }(t.promise, e, () => {
              t.waiters -= 1, 0 === t.waiters && (t.abort.abort(), a === t && (a = void 0));
            });
          }
        };
      }
      function $e(e = process.env) {
        const t = function (e) {
          if (Oe.some(([t, r]) => e[t] === r)) return;
          const t = e.CURSOR_LLM_GATEWAY_API_KEY_HELPER?.trim();
          if (!t) return;
          const r = e.CURSOR_LLM_GATEWAY_API_KEY_HELPER_TTL_MS?.trim(),
            n = void 0 === r || "" === r ? Number.NaN : Number(r);
          return {
            helperCommand: t,
            ttlMs: Number.isFinite(n) && n > 0 && n <= 36e5 ? n : 3e5
          };
        }(e);
        if (void 0 === t) return;
        const r = Fe(t);
        return async e => ({
          bearerToken: await r.getCredential({
            signal: e
          })
        });
      }
      class Le {
        constructor(e, t = {}) {
          this.client = e, this.mintLlmGatewayCredential = "from-local-env" === t.llmGatewayCredential ? $e() : void 0;
        }
        async run(e) {
          const t = this.mintLlmGatewayCredential,
            r = void 0 === t ? e.runOptions : {
              ...e.runOptions,
              mintLlmGatewayCredential: t
            },
            n = e.runOptions.conversationId,
            s = Be(e.ctx, {
              requestId: e.runOptions.generationUUID,
              parentRequestId: e.runOptions.parentRequestId,
              rootParentRequestId: e.runOptions.rootParentRequestId
            }).with(qe.u, {
              conversationId: n,
              composerId: e.runOptions.conversationGroupId ?? n,
              requestId: e.runOptions.generationUUID ?? "",
              modelName: e.runOptions.requestedModel?.modelId ?? e.modelDetails?.modelId ?? "",
              ...(e.runOptions.parentAgentToolCallId ? {
                parentToolCallId: e.runOptions.parentAgentToolCallId
              } : {})
            });
          (0, Je.e)(n, "start");
          try {
            await this.client.run(s, e.conversationState, e.action, e.modelDetails, e.interactionListener, e.resources, e.blobStore, e.conversationActionManager, e.checkpointHandler, e.mcpTools, r);
          } finally {
            (0, Je.e)(n, "end");
          }
        }
        dispose() {}
      }
      function je(e) {
        switch (e.runtime) {
          case "connect":
            return e.disposition;
          case "managed-local":
            return "expected";
          case "fail":
            return "fail";
          default:
            {
              const t = e;
              throw new Error(`Unknown turn route decision: ${JSON.stringify(t)}`);
            }
        }
      }
      const Ge = () => ({
        runtime: "connect",
        reason: "managed-local-unavailable",
        disposition: "expected"
      });
      var ze = r(11247);
      const He = (0, s.h)("@anysphere/agent-host:turn-routing");
      class We extends i.SK {
        constructor(e) {
          super(`A turn that restricts its tools runs only on the local loop, and it was routed to the backend (${e})`, {
            displayInfo: {
              title: "This turn's tool restriction needs the local loop",
              detail: `This turn limits the tools its agent may use, and only the local loop enforces that. It was routed to the backend loop (${e}), so it was refused rather than run with every tool.`,
              isRetryable: !1
            }
          });
        }
      }
      const Ke = {
        runtime: "connect",
        disposition: "expected",
        reason: "enrollment-denied"
      };
      function Ve(e, t) {
        return "connect" === t.runtime && void 0 !== e.runOptions.toolRestriction ? {
          runtime: "fail",
          reason: "tool-restriction-connect-refused",
          error: new We(t.reason)
        } : t;
      }
      function Ye(e, t) {
        return {
          ...e,
          ctx: e.ctx.with(ze.y, t)
        };
      }
      function Ze(e, t, r, n = !1) {
        try {
          e.runOptions.onTurnRuntimeSelected?.({
            runtime: t,
            reason: r,
            ...(n ? {
              replacesEarlierRoute: !0
            } : {})
          });
        } catch (t) {
          He.warn(e.ctx, "Turn runtime callback failed", {
            error: String(t)
          });
        }
      }
      function Qe(e) {
        const t = e.runOptions.requestedModel?.modelId,
          r = e.modelDetails?.modelId;
        return {
          conversationId: e.runOptions.conversationId,
          generationUUID: e.runOptions.generationUUID,
          actionCase: e.action.action.case,
          modelId: t || r || void 0
        };
      }
      class Xe {
        constructor(e, t = Ge, r, n, s) {
          this.connect = e, this.route = t, this.managedLocal = r, this.metrics = n, this.enrollmentLatch = s;
        }
        async run(e) {
          const t = await this.route(e),
            r = Ve(e, t),
            n = Qe(e);
          switch (He.info(e.ctx, "Selected Agent Host turn runtime", {
            runtime: r.runtime,
            disposition: je(r),
            reason: r.reason,
            ...(r === t ? {} : {
              connectReason: t.reason
            }),
            ...n
          }), "connect" === r.runtime && "fallback" === r.disposition && (He.warn(e.ctx, "Local loop fell back to the backend loop for this turn", {
            reason: r.reason,
            ...n
          }), this.count(e.ctx, "agent_host.local_loop.fallback", {
            reason: r.reason
          })), this.countRoute(e, r), r.runtime) {
            case "connect":
              return this.runOnConnect(e, r.reason);
            case "managed-local":
              if (void 0 === this.managedLocal) throw new Error(`managed-local runtime selected (${r.reason}) but no managed-local adapter exists`);
              return Ze(e, "managed-local", r.reason), void 0 === this.enrollmentLatch ? this.managedLocal.run(Ye(e, r.runtime)) : this.runOnLocalLoop(e, this.managedLocal, this.enrollmentLatch);
            case "fail":
              throw Ze(e, "fail", r.reason), r.error;
            default:
              {
                const e = r;
                throw new Error(`Unknown turn route decision: ${JSON.stringify(e)}`);
              }
          }
        }
        countRoute(e, t) {
          const r = function (e) {
            switch (e.runtime) {
              case "managed-local":
                return "local_loop";
              case "connect":
                return "nal";
              case "fail":
                return;
              default:
                {
                  const t = e;
                  throw new Error(`Unknown turn route decision: ${JSON.stringify(t)}`);
                }
            }
          }(t);
          this.count(e.ctx, "agent_host.local_loop.route", {
            runtime: t.runtime,
            disposition: je(t),
            reason: t.reason,
            ...(void 0 !== r ? {
              loop: r
            } : {})
          });
        }
        runOnConnect(e, t, r = !1) {
          if (void 0 !== e.runOptions.toolRestriction) throw new We(t);
          return Ze(e, "connect", t, r), this.connect.run(Ye(e, "connect"));
        }
        async runOnLocalLoop(e, t, r) {
          const n = function (e) {
            let t = !1;
            const r = new Set(),
              n = t => ({
                sendUpdate: t,
                query: e.query.bind(e),
                enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork?.bind(e),
                flushPostTurnEndedWork: e.flushPostTurnEndedWork?.bind(e)
              });
            return {
              listener: n((n, s) => {
                if ((0, i.qi)(s)) t = !0;else if ("userMessageAppended" === s.message.case) {
                  const e = s.message.value.userMessage?.messageId;
                  e && r.add(e);
                }
                return e.sendUpdate(n, s);
              }),
              sawModelOutput: () => t,
              listenerForRerun: () => n((t, n) => "userMessageAppended" === n.message.case && r.has(n.message.value.userMessage?.messageId ?? "") ? Promise.resolve() : e.sendUpdate(t, n))
            };
          }(e.interactionListener);
          try {
            await t.run(Ye({
              ...e,
              interactionListener: n.listener
            }, "managed-local"));
          } catch (t) {
            if (!function (e) {
              const t = new Set();
              let r = e;
              for (; r instanceof Error && !t.has(r);) {
                if (t.add(r), r instanceof i.Yv) {
                  const e = r.displayInfo;
                  if (e?.connectCode === ue.C.PermissionDenied && e.detail === pe) return !0;
                } else if (r instanceof de.T && r.code === ue.C.PermissionDenied && r.rawMessage === pe) return !0;
                r = r.cause;
              }
              return !1;
            }(t)) throw t;
            r.recordDenial();
            const s = n.sawModelOutput() ? "failed_mid_turn" : "retried_on_connect";
            if (He.warn(e.ctx, "Local loop refused for this account", {
              outcome: s,
              ...Qe(e)
            }), this.count(e.ctx, "agent_host.local_loop.enrollment_denied", {
              outcome: s
            }), "failed_mid_turn" === s) throw new he(t);
            e.conversationActionManager.resetStream();
            const o = Ve(e, Ke);
            if (this.countRoute(e, o), "fail" === o.runtime) throw Ze(e, "fail", o.reason, !0), o.error;
            return this.runOnConnect({
              ...e,
              interactionListener: n.listenerForRerun()
            }, o.reason, !0);
          }
        }
        count(e, t, r) {
          try {
            this.metrics?.increment?.({
              stat: t,
              value: 1,
              tags: r
            });
          } catch (r) {
            He.warn(e, "Local loop counter emission failed", {
              stat: t,
              error: String(r)
            });
          }
        }
        dispose() {
          let e;
          try {
            this.managedLocal?.dispose();
          } catch (t) {
            e = t;
          }
          try {
            this.connect.dispose();
          } catch (t) {
            e ??= t;
          }
          if (void 0 !== e) throw e;
        }
      }
      var et = r(58878),
        tt = r(11485),
        rt = r(61933),
        nt = r(57614),
        st = r(69584),
        ot = r(86209),
        it = r(32876),
        at = r(15071),
        ct = r(14254);
      function lt(e, t) {
        return {
          signal: e.signal,
          headers: {
            "X-Request-ID": t,
            "X-Amzn-Trace-Id": `Root=${t}`
          }
        };
      }
      function ut(e) {
        const t = [],
          r = new Set();
        let n = e;
        for (; null !== n && ("object" == typeof n || "function" == typeof n) && !r.has(n);) t.push(n), r.add(n), n = "cause" in n ? n.cause : void 0;
        for (const e of t) if (dt(e)) return new de.T(e.rawMessage, e.code, void 0, void 0, e);
        for (const e of t) {
          if (!(e instanceof Error)) continue;
          const t = /^\[([a-z_]+)\](?:\s+(.*))?$/.exec(e.message);
          if (null === t) continue;
          const r = (0, ct.X)(t[1] ?? "");
          if (void 0 !== r) return new de.T(t[2] ?? "", r, void 0, void 0, e);
        }
        return de.T.from(e);
      }
      function dt(e) {
        if (null === e || "object" != typeof e) return !1;
        const t = e;
        return "number" == typeof t.code && t.code >= ue.C.Canceled && t.code <= ue.C.Unauthenticated && "string" == typeof t.rawMessage;
      }
      new Set(["github.com", "gitlab.com", "bitbucket.org", "bitbucket.com", "codeberg.org", "gitea.com", "sr.ht"]);
      function pt(e) {
        if (e.includes("://")) return e;
        const t = e.match(/^[^@/]+@([^:]+):(.+)$/);
        return null === t ? e : `https://${t[1]}/${t[2]}`;
      }
      const mt = [/[\s~^:?*\\]/, /\[/, /\.\./, /@\{/, /\/\//, /\/$/, /\.lock$/, /\.$/];
      async function ht(e) {
        const t = await async function (e, t, r) {
          const n = [];
          let s = t.length > 0;
          for (const i of t) {
            const t = await e.exec((0, o.q6)(), i, ["config", "--get-regexp", "^remote\\..*\\.url$"], {
              caller: "cloudSubagentRepositoryResolver"
            }).catch(() => {});
            if (0 !== t?.exitCode) {
              s = !1;
              continue;
            }
            const a = gt(t.stdout).map(e => yt(e, i)).filter(e => void 0 !== e),
              c = (void 0 === r || 0 === r.identityKeys.size ? void 0 : a.find(e => r.identityKeys.has((0, at.CR)(e.repoUrl)))) ?? a[0];
            if (void 0 === c) {
              s = !1;
              continue;
            }
            const l = (0, at.CR)(c.repoUrl),
              u = a.filter(e => (0, at.xY)((0, at.CR)(e.repoUrl), l));
            n.push(ft(u, r) ?? c);
          }
          return {
            repositories: n,
            everyWorkspaceResolved: s
          };
        }(e.gitExecutor, e.workspacePaths, e.preferredRepos);
        if (!t.everyWorkspaceResolved) return {
          kind: "fallback",
          reason: "workspace_not_resolved"
        };
        if (1 !== new Set(t.repositories.map(e => (0, at.CR)(e.repoUrl))).size) return {
          kind: "fallback",
          reason: "repository_not_unique"
        };
        const r = new Map();
        for (const e of t.repositories) {
          const t = r.get(e.transportScheme);
          if (void 0 === t) r.set(e.transportScheme, e.transportPort);else if (t !== e.transportPort) return {
            kind: "fallback",
            reason: "repository_not_unique"
          };
        }
        const n = ft(t.repositories, e.preferredRepos);
        if (void 0 === n) return {
          kind: "fallback",
          reason: "repository_not_unique"
        };
        const s = e.requestedBaseBranch?.trim(),
          i = void 0 !== s && s.length > 0 ? bt(s) : await async function (e, t) {
            const r = new Set();
            for (const n of new Set(t)) {
              const t = await e.exec((0, o.q6)(), n, ["branch", "--show-current"], {
                  caller: "cloudSubagentRepositoryResolver"
                }).catch(() => {}),
                s = 0 === t?.exitCode && t.stdout.trim() || void 0;
              if (void 0 === s) return;
              r.add(bt(s));
            }
            return 1 === r.size ? r.values().next().value : void 0;
          }(e.gitExecutor, t.repositories.map(e => e.workspacePath));
        return void 0 === i ? {
          kind: "fallback",
          reason: "branch_not_unique"
        } : {
          kind: "resolved",
          binding: {
            repoUrl: n.repoUrl,
            fullRepoUrl: n.fullRepoUrl,
            baseBranch: i
          }
        };
      }
      function ft(e, t) {
        return (void 0 === t || 0 === t.transportUrls.size ? void 0 : e.find(e => t.transportUrls.has(e.fullRepoUrl))) ?? e[0];
      }
      function gt(e) {
        const t = [];
        for (const r of e.split("\n")) {
          const e = r.search(/\s/);
          if (-1 === e) continue;
          const n = r.slice(0, e),
            s = r.slice(e + 1).trim();
          n.startsWith("remote.") && n.endsWith(".url") && s.length > 0 && t.push(s);
        }
        return t;
      }
      function yt(e, t) {
        const r = pt(e),
          n = r.match(/^([a-z][a-z0-9+.-]*):\/\//i)?.[1]?.toLowerCase();
        if (void 0 === n || !["http", "https", "ssh", "git"].includes(n)) return;
        const s = (0, at.zB)(r),
          o = (0, at.dA)(r);
        return 0 !== s.length && 0 !== o.length ? {
          repoUrl: s,
          fullRepoUrl: o,
          workspacePath: t,
          transportScheme: wt({
            rawUrl: e,
            rewrittenUrl: r,
            scheme: n
          }),
          transportPort: _t({
            url: r,
            scheme: n
          })
        } : void 0;
      }
      function wt(e) {
        return e.rewrittenUrl !== e.rawUrl || "ssh" === e.scheme ? "ssh" : "http" === e.scheme || "https" === e.scheme ? e.scheme : "git";
      }
      const vt = {
        ssh: "22",
        git: "9418"
      };
      function _t(e) {
        try {
          const t = new URL(e.url).port;
          return t === vt[e.scheme] ? "" : t;
        } catch {
          return "";
        }
      }
      function bt(e) {
        let t = e.trim();
        for (const e of ["refs/heads/", "heads/", "refs/remotes/", "remotes/"]) if (t.startsWith(e)) {
          t = t.slice(e.length);
          break;
        }
        if (t.startsWith("origin/") && (t = t.slice(7)), !function (e) {
          if (0 === e.length) return !1;
          for (const t of e) {
            const e = t.charCodeAt(0);
            if (e < 32 || 127 === e) return !1;
          }
          return e.trim() === e && !(e.startsWith("-") || e.startsWith(".") || e.startsWith("/")) && "HEAD" !== e && "@" !== e && !e.split("/").some(e => e.startsWith(".") || e.endsWith(".lock") || e.endsWith(".")) && mt.every(t => !t.test(e));
        }(t)) throw new Error(`Invalid cloud base branch: ${e}`);
        return t;
      }