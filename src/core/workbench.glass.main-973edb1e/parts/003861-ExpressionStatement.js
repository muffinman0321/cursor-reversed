atr.GITHUB_ACCESS_CACHE_TTL_MS = 60 * 1e3, atr = Ae([F(0, Ql), F(1, yi), F(2, wb), F(3, Vr), F(4, OC), F(5, lv), F(6, Ah), F(7, sr), F(8, RA), F(9, _c), F(10, zh), F(11, mr), F(12, ia), F(13, kr), F(14, $r), F(15, ts), F(16, Cp), F(17, bie), F(18, Td), F(19, _n), F(20, HS), F(21, ob), F(22, bb), F(23, Fy), F(24, Fh), F(25, ep), F(26, no), F(27, Dh), F(28, Pl), F(29, oc), F(30, Dr), F(31, hL), F(32, gye), F(33, mU), F(34, Fv), F(35, Fy), F(36, r0), F(37, L0), F(38, s5), F(39, RO), F(40, C8t), F(41, gle), F(42, NE), F(43, uy), F(44, hk), F(45, Om), F(46, kgs), F(47, tXt), F(48, T2n), F(49, Uae), F(50, Pr), F(51, Ec), F(52, qh), F(53, pVt)], atr), Cn(XS, atr, 2), E(), ss(), MTt(), mI(), Qqe();
var Ory = class Dgy extends ln {
  constructor() {
    super({
      id: Dgy.ID,
      title: {
        value: "Open Window for Background Composer",
        original: "Open Window for Background Composer"
      },
      precondition: gJ
    });
  }
  async run(e, n) {
    const i = e.get(XS);
    if (!n?.bcId) throw new Error("bcId is required");
    return await i.openWindowIdForBc(n.bcId);
  }
};
Ory.ID = Kof;
var p$x = Ory,
  Fry = class Ngy extends ln {
    constructor() {
      super({
        id: Ngy.ID,
        title: {
          value: "Update Window Controls",
          original: "Update Window Controls"
        }
      });
    }
    async run(e, n) {
      const i = e.get(Ah);
      if (!n || typeof n.hideTrafficLights != "boolean") throw new Error("hideTrafficLights parameter is required");
      await i.updateWindowControls({
        hideTrafficLights: n.hideTrafficLights
      });
    }
  };
Fry.ID = Yof;
var m$x = Fry;
Ht(p$x), Ht(m$x), oCl(), jB(), jRi(), E(), _a(), qn(), Ns(), Ve(), Qc(), ds(), kt(), au(), wu(), er(), sa(), E(), e3s();
function f$x(t) {
  let e = 0;
  return () => {
    const n = ++e,
      i = t.getCurrentAuthId();
    if (t.controller.setAccessAllowed(i, V6v(t.getPolicy())), i !== void 0) {
      if (!t.getAutomaticEnrollmentAllowed(t.isRolloutEnabled(), !0)) {
        t.controller.setAutomaticEnrollmentAllowed(i, !1);
        return;
      }
      t.controller.isEligibleForFirstRegistration(i).then(r => {
        n !== e || i !== t.getCurrentAuthId() || t.controller.setAutomaticEnrollmentAllowed(i, t.getAutomaticEnrollmentAllowed(t.isRolloutEnabled(), r));
      });
    }
  };
}
E(), _a(), wsc(), Ewg(), ISs(), Ns(), Xn(), Kg(), fo(), qt(), Ve(), Qc(), ta(), kt(), Xi(), er(), Gd(), _tl(), cC(), pf(), Rs(), bs(), K9i(), Ptn(), Iie(), E(), wsc(), Xn(), za(), ta(), s_();
var g$x = "x-cursor-agent-host-proof",
  Bry = {
    name: "ECDSA",
    namedCurve: "P-256"
  },
  v$x = {
    name: "ECDSA",
    hash: "SHA-256"
  };
