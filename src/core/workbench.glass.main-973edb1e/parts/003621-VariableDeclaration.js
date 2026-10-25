var keu = class extends at {
  constructor(t, e, n, i) {
    super(), this.reactiveStorageService = t, this.instantiationService = e, this.cursorIgnoreService = n, this.workspaceContextService = i, this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), [this.store, this.setStore] = this.reactiveStorageRoot.createStore({
      sessions: []
    }), this.cleanOldContextSessions({
      maxSecondsOld: 3600 * 24 * 28,
      maxNumber: 1e3
    });
  }
  getReactiveReadonlyContextSession(t) {
    return this.store.sessions.find(e => e.uuid === t);
  }
  freeContextSession(t) {
    const e = this.getReactiveReadonlyContextSession(t);
    e && (e.intents.forEach(n => {
      n.handler && n.handler.dispose();
    }), Am(() => {
      this.setStore("sessions", n => n.uuid === t, "intents", () => !0, "handler", void 0), this.setStore("sessions", n => n.uuid === t, "intents", () => !0, "items", []);
    }));
  }
  freezeContextSession(t) {
    const e = this.getReactiveReadonlyContextSession(t);
    e && (e.frozen || (this.setStore("sessions", n => n.uuid === t, "frozen", !0), e.intents.forEach(n => {
      n.handler && n.handler.freeze();
    })));
  }
  unfreezeContextSession(t) {
    const e = this.getReactiveReadonlyContextSession(t);
    e && e.frozen && (this.setStore("sessions", n => n.uuid === t, "rerankingMetadata", "updatesEnabled", !0), this.setStore("sessions", n => n.uuid === t, "frozen", !1), e.intents.forEach(n => {
      n.handler && n.handler.unfreeze();
    }));
  }
  createContextSession(t) {
    return ws(() => this.createContextSessionInternal(t));
  }
  createContextSessionInternal(t) {
    const e = t.explicitUuid ?? xi();
    if (D5b) return {
      uuid: xi()
    };
    if (this.getReactiveReadonlyContextSession(e) !== void 0) return {
      uuid: e
    };
    const n = {
      uuid: e,
      createdAtUnixSeconds: Date.now() / 1e3,
      case: t.case,
      lastInput: void 0,
      rerankingMetadata: void 0,
      frozen: !1,
      intents: t.defaultIntents.map(i => ({
        intent: i,
        handler: void 0,
        items: [],
        error: void 0,
        rerankedItems: []
      }))
    };
    return this.setStore("sessions", [...Jc(this.store.sessions), n]), {
      uuid: e
    };
  }
  removeContextSession(t) {
    this.freeContextSession(t), this.setStore("sessions", Jc(this.store.sessions.filter(e => e.uuid !== t)));
  }
  cleanOldContextSessions({
    maxSecondsOld: t,
    maxNumber: e
  }) {
    const n = Date.now() / 1e3,
      i = [];
    let r = 0;
    const s = [...this.store.sessions].sort((o, a) => o.createdAtUnixSeconds - a.createdAtUnixSeconds);
    for (const o of s) n - o.createdAtUnixSeconds >= t || r >= e ? i.push(o.uuid) : r++;
    Am(() => {
      for (const o of i) this.removeContextSession(o);
    });
  }
  fillDefaultRerankingMetadata(t) {
    this.setStore("sessions", e => e.uuid === t, "rerankingMetadata", {
      inFlightRerankingRequest: !1,
      isWaitingForInFlightRerankingRequest: !1,
      lastRerankCallTime: void 0,
      earliestUnattendedRerankCallTime: void 0,
      rerankingEnabled: !0,
      updatesEnabled: !0
    });
  }
  async rerank(t) {
    const e = this.getReactiveReadonlyContextSession(t);
    if (!e || e.frozen) return;
    const n = e.rerankingMetadata?.rerankEndpoint;
    if (!n) {
      console.error("RERANKING CALLED WITHOUT RERANK ENDPOINT", e);
      return;
    }
    const i = 20,
      r = 200;
    let s = Date.now();
    if (this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "lastRerankCallTime", s === e.rerankingMetadata?.lastRerankCallTime ? ++s : s), e.rerankingMetadata?.earliestUnattendedRerankCallTime === void 0 && this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "earliestUnattendedRerankCallTime", s), await new Promise(o => {
      setTimeout(o, i);
    }), e.rerankingMetadata?.rerankingEnabled !== !1 && !(e.rerankingMetadata?.lastRerankCallTime !== s && !(e.rerankingMetadata?.earliestUnattendedRerankCallTime !== void 0 && Date.now() - e.rerankingMetadata.earliestUnattendedRerankCallTime > r))) {
      if (e.rerankingMetadata.inFlightRerankingRequest === !0) {
        this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "isWaitingForInFlightRerankingRequest", !0);
        return;
      }
      this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", {
        inFlightRerankingRequest: !0,
        isWaitingForInFlightRerankingRequest: !1,
        earliestUnattendedRerankCallTime: void 0
      });
      try {
        let o = 0;
        for (; o < 3;) {
          o += 1;
          const [a, l] = this.getPotentiallyCachedContextItems(t),
            c = a.filter(d => {
              const h = d.item.case === "contextItem" ? d.item.value : void 0;
              if (h === void 0) return !0;
              if (h.item?.value && "relativeWorkspacePath" in h.item.value) {
                const p = h.item.value.relativeWorkspacePath;
                return p ? !this.cursorIgnoreService.shouldBlockUriFromReading(this.workspaceContextService.resolveRelativePath(RIt(p))) : !0;
              }
              return !0;
            }),
            u = await n(c);
          if (u.response.case === "missingContextItems") {
            this.handleMissingContextItems(t, u.response.value);
            continue;
          }
          if (u.response.case === "contextStatusUpdate") {
            this.handleContextStatusUpdate(t, u.response.value, l);
            break;
          }
          console.error("RERANKING RESPONSE CASE IS UNDEFINED", u);
          break;
        }
      } catch (o) {
        console.error("ERROR IN RERANKING", o);
      } finally {
        this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "inFlightRerankingRequest", !1), e.rerankingMetadata.isWaitingForInFlightRerankingRequest === !0 && (this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "isWaitingForInFlightRerankingRequest", !1), this.rerank(t));
      }
    }
  }
  getPotentiallyCachedContextItems(t) {
    const e = this.getReactiveReadonlyContextSession(t);
    return e ? [e.intents.flatMap(i => i.items.map(r => r.status !== void 0 ? {
      item: {
        case: "contextItemHash",
        value: r.itemHash
      }
    } : {
      item: {
        case: "contextItem",
        value: r.item
      }
    })), e.intents.map(i => ({
      intent: i.intent,
      items: i.items.map(r => ({
        item: r.item,
        itemHash: r.itemHash
      }))
    }))] : (console.error("No context session found for uuid. Something is weird!!!", t), [[], []]);
  }
  updateContextSession(t, e) {
    ws(() => {
      this.updateContextSessionInternal(t, e);
    });
  }
  ensureHandlersCreated(t) {
    const e = [];
    for (const [n, i] of t.intents.entries()) if (i.handler === void 0) {
      const s = i.intent.intent;
      if (s.case === void 0) {
        console.warn("Intent case is undefined. This should not happen!");
        continue;
      }
      const o = OII[s.case](this.instantiationService, {
        newItems: async a => {
          if (t.frozen) return console.warn("Tried to add items to a dead context session!"), U8e("frozen");
          this.setStore("sessions", c => c.uuid === t.uuid, "intents", c => i.intent.uuid === c.intent.uuid, "error", void 0);
          let l = a.filter(BII);
          return l.length > 1e3 && (l = l.slice(0, 1e3)), l.length === 0 ? (this.setStore("sessions", c => c.uuid === t.uuid, "intents", c => i.intent.uuid === c.intent.uuid, "error", {
            message: "All context items were filtered out because they are too big."
          }), this.setStore("sessions", c => c.uuid === t.uuid, "intents", c => i.intent.uuid === c.intent.uuid, "items", []), Cmt("ok")) : (await Promise.all(l.map(FII)).then(c => {
            const u = l.map((d, h) => ({
              item: d,
              itemHash: c[h]
            }));
            this.setStore("sessions", d => d.uuid === t.uuid, "intents", d => i.intent.uuid === d.intent.uuid, "items", d => [...d.filter(h => c.some(p => p === h.itemHash)), ...u.filter(h => !d.some(p => p.itemHash === h.itemHash)).map(h => ({
              item: h.item,
              itemHash: h.itemHash,
              status: void 0
            }))]), this.rerank(t.uuid);
          }), Cmt("ok"));
        },
        error: a => t.frozen ? (console.warn("Tried to add items to a dead context session!"), U8e("frozen")) : (this.setStore("sessions", l => l.uuid === t.uuid, "intents", l => i.intent.uuid === l.intent.uuid, "error", {
          message: a.message
        }), Cmt("ok"))
      });
      e.push({
        index: n,
        handler: o,
        intent: i.intent,
        isNew: !0
      });
    } else e.push({
      index: n,
      handler: i.handler,
      intent: i.intent,
      isNew: !1
    });
    Am(() => {
      for (const {
        index: n,
        handler: i,
        isNew: r
      } of e) r && this.setStore("sessions", s => s.uuid === t.uuid, "intents", n, "handler", i);
    });
  }
  updateContextSessionInternal(t, e) {
    const n = this.getReactiveReadonlyContextSession(t);
    if (!n) {
      console.error("No context session found for uuid. Something is weird!!!", t);
      return;
    }
    if (n.frozen) {
      console.warn("Unsuccessfully trying to update frozen context session with uuid ", t);
      return;
    }
    if (e.input && e.input.case !== n.case) throw new Error("IMPLEMENTATION ERROR: Input case does not match context session case!");
    if (n.rerankingMetadata === void 0 && this.fillDefaultRerankingMetadata(t), n.rerankingMetadata?.updatesEnabled === !1) return;
    e.rerankEndpoint && this.setStore("sessions", r => r.uuid === t, "rerankingMetadata", {
      rerankingEnabled: !0,
      rerankEndpoint: e.rerankEndpoint
    }), Am(() => {
      this.setStore("sessions", r => r.uuid === t, "intents", r => {
        const {
          remainingIntents: s,
          removedIntents: o
        } = r.reduce((a, l) => (e.removedIntentUuids.some(c => l.intent.uuid === c) ? a.removedIntents.push(l) : a.remainingIntents.push(l), a), {
          remainingIntents: [],
          removedIntents: []
        });
        return o.forEach(a => {
          a.handler && a.handler.dispose();
        }), [...s, ...e.upsertedIntents.filter(a => !r.some(l => l.intent.uuid === a.uuid)).map(a => ({
          intent: a,
          handler: void 0,
          items: [],
          error: void 0,
          rerankedItems: []
        }))];
      }), this.setStore("sessions", r => r.uuid === t, "intents", r => e.upsertedIntents.some(s => r.intent.uuid === s.uuid), "intent", r => e.upsertedIntents.find(s => r.uuid === s.uuid) ?? r);
    }), this.ensureHandlersCreated(n);
    const i = e.input ?? n.lastInput;
    if (i) for (const r of n.intents) try {
      r.handler?.update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(i, r.intent);
    } catch (s) {
      console.warn("Context session threw. We're giving a warning; please report any errors to the delegate.", s);
    }
    this.setStore("sessions", r => r.uuid === t, "lastInput", i), this.rerank(t);
  }
  handleMissingContextItems(t, e) {
    const n = e.missingContextItemHashes;
    this.setStore("sessions", i => i.uuid === t, N_n(i => {
      for (let r = 0; r < i.intents.length; r++) for (let s = 0; s < i.intents[r].items.length; s++) {
        const o = i.intents[r].items[s];
        n.includes(o.itemHash) && (i.intents[r].items[s].status = void 0);
      }
    }));
  }
  handleContextStatusUpdate(t, e, n) {
    const i = e.contextItemStatuses;
    this.setStore("sessions", r => r.uuid === t, N_n(r => {
      for (let s = 0; s < r.intents.length; s++) {
        for (let a = 0; a < r.intents[s].items.length; a++) {
          const l = r.intents[s].items[a],
            c = i.find(u => u.contextItemHash === l.itemHash);
          c && (r.intents[s].items[a].status = c);
        }
        const o = n.find(a => a.intent.uuid === r.intents[s].intent.uuid);
        o && (r.intents[s].rerankedItems = o.items.flatMap(a => {
          const l = i.find(c => c.contextItemHash === a.itemHash);
          return l ? [{
            item: a.item,
            itemHash: a.itemHash,
            status: l
          }] : [];
        }));
      }
    }));
  }
  async streamRequestWithContextWrapped(t, e) {
    const n = this.getReactiveReadonlyContextSession(t);
    if (!n) throw new Error(`No context session found for uuid. Something is weird!!! ${t}`);
    this.unfreezeContextSession(t), n.rerankingMetadata === void 0 && this.fillDefaultRerankingMetadata(t), this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "rerankingEnabled", !1), this.setStore("sessions", o => o.uuid === t, "rerankingMetadata", "updatesEnabled", !1), this.ensureHandlersCreated(n);
    const i = Promise.all(n.intents.map(o => o.handler ? o.handler.blockForFinalInput(e.finalInput, o.intent).catch(a => (console.warn("Context session threw. We're giving a warning; please report any errors to the delegate.", a), "fallBackToCachedReranked")) : Promise.resolve())),
      r = new Promise(o => {
        e.abortSignal.onabort = () => {
          o(void 0);
        };
      }),
      s = await Promise.race([i, r]);
    return s === void 0 ? U8e("aborted") : (this.setStore("sessions", o => o.uuid === t, N_n(o => {
      if (o.intents.length !== s.length) throw console.error("VERY SERIOUS ERROR: intents lengths are different", o.intents, s), new Error("VERY SERIOUS ERROR: intents lengths are different");
      for (let a = 0; a < o.intents.length; a++) s[a] === "fallBackToCachedReranked" && o.intents[a].items.some(l => l.status === void 0) && (o.intents[a].items = [...o.intents[a].rerankedItems]);
    })), this.freezeContextSession(t), Cmt(this.internalStreamContextWrappedPartTwo(t, e)));
  }
  async *internalStreamContextWrappedPartTwo(t, e) {
    try {
      let n = 0;
      for (; n < 3;) {
        n += 1, n > 1 && console.log("STREAM CONTEXT WRAPPED RETRY", n);
        let i = !1;
        try {
          const [r, s] = this.getPotentiallyCachedContextItems(t),
            o = {
              ...e.request,
              contextItems: r
            },
            a = await e.endpoint(o, {
              signal: e.abortSignal,
              headers: bh(e.generationUUID)
            });
          let l = !1;
          for await (const c of a) {
            if (c.response.case === "missingContextItems") if (l) console.error("STREAM CONTEXT WRAPPED MISSING CONTEXT ITEMS COMES AFTER YIELD. WE DO NOT RESPECT THAT. BUG ON SERVER.", c);else {
              this.handleMissingContextItems(t, c.response.value), i = !0;
              break;
            }
            if (c.response.case === "contextStatusUpdate") {
              this.handleContextStatusUpdate(t, c.response.value, s);
              continue;
            }
            if (c.response.case === "realResponse") {
              l = !0, yield c.response.value;
              continue;
            }
            console.warn("STREAM CONTEXT WRAPPED RESPONSE CASE IS UNDEFINED", c);
          }
        } catch (r) {
          throw console.warn("STREAM CONTEXT WRAPPED ERROR", r), r;
        }
        if (!i) break;
      }
    } finally {
      e.frozenDesire === "unfreezeOnStreamCompletion" && this.unfreezeContextSession(t);
    }
  }
};
keu = Ae([F(0, ia), F(1, _n), F(2, NE), F(3, kr)], keu), Cn(UPn, keu, 1), E(), To(), E(), Ve(), To(), sa(), NA(), Nd(), $o(), E(), qn(), vs(), ba(), Ve(), Yi(), Sn(), kt(), Ja(), er(), v_(), jl(), BJ(), BO(), L2(), E(), qn(), Cbe(), Ve(), Vi(), Pw();
import { createRef as UII } from "./react-runtime/react/esm-index-production.js";
E(), ba(), bi(), qt(), Ve(), Da(), ur(), Ja(), pf(), Rs();
var weu = class extends at {
  constructor(t, e, n) {
    super(), this._auth = t, this._configurationService = e, this._onDidChange = this._register(new Ze()), this.onDidChange = this._onDidChange.event, this._email = "", this._signUpType = cie.UNKNOWN, this._snapshot = this._read();
    const i = () => this._update(),
      r = () => {
        this._update(), this._auth.refreshAuthService(), this._loadEmail();
      },
      s = () => this._refreshTeam();
    this._auth.addLoginChangedListener(r), this._auth.addSubscriptionChangedListener(i), this._auth.addSubscriptionStatusChangedListener(i), this._auth.addLoginChangedListener(s), this._auth.addSubscriptionChangedListener(s), this._register(On(() => {
      this._auth.removeLoginChangedListener(r), this._auth.removeSubscriptionChangedListener(i), this._auth.removeSubscriptionStatusChangedListener(i), this._auth.removeLoginChangedListener(s), this._auth.removeSubscriptionChangedListener(s), this._teamRefresh?.abort(xde("Team settings disposed"));
    })), this._register(this._auth.onDidChangeTeamIds(s)), this._register(n.onChangeEffectManuallyDisposed({
      deps: [() => n.applicationUserPersistentStorage.aiSettings.teamId],
      onChange: s
    })), this._register(this._configurationService.onDidChangeConfiguration(o => {
      o.affectsConfiguration(_tt) && this._update();
    })), this._loadEmail(), this._refreshTeam();
  }
  get snapshot() {
    return this._snapshot;
  }
  _read() {
    const t = this._configurationService.getValue(_tt) ?? !1;
    return {
      signedIn: this._auth.isAuthenticated(),
      membershipType: this._auth.membershipType(),
      subscriptionStatus: this._auth.subscriptionStatus(),
      email: this._email,
      displayEmail: t && this._email ? wMo(this._email) : this._email,
      signUpType: this._signUpType,
      teamName: this._teamName
    };
  }
  _update() {
    if (this._store.isDisposed) return;
    const t = this._read(),
      e = this._snapshot;
    t.signedIn === e.signedIn && t.membershipType === e.membershipType && t.subscriptionStatus === e.subscriptionStatus && t.email === e.email && t.displayEmail === e.displayEmail && t.signUpType === e.signUpType && t.teamName === e.teamName || (this._snapshot = t, this._onDidChange.fire());
  }
  _loadEmail() {
    this._auth.getEmailAndSignUpType().then(({
      email: t,
      signUpType: e
    }) => {
      t && (this._email = t), e && (this._signUpType = e), this._update();
    });
  }
  _setTeamName(t) {
    const e = t?.trim();
    this._teamName = e || void 0, this._update();
  }
  _refreshTeam() {
    this._teamRefresh?.abort(xde("Team refresh superseded")), this._teamRefresh = void 0;
    const t = this._auth.getTeamId(),
      e = this._teamId;
    if (this._teamId = t, !this._auth.isAuthenticated() || t === void 0) {
      this._setTeamName(void 0);
      return;
    }
    e !== t && this._setTeamName(void 0);
    const n = new AbortController();
    this._teamRefresh = n;
    const i = async () => {
      try {
        const r = await this._auth.getTeamName();
        n.signal.aborted || this._setTeamName(r);
      } catch {
        n.signal.aborted || this._setTeamName(void 0);
      }
    };
    this._auth.getTeams({
      signal: n.signal
    }).then(r => {
      if (n.signal.aborted) return;
      const s = r.find(o => o.id === t);
      if (s !== void 0) {
        this._setTeamName(s.name);
        return;
      }
      return i();
    }, r => {
      if (!(n.signal.aborted || xP(r))) return i();
    });
  }
};
weu = Ae([F(0, ts), F(1, fi), F(2, ia)], weu), E(), Rt(), ba(), ds(), h7(), wWl(), Hm(), NA(), Rs(), nBe(), Nc(), Jbe(), Vze(), ZMv(), oEe();
import { useCallback as N5b, useEffect as jII, useRef as $II, useState as PZs, useSyncExternalStore as HII } from "./react-runtime/react/esm-index-production.js";
E(), Rt(), kt(), NA(), Nc(), Vze(), zbe(), QEl();
import { jsx as hQi, jsxs as MZs } from "./react-runtime/react/esm-jsx-runtime-production.js";
var WII = eYt("skills").view,
  L5b = "Plugins, MCPs, Skills, and Rules have moved to Customize",
  GII = {
    "--cursor-icon-content": `"${ane("arrow-right")}"`,
    "--icon-size": "12px"
  };
