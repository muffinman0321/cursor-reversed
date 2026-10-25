function XY_(e, t) {
  return rpp(e, t, d8o || 2e3, 400);
}
function ipp(e, t) {
  const n = u8o;
  if (e.length <= n) return e;
  const i = spp(e, t);
  return i + ZY_(e, t, i) <= n ? e.slice(0, n) : rpp(e, t, n, 60);
}
function rpp(e, t, n, i) {
  if (e.length <= n) return e;
  const r = spp(e, t);
  let s = Math.max(0, r - i);
  if (s > 0) {
    const o = e.lastIndexOf(" ", s);
    o >= s - 30 && (s = o + 1);
  }
  return s + n > e.length && (s = Math.max(0, e.length - n)), e.slice(s, s + n);
}
function spp(e, t) {
  const n = e.toLowerCase(),
    i = [...t].sort((r, s) => {
      const o = Number(/\d/.test(s)) - Number(/\d/.test(r));
      return o !== 0 ? o : s.length - r.length;
    });
  for (const r of i) {
    const s = opp(n, r);
    if (s >= 0) return s;
  }
  return 0;
}
function ZY_(e, t, n) {
  const i = e.toLowerCase();
  for (const r of t) if (opp(i, r) === n) return r.length;
  return 0;
}
function opp(e, t) {
  const n = e.indexOf(t);
  if (n >= 0) return n;
  const i = tpp(t);
  return i === t ? -1 : e.indexOf(i);
}
function fhr(e, t, n) {
  const i = e[t + n];
  if (i === void 0 || i.callKey !== e[t]?.callKey) return;
  const r = QY_(i.text, ehr);
  return r.length === 0 ? void 0 : r;
}
function QY_(e, t) {
  return e.length <= t ? e : e.slice(0, t);
}
function JY_(e, t, n, i) {
  if (e === null || t === null) return nX_(n, i);
  const r = app(eX_(e.date, t.date)),
    s = e.weekday.charAt(0).toUpperCase() + e.weekday.slice(1),
    o = e.month.charAt(0).toUpperCase() + e.month.slice(1);
  return `${r}, ${s}, ${o} ${e.day}`;
}
function eX_(e, t) {
  const n = i => {
    const [r, s, o] = i.split("-").map(Number);
    return Date.UTC(r ?? 0, (s ?? 1) - 1, o ?? 1);
  };
  return Math.round((n(t) - n(e)) / J8o);
}
function app(e) {
  return e <= 0 ? "earlier today" : e === 1 ? "yesterday" : e < 7 ? `${e} days ago` : e < 14 ? "last week" : "earlier";
}
function tX_(e) {
  const t = new Intl.DateTimeFormat("en-US", {
    timeZone: e,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return n => {
    if (n === void 0 || !Number.isFinite(n)) return null;
    try {
      const i = t.formatToParts(new Date(n)),
        r = l => i.find(u => u.type === l)?.value ?? "",
        s = Number(r("day")),
        o = r("year");
      if (!Number.isFinite(s) || r("weekday").length === 0) return null;
      const a = r("month").toLowerCase(),
        c = Q8o.indexOf(a) + 1;
      return c <= 0 || o.length !== 4 ? null : {
        date: `${o}-${String(c).padStart(2, "0")}-${String(s).padStart(2, "0")}`,
        weekday: r("weekday").toLowerCase(),
        month: a,
        day: s
      };
    } catch {
      return null;
    }
  };
}
function nX_(e, t) {
  return e === void 0 || !Number.isFinite(e) ? "earlier" : app(Math.floor((t - e) / J8o));
}
var cpp,
  lpp,
  upp,
  dpp,
  Z8o,
  hpp,
  ppp,
  Q8o,
  J8o,
  e7o,
  t7o,
  mpp,
  gpp = W({
    "conversation-search.ts"() {
      "use strict";

      I(), Pz(), mhr(), cpp = "this-chat", lpp = new Set(["a", "an", "the", "of", "to", "for", "in", "on", "at", "is", "was", "what", "when", "who", "did", "do", "we", "i", "you", "our", "my", "me", "that", "just", "about", "sent", "earlier", "before"]), upp = /last (?:voice )?call|on our last call|when we spoke|on the phone|earlier call|prior call/i, dpp = new Set(["last", "call", "calls", "voice", "conversation", "conversations", "topic", "topics", "phone", "spoke"]), Z8o = new Set(["today", "tonight", "tomorrow", "yesterday"]), hpp = /our last voice call|nothing in the record is stamped|i'll check that now|i have no record of/i, ppp = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]), Q8o = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], J8o = 864e5, e7o = new Set(["year", "years", "date", "dates", "history", "event", "events", "discussion", "thing", "things"]), t7o = /^\d{4}-\d{2}-\d{2}$/, mpp = 9466848e5;
    }
  }),
  fpp,
  n7o = W({
    "tool-runner.ts"() {
      "use strict";

      I(), fZt(), fpp = class {
        tools;
        constructor(e) {
          this.tools = e;
        }
        async callTool(e) {
          const t = this.tools.find(r => r.name === e.name);
          if (t === void 0) return {
            kind: "unknown_tool",
            output: {
              error: ust.unknownTool(e.name)
            }
          };
          const n = t.definition.input.safeParse(e.input);
          if (!n.success) return {
            kind: "invalid_input",
            output: {
              error: n.error.issues.find(s => s.code === "custom")?.message ?? t.definition.invalidInputError
            }
          };
          const i = await t.execute(n.data, {
            agentId: e.agentId,
            callId: e.callId,
            line: e.line
          });
          return {
            kind: "served",
            output: t.definition.output.parse(i)
          };
        }
      };
    }
  }),
  SZt,
  kZt = W({
    "tool.ts"() {
      "use strict";

      I(), SZt = class {
        definition;
        constructor(e) {
          this.definition = e;
        }
        get name() {
          return this.definition.name;
        }
      };
    }
  }),
  vpp,
  _pp,
  i7o,
  r7o = W({
    "end-the-call.ts"() {
      "use strict";

      I(), Jit(), pst(), Pz(), kZt(), vpp = eI({}), _pp = eI({
        hangUp: vye(!0)
      }), i7o = class EZm extends SZt {
        static definition = {
          name: Npe,
          descriptor: O2e.descriptor(Npe),
          input: vpp,
          output: _pp,
          invalidInputError: `invalid arguments for ${Npe}`
        };
        constructor() {
          super(EZm.definition);
        }
        execute() {
          return Promise.resolve({
            hangUp: !0
          });
        }
      };
    }
  }),
  bpp,
  ypp,
  Spp,
  kpp,
  wpp = W({
    "search-conversations.ts"() {
      "use strict";

      I(), Jit(), pst(), Pz(), kZt(), bpp = `${oQ} needs a query: a few words naming the fact you want`, ypp = eI({
        query: l_().check(eLe(), bUh(e => e.length > 0, {
          message: bpp
        })),
        scope: vL(ETt(h8o)),
        id: vL(l_().check(eLe())),
        from: vL(l_().check(eLe())),
        to: vL(l_().check(eLe())),
        if_missing: ETt(p8o)
      }), Spp = eI({
        hits: ZNe(eI({
          id: l_().check(poe(1)),
          where: l_(),
          when: l_(),
          writer: ETt(["you", "them"]),
          quote: l_().check(tZ(u8o)),
          text: vL(l_().check(tZ(d8o))),
          before: vL(l_().check(tZ(ehr))),
          after: vL(l_().check(tZ(ehr)))
        })).check(tZ(_7n)),
        more: UKt()
      }), kpp = class $Ua extends SZt {
        static definition = {
          name: oQ,
          descriptor: O2e.descriptor(oQ),
          input: ypp,
          output: Spp,
          invalidInputError: `invalid arguments for ${oQ}`
        };
        static defaultScope = "everything";
        search;
        constructor(t) {
          super($Ua.definition), this.search = t;
        }
        async execute(t, n) {
          const i = a => a !== void 0 && a.length > 0 ? a : void 0,
            r = i(t.id),
            s = i(t.from),
            o = i(t.to);
          return await this.search({
            query: t.query,
            scope: t.scope ?? $Ua.defaultScope,
            ...(r === void 0 ? {} : {
              id: r
            }),
            ...(s === void 0 ? {} : {
              from: s
            }),
            ...(o === void 0 ? {} : {
              to: o
            })
          }, n);
        }
      };
    }
  }),
  Cpp,
  Tpp,
  vhr,
  _hr = W({
    "send-task.ts"() {
      "use strict";

      I(), Jit(), dst(), pst(), Pz(), fZt(), kZt(), Cpp = eI({
        request: t2_(isr(), ZN_((e, t) => {
          const n = c8o.parse(e);
          return n.kind === "rejected" ? (t.issues.push({
            code: "custom",
            message: n.error,
            input: e
          }), K8i) : n.request;
        }))
      }), Tpp = SNo("relay", [eI({
        relay: vye("accepted")
      }), eI({
        relay: vye("refused"),
        spoken: l_()
      }), eI({
        relay: vye("unreachable"),
        spoken: l_(),
        errorClass: l_(),
        failureCode: vL(l_())
      })]), vhr = class HUa extends SZt {
        static definition = {
          name: xS,
          descriptor: O2e.descriptor(xS),
          input: Cpp,
          output: Tpp,
          invalidInputError: Qdr
        };
        relay;
        constructor(t) {
          super(HUa.definition), this.relay = t;
        }
        async execute({
          request: t
        }, {
          agentId: n,
          callId: i
        }) {
          return HUa.outputOf(await this.relay({
            agentId: n,
            callId: i,
            request: t
          }));
        }
        static outputOf(t) {
          switch (t.kind) {
            case "accepted":
              return {
                relay: "accepted"
              };
            case "refused":
              return {
                relay: "refused",
                spoken: cdp.reply(t.refusal)
              };
            case "unreachable":
              return {
                relay: "unreachable",
                spoken: s8o,
                errorClass: t.errorClass,
                ...(t.failureCode === void 0 ? {} : {
                  failureCode: t.failureCode
                })
              };
          }
        }
      };
    }
  }),
  Epp,
  Ipp,
  bhr,
  s7o = W({
    "stay-silent.ts"() {
      "use strict";

      I(), Jit(), pst(), ohr(), Pz(), kZt(), Epp = eI({}), Ipp = SNo("plan", [eI({
        plan: vye("silent")
      }), eI({
        plan: vye("spoken"),
        error: l_()
      })]), bhr = class IZm extends SZt {
        constructor(t = T7n) {
          super(IZm.definition), this.refusals = t;
        }
        static definition = {
          name: hj,
          descriptor: O2e.descriptor(hj),
          input: Epp,
          output: Ipp,
          invalidInputError: `invalid arguments for ${hj}`
        };
        execute(t, {
          line: n
        }) {
          const i = Aae.staySilentPlan({
            theyJustTalked: n.theyJustTalked,
            newsOwed: n.newsOwed,
            receiptOwed: n.receiptOwed,
            alreadySpokeThisTurn: n.alreadySpokeThisTurn
          }, this.refusals);
          return Promise.resolve(i.kind === "silent" ? {
            plan: "silent"
          } : {
            plan: "spoken",
            error: i.error
          });
        }
      };
    }
  });
function iX_(e) {
  switch (e.outcome) {
    case "failed":
      return "failed";
    case "dropped":
      return "disconnected";
    case "ended":
      return e.reason === "far_end" ? "disconnected" : e.reason === "window_closed" ? "reset" : "hung_up";
  }
}
function rX_(e, t) {
  e.finish(iX_(t), t.fault, {
    reason: t.reason,
    ...(t.mintedMs === void 0 ? {} : {
      minted_ms: t.mintedMs
    }),
    caller_turns: t.callerTurns,
    tool_calls: t.toolCalls,
    send_tasks: t.sendTasks,
    wire_errors: t.wireErrors,
    interruptions: t.interruptions,
    reconnects: t.reconnects
  });
}
var xpp,
  App,
  sX_ = W({
    "call-report.ts"() {
      "use strict";

      I(), _Zt(), Pz(), xpp = {
        minting: "mint",
        holding: "agent",
        opening: "line_error"
      }, App = class {
        constructor(e) {
          this.clock = e;
        }
        stage = "minting";
        mintStartedAtMs;
        mintedAtMs;
        sendTasks = 0;
        toolCalls = 0;
        wireErrors = 0;
        reconnects = 0;
        interruptions = 0;
        mintStarted() {
          this.mintStartedAtMs = this.clock.now();
        }
        minted() {
          this.mintedAtMs = this.clock.now();
        }
        interrupted() {
          this.interruptions += 1;
        }
        toolCall(e) {
          this.toolCalls += 1, e === xS && (this.sendTasks += 1);
        }
        wireError() {
          this.wireErrors += 1;
        }
        reconnected() {
          this.reconnects += 1;
        }
        report(e, t) {
          const n = this.mintedAtMs === void 0 || this.mintStartedAtMs === void 0 ? void 0 : this.mintedAtMs - this.mintStartedAtMs,
            i = {
              ...(n === void 0 ? {} : {
                mintedMs: n
              }),
              callerTurns: e.turns.filter(s => s.speaker === "user").length,
              sendTasks: this.sendTasks,
              toolCalls: this.toolCalls,
              wireErrors: this.wireErrors,
              interruptions: this.interruptions,
              reconnects: this.reconnects
            },
            r = e.connectedAtMs === void 0 ? "failed" : "dropped";
          switch (t.kind) {
            case "hung_up":
              return {
                ...i,
                outcome: "ended",
                reason: t.by
              };
            case "thrown":
              return {
                ...i,
                ...(t.fault !== null && {
                  fault: t.fault
                }),
                outcome: r,
                reason: xpp[this.stage]
              };
            case "closed":
              {
                const {
                    close: s
                  } = t,
                  o = P8o(s);
                if (o === "microphone") return {
                  ...i,
                  outcome: r,
                  reason: "microphone"
                };
                if (o === "ended" && e.connectedAtMs !== void 0) return {
                  ...i,
                  outcome: "ended",
                  reason: "far_end"
                };
                const a = {
                    ...lhp(s),
                    ...(s.detail && {
                      detail: s.detail
                    })
                  },
                  c = a.close === "1006" || a.close === "heartbeat" ? "line_error" : r === "failed" ? "line_refused" : "far_end";
                return {
                  ...i,
                  fault: s.protocolFault === void 0 ? a : {
                    kind: "protocol",
                    ...s.protocolFault
                  },
                  outcome: r,
                  reason: c
                };
              }
          }
        }
      };
    }
  }),
  Rpp,
  oX_ = W({
    "errands.ts"() {
      "use strict";

      I(), Rpp = class {
        sent = [];
        record(e, t) {
          const n = {
            request: e,
            watched: t,
            resolved: !1,
            told: !1,
            landed: [],
            parkRefusalSaid: !1,
            dropped: !1
          };
          return t && this.sent.push(n), n;
        }
        owed() {
          return this.sent.findLast(e => !e.resolved);
        }
        earlierOpen(e) {
          const t = this.sent.findIndex(n => n === e);
          return t < 0 ? void 0 : this.sent.slice(0, t).findLast(n => !n.resolved);
        }
        untoldLines() {
          for (let e = this.sent.length - 1; e >= 0; e--) {
            const t = this.sent[e];
            if (t === void 0 || t.told || !t.resolved) continue;
            const n = t.landed.map(i => i.trim()).filter(i => i !== "");
            if (n.length > 0) return n;
          }
        }
        openErrand(e) {
          const t = e.trim(),
            n = this.sent.filter(i => !i.told && i.request.trim() === t);
          if (n.length !== 0) return n.some(i => !i.resolved) ? {
            stands: "under way"
          } : {
            stands: "about to be said",
            landed: n.at(-1)?.landed ?? []
          };
        }
        resultsWereSaid() {
          for (const e of this.sent) e.resolved && (e.told = !0);
        }
        parkRefusedARepeat(e) {
          const t = e.trim();
          for (const n of this.sent) !n.resolved && n.request.trim() === t && (n.parkRefusalSaid = !0);
        }
        parkedAgain() {
          for (const e of this.sent) e.parkRefusalSaid = !1;
        }
        neverSent(e) {
          const t = this.filed(e);
          t !== void 0 && (t.resolved = !0, t.told = !0, t.dropped = !0);
        }
        handedOver(e, t) {
          const n = this.filed(e);
          n !== void 0 && (n.landed = [...n.landed, ...t]);
        }
        resolve(e, t, n = !1) {
          const i = this.filed(e);
          i !== void 0 && (i.resolved = !0, i.landed = [...i.landed, ...t], i.told ||= n);
        }
        filed(e) {
          return this.sent.find(t => t === e);
        }
      };
    }
  });
function aX_(e) {
  return (e ?? 0) * 1e3;
}
var Mpp,
  cX_ = W({
    "idle-hang-up.ts"() {
      "use strict";

      I(), Mpp = class {
        constructor(e, t, n, i) {
          this.clock = e, this.ms = t, this.workPending = n, this.hangUp = i;
        }
        cancel;
        deadlineMs = 0;
        leftMs;
        disposed = !1;
        restart() {
          if (this.leftMs !== void 0) {
            this.leftMs = this.ms;
            return;
          }
          this.arm(this.ms);
        }
        pause() {
          this.leftMs !== void 0 || this.cancel === void 0 || (this.leftMs = Math.max(0, this.deadlineMs - this.clock.now()), this.cancel(), this.cancel = void 0);
        }
        resume() {
          const e = this.leftMs;
          e !== void 0 && (this.leftMs = void 0, this.arm(e));
        }
        dispose() {
          this.disposed = !0, this.cancel?.(), this.cancel = void 0;
        }
        arm(e) {
          this.cancel?.(), this.cancel = void 0, !(this.disposed || this.ms <= 0) && (this.deadlineMs = this.clock.now() + e, this.cancel = this.clock.setTimer(() => {
            this.cancel = void 0, this.workPending() ? this.restart() : this.hangUp();
          }, e));
        }
      };
    }
  });
function lX_(e) {
  return e?.kind === "no-reply" || e?.kind === "unreadable";
}
var Dpp = W({
  "ports.ts"() {
    "use strict";

    I();
  }
});
function wZt(e, t, n) {
  e.sendToolResult({
    callId: t.callId,
    output: JSON.stringify({
      error: n
    })
  });
}
function Ppp(e, t, n) {
  const i = JSON.stringify(n.output);
  if (t.alreadySpoke === !0) {
    e.sendToolResult({
      callId: t.callId,
      output: i,
      speak: !1
    });
    return;
  }
  e.sendToolResult(n.instructions === void 0 ? {
    callId: t.callId,
    output: i
  } : {
    callId: t.callId,
    output: i,
    instructions: n.instructions
  });
}
var o7o = W({
    "tool-results.ts"() {
      "use strict";

      I();
    }
  }),
  Lpp,
  uX_ = W({
    "landed-work.ts"() {
      "use strict";

      I(), Dpp(), o7o(), Lpp = class {
        constructor(e, t, n) {
          this.call = e, this.lines = t, this.log = n;
        }
        receiptOwedValue = !1;
        newsOwed = !1;
        heldWork = [];
        toldFromResponse;
        emptyAskUsed = !1;
        finalsApplied = new Set();
        get receiptOwed() {
          return this.receiptOwedValue;
        }
        expectReceipt(e, t) {
          e === this.call.line && (this.receiptOwedValue ||= t.alreadySpoke !== !0);
        }
        sendReceipt(e, t, n) {
          e === this.call.line && (this.expectReceipt(e, t), Ppp(e, t, n));
        }
        refuseTheReceipt(e, t, n) {
          wZt(e, t, n), this.releaseTheReceiptHold();
        }
        receiptNotComing() {
          this.releaseTheReceiptHold();
        }
        settled({
          landed: e,
          closing: t,
          answers: n
        }) {
          const i = t === void 0 ? [] : this.closingLines(t),
            s = {
              "its-turn": e === void 0 ? i : [e, ...i],
              "the-closing": i,
              "a-whole-turn-closing": lX_(t) ? i : []
            };
          for (const {
            errand: o,
            says: a,
            turnStillRuns: c = !1
          } of n) {
            const l = s[a];
            if (c) {
              this.call.errands.handedOver(o, l);
              continue;
            }
            const u = l.length === 0 && (a === "a-whole-turn-closing" || o.landed.length > 0 && !this.newsOwed && this.nothingHandedOverWaits());
            this.call.errands.resolve(o, l, u);
          }
          e !== void 0 && this.publish(e), t?.kind === "never-started" ? this.sayNow(i) : this.publish(i);
        }
        relayFailed(e, t) {
          return e.resolved ? (this.releaseTheReceiptHold(), !1) : (this.call.errands.resolve(e, [t]), this.sayNow(t), !0);
        }
        sayNow(e) {
          this.releaseTheReceiptHold(), this.publish(e);
        }
        publish(e) {
          this.hand({
            texts: typeof e == "string" ? [e] : e,
            pause: !1
          });
        }
        publishPause() {
          this.hand({
            texts: [this.lines.pauseLine],
            pause: !0
          });
        }
        callerSpoke() {
          this.releaseTheReceiptHold();
        }
        landedOnTheWire() {
          this.newsOwed = !0;
        }
        toldByTheReplay(e, t) {
          for (const n of t) this.heldWork = this.heldWork.map(i => ({
            ...i,
            texts: i.texts.filter(r => r !== n)
          })).filter(i => i.texts.length > 0), e.retractUnspoken(n);
          this.newsOwed = !0, this.toldFromResponse = e.tellingResponseSerial();
        }
        assistantFinal(e) {
          const t = e.responseSerial === void 0 ? e.itemId : `${e.responseSerial}:${e.itemId}`;
          this.finalsApplied.has(t) || (this.finalsApplied.add(t), this.replyTellsTheResult(e) && (this.call.errands.resultsWereSaid(), this.newsOwed = !1), e.talkedOver !== !0 && this.releaseTheReceiptHold());
        }
        retryEmptyResultAsk(e, t) {
          if (this.call.ended) return;
          const n = this.newsOwed;
          if (this.releaseTheReceiptHold(), !n || this.emptyAskUsed || !t && e !== void 0 && e.trim() !== "") return;
          const i = this.call.errands.untoldLines(),
            r = e?.trim(),
            s = r !== void 0 && r !== "" ? r : i?.[0],
            o = this.call.line;
          if (s === void 0 || s === "" || o === void 0) return;
          const a = i !== void 0 && (r === void 0 || r === "" || r === i[0]) ? i.slice(1).filter(c => c !== s) : [];
          this.emptyAskUsed = !0, o.sendWorkLanded(a.length > 0 ? [s, ...a] : s);
        }
        closingLines(e) {
          const {
            lines: t
          } = this;
          switch (e.kind) {
            case "stopped":
              return e.stillQueued.length > 0 ? [t.stoppedLine, t.stillQueued(e.stillQueued)] : [t.stoppedLine];
            case "error":
              return [t.errorLine];
            case "unreadable":
              return [t.unreadableLine];
            case "no-reply":
              return [t.noReplyLine];
            case "never-started":
              return [t.agentUnreachableAnswer];
          }
        }
        holdForTheNextLine(e) {
          this.heldWork.unshift(...e.map(t => ({
            texts: t,
            pause: t[0] === this.lines.pauseLine
          })));
        }
        lineOpened() {
          this.toldFromResponse = void 0, this.finalsApplied.clear(), (this.receiptOwedValue || this.heldWork.length > 0) && this.releaseTheReceiptHold();
        }
        hand(e) {
          if (this.call.ended) return;
          const t = e.texts.filter(s => s.length > 0);
          if (t.length === 0) return;
          e.pause || this.dropStalePause();
          const n = this.call.line;
          if (this.receiptOwedValue || n === void 0) {
            this.heldWork.push({
              texts: t,
              pause: e.pause
            });
            return;
          }
          const i = n.sendWorkLanded(t);
          if (i === void 0) return;
          const r = t.reduce((s, o) => s + o.length, 0);
          this.log.info(i === "async-update" ? `sent async_update.add work_landed (${r} chars). Whether the server accepts the frame is unproven until it answers.` : `sent seeded-tool-pair work_landed (${r} chars).`);
        }
        releaseTheReceiptHold() {
          this.receiptOwedValue = !1, this.dropStalePause();
          for (const e of this.heldWork.splice(0)) this.hand(e);
        }
        replyTellsTheResult(e) {
          return e.talkedOver !== !0 && e.heard !== !1 && this.newsOwed && this.nothingHandedOverWaits() && (this.toldFromResponse === void 0 || e.responseSerial === void 0 || e.responseSerial >= this.toldFromResponse);
        }
        get waitsForTheLine() {
          return !this.nothingHandedOverWaits();
        }
        nothingHandedOverWaits() {
          return this.heldWork.length === 0 && this.call.line?.handedOverWorkIsWaiting() !== !0;
        }
        dropStalePause() {
          this.call.held?.isParked() !== !0 && this.dropHeldPause();
        }
        dropHeldPause() {
          this.heldWork = this.heldWork.filter(e => !e.pause), this.call.line?.retractUnspoken(this.lines.pauseLine);
        }
      };
    }
  }),
  Npp,
  Opp,
  Fpp,
  dX_ = W({
    "record-writer.ts"() {
      "use strict";

      I(), Qup(), Npp = 300, Opp = 1e3, Fpp = class {
        constructor(e, t) {
          this.recordValue = e, this.args = t;
        }
        unwrittenChunks = new Set();
        connectionFiled = !1;
        finished = !1;
        cancelWrite;
        cancelHeartbeat;
        get record() {
          return this.recordValue;
        }
        update(e) {
          this.recordValue = {
            ...this.recordValue,
            ...e
          };
        }
        setTurns(e, t) {
          this.finished || (this.unwrittenChunks.add(xK_(t)), this.update({
            turns: e
          }), this.writeSoon());
        }
        writeSoon() {
          !this.finished && this.cancelWrite === void 0 && (this.cancelWrite = this.args.clock.setTimer(() => {
            this.cancelWrite = void 0, this.stamp();
          }, Npp));
        }
        stamp() {
          this.finished || (this.fillAnchor(), this.update({
            lastHeardAtMs: this.args.clock.now()
          }), this.store(), this.cancelHeartbeat?.(), this.cancelHeartbeat = this.args.clock.setTimer(() => {
            this.cancelHeartbeat = void 0, this.stamp();
          }, JUo));
        }
        fillAnchor() {
          this.recordValue = this.args.anchor(this.recordValue);
        }
        finish() {
          this.finished = !0, this.cancelWrite?.(), this.cancelWrite = void 0, this.cancelHeartbeat?.(), this.cancelHeartbeat = void 0;
          const {
              agentId: e,
              callId: t,
              connectedAtMs: n
            } = this.recordValue,
            i = this.recordValue.endedAtMs ?? this.args.clock.now();
          if (n === void 0 || i - n < Opp) {
            this.args.records.remove({
              agentId: e,
              callId: t
            });
            return;
          }
          this.update({
            endedAtMs: i
          }), this.store();
        }
        store() {
          const e = this.recordValue.connectedAtMs !== void 0 && !this.connectionFiled;
          this.args.records.write(this.recordValue, {
            chunks: this.unwrittenChunks,
            evictOlder: e
          }), this.unwrittenChunks.clear(), this.connectionFiled ||= e;
        }
      };
    }
  }),
  Bpp,
  hX_ = W({
    "send-task.ts"() {
      "use strict";

      I(), _hr(), S7n(), dst(), fZt(), k7n(), o7o(), Bpp = class {
        constructor(e, t) {
          this.call = e, this.ports = t;
        }
        handOver(e, t) {
          const n = this.call,
            i = c8o.fromToolArguments(t.arguments);
          if (i.kind === "rejected") {
            wZt(e, t, i.error);
            return;
          }
          const r = n.held;
          if (r === void 0 || r.isGone()) {
            wZt(e, t, this.ports.lines.agentNotLoaded);
            return;
          }
          const s = n.errands.openErrand(i.request);
          if (s?.stands === "about to be said") {
            this.answerOpenErrand(e, t, s);
            return;
          }
          if (r.sendWouldAbortAPark()) {
            s !== void 0 && n.errands.parkRefusedARepeat(i.request), this.answerParked(e, t);
            return;
          }
          if (s !== void 0) {
            this.answerOpenErrand(e, t, s);
            return;
          }
          const o = r.whenSubmittable();
          if (o !== void 0) {
            this.submitOnceLoaded(r, o, e, t, i.request);
            return;
          }
          this.submit(r, e, t, i.request);
        }
        async submitOnceLoaded(e, t, n, i, r) {
          const s = this.call,
            o = this.record(r);
          try {
            await t;
          } catch (a) {
            this.ports.log.error("agent did not load before its submit", a), s.errands.neverSent(o), s.ended || wZt(n, i, this.ports.lines.agentDidNotLoad);
            return;
          }
          if (s.ended) {
            s.errands.neverSent(o);
            return;
          }
          if (e.isGone()) {
            s.errands.neverSent(o), wZt(n, i, this.ports.lines.agentNotLoaded);
            return;
          }
          if (e.sendWouldAbortAPark()) {
            s.errands.neverSent(o), this.answerParked(n, i, !o.parkRefusalSaid);
            return;
          }
          this.submit(e, n, i, r, o);
        }
        record(e) {
          const t = this.call.feed,
            n = this.call.errands.record(e, t !== void 0);
          return t?.errandRecorded(n), n;
        }
        submit(e, t, n, i, r) {
          const s = this.call;
          s.work.expectReceipt(t, n);
          const o = r ?? this.record(i),
            a = s.errands.earlierOpen(o),
            c = a === void 0 ? s.feed?.busyWith() : {
              kind: "earlier-request",
              request: a.request
            },
            l = o.watched && e.submitTakesTheQueueSetting(),
            u = e.relay(o, l).catch(h => (this.ports.log.error("send_task submit failed", h), {
              kind: "unreachable",
              errorClass: y7n(h)
            }));
          l || this.answerUnderWay(t, n, c), u.then(h => {
            if (!s.ended) {
              if (h.kind === "parked") {
                this.relayFoundAPark(t, n, o, l);
                return;
              }
              if (h.kind !== "accepted") {
                h.kind === "unreachable" && s.relayUnreachable(h);
                const {
                  spoken: p
                } = vhr.outputOf(h);
                if (l) {
                  s.errands.neverSent(o), s.work.refuseTheReceipt(t, n, p);
                  return;
                }
                s.work.relayFailed(o, p) && s.feed?.errandResolvedByTheController();
                return;
              }
              if (!l) {
                s.feed?.errandAccepted(o, h.handover);
                return;
              }
              if (h.handover === void 0) {
                this.answerUnderWay(t, n, void 0);
                return;
              }
              s.work.sendReceipt(t, n, {
                output: {
                  receipt: this.ports.lines.runningJobHandover[h.handover]
                }
              }), s.feed?.errandAccepted(o, h.handover);
            }
          });
        }
        relayFoundAPark(e, t, n, i) {
          const r = this.call,
            s = n.resolved,
            o = !s && !n.parkRefusalSaid;
          if (!s && (i || !o) && r.errands.neverSent(n), i) {
            this.answerParked(e, t, o), r.work.receiptNotComing();
            return;
          }
          if (r.feed?.askRefused(), !o) {
            r.work.receiptNotComing();
            return;
          }
          r.work.dropHeldPause(), r.work.relayFailed(n, this.ports.lines.parkedRefusal), r.feed?.errandResolvedByTheController();
        }
        answerParked(e, t, n = !0) {
          this.call.feed?.askRefused();
          const {
            parkedRefusal: i
          } = this.ports.lines;
          e.sendToolResult({
            callId: t.callId,
            output: JSON.stringify({
              relay: "refused",
              spoken: i
            }),
            speak: !1
          }), n && (this.call.work.dropHeldPause(), this.call.work.publish(i));
        }
        answerOpenErrand(e, t, n) {
          const i = n.stands === "about to be said",
            r = n.stands === "about to be said" ? n.landed : [];
          if (r.length > 0) {
            e.sendToolResult({
              callId: t.callId,
              output: JSON.stringify(vZt.progressNote({
                kind: "outcome",
                texts: r,
                atMs: this.ports.clock.now()
              })),
              ...(t.alreadySpoke === !0 ? {
                speak: !1
              } : {
                landed: r
              })
            }), t.alreadySpoke !== !0 && this.call.work.toldByTheReplay(e, r);
            return;
          }
          const {
            receipts: s,
            staySilentRefusals: o
          } = this.ports.lines;
          Ppp(e, t, i ? {
            output: ust.aboutToBeSaid(),
            instructions: o.newsOwed
          } : s.underWay);
        }
        answerUnderWay(e, t, n) {
          const {
            receipts: i,
            queuedBehind: r
          } = this.ports.lines;
          this.call.work.sendReceipt(e, t, n === void 0 ? i.underWay : {
            ...i.queued,
            output: ust.queuedBehindCurrentWork(r(n))
          });
        }
      };
    }
  });
function pX_(e) {
  try {
    return JSON.parse(e);
  } catch {
    return {};
  }
}
function mX_(e) {
  return e.map(({
    id: t,
    writer: n,
    text: i
  }) => ({
    id: t,
    writer: n,
    text: i
  }));
}