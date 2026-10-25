function SM_(e) {
  return {
    modelId: e.experimentalModelId,
    displayName: e.experimentalModelDisplayName ?? e.experimentalModelId
  };
}
function PFh(e, t, n) {
  return !e || !t.modelId ? !1 : n !== !0;
}
function kM_(e, t) {
  return e && !!t.modelId;
}
function wM_(e) {
  return e.suppressed === !0 ? {
    showToggle: !1,
    isEnabled: !1
  } : {
    showToggle: kM_(e.gateEnabled, e.catalog),
    isEnabled: PFh(e.gateEnabled, e.catalog, e.optOut)
  };
}
function CM_(e, t, n, i) {
  e.setModelConfigForComposer(t, {
    useExperimentalModelOptOut: n ? !0 : void 0
  }, i);
}
function LFh(e) {
  if (!("useExperimentalModelOptOut" in e)) return e;
  const {
    useExperimentalModelOptOut: t,
    ...n
  } = e;
  return n;
}
function TM_(e, t) {
  if (!PFh(t.gateEnabled, t.catalog, e.useExperimentalModelOptOut) || !t.catalog.modelId) return e;
  const n = t.catalog.modelId;
  return {
    ...e,
    modelName: n,
    selectedModels: [{
      modelId: n,
      parameters: []
    }],
    maxMode: !1
  };
}
var _Do = W({
  "experimentalModelConfig.js"() {
    "use strict";

    I();
  }
});
function NFh(e) {
  const t = e.trim(),
    n = OFh.test(t) ? t : `https://${t}`;
  let i;
  try {
    i = new URL(n);
  } catch {
    return;
  }
  const r = i.hostname.toLowerCase();
  if (r !== "localhost" && r !== "127.0.0.1") return;
  const s = i.pathname.replace(/\.git\/?$/i, "").split("/").filter(Boolean),
    o = s.length === 3 && s[0]?.toLowerCase() === "git",
    a = s.length === 2 && s[0]?.toLowerCase() !== "git";
  if (o && s[1] && s[2]) return {
    owner: s[1],
    name: s[2]
  };
  if (a && s[0] && s[1]) return {
    owner: s[0],
    name: s[1]
  };
}
function iTt(e) {
  const t = SDo.get(e);
  if (t !== void 0) return t;
  const n = EM_(e);
  return SDo.set(e, n), n;
}
function EM_(e) {
  const t = e.trim();
  if (t === "") return "";
  const n = NFh(t);
  if (n !== void 0) return `${n.owner}/${n.name}`;
  const i = Vwn(t);
  if (i !== void 0) return i;
  try {
    return new URL(t).pathname.slice(1).replace(/\.git$/, "");
  } catch {
    return t.split("/").slice(-2).join("/").replace(/\.git$/, "") || t;
  }
}
function IM_(e) {
  return Vwn(e) === "undefined/undefined";
}
function bDo(e, t) {
  if (hp(e)) return _o(e.uri);
  if (mk(e)) {
    const n = t ? Ae.parse(t) : e.configPath,
      i = _o(n);
    return i.endsWith(ove) ? i.slice(0, -ove.length) : i;
  }
  return "Home";
}
function F8(e) {
  if (!e) return !1;
  let t;
  return hp(e) ? t = e.uri : mk(e) && (t = e.configPath), !t || t.scheme !== ft.vscodeRemote ? !1 : !!yR(t.authority);
}
function yDo(e, t = Date.now()) {
  if (!e) return "";
  let n = t - e;
  n < 0 && (n = 0);
  const i = Math.floor(n / 1e3);
  if (i < 3600) return `${Math.max(1, Math.floor(i / 60))}m`;
  if (i < 86400) return `${Math.floor(i / 3600)}h`;
  const r = Math.floor(i / 86400);
  return r < 30 ? `${r}d` : r < 365 ? `${Math.floor(r / 30)}mo` : `${Math.floor(r / 365)}y`;
}
var OFh,
  SDo,
  fB = W({
    "displayHelpers.js"() {
      "use strict";

      I(), Sc(), A_(), lc(), hi(), Ui(), Qt(), di(), OFh = /^[a-z][a-z0-9+.-]*:\/\//i, SDo = new ug(512);
    }
  }),
  xM_ = W({
    "lazyLocalAgentEnvironment.js"() {
      "use strict";

      I(), we(), L1(), nNh(), Yw();
    }
  });
function AM_(e) {
  return e.replace(/[\u0000-\u001f]/g, " ").trim();
}
var rTt,
  kDo,
  RM_,
  FFh,
  MM_,
  BFh,
  DM_,
  Mir = W({
    "conversationSearchProcess.js"() {
      "use strict";

      I(), Fo(), rTt = {
        request: "vscode:createConversationSearchProcessConnection",
        response: "vscode:createConversationSearchProcessConnectionResult"
      }, kDo = {
        search: "conversationSearch.search"
      }, RM_ = 256 * 1024, FFh = 1e4, MM_ = 512 * 1024, BFh = `
`, DM_ = 600 * 1e3;
    }
  });
