function peb(t) {
  switch (t.delivery) {
    case aQt.ACCEPTED_BOX:
    case aQt.ACCEPTED_TEMPORAL:
    case aQt.DUPLICATE:
      return DLc;
    case aQt.REFUSED:
      return {
        kind: "refused",
        code: t.refusal?.failureCode ?? "refused",
        message: t.refusal?.message ?? `${ok} refused the message`
      };
    default:
      return {
        kind: "failed",
        error: new Error(`${ok} returned an unknown delivery (${t.delivery})`),
        mayBeStored: !0
      };
  }
}
function zWs(t, e) {
  return {
    kind: "failed",
    error: e8n(t),
    mayBeStored: e
  };
}
function XJT(t) {
  return t.kind === "refused" ? t.message : t.error.message;
}
function meb(t) {
  return t instanceof Ts ? t.code === tr.Unavailable && !t.metadata.has("retry-after") : !0;
}
function feb(t) {
  const e = t.createInstance(gb, {
    service: i3l
  });
  return t.createInstance(dGi, e);
}
var DLc,
  geb,
  VWs,
  dGi,
  NLc = L({
    "main-bot-service.js"() {
      "use strict";

      E(), Gd(), x0g(), CSs(), Ve(), cC(), Cu(), xc(), dy(), zie(), qWs(), heb(), DLc = {
        kind: "accepted"
      }, geb = {
        kind: "pending"
      }, VWs = "[glass main-bot]", dGi = class extends at {
        constructor(t, e, n) {
          super(), this.notificationService = e, this.logService = n, this.transcripts = new Map(), this.transcriptTransport = {
            watch: (i, r) => this.watchTranscript(i, r),
            list: (i, r) => this.listTranscriptEntries(i, r)
          }, this.backendClient = this._register(t);
        }
        logTranscript(t) {
          this.logService.debug(`${VWs} ${t}`);
        }
        openTranscript(t) {
          let e = this.transcripts.get(t);
          return e === void 0 && (e = new MLc({
            agentId: t,
            transport: this.transcriptTransport,
            log: n => this.logTranscript(n)
          }), this._store.isDisposed ? e.dispose() : this.transcripts.set(t, e)), e;
        }
        releaseTranscript(t) {
          const e = this.transcripts.get(t);
          e !== void 0 && (this.transcripts.delete(t), e.dispose());
        }
        forgetUser() {
          for (const t of [...this.transcripts.keys()]) this.releaseTranscript(t);
        }
        dispose() {
          this.forgetUser(), super.dispose();
        }
        async *watchTranscript(t, e) {
          yield* (await this.backendClient.get()).watchGrokBotTranscripts(t, {
            signal: e
          });
        }
        async listTranscriptEntries(t, e) {
          return (await this.backendClient.get()).listGrokBotTranscriptEntries(t, {
            signal: e
          });
        }
        async markRead(t) {
          try {
            await (await this.backendClient.get()).setGrokBotAgentClientState(new yDl({
              agentId: t,
              markRead: !0
            }));
          } catch (e) {
            this.logService.warn(`${VWs} mark read failed`, e);
          }
        }
        async ensure() {
          let t;
          try {
            ({
              agent: t
            } = await (await this.backendClient.get()).ensureGrokBotCursorMainBot(new n3l()));
          } catch (e) {
            throw e8n(e);
          }
          if (t === void 0) throw new Error("EnsureGrokBotCursorMainBot returned no agent");
          return t;
        }
        notifyUnsent(t) {
          this.notificationService.notify({
            severity: ii.Error,
            message: `Message to ${ok} not sent: ${t}`,
            id: lm.mainBotSendFailed
          });
        }
        async interrupt(t) {
          try {
            await (await this.backendClient.get()).interruptGrokBotAgentRun(new ODl({
              agentId: t,
              reason: "glass:stop"
            }));
          } catch (e) {
            this.logService.warn(`${VWs} interrupt failed`, e);
          }
        }
        async send(t) {
          const {
            agentId: e
          } = t;
          let n;
          try {
            n = await this.backendClient.get();
          } catch (r) {
            return zWs(r, !1);
          }
          const i = new NDl({
            agentId: e,
            messageId: t.messageId,
            text: t.text,
            richText: t.richText,
            sentAtMs: BigInt(Date.now()),
            attachmentPaths: [],
            attachmentNames: [],
            source: dDl.GLASS,
            ...(t.replyToId === void 0 ? {} : {
              replyToId: t.replyToId
            })
          });
          try {
            const r = await n.sendGrokBotUserMessage(i);
            return this.noteServerAnswered(e), peb(r);
          } catch (r) {
            return meb(r) ? this.resolveLostSend(n, i, e8n(r)) : zWs(r, !1);
          }
        }
        noteServerAnswered(t) {
          this.transcripts.get(t)?.reconnectNow();
        }
        async resolveLostSend(t, e, n) {
          let i;
          try {
            i = await t.getGrokBotSendStatus(new LDl({
              agentId: e.agentId,
              messageId: e.messageId
            }));
          } catch (r) {
            return zWs(r, !0);
          }
          switch (this.noteServerAnswered(e.agentId), i.status) {
            case VDn.ACCEPTED:
            case VDn.PENDING:
              return DLc;
            case VDn.REJECTED:
              return {
                kind: "refused",
                code: i.rejectionCode ?? "rejected",
                message: n.message
              };
            case VDn.NOT_FOUND:
              try {
                return peb(await t.sendGrokBotUserMessage(e));
              } catch (r) {
                return zWs(r, meb(r));
              }
            default:
              return geb;
          }
        }
      }, dGi = Ae([F(1, el), F(2, Lc)], dGi);
    }
  });
