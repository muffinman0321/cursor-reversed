function nY_(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    return;
  }
  if (!iIe(t) || typeof t.type != "string") return;
  const n = t.type,
    i = sY_(t),
    r = i !== void 0 ? {
      responseId: i
    } : {};
  if (n === "session.created" || n === "session.updated") return {
    kind: "session-ready"
  };
  if (n === "conversation.created") {
    const s = iIe(t.conversation) ? t.conversation.id : void 0;
    return {
      kind: "conversation-created",
      conversationId: typeof s == "string" ? s : void 0
    };
  }
  if ((n === "response.audio.delta" || n === "response.output_audio.delta") && typeof t.delta == "string") return {
    kind: "audio",
    audioBase64: t.delta,
    playback: {
      itemId: typeof t.item_id == "string" ? t.item_id : "",
      contentIndex: typeof t.content_index == "number" ? t.content_index : 0
    }
  };
  if (n === "response.audio_transcript.done" || n === "response.output_audio_transcript.done" || n === "conversation.item.input_audio_transcription.completed") {
    const s = chr(t);
    if (s === void 0) return {
      kind: "other"
    };
    const o = n === "conversation.item.input_audio_transcription.completed" ? "user" : "assistant";
    return {
      kind: "transcript",
      ...r,
      transcript: {
        speaker: o,
        text: s,
        itemId: ahr(t, o)
      },
      ...(o === "user" ? {
        finished: t.status !== "in_progress"
      } : {})
    };
  }
  if (n === "response.audio_transcript.delta" || n === "response.output_audio_transcript.delta") return typeof t.delta != "string" || t.delta === "" ? {
    kind: "other"
  } : {
    kind: "assistant-delta",
    ...r,
    assistantDelta: {
      itemId: ahr(t, "assistant"),
      delta: t.delta
    }
  };
  if (n === "conversation.item.truncated") {
    const s = chr(t) ?? uhp(t.item);
    return s === void 0 ? {
      kind: "other"
    } : {
      kind: "truncation",
      ...r,
      transcript: {
        speaker: "assistant",
        text: s,
        itemId: ahr(t, "assistant")
      }
    };
  }
  if (n === "conversation.item.added" || n === "conversation.item.input_audio_transcription.updated") {
    if (n === "conversation.item.added" && aY_(t.item)) return {
      kind: "other"
    };
    const s = chr(t) ?? uhp(t.item);
    return s === void 0 ? {
      kind: "other"
    } : {
      kind: "transcript",
      transcript: {
        speaker: "user",
        text: s,
        itemId: ahr(t, "user")
      }
    };
  }
  if (n === "response.function_call_arguments.done" && typeof t.call_id == "string" && typeof t.name == "string") return {
    kind: "tool",
    tool: {
      callId: t.call_id,
      name: t.name,
      arguments: typeof t.arguments == "string" ? t.arguments : ""
    }
  };
  if (n === "response.created") return {
    kind: "response-created",
    ...r,
    responseTrigger: oY_(t)
  };
  if (n === "response.done" || n === "response.cancelled") return {
    kind: "response-ended",
    ...r,
    cancelled: n === "response.cancelled"
  };
  if (n === "input_audio_buffer.speech_started") return {
    kind: "speech-started"
  };
  if (n === "input_audio_buffer.speech_stopped") return {
    kind: "speech-stopped"
  };
  if (n === "error") {
    const s = iIe(t.error) ? t.error : void 0,
      o = s?.message,
      a = s?.event_id,
      c = t.event_id;
    return {
      kind: "error",
      error: typeof o == "string" ? o : void 0,
      errorEventId: typeof a == "string" && a !== "" ? a : typeof c == "string" && c !== "" ? c : void 0,
      fault: jK_(t).fault
    };
  }
  return {
    kind: "other"
  };
}
function iY_(e, t, n, i) {
  return i !== void 0 && e.has(i) ? t.has(i) ? [] : [i] : [...e.keys()].filter(r => !t.has(r) && rY_(n, r));
}
function rY_(e, t) {
  const n = e.toLowerCase();
  return n.includes("async_update") || n.includes(t.toLowerCase());
}
function sY_(e) {
  if (typeof e.response_id == "string" && e.response_id !== "") return e.response_id;
  const t = e.response;
  if (iIe(t) && typeof t.id == "string" && t.id !== "") return t.id;
}
function oY_(e) {
  const t = e.response;
  if (!iIe(t)) return;
  const n = t.metadata;
  if (!(!iIe(n) || typeof n.trigger != "string")) return n.trigger;
}
function ahr(e, t) {
  if (typeof e.item_id == "string" && e.item_id !== "") return e.item_id;
  const n = e.item;
  return iIe(n) && typeof n.id == "string" && n.id !== "" ? n.id : t;
}
function chr(e) {
  const t = typeof e.transcript == "string" ? e.transcript.trim() : "";
  if (t !== "") return t;
  const n = typeof e.text == "string" ? e.text.trim() : "";
  return n === "" ? void 0 : n;
}
function aY_(e) {
  return iIe(e) ? e.role === "assistant" || e.role === "system" ? !0 : Array.isArray(e.content) && e.content.some(t => iIe(t) && hhp.has(t.type)) : !1;
}
function uhp(e) {
  if (!(!iIe(e) || !Array.isArray(e.content))) for (const t of e.content) {
    if (!iIe(t)) continue;
    const n = chr(t);
    if (n !== void 0) return n;
  }
}
function iIe(e) {
  return typeof e == "object" && e !== null;
}
var dhp,
  lhr,
  hhp,
  _Zt = W({
    "realtime-wire.ts"() {
      "use strict";

      I(), w8o(), dhp = 1e3, lhr = "heartbeat", hhp = new Set(["input_text", "output_text", "text"]);
    }
  });
