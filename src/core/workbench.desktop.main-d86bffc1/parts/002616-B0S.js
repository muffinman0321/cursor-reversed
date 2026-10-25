function B0S(e, t) {
  const n = e.composerDataService.getHandleIfLoaded(t);
  if (!n) return;
  const i = I4n(n, {
    composerDataService: e.composerDataService,
    aiServerConfigService: e.aiServerConfigService,
    mcpServers: e.getMcpServers()
  });
  U7h({
    handle: n,
    approval: i,
    services: {
      composerDataService: e.composerDataService,
      toolCallHumanReviewService: e.toolCallHumanReviewService
    }
  });
}
async function U0S(e, t) {
  if (t) {
    if (!e.isGlass) {
      await SCr(e, t);
      return;
    }
    await gdm(e, t), await e.instantiationService.invokeFunction(n => n.get(N7n).openLatestPlanForAgent({
      agentId: t
    }));
  }
}
I(), $N(), ho();
function $0S() {
  const e = xr(),
    t = iI("composer_end_of_turn_summary");
  return () => e.workbenchEnvironmentService.isGlass === !0 && t();
}
I(), GOo();
var H0S = new WeakMap(),
  W0S = new WeakMap(),
  G0S = new WeakMap(),
  j0S = new WeakMap();
function kCr(e, t, n) {
  let i = e.get(t);
  return i === void 0 && (i = new Set(), e.set(t, i)), i.has(n) ? !1 : (i.add(n), !0);
}
function V0S(e, t) {
  return kCr(H0S, e, t);
}
function q0S(e, t) {
  return kCr(W0S, e, t);
}
function z0S(e, t) {
  return kCr(G0S, e, t);
}
function K0S(e, t) {
  return kCr(j0S, e, t);
}
function Y0S(e) {
  return e.trim().length > 0;
}
I(), mi(), g9(), kTt(), I(), ti(), qn(), $N(), ho();
async function X0S(e, t, n) {
  const r = (await t.getEnvironment())?.os ?? dp;
  return fdm(e, r, n);
}
function fdm(e, t, n) {
  const i = n?.disableExposureLog ?? !1;
  return !(!e.checkFeatureGate("composer_sandbox_settings_visible", {
    disableExposureLog: i
  }) || t === Wl.Windows && e.checkFeatureGate("sandbox_force_disable_win32", {
    disableExposureLog: i
  }));
}
function Z0S() {
  const e = xr(),
    t = iI("composer_sandbox_settings_visible"),
    n = iI("sandbox_force_disable_win32"),
    [i, r] = $t(void 0);
  return il(async () => {
    try {
      const s = await e.remoteAgentService.getEnvironment();
      r(s?.os ?? dp);
    } catch (s) {
      console.warn("[sandboxGateHelper] Failed to get remote environment:", s), r(dp);
    }
  }), He(() => {
    const s = i();
    return !(s === void 0 || !t() || s === Wl.Windows && n());
  });
}
I();
function Q0S(e, t, n, i) {
  return i || !n || e.isAdminControlled && e.sandboxingControls?.sandboxing === "disabled" ? !1 : t;
}
function J0S(e, t, n) {
  return e && (t || n);
}
function e1S(e, t) {
  if (e === t) return !0;
  if (e.autorunMode !== t.autorunMode || e.sandboxAutoRunSettingEnabled !== t.sandboxAutoRunSettingEnabled) return !1;
  const n = e.availableAutorunModes,
    i = t.availableAutorunModes;
  if (n.length !== i.length) return !1;
  for (let r = 0; r < n.length; r++) {
    const s = n[r],
      o = i[r];
    if (s.mode !== o.mode || s.label !== o.label || s.description !== o.description || s.disabled !== o.disabled || s.sandboxBacked !== o.sandboxBacked) return !1;
  }
  return !0;
}
function t1S(e, t, n) {
  return t ? _w.RUN_EVERYTHING : e && n ? _w.SMART_AUTO : e ? _w.USE_ALLOWLIST : _w.ASK_EVERY_TIME;
}
function n1S(e, t) {
  switch (e) {
    case _w.ASK_EVERY_TIME:
      return "Ask Every Time";
    case _w.USE_ALLOWLIST:
      return t ? "Allowlist (with Sandbox)" : "Allowlist";
    case _w.SMART_AUTO:
      return t ? "Auto-review (with Sandbox)" : "Auto-review";
    case _w.RUN_EVERYTHING:
      return t ? "Run Everything (Unsandboxed)" : "Run Everything";
    default:
      {
        const n = e;
        return "Ask Every Time";
      }
  }
}
function i1S(e, t) {
  switch (e) {
    case _w.ASK_EVERY_TIME:
      return "Ask for permission before running each operation";
    case _w.USE_ALLOWLIST:
      return t ? "Tools will auto-run in a sandbox if possible, otherwise respect the allowlist or ask for approval" : "Automatically run operations after you approve them once";
    case _w.SMART_AUTO:
      return t ? "Automatically run operations that Auto-review classifies as safe, using sandboxing when possible" : "Automatically run operations that Auto-review classifies as safe";
    case _w.RUN_EVERYTHING:
      return "Automatically run all operations without asking for permission";
    default:
      {
        const n = e;
        return "";
      }
  }
}
function ytn(e, t, n = !1) {
  const i = e === _w.USE_ALLOWLIST || e === _w.SMART_AUTO ? t : void 0;
  return {
    mode: e,
    label: n1S(e, t),
    description: i1S(e, t),
    disabled: n,
    ...(i !== void 0 ? {
      sandboxBacked: i
    } : {})
  };
}
function r1S(e) {
  const t = e === "smart_auto_with_sandbox";
  return ytn(_w.SMART_AUTO, t);
}
function s1S(e, t, n, i, r, s) {
  const o = [];
  return i === _w.ASK_EVERY_TIME && o.push(ytn(_w.ASK_EVERY_TIME, !1, e)), j4h(e, n) && o.push(ytn(_w.USE_ALLOWLIST, !1)), n && o.push(ytn(_w.USE_ALLOWLIST, !0)), r ? o.push(r1S(r)) : o.push(ytn(_w.SMART_AUTO, n, s)), o.push(ytn(_w.RUN_EVERYTHING, n, e && !t)), o;
}
function o1S(e) {
  const t = Z0S(),
    [n] = jF(e.storageService, "sandboxSupported"),
    [i, r] = jF(e.storageService, "sandboxAutoRunSettingEnabled");
  return (s, o, a) => {
    const c = lE(),
      l = s ?? {
        isAutoRun: e.composerModesService.getComposerAutoRun(a),
        isFullAutoRun: e.composerModesService.getComposerFullAutoRun(a)
      },
      u = e.reactiveStorageService.applicationUserPersistentStorage.composerState.useLegacyTerminalTool ?? !1,
      h = Q0S(c, t(), n() === !0, u),
      p = J0S(h, i() === !0, c.isAdminControlled),
      g = e.composerModesService.getComposerSmartModeAutoRun(a),
      f = !c.isAdminControlled && e.composerEffectiveAllowlistService.shouldPermissionsFileConstrainUnrestrictedMode(),
      v = !c.isAdminControlled || c.enableSmartAuto,
      b = e.modelConfigService.hasSmartModeClassifierModel(),
      y = ZLo({
        enableSmartAuto: v,
        smartModeClassifierModelsAvailable: b,
        isDisabledByAdmin: c.isDisabledByAdmin,
        permissionsFileConstrainsUnrestrictedMode: f
      }),
      w = G4h({
        enableSmartAuto: v,
        canUseSmartAutoMode: y,
        canUseSandboxSmartAutoMode: y && h
      }),
      E = (O, F) => {
        e.reactiveStorageService.setApplicationUserPersistentStorage("composerState", "yoloCommandAllowlist", H => [...(H ?? []), ...F.filter(B => !(H ?? []).includes(B))]);
      },
      x = t1S(l.isAutoRun, l.isFullAutoRun, g),
      A = s1S(c.isAdminControlled, c.enableRunEverything, h, x, w, !y),
      M = O => {
        e.composerModesService.setComposerAutoRun(!0), e.composerModesService.setComposerFullAutoRun(!1), e.composerModesService.setComposerSmartModeAutoRun(!1), r(O);
      },
      D = O => {
        e.composerModesService.setComposerAutoRun(!0), e.composerModesService.setComposerFullAutoRun(!1), e.composerModesService.setComposerSmartModeAutoRun(!0), r(O);
      },
      L = async O => x !== _w.ASK_EVERY_TIME || O === _w.ASK_EVERY_TIME ? !0 : (await Jrr({
        prettyDialogService: e.prettyDialogService
      })) === "confirmed";
    return {
      autorunMode: x,
      sandboxAutoRunSettingEnabled: p,
      availableAutorunModes: A,
      onSetAutorunMode: (O, F) => {
        switch (O) {
          case _w.ASK_EVERY_TIME:
            e.composerModesService.setComposerAutoRun(!1), e.composerModesService.setComposerSmartModeAutoRun(!1), r(!1);
            break;
          case _w.USE_ALLOWLIST:
            L(O).then(H => {
              H && M(F ?? !1);
            });
            break;
          case _w.SMART_AUTO:
            D(F ?? !1);
            break;
          case _w.RUN_EVERYTHING:
            {
              const H = h;
              L(O).then(async B => {
                if (!B) return;
                const G = await Qrr({
                  prettyDialogService: e.prettyDialogService,
                  reactiveStorageService: e.reactiveStorageService,
                  sandboxAvailable: H
                });
                if (G !== "cancelled") {
                  if (G === "switch-to-safer") {
                    M(H);
                    return;
                  }
                  e.composerModesService.setComposerAutoRun(!0), e.composerModesService.setComposerFullAutoRun(!0), e.composerModesService.setComposerSmartModeAutoRun(!1), r(!1);
                }
              });
              break;
            }
          default:
            {
              const H = O;
            }
        }
      },
      onApprovalDecision: o.onApprovalDecision,
      onAddToAllowlist: o.onAddToAllowlist ?? E
    };
  };
}
g9(), one(), I();
var a1S = "glass_turn_feedback_menu";
function c1S(e) {
  return e.status === "generating" && e.cloudAwaitingTurnStart !== !0;
}
I(), ro();
var vdm = "glass-force-feedback-tray";
function l1S(e) {
  const t = rn,
    n = t.sessionStorage.getItem(vdm),
    i = t.localStorage.getItem(vdm);
  if (!(n !== "1" && i !== "1")) return {
    requestId: e ?? "dev-forced-feedback",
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
I(), mi(), Nu(), uu(), h9(), I(), Sc(), Fo(), ga(), ykt(), fGi(), T8e(), SFn(), I();
function u1S(e, t) {
  const n = e.result?.result,
    i = n?.case === "success" || n?.case === "rejected" || n?.case === "error" ? n.case : void 0,
    r = n?.case === "success" ? n.value : void 0,
    s = n?.case === "rejected" ? n.value : void 0,
    o = s?.reason === "timeout" || s?.reason === "user" ? s.reason : void 0;
  return {
    ...t,
    case: "switchModeToolCall",
    targetModeId: e.args?.targetModeId || r?.toModeId || "",
    fromModeId: r?.fromModeId || void 0,
    explanation: e.args?.explanation || void 0,
    resultOutcome: i,
    ...(o === void 0 ? {} : {
      skipReason: o
    })
  };
}
function _dm(e, t) {
  const n = rXd(e).toolCall.tool,
    i = t.callId;
  if (n.case === void 0) return {
    callId: i,
    outcome: QR(void 0, t),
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
          outcome: QR(r.result?.result?.case, t),
          case: "awaitToolCall",
          taskId: s?.taskId,
          blockUntilMs: s?.blockUntilMs,
          regex: s?.regex,
          awaitOutcome: d1S(r)
        };
      }
    case "deleteToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: QR(s?.case, t),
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
          outcome: QR(s?.case, t),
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
          outcome: QR(r.result?.result?.case, t),
          case: "shellToolCall",
          command: s?.command ?? "",
          description: r.description ?? s?.description,
          commandSummary: h1S(s),
          allowlistCandidates: p1S(s),
          result: m1S(r.result?.result)
        };
      }
    case "taskToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "taskToolCall",
          description: r.args?.description,
          ...(t.agentTool === void 0 ? {} : {
            agentTool: t.agentTool
          }),
          ...(t.subagentPendingApproval === void 0 ? {} : {
            subagentPendingApproval: t.subagentPendingApproval
          })
        };
      }
    case "updateTodosToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: QR(s?.case, t),
          case: "updateTodosToolCall",
          previousTodos: (r.args?.todos ?? []).map(Lda),
          updatedTodos: s?.case === "success" ? s.value.todos.map(Lda) : void 0
        };
      }
    case "readTodosToolCall":
      {
        const s = n.value.result?.result;
        return {
          callId: i,
          outcome: QR(s?.case, t),
          case: "readTodosToolCall",
          todos: s?.case === "success" ? s.value.todos.map(Lda) : void 0
        };
      }
    case "setupVmEnvironmentToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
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
          outcome: QR(r.result?.result?.case, t),
          case: "replaceEnvToolCall",
          mode: f1S(r.args?.mode),
          installScript: r.args?.config?.installScript || void 0,
          dockerfileContents: r.args?.config?.dockerfileContents || void 0,
          result: v1S(r.result?.result)
        };
      }
    case "readToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "readToolCall",
          path: r.args?.path ?? "",
          displayRange: b1S(r)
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
          outcome: QR(s?.case, t),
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
          outcome: QR(s?.case, t),
          case: "grepToolCall",
          pattern: r.args?.pattern ?? "",
          path: r.args?.path,
          hits: s?.case === "success" ? y1S(s.value.workspaceResults) : void 0
        };
      }
    case "globToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: QR(s?.case, t),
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
          outcome: QR(s?.case, t),
          case: "lsToolCall",
          path: r.args?.path ?? "",
          entries: o ? k1S(o) : void 0
        };
      }
    case "semSearchToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: QR(s?.case, t),
          case: "semSearchToolCall",
          query: r.args?.query ?? "",
          hits: s?.case === "success" ? s.value.codeResults.map(o => {
            const a = o.codeBlock?.range?.startPosition?.line ?? 0,
              c = o.codeBlock?.range?.endPosition?.line ?? 0;
            return {
              path: o.codeBlock?.relativeWorkspacePath ?? "",
              ...(a || c ? {
                range: {
                  startLine: a,
                  endLine: c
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
          outcome: QR(s?.case, t),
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
          outcome: QR(s?.case, t),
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
          outcome: QR(s?.case, t),
          case: "readLintsToolCall",
          diagnostics: o ? o.fileDiagnostics.flatMap(a => a.diagnostics.map(c => ({
            path: a.path,
            message: c.message,
            startLine: c.range?.start?.line,
            startColumn: c.range?.start?.column,
            endLine: c.range?.end?.line,
            endColumn: c.range?.end?.column
          }))) : void 0,
          totalDiagnostics: o?.totalDiagnostics
        };
      }
    case "getMcpToolsToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "getMcpToolsToolCall"
        };
      }
    case "mcpToolCall":
      {
        const r = n.value,
          s = r.args;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "mcpToolCall",
          providerIdentifier: s?.providerIdentifier || void 0,
          serverIdentifier: s?.serverIdentifier || void 0,
          toolName: s?.toolName || void 0,
          rawName: s?.name || void 0,
          description: r.description,
          args: s?.args ? w1S(s.args) : void 0,
          result: C1S(r.result?.result)
        };
      }
    case "reflectToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "reflectToolCall",
          nextSteps: r.args?.nextSteps
        };
      }
    case "createPlanToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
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
          a = t.askQuestionUiStatus,
          c = s !== void 0 && s.case !== "async",
          l = a === "cancelled" || a === "submitted",
          u = s?.case === "success" && (o === void 0 || o.length === 0 || o.every(h => (h.selectedOptionIds?.length ?? 0) === 0 && (h.freeformText?.trim().length ?? 0) === 0));
        return {
          callId: i,
          outcome: QR(c ? s?.case : l ? a === "cancelled" ? "rejected" : "success" : s?.case, t),
          case: "askQuestionToolCall",
          title: r.args?.title,
          questions: (r.args?.questions ?? []).map(h => ({
            id: h.id,
            prompt: h.prompt,
            options: h.options.map(p => ({
              id: p.id,
              label: p.label
            })),
            allowMultiple: h.allowMultiple
          })),
          answers: o?.map(h => ({
            questionId: h.questionId,
            selectedOptionIds: [...h.selectedOptionIds],
            freeformText: h.freeformText
          })),
          isSettled: c || l,
          isSkipped: s?.case === "rejected" || a === "cancelled" || u
        };
      }
    case "computerUseToolCall":
      {
        const r = n.value;
        return {
          callId: i,
          outcome: QR(r.result?.result?.case, t),
          case: "computerUseToolCall"
        };
      }
    case "mcpAuthToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return {
          callId: i,
          outcome: QR(s?.case, t),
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
          c = s?.case === "success" ? "connected" : s?.case === "rejected" ? "skipped" : s?.case === "error" ? "failed" : "pending";
        return {
          callId: i,
          outcome: QR(s?.case, t),
          case: "connectScmToolCall",
          githubRepo: a?.owner && a.repo ? `${a.owner}/${a.repo}` : void 0,
          gheApplication: o?.gheApplication || void 0,
          providerLabel: jwn(r.args?.target.case),
          instanceHost: r.args?.instanceHost || void 0,
          state: c,
          failureReason: s?.case === "error" ? s.value.error : void 0
        };
      }
    case "switchModeToolCall":
      {
        const r = n.value,
          s = r.result?.result;
        return u1S(r, {
          callId: i,
          outcome: QR(s?.case, t)
        });
      }
    case "generateImageToolCall":
      {
        const r = n.value,
          s = r.result?.result,
          o = s?.case === "success" ? s.value : void 0;
        return {
          callId: i,
          outcome: QR(s?.case, t),
          case: "generateImageToolCall",
          prompt: r.args?.description,
          imageData: o?.imageData?.trim() || void 0,
          filePath: o?.filePath?.trim() || r.args?.filePath?.trim() || void 0
        };
      }
    default:
      return A1S(n, i, t);
  }
}
function QR(e, t) {
  const n = t.authoritativeResultCase ?? e ?? (t.legacyError === !0 ? "error" : void 0);
  return {
    status: n === void 0 ? "pending" : "settled",
    ...(n === void 0 ? {} : {
      resultCase: n
    }),
    ...(t.startedAtMs === void 0 ? {} : {
      startedAtMs: t.startedAtMs
    })
  };
}
function d1S(e) {
  const t = e.result?.result;
  switch (t?.case) {
    case "success":
      {
        const n = t.value.awaitResult;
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
        awaitCase: t.case,
        regexMatch: t.value.regexMatch
      };
    case "error":
      return {
        awaitCase: "error",
        error: t.value.error
      };
    default:
      return {
        awaitCase: "none"
      };
  }
}
var Pda = 5;
function h1S(e) {
  if (!e) return;
  const t = e.parsingResult?.executableCommands;
  if (!t?.length || e.parsingResult?.parsingFailed) return e.command.split(/\s/)[0] || void 0;
  const n = [...new Set(t.map(i => i.name))];
  return n.length <= Pda ? n.join(", ") : `${n.slice(0, Pda).join(", ")} +${n.length - Pda}`;
}
function p1S(e) {
  if (!e) return;
  const t = e.parsingResult?.executableCommands;
  return !t?.length || e.parsingResult?.parsingFailed ? void 0 : [...new Set(t.map(i => i.name))].map(i => ({
    id: i,
    label: i
  }));
}
function m1S(e) {
  switch (e?.case) {
    case "success":
    case "failure":
      {
        const t = e.value;
        return {
          resultCase: e.case,
          output: t.interleavedOutput || g1S(t.stdout, t.stderr),
          exitCode: t.exitCode
        };
      }
    case "timeout":
      return {
        resultCase: "timeout",
        timeoutMs: e.value.timeoutMs
      };
    case "rejected":
      return {
        resultCase: "rejected",
        reason: e.value.reason
      };
    case "spawnError":
      return {
        resultCase: "spawnError",
        error: e.value.error
      };
    case "permissionDenied":
      return {
        resultCase: "permissionDenied",
        error: e.value.error
      };
    default:
      return {
        resultCase: "none"
      };
  }
}
function g1S(e, t) {
  return !e && !t ? "" : t ? e ? `${e}
${t}` : t : e;
}
function Lda(e) {
  return {
    id: e.id,
    content: e.content,
    status: _1S(e)
  };
}
function f1S(e) {
  switch (e) {
    case CGt.CLEAN_SLATE:
      return "cleanSlate";
    case CGt.DEFAULT:
      return "default";
    case void 0:
    case CGt.UNSPECIFIED:
    case CGt.CUSTOM:
      return "custom";
  }
}
function v1S(e) {
  switch (e?.case) {
    case "success":
      return {
        resultCase: "success",
        setupLogs: e.value.setupLogs || void 0
      };
    case "failure":
      return {
        resultCase: "failure",
        errorMessage: e.value.errorMessage || void 0,
        setupLogs: e.value.setupLogs || void 0
      };
    case void 0:
      return {
        resultCase: "none"
      };
  }
}
function _1S(e) {
  switch (e.status) {
    case IN.PENDING:
      return "pending";
    case IN.IN_PROGRESS:
      return "inProgress";
    case IN.COMPLETED:
      return "completed";
    case IN.CANCELLED:
      return "cancelled";
    default:
      return "unspecified";
  }
}
function b1S(e) {
  const t = e.result?.result;
  if (t?.case === "success") {
    const i = t.value.readRange;
    if (i) return {
      startLine: i.startLine,
      endLine: i.endLine
    };
  }
  const n = e.args;
  if (!(n?.offset === void 0 || n?.limit === void 0) && n.offset >= 0) return {
    startLine: n.offset,
    endLine: n.offset + n.limit - 1
  };
}
function y1S(e) {
  const t = [];
  for (const [n, i] of Object.entries(e)) {
    const r = (o, a) => {
        const c = S1S(n, o);
        return {
          path: o,
          ...(c === void 0 ? {} : {
            basePath: c
          }),
          matchCount: a
        };
      },
      s = i.result;
    if (s.case === "content") for (const o of s.value.matches) t.push({
      ...r(o.file, o.matches.length),
      ...(o.matches[0] !== void 0 ? {
        firstLine: o.matches[0].lineNumber
      } : {})
    });else if (s.case === "files") for (const o of s.value.files) t.push(r(o, 0));else if (s.case === "count") for (const o of s.value.counts) t.push(r(o.file, o.count));
  }
  return t;
}
function S1S(e, t) {
  const n = i => su.isAbsolute(i) || rw.isAbsolute(i);
  return n(e) && !n(t) && !t.startsWith("~") ? e : void 0;
}
function k1S(e) {
  const t = [];
  for (const i of e.childrenDirs) t.push(i.absPath);
  const n = e.absPath.endsWith("/") ? e.absPath : `${e.absPath}/`;
  for (const i of e.childrenFiles) t.push(`${n}${i.name}`);
  return t;
}
function w1S(e) {
  const t = {};
  for (const [n, i] of Object.entries(e)) t[n] = i.toJson();
  return t;
}
function C1S(e) {
  switch (e?.case) {
    case "success":
      {
        const t = e.value;
        return {
          resultCase: "success",
          content: t.content.map(T1S).filter(n => n !== void 0),
          isError: t.isError,
          structuredContent: t.structuredContent ? t.structuredContent.toJson() : void 0
        };
      }
    case "error":
      return {
        resultCase: "error",
        error: e.value.error
      };
    case "rejected":
      return {
        resultCase: "rejected",
        reason: e.value.reason
      };
    case "permissionDenied":
      return {
        resultCase: "permissionDenied",
        error: e.value.error
      };
    default:
      return;
  }
}
function T1S(e) {
  const t = e.content;
  if (t.case === "text") return {
    kind: "text",
    text: t.value.text
  };
  if (t.case === "image") {
    const n = t.value,
      i = n.data,
      r = typeof i == "string" ? i : vx(Ai.wrap(n.data));
    return {
      kind: "image",
      dataUri: `data:${n.mimeType || "image/png"};base64,${r}`
    };
  }
}
var bdm = 200;
function ydm(e) {
  const t = e.trim().replace(/\s+/g, " ");
  return t.length <= bdm ? t : `${t.slice(0, bdm - 1)}\u2026`;
}
function E1S(e) {
  const t = e.args?.findings ?? [],
    n = t[0],
    i = n?.checkName?.trim(),
    r = n?.tldr?.trim();
  if (t.length === 0) {
    const o = e.args?.overall?.summary?.trim();
    return o ? ydm(o) : "";
  }
  const s = `${t.length} check${t.length === 1 ? "" : "s"}`;
  return t.length === 1 && i && r ? `${i}: ${ydm(r)}` : i ? `${s} \xB7 ${i}` : s;
}
function I1S(e) {
  const t = e.result?.result?.case;
  let n;
  if (t === "startSuccess") n = "started";else if (t === "saveSuccess") n = "saved";else if (t === "discardSuccess") n = "discarded";else {
    const i = e.args?.mode;
    i === dDn.START_RECORDING ? n = "started" : i === dDn.SAVE_RECORDING ? n = "saved" : i === dDn.DISCARD_RECORDING ? n = "discarded" : n = "";
  }
  return {
    action: "Recording",
    details: n
  };
}
function x1S(e, t) {
  return e.length > t ? `${e.slice(0, t - 3)}...` : e;
}
function A1S(e, t, n) {
  const i = e.case,
    r = R1S(e.value),
    s = {
      callId: t,
      outcome: QR(r, n),
      case: "unrendered",
      toolCase: i
    };
  switch (e.case) {
    case "searchConversationsToolCall":
      {
        const o = e.value.args?.query;
        return o ? {
          ...s,
          detail: x1S(o, 40)
        } : s;
      }
    case "fetchToolCall":
      {
        const o = e.value.args?.url;
        return o ? {
          ...s,
          detail: o
        } : s;
      }
    case "communicateUpdateToolCall":
      {
        const o = e.value.result?.result,
          a = (e.value.args?.currentStep ?? (o?.case === "success" ? o.value.currentStep : void 0))?.trim();
        return a ? {
          ...s,
          detail: a
        } : s;
      }
    case "prManagementToolCall":
      {
        const o = e.value.result?.result;
        if (o?.case === "error") {
          const c = o.value.error?.trim();
          return c ? {
            ...s,
            detail: c,
            displayOverride: {
              action: "Manage PR",
              details: c
            }
          } : s;
        }
        if (o?.case === "success") {
          const c = o.value.message?.trim() || o.value.prUrl?.trim();
          return c ? {
            ...s,
            detail: c
          } : s;
        }
        if (o?.case === "rejected") {
          const c = o.value.reason?.trim();
          return c ? {
            ...s,
            detail: c
          } : s;
        }
        if (o?.case === "needsConfirmation") {
          const c = o.value.message?.trim();
          return c ? {
            ...s,
            detail: c
          } : s;
        }
        if (o?.case === "registered") {
          const c = o.value.message?.trim();
          return c ? {
            ...s,
            detail: c
          } : s;
        }
        const a = e.value.args?.action?.case;
        return a ? {
          ...s,
          detail: a
        } : s;
      }
    case "recordCiInvestigationFindingsToolCall":
      {
        const o = E1S(e.value);
        return o ? {
          ...s,
          detail: o
        } : s;
      }
    case "recordScreenToolCall":
      return {
        ...s,
        displayOverride: I1S(e.value)
      };
    case "sendToAgentToolCall":
      return Vzi(e.value) ? {
        ...s,
        displayOverride: {
          action: "Messaged",
          details: Gwn
        }
      } : s;
    default:
      return s;
  }
}
function R1S(e) {
  if (typeof e != "object" || e === null) return;
  const t = e.result;
  if (typeof t != "object" || t === null) return;
  const n = t.result;
  if (typeof n != "object" || n === null) return;
  const i = n.case;
  return typeof i == "string" ? i : void 0;
}
I(), Nu(), PKi(), w6n();
function M1S(e) {
  const t = new Set();
  let n = e.composerId;
  for (; !t.has(n);) {
    t.add(n);
    const i = e.composerDataService.getComposerDataIfLoadedReactive(n);
    if (!tKt(i)) return !1;
    const r = i?.subagentInfo?.parentComposerId;
    if (!r) return !1;
    if (r === e.ancestorComposerId) return !0;
    n = r;
  }
  return !1;
}
function D1S(e, t) {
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
  for (const s of e) if (s.type === kr.HUMAN) {
    const o = t.get(s.bubbleId),
      a = o?.subagentSpawnTaskToolCallId?.trim();
    if (a) {
      r(a);
      continue;
    }
    i !== void 0 && Lgo({
      type: s.type,
      isSimulatedMsg: o?.isSimulatedMsg,
      simulatedMsgReason: o?.simulatedMsgReason,
      isPlanExecution: o?.isPlanExecution
    }) || r(void 0);
  } else s.type === kr.AI && (i === void 0 && r(void 0), i?.aiBubbleIds.push(s.bubbleId));
  return n;
}
function P1S(e, t) {
  const n = new Set();
  for (const i of e) i.hasStamp && i.attributedToolCallId !== void 0 && n.add(i.attributedToolCallId);
  for (const i of e) {
    if (i.hasStamp) continue;
    const r = t[i.ordinal];
    r !== void 0 && !n.has(r) && (i.attributedToolCallId = r);
  }
}
function L1S(e) {
  const t = D1S(e.headers, e.humanBubbles);
  return P1S(t, e.toolCallIdHistory.map(n => n?.trim()).filter(n => !!n)), t.filter(n => n.attributedToolCallId !== void 0 && e.taskToolCallIds.has(n.attributedToolCallId)).flatMap(n => n.aiBubbleIds);
}
ybe(), h$e();
var Sdm = (e, t) => (t = Symbol[e]) ? t : Symbol.for("Symbol." + e),
  kdm = e => {
    throw TypeError(e);
  },
  N1S = (e, t, n) => {
    if (t != null) {
      typeof t != "object" && typeof t != "function" && kdm("Object expected");
      var i, r;
      n && (i = t[Sdm("asyncDispose")]), i === void 0 && (i = t[Sdm("dispose")], n && (r = i)), typeof i != "function" && kdm("Object not disposable"), r && (i = function () {
        try {
          r.call(this);
        } catch (s) {
          return Promise.reject(s);
        }
      }), e.push([n, i, t]);
    } else n && e.push([n]);
    return t;
  },
  O1S = (e, t, n) => {
    var i = typeof SuppressedError == "function" ? SuppressedError : function (o, a, c, l) {
        return l = Error(c), l.name = "SuppressedError", l.error = o, l.suppressed = a, l;
      },
      r = o => t = n ? new i(o, t, "An error was suppressed during disposal") : (n = !0, o),
      s = o => {
        for (; o = e.pop();) try {
          var a = o[1] && o[1].call(o[2]);
          if (o[0]) return Promise.resolve(a).then(s, c => (r(c), s()));
        } catch (c) {
          r(c);
        }
        if (n) throw t;
      };
    return s();
  },
  F1S = 3,
  wdm = 50,
  Cdm = 50;