function _$x(t) {
  return `remoteAgentHost.computerKey.${t}`;
}
function ero(t) {
  return e2(Ar.wrap(t), !1, !0);
}
function Ury(t) {
  if (typeof t != "object" || t === null) return !1;
  const e = t;
  return e.kty === "EC" && e.crv === "P-256" && typeof e.x == "string" && typeof e.y == "string" && typeof e.d == "string";
}
async function b$x(t) {
  const e = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t));
  return ero(new Uint8Array(e));
}
async function y$x(t, e, n) {
  const i = {
      typ: "dpop+jwt",
      alg: "ES256",
      jwk: t.publicJwk
    },
    r = {
      jti: xi(),
      htm: "POST",
      htu: e.htu,
      iat: Math.floor(n / 1e3),
      role: "computer",
      target_id: e.targetId,
      ...(e.accessToken === void 0 ? {} : {
        ath: await b$x(e.accessToken)
      }),
      ...(e.generation === void 0 ? {} : {
        generation: e.generation
      }),
      ...(e.challenge === void 0 ? {} : {
        challenge: e.challenge
      })
    },
    s = `${ero(new TextEncoder().encode(JSON.stringify(i)))}.${ero(new TextEncoder().encode(JSON.stringify(r)))}`,
    o = await crypto.subtle.sign(v$x, t.privateKey, new TextEncoder().encode(s));
  return `${s}.${ero(new Uint8Array(o))}`;
}
var Hpu = class {
  constructor(t, e) {
    this._secretStorageService = t, this._cursorCredsService = e, this._sequencer = new HOe(), this._loaded = new Map(), this.relayClockOffsetMs = 0;
  }
  async publicKeyJwk(t) {
    const e = await this._load(t, !0);
    if (e === void 0) throw new Error("computer key was not created");
    return JSON.stringify(e.publicJwk);
  }
  async signProof(t, e, n) {
    const i = await this._load(t, !1);
    if (i !== void 0) return y$x(i, {
      ...n,
      htu: this._methodUrl(e)
    }, Date.now() + this.relayClockOffsetMs);
  }
  _methodUrl(t) {
    return new URL(`/${nNi.typeName}/${t}`, this._cursorCredsService.getBackendUrl()).toString();
  }
  _load(t, e) {
    return this._sequencer.queue(t, async () => {
      const n = _$x(t);
      let i = jry(await this._secretStorageService.get(n));
      if (i === void 0) {
        if (!e) {
          this._loaded.delete(t);
          return;
        }
        if (await this._secretStorageService.set(n, JSON.stringify(await S$x())), i = jry(await this._secretStorageService.get(n)), i === void 0) throw new Error("computer key was not stored");
      }
      const r = this._loaded.get(t);
      if (r !== void 0 && r.publicJwk.x === i.x && r.publicJwk.y === i.y) return r;
      const s = {
        privateKey: await crypto.subtle.importKey("jwk", i, Bry, !1, ["sign"]),
        publicJwk: {
          kty: i.kty,
          crv: i.crv,
          x: i.x,
          y: i.y
        }
      };
      return this._loaded.set(t, s), s;
    });
  }
};
Hpu = Ae([F(0, S3t), F(1, Fv)], Hpu);
function jry(t) {
  if (t !== void 0) try {
    const e = JSON.parse(t);
    return Ury(e) ? e : void 0;
  } catch {
    return;
  }
}
async function S$x() {
  const t = await crypto.subtle.generateKey(Bry, !0, ["sign", "verify"]),
    e = await crypto.subtle.exportKey("jwk", t.privateKey);
  if (!Ury(e)) throw new Error("generated computer key is not a P-256 private JWK");
  return {
    kty: "EC",
    crv: "P-256",
    x: e.x,
    y: e.y,
    d: e.d
  };
}
E(), Xn(), Ve(), Xi(), Gs(), Gd(), io_(), E(), za();
function k$x(t) {
  const e = ((t[0] ?? 0) << 24 | (t[1] ?? 0) << 16 | (t[2] ?? 0) << 8 | (t[3] ?? 0)) >>> 0,
    n = String(e % 1e8).padStart(8, "0");
  return `${n.slice(0, 4)}-${n.slice(4)}`;
}
function ltr(t) {
  return k$x(w$x(t));
}
function w$x(t) {
  try {
    return P3(t).buffer;
  } catch {
    return new Uint8Array();
  }
}
var C$x = 1e4,
  T$x = 5,
  ctr = 1e4,
  $ry = 15 * 6e4,
  Hry = 64;