function cY_(e, t) {
  return !(t && e === mhp) && e !== php;
}
function lY_(e) {
  if (e === 0) return 0;
  const {
    initialDelayMs: t,
    maxDelayMs: n,
    backoffFactor: i
  } = bZt;
  return Math.min(n, t * i ** (e - 1));
}
var php,
  mhp,
  L8o,
  bZt,
  N8o = W({
    "redial.ts"() {
      "use strict";

      I(), php = 1008, mhp = 1e3, L8o = 4001, bZt = {
        maxAttempts: 20,
        maxSilentPathRedials: 3,
        dialTimeoutMs: 15e3,
        initialDelayMs: 1e3,
        maxDelayMs: 1e4,
        backoffFactor: 1.2
      };
    }
  }),
  O8o,
  ghp = W({
    "response-gate.ts"() {
      "use strict";

      I(), O8o = class TZm {
        owed = null;
        speaksFor = null;
        thisResponseSpoke = !1;
        unheardGreeting = null;
        liveResponseIsTheGreeting = !1;
        liveResponseIsTheOrchestrators = !1;
        payingTheOwed = !1;
        owedNamedAnOutcome = !1;
        payingAnOutcome = !1;
        args;
        constructor(t) {
          this.args = t;
        }
        static readTheLine(t) {
          return t.socketIsWritable ? t.callerIsSpeaking ? "callers" : t.responseIsInFlight || t.speakerIsBusy ? "busy" : "free" : "dead";
        }
        get speaksForNudgeId() {
          return this.speaksFor;
        }
        greet(t) {
          this.unheardGreeting = t, this.ask(t);
        }
        ask(t) {
          const n = this.payingTheOwed;
          switch (this.payingTheOwed = !1, TZm.readTheLine(this.args.line())) {
            case "dead":
              this.settled(t, "dropped_line_dead", this.payingAnOutcome);
              return;
            case "callers":
              this.survivesTheCallersHold(t) ? this.owe(t) : this.settled(t, "dropped_caller_holds", this.payingAnOutcome);
              return;
            case "busy":
              this.owe(t);
              return;
            case "free":
              this.abandonTheOwed("dropped_superseded"), this.thisResponseSpoke = !1, this.speaksFor = t.deliversNudgeId, this.liveResponseIsTheGreeting = this.isTheUnheardGreeting(t), this.args.send(t), this.settled(t, n ? "sent_after_wait" : "sent", this.payingAnOutcome);
              return;
          }
        }
        responseSpoke() {
          this.thisResponseSpoke = !0, this.liveResponseIsTheGreeting && (this.unheardGreeting = null);
        }
        speechEnded() {
          this.payTheOwed();
        }
        responseEnded(t) {
          !t && this.liveResponseIsTheGreeting && (this.unheardGreeting = null), this.liveResponseIsTheGreeting = !1, this.speaksFor = null;
          const n = this.thisResponseSpoke && !this.liveResponseIsTheOrchestrators;
          if (this.liveResponseIsTheOrchestrators = !1, n && this.owed !== null && !this.owed.isAResult && this.owed.instructions !== null && !this.isTheUnheardGreeting(this.owed) && this.abandonTheOwed("dropped_answered_live"), this.thisResponseSpoke = !1, t) {
            this.owed !== null && !this.survivesTheCallersHold(this.owed) ? this.abandonTheOwed("dropped_caller_barged_in") : this.payTheOwed();
            return;
          }
          this.payTheOwed();
        }
        serverStartedAResponse() {
          this.thisResponseSpoke = !1, this.liveResponseIsTheGreeting = !1;
          const t = this.owed;
          return t === null || this.isTheUnheardGreeting(t) || t.deliversNudgeId === null && !t.isAResult ? !1 : (this.abandonTheOwed("carried_by_live_response"), this.speaksFor = t.deliversNudgeId, !0);
        }
        orchestratorStartedAResponse() {
          this.thisResponseSpoke = !1, this.liveResponseIsTheGreeting = !1, this.liveResponseIsTheOrchestrators = !0, this.speaksFor = null;
        }
        callerInterrupted() {
          const t = this.unheardGreeting;
          this.owed !== null && !this.survivesTheCallersHold(this.owed) && this.abandonTheOwed("dropped_caller_barged_in"), t !== null && this.owe(t);
        }
        close() {
          this.abandonTheOwed("dropped_call_closed");
        }
        isTheUnheardGreeting(t) {
          const n = this.unheardGreeting;
          return n !== null && t.instructions === n.instructions;
        }
        survivesTheCallersHold(t) {
          return this.isTheUnheardGreeting(t) || t.isAResult || t.instructions !== null || t.deliversNudgeId !== null;
        }
        owe(t) {
          const n = this.owed;
          if (n === null) {
            this.owed = t, this.owedNamedAnOutcome = t.deliversNudgeId !== null;
            return;
          }
          this.isTheUnheardGreeting(n) && this.isTheUnheardGreeting(t) || (this.owedNamedAnOutcome = this.owedNamedAnOutcome || t.deliversNudgeId !== null, this.settled(t, "folded"), this.owed = this.folded(n, t));
        }
        folded(t, n) {
          if (t.isAResult !== n.isAResult) {
            const [i, r] = t.isAResult ? [t, n] : [n, t];
            return this.isTheUnheardGreeting(r) && (this.unheardGreeting = null), i;
          }
          return {
            deliversNudgeId: t.deliversNudgeId === n.deliversNudgeId ? n.deliversNudgeId : null,
            instructions: t.instructions ?? n.instructions,
            isAResult: t.isAResult
          };
        }
        payTheOwed() {
          const t = this.owed;
          if (t === null) return;
          const n = this.owedNamedAnOutcome;
          this.owed = null, this.owedNamedAnOutcome = !1, this.payingTheOwed = !0, this.payingAnOutcome = n, this.ask(t), this.payingTheOwed = !1, this.payingAnOutcome = !1, this.owed !== null && (this.owedNamedAnOutcome = this.owedNamedAnOutcome || n);
        }
        abandonTheOwed(t) {
          const n = this.owed;
          if (n === null) return;
          const i = this.owedNamedAnOutcome;
          this.owed = null, this.owedNamedAnOutcome = !1, this.settled(n, t, i);
        }
        settled(t, n, i = !1) {
          this.args.onAskSettled?.({
            settlement: n,
            carries: this.carriedBy(t, i)
          });
        }
        carriedBy(t, n = !1) {
          return t.isAResult || t.deliversNudgeId !== null || n ? "outcome" : this.isTheUnheardGreeting(t) ? "greeting" : t.instructions !== null ? "steer" : "bare";
        }
      };
    }
  }),
  uY_ = W({
    "seed-buffer.ts"() {
      "use strict";

      I(), k7n();
    }
  }),
  fhp,
  vhp,
  _hp = W({
    "user-first-grace.ts"() {
      "use strict";

      I(), fhp = 15e3, vhp = class {
        kind = "idle";
        cancelWait = null;
        args;
        constructor(e) {
          this.args = e;
        }
        get state() {
          return this.kind;
        }
        start() {
          this.kind === "idle" && (this.kind = "waiting", this.cancelWait = this.args.schedule(fhp, () => this.fire()));
        }
        callerSpoke() {
          this.kind !== "fired" && (this.dropWait(), this.kind = "cancelled");
        }
        dispose() {
          this.dropWait(), (this.kind === "waiting" || this.kind === "idle") && (this.kind = "cancelled");
        }
        fire() {
          this.kind === "waiting" && (this.cancelWait = null, this.kind = "fired", this.args.onFire());
        }
        dropWait() {
          const e = this.cancelWait;
          this.cancelWait = null, e?.();
        }
      };
    }
  }),
  rIe = W({
    "index.ts"() {
      I(), Qup(), DK_(), LK_(), Zdr(), S7n(), Kdp(), KK_(), eY_(), y8o(), ohp(), nhr(), chp(), wdp(), w8o(), tY_(), _Zt(), N8o(), Edp(), ghp(), uY_(), k7n(), _hp(), E8o();
    }
  });
