var Ehs,
  k3f,
  Ihs,
  xhs,
  cbl = L({
    "backgroundSubagentStopHook.js"() {
      "use strict";

      E(), eMe(), Xi(), er(), Hl(), ble(), qf(), Ehs = "agent.taskToolCallHandler.subagentHookRuns", k3f = 1e3, Ihs = new Set(), xhs = class {
        constructor(t, e, n, i, r) {
          this._cursorHooksService = t, this._storageService = e, this._modelConfigService = n, this._composerDataService = i, this._logService = r;
        }
        async run(t) {
          const e = t.parentComposerId.trim(),
            n = t.toolCallId.trim();
          if (!e || !n || !this._cursorHooksService.hasHookForStep(qd.subagentStop)) return;
          const i = {
              parentComposerId: e,
              toolCallId: n,
              step: qd.subagentStop
            },
            r = lbl(i);
          if (!(Ihs.has(r) || b3f(this._storageService, i))) {
            Ihs.add(r);
            try {
              const s = this._composerDataService.getHandleIfLoaded(e),
                o = s ? this._composerDataService.getComposerData(s) : void 0,
                a = s ? this._getTaskParams(s, n) : void 0,
                l = a?.model || t.model,
                c = this._modelConfigService.getHookModelString(o?.modelConfig),
                u = l ? {} : this._modelConfigService.getHookModelFields(o?.modelConfig),
                d = this._composerDataService.getHandleIfLoaded(t.childComposerId),
                h = d ? this._composerDataService.getComposerData(d) : void 0;
              await this._cursorHooksService.executeHookForStep(qd.subagentStop, {
                conversation_id: e,
                generation_id: e,
                model: l || c || "unknown",
                ...u,
                subagent_id: n,
                subagent_type: a?.name || t.subagentType || "unknown",
                status: t.status,
                duration_ms: t.startTimeMs === void 0 ? 0 : Math.max(0, Date.now() - t.startTimeMs),
                summary: t.summary,
                parent_conversation_id: e,
                child_conversation_id: t.childComposerId,
                message_count: h?.fullConversationHeadersOnly?.length ?? 0,
                tool_call_count: t.toolCallCount ?? 0,
                error_message: t.errorMessage,
                modified_files: void 0,
                git_branch: o?.gitWorktree?.branchName,
                loop_count: 0,
                task: a?.prompt || t.task,
                description: a?.description || void 0
              }), y3f(this._storageService, i);
            } catch (s) {
              this._logService.error("[BackgroundSubagentStopHook] Error executing subagentStop hook", s);
            } finally {
              Ihs.delete(r);
            }
          }
        }
        _getTaskParams(t, e) {
          const n = this._composerDataService.getToolFormer(t),
            i = n?.getBubbleIdByToolCallId(e);
          return i ? n?.getBubbleData(i)?.params : void 0;
        }
      }, xhs = Ae([F(0, PV), F(1, yi), F(2, Om), F(3, no), F(4, Ni)], xhs);
    }
  });
function iIt(t) {
  if (t.includeSideChats !== !0 && t.composer?.subagentInfo?.subagentTypeName === tI) return;
  let e = t.composer?.subagentInfo?.parentComposerId;
  const n = new Set();
  for (; e !== void 0 && !n.has(e);) {
    n.add(e);
    const i = t.getComposer(e);
    if (i === void 0) return;
    if (i.isProject === !0) return e;
    e = i.subagentInfo?.parentComposerId;
  }
}
function w3f(t) {
  const e = t.composer?.isProject === !0 ? t.composerId : iIt(t);
  if (e === void 0) return;
  const n = (e === t.composerId ? t.composer?.name : t.getComposer(e)?.name)?.trim();
  return {
    projectAgentId: e,
    ...(n ? {
      projectName: n
    } : {})
  };
}
var zRi = L({
  "projectLineage.js"() {
    "use strict";

    E(), _a();
  }
});
function C3f(t) {
  return (t.parentComposer?.isProject === !0 ? t.parentConversationId : iIt({
    composer: t.parentComposer,
    getComposer: t.getComposer
  })) === void 0 ? "agent" : "project";
}
function T3f(t) {
  return Number.isFinite(t) ? Math.round(Math.min(t, x3f)) : 0;
}
function VRi(t, e) {
  t.distribution({
    stat: E3f,
    value: T3f(e.durationMs),
    tags: {
      phase: e.phase,
      surface_kind: e.surfaceKind,
      outcome: e.outcome
    }
  });
}
function ubl(t, e) {
  t.distribution({
    stat: I3f,
    value: T3f(e.durationMs),
    tags: {
      phase: e.phase,
      mode: e.mode,
      surface_kind: e.surfaceKind,
      outcome: e.outcome,
      owner: "renderer"
    }
  });
}