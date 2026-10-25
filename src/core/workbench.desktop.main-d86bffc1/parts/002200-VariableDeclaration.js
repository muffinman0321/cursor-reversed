var Npe,
  xS,
  sQ,
  oQ,
  hj,
  udp,
  k9,
  hst,
  l8o,
  Jdr,
  _7n,
  u8o,
  d8o,
  ehr,
  h8o,
  p8o,
  m8o,
  g8o,
  f8o,
  thr,
  ddp,
  v8o,
  b7n,
  aQ,
  Pz = W({
    "tool-names.ts"() {
      "use strict";

      I(), dst(), Npe = "end_the_call", xS = "send_task", sQ = "recall_text_messages", oQ = "search_conversations", hj = "stay_silent", udp = [Npe, xS, sQ, oQ, hj], k9 = "work_landed", hst = "work_overheard", l8o = "user_message", Jdr = 8, _7n = 6, u8o = 240, d8o = 2e3, ehr = 160, h8o = ["this-chat", "earlier", "everything"], p8o = ["say-no-record", "send-task"], m8o = `the shared history between you and this caller: this chat, earlier chats, and earlier phone calls with them. Earlier calls are first-class here \u2014 what you two said on a prior call lives in this record, not in the chat window. "you" is what you said or sent, "them" is what they typed or said. Nobody else is in it: not their other agents, not other people, not Slack, mail, or any other app. Word from any of those is a ${xS} job, never a search of this record.`, g8o = `Use it for a fact from before this call that the last few messages of this chat may not hold \u2014 especially anything from an earlier phone call with them. When they ask what you said on a prior call, when you spoke, on the phone, or "last call", search here (prefer scope "earlier" or "everything") and answer from those hits as something you already know together. Lead with the fact; say when only if they ask, or if it changes the answer. The chat window alone will miss earlier calls. When a later result corrects an earlier one, the newest wins. When two results both fit what they asked, ask which they mean before answering. When nothing comes back, say nothing about what the record holds or lacks; ${xS} it and answer from what lands. Never invent one. Something they told you on this call beats anything the record says.`, f8o = `the written chat between you and this caller: "you" is what you sent them, "them" is what they typed to you. Nobody else writes in it, and nothing anyone else sent them is in it: not their other agents, not other people, not Slack, mail, or any other app. Word from any of those is a ${xS} job, never a read of this chat.`, thr = `If the answer might already be in the written chat, call ${sQ}. Do not guess it, do not say you do not know, and do not ${xS} for it until you have read that chat.`, ddp = `If the answer might already be in the written chat you have not read this call, ${sQ} first.`, v8o = {
        recall: {
          ifUnread: ddp,
          when: thr,
          textOnly: "Written recall contains text, not sign-in cards.",
          sendTaskFirst: `${sQ} first when it might already be in this written chat`
        },
        search: {
          ifUnread: `If the answer is not in the recent lines and might be in this chat or an earlier call, ${oQ} for the subject.`,
          when: `If the answer is not in the recent lines and might be in this chat or an earlier call, call ${oQ}. Do not guess it, do not say you do not know, and do not ${xS} until you have searched.`,
          textOnly: "Search and the recent lines are text, not pictures or sign-in cards.",
          sendTaskFirst: `${oQ} first when it might already be in this chat or an earlier call and is not in the recent lines`
        }
      }, b7n = class yZm {
        static of(t) {
          return t.some(n => n.name === oQ) ? "search" : "recall";
        }
        static linesOf(t) {
          return v8o[yZm.of(t)];
        }
      }, aQ = class {
        static sendTask(e = "recall") {
          const t = v8o[e].sendTaskFirst;
          return `Send a job that needs their computer, files, web, browser, or mail and chat they send. That call is a receipt, never the answer, and never the quick path. Speak a short beat on this response that names the job in how you talk, then call this. Never start that beat with a confirmation. Never say you are calling this tool. The outcome lands later as a ${k9} entry. Do not use this for a take, a recap of this call, a quiz from words already on the line, a story, a joke, talk they asked you to do yourself, a fact already on the line, or a name or value they just spoke on this call \u2014 answer from that speech instead. If the useful answer needs a fact you do not have about their world, ${t}; use this only when it is not there.`;
        }
        static sendTaskRequest() {
          return `The job itself: what to do or find out, and what to come back with. Not the caller's sentence. Add their exact words only where the wording itself is part of the job. Maximum ${N2e} characters; preserve every constraint, prohibition, and approval requirement. Overlong requests are rejected, never truncated.`;
        }
        static recallTextMessages() {
          return `Read ${f8o} Oldest first. ${thr} Say nothing about calling this.`;
        }
        static searchConversations(e = m8o) {
          return `Search ${e} ${g8o} Each hit says where and roughly when it was said, who said it, and the words, with a line before and after. At most ${_7n} hits come back, best first; "more" means the record holds others, so search again with different words if the answer is not among them. Say nothing about calling this.`;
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
          return `Say nothing this turn. This is only for a last-landed ${k9} or ${hst} entry, when speaking would give them nothing new. Never use it when they just talked to you. Never on the unpaid turn after ${xS}. Never on a ${k9} outcome they have not heard. Never on the same turn as spoken words. The caller hears nothing. Say nothing about calling this.`;
        }
        static endTheCall() {
          return `Hang up and end this call. Use it only when the caller says a parting greeting like "all done", "bye", "thanks, that's all", "stop", "go away", "shut up", "stop listening", "leave me alone", "goodbye", or "hang up". An unclear pause, a task still open, "ok" in the middle of work, or a "stop" that cancels that work is not a hang-up. ALWAYS say your goodbye out loud first, including when hanging up is the last step of something else they asked for: the line drops the moment you call this, so nothing after it is heard. Never call it while they are still asking for something.`;
        }
      };
    }
  });
