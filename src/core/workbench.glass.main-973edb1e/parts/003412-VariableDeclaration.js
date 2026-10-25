var xZE = 500,
  AZE = 3e3,
  RZE = 300,
  PZE = 5e3,
  MZE = class extends at {
    constructor(t, e, n, i, r, s) {
      super(), this.host = t, this.remoteAgentService = e, this.remoteAuthorityResolverService = n, this.extensionService = i, this.repairPolicy = r, this.logService = s, this.initialProbeTimer = this._register(new ZE()), this.probeInterval = this._register(new JE()), this.isRunning = !1, this.lastAuthorityRepairAttemptMs = 0, this.probeGeneration = 0, this.transportProbeFailedAfterPromotion = !1, this.debouncedReconcile = this._register(new Wu(() => this.reconcile(), RZE));
    }
    start() {
      this.isRunning || (this.isRunning = !0, this.initialProbeTimer.cancelAndSet(() => this.reconcile(), xZE), this.probeInterval.cancelAndSet(() => this.reconcile(), AZE));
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
      const t = this.host.getConnectionState();
      if (t !== "reconnecting" && t !== "disconnected") return;
      const e = this.host.remoteAuthority;
      if (!this.remoteAuthorityResolverService.getConnectionData(e)) {
        this.maybeRepairUnresolvedAuthority(t, e);
        return;
      }
      if (!(t === "disconnected" && this.host.hadPriorSuccessfulConnection())) {
        if (this.host.isTransportReconnectActive() || this.transportProbeFailedAfterPromotion || this.host.isResolverActivelyConnecting()) {
          this.startProbe({
            promoteOnSuccessFrom: t
          });
          return;
        }
        this.host.promoteToConnected(t), this.remoteAgentService.getConnection() && this.startProbe({});
      }
    }
    maybeRepairUnresolvedAuthority(t, e) {
      if (this.host.isResolverActivelyConnecting() || !this.host.hadPriorSuccessfulConnection() || this.host.isNetworkOffline() || t !== "disconnected" || this.permanentFailureEpoch === this.host.getProvenConnectionEpoch() || this.repairPolicy.getRepairCapability(e).type !== "supported" || this.pendingRepair || Date.now() - this.lastAuthorityRepairAttemptMs < PZE) return;
      const n = this.host.getProvenConnectionEpoch();
      this.pendingRepair = this.extensionService.repairRemoteAuthority(e).then(() => {
        this.logService.info("[WorkspaceConnectionReconciler] Authority repair completed."), this.host.getProvenConnectionEpoch() === n && this.host.repairAfterAuthorityRecovered();
      }, i => {
        B4.isNotAvailable(i) && (this.permanentFailureEpoch = this.host.getProvenConnectionEpoch()), this.logService.warn("[WorkspaceConnectionReconciler] Authority repair failed:", i), !Ra(i) && (this.remoteAuthorityResolverService.getConnectionData(e) || this.host.demoteToDisconnected());
      }).finally(() => {
        this.lastAuthorityRepairAttemptMs = Date.now(), this.pendingRepair = void 0;
      });
    }
    startProbe(t) {
      if (this.pendingProbe) return;
      const e = this.probeGeneration;
      this.pendingProbe = this.probeTransport(t, e).finally(() => {
        this.pendingProbe = void 0;
      });
    }
    async probeTransport(t, e) {
      const n = this.host.getProvenConnectionEpoch();
      try {
        if ((await this.remoteAgentService.getRoundTripTime()) === void 0) throw new Error("Remote management connection is unavailable.");
      } catch (i) {
        if (e !== this.probeGeneration) return;
        this.logService.warn("[WorkspaceConnectionReconciler] Management ping failed after authority resolved:", i), await this.retryTransportAfterFailedProbe(n, e);
        return;
      }
      e === this.probeGeneration && (this.transportProbeFailedAfterPromotion = !1, t.promoteOnSuccessFrom !== void 0 && !this.host.isResolverActivelyConnecting() && this.host.promoteToConnected(t.promoteOnSuccessFrom), this.host.markPriorSuccessfulConnection());
    }
    async retryTransportAfterFailedProbe(t, e) {
      try {
        await this.remoteAgentService.retryConnection();
      } catch (n) {
        if (e !== this.probeGeneration) return;
        this.logService.error("[WorkspaceConnectionReconciler] Transport retry failed after probe failure:", n), this.transportProbeFailedAfterPromotion = !0, this.host.demoteToReconnecting(t);
      }
    }
  };
