J5a = re([C(0, wt), C(1, ei), C(2, Ko), C(3, yc), C(4, yp), C(5, nr), C(6, hn), C(7, pi), C(8, Xs), C(9, iP), C(10, Mc), C(11, KS), C(12, Af), C(13, zr), C(14, f0)], J5a);
function Uow(e) {
  return e.changes.length === 1 && _t.lift(e.changes[0].range).isEmpty() && e.changes[0].text.length === 0;
}
function $ow(e) {
  return !Row.has(e.uri.scheme);
}
function ujm(e) {
  return e.isTooLargeForTokenization() || e.isTooLargeForSyncing() || e.getValueLength() > Vti;
}
function djm(e) {
  if (!Q5a.includes(e.uri.scheme)) return !1;
  const t = du(e.uri.fsPath).toLowerCase();
  return t.startsWith(".env") || t.endsWith(".env") || t.endsWith(".pem") ? !0 : ["id_rsa", "id_ed25519", "id_ecdsa", "id_dsa", "id_ecdsa_sk", "id_ed25519_sk", "id_rsa_sk", "id_dsa_sk", "id_ecdsa_sk", "id_ed25519_sk", "known_hosts", "password", "passphrase", "secret", "key", "token", "credentials", "private_key", "public_key"].some(i => t === i || t.endsWith("." + i) || t === i + ".txt");
}
un(lZ, J5a, 1), ea(), I(), ni(), Qt(), ea(), xo(), hh(), Si(), Na(), zy(), nZi(), kd(), lo(), dn(), tc();
var e9a = class W7a extends vt {
  constructor() {
    super({
      id: W7a.ID,
      title: {
        value: W7a.LABEL,
        original: "Accept Cursor Tab Suggestion"
      },
      icon: Fi("accept-cpp-suggestion", Oe.check, "Accept Cursor Tab Suggestion"),
      menu: {
        id: BQt.TitleMenu,
        order: 1
      }
    });
  }
  async run(t) {
    const n = t.get(D2),
      i = n.peekViewSuggestion.value;
    (await n.acceptFullSuggestion(void 0, i ? xl(i) : void 0)).type, CF.NotAccepted, n.setPeekViewSuggestion(void 0);
  }
};
e9a.ID = "editor.action.acceptCppSuggestion", e9a.LABEL = "Accept Cursor Tab Suggestion";
var How = e9a;
Ye(How);
function hjm(e) {
  const t = e.get(ic),
    n = t.getActiveCodeEditor() || t.getFocusedCodeEditor();
  return n && mIe.get(n) || void 0;
}
function Wow(e) {
  return hjm(e)?.cppPeekView;
}
var t9a = class G7a extends vt {
  constructor() {
    super({
      id: G7a.ID,
      title: {
        value: G7a.LABEL,
        original: "Configure Cursor Tab Diff Peek View"
      }
    });
  }
  async run(t, n) {
    const i = Wow(t);
    i && i.diffEditor?.updateOptions(n);
  }
};
t9a.ID = "editor.action.configureCppDiffPeekView", t9a.LABEL = "Configure Cursor Tab Diff Peek View";
var Gow = t9a;
Ye(Gow);
var n9a = class j7a extends vt {
  constructor() {
    super({
      id: j7a.ID,
      title: {
        value: j7a.LABEL,
        original: "Set Cursor Tab Diff Peek View"
      }
    });
  }
  async run(t, n) {
    const i = hjm(t);
    i && (i.cppPeekView = n);
  }
};
n9a.ID = "editor.action.setCppDiffPeekView", n9a.LABEL = "Set Cursor Tab Diff Peek View";
var jow = n9a;
Ye(jow);
var pjm = class V7a extends vt {
  constructor() {
    super({
      id: j8c,
      title: {
        value: V7a.LABEL,
        original: V7a.LABEL
      },
      f1: !0
    });
  }
  async run(t, ...n) {
    t.get(Co).setApplicationUserPersistentStorage("cppEnabled", !0);
  }
};
pjm.LABEL = "Enable Cursor Tab";
var Vow = pjm;
Ye(Vow);
var mjm = class q7a extends vt {
  constructor() {
    super({
      id: "editor.cpp.disableenabled",
      title: {
        value: q7a.LABEL,
        original: q7a.LABEL
      },
      f1: !0
    });
  }
  async run(t, ...n) {
    t.get(Co).setApplicationUserPersistentStorage("cppEnabled", !1);
  }
};
mjm.LABEL = "Disable Cursor Tab";
var qow = mjm;
Ye(qow);
var qti = 1e3 * 60,
  gjm = qti * 60,
  fjm = [{
    label: "1 minute",
    durationMs: qti
  }, {
    label: "5 minutes",
    durationMs: qti * 5
  }, {
    label: "15 minutes",
    durationMs: qti * 15
  }, {
    label: "30 minutes",
    durationMs: qti * 30
  }, {
    label: "1 hour",
    durationMs: gjm
  }, {
    label: "3 hours",
    durationMs: gjm * 4
  }],
  vjm = class z7a extends vt {
    constructor() {
      super({
        id: "editor.cpp.snooze",
        title: {
          value: z7a.LABEL,
          original: z7a.LABEL
        },
        precondition: he.and(U5a.negate(), HGm),
        f1: !0
      });
    }
    async run(t, ...n) {
      const i = t.get(Co),
        r = t.get(Vs),
        s = t.get(D2);
      if (!i.applicationUserPersistentStorage.cppEnabled) return;
      const a = r.createQuickPick();
      a.items = fjm.map(c => ({
        label: c.label,
        description: `Snooze for ${c.label}`
      })), a.placeholder = "Select Cursor Tab snooze duration", a.onDidAccept(async () => {
        const c = a.selectedItems[0];
        if (c) {
          const l = fjm.find(u => u.label === c.label);
          s.snoozeCpp(l.durationMs);
        }
        a.hide();
      }), a.show();
    }
  };
