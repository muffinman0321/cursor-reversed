var m$,
  sns,
  tYm,
  nYm,
  dTi = L({
    "composerHeaderStorageUtils.js"() {
      "use strict";

      E(), Ng(), ZKm(), ba(), m$ = "composerHeaders", sns = "composer.composerHeaders.version", tYm = Ge.object({
        allComposers: Ge.array(Ge.record(Ge.string(), Ge.unknown())).default([])
      }), nYm = Ge.object({
        type: Ge.literal("head"),
        composerId: Ge.string(),
        createdAt: Ge.number(),
        forceMode: Ge.enum(["edit", "chat"]).optional()
      });
    }
  }),
  ons,
  kZa,
  wZa,
  hTi = L({
    "composerCapabilityMappings.js"() {
      "use strict";

      E(), og(), ons = {
        [lo.UNSPECIFIED]: "",
        [lo.LOOP_ON_LINTS]: "",
        [lo.LOOP_ON_TESTS]: "Loop on Tests",
        [lo.MEGA_PLANNER]: "Mega Planner",
        [lo.LOOP_ON_COMMAND]: "Loop on Command",
        [lo.TOOL_CALL]: "Tool Call",
        [lo.DIFF_REVIEW]: "Review Changes",
        [lo.CONTEXT_PICKING]: "Context Picking",
        [lo.EDIT_TRAIL]: "Edit Trail",
        [lo.AUTO_CONTEXT]: "",
        [lo.CONTEXT_PLANNER]: "Context Planner",
        [lo.DIFF_HISTORY]: "Diff History",
        [lo.REMEMBER_THIS]: "Remember This",
        [lo.USES_CODEBASE]: "Uses Codebase",
        [lo.DECOMPOSER]: "",
        [lo.ONLINE_METRICS]: "",
        [lo.TOOL_FORMER]: "Tool Former",
        [lo.CURSOR_RULES]: "Cursor Rules",
        [lo.TOKEN_COUNTER]: "",
        [lo.SUMMARIZATION]: "Summarization",
        [lo.USAGE_DATA]: "Usage Data",
        [lo.CHIMES]: "Chimes",
        [lo.NOTIFICATIONS]: "Notifications",
        [lo.BACKGROUND_COMPOSER]: "Background Composer",
        [lo.CODE_DECAY_TRACKER]: "",
        [lo.QUEUING]: "Queuing",
        [lo.AI_CODE_TRACKING]: "",
        [lo.MEMORIES]: "Memories",
        [lo.RCP_LOGS]: "",
        [lo.KNOWLEDGE_FETCH]: "",
        [lo.SLACK_INTEGRATION]: "Slack Integration",
        [lo.SUB_COMPOSER]: "Sub Composer",
        [lo.THINKING]: "Thinking",
        [lo.CONTEXT_WINDOW]: "Context Window",
        [lo.SPEC]: "",
        [lo.BROWSER_AGENT]: ""
      }, kZa = {
        bubbleDataMap: {
          label: "Bubble Data Map",
          type: "string",
          defaultValue: "{}",
          description: "Map of bubble IDs to their associated data",
          order: 2
        }
      }, wZa = {
        [lo.UNSPECIFIED]: {},
        [lo.LOOP_ON_LINTS]: {},
        [lo.LOOP_ON_TESTS]: {},
        [lo.MEGA_PLANNER]: {},
        [lo.LOOP_ON_COMMAND]: {},
        [lo.TOOL_CALL]: {},
        [lo.DIFF_REVIEW]: {},
        [lo.CONTEXT_PICKING]: {},
        [lo.EDIT_TRAIL]: {},
        [lo.AUTO_CONTEXT]: {},
        [lo.CONTEXT_PLANNER]: {},
        [lo.DIFF_HISTORY]: {},
        [lo.REMEMBER_THIS]: {},
        [lo.USES_CODEBASE]: {},
        [lo.DECOMPOSER]: {},
        [lo.TOOL_FORMER]: kZa,
        [lo.CURSOR_RULES]: {},
        [lo.TOKEN_COUNTER]: {},
        [lo.SUMMARIZATION]: {},
        [lo.USAGE_DATA]: {},
        [lo.CHIMES]: {},
        [lo.NOTIFICATIONS]: {},
        [lo.BACKGROUND_COMPOSER]: {},
        [lo.CODE_DECAY_TRACKER]: {},
        [lo.AI_CODE_TRACKING]: {},
        [lo.QUEUING]: {},
        [lo.MEMORIES]: {},
        [lo.RCP_LOGS]: {},
        [lo.KNOWLEDGE_FETCH]: {},
        [lo.SLACK_INTEGRATION]: {},
        [lo.SUB_COMPOSER]: {},
        [lo.THINKING]: {},
        [lo.CONTEXT_WINDOW]: {},
        [lo.ONLINE_METRICS]: {},
        [lo.SPEC]: {},
        [lo.BROWSER_AGENT]: {}
      };
    }
  }),
  ES,
  ans,
  cI = L({
    "composerLogService.js"() {
      "use strict";

      E(), qt(), Ve(), Rr(), Lt(), hb(), Un(), kt(), Xi(), wr(), ES = Qn("composerLogService"), ans = class extends at {
        constructor(t, e, n) {
          super(), this._loggerService = t, this._logger = this._loggerService.createLogger(js(n.logsHome, "composer.log"), {
            id: "composer",
            name: D(5259, null)
          }), this._register(sn.runAndSubscribe(e.onDidChangeWorkspaceFolders, () => {
            this._workspaceId = e.getWorkspace().id.substring(0, 7);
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
        setLevel(t) {
          this._logger.setLevel(t);
        }
        flush() {
          this._logger.flush();
        }
        trace(t, ...e) {
          this._logger.trace(this._formatMessage(t), e);
        }
        debug(t, ...e) {
          this._logger.debug(this._formatMessage(t), e);
        }
        info(t, ...e) {
          this._logger.info(this._formatMessage(t), e);
        }
        warn(t, ...e) {
          this._logger.warn(this._formatMessage(t), e);
        }
        error(t, ...e) {
          if (t instanceof Error) {
            this._logger.error(this._formatMessage(""), t, e);
            return;
          }
          this._logger.error(this._formatMessage(t), e);
        }
        _formatMessage(t) {
          return this._logger.getLevel() === af.Trace ? `[${this._workspaceId}] ${t}` : t;
        }
      }, ans = Ae([F(0, gA), F(1, kr), F(2, oy)], ans), Cn(ES, ans, 1);
    }
  });
function pTi(t) {
  let e = CZa.get(t);
  return e || (e = {
    virtualDisposeAttempted: !1,
    baseDisposeAttempted: !1,
    solidRootDisposer: void 0,
    ownerDetach: void 0
  }, CZa.set(t, e)), e;
}
function eEk(t, e) {
  const n = pTi(t);
  if (n.solidRootDisposer !== void 0) throw new Error("[ComposerCapability] Solid root disposer already attached");
  n.solidRootDisposer = e;
}
function iYm(t) {
  const e = pTi(t),
    n = e.solidRootDisposer;
  n && (n(), e.solidRootDisposer = void 0);
}
function tEk(t) {
  const e = {};
  for (const n in t) {
    const i = t[n];
    "defaultValue" in i && (e[n] = i.defaultValue);
  }
  return e;
}
function lns(t) {
  const e = [];
  for (const n of t) {
    const i = pTi(n);
    if (!i.virtualDisposeAttempted) {
      i.virtualDisposeAttempted = !0;
      try {
        n.dispose();
      } catch (r) {
        e.push(r);
      }
    }
    try {
      n[cns]();
    } catch (r) {
      e.push(r);
    }
    try {
      iYm(n);
    } catch (r) {
      e.push(r);
    }
  }
  return e;
}
function rYm(t, e, n, i) {
  const r = sYm(() => t.createInstance(e, n, i));
  try {
    t.invokeFunction(s => s.get(TZa)).trackCapability(r);
  } catch {}
  return r;
}
function sYm(t) {
  return Mx(e => {
    try {
      const n = t();
      return eEk(n, e), n;
    } catch (n) {
      throw e(), n;
    }
  }, null);
}
function dTt(t, e) {
  EZa.registerCapability(t, e);
}
function mbe(t, e, n) {
  return EZa.getCapabilities(t, e, n);
}
function nEk(t) {
  return t.filter(e => e.isEnabled);
}
function iEk(t) {
  return t.sort((e, n) => e.priority - n.priority);
}
function rEk(t) {
  return iEk(nEk(t));
}
function sEk(t, e, n) {
  const i = Array.isArray(e) ? e : [e];
  if (i.includes("chat-stream-finished") && !("aiBubbleId" in n)) throw new Error("[composer] chat-stream-finished status requires an aiBubbleId");
  return t.filter(s => !s.isEnabled() || !s.isEnabledForRequest() ? !1 : i.some(o => {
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
function jFe(t) {
  return Yt(t);
}
function oEk(t) {
  return m0e(t);
}
function $Fe(t) {
  return Jc(t);
}
var cns,
  CZa,
  mTi,
  lie,
  TZa,
  oYm,
  uns,
  EZa,
  FB = L({
    "composerCapabilities.js"() {
      "use strict";

      E(), kt(), Un(), bi(), ao(), _i(), D1(), og(), Ve(), Eo(), hTi(), Vg(), cI(), cns = Symbol("disposeCapabilityBase"), CZa = new WeakMap(), mTi = Object.fromEntries(Object.entries(wZa).map(([t, e]) => [t, tEk(e)])), lie = class extends at {
        constructor(t, e, n) {
          super(), this.composerDataService = n, this.abortController = null, this.composerId = t, this.data = {
            ...e
          }, [this.isEnabled, this.setIsEnabled] = Yt(!0), [this.isEnabledForRequest, this.setIsEnabledForRequest] = Yt(!0);
        }
        setProvidedHandle(t) {
          this._providedHandleRef = new WeakRef(t);
        }
        getComposerHandle() {
          const t = this._providedHandleRef?.deref();
          if (t) return t;
          const e = this.composerDataService.getHandleIfLoaded(this.composerId);
          if (!e) throw new Error(`[ComposerCapability] Composer ${this.composerId} is not loaded. Are you obtaining a handle to the composer during its disposal?`);
          return e;
        }
        getComposerHandleIfLoaded() {
          const t = this._providedHandleRef?.deref();
          return t || this.composerDataService.getHandleIfLoaded(this.composerId);
        }
        requestComposerUnload() {
          return this.composerDataService.unloadComposer(this.composerId);
        }
        providedContextInformation(t) {}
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
        deserialize(t) {
          const e = JSON.parse(t),
            n = this.constructor;
          return sYm(() => new n(this.composerId, e, this.composerDataService));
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
        [cns](t = () => at.prototype.dispose.call(this)) {
          const e = pTi(this);
          if (e.baseDisposeAttempted) return;
          e.baseDisposeAttempted = !0;
          const n = e.ownerDetach;
          e.ownerDetach = void 0, n?.();
          const i = [];
          try {
            this.cancel();
          } catch (r) {
            i.push(r);
          }
          this.data = mTi[this.type];
          try {
            t();
          } catch (r) {
            i.push(r);
          }
          if (i.length === 1) throw i[0];
          if (i.length > 1) throw new AggregateError(i, "Composer capability base cleanup failed");
        }
        dispose() {
          try {
            this[cns](() => super.dispose());
          } finally {
            iYm(this);
          }
        }
      }, TZa = Qn("composerCapabilityLifecycleService"), oYm = class extends at {
        constructor() {
          super(...arguments), this._liveCapabilities = new Set();
        }
        trackCapability(t) {
          if (this._store.isDisposed) {
            this._disposeAndReport([t]);
            return;
          }
          this._liveCapabilities.add(t), pTi(t).ownerDetach = () => this._liveCapabilities.delete(t);
        }
        dispose() {
          const t = [...this._liveCapabilities];
          this._liveCapabilities.clear(), this._disposeAndReport(t);
          const e = new Set();
          for (const n of t) e.has(n.composerId) || (e.add(n.composerId), n.requestComposerUnload().catch(Sr));
          super.dispose();
        }
        _disposeAndReport(t) {
          for (const e of lns(t)) Sr(e);
        }
      }, Cn(TZa, oYm, 1), uns = class {
        constructor() {
          this.capabilitiesMap = {};
        }
        static registerCapability(e, n) {
          this.INSTANCE.capabilitiesMap[e] = n;
        }
        static getCapabilities(e, n, i) {
          let r = [];
          if (i?.forceCapabilities !== void 0) r = i.forceCapabilities.map(a => ({
            type: a,
            data: mTi[a]
          }));else {
            const a = (i?.savedCapabilityData || []).filter(c => qts.some(u => u === c.type)),
              l = qts.filter(c => !a.some(u => u.type === c)).map(c => ({
                type: c,
                data: mTi[c]
              }));
            r = [...a, ...l];
          }
          e.invokeFunction(a => a.get(cs).isGlass) && (r = r.filter(a => a.type !== lo.BACKGROUND_COMPOSER));
          const o = r.map(a => {
            try {
              const l = this.INSTANCE.capabilitiesMap[a.type];
              if (!l || !this.getSchema(a.type)) return;
              const d = {
                  ...this.INSTANCE.getDefaultDataForCapability(a.type),
                  ...(a.data || {})
                },
                h = rYm(e, l, n, d);
              return i?.providedHandle && h.setProvidedHandle(i.providedHandle), h;
            } catch (l) {
              e.invokeFunction(c => c.get(ES)).error(`[compsoerCapabilities] Error creating capability ${a.type}`, l);
              return;
            }
          }).filter(Ym);
          return rEk(o);
        }
        static getSchema(e) {
          return wZa[e];
        }
        static createInstance(e, n, i, r) {
          const s = this.INSTANCE.capabilitiesMap[i];
          if (!s) throw new Error(`No constructor found for capability type: ${i}`);
          return rYm(e, s, n, r);
        }
        getDefaultDataForCapability(e) {
          return mTi[e] || {};
        }
      }, uns.INSTANCE = new uns(), EZa = uns;
    }
  });
function aEk(t) {
  return t?.promptContextUsageTree !== void 0 || t?.breakdown !== void 0;
}
function lEk(t) {
  return t === void 0 || !aEk(t) ? t : new Z$o({
    usedTokens: t.usedTokens,
    maxTokens: t.maxTokens
  });
}
function HFe(t) {
  if (t === void 0) return;
  const e = lEk(t.tokenDetails),
    n = e !== t.tokenDetails;
  let i = !1,
    r = t.subagentStates;
  for (const [s, o] of Object.entries(t.subagentStates ?? {})) {
    const a = o.conversationState;
    if (a === void 0) continue;
    const l = HFe(a);
    l !== a && (i || (r = {
      ...t.subagentStates
    }, i = !0), r[s] = new VBt({
      ...o,
      conversationState: l
    }));
  }
  return !n && !i ? t : new mg({
    ...t,
    tokenDetails: e,
    subagentStates: r
  });
}
var bzt = L({
  "slimConversationStateForBubbleSnapshot.js"() {
    "use strict";

    E(), Su();
  }
});
function Nqe(t, e) {
  if (t.id === e.id) return !0;
  const n = t.skillFilename?.trim() ?? "",
    i = e.skillFilename?.trim() ?? "";
  return n.length > 0 && n === i;
}
function IZa(t) {
  return `${NZa}${t}`;
}
function aYm(t) {
  return `${LZa}${t.trim()}`;
}
function lYm(t) {
  const e = t.replace(/\\/g, "/");
  return e.includes("/.cursor/skills-cursor/") ? "builtin" : e.includes("/.cursor/plugins/") || e.includes("/.claude/plugins/") ? "plugin" : /^\/(?:Users|home)\/[^/]+\/\.(?:cursor|agents|codex|claude|grok)\/skills\//.test(e) || /^[A-Za-z]:\/Users\/[^/]+\/\.(?:cursor|agents|codex|claude|grok)\/skills\//i.test(e) ? "user" : e.includes("/.cursor/skills/") || e.includes("/.agents/skills/") || e.includes("/.codex/skills/") || e.includes("/.claude/skills/") || e.includes("/.grok/skills/") || e.startsWith(".cursor/skills/") || e.startsWith(".agents/skills/") || e.startsWith(".codex/skills/") || e.startsWith(".claude/skills/") || e.startsWith(".grok/skills/") ? "workspace" : "unknown";
}
function cEk(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function xZa(t) {
  if (typeof t != "string") return;
  const e = t.trim();
  return e.length > 0 ? e : void 0;
}
function uEk(t) {
  const e = t.frontmatter;
  if (!cEk(e)) return;
  const n = xZa(e.icon),
    i = xZa(e.color);
  return {
    badgeAppearance: {
      ...(n !== void 0 ? {
        icon: n
      } : {}),
      ...(i !== void 0 ? {
        colorId: i
      } : {})
    },
    body: t.body.trim()
  };
}
function cYm(t) {
  const e = xZa(t);
  if (!(e === void 0 || e.startsWith(LZa) || e.startsWith(NZa) || !/(?:^|[/\\])SKILL\.md$/.test(e))) return e;
}
function dEk(t) {
  const e = cYm(t.fullPath),
    n = e === void 0 ? "the skill" : JSON.stringify(e);
  return `Reminder: you are still in ${t.label} mode. Follow that mode's skill on this turn. Do not drop it because the request looks small or you already have context. Do not drift back to default agent behavior. If you cannot state the mode's hard rules, read ${n} before acting.`;
}
function uYm(t, e) {
  return {
    mode: t,
    lifecycle: "entered",
    customModeSessionId: e.createSessionId(),
    turnsInMode: 0
  };
}
function hEk(t, e) {
  return t == null ? null : uYm(t.mode, e);
}
function dYm(t) {
  return !t || t.lifecycle !== "entered" ? t : {
    ...t,
    lifecycle: "active"
  };
}
function hYm(t, e) {
  return {
    ...t,
    customModeSessionId: t.customModeSessionId ?? e.createSessionId(),
    turnsInMode: t.turnsInMode ?? 0
  };
}
function pEk(t, e) {
  const n = hYm(t, e);
  return {
    ...n,
    turnsInMode: n.turnsInMode + 1
  };
}
function AZa(t) {
  const e = cYm(t.fullPath),
    n = e === void 0 ? "Follow the attached skill" : `Follow the skill instructions in ${JSON.stringify(e)}`;
  return `The user has entered ${t.label} custom mode. ${n} until the user exits or switches modes. Do not drift back to default agent behavior.`;
}
function pYm(t) {
  return `The user has exited ${t.label} custom mode. Stop following that mode's skill. Continue without those constraints.`;
}
function RZa(t) {
  return {
    id: t.id,
    label: t.label,
    skillFilename: t.skillFilename
  };
}
function mEk(t) {
  const {
    committed: e,
    draft: n
  } = t;
  return n === null ? e == null ? {
    kind: "none"
  } : {
    kind: "exit",
    exited: RZa(e)
  } : e == null ? {
    kind: "enter",
    mode: n.mode
  } : Nqe(e, n.mode) ? {
    kind: "maintain",
    mode: n.mode,
    reminder: n.lifecycle === "entered" ? "entry" : "active"
  } : {
    kind: "switch",
    exited: RZa(e),
    mode: n.mode
  };
}
function fEk(t, e) {
  return e === "entry" ? AZa(t) : dEk(t);
}
function gEk(t) {
  switch (t.kind) {
    case "none":
      return;
    case "enter":
      return AZa(t.mode);
    case "maintain":
      return fEk(t.mode, t.reminder);
    case "exit":
      return pYm(t.exited);
    case "switch":
      return [pYm(t.exited), AZa(t.mode)].join(`

`);
  }
}
function PZa(t) {
  if (t.draft === null) return null;
  const e = t.draft.mode,
    n = t.committed;
  return n != null && n.id === e.id && n.label === e.label && n.skillFilename === e.skillFilename ? n : MZa(e);
}
function MZa(t) {
  return RZa(t);
}
function mYm(t) {
  return t.activeCustomMode?.lifecycle === "active" ? MZa(t.activeCustomMode.mode) : t.pendingExitedCustomMode != null ? MZa(t.pendingExitedCustomMode) : null;
}
function yzt(t) {
  return {
    activeCustomMode: t.activeCustomMode ?? null,
    pendingExitedCustomMode: t.pendingExitedCustomMode ?? null,
    committedCustomMode: t.committedCustomMode ?? mYm({
      activeCustomMode: t.activeCustomMode,
      pendingExitedCustomMode: t.pendingExitedCustomMode
    })
  };
}
function vEk(t, e) {
  const n = yzt(t);
  return e === void 0 ? n : {
    activeCustomMode: e.activeCustomMode ?? null,
    pendingExitedCustomMode: e.pendingExitedCustomMode ?? null,
    committedCustomMode: n.committedCustomMode
  };
}
function _Ek(t) {
  return t.activeCustomMode == null && t.pendingExitedCustomMode == null;
}
function DZa(t) {
  return {
    id: t.id,
    label: t.label,
    source: t.source,
    sourcePath: t.sourcePath,
    sourceHash: t.sourceHash,
    managedSkillId: t.managedSkillId,
    pluginId: t.pluginId,
    pluginSnapshotToken: t.pluginSnapshotToken
  };
}
function bEk(t) {
  const e = t.sourcePath ?? (t.fullPath !== void 0 && t.fullPath.length > 0 ? t.fullPath : void 0);
  return new NTr(DZa({
    id: t.id,
    label: t.label,
    source: t.source ?? Yde.AGENT_SKILL,
    sourcePath: e,
    sourceHash: t.sourceHash,
    managedSkillId: t.managedSkillId,
    pluginId: t.pluginId,
    pluginSnapshotToken: t.pluginSnapshotToken
  }));
}
function yEk(t) {
  if (t.isSimulatedMessage !== !0) {
    if (t.activeCustomMode != null) return new tvn({
      intent: {
        case: "enter",
        value: bEk(t.activeCustomMode.mode)
      }
    });
    if (t.pendingExitedCustomMode != null) return new tvn({
      intent: {
        case: "exit",
        value: new FTr({
          nextMode: t.nextMode,
          exitedMode: new OTr({
            id: t.pendingExitedCustomMode.id,
            label: t.pendingExitedCustomMode.label
          })
        })
      }
    });
  }
}
var NZa,
  LZa,
  Szt = L({
    "index.ts"() {
      E(), Su(), NZa = "custom-mode:", LZa = "unhydrated:";
    }
  }),
  fTi = {};
fa(fTi, {
  AGENT_ARTIFACT_PREFIX: () => hTt,
  AGENT_BUBBLE_CHECKPOINT_PREFIX: () => kzt,
  AGENT_CHECKPOINT_PREFIX: () => gTi,
  AGENT_KV_PREFIX: () => nxn,
  ComposerBlobStore: () => UD
});
async function fYm(t, e, n, i) {
  const r = performance.now(),
    s = Date.now();
  try {
    return await i();
  } finally {
    const o = performance.now() - r;
    o > n && VVm(t.withName(`${e}.slow`), {
      startTime: s,
      attributes: {
        durationMs: o,
        slowThresholdMs: n
      }
    }, s + o);
  }
}
var nxn,
  gTi,
  kzt,
  hTt,
  gYm,
  vYm,
  _Ym,
  UD,
  cG = L({
    "composerBlobStore.js"() {
      "use strict";

      E(), TE(), Ef(), za(), nxn = "agentKv:blob:", gTi = "agentKv:checkpoint:", kzt = "agentKv:bubbleCheckpoint:", hTt = "agentKv:artifact:", gYm = 16, vYm = 250, _Ym = 500, UD = class {
        constructor(t, e) {
          this.storageService = t, this.conversationId = e, this._pendingBlobWrites = new Map(), this._blobFlushInProgress = !1, this._blobFlushRequested = !1;
        }
        keyFor(t) {
          return `${nxn}${av(t)}`;
        }
        async getBlob(t, e) {
          return fYm(t, "ComposerBlobStore.getBlob", vYm, async () => {
            const n = this.keyFor(e);
            this._pendingBlobWrites.has(n) && (await this.flush(t));
            const i = await this.storageService.cursorDiskKVGetBinary(n);
            if (i !== void 0) return i.length === 1 && i[0] === 0 ? new Uint8Array(0) : i;
            const r = await this.storageService.cursorDiskKVGet(n);
            if (r) try {
              const s = oie(r);
              return s.length === 1 && s[0] === 0 ? new Uint8Array(0) : s;
            } catch {
              return;
            }
          });
        }
        async setBlob(t, e, n) {
          await fYm(t, "ComposerBlobStore.setBlob", _Ym, async () => {
            const i = this.keyFor(e);
            await this.enqueueBlobWrite(i, n);
          });
        }
        async setBlobLocallyOnly(t, e, n) {
          return Promise.resolve();
        }
        requireConversationId() {
          if (!this.conversationId) throw new Error("Conversation ID is required");
          return this.conversationId;
        }
        async getLatestCheckpointPointer() {
          const t = await this.storageService.cursorDiskKVGet(`${gTi}${this.requireConversationId()}`);
          return t ? oie(t) : void 0;
        }
        async getBubbleCheckpoint(t) {
          const e = await this.storageService.cursorDiskKVGet(`${kzt}${this.requireConversationId()}:${t}`);
          return e ? oie(e) : void 0;
        }
        async flush(t) {
          this._blobFlushTimer !== void 0 && (clearTimeout(this._blobFlushTimer), this._blobFlushTimer = void 0), await this.flushPendingBlobWrites();
        }
        async clearLegacyCheckpoints() {
          this.conversationId && (await Promise.all([this.storageService.cursorDiskKVClearPrefix(`${gTi}${this.conversationId}`), this.storageService.cursorDiskKVClearPrefix(`${kzt}${this.conversationId}:`)]));
        }
        enqueueBlobWrite(t, e) {
          return new Promise((n, i) => {
            const r = this._pendingBlobWrites.get(t),
              s = Ar.wrap(new Uint8Array(e));
            r ? this._pendingBlobWrites.set(t, {
              value: s,
              resolvers: [...r.resolvers, n],
              rejecters: [...r.rejecters, i]
            }) : this._pendingBlobWrites.set(t, {
              value: s,
              resolvers: [n],
              rejecters: [i]
            }), this.scheduleBlobFlush();
          });
        }
        scheduleBlobFlush() {
          this._blobFlushTimer === void 0 && (this._blobFlushTimer = setTimeout(() => {
            this._blobFlushTimer = void 0, this.flushPendingBlobWrites();
          }, gYm));
        }
        async flushPendingBlobWrites() {
          if (this._blobFlushInProgress) {
            this._blobFlushRequested = !0, await this._blobFlushPromise;
            return;
          }
          this._blobFlushInProgress = !0;
          let t;
          this._blobFlushPromise = new Promise(e => {
            t = e;
          });
          try {
            do {
              if (this._blobFlushRequested = !1, this._pendingBlobWrites.size === 0) continue;
              const e = [...this._pendingBlobWrites.entries()];
              this._pendingBlobWrites.clear();
              try {
                await this.storageService.cursorDiskKVSetBinaryBatch(e.map(([n, i]) => [n, i.value.buffer]));
                for (const [, n] of e) for (const i of n.resolvers) i();
              } catch (n) {
                for (const [, i] of e) for (const r of i.rejecters) r(n);
              }
            } while (this._blobFlushRequested || this._pendingBlobWrites.size > 0);
          } finally {
            this._blobFlushInProgress = !1, this._blobFlushPromise = void 0, t();
          }
        }
      };
    }
  });
function dns(t, e) {
  const n = t.trim();
  if (!(!n || e.length === 0)) {
    if (bYm(e, n) !== void 0) return n;
    for (const i of SEk(n)) if (bYm(e, i) !== void 0) return i;
    return kEk(e, n);
  }
}
function bYm(t, e) {
  for (const n of t) if (n.id === e) return n;
}
function SEk(t) {
  switch (t) {
    case "composer-2":
      return ["grok-composer-2"];
    case "composer-2.5":
      return ["grok-composer-2.5"];
    default:
      return [];
  }
}
function kEk(t, e) {
  const n = yYm(t, e, wEk);
  if (n.length > 0) return SYm(n);
  const i = yYm(t, e, CEk);
  return SYm(i);
}
function yYm(t, e, n) {
  const i = [];
  for (const r of t) n(e, r.id) && i.push(r.id);
  return i;
}
function SYm(t) {
  if (t.length === 1) return t[0];
}
function wEk(t, e) {
  if (e === t) return !1;
  const n = hns(t);
  return hns(e) === n;
}
function CEk(t, e) {
  const n = hns(t),
    i = hns(e),
    r = i.slice(n.length + 1);
  return i.startsWith(`${n}-`) && TEk(r);
}
function TEk(t) {
  const e = t.split("-")[0];
  return kYm.has(e);
}
function hns(t) {
  const e = t.lastIndexOf("/");
  return e === -1 ? t : t.slice(e + 1);
}
var kYm,
  wYm = L({
    "localProviderModelMatch.js"() {
      "use strict";

      E(), kYm = new Set(["preview"]);
    }
  });
function ixn(t, e) {
  if (e.length === 0) return t.map(r => r.name);
  const n = e.map(r => ({
      id: r
    })),
    i = [];
  for (const r of t) (r.name === "default" || EYm(r, n)) && i.push(r.name);
  return i;
}
function CYm(t, e) {
  if (e.length === 0 || t.name === "default") return !0;
  const n = e.map(i => ({
    id: i
  }));
  return EYm(t, n);
}
function EEk(t, e, n) {
  if (e.length === 0) return [];
  const i = t.filter(u => u.defaultOn !== !1 && u.namedModelSectionIndex !== void 0),
    r = i.map(u => u.namedModelSectionIndex).filter(u => u !== void 0),
    s = Math.min(...r),
    o = i.filter(u => u.namedModelSectionIndex === s),
    a = e.map(u => ({
      id: u
    })),
    l = [],
    c = new Set();
  for (const u of o) {
    const d = IYm(u, a);
    d === void 0 || c.has(d) || (c.add(d), l.push(d));
  }
  return l.length === 0 && n.promoteAllWithoutOverlap() ? [...e] : l;
}
function pns(t, e) {
  const n = e !== void 0 && e.length > 0 ? ixn(t, e) : t.map(i => i.name);
  return IEk(n);
}
function mns(t, e, n) {
  if (n === void 0 || !e.includes(n)) return;
  const i = t?.trim();
  if (i === void 0 || i.length === 0 || i === "default") return n;
  if (!e.includes(i)) return TYm(i) ? n : void 0;
  const r = fns(i),
    s = fns(n);
  if (!(r === void 0 || s === void 0)) return xYm(r, s) < 0 ? n : void 0;
}
function TYm(t) {
  return t !== void 0 && fns(t.trim()) !== void 0;
}
function wzt(t, e) {
  const n = new Set();
  Lqe(n, t.name), Lqe(n, t.serverModelName), Lqe(n, t.clientDisplayName);
  for (const i of t.idAliases ?? []) Lqe(n, i);
  for (const i of t.legacySlugs ?? []) Lqe(n, i);
  for (const i of n) if (e(i)) return !0;
  return !1;
}
function EYm(t, e) {
  return IYm(t, e) !== void 0;
}
function IYm(t, e) {
  const n = new Set();
  Lqe(n, t.name), Lqe(n, t.serverModelName), Lqe(n, t.clientDisplayName);
  for (const i of t.legacySlugs ?? []) Lqe(n, i);
  for (const i of t.idAliases ?? []) Lqe(n, i);
  for (const i of n) {
    const r = dns(i, e);
    if (r !== void 0) return r;
  }
}
function IEk(t) {
  let e;
  for (const n of t) {
    const i = n.trim(),
      r = fns(i);
    if (r === void 0) continue;
    if (e === void 0) {
      e = {
        id: i,
        version: r
      };
      continue;
    }
    const s = xYm(r, e.version);
    (s > 0 || s === 0 && i.length < e.id.length) && (e = {
      id: i,
      version: r
    });
  }
  return e?.id;
}
function fns(t) {
  return /(?:^|-)composer-(\d+(?:\.\d+)*)(?=$|[^0-9.])/u.exec(t)?.[1].split(".").map(n => Number.parseInt(n, 10));
}
function xYm(t, e) {
  const n = Math.max(t.length, e.length);
  for (let i = 0; i < n; i++) {
    const r = t[i] ?? 0,
      s = e[i] ?? 0;
    if (r !== s) return r - s;
  }
  return 0;
}
function Lqe(t, e) {
  const n = e?.trim();
  n && t.add(n);
}
var AYm,
  rxn = L({
    "localProviderModelEnrichment.js"() {
      "use strict";

      E(), wYm(), AYm = "glass_local_ollama";
    }
  });
function RYm(t, e, n = Rl.localMode) {
  return n && e.length > 0 ? ixn(t, e) : t.map(i => i.name);
}
function PYm(t) {
  const {
    currentModelConfig: e,
    migratedModelConfig: n
  } = t;
  return {
    modelName: n.modelName,
    selectedModels: n.selectedModels,
    ...(n.maxMode !== e.maxMode ? {
      maxMode: n.maxMode
    } : {})
  };
}
function OZa(t) {
  const {
      modelConfig: e,
      catalogModels: n,
      availableModelIds: i,
      isModelBlocked: r,
      isMigrationEnabled: s
    } = t,
    o = e.selectedModels;
  if (!(o != null && o.length > 0 ? o.length === 1 && o[0]?.modelId === "default" : e.modelName === "default")) return e;
  const l = n.find(u => u.name === "auto-smart" && u.legacySlugs?.includes("default"));
  if (l === void 0 || !i.includes(l.name) || wzt(l, r)) return e;
  const c = l?.variants?.find(u => u.parameterValues.some(d => d.id === "optimize_for" && d.value === "cost"));
  return c === void 0 || !s() ? e : {
    ...e,
    modelName: l.name,
    maxMode: c.isMaxMode ?? !1,
    selectedModels: [{
      modelId: l.name,
      parameters: c.parameterValues.map(u => ({
        id: u.id,
        value: u.value
      }))
    }]
  };
}
var FZa,
  BZa = L({
    "autoSmartModelMigration.js"() {
      "use strict";

      E(), ym(), rxn(), FZa = "migrate_default_model_config_to_auto_smart_cost";
    }
  });
function MYm(t) {
  const {
      modelConfig: e,
      modelConfigService: n,
      availableModelIds: i,
      isModelBlocked: r,
      isAutoSmartCostMigrationEnabled: s
    } = t,
    o = n.fixupModelConfigForCurrentFlag(e);
  return OZa({
    modelConfig: o,
    catalogModels: n.getAvailableDefaultModels(),
    availableModelIds: i,
    isModelBlocked: r,
    isMigrationEnabled: s
  });
}
function xEk(t, e) {
  const n = [];
  for (const i of t) {
    if (i.grouping?.summarizationAborted !== !0) continue;
    const r = e[i.bubbleId];
    r !== void 0 && r.summarizationAborted !== !0 && (r.summarizationAborted = !0, n.push(r));
  }
  return n;
}
function AEk(t, e) {
  if (t !== void 0) for (const n of t) {
    const i = e[n.bubbleId];
    if (i === void 0 || i.isPlaceholder === !0) continue;
    const r = Nts(i);
    ZCi(n.grouping, r) || (n.grouping = r);
  }
}
async function REk(t, e) {
  try {
    let n = t;
    if ("_v" in n && n._v >= 2) {
      const {
          messages: o,
          hasCorruptedCheckpoints: a
        } = await e.composerMessageStorageService.getInitialMessages(n.composerId, n.fullConversationHeadersOnly),
        l = {};
      for (const u of o) l[u.bubbleId] = u;
      const c = xEk(n.fullConversationHeadersOnly ?? [], l);
      for (const u of c) try {
        await e.composerMessageStorageService.storeMessage(n.composerId, u, void 0, {
          suppressPersistEvent: !0
        });
      } catch (d) {
        e.composerLogService?.error("[composerMigrations] failed to persist reconciled summarizationAborted mark", d);
      }
      n.conversationMap = l, a && (n.hasCorruptedCheckpoints = !0);
    }
    const r = QYm.sort((o, a) => o.version - a.version);
    for (const o of r) if (o.check(n)) {
      try {
        n = await o.migrate(n, e);
      } catch (a) {
        const l = `error with migration ${o.version}: ${a}`;
        throw e.composerLogService?.error(l), new Error(l);
      }
      n._v = o.version;
    }
    const s = n;
    return s.unifiedMode && typeof s.unifiedMode == "string" && (s.unifiedMode = s.unifiedMode.toLowerCase()), s.unifiedMode === "background" && (s.unifiedMode = "agent"), s.modelConfig && (s.modelConfig = MYm({
      modelConfig: s.modelConfig,
      modelConfigService: e.modelConfigService,
      availableModelIds: e.availableModelIds,
      isModelBlocked: e.isModelBlocked,
      isAutoSmartCostMigrationEnabled: e.isAutoSmartCostMigrationEnabled
    })), AEk(s.fullConversationHeadersOnly, s.conversationMap ?? {}), s;
  } catch (n) {
    const i = `[composerMigrations] error migrating composer instance data: ${n}`;
    throw e.composerLogService?.error(i), new Error(i);
  }
}
function PEk(t, e) {
  const n = JSON.parse(t);
  return Object.fromEntries(Object.entries(n).map(([i, r]) => [i, WKm(r, e)]));
}
function MEk(t, e) {
  let n;
  try {
    if (n = PEk(t, e), typeof n != "object") throw new Error("[composer] unable to parse bubbleDataMap");
    for (const [i, r] of Object.entries(n)) GKm(r, e);
    return n;
  } catch (i) {
    return e?.error("[composer] unable to parse bubbleDataMap", i), {};
  }
}