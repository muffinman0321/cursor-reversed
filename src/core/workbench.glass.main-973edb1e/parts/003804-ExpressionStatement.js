rdu = Ae([F(0, _n), F(1, kr), F(2, _c), F(3, ld), F(4, Mh), F(5, cs), F(6, mr), F(7, $r), F(8, ts), F(9, NE), F(10, ud), F(11, Fy), F(12, uy), F(13, Pr), F(14, QS)], rdu);
function c5x(t) {
  return t.changes.length === 1 && zt.lift(t.changes[0].range).isEmpty() && t.changes[0].text.length === 0;
}
function u5x(t) {
  return !e5x.has(t.uri.scheme);
}
function Vty(t) {
  return t.isTooLargeForTokenization() || t.isTooLargeForSyncing() || t.getValueLength() > yer;
}
function Kty(t) {
  if (!idu.includes(t.uri.scheme)) return !1;
  const e = Yu(t.uri.fsPath).toLowerCase();
  return e.startsWith(".env") || e.endsWith(".env") || e.endsWith(".pem") ? !0 : ["id_rsa", "id_ed25519", "id_ecdsa", "id_dsa", "id_ecdsa_sk", "id_ed25519_sk", "id_rsa_sk", "id_dsa_sk", "id_ecdsa_sk", "id_ed25519_sk", "known_hosts", "password", "passphrase", "secret", "key", "token", "credentials", "private_key", "public_key"].some(i => e === i || e.endsWith("." + i) || e === i + ".txt");
}
Cn(Uae, rdu, 1), Ss(), E(), ss(), Sn(), Ss(), ba(), v_(), vs(), Ja(), D1(), mrs(), lf(), kc(), Vi(), Gu();
var sdu = class cbu extends ln {
  constructor() {
    super({
      id: cbu.ID,
      title: {
        value: cbu.LABEL,
        original: "Accept Cursor Tab Suggestion"
      },
      icon: Xa("accept-cpp-suggestion", yt.check, "Accept Cursor Tab Suggestion"),
      menu: {
        id: V8n.TitleMenu,
        order: 1
      }
    });
  }
  async run(e) {
    const n = e.get(p$),
      i = n.peekViewSuggestion.value;
    (await n.acceptFullSuggestion(void 0, i ? Jc(i) : void 0)).type, HB.NotAccepted, n.setPeekViewSuggestion(void 0);
  }
};
sdu.ID = "editor.action.acceptCppSuggestion", sdu.LABEL = "Accept Cursor Tab Suggestion";
var d5x = sdu;
Ht(d5x);
function Yty(t) {
  const e = t.get(Xu),
    n = e.getActiveCodeEditor() || e.getFocusedCodeEditor();
  return n && f8e.get(n) || void 0;
}
function h5x(t) {
  return Yty(t)?.cppPeekView;
}
var odu = class ubu extends ln {
  constructor() {
    super({
      id: ubu.ID,
      title: {
        value: ubu.LABEL,
        original: "Configure Cursor Tab Diff Peek View"
      }
    });
  }
  async run(e, n) {
    const i = h5x(e);
    i && i.diffEditor?.updateOptions(n);
  }
};
odu.ID = "editor.action.configureCppDiffPeekView", odu.LABEL = "Configure Cursor Tab Diff Peek View";
var p5x = odu;
Ht(p5x);
var adu = class dbu extends ln {
  constructor() {
    super({
      id: dbu.ID,
      title: {
        value: dbu.LABEL,
        original: "Set Cursor Tab Diff Peek View"
      }
    });
  }
  async run(e, n) {
    const i = Yty(e);
    i && (i.cppPeekView = n);
  }
};
adu.ID = "editor.action.setCppDiffPeekView", adu.LABEL = "Set Cursor Tab Diff Peek View";
var m5x = adu;
Ht(m5x);
var Xty = class hbu extends ln {
  constructor() {
    super({
      id: lEd,
      title: {
        value: hbu.LABEL,
        original: hbu.LABEL
      },
      f1: !0
    });
  }
  async run(e, ...n) {
    e.get(ia).setApplicationUserPersistentStorage("cppEnabled", !0);
  }
};
Xty.LABEL = "Enable Cursor Tab";
var f5x = Xty;
Ht(f5x);
var Qty = class pbu extends ln {
  constructor() {
    super({
      id: "editor.cpp.disableenabled",
      title: {
        value: pbu.LABEL,
        original: pbu.LABEL
      },
      f1: !0
    });
  }
  async run(e, ...n) {
    e.get(ia).setApplicationUserPersistentStorage("cppEnabled", !1);
  }
};
Qty.LABEL = "Disable Cursor Tab";
var g5x = Qty;
Ht(g5x);
var Ser = 1e3 * 60,
  Zty = Ser * 60,
  Jty = [{
    label: "1 minute",
    durationMs: Ser
  }, {
    label: "5 minutes",
    durationMs: Ser * 5
  }, {
    label: "15 minutes",
    durationMs: Ser * 15
  }, {
    label: "30 minutes",
    durationMs: Ser * 30
  }, {
    label: "1 hour",
    durationMs: Zty
  }, {
    label: "3 hours",
    durationMs: Zty * 4
  }],
  eny = class mbu extends ln {
    constructor() {
      super({
        id: "editor.cpp.snooze",
        title: {
          value: mbu.LABEL,
          original: mbu.LABEL
        },
        precondition: ft.and(Guu.negate(), Ety),
        f1: !0
      });
    }
    async run(e, ...n) {
      const i = e.get(ia),
        r = e.get(Pl),
        s = e.get(p$);
      if (!i.applicationUserPersistentStorage.cppEnabled) return;
      const a = r.createQuickPick();
      a.items = Jty.map(l => ({
        label: l.label,
        description: `Snooze for ${l.label}`
      })), a.placeholder = "Select Cursor Tab snooze duration", a.onDidAccept(async () => {
        const l = a.selectedItems[0];
        if (l) {
          const c = Jty.find(u => u.label === l.label);
          s.snoozeCpp(c.durationMs);
        }
        a.hide();
      }), a.show();
    }
  };
