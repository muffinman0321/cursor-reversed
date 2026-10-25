var eH,
  mgo,
  CQd,
  TQd,
  ggo = W({
    "composerHeaderStorageUtils.js"() {
      "use strict";

      I(), PM(), SQd(), xo(), eH = "composerHeaders", mgo = "composer.composerHeaders.version", CQd = Pe.object({
        allComposers: Pe.array(Pe.record(Pe.string(), Pe.unknown())).default([])
      }), TQd = Pe.object({
        type: Pe.literal("head"),
        composerId: Pe.string(),
        createdAt: Pe.number(),
        forceMode: Pe.enum(["edit", "chat"]).optional()
      });
    }
  }),
  nr,
  jr = W({
    "environmentService.js"() {
      "use strict";

      I(), nt(), tf(), nr = rv;
    }
  }),
  kKi,
  fgo,
  vgo,
  NFn = W({
    "composerCapabilityMappings.js"() {
      "use strict";

      I(), qm(), kKi = {
        [fs.UNSPECIFIED]: "",
        [fs.LOOP_ON_LINTS]: "",
        [fs.LOOP_ON_TESTS]: "Loop on Tests",
        [fs.MEGA_PLANNER]: "Mega Planner",
        [fs.LOOP_ON_COMMAND]: "Loop on Command",
        [fs.TOOL_CALL]: "Tool Call",
        [fs.DIFF_REVIEW]: "Review Changes",
        [fs.CONTEXT_PICKING]: "Context Picking",
        [fs.EDIT_TRAIL]: "Edit Trail",
        [fs.AUTO_CONTEXT]: "",
        [fs.CONTEXT_PLANNER]: "Context Planner",
        [fs.DIFF_HISTORY]: "Diff History",
        [fs.REMEMBER_THIS]: "Remember This",
        [fs.USES_CODEBASE]: "Uses Codebase",
        [fs.DECOMPOSER]: "",
        [fs.ONLINE_METRICS]: "",
        [fs.TOOL_FORMER]: "Tool Former",
        [fs.CURSOR_RULES]: "Cursor Rules",
        [fs.TOKEN_COUNTER]: "",
        [fs.SUMMARIZATION]: "Summarization",
        [fs.USAGE_DATA]: "Usage Data",
        [fs.CHIMES]: "Chimes",
        [fs.NOTIFICATIONS]: "Notifications",
        [fs.BACKGROUND_COMPOSER]: "Background Composer",
        [fs.CODE_DECAY_TRACKER]: "",
        [fs.QUEUING]: "Queuing",
        [fs.AI_CODE_TRACKING]: "",
        [fs.MEMORIES]: "Memories",
        [fs.RCP_LOGS]: "",
        [fs.KNOWLEDGE_FETCH]: "",
        [fs.SLACK_INTEGRATION]: "Slack Integration",
        [fs.SUB_COMPOSER]: "Sub Composer",
        [fs.THINKING]: "Thinking",
        [fs.CONTEXT_WINDOW]: "Context Window",
        [fs.SPEC]: "",
        [fs.BROWSER_AGENT]: ""
      }, fgo = {
        bubbleDataMap: {
          label: "Bubble Data Map",
          type: "string",
          defaultValue: "{}",
          description: "Map of bubble IDs to their associated data",
          order: 2
        }
      }, vgo = {
        [fs.UNSPECIFIED]: {},
        [fs.LOOP_ON_LINTS]: {},
        [fs.LOOP_ON_TESTS]: {},
        [fs.MEGA_PLANNER]: {},
        [fs.LOOP_ON_COMMAND]: {},
        [fs.TOOL_CALL]: {},
        [fs.DIFF_REVIEW]: {},
        [fs.CONTEXT_PICKING]: {},
        [fs.EDIT_TRAIL]: {},
        [fs.AUTO_CONTEXT]: {},
        [fs.CONTEXT_PLANNER]: {},
        [fs.DIFF_HISTORY]: {},
        [fs.REMEMBER_THIS]: {},
        [fs.USES_CODEBASE]: {},
        [fs.DECOMPOSER]: {},
        [fs.TOOL_FORMER]: fgo,
        [fs.CURSOR_RULES]: {},
        [fs.TOKEN_COUNTER]: {},
        [fs.SUMMARIZATION]: {},
        [fs.USAGE_DATA]: {},
        [fs.CHIMES]: {},
        [fs.NOTIFICATIONS]: {},
        [fs.BACKGROUND_COMPOSER]: {},
        [fs.CODE_DECAY_TRACKER]: {},
        [fs.AI_CODE_TRACKING]: {},
        [fs.QUEUING]: {},
        [fs.MEMORIES]: {},
        [fs.RCP_LOGS]: {},
        [fs.KNOWLEDGE_FETCH]: {},
        [fs.SLACK_INTEGRATION]: {},
        [fs.SUB_COMPOSER]: {},
        [fs.THINKING]: {},
        [fs.CONTEXT_WINDOW]: {},
        [fs.ONLINE_METRICS]: {},
        [fs.SPEC]: {},
        [fs.BROWSER_AGENT]: {}
      };
    }
  }),
  gb,
  wKi,
  c0 = W({
    "composerLogService.js"() {
      "use strict";

      I(), Ct(), we(), Ui(), ut(), tf(), Mn(), nt(), Xn(), di(), gb = vn("composerLogService"), wKi = class extends Ee {
        constructor(e, t, n) {
          super(), this._loggerService = e, this._logger = this._loggerService.createLogger(Zr(n.logsHome, "composer.log"), {
            id: "composer",
            name: k(5259, null)
          }), this._register(It.runAndSubscribe(t.onDidChangeWorkspaceFolders, () => {
            this._workspaceId = t.getWorkspace().id.substring(0, 7);
          }));
        }
        get onDidChangeLogLevel() {
          return this._logger.onDidChangeLogLevel;
        }
        get isDisposed() {
          return this._store.isDisposed;
        }
        getLevel() {
          return this._logger.getLevel();
        }
        setLevel(e) {
          this._logger.setLevel(e);
        }
        flush() {
          this._logger.flush();
        }
        trace(e, ...t) {
          this._logger.trace(this._formatMessage(e), t);
        }
        debug(e, ...t) {
          this._logger.debug(this._formatMessage(e), t);
        }
        info(e, ...t) {
          this._logger.info(this._formatMessage(e), t);
        }
        warn(e, ...t) {
          this._logger.warn(this._formatMessage(e), t);
        }
        error(e, ...t) {
          if (e instanceof Error) {
            this._logger.error(this._formatMessage(""), e, t);
            return;
          }
          this._logger.error(this._formatMessage(e), t);
        }
        _formatMessage(e) {
          return this._logger.getLevel() === Nh.Trace ? `[${this._workspaceId}] ${e}` : e;
        }
      }, wKi = re([C(0, c1), C(1, ei), C(2, rv)], wKi), un(gb, wKi, 1);
    }
  });