import { c as LLc } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useCallback as QJT, useEffect as ZJT, useRef as KWs, useState as veb, useTransition as JJT } from "./react-runtime/react/esm-index-production.js";
function _eb() {
  const [t, e] = JJT(),
    n = KWs(!1),
    i = QJT((r, s) => n.current ? !1 : (n.current = !0, e(async () => {
      let o;
      try {
        o = await r();
      } finally {
        n.current = !1;
      }
      s !== void 0 && e(() => s(o));
    }), !0), [e]);
  return {
    isPending: t,
    run: i
  };
}
function eeE(t, e) {
  return t.generation === 0 || e === 0 || t.generation === e;
}
async function teE(t) {
  try {
    return await t, !0;
  } catch (e) {
    if (Ra(e)) return !1;
    throw e;
  }
}
function neE() {
  const t = LLc(2),
    e = KWs(Qs.None);
  let n, i;
  return t[0] === Symbol.for("react.memo_cache_sentinel") ? (n = r => {
    const s = new Al();
    e.current = s.token, r.add(On(() => s.dispose(!0)));
  }, i = [], t[0] = n, t[1] = i) : (n = t[0], i = t[1]), cx(n, i), e;
}
function beb(t) {
  const e = LLc(3),
    n = KWs(t);
  let i, r;
  return e[0] !== t ? (i = () => {
    n.current = t;
  }, r = [t], e[0] = t, e[1] = i, e[2] = r) : (i = e[1], r = e[2]), ZJT(i, r), n;
}
function ieE(t, e) {
  return t.some(n => n.kind === "pending" && n.messageId === e && n.state === "unconfirmed");
}
function yeb(t) {
  const e = LLc(36),
    {
      service: n,
      confirmedAgentId: i,
      addOptimisticSend: r,
      dispatch: s,
      sends: o,
      generation: a,
      promptInputRef: l,
      visible: c,
      unconfirmedWaitMs: u
    } = t,
    d = u === void 0 ? RLc : u,
    [h, p] = veb(void 0),
    [f, g] = veb(void 0);
  let _;
  e[0] !== a ? (_ = z => {
    g(z === void 0 ? void 0 : {
      entryId: z,
      generation: a
    });
  }, e[0] = a, e[1] = _) : _ = e[1];
  const b = _,
    {
      isPending: y,
      run: S
    } = _eb();
  let k;
  e[2] === Symbol.for("react.memo_cache_sentinel") ? (k = new Set(), e[2] = k) : k = e[2];
  const w = KWs(k),
    T = neE(),
    I = beb(c),
    A = beb(o);
  let P;
  e[3] !== a || e[4] !== f ? (P = f === void 0 || !eeE(f, a) ? void 0 : f.entryId, e[3] = a, e[4] = f, e[5] = P) : P = e[5];
  const M = P;
  let N;
  e[6] !== A || e[7] !== s || e[8] !== T || e[9] !== n || e[10] !== I || e[11] !== d ? (N = (z, K, G) => {
    if (K.kind === "failed" && K.mayBeStored) {
      p(void 0), s({
        type: "send-unconfirmed",
        send: z,
        unconfirmed: {
          error: K.error,
          expiresAtMs: Date.now() + d
        },
        generation: G
      }), teE(pd(d, T.current)).then(Q => {
        if (!Q) return;
        const X = ieE(A.current, z.messageId);
        s({
          type: "send-unconfirmed-expired",
          messageId: z.messageId
        }), X && !I.current && n.notifyUnsent(K.error.message);
      });
      return;
    }
    if (p(K.kind === "accepted" ? void 0 : K), K.kind === "accepted" || K.kind === "pending") {
      s({
        type: "send-settled",
        send: z,
        state: K.kind,
        generation: G
      });
      return;
    }
    const Y = XJT(K);
    s({
      type: "send-failed",
      send: z,
      reason: Y
    }), (T.current.isCancellationRequested || !I.current) && n.notifyUnsent(Y);
  }, e[6] = A, e[7] = s, e[8] = T, e[9] = n, e[10] = I, e[11] = d, e[12] = N) : N = e[12];
  const O = N;
  let U;
  e[13] !== r || e[14] !== i || e[15] !== a || e[16] !== l || e[17] !== M || e[18] !== S || e[19] !== n || e[20] !== O ? (U = z => {
    if (!z.hasText || i === void 0) return !1;
    const K = i,
      G = M,
      Y = a,
      Q = {
        messageId: xi(),
        text: z.text,
        richText: z.richText,
        sentAtMs: Date.now(),
        ...(G === void 0 ? {} : {
          replyToId: G
        })
      };
    return S(() => (r({
      kind: "pending",
      ...Q,
      state: "sending"
    }), n.send({
      agentId: K,
      messageId: Q.messageId,
      text: z.text,
      richText: z.richText,
      replyToId: G
    })), ee => O(Q, ee, Y)) ? (l.current?.clear(), g(void 0), !0) : !1;
  }, e[13] = r, e[14] = i, e[15] = a, e[16] = l, e[17] = M, e[18] = S, e[19] = n, e[20] = O, e[21] = U) : U = e[21];
  const j = U;
  let $;
  e[22] !== i || e[23] !== s || e[24] !== a || e[25] !== o || e[26] !== n || e[27] !== O ? ($ = z => {
    const K = o.find(X => X.kind === "pending" && X.messageId === z && X.state === "failed");
    if (K === void 0 || i === void 0 || w.current.has(z)) return !1;
    const G = i;
    w.current.add(z);
    const Y = WWs(K),
      Q = a;
    return s({
      type: "send-retried",
      messageId: z
    }), n.send({
      agentId: G,
      messageId: z,
      text: Y.text,
      richText: Y.richText,
      replyToId: Y.replyToId
    }).then(X => O(Y, X, Q)).finally(() => w.current.delete(z)), !0;
  }, e[22] = i, e[23] = s, e[24] = a, e[25] = o, e[26] = n, e[27] = O, e[28] = $) : $ = e[28];
  const H = $;
  let W;
  return e[29] !== y || e[30] !== h || e[31] !== M || e[32] !== H || e[33] !== b || e[34] !== j ? (W = {
    submit: j,
    retry: H,
    isPending: y,
    lastOutcome: h,
    replyToId: M,
    setReplyToId: b
  }, e[29] = y, e[30] = h, e[31] = M, e[32] = H, e[33] = b, e[34] = j, e[35] = W) : W = e[35], W;
}
var Seb = L({
  "use-main-bot-submit.react.js"() {
    "use strict";

    E(), Xn(), fo(), bi(), Ve(), ta(), WA(), NLc(), hrn();
  }
});
import { c as YWs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as reE, useReducer as seE, useState as keb } from "./react-runtime/react/esm-index-production.js";
function oeE(t) {
  return t?.snapshot ?? J7n;
}
function aeE(t) {
  const e = YWs(12),
    {
      session: n
    } = t,
    [i, r] = seE(ILc, n, oeE);
  let s;
  e[0] !== n ? (s = p => {
    n === void 0 ? r(p) : n.dispatch(p);
  }, e[0] = n, e[1] = s) : s = e[1];
  const o = s;
  let a, l;
  e[2] !== n ? (a = p => {
    n !== void 0 && p.add(n.attach(r));
  }, l = [n], e[2] = n, e[3] = a, e[4] = l) : (a = e[3], l = e[4]), P6n(a, l);
  const c = i.live;
  let u, d;
  e[5] !== o || e[6] !== c ? (u = () => {
    if (c === void 0 || !c.working || c.staleAfterMs <= 0) return;
    const p = setTimeout(() => o({
      type: "live-stale",
      updatedAtMs: c.updatedAtMs
    }), aeb(c, Date.now()));
    return () => clearTimeout(p);
  }, d = [c, o], e[5] = o, e[6] = c, e[7] = u, e[8] = d) : (u = e[7], d = e[8]), reE(u, d);
  let h;
  return e[9] !== o || e[10] !== i ? (h = {
    state: i,
    dispatch: o
  }, e[9] = o, e[10] = i, e[11] = h) : h = e[11], h;
}
function leE(t, e) {
  if (e.length === 0) return BLc;
  const n = new Set(e.map(i => i.id));
  return t.filter(i => n.has(i.id));
}
function ceE(t, e) {
  return t.length === e.length && t.every((n, i) => n === e[i]);
}
function ueE(t) {
  const e = t.filter(n => n.status.value === "in_progress");
  return e.length === 0 ? ULc : new Set(e);
}
function deE(t, e) {
  return t.size === e.size && [...t].every(n => e.has(n));
}
function web(t) {
  return t === "done" || t === "error";
}
function heE(t, e, n) {
  const i = [...t].filter(r => e.has(r));
  return n !== void 0 && e.has(n) && !t.has(n) && i.push(n), i.length === t.size && i.every(r => t.has(r)) ? t : i.length === 0 ? jLc : new Set(i);
}
function peE(t, e) {
  const n = YWs(4),
    [i, r] = keb(Eeb);
  let s, o;
  return n[0] !== e || n[1] !== t ? (s = a => {
    const l = new Map(t.map(meE)),
      c = new Set(l.values()),
      u = d => {
        const h = ueE(e);
        r(p => {
          const f = deE(p.running, h) ? p.running : h,
            g = heE(p.ended, c, d);
          return f === p.running && g === p.ended ? p : {
            running: f,
            ended: g
          };
        });
      };
    u(void 0);
    for (const d of e) {
      let h = d.status.value;
      a.add(d.status.onChange(() => {
        const p = d.status.value;
        u(!web(h) && web(p) ? l.get(d.id) : void 0), h = p;
      }));
    }
  }, o = [t, e], n[0] = e, n[1] = t, n[2] = s, n[3] = o) : (s = n[2], o = n[3]), P6n(s, o), i;
}
function meE(t) {
  return [t.id, t.since];
}
function feE(t) {
  const e = YWs(12),
    n = kdt(),
    i = Gm(t.length === 0 ? void 0 : n?.agents) ?? BLc;
  let r;
  e[0] !== i || e[1] !== t ? (r = leE(i, t), e[0] = i, e[1] = t, e[2] = r) : r = e[2];
  const s = OLc(r, ceE),
    {
      running: o,
      ended: a
    } = peE(t, s);
  let l;
  e[3] !== s ? (l = new Map(s.map(veE)), e[3] = s, e[4] = l) : l = e[4];
  const c = l;
  let u;
  e[5] !== t ? (u = new Map(t.map(geE)), e[5] = t, e[6] = u) : u = e[6];
  const d = u;
  let h;
  return e[7] !== a || e[8] !== c || e[9] !== o || e[10] !== d ? (h = p => {
    const f = d.get(p),
      g = f === void 0 ? void 0 : c.get(f);
    return g === void 0 ? void 0 : {
      active: o.has(g) && !a.has(p),
      name: g.name.value,
      header: g
    };
  }, e[7] = a, e[8] = c, e[9] = o, e[10] = d, e[11] = h) : h = e[11], h;
}
function geE(t) {
  return [t.since, t.id];
}
function veE(t) {
  return [t.id, t];
}
function _eE(t, e) {
  const n = t.flatMap(i => {
    const r = e(i.since);
    return r?.active === !0 ? [{
      id: i.id,
      name: i.name || r.name,
      header: r.header
    }] : [];
  });
  return n.length === 0 ? Ceb : n;
}
function beE(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.id === r.id && n.name === r.name && n.since === r.since;
  });
}
function OLc(t, e) {
  const [n, i] = keb(t);
  return n !== t && !e(n, t) ? (i(t), t) : n;
}
function yeE(t, e) {
  return t.length === e.length && t.every((n, i) => {
    const r = e[i];
    return r !== void 0 && n.id === r.id && n.name === r.name && n.header === r.header;
  });
}
function FLc(t, e) {
  const n = YWs(5);
  let i;
  n[0] !== t ? (i = PQ_(t), n[0] = t, n[1] = i) : i = n[1];
  const r = OLc(i, beE),
    s = feE(e === void 0 ? r : Teb),
    o = e ?? s;
  let a;
  return n[2] !== o || n[3] !== r ? (a = _eE(r, o), n[2] = o, n[3] = r, n[4] = a) : a = n[4], OLc(a, yeE);
}
var BLc,
  ULc,
  jLc,
  Ceb,
  Teb,
  Eeb,
  $Lc = L({
    "use-main-bot-transcript.react.js"() {
      "use strict";

      E(), WA(), CL(), kd(), irn(), hrn(), BLc = [], ULc = new Set(), jLc = new Set(), Ceb = [], Teb = [], Eeb = {
        running: ULc,
        ended: jLc
      };
    }
  });
