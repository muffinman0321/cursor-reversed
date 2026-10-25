function Hb0(t) {
  for (const e of t) if (!Jmh(e)) return !0;
  return !1;
}
function zgs(t) {
  const e = {
    captures: []
  };
  if (t.dispatchEvent(new (Qr(t).CustomEvent)(PCl, {
    detail: e
  })), e.captures.length !== 0) return Xd(Promise.all(e.captures), hzf).then(() => {});
}
var QS,
  Klt,
  PCl,
  hzf,
  pzf,
  D$ = L({
    "browserViewStore.js"() {
      "use strict";

      E(), qn(), Xn(), kt(), ID(), QS = gl("browserViewStore"), Klt = "data-webview-cover", PCl = "webview-cover-capture", hzf = 100, pzf = "data-webview-clip";
    }
  });
function Wb0(t) {
  return t.root.children.find(e => e.type === "paragraph" && Array.isArray(e.children));
}
function Gb0(t) {
  const {
      skillId: e,
      initialPrompt: n
    } = t,
    i = xi(),
    r = `/${e}`,
    s = WFe(void 0, [{
      display: r,
      mentionName: e,
      typeaheadType: "cursor_skill",
      uuid: i,
      storedKey: i
    }]),
    o = JSON.parse(s),
    a = Wb0(o);
  return a && a.children.push({
    type: "text",
    version: 1,
    detail: 0,
    format: 0,
    mode: "normal",
    style: "",
    text: ` ${n}`
  }), {
    uuid: i,
    text: `${r} ${n}`,
    richText: JSON.stringify(o)
  };
}
var eMn,
  Vgs,
  JPi = L({
    "composerExtensibilityService.js"() {
      "use strict";

      E(), Ve(), ta(), Un(), kt(), L2i(), xw(), g1(), xV(), Zpe(), Hl(), iS(), C2(), LC(), cI(), eMn = Qn("composerExtensibilityService"), Vgs = class extends at {
        constructor(t, e, n, i, r, s, o, a, l) {
          super(), this.composerService = t, this.composerContextService = e, this.composerDataService = n, this.composerEventService = i, this.composerViewsService = r, this.agentSkillsService = s, this.cursorRulesService = o, this.composerChatService = a, this._composerLogService = l, this.openComposerWithSkillMention = async c => {
            const {
                skillId: u,
                initialPrompt: d,
                logPrefix: h
              } = c,
              p = h ?? "composerExtensibilityService",
              f = k => (c.onUnavailable?.(k), !1),
              g = c.skillFilename ?? (await this.resolveSkillFilename(u));
            if (c.requireBuiltinSkill === !0) {
              const k = this.cursorRulesService.getRuleUriByFilename(g);
              if (k === void 0) return f("builtin_skill_missing");
              if (!$be(k.fsPath)) return f("builtin_skill_untrusted");
            }
            const _ = await this.composerService.createComposer({
              partialState: {
                unifiedMode: "agent"
              },
              openInNewTab: !0
            });
            if (!_) return this._composerLogService.error(`[${p}] Failed to create composer for skill`), f("composer_create_failed");
            const {
                composerId: b,
                weakHandle: y
              } = _,
              S = Gb0(c);
            if (this.composerContextService.addContext({
              composerHandle: y,
              contextType: "cursorRules",
              value: {
                filename: g
              },
              uuid: S.uuid
            }), this.composerDataService.updateComposerData(y, {
              text: S.text,
              richText: S.richText
            }), this.composerEventService.fireShouldForceText({
              composerId: b
            }), await this.composerViewsService.showAndFocus(b), c.autoSubmit === !0) {
              let k = !1;
              if (await this.composerChatService.submitChatMaybeAbortCurrent(b, S.text, {
                richText: S.richText,
                onDidSendRequest: () => {
                  k = !0;
                }
              }), !k) return await this.composerService.deleteComposer(b), f("submit_not_sent");
            }
            return !0;
          }, this.openCreateSubagentComposer = async c => {
            const u = "create-subagent";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this subagent for Cursor: ",
              logPrefix: c
            });
          }, this.openCreateRuleComposer = async c => {
            const u = "create-rule";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this rule for Cursor: ",
              logPrefix: c
            });
          }, this.openCreateSkillComposer = async c => {
            const u = "create-skill";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this skill for Cursor: ",
              logPrefix: c
            });
          };
        }
        async resolveSkillFilename(t) {
          const e = `${t}/SKILL.md`,
            n = this.agentSkillsService.getAgentSkills(),
            i = `/${e}`,
            r = `\\${t}\\SKILL.md`,
            s = n.find(a => a.fullPath.endsWith(i) || a.fullPath.endsWith(r));
          if (!s) return e;
          const o = s.fullPath.split(/[\\/]/).filter(Boolean).slice(-2);
          return o.length !== 2 ? e : `${o[0]}/${o[1]}`;
        }
      }, Vgs = Ae([F(0, ep), F(1, gle), F(2, no), F(3, Xb), F(4, Uy), F(5, aPn), F(6, SR), F(7, L0), F(8, ES)], Vgs), Cn(eMn, Vgs, 1);
    }
  }),
  tXt,
  Kgs,
  tMn = L({
    "composerStorageService.js"() {
      "use strict";

      E(), Ve(), Un(), kt(), Xk(), wu(), er(), tXt = Qn("composerStorageService"), Kgs = class extends at {
        constructor(t) {
          super(), this.storageService = t, this.state = this._register(new Pb({})), this.dataHandleTracker = this._register(new Pb({
            handleHistory: [],
            activeHandles: {}
          })), this.enableDataHandleDebugging = this._register(tp(this.storageService, "enableDataHandleDebugging")), this.visualizeLoadedHandles = this._register(tp(this.storageService, "visualizeLoadedHandles")), this.shouldUseZeroAgentExecStreamStartTimeout = this._register(tp(this.storageService, "shouldUseZeroAgentExecStreamStartTimeout")), this.shouldShowComposerVirtualizationMap = this._register(tp(this.storageService, "shouldShowComposerVirtualizationMap"));
        }
        update(t) {
          this.state.change({
            ...this.state.value,
            ...t
          });
        }
        updateDataHandleTracker(t) {
          this.dataHandleTracker.change(t);
        }
      }, Kgs = Ae([F(0, yi)], Kgs), Cn(tXt, Kgs, 0);
    }
  }),
  eMi,
  MCl = L({
    "evictingLRUCache.js"() {
      "use strict";

      E(), hu(), eMi = class {
        constructor(t, e) {
          this.cache = new Mv(t), this.onEvict = e;
        }
        set(t, e) {
          if (this.cache.size >= this.cache.limit && !this.cache.has(t)) {
            const n = this.cache.keys().next().value;
            if (n !== void 0) {
              const i = this.cache.peek(n);
              i !== void 0 && this.onEvict(n, i);
            }
          }
          this.cache.set(t, e);
        }
        get(t) {
          return this.cache.get(t);
        }
        has(t) {
          return this.cache.has(t);
        }
        delete(t) {
          return this.cache.delete(t);
        }
        clear() {
          for (const [t, e] of this.cache) this.onEvict(t, e);
          this.cache.clear();
        }
        keys() {
          return this.cache.keys();
        }
        values() {
          return this.cache.values();
        }
        [Symbol.iterator]() {
          return this.cache[Symbol.iterator]();
        }
        get size() {
          return this.cache.size;
        }
        get limit() {
          return this.cache.limit;
        }
      };
    }
  }),
  bVe,
  mzf,
  Ygs,
  Ylt = L({
    "composerTerminalService.js"() {
      "use strict";

      E(), Xn(), qt(), MCl(), Ve(), Un(), kt(), jp(), cI(), bVe = Qn("composerTerminalService"), mzf = 5, Ygs = class extends at {
        constructor(t, e) {
          super(), this._lifecycleService = t, this._composerLogService = e, this._backgroundAITerminals = new Map(), this._terminalDisposeListeners = this._register(new ua()), this._commandDetectionDisposables = new Map(), this._aiCommandRunning = new Map(), this._activeToolExecutions = new Map(), this._onDidChangeTerminals = new Ze(), this.onDidChangeTerminals = this._onDidChangeTerminals.event, this._onHumanTerminalCommand = new Ze(), this.onHumanTerminalCommand = this._onHumanTerminalCommand.event, this._persistentAITerminals = new eMi(mzf, (n, i) => {
            this._composerLogService.info("[ComposerTerminalService] Auto-evicting persistent terminal for composer:", n, i.instanceId), i.isDisposed || i.dispose(), this._releaseTerminalDisposeListeners(i);
          }), this._register(this._lifecycleService.onWillShutdown(n => {
            this._composerLogService.info("[ComposerTerminalService] App shutting down, cleaning up all AI terminals");
            for (const i of this._trackedComposerIds()) this.cleanupComposerTerminals(i);
          }));
        }
        dispose() {
          for (const t of this._trackedComposerIds()) this.cleanupComposerTerminals(t);
          for (const t of this._commandDetectionDisposables.values()) t.dispose();
          this._commandDetectionDisposables.clear(), this._onDidChangeTerminals.dispose(), this._onHumanTerminalCommand.dispose(), super.dispose();
        }
        getPersistentAITerminal(t) {
          const e = this._persistentAITerminals.get(t);
          if (e && !e.isDisposed) return e;
          e && this._persistentAITerminals.delete(t);
        }
        registerPersistentAITerminal(t, e) {
          this._composerLogService.info("[ComposerTerminalService] Registering persistent AI terminal for composer:", t, e.instanceId), this._persistentAITerminals.set(t, e), this._onDidChangeTerminals.fire(), this._addTerminalDisposeListener(e, () => {
            if (this._composerLogService.info("[ComposerTerminalService] Persistent AI terminal disposed for composer:", t, e.instanceId), this._persistentAITerminals.get(t) === e) {
              const n = this._commandDetectionDisposables.get(t);
              n && (n.dispose(), this._commandDetectionDisposables.delete(t)), this._persistentAITerminals.delete(t), this._aiCommandRunning.delete(t), this._onDidChangeTerminals.fire(), this._composerLogService.info("[ComposerTerminalService] Cleaned up state for manually disposed persistent terminal");
            }
          }), this._setupCommandDetectionMonitoring(t, e);
        }
        registerBackgroundAITerminal(t, e) {
          this._composerLogService.info("[ComposerTerminalService] Registering background AI terminal for composer:", t, e.instanceId);
          const n = this._backgroundAITerminals.get(t) || [];
          if (n.push(e), this._backgroundAITerminals.set(t, n), this._onDidChangeTerminals.fire(), this._addTerminalDisposeListener(e, () => {
            this._composerLogService.info("[ComposerTerminalService] Background AI terminal disposed for composer:", t, e.instanceId);
            const i = this._backgroundAITerminals.get(t);
            if (i) {
              const r = i.indexOf(e);
              r !== -1 && (i.splice(r, 1), this._composerLogService.info("[ComposerTerminalService] Removed disposed background terminal from tracking"), i.length === 0 && this._backgroundAITerminals.delete(t), this._onDidChangeTerminals.fire());
            }
          }), n.length > 10) {
            const i = n.shift();
            i && (i.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Evicting oldest background terminal:", i.instanceId), i.dispose()), this._releaseTerminalDisposeListeners(i));
          }
        }
        isAITerminal(t) {
          for (const [e, n] of this._persistentAITerminals) if (n === t) return !0;
          for (const [e, n] of this._backgroundAITerminals) for (const i of n) if (i === t) return !0;
          return !1;
        }
        getComposerIdForTerminal(t) {
          for (const [e, n] of this._persistentAITerminals) if (n === t) return e;
          for (const [e, n] of this._backgroundAITerminals) for (const i of n) if (i === t) return e;
        }
        getAITerminalsForComposer(t) {
          const e = [],
            n = this.getPersistentAITerminal(t);
          n && e.push(n);
          for (const i of this._backgroundAITerminals.get(t) ?? []) i.isDisposed || e.push(i);
          return e;
        }
        setAICommandRunning(t, e) {
          this._aiCommandRunning.set(t, e), this._composerLogService.info(`[ComposerTerminalService] AI command running for composer ${t}: ${e}`);
        }
        registerToolExecution(t, e, n) {
          this._composerLogService.info(`[ComposerTerminalService] Registering tool execution for composer ${t}, tool ${e}`), this._activeToolExecutions.has(t) || this._activeToolExecutions.set(t, new Map()), this._activeToolExecutions.get(t).set(e, n);
        }
        unregisterToolExecution(t, e) {
          this._composerLogService.info(`[ComposerTerminalService] Unregistering tool execution for composer ${t}, tool ${e}`);
          const n = this._activeToolExecutions.get(t);
          n && (n.delete(e), n.size === 0 && this._activeToolExecutions.delete(t));
        }
        _trackedComposerIds() {
          const t = new Set();
          for (const e of this._persistentAITerminals.keys()) t.add(e);
          for (const e of this._backgroundAITerminals.keys()) t.add(e);
          for (const e of this._commandDetectionDisposables.keys()) t.add(e);
          for (const e of this._aiCommandRunning.keys()) t.add(e);
          for (const e of this._activeToolExecutions.keys()) t.add(e);
          return Array.from(t);
        }
        cleanupComposerTerminals(t) {
          this._composerLogService.info("[ComposerTerminalService] Cleaning up terminals for composer:", t);
          const e = this._commandDetectionDisposables.get(t);
          e && (e.dispose(), this._commandDetectionDisposables.delete(t)), this._aiCommandRunning.delete(t);
          const n = this._activeToolExecutions.get(t);
          if (n) {
            for (const [s, o] of n) this._composerLogService.info(`[ComposerTerminalService] Aborting remaining tool execution: ${s}`), o.abort();
            this._activeToolExecutions.delete(t);
          }
          const i = this._persistentAITerminals.get(t);
          i && (i.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Disposing shared terminal:", i.instanceId), i.dispose()), this._releaseTerminalDisposeListeners(i)), this._persistentAITerminals.delete(t);
          const r = this._backgroundAITerminals.get(t);
          if (r) for (const s of Array.from(r)) s.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Disposing background terminal:", s.instanceId), s.dispose()), this._releaseTerminalDisposeListeners(s);
          this._backgroundAITerminals.delete(t), this._onDidChangeTerminals.fire();
        }
        _addTerminalDisposeListener(t, e) {
          let n = this._terminalDisposeListeners.get(t);
          (!n || n.isDisposed) && (n = new Pt(), this._terminalDisposeListeners.set(t, n));
          const i = n,
            r = t.onDisposed(() => {
              try {
                e();
              } finally {
                i.has(r) && i.delete(r), i.size === 0 && this._terminalDisposeListeners.get(t) === i && this._terminalDisposeListeners.deleteAndDispose(t);
              }
            });
          i.add(r);
        }
        _releaseTerminalDisposeListeners(t) {
          this._terminalDisposeListeners.deleteAndDispose(t);
        }
        _setupCommandDetectionMonitoring(t, e) {
          const n = this._commandDetectionDisposables.get(t);
          n && n.dispose();
          const i = new Pt();
          this._commandDetectionDisposables.set(t, i);
          const r = () => {
            if (i.isDisposed) return;
            const s = e.capabilities.get(2);
            if (s) {
              this._composerLogService.info("[ComposerTerminalService] Setting up command detection monitoring for composer:", t);
              const o = s.onCommandFinished(a => {
                const l = (this._activeToolExecutions.get(t)?.size ?? 0) > 0;
                !((this._aiCommandRunning.get(t) ?? !1) || l) && a.command && (this._composerLogService.info("[ComposerTerminalService] Detected human-run command:", a.command), this._onHumanTerminalCommand.fire({
                  composerId: t,
                  command: a.command,
                  terminalResource: e.resource
                }));
              });
              i.add(o);
            } else $l(r, 500, i);
          };
          r();
        }
      }, Ygs = Ae([F(0, Cp), F(1, ES)], Ygs), Cn(bVe, Ygs, 2);
    }
  });
async function nXt(t, e, n) {
  const {
    cursorAuthenticationService: i,
    uiOverlayService: r
  } = e;
  try {
    if (!(await i.hasValidPaymentMethod())) {
      n(t);
      return;
    }
    if (!(await r.showUpgradeConfirmationModal(t))) {
      n(t);
      return;
    }
  } catch (s) {
    console.error("Upgrade confirmation flow error, falling back to Stripe:", s), n(t);
  }
}
var nMn = L({
  "upgradeUtils.js"() {
    "use strict";

    E();
  }
});
function Xgs(t) {
  return wTe(t?.error, ko.RATE_LIMITED, ko.RATE_LIMITED_CHANGEABLE, ko.USAGE_PRICING_REQUIRED, ko.USAGE_PRICING_REQUIRED_CHANGEABLE) ? t?.details?.additionalInfo?.[Izf] === "true" : !1;
}
function fzf(t) {
  return Xgs(t) && t?.details?.additionalInfo?.[xzf] === "third_party_model";
}
function gzf(t) {
  const e = t?.details?.additionalInfo;
  return e?.rateLimitReason === Azf ? e[Rzf] ?? "unknown" : void 0;
}
function qb0(t) {
  return gzf(t) === "personal";
}
function zb0(t) {
  const e = GFe(t.membershipType),
    n = gzf(t.errorDetails),
    i = t.errorDetails?.details?.additionalInfo?.[Pzf] === "none";
  return e && t.canBuyCredits && !i && n !== void 0 && n !== "team" ? "buy-credits" : !e && wTe(t.errorDetails?.error, ko.USAGE_PRICING_REQUIRED_CHANGEABLE) && $Cl(t.errorDetails?.details?.additionalInfo?.spendLimits) !== void 0 ? "set-spend-limit" : t.isRetryable === !0 ? "try-again" : "dismiss";
}
function Vb0(t) {
  for (let e = t.length - 1; e >= 0; e--) if (t[e].type === qr.AI) return t[e].bubbleId;
}
function Qgs(t) {
  const e = typeof t == "string" ? t : ko[t];
  return e.startsWith("ERROR_") ? e.substring(6) : e;
}
function wTe(t, ...e) {
  if (t === void 0) return !1;
  const n = Qgs(t);
  return e.some(i => Qgs(i) === n);
}
function DCl(t, e) {
  const n = t?.details?.additionalInfo?.autoSwitchToModel;
  return n && e(n) ? n : void 0;
}
function vzf(t) {
  return !!t.errorDetails?.details?.additionalInfo?.autoSwitchToModel && t.isLimitHitTreatment && t.replacementNoticeComposerId !== void 0 && t.replacementNoticeComposerId === t.composerId;
}
async function Kb0(t, e) {
  const {
      kind: n,
      teamId: i,
      dollars: r
    } = e,
    s = await t.dashboardClient();
  if (n === "user-team") {
    if (i === void 0) throw new Error("Team not found");
    const a = await s.getHardLimit({
      teamId: i
    });
    await s.setHardLimit({
      teamId: i,
      hardLimit: a.hardLimit ?? void 0,
      noUsageBasedAllowed: !1,
      hardLimitPerUser: r,
      preserveHardLimitPerUser: !1
    });
    return;
  }
  const o = r === 0;
  await s.setHardLimit({
    teamId: i,
    hardLimit: o ? void 0 : r,
    noUsageBasedAllowed: o,
    preserveHardLimitPerUser: !0
  });
}
function Yb0(t) {
  switch (t) {
    case "pro":
    case "pro_plus":
    case "ultra":
      return t;
    default:
      return "pro";
  }
}
function Xb0(t) {
  switch (t) {
    case Ur.PRO:
    case Ur.PRO_PLUS:
    case Ur.ULTRA:
    case Ur.ENTERPRISE:
    case Ur.FREE:
    case Ur.FREE_TRIAL:
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return t;
    default:
      return;
  }
}
function iMn(t) {
  if (!t) return "generic";
  const e = t.error;
  if (Xgs(t)) return "weekly-usage-limit";
  const n = t.details?.buttons,
    i = n?.some(o => o.action?.case === "configureSpendLimit");
  if (wTe(e, ko.USAGE_PRICING_REQUIRED, ko.USAGE_PRICING_REQUIRED_CHANGEABLE)) return "usage-limit-full";
  const r = wTe(e, ko.RATE_LIMITED_CHANGEABLE);
  return r && i ? "usage-limit-full" : (wTe(e, ko.RATE_LIMITED) || r) && n?.some(a => a.action?.case === "upgrade" || a.action?.case === "upgradeChoice") ? "usage-limit-compact" : "generic";
}
function NCl(t) {
  return !t || t.details?.additionalInfo?.autoSwitchToModel || iMn(t) !== "generic" || !wTe(t.error, ko.RATE_LIMITED, ko.RATE_LIMITED_CHANGEABLE) ? !1 : t.details?.buttons?.some(n => n.action?.case === "switchModel") ?? !1;
}
function LCl(t) {
  return t?.details?.additionalInfo?.autoSwitchToModel ? !1 : iMn(t) !== "generic" || NCl(t);
}
function _zf(t) {
  return LCl(t) && !Xgs(t);
}
function Zgs(t, e, n) {
  if (!e) return;
  const i = n ?? Vb0(e.data.fullConversationHeadersOnly);
  t.dismissBubbleError(e, i);
}
function OCl(t, e, n) {
  e && t.retryLastMessage(e, n);
}
async function Jgs(t, e, n, i) {
  if (!t.adminSettingsService.isModelBlocked(n) && !(i?.respectUserDisabledModel === !0 && t.aiSettingsService.isModelDisabled(n)) && (Zgs(t, e), t.aiSettingsService.enableModel(n), e)) {
    const r = i?.maxMode ?? !1,
      s = i?.parameters ?? [];
    t.modelConfigService.setModelConfigForComposer(e, {
      modelName: n,
      maxMode: r,
      ...(s.length > 0 ? {
        selectedModels: [{
          modelId: n,
          parameters: s
        }]
      } : {})
    }), OCl(t, e, {
      pendingServiceStatusUpdate: i?.pendingServiceStatusUpdate
    });
  }
}
function bzf(t) {
  let e = t instanceof Error ? t.message : String(t);
  if (t instanceof Ts) {
    const n = vL(t);
    n?.details && (e = `${n.details.detail}`);
  }
  return e;
}
function FCl(t, e, n) {
  const i = new URL(t.cursorCredsService.upgradeToPlanOrGetUrl(e, n?.allowTrial, n?.allowAutomaticPayment));
  t.openerService.open(i.toString(), {
    openExternal: !0
  });
}
async function yzf(t, e, n) {
  n ? FCl(t, e, {
    allowTrial: n
  }) : await nXt(e, {
    cursorAuthenticationService: t.cursorAuthService,
    uiOverlayService: t.uiOverlayService
  }, i => FCl(t, i, {
    allowTrial: !1
  }));
}
async function Szf(t, e) {
  await nXt(e, {
    cursorAuthenticationService: t.cursorAuthService,
    uiOverlayService: t.uiOverlayService
  }, n => FCl(t, n, {
    allowTrial: !1
  }));
}
function evs(t, e = {}) {
  if (!(t === void 0 || t === "")) try {
    const n = new URL(t);
    return n.username !== "" || n.password !== "" ? void 0 : n.protocol === "https:" && n.port === "" || n.origin === Qb0(e.trustedWebsiteUrl) ? n.toString() : void 0;
  } catch {
    return;
  }
}
function Qb0(t) {
  if (!(t === void 0 || t === "")) try {
    const e = new URL(t).origin;
    return e === "null" ? void 0 : e;
  } catch {
    return;
  }
}
function Zb0(t) {
  return e => iXt(t, e);
}
async function iXt(t, e, n) {
  if (!ivs.has(e)) {
    ivs.add(e);
    try {
      const r = await (await t.cursorAuthService.dashboardClient()).clientAction({
          action: e.action,
          args: e.args
        }),
        s = r.success ? void 0 : r.confirmation;
      if (s?.action !== void 0) {
        (await t.uiOverlayService.showServerUpgradeConfirmationModal({
          title: s.title,
          message: s.message,
          confirmLabel: s.confirmLabel
        })) && (await iXt(t, s.action, n));
        return;
      }
      const o = r.success ? void 0 : evs(r.openUrl, {
        trustedWebsiteUrl: t.cursorCredsService.getWebsiteUrl()
      });
      if (r.success && n?.(), r.success) {
        const a = r.infoMessage ?? e.successMessage;
        a && t.notificationService.info(a);
      } else o !== void 0 ? (UCl(t, o), t.notificationService.notify({
        severity: Wa.Info,
        message: r.errorMessage ?? "Continue in the browser.",
        priority: $S.URGENT
      })) : t.notificationService.notify({
        severity: Wa.Warning,
        message: r.errorMessage ?? "Request failed",
        priority: $S.URGENT
      });
    } catch (i) {
      const r = bzf(i);
      t.notificationService.error(`Something went wrong: ${r}`);
    } finally {
      ivs.delete(e);
    }
  }
}
function Jb0(t) {
  switch (Xb0(t)) {
    case Ur.PRO:
      return "pro";
    case Ur.PRO_PLUS:
      return "pro_plus";
    case Ur.ULTRA:
    case void 0:
      return "ultra";
    case Ur.PREMIUM:
    case Ur.PLUS:
    case Ur.SUPER:
    case Ur.UNIFIED_ULTRA:
      return;
    default:
      return "pro";
  }
}
function tvs(t, e) {
  return () => {
    const n = t.usageDataService?.nextUpgrade()?.dashboardAction;
    if (n === void 0) {
      t.notificationService.warn(qCl);
      return;
    }
    return iXt(t, n, e);
  };
}
function nvs(t, e, n) {
  const i = e.dashboardAction;
  if (i !== void 0) return () => iXt(t, i, n);
  const r = Jb0(e.membershipToUpgradeTo);
  if (r === void 0) return tvs(t, n);
  const s = e.allowTrial;
  return () => {
    yzf(t, r, s);
  };
}
function BCl(t, e, n) {
  n ? t.commandService.executeCommand(e, n) : t.commandService.executeCommand(e);
}
function ey0(t) {
  t.commandService.executeCommand("workbench.action.reloadWindow");
}
function UCl(t, e) {
  t.openerService.open(e, {
    openExternal: !0
  });
}
function jCl(t) {
  const e = t.trim();
  if (e === "") return;
  const i = (e.startsWith("$") ? e.substring(1) : e).replace(/,/g, "");
  if (i === "") return;
  const r = parseFloat(i);
  if (!(Number.isNaN(r) || !Number.isFinite(r))) return Math.floor(r);
}
function $Cl(t) {
  if (t !== void 0) try {
    const e = JSON.parse(t);
    if (!Array.isArray(e)) return;
    const n = e.map(r => String(r));
    return n.every(r => {
      const s = r.startsWith("$") ? r.substring(1) : r,
        o = parseFloat(s);
      return !isNaN(o) && isFinite(o) && o > 0;
    }) ? n : void 0;
  } catch {
    return;
  }
}
function HCl(t, e, n, i) {
  if (wTe(n?.error, ko.ACCOUNT_CLOSED)) return [{
    label: "Log Out",
    onClick: () => {
      t.cursorAuthService.logout();
    }
  }];
  const r = n?.details?.buttons ?? [],
    s = [];
  for (const o of r) {
    let a,
      l = o.label,
      c;
    switch (o.action.case) {
      case "switchModel":
        {
          o.action.value.suggestedModel === "default" && o.label === "Switch Model" && (l = "Switch to Auto");
          const u = o.action.value.suggestedModel,
            d = (o.action.value.parameters ?? []).filter(p => typeof p.id == "string" && p.id.length > 0 && typeof p.value == "string").map(p => ({
              id: p.id,
              value: p.value
            })),
            h = o.action.value.maxMode;
          a = () => {
            Jgs(t, e, u || i?.fallbackModel || "default", {
              parameters: d,
              maxMode: h
            });
          };
          break;
        }
      case "upgradeChoice":
        {
          if (GFe(t.cursorAuthService.membershipType())) {
            a = tvs(t, i?.onDismiss);
            break;
          }
          const u = Yb0(i?.selectedTier),
            d = i?.planChoices?.find(h => h.value === u);
          l = d ? `Upgrade to ${d.label}` : "Upgrade", a = () => {
            Szf(t, u);
          };
          break;
        }
      case "upgrade":
        {
          a = nvs(t, o.action.value, i?.onDismiss);
          break;
        }
      case "configureSpendLimit":
        {
          c = i?.isConfirmLoading, a = () => {
            if (i?.onOpenSpendLimitPicker && !i.isSettingLimit?.()) {
              i.onOpenSpendLimitPicker();
              return;
            }
            i?.onConfirmSpendLimit?.();
          };
          break;
        }
      case "url":
        {
          const u = o.action.value;
          a = () => {
            UCl(t, u.url);
          };
          break;
        }
      case "dashboardAction":
        {
          const u = o.action.value;
          a = () => {
            iXt(t, u, i?.onDismiss);
          };
          break;
        }
      case "reloadWindow":
        {
          a = () => {
            ey0(t);
          };
          break;
        }
      case "clientAction":
        {
          const u = o.action.value,
            d = u.args && Object.keys(u.args).length > 0 ? u.args : void 0;
          a = () => {
            BCl(t, u.commandId, d);
          };
          break;
        }
    }
    a !== void 0 && s.push({
      label: l,
      onClick: a,
      isLoading: c
    });
  }
  return s;
}
function kzf(t, e, n) {
  const i = e?.details?.buttons ?? [],
    r = i.find(a => a.action.case === "upgrade" || a.action.case === "upgradeChoice") ?? i.find(a => a.action.case === "url"),
    s = r?.label.trim(),
    o = r?.action;
  if (!(!s || o === void 0)) switch (o.case) {
    case "url":
      {
        const {
          url: a
        } = o.value;
        return {
          label: s,
          onClick: () => UCl(t, a)
        };
      }
    case "upgradeChoice":
      {
        const a = t.cursorAuthService.membershipType();
        if (GFe(a)) return {
          label: s,
          onClick: tvs(t, n)
        };
        const l = a === Ur.PRO ? "pro_plus" : a === Ur.PRO_PLUS || a === Ur.ULTRA ? "ultra" : "pro";
        return {
          label: s,
          onClick: () => void Szf(t, l)
        };
      }
    case "upgrade":
      return {
        label: s,
        onClick: nvs(t, o.value, n)
      };
    default:
      return;
  }
}
function ty0(t, e, n) {
  return kzf(t, e, n)?.onClick;
}
function wzf(t) {
  switch (t) {
    case Ur.ULTRA:
    case Ur.UNIFIED_ULTRA:
      return "Ultra";
    case Ur.PRO_PLUS:
      return "Pro+";
    case Ur.PRO:
      return "Pro";
    case Ur.PREMIUM:
      return "Premium";
    case Ur.PLUS:
      return "Plus";
    case Ur.SUPER:
      return "Super";
    default:
      return "Pro";
  }
}
function Czf(t, e) {
  const n = zCl.get(t),
    i = zCl.get(e);
  return n !== void 0 && i !== void 0 && i > n;
}
function Tzf(t, e) {
  return (t === Ur.FREE_TRIAL || t === Ur.FREE) && (e === Ur.PRO || e === Ur.ULTRA || e === Ur.PRO_PLUS || GFe(e)) || t === Ur.PRO && (e === Ur.ULTRA || e === Ur.PRO_PLUS) || t === Ur.PRO_PLUS && e === Ur.ULTRA ? !0 : Czf(t, e);
}
function Ezf(t, e) {
  return t === Ur.PRO && (e === Ur.ULTRA || e === Ur.PRO_PLUS) || t === Ur.PRO_PLUS && e === Ur.ULTRA ? !0 : Czf(t, e);
}
var Izf,
  xzf,
  Azf,
  Rzf,
  Pzf,
  Mzf,
  Dzf,
  Nzf,
  Lzf,
  WCl,
  GCl,
  ivs,
  qCl,
  zCl,
  CTe = L({
    "composerErrorActions.js"() {
      "use strict";

      E(), Gd(), qu(), ju(), rb(), Gs(), Hm(), RJ(), nMn(), Izf = "unifiedSkuWeeklyLimit", xzf = "unifiedSkuLimitKind", Azf = "prepaid_balance_exhausted", Rzf = "prepaidWallet", Pzf = "unifiedMoreUsage", Mzf = "Buy Credits", Dzf = "Upgrade Plan", Nzf = "weekly_limit", Lzf = "Set Spend Limit", WCl = "Fallback Model Disabled", GCl = "The suggested fallback model is disabled. Choose a different model to continue.", ivs = new WeakSet(), qCl = "Unable to perform this upgrade on this version of Cursor. Please update to the latest version.", zCl = new Map([[Ur.PLUS, 1], [Ur.PREMIUM, 2], [Ur.SUPER, 3], [Ur.UNIFIED_ULTRA, 4]]);
    }
  });
function ny0(t) {
  return t === "update_payment_method" || t === "reauthorize_mandate" ? t : null;
}
function iy0(t) {
  return typeof t != "string" ? null : t.length > 0 ? t : null;
}
function ry0(t) {
  if (t === null || typeof t != "object") return null;
  const e = t.dismissedAtMs;
  return typeof e != "number" || !Number.isFinite(e) ? null : {
    dismissedAtMs: e
  };
}
function sy0(t) {
  return new Date(t).toLocaleDateString(void 0, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function Ozf(t, e = Date.now()) {
  if (!t) return !1;
  const n = new Date(t).getTime();
  return Number.isFinite(n) ? n > e : !1;
}
function oy0(t, e = Date.now()) {
  return t ? t.dismissedAtMs + jzf > e : !1;
}
function ay0(t, e, n = Date.now()) {
  return Ozf(t, n) ? !oy0(e, n) : !1;
}
function ly0(t) {
  const e = t.nowMs ?? Date.now();
  return t.paymentRecoveryAction === "reauthorize_mandate" && !t.mandateReauthorizationDismissed ? "mandate_reauthorization" : t.lastPaymentFailed ? t.paymentFailedDismissed ? null : "failed_payment" : ay0(t.pendingCancellationDate, t.pendingCancellationDismissalState, e) ? "pending_cancellation" : null;
}
function cy0(t) {
  return !t.lastPaymentFailed && t.paymentFailedDismissed;
}
function uy0(t) {
  return t.paymentRecoveryAction !== "reauthorize_mandate" && t.mandateReauthorizationDismissed;
}
function dy0(t) {
  return t.pendingCancellationDismissalState === null ? !1 : !Ozf(t.pendingCancellationDate, t.nowMs);
}
function VCl(t, e) {
  switch (t) {
    case "failed_payment":
      return {
        actionLabel: "Manage Billing",
        dismissLabel: "Dismiss payment failed banner",
        title: "Payment failed",
        subtitle: "Please update your payment method to keep using Cursor.",
        leadingIcon: "warning",
        leadingIconColor: "yellow"
      };
    case "mandate_reauthorization":
      return {
        actionLabel: "Set up AutoPay",
        dismissLabel: "Dismiss payment method update banner",
        title: "Payment Method Update Required",
        subtitle: "Re-authorize your UPI payment method to restore automatic payments",
        leadingIcon: "warning",
        leadingIconColor: "yellow"
      };
    case "pending_cancellation":
      return {
        actionLabel: "Manage Billing",
        dismissLabel: "Dismiss pending cancellation banner",
        title: "Plan ending soon",
        subtitle: `Your plan ends on ${e}. Resubscribe to keep using Cursor.`,
        leadingIcon: "info",
        leadingIconColor: "secondary"
      };
    default:
      {
        const n = t;
        throw new Error(`Unexpected billing banner type: ${n}`);
      }
  }
}
var Fzf,
  Bzf,
  Uzf,
  tMi,
  jzf,
  nMi = L({
    "billingStatusBannerShared.js"() {
      "use strict";

      E(), Fzf = "cursor.billingBanner.paymentFailedDismissed", Bzf = "cursor.billingBanner.mandateReauthorizationDismissed", Uzf = "cursor.billingBanner.pendingCancellationDismissed", tMi = "?tab=billing", jzf = 7200 * 60 * 1e3;
    }
  }),
  $zf,
  Hzf,
  rvs,
  Wzf,
  Gzf = L({
    "xaiCommerceBearerSource.js"() {
      "use strict";

      E(), Mu(), $zf = 6e4, Hzf = 15e3, rvs = class extends Error {
        constructor(t, e) {
          super(e), this.reason = t, this.name = "XaiCommerceBearerRefusedError";
        }
        get reasonName() {
          return BHa[this.reason] ?? String(this.reason);
        }
      }, Wzf = class {
        constructor(t, e, n = () => Date.now()) {
          this.rpc = t, this.purpose = e, this.now = n, this.generation = 0;
        }
        credential() {
          const t = this.current;
          if (t !== void 0 && t.expiresAtMs - this.now() > $zf) return Promise.resolve(t);
          if (this.inflight === void 0) {
            const e = this.mint().finally(() => {
              this.inflight === e && (this.inflight = void 0);
            });
            this.inflight = e;
          }
          return this.inflight;
        }
        async token() {
          return (await this.credential()).token;
        }
        reset() {
          this.generation += 1, this.current = void 0, this.inflight = void 0;
        }
        async mint() {
          const t = this.generation,
            e = await this.rpc(),
            n = this.now(),
            i = await e.getXaiCommerceBearerToken({
              purpose: this.purpose
            }, {
              signal: AbortSignal.timeout(Hzf)
            });
          switch (i.result.case) {
            case "credential":
              {
                const r = {
                  token: i.result.value.token,
                  edgeBaseUrl: i.result.value.edgeBaseUrl,
                  expiresAtMs: n + i.result.value.expiresInSeconds * 1e3
                };
                return this.generation === t && (this.current = r), r;
              }
            case "refusal":
              throw new rvs(i.result.value.reason, i.result.value.message);
            default:
              throw new Error("GetXaiCommerceBearerToken answered with neither a credential nor a refusal");
          }
        }
      };
    }
  });
function hy0(t) {
  try {
    const e = new URL(t);
    return `${e.protocol}//${e.host}`;
  } catch {
    return "unparsable";
  }
}