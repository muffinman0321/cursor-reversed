async function Q$x(t, e) {
  const n = KWn(t, pYt.fromBinary),
    {
      answer: i
    } = n;
  switch (i.case) {
    case "execApproval":
      return n.toBinary(wLt);
    case "mcpElicitation":
      {
        const s = async () => (await e({
          sessionId: n.sessionId,
          interactionId: n.interactionId
        }))?.question;
        return n.answer = {
          case: "mcpElicitation",
          value: await Z$x(i.value, s)
        }, n.toBinary(wLt);
      }
    case "interactionResponse":
    case void 0:
      break;
    default:
      throw CLt("Remote controllers cannot answer this kind of request");
  }
  const r = i.value?.result;
  switch (r?.case) {
    case "askQuestionInteractionResponse":
      {
        const s = r.value.result?.result.case;
        if (s !== "success" && s !== "rejected") throw CLt("Remote controllers can only answer or skip a question");
        break;
      }
    case "webSearchRequestResponse":
    case "webFetchRequestResponse":
    case "switchModeRequestResponse":
    case "generateImageRequestResponse":
      if (r.value.result.case === void 0) throw new Ts("Remote Agent Host interaction answer is empty", tr.InvalidArgument);
      break;
    case "mcpAuthRequestResponse":
      if (r.value.result.case !== "rejected") throw CLt("Remote controllers can only decline a sign-in prompt");
      break;
    case "connectScmRequestResponse":
      if (r.value.result.case !== "rejected" && r.value.result.case !== "failed") throw CLt("Remote controllers can only decline a sign-in prompt");
      break;
    case void 0:
      throw new Ts("Remote Agent Host interaction answer is empty", tr.InvalidArgument);
    default:
      throw CLt("Remote controllers cannot answer this kind of request");
  }
  return n.toBinary(wLt);
}
async function Z$x(t, e) {
  switch (t.action) {
    case G4e.DECLINE:
    case G4e.CANCEL:
      return new W4e({
        action: t.action
      });
    case G4e.ACCEPT:
      {
        const n = await e();
        return n?.case !== "mcpElicitation" ? new W4e({
          action: G4e.CANCEL
        }) : new W4e({
          action: t.action,
          content: J$x(t.content, n.value.elicitation?.requestedSchemaJson ?? "")
        });
      }
    default:
      throw new Ts("Remote Agent Host interaction answer is empty", tr.InvalidArgument);
  }
}
function J$x(t, e) {
  let n;
  try {
    n = JSON.parse(e);
  } catch {
    throw new Ts("Remote Agent Host form has no valid schema", tr.FailedPrecondition);
  }
  const i = eHx(t, n),
    r = hxa(i, n);
  if (r !== void 0) throw new Ts(r, tr.InvalidArgument);
  const s = dxa(i, n);
  if (Object.values(s).some(o => typeof o == "number" && !Number.isFinite(o))) throw new Ts("Remote Agent Host form numbers must be finite", tr.InvalidArgument);
  return _h.fromJson(s);
}
function eHx(t, e) {
  const n = e?.properties ?? {},
    i = Object.create(null);
  for (const [r, s] of Object.entries(t?.fields ?? {})) {
    if (!Object.hasOwn(n, r)) throw new Ts(`${r} is not a field of this form`, tr.InvalidArgument);
    const o = s.kind;
    if (o.case === "listValue" && L0t(Jrt(n[r])).kind === "multiSelect") {
      i[r] = o.value.values.map(l => {
        const c = Xry(l);
        if (c === void 0) throw new Ts(`${r} must be a list of single values`, tr.InvalidArgument);
        return c;
      });
      continue;
    }
    const a = Xry(s);
    if (a === void 0) throw new Ts(`${r} must be a single value`, tr.InvalidArgument);
    i[r] = a;
  }
  return i;
}
function Xry(t) {
  const e = t.kind;
  return e.case === "stringValue" || e.case === "numberValue" || e.case === "boolValue" ? String(e.value) : void 0;
}
var Z1e = t => `/${rue.typeName}/${t.name}`,
  tHx = new Map([[Z1e(rue.methods.createSession), {
    kind: "unary",
    invoke: (t, e) => t.createRemoteSession(K$x(e))
  }], [Z1e(rue.methods.listSessions), {
    kind: "unary",
    invoke: (t, e) => t.listSessions(e)
  }], [Z1e(rue.methods.watchSessions), {
    kind: "server_streaming",
    invoke: (t, e, n) => t.watchSessions(e, n)
  }], [Z1e(rue.methods.sendMessage), {
    kind: "unary",
    invoke: (t, e) => t.sendMessage(q$x(e))
  }], [Z1e(rue.methods.sendAction), {
    kind: "unary",
    invoke: (t, e) => t.sendAction(z$x(e))
  }], [Z1e(rue.methods.interruptTurn), {
    kind: "unary",
    invoke: (t, e) => t.interruptTurn(Y$x(e))
  }], [Z1e(rue.methods.cancelQueuedTurn), {
    kind: "unary",
    invoke: (t, e) => t.cancelQueuedTurn(X$x(e))
  }], [Z1e(rue.methods.respondToInteraction), {
    kind: "unary",
    invoke: async (t, e) => t.respondToInteraction(await Q$x(e, n => lHx(t, n)))
  }], [Z1e(rue.methods.attachSession), {
    kind: "server_streaming",
    invoke: (t, e, n) => t.attachSession(e, n)
  }], [Z1e(rue.methods.getSessionBlobs), {
    kind: "unary",
    invoke: (t, e) => t.getSessionBlobs(e)
  }], [Z1e(rue.methods.readFile), {
    kind: "server_streaming",
    invoke: (t, e, n) => t.readFile(e, n)
  }], [Z1e(rue.methods.listWorkspaces), {
    kind: "unary",
    invoke: (t, e) => t.listWorkspaces(e)
  }], [Z1e(rue.methods.listSkills), {
    kind: "unary",
    invoke: (t, e) => t.listSkills(e)
  }]]),
  nHx = new Set(Object.values(rue.methods).map(Z1e));
