var D9S = 500,
  P9S = 3e3,
  L9S = 300,
  N9S = 5e3,
  O9S = class extends Ee {
    constructor(e, t, n, i, r, s) {
      super(), this.host = e, this.remoteAgentService = t, this.remoteAuthorityResolverService = n, this.extensionService = i, this.repairPolicy = r, this.logService = s, this.initialProbeTimer = this._register(new IE()), this.probeInterval = this._register(new CI()), this.isRunning = !1, this.lastAuthorityRepairAttemptMs = 0, this.probeGeneration = 0, this.transportProbeFailedAfterPromotion = !1, this.debouncedReconcile = this._register(new sc(() => this.reconcile(), L9S));
    }
    start() {
      this.isRunning || (this.isRunning = !0, this.initialProbeTimer.cancelAndSet(() => this.reconcile(), D9S), this.probeInterval.cancelAndSet(() => this.reconcile(), P9S));
    }
    stop() {
      this.isRunning = !1, this.probeGeneration++, this.initialProbeTimer.cancel(), this.probeInterval.cancel();
    }
    schedule() {
      this.debouncedReconcile.schedule();
    }
    reconcileNow() {
      this.debouncedReconcile.cancel(), this.reconcile();
    }
    resumeBackgroundRepair() {
      this.permanentFailureEpoch = void 0, this.lastAuthorityRepairAttemptMs = 0, this.schedule();
    }
    reconcile() {
      if (this.host.isUserCancelled()) return;
      const e = this.host.getConnectionState();
      if (e !== "reconnecting" && e !== "disconnected") return;
      const t = this.host.remoteAuthority;
      if (!this.remoteAuthorityResolverService.getConnectionData(t)) {
        this.maybeRepairUnresolvedAuthority(e, t);
        return;
      }
      if (!(e === "disconnected" && this.host.hadPriorSuccessfulConnection())) {
        if (this.host.isTransportReconnectActive() || this.transportProbeFailedAfterPromotion || this.host.isResolverActivelyConnecting()) {
          this.startProbe({
            promoteOnSuccessFrom: e
          });
          return;
        }
        this.host.promoteToConnected(e), this.remoteAgentService.getConnection() && this.startProbe({});
      }
    }
    maybeRepairUnresolvedAuthority(e, t) {
      if (this.host.isResolverActivelyConnecting() || !this.host.hadPriorSuccessfulConnection() || this.host.isNetworkOffline() || e !== "disconnected" || this.permanentFailureEpoch === this.host.getProvenConnectionEpoch() || this.repairPolicy.getRepairCapability(t).type !== "supported" || this.pendingRepair || Date.now() - this.lastAuthorityRepairAttemptMs < N9S) return;
      const n = this.host.getProvenConnectionEpoch();
      this.pendingRepair = this.extensionService.repairRemoteAuthority(t).then(() => {
        this.logService.info("[WorkspaceConnectionReconciler] Authority repair completed."), this.host.getProvenConnectionEpoch() === n && this.host.repairAfterAuthorityRecovered();
      }, i => {
        TF.isNotAvailable(i) && (this.permanentFailureEpoch = this.host.getProvenConnectionEpoch()), this.logService.warn("[WorkspaceConnectionReconciler] Authority repair failed:", i), !Ia(i) && (this.remoteAuthorityResolverService.getConnectionData(t) || this.host.demoteToDisconnected());
      }).finally(() => {
        this.lastAuthorityRepairAttemptMs = Date.now(), this.pendingRepair = void 0;
      });
    }
    startProbe(e) {
      if (this.pendingProbe) return;
      const t = this.probeGeneration;
      this.pendingProbe = this.probeTransport(e, t).finally(() => {
        this.pendingProbe = void 0;
      });
    }
    async probeTransport(e, t) {
      const n = this.host.getProvenConnectionEpoch();
      try {
        if ((await this.remoteAgentService.getRoundTripTime()) === void 0) throw new Error("Remote management connection is unavailable.");
      } catch (i) {
        if (t !== this.probeGeneration) return;
        this.logService.warn("[WorkspaceConnectionReconciler] Management ping failed after authority resolved:", i), await this.retryTransportAfterFailedProbe(n, t);
        return;
      }
      t === this.probeGeneration && (this.transportProbeFailedAfterPromotion = !1, e.promoteOnSuccessFrom !== void 0 && !this.host.isResolverActivelyConnecting() && this.host.promoteToConnected(e.promoteOnSuccessFrom), this.host.markPriorSuccessfulConnection());
    }
    async retryTransportAfterFailedProbe(e, t) {
      try {
        await this.remoteAgentService.retryConnection();
      } catch (n) {
        if (t !== this.probeGeneration) return;
        this.logService.error("[WorkspaceConnectionReconciler] Transport retry failed after probe failure:", n), this.transportProbeFailedAfterPromotion = !0, this.host.demoteToReconnecting(e);
      }
    }
  };