function OFn(e) {
  let t = _go.get(e);
  return t || (t = {
    virtualDisposeAttempted: !1,
    baseDisposeAttempted: !1,
    solidRootDisposer: void 0,
    ownerDetach: void 0
  }, _go.set(e, t)), t;
}
function JKv(e, t) {
  const n = OFn(e);
  if (n.solidRootDisposer !== void 0) throw new Error("[ComposerCapability] Solid root disposer already attached");
  n.solidRootDisposer = t;
}
function EQd(e) {
  const t = OFn(e),
    n = t.solidRootDisposer;
  n && (n(), t.solidRootDisposer = void 0);
}
function eYv(e) {
  const t = {};
  for (const n in e) {
    const i = e[n];
    "defaultValue" in i && (t[n] = i.defaultValue);
  }
  return t;
}
function CKi(e) {
  const t = [];
  for (const n of e) {
    const i = OFn(n);
    if (!i.virtualDisposeAttempted) {
      i.virtualDisposeAttempted = !0;
      try {
        n.dispose();
      } catch (r) {
        t.push(r);
      }
    }
    try {
      n[TKi]();
    } catch (r) {
      t.push(r);
    }
    try {
      EQd(n);
    } catch (r) {
      t.push(r);
    }
  }
  return t;
}
function IQd(e, t, n, i) {
  const r = xQd(() => e.createInstance(t, n, i));
  try {
    e.invokeFunction(s => s.get(bgo)).trackCapability(r);
  } catch {}
  return r;
}
function xQd(e) {
  return kD(t => {
    try {
      const n = e();
      return JKv(n, t), n;
    } catch (n) {
      throw t(), n;
    }
  }, null);
}
function Ztt(e, t) {
  ygo.registerCapability(e, t);
}
function kTe(e, t, n) {
  return ygo.getCapabilities(e, t, n);
}
function tYv(e) {
  return e.filter(t => t.isEnabled);
}
function nYv(e) {
  return e.sort((t, n) => t.priority - n.priority);
}
function iYv(e) {
  return nYv(tYv(e));
}
function rYv(e, t, n) {
  const i = Array.isArray(t) ? t : [t];
  if (i.includes("chat-stream-finished") && !("aiBubbleId" in n)) throw new Error("[composer] chat-stream-finished status requires an aiBubbleId");
  return e.filter(s => !s.isEnabled() || !s.isEnabledForRequest() ? !1 : i.some(o => {
    switch (o) {
      case "start-submit-chat":
        return !!s.onStartSubmitChatReturnShouldStop && s.shouldRunOnStartSubmitChat();
      case "before-submit-chat":
        return !!s.onBeforeSubmitChat && s.shouldRunOnBeforeSubmitChat();
      case "chat-stream-finished":
        return !!s.onChatStreamFinished && s.shouldRunOnChatStreamFinished();
      case "before-apply":
        return !!s.onBeforeApply;
      case "after-apply":
        return !!s.onAfterApply;
      case "accept-all-edits":
        return !!s.onAcceptAllEdits && s.shouldRunOnAcceptAllEdits();
      case "composer-done":
        return !!s.onComposerDone && s.shouldRunOnComposerDone();
      case "add-pending-action":
        return !!s.onAddPendingAction && s.shouldRunOnAddPendingAction();
      default:
        return !1;
    }
  }));
}
function wTe(e) {
  return $t(e);
}
function sYv(e) {
  return DV(e);
}
function CTe(e) {
  return xl(e);
}
var TKi,
  _go,
  FFn,
  Gq,
  bgo,
  AQd,
  EKi,
  ygo,
  cB = W({
    "composerCapabilities.js"() {
      "use strict";

      I(), nt(), Mn(), ii(), jr(), ti(), zy(), qm(), we(), Ir(), NFn(), If(), c0(), TKi = Symbol("disposeCapabilityBase"), _go = new WeakMap(), FFn = Object.fromEntries(Object.entries(vgo).map(([e, t]) => [e, eYv(t)])), Gq = class extends Ee {
        constructor(e, t, n) {
          super(), this.composerDataService = n, this.abortController = null, this.composerId = e, this.data = {
            ...t
          }, [this.isEnabled, this.setIsEnabled] = $t(!0), [this.isEnabledForRequest, this.setIsEnabledForRequest] = $t(!0);
        }
        setProvidedHandle(e) {
          this._providedHandleRef = new WeakRef(e);
        }
        getComposerHandle() {
          const e = this._providedHandleRef?.deref();
          if (e) return e;
          const t = this.composerDataService.getHandleIfLoaded(this.composerId);
          if (!t) throw new Error(`[ComposerCapability] Composer ${this.composerId} is not loaded. Are you obtaining a handle to the composer during its disposal?`);
          return t;
        }
        getComposerHandleIfLoaded() {
          const e = this._providedHandleRef?.deref();
          return e || this.composerDataService.getHandleIfLoaded(this.composerId);
        }
        requestComposerUnload() {
          return this.composerDataService.unloadComposer(this.composerId);
        }
        providedContextInformation(e) {}
        isBackgroundOnly() {
          return !1;
        }
        shouldRunOnStartSubmitChat() {
          return !!this.onStartSubmitChatReturnShouldStop;
        }
        shouldRunOnBeforeSubmitChat() {
          return !!this.onBeforeSubmitChat;
        }
        shouldRunOnChatStreamFinished() {
          return !!this.onChatStreamFinished;
        }
        shouldRunOnComposerDone() {
          return !!this.onComposerDone;
        }
        shouldRunOnAddPendingAction() {
          return !!this.onAddPendingAction;
        }
        shouldRunOnAcceptAllEdits() {
          return !!this.onAcceptAllEdits;
        }
        shouldRunOnBeforeApply() {
          return !!this.onBeforeApply;
        }
        toString() {
          return this.serialize();
        }
        serialize() {
          return JSON.stringify(this.toJSON());
        }
        deserialize(e) {
          const t = JSON.parse(e),
            n = this.constructor;
          return xQd(() => new n(this.composerId, t, this.composerDataService));
        }
        toJSON() {
          return this.onWillSaveState(), {
            type: this.type,
            data: this.data
          };
        }
        cancel() {
          this.abortController && (this.abortController.abort(), this.abortController = null);
        }
        onWillSaveState() {}
        onAborted() {}
        isAborted() {
          return this.abortController ? this.abortController.signal.aborted : !0;
        }
        isRunning() {
          return this.abortController !== null && !this.isAborted();
        }
        getAbortSignal() {
          return this.abortController || (this.abortController = new AbortController()), this.abortController.signal;
        }
        [TKi](e = () => Ee.prototype.dispose.call(this)) {
          const t = OFn(this);
          if (t.baseDisposeAttempted) return;
          t.baseDisposeAttempted = !0;
          const n = t.ownerDetach;
          t.ownerDetach = void 0, n?.();
          const i = [];
          try {
            this.cancel();
          } catch (r) {
            i.push(r);
          }
          this.data = FFn[this.type];
          try {
            e();
          } catch (r) {
            i.push(r);
          }
          if (i.length === 1) throw i[0];
          if (i.length > 1) throw new AggregateError(i, "Composer capability base cleanup failed");
        }
        dispose() {
          try {
            this[TKi](() => super.dispose());
          } finally {
            EQd(this);
          }
        }
      }, bgo = vn("composerCapabilityLifecycleService"), AQd = class extends Ee {
        constructor() {
          super(...arguments), this._liveCapabilities = new Set();
        }
        trackCapability(e) {
          if (this._store.isDisposed) {
            this._disposeAndReport([e]);
            return;
          }
          this._liveCapabilities.add(e), OFn(e).ownerDetach = () => this._liveCapabilities.delete(e);
        }
        dispose() {
          const e = [...this._liveCapabilities];
          this._liveCapabilities.clear(), this._disposeAndReport(e);
          const t = new Set();
          for (const n of e) t.has(n.composerId) || (t.add(n.composerId), n.requestComposerUnload().catch(Vr));
          super.dispose();
        }
        _disposeAndReport(e) {
          for (const t of CKi(e)) Vr(t);
        }
      }, un(bgo, AQd, 1), EKi = class {
        constructor() {
          this.capabilitiesMap = {};
        }
        static registerCapability(t, n) {
          this.INSTANCE.capabilitiesMap[t] = n;
        }
        static getCapabilities(t, n, i) {
          let r = [];
          if (i?.forceCapabilities !== void 0) r = i.forceCapabilities.map(a => ({
            type: a,
            data: FFn[a]
          }));else {
            const a = (i?.savedCapabilityData || []).filter(l => lKi.some(u => u === l.type)),
              c = lKi.filter(l => !a.some(u => u.type === l)).map(l => ({
                type: l,
                data: FFn[l]
              }));
            r = [...a, ...c];
          }
          t.invokeFunction(a => a.get(nr).isGlass) && (r = r.filter(a => a.type !== fs.BACKGROUND_COMPOSER));
          const o = r.map(a => {
            try {
              const c = this.INSTANCE.capabilitiesMap[a.type];
              if (!c || !this.getSchema(a.type)) return;
              const h = {
                  ...this.INSTANCE.getDefaultDataForCapability(a.type),
                  ...(a.data || {})
                },
                p = IQd(t, c, n, h);
              return i?.providedHandle && p.setProvidedHandle(i.providedHandle), p;
            } catch (c) {
              t.invokeFunction(l => l.get(gb)).error(`[compsoerCapabilities] Error creating capability ${a.type}`, c);
              return;
            }
          }).filter(Pl);
          return iYv(o);
        }
        static getSchema(t) {
          return vgo[t];
        }
        static createInstance(t, n, i, r) {
          const s = this.INSTANCE.capabilitiesMap[i];
          if (!s) throw new Error(`No constructor found for capability type: ${i}`);
          return IQd(t, s, n, r);
        }
        getDefaultDataForCapability(t) {
          return FFn[t] || {};
        }
      }, EKi.INSTANCE = new EKi(), ygo = EKi;
    }
  });
