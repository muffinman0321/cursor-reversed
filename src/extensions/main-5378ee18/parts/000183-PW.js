function PW(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestQuery":
            return {
              case: "webSearchRequestQuery",
              value: tq(e.value, t, r)
            };
          case "askQuestionInteractionQuery":
            return {
              case: "askQuestionInteractionQuery",
              value: FW(e.value, t, r)
            };
          case "switchModeRequestQuery":
            return {
              case: "switchModeRequestQuery",
              value: YB(e.value, t, r)
            };
          case "createPlanRequestQuery":
            return {
              case: "createPlanRequestQuery",
              value: WS(e.value, t, r)
            };
          case "setupVmEnvironmentArgs":
            return {
              case: "setupVmEnvironmentArgs",
              value: KL(e.value, t, r)
            };
          case "webFetchRequestQuery":
            return {
              case: "webFetchRequestQuery",
              value: M$(e.value, t, r)
            };
          case "prManagementRequestQuery":
            return {
              case: "prManagementRequestQuery",
              value: EM(e.value, t, r)
            };
          case "mcpAuthRequestQuery":
            return {
              case: "mcpAuthRequestQuery",
              value: (n = e.value, new We.uL({
                args: void 0 !== n.args ? CC(n.args) : void 0
              }))
            };
          case "generateImageRequestQuery":
            return {
              case: "generateImageRequestQuery",
              value: qk(e.value, t, r)
            };
          case "replaceEnvArgs":
            return {
              case: "replaceEnvArgs",
              value: hO(e.value, t, r)
            };
          case "connectScmRequestQuery":
            return {
              case: "connectScmRequestQuery",
              value: fw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
        var n;
      }
      function MW(e, t) {
        return {
          _privacyMode: t,
          id: e.id,
          result: RW(e.result, t)
        };
      }
      function RW(e, t) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: rq(e.value, t)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: LW(e.value, t)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: VB(e.value, t)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: GS(e.value, t)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: ZL(e.value, t)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: R$(e.value, t)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: cM(e.value, t)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: qC(e.value, t)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: jk(e.value, t)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: vO(e.value, t)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: gw(e.value, t)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function OW(e, t, r) {
        return new X.Y5({
          id: e.id,
          result: DW(e.result, t, r)
        });
      }
      function DW(e, t, r) {
        if (!e || void 0 === e.case) return {
          case: void 0,
          value: void 0
        };
        switch (e.case) {
          case "webSearchRequestResponse":
            return {
              case: "webSearchRequestResponse",
              value: oq(e.value, t, r)
            };
          case "askQuestionInteractionResponse":
            return {
              case: "askQuestionInteractionResponse",
              value: UW(e.value, t, r)
            };
          case "switchModeRequestResponse":
            return {
              case: "switchModeRequestResponse",
              value: ZB(e.value, t, r)
            };
          case "createPlanRequestResponse":
            return {
              case: "createPlanRequestResponse",
              value: YS(e.value, t, r)
            };
          case "setupVmEnvironmentResult":
            return {
              case: "setupVmEnvironmentResult",
              value: QL(e.value, t, r)
            };
          case "webFetchRequestResponse":
            return {
              case: "webFetchRequestResponse",
              value: D$(e.value, t, r)
            };
          case "prManagementResult":
            return {
              case: "prManagementResult",
              value: dM(e.value, t, r)
            };
          case "mcpAuthRequestResponse":
            return {
              case: "mcpAuthRequestResponse",
              value: JC(e.value, t, r)
            };
          case "generateImageRequestResponse":
            return {
              case: "generateImageRequestResponse",
              value: zk(e.value, t, r)
            };
          case "replaceEnvResult":
            return {
              case: "replaceEnvResult",
              value: bO(e.value, t, r)
            };
          case "connectScmRequestResponse":
            return {
              case: "connectScmRequestResponse",
              value: vw(e.value, t, r)
            };
          default:
            return {
              case: void 0,
              value: void 0
            };
        }
      }
      function NW(e, t) {
        return {
          _privacyMode: t,
          args: void 0 !== e.args ? Sg(e.args, t) : void 0,
          toolCallId: e.toolCallId
        };
      }
      function FW(e, t, r) {
        return new X.qZY({
          args: void 0 !== e.args ? xg(e.args, t, r) : void 0,
          toolCallId: e.toolCallId
        });
      }
      function LW(e, t) {
        return {
          _privacyMode: t,
          result: void 0 !== e.result ? Tg(e.result, t) : void 0
        };
      }
      function UW(e, t, r) {
        return new X.zT({
          result: void 0 !== e.result ? Cg(e.result, t, r) : void 0
        });
      }
      new Set(["interactionUpdate", "execServerMessage", "execServerControlMessage", "conversationCheckpointUpdate", "kvServerMessage", "interactionQuery"]);
      function BW(e, t) {
        return {
          async sendUpdate(r, n) {
            await e.sendUpdate(r, wW(n, t));
          },
          async query(r, n) {
            const o = await e.query(r, function (e, t) {
              return {
                _privacyMode: t,
                id: e.id,
                query: AW(e.query, t)
              };
            }(n, t));
            return OW(o, Zt.UNSAFE_ALWAYS_ALLOWED);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
      function $W(e, t) {
        return {
          async sendUpdate(t, r) {
            await e.sendUpdate(t, _W(r, Zt.UNSAFE_ALWAYS_ALLOWED));
          },
          async query(r, n) {
            var o, s, i;
            return MW(await e.query(r, (o = n, s = Zt.UNSAFE_ALWAYS_ALLOWED, new X.Pd7({
              id: o.id,
              query: PW(o.query, s, i)
            }))), t);
          },
          enqueuePostTurnEndedWork: e.enqueuePostTurnEndedWork ? t => e.enqueuePostTurnEndedWork(t) : void 0,
          flushPostTurnEndedWork: e.flushPostTurnEndedWork ? t => e.flushPostTurnEndedWork(t) : void 0
        };
      }
      (0, dt.h)("RemoteConversationActionManager");
      Error;
      function qW(e) {
        return "object" == typeof e && null !== e && "intentional" in e && !0 === e.intentional;
      }
      class jW {
        async pop(e) {}
        async peek(e) {}
      }
      Error;
      const JW = {
        '"': '"',
        "\\": "\\",
        "/": "/",
        b: "\b",
        f: "\f",
        n: "\n",
        r: "\r",
        t: "\t"
      };
      class zW {
        constructor() {
          this.inString = !1, this.inEscape = !1;
        }
        push(e) {
          let t = "";
          for (const r of e) if (this.inString) {
            if (void 0 === this.unicodeHex) this.inEscape ? (this.inEscape = !1, "u" === r ? this.unicodeHex = "" : t += JW[r] ?? r) : "\\" === r ? this.inEscape = !0 : '"' === r ? (this.inString = !1, t += "\n") : t += r;else if (this.unicodeHex += r, 4 === this.unicodeHex.length) {
              const e = Number.parseInt(this.unicodeHex, 16);
              Number.isNaN(e) || (t += String.fromCharCode(e)), this.unicodeHex = void 0;
            }
          } else '"' === r && (this.inString = !0);
          return t;
        }
      }
      function HW(e) {
        if (!e) return !1;
        const t = e.toLowerCase();
        return t.includes("cursor-big") || t.includes("dsv3") || t.includes("kimi2p5-uninitialized") || t.includes("kimi-k2p5-rl-") || t.includes("kimi-k2p5-agent-") || t.includes("titanium-0318") || t.includes("composer") || t.includes("genericbase");
      }
      const WW = ["<｜tool▁calls▁begin｜>", "<｜tool▁calls▁end｜>", "<｜tool▁call▁begin｜>", "<｜tool▁call▁end｜>", "<｜tool▁outputs▁begin｜>", "<｜tool▁outputs▁end｜>", "<｜tool▁output▁begin｜>", "<｜tool▁output▁end｜>", "<｜tool▁sep｜>", "<|redacted_tool_calls_begin|>", "<|redacted_tool_calls_end|>", "<|redacted_tool_call_begin|>", "<|redacted_tool_call_end|>", "<|redacted_tool_outputs_begin|>", "<|redacted_tool_outputs_end|>", "<|redacted_tool_output_begin|>", "<|redacted_tool_output_end|>", "<|redacted_tool_sep|>"];
      var GW = r(13843);
      function YW(e) {
        if ("object" != typeof e || null === e) return !1;
        const t = e.event;
        return "backgrounded" === t?.case;
      }
      function VW(e) {
        if ("object" != typeof e || null === e) return;
        const t = e.path;
        return "string" == typeof t && t.length > 0 ? t : void 0;
      }
      class KW {
        cacheCarriersForExecId(e, t) {
          const r = this.carriersByExecId.get(e);
          if (!(void 0 !== r && r.length > 0 && 0 === t.length)) for (this.carriersByExecId.has(e) && this.carriersByExecId.delete(e), this.carriersByExecId.set(e, t); this.carriersByExecId.size > KW.CARRIERS_BY_EXEC_ID_MAX;) {
            const e = this.carriersByExecId.keys().next().value;
            if (void 0 === e) break;
            this.carriersByExecId.delete(e);
          }
        }
        constructor(e, t, r, n) {
          this.inner = e, this.wake = r, this.carriersByExecId = new Map(), this.inFlightByExecId = new Map(), this.resolveDrain = "function" == typeof t ? t : e => t, this.skipPathWriteDrain = n?.skipPathWriteDrain, this.onWakeWrittenPath = n?.onWakeWrittenPath, this.forceWrittenPathBeforeDrain = n?.forceWrittenPathBeforeDrain, this.writeBarrierTimeoutMs = n?.writeBarrierTimeoutMs ?? 2e3, this.resolveWriteBarrierTimeoutMs = n?.resolveWriteBarrierTimeoutMs, this.onWriteBarrier = n?.onWriteBarrier;
        }
        resolveTimeoutMs() {
          if (void 0 !== this.resolveWriteBarrierTimeoutMs) try {
            const e = this.resolveWriteBarrierTimeoutMs();
            if ("number" == typeof e && Number.isFinite(e)) return e;
          } catch {}
          return this.writeBarrierTimeoutMs;
        }
        get(e) {
          return this.wrapImpl(e.symbol, this.inner.get(e));
        }
        *entries() {
          for (const [e, t] of this.inner.entries()) yield [e, this.wrapImpl(e.symbol, t)];
        }
        wrapImpl(e, t) {
          if (!function (e) {
            return "object" == typeof e && null !== e && "execute" in e && "function" == typeof e.execute;
          }(t)) return t;
          const r = function (e) {
              return e === GW.Lnu.symbol || e === GW.RpG.symbol || e === GW.ohZ.symbol || e === GW.PiX.symbol ? {
                kind: "path"
              } : e === GW.qkk.symbol || e === GW.wve.symbol || e === GW.OkD.symbol || e === GW.TZ.symbol ? {
                kind: "exposed"
              } : void 0;
            }(e),
            n = this.resolveDrain,
            o = this.wake,
            s = this.skipPathWriteDrain,
            i = this.forceWrittenPathBeforeDrain,
            a = () => this.resolveTimeoutMs(),
            l = this.onWriteBarrier,
            c = this.onWakeWrittenPath,
            u = (e, t) => {
              if (void 0 !== r && void 0 !== o) try {
                if ("path" === r.kind) {
                  const r = VW(e);
                  void 0 !== r && (o.wakeForWrittenPath(r), c?.(r, t));
                } else o.wakeExposedMounts();
              } catch {}
            },
            d = this.cacheCarriersForExecId.bind(this),
            p = this.carriersByExecId,
            h = this.inFlightByExecId,
            m = async (e, t) => {
              const r = t?.hookContextCollector;
              if (void 0 === r) return [];
              if (!1 === t?.deliverAgentStoreConflictNotices) return [];
              const o = void 0 !== t?.execId && t.execId.length > 0 ? t.execId : void 0;
              if (void 0 !== o) {
                const e = p.get(o);
                if (void 0 !== e) return e.length > 0 && r.push(...e), e;
                const t = h.get(o);
                if (void 0 !== t) {
                  const e = await t;
                  return e.length > 0 && r.push(...e), e;
                }
              }
              const s = async t => {
                const r = n(e);
                let s = [];
                try {
                  const e = await r.peek();
                  if (s = e.eventIds, e.carriers.length > 0) return t.push(...e.carriers), r.ack(e.eventIds), void 0 !== o && d(o, e.carriers), e.carriers;
                  s.length > 0 && r.ack(s);
                  const n = [];
                  return void 0 !== o && d(o, n), n;
                } catch {
                  return s.length > 0 && r.release(s), [];
                }
              };
              if (void 0 === o) return await s(r);
              const i = s(r);
              h.set(o, i);
              try {
                return await i;
              } finally {
                h.get(o) === i && h.delete(o);
              }
            };
          return new Proxy(t, {
            get: (t, n, o) => "execute" !== n ? Reflect.get(t, n, o) : (n, o, c) => {
              const d = t.execute.call(t, n, o, c);
              return "object" == typeof (p = d) && null !== p && Symbol.asyncIterator in p && "function" == typeof p[Symbol.asyncIterator] ? async function* () {
                let t = !1,
                  r = !1,
                  s = !1;
                try {
                  for await (const r of d) if (e === GW.wve.symbol && YW(r)) {
                    if (!t) {
                      u(o, n);
                      const e = await m(n, c);
                      t = !0, e.length > 0 && (yield new $.FI({
                        event: {
                          case: "hookContext",
                          value: new $.Ng({
                            hookAdditionalContexts: [...e]
                          })
                        }
                      }));
                    }
                    yield r;
                  } else yield r;
                  s = !0;
                } catch (e) {
                  throw r = !0, e;
                } finally {
                  u(o, n), t || r || !s || (await m(n, c));
                }
              }() : function (e) {
                return "object" == typeof e && null !== e && "then" in e && "function" == typeof e.then;
              }(d) ? (async () => {
                try {
                  const t = await d;
                  u(o, n);
                  return e === GW.Lnu.symbol && !0 === s?.() && !0 === c?.enableAgentStoreConflictNotices || (await async function (e, t, r, n) {
                    const o = e => {
                      try {
                        n.onWriteBarrier?.(e);
                      } catch {}
                    };
                    if (void 0 === e || "path" !== r?.kind) return;
                    const s = VW(t);
                    if (void 0 === s) return;
                    if (!(n.timeoutMs > 0)) return void o({
                      durationMs: 0,
                      outcome: "skipped"
                    });
                    const i = Date.now(),
                      a = e(s).then(e => e, () => "error"),
                      l = await Promise.race([a, (0, au.cb)(n.timeoutMs).then(() => "timeout")]);
                    "not_store_path" !== l && o({
                      durationMs: Date.now() - i,
                      outcome: l
                    });
                  }(i, o, r, {
                    timeoutMs: a(),
                    onWriteBarrier: l
                  }), await m(n, c)), t;
                } catch (e) {
                  throw u(o, n), e;
                }
              })() : (u(o, n), d);
              var p;
            }
          });
        }
      }
      KW.CARRIERS_BY_EXEC_ID_MAX = 32;
      var ZW = r(51455);
      Error;
      !function (e) {
        let t;
      }(p.execFileSync);
      function XW(e) {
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
      new Map();
      _n.constants.O_NOFOLLOW;
      new Set(["write_conflict", "create_conflict", "truncate_conflict_failed", "conflict_fallback_failed", "quota_exceeded", "gap"]);
      new Set(["write_conflict", "create_conflict", "truncate_conflict_failed", "conflict_fallback_failed", "quota_exceeded"]);
      Math.max(1, Math.floor(8192));
      require("node:stream/promises");
      var QW = r(307);
      Error;
      Error;
      const eG = "Agent note: Do not suggest workarounds to the blocked tool.";
      r(643);
      var tG = r(19950);
      const rG = "agent-tools",
        nG = 51380224;
      async function oG({
        contentItems: e,
        thresholdBytes: t,
        write: r
      }) {
        const n = e.filter(e => "text" === e.content.case && void 0 === e.content.value.outputLocation).map(e => "text" === e.content.case ? e.content.value.text : "").join("\n\n");
        if (t <= 0 || Buffer.byteLength(n, "utf8") <= t) return e;
        const o = await r(n);
        if (void 0 === o) return;
        const s = [];
        let i = !1;
        for (const t of e) {
          "text" === t.content.case && void 0 === t.content.value.outputLocation ? i || (s.push(new VC._Z({
            content: {
              case: "text",
              value: new VC.zN({
                text: "",
                outputLocation: o
              })
            }
          })), i = !0) : s.push(t);
        }
        return s;
      }
      async function sG(e, t, {
        content: r,
        projectDir: n,
        osPlatform: o,
        toolCallId: s,
        maxSize: i
      }) {
        const a = function (e, t) {
            const r = Buffer.from(e, "utf8");
            if (r.byteLength <= t) return e;
            const n = r.subarray(0, t).toString("utf8");
            return n.endsWith("�") ? n.slice(0, -1) : n;
          }(r, Math.min(i ?? nG, nG)),
          l = ("win32" === o ? xn.win32.join : xn.posix.join)(n, rG, `${(0, Ah.randomUUID)()}.txt`),
          c = a.split("\n").length,
          u = Buffer.byteLength(a, "utf8"),
          d = await t.execute(e, new tG.hY({
            path: l,
            fileText: a,
            toolCallId: s
          }));
        switch (d.result.case) {
          case "success":
            return new Uf.pV({
              filePath: d.result.value.path,
              sizeBytes: BigInt(u),
              lineCount: BigInt(c)
            });
          case "permissionDenied":
          case "noSpace":
          case "error":
          case "rejected":
          case void 0:
            return;
          default:
            {
              const e = d.result;
              throw new Error(`Unhandled write result case: ${e}`);
            }
        }
      }
      function iG(e, t) {
        return `${t?.leadText ?? "Content"} written to file: ${e.filePath}\nSize: ${function (e) {
          const t = Number(e);
          return t >= 1024 ? `${(t / 1024).toFixed(1)} KB` : `${t} bytes`;
        }(e.sizeBytes)}, ${e.lineCount} lines`;
      }
      var aG = r(16698);
      new aG.AsyncLocalStorage();
      function lG(e, t) {
        void 0 !== e && t.length > 0 && e.push(...t);
      }
      class cG extends Error {
        constructor(e) {
          super(`Hook additional_context for ${e.hookEventName} is ${e.actualLength} chars (max ${e.maxLength}).`), this.name = "HookAdditionalContextTooLargeError", this.hookEventName = e.hookEventName, this.actualLength = e.actualLength, this.maxLength = e.maxLength;
        }
      }
      Object.fromEntries(Array.from(QW.Qu).map(e => {
        if (!function (e) {
          return e === QW._E.sessionStart || e === QW._E.beforeSubmitPrompt || e === QW._E.preToolUse || e === QW._E.postToolUse || e === QW._E.postToolUseFailure;
        }(e)) throw new Error(`HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT lists ${e} but HookStepAdditionalContextEventName does not include it. Extend the Extract<> union in spec.ts.`);
        return [e, {
          hookEventName: e
        }];
      }));
      function uG({
        hookEventName: e,
        additionalContext: t
      }) {
        const r = function (e) {
          const t = e?.trim();
          return void 0 !== t && t.length > 0 ? t : void 0;
        }(t);
        if (void 0 === r) return [];
        if (r.length > 1e4) throw new cG({
          hookEventName: e,
          actualLength: r.length,
          maxLength: 1e4
        });
        return [new HE.C({
          hookEventName: e,
          content: r
        })];
      }
      function dG(e, t) {
        const r = e?.trim();
        if (!r) return;
        if (r.length > 1e4) return void t?.(r.length, 1e4);
        return `<system_reminder>\n${(0, QW.Mw)(r)}\n</system_reminder>`;
      }
      function pG(e) {
        const t = e.trim();
        if (0 !== t.length) return `<system_reminder>\n${(0, QW.Mw)(t)}\n</system_reminder>`;
      }
      function hG(e, t, r) {
        const n = function (e) {
          return e.map(e => e.content.trim()).filter(e => e.length > 0);
        }(r).flatMap(e => {
          const t = pG(e);
          return void 0 === t ? [] : [t];
        });
        for (const r of n) e.push(r), t.push({
          type: "text",
          text: r
        });
      }
      (0, dt.h)("generic-hooks");
      (0, dt.h)("hooks-exec:mcp");
      var mG = r(88623);
      const fG = "Workspace Disconnected",
        gG = "AgentExecStreamStartTimeoutError";
      function yG(e) {
        if (e instanceof Error && e.message.includes("signal is aborted without reason")) {
          const t = new $Y();
          return _G(t, e), t;
        }
        if (function (e) {
          if (e instanceof Error && ("ExecBackendUnavailableError" === e.name || "ControlledExecDisposedError" === e.name || e.name === gG)) return !0;
          if (wG(e)) return !0;
          if (function (e) {
            if (!(e instanceof Mh)) return !1;
            for (const t of e.findDetails(R.vj)) if (t.error === R.yM.EXTENSION_HOST_TIMEOUT) return !0;
            return !1;
          }(e)) return !0;
          if (function (e) {
            return SG(e).some(e => e.toLowerCase().includes("agent stream start timeout"));
          }(e)) return !0;
          const t = SG(e).map(e => e.toLowerCase());
          return t.some(e => e.includes("mainthreadcursor disposed") || e.includes("agent execution timed out") || e.includes("extension host is not running or is unresponsive") || e.includes("controlledexecdisposederror"));
        }(e)) {
          const t = new FY(cY.EXEC_BACKEND_UNAVAILABLE, {
            clientVisibleErrorMessage: "The execution backend is unavailable. The extension host may have disconnected or stopped responding.",
            modelVisibleErrorMessage: "Execution backend unavailable. Do not retry tool calls — the execution environment is down. Inform the user and stop.",
            error: "Execution backend unavailable"
          });
          return _G(t, e), t;
        }
        if (function (e) {
          return SG(e).some(e => {
            const t = e.toLowerCase();
            return t.includes("reason=pod_migrating") || t.includes("pod_migrating:");
          });
        }(e)) return new jY("The execution environment is moving to another machine (reason=pod_migrating); it will be back in a few minutes.", {
          cause: e,
          code: "ENVIRONMENT_MIGRATING"
        });
        if (function (e) {
          return SG(e).some(e => e.toLowerCase().includes("object not found: pod"));
        }(e) || function (e) {
          return SG(e).some(e => e.toLowerCase().includes("exec-daemon is unreachable"));
        }(e) || function (e) {
          return SG(e).some(e => e.toLowerCase().includes("bridge transport is closed"));
        }(e) || function (e) {
          return SG(e).some(e => e.toLowerCase().includes("execution environment has become unreachable"));
        }(e)) {
          return new jY("The execution environment has become unreachable.", {
            cause: e
          });
        }
        const t = kG(e);
        if (void 0 === t) return e;
        let r, n;
        switch (t) {
          case Ih.DeadlineExceeded:
            r = "Tool failed; this may be temporary. Try again.", n = cY.OTHER_ERROR;
            break;
          case Ih.ResourceExhausted:
            !function (e) {
              if (e instanceof Mh && e.findDetails(R.vj).some(e => e.error === R.yM.RESOURCE_EXHAUSTED)) return !0;
              const t = SG(e).map(e => e.toLowerCase());
              if (0 === t.length) return !1;
              return t.some(e => e.includes("resource exhausted") || e.includes("high load") || e.includes("rate limit") || e.includes("rate-limited") || e.includes("too many requests") || e.includes("overloaded") || e.includes("overload") || e.includes("econnreset"));
            }(e) ? (r = "Tool failed; this may be temporary. Try again.", n = cY.OTHER_ERROR) : (r = "Service is currently rate limited. This may be temporary; try again.", n = cY.PROVIDER_ERROR);
            break;
          case Ih.Unavailable:
            r = "Service temporarily unavailable. This may be temporary; try again.", n = cY.OTHER_ERROR;
            break;
          case Ih.NotFound:
            r = function (e) {
              return SG(e).some(e => e.toLowerCase().includes(vG));
            }(e) ? "That agent is archived, so it cannot take a message." : "Requested resource was not found. Check model selection and access.", n = cY.OTHER_ERROR;
            break;
          case Ih.Canceled:
          case Ih.Aborted:
            r = "Aborted", n = cY.ABORTED;
            break;
          default:
            r = "Tool failed; this may be temporary. Try again.", n = cY.OTHER_ERROR;
        }
        const o = new FY(n, {
          clientVisibleErrorMessage: r,
          modelVisibleErrorMessage: r,
          error: r
        });
        return _G(o, e), o;
      }
      const vG = "background composer is archived";
      function wG(e) {
        return e instanceof Error && e.name === gG;
      }
      function bG(e) {
        return !!wG(e) || e instanceof Mh && e.code === Ih.DeadlineExceeded && e.findDetails(R.vj).some(e => e.error === R.yM.EXTENSION_HOST_TIMEOUT && e.details?.title === fG);
      }
      function _G(e, t) {
        e.cause = t;
      }
      function SG(e) {
        const t = [],
          r = [e],
          n = new Set();
        for (; r.length > 0;) {
          const e = r.shift();
          if (void 0 !== e && !n.has(e)) {
            if (n.add(e), e instanceof Error) {
              t.push(e.message);
              const n = e.cause;
              void 0 !== n && r.push(n);
            }
            if (e instanceof Mh) {
              const r = e.rawMessage;
              "string" == typeof r && t.push(r);
              for (const r of e.findDetails(R.vj)) "string" == typeof r.details?.title && t.push(r.details.title), "string" == typeof r.details?.detail && t.push(r.details.detail);
            }
          }
        }
        return t.filter(e => e.length > 0);
      }
      const xG = new Map(Array.from(Object.values(Ih).filter(e => "number" == typeof e)).map(e => {
        const t = Ih[e];
        return ["string" == typeof t ? t[0].toLowerCase() + t.substring(1).replace(/[A-Z]/g, e => `_${e.toLowerCase()}`) : String(e), e];
      }));
      function kG(e) {
        if (e instanceof Error) {
          const t = /^\[([a-z_]+)\](?:\s|$)/.exec(e.message);
          if (t) return xG.get(t[1]);
          const r = "string" == typeof e.stack ? /(?:^|\n)\s*ConnectError:\s*\[([a-z_]+)\](?:\s|$)/.exec(e.stack) : null;
          if (r) return xG.get(r[1]);
          const n = SG(e).map(e => e.toLowerCase());
          if (n.some(e => e.includes("user aborted request"))) return Ih.Aborted;
          if (n.some(e => "canceled" === e || e.includes("request canceled") || e.includes("request cancelled"))) return Ih.Canceled;
        }
      }
      var TG = r(70355);
      function EG(e) {
        return e.split("\n").find(e => e.trim().length > 0) ?? "";
      }
      function CG(e) {
        const t = e.replace(/\\/g, "/");
        return t.includes("/.cursor/skills-cursor/") ? "builtin" : t.includes("/.cursor/plugins/") || t.includes("/.claude/plugins/") ? "plugin" : t.includes("/.claude/skills/") ? "claude" : t.includes("/.cursor/skills/") || t.includes("/.agents/skills/") ? "workspace" : "unknown";
      }
      function IG(e, t) {
        return void 0 !== e && e.includes(t);
      }
      const AG = (0, dt.h)("remote-hooks");
      function PG(e, t, r, n, o) {
        try {
          return uG({
            hookEventName: n,
            additionalContext: o
          });
        } catch (o) {
          if (o instanceof cG) return AG.warn(e, `${n} additional_context exceeded max size; dropping carrier`, {
            toolName: t,
            toolCallId: r,
            hookEventName: n,
            actualLength: o.actualLength,
            maxLength: o.maxLength
          }), [];
          throw o;
        }
      }
      const MG = (0, et.v5)("remote_hook.duration_ms", {
          description: "Duration of remote hook execution in milliseconds",
          labelNames: ["hook_type", "outcome"]
        }),
        RG = (0, et.Pu)("remote_hook.count", {
          description: "Count of remote hook executions",
          labelNames: ["hook_type", "outcome"]
        });
      function OG(e, t, r, n) {
        MG.histogram(e, t, {
          hook_type: r,
          outcome: n
        }), RG.increment(e, 1, {
          hook_type: r,
          outcome: n
        });
      }
      function DG(e) {
        if (!(e instanceof Error)) return !1;
        const t = e.message.toLowerCase();
        return t.includes("timed out") || t.includes("timeout");
      }
      function NG(e, t) {
        const r = e.modelId ?? t.modelId,
          n = e.modelParams ?? t.modelParams;
        return {
          ...(void 0 !== r && {
            modelId: r
          }),
          ...(void 0 !== n && n.length > 0 ? {
            modelParams: n.map(e => new ae.SR(e))
          } : {})
        };
      }
      class FG extends Error {
        constructor(e, t) {
          super(e), this.reason = t, this.toolCallAuditOutcome = "denied", this.name = "RemoteHookBlockedError";
        }
      }
      FG.telemetryName = "RemoteHookBlockedError";
      Error;
      function LG(e) {
        return e instanceof NY || e instanceof Error && "TimeoutError" === e.name;
      }
      function UG(e) {
        return JSON.parse(JSON.stringify(e));
      }
      function BG(e, t) {
        const {
          resourceAccessor: r,
          enableExecuteHookExec: n,
          configuredSteps: o
        } = e;
        if (n && IG(o, t)) return r.get(GW.bob);
      }
      function $G(e, t) {
        return {
          conversationId: t.conversationId ?? em(e) ?? t.toolCallId,
          generationId: t.generationId ?? Kh(e) ?? t.toolCallId
        };
      }
      async function qG(e) {
        const t = await jG(e);
        return function (e, t) {
          if ("deny" === t.permission) {
            const r = t.userMessage ? `${e} blocked by preToolUse hook: ${t.userMessage}` : `${e} blocked by preToolUse hook`;
            throw new FG(r, r);
          }
          if ("ask" === t.permission) {
            const e = "The 'ask' permission for preToolUse hooks is not yet implemented. Use 'allow' or 'deny' instead.";
            throw new FG(e, e);
          }
          return t;
        }(e.toolName, t);
      }