function PM_(e, t) {
  if (e === t) return !0;
  if (e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) {
    const i = e[n],
      r = t[n];
    if (i.branchName !== r.branchName || i.lastInteractionAt !== r.lastInteractionAt) return !1;
  }
  return !0;
}
function LM_(e, t) {
  const n = new Map((e ?? []).map(o => [o.repoPath, o])),
    i = [];
  let r = !1;
  for (const o of t) {
    const a = n.get(o.repoPath);
    a ? (a.repoUrl.value !== o.repoUrl.value && (a.repoUrl.set(o.repoUrl.value), r = !0), a.activeBranchName.value !== o.activeBranchName.value && a.activeBranchName.set(o.activeBranchName.value), PM_(a.branches.value, o.branches.value) || a.branches.set(o.branches.value), i.push(a)) : i.push(o);
  }
  return e !== void 0 && e.length === i.length && e.every((o, a) => o === i[a]) ? {
    rows: e,
    didReplaceList: !1,
    didUpdateRepoUrls: r
  } : {
    rows: i,
    didReplaceList: !0,
    didUpdateRepoUrls: r
  };
}
function UFh(e) {
  const t = FC(e.activeBranchName),
    n = t ? [{
      branchName: t,
      lastInteractionAt: e.activeBranchLastInteractionAt ?? 0
    }] : [],
    i = new Map();
  for (const s of e.branchesByRepo ?? []) {
    const o = s.repoUrl ? BM(s.repoUrl) : void 0,
      a = FC(s.branchName);
    !o || !a || i.has(o) || i.set(o, {
      branchName: a,
      lastInteractionAt: s.lastInteractionAt ?? e.activeBranchLastInteractionAt ?? 0
    });
  }
  return e.normalizedRepoUrls.filter(s => !IM_(s)).map((s, o) => {
    const a = i.get(BM(s));
    return {
      repoPath: o === 0 ? e.workspaceRootPath : `${e.workspaceRootPath}#repo-${o}`,
      repoUrl: new zd(s),
      activeBranchName: new zd(a?.branchName ?? (o === 0 ? t : void 0)),
      branches: new zd(a ? [a] : o === 0 ? n : [])
    };
  });
}
function NM_(e, t) {
  return FM_(HFh, e, OM_).subscribe(t);
}
function OM_(e) {
  return [e.repoUrl, e.activeBranchName, e.branches];
}
function FM_(e, t, n) {
  let i = e.get(t);
  return i || (i = new WFh(t, n), e.set(t, i)), i;
}
function BM_(e) {
  return $Fh(e).join(", ");
}
function UM_(e) {
  return $Fh(e).join(BFh);
}
function $Fh(e) {
  const t = new Set();
  for (const n of e) {
    const i = AM_(n.activeBranchName.value ?? "");
    i && t.add(i);
  }
  return [...t];
}
var HFh,
  WFh,
  Dir = W({
    "trackedGitRepoHeader.js"() {
      "use strict";

      I(), we(), Mir(), Kw(), fB(), E6n(), L1(), HFh = new WeakMap(), WFh = class {
        constructor(e, t) {
          this.trackedGitRepos = e, this.selectRowReactives = t, this.callbacks = new Set(), this.subsByRow = $O(new fo()), this.listSub = $O(new on()), this.teardownVersion = 0, this.emit = () => {
            for (const n of [...this.callbacks]) this.callbacks.has(n) && n.callback();
          };
        }
        subscribe(e) {
          const t = {
            callback: e
          };
          return this.callbacks.add(t), this.teardownVersion++, this.ensureAttached(), {
            dispose: () => {
              this.callbacks.delete(t) && this.scheduleTeardownIfUnused();
            }
          };
        }
        ensureAttached() {
          this.listSub.value || (this.listSub.value = this.trackedGitRepos.onChange(() => {
            this.reconcileRows(), this.emit();
          }), this.reconcileRows());
        }
        scheduleTeardownIfUnused() {
          if (this.callbacks.size > 0) return;
          const e = ++this.teardownVersion;
          queueMicrotask(() => {
            this.callbacks.size > 0 || this.teardownVersion !== e || (this.listSub.clear(), this.subsByRow.clearAndDisposeAll());
          });
        }
        subscribeRow(e) {
          this.subsByRow.set(e, T_(...this.selectRowReactives(e).map(t => t.onChange(this.emit))));
        }
        reconcileRows() {
          const e = new Set(this.trackedGitRepos.value);
          if (e.size === this.subsByRow.size) {
            let t = !0;
            for (const n of e) if (!this.subsByRow.has(n)) {
              t = !1;
              break;
            }
            if (t) return;
          }
          for (const t of e) this.subsByRow.has(t) || this.subscribeRow(t);
          for (const t of [...this.subsByRow.keys()]) e.has(t) || this.subsByRow.deleteAndDispose(t);
        }
      };
    }
  });
