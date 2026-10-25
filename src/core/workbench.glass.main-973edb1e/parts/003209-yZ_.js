function yZ_(t, e) {
  switch (t.kind) {
    case "row":
      return wZT(t.bubbleId, t.row.entry, e);
    case "pending-send":
      return [$Nc({
        bubbleId: t.bubbleId,
        text: t.send.text,
        richText: t.send.richText
      })];
    case "send-notice":
      return [_Z_({
        bubbleId: t.bubbleId,
        subtype: EWs,
        title: t.notice.text
      })];
    case "turn-failure":
      return t.failure.code === "stopped" ? [iGi({
        bubbleId: t.bubbleId,
        action: VNc.stopped
      })] : [_Z_({
        bubbleId: t.bubbleId,
        subtype: EWs,
        title: VNc[t.failure.code],
        ...(t.failure.retry === void 0 ? {} : {
          onRetry: t.failure.retry
        })
      })];
    case "reconnecting":
      return [{
        kind: "hostRow",
        id: t.bubbleId,
        sourceIds: [t.bubbleId],
        subtype: zNc,
        content: Q7n(khf, {
          error: {
            kind: "transient",
            errorMessage: qNc
          }
        })
      }];
    case "working":
      return [];
    case "intro":
      return [{
        kind: "hostRow",
        id: t.bubbleId,
        sourceIds: [t.bubbleId],
        subtype: SZ_,
        content: Q7n(INc, {})
      }];
  }
}
function CZT(t) {
  switch (t.kind) {
    case "row":
      return kZT(t.row.entry);
    case "pending-send":
      return !0;
    case "send-notice":
    case "turn-failure":
    case "working":
    case "reconnecting":
    case "intro":
      return !1;
  }
}
var qNc,
  EWs,
  zNc,
  SZ_,
  VNc,
  kZ_,
  wZ_,
  CZ_,
  TZ_ = L({
    "grok-bot-transcript-entries.react.js"() {
      "use strict";

      E(), lp(), zie(), irn(), $QT(), RNc(), dZT(), FNc(), TWs(), qNc = `Connection to ${ok} lost.`, EWs = "main-bot-error", zNc = "main-bot-reconnecting", SZ_ = "main-bot-intro", VNc = {
        internal: `${ok} hit an error`,
        timeout: `${ok} ran out of time`,
        "usage-limit": `${ok} is at its usage limit`,
        "rate-limit": `${ok} is rate limited`,
        "policy-blocked": "Blocked by your organization's policy",
        "policy-unavailable": "Your organization's policy check is unavailable",
        "region-unsupported": "This model isn't available in your region",
        unknown: `${ok} could not reply`,
        stopped: "Stopped"
      }, kZ_ = {
        kind: "main-bot"
      }, wZ_ = 2, CZ_ = "cloud-agent";
    }
  });