function tro(t) {
  const e = t.replace(/[[\]\p{Cc}\p{Cf}]/gu, "").replace(/\s+/g, " ").trim();
  return e.length <= Hry ? e : `${e.slice(0, Hry - 1)}\u2026`;
}
function cd2(t) {
  return t;
}
function E$x(t) {
  const e = tro(t.label.replace(/\p{N}/gu, "")),
    n = e === "" ? "the device" : `\u201C${e}\u201D`,
    i = "A new device wants to control this computer",
    r = `Approve only if ${n} shows this code:`,
    s = ltr(t.thumbprint);
  return {
    message: `${i}. ${r} ${s}`,
    title: i,
    description: r,
    code: s
  };
}
function I$x(t) {
  return `A device requested control of this computer with the code ${ltr(t.thumbprint)}, which another device already uses. It was not offered for approval.`;
}
function Wpu(t, e, n) {
  const i = ltr(t.thumbprint),
    r = s => s !== t.thumbprint && ltr(s) === i;
  return e.some(s => r(s.thumbprint)) || n.some(s => r(s.thumbprint));
}
function Gpu(t) {
  const e = tro(t);
  return e === "" ? "the device" : `\u201C${e}\u201D`;
}
function x$x(t) {
  return {
    challengeId: t.challengeId,
    code: ltr(t.thumbprint),
    label: tro(t.label.replace(/\p{N}/gu, ""))
  };
}
function A$x(t) {
  return {
    thumbprint: t.thumbprint,
    label: tro(t.label ?? ""),
    createdAtMs: t.createdAtUnix * 1e3,
    lastUsedAtMs: t.lastUsedAtUnix === 0 ? void 0 : t.lastUsedAtUnix * 1e3
  };
}
var qpu = class extends at {
  constructor(t, e, n, i) {
    super(), this._backendClient = t, this._signAnswer = e, this._notificationService = n, this._logService = i, this._lists = this._register(new cbt()), this._listRetry = this._register(new ZE()), this._prompts = new Map(), this._answered = new Set(), this._offered = new Map(), this._settled = new Set(), this._offeredExpiry = this._register(new ZE()), this._accountEpoch = 0, this._accountAbort = new AbortController(), this._register(vre.setHandler({
      refresh: () => this.reloadPendingApprovals(),
      unpair: (r, s) => this._remove(r, "thisComputer", s),
      revoke: (r, s) => this._remove(r, "everywhere", s),
      approve: r => this._answerOffered(r, "approve"),
      reject: r => this._answerOffered(r, "reject")
    })), this._register(On(() => {
      this._closePrompts(), this._accountAbort.abort();
    }));
  }
  setEnrollment({
    authId: t,
    enrolledTargetId: e
  }) {
    (t !== this._authId || e !== this._targetId) && (this._authId = t, this._targetId = e, this._forgetAccount());
  }
  reloadPendingApprovals() {
    return this._targetId === void 0 || this._store.isDisposed ? Promise.resolve() : this._lists.queue(() => this._list(0));
  }
  async _list(t) {
    this._listRetry.cancel();
    const e = this._accountAbort.signal;
    try {
      await this._listPendingApprovals(e);
    } catch (n) {
      if (e.aborted) return;
      this._logService.warn(`[RemoteAgentHostControllerTrust] listing approvals failed with code ${Ts.from(n).code}`), t + 1 < T$x && !this._store.isDisposed && this._listRetry.cancelAndSet(() => void this._lists.queue(() => this._list(t + 1)), C$x * 2 ** t * (1 + Math.random()));
    }
  }
  _forgetAccount() {
    this._accountEpoch++, this._accountAbort.abort(), this._accountAbort = new AbortController(), this._listRetry.cancel(), this._closePrompts(), vre.set([], this._accountEpoch);
  }
  async _listPendingApprovals(t) {
    const e = this._accountEpoch,
      n = this._targetId,
      i = await this._backendClient.get();
    if (n === void 0 || i.listPendingControllerApprovals === void 0 || i.listControllers === void 0) return;
    const s = (await i.listPendingControllerApprovals({
        targetId: n
      }, {
        signal: t,
        timeoutMs: ctr
      })).approvals.filter(l => l.targetId === n),
      o = s.length > 0 || vre.hasControllersListener ? await this._readAccountKeys(i.listControllers, n, e, t) : [];
    if (t.aborted) return;
    const a = new Set(s.map(l => l.challengeId));
    for (const [l, c] of this._prompts) a.has(l) ? Wpu(c.approval, s, o) ? (this._closePrompt(l), this._refuseCollision(c.approval)) : this._armExpiry(l, c) : this._closePrompt(l);
    for (const l of this._answered) a.has(l) || this._answered.delete(l);
    for (const l of s) if (!(this._prompts.has(l.challengeId) || this._answered.has(l.challengeId))) {
      if (Wpu(l, s, o)) {
        this._refuseCollision(l);
        continue;
      }
      this._prompt(l);
    }
    this._offered.clear();
    for (const l of s) Wpu(l, s, o) || this._offered.set(l.challengeId, l);
    for (const l of this._settled) a.has(l) || this._settled.delete(l);
    this._publishPending(), this._offeredExpiry.cancelAndSet(() => {
      this._offered.clear(), this._publishPending();
    }, $ry);
  }
  _publishPending() {
    const t = [...this._offered.values()].filter(e => !this._settled.has(e.challengeId));
    vre.setPending(t.map(x$x));
  }
  _refuseCollision(t) {
    this._answered.add(t.challengeId), this._notificationService.warn(I$x(t));
  }
  _prompt(t) {
    const e = () => {
        const s = this._prompts.get(t.challengeId);
        s !== void 0 && (this._prompts.delete(t.challengeId), s.expiry.dispose(), this._answered.add(t.challengeId));
      },
      n = E$x(t),
      r = {
        handle: this._notificationService.prompt(ii.Info, n.message, [{
          label: "Reject",
          run: () => {
            this._answer(t, "reject");
          }
        }, {
          label: "Approve",
          run: () => {
            this._answer(t, "approve");
          }
        }], {
          sticky: !0,
          toastTitle: n.title,
          toastDescription: n.description,
          toastCode: n.code,
          onCancel: e
        }),
        approval: t,
        expiry: new ZE()
      };
    this._prompts.set(t.challengeId, r), this._armExpiry(t.challengeId, r);
  }
  async _answer(t, e) {
    this._closePrompt(t.challengeId), this._answered.add(t.challengeId), this._settled.add(t.challengeId), this._publishPending(), e === "reject" ? await this._reject(t) : (await this._approve(t)) || (this._settled.delete(t.challengeId), this._publishPending()), await this.reloadPendingApprovals();
  }
  async _answerOffered(t, e) {
    const n = this._offered.get(t);
    n === void 0 || this._settled.has(t) || (await this._answer(n, e));
  }
  _armExpiry(t, e) {
    e.expiry.cancelAndSet(() => this._closePrompt(t), $ry);
  }
  _closePrompt(t) {
    const e = this._prompts.get(t);
    e !== void 0 && (this._prompts.delete(t), e.expiry.dispose(), e.handle.close());
  }
  async _approve(t) {
    const e = this._accountEpoch;
    try {
      const n = await this._backendClient.get();
      if (n.approveController === void 0 || (await this._listPendingApprovals(this._accountAbort.signal), e !== this._accountEpoch)) return !1;
      if (!this._offered.has(t.challengeId)) return this._notificationService.error(this._couldNotCopy("approve", t.label)), !1;
      const i = await this._signAnswer("ApproveController", t.challenge);
      if (e !== this._accountEpoch) return !1;
      if (i === void 0) return this._logService.warn("[RemoteAgentHostControllerTrust] cannot approve a device without a computer key"), this._notificationService.error(this._couldNotCopy("approve", t.label)), !1;
      await n.approveController({
        challengeId: t.challengeId,
        signature: i
      }, {
        signal: this._accountAbort.signal,
        timeoutMs: ctr
      });
    } catch (n) {
      return e !== this._accountEpoch || (this._logService.warn(`[RemoteAgentHostControllerTrust] approve failed with code ${Ts.from(n).code}`), this._notificationService.error(this._couldNotCopy("approve", t.label))), !1;
    }
    return !0;
  }
  async _reject(t) {
    const e = this._accountEpoch,
      n = this._accountAbort.signal;
    try {
      const i = await this._backendClient.get();
      if (i.rejectController === void 0) return;
      const r = await this._signAnswer("RejectController", t.challenge);
      if (e !== this._accountEpoch) return;
      if (r === void 0) {
        this._logService.warn("[RemoteAgentHostControllerTrust] cannot decline a device without a computer key");
        return;
      }
      await i.rejectController({
        challengeId: t.challengeId,
        signature: r
      }, {
        signal: n,
        timeoutMs: ctr
      });
    } catch (i) {
      if (e !== this._accountEpoch) return;
      this._logService.warn(`[RemoteAgentHostControllerTrust] reject failed with code ${Ts.from(i).code}`);
    }
  }
  async _readAccountKeys(t, e, n, i) {
    const r = await t({
      targetId: ""
    }, {
      signal: i,
      timeoutMs: ctr
    });
    return n === this._accountEpoch && vre.set(r.controllers.filter(s => s.pairedTargetIds.includes(e)).map(A$x), n), r.controllers;
  }
  async _remove(t, e, n) {
    const i = this._accountEpoch;
    if (n !== i) return;
    const r = this._targetId,
      s = this._accountAbort.signal,
      o = vre.controllers.find(a => a.thumbprint === t)?.label ?? "";
    try {
      const a = await this._backendClient.get();
      if (i !== this._accountEpoch) return;
      const l = {
        signal: s,
        timeoutMs: ctr
      };
      if (e === "everywhere") {
        if (a.revokeController === void 0) return;
        await a.revokeController({
          thumbprint: t
        }, l);
      } else {
        if (r === void 0 || a.unpairController === void 0) return;
        await a.unpairController({
          thumbprint: t,
          targetId: r
        }, l);
      }
    } catch (a) {
      if (i !== this._accountEpoch) return;
      const l = Ts.from(a).code;
      if (l !== tr.NotFound) {
        this._logService.warn(`[RemoteAgentHostControllerTrust] ${e === "everywhere" ? "revoke" : "unpair"} failed with code ${l}`), this._notificationService.error(this._couldNotCopy(e === "everywhere" ? "removeEverywhere" : "remove", o));
        return;
      }
    }
    i === this._accountEpoch && (await this.reloadPendingApprovals());
  }
  _couldNotCopy(t, e) {
    switch (t) {
      case "approve":
        return `Couldn\u2019t approve ${Gpu(e)}. Try again from that device.`;
      case "remove":
        return `Couldn\u2019t disconnect ${Gpu(e)} from this computer. Try again.`;
      case "removeEverywhere":
        return `Couldn\u2019t disconnect ${Gpu(e)} from all computers. Try again.`;
    }
  }
  _closePrompts() {
    for (const t of [...this._prompts.keys()]) this._closePrompt(t);
    this._answered.clear(), this._offered.clear(), this._settled.clear(), this._offeredExpiry.cancel(), this._publishPending();
  }
};
qpu = Ae([F(2, $r), F(3, Ni)], qpu), E(), Ef(), I$(), fW(), Xn(), fo(), Ve(), ta(), kt(), Xi(), wr(), qx(), Gd(), _tl(), C$(), Hl(), ul(), xw(), qf(), zd(), Ale(), Bh(), Iie(), dPn(), E(), xw();
var R$x = /(?:^|\s)\/([\w-]+)(?=\s|$|[.,!?;:])/g;
function P$x(t) {
  const e = t.replace(/\\/g, "/");
  return e.endsWith("SKILL.md") && (Qat(e) || $be(e));
}
function M$x(t, e) {
  const n = new Map();
  for (const r of e) P$x(r.fullPath) && n.set(fhl(r).replace(/^\//, "").trim().toLowerCase(), r);
  const i = new Set();
  for (const r of t.matchAll(R$x)) {
    const s = n.get(r[1].toLowerCase());
    s !== void 0 && i.add(s.filename);
  }
  return i;
}
E(), I$();
function Wry(t, e) {
  return t === void 0 ? e : e.lastEventId !== t.lastEventId ? e.lastEventId > t.lastEventId ? e : t : Gry(e.status) && !Gry(t.status) ? e : t;
}
function D$x(t, e) {
  const n = new Map();
  for (const i of t) for (const r of i) e(r.sessionId) && n.set(r.sessionId, Wry(n.get(r.sessionId), r));
  return [...n.values()].sort(qry);
}
var N$x = class {
  constructor(t, e) {
    this.rootHost = t, this.serves = e, this.rowsByHost = new Map(), this.merged = new Map(), this.firstSnapshotEmitted = !1;
  }
  apply(t, e) {
    switch (e.event.case) {
      case "snapshot":
        {
          const n = this.rowsByHost.get(t),
            i = new Map(e.event.value.sessions.map(r => [r.sessionId, r]));
          return this.rowsByHost.set(t, i), this.emit([...new Set([...(n?.keys() ?? []), ...i.keys()])], t === this.rootHost);
        }
      case "added":
      case "updated":
        {
          const n = e.event.value.session;
          if (n === void 0) return [];
          let i = this.rowsByHost.get(t);
          return i === void 0 && (i = new Map(), this.rowsByHost.set(t, i)), i.set(n.sessionId, n), this.emit([n.sessionId], !1);
        }
      case "deleted":
        {
          const n = e.event.value.sessionId;
          return this.rowsByHost.get(t)?.delete(n), this.emit([n], !1);
        }
      default:
        return [];
    }
  }
  removeHost(t) {
    const e = this.rowsByHost.get(t);
    return this.rowsByHost.delete(t), this.emit(e === void 0 ? [] : [...e.keys()], !1);
  }
  emit(t, e) {
    const n = [];
    for (const i of t) {
      let r;
      if (this.serves(i)) for (const o of this.rowsByHost.values()) {
        const a = o.get(i);
        a !== void 0 && (r = Wry(r, a));
      }
      const s = this.merged.get(i);
      r === void 0 ? (this.merged.delete(i), s !== void 0 && n.push(B$x(i))) : s === void 0 ? (this.merged.set(i, r), n.push(O$x(r))) : s.equals(r) || (this.merged.set(i, r), n.push(F$x(r)));
    }
    return this.firstSnapshotEmitted ? n : e ? (this.firstSnapshotEmitted = !0, [L$x([...this.merged.values()].sort(qry))]) : [];
  }
};
function Gry(t) {
  return t === iTe.RUNNING || t === iTe.AWAITING_INPUT;
}
function qry(t, e) {
  const n = t.updatedAt?.toDate().getTime(),
    i = e.updatedAt?.toDate().getTime();
  return n === void 0 ? i === void 0 ? 0 : 1 : i === void 0 ? -1 : i - n;
}
function L$x(t) {
  return new rTe({
    event: {
      case: "snapshot",
      value: new Dhs({
        sessions: [...t]
      })
    }
  });
}
function O$x(t) {
  return new rTe({
    event: {
      case: "added",
      value: new Nhs({
        session: t
      })
    }
  });
}
function F$x(t) {
  return new rTe({
    event: {
      case: "updated",
      value: new YRi({
        session: t
      })
    }
  });
}
function B$x(t) {
  return new rTe({
    event: {
      case: "deleted",
      value: new Lhs({
        sessionId: t
      })
    }
  });
}
var U$x = 3e4,
  j$x = 2e3,
  $$x = 6e4,
  H$x = 6e4;
function W$x(t) {
  return Kl(t) || Eh(t);
}
function nro() {
  return new Ts("Remote Agent Host session was not found", tr.NotFound);
}
var zpu = class {
  constructor(t, e, n, i, r, s, o, a, l) {
    this._rootHostService = t, this._composerDataService = e, this._workspaceCollectionService = n, this._workspaceMetadataService = i, this._agentRepositoryService = r, this._modelConfigService = s, this._instantiationService = o, this._workspaceTrustManagementService = a, this._logService = l, this._routes = new Map(), this._pendingSessions = new ua(), this._activeWatches = new Pt(), this._sendsBySession = new HOe(), this._skillListHolds = new ua(), this._disposed = !1;
  }
  async createRemoteSession(t) {
    if (this._disposed) throw new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    const e = iro(t, R2n.fromBinary);
    if (!A9t(e.sessionId) || e.sessionId !== e.sessionId.toLowerCase()) throw new Ts("Remote Agent Host session id must be a lowercase UUID", tr.InvalidArgument);
    if (e.initialHistory !== void 0) throw new Ts("Remote Agent Host session cannot be created with history", tr.InvalidArgument);
    if (this._findHeader(e.sessionId) !== void 0 || this._routes.has(e.sessionId)) throw new Ts("Remote Agent Host session already exists", tr.AlreadyExists);
    const n = this._findLocalWorkspaceWithRoots(e.sessionOptions?.workspacePaths ?? []);
    if (n === void 0) throw nro();
    const i = e.sessionId,
      r = $l(() => this._pendingSessions.deleteAndDispose(i), $$x);
    return this._pendingSessions.set(i, {
      workspaceIdentifier: n,
      dispose: () => r.dispose()
    }), new pbl().toBinary();
  }
  async listSessions(t) {
    const [e, ...n] = await Promise.all([this._rootHostService.listSessions(t), ...this._childWorkspaceIdentifiers().map(s => this._listChildSessions(t, s))]),
      i = [P2n.fromBinary(e).sessions, ...n],
      r = D$x(i, s => this._servesSession(s));
    return new P2n({
      sessions: r
    }).toBinary();
  }
  listWorkspaces(t) {
    if (this._disposed) throw new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    return this._rootHostService.listWorkspaces(t);
  }
  async listSkills(t) {
    const e = iro(t, vbl.fromBinary),
      n = e.workspacePaths.filter(o => o.length > 0);
    if (e.sessionId.length > 0 == n.length > 0) throw new Ts("Exactly one of session_id and workspace_paths is required", tr.InvalidArgument);
    const i = this._pendingSessions.get(e.sessionId);
    if (e.sessionId.length > 0 && i === void 0) return this._route(e.sessionId, async (o, a) => zry(a));
    if (this._disposed) throw new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    const r = i?.workspaceIdentifier ?? this._findLocalWorkspaceWithRoots(n);
    if (r === void 0) throw nro();
    if (!(await this._isTrusted(r))) throw new Ts("Remote Agent Host workspace is not trusted", tr.FailedPrecondition);
    const s = await this._holdWorkspace(r);
    if (this._disposed) throw s.dispose(), new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    return this._skillListHolds.set(r.id, bS(s, $l(() => this._skillListHolds.deleteAndDispose(r.id), H$x))), zry(s.object.instantiationService);
  }
  readFile(t, e) {
    if (this._disposed) throw new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    return this._rootHostService.readFile(t, e);
  }
  async *watchSessions(t, e) {
    if (this._disposed || e?.isCancellationRequested) return;
    const n = new Pt();
    this._activeWatches.add(n);
    const i = new Al(),
      r = new Map(),
      s = new N$x(i, h => this._servesSession(h)),
      o = Rzt();
    let a,
      l = !1;
    const c = h => {
        if (!l) {
          l = !0, a = h, i.cancel();
          for (const p of r.values()) p.cancel();
          o.close();
        }
      },
      u = (h, p) => {
        (async () => {
          try {
            const f = await p();
            if (h.token.isCancellationRequested) return;
            for await (const g of f.watchSessions(t, h.token)) {
              if (l) return;
              for (const _ of s.apply(h, rTe.fromBinary(g))) o.write(_.toBinary()).catch(() => {});
            }
            h === i && !h.token.isCancellationRequested && c(new Ts("Remote Agent Host session watch ended", tr.Unavailable));
          } catch (f) {
            h === i && !h.token.isCancellationRequested && c(f);
          } finally {
            if (!l) for (const f of s.removeHost(h)) o.write(f.toBinary()).catch(() => {});
            for (const [f, g] of r) g === h && r.delete(f);
            h.dispose();
          }
        })();
      },
      d = () => {
        if (l) return;
        const h = new Set();
        for (const p of this._childWorkspaceIdentifiers()) if (h.add(p.id), !r.has(p.id)) {
          const f = new Al();
          r.set(p.id, f), u(f, () => this._resolveOpenHost(p));
        }
        for (const [p, f] of r) h.has(p) || (r.delete(p), f.cancel());
      };
    n.add(On(c)), e !== void 0 && n.add(e.onCancellationRequested(c)), n.add(this._workspaceCollectionService.onDidChangeMaterializedWorkspaceIdentifiers(d)), u(i, async () => this._rootHostService), d();
    try {
      if (yield* o, a !== void 0) throw a;
    } finally {
      this._activeWatches.delete(n);
    }
  }
  sendMessage(t) {
    return this._route(Wan(t, M2n.fromBinary), e => e.sendMessage(t));
  }
  sendAction(t) {
    const e = iro(t, klt.fromBinary);
    return this._route(e.sessionId, (n, i) => this._sendsBySession.queue(e.sessionId, async () => n.sendAction(await G$x(t, e, i))));
  }
  interruptTurn(t) {
    return this._route(Wan(t, uMe.fromBinary), e => e.interruptTurn(t));
  }
  cancelQueuedTurn(t) {
    return this._route(Wan(t, rIt.fromBinary), e => e.cancelQueuedTurn(t));
  }
  respondToInteraction(t) {
    return this._route(Wan(t, pYt.fromBinary), e => e.respondToInteraction(t));
  }
  getSessionBlobs(t) {
    return this._route(Wan(t, n2i.fromBinary), e => e.getSessionBlobs(t));
  }
  attachSession(t, e) {
    return this._routeStream(Wan(t, Qze.fromBinary), e, n => n.attachSession(t, e));
  }
  watchSessionInteractions(t, e) {
    return this._routeStream(Wan(t, D2n.fromBinary), e, n => n.watchSessionInteractions(t, e));
  }
  async *_routeStream(t, e, n) {
    const i = this._acquire(t);
    try {
      const r = e === void 0 ? await i.target : await QE(i.target, e);
      if (r === void 0 || e?.isCancellationRequested) return;
      yield* n(r.hostService);
    } finally {
      this._release(t, i);
    }
  }
  dispose() {
    this._disposed = !0, this._activeWatches.dispose(), this._pendingSessions.dispose(), this._skillListHolds.dispose();
  }
  _childWorkspaceIdentifiers() {
    return this._workspaceCollectionService.getMaterializedWorkspaceIdentifiers().filter(W$x).filter(t => !this._isServedByRemoteHost(t));
  }
  _isServedByRemoteHost(t) {
    return N0(this._workspaceMetadataService, t) !== void 0;
  }
  _servesSession(t) {
    const e = Y9(this._findHeader(t)?.workspaceIdentifier);
    return e === void 0 || !this._isServedByRemoteHost(e);
  }
  async _listChildSessions(t, e) {
    return (await Xd((async () => {
      const i = await this._resolveOpenHost(e);
      return P2n.fromBinary(await i.listSessions(t)).sessions;
    })().catch(() => []), j$x)) ?? [];
  }
  async _resolveOpenHost(t) {
    const e = await this._materialize(t);
    return e.lease.dispose(), e.hostService;
  }
  async _route(t, e) {
    const n = this._acquire(t);
    try {
      const i = await n.target;
      return await e(i.hostService, i.instantiationService);
    } finally {
      this._release(t, n);
    }
  }
  _acquire(t) {
    if (this._disposed) throw new Ts("Remote Agent Host routing is unavailable", tr.Unavailable);
    let e = this._routes.get(t);
    return e === void 0 && (e = {
      refCount: 0,
      target: this._resolveTarget(t)
    }, this._routes.set(t, e)), e.refCount++, e;
  }
  _release(t, e) {
    --e.refCount === 0 && e.target.then(n => {
      this._forgetIdleRoute(t, e) && n.lease.dispose();
    }, () => this._forgetIdleRoute(t, e));
  }
  _forgetIdleRoute(t, e) {
    return e.refCount !== 0 || this._routes.get(t) !== e ? !1 : (this._routes.delete(t), !0);
  }
  async _resolveTarget(t) {
    const e = this._findHeader(t);
    if (e === void 0) return this._claimPendingSession(t);
    const n = this._resolveWorkspaceIdentifier(e);
    return n === void 0 ? {
      hostService: this._rootHostService,
      instantiationService: this._instantiationService,
      lease: at.None
    } : this._materialize(n);
  }
  async _claimPendingSession(t) {
    const e = this._pendingSessions.get(t);
    if (e === void 0) throw nro();
    this._pendingSessions.deleteAndDispose(t);
    let n;
    try {
      n = await this._agentRepositoryService.createAgent("", {
        type: "existing",
        environment: e.workspaceIdentifier
      }, {
        composerId: t,
        modelConfig: this._modelConfigService.getModelConfig("composer"),
        skipInitialSubmit: !0,
        trustPolicy: "require-trusted"
      });
    } catch (i) {
      throw this._logService.warn(`[RemoteAgentHostSessionRouter] could not create the chat for controller session ${t}`, i), new Ts("Remote Agent Host session could not be created", tr.FailedPrecondition);
    }
    try {
      const i = await this._materialize(n.workspaceIdentifier);
      return {
        ...i,
        lease: bS(n, i.lease)
      };
    } catch (i) {
      throw n.dispose(), i;
    }
  }
  _findLocalWorkspaceWithRoots(t) {
    return YWf(this._workspaceMetadataService, t);
  }
  async _isTrusted(t) {
    const e = this._workspaceMetadataService.getMetadata(t)?.paths.map(s => s.uri) ?? [],
      n = e.length > 0 || !Kl(t) ? e : [t.uri];
    if (n.length === 0) return !1;
    const i = Eh(t) ? [t.configPath, ...n] : n;
    return (await Promise.all(i.map(s => this._workspaceTrustManagementService.getUriTrustInfo(s)))).every(s => s.trusted);
  }
  async _holdWorkspace(t) {
    try {
      return await this._workspaceCollectionService.createWorkspaceReference(t, Oc.Composer);
    } catch {
      throw new Ts("Remote Agent Host session workspace is unavailable", tr.Unavailable);
    }
  }
  async _materialize(t) {
    const e = await this._holdWorkspace(t);
    try {
      const {
        hostService: n,
        providerService: i
      } = e.object.instantiationService.invokeFunction(r => ({
        hostService: r.get(PYt),
        providerService: r.get(AV)
      }));
      return await i.waitForProviderRegistration(AbortSignal.timeout(U$x)), {
        hostService: n,
        instantiationService: e.object.instantiationService,
        lease: e
      };
    } catch {
      throw e.dispose(), new Ts("Remote Agent Host session workspace has no Host", tr.Unavailable);
    }
  }
  _resolveWorkspaceIdentifier(t) {
    if (t.workspaceIdentifier === void 0) return;
    let e = Y9(t.workspaceIdentifier);
    if (e === void 0) throw new Ts("Remote Agent Host session workspace is invalid", tr.FailedPrecondition);
    if (bA(e)) {
      const n = this._workspaceMetadataService.getMetadata(e);
      e = (n === void 0 ? void 0 : xPi(n)) ?? e;
    }
    if (this._isServedByRemoteHost(e)) throw nro();
    return bA(e) ? void 0 : e;
  }
  _findHeader(t) {
    return this._composerDataService.allComposersData.allComposers.find(e => e.composerId === t);
  }
};
zpu = Ae([F(0, PYt), F(1, no), F(2, i0), F(3, tg), F(4, oa), F(5, Om), F(6, _n), F(7, NM), F(8, Ni)], zpu);
function zry(t) {
  const e = t.invokeFunction(n => n.get(YIb)).listSkills();
  if (e === void 0) throw new Ts("Remote Agent Host skills are not loaded yet", tr.Unavailable);
  return e.toBinary();
}
function iro(t, e) {
  try {
    return e(t);
  } catch {
    throw new Ts("Remote Agent Host request is invalid", tr.InvalidArgument);
  }
}
function Wan(t, e) {
  return iro(t, e).sessionId;
}
async function G$x(t, e, n) {
  const i = e.action?.action;
  if (i?.case !== "userMessageAction" || i.value.userMessage === void 0) return t;
  const r = i.value.userMessage,
    s = n.invokeFunction(l => l.get(SR)).getAllRulesCached(),
    o = M$x(r.text, s);
  if (o.size === 0) return t;
  const a = await n.invokeFunction(l => l.get(s5)).gatherCursorRuleSelections(Yp(), [...o]);
  return a.length === 0 ? t : (r.selectedContext = new Xse({
    cursorRules: a
  }), e.toBinary());
}
E(), E(), I$(), ISs(), Gd(), E(), I$(), Su(), pZ(), Rt(), Gd(), hr();
var wLt = {
  writeUnknownFields: !1
};
function KWn(t, e) {
  try {
    return e(t);
  } catch {
    throw new Ts("Remote Agent Host request is invalid", tr.InvalidArgument);
  }
}
function CLt(t) {
  return new Ts(t, tr.PermissionDenied);
}
function q$x(t) {
  const e = KWn(t, M2n.fromBinary);
  return new M2n({
    sessionId: e.sessionId,
    text: e.text,
    messageId: e.messageId,
    modelId: e.modelId,
    modelDetails: e.modelDetails === void 0 ? void 0 : Kry(e.modelDetails),
    requestedModel: e.requestedModel === void 0 ? void 0 : rro(e.requestedModel),
    turnOptions: Vry(e.turnOptions)
  }).toBinary(wLt);
}
function z$x(t) {
  const e = KWn(t, klt.fromBinary),
    n = e.action?.action;
  if (n?.case === void 0) throw new Ts("Remote Agent Host action is required", tr.InvalidArgument);
  if (n.case !== "userMessageAction") throw CLt("Remote controllers can only send a user message");
  if (e.baseHistory !== void 0) throw CLt("Remote controllers cannot rewrite history");
  const i = n.value.userMessage;
  if ((i?.selectedContext?.selectedImages.length ?? 0) > 0) throw new Ts("This computer takes text only, not images", tr.InvalidArgument);
  return new klt({
    sessionId: e.sessionId,
    action: new FI({
      action: {
        case: "userMessageAction",
        value: new h6e({
          userMessage: i === void 0 ? void 0 : new Qk({
            text: i.text,
            messageId: i.messageId
          })
        })
      }
    }),
    modelId: e.modelId,
    modelDetails: e.modelDetails === void 0 ? void 0 : Kry(e.modelDetails),
    requestedModel: e.requestedModel === void 0 ? void 0 : rro(e.requestedModel),
    turnOptions: Vry(e.turnOptions),
    delivery: e.delivery,
    replaceQueuedTurnId: e.replaceQueuedTurnId
  }).toBinary(wLt);
}
function Vry(t) {
  if (t?.customSystemPrompt !== void 0 || t?.excludeWorkspaceContext !== void 0) throw CLt("Remote controllers cannot change the system prompt or workspace context");
  return t !== void 0 && (t.selectedSubagentModels.length > 0 || t.subagentModelOverrides.length > 0) ? new r2i({
    selectedSubagentModels: t.selectedSubagentModels.map(rro),
    subagentModelOverrides: t.subagentModelOverrides.map(V$x)
  }) : void 0;
}
function Kry(t) {
  return new Cve({
    modelId: t.modelId,
    maxMode: t.maxMode,
    thinkingDetails: t.thinkingDetails
  });
}
function rro(t) {
  return new mD({
    modelId: t.modelId,
    maxMode: t.maxMode,
    parameters: t.parameters.map(e => ({
      id: e.id,
      value: e.value
    })),
    builtInModel: t.builtInModel
  });
}
function V$x(t) {
  const e = t.selection;
  return new KBt({
    subagentType: t.subagentType,
    selection: e.case === "model" ? {
      case: "model",
      value: rro(e.value)
    } : e
  });
}
function K$x(t) {
  const e = KWn(t, R2n.fromBinary);
  if (e.initialHistory !== void 0) throw new Ts("Remote Agent Host session cannot be created with history", tr.InvalidArgument);
  return new R2n({
    sessionId: e.sessionId,
    sessionOptions: e.sessionOptions === void 0 ? void 0 : new Phs({
      workspacePaths: e.sessionOptions.workspacePaths
    })
  }).toBinary(wLt);
}
function Y$x(t) {
  const e = KWn(t, uMe.fromBinary);
  return new uMe({
    sessionId: e.sessionId,
    turnId: e.turnId,
    reason: e.reason,
    sessionTree: e.sessionTree,
    initiatedBy: Yry(e.initiatedBy)
  }).toBinary(wLt);
}
function X$x(t) {
  const e = KWn(t, rIt.fromBinary);
  return new rIt({
    sessionId: e.sessionId,
    turnId: e.turnId,
    reason: e.reason,
    initiatedBy: Yry(e.initiatedBy)
  }).toBinary(wLt);
}
function Yry(t) {
  switch (t) {
    case MJ.FOLLOW_UP:
    case MJ.CLIENT_ERROR:
      return t;
    default:
      return MJ.USER_STOP;
  }
}