async function Nit(e, t, n) {
  const i = e.workspace.value;
  if (i !== void 0) return i;
  if (n === void 0) return e.load(t);
  const r = await op(e.load(t), n);
  if (r === void 0) throw new jFh(n);
  return r;
}
function GFh(e) {
  return {
    get value() {
      return e.value?.object;
    },
    onChange(t) {
      return e.onChange(n => t(n?.object));
    }
  };
}
var jFh,
  f$e = W({
    "workspaceRefHelpers.js"() {
      "use strict";

      I(), gn(), jFh = class extends Error {
        constructor(e) {
          super(`Timed out resolving the agent workspace after ${e}ms`), this.timeoutMs = e, this.name = "WorkspaceResolutionTimeoutError";
        }
      };
    }
  }),
  A6n,
  R6n = W({
    "agentWorkspaceResolutionConstants.js"() {
      "use strict";

      I(), A6n = 3e4;
    }
  });
function aKt(e) {
  return e === sne;
}
function $M_(e) {
  return e.startsWith(VFh);
}
function HM_(e) {
  return e.startsWith(wDo) ? Kbn(e.slice(wDo.length)) : !1;
}
function cKt(e) {
  return aKt(e) || $M_(e) || HM_(e);
}
function OuC(e) {
  return e;
}
function FuC(e) {
  return e;
}
var sne,
  VFh,
  wDo,
  vEe = W({
    "draftIds.js"() {
      "use strict";

      I(), eo(), sne = "empty-state-draft", VFh = "tile-draft-", wDo = "draft-";
    }
  });
function WM_(e, t) {
  const n = t.text ?? "";
  e.setData("conversationMap", {}), e.setData("fullConversationHeadersOnly", []), e.setData("status", "none"), e.setData("generatingBubbleIds", []), e.setData("chatGenerationUUID", void 0), e.setData("text", n), e.setData("richText", t.richText ?? n), e.setData("context", PI(t.context)), e.setData("submitErrorDetails", t.errorDetails);
}
var GM_,
  CDo = W({
    "draftAgentRepositoryService.js"() {
      "use strict";

      I(), gn(), bu(), we(), ti(), E1(), Qt(), di(), Kw(), eo(), lL(), iT(), If(), Ytr(), d0(), ZG(), jl(), Lit(), $zi(), Xa(), Vn(), ezt(), Kzt(), Ktr(), eh(), Ks(), _Do(), TMo(), a9(), fB(), L1(), Wbe(), xM_(), Dir(), f$e(), Yw(), FR(), wo(), H2(), nne(), rEe(), K7e(), Tu(), Wi(), Sc(), Her(), R6n(), vEe(), vEe(), GM_ = new zd(!0);
    }
  });
function qFh(e) {
  const t = e?.trim();
  if (!(!t || t === "main")) return t;
}
var Pir,
  M6n = W({
    "branchMetadataService.js"() {
      "use strict";

      I(), nt(), L1(), Pir = Zu("branchMetadataService");
    }
  }),
  B8,
  D6n,
  Lir,
  QG = W({
    "glassActiveAgentService.js"() {
      "use strict";

      I(), nt(), B8 = Zu("glassActiveAgentService"), D6n = "cursor/glass.lastRealAgent", Lir = "cursor/glass.skipPersistAdopt";
    }
  }),
  zFh,
  KFh,
  YFh,
  XFh,
  jM_ = W({
    "reasonedAbortController.js"() {
      "use strict";

      I(), ii(), zFh = class extends AbortController {
        constructor(e, t, n = 1, i) {
          super(), this._logKey = e, this._structuredLogger = t, this._samplingRate = n, this._metadata = i, this.signal.addEventListener("abort", () => this._logAbortEvent(), {
            once: !0
          });
        }
        abort(e) {
          this.signal.aborted || (this._reason = e, super.abort(e));
        }
        getReason() {
          return this._reason;
        }
        _logAbortEvent() {
          if (Math.random() >= this._samplingRate) return;
          const e = {
            reason: this._reason || "unknown",
            ...(this._metadata || {})
          };
          this._structuredLogger.info(this._logKey, "abort_controller_aborted", e);
        }
      }, KFh = class {
        constructor(e) {
          this._structuredLogger = e;
        }
        create(e, t, n = 1) {
          const i = typeof n == "number" && n >= 0 && n <= 1 ? n : 1;
          return new zFh(e, this._structuredLogger, i, t);
        }
      }, YFh = AbortController, XFh = class extends YFh {
        abort(e) {
          if (e !== void 0 && d4g() && J9c()) {
            const t = new Error().stack ?? "";
            Ues.some(n => t.includes(n)) && console.trace("[AbortController.abort]", e);
          }
          super.abort(e);
        }
      }, globalThis.AbortController = XFh;
    }
  });