function UK_(e) {
  return mdp.get(e) ?? "unknown";
}
function $K_(e) {
  return gdp.has(e.phase) ? !0 : e.phase === "socket_close" && e.closeClean === !1;
}
function HK_(e) {
  const t = i => i === void 0 ? void 0 : String(i),
    n = i => i === void 0 ? void 0 : String(Math.round(i));
  return {
    phase: e.phase,
    call_id: e.callId,
    realtime_conversation_id: e.realtimeConversationId,
    elapsed_ms: String(Math.round(e.elapsedMs)),
    error_class: e.errorClass,
    close_code: n(e.closeCode),
    close_clean: t(e.closeClean),
    socket_open: t(e.socketOpen),
    session_created: t(e.sessionCreated),
    mic_ready: t(e.micReady),
    beat: n(e.beat)
  };
}
function y7n(e) {
  return e instanceof Error ? e.name.length > 0 ? e.name : "Error" : typeof e;
}
var _8o,
  hdp,
  pdp,
  mdp,
  gdp,
  S7n = W({
    "connect-report.ts"() {
      "use strict";

      I(), Pz(), _8o = "tool_serve", hdp = "relay", pdp = {
        tool_serve: "tool",
        relay: "relay"
      }, mdp = new Map([[xS, "nudge"], [sQ, "recall"], [Npe, "hangup"], [hj, "silent"]]), gdp = new Set(["mint_failed", "socket_error", "mic_denied", "mic_timeout", "connecting_stuck", "connecting_abandoned"]);
    }
  });