vjm.LABEL = "Snooze Cursor Tab";
var zow = vjm,
  _jm = class K7a extends vt {
    constructor() {
      super({
        id: "editor.cpp.unsnooze",
        title: {
          value: K7a.LABEL,
          original: K7a.LABEL
        },
        f1: !0,
        precondition: U5a
      });
    }
    async run(t) {
      t.get(D2).unsnoozeCpp();
    }
  };
_jm.LABEL = "Unsnooze Cursor Tab";
var Kow = _jm;
Ye(zow), Ye(Kow);
var bjm = class Y7a extends vt {
  constructor() {
    super({
      id: "editor.cpp.toggle",
      title: {
        value: Y7a.LABEL,
        original: Y7a.LABEL
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(Co),
      i = n.applicationUserPersistentStorage.cppEnabled;
    n.setApplicationUserPersistentStorage("cppEnabled", !i);
  }
};
bjm.LABEL = "Toggle Cursor Tab";
var Yow = bjm;
Ye(Yow);
var i9a = class YLr extends vt {
  constructor() {
    super({
      id: YLr.ID,
      title: {
        value: YLr.LABEL,
        original: YLr.LABEL
      },
      f1: !1
    });
  }
  async run(t) {
    t.get(zs).open(Ae.parse("https://cursor.com/pricing"));
  }
};
i9a.ID = "editor.cpp.openPro", i9a.LABEL = "Open Cursor Tab Pro Pricing";
var Xow = i9a;
Ye(Xow), I(), J$(), we(), kd(), Gl(), ni(), Mn(), nt(), Na(), w0t(), OTe(), I(), OTe(), nt(), Mn(), ea(), lc();
var Zow = 5,
  Qow = 50,
  Jow = 5e3,
  yjm = vn("quickActionListenerService"),
  r9a = class {
    constructor(e, t) {
      this.cppEventLoggerService = e, this.telemService = t, this.actionMapByEditorId = new ug(Qow);
    }
    maybeReportNewActions(e, t) {
      const n = e.getModel();
      if (!n) return;
      const i = n.id;
      if (this.telemService.isModelTooBigFullCheck(n)) return;
      const r = `${e.getId()}|${i}`,
        s = this.actionMapByEditorId.get(r) ?? [],
        o = t.filter(a => JSON.stringify(a).length < Jow).slice(0, Zow);
      if (!(s.length === 0 && o.length === 0)) {
        if (s.length === o.length && s.every(c => o.some(l => eaw(c, l)))) return;
        this.actionMapByEditorId.set(r, o);
        const a = o.map(Sjm);
        this.cppEventLoggerService.recordQuickActionsChange({
          actions: a,
          model: n,
          modelVersion: n.getVersionId()
        });
      }
    }
    registerQuickActionListener(e) {
      const t = J8.get(e),
        n = pP.get(e),
        i = [];
      return t && (i.push(t.onDidChangeCodeActions(r => {
        const s = r.validActions.filter(o => o.action.isAI !== !0 && o.action.kind === "quickfix").map(o => o.action).slice(0, 5);
        this.maybeReportNewActions(e, s);
      })), i.push(t.onDidApplyCodeAction(r => {
        r.action.isAI !== !0 && r.action.kind === "quickfix" && this.reportFiredAction(e, r.action);
      }))), n && i.push(n.onFireCommand(r => {
        this.reportFiredCommand(e, r);
      })), {
        dispose: () => {
          i.forEach(r => r.dispose());
        }
      };
    }
    reportFiredAction(e, t) {
      const n = e.getModel();
      n && (this.telemService.isModelTooBigFullCheck(n) || this.cppEventLoggerService.recordQuickActionFired({
        model: n,
        modelVersion: n.getVersionId(),
        action: Sjm(t)
      }));
    }
    reportFiredCommand(e, t) {
      const n = e.getModel();
      n && this.cppEventLoggerService.recordQuickActionFired({
        model: n,
        modelVersion: n.getVersionId(),
        command: kjm(t)
      });
    }
  };
r9a = re([C(0, Uoe), C(1, lZ)], r9a), un(yjm, r9a, 1);
function eaw(e, t) {
  return e.command?.id === t.command?.id && e.title === t.title && e.isPreferred === t.isPreferred ? e.command && t.command ? taw(e.command, t.command) : !0 : !1;
}
function taw(e, t) {
  return e.id === t.id && e.title === t.title && e.arguments?.length === t.arguments?.length ? e.arguments && t.arguments ? e.arguments.every((i, r) => i === t.arguments?.[r]) : !(e.arguments || t.arguments) : !1;
}
function Sjm(e) {
  const t = e.edit?.edits,
    n = [];
  return t && t.map(i => {
    "textEdit" in i && n.push({
      text: i.textEdit.text,
      range: i.textEdit.range
    });
  }), {
    title: e.title,
    edits: n,
    isPreferred: e.isPreferred,
    command: e.command ? kjm(e.command) : void 0
  };
}
function kjm(e) {
  return {
    title: e.title,
    id: e.id,
    arguments: e.arguments ?? []
  };
}
ea(), Gc(), sz(), eh();
function wjm(e) {
  if (e === void 0) return Aoe.UNSPECIFIED;
  let t = Aoe.UNSPECIFIED;
  switch (e) {
    case "apply":
      t = Aoe.APPLY;
      break;
    case "composer":
      t = Aoe.COMPOSER;
      break;
    case "codeInterpreter":
      t = Aoe.CODE_INTERPRETER;
      break;
    case "task":
      t = Aoe.TASK;
      break;
    case "interpreterExecution":
      t = Aoe.INTERPRETER_EXECUTION;
      break;
    case "chat":
      t = Aoe.CHAT;
      break;
    case "cmdk":
      t = Aoe.CMDK;
      break;
    case "bugbot":
      t = Aoe.BUGBOT;
      break;
  }
  return t;
}
var Cjm = vn("telemStartupService"),
  s9a = class extends Ee {
    constructor(e, t, n, i, r, s, o, a, c, l) {
      super(), this.codeEditorService = e, this.cppEventLogger = t, this.linterListenerService = n, this.quickActionListenerService = i, this.telemService = r, this.modelService = s, this.reactiveStorageService = o, this.editorGroupsService = a, this.repositoryService = c, this.aiService = l;
    }
    async onStartup() {
      try {
        await this.telemService.onStartupChangeWatcher();
        for (let i of this.codeEditorService.listCodeEditors()) this._register(this.registerEditorListenersToEditor(i));
        const e = this.editorGroupsService.getGroups(1).map(i => i.editors.map(r => r.resource).filter(r => r !== void 0)).flat();
        this._register(this.codeEditorService.onCodeEditorAdd(i => {
          const r = i.getModel();
          r && this.cppEventLogger.recordModelOpenedEvent(r);
          const s = new We();
          s.add(this.registerEditorListenersToEditor(i)), s.add(i.onDidDispose(() => {
            s.dispose(), this._store.delete(s);
          })), this._register(s);
        })), this._register(this.codeEditorService.onCodeEditorRemove(i => {
          this.cppEventLogger.recordEditorCloseEvent(i.getId());
        })), this._register(this.linterListenerService.registerLinterListener());
        let t = this.aiService.inprogressAIGenerations.value;
        this._register(this.aiService.inprogressAIGenerations.event(() => {
          const i = this.aiService.inprogressAIGenerations.value,
            r = t,
            s = r.filter(a => !i.find(c => c.generationUUID === a.generationUUID)),
            o = i.filter(a => !r.find(c => c.generationUUID === a.generationUUID));
          s.forEach(a => {
            if (a.metadata.type === "chat") this.cppEventLogger.recordChatEvent({
              requestId: a.generationUUID,
              eventType: {
                case: "endOfAnyGeneration",
                value: {}
              }
            }), this.cppEventLogger.recordAiEvent(a.generationUUID, ejt.END, Aoe.CHAT);else if (a.metadata.type === "cmdk") this.cppEventLogger.recordCppSessionEvent({
              case: "cmdKEndEvent",
              requestId: a.generationUUID
            }), this.cppEventLogger.recordAiEvent(a.generationUUID, ejt.END, Aoe.CMDK);else {
              const c = wjm(a.metadata.type);
              this.cppEventLogger.recordAiEvent(a.generationUUID, ejt.END, c);
            }
          }), o.forEach(a => {
            this.cppEventLogger.recordAiEvent(a.generationUUID, ejt.START, wjm(a.metadata.type));
          }), t = i;
        }));
        let n;
        this._register(this.repositoryService.onDidChangeIndexingStatus(async i => {
          const r = i?.globalStatus ?? (await this.repositoryService.indexingProvider?.getGlobalStatus());
          if (r === void 0 || r.case === n) return;
          n = r.case;
          const s = await this.repositoryService.getNewRepoInfo();
          s !== void 0 && this.recordRepoEvent(s, r.case);
        }));
      } catch (e) {
        console.error("Cpp: error", e);
      }
    }
    recordRepoEvent(e, t) {
      const n = {
        error: fbe.ERROR,
        "indexing-init-from-similar-codebase": fbe.INDEXING_INIT_FROM_SIMILAR_CODEBASE,
        "indexing-setup": fbe.INDEXING_SETUP,
        indexing: fbe.INDEXING,
        loading: fbe.LOADING,
        "not-auto-indexing": fbe.NOT_AUTO_INDEXING,
        "not-indexed": fbe.NOT_INDEXED,
        paused: fbe.PAUSED,
        synced: fbe.SYNCED
      };
      this.telemService.recordCppSessionEvent({
        case: "repoEvent",
        event: {
          repoOwner: e.repoOwner,
          repoName: e.repoName,
          eventType: n[t] ?? fbe.UNSPECIFIED
        }
      });
    }
    registerEditorListenersToEditor(e) {
      const t = [];
      return t.push(this.quickActionListenerService.registerQuickActionListener(e)), t.push(e.onDidScrollChange(Nyo(() => {
        const n = e.getModel();
        n && !this.telemService.isModelTooBigFullCheck(n) && this.cppEventLogger.recordScrollEvent(n, e.getVisibleRanges(), e.getId());
      }, 2e3))), t.push(e.onDidChangeCursorPosition(n => {
        const i = e.getModel();
        i && !this.telemService.isModelTooBigFullCheck(i) && this.cppEventLogger.recordDebouncedCursorPosition(i, n.position);
      })), t.push(e.onDidFocusEditorText(n => {
        const i = e.getModel();
        if (i && !this.telemService.isModelTooBigFullCheck(i)) {
          const r = e.getVisibleRanges();
          this.cppEventLogger.recordChangedEditor(i, e.getPosition() ?? void 0, r, e.getId());
        }
      })), t.push(e.onDidChangeModel(n => {
        const i = n.newModelUrl;
        if (!i || n.newModelUrl === n.oldModelUrl) return;
        const r = this.modelService.getModel(i);
        r && r && !this.telemService.isModelTooBigFullCheck(r) && this.cppEventLogger.recordChangedEditor(r, e.getPosition() ?? void 0, e.getVisibleRanges(), e.getId());
      })), {
        dispose: () => {
          for (const n of t) n.dispose();
        }
      };
    }
  };
s9a = re([C(0, ic), C(1, Uoe), C(2, PGm), C(3, yjm), C(4, lZ), C(5, yc), C(6, Co), C(7, ys), C(8, hH), C(9, ju)], s9a), un(Cjm, s9a, 1);
var naw = class oig extends vt {
  constructor() {
    super({
      id: oig.ID,
      title: {
        value: "Flush all telem logs",
        original: "Flush all telem logs"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(lZ),
      i = t.get(Uoe);
    await n.flushAll(), await i.forceFlushExtHostEventLogger(), console.log("[CPP TELEM - Session ID]", n.getCurrentSessionId());
  }
};
naw.ID = "workbench.action.cpplogs.flushAllTelem";
var o9a = class extends Ee {
  constructor(e, t) {
    super(), this.cppService = e, this.telemStartupService = t, this.telemStartupService.onStartup();
  }
};
o9a = re([C(0, D2), C(1, Cjm)], o9a), yn.as(Mu.Workbench).registerWorkbenchContribution(o9a, 3, {
  disableInGlass: !0
}), I(), I(), xo(), kd(), ni(), wi(), Bg(), Xn(), Xa(), qp(), ap(), di(), yZ(), Si(), wo(), l4(), Sn(), qn(), mcr(), hm(), eYt(), qsr(), vR(), BTe(), cE(), eh(), ea(), tr(), Ks(), OA(), jr(), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.doupdate",
      title: {
        value: "Attempt Update",
        original: "Attempt Update"
      },
      f1: !0
    });
  }
  run(t, n = "command_palette", ...i) {
    const r = t.get(GM),
      s = t.get(Wn);
    r.state.type === "idle" ? s.executeCommand("update.checkForUpdate") : r.state.type === "available for download" ? s.executeCommand("update.downloadUpdate") : r.state.type === "downloaded" ? s.executeCommand("update.installUpdate") : r.state.type === "ready" ? s.executeCommand("update.restartToUpdate", n) : t.get(Gn).info("attemptUpdate: update already in progress");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.useLocalhostUpdateServer",
      title: {
        value: "Developer: Use Localhost Update Server",
        original: "Developer: Use Localhost Update Server"
      },
      f1: !0
    });
  }
  async run(t) {
    const n = t.get(zr),
      i = t.get(GM),
      r = t.get(pi);
    if (!n.checkFeatureGate("update_use_localhost", {
      disableExposureLog: !1
    })) {
      r.error("Cannot use localhost update server: the update_use_localhost feature flag is not enabled.");
      return;
    }
    try {
      await i._setUpdateBaseUrl("http://localhost:1234"), r.info("Update server switched to localhost:1234. Checking for updates..."), await i.checkForUpdates(!0);
    } catch (s) {
      r.error("Failed to switch update server: " + String(s));
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.checkonupdate",
      title: {
        value: "Check for Update",
        original: "Check for Update"
      },
      f1: !1
    });
  }
  async run(t, n, ...i) {
    if (aMe.parentWindowId !== void 0) return;
    const r = t.get(Ko),
      s = t.get(GM),
      o = t.get(Wn),
      a = t.get(zr),
      c = t.get(xUn),
      l = t.get(qt),
      u = t.get(Yo),
      h = Ho && l.getValue("update.enableWindowsBackgroundUpdates") && r.target !== "user",
      p = B2k(l) === "silentlyApplyOnQuit",
      g = () => {
        const E = Date.now();
        return {
          eventRecordedAtUnixMs: E,
          recordedTimestamp: new Date(E).toISOString()
        };
      };
    if (!(s.state.type === "ready" && !h || s.state.type === "downloaded" && h)) {
      c.showing.value && (c.setShowing(!1), c.setVersion(void 0)), c.setForceUpdate(!1);
      return;
    }
    const v = s.state.update?.productVersion,
      b = v || "unknown";
    if (c.lastUpdateHiddenVersion.get() !== r.version && (c.lastUpdateHiddenTimeInUnixSeconds.set(0, void 0), c.clearSnooze(), c.lastPromptTime.set(0, void 0), c.cleanupOldVersionEntries(r.version), c.lastUpdateHiddenVersion.set(r.version, void 0)), c.setForceUpdate(!1), p && !h) {
      o.executeCommand("update.installUpdate");
      return;
    }
    const y = a.getDynamicConfig("update_prompt_config", {
      disableExposureLog: !1
    });
    if (!c.shouldShowPrompt(y, b)) return;
    const w = c.showing.value;
    if (c.setVersion(v), c.setShowing(!0), !w) {
      c.recordPromptShown(b);
      const {
        mode: E,
        source: x
      } = q9m(l);
      u.trackEvent("cursor.update.promptShown", {
        surface: "sidebar",
        updateState: s.state.type,
        updateVersion: s.state.update?.version,
        targetVersion: b,
        currentVersion: r.version,
        isForceUpdate: !1,
        isBackgroundUpdate: p,
        updateMode: E,
        updateModeSource: x,
        ...g()
      });
    }
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.publicLogCapture",
      title: {
        value: "Send Event",
        original: "Send Event"
      },
      f1: !1
    });
  }
  async run(t, n) {
    t.get(jh).publicLogCapture(n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.mentionLinkToolbar",
      title: {
        value: "Mention Link Toolbar",
        original: "Mention Link Toolbar"
      },
      f1: !1
    });
  }
  async run(t, n, ...i) {
    await t.get(m1).showMentionLinkToolbar(n);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: uis,
      title: {
        value: "Show Usage Pricing Modal",
        original: "Show Usage Pricing Modal"
      },
      f1: !0
    });
  }
  async run(t, ...n) {
    t.get(m1).showUsageBasedPricingModal("justshow");
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: Zns,
      title: {
        value: "Show Subscription Tiers Modal",
        original: "Show Subscription Tiers Modal"
      },
      f1: !0
    });
  }
  async run(t, ...n) {
    t.get(m1).showSubscriptionTiersModal();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: w2o,
      title: {
        value: "Configure Local Agent",
        original: "Configure Local Agent"
      }
    });
  }
  async run(t, ...n) {
    if (!Dc.localMode) return;
    t.get(m1).showLocalAgentConfigurationModal();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: C2o,
      title: {
        value: "Open Local Agent Logs",
        original: "Open Local Agent Logs"
      },
      f1: !1
    });
  }
  async run(t, ...n) {
    if (!Dc.localMode) return;
    const i = t.get(c1),
      r = t.get(Vk),
      o = t.get(nr).isGlass ? t.get(ei).getWorkspace().id : void 0;
    qF_(i, r, o);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: F8c,
      title: {
        value: "Open Account Settings",
        original: "Open Account Settings"
      },
      f1: !1
    });
  }
  async run(t, ...n) {
    t.get(Xs).settings();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.removevim",
      title: {
        value: "Cursor Vim: Remove Vim Mode",
        original: "Cursor Vim: Remove Vim Mode"
      },
      f1: !0
    });
  }
  async run(t, n, ...i) {
    const r = t.get(KE),
      s = t.get(yd),
      o = await r.getInstalled();
    for (const a of o) a.identifier.id === "vscodevim.vim" && r.uninstall(a);
    s.reload(void 0);
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: D8c,
      title: {
        value: "Submit Fix",
        original: "Submit Fix"
      },
      f1: !1
    });
  }
  async run(t, ...n) {
    const i = t.get(Wn),
      r = t.get(hB),
      s = t.get(ic),
      [o, a] = n,
      c = s.getActiveCodeEditor(),
      l = c?.getModel();
    if (c === null || l?.uri.toString() !== o.toString() || !l) return;
    const u = Math.max(1, a.startLineNumber - 2),
      h = Math.min(l.getLineCount(), a.endLineNumber + 4);
    await c.setSelection({
      startLineNumber: u,
      startColumn: a.startColumn,
      endLineNumber: h,
      endColumn: a.endColumn
    }), await i.executeCommand(c9e);
    const p = r.getPromptBars().at(-1),
      g = "Please fix";
    p?.data.delegate.setText(g, g);
    let f = 0;
    do await new Promise(v => setTimeout(v, 150)), f++; while ((p?.data.delegate.numSubmitListeners() === 0 || p?.data.delegate.getText()?.trim() !== g) && f < 3);
    p?.data.delegate.submit();
  }
}), Ye(class extends vt {
  constructor() {
    super({
      id: "cursor.generateGitCommitMessage",
      title: {
        value: "Generate Commit Message",
        original: "Generate Commit Message"
      },
      f1: !0,
      icon: Oe.sparkle
    });
  }
  async run(t, n, i) {
    const r = t.get(ju),
      s = t.get(H0),
      o = t.get(pi);
    try {
      const a = n ? Array.from(s.repositories).find(v => v.provider.rootUri?.toString() === n?.toString()) : Array.from(s.repositories)[0];
      if (!a) throw new Error("No repository found");
      if (n === void 0 && (n = a.provider.rootUri, !n)) throw new Error("No rootUri found");
      if (i === void 0) {
        i = [];
        for (const v of a.provider.groups) i.push({
          resourceGroupId: v.id,
          resources: [...v.resources.map(b => b.sourceUri)]
        });
      }
      let c = i.filter(v => v.resourceGroupId === "index").flatMap(v => v.resources);
      c.length === 0 && (c = i.filter(v => v.resourceGroupId === "workingTree").flatMap(v => v.resources));
      const u = await t.get(oH).provider?.runCommand(KKi.GetCurrentIndexAndRecentCommits, {
        rawUris: c.map(v => v.toString()),
        rootPath: n.path
      });
      if (!u) throw new Error("No contents found");
      const {
        diffs: h,
        previousCommitMessages: p
      } = u;
      if (h.length === 0) throw new Error("No diffs found");
      const g = await r.getExplicitContext(),
        f = await r.generateCommitMessage({
          diffs: h,
          previousCommitMessages: p,
          explicitContext: g
        });
      a.input.setValue(f, !1);
    } catch (a) {
      const c = a instanceof Error ? a.message : String(a);
      o.error(`Failed to generate commit message: ${c}`);
    }
  }
}), I(), we(), Jt(), nt(), I(), Ve(), Ve(), Ve(), ti(), _0(), Jw();
var iaw = Et('<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Background Agent Configuration</div><div class="flex gap-1.5 items-center"></div></div><div class=text-pretty>This is the on-disk configuration for your background agents. For more information, see our <span class=underline>our docs</span>.');
function raw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    get children() {
      return _e(saw, {});
    }
  }), e, t);
}
function saw() {
  const e = xr();
  return (() => {
    var t = iaw(),
      n = t.firstChild,
      i = n.firstChild,
      r = i.firstChild,
      s = r.nextSibling,
      o = i.nextSibling,
      a = o.firstChild,
      c = a.nextSibling;
    return t.style.setProperty("padding", "0px"), t.style.setProperty("margin", "0px"), t.style.setProperty("padding-right", "20px"), Fe(s, _e(Od, {
      onClick: () => {
        e.backgroundComposerService.openBackgroundComposerSettings();
      },
      children: "Open settings"
    })), o.style.setProperty("font-size", "12px"), c.addEventListener("click", l => {
      l.preventDefault(), l.stopPropagation(), e.openerService.open("https://cursor.com/docs/cloud-agents", {
        openExternal: !0
      });
    }), c.style.setProperty("cursor", "pointer"), t;
  })();
}
I(), Ve(), Ve(), Ve(), ti(), _0(), Jw();
var oaw = Et(`<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Development Dockerfile </div><div class="flex gap-1.5 items-center"></div></div><div>Use this Dockerfile to set up the <i>development environment</i>. Make sure to install tools that a developer needs, not just what's needed in production. Also, do <b>not</b> copy in your code into the container \u2014 we will clone from GitHub after building the Dockerfile.`);
function aaw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    children: r => _e(caw, {
      get model() {
        return r();
      }
    })
  }), e, t);
}
function caw(e) {
  const t = xr();
  return (() => {
    var n = oaw(),
      i = n.firstChild,
      r = i.firstChild,
      s = r.firstChild,
      o = s.nextSibling,
      a = r.nextSibling;
    return n.style.setProperty("padding", "0px"), n.style.setProperty("margin", "0px"), Fe(o, _e(Od, {
      onClick: () => {
        t.backgroundComposerService.openBackgroundComposerSettings();
      },
      variant: "secondary",
      children: "Open settings"
    }), null), Fe(o, _e(Od, {
      onClick: () => {
        t.composerService.checkDockerfile(e.model.uri);
      },
      children: "Verify Dockerfile in Chat"
    }), null), a.style.setProperty("font-size", "12px"), n;
  })();
}
I(), Ve(), Ve(), ti(), _0();
var law = Et(`<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Cursor Permissions Configuration</div></div><div class=text-pretty>This file configures Cursor's Auto run mode approvals and block rules.`);
function uaw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    get children() {
      return _e(daw, {});
    }
  }), e, t);
}
function daw() {
  return (() => {
    var e = law(),
      t = e.firstChild,
      n = t.firstChild,
      i = n.nextSibling;
    return e.style.setProperty("padding", "0px"), e.style.setProperty("margin", "0px"), e.style.setProperty("padding-right", "20px"), i.style.setProperty("font-size", "12px"), e;
  })();
}
I(), Ve(), Ve(), ti(), xo(), _0();
var haw = Et('<div class="flex flex-col gap-2 mr-3 mt-1"><div class=bg-composer-view-zone-container><div class="flex justify-between gap-3 items-center"><div class="text-[12px] font-bold text-foreground">Cursor Worktrees Configuration</div></div><div class=text-pretty>This is the configuration for your Cursor-created worktrees. For more information, see <span class=underline>our docs</span>.');
function paw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    get children() {
      return _e(maw, {});
    }
  }), e, t);
}
function maw() {
  const e = xr();
  return (() => {
    var t = haw(),
      n = t.firstChild,
      i = n.firstChild,
      r = i.nextSibling,
      s = r.firstChild,
      o = s.nextSibling;
    return t.style.setProperty("padding", "0px"), t.style.setProperty("margin", "0px"), t.style.setProperty("padding-right", "20px"), r.style.setProperty("font-size", "12px"), o.addEventListener("click", a => {
      a.preventDefault(), a.stopPropagation(), e.openerService.open(u8c, {
        openExternal: !0
      });
    }), o.style.setProperty("cursor", "pointer"), t;
  })();
}
di(), Cc(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), Hf(), Si(), Ar(), _0(), I(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), Ve(), ti(), kB();
var gaw = Et("<div>");
function a9a(e) {
  const {
    showHover: t,
    hideHover: n
  } = SB(0);
  let i;
  const r = () => {
    i && t({
      content: e.text,
      target: i,
      appearance: {
        compact: !0
      },
      persistence: {
        hideOnHover: !0
      }
    });
  };
  return _e(Dt, {
    get when() {
      return e.hidden !== !0;
    },
    get children() {
      var s = gaw(),
        o = i;
      return typeof o == "function" ? ou(o, s) : i = s, MA(s, "mouseleave", n), s.addEventListener("mouseenter", r), Fe(s, () => e.children), Dn(a => Oa(s, e.parentStyle, a)), s;
    }
  });
}
var faw = Et('<div class=mdc-view-zone__input-group><input type=text value="This rule needs to be mentioned to be included"class=mdc-view-zone__input>'),
  vaw = Et('<div class=mdc-view-zone__input-group><input type=text value="This rule attached to every chat and command+k request"class=mdc-view-zone__input>'),
  _aw = Et("<div class=mdc-view-zone><div class=mdc-view-zone__content><div class=mdc-view-zone__horizontal-group><div class=mdc-view-zone__dropdown-container></div><div class=mdc-view-zone__secondary-input>"),
  Tjm = Et("<div class=mdc-view-zone__label>"),
  Ejm = Et('<span class="mdc-view-zone__info-icon codicon codicon-info">'),
  Ijm = Et("<div class=mdc-view-zone__input-header>"),
  baw = Et("<div class=mdc-view-zone__input-group><input type=text class=mdc-view-zone__input>"),
  yaw = Et("<div class=mdc-view-zone__glob-container><div class=mdc-view-zone__glob-input-wrapper><input type=text class=mdc-view-zone__glob-input>"),
  Saw = Et('<span class="mdc-view-zone__pill-text mdc-view-zone__pill-text--invalid">'),
  kaw = Et("<div class=mdc-view-zone__pill><div>"),
  waw = Et("<span class=mdc-view-zone__pill-text>"),
  Caw = Et("<div class=mdc-custom-dropdown__menu>"),
  Taw = Et("<div class=mdc-custom-dropdown><button class=mdc-custom-dropdown__trigger type=button><span class=mdc-custom-dropdown__trigger-text></span><span>"),
  Eaw = Et("<div class=mdc-custom-dropdown__option-description>"),
  Iaw = Et("<button type=button><div class=mdc-custom-dropdown__option-content><div class=mdc-custom-dropdown__option-header><span class=mdc-custom-dropdown__option-label>"),
  zti = To({
    type: "manual",
    description: "",
    globs: "",
    alwaysApply: !1
  }),
  xaw = To(null, (e, t, n) => {
    const i = e(zti);
    Object.entries(n).every(([r, s]) => Object.is(i[r], s)) || t(zti, {
      ...i,
      ...n
    });
  });
function Aaw(e, t, n, i) {
  return IS(() => _e(Dt, {
    when: i,
    children: r => _e(Raw, {
      get model() {
        return r();
      }
    })
  }), e, t);
}