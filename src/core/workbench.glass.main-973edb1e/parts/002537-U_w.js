async function U_w(t) {
  const e = await MKl(t);
  try {
    const n = e?.handle ?? t.getSubagentHandle();
    if (!n) return;
    const i = dIt(n, {
      composerDataService: t.composerDataService,
      aiServerConfigService: t.aiServerConfigService,
      mcpServers: t.getMcpServers()
    });
    E1l({
      handle: n,
      approval: i,
      services: {
        composerDataService: t.composerDataService,
        toolCallHumanReviewService: t.toolCallHumanReviewService
      }
    });
  } finally {
    e?.dispose();
  }
}
function j_w(t, e) {
  const n = RAs(t),
    i = n?.additionalData?.coordinatorWorker === !0,
    r = t.parentHandle.data.conversationActionManager;
  !i && r && n?.toolCallId && r.submitConversationAction(new FI({
    action: {
      case: "cancelSubagentAction",
      value: new N$o({
        subagentId: n.toolCallId
      })
    }
  }));
  const s = n?.result?.cloudAgentBcId ?? n?.result?.agentId,
    o = i ? s && wc(s) ? s : void 0 : t.getChildComposerId() ?? t.getSubagentHandle()?.composerId;
  o && t.composerService.cancelChat(o), t.composerDataService.updateComposerBubbleSetStore(t.parentHandle, t.bubbleId, a => {
    a("toolFormerData", "status", "cancelled"), a("toolFormerData", "additionalData", l => ({
      ...(l ?? {}),
      status: "cancelled"
    }));
  }), e.chatGenerationUUID && t.composerUtilsService.abortGenerationUUID(e.chatGenerationUUID);
}
async function dfv(t, e, n) {
  if (e) {
    if (!t.isGlass || lfv(t)) {
      await PAs(t, e, n);
      return;
    }
    await hfv(t, e);
  }
}
async function hfv(t, e) {
  const n = t.composerDataService.getHandleIfLoaded(e),
    i = t.getNestedNodes().find(r => r.composerId === e)?.name;
  await t.commandService.executeCommand("glass.openSubagentPreviewInAgentsTray", {
    composerId: e,
    name: n?.data.name?.trim() || i
  });
}
function $_w(t, e) {
  const n = t.composerDataService.getHandleIfLoaded(e);
  if (!n) return;
  const i = dIt(n, {
    composerDataService: t.composerDataService,
    aiServerConfigService: t.aiServerConfigService,
    mcpServers: t.getMcpServers()
  });
  E1l({
    handle: n,
    approval: i,
    services: {
      composerDataService: t.composerDataService,
      toolCallHumanReviewService: t.toolCallHumanReviewService
    }
  });
}
async function H_w(t, e) {
  if (e) {
    if (!t.isGlass) {
      await PAs(t, e);
      return;
    }
    await hfv(t, e), await t.instantiationService.invokeFunction(n => n.get($Ve).openLatestPlanForAgent({
      agentId: e
    }));
  }
}
var pfv = L({
  "composerTaskCardActions.js"() {
    "use strict";

    E(), Su(), Hu(), ju(), mp(), ds(), jm(), Act(), I2(), ul(), D7f(), Lk(), jB(), Nd(), $o(), g1(), Hl(), t7(), C2(), efv(), ifv(), Pie(), hbe(), TYt(), AKl(), TAs(), ofv();
  }
});
function W_w() {
  const t = as(),
    e = N2("composer_end_of_turn_summary");
  return () => t.workbenchEnvironmentService.isGlass === !0 && e();
}
var G_w = L({
  "endOfTurnSummaryVisibility.js"() {
    "use strict";

    E(), c5(), Vo();
  }
});
function MAs(t, e, n) {
  let i = t.get(e);
  return i === void 0 && (i = new Set(), t.set(e, i)), i.has(n) ? !1 : (i.add(n), !0);
}
function q_w(t, e) {
  return MAs(mfv, t, e);
}
function z_w(t, e) {
  return MAs(ffv, t, e);
}
function V_w(t, e) {
  return MAs(gfv, t, e);
}
function K_w(t, e) {
  return MAs(vfv, t, e);
}
function Y_w(t) {
  return t.trim().length > 0;
}
var mfv,
  ffv,
  gfv,
  vfv,
  X_w = L({
    "responseComparisonShared.js"() {
      "use strict";

      E(), ekl(), mfv = new WeakMap(), ffv = new WeakMap(), gfv = new WeakMap(), vfv = new WeakMap();
    }
  });
