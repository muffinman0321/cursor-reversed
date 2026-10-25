function oH_(e) {
  for (const t of e) if (!Oul(t)) return !0;
  return !1;
}
var f0,
  OUn,
  mQh,
  gQh,
  v2e = W({
    "browserViewStore.js"() {
      "use strict";

      I(), Jt(), gn(), nt(), S2(), f0 = Zu("browserViewStore"), OUn = "data-webview-cover", mQh = "webview-cover-capture", gQh = "data-webview-clip";
    }
  });
function aH_(e) {
  return e.root.children.find(t => t.type === "paragraph" && Array.isArray(t.children));
}
function cH_(e) {
  const {
      skillId: t,
      initialPrompt: n
    } = e,
    i = zn(),
    r = `/${t}`,
    s = ETe(void 0, [{
      display: r,
      mentionName: t,
      typeaheadType: "cursor_skill",
      uuid: i,
      storedKey: i
    }]),
    o = JSON.parse(s),
    a = aH_(o);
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
var YYt,
  Ucr,
  FUn = W({
    "composerExtensibilityService.js"() {
      "use strict";

      I(), we(), eo(), Mn(), nt(), O4n(), NC(), Ty(), sae(), oae(), rl(), EC(), WI(), CC(), c0(), YYt = vn("composerExtensibilityService"), Ucr = class extends Ee {
        constructor(e, t, n, i, r, s, o, a, c) {
          super(), this.composerService = e, this.composerContextService = t, this.composerDataService = n, this.composerEventService = i, this.composerViewsService = r, this.agentSkillsService = s, this.cursorRulesService = o, this.composerChatService = a, this._composerLogService = c, this.openComposerWithSkillMention = async l => {
            const {
                skillId: u,
                initialPrompt: h,
                logPrefix: p
              } = l,
              g = p ?? "composerExtensibilityService",
              f = x => (l.onUnavailable?.(x), !1),
              v = l.skillFilename ?? (await this.resolveSkillFilename(u));
            if (l.requireBuiltinSkill === !0) {
              const x = this.cursorRulesService.getRuleUriByFilename(v);
              if (x === void 0) return f("builtin_skill_missing");
              if (!epe(x.fsPath)) return f("builtin_skill_untrusted");
            }
            const b = await this.composerService.createComposer({
              partialState: {
                unifiedMode: "agent"
              },
              openInNewTab: !0
            });
            if (!b) return this._composerLogService.error(`[${g}] Failed to create composer for skill`), f("composer_create_failed");
            const {
                composerId: y,
                weakHandle: w
              } = b,
              E = cH_(l);
            if (this.composerContextService.addContext({
              composerHandle: w,
              contextType: "cursorRules",
              value: {
                filename: v
              },
              uuid: E.uuid
            }), this.composerDataService.updateComposerData(w, {
              text: E.text,
              richText: E.richText
            }), this.composerEventService.fireShouldForceText({
              composerId: y
            }), await this.composerViewsService.showAndFocus(y), l.autoSubmit === !0) {
              let x = !1;
              if (await this.composerChatService.submitChatMaybeAbortCurrent(y, E.text, {
                richText: E.richText,
                onDidSendRequest: () => {
                  x = !0;
                }
              }), !x) return await this.composerService.deleteComposer(y), f("submit_not_sent");
            }
            return !0;
          }, this.openCreateSubagentComposer = async l => {
            const u = "create-subagent";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this subagent for Cursor: ",
              logPrefix: l
            });
          }, this.openCreateRuleComposer = async l => {
            const u = "create-rule";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this rule for Cursor: ",
              logPrefix: l
            });
          }, this.openCreateSkillComposer = async l => {
            const u = "create-skill";
            await this.openComposerWithSkillMention({
              skillId: u,
              skillFilename: await this.resolveSkillFilename(u),
              initialPrompt: "Help me create this skill for Cursor: ",
              logPrefix: l
            });
          };
        }
        async resolveSkillFilename(e) {
          const t = `${e}/SKILL.md`,
            n = this.agentSkillsService.getAgentSkills(),
            i = `/${t}`,
            r = `\\${e}\\SKILL.md`,
            s = n.find(a => a.fullPath.endsWith(i) || a.fullPath.endsWith(r));
          if (!s) return t;
          const o = s.fullPath.split(/[\\/]/).filter(Boolean).slice(-2);
          return o.length !== 2 ? t : `${o[0]}/${o[1]}`;
        }
      }, Ucr = re([C(0, Hh), C(1, UZ), C(2, Qs), C(3, Qy), C(4, v_), C(5, nYt), C(6, BR), C(7, $R), C(8, gb)], Ucr), un(YYt, Ucr, 1);
    }
  }),
  sEt,
  $cr,
  XYt = W({
    "composerStorageService.js"() {
      "use strict";

      I(), we(), Mn(), nt(), Yy(), sd(), Vn(), sEt = vn("composerStorageService"), $cr = class extends Ee {
        constructor(e) {
          super(), this.storageService = e, this.state = this._register(new vv({})), this.dataHandleTracker = this._register(new vv({
            handleHistory: [],
            activeHandles: {}
          })), this.enableDataHandleDebugging = this._register(Rh(this.storageService, "enableDataHandleDebugging")), this.visualizeLoadedHandles = this._register(Rh(this.storageService, "visualizeLoadedHandles")), this.shouldUseZeroAgentExecStreamStartTimeout = this._register(Rh(this.storageService, "shouldUseZeroAgentExecStreamStartTimeout")), this.shouldShowComposerVirtualizationMap = this._register(Rh(this.storageService, "shouldShowComposerVirtualizationMap"));
        }
        update(e) {
          this.state.change({
            ...this.state.value,
            ...e
          });
        }
        updateDataHandleTracker(e) {
          this.dataHandleTracker.change(e);
        }
      }, $cr = re([C(0, _n)], $cr), un(sEt, $cr, 0);
    }
  }),
  BUn,
  n5o = W({
    "evictingLRUCache.js"() {
      "use strict";

      I(), lc(), BUn = class {
        constructor(e, t) {
          this.cache = new ug(e), this.onEvict = t;
        }
        set(e, t) {
          if (this.cache.size >= this.cache.limit && !this.cache.has(e)) {
            const n = this.cache.keys().next().value;
            if (n !== void 0) {
              const i = this.cache.peek(n);
              i !== void 0 && this.onEvict(n, i);
            }
          }
          this.cache.set(e, t);
        }
        get(e) {
          return this.cache.get(e);
        }
        has(e) {
          return this.cache.has(e);
        }
        delete(e) {
          return this.cache.delete(e);
        }
        clear() {
          for (const [e, t] of this.cache) this.onEvict(e, t);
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
  UUn,
  fQh,
  Hcr,
  Wcr = W({
    "composerTerminalService.js"() {
      "use strict";

      I(), gn(), Ct(), n5o(), we(), Mn(), nt(), Nd(), c0(), UUn = vn("composerTerminalService"), fQh = 5, Hcr = class extends Ee {
        constructor(e, t) {
          super(), this._lifecycleService = e, this._composerLogService = t, this._backgroundAITerminals = new Map(), this._terminalDisposeListeners = this._register(new fo()), this._commandDetectionDisposables = new Map(), this._aiCommandRunning = new Map(), this._activeToolExecutions = new Map(), this._onDidChangeTerminals = new be(), this.onDidChangeTerminals = this._onDidChangeTerminals.event, this._onHumanTerminalCommand = new be(), this.onHumanTerminalCommand = this._onHumanTerminalCommand.event, this._persistentAITerminals = new BUn(fQh, (n, i) => {
            this._composerLogService.info("[ComposerTerminalService] Auto-evicting persistent terminal for composer:", n, i.instanceId), i.isDisposed || i.dispose(), this._releaseTerminalDisposeListeners(i);
          }), this._register(this._lifecycleService.onWillShutdown(n => {
            this._composerLogService.info("[ComposerTerminalService] App shutting down, cleaning up all AI terminals");
            for (const i of this._trackedComposerIds()) this.cleanupComposerTerminals(i);
          }));
        }
        dispose() {
          for (const e of this._trackedComposerIds()) this.cleanupComposerTerminals(e);
          for (const e of this._commandDetectionDisposables.values()) e.dispose();
          this._commandDetectionDisposables.clear(), this._onDidChangeTerminals.dispose(), this._onHumanTerminalCommand.dispose(), super.dispose();
        }
        getPersistentAITerminal(e) {
          const t = this._persistentAITerminals.get(e);
          if (t && !t.isDisposed) return t;
          t && this._persistentAITerminals.delete(e);
        }
        registerPersistentAITerminal(e, t) {
          this._composerLogService.info("[ComposerTerminalService] Registering persistent AI terminal for composer:", e, t.instanceId), this._persistentAITerminals.set(e, t), this._onDidChangeTerminals.fire(), this._addTerminalDisposeListener(t, () => {
            if (this._composerLogService.info("[ComposerTerminalService] Persistent AI terminal disposed for composer:", e, t.instanceId), this._persistentAITerminals.get(e) === t) {
              const n = this._commandDetectionDisposables.get(e);
              n && (n.dispose(), this._commandDetectionDisposables.delete(e)), this._persistentAITerminals.delete(e), this._aiCommandRunning.delete(e), this._onDidChangeTerminals.fire(), this._composerLogService.info("[ComposerTerminalService] Cleaned up state for manually disposed persistent terminal");
            }
          }), this._setupCommandDetectionMonitoring(e, t);
        }
        registerBackgroundAITerminal(e, t) {
          this._composerLogService.info("[ComposerTerminalService] Registering background AI terminal for composer:", e, t.instanceId);
          const n = this._backgroundAITerminals.get(e) || [];
          if (n.push(t), this._backgroundAITerminals.set(e, n), this._onDidChangeTerminals.fire(), this._addTerminalDisposeListener(t, () => {
            this._composerLogService.info("[ComposerTerminalService] Background AI terminal disposed for composer:", e, t.instanceId);
            const i = this._backgroundAITerminals.get(e);
            if (i) {
              const r = i.indexOf(t);
              r !== -1 && (i.splice(r, 1), this._composerLogService.info("[ComposerTerminalService] Removed disposed background terminal from tracking"), i.length === 0 && this._backgroundAITerminals.delete(e), this._onDidChangeTerminals.fire());
            }
          }), n.length > 10) {
            const i = n.shift();
            i && (i.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Evicting oldest background terminal:", i.instanceId), i.dispose()), this._releaseTerminalDisposeListeners(i));
          }
        }
        isAITerminal(e) {
          for (const [t, n] of this._persistentAITerminals) if (n === e) return !0;
          for (const [t, n] of this._backgroundAITerminals) for (const i of n) if (i === e) return !0;
          return !1;
        }
        getComposerIdForTerminal(e) {
          for (const [t, n] of this._persistentAITerminals) if (n === e) return t;
          for (const [t, n] of this._backgroundAITerminals) for (const i of n) if (i === e) return t;
        }
        getAITerminalsForComposer(e) {
          const t = [],
            n = this.getPersistentAITerminal(e);
          n && t.push(n);
          for (const i of this._backgroundAITerminals.get(e) ?? []) i.isDisposed || t.push(i);
          return t;
        }
        setAICommandRunning(e, t) {
          this._aiCommandRunning.set(e, t), this._composerLogService.info(`[ComposerTerminalService] AI command running for composer ${e}: ${t}`);
        }
        registerToolExecution(e, t, n) {
          this._composerLogService.info(`[ComposerTerminalService] Registering tool execution for composer ${e}, tool ${t}`), this._activeToolExecutions.has(e) || this._activeToolExecutions.set(e, new Map()), this._activeToolExecutions.get(e).set(t, n);
        }
        unregisterToolExecution(e, t) {
          this._composerLogService.info(`[ComposerTerminalService] Unregistering tool execution for composer ${e}, tool ${t}`);
          const n = this._activeToolExecutions.get(e);
          n && (n.delete(t), n.size === 0 && this._activeToolExecutions.delete(e));
        }
        _trackedComposerIds() {
          const e = new Set();
          for (const t of this._persistentAITerminals.keys()) e.add(t);
          for (const t of this._backgroundAITerminals.keys()) e.add(t);
          for (const t of this._commandDetectionDisposables.keys()) e.add(t);
          for (const t of this._aiCommandRunning.keys()) e.add(t);
          for (const t of this._activeToolExecutions.keys()) e.add(t);
          return Array.from(e);
        }
        cleanupComposerTerminals(e) {
          this._composerLogService.info("[ComposerTerminalService] Cleaning up terminals for composer:", e);
          const t = this._commandDetectionDisposables.get(e);
          t && (t.dispose(), this._commandDetectionDisposables.delete(e)), this._aiCommandRunning.delete(e);
          const n = this._activeToolExecutions.get(e);
          if (n) {
            for (const [s, o] of n) this._composerLogService.info(`[ComposerTerminalService] Aborting remaining tool execution: ${s}`), o.abort();
            this._activeToolExecutions.delete(e);
          }
          const i = this._persistentAITerminals.get(e);
          i && (i.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Disposing shared terminal:", i.instanceId), i.dispose()), this._releaseTerminalDisposeListeners(i)), this._persistentAITerminals.delete(e);
          const r = this._backgroundAITerminals.get(e);
          if (r) for (const s of Array.from(r)) s.isDisposed || (this._composerLogService.info("[ComposerTerminalService] Disposing background terminal:", s.instanceId), s.dispose()), this._releaseTerminalDisposeListeners(s);
          this._backgroundAITerminals.delete(e), this._onDidChangeTerminals.fire();
        }
        _addTerminalDisposeListener(e, t) {
          let n = this._terminalDisposeListeners.get(e);
          (!n || n.isDisposed) && (n = new We(), this._terminalDisposeListeners.set(e, n));
          const i = n,
            r = e.onDisposed(() => {
              try {
                t();
              } finally {
                i.has(r) && i.delete(r), i.size === 0 && this._terminalDisposeListeners.get(e) === i && this._terminalDisposeListeners.deleteAndDispose(e);
              }
            });
          i.add(r);
        }
        _releaseTerminalDisposeListeners(e) {
          this._terminalDisposeListeners.deleteAndDispose(e);
        }
        _setupCommandDetectionMonitoring(e, t) {
          const n = this._commandDetectionDisposables.get(e);
          n && n.dispose();
          const i = new We();
          this._commandDetectionDisposables.set(e, i);
          const r = () => {
            if (i.isDisposed) return;
            const s = t.capabilities.get(2);
            if (s) {
              this._composerLogService.info("[ComposerTerminalService] Setting up command detection monitoring for composer:", e);
              const o = s.onCommandFinished(a => {
                const c = (this._activeToolExecutions.get(e)?.size ?? 0) > 0;
                !((this._aiCommandRunning.get(e) ?? !1) || c) && a.command && (this._composerLogService.info("[ComposerTerminalService] Detected human-run command:", a.command), this._onHumanTerminalCommand.fire({
                  composerId: e,
                  command: a.command,
                  terminalResource: t.resource
                }));
              });
              i.add(o);
            } else nl(r, 500, i);
          };
          r();
        }
      }, Hcr = re([C(0, Ed), C(1, gb)], Hcr), un(UUn, Hcr, 2);
    }
  });
async function oEt(e, t, n) {
  const {
    cursorAuthenticationService: i,
    uiOverlayService: r
  } = t;
  try {
    if (!(await i.hasValidPaymentMethod())) {
      n(e);
      return;
    }
    if (!(await r.showUpgradeConfirmationModal(e))) {
      n(e);
      return;
    }
  } catch (s) {
    console.error("Upgrade confirmation flow error, falling back to Stripe:", s), n(e);
  }
}
var ZYt = W({
  "upgradeUtils.js"() {
    "use strict";

    I();
  }
});
function i5o(e) {
  return QYt(e?.error, uo.RATE_LIMITED, uo.RATE_LIMITED_CHANGEABLE, uo.USAGE_PRICING_REQUIRED, uo.USAGE_PRICING_REQUIRED_CHANGEABLE) ? e?.details?.additionalInfo?.[CQh] === "true" : !1;
}
function lH_(e) {
  const t = e?.details?.additionalInfo;
  return t?.rateLimitReason === TQh ? t[EQh] ?? "unknown" : void 0;
}
function uH_(e) {
  return lH_(e) === "personal";
}
function dH_(e) {
  for (let t = e.length - 1; t >= 0; t--) if (e[t].type === kr.AI) return e[t].bubbleId;
}
function Gcr(e) {
  const t = typeof e == "string" ? e : uo[e];
  return t.startsWith("ERROR_") ? t.substring(6) : t;
}
function QYt(e, ...t) {
  if (e === void 0) return !1;
  const n = Gcr(e);
  return t.some(i => Gcr(i) === n);
}
function hH_(e, t) {
  const n = e?.details?.additionalInfo?.autoSwitchToModel;
  return n && t(n) ? n : void 0;
}
function pH_(e) {
  return !!e.errorDetails?.details?.additionalInfo?.autoSwitchToModel && e.isLimitHitTreatment && e.replacementNoticeComposerId !== void 0 && e.replacementNoticeComposerId === e.composerId;
}
async function mH_(e, t) {
  const {
      kind: n,
      teamId: i,
      dollars: r
    } = t,
    s = await e.dashboardClient();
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
function gH_(e) {
  switch (e) {
    case "pro":
    case "pro_plus":
    case "ultra":
      return e;
    default:
      return "pro";
  }
}
function fH_(e) {
  switch (e) {
    case Ji.PRO:
    case Ji.PRO_PLUS:
    case Ji.ULTRA:
    case Ji.ENTERPRISE:
    case Ji.FREE:
    case Ji.FREE_TRIAL:
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return e;
    default:
      return;
  }
}
function jcr(e) {
  if (!e) return "generic";
  const t = e.error;
  if (i5o(e)) return "weekly-usage-limit";
  const n = e.details?.buttons,
    i = n?.some(o => o.action?.case === "configureSpendLimit");
  if (QYt(t, uo.USAGE_PRICING_REQUIRED, uo.USAGE_PRICING_REQUIRED_CHANGEABLE)) return "usage-limit-full";
  const r = QYt(t, uo.RATE_LIMITED_CHANGEABLE);
  return r && i ? "usage-limit-full" : (QYt(t, uo.RATE_LIMITED) || r) && n?.some(a => a.action?.case === "upgrade" || a.action?.case === "upgradeChoice") ? "usage-limit-compact" : "generic";
}
function vQh(e) {
  return !e || e.details?.additionalInfo?.autoSwitchToModel || jcr(e) !== "generic" || !QYt(e.error, uo.RATE_LIMITED, uo.RATE_LIMITED_CHANGEABLE) ? !1 : e.details?.buttons?.some(n => n.action?.case === "switchModel") ?? !1;
}
function _Qh(e) {
  return e?.details?.additionalInfo?.autoSwitchToModel ? !1 : jcr(e) !== "generic" || vQh(e);
}
function bQh(e) {
  return _Qh(e) && !i5o(e);
}
function yQh(e, t, n) {
  if (!t) return;
  const i = n ?? dH_(t.data.fullConversationHeadersOnly);
  e.dismissBubbleError(t, i);
}
function vH_(e, t, n) {
  t && e.retryLastMessage(t, n);
}
async function r5o(e, t, n, i) {
  if (!e.adminSettingsService.isModelBlocked(n) && !(i?.respectUserDisabledModel === !0 && e.aiSettingsService.isModelDisabled(n)) && (yQh(e, t), e.aiSettingsService.enableModel(n), t)) {
    const r = i?.maxMode ?? !1,
      s = i?.parameters ?? [];
    e.modelConfigService.setModelConfigForComposer(t, {
      modelName: n,
      maxMode: r,
      ...(s.length > 0 ? {
        selectedModels: [{
          modelId: n,
          parameters: s
        }]
      } : {})
    }), vH_(e, t, {
      pendingServiceStatusUpdate: i?.pendingServiceStatusUpdate
    });
  }
}
function _H_(e) {
  let t = e instanceof Error ? e.message : String(e);
  if (e instanceof Wo) {
    const n = sP(e);
    n?.details && (t = `${n.details.detail}`);
  }
  return t;
}
function s5o(e, t, n) {
  const i = new URL(e.cursorCredsService.upgradeToPlanOrGetUrl(t, n?.allowTrial, n?.allowAutomaticPayment));
  e.openerService.open(i.toString(), {
    openExternal: !0
  });
}
async function bH_(e, t, n) {
  n ? s5o(e, t, {
    allowTrial: n
  }) : await oEt(t, {
    cursorAuthenticationService: e.cursorAuthService,
    uiOverlayService: e.uiOverlayService
  }, i => s5o(e, i, {
    allowTrial: !1
  }));
}
async function SQh(e, t) {
  await oEt(t, {
    cursorAuthenticationService: e.cursorAuthService,
    uiOverlayService: e.uiOverlayService
  }, n => s5o(e, n, {
    allowTrial: !1
  }));
}
function Vcr(e, t = {}) {
  if (!(e === void 0 || e === "")) try {
    const n = new URL(e);
    return n.username !== "" || n.password !== "" ? void 0 : n.protocol === "https:" && n.port === "" || n.origin === yH_(t.trustedWebsiteUrl) ? n.toString() : void 0;
  } catch {
    return;
  }
}
function yH_(e) {
  if (!(e === void 0 || e === "")) try {
    const t = new URL(e).origin;
    return t === "null" ? void 0 : t;
  } catch {
    return;
  }
}
function SH_(e) {
  return t => aEt(e, t);
}
async function aEt(e, t, n) {
  if (!qcr.has(t)) {
    qcr.add(t);
    try {
      const r = await (await e.cursorAuthService.dashboardClient()).clientAction({
          action: t.action,
          args: t.args
        }),
        s = r.success ? void 0 : r.confirmation;
      if (s?.action !== void 0) {
        (await e.uiOverlayService.showServerUpgradeConfirmationModal({
          title: s.title,
          message: s.message,
          confirmLabel: s.confirmLabel
        })) && (await aEt(e, s.action, n));
        return;
      }
      const o = r.success ? void 0 : Vcr(r.openUrl, {
        trustedWebsiteUrl: e.cursorCredsService.getWebsiteUrl()
      });
      if (r.success && n?.(), r.success) {
        const a = r.infoMessage ?? t.successMessage;
        a && e.notificationService.info(a);
      } else o !== void 0 ? (c5o(e, o), e.notificationService.notify({
        severity: Ws.Info,
        message: r.errorMessage ?? "Continue in the browser.",
        priority: Cy.URGENT
      })) : e.notificationService.notify({
        severity: Ws.Warning,
        message: r.errorMessage ?? "Request failed",
        priority: Cy.URGENT
      });
    } catch (i) {
      const r = _H_(i);
      e.notificationService.error(`Something went wrong: ${r}`);
    } finally {
      qcr.delete(t);
    }
  }
}
function kH_(e) {
  switch (fH_(e)) {
    case Ji.PRO:
      return "pro";
    case Ji.PRO_PLUS:
      return "pro_plus";
    case Ji.ULTRA:
    case void 0:
      return "ultra";
    case Ji.PREMIUM:
    case Ji.PLUS:
    case Ji.SUPER:
    case Ji.UNIFIED_ULTRA:
      return;
    default:
      return "pro";
  }
}
function o5o(e, t) {
  return () => {
    const n = e.usageDataService?.nextUpgrade()?.dashboardAction;
    if (n === void 0) {
      e.notificationService.warn(l5o);
      return;
    }
    return aEt(e, n, t);
  };
}
function a5o(e, t, n) {
  const i = t.dashboardAction;
  if (i !== void 0) return () => aEt(e, i, n);
  const r = kH_(t.membershipToUpgradeTo);
  if (r === void 0) return o5o(e, n);
  const s = t.allowTrial;
  return () => {
    bH_(e, r, s);
  };
}
function wH_(e, t, n) {
  n ? e.commandService.executeCommand(t, n) : e.commandService.executeCommand(t);
}
function CH_(e) {
  e.commandService.executeCommand("workbench.action.reloadWindow");
}
function c5o(e, t) {
  e.openerService.open(t, {
    openExternal: !0
  });
}
function kQh(e) {
  const t = e.trim();
  if (t === "") return;
  const i = (t.startsWith("$") ? t.substring(1) : t).replace(/,/g, "");
  if (i === "") return;
  const r = parseFloat(i);
  if (!(Number.isNaN(r) || !Number.isFinite(r))) return Math.floor(r);
}
function TH_(e) {
  if (e !== void 0) try {
    const t = JSON.parse(e);
    if (!Array.isArray(t)) return;
    const n = t.map(r => String(r));
    return n.every(r => {
      const s = r.startsWith("$") ? r.substring(1) : r,
        o = parseFloat(s);
      return !isNaN(o) && isFinite(o) && o > 0;
    }) ? n : void 0;
  } catch {
    return;
  }
}
function EH_(e, t, n, i) {
  if (QYt(n?.error, uo.ACCOUNT_CLOSED)) return [{
    label: "Log Out",
    onClick: () => {
      e.cursorAuthService.logout();
    }
  }];
  const r = n?.details?.buttons ?? [],
    s = [];
  for (const o of r) {
    let a,
      c = o.label,
      l;
    switch (o.action.case) {
      case "switchModel":
        {
          o.action.value.suggestedModel === "default" && o.label === "Switch Model" && (c = "Switch to Auto");
          const u = o.action.value.suggestedModel,
            h = (o.action.value.parameters ?? []).filter(g => typeof g.id == "string" && g.id.length > 0 && typeof g.value == "string").map(g => ({
              id: g.id,
              value: g.value
            })),
            p = o.action.value.maxMode;
          a = () => {
            r5o(e, t, u || i?.fallbackModel || "default", {
              parameters: h,
              maxMode: p
            });
          };
          break;
        }
      case "upgradeChoice":
        {
          if (VLe(e.cursorAuthService.membershipType())) {
            a = o5o(e, i?.onDismiss);
            break;
          }
          const u = gH_(i?.selectedTier),
            h = i?.planChoices?.find(p => p.value === u);
          c = h ? `Upgrade to ${h.label}` : "Upgrade", a = () => {
            SQh(e, u);
          };
          break;
        }
      case "upgrade":
        {
          a = a5o(e, o.action.value, i?.onDismiss);
          break;
        }
      case "configureSpendLimit":
        {
          l = i?.isConfirmLoading, a = () => {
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
            c5o(e, u.url);
          };
          break;
        }
      case "dashboardAction":
        {
          const u = o.action.value;
          a = () => {
            aEt(e, u, i?.onDismiss);
          };
          break;
        }
      case "reloadWindow":
        {
          a = () => {
            CH_(e);
          };
          break;
        }
      case "clientAction":
        {
          const u = o.action.value,
            h = u.args && Object.keys(u.args).length > 0 ? u.args : void 0;
          a = () => {
            wH_(e, u.commandId, h);
          };
          break;
        }
    }
    a !== void 0 && s.push({
      label: c,
      onClick: a,
      isLoading: l
    });
  }
  return s;
}
function IH_(e, t, n) {
  const i = t?.details?.buttons ?? [],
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
          onClick: () => c5o(e, a)
        };
      }
    case "upgradeChoice":
      {
        const a = e.cursorAuthService.membershipType();
        if (VLe(a)) return {
          label: s,
          onClick: o5o(e, n)
        };
        const c = a === Ji.PRO ? "pro_plus" : a === Ji.PRO_PLUS || a === Ji.ULTRA ? "ultra" : "pro";
        return {
          label: s,
          onClick: () => void SQh(e, c)
        };
      }
    case "upgrade":
      return {
        label: s,
        onClick: a5o(e, o.value, n)
      };
    default:
      return;
  }
}
function xH_(e, t, n) {
  return IH_(e, t, n)?.onClick;
}
function AH_(e) {
  switch (e) {
    case Ji.ULTRA:
    case Ji.UNIFIED_ULTRA:
      return "Ultra";
    case Ji.PRO_PLUS:
      return "Pro+";
    case Ji.PRO:
      return "Pro";
    case Ji.PREMIUM:
      return "Premium";
    case Ji.PLUS:
      return "Plus";
    case Ji.SUPER:
      return "Super";
    default:
      return "Pro";
  }
}
function wQh(e, t) {
  const n = u5o.get(e),
    i = u5o.get(t);
  return n !== void 0 && i !== void 0 && i > n;
}
function RH_(e, t) {
  return (e === Ji.FREE_TRIAL || e === Ji.FREE) && (t === Ji.PRO || t === Ji.ULTRA || t === Ji.PRO_PLUS || VLe(t)) || e === Ji.PRO && (t === Ji.ULTRA || t === Ji.PRO_PLUS) || e === Ji.PRO_PLUS && t === Ji.ULTRA ? !0 : wQh(e, t);
}
function MH_(e, t) {
  return e === Ji.PRO && (t === Ji.ULTRA || t === Ji.PRO_PLUS) || e === Ji.PRO_PLUS && t === Ji.ULTRA ? !0 : wQh(e, t);
}
var CQh,
  TQh,
  EQh,
  IQh,
  xQh,
  qcr,
  l5o,
  u5o,
  G$e = W({
    "composerErrorActions.js"() {
      "use strict";

      I(), fm(), Su(), Nu(), Zp(), tr(), qp(), fz(), ZYt(), CQh = "unifiedSkuWeeklyLimit", TQh = "prepaid_balance_exhausted", EQh = "prepaidWallet", IQh = "Fallback Model Disabled", xQh = "The suggested fallback model is disabled. Choose a different model to continue.", qcr = new WeakSet(), l5o = "Unable to perform this upgrade on this version of Cursor. Please update to the latest version.", u5o = new Map([[Ji.PLUS, 1], [Ji.PREMIUM, 2], [Ji.SUPER, 3], [Ji.UNIFIED_ULTRA, 4]]);
    }
  });
function DH_(e) {
  return e === "update_payment_method" || e === "reauthorize_mandate" ? e : null;
}
function PH_(e) {
  return typeof e != "string" ? null : e.length > 0 ? e : null;
}
function LH_(e) {
  if (e === null || typeof e != "object") return null;
  const t = e.dismissedAtMs;
  return typeof t != "number" || !Number.isFinite(t) ? null : {
    dismissedAtMs: t
  };
}
function NH_(e) {
  return new Date(e).toLocaleDateString(void 0, {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function AQh(e, t = Date.now()) {
  if (!e) return !1;
  const n = new Date(e).getTime();
  return Number.isFinite(n) ? n > t : !1;
}
function OH_(e, t = Date.now()) {
  return e ? e.dismissedAtMs + PQh > t : !1;
}
function FH_(e, t, n = Date.now()) {
  return AQh(e, n) ? !OH_(t, n) : !1;
}
function BH_(e) {
  const t = e.nowMs ?? Date.now();
  return e.paymentRecoveryAction === "reauthorize_mandate" && !e.mandateReauthorizationDismissed ? "mandate_reauthorization" : e.lastPaymentFailed ? e.paymentFailedDismissed ? null : "failed_payment" : FH_(e.pendingCancellationDate, e.pendingCancellationDismissalState, t) ? "pending_cancellation" : null;
}
function UH_(e) {
  return !e.lastPaymentFailed && e.paymentFailedDismissed;
}
function $H_(e) {
  return e.paymentRecoveryAction !== "reauthorize_mandate" && e.mandateReauthorizationDismissed;
}
function HH_(e) {
  return e.pendingCancellationDismissalState === null ? !1 : !AQh(e.pendingCancellationDate, e.nowMs);
}
function WH_(e, t) {
  switch (e) {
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
        subtitle: `Your plan ends on ${t}. Resubscribe to keep using Cursor.`,
        leadingIcon: "info",
        leadingIconColor: "secondary"
      };
    default:
      {
        const n = e;
        throw new Error(`Unexpected billing banner type: ${n}`);
      }
  }
}
var RQh,
  MQh,
  DQh,
  $Un,
  PQh,
  zcr = W({
    "billingStatusBannerShared.js"() {
      "use strict";

      I(), RQh = "cursor.billingBanner.paymentFailedDismissed", MQh = "cursor.billingBanner.mandateReauthorizationDismissed", DQh = "cursor.billingBanner.pendingCancellationDismissed", $Un = "?tab=billing", PQh = 7200 * 60 * 1e3;
    }
  }),
  LQh,
  NQh,
  d5o,
  OQh,
  GH_ = W({
    "xaiCommerceBearerSource.js"() {
      "use strict";

      I(), $u(), LQh = 6e4, NQh = 15e3, d5o = class extends Error {
        constructor(e, t) {
          super(t), this.reason = e, this.name = "XaiCommerceBearerRefusedError";
        }
        get reasonName() {
          return Voo[this.reason] ?? String(this.reason);
        }
      }, OQh = class {
        constructor(e, t, n = () => Date.now()) {
          this.rpc = e, this.purpose = t, this.now = n, this.generation = 0;
        }
        credential() {
          const e = this.current;
          if (e !== void 0 && e.expiresAtMs - this.now() > LQh) return Promise.resolve(e);
          if (this.inflight === void 0) {
            const t = this.mint().finally(() => {
              this.inflight === t && (this.inflight = void 0);
            });
            this.inflight = t;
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
          const e = this.generation,
            t = await this.rpc(),
            n = this.now(),
            i = await t.getXaiCommerceBearerToken({
              purpose: this.purpose
            }, {
              signal: AbortSignal.timeout(NQh)
            });
          switch (i.result.case) {
            case "credential":
              {
                const r = {
                  token: i.result.value.token,
                  edgeBaseUrl: i.result.value.edgeBaseUrl,
                  expiresAtMs: n + i.result.value.expiresInSeconds * 1e3
                };
                return this.generation === e && (this.current = r), r;
              }
            case "refusal":
              throw new d5o(i.result.value.reason, i.result.value.message);
            default:
              throw new Error("GetXaiCommerceBearerToken answered with neither a credential nor a refusal");
          }
        }
      };
    }
  });
function jH_(e) {
  try {
    const t = new URL(e);
    return `${t.protocol}//${t.host}`;
  } catch {
    return "unparsable";
  }
}
function VH_(e) {
  const t = e.unitMicros / 1e6;
  try {
    return new Intl.NumberFormat(void 0, {
      style: "currency",
      currency: e.currencyCode
    }).format(t);
  } catch {
    return `${t.toFixed(2)} ${e.currencyCode}`;
  }
}
function qH_(e) {
  return e === void 0 ? $Qh : Math.min(e * 2, HQh);
}
function zH_(e, t) {
  const n = {
    ...e,
    async topUp(i) {
      const r = await e.topUp(i);
      return t({
        kind: "outcome",
        outcome: r
      }), r;
    }
  };
  if (e.startInlineTopUp !== void 0) {
    const i = e.startInlineTopUp.bind(e);
    n.startInlineTopUp = async r => {
      const s = await i(r);
      return t({
        kind: "handoff",
        amount: r.amount,
        handoff: s
      }), s;
    };
  }
  return n;
}