function VM_(e, t) {
  return t ? e.slice(t.startIndexInclusive ?? 0, t.endIndexExclusive ?? e.length) : e;
}
function ZFh(e, t) {
  for (let n = e.length - 1; n >= 0; n--) {
    const i = e[n];
    if (i.grouping?.toolCallId === t) return i.bubbleId;
  }
}
function QFh(e, t) {
  const n = [];
  for (const i of e) i.grouping?.toolCallId === t && n.push(i.bubbleId);
  return n;
}
function TDo(e, t, n) {
  return VM_(e, n).filter(i => i.grouping?.toolFormerTool === t).map(i => i.bubbleId);
}
function qM_(e) {
  let t = e.length - 1;
  for (; t >= 0;) {
    const i = e[t];
    if (i.grouping?.toolFormerTool === void 0 && i.grouping?.isRenderable === !1) {
      t--;
      continue;
    }
    break;
  }
  const n = [];
  for (let i = t; i >= 0; i--) {
    const r = e[i],
      s = r.grouping?.toolFormerTool;
    if (s === void 0) break;
    s === ct.TASK_V2 && n.push(r.bubbleId);
  }
  return n.reverse();
}
function zM_(e, t) {
  const n = e.findIndex(i => i.bubbleId === t);
  return n === -1 ? [] : e.slice(n).map(i => i.bubbleId);
}
function KM_(e) {
  return e.map(t => t.bubbleId);
}
var JFh,
  Oit = W({
    "conversationHeaderQueries.js"() {
      "use strict";

      I(), Nu(), uu(), JFh = new Set([ct.MCP, ct.CALL_MCP_TOOL, ct.LIST_MCP_RESOURCES, ct.READ_MCP_RESOURCE]);
    }
  });
function uae(e) {
  return e.answers.some(t => t.selectedOptionIds.length > 0 || (t.freeformText?.trim().length ?? 0) > 0);
}
function EDo(e) {
  return e.runAsync ? new tbe({
    title: e.title,
    questions: e.questions,
    runAsync: !1
  }) : e;
}
function YM_(e) {
  const t = e.toLowerCase().trim();
  return t === "other" || t.startsWith("other:") || t.startsWith("other -") || t.startsWith("other (");
}
function IDo(e) {
  return e.filter(t => !YM_(t.label));
}
function XM_(e, t, n) {
  const i = e.includes(t);
  return n ? i ? e.filter(r => r !== t) : [...e, t] : i ? [] : [t];
}
function e3h(e) {
  return e === "Enter";
}
function t3h(e, t) {
  return e.every(n => (t[n.id]?.length ?? 0) > 0);
}
function ZM_(e, t) {
  return e.filter(n => (t[n.id]?.length ?? 0) > 0).length;
}
function QM_(e, t) {
  const n = e.findIndex(i => (t[i.id]?.length ?? 0) === 0);
  return n >= 0 ? n : 0;
}
function n3h(e, t, n) {
  const i = e.findIndex(s => s.id === t);
  let r = e.findIndex((s, o) => o <= i ? !1 : (n[s.id]?.length ?? 0) === 0);
  return r < 0 && (r = e.findIndex((s, o) => o >= i ? !1 : (n[s.id]?.length ?? 0) === 0)), r;
}
var WNe,
  lKt = W({
    "questionnaireUtils.js"() {
      "use strict";

      I(), uu(), WNe = "__freeform_other__";
    }
  });