import { c as SeE } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useEffect as keE, useImperativeHandle as weE, useOptimistic as CeE, useRef as Ieb } from "./react-runtime/react/esm-index-production.js";
import { jsx as hGi } from "./react-runtime/react/esm-jsx-runtime-production.js";
function TeE(t, e) {
  return t.phase === "refused" ? {
    kind: "refused",
    message: t.refusalMessage ?? "",
    reopen: e
  } : Reb.has(t.phase) ? Aeb : xeb;
}
function EeE(t, e) {
  return [...t, e];
}
function IeE(t) {
  return t?.kind === "pending" ? t : void 0;
}
function xeE(t) {
  const e = SeE(73),
    {
      conversations: n,
      confirmedAgentId: i,
      ready: r,
      session: s,
      transcriptRef: o,
      draftRef: a,
      visible: l
    } = t,
    c = n.botHarness;
  let u;
  e[0] !== s ? (u = () => s?.reopen(), e[0] = s, e[1] = u) : u = e[1];
  const d = u,
    h = Ieb(null),
    p = Ieb(null);
  let f;
  e[2] !== s ? (f = {
    session: s
  }, e[2] = s, e[3] = f) : f = e[3];
  const {
      state: g,
      dispatch: _
    } = aeE(f),
    [b, y] = CeE(g.sends, EeE),
    S = FLc(g.rows),
    k = jWs(g, b, S),
    {
      rows: w
    } = g;
  let T, I;
  e[4] !== w ? (T = () => ({
    latestRequestId: () => wNc(w)
  }), I = [w], e[4] = w, e[5] = T, e[6] = I) : (T = e[5], I = e[6]), weE(o, T, I);
  let A;
  e[7] !== y || e[8] !== i || e[9] !== _ || e[10] !== c || e[11] !== g.generation || e[12] !== g.sends || e[13] !== l ? (A = {
    service: c,
    confirmedAgentId: i,
    addOptimisticSend: y,
    dispatch: _,
    sends: g.sends,
    generation: g.generation,
    promptInputRef: h,
    visible: l
  }, e[7] = y, e[8] = i, e[9] = _, e[10] = c, e[11] = g.generation, e[12] = g.sends, e[13] = l, e[14] = A) : A = e[14];
  const {
    submit: P,
    retry: M,
    isPending: N,
    lastOutcome: O,
    replyToId: U,
    setReplyToId: j
  } = yeb(A);
  let $;
  e[15] !== O ? ($ = IeE(O), e[15] = O, e[16] = $) : $ = e[16];
  const H = $,
    W = Q8();
  let z;
  e[17] !== _ || e[18] !== W ? (z = () => {
    const ye = Date.now();
    _({
      type: "send-started",
      atMs: ye
    }), W.schedule(() => _({
      type: "turn-wait-ended",
      untilMs: ye + uGi
    }), uGi);
  }, e[17] = _, e[18] = W, e[19] = z) : z = e[19];
  const K = z;
  let G;
  e[20] !== K || e[21] !== P ? (G = ye => P(ye) ? (K(), p.current?.scrollToBottom("instant"), !0) : !1, e[20] = K, e[21] = P, e[22] = G) : G = e[22];
  const Y = G;
  let Q;
  e[23] !== j ? (Q = ye => {
    j(ye), h.current?.focus();
  }, e[23] = j, e[24] = Q) : Q = e[24];
  const X = Q;
  let ee;
  e[25] !== M || e[26] !== K ? (ee = ye => {
    M(ye) && K();
  }, e[25] = M, e[26] = K, e[27] = ee) : ee = e[27];
  const te = ee;
  let ie;
  e[28] !== i || e[29] !== _ || e[30] !== c || e[31] !== W ? (ie = () => {
    W.cancel(), _({
      type: "turn-wait-ended"
    }), i !== void 0 && c.interrupt(i);
  }, e[28] = i, e[29] = _, e[30] = c, e[31] = W, e[32] = ie) : ie = e[32];
  const re = ie;
  let se, oe;
  e[33] !== i || e[34] !== c || e[35] !== l ? (se = () => {
    xWs(l, i, ye => {
      c.markRead(ye);
    });
  }, oe = [l, i, c], e[33] = i, e[34] = c, e[35] = l, e[36] = se, e[37] = oe) : (se = e[36], oe = e[37]), keE(se, oe);
  let le;
  e[38] !== i || e[39] !== c || e[40] !== l ? (le = () => {
    xWs(l, i, ye => {
      c.markRead(ye);
    });
  }, e[38] = i, e[39] = c, e[40] = l, e[41] = le) : le = e[41];
  const ce = le;
  let ae;
  e[42] !== H ? (ae = H === void 0 ? null : hGi("div", {
    className: "glass-78zum5 glass-dt5ytf glass-1cy8zhl glass-ehausa glass-mpze1h glass-1xlntvz",
    "data-component": "main-bot-composer-band",
    children: hGi("div", {
      "data-component": "main-bot-pending-send-tray",
      children: hGi(bCn, {
        title: HLc
      })
    })
  }), e[42] = H, e[43] = ae) : ae = e[43];
  const de = ae,
    ue = dLc,
    pe = IJT,
    me = U === void 0 ? void 0 : k.quoteOf(U);
  let fe;
  e[44] !== j ? (fe = () => j(void 0), e[44] = j, e[45] = fe) : fe = e[45];
  let be;
  e[46] !== me || e[47] !== fe ? (be = {
    quote: me,
    cancel: fe
  }, e[46] = me, e[47] = fe, e[48] = be) : be = e[48];
  let ge;
  e[49] !== pe || e[50] !== de || e[51] !== a || e[52] !== re || e[53] !== Y || e[54] !== N || e[55] !== k || e[56] !== r || e[57] !== be || e[58] !== l ? (ge = hGi(pe, {
    band: de,
    draftRef: a,
    isRunning: k.isGenerating,
    isSubmitPending: N,
    onStop: re,
    onSubmit: Y,
    promptInputRef: h,
    ready: r,
    reply: be,
    visible: l
  }), e[49] = pe, e[50] = de, e[51] = a, e[52] = re, e[53] = Y, e[54] = N, e[55] = k, e[56] = r, e[57] = be, e[58] = l, e[59] = ge) : ge = e[59];
  let _e;
  e[60] !== d || e[61] !== s || e[62] !== g ? (_e = s === void 0 ? void 0 : {
    initialReplay: s.initialReplay,
    status: TeE(g, d)
  }, e[60] = d, e[61] = s, e[62] = g, e[63] = _e) : _e = e[63];
  let Ee;
  return e[64] !== ue || e[65] !== n || e[66] !== ce || e[67] !== X || e[68] !== te || e[69] !== k || e[70] !== ge || e[71] !== _e ? (Ee = hGi(ue, {
    composer: ge,
    conversations: n,
    navigationRef: p,
    onFocusIn: ce,
    onReply: X,
    onRetry: te,
    projection: k,
    transcript: _e
  }), e[64] = ue, e[65] = n, e[66] = ce, e[67] = X, e[68] = te, e[69] = k, e[70] = ge, e[71] = _e, e[72] = Ee) : Ee = e[72], Ee;
}
var HLc,
  xeb,
  Aeb,
  Reb,
  Peb = L({
    "bot-harness-conversation.react.js"() {
      "use strict";

      E(), Rt(), zie(), QNc(), irn(), BJ_(), yLc(), TLc(), hrn(), Seb(), $Lc(), HLc = `${ok} may not have received the message`, xeb = {
        kind: "live"
      }, Aeb = {
        kind: "reading"
      }, Reb = new Set(["connecting", "replaying", "rehydrating"]);
    }
  });
