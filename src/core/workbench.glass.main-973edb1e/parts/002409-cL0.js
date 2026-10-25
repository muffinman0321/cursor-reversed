function cL0(t) {
  let e;
  try {
    e = JSON.parse(t);
  } catch {
    return;
  }
  if (!iBe(e) || typeof e.type != "string") return;
  const n = e.type,
    i = hL0(e),
    r = i !== void 0 ? {
      responseId: i
    } : {};
  if (n === "session.created" || n === "session.updated") return {
    kind: "session-ready"
  };
  if (n === "conversation.created") {
    const s = iBe(e.conversation) ? e.conversation.id : void 0;
    return {
      kind: "conversation-created",
      conversationId: typeof s == "string" ? s : void 0
    };
  }
  if ((n === "response.audio.delta" || n === "response.output_audio.delta") && typeof e.delta == "string") return {
    kind: "audio",
    audioBase64: e.delta,
    playback: {
      itemId: typeof e.item_id == "string" ? e.item_id : "",
      contentIndex: typeof e.content_index == "number" ? e.content_index : 0
    }
  };
  if (n === "response.audio_transcript.done" || n === "response.output_audio_transcript.done" || n === "conversation.item.input_audio_transcription.completed") {
    const s = L0s(e);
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
        itemId: N0s(e, o)
      },
      ...(o === "user" ? {
        finished: e.status !== "in_progress"
      } : {})
    };
  }
  if (n === "response.audio_transcript.delta" || n === "response.output_audio_transcript.delta") return typeof e.delta != "string" || e.delta === "" ? {
    kind: "other"
  } : {
    kind: "assistant-delta",
    ...r,
    assistantDelta: {
      itemId: N0s(e, "assistant"),
      delta: e.delta
    }
  };
  if (n === "conversation.item.truncated") {
    const s = L0s(e) ?? JOg(e.item);
    return s === void 0 ? {
      kind: "other"
    } : {
      kind: "truncation",
      ...r,
      transcript: {
        speaker: "assistant",
        text: s,
        itemId: N0s(e, "assistant")
      }
    };
  }
  if (n === "conversation.item.added" || n === "conversation.item.input_audio_transcription.updated") {
    if (n === "conversation.item.added" && mL0(e.item)) return {
      kind: "other"
    };
    const s = L0s(e) ?? JOg(e.item);
    return s === void 0 ? {
      kind: "other"
    } : {
      kind: "transcript",
      transcript: {
        speaker: "user",
        text: s,
        itemId: N0s(e, "user")
      }
    };
  }
  if (n === "response.function_call_arguments.done" && typeof e.call_id == "string" && typeof e.name == "string") return {
    kind: "tool",
    tool: {
      callId: e.call_id,
      name: e.name,
      arguments: typeof e.arguments == "string" ? e.arguments : ""
    }
  };
  if (n === "response.created") return {
    kind: "response-created",
    ...r,
    responseTrigger: pL0(e)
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
    const s = iBe(e.error) ? e.error : void 0,
      o = s?.message,
      a = s?.event_id,
      l = e.event_id;
    return {
      kind: "error",
      error: typeof o == "string" ? o : void 0,
      errorEventId: typeof a == "string" && a !== "" ? a : typeof l == "string" && l !== "" ? l : void 0,
      fault: QN0(e).fault
    };
  }
  return {
    kind: "other"
  };
}
function uL0(t, e, n, i) {
  return i !== void 0 && t.has(i) ? e.has(i) ? [] : [i] : [...t.keys()].filter(r => !e.has(r) && dL0(n, r));
}
function dL0(t, e) {
  const n = t.toLowerCase();
  return n.includes("async_update") || n.includes(e.toLowerCase());
}
function hL0(t) {
  if (typeof t.response_id == "string" && t.response_id !== "") return t.response_id;
  const e = t.response;
  if (iBe(e) && typeof e.id == "string" && e.id !== "") return e.id;
}
function pL0(t) {
  const e = t.response;
  if (!iBe(e)) return;
  const n = e.metadata;
  if (!(!iBe(n) || typeof n.trigger != "string")) return n.trigger;
}
function N0s(t, e) {
  if (typeof t.item_id == "string" && t.item_id !== "") return t.item_id;
  const n = t.item;
  return iBe(n) && typeof n.id == "string" && n.id !== "" ? n.id : e;
}
function L0s(t) {
  const e = typeof t.transcript == "string" ? t.transcript.trim() : "";
  if (e !== "") return e;
  const n = typeof t.text == "string" ? t.text.trim() : "";
  return n === "" ? void 0 : n;
}
function mL0(t) {
  return iBe(t) ? t.role === "assistant" || t.role === "system" ? !0 : Array.isArray(t.content) && t.content.some(e => iBe(e) && t6g.has(e.type)) : !1;
}
function JOg(t) {
  if (!(!iBe(t) || !Array.isArray(t.content))) for (const e of t.content) {
    if (!iBe(e)) continue;
    const n = L0s(e);
    if (n !== void 0) return n;
  }
}
function iBe(t) {
  return typeof t == "object" && t !== null;
}
var e6g,
  O0s,
  t6g,
  K3n = L({
    "realtime-wire.ts"() {
      "use strict";

      E(), C5l(), e6g = 1e3, O0s = "heartbeat", t6g = new Set(["input_text", "output_text", "text"]);
    }
  });