function oYv(e) {
  return e?.promptContextUsageTree !== void 0 || e?.breakdown !== void 0;
}
function aYv(e) {
  return e === void 0 || !oYv(e) ? e : new Aeo({
    usedTokens: e.usedTokens,
    maxTokens: e.maxTokens
  });
}
function TTe(e) {
  if (e === void 0) return;
  const t = aYv(e.tokenDetails),
    n = t !== e.tokenDetails;
  let i = !1,
    r = e.subagentStates;
  for (const [s, o] of Object.entries(e.subagentStates ?? {})) {
    const a = o.conversationState;
    if (a === void 0) continue;
    const c = TTe(a);
    c !== a && (i || (r = {
      ...e.subagentStates
    }, i = !0), r[s] = new OGt({
      ...o,
      conversationState: c
    }));
  }
  return !n && !i ? e : new ig({
    ...e,
    tokenDetails: t,
    subagentStates: r
  });
}
var FCt = W({
  "slimConversationStateForBubbleSnapshot.js"() {
    "use strict";

    I(), Md();
  }
});
function i7e(e, t) {
  if (e.id === t.id) return !0;
  const n = e.skillFilename?.trim() ?? "",
    i = t.skillFilename?.trim() ?? "";
  return n.length > 0 && n === i;
}
function cYv(e) {
  return `${xgo}${e}`;
}
function RQd(e) {
  const t = e.replace(/\\/g, "/");
  return t.includes("/.cursor/skills-cursor/") ? "builtin" : t.includes("/.cursor/plugins/") || t.includes("/.claude/plugins/") ? "plugin" : /^\/(?:Users|home)\/[^/]+\/\.(?:cursor|agents|codex|claude|grok)\/skills\//.test(t) || /^[A-Za-z]:\/Users\/[^/]+\/\.(?:cursor|agents|codex|claude|grok)\/skills\//i.test(t) ? "user" : t.includes("/.cursor/skills/") || t.includes("/.agents/skills/") || t.includes("/.codex/skills/") || t.includes("/.claude/skills/") || t.includes("/.grok/skills/") || t.startsWith(".cursor/skills/") || t.startsWith(".agents/skills/") || t.startsWith(".codex/skills/") || t.startsWith(".claude/skills/") || t.startsWith(".grok/skills/") ? "workspace" : "unknown";
}
function lYv(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Sgo(e) {
  if (typeof e != "string") return;
  const t = e.trim();
  return t.length > 0 ? t : void 0;
}
function uYv(e) {
  const t = e.frontmatter;
  if (!lYv(t)) return;
  const n = Sgo(t.icon),
    i = Sgo(t.color);
  return {
    badgeAppearance: {
      ...(n !== void 0 ? {
        icon: n
      } : {}),
      ...(i !== void 0 ? {
        colorId: i
      } : {})
    },
    body: e.body.trim()
  };
}
function MQd(e) {
  const t = Sgo(e);
  if (!(t === void 0 || t.startsWith(OQd) || t.startsWith(xgo) || !/(?:^|[/\\])SKILL\.md$/.test(t))) return t;
}
function dYv(e) {
  const t = MQd(e.fullPath),
    n = t === void 0 ? "the skill" : JSON.stringify(t);
  return `Reminder: you are still in ${e.label} mode. Follow that mode's skill on this turn. Do not drop it because the request looks small or you already have context. Do not drift back to default agent behavior. If you cannot state the mode's hard rules, read ${n} before acting.`;
}
function DQd(e) {
  return !e || e.lifecycle !== "entered" ? e : {
    ...e,
    lifecycle: "active"
  };
}
function PQd(e, t) {
  return {
    ...e,
    customModeSessionId: e.customModeSessionId ?? t.createSessionId(),
    turnsInMode: e.turnsInMode ?? 0
  };
}
function hYv(e, t) {
  const n = PQd(e, t);
  return {
    ...n,
    turnsInMode: n.turnsInMode + 1
  };
}
function kgo(e) {
  const t = MQd(e.fullPath),
    n = t === void 0 ? "Follow the attached skill" : `Follow the skill instructions in ${JSON.stringify(t)}`;
  return `The user has entered ${e.label} custom mode. ${n} until the user exits or switches modes. Do not drift back to default agent behavior.`;
}
function LQd(e) {
  return `The user has exited ${e.label} custom mode. Stop following that mode's skill. Continue without those constraints.`;
}
function wgo(e) {
  return {
    id: e.id,
    label: e.label,
    skillFilename: e.skillFilename
  };
}
function pYv(e) {
  const {
    committed: t,
    draft: n
  } = e;
  return n === null ? t == null ? {
    kind: "none"
  } : {
    kind: "exit",
    exited: wgo(t)
  } : t == null ? {
    kind: "enter",
    mode: n.mode
  } : i7e(t, n.mode) ? {
    kind: "maintain",
    mode: n.mode,
    reminder: n.lifecycle === "entered" ? "entry" : "active"
  } : {
    kind: "switch",
    exited: wgo(t),
    mode: n.mode
  };
}
function mYv(e, t) {
  return t === "entry" ? kgo(e) : dYv(e);
}
function gYv(e) {
  switch (e.kind) {
    case "none":
      return;
    case "enter":
      return kgo(e.mode);
    case "maintain":
      return mYv(e.mode, e.reminder);
    case "exit":
      return LQd(e.exited);
    case "switch":
      return [LQd(e.exited), kgo(e.mode)].join(`

`);
  }
}
function Cgo(e) {
  if (e.draft === null) return null;
  const t = e.draft.mode,
    n = e.committed;
  return n != null && n.id === t.id && n.label === t.label && n.skillFilename === t.skillFilename ? n : Tgo(t);
}
function Tgo(e) {
  return wgo(e);
}
function NQd(e) {
  return e.activeCustomMode?.lifecycle === "active" ? Tgo(e.activeCustomMode.mode) : e.pendingExitedCustomMode != null ? Tgo(e.pendingExitedCustomMode) : null;
}
function Ego(e) {
  return {
    activeCustomMode: e.activeCustomMode ?? null,
    pendingExitedCustomMode: e.pendingExitedCustomMode ?? null,
    committedCustomMode: e.committedCustomMode ?? NQd({
      activeCustomMode: e.activeCustomMode,
      pendingExitedCustomMode: e.pendingExitedCustomMode
    })
  };
}
function fYv(e, t) {
  const n = Ego(e);
  return t === void 0 ? n : {
    activeCustomMode: t.activeCustomMode ?? null,
    pendingExitedCustomMode: t.pendingExitedCustomMode ?? null,
    committedCustomMode: n.committedCustomMode
  };
}
function vYv(e) {
  return e.activeCustomMode == null && e.pendingExitedCustomMode == null;
}
function Igo(e) {
  return {
    id: e.id,
    label: e.label,
    source: e.source,
    sourcePath: e.sourcePath,
    sourceHash: e.sourceHash,
    managedSkillId: e.managedSkillId,
    pluginId: e.pluginId,
    pluginSnapshotToken: e.pluginSnapshotToken
  };
}
function _Yv(e) {
  const t = e.sourcePath ?? (e.fullPath !== void 0 && e.fullPath.length > 0 ? e.fullPath : void 0);
  return new DGi(Igo({
    id: e.id,
    label: e.label,
    source: e.source ?? oTe.AGENT_SKILL,
    sourcePath: t,
    sourceHash: e.sourceHash,
    managedSkillId: e.managedSkillId,
    pluginId: e.pluginId,
    pluginSnapshotToken: e.pluginSnapshotToken
  }));
}
function bYv(e) {
  if (e.isSimulatedMessage !== !0) {
    if (e.activeCustomMode != null) return new LGt({
      intent: {
        case: "enter",
        value: _Yv(e.activeCustomMode.mode)
      }
    });
    if (e.pendingExitedCustomMode != null) return new LGt({
      intent: {
        case: "exit",
        value: new NGi({
          nextMode: e.nextMode,
          exitedMode: new LGi({
            id: e.pendingExitedCustomMode.id,
            label: e.pendingExitedCustomMode.label
          })
        })
      }
    });
  }
}
var xgo,
  OQd,
  BFn = W({
    "index.ts"() {
      I(), Md(), xgo = "custom-mode:", OQd = "unhydrated:";
    }
  }),
  UFn = {};
rc(UFn, {
  AGENT_ARTIFACT_PREFIX: () => Ago,
  AGENT_BUBBLE_CHECKPOINT_PREFIX: () => BCt,
  AGENT_CHECKPOINT_PREFIX: () => $Fn,
  AGENT_KV_PREFIX: () => eVt,
  ComposerBlobStore: () => AN
});
async function FQd(e, t, n, i) {
  const r = performance.now(),
    s = Date.now();
  try {
    return await i();
  } finally {
    const o = performance.now() - r;
    o > n && gZd(e.withName(`${t}.slow`), {
      startTime: s,
      attributes: {
        durationMs: o,
        slowThresholdMs: n
      }
    }, s + o);
  }
}
var eVt,
  $Fn,
  BCt,
  Ago,
  BQd,
  UQd,
  $Qd,
  AN,
  y8 = W({
    "composerBlobStore.js"() {
      "use strict";

      I(), E1(), Np(), Fo(), eVt = "agentKv:blob:", $Fn = "agentKv:checkpoint:", BCt = "agentKv:bubbleCheckpoint:", Ago = "agentKv:artifact:", BQd = 16, UQd = 250, $Qd = 500, AN = class {
        constructor(e, t) {
          this.storageService = e, this.conversationId = t, this._pendingBlobWrites = new Map(), this._blobFlushInProgress = !1, this._blobFlushRequested = !1;
        }
        keyFor(e) {
          return `${eVt}${av(e)}`;
        }
        async getBlob(e, t) {
          return FQd(e, "ComposerBlobStore.getBlob", UQd, async () => {
            const n = this.keyFor(t);
            this._pendingBlobWrites.has(n) && (await this.flush(e));
            const i = await this.storageService.cursorDiskKVGetBinary(n);
            if (i !== void 0) return i.length === 1 && i[0] === 0 ? new Uint8Array(0) : i;
            const r = await this.storageService.cursorDiskKVGet(n);
            if (r) try {
              const s = Hq(r);
              return s.length === 1 && s[0] === 0 ? new Uint8Array(0) : s;
            } catch {
              return;
            }
          });
        }
        async setBlob(e, t, n) {
          await FQd(e, "ComposerBlobStore.setBlob", $Qd, async () => {
            const i = this.keyFor(t);
            await this.enqueueBlobWrite(i, n);
          });
        }
        async setBlobLocallyOnly(e, t, n) {
          return Promise.resolve();
        }
        requireConversationId() {
          if (!this.conversationId) throw new Error("Conversation ID is required");
          return this.conversationId;
        }
        async getLatestCheckpointPointer() {
          const e = await this.storageService.cursorDiskKVGet(`${$Fn}${this.requireConversationId()}`);
          return e ? Hq(e) : void 0;
        }
        async getBubbleCheckpoint(e) {
          const t = await this.storageService.cursorDiskKVGet(`${BCt}${this.requireConversationId()}:${e}`);
          return t ? Hq(t) : void 0;
        }
        async flush(e) {
          this._blobFlushTimer !== void 0 && (clearTimeout(this._blobFlushTimer), this._blobFlushTimer = void 0), await this.flushPendingBlobWrites();
        }
        async clearLegacyCheckpoints() {
          this.conversationId && (await Promise.all([this.storageService.cursorDiskKVClearPrefix(`${$Fn}${this.conversationId}`), this.storageService.cursorDiskKVClearPrefix(`${BCt}${this.conversationId}:`)]));
        }
        enqueueBlobWrite(e, t) {
          return new Promise((n, i) => {
            const r = this._pendingBlobWrites.get(e),
              s = Ai.wrap(new Uint8Array(t));
            r ? this._pendingBlobWrites.set(e, {
              value: s,
              resolvers: [...r.resolvers, n],
              rejecters: [...r.rejecters, i]
            }) : this._pendingBlobWrites.set(e, {
              value: s,
              resolvers: [n],
              rejecters: [i]
            }), this.scheduleBlobFlush();
          });
        }
        scheduleBlobFlush() {
          this._blobFlushTimer === void 0 && (this._blobFlushTimer = setTimeout(() => {
            this._blobFlushTimer = void 0, this.flushPendingBlobWrites();
          }, BQd));
        }
        async flushPendingBlobWrites() {
          if (this._blobFlushInProgress) {
            this._blobFlushRequested = !0, await this._blobFlushPromise;
            return;
          }
          this._blobFlushInProgress = !0;
          let e;
          this._blobFlushPromise = new Promise(t => {
            e = t;
          });
          try {
            do {
              if (this._blobFlushRequested = !1, this._pendingBlobWrites.size === 0) continue;
              const t = [...this._pendingBlobWrites.entries()];
              this._pendingBlobWrites.clear();
              try {
                await this.storageService.cursorDiskKVSetBinaryBatch(t.map(([n, i]) => [n, i.value.buffer]));
                for (const [, n] of t) for (const i of n.resolvers) i();
              } catch (n) {
                for (const [, i] of t) for (const r of i.rejecters) r(n);
              }
            } while (this._blobFlushRequested || this._pendingBlobWrites.size > 0);
          } finally {
            this._blobFlushInProgress = !1, this._blobFlushPromise = void 0, e();
          }
        }
      };
    }
  });
function IKi(e, t) {
  const n = e.trim();
  if (!(!n || t.length === 0)) {
    if (HQd(t, n) !== void 0) return n;
    for (const i of yYv(n)) if (HQd(t, i) !== void 0) return i;
    return SYv(t, n);
  }
}
function HQd(e, t) {
  for (const n of e) if (n.id === t) return n;
}
function yYv(e) {
  switch (e) {
    case "composer-2":
      return ["grok-composer-2"];
    case "composer-2.5":
      return ["grok-composer-2.5"];
    default:
      return [];
  }
}
function SYv(e, t) {
  const n = WQd(e, t, kYv);
  if (n.length > 0) return GQd(n);
  const i = WQd(e, t, wYv);
  return GQd(i);
}
function WQd(e, t, n) {
  const i = [];
  for (const r of e) n(t, r.id) && i.push(r.id);
  return i;
}
function GQd(e) {
  if (e.length === 1) return e[0];
}
function kYv(e, t) {
  if (t === e) return !1;
  const n = xKi(e);
  return xKi(t) === n;
}
function wYv(e, t) {
  const n = xKi(e),
    i = xKi(t),
    r = i.slice(n.length + 1);
  return i.startsWith(`${n}-`) && CYv(r);
}
function CYv(e) {
  const t = e.split("-")[0];
  return jQd.has(t);
}
function xKi(e) {
  const t = e.lastIndexOf("/");
  return t === -1 ? e : e.slice(t + 1);
}
var jQd,
  VQd = W({
    "localProviderModelMatch.js"() {
      "use strict";

      I(), jQd = new Set(["preview"]);
    }
  });
function tVt(e, t) {
  if (t.length === 0) return e.map(r => r.name);
  const n = t.map(r => ({
      id: r
    })),
    i = [];
  for (const r of e) (r.name === "default" || KQd(r, n)) && i.push(r.name);
  return i;
}
function qQd(e, t) {
  if (t.length === 0 || e.name === "default") return !0;
  const n = t.map(i => ({
    id: i
  }));
  return KQd(e, n);
}
function TYv(e, t, n) {
  if (t.length === 0) return [];
  const i = e.filter(u => u.defaultOn !== !1 && u.namedModelSectionIndex !== void 0),
    r = i.map(u => u.namedModelSectionIndex).filter(u => u !== void 0),
    s = Math.min(...r),
    o = i.filter(u => u.namedModelSectionIndex === s),
    a = t.map(u => ({
      id: u
    })),
    c = [],
    l = new Set();
  for (const u of o) {
    const h = YQd(u, a);
    h === void 0 || l.has(h) || (l.add(h), c.push(h));
  }
  return c.length === 0 && n.promoteAllWithoutOverlap() ? [...t] : c;
}
function AKi(e, t) {
  const n = t !== void 0 && t.length > 0 ? tVt(e, t) : e.map(i => i.name);
  return EYv(n);
}
function RKi(e, t, n) {
  if (n === void 0 || !t.includes(n)) return;
  const i = e?.trim();
  if (i === void 0 || i.length === 0 || i === "default") return n;
  if (!t.includes(i)) return zQd(i) ? n : void 0;
  const r = MKi(i),
    s = MKi(n);
  if (!(r === void 0 || s === void 0)) return XQd(r, s) < 0 ? n : void 0;
}
function zQd(e) {
  return e !== void 0 && MKi(e.trim()) !== void 0;
}
function UCt(e, t) {
  const n = new Set();
  HLe(n, e.name), HLe(n, e.serverModelName), HLe(n, e.clientDisplayName);
  for (const i of e.idAliases ?? []) HLe(n, i);
  for (const i of e.legacySlugs ?? []) HLe(n, i);
  for (const i of n) if (t(i)) return !0;
  return !1;
}
function KQd(e, t) {
  return YQd(e, t) !== void 0;
}
function YQd(e, t) {
  const n = new Set();
  HLe(n, e.name), HLe(n, e.serverModelName), HLe(n, e.clientDisplayName);
  for (const i of e.legacySlugs ?? []) HLe(n, i);
  for (const i of e.idAliases ?? []) HLe(n, i);
  for (const i of n) {
    const r = IKi(i, t);
    if (r !== void 0) return r;
  }
}
function EYv(e) {
  let t;
  for (const n of e) {
    const i = n.trim(),
      r = MKi(i);
    if (r === void 0) continue;
    if (t === void 0) {
      t = {
        id: i,
        version: r
      };
      continue;
    }
    const s = XQd(r, t.version);
    (s > 0 || s === 0 && i.length < t.id.length) && (t = {
      id: i,
      version: r
    });
  }
  return t?.id;
}
function MKi(e) {
  return /(?:^|-)composer-(\d+(?:\.\d+)*)(?=$|[^0-9.])/u.exec(e)?.[1].split(".").map(n => Number.parseInt(n, 10));
}
function XQd(e, t) {
  const n = Math.max(e.length, t.length);
  for (let i = 0; i < n; i++) {
    const r = e[i] ?? 0,
      s = t[i] ?? 0;
    if (r !== s) return r - s;
  }
  return 0;
}
function HLe(e, t) {
  const n = t?.trim();
  n && e.add(n);
}
var ZQd,
  nVt = W({
    "localProviderModelEnrichment.js"() {
      "use strict";

      I(), VQd(), ZQd = "glass_local_ollama";
    }
  });
function QQd(e, t, n = Dc.localMode) {
  return n && t.length > 0 ? tVt(e, t) : e.map(i => i.name);
}
function JQd(e) {
  const {
    currentModelConfig: t,
    migratedModelConfig: n
  } = e;
  return {
    modelName: n.modelName,
    selectedModels: n.selectedModels,
    ...(n.maxMode !== t.maxMode ? {
      maxMode: n.maxMode
    } : {})
  };
}
function Rgo(e) {
  const {
      modelConfig: t,
      catalogModels: n,
      availableModelIds: i,
      isModelBlocked: r,
      isMigrationEnabled: s
    } = e,
    o = t.selectedModels;
  if (!(o != null && o.length > 0 ? o.length === 1 && o[0]?.modelId === "default" : t.modelName === "default")) return t;
  const c = n.find(u => u.name === "auto-smart" && u.legacySlugs?.includes("default"));
  if (c === void 0 || !i.includes(c.name) || UCt(c, r)) return t;
  const l = c?.variants?.find(u => u.parameterValues.some(h => h.id === "optimize_for" && h.value === "cost"));
  return l === void 0 || !s() ? t : {
    ...t,
    modelName: c.name,
    maxMode: l.isMaxMode ?? !1,
    selectedModels: [{
      modelId: c.name,
      parameters: l.parameterValues.map(u => ({
        id: u.id,
        value: u.value
      }))
    }]
  };
}
var Mgo,
  Dgo = W({
    "autoSmartModelMigration.js"() {
      "use strict";

      I(), hm(), nVt(), Mgo = "migrate_default_model_config_to_auto_smart_cost";
    }
  });
function eJd(e) {
  const {
      modelConfig: t,
      modelConfigService: n,
      availableModelIds: i,
      isModelBlocked: r,
      isAutoSmartCostMigrationEnabled: s
    } = e,
    o = n.fixupModelConfigForCurrentFlag(t);
  return Rgo({
    modelConfig: o,
    catalogModels: n.getAvailableDefaultModels(),
    availableModelIds: i,
    isModelBlocked: r,
    isMigrationEnabled: s
  });
}
function IYv(e, t) {
  const n = [];
  for (const i of e) {
    if (i.grouping?.summarizationAborted !== !0) continue;
    const r = t[i.bubbleId];
    r !== void 0 && r.summarizationAborted !== !0 && (r.summarizationAborted = !0, n.push(r));
  }
  return n;
}
function xYv(e, t) {
  if (e !== void 0) for (const n of e) {
    const i = t[n.bubbleId];
    if (i === void 0 || i.isPlaceholder === !0) continue;
    const r = Jzi(i);
    wFn(n.grouping, r) || (n.grouping = r);
  }
}
async function AYv(e, t) {
  try {
    let n = e;
    if ("_v" in n && n._v >= 2) {
      const {
          messages: o,
          hasCorruptedCheckpoints: a
        } = await t.composerMessageStorageService.getInitialMessages(n.composerId, n.fullConversationHeadersOnly),
        c = {};
      for (const u of o) c[u.bubbleId] = u;
      const l = IYv(n.fullConversationHeadersOnly ?? [], c);
      for (const u of l) try {
        await t.composerMessageStorageService.storeMessage(n.composerId, u, void 0, {
          suppressPersistEvent: !0
        });
      } catch (h) {
        t.composerLogService?.error("[composerMigrations] failed to persist reconciled summarizationAborted mark", h);
      }
      n.conversationMap = c, a && (n.hasCorruptedCheckpoints = !0);
    }
    const r = bJd.sort((o, a) => o.version - a.version);
    for (const o of r) if (o.check(n)) {
      try {
        n = await o.migrate(n, t);
      } catch (a) {
        const c = `error with migration ${o.version}: ${a}`;
        throw t.composerLogService?.error(c), new Error(c);
      }
      n._v = o.version;
    }
    const s = n;
    return s.unifiedMode && typeof s.unifiedMode == "string" && (s.unifiedMode = s.unifiedMode.toLowerCase()), s.unifiedMode === "background" && (s.unifiedMode = "agent"), s.modelConfig && (s.modelConfig = eJd({
      modelConfig: s.modelConfig,
      modelConfigService: t.modelConfigService,
      availableModelIds: t.availableModelIds,
      isModelBlocked: t.isModelBlocked,
      isAutoSmartCostMigrationEnabled: t.isAutoSmartCostMigrationEnabled
    })), xYv(s.fullConversationHeadersOnly, s.conversationMap ?? {}), s;
  } catch (n) {
    const i = `[composerMigrations] error migrating composer instance data: ${n}`;
    throw t.composerLogService?.error(i), new Error(i);
  }
}
function RYv(e, t) {
  const n = JSON.parse(e);
  return Object.fromEntries(Object.entries(n).map(([i, r]) => [i, hQd(r, t)]));
}
function MYv(e, t) {
  let n;
  try {
    if (n = RYv(e, t), typeof n != "object") throw new Error("[composer] unable to parse bubbleDataMap");
    for (const [i, r] of Object.entries(n)) pQd(r, t);
    return n;
  } catch (i) {
    return t?.error("[composer] unable to parse bubbleDataMap", i), {};
  }
}