id(), E(), Xn(), za(), fo(), T0(), bi(), qt(), Ve(), SDi(), Ri(), Zw(), GTi(), E(), bi();
var pEb = class {
    constructor() {
      this._actual = null, this._actualOk = null, this._actualErr = null, this._hasValue = !1, this._value = null, this._hasErr = !1, this._err = null;
    }
    get [Symbol.toStringTag]() {
      return this.toString();
    }
    _ensureActual() {
      return this._actual || (this._actual = new Promise((t, e) => {
        this._actualOk = t, this._actualErr = e, this._hasValue && this._actualOk(this._value), this._hasErr && this._actualErr(this._err);
      })), this._actual;
    }
    resolveOk(t) {
      this._hasValue || this._hasErr || (this._hasValue = !0, this._value = t, this._actual && this._actualOk(t));
    }
    resolveErr(t) {
      this._hasValue || this._hasErr || (this._hasErr = !0, this._err = t, this._actual ? this._actualErr(t) : Sr(t));
    }
    then(t, e) {
      return this._ensureActual().then(t, e);
    }
    catch(t) {
      return this._ensureActual().then(void 0, t);
    }
    finally(t) {
      return this._ensureActual().finally(t);
    }
  },
  DZE = class extends pEb {
    constructor() {
      super(), this._hasErr = !0, this._err = new Mc();
    }
  };
E();
var mEb = !1;
function NZE(t) {
  mEb = t;
}
function Vpt() {
  return mEb;
}
var fEb, gEb;
function gWc(t, e) {
  try {
    return JSON.stringify(t, e);
  } catch {
    return "null";
  }
}
function $Vi(t, e = null, n) {
  return n ? eAk(n, () => JSON.parse(t, e)) : JSON.parse(t, e);
}
var vWc = "$$ref$$",
  LZE = {
    [vWc]: -1
  };
function vEb(t, e = null, n = !1) {
  const i = [];
  return {
    jsonString: (n ? gWc : JSON.stringify)(t, (s, o) => {
      if (typeof o > "u") return LZE;
      if (typeof o == "object") {
        if (o instanceof Ar) {
          const a = i.push(o) - 1;
          return {
            [vWc]: a
          };
        }
        if (e) return e(s, o);
      }
      return o;
    }),
    referencedBuffers: i
  };
}
function _Eb(t, e, n, i) {
  return $Vi(t, (r, s) => {
    if (s) {
      const o = s[vWc];
      if (typeof o == "number") return e[o];
      if (n && s.$mid === $Me.Uri) return n.transformIncoming(s);
    }
    return s;
  }, i);
}
function bEb(t, e) {
  return JSON.stringify(t, e);
}
var _Wc = /^[\w\-.:]+$/;
function bWc(t, e) {
  if ((t.endsWith(".$acceptValue") || t.endsWith(".$initializeExtensionStorage") || t.endsWith(".$setValue")) && e.length >= 2 && typeof e[1] == "string") return {
    extensionId: e[1]
  };
  if ((t === "MainThreadCommands.$executeCommand" || t === "ExtHostCommands.$executeContributedCommand") && typeof e[0] == "string" && e[0].length > 0 && e[0].length <= XYs && _Wc.test(e[0])) return {
    commandId: e[0]
  };
  if (t === "ExtHostDocuments.$acceptModelChanged" && e.length >= 2 && e[1] && typeof e[1] == "object") {
    const n = e[1],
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
      uriScheme: typeof e[0]?.scheme == "string" ? e[0].scheme : void 0,
      isFlush: typeof n.isFlush == "boolean" ? n.isFlush : void 0,
      numChanges: i?.length,
      maxChangeLength: r
    };
  }
  return {};
}
var XYs = 96;
function HVi(t, e) {
  switch (t) {
    case "ExtHostCommands.$executeContributedCommand":
    case "ExtHostCursor.$getEverythingProviderRunCommand":
      {
        const n = e.length > 0 ? e[0] : void 0;
        return typeof n == "string" && n.length > 0 && n.length <= XYs ? `${t}[${n}]` : t;
      }
    default:
      return t;
  }
}
var OZE = new Set(["ExtHostTunnelService.$registerCandidateFinder"]);
function FZE(t) {
  return t ? (e, n) => n && n.$mid === $Me.Uri ? t.transformOutgoing(n) : n : null;
}
var kfe = !1;
function yEb(t) {
  kfe = t;
}
var BZE = !1,
  WVi = 0;