async function* iHx(t, e, n) {
  if (e.kind !== VMe.REQUEST) {
    yield Kpu(e.id, tr.InvalidArgument);
    return;
  }
  const i = tHx.get(e.method);
  if (i === void 0) {
    yield Kpu(e.id, nHx.has(e.method) ? tr.PermissionDenied : tr.Unimplemented);
    return;
  }
  try {
    if (i.kind === "unary") {
      const r = await i.invoke(t, e.data);
      yield Vpu(e.id, r);
      return;
    }
    for await (const r of i.invoke(t, e.data, n)) yield Vpu(e.id, r);
    yield Vpu(e.id, new Uint8Array());
  } catch (r) {
    yield Kpu(e.id, rHx(r));
  }
}
function rHx(t) {
  const e = Ts.from(t);
  if (e.code !== tr.Unknown) return e.code;
  if (sHx(t)) return tr.Unimplemented;
  if (oHx(t) || aHx(t)) return tr.InvalidArgument;
  const n = e.rawMessage.toLowerCase();
  return n.includes("already exists") ? tr.AlreadyExists : n.includes("not found") ? tr.NotFound : n.includes("is required") || n.includes("must be") ? tr.InvalidArgument : n.includes("is disposing") ? tr.Unavailable : n.includes("cursor too old") ? tr.OutOfRange : tr.Internal;
}
function sHx(t) {
  return t instanceof Error ? t.name === "AgentHostWorkspaceListUnsupportedError" ? !0 : "code" in t && t.code === "WORKSPACE_LIST_UNSUPPORTED" : !1;
}
function oHx(t) {
  return t instanceof Error ? t.name === "AgentHostSendNowRequiresUserMessageError" ? !0 : "code" in t && t.code === "SEND_NOW_REQUIRES_USER_MESSAGE" : !1;
}
function aHx(t) {
  return t instanceof Error ? t.name === "AgentHostInvalidInteractionResponseError" ? !0 : "code" in t && t.code === "INTERACTION_RESPONSE_INVALID" : !1;
}
function Vpu(t, e) {
  return new e3n({
    id: t,
    kind: VMe.RESPONSE,
    data: e
  });
}
function Kpu(t, e) {
  return new e3n({
    id: t,
    kind: VMe.ERROR,
    error: JSON.stringify({
      kind: "connect_error",
      code: e
    })
  });
}
async function lHx(t, {
  sessionId: e,
  interactionId: n
}) {
  const i = t.watchSessionInteractions(new D2n({
    sessionId: e
  }).toBinary())[Symbol.asyncIterator]();
  try {
    const r = await i.next();
    if (r.done) return;
    const s = t2i.fromBinary(r.value).event;
    return (s.case === "snapshot" ? s.value.interactions : []).find(a => a.interactionId === n);
  } finally {
    await i.return?.();
  }
}
E(), _a(), ISs(), bi();
var cHx = String(tLo);
function uHx(t) {
  return t.kind === VMe.RESPONSE && t.method === G1d;
}
function dHx(t) {
  return t.kind === VMe.RESPONSE && t.method === q1d;
}
function hHx(t) {
  let e;
  try {
    e = $0g.fromBinary(t.data);
  } catch {
    return;
  }
  if (!(e.protocolRevision !== tLo || e.initialWindowBytes === 0 || e.initialWindowFrames === 0)) return {
    bytes: e.initialWindowBytes,
    frames: e.initialWindowFrames
  };
}
function pHx(t) {
  try {
    const e = H0g.fromBinary(t.data);
    return {
      bytes: e.bytes,
      frames: e.frames
    };
  } catch {
    return;
  }
}
var mHx = class {
    constructor(t) {
      this._window = t, this._bytes = t.bytes, this._frames = t.frames;
    }
    grant(t) {
      this._bytes += t.bytes, this._frames += t.frames, this._wake?.();
    }
    async acquire(t, e) {
      if (t !== 0) {
        for (;;) {
          if (e.isCancellationRequested) throw new Mc();
          if (this._canSend(t)) break;
          await new Promise(n => {
            let i;
            const r = () => {
              i?.dispose(), this._wake === r && (this._wake = void 0), n();
            };
            this._wake = r, i = e.onCancellationRequested(r);
          });
        }
        this._bytes -= t, this._frames -= 1;
      }
    }
    _canSend(t) {
      return this._frames >= 1 && (this._bytes >= t || this._bytes >= this._window.bytes);
    }
  },
  Ypu = "remoteAgentHost.targetId",
  fHx = /^[A-Za-z0-9_-]{1,128}$/,
  gHx = "1.0.0",
  vHx = 1e3,
  _Hx = 3e4,
  bHx = 5 * 6e4,
  yHx = 5 * 6e4,
  SHx = 3e4,
  kHx = "Remote Control proof is stale",
  wHx = 6e4,
  CHx = 3e4,
  Qry = 1e4,
  THx = 1e4,
  EHx = 2,
  IHx = 3,
  xHx = 4;