function WLc(t, e) {
  const n = new Map();
  for (const a of e) n.set(a, (n.get(a) ?? 0) + 1);
  const i = [];
  let r = {
    id: XWs,
    byUser: !1,
    start: 0
  };
  const s = (a, l, c) => {
      (r.id !== XWs || c > r.start) && i.push({
        ...r,
        end: c
      }), r = {
        id: a,
        byUser: l,
        start: c
      };
    },
    o = (a, l) => {
      const c = n.get(a) ?? 0;
      for (let u = 1; u <= c; u += 1) s(`retry:${a}:${u}`, r.byUser, l);
    };
  o("", 0);
  for (let a = 0, l = t.length; a < l; a += 1) {
    const c = t[a];
    c.opensTurn === !0 && s(`turn:${c.bubbleId}`, !0, a), o(c.bubbleId, a + 1);
  }
  return s(XWs, !1, t.length), i;
}
function AeE(t) {
  return t.status === "expired" ? "timeout" : t.errorCode === j1r ? "usage-limit" : "internal";
}
function GLc(t) {
  const e = t.streamError;
  return e?.kind === "terminal" ? {
    kind: "failed",
    code: AeE(e)
  } : t.stopped ? Oeb : void 0;
}
function Meb(t, e) {
  return t === void 0 || e === void 0 ? t === e : t.kind === "stopped" || e.kind === "stopped" ? t.kind === e.kind : t.code === e.code;
}
function ReE(t) {
  switch (t?.kind) {
    case "send-message":
    case "omitted":
      return !0;
    case "message":
      return t.fromAgent !== void 0;
    default:
      return !1;
  }
}
function PeE(t, e) {
  for (let n = e.start; n < e.end; n += 1) if (ReE(t.bubbles[n].view)) return !0;
  return !1;
}
function MeE(t, e) {
  for (let n = e.start; n < e.end; n += 1) if (t.bubbles[n].failed === !0) return !0;
  return !1;
}
function DeE(t, e, n, i) {
  const r = WLc(t.bubbles, e.retryAnchors),
    s = [];
  return r.forEach((o, a) => {
    const l = a === r.length - 1;
    if (l && n) return;
    const c = (l ? GLc(t) : void 0) ?? e.outcomes.get(o.id) ?? (MeE(t, o) ? Feb : void 0);
    let u;
    if (c !== void 0) u = c.kind === "stopped" ? "stopped" : c.code;else if (o.byUser && !PeE(t, o)) u = "unknown";else return;
    const d = l && u !== "stopped" && i !== void 0;
    s.push({
      failure: {
        turnId: o.id,
        code: u,
        failedAtMs: 0,
        ...(d ? {
          retry: i
        } : {})
      },
      anchorSeq: o.end
    });
  }), s;
}
function Deb(t, e, n) {
  const i = WLc(e.bubbles, t.retryAnchors).at(-1);
  return i === void 0 || Meb(t.outcomes.get(i.id), n) ? t : {
    ...t,
    outcomes: new Map(t.outcomes).set(i.id, n)
  };
}
function Neb(t, e) {
  const n = GLc(e);
  return Meb(n, t.lastLive) ? t : {
    history: n === void 0 ? t.history : Deb(t.history, e, n),
    lastLive: n
  };
}
function Leb(t, e) {
  const n = GLc(e),
    i = n === void 0 ? t.history : Deb(t.history, e, n);
  return {
    history: {
      ...i,
      retryAnchors: [...i.retryAnchors, e.bubbles.at(-1)?.bubbleId ?? ""]
    },
    lastLive: void 0
  };
}
var Oeb,
  Feb,
  qLc,
  XWs,
  QWs,
  zLc = L({
    "cloud-turn-history.js"() {
      "use strict";

      E(), _a(), Oeb = {
        kind: "stopped"
      }, Feb = {
        kind: "failed",
        code: "internal"
      }, qLc = {
        retryAnchors: [],
        outcomes: new Map()
      }, XWs = "opening", QWs = {
        history: qLc,
        lastLive: void 0
      };
    }
  });