function fL0(t, e) {
  return !(e && t === i6g) && t !== n6g;
}
function gL0(t) {
  if (t === 0) return 0;
  const {
    initialDelayMs: e,
    maxDelayMs: n,
    backoffFactor: i
  } = Y3n;
  return Math.min(n, e * i ** (t - 1));
}
var n6g,
  i6g,
  L5l,
  Y3n,
  O5l = L({
    "redial.ts"() {
      "use strict";

      E(), n6g = 1008, i6g = 1e3, L5l = 4001, Y3n = {
        maxAttempts: 20,
        maxSilentPathRedials: 3,
        dialTimeoutMs: 15e3,
        initialDelayMs: 1e3,
        maxDelayMs: 1e4,
        backoffFactor: 1.2
      };
    }
  }),
  F5l,
  r6g = L({
    "response-gate.ts"() {
      "use strict";

      E(), F5l = class Mhy {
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
        constructor(e) {
          this.args = e;
        }
        static readTheLine(e) {
          return e.socketIsWritable ? e.callerIsSpeaking ? "callers" : e.responseIsInFlight || e.speakerIsBusy ? "busy" : "free" : "dead";
        }
        get speaksForNudgeId() {
          return this.speaksFor;
        }
        greet(e) {
          this.unheardGreeting = e, this.ask(e);
        }
        ask(e) {
          const n = this.payingTheOwed;
          switch (this.payingTheOwed = !1, Mhy.readTheLine(this.args.line())) {
            case "dead":
              this.settled(e, "dropped_line_dead", this.payingAnOutcome);
              return;
            case "callers":
              this.survivesTheCallersHold(e) ? this.owe(e) : this.settled(e, "dropped_caller_holds", this.payingAnOutcome);
              return;
            case "busy":
              this.owe(e);
              return;
            case "free":
              this.abandonTheOwed("dropped_superseded"), this.thisResponseSpoke = !1, this.speaksFor = e.deliversNudgeId, this.liveResponseIsTheGreeting = this.isTheUnheardGreeting(e), this.args.send(e), this.settled(e, n ? "sent_after_wait" : "sent", this.payingAnOutcome);
              return;
          }
        }
        responseSpoke() {
          this.thisResponseSpoke = !0, this.liveResponseIsTheGreeting && (this.unheardGreeting = null);
        }
        speechEnded() {
          this.payTheOwed();
        }
        responseEnded(e) {
          !e && this.liveResponseIsTheGreeting && (this.unheardGreeting = null), this.liveResponseIsTheGreeting = !1, this.speaksFor = null;
          const n = this.thisResponseSpoke && !this.liveResponseIsTheOrchestrators;
          if (this.liveResponseIsTheOrchestrators = !1, n && this.owed !== null && !this.owed.isAResult && this.owed.instructions !== null && !this.isTheUnheardGreeting(this.owed) && this.abandonTheOwed("dropped_answered_live"), this.thisResponseSpoke = !1, e) {
            this.owed !== null && !this.survivesTheCallersHold(this.owed) ? this.abandonTheOwed("dropped_caller_barged_in") : this.payTheOwed();
            return;
          }
          this.payTheOwed();
        }
        serverStartedAResponse() {
          this.thisResponseSpoke = !1, this.liveResponseIsTheGreeting = !1;
          const e = this.owed;
          return e === null || this.isTheUnheardGreeting(e) || e.deliversNudgeId === null && !e.isAResult ? !1 : (this.abandonTheOwed("carried_by_live_response"), this.speaksFor = e.deliversNudgeId, !0);
        }
        orchestratorStartedAResponse() {
          this.thisResponseSpoke = !1, this.liveResponseIsTheGreeting = !1, this.liveResponseIsTheOrchestrators = !0, this.speaksFor = null;
        }
        callerInterrupted() {
          const e = this.unheardGreeting;
          this.owed !== null && !this.survivesTheCallersHold(this.owed) && this.abandonTheOwed("dropped_caller_barged_in"), e !== null && this.owe(e);
        }
        close() {
          this.abandonTheOwed("dropped_call_closed");
        }
        isTheUnheardGreeting(e) {
          const n = this.unheardGreeting;
          return n !== null && e.instructions === n.instructions;
        }
        survivesTheCallersHold(e) {
          return this.isTheUnheardGreeting(e) || e.isAResult || e.instructions !== null || e.deliversNudgeId !== null;
        }
        owe(e) {
          const n = this.owed;
          if (n === null) {
            this.owed = e, this.owedNamedAnOutcome = e.deliversNudgeId !== null;
            return;
          }
          this.isTheUnheardGreeting(n) && this.isTheUnheardGreeting(e) || (this.owedNamedAnOutcome = this.owedNamedAnOutcome || e.deliversNudgeId !== null, this.settled(e, "folded"), this.owed = this.folded(n, e));
        }
        folded(e, n) {
          if (e.isAResult !== n.isAResult) {
            const [i, r] = e.isAResult ? [e, n] : [n, e];
            return this.isTheUnheardGreeting(r) && (this.unheardGreeting = null), i;
          }
          return {
            deliversNudgeId: e.deliversNudgeId === n.deliversNudgeId ? n.deliversNudgeId : null,
            instructions: e.instructions ?? n.instructions,
            isAResult: e.isAResult
          };
        }
        payTheOwed() {
          const e = this.owed;
          if (e === null) return;
          const n = this.owedNamedAnOutcome;
          this.owed = null, this.owedNamedAnOutcome = !1, this.payingTheOwed = !0, this.payingAnOutcome = n, this.ask(e), this.payingTheOwed = !1, this.payingAnOutcome = !1, this.owed !== null && (this.owedNamedAnOutcome = this.owedNamedAnOutcome || n);
        }
        abandonTheOwed(e) {
          const n = this.owed;
          if (n === null) return;
          const i = this.owedNamedAnOutcome;
          this.owed = null, this.owedNamedAnOutcome = !1, this.settled(n, e, i);
        }
        settled(e, n, i = !1) {
          this.args.onAskSettled?.({
            settlement: n,
            carries: this.carriedBy(e, i)
          });
        }
        carriedBy(e, n = !1) {
          return e.isAResult || e.deliversNudgeId !== null || n ? "outcome" : this.isTheUnheardGreeting(e) ? "greeting" : e.instructions !== null ? "steer" : "bare";
        }
      };
    }
  }),
  vL0 = L({
    "seed-buffer.ts"() {
      "use strict";

      E(), ALi();
    }
  }),
  s6g,
  o6g,
  a6g = L({
    "user-first-grace.ts"() {
      "use strict";

      E(), s6g = 15e3, o6g = class {
        kind = "idle";
        cancelWait = null;
        args;
        constructor(t) {
          this.args = t;
        }
        get state() {
          return this.kind;
        }
        start() {
          this.kind === "idle" && (this.kind = "waiting", this.cancelWait = this.args.schedule(s6g, () => this.fire()));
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
          const t = this.cancelWait;
          this.cancelWait = null, t?.();
        }
      };
    }
  }),
  rBe = L({
    "index.ts"() {
      E(), $Lg(), UN0(), $N0(), C0s(), xLi(), FOg(), tL0(), aL0(), S5l(), YOg(), A0s(), QOg(), hOg(), C5l(), lL0(), K3n(), O5l(), fOg(), r6g(), vL0(), ALi(), a6g(), I5l();
    }
  });