function EZ_(t) {
  return t instanceof Error ? t.message : String(t);
}
function TZT(t, e) {
  return Math.min(e, AZ_ * 2 ** Math.max(0, t - 1));
}
function IZ_(t) {
  return t instanceof Ts && (t.code === tr.Unavailable || t.code === tr.DeadlineExceeded) && t.findDetails(Mb).length === 0 && !t.metadata.has("retry-after");
}
function EZT(t) {
  return Math.min(FZ_, OZ_ * 2 ** Math.max(0, t - 1));
}
var KNc,
  xZ_,
  AZ_,
  RZ_,
  PZ_,
  MZ_,
  DZ_,
  NZ_,
  LZ_,
  IWs,
  OZ_,
  FZ_,
  BZ_,
  UZ_,
  YNc,
  XNc = L({
    "grok-bot-transcript-tail.js"() {
      "use strict";

      E(), Gd(), CSs(), qu(), qn(), Ns(), Xn(), Ve(), irn(), KNc = 500, xZ_ = 3e3, AZ_ = 1e3, RZ_ = 6e4, PZ_ = 5e3, MZ_ = 5e3, DZ_ = 6e4, NZ_ = 1e3, LZ_ = 500, IWs = 5, OZ_ = 2e3, FZ_ = 3e4, BZ_ = 8, UZ_ = "", YNc = class extends at {
        constructor(t) {
          super(), this.phase = "connecting", this.generation = 0, this.afterUpdatedSeq = 0, this.liveRows = new Map(), this.started = !1, this.failures = 0, this.readGeneration = 0, this.bodyFetchScope = new AbortController(), this.currentStream = this._register(new ei()), this.pendingWait = this._register(new ei()), this.stallTimer = this._register(new ZE()), this.emptyReplayTimer = this._register(new ZE()), this.bodyRetryTimer = this._register(new ZE()), this.bodyFetches = new Rx(BZ_), this.pendingBodies = new Map(), this.agentId = t.agentId, this.transport = t.transport, this.dispatch = t.dispatch, this.log = t.log, this.now = t.now ?? (() => Date.now()), this.random = t.random ?? Math.random, this.onInitialReplay = t.onInitialReplay;
        }
        settleInitialReplay() {
          const t = this.onInitialReplay;
          this.onInitialReplay = void 0, t?.();
        }
        start() {
          this.started || this._store.isDisposed || (this.started = !0, this._register(si(Ut, "online", () => this.onNetworkReturn())), this.runLoop());
        }
        dispose() {
          this.fenceReads(), this.pendingBodies.clear(), this.setPhase("disposed"), this.settleInitialReplay(), super.dispose();
        }
        fenceReads() {
          this.readGeneration += 1, this.bodyFetchScope.abort(), this.bodyFetchScope = new AbortController();
        }
        setPhase(t, e) {
          this.phase !== t && (this.phase = t, this.dispatch(e === void 0 ? {
            type: "phase",
            phase: t
          } : {
            type: "phase",
            phase: t,
            refusalMessage: e
          }), (t === "live" || t === "refused") && this.settleInitialReplay());
        }
        async runLoop() {
          for (; !this._store.isDisposed;) {
            const t = await this.runStream();
            if (this._store.isDisposed || t === "refused") return;
            if (t === "clean") this.failures = 0, await this.wait(KNc + this.random() * (xZ_ - KNc));else {
              this.failures += 1, this.setPhase("backoff");
              const e = TZT(this.failures, t === "unreachable" ? PZ_ : RZ_);
              this.log(`stream dropped (attempt ${this.failures}); retrying in ${e}ms`), (await this.wait(e)) === "interrupted" && (this.failures = 0);
            }
          }
        }
        wait(t) {
          return new Promise(e => {
            let n = "interrupted";
            const i = $l(() => {
              n = "elapsed", this.pendingWait.clear();
            }, t);
            this.pendingWait.value = On(() => {
              i.dispose(), e(n);
            });
          });
        }
        onNetworkReturn() {
          this.failures = 0, this.pendingWait.clear(), this.currentStream.clear();
        }
        reconnectNow() {
          this.phase === "backoff" && this.pendingWait.clear();
        }
        watchRequest() {
          let t = this.afterUpdatedSeq;
          for (const e of this.pendingBodies.values()) t = Math.min(t, e.updatedSeq - 1);
          return new vDl({
            cursors: [{
              agentId: this.agentId,
              generation: this.generation,
              afterUpdatedSeq: BigInt(Math.max(0, t))
            }],
            includeUnlistedAgents: !1
          });
        }
        async runStream() {
          const t = new AbortController();
          this.currentStream.value = On(() => t.abort());
          const e = t.signal;
          this.phase !== "backoff" && this.setPhase("connecting");
          let n,
            i = !1;
          const r = () => {
            this._store.isDisposed || this.stallTimer.cancelAndSet(() => {
              i = !0, t.abort();
            }, DZ_);
          };
          r();
          try {
            for await (const s of this.transport.watch(this.watchRequest(), e)) {
              if (this.stallTimer.cancel(), e.aborted || this._store.isDisposed) break;
              const o = this.now();
              s.frame.case === "connected" && (n = o);
              const a = s.frame.case !== "connected" && n !== void 0 && o - n >= MZ_;
              if (await this.handleFrame(s, e), this._store.isDisposed) break;
              a && (this.failures = 0), r();
            }
          } catch (s) {
            if (this._store.isDisposed) return "clean";
            if (n === void 0 && s instanceof Ts && s.code === tr.Unauthenticated) return this.setPhase("refused", s.rawMessage), this.log(`watch refused: ${s.rawMessage}`), "refused";
            if (e.aborted && !i) return "clean";
            if (!i) return this.log(`stream failed: ${EZ_(s)}`), n === void 0 && IZ_(s) ? "unreachable" : "failed";
          } finally {
            this.stallTimer.cancel(), this.emptyReplayTimer.cancel();
          }
          return i ? (this.log("stream went silent; no frame or heartbeat before the stall watchdog fired"), "failed") : "clean";
        }
        async handleFrame(t, e) {
          switch (t.frame.case) {
            case "connected":
              this.log(`connected; the server closes in ${t.frame.value.absoluteLifetimeMs}ms`), this.setPhase("connecting"), this.emptyReplayTimer.cancelAndSet(() => {
                this.phase === "connecting" && this.setPhase("live");
              }, NZ_);
              return;
            case "rows":
              this.applyRows(t.frame.value);
              return;
            case "cleared":
              {
                const {
                  agentId: n,
                  sessionId: i,
                  newGeneration: r
                } = t.frame.value;
                this.isMainCursor({
                  agentId: n,
                  sessionId: i
                }) && this.applyCleared(r);
                return;
              }
            case "cursorTooOld":
              {
                const {
                  agentId: n,
                  sessionId: i,
                  generation: r
                } = t.frame.value;
                this.isMainCursor({
                  agentId: n,
                  sessionId: i
                }) && (this.emptyReplayTimer.cancel(), await this.rehydrate(r, e));
                return;
              }
            case "heartbeat":
              (this.phase === "connecting" || this.phase === "replaying") && this.setPhase("live");
              return;
            case "agentState":
              {
                const n = FQ_(this.liveRows, t.frame.value, this.agentId);
                n !== void 0 && (this.liveRows = n, this.dispatch({
                  type: "live-state",
                  live: BQ_(n, this.now())
                }));
                return;
              }
            case "turnFailed":
              this.isMainCursor(t.frame.value) && this.dispatch({
                type: "turn-failed",
                failure: OQ_(t.frame.value)
              });
              return;
            case "computerActions":
            case "agentStateChanged":
            case "rosterChanged":
            case "boxState":
              return;
            default:
              return;
          }
        }
        isMainCursor({
          agentId: t,
          sessionId: e
        }) {
          return t === this.agentId && e === UZ_;
        }
        adoptGeneration(t, e) {
          return t === 0 || t === this.generation ? !0 : this.generation === 0 ? (this.generation = t, !0) : t < this.generation && !e ? !1 : (this.resetRows(t), !0);
        }
        resetRows(t) {
          this.fenceReads(), this.generation = t, this.afterUpdatedSeq = 0, this.pendingBodies.clear(), this.bodyRetryTimer.cancel(), this.dispatch({
            type: "reset",
            generation: t
          });
        }
        applyRows(t) {
          if (!this.isMainCursor(t) || (this.emptyReplayTimer.cancel(), !this.adoptGeneration(t.generation, !1))) return;
          this.setPhase(t.replay ? "replaying" : "live");
          let e = this.afterUpdatedSeq;
          const n = [];
          for (const r of t.entries) {
            const s = fWs(r);
            n.push(s), this.noteBody(s), e = Math.max(e, s.updatedSeq);
          }
          const i = [];
          for (const r of t.deletes) {
            const s = {
              seq: Number(r.seq),
              updatedSeq: Number(r.updatedSeq)
            };
            i.push(s);
            const o = this.pendingBodies.get(s.seq);
            o !== void 0 && o.updatedSeq <= s.updatedSeq && this.pendingBodies.delete(s.seq), e = Math.max(e, s.updatedSeq);
          }
          this.afterUpdatedSeq = e, (n.length > 0 || i.length > 0 || t.generation !== 0) && this.dispatch({
            type: "rows",
            generation: this.generation,
            entries: n,
            deletes: i
          }), this.settleInitialReplay();
        }
        noteBody(t) {
          if (t.entry.kind === "omitted") {
            this.queueBodyFetch({
              seq: t.seq,
              updatedSeq: t.updatedSeq
            });
            return;
          }
          const e = this.pendingBodies.get(t.seq);
          e !== void 0 && e.updatedSeq <= t.updatedSeq && this.pendingBodies.delete(t.seq);
        }
        applyCleared(t) {
          this.adoptGeneration(t, !0);
        }
        async rehydrate(t, e) {
          this.adoptGeneration(t, !0), this.fenceReads();
          const n = this.readGeneration;
          this.setPhase("rehydrating");
          const i = await this.transport.list(new vSs({
            agentId: this.agentId,
            generation: this.generation,
            limit: LZ_
          }), e);
          if (this._store.isDisposed || n !== this.readGeneration) return;
          this.pendingBodies.clear(), this.bodyRetryTimer.cancel(), i.generation !== 0 && (this.generation = i.generation);
          let r = 0;
          const s = [];
          for (const o of i.entries) {
            const a = fWs(o);
            s.push(a), this.noteBody(a), r = Math.max(r, a.updatedSeq);
          }
          this.afterUpdatedSeq = r, this.dispatch({
            type: "rehydrated",
            generation: this.generation,
            rows: s
          }), this.setPhase("live");
        }
        queueBodyFetch({
          seq: t,
          updatedSeq: e
        }) {
          const n = this.pendingBodies.get(t);
          if (n !== void 0 && n.updatedSeq >= e) return;
          const i = {
            seq: t,
            updatedSeq: e,
            attempts: 0,
            inFlight: !1
          };
          this.pendingBodies.set(t, i), this.launchBodyFetch(i);
        }
        launchBodyFetch(t) {
          t.inFlight = !0, t.attempts += 1;
          const e = this.readGeneration,
            n = this.generation,
            i = this.bodyFetchScope.signal;
          this.bodyFetches.queue(async () => {
            let r;
            try {
              const o = (await this.transport.list(new vSs({
                agentId: this.agentId,
                generation: n,
                beforeSeq: BigInt(t.seq + 1),
                limit: 1
              }), i)).entries.find(a => Number(a.seq) === t.seq);
              r = o === void 0 ? {
                kind: "missing"
              } : {
                kind: "found",
                row: o
              };
            } catch (s) {
              r = {
                kind: "failed",
                error: s
              };
            }
            this.settleBodyFetch(t, e, r);
          });
        }
        settleBodyFetch(t, e, n) {
          if (this._store.isDisposed || this.pendingBodies.get(t.seq) !== t) return;
          t.inFlight = !1;
          const i = e === this.readGeneration;
          if (i && n.kind === "found") {
            this.pendingBodies.delete(t.seq);
            const r = fWs(n.row);
            this.dispatch({
              type: "body",
              row: r.entry.kind === "omitted" ? {
                ...r,
                entry: {
                  kind: "unknown",
                  entryKind: n.row.entryKind
                }
              } : r
            });
            return;
          }
          if (i && n.kind === "failed" && this.log(`body re-list for seq ${t.seq} failed: ${EZ_(n.error)}`), t.attempts >= IWs) {
            this.pendingBodies.delete(t.seq), this.log(`body for seq ${t.seq} unresolved after ${IWs} attempts`);
            return;
          }
          this.bodyRetryTimer.setIfNotSet(() => this.retryPendingBodies(), EZT(t.attempts));
        }
        retryPendingBodies() {
          for (const t of this.pendingBodies.values()) !t.inFlight && t.attempts < IWs && this.launchBodyFetch(t);
        }
      };
    }
  });
