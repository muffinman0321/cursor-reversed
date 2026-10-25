import { useEffect as MN0, useRef as DN0, useSyncExternalStore as LLg } from "./react-runtime/react/esm-index-production.js";
function _l(t) {
  const e = J6l(7),
    n = Qe(Pr);
  let i;
  e[0] !== n || e[1] !== t ? (i = n.getFeatureGateProperty(t), e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== r ? (s = () => r.nonReactive(), e[3] = r, e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] !== r ? (a = l => {
    const c = r.event(l);
    return () => c.dispose();
  }, e[5] = r, e[6] = a) : a = e[6], LLg(a, o, o);
}
function NN0(t) {
  const e = J6l(7),
    n = jh(Pr);
  let i;
  e[0] !== n || e[1] !== t ? (i = n?.getFeatureGateProperty(t), e[0] = n, e[1] = t, e[2] = i) : i = e[2];
  const r = i;
  let s;
  e[3] !== r ? (s = () => r?.nonReactive() === !0, e[3] = r, e[4] = s) : s = e[4];
  const o = s;
  let a;
  return e[5] !== r ? (a = l => {
    const c = r?.event(l);
    return () => c?.dispose();
  }, e[5] = r, e[6] = a) : a = e[6], LLg(a, o, o);
}
function yb(t, e, n) {
  const i = J6l(7),
    r = Qe(Pr),
    s = _l(t);
  let o;
  i[0] === Symbol.for("react.memo_cache_sentinel") ? (o = new Set(), i[0] = o) : o = i[0];
  const a = DN0(o),
    l = n === void 0 ? t : `${t}:${n}`;
  let c, u;
  return i[1] !== r || i[2] !== l || i[3] !== t || i[4] !== e ? (c = () => {
    !e || a.current.has(l) || (a.current.add(l), r.checkFeatureGate(t, {
      disableExposureLog: !1
    }));
  }, u = [r, l, t, e], i[1] = r, i[2] = l, i[3] = t, i[4] = e, i[5] = c, i[6] = u) : (c = i[5], u = i[6]), MN0(c, u), s;
}
var pN = L({
  "use-feature-gate.react.js"() {
    "use strict";

    E(), Nc(), bs();
  }
});
function LN0(t) {
  return Math.floor(t / G3n);
}
function OLg(t) {
  return Math.ceil(t / G3n);
}
function ON0(t, e) {
  const n = e * G3n;
  return t.slice(n, n + G3n);
}
function S0s(t) {
  return t.endedAtMs === void 0 ? t.lastHeardAtMs + ULg : void 0;
}
function FN0({
  record: t,
  live: e,
  nowMs: n
}) {
  return e.phase === "connecting" && e.callId === t.callId ? {
    phase: "connecting"
  } : e.phase === "live" && e.callId === t.callId ? {
    phase: "live",
    connectedAtMs: e.connectedAtMs
  } : BLg(t, S0s(t), n);
}
function FLg(t) {
  return t.endedAtMs === void 0 ? t.lastHeardAtMs + jLg : void 0;
}
function BN0(t, e) {
  return BLg(t, FLg(t), e);
}
function BLg({
  connectedAtMs: t,
  endedAtMs: e,
  lastHeardAtMs: n
}, i, r) {
  return i !== void 0 && r < i ? t === void 0 ? {
    phase: "connecting"
  } : {
    phase: "live",
    connectedAtMs: t
  } : {
    phase: "ended",
    durationMs: t === void 0 ? void 0 : (e ?? n) - t
  };
}
var G3n,
  e5l,
  ULg,
  jLg,
  $Lg = L({
    "call-record.ts"() {
      "use strict";

      E(), G3n = 50, e5l = 1e4, ULg = 3 * e5l, jLg = 9e4;
    }
  }),
  UN0 = L({
    "leftover.ts"() {
      "use strict";

      E();
    }
  }),
  t5l,
  n5l = L({
    "channel-platform.ts"() {
      "use strict";

      E(), t5l = "voice";
    }
  }),
  jN0,
  $N0 = L({
    "voice-channel.ts"() {
      "use strict";

      E(), n5l(), jN0 = `${t5l}:`;
    }
  });
function HLg(t) {
  return t !== void 0 && Object.hasOwn(CLi, t);
}
function HN0(t) {
  return CLi[t];
}
function WN0(t) {
  return t.language === wLi ? void 0 : HN0(t.language);
}
function WLg(t) {
  return k0s.some(e => e.id === t);
}
function GLg(t) {
  const e = t?.trim().toLowerCase();
  return WLg(e) ? e : i5l;
}
function qLg(t) {
  return w0s.find(e => e.value === t)?.value ?? r5l;
}
function GN0(t) {
  return HLg(t) ? t : wLi;
}
function zLg(t) {
  return {
    speed: qLg(t.speed),
    language: GN0(t.language)
  };
}
function qN0({
  current: t,
  next: e
}) {
  return {
    ...(e.voiceId === t.voiceId ? {} : {
      voiceId: e.voiceId
    }),
    ...(e.speed === t.speed ? {} : {
      speed: e.speed
    }),
    ...(e.language === t.language ? {} : {
      language: e.language
    })
  };
}
function VLg(t, e) {
  return t.voiceId === e.voiceId && t.speed === e.speed && t.language === e.language;
}
var k0s,
  i5l,
  w0s,
  r5l,
  wLi,
  CLi,
  s5l,
  q3n,
  C0s = L({
    "voice-settings.ts"() {
      "use strict";

      E(), k0s = [{
        id: "altair",
        label: "Altair"
      }, {
        id: "ara",
        label: "Ara"
      }, {
        id: "atlas",
        label: "Atlas"
      }, {
        id: "aurora",
        label: "Aurora"
      }, {
        id: "carina",
        label: "Carina"
      }, {
        id: "castor",
        label: "Castor"
      }, {
        id: "celeste",
        label: "Celeste"
      }, {
        id: "cosmo",
        label: "Cosmo"
      }, {
        id: "eve",
        label: "Eve"
      }, {
        id: "helios",
        label: "Helios"
      }, {
        id: "helix",
        label: "Helix"
      }, {
        id: "iris",
        label: "Iris"
      }, {
        id: "kepler",
        label: "Kepler"
      }, {
        id: "leo",
        label: "Leo"
      }, {
        id: "liora",
        label: "Liora"
      }, {
        id: "lumen",
        label: "Lumen"
      }, {
        id: "luna",
        label: "Luna"
      }, {
        id: "lux",
        label: "Lux"
      }, {
        id: "naksh",
        label: "Naksh"
      }, {
        id: "orion",
        label: "Orion"
      }, {
        id: "perseus",
        label: "Perseus"
      }, {
        id: "rex",
        label: "Rex"
      }, {
        id: "rigel",
        label: "Rigel"
      }, {
        id: "sal",
        label: "Sal"
      }, {
        id: "sirius",
        label: "Sirius"
      }, {
        id: "ursa",
        label: "Ursa"
      }, {
        id: "zagan",
        label: "Zagan"
      }, {
        id: "zenith",
        label: "Zenith"
      }], i5l = "ara", w0s = [{
        value: .75,
        label: "0.75x"
      }, {
        value: 1,
        label: "1x"
      }, {
        value: 1.25,
        label: "1.25x"
      }, {
        value: 1.5,
        label: "1.5x"
      }, {
        value: 2,
        label: "2x"
      }], r5l = 1, wLi = "auto", CLi = {
        auto: "Auto-detect",
        en: "English",
        "ar-EG": "Arabic (Egypt)",
        "ar-SA": "Arabic (Saudi Arabia)",
        "ar-AE": "Arabic (United Arab Emirates)",
        bn: "Bengali",
        ca: "Catalan",
        zh: "Chinese (Simplified)",
        da: "Danish",
        nl: "Dutch",
        fi: "Finnish",
        fr: "French",
        de: "German",
        hi: "Hindi",
        hu: "Hungarian",
        id: "Indonesian",
        it: "Italian",
        ja: "Japanese",
        ko: "Korean",
        pl: "Polish",
        "pt-BR": "Portuguese (Brazil)",
        "pt-PT": "Portuguese (Portugal)",
        ru: "Russian",
        "es-MX": "Spanish (Mexico)",
        "es-ES": "Spanish (Spain)",
        sv: "Swedish",
        th: "Thai",
        tr: "Turkish",
        vi: "Vietnamese"
      }, s5l = Object.keys(CLi).filter(HLg).map(t => ({
        id: t,
        label: CLi[t]
      })), q3n = {
        voiceId: i5l,
        speed: r5l,
        language: wLi
      };
    }
  }),
  T0s,
  KLg,
  o5l,
  YLg,
  XLg,
  a5l,
  _At,
  z3n = L({
    "tool-replies.ts"() {
      "use strict";

      E(), T0s = "missing request", KLg = "the tool failed on the caller's device", o5l = "That did not come back. Say you could not get to it, and offer to try again.", YLg = "under way", XLg = "done and about to be said", a5l = "queued behind the current work", _At = class {
        static unknownTool(t) {
          return `unknown tool ${t}`;
        }
        static underWay() {
          return {
            receipt: YLg
          };
        }
        static aboutToBeSaid() {
          return {
            receipt: XLg
          };
        }
        static queuedBehindCurrentWork(t) {
          const e = t?.trim() ?? "";
          return e === "" ? {
            receipt: a5l
          } : {
            receipt: a5l,
            behind: e
          };
        }
      };
    }
  }),
  oKe,
  l5l,
  c5l,
  QLg,
  bAt = L({
    "nudge-reply.ts"() {
      "use strict";

      E(), z3n(), oKe = 2e3, l5l = `The task was not sent: request exceeds ${oKe} characters. Reformulate it within the limit while preserving every constraint, especially prohibitions and approval requirements. Do not drop constraints or split the task into executable pieces. Ask the caller to clarify if it cannot fit safely.`, c5l = class Nvu {
        static parse(e) {
          if (typeof e != "string" || e.trim().length === 0) return {
            kind: "rejected",
            error: T0s
          };
          const n = e.trim();
          return n.length > oKe ? {
            kind: "rejected",
            error: l5l
          } : {
            kind: "accepted",
            request: n
          };
        }
        static fromToolArguments(e) {
          let n;
          try {
            n = JSON.parse(e);
          } catch {
            return Nvu.parse(void 0);
          }
          return Nvu.parse(typeof n == "object" && n !== null && "request" in n ? n.request : void 0);
        }
      }, QLg = class {
        static reply(t) {
          switch (t) {
            case "no-caller-speech":
              return "Nothing they have said on this call backs that. Ask what they actually want before you act on it.";
            case "empty-request":
              return "Refused: the request was empty.";
            case "agent-unavailable":
              return "You cannot get to your own work right now.";
          }
        }
      };
    }
  });
function ZLg(t) {
  return JLg.some(e => e === t);
}
var HTe,
  rw,
  Yle,
  Xle,
  QJ,
  JLg,
  $$,
  yAt,
  u5l,
  E0s,
  TLi,
  d5l,
  h5l,
  I0s,
  p5l,
  m5l,
  f5l,
  g5l,
  v5l,
  x0s,
  eOg,
  _5l,
  ELi,
  Qle,
  jie = L({
    "tool-names.ts"() {
      "use strict";

      E(), bAt(), HTe = "end_the_call", rw = "send_task", Yle = "recall_text_messages", Xle = "search_conversations", QJ = "stay_silent", JLg = [HTe, rw, Yle, Xle, QJ], $$ = "work_landed", yAt = "work_overheard", u5l = "user_message", E0s = 8, TLi = 6, d5l = 240, h5l = 2e3, I0s = 160, p5l = ["this-chat", "earlier", "everything"], m5l = ["say-no-record", "send-task"], f5l = `the shared history between you and this caller: this chat, earlier chats, and earlier phone calls with them. Earlier calls are first-class here \u2014 what you two said on a prior call lives in this record, not in the chat window. "you" is what you said or sent, "them" is what they typed or said. Nobody else is in it: not their other agents, not other people, not Slack, mail, or any other app. Word from any of those is a ${rw} job, never a search of this record.`, g5l = `Use it for a fact from before this call that the last few messages of this chat may not hold \u2014 especially anything from an earlier phone call with them. When they ask what you said on a prior call, when you spoke, on the phone, or "last call", search here (prefer scope "earlier" or "everything") and answer from those hits as something you already know together. Lead with the fact; say when only if they ask, or if it changes the answer. The chat window alone will miss earlier calls. When a later result corrects an earlier one, the newest wins. When two results both fit what they asked, ask which they mean before answering. When nothing comes back, say nothing about what the record holds or lacks; ${rw} it and answer from what lands. Never invent one. Something they told you on this call beats anything the record says.`, v5l = `the written chat between you and this caller: "you" is what you sent them, "them" is what they typed to you. Nobody else writes in it, and nothing anyone else sent them is in it: not their other agents, not other people, not Slack, mail, or any other app. Word from any of those is a ${rw} job, never a read of this chat.`, x0s = `If the answer might already be in the written chat, call ${Yle}. Do not guess it, do not say you do not know, and do not ${rw} for it until you have read that chat.`, eOg = `If the answer might already be in the written chat you have not read this call, ${Yle} first.`, _5l = {
        recall: {
          ifUnread: eOg,
          when: x0s,
          textOnly: "Written recall contains text, not sign-in cards.",
          sendTaskFirst: `${Yle} first when it might already be in this written chat`
        },
        search: {
          ifUnread: `If the answer is not in the recent lines and might be in this chat or an earlier call, ${Xle} for the subject.`,
          when: `If the answer is not in the recent lines and might be in this chat or an earlier call, call ${Xle}. Do not guess it, do not say you do not know, and do not ${rw} until you have searched.`,
          textOnly: "Search and the recent lines are text, not pictures or sign-in cards.",
          sendTaskFirst: `${Xle} first when it might already be in this chat or an earlier call and is not in the recent lines`
        }
      }, ELi = class Ihy {
        static of(e) {
          return e.some(n => n.name === Xle) ? "search" : "recall";
        }
        static linesOf(e) {
          return _5l[Ihy.of(e)];
        }
      }, Qle = class {
        static sendTask(t = "recall") {
          const e = _5l[t].sendTaskFirst;
          return `Send a job that needs their computer, files, web, browser, or mail and chat they send. That call is a receipt, never the answer, and never the quick path. Speak a short beat on this response that names the job in how you talk, then call this. Never start that beat with a confirmation. Never say you are calling this tool. The outcome lands later as a ${$$} entry. Do not use this for a take, a recap of this call, a quiz from words already on the line, a story, a joke, talk they asked you to do yourself, a fact already on the line, or a name or value they just spoke on this call \u2014 answer from that speech instead. If the useful answer needs a fact you do not have about their world, ${e}; use this only when it is not there.`;
        }
        static sendTaskRequest() {
          return `The job itself: what to do or find out, and what to come back with. Not the caller's sentence. Add their exact words only where the wording itself is part of the job. Maximum ${oKe} characters; preserve every constraint, prohibition, and approval requirement. Overlong requests are rejected, never truncated.`;
        }
        static recallTextMessages() {
          return `Read ${v5l} Oldest first. ${x0s} Say nothing about calling this.`;
        }
        static searchConversations(t = f5l) {
          return `Search ${t} ${g5l} Each hit says where and roughly when it was said, who said it, and the words, with a line before and after. At most ${TLi} hits come back, best first; "more" means the record holds others, so search again with different words if the answer is not among them. Say nothing about calling this.`;
        }
        static searchConversationsQuery() {
          return "A few words naming the fact you want: the thing, the name, the number, the place. Not the caller's whole sentence.";
        }
        static searchConversationsScope() {
          return 'Where to look: "this-chat" for this conversation only, "earlier" for earlier chats and calls only, "everything" for all of it. Leave it out to search everything.';
        }
        static searchConversationsId() {
          return "The id of a hit you already have. Pass it to read that message in full.";
        }
        static searchConversationsFrom() {
          return "First day to look in, YYYY-MM-DD. Same as to for one day. Leave it out when the question is not about a day.";
        }
        static searchConversationsTo() {
          return "Last day to look in, YYYY-MM-DD, inclusive.";
        }
        static searchConversationsIfMissing() {
          return '"send-task" when the caller asked you to retrieve a prior call or word from another person, agent, Slack, mail, the web, or another app; "say-no-record" when only the caller could supply the missing fact. Decide before seeing results.';
        }
        static staySilent() {
          return `Say nothing this turn. This is only for a last-landed ${$$} or ${yAt} entry, when speaking would give them nothing new. Never use it when they just talked to you. Never on the unpaid turn after ${rw}. Never on a ${$$} outcome they have not heard. Never on the same turn as spoken words. The caller hears nothing. Say nothing about calling this.`;
        }
        static endTheCall() {
          return `Hang up and end this call. Use it only when the caller says a parting greeting like "all done", "bye", "thanks, that's all", "stop", "go away", "shut up", "stop listening", "leave me alone", "goodbye", or "hang up". An unclear pause, a task still open, "ok" in the middle of work, or a "stop" that cancels that work is not a hang-up. ALWAYS say your goodbye out loud first, including when hanging up is the last step of something else they asked for: the line drops the moment you call this, so nothing after it is heard. Never call it while they are still asking for something.`;
        }
      };
    }
  });
function zN0(t) {
  return iOg.get(t) ?? "unknown";
}
function VN0(t) {
  return rOg.has(t.phase) ? !0 : t.phase === "socket_close" && t.closeClean === !1;
}
function KN0(t) {
  const e = i => i === void 0 ? void 0 : String(i),
    n = i => i === void 0 ? void 0 : String(Math.round(i));
  return {
    phase: t.phase,
    call_id: t.callId,
    realtime_conversation_id: t.realtimeConversationId,
    elapsed_ms: String(Math.round(t.elapsedMs)),
    error_class: t.errorClass,
    close_code: n(t.closeCode),
    close_clean: e(t.closeClean),
    socket_open: e(t.socketOpen),
    session_created: e(t.sessionCreated),
    mic_ready: e(t.micReady),
    beat: n(t.beat)
  };
}
function ILi(t) {
  return t instanceof Error ? t.name.length > 0 ? t.name : "Error" : typeof t;
}
var b5l,
  tOg,
  nOg,
  iOg,
  rOg,
  xLi = L({
    "connect-report.ts"() {
      "use strict";

      E(), jie(), b5l = "tool_serve", tOg = "relay", nOg = {
        tool_serve: "tool",
        relay: "relay"
      }, iOg = new Map([[rw, "nudge"], [Yle, "recall"], [HTe, "hangup"], [QJ, "silent"]]), rOg = new Set(["mint_failed", "socket_error", "mic_denied", "mic_timeout", "connecting_stuck", "connecting_abandoned"]);
    }
  });
function sOg(t, e) {
  return e === "absent" || e === "unrecognized" ? e : t.find(n => n === e) ?? "unrecognized";
}
var A0s = L({
  "fault-facet.ts"() {
    "use strict";

    E();
  }
});
function YN0(t) {
  if (typeof t != "string" || t.length === 0) return null;
  const e = dOg.get(t);
  return e !== void 0 ? {
    kind: "mint",
    reason: e.reason,
    http: e.http
  } : t.startsWith(R0s) ? {
    kind: "mint",
    reason: "unrecognized",
    http: "unrecognized"
  } : null;
}
var oOg,
  aOg,
  lOg,
  cOg,
  uOg,
  R0s,
  dOg,
  hOg = L({
    "mint-fault.ts"() {
      "use strict";

      E(), A0s(), oOg = ["not_configured", "unsupported_model", "rejected", "unreachable", "malformed_response"], aOg = ["429", "401", "403", "503"], lOg = "voice_mint_refusal", cOg = "voice_mint_limit", uOg = "daily", R0s = "voice_mint_", dOg = (() => {
        const t = new Map();
        for (const e of oOg) {
          t.set(`${R0s}${e}`, {
            reason: e,
            http: "absent"
          });
          for (const n of aOg) t.set(`${R0s}${e}_${n}`, {
            reason: e,
            http: n
          });
        }
        return t;
      })();
    }
  }),
  y5l,
  pOg,
  S5l = L({
    "async-update.ts"() {
      "use strict";

      E(), bAt(), jie(), y5l = class {
        static frame({
          topic: t,
          eventId: e,
          texts: n,
          atMs: i
        }) {
          return {
            type: "async_update.add",
            event_id: e,
            async_update: {
              topic: t,
              payload: n.map(r => ({
                message: {
                  type: "text",
                  content: r
                },
                timestampMs: i
              }))
            }
          };
        }
      }, pOg = class Hir {
        static TOPIC = u5l;
        static CHAR_LIMIT = oKe;
        static EVENT_ID_PREFIX = "written-turn";
        static eventId(e) {
          return `${Hir.EVENT_ID_PREFIX}-${e}`;
        }
        static rides(e) {
          return e === "async-update";
        }
        static frame({
          entryId: e,
          text: n,
          atMs: i
        }) {
          return y5l.frame({
            topic: Hir.TOPIC,
            eventId: Hir.eventId(e),
            texts: [n.slice(0, Hir.CHAR_LIMIT)],
            atMs: i
          });
        }
      };
    }
  }),
  mOg,
  fOg = L({
    "response-cancel.ts"() {
      "use strict";

      E(), mOg = class xhy {
        static EVENT_ID_PREFIX = "response_cancel.";
        static frame(e) {
          return {
            type: "response.cancel",
            event_id: `${xhy.EVENT_ID_PREFIX}${e}`
          };
        }
      };
    }
  }),
  gOg,
  vOg,
  V3n,
  ALi = L({
    "seeded-nudge.ts"() {
      "use strict";

      E(), bAt(), jie(), S5l(), gOg = {
        ack: $$,
        progress: $$,
        outcome: $$,
        overheard: yAt
      }, vOg = "{}", V3n = class FLt {
        static SEEDED_TOOL = $$;
        static OVERHEARD_TOOL = yAt;
        static CALL_ID_PREFIX = "seeded-nudge";
        static callId(e) {
          return `${FLt.CALL_ID_PREFIX}-${e}`;
        }
        static seededTool(e) {
          return gOg[e];
        }
        static progressNote({
          kind: e,
          texts: n,
          atMs: i
        }) {
          const r = new Date(i).toISOString().replace(/\.\d{3}Z$/, "Z");
          return e === "overheard" ? {
            status: "in progress",
            steps: n,
            at: r
          } : {
            status: "landed",
            updates: n,
            at: r
          };
        }
        static isNudgeKind(e) {
          return e === "ack" || e === "progress" || e === "outcome" || e === "overheard";
        }
        static SPOKEN_KINDS = ["progress", "outcome"];
        static OVERHEARD_CHAR_LIMIT = oKe;
        static earnsASpokenTurn({
          kind: e
        }) {
          return FLt.SPOKEN_KINDS.includes(e);
        }
        static delivery(e, n) {
          return FLt.earnsASpokenTurn(e) ? n === "async-update" ? "orchestrated" : "asked" : "filed";
        }
        static frames(e, n) {
          return FLt.delivery(e, n) === "orchestrated" ? [y5l.frame({
            topic: $$,
            eventId: e.callId,
            texts: e.texts,
            atMs: e.atMs
          })] : FLt.pair(e);
        }
        static pair({
          callId: e,
          kind: n,
          texts: i,
          atMs: r
        }) {
          return [{
            type: "conversation.item.create",
            item: {
              type: "function_call",
              name: FLt.seededTool(n),
              call_id: e,
              arguments: vOg
            }
          }, {
            type: "conversation.item.create",
            item: {
              type: "function_call_output",
              call_id: e,
              output: JSON.stringify(FLt.progressNote({
                kind: n,
                texts: i,
                atMs: r
              }))
            }
          }];
        }
      };
    }
  });
function _Og(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function bOg(t, e) {
  if (typeof e != "string") return "absent";
  const n = e.trim().toLowerCase();
  return t.find(i => i === n) ?? "unrecognized";
}
function XN0(t) {
  return typeof t != "string" ? "absent" : EOg.find(([e]) => t.startsWith(e))?.[1] ?? "unrecognized";
}
function QN0(t) {
  const e = _Og(t) && _Og(t.error) ? t.error : null,
    n = e?.message;
  return {
    fault: {
      vendorClass: bOg(yOg, e?.type),
      vendorCode: bOg(SOg, e?.code),
      about: XN0(e?.event_id)
    },
    detail: typeof n == "string" ? n : null
  };
}
function ZN0(t, e) {
  return {
    kind: "socket",
    close: typeof t == "number" && Number.isInteger(t) ? sOg(kOg, String(t)) : "absent",
    clean: typeof e == "boolean" ? e : "absent"
  };
}
var yOg,
  SOg,
  kOg,
  wOg,
  k5l,
  w5l,
  COg,
  TOg,
  EOg,
  C5l = L({
    "protocol-fault.ts"() {
      "use strict";

      E(), S5l(), A0s(), fOg(), ALi(), yOg = ["invalid_request_error", "server_error", "authentication_error", "rate_limit_error"], SOg = ["internal_error", "async_not_enabled", "invalid_request_error", "missing_tool_call_results"], kOg = ["1008", "1006", "1011", "1000"], wOg = {
        "session-ready": !0,
        "conversation-created": !0,
        audio: !0,
        transcript: !0,
        truncation: !0,
        "assistant-delta": !0,
        tool: !0,
        "response-created": !0,
        "response-ended": !0,
        "speech-started": !0,
        "speech-stopped": !0,
        error: !0,
        other: !0
      }, k5l = Object.keys(wOg), w5l = ["session.update", "input_audio_buffer.append", "conversation.item.create", "conversation.item.truncate", "response.create", "response.cancel", "async_update.add"], COg = ["error", "close"], TOg = ["running", "suspended", "closed", "interrupted"], EOg = [[`${pOg.EVENT_ID_PREFIX}-`, "async_update_add"], [`${V3n.CALL_ID_PREFIX}-`, "async_update_add"], [mOg.EVENT_ID_PREFIX, "response_cancel"]];
    }
  });
function T5l(t) {
  return typeof t == "number" && Number.isSafeInteger(t) && t >= 0;
}