function dY_(e) {
  return "kind" in e ? `sand.${e.kind}` : "sand.voice_call";
}
function hY_(e) {
  if (!("kind" in e)) return e.phase === "fault" || e.phase === "ended" && e.outcome === "failed";
  switch (e.kind) {
    case "voice_call_connect":
      return $K_(e);
    case "voice_call_fault":
      return !0;
    case "voice_call_delivery":
      return e.settlement.startsWith("dropped_");
    default:
      return e;
  }
}
function pY_(e, t) {
  const n = "kind" in e ? mY_(e) : e;
  return Object.fromEntries(Object.entries({
    ...n,
    ...t
  }).filter(([, i]) => i !== void 0).map(([i, r]) => [i, String(r)]));
}
function mY_(e) {
  switch (e.kind) {
    case "voice_call_connect":
      return HK_(e);
    case "voice_call_fault":
      return {
        fault: e.fault,
        tool: e.tool,
        call_id: e.callId,
        realtime_conversation_id: e.realtimeConversationId,
        error_class: e.errorClass,
        failure_code: e.failureCode
      };
    case "voice_call_delivery":
      return {
        settlement: e.settlement,
        carries: e.carries,
        call_id: e.callId
      };
    default:
      return e;
  }
}
var gY_ = W({
  "telemetry-log.ts"() {
    "use strict";

    I(), rIe();
  }
});
function fY_(e) {
  return {
    workSurfaces: "The editor, the files, the terminal, and the web",
    dictation: {
      use: "use those",
      notSent: "a change"
    },
    factScope: "this workspace",
    missingFactMove: xS,
    inventedThings: "a file, a screen",
    narratedRead: "a file",
    inventedFiller: "work",
    sending: [`When they want something done or looked up that is not already on this call, call ${xS}. ${I7n} Say what to do or find out, and what to come back with. Carry every explicit limit into the request, including lookup-only and anything they said not to do. Never their sentence with the question trimmed off. Keep their exact words only where the wording is part of the job \u2014 a name, a phrase to search for \u2014 and say what to do with them. Never a recap of the chat.`, `You cannot write in the chat or touch the workspace yourself. Anything they want written, changed, or run there is a job for ${xS}, even a single word; saying it on this call puts nothing there. How they want it done is for whoever does the job: pass on a limit in the request exactly when they said one, and never add a limit they did not say.`],
    underWay: ['When they talk over your "on it", the same request comes back with their new words attached. That is not a new request and not a cancel unless they actually ask to stop.', `A further ask while a job is already under way is its own ${xS}, and it goes to that job: the receipt says whether the job takes it in as it runs, it waits behind the job, or the job stops for it. ${I7n} Stopping that job, or changing how that same job is done, is that same errand, changed. Send only that change, and your one line says what changed or that it is being stopped. Nothing new was started, so never say it was.`],
    notInChat: () => [],
    speaking: [`A ${k9} entry is the only work to speak.`, `A ${k9} entry can also land for work you did not send on this call: something they typed in the chat, or a job started somewhere else. It may be the only thing going on. Treat it the same.`],
    landing: [`A ${k9} result the caller has not been told about gets said first, in whatever reply comes next.`],
    noInventedWork: ["A follow-up is not invented work. Do not invent work or product facts that no tool and no real context on this call returned."],
    tools: {
      [xS]: {
        description: `Send a job that needs the editor, files, the terminal, or the web. This is the only way anything gets written in the chat or done in the workspace, even a single word. If they say how the work should be done (use no tools, don't run anything, be brief), that is for the worker: put it in the request. It never means don't call this. ${I7n} That call is a receipt, never the answer, and never the quick path. Speak a short beat on this response that names the job in how you talk, then call this. Never start that beat with a confirmation. Never say you are calling this tool. The outcome lands later as a ${k9} entry. Do not use this for a take, a recap of this call, a story, a joke, talk they asked you to do yourself, or a fact already on the line. ${khp[e]}`,
        parameters: {
          request: `${I7n} ${aQ.sendTaskRequest()}`
        },
        line: `- ${xS}: speak a short beat that names the job in how you talk, then send it. Never start that beat with a confirmation. Never say you are calling the tool. Work that needs the editor, files, the terminal, or the web goes through it; do not refuse it. That call is a receipt, never the outcome, and never the quick path. The outcome lands later, on its own, as a ${k9} entry.`
      },
      [oQ]: {
        description: aQ.searchConversations(B8o),
        parameters: {
          scope: 'Where to look: "this-chat" for the written chat only, "earlier" for earlier calls only, "everything" for both. Leave it out to search everything.',
          if_missing: '"send-task" when the answer is in the files, the terminal, the web, or anywhere outside this chat and its calls; "say-no-record" when only the caller could supply the missing fact. Decide before seeing results.'
        },
        line: C7n.searchLine(B8o)
      },
      [sQ]: {
        description: `Read the written chat in this agent: "you" is what you sent, "them" is what they typed. Oldest first. If the answer might already be in that chat, call this. Do not guess it, do not say you do not know, and do not ${xS} for it until you have read that chat. Say nothing about calling this.`,
        line: `- ${sQ}: read the written chat in this agent. If the answer might already be there, call it before ${xS}.`
      }
    }
  };
}
function vY_(e) {
  return whp[e].map(t => O2e.descriptor(t));
}
function E7n(e) {
  const t = e.replace(/\s+/g, " ").trim();
  return t.length > U8o ? `${t.slice(0, U8o)}\u2026` : t;
}
function bhp({
  request: e,
  answer: t
}) {
  return `They typed in the chat: "${E7n(e)}"
They are on this call, not reading the chat, so they have not heard your answer. Say what it means out loud: ${t}`;
}
function F8o({
  request: e,
  answer: t
}) {
  return `This answers "${E7n(e)}": ${t}`;
}
function yhp(e) {
  return `This ran after the earlier job, and that result is still in the chat. ${F8o(e)}`;
}
function _Y_(e, t, n) {
  return {
    code: e,
    reasons: [t, ...n.map(i => i.details?.detail ?? "")],
    mintRefusal: n.map(i => i.details?.additionalInfo[bdp]).find(i => i !== void 0),
    dailyLimit: n.some(i => i.details?.additionalInfo[ydp] === Sdp)
  };
}
function bY_(e) {
  return e.code === G8o || e.code === H8o || e.code === W8o && e.dailyLimit || e.reasons.some(t => t.includes("not_configured"));
}
function yY_(e, t) {
  if (e === "microphone") return {
    code: "microphone",
    message: "Microphone access was denied or is unavailable."
  };
  if (e === "dropped") return {
    code: "connection",
    message: "Voice session ended unexpectedly."
  };
  if (e.thrown instanceof Error && e.thrown.name === "AbortError") return {
    code: "connection",
    message: "Could not start the voice session."
  };
  const n = t(e.thrown);
  if (n.reasons.some(i => i.includes("not_configured"))) return {
    code: "credential",
    message: "Realtime voice is not configured."
  };
  if (n.code === G8o) return {
    code: "credential",
    message: "Realtime voice requires sign-in."
  };
  if (n.code === H8o) return {
    code: "credential",
    message: "Realtime voice is not available for this account."
  };
  if (n.code === W8o) {
    const i = n.reasons.slice(1).find(Boolean);
    if (i !== void 0) return {
      code: "limit",
      message: i
    };
  }
  return {
    code: "connection",
    message: "Could not start the voice session."
  };
}
function SY_(e) {
  return {
    credential: {
      clientSecret: e.clientSecret,
      model: e.model,
      websocketUrl: e.websocketUrl
    },
    voiceId: edp(e.voiceId) ? e.voiceId : void 0,
    idleSeconds: e.idleSeconds
  };
}
var Shp,
  I7n,
  B8o,
  khp,
  whp,
  Chp,
  U8o,
  $8o,
  uhr,
  x7n,
  Thp,
  Ehp,
  H8o,
  W8o,
  G8o,
  dhr = W({
    "words.ts"() {
      "use strict";

      I(), rIe(), Shp = {
        agentName: "Cursor",
        description: "A coding agent in the open workspace."
      }, I7n = "A request carries only what the caller newly asked for, not work already sent.", B8o = `the written chat in this agent and your earlier phone calls in this agent. What you two said on a prior call lives here, not in the chat window. "you" is what you said or sent, "them" is what they typed or said. Nothing else is in it: not the files, not the terminal, not the web; anything from those is a ${xS} job.`, khp = {
        recall: `If the useful answer might already be in this written chat, call ${sQ} first.`,
        search: `If the useful answer might already be in this chat or an earlier call and is not in the recent lines, call ${oQ} first.`
      }, whp = {
        recall: [xS, sQ, hj, Npe],
        search: [xS, oQ, hj, Npe]
      }, Chp = {
        ...Shp,
        loop: fY_("search"),
        notInRecord: [`A picture or a file is not in this record: ${xS}.`]
      }, U8o = 300, $8o = 'The job was sent to the agent. Say you sent it in one short clause of eight words or fewer, like "sent it over", never that it started or is done. Then keep talking with a natural question or a suggestion.', uhr = {
        request: "{request}",
        answer: "{answer}"
      }, x7n = Object.freeze({
        receipts: Object.freeze({
          underWay: Object.freeze({
            output: ust.underWay(),
            instructions: Aae.receiptTurnOwed(vY_("recall"), $8o)
          }),
          queued: Object.freeze({
            output: ust.queuedBehindCurrentWork(),
            instructions: Aae.queuedBehindCurrentWork()
          })
        }),
        staySilentRefusals: Object.freeze({
          theyJustSpoke: T7n.theyJustSpoke,
          receiptOwed: Aae.receiptTurnOwed(O2e.of([hj]), $8o)
        }),
        pauseLine: "The work needs you in the chat. Say that.",
        parkedRefusal: "The agent needs the person in the chat. Say that.",
        stoppedLine: "The work was stopped. Say that it was stopped, and do not invent a result.",
        errorLine: "The work hit an error. Say that it failed, and do not invent a result.",
        noReplyLine: "The work finished without a written reply. Say that.",
        unreadableLine: "A reply is in the chat, but it could not be read on this call. Say that, and do not invent what it says.",
        unknownToolErrorTemplate: ust.unknownTool("{name}"),
        agentUnreachableAnswer: s8o,
        newsOwed: T7n.newsOwed,
        toolFailedError: sdp,
        sendTaskMissingRequestError: Qdr,
        sendTaskRequestTooLongError: a8o,
        earlierUpdatesAreInTheChat: "Earlier updates are in the chat.",
        typedRequestFrameTemplate: bhp(uhr),
        ranAfterAnEarlierJobFrameTemplate: yhp(uhr),
        answersRequestFrameTemplate: F8o(uhr)
      }), Thp = Object.freeze({
        ...x7n,
        staySilentRefusals: Object.freeze({
          ...x7n.staySilentRefusals,
          newsOwed: x7n.newsOwed
        }),
        stillQueued: e => `Still queued, and not sent: ${e.map(t => `"${t}"`).join(", ")}. A stop does not send these. Say that they are still waiting.`,
        queuedBehind: e => {
          switch (e.kind) {
            case "running":
              return "work that was already running";
            case "typed":
              return `what they typed in the chat: "${E7n(e.request)}"`;
            case "earlier-request":
              return `the earlier request on this call: "${E7n(e.request)}"`;
          }
        },
        agentNotLoaded: "the agent is not loaded",
        agentDidNotLoad: "the workspace did not load",
        runningJobHandover: Object.freeze({
          steered: "steered into the running job",
          queued: "queued behind the current job, it has not started. The current job will still finish and its result stays in the chat.",
          stopped: "stopped the current job and sent this"
        })
      }), Ehp = Object.freeze({
        code: "not-enabled",
        message: "Realtime voice is not enabled for this account."
      }), H8o = 7, W8o = 8, G8o = 16;
    }
  });