mc(), I(), gn(), Fo(), Lr(), jy(), ii(), Ct(), we(), UF(), qn(), Lk(), T3n(), I(), ii();
var tbm = class {
    constructor() {
      this._actual = null, this._actualOk = null, this._actualErr = null, this._hasValue = !1, this._value = null, this._hasErr = !1, this._err = null;
    }
    get [Symbol.toStringTag]() {
      return this.toString();
    }
    _ensureActual() {
      return this._actual || (this._actual = new Promise((e, t) => {
        this._actualOk = e, this._actualErr = t, this._hasValue && this._actualOk(this._value), this._hasErr && this._actualErr(this._err);
      })), this._actual;
    }
    resolveOk(e) {
      this._hasValue || this._hasErr || (this._hasValue = !0, this._value = e, this._actual && this._actualOk(e));
    }
    resolveErr(e) {
      this._hasValue || this._hasErr || (this._hasErr = !0, this._err = e, this._actual ? this._actualErr(e) : Vr(e));
    }
    then(e, t) {
      return this._ensureActual().then(e, t);
    }
    catch(e) {
      return this._ensureActual().then(void 0, e);
    }
    finally(e) {
      return this._ensureActual().finally(e);
    }
  },
  F9S = class extends tbm {
    constructor() {
      super(), this._hasErr = !0, this._err = new Ml();
    }
  };
I();
var nbm = !1;
function B9S(e) {
  nbm = e;
}
function kGe() {
  return nbm;
}
var ibm, rbm;
function Xga(e, t) {
  try {
    return JSON.stringify(e, t);
  } catch {
    return "null";
  }
}
function vzn(e, t = null, n) {
  return n ? hJv(n, () => JSON.parse(e, t)) : JSON.parse(e, t);
}
var Zga = "$$ref$$",
  U9S = {
    [Zga]: -1
  };
function sbm(e, t = null, n = !1) {
  const i = [];
  return {
    jsonString: (n ? Xga : JSON.stringify)(e, (s, o) => {
      if (typeof o > "u") return U9S;
      if (typeof o == "object") {
        if (o instanceof Ai) {
          const a = i.push(o) - 1;
          return {
            [Zga]: a
          };
        }
        if (t) return t(s, o);
      }
      return o;
    }),
    referencedBuffers: i
  };
}
function obm(e, t, n, i) {
  return vzn(e, (r, s) => {
    if (s) {
      const o = s[Zga];
      if (typeof o == "number") return t[o];
      if (n && s.$mid === G0.Uri) return n.transformIncoming(s);
    }
    return s;
  }, i);
}
function abm(e, t) {
  return JSON.stringify(e, t);
}
var Qga = /^[\w\-.:]+$/;
function Jga(e, t) {
  if ((e.endsWith(".$acceptValue") || e.endsWith(".$initializeExtensionStorage") || e.endsWith(".$setValue")) && t.length >= 2 && typeof t[1] == "string") return {
    extensionId: t[1]
  };
  if ((e === "MainThreadCommands.$executeCommand" || e === "ExtHostCommands.$executeContributedCommand") && typeof t[0] == "string" && t[0].length > 0 && t[0].length <= q0r && Qga.test(t[0])) return {
    commandId: t[0]
  };
  if (e === "ExtHostDocuments.$acceptModelChanged" && t.length >= 2 && t[1] && typeof t[1] == "object") {
    const n = t[1],
      i = Array.isArray(n.changes) ? n.changes : void 0;
    let r;
    if (i) {
      r = 0;
      for (const s of i) {
        const o = typeof s?.text == "string" ? s.text.length : 0;
        o > r && (r = o);
      }
    }
    return {
      uriScheme: typeof t[0]?.scheme == "string" ? t[0].scheme : void 0,
      isFlush: typeof n.isFlush == "boolean" ? n.isFlush : void 0,
      numChanges: i?.length,
      maxChangeLength: r
    };
  }
  return {};
}
var q0r = 96;
function _zn(e, t) {
  switch (e) {
    case "ExtHostCommands.$executeContributedCommand":
    case "ExtHostCursor.$getEverythingProviderRunCommand":
      {
        const n = t.length > 0 ? t[0] : void 0;
        return typeof n == "string" && n.length > 0 && n.length <= q0r ? `${e}[${n}]` : e;
      }
    default:
      return e;
  }
}
var $9S = new Set(["ExtHostTunnelService.$registerCandidateFinder"]);
function H9S(e) {
  return e ? (t, n) => n && n.$mid === G0.Uri ? e.transformOutgoing(n) : n : null;
}
var Zne = !1;
function cbm(e) {
  Zne = e;
}
var W9S = !1,
  bzn = 0;