async function Q_w(t, e, n) {
  const r = (await e.getEnvironment())?.os ?? Hf;
  return _fv(t, r, n);
}
function _fv(t, e, n) {
  const i = n?.disableExposureLog ?? !1;
  return !(!t.checkFeatureGate("composer_sandbox_settings_visible", {
    disableExposureLog: i
  }) || e === Ju.Windows && t.checkFeatureGate("sandbox_force_disable_win32", {
    disableExposureLog: i
  }));
}
function Z_w() {
  const t = as(),
    e = N2("composer_sandbox_settings_visible"),
    n = N2("sandbox_force_disable_win32"),
    [i, r] = Yt(void 0);
  return tu(async () => {
    try {
      const s = await t.remoteAgentService.getEnvironment();
      r(s?.os ?? Hf);
    } catch (s) {
      console.warn("[sandboxGateHelper] Failed to get remote environment:", s), r(Hf);
    }
  }), vt(() => {
    const s = i();
    return !(s === void 0 || !e() || s === Ju.Windows && n());
  });
}
var NKl = L({
  "sandboxGateHelper.js"() {
    "use strict";

    E(), _i(), Ri(), c5(), Vo();
  }
});
function J_w(t, e, n, i) {
  return i || !n || t.isAdminControlled && t.sandboxingControls?.sandboxing === "disabled" ? !1 : e;
}
function ebw(t, e, n) {
  return t && (e || n);
}
var tbw = L({
  "composerSandboxPreference.js"() {
    "use strict";

    E();
  }
});
function nbw(t, e) {
  if (t === e) return !0;
  if (t.autorunMode !== e.autorunMode || t.sandboxAutoRunSettingEnabled !== e.sandboxAutoRunSettingEnabled) return !1;
  const n = t.availableAutorunModes,
    i = e.availableAutorunModes;
  if (n.length !== i.length) return !1;
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = i[r];
    if (s.mode !== o.mode || s.label !== o.label || s.description !== o.description || s.disabled !== o.disabled || s.sandboxBacked !== o.sandboxBacked) return !1;
  }
  return !0;
}
function ibw(t, e, n) {
  return e ? t0.RUN_EVERYTHING : t && n ? t0.SMART_AUTO : t ? t0.USE_ALLOWLIST : t0.ASK_EVERY_TIME;
}
function rbw(t, e) {
  switch (t) {
    case t0.ASK_EVERY_TIME:
      return "Ask Every Time";
    case t0.USE_ALLOWLIST:
      return e ? "Allowlist (with Sandbox)" : "Allowlist";
    case t0.SMART_AUTO:
      return e ? "Auto-review (with Sandbox)" : "Auto-review";
    case t0.RUN_EVERYTHING:
      return e ? "Run Everything (Unsandboxed)" : "Run Everything";
    default:
      {
        const n = t;
        return "Ask Every Time";
      }
  }
}
function sbw(t, e) {
  switch (t) {
    case t0.ASK_EVERY_TIME:
      return "Ask for permission before running each operation";
    case t0.USE_ALLOWLIST:
      return e ? "Tools will auto-run in a sandbox if possible, otherwise respect the allowlist or ask for approval" : "Automatically run operations after you approve them once";
    case t0.SMART_AUTO:
      return e ? "Automatically run operations that Auto-review classifies as safe, using sandboxing when possible" : "Automatically run operations that Auto-review classifies as safe";
    case t0.RUN_EVERYTHING:
      return "Automatically run all operations without asking for permission";
    default:
      {
        const n = t;
        return "";
      }
  }
}
function wOn(t, e, n = !1) {
  const i = t === t0.USE_ALLOWLIST || t === t0.SMART_AUTO ? e : void 0;
  return {
    mode: t,
    label: rbw(t, e),
    description: sbw(t, e),
    disabled: n,
    ...(i !== void 0 ? {
      sandboxBacked: i
    } : {})
  };
}
function obw(t) {
  const e = t === "smart_auto_with_sandbox";
  return wOn(t0.SMART_AUTO, e);
}
function abw(t, e, n, i, r, s) {
  const o = [];
  return i === t0.ASK_EVERY_TIME && o.push(wOn(t0.ASK_EVERY_TIME, !1, t)), vOf(t, n) && o.push(wOn(t0.USE_ALLOWLIST, !1)), n && o.push(wOn(t0.USE_ALLOWLIST, !0)), r ? o.push(obw(r)) : o.push(wOn(t0.SMART_AUTO, n, s)), o.push(wOn(t0.RUN_EVERYTHING, n, t && !e)), o;
}
function lbw(t) {
  const e = Z_w(),
    [n] = c7(t.storageService, "sandboxSupported"),
    [i, r] = c7(t.storageService, "sandboxAutoRunSettingEnabled");
  return (s, o, a) => {
    const l = kR(),
      c = s ?? {
        isAutoRun: t.composerModesService.getComposerAutoRun(a),
        isFullAutoRun: t.composerModesService.getComposerFullAutoRun(a)
      },
      u = t.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
      d = J_w(l, e(), n() === !0, u),
      h = ebw(d, i() === !0, l.isAdminControlled),
      p = t.composerModesService.getComposerSmartModeAutoRun(a),
      f = !l.isAdminControlled && t.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
      g = !l.isAdminControlled || l.enableSmartAuto,
      _ = t.modelConfigService.hasSmartModeClassifierModel(),
      b = Zbl({
        enableSmartAuto: g,
        smartModeClassifierModelsAvailable: _,
        isDisabledByAdmin: l.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: f
      }),
      y = gOf({
        enableSmartAuto: g,
        canUseSmartAutoMode: b,
        canUseSandboxSmartAutoMode: b && d
      }),
      S = (P, M) => {
        t.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", N => [...(N ?? []), ...M.filter(O => !(N ?? []).includes(O))]);
      },
      k = ibw(c.isAutoRun, c.isFullAutoRun, p),
      w = abw(l.isAdminControlled, l.enableRunEverything, d, k, y, !b),
      T = P => {
        t.composerModesService.setComposerAutoRun(!0), t.composerModesService.setComposerFullAutoRun(!1), t.composerModesService.setComposerSmartModeAutoRun(!1), r(P);
      },
      I = P => {
        t.composerModesService.setComposerAutoRun(!0), t.composerModesService.setComposerFullAutoRun(!1), t.composerModesService.setComposerSmartModeAutoRun(!0), r(P);
      },
      A = async P => k !== t0.ASK_EVERY_TIME || P === t0.ASK_EVERY_TIME ? !0 : (await eps({
        prettyDialogService: t.prettyDialogService
      })) === "confirmed";
    return {
      autorunMode: k,
      sandboxAutoRunSettingEnabled: h,
      availableAutorunModes: w,
      onSetAutorunMode: (P, M) => {
        switch (P) {
          case t0.ASK_EVERY_TIME:
            t.composerModesService.setComposerAutoRun(!1), t.composerModesService.setComposerSmartModeAutoRun(!1), r(!1);
            break;
          case t0.USE_ALLOWLIST:
            A(P).then(N => {
              N && T(M ?? !1);
            });
            break;
          case t0.SMART_AUTO:
            I(M ?? !1);
            break;
          case t0.RUN_EVERYTHING:
            {
              const N = d;
              A(P).then(async O => {
                if (!O) return;
                const U = await Jhs({
                  prettyDialogService: t.prettyDialogService,
                  reactiveStorageService: t.reactiveStorageService,
                  sandboxAvailable: N
                });
                if (U !== "cancelled") {
                  if (U === "switch-to-safer") {
                    T(N);
                    return;
                  }
                  t.composerModesService.setComposerAutoRun(!0), t.composerModesService.setComposerFullAutoRun(!0), t.composerModesService.setComposerSmartModeAutoRun(!1), r(!1);
                }
              });
              break;
            }
          default:
            {
              const N = P;
            }
        }
      },
      onApprovalDecision: o.onApprovalDecision,
      onAddToAllowlist: o.onAddToAllowlist ?? S
    };
  };
}
var cbw = L({
  "composerToolApprovalContextValue.js"() {
    "use strict";

    E(), Rt(), x$(), vYt(), Ble(), NKl(), tbw();
  }
});
function ubw(t) {
  return t.status === "generating" && t.cloudAwaitingTurnStart !== !0;
}
var bfv,
  dbw = L({
    "turnFeedbackResolution.js"() {
      "use strict";

      E(), bfv = "glass_turn_feedback_menu";
    }
  });