function B1S(e, t) {
  switch (e.kind) {
    case "edit":
      return {
        ...e,
        index: t
      };
    case "delete":
      return {
        ...e,
        index: t
      };
    default:
      return e;
  }
}
async function U1S(e, t, n) {
  const i = e.composerDataService.getComposerData(t);
  if (!i) return;
  const r = n.map(c => c.bubbleId),
    s = r.filter(c => i.conversationMap[c] === void 0);
  s.length > 0 && (await e.composerDataService.loadBubblesByIds(t, s));
  const o = i.onPlaceholderDisplayed;
  if (!o) return;
  const a = r.filter(c => i.conversationMap[c]?.isPlaceholder === !0);
  for (let c = 0; c < a.length; c += Cdm) {
    const l = a.slice(c, c + Cdm);
    await Promise.all(l.map(u => o(u)));
  }
}
async function $1S(e) {
  const t = await H1S(e);
  return e.diffScopeService.resolveScope(e.composerDataHandle.composerId, `turn:${e.pairIndex}`, t);
}
async function H1S(e) {
  const {
      vsContext: t,
      composerDataHandle: n,
      aiHeaders: i,
      diffScopeService: r
    } = e,
    s = t.composerDataService;
  await U1S(t, n, i);
  const o = await Nda({
    vsContext: t,
    bubbleIds: i.map(a => a.bubbleId),
    readBubbles: async a => {
      const c = new Map();
      for (const l of a) {
        const u = s.getComposerBubbleUntracked(n, l);
        u && c.set(l, u);
      }
      return c;
    },
    subagentDepthBudget: F1S,
    visited: new Set([n.composerId])
  });
  return Idm(Tdm(o), r);
}