function fdp(e, t) {
  return t === "absent" || t === "unrecognized" ? t : e.find(n => n === t) ?? "unrecognized";
}
var nhr = W({
  "fault-facet.ts"() {
    "use strict";

    I();
  }
});
function WK_(e) {
  if (typeof e != "string" || e.length === 0) return null;
  const t = kdp.get(e);
  return t !== void 0 ? {
    kind: "mint",
    reason: t.reason,
    http: t.http
  } : e.startsWith(ihr) ? {
    kind: "mint",
    reason: "unrecognized",
    http: "unrecognized"
  } : null;
}
var vdp,
  _dp,
  bdp,
  ydp,
  Sdp,
  ihr,
  kdp,
  wdp = W({
    "mint-fault.ts"() {
      "use strict";

      I(), nhr(), vdp = ["not_configured", "unsupported_model", "rejected", "unreachable", "malformed_response"], _dp = ["429", "401", "403", "503"], bdp = "voice_mint_refusal", ydp = "voice_mint_limit", Sdp = "daily", ihr = "voice_mint_", kdp = (() => {
        const e = new Map();
        for (const t of vdp) {
          e.set(`${ihr}${t}`, {
            reason: t,
            http: "absent"
          });
          for (const n of _dp) e.set(`${ihr}${t}_${n}`, {
            reason: t,
            http: n
          });
        }
        return e;
      })();
    }
  }),
  b8o,
  Cdp,
  y8o = W({
    "async-update.ts"() {
      "use strict";

      I(), dst(), Pz(), b8o = class {
        static frame({
          topic: e,
          eventId: t,
          texts: n,
          atMs: i
        }) {
          return {
            type: "async_update.add",
            event_id: t,
            async_update: {
              topic: e,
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
      }, Cdp = class kri {
        static TOPIC = l8o;
        static CHAR_LIMIT = N2e;
        static EVENT_ID_PREFIX = "written-turn";
        static eventId(t) {
          return `${kri.EVENT_ID_PREFIX}-${t}`;
        }
        static rides(t) {
          return t === "async-update";
        }
        static frame({
          entryId: t,
          text: n,
          atMs: i
        }) {
          return b8o.frame({
            topic: kri.TOPIC,
            eventId: kri.eventId(t),
            texts: [n.slice(0, kri.CHAR_LIMIT)],
            atMs: i
          });
        }
      };
    }
  }),
  Tdp,
  Edp = W({
    "response-cancel.ts"() {
      "use strict";

      I(), Tdp = class SZm {
        static EVENT_ID_PREFIX = "response_cancel.";
        static frame(t) {
          return {
            type: "response.cancel",
            event_id: `${SZm.EVENT_ID_PREFIX}${t}`
          };
        }
      };
    }
  }),
  Idp,
  xdp,
  vZt,
  k7n = W({
    "seeded-nudge.ts"() {
      "use strict";

      I(), dst(), Pz(), y8o(), Idp = {
        ack: k9,
        progress: k9,
        outcome: k9,
        overheard: hst
      }, xdp = "{}", vZt = class jlt {
        static SEEDED_TOOL = k9;
        static OVERHEARD_TOOL = hst;
        static CALL_ID_PREFIX = "seeded-nudge";
        static callId(t) {
          return `${jlt.CALL_ID_PREFIX}-${t}`;
        }
        static seededTool(t) {
          return Idp[t];
        }
        static progressNote({
          kind: t,
          texts: n,
          atMs: i
        }) {
          const r = new Date(i).toISOString().replace(/\.\d{3}Z$/, "Z");
          return t === "overheard" ? {
            status: "in progress",
            steps: n,
            at: r
          } : {
            status: "landed",
            updates: n,
            at: r
          };
        }
        static isNudgeKind(t) {
          return t === "ack" || t === "progress" || t === "outcome" || t === "overheard";
        }
        static SPOKEN_KINDS = ["progress", "outcome"];
        static OVERHEARD_CHAR_LIMIT = N2e;
        static earnsASpokenTurn({
          kind: t
        }) {
          return jlt.SPOKEN_KINDS.includes(t);
        }
        static delivery(t, n) {
          return jlt.earnsASpokenTurn(t) ? n === "async-update" ? "orchestrated" : "asked" : "filed";
        }
        static frames(t, n) {
          return jlt.delivery(t, n) === "orchestrated" ? [b8o.frame({
            topic: k9,
            eventId: t.callId,
            texts: t.texts,
            atMs: t.atMs
          })] : jlt.pair(t);
        }
        static pair({
          callId: t,
          kind: n,
          texts: i,
          atMs: r
        }) {
          return [{
            type: "conversation.item.create",
            item: {
              type: "function_call",
              name: jlt.seededTool(n),
              call_id: t,
              arguments: xdp
            }
          }, {
            type: "conversation.item.create",
            item: {
              type: "function_call_output",
              call_id: t,
              output: JSON.stringify(jlt.progressNote({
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
function Adp(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Rdp(e, t) {
  if (typeof t != "string") return "absent";
  const n = t.trim().toLowerCase();
  return e.find(i => i === n) ?? "unrecognized";
}
function GK_(e) {
  return typeof e != "string" ? "absent" : Fdp.find(([t]) => e.startsWith(t))?.[1] ?? "unrecognized";
}
function jK_(e) {
  const t = Adp(e) && Adp(e.error) ? e.error : null,
    n = t?.message;
  return {
    fault: {
      vendorClass: Rdp(Mdp, t?.type),
      vendorCode: Rdp(Ddp, t?.code),
      about: GK_(t?.event_id)
    },
    detail: typeof n == "string" ? n : null
  };
}
function VK_(e, t) {
  return {
    kind: "socket",
    close: typeof e == "number" && Number.isInteger(e) ? fdp(Pdp, String(e)) : "absent",
    clean: typeof t == "boolean" ? t : "absent"
  };
}
var Mdp,
  Ddp,
  Pdp,
  Ldp,
  S8o,
  k8o,
  Ndp,
  Odp,
  Fdp,
  w8o = W({
    "protocol-fault.ts"() {
      "use strict";

      I(), y8o(), nhr(), Edp(), k7n(), Mdp = ["invalid_request_error", "server_error", "authentication_error", "rate_limit_error"], Ddp = ["internal_error", "async_not_enabled", "invalid_request_error", "missing_tool_call_results"], Pdp = ["1008", "1006", "1011", "1000"], Ldp = {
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
      }, S8o = Object.keys(Ldp), k8o = ["session.update", "input_audio_buffer.append", "conversation.item.create", "conversation.item.truncate", "response.create", "response.cancel", "async_update.add"], Ndp = ["error", "close"], Odp = ["running", "suspended", "closed", "interrupted"], Fdp = [[`${Cdp.EVENT_ID_PREFIX}-`, "async_update_add"], [`${vZt.CALL_ID_PREFIX}-`, "async_update_add"], [Tdp.EVENT_ID_PREFIX, "response_cancel"]];
    }
  });
function C8o(e) {
  return typeof e == "number" && Number.isSafeInteger(e) && e >= 0;
}