function UZE(t) {
  WVi = t > 0 ? t : 0;
}
function SEb(t, e) {
  const n = t === "MainThreadCommands.$executeCommand";
  if (!n && t !== "MainThreadCommands.$fireCommandActivationEvent") return;
  const i = e[0];
  if (!(typeof i != "string" || i.length === 0 || i.length > XYs || !_Wc.test(i))) {
    if (n && i === "setContext") {
      const r = Array.isArray(e[1]) ? e[1][0] : void 0;
      if (typeof r == "string" && r.length > 0 && r.length <= XYs && _Wc.test(r)) return `setContext:${r}`;
    }
    return i;
  }
}
var GVi = class Jir {
  constructor(e, n) {
    this._getThresholdMs = e, this._onReport = n, this._runStartMs = -1, this._lastEndMs = -1, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._lastReportMs = -1, this._messageCounts = new Map(), this._commandCounts = new Map();
  }
  onMessageStart(e, n) {
    (this._runStartMs < 0 || e - this._lastEndMs > Jir.BREAK_GAP_MS) && (this._runStartMs = e, this._messageCount = 0, this._totalBytes = 0, this._truncated = !1, this._commandsTruncated = !1, this._reportedForRun = !1, this._messageCounts.clear(), this._commandCounts.clear()), this._messageCount++, this._totalBytes += n;
  }
  noteLabel(e) {
    const n = this._messageCounts.get(e);
    n !== void 0 ? this._messageCounts.set(e, n + 1) : this._messageCounts.size < Jir.MAX_TRACKED_LABELS ? this._messageCounts.set(e, 1) : this._truncated = !0;
  }
  noteCommand(e, n) {
    const i = this._commandCounts.get(e);
    i !== void 0 ? (i.count++, i.bytes += n) : this._commandCounts.size < Jir.MAX_TRACKED_COMMANDS ? this._commandCounts.set(e, {
      count: 1,
      bytes: n
    }) : this._commandsTruncated = !0;
  }
  onMessageEnd(e) {
    if (this._lastEndMs = e, this._reportedForRun) return;
    const n = this._getThresholdMs();
    if (n <= 0) return;
    const i = e - this._runStartMs;
    if (!(i < n) && (this._reportedForRun = !0, !(this._lastReportMs >= 0 && e - this._lastReportMs < Jir.REPORT_COOLDOWN_MS))) {
      this._lastReportMs = e;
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
GVi.BREAK_GAP_MS = 50, GVi.MAX_TRACKED_LABELS = 256, GVi.MAX_TRACKED_COMMANDS = 64, GVi.REPORT_COOLDOWN_MS = 6e4;
var kEb = GVi,
  yWc = class cfy {
    constructor() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
    shouldDefer(e) {
      return this._lastEndMs >= 0 && e - this._lastEndMs > kEb.BREAK_GAP_MS && (this._runAccumMs = 0), this._runAccumMs > cfy.SYNC_BUDGET_MS;
    }
    noteDispatched(e, n) {
      this._runAccumMs += n - e, this._lastEndMs = n;
    }
    reset() {
      this._runAccumMs = 0, this._lastEndMs = -1;
    }
  };
yWc.clockNow = globalThis.performance && typeof globalThis.performance.now == "function" ? globalThis.performance.now.bind(globalThis.performance) : Date.now, yWc.SYNC_BUDGET_MS = 32;