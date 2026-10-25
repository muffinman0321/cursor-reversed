var iLa = class extends Ee {
  constructor(e, t, n, i) {
    super(), this.reactiveStorageService = e, this.instantiationService = t, this.cursorIgnoreService = n, this.workspaceContextService = i, this.reactiveStorageRoot = this._register(this.reactiveStorageService.createScoped(this)), [this.store, this.setStore] = this.reactiveStorageRoot.createStore({
      sessions: []
    }), this.cleanOldContextSessions({
      maxSecondsOld: 3600 * 24 * 28,
      maxNumber: 1e3
    });
  }
  getReactiveReadonlyContextSession(e) {
    return this.store.sessions.find(t => t.uuid === e);
  }
  freeContextSession(e) {
    const t = this.getReactiveReadonlyContextSession(e);
    t && (t.intents.forEach(n => {
      n.handler && n.handler.dispose();
    }), bh(() => {
      this.setStore("sessions", n => n.uuid === e, "intents", () => !0, "handler", void 0), this.setStore("sessions", n => n.uuid === e, "intents", () => !0, "items", []);
    }));
  }
  freezeContextSession(e) {
    const t = this.getReactiveReadonlyContextSession(e);
    t && (t.frozen || (this.setStore("sessions", n => n.uuid === e, "frozen", !0), t.intents.forEach(n => {
      n.handler && n.handler.freeze();
    })));
  }
  unfreezeContextSession(e) {
    const t = this.getReactiveReadonlyContextSession(e);
    t && t.frozen && (this.setStore("sessions", n => n.uuid === e, "rerankingMetadata", "updatesEnabled", !0), this.setStore("sessions", n => n.uuid === e, "frozen", !1), t.intents.forEach(n => {
      n.handler && n.handler.unfreeze();
    }));
  }
  createContextSession(e) {
    return yr(() => this.createContextSessionInternal(e));
  }
  createContextSessionInternal(e) {
    const t = e.explicitUuid ?? zn();
    if (Y5m) return {
      uuid: zn()
    };
    if (this.getReactiveReadonlyContextSession(t) !== void 0) return {
      uuid: t
    };
    const n = {
      uuid: t,
      createdAtUnixSeconds: Date.now() / 1e3,
      case: e.case,
      lastInput: void 0,
      rerankingMetadata: void 0,
      frozen: !1,
      intents: e.defaultIntents.map(i => ({
        intent: i,
        handler: void 0,
        items: [],
        error: void 0,
        rerankedItems: []
      }))
    };
    return this.setStore("sessions", [...xl(this.store.sessions), n]), {
      uuid: t
    };
  }
  removeContextSession(e) {
    this.freeContextSession(e), this.setStore("sessions", xl(this.store.sessions.filter(t => t.uuid !== e)));
  }
  cleanOldContextSessions({
    maxSecondsOld: e,
    maxNumber: t
  }) {
    const n = Date.now() / 1e3,
      i = [];
    let r = 0;
    const s = [...this.store.sessions].sort((o, a) => o.createdAtUnixSeconds - a.createdAtUnixSeconds);
    for (const o of s) n - o.createdAtUnixSeconds >= e || r >= t ? i.push(o.uuid) : r++;
    bh(() => {
      for (const o of i) this.removeContextSession(o);
    });
  }
  fillDefaultRerankingMetadata(e) {
    this.setStore("sessions", t => t.uuid === e, "rerankingMetadata", {
      inFlightRerankingRequest: !1,
      isWaitingForInFlightRerankingRequest: !1,
      lastRerankCallTime: void 0,
      earliestUnattendedRerankCallTime: void 0,
      rerankingEnabled: !0,
      updatesEnabled: !0
    });
  }
  async rerank(e) {
    const t = this.getReactiveReadonlyContextSession(e);
    if (!t || t.frozen) return;
    const n = t.rerankingMetadata?.rerankEndpoint;
    if (!n) {
      console.error("RERANKING CALLED WITHOUT RERANK ENDPOINT", t);
      return;
    }
    const i = 20,
      r = 200;
    let s = Date.now();
    if (this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "lastRerankCallTime", s === t.rerankingMetadata?.lastRerankCallTime ? ++s : s), t.rerankingMetadata?.earliestUnattendedRerankCallTime === void 0 && this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "earliestUnattendedRerankCallTime", s), await new Promise(o => {
      setTimeout(o, i);
    }), t.rerankingMetadata?.rerankingEnabled !== !1 && !(t.rerankingMetadata?.lastRerankCallTime !== s && !(t.rerankingMetadata?.earliestUnattendedRerankCallTime !== void 0 && Date.now() - t.rerankingMetadata.earliestUnattendedRerankCallTime > r))) {
      if (t.rerankingMetadata.inFlightRerankingRequest === !0) {
        this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "isWaitingForInFlightRerankingRequest", !0);
        return;
      }
      this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", {
        inFlightRerankingRequest: !0,
        isWaitingForInFlightRerankingRequest: !1,
        earliestUnattendedRerankCallTime: void 0
      });
      try {
        let o = 0;
        for (; o < 3;) {
          o += 1;
          const [a, c] = this.getPotentiallyCachedContextItems(e),
            l = a.filter(h => {
              const p = h.item.case === "contextItem" ? h.item.value : void 0;
              if (p === void 0) return !0;
              if (p.item?.value && "relativeWorkspacePath" in p.item.value) {
                const g = p.item.value.relativeWorkspacePath;
                return g ? !this.cursorIgnoreService.shouldBlockUriFromReading(this.workspaceContextService.resolveRelativePath(KTt(g))) : !0;
              }
              return !0;
            }),
            u = await n(l);
          if (u.response.case === "missingContextItems") {
            this.handleMissingContextItems(e, u.response.value);
            continue;
          }
          if (u.response.case === "contextStatusUpdate") {
            this.handleContextStatusUpdate(e, u.response.value, c);
            break;
          }
          console.error("RERANKING RESPONSE CASE IS UNDEFINED", u);
          break;
        }
      } catch (o) {
        console.error("ERROR IN RERANKING", o);
      } finally {
        this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "inFlightRerankingRequest", !1), t.rerankingMetadata.isWaitingForInFlightRerankingRequest === !0 && (this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "isWaitingForInFlightRerankingRequest", !1), this.rerank(e));
      }
    }
  }
  getPotentiallyCachedContextItems(e) {
    const t = this.getReactiveReadonlyContextSession(e);
    return t ? [t.intents.flatMap(i => i.items.map(r => r.status !== void 0 ? {
      item: {
        case: "contextItemHash",
        value: r.itemHash
      }
    } : {
      item: {
        case: "contextItem",
        value: r.item
      }
    })), t.intents.map(i => ({
      intent: i.intent,
      items: i.items.map(r => ({
        item: r.item,
        itemHash: r.itemHash
      }))
    }))] : (console.error("No context session found for uuid. Something is weird!!!", e), [[], []]);
  }
  updateContextSession(e, t) {
    yr(() => {
      this.updateContextSessionInternal(e, t);
    });
  }
  ensureHandlersCreated(e) {
    const t = [];
    for (const [n, i] of e.intents.entries()) if (i.handler === void 0) {
      const s = i.intent.intent;
      if (s.case === void 0) {
        console.warn("Intent case is undefined. This should not happen!");
        continue;
      }
      const o = qDk[s.case](this.instantiationService, {
        newItems: async a => {
          if (e.frozen) return console.warn("Tried to add items to a dead context session!"), Dxe("frozen");
          this.setStore("sessions", l => l.uuid === e.uuid, "intents", l => i.intent.uuid === l.intent.uuid, "error", void 0);
          let c = a.filter(KDk);
          return c.length > 1e3 && (c = c.slice(0, 1e3)), c.length === 0 ? (this.setStore("sessions", l => l.uuid === e.uuid, "intents", l => i.intent.uuid === l.intent.uuid, "error", {
            message: "All context items were filtered out because they are too big."
          }), this.setStore("sessions", l => l.uuid === e.uuid, "intents", l => i.intent.uuid === l.intent.uuid, "items", []), Mje("ok")) : (await Promise.all(c.map(zDk)).then(l => {
            const u = c.map((h, p) => ({
              item: h,
              itemHash: l[p]
            }));
            this.setStore("sessions", h => h.uuid === e.uuid, "intents", h => i.intent.uuid === h.intent.uuid, "items", h => [...h.filter(p => l.some(g => g === p.itemHash)), ...u.filter(p => !h.some(g => g.itemHash === p.itemHash)).map(p => ({
              item: p.item,
              itemHash: p.itemHash,
              status: void 0
            }))]), this.rerank(e.uuid);
          }), Mje("ok"));
        },
        error: a => e.frozen ? (console.warn("Tried to add items to a dead context session!"), Dxe("frozen")) : (this.setStore("sessions", c => c.uuid === e.uuid, "intents", c => i.intent.uuid === c.intent.uuid, "error", {
          message: a.message
        }), Mje("ok"))
      });
      t.push({
        index: n,
        handler: o,
        intent: i.intent,
        isNew: !0
      });
    } else t.push({
      index: n,
      handler: i.handler,
      intent: i.intent,
      isNew: !1
    });
    bh(() => {
      for (const {
        index: n,
        handler: i,
        isNew: r
      } of t) r && this.setStore("sessions", s => s.uuid === e.uuid, "intents", n, "handler", i);
    });
  }
  updateContextSessionInternal(e, t) {
    const n = this.getReactiveReadonlyContextSession(e);
    if (!n) {
      console.error("No context session found for uuid. Something is weird!!!", e);
      return;
    }
    if (n.frozen) {
      console.warn("Unsuccessfully trying to update frozen context session with uuid ", e);
      return;
    }
    if (t.input && t.input.case !== n.case) throw new Error("IMPLEMENTATION ERROR: Input case does not match context session case!");
    if (n.rerankingMetadata === void 0 && this.fillDefaultRerankingMetadata(e), n.rerankingMetadata?.updatesEnabled === !1) return;
    t.rerankEndpoint && this.setStore("sessions", r => r.uuid === e, "rerankingMetadata", {
      rerankingEnabled: !0,
      rerankEndpoint: t.rerankEndpoint
    }), bh(() => {
      this.setStore("sessions", r => r.uuid === e, "intents", r => {
        const {
          remainingIntents: s,
          removedIntents: o
        } = r.reduce((a, c) => (t.removedIntentUuids.some(l => c.intent.uuid === l) ? a.removedIntents.push(c) : a.remainingIntents.push(c), a), {
          remainingIntents: [],
          removedIntents: []
        });
        return o.forEach(a => {
          a.handler && a.handler.dispose();
        }), [...s, ...t.upsertedIntents.filter(a => !r.some(c => c.intent.uuid === a.uuid)).map(a => ({
          intent: a,
          handler: void 0,
          items: [],
          error: void 0,
          rerankedItems: []
        }))];
      }), this.setStore("sessions", r => r.uuid === e, "intents", r => t.upsertedIntents.some(s => r.intent.uuid === s.uuid), "intent", r => t.upsertedIntents.find(s => r.uuid === s.uuid) ?? r);
    }), this.ensureHandlersCreated(n);
    const i = t.input ?? n.lastInput;
    if (i) for (const r of n.intents) try {
      r.handler?.update_IS_CALLED_ON_EVERY_KEYSTROKE_SO_BE_CAREFUL(i, r.intent);
    } catch (s) {
      console.warn("Context session threw. We're giving a warning; please report any errors to the delegate.", s);
    }
    this.setStore("sessions", r => r.uuid === e, "lastInput", i), this.rerank(e);
  }
  handleMissingContextItems(e, t) {
    const n = t.missingContextItemHashes;
    this.setStore("sessions", i => i.uuid === e, VBt(i => {
      for (let r = 0; r < i.intents.length; r++) for (let s = 0; s < i.intents[r].items.length; s++) {
        const o = i.intents[r].items[s];
        n.includes(o.itemHash) && (i.intents[r].items[s].status = void 0);
      }
    }));
  }
  handleContextStatusUpdate(e, t, n) {
    const i = t.contextItemStatuses;
    this.setStore("sessions", r => r.uuid === e, VBt(r => {
      for (let s = 0; s < r.intents.length; s++) {
        for (let a = 0; a < r.intents[s].items.length; a++) {
          const c = r.intents[s].items[a],
            l = i.find(u => u.contextItemHash === c.itemHash);
          l && (r.intents[s].items[a].status = l);
        }
        const o = n.find(a => a.intent.uuid === r.intents[s].intent.uuid);
        o && (r.intents[s].rerankedItems = o.items.flatMap(a => {
          const c = i.find(l => l.contextItemHash === a.itemHash);
          return c ? [{
            item: a.item,
            itemHash: a.itemHash,
            status: c
          }] : [];
        }));
      }
    }));
  }
  async streamRequestWithContextWrapped(e, t) {
    const n = this.getReactiveReadonlyContextSession(e);
    if (!n) throw new Error(`No context session found for uuid. Something is weird!!! ${e}`);
    this.unfreezeContextSession(e), n.rerankingMetadata === void 0 && this.fillDefaultRerankingMetadata(e), this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "rerankingEnabled", !1), this.setStore("sessions", o => o.uuid === e, "rerankingMetadata", "updatesEnabled", !1), this.ensureHandlersCreated(n);
    const i = Promise.all(n.intents.map(o => o.handler ? o.handler.blockForFinalInput(t.finalInput, o.intent).catch(a => (console.warn("Context session threw. We're giving a warning; please report any errors to the delegate.", a), "fallBackToCachedReranked")) : Promise.resolve())),
      r = new Promise(o => {
        t.abortSignal.onabort = () => {
          o(void 0);
        };
      }),
      s = await Promise.race([i, r]);
    return s === void 0 ? Dxe("aborted") : (this.setStore("sessions", o => o.uuid === e, VBt(o => {
      if (o.intents.length !== s.length) throw console.error("VERY SERIOUS ERROR: intents lengths are different", o.intents, s), new Error("VERY SERIOUS ERROR: intents lengths are different");
      for (let a = 0; a < o.intents.length; a++) s[a] === "fallBackToCachedReranked" && o.intents[a].items.some(c => c.status === void 0) && (o.intents[a].items = [...o.intents[a].rerankedItems]);
    })), this.freezeContextSession(e), Mje(this.internalStreamContextWrappedPartTwo(e, t)));
  }
  async *internalStreamContextWrappedPartTwo(e, t) {
    try {
      let n = 0;
      for (; n < 3;) {
        n += 1, n > 1 && console.log("STREAM CONTEXT WRAPPED RETRY", n);
        let i = !1;
        try {
          const [r, s] = this.getPotentiallyCachedContextItems(e),
            o = {
              ...t.request,
              contextItems: r
            },
            a = await t.endpoint(o, {
              signal: t.abortSignal,
              headers: od(t.generationUUID)
            });
          let c = !1;
          for await (const l of a) {
            if (l.response.case === "missingContextItems") if (c) console.error("STREAM CONTEXT WRAPPED MISSING CONTEXT ITEMS COMES AFTER YIELD. WE DO NOT RESPECT THAT. BUG ON SERVER.", l);else {
              this.handleMissingContextItems(e, l.response.value), i = !0;
              break;
            }
            if (l.response.case === "contextStatusUpdate") {
              this.handleContextStatusUpdate(e, l.response.value, s);
              continue;
            }
            if (l.response.case === "realResponse") {
              c = !0, yield l.response.value;
              continue;
            }
            console.warn("STREAM CONTEXT WRAPPED RESPONSE CASE IS UNDEFINED", l);
          }
        } catch (r) {
          throw console.warn("STREAM CONTEXT WRAPPED ERROR", r), r;
        }
        if (!i) break;
      }
    } finally {
      t.frozenDesire === "unfreezeOnStreamCompletion" && this.unfreezeContextSession(e);
    }
  }
};
iLa = re([C(0, Co), C(1, wt), C(2, iP), C(3, ei)], iLa), un(XTt, iLa, 1), I(), pr(), I(), we(), pr(), ms(), vB(), Gc(), $i(), I(), Jt(), Si(), xo(), we(), hi(), Qt(), nt(), Na(), Vn(), hh(), us(), BA(), Bx(), My(), I(), Jt(), Nbe(), we(), dn(), v0();
import { createRef as YDk } from "./react-runtime/react/esm-index-production.js";
I(), xo(), ii(), Ct(), we(), Ls(), Sn(), Na(), Bv(), wo();
var rLa = class extends Ee {
  constructor(e, t, n) {
    super(), this._auth = e, this._configurationService = t, this._onDidChange = this._register(new be()), this.onDidChange = this._onDidChange.event, this._email = "", this._signUpType = Vq.UNKNOWN, this._snapshot = this._read();
    const i = () => this._update(),
      r = () => {
        this._update(), this._auth.refreshAuthService(), this._loadEmail();
      },
      s = () => this._refreshTeam();
    this._auth.addLoginChangedListener(r), this._auth.addSubscriptionChangedListener(i), this._auth.addSubscriptionStatusChangedListener(i), this._auth.addLoginChangedListener(s), this._auth.addSubscriptionChangedListener(s), this._register(en(() => {
      this._auth.removeLoginChangedListener(r), this._auth.removeSubscriptionChangedListener(i), this._auth.removeSubscriptionStatusChangedListener(i), this._auth.removeLoginChangedListener(s), this._auth.removeSubscriptionChangedListener(s), this._teamRefresh?.abort(RCe("Team settings disposed"));
    })), this._register(this._auth.onDidChangeTeamIds(s)), this._register(n.onChangeEffectManuallyDisposed({
      deps: [() => n.applicationUserPersistentStorage.aiSettings.teamId],
      onChange: s
    })), this._register(this._configurationService.onDidChangeConfiguration(o => {
      o.affectsConfiguration(kgt) && this._update();
    })), this._loadEmail(), this._refreshTeam();
  }
  get snapshot() {
    return this._snapshot;
  }
  _read() {
    const e = this._configurationService.getValue(kgt) ?? !1;
    return {
      signedIn: this._auth.isAuthenticated(),
      membershipType: this._auth.membershipType(),
      subscriptionStatus: this._auth.subscriptionStatus(),
      email: this._email,
      displayEmail: e && this._email ? c4c(this._email) : this._email,
      signUpType: this._signUpType,
      teamName: this._teamName
    };
  }
  _update() {
    if (this._store.isDisposed) return;
    const e = this._read(),
      t = this._snapshot;
    e.signedIn === t.signedIn && e.membershipType === t.membershipType && e.subscriptionStatus === t.subscriptionStatus && e.email === t.email && e.displayEmail === t.displayEmail && e.signUpType === t.signUpType && e.teamName === t.teamName || (this._snapshot = e, this._onDidChange.fire());
  }
  _loadEmail() {
    this._auth.getEmailAndSignUpType().then(({
      email: e,
      signUpType: t
    }) => {
      e && (this._email = e), t && (this._signUpType = t), this._update();
    });
  }
  _setTeamName(e) {
    const t = e?.trim();
    this._teamName = t || void 0, this._update();
  }
  _refreshTeam() {
    this._teamRefresh?.abort(RCe("Team refresh superseded")), this._teamRefresh = void 0;
    const e = this._auth.getTeamId(),
      t = this._teamId;
    if (this._teamId = e, !this._auth.isAuthenticated() || e === void 0) {
      this._setTeamName(void 0);
      return;
    }
    t !== e && this._setTeamName(void 0);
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
      const s = r.find(o => o.id === e);
      if (s !== void 0) {
        this._setTeamName(s.name);
        return;
      }
      return i();
    }, r => {
      if (!(n.signal.aborted || $2(r))) return i();
    });
  }
};
rLa = re([C(0, Xs), C(1, qt), C(2, Co)], rLa), I(), mi(), xo(), wi(), P2e();
import { useCallback as X5m, useEffect as XDk, useRef as ZDk, useState as $Ar, useSyncExternalStore as QDk } from "./react-runtime/react/esm-index-production.js";
qp(), vB(), wo(), L2e(), Ec(), U5o(), gKt(), I();
function JDk(e) {
  return e.activeTab === "general" && !e.dismissedGeneralCustomizeBanner;
}
I(), mi(), nt(), vB(), Ec(), gKt(), _Ee();
import { jsx as SJn, jsxs as HAr } from "./react-runtime/react/esm-jsx-runtime-production.js";
var ePk = zir("skills").view,
  Z5m = "Plugins, MCPs, Skills, and Rules have moved to Customize",
  tPk = {
    "--cursor-icon-content": `"${Aee("arrow-right")}"`,
    "--icon-size": "12px"
  };