function Nir(e) {
  const t = async i => {
      await e.composerChatService.submitChatMaybeAbortCurrent(e.handle.composerId, "", {
        isResume: !0,
        ignoreQueuing: !0,
        skipClearInput: !0,
        conversationActionOverride: i
      });
    },
    n = () => {
      const i = e.handle.data.conversationActionManager;
      return !!(i && !i.signal.aborted);
    };
  return {
    commit: i => ({
      kind: "local",
      persist: i,
      isLiveInteractionOpen: n,
      enqueueCompletion: async r => {
        const s = e.handle.data.conversationActionManager;
        if (s && !s.signal.aborted) {
          await s.submitConversationAction(r);
          return;
        }
        await t(r);
      }
    }),
    resume: t
  };
}
function xDo(e, t) {
  if (N6n.get(e)?.has(t)) return;
  let n = uKt.get(e);
  if (n?.has(t)) return;
  n || (n = new Map(), uKt.set(e, n));
  let i;
  const r = {
    released: new Promise(s => {
      i = s;
    }),
    resolveReleased: () => i()
  };
  return n.set(t, r), () => {
    n.get(t) === r && (n.delete(t), r.resolveReleased(), n.size === 0 && uKt.delete(e));
  };
}
function JM_(e, t) {
  return uKt.get(e)?.has(t) ?? !1;
}
async function eD_(e) {
  const {
    capability: t,
    toolCallId: n,
    stopWaiting: i,
    read: r
  } = e;
  for (;;) {
    if (N6n.get(t)?.has(n)) return;
    const s = xDo(t, n);
    if (s) try {
      return r();
    } finally {
      s();
    }
    const o = uKt.get(t).get(n);
    if (!(await Promise.race([o.released.then(() => !0), i.then(() => !1)]))) return;
  }
}
function Fit(e) {
  return e?.additionalData && "status" in e.additionalData ? e.additionalData.status : void 0;
}
function ADo(e) {
  const t = Fit(e);
  return t === "submitted" || t === "cancelled" || t === "skipped";
}
function tD_(e, t) {
  const n = e.getBubbleIdsByToolCallId(t);
  for (let i = n.length - 1; i >= 0; i--) if (ADo(e.getBubbleData(n[i]))) return n[i];
  return n.at(-1);
}
function P6n(e, t, n) {
  const i = e.getPendingDecisionBubbleIdForToolCall(t) ?? tD_(e, t),
    r = i ?? n;
  if (r === void 0) return;
  const s = e.getBubbleData(r);
  if (s?.tool === ct.ASK_QUESTION) return i !== void 0 || s.toolCallId === t ? {
    bubbleId: r,
    toolCallId: t,
    bubbleData: s
  } : void 0;
}
function Bit(e, t, n) {
  return P6n(e, n, t)?.bubbleId === t;
}
function Oir(e, t) {
  const n = e.questions ?? [];
  if (n.every(i => (t.selections[i.id]?.length ?? 0) > 0)) return new dte({
    answers: n.map(i => {
      const r = t.selections[i.id] ?? [],
        o = r.includes(WNe) ? (t.freeformTexts[i.id]?.trim() ?? "") || "Other" : "";
      return new q8i({
        questionId: i.id,
        selectedOptionIds: r.filter(a => a !== WNe),
        freeformText: o
      });
    })
  });
}
function nD_(e) {
  if (e.bubble?.tool !== ct.ASK_QUESTION) return;
  const t = e.bubble.result;
  if (t && uae(t)) return t;
  const n = e.bubble.additionalData,
    i = Oir(e.params, {
      selections: n?.currentSelections ?? {},
      freeformTexts: n?.freeformTexts ?? {},
      freeformRichTexts: n?.freeformRichTexts ?? {}
    });
  if (i && uae(i)) return i;
}
function RDo(e) {
  return new Coe({
    result: {
      case: "success",
      value: new MNn({
        answers: e.answers.map(t => ({
          questionId: t.questionId,
          selectedOptionIds: t.selectedOptionIds,
          freeformText: t.freeformText
        }))
      })
    }
  });
}
function L6n(e) {
  return new Coe({
    result: {
      case: "rejected",
      value: new DNn({
        reason: e
      })
    }
  });
}
function iD_(e) {
  return new yGt({
    title: e.title ?? "",
    questions: e.questions.map(t => ({
      id: t.id,
      prompt: t.prompt,
      allowMultiple: t.allowMultiple ?? !1,
      options: t.options.map(n => ({
        id: n.id,
        label: n.label
      }))
    })),
    runAsync: !1
  });
}
function i3h(e, t, n) {
  return new T1({
    action: {
      case: "asyncAskQuestionCompletionAction",
      value: new _eo({
        originalToolCallId: e,
        originalArgs: iD_(t),
        result: n
      })
    }
  });
}
function MDo(e, t, n) {
  return i3h(e, t, RDo(n));
}
function r3h(e, t, n) {
  return i3h(e, t, L6n(n));
}
function s3h(e) {
  const t = xDo(e.capability, e.toolCallId);
  if (!t) return !1;
  try {
    if (!Bit(e.capability, e.bubbleId, e.toolCallId)) return !1;
    const n = Fit(e.capability.getBubbleData(e.bubbleId));
    return n !== void 0 && n !== "pending" && n !== "loading" ? !1 : (e.capability.setBubbleDataOrThrow(e.bubbleId, {
      additionalData: {
        status: "pending",
        currentSelections: e.draft.selections,
        freeformTexts: e.draft.freeformTexts,
        freeformRichTexts: e.draft.freeformRichTexts
      }
    }), !0);
  } catch {
    return !1;
  } finally {
    t();
  }
}
function rD_(e, t) {
  const n = e.getBubbleData(t);
  return n?.tool !== ct.ASK_QUESTION ? {
    status: n?.status
  } : {
    additionalData: n.additionalData,
    result: n.result,
    status: n.status
  };
}
function sD_(e, t, n) {
  e.setBubbleDataOrThrow(t, {
    additionalData: n.additionalData,
    result: n.result,
    status: n.status
  }, {
    mergeAdditionalData: !1
  });
}
function oD_(e, t) {
  let n = N6n.get(e);
  n || (n = new Set(), N6n.set(e, n)), n.add(t);
}
function Fir(e, t) {
  const n = e.getBubbleData(t);
  n?.tool === ct.ASK_QUESTION && n.additionalData?.completionDelivered !== !0 && e.setBubbleDataOrThrow(t, {
    additionalData: {
      ...n.additionalData,
      completionDelivered: !0
    }
  });
}
function aD_(e) {
  return e.additionalData?.completionDelivered === !0 || !!e.additionalData?.answerBubbleId;
}
function cD_(e, t, n) {
  if (!Bit(e, t, n)) return !1;
  const i = e.getBubbleData(t),
    r = Fit(i);
  return i?.tool === ct.ASK_QUESTION && i.additionalData?.resultProvenance === void 0 && (r === "submitted" || r === "cancelled" || r === "error" || r === "skipped");
}
async function DDo(e) {
  const {
      capability: t,
      bubbleId: n,
      toolCallId: i,
      decision: r,
      commit: s
    } = e,
    o = r.kind === "answer" ? Oir(r.params, r.draft) : void 0;
  if (r.kind === "answer" && !o) return {
    kind: "invalid"
  };
  const a = xDo(t, i);
  if (!a) return {
    kind: "busy"
  };
  const c = rD_(t, n);
  try {
    if (!Bit(t, n, i)) return {
      kind: "stale"
    };
    const u = Fit(t.getBubbleData(n));
    if (u === "submitted" || u === "cancelled") return {
      kind: "stale"
    };
    const h = s.kind === "cloud" ? {
      resultProvenance: "unconfirmed-cloud-submission"
    } : {};
    if (r.kind === "answer" && o ? t.setBubbleDataOrThrow(n, {
      status: "completed",
      result: o,
      additionalData: {
        status: "submitted",
        currentSelections: r.draft.selections,
        freeformTexts: r.draft.freeformTexts,
        freeformRichTexts: r.draft.freeformRichTexts,
        skipReason: void 0,
        ...h
      }
    }) : t.setBubbleDataOrThrow(n, {
      status: "cancelled",
      additionalData: {
        status: "cancelled",
        skipReason: "user",
        ...h
      }
    }), s.kind === "local" ? await s.persist() : await s.enqueueResolution(o ? RDo(o) : L6n("User cancelled questionnaire")), !Bit(t, n, i)) return {
      kind: "stale"
    };
  } catch (u) {
    if (s.kind === "cloud" && cD_(t, n, i)) return {
      kind: "settled"
    };
    if (Bit(t, n, i)) try {
      sD_(t, n, c);
    } catch {
      oD_(t, i);
    }
    throw u;
  } finally {
    a();
  }
  if (s.kind === "cloud") return {
    kind: "settled"
  };
  if (t.getPendingDecisionBubbleIdForToolCall(i) !== void 0) return r.kind === "answer" ? t.acceptToolCall(i) : t.rejectToolCall(i, {
    skipReason: "user"
  }), {
    kind: "settled"
  };
  if (s.isLiveInteractionOpen?.()) return {
    kind: "settled"
  };
  const l = o ? MDo(i, r.params, o) : r3h(i, r.params, "User cancelled questionnaire");
  try {
    await s.enqueueCompletion(l), Fir(t, n);
  } catch {
    return {
      kind: "settled"
    };
  }
  return {
    kind: "settled"
  };
}
function o3h(e) {
  const t = new Set();
  let n = e.headers.length - 1;
  for (; n >= 0 && e.headers[n]?.type !== kr.HUMAN;) n -= 1;
  for (let i = n + 1; i < e.headers.length; i++) {
    const r = e.headers[i];
    if (!r) continue;
    const s = e.capability.getBubbleData(r.bubbleId);
    s?.tool === ct.ASK_QUESTION && s.toolCallId && aD_(s) && ADo(s) && t.add(s.toolCallId);
  }
  return t;
}
function lD_(e) {
  const t = e.bubble.toolCall?.tool;
  return e.linkedAnswerBubbleIds.has(e.bubbleId) || t?.case === "askQuestionToolCall" && !!t.value.args?.asyncOriginalToolCallId;
}
function uD_(e) {
  const t = [],
    n = new Set();
  for (const r of e.headers) {
    const s = e.capability.getBubbleData(r.bubbleId);
    s?.tool === ct.ASK_QUESTION && s.additionalData?.answerBubbleId && n.add(s.additionalData.answerBubbleId);
  }
  let i = e.headers.length - 1;
  for (; i >= 0 && e.headers[i]?.type !== kr.HUMAN;) i -= 1;
  for (let r = i + 1; r < e.headers.length; r++) {
    const s = e.headers[r];
    if (!s) continue;
    const o = e.capability.getBubbleData(s.bubbleId);
    o?.tool !== ct.ASK_QUESTION || !o.toolCallId || !o.params || lD_({
      bubbleId: s.bubbleId,
      bubble: o,
      linkedAnswerBubbleIds: n
    }) || e.completedToolCallIds.has(o.toolCallId) || JM_(e.capability, o.toolCallId) || o.additionalData?.resultProvenance === "unconfirmed-cloud-submission" || t.push({
      bubbleId: s.bubbleId,
      toolCallId: o.toolCallId,
      bubble: o
    });
  }
  return t;
}
function dD_(e, t) {
  const n = t.params;
  if (!n) return;
  const i = Fit(t);
  if (i === "submitted" && t.result && uae(t.result)) return MDo(e, n, t.result);
  const r = t.additionalData?.skipReason;
  if (!(i !== "cancelled" || r === "timeout" || r === "other")) return r3h(e, n, "User cancelled questionnaire");
}
function a3h(e) {
  const t = [];
  for (const {
    bubbleId: n,
    toolCallId: i,
    bubble: r
  } of uD_(e)) {
    const s = dD_(i, r);
    s && e.capability.getPendingDecisionBubbleIdForToolCall(i) === void 0 && Bit(e.capability, n, i) && t.push({
      bubbleId: n,
      toolCallId: i,
      action: s
    });
  }
  return t;
}
function hD_(e) {
  return a3h(e).length > 0;
}
async function pD_(e) {
  for (const {
    bubbleId: t,
    toolCallId: n,
    action: i
  } of a3h(e)) {
    if (!e.isCurrentGeneration()) return;
    e.capability.getPendingDecisionBubbleIdForToolCall(n) === void 0 && (await e.enqueueCompletion(i), Fir(e.capability, t));
  }
}
var uKt,
  N6n,
  dKt = W({
    "questionnaireDecision.js"() {
      "use strict";

      I(), Md(), SGt(), uu(), Nu(), lKt(), uKt = new WeakMap(), N6n = new WeakMap();
    }
  });