function qII() {
  const t = Qe(LE),
    e = Qe(_n),
    n = () => {
      t.dismissedGeneralCustomizeBanner.set(!0, void 0);
    };
  return MZs("div", {
    "aria-label": L5b,
    className: "cursor-settings-inline-banner",
    role: "region",
    children: [MZs("div", {
      className: "cursor-settings-inline-banner__content",
      children: [hQi("div", {
        className: "cursor-settings-inline-banner__title",
        children: L5b
      }), hQi("div", {
        className: "cursor-settings-inline-banner__description",
        children: "We've introduced a new home for all the ways to customize Cursor."
      })]
    }), MZs("div", {
      className: "cursor-settings-inline-banner__actions",
      children: [hQi(O5b, {
        ariaLabel: "Dismiss",
        className: "cursor-settings-inline-banner__dismiss",
        onClick: n,
        type: "secondary",
        children: "Dismiss"
      }), MZs(O5b, {
        ariaLabel: "Open Customize",
        onClick: () => {
          n(), e.invokeFunction(r => {
            O4e(r, WII);
          });
        },
        type: "tertiary",
        children: ["Open Customize", hQi("span", {
          "aria-hidden": "true",
          className: "cursor-icon ui-icon",
          style: GII
        })]
      })]
    })]
  });
}
function O5b({
  type: t,
  className: e,
  ariaLabel: n,
  onClick: i,
  children: r
}) {
  const s = o => {
    (o.key === "Enter" || o.key === " ") && (o.preventDefault(), i());
  };
  return hQi("div", {
    "aria-label": n,
    className: `cursor-button cursor-button-${t} cursor-button-${t}-clickable tab-focusable cursor-button-small${e === void 0 ? "" : ` ${e}`}`,
    onClick: i,
    onKeyDown: s,
    role: "button",
    style: {
      userSelect: "none",
      flexShrink: 0
    },
    tabIndex: 0,
    children: r
  });
}
E(), RW(), x0(), Ri(), ym(), nu(), h7(), Ja(), NA(), ao(), pN(), Nc(), Lk(), p5(), xie(), WG(), lic(), B2s(), rDv(), oEe(), uic();
import { useCallback as Ceu, useEffect as zII, useMemo as DZs, useRef as VII, useSyncExternalStore as KII } from "./react-runtime/react/esm-index-production.js";
function YII() {
  const t = Qe(ia);
  return zl(t, e => {
    const n = e.applicationUserPersistentStorage;
    return {
      isEnterprise: n.isEnterprise,
      hasAutoSpillover: n.hasAutoSpillover,
      hasTieredSelfServeTeamSpillover: n.hasTieredSelfServeTeamSpillover,
      useClaudeKey: n.useClaudeKey,
      useOpenAIKey: n.useOpenAIKey
    };
  });
}
function XII(t, e) {
  const n = Qe(LE),
    i = Qe(cs),
    r = Qe(Fy),
    s = Qe(RV),
    o = $M(() => n.settingsDismissedClaudeKeyWarning) ?? !1,
    a = $M(() => n.settingsDismissedOpenAIKeyWarning) ?? !1,
    l = _l(eDe),
    c = _l("import_cc_conversation"),
    u = _l("extension_signature_verification"),
    d = _l("glass_remember_new_agent_environment_selection"),
    h = _l("sandbox_read_control_portal"),
    p = _l("agent_context_injection"),
    f = zl(s, w => w.usageDisplayEnabled()),
    g = F2s({
      isBuilt: i.isBuilt,
      isExtensionDevelopment: i.isExtensionDevelopment,
      isDevUser: r.cachedServerConfig.isDevDoNotUseForSecretThingsBecauseCanBeSpoofedByUsers ?? !1
    }),
    {
      signedIn: _,
      membershipType: b
    } = t,
    y = DZs(() => nDv({
      signedIn: _,
      membershipType: b,
      storage: e,
      appearanceEnabled: !1,
      developerToolsEnabled: g,
      dismissedClaudeKeyWarning: o,
      dismissedOpenAIKeyWarning: a,
      customizeSidebarTabEnabled: !0,
      voiceTabEnabled: l
    }), [g, o, a, b, l, _, e]),
    S = DZs(() => iDv(y, {
      isGlass: !1
    }), [y]),
    k = DZs(() => {
      const w = {
          "custom-theme": !1,
          "follow-system-theme": !1,
          "follow-system-high-contrast": !1,
          "theme-sync-with-ide": !1,
          "single-theme": !1,
          confetti: !1,
          macos: vr,
          "not-macos": !vr,
          "extension-signature-verification": u,
          "import-cc-conversation": c,
          "local-mode": Rl.localMode,
          "signed-in": _,
          "signed-out": !_,
          "usage-summary": f,
          "new-agent-default-environment": d,
          "sandbox-read-control-portal": h,
          "agent-steering": p,
          "not-agent-steering": !p,
          "realtime-voice": l,
          "not-realtime-voice": !l
        },
        T = [...U5w({
          surface: "ide",
          searchableTabs: S.visibleTabs.filter(LDw),
          conditions: w,
          getTabTitle: S.tabTitle
        }), ...j5w()];
      return K5w(T, S.tabTitle);
    }, [p, u, c, S, d, l, h, _, f]);
  return {
    navModel: S,
    searchRows: k
  };
}
function QII(t) {
  const e = Qe(Nl);
  return KII(Ceu(n => {
    const i = e.onDidUpdateKeybindings(n);
    return () => i.dispose();
  }, [e]), () => e.lookupKeybindings(t).at(0)?.getLabel() ?? void 0);
}
function ZII() {
  const t = VII(void 0),
    e = Ceu(() => {
      t.current !== void 0 && (t.current.dispose(), lB().hideHover()), t.current = void 0;
    }, []),
    n = Ceu((i, r) => {
      const s = lB().showInstantHover({
        target: i,
        content: r,
        appearance: {
          compact: !1,
          showPointer: !0,
          skipFadeInAnimation: !0
        },
        position: {
          hoverPosition: $u.RIGHT
        },
        persistence: {
          hideOnHover: !1
        },
        additionalClasses: ["composer-thinking-hover-tooltip"]
      });
      s && (t.current = s);
    }, []);
  return zII(() => e, [e]), DZs(() => ({
    show: n,
    hide: e
  }), [e, n]);
}
E(), Rt(), kc(), WA(), Yy(), Nc(), oEe(), uic(), SJt();
import { Fragment as JII, useCallback as exI, useLayoutEffect as txI, useMemo as nxI, useRef as ixI, useState as pQi } from "./react-runtime/react/esm-index-production.js";
import { createPortal as rxI } from "./react-runtime/react-dom/esm-index-production.js";
E(), qn(), aB(), Ve(), Xte();
var F5b = 8,
  sxI = class extends at {
    constructor(t) {
      super();
      const e = t.document;
      this._viewport = e.createElement("div"), this._viewport.style.width = "100%", this._viewport.style.overflowY = "hidden", this.content = e.createElement("div"), this.content.style.display = "block", this.content.style.width = "100%", this.content.style.minHeight = "100%", this._viewport.appendChild(this.content), this._scrollable = this._register(new S6e({
        forceIntegerValues: !1,
        smoothScrollDuration: 0,
        scheduleAtNextAnimationFrame: i => sT(t, i)
      })), this._element = this._register(new qQo(this._viewport, {
        mouseWheelSmoothScroll: !1,
        alwaysConsumeMouseWheel: !0
      }, this._scrollable)), this._element.updateOptions({
        vertical: oO.Auto,
        handleMouseWheel: !0
      });
      const n = this._element.getDomNode();
      n.style.width = "100%", n.style.height = "unset", this._register(this._scrollable.onScroll(i => {
        i.scrollTopChanged && (this._viewport.scrollTop = i.scrollTop);
      })), this._register(si(this._viewport, "scroll", () => {
        this._viewport.scrollTop !== this._scrollable.getCurrentScrollPosition().scrollTop && this._scrollable.setScrollPositionNow({
          scrollTop: this._viewport.scrollTop
        });
      }));
    }
    attach(t) {
      t.appendChild(this._element.getDomNode());
      const e = Qr(t),
        n = {
          width: Nyt(t),
          height: Fvn(t),
          scrollWidth: Nyt(this.content),
          scrollHeight: Fvn(this.content)
        },
        i = () => {
          this._viewport.style.height = `${Math.round(n.height)}px`, this._scrollable.setScrollDimensions(n, !0);
        };
      i();
      const r = new e.ResizeObserver(o => {
          const a = o[0]?.contentRect;
          a && (n.width = a.width, n.height = a.height, i());
        }),
        s = new e.ResizeObserver(o => {
          const a = o[0]?.contentRect;
          a && (n.scrollWidth = a.width, n.scrollHeight = a.height, i());
        });
      r.observe(t), s.observe(this.content), this._register(On(() => {
        r.disconnect(), s.disconnect(), this._element.getDomNode().remove();
      }));
    }
    reveal(t) {
      const e = this.content.ownerDocument.getElementById(t);
      if (!e || !this.content.contains(e)) return;
      const {
          scrollTop: n
        } = this._scrollable.getCurrentScrollPosition(),
        {
          height: i,
          scrollHeight: r
        } = this._scrollable.getScrollDimensions();
      if (i === 0) return;
      const s = e.getBoundingClientRect().top - this._viewport.getBoundingClientRect().top + n,
        o = s + e.offsetHeight;
      let a = n;
      s < n ? a = Math.max(0, s - F5b) : o > n + i && (a = Math.min(r - i, o - i + F5b)), a !== n && this._scrollable.setScrollPositionNow({
        scrollTop: a
      });
    }
  };