function nPk() {
  const e = qi(oP),
    t = qi(wt),
    n = () => {
      e.dismissedGeneralCustomizeBanner.set(!0, void 0);
    };
  return HAr("div", {
    "aria-label": Z5m,
    className: "cursor-settings-inline-banner",
    role: "region",
    children: [HAr("div", {
      className: "cursor-settings-inline-banner__content",
      children: [SJn("div", {
        className: "cursor-settings-inline-banner__title",
        children: Z5m
      }), SJn("div", {
        className: "cursor-settings-inline-banner__description",
        children: "We've introduced a new home for all the ways to customize Cursor."
      })]
    }), HAr("div", {
      className: "cursor-settings-inline-banner__actions",
      children: [SJn(Q5m, {
        ariaLabel: "Dismiss",
        className: "cursor-settings-inline-banner__dismiss",
        onClick: n,
        type: "secondary",
        children: "Dismiss"
      }), HAr(Q5m, {
        ariaLabel: "Open Customize",
        onClick: () => {
          n(), t.invokeFunction(r => {
            qNe(r, ePk);
          });
        },
        type: "tertiary",
        children: ["Open Customize", SJn("span", {
          "aria-hidden": "true",
          className: "cursor-icon ui-icon",
          style: tPk
        })]
      })]
    })]
  });
}
function Q5m({
  type: e,
  className: t,
  ariaLabel: n,
  onClick: i,
  children: r
}) {
  const s = o => {
    (o.key === "Enter" || o.key === " ") && (o.preventDefault(), i());
  };
  return SJn("div", {
    "aria-label": n,
    className: `cursor-button cursor-button-${e} cursor-button-${e}-clickable tab-focusable cursor-button-small${t === void 0 ? "" : ` ${t}`}`,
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
I(), BU(), Rb(), qn(), hm(), ao(), P2e(), Na(), vB(), jr(), uP(), Ec(), O0();
import { useCallback as sLa, useEffect as iPk, useMemo as WAr, useRef as rPk, useSyncExternalStore as sPk } from "./react-runtime/react/esm-index-production.js";
_$e(), Rae(), I(), gKt(), I(), xo();
var $Fe = {
    label: "Code Block Word Wrap",
    description: "Wrap long lines in Agent conversation code blocks",
    searchAliases: ["word wrap", "code blocks", "conversation"],
    defaultValue: dSi
  },
  HFe = {
    label: "Themed Diff Backgrounds",
    description: "Use themed background colors for inline code diffs",
    searchAliases: ["diff", "background", "inline diff", "colors"],
    defaultValue: w_n
  },
  oLa = {
    label: "Chat Width",
    description: "Set the maximum width of Agent conversations",
    searchAliases: ["chat width", "max width", "conversation width", "wide", "narrow", "tables", "chatMaxWidth"]
  };
I(), V2();
var wce = {
  section: "Browser",
  automation: "Browser Automation",
  protection: "Browser Protection",
  protectionDescription: "Prevent Agent from automatically running Browser tools",
  showLocalhostLinks: "Open Local Links in Cursor Browser",
  openWebLinks: "Open Web Links in Cursor Browser"
};
function oPk({
  surface: e
}) {
  const t = "browser",
    n = [{
      id: `setting:${t}:browser-section`,
      label: wce.section,
      destination: {
        kind: "tab",
        tab: t
      }
    }, {
      id: `setting:${t}:browser-automation`,
      label: wce.automation,
      description: "Configure browser automation",
      aliases: ["browser mode", "browser tools"],
      destination: {
        kind: "element",
        id: GDo,
        tab: t
      }
    }, {
      id: `setting:${t}:browser-protection`,
      label: wce.protection,
      description: wce.protectionDescription,
      destination: {
        kind: "element",
        id: qDo,
        tab: t
      }
    }, {
      id: `setting:${t}:show-localhost-links`,
      label: wce.showLocalhostLinks,
      description: "Automatically open localhost links in the Browser Tab",
      destination: {
        kind: "label",
        fullText: wce.showLocalhostLinks,
        tab: t
      }
    }];
  return e === "glass" && n.push({
    id: `setting:${t}:open-web-links`,
    label: wce.openWebLinks,
    description: "Automatically open http and https links in the Browser Tab",
    destination: {
      kind: "label",
      fullText: wce.openWebLinks,
      tab: t
    }
  }), n;
}
V2();
var J5m = "Agent Voice",
  aPk = {
    "background-composer": ["connect slack", "manage settings"],
    voice: ["voice mode", "dictation", "read aloud", "speech"],
    indexing: ["indexing", "codebase index", "code intelligence", "lsp", "language server", "cursor tab", "tab"],
    "git-prs": ["pull requests", "prs", "agent review", "bugbot", "review", "git & prs", "git", "worktrees"]
  };
function cPk(e, t) {
  const n = aPk[t] ?? [];
  return n.length === 0 ? void 0 : n;
}
function lPk(e) {
  const t = [];
  for (const n of e.searchableTabs) {
    const i = cPk(e.surface, n);
    t.push({
      id: `tab:${n}`,
      label: e.getTabTitle(n),
      ...(i === void 0 ? {} : {
        aliases: i
      }),
      destination: {
        kind: "tab",
        tab: n
      }
    });
    for (const r of hPk) r.tab !== n || r.surface !== void 0 && r.surface !== e.surface || r.condition !== void 0 && !e.conditions[r.condition] || t.push({
      id: r.id,
      label: r.label,
      ...(r.description === void 0 ? {} : {
        description: r.description
      }),
      ...(r.aliases === void 0 ? {} : {
        aliases: r.aliases
      }),
      destination: {
        ...(r.elementId === void 0 ? {
          kind: "label",
          fullText: r.label
        } : {
          kind: "element",
          id: r.elementId
        }),
        tab: r.tab
      }
    });
    n === "browser" && t.push(...oPk({
      surface: e.surface
    }));
  }
  return t;
}
function uPk() {
  return Kir.map(e => ({
    id: `setting:customize:manage-${e.tab}`,
    label: dPk(e),
    description: "Customize",
    aliases: e.keywords,
    destination: {
      kind: "command",
      commandId: e.commandId,
      tab: "customize"
    }
  }));
}
function dPk(e) {
  return e.label.replace(/^Open /, "");
}
function hl(e, t, n) {
  return {
    id: `setting:${e}:${t}`,
    tab: e,
    ...n
  };
}