function _L0(t) {
  return "kind" in t ? `sand.${t.kind}` : "sand.voice_call";
}
function bL0(t) {
  if (!("kind" in t)) return t.phase === "fault" || t.phase === "ended" && t.outcome === "failed";
  switch (t.kind) {
    case "voice_call_connect":
      return VN0(t);
    case "voice_call_fault":
      return !0;
    case "voice_call_delivery":
      return t.settlement.startsWith("dropped_");
    default:
      return t;
  }
}
function yL0(t, e) {
  const n = "kind" in t ? SL0(t) : t;
  return Object.fromEntries(Object.entries({
    ...n,
    ...e
  }).filter(([, i]) => i !== void 0).map(([i, r]) => [i, String(r)]));
}
function SL0(t) {
  switch (t.kind) {
    case "voice_call_connect":
      return KN0(t);
    case "voice_call_fault":
      return {
        fault: t.fault,
        tool: t.tool,
        call_id: t.callId,
        realtime_conversation_id: t.realtimeConversationId,
        error_class: t.errorClass,
        failure_code: t.failureCode
      };
    case "voice_call_delivery":
      return {
        settlement: t.settlement,
        carries: t.carries,
        call_id: t.callId
      };
    default:
      return t;
  }
}
var kL0 = L({
  "telemetry-log.ts"() {
    "use strict";

    E(), rBe();
  }
});
function wL0(t) {
  return {
    workSurfaces: "The editor, the files, the terminal, and the web",
    dictation: {
      use: "use those",
      notSent: "a change"
    },
    factScope: "this workspace",
    missingFactMove: rw,
    inventedThings: "a file, a screen",
    narratedRead: "a file",
    inventedFiller: "work",
    sending: [`When they want something done or looked up that is not already on this call, call ${rw}. ${NLi} Say what to do or find out, and what to come back with. Carry every explicit limit into the request, including lookup-only and anything they said not to do. Never their sentence with the question trimmed off. Keep their exact words only where the wording is part of the job \u2014 a name, a phrase to search for \u2014 and say what to do with them. Never a recap of the chat.`, `You cannot write in the chat or touch the workspace yourself. Anything they want written, changed, or run there is a job for ${rw}, even a single word; saying it on this call puts nothing there. How they want it done is for whoever does the job: pass on a limit in the request exactly when they said one, and never add a limit they did not say.`],
    underWay: ['When they talk over your "on it", the same request comes back with their new words attached. That is not a new request and not a cancel unless they actually ask to stop.', `A further ask while a job is already under way is its own ${rw}, and it goes to that job: the receipt says whether the job takes it in as it runs, it waits behind the job, or the job stops for it. ${NLi} Stopping that job, or changing how that same job is done, is that same errand, changed. Send only that change, and your one line says what changed or that it is being stopped. Nothing new was started, so never say it was.`],
    notInChat: () => [],
    speaking: [`A ${$$} entry is the only work to speak.`, `A ${$$} entry can also land for work you did not send on this call: something they typed in the chat, or a job started somewhere else. It may be the only thing going on. Treat it the same.`],
    landing: [`A ${$$} result the caller has not been told about gets said first, in whatever reply comes next.`],
    noInventedWork: ["A follow-up is not invented work. Do not invent work or product facts that no tool and no real context on this call returned."],
    tools: {
      [rw]: {
        description: `Send a job that needs the editor, files, the terminal, or the web. This is the only way anything gets written in the chat or done in the workspace, even a single word. If they say how the work should be done (use no tools, don't run anything, be brief), that is for the worker: put it in the request. It never means don't call this. ${NLi} That call is a receipt, never the answer, and never the quick path. Speak a short beat on this response that names the job in how you talk, then call this. Never start that beat with a confirmation. Never say you are calling this tool. The outcome lands later as a ${$$} entry. Do not use this for a take, a recap of this call, a story, a joke, talk they asked you to do yourself, or a fact already on the line. ${d6g[t]}`,
        parameters: {
          request: `${NLi} ${Qle.sendTaskRequest()}`
        },
        line: `- ${rw}: speak a short beat that names the job in how you talk, then send it. Never start that beat with a confirmation. Never say you are calling the tool. Work that needs the editor, files, the terminal, or the web goes through it; do not refuse it. That call is a receipt, never the outcome, and never the quick path. The outcome lands later, on its own, as a ${$$} entry.`
      },
      [Xle]: {
        description: Qle.searchConversations(U5l),
        parameters: {
          scope: 'Where to look: "this-chat" for the written chat only, "earlier" for earlier calls only, "everything" for both. Leave it out to search everything.',
          if_missing: '"send-task" when the answer is in the files, the terminal, the web, or anywhere outside this chat and its calls; "say-no-record" when only the caller could supply the missing fact. Decide before seeing results.'
        },
        line: PLi.searchLine(U5l)
      },
      [Yle]: {
        description: `Read the written chat in this agent: "you" is what you sent, "them" is what they typed. Oldest first. If the answer might already be in that chat, call this. Do not guess it, do not say you do not know, and do not ${rw} for it until you have read that chat. Say nothing about calling this.`,
        line: `- ${Yle}: read the written chat in this agent. If the answer might already be there, call it before ${rw}.`
      }
    }
  };
}
function CL0(t) {
  return h6g[t].map(e => aKe.descriptor(e));
}
function DLi(t) {
  const e = t.replace(/\s+/g, " ").trim();
  return e.length > j5l ? `${e.slice(0, j5l)}\u2026` : e;
}
function l6g({
  request: t,
  answer: e
}) {
  return `They typed in the chat: "${DLi(t)}"
They are on this call, not reading the chat, so they have not heard your answer. Say what it means out loud: ${e}`;
}
function B5l({
  request: t,
  answer: e
}) {
  return `This answers "${DLi(t)}": ${e}`;
}
function c6g(t) {
  return `This ran after the earlier job, and that result is still in the chat. ${B5l(t)}`;
}
function TL0(t, e, n) {
  return {
    code: t,
    reasons: [e, ...n.map(i => i.details?.detail ?? "")],
    mintRefusal: n.map(i => i.details?.additionalInfo[lOg]).find(i => i !== void 0),
    dailyLimit: n.some(i => i.details?.additionalInfo[cOg] === uOg)
  };
}
function EL0(t) {
  return t.code === G5l || t.code === H5l || t.code === W5l && t.dailyLimit || t.reasons.some(e => e.includes("not_configured"));
}
function IL0(t, e) {
  if (t === "microphone") return {
    code: "microphone",
    message: "Microphone access was denied or is unavailable."
  };
  if (t === "dropped") return {
    code: "connection",
    message: "Voice session ended unexpectedly."
  };
  if (t.thrown instanceof Error && t.thrown.name === "AbortError") return {
    code: "connection",
    message: "Could not start the voice session."
  };
  const n = e(t.thrown);
  if (n.reasons.some(i => i.includes("not_configured"))) return {
    code: "credential",
    message: "Realtime voice is not configured."
  };
  if (n.code === G5l) return {
    code: "credential",
    message: "Realtime voice requires sign-in."
  };
  if (n.code === H5l) return {
    code: "credential",
    message: "Realtime voice is not available for this account."
  };
  if (n.code === W5l) {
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
function xL0(t) {
  return {
    credential: {
      clientSecret: t.clientSecret,
      model: t.model,
      websocketUrl: t.websocketUrl
    },
    voiceId: WLg(t.voiceId) ? t.voiceId : void 0,
    idleSeconds: t.idleSeconds
  };
}
var u6g,
  NLi,
  U5l,
  d6g,
  h6g,
  p6g,
  j5l,
  $5l,
  F0s,
  LLi,
  m6g,
  f6g,
  H5l,
  W5l,
  G5l,
  B0s = L({
    "words.ts"() {
      "use strict";

      E(), rBe(), u6g = {
        agentName: "Cursor",
        description: "A coding agent in the open workspace."
      }, NLi = "A request carries only what the caller newly asked for, not work already sent.", U5l = `the written chat in this agent and your earlier phone calls in this agent. What you two said on a prior call lives here, not in the chat window. "you" is what you said or sent, "them" is what they typed or said. Nothing else is in it: not the files, not the terminal, not the web; anything from those is a ${rw} job.`, d6g = {
        recall: `If the useful answer might already be in this written chat, call ${Yle} first.`,
        search: `If the useful answer might already be in this chat or an earlier call and is not in the recent lines, call ${Xle} first.`
      }, h6g = {
        recall: [rw, Yle, QJ, HTe],
        search: [rw, Xle, QJ, HTe]
      }, p6g = {
        ...u6g,
        loop: wL0("search"),
        notInRecord: [`A picture or a file is not in this record: ${rw}.`]
      }, j5l = 300, $5l = 'The job was sent to the agent. Say you sent it in one short clause of eight words or fewer, like "sent it over", never that it started or is done. Then keep talking with a natural question or a suggestion.', F0s = {
        request: "{request}",
        answer: "{answer}"
      }, LLi = Object.freeze({
        receipts: Object.freeze({
          underWay: Object.freeze({
            output: _At.underWay(),
            instructions: Cye.receiptTurnOwed(CL0("recall"), $5l)
          }),
          queued: Object.freeze({
            output: _At.queuedBehindCurrentWork(),
            instructions: Cye.queuedBehindCurrentWork()
          })
        }),
        staySilentRefusals: Object.freeze({
          theyJustSpoke: MLi.theyJustSpoke,
          receiptOwed: Cye.receiptTurnOwed(aKe.of([QJ]), $5l)
        }),
        pauseLine: "The work needs you in the chat. Say that.",
        parkedRefusal: "The agent needs the person in the chat. Say that.",
        stoppedLine: "The work was stopped. Say that it was stopped, and do not invent a result.",
        errorLine: "The work hit an error. Say that it failed, and do not invent a result.",
        noReplyLine: "The work finished without a written reply. Say that.",
        unreadableLine: "A reply is in the chat, but it could not be read on this call. Say that, and do not invent what it says.",
        unknownToolErrorTemplate: _At.unknownTool("{name}"),
        agentUnreachableAnswer: o5l,
        newsOwed: MLi.newsOwed,
        toolFailedError: KLg,
        sendTaskMissingRequestError: T0s,
        sendTaskRequestTooLongError: l5l,
        earlierUpdatesAreInTheChat: "Earlier updates are in the chat.",
        typedRequestFrameTemplate: l6g(F0s),
        ranAfterAnEarlierJobFrameTemplate: c6g(F0s),
        answersRequestFrameTemplate: B5l(F0s)
      }), m6g = Object.freeze({
        ...LLi,
        staySilentRefusals: Object.freeze({
          ...LLi.staySilentRefusals,
          newsOwed: LLi.newsOwed
        }),
        stillQueued: t => `Still queued, and not sent: ${t.map(e => `"${e}"`).join(", ")}. A stop does not send these. Say that they are still waiting.`,
        queuedBehind: t => {
          switch (t.kind) {
            case "running":
              return "work that was already running";
            case "typed":
              return `what they typed in the chat: "${DLi(t.request)}"`;
            case "earlier-request":
              return `the earlier request on this call: "${DLi(t.request)}"`;
          }
        },
        agentNotLoaded: "the agent is not loaded",
        agentDidNotLoad: "the workspace did not load",
        runningJobHandover: Object.freeze({
          steered: "steered into the running job",
          queued: "queued behind the current job, it has not started. The current job will still finish and its result stays in the chat.",
          stopped: "stopped the current job and sent this"
        })
      }), f6g = Object.freeze({
        code: "not-enabled",
        message: "Realtime voice is not enabled for this account."
      }), H5l = 7, W5l = 8, G5l = 16;
    }
  });
function U0s(t, e) {
  for (let n = t.length - 1; n >= 0; n--) {
    const i = t[n];
    if (i !== void 0 && e(i)) return n;
  }
  return -1;
}
function q5l(t, e) {
  const n = U0s(e, o => t.isHuman(o)),
    i = o => e.slice(o).filter(a => t.mayBeSaid(a)).length,
    r = e.at(-1),
    s = e[n];
  return {
    anchorId: r === void 0 ? void 0 : t.lineId(r),
    lastHumanId: s === void 0 ? void 0 : t.lineId(s),
    heardAfterLastHuman: i(n + 1),
    heardInAll: i(0)
  };
}
function z5l(t, e, n) {
  if (n.anchorId === void 0) return {
    span: e,
    startsAt: 0,
    anchorMissed: !1
  };
  const i = h => h === void 0 ? -1 : U0s(e, p => t.lineId(p) === h),
    r = i(n.anchorId);
  if (r >= 0) return {
    span: e.slice(r + 1),
    startsAt: r + 1,
    anchorMissed: !1
  };
  const s = i(n.lastHumanId),
    o = e.slice(s + 1),
    a = s < 0 ? -1 : o.findIndex(h => t.isHuman(h)),
    l = a < 0 ? o.length : a;
  let c = s < 0 ? n.heardInAll : n.heardAfterLastHuman,
    u = 0;
  for (; c > 0 && u < l;) {
    const h = o[u];
    h !== void 0 && t.mayBeSaid(h) && (c -= 1), u += 1;
  }
  const d = s + 1 + (c > 0 ? l : u);
  return {
    span: e.slice(d),
    startsAt: d,
    anchorMissed: !0
  };
}
function g6g(t, e) {
  return U0s(e, n => t.startsATurn(n));
}
function v6g(t, e, n) {
  return t.isHuman(e) && (n.lineId !== void 0 && t.lineId(e) === n.lineId || t.words(e)?.trim() === n.errand.request);
}
function V5l(t, e, {
  within: n,
  transcript: i
}) {
  const r = e.lineId === void 0 ? -1 : n.findIndex(a => t.isHuman(a) && t.lineId(a) === e.lineId);
  if (r >= 0) return r;
  const {
      startsAt: s
    } = z5l(t, i, e.heardWhenRecorded),
    o = new Set(i.slice(s).map(a => t.lineId(a)));
  return U0s(n, a => o.has(t.lineId(a)) && v6g(t, a, e));
}
function AL0(t, e) {
  const n = [];
  let i, r;
  return e.forEach((s, o) => {
    t.startsATurn(s) ? (i = t.isTypedByThem(s) ? s : void 0, r = void 0) : t.mayBeSaid(s) && ((t.eachMessageStandsAlone || r === void 0) && (r = {
      typedRequest: i,
      candidates: []
    }, n.push(r)), r.candidates.push(o));
  }), n;
}
function RL0(t, e, n) {
  const i = n.within;
  let r;
  return AL0(t, i).flatMap(s => {
    let o;
    for (let h = s.candidates.length - 1; h >= 0 && o === void 0; h--) {
      const p = i[s.candidates[h] ?? -1];
      o = p === void 0 ? void 0 : t.said(p);
    }
    if (o === void 0) return [];
    const a = s.typedRequest === r ? void 0 : s.typedRequest;
    r = s.typedRequest;
    const l = a === void 0 ? void 0 : e.find(h => v6g(t, a, h)),
      c = a === void 0 || l !== void 0 ? void 0 : t.words(a)?.trim(),
      u = l?.queuedBehindAnEarlierJob === !0 ? i[V5l(t, l, n)] : void 0,
      d = a !== void 0 && u !== void 0 && t.lineId(u) === t.lineId(a);
    return [{
      text: o,
      ...(c === void 0 ? {} : {
        typedRequest: c
      }),
      ...(l === void 0 ? {} : {
        sentRequest: l.errand.request
      }),
      ...(d ? {
        ranAfterAnEarlierJob: !0
      } : {})
    }];
  });
}
function K5l(t) {
  let e = t;
  const n = () => {
    const i = e.length > 1,
      r = e.map(s => PL0(s, i));
    return (e.length < t.length ? [LLi.earlierUpdatesAreInTheChat, ...r] : r).join(`

`);
  };
  for (; e.length > 1 && n().length > oKe;) e = e.slice(1);
  return n().slice(0, oKe);
}
function PL0(t, e) {
  return t.typedRequest !== void 0 ? l6g({
    request: t.typedRequest,
    answer: t.text
  }) : t.sentRequest !== void 0 && t.ranAfterAnEarlierJob === !0 ? c6g({
    request: t.sentRequest,
    answer: t.text
  }) : e && t.sentRequest !== void 0 ? B5l({
    request: t.sentRequest,
    answer: t.text
  }) : t.text;
}
function ML0(t, e, n) {
  const i = [];
  for (const r of e) {
    const s = t.isTypedByThem(r),
      o = s ? t.words(r)?.trim() : t.said(r);
    o !== void 0 && o !== "" && i.push({
      row: r,
      id: t.lineId(r),
      writer: s ? "them" : "you",
      text: o
    });
  }
  return n > 0 ? i.slice(-n) : [];
}