AKf();
import { jsx as yH, jsxs as D$n, Fragment as B5b } from "./react-runtime/react/esm-jsx-runtime-production.js";
function mQi(t, e) {
  return {
    "--cursor-icon-content": `"${ane(t)}"`,
    "--icon-size": "12px",
    color: e
  };
}
function U5b(t) {
  return `settings-search-result-${t.replaceAll(":", "-")}`;
}
function oxI(t) {
  const e = Qe(oc),
    n = Qe(Y_),
    i = ixI(null),
    [r, s] = pQi(""),
    [o, a] = pQi(),
    [l, c] = pQi(-1),
    [u, d] = pQi(t.currentTab);
  u !== t.currentTab && (d(t.currentTab), c(-1));
  const h = jme(r) === "",
    p = nxI(() => h ? [] : sDv(t.searchRows, r), [h, t.searchRows, r]),
    f = X5w(o, p);
  cx(k => {
    k.add(n.focusSettingsSearchRequest.event(() => {
      i.current?.focus();
    }));
  }, [n]);
  const g = k => {
      const w = jme(k) === "";
      jme(k) !== jme(r) && a(void 0), s(k), c(-1), w !== h && t.onSearchActiveChange(!w);
    },
    _ = k => {
      t.onActivateTab(k), c(-1);
    },
    b = k => {
      g(""), t.onSelectSearchResult(k);
    },
    y = k => {
      if (k.key === "Escape") {
        k.preventDefault(), i.current?.blur(), t.onEscape();
        return;
      }
      if (h) {
        const w = t.navModel.visibleTabs,
          T = w.length;
        k.key === "ArrowDown" ? (k.preventDefault(), c(I => I + 1 >= T ? 0 : I + 1)) : k.key === "ArrowUp" ? (k.preventDefault(), c(I => I - 1 < 0 ? T - 1 : I - 1)) : k.key === "Enter" && (k.preventDefault(), l >= 0 && l < T && _(w[l]));
        return;
      }
      p.length !== 0 && (k.key === "ArrowDown" ? (k.preventDefault(), a(oDv(f, p, 1))) : k.key === "ArrowUp" ? (k.preventDefault(), a(oDv(f, p, -1))) : k.key === "Enter" && (k.preventDefault(), b(Q5w(f, p) ?? p[0])));
    },
    S = k => ({
      onMouseEnter: w => t.onItemHover(w.currentTarget, k),
      onMouseLeave: () => t.onItemHoverEnd()
    });
  return D$n(B5b, {
    children: [t.isCompactSidebar ? null : yH("div", {
      className: "cursor-settings-sidebar-search",
      children: yH("input", {
        className: "cursor-settings-sidebar-search-input",
        onBlur: () => c(-1),
        onChange: k => g(k.currentTarget.value),
        onKeyDown: y,
        placeholder: t.searchPlaceholder,
        ref: i,
        style: {
          width: "100%",
          padding: "6px",
          boxSizing: "border-box",
          fontSize: "12px",
          fontFamily: "inherit",
          border: "1px solid var(--cursor-stroke-tertiary)",
          background: "var(--cursor-bg-quaternary)",
          color: "var(--cursor-text-primary)",
          borderRadius: "6px"
        },
        type: "text",
        value: r
      })
    }), yH("div", {
      className: "cursor-settings-sidebar-cells",
      children: h ? t.navModel.visibleTabs.map((k, w) => {
        const T = k === t.currentTab,
          I = T || w === l,
          A = t.navModel.tabTitles[k],
          P = t.navModel.tabNotificationCount(k);
        return D$n(JII, {
          children: [D$n("div", {
            className: "cursor-settings-sidebar-cell cursor-settings-sidebar-nav-cell",
            onClick: () => _(k),
            style: {
              backgroundColor: I ? "var(--cursor-bg-quaternary)" : "transparent",
              color: I ? T ? "var(--cursor-text-primary)" : "var(--cursor-text-secondary)" : void 0
            },
            ...S(A),
            children: [yH("i", {
              className: "cursor-icon ui-icon",
              style: mQi(IOn[k], I ? T ? "var(--cursor-icon-primary)" : "var(--cursor-icon-secondary)" : "var(--cursor-icon-tertiary)")
            }), yH("span", {
              className: "cursor-settings-sidebar-cell-label",
              title: A,
              children: A
            }), BPs(k) || P4i(k) ? yH("i", {
              className: "cursor-icon ui-icon cursor-settings-sidebar-link-external",
              style: mQi("arrow-right-up", "var(--cursor-icon-quaternary)")
            }) : null, P ? yH("span", {
              className: "cursor-settings-sidebar-cell-notification-badge",
              children: P
            }) : null]
          }), t.navModel.tabsWithDividers.has(k) ? yH("div", {
            className: "w-full my-2",
            children: yH("hr", {
              className: "cursor-settings-sidebar-divider"
            })
          }) : null]
        }, k);
      }) : yH(axI, {
        onSelect: k => {
          a(k.entry.id), b(k);
        },
        results: p,
        selectedId: f,
        tabTitles: t.navModel.tabTitles,
        targetWindow: t.targetWindow
      })
    }), h ? D$n(B5b, {
      children: [yH("hr", {
        className: "cursor-settings-sidebar-divider"
      }), yH("div", {
        className: "cursor-settings-sidebar-footer",
        children: t.navModel.visibleFooterItems.map(k => {
          const w = itc[k];
          return D$n("div", {
            className: "cursor-settings-sidebar-cell cursor-settings-sidebar-footer-cell",
            onClick: () => {
              e.open(rtc[k], {
                openExternal: !0
              });
            },
            ...S(w),
            children: [yH("i", {
              className: "cursor-icon ui-icon",
              style: mQi(EYl[k], "var(--cursor-icon-tertiary)")
            }), yH("span", {
              className: "cursor-settings-sidebar-cell-label",
              title: w,
              children: w
            }), yH("i", {
              className: "cursor-icon ui-icon cursor-settings-sidebar-link-external",
              style: mQi("arrow-right-up", "var(--cursor-icon-quaternary)")
            })]
          }, k);
        })
      })]
    }) : null]
  });
}
function axI({
  targetWindow: t,
  results: e,
  selectedId: n,
  tabTitles: i,
  onSelect: r
}) {
  const [s] = pQi(() => new sxI(t)),
    o = exI(c => {
      if (c !== null) return s.attach(c), () => s.dispose();
    }, [s]),
    a = e.map(c => c.entry.id).join("\0");
  txI(() => {
    n !== void 0 && a.length > 0 && s.reveal(U5b(n));
  }, [a, s, n]);
  const l = e.length === 0 ? yH("div", {
    style: {
      padding: "4px 8px",
      fontSize: "12px",
      color: "var(--vscode-descriptionForeground)",
      textAlign: "center"
    },
    children: "No results found."
  }) : yH("div", {
    className: "flex flex-col gap-0.5",
    children: e.map(c => {
      const u = c.entry.id === n,
        d = c.entry.destination;
      return D$n("div", {
        className: "cursor-settings-sidebar-cell",
        id: U5b(c.entry.id),
        onClick: () => r(c),
        style: {
          backgroundColor: u ? "var(--vscode-list-activeSelectionBackground)" : "transparent",
          color: u ? "var(--vscode-list-activeSelectionForeground)" : void 0
        },
        children: [d.kind === "tab" ? yH("i", {
          className: "cursor-icon ui-icon",
          style: mQi(IOn[d.tab], u ? "inherit" : "var(--cursor-icon-tertiary)")
        }) : null, yH("span", {
          className: "cursor-settings-sidebar-cell-label",
          style: {
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          },
          children: c.entry.label
        }), d.kind === "tab" ? null : yH("span", {
          style: {
            fontSize: "10px",
            color: "var(--vscode-descriptionForeground)",
            marginLeft: "auto",
            flexShrink: 0
          },
          children: i[d.tab]
        })]
      }, c.entry.id);
    })
  });
  return yH("div", {
    className: "h-[min(560px,70vh)]",
    children: yH("div", {
      className: "scrollable-div-container",
      ref: o,
      style: {
        height: "100%"
      },
      children: rxI(l, s.content)
    })
  });
}
E(), Rt(), h7(), Ss(), NA(), Rs();
import { useRef as lxI, useState as Teu } from "./react-runtime/react/esm-index-production.js";
E(), Mu();
function cxI(t) {
  return /\S+@\S+\.\S+/.test(t);
}
function j5b(t) {
  return t.split(",").map(e => e.trim()).filter(e => e.length > 0 && cxI(e));
}