function v$e(e) {
  return e.data.capabilities?.find(n => n.type === fs.TOOL_FORMER);
}
function c3h(e) {
  if (e?.tool !== ct.ASK_QUESTION || e.status === "cancelled" || e.status === "error") return;
  const t = e,
    n = t.additionalData?.skipReason;
  if (n === "timeout" || n === "other") return;
  const i = Fit(t) ?? "pending";
  return i === "pending" || i === "loading" ? t : void 0;
}
function mD_(e) {
  const t = v$e(e);
  if (typeof t?.getBubbleIdsByToolCallId == "function") return t;
  const n = e.data.fullConversationHeadersOnly,
    i = e.data.conversationMap;
  return {
    getBubbleIdsByToolCallId: r => QFh(xl(n), r),
    getBubbleData: r => i[r]?.toolFormerData,
    getPendingDecisionBubbleIdForToolCall: () => {}
  };
}
function gD_(e, t, n) {
  const i = P6n(e, t, n),
    r = c3h(i?.bubbleData);
  return i && r ? {
    ...i,
    bubbleData: r
  } : void 0;
}
function Bir(e) {
  const t = mD_(e),
    n = e.data.fullConversationHeadersOnly,
    i = e.data.conversationMap;
  for (let r = n.length - 1; r >= 0; r--) {
    const s = n[r];
    if (!s || s.type === kr.HUMAN) break;
    const o = t.getBubbleData(s.bubbleId);
    if (o === void 0 && i[s.bubbleId] === void 0) break;
    if (o?.tool !== ct.ASK_QUESTION || !o.toolCallId) continue;
    const a = gD_(t, o.toolCallId, s.bubbleId);
    if (a) return a;
  }
}
function fD_(e, t, n) {
  const i = v$e(e);
  i && s3h({
    capability: i,
    bubbleId: t.bubbleId,
    toolCallId: t.toolCallId,
    draft: n
  });
}
function vD_(e, t) {
  const n = e.getBubbleData(t);
  return {
    additionalData: n?.additionalData,
    result: n?.result,
    status: n?.status
  };
}
function _D_(e, t) {
  const n = Oir(e, t);
  if (!n) throw new Error("Cannot build submitted questionnaire without complete answers");
  return {
    additionalData: {
      status: "submitted",
      currentSelections: t.selections,
      freeformTexts: t.freeformTexts,
      freeformRichTexts: t.freeformRichTexts
    },
    result: n
  };
}
function Uir(e = "user") {
  return {
    additionalData: {
      status: "cancelled",
      skipReason: e
    }
  };
}
var O6n = W({
  "agentQuestionnaireActions.js"() {
    "use strict";

    I(), zy(), Nu(), qm(), uu(), Oit(), dKt();
  }
});
function bD_(e) {
  return {
    log: (t, {
      level: n,
      message: i,
      metadata: r,
      error: s
    }) => {
      const o = "transport",
        a = s instanceof Error ? s : void 0;
      switch (n) {
        case "debug":
          e.debug(o, i, r);
          break;
        case "info":
          e.info(o, i, r);
          break;
        case "warn":
          e.warn(o, i, r);
          break;
        case "error":
          e.error(o, i, a, r);
          break;
      }
    }
  };
}
function yD_(e) {
  return {
    record: (t, n, i, r) => {
      e.gauge({
        stat: n.name,
        value: i,
        tags: r
      });
    },
    increment: (t, n, i, r) => {
      e.increment({
        stat: n.name,
        value: i ?? 1,
        tags: r
      });
    },
    gauge: (t, n, i, r) => {
      e.gauge({
        stat: n.name,
        value: i,
        tags: r
      });
    },
    histogram: (t, n, i, r) => {
      e.distribution({
        stat: n.name,
        value: i,
        tags: r
      });
    }
  };
}
function l3h(e, t, n) {
  return e.with(igo, bD_(t)).with(rgo, yD_(n));
}
var u3h = W({
    "contextSetup.js"() {
      "use strict";

      I(), Np(), Mhe();
    }
  }),
  GNe,
  PDo = W({
    "conversationActionManager.js"() {
      "use strict";

      I(), YD(), rl(), vz(), GNe = class extends h0t {
        constructor(e, t, n, i) {
          super(), this.composerId = e, this.composerAbortController = t, this.instantiationService = n, this.generationUUID = i, this.addAbortCallback(() => {
            const r = this.instantiationService.invokeFunction(l => l.get($R)),
              s = this.instantiationService.invokeFunction(l => l.get(Qs)),
              o = s.getHandleIfLoaded(this.composerId);
            if (!o) return;
            const a = s.getComposerData(o);
            if (a?.status !== "generating" || a?.chatGenerationUUID !== this.generationUUID) return;
            const c = this.signal.reason === "migration" ? "migration" : this.signal.reason === "remote_control_stopped" ? "remote_control" : this.signal.reason === "user_stopped_generation" ? "user" : "error";
            c !== "error" && r.handleAbortChat(o, {
              abortReason: c
            }), s.updateComposerDataSetStore(o, l => l("conversationActionManager", void 0));
          }), this.composerAbortController.signal.aborted ? this.abort("composer_abort_controller_already_aborted") : (this.composerAbortControllerListener = () => this.abort("composer_abort_controller_aborted"), this.composerAbortController.signal.addEventListener("abort", this.composerAbortControllerListener, {
            once: !0
          })), this.armComposerAbortForwarding();
        }
        armComposerAbortForwarding() {
          if (this.signal.aborted) {
            const e = this.signal.reason ?? "linked_signal_already_aborted";
            this.composerAbortController.abort(e);
          } else {
            const e = this.signal;
            this.signalListener = () => {
              const t = e.reason ?? "linked_signal_aborted";
              this.composerAbortController.abort(t);
            }, e.addEventListener("abort", this.signalListener, {
              once: !0
            });
          }
        }
        resetStream() {
          this.signalListener && !this.signal.aborted && (this.signal.removeEventListener("abort", this.signalListener), this.signalListener = void 0), super.resetStream(), this.armComposerAbortForwarding();
        }
        getGenerationUUID() {
          return this.generationUUID;
        }
        dispose() {
          super.dispose(), this.composerAbortControllerListener && !this.composerAbortController.signal.aborted && (this.composerAbortController.signal.removeEventListener("abort", this.composerAbortControllerListener), this.composerAbortControllerListener = void 0), this.signalListener && !this.signal.aborted && (this.signal.removeEventListener("abort", this.signalListener), this.signalListener = void 0);
        }
      };
    }
  });