function IZT({
  status: t,
  hasUnreadMessages: e,
  conversationState: n,
  selected: i
}) {
  if (t === "needs_attention" || t === "error" || t === "in_progress") return {
    status: t,
    hasUnreadMessages: !1
  };
  const r = (n?.turns.length ?? 0) > 0;
  return e && r && !i ? {
    status: "done",
    hasUnreadMessages: !0
  } : void 0;
}
function xWs(t, e, n) {
  !t || e === void 0 || n(e);
}
var QNc = L({
  "main-bot-nav-status.js"() {
    "use strict";

    E();
  }
});
import { c as AWs } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as xZT } from "./react-runtime/react/esm-index-production.js";
import { Fragment as AZT, jsx as FXe, jsxs as RZT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jZ_(t) {
  return jf(t) && t.source === "cloud" && t.isArchived.value !== !0;
}
function PZT(t) {
  return t.trackedGitRepos.value.length > 0 ? gWg(t) : new Date(t.createdAt).toLocaleDateString();
}
function rGi(t, e = "") {
  const n = t.filter(jZ_).sort(n7l),
    i = new Map();
  for (const s of n) {
    const o = s.name.value;
    i.set(o, (i.get(o) ?? 0) + 1);
  }
  const r = e.trim().toLowerCase();
  return n.filter(s => r === "" || s.name.value.toLowerCase().includes(r)).map(s => {
    const o = s.name.value;
    return {
      header: s,
      id: s.id,
      name: o,
      detail: (i.get(o) ?? 0) > 1 ? PZT(s) : void 0
    };
  });
}
function MZT(t) {
  return t.payload?.case === "pastChatSelection";
}
function $Z_(t) {
  return t.filter(MZT).length;
}
function HZ_(t) {
  const e = {
    case: "pastChatSelection",
    agentId: t.id,
    name: t.name
  };
  return {
    uuid: `main-bot-project:${t.id}:${Date.now().toString(36)}`,
    type: "chat",
    label: t.name,
    rawText: t.name,
    plainText: `@${t.name}`,
    payload: e,
    chipIcon: dpc(t.header)
  };
}
function DZT(t, e) {
  const n = pGe(t.payload);
  return n?.case !== "pastChatSelection" || !pCe(n.agentId) ? e : {
    ...e,
    action: {
      kind: "openBrowserTab",
      url: OEt(n.agentId)
    }
  };
}
function NZT(t) {
  const e = AWs(2),
    {
      header: n
    } = t,
    i = Gm(n.name);
  let r;
  return e[0] !== i ? (r = FXe(AZT, {
    children: i
  }), e[0] = i, e[1] = r) : r = e[1], r;
}
function WZ_(t) {
  const e = AWs(20),
    {
      context: n,
      options: i,
      limitReached: r,
      onPick: s
    } = t,
    {
      anchor: o,
      session: a,
      onSelectedIndexChange: l
    } = n;
  let c;
  e[0] !== r || e[1] !== i ? (c = GLn(r ? [] : [i]), e[0] = r, e[1] = i, e[2] = c) : c = e[2];
  const u = c,
    d = r ? JNc : i.length === 0 ? ZNc : void 0;
  let h;
  e[3] === Symbol.for("react.memo_cache_sentinel") ? (h = FXe("div", {
    className: "glass-uve7l6 glass-b6dno7 glass-yab65l glass-1yxiud8",
    "data-component": "main-bot-projects-tray-heading",
    children: FXe(Jt, {
      color: "tertiary",
      size: "xs",
      weight: "medium",
      children: RWs
    })
  }), e[3] = h) : h = e[3];
  let p;
  e[4] !== u.itemCount || e[5] !== s || e[6] !== l || e[7] !== a.isKeyboardNav || e[8] !== a.listboxId || e[9] !== a.selectedIndex ? (p = (_, b) => FXe(Oiv, {
    description: _.detail,
    hoverEnabled: !a.isKeyboardNav,
    id: tTn(a.listboxId, b),
    leading: FXe(hpc, {
      header: _.header
    }),
    onHover: () => l(b, "pointer"),
    onSelect: () => s(_),
    posInSet: b + 1,
    selected: a.selectedIndex === b,
    setSize: u.itemCount,
    title: FXe(NZT, {
      header: _.header
    })
  }), e[4] = u.itemCount, e[5] = s, e[6] = l, e[7] = a.isKeyboardNav, e[8] = a.listboxId, e[9] = a.selectedIndex, e[10] = p) : p = e[10];
  let f;
  e[11] !== u || e[12] !== a.listboxId || e[13] !== a.selectedIndex || e[14] !== d || e[15] !== p ? (f = FXe(Biv, {
    "aria-label": RWs,
    id: a.listboxId,
    model: u,
    padTop: !1,
    renderRow: p,
    selectedIndex: a.selectedIndex,
    statusText: d
  }), e[11] = u, e[12] = a.listboxId, e[13] = a.selectedIndex, e[14] = d, e[15] = p, e[16] = f) : f = e[16];
  let g;
  return e[17] !== o.surfaceStyle || e[18] !== f ? (g = RZT(ocv, {
    surfaceStyle: o.surfaceStyle,
    children: [h, f]
  }), e[17] = o.surfaceStyle, e[18] = f, e[19] = g) : g = e[19], g;
}
function GZ_(t) {
  const e = AWs(7),
    {
      anchor: n,
      onDismiss: i
    } = t.context;
  let r;
  e[0] !== t ? (r = FXe(WZ_, {
    ...t
  }), e[0] = t, e[1] = r) : r = e[1];
  let s;
  return e[2] !== n.hostRef || e[3] !== n.placement || e[4] !== i || e[5] !== r ? (s = FXe(rcv, {
    hostRef: n.hostRef,
    onDismiss: i,
    placement: n.placement,
    children: r
  }), e[2] = n.hostRef, e[3] = n.placement, e[4] = i, e[5] = r, e[6] = s) : s = e[6], s;
}
function qZ_(t, e) {
  const n = AWs(26),
    i = e === void 0 ? GZ_ : e,
    r = kdt(),
    s = Gm(r?.agents) ?? zZ_,
    o = jYv(s);
  let a;
  n[0] !== s || n[1] !== o ? (a = () => ({
    headers: s,
    tick: o,
    options: rGi(s)
  }), n[0] = s, n[1] = o, n[2] = a) : a = n[2];
  const [l, c] = xZT(a);
  (l.headers !== s || l.tick !== o) && c({
    headers: s,
    tick: o,
    options: rGi(s)
  });
  const u = l.headers === s && l.tick === o ? l.options : rGi(s);
  let d;
  e: {
    if (u.length === 0) {
      d = void 0;
      break e;
    }
    let h;
    n[3] !== t ? (h = () => $Z_(t.current?.getMentions() ?? []), n[3] = t, n[4] = h) : h = n[4];
    const p = h;
    let f;
    n[5] !== t || n[6] !== p ? (f = (T, I) => {
      const A = t.current?.editor,
        P = I.session.anchorPosition;
      A == null || A.isDestroyed || P === null || p() >= orn || (LGe(A, HZ_(T), P, A.state.selection.from), I.onDismiss());
    }, n[5] = t, n[6] = p, n[7] = f) : f = n[7];
    const g = f;
    let _;
    n[8] !== s ? (_ = (T, I) => I ? [] : rGi(s, T), n[8] = s, n[9] = _) : _ = n[9];
    const b = _;
    let y;
    n[10] !== g || n[11] !== p || n[12] !== b ? (y = (T, I) => {
      if (T.key === "Escape") return !1;
      const A = b(I.session.query, p() >= orn),
        P = FWl({
          event: T,
          itemCount: A.length,
          selectedIndex: I.session.selectedIndex
        });
      switch (P.kind) {
        case "navigate":
          return T.preventDefault(), I.onSelectedIndexChange(P.nextIndex, "keyboard"), !0;
        case "activate":
          {
            T.preventDefault();
            const M = A[P.index];
            return M !== void 0 && g(M, I), !0;
          }
        case "unhandled":
          return !1;
      }
    }, n[10] = g, n[11] = p, n[12] = b, n[13] = y) : y = n[13];
    let S;
    n[14] !== p || n[15] !== b ? (S = T => {
      const I = b(T.query, p() >= orn),
        A = T.selectedIndex;
      return {
        expanded: !0,
        listboxId: T.listboxId,
        activeDescendantId: A !== null && A >= 0 && A < I.length ? tTn(T.listboxId, A) : void 0
      };
    }, n[14] = p, n[15] = b, n[16] = S) : S = n[16];
    let k;
    n[17] !== i || n[18] !== g || n[19] !== p || n[20] !== b ? (k = T => {
      const I = p() >= orn;
      return FXe(i, {
        context: T,
        limitReached: I,
        onPick: A => g(A, T),
        options: b(T.session.query, I)
      });
    }, n[17] = i, n[18] = g, n[19] = p, n[20] = b, n[21] = k) : k = n[21];
    let w;
    n[22] !== y || n[23] !== S || n[24] !== k ? (w = {
      isOpen: !0,
      onKeyDown: y,
      editorA11y: S,
      renderTray: k
    }, n[22] = y, n[23] = S, n[24] = k, n[25] = w) : w = n[25], d = w;
  }
  return d;
}
var RWs,
  ZNc,
  orn,
  JNc,
  sGi,
  zZ_,
  eLc = L({
    "main-bot-projects-tray.react.js"() {
      "use strict";

      E(), Rt(), R2(), nAs(), $iv(), scv(), GWl(), acv(), UWl(), qLn(), CL(), QDe(), kd(), gtn(), HX(), Fb(), _Fn(), RWs = "Projects", ZNc = "No Projects match", orn = 4, JNc = `Up to ${orn} Projects in a message`, sGi = t => DZT(t, gdv(t, M_e(t))), zZ_ = [];
    }
  });
import { c as VZ_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { jsx as PWs } from "./react-runtime/react/esm-jsx-runtime-production.js";
function LZT(t) {
  const e = VZ_(3),
    {
      header: n
    } = t,
    i = Gm(n.isProject) === !0 && jf(n);
  let r;
  return e[0] !== n || e[1] !== i ? (r = i ? PWs(hpc, {
    header: n
  }) : PWs(ezg, {
    targetAgentId: n.id
  }), e[0] = n, e[1] = i, e[2] = r) : r = e[2], r;
}
function OZT() {
  const t = VZ_(4),
    e = kdt(),
    n = Gm(e?.agents);
  let i;
  t[0] !== n ? (i = new Map((n ?? []).map(FZT)), t[0] = n, t[1] = i) : i = t[1];
  const r = i;
  let s;
  return t[2] !== r ? (s = o => {
    const a = pGe(o.payload);
    if (a?.case !== "pastChatSelection" || !pCe(a.agentId)) return sGi(o);
    const l = r.get(a.agentId),
      c = l !== void 0 && jf(l) ? dpc(l) : KZ_;
    return sGi({
      ...o,
      chipIcon: c
    });
  }, t[2] = r, t[3] = s) : s = t[3], s;
}
function FZT(t) {
  return [t.id, t];
}
var KZ_,
  YZ_,
  XZ_ = L({
    "main-bot-project-icons.react.js"() {
      "use strict";

      E(), Rt(), izg(), R2(), CL(), kd(), gtn(), Fb(), _Fn(), eLc(), KZ_ = {
        name: "agent"
      }, YZ_ = t => t === void 0 ? PWs($t, {
        "aria-hidden": !0,
        name: "agent",
        style: zW
      }) : PWs(LZT, {
        header: t
      });
    }
  });
import { c as QZ_ } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { useState as BZT } from "./react-runtime/react/esm-index-production.js";
import { jsx as MDt, jsxs as UZT } from "./react-runtime/react/esm-jsx-runtime-production.js";
function jZT(t) {
  return t.replace(/\n{3,}/g, `

`);
}
function ZZ_(t) {
  return eJ_(t.fallback) !== void 0 || t.text.trim().length > 0 || !!t.richText && M_i(t.richText);
}
function JZ_(t) {
  const e = QZ_(38),
    {
      message: n,
      connectedAbove: i,
      connectedBelow: r,
      header: s,
      bodyRef: o
    } = t,
    a = i === void 0 ? !1 : i,
    l = r === void 0 ? !1 : r,
    [c, u] = BZT(!1),
    {
      ref: d,
      isOverflowing: h
    } = rjr(tJ_),
    p = n.richText && M_i(n.richText) ? n.richText : void 0;
  let f;
  e[0] !== n.fallback ? (f = eJ_(n.fallback), e[0] = n.fallback, e[1] = f) : f = e[1];
  const g = f;
  let _;
  e[2] !== n.text ? (_ = n.text.trim().length > 0 ? jZT(n.text) : void 0, e[2] = n.text, e[3] = _) : _ = e[3];
  const b = _,
    y = n.fallback?.kind === "tooLong",
    S = y ? void 0 : p,
    k = y ? void 0 : b,
    w = s != null;
  let T;
  e[4] !== n ? (T = ZZ_(n), e[4] = n, e[5] = T) : T = e[5];
  const I = T;
  if (!I && !w) return null;
  const A = h && !c;
  let P;
  e[6] !== a || e[7] !== l ? (P = Ma($7r({
    connectedAbove: a,
    connectedBelow: l
  }), cCa(), iJ_.card), e[6] = a, e[7] = l, e[8] = P) : P = e[8];
  const M = P,
    N = !k && !S;
  let O;
  e[9] !== g || e[10] !== k || e[11] !== S || e[12] !== N ? (O = MDt(HZT, {
    fallbackText: g,
    plainText: k,
    richText: S,
    isFallback: N
  }), e[9] = g, e[10] = k, e[11] = S, e[12] = N, e[13] = O) : O = e[13];
  let U;
  e[14] !== o || e[15] !== O ? (U = MDt("div", {
    className: "glass-wgcxoh glass-1b2iylo glass-ubc1up glass-1u6efcw glass-j0a0fe",
    "data-main-bot-bubble-text": "",
    ref: o,
    children: O
  }), e[14] = o, e[15] = O, e[16] = U) : U = e[16];
  const j = U,
    $ = a ? "" : void 0,
    H = l ? "" : void 0;
  let W;
  e[17] !== I || e[18] !== w || e[19] !== s ? (W = w ? MDt("div", {
    ...{
      0: {
        className: "glass-euugli"
      },
      1: {
        className: "glass-euugli glass-1vnbkiq"
      }
    }[!!I << 0],
    "data-agent-transcript-message-header": "",
    children: s
  }) : null, e[17] = I, e[18] = w, e[19] = s, e[20] = W) : W = e[20];
  let z;
  e[21] !== d || e[22] !== I || e[23] !== c || e[24] !== j || e[25] !== A ? (z = I ? c ? MDt(Uf, {
    maxHeight: nJ_,
    allowScrollChaining: !0,
    topFadeSize: 16,
    bottomFadeSize: 16,
    children: j
  }) : MDt("div", {
    ...{
      0: {
        className: "glass-lrnmfh glass-b3r6kr"
      },
      1: {
        className: "glass-lrnmfh glass-b3r6kr glass-10f206 glass-d7zoxt"
      }
    }[!!A << 0],
    "data-faded": A ? "true" : void 0,
    ref: d,
    children: j
  }) : null, e[21] = d, e[22] = I, e[23] = c, e[24] = j, e[25] = A, e[26] = z) : z = e[26];
  let K;
  e[27] !== c || e[28] !== h ? (K = h && MDt(Fn, {
    className: "glass-1gslohp glass-1mazlvb",
    variant: "text",
    size: "sm",
    onClick: () => u($ZT),
    children: c ? "Show less" : "Show more"
  }), e[27] = c, e[28] = h, e[29] = K) : K = e[29];
  let G;
  return e[30] !== M.className || e[31] !== M.style || e[32] !== $ || e[33] !== H || e[34] !== W || e[35] !== z || e[36] !== K ? (G = UZT("div", {
    className: M.className,
    "data-agent-transcript-human-bubble": "",
    "data-connected-above": $,
    "data-connected-below": H,
    style: M.style,
    children: [W, z, K]
  }), e[30] = M.className, e[31] = M.style, e[32] = $, e[33] = H, e[34] = W, e[35] = z, e[36] = K, e[37] = G) : G = e[37], G;
}
function $ZT(t) {
  return !t;
}
function HZT(t) {
  const e = QZ_(10),
    {
      fallbackText: n,
      isFallback: i,
      plainText: r,
      richText: s
    } = t,
    {
      userMessageActions: o
    } = VI(),
    a = OZT();
  if (s) {
    let p;
    e[0] === Symbol.for("react.memo_cache_sentinel") ? (p = {
      className: "glass-euugli"
    }, e[0] = p) : p = e[0];
    const f = p,
      g = o?.onMentionChipAction;
    let _;
    return e[1] !== a || e[2] !== s || e[3] !== g ? (_ = MDt(KHt, {
      className: f.className,
      content: s,
      mentionChipResolve: a,
      onMentionChipAction: g
    }), e[1] = a, e[2] = s, e[3] = g, e[4] = _) : _ = e[4], _;
  }
  let l;
  e[5] === Symbol.for("react.memo_cache_sentinel") ? (l = {
    0: {
      className: "glass-126k92a glass-13faqbe"
    },
    1: {
      className: "glass-126k92a glass-13faqbe glass-19aaqeu glass-87ps6o"
    }
  }, e[5] = l) : l = e[5];
  const c = l[!!i << 0],
    u = i ? "true" : void 0,
    d = r ?? n;
  let h;
  return e[6] !== c || e[7] !== u || e[8] !== d ? (h = MDt("div", {
    ...c,
    "data-fallback": u,
    children: d
  }), e[6] = c, e[7] = u, e[8] = d, e[9] = h) : h = e[9], h;
}
function eJ_(t) {
  switch (t?.kind) {
    case void 0:
      return;
    case "empty":
      return "Empty message...";
    case "tooLong":
      return "Message is too long to display";
    case "images":
      return `Using ${t.count === 1 ? "image" : `${t.count} images`}`;
    case "videos":
      return `Using ${t.count === 1 ? "video" : `${t.count} videos`}`;
    case "terminalSelections":
      return "Using terminal selections";
    default:
      {
        const e = t;
        throw new Error(`Unhandled user message fallback: ${e}`);
      }
  }
}
var tJ_,
  nJ_,
  iJ_,
  rJ_ = L({
    "main-bot-user-message-box.react.js"() {
      "use strict";

      E(), Rt(), nf(), XZ_(), tJ_ = 72, nJ_ = 300, iJ_ = {
        card: {
          "--conversation-filled-bubble-background": "glass-1u5tpj7",
          kzqmXN: "glass-eq5yr9",
          ks0D6T: "glass-193iq5w",
          koQZXg: "glass-8x9d4c",
          kMwMTN: "glass-1wd3ewq",
          kGuDYH: "glass-nz8xg5",
          kLWn49: "glass-1s40n5t",
          $$css: !0
        }
      };
    }
  });
import { c as oGi } from "./react-runtime/react/esm-compiler-runtime-production.js";
import { createContext as sJ_, use as oJ_, useRef as aJ_ } from "./react-runtime/react/esm-index-production.js";
import { jsx as u6, jsxs as arn } from "./react-runtime/react/esm-jsx-runtime-production.js";
function Z7n(t, e, {
  markdown: n = !1,
  inset: i = !0,
  toolContentGap: r = !1,
  opposedMessageHuman: s = !1
} = {}) {
  const o = {
      0: {
        className: "glass-euugli"
      },
      8: {
        className: "glass-euugli glass-198po50"
      },
      4: {
        className: "glass-euugli glass-1heor9g"
      },
      12: {
        className: "glass-euugli glass-198po50 glass-1heor9g"
      },
      2: {
        className: "glass-euugli glass-j2ki9f"
      },
      10: {
        className: "glass-euugli glass-198po50 glass-j2ki9f"
      },
      6: {
        className: "glass-euugli glass-1heor9g glass-j2ki9f"
      },
      14: {
        className: "glass-euugli glass-198po50 glass-1heor9g glass-j2ki9f"
      },
      1: {
        className: "glass-euugli glass-1y2xu63"
      },
      9: {
        className: "glass-euugli glass-198po50 glass-1y2xu63"
      },
      5: {
        className: "glass-euugli glass-1heor9g glass-1y2xu63"
      },
      13: {
        className: "glass-euugli glass-198po50 glass-1heor9g glass-1y2xu63"
      },
      3: {
        className: "glass-euugli glass-j2ki9f glass-1y2xu63"
      },
      11: {
        className: "glass-euugli glass-198po50 glass-j2ki9f glass-1y2xu63"
      },
      7: {
        className: "glass-euugli glass-1heor9g glass-j2ki9f glass-1y2xu63"
      },
      15: {
        className: "glass-euugli glass-198po50 glass-1heor9g glass-j2ki9f glass-1y2xu63"
      }
    }[!!i << 3 | !!n << 2 | !!s << 1 | !!r << 0],
    a = t.sourceIds[0];
  return {
    className: pi("agent-transcript-row", e, o.className),
    style: o.style,
    ...(a !== void 0 && a.length > 0 ? {
      "data-message-id": a
    } : {})
  };
}
function lJ_(t, e) {
  return t === void 0 ? void 0 : u6(PNc, {
    bubbleStyle: [Evi.base, e],
    quote: t
  });
}
function WZT(t) {
  const e = oGi(11),
    {
      delivery: n
    } = t,
    i = oJ_(MWs);
  if (n.kind === "sending") {
    let c;
    return e[0] === Symbol.for("react.memo_cache_sentinel") ? (c = u6("div", {
      className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-13a6bvl glass-17wnvr4 glass-1om1abp glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-p4054r",
      "data-component": "main-bot-send-status",
      "data-delivery": "sending",
      role: "status",
      children: nLc
    }), e[0] = c) : c = e[0], c;
  }
  let r, s;
  e[1] === Symbol.for("react.memo_cache_sentinel") ? (r = u6($t, {
    "aria-hidden": !0,
    color: "danger",
    name: "exclamation-circle",
    size: "sm"
  }), s = u6("span", {
    className: "glass-17t3aaf",
    children: iLc
  }), e[1] = r, e[2] = s) : (r = e[1], s = e[2]);
  let o;
  e[3] !== n.reason ? (o = arn("span", {
    children: [s, " ", n.reason]
  }), e[3] = n.reason, e[4] = o) : o = e[4];
  let a;
  e[5] !== n.messageId || e[6] !== i ? (a = i === void 0 ? null : u6(Fn, {
    onClick: () => i(n.messageId),
    size: "sm",
    variant: "text",
    children: rLc
  }), e[5] = n.messageId, e[6] = i, e[7] = a) : a = e[7];
  let l;
  return e[8] !== o || e[9] !== a ? (l = arn("div", {
    className: "glass-78zum5 glass-1a02dak glass-6s0dn4 glass-13a6bvl glass-17wnvr4 glass-1om1abp glass-4b2ntj glass-1wm8ruf glass-spwq11 glass-p4054r",
    "data-component": "main-bot-send-status",
    "data-delivery": "failed",
    role: "status",
    children: [r, o, a]
  }), e[8] = o, e[9] = a, e[10] = l) : l = e[10], l;
}
function GZT(t) {
  const e = oGi(21),
    {
      row: n,
      actions: i
    } = t,
    r = n.humanBubbleConnections;
  let s;
  e[0] !== n.entry.message || e[1] !== n.quote ? (s = n.quote !== void 0 || ZZ_(n.entry.message), e[0] = n.entry.message, e[1] = n.quote, e[2] = s) : s = e[2];
  const o = s,
    a = aJ_(null),
    l = aJ_(null),
    {
      message: c
    } = n.entry,
    u = `${c.text}|${c.richText ?? ""}|${n.quote?.status ?? ""}`;
  let d;
  e[3] !== o || e[4] !== u ? (d = {
    bubbleRef: a,
    bodyRef: l,
    enabled: o,
    remeasureKey: u
  }, e[3] = o, e[4] = u, e[5] = d) : d = e[5], Rdv(d);
  let h;
  e[6] !== n ? (h = Z7n(n, "agent-transcript-row-human", {
    inset: !1,
    opposedMessageHuman: !0
  }), e[6] = n, e[7] = h) : h = e[7];
  let p;
  e[8] !== i || e[9] !== r?.above || e[10] !== r?.below || e[11] !== o || e[12] !== n.entry.message || e[13] !== n.quote ? (p = o ? arn("div", {
    className: "glass-78zum5 glass-6s0dn4 glass-vptqrk glass-euugli glass-1b06nlb glass-1h1hyic glass-1fxy8a4",
    "data-main-bot-message-line": "",
    children: [u6("div", {
      className: "glass-78zum5 glass-1iyjqo2 glass-s83m0k glass-1r8uery glass-euugli glass-15k3wdp glass-13a6bvl",
      "data-main-bot-message-actions": "",
      children: i
    }), u6("div", {
      ...Ma(Yce.humanBubbleInLine(pJ_)),
      ref: a,
      children: u6(JZ_, {
        bodyRef: l,
        connectedAbove: r?.above,
        connectedBelow: r?.below,
        header: lJ_(n.quote, r?.above === !0 && Evi.tuckedTopRight),
        message: n.entry.message
      })
    })]
  }) : null, e[8] = i, e[9] = r?.above, e[10] = r?.below, e[11] = o, e[12] = n.entry.message, e[13] = n.quote, e[14] = p) : p = e[14];
  let f;
  e[15] !== n.delivery ? (f = n.delivery === void 0 ? null : u6(WZT, {
    delivery: n.delivery
  }), e[15] = n.delivery, e[16] = f) : f = e[16];
  let g;
  return e[17] !== h || e[18] !== p || e[19] !== f ? (g = arn("div", {
    ...h,
    "data-opposed-message-human": "",
    children: [p, f]
  }), e[17] = h, e[18] = p, e[19] = f, e[20] = g) : g = e[20], g;
}