48826(e, t, r) {
      "use strict";

      r.d(t, {
        ZQ: () => p,
        zy: () => d
      });
      var n = r(95226),
        s = r(89396);
      const o = "x-local-loop-lent-context",
        i = "x-local-loop-stall-advisory-ms",
        a = "x-local-loop-stall-fail-ms",
        c = "x-local-loop-agent-replace-re2js",
        l = "x-local-loop-private-inference-turned-off-models",
        u = new Set([o, i, a, c, l]);
      function d(e, t) {
        const {
            action: r
          } = e,
          d = (0, n.Wt)(t.stallDetectorConfig?.advisoryTimeoutMs),
          p = (0, n.Wt)(t.stallDetectorConfig?.failTimeoutMs),
          m = t.privateInferenceTurnedOffModelIds ?? [],
          h = {
            ...Object.fromEntries(Object.entries(e.headers).filter(([e]) => !u.has(e.toLowerCase()))),
            ...(void 0 === d ? {} : {
              [i]: String(d)
            }),
            ...(void 0 === p ? {} : {
              [a]: String(p)
            }),
            ...(!0 === t.replaceRe2js ? {
              [c]: "1"
            } : {}),
            ...(0 === m.length ? {} : {
              [l]: m.map(encodeURIComponent).join(",")
            })
          };
        if (!(0, n.Xs)(t)) return {
          action: r,
          headers: h
        };
        const f = r.clone(),
          g = (0, n.tK)(f);
        return void 0 === g ? {
          action: r,
          headers: h
        } : (f.requestContextParts = void 0, g.requestContext = new s.bb({
          customSubagents: t.customSubagents ?? [],
          customSubagentsInfoComplete: !0,
          ...(void 0 === t.projectFolder ? {} : {
            env: new s.GE({
              projectFolder: t.projectFolder
            })
          })
        }), {
          action: f,
          headers: {
            ...h,
            [o]: "1"
          }
        });
      }
      function p(e, t) {
        const r = t.has(o) && void 0 !== e.action ? (0, n.tK)(e.action) : void 0,
          s = r?.requestContext;
        void 0 !== r && (r.requestContext = void 0);
        const u = void 0 === s || !1 === s.customSubagentsInfoComplete || 0 === s.customSubagents.length ? void 0 : s.customSubagents,
          d = s?.env?.projectFolder || void 0,
          p = m(t, i),
          h = m(t, a),
          f = {
            ...(void 0 === p ? {} : {
              advisoryTimeoutMs: p
            }),
            ...(void 0 === h ? {} : {
              failTimeoutMs: h
            })
          },
          g = function (e, t) {
            const r = e.get(t);
            if (null === r || "" === r) return [];
            return r.split(",").flatMap(e => {
              try {
                const t = decodeURIComponent(e);
                return "" === t ? [] : [t];
              } catch {
                return [];
              }
            });
          }(t, l);
        return {
          ...(void 0 === u ? {} : {
            customSubagents: u
          }),
          ...(void 0 === d ? {} : {
            projectFolder: d
          }),
          ...(0 === Object.keys(f).length ? {} : {
            stallDetectorConfig: f
          }),
          ...("1" === t.get(c) ? {
            replaceRe2js: !0
          } : {}),
          ...(0 === g.length ? {} : {
            privateInferenceTurnedOffModelIds: g
          })
        };
      }
      function m(e, t) {
        const r = e.get(t);
        return null !== r && /^\d{1,10}$/.test(r) ? Number(r) : void 0;
      }
    },
    75405(e, t, r) {
      "use strict";

      r.d(t, {
        JM: () => v,
        LY: () => x,
        Mv: () => E,
        XJ: () => _,
        g2: () => C,
        r$: () => I
      });
      var n = r(77598),
        s = r(73024),
        o = r(76760),
        i = r(81958),
        a = r(14507),
        c = r(84990);
      const l = "manifest.sig",
        u = "application/vnd.cursor.agent-harness.manifest+json",
        d = 16384,
        p = 8,
        m = 64,
        h = 64,
        f = 256,
        g = /^[A-Za-z0-9._-]+$/,
        y = [{
          keyId: "harness-prod-1",
          spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAED+hfLq9Hmi9Lc/tHqO9nNNaKb/Y9UiJ3OJKflOhVsnJck0aLox8SYnE6dY6qgeSv0LAgUNGSBHlEjtr7U5nJ0g=="
        }, {
          keyId: "harness-standby-1",
          spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAErZJDN/jiDTP13zIP1nhdVHUogD5CKlMmFkdtvl7nR7w1ukb0DqavYsrp63pudRGrXoVv2LLUi+TnaHoSQURX+g=="
        }],
        w = {
          keyId: "harness-dev-only-1",
          spki: "MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEOgqYCkjo2I6HlIeMuNoY5HlRwm0kCWlRqsp6TRpFXDZFyO68/9QfIbQg3vl/V6MAkTKMY0LRzqlrViKpfIRsvA=="
        };
      function v(e) {
        return void 0 !== e && void 0 !== (0, c.VW)(e)?.pre;
      }
      function _({
        developmentBuild: e,
        devKeySwitch: t = !1,
        clientVersion: r
      }) {
        return {
          enforce: !0,
          keys: e || t && v(r) ? [...y, w] : y
        };
      }
      const b = (e, t) => i.Yj().min(1).max(e).regex(t),
        S = i.Ik({
          schema: i.eu(1),
          payloadType: i.eu(u),
          signatures: i.YO(i.Ik({
            keyId: b(m, g),
            algorithm: b(h, g),
            signature: b(f, /^[A-Za-z0-9+/]+={0,2}$/)
          })).min(1).max(p)
        });
      function k(e, t, r) {
        try {
          const s = n.createPublicKey({
            key: Buffer.from(e.spki, "base64"),
            format: "der",
            type: "spki"
          });
          return n.verify("sha256", t, {
            key: s,
            dsaEncoding: "der"
          }, Buffer.from(r, "base64"));
        } catch {
          return !1;
        }
      }
      function I({
        manifest: e,
        signature: t,
        keys: r
      }) {
        if (void 0 === t) return {
          status: "unsigned"
        };
        const n = function (e) {
          if (e.byteLength > d) return `${l} is more than ${d} bytes`;
          let t;
          try {
            t = JSON.parse(Buffer.from(e).toString("utf8"));
          } catch {
            return `${l} is not JSON`;
          }
          const r = S.safeParse(t);
          return r.success ? r.data.signatures : `${l} is not a manifest signature: ${(0, c.wF)(r.error.issues)}`;
        }(t);
        if ("string" == typeof n) return {
          status: "malformed",
          problem: n
        };
        const s = function (e, t) {
            const r = Buffer.from(e, "utf8");
            return Buffer.concat([Buffer.from(`DSSEv1 ${r.length} `, "utf8"), r, Buffer.from(` ${t.byteLength} `, "utf8"), t]);
          }(u, e),
          o = [],
          i = [];
        for (const e of n) {
          const t = r.find(t => t.keyId === e.keyId);
          if (void 0 !== t && "ecdsa-p256-sha256" === e.algorithm) {
            if (k(t, s, e.signature)) return {
              status: "valid",
              keyId: t.keyId
            };
            o.push(e.keyId);
          } else i.push(e.keyId);
        }
        return o.length > 0 ? {
          status: "invalid",
          keyIds: o
        } : {
          status: "untrusted",
          keyIds: i
        };
      }
      function x(e) {
        switch (e.status) {
          case "valid":
            return `is signed by ${e.keyId}`;
          case "unsigned":
            return `has no ${l}`;
          case "untrusted":
            return `is signed only by keys this build does not trust (${e.keyIds.join(", ")})`;
          case "invalid":
            return `has a signature from ${e.keyIds.join(", ")} that does not verify over its manifest`;
          case "malformed":
            return `has an unreadable signature: ${e.problem}`;
        }
      }
      function E(e, t) {
        let r;
        try {
          r = s.lstatSync(e);
        } catch (e) {
          if ((0, a._)(e, "ENOENT")) return;
          throw e;
        }
        if (!r.isFile()) throw new Error(`${o.basename(e)} is not a regular file`);
        const n = s.openSync(e, "r");
        try {
          const e = Math.min(s.fstatSync(n).size, t + 1),
            r = Buffer.alloc(e);
          let o = 0;
          for (; o < e;) {
            const t = s.readSync(n, r, o, e - o, o);
            if (0 === t) break;
            o += t;
          }
          return r.subarray(0, o);
        } finally {
          s.closeSync(n);
        }
      }
      function C(e) {
        return E(o.join(e, l), d);
      }
      r.d(t, ["zC", 0, "--agent-harness-trust-dev-key"]);
    },
    80962(e, t, r) {
      "use strict";

      function n(e) {
        return void 0 !== e.parent || e.pendingTurns > 0 || e.events.getLastEventId() > BigInt(1) || e.store.getConversationState().turns.length > 0;
      }
      function s(e) {
        const t = new Set([...e.beforeList.keys(), ...e.afterList.keys()]);
        for (const r of t) {
          const t = e.beforeList.get(r),
            n = e.afterList.get(r);
          t !== n && (void 0 === n ? e.catalogModelIds.delete(r) : e.catalogModelIds.set(r, n));
        }
      }
      r.d(t, {
        j7: () => n,
        oF: () => o,
        sZ: () => s,
        zZ: () => i
      });
      function o(e) {
        return void 0 === e || e <= 0 ? 50 : Math.min(e, 200);
      }
      function i(e, t) {
        const r = e.updatedAt?.toDate().getTime(),
          n = t.updatedAt?.toDate().getTime();
        return void 0 === r ? void 0 === n ? 0 : 1 : void 0 === n ? -1 : n - r;
      }
    },
    69457(e, t, r) {
      "use strict";

      r.d(t, {
        yv: () => m
      });
      var n = r(73024),
        s = r(51455),
        o = r(76760);
      const i = (0, r(37949).h)("agent-host"),
        a = 262144,
        c = 52428800,
        l = BigInt(0);
      class u extends Error {
        constructor(e) {
          super(`Agent host file not found (${e})`), this.code = "FILE_NOT_FOUND", this.name = "AgentHostFileNotFoundError", this.reason = e;
        }
      }
      class d extends Error {
        constructor(e) {
          super(`Agent host file changed during read: ${e}`), this.code = "FILE_CHANGED", this.name = "AgentHostFileChangedError";
        }
      }
      class p extends Error {
        constructor(e) {
          super(`Agent host file read_offset ${e.readOffset} is past the end of the file (${e.totalBytes} bytes)`), this.code = "FILE_OUT_OF_RANGE", this.name = "AgentHostFileOutOfRangeError", this.readOffset = e.readOffset, this.totalBytes = e.totalBytes;
        }
      }
      async function* m(e, t) {
        const r = function (e) {
          if (0 === e.length || e.includes("\0")) throw new Error("Agent host file path must be a non-empty path");
          if (!(0, o.isAbsolute)(e)) throw new Error("Agent host file path must be absolute");
          return (0, o.resolve)(e);
        }(t.path);
        yield* async function* (e, t, r, n = y) {
          if (w(e), r.readOffset < l || r.readLimit < l) throw new Error("Agent host file read_offset and read_limit must be non-negative");
          let s, o;
          try {
            s = await n(t);
          } catch (t) {
            throw w(e), function (e) {
              switch (e instanceof Error && "code" in e ? String(e.code) : void 0) {
                case "ENOENT":
                case "ENOTDIR":
                case "ELOOP":
                  return new u("missing");
                case "EISDIR":
                case "ENXIO":
                  return new u("not_a_regular_file");
                case "EACCES":
                case "EPERM":
                  return new u("unreadable");
                default:
                  return new Error("Agent host file open failed", {
                    cause: e
                  });
              }
            }(t);
          }
          const m = () => o ??= s.close(),
            v = () => {
              m().catch(t => {
                i.debug(e, "File close after cancel failed", {
                  error: t
                });
              });
            };
          e.signal.addEventListener("abort", v, {
            once: !0
          });
          try {
            yield* async function* (e, t, r) {
              const n = await t.stat({
                bigint: !0
              });
              if (w(e), !n.isFile()) throw new u("not_a_regular_file");
              const s = n.size,
                o = n.mtimeMs;
              if (void 0 !== r.cachedMtimeMs && r.cachedMtimeMs === o) return void (yield {
                totalBytes: s,
                mtimeMs: o,
                result: {
                  case: "notModified",
                  value: {}
                }
              });
              if (r.readOffset > s) throw new p({
                readOffset: r.readOffset,
                totalBytes: s
              });
              const i = BigInt(c);
              if (r.readLimit === l && s > i) return void (yield {
                totalBytes: s,
                mtimeMs: o,
                result: {
                  case: "tooLarge",
                  value: {
                    maxBytes: i
                  }
                }
              });
              const d = r.readOffset + r.readLimit,
                m = r.readLimit === l || d > s ? s : d;
              let y = r.readOffset;
              do {
                w(e);
                const r = m - y,
                  i = Number(r < BigInt(a) ? r : BigInt(a)),
                  c = await h(t, y, i);
                w(e);
                const l = y + BigInt(c.byteLength);
                l === s && (await f(t, s)), await g(t, n), w(e), yield {
                  totalBytes: s,
                  mtimeMs: o,
                  result: {
                    case: "chunk",
                    value: {
                      offset: y,
                      data: c
                    }
                  }
                }, y = l;
              } while (y < m);
            }(e, s, r);
          } catch (t) {
            if (w(e), function (e) {
              return e instanceof u || e instanceof d || e instanceof p;
            }(t)) throw t;
            throw new Error("Agent host file read failed", {
              cause: t
            });
          } finally {
            e.signal.removeEventListener("abort", v), await m();
          }
        }(e, r, {
          readOffset: t.readOffset ?? BigInt(0),
          readLimit: t.readLimit ?? BigInt(0),
          cachedMtimeMs: t.cachedMtimeMs
        });
      }
      async function h(e, t, r) {
        if (0 === r) return new Uint8Array(0);
        const n = new Uint8Array(r),
          {
            bytesRead: s
          } = await e.read(n, 0, r, Number(t));
        if (0 === s) throw new d("ended before its reported size");
        return n.subarray(0, s);
      }
      async function f(e, t) {
        const {
          bytesRead: r
        } = await e.read(new Uint8Array(1), 0, 1, Number(t));
        if (0 !== r) throw new d("bytes past its reported size");
      }
      async function g(e, t) {
        const r = await e.stat({
          bigint: !0
        });
        if (r.size !== t.size || r.mtimeNs !== t.mtimeNs || r.ctimeNs !== t.ctimeNs) throw new d("size, mtime, or ctime moved");
      }
      function y(e) {
        return (0, s.open)(e, n.constants.O_RDONLY | (n.constants.O_NONBLOCK ?? 0));
      }
      function w(e) {
        if (!e.signal.aborted) return;
        const t = new Error("Agent host file read canceled");
        throw t.name = "AbortError", t;
      }
    },
    91693(e, t, r) {
      "use strict";

      r.d(t, {
        Kg: () => p,
        OC: () => h,
        Sd: () => c,
        Ym: () => a,
        fP: () => f,
        lw: () => m
      });
      var n = r(60525),
        s = r(91944),
        o = r(52883),
        i = r(19209);
      class a extends Error {
        constructor() {
          super("delivery and replaceQueuedTurnId are only valid on userMessageAction"), this.code = "SEND_NOW_REQUIRES_USER_MESSAGE", this.name = "AgentHostSendNowRequiresUserMessageError";
        }
      }
      function c(e) {
        return e.delivery === n.CD.NOW;
      }
      function l(e) {
        return "steer" === e?.() ? "steer" : "interrupt";
      }
      function u(e) {
        return "userMessageAction" === e?.action.case ? e.action.value.userMessage : void 0;
      }
      function d(e, t, r, n) {
        if (c(t) && "steer" === l(r)) {
          const r = u(n) ?? u(t.action);
          return (0, s.Gj)({
            text: r?.text ?? "",
            messageId: r?.messageId,
            expectedRunId: (0, i.kr)(e) ?? ""
          });
        }
        return n ?? t.action;
      }
      function p(e, t, r) {
        if ("steer" !== l(r)) return;
        const s = (0, i.xL)(e, d(e, t, r), "host");
        if ("steer" === s.kind) return {
          turnId: s.turnId,
          deliveredAs: n.CD.STEERED
        };
        if ("reject" === s.kind) throw new Error(`Agent host rejected context injection: ${s.reason}`);
      }
      function m(e) {
        return void 0 !== e.delivery || void 0 !== e.replaceQueuedTurnId && "" !== e.replaceQueuedTurnId;
      }
      function h(e) {
        const {
            session: t,
            request: r,
            turnId: s,
            host: a
          } = e,
          u = t.turns.get(s);
        if ("running" === u?.state && !u.cancelled) return {
          turnId: s,
          deliveredAs: n.CD.QUEUE
        };
        if ("queued" !== u?.state || u.cancelled) return {
          turnId: "",
          deliveredAs: n.CD.UNSPECIFIED
        };
        if (!c(r)) return {
          turnId: s,
          deliveredAs: n.CD.QUEUE
        };
        if ("steer" === l(a.getSendNowBehavior)) {
          const e = d(t, r, a.getSendNowBehavior, u.queuedAction),
            c = (0, i.xL)(t, e, "host");
          if ("steer" === c.kind) return (0, o.VG)(t, s, "replaced by follow-up", {
            initiatedBy: n.TQ.FOLLOW_UP
          }), a.emitSessionUpdated(t), {
            turnId: c.turnId,
            deliveredAs: n.CD.STEERED
          };
          if ("reject" === c.kind) throw new Error(`Agent host rejected context injection: ${c.reason}`);
        }
        const {
          runningTurnId: p
        } = (0, o.sN)(t);
        return void 0 !== p && (0, o.ht)(t, p, "send now", {
          initiatedBy: n.TQ.FOLLOW_UP
        }), (0, o.AP)(t, s), a.emitSessionUpdated(t), {
          turnId: s,
          deliveredAs: void 0 !== p ? n.CD.INTERRUPTED : n.CD.QUEUE
        };
      }
      function f(e) {
        const {
            ctx: t,
            session: r,
            request: s,
            turnId: i,
            host: a
          } = e,
          {
            runningTurnId: c
          } = (0, o.sN)(r);
        void 0 !== c && ((0, o.ht)(r, c, "send now", {
          initiatedBy: n.TQ.FOLLOW_UP
        }), a.emitSessionUpdated(r));
        const l = a.enqueueOrStartAction(t, {
          ...s,
          action: d(r, s, a.getSendNowBehavior)
        }, i, {
          insertAtHead: !0
        });
        return void 0 === c ? l : {
          turnId: l.turnId,
          deliveredAs: n.CD.INTERRUPTED
        };
      }
    },
    35072(e, t, r) {
      "use strict";

      r.d(t, {
        Gk: () => o,
        zl: () => s
      });
      var n = r(76760);
      function s(e, t) {
        if (void 0 === t) return !0;
        const r = i(t.workspacePathsFilter),
          n = i(e.workspacePaths),
          s = t.ownerClientInstanceId?.trim(),
          o = !0 === t.includeOwnerUnrootedSessions,
          a = r.length > 0 && n.length > 0 && (!0 === t.matchAnyWorkspaceRoot ? n.some(e => r.includes(e)) : function (e, t) {
            if (e.length !== t.length) return !1;
            return e.every(e => t.includes(e));
          }(r, n)),
          c = o && void 0 !== s && s.length > 0 && 0 === n.length && e.owningClientInstanceId === s;
        return 0 === r.length && !o || (0 === r.length ? c : a || c);
      }
      function o(e, t) {
        const r = t?.parentSessionId;
        return void 0 !== r && r.length > 0 ? e?.parentSessionId === r : !0 === t?.includeChildren || void 0 === e;
      }
      function i(e) {
        const t = [];
        for (const r of e ?? []) {
          if (0 === r.length) continue;
          const e = (0, n.isAbsolute)(r) ? (0, n.resolve)(r) : r;
          t.includes(e) || t.push(e);
        }
        return t;
      }
    },
    52883(e, t, r) {
      "use strict";

      r.d(t, {
        AP: () => k,
        EL: () => _,
        He: () => b,
        Mk: () => d,
        VG: () => y,
        YF: () => x,
        d_: () => f,
        ht: () => h,
        l$: () => w,
        rW: () => I,
        sN: () => u,
        sl: () => S
      });
      var n = r(3411),
        s = r(37949),
        o = r(98875),
        i = r(60525),
        a = r(17479),
        c = r(19209);
      const l = (0, s.h)("agent-host:turn");
      function u(e) {
        let t;
        for (const r of e.turns.values()) if ("running" === r.state) {
          t = r.turnId;
          break;
        }
        return {
          runningTurnId: t,
          queuedTurnIds: e.queuedRunOrder.filter(t => {
            const r = e.turns.get(t);
            return "queued" === r?.state && !r.cancelled;
          })
        };
      }
      function d(e) {
        const {
          runningTurnId: t
        } = u(e);
        return void 0 === t ? void 0 : e.turns.get(t);
      }
      function p(e, t) {
        return e.cancelled || t.signal.aborted;
      }
      function m(e, t, r, n) {
        const s = e.turns.get(t);
        return void 0 !== s && "finished" !== s.state && !s.cancelled && (s.cancelled = !0, s.cancelledReason = r, s.cancelledBy = n?.initiatedBy, "running" === s.state && !0 !== n?.immediate ? (s.conversationActionManager.abort(r ?? "turn interrupted"), s.hardCancelTimer = setTimeout(() => {
          "finished" !== s.state && s.cancelTurn(r);
        }, 8e3)) : s.cancelTurn(r), e.interactionRegistry.cancelTurn(t, r), "queued" !== s.state || s.cancelEventEmitted || (s.cancelEventEmitted = !0, e.events.appendTurnCancelled(t, r, n?.initiatedBy), function (e, t) {
          C(e, t.turnId), T.delete(t), e.finishTurnLifecycle(t.turnId), t.state = "finished", t.conversationActionManager.dispose(), e.turns.delete(t.turnId), e.backgroundWorkRegistry.forgetWakeupTurnsForTurn(t.turnId), e.pendingTurns -= 1;
        }(e, s)), !0);
      }
      function h(e, t, r, n) {
        const s = e.turns.get(t);
        return void 0 === s || "running" !== s.state ? g(e, t, r, n) : m(e, t, r, n);
      }
      function f(e, t, r) {
        "running" !== t?.state || t.cancelled || (t.goalPauseInterruption = {
          beforeOutcome: r,
          resumeGoalAfterTurn: !1
        }, h(e, t.turnId, "goal paused", {
          initiatedBy: i.TQ.USER_STOP
        }));
      }
      function g(e, t, r, n) {
        const s = e.hostedTaskTurnAborts.get(t);
        return void 0 !== s && (s(r, n), e.interactionRegistry.cancelTurn(t, r), !0);
      }
      function y(e, t, r, n) {
        const s = e.turns.get(t);
        return void 0 !== s && "queued" === s.state && m(e, t, r, n);
      }
      function w(e, t) {
        let r = 0;
        for (const n of [...e.turns.keys()]) y(e, n, t, {
          initiatedBy: i.TQ.HOST
        }) && (r += 1);
        return r;
      }
      function v(e, t, r) {
        let n = 0;
        for (const s of [...e.turns.keys()]) m(e, s, t, r) && (n += 1);
        for (const s of [...e.hostedTaskTurnAborts.keys()]) g(e, s, t, r) && (n += 1);
        return n;
      }
      function _(e, t) {
        return v(e, t, {
          immediate: !0,
          initiatedBy: i.TQ.HOST
        });
      }
      function b(e, t, r) {
        return v(e, t, r);
      }
      function S(e) {
        for (const t of e.hostedTaskTurnCompleters.values()) t();
        e.hostedTaskTurnCompleters.clear();
      }
      function k(e, t) {
        const r = e.turns.get(t);
        void 0 === r || "queued" !== r.state || r.cancelled || E(e, t, !0);
      }
      function I(e) {
        const {
          ctx: t,
          request: r,
          session: s,
          turnId: o,
          modelDetails: i,
          runOptions: a,
          onSessionUpdated: l,
          onTurnFinished: u,
          insertAtHead: d
        } = e;
        s.pendingTurns += 1;
        const [p, m] = t.withDetached().withCancel(),
          h = p.withName(`agent_host.${r.sessionId}.${o}`),
          f = {
            turnId: o,
            clientInstanceId: r.clientInstanceId?.trim() || void 0,
            cancelTurn: e => {
              h.signal.aborted || m(e);
            },
            conversationActionManager: new n.h(),
            cancelled: !1,
            cancelEventEmitted: !1,
            state: "queued",
            queuedAction: r.action
          };
        (0, c.aK)(f, e => {
          s.interactionListener.sendUpdate(t, e);
        }), s.turns.set(o, f), E(s, o, !0 === d), T.set(f, {
          ctx: t,
          request: r,
          session: s,
          turnId: o,
          modelDetails: i,
          runOptions: a,
          onSessionUpdated: l,
          onTurnFinished: u,
          ...(void 0 === e.beginSteerHandoff ? {} : {
            beginSteerHandoff: e.beginSteerHandoff
          }),
          namedTurnCtx: h,
          turnEntry: f
        }), l(s), x(s);
      }
      function x(e) {
        if (e.deleted || e.hostedTaskTurnCompleters.size > 0) return;
        const {
            runningTurnId: t,
            queuedTurnIds: r
          } = u(e),
          n = r[0];
        if (void 0 !== t || void 0 === n) return;
        const s = e.turns.get(n),
          d = void 0 === s ? void 0 : T.get(s);
        void 0 !== d && function (e) {
          const {
              ctx: t,
              request: r,
              session: n,
              turnId: s,
              modelDetails: u,
              runOptions: d,
              onSessionUpdated: m,
              onTurnFinished: h,
              namedTurnCtx: f,
              turnEntry: g
            } = e,
            y = e.beginSteerHandoff ?? c.pr;
          T.delete(g);
          const w = async () => {
              await y(g);
              const s = (0, c.K1)(g);
              if (!n.deleted && !0 !== n.disposing) for (const o of s.reverse()) {
                const s = crypto.randomUUID();
                I({
                  ctx: t,
                  request: {
                    sessionId: r.sessionId,
                    action: o,
                    requestContextDecoration: r.requestContextDecoration,
                    clientInstanceId: g.clientInstanceId
                  },
                  session: n,
                  turnId: s,
                  modelDetails: u,
                  runOptions: d,
                  onSessionUpdated: m,
                  ...(void 0 === h ? {} : {
                    onTurnFinished: h
                  }),
                  ...(void 0 === e.beginSteerHandoff ? {} : {
                    beginSteerHandoff: e.beginSteerHandoff
                  }),
                  insertAtHead: !0
                });
              }
            },
            v = e => {
              g.cancelEventEmitted || (n.events.appendTurnCancelled(s, e, g.cancelledBy), g.cancelEventEmitted = !0);
            };
          C(n, s), g.state = "running", m(n);
          let _ = i.jz.INTERRUPTED;
          const b = n.turnChain.catch(() => {}).then(async () => {
            if (g.cancelled || n.deleted) return await g.goalPauseInterruption?.beforeOutcome, void v(g.cancelledReason);
            let e = !1;
            try {
              if (await (0, o.uj)(f.withName("agent_host.turn"), async (t, o) => {
                o.setAttribute("agent_host.session_id", r.sessionId), o.setAttribute("agent_host.turn_id", s);
                const i = n.beginBlobReadSummary(t);
                try {
                  void 0 !== r.baseHistory && (await n.rebase(i.ctx, r.baseHistory)), n.events.appendTurnStarted(s), e = !0, "backgroundTaskCompletionAction" === r.action?.action.case && n.events.markBackgroundTaskCompletionsWoken(r.action.action.value.completions), n.interactionListener.setUpdateInterceptor(e => (0, c.sK)(g, e)), await n.run({
                    ctx: i.ctx,
                    action: r.action,
                    modelDetails: u,
                    turnId: s,
                    clientInstanceId: g.clientInstanceId,
                    runOptions: d,
                    conversationActionManager: g.conversationActionManager,
                    requestContextDecoration: r.requestContextDecoration
                  });
                } finally {
                  i.finish();
                }
              }), await w(), await g.goalPauseInterruption?.beforeOutcome, p(g, f)) return void v(g.cancelledReason ?? (f.signal.aborted ? "cancelled" : void 0));
              n.events.appendTurnCompleted(s), _ = i.jz.COMPLETED;
            } catch (t) {
              if (await w(), await g.goalPauseInterruption?.beforeOutcome, p(g, f)) return void v(g.cancelledReason ?? (0, a.g)(t));
              e || n.events.appendTurnStarted(s), _ = n.events.appendTurnSettledByError(s, t), _ === i.jz.FAILED && l.error(f, "Agent host turn failed", t, {
                sessionId: r.sessionId,
                turnId: s
              });
            }
          }).finally(() => {
            n.finishTurnLifecycle(s), g.state = "finished", void 0 !== g.hardCancelTimer && clearTimeout(g.hardCancelTimer), g.conversationActionManager.dispose(), n.interactionListener.setUpdateInterceptor(void 0), n.turns.delete(s), n.backgroundWorkRegistry.forgetWakeupTurnsForTurn(s), n.pendingTurns -= 1, m(n), h?.(n, _, _ === i.jz.INTERRUPTED ? g.cancelledBy : void 0, g.goalPauseInterruption), x(n);
          });
          n.turnChain = b, b.catch(() => {});
        }(d);
      }
      function E(e, t, r) {
        const n = e.queuedRunOrder,
          s = n.indexOf(t);
        s >= 0 && n.splice(s, 1), r ? n.unshift(t) : n.push(t);
      }
      function C(e, t) {
        const r = e.queuedRunOrder.indexOf(t);
        r >= 0 && e.queuedRunOrder.splice(r, 1);
      }
      const T = new WeakMap();
    },
    19209(e, t, r) {
      "use strict";

      r.d(t, {
        K1: () => l,
        aK: () => a,
        kr: () => m,
        n$: () => i,
        pr: () => d,
        sK: () => u,
        xL: () => p
      });
      var n = r(2798),
        s = r(69584);
      const o = new WeakMap();
      function i(e) {
        return "injectContextAction" === e.action.case;
      }
      function a(e, t) {
        o.set(e, {
          injectionLedger: new n.y(e.turnId),
          actionManagerAcceptedIds: new Set(),
          hostOwnedSteers: new Map(),
          hostDeliveredIds: new Set(),
          sendInteractionUpdate: t,
          inFlightHandoff: Promise.resolve()
        }), function (e) {
          const t = e.conversationActionManager,
            r = t.run.bind(t);
          t.run = (t, n) => r(t, {
            write: async t => {
              if (await n.write(t), "injectContextAction" !== t.action.case) return;
              const r = t.action.value.injectionId;
              "" !== r && c(e)?.actionManagerAcceptedIds.add(r);
            }
          });
        }(e);
      }
      function c(e) {
        return o.get(e);
      }
      function l(e) {
        const t = c(e);
        if (void 0 === t) return [];
        const r = [];
        for (const e of t.injectionLedger.retagQueuedUserInjectionsToNextTurn()) {
          const n = t.hostOwnedSteers.get(e);
          void 0 === n ? t.actionManagerAcceptedIds.has(e) || t.sendInteractionUpdate(new s.Uq({
            message: {
              case: "contextInjectionState",
              value: {
                injectionId: e,
                state: {
                  state: {
                    case: "queuedForNextTurn",
                    value: {}
                  }
                }
              }
            }
          })) : t.hostDeliveredIds.has(e) || r.push(n);
        }
        return t.hostOwnedSteers.clear(), t.injectionLedger.endRun(), r;
      }
      function u(e, t) {
        if ("contextInjectionState" !== t.message.case) return !1;
        const {
            injectionId: r,
            state: n
          } = t.message.value,
          s = c(e);
        return !(void 0 === s || !s.hostOwnedSteers.has(r)) && ("delivered" === n?.state.case ? (s.hostDeliveredIds.add(r), !1) : "queuedForNextTurn" === n?.state.case && (s.hostDeliveredIds.delete(r), !0));
      }
      async function d(e) {
        e.conversationActionManager.close(), await async function (e) {
          const t = c(e);
          void 0 !== t && (await t.inFlightHandoff);
        }(e);
      }
      function p(e, t, r = "client") {
        const n = function (e, t, r = "client") {
          if (!i(t)) return {
            kind: "enqueue",
            action: t
          };
          const n = t.action.value;
          if ("systemContext" === n.payload.case) return {
            kind: "rejected",
            reason: "producer_not_allowlisted"
          };
          if ("userContext" !== n.payload.case || void 0 === n.payload.value.userMessage) return {
            kind: "rejected",
            reason: "invalid_payload"
          };
          const o = (a = t, l = n.payload.value.userMessage, u = n.payload.value.requestContext, new s.QFf({
            triggeringAuthId: a.triggeringAuthId,
            triggeringUserInfo: a.triggeringUserInfo,
            action: {
              case: "userMessageAction",
              value: new s.Vtf({
                userMessage: l,
                requestContext: u
              })
            }
          }));
          var a, l, u;
          if ("" === n.injectionId) return {
            kind: "enqueue",
            action: o
          };
          if (e.awaitingInputCount > 0) return {
            kind: "enqueue",
            action: o
          };
          const d = function (e, t) {
            const r = e.turns.get(t);
            return "running" !== r?.state || r.cancelled ? void 0 : r;
          }(e, n.expectedRunId);
          if (void 0 === d) return {
            kind: "enqueue",
            action: o
          };
          const p = c(d);
          if (void 0 === p) return {
            kind: "enqueue",
            action: o
          };
          const m = p.injectionLedger.admit({
            injectionId: n.injectionId,
            expectedRunId: n.expectedRunId,
            source: "user",
            payload: t
          });
          if ("duplicate" === m.kind) return {
            kind: "duplicate",
            turnId: d.turnId
          };
          if ("rejected" === m.kind) return "run_mismatch" === m.reason || "empty_injection_id" === m.reason ? {
            kind: "enqueue",
            action: o
          } : {
            kind: "rejected",
            reason: m.reason
          };
          if ("queued_for_next_turn" === m.kind) return {
            kind: "enqueue",
            action: o
          };
          "host" === r && p.hostOwnedSteers.set(n.injectionId, o);
          return function (e, t) {
            const r = c(e);
            if (void 0 === r) return;
            const n = e.conversationActionManager.submitConversationAction(t).catch(() => {});
            r.inFlightHandoff = Promise.all([r.inFlightHandoff, n]).then(() => {});
          }(d, t), {
            kind: "steered",
            turnId: d.turnId
          };
        }(e, t, r);
        return "steered" === n.kind || "duplicate" === n.kind ? {
          kind: "steer",
          turnId: n.turnId
        } : "rejected" === n.kind ? {
          kind: "reject",
          reason: n.reason
        } : n;
      }
      function m(e) {
        for (const t of e.turns.values()) if ("running" === t.state && !t.cancelled) return t.turnId;
      }
    }