function NeE(t) {
  if (t.isDisplayOnly === !0) return !1;
  if (t.type !== qr.AI) return t.type === qr.HUMAN;
  const e = t.grouping;
  if (e?.capabilityType === lo.THINKING) return !1;
  const n = e?.toolCallCase;
  return n === void 0 || n === pGi || n === XLc;
}
function Beb(t) {
  return t.type === qr.HUMAN || t.grouping?.toolCallCase === pGi;
}
function LeE(t) {
  const e = t?.toolFormerData;
  return e?.tool === St.TASK_V2 && axi(e);
}
function Ueb(t, e) {
  const n = t.grouping;
  return t.type === qr.AI && n?.toolFormerStatus === "loading" && n.toolCallCase !== pGi && !LeE(e);
}
function OeE(t) {
  if (t.text.trim() !== "") return t.text;
  const e = t.richText?.trim();
  return e === void 0 || e === "" ? t.text : Sts(e) ?? e;
}
function Fee(t) {
  return t === void 0 || t === "" ? void 0 : t;
}
function jeb(t) {
  const e = Fee(t.requestId),
    n = Fee(t.replyTo);
  return {
    ...(e === void 0 ? {} : {
      requestId: e
    }),
    ...(n === void 0 ? {} : {
      replyTo: n
    })
  };
}
function VLc(t, e, n) {
  return {
    kind: "message",
    role: "user",
    content: e,
    fromAgent: t,
    suppressed: !1,
    isStreaming: !1,
    ...jeb(n)
  };
}
function FeE(t) {
  const e = AQa(t);
  if (e !== void 0) {
    const r = e.message?.trim() ?? "";
    if (r === "") return;
    const s = Fee(e.title?.replace(zeb, "").trim()) ?? ZWs;
    return VLc({
      id: e.agentId,
      name: s,
      kind: t8n
    }, r, t);
  }
  const n = xQa(t);
  if (n?.detail === void 0) return;
  const i = Fee(n.metadataTitle) ?? Fee(n.title) ?? ZWs;
  return VLc({
    id: n.taskId,
    name: i,
    kind: t8n
  }, n.detail, t);
}
function BeE(t, e) {
  const n = OeE(e),
    i = e.sender;
  return i !== void 0 && (i.kind === eoi.PROJECT || i.kind === eoi.AGENT) && i.id !== "" ? VLc({
    id: i.id,
    name: i.displayName,
    kind: t8n
  }, n, e) : e.isSimulatedMsg === !0 ? FeE(e) ?? {
    ...$eb(t, e, n),
    suppressed: !0
  } : $eb(t, e, n);
}
function $eb(t, e, n) {
  const i = Fee(e.richText);
  return {
    kind: "message",
    role: "user",
    content: n,
    ...(i === void 0 ? {} : {
      richText: i
    }),
    clientNonce: t,
    suppressed: !1,
    isStreaming: !1,
    ...jeb(e)
  };
}
function UeE(t, e) {
  const n = e.toolCall?.tool;
  if (n?.case !== pGi) return;
  const {
      args: i,
      result: r
    } = n.value,
    s = e.status === "loading";
  if (!s && (e.status !== "completed" || r !== void 0 && r.result.case !== "success")) return;
  const o = i?.message,
    a = Fee(i?.replyTo),
    l = Fee(t.requestId),
    c = {
      ...(a === void 0 ? {} : {
        replyTo: a
      }),
      ...(l === void 0 ? {} : {
        requestId: l
      })
    };
  if (o?.case === "text") {
    const u = o.value.content.trim();
    return u === "" ? void 0 : {
      kind: "send-message",
      text: u,
      streaming: s,
      ...c
    };
  }
  if (o?.case === "attachment" && o.value.url !== "") {
    const {
      url: u,
      alt: d
    } = o.value;
    return {
      kind: "send-message",
      text: Fee(d?.trim()) ?? u,
      attachmentUrl: u,
      streaming: s,
      ...c
    };
  }
}
function jeE(t) {
  const e = t.toolCall?.tool;
  if (t.tool !== St.TASK_V2 || t.additionalData?.coordinatorWorker !== !0 || e?.case !== XLc) return;
  const {
    args: n,
    result: i
  } = e.value;
  if (t.name === qeb) {
    if (i?.result.case === "error") return;
    const s = Fee(n?.agentId);
    return s === void 0 ? void 0 : {
      id: s,
      name: "",
      kind: t8n
    };
  }
  const r = Fee(i?.result.case === "success" ? i.result.value.agentId : void 0);
  return r === void 0 ? void 0 : {
    id: r,
    name: n?.description.trim() ?? "",
    kind: t8n
  };
}
function $eE(t) {
  if (t.tool !== St.TASK_V2) return !1;
  const e = t.additionalData;
  return e?.backgroundCompletionStatus === void 0 && e?.terminationReason === void 0 && FPe(e?.status);
}
function HeE(t, e) {
  const n = UeE(t, e);
  if (n !== void 0) return n;
  const i = jeE(e);
  return i === void 0 ? void 0 : {
    kind: "message",
    role: "assistant",
    content: "",
    toAgent: i,
    suppressed: !1,
    isStreaming: !1
  };
}
function WeE(t, e) {
  const {
    bubbleId: n
  } = t;
  if (e.isDisplayOnly === !0) return {
    bubbleId: n
  };
  if (e.failedToLoad === !0) return Beb(t) ? {
    bubbleId: n,
    view: {
      kind: "notice",
      text: YLc
    }
  } : {
    bubbleId: n
  };
  switch (e.type) {
    case qr.HUMAN:
      return {
        bubbleId: n,
        view: BeE(n, e)
      };
    case qr.AI:
      {
        if (e.capabilityType === lo.THINKING) return {
          bubbleId: n
        };
        const i = e.toolFormerData;
        if (i !== void 0) {
          const r = HeE(e, i);
          if (r === void 0) return {
            bubbleId: n
          };
          const s = Fee(i.toolCallId);
          return {
            bubbleId: n,
            view: r,
            ...(s === void 0 ? {} : {
              entryId: s
            })
          };
        }
        return e.errorDetails === void 0 ? {
          bubbleId: n
        } : {
          bubbleId: n,
          failed: !0
        };
      }
    default:
      return {
        bubbleId: n
      };
  }
}
function GeE({
  view: t,
  entryId: e
}, n) {
  return n !== void 0 && e !== void 0 && t?.kind === "message" && t.toAgent !== void 0 ? {
    since: e,
    peer: t.toAgent,
    atWork: $eE(n)
  } : void 0;
}
function Heb(t, e) {
  const {
    view: n
  } = e;
  return t.type === qr.HUMAN && n?.kind === "message" && !n.suppressed && n.fromAgent === void 0 ? {
    ...e,
    opensTurn: !0
  } : e;
}
function qeE(t) {
  if (t === void 0) return;
  if (t.kind === "transient") return {
    kind: "transient"
  };
  const e = Fee(t.errorCode);
  return e === void 0 ? {
    kind: "terminal",
    status: t.status
  } : {
    kind: "terminal",
    status: t.status,
    errorCode: e
  };
}
function zeE(t) {
  const e = t.queueItems ?? [],
    n = [];
  for (const {
    id: i,
    query: r,
    richText: s,
    replyTo: o
  } of e) {
    const a = r.trim();
    a !== "" && n.push({
      id: i,
      text: a,
      ...(Fee(s) === void 0 ? {} : {
        richText: s
      }),
      ...(Fee(o) === void 0 ? {} : {
        replyTo: o
      })
    });
  }
  return n;
}
function KLc(t) {
  const e = t.fullConversationHeadersOnly,
    n = t.conversationMap,
    i = [],
    r = [],
    s = [];
  let o = !1;
  for (const a of e) {
    if (!NeE(a)) {
      o = o || Ueb(a, void 0), i.push({
        bubbleId: a.bubbleId
      });
      continue;
    }
    const l = n[a.bubbleId];
    if (o = o || Ueb(a, l), l === void 0 || l.isPlaceholder === !0) {
      s.push(a.bubbleId), i.push(Heb(a, Beb(a) ? {
        bubbleId: a.bubbleId,
        view: {
          kind: "omitted"
        }
      } : {
        bubbleId: a.bubbleId
      }));
      continue;
    }
    const c = WeE(a, l);
    i.push(Heb(a, c));
    const u = GeE(c, l.toolFormerData);
    u !== void 0 && r.push(u);
  }
  return s.reverse(), {
    bubbles: i,
    dispatches: r,
    missingBodyIds: s,
    queued: zeE(t),
    generating: t.status === "generating",
    stopped: t.status === "aborted",
    usingTool: o,
    streamError: qeE(t.cloudAgentStreamError)
  };
}
function VeE(t) {
  return {
    kind: "pending",
    messageId: t.id,
    text: t.text,
    ...(t.richText === void 0 ? {} : {
      richText: t.richText
    }),
    ...(t.replyTo === void 0 ? {} : {
      replyToId: t.replyTo
    }),
    sentAtMs: 0,
    state: "sending"
  };
}
function KeE(t, e) {
  if (e) return {
    working: !0,
    activity: t.usingTool ? "tool" : "thinking",
    retrying: !1,
    updatedAtMs: 0,
    staleAfterMs: 0
  };
}
function YeE(t, e) {
  return t.atWork && (e === void 0 || e.status.value === "in_progress");
}
function Web(t, e) {
  const n = new Map(t.map(r => [r.since, r])),
    i = new Map();
  for (const {
    peer: r
  } of t) {
    const s = Fee(r.name);
    s !== void 0 && !i.has(r.id) && i.set(r.id, s);
  }
  return r => {
    const s = n.get(r);
    if (s === void 0) return;
    const o = e(s.peer.id);
    return {
      active: YeE(s, o),
      name: Fee(s.peer.name) ?? Fee(o?.name.value.trim()) ?? i.get(s.peer.id) ?? ZWs,
      header: o
    };
  };
}
function Geb(t, e, n, i = qLc, r) {
  return {
    ...J7n,
    phase: "live",
    generation: 1,
    rows: e,
    sends: t.queued.map(VeE),
    failures: DeE(t, i, n, r),
    live: KeE(t, n)
  };
}
var YLc,
  pGi,
  XLc,
  qeb,
  zeb,
  ZWs,
  t8n,
  QLc = L({
    "cloud-transcript-entry.js"() {
      "use strict";

      E(), Su(), ju(), og(), Lu(), hbe(), rle(), Fbe(), KI(), hrn(), zLc(), YLc = "Unable to load this message.", pGi = "sendMessageToolCall", XLc = "taskToolCall", qeb = "send_to_agent", zeb = /^Message from worker:\s*/, ZWs = "Worker", t8n = "cloud-agent";
    }
  });
function ZLc(t) {
  return t instanceof Error ? t.message : String(t);
}
function XeE(t, e) {
  return t instanceof Ts ? t.code === tr.NotFound || t.code === tr.PermissionDenied || t.code === tr.Unauthenticated : e >= Xeb;
}
function Veb(t) {
  return Math.min(Yeb, Keb * 2 ** Math.max(0, t - 1));
}