function hbw(t) {
  const e = Ut,
    n = e.sessionStorage.getItem(LKl),
    i = e.localStorage.getItem(LKl);
  if (!(n !== "1" && i !== "1")) return {
    requestId: t ?? "dev-forced-feedback",
    categories: [{
      id: "incorrect",
      label: "Incorrect"
    }, {
      id: "incomplete",
      label: "Incomplete"
    }, {
      id: "slow",
      label: "Too slow"
    }]
  };
}
var LKl,
  pbw = L({
    "turnFeedbackTrayRequest.js"() {
      "use strict";

      E(), Ns(), LKl = "glass-force-feedback-tray";
    }
  });
function mbw(t, e) {
  const n = t.result?.result,
    i = n?.case === "success" || n?.case === "rejected" || n?.case === "error" ? n.case : void 0,
    r = n?.case === "success" ? n.value : void 0,
    s = n?.case === "rejected" ? n.value : void 0,
    o = s?.reason === "timeout" || s?.reason === "user" ? s.reason : void 0;
  return {
    ...e,
    case: "switchModeToolCall",
    targetModeId: t.args?.targetModeId || r?.toModeId || "",
    fromModeId: r?.fromModeId || void 0,
    explanation: t.args?.explanation || void 0,
    resultOutcome: i,
    ...(o === void 0 ? {} : {
      skipReason: o
    })
  };
}
var fbw = L({
  "composerSwitchModeToolCallViewModel.js"() {
    "use strict";

    E();
  }
});
function DAs(t, e) {
  const n = Bzm(t).toolCall.tool,
    i = e.callId;
  if (n.case === void 0) return {
    callId: i,
    outcome: vN(void 0, e),
    case: "unrendered",
    toolCase: "truncatedToolCall"
  };
  switch (n.case) {
    case "awaitToolCall":
      {
        const r = n.value,
          s = r.args;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "awaitToolCall",
          taskId: s?.taskId,
          blockUntilMs: s?.blockUntilMs,
          regex: s?.regex,
          awaitOutcome: gbw(r)
        };
      }
    case "deleteToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "deleteToolCall",
          path: r.args?.path || o?.path || "",
          argsPath: r.args?.path,
          beforeContent: o?.prevContent
        };
      }
    case "editToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0,
          a = o?.beforeFullFileContent;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "editToolCall",
          path: r.args?.path || o?.path || "",
          argsPath: r.args?.path,
          beforeContent: a,
          afterContent: o?.afterFullFileContent,
          linesAdded: o?.linesAdded,
          linesRemoved: o?.linesRemoved,
          isNewFile: typeof a == "string" && (a.length === 0 || a.trim().length === 0)
        };
      }
    case "shellToolCall":
      {
        const r = n.value,
          s = r.args;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "shellToolCall",
          command: s?.command ?? "",
          description: r.description ?? s?.description,
          commandSummary: vbw(s),
          allowlistCandidates: _bw(s),
          result: bbw(r.result?.result)
        };
      }
    case "taskToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "taskToolCall",
          description: r.args?.description,
          ...(e.agentTool === void 0 ? {} : {
            agentTool: e.agentTool
          }),
          ...(e.subagentPendingApproval === void 0 ? {} : {
            subagentPendingApproval: e.subagentPendingApproval
          })
        };
      }
    case "updateTodosToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "updateTodosToolCall",
          previousTodos: (r.args?.todos ?? []).map(OKl),
          updatedTodos: s?.case === "success" ? s.value.todos.map(OKl) : void 0
        };
      }
    case "readTodosToolCall":
      {
        const s = n.value.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "readTodosToolCall",
          todos: s?.case === "success" ? s.value.todos.map(OKl) : void 0
        };
      }
    case "setupVmEnvironmentToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "setupVmEnvironmentToolCall",
          installCommand: r.args?.installCommand || void 0,
          dockerfileContents: r.args?.dockerfileContents || void 0
        };
      }
    case "replaceEnvToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "replaceEnvToolCall",
          mode: Sbw(r.args?.mode),
          installScript: r.args?.config?.installScript || void 0,
          dockerfileContents: r.args?.config?.dockerfileContents || void 0,
          result: kbw(r.result?.result)
        };
      }
    case "readToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "readToolCall",
          path: r.args?.path ?? "",
          displayRange: Cbw(r)
        };
      }
    case "readMcpResourceToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0,
          a = o?.annotations;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "readMcpResourceToolCall",
          server: r.args?.server,
          uri: r.args?.uri,
          resourceName: o && (o.name || o.uri) || void 0,
          downloadUri: a?.downloaded === "true" && a.downloadUri ? a.downloadUri : void 0
        };
      }
    case "grepToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "grepToolCall",
          pattern: r.args?.pattern ?? "",
          path: r.args?.path,
          hits: s?.case === "success" ? Tbw(s.value.workspaceResults) : void 0
        };
      }
    case "globToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "globToolCall",
          globPattern: r.args?.globPattern ?? "",
          targetDirectory: r.args?.targetDirectory,
          basePath: o?.path,
          files: o ? [...o.files] : void 0
        };
      }
    case "lsToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" || s?.case === "timeout" ? s.value.directoryTreeRoot : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "lsToolCall",
          path: r.args?.path ?? "",
          entries: o ? Ibw(o) : void 0
        };
      }
    case "semSearchToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "semSearchToolCall",
          query: r.args?.query ?? "",
          hits: s?.case === "success" ? s.value.codeResults.map(o => {
            const a = o.codeBlock?.range?.startPosition?.line ?? 0,
              l = o.codeBlock?.range?.endPosition?.line ?? 0;
            return {
              path: o.codeBlock?.relativeWorkspacePath ?? "",
              ...(a || l ? {
                range: {
                  startLine: a,
                  endLine: l
                }
              } : {})
            };
          }) : void 0
        };
      }
    case "webSearchToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "webSearchToolCall",
          searchTerm: r.args?.searchTerm ?? "",
          references: s?.case === "success" ? s.value.references.map(o => ({
            url: o.url,
            title: o.title || void 0
          })) : void 0
        };
      }
    case "webFetchToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "webFetchToolCall",
          url: r.args?.url ?? "",
          resultUrl: o?.url,
          markdown: o?.markdown
        };
      }
    case "readLintsToolCall":
      {
        const s = n.value.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "readLintsToolCall",
          diagnostics: o ? o.fileDiagnostics.flatMap(a => a.diagnostics.map(l => ({
            path: a.path,
            message: l.message,
            startLine: l.range?.start?.line,
            startColumn: l.range?.start?.column,
            endLine: l.range?.end?.line,
            endColumn: l.range?.end?.column
          }))) : void 0,
          totalDiagnostics: o?.totalDiagnostics
        };
      }
    case "getMcpToolsToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "getMcpToolsToolCall"
        };
      }
    case "mcpToolCall":
      {
        const r = n.value,
          s = r.args;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "mcpToolCall",
          providerIdentifier: s?.providerIdentifier || void 0,
          serverIdentifier: s?.serverIdentifier || void 0,
          toolName: s?.toolName || void 0,
          rawName: s?.name || void 0,
          description: r.description,
          args: s?.args ? xbw(s.args) : void 0,
          result: Abw(r.result?.result)
        };
      }
    case "reflectToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "reflectToolCall",
          nextSteps: r.args?.nextSteps
        };
      }
    case "createPlanToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "createPlanToolCall",
          name: r.args?.name,
          overview: r.args?.overview,
          planUri: r.result?.planUri || void 0
        };
      }
    case "askQuestionToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value.answers ?? [] : void 0,
          a = e.askQuestionUiStatus,
          l = s !== void 0 && s.case !== "async",
          c = a === "cancelled" || a === "submitted",
          u = s?.case === "success" && (o === void 0 || o.length === 0 || o.every(d => (d.selectedOptionIds?.length ?? 0) === 0 && (d.freeformText?.trim().length ?? 0) === 0));
        return {
          callId: i,
          outcome: vN(l ? s?.case : c ? a === "cancelled" ? "rejected" : "success" : s?.case, e),
          case: "askQuestionToolCall",
          title: r.args?.title,
          questions: (r.args?.questions ?? []).map(d => ({
            id: d.id,
            prompt: d.prompt,
            options: d.options.map(h => ({
              id: h.id,
              label: h.label
            })),
            allowMultiple: d.allowMultiple
          })),
          answers: o?.map(d => ({
            questionId: d.questionId,
            selectedOptionIds: [...d.selectedOptionIds],
            freeformText: d.freeformText
          })),
          isSettled: l || c,
          isSkipped: s?.case === "rejected" || a === "cancelled" || u
        };
      }
    case "computerUseToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: vN(r.result?.result?.case, e),
          case: "computerUseToolCall"
        };
      }
    case "mcpAuthToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "mcpAuthToolCall",
          serverIdentifier: r.args?.serverIdentifier || s?.case === "success" && s.value.serverIdentifier || void 0
        };
      }
    case "connectScmToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = r.args?.target.case === "github" ? r.args.target.value : void 0,
          a = o?.repository,
          l = s?.case === "success" ? "connected" : s?.case === "rejected" ? "skipped" : s?.case === "error" ? "failed" : "pending";
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "connectScmToolCall",
          githubRepo: a?.owner && a.repo ? `${a.owner}/${a.repo}` : void 0,
          gheApplication: o?.gheApplication || void 0,
          providerLabel: Sti(r.args?.target.case),
          instanceHost: r.args?.instanceHost || void 0,
          state: l,
          failureReason: s?.case === "error" ? s.value.error : void 0
        };
      }
    case "switchModeToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return mbw(r, {
          callId: i,
          outcome: vN(s?.case, e)
        });
      }
    case "generateImageToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: vN(s?.case, e),
          case: "generateImageToolCall",
          prompt: r.args?.description,
          imageData: o?.imageData?.trim() || void 0,
          filePath: o?.filePath?.trim() || r.args?.filePath?.trim() || void 0
        };
      }
    default:
      return Nbw(n, i, e);
  }
}
function vN(t, e) {
  const n = e.authoritativeResultCase ?? t ?? (e.legacyError === !0 ? "error" : void 0);
  return {
    status: n === void 0 ? "pending" : "settled",
    ...(n === void 0 ? {} : {
      resultCase: n
    }),
    ...(e.startedAtMs === void 0 ? {} : {
      startedAtMs: e.startedAtMs
    })
  };
}
function gbw(t) {
  const e = t.result?.result;
  switch (e?.case) {
    case "success":
      {
        const n = e.value.awaitResult;
        return n.case === "complete" || n.case === "stillRunning" ? {
          awaitCase: n.case,
          regexMatch: n.value.regexMatch
        } : {
          awaitCase: "none"
        };
      }
    case "complete":
    case "stillRunning":
      return {
        awaitCase: e.case,
        regexMatch: e.value.regexMatch
      };
    case "error":
      return {
        awaitCase: "error",
        error: e.value.error
      };
    default:
      return {
        awaitCase: "none"
      };
  }
}
function vbw(t) {
  if (!t) return;
  const e = t.parsingResult?.executableCommands;
  if (!e?.length || t.parsingResult?.parsingFailed) return t.command.split(/\s/)[0] || void 0;
  const n = [...new Set(e.map(i => i.name))];
  return n.length <= NAs ? n.join(", ") : `${n.slice(0, NAs).join(", ")} +${n.length - NAs}`;
}
function _bw(t) {
  if (!t) return;
  const e = t.parsingResult?.executableCommands;
  return !e?.length || t.parsingResult?.parsingFailed ? void 0 : [...new Set(e.map(i => i.name))].map(i => ({
    id: i,
    label: i
  }));
}
function bbw(t) {
  switch (t?.case) {
    case "success":
    case "failure":
      {
        const e = t.value;
        return {
          resultCase: t.case,
          output: e.interleavedOutput || ybw(e.stdout, e.stderr),
          exitCode: e.exitCode
        };
      }
    case "timeout":
      return {
        resultCase: "timeout",
        timeoutMs: t.value.timeoutMs
      };
    case "rejected":
      return {
        resultCase: "rejected",
        reason: t.value.reason
      };
    case "spawnError":
      return {
        resultCase: "spawnError",
        error: t.value.error
      };
    case "permissionDenied":
      return {
        resultCase: "permissionDenied",
        error: t.value.error
      };
    default:
      return {
        resultCase: "none"
      };
  }
}
function ybw(t, e) {
  return !t && !e ? "" : e ? t ? `${t}
${e}` : e : t;
}
function OKl(t) {
  return {
    id: t.id,
    content: t.content,
    status: wbw(t)
  };
}
function Sbw(t) {
  switch (t) {
    case zgn.CLEAN_SLATE:
      return "cleanSlate";
    case zgn.DEFAULT:
      return "default";
    case void 0:
    case zgn.UNSPECIFIED:
    case zgn.CUSTOM:
      return "custom";
  }
}
function kbw(t) {
  switch (t?.case) {
    case "success":
      return {
        resultCase: "success",
        setupLogs: t.value.setupLogs || void 0
      };
    case "failure":
      return {
        resultCase: "failure",
        errorMessage: t.value.errorMessage || void 0,
        setupLogs: t.value.setupLogs || void 0
      };
    case void 0:
      return {
        resultCase: "none"
      };
  }
}
function wbw(t) {
  switch (t.status) {
    case sF.PENDING:
      return "pending";
    case sF.IN_PROGRESS:
      return "inProgress";
    case sF.COMPLETED:
      return "completed";
    case sF.CANCELLED:
      return "cancelled";
    default:
      return "unspecified";
  }
}
function Cbw(t) {
  const e = t.result?.result;
  if (e?.case === "success") {
    const i = e.value.readRange;
    if (i) return {
      startLine: i.startLine,
      endLine: i.endLine
    };
  }
  const n = t.args;
  if (!(n?.offset === void 0 || n?.limit === void 0) && n.offset >= 0) return {
    startLine: n.offset,
    endLine: n.offset + n.limit - 1
  };
}
function Tbw(t) {
  const e = [];
  for (const [n, i] of Object.entries(t)) {
    const r = (o, a) => {
        const l = Ebw(n, o);
        return {
          path: o,
          ...(l === void 0 ? {} : {
            basePath: l
          }),
          matchCount: a
        };
      },
      s = i.result;
    if (s.case === "content") for (const o of s.value.matches) e.push({
      ...r(o.file, o.matches.length),
      ...(o.matches[0] !== void 0 ? {
        firstLine: o.matches[0].lineNumber
      } : {})
    });else if (s.case === "files") for (const o of s.value.files) e.push(r(o, 0));else if (s.case === "count") for (const o of s.value.counts) e.push(r(o.file, o.count));
  }
  return e;
}
function Ebw(t, e) {
  const n = i => Cd.isAbsolute(i) || Xw.isAbsolute(i);
  return n(t) && !n(e) && !e.startsWith("~") ? t : void 0;
}
function Ibw(t) {
  const e = [];
  for (const i of t.childrenDirs) e.push(i.absPath);
  const n = t.absPath.endsWith("/") ? t.absPath : `${t.absPath}/`;
  for (const i of t.childrenFiles) e.push(`${n}${i.name}`);
  return e;
}
function xbw(t) {
  const e = {};
  for (const [n, i] of Object.entries(t)) e[n] = i.toJson();
  return e;
}
function Abw(t) {
  switch (t?.case) {
    case "success":
      {
        const e = t.value;
        return {
          resultCase: "success",
          content: e.content.map(Rbw).filter(n => n !== void 0),
          isError: e.isError,
          structuredContent: e.structuredContent ? e.structuredContent.toJson() : void 0
        };
      }
    case "error":
      return {
        resultCase: "error",
        error: t.value.error
      };
    case "rejected":
      return {
        resultCase: "rejected",
        reason: t.value.reason
      };
    case "permissionDenied":
      return {
        resultCase: "permissionDenied",
        error: t.value.error
      };
    default:
      return;
  }
}
function Rbw(t) {
  const e = t.content;
  if (e.case === "text") return {
    kind: "text",
    text: e.value.text
  };
  if (e.case === "image") {
    const n = e.value,
      i = n.data,
      r = typeof i == "string" ? i : e2(Ar.wrap(n.data));
    return {
      kind: "image",
      dataUri: `data:${n.mimeType || "image/png"};base64,${r}`
    };
  }
}
function yfv(t) {
  const e = t.trim().replace(/\s+/g, " ");
  return e.length <= FKl ? e : `${e.slice(0, FKl - 1)}\u2026`;
}
function Pbw(t) {
  const e = t.args?.findings ?? [],
    n = e[0],
    i = n?.checkName?.trim(),
    r = n?.tldr?.trim();
  if (e.length === 0) {
    const o = t.args?.overall?.summary?.trim();
    return o ? yfv(o) : "";
  }
  const s = `${e.length} check${e.length === 1 ? "" : "s"}`;
  return e.length === 1 && i && r ? `${i}: ${yfv(r)}` : i ? `${s} \xB7 ${i}` : s;
}
function Mbw(t) {
  const e = t.result?.result?.case;
  let n;
  if (e === "startSuccess") n = "started";else if (e === "saveSuccess") n = "saved";else if (e === "discardSuccess") n = "discarded";else {
    const i = t.args?.mode;
    i === ari.START_RECORDING ? n = "started" : i === ari.SAVE_RECORDING ? n = "saved" : i === ari.DISCARD_RECORDING ? n = "discarded" : n = "";
  }
  return {
    action: "Recording",
    details: n
  };
}
function Dbw(t, e) {
  return t.length > e ? `${t.slice(0, e - 3)}...` : t;
}
function Nbw(t, e, n) {
  const i = t.case,
    r = Lbw(t.value),
    s = {
      callId: e,
      outcome: vN(r, n),
      case: "unrendered",
      toolCase: i
    };
  switch (t.case) {
    case "searchConversationsToolCall":
      {
        const o = t.value.args?.query;
        return o ? {
          ...s,
          detail: Dbw(o, 40)
        } : s;
      }
    case "fetchToolCall":
      {
        const o = t.value.args?.url;
        return o ? {
          ...s,
          detail: o
        } : s;
      }
    case "communicateUpdateToolCall":
      {
        const o = t.value.result?.result,
          a = (t.value.args?.currentStep ?? (o?.case === "success" ? o.value.currentStep : void 0))?.trim();
        return a ? {
          ...s,
          detail: a
        } : s;
      }
    case "prManagementToolCall":
      {
        const o = t.value.result?.result;
        if (o?.case === "error") {
          const l = o.value.error?.trim();
          return l ? {
            ...s,
            detail: l,
            displayOverride: {
              action: "Manage PR",
              details: l
            }
          } : s;
        }
        if (o?.case === "success") {
          const l = o.value.message?.trim() || o.value.prUrl?.trim();
          return l ? {
            ...s,
            detail: l
          } : s;
        }
        if (o?.case === "rejected") {
          const l = o.value.reason?.trim();
          return l ? {
            ...s,
            detail: l
          } : s;
        }
        if (o?.case === "needsConfirmation") {
          const l = o.value.message?.trim();
          return l ? {
            ...s,
            detail: l
          } : s;
        }
        if (o?.case === "registered") {
          const l = o.value.message?.trim();
          return l ? {
            ...s,
            detail: l
          } : s;
        }
        const a = t.value.args?.action?.case;
        return a ? {
          ...s,
          detail: a
        } : s;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        const o = Pbw(t.value);
        return o ? {
          ...s,
          detail: o
        } : s;
      }
    case "recordScreenToolCall":
      return {
        ...s,
        displayOverride: Mbw(t.value)
      };
    case "sendToAgentToolCall":
      return Ets(t.value) ? {
        ...s,
        displayOverride: {
          action: "Messaged",
          details: ok
        }
      } : s;
    default:
      return s;
  }
}
function Lbw(t) {
  if (typeof t != "object" || t === null) return;
  const e = t.result;
  if (typeof e != "object" || e === null) return;
  const n = e.result;
  if (typeof n != "object" || n === null) return;
  const i = n.case;
  return typeof i == "string" ? i : void 0;
}
var NAs,
  FKl,
  LAs = L({
    "composerToolCallViewModel.js"() {
      "use strict";

      E(), _a(), za(), Gl(), pBt(), fTr(), Ntt(), YCi(), fbw(), NAs = 5, FKl = 200;
    }
  });