eny.LABEL = "Snooze Cursor Tab";
var v5x = eny,
  tny = class fbu extends ln {
    constructor() {
      super({
        id: "editor.cpp.unsnooze",
        title: {
          value: fbu.LABEL,
          original: fbu.LABEL
        },
        f1: !0,
        precondition: Guu
      });
    }
    async run(e) {
      e.get(p$).unsnoozeCpp();
    }
  };
tny.LABEL = "Unsnooze Cursor Tab";
var _5x = tny;
Ht(v5x), Ht(_5x);
var nny = class gbu extends ln {
  constructor() {
    super({
      id: "editor.cpp.toggle",
      title: {
        value: gbu.LABEL,
        original: gbu.LABEL
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(ia),
      i = n.applicationUserPersistentStorage.cppEnabled;
    n.setApplicationUserPersistentStorage("cppEnabled", !i);
  }
};
nny.LABEL = "Toggle Cursor Tab";
var b5x = nny;
Ht(b5x);
var ldu = class Uoo extends ln {
  constructor() {
    super({
      id: Uoo.ID,
      title: {
        value: Uoo.LABEL,
        original: Uoo.LABEL
      },
      f1: !1
    });
  }
  async run(e) {
    e.get(oc).open(st.parse("https://cursor.com/pricing"));
  }
};
ldu.ID = "editor.cpp.openPro", ldu.LABEL = "Open Cursor Tab Pro Pricing";
var y5x = ldu;
Ht(y5x), E(), _z(), Ve(), lf(), Ep(), ss(), Un(), kt(), Ja(), Xzt(), JFe(), E(), JFe(), kt(), Un(), cqt(), Ss(), hu();
var S5x = 5,
  k5x = 50,
  w5x = 5e3,
  iny = Qn("quickActionListenerService"),
  cdu = class {
    constructor(t, e) {
      this.cppEventLoggerService = t, this.telemService = e, this.actionMapByEditorId = new Mv(k5x);
    }
    maybeReportNewActions(t, e) {
      const n = t.getModel();
      if (!n) return;
      const i = n.id;
      if (this.telemService.isModelTooBigFullCheck(n)) return;
      const r = `${t.getId()}|${i}`,
        s = this.actionMapByEditorId.get(r) ?? [],
        o = e.filter(a => JSON.stringify(a).length < w5x).slice(0, S5x);
      if (!(s.length === 0 && o.length === 0)) {
        if (s.length === o.length && s.every(l => o.some(c => C5x(l, c)))) return;
        this.actionMapByEditorId.set(r, o);
        const a = o.map(rny);
        this.cppEventLoggerService.recordQuickActionsChange({
          actions: a,
          model: n,
          modelVersion: n.getVersionId()
        });
      }
    }
    registerQuickActionListener(t) {
      const e = dfe.get(t),
        n = oX.get(t),
        i = [];
      return e && (i.push(e.onDidChangeCodeActions(r => {
        const s = r.validActions.filter(o => o.action.isAI !== !0 && o.action.kind === "quickfix").map(o => o.action).slice(0, 5);
        this.maybeReportNewActions(t, s);
      })), i.push(e.onDidApplyCodeAction(r => {
        r.action.isAI !== !0 && r.action.kind === "quickfix" && this.reportFiredAction(t, r.action);
      }))), n && i.push(n.onFireCommand(r => {
        this.reportFiredCommand(t, r);
      })), {
        dispose: () => {
          i.forEach(r => r.dispose());
        }
      };
    }
    reportFiredAction(t, e) {
      const n = t.getModel();
      n && (this.telemService.isModelTooBigFullCheck(n) || this.cppEventLoggerService.recordQuickActionFired({
        model: n,
        modelVersion: n.getVersionId(),
        action: rny(e)
      }));
    }
    reportFiredCommand(t, e) {
      const n = t.getModel();
      n && this.cppEventLoggerService.recordQuickActionFired({
        model: n,
        modelVersion: n.getVersionId(),
        command: sny(e)
      });
    }
  };
cdu = Ae([F(0, kbe), F(1, Uae)], cdu), Cn(iny, cdu, 1);
function C5x(t, e) {
  return t.command?.id === e.command?.id && t.title === e.title && t.isPreferred === e.isPreferred ? t.command && e.command ? T5x(t.command, e.command) : !0 : !1;
}
function T5x(t, e) {
  return t.id === e.id && t.title === e.title && t.arguments?.length === e.arguments?.length ? t.arguments && e.arguments ? t.arguments.every((i, r) => i === e.arguments?.[r]) : !(t.arguments || e.arguments) : !1;
}
function rny(t) {
  const e = t.edit?.edits,
    n = [];
  return e && e.map(i => {
    "textEdit" in i && n.push({
      text: i.textEdit.text,
      range: i.textEdit.range
    });
  }), {
    title: t.title,
    edits: n,
    isPreferred: t.isPreferred,
    command: t.command ? sny(t.command) : void 0
  };
}
function sny(t) {
  return {
    title: t.title,
    id: t.id,
    arguments: t.arguments ?? []
  };
}
Ss(), Nd(), Gpe(), jc();
function ony(t) {
  if (t === void 0) return xve.UNSPECIFIED;
  let e = xve.UNSPECIFIED;
  switch (t) {
    case "apply":
      e = xve.APPLY;
      break;
    case "composer":
      e = xve.COMPOSER;
      break;
    case "codeInterpreter":
      e = xve.CODE_INTERPRETER;
      break;
    case "task":
      e = xve.TASK;
      break;
    case "interpreterExecution":
      e = xve.INTERPRETER_EXECUTION;
      break;
    case "chat":
      e = xve.CHAT;
      break;
    case "cmdk":
      e = xve.CMDK;
      break;
    case "bugbot":
      e = xve.BUGBOT;
      break;
  }
  return e;
}
var any = Qn("telemStartupService"),
  udu = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c) {
      super(), this.codeEditorService = t, this.cppEventLogger = e, this.linterListenerService = n, this.quickActionListenerService = i, this.telemService = r, this.modelService = s, this.reactiveStorageService = o, this.editorGroupsService = a, this.repositoryService = l, this.aiService = c;
    }
    async onStartup() {
      try {
        await this.telemService.onStartupChangeWatcher();
        for (let i of this.codeEditorService.listCodeEditors()) this._register(this.registerEditorListenersToEditor(i));
        const t = this.editorGroupsService.getGroups(1).map(i => i.editors.map(r => r.resource).filter(r => r !== void 0)).flat();
        this._register(this.codeEditorService.onCodeEditorAdd(i => {
          const r = i.getModel();
          r && this.cppEventLogger.recordModelOpenedEvent(r);
          const s = new Pt();
          s.add(this.registerEditorListenersToEditor(i)), s.add(i.onDidDispose(() => {
            s.dispose(), this._store.delete(s);
          })), this._register(s);
        })), this._register(this.codeEditorService.onCodeEditorRemove(i => {
          this.cppEventLogger.recordEditorCloseEvent(i.getId());
        })), this._register(this.linterListenerService.registerLinterListener());
        let e = this.aiService.inprogressAIGenerations.value;
        this._register(this.aiService.inprogressAIGenerations.event(() => {
          const i = this.aiService.inprogressAIGenerations.value,
            r = e,
            s = r.filter(a => !i.find(l => l.generationUUID === a.generationUUID)),
            o = i.filter(a => !r.find(l => l.generationUUID === a.generationUUID));
          s.forEach(a => {
            if (a.metadata.type === "chat") this.cppEventLogger.recordChatEvent({
              requestId: a.generationUUID,
              eventType: {
                case: "endOfAnyGeneration",
                value: {}
              }
            }), this.cppEventLogger.recordAiEvent(a.generationUUID, fvn.END, xve.CHAT);else if (a.metadata.type === "cmdk") this.cppEventLogger.recordCppSessionEvent({
              case: "cmdKEndEvent",
              requestId: a.generationUUID
            }), this.cppEventLogger.recordAiEvent(a.generationUUID, fvn.END, xve.CMDK);else {
              const l = ony(a.metadata.type);
              this.cppEventLogger.recordAiEvent(a.generationUUID, fvn.END, l);
            }
          }), o.forEach(a => {
            this.cppEventLogger.recordAiEvent(a.generationUUID, fvn.START, ony(a.metadata.type));
          }), e = i;
        }));
        let n;
        this._register(this.repositoryService.onDidChangeIndexingStatus(async i => {
          const r = i?.globalStatus ?? (await this.repositoryService.indexingProvider?.getGlobalStatus());
          if (r === void 0 || r.case === n) return;
          n = r.case;
          const s = await this.repositoryService.getNewRepoInfo();
          s !== void 0 && this.recordRepoEvent(s, r.case);
        }));
      } catch (t) {
        console.error("Cpp: error", t);
      }
    }
    recordRepoEvent(t, e) {
      const n = {
        error: HAe.ERROR,
        "indexing-init-from-similar-codebase": HAe.INDEXING_INIT_FROM_SIMILAR_CODEBASE,
        "indexing-setup": HAe.INDEXING_SETUP,
        indexing: HAe.INDEXING,
        loading: HAe.LOADING,
        "not-auto-indexing": HAe.NOT_AUTO_INDEXING,
        "not-indexed": HAe.NOT_INDEXED,
        paused: HAe.PAUSED,
        synced: HAe.SYNCED
      };
      this.telemService.recordCppSessionEvent({
        case: "repoEvent",
        event: {
          repoOwner: t.repoOwner,
          repoName: t.repoName,
          eventType: n[e] ?? HAe.UNSPECIFIED
        }
      });
    }
    registerEditorListenersToEditor(t) {
      const e = [];
      return e.push(this.quickActionListenerService.registerQuickActionListener(t)), e.push(t.onDidScrollChange(Cnl(() => {
        const n = t.getModel();
        n && !this.telemService.isModelTooBigFullCheck(n) && this.cppEventLogger.recordScrollEvent(n, t.getVisibleRanges(), t.getId());
      }, 2e3))), e.push(t.onDidChangeCursorPosition(n => {
        const i = t.getModel();
        i && !this.telemService.isModelTooBigFullCheck(i) && this.cppEventLogger.recordDebouncedCursorPosition(i, n.position);
      })), e.push(t.onDidFocusEditorText(n => {
        const i = t.getModel();
        if (i && !this.telemService.isModelTooBigFullCheck(i)) {
          const r = t.getVisibleRanges();
          this.cppEventLogger.recordChangedEditor(i, t.getPosition() ?? void 0, r, t.getId());
        }
      })), e.push(t.onDidChangeModel(n => {
        const i = n.newModelUrl;
        if (!i || n.newModelUrl === n.oldModelUrl) return;
        const r = this.modelService.getModel(i);
        r && r && !this.telemService.isModelTooBigFullCheck(r) && this.cppEventLogger.recordChangedEditor(r, t.getPosition() ?? void 0, t.getVisibleRanges(), t.getId());
      })), {
        dispose: () => {
          for (const n of e) n.dispose();
        }
      };
    }
  };
udu = Ae([F(0, Xu), F(1, kbe), F(2, _ty), F(3, iny), F(4, Uae), F(5, ld), F(6, ia), F(7, wa), F(8, bie), F(9, Ql)], udu), Cn(any, udu, 1);
var E5x = class wgy extends ln {
  constructor() {
    super({
      id: wgy.ID,
      title: {
        value: "Flush all telem logs",
        original: "Flush all telem logs"
      },
      f1: !0
    });
  }
  async run(e) {
    const n = e.get(Uae),
      i = e.get(kbe);
    await n.flushAll(), await i.forceFlushExtHostEventLogger(), console.log("[CPP TELEM - Session ID]", n.getCurrentSessionId());
  }
};
E5x.ID = "workbench.action.cpplogs.flushAllTelem";
var wio = class extends at {
  constructor(t, e) {
    super(), this.cppService = t, this.telemStartupService = e, this.telemStartupService.onStartup();
  }
};
wio = Ae([F(0, p$), F(1, any)], wio), Ui.as(gf.Workbench).registerWorkbenchContribution(wio, 3, {
  disableInGlass: !0
}), E(), Ve(), Xn(), Xi(), Zw(), g_(), sa(), Wde(), ao(), bs(), id(), kTt(), bd(), GFi(), MO(), K9i(), fdt(), _J();
var I5x = 15,
  x5x = "Idle extension host killer",
  NWn = class extends at {
    constructor(t, e, n, i, r, s, o, a, l, c, u, d) {
      super(), this.userActivityService = t, this.metricsService = e, this.experimentService = n, this.extensionService = i, this.cursorExtensionIsolationService = r, this.hostService = s, this.nativeHostService = o, this.logService = a, this.aiGenerationRegistryService = l, this.backgroundWorkService = c, this.environmentService = d, this.idleCount = 0, this.consecutiveIdleMinutes = 0, this.tickCount = 0, this.timer = this._register(new JE()), this.extensionHostsKilledForIdle = !1, this.restartRequestedWhileStopping = !1, this.devCompletionHandoffStop = this._register(new ei()), this.environmentService.remoteAuthority !== void 0 && this.logService.info("[IdleTimeContribution] Idle extension host killer disabled: workspace has a remote authority."), this._register(this.userActivityService.onDidChangeIsActive(h => {
        h && (this.consecutiveIdleMinutes = 0, this.restartExtensionHostsKilledForIdle("activity").catch(p => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after activity returned.", p)));
      })), this._register(this.hostService.onDidChangeFocus(h => {
        h && (this.consecutiveIdleMinutes = 0, this.restartExtensionHostsKilledForIdle("focus").catch(p => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after focus returned.", p)));
      })), this._register(this.aiGenerationRegistryService.inprogressAIGenerations.event(() => this.onAgentWorkChanged())), this._register(this.backgroundWorkService.backgroundWorkItems.event(() => this.onAgentWorkChanged())), this._register(this.backgroundWorkService.unsettledCompletionCount.event(() => this.onAgentWorkChanged())), this._register(vC.onDidChange(() => this.onAgentWorkChanged())), this._register(u.register("forceIdleHostStopNow", () => this.forceIdleExtensionHostStopForDev())), this._register(u.register("armIdleHostStopAtNextCompletion", () => (this.devCompletionHandoffStop.value = this.backgroundWorkService.onDidEnqueueCompletion(() => {
        this.devCompletionHandoffStop.clear(), this.forceIdleExtensionHostStopForDev().then(h => {
          this.logService.info(`[IdleTimeContribution] Dev completion-handoff idle stop outcome: ${h}.`);
        });
      }), {
        armed: !0,
        unsettledCompletionCount: this.backgroundWorkService.unsettledCompletionCount.value
      }))), this.timer.cancelAndSet(() => {
        this.onTick().catch(h => this.logService.error("[IdleTimeContribution] Failed to process idle tick.", h));
      }, 6e4);
    }
    async onTick() {
      await this.retryRestartExtensionHostsKilledForIdle(), this.userActivityService.isActive ? this.consecutiveIdleMinutes = 0 : (this.idleCount++, this.consecutiveIdleMinutes++, await this.maybeStopExtensionHostsForIdle()), ++this.tickCount === I5x && (this.metricsService.report("client.idleMinutes.last15m", this.idleCount), this.idleCount = 0, this.tickCount = 0);
    }
    async retryRestartExtensionHostsKilledForIdle() {
      !this.extensionHostsKilledForIdle || !this.userActivityService.isActive && !this.hostService.hasFocus || (await this.restartExtensionHostsKilledForIdle(this.userActivityService.isActive ? "activity" : "focus"));
    }
    async maybeStopExtensionHostsForIdle() {
      if (this.environmentService.remoteAuthority !== void 0 || this.extensionHostsKilledForIdle || this.stopExtensionHostsForIdleInFlight || this.hostService.hasFocus) return;
      const t = this.experimentService.getDynamicConfig("idle_extension_host_killer_config", {
          disableExposureLog: !1
        }),
        e = t.idleMinutesToKillExtensionHost ?? 0,
        n = t.freeMemoryPercentageToKillExtensionHost ?? 0;
      if (e <= 0 || n <= 0 || this.consecutiveIdleMinutes < e) return;
      const i = await this.getFreeMemoryPercentage();
      if (i === void 0 || i > n) return;
      const r = this.describeActiveAgentWork();
      if (r) {
        this.logService.info(`[IdleTimeContribution] Skipping idle extension host stop after ${this.consecutiveIdleMinutes} idle minutes because ${r}.`);
        return;
      }
      const s = t.killUserExtensionHost ?? !1,
        o = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled() && !s,
        a = this.consecutiveIdleMinutes,
        l = this.hostService.hasFocus;
      let c = !1;
      this.stopExtensionHostsForIdleInFlight = this.stopExtensionHostsForIdle(e, a, l, i, n, o).then(u => {
        c = u;
      });
      try {
        await this.stopExtensionHostsForIdleInFlight;
      } finally {
        c || (this.restartRequestedWhileStopping = !1), this.stopExtensionHostsForIdleInFlight = void 0;
      }
    }
    describeActiveAgentWork() {
      const t = this.aiGenerationRegistryService.inprogressAIGenerations.value.length;
      if (t > 0) return `${t} AI generation(s) are in progress`;
      if (n5v(this.backgroundWorkService)) return "an agent is waiting on a background task";
      const e = this.backgroundWorkService.unsettledCompletionCount.value;
      if (e > 0) return `${e} background completion delivery(s) are unsettled`;
      if (vC.enrolled) return "this machine is enrolled as a Remote Control target";
    }
    onAgentWorkChanged() {
      !this.extensionHostsKilledForIdle && !this.stopExtensionHostsForIdleInFlight || this.describeActiveAgentWork() && this.restartExtensionHostsKilledForIdle("agent").catch(t => this.logService.error("[IdleTimeContribution] Failed to restart extension hosts after agent work resumed.", t));
    }
    async getFreeMemoryPercentage() {
      try {
        const {
          freemem: t,
          totalmem: e
        } = await this.nativeHostService.getOSStatistics();
        return e <= 0 ? void 0 : t / e * 100;
      } catch (t) {
        this.logService.warn("[IdleTimeContribution] Failed to read OS memory statistics.", t);
        return;
      }
    }
    async stopExtensionHostsForIdle(t, e, n, i, r, s) {
      const o = this.describeActiveAgentWork();
      return o ? (this.logService.info(`[IdleTimeContribution] Skipping idle extension host stop at the hard-stop boundary because ${o}.`), !1) : (this.logService.info(`[IdleTimeContribution] Hard stopping ${s ? "cursor builtin" : "local"} extension hosts after ${e} idle minutes (threshold=${t}, freeMemory=${i.toFixed(1)}%, freeMemoryThreshold=${r}%).`), await this.extensionService.hardStopLocalExtensionHosts(x5x, {
        cursorBuiltinHostsOnly: s
      }), this.extensionHostsKilledForIdle = !0, f8(a => {
        a.setFingerprint(["extension-host-idle-kill"]), a.setTag("error_type", "extension-host-idle-kill"), a.setTag("idle_minutes", e.toString()), a.setTag("threshold_minutes", t.toString()), a.setTag("had_window_focus", n.toString()), a.setTag("cursor_builtin_hosts_only", s.toString()), a.setTag("free_memory_percentage", i.toFixed(1)), a.setTag("free_memory_threshold_percentage", r.toString()), a.setContext("extensionHostIdleKill", {
          idleMinutes: e,
          thresholdMinutes: t,
          hadWindowFocus: n,
          cursorBuiltinHostsOnly: s,
          freeMemoryPercentage: i,
          freeMemoryThresholdPercentage: r
        }), M3(new Error(`Hard stopped local extension hosts after ${e} idle minutes.`));
      }), (this.restartRequestedWhileStopping || this.userActivityService.isActive) && (this.restartRequestedWhileStopping = !1, await this.restartExtensionHostsKilledForIdle("activity")), !0);
    }
    async forceIdleExtensionHostStopForDev() {
      if (this.extensionHostsKilledForIdle || this.stopExtensionHostsForIdleInFlight) return "busy";
      const t = this.cursorExtensionIsolationService.getCursorExtensionsIsolationEnabled();
      let e = !1;
      this.stopExtensionHostsForIdleInFlight = this.stopExtensionHostsForIdle(0, this.consecutiveIdleMinutes, this.hostService.hasFocus, 0, 100, t).then(n => {
        e = n;
      });
      try {
        return await this.stopExtensionHostsForIdleInFlight, e ? "stopped" : "protected";
      } finally {
        e || (this.restartRequestedWhileStopping = !1), this.stopExtensionHostsForIdleInFlight = void 0;
      }
    }
    async restartExtensionHostsKilledForIdle(t) {
      if (!this.extensionHostsKilledForIdle) {
        this.stopExtensionHostsForIdleInFlight && (this.restartRequestedWhileStopping = !0);
        return;
      }
      if (this.restartExtensionHostsInFlight) {
        await this.restartExtensionHostsInFlight;
        return;
      }
      this.restartExtensionHostsInFlight = (async () => {
        this.logService.info(`[IdleTimeContribution] Restarting extension hosts after idle stop due to ${t}.`), await this.extensionService.startMissingLocalExtensionHosts(), this.extensionHostsKilledForIdle = !1;
      })();
      try {
        await this.restartExtensionHostsInFlight;
      } finally {
        this.restartExtensionHostsInFlight = void 0;
      }
    }
  };
NWn.ID = "workbench.contrib.idleTime", NWn = Ae([F(0, gUn), F(1, SY), F(2, Pr), F(3, nd), F(4, hat), F(5, Ec), F(6, Ah), F(7, Ni), F(8, jOn), F(9, WD), F(10, KB), F(11, cs)], NWn), Wo(NWn.ID, NWn, Ho.Eventually, {
  disableInGlass: !0
}), E(), Xn(), mp(), Ve(), Xi(), fdt(), MO(), GFi(), rp(), bs(), bd(), If(), Wpe();