function AHx(t) {
  return {
    "x-cursor-agent-host-target-id": t.targetId,
    "x-cursor-agent-host-display-name-utf8": encodeURIComponent(t.displayName),
    "x-cursor-agent-host-version": t.agentHostVersion
  };
}
function Zry(t) {
  const e = sro(t);
  return e === g3l.DISABLED || esy(e);
}
function Jry(t) {
  return esy(sro(t));
}
function esy(t) {
  return t === EHx || t === IHx;
}
function RHx(t) {
  const e = Ts.from(t);
  return e.code === tr.Aborted && e.findDetails(lwg).length > 0;
}
function tsy(t, e) {
  return new Promise((n, i) => {
    Ut.navigator.locks.request(t, e, r => {
      if (r === null) {
        n(void 0);
        return;
      }
      const s = new df();
      return n(On(() => void s.complete())), s.p;
    }).catch(i);
  });
}
function nsy(t) {
  const e = Ts.from(t);
  return e.code === tr.FailedPrecondition && e.rawMessage.startsWith(kHx);
}
function sro(t) {
  const e = Ts.from(t);
  if (e.code === tr.FailedPrecondition) return e.findDetails(awg)[0]?.reason;
}
var Xpu = class extends at {
  constructor(t, e, n, i, r, s, o) {
    super(), this._requestedName = t, this._providerService = e, this._storageService = i, this._authService = r, this._logService = s, this._lifetimeAbort = new AbortController(), this._lifetimeToken = this._register(Pde(this._lifetimeAbort.signal)).token, this._authAbort = new AbortController(), this._teamScopeAbort = new AbortController(), this._desiredEnabled = !1, this._loopActive = !1, this._accessAllowed = !0, this._accessManaged = !1, this._registrationTimeoutMs = THx, this._renameRetry = this._register(new ei()), this._renameOwedOnAccess = !1, this._authId = this._authService.getCurrentAuthId(), this._remoteAgentHostGate = o.getFeatureGateProperty(Kdt), o.checkFeatureGate(Kdt, {
      disableExposureLog: !1
    }), this._backendClient = this._register(n.createInstance(gb, {
      service: nNi
    })), this._sessionRouter = this._register(n.createInstance(zpu)), this._computerKey = n.createInstance(Hpu), this._controllerTrust = this._register(n.createInstance(qpu, this._backendClient, (c, u) => this._signComputerProof(c, {
      challenge: u
    }))), this._register(this._providerService.onDidChangeRegistration(() => {
      if (!this._providerService.hasProvider()) {
        this._abortConnections(), this._reconnectWait?.cancel();
        return;
      }
      this._tryAutomaticEnrollment();
    })), this._register(vC.setRequestHandler((c, u) => c ? this._enrollThisMachine(u) : this._unenrollThisMachine())), this._register(vC.onDidChangePending(c => {
      !c && this._automaticEnrollmentAllowance !== this._lastAutomaticEnrollmentAttempt && this._tryAutomaticEnrollment();
    })), this._register(this._remoteAgentHostGate.event(() => this._onRemoteAgentHostGateChanged())), this._register(eh(c => {
      this._requestedName.read(c), this._onRequestedNameChanged();
    }));
    const a = () => this._onAuthChanged();
    this._authService.addLoginChangedListener(a), this._register(On(() => this._authService.removeLoginChangedListener(a)));
    const l = () => {
      this._teamScopeAbort.abort(), this._teamScopeAbort = new AbortController(), this._connectGeneration = void 0;
    };
    this._register(this._authService.onDidChangeTeamIds(l)), this._register(this._authService.onDidChangeActiveTeamId(l)), this._register(On(() => {
      this._desiredEnabled = !1, this._disconnect(), this._lifetimeAbort.abort();
    })), this._startFromLocalEnrollment();
  }
  setAutomaticEnrollmentAllowed(t, e) {
    if (!(this._lifetimeAbort.signal.aborted || t !== this._authId)) {
      if (!e) {
        this._automaticEnrollmentAllowance?.abort(), this._automaticEnrollmentAllowance = void 0;
        return;
      }
      this._automaticEnrollmentAllowance === void 0 && (this._automaticEnrollmentAllowance = new AbortController(), this._tryAutomaticEnrollment());
    }
  }
  isEligibleForFirstRegistration(t) {
    return this._lifetimeAbort.signal.aborted || t !== this._authId ? Promise.resolve(!1) : (this._firstRegistrationEligibility?.authId !== t && (this._firstRegistrationEligibility = {
      authId: t,
      value: this._readFirstRegistrationEligibility(this._authAbort.signal)
    }), this._firstRegistrationEligibility.value);
  }
  setAccessAllowed(t, e) {
    if (t !== this._authId || this._lifetimeAbort.signal.aborted) return;
    const n = this._accessManaged && this._accessAllowed;
    if (this._accessManaged = !0, this._accessAllowed = t !== void 0 && e, !e) {
      const i = this._lastSentName !== void 0 ? this._lastSentName !== this._requestedName.get() : vC.pending;
      this._desiredEnabled && i && (this._renameOwedOnAccess = !0), this._abortConnections();
      return;
    }
    n || (this._startFromLocalEnrollment(), this._renameOwedOnAccess && (this._renameOwedOnAccess = !1, this._onRequestedNameChanged()));
  }
  _tryAutomaticEnrollment() {
    const t = this._authId;
    this._lifetimeAbort.signal.aborted || !this._accessAllowed || !this._remoteAgentHostGate.nonReactive() || t === void 0 || this._automaticEnrollmentAllowance === void 0 || this._automaticEnrollmentAllowance.signal.aborted || vC.pending || W6v(this._storageService, t) || (this._lastAutomaticEnrollmentAttempt = this._automaticEnrollmentAllowance, vC.requestEnabled(!0, "automatic"));
  }
  get _active() {
    return !this._lifetimeAbort.signal.aborted && this._accessAllowed && this._remoteAgentHostGate.nonReactive() && this._desiredEnabled;
  }
  reconnect(t) {
    if (this._connectionAbort === void 0) {
      this._tryAutomaticEnrollment();
      return;
    }
    this._logService.info(`[RemoteAgentHostTarget] ${t}; reconnecting`), this._abortConnections();
  }
  redialOnGoaway() {
    this._goaway?.complete();
  }
  _abortConnections() {
    this._connectionAbort?.abort(), this._drainingConnectionAbort?.abort();
  }
  _onRemoteAgentHostGateChanged() {
    if (this._remoteAgentHostGate.nonReactive()) {
      this._startFromLocalEnrollment();
      return;
    }
    this._lastAutomaticEnrollmentAttempt = void 0, this._desiredEnabled = !1, this._disconnect(), this._publishEnrolled(!1);
  }
  _onAuthChanged() {
    const t = this._authService.getCurrentAuthId();
    t !== this._authId && (this._authAbort.abort(), this._authAbort = new AbortController(), this._automaticEnrollmentAllowance?.abort(), this._automaticEnrollmentAllowance = void 0, this._lastAutomaticEnrollmentAttempt = void 0, this._firstRegistrationEligibility = void 0, this._renameRetry.clear(), this._renameOwedOnAccess = !1, this._lastSentName = void 0, this._authId = t, this._accessManaged && (this._accessAllowed = !1), this._desiredEnabled = !1, this._disconnect(), this._startFromLocalEnrollment());
  }
  _startFromLocalEnrollment() {
    const t = this._remoteAgentHostGate.nonReactive() && Tsc(this._storageService, this._authId);
    if (this._publishEnrolled(t), !t) {
      this._tryAutomaticEnrollment();
      return;
    }
    this._desiredEnabled = !0, this._run();
  }
  async _enrollThisMachine(t) {
    const e = this._authId,
      n = this._automaticEnrollmentAllowance;
    if (this._lifetimeAbort.signal.aborted || !this._accessAllowed || !this._remoteAgentHostGate.nonReactive() || e === void 0 || t === "automatic" && (n === void 0 || n.signal.aborted || W6v(this._storageService, e))) return !1;
    const i = this._authAbort.signal,
      r = this._teamScopeAbort.signal,
      s = AbortSignal.any([i, r]),
      o = new AbortController();
    this._enrollAbort = o;
    const a = AbortSignal.any([this._lifetimeAbort.signal, o.signal, ...(t === "automatic" && n !== void 0 ? [n.signal] : [])]),
      l = AbortSignal.any([a, s, AbortSignal.timeout(this._registrationTimeoutMs)]),
      c = !this._desiredEnabled;
    let u, d;
    try {
      if (await this._providerService.waitForProviderRegistration(l), l.throwIfAborted(), !this._accessAllowed || !this._remoteAgentHostGate.nonReactive()) return !1;
      u = this._enrollment(), this._logService.info(`[RemoteAgentHostTarget] enabling as ${u.displayName}`), d = await this._enable(u, t, l, c && t === "user"), this._markRegistrationHistory(e);
    } catch (f) {
      if (l.aborted || this._logService.warn(`[RemoteAgentHostTarget] enroll failed with code ${Ts.from(f).code}`), !s.aborted && c) {
        this._desiredEnabled = !1;
        const g = xP(f),
          _ = Ts.from(f).code === tr.PermissionDenied;
        t === "automatic" && !l.aborted && !g && !_ && n !== void 0 && n === this._automaticEnrollmentAllowance && Tat(f) && n.abort();
      }
      return !i.aborted && Jry(f) && (this._disconnect(), this._stopAfterTypedDisable(!0)), !1;
    } finally {
      this._enrollAbort === o && (this._enrollAbort = void 0);
    }
    if (i.aborted) return !1;
    const h = r.aborted && !this._lifetimeAbort.signal.aborted && !o.signal.aborted,
      p = this._remoteAgentHostGate.nonReactive();
    if ((a.aborted && !h || !p) && !(!c && !this._lifetimeAbort.signal.aborted && Tsc(this._storageService, e))) {
      if (this._desiredEnabled = !1, r.aborted) return this._logService.warn("[RemoteAgentHostTarget] withdrawn enroll was acknowledged under a previous team scope; not revoking under the new one"), !1;
      try {
        await this._revoke(AbortSignal.any([s, AbortSignal.timeout(this._registrationTimeoutMs)]), d.enrollmentGeneration);
      } catch (g) {
        this._logService.warn(`[RemoteAgentHostTarget] revoke of a withdrawn enroll failed with code ${Ts.from(g).code}`);
      }
      return !1;
    }
    return this._enableGeneration = d.enrollmentGeneration, r.aborted || (this._connectGeneration = d.enrollmentGeneration), this._lastSentName = u.displayName, d.displayName !== void 0 && d.displayName !== "" && vHw(this._storageService, e, d.displayName), XDs(this._storageService, e, !0), p ? (this._desiredEnabled = !0, this._publishEnrolled(!0), this._run(), !0) : !1;
  }
  async _unenrollThisMachine() {
    const t = this._authId;
    if (t === void 0) return !1;
    const e = AbortSignal.any([this._authAbort.signal, this._teamScopeAbort.signal]);
    try {
      await this._revoke(AbortSignal.any([e, AbortSignal.timeout(this._registrationTimeoutMs)])), this._markRegistrationHistory(t);
    } catch (n) {
      return this._logService.warn(`[RemoteAgentHostTarget] revoke failed with code ${Ts.from(n).code}`), !1;
    }
    return XDs(this._storageService, t, !1), t !== this._authId ? !1 : (this._desiredEnabled = !1, this._disconnect(), this._publishEnrolled(!1), !0);
  }
  async _run() {
    if (this._loopActive) {
      this._reconnectWait?.cancel();
      return;
    }
    this._loopActive = !0;
    let t = 0,
      e = !1,
      n;
    try {
      for (; this._active;) {
        const i = this._authAbort.signal,
          r = this._authId,
          s = Date.now(),
          o = this._computerKey.relayClockOffsetMs;
        let a = !1,
          l = !1,
          c = !1,
          u = !1;
        !e && this._drainingConnectionAbort === void 0 && vC.setConnectionState("connecting"), this._providerService.hasProvider() || (n?.dispose(), n = void 0);
        try {
          if (await this._providerService.waitForProviderRegistration(AbortSignal.any([this._lifetimeAbort.signal, i])), !this._active) return;
          if (i.aborted || n === void 0 && (n = await this._acquireTunnelOwnership(), n === void 0 || !this._providerService.hasProvider())) continue;
          const g = await this._connectHeaders(i);
          if (!this._active) return;
          if (i.aborted || !this._providerService.hasProvider()) continue;
          u = (await this._connect(g)) === "goaway", a = !u;
        } catch (g) {
          if (!this._active) return;
          if (i.aborted && this._authId !== r) continue;
          if (Zry(g)) {
            this._logService.info(`[RemoteAgentHostTarget] disabled by the relay (reason ${sro(g)}); stopping this target`), this._stopAfterTypedDisable(Jry(g));
            return;
          }
          if (!this._providerService.hasProvider()) {
            t = 0;
            continue;
          }
          const _ = Ts.from(g).code;
          a = _ !== tr.Canceled, l = nsy(g), c = RHx(g) && this._drainingConnectionAbort === void 0, a && this._logService.warn(`[RemoteAgentHostTarget] tunnel ended with code ${_}; reconnecting`);
        }
        const d = l && Math.abs(this._computerKey.relayClockOffsetMs - o) >= SHx;
        e = l && !d, u || vC.setConnectionState(e ? "clockSkewed" : "connecting");
        const h = Date.now() - s >= wHx;
        h && (t = 0);
        let p = h && a ? Math.random() * CHx : g$e(t, vHx, _Hx);
        d ? p = 0 : e ? p = bHx * (.5 + Math.random() / 2) : c ? (p = yHx * (.5 + Math.random() / 2), this._logService.info(`[RemoteAgentHostTarget] another instance of this computer holds the target; reconnecting in ${Math.round(p / 1e3)} s`)) : u && this._logService.info(`[RemoteAgentHostTarget] the tunnel's connection received GOAWAY; opening a replacement in ${Math.round(p)} ms`), t++;
        const f = new Al(this._lifetimeToken);
        this._reconnectWait = f;
        try {
          await pd(p, f.token);
        } catch {
          if (this._lifetimeToken.isCancellationRequested) return;
        } finally {
          this._reconnectWait = void 0, f.dispose();
        }
      }
    } finally {
      this._drainingConnectionAbort?.abort(), n?.dispose(), this._loopActive = !1, vC.setConnectionState("disconnected");
    }
  }
  async _acquireTunnelOwnership() {
    const t = `remote-agent-host-tunnel:${this._getOrCreateTargetId()}`,
      e = await tsy(t, {
        ifAvailable: !0
      });
    if (e !== void 0) return e;
    vC.setConnectionState("otherWindow");
    const n = new AbortController(),
      i = this._providerService.onDidChangeRegistration(() => {
        this._providerService.hasProvider() || n.abort();
      }),
      r = AbortSignal.any([this._lifetimeAbort.signal, n.signal]);
    try {
      const s = await tsy(t, {
        signal: r
      });
      return vC.setConnectionState("connecting"), s;
    } catch (s) {
      if (!r.aborted) throw s;
      return;
    } finally {
      i.dispose();
    }
  }
  _enrollment() {
    return {
      targetId: this._getOrCreateTargetId(),
      displayName: this._requestedName.get(),
      agentHostVersion: gHx
    };
  }
  _onRequestedNameChanged() {
    if (this._lastSentName !== this._requestedName.get()) {
      if (vC.pending) {
        this._renameRetry.value = sn.once(vC.onDidChangePending)(() => this._onRequestedNameChanged());
        return;
      }
      if (!this._active) {
        this._renameOwedOnAccess = this._desiredEnabled && !this._accessAllowed;
        return;
      }
      vC.requestEnabled(!0);
    }
  }
  async _readFirstRegistrationEligibility(t) {
    try {
      const e = await aV(() => this._backendClient.get(), {
        signal: t,
        timeoutMs: this._registrationTimeoutMs
      });
      t.throwIfAborted();
      const n = await e.getSharedTargetRegistrationState({
        targetId: this._getOrCreateTargetId()
      }, {
        signal: t,
        timeoutMs: this._registrationTimeoutMs
      });
      return t.throwIfAborted(), n.hasEnrollmentHistory === !1;
    } catch {
      return !1;
    }
  }
  _markRegistrationHistory(t) {
    t === this._authId && (this._firstRegistrationEligibility = {
      authId: t,
      value: Promise.resolve(!1)
    });
  }
  async _enable(t, e, n, i) {
    const r = this._authId;
    if (r === void 0) throw new Ts("signed out during Enable", tr.Unauthenticated);
    const s = await aV(() => this._backendClient.get(), {
      signal: n,
      timeoutMs: this._registrationTimeoutMs
    });
    if (n.throwIfAborted(), !this._accessAllowed) throw new Ts("Remote Control access is suspended", tr.PermissionDenied);
    const o = await this._computerKey.publicKeyJwk(r);
    n.throwIfAborted(), this._throwIfSwitchedFrom(r), G6v(this._storageService, r) && (this._logService.info("[RemoteAgentHostTarget] the relay refused this computer\u2019s key; resetting it before Enable"), await this._revoke(n), this._throwIfSwitchedFrom(r));
    const a = {
        ...t,
        publicKeyJwk: o,
        registrationReason: e === "automatic" ? xSs.AUTOMATIC : xSs.MANUAL
      },
      l = {
        timeoutMs: this._registrationTimeoutMs
      };
    let c;
    try {
      c = await s.enableSharedTarget(a, l);
    } catch (u) {
      if (!i || sro(u) !== xHx) throw u;
      this._throwIfSwitchedFrom(r);
      const d = xi();
      this._storageService.store(Ypu, d, -1, 1), this._logService.info("[RemoteAgentHostTarget] the relay retired this computer\u2019s target id; enabling under a new one"), c = await s.enableSharedTarget({
        ...a,
        targetId: d
      }, l);
    }
    return q6v(this._storageService, r, !1), {
      enrollmentGeneration: c.enrollmentGeneration,
      displayName: c.displayName
    };
  }
  _throwIfSwitchedFrom(t) {
    if (t !== this._authId) throw new Ts("user switched during Enable", tr.Aborted);
  }
  _publishEnrolled(t) {
    vC.set(t), vC.setDisplayName(t ? gHw(this._storageService, this._authId) : ""), vC.setKeyRefused(!t && G6v(this._storageService, this._authId)), this._controllerTrust.setEnrollment({
      authId: this._authId,
      enrolledTargetId: t ? this._getOrCreateTargetId() : void 0
    });
  }
  async _connectHeaders(t) {
    const e = this._enrollment(),
      n = AHx(e),
      i = this._connectGeneration ?? (await this._readConnectGeneration(e.targetId, t));
    if (i === void 0) return n;
    const r = await this._signComputerProof("ConnectTarget", {
      generation: i
    });
    return r !== void 0 && (n[g$x] = r), n;
  }
  async _readConnectGeneration(t, e) {
    const n = this._teamScopeAbort.signal,
      i = AbortSignal.any([this._lifetimeAbort.signal, e]),
      r = await aV(() => this._backendClient.get(), {
        signal: i,
        timeoutMs: this._registrationTimeoutMs
      });
    i.throwIfAborted();
    const s = await this._readEnrollmentGeneration(r, t, i);
    return !i.aborted && !n.aborted && (this._connectGeneration = s), s;
  }
  async _readEnrollmentGeneration(t, e, n) {
    const i = {
      signal: n,
      timeoutMs: this._registrationTimeoutMs
    };
    try {
      const r = await t.getSharedTargetRegistrationState({
        targetId: e
      }, i);
      return r.state === t3n.ENABLED ? r.enrollmentGeneration : void 0;
    } catch (r) {
      if (Ts.from(r).code !== tr.Unimplemented) throw r;
      return (await t.listSharedTargets({}, i)).targets.find(o => o.targetId === e)?.enrollmentGeneration;
    }
  }
  async _signComputerProof(t, e) {
    const n = this._authId;
    if (n === void 0) return;
    const i = await this._authService.getAccessToken();
    return this._computerKey.signProof(n, t, {
      ...e,
      targetId: this._getOrCreateTargetId(),
      accessToken: i
    });
  }
  async _revoke(t, e) {
    const n = await aV(() => this._backendClient.get(), {
      signal: t,
      timeoutMs: this._registrationTimeoutMs
    });
    t.throwIfAborted();
    const i = this._getOrCreateTargetId(),
      r = {
        timeoutMs: this._registrationTimeoutMs
      };
    try {
      await n.revokeSharedTarget({
        targetId: i,
        expectedEnrollmentGeneration: e ?? this._enableGeneration
      }, r);
    } catch (s) {
      t.throwIfAborted();
      const o = Ts.from(s).code;
      if (o === tr.NotFound) return;
      if (e !== void 0 || o !== tr.FailedPrecondition || Zry(s)) throw s;
      let a,
        l = !1;
      try {
        const c = await n.getSharedTargetRegistrationState({
          targetId: i
        }, r);
        switch (t.throwIfAborted(), c?.state) {
          case t3n.DISABLED:
            return;
          case t3n.NOT_ENROLLED:
            l = !0;
            break;
          case t3n.ENABLED:
            a = c.enrollmentGeneration;
            break;
          default:
            throw new Ts("Remote Control enrollment state is unknown", tr.FailedPrecondition);
        }
      } catch (c) {
        if (t.throwIfAborted(), Ts.from(c).code !== tr.Unimplemented) throw c;
        const u = await n.listSharedTargets({}, r);
        t.throwIfAborted();
        const d = u.targets.find(h => h.targetId === i);
        if (d === void 0) return;
        a = d.enrollmentGeneration;
      }
      if (!l && (a === void 0 || !Number.isInteger(a) || a <= 0 || a > 2147483647)) throw new Ts("Remote Control enrollment generation is unknown", tr.FailedPrecondition);
      await n.revokeSharedTarget({
        targetId: i,
        expectedEnrollmentGeneration: a
      }, r);
    }
  }
  _disconnect() {
    this._enableGeneration = void 0, this._connectGeneration = void 0, this._enrollAbort?.abort(), this._abortConnections();
  }
  _stopAfterTypedDisable(t) {
    this._desiredEnabled = !1, this._enableGeneration = void 0, this._connectGeneration = void 0, this._enrollAbort?.abort(), this._authId !== void 0 && (XDs(this._storageService, this._authId, !1), q6v(this._storageService, this._authId, t)), this._publishEnrolled(!1);
  }
  async _connect(t) {
    const e = new AbortController();
    this._connectionAbort = e;
    const n = new df();
    this._goaway = n;
    const i = this._serve(t, e),
      r = await Promise.race([i.then(() => "ended"), n.p.then(() => "goaway")]);
    return r === "goaway" && (this._drainingConnectionAbort?.abort(), this._drainingConnectionAbort = e, this._connectionAbort = void 0, i.catch(s => {
      this._logService.trace(`[RemoteAgentHostTarget] draining tunnel ended with code ${Ts.from(s).code}`);
    }).finally(() => {
      this._drainingConnectionAbort === e && (this._drainingConnectionAbort = void 0);
    })), r;
  }
  async _serve(t, e) {
    const n = Rzt(),
      i = AbortSignal.any([this._lifetimeAbort.signal, this._authAbort.signal, e.signal]),
      r = new Al(),
      s = new ua(),
      o = new Set(),
      a = new JE();
    let l,
      c = !0;
    try {
      const u = await aV(() => this._backendClient.get(), {
        signal: i,
        timeoutMs: this._registrationTimeoutMs
      });
      i.throwIfAborted();
      const d = u.connectTarget(n, {
        headers: {
          ...t,
          [W1d]: cHx
        },
        signal: i,
        onHeader: _ => {
          const b = Date.parse(_.get("date") ?? "");
          l = Number.isNaN(b) ? void 0 : b - Date.now();
        }
      });
      let h;
      const p = new Map();
      let f = Date.now();
      const g = () => {
        if (Date.now() - f > V1d) {
          this._logService.warn("[RemoteAgentHostTarget] no inbound frame within the silence limit; dropping the tunnel"), e.abort();
          return;
        }
        n.write(new e3n({
          id: xi(),
          method: $1d,
          kind: VMe.REQUEST
        })).catch(() => {});
      };
      g(), a.cancelAndSet(g, nLo);
      for await (const _ of d) {
        f = Date.now(), this._connectionAbort === e && vC.setConnectionState("connected");
        const b = c;
        if (c = !1, b && this._controllerTrust.reloadPendingApprovals(), uHx(_)) {
          b && (h = hHx(_));
          continue;
        }
        if (dHx(_)) {
          const w = pHx(_);
          w !== void 0 && p.get(_.id)?.grant(w);
          continue;
        }
        if (_.kind === VMe.RESPONSE && _.method === j1d) {
          s.get(_.id)?.cancel();
          continue;
        }
        if (_.kind === VMe.RESPONSE && _.method === H1d) {
          this._controllerTrust.reloadPendingApprovals();
          continue;
        }
        if (_.kind !== VMe.REQUEST || s.has(_.id)) continue;
        const y = new Al(r.token);
        s.set(_.id, y);
        const S = h === void 0 ? void 0 : new mHx(h);
        S !== void 0 && p.set(_.id, S);
        const k = this._dispatch(_, y, n, S).finally(() => {
          p.delete(_.id), s.deleteAndDispose(_.id), o.delete(k);
        });
        o.add(k);
      }
    } catch (u) {
      const d = nsy(u);
      throw c && !d && Ts.from(u).code === tr.FailedPrecondition && (this._connectGeneration = void 0), d && l !== void 0 && (this._logService.warn(`[RemoteAgentHostTarget] the relay refused this computer\u2019s proof as stale; relay clock offset ${l} ms`), this._computerKey.relayClockOffsetMs = l), u;
    } finally {
      a.dispose(), n.close(), r.dispose(!0), s.dispose(), await Xd(Promise.allSettled(o), Qry, () => {
        this._logService.warn(`[RemoteAgentHostTarget] ${o.size} dispatch(es) did not settle within ${Qry}ms of teardown`);
      }), this._connectionAbort === e && (this._connectionAbort = void 0, c || vC.setConnectionState("connecting"));
    }
  }
  async _dispatch(t, e, n, i) {
    try {
      for await (const r of iHx(this._sessionRouter, t, e.token)) i !== void 0 && r.kind === VMe.RESPONSE && (await i.acquire(r.data.byteLength, e.token)), await n.write(r);
    } catch (r) {
      this._logService.trace(`[RemoteAgentHostTarget] dispatch ${t.id} ended before its next write: ${Ts.from(r).code}`);
    }
  }
  _getOrCreateTargetId() {
    const t = this._storageService.get(Ypu, -1);
    if (t !== void 0 && fHx.test(t)) return t;
    const e = xi();
    return this._storageService.store(Ypu, e, -1, 1), e;
  }
};
Xpu = Ae([F(1, AV), F(2, _n), F(3, yi), F(4, ts), F(5, Ni), F(6, Pr)], Xpu), Ptn(), e3s(), Rs(), bs(), Ype();
var utr = class extends at {
  constructor(t, e, n, i, r, s, o, a, l) {
    if (super(), !e.isCursorAgentHostEnabled() || n.glassWorkspaceRole !== "rootWorkspace") return;
    const c = n.os.hostname.trim(),
      u = this._register(tp(s, "remoteControlMachineName")),
      d = ea(_ => u.read(_).trim() || c || i.nameLong),
      h = this._register(t.createInstance(Xpu, d)),
      p = l.getFeatureGateProperty(Kdt),
      f = f$x({
        getCurrentAuthId: () => a.getCurrentAuthId(),
        getPolicy: () => o.getState().policy,
        isRolloutEnabled: () => p.nonReactive(),
        getAutomaticEnrollmentAllowed: (_, b) => o.getAutomaticEnrollmentAllowed(_, b),
        controller: h
      });
    this._register(o.onDidChange(f)), this._register(p.event(() => {
      f(), p.nonReactive() && o.ensureLoaded();
    })), f(), p.nonReactive() && o.ensureLoaded();
    const g = _ => {
      p.nonReactive() && o.refresh(), h.reconnect(_);
    };
    this._register(r.onDidResumeOS(() => g("OS resume"))), this._register(si(Ut, "online", () => g("network online"))), this._register(us.registerCommand(z1d, () => h.redialOnGoaway()));
  }
};
utr.ID = "workbench.contrib.remoteAgentHostTarget", utr = Ae([F(0, _n), F(1, Sie), F(2, wb), F(3, _c), F(4, Ah), F(5, yi), F(6, ZDs), F(7, ts), F(8, Pr)], utr), Wo(utr.ID, utr, Ho.WindowEventually, {
  skipIdleQueue: !0
}), E(), E(), Ve(), Un(), s2(), fs(), ds(), Hm(), Lk(), uI(), sU();
var Qpu = class extends at {
  constructor(t, e, n, i, r) {
    super(), this.userDataProfilesService = t, this.fileService = e, this.commandService = n, this.aiServerConfigService = i, this.privateInferenceEnablementService = r;
  }
  startTrackingRequest(t) {
    dL(this.privateInferenceEnablementService, "online-metrics") && this.aiServerConfigService.cachedServerConfig.onlineMetricsConfig?.enabled && this.commandService.executeCommand(HXm, t);
  }
};
Qpu = Ae([F(0, dP), F(1, Vr), F(2, sr), F(3, Fy), F(4, zT)], Qpu), Cn(zIb, Qpu, 1), E(), E(), $3i(), Qke(), Xn(), qt(), Ve(), Un(), kt(), Xi(), Ja(), Hm(), er(), cC(), D1(), Rs(), uI(), sU(), fT(), ta(), Lk(), Zzo(), rp(), If(), ao(), bi(), s_(), wr(), gL(), eQl(), d5c(), bs(), Mu(), NEt();