function Sfv(t) {
  const e = new Set();
  let n = t.composerId;
  for (; !e.has(n);) {
    e.add(n);
    const i = t.composerDataService.getComposerDataIfLoadedReactive(n);
    if (!t2n(i)) return !1;
    const r = i?.subagentInfo?.parentComposerId;
    if (!r) return !1;
    if (r === t.ancestorComposerId) return !0;
    n = r;
  }
  return !1;
}
function Obw(t, e) {
  const n = [];
  let i;
  const r = s => {
    i = {
      attributedToolCallId: s,
      hasStamp: s !== void 0,
      ordinal: n.length,
      aiBubbleIds: []
    }, n.push(i);
  };
  for (const s of t) if (s.type === qr.HUMAN) {
    const o = e.get(s.bubbleId),
      a = o?.subagentSpawnTaskToolCallId?.trim();
    if (a) {
      r(a);
      continue;
    }
    i !== void 0 && vns({
      type: s.type,
      isSimulatedMsg: o?.isSimulatedMsg,
      simulatedMsgReason: o?.simulatedMsgReason,
      isPlanExecution: o?.isPlanExecution
    }) || r(void 0);
  } else s.type === qr.AI && (i === void 0 && r(void 0), i?.aiBubbleIds.push(s.bubbleId));
  return n;
}
function Fbw(t, e) {
  const n = new Set();
  for (const i of t) i.hasStamp && i.attributedToolCallId !== void 0 && n.add(i.attributedToolCallId);
  for (const i of t) {
    if (i.hasStamp) continue;
    const r = e[i.ordinal];
    r !== void 0 && !n.has(r) && (i.attributedToolCallId = r);
  }
}