function SD_(e, t) {
  return !Ia(e) || t.signalAborted || !t.hostDisposed || t.windowShuttingDown ? e : new Uit(e instanceof Error ? e : void 0);
}
var d3h,
  Uit,
  h3h,
  F6n = W({
    "extensionHostExitedError.js"() {
      "use strict";

      I(), iH(), ii(), we(), d3h = "extension_host_exited", Uit = class extends HM {
        constructor(e) {
          super("The extension host stopped unexpectedly", {
            cause: e,
            displayInfo: {
              title: "Extension host stopped unexpectedly",
              detail: "The agent stopped because the extension host running it exited. Resume to continue from where it left off.",
              isRetryable: !0
            }
          });
        }
      }, h3h = class extends Ee {
        constructor(e) {
          super(), this.lifecycleService = e, this._beforeShutdown = !1, this._register(e.onBeforeShutdown(() => {
            this._beforeShutdown = !0;
          })), this._register(e.onShutdownVeto(() => {
            this._beforeShutdown = !1;
          }));
        }
        get isShuttingDown() {
          return this._beforeShutdown || this.lifecycleService.willShutdown;
        }
      };
    }
  });
function p3h(e, t) {
  e.requestId !== void 0 && (t("requestId", e.requestId), t("reqId", e.requestId)), e.composerId !== void 0 && t("composer.id", e.composerId);
}
function sTt(e, t) {
  let n = e;
  return p3h(t, (i, r) => {
    n = Qmo(n, i, r);
  }), n;
}
function $ir(e, t) {
  p3h(t, (n, i) => e.setInheritableAttribute(n, i));
}
var B6n = W({
  "agentTraceContext.js"() {
    "use strict";

    I(), Np();
  }
});
async function kD_(e, t) {
  const n = new So(),
    i = nl(() => n.cancel(), m3h);
  try {
    return await Pk(e.generatePrivateInferenceChatTitle(t, n.token), n.token);
  } finally {
    i.dispose(), n.dispose();
  }
}