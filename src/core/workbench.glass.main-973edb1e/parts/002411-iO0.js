function iO0(t, e) {
  return V6g(t, e, h5l || 2e3, 400);
}
function z6g(t, e) {
  const n = d5l;
  if (t.length <= n) return t;
  const i = K6g(t, e);
  return i + rO0(t, e, i) <= n ? t.slice(0, n) : V6g(t, e, n, 60);
}
function V6g(t, e, n, i) {
  if (t.length <= n) return t;
  const r = K6g(t, e);
  let s = Math.max(0, r - i);
  if (s > 0) {
    const o = t.lastIndexOf(" ", s);
    o >= s - 30 && (s = o + 1);
  }
  return s + n > t.length && (s = Math.max(0, t.length - n)), t.slice(s, s + n);
}
function K6g(t, e) {
  const n = t.toLowerCase(),
    i = [...e].sort((r, s) => {
      const o = Number(/\d/.test(s)) - Number(/\d/.test(r));
      return o !== 0 ? o : s.length - r.length;
    });
  for (const r of i) {
    const s = Y6g(n, r);
    if (s >= 0) return s;
  }
  return 0;
}
function rO0(t, e, n) {
  const i = t.toLowerCase();
  for (const r of e) if (Y6g(i, r) === n) return r.length;
  return 0;
}
function Y6g(t, e) {
  const n = t.indexOf(e);
  if (n >= 0) return n;
  const i = G6g(e);
  return i === e ? -1 : t.indexOf(i);
}
function W0s(t, e, n) {
  const i = t[e + n];
  if (i === void 0 || i.callKey !== t[e]?.callKey) return;
  const r = sO0(i.text, I0s);
  return r.length === 0 ? void 0 : r;
}
function sO0(t, e) {
  return t.length <= e ? t : t.slice(0, e);
}
function oO0(t, e, n, i) {
  if (t === null || e === null) return cO0(n, i);
  const r = X6g(aO0(t.date, e.date)),
    s = t.weekday.charAt(0).toUpperCase() + t.weekday.slice(1),
    o = t.month.charAt(0).toUpperCase() + t.month.slice(1);
  return `${r}, ${s}, ${o} ${t.day}`;
}
function aO0(t, e) {
  const n = i => {
    const [r, s, o] = i.split("-").map(Number);
    return Date.UTC(r ?? 0, (s ?? 1) - 1, o ?? 1);
  };
  return Math.round((n(e) - n(t)) / eFl);
}
function X6g(t) {
  return t <= 0 ? "earlier today" : t === 1 ? "yesterday" : t < 7 ? `${t} days ago` : t < 14 ? "last week" : "earlier";
}
function lO0(t) {
  const e = new Intl.DateTimeFormat("en-US", {
    timeZone: t,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  return n => {
    if (n === void 0 || !Number.isFinite(n)) return null;
    try {
      const i = e.formatToParts(new Date(n)),
        r = c => i.find(u => u.type === c)?.value ?? "",
        s = Number(r("day")),
        o = r("year");
      if (!Number.isFinite(s) || r("weekday").length === 0) return null;
      const a = r("month").toLowerCase(),
        l = J5l.indexOf(a) + 1;
      return l <= 0 || o.length !== 4 ? null : {
        date: `${o}-${String(l).padStart(2, "0")}-${String(s).padStart(2, "0")}`,
        weekday: r("weekday").toLowerCase(),
        month: a,
        day: s
      };
    } catch {
      return null;
    }
  };
}
function cO0(t, e) {
  return t === void 0 || !Number.isFinite(t) ? "earlier" : X6g(Math.floor((e - t) / eFl));
}
var Q6g,
  Z6g,
  J6g,
  e5g,
  Z5l,
  t5g,
  n5g,
  J5l,
  eFl,
  tFl,
  nFl,
  i5g,
  r5g = L({
    "conversation-search.ts"() {
      "use strict";

      E(), jie(), $0s(), Q6g = "this-chat", Z6g = new Set(["a", "an", "the", "of", "to", "for", "in", "on", "at", "is", "was", "what", "when", "who", "did", "do", "we", "i", "you", "our", "my", "me", "that", "just", "about", "sent", "earlier", "before"]), J6g = /last (?:voice )?call|on our last call|when we spoke|on the phone|earlier call|prior call/i, e5g = new Set(["last", "call", "calls", "voice", "conversation", "conversations", "topic", "topics", "phone", "spoke"]), Z5l = new Set(["today", "tonight", "tomorrow", "yesterday"]), t5g = /our last voice call|nothing in the record is stamped|i'll check that now|i have no record of/i, n5g = new Set(["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"]), J5l = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"], eFl = 864e5, tFl = new Set(["year", "years", "date", "dates", "history", "event", "events", "discussion", "thing", "things"]), nFl = /^\d{4}-\d{2}-\d{2}$/, i5g = 9466848e5;
    }
  }),
  s5g,
  iFl = L({
    "tool-runner.ts"() {
      "use strict";

      E(), z3n(), s5g = class {
        tools;
        constructor(t) {
          this.tools = t;
        }
        async callTool(t) {
          const e = this.tools.find(r => r.name === t.name);
          if (e === void 0) return {
            kind: "unknown_tool",
            output: {
              error: _At.unknownTool(t.name)
            }
          };
          const n = e.definition.input.safeParse(t.input);
          if (!n.success) return {
            kind: "invalid_input",
            output: {
              error: n.error.issues.find(s => s.code === "custom")?.message ?? e.definition.invalidInputError
            }
          };
          const i = await e.execute(n.data, {
            agentId: t.agentId,
            callId: t.callId,
            line: t.line
          });
          return {
            kind: "served",
            output: e.definition.output.parse(i)
          };
        }
      };
    }
  }),
  Q3n,
  Z3n = L({
    "tool.ts"() {
      "use strict";

      E(), Q3n = class {
        definition;
        constructor(t) {
          this.definition = t;
        }
        get name() {
          return this.definition.name;
        }
      };
    }
  }),
  o5g,
  a5g,
  rFl,
  sFl = L({
    "end-the-call.ts"() {
      "use strict";

      E(), oIt(), SAt(), jie(), Z3n(), o5g = P2({}), a5g = P2({
        hangUp: hMe(!0)
      }), rFl = class Dhy extends Q3n {
        static definition = {
          name: HTe,
          descriptor: aKe.descriptor(HTe),
          input: o5g,
          output: a5g,
          invalidInputError: `invalid arguments for ${HTe}`
        };
        constructor() {
          super(Dhy.definition);
        }
        execute() {
          return Promise.resolve({
            hangUp: !0
          });
        }
      };
    }
  }),
  l5g,
  c5g,
  u5g,
  d5g,
  h5g = L({
    "search-conversations.ts"() {
      "use strict";

      E(), oIt(), SAt(), jie(), Z3n(), l5g = `${Xle} needs a query: a few words naming the fact you want`, c5g = P2({
        query: r1().check(v$e(), GOf(t => t.length > 0, {
          message: l5g
        })),
        scope: o5(yYt(p5l)),
        id: o5(r1().check(v$e())),
        from: o5(r1().check(v$e())),
        to: o5(r1().check(v$e())),
        if_missing: yYt(m5l)
      }), u5g = P2({
        hits: eVe(P2({
          id: r1().check(fve(1)),
          where: r1(),
          when: r1(),
          writer: yYt(["you", "them"]),
          quote: r1().check(jse(d5l)),
          text: o5(r1().check(jse(h5l))),
          before: o5(r1().check(jse(I0s))),
          after: o5(r1().check(jse(I0s)))
        })).check(jse(TLi)),
        more: W2n()
      }), d5g = class Lvu extends Q3n {
        static definition = {
          name: Xle,
          descriptor: aKe.descriptor(Xle),
          input: c5g,
          output: u5g,
          invalidInputError: `invalid arguments for ${Xle}`
        };
        static defaultScope = "everything";
        search;
        constructor(e) {
          super(Lvu.definition), this.search = e;
        }
        async execute(e, n) {
          const i = a => a !== void 0 && a.length > 0 ? a : void 0,
            r = i(e.id),
            s = i(e.from),
            o = i(e.to);
          return await this.search({
            query: e.query,
            scope: e.scope ?? Lvu.defaultScope,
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
  p5g,
  m5g,
  G0s,
  q0s = L({
    "send-task.ts"() {
      "use strict";

      E(), oIt(), bAt(), SAt(), jie(), z3n(), Z3n(), p5g = P2({
        request: _a0(rps(), ma0((t, e) => {
          const n = c5l.parse(t);
          return n.kind === "rejected" ? (e.issues.push({
            code: "custom",
            message: n.error,
            input: t
          }), oSr) : n.request;
        }))
      }), m5g = Cyl("relay", [P2({
        relay: hMe("accepted")
      }), P2({
        relay: hMe("refused"),
        spoken: r1()
      }), P2({
        relay: hMe("unreachable"),
        spoken: r1(),
        errorClass: r1(),
        failureCode: o5(r1())
      })]), G0s = class Ovu extends Q3n {
        static definition = {
          name: rw,
          descriptor: aKe.descriptor(rw),
          input: p5g,
          output: m5g,
          invalidInputError: T0s
        };
        relay;
        constructor(e) {
          super(Ovu.definition), this.relay = e;
        }
        async execute({
          request: e
        }, {
          agentId: n,
          callId: i
        }) {
          return Ovu.outputOf(await this.relay({
            agentId: n,
            callId: i,
            request: e
          }));
        }
        static outputOf(e) {
          switch (e.kind) {
            case "accepted":
              return {
                relay: "accepted"
              };
            case "refused":
              return {
                relay: "refused",
                spoken: QLg.reply(e.refusal)
              };
            case "unreachable":
              return {
                relay: "unreachable",
                spoken: o5l,
                errorClass: e.errorClass,
                ...(e.failureCode === void 0 ? {} : {
                  failureCode: e.failureCode
                })
              };
          }
        }
      };
    }
  }),
  f5g,
  g5g,
  z0s,
  oFl = L({
    "stay-silent.ts"() {
      "use strict";

      E(), oIt(), SAt(), D0s(), jie(), Z3n(), f5g = P2({}), g5g = Cyl("plan", [P2({
        plan: hMe("silent")
      }), P2({
        plan: hMe("spoken"),
        error: r1()
      })]), z0s = class Nhy extends Q3n {
        constructor(e = MLi) {
          super(Nhy.definition), this.refusals = e;
        }
        static definition = {
          name: QJ,
          descriptor: aKe.descriptor(QJ),
          input: f5g,
          output: g5g,
          invalidInputError: `invalid arguments for ${QJ}`
        };
        execute(e, {
          line: n
        }) {
          const i = Cye.staySilentPlan({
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
function uO0(t) {
  switch (t.outcome) {
    case "failed":
      return "failed";
    case "dropped":
      return "disconnected";
    case "ended":
      return t.reason === "far_end" ? "disconnected" : t.reason === "window_closed" ? "reset" : "hung_up";
  }
}
function dO0(t, e) {
  t.finish(uO0(e), e.fault, {
    reason: e.reason,
    ...(e.mintedMs === void 0 ? {} : {
      minted_ms: e.mintedMs
    }),
    caller_turns: e.callerTurns,
    tool_calls: e.toolCalls,
    send_tasks: e.sendTasks,
    wire_errors: e.wireErrors,
    interruptions: e.interruptions,
    reconnects: e.reconnects
  });
}
var v5g,
  _5g,
  hO0 = L({
    "call-report.ts"() {
      "use strict";

      E(), K3n(), jie(), v5g = {
        minting: "mint",
        holding: "agent",
        opening: "line_error"
      }, _5g = class {
        constructor(t) {
          this.clock = t;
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
        toolCall(t) {
          this.toolCalls += 1, t === rw && (this.sendTasks += 1);
        }
        wireError() {
          this.wireErrors += 1;
        }
        reconnected() {
          this.reconnects += 1;
        }
        report(t, e) {
          const n = this.mintedAtMs === void 0 || this.mintStartedAtMs === void 0 ? void 0 : this.mintedAtMs - this.mintStartedAtMs,
            i = {
              ...(n === void 0 ? {} : {
                mintedMs: n
              }),
              callerTurns: t.turns.filter(s => s.speaker === "user").length,
              sendTasks: this.sendTasks,
              toolCalls: this.toolCalls,
              wireErrors: this.wireErrors,
              interruptions: this.interruptions,
              reconnects: this.reconnects
            },
            r = t.connectedAtMs === void 0 ? "failed" : "dropped";
          switch (e.kind) {
            case "hung_up":
              return {
                ...i,
                outcome: "ended",
                reason: e.by
              };
            case "thrown":
              return {
                ...i,
                ...(e.fault !== null && {
                  fault: e.fault
                }),
                outcome: r,
                reason: v5g[this.stage]
              };
            case "closed":
              {
                const {
                    close: s
                  } = e,
                  o = N5l(s);
                if (o === "microphone") return {
                  ...i,
                  outcome: r,
                  reason: "microphone"
                };
                if (o === "ended" && t.connectedAtMs !== void 0) return {
                  ...i,
                  outcome: "ended",
                  reason: "far_end"
                };
                const a = {
                    ...ZOg(s),
                    ...(s.detail && {
                      detail: s.detail
                    })
                  },
                  l = a.close === "1006" || a.close === "heartbeat" ? "line_error" : r === "failed" ? "line_refused" : "far_end";
                return {
                  ...i,
                  fault: s.protocolFault === void 0 ? a : {
                    kind: "protocol",
                    ...s.protocolFault
                  },
                  outcome: r,
                  reason: l
                };
              }
          }
        }
      };
    }
  }),
  b5g,
  pO0 = L({
    "errands.ts"() {
      "use strict";

      E(), b5g = class {
        sent = [];
        record(t, e) {
          const n = {
            request: t,
            watched: e,
            resolved: !1,
            told: !1,
            landed: [],
            parkRefusalSaid: !1,
            dropped: !1
          };
          return e && this.sent.push(n), n;
        }
        owed() {
          return this.sent.findLast(t => !t.resolved);
        }
        earlierOpen(t) {
          const e = this.sent.findIndex(n => n === t);
          return e < 0 ? void 0 : this.sent.slice(0, e).findLast(n => !n.resolved);
        }
        untoldLines() {
          for (let t = this.sent.length - 1; t >= 0; t--) {
            const e = this.sent[t];
            if (e === void 0 || e.told || !e.resolved) continue;
            const n = e.landed.map(i => i.trim()).filter(i => i !== "");
            if (n.length > 0) return n;
          }
        }
        openErrand(t) {
          const e = t.trim(),
            n = this.sent.filter(i => !i.told && i.request.trim() === e);
          if (n.length !== 0) return n.some(i => !i.resolved) ? {
            stands: "under way"
          } : {
            stands: "about to be said",
            landed: n.at(-1)?.landed ?? []
          };
        }
        resultsWereSaid() {
          for (const t of this.sent) t.resolved && (t.told = !0);
        }
        parkRefusedARepeat(t) {
          const e = t.trim();
          for (const n of this.sent) !n.resolved && n.request.trim() === e && (n.parkRefusalSaid = !0);
        }
        parkedAgain() {
          for (const t of this.sent) t.parkRefusalSaid = !1;
        }
        neverSent(t) {
          const e = this.filed(t);
          e !== void 0 && (e.resolved = !0, e.told = !0, e.dropped = !0);
        }
        handedOver(t, e) {
          const n = this.filed(t);
          n !== void 0 && (n.landed = [...n.landed, ...e]);
        }
        resolve(t, e, n = !1) {
          const i = this.filed(t);
          i !== void 0 && (i.resolved = !0, i.landed = [...i.landed, ...e], i.told ||= n);
        }
        filed(t) {
          return this.sent.find(e => e === t);
        }
      };
    }
  });
function mO0(t) {
  return (t ?? 0) * 1e3;
}
var y5g,
  fO0 = L({
    "idle-hang-up.ts"() {
      "use strict";

      E(), y5g = class {
        constructor(t, e, n, i) {
          this.clock = t, this.ms = e, this.workPending = n, this.hangUp = i;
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
          const t = this.leftMs;
          t !== void 0 && (this.leftMs = void 0, this.arm(t));
        }
        dispose() {
          this.disposed = !0, this.cancel?.(), this.cancel = void 0;
        }
        arm(t) {
          this.cancel?.(), this.cancel = void 0, !(this.disposed || this.ms <= 0) && (this.deadlineMs = this.clock.now() + t, this.cancel = this.clock.setTimer(() => {
            this.cancel = void 0, this.workPending() ? this.restart() : this.hangUp();
          }, t));
        }
      };
    }
  });
function gO0(t) {
  return t?.kind === "no-reply" || t?.kind === "unreadable";
}
var S5g = L({
  "ports.ts"() {
    "use strict";

    E();
  }
});
function J3n(t, e, n) {
  t.sendToolResult({
    callId: e.callId,
    output: JSON.stringify({
      error: n
    })
  });
}
function k5g(t, e, n) {
  const i = JSON.stringify(n.output);
  if (e.alreadySpoke === !0) {
    t.sendToolResult({
      callId: e.callId,
      output: i,
      speak: !1
    });
    return;
  }
  t.sendToolResult(n.instructions === void 0 ? {
    callId: e.callId,
    output: i
  } : {
    callId: e.callId,
    output: i,
    instructions: n.instructions
  });
}
var aFl = L({
    "tool-results.ts"() {
      "use strict";

      E();
    }
  }),
  w5g,
  vO0 = L({
    "landed-work.ts"() {
      "use strict";

      E(), S5g(), aFl(), w5g = class {
        constructor(t, e, n) {
          this.call = t, this.lines = e, this.log = n;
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
        expectReceipt(t, e) {
          t === this.call.line && (this.receiptOwedValue ||= e.alreadySpoke !== !0);
        }
        sendReceipt(t, e, n) {
          t === this.call.line && (this.expectReceipt(t, e), k5g(t, e, n));
        }
        refuseTheReceipt(t, e, n) {
          J3n(t, e, n), this.releaseTheReceiptHold();
        }
        receiptNotComing() {
          this.releaseTheReceiptHold();
        }
        settled({
          landed: t,
          closing: e,
          answers: n
        }) {
          const i = e === void 0 ? [] : this.closingLines(e),
            s = {
              "its-turn": t === void 0 ? i : [t, ...i],
              "the-closing": i,
              "a-whole-turn-closing": gO0(e) ? i : []
            };
          for (const {
            errand: o,
            says: a,
            turnStillRuns: l = !1
          } of n) {
            const c = s[a];
            if (l) {
              this.call.errands.handedOver(o, c);
              continue;
            }
            const u = c.length === 0 && (a === "a-whole-turn-closing" || o.landed.length > 0 && !this.newsOwed && this.nothingHandedOverWaits());
            this.call.errands.resolve(o, c, u);
          }
          t !== void 0 && this.publish(t), e?.kind === "never-started" ? this.sayNow(i) : this.publish(i);
        }
        relayFailed(t, e) {
          return t.resolved ? (this.releaseTheReceiptHold(), !1) : (this.call.errands.resolve(t, [e]), this.sayNow(e), !0);
        }
        sayNow(t) {
          this.releaseTheReceiptHold(), this.publish(t);
        }
        publish(t) {
          this.hand({
            texts: typeof t == "string" ? [t] : t,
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
        toldByTheReplay(t, e) {
          for (const n of e) this.heldWork = this.heldWork.map(i => ({
            ...i,
            texts: i.texts.filter(r => r !== n)
          })).filter(i => i.texts.length > 0), t.retractUnspoken(n);
          this.newsOwed = !0, this.toldFromResponse = t.tellingResponseSerial();
        }
        assistantFinal(t) {
          const e = t.responseSerial === void 0 ? t.itemId : `${t.responseSerial}:${t.itemId}`;
          this.finalsApplied.has(e) || (this.finalsApplied.add(e), this.replyTellsTheResult(t) && (this.call.errands.resultsWereSaid(), this.newsOwed = !1), t.talkedOver !== !0 && this.releaseTheReceiptHold());
        }
        retryEmptyResultAsk(t, e) {
          if (this.call.ended) return;
          const n = this.newsOwed;
          if (this.releaseTheReceiptHold(), !n || this.emptyAskUsed || !e && t !== void 0 && t.trim() !== "") return;
          const i = this.call.errands.untoldLines(),
            r = t?.trim(),
            s = r !== void 0 && r !== "" ? r : i?.[0],
            o = this.call.line;
          if (s === void 0 || s === "" || o === void 0) return;
          const a = i !== void 0 && (r === void 0 || r === "" || r === i[0]) ? i.slice(1).filter(l => l !== s) : [];
          this.emptyAskUsed = !0, o.sendWorkLanded(a.length > 0 ? [s, ...a] : s);
        }
        closingLines(t) {
          const {
            lines: e
          } = this;
          switch (t.kind) {
            case "stopped":
              return t.stillQueued.length > 0 ? [e.stoppedLine, e.stillQueued(t.stillQueued)] : [e.stoppedLine];
            case "error":
              return [e.errorLine];
            case "unreadable":
              return [e.unreadableLine];
            case "no-reply":
              return [e.noReplyLine];
            case "never-started":
              return [e.agentUnreachableAnswer];
          }
        }
        holdForTheNextLine(t) {
          this.heldWork.unshift(...t.map(e => ({
            texts: e,
            pause: e[0] === this.lines.pauseLine
          })));
        }
        lineOpened() {
          this.toldFromResponse = void 0, this.finalsApplied.clear(), (this.receiptOwedValue || this.heldWork.length > 0) && this.releaseTheReceiptHold();
        }
        hand(t) {
          if (this.call.ended) return;
          const e = t.texts.filter(s => s.length > 0);
          if (e.length === 0) return;
          t.pause || this.dropStalePause();
          const n = this.call.line;
          if (this.receiptOwedValue || n === void 0) {
            this.heldWork.push({
              texts: e,
              pause: t.pause
            });
            return;
          }
          const i = n.sendWorkLanded(e);
          if (i === void 0) return;
          const r = e.reduce((s, o) => s + o.length, 0);
          this.log.info(i === "async-update" ? `sent async_update.add work_landed (${r} chars). Whether the server accepts the frame is unproven until it answers.` : `sent seeded-tool-pair work_landed (${r} chars).`);
        }
        releaseTheReceiptHold() {
          this.receiptOwedValue = !1, this.dropStalePause();
          for (const t of this.heldWork.splice(0)) this.hand(t);
        }
        replyTellsTheResult(t) {
          return t.talkedOver !== !0 && t.heard !== !1 && this.newsOwed && this.nothingHandedOverWaits() && (this.toldFromResponse === void 0 || t.responseSerial === void 0 || t.responseSerial >= this.toldFromResponse);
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
          this.heldWork = this.heldWork.filter(t => !t.pause), this.call.line?.retractUnspoken(this.lines.pauseLine);
        }
      };
    }
  }),
  C5g,
  T5g,
  E5g,
  _O0 = L({
    "record-writer.ts"() {
      "use strict";

      E(), $Lg(), C5g = 300, T5g = 1e3, E5g = class {
        constructor(t, e) {
          this.recordValue = t, this.args = e;
        }
        unwrittenChunks = new Set();
        connectionFiled = !1;
        finished = !1;
        cancelWrite;
        cancelHeartbeat;
        get record() {
          return this.recordValue;
        }
        update(t) {
          this.recordValue = {
            ...this.recordValue,
            ...t
          };
        }
        setTurns(t, e) {
          this.finished || (this.unwrittenChunks.add(LN0(e)), this.update({
            turns: t
          }), this.writeSoon());
        }
        writeSoon() {
          !this.finished && this.cancelWrite === void 0 && (this.cancelWrite = this.args.clock.setTimer(() => {
            this.cancelWrite = void 0, this.stamp();
          }, C5g));
        }
        stamp() {
          this.finished || (this.fillAnchor(), this.update({
            lastHeardAtMs: this.args.clock.now()
          }), this.store(), this.cancelHeartbeat?.(), this.cancelHeartbeat = this.args.clock.setTimer(() => {
            this.cancelHeartbeat = void 0, this.stamp();
          }, e5l));
        }
        fillAnchor() {
          this.recordValue = this.args.anchor(this.recordValue);
        }
        finish() {
          this.finished = !0, this.cancelWrite?.(), this.cancelWrite = void 0, this.cancelHeartbeat?.(), this.cancelHeartbeat = void 0;
          const {
              agentId: t,
              callId: e,
              connectedAtMs: n
            } = this.recordValue,
            i = this.recordValue.endedAtMs ?? this.args.clock.now();
          if (n === void 0 || i - n < T5g) {
            this.args.records.remove({
              agentId: t,
              callId: e
            });
            return;
          }
          this.update({
            endedAtMs: i
          }), this.store();
        }
        store() {
          const t = this.recordValue.connectedAtMs !== void 0 && !this.connectionFiled;
          this.args.records.write(this.recordValue, {
            chunks: this.unwrittenChunks,
            evictOlder: t
          }), this.unwrittenChunks.clear(), this.connectionFiled ||= t;
        }
      };
    }
  }),
  I5g,
  bO0 = L({
    "send-task.ts"() {
      "use strict";

      E(), q0s(), xLi(), bAt(), z3n(), ALi(), aFl(), I5g = class {
        constructor(t, e) {
          this.call = t, this.ports = e;
        }
        handOver(t, e) {
          const n = this.call,
            i = c5l.fromToolArguments(e.arguments);
          if (i.kind === "rejected") {
            J3n(t, e, i.error);
            return;
          }
          const r = n.held;
          if (r === void 0 || r.isGone()) {
            J3n(t, e, this.ports.lines.agentNotLoaded);
            return;
          }
          const s = n.errands.openErrand(i.request);
          if (s?.stands === "about to be said") {
            this.answerOpenErrand(t, e, s);
            return;
          }
          if (r.sendWouldAbortAPark()) {
            s !== void 0 && n.errands.parkRefusedARepeat(i.request), this.answerParked(t, e);
            return;
          }
          if (s !== void 0) {
            this.answerOpenErrand(t, e, s);
            return;
          }
          const o = r.whenSubmittable();
          if (o !== void 0) {
            this.submitOnceLoaded(r, o, t, e, i.request);
            return;
          }
          this.submit(r, t, e, i.request);
        }
        async submitOnceLoaded(t, e, n, i, r) {
          const s = this.call,
            o = this.record(r);
          try {
            await e;
          } catch (a) {
            this.ports.log.error("agent did not load before its submit", a), s.errands.neverSent(o), s.ended || J3n(n, i, this.ports.lines.agentDidNotLoad);
            return;
          }
          if (s.ended) {
            s.errands.neverSent(o);
            return;
          }
          if (t.isGone()) {
            s.errands.neverSent(o), J3n(n, i, this.ports.lines.agentNotLoaded);
            return;
          }
          if (t.sendWouldAbortAPark()) {
            s.errands.neverSent(o), this.answerParked(n, i, !o.parkRefusalSaid);
            return;
          }
          this.submit(t, n, i, r, o);
        }
        record(t) {
          const e = this.call.feed,
            n = this.call.errands.record(t, e !== void 0);
          return e?.errandRecorded(n), n;
        }
        submit(t, e, n, i, r) {
          const s = this.call;
          s.work.expectReceipt(e, n);
          const o = r ?? this.record(i),
            a = s.errands.earlierOpen(o),
            l = a === void 0 ? s.feed?.busyWith() : {
              kind: "earlier-request",
              request: a.request
            },
            c = o.watched && t.submitTakesTheQueueSetting(),
            u = t.relay(o, c).catch(d => (this.ports.log.error("send_task submit failed", d), {
              kind: "unreachable",
              errorClass: ILi(d)
            }));
          c || this.answerUnderWay(e, n, l), u.then(d => {
            if (!s.ended) {
              if (d.kind === "parked") {
                this.relayFoundAPark(e, n, o, c);
                return;
              }
              if (d.kind !== "accepted") {
                d.kind === "unreachable" && s.relayUnreachable(d);
                const {
                  spoken: h
                } = G0s.outputOf(d);
                if (c) {
                  s.errands.neverSent(o), s.work.refuseTheReceipt(e, n, h);
                  return;
                }
                s.work.relayFailed(o, h) && s.feed?.errandResolvedByTheController();
                return;
              }
              if (!c) {
                s.feed?.errandAccepted(o, d.handover);
                return;
              }
              if (d.handover === void 0) {
                this.answerUnderWay(e, n, void 0);
                return;
              }
              s.work.sendReceipt(e, n, {
                output: {
                  receipt: this.ports.lines.runningJobHandover[d.handover]
                }
              }), s.feed?.errandAccepted(o, d.handover);
            }
          });
        }
        relayFoundAPark(t, e, n, i) {
          const r = this.call,
            s = n.resolved,
            o = !s && !n.parkRefusalSaid;
          if (!s && (i || !o) && r.errands.neverSent(n), i) {
            this.answerParked(t, e, o), r.work.receiptNotComing();
            return;
          }
          if (r.feed?.askRefused(), !o) {
            r.work.receiptNotComing();
            return;
          }
          r.work.dropHeldPause(), r.work.relayFailed(n, this.ports.lines.parkedRefusal), r.feed?.errandResolvedByTheController();
        }
        answerParked(t, e, n = !0) {
          this.call.feed?.askRefused();
          const {
            parkedRefusal: i
          } = this.ports.lines;
          t.sendToolResult({
            callId: e.callId,
            output: JSON.stringify({
              relay: "refused",
              spoken: i
            }),
            speak: !1
          }), n && (this.call.work.dropHeldPause(), this.call.work.publish(i));
        }
        answerOpenErrand(t, e, n) {
          const i = n.stands === "about to be said",
            r = n.stands === "about to be said" ? n.landed : [];
          if (r.length > 0) {
            t.sendToolResult({
              callId: e.callId,
              output: JSON.stringify(V3n.progressNote({
                kind: "outcome",
                texts: r,
                atMs: this.ports.clock.now()
              })),
              ...(e.alreadySpoke === !0 ? {
                speak: !1
              } : {
                landed: r
              })
            }), e.alreadySpoke !== !0 && this.call.work.toldByTheReplay(t, r);
            return;
          }
          const {
            receipts: s,
            staySilentRefusals: o
          } = this.ports.lines;
          k5g(t, e, i ? {
            output: _At.aboutToBeSaid(),
            instructions: o.newsOwed
          } : s.underWay);
        }
        answerUnderWay(t, e, n) {
          const {
            receipts: i,
            queuedBehind: r
          } = this.ports.lines;
          this.call.work.sendReceipt(t, e, n === void 0 ? i.underWay : {
            ...i.queued,
            output: _At.queuedBehindCurrentWork(r(n))
          });
        }
      };
    }
  });
function yO0(t) {
  try {
    return JSON.parse(t);
  } catch {
    return {};
  }
}
function SO0(t) {
  return t.map(({
    id: e,
    writer: n,
    text: i
  }) => ({
    id: e,
    writer: n,
    text: i
  }));
}