function hhr(e, t) {
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i !== void 0 && t(i)) return n;
  }
  return -1;
}
function j8o(e, t) {
  const n = hhr(t, o => e.isHuman(o)),
    i = o => t.slice(o).filter(a => e.mayBeSaid(a)).length,
    r = t.at(-1),
    s = t[n];
  return {
    anchorId: r === void 0 ? void 0 : e.lineId(r),
    lastHumanId: s === void 0 ? void 0 : e.lineId(s),
    heardAfterLastHuman: i(n + 1),
    heardInAll: i(0)
  };
}
function V8o(e, t, n) {
  if (n.anchorId === void 0) return {
    span: t,
    startsAt: 0,
    anchorMissed: !1
  };
  const i = p => p === void 0 ? -1 : hhr(t, g => e.lineId(g) === p),
    r = i(n.anchorId);
  if (r >= 0) return {
    span: t.slice(r + 1),
    startsAt: r + 1,
    anchorMissed: !1
  };
  const s = i(n.lastHumanId),
    o = t.slice(s + 1),
    a = s < 0 ? -1 : o.findIndex(p => e.isHuman(p)),
    c = a < 0 ? o.length : a;
  let l = s < 0 ? n.heardInAll : n.heardAfterLastHuman,
    u = 0;
  for (; l > 0 && u < c;) {
    const p = o[u];
    p !== void 0 && e.mayBeSaid(p) && (l -= 1), u += 1;
  }
  const h = s + 1 + (l > 0 ? c : u);
  return {
    span: t.slice(h),
    startsAt: h,
    anchorMissed: !0
  };
}
function Ihp(e, t) {
  return hhr(t, n => e.startsATurn(n));
}
function xhp(e, t, n) {
  return e.isHuman(t) && (n.lineId !== void 0 && e.lineId(t) === n.lineId || e.words(t)?.trim() === n.errand.request);
}
function q8o(e, t, {
  within: n,
  transcript: i
}) {
  const r = t.lineId === void 0 ? -1 : n.findIndex(a => e.isHuman(a) && e.lineId(a) === t.lineId);
  if (r >= 0) return r;
  const {
      startsAt: s
    } = V8o(e, i, t.heardWhenRecorded),
    o = new Set(i.slice(s).map(a => e.lineId(a)));
  return hhr(n, a => o.has(e.lineId(a)) && xhp(e, a, t));
}
function kY_(e, t) {
  const n = [];
  let i, r;
  return t.forEach((s, o) => {
    e.startsATurn(s) ? (i = e.isTypedByThem(s) ? s : void 0, r = void 0) : e.mayBeSaid(s) && ((e.eachMessageStandsAlone || r === void 0) && (r = {
      typedRequest: i,
      candidates: []
    }, n.push(r)), r.candidates.push(o));
  }), n;
}
function wY_(e, t, n) {
  const i = n.within;
  let r;
  return kY_(e, i).flatMap(s => {
    let o;
    for (let p = s.candidates.length - 1; p >= 0 && o === void 0; p--) {
      const g = i[s.candidates[p] ?? -1];
      o = g === void 0 ? void 0 : e.said(g);
    }
    if (o === void 0) return [];
    const a = s.typedRequest === r ? void 0 : s.typedRequest;
    r = s.typedRequest;
    const c = a === void 0 ? void 0 : t.find(p => xhp(e, a, p)),
      l = a === void 0 || c !== void 0 ? void 0 : e.words(a)?.trim(),
      u = c?.queuedBehindAnEarlierJob === !0 ? i[q8o(e, c, n)] : void 0,
      h = a !== void 0 && u !== void 0 && e.lineId(u) === e.lineId(a);
    return [{
      text: o,
      ...(l === void 0 ? {} : {
        typedRequest: l
      }),
      ...(c === void 0 ? {} : {
        sentRequest: c.errand.request
      }),
      ...(h ? {
        ranAfterAnEarlierJob: !0
      } : {})
    }];
  });
}
function z8o(e) {
  let t = e;
  const n = () => {
    const i = t.length > 1,
      r = t.map(s => CY_(s, i));
    return (t.length < e.length ? [x7n.earlierUpdatesAreInTheChat, ...r] : r).join(`

`);
  };
  for (; t.length > 1 && n().length > N2e;) t = t.slice(1);
  return n().slice(0, N2e);
}
function CY_(e, t) {
  return e.typedRequest !== void 0 ? bhp({
    request: e.typedRequest,
    answer: e.text
  }) : e.sentRequest !== void 0 && e.ranAfterAnEarlierJob === !0 ? yhp({
    request: e.sentRequest,
    answer: e.text
  }) : t && e.sentRequest !== void 0 ? F8o({
    request: e.sentRequest,
    answer: e.text
  }) : e.text;
}
function TY_(e, t, n) {
  const i = [];
  for (const r of t) {
    const s = e.isTypedByThem(r),
      o = s ? e.words(r)?.trim() : e.said(r);
    o !== void 0 && o !== "" && i.push({
      row: r,
      id: e.lineId(r),
      writer: s ? "them" : "you",
      text: o
    });
  }
  return n > 0 ? i.slice(-n) : [];
}