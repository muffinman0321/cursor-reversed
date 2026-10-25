var Crr,
  z5h,
  Trr,
  Err,
  eLo = W({
    "backgroundSubagentStopHook.js"() {
      "use strict";

      I(), aye(), Xn(), Vn(), rl(), HZ(), Vw(), Crr = "agent.taskToolCallHandler.subagentHookRuns", z5h = 1e3, Trr = new Set(), Err = class {
        constructor(e, t, n, i, r) {
          this._cursorHooksService = e, this._storageService = t, this._modelConfigService = n, this._composerDataService = i, this._logService = r;
        }
        async run(e) {
          const t = e.parentComposerId.trim(),
            n = e.toolCallId.trim();
          if (!t || !n || !this._cursorHooksService.hasHookForStep(Au.subagentStop)) return;
          const i = {
              parentComposerId: t,
              toolCallId: n,
              step: Au.subagentStop
            },
            r = JPo(i);
          if (!(Trr.has(r) || j5h(this._storageService, i))) {
            Trr.add(r);
            try {
              const s = this._composerDataService.getHandleIfLoaded(t),
                o = s ? this._composerDataService.getComposerData(s) : void 0,
                a = s ? this._getTaskParams(s, n) : void 0,
                c = a?.model || e.model,
                l = this._modelConfigService.getHookModelString(o?.modelConfig),
                u = c ? {} : this._modelConfigService.getHookModelFields(o?.modelConfig),
                h = this._composerDataService.getHandleIfLoaded(e.childComposerId),
                p = h ? this._composerDataService.getComposerData(h) : void 0;
              await this._cursorHooksService.executeHookForStep(Au.subagentStop, {
                conversation_id: t,
                generation_id: t,
                model: c || l || "unknown",
                ...u,
                subagent_id: n,
                subagent_type: a?.name || e.subagentType || "unknown",
                status: e.status,
                duration_ms: e.startTimeMs === void 0 ? 0 : Math.max(0, Date.now() - e.startTimeMs),
                summary: e.summary,
                parent_conversation_id: t,
                child_conversation_id: e.childComposerId,
                message_count: p?.fullConversationHeadersOnly?.length ?? 0,
                tool_call_count: e.toolCallCount ?? 0,
                error_message: e.errorMessage,
                modified_files: void 0,
                git_branch: o?.gitWorktree?.branchName,
                loop_count: 0,
                task: a?.prompt || e.task,
                description: a?.description || void 0
              }), V5h(this._storageService, i);
            } catch (s) {
              this._logService.error("[BackgroundSubagentStopHook] Error executing subagentStop hook", s);
            } finally {
              Trr.delete(r);
            }
          }
        }
        _getTaskParams(e, t) {
          const n = this._composerDataService.getToolFormer(e),
            i = n?.getBubbleIdByToolCallId(t);
          return i ? n?.getBubbleData(i)?.params : void 0;
        }
      }, Err = re([C(0, U8), C(1, _n), C(2, Jy), C(3, Qs), C(4, Gn)], Err);
    }
  });
function zit(e) {
  if (e.includeSideChats !== !0 && e.composer?.subagentInfo?.subagentTypeName === gN) return;
  let t = e.composer?.subagentInfo?.parentComposerId;
  const n = new Set();
  for (; t !== void 0 && !n.has(t);) {
    n.add(t);
    const i = e.getComposer(t);
    if (i === void 0) return;
    if (i.isProject === !0) return t;
    t = i.subagentInfo?.parentComposerId;
  }
}
function K5h(e) {
  const t = e.composer?.isProject === !0 ? e.composerId : zit(e);
  if (t === void 0) return;
  const n = (t === e.composerId ? e.composer?.name : e.getComposer(t)?.name)?.trim();
  return {
    projectAgentId: t,
    ...(n ? {
      projectName: n
    } : {})
  };
}
var J6n = W({
  "projectLineage.js"() {
    "use strict";

    I(), Sc();
  }
});
function Y5h(e) {
  return (e.parentComposer?.isProject === !0 ? e.parentConversationId : zit({
    composer: e.parentComposer,
    getComposer: e.getComposer
  })) === void 0 ? "agent" : "project";
}
function X5h(e) {
  return Number.isFinite(e) ? Math.round(Math.min(e, J5h)) : 0;
}
function e4n(e, t) {
  e.distribution({
    stat: Z5h,
    value: X5h(t.durationMs),
    tags: {
      phase: t.phase,
      surface_kind: t.surfaceKind,
      outcome: t.outcome
    }
  });
}
function tLo(e, t) {
  e.distribution({
    stat: Q5h,
    value: X5h(t.durationMs),
    tags: {
      phase: t.phase,
      mode: t.mode,
      surface_kind: t.surfaceKind,
      outcome: t.outcome,
      owner: "renderer"
    }
  });
}