function G9S(e) {
  bzn = e > 0 ? e : 0;
}
function lbm(e, t) {
  const n = e === "MainThreadCommands.$executeCommand";
  if (!n && e !== "MainThreadCommands.$fireCommandActivationEvent") return;
  const i = t[0];
  if (!(typeof i != "string" || i.length === 0 || i.length > q0r || !Qga.test(i))) {
    if (n && i === "setContext") {
      const r = Array.isArray(t[1]) ? t[1][0] : void 0;
      if (typeof r == "string" && r.length > 0 && r.length <= q0r && Qga.test(r)) return `setContext:${r}`;
    }
    return i;
  }
}
var yzn = class Pri {
  constructor(t, n) {
    this._getThresholdMs = t, this._onReport = n, this._runStartMs = -1, this._lastEndMs = -1, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._lastReportMs = -1, this._messageCounts = new Map(), this._commandCounts = new Map();
  }
  onMessageStart(t, n) {
    (this._runStartMs < 0 || t - this._lastEndMs > Pri.BREAK_GAP_MS) && (this._runStartMs = t, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._messageCounts.clear(), this._commandCounts.clear()), this._messageCount++, this._totalBytes += n;
  }
  noteLabel(t) {
    const n = this._messageCounts.get(t);
    n !== void 0 ? this._messageCounts.set(t, n + 1) : this._messageCounts.size < Pri.MAX_TRACKED_LABELS ? this._messageCounts.set(t, 1) : this._truncated = !0;
  }
  noteCommand(t, n) {
    const i = this._commandCounts.get(t);
    i !== void 0 ? (i.count++, i.bytes += n) : this._commandCounts.size < Pri.MAX_TRACKED_COMMANDS ? this._commandCounts.set(t, {
      count: 1,
      bytes: n
    }) : this._commandsTruncated = !0;
  }
  onMessageEnd(t) {
    if (this._lastEndMs = t, this._reportedForRun) return;
    const n = this._getThresholdMs();
    if (n <= 0) return;
    const i = t - this._runStartMs;
    if (!(i < n) && (this._reportedForRun = !0, !(this._lastReportMs >= 0 && t - this._lastReportMs < Pri.REPORT_COOLDOWN_MS))) {
      this._lastReportMs = t;
      try {
        this._onReport({
          durationMs: i,
          messageCount: this._messageCount,
          totalBytes: this._totalBytes,
          messageCounts: this._messageCounts,
          commandCounts: this._commandCounts,
          truncated: this._truncated,
          commandsTruncated: this._commandsTruncated
        });
      } catch {}
    }
  }
};
yzn.BREAK_GAP_MS = 50, yzn.MAX_TRACKED_LABELS = 256, yzn.MAX_TRACKED_COMMANDS = 64, yzn.REPORT_COOLDOWN_MS = 6e4;
var ubm = yzn,
  efa = class qeg {
    constructor() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
    shouldDefer(t) {
      return this._lastEndMs >= 0 && t - this._lastEndMs > ubm.BREAK_GAP_MS && (this._runAccumMs = 0), this._runAccumMs > qeg.SYNC_BUDGET_MS;
    }
    noteDispatched(t, n) {
      this._runAccumMs += n - t, this._lastEndMs = n;
    }
    reset() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
  };
efa.clockNow = globalThis.performance && typeof globalThis.performance.now == "function" ? globalThis.performance.now.bind(globalThis.performance) : Date.now, efa.SYNC_BUDGET_MS = 32;